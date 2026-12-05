"""Answer-key casing: lowercase except proper nouns, acronyms and names whose case is fixed. Stdlib only.

Usage: python3 -I scripts/bank/casing.py [<id>... | --all]    propose and check; writes nothing to the bank
       python3 -I scripts/bank/casing.py --recheck            check the stored proposals again (no new proposals)
       python3 -I scripts/bank/casing.py --apply              rename, through bankedit
       python3 -I scripts/bank/casing.py --keep-unticked      the owner read the sheet: every unticked line keeps its capital

The rule (owner, 2026-12-03, docs/decisions.md "Answer-key casing"): an answer is written as a careful technical
writer would write it in the middle of a sentence. It matters in play: only the name exactly as written submits at
once, so "Skip list" makes a player who types "skip list" press Enter twice.

Three readers, and a rename goes ahead unseen only when none of them objects:
  1. Sonnet reads every tiered name that has a capital and proposes renames that change letter case and nothing else.
  2. Wikipedia (the local title index): titles are in sentence case, so a capital after the first letter of an
     article's own title is one its editors keep mid-sentence. A proposal that lowers one is flagged. The first
     letter says nothing (every title starts with a capital).
  3. Opus, not shown the proposal, writes each of those names in house style itself. A different spelling is flagged.
The trial (five categories, 2026-12-04) showed where the first reader goes wrong: named designs, standards and
metrics made of ordinary words (Warren Abstract Machine, Maintainability Index).

Output: design/casing/proposals.json (every open proposal, with what each reader said), design/casing/passed.md
(the renames nobody objected to) and the owner's sheet REVIEW-casing.md: the flagged ones, unticked, and the
confirmed lines and picks, which no script recases without a tick (docs/review-sheets.md).

--apply renames every unflagged (auto) line, and every flagged or confirmed line ticked on the sheet, through
bankedit (which carries links, queries, the not-this-article and not-this-tag lists and the run's measurements to
the new name). A proposal whose line has since changed is reported and left; the exit code says so.

--keep-unticked records the owner's "no": every unticked line on the sheet goes to scripts/bank/casing-keep.json
(category -> names) and off the sheet, and no later run proposes it again.
"""
import argparse
import concurrent.futures
import datetime
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import bankedit as BE  # noqa: E402
import llm  # noqa: E402
import pipeline as P  # noqa: E402
import wikilocal  # noqa: E402

OUT = REPO / "design" / "casing"
PROPOSALS = OUT / "proposals.json"
SHEET = REPO / "REVIEW-casing.md"
KEEP = HERE / "casing-keep.json"  # category -> names the owner said keep their capitals: never proposed again
CHUNK = 120
TICK = re.compile(r"^- \[([ xX])\] `([^`]+)` · (.+) → \*\*(.+)\*\*(?: · .*)?$")

STYLE = """House style: write each name as a careful technical writer would in the middle of a sentence. Common nouns and
descriptive phrases are lowercase ("skip list", "man-in-the-middle attack", "cyclomatic complexity"). Keep capitals
only where the sentence would keep them: a person's or place's name inside the term (Bloom filter, Fibonacci heap,
Turing machine), a product, project, brand or standard name (Thunderbolt, FireWire), an acronym or initialism (LRU
cache, B-tree, XOR linked list), and identifiers whose case is fixed (HyperLogLog, std::map). The name of one
specific design, standard, method or metric that its sources capitalise as a proper name keeps its capitals even
though its words are ordinary ones (Advanced Encryption Standard, Capability Maturity Model)."""


def case_only(old: str, new: str) -> bool:
    return old != new and old.lower() == new.lower() and len(old) == len(new)


def changes(names: list[str], reply, must_list_all: bool) -> dict[str, str]:
    """A reader's reply {"names": [{"n": <number>, "to": "<spelling>"}]} as old -> spelling. Anything but a change
    of letter case is refused (the model is asked again), never repaired."""
    rows = reply.get("names") if isinstance(reply, dict) else None
    if not isinstance(rows, list):
        raise ValueError('expected {"names": [{"n": <number>, "to": "<the name>"}, ...]}')
    out: dict[str, str] = {}
    for r in rows:
        if not (isinstance(r, dict) and isinstance(r.get("n"), int) and 0 <= r["n"] < len(names) and isinstance(r.get("to"), str)):
            raise ValueError(f"bad row {r!r}")
        old = names[r["n"]]
        if r["to"] != old and not case_only(old, r["to"]):
            raise ValueError(f"{r['n']}: {r['to']!r} changes more than the letter case of {old!r}")
        out[old] = r["to"]
    if must_list_all and len(out) != len(names):
        raise ValueError(f"{len(names) - len(out)} of the {len(names)} names are missing: list every number")
    return out


def listing(names: list[str]) -> str:
    return "\n".join(f"{i}. {n}" for i, n in enumerate(names))


def propose(cid: str, prompt: str, names: list[str]) -> dict[str, str]:
    q = f"""These are accepted answers to the trivia prompt "{prompt}". Each is shown to players exactly as written.
{STYLE}
When a name is both a product and ordinary words, or you are not sure, leave it as it is.
List ONLY the names whose capitalisation should change, with the corrected spelling. Change nothing but letter case.

{listing(names)}

Reply with only JSON: {{"names": [{{"n": <number>, "to": "<the name, recased>"}}, ...]}} (an empty list if none)."""
    got = llm.call("sonnet", q, lambda d: changes(names, d, False), log=OUT / "logs" / f"{cid}.log")
    return {o: n for o, n in got.items() if n != o}


def second_opinion(cid: str, prompt: str, names: list[str]) -> dict[str, str]:
    """Opus writes each name in house style without seeing what was proposed."""
    q = f"""These are accepted answers to the trivia prompt "{prompt}". Each is shown to players exactly as written.
{STYLE}
Write every name in house style. Many are right as they are: copy those unchanged. Change nothing but letter case.

{listing(names)}

Reply with only JSON: {{"names": [{{"n": <number>, "to": "<the name in house style>"}}, ...]}}, one row per number."""
    return llm.call("opus", q, lambda d: changes(names, d, True), log=OUT / "logs" / f"{cid}.log")


def wikipedia_title(old: str, new: str, resolve=wikilocal.resolve) -> str | None:
    """The answer's own Wikipedia title when its capitals after the first letter differ from the proposal's (the
    proposal lowers one the article keeps); None when they agree, when only the first letter changes (every title
    starts with a capital: no evidence), or when there is no article of that name. A redirect counts only when it
    lands on the same name ("Skip List" -> "Skip list"), never on another topic."""
    if old[1:] == new[1:]:
        return None
    for spelling in (old, new):
        t = resolve(spelling)
        bare = re.sub(r" \([^()]*\)$", "", t) if t else ""
        if bare.lower() == old.lower():
            return None if bare[1:] == new[1:] else bare
    return None


def flags(row: dict) -> list[str]:
    """Why a proposal waits for the owner. `held` is a reason written into proposals.json by hand (a person's or
    Claude's reading); it survives a recheck."""
    out = [row["held"]] if row.get("held") else []
    if row["wikipedia"]:
        out.append(f"Wikipedia's article is titled {row['wikipedia']}")
    if row["opus"] != row["new"]:
        out.append("Opus " + ("keeps it as it is" if row["opus"] == row["old"] else f"writes {row['opus']}"))
    return out


def tiered(cid: str) -> tuple[str, list[tuple[str, bool]]]:
    path = BE.bank_file(cid)
    return P.parse_bank(path)["prompt"], [(e.name, e.auto) for _, e in BE.Bank(path).tiered()]


def check(cid: str, prompt: str, rows: list[dict]) -> list[dict]:
    """Fill in the second and third readers for proposals {old, new, auto}."""
    names = [r["old"] for r in rows]
    opus: dict[str, str] = {}
    for k in range(0, len(names), CHUNK):
        opus |= second_opinion(cid, prompt, names[k:k + CHUNK])
    for r in rows:
        r["wikipedia"] = wikipedia_title(r["old"], r["new"])
        r["opus"] = opus[r["old"]]
        r["flags"] = flags(r)
    return rows


def kept() -> dict[str, list[str]]:
    return json.loads(KEEP.read_text()) if KEEP.exists() else {}


def keep_unticked(props: dict, on: dict[tuple[str, str, str], bool]) -> dict[str, list[str]]:
    """Take every unticked box's proposal out of `props`; returns category -> the names that keep their capitals."""
    out: dict[str, list[str]] = {}
    for (cid, old, new), ticked in on.items():
        if not ticked:
            rows = props[cid]["rows"]
            props[cid]["rows"] = [r for r in rows if (r["old"], r["new"]) != (old, new)]
            n = len(rows) - len(props[cid]["rows"])
            if n != 1:
                raise SystemExit(f"REVIEW-casing.md: {cid} · {old} → {new} matched {n} open proposals")
            out.setdefault(cid, []).append(old)
    return out


def one(cid: str) -> tuple[str, dict]:
    prompt, ents = tiered(cid)
    keep = set(kept().get(cid, []))
    auto = {n: a for n, a in ents if re.search(r"[A-Z]", n) and n not in keep}
    names, proposed = list(auto), {}
    for k in range(0, len(names), CHUNK):
        proposed |= propose(cid, prompt, names[k:k + CHUNK])
    rows = check(cid, prompt, [{"old": o, "new": n, "auto": auto[o]} for o, n in proposed.items()]) if proposed else []
    return cid, {"prompt": prompt, "read": len(names), "rows": rows}


def load() -> dict:
    props = json.loads(PROPOSALS.read_text()) if PROPOSALS.exists() else {}
    for c in props.values():
        for r in c["rows"]:
            r["flags"] = flags(r)  # never a stored verdict older than its reasons
    return props


def marks(text: str) -> dict[tuple[str, str, str], bool]:
    """Every box on the sheet: (category, old name, new name) -> ticked. A box line that cannot be read is an error."""
    out = {}
    for l in text.split("\n"):
        if l.startswith("- ["):
            m = TICK.match(l)
            if not m:
                raise SystemExit(f"REVIEW-casing.md: cannot read the line {l!r}")
            out[m.group(2), m.group(3), m.group(4)] = m.group(1) != " "
    return out


def ticks(text: str, props: dict) -> set[tuple[str, str]]:
    """(category, old name) ticked on the sheet. A box that matches no open proposal is an error: a tick must never
    be read as something else, or dropped."""
    got = marks(text)
    for cid, old, new in got:
        if not any(r["old"] == old and r["new"] == new for r in props.get(cid, {}).get("rows", [])):
            raise SystemExit(f"REVIEW-casing.md: {cid} · {old} → {new} is not an open proposal (design/casing/proposals.json): "
                             f"rerun casing.py for {cid}, or remove the line")
    return {(cid, old) for (cid, old, _), on in got.items() if on}


def write_out(props: dict) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    P.write_json(PROPOSALS, props)
    today = datetime.date.today().isoformat()
    every = [(cid, r) for cid, c in sorted(props.items()) for r in c["rows"]]
    flagged = [(cid, r) for cid, r in every if r["flags"]]
    confirmed = [(cid, r) for cid, r in every if not r["flags"] and not r["auto"]]
    passed = [(cid, r) for cid, r in every if not r["flags"] and r["auto"]]

    def line(cid: str, r: dict, tick: bool) -> str:
        return f"- [{'x' if tick else ' '}] `{cid}` · {r['old']} → **{r['new']}**" + ("" if r["auto"] else " · confirmed line")

    kept = marks(SHEET.read_text()) if SHEET.exists() else {}  # the owner's marks survive a rerun

    def mark(cid: str, r: dict, default: bool) -> bool:
        return kept.get((cid, r["old"], r["new"]), default)

    out = [f"# Answer-key casing: the renames a reader objected to ({today})", "",
           f"The casing rule (lowercase except proper nouns, acronyms and case-fixed names) over {len(props)} categories:",
           f"Sonnet proposed {len(every)} renames that change letter case only. Each was then checked two ways: against",
           "the answer's own Wikipedia title (sentence case, so a capital after the first letter is one its editors",
           "keep) and by Opus writing the name in house style without seeing the proposal.", "",
           f"- **{len(passed)}** `(auto)` renames nobody objected to: `design/casing/passed.md`. `casing.py --apply` makes them.",
           f"- **{len(flagged)}** flagged, below, unticked: the capital stays unless you tick the line.",
           f"- **{len(confirmed)}** confirmed lines or picks nobody objected to, below, ticked: untick to keep the capital.", "",
           "A tick means: rename. Then tell Claude, or run `python3 -I scripts/bank/casing.py --apply`.", "",
           "What changes for players: an answer submits at once only when typed exactly as written, so after a rename the",
           "lowercase spelling submits at once and the capitalised one is shown corrected and waits for Enter.", "",
           f"## 1. A reader objected ({len(flagged)})", ""]
    for cid, r in flagged:
        out += [line(cid, r, mark(cid, r, False)), f"  - why not: {'; '.join(r['flags'])}"]
    out += ["", f"## 2. Confirmed lines and picks, no objection ({len(confirmed)})", ""]
    out += [line(cid, r, mark(cid, r, True)) for cid, r in confirmed]
    SHEET.write_text("\n".join(out) + "\n")
    listing_ = [f"# Casing: renames nobody objected to ({today})", "",
                "Sonnet proposed each; the Wikipedia title and Opus agree or have nothing against it. All are `(auto)` lines.",
                "`python3 -I scripts/bank/casing.py --apply` makes them.", ""]
    for cid, c in sorted(props.items()):
        mine = [r for r in c["rows"] if not r["flags"] and r["auto"]]
        if mine:
            listing_ += [f"## {cid}: {c['prompt']} ({len(mine)} of {c['read']} names with a capital)", "",
                         *[f"- {r['old']} → {r['new']}" for r in mine], ""]
    (OUT / "passed.md").write_text("\n".join(listing_))


def apply(props: dict, ticked: set[tuple[str, str]]) -> tuple[dict[str, list[dict]], list[str]]:
    """Rename what may be renamed. Returns (category -> rows applied, the proposals left because their line changed)."""
    done: dict[str, list[dict]] = {}
    stale: list[str] = []
    for cid, c in sorted(props.items()):
        now = dict(tiered(cid)[1])
        todo = []
        for r in c["rows"]:
            is_ticked = (cid, r["old"]) in ticked
            if (r["flags"] or not r["auto"]) and not is_ticked:
                continue  # a reader objected, or it is a confirmed line: the owner's tick only
            if r["old"] not in now:
                stale.append(f"{cid}: {r['old']} is no longer a tiered answer")
            elif not now[r["old"]] and not is_ticked:
                stale.append(f"{cid}: {r['old']} was confirmed since it was proposed (it needs a tick)")
            else:
                todo.append((r, not now[r["old"]]))
        if not todo:
            continue

        def fn(bank: BE.Bank, todo=todo) -> None:
            for r, owner in todo:
                bank.rename(r["old"], r["new"], owner_recase=owner)
        BE.edit(cid, fn, index=False)
        done[cid] = [r for r, _ in todo]
        gone = {r["old"] for r, _ in todo}
        c["rows"] = [r for r in c["rows"] if r["old"] not in gone]
    if done:
        BE.reindex()
    return done, stale


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--all", action="store_true", help="every category with tiered answers that is not retired")
    ap.add_argument("--recheck", action="store_true")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--keep-unticked", action="store_true")
    a = ap.parse_args()
    props = load()
    if a.keep_unticked:
        if a.ids or a.all or a.recheck or a.apply:
            ap.error("--keep-unticked goes alone")
        text = SHEET.read_text()
        ticks(text, props)  # every box is an open proposal, or stop
        new = keep_unticked(props, marks(text))
        keep = kept()
        for cid, names in new.items():
            keep[cid] = sorted({*keep.get(cid, []), *names})
        KEEP.write_text(json.dumps(keep, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
        write_out({cid: c for cid, c in props.items() if c["rows"]})
        print(f"{sum(map(len, new.values()))} names keep their capitals ({KEEP.relative_to(REPO)})")
        return 0
    if a.apply:
        if a.ids or a.all or a.recheck:
            ap.error("--apply takes no categories: it applies design/casing/proposals.json")
        if not SHEET.exists():
            raise SystemExit("no REVIEW-casing.md: run casing.py without --apply first")
        done, stale = apply(props, ticks(SHEET.read_text(), props))
        props = {cid: c for cid, c in props.items() if c["rows"]}
        write_out(props)
        for cid, rows in done.items():
            print(f"{cid}: {len(rows)} renamed")
        print(f"{sum(map(len, done.values()))} renamed in {len(done)} categories; {sum(len(c['rows']) for c in props.values())} left on the sheet")
        for s in stale:
            print("STALE", s)
        return 1 if stale else 0
    (OUT / "logs").mkdir(parents=True, exist_ok=True)
    if a.recheck:
        work = [(cid, lambda cid=cid: (cid, {**props[cid], "rows": check(cid, props[cid]["prompt"], props[cid]["rows"])}))
                for cid in (a.ids or props)]
    else:
        import score  # noqa: E402  (its category list: tiered, not retired)
        ids = score.categories() if a.all else a.ids
        if not ids:
            ap.error("give category ids, --all, --recheck or --apply")
        work = [(cid, lambda cid=cid: one(cid)) for cid in ids]
    failed = []

    def run(w):  # a model that fails twice on one category must not lose the others' answers
        try:
            return w[1]()
        except (llm.LLMError, BE.BankEditError) as e:
            return w[0], e
    with concurrent.futures.ThreadPoolExecutor(5) as ex:
        for cid, c in ex.map(run, work):
            if isinstance(c, Exception):
                failed.append(cid)
                print(f"FAILED {cid}: {c}", flush=True)
                continue
            props[cid] = c
            P.write_json(PROPOSALS, props)  # a killed run keeps what it paid for
            print(f"{cid}: {c['read']} names with a capital, {len(c['rows'])} proposed, "
                  f"{sum(1 for r in c['rows'] if r['flags'])} flagged", flush=True)
    write_out({cid: c for cid, c in props.items() if c["rows"]})
    if failed:
        print(f"{len(failed)} categories failed and have no proposals: rerun with {' '.join(failed)}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

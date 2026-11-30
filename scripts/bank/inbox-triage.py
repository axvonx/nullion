#!/usr/bin/env python3
"""Sort an approved category's Inbox three ways so the owner reads only what needs them.

  python3 -I scripts/bank/inbox-triage.py <id>... | --approved  [--dry-run] [--jobs J]
  python3 -I scripts/bank/inbox-triage.py <id>... --names-only   (redo aliases/links/search after a failed run)

Sonnet judges every Inbox line (40 per call) against the category prompt, its scope spec and any source evidence:
  accept  a clear member under a name players type -> its suggested tier as an (auto) line (unconfirmed, like any
          pipeline addition). Guarded like a re-source: the Haiku precision reviewer samples 10 of the accepted; its
          flagged names stay in the Inbox, and below 90% a second sample decides; a second fail accepts nothing.
  reject  clearly not a member -> design/inbox-rejected/<id>.md with the reason (not deleted: rescue by hand).
  alias   another name or version of one answer already tiered (Salsa20/20 -> Salsa20): appended to that line as an
          alias (the curated edit merge-mined also makes: aliases only, never a move or delete).
  unsure  stays in the Inbox for the owner.
Lines the owner must name stay without a call: a disambiguated title whose bare name is taken (merge-mined's PAREN).
An accepted line that clashes with a tiered key stays too. After moving lines it reruns the names stages (aliases,
links, search) so bank/links and bank/search match the tiers, and appends "## Inbox triage" to bank/reports/<id>.md.
Accepted lines need no source: the report lists them so the owner can find them.
"""
import concurrent.futures
import pathlib
import re
import sys
from datetime import datetime, timezone

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]

PI = P.load_module("promote_inbox", HERE / "promote-inbox.py")
CHUNK = 40
SAMPLE = 10
REJECTED = REPO / "design" / "inbox-rejected"
NAME_STAGES = ["aliases", "links", "search"]
OWNER_TIERS = {"Bit Flip", "Works on my machine"}  # the owner's picks: no script appends to them


class TriageError(Exception):
    """One category's triage failed: reported, and the other categories still run (SystemExit would end them all)."""


def inbox(path: pathlib.Path) -> list[dict]:
    out, sec = [], None
    for i, l in enumerate(path.read_text().split("\n")):
        if l.startswith("## "):
            sec = l[3:].strip()
        elif sec == "Inbox" and l.startswith("- "):
            m = PI.SUGGESTED.match(l)
            if not m:
                raise TriageError(f"{path}: Inbox line without a suggested tier: {l!r}")
            names = [n.strip() for n in m.group(1).split(" | ") if n.strip()]
            out.append({"i": i, "line": l, "names": names, "tier": m.group(2)})
    return out


def alias_targets(text: str) -> dict[str, int]:
    """Normalized name -> line index of every tier line an alias may be appended to: never the owner's picks."""
    line_of: dict[str, int] = {}
    sec = None
    for i, l in enumerate(text.split("\n")):
        if l.startswith("## "):
            sec = l[3:].strip()
        elif l.startswith("- ") and sec in P.TIER_HEADINGS and sec not in OWNER_TIERS:
            for n in PI.AUTO.sub(r"- \1", l)[2:].split(" | "):
                line_of[misses.norm(n.strip())] = i
    return line_of


def spread(pool: list[dict]) -> list[dict]:
    """Up to SAMPLE rows spread evenly over the pool (deterministic, so a rerun reviews the same ones)."""
    return pool if len(pool) <= SAMPLE else [pool[round(j * (len(pool) - 1) / (SAMPLE - 1))] for j in range(SAMPLE)]


def second_pool(acc: list[dict], seen: set[str]) -> list[dict]:
    """The second precision sample draws only from accepted rows the first never reviewed (as resource.py does)."""
    return [r for r in acc if r["names"][0] not in seen]


def into_tier(out: list[str], head: str, new: list[str]) -> None:
    """Insert lines after the last line of the `## head` tier section (its notes included). An empty tier has no
    section yet: it is added before the next tier in TIER_HEADINGS order (or the Inbox, or the end)."""
    if f"## {head}" not in out:
        later = P.TIER_HEADINGS[P.TIER_HEADINGS.index(head) + 1:] + ["Inbox"]
        nxt_h = next((out.index(f"## {h}") for h in later if f"## {h}" in out), len(out))
        out[nxt_h:nxt_h] = [f"## {head}", ""]
    at = out.index(f"## {head}")
    nxt = next((j for j in range(at + 1, len(out)) if out[j].startswith("## ")), len(out))
    last = max([j for j in range(at, nxt) if out[j].strip()], default=at)
    out[last + 1:last + 1] = new


def judge(run: P.Run, b: dict, rows: list[dict]) -> dict[int, dict]:
    ev = P.precision_evidence(run, [{"name": r["names"][0], "aliases": r["names"][1:], "tier": r["tier"]} for r in rows])
    listing = "\n".join(f"{k}. {r['names'][0]}" + (f" (aliases: {', '.join(r['names'][1:])})" if r["names"][1:] else "")
                        + "".join(f"\n    evidence: {e}" for e in ev.get(r["names"][0], [])) for k, r in enumerate(rows))
    prompt = f"""You sort answers for nullion, a computing-trivia game. Category prompt: "{b['prompt']}"; accepts: {b['accepts'] or 'any named kind of it'}.
Each line below sat in the category's Inbox: an earlier pass was unsure, or no source named it. For each, answer:
- "accept": you are confident it is a real, correct answer to the prompt under the scope below, and the name is one a
  player could type (not a sentence, a product page title, or a version string the scope excludes).
- "alias": it is another name, spelling, version or variant of ONE answer already in the category (Salsa20/20 is
  Salsa20; MICKEY v2 is MICKEY) and the scope does not count it separately. Give that answer as "of", spelled as the
  category spells it. It becomes an alias of that answer.
- "reject": you are confident it is NOT an answer (wrong kind of thing, out of scope, made up, a duplicate phrase).
- "unsure": anything else. Prefer unsure over guessing: the owner reads the unsure ones.
Evidence lines, when present, are harvested source lines naming it; their absence is not proof it is wrong.
{P.scope_block(run.cid)}
Lines:
{listing}

Reply with only JSON: {{"verdicts": [{{"n": <line number>, "v": "accept"|"alias"|"reject"|"unsure", "of": "<answer, for alias only>", "why": "<at most 15 words>"}}, ...]}} with one entry per line."""

    def check(d):
        vs = d.get("verdicts") if isinstance(d, dict) else None
        if not isinstance(vs, list):
            raise ValueError('expected {"verdicts": [...]}')
        got = {}
        for v in vs:
            if not (isinstance(v, dict) and isinstance(v.get("n"), int) and v.get("v") in ("accept", "alias", "reject", "unsure")
                    and isinstance(v.get("why"), str) and (v["v"] != "alias" or isinstance(v.get("of"), str) and v["of"].strip())):
                raise ValueError(f"bad verdict {v!r}: needs n (int), v accept|alias|reject|unsure, why (str), of (str) for alias")
            got[v["n"]] = v
        if set(got) != set(range(len(rows))):
            raise ValueError(f"verdicts must cover lines 0..{len(rows) - 1} exactly once; missing {sorted(set(range(len(rows))) - set(got))[:10]}")
        return got

    got = llm.call("sonnet", prompt, check, log=run.log("inbox-triage"))
    return {rows[k]["i"]: got[k] for k in range(len(rows))}


def triage(cid: str, dry: bool) -> str:
    run = P.Run(cid)
    b = P.parse_bank(run.bank)
    if b["status"] != "approved":
        raise TriageError(f"{cid} is {b['status']}: only approved categories are triaged")
    rows = inbox(run.bank)
    if not rows:
        return f"{cid}: Inbox empty"
    owner_names = [r for r in rows if PI.TITLED.match(r["names"][0])]
    ask = [r for r in rows if r not in owner_names]
    verdicts: dict[int, dict] = {}
    for k in range(0, len(ask), CHUNK):
        verdicts |= judge(run, b, ask[k:k + CHUNK])
    by = {v: [r for r in ask if verdicts[r["i"]]["v"] == v] for v in ("accept", "alias", "reject", "unsure")}

    # An alias needs a tiered answer to attach to: the line that holds that name (else the owner decides).
    line_of = alias_targets(run.bank.read_text())
    for r in list(by["alias"]):
        t = line_of.get(misses.norm(verdicts[r["i"]]["of"]))
        if t is None:
            by["alias"].remove(r)
            by["unsure"].append(r)
        else:
            r["target"], r["target_line"] = t, run.bank.read_text().split("\n")[t]

    # Precision guard on what would become playable, the re-source's two-stage gate: a first sample below 90% sends
    # its flagged names back to the Inbox and a second sample of the rest decides; a second fail accepts nothing.
    # (The Haiku reviewer is weaker than the sorter: its flags hold back single names, not the whole batch alone.)
    note = ""
    acc = by["accept"]

    def review(pool: list[dict]) -> tuple[int, int, set[str], list[str], set[str]]:
        pick = spread(pool)
        sample = [{"name": r["names"][0], "aliases": r["names"][1:], "tier": PI.HEADINGS[r["tier"]]} for r in pick]
        rv = P.review_answers(run, sample, "inbox-triage")
        bad = {n for n, v in rv.items() if not v["member"]}
        return (sum(v["member"] for v in rv.values()), len(sample), bad, [f"{n} ({rv[n]['why']})" for n in bad],
                {x["name"] for x in sample})

    if acc:
        m1, of1, bad, flagged, seen = review(acc)
        note = f"precision check {m1}/{of1}"
        ok = m1 / of1 >= P.MIN_PRECISION or len(acc) <= SAMPLE  # every accepted name reviewed: only the flagged stay
        if not ok:
            pool2 = second_pool(acc, seen)
            if pool2:
                m2, of2, bad2, fl2, _ = review(pool2)
                bad |= bad2
                flagged += fl2
                ok = m2 / of2 >= P.MIN_PRECISION
                note += f", second sample {m2}/{of2}"
        if flagged:
            note += f"; flagged (stayed in the Inbox): {'; '.join(flagged)}"
        if not ok:
            note += f"; below {P.MIN_PRECISION:.0%}: nothing accepted"
            by["unsure"] += acc
            by["accept"] = acc = []
        else:
            by["unsure"] += [r for r in acc if r["names"][0] in bad]
            by["accept"] = acc = [r for r in acc if r["names"][0] not in bad]

    if dry:
        return (f"{cid}: {len(rows)} Inbox -> accept {len(acc)}, alias {len(by['alias'])}, reject {len(by['reject'])}, unsure {len(by['unsure'])}, "
                f"owner-named {len(owner_names)} (dry run); {note}")

    with P.global_lock("bank"):
        lines = run.bank.read_text().split("\n")
        stale = [r["line"] for r in rows if r["i"] >= len(lines) or lines[r["i"]] != r["line"]]
        stale += [r["target_line"] for r in by["alias"] if lines[r["target"]] != r["target_line"]]
        if stale:  # the file changed during the calls: line numbers no longer point at what was judged
            raise TriageError(f"{cid}: the bank file changed during triage ({stale[:3]}): rerun")
        taken = misses.playable_keys(run.bank.read_text())
        moved, clashed = {h: [] for h in PI.HEADINGS.values()}, []
        drop = set()
        for r in acc:
            if {misses.norm(n) for n in r["names"]} & taken:
                clashed.append(r)
                continue
            moved[PI.HEADINGS[r["tier"]]].append(f"- {' | '.join(r['names'])} (auto)")
            taken |= {misses.norm(n) for n in r["names"]}  # a second row (or an alias below) must not reuse these keys
            drop.add(r["i"])
        drop |= {r["i"] for r in by["reject"]}
        aliased = []
        for r in by["alias"]:  # appended to the target's names, before an (auto) suffix; never another line's key
            new = [n for n in r["names"] if misses.norm(n) not in taken]
            if new:
                t = lines[r["target"]]
                m = re.search(r"\s+\(auto\)$", t)
                head, tail = (t[:m.start()], t[m.start():]) if m else (t, "")
                lines[r["target"]] = head + " | " + " | ".join(new) + tail
                taken |= {misses.norm(n) for n in new}
            aliased.append(f"{r['names'][0]} -> {verdicts[r['i']]['of']}")
            drop.add(r["i"])
        out = [l for i, l in enumerate(lines) if i not in drop]
        for head, new in moved.items():
            if new:
                into_tier(out, head, new)
        text = "\n".join(out)
        run.bank.write_text(text.rstrip("\n") + "\n")
        if by["reject"]:
            REJECTED.mkdir(parents=True, exist_ok=True)
            rf = REJECTED / f"{cid}.md"
            head = rf.read_text() if rf.exists() else (f"# Rejected from the {cid} Inbox\n\nLines inbox-triage.py judged not answers "
                                                      f"(Sonnet). Move one back to the bank's Inbox to rescue it.\n")
            stamp = f"{datetime.now(timezone.utc):%Y-%m-%d}"
            rf.write_text(head.rstrip("\n") + "\n\n" + f"## {stamp}\n\n"
                          + "\n".join(f"{r['line']} — {verdicts[r['i']]['why']}" for r in by["reject"]) + "\n")
    report = REPO / "bank" / "reports" / f"{cid}.md"
    text = report.read_text() if report.exists() else f"# Scoring report\n\nNo scoring report was written for {cid}.\n"
    acc_names = [r["names"][0] for r in acc if r not in clashed]
    entry = (f"### {datetime.now(timezone.utc):%Y-%m-%d %H:%M UTC} (Sonnet; {note or 'nothing accepted'})\n\n"
             f"- Accepted into their suggested tiers as (auto), no source names them ({len(acc_names)}): {', '.join(acc_names) or 'none'}.\n"
             f"- Folded into an existing answer as an alias ({len(aliased)}): {', '.join(aliased) or 'none'}.\n"
             f"- Rejected to design/inbox-rejected/{cid}.md: {len(by['reject'])}.\n"
             f"- Left for you in the Inbox: {len(by['unsure']) + len(owner_names) + len(clashed)} "
             f"({len(by['unsure'])} unsure, {len(owner_names)} titles to name, {len(clashed)} clash with a tiered name).\n")
    # Each run adds an entry (a later run must not hide what an earlier one moved).
    m = re.search(r"\n## Inbox triage\n.*?(?=\n## (?!#)|\Z)", text, flags=re.S)
    if m:
        text = text[:m.end()].rstrip("\n") + "\n\n" + entry + text[m.end():]
    else:
        text = text.rstrip("\n") + "\n\n## Inbox triage\n\nscripts/bank/inbox-triage.py, newest last.\n\n" + entry
    report.write_text(text)  # before the names stages: a failure there must not lose the record of what moved
    if acc_names:
        for st in NAME_STAGES:
            run.state["stages"].pop(st, None)
        try:
            P.run_stages(run, NAME_STAGES, False, True)
        except Exception as e:
            raise TriageError(f"{cid}: the Inbox moves are written (see its report) but the names stages failed, so "
                              f"bank/links and bank/search lack the accepted answers: rerun python3 -I scripts/bank/"
                              f"inbox-triage.py {cid} --names-only ({type(e).__name__}: {e})") from e
    return (f"{cid}: {len(rows)} Inbox -> accepted {len(acc_names)}, aliased {len(aliased)}, rejected {len(by['reject'])}, "
            f"left {len(by['unsure']) + len(owner_names) + len(clashed)}; {note or 'nothing accepted'}")


def names_only(cid: str) -> str:
    """Rerun just the names stages (aliases, links, search) after a triage whose names stages failed."""
    run = P.Run(cid)
    for st in NAME_STAGES:
        run.state["stages"].pop(st, None)
    P.run_stages(run, NAME_STAGES, False, True)
    return f"{cid}: names stages rerun"


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    dry = "--dry-run" in sys.argv
    if "--names-only" in sys.argv:
        for c in args:
            print(names_only(c), flush=True)
        return
    jobs = int(sys.argv[sys.argv.index("--jobs") + 1]) if "--jobs" in sys.argv else 4
    if "--jobs" in sys.argv:
        args.remove(str(jobs))
    if "--approved" in sys.argv:
        args = [p.stem for p in sorted((REPO / "bank").glob("*/*.md"))
                if p.parent.name not in ("reports", "links", "search", "sources") and p.name != "index.md"
                and P.parse_bank(p)["status"] == "approved"]
    if not args:
        raise SystemExit(__doc__)
    fails = []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(triage, c, dry): c for c in args}
        for f in concurrent.futures.as_completed(futs):
            try:
                print(f.result(), flush=True)
            except Exception as e:  # noqa: BLE001  # one category's failure is reported, the rest still run
                fails.append(futs[f])
                print(f"{futs[f]}: FAILED: {type(e).__name__}: {e}", flush=True)
    if not dry:
        import subprocess  # noqa: PLC0415
        r = subprocess.run(["npm", "run", "-s", "bank:index"], cwd=REPO, capture_output=True, text=True)
        if r.returncode:
            raise SystemExit(f"npm run bank:index failed:\n{(r.stdout + r.stderr)[-3000:]}")
    if fails:
        raise SystemExit(f"FAILED: {', '.join(fails)}")


if __name__ == "__main__":
    main()

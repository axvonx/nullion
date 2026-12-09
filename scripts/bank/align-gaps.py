#!/usr/bin/env python3
"""Apply align's `gap` rows: names the card says are in, that the matcher rejects (docs/category-card.md, Phase 1 step 2).

Usage: python3 -I scripts/bank/align-gaps.py <align run dir> [--dry-run]

Owner, 2026-12-08: "(1) yes" to adding the full run's gaps as (auto) lines, scored by score.py. A gap is a guess
both J_text and J_card called in, that the game's matcher rejects. Many are not missing answers: a short form of an
answer the bank has ("IE"), two names joined, a level that maps to several answers. So each is judged, once per
category, by Sonnet, given the prompt, the subtitle, the scope spec, every answer the category has, and the guess's
English Wikipedia article and categories when one resolves:
  new    a distinct real member under a name players type -> an (auto) line (Sonnet's canonical name first, the
         guess as an alias when it differs); an Inbox line with that name is promoted instead (it keeps its record);
  alias  a name for exactly one existing answer (another spelling, a short form, or a level-shifted form pointing
         only to it: the metonymy rule, docs/decisions.md 2026-12-07) -> appended to that answer, after the alias
         pass's mechanical checks (align-forms.py's `mechanical`);
  no     anything else, with the reason.
Then the names stages (aliases, links, search) run for the categories with new lines, and score.py's tiers place
the new lines (they are written to Race condition first: score.py only scores tiered lines). Only the new lines
move; every other line keeps its tier. Report: design/align/gaps-<run>.md.
"""
import concurrent.futures
import importlib.util
import json
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal as W  # noqa: E402  # pyright: ignore[reportMissingImports]


def _load(name: str, file: str):
    spec = importlib.util.spec_from_file_location(name, HERE / file)
    m = importlib.util.module_from_spec(spec)  # pyright: ignore[reportArgumentType]
    spec.loader.exec_module(m)  # pyright: ignore[reportOptionalMemberAccess]
    return m


AF = _load("align_forms", "align-forms.py")  # mechanical(), AP (the alias pass's helpers)
AL = _load("align", "align.py")  # card_text()
PROVISIONAL = "Race condition"

JUDGE = """A computing trivia game asks "{p}"{sub}. Its formal definition (the scope spec):
---
{card}
---
Every answer the category already has (names of one answer joined by |):
{entries}

Two readers judged each guess below a member by that definition, but the game does not accept it. Decide each:
- "new": a distinct, real member that is not already above, under a name players type. Give the name it should be
  listed under (the usual full name; may equal the guess). Obscure is no reason to reject, but a person, product or
  thing you cannot confirm exists is "no".
- "alias": a name for exactly ONE answer above (another spelling, an abbreviation, or a version, instance,
  invocation or value of it that points to it and to nothing else). Give that answer's first name exactly as above.
- "no": not a member by the definition, two things joined into one, a level that maps to several answers, a broader
  or generic description, or a thing you cannot confirm.
Reply with ONLY a JSON object mapping each guess, exactly as written, to [verdict, name, reason]: name is the new
answer's name for "new", the existing answer's first name for "alias", "" for "no"; reason under 15 words.
{items}"""


def wiki(guess: str) -> str:
    t = W.resolve(guess)
    if not t:
        return "no English Wikipedia article by this title"
    if W.is_disambiguation(t):
        return f"Wikipedia: '{t}' is a disambiguation page"
    cats = [c.removeprefix("Category:") for c in W.page_categories(t)][:8]
    return f"Wikipedia article '{t}' (categories: {'; '.join(cats) or 'none'})"


def judge(cid: str, c: dict, entries: list[list[str]]) -> dict[str, list[str]]:
    guesses = {r["guess"] for r in c["rows"]}
    firsts = {n[0] for n in entries}
    card, _ = AL.card_text(cid, c["prompt"])
    items = "\n".join(f"- {json.dumps(r['guess'], ensure_ascii=False)}: named by {', '.join(r['from'])}; "
                      f"clause cited: {r.get('clause') or 'none'}; {wiki(r['guess'])}" for r in c["rows"])

    def ok(o):
        if not isinstance(o, dict) or set(o) != guesses:
            raise ValueError(f"reply must map exactly these guesses: {sorted(guesses)}")
        for g, v in o.items():
            if not (isinstance(v, list) and len(v) == 3 and v[0] in ("new", "alias", "no") and all(isinstance(x, str) for x in v)):
                raise ValueError(f"{g!r}: expected [\"new\"|\"alias\"|\"no\", name, reason]")
            if v[0] == "alias" and v[1] not in firsts:
                raise ValueError(f"{g!r}: alias target {v[1]!r} is not an answer's first name as listed")
            if v[0] == "new" and not v[1].strip():
                raise ValueError(f"{g!r}: a new answer needs its name")
        return o
    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "align-gaps.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    sub = f' with the subtitle "{c["subtitle"]}"' if c.get("subtitle") else ""
    prompt = JUDGE.format(p=c["prompt"], sub=sub, card=card,
                          entries="\n".join(" | ".join(n) for n in entries) or "(none)", items=items)
    return llm.call("sonnet", prompt, ok, log=log)


def short_ok(alias: str) -> bool:
    """A short alias the alias pass's 3-character rule would drop, allowed here (owner, 2026-12-09: "yes, same with 1
    character"). Safe because a key under 5 characters matches only exactly (match.ts typoBudget) and derived short
    forms under 3 are never made. One character only when it is written as that character: normalize() strips
    punctuation, so "n!" would key as "n" and a bare letter would score factorials."""
    k = BE.game_key(alias)
    return len(k) >= 2 or (len(k) == 1 and len(alias.strip()) == 1)


def place_new(b: BE.Bank, name: str, guess: str) -> tuple[str | None, str]:
    """Add a new (auto) line in the provisional tier, or promote the Inbox line that holds it. Returns (why not, or
    None; the line's first name)."""
    names: list[str] = []
    for n in [*name.split("|"), guess]:  # a judge may write a name with its alias ("E | RV32E"): split, once each
        if n.strip() and BE.norm(n) not in {BE.norm(x) for x in names}:
            names.append(n.strip())
    if not all(BE.game_key(n) for n in names):
        return "the matcher cannot key it", names[0]
    tiered = {BE.norm(k): e.name for _, e in b.tiered() for k in e.names}
    if (hit := next((tiered[BE.norm(n)] for n in names if BE.norm(n) in tiered), None)):
        return f"already a name of {hit}", name
    inbox = [e for e in b.inbox() if {BE.norm(n) for n in e.names} & {BE.norm(n) for n in names}]
    if len(inbox) > 1:
        return f"matches {len(inbox)} Inbox lines", name
    if inbox:
        e = inbox[0]
        b.promote(e.name, BE.SUGGEST[PROVISIONAL])
        missing = [n for n in names if BE.norm(n) not in {BE.norm(k) for k in e.names}]
        if missing:
            b.add_aliases(e.name, missing)
        return None, e.name
    b.sections.setdefault(PROVISIONAL, []).append(BE.Entry(names, auto=True))
    return None, names[0]


def matcher(probes: dict[str, list[str]]) -> dict[str, dict[str, str]]:
    tmp = REPO / "design" / "align" / ".gaps-match"
    tmp.mkdir(exist_ok=True)
    return AL.match(probes, tmp)


def main() -> None:
    args = sys.argv[1:]
    dry = "--dry-run" in args
    args = [a for a in args if a != "--dry-run"]
    if len(args) != 1:
        raise SystemExit(__doc__)
    run = pathlib.Path(args[0])
    by_cat: dict[str, dict] = {}
    for f in sorted(run.glob("*.json")):
        d = json.loads(f.read_text())
        rows = [x for x in d["rows"] if x["class"] == "gap"]
        if rows:
            by_cat[d["id"]] = {"prompt": d["prompt"], "subtitle": d.get("subtitle"), "rows": rows}
    files = BE.bank_files()
    dictionary = AF.AP.words()
    verdicts: dict[str, dict] = {}
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        futs = {ex.submit(judge, cid, c, [e.names for _, e in BE.Bank(files[cid]).tiered()]): cid
                for cid, c in by_cat.items()}
        for f, cid in futs.items():
            verdicts[cid] = f.result()

    out: dict[str, list[dict]] = {}  # cid -> [{guess, verdict, name, why, outcome}]
    new_lines: dict[str, list[str]] = {}
    for cid, c in sorted(by_cat.items()):
        b = BE.Bank(files[cid])
        for r in c["rows"]:
            g = r["guess"]
            v, name, why = verdicts[cid][g]
            row = {"guess": g, "verdict": v, "name": name, "why": why}
            if v == "alias":
                m = AF.mechanical(g, name, b, dictionary)
                if m == "shorter than 3 characters" and short_ok(g):
                    m = None
                if m:
                    row["outcome"] = f"dropped: {m}"
                else:
                    if not b.add_aliases(name, [g]):
                        raise AssertionError(f"{cid}: {g!r} passed the checks but add_aliases skipped it")
                    row["outcome"] = "alias added"
            elif v == "new":
                m, first = place_new(b, name, g)
                row["outcome"] = f"dropped: {m}" if m else "new line"
                if not m:
                    row["name"] = first
                    new_lines.setdefault(cid, []).append(first)
            else:
                row["outcome"] = "dropped"
            out.setdefault(cid, []).append(row)
        if not dry and b.render() != b.text:
            BE.write_bank(b, index=False)

    tiers: dict[str, dict[str, str]] = {}
    if not dry and new_lines:
        BE.reindex()
        ids = sorted(new_lines)
        r = subprocess.run([sys.executable, "-I", str(HERE / "inbox-triage.py"), *ids, "--names-only"], cwd=REPO)
        if r.returncode != 0:
            raise SystemExit("the names stages failed: the new lines are written in Race condition; rerun "
                             f"inbox-triage.py {' '.join(ids)} --names-only, then this script's scoring")
        tiers = score_new(new_lines)
        BE.reindex()

    accepted: dict[str, dict[str, str]] = {}
    if not dry:
        probes = {cid: [x["guess"] for x in rows if x["outcome"] in ("alias added", "new line")] for cid, rows in out.items()}
        accepted = matcher({k: v for k, v in probes.items() if v})

    counts: dict[str, int] = {}
    for rows in out.values():
        for x in rows:
            counts[x["outcome"].split(":")[0]] = counts.get(x["outcome"].split(":")[0], 0) + 1
    rep = [f"# Gaps from align's full run ({run.name})", "",
           "`scripts/bank/align-gaps.py` (owner, 2026-12-08: \"(1) yes\"). Sonnet judged each gap against the scope spec "
           "and the category's answers: new answer, alias of one answer, or no. New lines were tiered by score.py.", "",
           ", ".join(f"{v} {k}" for k, v in sorted(counts.items())) + (" (dry run: nothing written)" if dry else "") + ".", ""]
    unmatched = []
    for cid, rows in sorted(out.items()):
        rep += [f"## {cid}: {by_cat[cid]['prompt']}", ""]
        for x in rows:
            m = accepted.get(cid, {}).get(x["guess"])
            if x["outcome"] in ("alias added", "new line") and m is not None and not m.startswith("accepted"):
                unmatched.append(f"{cid}: {x['guess']} -> {m}")
            tier = tiers.get(cid, {}).get(x["name"]) if x["outcome"] == "new line" else None
            target = f" → {x['name']}" if x["name"] and x["name"] != x["guess"] else ""
            rep.append(f"- {'**' + x['outcome'] + '**' if x['outcome'] in ('alias added', 'new line') else x['outcome']}: "
                       f"{x['guess']}{target}{f' ({tier})' if tier else ''} — Sonnet: {x['why']}"
                       + (f" — matcher: {m}" if m else ""))
        rep.append("")
    path = REPO / "design" / "align" / f"gaps-{run.name}.md"
    path.write_text("\n".join(rep))
    print(f"{counts}; report {path.relative_to(REPO)}")
    if unmatched:
        raise SystemExit(f"{len(unmatched)} added names the matcher does not accept:\n" + "\n".join(unmatched))


def score_new(new_lines: dict[str, list[str]]) -> dict[str, dict[str, str]]:
    """score.py's tier for each new line; only those lines move (every other line keeps its tier)."""
    S = _load("score", "score.py")
    ev = S.Evidence(sorted(new_lines))
    placed: dict[str, dict[str, str]] = {}
    for cid, names in sorted(new_lines.items()):
        rows = {r["name"]: r for r in S.score(cid, ev)}
        b = BE.Bank(BE.bank_file(cid))
        for n in names:
            t = S.HEADINGS[rows[n]["tier"]]
            placed.setdefault(cid, {})[n] = t
            if t != PROVISIONAL:
                b.set_tier(n, t)
        if b.render() != b.text:
            BE.write_bank(b, index=False)
    return placed


if __name__ == "__main__":
    main()

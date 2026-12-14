#!/usr/bin/env python3
"""Hybrids a sibling exclusion turns away: GitHub #9's cross-category report. Read-only: nothing in bank/ changes.

Usage: python3 -I scripts/bank/hybrids.py [<id>... | --all] [--out DIR]

A card that excludes another category by its label ("not static site generators") also turns away a thing that is
both: Publii is a static site generator and, by its maker's own words, a desktop CMS, so cms never harvested it
(GitHub #9). Owner, 2026-12-14: "yes", find the hybrids before rewriting any exclusion. Per approved category C:
  1. pairs (Haiku): which other bank categories S does C's card exclude by label? Given C's card (its out-rules) and
     every category's prompt; it names only categories the card's words point at.
  2. scan (Sonnet; a Haiku scan lost 9 of 10 static-site-generator hybrids in cms): S's answers that C's matcher does not accept; which are ALSO members of C by C's own property,
     setting the label exclusion aside? Obscure is no reason to reject.
  3. confirm (Sonnet, a second call on the flagged names only): both calls must call it a hybrid.
Report: <out>/README.md (pairs, hybrids, counts) and <out>/<id>.json.
"""
import concurrent.futures
import datetime
import importlib.util
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

_s = importlib.util.spec_from_file_location("align", HERE / "align.py")
AL = importlib.util.module_from_spec(_s)  # pyright: ignore[reportArgumentType]
_s.loader.exec_module(AL)  # pyright: ignore[reportOptionalMemberAccess]

UNLISTED = "__unlisted__"  # a scan's key for names the model gave that are on no listed line

PAIRS = """A computing trivia game's category "{p}" is defined by this card:
---
{card}
---
Which of the game's OTHER categories below does this card exclude by name or label (a line like "not static site
generators" or "wiki engines: the wiki category has them" excludes that category's members as a group)? Only
categories the card's own words point at; not ones it merely differs from. Reply with ONLY a JSON object:
{{"excluded": ["<category id>", ...]}}
Categories (id: prompt):
{cats}"""

SCAN = """Category C of a computing trivia game: "{p}". Its card:
---
{card}
---
The card keeps out "{sp}" (category S) as a group. But a thing can be both: Publii is a static site generator and,
in its maker's words, a desktop CMS and offline website builder, so it is ALSO a CMS. Below are S's answers. Which
are ALSO members of C by C's own definition, judged on what the thing is and does, setting aside only the rule that
excludes S as a group? Most will not be. Obscure is no reason to reject; a thing you cannot place is not a hybrid.
Reply with ONLY a JSON object mapping each hybrid's name, exactly as written below, to a reason under 15 words:
{{"<name>": "<reason>"}} ({{}} if none).
{names}"""


def approved_ids(texts: dict[str, str]) -> list[str]:
    return sorted(c for c, t in texts.items() if re.search(r"^id: .*status: approved", t, re.M))


def main() -> None:
    args = sys.argv[1:]
    out = REPO / "design" / "align" / f"hybrids-{datetime.date.today().isoformat()}"
    if "--out" in args:
        i = args.index("--out")
        out = pathlib.Path(args[i + 1])
        del args[i:i + 2]
    files = BE.bank_files()
    texts = {c: f.read_text() for c, f in files.items()}
    prompts = {c: t.splitlines()[0].removeprefix("# ").strip() for c, t in texts.items()}
    approved = approved_ids(texts)
    ids = approved if args == ["--all"] else args
    if not ids or set(ids) - set(approved):
        raise SystemExit(f"name approved category ids or --all (not approved: {sorted(set(ids) - set(approved))})")
    out.mkdir(parents=True, exist_ok=True)
    logs = out / "logs"
    logs.mkdir(exist_ok=True)
    scans = out / "scans"
    scans.mkdir(exist_ok=True)
    names = {c: [e.names for _, e in BE.Bank(f).tiered()] for c, f in files.items()}
    cats = "\n".join(f"{c}: {p}" for c, p in sorted(prompts.items()))

    def card(c: str) -> str:
        bank_line = next((l[2:].strip() for l in texts[c].splitlines() if l.startswith("> ")), prompts[c])
        return AL.card_text(c, bank_line)[0]

    def pairs(c: str) -> list[str]:
        def ok(o):
            if not (isinstance(o, dict) and isinstance(o.get("excluded"), list)):
                raise ValueError('expected {"excluded": [ids]}')
            bad = [x for x in o["excluded"] if x not in prompts or x == c]
            if bad:
                raise ValueError(f"not other category ids: {bad[:5]}")
            return sorted(set(o["excluded"]))
        return llm.call("haiku", PAIRS.format(p=prompts[c], card=card(c), cats=cats), ok, log=logs / f"{c}.log")

    cache = out / "pairs.json"  # the pair stage is ~220 Haiku calls: a rerun after a later failure reuses it
    found: dict[str, list[str]] = json.loads(cache.read_text()) if cache.exists() else {}
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        todo_ids = [c for c in ids if c not in found]
        found.update(dict(zip(todo_ids, ex.map(pairs, todo_ids))))
    cache.write_text(json.dumps(found, indent=1, sort_keys=True) + "\n")
    todo = [(c, s) for c in ids for s in found[c] if names[s]]
    # what C's matcher already accepts is no hybrid to find: one matcher run over every pair's names
    probes: dict[str, list[str]] = {}
    for c, s in todo:
        probes.setdefault(c, []).extend(x for n in names[s] for x in n)  # every name: "110 | POP3" is POP3
    tmp = out / ".match"
    tmp.mkdir(exist_ok=True)
    verdict = AL.match({c: sorted(set(v)) for c, v in probes.items()}, tmp)

    def taken(c: str, n: list[str]) -> bool:
        """C's matcher already accepts the line under one of its names: nothing to find."""
        return any(verdict[c][x].startswith("accepted") for x in n)

    def scan(pair: tuple[str, str], k: int, only: dict[str, str] | None = None) -> dict[str, str]:
        c, s = pair
        cand = [n for n in names[s] if not taken(c, n)]
        if only is not None:
            cand = [n for n in cand if n[0] in only]
        if not cand:
            return {}
        # a reply's stray space or case, or one of a line's other names, is that line
        firsts = {x.strip().casefold(): n[0] for n in cand for x in reversed(n)}

        def ok(o):
            if not isinstance(o, dict) or not all(isinstance(v, str) for v in o.values()):
                raise ValueError("reply must be a JSON object of name -> reason")
            # A name on no listed line ("Intel Graphics Technology Gen11") is a bad reply about one name, not about the
            # pair: it is kept under "unlisted" and shown in the report, not added and not allowed to sink the run.
            res = {firsts[k.strip().casefold()]: v for k, v in o.items() if k.strip().casefold() in firsts}
            unlisted = sorted(k for k in o if k.strip().casefold() not in firsts)
            return {**res, **({UNLISTED: unlisted} if unlisted else {})}
        cached = scans / f"{c}--{s}-{k}.json"  # every finished scan is kept: a later failure must not cost it again
        if cached.exists():
            return json.loads(cached.read_text())
        body = SCAN.format(p=prompts[c], card=card(c), sp=prompts[s], names="\n".join(" | ".join(n) for n in cand))
        # Sonnet both times: a Haiku scan kept 1 of the 10 static-site-generator hybrids in cms (2026-12-14 spike)
        res = llm.call("sonnet", body, ok, log=logs / f"{c}--{s}-{k}.log")
        cached.write_text(json.dumps(res, ensure_ascii=False) + "\n")
        return res

    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        first = dict(zip(todo, ex.map(lambda p: scan(p, 0), todo)))
        flagged = [p for p in todo if set(first[p]) - {UNLISTED}]
        second = dict(zip(flagged, ex.map(lambda p: scan(p, 1, first[p]), flagged)))

    md = ["# Hybrids a sibling exclusion turns away (GitHub #9)", "",
          "`scripts/bank/hybrids.py`, read-only. Per approved category C: the categories S its card excludes by label "
          "(Haiku), then S's answers C's matcher rejects that are also members of C by its own property (Sonnet twice: "
          "a scan, then a confirming call on what it flagged; both must agree).", ""]
    total = 0
    rows = []
    for c in ids:
        res = {"id": c, "excluded": found[c], "hybrids": {}}
        for s in found[c]:
            p = (c, s)
            live = {n[0] for n in names[s] if not taken(c, n)}  # a cached scan predates the any-name check
            both = {n: first[p][n] for n in second.get(p, {}) if n in first.get(p, {}) and n in live}
            if both:
                res["hybrids"][s] = both
                total += len(both)
                rows.append((c, s, both))
        (out / f"{c}.json").write_text(json.dumps(res, indent=1, ensure_ascii=False) + "\n")
    md.insert(4, f"{len(ids)} categories; {len(todo)} sibling exclusions with answers; {total} hybrids in "
                 f"{len(rows)} pairs.\n")
    for c, s, both in sorted(rows, key=lambda r: -len(r[2])):
        md += [f"## {c} excludes {s}: {len(both)}", "", *[f"- {n}: {why}" for n, why in sorted(both.items())], ""]
    unl = [(c, s, sorted(set(first.get((c, s), {}).get(UNLISTED, [])) | set(second.get((c, s), {}).get(UNLISTED, []))))
           for c, s in todo]
    unl = [u for u in unl if u[2]]
    if unl:
        md += ["## Named outside the list (not counted)", "",
               "The model named these as hybrids, but they are on none of the sibling's lines: a name the bank lacks, or a "
               "mangled one.", "", *[f"- {c} ← {s}: {', '.join(n)}" for c, s, n in unl], ""]
    md += ["## Every sibling exclusion found", "", *[f"- {c}: {', '.join(found[c])}" for c in ids if found[c]], ""]
    (out / "README.md").write_text("\n".join(md))
    print(f"{total} hybrids in {len(rows)} pairs of {len(todo)}; report {out / 'README.md'}")


if __name__ == "__main__":
    main()

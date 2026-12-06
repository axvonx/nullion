#!/usr/bin/env python3
"""Compare source finders: which model's web search finds pages that add the most REAL answers.

Usage: python3 -I scripts/research/searcher-compare.py <model id>...
Reads design/authority/discovery/<model>/<id>.checked.json (from NULLION_AUTHORITY_MODEL=<model>
scripts/bank/discover-authorities.py). Every candidate page's new items, pooled across the models per category, are
judged once by misses.judge (Haiku, the scope spec binding); verdicts are cached in
design/authority/discovery/compare-verdicts.json. Writes design/authority/discovery/compare.md. Changes no bank file.
Caveat: discover-authorities keeps at most 300 new items per page, so a long page is undercounted.
"""
import concurrent.futures
import json
import pathlib
import sys

REPO = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

D = REPO / "design" / "authority" / "discovery"
CACHE = D / "compare-verdicts.json"


def new_items(model: str, cid: str) -> set[str] | None:
    f = D / model / f"{cid}.checked.json"
    if not f.exists():
        return None
    return {x for p in json.loads(f.read_text()) if p.get("candidate") for x in p.get("new", [])}


def bare(x: str) -> str:
    b = x.strip().strip('"\'\u201c\u201d\u2018\u2019`').strip()
    if not b:
        raise ValueError(f"item {x!r} is only quote marks")
    return b


def main() -> int:
    models = sys.argv[1:]
    if not models:
        raise SystemExit(__doc__)
    cids = sorted({f.name.split(".")[0] for m in models for f in (D / m).glob("*.checked.json")})
    found = {(m, c): new_items(m, c) for m in models for c in cids}
    cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
    jobs = []
    for c in cids:
        path = misses.bank_file(c)
        text = path.read_text()
        scope_f = REPO / "scripts" / "bank" / "scopes" / f"{c}.md"
        scope = scope_f.read_text() if scope_f.exists() else ""
        prompt = pipeline.parse_bank(path)["prompt"]
        todo = sorted(set().union(*[s for (m, cc), s in found.items() if cc == c and s]) - set(cache.get(c, {})))
        for i in range(0, len(todo), misses.JUDGE_CHUNK):
            jobs.append((c, prompt, misses.accepts_line(text), todo[i:i + misses.JUDGE_CHUNK], scope))
    print(f"{len(jobs)} judge calls", flush=True)
    log = D / "compare.llm.log"
    with concurrent.futures.ThreadPoolExecutor(4) as ex:
        # Scraped items can carry quote marks ('"Modern"') that the model drops when echoing: judge the bare text.
        futs = {ex.submit(misses.judge, p, a, [bare(x) for x in g], log, s): (c, g) for c, p, a, g, s in jobs}
        for f in concurrent.futures.as_completed(futs):
            c, g = futs[f]
            for orig, v in zip(g, f.result()):  # a failed call raises here: no partial verdicts pass silently
                cache.setdefault(c, {})[orig] = {"member": v["member"], "tier": v.get("tier"), "why": v["why"]}
            CACHE.write_text(json.dumps(cache, indent=1, sort_keys=True, ensure_ascii=False) + "\n")
    md = ["# Source finders compared", "", "Real = items on a model's candidate pages that the bank lacks and Haiku judged "
          "members (scope spec binding). Unique = real items no other model's pages had. Unjudged pages capped at 300 new "
          "items each. `-` = no run for that model.", "",
          "| category | " + " | ".join(f"{m}: real (unique) / items" for m in models) + " |",
          "|---|" + "---|" * len(models)]
    tot = {m: [0, 0, 0] for m in models}
    for c in cids:
        real = {m: {x for x in (found[(m, c)] or ()) if cache[c][x]["member"]} for m in models}
        cells = []
        for m in models:
            items = found[(m, c)]
            if items is None:
                cells.append("-")
                continue
            others = set().union(*[real[o] for o in models if o != m])
            u = len(real[m] - others)
            cells.append(f"{len(real[m])} ({u}) / {len(items)}")
            tot[m][0] += len(real[m]); tot[m][1] += u; tot[m][2] += len(items)
        md.append(f"| {c} | " + " | ".join(cells) + " |")
    md.append("| **total** | " + " | ".join(f"**{a} ({b}) / {n}**" for a, b, n in tot.values()) + " |")
    (D / "compare.md").write_text("\n".join(md) + "\n")
    print("\n".join(md))
    return 0


if __name__ == "__main__":
    sys.exit(main())

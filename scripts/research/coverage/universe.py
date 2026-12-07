"""Experiment (2026-12-06, docs/research/proactive-coverage.md): the computing article universe.

Walks the local Wikipedia category graph down from discover.py's COMPUTING_ROOTS, breadth-first, to MAX_DEPTH,
and records each article with the shallowest depth it was reached at and the category it came through.
Writes design/coverage/universe.tsv (title, depth, via). Stdlib only; no model calls.
"""
import collections
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import discover  # noqa: E402
import wikilocal  # noqa: E402

MAX_DEPTH = int(sys.argv[1]) if len(sys.argv) > 1 else 5
OUT = ROOT / "design/coverage/universe.tsv"


def kids(cat: str, kind: str) -> list[str]:
    ns = 0 if kind == "page" else 14
    return [t for (t,) in wikilocal.db().execute(
        "SELECT p.title FROM lt JOIN cl ON cl.cat = lt.id AND cl.type = ? JOIN page p ON p.id = cl.page "
        "WHERE lt.title = ? AND p.ns = ? AND p.redirect = 0", (kind, cat, ns))]


def main() -> int:
    seen_cat = {c: 0 for c in discover.COMPUTING_ROOTS}
    frontier = sorted(discover.COMPUTING_ROOTS)
    articles: dict[str, tuple[int, str]] = {}
    per_depth = collections.Counter()
    for depth in range(MAX_DEPTH + 1):
        nxt = []
        for cat in frontier:
            for p in kids(cat, "page"):
                if p not in articles:
                    articles[p] = (depth, cat)
                    per_depth[depth] += 1
            if depth < MAX_DEPTH:
                for s in kids(cat, "subcat"):
                    if s not in seen_cat and not discover.MAINTENANCE.search(s):
                        seen_cat[s] = depth + 1
                        nxt.append(s)
        print(f"depth {depth}: {len(frontier)} categories, +{per_depth[depth]} articles, total {len(articles)}",
              flush=True)
        frontier = nxt
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with OUT.open("w") as f:
        for t, (d, via) in sorted(articles.items()):
            f.write(f"{t.replace('_', ' ')}\t{d}\t{via.replace('_', ' ')}\n")
    for probe in ["Memristor", "Racetrack_memory", "Ftrace", "Magnetic-core_memory", "Electron", "Cooper_pair"]:
        print(probe, articles.get(probe))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

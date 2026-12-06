#!/usr/bin/env python3
"""Turn source finding's fetched pages into a missed-guesses paste, for misses.py to judge and add to Inboxes.

Usage: python3 -I scripts/bank/authority-finds.py <out.md> <id>...
Reads design/authority/discovery/<id>.checked.json (scripts/bank/discover-authorities.py) and writes every new item
of every fetched page (candidate or not), in the game's paste format (`## <id> · <prompt>` sections of `- <item> · ×1` lines).
Then `python3 -I scripts/bank/misses.py <out.md>` judges them (Haiku, scope spec binding) and appends the real ones
to the Inbox, with a report next to <out.md>. A category with no checked file fails loudly, and so does a page whose new-item list is
not whole (pages_new); one with no new item on any page is named in a '# ' header line and skipped.
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

D = REPO / "design" / "authority" / "discovery"


def bare(x: str) -> str:
    """Scraped items can carry quote marks ('"Modern"') that the judge drops when echoing; ' · ×' would break a line."""
    b = x.strip().strip('"\'“”‘’`').strip().replace(" · ×", " ×")
    if not b:
        raise ValueError(f"item {x!r} is only quote marks")
    return b


def pages_new(cid: str, pages: list[dict]) -> list[list[str]]:
    """Every fetched page's whole new-item list, candidate or not (owner, 2026-12-06: only candidate pages, and only
    their first 300 items, once reached triage; Wikipedia's geometric-algorithms category never did). A page checked
    before `new_total` existed may hold a truncated list: refuse it rather than judge part of a page."""
    out = []
    for p in pages:
        if not p.get("ok"):
            continue
        if "new_total" not in p:
            raise SystemExit(f"{cid}: {p['url']} was checked by the capped discover-authorities.py (no new_total): "
                             f"rerun `discover-authorities.py --recheck {cid}`")
        if len(p["new"]) != p["new_total"]:
            raise SystemExit(f"{cid}: {p['url']} holds {len(p['new'])} new items of {p['new_total']}: a truncated list")
        out.append(p["new"])
    return out


def main() -> int:
    argv = sys.argv[1:]
    if len(argv) < 2:
        raise SystemExit(__doc__)
    out, ids = pathlib.Path(argv[0]), argv[1:]
    md, empty, total = ["# nullion missed guesses (Opus source finding, every fetched page's new items)", ""], [], 0
    for cid in ids:
        f = D / f"{cid}.checked.json"
        if not f.exists():
            raise SystemExit(f"{cid}: no {f.relative_to(REPO)}: run discover-authorities.py on it first")
        items = sorted({bare(x) for p in pages_new(cid, json.loads(f.read_text())) for x in p})
        if not items:
            empty.append(cid)
            continue
        md += [f"## {cid} · {pipeline.parse_bank(misses.bank_file(cid))['prompt']}", *[f"- {x} · ×1" for x in items], ""]
        total += len(items)
    if empty:
        md.insert(1, f"# no new items on any page (skipped): {', '.join(empty)}")  # misses.py skips '# ' lines
    out.write_text("\n".join(md) + "\n")
    print(f"{total} items in {len(ids) - len(empty)} categories to {out}; no new items: {len(empty)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

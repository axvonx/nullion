#!/usr/bin/env python3
"""Turn source finding's candidate pages into a missed-guesses paste, for misses.py to judge and add to Inboxes.

Usage: python3 -I scripts/bank/authority-finds.py <out.md> <id>...
Reads design/authority/discovery/<id>.checked.json (scripts/bank/discover-authorities.py) and writes every new item
of every candidate page, in the game's paste format (`## <id> · <prompt>` sections of `- <item> · ×1` lines).
Then `python3 -I scripts/bank/misses.py <out.md>` judges them (Haiku, scope spec binding) and appends the real ones
to the Inbox, with a report next to <out.md>. A category with no checked file fails loudly; one with no candidate
page is named in a '# ' header line and skipped.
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


def main() -> int:
    argv = sys.argv[1:]
    if len(argv) < 2:
        raise SystemExit(__doc__)
    out, ids = pathlib.Path(argv[0]), argv[1:]
    md, empty, total = ["# nullion missed guesses (Opus source finding, candidate pages' new items)", ""], [], 0
    for cid in ids:
        f = D / f"{cid}.checked.json"
        if not f.exists():
            raise SystemExit(f"{cid}: no {f.relative_to(REPO)}: run discover-authorities.py on it first")
        items = sorted({bare(x) for p in json.loads(f.read_text()) if p.get("candidate") for x in p.get("new", [])})
        if not items:
            empty.append(cid)
            continue
        md += [f"## {cid} · {pipeline.parse_bank(misses.bank_file(cid))['prompt']}", *[f"- {x} · ×1" for x in items], ""]
        total += len(items)
    if empty:
        md.insert(1, f"# no candidate page (skipped): {', '.join(empty)}")  # misses.py skips '# ' lines
    out.write_text("\n".join(md) + "\n")
    print(f"{total} items in {len(ids) - len(empty)} categories to {out}; no candidate page: {len(empty)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

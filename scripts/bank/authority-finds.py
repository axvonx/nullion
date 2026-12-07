#!/usr/bin/env python3
"""Turn source finding's fetched pages into a missed-guesses paste, for misses.py to judge and add to Inboxes.

Usage: python3 -I scripts/bank/authority-finds.py <out.md> <id>... [--shape-dropped]
Reads design/authority/discovery/<id>.checked.json (scripts/bank/discover-authorities.py) and writes every new item
of every fetched page (candidate or not), in the game's paste format (`## <id> · <prompt>` sections of `- <item> · ×1` lines).
Then `python3 -I scripts/bank/misses.py <out.md>` judges them (Haiku, scope spec binding) and appends the real ones
to the Inbox, with a report next to <out.md>. A category with no checked file fails loudly, and so does a page whose new-item list is
not whole (pages_new); one with no new item on any page is named in a '# ' header line and skipped.
--shape-dropped: only the items an old check's shape filter set apart (pages_new), judged once after it was removed;
it misses a numeric category's bare numbers (802.18), which only a recheck extracts.
Next to <out.md> it writes <out.md>.sources.json, {id: {item: [records]}}: the page URL(s) each item was listed on,
which misses.py stores as the Inbox line's evidence (scripts/bank/provenance.py).
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

D = REPO / "design" / "authority" / "discovery"


def bare(x: str) -> str:
    """Scraped items can carry quote marks ('"Modern"') that the judge drops when echoing; ' · ×' would break a line."""
    b = x.strip().strip('"\'“”‘’`').strip().replace(" · ×", " ×")
    if not b:
        raise ValueError(f"item {x!r} is only quote marks")
    return b


def pages_new(cid: str, pages: list[dict], only_shape_dropped: bool = False) -> list[tuple[str, list[str]]]:
    """Every fetched page's whole new-item list, candidate or not (owner, 2026-12-06: only candidate pages, and only
    their first 300 items, once reached triage; Wikipedia's geometric-algorithms category never did). A page checked
    before `new_total` existed may hold a truncated list: refuse it rather than judge part of a page. A page checked
    while discover-authorities still had its shape filter (until 2026-12-07) lists the filtered items apart, in
    `shape_dropped`: they are part of the page and are read too. `only_shape_dropped` reads only those, for the
    one-off run that judged them after the filter went (the rest of such a page was judged already, except bare
    numbers in a numeric category such as 802.18: the old check never extracted those; `discover-authorities.py
    --recheck` then a plain run reaches them)."""
    out = []
    for p in pages:
        if not p.get("ok"):
            continue
        if "new_total" not in p:
            raise SystemExit(f"{cid}: {p['url']} was checked by the capped discover-authorities.py (no new_total): "
                             f"rerun `discover-authorities.py --recheck {cid}`")
        if len(p["new"]) != p["new_total"]:
            raise SystemExit(f"{cid}: {p['url']} holds {len(p['new'])} new items of {p['new_total']}: a truncated list")
        if only_shape_dropped and "shape_dropped" not in p:
            raise SystemExit(f"{cid}: {p['url']} was checked without the shape filter (no shape_dropped): its new "
                             f"items are whole; run authority-finds.py without --shape-dropped")
        dropped = p.get("shape_dropped", [])
        out.append((p["url"], dropped if only_shape_dropped else p["new"] + dropped))
    return out


def main() -> int:
    only_dropped = "--shape-dropped" in sys.argv
    argv = [a for a in sys.argv[1:] if a != "--shape-dropped"]
    if len(argv) < 2:
        raise SystemExit(__doc__)
    out, ids = pathlib.Path(argv[0]), argv[1:]
    what = "items an old shape filter set apart" if only_dropped else "new items"
    md, empty, total = [f"# nullion missed guesses (Opus source finding, every fetched page's {what})", ""], [], 0
    sources: dict[str, dict[str, list[dict]]] = {}
    via = f"authority-finds.py ({out.name}; discover-authorities pages)"
    for cid in ids:
        f = D / f"{cid}.checked.json"
        if not f.exists():
            raise SystemExit(f"{cid}: no {f.relative_to(REPO)}: run discover-authorities.py on it first")
        by_item: dict[str, list[dict]] = {}
        for url, new in pages_new(cid, json.loads(f.read_text()), only_dropped):
            for x in new:
                recs = by_item.setdefault(bare(x), [])
                if all(r["source"] != url for r in recs):
                    recs.append(PV.record(url, via, text=x))
        items = sorted(by_item)
        sources[cid] = {x: by_item[x] for x in items}
        if not items:
            empty.append(cid)
            continue
        md += [f"## {cid} · {pipeline.parse_bank(misses.bank_file(cid))['prompt']}", *[f"- {x} · ×1" for x in items], ""]
        total += len(items)
    if empty:
        md.insert(1, f"# no new items on any page (skipped): {', '.join(empty)}")  # misses.py skips '# ' lines
    out.write_text("\n".join(md) + "\n")
    misses.sidecar(out).write_text(json.dumps(sources, indent=1, ensure_ascii=False) + "\n")
    print(f"{total} items in {len(ids) - len(empty)} categories to {out}; no new items: {len(empty)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

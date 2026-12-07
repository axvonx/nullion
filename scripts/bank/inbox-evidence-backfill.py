#!/usr/bin/env python3
"""Record where existing Inbox lines were found, for lines written before the scripts kept it (2026-12-06). Local, no LLM.

  python3 -I scripts/bank/inbox-evidence-backfill.py <id>... | --all  [--dry-run]

For every Inbox line without a record in scripts/bank/measure/<id>/inbox-evidence.json it looks the line's names up
(scripts/bank/provenance.py Finder): the fetched pages of design/authority/discovery/<id>.checked.json that list it
(by the game's key), the harvested lines of scripts/bank/mined/<id>/batch-NN.txt that name it, "model memory" when
the filter kept it from memory, and records "unknown" when nothing is found. Lines that already have a record are
left alone. Writes under the bank lock (bankedit.write keeps the same file). Prints counts per status
(approved first) and per kind of evidence.
"""
import collections
import json
import sys

import pathlib

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

VIA = "inbox-evidence-backfill.py (reconstructed)"


def kind(recs: list[dict]) -> str:
    """The best evidence a line got: page, wiki, harvested line, model memory, unknown."""
    srcs = [r["source"] for r in recs]
    if any(s.startswith("http") for s in srcs):
        return "page"
    if any(s.startswith("wiki:") for s in srcs):
        return "wiki"
    if any(s.startswith("batch-") for s in srcs):
        return "harvested line"
    return PV.MEMORY if PV.MEMORY in srcs else PV.UNKNOWN


def backfill(cid: str, path: pathlib.Path, dry: bool) -> collections.Counter:
    """Fill the category's missing records; counts by kind (and "had" for lines that already had one)."""
    n: collections.Counter = collections.Counter()
    with BE.bank_lock():
        bank = BE.Bank(path)
        if not bank.inbox():
            return n
        f = BE.MEASURE / cid / BE.EVIDENCE
        raw = f.read_text() if f.exists() else None
        store = json.loads(raw) if raw else {}
        finder = None
        for e in bank.inbox():
            if store.get(e.name):
                n["had"] += 1
                continue
            finder = finder or PV.Finder(cid, misses.norm)
            store[e.name] = finder.find(e.names, VIA)
            n[kind(store[e.name])] += 1
        text = json.dumps(store, indent=1, ensure_ascii=False, sort_keys=True) + "\n"
        if not dry and text != raw:
            f.parent.mkdir(parents=True, exist_ok=True)
            BE.atomic_write(f, text)
    return n


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    dry = "--dry-run" in sys.argv
    files = BE.bank_files()
    if "--all" in sys.argv:
        args = list(files)
    if not args:
        raise SystemExit(__doc__)
    unknown = [a for a in args if a not in files]
    if unknown:
        raise SystemExit(f"no bank file for {unknown}")
    by_status: dict[str, collections.Counter] = collections.defaultdict(collections.Counter)
    for cid in args:
        path = files[cid]
        by_status[BE.Bank(path).status] += backfill(cid, path, dry)
    for status in sorted(by_status, key=lambda s: (s != "approved", s)):
        c = by_status[status]
        new = sum(v for k, v in c.items() if k != "had")
        found = sum(v for k, v in c.items() if k not in ("had", PV.UNKNOWN, PV.MEMORY))
        print(f"{status}: {new} Inbox lines recorded{' (dry run)' if dry else ''}: {found} with a page, category or "
              f"harvested line ({', '.join(f'{k} {c[k]}' for k in ('page', 'wiki', 'harvested line'))}), "
              f"{c[PV.MEMORY]} model memory, {c[PV.UNKNOWN]} unknown; {c['had']} already had a record")


if __name__ == "__main__":
    main()

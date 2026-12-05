#!/usr/bin/env python3
"""Every bank file as bankedit.Bank reads it, as JSON on stdout: what src/data/bank-parity.test.ts compares with the
game's parser (src/data/bank-format.ts), so the two can't drift. Read-only; stdlib only.

  python3 -I scripts/bank/bank-dump.py
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))  # python -I drops the script dir from sys.path
import bankedit  # noqa: E402  # pyright: ignore[reportMissingImports]

TIER_IDS = dict(zip(bankedit.TIERS, ["off-by-one", "womm", "npe", "leak", "race", "heisenbug", "bitflip"]))


def dump(path: pathlib.Path) -> dict:
    b = bankedit.Bank(path)
    entries = []
    for sec, e in b.tiered():
        notes = [bankedit.NOTE.sub("", n).strip() for n in e.notes if bankedit.NOTE.match(n)]
        entries.append({"names": e.names, "tier": TIER_IDS[sec], "auto": e.auto, "note": notes[0] if notes else None})
    inbox = [{"names": e.names, "suggested": e.suggested} for e in b.inbox()]
    return {"entries": entries, "inbox": inbox}


def main() -> None:
    files = sorted(p for p in (HERE.parent.parent / "bank").glob("*/*.md") if p.parent.name != "reports")
    json.dump({str(p.relative_to(HERE.parent.parent)): dump(p) for p in files}, sys.stdout, ensure_ascii=False)


if __name__ == "__main__":
    main()

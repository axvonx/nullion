#!/usr/bin/env python3
"""New names the bank lacks, from the local Hacker News index: a monthly check, not a pipeline stage (#13, 2026-12-20).

Every recall path (Wikipedia categories, code repos, the model's memory) is a snapshot, and recency only lifts answers
already in the bank, so a thing named after the last harvest (x402) never enters. This lists the single title words
that burst in the index's last 12 months (at least MIN_RECENT stories, and at least RATIO times their earlier yearly
rate) and are not a name or alias in any approved category. Most are ordinary words and news; reading the list for the
few that answer a prompt is the job, and each one found goes into the bank through bankedit with a provenance record.

Single words only: the index is contentless, so phrases cannot be counted, and a multi-word name shows up only through
one of its words. Needs the Development volume (hn-archive.py's INDEX); run `hn-archive.py fetch` then `index` first
to bring it up to date. First run (index to 2026-12-05): 343 bursting words, 246 not in the bank, 6 in-scope names
missing (x402, Omarchy, Clawdbot, Moltbot, Cowork, OpenCode).

  python3 -I scripts/bank/hn-burst.py [--all]     --all also lists bursting words the bank already has
"""
import argparse
import importlib
import pathlib
import sqlite3
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import bankedit  # noqa: E402

INDEX = importlib.import_module("hn-archive").INDEX
MIN_RECENT = 50
RATIO = 3
YEAR = 365 * 86400


def main() -> None:
    ap = argparse.ArgumentParser(description="New names the bank lacks, from the local Hacker News index.")
    ap.add_argument("--all", action="store_true")
    a = ap.parse_args()
    if not INDEX.exists():
        sys.exit(f"hn-burst: no index at {INDEX} (is the Development volume mounted?)")
    db = sqlite3.connect(f"file:{INDEX}?mode=ro", uri=True)
    first, last = db.execute("select min(time), max(time) from items").fetchone()
    cut = db.execute("select min(id) from items where time >= ?", (last - YEAR,)).fetchone()[0]
    years_before = (last - YEAR - first) / YEAR
    if years_before < 1:
        sys.exit(f"hn-burst: the index holds {years_before:.1f} years before its last 12 months: too little to compare")
    db.execute("create virtual table temp.v using fts5vocab(main, posts, instance)")
    counts: dict[str, list[int]] = {}
    for term, recent, n in db.execute(
        "select term, doc >= ?, count(distinct doc) from temp.v where col = 'title' group by term, doc >= ?", (cut, cut)
    ):
        counts.setdefault(term, [0, 0])[1 if recent else 0] = n

    names: dict[str, set[str]] = {}
    for cid, path in bankedit.bank_files().items():
        bank = bankedit.Bank(path)
        if bank.status != "approved":
            continue
        for k in bank.keys():
            names.setdefault(k, set()).add(cid)

    burst = sorted(
        ((w, b, r) for w, (b, r) in counts.items()
         if r >= MIN_RECENT and r >= RATIO * max(b / years_before, 1) and not w.isdigit()),
        key=lambda x: -x[2],
    )
    missing = [x for x in burst if x[0] not in names]
    print(f"{len(burst)} title words burst in the 12 months to the index's end; {len(missing)} are in no approved category")
    print(f"(stories before the cut, over {years_before:.1f} years -> stories in the last 12 months)")
    for w, b, r in burst if a.all else missing:
        where = f"  [{', '.join(sorted(names[w]))}]" if w in names else ""
        print(f"{w}\t{b} -> {r}{where}")


if __name__ == "__main__":
    main()

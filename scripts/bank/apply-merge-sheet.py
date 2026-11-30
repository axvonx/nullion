"""Apply a merges sheet (REVIEW-merges.md, from /tmp/nullion-review/make-sheet.py) the owner greenlit, through bankedit.

Usage: python3 -I scripts/bank/apply-merge-sheet.py <repo> <sheet> [--dry-run] [--only-ticked]
Each item names its answers; confirmed ones are passed to write(approved=...) for exactly that edit. Skipped and
reported: unticked items under --only-ticked, an owner pick to merge away, answers no longer in the bank. The first run
(2026-11-30) applied 158 of the sheet's 162 items.
"""
import pathlib
import re
import sys

REPO = pathlib.Path(sys.argv[1])
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

DRY = "--dry-run" in sys.argv
MERGE = re.compile(r"^- \[[ x]\] keep \*\*(.+?)\*\* \((.+?)\), fold \*\*(.+?)\*\* \((.+?)\) · score [\d.]+ · (auto|confirmed)$")
DROP = re.compile(r"^- \[[ x]\] drop alias \*\*(.+?)\*\* from \*\*(.+?)\*\* · (auto|confirmed)$")
ONLY_TICKED = "--only-ticked" in sys.argv  # apply only "- [x]" items (without it: the owner greenlit the whole sheet)

items: dict[str, list] = {}
cid = ""
for l in pathlib.Path(sys.argv[2]).read_text().split("\n"):
    if l.startswith("## "):
        cid = l[3:].strip()
    elif (m := MERGE.match(l)):
        items.setdefault(cid, []).append(("merge", m.group(1), m.group(3), l.startswith("- [x]")))
    elif (m := DROP.match(l)):
        items.setdefault(cid, []).append(("drop", m.group(2), m.group(1), l.startswith("- [x]")))
    elif l.startswith("- ["):
        raise SystemExit(f"unparsed sheet line: {l!r}")

done, skipped = [], []
for cid, its in items.items():
    path = BE.bank_file(cid)
    bank = BE.Bank(path)
    approved: set[str] = set()
    into: dict[str, str] = {}  # a folded answer -> where it went (a later item may name it)

    def where(n: str) -> str:
        while n in into:
            n = into[n]
        return n

    for kind, a, b, ticked in its:
        if ONLY_TICKED and not ticked:
            skipped.append(f"{cid}: {kind} {a} / {b}: not ticked")
            continue
        try:
            if kind == "merge":
                keep, gone = where(a), where(b)
                if keep == gone:
                    skipped.append(f"{cid}: merge {a} / {b}: already one answer")
                    continue
                sg, eg = bank.find(gone, "tiers")
                bank.find(keep, "tiers")
                if sg in BE.OWNER:
                    skipped.append(f"{cid}: merge {a} / {b}: {gone} is the owner's {sg} pick: not merged away")
                    continue
                if not eg.auto:
                    approved.add(gone)
                bank.merge(keep, gone, approved=True)
                into[gone] = keep
                done.append(f"{cid}: {keep} <- {gone}")
            else:
                line = where(a)
                s, e = bank.find(line, "tiers")
                if b not in e.names[1:]:
                    skipped.append(f"{cid}: drop {b} from {line}: not an alias of it now")
                    continue
                if not e.auto:
                    approved.add(line)
                bank.drop_aliases(line, {b}, approved=True)
                done.append(f"{cid}: {line} drops alias {b}")
        except BE.BankEditError as err:
            skipped.append(f"{cid}: {kind} {a} / {b}: {err}")
    if bank.render() != bank.text and not DRY:
        BE.write(path, bank.text, bank.render(), index=False, approved=frozenset(approved))
    elif bank.render() != bank.text:
        BE.check(bank.text, bank.render(), path, approved=frozenset(approved))

if not DRY and done:
    BE.reindex()
print(f"applied {len(done)}, skipped {len(skipped)}" + (" (dry run)" if DRY else ""))
for x in skipped:
    print("  SKIP " + x)

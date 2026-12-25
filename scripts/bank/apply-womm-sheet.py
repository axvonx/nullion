#!/usr/bin/env python3
"""Apply the ticked items of design/womm/krillion-repick-2026-12-08.md: Works on my machine, re-picked by the owner (2026-12-24).

  python3 -I scripts/bank/apply-womm-sheet.py [--dry-run]

Per ticked category its Works on my machine section becomes exactly the sheet's picks, each with the sheet's quip:
  - a pick already there keeps its line and gets the new quip;
  - an answer elsewhere in the bank (found by the game's key, names and aliases) moves in, its `(auto)` dropped;
  - one in the Inbox moves in; one the bank lacks becomes a new line. It need not be a member (HTML for "Name a
    programming language"): non-members are allowed in this section and nowhere else, owner-picked only.
A pick that leaves, and every pick of a category under "Drops today's pick", goes to Null pointer exception as `(auto)`
without its quip; score.py then places it. A pick that is an alias of an (auto) answer leaves that
line for its own (rm -rf / and rm); one on a confirmed line stops the category, for the owner to settle. Run it before score.py and the names stages (links, search), which cover the
new lines. A rerun changes nothing.
"""
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

SHEET = REPO / "design/womm/krillion-repick-2026-12-08.md"
WOMM, NPE = "Works on my machine", "Null pointer exception"


def read_sheet(text: str) -> tuple[dict[str, list[tuple[str, str]]], dict[str, str]]:
    """({category: [(pick, quip)]} for the ticked items, {category: the pick it drops})."""
    ticked: dict[str, list[tuple[str, str]]] = {}
    cid = None
    for line in text.splitlines():
        if line.startswith("- ["):
            m = re.match(r"- \[([ x])\] \*\*\d+\. .+?\*\* · `([a-z0-9-]+)`", line)
            if not m:
                raise SystemExit(f"unreadable item: {line[:100]}")
            cid = m[2] if m[1] == "x" else None
        elif cid and line.startswith("  - owner:"):
            raise SystemExit(f"{cid}: has an owner line ({line.strip()}): apply it by hand first")
        elif cid and line.startswith("  - Bit Flip: "):
            ticked[cid] = re.findall(r"Works on my machine: (.+?) \(why: “(.+?)”\)", line)
            if not ticked[cid]:
                raise SystemExit(f"{cid}: ticked with no pick")
            cid = None
    m = re.search(r"\*\*Drops today's pick \((\d+)\):\*\* (.*)", text)
    if not m:
        raise SystemExit("no \"Drops today's pick\" line")
    drops = dict(re.findall(r"`([a-z0-9-]+)` \((.+?)\)(?:;|\.$)", m[2]))
    if len(drops) != int(m[1]):
        raise SystemExit(f"read {len(drops)} dropped picks of {m[1]}")
    return ticked, drops


def repick(bank, picks: list[tuple[str, str]]) -> tuple[list[str], frozenset[str]]:
    """Make the section exactly `picks`. Returns what happened, for the report, and the names given a quip."""
    said, new = [], []
    old = bank.sections.pop(WOMM, [])
    for name, quip in picks:
        key = BE.game_key(name)
        hits = [(s, e) for s, lst in [(WOMM, old), *bank.sections.items()] for e in lst if key in map(BE.game_key, e.names)]
        if len(hits) > 1:
            raise BE.BankEditError(f"{name!r} is on {len(hits)} lines: {[e.name for _, e in hits]}")
        if not hits:
            e = BE.Entry([name])
            said.append(f"+ {name} (new)")
        else:
            s, e = hits[0]
            if BE.game_key(e.name) != key and s not in BE.OWNER and s != "Inbox" and e.auto:
                gone = [n for n in e.names if BE.game_key(n) == key]  # ticked as its own pick: it leaves the other line
                e.names = [n for n in e.names if n not in gone]
                new.append(BE.Entry([name], notes=[f"  note: {quip}"]))
                said.append(f"+ {name} (new; {', '.join(gone)} is no longer an alias of {e.name})")
                continue
            if BE.game_key(e.name) != key:
                raise BE.BankEditError(f"{name!r} is an alias of {e.name!r} ({s}): the owner says which line is the pick")
            if s == "Bit Flip":
                raise BE.BankEditError(f"{name!r} is the Bit Flip")
            (old if s == WOMM else bank.sections[s]).remove(e)
            e.auto, e.suggested = False, None
            said.append(f"= {e.name} (new quip)" if s == WOMM else f"> {e.name} (from {s})")
        e.notes = [f"  note: {quip}", *(x for x in e.notes if not BE.NOTE.match(x))]
        new.append(e)
    for e in old:
        e.auto = True
        e.notes = [x for x in e.notes if not BE.NOTE.match(x)]
        bank.sections.setdefault(NPE, []).append(e)
        said.append(f"- {e.name} (to its rarity tier)")
    if new:
        bank.sections[WOMM] = new
    return said, frozenset(e.name for e in new)


def main() -> int:
    dry = "--dry-run" in sys.argv
    ticked, drops = read_sheet(SHEET.read_text())
    failed = 0
    for cid, picks in [*ticked.items(), *((c, []) for c in drops)]:
        bank = BE.Bank(BE.bank_file(cid))
        try:
            if cid in drops and not bank.sections.get(WOMM):
                continue
            said, quipped = repick(bank, picks)
            after = bank.render()
            if after == bank.text:
                continue
            BE.check(bank.text, after, bank.path, owner=True, quipped=quipped)
            if not dry:
                BE.write_bank(bank, owner=True, quipped=quipped, index=False)
            print(f"{cid}: {'; '.join(said)}")
        except BE.BankEditError as e:
            failed += 1
            print(f"{cid}: FAILED: {e}", file=sys.stderr)
    if not dry:
        BE.reindex()
    print(f"{len(ticked)} ticked, {len(drops)} drops, {failed} failed{' (dry run)' if dry else ''}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Ship the owner's ticked prompt subtitles: a review sheet -> bank/subtitles.json (GitHub #6).

Usage: python3 -I scripts/bank/ship-subtitles.py <sheet> [--dry-run]

The sheet has one item per prompt (the first round's: design/subtitles/review-2026-12-07.md):
  - [x] **<n>. <prompt>: <subtitle>** · `<id>` · ...
      - owner: <text>          (optional: the owner's own wording replaces the drafted one)
A ticked item ships; an unticked one does not (owner, 2026-12-14: "ship the ticked ones now, the rest as you tick").
bank/subtitles.json is the source of truth (2026-12-28): a ticked item adds or replaces its category's subtitle, every
other one stays. To remove a subtitle, edit bank/subtitles.json.

An item is reported and not shipped when:
  - its prompt no longer matches the bank file's `# <prompt>` line (a reword landed after the subtitle was written:
    the owner must say whether it still applies);
  - its subtitle is "(no subtitle)" (ticking one of those asks for a subtitle; there is none to ship yet);
  - its id is not an approved category.
The game reads bank/subtitles.json (src/data/bank.ts, bankSubtitleFor); src/data/bank.test.ts checks it.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
ITEM = re.compile(r"^- \[(?P<tick>[ xX])\] \*\*(?P<n>\d+)\. (?P<body>.+?)\*\* · `(?P<id>[a-z0-9-]+)`")
OWNER = re.compile(r"^\s+- owner:\s*(?P<text>.+?)\s*$")


def bank_prompt(cid: str) -> tuple[str, str] | None:
    """(prompt, status) from bank/<domain>/<id>.md, or None when no such category."""
    files = [p for p in ROOT.glob(f"bank/*/{cid}.md") if p.parent.name not in ("reports", "drafts")]
    if not files:
        return None
    if len(files) != 1:
        raise SystemExit(f"{cid}: more than one bank file: {files}")
    lines = files[0].read_text().splitlines()
    if not lines[0].startswith("# "):
        raise SystemExit(f"{files[0]}: first line is not '# <prompt>'")
    m = re.search(r"status:\s*(\w+)", lines[1])
    if not m:
        raise SystemExit(f"{files[0]}: second line has no status")
    return lines[0][2:].strip(), m.group(1)


def parse(sheet: str) -> list[dict]:
    items: list[dict] = []
    for line in sheet.splitlines():
        m = ITEM.match(line)
        if m:
            items.append({"tick": m["tick"] != " ", "n": int(m["n"]), "body": m["body"], "id": m["id"], "owner": None})
            continue
        o = OWNER.match(line)
        if o and items:
            if items[-1]["owner"] is not None:
                raise SystemExit(f"item {items[-1]['n']}: two owner: lines")
            items[-1]["owner"] = o["text"]
    return items


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    dry = "--dry-run" in sys.argv
    if len(args) != 1:
        raise SystemExit("name the sheet: ship-subtitles.py <sheet> [--dry-run]")
    sheet = pathlib.Path(args[0])
    items = parse(sheet.read_text())
    if not items:
        raise SystemExit(f"{sheet}: no items parsed")
    seen: set[str] = set()
    out: dict[str, str] = {}
    skipped: list[str] = []
    for it in items:
        if it["id"] in seen:
            raise SystemExit(f"{sheet}: {it['id']} appears twice")
        seen.add(it["id"])
        if not it["tick"]:
            continue
        bp = bank_prompt(it["id"])
        if bp is None or bp[1] != "approved":
            skipped.append(f"{it['n']}. {it['id']}: not an approved category ({bp[1] if bp else 'no bank file'})")
            continue
        prompt = bp[0]
        if not it["body"].startswith(prompt + ": "):
            skipped.append(f"{it['n']}. {it['id']}: the sheet's prompt is not the bank's ({prompt!r}); "
                           "a reword landed after the subtitle was written")
            continue
        sub = it["owner"] or it["body"][len(prompt) + 2:].strip()
        if sub == "(no subtitle)":
            skipped.append(f"{it['n']}. {it['id']}: ticked with no subtitle (a request for one)")
            continue
        out[it["id"]] = sub
    print(f"{len(items)} items, {sum(i['tick'] for i in items)} ticked -> {len(out)} subtitles shipped")
    for s in skipped:
        print(f"  not shipped: {s}")
    if not dry:
        path = ROOT / "bank" / "subtitles.json"
        live = json.loads(path.read_text())
        path.write_text(json.dumps(dict(sorted({**live, **out}.items())), indent=1, ensure_ascii=False) + "\n")
        print("wrote bank/subtitles.json")


if __name__ == "__main__":
    main()

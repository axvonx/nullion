#!/usr/bin/env python3
"""Give every pick its quip: draft a `note:` for each Bit Flip and Works on my machine answer of an approved category
that has none, then write them into the bank (owner, 2026-12-14: "they should all have quips, like Manuel Sadosky";
`src/data/bank.test.ts` fails on a pick without one).

Usage: python3 -I scripts/bank/fill-quips.py draft [<id>...] [--jobs J]   # approved categories by default
       python3 -I scripts/bank/fill-quips.py apply [--dry-run]

draft: Opus writes one line per pick in batches. A Bit Flip's note is its story, from the Opus Bit Flip judge's
`famous_for` (design/bitflip/<id>.json) or its pick record (mined/<id>/pins.json) where it has one; a Works on my machine note is a quip aimed at the player,
taken verbatim from design/womm/krillion-repick-2026-12-08.md when that sheet already quips the same pick. Drafts go to design/quips/drafts.json
(cid -> name -> {tier, note, from}).
apply: writes each draft through bankedit (owner=True, noted=...), so only a pick that still has no note gains one.
"""
import concurrent.futures
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

OUT = REPO / "design" / "quips" / "drafts.json"
WOMM_SHEET = REPO / "design/womm/krillion-repick-2026-12-08.md"
PICKS = ("Bit Flip", "Works on my machine")
MAX_LEN = 240
BATCH = 20

STYLE = """You write the one-line note the trivia game nullion shows on the reveal when a player's answer lands in a
rare pick tier. Players are computing people; the game is dry and a little wry. One line, no line breaks, at most 200
characters, plain text (no markdown, no quotes around it), and every fact checkable and true. Do not start with the
answer's name followed by "is"; do not say "Bit Flip" or "Works on my machine".

- Bit Flip (the one hand-picked rarest answer): its STORY in one sentence: a first, a feat, an oddity or a cautionary
  tale that makes the reveal land. Concrete: names, years, places. Use the judge's story when given, tightened.
  Examples:
    2Q -> PostgreSQL 8.0.2 replaced its ARC buffer replacement with 2Q because IBM held a patent on ARC, and 8.1 then moved to clock sweep.
    spufs -> The Cell Broadband Engine's virtual filesystem for driving PlayStation 3 SPU cores.
    Manuel Sadosky -> He brought Clementina, Argentina's first scientific computer, to the University of Buenos Aires in 1961, before the 1966 Night of the Long Batons drove him into exile.
- Works on my machine (the answer a player types to be cute: a joke pick, a pun, the "obscure" pick everyone reaches
  for): a QUIP aimed at the player, short and knowing; lowercase is fine.
  Examples:
    Microsoft Excel -> Not a database, says every DBA; the database half the world actually runs on, says everyone else.
    bogosort -> O(n!) on a good day. there is no bad day, there is only forever.
    Clippy -> It looks like you're trying to name a chatbot.
"""


def womm_sheet_quips() -> dict[tuple[str, str], str]:
    """(cid, pick) -> the quip design/womm/krillion-repick-2026-12-08.md gives it ("Works on my machine: <name> (why: “…”)")."""
    out: dict[tuple[str, str], str] = {}
    if not WOMM_SHEET.exists():  # its quips would be redrafted unseen: say so, loudly
        raise SystemExit(f"{WOMM_SHEET.relative_to(REPO)} is missing; copy it in, or empty WOMM_SHEET once it is applied")
    cid = None
    for line in WOMM_SHEET.read_text().splitlines():
        m = re.match(r"- \[[ x]\] \*\*\d+\. .*?\*\* · `([^`]+)`", line)
        if m:
            cid = m.group(1)
            continue
        if cid:
            for name, quip in re.findall(r"Works on my machine: (.+?) \(why: “(.+?)”\)", line):
                out[(cid, name.strip())] = quip.strip()
    return out


def judge_story(cid: str, name: str) -> str | None:
    """The judge's story for a Bit Flip: design/bitflip/ (bitflip-review.py), else the pipeline's own pick record
    (mined/<id>/pins.json), which is what REVIEW-picks.md showed the owner for a draft (2026-12-24)."""
    p = REPO / "design" / "bitflip" / f"{cid}.json"
    if not p.exists():
        pins = REPO / "scripts" / "bank" / "mined" / cid / "pins.json"
        b = (json.loads(pins.read_text()).get("bitflip") or {}) if pins.exists() else {}
        return b.get("why") if b.get("name") == name else None
    d = json.loads(p.read_text())
    j = d.get("judge") or {}
    for c in j.get("contenders") or []:
        if c.get("name") == name and c.get("famous_for"):
            return c["famous_for"]
    if d.get("current") == name and (j.get("current") or {}).get("famous_for"):
        return j["current"]["famous_for"]
    return None


def approved_files(ids: list[str]) -> list[pathlib.Path]:
    files = [BE.bank_file(i) for i in ids] if ids else list(BE.bank_files().values())
    out = []
    for p in files:
        b = BE.Bank(p, p.read_text())
        if re.search(r"·\s*status:\s*approved\b", "\n".join(b.head)):
            out.append(p)
    return out


def bare_picks(p: pathlib.Path) -> tuple[str, str, list[tuple[str, list[str]]]]:
    """(prompt, accepts, [(tier, names)]) for the picks of one bank file that have no note."""
    b = BE.Bank(p, p.read_text())
    prompt = b.head[0].lstrip("# ").strip()
    accepts = next((l[2:].strip() for l in b.head if l.startswith("> ")), "")
    picks = [(s, e.names) for s in PICKS for e in b.sections.get(s, []) if not any(BE.NOTE.match(x) for x in e.notes)]
    return prompt, accepts, picks


def draft(ids: list[str], jobs: int) -> None:
    sheet = womm_sheet_quips()
    drafts: dict[str, dict[str, dict]] = json.loads(OUT.read_text()) if OUT.exists() else {}
    asks = []
    for p in approved_files(ids):
        prompt, accepts, picks = bare_picks(p)
        for tier, names in picks:
            name = names[0]
            if name in drafts.get(p.stem, {}):
                continue
            q = sheet.get((p.stem, name)) if tier == "Works on my machine" else None
            if q and ("\n" in q or len(q) > MAX_LEN):
                raise SystemExit(f"{p.stem}: the sheet's quip for {name!r} is not one line of at most {MAX_LEN} chars")
            if q:
                drafts.setdefault(p.stem, {})[name] = {"tier": tier, "note": q, "from": "design/womm/krillion-repick-2026-12-08.md"}
                continue
            asks.append({"cid": p.stem, "prompt": prompt, "accepts": accepts, "tier": tier, "name": name,
                         "aliases": names[1:], "story": judge_story(p.stem, name) if tier == "Bit Flip" else None})
    print(f"{len(asks)} picks to draft; {sum(len(v) for v in drafts.values())} already drafted or from the sheet")

    def one(batch: list[dict]) -> list[dict]:
        items = json.dumps([{k: v for k, v in a.items() if v} for a in batch], ensure_ascii=False, indent=1)
        prompt = (f"{STYLE}\nWrite the note for each pick below. Reply with a JSON array, one object per pick, in the "
                  f"same order: {{\"cid\": ..., \"name\": ..., \"note\": ...}}.\n\n{items}")
        want = [(a["cid"], a["name"]) for a in batch]

        def validate(obj):
            if not isinstance(obj, list) or [(o.get("cid"), o.get("name")) for o in obj] != want:
                raise ValueError(f"reply must list exactly these picks in order: {want}")
            for o in obj:
                n = o.get("note")
                if not isinstance(n, str) or not n.strip() or "\n" in n or len(n) > MAX_LEN:
                    raise ValueError(f"{o.get('name')!r}: the note must be one non-empty line of at most {MAX_LEN} chars")
            return obj
        return llm.call("opus", prompt, validate, log=OUT.parent / "logs" / f"{batch[0]['cid']}.log")

    batches = [asks[i:i + BATCH] for i in range(0, len(asks), BATCH)]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(max(1, jobs)) as ex:
        for batch, got in zip(batches, ex.map(one, batches)):
            for a, o in zip(batch, got):
                drafts.setdefault(a["cid"], {})[a["name"]] = {
                    "tier": a["tier"], "note": o["note"].strip(), "from": "opus" + (" (judge story)" if a["story"] else "")}
            OUT.write_text(json.dumps(drafts, ensure_ascii=False, indent=1, sort_keys=True) + "\n")
    OUT.write_text(json.dumps(drafts, ensure_ascii=False, indent=1, sort_keys=True) + "\n")
    print(f"wrote {OUT.relative_to(REPO)}")


def apply(dry: bool) -> None:
    drafts: dict[str, dict[str, dict]] = json.loads(OUT.read_text())
    by = {p.stem: p for p in approved_files([])}
    done = 0
    for cid, notes in sorted(drafts.items()):
        if cid not in by:
            raise SystemExit(f"{cid}: not an approved bank file")
        p = by[cid]
        before = p.read_text()
        b = BE.Bank(p, before)
        noted = set()
        for s in PICKS:
            for e in b.sections.get(s, []):
                d = notes.get(e.name)
                if d is None or any(BE.NOTE.match(x) for x in e.notes):
                    continue
                if d["tier"] != s:
                    raise SystemExit(f"{cid}: {e.name!r} was drafted as {d['tier']} but is {s} now")
                e.notes.insert(0, f"  note: {d['note']}")
                noted.add(e.name)
        if not noted:
            continue
        done += len(noted)
        print(f"{cid}: {len(noted)} note(s)")
        if not dry:
            BE.write(p, before, b.render(), owner=True, noted=frozenset(noted))
    print(f"{'would add' if dry else 'added'} {done} notes")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] not in ("draft", "apply"):
        raise SystemExit(__doc__)
    if a[0] == "draft":
        jobs = 4
        if "--jobs" in a:
            i = a.index("--jobs")
            jobs = int(a[i + 1])
            del a[i:i + 2]
        draft(a[1:], jobs)
    else:
        apply("--dry-run" in a)

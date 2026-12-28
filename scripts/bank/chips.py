#!/usr/bin/env python3
"""Prompt chips: a category's scope as at most four short in/out rules under the prompt (owner, 2026-12-14).

  python3 -I scripts/bank/chips.py draft [--sheet <path>] [--only <id,id>] [--jobs N]
      Sonnet drafts chips for every approved category from its prompt, subtitle and Accepts line, in batches, and
      writes the review sheet (default REVIEW-chips.md at the repo root; docs/review-sheets.md). The first round's sheet is
      design/chips/review-2026-12-14.md; --only drafts categories that have none yet.
  python3 -I scripts/bank/chips.py ship [--sheet <path>] [--dry-run]
      The ticked items -> bank/chips.json, which is the source of truth (2026-12-28): a ticked item adds or replaces its
      category's chips and every other category keeps its own. To remove chips, edit bank/chips.json.

Sheet item:
  - [x] **<n>. <prompt>** · `<id>` · <when it is next played>
    - owner: ✓ a · ✗ b          (optional: the owner's own chips replace the draft; any other owner line is a note)
    - chips: ✓ a · ✗ b · ✗ c
    - from: <the subtitle and Accepts line the draft was written from>
    - needs you: <why>        (a chip phrase the game would accept as a deep answer, or an ✗ that rules one out)
Ticked = ship. Drafts with no named problem come ticked (Claude's call, docs/review-sheets.md); a needs-you item comes
unticked. bank/chips.json: {"<id>": {"in": [...], "out": [...]}}; the game reads it (src/data/bank.ts, bankChipsFor)
and src/data/bank.test.ts holds the same rules as check() below.
"""
import argparse
import datetime
import json
import pathlib
import re
import sys
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

ROOT = BE.REPO
MAX_CHIPS = 4  # owner, 2026-12-14: "4 max chips per prompt"
MAX_LEN = 24  # characters: a chip is a few words, never a clause
MAX_WORDS = 4
SHALLOW = {"Off-by-one", "Null pointer exception"}  # the hint's rule (src/data/hint.ts HINT_TIERS): these may be named
YES, NO = "✓", "✗"
ITEM = re.compile(r"^- \[(?P<tick>[ xX])\] \*\*(?P<n>\d+)\. (?P<prompt>.+?)\*\* · `(?P<id>[a-z0-9-]+)`")
FIELD = re.compile(r"^  - (?P<key>[a-z ]+):\s*(?P<val>.*?)\s*$")
BATCH = 15


def parse_chips(s: str) -> dict[str, list[str]]:
    """'✓ a · ✗ b' -> {"in": ["a"], "out": ["b"]}. Raises ValueError on anything else."""
    out: dict[str, list[str]] = {"in": [], "out": []}
    for part in [p.strip() for p in s.split(" · ") if p.strip()]:
        if part[0] not in (YES, NO) or not part[1:].strip():
            raise ValueError(f"chip {part!r} does not start with {YES} or {NO}")
        out["in" if part[0] == YES else "out"].append(part[1:].strip())
    return out


def fmt_chips(c: dict[str, list[str]]) -> str:
    return " · ".join([f"{YES} {t}" for t in c["in"]] + [f"{NO} {t}" for t in c["out"]])


def shape_errors(c: dict[str, list[str]]) -> list[str]:
    errs = []
    n = len(c["in"]) + len(c["out"])
    if not 1 <= n <= MAX_CHIPS:
        errs.append(f"{n} chips (1-{MAX_CHIPS})")
    for t in c["in"] + c["out"]:
        if t != t.strip() or not t:
            errs.append(f"chip {t!r} is empty or untrimmed")
        if len(t) > MAX_LEN or len(t.split()) > MAX_WORDS:
            errs.append(f"chip {t!r} is longer than {MAX_WORDS} words / {MAX_LEN} characters")
        if " · " in t or t[0] in (YES, NO):
            errs.append(f"chip {t!r} holds a separator or a mark")
    return errs


def phrases(t: str) -> list[str]:
    """Every run of 1..MAX_WORDS words of a chip (the subtitle sheet's giveaway scan, made exhaustive for short text)."""
    w = t.split()
    return [" ".join(w[i:j]) for i in range(len(w)) for j in range(i + 1, min(len(w), i + MAX_WORDS) + 1)]


def answer_errors(c: dict[str, list[str]], bank: "BE.Bank") -> list[str]:
    """A ✓ chip phrase that is an answer deeper than Null pointer gives it away; an ✗ chip phrase that is any accepted
    answer rules out what the bank accepts (a contradiction: the chip or the bank is wrong)."""
    tier_of: dict[str, tuple[str, str]] = {}
    for heading, e in bank.tiered():
        for n in e.names:
            tier_of.setdefault(BE.game_key(n), (e.name, heading))
    errs = []
    for side, chips in (("in", c["in"]), ("out", c["out"])):
        for t in chips:
            for p in phrases(t):
                hit = tier_of.get(BE.game_key(p))
                if not hit:
                    continue
                if side == "out":
                    errs.append(f"{NO} {t}: rules out {hit[0]}, which the bank accepts ({hit[1]})")
                elif hit[1] not in SHALLOW:
                    errs.append(f"{YES} {t}: names {hit[0]}, a {hit[1]} answer")
    return errs


def approved() -> dict[str, "BE.Bank"]:
    out = {}
    for cid, path in BE.bank_files().items():
        b = BE.Bank(path)
        if b.status == "approved":
            out[cid] = b
    return out


def next_played(today: datetime.date) -> dict[str, datetime.date]:
    rows = re.findall(r"^\| \d+ \| (\d{4}-\d\d-\d\d) \| ([^|]+) \|$", (ROOT / "bank" / "schedule.md").read_text(), re.M)
    if not rows:
        raise SystemExit("bank/schedule.md: no schedule rows")
    out: dict[str, datetime.date] = {}
    for d, ids in rows:
        day = datetime.date.fromisoformat(d)
        if day < today:
            continue
        for cid in [x.strip() for x in ids.split(",")]:
            out.setdefault(cid, day)
    return out


# ---- draft ----

PROMPT = """You write the scope chips shown under a computing trivia prompt. A player reads the prompt, glances at the
chips, and types an answer. Chips replace a sentence of scope, so they must be glanceable.

For each category below, write 1 to {max} chips. Each chip is a rule, not an example:
  "+" chip: a kind of thing that counts which a player might doubt (e.g. "dead ones count", "hardware too").
  "-" chip: a near-miss kind of thing that does NOT count, which players wrongly guess (e.g. "messaging apps").
Rules:
- 1 to {words} words and at most {chars} characters per chip, lowercase unless a proper noun or acronym needs caps.
- Never name a specific product, program, person or standard: rules only (not "Steam", not "gdb").
- Don't repeat what the prompt already says; prefer "-" chips, which prevent wasted guesses.
- Fewer is better. A prompt that is already clear gets 1 chip.
- Ground every chip in the scope given; never contradict it.

Reply with only JSON: {{"chips": {{"<id>": [["+", "<text>"], ["-", "<text>"]], ...}}}} with every id below.

{items}"""


def scope(b: "BE.Bank") -> str:
    return re.sub(r" ?\([^()]*\)", "", b.accepts).strip()  # bracketed examples off: the chips name no answers


def draft_batch(batch: list[str], banks: dict, subs: dict, log: pathlib.Path) -> dict[str, dict[str, list[str]]]:
    import llm  # pyright: ignore[reportMissingImports]
    items = "\n\n".join(
        f"id: {cid}\nprompt: {banks[cid].prompt}\nsubtitle: {subs.get(cid, '(none)')}\nscope: {scope(banks[cid])}"
        for cid in batch)
    prompt = PROMPT.format(max=MAX_CHIPS, words=MAX_WORDS, chars=MAX_LEN, items=items)

    def validate(obj):
        got = obj["chips"]
        if set(got) != set(batch):
            raise ValueError(f"ids differ: missing {sorted(set(batch) - set(got))}, extra {sorted(set(got) - set(batch))}")
        out = {}
        for cid, lst in got.items():
            c = {"in": [t.strip() for s, t in lst if s == "+"], "out": [t.strip() for s, t in lst if s == "-"]}
            if len(c["in"]) + len(c["out"]) != len(lst):
                raise ValueError(f"{cid}: a sign other than + or -")
            errs = shape_errors(c)
            if errs:
                raise ValueError(f"{cid}: {'; '.join(errs)}")
            out[cid] = c
        return out

    return llm.call("sonnet", prompt, validate, log=log)


def draft(args) -> None:
    banks = approved()
    subs = json.loads((ROOT / "bank" / "subtitles.json").read_text())
    ids = sorted(banks) if not args.only else args.only.split(",")
    for cid in ids:
        if cid not in banks:
            raise SystemExit(f"{cid}: not an approved category")
    logdir = ROOT / "design" / "chips" / "logs"
    logdir.mkdir(parents=True, exist_ok=True)
    batches = [ids[i:i + BATCH] for i in range(0, len(ids), BATCH)]
    import llm  # pyright: ignore[reportMissingImports]

    def run(ib: tuple[int, list[str]]) -> tuple[dict, dict[str, str]]:
        """A batch; if it fails twice, each of its categories alone, so one bad draft costs one item, not the run.
        A category that fails alone too goes on the sheet as needs-you with the error (never dropped)."""
        i, batch = ib
        try:
            return draft_batch(batch, banks, subs, logdir / f"batch-{i:02d}.log"), {}
        except llm.LLMError:
            got, failed = {}, {}
            for cid in batch:
                try:
                    got.update(draft_batch([cid], banks, subs, logdir / f"batch-{i:02d}-{cid}.log"))
                except llm.LLMError as e:
                    failed[cid] = str(e)[:300]
            return got, failed

    drafts: dict[str, dict[str, list[str]]] = {}
    failed: dict[str, str] = {}
    with ThreadPoolExecutor(args.jobs) as ex:
        for got, bad in ex.map(run, enumerate(batches)):
            drafts.update(got)
            failed.update(bad)
    write_sheet(pathlib.Path(args.sheet), drafts, banks, subs, datetime.date.today(), failed)


def write_sheet(path: pathlib.Path, drafts: dict, banks: dict, subs: dict, today: datetime.date,
                failed: dict[str, str] | None = None) -> None:
    failed = failed or {}
    nxt = next_played(today)
    far = datetime.date.max
    order = sorted([*drafts, *failed], key=lambda cid: (nxt.get(cid, far), cid))
    flagged = {cid: [f"no draft: {failed[cid]}"] if cid in failed else answer_errors(drafts[cid], banks[cid]) for cid in order}
    needs = [c for c in order if flagged[c]]
    calls = [c for c in order if not flagged[c]]
    out = [f"# Prompt chips: the scope as in / out rules (draft, {today.isoformat()})", "",
           "Owner, 2026-12-14 (Lavish `friendlier-prompt`): the subtitle, hint and sources line become one row of at most "
           "four chips (✓ counts, ✗ doesn't) and a sources badge. Sonnet drafted each from the prompt, its shipped subtitle "
           "and its Accepts line with the bracketed examples removed, told to write rules, never names. Every 1-4 word "
           "phrase of every chip was checked against the bank: a ✓ that names an answer deeper than Null pointer, or an ✗ "
           "that rules out any accepted answer, is under needs you.", "",
           f"**Totals.** {len(order)} approved prompts; {len(needs)} need you, {len(calls)} are Claude's call (ticked).", "",
           "**Ranking.** Soonest next play date first (`bank/schedule.md`): those are the chips players meet first. "
           "Prompts not on the schedule come last.", "",
           "**How to hand it back.** Ticked = ship these chips. Untick to keep today's subtitle for that prompt; write "
           "your own as `owner: ✓ a · ✗ b` (at most four). Then tell Claude: it runs `python3 -I scripts/bank/chips.py "
           "ship` and commits `bank/chips.json`.", ""]
    n = 0

    def item(cid: str, tick: bool) -> list[str]:
        nonlocal n
        n += 1
        b = banks[cid]
        when = f"next played {nxt[cid].isoformat()}" if cid in nxt else "not scheduled"
        lines = [f"- [{'x' if tick else ' '}] **{n}. {b.prompt}** · `{cid}` · {when}",
                 f"  - chips: {fmt_chips(drafts[cid]) if cid in drafts else '(none)'}",
                 f"  - from: subtitle \"{subs.get(cid, '(none)')}\"; scope \"{scope(b)}\""]
        lines += [f"  - needs you: {e}" for e in flagged[cid]]
        return lines

    out += ["## 1. Needs you: a chip names an answer, or no draft", ""]
    for cid in needs:
        out += item(cid, False)
    out += ["", "## 2. Claude's call: ship these", ""]
    for cid in calls:
        out += item(cid, True)
    path.write_text("\n".join(out) + "\n")
    print(f"wrote {path}: {len(order)} items, {len(needs)} need you")


# ---- ship ----

def parse_sheet(text: str) -> list[dict]:
    items: list[dict] = []
    for line in text.splitlines():
        m = ITEM.match(line)
        if m:
            items.append({"tick": m["tick"] != " ", "n": int(m["n"]), "prompt": m["prompt"], "id": m["id"],
                          "chips": None, "owner": None})
            continue
        f = FIELD.match(line)
        if f and items:
            it = items[-1]
            if f["key"] == "chips":
                it["chips"] = f["val"]
            elif f["key"] == "owner":
                if it["owner"] is not None:
                    raise SystemExit(f"item {it['n']}: two owner: lines")
                it["owner"] = f["val"]
    return items


def ship_items(items: list[dict], banks: dict) -> tuple[dict, list[str]]:
    out: dict[str, dict[str, list[str]]] = {}
    skipped: list[str] = []
    seen: set[str] = set()
    for it in items:
        if it["id"] in seen:
            raise SystemExit(f"{it['id']} appears twice")
        seen.add(it["id"])
        if not it["tick"]:
            continue
        b = banks.get(it["id"])
        if b is None:
            skipped.append(f"{it['n']}. {it['id']}: not an approved category")
            continue
        if b.prompt != it["prompt"]:
            skipped.append(f"{it['n']}. {it['id']}: the sheet's prompt is not the bank's ({b.prompt!r}); reworded since the draft")
            continue
        owner = it["owner"]
        src = owner if owner and owner[0] in (YES, NO) else it["chips"]
        if src is None:
            raise SystemExit(f"item {it['n']}: no chips: line")
        try:
            c = parse_chips(src)
        except ValueError as e:
            skipped.append(f"{it['n']}. {it['id']}: {e}")
            continue
        errs = shape_errors(c) + answer_errors(c, b)
        if errs:
            skipped.append(f"{it['n']}. {it['id']}: {'; '.join(errs)}")
            continue
        out[it["id"]] = c
    return out, skipped


def merged(live: dict, shipped: dict) -> dict:
    """The live chips with the sheet's ticked ones added or replaced: a sheet covers some categories, never all."""
    return dict(sorted({**live, **shipped}.items()))


def ship(args) -> None:
    sheet = pathlib.Path(args.sheet)
    items = parse_sheet(sheet.read_text())
    if not items:
        raise SystemExit(f"{sheet}: no items parsed")
    out, skipped = ship_items(items, approved())
    print(f"{len(items)} items, {sum(i['tick'] for i in items)} ticked -> {len(out)} shipped")
    for s in skipped:
        print(f"  not shipped: {s}")
    if not args.dry_run:
        path = ROOT / "bank" / "chips.json"
        path.write_text(json.dumps(merged(json.loads(path.read_text()), out), indent=1, ensure_ascii=False) + "\n")
        print("wrote bank/chips.json")


def main() -> None:
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    d = sub.add_parser("draft")
    d.add_argument("--sheet", default=str(ROOT / "REVIEW-chips.md"))
    d.add_argument("--only")
    d.add_argument("--jobs", type=int, default=4)
    s = sub.add_parser("ship")
    s.add_argument("--sheet", default=str(ROOT / "REVIEW-chips.md"))
    s.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    draft(args) if args.cmd == "draft" else ship(args)


if __name__ == "__main__":
    main()

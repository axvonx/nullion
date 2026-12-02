#!/usr/bin/env python3
"""Cross-category overlap: does a category (proposed or built) duplicate answers that already score elsewhere?

A term may carry several tags (the data model allows it), so overlap is not an error by itself. But a category whose
answers mostly score in an existing one is a near-duplicate day, and that must be caught before the owner reviews or
the pipeline spends a harvest on it (2026-12-02: a round of 105 proposals reached the owner unchecked, with
named-vulnerability 29/49 inside software-failure and the attack banks, query-language 22/29 inside
domain-specific-language). See docs/answer-bank.md, "Deduplicate before proposing".

  python3 -I scripts/bank/overlap.py sheet REVIEW-categories.md   proposal stage: each item's example answers
                                                                    (head, tail, Bit Flip) against the live bank;
                                                                    exits 1 when a ticked item is a near-duplicate
  python3 -I scripts/bank/overlap.py category <id>                 a built category's real answers vs every other

Names and aliases are compared case-insensitively. Retired categories and Inbox lines don't count (they never play).
Homonyms ("Enter" the key vs ENTER the x86 instruction) add noise at the name level, so verdicts are per category
pair, by share, never per name.
"""
import collections
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import pipeline  # noqa: E402

# A pair is a near-duplicate when at least NEAR_SHARE of the candidate's answers already score in ONE existing
# category (and at least NEAR_MIN of them, so a 2-of-3 sample can't trip it). Calibrated 2026-12-02 on the approved
# bank (see `category` over every id) and on the round-2 sheet, where it flags exactly the ones the owner dropped.
NEAR_SHARE = 0.25
NEAR_MIN = 5
NOTE_SHARE = 0.10  # reported, not flagged: worth a "cross-tags with X" line in the item's risks


def live_banks() -> dict[str, pathlib.Path]:
    out = {}
    for p in sorted((REPO / "bank").glob("*/*.md")):
        head = p.read_text().split("\n", 3)
        if len(head) > 1 and head[0].startswith("# ") and "domain:" in head[1] and "status: retired" not in head[1]:
            out[p.stem] = p
    return out


def retired_banks() -> dict[str, pathlib.Path]:
    """Retired categories: never played, but a proposal of the same id is re-proposing something the owner retired
    (2026-12-02: map-projection, retired 2026-11-30, came back in round 3 because live_banks() skips it)."""
    out = {}
    for p in sorted((REPO / "bank").glob("*/*.md")):
        head = p.read_text().split("\n", 3)
        if len(head) > 1 and head[0].startswith("# ") and "domain:" in head[1] and "status: retired" in head[1]:
            out[p.stem] = p
    return out


def entries(path: pathlib.Path) -> list[list[str]]:
    """Each tiered entry as [name, *aliases], lowercased."""
    b = pipeline.parse_bank(path)
    return [[n.lower() for n in [a["name"], *a["aliases"]] if n] for t in b["tiers"].values() for a in t]


def answer_index(exclude: str | None = None) -> dict[str, set[str]]:
    idx: dict[str, set[str]] = collections.defaultdict(set)
    for cid, p in live_banks().items():
        if cid == exclude:
            continue
        for names in entries(p):
            for n in names:
                idx[n].add(cid)
    return idx


def shared(answers: list[list[str]], idx: dict[str, set[str]]) -> dict[str, list[str]]:
    """Existing category -> the candidate answers (first name) that already score there."""
    out: dict[str, list[str]] = collections.defaultdict(list)
    for names in answers:
        cats = set().union(*(idx.get(n.lower(), set()) for n in names))
        for c in cats:
            out[c].append(names[0])
    return dict(out)


def verdict(n: int, hits: dict[str, list[str]]) -> tuple[str, list[tuple[str, list[str]]]]:
    """'near-duplicate' | 'note' | 'clean', with the pairs worth printing (largest first)."""
    pairs = sorted(hits.items(), key=lambda kv: -len(kv[1]))
    near = [(c, v) for c, v in pairs if len(v) >= NEAR_MIN and len(v) / max(n, 1) >= NEAR_SHARE]
    note = [(c, v) for c, v in pairs if len(v) >= 2 and len(v) / max(n, 1) >= NOTE_SHARE]
    if near:
        return "near-duplicate", near
    return ("note", note) if note else ("clean", [])


# ---------------------------------------------------------------- proposal sheets (docs/review-sheets.md format)

ITEM = re.compile(r"^- \[([ x])\] \*\*(\d+)\. (.*?)\*\*(?: · `([^`]+)`)?")


def sheet_items(text: str) -> list[dict]:
    """Items of a category review sheet: tick, number, prompt, id, and the example answers from its `head:`,
    `tail:` and `Bit Flip:` lines (examples are split on commas and arrows; parentheticals dropped)."""
    items, cur = [], None
    for line in text.split("\n"):
        m = ITEM.match(line)
        if m:
            cur = {"ticked": m.group(1) == "x", "n": int(m.group(2)), "prompt": m.group(3), "id": m.group(4), "examples": []}
            items.append(cur)
            continue
        if cur is None:
            continue
        s = line.strip()
        for key in ("- head:", "- tail:", "- Bit Flip:"):
            if s.startswith(key):
                body = s[len(key):].split(" · ")[0]
                for part in re.split(r",|→| or ", body):
                    name = re.sub(r"\(.*?\)", "", part).strip().strip(".").strip()
                    if len(name) > 1 and [name] not in cur["examples"]:
                        cur["examples"].append([name])
    return items


def check_sheet(path: pathlib.Path) -> int:
    idx = answer_index()
    retired, live = retired_banks(), live_banks()
    bad = 0
    for it in sheet_items(path.read_text()):
        if it["id"] in retired or it["id"] in live:
            path = retired.get(it["id"]) or live[it["id"]]
            built = it["id"] in live and "status: draft" in path.read_text().split("\n", 2)[1]
            # A draft of the same id is this sheet's own item, built: expected. Retired or approved is a re-proposal.
            what = "built (draft)" if built else "RETIRED by the owner" if it["id"] in retired else "ALREADY APPROVED"
            if not built:
                print(f"#{it['n']:<3} {it['id']}: {what}: bank/{path.relative_to(REPO / 'bank')}" + (" (TICKED)" if it["ticked"] else ""))
                bad += it["ticked"]
            continue
        if not it["examples"]:
            continue
        v, pairs = verdict(len(it["examples"]), shared(it["examples"], idx))
        if v == "clean":
            continue
        mark = "NEAR-DUPLICATE" if v == "near-duplicate" else "cross-tags"
        if v == "near-duplicate" and it["ticked"]:
            bad += 1
            mark += " (TICKED)"
        desc = "; ".join(f"{c} {len(a)}/{len(it['examples'])}: {', '.join(a[:6])}" for c, a in pairs[:3])
        print(f"#{it['n']:<3} {it['id'] or it['prompt']}: {mark}: {desc}")
    if bad:
        print(f"\n{bad} ticked item(s) are near-duplicates of, or the same id as, an existing or retired category: drop, re-scope or untick them "
              f"(threshold: {NEAR_MIN}+ examples and {NEAR_SHARE:.0%}+ in one category).", file=sys.stderr)
    return 1 if bad else 0


def check_category(cid: str) -> tuple[str, list[tuple[str, list[str]]], int]:
    banks = live_banks()
    if cid not in banks:
        raise SystemExit(f"no live bank file for {cid}")
    mine = entries(banks[cid])
    v, pairs = verdict(len(mine), shared(mine, answer_index(exclude=cid)))
    return v, pairs, len(mine)


def main(argv: list[str]) -> int:
    if len(argv) == 2 and argv[0] == "sheet":
        return check_sheet(pathlib.Path(argv[1]))
    if len(argv) == 2 and argv[0] == "category":
        v, pairs, n = check_category(argv[1])
        print(f"{argv[1]}: {v} ({n} answers)")
        for c, a in pairs[:5]:
            print(f"  {c}: {len(a)}/{n} ({len(a) / n:.0%}): {', '.join(a[:10])}")
        return 1 if v == "near-duplicate" else 0
    print(__doc__, file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

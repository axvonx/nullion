#!/usr/bin/env python3
"""REVIEW-picks.md (repo root): the owner's Bit Flip and Works on my machine decisions for draft categories.

  python3 -I scripts/bank/picks-review.py [<id> ...]     default: every draft with a scripts/bank/mined/<id>/pins.json

Reads the pipeline's preliminary picks (pipeline.choose_pins: one Bit Flip, 0-2 Works on my machine after the Sonnet
sceptic, contenders, each with a reason) and the bank file's current pins (an owner or repin edit may have moved them).
Format: docs/review-sheets.md. Order: the order given, else by fewest open gate warnings, so the categories closest to
approval come first. A category whose bank pins disagree with pins.json says so on the item: the bank file wins.
"""
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

SHEET = REPO / "REVIEW-picks.md"


def warnings(cid: str) -> list[str]:
    st = REPO / "scripts" / "bank" / "runs" / cid / "state.json"
    if not st.exists():
        return []
    gates = json.loads(st.read_text()).get("gates", {})
    return [f"{k}: {v.get('detail', '')}".strip() for k, v in gates.items() if v.get("level") in ("warn", "fail")]


def complete(cid: str) -> bool:
    """Ready for picks: the report stage finished and no gate failed. A draft that failed a gate (head recall) still has
    its first pins.json, but its tiers change when it is re-sourced, so its picks would be judged on the wrong bank."""
    st = REPO / "scripts" / "bank" / "runs" / cid / "state.json"
    if not st.exists():
        return False
    d = json.loads(st.read_text())
    return (d.get("stages", {}).get("report") or {}).get("status") == "done" and \
        not any(v.get("level") == "fail" for v in d.get("gates", {}).values())


def bank_picks(cid: str) -> tuple[list[tuple[str, str]], list[tuple[str, str]]]:
    """The bank file's Bit Flip and Works on my machine lines as (name, note)."""
    import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
    b = BE.Bank(BE.bank_file(cid))
    def note(e) -> str:
        return " ".join(x.split("note:", 1)[1].strip() for x in e.notes if "note:" in x)
    return ([(e.name, note(e)) for e in b.sections.get("Bit Flip", [])],
            [(e.name, note(e)) for e in b.sections.get("Works on my machine", [])])


def item(n: int, cid: str) -> tuple[bool, list[str]]:
    """One sheet item (docs/review-sheets.md; review/sheet.ts parses it). Ticked = Claude recommends approving the
    draft with these picks. Returns (needs you, lines)."""
    b = pipeline.parse_bank(pipeline.bank_path(cid))
    total = sum(len(v) for h, v in b["tiers"].items() if h != "Inbox")
    bf_bank, womm_bank = bank_picks(cid)
    f = REPO / "scripts" / "bank" / "mined" / cid / "pins.json"
    o = json.loads(f.read_text()) if f.exists() else None
    one = lambda s: " ".join(str(s).split())
    why = {o["bitflip"]["name"]: o["bitflip"]["why"], **{w["name"]: w["why"] for w in o["womm"]}} if o else {}
    bf_bank = [(a, w or why.get(a, "")) for a, w in bf_bank]
    womm_bank = [(a, w or why.get(a, "")) for a, w in womm_bank]
    bf = "; ".join(f"{a} (why: {one(w) or 'no note'})" for a, w in bf_bank) or "none"
    if womm_bank:
        womm = "; ".join(f"{a} (why: {one(w) or 'no note'})" for a, w in womm_bank)
    else:
        womm = f"none (why: {one(o.get('womm_none', '')) if o else 'none picked'})"
    reasons = []
    if o is None:
        reasons.append("the pipeline's pick record (contenders, reasons) was cleared by a plan redraft; the bank file's picks stand")
    elif [a for a, _ in bf_bank] != [o["bitflip"]["name"]] or sorted(a for a, _ in womm_bank) != sorted(w["name"] for w in o["womm"]):
        reasons.append("the bank file's picks differ from the pipeline's proposal (a repin or an edit): the bank file wins")
    # Link coverage is informational (score.py looks the rest up itself): it is no reason to ask the owner.
    reasons += [one(w)[:300] for w in warnings(cid) if not w.startswith("link coverage")]
    lines = [f"- [{' ' if reasons else 'x'}] **{n}. {b['prompt']}** · `{cid}` · {total} answers",
             f"  - Bit Flip: {bf} · Works on my machine: {womm}"]
    if o:
        if o["contenders"]["bitflip"]:
            lines.append("  - Bit Flip contenders: " + "; ".join(f"{c['name']} ({one(c['why'])})" for c in o["contenders"]["bitflip"]))
        wc = [f"{c['name']} ({c['kind']}: {one(c['why'])})" for c in o["contenders"]["womm"]]
        wc += [f"{d['name']} (dropped by the sceptic: {one(d.get('sceptic', ''))})" for d in o.get("womm_dropped", [])]
        if wc:
            lines.append("  - Works on my machine contenders: " + "; ".join(wc))
    if reasons:
        lines.append("  - needs you: " + " | ".join(reasons))
    lines.append(f"  - draft: `bank/drafts/{pipeline.bank_path(cid).parent.name}/{cid}.md`")
    return bool(reasons), lines


def main(ids: list[str]) -> int:
    if not ids:
        ids = [p.stem for p in sorted((REPO / "bank").glob("*/*.md"))
               if p.parent.name not in ("reports", "links", "drafts") and p.name != "index.md"
               and pipeline.parse_bank(p)["status"] == "draft"
               and (REPO / "scripts" / "bank" / "mined" / p.stem / "pins.json").exists() and complete(p.stem)]
    ids.sort(key=lambda c: (len(warnings(c)), c))
    built = [item(0, c) for c in ids]
    needs = [c for c, (nv, _) in zip(ids, built) if nv]
    calls = [c for c, (nv, _) in zip(ids, built) if not nv]
    out = ["# Picks review: Bit Flip and Works on my machine for draft categories", "",
           f"{len(ids)} drafts (regenerate: `python3 -I scripts/bank/picks-review.py <id>...`; format: `docs/review-sheets.md`).",
           "Fewest open pipeline warnings first. Each item is one draft with the picks the pipeline pinned (Bit Flip by",
           "the Opus judge, membership-checked since 2026-12-05; Works on my machine after the Sonnet sceptic, none by",
           "default). A ticked item is one Claude recommends approving as it stands.", "",
           "**How to hand back:** tick to approve a draft with its picks, untick to keep it a draft, and put a swap in its",
           "owner line (`owner: Bit Flip <contender>`, `owner: womm none`). Then tell Claude: it applies the swaps",
           "(owner edits through bankedit) and flips the ticked ones to approved.", ""]
    n = 0
    for title, group in (("Needs you", needs), ("Claude's calls (approve as they stand; untick to object)", calls)):
        if not group:
            continue
        out += [f"## {title}", ""]
        for cid in group:
            n += 1
            out += item(n, cid)[1]
        out.append("")
    SHEET.write_text("\n".join(out))
    print(f"wrote {SHEET.relative_to(REPO)} ({len(ids)} categories: {len(needs)} need you, {len(calls)} Claude's calls)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

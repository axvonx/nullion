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


def pins(cid: str) -> dict:
    p = REPO / "scripts" / "bank" / "mined" / cid / "pins.json"
    if not p.exists():
        raise SystemExit(f"{cid}: no {p.relative_to(REPO)} (the pipeline's merge stage has not run)")
    return json.loads(p.read_text())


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


def block(cid: str) -> list[str]:
    b = pipeline.parse_bank(pipeline.bank_path(cid))
    o = pins(cid)
    n = sum(len(v) for h, v in b["tiers"].items() if h != "Inbox")
    bf_bank = [a["name"] for a in b["tiers"].get("Bit Flip", [])]
    womm_bank = [a["name"] for a in b["tiers"].get("Works on my machine", [])]
    out = [f"## {cid}", f"_{b['prompt']}_ · {n} answers · `bank/drafts/{pipeline.bank_path(cid).parent.name}/{cid}.md`", ""]
    if bf_bank != [o["bitflip"]["name"]] or sorted(womm_bank) != sorted(w["name"] for w in o["womm"]):
        out += [f"> The bank file's pins differ from the pipeline's proposal (a repin or an edit): Bit Flip "
                f"{', '.join(bf_bank) or 'none'}; Works on my machine {', '.join(womm_bank) or 'none'}. The bank file wins.", ""]
    out += ["Bit Flip (tick one):", f"- [x] {o['bitflip']['name']}: {o['bitflip']['why']}"]
    out += [f"- [ ] {c['name']}: {c['why']}" for c in o["contenders"]["bitflip"]] + ["- [ ] other: ", ""]
    out += ["Works on my machine (none is the default; at most two):"]
    out += [f"- [x] {w['name']} ({w['kind']}): {w['why']}" + (f" _Sceptic: {w['sceptic']}_" if w.get("sceptic") else "")
            for w in o["womm"]]
    out += [f"- [ ] {c['name']} ({c['kind']}): {c['why']}" for c in o["contenders"]["womm"]]
    out += [f"- [ ] {d['name']} ({d['kind']}, dropped by the sceptic): {d['why']} _Sceptic: {d.get('sceptic', '')}_"
            for d in o.get("womm_dropped", [])]
    if not o["womm"]:
        out += [f"- none: {o.get('womm_none', '')}"]
    out += ["- [ ] other: ", ""]
    warns = warnings(cid)
    if warns:
        out += ["Open pipeline warnings (from the report; worth a look before approving):"]
        out += [f"- {w[:300]}" for w in warns] + [""]
    out += ["- [ ] **approve** (status: draft → approved, with the picks ticked above)", ""]
    return out


def main(ids: list[str]) -> int:
    if not ids:
        ids = [p.stem for p in sorted((REPO / "bank").glob("*/*.md"))
               if p.parent.name not in ("reports", "links", "drafts") and p.name != "index.md"
               and pipeline.parse_bank(p)["status"] == "draft"
               and (REPO / "scripts" / "bank" / "mined" / p.stem / "pins.json").exists() and complete(p.stem)]
        ids.sort(key=lambda c: (len(warnings(c)), c))
    out = ["# Picks review: Bit Flip and Works on my machine for draft categories", "",
           f"{len(ids)} drafts (regenerate: `python3 -I scripts/bank/picks-review.py`; format: `docs/review-sheets.md`).",
           "Closest to approval first (fewest open pipeline warnings). Ticked boxes are the pipeline's preliminary picks,",
           "already pinned in the bank files; contenders are unticked. Works on my machine follows `WOMM_RULE`: none is the",
           "default, people categories never get one. Each draft is linked under `bank/drafts/` to read in full.", "",
           "**How to hand back:** tick or swap the picks, tick **approve** on the ones that are ready, add notes under any",
           "item, then tell Claude: it pins what you ticked (owner edits through bankedit) and flips the approved ones.", ""]
    for cid in ids:
        out += block(cid)
    SHEET.write_text("\n".join(out))
    print(f"wrote {SHEET.relative_to(REPO)} ({len(ids)} categories)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

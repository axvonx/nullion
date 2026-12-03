#!/usr/bin/env python3
"""Re-judge every Bit Flip under the storied-rarity rule and write the owner's sheet (owner, 2026-12-02).

    python3 -I scripts/bank/bitflip-review.py [--role opus] [--jobs 6] [ids...]

For each approved category, and each draft whose pipeline passed every gate, pipeline.bitflip_judge (BITFLIP_RULE,
Opus by default) judges the current Bit Flip and names 2-3 contenders from the rarer tiers (Race condition, Heisenbug,
Bit Flip), with a recommended one. Cached per category in design/bitflip/<id>.json (delete one to re-judge it).
Evidence added by script: each contender's monthly Wikipedia views on its computing article (headrecall.views), or
"no article". Writes root REVIEW-bitflips.md (docs/review-sheets.md): tricky ones first, then picks that fail the
rule (a replacement recommended), then picks that pass (a one-line confirmation). Nothing is changed in the bank: the
owner ticks, then Claude pins through bankedit as owner edits.
"""
import argparse
import concurrent.futures as cf
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import headrecall as HR  # noqa: E402  # pyright: ignore[reportMissingImports]
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]

OUT = P.REPO / "design" / "bitflip"
SHEET = P.REPO / "REVIEW-bitflips.md"
RARE = ("Race condition", "Heisenbug", "Bit Flip")


def ready(cid: str, status: str) -> bool:
    if status == "approved":
        return True
    st = P.RUNS / cid / "state.json"
    if status != "draft" or not st.exists():
        return False
    d = json.loads(st.read_text())
    return (d.get("stages", {}).get("report") or {}).get("status") == "done" and \
        not any(g.get("level") == "fail" for g in d.get("gates", {}).values())


def categories() -> list[str]:
    out = []
    for p in sorted((P.REPO / "bank").glob("*/*.md")):
        if p.name == "index.md" or p.parent.name in ("reports", "links", "search", "drafts", "sources"):
            continue
        b = P.parse_bank(p)
        if ready(p.stem, b["status"]) and b["tiers"].get("Bit Flip"):
            out.append(p.stem)
    return out


def one(cid: str, role: str) -> dict:
    f = OUT / f"{cid}.json"
    if f.exists():
        return json.loads(f.read_text())
    b = P.parse_bank(P.bank_path(cid))
    current = b["tiers"]["Bit Flip"][0]["name"]
    womm = {a["name"] for a in b["tiers"].get("Works on my machine", [])}
    cands = sorted({a["name"] for t in RARE for a in b["tiers"].get(t, [])} - womm)
    log = P.RUNS / cid / "logs" / "bitflip-review.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    j = P.bitflip_judge(b["prompt"], b["accepts"], current, cands, P.scope_block(cid), role=role, log=log)
    subj = P.prompt_subject(b["prompt"])
    entry = {a["name"]: a for t in b["tiers"].values() for a in t}
    for c in j["contenders"]:
        c["views"] = HR.views(entry.get(c["name"], {"name": c["name"]}), subj)
        c["tier"] = next((t for t in b["tiers"] if any(a["name"] == c["name"] for a in b["tiers"][t])), "?")
    res = {"cid": cid, "prompt": b["prompt"], "status": b["status"], "current": current,
           "current_views": HR.views(entry[current], subj), "judge": j, "role": llm.model_id(role)}
    OUT.mkdir(parents=True, exist_ok=True)
    f.write_text(json.dumps(res, indent=1, ensure_ascii=False) + "\n")
    return res


def ev(v) -> str:
    return "no article" if v is None else f"{v:,} views/mo"


def item(n: int, r: dict) -> list[str]:
    j, cur = r["judge"], r["judge"].get("current") or {}
    head = (f"- **{n}. {r['prompt']}** · `{r['cid']}`{' · draft' if r['status'] == 'draft' else ''} · now: "
            f"**{r['current']}** ({cur.get('verdict', '?')}: {cur.get('why', '')})")
    out = [head]
    if j["tricky"]:
        out.append(f"  - ⚠ tricky: {j['tricky_why']}")
    for c in j["contenders"]:
        tick = "x" if c["name"] == j["recommended"] else " "
        keep = " (the current pick)" if c["name"] == r["current"] else ""
        out.append(f"  - [{tick}] **{c['name']}**{keep} · {c['kind']}: {c['famous_for']} · {c['tier']}, {ev(c['views'])}"
                   f" · rare because: {c['why']}")
    if r["current"] not in {c["name"] for c in j["contenders"]}:
        out.append(f"  - [ ] keep **{r['current']}** · {cur.get('kind', 'none')}: {cur.get('famous_for', '')} · "
                   f"{ev(r['current_views'])}")
    return out


def sheet(rows: list[dict]) -> None:
    tricky = [r for r in rows if r["judge"]["tricky"]]
    fail = [r for r in rows if not r["judge"]["tricky"] and (r["judge"].get("current") or {}).get("verdict") == "fail"]
    ok = [r for r in rows if r not in tricky and r not in fail]
    tricky.sort(key=lambda r: ((r["judge"].get("current") or {}).get("verdict") != "fail", r["cid"]))
    fail.sort(key=lambda r: r["cid"])
    lines = ["# Bit Flip review: rare AND storied (2026-12-02)", "",
             "The rule (owner, 2026-12-02; `BITFLIP_RULE` in `scripts/bank/pipeline.py`): almost nobody types it, and it",
             "has a story (a first, a feat, an oddity, a cautionary tale) that makes the reveal land. Obscurity alone is",
             "not a story. Judged by Opus, each current pick argued against first; contenders come from the rarer tiers,",
             "with their tier and monthly Wikipedia views as evidence (\"no article\" is common for rare picks).", "",
             f"**Order:** {len(tricky)} tricky ones first (no clean candidate, or a close call: your judgement), then "
             f"{len(fail)} picks that fail the rule (a replacement ticked), then {len(ok)} that pass (the current pick "
             "ticked).", "",
             "**Hand back:** tick exactly one option per category (or write another answer under it), then tell Claude:",
             "it pins your ticks through bankedit as owner edits and rewrites each `note:` from the story.", "",
             "## Tricky: your call", ""]
    n = 0
    for r in tricky:
        n += 1
        lines += item(n, r) + [""]
    lines += ["## Current pick fails the rule: replacement recommended", ""]
    for r in fail:
        n += 1
        lines += item(n, r) + [""]
    lines += ["## Current pick passes: confirm", ""]
    for r in sorted(ok, key=lambda r: r["cid"]):
        n += 1
        lines += item(n, r) + [""]
    SHEET.write_text("\n".join(lines) + "\n")
    print(f"{SHEET.name}: {len(tricky)} tricky, {len(fail)} failing, {len(ok)} passing")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--role", default="opus")
    ap.add_argument("--jobs", type=int, default=6)
    ap.add_argument("ids", nargs="*")
    a = ap.parse_args()
    ids = a.ids or categories()
    HR.clicks()
    rows, failed = [], []
    with cf.ThreadPoolExecutor(a.jobs) as ex:
        futs = {ex.submit(one, c, a.role): c for c in ids}
        for f in cf.as_completed(futs):
            try:
                r = f.result()
                rows.append(r)
                j = r["judge"]
                print(f"  {r['cid']:38} {(j.get('current') or {}).get('verdict', '?'):4} -> {j['recommended']}"
                      f"{'  TRICKY' if j['tricky'] else ''}", flush=True)
            except llm.LLMError as e:
                failed.append(futs[f])
                print(f"  {futs[f]:38} FAILED: {e}", flush=True)
    if failed:
        raise SystemExit(f"{len(failed)} failed ({', '.join(failed)}): rerun; finished ones are cached")
    if not a.ids:
        sheet(rows)


if __name__ == "__main__":
    main()

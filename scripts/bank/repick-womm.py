#!/usr/bin/env python3
"""Re-pick Works on my machine under the owner's 2026-11-29 rule (pipeline.WOMM_RULE): one clever pick per question,
a second only when two are equally iconic, never three. Stdlib + the lean Claude CLI (llm.py).

Usage: python3 -I scripts/bank/repick-womm.py --drafts | <id>... [--dry-run] [--jobs J]
       python3 -I scripts/bank/repick-womm.py --approved-over      proposals only, for approved categories with > 2

Haiku sees every answer of the category by tier (Bit Flip excluded) plus the filter's shortlist, and chooses 1-2 with a
one-line reason. It may pick from any tier: the clever pick is often sitting in Heisenbug (ENOTTY). In a draft:
  - a chosen line moves to ## Works on my machine, its `(auto)` dropped (picks are never auto);
  - a previous pick not chosen goes back to ## Null pointer exception as `(auto)`, and score.py places it.
An approved category is never edited: its proposal goes in the report only. Reasons and before/after are saved to
design/womm/repick.json, which the picks review sheet reads. Afterwards: `npm run bank:build -- score <ids>`.
"""
import concurrent.futures
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

OUT = REPO / "design" / "womm" / "repick.json"
OWNER_SET = {"memory-technology"}  # picks the owner set by hand (2026-11-29): never re-picked
WOMM = "Works on my machine"


def choose(cid: str, b: dict) -> dict:
    by_tier = "\n".join(f"{t}: " + "; ".join(a["name"] for a in b["tiers"].get(t, []))
                        for t in pipeline.TIER_HEADINGS if t != "Bit Flip" and b["tiers"].get(t))
    picks_f = REPO / "scripts" / "bank" / "mined" / cid / "picks.json"
    short = json.loads(picks_f.read_text()).get("womm_candidates", []) if picks_f.exists() else []
    names = {a["name"] for t, v in b["tiers"].items() if t != "Bit Flip" for a in v}
    prompt = f"""For nullion, a computing-trivia game, choose the Works on my machine pick for the category "{b['prompt']}".

{pipeline.WOMM_RULE}

Current picks: {[a['name'] for a in b['tiers'].get(WOMM, [])]}. The filter's shortlist: {short}.
Every answer in the category, by its current tier (choose from these names, spelled exactly):
{by_tier}

Reply with ONLY JSON: {{"womm": [] or ["<name>"] or ["<name>", "<name>"], "why": "one short sentence: why this is the clever pick"}}"""

    def check(o):
        if not (isinstance(o, dict) and isinstance(o.get("womm"), list) and len(o["womm"]) <= pipeline.WOMM_MAX
                and len(set(o["womm"])) == len(o["womm"]) and isinstance(o.get("why"), str)):
            raise ValueError(f'need {{"womm": [0-{pipeline.WOMM_MAX} names], "why": "..."}}')
        bad = [w for w in o["womm"] if w not in names]
        if bad:
            raise ValueError(f"not answer names exactly as listed: {bad}")
        return o

    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "womm.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    return llm.call("haiku", prompt, check, log=log)


def apply(path: pathlib.Path, chosen: list[str]) -> list[str]:
    """Move the chosen lines into ## Works on my machine and the unchosen old picks to NPE as (auto). Returns the old
    picks that left."""
    before = path.read_text()
    lines = before.split("\n")
    sec, keep, moved_in, moved_out = None, [], {}, []
    for line in lines:
        if line.startswith("## "):
            sec = line[3:].strip()
        if line.startswith("- ") and sec in pipeline.TIER_HEADINGS and sec != "Bit Flip":
            body = line[2:].removesuffix(" (auto)")
            name = body.split(" | ")[0].strip()
            if name in chosen:
                moved_in[name] = body
                continue
            if sec == WOMM:
                moved_out.append(body)
                continue
        keep.append(line)
    if set(moved_in) != set(chosen):
        raise RuntimeError(f"{path.name}: could not find {sorted(set(chosen) - set(moved_in))}")

    def section_end(name: str) -> int:
        i = keep.index(f"## {name}") + 1
        while i < len(keep) and not keep[i].startswith("## "):
            i += 1
        while keep[i - 1] == "":
            i -= 1
        return i

    if f"## {WOMM}" not in keep:
        raise RuntimeError(f"{path.name}: no ## {WOMM} section")
    at = section_end(WOMM)
    keep[at:at] = [f"- {moved_in[n]}" for n in chosen]
    if moved_out:
        if "## Null pointer exception" not in keep:
            j = section_end(WOMM)
            keep[j:j] = ["", "## Null pointer exception"]
        at = section_end("Null pointer exception")
        keep[at:at] = [f"- {b} (auto)" for b in moved_out]
    BE.write(path, before, "\n".join(keep), owner=True, index=False)  # the owner's re-pick rule: an owner-asked edit
    return [b.split(" | ")[0] for b in moved_out]


def run(cid: str, dry: bool, propose_only: bool) -> dict:
    path = misses.bank_file(cid)
    b = pipeline.parse_bank(path)
    before = [a["name"] for a in b["tiers"].get(WOMM, [])]
    o = choose(cid, b)
    rec = {"status": b["status"], "before": before, "womm": o["womm"], "why": o["why"], "applied": False}
    if not dry and not propose_only and b["status"] == "draft":
        apply(path, o["womm"])
        rec["applied"] = True
    return rec


def main() -> int:
    argv = sys.argv[1:]
    dry = "--dry-run" in argv
    jobs = int(argv[argv.index("--jobs") + 1]) if "--jobs" in argv else 8
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--jobs")]
    files = [p for p in sorted((REPO / "bank").glob("*/*.md")) if p.parent.name != "reports" and p.name != "index.md"]
    propose_only = "--approved-over" in argv
    if "--drafts" in argv:
        ids = [p.stem for p in files if (b := pipeline.parse_bank(p))["status"] == "draft" and b["tiers"]
               and p.stem not in OWNER_SET]
    elif propose_only:
        ids = [p.stem for p in files if (b := pipeline.parse_bank(p))["status"] == "approved"
               and len(b["tiers"].get(WOMM, [])) > pipeline.WOMM_MAX]
    if not ids:
        raise SystemExit(__doc__)
    saved = json.loads(OUT.read_text()) if OUT.exists() else {}
    failed = []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(run, c, dry, propose_only): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            c = futs[f]
            try:
                saved[c] = f.result()
                print(f"{c}: {saved[c]['before']} -> {saved[c]['womm']}", flush=True)
            except (llm.LLMError, OSError, ValueError, RuntimeError) as e:
                failed.append(f"{c}: {e}")
                print(f"{c}: FAILED: {e}", file=sys.stderr, flush=True)
    if not dry:
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(json.dumps(saved, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
    if failed:
        print(f"FAILED {len(failed)}: {failed}", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

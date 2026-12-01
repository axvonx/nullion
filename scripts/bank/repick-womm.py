#!/usr/bin/env python3
"""Re-pick Works on my machine under the owner's rule (pipeline.WOMM_RULE: intent, two kinds, none by default) with
pipeline.womm_sceptic's check. Stdlib + the lean Claude CLI (llm.py).

Usage: python3 -I scripts/bank/repick-womm.py --all | --drafts | --approved-over | <id>... [--dry-run] [--no-edit]
                                              [--out FILE] [--jobs J]

Sonnet sees every answer of the category by tier (Bit Flip excluded; blind: not the current picks) and proposes 0-2 picks,
each with its kind (joke or insider) and who would type it; the Sonnet sceptic then argues against each and drops the
weak ones. A draft is edited:
  - a kept pick moves to ## Works on my machine, its `(auto)` dropped (picks are never auto);
  - a previous pick not kept goes back to ## Null pointer exception as `(auto)`, and score.py places it.
An approved category (and OWNER_SET) is never edited: its result is a proposal only. Results (picks, the sceptic's
drops, the reason for none, before) go to design/womm/repick.json, which the picks review sheet reads. Afterwards:
`npm run bank:build -- score <changed drafts>`.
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
OWNER_SET = {"memory-technology"}  # picks the owner set by hand (2026-11-29): proposals only, never edited
WOMM = "Works on my machine"


def choose(cid: str, b: dict) -> dict:
    by_tier = "\n".join(f"{t}: " + "; ".join(a["name"] for a in b["tiers"].get(t, []))
                        for t in pipeline.TIER_HEADINGS if t != "Bit Flip" and b["tiers"].get(t))
    # Blind (owner, 2026-11-30): no current picks and no old shortlist in the prompt: shown them, the proposer kept
    # 51 of 104 old picks verbatim and argued for them (Nix for package manager).
    names = {a["name"] for t, v in b["tiers"].items() if t != "Bit Flip" for a in v}
    prompt = f"""For nullion, a computing-trivia game, choose the Works on my machine pick for the category "{b['prompt']}".
Accepted answers: {b['accepts'] or 'every named kind'}.

{pipeline.WOMM_RULE}

Every answer in the category, by its current tier (choose from these names, spelled exactly):
{by_tier}

Reply with ONLY JSON: {{"womm": [{{"name": "<name>", "kind": "joke|insider", "why": "who types it to seem clever, and the reputation that makes it the clever answer"}}],
"none": "<only when womm is empty: one sentence on why nothing passes>"}}. "womm" has 0, 1 or (only when two are equally
iconic) 2 picks."""

    def check(o):
        w = o.get("womm") if isinstance(o, dict) else None
        if not (isinstance(w, list) and len(w) <= pipeline.WOMM_MAX and all(pipeline.womm_pick_ok(x, names) for x in w)
                and len({x["name"] for x in w}) == len(w)):
            raise ValueError(f'need "womm": 0-{pipeline.WOMM_MAX} distinct {{name (an answer name exactly as listed), '
                             f'kind (joke|insider), why}}')
        if not w and not (isinstance(o.get("none"), str) and o["none"].strip()):
            raise ValueError('no pick: say why in "none"')

    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "womm.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    o = llm.call("sonnet", prompt, check, log=log)
    kept, dropped = pipeline.womm_sceptic(b["prompt"], o["womm"], log=log)
    none = "" if kept else "the sceptic dropped every proposed pick" if dropped else o["none"]
    return {"womm": kept, "dropped": dropped, "none": none}


def apply(path: pathlib.Path, chosen: list[str]) -> list[str]:
    """Move the chosen lines into ## Works on my machine and the unchosen old picks to NPE as (auto), each with its
    note (bankedit carries it). Returns the old picks that left."""
    bank = BE.Bank(path)
    bank.sections.setdefault(WOMM, [])  # none kept last time: the edit emptied (and so dropped) the section
    moved_in = []
    for name in chosen:
        s, e = bank.find(name, "tiers")
        if s == "Bit Flip":
            raise RuntimeError(f"{path.name}: {name!r} is the Bit Flip pick")
        bank.sections[s].remove(e)
        e.auto = False  # a pick is never auto
        moved_in.append(e)
    out = [e for e in bank.sections[WOMM] if e.name not in chosen]
    bank.sections[WOMM] = moved_in
    for e in out:
        e.auto = True
        bank.sections.setdefault("Null pointer exception", []).append(e)
    BE.write(path, bank.text, bank.render(), owner=True, index=False)  # the owner's re-pick rule: an owner-asked edit
    return [e.name for e in out]


def run(cid: str, dry: bool, propose_only: bool) -> dict:
    path = misses.bank_file(cid)
    b = pipeline.parse_bank(path)
    before = [a["name"] for a in b["tiers"].get(WOMM, [])]
    rec = {"status": b["status"], "before": before, **choose(cid, b), "applied": False}
    after = [w["name"] for w in rec["womm"]]
    if not dry and not propose_only and b["status"] == "draft" and cid not in OWNER_SET and after != before:
        apply(path, after)
        rec["applied"] = True
    return rec


def main() -> int:
    argv = sys.argv[1:]
    dry = "--dry-run" in argv
    jobs = int(argv[argv.index("--jobs") + 1]) if "--jobs" in argv else 8
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] not in ("--jobs", "--out"))]
    files = [p for p in sorted((REPO / "bank").glob("*/*.md")) if p.parent.name != "reports" and p.name != "index.md"]
    propose_only = "--approved-over" in argv or "--no-edit" in argv  # --no-edit: proposals only, whatever the status
    out = pathlib.Path(argv[argv.index("--out") + 1]) if "--out" in argv else OUT
    if "--all" in argv:  # every live category: drafts edited, approved ones proposed (run() decides per status)
        ids = [p.stem for p in files if (b := pipeline.parse_bank(p))["status"] in ("draft", "approved") and b["tiers"]]
    elif "--drafts" in argv:
        ids = [p.stem for p in files if (b := pipeline.parse_bank(p))["status"] == "draft" and b["tiers"]]
    elif "--approved-over" in argv:
        ids = [p.stem for p in files if (b := pipeline.parse_bank(p))["status"] == "approved"
               and len(b["tiers"].get(WOMM, [])) > pipeline.WOMM_MAX]
    if not ids:
        raise SystemExit(__doc__)
    saved = json.loads(out.read_text()) if out.exists() else {}
    failed = []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(run, c, dry, propose_only): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            c = futs[f]
            try:
                saved[c] = f.result()
                print(f"{c}: {saved[c]['before']} -> {[w['name'] for w in saved[c]['womm']]}"
                      f" (dropped {[d['name'] for d in saved[c]['dropped']]})", flush=True)
            except (llm.LLMError, OSError, ValueError, RuntimeError, BE.BankEditError) as e:
                failed.append(f"{c}: {e}")
                print(f"{c}: FAILED: {e}", file=sys.stderr, flush=True)
    if not dry:
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(saved, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
    if failed:
        print(f"FAILED {len(failed)}: {failed}", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

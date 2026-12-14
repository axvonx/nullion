#!/usr/bin/env python3
"""Feed a probe writer's calibration gaps into the approved banks' Inbox (owner, 2026-12-02).

    python3 -I scripts/bank/gap-sweep.py --model sonnet [--jobs 4] [--no-drain] [ids...]

calibrate-recall.py lists, per approved category, the well-known probe answers the bank lacks
(design/recall/calibration/<writer>/<id>.json, "head_missing"). This judges each with misses.triage (the same judge as
the recall gate and missed-answer reports: scope spec, Accepts line) and appends the real, unknown ones to the bank's
Inbox as (auto) lines. The Inbox is never played; the banks that got lines are then drained (misses.drain runs
inbox-triage.py on them, GitHub #3) unless --no-drain. Names the judge rejects are reported, not added. Writes
design/recall/gaps-<writer>.md, the banks with the most real gaps first.
"""
import argparse
import concurrent.futures as cf
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

CAL = P.REPO / "design" / "recall" / "calibration"


def one(writer: str, cid: str) -> dict:
    r = json.loads((CAL / writer.replace("/", "_").replace(":", "_") / f"{cid}.json").read_text())
    misses = P.load_module("misses", HERE / "misses.py")
    b = P.parse_bank(P.bank_path(cid))
    if b["status"] != "approved":
        raise SystemExit(f"{cid} is {b['status']}: the sweep is for approved banks (drafts have the recall gate)")
    log = P.REPO / "scripts" / "bank" / "runs" / cid / "logs" / "gap-sweep.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    via = f"gap-sweep.py ({writer}'s calibration probe)"
    t = misses.triage(cid, b["prompt"], [(g, 1) for g in r["head_missing"]], False, log,
                                           P.scope_text(cid) or "",
                                           evidence={g: [PV.record(PV.MEMORY, via)] for g in r["head_missing"]})
    report, added, aliased, _ = t
    if added:
        P.BE.reindex()
    return {"cid": cid, "prompt": b["prompt"], "share": r["share"], "head": len(r["head"]), "added": added,
            "aliased": aliased, "report": report, "regained": t.regained}


def misses_mod():
    return P.load_module("misses", HERE / "misses.py")


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    ap.add_argument("--model", required=True)
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--no-drain", action="store_true", help="skip inbox-triage on the banks that got lines")
    ap.add_argument("ids", nargs="*")
    a = ap.parse_args()
    writer = llm.model_id(a.model)
    d = CAL / writer.replace("/", "_").replace(":", "_")
    ids = a.ids or sorted(f.stem for f in d.glob("*.json") if json.loads(f.read_text())["head_missing"])
    res, failed = [], []
    with cf.ThreadPoolExecutor(a.jobs) as ex:
        futs = {ex.submit(one, writer, c): c for c in ids}
        for f in cf.as_completed(futs):
            try:
                r = f.result()
                res.append(r)
                print(f"  {r['cid']:38} +{r['added']} to the Inbox, {r['aliased']} aliased", flush=True)
            except llm.LLMError as e:
                failed.append(futs[f])
                print(f"  {futs[f]:38} FAILED: {e}", flush=True)
    res.sort(key=lambda r: (-r["added"], r["share"]))
    lines = [f"# Gap sweep: well-known answers the approved banks lacked ({writer} probes)", "",
             "Judged by misses.triage against each scope spec; real ones were appended to the bank's Inbox as (auto) "
             "lines (never played until promoted). Most real gaps first.", "",
             f"{sum(r['added'] for r in res)} added to Inboxes across {sum(1 for r in res if r['added'])} banks; "
             f"{sum(r['aliased'] for r in res)} were already playable under another name.", ""]
    for r in res:
        lines += [f"## {r['cid']} · {r['share']:.0%} of {r['head']} · +{r['added']}", f"_{r['prompt']}_", "", *r["report"], ""]
    out = P.REPO / "design" / "recall" / f"gaps-{writer.replace('/', '_')}.md"
    out.write_text("\n".join(lines) + "\n")
    print(f"{out.relative_to(P.REPO)}: {sum(r['added'] for r in res)} added")
    drained = misses_mod().drain([r["cid"] for r in res if r["added"] or r["regained"]], a.no_drain)
    msgs = ([f"{len(failed)} banks failed ({', '.join(failed)}): rerun with their ids"] if failed else []) + drained
    if msgs:
        raise SystemExit("\n".join(msgs))


if __name__ == "__main__":
    main()

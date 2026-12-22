#!/usr/bin/env python3
"""Every recall-probe answer the bank lacks, not only the well-known ones (GitHub #3, part A).

    python3 -I scripts/bank/probe-tail.py --out <name> [<id>...]       (default: every approved category with a probe)
    python3 -I scripts/bank/misses.py design/misses/<name>.md          (then: judge, Inbox, inbox-triage)

calibrate-recall.py saves each writer's whole probe but reports only the head (>= 1,000 monthly views), and gap-sweep.py
feeds only that head on: KernelCI and SigNoz were named by the probes and dropped, never judged. This writes the rest as
a misses.py paste, each with the record "a model's memory", so the judges know no source names it. A name already
rejected (design/inbox-rejected) is left out and counted. Changes no bank file.
"""
import argparse
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

SP = P.load_module("sibling_pass", HERE / "sibling-pass.py")
CAL = P.REPO / "design" / "recall" / "calibration"
REJECTED = P.REPO / "design" / "inbox-rejected"


def rejected_keys(cid: str) -> set[str]:
    f = REJECTED / f"{cid}.md"
    if not f.exists():
        return set()
    names = re.findall(r"^- (.+?)(?: \(suggested: [\w-]+\))?(?: — .*)?$", f.read_text(), re.M)
    return {misses.norm(p) for n in names for p in n.split("|")} - {""}


def tail(cid: str) -> tuple[dict[str, list[dict]], int]:
    path = P.bank_path(cid)
    b = P.parse_bank(path)
    known, refused = misses.known_keys(path.read_text()), rejected_keys(cid)
    out: dict[str, list[dict]] = {}
    seen: dict[str, str] = {}
    skipped, as_other = set(), set()
    for f in sorted(CAL.glob(f"*/{cid}.json")):
        r = json.loads(f.read_text())
        for x in r["probe"]:
            keys = P.probe_keys(x["name"], x.get("aliases", []), P.prompt_subject(b["prompt"]), misses.norm)
            k = misses.norm(x["name"])
            if not k:
                raise ValueError(f"{cid}: a probe name with no key: {x['name']!r}")
            if keys & known:
                if k not in known:  # known only by an alias or without its last word: kvmtool as KVM may be wrong
                    as_other.add(x["name"])
                continue
            if keys & refused:
                skipped.add(k)
                continue
            out.setdefault(seen.setdefault(k, x["name"]), []).append(
                PV.record(PV.MEMORY, f"probe-tail.py ({r['writer']}'s recall probe)", under=r["writer"]))
    if as_other:
        print(f"{cid}: taken as another name of a bank answer, check: {', '.join(sorted(as_other))}")
    return out, len(skipped)


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    ids = a.ids or sorted({f.stem for f in CAL.glob("*/*.json") if P.parse_bank(P.bank_path(f.stem))["status"] == "approved"})
    res = {c: tail(c) for c in ids}
    print(f"{sum(n for _, n in res.values())} names left out: already rejected")
    SP.write_paste(P.REPO / "design" / "misses" / f"{a.out}.md", "recall probes, the rarer misses", {c: t for c, (t, _) in res.items()})


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Real answers that a read-only check named and nothing sent on (GitHub #3), as a misses.py paste.

    python3 -I scripts/bank/gap-finds.py vet --out <name>                 (vet.py's bank-gap verdicts, part B of #3)
    python3 -I scripts/bank/gap-finds.py source-gap --out <name> [--checked FILE]
    python3 -I scripts/bank/misses.py design/misses/<name>.md             (then: judge, Inbox, inbox-triage)

vet: the guesses its judge called a bank gap, in every run under design/vet/. source-gap: the names of
scripts/research/source-gap-probe.py's check that the game rejected, except those its judge called non-members; each
carries the sources that named it. A name already rejected (design/inbox-rejected) is left out and counted, and only
approved categories are taken. Changes no bank file.
"""
import argparse
import json
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

SP = P.load_module("sibling_pass", HERE / "sibling-pass.py")
PT = P.load_module("probe_tail", HERE / "probe-tail.py")
CHECKED = P.REPO / "design" / "recall" / "source-gap" / "checked.json"
Finds = dict[str, dict[str, list[dict]]]


def vet(root: pathlib.Path) -> Finds:
    out: Finds = {}
    for f in sorted(root.glob("*/judge/*.json")):
        for x in json.loads(f.read_text())["rejected"]:
            if x["verdict"] == "bank-gap":
                out.setdefault(f.stem, {}).setdefault(x["guess"].strip(), []).append(
                    PV.record(PV.MEMORY, "gap-finds.py vet", under=f"a simulated player's guess, called a bank gap: {x['why']}"))
    return out


def source_gap(names: dict[str, dict[str, dict]]) -> Finds:
    """A name with neither itself nor an alias in play, and not judged a non-member (unsure goes on, to a reviewer)."""
    out: Finds = {}
    for cid, xs in names.items():
        for x in xs.values():
            if x["match"].startswith("accepted") or x["via_alias"] or x.get("member") is False:
                continue
            by = ", ".join(sorted({w for w, _ in x["by"]}))
            also = f"; also called {', '.join(x['aliases'])}" if x["aliases"] else ""
            recs = [PV.record(s, "gap-finds.py source-gap", under="a list naming it") for s in x.get("source", [])]
            if x.get("article"):
                recs.append(PV.record(f"wiki:{x['article']}", "gap-finds.py source-gap", under="its own article"))
            recs.append(PV.record(PV.MEMORY, "gap-finds.py source-gap", under=f"named by {by}{also}"))
            out.setdefault(cid, {})[x["name"]] = recs
    return out


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    ap.add_argument("what", choices=["vet", "source-gap"])
    ap.add_argument("--out", required=True)
    ap.add_argument("--checked", type=pathlib.Path, default=CHECKED)
    a = ap.parse_args()
    found = vet(P.REPO / "design" / "vet") if a.what == "vet" else source_gap(json.loads(a.checked.read_text())["names"])
    res: Finds = {}
    skipped, closed = 0, []
    for cid, xs in sorted(found.items()):
        path = P.REPO / "bank"
        if not list(path.glob(f"*/{cid}.md")) or P.parse_bank(P.bank_path(cid))["status"] != "approved":
            closed.append(cid)
            continue
        refused = PT.rejected_keys(cid)
        res[cid] = {n: r for n, r in xs.items() if misses.norm(n) and misses.norm(n) not in refused}
        skipped += len(xs) - len(res[cid])
    print(f"{skipped} names left out: already rejected, or no key; {len(closed)} categories not approved: {', '.join(closed)}")
    SP.write_paste(P.REPO / "design" / "misses" / f"{a.out}.md", f"{a.what} finds", res)


if __name__ == "__main__":
    main()

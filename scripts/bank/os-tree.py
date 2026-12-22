#!/usr/bin/env python3
"""Every name in Eylenburg's OS family tree the game rejects, as a misses.py paste (GitHub #8).

    python3 -I scripts/bank/os-tree.py --out <name> [--csv FILE] [--rejudge]
    python3 -I scripts/bank/misses.py design/misses/<name>.md --no-drain     (then inbox-triage.py operating-system)

"Operating Systems: Timeline and Family Tree" by A. Eylenburg (CC BY-SA 4.0), about 1,470 systems and their later names,
updated monthly. A name's [vendor] goes in its evidence, not its spelling. `--rejudge` also puts back the names
design/inbox-rejected holds only because the card used to exclude distributions and releases (owner, 2026-12-21): their
lines leave that file once the paste is written; one that fails again is in the paste's triage report or back in that file.
"""
import argparse
import csv
import io
import json
import pathlib
import re
import sys
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

SP = P.load_module("sibling_pass", HERE / "sibling-pass.py")
CID = "operating-system"
LIST = pathlib.Path.home() / "nullion-corpora" / "refs" / "os-family-tree" / "names.txt"  # what the plan reads
PAGE = "https://eylenburg.github.io/os_familytree.htm"
CSV = ("https://raw.githubusercontent.com/eylenburg/os-family-tree/main/"
       "Eylenburg_Operating_System_Timeline_Family_Tree.csv")
OLD_CARD = re.compile(r"distribution|distro\b|not the family|release-specific|counted under Linux", re.I)


def clean(raw: str) -> tuple[str, str]:
    """(name, vendor): "UX (EWS-UX) [NEC]" keeps its parenthesis, since "UX" alone names nothing."""
    vendor = ", ".join(re.findall(r"\[(.*?)\]", raw))
    name = " ".join(re.sub(r"\[.*?\]", "", raw).split())
    bare = " ".join(re.sub(r"\(.*?\)", "", name).split())
    return (bare if len(bare) > 3 else name), vendor


def names(text: str) -> dict[str, list[dict]]:
    """{name: [record]} from the N(ode) rows: the name, then (new name, when, description) triples from column 8."""
    out: dict[str, list[dict]] = {}
    for r in csv.reader(io.StringIO(text)):
        if not r or r[0] != "N":
            continue
        for i in [1, *range(8, len(r), 3)]:
            if not r[i].strip():
                continue
            name, vendor = clean(r[i])
            first = clean(r[1])[0]
            under = "; ".join(x for x in [f"vendor {vendor}" if vendor else "", f"started {r[4]}" if i == 1 and r[4] else "",
                                          f"a later name of {first}" if i > 1 else ""] if x)
            out.setdefault(name, []).append(PV.record(PAGE, "os-tree.py", text=r[i].strip(), under=under or None))
    if len(out) < 1000:
        raise SystemExit(f"only {len(out)} names read: the tree's format changed")
    return out


def rejudge(path: pathlib.Path) -> tuple[dict[str, list[dict]], str]:
    """(the names to judge again, the file without their lines). The caller writes the file, after the paste."""
    out, keep = {}, []
    for line in path.read_text().splitlines():
        m = re.match(r"- (.+?)(?: \(suggested: [\w-]+\))? — (.*)$", line)
        if m and OLD_CARD.search(m[2]):
            name, *also = m[1].split(" | ")
            out[name] = [PV.record(PV.MEMORY, "os-tree.py --rejudge", under="rejected under the old card, which excluded "
                                   f"distributions and releases: {m[2]}" + (f" Also written {', '.join(also)}." if also else ""))]
        else:
            keep.append(line)
    return out, "\n".join(keep) + "\n"


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    ap.add_argument("--out", help="omit to refresh only the plan's name list")
    ap.add_argument("--csv", type=pathlib.Path)
    ap.add_argument("--rejudge", action="store_true")
    a = ap.parse_args()
    if a.csv:
        text = a.csv.read_text()
    else:
        with urllib.request.urlopen(CSV, timeout=60) as r:
            text = r.read().decode()
    res = names(text)
    print(f"{len(res)} names in the tree")
    LIST.parent.mkdir(parents=True, exist_ok=True)
    LIST.write_text("".join(n + "\n" for n in sorted(res)))
    LIST.with_suffix(".txt.source.json").write_text(json.dumps(
        {"url": CSV, "fetched": PV.today(), "license": "CC BY-SA 4.0, A. Eylenburg", "made_by": "scripts/bank/os-tree.py"}, indent=1) + "\n")
    if not a.out:
        if a.rejudge:
            ap.error("--rejudge needs --out")
        return
    rejected, rest = P.REPO / "design" / "inbox-rejected" / f"{CID}.md", None
    if a.rejudge:
        back, rest = rejudge(rejected)
        for n, recs in back.items():
            res.setdefault(n, []).extend(recs)
    SP.write_paste(P.REPO / "design" / "misses" / f"{a.out}.md", "Eylenburg's OS family tree", {CID: res})
    if rest is not None:  # last: a failed paste must not lose the lines
        rejected.write_text(rest)


if __name__ == "__main__":
    main()

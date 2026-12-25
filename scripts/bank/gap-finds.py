#!/usr/bin/env python3
"""Real answers that a read-only check named and nothing sent on (GitHub #3), as a misses.py paste.

    python3 -I scripts/bank/gap-finds.py vet --out <name>                 (vet.py's bank-gap verdicts, part B of #3)
    python3 -I scripts/bank/gap-finds.py source-gap --out <name> [--checked FILE]
    python3 -I scripts/bank/gap-finds.py lists --out <name> [--checked FILE] [--dry-run]
    python3 -I scripts/bank/misses.py design/misses/<name>.md             (then: judge, Inbox, inbox-triage)

vet: the guesses its judge called a bank gap, in every run under design/vet/. source-gap: the names of
scripts/research/source-gap-probe.py's check that the game rejected, except those its judge called non-members; each
carries the sources that named it. A name already rejected (design/inbox-rejected) is left out and counted, and only
approved categories are taken. Changes no bank file.
lists: every item of each list the source-gap check opened that is a list of the category: it names LIST_HITS of the
missing answers and holds LIST_KNOWN bank answers making up LIST_SHARE of it. The names the models gave are a sample
of a list (115 Windows functions named, 2,700 in Microsoft's); this takes the list.
"""
import argparse
import concurrent.futures as cf
import json
import pathlib
import re
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal as WL  # noqa: E402  # pyright: ignore[reportMissingImports]

SP = P.load_module("sibling_pass", HERE / "sibling-pass.py")
PT = P.load_module("probe_tail", HERE / "probe-tail.py")
CHECKED = P.REPO / "design" / "recall" / "source-gap" / "checked.json"
DA = P.load_module("discover_authorities", HERE / "discover-authorities.py")
SA = P.load_module("source_audit", HERE / "source-audit.py")
AF = P.load_module("authority_finds", HERE / "authority-finds.py")
LIST_HITS, LIST_KNOWN, LIST_SHARE = 2, 3, 0.05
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


def text_items(text: str) -> list[str]:
    """The names a README or data file lists: a bullet's or table row's first link or bold term, or a `name:` value."""
    out = []
    for line in text.splitlines():
        m = (re.match(r"""\s*(?:-\s+)?["']?(?:name|title)["']?\s*[:=]\s*["']?([^"',#]{2,60}?)["']?,?\s*$""", line)
             or re.match(r"\s*(?:[-*+]|\d+\.|\|)\s*(?:\*\*|`)?!?\[([^\]]{1,60})\]", line)
             or re.match(r"\s*(?:[-*+]|\|)\s*(?:\*\*|`)([^*`]{1,60})(?:\*\*|`)", line))
        if m and m[1].strip():
            out.append(m[1].strip())
    return list(dict.fromkeys(out))


def list_items(s: dict) -> list[str]:
    """Every item of one opened source, or [] for a kind with nothing to enumerate."""
    ref, path = s["ref"].strip(), s.get("path") or ""
    if s["kind"] == "wiki":
        title = (ref if ref.startswith("Category:") else f"Category:{ref}").replace("_", " ")
        return [SA.strip_name(n) for n in WL.members(title)[0]]
    if s["kind"] == "url":
        return DA.items(DA.fetch(ref))
    if s["kind"] == "github":
        repo, _, inner = ref.partition(":")
        where = f"repos/{repo}/contents/{path or inner}".rstrip("/")
        d = json.loads(subprocess.run(["gh", "api", where], capture_output=True, text=True, timeout=60, check=True).stdout)
        if isinstance(d, list):
            kinds = [[x["name"] for x in d if x["type"] == "dir"], [x["name"].rsplit(".", 1)[0] for x in d if x["type"] == "file"]]
            return max(kinds, key=len)
        raw = subprocess.run(["gh", "api", "-H", "Accept: application/vnd.github.raw", where], capture_output=True, text=True,
                             timeout=120, check=True).stdout
        return text_items(raw)
    return []  # local corpora: a plan's extract reads those


def lists(runs: list[dict], jobs: int = 8, share: float = LIST_SHARE) -> tuple[Finds, list[str]]:
    todo: dict[tuple[str, str, str, str], dict] = {}
    for r in runs:
        for g in r["gaps"]:
            for s in g["sources"]:
                if len(s["check"].get("hits") or []) >= LIST_HITS and s["kind"] != "local":
                    todo[r["cid"], s["kind"], s["ref"], s.get("path") or ""] = s
    out: Finds = {}
    notes = []

    def one(key: tuple[str, str, str, str]) -> tuple[list[str], str]:
        try:
            return list_items(todo[key]), ""
        except Exception as e:  # noqa: BLE001  # said in the notes, never dropped
            return [], f"could not be read: {type(e).__name__}: {str(e)[:80]}"
    with cf.ThreadPoolExecutor(jobs) as ex:
        for key, (its, err) in zip(todo, ex.map(one, todo), strict=True):
            cid, kind, ref, path = key
            known = misses.playable_keys(P.bank_path(cid).read_text())
            its = [AF.bare(x) for x in its if misses.norm(x) and len(x) <= 80]
            its = list(dict.fromkeys(its))
            have = sum(misses.norm(x) in known for x in its)
            take = have >= LIST_KNOWN and have >= share * len(its)
            notes.append(f"{'TAKEN' if take else 'left '} {cid} {ref} {path}: " + (err or f"{len(its)} items, {have} in the bank"))
            if take:
                url = {"wiki": f"wiki:{ref}", "url": ref, "github": f"https://github.com/{ref.split(':')[0]}/{path}"}[kind]
                for x in its:
                    if misses.norm(x) not in known:
                        out.setdefault(cid, {}).setdefault(x, []).append(PV.record(url, "gap-finds.py lists", text=x))
    return out, notes


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    ap.add_argument("what", choices=["vet", "source-gap", "lists"])
    ap.add_argument("--out", required=True)
    ap.add_argument("--checked", type=pathlib.Path, default=CHECKED)
    ap.add_argument("--dry-run", action="store_true", help="lists: only say which lists would be taken")
    ap.add_argument("--share", type=float, default=LIST_SHARE, help="lists: the least share of a list already in the bank "
                    "(0.25 for categories with full harvests: at 0.05 the 82 of 2026-12-24 got 49,506 names, mostly page links)")
    a = ap.parse_args()
    if a.what == "vet":
        found = vet(P.REPO / "design" / "vet")
    elif a.what == "source-gap":
        found = source_gap(json.loads(a.checked.read_text())["names"])
    else:
        found, notes = lists(json.loads(a.checked.read_text())["runs"], share=a.share)
        print("\n".join(sorted(notes)))
        if a.dry_run:
            print({c: len(v) for c, v in found.items()}, sum(map(len, found.values())))
            return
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

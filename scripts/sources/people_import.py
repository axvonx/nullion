#!/usr/bin/env python3
"""Put the judged Wikipedia people of one prompt (directories/people/<id>.tsv) into its bank file. No LLM.

  python3 -I scripts/sources/people_import.py <category id> [--dry-run]

The TSV has one row per article: title, verdict (accept; reject; listed: in the bank already
under another form of the name), why, sitelinks (how many Wikipedias have the
article), known ("else" when the person is famous for something outside the prompt), description. Change a verdict
there and rerun: only new people are added, and a person already in the bank keeps the line and tier they have.

Tier by sitelinks, with cuts per prompt (CUTS) set between the medians of the answers tiered before. Someone known for
something else is at most a Race condition: famous, but not as an answer here. Never Off-by-one: those are in already.
Common short forms are aliases (founders_import.FORMS), and the name without a middle initial, except where the short form is another person's name.
Accepted people get a link to their article and a search query; rejects go to design/inbox-rejected by hand or script, with their reason.
"""
import collections
import json
import pathlib
import re
import sys
import urllib.parse

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import bankedit as BE  # noqa: E402
from founders_import import FORMS  # noqa: E402

COLUMNS = ["title", "verdict", "why", "sitelinks", "known", "description"]
# what a web search needs beside the name (bank/search)
SEARCH = {"woman-in-computing": "computer scientist"}
# lowest sitelinks for: Null pointer exception, Memory leak, Race condition
CUTS = {
    # medians before, 2026-12-31: 40 Null pointer exception, 14 and 22 Memory leak and Race condition, 7 Heisenbug
    "woman-in-computing": (30, 20, 12),
}


def rows(cid: str) -> list[dict]:
    head, *lines = (HERE / "directories" / "people" / f"{cid}.tsv").read_text().splitlines()
    if head.split("\t") != COLUMNS:
        raise SystemExit(f"{cid}.tsv: expected the columns {COLUMNS}")
    out = [dict(zip(COLUMNS, x.split("\t"), strict=True)) for x in lines]
    bad = [r["title"] for r in out if r["verdict"] not in ("accept", "reject", "listed") or not r["why"] or r["known"] not in ("", "else")]
    if bad:
        raise SystemExit(f"{cid}.tsv: a row needs a verdict and a reason: {bad[:10]}")
    return out


def bare(title: str) -> str:
    return re.sub(r" \([^()]*\)$", "", title)


def tier(sitelinks: int, known_else: bool, cuts: tuple[int, int, int]) -> str:
    npe, leak, race = cuts
    if sitelinks >= race and known_else:
        return "Race condition"
    return ("Null pointer exception" if sitelinks >= npe else "Memory leak" if sitelinks >= leak
            else "Race condition" if sitelinks >= race else "Heisenbug")


def plan(people: list[dict], taken: set[str]) -> dict[str, dict]:
    """game key -> {name, title, aliases, row} for everyone new. Of two namesakes, the better known has the name."""
    new: dict[str, dict] = {}
    for r in sorted(people, key=lambda r: -int(r["sitelinks"])):
        k = BE.game_key(bare(r["title"]))
        if r["verdict"] == "accept" and k not in taken and k not in new:
            new[k] = {"name": bare(r["title"]), "row": r, "aliases": []}
    everyone = {BE.game_key(bare(r["title"])) for r in people}
    short = {}
    for k, p in new.items():
        first, *rest = p["name"].split()
        plain = [w for w in rest if not re.fullmatch(r"\w\.", w)]  # "Margaret H. Wright" is also Margaret Wright
        short[k] = [" ".join([first, *plain])] if plain != rest else []
        short[k] += [" ".join([f.title(), *plain]) for f in sorted(FORMS.get(first.lower(), ()))]
    owners = collections.Counter(a for fs in short.values() for a in {BE.game_key(f) for f in fs})
    for k, p in new.items():
        p["aliases"] = [f for f in short[k] if (a := BE.game_key(f)) not in taken and a not in everyone and owners[a] == 1]
    return new


def main(cid: str, dry: bool) -> None:
    people = rows(cid)
    bank = BE.Bank(BE.bank_file(cid))
    taken = {BE.game_key(n) for lst in bank.sections.values() for e in lst for n in e.names}
    new = plan(people, taken)
    count = collections.Counter()
    for p in sorted(new.values(), key=lambda p: p["name"].casefold()):
        heading = tier(int(p["row"]["sitelinks"]), p["row"]["known"] == "else", CUTS[cid])
        count[heading] += 1
        bank.sections.setdefault(heading, []).append(BE.Entry([p["name"], *p["aliases"]], auto=True))
    print(f"{cid}: {len(people)} rows, {sum(r['verdict'] == 'accept' for r in people)} accepted, {len(new)} new {dict(count)}")
    if dry or not new:
        return
    BE.write_bank(bank)
    f = REPO / "bank" / "search" / f"{cid}.json"
    raw = f.read_text()
    BE._dump(f, {**json.loads(raw), **{p["name"]: f"{p['name']} {SEARCH[cid]}" for p in new.values()}}, raw)
    f = REPO / "bank" / "links" / f"{cid}.json"
    raw = f.read_text()
    d = json.loads(raw)
    d["answers"].update({p["name"]: "https://en.wikipedia.org/wiki/" + urllib.parse.quote(p["row"]["title"].replace(" ", "_"), safe="(),'!:")
                         for p in new.values()})
    BE._dump(f, d, raw)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--dry-run"]
    if len(args) != 1:
        raise SystemExit(__doc__)
    main(args[0], "--dry-run" in sys.argv)

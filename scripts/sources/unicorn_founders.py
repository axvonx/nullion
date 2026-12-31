#!/usr/bin/env python3
"""Founders of startups valued over $1 billion, from Wikipedia's "List of unicorn startup companies". Stdlib only.

  python3 -I scripts/sources/unicorn_founders.py      writes directories/unicorn-founders.tsv (yc_founders.FIELDS)

The list's own "Founder(s)" column (current and former unicorns) names co-founders who have no article of their own, so
no Wikipedia category could bring them (2026-12-30). NOT_TECH: companies on the list that are not technology companies
and did not sell themselves as one (Sonnet read all 327, 2026-12-30): move one out of it to let its founders in. A
company new to the list is taken as tech until someone says otherwise, and is printed. Rows too short to have a founder cell
are printed too.
"""
import json
import pathlib
import re
import sys
import urllib.parse

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import yc_founders as YC  # noqa: E402

OUT = HERE / "directories" / "unicorn-founders.tsv"
PAGE = "List of unicorn startup companies"
API = "https://en.wikipedia.org/w/api.php?"
NOT_TECH = {
    "Chobani": "Food brand, yogurt maker",
    "Devoted Health": "Health insurer, not a technology company",
    "Quince": "Direct-to-consumer apparel and goods retailer",
    "Gymshark": "Sportswear clothing brand",
    "Just Salad": "Salad restaurant chain",
    "Kendra Scott LLC": "Jewellery brand",
    "Shein": "Fast-fashion clothing retailer",
    "J&T Express": "Traditional logistics courier, not a tech company",
    "Luckin Coffee": "Coffee chain, a food and drink brand",
    "ReNew Power": "Renewable power generator, not tech",
    "BigBasket": "Online grocery retailer",
    "Nykaa": "Beauty and fashion retailer",
}
NAME = re.compile(r"[^\W\d_][\w.'’-]*( [^\W\d_][\w.'’-]*){1,4}")


def parse(t: str) -> tuple[list[tuple[str, str, str]], list[str], int]:
    """(company, industry, founder) per founder; companies whose row has no founder cell; rows read."""
    t = re.sub(r"<!--.*?-->", "", t, flags=re.S)
    t = re.sub(r"<ref[^>]*/>", "", t)
    t = re.sub(r"<ref.*?</ref>", "", t, flags=re.S)
    out, bad, rows = [], [], 0
    for tb in re.findall(r"\{\|.*?\n\|\}", t, flags=re.S):
        if "Founder" not in tb:
            continue
        heads = [h.strip() for l in re.findall(r"^!(.*)$", tb, flags=re.M) for h in l.split("!!")]
        idx = next(i for i, h in enumerate(heads) if "Founder" in h)
        ind = next((i for i, h in enumerate(heads) if "Industr" in h), None)
        for r in re.split(r"\n\|-[^\n]*", tb.removesuffix("\n|}"))[1:]:
            r = re.sub(r"\{\{[^{}]*\}\}", lambda m: m[0].replace("|", "¦"), r)
            r = re.sub(r"\[\[([^\]|]*)\|([^\]]*)\]\]", r"\2", r)
            r = re.sub(r"\[\[([^\]]*)\]\]", r"\1", r)
            cells = [c.strip() for c in re.split(r"\n\||\|\|", r)[1:]]
            if len(cells) < 3:
                continue
            rows += 1
            company = re.sub(r"\{\{.*?\}\}|''+", "", cells[0]).strip()
            if len(cells) <= idx:
                bad.append(company)
                continue
            f = re.sub(r"<br ?/?>|\n\*?|;| and | & ", ",", cells[idx])
            f = re.sub(r"\{\{(?:ubl|plainlist|unbulleted list|hlist)¦?", "", f, flags=re.I).replace("¦", ",").replace("}}", "")
            for n in f.split(","):
                n = re.sub(r"\([^)]*\)|\*|''+", "", n).strip(" |")
                if n:
                    out.append((company, cells[ind] if ind is not None else "", n))
    return out, bad, rows


def main() -> int:
    d = json.loads(YC.get(API + urllib.parse.urlencode(
        {"action": "parse", "page": PAGE, "prop": "wikitext", "format": "json", "formatversion": 2})))
    found, bad, rows = parse(d["parse"]["wikitext"])
    if rows < 700 or len(found) < 600:
        raise SystemExit(f"{PAGE}: {rows} rows and {len(found)} founders (859 and 717 on 2026-12-30): the page's shape changed")
    before = {r["company"] for r in YC.read(OUT)} if OUT.exists() else set()
    odd = [x for x in found if not NAME.fullmatch(x[2]) and '"' not in x[2]]
    keep = [x for x in found if x not in odd and x[0] not in NOT_TECH]
    lines = sorted({"\t".join([re.sub(r"\W+", "-", c.lower()).strip("-"), c, "", "", "1", n, "Founder"]) for c, _, n in keep})
    OUT.write_text("\n".join(["\t".join(YC.FIELDS), *lines]) + "\n")
    print(f"{rows} rows, {len(lines)} founders kept; no founder cell: {bad}; not a full name: {[x[2] for x in odd]}")
    if before:
        print("companies new since the last run (read them for NOT_TECH):", sorted({x[0] for x in keep} - before))
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Conference venues from the local dblp dump, as a registry file a plan's "extract" source can read.

    python3 -I scripts/derive-dblp-venues.py      (~/nullion-corpora/dblp/dblp.xml.gz -> refs/dblp-venues.tsv)

One line per venue: booktitle<TAB>papers<TAB>years, for every booktitle of conference papers (<inproceedings>) with at
least MIN_PAPERS papers over at least MIN_YEARS distinct years, most papers first. Why (2026-12-02): tech-conference's
head-recall misses were academic venues (USENIX Security, NDSS, SIGMOD, VLDB) that no Wikipedia category lists.
"""
import collections
import gzip
import json
import pathlib
import re
import time

CORPORA = pathlib.Path("~/nullion-corpora").expanduser()
SRC = CORPORA / "dblp" / "dblp.xml.gz"
OUT = CORPORA / "refs" / "dblp-venues.tsv"
MIN_PAPERS, MIN_YEARS = 150, 5
START = re.compile(r"^<(inproceedings|article|proceedings|book|incollection|phdthesis|mastersthesis|www)[ >]")
TAG = re.compile(r"<[^>]+>")


def main() -> None:
    if not SRC.exists():
        raise SystemExit(f"missing {SRC} (python3 -I scripts/fetch-corpora.py dblp)")
    papers: collections.Counter[str] = collections.Counter()
    years: dict[str, set[str]] = collections.defaultdict(set)
    kind, book, year, n, t0 = "", "", "", 0, time.time()
    with gzip.open(SRC, "rt", encoding="utf-8", errors="strict") as f:
        for line in f:
            m = START.match(line)
            if m:
                if kind == "inproceedings" and book:
                    papers[book] += 1
                    if year:
                        years[book].add(year)
                kind, book, year = m.group(1), "", ""
                n += 1
                if n % 2_000_000 == 0:
                    print(f"dblp: {n:,} records ({time.time() - t0:.0f}s)", flush=True)
                continue
            if kind != "inproceedings":
                continue
            if line.startswith("<booktitle>"):
                book = TAG.sub("", line).strip()
            elif line.startswith("<year>"):
                year = TAG.sub("", line).strip()
    if kind == "inproceedings" and book:
        papers[book] += 1
    if n < 1_000_000:
        raise RuntimeError(f"only {n} dblp records parsed; the dump format probably changed")
    keep = [(b, c, len(years[b])) for b, c in papers.most_common() if c >= MIN_PAPERS and len(years[b]) >= MIN_YEARS]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("".join(f"{b}\t{c}\t{y}\n" for b, c, y in keep))
    OUT.with_name(OUT.name + ".source.json").write_text(json.dumps(
        {"from": str(SRC.relative_to(CORPORA)), "by": "scripts/derive-dblp-venues.py",
         "rule": f">= {MIN_PAPERS} papers over >= {MIN_YEARS} years"}, indent=1) + "\n")
    print(f"{OUT}: {len(keep)} venues of {len(papers)} booktitles ({time.time() - t0:.0f}s)")


if __name__ == "__main__":
    main()

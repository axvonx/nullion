"""Experiment: Wikipedia short descriptions (page_props wikibase-shortdesc) for the universe's articles.
Reads ~/nullion-corpora/wikipedia/enwiki-latest-page_props.sql.gz; writes design/coverage/shortdesc.tsv."""
import gzip
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import wikilocal  # noqa: E402

DUMP = pathlib.Path("~/nullion-corpora/wikipedia/enwiki-latest-page_props.sql.gz").expanduser()
ROW = re.compile(r"\((\d+),'wikibase-shortdesc','((?:[^'\\]|\\.)*)',")
titles = {l.split("\t")[0] for l in (ROOT / "design/coverage/universe.tsv").read_text().splitlines() if int(l.split("\t")[1]) <= 4}
ids = {}
for t in titles:
    r = wikilocal.db().execute("SELECT id FROM page WHERE ns = 0 AND title = ?", (t.replace(" ", "_"),)).fetchone()
    if r:
        ids[r[0]] = t
assert len(ids) > 0.99 * len(titles), (len(ids), len(titles))
out = {}
with gzip.open(DUMP, "rt", encoding="utf-8", errors="replace") as f:
    for line in f:
        for m in ROW.finditer(line):
            pid = int(m.group(1))
            if pid in ids:
                out[ids[pid]] = m.group(2).replace("\\'", "'").replace('\\"', '"')
(ROOT / "design/coverage/shortdesc.tsv").write_text("".join(f"{t}\t{d}\n" for t, d in sorted(out.items())))
print(f"{len(out)} of {len(titles)} universe articles have a short description")
print("Memristor:", out.get("Memristor"))

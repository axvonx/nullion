#!/usr/bin/env python3
"""Index English Wikipedia's category graph from the SQL dumps into SQLite, so category listings, member counts,
category search and title lookups are local (the API throttles this machine to ~1 request per 10 s). Stdlib only.

Usage: python3 -I scripts/wiki-index.py [--force]

Reads ~/nullion-corpora/wikipedia/enwiki-latest-{page,categorylinks,linktarget,category,redirect}.sql.gz
(python3 -I scripts/fetch-corpora.py wikipedia) and writes ~/nullion-corpora/wikipedia/enwiki-categories.sqlite:
  page(id, ns, title, redirect)        articles (ns 0) and categories (ns 14) only; titles with underscores
  cl(cat, page, type)                  page `page` is in category `cat` (a linktarget id); type page|subcat
  lt(id, title)                        category linktarget ids -> category titles (ns 14 only)
  category(title, pages, subcats)      member counts (pages = articles, i.e. cat_pages minus subcats and files)
  redirect(src, title)                 article redirects (ns 0 -> ns 0)
  cat_fts                              FTS5 over category titles, for category search
Each table's column order is read from the dump's own CREATE TABLE, so a schema change fails loudly instead of
misreading columns. Built into a .part file and renamed at the end.
"""
import gzip
import pathlib
import re
import sqlite3
import sys
import time

CORPORA = pathlib.Path("~/nullion-corpora").expanduser()
D = CORPORA / "wikipedia"
OUT = D / "enwiki-categories.sqlite"

TUPLE = re.compile(rb"\(((?:'(?:[^'\\]|\\.)*'|[^'()])*)\)")
FIELD = re.compile(rb"'(?:[^'\\]|\\.)*'|[^,]+")
ESC = {b"0": b"\0", b"n": b"\n", b"r": b"\r", b"t": b"\t", b"Z": b"\x1a", b"b": b"\b"}
ESC_RX = re.compile(rb"\\(.)", re.S)


def unq(v: bytes) -> str:
    if v[:1] == b"'":
        return ESC_RX.sub(lambda m: ESC.get(m.group(1), m.group(1)), v[1:-1]).decode("utf-8", "replace")
    return v.decode()


def rows(table: str, want: list[str]):
    """Yield tuples of the wanted columns (raw bytes) from enwiki-latest-<table>.sql.gz."""
    path = D / f"enwiki-latest-{table}.sql.gz"
    if not path.exists():
        raise SystemExit(f"missing {path}: python3 -I scripts/fetch-corpora.py wikipedia")
    cols: list[str] = []
    idx: list[int] = []
    with gzip.open(path, "rb") as f:
        in_create = False
        for line in f:
            if line.startswith(b"CREATE TABLE"):
                in_create = True
                continue
            if in_create:
                m = re.match(rb"\s+`(\w+)`", line)
                if m:
                    cols.append(m.group(1).decode())
                elif line.startswith(b")"):
                    in_create = False
                    missing = [c for c in want if c not in cols]
                    if missing:
                        raise SystemExit(f"{path.name}: no columns {missing} (has {cols}): the dump schema changed")
                    idx = [cols.index(c) for c in want]
                continue
            # Rows come either on the INSERT line ("INSERT INTO `t` VALUES (..),(..);") or, in newer dumps, one per
            # line after a bare "INSERT INTO `t` VALUES".
            if line.startswith(b"INSERT INTO"):
                body = line[line.index(b"VALUES") + 6:]
            elif line.startswith(b"("):
                body = line
            else:
                continue
            if not idx:
                raise SystemExit(f"{path.name}: rows before CREATE TABLE")
            for t in TUPLE.finditer(body):
                fs = FIELD.findall(t.group(1))
                if len(fs) != len(cols):
                    raise SystemExit(f"{path.name}: a row has {len(fs)} fields, the table {len(cols)}: {t.group(0)[:200]!r}")
                yield tuple(fs[i] for i in idx)


S = rb"'((?:[^'\\]|\\.)*)'"
# One row per line (the 2026 dumps): a regex over the few columns we keep is ~5x faster than splitting every field.
# Each is used only when the dump's CREATE TABLE has exactly these columns at these positions.
FAST = {
    "page": (["page_id", "page_namespace", "page_title", "page_is_redirect"], "prefix",
             re.compile(rb"^\((\d+),(-?\d+)," + S + rb",([01]),")),
    "linktarget": (["lt_id", "lt_namespace", "lt_title"], "all", re.compile(rb"^\((\d+),(-?\d+)," + S + rb"\)")),
    "redirect": (["rd_from", "rd_namespace", "rd_title"], "prefix", re.compile(rb"^\((\d+),(-?\d+)," + S + rb",")),
    # cl_from first; cl_type, cl_collation_id, cl_target_id last (the sortkeys between them hold anything).
    "categorylinks": (["cl_from", "cl_type", "cl_collation_id", "cl_target_id"], "first+last3",
                      re.compile(rb"^\((\d+),.*,'(page|subcat|file)',(\d+),(\d+)\)[,;]?\s*$", re.S)),
}


def fast_rows(table: str):
    """Rows of FAST[table]'s columns (raw bytes, strings unquoted later), one regex per line; loud on any line that
    does not match, or on a CREATE TABLE that differs from what the regex assumes."""
    want, mode, rx = FAST[table]
    path = D / f"enwiki-latest-{table}.sql.gz"
    if not path.exists():
        raise SystemExit(f"missing {path}: python3 -I scripts/fetch-corpora.py wikipedia")
    cols: list[str] = []
    with gzip.open(path, "rb") as f:
        in_create, checked = False, False
        for line in f:
            if line.startswith(b"CREATE TABLE"):
                in_create = True
                continue
            if in_create:
                m = re.match(rb"\s+`(\w+)`", line)
                if m:
                    cols.append(m.group(1).decode())
                elif line.startswith(b")"):
                    in_create = False
                    ok = {"prefix": cols[:len(want)] == want, "all": cols == want,
                          "first+last3": cols[:1] == want[:1] and cols[-3:] == want[1:]}[mode]
                    if not ok:
                        raise SystemExit(f"{path.name}: columns {cols} are not the {mode} {want} the fast reader assumes")
                    checked = True
                continue
            if not line.startswith(b"("):
                continue
            if not checked:
                raise SystemExit(f"{path.name}: rows before CREATE TABLE")
            m = rx.match(line)
            if not m:
                raise SystemExit(f"{path.name}: a row the fast reader cannot parse: {line[:200]!r}")
            g = m.groups()
            yield (g[0], g[1], g[3]) if table == "categorylinks" else g


def build(force: bool) -> None:
    if OUT.exists() and not force:
        print(f"have {OUT} (--force to rebuild)")
        return
    tmp = OUT.with_name(OUT.name + ".part")
    tmp.unlink(missing_ok=True)
    db = sqlite3.connect(tmp)
    db.executescript("""
        PRAGMA journal_mode=OFF; PRAGMA synchronous=OFF; PRAGMA cache_size=-2000000;
        CREATE TABLE page(id INTEGER PRIMARY KEY, ns INTEGER, title TEXT, redirect INTEGER);
        CREATE TABLE lt(id INTEGER PRIMARY KEY, title TEXT);
        CREATE TABLE cl(cat INTEGER, page INTEGER, type TEXT);
        CREATE TABLE category(title TEXT PRIMARY KEY, pages INTEGER, subcats INTEGER) WITHOUT ROWID;
        CREATE TABLE redirect(src INTEGER PRIMARY KEY, title TEXT);
    """)

    def load(name: str, sql: str, gen, every: int = 2_000_000) -> int:
        t0, n, batch = time.time(), 0, []
        for r in gen:
            batch.append(r)
            if len(batch) >= 100_000:
                db.executemany(sql, batch)
                n += len(batch)
                batch = []
                if n % every < 100_000:
                    print(f"  {name}: {n:,} rows ({time.time() - t0:.0f}s)", flush=True)
        db.executemany(sql, batch)
        n += len(batch)
        db.commit()
        print(f"  {name}: {n:,} rows done ({time.time() - t0:.0f}s)", flush=True)
        return n

    load("category", "INSERT OR REPLACE INTO category VALUES (?,?,?)",
         ((unq(t), int(p) - int(s) - int(f), int(s)) for t, p, s, f in
          rows("category", ["cat_title", "cat_pages", "cat_subcats", "cat_files"])))
    load("linktarget", "INSERT INTO lt VALUES (?,?)",
         ((int(i), unq(b"'" + t + b"'")) for i, ns, t in fast_rows("linktarget") if ns == b"14"))
    load("page", "INSERT INTO page VALUES (?,?,?,?)",
         ((int(i), int(ns), unq(b"'" + t + b"'"), int(r)) for i, ns, t, r in fast_rows("page") if ns in (b"0", b"14")))
    load("redirect", "INSERT INTO redirect VALUES (?,?)",
         ((int(s), unq(b"'" + t + b"'")) for s, ns, t in fast_rows("redirect") if ns == b"0"))
    load("categorylinks", "INSERT INTO cl VALUES (?,?,?)",
         ((int(c), int(p), ty.decode()) for p, ty, c in fast_rows("categorylinks") if ty in (b"page", b"subcat")),
         every=20_000_000)
    print("  indexing...", flush=True)
    t0 = time.time()
    db.executescript("""
        CREATE INDEX cl_cat ON cl(cat, type);
        CREATE INDEX cl_page ON cl(page);
        CREATE INDEX lt_title ON lt(title);
        CREATE INDEX page_title ON page(ns, title);
        CREATE VIRTUAL TABLE cat_fts USING fts5(title, pages UNINDEXED, tokenize='porter unicode61');
        INSERT INTO cat_fts(title, pages) SELECT replace(title, '_', ' '), pages FROM category WHERE pages >= 1;
    """)
    db.commit()
    print(f"  indexed ({time.time() - t0:.0f}s)", flush=True)
    n_lt = db.execute("SELECT count(*) FROM lt").fetchone()[0]
    n_cl = db.execute("SELECT count(*) FROM cl").fetchone()[0]
    if n_lt < 1_000_000 or n_cl < 50_000_000:
        raise SystemExit(f"only {n_lt:,} category targets and {n_cl:,} links: a truncated dump?")
    db.close()
    tmp.replace(OUT)
    print(f"wrote {OUT} ({OUT.stat().st_size / 1e9:.1f} GB)")


if __name__ == "__main__":
    build("--force" in sys.argv)

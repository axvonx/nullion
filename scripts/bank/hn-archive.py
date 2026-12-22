#!/usr/bin/env python3
"""A local copy of every Hacker News story and comment, so recency counts need no search service. Stdlib only.

Usage: python3 -I scripts/bank/hn-archive.py fetch [--chunk N] | index | compare

Why (owner, 2026-12-05): recency.py asks Hacker News's search service one count per phrase per window, 9,000 an
hour: the whole bank was 125,000 requests, and the scorer refuses a measurement over 180 days old, so that bill
comes due twice a year and again at every change to how phrases are searched. A local copy answers any phrase.

Source: ClickHouse's public playground (play.clickhouse.com, user `play`, read-only, no key), table
`hackernews_history`: a live mirror of the official Hacker News API, one row per item id (ReplacingMergeTree, so
FINAL gives each item's latest version). The Hugging Face copy (open-index/hacker-news) is a monthly export of this
same table and stopped on 2026-08-23. The playground allows 1,000,000 rows, 1 GB and 60 seconds per request.

fetch  writes ~/nullion-corpora/hn/items-<first id, 8 digits>.jsonl.gz: CHUNK consecutive ids a file, one JSON object
       a line (id, type, by, time as a Unix timestamp, parent, title, url, text, deleted, dead), ascending by id, gzip
       exactly
       as the server sent it. One request at a time. Ids are the table's primary key, so a range of ids reads only its
       own rows (a month of posts would scan the table). Every file is checked before it is kept: each line parses,
       ids ascend inside the range, and the lines number what the server itself counts in that range.
       A file whose range was complete when fetched is never fetched again (a later edit or deletion of an old post
       is not followed); the last, partial file is fetched again on every run, so a rerun brings the copy up to date.
index  builds the full-text index (SQLite FTS5) over the posts since SINCE, on the Development volume (INDEX: it is
       rebuilt from the files in a quarter of an hour or so, so it is not worth a backup; without the volume this stops).
       Dead and deleted posts are left out (the mirror has no text for them). Title, link, text and author are separate
       columns: a phrase never runs from one into the next.
compare  asks the index every count recency.py has cached from the search service (hn-counts.json) for a phrase it
       still asks (measure/<id>/evidence-queries.json), and says how far the two agree. Writes nothing.

Matching (`mentions`): the search service takes a quoted phrase as whole words in order, and a context word as the
start of some OTHER word of the same post, a plural taken as its singular ("foot" + termin 129, + terminal 105,
+ terminals 103; "multiply" + blog 56, + blogs 55; but "mars" + aes 9 and + ae 83: "aes" is no plural). The phrase's
own words do not count as the context: "nimble" + nim is 56, + nimble 38 (the posts that say it twice), where
every post saying "nimble" would be 637. An index of words cannot ask for "another word", so when the context starts
one of the phrase's words it is matched as a whole word only (an undercount; a context query never confirms a rise
alone). Words are runs of letters, digits,
+ and #; case and accents are ignored, and so are compatibility forms ("i²c" is "i2c"). What the service does with
the rest was learnt by asking it (2026-12-05, counts since 2024-12):
  - a hyphen is a break like a space: "arc-agi" and "arc agi" 1,059 each. So is an underscore to the service
    ("async_io" and "async io" 169 each), and there this copy departs from it on purpose (owner, 2026-12-05): the
    crate async_io is not the words "async io", so an underscore between letters or digits is kept like a dot;
  - a dot before a letter or digit is part of the name and must be there: "google.com" 14,886 and "google com" 4,
    "vm.swappiness" 21 and "vm swappiness" 0, ".sucks" 428 and "sucks" 16,765; and it finds the name inside a longer
    one ("google.com" in "docs.google.com"). So such a dot is indexed as a word of its own (DOT) between its
    neighbours, and a phrase with a dot asks for it there;
  - an apostrophe inside a word joins it ("cap'n proto" is "capn proto", "don't flex" is not "t flex"), and a
    possessive is also the word without it: "amdahl's law" and "amdahls law" 279 each, "amdahl law" 266. A post with a
    possessive is therefore indexed a second time with the possessives dropped (the `poss` column).
"""
import argparse
import datetime
import gzip
import html
import json
import os
import pathlib
import re
import sqlite3
import statistics
import sys
import time
import unicodedata
import urllib.error
import urllib.request

OUT = pathlib.Path("~/nullion-corpora/hn").expanduser()
URL = "https://play.clickhouse.com/?user=play&enable_http_compression=1"
TABLE = "hackernews_history"
CHUNK = 250_000   # ids a file: well under the playground's 1,000,000 rows and 60 seconds
PAUSE = 1.0       # seconds between requests
TRIES, RETRY_WAIT = 4, 60
# NULLION_HN_INDEX names a copy elsewhere, for when the volume is unplugged (owner, 2026-12-22: ~/nullion-hn/).
INDEX = pathlib.Path(os.environ.get("NULLION_HN_INDEX") or "/Volumes/Development/nullion-hn/hn-index.sqlite")
SINCE = "2022-10-01"  # two months before recency.py's earliest window (T_PREV): a late comment's story is still there
HN_CACHE = pathlib.Path("~/nullion-corpora/derived/hn-counts.json").expanduser()
WINDOWS = {"prev": ("2022-12-01", "2024-12-01"), "now": ("2024-12-01", "2026-12-01"),  # recency.py's HN_WINDOWS
           "y1": ("2024-12-01", "2025-12-01"), "y2": ("2025-12-01", "2026-12-01")}
TOKENIZE = "unicode61 remove_diacritics 2 tokenchars '+#'"
DOT = " xxdotxx "  # the word a name's dot is indexed as (see Matching)
UNDERSCORE = " xxunderxx "  # and the word an underscore inside a name is indexed as
BREAK = " xxbreakxx "  # between title and text in `poss`: no phrase runs across it
POSSESSIVE = re.compile(r"(?<=\w)['’]s\b")


def ask(sql: str, timeout: int = 180) -> bytes:
    """One query's body, still gzip. A failure that can pass (network, the server busy) is tried again; a query the
    server rejects raises with what it said."""
    last = ""
    for turn in range(TRIES):
        if turn:
            print(f"    {last}; again in {RETRY_WAIT}s", flush=True)
            time.sleep(RETRY_WAIT)
        req = urllib.request.Request(URL, data=sql.encode(), headers={"User-Agent": "corpus-count/0.1", "Accept-Encoding": "gzip"})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                raw = r.read()
            if raw[:2] != b"\x1f\x8b":
                raw = gzip.compress(raw)
            return raw
        except urllib.error.HTTPError as e:
            body = e.read()
            text = (gzip.decompress(body) if body[:2] == b"\x1f\x8b" else body).decode(errors="replace")[:400]
            if e.code < 500 and e.code != 429:
                raise RuntimeError(f"ClickHouse playground refused the query (HTTP {e.code}): {text}") from e
            last = f"HTTP {e.code}: {text[:120]}"
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            last = f"{type(e).__name__}: {e}"
    raise RuntimeError(f"ClickHouse playground: {TRIES} tries failed, last: {last}")


def number(sql: str) -> int:
    return int(gzip.decompress(ask(sql)).decode().strip())


def checked(raw: bytes, lo: int, hi: int, want: int) -> None:
    """Raise unless the body is `want` JSON lines with ascending ids in [lo, hi). The server reports an error that
    strikes mid-answer inside the body, so a short or broken body is the only sign of it."""
    last, n = lo - 1, 0
    for line in gzip.decompress(raw).splitlines():
        try:
            item = json.loads(line)
        except json.JSONDecodeError as e:
            raise RuntimeError(f"ids {lo}-{hi}: line {n + 1} is not JSON ({line[:200]!r})") from e
        if not last < item["id"] < hi:
            raise RuntimeError(f"ids {lo}-{hi}: id {item['id']} after {last} is out of order or out of range")
        last, n = item["id"], n + 1
    if n != want:
        raise RuntimeError(f"ids {lo}-{hi}: {n} lines, the server counts {want}")


def fetch(chunk: int) -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    top = number(f"SELECT max(id) FROM {TABLE}")
    starts = list(range(0, top + 1, chunk))
    have = {p.name for p in OUT.glob("items-*.jsonl.gz")}
    odd = sorted(n for n in have if int(n[6:14]) % chunk)
    if odd:
        raise SystemExit(f"{OUT} holds files of another chunk size ({odd[:3]}): fetch with that --chunk, or move them away")
    todo = [lo for lo in starts if f"items-{lo:08d}.jsonl.gz" not in have or lo + chunk > top]  # the partial last file again
    print(f"newest id {top:,}; {len(starts)} files of {chunk:,} ids, {len(todo)} to fetch into {OUT}", flush=True)
    for i, lo in enumerate(todo):
        hi = min(lo + chunk, top + 1)  # never past the newest id seen: posts arriving meanwhile wait for the next run
        want = number(f"SELECT uniqExact(id) FROM {TABLE} WHERE id >= {lo} AND id < {hi}")
        raw = ask("SELECT id, toString(type) AS type, by, toUnixTimestamp(time) AS time, parent, title, url, text, deleted, dead "
                  f"FROM {TABLE} FINAL WHERE id >= {lo} AND id < {hi} ORDER BY id FORMAT JSONEachRow")
        checked(raw, lo, hi, want)
        path = OUT / f"items-{lo:08d}.jsonl.gz"
        tmp = path.with_suffix(".part")
        tmp.write_bytes(raw)
        tmp.replace(path)
        print(f"  {i + 1}/{len(todo)} ids {lo:,}-{hi - 1:,}: {want:,} items, {len(raw) / 1e6:.0f} MB", flush=True)
        time.sleep(PAUSE)
    return 0


def ts(day: str) -> int:
    return int(datetime.datetime.fromisoformat(day).replace(tzinfo=datetime.timezone.utc).timestamp())


def plain(text: str) -> str:
    """A post's HTML as the words a reader sees, plus the addresses its links point to."""
    text = re.sub(r'<a\s[^>]*href="([^"]*)"[^>]*>', r" \1 ", text)
    return html.unescape(re.sub(r"<[^>]+>", " ", text))


def words(text: str) -> str:
    """Text as it is indexed and asked for: compatibility forms folded, an apostrophe inside a word dropped, and a
    dot that a letter or digit follows, or underscores between two of them, made a word of its own. The tokenizer
    breaks at everything else."""
    text = re.sub(r"(?<=\w)['’](?=\w)", "", unicodedata.normalize("NFKC", text))
    text = re.sub(r"(?<=[^\W_])_+(?=[^\W_])", UNDERSCORE, text)
    return re.sub(r"\.(?=[^\W_])", DOT, text)


def without_possessives(title: str, text: str) -> str:
    """Title and text with every possessive dropped ("Amdahl's law" as "Amdahl law"), or "" when they have none."""
    both = unicodedata.normalize("NFKC", title + BREAK + text)
    return words(POSSESSIVE.sub("", both)) if POSSESSIVE.search(both) else ""


def schema(db: sqlite3.Connection) -> None:
    db.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, time INTEGER NOT NULL, by TEXT NOT NULL, parent INTEGER NOT NULL)")
    db.execute(f"CREATE VIRTUAL TABLE posts USING fts5(title, url, text, by, poss, content='', columnsize=0, tokenize=\"{TOKENIZE}\")")


def add(db: sqlite3.Connection, items: list[dict]) -> int:
    """Index the live posts among these; returns how many."""
    live = [it for it in items if not it["deleted"] and not it["dead"]]
    db.executemany("INSERT INTO items VALUES (?, ?, ?, ?)", [(it["id"], it["time"], it["by"], it["parent"]) for it in live])
    rows = []
    for it in live:
        text = plain(it["text"])
        rows.append((it["id"], words(it["title"]), words(it["url"]), words(text), words(it["by"]), without_possessives(it["title"], text)))
    db.executemany("INSERT INTO posts (rowid, title, url, text, by, poss) VALUES (?, ?, ?, ?, ?, ?)", rows)
    return len(live)


def match(q: tuple[str, str | None]) -> str:
    """recency.py's query (an exact phrase, and perhaps a context word) as an FTS5 expression."""
    quote = lambda s: '"' + words(s).replace('"', '""') + '"'  # noqa: E731
    if not q[1]:
        return quote(q[0])
    c = q[1]
    stem = c[:-1] if len(c) >= 5 and c.endswith("s") and not c.endswith(("ss", "us", "is")) else c  # blogs -> blog
    if any(w.startswith(stem) for w in re.findall(r"[^\W_]+", q[0])):
        return f"{quote(q[0])} AND ({quote(stem)} OR {quote(stem + 's')})"
    return f"{quote(q[0])} AND {quote(stem)} *"


def mentions(db: sqlite3.Connection, q: tuple[str, str | None]) -> list[tuple[int, str, int, int]]:
    """Every indexed post matching the query: (time, author, id, parent)."""
    return db.execute("SELECT i.time, i.by, i.id, i.parent FROM posts JOIN items i ON i.id = posts.rowid WHERE posts MATCH ?",
                      (match(q),)).fetchall()


def files() -> list[pathlib.Path]:
    got = sorted(OUT.glob("items-*.jsonl.gz"))
    if not got:
        raise SystemExit(f"no files in {OUT}: run fetch first")
    return got


def index() -> int:
    if not INDEX.parent.parent.is_dir():
        raise SystemExit(f"{INDEX.parent.parent} is not mounted: the index lives there")
    INDEX.parent.mkdir(exist_ok=True)
    tmp = INDEX.with_suffix(".part")
    tmp.unlink(missing_ok=True)
    db = sqlite3.connect(tmp)
    db.execute("PRAGMA journal_mode = OFF")
    db.execute("PRAGMA synchronous = OFF")
    schema(db)
    since, n, t0 = ts(SINCE), 0, time.time()
    for path in files():
        lines = gzip.decompress(path.read_bytes()).splitlines()
        if not lines or json.loads(lines[-1])["time"] < since and json.loads(lines[len(lines) // 2])["time"] < since:
            continue  # ids ascend with time: a file whose middle and end are both older holds next to nothing since
        n += add(db, [it for it in map(json.loads, lines) if it["time"] >= since])
        db.commit()
        print(f"  {path.name}: {n:,} posts indexed, {time.time() - t0:.0f}s", flush=True)
    db.execute("INSERT INTO posts (posts) VALUES ('optimize')")
    db.execute("CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)")
    db.executemany("INSERT INTO meta VALUES (?, ?)", [("since", SINCE), ("posts", str(n)), ("built", datetime.date.today().isoformat()),
                                                     ("newest", str(db.execute("SELECT max(time) FROM items").fetchone()[0]))])
    db.commit()
    db.close()
    tmp.replace(INDEX)
    print(f"{n:,} posts since {SINCE} indexed in {INDEX} ({INDEX.stat().st_size / 1e9:.1f} GB)")
    return 0


def open_index() -> sqlite3.Connection:
    if not INDEX.exists():
        raise SystemExit(f"{INDEX} is missing: mount the Development volume, or run `hn-archive.py index`")
    return sqlite3.connect(f"file:{INDEX}?mode=ro", uri=True)


def compare() -> int:
    db = open_index()
    cache: dict[str, int] = json.loads(HN_CACHE.read_text())
    asked = {f"{p} + {c}" if c else p for f in (pathlib.Path(__file__).resolve().parent / "measure").glob("*/evidence-queries.json")
             for lst in json.loads(f.read_text()).values() for p, c in lst}  # the cache also holds phrases no longer asked
    by_query: dict[str, dict[str, int]] = {}
    for key, n in cache.items():
        label, window = key.rsplit("\t", 1)
        if label in asked:
            by_query.setdefault(label, {})[window] = n
    rows, t0 = [], time.time()
    for i, (label, wins) in enumerate(sorted(by_query.items())):
        phrase, _, context = label.partition(" + ")
        times = [m[0] for m in mentions(db, (phrase, context or None))]
        for w, was in wins.items():
            lo, hi = (ts(d) for d in WINDOWS[w])
            rows.append((label, w, was, sum(lo <= x < hi for x in times)))
        if i % 5000 == 0:
            print(f"  {i:,}/{len(by_query):,} queries, {time.time() - t0:.0f}s", flush=True)
    for kind, part in (("bare phrases", [r for r in rows if " + " not in r[0]]), ("with a context word", [r for r in rows if " + " in r[0]])):
        same = sum(a == b for _, _, a, b in part)
        near = sum(abs(a - b) <= max(2, a // 10) for _, _, a, b in part)
        big = [(a, b) for _, _, a, b in part if a >= 20]
        ratio = statistics.median(b / a for a, b in big) if big else float("nan")
        print(f"{kind}: {len(part):,} counts; {same / len(part):.0%} equal, {near / len(part):.0%} within 10% (or 2); "
              f"where the service counted 20+: {len(big):,} counts, median local/service {ratio:.2f}")
    worst = sorted(rows, key=lambda r: -abs(r[2] - r[3]) / max(r[2], r[3], 20))[:40]
    print("furthest apart (query, window, service, local):")
    for r in worst:
        print(f"  {r[0]!r} {r[1]}: {r[2]:,} vs {r[3]:,}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("cmd", choices=["fetch", "index", "compare"])
    ap.add_argument("--chunk", type=int, default=CHUNK, help="ids a file (the files on disk must all use the same)")
    a = ap.parse_args()
    return fetch(a.chunk) if a.cmd == "fetch" else index() if a.cmd == "index" else compare()


if __name__ == "__main__":
    sys.exit(main())

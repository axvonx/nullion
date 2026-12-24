#!/usr/bin/env python3
"""Recency: which answers have risen in public attention over the last two years. Writes the per-category file
score.py's one-tier lift reads, and a report; never edits the bank. Stdlib only.

Usage: python3 -I scripts/bank/recency.py [--service] <id>...

Why (owner, 2026-12-02/03): the decision model and a month of Wikipedia traffic both lag what is new, so
"402 Payment Required" sat in Heisenbug while x402 made it a known thing. An answer is compared only with itself two
years earlier: comparing answers with each other across categories mostly measured whether a category's answers
have their own Wikipedia articles (second pass, design/recency/summary.md history), so there is no evidence tier here.

Sources (the two general audiences):
  hn    Hacker News stories and comments matching a query, in the 24 months before T0 and the 24 months since;
        the last 12 months too, where there is enough to ask about a burst. Counted in the local copy of Hacker News
        (hn-archive.py's index, on the Development volume: without it the run stops; owner, 2026-12-05). Until then
        they were asked of Algolia's search API, one request a count: 125,000 requests for the bank, and the same
        again at every re-measure. `--service` still asks it. The two agree within 10% on 99% of counts, and the
        rule confirmed 105 rises on the copy against 101, 100 in common (the others within two of a threshold).
  wiki  readers reaching the answer's Wikipedia article in a month: score.py's Evidence now, the 2024-11 clickstream
        then (former titles included, so a renamed article is not a rise).

Queries (scripts/bank/measure/<id>/evidence-queries.json, written once per answer by Sonnet; hand edits are kept): an
exact phrase that is unambiguous alone ("ghostty", "http 402"), or the form people really write plus one context
word that must appear in the same comment ("foot + terminal"). A number or a one- or two-character name never
takes a context word. A context query is loose ("bolt + browser" finds bolt.new), so it never confirms a rise alone.
The search indexes letters, digits, + and # only: a phrase whose other symbols are what make it a name ("all(*)" is
searched as "all", "code::blocks" as "code blocks") is not asked.

A rise is confirmed (a series is ONE query's counts; counts of different queries are never mixed) when either
  solo  a bare-phrase query has at least HN_SOLO mentions since T0 and either SOLO_FACTOR times what it had before,
        or a burst: the last 12 months hold BURST times the 12 before and at least as many as the two years before T0;
        and the same holds counting the different people who wrote them, not the mentions (every story and comment is
        fetched for these few): 69 mentions of a database were 23 people, 28 of the mentions from three accounts;
  both  any query has at least HN_BOTH mentions and BOTH_FACTOR times what it had before, AND the article has at
        least WIKI_MIN readers a month and BOTH_FACTOR times its 2024-11 readers (an article that did not exist
        then counts, but only here: an article written about an old thing is not new renown by itself).
"What it had before" is scaled up by the source's tide when the source as a whole grew (the median now/then ratio
over answers it saw then); a shrinking source never makes flat counts a rise.
A new name for a known thing is not a rise: no rise is confirmed on one query while another query of the same
answer fell (by more than the source did) from at least half of what the rising one has now ("luanti" 15 -> 127
while "minetest" went 138 -> 75; "rocq" 16 -> 318 while "coq + proof" went 263 -> 175). A new thing that took an
old thing's name is not caught by any rule here: its query is corrected by hand ("thinking machines" became the
2025 lab's name; the 1983 company keeps "thinking machines corporation" and "thinking machines + hillis").
The counts behind every confirmed rise are fetched a second time.

A confirmed rise goes to scripts/bank/measure/<id>/recency.json, where `score.py --recency` lifts the answer's scored
tier by one, tail only (RECENCY_LIFT there). Falls and unconfirmed rises are listed in the report and change nothing
(owner, 2026-12-03: people do not forget a thing as fast as they stop posting about it).

Writes design/recency/<id>.md and design/recency/summary.md (every lift the scorer would make, with its signals).
Also writes scripts/bank/measure/<id>/hn-mentions.json from the local copy: per answer, the different people who wrote
its bare phrase since T0, which score.py takes as evidence (its MENTIONS). Not with --service.
Caches: with --service, Hacker News counts in ~/nullion-corpora/derived/hn-counts.json and who wrote them in
hn-people.json (the local copy needs none); the 2024-11 click totals beside the others.
"""
import argparse
import atexit
import collections
import concurrent.futures
import datetime
import gzip
import importlib.util
import json
import os
import pathlib
import re
import statistics
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(REPO / "scripts" / "sources"))
import common  # noqa: E402  # pyright: ignore[reportMissingImports]  (scripts/sources/common.py)
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]
import score as S  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal  # noqa: E402  # pyright: ignore[reportMissingImports]
from common import enforce  # noqa: E402  # pyright: ignore[reportMissingImports]

CORPORA = S.CORPORA
OUT = REPO / "design" / "recency"
T_PREV, T0, T_MID, NOW = "2022-12-01", "2024-12-01", "2025-12-01", "2026-12-01"
OLD_CLICKS = CORPORA / "refs" / "clickstream-history" / "clickstream-enwiki-2024-11.tsv.gz"
HN_CACHE = CORPORA / "derived" / "hn-counts.json"
HN_PEOPLE = CORPORA / "derived" / "hn-people.json"
# "y1" is no longer asked for: it is `now` minus `y2`. The cache still holds it from the pilot's runs.
HN_WINDOWS = {"prev": (T_PREV, T0), "now": (T0, NOW), "y2": (T_MID, NOW), "y1": (T0, T_MID)}
HN_SPACING = 0.4                               # seconds between requests, all threads: 9,000 an hour
HN_TRIES, HN_RETRY_WAIT = 4, 60                # a request that fails for a passing reason: this often, this far apart

HN_SOLO, SOLO_FACTOR = 50, 3                   # Hacker News alone: a bare-phrase query, this many (mentions, and people) and this multiple
HN_BOTH, WIKI_MIN, BOTH_FACTOR = 20, 300, 2    # with Wikipedia agreeing: lower bars on each
BURST = 3                                      # the last 12 months against the 12 before
BURST_ASK = 20                                 # mentions since T0 below which the last 12 months are not fetched
TIDE_FLOOR = {"wiki": 200, "hn": 20}           # counts at T0 that make an answer part of a source's tide
FALL_FLOOR = {"wiki": 300, "hn": 50}           # a fall is from at least this
ARTICLE_CHECK = S.SOME[0]                      # clicks that move a tier; with no Hacker News mention at all: check
NAME = S.HEADINGS

PROMPT = """A trivia category's prompt: "{prompt}"
Scope: {scope}

We count how often each answer is mentioned in forum comments, paper abstracts and docs, with exact-phrase search.
For each answer give 1 to 3 search queries, the most common written form first. A query is one of:
  "phrase"          an exact lowercase phrase that, alone in computing text, means this answer and almost nothing
                    else ("ghostty", "seqlock", "402 payment required").
  "phrase + word"   the form people really write, which alone is ambiguous (a common word, a number, a short name,
                    a name shared with something better known), plus ONE lowercase context word that almost always
                    appears in the same comment or abstract when this answer is meant ("foot + terminal",
                    "rope + string", "giant + freebsd").

Rules:
- Write the forms people really write: the bare name, its usual spellings and abbreviations. Never invent a longer
  phrase nobody writes. No quotation marks inside a query.
- If the thing was renamed, give its former name as a query too (it is the same answer).
- Only this answer: no queries for related things, its maker, its successor or its family.
- A context word is a single word with no spaces, and is not a word of the phrase.
- A number, or a name of one or two characters, never takes a context word (they turn up in every text: "300"
  next to "http" is mostly "300 ms", and "a" next to "dns" is every sentence). Write the adjacent words people put
  around it instead ("http 402", "402 error", "status 402", "a record", "mx record"); for these, up to 4 queries.
- If nothing people write would find it, give [].

Also give "_context": the one lowercase word that best marks a text as being about this category.

Reply with JSON only: {{"_context": "word", "<the answer's number>": ["query", ...], ...}}, one key per answer.

Answers (number | name | aliases):
{answers}
"""


# ---------------------------------------------------------------- progress for the status line

JOB_STATUS = pathlib.Path("~/.claude/job-status").expanduser() / f"{os.getpid()}.json"


def job_status(stage: str, done: int | None = None, total: int | None = None) -> None:
    """Tell the Claude Code status line where this run is (its background-jobs line reads
    ~/.claude/job-status/<pid>.json): a stage name, and done/total only where the total is really known."""
    rec: dict = {"pid": os.getpid(), "name": "recency", "stage": stage}
    if total:
        rec.update(done=done or 0, total=total)
    JOB_STATUS.parent.mkdir(parents=True, exist_ok=True)
    tmp = JOB_STATUS.with_name(JOB_STATUS.name + ".part")
    tmp.write_text(json.dumps(rec))
    tmp.replace(JOB_STATUS)


# ---------------------------------------------------------------- evidence queries (lean Sonnet calls, cached)

def needs_context(phrase: str, words: set[str]) -> bool:
    return " " not in phrase and (len(phrase) <= 3 or phrase in words)


JOINERS = set(" -.'’–/,")  # breaks between words that cost a phrase nothing: the search splits on them too


def unusable(phrase: str, words: set[str]) -> str | None:
    """Why Hacker News' search cannot find this phrase, or None. It indexes letters, digits, + and # ("c++" and
    "c#" are found as written) and treats every other character as a space."""
    toks = re.findall(r"(?:[^\W_]|[+#])+", phrase)
    if re.fullmatch(r"[\d.]+", phrase) or sum(map(len, toks)) <= 2:
        return "is a bare number or a one- or two-character name"
    lost = sorted({ch for ch in phrase if not ch.isalnum() and ch not in "+#" and ch not in JOINERS})
    if lost and (len(toks) == 1 and needs_context(toks[0], words) or all(len(t) == 1 or t in words for t in toks)):
        return f"is searched as \"{' '.join(toks)}\": the search drops {''.join(lost)}, which is what makes it a name"
    return None


def parse_query(name: str, q) -> tuple[str, str | None]:
    if not isinstance(q, str) or q != q.lower().strip() or '"' in q:
        raise ValueError(f"{name!r}: {q!r} must be a lowercase query without quotes")
    parts = [p.strip() for p in q.split(" + ")]
    if len(parts) > 2 or not 1 <= len(parts[0]) <= 80 or not any(ch.isalnum() for ch in parts[0]):  # any script: 文心一言
        raise ValueError(f"{name!r}: {q!r} must be \"phrase\" or \"phrase + word\"")
    if len(parts) == 2 and (not re.fullmatch(r"[a-z0-9][a-z0-9.+#-]*", parts[1]) or parts[1] in parts[0].split()):
        raise ValueError(f"{name!r}: the context in {q!r} must be one word that is not part of the phrase")
    return parts[0], parts[1] if len(parts) == 2 else None


def queries_for(cid: str, b: dict, answers: list[dict], words: set[str]) -> dict[str, list[tuple[str, str | None]]]:
    path = HERE / "measure" / cid / "evidence-queries.json"
    have: dict = json.loads(path.read_text()) if path.exists() else {}
    todo = [a for a in answers if a["name"] not in have]
    scope_file = HERE / "scopes" / f"{cid}.md"
    scope = b["accepts"]
    if scope_file.exists():
        paras = scope_file.read_text().split("\n\n")
        if len(paras) > 1 and paras[1].strip():
            scope = paras[1].strip()
    for i in range(0, len(todo), 120):
        part = todo[i:i + 120]
        # Answers are numbered, and the reply is keyed by number: the writer does not copy every name faithfully
        # (".QL" came back as "QL" and ".ninja" with a zero-width space before it, on every retry).
        numbered = {str(k): a["name"] for k, a in enumerate(part, 1)}
        names = set(numbered.values())
        enforce(len(names) == len(part), f"{cid}: two answers share a name")

        dropped: list[str] = []

        def validate(obj, names=names, dropped=dropped, numbered=numbered):
            dropped.clear()
            if not isinstance(obj, dict) or set(obj) != set(numbered) | {"_context"}:
                got = set(obj) if isinstance(obj, dict) else set()
                raise ValueError(f"keys must be \"_context\" and exactly the numbers 1 to {len(numbered)}; missing "
                                 f"{sorted(set(numbered) - got)[:5]}, unknown {sorted(got - set(numbered) - {'_context'})[:5]}")
            obj = {"_context": obj["_context"], **{numbered[k]: v for k, v in obj.items() if k != "_context"}}
            ctx = obj["_context"]
            if not isinstance(ctx, str) or not re.fullmatch(r"[a-z][a-z0-9-]{2,}", ctx):
                raise ValueError(f"\"_context\" must be one lowercase word, got {ctx!r}")
            out = {}
            for n in names:
                if not isinstance(obj[n], list) or len(obj[n]) > 4:
                    raise ValueError(f"{n!r}: give a list of at most 4 queries")
                qs = []
                for q in obj[n]:
                    # One unusable query is dropped, not the batch of 120 (the writer repeated "mk + plan9" on the
                    # retry and stopped a 44-category run): an answer left with no query is listed in its report.
                    if isinstance(q, str):
                        q = q.replace('"', "").strip()  # the prompt shows queries in quotes, and some come back so
                    try:
                        p, c = parse_query(n, q)
                    except ValueError as e:
                        dropped.append(str(e))
                        continue
                    if why := unusable(p, words):
                        dropped.append(f"{n!r}: {q!r} {why}")
                        continue
                    if c is None and needs_context(p, words) and p != ctx:
                        c = ctx  # a bare dictionary word or short name never counts alone
                    if [p, c] not in qs and not (c is None and needs_context(p, words)):
                        qs.append([p, c])
                out[n] = qs
            lost = [n for n in names if obj[n] and not out[n]]
            if len(lost) * 2 > len(names):  # the reply as a whole is off (every query quoted, say): ask again
                raise ValueError(f"{len(lost)} of {len(names)} answers lost every query: " + "; ".join(dropped[:5]))
            return out

        text = PROMPT.format(prompt=b["prompt"], scope=scope or "(none)", answers="\n".join(
            " | ".join([k, a["name"], *a["aliases"]]) for k, a in zip(numbered, part)))
        print(f"  {cid}: asking Sonnet for evidence queries of {len(part)} answers...", flush=True)
        have.update(llm.call("sonnet", text, validate, log=HERE / "runs" / cid / "logs" / "evidence-queries.log"))
        if dropped:
            print(f"  {cid}: dropped {len(dropped)} unusable queries: " + "; ".join(dropped[:4]), flush=True)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(have, indent=1, ensure_ascii=False) + "\n")
    # Queries written before a rule existed (or by hand) meet today's rules too.
    stale = [(n, p, why) for n, lst in have.items() for p, _ in lst if (why := unusable(p, words))]
    if stale:
        print(f"  {cid}: removed {len(stale)} cached queries: " + "; ".join(f"{n!r}: {p!r} {why}" for n, p, why in stale[:4]), flush=True)
        have = {n: [[p, c] for p, c in lst if not unusable(p, words)] for n, lst in have.items()}
        path.write_text(json.dumps(have, indent=1, ensure_ascii=False) + "\n")
    return {a["name"]: [(p, c) for p, c in have[a["name"]]] for a in answers}


# ---------------------------------------------------------------- Hacker News (Algolia search API, cached)

Query = tuple[str, str | None]


def ts(day: str) -> int:
    return int(datetime.datetime.fromisoformat(day).replace(tzinfo=datetime.timezone.utc).timestamp())


class HackerNews:
    """Stories and comments containing an exact phrase (and a context word, when the query has one) in a window.
    Keyless and public; a closed window never changes, so counts are cached for good."""

    source = "Algolia's search service"

    def __init__(self) -> None:
        self.cache: dict[str, int] = json.loads(HN_CACHE.read_text()) if HN_CACHE.exists() else {}
        self.who: dict[str, dict] = json.loads(HN_PEOPLE.read_text()) if HN_PEOPLE.exists() else {}
        self.lock = threading.Lock()
        self.asked = 0
        self.todo = 0
        self.next = 0.0

    @staticmethod
    def label(q: Query) -> str:
        return f"{q[0]} + {q[1]}" if q[1] else q[0]

    @staticmethod
    def key(q: Query, window: str) -> str:
        return f"{HackerNews.label(q)}\t{window}"

    def get(self, q: Query, window: str) -> int | None:
        n = self.cache.get(self.key(q, window))
        if n is None and window == "now":  # the pilot fetched the two years since T0 as two halves
            a, b = self.cache.get(self.key(q, "y1")), self.cache.get(self.key(q, "y2"))
            return None if a is None or b is None else a + b
        return n

    def save(self) -> None:
        tmp = HN_CACHE.with_name(HN_CACHE.name + ".part")
        tmp.write_text(json.dumps(self.cache, indent=0, ensure_ascii=False, sort_keys=True) + "\n")
        tmp.replace(HN_CACHE)

    def ask(self, q: Query, lo: int, hi: int, hits: int = 0) -> dict:
        """One search of [lo, hi): the count, and with `hits` up to that many stories and comments (1000 at most)."""
        with self.lock:  # one request every HN_SPACING seconds across the pool
            wait = self.next - time.time()
            self.next = max(self.next, time.time()) + HN_SPACING
        if wait > 0:
            time.sleep(wait)
        url = "https://hn.algolia.com/api/v1/search?" + urllib.parse.urlencode({
            "query": f'"{q[0]}"' + (f" {q[1]}" if q[1] else ""), "hitsPerPage": hits, "typoTolerance": "false",
            "numericFilters": f"created_at_i>={lo},created_at_i<{hi}",
            **({"attributesToRetrieve": "author,story_id,created_at_i", "attributesToHighlight": ""} if hits else {})})
        req = urllib.request.Request(url, headers={"User-Agent": "corpus-count/0.1"})
        d: dict = {}
        for attempt in range(HN_TRIES):
            # Throttled, a server hiccup, or the network gone for a moment (the machine slept twice in a 9-hour
            # run and each wake-up was a read timeout that ended it): wait and ask again; the last failure propagates.
            try:
                d = json.load(urllib.request.urlopen(req, timeout=60))
                break
            except urllib.error.HTTPError as e:
                if e.code not in (429, 500, 502, 503) or attempt == HN_TRIES - 1:
                    raise
            except (TimeoutError, urllib.error.URLError, ConnectionError):
                if attempt == HN_TRIES - 1:
                    raise
            time.sleep(HN_RETRY_WAIT)
        enforce(isinstance(d.get("nbHits"), int), f"Hacker News search returned no hit count for {q!r}")
        return d

    def one(self, q: Query, window: str) -> None:
        lo, hi = HN_WINDOWS[window]
        n = self.ask(q, ts(lo), ts(hi))["nbHits"]
        with self.lock:
            self.cache[self.key(q, window)] = n
            self.asked += 1
            if self.asked % 25 == 0:
                job_status("hacker news", self.asked, self.todo)
            if self.asked % 250 == 0:
                self.save()
                print(f"    hacker news: {self.asked} counts fetched", flush=True)

    def fetch(self, jobs: list[tuple[Query, str]], what: str) -> None:
        if not jobs:
            return
        print(f"  hacker news, {what}: {len(jobs)} counts to fetch, about {len(jobs) * HN_SPACING / 60:.0f} minutes", flush=True)
        self.asked, self.todo = 0, len(jobs)
        job_status("hacker news", 0, self.todo)
        try:
            with concurrent.futures.ThreadPoolExecutor(4) as pool:
                list(pool.map(lambda j: self.one(*j), jobs))
        finally:
            self.save()

    def fill(self, queries: set[Query]) -> None:
        """Both two-year windows for every query; the last 12 months only where a burst could matter."""
        qs = sorted(queries, key=str)
        self.fetch([(q, w) for q in qs for w in ("prev", "now") if self.get(q, w) is None], "two years before and since")
        self.fetch([(q, "y2") for q in qs if (self.get(q, "now") or 0) >= BURST_ASK and self.get(q, "y2") is None],
                   "the last 12 months")

    def people(self, q: Query) -> None:
        """Who wrote about a query: every story and comment since T_PREV is fetched (a request returns 1000 at most,
        so a fuller span is halved), and each window keeps its mentions, the different authors and the different
        threads (a story with its comments is one). This is the second fetch of a rise's counts: the count cache
        takes these, and a count that was wrong the first time is said."""
        def span(lo: int, hi: int) -> list[dict]:
            d = self.ask(q, lo, hi, 1000)
            if d["nbHits"] <= len(d["hits"]):
                return d["hits"]
            enforce(hi - lo > 1, f"Hacker News has over 1000 mentions of {q!r} in one second")
            mid = (lo + hi) // 2
            return span(lo, mid) + span(mid, hi)

        hits, out = span(ts(T_PREV), ts(NOW)), {}
        for w in ("prev", "now", "y1", "y2"):
            lo, hi = (ts(d) for d in HN_WINDOWS[w])
            part = [h for h in hits if lo <= h["created_at_i"] < hi]
            threads = collections.Counter(h.get("story_id") or h["objectID"] for h in part)
            out[w] = {"mentions": len(part), "people": len({h["author"] for h in part}), "threads": len(threads),
                      "top": max(threads.values(), default=0)}
        name = self.label(q)
        with self.lock:
            for w in ("prev", "now", "y2"):
                was = self.get(q, w)
                if was is not None and abs(was - out[w]["mentions"]) > max(2, was // 50):
                    print(f"    hacker news: \"{name}\" {w} was counted {was:,} and is {out[w]['mentions']:,}: corrected", flush=True)
                self.cache[self.key(q, w)] = out[w]["mentions"]
            self.who[name] = out

    def confirm(self, queries: list[Query]) -> None:
        """people() for each, saved."""
        try:
            with concurrent.futures.ThreadPoolExecutor(4) as pool:
                list(pool.map(self.people, queries))
        finally:
            self.save()
            tmp = HN_PEOPLE.with_name(HN_PEOPLE.name + ".part")
            tmp.write_text(json.dumps(self.who, indent=0, ensure_ascii=False, sort_keys=True) + "\n")
            tmp.replace(HN_PEOPLE)

    def series(self, q: Query) -> dict:
        """One query's counts: before T0, since T0, and in the last 12 months (None where that was not asked); and
        who wrote them, where people() has asked."""
        prev, now = self.get(q, "prev"), self.get(q, "now")
        enforce(prev is not None and now is not None, f"Hacker News counts for {q!r} were never fetched")
        name = self.label(q)
        return {"q": name, "query": q, "bare": q[1] is None, "prev": prev, "now": now,
                "y2": self.get(q, "y2") if (now or 0) >= BURST_ASK else None, "who": self.who.get(name)}


class LocalHackerNews(HackerNews):
    """The same counts from the local copy of Hacker News (hn-archive.py: its index and its matching, which follows
    what the search service does). Nothing is cached: a count is one lookup."""

    def __init__(self, db=None) -> None:
        spec = importlib.util.spec_from_file_location("hn_archive", HERE / "hn-archive.py")
        assert spec and spec.loader
        self.archive = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.archive)
        self.db = db or self.archive.open_index()
        meta = dict(self.db.execute("SELECT key, value FROM meta"))
        enforce(ts(meta["since"]) <= ts(T_PREV), f"the Hacker News index starts {meta['since']}, after {T_PREV}: rebuild it (hn-archive.py index)")
        enforce(int(meta["newest"]) >= ts(NOW) - 86400, "the Hacker News index ends before " + NOW + ": run `hn-archive.py fetch`, then `index`")
        self.source = f"local copy of Hacker News, indexed {meta['built']}"
        self.cache, self.who = {}, {}
        self.crowd: dict[str, int] = {}  # bare phrase -> different people who wrote it since T0 (score.py's MENTIONS)
        self.roots: dict[int, int] = {}

    def ask(self, q: Query, lo: int, hi: int, hits: int = 0) -> dict:
        raise AssertionError("the local copy is not asked over the network")

    def thread(self, item: int, parent: int) -> int:
        """The story a post hangs under (the furthest ancestor the index holds: an older, dead or deleted one ends
        the climb)."""
        seen = [item]
        while parent and parent not in self.roots:
            seen.append(parent)
            row = self.db.execute("SELECT parent FROM items WHERE id = ?", (parent,)).fetchone()
            if row is None:
                break
            parent = row[0]
        top = self.roots.get(parent, seen[-1]) if parent else seen[-1]
        for s in seen:
            self.roots[s] = top
        return top

    def fill(self, queries: set[Query]) -> None:
        qs = sorted(queries, key=str)
        print(f"  hacker news, local copy: {len(qs)} queries to count", flush=True)
        spans = {w: (ts(lo), ts(hi)) for w, (lo, hi) in HN_WINDOWS.items()}
        for i, q in enumerate(qs):
            found = self.archive.mentions(self.db, q)
            times = [m[0] for m in found]
            for w, (lo, hi) in spans.items():
                self.cache[self.key(q, w)] = sum(lo <= x < hi for x in times)
            if q[1] is None:
                lo, hi = spans["now"]
                self.crowd[q[0]] = len({m[1] for m in found if lo <= m[0] < hi})
            if i % 500 == 0:
                job_status("hacker news", i, len(qs))

    def people(self, q: Query) -> None:
        found, out = self.archive.mentions(self.db, q), {}
        for w, (lo, hi) in HN_WINDOWS.items():
            part = [m for m in found if ts(lo) <= m[0] < ts(hi)]
            threads = collections.Counter(self.thread(m[2], m[3]) for m in part)
            out[w] = {"mentions": len(part), "people": len({m[1] for m in part}), "threads": len(threads),
                      "top": max(threads.values(), default=0)}
        self.who[self.label(q)] = out

    def confirm(self, queries: list[Query]) -> None:
        for q in queries:
            self.people(q)

    def save(self) -> None:
        pass


# ---------------------------------------------------------------- Wikipedia, two years ago

def former_titles(titles: set[str]) -> dict[str, str]:
    """Every title that redirects to one of these articles today -> that article. An article renamed since T0
    (Gemini (chatbot) -> Google Gemini) had its T0 traffic under the old name, which is a redirect now; without
    this a rename reads as "no traffic then" and a rise of several tiers."""
    db = wikilocal.db()
    db.execute("PRAGMA temp_store = MEMORY")
    db.execute("CREATE TEMP TABLE IF NOT EXISTS want(title TEXT PRIMARY KEY) WITHOUT ROWID")
    db.execute("DELETE FROM temp.want")
    db.executemany("INSERT INTO temp.want VALUES (?)", ((t,) for t in titles))
    # The redirect table has no index on its target, so it is read whole, once for every title (CROSS JOIN keeps it the
    # outer table). One pass per 500 titles took a minute each, about an hour a run (2026-12-24).
    return {src: target for target, src in db.execute(
        "SELECT r.title, p.title FROM redirect r CROSS JOIN page p ON p.id = r.src "
        "WHERE p.ns = 0 AND r.title IN (SELECT title FROM temp.want)")}


def old_clicks(titles: set[str]) -> dict[str, int]:
    """Monthly clicks per article in the T0 clickstream (2024-11), summed once into a totals file like score.py's;
    an article's clicks include those of the titles that redirect to it today (its former names)."""
    enforce(OLD_CLICKS.exists(), f"no {OLD_CLICKS}: download https://dumps.wikimedia.org/other/clickstream/2024-11/"
                                 f"{OLD_CLICKS.name} there (the backtest's Wikipedia month)")
    cache = CORPORA / "derived" / OLD_CLICKS.name.replace(".tsv.gz", "-totals.tsv.gz")
    if not cache.exists():
        print(f"  summing {OLD_CLICKS.name} once (about a minute)...", flush=True)
        tot: dict[str, int] = {}
        with gzip.open(OLD_CLICKS, "rt", errors="replace") as f:
            for line in f:
                p = line.rstrip("\n").split("\t")
                if len(p) == 4:
                    tot[p[1]] = tot.get(p[1], 0) + int(p[3])
        enforce(len(tot) > 1_000_000, f"only {len(tot)} titles in {OLD_CLICKS.name}: a truncated download?")
        tmp = cache.with_name(cache.name + ".part")
        with gzip.open(tmp, "wt") as g:
            for t, n in tot.items():
                g.write(f"{t}\t{n}\n")
        tmp.replace(cache)
    former = former_titles(titles)
    out: dict[str, int] = {}
    with gzip.open(cache, "rt") as f:
        for line in f:
            t, _, n = line.rstrip("\n").partition("\t")
            if t in titles:
                out[t] = out.get(t, 0) + int(n)
            elif t in former:
                out[former[t]] = out.get(former[t], 0) + int(n)
    return out


# ---------------------------------------------------------------- the rule

def tides(rows: list[dict]) -> dict[str, float]:
    """How much each source's counts moved as a whole between T0 and now: the median ratio over answers the source
    saw then (for Hacker News, on each answer's busiest query)."""
    pairs = {"wiki": [(r["wiki0"], r["wiki"]) for r in rows], "hn": [(r["main"]["prev"], r["main"]["now"]) for r in rows if r["main"]]}
    out = {}
    for s, ps in pairs.items():
        ratios = [z / a for a, z in ps if a >= TIDE_FLOOR[s]]
        enforce(len(ratios) >= 30, f"only {len(ratios)} answers had {s} counts at T0: too few to measure its tide; "
                                   f"run more categories together")
        out[s] = statistics.median(ratios)
    return out


def grew(then: int, now: int, factor: int, tide: float) -> bool:
    """`now` is `factor` times what `then` would be today; a source that shrank as a whole never makes flat counts a rise."""
    return now >= factor * then * max(1.0, tide)


def burst(s: dict) -> bool:
    y2 = s["y2"]
    return y2 is not None and y2 >= BURST * (s["now"] - y2) and y2 >= s["prev"]


def crowd(s: dict, tide: float) -> bool:
    """The solo test again, on the different people who wrote the mentions."""
    w = {k: v["people"] for k, v in s["who"].items()}
    return w["now"] >= HN_SOLO and (grew(w["prev"], w["now"], SOLO_FACTOR, tide)
                                    or (w["y2"] >= BURST * w["y1"] and w["y2"] >= w["prev"]))


def rise(r: dict, tide: dict[str, float]) -> None:
    """Sets r['rise'] ('solo', 'both' or None), r['signals'] (what confirmed it), r['near'] (a rise on one signal
    only, or one the people or an older name take back: listed, never acted on) and r['ask'] (the series whose
    stories and comments have to be fetched before this row is settled: main() fetches them and calls again)."""
    wiki_up = (not r["bare"] and r["wiki"] >= WIKI_MIN and grew(r["wiki0"], r["wiki"], BOTH_FACTOR, tide["wiki"]))
    wiki_s = (f"wiki {r['title']}: {r['wiki0']:,} readers a month in 2024-11, {r['wiki']:,} now" if r["wiki0"] else
              f"wiki {r['title']}: no recorded readers in 2024-11 under this or a former title, {r['wiki']:,} a month now")

    def hn_s(s: dict) -> str:
        out = f"hn \"{s['q']}\": {s['prev']:,} in the two years to {T0[:7]}, {s['now']:,} since"
        if s["y2"] is not None:
            out += f" ({s['y2']:,} of them in the last 12 months)"
        if w := s.get("who"):
            out += f", by {w['prev']['people']:,} people before and {w['now']['people']:,} since in {w['now']['threads']:,} threads"
        return out

    def older(s: dict) -> dict | None:
        """Another query of this answer that fell, by more than the source did, from at least half of what `s` has
        now: the name people used before."""
        return next((o for o in r["series"] if o is not s and o["prev"] * 2 >= s["now"]
                     and o["now"] < o["prev"] * min(1.0, tide["hn"])), None)

    loud = [s for s in r["series"] if s["bare"] and s["now"] >= HN_SOLO and (grew(s["prev"], s["now"], SOLO_FACTOR, tide["hn"]) or burst(s))]
    weak = [s for s in r["series"] if s["now"] >= HN_BOTH and grew(s["prev"], s["now"], BOTH_FACTOR, tide["hn"])]
    best = lambda ss: max(ss, key=lambda s: s["now"])  # noqa: E731
    renamed = [s for s in loud + weak if older(s)]
    loud, weak = [s for s in loud if not older(s)], [s for s in weak if not older(s)]
    r["rise"], r["signals"], r["near"] = None, None, None
    r["ask"] = [s for s in loud + ([best(weak)] if weak and wiki_up else []) if not s.get("who")]
    if r["ask"]:
        return
    solo = [s for s in loud if crowd(s, tide["hn"])]
    if solo:
        r["rise"], r["signals"] = "solo", hn_s(best(solo)) + ("; " + wiki_s if wiki_up else "")
    elif weak and wiki_up:
        r["rise"], r["signals"] = "both", hn_s(best(weak)) + "; " + wiki_s
    elif loud:
        r["near"] = hn_s(best(loud)) + f" (under {HN_SOLO} people or {SOLO_FACTOR}x the people before, and Wikipedia does not agree)"
    elif weak:
        why = "a context query" if not best(weak)["bare"] else f"under {HN_SOLO} mentions or {SOLO_FACTOR}x"
        r["near"] = hn_s(best(weak)) + f" ({why}, and Wikipedia does not agree)"
    elif renamed:
        o = older(best(renamed))
        assert o is not None
        r["near"] = hn_s(best(renamed)) + (f" (a new name for a known thing: \"{o['q']}\" had {o['prev']:,} before "
                                           f"and {o['now']:,} since)")
    elif wiki_up:
        r["near"] = wiki_s + " (Hacker News does not agree)"


def fall(r: dict, tide: dict[str, float]) -> str | None:
    """Report only: a general source's count at most half what the source's own tide would leave of it."""
    out = []
    m = r["main"]
    if m and m["prev"] >= FALL_FLOOR["hn"] and m["now"] * 2 <= m["prev"] * min(1.0, tide["hn"]):
        out.append(f"hn \"{m['q']}\": {m['prev']:,} -> {m['now']:,}")
    if not r["bare"] and r["wiki0"] >= FALL_FLOOR["wiki"] and r["wiki"] * 2 <= r["wiki0"] * min(1.0, tide["wiki"]):
        out.append(f"wiki {r['title']}: {r['wiki0']:,} -> {r['wiki']:,} readers a month")
    return "; ".join(out) or None


# ---------------------------------------------------------------- per category

def gather(cid: str, b: dict, answers: list[dict], qs: dict[str, list[Query]], ev: "S.Evidence", hn: HackerNews) -> list[dict]:
    rows = []
    for a in answers:
        e = ev.of(cid, b["prompt"], a)
        series = [hn.series(q) for q in qs[a["name"]]]
        rows.append({"cid": cid, "name": a["name"], "bank": a["bank"], "auto": a["auto"], "series": series,
                     "main": max(series, key=lambda s: s["prev"] + s["now"]) if series else None,
                     "title": e["wiki"], "bare": e["bare"], "wiki": e["clicks"], "wiki0": 0})
    return rows


def write_rises(cid: str, rows: list[dict], tide: dict[str, float], source: str) -> None:
    """What score.py reads. Written for every measured category, risen answers or none."""
    path = HERE / "measure" / cid / "recency.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({
        "measured": NOW, "since": T0, "hn": source, "tide": {s: round(v, 3) for s, v in tide.items()},
        "rises": {r["name"]: {"how": r["rise"], "signals": r["signals"]} for r in rows if r["rise"]}},
        indent=1, ensure_ascii=False) + "\n")


def write_mentions(cid: str, qs: dict[str, list[Query]], hn: "LocalHackerNews") -> None:
    """What score.py reads as its Hacker News evidence (MENTIONS there): per answer, the bare phrase most different
    people wrote since T0, with how many. An answer with no bare phrase, or one nobody wrote, is left out."""
    people = {}
    for name, lst in qs.items():
        bare = [(hn.crowd[q[0]], q[0]) for q in lst if q[1] is None]
        if bare and max(bare)[0] > 0:
            n, phrase = max(bare)
            people[name] = [phrase, n]
    (HERE / "measure" / cid).mkdir(parents=True, exist_ok=True)
    (HERE / "measure" / cid / "hn-mentions.json").write_text(json.dumps(
        {"measured": NOW, "since": T0, "hn": hn.source, "people": people}, indent=1, ensure_ascii=False, sort_keys=True) + "\n")


def lifts(cid: str, ev: "S.Evidence") -> list[dict]:
    """The scorer's own answer, with the lift on: every answer whose scored tier a rise moves (score.py, RECENCY_LIFT)."""
    return [a for a in S.score(cid, ev, recency=True) if a["tier"] != a["base"]]


def lift_line(a: dict) -> str:
    if not a["auto"]:
        does = f"a confirmed line: stays {NAME[a['bank']]}"
    elif a["bank"] == a["tier"]:
        does = "already there in the bank: no move"
    else:
        does = f"`--apply` moves it from {NAME[a['bank']]}" + (
            "" if a["bank"] == a["base"] else f" (the bank is already off the scorer's {NAME[a['base']]})")
    return f"- **{a['name']}**: scored {NAME[a['base']]} -> {NAME[a['tier']]}; {does} — {a['rise']}"


def report(cid: str, b: dict, rows: list[dict], up: list[dict], tide: dict[str, float]) -> tuple[str, dict]:
    near = sorted((r for r in rows if r["near"]), key=lambda r: r["name"].lower())
    risen_head = [r for r in rows if r["rise"] and r["name"] not in {a["name"] for a in up}]
    falls = [(r, f) for r in rows if (f := fall(r, tide))]
    check = [r for r in rows if not r["bare"] and r["wiki"] >= ARTICLE_CHECK and r["main"] and r["main"]["now"] + r["main"]["prev"] == 0]
    blind = [r for r in rows if not r["series"]]
    moves = [a for a in up if a["auto"] and a["bank"] != a["tier"]]
    L = [f"# Recency: {cid} ({b['prompt']})", "",
         f"{len(rows)} answers (the owner's picks left out), compared with themselves two years ago. Nothing here edits "
         f"the bank: `score.py --recency --apply` does, for the lines in section 1.", "",
         f"## 1. Lifted one tier by a confirmed rise ({len(up)}; {len(moves)} would move in the bank)", "",
         *[lift_line(a) for a in sorted(up, key=lambda a: a["name"].lower())],
         "", f"## 2. Risen, but already in the head: no lift ({len(risen_head)})", "",
         *[f"- **{r['name']}** ({NAME[r['bank']]} today) — {r['signals']}" for r in risen_head],
         "", f"## 3. Not a confirmed rise: one signal only, too few people, or a new name for a known thing ({len(near)})", "",
         *[f"- **{r['name']}** ({NAME[r['bank']]} today) — {r['near']}" for r in near],
         "", f"## 4. Fallen (report only, by the owner's rule) ({len(falls)})", "",
         *[f"- **{r['name']}** ({NAME[r['bank']]} today) — {f}" for r, f in falls],
         "", f"## 5. An article with tier-moving traffic and no Hacker News mention ever ({len(check)}): the right article?", "",
         *[f"- **{r['name']}** — article {r['title']}, {r['wiki']:,} readers a month; queries {[s['q'] for s in r['series']]}" for r in check],
         "", f"## 6. Answers no query can find ({len(blind)})", "", ", ".join(r["name"] for r in blind) or "(none)", ""]
    stats = {"n": len(rows), "tail": sum(r["bank"] in S.RECENCY_LIFT and r["auto"] for r in rows), "lifts": len(up),
             "moves": len(moves), "head": len(risen_head), "near": len(near), "falls": len(falls), "check": len(check),
             "blind": len(blind)}
    return "\n".join(L) + "\n", stats


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("ids", nargs="+")
    ap.add_argument("--service", action="store_true", help="count through Hacker News's search service, not the local copy")
    a = ap.parse_args()
    ids = a.ids
    hn = HackerNews() if a.service else LocalHackerNews()  # first: a missing index stops the run before any model call
    words = common.dictionary_words()
    atexit.register(lambda: JOB_STATUS.unlink(missing_ok=True))
    job_status("queries")
    banks, answers = {}, {}
    for cid in ids:
        banks[cid] = b = pipeline.parse_bank(pipeline.bank_path(cid))
        answers[cid] = [{**x, "bank": S.HEADING_TIER[h]} for h, lst in b["tiers"].items() if h in S.HEADING_TIER for x in lst]
        enforce(bool(answers[cid]), f"{cid} has no tiered answers")
    with concurrent.futures.ThreadPoolExecutor(4) as pool:  # one category per worker; each writes only its own file
        qs = dict(zip(ids, pool.map(lambda cid: queries_for(cid, banks[cid], answers[cid], words), ids)))
    hn.fill({q for per in qs.values() for lst in per.values() for q in lst})
    if isinstance(hn, LocalHackerNews):  # before the evidence is loaded: it reads these
        for cid in ids:
            write_mentions(cid, qs[cid], hn)
    else:
        print("  --service: hn-mentions.json (score.py's Hacker News evidence) is left as it was", flush=True)
    job_status("evidence")
    print("loading evidence (clickstream, Stack Exchange, Repology, stars)...", flush=True)
    ev = S.Evidence(ids)
    cats = {cid: gather(cid, banks[cid], answers[cid], qs[cid], ev, hn) for cid in ids}
    rows = [r for rs in cats.values() for r in rs]
    old = old_clicks({r["title"] for r in rows if r["title"]})
    for r in rows:
        if r["title"] and r["wiki"] > 0:  # an article shared by several answers counts for none, then as now
            r["wiki0"] = old.get(r["title"], 0)
    tide = tides(rows)
    for turn in range(4):  # a rise's counts are fetched a second time, with who wrote them; fresh counts can change which series confirms
        for r in rows:
            rise(r, tide)
        ask = sorted({s["query"] for r in rows for s in r["ask"]}, key=str)
        if not ask:
            break
        enforce(turn < 3, f"rises still unsettled after three fetches: {ask[:5]}")
        job_status("who wrote it", 0, len(ask))
        print(f"  hacker news, who wrote the {len(ask)} rising queries...", flush=True)
        hn.confirm(ask)
        for r in rows:
            r["series"] = [hn.series(s["query"]) for s in r["series"]]
            r["main"] = max(r["series"], key=lambda s: s["prev"] + s["now"]) if r["series"] else None
    OUT.mkdir(parents=True, exist_ok=True)
    table = ["| category | answers | `(auto)` tail lines | lifted | would move in the bank | risen in the head | one signal only | fallen | article? | no query |",
             "|---|---|---|---|---|---|---|---|---|---|"]
    tot: dict[str, int] = {}
    listing = []
    job_status("scoring")
    for cid, rs in cats.items():
        write_rises(cid, rs, tide, hn.source)
        up = lifts(cid, ev)
        text, s = report(cid, banks[cid], rs, up, tide)
        (OUT / f"{cid}.md").write_text(text)
        for k, v in s.items():
            tot[k] = tot.get(k, 0) + v
        table.append(f"| {cid} | {s['n']} | {s['tail']} | {s['lifts']} | {s['moves']} | {s['head']} | {s['near']} | "
                     f"{s['falls']} | {s['check']} | {s['blind']} |")
        if up:
            listing += [f"### {cid}", "", *[lift_line(x) for x in sorted(up, key=lambda x: x["name"].lower())], ""]
        print(f"{cid}: {s['lifts']} lifted ({s['moves']} would move), {s['near']} on one signal, {s['falls']} fallen", flush=True)
    summary = ["# Recency: summary", "",
               f"{len(ids)} categories, {tot['n']} answers, each compared with itself two years ago ({T0[:7]} against now). "
               f"Nothing here edits the bank. The rule is in `scripts/bank/recency.py`'s docstring.", "",
               f"- Confirmed rises that lift a scored tail tier by one: {tot['lifts']} ({tot['moves']} are `(auto)` lines "
               f"`score.py --recency --apply` would move), out of {tot['tail']} `(auto)` tail lines.",
               f"- Risen but already in the head: {tot['head']}. One signal only (not acted on): {tot['near']}. "
               f"Fallen (report only): {tot['falls']}.",
               f"- Tides, {T0[:7]} to now (median over answers each source saw then): Wikipedia x{tide['wiki']:.2f}, "
               f"Hacker News x{tide['hn']:.2f}. Hacker News counted in: {hn.source}.",
               f"- Articles to check: {tot['check']}. Answers no query finds: {tot['blind']}.", "", *table, "",
               "## Every lift", "", *listing]
    (OUT / "summary.md").write_text("\n".join(summary) + "\n")
    print("\n".join(summary[4:8]))
    return 0


if __name__ == "__main__":
    sys.exit(main())

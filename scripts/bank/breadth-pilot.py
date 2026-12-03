#!/usr/bin/env python3
"""Breadth pilot, second pass (REPORT ONLY, never edits the bank): a detector on top of the current scorer. It asks
how much attention each audience gives an answer, where the bank's tier disagrees with that, and what drifted in two
years. Stdlib only.

Usage: python3 -I scripts/bank/breadth-pilot.py <id>... [--base <id>...]

The idea under test (owner, 2026-12-02): a counted tier means "what share of the audience knows this exists", and
each corpus is an audience. The owner's own tier calls are one respondent's, never ground truth, so nothing here is
fitted to confirmed lines.

Audiences:
  general     wiki   readers reaching its Wikipedia article in a month (score.py's Evidence)
              hn     Hacker News stories and comments naming it in the last 24 months (Algolia's search API)
  in-between  se     Stack Exchange questions on its tag; stars: GitHub stars of its upstream (both from Evidence)
  specialist  arxiv, dblp (papers naming it, cumulative), kernel (kernel doc paragraphs), families (distros packaging it)

Queries (scripts/bank/runs/<id>/evidence-queries.json, written once per answer by Sonnet; hand edits are kept): an
exact phrase that is unambiguous alone ("ghostty"), or the form people really write plus one context word that must
appear in the same comment or abstract ("foot" + "terminal", "500" + "http"). The first pass counted invented exact
phrases and missed most mentions ("500 internal server error": 48; "500" with "http": 4,542). A bare phrase that is a
dictionary word or three characters or fewer always gets the category's context word.

Standing (0-100): the answer's percentile among every answer in the run, per source, averaged over the two general
audiences with the better in-between one at half weight (AUDIENCE_WEIGHTS). Ranks, not counts: Wikipedia's clicks to
these articles halved between 2024-11 and 2026-10, and a rank does not care. Ties break on how many specialist
sources attest the answer.

Evidence tier: where the answer would sit if the run's answers kept the bank's tier sizes but were ordered by
standing (share matching: no cut-off is chosen by hand, and none comes from anyone's labels). It is a yardstick for
flags, not a proposed tier:
  - banked two or more tiers from its evidence tier: listed, deeper-than-attention first;
  - drift: the evidence tier as of 2024-12 (wiki: the 2024-11 clickstream; hn: the 24 months before; papers up to
    then) differs from today's AND a general audience's count at least doubled or halved against that source's own
    tide (DRIFT_FACTOR; a move without that is a rank shuffle, counted but not listed);
  - bursts: Hacker News mentions at least tripled in the last 12 months;
  - a likely wrong article: high on Wikipedia, absent from Hacker News.
Stack Exchange, stars, kernel docs and distro families have no history on disk and are held constant in the backtest.

`--base` names the categories of an earlier, smaller run: the report says how many of their evidence tiers change
when the pool is widened to all of <id>... (pool sensitivity: the stability of rank-based levels).

Writes design/breadth/<id>.md and design/breadth/summary.md; the rows go to ~/nullion-corpora/derived/breadth-rows.json.
Caches: Hacker News counts in ~/nullion-corpora/derived/hn-counts.json, the 2024-11 click totals beside the others.
"""
import argparse
import atexit
import bisect
import concurrent.futures
import datetime
import gzip
import itertools
import json
import os
import pathlib
import re
import sqlite3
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
OUT = REPO / "design" / "breadth"
ROWS = CORPORA / "derived" / "breadth-rows.json"
T_PREV, T0, T_MID, NOW = "2022-12-01", "2024-12-01", "2025-12-01", "2026-12-01"
OLD_CLICKS = CORPORA / "refs" / "clickstream-history" / "clickstream-enwiki-2024-11.tsv.gz"
HN_CACHE = CORPORA / "derived" / "hn-counts.json"
HN_WINDOWS = {"prev": (T_PREV, T0), "y1": (T0, T_MID), "y2": (T_MID, NOW)}
HN_SPACING = 0.4                               # seconds between requests, all threads: 9,000 an hour

AUDIENCE_WEIGHTS = {"general": 1.0, "between": 0.5}   # specialist sources only break ties
ATTEST = {"arxiv": 10, "dblp": 10, "kernel": 10, "families": S.SOME[2]}
TIDE_FLOOR = {"wiki": 200, "hn": 20}           # counts at T0 that make an answer part of a source's tide
DRIFT_FLOOR = {"wiki": 300, "hn": 20}          # the larger side of a drift must be at least this
DRIFT_FACTOR = 2                               # against the source's tide
BURST, BURST_FLOOR = 3, 20                     # hn mentions in the last 12 months vs the 12 before
GAP = 2                                        # tiers between the bank and the evidence tier that make a flag
TIERS = S.TIERS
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
  phrase nobody writes.
- Only this answer: no queries for related things, its maker, its successor or its family.
- A context word is a single word with no spaces, and is not a word of the phrase.
- A number, or a name of one or two characters, never takes a context word (they turn up in every text: "300"
  next to "http" is mostly "300 ms", and "a" next to "dns" is every sentence). Write the adjacent words people put
  around it instead ("http 402", "402 error", "status 402", "a record", "mx record"); for these, up to 4 queries.
- If nothing people write would find it, give [].

Also give "_context": the one lowercase word that best marks a text as being about this category.

Reply with JSON only: {{"_context": "word", "<answer name exactly as given>": ["query", ...], ...}}, one key per answer.

Answers (name | aliases):
{answers}
"""


# ---------------------------------------------------------------- progress for the status line

JOB_STATUS = pathlib.Path("~/.claude/job-status").expanduser() / f"{os.getpid()}.json"


def job_status(stage: str, done: int | None = None, total: int | None = None) -> None:
    """Tell the Claude Code status line where this run is (its background-jobs line reads
    ~/.claude/job-status/<pid>.json): a stage name, and done/total only where the total is really known."""
    rec: dict = {"pid": os.getpid(), "name": "breadth pilot", "stage": stage}
    if total:
        rec.update(done=done or 0, total=total)
    JOB_STATUS.parent.mkdir(parents=True, exist_ok=True)
    tmp = JOB_STATUS.with_name(JOB_STATUS.name + ".part")
    tmp.write_text(json.dumps(rec))
    tmp.replace(JOB_STATUS)


# ---------------------------------------------------------------- evidence queries (lean Sonnet calls, cached)

def needs_context(phrase: str, words: set[str]) -> bool:
    return " " not in phrase and (len(phrase) <= 3 or phrase in words)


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
    path = HERE / "runs" / cid / "evidence-queries.json"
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
        names = {a["name"] for a in part}
        enforce("_context" not in names, f"{cid}: an answer is named _context")

        def validate(obj, names=names):
            if not isinstance(obj, dict) or set(obj) != names | {"_context"}:
                got = set(obj) if isinstance(obj, dict) else set()
                raise ValueError(f"keys must be \"_context\" and exactly the {len(names)} answer names; missing "
                                 f"{sorted(names - got)[:5]}, unknown {sorted(got - names - {'_context'})[:5]}")
            ctx = obj["_context"]
            if not isinstance(ctx, str) or not re.fullmatch(r"[a-z][a-z0-9-]{2,}", ctx):
                raise ValueError(f"\"_context\" must be one lowercase word, got {ctx!r}")
            out = {}
            for n in names:
                if not isinstance(obj[n], list) or len(obj[n]) > 4:
                    raise ValueError(f"{n!r}: give a list of at most 4 queries")
                qs = []
                for q in obj[n]:
                    p, c = parse_query(n, q)
                    if re.fullmatch(r"[\d.]+", p) or len(p) <= 2:
                        raise ValueError(f"{n!r}: {q!r} is a bare number or a one- or two-character name; write the "
                                         f"words people put around it (\"http 402\", \"a record\"), with no context word")
                    if c is None and needs_context(p, words) and p != ctx:
                        c = ctx  # a bare dictionary word or short name never counts alone
                    if [p, c] not in qs and not (c is None and needs_context(p, words)):
                        qs.append([p, c])
                out[n] = qs
            return out

        text = PROMPT.format(prompt=b["prompt"], scope=scope or "(none)", answers="\n".join(
            " | ".join([a["name"], *a["aliases"]]) for a in part))
        print(f"  {cid}: asking Sonnet for evidence queries of {len(part)} answers...", flush=True)
        have.update(llm.call("sonnet", text, validate, log=HERE / "runs" / cid / "logs" / "evidence-queries.log"))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(have, indent=1, ensure_ascii=False) + "\n")
    return {a["name"]: [(p, c) for p, c in have[a["name"]]] for a in answers}


# ---------------------------------------------------------------- Hacker News (Algolia search API, cached)

def ts(day: str) -> int:
    return int(datetime.datetime.fromisoformat(day).replace(tzinfo=datetime.timezone.utc).timestamp())


class HackerNews:
    """Stories and comments containing an exact phrase (and a context word, when the query has one) in a window.
    Keyless and public; a closed window never changes, so counts are cached for good."""

    def __init__(self) -> None:
        self.cache: dict[str, int] = json.loads(HN_CACHE.read_text()) if HN_CACHE.exists() else {}
        self.lock = threading.Lock()
        self.asked = 0
        self.todo = 0
        self.next = 0.0

    @staticmethod
    def key(q: tuple[str, str | None], window: str) -> str:
        return f"{q[0]} + {q[1]}\t{window}" if q[1] else f"{q[0]}\t{window}"

    def save(self) -> None:
        tmp = HN_CACHE.with_name(HN_CACHE.name + ".part")
        tmp.write_text(json.dumps(self.cache, indent=0, ensure_ascii=False, sort_keys=True) + "\n")
        tmp.replace(HN_CACHE)

    def one(self, q: tuple[str, str | None], window: str) -> None:
        with self.lock:  # one request every HN_SPACING seconds across the pool
            wait = self.next - time.time()
            self.next = max(self.next, time.time()) + HN_SPACING
        if wait > 0:
            time.sleep(wait)
        lo, hi = HN_WINDOWS[window]
        url = "https://hn.algolia.com/api/v1/search?" + urllib.parse.urlencode({
            "query": f'"{q[0]}"' + (f" {q[1]}" if q[1] else ""), "hitsPerPage": 0, "typoTolerance": "false",
            "numericFilters": f"created_at_i>={ts(lo)},created_at_i<{ts(hi)}"})
        req = urllib.request.Request(url, headers={"User-Agent": "corpus-count/0.1"})
        try:
            d = json.load(urllib.request.urlopen(req, timeout=60))
        except urllib.error.HTTPError as e:  # throttled or a server hiccup: wait once; a second failure propagates
            if e.code not in (429, 500, 502, 503):
                raise
            time.sleep(60)
            d = json.load(urllib.request.urlopen(req, timeout=60))
        n = d["nbHits"]
        enforce(isinstance(n, int), f"Hacker News search returned no hit count for {q!r}")
        with self.lock:
            self.cache[self.key(q, window)] = n
            self.asked += 1
            if self.asked % 25 == 0:
                job_status("hacker news", self.asked, self.todo)
            if self.asked % 250 == 0:
                self.save()
                print(f"    hacker news: {self.asked} counts fetched", flush=True)

    def fill(self, queries: set[tuple[str, str | None]]) -> None:
        jobs = [(q, w) for q in sorted(queries, key=str) for w in HN_WINDOWS if self.key(q, w) not in self.cache]
        if not jobs:
            return
        print(f"  hacker news: {len(jobs)} counts to fetch, about {len(jobs) * HN_SPACING / 60:.0f} minutes", flush=True)
        self.todo = len(jobs)
        job_status("hacker news", 0, self.todo)
        try:
            with concurrent.futures.ThreadPoolExecutor(4) as pool:
                list(pool.map(lambda j: self.one(*j), jobs))
        finally:
            self.save()

    def counts(self, queries: list[tuple[str, str | None]]) -> dict[str, int]:
        """Per window, the best single query: one answer's queries overlap in the same comments, so a sum would
        double count, and the API has no OR."""
        return {w: max((self.cache[self.key(q, w)] for q in queries), default=0) for w in HN_WINDOWS}


# ---------------------------------------------------------------- local corpora

class Corpora:
    def __init__(self) -> None:
        db = CORPORA / "index" / "corpora.sqlite"
        enforce(db.exists(), f"no {db}: python3 -I scripts/index-corpora.py dblp|arxiv|kernel ~/nullion-corpora")
        self.con = sqlite3.connect(f"file:{db}?mode=ro", uri=True)

    def count(self, table: str, queries: list[tuple[str, str | None]], where: str = "") -> int:
        if not queries:
            return 0
        q = " OR ".join(f'("{p}" AND "{c}")' if c else f'"{p}"' for p, c in queries)
        return self.con.execute(f"SELECT count(*) FROM {table} WHERE {table} MATCH ? {where}", (q,)).fetchone()[0]

    def of(self, qs: list[tuple[str, str | None]]) -> dict[str, int]:
        return {"arxiv": self.count("arxiv", qs), "arxiv_t0": self.count("arxiv", qs, f"AND created < '{T0}'"),
                "dblp": self.count("dblp", qs, "AND year != ''"),
                "dblp_t0": self.count("dblp", qs, f"AND year != '' AND year <= '{int(T0[:4])}'"),
                "kernel": self.count("kernel", qs)}


def former_titles(titles: set[str]) -> dict[str, str]:
    """Every title that redirects to one of these articles today -> that article. An article renamed since T0
    (Gemini (chatbot) -> Google Gemini) had its T0 traffic under the old name, which is a redirect now; without
    this a rename reads as "no traffic then" and a rise of several tiers."""
    want, out = sorted(titles), {}
    for i in range(0, len(want), 500):  # the redirect table has no index on its target: one scan per 500 titles
        part = want[i:i + 500]
        for target, src in wikilocal.db().execute(
                "SELECT r.title, p.title FROM redirect r JOIN page p ON p.id = r.src "
                f"WHERE p.ns = 0 AND r.title IN ({','.join('?' * len(part))})", part):
            out[src] = target
    return out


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


# ---------------------------------------------------------------- standing and the evidence tier

def percentile(sorted_vals: list[int], v: int) -> float:
    """Mid-rank percentile of v among the pool (ties share one rank), 0-100."""
    return 50 * (bisect.bisect_left(sorted_vals, v) + bisect.bisect_right(sorted_vals, v)) / len(sorted_vals)


def value(r: dict, when: str, s: str) -> int:
    """A source's count for the answer at `when` ('now' or 't0'). A bare-title article may be a namesake (score.py):
    its clicks count for nothing. Sources without history are the same at both times."""
    if s == "wiki":
        return 0 if r["bare"] else r[when]["wiki"]
    return r[when][s] if s in r[when] else r[s]


def standings(rows: list[dict], when: str) -> None:
    """Sets r[when]['standing'] (0-100) and r[when]['spec'] (specialist sources attesting) for the pool `rows`."""
    pool = {s: sorted(value(r, when, s) for r in rows) for s in ("wiki", "hn", "se", "stars")}
    g, m = AUDIENCE_WEIGHTS["general"], AUDIENCE_WEIGHTS["between"]
    for r in rows:
        p = {s: percentile(pool[s], value(r, when, s)) for s in pool}
        r[when]["pct"] = {s: round(p[s]) for s in p}
        r[when]["standing"] = (g * (p["wiki"] + p["hn"]) + m * max(p["se"], p["stars"])) / (2 * g + m)
        r[when]["spec"] = sum(value(r, when, s) >= ATTEST[s] for s in ATTEST)


def evidence_tiers(rows: list[dict], when: str, field: str) -> None:
    """Share matching: order the pool by standing (then specialist attestations) and hand out the bank's own tier
    sizes from the top. A block of exact ties that straddles a boundary takes the deeper tier, never an arbitrary split."""
    bounds = list(itertools.accumulate(sum(r["bank"] == t for r in rows) for t in TIERS))
    key = lambda r: (-r[when]["standing"], -r[when]["spec"])  # noqa: E731
    i = 0
    for _, grp in itertools.groupby(sorted(rows, key=key), key=key):
        block = list(grp)
        i += len(block)
        t = next(t for t, b in zip(TIERS, bounds) if i <= b)
        for r in block:
            r[field] = t


def tides(rows: list[dict]) -> dict[str, float]:
    """How much each general source's counts moved as a whole between T0 and now: the median ratio over answers the
    source saw then. An answer drifts only against this."""
    out = {}
    for s in ("wiki", "hn"):
        ratios = [value(r, "now", s) / value(r, "t0", s) for r in rows if value(r, "t0", s) >= TIDE_FLOOR[s]]
        enforce(len(ratios) >= 30, f"only {len(ratios)} answers had {s} counts at T0: too few to measure its tide")
        out[s] = statistics.median(ratios)
    return out


def drift_cause(r: dict, tide: dict[str, float]) -> str | None:
    """Why the evidence tier moved, when a general audience really changed in that direction; None for a rank shuffle."""
    up = TIERS.index(r["tier"]) < TIERS.index(r["tier0"])
    out = []
    for s in ("wiki", "hn"):
        a, z = value(r, "t0", s), value(r, "now", s)
        expected = a * tide[s]
        if up and z >= DRIFT_FLOOR[s] and z >= DRIFT_FACTOR * expected:
            if s == "wiki" and a == 0:
                out.append(f"wiki: no recorded traffic in 2024-11 under this or a former title, {z:,} now (an article "
                           f"written since, or one too quiet then for the clickstream; not by itself new renown)")
            else:
                out.append(f"{s}: {a:,} -> {z:,} (the source as a whole moved x{tide[s]:.2f})")
        if not up and a >= DRIFT_FLOOR[s] and z * DRIFT_FACTOR <= expected:
            out.append(f"{s}: {a:,} -> {z:,} (the source as a whole moved x{tide[s]:.2f})")
    return "; ".join(out) or None


# ---------------------------------------------------------------- per category

def gather(cid: str, b: dict, answers: list[dict], qs: dict, ev: "S.Evidence", hn: HackerNews, corp: Corpora) -> list[dict]:
    rdir = HERE / "runs" / cid
    J = json.loads((rdir / "familiarity-jev.json").read_text()) if (rdir / "familiarity-jev.json").exists() else {}
    H = json.loads((rdir / "familiarity-haiku.json").read_text()) if (rdir / "familiarity-haiku.json").exists() else {}
    rows = []
    for a in answers:
        e = ev.of(cid, b["prompt"], a)
        j = J.get(a["name"])
        fam = None if j is None else (H[a["name"]]["score"] if j["confidence"] < S.ROUTE_BELOW and a["name"] in H else j["score"])
        q = qs[a["name"]]
        h, c = hn.counts(q), corp.of(q)
        rows.append({"cid": cid, "name": a["name"], "bank": a["bank"], "auto": a["auto"], "fam": fam,
                     "queries": [f"{p} + {x}" if x else p for p, x in q], "title": e["wiki"], "bare": e["bare"],
                     "se": e["se"], "stars": e["stars"], "families": e["families"], "kernel": c["kernel"],
                     "hn_y1": h["y1"], "hn_y2": h["y2"],
                     # The head stays the decision model's call (score.py): marked, so flags on it read as such.
                     "head": a["bank"] == "off-by-one" or (fam is not None and fam >= S.HEAD["npe"]) or (
                         fam is None and a["bank"] == "npe"),
                     "now": {"wiki": e["clicks"], "hn": h["y1"] + h["y2"], "arxiv": c["arxiv"], "dblp": c["dblp"]},
                     "t0": {"wiki": 0, "hn": h["prev"], "arxiv": c["arxiv_t0"], "dblp": c["dblp_t0"]}})
    return rows


def nums(r: dict) -> str:
    v = r["now"]
    return (f"wiki {v['wiki']:,}{'?' if r['bare'] else ''} · hn {v['hn']:,} · se {r['se']:,} · stars {r['stars']:,} · "
            f"papers {v['arxiv'] + v['dblp']:,} · kernel {r['kernel']:,} · distros {r['families']} · "
            f"standing {v['standing']:.0f}")


def gap(r: dict) -> int:
    """Tiers the bank sits deeper than the evidence tier (negative: shallower)."""
    return TIERS.index(r["bank"]) - TIERS.index(r["tier"])


def tag(r: dict) -> str:
    return ("" if r["auto"] else " (confirmed line)") + (" (head: the decision model's call)" if r["head"] else "")


def report(cid: str, b: dict, rows: list[dict], tide: dict[str, float]) -> tuple[str, dict]:
    moved = [r for r in rows if r["tier"] != r["tier0"]]
    for r in moved:
        r["cause"] = drift_cause(r, tide)
    drift = sorted((r for r in moved if r["cause"]), key=lambda r: (-abs(TIERS.index(r["tier"]) - TIERS.index(r["tier0"])), r["name"].lower()))
    burst = sorted((r for r in rows if r["hn_y2"] >= BURST_FLOOR and r["hn_y2"] >= BURST * max(1, r["hn_y1"])), key=lambda r: -r["hn_y2"])
    deeper = sorted((r for r in rows if gap(r) >= GAP), key=lambda r: (-gap(r), -r["now"]["standing"]))
    shallower = sorted((r for r in rows if gap(r) <= -GAP), key=lambda r: (gap(r), r["now"]["standing"]))
    wrong = [r for r in rows if r["now"]["pct"]["wiki"] >= 75 and r["now"]["hn"] == 0 and not r["bare"]]
    loud = sorted((r for r in rows if r["now"]["pct"]["hn"] >= 90 and r["now"]["wiki"] == 0), key=lambda r: -r["now"]["hn"])
    blind = [r for r in rows if not r["queries"]]
    head = [r for r in rows if r["head"]]
    seen = lambda rs: sum(r["now"]["wiki"] > 0 or r["now"]["hn"] > 0 for r in rs)  # noqa: E731
    n = len(rows)
    L = [f"# Breadth pilot: {cid} ({b['prompt']})", "",
         f"Report only. {n} answers (the owner's picks left out). A general audience sees {seen(rows)} of them "
         f"({seen(head)} of the {len(head)} head answers): Wikipedia {sum(r['now']['wiki'] > 0 for r in rows)}, "
         f"Hacker News {sum(r['now']['hn'] > 0 for r in rows)}.",
         f"Bank tier against evidence tier: same {sum(gap(r) == 0 for r in rows)}, one tier apart "
         f"{sum(abs(gap(r)) == 1 for r in rows)}, two or more {len(deeper) + len(shallower)}.", "",
         "| tier | bank today | evidence tier | evidence tier, as of 2024-12 |", "|---|---|---|---|"]
    for t in TIERS:
        L.append(f"| {NAME[t]} | {sum(r['bank'] == t for r in rows)} | {sum(r['tier'] == t for r in rows)} | "
                 f"{sum(r['tier0'] == t for r in rows)} |")
    L += ["", f"## 1. Drift since 2024-12 ({len(drift)}; {len(moved) - len(drift)} more were rank shuffles)", ""]
    for r in drift:
        k = abs(TIERS.index(r["tier"]) - TIERS.index(r["tier0"]))
        L.append(f"- **{r['name']}** ({NAME[r['bank']]} today{tag(r)}): evidence tier {NAME[r['tier0']]} -> "
                 f"{NAME[r['tier']]} ({k} tier{'s' if k > 1 else ''}) — {r['cause']}")
    L += ["", f"## 2. Hacker News bursts: mentions at least tripled in the last 12 months ({len(burst)})", ""]
    for r in burst:
        L.append(f"- **{r['name']}** ({NAME[r['bank']]} today{tag(r)}): {r['t0']['hn']:,} in the two years to 2024-12, "
                 f"then {r['hn_y1']:,}, then {r['hn_y2']:,} — queries {r['queries']}")
    for title, lst in ((f"## 3. Banked deeper than its attention suggests, by {GAP}+ tiers ({len(deeper)})", deeper),
                       (f"## 4. Banked shallower than its attention suggests, by {GAP}+ tiers ({len(shallower)})", shallower)):
        L += ["", title, ""]
        for r in lst[:40]:
            L.append(f"- **{r['name']}**: banked {NAME[r['bank']]}{tag(r)}, evidence tier {NAME[r['tier']]} — {nums(r)}")
        if len(lst) > 40:
            L.append(f"- ... and {len(lst) - 40} more")
    L += ["", f"## 5. High on Wikipedia, absent from Hacker News ({len(wrong)}): a wrong article?", ""]
    for r in wrong:
        L.append(f"- **{r['name']}** — article {r['title']}; {nums(r)}; queries {r['queries']}")
    L += ["", f"## 6. Loud on Hacker News, no Wikipedia traffic ({len(loud)}): no article, or no link", ""]
    for r in loud[:25]:
        L.append(f"- **{r['name']}** ({NAME[r['bank']]} today) — {nums(r)}")
    L += ["", f"## 7. Answers no query can find ({len(blind)}): text sources cannot see them", "",
          ", ".join(r["name"] for r in blind) or "(none)", ""]
    stats = {"n": n, "seen": seen(rows), "head": len(head), "head_seen": seen(head), "same": sum(gap(r) == 0 for r in rows),
             "one": sum(abs(gap(r)) == 1 for r in rows), "deeper": len(deeper), "shallower": len(shallower),
             "drift1": sum(abs(TIERS.index(r["tier"]) - TIERS.index(r["tier0"])) == 1 for r in drift),
             "drift2": sum(abs(TIERS.index(r["tier"]) - TIERS.index(r["tier0"])) >= 2 for r in drift),
             "shuffle": len(moved) - len(drift), "burst": len(burst), "wrong": len(wrong), "blind": len(blind)}
    return "\n".join(L) + "\n", stats


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("ids", nargs="+")
    ap.add_argument("--base", nargs="*", default=[], help="categories of an earlier run, for the pool-sensitivity check")
    a = ap.parse_args()
    ids = a.ids
    enforce(set(a.base) <= set(ids), f"--base must be among the ids: {sorted(set(a.base) - set(ids))}")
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
    hn, corp = HackerNews(), Corpora()
    hn.fill({q for per in qs.values() for lst in per.values() for q in lst})
    job_status("evidence")
    print("loading evidence (clickstream, Stack Exchange, Repology, stars)...", flush=True)
    ev = S.Evidence(ids)
    cats = {cid: gather(cid, banks[cid], answers[cid], qs[cid], ev, hn, corp) for cid in ids}
    rows = [r for rs in cats.values() for r in rs]
    old = old_clicks({r["title"] for r in rows if r["title"]})
    for r in rows:
        if r["title"] and r["now"]["wiki"] > 0:  # an article shared by several answers counts for none, then as now
            r["t0"]["wiki"] = old.get(r["title"], 0)
    sens = None
    if a.base:  # the earlier pool on its own first; the full pool below overwrites the fields it set
        base = [r for r in rows if r["cid"] in a.base]
        standings(base, "now")
        evidence_tiers(base, "now", "tier_base")
    for when, field in (("now", "tier"), ("t0", "tier0")):
        standings(rows, when)
        evidence_tiers(rows, when, field)
    if a.base:
        base = [r for r in rows if r["cid"] in a.base]
        sens = (sum(r["tier"] == r["tier_base"] for r in base),
                sum(abs(TIERS.index(r["tier"]) - TIERS.index(r["tier_base"])) >= 2 for r in base), len(base))
    tide = tides(rows)
    OUT.mkdir(parents=True, exist_ok=True)
    head = ["| category | answers | seen by a general audience | head seen | same tier | one apart | banked deeper 2+ | "
            "banked shallower 2+ | drift: 1 tier | 2+ | rank shuffles | bursts | wrong article? | no query |",
            "|---|---|---|---|---|---|---|---|---|---|---|---|---|---|"]
    tot: dict[str, int] = {}
    for cid, rs in cats.items():
        text, s = report(cid, banks[cid], rs, tide)
        (OUT / f"{cid}.md").write_text(text)
        for k, v in s.items():
            tot[k] = tot.get(k, 0) + v
        head.append(f"| {cid} | {s['n']} | {s['seen'] / s['n']:.0%} | {s['head_seen']} of {s['head']} | {s['same'] / s['n']:.0%} | "
                    f"{s['one'] / s['n']:.0%} | {s['deeper']} | {s['shallower']} | {s['drift1']} | {s['drift2']} | "
                    f"{s['shuffle']} | {s['burst']} | {s['wrong']} | {s['blind']} |")
        print(f"{cid}: same {s['same'] / s['n']:.0%}, 2+ apart {s['deeper'] + s['shallower']}, drift {s['drift1']}+{s['drift2']}, "
              f"bursts {s['burst']}", flush=True)
    n = tot["n"]
    summary = ["# Breadth pilot, second pass: summary", "",
               f"Report only; nothing in the bank moves from it. {len(ids)} categories, {n} answers. Per category: "
               f"`design/breadth/<id>.md`. What the columns mean is in `scripts/bank/breadth-pilot.py`'s docstring.", "",
               f"- A general audience (Wikipedia or Hacker News) sees {tot['seen']} of {n} answers ({tot['seen'] / n:.0%}), "
               f"and {tot['head_seen']} of {tot['head']} head answers.",
               f"- Bank tier against evidence tier: same {tot['same'] / n:.0%}, one tier apart {tot['one'] / n:.0%}, two or "
               f"more {(tot['deeper'] + tot['shallower']) / n:.0%} ({tot['deeper']} banked deeper, {tot['shallower']} shallower).",
               f"- Tides, 2024-12 to now (median over answers each source saw then): Wikipedia x{tide['wiki']:.2f}, "
               f"Hacker News x{tide['hn']:.2f}.",
               f"- Drift against those tides: {tot['drift1']} answers by one tier, {tot['drift2']} by two or more; "
               f"{tot['shuffle']} more evidence tiers changed with no real change behind them (rank shuffles).",
               f"- Hacker News bursts: {tot['burst']}. Possible wrong articles: {tot['wrong']}. Answers no query finds: {tot['blind']}."]
    if sens:
        summary.append(f"- Pool sensitivity: widening the pool from {len(a.base)} categories to {len(ids)} left "
                       f"{sens[0]} of {sens[2]} evidence tiers unchanged ({sens[0] / sens[2]:.0%}); {sens[1]} moved two or more.")
    summary += ["", *head, ""]
    (OUT / "summary.md").write_text("\n".join(summary) + "\n")
    ROWS.write_text(json.dumps(rows, indent=0, ensure_ascii=False) + "\n")
    print("\n".join(summary[4:4 + (7 if sens else 6)]))
    return 0


if __name__ == "__main__":
    sys.exit(main())

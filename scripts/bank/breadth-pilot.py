#!/usr/bin/env python3
"""Breadth pilot (REPORT ONLY, never edits the bank): tier the tail by how many audiences attest an answer, and
backtest how those tiers drifted over two years. Stdlib only.

Usage: python3 -I scripts/bank/breadth-pilot.py <id>...

The idea under test (owner, 2026-12-02): a counted tier means "what share of the audience knows this exists", each
corpus is an audience, and the tier comes from how many audiences attest an answer (breadth), not from one summed
score. The head (Off-by-one, Null pointer exception) stays the decision model's call, as in score.py.

Audiences and their discrete levels (0 none, 1 some, 2 strong):
  general     wiki   readers reaching its Wikipedia article in a month (score.py's Evidence, its thresholds)
              hn     Hacker News stories and comments naming it in the last 24 months (Algolia's search API; the
                     thresholds are linked to wiki's: the same quantiles among answers both sources see)
  in-between  se     Stack Exchange questions on its tag; stars: GitHub stars of its upstream (both from Evidence)
  specialist  arxiv, dblp (papers naming it, cumulative), kernel (kernel doc paragraphs), families (distros packaging it)

Text sources count an answer's evidence phrases: exact phrases people write for it, each unambiguous on its own,
written once per answer by Sonnet (scripts/bank/runs/<id>/evidence-phrases.json; hand edits are kept).

Tail tier by breadth (TAIL_RULE): both general strong -> Null pointer exception; one general strong, or both at least
some -> Memory leak; one general some, or two or more other audiences -> Race condition; else Heisenbug. An in-between
source at strong stands in for one missing general "some" (a tool with 60k stars and no article yet).

Backtest: the same rule with the evidence as it stood on T0 (wiki: the 2024-11 clickstream; hn: the 24 months before
T0; arxiv, dblp: papers up to T0). Stack Exchange, stars, kernel docs and distro families have no history on disk and
are held constant, so the backtest understates drift from them.

Writes design/breadth/<id>.md and design/breadth/summary.md. Caches: Hacker News counts in
~/nullion-corpora/derived/hn-counts.json, the 2024-11 click totals beside the other totals.
"""
import argparse
import concurrent.futures
import datetime
import gzip
import json
import pathlib
import sqlite3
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
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]
import score as S  # noqa: E402  # pyright: ignore[reportMissingImports]
from common import enforce  # noqa: E402  # pyright: ignore[reportMissingImports]  (scripts/sources/common.py)

CORPORA = S.CORPORA
OUT = REPO / "design" / "breadth"
T_PREV, T0, T_MID, NOW = "2022-12-01", "2024-12-01", "2025-12-01", "2026-12-01"
OLD_CLICKS = CORPORA / "refs" / "clickstream-history" / "clickstream-enwiki-2024-11.tsv.gz"
HN_CACHE = CORPORA / "derived" / "hn-counts.json"
HN_WINDOWS = {"prev": (T_PREV, T0), "y1": (T0, T_MID), "y2": (T_MID, NOW)}

GENERAL, BETWEEN, SPECIALIST = ("wiki", "hn"), ("se", "stars"), ("arxiv", "dblp", "kernel", "families")
SOURCES = (*GENERAL, *BETWEEN, *SPECIALIST)
WIKI = (S.SOME[0], S.STRONG[0])                # clicks a month: some, strong (score.py's)
SE = (S.SOME[1], S.STRONG[1])
STARS = (S.STARS["some"], S.STARS["strong"])
ATTEST = {"arxiv": 10, "dblp": 10, "kernel": 10, "families": S.SOME[2]}  # specialist sources only attest (level 1)
MIN_LINK = 50                                  # answers both general sources see, needed to link hn's scale to wiki's
BURST = 3                                      # hn mentions in the last 12 months vs the 12 before
TAIL = ["npe", "leak", "race", "heisenbug"]
NAME = S.HEADINGS

PROMPT = """A trivia category's prompt: "{prompt}"
Scope: {scope}

For each answer below, give the exact phrases people write when they mention it in forum comments, papers or docs. We
count mentions with an exact-phrase search, so a phrase that also means something else poisons the count.

Rules:
- 1 to 3 phrases per answer, lowercase, the most common written form first. Other spellings of the same name count
  ("spinlock", "spin lock").
- Each phrase, searched on its own across computing text, must mean this answer and almost nothing else. When the bare
  name is a common word, a number, three characters or fewer, or shared with something better known, qualify it the
  way people really write it ("rope data structure", "http 402", "402 payment required"). Never invent a qualifier
  nobody writes.
- Only this answer: no phrases for related things, its maker, its successor or its family.
- If no phrase people really write is unambiguous, give [].

Reply with JSON only: {{"<answer name exactly as given>": ["phrase", ...], ...}}, one key per answer.

Answers (name | aliases):
{answers}
"""


# ---------------------------------------------------------------- evidence phrases (one lean Sonnet call per batch)

def phrases_for(cid: str, b: dict, answers: list[dict]) -> dict[str, list[str]]:
    path = HERE / "runs" / cid / "evidence-phrases.json"
    have: dict[str, list[str]] = json.loads(path.read_text()) if path.exists() else {}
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

        def validate(obj, names=names):
            if not isinstance(obj, dict) or set(obj) != names:
                missing, extra = sorted(names - set(obj))[:5], sorted(set(obj) - names)[:5] if isinstance(obj, dict) else []
                raise ValueError(f"keys must be exactly the {len(names)} answer names; missing {missing}, unknown {extra}")
            for n, ps in obj.items():
                if not isinstance(ps, list) or len(ps) > 3:
                    raise ValueError(f"{n!r}: give a list of at most 3 phrases")
                for p in ps:
                    if not isinstance(p, str) or p != p.lower().strip() or not 2 <= len(p) <= 80 or '"' in p:
                        raise ValueError(f"{n!r}: {p!r} must be a lowercase phrase of 2 to 80 characters, no quotes")
                    if " " not in p and len(p) <= 3:
                        raise ValueError(f"{n!r}: {p!r} is too short to be unambiguous alone; qualify it or drop it")
            return obj

        text = PROMPT.format(prompt=b["prompt"], scope=scope or "(none)", answers="\n".join(
            " | ".join([a["name"], *a["aliases"]]) for a in part))
        print(f"  {cid}: asking Sonnet for evidence phrases of {len(part)} answers...", flush=True)
        have.update(llm.call("sonnet", text, validate, log=HERE / "runs" / cid / "logs" / "evidence-phrases.log"))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(have, indent=1, ensure_ascii=False) + "\n")
    return {a["name"]: have[a["name"]] for a in answers}


# ---------------------------------------------------------------- Hacker News (Algolia search API, cached)

def ts(day: str) -> int:
    return int(datetime.datetime.fromisoformat(day).replace(tzinfo=datetime.timezone.utc).timestamp())


class HackerNews:
    """Stories and comments containing an exact phrase in a window. Keyless and public; counts are cached for good
    (a closed window never changes), so a rerun only asks for new phrases."""

    def __init__(self) -> None:
        self.cache: dict[str, int] = json.loads(HN_CACHE.read_text()) if HN_CACHE.exists() else {}
        self.lock = threading.Lock()
        self.asked = 0

    def save(self) -> None:
        tmp = HN_CACHE.with_name(HN_CACHE.name + ".part")
        tmp.write_text(json.dumps(self.cache, indent=0, ensure_ascii=False, sort_keys=True) + "\n")
        tmp.replace(HN_CACHE)

    def one(self, phrase: str, window: str) -> int:
        key = f"{phrase}\t{window}"
        with self.lock:
            if key in self.cache:
                return self.cache[key]
        lo, hi = HN_WINDOWS[window]
        url = "https://hn.algolia.com/api/v1/search?" + urllib.parse.urlencode({
            "query": f'"{phrase}"', "hitsPerPage": 0, "typoTolerance": "false",
            "numericFilters": f"created_at_i>={ts(lo)},created_at_i<{ts(hi)}"})
        req = urllib.request.Request(url, headers={"User-Agent": "corpus-count/0.1"})
        try:
            d = json.load(urllib.request.urlopen(req, timeout=60))
        except urllib.error.HTTPError as e:  # throttled or a server hiccup: wait once; a second failure propagates
            if e.code not in (429, 500, 502, 503):
                raise
            time.sleep(30)
            d = json.load(urllib.request.urlopen(req, timeout=60))
        n = d["nbHits"]
        enforce(isinstance(n, int), f"Hacker News search returned no hit count for {phrase!r}")
        with self.lock:
            self.cache[key] = n
            self.asked += 1
            if self.asked % 100 == 0:
                self.save()
                print(f"    hacker news: {self.asked} counts fetched", flush=True)
        time.sleep(0.2)
        return n

    def fill(self, phrases: set[str]) -> None:
        jobs = [(p, w) for p in sorted(phrases) for w in HN_WINDOWS if f"{p}\t{w}" not in self.cache]
        if not jobs:
            return
        print(f"  hacker news: {len(jobs)} counts to fetch ({len(phrases)} phrases x {len(HN_WINDOWS)} windows)", flush=True)
        try:
            with concurrent.futures.ThreadPoolExecutor(3) as pool:
                list(pool.map(lambda j: self.one(*j), jobs))
        finally:
            self.save()

    def counts(self, phrases: list[str]) -> dict[str, int]:
        """Per window, the best single phrase: phrases of one answer overlap in the same comments, so a sum would
        double count and the API has no OR."""
        return {w: max((self.cache[f"{p}\t{w}"] for p in phrases), default=0) for w in HN_WINDOWS}


# ---------------------------------------------------------------- local corpora

class Corpora:
    def __init__(self) -> None:
        db = CORPORA / "index" / "corpora.sqlite"
        enforce(db.exists(), f"no {db}: python3 -I scripts/index-corpora.py dblp|arxiv|kernel ~/nullion-corpora")
        self.con = sqlite3.connect(f"file:{db}?mode=ro", uri=True)

    def count(self, table: str, phrases: list[str], where: str = "") -> int:
        if not phrases:
            return 0
        q = " OR ".join('"' + p.replace('"', '""') + '"' for p in phrases)
        return self.con.execute(f"SELECT count(*) FROM {table} WHERE {table} MATCH ? {where}", (q,)).fetchone()[0]

    def of(self, phrases: list[str]) -> dict[str, int]:
        return {"arxiv": self.count("arxiv", phrases), "arxiv_t0": self.count("arxiv", phrases, f"AND created < '{T0}'"),
                "dblp": self.count("dblp", phrases, "AND year != ''"),
                "dblp_t0": self.count("dblp", phrases, f"AND year != '' AND year <= '{int(T0[:4])}'"),
                "kernel": self.count("kernel", phrases)}


def old_clicks(titles: set[str]) -> dict[str, int]:
    """Monthly clicks per title in the T0 clickstream (2024-11), summed once into a totals file like score.py's."""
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
    out = {}
    with gzip.open(cache, "rt") as f:
        for line in f:
            t, _, n = line.rstrip("\n").partition("\t")
            if t in titles:
                out[t] = int(n)
    return out


# ---------------------------------------------------------------- levels and the breadth rule

def level(x: int, cuts: tuple[int, int]) -> int:
    return 2 if x >= cuts[1] else 1 if x >= cuts[0] else 0


def levels(r: dict, when: str, hn_cuts: tuple[int, int]) -> dict[str, int]:
    """when: 'now' or 't0'. A bare-title article may be a namesake (score.py), so it never counts as strong."""
    v = r[when]
    wiki = level(v["wiki"], WIKI)
    return {"wiki": min(wiki, 1) if r["bare"] else wiki, "hn": level(v["hn"], hn_cuts), "se": level(r["se"], SE),
            "stars": level(r["stars"], STARS), "arxiv": int(v["arxiv"] >= ATTEST["arxiv"]),
            "dblp": int(v["dblp"] >= ATTEST["dblp"]), "kernel": int(r["kernel"] >= ATTEST["kernel"]),
            "families": int(r["families"] >= ATTEST["families"])}


def tail_tier(lv: dict[str, int]) -> str:
    """TAIL_RULE (see the module docstring)."""
    g = sorted((lv[s] for s in GENERAL), reverse=True)
    if g[1] == 0 and any(lv[s] == 2 for s in BETWEEN):
        g = sorted((g[0], 1), reverse=True)
    others = sum(lv[s] >= 1 for s in (*BETWEEN, *SPECIALIST))
    if g == [2, 2]:
        return "npe"
    if g[0] == 2 or g[1] >= 1:
        return "leak"
    if g[0] == 1 or others >= 2:
        return "race"
    return "heisenbug"


def link_hn(rows: list[dict]) -> tuple[int, int]:
    """Hacker News cut-offs that are as generous as Wikipedia's: among answers both sources see, the hn counts at the
    quantiles where wiki's cut-offs fall (equipercentile linking; no labels involved)."""
    both = [r for r in rows if r["now"]["wiki"] > 0 and not r["bare"] and r["now"]["hn"] > 0]
    enforce(len(both) >= MIN_LINK, f"only {len(both)} answers are seen by both Wikipedia and Hacker News; "
                                   f"{MIN_LINK} are needed to link their scales (run more categories together)")
    hn = sorted(r["now"]["hn"] for r in both)
    cuts = []
    for c in WIKI:
        q = sum(r["now"]["wiki"] < c for r in both) / len(both)
        cuts.append(max(1, hn[min(len(hn) - 1, int(q * len(hn)))]))
    enforce(cuts[0] < cuts[1], f"linked Hacker News cut-offs are not increasing: {cuts}")
    return cuts[0], cuts[1]


# ---------------------------------------------------------------- per category

def gather(cid: str, ev: "S.Evidence", hn: HackerNews, corp: Corpora) -> tuple[dict, list[dict]]:
    b = pipeline.parse_bank(pipeline.bank_path(cid))
    answers = [{**a, "bank": S.HEADING_TIER[h]} for h, lst in b["tiers"].items() if h in S.HEADING_TIER for a in lst]
    enforce(bool(answers), f"{cid} has no tiered answers")
    ph = phrases_for(cid, b, answers)
    hn.fill({p for ps in ph.values() for p in ps})
    rdir = HERE / "runs" / cid
    J = json.loads((rdir / "familiarity-jev.json").read_text()) if (rdir / "familiarity-jev.json").exists() else {}
    H = json.loads((rdir / "familiarity-haiku.json").read_text()) if (rdir / "familiarity-haiku.json").exists() else {}
    rows = []
    for a in answers:
        e = ev.of(cid, b["prompt"], a)
        j = J.get(a["name"])
        fam = None if j is None else (H[a["name"]]["score"] if j["confidence"] < S.ROUTE_BELOW and a["name"] in H else j["score"])
        h, c = hn.counts(ph[a["name"]]), corp.of(ph[a["name"]])
        rows.append({"cid": cid, "name": a["name"], "bank": a["bank"], "auto": a["auto"], "fam": fam,
                     "phrases": ph[a["name"]], "title": e["wiki"], "bare": e["bare"], "se": e["se"], "stars": e["stars"],
                     "families": e["families"], "kernel": c["kernel"], "hn_y1": h["y1"], "hn_y2": h["y2"],
                     "now": {"wiki": e["clicks"], "hn": h["y1"] + h["y2"], "arxiv": c["arxiv"], "dblp": c["dblp"]},
                     "t0": {"wiki": 0, "hn": h["prev"], "arxiv": c["arxiv_t0"], "dblp": c["dblp_t0"]}})
    return b, rows


def judge(rows: list[dict], hn_cuts: tuple[int, int]) -> None:
    for r in rows:
        # The head stays the decision model's call: familiarity at or above the head bar, an Off-by-one (a category
        # with nothing above the bar gets its top two there), or a head answer with no cached familiarity.
        r["head"] = r["bank"] == "off-by-one" or (r["fam"] is not None and r["fam"] >= S.HEAD["npe"]) or (
            r["fam"] is None and r["bank"] == "npe")
        r["lv"], r["lv0"] = levels(r, "now", hn_cuts), levels(r, "t0", hn_cuts)
        r["tier"], r["tier0"] = tail_tier(r["lv"]), tail_tier(r["lv0"])
        r["burst"] = r["hn_y2"] >= hn_cuts[0] and r["hn_y2"] >= BURST * max(1, r["hn_y1"])


def nums(r: dict, when: str = "now") -> str:
    v = r[when]
    s = f"wiki {v['wiki']:,}{'?' if r['bare'] else ''} · hn {v['hn']:,} · arXiv {v['arxiv']:,} · dblp {v['dblp']:,}"
    if when == "now":
        s += f" · se {r['se']:,} · stars {r['stars']:,} · kernel {r['kernel']:,} · distros {r['families']}"
    return s


def cause(r: dict) -> str:
    """Why the backtest tier moved: which audience's level changed, and whether the world changed or our view did."""
    out = []
    for s in ("wiki", "hn", "arxiv", "dblp"):
        if r["lv"][s] == r["lv0"][s]:
            continue
        a, z = r["t0"][s], r["now"][s]
        if s == "wiki" and a == 0:
            out.append(f"wiki: no article traffic in 2024-11, {z:,} now (a new or newly linked article: check)")
        else:
            out.append(f"{s}: {a:,} -> {z:,}")
    return "; ".join(out)


def step(a: str, b: str) -> int:
    """Tiers between two tail tiers (signed; callers take its size)."""
    return TAIL.index(a) - TAIL.index(b)


def report(cid: str, b: dict, rows: list[dict], hn_cuts: tuple[int, int]) -> tuple[str, dict]:
    tail = [r for r in rows if not r["head"]]
    head = [r for r in rows if r["head"]]
    order = S.TIERS
    moved = sorted((r for r in tail if r["tier"] != r["bank"]),
                   key=lambda r: (-abs(order.index(r["tier"]) - order.index(r["bank"])), order.index(r["tier"]), r["name"].lower()))
    drift = sorted((r for r in tail if r["tier"] != r["tier0"]),
                   key=lambda r: (-abs(step(r["tier"], r["tier0"])), r["name"].lower()))
    split = [r for r in tail if abs(r["lv"]["wiki"] - r["lv"]["hn"]) == 2]
    unseen = [r for r in head if r["lv"]["wiki"] == 0 and r["lv"]["hn"] == 0]
    burst = [r for r in rows if r["burst"]]
    blind = [r for r in rows if not r["phrases"]]
    L = [f"# Breadth pilot: {cid} ({b['prompt']})", "",
         f"Report only. {len(rows)} answers (the owner's picks left out): {len(head)} in the head (the decision model's "
         f"call, untouched), {len(tail)} in the tail, tiered here by how many audiences attest them.",
         f"Cut-offs: wiki {WIKI[0]:,} / {WIKI[1]:,} clicks a month (some / strong); hn {hn_cuts[0]} / {hn_cuts[1]} mentions "
         f"in 24 months (linked to wiki's); se {SE[0]} / {SE[1]} questions; stars {STARS[0]:,} / {STARS[1]:,}; "
         f"specialist sources attest at arXiv {ATTEST['arxiv']}, dblp {ATTEST['dblp']}, kernel {ATTEST['kernel']}, "
         f"distro families {ATTEST['families']}.", "",
         "| tail tier | bank today | by breadth | by breadth, as of 2024-12 |", "|---|---|---|---|"]
    for t in TAIL:
        L.append(f"| {NAME[t]} | {sum(r['bank'] == t for r in tail)} | {sum(r['tier'] == t for r in tail)} | "
                 f"{sum(r['tier0'] == t for r in tail)} |")
    L += ["", f"## 1. Tail answers breadth would move ({len(moved)} of {len(tail)}), biggest moves first", ""]
    for r in moved[:80]:
        L.append(f"- **{r['name']}**: {NAME[r['bank']]} -> {NAME[r['tier']]}{'' if r['auto'] else ' (confirmed line: would only be reported)'}"
                 f" — {nums(r)}")
    if len(moved) > 80:
        L.append(f"- ... and {len(moved) - 80} more")
    L += ["", f"## 2. Backtest: tail tiers that drifted between 2024-12 and now ({len(drift)})", ""]
    for r in drift:
        L.append(f"- **{r['name']}**: {NAME[r['tier0']]} -> {NAME[r['tier']]} ({abs(step(r['tier'], r['tier0']))} "
                 f"tier{'s' if abs(step(r['tier'], r['tier0'])) > 1 else ''}) — {cause(r)}")
    L += ["", f"## 3. Hacker News bursts: mentions at least tripled in the last 12 months ({len(burst)})", ""]
    for r in sorted(burst, key=lambda r: -r["hn_y2"]):
        L.append(f"- **{r['name']}** ({NAME[r['bank']]} today): {r['t0']['hn']:,} in the two years to 2024-12, then "
                 f"{r['hn_y1']:,}, then {r['hn_y2']:,} — phrases {r['phrases']}")
    L += ["", f"## 4. The two general audiences disagree outright ({len(split)}): a namesake or a missing link?", ""]
    for r in split:
        L.append(f"- **{r['name']}** — {nums(r)} — article {r['title'] or 'none'}; phrases {r['phrases']}")
    L += ["", f"## 5. Head answers neither general audience attests ({len(unseen)} of {len(head)})", ""]
    for r in sorted(unseen, key=lambda r: -(r["fam"] or 0)):
        L.append(f"- **{r['name']}** ({NAME[r['bank']]}, familiarity {'none cached' if r['fam'] is None else format(r['fam'], '.1f')})"
                 f" — {nums(r)}")
    L += ["", f"## 6. Answers with no unambiguous phrase ({len(blind)}): text sources cannot see them", "",
          ", ".join(r["name"] for r in blind) or "(none)", ""]
    stats = {"answers": len(rows), "tail": len(tail), "moved": len(moved),
             "moved2": sum(abs(order.index(r["tier"]) - order.index(r["bank"])) >= 2 for r in moved),
             "drift1": sum(abs(step(r["tier"], r["tier0"])) == 1 for r in drift),
             "drift2": sum(abs(step(r["tier"], r["tier0"])) >= 2 for r in drift),
             "burst": len(burst), "split": len(split), "unseen": len(unseen), "head": len(head), "blind": len(blind),
             **{f"bank_{t}": sum(r["bank"] == t for r in tail) for t in TAIL},
             **{f"new_{t}": sum(r["tier"] == t for r in tail) for t in TAIL}}
    return "\n".join(L) + "\n", stats


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("ids", nargs="+")
    ids = ap.parse_args().ids
    print("loading evidence (clickstream, Stack Exchange, Repology, stars)...", flush=True)
    ev, hn, corp = S.Evidence(ids), HackerNews(), Corpora()
    cats = {cid: gather(cid, ev, hn, corp) for cid in ids}
    rows = [r for _, rs in cats.values() for r in rs]
    old = old_clicks({r["title"] for r in rows if r["title"]})
    for r in rows:
        if r["title"] and r["now"]["wiki"] > 0:  # an article shared by several answers counts for none, then as now
            r["t0"]["wiki"] = old.get(r["title"], 0)
    hn_cuts = link_hn(rows)
    judge(rows, hn_cuts)
    OUT.mkdir(parents=True, exist_ok=True)
    summary = ["# Breadth pilot: summary", "", f"Report only. Hacker News cut-offs linked to Wikipedia's: {hn_cuts[0]} / "
               f"{hn_cuts[1]} mentions in 24 months. Per category: `design/breadth/<id>.md`.", "",
               "| category | answers | tail | breadth would move | by 2+ tiers | drifted since 2024-12: 1 tier | 2+ tiers | "
               "bursts | general audiences split | head unseen | no phrase |", "|---|---|---|---|---|---|---|---|---|---|---|"]
    for cid, (b, rs) in cats.items():
        text, s = report(cid, b, rs, hn_cuts)
        (OUT / f"{cid}.md").write_text(text)
        summary.append(f"| {cid} | {s['answers']} | {s['tail']} | {s['moved']} | {s['moved2']} | {s['drift1']} | {s['drift2']} | "
                       f"{s['burst']} | {s['split']} | {s['unseen']} of {s['head']} | {s['blind']} |")
        print(f"{cid}: tail {s['tail']}, breadth would move {s['moved']} ({s['moved2']} by 2+), drifted {s['drift1']} + "
              f"{s['drift2']} (2+), bursts {s['burst']}", flush=True)
    (OUT / "summary.md").write_text("\n".join(summary) + "\n")
    (OUT / "rows.json").write_text(json.dumps(rows, indent=0, ensure_ascii=False) + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())

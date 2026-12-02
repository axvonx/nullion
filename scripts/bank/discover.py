#!/usr/bin/env python3
"""Mine candidate categories from structured data, before any LLM brainstorms (docs/review-sheets.md, "phases").

Why: six agents asked to "think of 20 categories" converged on the same salient ideas (HTTP header, message broker and
infrastructure-as-code three times each), leaned to systems and dev tools, and proposed duplicates of published
banks. Mining first makes breadth and novelty measured, not guessed: agents then judge and write up mined
candidates instead of free-associating.

  python3 -I scripts/bank/discover.py [--out design/discover/<date>] [--jobs 8]

Steps (stdlib, local data only, no network, no LLM):
  1. The breadth grid is the ACM Computing Classification System 2012 (~/nullion-corpora/ccs/ccs2012.xml,
     `fetch-corpora.py ccs`). Each concept's label is searched in the local Wikipedia category index; extra roots
     (EXTRA_ROOTS: culture, history, people, theory) are walked two levels down.
  2. Each Wikipedia category in the size range is scored: members (its articles and its subcategories' articles),
     head (the 5th-most-clicked member in the clickstream month: can an ordinary player open it?), named (share of
     members that look like names rather than concepts: the bank wants named kinds), novelty (share of members no
     published category already accepts, `overlap.answer_index`).
  3. Every published category is placed on the grid through the Wikipedia categories it covers, so the report shows
     where the bank is thick and where it is empty.
Writes <out>.json (every scored candidate) and <out>.md (the grid, then the shortlist, best first).
"""
import argparse
import collections
import datetime
import gzip
import json
import math
import pathlib
import re
import sys
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import overlap  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal  # noqa: E402  # pyright: ignore[reportMissingImports]

CORPORA = pathlib.Path.home() / "nullion-corpora"
CCS = CORPORA / "ccs" / "ccs2012.xml"
CLICKS = CORPORA / "derived" / "clickstream-enwiki-2026-10-totals.tsv.gz"
WORDS = pathlib.Path("/usr/share/dict/words")

MIN_MEMBERS, MAX_MEMBERS = 25, 2000
SHORTLIST = dict(min_members=30, min_named=0.45, max_covered=0.30, min_head=500)
# Wikipedia categories that sort or group rather than name a kind of thing.
NOT_A_KIND = re.compile(r"\b(by|stubs|lists?|templates|organi[sz]ations|journals|conferences|websites|companies|"
                        r"people|alumni|employees|fellows|in fiction|works|books|films|images|redirects|articles|"
                        r"wikipedia|navigational|terminology|concepts|theory|theories|history)\b", re.I)
# Roots outside the CCS's research taxonomy: culture, history, people, theory the CCS splits too finely.
EXTRA_ROOTS = ["Computing culture", "Hacker culture", "Internet culture", "Video game culture", "History of computing",
               "Computer science awards", "Computer scientists", "Computer programmers", "Women computer scientists",
               "Theoretical computer science", "Graph theory", "Combinatorics on words", "Cellular automata",
               "Formal languages", "Type theory", "Logic in computer science", "Information theory",
               "Coding theory", "Esoteric programming languages", "Computer humour", "Internet memes",
               "Video game consoles", "Computing and society", "Demoscene", "Computer security", "Cryptography"]
# A candidate must sit under one of these within RELEVANCE_DEPTH parent hops: a label search ("Authorization" ->
# "Artist authors") and the culture roots (-> "American models", wrestling shows) otherwise drift out of computing.
COMPUTING_ROOTS = {"Computing", "Computer_science", "Theoretical_computer_science", "Computer_programming", "Software",
                   "Computer_hardware", "Computer_engineering", "Information_technology", "Cryptography",
                   "Computer_security", "Computer_networking", "Internet_protocols", "Discrete_mathematics",
                   "Mathematical_logic", "Algorithms", "Data_management", "Artificial_intelligence",
                   "History_of_computing", "Video_game_platforms", "Electronic_design"}
RELEVANCE_DEPTH = 4
ROOT_ONLY_DEPTH = 2
PER_AREA = 15  # shortlist: the best N per CCS top-level area (breadth by construction, not by raw popularity)
MAINTENANCE = re.compile(r"Commons|Wikipedia|Wikidata|[Cc]ategor(y|ies)_|[Aa]rticles|TOC|maint|_by_|Pages_|Redirects")
# Members marked as media: a category that is mostly games, films or musicians is pop culture, not computing trivia.
MEDIA = re.compile(r"\((\d{4} )?(video game|film|TV series|novel|album|song|band|musician|actor|actress|footballer|"
                   r"comics|manga|anime|soundtrack|web series|game show)\)$")
MAX_MEDIA = 0.10


def parents(cat: str) -> list[str]:
    """Visible parent categories of a category (underscored titles), maintenance categories left out."""
    rows = wikilocal.db().execute(
        "SELECT lt.title FROM page p JOIN cl ON cl.page = p.id AND cl.type = 'subcat' JOIN lt ON lt.id = cl.cat "
        "WHERE p.title = ? AND p.ns = 14", (cat,))
    return [t for (t,) in rows if not MAINTENANCE.search(t)]


def under_computing(cat: str, depth: int = RELEVANCE_DEPTH) -> str | None:
    """The computing root a category reaches going up (breadth-first, at most `depth` hops), or None."""
    start = cat.removeprefix("Category:").replace(" ", "_")
    seen, frontier = {start}, [start]
    for _ in range(depth):
        if hit := next((c for c in frontier if c in COMPUTING_ROOTS), None):
            return hit
        nxt = []
        for c in frontier:
            for p in parents(c):
                if p not in seen and len(seen) < 400:
                    seen.add(p)
                    nxt.append(p)
        frontier = nxt
    return next((c for c in frontier if c in COMPUTING_ROOTS), None)


def ccs_nodes(path: pathlib.Path = CCS) -> dict[str, dict]:
    """id -> {label, parent, path (labels from the top)}. Fails loudly if the file is missing or malformed."""
    if not path.exists():
        raise SystemExit(f"no {path}: python3 -I scripts/fetch-corpora.py ccs")
    ns = {"rdf": "http://www.w3.org/1999/02/22-rdf-syntax-ns#", "skos": "http://www.w3.org/2004/02/skos/core#"}
    about = "{%s}about" % ns["rdf"]
    res = "{%s}resource" % ns["rdf"]
    nodes = {}
    for c in ET.parse(path).getroot().findall("skos:Concept", ns):
        label = c.find("skos:prefLabel", ns)
        broader = c.find("skos:broader", ns)
        nodes[c.get(about)] = {"label": label.text if label is not None else "", "parent": broader.get(res) if broader is not None else None}
    if len(nodes) < 1000:
        raise SystemExit(f"{path}: only {len(nodes)} concepts parsed; expected ~2,100")
    for n in nodes.values():
        p, chain = n, []
        while p is not None:
            chain.append(p["label"])
            p = nodes.get(p["parent"]) if p["parent"] else None
        n["path"] = list(reversed(chain))
    return nodes


def common_words(path: pathlib.Path = WORDS) -> set[str]:
    """Lowercase dictionary words (capitalised entries are proper nouns, so they are left out)."""
    if not path.exists():
        raise SystemExit(f"no {path}: the named-kind heuristic needs a word list")
    return {w for w in path.read_text().split() if w.islower()}


def looks_named(title: str, words: set[str]) -> bool:
    """A name (Petersen graph, Rule 110, Dijkstra's algorithm, Quicksort) rather than a concept (Graph coloring)."""
    t = re.sub(r"\s*\(.*?\)$", "", title)
    if re.search(r"[0-9]|'s\b|’s\b", t) or re.search(r"[A-Z]", t[1:]):
        return True
    first = re.split(r"[\s\-–]", t, maxsplit=1)[0].lower()
    return first not in words and first.removesuffix("s") not in words


def clicks() -> dict[str, int]:
    if not CLICKS.exists():
        raise SystemExit(f"no {CLICKS}: the head-strength signal needs the clickstream totals")
    out = {}
    with gzip.open(CLICKS, "rt") as f:
        for line in f:
            t, _, n = line.rstrip("\n").partition("\t")
            out[t.replace("_", " ")] = int(n)
    return out


def key(title: str) -> str:
    return re.sub(r"\s*\(.*?\)$", "", title).strip().lower()


def score(cat: str, pages: list[str], idx: dict, clk: dict, words: set[str]) -> dict:
    n = len(pages)
    cl = sorted(((clk.get(p, 0), p) for p in pages), reverse=True)
    covered = [p for p in pages if key(p) in idx or p.lower() in idx]
    by_bank = collections.Counter(c for p in covered for c in (idx.get(key(p)) or idx.get(p.lower()) or ()))
    return {"category": cat, "members": n, "head": cl[min(4, n - 1)][0] if n else 0,
            "named": round(sum(looks_named(p, words) for p in pages) / n, 2) if n else 0,
            "covered": round(len(covered) / n, 2) if n else 0,
            "covered_by": by_bank.most_common(3), "top": [p for _, p in cl[:10]]}


def mine(jobs: int) -> tuple[dict, list[dict]]:
    nodes = ccs_nodes()
    idx = overlap.answer_index()
    clk, words = clicks(), common_words()
    found: dict[str, set[str]] = collections.defaultdict(set)  # wikipedia category -> CCS paths (or root labels)

    def search(nid: str):
        lab = nodes[nid]["label"]
        return nid, [c for c, n in wikilocal.search_categories(lab, limit=4) if n >= 5]

    with ThreadPoolExecutor(jobs) as ex:
        for nid, cats in ex.map(search, list(nodes)):
            for c in cats:
                found[c].add(" › ".join(nodes[nid]["path"][:3]))
    for root in EXTRA_ROOTS:
        frontier = ["Category:" + root]
        for level in range(3):
            nxt = []
            for c in frontier:
                if c in found and level > 0:
                    continue
                found[c].add(f"(root) {root}")
                pages, subs = wikilocal.members(c)
                if level == 0 and not pages and not subs:
                    raise SystemExit(f"EXTRA_ROOTS: no Wikipedia category {root!r} (a typo?)")
                nxt += subs
            frontier = nxt

    def one(cat: str):
        if NOT_A_KIND.search(cat.removeprefix("Category:")):
            return None
        pages, _ = wikilocal.members(cat)
        if not MIN_MEMBERS <= len(pages) <= MAX_MEMBERS:
            return None
        if sum(bool(MEDIA.search(p)) for p in pages) / len(pages) > MAX_MEDIA:
            return None
        # Found only from a culture/people root: it must sit close to computing (YouTubers, Otaku drift in at 4 hops).
        only_roots = all(p.startswith("(root)") for p in found[cat])
        root = under_computing(cat, ROOT_ONLY_DEPTH if only_roots else RELEVANCE_DEPTH)
        if root is None:
            return None
        s = score(cat.removeprefix("Category:"), pages, idx, clk, words)
        s["ccs"] = sorted(found[cat])
        s["root"] = root
        return s

    with ThreadPoolExecutor(jobs) as ex:
        scored = [s for s in ex.map(one, list(found)) if s]
    return nodes, scored


def shortlist(scored: list[dict]) -> list[dict]:
    """Named kinds the bank doesn't have, with a head an ordinary player can open; best head x depth first.
    Near-identical categories (same top members) are kept once."""
    keep = [s for s in scored if s["members"] >= SHORTLIST["min_members"] and s["named"] >= SHORTLIST["min_named"]
            and s["covered"] <= SHORTLIST["max_covered"] and s["head"] >= SHORTLIST["min_head"]]
    keep.sort(key=lambda s: -rank(s))
    out, seen, per = [], [], collections.Counter()
    for s in keep:
        tops = set(s["top"][:6])
        if any(len(tops & t) >= 3 for t in seen):
            continue
        a = area(s)
        if per[a] >= PER_AREA:
            continue
        per[a] += 1
        seen.append(tops)
        s["area"] = a
        out.append(s)
    out.sort(key=lambda s: (s["area"], -rank(s)))
    return out


def rank(s: dict) -> float:
    # Head is log-scaled and capped: past ~20k clicks/month for the 5th member, fame says nothing more about play.
    return math.log10(min(s["head"], 20000) + 1) * math.log10(min(s["members"], 400)) * (1 - s["covered"]) * s["named"]


def area(s: dict) -> str:
    """The candidate's main CCS top-level area (the first by path), or the root it was found from."""
    ccs = sorted(p.split(" › ")[0] for p in s["ccs"] if not p.startswith("(root)"))
    if ccs:
        return collections.Counter(ccs).most_common(1)[0][0]
    return "(root) " + s["ccs"][0].removeprefix("(root) ")


def grid(nodes: dict, scored: list[dict]) -> dict[str, dict]:
    """Per CCS top-level area: published categories placed there (through the Wikipedia categories they cover at
    least 30% of, or 10+ members of) and shortlisted candidates."""
    tops = sorted({n["path"][0] for n in nodes.values()})
    g = {t: {"published": set(), "candidates": 0} for t in tops + ["(outside the CCS)"]}
    for s in scored:
        areas = {p.split(" › ")[0] for p in s["ccs"] if not p.startswith("(root)")} or {"(outside the CCS)"}
        for cid, n in s["covered_by"]:
            if n >= 10 or n / s["members"] >= 0.3:
                for a in areas:
                    g[a]["published"].add(cid)
    for s in shortlist(scored):
        a = s["area"] if not s["area"].startswith("(root)") else "(outside the CCS)"
        g[a]["candidates"] += 1
    return g


def report(nodes: dict, scored: list[dict], out: pathlib.Path) -> None:
    short = shortlist(scored)
    g = grid(nodes, scored)
    pub = len(overlap.live_banks())
    lines = [f"# Category discovery, {datetime.date.today()} (scripts/bank/discover.py)", "",
             f"{len(scored)} Wikipedia categories scored from {len(nodes)} CCS concepts and {len(EXTRA_ROOTS)} extra roots; "
             f"{len(short)} on the shortlist (members >= {SHORTLIST['min_members']}, named >= {SHORTLIST['min_named']}, "
             f"covered <= {SHORTLIST['max_covered']:.0%}, 5th member >= {SHORTLIST['min_head']} clicks/month).", "",
             f"## Breadth grid (ACM CCS 2012 top level; {pub} live categories)", "",
             "A category can sit in several areas. Thin rows with many candidates are where to look.", "",
             "| area | published categories placed here | shortlisted candidates |", "|---|---|---|"]
    for a, v in sorted(g.items(), key=lambda kv: len(kv[1]["published"])):
        lines.append(f"| {a} | {len(v['published'])} | {v['candidates']} |")
    lines += ["", f"## Shortlist: the best {PER_AREA} per area, best first within each", "",
              "| # | Wikipedia category | members | head (5th) | named | covered | area | most-clicked members |",
              "|---|---|---|---|---|---|---|---|"]
    for i, s in enumerate(short, 1):
        where = s["area"]
        lines.append(f"| {i} | {s['category']} | {s['members']} | {s['head']} | {s['named']:.0%} | {s['covered']:.0%} | "
                     f"{where} | {', '.join(s['top'][:8])} |")
    out.with_suffix(".md").write_text("\n".join(lines) + "\n")
    out.with_suffix(".json").write_text(json.dumps({"shortlist": short, "scored": scored}, indent=1, ensure_ascii=False) + "\n")


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("--out", default=f"design/discover/{datetime.date.today()}")
    ap.add_argument("--jobs", type=int, default=8)
    a = ap.parse_args()
    out = REPO / a.out
    out.parent.mkdir(parents=True, exist_ok=True)
    nodes, scored = mine(a.jobs)
    report(nodes, scored, out)
    print(f"wrote {out.with_suffix('.md').relative_to(REPO)} ({len(shortlist(scored))} shortlisted of {len(scored)})")
    return 0


if __name__ == "__main__":
    sys.exit(main())

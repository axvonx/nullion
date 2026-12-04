#!/usr/bin/env python3
"""Is each Wikipedia article score.py counts the answer's own? A judge pass over every article whose readers can
move a tier. Stdlib only.

Usage: python3 -I scripts/bank/link-judge.py <id>... | --approved  [--apply]

Why (owner, 2026-12-04): an article counts only when it is the answer's own (docs/answer-bank.md). The malware
Mozart was linked to the composer, the EGO engine to Codemasters, AF_ATM to Asynchronous Transfer Mode: a
namesake's, a maker's or a parent topic's readers lifted the answer's tier. The recency reports' section 5 found 75
such pairs, but only among answers nobody on Hacker News ever mentioned; this pass looks at all of them.

For every tiered answer of a category (the owner's picks left out, as score.py leaves them) whose article is not a
bare match and has at least SOME clicks a month (fewer cannot move a tier), Sonnet is shown the answer, the article's
title and its Wikipedia categories (local index), and says:
  own       the article is about this very thing, under this or another name;
  parent    it is about something the answer belongs to or comes from (its maker, the product, standard, hardware or
            topic it is a part, variant, version or use of, or a list);
  namesake  it is about an unrelated thing with the same or a similar name.
Verdicts are cached in scripts/bank/runs/<id>/link-judge.json and asked again only when the article changes.

A parent's article that carries the answer's own name still counts (the compiler "Go" and Go (programming language),
"Stata" the language and Stata the package, "Roblox" the engine and Roblox): its readers know the name, and the name
is the answer. What is taken away is a differently named parent (EGO and Codemasters, sshd and OpenSSH) and every
namesake. The judge is told not to rule on whether an answer belongs in its category: the first run called PubMed's
own article a namesake "because PubMed is a literature database, not a search engine".

Writes design/links/not-own.md: every pair judged parent or namesake, with what the article is about and the tier
the answer scores with and without it. Nothing else changes without --apply, which adds those pairs to
scripts/bank/not-this-article.json and removes their links from bank/links (score.py and the links stage then never
count or restore them). Tiers move at the next `score.py --apply`, not here.
"""
import argparse
import concurrent.futures
import json
import pathlib
import re
import sys
import urllib.parse

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(REPO / "scripts" / "sources"))
import bankedit  # noqa: E402  # pyright: ignore[reportMissingImports]
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]
import score as S  # noqa: E402  # pyright: ignore[reportMissingImports]

OUT = REPO / "design" / "links" / "not-own.md"
VERDICTS = ("own", "parent", "namesake")
BATCH = 50
NOISE = ("all ", "articles ", "cs1", "short description", "use ", "webarchive", "wikipedia", "pages ", "commons ",
         "official website", "good articles", "featured articles")

PROMPT = """A trivia category's prompt: "{prompt}"

For each answer below we count the readers of one Wikipedia article as people who know the answer. Say whether that
article is the answer's own:
  "own"       the article is about this very thing, under this or another name (a person's biography, a product's or
              an algorithm's own article, the standard article about a piece of malware or an event).
  "parent"    the article is about something the answer belongs to or comes from: its maker or studio, the product,
              standard, protocol, hardware, family or topic it is a part, variant, version or use of, or a list.
  "namesake"  the article is about an unrelated thing with the same or a similar name.
The article's Wikipedia categories are given: trust them over the title.
Do not judge whether the answer fits the trivia category, or whether a better article exists: when the article is
about the thing the answer names (PubMed's article for the answer "PubMed", whatever kind of thing PubMed is), it
is "own".

"about": what the article is about, in at most 8 words.

Reply with JSON only: {{"<number>": {{"verdict": "own" | "parent" | "namesake", "about": "..."}}, ...}}, one key per line below.

number | answer | its other names | article title | the article's Wikipedia categories
{lines}
"""


def categories_of(title: str) -> list[str]:
    return [c for c in sorted(pipeline.wiki_categories_of(title.replace("_", " "))) if not c.startswith(NOISE)][:6]


def judge(cid: str, prompt: str, items: list[dict]) -> dict[str, dict]:
    """answer -> {"title", "verdict", "about"} for every item (name, aliases, title); cached per article."""
    path = HERE / "runs" / cid / "link-judge.json"
    have: dict = json.loads(path.read_text()) if path.exists() else {}
    todo = [it for it in items if have.get(it["name"], {}).get("title") != it["title"]]
    for i in range(0, len(todo), BATCH):
        part = todo[i:i + BATCH]
        numbered = {str(k): it for k, it in enumerate(part, 1)}  # the writer does not copy every name faithfully

        def validate(obj, numbered=numbered):
            if not isinstance(obj, dict) or set(obj) != set(numbered):
                got = set(obj) if isinstance(obj, dict) else set()
                raise ValueError(f"keys must be exactly the numbers 1 to {len(numbered)}; missing "
                                 f"{sorted(set(numbered) - got)[:5]}, unknown {sorted(got - set(numbered))[:5]}")
            out = {}
            for k, v in obj.items():
                if not isinstance(v, dict) or v.get("verdict") not in VERDICTS or not isinstance(v.get("about"), str) or not v["about"].strip():
                    raise ValueError(f"{k}: give {{\"verdict\": one of {list(VERDICTS)}, \"about\": a few words}}, got {v!r}")
                out[numbered[k]["name"]] = {"title": numbered[k]["title"], "verdict": v["verdict"], "about": v["about"].strip()}
            return out

        lines = "\n".join(" | ".join([k, it["name"], ", ".join(it["aliases"]) or "-", it["title"].replace("_", " "),
                                      "; ".join(categories_of(it["title"])) or "(none recorded)"]) for k, it in numbered.items())
        print(f"  {cid}: asking Sonnet about {len(part)} articles...", flush=True)
        have.update(llm.call("sonnet", PROMPT.format(prompt=prompt, lines=lines), validate,
                             log=HERE / "runs" / cid / "logs" / "link-judge.log"))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(have, indent=1, ensure_ascii=False) + "\n")
    return {it["name"]: have[it["name"]] for it in items}


def same_name(name: str, aliases: list[str], title: str) -> bool:
    """The article is titled with the answer's name or one of its other names (a parenthetical qualifier aside)."""
    base = re.sub(r"_\([^)]*\)$", "", title)
    return S.misses.norm(base) in {S.misses.norm(n) for n in [name, *aliases]}


def block(pairs: list[tuple[str, str, str]]) -> int:
    """Add (category, answer, article title) pairs to not-this-article.json and drop their links. Returns the links removed."""
    deny = json.loads(pipeline.NOT_ARTICLES.read_text())
    removed = 0
    with bankedit.bank_lock():
        for cid, name, title in pairs:
            titles = deny.setdefault(cid, {}).setdefault(name, [])
            if title not in titles:
                titles.append(title)
            f = REPO / "bank" / "links" / f"{cid}.json"
            if not f.exists():
                continue
            like = f.read_text()
            d = json.loads(like)
            url = d["answers"].get(name)
            if url and urllib.parse.unquote(url.rsplit("/wiki/", 1)[-1]).split("#")[0] == title:
                del d["answers"][name]
                bankedit._dump(f, d, like)
                removed += 1
        pipeline.NOT_ARTICLES.write_text(json.dumps(deny, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
    return removed


def main() -> int:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n")[0])
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--approved", action="store_true", help="every approved category")
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    ids = [c for c in S.categories() if pipeline.parse_bank(pipeline.bank_path(c))["status"] == "approved"] if a.approved else a.ids
    if not ids:
        ap.error("give category ids or --approved")
    print(f"{len(ids)} categories; loading evidence...", flush=True)
    ev = S.Evidence(ids)
    rows, prompts, items = {}, {}, {}
    for cid in ids:
        prompts[cid] = pipeline.parse_bank(pipeline.bank_path(cid))["prompt"]
        rows[cid] = S.score(cid, ev)
        items[cid] = [{"name": r["name"], "aliases": r["aliases"], "title": r["ev"]["wiki"]} for r in rows[cid]
                      if r["ev"]["wiki"] and not r["ev"]["bare"] and r["ev"]["clicks"] >= S.SOME[0]]
    busy = [cid for cid in ids if items[cid]]
    print(f"{sum(len(v) for v in items.values())} articles with tier-moving readers in {len(busy)} categories", flush=True)
    with concurrent.futures.ThreadPoolExecutor(4) as pool:  # one category per worker; each writes only its own file
        verdicts = dict(zip(busy, pool.map(lambda cid: judge(cid, prompts[cid], items[cid]), busy)))
    L, pairs, n, moved, kept = [], [], {v: 0 for v in VERDICTS}, 0, 0
    for cid in busy:
        by = {r["name"]: r for r in rows[cid]}
        bad = []
        for name, v in sorted(verdicts[cid].items(), key=lambda kv: kv[0].lower()):
            n[v["verdict"]] += 1
            if v["verdict"] == "own":
                continue
            r = by[name]
            if v["verdict"] == "parent" and same_name(name, r["aliases"], v["title"]):
                kept += 1  # readers of an article with the answer's name know the name
                continue
            without = S.tier_for(r["fam"], S.evidence_level({**r["ev"], "clicks": 0}))
            moved += without != r["base"]
            pairs.append((cid, name, v["title"]))
            bad.append(f"- **{name}** → {v['title'].replace('_', ' ')} ({v['verdict']}: {v['about']}; {r['ev']['clicks']:,} readers a month); "
                       + (f"scores {S.HEADINGS[r['base']]}, {S.HEADINGS[without]} without it" if without != r["base"]
                          else f"scores {S.HEADINGS[r['base']]} either way"))
        if bad:
            L += [f"## {cid} ({prompts[cid]})", "", *bad, ""]
    head = ["# Articles that are not the answer's own", "",
            f"{sum(n.values())} articles with tier-moving readers judged in {len(busy)} categories "
            f"(`scripts/bank/link-judge.py`): {n['own']} own, {n['parent']} a parent's or maker's, {n['namesake']} a namesake's. "
            f"{kept} of the parents carry the answer's own name and still count. "
            f"Without the {len(pairs)} below, {moved} answers score a different tier. "
            + ("They are on the list now (`scripts/bank/not-this-article.json`) and unlinked." if a.apply else
               "Nothing is changed: `--apply` puts them on `scripts/bank/not-this-article.json` and unlinks them."), ""]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(head + L))
    print(head[2])
    if a.apply:
        print(f"{len(pairs)} pairs on the list, {block(pairs)} links removed")
    return 0


if __name__ == "__main__":
    sys.exit(main())

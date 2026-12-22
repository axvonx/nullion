#!/usr/bin/env python3
"""Is each Wikipedia article score.py counts the answer's own? A judge pass over every article whose readers can
move a tier; with --tags, the same question of every Stack Exchange tag whose questions hold a tier. Stdlib only.

Usage: python3 -I scripts/bank/link-judge.py <id>... | --approved  [--tags | --phrases] [--apply]

Why (owner, 2026-12-04): an article counts only when it is the answer's own (docs/bank-scoring.md). The malware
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
Verdicts are cached in scripts/bank/measure/<id>/link-judge.json and asked again only when the article changes.

A parent's article that carries the answer's own name still counts (the compiler "Go" and Go (programming language),
"Stata" the language and Stata the package, "Roblox" the engine and Roblox): its readers know the name, and the name
is the answer. What is taken away is a differently named parent (EGO and Codemasters, sshd and OpenSSH) and every
namesake. The judge is told not to rule on whether an answer belongs in its category: the first run called PubMed's
own article a namesake "because PubMed is a literature database, not a search engine".

Writes design/links/not-own.md: every pair judged parent or namesake, with what the article is about and the tier
the answer scores with and without it. Nothing else changes without --apply, which adds those pairs to
scripts/bank/not-this-article.json and removes their links from bank/links (score.py and the links stage then never
count or restore them). Tiers move at the next `score.py --apply`, not here.

--tags (owner, 2026-12-04): a tag is matched by name alone, so it can be a namesake's just as an article can. Freed
of the composer's article, the malware Mozart still sat in Memory leak on the 80 questions of [mozart], the
Mozart/Oz programming system's tag. For every answer whose tier would differ without its Stack Exchange questions,
each tag one of its names reaches (on the four sites, synonyms followed) is judged the same way, from the tag's own
description (the API's tag wiki excerpt, cached in ~/nullion-corpora/derived/se-tag-excerpts.json) and its question
counts. The judge first says what the answer is, then what the tag is about, then compares: asked for a verdict
alone it ruled on category membership (Cirq "is not a programming language", so its own tag was a namesake's), and
told not to, it called [ninja], the build system's tag, the .ninja domain's own. Writes design/links/not-own-tags.md; --apply puts the pairs on scripts/bank/not-this-tag.json, which
score.py obeys. The same-name rule holds here too, so in practice a parent's tag is taken away only when a synonym
led to it.

--phrases (owner, 2026-12-05): score.py counts the different people who wrote an answer's bare phrase on Hacker
News (its MENTIONS). A phrase is matched as words, so it can mean something else: "asml" is the lithography company,
not Abstract State Machine Language; "that-depends" is two words of plain speech; "my domain" is not the .my
domain. For every answer whose tier would differ with those people counted, the phrase is judged the same way
(own, parent, namesake), from the phrase alone. Verdicts are cached in measure/<id>/phrase-judge.json, and score.py
reads that file: a phrase made only of everyday words counts only once it is judged own there, with or without
--apply. The same-name rule holds here too, more narrowly: a phrase that mostly means a parent still counts when
it is the entry's name ("rdna" for RDNA, "load shedding" for load shedding), not when it is only one of its other
accepted names ("git repo" for the subcommand repo, "phoronix" for the Phoronix Test Suite). Writes design/links/not-own-phrases.md;
--apply puts every other phrase not judged own on scripts/bank/not-this-phrase.json, which score.py obeys.
"""
import argparse
import concurrent.futures
import gzip
import html
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(REPO / "scripts" / "sources"))
import bankedit  # noqa: E402  # pyright: ignore[reportMissingImports]
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]
import score as S  # noqa: E402  # pyright: ignore[reportMissingImports]

OUT = REPO / "design" / "links" / "not-own.md"
OUT_TAGS = REPO / "design" / "links" / "not-own-tags.md"
OUT_PHRASES = REPO / "design" / "links" / "not-own-phrases.md"
EXCERPTS = S.CORPORA / "derived" / "se-tag-excerpts.json"
SE_API = "https://api.stackexchange.com/2.3"
SE_KEY_FILE = pathlib.Path("~/.config/nullion/stackexchange-key").expanduser()  # an app key: 10,000 requests a day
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

TAG_PROMPT = """A trivia category's prompt: "{prompt}"

For each answer below we count the questions under one Stack Exchange tag as people who know the answer. The tag
was matched by its name alone, so it may be about something else.

First say what the answer is ("answer"): the one thing by that name that the prompt asks for, taken loosely (for
"Name a programming language", "Cirq" is the Cirq quantum computing framework and "Stata" is the Stata package's
language; for "Name a top-level domain", "ninja" is the .ninja domain; for "Name a malware family", "Hybris" is
the Hybris worm). Do not rule on whether it really belongs in the category.
Then say what the tag is about ("about"), from its own description when it has one, else from what people asking
on that site most plausibly mean by it.
Then compare the two ("verdict"):
  "own"       the same thing: under this name, an older or newer name of it ("Windows Azure" and [azure]), or one
              numbered version of it ("Android Ice Cream Sandwich" and [android-4.0-ice-cream-sandwich]).
  "parent"    two related things, the tag being about the larger or other one: the answer is a part, variant,
              implementation, binding, command or language of what the tag is about, or made by it ("Stata" the
              language and [stata], the statistics package; the Rust crate "udev" and [udev], the Linux device
              manager it binds; "FreeDOS" and [dos]).
  "namesake"  two unrelated things that share a name (the malware "Mozart" and [mozart], the Mozart/Oz
              programming system; the top-level domain "ninja" and [ninja], the build system; the malware
              "Hybris" and [sap-commerce-cloud], once called Hybris).

"answer" and "about": at most 8 words each.

Reply with JSON only: {{"<number>": {{"answer": "...", "about": "...", "verdict": "own" | "parent" | "namesake"}}, ...}}, one key per line below.

number | answer | its other names | tag | questions per site | the tag's own description
{lines}
"""


PHRASE_PROMPT = """A trivia category's prompt: "{prompt}"

For each answer below we count the different people who wrote one phrase on Hacker News (a general technology
forum) in the last two years as people who know the answer. The phrase is matched as whole words in any case, with
a hyphen or a slash read as a space, so most of those people may have meant something else.

Say what people writing that phrase there most often mean ("about", at most 8 words), then the verdict:
  "own"       nearly always this answer, under this or another of its names ("dillo" for the browser Dillo;
              "token ring" for Token Ring; "type confusion" for the bug; "lunar lake" for Intel Lunar Lake).
  "parent"    mostly a larger or other related thing: what the answer is a part, version or variant of, or its
              maker ("snapdragon" for the chip Snapdragon 8 Gen 3; "git repo" for a git subcommand named repo).
  "namesake"  mostly something unrelated with the same name, or ordinary words that are no name at all ("asml"
              for Abstract State Machine Language: the lithography company; "my domain" for the top-level domain
              .my; "that depends" for the library that-depends; "one at a time" for a hash function).
Do not rule on whether the answer really belongs in the category.

Reply with JSON only: {{"<number>": {{"about": "...", "verdict": "own" | "parent" | "namesake"}}, ...}}, one key per line below.

number | answer | its other names | phrase | people who wrote it
{lines}
"""


def categories_of(title: str) -> list[str]:
    return [c for c in sorted(pipeline.wiki_categories_of(title.replace("_", " "))) if not c.startswith(NOISE)][:6]


def judge(cid: str, prompt: str, items: list[dict], tags: bool = False, phrases: bool = False) -> dict[str, dict]:
    """key -> {"title", "verdict", "about"} for every item (name, aliases, title: the article, the tag with its
    "context", or the phrase with its "people"). An article's or a phrase's key is the answer, a tag's the answer and
    the tag ("key"). Cached, and asked again only when the title under a key changes."""
    stem = "phrase-judge" if phrases else "tag-judge" if tags else "link-judge"
    path = HERE / "measure" / cid / f"{stem}.json"
    have: dict = json.loads(path.read_text()) if path.exists() else {}
    key = lambda it: it.get("key", it["name"])  # noqa: E731
    todo = [it for it in items if have.get(key(it), {}).get("title") != it["title"]]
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
                if tags and not (isinstance(v.get("answer"), str) and v["answer"].strip()):
                    raise ValueError(f"{k}: \"answer\" (what the answer is, a few words) is missing")
                out[key(numbered[k])] = {"title": numbered[k]["title"], "verdict": v["verdict"], "about": v["about"].strip(),
                                         **({"answer": v["answer"].strip()} if tags else {})}
            return out

        lines = "\n".join(" | ".join(
            [k, it["name"], ", ".join(it["aliases"]) or "-", *(
                [it["title"], it["context"]] if tags else [it["title"], str(it["people"])] if phrases else
                [it["title"].replace("_", " "), "; ".join(categories_of(it["title"])) or "(none recorded)"])])
            for k, it in numbered.items())
        print(f"  {cid}: asking Sonnet about {len(part)} {'phrases' if phrases else 'tags' if tags else 'articles'}...", flush=True)
        have.update(llm.call("sonnet", (PHRASE_PROMPT if phrases else TAG_PROMPT if tags else PROMPT).format(prompt=prompt, lines=lines), validate,
                             log=HERE / "runs" / cid / "logs" / f"{stem}.log"))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(have, indent=1, ensure_ascii=False) + "\n")
    return {key(it): have[key(it)] for it in items}


def without(r: dict, **changed) -> str:
    """The tier a scored row would have with some of its evidence changed. A category's top two by familiarity are
    Off-by-one whatever their evidence (score.py's MIN_HEAD), so such a row keeps its tier."""
    if r["base"] != S.tier_for(r["fam"], S.evidence_level(r["ev"])):
        return r["base"]
    return S.tier_for(r["fam"], S.evidence_level({**r["ev"], **changed}))


def same_name(name: str, aliases: list[str], title: str) -> bool:
    """The article is titled with the answer's name or one of its other names (a parenthetical qualifier aside)."""
    base = re.sub(r"_\([^)]*\)$", "", title)
    return S.misses.norm(base) in {S.misses.norm(n) for n in [name, *aliases]}


class Excerpts:
    """What each Stack Exchange tag says it is about: the tag wiki's excerpt, 20 tags a request, cached for good
    ("" when the tag has none)."""

    def __init__(self) -> None:
        self.have: dict[str, str] = json.loads(EXCERPTS.read_text()) if EXCERPTS.exists() else {}
        self.key = os.environ.get("NULLION_SE_KEY") or (SE_KEY_FILE.read_text().strip() if SE_KEY_FILE.exists() else "")

    def ask(self, site: str, tags: list[str]) -> dict:
        q = urllib.parse.urlencode({"site": site, "pagesize": 100, **({"key": self.key} if self.key else {})})
        url = f"{SE_API}/tags/{';'.join(urllib.parse.quote(t, safe='') for t in tags)}/wikis?{q}"
        req = urllib.request.Request(url, headers={"User-Agent": "corpus-count/0.1", "Accept-Encoding": "gzip"})
        unzip = lambda raw: gzip.decompress(raw) if raw[:2] == b"\x1f\x8b" else raw  # noqa: E731
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                body = json.loads(unzip(r.read()))
        except urllib.error.HTTPError as e:  # the API explains itself in the body
            raise RuntimeError(f"Stack Exchange tag wikis, {site}: HTTP {e.code}: {unzip(e.read()).decode(errors='replace')[:300]}") from e
        if "error_id" in body:
            raise RuntimeError(f"Stack Exchange tag wikis, {site}: {body.get('error_name')}: {body.get('error_message')}")
        if body.get("quota_remaining", 99) < 5:
            raise RuntimeError(f"Stack Exchange API quota nearly spent ({body.get('quota_remaining')} left): rerun tomorrow; "
                               "the excerpts fetched so far are kept")
        time.sleep(int(body.get("backoff", 0)) + 0.4)
        return body

    def fetch(self, wanted: dict[str, set[str]]) -> None:
        """Make sure every (site, tag) has an entry."""
        for site, tags in sorted(wanted.items()):
            todo = sorted(t for t in tags if f"{site}\t{t}" not in self.have)
            for i in range(0, len(todo), 20):
                part = todo[i:i + 20]
                got = {it["tag_name"]: html.unescape(it.get("excerpt") or "") for it in self.ask(site, part)["items"]}
                self.have.update({f"{site}\t{t}": " ".join(got.get(t, "").split()) for t in part})
                EXCERPTS.parent.mkdir(parents=True, exist_ok=True)
                EXCERPTS.write_text(json.dumps(self.have, indent=0, ensure_ascii=False, sort_keys=True) + "\n")
            if todo:
                print(f"  {site}: {len(todo)} tag descriptions fetched", flush=True)

    def of(self, site: str, tag: str) -> str:
        return self.have[f"{site}\t{tag}"]


def tag_items(ev, cid: str, rows: list[dict]) -> list[dict]:
    """One item per (answer, tag) for the answers whose tier would differ without their Stack Exchange questions:
    every tag one of the answer's names reaches, with its questions per site. "context" is filled in by main."""
    out = []
    for r in rows:
        if not r["ev"]["se"] or without(r, se=0) == r["base"]:
            continue
        per: dict[str, dict[str, int]] = {}
        for site, tags in ev.se.candidates(ev.se_keys(cid, [r["name"], *r["aliases"]]), S.SE_SITES).items():
            for t, n in tags.items():
                per.setdefault(t, {})[site] = n
        out += [{"name": r["name"], "aliases": r["aliases"], "title": t, "key": f"{r['name']}\t{t}", "sites": sites}
                for t, sites in sorted(per.items())]
    return out


def block_tags(pairs: list[tuple[str, str, str]]) -> None:
    """Add (category, answer, tag) pairs to not-this-tag.json."""
    deny = json.loads(S.NOT_TAGS.read_text())
    for cid, name, tag in pairs:
        tags = deny.setdefault(cid, {}).setdefault(name, [])
        if tag not in tags:
            tags.append(tag)
    S.NOT_TAGS.write_text(json.dumps(deny, indent=1, ensure_ascii=False, sort_keys=True) + "\n")


def main_tags(ids: list[str], apply: bool) -> int:
    print(f"{len(ids)} categories; loading evidence...", flush=True)
    ev = S.Evidence(ids)
    rows, prompts, items = {}, {}, {}
    for cid in ids:
        prompts[cid] = pipeline.parse_bank(pipeline.bank_path(cid))["prompt"]
        rows[cid] = S.score(cid, ev)
        items[cid] = tag_items(ev, cid, rows[cid])
    busy = [cid for cid in ids if items[cid]]
    held = sum(len({it["name"] for it in items[cid]}) for cid in busy)
    print(f"{held} answers hold a tier on Stack Exchange questions, on {sum(len(v) for v in items.values())} tags in {len(busy)} categories", flush=True)
    ex = Excerpts()
    wanted: dict[str, set[str]] = {}
    for cid in busy:
        for it in items[cid]:
            for site in it["sites"]:
                wanted.setdefault(site, set()).add(it["title"])
    ex.fetch(wanted)
    for cid in busy:
        for it in items[cid]:
            by_size = sorted(it["sites"], key=lambda s, it=it: -it["sites"][s])
            said = next((e for s in by_size if (e := ex.of(s, it["title"]))), "")
            it["context"] = (", ".join(f"{s} {it['sites'][s]:,}" for s in by_size) + " | "
                             + (said[:240] or "(the tag has no description)"))
    with concurrent.futures.ThreadPoolExecutor(4) as pool:  # one category per worker; each writes only its own file
        verdicts = dict(zip(busy, pool.map(lambda cid: judge(cid, prompts[cid], items[cid], tags=True), busy)))
    L, K, pairs, n, moved, kept = [], [], [], {v: 0 for v in VERDICTS}, 0, 0
    for cid in busy:
        by = {r["name"]: r for r in rows[cid]}
        deny: dict[str, list[dict]] = {}
        for it in items[cid]:
            v = verdicts[cid][it["key"]]
            n[v["verdict"]] += 1
            if v["verdict"] == "parent" and same_name(it["name"], it["aliases"], it["title"]):
                kept += 1
            elif v["verdict"] != "own":
                deny.setdefault(it["name"], []).append({**it, **v})
        bad = []
        for name, its in sorted(deny.items(), key=lambda kv: kv[0].lower()):
            r = by[name]
            left = ev.se.tags(ev.se_keys(cid, [name, *r["aliases"]]), S.SE_SITES, {S.misses.norm(it["title"]) for it in its})
            else_ = without(r, se=sum(q for _, q in left.values()))
            moved += else_ != r["base"]
            pairs += [(cid, name, it["title"]) for it in its]
            what = "; ".join(f"[{it['title']}] ({it['verdict']}: {it['about']}; {sum(it['sites'].values()):,} questions)" for it in its)
            bad.append(f"- **{name}** → {what}; "
                       + (f"scores {S.HEADINGS[r['base']]}, {S.HEADINGS[else_]} without" if else_ != r["base"]
                          else f"scores {S.HEADINGS[r['base']]} either way"))
        if bad:
            L += [f"## {cid} ({prompts[cid]})", "", *bad, ""]
        same = [f"{it['name']} [{it['title']}] ({verdicts[cid][it['key']]['about']})" for it in items[cid]
                if verdicts[cid][it["key"]]["verdict"] == "parent" and same_name(it["name"], it["aliases"], it["title"])]
        if same:
            K.append(f"- **{cid}:** " + "; ".join(same))
    if K:
        L += ["## Still counted: a parent's tag with the answer's own name", "", *K, ""]
    head = ["# Stack Exchange tags that are not the answer's own", "",
            f"{held} answers hold a tier on Stack Exchange questions, on {sum(n.values())} tags in {len(busy)} categories "
            f"(`scripts/bank/link-judge.py --tags`): {n['own']} tags are the answer's own, {n['parent']} a parent's, "
            f"{n['namesake']} a namesake's. {kept} of the parents carry the answer's own name and still count. "
            f"Without the {len(pairs)} below, {moved} answers score a different tier. "
            + ("They are on the list now (`scripts/bank/not-this-tag.json`)." if apply else
               "Nothing is changed: `--apply` puts them on `scripts/bank/not-this-tag.json`."), ""]
    OUT_TAGS.parent.mkdir(parents=True, exist_ok=True)
    OUT_TAGS.write_text("\n".join(head + L))
    print(head[2])
    if apply:
        block_tags(pairs)
        print(f"{len(pairs)} pairs on the list")
    return 0


def phrase_items(rows: list[dict]) -> list[dict]:
    """One item per answer whose tier would differ with the people who wrote its Hacker News phrase counted
    (all of them: a phrase not yet judged, or already denied, is asked about as well)."""
    return [{"name": r["name"], "aliases": r["aliases"], "title": r["ev"]["phrase"], "people": r["ev"]["said"]}
            for r in rows if r["ev"]["phrase"] is not None
            and without(r, people=r["ev"]["said"]) != without(r, people=0)]


def block_phrases(pairs: list[tuple[str, str, str]]) -> None:
    """Add (category, answer, phrase) pairs to not-this-phrase.json."""
    deny = json.loads(S.NOT_PHRASES.read_text())
    for cid, name, phrase in pairs:
        ps = deny.setdefault(cid, {}).setdefault(name, [])
        if phrase not in ps:
            ps.append(phrase)
    S.NOT_PHRASES.write_text(json.dumps(deny, indent=1, ensure_ascii=False, sort_keys=True) + "\n")


def main_phrases(ids: list[str], apply: bool) -> int:
    print(f"{len(ids)} categories; loading evidence...", flush=True)
    ev = S.Evidence(ids)
    rows, prompts, items = {}, {}, {}
    for cid in ids:
        prompts[cid] = pipeline.parse_bank(pipeline.bank_path(cid))["prompt"]
        rows[cid] = S.score(cid, ev)
        items[cid] = phrase_items(rows[cid])
    busy = [cid for cid in ids if items[cid]]
    total = sum(len(v) for v in items.values())
    print(f"{total} answers would hold a tier on the people who wrote their phrase, in {len(busy)} categories", flush=True)
    with concurrent.futures.ThreadPoolExecutor(4) as pool:  # one category per worker; each writes only its own file
        verdicts = dict(zip(busy, pool.map(lambda cid: judge(cid, prompts[cid], items[cid], phrases=True), busy)))
    L, K, pairs, n, kept = [], [], [], {v: 0 for v in VERDICTS}, 0
    for cid in busy:
        by = {r["name"]: r for r in rows[cid]}
        bad, same = [], []
        for it in sorted(items[cid], key=lambda it: it["name"].lower()):
            v = verdicts[cid][it["name"]]
            n[v["verdict"]] += 1
            if S.passes(v["verdict"], it["title"], it["name"]):
                if v["verdict"] == "parent":
                    kept += 1
                    same.append(f"{it['name']} \"{it['title']}\" ({v['about']})")
                continue
            r = by[it["name"]]
            pairs.append((cid, it["name"], it["title"]))
            bad.append(f"- **{it['name']}** → \"{it['title']}\" ({v['verdict']}: {v['about']}; {it['people']:,} people); "
                       f"scores {S.HEADINGS[without(r, people=0)]}, {S.HEADINGS[without(r, people=it['people'])]} if they counted")
        if bad:
            L += [f"## {cid} ({prompts[cid]})", "", *bad, ""]
        if same:
            K.append(f"- **{cid}:** " + "; ".join(same))
    if K:
        L += ["## Still counted: a phrase that mostly means a parent, and is the entry's name", "", *K, ""]
    head = ["# Hacker News phrases that are not the answer's own", "",
            f"{total} answers would hold a tier on the people who wrote their phrase on Hacker News, in {len(busy)} categories "
            f"(`scripts/bank/link-judge.py --phrases`): {n['own']} phrases are the answer's own, {n['parent']} mostly mean "
            f"a parent, {n['namesake']} a namesake or plain speech. {kept} of the parents "
            f"are the entry's name and still count. The {len(pairs)} below do not count. "
            + ("They are on the list now (`scripts/bank/not-this-phrase.json`)." if apply else
               "Nothing is changed: `--apply` puts them on `scripts/bank/not-this-phrase.json`."), ""]
    OUT_PHRASES.parent.mkdir(parents=True, exist_ok=True)
    OUT_PHRASES.write_text("\n".join(head + L))
    print(head[2])
    if apply:
        block_phrases(pairs)
        print(f"{len(pairs)} pairs on the list")
    return 0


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
    ap.add_argument("--tags", action="store_true", help="judge Stack Exchange tags instead of Wikipedia articles")
    ap.add_argument("--phrases", action="store_true", help="judge the Hacker News phrases whose people score.py counts")
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()
    ids = [c for c in S.categories() if pipeline.parse_bank(pipeline.bank_path(c))["status"] == "approved"] if a.approved else a.ids
    if not ids:
        ap.error("give category ids or --approved")
    if a.tags and a.phrases:
        ap.error("--tags or --phrases, not both")
    if a.phrases:
        return main_phrases(ids, a.apply)
    if a.tags:
        return main_tags(ids, a.apply)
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
            else_ = without(r, clicks=0)
            moved += else_ != r["base"]
            pairs.append((cid, name, v["title"]))
            bad.append(f"- **{name}** → {v['title'].replace('_', ' ')} ({v['verdict']}: {v['about']}; {r['ev']['clicks']:,} readers a month); "
                       + (f"scores {S.HEADINGS[r['base']]}, {S.HEADINGS[else_]} without it" if else_ != r["base"]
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

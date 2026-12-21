#!/usr/bin/env python3
"""Alias sources (GitHub #14, 2026-12-19): the other names an answer's own Wikipedia article and its Wikidata item
give, as candidates for alias-pass.py's guard. No LLM.

Before this, aliases came only from Haiku's memory of a bare name list: the MicroVAX 78032's article opens "otherwise
known as the DC333" and Wikidata lists DC333, yet no stage read either. Three sources, each about half the real ones
in a 200-answer sample (lead 23, Wikidata 26, redirects 21 of 40), so all three are read:
  - lead: the bold names in the article's first paragraph (Wikipedia's style puts other names there);
  - wikidata: the item's English aliases;
  - redirect: the article's incoming redirects, minus those Wikipedia itself tags as something else (a section,
    subtopic, misspelling, plural, capitalisation, domain, product...; JUNK_RCAT).
Sources are candidates, never aliases: redirects carry subtopics and versions, Wikidata carries siblings (flex on
Lex). Every candidate goes through alias-pass.py's checks, the matcher and the Sonnet guard, which sees the source.

Only an answer's OWN article counts (`own_article`): about 10% of bank/links point at a parent or section article
(LR35902 -> Game Boy, Neoverse E1 -> the ARM family), whose names belong to something else. A link to a section, or
an answer name that is a narrower thing than the title (PureDarwin -> Darwin, watchOS 1 -> watchOS), is not one.

Fetched from the Wikipedia and Wikidata APIs (owner, 2026-12-19: the local index lacks leads and Wikidata, and the
corpora may be absent), paced, Retry-After honoured. The guard's other evidence, what each proposed name is on
Wikipedia (article, redirect, disambiguation), comes from the same cache (`names`), for memory proposals too.

Cache: design/aliases/sources/<id>.json, keyed by Wikipedia titles and by names, never by answer, so a renamed
answer needs no carry (bankedit.carry_renames). Entries are kept; `--refresh` refetches them.

Usage: python3 -I scripts/bank/alias-sources.py fetch <id>... | --approved [--refresh]
       python3 -I scripts/bank/alias-sources.py show <id> [<answer>]
"""
import datetime
import fcntl
import html
import os
import json
import pathlib
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]  (norm = the game's normalize)
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

CACHE = REPO / "design" / "aliases" / "sources"
WP = "https://en.wikipedia.org/w/api.php"
WD = "https://www.wikidata.org/w/api.php"
UA = {"User-Agent": "alias-sources-batch/1.0 (paced research client)"}  # no project name to outside services
PACE = 1.0  # seconds between API calls, across threads
TITLES_PER_CALL = 20  # extracts allow 20 pages a call
NAMES_PER_CALL = 50
SAVE_EVERY = 100  # titles fetched between cache saves

# Redirect categories (rcats) that say the redirect is NOT another name of the article's subject.
JUNK_RCAT = re.compile(
    r"^Redirects (to (sections|related topics|embedded anchors|subtopics|list entries|decades)"
    r"|from (subtopics|misspellings|modifications|products|members|related words|file extensions|filenames|"
    r"domain names|\.\w+ domain names|top-level domains|ambiguous terms|miscapitalisations|plurals|"
    r"other capitalisations|alternative hyphenations|unnecessary disambiguation|incorrect disambiguation|"
    r"other disambiguation|personal names|people|book titles|songs|characters|fictional|television episodes|"
    r"incorrect names|typos|sort names|ASCII-only titles|alternative punctuation|non-neutral names|quotations))", re.I)
# Not things a player types: legal forms, domains, versions of the answer's own name.
LEGAL = re.compile(r"(,?\s+(Inc|Corp|Corporation|Ltd|Limited|LLC|L\.L\.C|GmbH|AG|S\.A|Co|Pvt\.? Ltd|plc|BV|AB|Oy)\.?)+$", re.I)
DOMAIN = re.compile(r"\.(com|org|net|io|co|info|biz|dev|app|ai|gov|edu)$", re.I)
QUAL = re.compile(r"\s*\([^()]*\)$")
VERSION = re.compile(r"^(v(ersion)?\s*)?[0-9ivx]+([.\-][0-9a-z]+)*[a-z]?$|^(lite|mobile|pro|plus|\+\+|\+)$", re.I)

_lock = threading.Lock()
_last = [0.0]
CALLS = [0]


def norm(s: str) -> str:
    return misses.norm(s)


def api(url: str, params: dict) -> dict:
    """One paced GET; 429/503 wait (Retry-After when given) and retry, anything else raises."""
    # No maxlag: it is for bots that write; Wikidata's lag often exceeds 5 s, and every read was refused (2026-12-19).
    q = url + "?" + urllib.parse.urlencode({**params, "format": "json", "formatversion": 2})
    for attempt in range(8):
        with _lock:
            wait = _last[0] + PACE - time.monotonic()
            if wait > 0:
                time.sleep(wait)
            _last[0] = time.monotonic()
            CALLS[0] += 1
            if CALLS[0] % 25 == 0:
                print(f"alias-sources: {CALLS[0]} API calls", file=sys.stderr, flush=True)
        try:
            with urllib.request.urlopen(urllib.request.Request(q, headers=UA), timeout=90) as r:
                d = json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 503):
                pause = float(e.headers.get("Retry-After") or 10 * (attempt + 1))
                print(f"alias-sources: HTTP {e.code}, waiting {pause:.0f}s", file=sys.stderr, flush=True)
                time.sleep(pause)
                continue
            raise
        if "error" in d:
            raise RuntimeError(f"{url}: {d['error']}")
        return d
    raise RuntimeError(f"{url}: still throttled after 8 tries")


def query_all(params: dict) -> list[dict]:
    """A Wikipedia query with its continuations followed; pages merged by title (props accumulate)."""
    pages: dict[str, dict] = {}
    extra: dict[str, list] = {"normalized": [], "redirects": []}
    cont: dict = {}
    while True:
        d = api(WP, {**params, **cont})
        q = d.get("query", {})
        for k in extra:
            extra[k] += q.get(k, [])
        for p in q.get("pages", []):
            have = pages.setdefault(p["title"], {})
            for k, v in p.items():
                if isinstance(v, list):
                    have.setdefault(k, []).extend(v)
                elif k not in have or not have[k]:
                    have[k] = v
        if "continue" not in d:
            break
        cont = d["continue"]
    return [{"_normalized": extra["normalized"], "_redirects": extra["redirects"]}, *pages.values()]


def today() -> str:
    return datetime.date.today().isoformat()


def load(cid: str) -> dict:
    f = CACHE / f"{cid}.json"
    return json.loads(f.read_text()) if f.exists() else {"articles": {}, "names": {}}


def save(cid: str, c: dict) -> None:
    """Merge `c` into the cache file under a lock: two processes on one category (a pipeline stage and a backfill)
    each add their entries; a plain overwrite had dropped the other's, and own_article then raised on them."""
    CACHE.mkdir(parents=True, exist_ok=True)
    with open(CACHE / f".{cid}.lock", "w") as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        on_disk = load(cid)
        for part in ("articles", "names"):
            on_disk[part].update(c[part])
        c.update(on_disk)
        _write(cid, on_disk)


def _write(cid: str, c: dict) -> None:
    tmp = CACHE / f".{cid}.json.{os.getpid()}.{threading.get_ident()}.tmp"  # one per writer
    tmp.write_text(json.dumps(c, ensure_ascii=False, indent=1, sort_keys=True) + "\n")
    tmp.replace(CACHE / f"{cid}.json")


def lead_of(extract_html: str) -> str:
    """The first paragraph with text, as HTML (bold kept)."""
    for p in re.findall(r"<p[^>]*>(.*?)</p>", extract_html or "", re.S):
        if re.sub(r"<[^>]+>", "", p).strip():
            return p.strip()
    return ""


def plain(h: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", h)).strip()


def bold_names(lead_html: str) -> list[str]:
    out = []
    for b in re.findall(r"<b>(.*?)</b>", lead_html, re.S):
        t = re.sub(r"\s+", " ", plain(b)).strip(" ,;:")
        if t and t not in out:
            out.append(t)
    return out


def fetch_articles(titles: list[str]) -> dict[str, dict]:
    """{requested title: {title, missing, qid, lead, redirects: {title: [rcats]}, wikidata: [aliases], fetched}}."""
    out: dict[str, dict] = {}
    for i in range(0, len(titles), TITLES_PER_CALL):
        batch = titles[i:i + TITLES_PER_CALL]
        got = query_all({"action": "query", "titles": "|".join(batch), "redirects": 1,
                         "prop": "redirects|pageprops|extracts", "rdnamespace": 0, "rdlimit": "max",
                         "ppprop": "wikibase_item|disambiguation", "exintro": 1, "exlimit": TITLES_PER_CALL})
        meta, pages = got[0], {p["title"]: p for p in got[1:]}
        hop = {x["from"]: x["to"] for x in meta["_normalized"] + meta["_redirects"]}
        for t in batch:
            u = t
            for _ in range(3):
                u = hop.get(u, u)
            p = pages.get(u)
            if p is None or p.get("missing") or p.get("invalid"):
                out[t] = {"title": u, "missing": True, "fetched": today()}
                continue
            pp = p.get("pageprops", {})
            out[t] = {"title": p["title"], "missing": False, "qid": pp.get("wikibase_item"),
                      "disambiguation": "disambiguation" in pp, "lead": lead_of(p.get("extract", "")),
                      "redirects": {r["title"]: [] for r in p.get("redirects", [])}, "fetched": today()}
    reds = sorted({r for a in out.values() for r in a.get("redirects", {})})
    cats = page_rcats(reds)
    for a in out.values():
        for r in a.get("redirects", {}):
            a["redirects"][r] = cats.get(r, [])
    qids = sorted({a["qid"] for a in out.values() if a.get("qid")})
    wd: dict[str, list[str]] = {}
    for i in range(0, len(qids), 50):
        d = api(WD, {"action": "wbgetentities", "ids": "|".join(qids[i:i + 50]), "props": "aliases", "languages": "en"})
        for q, e in d["entities"].items():
            wd[q] = [a["value"] for a in e.get("aliases", {}).get("en", [])]
    for a in out.values():
        if a.get("qid"):
            a["wikidata"] = wd.get(a["qid"], [])
    return out


def page_rcats(titles: list[str]) -> dict[str, list[str]]:
    """The hidden 'Redirects ...' categories of each page (redirects not followed)."""
    out: dict[str, list[str]] = {}
    for i in range(0, len(titles), NAMES_PER_CALL):
        got = query_all({"action": "query", "titles": "|".join(titles[i:i + NAMES_PER_CALL]), "prop": "categories",
                         "clshow": "hidden", "cllimit": "max"})
        norm_map = {x["from"]: x["to"] for x in got[0]["_normalized"]}
        pages = {p["title"]: p for p in got[1:]}
        for t in titles[i:i + NAMES_PER_CALL]:
            p = pages.get(norm_map.get(t, t), {})
            out[t] = [c["title"].removeprefix("Category:") for c in p.get("categories", [])
                      if c["title"].startswith("Category:Redirect")]
    return out


def fetch_names(names: list[str]) -> dict[str, dict]:
    """What each name is on English Wikipedia: {name: {to: title|None, redirect: bool, disambiguation: bool,
    rcats: [...]}}. The guard's evidence, as short-forms.wiki gives it from the local index."""
    out: dict[str, dict] = {}
    # A title can't hold these (C#, F#: "#" starts a section): no article by that name, said so in the cache.
    for n in names:
        if not n.strip() or re.search(r"[#<>\[\]{}|]", n):
            out[n] = {"to": None, "redirect": False, "disambiguation": False, "invalid_title": True, "fetched": today()}
    names = [n for n in names if n not in out]
    for i in range(0, len(names), NAMES_PER_CALL):
        batch = names[i:i + NAMES_PER_CALL]
        got = query_all({"action": "query", "titles": "|".join(batch), "redirects": 1, "prop": "pageprops",
                         "ppprop": "disambiguation"})
        meta, pages = got[0], {p["title"]: p for p in got[1:]}
        normd = {x["from"]: x["to"] for x in meta["_normalized"]}
        red = {x["from"]: x["to"] for x in meta["_redirects"]}
        for n in batch:
            t0 = normd.get(n, n)
            t = red.get(t0, t0)
            t = red.get(t, t)
            p = pages.get(t)
            ok = p is not None and not p.get("missing") and not p.get("invalid") and p.get("ns", 0) == 0
            out[n] = {"to": p["title"] if ok else None, "redirect": t0 in red and ok,  # pyright: ignore
                      "disambiguation": bool(ok and "disambiguation" in p.get("pageprops", {})),  # pyright: ignore
                      "fetched": today()}
    rc = page_rcats(sorted({normd_title(n) for n, v in out.items() if v["redirect"]}))
    for n, v in out.items():
        v["rcats"] = rc.get(normd_title(n), []) if v["redirect"] else []
    return out


def normd_title(n: str) -> str:
    t = n.strip().replace("_", " ")
    return t[:1].upper() + t[1:]


def link_title(url: str) -> str | None:
    if "wikipedia.org/wiki/" not in url:
        return None
    return urllib.parse.unquote(url.split("/wiki/", 1)[1]).replace("_", " ")


def links_of(cid: str) -> dict[str, str]:
    """bank/links/<id>.json's answers. Every approved category has one (the links stage), so a missing file is an
    error, not "no sources"."""
    f = REPO / "bank" / "links" / f"{cid}.json"
    if not f.exists():
        raise FileNotFoundError(f"{f}: no links file (run the pipeline's links stage)")
    return json.loads(f.read_text()).get("answers", {})


def ensure(cid: str, answers: list[str], extra_names: list[str] = (), refresh: bool = False) -> dict:  # pyright: ignore
    """Fill the cache for these answers' linked articles and for `extra_names` (what each is on Wikipedia: the
    guard's evidence); returns the cache."""
    c = load(cid)
    links = links_of(cid)
    titles = sorted({t for a in answers if (t := link_title(links.get(a, ""))) and "#" not in t})
    need_t = [t for t in titles if refresh or t not in c["articles"]]
    for i in range(0, len(need_t), SAVE_EVERY):  # progress survives a later failure
        c["articles"].update(fetch_articles(need_t[i:i + SAVE_EVERY]))
        save(cid, c)
    names = sorted(set(extra_names))  # the guard's evidence; answers' own names are not read (the gate uses the article)
    need_n = [n for n in names if refresh or n not in c["names"]]
    for i in range(0, len(need_n), SAVE_EVERY * 2):
        c["names"].update(fetch_names(need_n[i:i + SAVE_EVERY * 2]))
        save(cid, c)
    return c


def own_article(name: str, aliases: list[str], url: str, c: dict) -> tuple[dict | None, str]:
    """The answer's own article from the cache, or (None, why not)."""
    t = link_title(url or "")
    if t is None:
        return None, "no Wikipedia link"
    if "#" in t:
        return None, f"linked to a section ({t})"
    a = c["articles"].get(t)
    if a is None:
        raise KeyError(f"{t!r} is not in the alias-sources cache: ensure() first")
    if a["missing"]:
        return None, f"no article {t!r}"
    if a.get("disambiguation"):
        return None, f"{a['title']!r} is a disambiguation page"
    title = QUAL.sub("", a["title"]).strip()
    keys = {norm(k) for k in [name, *aliases] if norm(k)}
    tk = norm(title)
    if tk in keys or norm(a["title"]) in keys:
        return a, "title"
    in_lead = {norm(b) for b in bold_names(a.get("lead", ""))}
    names = [name, *aliases]
    # Whole words, not substrings: "Go" linked to "Google" is not Google's other name (review of #14).
    if any(holds_words(n, title) and norm(n) != tk for n in names) and not keys & in_lead:
        return None, f"a narrower thing than {a['title']!r}"
    if any(holds_words(title, n) for n in names):
        return a, "title holds the name"
    if keys & in_lead:
        return a, "named in bold in the lead"
    return None, f"{a['title']!r} is another subject (name not in its title or lead)"


WORD = re.compile(r"[^\W_]+")


def holds_words(outer: str, inner: str) -> bool:
    """`inner`'s words, normalized, are a run of `outer`'s words ("Sunway SW26010" holds "SW26010")."""
    o = [w for w in (norm(x) for x in WORD.findall(outer)) if w]
    i = [w for w in (norm(x) for x in WORD.findall(inner)) if w]
    return bool(i) and any(o[j:j + len(i)] == i for j in range(len(o) - len(i) + 1))


def sentence_with(lead_html: str, alias: str) -> str:
    text = plain(lead_html)
    for s in re.split(r"(?<=[.!?])\s+(?=[A-Z])", text):
        if alias.casefold() in s.casefold():
            return s[:300]
    return text[:200]


def candidates(cid: str, entries: list[dict], c: dict) -> tuple[dict[str, dict[str, list[str]]], dict[str, str]]:
    """{answer: {alias: [source evidence, ...]}} for entries ({name, aliases}) with their own article, and
    {answer: why it has no source} for the rest. The answer's own keys and plain junk are left out here; collisions
    and everything else are alias-pass.py's checks."""
    links = links_of(cid)
    out: dict[str, dict[str, list[str]]] = {}
    skipped: dict[str, str] = {}
    for e in entries:
        a, why = own_article(e["name"], e["aliases"], links.get(e["name"], ""), c)
        if a is None:
            skipped[e["name"]] = why
            continue
        own = {norm(k) for k in [e["name"], *e["aliases"], a["title"], QUAL.sub("", a["title"])]}
        found: dict[str, list[str]] = {}

        def add(alias: str, ev: str) -> None:
            alias = re.sub(r"\s+", " ", QUAL.sub("", alias)).strip(" ,;:\"'")
            k = norm(alias)
            if not k or k in own or LEGAL.search(alias) or DOMAIN.search(alias):
                return
            for o in own:  # the answer's own name plus a version or edition: a variant, not another name
                if o and k.startswith(o) and k != o and VERSION.match(_rest(alias, o)):
                    return
            if alias not in found:
                found[alias] = []
            if ev not in found[alias]:
                found[alias].append(ev)

        lead = a.get("lead", "")
        for b in bold_names(lead):
            add(b, f'lead: "{sentence_with(lead, b)}"')
        for w in a.get("wikidata", []):
            add(w, "Wikidata alias")
        for r, rc in a.get("redirects", {}).items():
            if not any(JUNK_RCAT.search(x) for x in rc):
                add(r, f"Wikipedia redirect to {a['title']!r}" + (f" ({', '.join(rc[:3])})" if rc else ""))
        if found:
            out[e["name"]] = found
    return out, skipped


def _rest(alias: str, own_key: str) -> str:
    """What is left of `alias` after a prefix whose normalized form is `own_key` (the answer's own name)."""
    acc = ""
    for i in range(len(alias)):
        acc = norm(alias[:i + 1])
        if acc == own_key:
            return alias[i + 1:].strip(" -:")
    return alias


def evidence(name: str, c: dict) -> str:
    """What a name is on Wikipedia, from the cache (the guard's 'wikipedia for the other name')."""
    v = c["names"].get(name)
    if v is None:
        raise KeyError(f"{name!r} is not in the alias-sources cache: ensure() with it first")
    if v["to"] is None:
        return "no article"
    if v["disambiguation"]:
        return f'"{v["to"]}" is a disambiguation page'
    if v["redirect"]:
        return f'redirects to "{v["to"]}"' + (f" ({', '.join(v['rcats'][:3])})" if v.get("rcats") else "")
    return f'article "{v["to"]}"'


def main() -> int:
    argv = sys.argv[1:]
    if not argv or argv[0] not in ("fetch", "show"):
        raise SystemExit(__doc__)
    cmd, rest = argv[0], argv[1:]
    refresh = "--refresh" in rest
    ids = [a for a in rest if not a.startswith("--")]
    files = BE.bank_files()
    if "--approved" in rest:
        ids = sorted(c for c, p in files.items() if BE.Bank(p).status == "approved")
    if cmd == "fetch":
        for cid in ids:
            b = BE.Bank(files[cid])
            names = [e.name for _, e in b.tiered()]
            c = ensure(cid, names, refresh=refresh)
            print(f"{cid}: {len(c['articles'])} articles, {len(c['names'])} names", flush=True)
        return 0
    cid = ids[0]
    b = BE.Bank(files[cid])
    es = [{"name": e.name, "aliases": e.names[1:]} for _, e in b.tiered()]
    if len(ids) > 1:
        es = [e for e in es if e["name"] in ids[1:]]
    got, skipped = candidates(cid, es, load(cid))
    for n, als in got.items():
        print(n)
        for a, ev in als.items():
            print(f"  {a}: {' / '.join(ev)}")
    print(f"{len(got)} with candidates; skipped {len(skipped)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Discover authorities: web pages that ENUMERATE a category, found by web search rather than named from memory.

Usage: [NULLION_AUTHORITY_MODEL=<model id>] python3 -I scripts/bank/discover-authorities.py <id>... | --approved | --drafts [--jobs J] [--recheck]
       --recheck refetches the pages a previous run found (design/authority/discovery/<id>.json) without searching.

Per category, one lean `claude -p` call (Opus, no settings, a short system prompt, only the WebSearch tool;
measured 2026-12-05 at ~28k input and ~0.9k output tokens; Haiku ~17k and ~1.3k) proposes up to 6 pages. Every page is then fetched
here (generic client name, nothing about the user) and parsed mechanically; page text never goes back to a model.
For each page:
  - head: how many of the bank's head answers (Off-by-one to Memory leak, plus the obvious-answer list) it names: a
    page naming few of them is not a list of this category;
  - bank: how many of all the bank's answers it names;
  - new: its list items, table cells and link texts that no bank name or alias matches (examples, for a person).
A page that names at least half the head is a candidate authority. Writes design/authority/discovery/<id>.md and
summary.md. It adds nothing: adopting an authority means a fetch-references.py source and an authorities.json entry.
"""
import concurrent.futures
import html
import json
import os
import pathlib
import re
import unicodedata
import sys
import urllib.error
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

# Opus by default (owner, 2026-12-05): on 10 categories its pages held every real answer Haiku's and Sonnet's did,
# plus 216 (scripts/research/searcher-compare.py). NULLION_AUTHORITY_MODEL runs another model into its own folder.
MODEL = os.environ.get("NULLION_AUTHORITY_MODEL") or llm.OPUS_MODEL
OUT = REPO / "design" / "authority" / "discovery" / (MODEL if os.environ.get("NULLION_AUTHORITY_MODEL") else "")
RECHECK = "--recheck" in sys.argv  # refetch and remeasure the pages already found; no searching
UA = "nullion-research/1.0 (trivia answer bank; source discovery)"
SYSTEM = "You are a careful research assistant. Use only the tools you are given. Reply with only what is asked."
HEAD_TIERS = ("Off-by-one", "Works on my machine", "Null pointer exception", "Memory leak")


def search(cid: str, prompt_text: str, accepts: str) -> list[dict]:
    ask = f"""Find web pages that ENUMERATE the members of this computing-trivia category, so a script can harvest
them: "{prompt_text}" (counts: {accepts or 'any named kind of it'}). Prefer authoritative, complete lists: official
references and specification indexes, maintained registries, source-code tables, Wikipedia "List of" pages. Skip
articles that only mention a few. Use at most 3 web searches; do not fetch pages.
Reply with ONLY a JSON object: {{"pages": [{{"url": "https://...", "why": "what it lists"}}]}} with up to 6 pages."""
    cmd = ["claude", "-p", "--model", MODEL, "--tools", "WebSearch", "--allowedTools", "WebSearch",
           "--output-format", "json", "--no-session-persistence", "--disable-slash-commands", "--setting-sources", "",
           "--system-prompt", SYSTEM]
    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "discover.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    text = ""
    for _ in range(2):
        r = llm.run_group(cmd, stdin=ask)
        env = json.loads(r.stdout) if r.stdout.strip().startswith("{") else {}
        u = env.get("usage", {})
        with log.open("a") as f:
            f.write(f"--- discover call, exit {r.returncode}, usage: {u.get('input_tokens', 0) + u.get('cache_creation_input_tokens', 0) + u.get('cache_read_input_tokens', 0)} in, {u.get('output_tokens', 0)} out\n{env.get('result', r.stderr)[:3000]}\n")
        text = env.get("result", "")
        m = re.search(r"\{.*\}", text, re.S)
        try:
            pages = json.loads(m.group(0))["pages"] if m else None
        except (json.JSONDecodeError, KeyError, TypeError):
            pages = None
        if isinstance(pages, list) and all(isinstance(p, dict) and str(p.get("url", "")).startswith("http") for p in pages):
            return pages[:6]
        if any(k in (text + r.stderr) for k in ("usage limit", "hit your", "out of usage")):
            raise llm.LLMError(f"{cid}: usage limit: {(text + r.stderr)[:200]}")
    raise llm.LLMError(f"{cid}: discovery returned no usable pages: {text[:200]!r}")


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read(6_000_000).decode(errors="replace")


NAV = {"contents", "current events", "random article", "about wikipedia", "contact us", "help", "learn to edit",
       "community portal", "recent changes", "upload file", "special pages", "donate", "create account", "log in",
       "top", "page", "discussion", "more", "languages", "read", "view source", "view history", "history", "edit",
       "main page", "what links here", "related changes", "permanent link", "privacy policy", "disclaimers",
       "jump to search", "see also", "references", "external links", "index", "modules", "faq", "sign in", "article"}


def strip_legend(t: str) -> str:
    """Drop symbols and invisible characters at the edges: list legends ("🎉 Corange", "⭐ FWK" on awesome lists) and
    zero-width spaces are page decoration, not part of the name. Other symbol (So), format (Cf) and combining marks (M,
    the emoji variation selector) only; a math symbol (⊕SAC^0) or punctuation (%SystemRoot%) stays."""
    edge = lambda c: c.isspace() or unicodedata.category(c) in ("So", "Cf") or unicodedata.category(c).startswith("M")
    i, j = 0, len(t)
    while i < j and edge(t[i]):
        i += 1
    while j > i and edge(t[j - 1]):
        j -= 1
    return t[i:j]


def strip_dots(t: str) -> str:
    """Spaces and trailing dots off the edges, and a leading dot only when no letter or digit follows it: a dot that
    starts a name (.com, .NET, .io) is part of it. Before 2026-12-14 every leading dot went, so the IANA root zone list
    put 714 of top-level-domain's answers in as "com", "io" beside 574 written ".aarp"."""
    t = t.strip().rstrip(" .")
    return re.sub(r"^\.+(?![.\w])", "", t).strip()


def furniture(t: str, numeric: bool = False) -> tuple[str | None, str | None]:
    """(the item as a candidate answer, None) or (None, why it is page furniture): navigation words, citations,
    numbered headings, language links (no Latin letters); a man page's "(2)" section suffix is dropped. In a `numeric`
    category (some answer is a bare number: IEEE 802.18, HTTP 418) an item that starts with a digit is kept: the
    headings and no-letters rules dropped "802.18 – Radio Regulatory TAG" unjudged (owner's miss, 2026-12-06), and
    a non-numeric category's bare numbers (row numbers, years) are dropped by the no-letters rule."""
    t = strip_legend(t)
    t = re.sub(r"\(\d[a-z]?\)$", "", t).strip()
    t = strip_dots(re.split(r"\s+[–—-]\s+|\s*\(|,\s|:\s|;\s", t)[0])  # "ext3 – A journaled ext2" -> "ext3"
    if t.lower().strip("()") in NAV:
        return None, "navigation word"
    if t.startswith("["):
        return None, "citation"
    if numeric and re.match(r"\d", t):
        return t, None
    if re.match(r"^\d+(\.\d+)*\s", t):
        return None, "numbered heading"
    if not re.search(r"[A-Za-z]", t):
        return None, "no Latin letter"
    return t, None


def clean_item(t: str, numeric: bool = False) -> str | None:
    return furniture(t, numeric)[0]


def items(page: str, numeric: bool = False, dropped: dict[str, list[str]] | None = None) -> list[str]:
    """List items, first table cells and link texts: where enumerations live. On a MediaWiki page only the article
    body counts (its sidebar, language links and footer are furniture). `dropped` collects every extracted text that
    is not an item, by reason (furniture, "empty or one character", "over 60 characters"): nothing leaves unrecorded,
    and the extracted count equals the kept (before de-duplication) plus the dropped."""
    body = re.search(r'id="mw-content-text"(.*?)(?:id="catlinks"|class="printfooter"|id="footer")', page, re.S)
    if body:
        page = body.group(1)
        page = re.sub(r'<div[^>]*class="[^"]*(?:navbox|reflist|mw-references)[^"]*".*?</div>', " ", page, flags=re.S)
    out = re.findall(r"<li[^>]*>(.*?)</li>", page, re.S | re.I)
    out += re.findall(r"<tr[^>]*>\s*<t[dh][^>]*>(.*?)</t[dh]>", page, re.S | re.I)
    out += re.findall(r"<a [^>]*>(.*?)</a>", page, re.S | re.I)
    drops: dict[str, list[str]] = {} if dropped is None else dropped
    clean = []
    for x in out:
        t = html.unescape(re.sub(r"<[^>]+>", " ", x))
        t = re.sub(r"\s+", " ", t).strip()
        why = "empty or one character" if len(t) <= 1 else "over 60 characters" if len(t) > 60 else None
        kept = None
        if why is None:
            kept, why = furniture(t, numeric)
        if kept:
            clean.append(kept)
        else:
            drops.setdefault(why or "empty after cleaning", []).append(t)
    if len(clean) + sum(map(len, drops.values())) != len(out):
        raise AssertionError(f"items: {len(out)} extracted, {len(clean)} kept + {sum(map(len, drops.values()))} dropped")
    return list(dict.fromkeys(clean))


def names_in(text_norms: set[str], names: list[list[str]]) -> int:
    return sum(1 for alts in names if any(k in w for a in alts for k in pipeline._norm(a) for w in text_norms))


def check(url: str, head: list[list[str]], allans: list[list[str]], keys: set[str]) -> dict:
    try:
        page = fetch(url)
    except (urllib.error.URLError, OSError, ValueError) as e:
        return {"url": url, "ok": False, "note": f"{type(e).__name__}: {str(e)[:100]}"}
    text = html.unescape(re.sub(r"<[^>]+>", " ", page))
    norms = pipeline._norm(text[:6_000_000])
    numeric = any(re.fullmatch(r"[\d\s.,%-]+", k) for k in keys)
    dropped: dict[str, list[str]] = {}
    its = items(page, numeric, dropped)
    # Every item the bank doesn't hold goes on to the judge (misses.py), whatever its shape. A shape filter here (case,
    # spacing and length like the page's items the bank already has) dropped 148,135 items unjudged, half of all
    # (owner, 2026-12-07: "capping is exactly what we don't want"); with few known answers on a page it dropped every
    # item (hardware-flaw: 1,263 of 1,263). What items() drops as page furniture is kept below, by reason.
    keyless = [t for t in its if not misses.norm(t)]
    new = [t for t in its if misses.norm(t) and misses.norm(t) not in keys]
    if keyless:
        dropped["no letters or digits"] = keyless
    # Every new item is kept, never a prefix: gap triage (authority-finds.py) reads this list as the whole page. A
    # `new[:300]` here once dropped ~1,000 items of a 1,347-item page unseen (Marching cubes among them, 2026-12-06).
    # `new_total` lets the reader check that.
    return {"url": url, "ok": True, "head": names_in(norms, head), "head_total": len(head),
            "bank": names_in(norms, allans), "bank_total": len(allans), "items": len(its),
            "new": new, "new_total": len(new), "numeric": numeric, "furniture_dropped": dropped}


def discover(cid: str) -> dict:
    path = misses.bank_file(cid)
    b = pipeline.parse_bank(path)
    keys = misses.known_keys(path.read_text())
    head = [[a["name"], *a["aliases"]] for t in HEAD_TIERS for a in b["tiers"].get(t, [])]
    ob = REPO / "scripts" / "bank" / "obvious" / f"{cid}.json"
    if ob.exists():
        head += [[e["name"], *e.get("aliases", [])] for e in json.loads(ob.read_text())]
    allans = [[a["name"], *a["aliases"]] for t in b["tiers"].values() for a in t]
    cached = OUT / f"{cid}.json"
    if RECHECK:
        if cached.exists():
            pages = json.loads(cached.read_text())["pages"]
        else:  # reports written before the cache existed: their URLs and reasons are in the markdown
            pages = [{"url": u, "why": w} for u, w in re.findall(r"^- \S+(?: candidate)? (https?://\S+): [^.]*\. ?(.*)$",
                                                               (OUT / f"{cid}.md").read_text(), re.M)]
            pages += [{"url": u, "why": ""} for u in re.findall(r"^- ✗ (https?://\S+):", (OUT / f"{cid}.md").read_text(), re.M)]
    else:
        pages = search(cid, b["prompt"], b["accepts"])
    OUT.mkdir(parents=True, exist_ok=True)
    cached.write_text(json.dumps({"pages": [{"url": p["url"], "why": p.get("why", "")} for p in pages]}, indent=1) + "\n")
    checked = [dict(check(p["url"], head, allans, keys), why=p.get("why", "")) for p in pages]
    for c in checked:
        c["candidate"] = c.get("ok") and c["head"] >= max(3, c["head_total"] // 2)
    rec = {"cid": cid, "prompt": b["prompt"], "status": b["status"], "pages": checked}
    write(rec)
    return rec


def write(rec: dict) -> None:
    md = [f"# Authority discovery: {rec['cid']} ({rec['prompt']})", "",
          "Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names "
          "(a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.", ""]
    for c in sorted(rec["pages"], key=lambda c: -(c.get("head", -1))):
        if not c.get("ok"):
            md.append(f"- ✗ {c['url']}: {c['note']}")
            continue
        mark = "★ candidate" if c["candidate"] else "·"
        md.append(f"- {mark} {c['url']}: head {c['head']}/{c['head_total']}, bank {c['bank']}/{c['bank_total']}, "
                  f"{c['items']} list items. {c['why'][:160]}")
        if c["candidate"] and c["new"]:
            md.append(f"  - new to the bank (examples): {', '.join(c['new'][:20])}")
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{rec['cid']}.md").write_text("\n".join(md) + "\n")
    # The full measurement (every candidate's new items), for gap triage (scripts/bank/misses.py).
    (OUT / f"{rec['cid']}.checked.json").write_text(json.dumps(rec["pages"], indent=1, ensure_ascii=False) + "\n")


def main() -> int:
    argv = sys.argv[1:]
    jobs = int(argv[argv.index("--jobs") + 1]) if "--jobs" in argv else 4
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--jobs")]
    files = list(pipeline.bank_files().values())
    for flag, st in (("--approved", "approved"), ("--drafts", "draft")):
        if flag in argv:
            ids += [p.stem for p in files if pipeline.parse_bank(p)["status"] == st]
    if not ids:
        raise SystemExit(__doc__)
    results, failed = [], []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(discover, c): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            c = futs[f]
            try:
                r = f.result()
                results.append(r)
                print(f"{c}: {sum(1 for p in r['pages'] if p.get('candidate'))} candidate(s) of {len(r['pages'])}", flush=True)
            except (llm.LLMError, OSError, ValueError, SystemExit, pipeline.PipelineError, pipeline.BE.BankEditError) as e:
                failed.append(f"{c}: {e}")
                print(f"{c}: FAILED: {e}", file=sys.stderr, flush=True)
    sj = OUT / "summary.json"
    allrec = json.loads(sj.read_text()) if sj.exists() else {}
    for r in results:
        best = max((p for p in r["pages"] if p.get("ok")), key=lambda p: (p["candidate"], p["head"], p["bank"]), default=None)
        allrec[r["cid"]] = {"status": r["status"], "candidates": sum(1 for p in r["pages"] if p.get("candidate")),
                            "best": best and {k: best[k] for k in ("url", "head", "head_total", "bank", "bank_total")}}
    OUT.mkdir(parents=True, exist_ok=True)
    sj.write_text(json.dumps(allrec, indent=1, sort_keys=True) + "\n")
    md = ["# Authority discovery summary", "", "| category | candidates | best page (head, bank answers named) |", "|---|---|---|"]
    for cid, r in sorted(allrec.items(), key=lambda kv: (kv[1]["candidates"], kv[0])):
        b = r["best"]
        md.append(f"| [{cid}]({cid}.md) | {r['candidates']} | " + (f"{b['url']} ({b['head']}/{b['head_total']}, {b['bank']}/{b['bank_total']})" if b else "none fetched") + " |")
    if failed:
        md += ["", "Failed:", *[f"- {x}" for x in failed]]
    (OUT / "summary.md").write_text("\n".join(md) + "\n")
    print(f"{len(results)} done, {len(failed)} failed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

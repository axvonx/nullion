#!/usr/bin/env python3
"""Source audit: find whole kinds of answers a category's sources never name (linux-tracing-tool read only bcc,
bpftrace and perf-tools script directories, so ftrace's own tracers, mmiotrace among them, were never answers).

Usage: python3 -I scripts/bank/source-audit.py <id>... | --approved | --drafts [--jobs J]

No LLM call of its own (2026-11-29): the pipeline's recall stage asks Haiku once per category for the answers players
would type per sub-kind and for sources that enumerate each sub-kind (scripts/bank/measure/<id>/memory.json). This
script checks that list against the bank and the sources against the world; a category without memory.json is
skipped (run the pipeline's recall stage). Nothing the model said is trusted:
  - a "missing" member counts only if no name or alias in the tiers normalizes to it (an Inbox-only answer is a gap);
  - a Wikipedia category must exist in the local index (scripts/bank/wikilocal.py);
  - a GitHub path must answer `gh api repos/<repo>/contents/<path>`;
  - a local path must exist under ~/nullion-corpora;
  - a URL must answer HTTP 200 (generic client name, nothing about the user).
For a source that exists and lists names (a Wikipedia category, a GitHub or local directory), the audit counts the
names it would add that the bank lacks, and which of the claimed-missing members it contains. Writes
design/source-audit/<id>.md and design/source-audit/summary.md, ranked by verified gaps. It changes no bank file:
adopting a source is the owner's call (add it to the plan, re-harvest).
"""
import concurrent.futures
import json
import pathlib
import re
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal  # noqa: E402  # pyright: ignore[reportMissingImports]
HARVEST = pipeline.load_module("harvest", REPO / "scripts" / "harvest.py")  # what a listing harvest keeps

OUT = REPO / "design" / "source-audit"
CORPORA = pathlib.Path("~/nullion-corpora").expanduser()
UA = "nullion-source-audit/1.0 (trivia answer bank research)"


def local_trees() -> str:
    out = []
    for d in ("src", "kernel", "refs", "refs/git", "refs/wikipedia-lists"):
        p = CORPORA / d
        if p.is_dir():
            names = sorted(x.name for x in p.iterdir() if not x.name.endswith(".source.json"))
            out.append(f"{d}/: {', '.join(names[:80])}")
    return "\n".join(out)


def sourcing(cid: str) -> str:
    plan = REPO / "scripts" / "bank" / "plans" / f"{cid}.json"
    if plan.exists():
        return "pipeline plan: " + json.dumps({k: v for k, v in json.loads(plan.read_text()).items() if k != "covers"})
    src = REPO / "scripts" / "sources" / f"{cid}.py"
    if src.exists():
        doc = re.search(r'"""(.*?)"""', src.read_text(), re.S)
        return "source-first script: " + (doc.group(1).strip()[:1200] if doc else src.name)
    return "unknown (no plan and no source script)"


def bank_keys(path: pathlib.Path) -> set[str]:
    return misses.known_keys(path.read_text())


def strip_name(s: str, prefix: str = "") -> str:
    """A listing entry as an answer: a "(qualifier)", any file extension and the listing's shared prefix dropped."""
    s = re.sub(r"\s*\([^)]*\)$", "", s)
    s = re.sub(r"\.[A-Za-z0-9]{1,5}$", "", s)
    if prefix and s.startswith(prefix):
        s = s[len(prefix):]
    return s.replace("_", " ").replace("-", " ").strip()


def shared_prefix(names: list[str]) -> str:
    """A prefix like `git-` or `sch_` that at least 40% of a listing's entries share, else ''."""
    heads: dict[str, int] = {}
    for n in names:
        m = re.match(r"^([A-Za-z0-9]+[-_])", n)
        if m:
            heads[m.group(1)] = heads.get(m.group(1), 0) + 1
    best = max(heads.items(), key=lambda kv: kv[1], default=("", 0))
    return best[0] if names and best[1] >= 0.4 * len(names) else ""


def split_known(names: list[str], keys: set[str]) -> tuple[list[str], int]:
    """(names new to the bank, how many the bank already has)."""
    pre = shared_prefix(names)
    fresh, known = [], 0
    for n in names:
        ks = {misses.norm(n), misses.norm(strip_name(n)), misses.norm(strip_name(n, pre))} - {""}
        if ks & keys:
            known += 1
        elif ks:
            fresh.append(strip_name(n, pre) or n)
    return fresh, known


def text_hits(text: str, missing: list[str]) -> list[str]:
    """Claimed-missing members a source file's text names (whole words, case and separators ignored)."""
    words = pipeline._norm(text[:8_000_000])
    return [m for m in missing if any(k in w for k in pipeline._norm(m) for w in words)]


URL_CAP = 4_000_000
RELEVANT_MIN, RELEVANT_SHARE = 3, 0.05  # tier answers a listing must share with the bank, in count and as a share


def check_source(s: dict, keys: set[str], missing: list[str], tier: set[str] | None = None) -> dict:
    """{exists, size, yield, new (examples), hits (claimed-missing members it lists), note}."""
    kind, ref = s.get("kind"), (s.get("ref") or "").strip()
    names: list[str] | None = None
    note = ""
    try:
        if kind == "wiki":
            title = (ref if ref.startswith("Category:") else f"Category:{ref}").replace("_", " ")  # the index uses spaces
            if wikilocal.article_count(title) == 0 and not wikilocal.members(title)[1]:
                return {"exists": False, "note": "no such category in the local index"}
            names = wikilocal.members(title)[0]
        elif kind == "github":
            repo, _, path = ref.partition(":")
            path = s.get("path") or path
            r = subprocess.run(["gh", "api", f"repos/{repo}/contents/{path}".rstrip("/")], capture_output=True, text=True, timeout=60)
            if r.returncode != 0:
                return {"exists": False, "note": f"gh api: {r.stderr.strip()[:120] or 'not found'}"}
            d = json.loads(r.stdout)
            if isinstance(d, list):
                # Exactly what harvest.listing would take, as a "dir" listing (subdirectory names) or a "file" listing
                # (file stems): whichever shares more with the tiers. Counting every entry let openssl's crypto/sha
                # (one subdirectory, asm) pass as a big listing.
                dirs = sorted({x["name"] for x in d if x.get("type") == "dir"})
                files = sorted({x["name"].rsplit(".", 1)[0] for x in d if x.get("type") == "file"
                                and x["name"] not in HARVEST.LISTING_BOILERPLATE})
                ref_tier = tier if tier is not None else keys
                overlap_of = lambda ns: len({misses.norm(x) for n in ns for x in (n, strip_name(n))} & ref_tier)  # noqa: E731
                listing_type, names = max((("dir", dirs), ("file", files)), key=lambda kv: (overlap_of(kv[1]), len(kv[1])))
            else:
                raw = subprocess.run(["gh", "api", "-H", "Accept: application/vnd.github.raw", f"repos/{repo}/contents/{path}"],
                                     capture_output=True, text=True, timeout=120)
                hits = text_hits(raw.stdout, missing) if raw.returncode == 0 else []
                return {"exists": True, "hits": hits, "note": f"a file ({d.get('size', '?')} bytes) naming {len(hits)} of the "
                        f"missing{(' (' + ', '.join(hits[:6]) + ')') if hits else ''}: needs an extract regex to harvest"}
        elif kind == "local":
            p = (CORPORA / ref).resolve()
            if not str(p).startswith(str(CORPORA.resolve())) or not p.exists():
                return {"exists": False, "note": "no such path under ~/nullion-corpora"}
            links = p.with_name(p.name.removesuffix(".json").removesuffix(".links.txt") + ".links.txt")
            if p.is_dir():
                names = [x.name for x in p.iterdir() if not x.name.startswith(".")]
            elif links.exists():
                # A fetched Wikipedia list page: its article links (one per line) are the names a plan's extract
                # {"tree": "refs", "file": "wikipedia-lists/<X>.links.txt", "regex": "^(.+)$"} harvests.
                names = [l.strip() for l in links.read_text().splitlines() if l.strip()]
            else:
                hits = text_hits(p.read_text(errors="replace"), missing)
                return {"exists": True, "hits": hits, "note": f"a file ({p.stat().st_size} bytes) naming {len(hits)} of the "
                        f"missing{(' (' + ', '.join(hits[:6]) + ')') if hits else ''}: needs an extract regex to harvest"}
        elif kind == "url":
            req = urllib.request.Request(urllib.parse.quote(ref, safe=":/?#[]@!$&'()*+,;=%"), headers={"User-Agent": UA}, method="GET")
            with urllib.request.urlopen(req, timeout=30) as r:
                raw = r.read(URL_CAP + 1)
            if raw.startswith(b"%PDF"):  # compressed text: a search finds noise ("M3") and misses what is there
                return {"exists": True, "hits": [], "note": "a PDF: opened, not searched"}
            cut = f", only the first {URL_CAP} read" if len(raw) > URL_CAP else ""
            body = raw[:URL_CAP].decode(errors="replace")
            hits = text_hits(re.sub(r"<[^>]+>", " ", body), missing)
            return {"exists": True, "hits": hits, "note": f"HTTP 200, {len(body)} bytes{cut}, naming {len(hits)} of the "
                    f"missing{(' (' + ', '.join(hits[:6]) + ')') if hits else ''}: needs fetching (fetch-references.py) and an extract"}
        else:
            return {"exists": False, "note": f"unknown kind {kind!r}"}
    except (urllib.error.URLError, OSError, ValueError, subprocess.TimeoutExpired, json.JSONDecodeError) as e:
        return {"exists": False, "note": f"{type(e).__name__}: {str(e)[:120]}"}
    if names is None:
        return {"exists": True, "note": note}
    fresh, known = split_known(names, keys)
    pre = shared_prefix(names)
    in_src = {misses.norm(x) for n in names for x in (n, strip_name(n), strip_name(n, pre))}
    hits = [m for m in missing if misses.norm(m) in in_src]
    # Relevance is overlap with the bank's TIER answers only: a listing that shares (almost) none of them is not a list
    # of this category, so its "new" names are noise and its yield doesn't count. Never the model's own "missing"
    # names (hits): those come from the same call that proposed the source, so they vouched for it (Category:Parser
    # generators for compilers, 2026-11-29). `overlap` (share of the listing already in the tiers) ranks sources.
    shared = len({misses.norm(x) for n in names for x in (n, strip_name(n), strip_name(n, pre))} & (tier if tier is not None else keys))
    overlap = shared / len(names) if names else 0.0
    relevant = shared >= RELEVANT_MIN and overlap >= RELEVANT_SHARE
    return {"exists": True, "size": len(names), "known": known, **({"listing_type": listing_type} if kind == "github" else {}), "shared": shared, "overlap": round(overlap, 3),
            "yield": len(fresh) if relevant else 0, "raw_new": len(fresh), "relevant": relevant, "new": fresh[:12], "hits": hits}


def audit_from(cid: str, subkinds: list[dict]) -> dict:
    """subkinds: memory.json's [{name, answers: [{name, aliases, depth}], sources: [...]}]. "in bank" counts the listed
    answers the tiers have a key for; "missing" the rest (an Inbox-only answer is still rejected in play)."""
    path = misses.bank_file(cid)
    b = pipeline.parse_bank(path)
    keys = bank_keys(path)
    tier = {misses.norm(n) for lst in b["tiers"].values() for e in lst for n in [e["name"], *e["aliases"]]}
    rows = []  # "missing" is against the tiers: an Inbox-only answer is still rejected in play, so it is a gap
    for s in subkinds:
        listed = s.get("answers", [])
        have = [a for a in listed if any(misses.norm(n) in tier for n in [a["name"], *a.get("aliases", [])])]
        missing = [a["name"] for a in listed if a not in have]
        srcs = [dict(src, check=check_source(src, keys, missing, tier)) for src in s.get("sources", []) if isinstance(src, dict)]
        rows.append({"name": s["name"], "in_bank": len(have), "missing": missing, "claimed_missing": len(missing), "sources": srcs})
    score = (sum(len(r["missing"]) for r in rows)
             + sum(min(30, x["check"].get("yield", 0)) for r in rows for x in r["sources"]) / 3
             + sum(len(x["check"].get("hits", [])) for r in rows for x in r["sources"]))
    rec = {"cid": cid, "status": b["status"], "answers": sum(len(v) for v in b["tiers"].values()),
           "has_scope": bool(pipeline.scope_text(cid)), "rows": rows, "score": round(score, 1)}
    write_report(rec, b["prompt"])
    return rec


def audit(cid: str) -> dict:
    mem = REPO / "scripts" / "bank" / "measure" / cid / "memory.json"
    if not mem.exists():
        raise ValueError(f"{mem.relative_to(REPO)} missing: run the pipeline's recall stage first")
    return audit_from(cid, json.loads(mem.read_text())["subkinds"])


def write_report(rec: dict, prompt: str) -> None:
    md = [f"# Source audit: {rec['cid']} ({prompt})", "",
          f"Status {rec['status']}, {rec['answers']} tiered answers, scope spec: {'yes' if rec['has_scope'] else 'NO (sub-kinds below are Haiku proposals)'}.",
          "Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).", ""]
    for r in sorted(rec["rows"], key=lambda r: -len(r["missing"])):
        md += [f"## {r['name']} · ~{r['in_bank']} in bank · {len(r['missing'])} verified missing", ""]
        if r["missing"]:
            md += [f"Missing: {', '.join(r['missing'])}", ""]
        for s in r["sources"]:
            c = s["check"]
            ref = s.get("ref", "") + (f" {s['path']}" if s.get("path") else "")
            if not c.get("exists"):
                md.append(f"- ✗ {s.get('kind')} `{ref}`: {c.get('note')}")
            elif "yield" in c:
                md.append(f"- {'✓' if c['relevant'] else '~'} {s.get('kind')} `{ref}`: {c['size']} entries, {c['known']} already in the bank, "
                          f"{c['raw_new']} new, {c.get('overlap', 0):.0%} of it already in the tiers" + ("" if c["relevant"] else " (shares almost nothing with the bank's tiers: probably not a list of this category)")
                          + (f"; lists {len(c['hits'])} of the missing ({', '.join(c['hits'][:6])})" if c["hits"] else "")
                          + (f". New: {', '.join(c['new'][:10])}" if c["new"] else ""))
            else:
                md.append(f"- ✓ {s.get('kind')} `{ref}`: {c.get('note')}")
        md.append("")
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{rec['cid']}.md").write_text("\n".join(md))


def main() -> int:
    argv = sys.argv[1:]
    jobs = int(argv[argv.index("--jobs") + 1]) if "--jobs" in argv else 8
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--jobs")]
    files = list(pipeline.bank_files().values())
    for flag, st in (("--approved", "approved"), ("--drafts", "draft")):
        if flag in argv:
            ids += [p.stem for p in files if pipeline.parse_bank(p)["status"] == st and pipeline.parse_bank(p)["tiers"]]
    if not ids:
        raise SystemExit(__doc__)
    results, failed = [], []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(audit, c): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            c = futs[f]
            try:
                r = f.result()
                results.append(r)
                print(f"{c}: score {r['score']}, {sum(len(x['missing']) for x in r['rows'])} listed answers missing", flush=True)
            except (OSError, ValueError, SystemExit, pipeline.PipelineError) as e:
                failed.append(f"{c}: {e}")
                print(f"{c}: FAILED: {e}", file=sys.stderr, flush=True)
    prev = OUT / "summary.json"
    allrec = json.loads(prev.read_text()) if prev.exists() else {}
    for r in results:
        allrec[r["cid"]] = {k: r[k] for k in ("status", "answers", "has_scope", "score")} | {
            "missing": sum(len(x["missing"]) for x in r["rows"]),
            "top": sorted(((x["name"], len(x["missing"])) for x in r["rows"]), key=lambda t: -t[1])[:2],
            "best_source": max(((s.get("ref", "") + (" " + s["path"] if s.get("path") else ""), s["check"].get("yield", 0))
                                for x in r["rows"] for s in x["sources"] if s["check"].get("exists")), key=lambda t: t[1], default=("", 0))}
    prev.write_text(json.dumps(allrec, indent=1, ensure_ascii=False, sort_keys=True) + "\n")
    md = ["# Source audit summary", "", "Ranked by verified gaps (missing members no bank name matches, plus new names from sources that exist).",
          "", "| category | status | answers | scope | verified missing | thinnest sub-kinds | best verified source (new names) |", "|---|---|---|---|---|---|---|"]
    for cid, r in sorted(allrec.items(), key=lambda kv: -kv[1]["score"]):
        md.append(f"| [{cid}]({cid}.md) | {r['status']} | {r['answers']} | {'yes' if r['has_scope'] else 'no'} | {r['missing']} | "
                  + "; ".join(f"{n} ({k})" for n, k in r["top"]) + f" | `{r['best_source'][0]}` ({r['best_source'][1]}) |")
    if failed:
        md += ["", "Failed:", *[f"- {x}" for x in failed]]
    (OUT / "summary.md").write_text("\n".join(md) + "\n")
    print(f"{len(results)} audited, {len(failed)} failed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

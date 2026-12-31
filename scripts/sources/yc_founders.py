#!/usr/bin/env python3
"""Every founder Y Combinator's own directory names, active and defunct companies alike. Stdlib only.

  python3 -I scripts/sources/yc_founders.py fetch [--limit N]     writes directories/yc-founders.tsv (resumable)

Why (owner, 2026-12-30): "Name a tech company founder or CEO" was sourced from Wikipedia categories, so a startup
founder without an article (Will Bryk of Exa) could not enter, though a player near Silicon Valley can name a dozen.

Source: the company list is github.com/yc-oss/api's daily mirror of YC's directory; the founders are only on each
company's own page (ycombinator.com/companies/<slug>, allowed by its robots.txt), as JSON in the page's `data-page`.
Kept: name, title, company, batch, status, top-company flag. Never kept: biographies, photos, links.

One line per founder and company, tab-separated, sorted. A company already in the file is not fetched again unless its
batch is under RECHECK_DAYS old (new companies add founders). Requests are spaced to RATE a second over WORKERS
connections; a 429 or 5xx waits and retries; a page that still fails, or has no founder data, is listed at the end
and makes the exit status 1: nothing is dropped quietly. A company page that is gone (404) is listed too.
"""
import argparse
import concurrent.futures as cf
import html
import json
import pathlib
import re
import sys
import threading
import time
import urllib.error
import urllib.request

OUT = pathlib.Path(__file__).resolve().parent / "directories" / "yc-founders.tsv"
LIST = "https://yc-oss.github.io/api/companies/all.json"
PAGE = "https://www.ycombinator.com/companies/{}"
FIELDS = ["slug", "company", "batch", "status", "top", "name", "title"]
RATE, WORKERS, RECHECK_DAYS = 4.0, 4, 180
_gate, _next = threading.Lock(), [0.0]


def get(url: str) -> str:
    for attempt in range(5):
        with _gate:
            wait = _next[0] - time.monotonic()
            _next[0] = max(_next[0], time.monotonic()) + 1 / RATE
        if wait > 0:
            time.sleep(wait)
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "generic-client/1.0"})
            with urllib.request.urlopen(req, timeout=40) as r:
                return r.read().decode("utf-8")
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or attempt == 4:
                raise
            time.sleep(min(60, int(e.headers.get("Retry-After") or 5 * 2 ** attempt)))
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            if attempt == 4:
                raise
            time.sleep(5 * 2 ** attempt)
    raise AssertionError("unreachable")


def founders(page: str) -> list[tuple[str, str]]:
    """(name, title) of each founder in a company page. Raises when the page's shape is not the one we know."""
    m = re.search(r'data-page="([^"]*)"', page)
    if not m:
        raise ValueError("no data-page")
    company = json.loads(html.unescape(m.group(1)))["props"]["company"]
    clean = lambda s: " ".join((s or "").split())
    return [(clean(f["full_name"]), clean(f.get("title"))) for f in company["founders"] if clean(f["full_name"])]


def read(path: pathlib.Path = OUT) -> list[dict]:
    lines = path.read_text().splitlines()
    if lines[0].split("\t") != FIELDS:
        raise ValueError(f"{path}: unexpected header {lines[0]!r}")
    return [dict(zip(FIELDS, x.split("\t"), strict=True)) for x in lines[1:]]


def write(rows: list[dict]) -> None:
    OUT.parent.mkdir(exist_ok=True)
    body = sorted({"\t".join(r[f].replace("\t", " ") for f in FIELDS) for r in rows})
    tmp = OUT.with_suffix(".tmp")
    tmp.write_text("\n".join(["\t".join(FIELDS), *body]) + "\n")
    tmp.replace(OUT)


def fetch(limit: int | None) -> int:
    companies = json.loads(get(LIST))
    rows = read() if OUT.exists() else []
    have = {r["slug"] for r in rows}
    recent = time.time() - RECHECK_DAYS * 86400
    todo = [c for c in companies if c["slug"] not in have or (c.get("launched_at") or 0) > recent][:limit]
    print(f"{len(companies)} companies, {len(todo)} to fetch", flush=True)
    failed, empty = [], []

    def one(c: dict) -> list[dict]:
        base = {"slug": c["slug"], "company": " ".join(c["name"].split()), "batch": c["batch"], "status": c["status"],
                "top": "1" if c.get("top_company") else "0"}
        return [{**base, "name": n, "title": t} for n, t in founders(get(PAGE.format(c["slug"])))]

    with cf.ThreadPoolExecutor(WORKERS) as pool:
        jobs = {pool.submit(one, c): c["slug"] for c in todo}
        for i, job in enumerate(cf.as_completed(jobs), 1):
            slug = jobs[job]
            try:
                got = job.result()
            except (OSError, ValueError, KeyError) as e:
                failed.append(f"{slug}: {type(e).__name__} {e}")
                continue
            if not got:
                empty.append(slug)
            else:
                rows = [r for r in rows if r["slug"] != slug] + got if slug in have else rows + got
            if i % 250 == 0:
                write(rows)
                print(f"{i}/{len(todo)}: {len(rows)} founders, {len(empty)} pages naming none, {len(failed)} failed", flush=True)
    write(rows)
    print(f"done: {len(rows)} founder lines; {len(empty)} pages name no founder: {', '.join(empty)}")
    print(f"{len(failed)} failed" + "".join("\n  " + f for f in failed))
    return 1 if failed else 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Founders named by Y Combinator's directory.")
    ap.add_argument("cmd", choices=["fetch"])
    ap.add_argument("--limit", type=int)
    sys.exit(fetch(ap.parse_args().limit))

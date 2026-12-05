#!/usr/bin/env python3
"""Search-optimal queries for every answer: bank/search/<id>.json maps each tier answer's canonical name to the web
search a player lands on when they click that answer on the end card's answer sheet. Stdlib only.

  python3 -I scripts/bank/search-names.py <id>... | --all [--jobs N] [--batch N] [--rewrite]

Covers every category that is not retired (approved and draft), every tier line (never the Inbox). Re-runnable:
only missing keys are asked for, keys that are no longer an answer are dropped, existing queries are kept (your
edits win; --rewrite asks again for all). Queries come from Claude Haiku through llm.py (lean calls). A reply that
misses a key, adds one, or returns an empty / URL / multi-line query fails loudly; nothing is guessed.
Log: scripts/bank/runs/<id>/logs/search-names.log (usage lines show tokens).
"""
import argparse
import concurrent.futures
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))  # python -I drops the script dir from sys.path
import llm  # noqa: E402
import bankedit  # noqa: E402  # pyright: ignore[reportMissingImports]

TIER_HEADINGS = ["Off-by-one", "Works on my machine", "Null pointer exception", "Memory leak", "Race condition",
                 "Heisenbug", "Bit Flip"]
OUT = REPO / "bank" / "search"
URL_RX = re.compile(r"https?:|www\.|://|\.(com|org|net|io)/", re.I)

PROMPT = """You write web-search queries for a computing trivia game. After a round, each answer is shown as a link; \
clicking it runs a web search (Google) for your query, so the player can read about that answer.

Category prompt: "{prompt}"
Scope: {scope}

For EACH answer below write the search-optimal query: unambiguous, expanded where the name is an abbreviation, with \
just enough context that the first results are about the right thing in the sense of this category. Rules:
- A plain, already-unambiguous name stays as it is (or nearly): "Dijkstra's algorithm" stays "Dijkstra's algorithm".
- Add the category noun or domain only when the name alone is ambiguous or opaque: "Python" -> "Python programming \
language"; "Unity" -> "Unity game engine"; "301" -> "HTTP 301 Moved Permanently"; "JPS" -> "Jump Point Search \
pathfinding"; "CrowdStrike outage" -> "2024 CrowdStrike outage".
- Expand acronyms when that helps ("RSDP" -> "ACPI RSDP root system description pointer"), keeping the original term in the query.
- Plain words, 1 to 8 words typically, no quotes, no operators, no URLs, no site: filters, no commentary.
- The answer text is the ground truth for what to search; do not substitute a different thing.

Answers (JSON list):
{names}

Reply with ONE JSON object mapping every answer, spelled exactly as given, to its query. No other text."""


def parse(path: pathlib.Path) -> dict:
    lines = path.read_text().split("\n")
    status = re.search(r"status:\s*(\w+)", "\n".join(lines[:4]))
    accepts = next((l[1:].strip().removeprefix("Accepts:").strip() for l in lines if l.startswith(">")), "")
    names, sec = [], None
    for l in lines:
        if l.startswith("## "):
            sec = l[3:].strip()
        elif l.startswith("- ") and sec in TIER_HEADINGS:
            names.append(re.sub(r"\s+\(auto\)$", "", l[2:].strip()).split(" | ")[0].strip())
    dupes = {n for n in names if names.count(n) > 1}
    if dupes:
        raise SystemExit(f"{path}: duplicate answers {sorted(dupes)[:5]}")
    return {"prompt": lines[0].removeprefix("# ").strip(), "status": status.group(1) if status else "?",
            "accepts": accepts, "names": names}


def categories() -> dict[str, pathlib.Path]:
    out = {}
    for p in sorted((REPO / "bank").glob("*/*.md")):
        if p.parent.name in ("reports", "links", "search"):
            continue
        if p.stem in out:
            raise SystemExit(f"category id {p.stem} exists in two domains")
        out[p.stem] = p
    return out


def check_query(name: str, q) -> str:
    if not isinstance(q, str) or not q.strip():
        raise ValueError(f"query for {name!r} is empty or not a string")
    q = q.strip()
    if "\n" in q or len(q) > 120 or URL_RX.search(q):
        raise ValueError(f"query for {name!r} must be one short plain query, not a URL: {q[:80]!r}")
    return q


def ask(cid: str, cat: dict, names: list[str]) -> dict[str, str]:
    scope_file = HERE / "scopes" / f"{cid}.md"
    scope = cat["accepts"]
    if scope_file.exists():
        para = [p for p in scope_file.read_text().split("\n\n")[1:2]]
        if para:
            scope = para[0].strip()
    prompt = PROMPT.format(prompt=cat["prompt"], scope=scope or "(none)", names=json.dumps(names, ensure_ascii=False))

    def validate(obj):
        if not isinstance(obj, dict):
            raise ValueError("reply must be a JSON object")
        missing = [n for n in names if n not in obj]
        extra = [k for k in obj if k not in names]
        if missing or extra:
            raise ValueError(f"keys must be exactly the answers: missing {missing[:8]}, unexpected {extra[:8]}")
        return {n: check_query(n, obj[n]) for n in names}

    log = HERE / "runs" / cid / "logs" / "search-names.log"
    return llm.call("haiku", prompt, validate, log=log)


def run(cid: str, path: pathlib.Path, batch: int, rewrite: bool) -> str:
    cat = parse(path)
    if not cat["names"]:
        return f"{cid}: no answers yet (Inbox only), no file"
    dest = OUT / f"{cid}.json"
    have = json.loads(dest.read_text()) if dest.exists() and not rewrite else {}
    keep = {n: have[n] for n in cat["names"] if n in have}
    todo = [n for n in cat["names"] if n not in keep]
    for i in range(0, len(todo), batch):
        keep.update(ask(cid, cat, todo[i:i + batch]))
        write(dest, path, keep)  # progress survives a later batch failing
    write(dest, path, keep)
    dropped = len(have) - len([n for n in have if n in keep and n in cat["names"]])
    return f"{cid}: {len(cat['names'])} answers, {len(todo)} asked, {dropped} stale dropped"


def write(dest: pathlib.Path, path: pathlib.Path, got: dict[str, str]) -> None:
    """Merge `got` into bank/search/<id>.json under the bank lock, keyed to the bank as it is now. The queries were
    asked minutes ago from a snapshot; a rename or removal may have landed since (bankedit.write re-keys this file
    under the lock), and writing the snapshot's keys would undo it. So: a name the bank no longer has is dropped, and
    a name only the file has (a rename's new key) keeps the file's query. So a --rewrite that fails partway keeps
    the old queries for the names it had not reached yet (before 2026-12-05 they were dropped)."""
    OUT.mkdir(exist_ok=True)
    with bankedit.bank_lock():
        order = parse(path)["names"]
        now = json.loads(dest.read_text()) if dest.exists() else {}
        out = {n: got[n] if n in got else now[n] for n in order if n in got or n in now}
        bankedit.atomic_write(dest, json.dumps(out, indent=1, ensure_ascii=False) + "\n")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--batch", type=int, default=120)
    ap.add_argument("--rewrite", action="store_true")
    a = ap.parse_args()
    cats = categories()
    ids = list(cats) if a.all else a.ids
    if not ids:
        ap.error("give category ids or --all")
    work = []
    for cid in ids:
        if cid not in cats:
            raise SystemExit(f"no category {cid}")
        if parse(cats[cid])["status"] == "retired":
            continue
        work.append(cid)
    failed = 0
    with concurrent.futures.ThreadPoolExecutor(a.jobs) as ex:
        futs = {ex.submit(run, c, cats[c], a.batch, a.rewrite): c for c in work}
        for f in concurrent.futures.as_completed(futs):
            try:
                print(f.result(), flush=True)
            except Exception as e:  # reported per category, then the exit code is non-zero
                failed += 1
                print(f"FAILED {futs[f]}: {e}", file=sys.stderr, flush=True)
    # stale files of retired or deleted categories
    for f in OUT.glob("*.json"):
        if f.stem not in work and (f.stem not in cats or parse(cats[f.stem])["status"] == "retired"):
            print(f"note: {f.name} belongs to a retired or missing category", file=sys.stderr)
    if failed:
        raise SystemExit(f"{failed} categories failed")


if __name__ == "__main__":
    main()

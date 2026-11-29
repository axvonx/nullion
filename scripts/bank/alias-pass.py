#!/usr/bin/env python3
"""Alias pass: ask Haiku for the other names players type for answers already in a category, and for entries that
name the same thing (DXT5 / BC3), then filter the proposals mechanically. Stdlib + the lean Claude CLI (llm.py).

Usage: python3 -I scripts/bank/alias-pass.py <id>... | --drafts | --all [--dry-run] [--jobs J]

The model is asked only for names that `normalize` (case, spaces, punctuation) and the game's phrasings (plurals,
prompt tails) do not already reach: initialisms in real use, symbol spellings (αβ pruning), former and vendor names,
an acronym's expansion or an expansion's acronym. Every proposal is then checked:
  - dropped when it normalizes to a key the entry already has, or is a plural of one;
  - dropped when it normalizes to another entry's name or alias, the Inbox included, or when two entries are
    proposed the same alias (an ambiguous alias would make a guess score as the wrong answer);
  - dropped when it contains another entry's name as whole words ("S3TC DXT5" on BC3 while DXT5 is its own entry);
  - dropped when it is shorter than 3 characters normalized, or a single common English word (/usr/share/dict/words).
What survives is applied directly to an `(auto)` line in a draft category (owner decision, 2026-11-29). A confirmed
line, or any line of an approved category, only gets a proposal in the report: scripts never edit confirmed lines.
Merges (entries naming the same thing) are always report-only: folding an entry away is the owner's call.

Reports: design/aliases/<id>.md per category (applied, proposed, merges, dropped with the reason) and
design/aliases/summary.md. Regenerates bank/index.md after writing.
"""
import concurrent.futures
import pathlib
import re
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]  (norm = the game's normalize)
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]  (TIER_HEADINGS, scope_block)

OUT = REPO / "design" / "aliases"
WORDS_FILE = pathlib.Path("/usr/share/dict/words")
CHUNK = 150  # entries asked about per call (the whole name list is always shown, for merges and collisions)


def words() -> set[str]:
    if not WORDS_FILE.exists():
        raise SystemExit(f"{WORDS_FILE} missing: the common-word filter needs it")
    return {w.strip().lower() for w in WORDS_FILE.read_text().splitlines() if w.strip()}


def entries(path: pathlib.Path) -> tuple[list[dict], set[str]]:
    """Tier entries as {line_no, name, aliases, auto}, and the normalized keys of the Inbox."""
    out, inbox, sec = [], set(), None
    for i, line in enumerate(path.read_text().split("\n")):
        if line.startswith("## "):
            sec = line[3:].strip()
        elif line.startswith("- ") and sec == "Inbox":
            body = re.sub(r"\s*\((?:auto|suggested: [a-z-]+)\)\s*$", "", line[2:])
            inbox |= {misses.norm(p.strip()) for p in body.split("|") if p.strip()}
        elif line.startswith("- ") and sec in pipeline.TIER_HEADINGS:
            auto = line.endswith(" (auto)")
            names = [n.strip() for n in re.sub(r"\s+\(auto\)$", "", line[2:].strip()).split(" | ")]
            out.append({"line": i, "name": names[0], "aliases": names[1:], "auto": auto, "tier": sec})
    return out, inbox


def ask(cid: str, b: dict, es: list[dict], chunk: list[dict]) -> dict:
    listing = "\n".join(f"- {e['name']}" + (f" (aliases: {', '.join(e['aliases'])})" if e["aliases"] else "") for e in es)
    asked = "\n".join(f"- {e['name']}" for e in chunk)
    prompt = f"""You are the alias reviewer for nullion, a computing-trivia game. Category prompt: "{b['prompt']}"; accepts: {b['accepts'] or 'any named kind of it'}.
A player types an answer; it scores when it matches an entry's name or one of its aliases. Matching already ignores
case, spaces, hyphens and punctuation, accepts plurals and forgives small typos, so NEVER propose those variants.

Task 1, aliases: for each entry under ASK ABOUT, list other names that working programmers really use for exactly the
same thing and would type: initialisms and acronyms in real use, the expansion of an acronym (or the acronym of an
expansion), symbol spellings (alpha-beta pruning -> αβ pruning), former names, vendor or product names for it. Only
names you are confident are in real use; most entries need none. Never a broader or narrower thing, a related thing,
a version or variant, or a name another entry in the list already has.

Task 2, merges: groups of entries in the FULL LIST that are the same thing under different names (one is really an
alias of another, e.g. DXT5 and BC3). Not variants, versions or related things.{pipeline.scope_block(cid)}
FULL LIST:
{listing}

ASK ABOUT:
{asked}

Reply with ONLY a JSON object: {{"aliases": {{"<entry name exactly as listed>": ["<alias>", ...]}}, "merges": [{{"keep": "<entry name>", "fold": ["<entry name>", ...], "why": "short reason"}}]}}. Omit entries with no aliases."""
    names = {e["name"] for e in es}

    def check(d):
        if not (isinstance(d, dict) and isinstance(d.get("aliases"), dict) and isinstance(d.get("merges"), list)):
            raise ValueError('expected {"aliases": {...}, "merges": [...]}')
        bad = [k for k in d["aliases"] if k not in names]
        if bad:
            raise ValueError(f"alias keys not entry names exactly as listed: {bad[:5]}")
        for k, v in d["aliases"].items():
            if not (isinstance(v, list) and all(isinstance(x, str) and x.strip() for x in v)):
                raise ValueError(f"{k!r}: aliases must be a list of non-empty strings")
        for m in d["merges"]:
            if not (isinstance(m, dict) and m.get("keep") in names and isinstance(m.get("fold"), list)
                    and m["fold"] and all(f in names and f != m["keep"] for f in m["fold"]) and isinstance(m.get("why"), str)):
                raise ValueError(f"merge {m!r}: keep and fold must be distinct entry names from the list, with a why")
        return d

    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "aliases.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    return llm.call("haiku", prompt, check, log=log)


def embedded(alias: str, name: str, owner_of: dict[str, str]) -> str | None:
    """Another entry whose name or alias is a run of whole words inside this alias ("S3TC DXT5" holds DXT5)."""
    ws = [misses.norm(w) for w in re.split(r"[\s/]+", alias) if misses.norm(w)]
    for i in range(len(ws)):
        for j in range(i + 1, len(ws) + 1):
            o = owner_of.get("".join(ws[i:j]))
            if o is not None and o != name and (i, j) != (0, len(ws)):
                return o
    return None


def plural_of(a: str, keys: set[str]) -> bool:
    return any(a == k + s for k in keys for s in ("s", "es")) or any(k == a + s for k in keys for s in ("s", "es"))


def run(cid: str, dry: bool, dictionary: set[str]) -> dict:
    path = misses.bank_file(cid)
    b = pipeline.parse_bank(path)
    approved = b["status"] == "approved"
    es, inbox_keys = entries(path)
    if not es:
        return {"cid": cid, "skipped": "no tiered answers"}
    proposals: dict[str, list[str]] = {}
    merges: list[dict] = []
    for i in range(0, len(es), CHUNK):
        got = ask(cid, b, es, es[i:i + CHUNK])
        for k, v in got["aliases"].items():
            proposals.setdefault(k, []).extend(v)
        merges += got["merges"]

    own = {e["name"]: {misses.norm(n) for n in [e["name"], *e["aliases"]]} for e in es}
    owner_of = {k: e["name"] for e in es for k in own[e["name"]]}
    proposed_by: dict[str, set[str]] = {}
    for name, als in proposals.items():
        for a in als:
            proposed_by.setdefault(misses.norm(a), set()).add(name)
    keep: dict[str, list[str]] = {}
    dropped: list[str] = []
    for name, als in proposals.items():
        seen = set()
        for a in (x.strip() for x in als):
            k = misses.norm(a)
            why = None
            if k in seen:
                continue
            seen.add(k)
            if len(k) < 3:
                why = "shorter than 3 characters"
            elif k in own[name] or plural_of(k, own[name]):
                why = "matching already reaches it"
            elif k in owner_of:
                why = f"already a key of {owner_of[k]!r}"
            elif k in inbox_keys:
                why = "already in the Inbox"
            elif len(proposed_by[k]) > 1:
                why = f"proposed for several entries ({', '.join(sorted(proposed_by[k]))}): ambiguous"
            elif " " not in a.strip() and re.fullmatch(r"[A-Za-z]+", a.strip()) and a.strip().lower() in dictionary:
                why = "a common English word"
            elif other := embedded(a, name, owner_of):
                why = f"contains another entry's name ({other!r}): a guess would land on the wrong entry"
            if why:
                dropped.append(f"{name} | {a}: {why}")
            else:
                keep.setdefault(name, []).append(a)

    lines = path.read_text().split("\n")
    applied, report_only = [], []
    for e in es:
        new = keep.get(e["name"])
        if not new:
            continue
        if e["auto"] and not approved:
            body = " | ".join([e["name"], *e["aliases"], *new])
            lines[e["line"]] = f"- {body} (auto)"
            applied.append(f"{e['name']}: + {', '.join(new)}")
        else:
            report_only.append(f"{e['name']}: + {', '.join(new)} ({'approved category' if approved else 'confirmed line'})")
    if applied and not dry:
        path.write_text("\n".join(lines))

    md = [f"# Alias pass: {cid} ({b['prompt']})", "",
          f"Status {b['status']}. Generated by scripts/bank/alias-pass.py (Haiku, then mechanical checks).", ""]
    md += ["## Applied to (auto) lines" + (" (dry run: not written)" if dry else ""), "", *([f"- {x}" for x in applied] or ["- none"]), ""]
    md += ["## Proposed (confirmed lines or an approved category: add by hand if right)", "",
           *([f"- {x}" for x in report_only] or ["- none"]), ""]
    md += ["## Possible merges (entries that may be the same thing: merge by hand if right)", "",
           *([f"- keep {m['keep']}, fold {', '.join(m['fold'])}: {m['why']}" for m in merges] or ["- none"]), ""]
    md += ["## Dropped by the checks", "", *([f"- {x}" for x in dropped] or ["- none"]), ""]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{cid}.md").write_text("\n".join(md))
    return {"cid": cid, "applied": len(applied), "proposed": len(report_only), "merges": len(merges), "dropped": len(dropped)}


def main() -> int:
    argv = sys.argv[1:]
    dry = "--dry-run" in argv
    jobs = int(argv[argv.index("--jobs") + 1]) if "--jobs" in argv else 6
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--jobs")]
    files = [p for p in sorted((REPO / "bank").glob("*/*.md")) if p.parent.name != "reports" and p.name != "index.md"]
    if "--all" in argv or "--drafts" in argv:
        if ids:
            raise SystemExit(__doc__)
        want = "draft" if "--drafts" in argv else None
        ids = [p.stem for p in files if want is None or pipeline.parse_bank(p)["status"] == want]
    if not ids:
        raise SystemExit(__doc__)
    dictionary = words()
    results, failed = [], []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(run, c, dry, dictionary): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            c = futs[f]
            try:
                r = f.result()
                results.append(r)
                print(f"{c}: {r}", flush=True)
            except (llm.LLMError, OSError, ValueError, SystemExit) as e:
                failed.append(f"{c}: {e}")
                print(f"{c}: FAILED: {e}", file=sys.stderr, flush=True)
    rows = sorted((r for r in results if "skipped" not in r), key=lambda r: r["cid"])
    md = ["# Alias pass summary", "", "| category | applied | proposed | merges | dropped |", "|---|---|---|---|---|"]
    md += [f"| [{r['cid']}]({r['cid']}.md) | {r['applied']} | {r['proposed']} | {r['merges']} | {r['dropped']} |" for r in rows]
    if failed:
        md += ["", "Failed:", *[f"- {x}" for x in failed]]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "summary.md").write_text("\n".join(md) + "\n")
    if not dry and any(r.get("applied") for r in rows):
        subprocess.run(["npm", "run", "-s", "bank:index"], cwd=REPO, check=True, capture_output=True)
    print(f"{len(rows)} categories: {sum(r['applied'] for r in rows)} entries got aliases, "
          f"{sum(r['proposed'] for r in rows)} proposals, {sum(r['merges'] for r in rows)} possible merges"
          + (f"; FAILED {len(failed)}: {failed}" if failed else ""))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

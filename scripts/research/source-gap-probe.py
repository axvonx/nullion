#!/usr/bin/env python3
"""Which kinds of answer can a category's sources not reach? A model names them, and nothing it says is trusted.

    NULLION_OPUS_MODEL=claude-opus-5-6 python3 -I scripts/research/source-gap-probe.py ask [--run r1] [--only id,id] [--jobs 4]
    python3 -I scripts/research/source-gap-probe.py check            (every run asked so far: matcher, sources, judge)

Owner, 2026-12-21: compare Opus 5.6 with Opus 5.5 on 30 approved categories (15 from calibrate-recall.py's sample,
15 with a known sourcing gap) to rank the pipeline's structural source gaps. Read-only for the bank.

`ask`: per category, the prompt, its scope card and its current sources; the reply groups missing kinds, each with
example answers and sources that list them. Cached in design/recall/source-gap/<model>-<run>/<id>.json.
`check`, over the pooled runs (one verdict per name, whoever named it):
  - the game's matcher (src/data/align-match.test.ts): only names it rejects are misses;
  - every source is opened (source-audit.py's check_source), with the names it is said to list;
  - misses.judge (Haiku, scope card binding) says whether a rejected name is a member;
  - confirmed = a member AND named by an opened source or the title of a Wikipedia article on computing;
  - the harvest record says where the confirmed ones were lost (miss-cause.py).
Writes design/recall/source-gap/checked.json; the report is written from it.
"""
import argparse
import concurrent.futures as cf
import json
import os
import pathlib
import re
import subprocess
import sys

REPO = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts" / "bank"))
import headrecall as HR  # noqa: E402  # pyright: ignore[reportMissingImports]
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal as WL  # noqa: E402  # pyright: ignore[reportMissingImports]

SA = P.load_module("source_audit", REPO / "scripts" / "bank" / "source-audit.py")
MC = P.load_module("miss_cause", REPO / "scripts" / "bank" / "miss-cause.py")
CR = P.load_module("calibrate_recall", REPO / "scripts" / "bank" / "calibrate-recall.py")
OUT = REPO / "design" / "recall" / "source-gap"
KNOWN_GAP = ["operating-system", "monitoring-system", "memory-allocator", "music-software", "penetration-testing-tool",
             "bug", "payment-system", "chatbot", "database", "static-analysis-tool", "profiler", "time-series-database",
             "xr-headset", "texture-compression-format", "linux-system-call"]
KINDS = ("wiki", "github", "local", "url")


def categories() -> list[str]:
    ids = CR.sample(15) + KNOWN_GAP
    if len(set(ids)) != 30:
        raise SystemExit(f"the two halves of the sample overlap: {sorted(i for i in ids if ids.count(i) > 1)}")
    for c in ids:
        if P.parse_bank(P.bank_path(c))["status"] != "approved":
            raise SystemExit(f"{c} is not approved")
    return ids


def prompt_for(cid: str) -> str:
    b = P.parse_bank(P.bank_path(cid))
    n = sum(len(v) for h, v in b["tiers"].items() if h != "Inbox")
    return f"""nullion is a computing-trivia game. Players answer "{b['prompt']}" and any real member should be accepted, above
all the rare ones. (Accepts: {b['accepts'] or 'any named kind of it'}.){P.scope_block(cid)}
The answer list holds {n} answers, harvested from these sources only:
{SA.sourcing(cid)}

Find the STRUCTURAL holes: whole kinds of real members that these sources, by what they are, do not list (their era,
vendor, country, licence, medium, platform, naming level, or because they appeared recently). Not single forgotten
names. Give 4 to 8 kinds, the largest hole first. For each:
- "kind": the kind, in a few words
- "why": what about the current sources makes them miss it, one sentence
- "answers": 6 to 10 real members of that kind that the scope accepts and the current sources probably miss, each
  {{"name": "<usual spelling>", "aliases": ["other names people type"]}}. Only names you are confident are real.
- "sources": 1 to 3 places that ENUMERATE this kind, each {{"kind": "wiki" (ref "Category:..."), "github" (ref
  "owner/repo", path "dir/or/file"), "local" (a path under the corpora below) or "url", "ref": "...", "path": "", "why":
  "short"}}. Each is opened and searched for your answers, so give exact locations.
Local corpora (paths under ~/nullion-corpora):
{SA.local_trees()}

Reply with ONLY JSON: {{"gaps": [{{"kind": "...", "why": "...", "answers": [...], "sources": [...]}}]}}"""


def validate(d: object) -> None:
    if not isinstance(d, dict) or not isinstance(d.get("gaps"), list) or not 3 <= len(d["gaps"]) <= 10:
        raise ValueError('need {"gaps": [4 to 8 kinds]}')
    for g in d["gaps"]:
        if not all(isinstance(g.get(k), str) and g[k].strip() for k in ("kind", "why")):
            raise ValueError("every gap needs a kind and a why")
        if not isinstance(g.get("answers"), list) or not g["answers"] or not isinstance(g.get("sources"), list):
            raise ValueError(f"gap {g['kind']!r} needs answers and sources lists")
        for a in g["answers"]:
            if not isinstance(a, dict) or not str(a.get("name") or "").strip() or not isinstance(a.get("aliases", []), list):
                raise ValueError(f"gap {g['kind']!r}: bad answer {a!r}")
        for s in g["sources"]:
            if not isinstance(s, dict) or s.get("kind") not in KINDS or not str(s.get("ref") or "").strip():
                raise ValueError(f"gap {g['kind']!r}: bad source {s!r}")


def ask(run: str, only: list[str], jobs: int) -> None:
    model = llm.model_id("opus")
    d = OUT / f"{model}-{run}"
    d.mkdir(parents=True, exist_ok=True)

    def one(cid: str) -> str:
        f = d / f"{cid}.json"
        if f.exists():
            return f"{cid}: cached"
        r = llm.call("opus", prompt_for(cid), validate, log=d / "logs" / f"{cid}.log")
        f.write_text(json.dumps({"cid": cid, "model": model, "run": run, **r}, indent=1, ensure_ascii=False) + "\n")
        return f"{cid}: {len(r['gaps'])} kinds, {sum(len(g['answers']) for g in r['gaps'])} answers"
    (d / "logs").mkdir(exist_ok=True)
    failed = []
    with cf.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(one, c): c for c in only or categories()}
        for f in cf.as_completed(futs):
            try:
                print(f.result(), flush=True)
            except llm.LLMError as e:
                failed.append(futs[f])
                print(f"{futs[f]}: FAILED: {e}", flush=True)
    if failed:
        raise SystemExit(f"{len(failed)} calls failed ({', '.join(failed)}): rerun; finished ones are cached")


def match(names: dict[str, list[str]]) -> dict[str, dict[str, str]]:
    i, o = OUT / "match-in.json", OUT / "match-out.json"
    i.write_text(json.dumps(names, ensure_ascii=False))
    o.unlink(missing_ok=True)
    r = subprocess.run(["npx", "vitest", "run", "src/data/align-match.test.ts"], cwd=REPO, capture_output=True, text=True,
                       env={**os.environ, "ALIGN_MATCH": str(i), "ALIGN_OUT": str(o)})
    if r.returncode or not o.exists():
        raise SystemExit(f"matcher failed:\n{r.stdout[-2000:]}{r.stderr[-1000:]}")
    return json.loads(o.read_text())


def article(name: str) -> str | None:
    """The computing article titled with this name. Not an alias and not a redirect: "Ember" confirmed Amazon Ember by
    Ember.js, "DM" confirmed Dameng by Domain/OS (2026-12-21)."""
    for s in HR.SUFFIXES:
        t = WL.resolve(name + s)
        if t and misses.norm(t) == misses.norm(name + s) and not WL.is_disambiguation(t) and HR.computing(t):
            return t
    return None


def check(jobs: int, only: list[str], out: pathlib.Path, judged: bool) -> None:
    runs = [json.loads(f.read_text()) for f in sorted(OUT.glob("claude-*/*.json")) if not only or f.stem in only]
    if not runs:
        raise SystemExit("nothing asked yet")
    named: dict[str, dict[str, dict]] = {}
    for r in runs:
        who = f"{r['model']}-{r['run']}"
        for k, g in enumerate(r["gaps"]):
            for a in g["answers"]:
                key = misses.norm(a["name"])
                x = named.setdefault(r["cid"], {}).setdefault(key, {"name": a["name"], "aliases": set(), "by": []})
                x["aliases"] |= {str(s) for s in a.get("aliases", []) if str(s).strip()}
                x["by"].append([who, k])
    m = match({c: sorted({n for x in v.values() for n in [x["name"], *x["aliases"]]}) for c, v in named.items()})
    for c, v in named.items():
        for x in v.values():
            x["match"] = m[c][x["name"]]
            x["via_alias"] = next((m[c][a] for a in sorted(x["aliases"]) if m[c][a].startswith("accepted")), None)

    def rejected(x: dict) -> bool:
        return not x["match"].startswith("accepted") and not x["via_alias"]

    def sources(r: dict) -> None:
        path = misses.bank_file(r["cid"])
        b = P.parse_bank(path)
        tier = {misses.norm(n) for l in b["tiers"].values() for e in l for n in [e["name"], *e["aliases"]]}
        for g in r["gaps"]:
            miss = [a["name"] for a in g["answers"] if rejected(named[r["cid"]][misses.norm(a["name"])])]
            for s in g["sources"]:
                try:
                    s["check"] = SA.check_source(s, SA.bank_keys(path), miss, tier)
                    if re.match(r"HTTPError: HTTP Error (?!404|410)|URLError|TimeoutError|TimeoutExpired|gh api: .*(403|451)",
                                s["check"].get("note") or ""):
                        s["check"]["exists"] = None  # refused or unreachable is not "no such page"
                except Exception as e:  # noqa: BLE001  # recorded in the report as an unchecked source, never dropped
                    s["check"] = {"exists": None, "note": f"check failed: {type(e).__name__}: {e}"}
            g["missing"] = miss
    def judge(cid: str) -> None:
        text = P.bank_path(cid).read_text()
        todo = [x for x in named[cid].values() if rejected(x)]
        for i in range(0, len(todo), misses.JUDGE_CHUNK):
            part = todo[i:i + misses.JUDGE_CHUNK]
            cache = OUT / "verdicts" / f"{cid}-{i}.json"
            want = [x["name"] for x in part]
            old = json.loads(cache.read_text()) if cache.exists() else []
            vs = old if [v["guess"] for v in old] == want else misses.judge_split(P.parse_bank(P.bank_path(cid))["prompt"], misses.accepts_line(text),
                                    [x["name"] for x in part], OUT / "judge.log", P.scope_text(cid) or "")
            cache.parent.mkdir(exist_ok=True)
            cache.write_text(json.dumps(vs, indent=1, ensure_ascii=False) + "\n")
            for x, v in zip(part, vs, strict=True):
                x["member"] = "unsure" if v["unsure"] else bool(v["member"])
                x["why"], x["tier"] = v["why"], v["tier"]
    # The two slow halves wait on different things (web servers, the model), so they run side by side.
    with cf.ThreadPoolExecutor(jobs * 2) as web, cf.ThreadPoolExecutor(jobs) as llms:
        for f in [web.submit(sources, r) for r in runs] + [llms.submit(judge, c) for c in named if judged]:
            f.result()
    hits: dict[tuple[str, str], list[str]] = {}
    for r in runs:
        for g in r["gaps"]:
            for s in g["sources"]:
                for h in s["check"].get("hits", []):
                    hits.setdefault((r["cid"], misses.norm(h)), []).append(f"{s['kind']}:{s['ref']} {s.get('path') or ''}".strip())

    for cid in named:
        text = P.bank_path(cid).read_text()
        rec = MC.Record(cid)
        inbox = misses.known_keys(text) - misses.playable_keys(text)
        for x in (x for x in named[cid].values() if rejected(x)):
            keys = {misses.norm(n) for n in [x["name"], *x["aliases"]]} - {""}
            x["source"] = sorted(set(hits.get((cid, misses.norm(x["name"])), [])))
            x["article"] = article(x["name"])
            x["cause"] = "inbox" if keys & inbox else rec.cause(keys)
            if judged:
                x["confirmed"] = x["member"] is True and bool(x["source"] or x["article"])
    for v in named.values():
        for x in v.values():
            x["aliases"] = sorted(x["aliases"])
    out.write_text(json.dumps({"names": named, "runs": runs}, indent=1, ensure_ascii=False) + "\n")
    print("wrote", out)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("step", choices=["ask", "check", "list"])
    ap.add_argument("--run", default="r1")
    ap.add_argument("--only", default="")
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--out", type=pathlib.Path, default=OUT / "checked.json", help="check: where the verdicts go")
    ap.add_argument("--no-judge", action="store_true", help="check: leave membership to misses.py (a sweep judges there)")
    a = ap.parse_args()
    if a.step == "list":
        print(" ".join(categories()))
    elif a.step == "ask":
        ask(a.run, [c for c in a.only.split(",") if c], a.jobs)
    else:
        only = [c for c in a.only.split(",") if c]
        if only and a.out == OUT / "checked.json":
            ap.error("--only needs its own --out: checked.json holds the 30-category comparison")
        check(a.jobs, only, a.out, not a.no_judge)


if __name__ == "__main__":
    main()

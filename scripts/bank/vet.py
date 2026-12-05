#!/usr/bin/env python3
"""Prompt vet: read every approved prompt the way a player first meets it, and see what the bank does to them.

Read-only: nothing in bank/, scopes or plans changes. Writes design/vet/<date>/ and REVIEW-prompts.md.

Why (owner, 2026-12-05): every check before this looked at a category from the bank's side (sources, overlap of
answers, scope In/Out). None read the bare prompt cold. "Name a cache replacement policy" reads as CPU caches to a
systems player; the scope deliberately takes software caches, so ARC lands as "that's not a cache policy".

  python3 -I scripts/bank/vet.py [read|match|reveal|judge|neighbours|schedule|report|all] [--ids a,b] [--jobs 6]

Stages (each caches its output; rerunning skips what exists):
  read        one Sonnet call per prompt, shown ONLY the prompt text: four player types say what they think is asked
              and type 6 answers each, plus the other readings the prompt allows.
  match       every typed answer scored by the GAME's matcher (src/data/vet-match.test.ts, opt-in vitest).
  reveal      one Sonnet call per prompt: each simulated player, keeping their reading, sees the bank and names the
              answers that don't belong in their sense of the prompt (the "that's not a ..." moment at the reveal).
  judge       one Sonnet call per prompt, now with the scope, Accepts line, bank sample and the matcher's verdicts:
              each rejected guess is fair / scope-out (a sensible reading includes it, the scope does not) / bank-gap;
              bank answers a typical reader would object to; a 0-3 clarity score; a rewording; a sourcing label.
  neighbours  one Opus call over all prompts and Accepts lines: topic clusters and prompts that feel like repeats.
  schedule    no LLM: how close bank/schedule.md puts same-cluster prompts today.
  report      REVIEW-prompts.md, ranked.
"""
import argparse
import collections
import datetime
import hashlib
import json
import os
import pathlib
import random
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor, as_completed

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import overlap  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

DATE = datetime.date.today().isoformat()
OUT = REPO / "design" / "vet" / DATE
SHEET = REPO / "REVIEW-prompts.md"
PERSONAS = ["a web or app developer", "a systems, hardware or embedded engineer", "a CS student who reads textbooks",
            "a tech-savvy gamer and hobbyist who is not a programmer"]
TIER_IDS = {"off-by-one": "Off-by-one", "womm": "Works on my machine", "npe": "Null pointer exception",
            "leak": "Memory leak", "race": "Race condition", "heisenbug": "Heisenbug", "bitflip": "Bit Flip"}
TOP = 40  # prompts shown in full on the sheet; the rest get one line each
BANK_SAMPLE = 220  # bank names shown to the judge: the whole head, then an even sample of each deeper tier


def approved() -> dict[str, dict]:
    out = {}
    for cid, path in sorted(overlap.live_banks().items()):
        b = pipeline.parse_bank(path)
        if b["status"] == "approved":
            out[cid] = b
    if len(out) < 100:
        raise SystemExit(f"only {len(out)} approved categories found: the bank layout changed, fix approved()")
    return out


def write(path: pathlib.Path, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n")


def digest(prompt: str) -> str:
    return hashlib.sha256(prompt.encode()).hexdigest()[:16]


def cached(path: pathlib.Path, prompt: str) -> bool:
    """A stage's output is reused only when it was made from this exact prompt. The prompt holds everything the
    verdict depends on (prompt text, scope, bank, matcher verdicts, reveal), so a reworded or rebuilt category is
    vetted again (review, 2026-12-05: `vet.py draft` printed a stale verdict after a rebuild)."""
    return path.exists() and json.loads(path.read_text()).get("input") == digest(prompt)


def fan(fn, ids: list[str], jobs: int, what: str) -> None:
    """Run fn(id) over ids; every failure is collected and raised at the end (one bad category never hides others)."""
    failed = []
    with ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(fn, i): i for i in ids}
        for n, f in enumerate(as_completed(futs), 1):
            try:
                f.result()
            except Exception as e:  # noqa: BLE001  # reported below, loudly
                failed.append((futs[f], f"{type(e).__name__}: {str(e)[:300]}"))
            if n % 20 == 0:
                print(f"{what}: {n}/{len(ids)}", flush=True)
    if failed:
        raise SystemExit(f"{what}: {len(failed)} failed:\n" + "\n".join(f"  {i}: {e}" for i, e in failed))


# ---------------------------------------------------------------- read (cold)

def read_prompt(prompt: str) -> str:
    people = "\n".join(f"- {p}" for p in PERSONAS)
    return f"""A daily computing-trivia game shows a player one prompt; the player types answers, one at a time. Each
accepted answer scores; rarer accepted answers score more. Nothing but the prompt is shown.

PROMPT: "{prompt}"

Simulate how each of these players reads the prompt cold, and what they type first:
{people}

For each player: one sentence on what they believe is being asked (be honest about how they would narrow or widen it),
then the 6 answers they would actually type, in order, as they would type them (short forms, their own spelling).
Then list every OTHER plausible reading of the prompt a reasonable player might hold (different sense of a word,
narrower or wider field), each in one line; [] if the prompt has only one sensible reading.

Reply with JSON only:
{{"players": [{{"who": "<player>", "reads_as": "<sentence>", "answers": ["..."]}}], "other_readings": ["..."]}}"""


def check_read(o) -> None:
    ps = o.get("players")
    if not isinstance(ps, list) or len(ps) != len(PERSONAS):
        raise ValueError(f"need exactly {len(PERSONAS)} players")
    for p in ps:
        if not isinstance(p.get("reads_as"), str) or not isinstance(p.get("answers"), list) or not 4 <= len(p["answers"]) <= 8:
            raise ValueError("each player needs reads_as and 4-8 answers")
        if not all(isinstance(a, str) and a.strip() for a in p["answers"]):
            raise ValueError("answers must be non-empty strings")
    if not isinstance(o.get("other_readings"), list):
        raise ValueError("other_readings must be a list")


def stage_read(cats: dict, ids: list[str], jobs: int) -> None:
    def one(cid: str) -> None:
        path = OUT / "read" / f"{cid}.json"
        ask = read_prompt(cats[cid]["prompt"])
        if cached(path, ask):
            return
        o = llm.call("sonnet", ask, check_read, log=OUT / "logs" / f"read-{cid}.log")
        write(path, {"prompt": cats[cid]["prompt"], "model": llm.model_id("sonnet"), "input": digest(ask), **o})
    fan(one, ids, jobs, "read")


# ---------------------------------------------------------------- match (the game's matcher)

def stage_match(ids: list[str]) -> None:
    asked = {}
    for cid in ids:
        r = json.loads((OUT / "read" / f"{cid}.json").read_text())
        asked[cid] = sorted({a.strip() for p in r["players"] for a in p["answers"]})
    with tempfile.TemporaryDirectory() as tmp:
        src, dst = pathlib.Path(tmp) / "in.json", pathlib.Path(tmp) / "out.json"
        src.write_text(json.dumps(asked))
        r = subprocess.run(["npx", "vitest", "run", "src/data/vet-match.test.ts"], cwd=REPO, capture_output=True,
                           text=True, timeout=900, env={**os.environ, "NULLION_VET_GUESSES": str(src), "NULLION_VET_OUT": str(dst)})
        if r.returncode != 0 or not dst.exists():
            raise SystemExit(f"matcher run failed (exit {r.returncode}):\n{(r.stdout + r.stderr)[-2000:]}")
        got = json.loads(dst.read_text())
    prev = json.loads((OUT / "match.json").read_text()) if (OUT / "match.json").exists() else {}
    write(OUT / "match.json", {**prev, **got})


# ---------------------------------------------------------------- reveal (each reader meets the bank)

REVEAL_SHOWN = 300  # bank names shown at the reveal; beyond it, an even sample per tier


def reveal_names(b: dict) -> list[str]:
    names = [a["name"] for t in b["tiers"].values() for a in t]
    if len(names) <= REVEAL_SHOWN:
        return names
    return sorted(random.Random(0).sample(names, REVEAL_SHOWN))


def reveal_prompt(b: dict, read: dict) -> str:
    players = "\n".join(f"- {p['who']}: understood the prompt as \"{p['reads_as']}\"" for p in read["players"])
    return f"""A daily computing-trivia game asked: "{b['prompt']}". After the round, the game reveals the answers it
accepted. Here are the players and how each understood the prompt:
{players}

THE REVEAL (every accepted answer{', a sample' if len(reveal_names(b)) < sum(len(t) for t in b['tiers'].values()) else ''}):
{', '.join(reveal_names(b))}

Stay in character for each player, keeping THEIR understanding of the prompt. Which revealed answers make them think
"that's not a ... (in my sense of the prompt)" or "why does that count?" Only membership matters: an answer that is
merely obscure, or that they never heard of but is clearly the right kind of thing, is NOT an objection. List up to
8 per player (exact names from the reveal), and how much the reveal bothers them overall: none, mild, strong.

Reply with JSON only:
{{"players": [{{"who": "<player>", "objects_to": [{{"answer": "...", "why": "..."}}], "bothered": "none|mild|strong"}}]}}"""


def check_reveal(names: set[str]):
    def check(o) -> None:
        ps = o.get("players")
        if not isinstance(ps, list) or len(ps) != len(PERSONAS):
            raise ValueError(f"need exactly {len(PERSONAS)} players")
        for p in ps:
            if p.get("bothered") not in ("none", "mild", "strong"):
                raise ValueError("bothered must be none, mild or strong")
            bad = [x.get("answer") for x in p.get("objects_to", []) if x.get("answer") not in names]
            if bad:
                raise ValueError(f"objections must name revealed answers exactly; not in the reveal: {bad[:5]}")
    return check


def stage_reveal(cats: dict, ids: list[str], jobs: int) -> None:
    def one(cid: str) -> None:
        path = OUT / "reveal" / f"{cid}.json"
        b = cats[cid]
        read = json.loads((OUT / "read" / f"{cid}.json").read_text())
        ask = reveal_prompt(b, read)
        if cached(path, ask):
            return
        o = llm.call("sonnet", ask, check_reveal(set(reveal_names(b))), log=OUT / "logs" / f"reveal-{cid}.log")
        write(path, {"model": llm.model_id("sonnet"), "input": digest(ask), **o})
    fan(one, ids, jobs, "reveal")


# ---------------------------------------------------------------- judge (with the scope)

def bank_sample(b: dict) -> str:
    rng = random.Random(0)
    lines, left = [], BANK_SAMPLE
    order = ["Off-by-one", "Works on my machine", "Null pointer exception", "Bit Flip", "Memory leak", "Race condition", "Heisenbug"]
    deep = [t for t in order[4:] if b["tiers"].get(t)]
    for t in order[:4]:
        names = [a["name"] for a in b["tiers"].get(t, [])]
        if names:
            lines.append(f"{t}: {', '.join(names)}")
            left -= len(names)
    per = max(10, left // max(1, len(deep)))
    for t in deep:
        names = [a["name"] for a in b["tiers"][t]]
        shown = names if len(names) <= per else sorted(rng.sample(names, per))
        lines.append(f"{t} ({len(names)}{', sample' if len(shown) < len(names) else ''}): {', '.join(shown)}")
    return "\n".join(lines)


def plan_summary(cid: str) -> str:
    bits = []
    p = HERE / "plans" / f"{cid}.json"
    if p.exists():
        plan = json.loads(p.read_text())
        for k in ("wiki", "listings", "registries", "packages", "trees", "lists"):
            v = plan.get(k)
            if v:
                bits.append(f"{k}: {json.dumps(v, ensure_ascii=False)[:300]}")
    if (REPO / "scripts" / "sources" / f"{cid}.py").exists():
        bits.append(f"source-first builder: scripts/sources/{cid}.py (an authoritative list)")
    return "\n".join(bits) or "(no plan recorded)"


def judge_prompt(cid: str, b: dict, read: dict, match: dict, reveal: dict) -> str:
    seen = "\n".join(f"- {p['who']}: bothered {p['bothered']}; objects to: " +
                     ("; ".join(f"{x['answer']} ({x['why']})" for x in p["objects_to"]) or "nothing") for p in reveal["players"])
    rows = []
    for p in read["players"]:
        marks = [f"{a} [{TIER_IDS[match[a.strip()]] if match[a.strip()] else 'REJECTED'}]" for a in p["answers"]]
        rows.append(f"- {p['who']}: reads it as \"{p['reads_as']}\"\n  typed: {'; '.join(marks)}")
    other = "\n".join(f"- {o}" for o in read["other_readings"]) or "- (none)"
    scope = pipeline.scope_text(cid) or "(no scope spec)"
    return f"""You are vetting one prompt of a daily computing-trivia game for how players READ it.
Players see only the prompt. After two misses they may see the Accepts line. The answer bank was built to the scope spec.

PROMPT: "{b['prompt']}"
ACCEPTS LINE: {b['accepts'] or '(none)'}

SCOPE SPEC (what the bank was built to):
{scope}

BANK (by tier; deeper tiers are rarer):
{bank_sample(b)}

SOURCES THE BANK WAS HARVESTED FROM:
{plan_summary(cid)}

COLD READS (simulated players saw only the prompt; each typed answer shows the tier the game's matcher gave it, or REJECTED):
{rows and chr(10).join(rows)}
Other readings the prompt allows:
{other}

AT THE REVEAL (each simulated player, keeping their own reading, was shown the bank and said what does not belong):
{seen}

Judge, strictly and concretely:
1. Every REJECTED guess: "fair" (wrong, a non-answer, or outside every sensible reading), "scope-out" (a sensible
   reading of the prompt includes it but the scope rules it out: the player will feel cheated), or "bank-gap" (the
   scope includes it; the bank is just missing it).
2. Each simulated player's reading against the scope: "matches", "narrower" (they hold a narrower sense of a
   word, e.g. a field or layer the scope does not limit itself to), "wider" (they include kinds the scope excludes) or
   "different" (another sense of the prompt entirely). For narrower readings, name the bank answers (from the list
   above) that reader would object to at the reveal as "that's not a ..." because they fall OUTSIDE that reading.
   Obscurity is NOT an objection: a rare answer inside the reader's sense is fine. Only membership counts.
3. Surprises: up to 5 such bank answers in total, each with the objecting reading. [] if none.
4. clarity, from the readings AND the reveal: 0 = every reading matches; 1 = a reading is slightly off but neither
   the rejections nor the reveal bother that player (mild at most, one or two answers); 2 = at least one of these four
   common player types will notice: guesses turned away under a sensible reading, or a reveal that bothers them
   (strong, or several sound membership objections), even when the scope is right and their guesses all scored;
   3 = most players read it differently from the scope, or it invites another category. Discount reveal objections
   that are simply wrong (the answer IS that kind of thing) or that object to obscurity rather than membership.
5. issue: one sentence naming the mismatch ("" when clarity is 0).
6. reword: when clarity >= 2, a better prompt, still "Name a/an ..." and short (a brief parenthetical is allowed), that
   makes the common reading match the scope; else null.
7. sourcing: "enumerable" (an authoritative registry, standard or list defines the members), "curated" (members are
   real and named but someone has to assemble them from many places), or "open-ended" (membership is a judgement
   call: famous, notable, kinds of ...); with a one-line reason.
8. structure: "fine", or one line if the category itself is shaky (too thin a head, too fuzzy a kind, not really
   computing). Be sparing.

Reply with JSON only:
{{"rejected": [{{"guess": "...", "verdict": "fair|scope-out|bank-gap", "why": "..."}}],
 "readings": [{{"who": "<player>", "relation": "matches|narrower|wider|different", "note": "<one line>"}}],
 "surprises": [{{"answer": "...", "objection": "..."}}],
 "clarity": 0, "issue": "", "reword": null,
 "sourcing": "enumerable|curated|open-ended", "sourcing_why": "...", "structure": "fine"}}"""


def check_judge(rejected: set[str]):
    def check(o) -> None:
        if o.get("clarity") not in (0, 1, 2, 3):
            raise ValueError("clarity must be 0-3")
        if o.get("sourcing") not in ("enumerable", "curated", "open-ended"):
            raise ValueError("sourcing must be enumerable, curated or open-ended")
        got = {r.get("guess", "").strip() for r in o.get("rejected", [])}
        missing = rejected - got
        if missing:
            raise ValueError(f"rejected guesses without a verdict: {sorted(missing)[:8]}")
        if any(r.get("verdict") not in ("fair", "scope-out", "bank-gap") for r in o["rejected"]):
            raise ValueError("verdict must be fair, scope-out or bank-gap")
        rs = o.get("readings")
        if not isinstance(rs, list) or len(rs) != len(PERSONAS) or any(r.get("relation") not in ("matches", "narrower", "wider", "different") for r in rs):
            raise ValueError(f"readings: one per player ({len(PERSONAS)}), relation matches|narrower|wider|different")
        if not isinstance(o.get("surprises"), list):
            raise ValueError("surprises must be a list")
        if o["clarity"] >= 2 and not o.get("reword"):
            raise ValueError("clarity >= 2 needs a reword")
    return check


def stage_judge(cats: dict, ids: list[str], jobs: int) -> None:
    match = json.loads((OUT / "match.json").read_text())

    def one(cid: str) -> None:
        path = OUT / "judge" / f"{cid}.json"
        read = json.loads((OUT / "read" / f"{cid}.json").read_text())
        m = match[cid]
        rejected = {a.strip() for p in read["players"] for a in p["answers"] if m[a.strip()] is None}
        reveal = json.loads((OUT / "reveal" / f"{cid}.json").read_text())
        ask = judge_prompt(cid, cats[cid], read, m, reveal)
        if cached(path, ask):
            return
        o = llm.call("sonnet", ask, check_judge(rejected), log=OUT / "logs" / f"judge-{cid}.log")
        write(path, {"model": llm.model_id("sonnet"), "input": digest(ask), **o})
    fan(one, ids, jobs, "judge")


# ---------------------------------------------------------------- neighbours (whole set)

def stage_neighbours(cats: dict) -> None:
    path = OUT / "neighbours.json"
    if path.exists():
        return
    lines = "\n".join(f"{cid}\t{b['prompt']}\t{b['accepts']}" for cid, b in cats.items())
    prompt = f"""A daily computing-trivia game asks 7 prompts a day from this pool (id, prompt, Accepts line).

{lines}

1. Group EVERY id into topic clusters a player would feel as "the same area again" if two came within a few days
   (e.g. Linux kernel internals; CPU microarchitecture; cryptography primitives). 15-40 clusters; every id in exactly
   one; a cluster may have one member.
2. List pairs a player would feel are near-repeats of each other even though the answers differ or barely overlap
   (same question with a filter, a subset, a twin with the same shape). Say which kind: "subset" (one is a filtered
   version of the other), "twin" (same shape, sibling domain), "blur" (the boundary between them is unclear to a player).

Reply with JSON only:
{{"clusters": [{{"name": "...", "ids": ["..."]}}], "pairs": [{{"a": "...", "b": "...", "kind": "subset|twin|blur", "why": "..."}}]}}"""

    def check(o) -> None:
        seen = collections.Counter(i for c in o["clusters"] for i in c["ids"])
        missing, dup = set(cats) - set(seen), [i for i, n in seen.items() if n > 1]
        unknown = set(seen) - set(cats)
        if missing or dup or unknown:
            raise ValueError(f"every id exactly once: missing {sorted(missing)[:10]}, twice {dup[:10]}, unknown {sorted(unknown)[:10]}")
        for p in o["pairs"]:
            if p["a"] not in cats or p["b"] not in cats or p.get("kind") not in ("subset", "twin", "blur"):
                raise ValueError(f"bad pair {p}")
    o = llm.call("opus", prompt, check, log=OUT / "logs" / "neighbours.log")
    idx = {cid: {k for e in overlap.entries(overlap.live_banks()[cid]) for k in e} for cid in cats}
    for p in o["pairs"]:
        a, b = idx[p["a"]], idx[p["b"]]
        p["shared_answers"] = len(a & b)
        p["shared_share"] = round(len(a & b) / max(1, min(len(a), len(b))), 3)
    write(path, {"model": llm.model_id("opus"), **o})


# ---------------------------------------------------------------- schedule (no LLM)

def stage_schedule() -> None:
    nb = json.loads((OUT / "neighbours.json").read_text())
    cluster = {i: c["name"] for c in nb["clusters"] for i in c["ids"]}
    rows = []
    for l in (REPO / "bank" / "schedule.md").read_text().splitlines():
        m = re.match(r"\|\s*(\d+)\s*\|\s*(\d{4}-\d\d-\d\d)\s*\|\s*([^|]+)\|", l)
        if m:
            rows.append((int(m.group(1)), m.group(2), [x.strip() for x in m.group(3).split(",") if x.strip()]))
    if not rows:
        raise SystemExit("bank/schedule.md: no rows parsed")
    same_day = collections.Counter()   # cluster -> days with 2+ of its prompts
    gaps = collections.defaultdict(list)  # cluster -> day gaps between consecutive appearances
    last: dict[str, int] = {}
    examples = collections.defaultdict(list)
    for n, date, ids in rows:
        per = collections.Counter(cluster.get(i, "?") for i in ids)
        for c, k in per.items():
            if k >= 2 and c != "?":
                same_day[c] += 1
                if len(examples[c]) < 3:
                    examples[c].append(f"{date}: {', '.join(i for i in ids if cluster.get(i) == c)}")
        for c in set(per):
            if c in last:
                gaps[c].append(n - last[c])
            last[c] = n
    # Prompts approved after the clustering have no cluster: counted, so the table says what it leaves out.
    unclustered = sorted({i for _, _, ids in rows for i in ids if i not in cluster})
    out = {"days": len(rows), "first": rows[0][1], "last": rows[-1][1], "clusters": {}, "unclustered": unclustered}
    for c in sorted(set(cluster.values())):
        g = gaps.get(c, [])
        out["clusters"][c] = {"size": sum(1 for v in cluster.values() if v == c), "same_day": same_day[c],
                              "within_1": sum(1 for x in g if x <= 1), "within_3": sum(1 for x in g if x <= 3),
                              "appearances": len(g) + (1 if c in last else 0), "same_day_examples": examples[c]}
    write(OUT / "schedule.json", out)


# ---------------------------------------------------------------- report

def risk_of(j: dict, rv: dict | None) -> int:
    """The model's clarity score put 200 of 222 at 2+ (2026-12-05), so it ranks nothing. Mild objections are
    near-universal (the gamer objects to most banks). What separates: guesses a sensible reading includes but the scope
    turns away (2 each), strong reveal objections (3), readings of another question (4), and non-gamer players
    objecting to 3+ revealed answers (1). A proposal has no bank yet, so rv is None and only the turned-away guesses and other-question readings count."""
    out = sum(1 for x in j["rejected"] if x["verdict"] == "scope-out")
    diff = sum(1 for q in j["readings"] if q["relation"] == "different")
    if rv is None:
        return out * 2 + diff * 4
    strong = sum(1 for q in rv["players"] if q["bothered"] == "strong")
    objectors = sum(1 for q in rv["players"] if "gamer" not in q["who"] and len(q["objects_to"]) >= 3)
    return out * 2 + strong * 3 + diff * 4 + objectors


# Gate for a draft before approval and a proposal before the owner sees it (owner, 2026-12-05: only the turned-away
# and different-reading signals gate; the reveal only ranks). Placeholder values, set from the first full pass: the
# approved set's median turned-away count was 1, 34 of 222 had 4 or more, 32 had a reading of another question.
GATE_TURNED_AWAY = 4
GATE_DIFFERENT = 1


def gate_failures(j: dict) -> list[str]:
    out = [x["guess"] for x in j["rejected"] if x["verdict"] == "scope-out"]
    diff = [q["who"] for q in j["readings"] if q["relation"] == "different"]
    bad = []
    if len(out) >= GATE_TURNED_AWAY:
        bad.append(f"{len(out)} sensible guesses turned away ({', '.join(out[:6])})")
    if len(diff) >= GATE_DIFFERENT:
        bad.append(f"read as another question by {', '.join(diff)}")
    return bad

def stage_report(cats: dict) -> None:
    match = json.loads((OUT / "match.json").read_text())
    nb = json.loads((OUT / "neighbours.json").read_text()) if (OUT / "neighbours.json").exists() else None
    sch = json.loads((OUT / "schedule.json").read_text()) if (OUT / "schedule.json").exists() else None
    items, gaps_total = [], 0
    stats = collections.Counter()
    for cid, b in cats.items():
        jp, rp = OUT / "judge" / f"{cid}.json", OUT / "read" / f"{cid}.json"
        if not jp.exists():
            continue
        j, r = json.loads(jp.read_text()), json.loads(rp.read_text())
        rv = json.loads((OUT / "reveal" / f"{cid}.json").read_text())
        m = match[cid]
        typed = [a.strip() for p in r["players"] for a in p["answers"]]
        acc = sum(1 for a in typed if m.get(a))
        out = [x for x in j["rejected"] if x["verdict"] == "scope-out"]
        gap = [x for x in j["rejected"] if x["verdict"] == "bank-gap"]
        gaps_total += len(gap)
        stats[f"clarity {j['clarity']}"] += 1
        stats[j["sourcing"]] += 1
        bother = collections.Counter(p["bothered"] for p in rv["players"])
        risk = risk_of(j, rv)
        items.append(dict(cid=cid, b=b, j=j, r=r, rv=rv, bother=bother, acc=acc, typed=len(typed), out=out, gap=gap, risk=risk))
    items.sort(key=lambda x: (-x["risk"], x["cid"]))
    flagged = items[:TOP]
    L = [f"# Prompt vet: how players read the approved prompts ({DATE})", "",
         f"Read-only pass (`scripts/bank/vet.py`); nothing in `bank/` changed. Raw output: `design/vet/{DATE}/`.", "",
         "**How it works.** For each approved prompt, Sonnet played four players (web dev, systems engineer, CS student, "
         "gamer) who saw **only the prompt** and typed 6 answers each. The game's own matcher scored them. Each player, "
         "keeping their reading, then saw the bank and named what doesn't belong. Then Sonnet, "
         "now shown the scope, the Accepts line, the bank and all of that, judged each rejected guess (fair / scope-out / bank-gap), "
         "and gave a 0-3 clarity score with a rewording at 2+.",
         "",
         f"**Totals.** {len(items)} prompts: " + ", ".join(f"{k}: {v}" for k, v in sorted(stats.items())) +
         f". Simulated guesses rejected as bank gaps: {gaps_total} (listed per item; a side finding).", "",
         "**Ranking (risk).** 2 per guess a sensible reading includes but the scope turns away, 3 per player strongly "
         "bothered at the reveal, 4 per player reading another question, 1 per non-gamer player objecting to 3+ revealed "
         "answers. The model's own clarity score is shown but not used: it put almost every prompt at 2. "
         "A turned-away guess can be fixed two ways: reword the prompt to the scope, or widen the scope to the guess "
         "(`microprocessor` turning away Ryzen is probably the second). **Hand back:** each of the top 40 carries a recommended fix (Opus, given the scope, the bank and the "
         "findings): widen (accept the turned-away kind; a pipeline rerun), reword (change the prompt), trim (remove "
         "answers that are not that kind) or keep. Tick the ones you accept, or write your own under the item, then tell "
         "Claude: it applies the ticked ones. Nothing is ticked yet: these are model judgements, check each.", "",
         f"## 1. The {len(flagged)} highest-risk prompts", ""]
    for n, x in enumerate(flagged, 1):
        j = x["j"]
        L.append(f"- [ ] **{n}. {x['b']['prompt']}** · `{x['cid']}` · risk {x['risk']} · clarity {j['clarity']} · players' guesses accepted "
                 f"{x['acc']}/{x['typed']} · sourcing {j['sourcing']}")
        L.append(f"  - issue: {j['issue']}")
        fp = OUT / "fix" / f"{x['cid']}.json"
        if fp.exists():
            f = json.loads(fp.read_text())
            L.append(f"  - **recommended fix: {f['fix']}**: {f['why']}")
            if f.get("prompt"):
                L.append(f"    - prompt → \"{f['prompt']}\"")
            for line in f.get("scope_in") or []:
                L.append(f"    - scope In: {line}")
            for line in f.get("scope_out") or []:
                L.append(f"    - scope Out: {line}")
            if f.get("remove"):
                L.append(f"    - remove from the bank: {', '.join(f['remove'])}")
        else:
            L.append(f"  - reword: \"{j['reword']}\"")
        reads = "; ".join(f"{p['who'].split(' ')[1] if p['who'].startswith('a ') else p['who']}: {p['reads_as']}" for p in x["r"]["players"])
        L.append(f"  - cold reads: {reads}")
        if x["out"]:
            L.append("  - turned away (scope-out): " + "; ".join(f"{o['guess']} ({o['why']})" for o in x["out"][:6]))
        for p in x["rv"]["players"]:
            if p["bothered"] != "none" and p["objects_to"]:
                L.append(f"  - at the reveal, {p['who']} ({p['bothered']}): " + ", ".join(o["answer"] for o in p["objects_to"][:6]))
        if x["gap"]:
            L.append("  - bank gaps: " + ", ".join(g["guess"] for g in x["gap"][:10]))
        if j.get("structure", "fine") != "fine":
            L.append(f"  - structure: {j['structure']}")
        L.append("")
    rest = items[TOP:]
    L += [f"## 2. The other {len(rest)}, by risk (one line each; full detail in design/vet/{DATE}/judge/)", ""]
    for x in rest:
        j = x["j"]
        tail = f" → \"{j['reword']}\"" if j.get("reword") else ""
        L.append(f"- risk {x['risk']} · `{x['cid']}` · {j['issue'] or 'clear'}{tail}")
    L += ["", "## 3. Near-repeats and topic clusters", ""]
    if nb:
        kinds = collections.Counter(p["kind"] for p in nb["pairs"])
        L.append(f"Opus grouped the pool into {len(nb['clusters'])} clusters and named {len(nb['pairs'])} near-repeat pairs "
                 f"({', '.join(f'{k} {v}' for k, v in kinds.most_common())}). `shared` is the share of the smaller bank's "
                 "answer keys the other also accepts (`overlap.py`'s index).")
        L.append("")
        for p in sorted(nb["pairs"], key=lambda p: ({"subset": 0, "blur": 1, "twin": 2}[p["kind"]], -p["shared_share"])):
            L.append(f"- {p['kind']}: `{p['a']}` / `{p['b']}` · shared {p['shared_share']:.0%}: {p['why']}")
    if sch:
        L += ["", f"### How today's schedule spaces clusters ({sch['days']} days, {sch['first']} to {sch['last']})", "",
              "How close `bank/schedule.md` puts prompts of one cluster (`vet.py neighbours`' clusters; the scheduler "
              "spaces `bank/clusters.md`'s). Clusters with the most same-day or back-to-back appearances" +
              (f" ({len(sch['unclustered'])} scheduled prompts have no cluster and are left out)" if sch.get("unclustered") else "") + ":", "",
              "| cluster | prompts | days with 2+ | gaps of ≤1 day | gaps of ≤3 days | example |", "|---|---|---|---|---|---|"]
        rows = sorted(sch["clusters"].items(), key=lambda kv: (-kv[1]["same_day"], -kv[1]["within_1"]))
        for c, v in rows[:15]:
            ex = v["same_day_examples"][0] if v["same_day_examples"] else ""
            L.append(f"| {c} | {v['size']} | {v['same_day']} | {v['within_1']} | {v['within_3']} | {ex} |")
    L += ["", "## 4. Sourcing labels and category doubts", ""]
    for kind in ("open-ended", "curated", "enumerable"):
        grp = [x for x in items if x["j"]["sourcing"] == kind]
        L.append(f"- **{kind}** ({len(grp)}): " + ", ".join(f"`{x['cid']}`" for x in sorted(grp, key=lambda x: x["cid"])))
    shaky = [x for x in items if x["j"].get("structure", "fine") != "fine"]
    L += ["", f"Category doubts the judge raised ({len(shaky)}):", ""]
    for x in shaky:
        L.append(f"- `{x['cid']}`: {x['j']['structure']}")
    SHEET.write_text("\n".join(L) + "\n")
    print(f"wrote {SHEET.relative_to(REPO)}: top {len(flagged)} of {len(items)}")


# ---------------------------------------------------------------- fix (top of the sheet: reword, widen or trim)

FIX_TOP = 40


def fix_prompt(cid: str, b: dict, j: dict, rv: dict) -> str:
    out = "\n".join(f"- {x['guess']}: {x['why']}" for x in j["rejected"] if x["verdict"] == "scope-out") or "- (none)"
    seen = "\n".join(f"- {q['who']} ({q['bothered']}): " + "; ".join(f"{o['answer']} ({o['why']})" for o in q["objects_to"])
                     for q in rv["players"] if q["objects_to"]) or "- (none)"
    return f"""A daily computing-trivia game's prompt reads differently to players than the answer bank behind it.
Recommend the fix. The owner ticks it; nothing is applied without that.

PROMPT: "{b['prompt']}"
ACCEPTS LINE: {b['accepts'] or '(none)'}
SCOPE SPEC:
{pipeline.scope_text(cid) or '(none)'}

BANK (by tier):
{bank_sample(b)}

THE VET FOUND: {j['issue']}
Guesses a sensible reading includes but the scope turns away:
{out}
Bank answers simulated players objected to at the reveal (some objections are simply wrong: ignore those):
{seen}
The vet's suggested rewording: {j.get('reword')}

Choose ONE primary fix:
- "widen": the turned-away guesses are what players obviously mean (e.g. a CPU product line for "microprocessor"):
  accept that kind; the prompt stays.
- "reword": the scope is a good category but the prompt invites another reading: change the prompt (short, "Name
  a/an ...", a brief parenthetical allowed) so the common reading matches the scope.
- "trim": the prompt is right but the bank holds answers that are not that kind of thing: remove them.
- "keep": the vet's finding does not hold up.
Secondary changes may come with it (a reword that also trims two answers). Be concrete: exact prompt text, exact
In/Out lines for the scope spec, exact bank answer names to remove (only names from the bank above). Prefer the
smallest fix that removes the mismatch. Widening needs a pipeline rerun; say what kind of answers it adds.

Reply with JSON only:
{{"fix": "widen|reword|trim|keep", "why": "<one or two sentences>", "prompt": "<new prompt or null>",
 "scope_in": ["<new In line>"], "scope_out": ["<new Out line>"], "remove": ["<bank answer>"]}}"""


def stage_fix(cats: dict, top: list[str], jobs: int) -> None:
    def one(cid: str) -> None:
        path = OUT / "fix" / f"{cid}.json"
        b = cats[cid]
        j = json.loads((OUT / "judge" / f"{cid}.json").read_text())
        rv = json.loads((OUT / "reveal" / f"{cid}.json").read_text())
        ask = fix_prompt(cid, b, j, rv)
        if cached(path, ask):
            return
        names = {a["name"] for t in b["tiers"].values() for a in t}

        def check(o) -> None:
            if o.get("fix") not in ("widen", "reword", "trim", "keep"):
                raise ValueError("fix must be widen, reword, trim or keep")
            if o["fix"] == "reword" and not (o.get("prompt") or "").startswith("Name "):
                raise ValueError('a reword needs a prompt starting "Name "')
            if o["fix"] == "trim" and not o.get("remove"):
                raise ValueError("a trim needs answers to remove")
            bad = [x for x in o.get("remove") or [] if x not in names]
            if bad:
                raise ValueError(f"remove must name bank answers exactly; not in the bank: {bad[:5]}")
            if o["fix"] == "widen" and not o.get("scope_in"):
                raise ValueError("a widen needs the In lines it adds")
        o = llm.call("opus", ask, check, log=OUT / "logs" / f"fix-{cid}.log")
        write(path, {"model": llm.model_id("opus"), "input": digest(ask), **o})
    fan(one, top, jobs, "fix")


def top_ids(cats: dict) -> list[str]:
    scored = []
    for cid in cats:
        j = json.loads((OUT / "judge" / f"{cid}.json").read_text())
        rv = json.loads((OUT / "reveal" / f"{cid}.json").read_text())
        scored.append((-risk_of(j, rv), cid))
    return [cid for _, cid in sorted(scored)[:FIX_TOP]]


# ---------------------------------------------------------------- proposals (before the owner sees a category sheet)

ITEM = re.compile(r"^- \[([xX ])\] \*\*(\d+)\. (.+?)\*\*(?: · `([^`]+)`)?")


def sheet_items(path: pathlib.Path) -> list[dict]:
    """Items of a category proposal sheet (docs/review-sheets.md, "Category proposal item"): the item line and its
    indented detail lines, which stand in for the scope spec a proposal does not have yet."""
    items, cur = [], None
    for line in path.read_text().splitlines():
        m = ITEM.match(line)
        if m:
            if not m.group(4):
                raise SystemExit(f"{path}: item {m.group(2)} ({m.group(3)}) has no `id`: the vet keys everything by it")
            cur = {"ticked": m.group(1) in "xX", "n": int(m.group(2)), "prompt": m.group(3), "id": m.group(4), "detail": [line]}
            items.append(cur)
        elif re.match(r"^- \[.\] \*\*", line):  # an item line in another shape would be skipped without a word
            raise SystemExit(f"{path}: an item line the vet cannot parse: {line[:120]}")
        elif cur and line.startswith("  "):
            cur["detail"].append(line)
        else:
            cur = None
    if not items:
        raise SystemExit(f"{path}: no proposal items found (format changed? see docs/review-sheets.md)")
    return items


def proposal_judge_prompt(item: dict, read: dict) -> str:
    rows = "\n".join(f"- {p['who']}: reads it as \"{p['reads_as']}\"\n  would type: {'; '.join(p['answers'])}"
                     for p in read["players"])
    other = "\n".join(f"- {o}" for o in read["other_readings"]) or "- (none)"
    detail = "\n".join(item["detail"])
    return f"""A daily computing-trivia game is about to build a new category. Players will see only the prompt. Vet how
players READ it, before the bank exists. The proposal below is the intended scope (examples are drafts from memory).

PROPOSAL:
{detail}

COLD READS (simulated players saw only the prompt):
{rows}
Other readings the prompt allows:
{other}

Judge strictly:
1. Every guess the players would type that the PROPOSAL as written would not accept, or leaves unclear: "fair"
   (wrong, or outside every sensible reading), "scope-out" (a sensible reading includes it but the proposal's scope
   would turn it away: the player will feel cheated), or "unclear" (the proposal does not say; the scope spec must
   rule on it). Accepted guesses need no entry.
2. Each player's reading against the proposal: matches / narrower / wider / different (another question entirely).
3. issue: one sentence ("" when there is none).
4. reword: a better prompt when the readings and the proposal diverge, else null.
5. rulings: the In/Out lines the scope spec must state so the bank matches what players type (up to 5; [] if none).

Reply with JSON only:
{{"rejected": [{{"guess": "...", "verdict": "fair|scope-out|unclear", "why": "..."}}],
 "readings": [{{"who": "<player>", "relation": "matches|narrower|wider|different", "note": "..."}}],
 "issue": "", "reword": null, "rulings": ["..."]}}"""


def stage_proposals(sheet: pathlib.Path, jobs: int, everything: bool) -> None:
    items = [i for i in sheet_items(sheet) if everything or i["ticked"]]
    base = OUT / f"proposals-{sheet.stem}"

    def one(item: dict) -> None:
        rp, jp = base / "read" / f"{item['id']}.json", base / "judge" / f"{item['id']}.json"
        ask = read_prompt(item["prompt"])
        if not cached(rp, ask):
            o = llm.call("sonnet", ask, check_read, log=base / "logs" / f"read-{item['id']}.log")
            write(rp, {"prompt": item["prompt"], "model": llm.model_id("sonnet"), "input": digest(ask), **o})
        read = json.loads(rp.read_text())
        ask = proposal_judge_prompt(item, read)
        if cached(jp, ask):
            return

        def check(o) -> None:
            # Everything the report and build.draft_scope read, checked here where a bad reply can still be retried.
            rej = o.get("rejected")
            if not isinstance(rej, list) or any(not isinstance(r, dict) or not isinstance(r.get("guess"), str) or not r["guess"].strip()
                                                or not isinstance(r.get("why"), str) for r in rej):
                raise ValueError("rejected must be a list of {guess, verdict, why}")
            if any(r.get("verdict") not in ("fair", "scope-out", "unclear") for r in rej):
                raise ValueError("verdict must be fair, scope-out or unclear")
            if not isinstance(o.get("issue"), str):
                raise ValueError("issue must be a string (\"\" when there is none)")
            if o.get("reword") is not None and not isinstance(o["reword"], str):
                raise ValueError("reword must be a string or null")
            rs = o.get("readings")
            if not isinstance(rs, list) or len(rs) != len(PERSONAS) or any(r.get("relation") not in ("matches", "narrower", "wider", "different") for r in rs):
                raise ValueError(f"readings: one per player ({len(PERSONAS)}), relation matches|narrower|wider|different")
            if not isinstance(o.get("rulings"), list) or not all(isinstance(r, str) for r in o["rulings"]):
                raise ValueError("rulings must be a list of strings")
        o = llm.call("sonnet", ask, check, log=base / "logs" / f"judge-{item['id']}.log")
        write(jp, {"model": llm.model_id("sonnet"), "input": digest(ask), **o})

    by_id = {i["id"]: i for i in items}
    fan(lambda cid: one(by_id[cid]), list(by_id), jobs, "proposals")
    rows = []
    for item in items:
        j = json.loads((base / "judge" / f"{item['id']}.json").read_text())
        rows.append((risk_of(j, None), item, j, gate_failures(j)))
    rows.sort(key=lambda r: (-r[0], r[1]["n"]))
    flagged = [r for r in rows if r[3]]
    L = [f"# Prompt vet of {sheet.name} ({DATE})", "",
         f"{len(items)} {'items' if everything else 'ticked items'} read cold by four simulated players, then judged against "
         f"each proposal's own text (`scripts/bank/vet.py proposals`). Gate (placeholder): {GATE_TURNED_AWAY}+ sensible "
         f"guesses turned away, or {GATE_DIFFERENT}+ player reading another question. **{len(flagged)} flagged.** The "
         "rulings are lines the scope spec must state; the build's scope draft should take them.", ""]
    for risk, item, j, bad in rows:
        mark = "FLAG" if bad else "ok"
        L.append(f"- **{mark} · {item['n']}. {item['prompt']}** · `{item['id']}` · risk {risk}")
        if j["issue"]:
            L.append(f"  - issue: {j['issue']}")
        for b in bad:
            L.append(f"  - gate: {b}")
        if j.get("reword"):
            L.append(f"  - reword: \"{j['reword']}\"")
        unclear = [x["guess"] for x in j["rejected"] if x["verdict"] == "unclear"]
        if unclear:
            L.append(f"  - the scope must rule on: {', '.join(unclear[:8])}")
        for r in j["rulings"][:5]:
            L.append(f"  - ruling: {r}")
    report = base / "report.md"
    report.write_text("\n".join(L) + "\n")
    print(f"wrote {report.relative_to(REPO)}: {len(flagged)} of {len(items)} flagged")


# ---------------------------------------------------------------- the build reads the proposal vet

def proposal_judgement(cid: str, root: pathlib.Path | None = None) -> dict | None:
    """The newest proposal-vet judgement for a category (design/vet/<run>/proposals-<sheet>/judge/<cid>.json), or None
    when it was never on a vetted sheet (expected: older categories, `build.py new`)."""
    root = root or REPO / "design" / "vet"
    found = sorted(root.glob(f"*/proposals-*/judge/{cid}.json"))
    if len(found) > 1:  # "the newest" by mtime is whatever a checkout wrote last: never guess between vets
        raise SystemExit(f"{cid}: vetted in several runs ({', '.join(str(f.relative_to(root)) for f in found)}); "
                         "delete the stale judgement so the scope draft reads one")
    return json.loads(found[0].read_text()) if found else None


def scope_brief(cid: str, root: pathlib.Path | None = None) -> str:
    """What the scope draft must take from the proposal vet (build.draft_scope): the rulings, the guesses the scope
    must decide, and the guesses a sensible reading includes. Empty when there is no vet."""
    j = proposal_judgement(cid, root)
    if j is None:
        return ""
    unclear = [x["guess"] for x in j["rejected"] if x["verdict"] == "unclear"]
    out = [x["guess"] for x in j["rejected"] if x["verdict"] == "scope-out"]
    lines = ["", "PLAYERS' READINGS (a prompt vet: simulated players read the bare prompt and typed what came to mind):"]
    if j.get("issue"):
        lines.append(f"- finding: {j['issue']}")
    # Rule, never widen: a staged proposal's stub already has an Accepts line, and draft_scope tells the model never
    # to widen past it (review, 2026-12-05: an "accept them" here contradicted that). Widening is the owner's call.
    if out:
        lines.append(f"- guesses players type that the proposal turns away: {', '.join(out)}. Name each under ## In or "
                     "## Out with the reason; never widen past the Accepts line for them (that is the owner's call).")
    if unclear:
        lines.append(f"- guesses the spec must rule on (In or Out, by name, within the Accepts line): {', '.join(unclear)}")
    for r in j.get("rulings") or []:
        lines.append(f"- ruling the spec must state: {r}")
    return "\n".join(lines) + "\n"


def main() -> int:
    global OUT
    ap = argparse.ArgumentParser()
    ap.add_argument("stage", choices=["read", "match", "reveal", "judge", "neighbours", "schedule", "report", "all",
                                      "fix", "draft", "proposals"])
    ap.add_argument("--ids", help="comma-separated category ids (default: every approved one; draft: required)")
    ap.add_argument("--sheet", help="proposals: the category proposal sheet (REVIEW-categories.md)")
    ap.add_argument("--all-items", action="store_true", help="proposals: vet unticked items too")
    ap.add_argument("--run", help="output folder under design/vet/ (default: today's date); fix and report reuse a run")
    ap.add_argument("--jobs", type=int, default=6)
    a = ap.parse_args()
    if a.run:
        OUT = REPO / "design" / "vet" / a.run
    st = a.stage
    if st == "proposals":
        if not a.sheet:
            raise SystemExit("proposals needs --sheet")
        stage_proposals(REPO / a.sheet, a.jobs, a.all_items)
        return 0
    if st == "draft":
        return draft(a)
    cats = approved()
    ids = a.ids.split(",") if a.ids else list(cats)
    bad = [i for i in ids if i not in cats]
    if bad:
        raise SystemExit(f"not approved: {bad} (a draft goes through `vet.py draft --ids`)")
    if st == "fix":
        stage_fix(cats, top_ids(cats), a.jobs)
        stage_report(cats)
        return 0
    if st in ("read", "all"):
        stage_read(cats, ids, a.jobs)
    if st in ("match", "all"):
        stage_match(ids)
    if st in ("reveal", "all"):
        stage_reveal(cats, ids, a.jobs)
    if st in ("judge", "all"):
        stage_judge(cats, ids, a.jobs)
    if st in ("neighbours", "all"):
        stage_neighbours(cats)
    if st in ("schedule", "all"):
        stage_schedule()
    if st in ("report", "all"):
        stage_report(cats)
    return 0


def draft(a) -> int:
    """Vet built drafts before approval: the same cold read, matcher, reveal and judge as the approved pass, into
    design/vet/drafts/. Exits 1 when a draft fails the gate: the owner sees why before approving it."""
    global OUT
    if not a.ids:
        raise SystemExit("draft needs --ids")
    OUT = REPO / "design" / "vet" / "drafts"
    ids = a.ids.split(",")
    live = overlap.live_banks()
    missing = [i for i in ids if i not in live]
    if missing:
        raise SystemExit(f"no bank file for {missing}")
    cats = {i: pipeline.parse_bank(live[i]) for i in ids}
    stage_read(cats, ids, a.jobs)
    stage_match(ids)
    stage_reveal(cats, ids, a.jobs)
    stage_judge(cats, ids, a.jobs)
    failed = 0
    for cid in ids:
        j = json.loads((OUT / "judge" / f"{cid}.json").read_text())
        bad = gate_failures(j)
        failed += bool(bad)
        print(f"{'FLAG' if bad else 'ok  '} {cid}: " + ("; ".join(bad) if bad else "reads as its scope")
              + (f" · reword: {j['reword']}" if bad and j.get("reword") else ""))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

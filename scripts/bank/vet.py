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
        if path.exists():
            return
        o = llm.call("sonnet", read_prompt(cats[cid]["prompt"]), check_read, log=OUT / "logs" / f"read-{cid}.log")
        write(path, {"prompt": cats[cid]["prompt"], "model": llm.model_id("sonnet"), **o})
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
        if path.exists():
            return
        b = cats[cid]
        read = json.loads((OUT / "read" / f"{cid}.json").read_text())
        o = llm.call("sonnet", reveal_prompt(b, read), check_reveal(set(reveal_names(b))), log=OUT / "logs" / f"reveal-{cid}.log")
        write(path, {"model": llm.model_id("sonnet"), **o})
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
        if path.exists():
            return
        read = json.loads((OUT / "read" / f"{cid}.json").read_text())
        m = match[cid]
        rejected = {a.strip() for p in read["players"] for a in p["answers"] if m.get(a.strip()) is None}
        reveal = json.loads((OUT / "reveal" / f"{cid}.json").read_text())
        o = llm.call("sonnet", judge_prompt(cid, cats[cid], read, m, reveal), check_judge(rejected),
                     log=OUT / "logs" / f"judge-{cid}.log")
        write(path, {"model": llm.model_id("sonnet"), **o})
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
    out = {"days": len(rows), "first": rows[0][1], "last": rows[-1][1], "clusters": {}}
    for c in sorted(set(cluster.values())):
        g = gaps.get(c, [])
        out["clusters"][c] = {"size": sum(1 for v in cluster.values() if v == c), "same_day": same_day[c],
                              "within_1": sum(1 for x in g if x <= 1), "within_3": sum(1 for x in g if x <= 3),
                              "appearances": len(g) + (1 if c in last else 0), "same_day_examples": examples[c]}
    write(OUT / "schedule.json", out)


# ---------------------------------------------------------------- report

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
        # The model's clarity score put 200 of 222 at 2+ (2026-12-05), so it ranks nothing. Mild objections are
        # near-universal (the gamer objects to most banks). What separates: guesses a sensible reading includes but
        # the scope turns away, strong reveal objections, readings of another question, and non-gamer players
        # objecting to 3+ revealed answers.
        diff = sum(1 for q in j["readings"] if q["relation"] == "different")
        objectors = sum(1 for q in rv["players"] if "gamer" not in q["who"] and len(q["objects_to"]) >= 3)
        risk = len(out) * 2 + bother["strong"] * 3 + diff * 4 + objectors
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
         "(`microprocessor` turning away Ryzen is probably the second). **Hand back:** tick a reword to accept it (or write your own under it); Claude applies the ticked "
         "ones to the bank's prompt line. Nothing is ticked yet: these are model judgements, check each.", "",
         f"## 1. The {len(flagged)} highest-risk prompts", ""]
    for n, x in enumerate(flagged, 1):
        j = x["j"]
        L.append(f"- [ ] **{n}. {x['b']['prompt']}** · `{x['cid']}` · risk {x['risk']} · clarity {j['clarity']} · players' guesses accepted "
                 f"{x['acc']}/{x['typed']} · sourcing {j['sourcing']}")
        L.append(f"  - issue: {j['issue']}")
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
              "The scheduler limits prompts per *domain* per day (`MAX_PER_DOMAIN` = 3) and rests each category; it "
              "knows nothing of topic clusters. Clusters with the most same-day or back-to-back appearances:", "",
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


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("stage", choices=["read", "match", "reveal", "judge", "neighbours", "schedule", "report", "all"])
    ap.add_argument("--ids", help="comma-separated category ids (default: every approved one)")
    ap.add_argument("--jobs", type=int, default=6)
    a = ap.parse_args()
    cats = approved()
    ids = a.ids.split(",") if a.ids else list(cats)
    bad = [i for i in ids if i not in cats]
    if bad:
        raise SystemExit(f"not approved: {bad}")
    st = a.stage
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


if __name__ == "__main__":
    sys.exit(main())

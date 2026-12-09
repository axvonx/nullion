#!/usr/bin/env python3
"""Align: does a category's definition match the text the player sees? (docs/category-card.md, Phase 0: read-only.)

Usage: python3 -I scripts/bank/align.py <id>... | --all  [--subtitles REVIEW-subtitles.md] [--also probes.json]
                                                          [--out design/align/<date>] [--jobs 8] [--force]

Per approved category:
  1. probes: what players would type, seeing only the prompt. Two model families as readers (Haiku per category;
     Gemini via agy, several categories per call to spread agy's fixed ~12k-token prompt), plus the owner's playtest
     misses (design/misses/*playtest*.md), plus the names the pipeline rated obvious (suggested Off-by-one, Works on my
     machine or Null pointer exception) and inbox-triage then rejected (design/inbox-rejected/<id>.md), plus --also
     ({id: [names]}).
  2. the game's own matcher (src/data/align-match.test.ts) on every probe, in one vitest run.
  3. judges, on every probe the matcher rejects: J_text (Haiku, the prompt + subtitle the player sees) twice, J_card
     (Haiku, the scope spec scripts/bank/scopes/<id>.md, citing the words that decided) twice, and Jev (TypeSafe, a
     second family) on the player's view.
  4. each probe gets a class: gap (the card says in, twice: the bank lacks it), misaligned (the card says out and the
     player's text says in, both twice: the player can't know the scope), excluded (both out, twice), split (anything
     else: a judge flipped, or the two views disagree only partly). Exclusions carry their cost: how many reader
     families named the probe unprompted, and whether a player missed it.
Writes <out>/<id>.json (resumable: an existing file is kept unless --force) and <out>/README.md, the categories ranked
by misaligned, then gap. Nothing in bank/ is touched. The subtitle is today's draft in REVIEW-subtitles.md; a
category without one is judged on its prompt alone, as players see it now.
"""
from __future__ import annotations

import concurrent.futures
import datetime
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

VERDICTS = ("in", "out", "borderline")
OBVIOUS = ("off-by-one", "womm", "npe")
GEMINI_BATCH = 6  # categories per agy call
CHUNK = 40  # probes per judge call
JEV_LEVELS = ["Not an accepted answer to this prompt",
              "Borderline: related, or an answer only under a loose reading",
              "An accepted answer: a member of exactly what the prompt asks for"]

READ = """A computing trivia game shows players only this prompt: "{p}"
Imagine 20 different players, from casual to expert, each typing what comes to mind. List 25 distinct answers they
would type, in the words they would type them (short forms and loose readings included; do not filter for strict
correctness). Reply with ONLY a JSON array of strings."""
READ_MANY = """A computing trivia game shows players a prompt and nothing else. For EACH prompt below, imagine 20
different players, from casual to expert, each typing what comes to mind, and list 25 distinct answers they would type,
in the words they would type them (short forms and loose readings included; do not filter for strict correctness).
Reply with ONLY a JSON object mapping each id to its array of strings.
{items}"""
TEXT = """A trivia game shows the player: "{p}"{sub}. Nothing else.
For each guess below, would a fair-minded quizmaster, reading only that text, accept it? Reply with ONLY a JSON object
mapping each guess, exactly as written, to "in", "out" or "borderline".
Guesses: {g}"""
CARD = """A trivia game's prompt is "{p}". Its full scope definition:
{card}
For each guess below, is it an accepted answer under this definition? Reply with ONLY a JSON object mapping each guess,
exactly as written, to [verdict, clause]: verdict is "in", "out" or "borderline"; clause quotes the few words of the
definition that decided it.
Guesses: {g}"""


# ---- inputs -------------------------------------------------------------------------------------------------------

def parse_subtitles(text: str, prompts: dict[str, str]) -> dict[str, str]:
    """{id: subtitle} from a REVIEW-subtitles.md sheet: `- [ ] **N. <prompt>: <subtitle>** · `<id>``, or the item's
    `- owner: <text>` line when the owner wrote one. `(no subtitle)` items are left out (judged on the prompt alone)."""
    out = {}
    for m in re.finditer(r"^- \[[ x]\] \*\*\d+\. (.+?)\*\* · `([^`]+)`.*\n((?:  .*\n?)*)", text, re.M):
        body, cid, rest = m.group(1), m.group(2), m.group(3)
        p = prompts.get(cid)
        own = re.search(r"^\s+- owner: (.+)$", rest, re.M)  # the owner's rewrite wins (docs/review-sheets.md)
        if own:
            out[cid] = own.group(1).strip()
        elif p and body.startswith(p + ": ") and body[len(p) + 2:].strip() != "(no subtitle)":
            out[cid] = body[len(p) + 2:].strip()
    return out


def playtest_misses(cid: str) -> list[str]:
    out = []
    for f in sorted((REPO / "design" / "misses").glob("*playtest*.md")):
        if f.name.endswith(".triage.md"):
            continue
        cur = None
        for line in f.read_text().splitlines():
            if line.startswith("## "):
                cur = line[3:].split(" · ", 1)[0].strip()
            elif cur == cid and line.startswith("- "):
                out.append(re.sub(r" · ×\d+.*$", "", line[2:]).strip())
    return out


def obvious_rejections(cid: str) -> list[str]:
    """Names the pipeline suggested at an obvious tier that inbox-triage then rejected."""
    f = REPO / "design" / "inbox-rejected" / f"{cid}.md"
    if not f.exists():
        return []
    out = []
    for line in f.read_text().splitlines():
        m = re.match(r"^- (.+?) \(suggested: ([a-z-]+)\) — ", line)
        if m and m.group(2) in OBVIOUS:
            out.append(m.group(1).split(" | ")[0].strip())
    return out


def card_text(cid: str, bank_line: str) -> tuple[str, bool]:
    """The definition J_card reads: the scope spec without its sources and tier examples, else the bank's `>` line."""
    f = HERE / "scopes" / f"{cid}.md"
    if not f.exists():
        return bank_line, False
    t = f.read_text()
    t = re.sub(r"\n## (Main sources|Examples)\n.*?(?=\n## |\Z)", "\n", t, flags=re.S)
    return t.strip(), True


# ---- model calls --------------------------------------------------------------------------------------------------

def _names(o) -> list[str]:
    if not isinstance(o, list) or len(o) < 10 or not all(isinstance(x, str) and x.strip() for x in o):
        raise ValueError("reply must be a JSON array of at least 10 non-empty strings")
    return [x.strip() for x in o]


def read_haiku(prompt: str, log: pathlib.Path) -> list[str]:
    return llm.call("haiku", READ.format(p=prompt), _names, log=log)


def read_gemini(prompts: dict[str, str], log: pathlib.Path) -> dict[str, list[str]]:
    items = "\n".join(f'- {cid}: "{p}"' for cid, p in prompts.items())

    def ok(o):
        if not isinstance(o, dict) or set(o) != set(prompts):
            raise ValueError(f"reply must map exactly these ids: {sorted(prompts)}")
        return {k: _names(v) for k, v in o.items()}
    return llm.call("agy", READ_MANY.format(items=items), ok, log=log)


def _verdict(v) -> str:
    v = str(v).strip().lower()
    if v not in VERDICTS:
        raise ValueError(f"verdict must be one of {VERDICTS}, got {v!r}")
    return v


def judge(kind: str, prompt: str, guesses: list[str], log: pathlib.Path, *, sub: str = "", card: str = "",
          model: str = "haiku") -> dict:
    out: dict = {}
    for i in range(0, len(guesses), CHUNK):
        chunk = guesses[i:i + CHUNK]
        g = json.dumps(chunk, ensure_ascii=False)
        ask = (TEXT.format(p=prompt, sub=f' with the subtitle "{sub}"' if sub else "", g=g) if kind == "text"
               else CARD.format(p=prompt, card=card, g=g))

        def ok(o, chunk=chunk):
            if not isinstance(o, dict) or set(o) != set(chunk):
                raise ValueError(f"reply must map exactly the {len(chunk)} guesses given, as written "
                                 f"(missing: {sorted(set(chunk) - set(o or {}))[:5]})")
            if kind == "text":
                return {k: _verdict(v) for k, v in o.items()}
            return {k: [_verdict(v[0]), str(v[1])] if isinstance(v, list) and len(v) == 2 else _verdict(v)
                    for k, v in o.items()}
        got = llm.call(model, ask, ok, log=log)
        if kind == "card" and any(not isinstance(v, list) for v in got.values()):
            raise llm.LLMError("card judge must cite a clause for every guess")
        out |= got
    return out


def jev(prompt: str, sub: str, guesses: list[str]) -> dict[str, float]:
    import samename  # pyright: ignore[reportMissingImports]  (TYPESAFE_API_KEY; only needed here)
    view = f'"{prompt}"' + (f', subtitle "{sub}"' if sub else "")
    out = {}
    for i in range(0, len(guesses), 25):
        chunk = guesses[i:i + 25]
        body = {"model": "jev-latest",
                "state": {"context": f"A computing-trivia game shows the player only: {view}. Decide whether a guess "
                                     "would be accepted by a fair quizmaster reading only that text."},
                "questions": {str(j): {"type": "score", "criteria": JEV_LEVELS,
                                       "instructions": f"Guess: '{g}'. Accepted for \"{prompt}\"?"}
                              for j, g in enumerate(chunk)}}
        ans = samename._post(body)["answers"]
        if set(ans) != {str(j) for j in range(len(chunk))}:
            raise RuntimeError(f"Jev answered {len(ans)} of {len(chunk)}")
        out |= {g: float(ans[str(j)]["score"]) for j, g in enumerate(chunk)}
    return out


# ---- classification -----------------------------------------------------------------------------------------------

def prompt_noun(prompt: str) -> str:
    """What the prompt asks for: "Name a type of lock (like MCS)" -> "lock"."""
    p = re.sub(r"\s*\(.*?\)\s*", " ", prompt).strip().casefold()
    p = re.sub(r"^name (?:a|an|the|one)\s+", "", p)
    return re.sub(r"^(?:type|kind|form) of\s+", "", p).strip()


def junk(guess: str, prompt: str) -> str | None:
    """A probe no judge should see, and why: the prompt's own noun ("fuzzer" for "Name a fuzzer"), or two names
    joined into one ("Dennis Ritchie / Ken Thompson"). Phase 0 judges made both gaps or misaligned (2026-12-08)."""
    g = " ".join(guess.casefold().split()).rstrip("s")
    noun = prompt_noun(prompt)
    words = noun.split()
    squash = lambda s: re.sub(r"[\s-]", "", s)  # noqa: E731  "boot loader" is "bootloader"
    if squash(g) in {squash(noun.rstrip("s")), squash(words[-1].rstrip("s")), squash(" ".join(words[-2:]).rstrip("s"))}:
        return "the prompt's own noun"
    gw = re.findall(r"[a-z0-9]+", g)
    stems = {stem(w) for w in re.findall(r"[a-z0-9]+", noun)}
    if gw and all(w in GENERIC or stem(w) in stems for w in gw):  # "fuzzing tool", "fuzz tester" for "Name a fuzzer"
        return "the prompt's own noun"
    if re.search(r" / |, |; | & ", guess) or re.fullmatch(r"[A-Z]\S* \S+.* and [A-Z]\S* \S+.*", guess):
        return "two names joined"  # "Vint Cerf and Bob Kahn"
    return None


GENERIC = {"tool", "tools", "program", "software", "system", "tester", "engine", "app", "application", "utility",
           "technique", "method", "algorithm", "type", "kind", "thing", "device"}


def stem(w: str) -> str:
    return re.sub(r"(?:ing|ers|er|ed|ion|s)$", "", w)


STOP = {"the", "and", "for", "with", "from", "of", "a", "an", "in", "on", "to", "by"}
FORM = """A trivia game's prompt is "{p}". For each guess below, the answer bank has the candidate entries listed after
it. Does the guess name the SAME thing as one of them (another spelling, a short form, a loose wording a quizmaster
would accept as that entry)? Reply with ONLY a JSON object mapping each guess, exactly as written, to the matching
entry's first name exactly as listed, or null when it names something else.
{items}"""


def tokens(s: str) -> set[str]:
    return {w for w in re.findall(r"[a-z0-9]+", s.casefold()) if (len(w) >= 3 or w.isdigit()) and w not in STOP}


def form_candidates(guess: str, entries: list[list[str]], noun: str, k: int = 6) -> list[list[str]]:
    """Bank entries sharing a distinctive word with the guess (not one of the prompt noun's words), most shared first."""
    g = tokens(guess) - tokens(noun)
    scored = []
    for names in entries:
        shared = len(g & set().union(*(tokens(n) for n in names)))
        if shared:
            scored.append((-shared, names))
    return [n for _, n in sorted(scored, key=lambda s: s[0])[:k]]


def forms(prompt: str, gaps: list[str], entries: list[list[str]], log: pathlib.Path) -> dict[str, str]:
    """{gap guess: the bank entry it is a form of}: such a gap is a missing alias (the alias pass), not a missing answer."""
    noun = prompt_noun(prompt)
    cands = {g: form_candidates(g, entries, noun) for g in gaps}
    cands = {g: c for g, c in cands.items() if c}
    if not cands:
        return {}
    items = "\n".join(f"- {json.dumps(g, ensure_ascii=False)}: " + " ; ".join(" | ".join(n) for n in c)
                      for g, c in cands.items())

    def ok(o):
        if not isinstance(o, dict) or set(o) != set(cands):
            raise ValueError(f"reply must map exactly these guesses: {sorted(cands)[:5]}")
        out = {}
        for g, v in o.items():
            if not v:
                continue
            # Haiku sometimes answers with one of the candidate's other names ("BC1" for DXT1 | BC1): its first name
            first = next((n[0] for n in cands[g] if v in n), None)
            if first is None:
                raise ValueError(f"{g!r}: {v!r} is not a name of one of its candidates")
            out[g] = first
        return out
    return llm.call("haiku", FORM.format(p=prompt, items=items), ok, log=log)


def classify(text: tuple[str, str], card: tuple[str, str]) -> str:
    """gap / misaligned / excluded / split, from two J_text and two J_card verdicts."""
    if card == ("in", "in"):
        return "gap"
    if card == ("out", "out"):
        if text == ("in", "in"):
            return "misaligned"
        if text == ("out", "out"):
            return "excluded"
    return "split"


def match(probes: dict[str, list[str]], tmp: pathlib.Path) -> dict[str, dict[str, str]]:
    src, dst = tmp / "match-in.json", tmp / "match-out.json"
    src.write_text(json.dumps(probes, ensure_ascii=False))
    env = dict(os.environ, ALIGN_MATCH=str(src), ALIGN_OUT=str(dst))
    r = subprocess.run(["npx", "vitest", "run", "src/data/align-match.test.ts"], cwd=REPO, env=env,
                       capture_output=True, text=True)
    if r.returncode != 0 or not dst.exists():
        raise SystemExit(f"matcher run failed:\n{(r.stdout + r.stderr)[-2000:]}")
    return json.loads(dst.read_text())


# ---- main ---------------------------------------------------------------------------------------------------------

def main() -> None:
    args = sys.argv[1:]

    def opt(name, default=None):
        if name in args:
            i = args.index(name)
            v = args[i + 1]
            del args[i:i + 2]
            return v
        return default
    out = pathlib.Path(opt("--out", str(REPO / "design" / "align" / datetime.date.today().isoformat())))
    subs_path = pathlib.Path(opt("--subtitles", str(REPO / "REVIEW-subtitles.md")))
    also_path = opt("--also")
    also = json.loads(pathlib.Path(also_path).read_text()) if also_path else {}
    jobs = int(opt("--jobs", "8"))
    probes_from = opt("--probes-from")  # reuse a run's probes: a rerun then measures our changes, not the readers
    compare = opt("--compare")  # a previous run dir: the report lists every probe whose class changed
    force = "--force" in args
    args = [a for a in args if a != "--force"]

    files = BE.bank_files()
    approved = {}
    for cid, f in files.items():
        text = f.read_text()
        if re.search(r"^id: .*status: approved", text, re.M):
            lines = text.splitlines()
            approved[cid] = (lines[0].removeprefix("# ").strip(),
                             next((l[2:].strip() for l in lines if l.startswith("> ")), ""))
    ids = sorted(approved) if args == ["--all"] else args
    unknown = [i for i in ids if i not in approved]
    if not ids or unknown:
        raise SystemExit(f"name approved category ids or --all (not approved: {unknown})")
    if not subs_path.exists():
        raise SystemExit(f"no subtitle sheet at {subs_path} (pass --subtitles)")
    subs = parse_subtitles(subs_path.read_text(), {c: p for c, (p, _) in approved.items()})
    out.mkdir(parents=True, exist_ok=True)
    logs = out / "logs"
    logs.mkdir(exist_ok=True)
    todo = [c for c in ids if force or not (out / f"{c}.json").exists()]
    print(f"align: {len(ids)} categories, {len(todo)} to run, out {out}", flush=True)

    # 1. readers (or a previous run's probes)
    readers: dict[str, dict[str, list[str]]] = {c: {} for c in todo}
    prior: dict[str, dict[str, list[str]]] = {}
    if probes_from:
        for c in todo:
            f = pathlib.Path(probes_from) / f"{c}.json"
            if not f.exists():
                continue  # new to the panel: fresh readers (counted in the line printed below)
            old = json.loads(f.read_text())
            prior[c] = old.get("origin") or ({g: ["prior"] for g in old["accepted"]} | {x["guess"]: x["from"] for x in old["rows"]})
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        fresh = [c for c in todo if c not in prior]
        hf = {ex.submit(read_haiku, approved[c][0], logs / f"{c}.log"): c for c in fresh}
        batches = [fresh[i:i + GEMINI_BATCH] for i in range(0, len(fresh), GEMINI_BATCH)]
        gf = [ex.submit(read_gemini, {c: approved[c][0] for c in b}, logs / "gemini-readers.log") for b in batches]
        for f, c in hf.items():
            readers[c]["haiku"] = f.result()
        for f in gf:
            for c, names in f.result().items():
                readers[c]["gemini"] = names
    print(f"  readers done ({len(prior)} categories reuse {probes_from}'s probes, {len(todo) - len(prior)} fresh)", flush=True)

    # 2. matcher
    probes, origin = {}, {}
    for c in todo:
        o: dict[str, list[str]] = {}
        first: dict[str, str] = {}
        for g, w in prior.get(c, {}).items():  # a run before 2026-12-08's dedupe kept "Spyware" and "spyware" apart
            k = first.setdefault(" ".join(g.casefold().split()), g)
            o.setdefault(k, []).extend(x for x in w if x not in o.get(k, []))  # casefolded -> the first spelling seen ("Bug count" and "bug count" are one probe)
        sources = [*readers[c].items(), ("also", also.get(c, []))] + ([] if c in prior else [
            ("playtest", playtest_misses(c)), ("obvious-rejected", obvious_rejections(c))])
        for src, names in sources:
            for n in names:
                k = first.setdefault(" ".join(n.casefold().split()), n)
                if src not in o.setdefault(k, []):
                    o[k].append(src)
        origin[c] = o
        probes[c] = sorted(o)
    with tempfile.TemporaryDirectory() as d:
        matched = match(probes, pathlib.Path(d))
    print("  matcher done", flush=True)

    # 3-4. judges and classes, one category per worker
    def one(c: str) -> str:
        prompt, line = approved[c]
        sub = subs.get(c, "")
        card, has_spec = card_text(c, line)
        rejected = [g for g in probes[c] if matched[c][g] == "rejected"]
        why_junk = {g: w for g in rejected if (w := junk(g, prompt))}
        rej = [g for g in rejected if g not in why_junk]
        log = logs / f"{c}.log"
        with concurrent.futures.ThreadPoolExecutor(5) as ex:
            t1, t2 = (ex.submit(judge, "text", prompt, rej, log, sub=sub) for _ in range(2))
            k1, k2 = (ex.submit(judge, "card", prompt, rej, log, card=card) for _ in range(2))
            jv = ex.submit(jev, prompt, sub, rej) if rej else None
            t1, t2, k1, k2 = t1.result(), t2.result(), k1.result(), k2.result()
            jscores = jv.result() if jv else {}
        rows = [{"guess": g, "from": origin[c][g], "class": "junk", "clause": w, "cost": 0} for g, w in why_junk.items()]
        for g in rej:
            text = (t1[g], t2[g])
            cardv = (k1[g][0], k2[g][0])
            readers_named = [w for w in origin[c][g] if w in ("haiku", "gemini")]
            rows.append({"guess": g, "from": origin[c][g], "class": classify(text, cardv), "text": list(text),
                         "card": list(cardv), "clause": k1[g][1], "jev": jscores.get(g),
                         "cost": len(readers_named) + (1 if "playtest" in origin[c][g] else 0)})
        # Splits go to Sonnet, once on each view; its verdicts replace the split when they agree with themselves.
        split = [x["guess"] for x in rows if x["class"] == "split"]
        if split:
            with concurrent.futures.ThreadPoolExecutor(2) as ex:
                st = ex.submit(judge, "text", prompt, split, log, sub=sub, model="sonnet")
                sk = ex.submit(judge, "card", prompt, split, log, card=card, model="sonnet")
                st, sk = st.result(), sk.result()
            for x in rows:
                if x["guess"] in st:
                    g = x["guess"]
                    x["sonnet"] = [st[g], sk[g][0], sk[g][1]]
                    x["class"] = classify((st[g], st[g]), (sk[g][0], sk[g][0]))
                    if x["class"] != "split":
                        x["by"] = "sonnet"
        # A gap that is another wording of an existing line is a missing alias, not a missing answer.
        gaps = [x["guess"] for x in rows if x["class"] == "gap"]
        if gaps:
            entries = [e.names for _, e in BE.Bank(BE.bank_files()[c]).tiered()]
            fm = forms(prompt, gaps, entries, log)
            for x in rows:
                if x["guess"] in fm:
                    x["class"], x["form_of"] = "form", fm[x["guess"]]
        res = {"id": c, "prompt": prompt, "subtitle": sub, "has_spec": has_spec, "probes": len(probes[c]),
               "accepted": {g: r for g, r in matched[c].items() if r != "rejected"}, "origin": origin[c], "rows": rows}
        (out / f"{c}.json").write_text(json.dumps(res, indent=1, ensure_ascii=False) + "\n")
        return c

    with concurrent.futures.ThreadPoolExecutor(max(1, jobs // 4)) as ex:
        for n, c in enumerate(ex.map(one, todo), 1):
            print(f"  {n}/{len(todo)} {c}", flush=True)
    report(out, ids, pathlib.Path(compare) if compare else None)


def report(out: pathlib.Path, ids: list[str], compare: pathlib.Path | None = None) -> None:
    res = [json.loads((out / f"{c}.json").read_text()) for c in ids]

    def n(r, k):
        return sum(1 for x in r["rows"] if x["class"] == k)
    res.sort(key=lambda r: (-n(r, "misaligned"), -n(r, "gap"), -n(r, "split"), r["id"]))
    tot = {k: sum(n(r, k) for r in res) for k in ("gap", "form", "misaligned", "excluded", "split", "junk")}
    md = [f"# Align, Phase 0 ({out.name}): does each definition match what the player sees?", "",
          "Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, "
          "classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the "
          "definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says "
          "out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). "
          "**split**: a judge flipped or the views half-disagree.", "",
          f"Totals over {len(res)} categories: " + ", ".join(f"{v} {k}" for k, v in tot.items()) + ".", "",
          "| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |", "|---|---|---|---|---|---|---|"]
    for r in res:
        costly = sum(1 for x in r["rows"] if x["class"] == "excluded" and x["cost"] >= 2)
        md.append(f"| {r['id']} | {'yes' if r['subtitle'] else 'no'} | {r['probes']} | {n(r, 'misaligned')} | "
                  f"{n(r, 'gap')} | {n(r, 'split')} | {n(r, 'excluded')} ({costly}) |")
    md += ["", "## Per category", ""]
    for r in res:
        md.append(f"### {r['id']}: {r['prompt']}" + (f" · *{r['subtitle']}*" if r["subtitle"] else ""))
        for k in ("misaligned", "gap"):
            xs = [x for x in r["rows"] if x["class"] == k]
            if xs:
                md.append(f"- **{k}**: " + "; ".join(f"{x['guess']} («{x['clause'][:60]}»)" for x in xs))
        xs = [x for x in r["rows"] if x["class"] == "form"]
        if xs:
            md.append("- form of an existing line (alias pass): " + "; ".join(f"{x['guess']} → {x['form_of']}" for x in xs))
        xs = [x["guess"] for x in r["rows"] if x["class"] == "excluded" and x["cost"] >= 2]
        if xs:
            md.append("- excluded, cost 2+: " + ", ".join(xs))
        md.append("")
    if compare:
        md += [f"## Changes since {compare.name}", "", "Probes whose class moved, on the same probes (`--probes-from`).", ""]
        moved = 0
        for r in res:
            f = compare / f"{r['id']}.json"
            if not f.exists():
                continue
            old = {x["guess"]: x["class"] for x in json.loads(f.read_text())["rows"]}
            old |= {g: "accepted" for g in json.loads(f.read_text())["accepted"]}
            new = {x["guess"]: x["class"] for x in r["rows"]} | {g: "accepted" for g in r["accepted"]}
            ch = [f"{g}: {old.get(g, 'new')} → {k}" for g, k in sorted(new.items()) if old.get(g) != k]
            moved += len(ch)
            if ch:
                md.append(f"- **{r['id']}**: " + "; ".join(ch))
        md.insert(md.index(f"## Changes since {compare.name}") + 3, f"{moved} probes moved.\n")
    (out / "README.md").write_text("\n".join(md))
    print(f"report: {out / 'README.md'}; totals {tot}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Sort a category's Inbox (approved or draft) so the owner reads only what needs them.

  python3 -I scripts/bank/inbox-triage.py <id>... | --approved  [--dry-run] [--jobs J]
  python3 -I scripts/bank/inbox-triage.py <id>... --names-only   (redo aliases/links/search after a failed run)

Sonnet judges every Inbox line (40 per call) against the category prompt, its scope spec and its evidence: where the
line was found (measure/<id>/inbox-evidence.json: the page, Wikipedia category or harvested line; scripts/bank/
provenance.py) and the harvested lines naming it. A category with an Inbox line that has no record stops: run
inbox-evidence-backfill.py on it first.
  accept  a clear member under a name players type -> its suggested tier as an (auto) line (unconfirmed, like any
          pipeline addition). Guarded like a re-source: the precision reviewer (Sonnet, given the same evidence and
          told that obscure is no reason to reject; 2026-12-06: on Haiku with bare names it failed real codenames
          such as Smurf Suite and accepted nothing of 81 lines) samples 10 of the accepted; its flagged names are
          rejected with its reason (owner, 2026-12-24: 524 sat in the Inboxes, where nothing would ever ask about them
          again), and below 90% a second sample decides; a second fail sends every accepted line to the
          reviewer, which rejects the ones it flags (GitHub #3, 2026-12-14: a failed sample used to block the whole
          category, 52 display-technology lines over a few bad ones).
  reject  clearly not a member -> design/inbox-rejected/<id>.md with the reason (not deleted: rescue by hand).
  alias   another name or version of one answer already tiered (Salsa20/20 -> Salsa20): appended to that line as an
          alias when it is (auto); for a confirmed line it stays in the Inbox as a proposal in the report (owner, 2026-12-14).
  unsure  goes to a second judge (Opus) with the same evidence plus a lookup in the local Wikipedia index (does an
          article by that name exist, and what categories is it in): its accept, alias and reject count like the first
          judge's; only what Opus too is unsure of stays in the Inbox for the owner (GitHub #2, #3, 2026-12-14: 6,307
          lines were left by the 12-07 run, about 6,000 of them Sonnet's unsure).
A bracketed title ("Multicast DNS (mDNS)") whose bare name is in play gets one question, same thing or not: the same is an
alias, anything else stays for the owner to name, as does a title whose bare name is not in play (never asked).
An alias may point at an answer this same run accepts, and an alias verdict from an earlier run applies as soon as its
target is in play (2026-12-24: 469 lines waited on targets that had since gone in).
An accepted line that clashes with a tiered key stays too. After moving lines it reruns the names stages (aliases,
links, search) so bank/links and bank/search match the tiers, and appends "## Inbox triage" to bank/reports/<id>.md.
Every Inbox line's verdict, reason and outcome go in scripts/bank/measure/<id>/inbox-triage.json (`record`), newest last.
Accepted lines need no source: the report lists them so the owner can find them.
"""
import concurrent.futures
import json
import pathlib
import re
import sys
from datetime import datetime, timezone

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal as WL  # noqa: E402  # pyright: ignore[reportMissingImports]

PI = P.load_module("promote_inbox", HERE / "promote-inbox.py")
CHUNK = 40
SAMPLE = 10
REJECTED = REPO / "design" / "inbox-rejected"
NAME_STAGES = ["aliases", "links", "search"]


class TriageError(Exception):
    """One category's triage failed: reported, and the other categories still run (SystemExit would end them all)."""


def inbox(path: pathlib.Path) -> list[dict]:
    """The Inbox lines, each with where it was found (provenance.describe lines). A line without a record stops the
    category: the reviewers must not judge a bare name again."""
    store = BE.load_evidence(path.stem)
    out, bare = [], []
    for e in BE.Bank(path).inbox():
        if e.suggested is None:
            raise TriageError(f"{path}: Inbox line without a suggested tier: {e.line('Inbox')!r}")
        if not store.get(e.name):
            bare.append(e.name)
        out.append({"i": e.at, "line": e.line("Inbox"), "names": e.names, "tier": e.suggested,
                    "found": [PV.describe(r) for r in store.get(e.name, [])]})
    if bare:
        raise TriageError(f"{path.stem}: {len(bare)} Inbox lines have no record of where they were found ({bare[:5]}): "
                          f"run python3 -I scripts/bank/inbox-evidence-backfill.py {path.stem} first")
    return out


def alias_targets(text: str) -> dict[str, str]:
    """Normalized name -> the answer (first name) of every tier line an alias may be appended to (the owner's picks
    too: a spelling does not change the pick). By name, not line number: an edit between judging and writing cannot
    redirect it."""
    bank = BE.Bank(pathlib.Path("bank.md"), text)
    return {misses.norm(n): e.name for _, e in bank.tiered() for n in e.names}


def spread(pool: list[dict]) -> list[dict]:
    """Up to SAMPLE rows spread evenly over the pool (deterministic, so a rerun reviews the same ones)."""
    return pool if len(pool) <= SAMPLE else [pool[round(j * (len(pool) - 1) / (SAMPLE - 1))] for j in range(SAMPLE)]


def second_pool(acc: list[dict], seen: set[str]) -> list[dict]:
    """The second precision sample draws only from accepted rows the first never reviewed (as resource.py does)."""
    return [r for r in acc if r["names"][0] not in seen]


def judge(run: P.Run, b: dict, rows: list[dict]) -> dict[int, dict]:
    ev = P.precision_evidence(run, [{"name": r["names"][0], "aliases": r["names"][1:], "tier": r["tier"]} for r in rows],
                              {r["names"][0] for r in rows})  # every row has records (inbox() refuses one without)
    listing = "\n".join(f"{k}. {r['names'][0]}" + (f" (aliases: {', '.join(r['names'][1:])})" if r["names"][1:] else "")
                        + "".join(f"\n    found: {f}" for f in r["found"])
                        + "".join(f"\n    evidence: {e}" for e in ev.get(r["names"][0], [])) for k, r in enumerate(rows))
    prompt = f"""You sort answers for nullion, a computing-trivia game. Category prompt: "{b['prompt']}"; accepts: {b['accepts'] or 'any named kind of it'}.
Each line below sat in the category's Inbox: an earlier pass was unsure, or no source named it. For each, answer:
- "accept": you are confident it is a real, correct answer to the prompt under the scope below, and the name is one a
  player could type (not a sentence, a product page title, or a version string the scope excludes).
- "alias": it is another name, spelling, version or variant of ONE answer already in the category (Salsa20/20 is
  Salsa20; MICKEY v2 is MICKEY) and the scope does not count it separately. Give that answer as "of", spelled as the
  category spells it. It becomes an alias of that answer.
- "reject": you are confident it is NOT an answer (wrong kind of thing, out of scope, made up, a duplicate phrase).
- "unsure": anything else. Prefer unsure over guessing: the owner reads the unsure ones.
"found" lines say where the line was found (a page listing it, a Wikipedia category, a harvested source line, or a
model's memory); "evidence" lines are harvested source lines naming it. A page or category listing it shows it is
real; their absence is not proof it is wrong. {P.RARE_IS_MEMBER}
{P.scope_block(run.cid)}
Lines:
{listing}

Reply with only JSON: {{"verdicts": [{{"n": <line number>, "v": "accept"|"alias"|"reject"|"unsure", "of": "<answer, for alias only>", "why": "<at most 15 words>"}}, ...]}} with one entry per line."""

    def check(d):
        return verdict_list(d, len(rows))

    got = llm.call("sonnet", prompt, check, log=run.log("inbox-triage"))
    return {rows[k]["i"]: got[k] for k in range(len(rows))}


HIDDEN_CATEGORY = re.compile(r"^(Articles|All |CS1|Wikipedia|Pages|Webarchive|Short description|Use |Official website|"
                             r"Commons|Wikidata|Harv and Sfn|Good articles|Featured articles)")


def wiki_lookup(names: list[str]) -> list[str]:
    """What the local Wikipedia index says about a line's names: each name with an article (redirects followed) and
    that article's content categories. Empty when no name has an article, which shows nothing either way. A missing
    index stops the run (wikilocal.db), never a silent "no article"."""
    out, seen = [], set()
    for n in names:
        t = WL.resolve(n)
        if t is None or t in seen or WL.is_disambiguation(t):
            continue
        seen.add(t)
        cats = [c for c in WL.page_categories(t) if not HIDDEN_CATEGORY.match(c)][:8]
        out.append(f"a Wikipedia article '{t}' exists for '{n}'" + (f"; its categories: {'; '.join(cats)}" if cats else ""))
    return out


ESCALATE_CHUNK = 25


def escalate(run: P.Run, b: dict, rows: list[dict], first: dict[int, dict]) -> dict[int, dict]:
    """The second judge (Opus) on the lines the first judge was unsure of: the same evidence, the first judge's doubt,
    and the Wikipedia lookup. Returns verdicts like judge()'s, each with the first judge's reason kept as "first"."""
    ev = P.precision_evidence(run, [{"name": r["names"][0], "aliases": r["names"][1:], "tier": r["tier"]} for r in rows],
                              {r["names"][0] for r in rows})
    listing = "\n".join(f"{k}. {r['names'][0]}" + (f" (aliases: {', '.join(r['names'][1:])})" if r["names"][1:] else "")
                        + f"\n    first judge unsure: {first[r['i']]['why']}"
                        + "".join(f"\n    found: {f}" for f in r["found"])
                        + "".join(f"\n    evidence: {e}" for e in ev.get(r["names"][0], []))
                        + "".join(f"\n    lookup: {w}" for w in wiki_lookup(r["names"])) for k, r in enumerate(rows))
    prompt = f"""You are the second judge for nullion, a computing-trivia game. Category prompt: "{b['prompt']}"; accepts: {b['accepts'] or 'any named kind of it'}.
A first judge was unsure about each line below; its doubt is shown. Lines you leave unsure go to a person who has
thousands of them to read, so decide whenever the evidence and what you know allow it:
- "accept": a real, correct answer to the prompt under the scope below, under a name a player could type.
- "alias": another name, spelling, version or variant of ONE answer already in the category; give it as "of".
- "reject": not an answer (wrong kind of thing, out of scope, made up, a description or fragment).
- "unsure": only when you truly cannot tell, for example a name you do not know with no lookup or source behind it.
"found" lines say where the line was found; "evidence" lines are harvested source lines naming it; "lookup" lines
say a Wikipedia article by that name exists and list its categories. It may be about a different thing with the same
name ("Trinity" the doctrine, not the Trinity fuzzer): read its categories to tell. An article about this thing is a
strong sign it is real, and its categories often show what kind of thing it is. Not knowing a name is never a reason to reject. {P.RARE_IS_MEMBER}
{P.scope_block(run.cid)}
Lines:
{listing}

Reply with only JSON: {{"verdicts": [{{"n": <line number>, "v": "accept"|"alias"|"reject"|"unsure", "of": "<answer, for alias only>", "why": "<at most 15 words>"}}, ...]}} with one entry per line."""

    def check(d):
        return verdict_list(d, len(rows))

    got = llm.call("opus", prompt, check, log=run.log("inbox-triage"))
    return {rows[k]["i"]: {**got[k], "first": first[rows[k]["i"]]["why"], "judge": "opus"} for k in range(len(rows))}


def verdict_list(d, n: int) -> dict[int, dict]:
    """A judge's reply: {"verdicts": [...]} covering lines 0..n-1 exactly once (ValueError otherwise, so it is retried)."""
    vs = d.get("verdicts") if isinstance(d, dict) else None
    if not isinstance(vs, list):
        raise ValueError('expected {"verdicts": [...]}')
    got = {}
    for v in vs:
        if not (isinstance(v, dict) and isinstance(v.get("n"), int) and v.get("v") in ("accept", "alias", "reject", "unsure")
                and isinstance(v.get("why"), str) and (v["v"] != "alias" or isinstance(v.get("of"), str) and v["of"].strip())):
            raise ValueError(f"bad verdict {v!r}: needs n (int), v accept|alias|reject|unsure, why (str), of (str) for alias")
        got[v["n"]] = v
    if set(got) != set(range(n)):
        raise ValueError(f"verdicts must cover lines 0..{n - 1} exactly once; missing {sorted(set(range(n)) - set(got))[:10]}")
    return got


PROPOSED = "left: proposed as an alias of "


def proposal(target: str) -> str:
    return f"{PROPOSED}{target} (a confirmed line: the owner applies)"


def proposed_to(recs: list[dict]) -> str | None:
    """The answer a line's latest record proposed it as an alias of, or None."""
    if recs and recs[-1]["outcome"].startswith(PROPOSED):
        return recs[-1]["outcome"][len(PROPOSED):].split(" (a confirmed line", 1)[0]
    return None


GUARD = "left: the precision guard flagged it ("  # until 2026-12-24 a flagged line stayed in the Inbox
SETTLED = "left: both judges saw it"


def turned_down(recs: list[dict], found_n: int) -> str | None:
    """The precision guard's reason, when it is what last decided this line and nothing new was found since."""
    for h in reversed(recs):
        if h.get("found_n", found_n) != found_n:
            return None
        if h["outcome"].startswith(GUARD):
            return h["outcome"][len(GUARD):].removesuffix(")")
        if not h["outcome"].startswith(SETTLED):
            return None
    return None


def bare(name: str) -> str:
    """A bracketed title without its last bracket: "Multicast DNS (mDNS)" -> "Multicast DNS"."""
    return re.sub(r"\s*\([^()]*\)\s*$", "", name)


def same_thing(run: P.Run, b: dict, rows: list[dict], targets: dict[int, str]) -> dict[int, dict]:
    """Is each bracketed title the answer that holds its bare name, or a different thing the bracket sets apart?"""
    listing = "\n".join(f"{k}. {r['names'][0]}\n    in play: {targets[r['i']]}" + "".join(f"\n    found: {f}" for f in r["found"])
                        for k, r in enumerate(rows))
    prompt = f"""You compare names for nullion, a computing-trivia game. Category prompt: "{b['prompt']}"; accepts: {b['accepts'] or 'any named kind of it'}.
Each line below is a name with a bracket, and the answer already in play that holds the name without it. For each:
- "alias": the same thing; the bracket only expands, abbreviates or describes it ("Multicast DNS (mDNS)" is Multicast DNS).
- "unsure": anything else: the bracket sets a different thing apart (another maker's, another version or model, another
  field's), or you cannot tell. Prefer unsure over guessing: a wrong alias scores the wrong answer.
{P.scope_block(run.cid)}
Lines:
{listing}

Reply with only JSON: {{"verdicts": [{{"n": <line number>, "v": "alias"|"unsure", "of": "<the answer in play, for alias only>", "why": "<at most 15 words>"}}, ...]}} with one entry per line."""

    def check(d):
        got = verdict_list(d, len(rows))
        for k, v in got.items():
            if v["v"] not in ("alias", "unsure") or (v["v"] == "alias" and misses.norm(v["of"]) != misses.norm(targets[rows[k]["i"]])):
                raise ValueError(f"line {k}: alias of its own answer in play, or unsure; got {v!r}")
        return got

    got = llm.call("sonnet", prompt, check, log=run.log("inbox-triage"))
    return {rows[k]["i"]: got[k] for k in range(len(rows))}


LOG = BE.TRIAGE_LOG  # scripts/bank/measure/<id>/: every judged line's verdict, reason and outcome, per run


def record(cid: str, rows: list[dict], verdicts: dict[int, dict], outcome: dict[int, str], note: str) -> None:
    """Add this run's record for every Inbox line to measure/<id>/inbox-triage.json: {line's first name: [{"when",
    "verdict", "why", "of"?, "outcome", "run"}]}, newest last. Before 2026-12-14 only the last 1,500 characters of each
    reply reached the logs, so 6,892 lines left in the Inboxes had no recorded reason. Every row must have an
    outcome: one without is a bug in this script, not a line to skip."""
    missing = [r["names"][0] for r in rows if r["i"] not in outcome]
    if missing:
        raise TriageError(f"{cid}: no outcome recorded for {len(missing)} Inbox lines ({', '.join(missing[:5])}): a bug")
    when = f"{datetime.now(timezone.utc):%Y-%m-%d %H:%M UTC}"
    f = BE.MEASURE / cid / LOG
    with BE.bank_lock():  # bankedit.carry_renames rewrites this file under the same lock
        d = json.loads(f.read_text()) if f.exists() else {}
        for r in rows:
            v = verdicts.get(r["i"], {})
            rec = {"when": when, "verdict": v.get("v", "not asked"), "why": v.get("why", ""), "outcome": outcome[r["i"]],
                   "run": note or "nothing accepted"}
            if v.get("v") == "alias":
                rec["of"] = v["of"]
            if "first" in v:  # the second judge decided (or was unsure too): keep the first judge's doubt
                rec["judge"] = v["judge"]
                rec["first_why"] = v["first"]
                rec["found_n"] = len(r["found"])  # how much evidence it had: more later means ask again
            d.setdefault(r["names"][0], []).append(rec)
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(json.dumps(d, ensure_ascii=False, indent=1, sort_keys=True) + "\n")


def triage(cid: str, dry: bool) -> str:
    run = P.Run(cid)
    b = P.parse_bank(run.bank)
    if b["status"] == "retired":  # drafts too (2026-11-30): a draft's recall gate counts only tiered answers
        raise TriageError(f"{cid} is retired")
    rows = inbox(run.bank)
    if not rows:
        return f"{cid}: Inbox empty"
    owner_names = [r for r in rows if PI.TITLED.match(r["names"][0])]
    ask = [r for r in rows if r not in owner_names]
    text = run.bank.read_text()  # one read for the alias targets and which of them are confirmed
    line_of = alias_targets(text)
    confirmed = {e.name for _, e in BE.Bank(run.bank, text).tiered() if not e.auto}
    # A line already proposed as an alias of a line that is still confirmed waits for the owner: not asked again
    # (review, 2026-12-14: each run paid Sonnet to propose it again and added it to the report again).
    log_f = BE.MEASURE / cid / LOG
    log = json.loads(log_f.read_text()) if log_f.exists() else {}
    waiting = {r["i"]: t for r in ask if (t := proposed_to(log.get(r["names"][0], []))) in confirmed}
    ask = [r for r in ask if r["i"] not in waiting]
    # What the precision guard turned down before 2026-12-24 is rejected now, with its reason (see the docstring).
    down = {r["i"]: why for r in ask if (why := turned_down(log.get(r["names"][0], []), len(r["found"]))) is not None}
    ask = [r for r in ask if r["i"] not in down]
    # An earlier alias verdict whose target has come into play since: it stands, and nobody is asked again.
    standing = {r["i"]: h[-1] for r in ask if (h := log.get(r["names"][0])) and h[-1]["verdict"] == "alias"
                and h[-1]["outcome"].startswith("left") and misses.norm(h[-1]["of"]) in line_of}
    ask = [r for r in ask if r["i"] not in standing]
    # A bracketed title whose bare name is in play, asked once (its record then says so).
    titled = {r["i"]: line_of[misses.norm(bare(r["names"][0]))] for r in owner_names
              if misses.norm(bare(r["names"][0])) in line_of
              and not any(h["verdict"] != "not asked" for h in log.get(r["names"][0], []))}
    # A line both judges saw and that stayed in the Inbox (Opus unsure, an Opus alias with no tiered target, an Opus
    # accept the guard flagged, a clash) is not asked again until it has new evidence (more "found" records): sweeps
    # drain their categories after every run (misses.drain), and paying Opus each time for the same answer buys nothing.
    settled = {r["i"]: h[-1] for r in ask if (h := log.get(r["names"][0])) and h[-1].get("judge") == "opus"
               and h[-1]["outcome"].startswith("left") and h[-1].get("found_n") == len(r["found"])}
    ask = [r for r in ask if r["i"] not in settled]
    verdicts: dict[int, dict] = {i: {"v": h["verdict"], "why": h["why"], "first": h["first_why"], "judge": "opus",
                                     **({"of": h["of"]} if "of" in h else {})} for i, h in settled.items()}
    verdicts |= {i: {"v": "alias", "of": h["of"], "why": h["why"]} for i, h in standing.items()}
    verdicts |= {i: {"v": "reject", "why": f"the precision check: {why}"} for i, why in down.items()}
    brackets = [r for r in owner_names if r["i"] in titled]
    for k in range(0, len(brackets), CHUNK):
        verdicts |= same_thing(run, b, brackets[k:k + CHUNK], titled)
    for k in range(0, len(ask), CHUNK):
        verdicts |= judge(run, b, ask[k:k + CHUNK])
    doubt = [r for r in ask if verdicts[r["i"]]["v"] == "unsure"]
    for k in range(0, len(doubt), ESCALATE_CHUNK):
        verdicts |= escalate(run, b, doubt[k:k + ESCALATE_CHUNK], verdicts)
    answered = sum(verdicts[r["i"]]["v"] != "unsure" for r in doubt)  # accept, alias or reject: not all of them move
    by = {v: [r for r in ask if verdicts[r["i"]]["v"] == v] for v in ("accept", "alias", "reject", "unsure")}
    by["reject"] += [r for r in rows if r["i"] in down]
    by["alias"] += [r for r in rows if r["i"] in standing or (r["i"] in titled and verdicts[r["i"]]["v"] == "alias")]
    owner_names = [r for r in owner_names if r not in by["alias"]]
    outcome: dict[int, str] = {r["i"]: "left: unsure" for r in by["unsure"]}
    outcome |= {r["i"]: "left: a title for the owner to name" + ("" if r["i"] in titled else " (not asked)") for r in owner_names}
    outcome |= {i: proposal(t) + "; not asked again" for i, t in waiting.items()}
    outcome |= {i: f"left: both judges saw it ({h['verdict']}); not asked again until it has new evidence"
                for i, h in settled.items()}

    # An alias needs a tiered answer to attach to: the line that holds that name (else the owner decides).
    # A confirmed line takes aliases from the owner only (owner, 2026-12-14: scripts propose, the owner applies): the
    # Inbox line stays, listed in the report as a proposal.
    proposed: list[str] = []
    waits: list[dict] = []  # aliases of a name not in play yet: perhaps one this run accepts (settled after the guard)
    for r in list(by["alias"]):
        t = line_of.get(misses.norm(verdicts[r["i"]]["of"]))
        if t is None:
            by["alias"].remove(r)
            waits.append(r)
        elif t in confirmed:
            by["alias"].remove(r)
            by["unsure"].append(r)
            outcome[r["i"]] = proposal(t)
            proposed.append(f"{r['names'][0]} -> {t}")
        else:
            r["target"] = t

    # Precision guard on what would become playable, the re-source's two-stage gate: a first sample below 90% sends
    # its flagged names back to the Inbox and a second sample of the rest decides; a second fail accepts nothing.
    # (The reviewer runs on Sonnet with each line's evidence: on Haiku with bare names it failed real obscure answers.)
    note = ""
    acc = by["accept"]
    guard_why: dict[str, str] = {}

    def review(pool: list[dict]) -> tuple[int, int, set[str], list[str], set[str]]:
        pick = spread(pool)
        sample = [{"name": r["names"][0], "aliases": r["names"][1:], "tier": PI.HEADINGS[r["tier"]]} for r in pick]
        rv = P.review_answers(run, sample, "inbox-triage", model="sonnet", found={r["names"][0]: r["found"] for r in pick})
        bad = {n for n, v in rv.items() if not v["member"]}
        guard_why.update({n: rv[n]["why"] for n in bad})
        return (sum(v["member"] for v in rv.values()), len(sample), bad, [f"{n} ({rv[n]['why']})" for n in bad],
                {x["name"] for x in sample})

    if acc:
        m1, of1, bad, flagged, seen = review(acc)
        note = f"precision check {m1}/{of1}"
        ok = m1 / of1 >= P.MIN_PRECISION or len(acc) <= SAMPLE  # every accepted name reviewed: only the flagged stay
        if not ok:
            pool2 = second_pool(acc, seen)
            if pool2:
                m2, of2, bad2, fl2, seen2 = review(pool2)
                bad |= bad2
                flagged += fl2
                seen |= seen2
                ok = m2 / of2 >= P.MIN_PRECISION
                note += f", second sample {m2}/{of2}"
        if not ok:
            # Below the bar twice: the reviewer reads every accepted line, and only the ones it flags stay (GitHub #3:
            # one failed sample used to leave the whole category's lines, good and bad, in the Inbox).
            rest = second_pool(acc, seen)
            n_bad = len(bad)
            for k in range(0, len(rest), SAMPLE):
                _, _, bad3, fl3, _ = review(rest[k:k + SAMPLE])
                bad |= bad3
                flagged += fl3
            note += (f"; below {P.MIN_PRECISION:.0%}: every accepted line reviewed ({len(rest)} more, "
                     f"{len(bad) - n_bad} more flagged)")
        if flagged:
            note += f"; flagged (rejected): {'; '.join(flagged)}"
        for r in acc:
            if r["names"][0] in bad:
                verdicts[r["i"]] = {**verdicts[r["i"]], "v": "reject", "why": f"the precision check: {guard_why[r['names'][0]]}"}
        by["reject"] += [r for r in acc if r["names"][0] in bad]
        by["accept"] = acc = [r for r in acc if r["names"][0] not in bad]

    arriving = {misses.norm(n): r["names"][0] for r in acc for n in r["names"]}
    for r in waits:
        t = arriving.get(misses.norm(verdicts[r["i"]]["of"]))
        if t is None:
            by["unsure"].append(r)
            outcome[r["i"]] = f"left: alias of {verdicts[r['i']]['of']!r}, which is no tiered answer"
        else:
            r["target"] = t
            by["alias"].append(r)

    if dry:
        n_prop = len(proposed) + len(waiting)
        return (f"{cid}: {len(rows)} Inbox -> accept {len(acc)}, alias {len(by['alias'])}, reject {len(by['reject'])}, "
                f"unsure {len(by['unsure']) - len(proposed)}, proposed aliases {n_prop}, "
                f"owner-named {len(owner_names)}, settled {len(settled)}, turned down before {len(down)}, Opus answered {answered} of {len(doubt)} unsure "
                f"(dry run); {note}")

    if by["reject"]:  # kept before the bank edit removes them: a failure in between loses nothing
        REJECTED.mkdir(parents=True, exist_ok=True)
        rf = REJECTED / f"{cid}.md"
        head = rf.read_text() if rf.exists() else (f"# Rejected from the {cid} Inbox\n\nLines inbox-triage.py judged not answers "
                                                  f"(Sonnet, then Opus on what Sonnet was unsure of). Move one back to the bank's Inbox to rescue it.\n")
        stamp = f"{datetime.now(timezone.utc):%Y-%m-%d}"
        fresh = [r for r in by["reject"] if f"{r['line']} — " not in head]  # a rerun after a failed edit: not twice
        if fresh:
            rf.write_text(head.rstrip("\n") + "\n\n" + f"## {stamp}\n\n"
                          + "\n".join(f"{r['line']} — {verdicts[r['i']]['why']}" for r in fresh) + "\n")

    clashed: list[dict] = []
    late: list[dict] = []
    orphaned: list[dict] = []  # aliases of an accepted line that then clashed or could not be keyed
    unkeyable: list[dict] = []
    aliased: list[str] = []

    def apply(bank):
        """On the bank as it is now (bankedit refuses the write if it changed again before writing). Every judged
        Inbox line must still read exactly as it was judged: a hand edit during the calls stops the category."""
        for r in [*acc, *by["alias"], *by["reject"]]:
            _, e = bank.find(r["names"][0], "Inbox")
            if e.line("Inbox") != r["line"]:
                raise TriageError(f"{cid}: Inbox line changed during triage ({r['line']!r} -> {e.line('Inbox')!r}): rerun")
        taken = {misses.norm(n) for _, e in bank.tiered() for n in e.names}  # the game's looser key, as in play
        for r in acc:
            # A name the game's matcher keys as empty ("::", the IPv6 unspecified address) can't be played: it stays
            # in the Inbox for the owner, as a clash does, instead of failing the category's write (2026-12-07).
            if any(not BE.game_key(n) for n in r["names"]):
                unkeyable.append(r)
                continue
            if {misses.norm(n) for n in r["names"]} & taken:
                clashed.append(r)
                continue
            bank.promote(r["names"][0])
            taken |= {misses.norm(n) for n in r["names"]}  # a second row (or an alias below) must not reuse these keys
        for r in by["alias"]:
            if any(r["target"] == x["names"][0] for x in [*clashed, *unkeyable]):
                orphaned.append(r)
                continue
            if not bank.find(r["target"], "tiers")[1].auto:  # confirmed while Sonnet was judging: a proposal instead
                late.append(r)
                continue
            bank.remove(r["names"][0])  # the Inbox line goes first, so its names are free to become aliases
            new = [n for n in r["names"] if misses.norm(n) not in taken]
            bank.add_aliases(r["target"], new)
            taken |= {misses.norm(n) for n in new}
            aliased.append(f"{r['names'][0]} -> {r['target']}")
        for r in by["reject"]:
            bank.remove(r["names"][0])

    try:
        BE.edit(cid, apply, index=False)  # one index rebuild at the end of the whole run
    except BE.BankEditError as e:
        raise TriageError(f"{cid}: {e}") from e
    for r in late:
        by["alias"].remove(r)
        by["unsure"].append(r)
        outcome[r["i"]] = proposal(r["target"])
        proposed.append(f"{r['names'][0]} -> {r['target']}")
    for r in orphaned:
        by["alias"].remove(r)
        by["unsure"].append(r)
        outcome[r["i"]] = f"left: alias of {r['target']!r}, which is no tiered answer"
    if proposed:  # the rule's place for proposals (docs/bank-names.md, "Aliases on confirmed lines")
        pf = REPO / "design" / "aliases" / "inbox-triage-proposals.md"
        head = pf.read_text().rstrip("\n") + "\n" if pf.exists() else (
            "# Aliases inbox-triage proposes for confirmed lines\n\nScripts propose, the owner applies (2026-12-14). Each "
            "line is an Inbox line a judge (Sonnet, or Opus after it) judged another name of a confirmed answer; it stays in the Inbox until you "
            "add it as an alias (or reject it).\n")
        pf.parent.mkdir(parents=True, exist_ok=True)
        pf.write_text(head + f"\n## {cid} ({datetime.now(timezone.utc):%Y-%m-%d})\n\n" + "\n".join(f"- {x}" for x in proposed) + "\n")
    outcome |= {r["i"]: "left: clashes with a tiered name" for r in clashed}
    outcome |= {r["i"]: "left: the game's matcher can't key it" for r in unkeyable}
    outcome |= {r["i"]: "accepted" for r in acc if r not in clashed and r not in unkeyable}
    outcome |= {r["i"]: f"aliased to {r['target']}" for r in by["alias"]}
    outcome |= {r["i"]: "rejected" for r in by["reject"]}
    report = REPO / "bank" / "reports" / f"{cid}.md"
    text = report.read_text() if report.exists() else f"# Scoring report\n\nNo scoring report was written for {cid}.\n"
    acc_names = [r["names"][0] for r in acc if r not in clashed and r not in unkeyable]
    by["unsure"] += [r for r in rows if r["i"] in waiting or r["i"] in settled]
    n_prop = sum(o.startswith(PROPOSED) for o in outcome.values())
    entry = (f"### {datetime.now(timezone.utc):%Y-%m-%d %H:%M UTC} (Sonnet; its {len(doubt)} unsure to Opus, which answered "
             f"{answered}; {note or 'nothing accepted'})\n\n"
             f"- Accepted into their suggested tiers as (auto), no source names them ({len(acc_names)}): {', '.join(acc_names) or 'none'}.\n"
             f"- Folded into an existing answer as an alias ({len(aliased)}): {', '.join(aliased) or 'none'}.\n"
             f"- Proposed as aliases of confirmed lines, left in the Inbox for you to apply ({len(proposed)}): "
             f"{', '.join(proposed) or 'none'}.\n"
             f"- Rejected to design/inbox-rejected/{cid}.md: {len(by['reject'])}.\n"
             f"- Left for you in the Inbox: {len(by['unsure']) + len(owner_names) + len(clashed) + len(unkeyable)} "
             f"({len(by['unsure']) - n_prop} unsure, {n_prop} proposed aliases, {len(owner_names)} titles to name, "
             f"{len(clashed)} clash with a tiered name, "
             f"{len(unkeyable)} the matcher can't key: {', '.join(r['names'][0] for r in unkeyable) or 'none'}).\n")
    # Each run adds an entry (a later run must not hide what an earlier one moved).
    m = re.search(r"\n## Inbox triage\n.*?(?=\n## (?!#)|\Z)", text, flags=re.S)
    if m:
        text = text[:m.end()].rstrip("\n") + "\n\n" + entry + text[m.end():]
    else:
        text = text.rstrip("\n") + "\n\n## Inbox triage\n\nscripts/bank/inbox-triage.py, newest last.\n\n" + entry
    report.write_text(text)  # before the names stages: a failure there must not lose the record of what moved
    record(cid, rows, verdicts, outcome, note)  # after the report: if it raises, the report still says what moved
    if acc_names:
        for st in NAME_STAGES:
            run.state["stages"].pop(st, None)
        try:
            P.run_stages(run, NAME_STAGES, False, True)
        except Exception as e:
            raise TriageError(f"{cid}: the Inbox moves are written (see its report) but the names stages failed, so "
                              f"bank/links and bank/search lack the accepted answers: rerun python3 -I scripts/bank/"
                              f"inbox-triage.py {cid} --names-only ({type(e).__name__}: {e})") from e
    return (f"{cid}: {len(rows)} Inbox -> accepted {len(acc_names)}, aliased {len(aliased)}, rejected {len(by['reject'])}, "
            f"left {len(by['unsure']) + len(owner_names) + len(clashed) + len(unkeyable)} (Opus answered {answered} of "
            f"{len(doubt)} unsure); {note or 'nothing accepted'}")


def names_only(cid: str) -> str:
    """Rerun just the names stages (aliases, links, search) after a triage whose names stages failed."""
    run = P.Run(cid)
    for st in NAME_STAGES:
        run.state["stages"].pop(st, None)
    P.run_stages(run, NAME_STAGES, False, True)
    return f"{cid}: names stages rerun"


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    dry = "--dry-run" in sys.argv
    if "--names-only" in sys.argv:
        for c in args:
            print(names_only(c), flush=True)
        return
    jobs = int(sys.argv[sys.argv.index("--jobs") + 1]) if "--jobs" in sys.argv else 4
    if "--jobs" in sys.argv:
        args.remove(str(jobs))
    if "--approved" in sys.argv:
        args = [cid for cid, p in P.bank_files().items() if P.parse_bank(p)["status"] == "approved"]
    if not args:
        raise SystemExit(__doc__)
    fails = []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(triage, c, dry): c for c in args}
        for f in concurrent.futures.as_completed(futs):
            try:
                print(f.result(), flush=True)
            except Exception as e:  # noqa: BLE001  # one category's failure is reported, the rest still run
                fails.append(futs[f])
                print(f"{futs[f]}: FAILED: {type(e).__name__}: {e}", flush=True)
    if not dry:
        BE.reindex()
    if fails:
        raise SystemExit(f"FAILED: {', '.join(fails)}")


if __name__ == "__main__":
    main()

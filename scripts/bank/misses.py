#!/usr/bin/env python3
"""Triage missed guesses: Settings → Missed guesses → Copy, pasted into a file, becomes Inbox candidates.

Usage: python3 -I scripts/bank/misses.py <pasted file> [--no-llm] [--no-drain]

After adding, it drains: inbox-triage.py runs on every category that got new Inbox lines (drain(); gap-sweep.py and
recall.py do the same), so a find reaches play without a hand step (GitHub #3). --no-drain skips that.

Where each Inbox line was found (measure/<id>/inbox-evidence.json, scripts/bank/provenance.py) comes from a sidecar
`<pasted file>.sources.json` ({id: {guess: [records]}}) that the script writing the paste leaves next to it
(authority-finds.py: the pages each item was listed on; recall.py: the Wikipedia category). A paste without one (the
game's Copy) records source "unknown".

Reads the Markdown the game copies (`## <question id> · <prompt>` sections of `- <guess> · ×<n>` lines; see
src/game/misses.ts). For each category:
  1. guesses the bank (answers, aliases, Inbox) already knows, by the game's own normalization, are skipped: the
     bank changed since, or the miss was a typo the matcher still rejects (listed, so it can be looked at);
  2. the rest go to Claude Haiku in one call per category: is each a real named kind of the prompt's thing, under
     the category's `> Accepts:` line, what is its usual spelling, and roughly how many players would think of it;
  3. the real ones are appended to the category's `## Inbox` as `- <name> | <guess> (suggested: <tier>)`. The Inbox
     is never played; a person (or the pipeline's merge) moves them into tiers.
A report goes next to the input (`<input>.triage.md`): every guess and what happened to it, with the model's reason.
`--no-llm` stops after step 1 and only reports. Stdlib only; uses the owner's Claude allowance for step 2.
"""
import concurrent.futures
import datetime
import importlib.util
import json
import os
import pathlib
import re
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]  (the one way to edit a bank file)

# The game's normalization, as the content scripts share it (src/core/normalize-scripts.test.ts keeps it in step).
_spec = importlib.util.spec_from_file_location("bank_dupes", REPO / "scripts" / "bank-dupes.py")
assert _spec and _spec.loader
_dupes = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_dupes)
norm = _dupes.norm

TIERS = [t for t in BE.TIER_IDS if t not in ("bitflip", "womm")]  # both are the owner's picks: a "womm" line cannot be
# promoted, and one failed its whole category's triage (testing-technique, 2026-12-22)
SECTION_RE = re.compile(r"^## (\S+) · (.+)$")
# A typo correction carries " · scored as <answer>" (src/game/misses.ts): the guess is judged like any miss, since a
# wrong correction (StreamOS scored as SteamOS) is exactly a missing answer (GitHub #10).
GUESS_RE = re.compile(r"^- (.+?) · ×(\d+)(?: · scored as .+)?$")
GAME_HEADER = re.compile(r"^# nullion missed guesses \(copied \d{4}-\d{2}-\d{2}\)$")  # src/game/misses.ts



# Which model judges the pasted guesses: haiku (Claude, the default) or gemini (the pipeline's "gemini" role: Gemini
# through agy when NULLION_A_BACKEND=agy). Owner, 2026-12-07: Claude usage ran low; bulk judging may run on Gemini
# after an agreement check against Haiku's verdicts (design/misses/2026-12-07-judge-agreement.md).
JUDGE = os.environ.get("NULLION_MISSES_JUDGE", "haiku")
if JUDGE not in ("haiku", "gemini"):
    raise SystemExit(f"NULLION_MISSES_JUDGE must be haiku or gemini, got {JUDGE!r}")
if JUDGE == "gemini" and llm.A_BACKEND != "agy":  # the "gemini" role runs on Claude Haiku unless the backend is agy
    raise SystemExit("NULLION_MISSES_JUDGE=gemini needs NULLION_A_BACKEND=agy (else the gemini role is Claude Haiku)")

def parse_paste(text: str) -> dict[str, dict]:
    cats: dict[str, dict] = {}
    cur = None
    for n, line in enumerate(text.splitlines(), 1):
        if not line.strip() or line.startswith("# "):
            continue
        m = SECTION_RE.match(line)
        if m:
            cur = cats.setdefault(m.group(1), {"prompt": m.group(2), "guesses": []})
            continue
        g = GUESS_RE.match(line)
        if not g or cur is None:
            raise SystemExit(f"line {n}: not a missed-guesses line (copy from Settings → Missed guesses): {line!r}")
        cur["guesses"].append((g.group(1).strip(), int(g.group(2))))
    if not cats:
        raise SystemExit("no categories in the file")
    return cats


REJECTED = REPO / "design" / "inbox-rejected"


def bank_file(cid: str) -> pathlib.Path:
    try:
        return BE.bank_file(cid)
    except BE.BankEditError as e:
        raise SystemExit(str(e)) from e


def known_keys(text: str) -> set[str]:
    """Every name and alias in the file, the Inbox included (so a guess is never appended to the Inbox twice)."""
    keys: set[str] = set()
    for line in text.splitlines():
        if line.startswith("- "):
            body = re.sub(r"\s*\((?:auto|suggested: [a-z-]+)\)\s*$", "", line[2:])
            keys |= {norm(p.strip()) for p in body.split("|") if p.strip()}
    return keys


def rejected_keys(cid: str) -> set[str]:
    """Names the Inbox judges turned down (design/inbox-rejected/<id>.md). Rescuing one by hand moves its line back to the Inbox."""
    f = REJECTED / f"{cid}.md"
    if not f.exists():
        return set()
    names = re.findall(r"^- (.+?)(?: \(suggested: [\w-]+\))?(?: — .*)?$", f.read_text(), re.M)
    return {norm(p) for n in names for p in n.split("|")} - {""}


def playable_keys(text: str) -> set[str]:
    """Names and aliases in the tier sections only: what the game accepts. The Inbox is never played, so an answer
    that is only in the Inbox is still a miss (the 2026-11-27 database misses sat there, reported as known)."""
    head = text.split("\n## Inbox", 1)[0]
    return known_keys(head)


def accepts_line(text: str) -> str:
    m = re.search(r"^> (.+)$", text, re.M)
    return m.group(1) if m else "every named kind"


def judge(prompt: str, accepts: str, guesses: list[str], log: pathlib.Path, scope: str = "") -> list[dict]:
    listing = "\n".join(f"- {g}" for g in guesses)
    scope_note = f"\nSCOPE SPEC (binding: its In and Out rulings decide membership):\n{scope}\n" if scope else ""
    ask = f"""A computing-trivia game asks players: "{prompt}". Accepted: {accepts}{scope_note}
Players typed these answers, which the game's answer list does not have yet:
{listing}

For EACH guess decide:
  member: true only if it is a real, named instance of what the prompt asks for (you could cite a codebase, its docs,
          a paper or a reference work); false for misspellings of nothing, jokes, page text and other kinds of thing.
  unsure: true when you cannot tell, above all when you do not recognise the name: it then goes to a reviewer who
          sees where it was found. Not knowing a name is never a reason for member false: rare answers are the point.
          false when you are sure either way. With unsure true, give member false.
  name:   its usual spelling (e.g. "ScyllaDB" for "scylla db"); for a non-member, the guess as typed.
  tier:   for a member or an unsure one, how many players would think of it: "off-by-one" (most would), "npe"
          (common), "leak" (fairly rare), "race" (rare), "heisenbug" (very rare). Use "womm" never.
  why:    one short sentence.
Reply with ONLY a JSON list, one object per guess, in the same order:
[{{"guess": "<as given>", "member": true, "unsure": false, "name": "<name>", "tier": "<tier>", "why": "<reason>"}}, ...]"""

    def validate(o):
        if not isinstance(o, list) or len(o) != len(guesses):
            raise ValueError(f"need a JSON list of exactly {len(guesses)} objects, one per guess, in order")
        for want, v in zip(guesses, o):
            # One guess alone can't be out of order: a reply that rewrote its echo (a scraped "• It contains ..." came
            # back without the bullet, 2026-12-07) still answers it. Two or more must echo exactly.
            if not isinstance(v, dict) or (v.get("guess") != want and len(guesses) > 1):
                raise ValueError(f"object for {want!r} missing or out of order")
            v["guess"] = want
            if not isinstance(v.get("member"), bool) or not isinstance(v.get("name"), str) or not v["name"].strip():
                raise ValueError(f"{want!r}: member must be a boolean and name a non-empty string")
            if "|" in v["name"]:
                raise ValueError(f"{want!r}: name must not contain '|'")
            if not isinstance(v.get("unsure"), bool):
                raise ValueError(f"{want!r}: unsure must be a boolean")
            if v["member"] and v["unsure"]:
                raise ValueError(f"{want!r}: unsure true needs member false")
            if (v["member"] or v["unsure"]) and v.get("tier") not in TIERS:
                raise ValueError(f"{want!r}: tier must be one of {TIERS}")
        return o

    return llm.call(JUDGE, ask, validate, log=log)



def judge_split(prompt: str, accepts: str, guesses: list[str], log: pathlib.Path, scope: str = "") -> list[dict]:
    """judge(), halving a batch whose replies stayed malformed after the retry (a list one short, an item out of
    order) until single guesses: one bad batch of a 7,241-item paste failed the whole category and threw away 289
    good ones (penetration-testing-tool, 2026-12-07). A single guess that still gets a malformed
    reply is marked unsure, so it goes to the reviewer (a scraped PGP fingerprint, answered as ten names, failed all of
    sigint-codename, 2026-12-22). A failure of the call itself (a usage limit, a crash) raises: never split."""
    try:
        return judge(prompt, accepts, guesses, log, scope)
    except llm.LLMError as e:
        if "failed after" not in str(e):
            raise
        if len(guesses) == 1:
            llm._log(log, f"!!! {guesses[0]!r} marked unsure: {str(e)[:200]}")
            return [{"guess": guesses[0], "member": False, "unsure": True, "name": guesses[0].replace("|", "/"),
                     "tier": "heisenbug", "why": "the judge's reply stayed malformed for this one name"}]
        llm._log(log, f"!!! splitting a batch of {len(guesses)} after: {str(e)[:200]}")
        h = len(guesses) // 2
        return (judge_split(prompt, accepts, guesses[:h], log, scope)
                + judge_split(prompt, accepts, guesses[h:], log, scope))

JUDGE_CHUNK = 25
JUDGE_JOBS = int(os.environ.get("NULLION_JUDGE_JOBS", "6"))
if JUDGE_JOBS < 1:
    raise SystemExit(f"NULLION_JUDGE_JOBS must be at least 1, got {JUDGE_JOBS}")



class Triaged:
    """triage()'s result: `added` counts sure members only; `unsure` the lines the judge could not decide, which went
    to the Inbox too (recall must not count them as real answers). It unpacks as (report, added, aliased, unsure);
    `regained` (not unpacked) names the Inbox lines that gained a record of where they were found, so a sweep drains
    their category too."""

    def __init__(self, report: list[str], added: int, aliased: int, unsure: int, regained: list[str] | None = None):
        self.report, self.added, self.aliased, self.unsure = report, added, aliased, unsure
        self.regained = regained or []

    def __iter__(self):
        return iter((self.report, self.added, self.aliased, self.unsure))

def triage(cid: str, prompt: str, guesses: list[tuple[str, int]], no_llm: bool, log: pathlib.Path,
           scope: str = "", *, evidence: dict[str, list[dict]]) -> Triaged:
    """Judge a category's guesses and append the real, unknown ones to its Inbox, each with `evidence[guess]` (where
    that guess was found: provenance records; every guess needs one, "unknown" when the caller cannot say).
    Returns (report lines, added to the Inbox, real and already PLAYABLE under another name). A guess or name found
    only in the Inbox is reported as such, loudly: it is still rejected in play until someone promotes it."""
    lacking = [g for g, _ in guesses if not evidence.get(g)]
    if lacking:
        raise ValueError(f"{cid}: no record of where these guesses were found: {lacking[:8]}")
    path = bank_file(cid)
    text = path.read_text()
    known = known_keys(text)
    playable = playable_keys(text)
    fresh = [(g, n) for g, n in guesses if norm(g) not in known]
    report = [f"- {g} (×{n}): already in the bank" if norm(g) in playable else
              f"- {g} (×{n}): **in the Inbox only: still rejected in play until promoted**"
              for g, n in guesses if norm(g) in known]
    regained = [] if no_llm else BE.add_inbox_evidence(  # a find of an Inbox name adds its record: inbox-triage asks again
        cid, {g: evidence[g] for g, _ in guesses if norm(g) in known and norm(g) not in playable})
    if not fresh:
        return Triaged(report, 0, 0, 0, regained)
    if no_llm:
        return Triaged(report + [f"- {g} (×{n}): not in the bank (not judged: --no-llm)" for g, n in fresh], 0, 0, 0)
    # Batches are judged JUDGE_JOBS at a time (owner, 2026-12-07: a 14,608-item category took hours one call at a
    # time); results keep the batches' order, and the first failure raises once the others finish.
    batches = [[g for g, _ in fresh[i:i + JUDGE_CHUNK]] for i in range(0, len(fresh), JUDGE_CHUNK)]
    with concurrent.futures.ThreadPoolExecutor(JUDGE_JOBS) as ex:
        verdicts = [v for vs in ex.map(lambda gs: judge_split(prompt, accepts_line(text), gs, log, scope), batches)
                    for v in vs]
    # Judging can take half an hour; the file may have changed meanwhile (another run added Inbox lines), and writing
    # the copy read at the start was refused as stale, losing every verdict (penetration-testing-tool, 2026-12-07).
    # The verdicts are applied to the file as it is now, under the bank lock.
    with BE.bank_lock():
        t = _apply(cid, path, fresh, verdicts, report, evidence)
    t.regained = regained
    return t


def _apply(cid: str, path: pathlib.Path, fresh: list[tuple[str, int]], verdicts: list[dict], report: list[str],
           evidence: dict[str, list[dict]]) -> Triaged:
    """triage()'s write step, with the bank lock held: the verdicts onto the bank file as it is now."""
    text = path.read_text()
    known = known_keys(text)
    playable = playable_keys(text)
    bank = BE.Bank(path, text)
    lines, aliased, unsure = [], 0, []
    for (g, n), v in zip(fresh, verdicts):
        # 2026-12-07: the prompt said "false ... when unsure", and Haiku rejected 1,850 items it did not recognise,
        # many of them real (Gemini called 57 of 100 such rejections members). An unsure item goes to the Inbox,
        # where inbox-triage's Sonnet guard judges it with where it was found.
        if not v["member"] and not v["unsure"]:
            report.append(f"- {g} (×{n}): not an answer: {v['why']}")
            continue
        if norm(v["name"]) in playable:
            aliased += 1
            report.append(f"- {g} (×{n}): the model's name {v['name']!r} is already in the bank: {v['why']}")
            continue
        if norm(g) in known:  # added earlier in this run, as another guess's name or alias (fresh was taken before)
            report.append(f"- {g} (×{n}): already added to the Inbox earlier in this run: {v['why']}")
            continue
        if norm(v["name"]) in known:
            report.append(f"- {g} (×{n}): the model's name {v['name']!r} is **in the Inbox only: still rejected in play**: {v['why']}")
            continue
        # The guess as typed becomes an alias, unless it holds '|', the alias separator (scraped "P ||NP"): the judged
        # name, which the judge may not give a '|', carries the entry alone.
        names = [v["name"]] + ([g] if norm(g) != norm(v["name"]) and "|" not in g else [])
        if not bank.add_inbox(names, v["tier"], evidence[g]):
            raise RuntimeError(f"{cid}: {names} passed the loose key check but clashes in the bank file")
        lines.append(names[0])
        if v["unsure"]:
            unsure.append(names[0])
        known |= {norm(x) for x in names}
        report.append(f"- {g} (×{n}): **to the Inbox**{' (judge unsure)' if v['unsure'] else ''} as {v['name']} "
                      f"({v['tier']}): {v['why']}")
    if lines:
        BE.write_bank(bank, index=False, held=True)  # main() rebuilds the index once
    return Triaged(report, len(lines) - len(unsure), aliased, len(unsure))


def bank_index() -> None:
    r = subprocess.run(["npm", "run", "bank:index"], cwd=REPO, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f"npm run bank:index failed:\n{r.stdout[-2000:]}\n{r.stderr[-2000:]}")


def sidecar(src: pathlib.Path) -> pathlib.Path:
    return src.with_name(src.name + ".sources.json")


def paste_evidence(src: pathlib.Path, cats: dict[str, dict]) -> dict[str, dict[str, list[dict]]]:
    """{id: {guess: records}} for a paste: from its sidecar, which must cover every guess. Only the game's own Copy
    (its header, src/game/misses.ts) has none: its guesses record "unknown". Any other paste without one fails (a
    script's paste whose sources file was lost or never written must not pass as players' guesses)."""
    f = sidecar(src)
    if not f.exists():
        head = next((l for l in src.read_text().splitlines() if l.strip()), "")
        if not GAME_HEADER.match(head):
            raise SystemExit(f"{src.name}: no {f.name}, and its header {head!r} is not the game's Copy: regenerate the "
                             f"paste with the script that wrote it (it writes the sources file too)")
        via = f"misses.py ({src.name}, players' missed guesses)"
        return {cid: {g: [PV.record(PV.UNKNOWN, via)] for g, _ in c["guesses"]} for cid, c in cats.items()}
    side = json.loads(f.read_text())
    out: dict[str, dict[str, list[dict]]] = {}
    for cid, c in cats.items():
        got = side.get(cid, {})
        lacking = [g for g, _ in c["guesses"] if not got.get(g)]
        if lacking:
            raise SystemExit(f"{f.name}: {cid}: no sources for {len(lacking)} guesses ({lacking[:5]}): regenerate the "
                             f"paste and its sources file together")
        for recs in got.values():
            for r in recs:
                PV.check(r)
        out[cid] = got
    return out


def drain(cids: list[str], skip: bool) -> list[str]:
    """Triage the Inbox of every category a sweep just added lines to (inbox-triage.py, Sonnet then Opus on the unsure),
    so a find reaches play instead of waiting in the Inbox (GitHub #3: every route ended at the Inbox, and nothing ran
    inbox-triage after a sweep). `skip`: the caller's --no-drain or --no-llm. Each drain triages the category's whole
    Inbox, not only the new lines: the first drain of a category with a backlog judges all of it (lines both judges
    left unsure are skipped until they gain evidence). Returns the failures, one line each: the caller ends non-zero
    naming them (the sweep's own additions are already written). A missing Wikipedia index stops it before any call."""
    if skip or not cids:
        return []
    spec = importlib.util.spec_from_file_location("inbox_triage", HERE / "inbox-triage.py")
    it = importlib.util.module_from_spec(spec)  # loaded here, not at import: inbox-triage imports this module
    spec.loader.exec_module(it)  # pyright: ignore[reportOptionalMemberAccess]
    it.WL.db()  # the second judge's lookup needs the index: fail here, not after some categories drained
    print(f"drain: inbox-triage on {len(set(cids))} categories (their whole Inboxes)", flush=True)
    fails = []
    for cid in sorted(set(cids)):
        try:
            print(f"drain: {it.triage(cid, False)}", flush=True)
        except Exception as e:  # noqa: BLE001  # one category's failure is reported, the rest still drain
            fails.append(f"{cid}: inbox-triage FAILED: {type(e).__name__}: {e}")
            print(f"drain: {fails[-1]}", flush=True)
    it.BE.reindex()
    return fails


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        raise SystemExit(__doc__)
    src = pathlib.Path(args[0])
    no_llm = "--no-llm" in sys.argv
    cats = parse_paste(src.read_text())
    found = paste_evidence(src, cats)
    log = src.with_suffix(".llm.log")
    report = [f"# Missed-guess triage: {src.name} ({datetime.date.today().isoformat()})", ""]
    added = 0
    failed: list[str] = []
    grew: list[str] = []
    for cid, c in cats.items():
        # One category's bad model reply must not cost the others their triage: it is recorded, the rest run,
        # and the run ends non-zero listing every failure (its guesses stay untriaged; rerun to retry them).
        try:
            t = triage(cid, c["prompt"], c["guesses"], no_llm, log, evidence=found[cid])
            lines, n, _, u = t
            n += u
            if t.regained:
                grew.append(cid)
        except llm.LLMError as e:
            failed.append(f"{cid}: {e}")
            report += [f"## {cid} · {c['prompt']}", "", f"FAILED, nothing added: {e}", ""]
            continue
        report += [f"## {cid} · {c['prompt']}", "", *lines, ""]
        added += n
        if n:
            grew.append(cid)
    out = src.with_suffix(".triage.md")
    out.write_text("\n".join(report))
    if added:
        bank_index()
    print(f"{added} candidates added to Inboxes; report: {out.relative_to(REPO) if out.is_relative_to(REPO) else out}")
    failed += drain(grew, "--no-drain" in sys.argv or no_llm)
    if failed:
        raise SystemExit(f"{len(failed)} categories FAILED (rerun to retry):\n" + "\n".join(failed))


if __name__ == "__main__":
    main()

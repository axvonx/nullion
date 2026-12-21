#!/usr/bin/env python3
"""Short forms: the one word (or shorter name) players type for a multi-word answer ("Fehlberg" for
Runge–Kutta–Fehlberg, "Graham" for Graham scan), added as ordinary aliases (owner, 2026-12-07 and 2026-12-09: the
"significant parts" alias pass, "(2) yes").

Usage: python3 -I scripts/bank/short-forms.py <id>... | --all  [--dry-run] [--jobs 4]

Approved categories only. Phases:
  0. reach: every word of every multi-word answer's names goes through the game's own matcher
     (src/data/align-match.test.ts). An answer one of its own words already reaches (the generic tails, "method",
     the prompt's noun) or that has a one-word alias that is already a short form (a word of its name, an acronym) is
     not asked about (`multiword`).
  1. propose (Haiku, 150 answers a call): for each answer, the short form players really type for exactly it, if any.
  2. mechanical checks, then the matcher again: a proposal is dropped when it is already a key of the answer or a
     plural of one, another answer's or an Inbox line's key or a plural or singular of one, holds another answer's
     name, is a run of whole words of another answer's or Inbox line's names, compared through the game's normalize
     ("WebMatrix" is a part of "Web Matrix": it could mean that one too), was proposed for two answers, is under 3
     characters, is the prompt's noun or a generic tail, is a common English word written lowercase in the answer's
     own name (a capitalised one, "Graham", is a proper noun there and goes to the guard; so does one that ends a
     product name, "Tutor" for Tomy Tutor: a mechanical drop there also took Switch and Impala, owner 2026-12-14), or when the matcher
     already resolves it to any answer (another one: it would steal that guess; this one: nothing to add).
  3. guard (Sonnet, with evidence): per proposal, what the bare word is on English Wikipedia (an article, a redirect
     to which article, a disambiguation page, or nothing) against the answer's own linked article, whether it is a
     common English word, and the other answers sharing a word with it. Only "yes" survives.
  4. apply: to (auto) lines through bankedit. Confirmed lines get no edit here: alias-pass.py (docs/answer-bank.md,
     "Alias pass") gives confirmed lines proposals only, while bankedit allows appending an alias; where they
     disagree this pass takes the narrower rule, and lists confirmed-line proposals in the report for the owner.
  5. verify: the matcher once more, on the bank as written: every applied alias must resolve exactly to its answer,
     and the other answers' own words (runs of their names' words that start like an alias, `sibling_probes`) must
     resolve as they did before the write, or the run fails (the aliases stay written: drop them with bankedit).
     Cached proposals whose answer left the tiers are dropped and counted in the report.
Cache per category (proposals and verdicts, so a rerun spends nothing twice): design/aliases/short-forms/<id>.json.
Report: design/aliases/short-forms.md. bank/index.md is not regenerated here (do it from the committed bank).
"""
from __future__ import annotations

import concurrent.futures
import importlib.util
import json
import os
import pathlib
import re
import time
import subprocess
import sys
import tempfile
import threading

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]  (norm = the game's normalize)
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]  (parse_bank, scope_block)
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import wikilocal as W  # noqa: E402  # pyright: ignore[reportMissingImports]

_ap = importlib.util.spec_from_file_location("alias_pass", HERE / "alias-pass.py")
AP = importlib.util.module_from_spec(_ap)  # pyright: ignore[reportArgumentType]
_ap.loader.exec_module(AP)  # pyright: ignore[reportOptionalMemberAccess]  (embedded, plural_of)

CACHE = REPO / "design" / "aliases" / "short-forms"
REPORT = REPO / "design" / "aliases" / "short-forms.md"
CHUNK = 150
GUARD_CHUNK = 60
TOK = re.compile(r"[^\W_]+")
# src/core/match.ts GENERIC_TAILS, plus the two it leaves out on purpose ("P system" -> "p").
GENERIC = {"algorithm", "algo", "language", "lang", "filesystem", "file system", "fs", "format", "file format",
           "protocol", "scheme", "function", "command", "tool", "module", "extension", "license", "licence", "os",
           "operating system", "attack", "cipher", "allocator", "technique", "method", "test", "rule", "problem",
           "engine", "system", "model"}
CALLS = {"haiku": 0, "sonnet": 0}
_calls_lock = threading.Lock()


def counted(model: str, validate):
    def v(o):
        with _calls_lock:
            CALLS[model] += 1  # one per reply that came back (a retry is a second reply)
        return validate(o)
    return v


def lowercase_words() -> set[str]:
    """Words /usr/share/dict/words spells lowercase: common words. Its capitalised entries are proper nouns."""
    if not AP.WORDS_FILE.exists():
        raise SystemExit(f"{AP.WORDS_FILE} missing: the common-word check needs it")
    return {w.strip() for w in AP.WORDS_FILE.read_text().splitlines() if w.strip() and w.strip().islower()}


def match(probes: dict[str, list[str]]) -> dict[str, dict[str, str]]:
    """The game's matcher on {id: [guess]}: {id: {guess: "accepted:<name>" | "corrected:<name>" | "rejected"}}."""
    with tempfile.TemporaryDirectory() as td:
        src, dst = pathlib.Path(td) / "in.json", pathlib.Path(td) / "out.json"
        src.write_text(json.dumps(probes, ensure_ascii=False))
        env = dict(os.environ, ALIGN_MATCH=str(src), ALIGN_OUT=str(dst))
        r = subprocess.run(["npx", "vitest", "run", "src/data/align-match.test.ts", "--testTimeout=900000"],
                           cwd=REPO, env=env, capture_output=True, text=True)
        if r.returncode != 0 or not dst.exists():
            raise SystemExit(f"matcher run failed:\n{(r.stdout + r.stderr)[-2000:]}")
        return json.loads(dst.read_text())


def multiword(b: BE.Bank) -> list:
    """Tiered entries whose name has two or more words and no one-word alias that is already a short form: one of the
    name's own words (Fusion for Fusion 360) or an acronym (LVQ). Before 2026-12-14 any one-word alias excluded the
    answer, so a code identifier (Newmark-beta's OrdinaryDiffEqNewmark) kept "Newmark" from ever being asked."""
    def short_form(a: str, name: str) -> bool:
        return misses.norm(a) in {misses.norm(w) for w in TOK.findall(name)} or (a.upper() == a and len(a) <= 8 and any(c.isalpha() for c in a))
    return [(s, e) for s, e in b.tiered()
            if len(TOK.findall(e.name)) >= 2
            and not any(len(TOK.findall(a)) == 1 and short_form(a, e.name) for a in e.names[1:])]


def unreached(ids: list[str]) -> dict[str, list[str]]:
    """Per category, the multi-word answers none of their own words reaches today (phase 0)."""
    probes, cand = {}, {}
    for cid in ids:
        es = multiword(BE.Bank(BE.bank_file(cid)))
        # Words of the multi-word names only: a one-word alias (OrdinaryDiffEqNewmark) resolves to its own answer, so
        # counting it made every answer with one look reached and none was asked (2026-12-14).
        cand[cid] = {e.name: sorted({w for n in e.names if len(TOK.findall(n)) >= 2 for w in TOK.findall(n)
                                     if len(w) >= 3 and not w.isdigit()}) for _, e in es}
        probes[cid] = sorted({w for ws in cand[cid].values() for w in ws})
    got = match(probes)
    return {cid: [n for n, ws in cand[cid].items() if not any(got[cid][w] == f"accepted:{n}" for w in ws)]
            for cid in ids}


PROPOSE = """You help a computing-trivia game accept the short names players really type. Category prompt: "{prompt}";
accepts: {accepts}.{scope}
For each answer below, give the ONE shorter form (usually a single word: an eponym, the distinctive part of a product
name) that players and working programmers really type to mean EXACTLY this answer in this category, if there is one:
"Fehlberg" for Runge-Kutta-Fehlberg, "Graham" for Graham scan, "Bresenham" for Bresenham's line algorithm.
Most answers have none: omit them. Never propose:
- a word that also names a broader family, a sibling, the company or person behind several things, or a different
  well-known thing ("Runge-Kutta" for Runge-Kutta-Fehlberg; "Nintendo" for Game Boy; "Matter" for Matter.js);
- a generic word ("network", "linux", "file", "system", "engine", the prompt's own noun);
- a spelling variant, acronym or translation (a different pass handles those), or anything the answer's name does
  not shorten to.
ANSWERS:
{asked}

Reply with ONLY a JSON object: {{"short": {{"<answer exactly as listed>": "<short form>"}}}}. Omit answers with none."""


def propose(cid: str, b: dict, names: list[str], log: pathlib.Path) -> dict[str, str]:
    out: dict[str, str] = {}
    for i in range(0, len(names), CHUNK):
        chunk = names[i:i + CHUNK]
        want = set(chunk)

        def ok(d):
            if not (isinstance(d, dict) and isinstance(d.get("short"), dict)):
                raise ValueError('expected {"short": {...}}')
            bad = [k for k in d["short"] if k not in want]
            if bad:
                raise ValueError(f"keys not answers exactly as listed: {bad[:5]}")
            for k, v in d["short"].items():
                if not (isinstance(v, str) and v.strip()):
                    raise ValueError(f"{k!r}: the short form must be a non-empty string")
            return d
        prompt = PROPOSE.format(prompt=b["prompt"], accepts=b["accepts"] or "any named kind of it",
                                scope=pipeline.scope_block(cid), asked="\n".join(f"- {n}" for n in chunk))
        out.update(llm.call("haiku", prompt, counted("haiku", ok), log=log)["short"])
    return out


def tails(prompt: str) -> set[str]:
    m = re.match(r"^name (?:an?|the)\s+(?:(?:type|kind|sort|form) of\s+)?(.+?)[.?!]?$", prompt.strip(), re.I)
    subject = (m.group(1) if m else prompt).lower()
    return {misses.norm(t) for t in GENERIC | {subject, subject.split()[-1]}}


def word_runs(name: str) -> set[str]:
    """Every run of consecutive whole words of a name, each joined and normalized the game's way (accents, case and
    spaces dropped): "Bandai Super Vision 8000" holds "supervision", so "Supervision" is a part of it."""
    ws = [w for w in (misses.norm(t) for t in TOK.findall(name)) if w]
    return {"".join(ws[i:j]) for i in range(len(ws)) for j in range(i + 1, len(ws) + 1)}


def clash(alias: str, name: str, bank: BE.Bank) -> str | None:
    """Why the alias could mean another tiered answer or an Inbox line, or None. Compared through the game's
    normalize, as the game compares (review of 787dd541: raw-token compares let "WebMatrix" past "Web Matrix")."""
    es = [e for _, e in bank.tiered()]
    owner_of = {misses.norm(n): e.name for e in es for n in e.names}
    others = {k: o for k, o in owner_of.items() if o != name}
    inbox = {misses.norm(n): e.name for e in bank.inbox() for n in e.names}
    a = misses.norm(alias)
    if a in others:
        return f"another answer's key ({others[a]})"
    if a in inbox:
        return f"an Inbox line's key ({inbox[a]})"
    if (k := next((k for k in others if AP.plural_of(a, {k})), None)):
        return f"a plural or singular of another answer's key ({others[k]})"
    if (k := next((k for k in inbox if AP.plural_of(a, {k})), None)):
        return f"a plural or singular of an Inbox line's key ({inbox[k]})"
    if (o := AP.embedded(alias, name, owner_of)):
        return f"holds another answer's name ({o})"
    for oname, ns in [(e.name, e.names) for e in es if e.name != name] + [(f"Inbox: {e.name}", e.names)
                                                                          for e in bank.inbox()]:
        if any(a in word_runs(n) for n in ns):
            return f"a part of another name too ({oname}): it could mean that one"
    return None


def mechanical(alias: str, name: str, bank: BE.Bank, prompt: str, proposed_by: dict[str, set[str]],
               common: set[str]) -> str | None:
    """Why a proposal is dropped before the matcher and the guard, or None."""
    own = {misses.norm(n) for n in bank_entry(bank, name).names}
    a = misses.norm(alias)
    toks = [t.lower() for t in TOK.findall(alias)]
    if len(a) < 3:
        return "shorter than 3 characters"
    if a in own or AP.plural_of(a, own):
        return "already a key of the answer"
    if a in tails(prompt):
        return "the prompt's noun or a generic tail"
    if len(proposed_by[a]) > 1:
        return f"proposed for several answers ({', '.join(sorted(proposed_by[a]))})"
    if (why := clash(alias, name, bank)):
        return why
    if len(toks) == 1 and toks[0] in common:
        written = [t for n in bank_entry(bank, name).names for t in TOK.findall(n) if t.lower() == toks[0]]
        if not written or all(t.islower() for t in written):
            return "a common English word"
    return None


def near(x: str, y: str, k: int = 2) -> bool:
    """Edit distance at most k (normalized strings)."""
    if abs(len(x) - len(y)) > k:
        return False
    prev = list(range(len(y) + 1))
    for i, cx in enumerate(x, 1):
        cur = [i]
        for j, cy in enumerate(y, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (cx != cy)))
        if min(cur) > k:
            return False
        prev = cur
    return prev[-1] <= k


def sibling_probes(bank: BE.Bank, aliases: dict[str, str]) -> dict[str, set[str]]:
    """Guesses that name OTHER answers than the ones getting an alias: {run of consecutive words of their names, as
    text: the answers it comes from}. Kept to the runs a new alias could capture: within two edits of an alias (exact,
    plural, a typo correction), or holding it at either end (a tail the game strips); phase 5 checks they resolve the
    same after the write as before it."""
    keys = {misses.norm(a) for a in aliases.values()}
    out: dict[str, set[str]] = {}
    for _, e in bank.tiered():
        if e.name in aliases:
            continue
        for n in e.names:
            ws = TOK.findall(n)
            for i in range(len(ws)):
                for j in range(i + 1, len(ws) + 1):
                    g = " ".join(ws[i:j])
                    k = misses.norm(g)
                    if any(near(k, a) or k.startswith(a) or k.endswith(a) for a in keys):
                        out.setdefault(g, set()).add(e.name)
    return out


KINDS = (("- **added** ", "applied"), ("- proposed ", "proposed (confirmed)"), ("- guard: no, ", "guard rejected"),
         ("- dropped ", "dropped"))


def run_sections(ids, failed, applied, proposed, rejected, drops) -> dict[str, list[str]]:
    """This run's report lines per category. A failed category ("<id>: <stage>: <error>" in `failed`) has none, so
    report() keeps its old section: a failure must not erase what an earlier run added (review, 2026-12-14)."""
    failed_ids = {x.split(": ", 1)[0] for x in failed}
    return {c: [f"- **added** {a} → {n}" for n, a in applied.get(c, [])] + [f"- proposed {x}" for x in proposed.get(c, [])]
            + [f"- guard: no, {x}" for x in rejected.get(c, [])] + [f"- dropped {x}" for x in drops.get(c, [])]
            for c in ids if c not in failed_ids}


def report(old: str, sections: dict[str, list[str]], run_line: str, failed: list[str]) -> str:
    """The report, one `## <id>` section per category ever run: this run's categories replace their old sections
    (one with nothing to say leaves), every other category keeps its own, the table and totals are counted from the
    sections, and the old file's `> ` notes stay. Before 2026-12-14 a run rewrote the file, so a one-category rerun
    erased 2,555 lines of the full run's report."""
    notes, old_secs, cur = [], {}, None
    for line in old.splitlines():
        if line.startswith("> "):
            notes.append(line)
        elif line.startswith("## "):
            cur = line[3:].strip()
            cur = None if cur == "Failed" else cur
            if cur:
                old_secs[cur] = []
        elif cur and line.startswith("- "):
            old_secs[cur].append(line)
    secs = {c: v for c, v in old_secs.items() if c not in sections}
    for c, v in sections.items():
        # What an earlier run added stays on record: a rerun sees those aliases as "already a key" (2026-12-14: the
        # full rerun turned the 712 aliases of 2026-12-09 into drops, and the report lost what it had added).
        added = [x for x in old_secs.get(c, []) if x.startswith("- **added** ") and x not in v]
        keys = {x[len("- **added** "):].split(" → ", 1)[0] for x in added}
        v = added + [x for x in v if not (x.startswith("- dropped ") and x.endswith(": already a key of the answer")
                                          and x[len("- dropped "):].split(" → ", 1)[0] in keys)]
        if v:
            secs[c] = v
    count = {c: [sum(x.startswith(p) for x in v) for p, _ in KINDS] for c, v in secs.items()}
    tot = [sum(n[i] for n in count.values()) for i in range(len(KINDS))]
    md = ["# Short forms (scripts/bank/short-forms.py)", ""] + (notes + [""] if notes else [])
    md += [f"All categories: {tot[0]} applied to (auto) lines, {tot[1]} proposed for confirmed lines (add by hand if "
           f"right), {tot[2]} rejected by the Sonnet guard, {tot[3]} dropped by the checks.", "", run_line, ""]
    if failed:
        md += ["## Failed", "", *[f"- {x}" for x in failed], ""]
    md += ["| category | " + " | ".join(k for _, k in KINDS) + " |", "|---|---|---|---|---|"]
    md += [f"| {c} | " + " | ".join(map(str, count[c])) + " |" for c in sorted(secs)]
    for c in sorted(secs):
        md += ["", f"## {c}", "", *secs[c]]
    return "\n".join(md) + "\n"


def bank_entry(bank: BE.Bank, name: str):
    for _, e in bank.tiered():
        if e.name == name:
            return e
    raise KeyError(f"{name!r} is not a tiered answer")


GUARD = """A computing trivia game's prompt is "{prompt}". Each line below proposes a SHORT FORM as an extra accepted
name for one answer: a player who types the short form would score that answer. Answer "yes" only if working
programmers and enthusiasts really use the short form, typed for this prompt, to mean exactly that answer and no other
answer or well-known thing. Evidence per line: what the bare short form is on English Wikipedia, the answer's own
article, whether it is a common English word, other answers in the category that share a word with it.
- yes: "Fehlberg" for Runge-Kutta-Fehlberg method (Wikipedia: Fehlberg redirects to that method's article).
- no: it names a person, company or family behind several things, a different well-known thing, a broader or
  sibling thing, or would surprise a player who meant something else; when unsure, no.
Reply with ONLY a JSON object mapping each line's id to [verdict, reason]: verdict "yes" or "no", reason under 15 words.
{items}"""


def wiki(alias: str) -> str:
    t = W.resolve(alias)
    if t is None:
        return "no article"
    if W.is_disambiguation(t):
        return f'"{t}" is a disambiguation page'
    return f'article "{t}"' if t.casefold() == alias.strip().casefold() else f'redirects to "{t}"'


def guard(cid: str, prompt: str, rows: list[dict], bank: BE.Bank, links: dict, common: set[str],
          log: pathlib.Path, template: str = GUARD, label: str = "short form",
          wiki_of=None) -> dict[str, list[str]]:
    """Sonnet's yes/no per {name, alias} row, keyed "name\talias". alias-pass.py passes its own template and label
    (an other name, not a short form), `wiki_of` (its evidence comes from the alias-sources cache, not the local
    index) and rows that may carry "found" (where the name was found: the answer's lead, Wikidata, a redirect)."""
    wiki_of = wiki_of or wiki
    out: dict[str, list[str]] = {}
    allnames = [e.names for _, e in bank.tiered()]
    for i in range(0, len(rows), GUARD_CHUNK):
        chunk = rows[i:i + GUARD_CHUNK]
        items = []
        for j, r in enumerate(chunk):
            toks = {w for w in (misses.norm(t) for t in TOK.findall(r["alias"])) if w} | {misses.norm(r["alias"])}
            share = [ns[0] for ns in allnames if ns[0] != r["name"] and toks & {k for n in ns for k in word_runs(n)}]
            items.append(json.dumps({
                "id": str(j), label: r["alias"], "answer": " | ".join(bank_entry(bank, r["name"]).names),
                f"wikipedia for the {label}": wiki_of(r["alias"]),
                **({f"where the {label} was found": r["found"]} if r.get("found") else {}),
                **({"the game's typo correction sends it to": r["corrects_to"]} if r.get("corrects_to") else {}),
                "answer's article": links.get(r["name"], "none recorded"),
                "common English word": any(t in common for t in toks),
                "answers sharing a word": share[:8] or "none"}, ensure_ascii=False))
        want = {str(j) for j in range(len(chunk))}

        def ok(o):
            if not isinstance(o, dict) or set(o) != want:
                raise ValueError(f"reply must map exactly the ids {sorted(want, key=int)[:5]}...")
            for k, v in o.items():
                if not (isinstance(v, list) and len(v) == 2 and v[0] in ("yes", "no") and isinstance(v[1], str)):
                    raise ValueError(f'{k}: expected ["yes"|"no", reason]')
            return o
        got = llm.call("sonnet", template.format(prompt=prompt, items="\n".join(items)), counted("sonnet", ok), log=log)
        for j, r in enumerate(chunk):
            out[f"{r['name']}\t{r['alias']}"] = got[str(j)]
    return out


def links_of(cid: str) -> dict:
    f = REPO / "bank" / "links" / f"{cid}.json"
    return json.loads(f.read_text()).get("answers", {}) if f.exists() else {}


def main() -> None:
    args = sys.argv[1:]
    dry = "--dry-run" in args
    jobs = int(args[args.index("--jobs") + 1]) if "--jobs" in args else 4
    ids = [a for i, a in enumerate(args) if not a.startswith("--") and (i == 0 or args[i - 1] != "--jobs")]
    files = BE.bank_files()
    approved = sorted(c for c, p in files.items() if BE.Bank(p).status == "approved")
    if "--all" in args:
        if ids:
            raise SystemExit(__doc__)
        ids = approved
    if not ids:
        raise SystemExit(__doc__)
    if bad := [c for c in ids if c not in approved]:
        raise SystemExit(f"not approved categories: {bad}")
    CACHE.mkdir(parents=True, exist_ok=True)
    common = lowercase_words()

    def cache(cid: str) -> dict:
        f = CACHE / f"{cid}.json"
        return json.loads(f.read_text()) if f.exists() else {}

    def save(cid: str, d: dict) -> None:
        (CACHE / f"{cid}.json").write_text(json.dumps(d, ensure_ascii=False, indent=1, sort_keys=True) + "\n")

    def logf(cid: str) -> pathlib.Path:
        p = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "short-forms.log"
        p.parent.mkdir(parents=True, exist_ok=True)
        return p

    # 0-1: reach, then proposals for the answers nothing reaches (cached: asked names and their replies).
    todo = unreached(ids)
    print(f"phase 0: {sum(map(len, todo.values()))} multi-word answers no word of theirs reaches", flush=True)

    def p1(cid: str) -> None:
        c = cache(cid)
        asked = set(c.get("asked", []))
        need = [n for n in todo[cid] if n not in asked]
        if not need:
            return
        got = propose(cid, pipeline.parse_bank(files[cid]), need, logf(cid))
        c["asked"] = sorted(asked | set(need))
        c.setdefault("proposed", {}).update(got)
        save(cid, c)
    failed: list[str] = []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(p1, c): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            try:
                f.result()
            except (llm.LLMError, ValueError) as e:
                failed.append(f"{futs[f]}: propose: {e}")
                print(f"{futs[f]}: FAILED propose: {e}", file=sys.stderr, flush=True)
    print(f"phase 1 done: calls so far {CALLS}", flush=True)

    # 2: mechanical checks, then the matcher on what survives.
    rows: dict[str, list[dict]] = {}
    drops: dict[str, list[str]] = {}
    for cid in ids:
        bank = BE.Bank(files[cid])
        prompt = pipeline.parse_bank(files[cid])["prompt"]
        tiered = {e.name for _, e in bank.tiered()}
        cached = cache(cid).get("proposed", {})
        prop = {n: a.strip() for n, a in cached.items() if n in tiered}
        # A cached proposal whose answer left the tiers since (renamed, moved, merged) is dropped and counted.
        rows[cid], drops[cid] = [], [f"{a} → {n}: the answer is no longer tiered (cached proposal)"
                                     for n, a in sorted(cached.items()) if n not in tiered]
        by: dict[str, set[str]] = {}
        for n, a in prop.items():
            by.setdefault(misses.norm(a), set()).add(n)
        for n, a in sorted(prop.items()):
            why = mechanical(a, n, bank, prompt, by, common)
            if why:
                drops[cid].append(f"{a} → {n}: {why}")
            else:
                rows[cid].append({"name": n, "alias": a})
    now = match({cid: [r["alias"] for r in rs] for cid, rs in rows.items() if rs})
    for cid in list(rows):
        keep = []
        for r in rows[cid]:
            v = now[cid][r["alias"]] if cid in now else "rejected"
            if v == "rejected" or v == f"corrected:{r['name']}":
                keep.append(r)
            elif v == f"accepted:{r['name']}":
                drops[cid].append(f"{r['alias']} → {r['name']}: the matcher already accepts it")
            else:
                drops[cid].append(f"{r['alias']} → {r['name']}: the matcher gives it to another answer today ({v})")
        rows[cid] = keep

    # 3: the guard (cached per name and alias).
    def p3(cid: str) -> None:
        c = cache(cid)
        have = c.setdefault("verdicts", {})
        need = [r for r in rows[cid] if f"{r['name']}\t{r['alias']}" not in have]
        if not need:
            return
        have.update(guard(cid, pipeline.parse_bank(files[cid])["prompt"], need, BE.Bank(files[cid]), links_of(cid),
                          common, logf(cid)))
        save(cid, c)
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(p3, c): c for c in ids if rows[c]}
        for f in concurrent.futures.as_completed(futs):
            try:
                f.result()
            except (llm.LLMError, ValueError) as e:
                failed.append(f"{futs[f]}: guard: {e}")
                print(f"{futs[f]}: FAILED guard: {e}", file=sys.stderr, flush=True)
    print(f"phase 3 done: calls so far {CALLS}", flush=True)

    # Before any write: what the other answers' own words resolve to today (phase 5 compares). The matcher is a vitest
    # run, too slow to hold the bank lock through, so the check is before-and-after rather than under the lock.
    yes = {cid: {r["name"]: r["alias"] for r in rows[cid]
                 if cache(cid).get("verdicts", {}).get(f"{r['name']}\t{r['alias']}", ["no"])[0] == "yes"}
           for cid in ids if rows[cid]}
    sib = {cid: sibling_probes(BE.Bank(files[cid]), al) for cid, al in yes.items() if al}
    sib = {cid: ps for cid, ps in sib.items() if ps}
    before = match({cid: sorted(ps) for cid, ps in sib.items()}) if sib and not dry else {}

    # 4: apply to (auto) lines; confirmed lines are proposals only.
    applied: dict[str, list[tuple[str, str]]] = {}
    proposed: dict[str, list[str]] = {}
    rejected: dict[str, list[str]] = {}
    for cid in ids:
        if not rows[cid]:
            continue
        v = cache(cid).get("verdicts", {})
        if any(f"{r['name']}\t{r['alias']}" not in v for r in rows[cid]):
            continue  # its guard failed: listed under failed, nothing applied
        prompt = pipeline.parse_bank(files[cid])["prompt"]
        with BE.bank_lock():
            bank = BE.Bank(files[cid])
            tiered = {e.name for _, e in bank.tiered()}
            by = {}
            for r in rows[cid]:
                by.setdefault(misses.norm(r["alias"]), set()).add(r["name"])
            for r in rows[cid]:
                verdict, why = v[f"{r['name']}\t{r['alias']}"]
                if verdict != "yes":
                    rejected.setdefault(cid, []).append(f"{r['alias']} → {r['name']}: {why}")
                    continue
                # Another session may have edited the bank since phase 2: the checks again, on the bank as it is now.
                if r["name"] not in tiered:
                    drops[cid].append(f"{r['alias']} → {r['name']}: the answer left the tiers during the run")
                    continue
                if (late := mechanical(r["alias"], r["name"], bank, prompt, by, common)):
                    drops[cid].append(f"{r['alias']} → {r['name']}: {late} (the bank changed during the run)")
                    continue
                if not bank_entry(bank, r["name"]).auto:
                    proposed.setdefault(cid, []).append(f"{r['alias']} → {r['name']} (confirmed line): {why}")
                    continue
                if not bank.add_aliases(r["name"], [r["alias"]]):
                    raise AssertionError(f"{cid}: {r['alias']!r} passed every check but add_aliases skipped it")
                applied.setdefault(cid, []).append((r["name"], r["alias"]))
            if not dry and bank.render() != bank.text:
                BE.write_bank(bank, index=False, held=True)

    # 5: every applied alias resolves exactly to its answer, on the bank as written.
    if applied and not dry:
        got = match({cid: [a for _, a in xs] for cid, xs in applied.items()})
        wrong = [f"{cid}: {a} → {got[cid][a]}, meant {n}" for cid, xs in applied.items() for n, a in xs
                 if got[cid][a] != f"accepted:{n}"]
        if wrong:
            raise SystemExit("applied aliases that do not resolve to their answer:\n" + "\n".join(wrong))
        # The other direction: no other answer's own words now go to an answer that just got an alias.
        after = match({cid: sorted(ps) for cid, ps in sib.items() if cid in applied})
        got_alias = {cid: {f"accepted:{n}" for n, _ in xs} | {f"corrected:{n}" for n, _ in xs}
                     for cid, xs in applied.items()}
        stolen = [f"{cid}: {g!r} (from {', '.join(sorted(sib[cid][g]))}) was {before[cid][g]}, now {v}"
                  for cid, res in after.items() for g, v in res.items()
                  if v != before[cid][g] and v in got_alias[cid]]
        if stolen:
            raise SystemExit("applied aliases capture other answers' own words (the aliases are written; drop them "
                             "with bankedit.drop_aliases):\n" + "\n".join(stolen))

    sections = run_sections(ids, failed, applied, proposed, rejected, drops)
    run_line = (f"Last run ({time.strftime('%Y-%m-%d')}, {len(ids)} categories): {sum(map(len, applied.values()))} applied "
                f"to (auto) lines, {sum(map(len, proposed.values()))} proposed for confirmed lines, "
                f"{sum(map(len, rejected.values()))} rejected by the guard, {sum(map(len, drops.values()))} dropped by "
                f"the checks. Calls: {CALLS}." + (" Dry run: nothing written." if dry else ""))
    md = report(REPORT.read_text() if REPORT.exists() else "", sections, run_line, failed)
    REPORT.write_text(md)
    print(run_line)
    if failed:
        raise SystemExit(f"{len(failed)} categories failed: {failed}")


if __name__ == "__main__":
    main()

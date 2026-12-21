#!/usr/bin/env python3
"""Alias pass: ask Haiku for the other names players type for answers already in a category, then filter the
proposals mechanically. Entries that name the same thing (DXT5 / BC3) are samename.py's job, not this pass's. Stdlib + the lean Claude CLI (llm.py).

Usage: python3 -I scripts/bank/alias-pass.py <id>... | --drafts | --approved | --all [--dry-run] [--bare-only] [--with-search]
       [--rejudge] [--jobs J]

--bare-only asks only about entries with no aliases yet (the pipeline's aliases stage: the filter already gave the rest
theirs). --with-search also writes bank/search/<id>.json queries for answers that have none, in the same calls
(search-names.py's rules and checks; the pipeline's aliases stage uses it, so its search stage usually asks nothing).
design/aliases/summary.md is rewritten only for --drafts / --all; a per-category run writes just its own report.

The model is asked only for names that `normalize` (case, spaces, punctuation) and the game's phrasings (plurals,
prompt tails) do not already reach: initialisms in real use, symbol spellings (αβ pruning), former and vendor names,
an acronym's expansion or an expansion's acronym. Every proposal is then checked:
  - dropped when it normalizes to a key the entry already has, or is a plural of one;
  - dropped when it normalizes to another entry's name or alias, the Inbox included, or when two entries are
    proposed the same alias (an ambiguous alias would make a guess score as the wrong answer);
  - dropped when it contains another entry's name as whole words ("S3TC DXT5" on BC3 while DXT5 is its own entry);
  - dropped when it is shorter than 3 characters normalized, or a single common English word (/usr/share/dict/words).
What survives is applied directly to an `(auto)` line in a draft category (owner decision, 2026-11-29). In an approved
category (owner, 2026-12-14: "your recommendations for all") an `(auto)` line's survivors go on, as short-forms.py's
do: the game's matcher (dropped when it already accepts the alias or accepts it for another answer; one it only
corrects to another answer goes on, GitHub #14), then a Sonnet guard
with evidence (what the name is on English Wikipedia against the answer's own article: Haiku invents names, RGBE9995),
then the write, then the matcher on the bank as written (each alias resolves to its answer, and no other answer's own
words move to it), or the run fails. So a line inbox-triage promotes gets its aliases from the aliases stage it reruns.
A confirmed line only gets a proposal in the report: scripts never edit confirmed lines.
Sources (GitHub #14, 2026-12-19): in an approved category the (auto) lines asked about also get candidates from
alias-sources.py (their own article's lead bold names, Wikidata aliases, incoming redirects), each carrying where it was
found, which the guard sees; the guard judges identity, never rarity (pipeline.ALIAS_RARE_OK). There the containment
check is left to the matcher and the common-word check drops only a lowercase word. --rejudge also re-asks the earlier
containment and common-word drops and guard refusals listed in the category's last report.
Each call sees only its chunk of entries; collisions with the rest of the category are caught by the checks above.

Reports: design/aliases/<id>.md per category (applied, proposed, dropped with the reason) and
design/aliases/summary.md. Regenerates bank/index.md after writing.
"""
import concurrent.futures
import json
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
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import importlib.util  # noqa: E402

_sn = importlib.util.spec_from_file_location("search_names", HERE / "search-names.py")
SN = importlib.util.module_from_spec(_sn)  # pyright: ignore[reportArgumentType]
_sn.loader.exec_module(SN)  # pyright: ignore[reportOptionalMemberAccess]  (PROMPT rules, check_query, parse, write, OUT)

_as = importlib.util.spec_from_file_location("alias_sources", HERE / "alias-sources.py")
AS = importlib.util.module_from_spec(_as)  # pyright: ignore[reportArgumentType]
_as.loader.exec_module(AS)  # pyright: ignore[reportOptionalMemberAccess]  (candidates from the answer's own article)

OUT = REPO / "design" / "aliases"
WORDS_FILE = pathlib.Path("/usr/share/dict/words")
CHUNK = 150  # entries asked about per call
SEARCH_CHUNK = 120  # answers per call whose search query rides along (--with-search; search-names' own batch)


def words() -> set[str]:
    if not WORDS_FILE.exists():
        raise SystemExit(f"{WORDS_FILE} missing: the common-word filter needs it")
    return {w.strip().lower() for w in WORDS_FILE.read_text().splitlines() if w.strip()}


def entries(path: pathlib.Path) -> tuple[list[dict], set[str]]:
    """Tier entries as {line_no, name, aliases, auto}, and the normalized keys of the Inbox."""
    b = BE.Bank(path)
    out = [{"line": e.at, "name": e.name, "aliases": e.names[1:], "auto": e.auto, "tier": s} for s, e in b.tiered()]
    return out, {misses.norm(n) for e in b.inbox() for n in e.names}


def rekey(aliases: dict, names: set[str]) -> dict:
    """The model's alias keys mapped onto the entry names as listed. A key that differs only in case from exactly one
    name is that name (Haiku re-cases them: "virtual method table" for "Virtual method table", and capitalises the
    bank's lowercase "discrete interval encoding tree", so data-structure failed every retry of the 2026-12-17
    drain). Raises on a key that matches no name, or more than one by case."""
    folded: dict[str, list[str]] = {}
    for n in names:
        folded.setdefault(n.casefold(), []).append(n)
    out: dict = {}
    bad = []
    for k, v in aliases.items():
        m = [k] if k in names else folded.get(k.casefold(), []) if isinstance(k, str) else []
        if len(m) != 1:
            bad.append(k)
            continue
        if m[0] in out:
            raise ValueError(f"alias keys name {m[0]!r} twice (differing in case)")
        out[m[0]] = v
    if bad:
        raise ValueError(f"alias keys not entry names exactly as listed: {bad[:5]}")
    return out


def ask(cid: str, b: dict, chunk: list[dict], queries: list[str] | None = None) -> dict:
    """Aliases for `chunk`; with `queries`, the same call also writes each listed answer's web-search query (the
    search-names prompt's rules and check), so the pipeline walks the answer list once instead of twice."""
    asked = "\n".join(f"- {e['name']}" + (f" (aliases: {', '.join(e['aliases'])})" if e["aliases"] else "") for e in chunk)
    prompt = f"""You are the alias reviewer for nullion, a computing-trivia game. Category prompt: "{b['prompt']}"; accepts: {b['accepts'] or 'any named kind of it'}.
A player types an answer; it scores when it matches an entry's name or one of its aliases. Matching already ignores
case, spaces, hyphens and punctuation, accepts plurals and forgives small typos, so NEVER propose those variants.

For each entry below, list other names that working programmers really use for exactly the
same thing and would type: initialisms and acronyms in real use, the expansion of an acronym (or the acronym of an
expansion), symbol spellings (alpha-beta pruning -> αβ pruning), former names, vendor or product names for it. Only
names you are confident are in real use; most entries need none. Never a broader or narrower thing, a related thing,
a version or variant, or an alias the entry already has.{pipeline.scope_block(cid)}
ENTRIES:
{asked}

Reply with ONLY a JSON object: {{"aliases": {{"<entry name exactly as listed>": ["<alias>", ...]}}}}. Omit entries with no aliases."""
    if queries:
        rules = SN.PROMPT.split("For EACH answer below write the search-optimal query:", 1)[1].split("Answers (JSON list):", 1)[0]
        prompt = prompt.rsplit("\n\nReply with ONLY", 1)[0] + f"""

SECOND TASK, search queries: after a round each answer is shown as a link that runs a web search for its query, so
the player can read about it. For EACH answer in QUERY ANSWERS write the search-optimal query:{rules}
QUERY ANSWERS (JSON list):
{json.dumps(queries, ensure_ascii=False)}

Reply with ONLY a JSON object: {{"aliases": {{"<entry name exactly as listed>": ["<alias>", ...]}}, "queries": {{"<query answer exactly as given>": "<query>", ...}}}}.
In "aliases" omit entries with no aliases; "queries" has every QUERY ANSWER."""
    names = {e["name"] for e in chunk}

    def check(d):
        if not (isinstance(d, dict) and isinstance(d.get("aliases"), dict)):
            raise ValueError('expected {"aliases": {...}}')
        d["aliases"] = rekey(d["aliases"], names)
        for k, v in d["aliases"].items():
            if not (isinstance(v, list) and all(isinstance(x, str) and x.strip() for x in v)):
                raise ValueError(f"{k!r}: aliases must be a list of non-empty strings")
        if queries:
            q = d.get("queries")
            if not isinstance(q, dict):
                raise ValueError('expected "queries": {answer: query}')
            missing, extra = [n for n in queries if n not in q], [k for k in q if k not in queries]
            if missing or extra:
                raise ValueError(f"queries keys must be exactly the QUERY ANSWERS: missing {missing[:8]}, unexpected {extra[:8]}")
            d["queries"] = {n: SN.check_query(n, q[n]) for n in queries}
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


ALIAS_GUARD = """A computing trivia game's prompt is "{prompt}". Each line below proposes an OTHER NAME as an extra
accepted name for one answer: a player who types it would score that answer. Answer "yes" when it is a real name of
exactly that answer (another name, a former name, an official long name or expansion, an initialism, a part number or
codename of that very thing) and, typed for this prompt, means that answer and no other answer or well-known thing.
Evidence per line: what the name is on English Wikipedia; where it was found (the answer's own article's first
paragraph, its Wikidata item, a redirect to its article; absent means a model proposed it from memory); the answer's
own article; whether it is a common English word; other answers in the category that share a word with it.
- yes: "ReDoS" for Regular expression denial of service (Wikipedia: ReDoS redirects to that answer's article).
- yes: "DC333" for MicroVAX 78032 (its article opens "The MicroVAX 78032 (otherwise known as the DC333)").
- no: a broader, narrower or sibling thing; a version or variant; a part of it or a thing that goes with it (its
  tool, file format, library, company, developer); a person or company behind several things; a name a player would
  mean as something else; a name you cannot confirm is real (an invented initialism, a memory proposal with no
  evidence that you do not know).
A redirect alone is weak evidence: Wikipedia also redirects parts, subtopics, variants and related terms to an article
("Layer 2.5" to MPLS, "Central Delannoy number" to Delannoy number), so judge the name itself. Other meanings outside
this prompt (a disambiguation page, another field's use of the letters) are no reason to refuse: judge what a player
means typing it for this prompt ("TST" for a data structure is the ternary search tree).
A line may say which other answer the game's typo correction sends the name to today: say yes only when the name
is this answer's own, not a misspelling or a name of that other answer ("Android Q" is Android 10's codename, though
it corrects to Android).
RARITY_RULE
Rare is not unconfirmed. A line with no "where found" is a model's memory, and one whose name has no Wikipedia
article rests on your knowledge alone: say yes only when you know the name is used for exactly this thing. A plausible
expansion, label or spelling you have not seen used is invented until known: answer no ("e-INR" for the digital rupee,
a spelled-out "Markdown Code Snippet Formatter" for mdsf). A component it is built on and the company that runs it are
other things (S2Container for Seasar2; America Online for the .aol domain).
Reply with ONLY a JSON object mapping each line's id to [verdict, reason]: verdict "yes" or "no", reason under 15 words.
{items}""".replace("RARITY_RULE", pipeline.ALIAS_RARE_OK)


def short_forms():
    """short-forms.py (the matcher, the Sonnet guard, sibling probes), loaded on first use: it loads this file too."""
    spec = importlib.util.spec_from_file_location("short_forms", HERE / "short-forms.py")
    mod = importlib.util.module_from_spec(spec)  # pyright: ignore[reportArgumentType]
    spec.loader.exec_module(mod)  # pyright: ignore[reportOptionalMemberAccess]
    return mod


def guarded(cid: str, prompt: str, path: pathlib.Path, rows: list[dict], dropped: list[str],
            refused: list[str]) -> list[dict]:
    """An approved category's proposals ({name, alias, found}) that the matcher leaves free or only corrects and the guard
    says yes to. Drops go to `dropped`, the guard's no to `refused`, each with its reason. What each alias is on
    Wikipedia comes from the alias-sources cache (fetched here for memory proposals), not the local index."""
    SF = short_forms()
    now = SF.match({cid: [r["alias"] for r in rows]})[cid]
    keys_of = {e.names[0]: {misses.norm(n) for n in e.names} for _, e in BE.Bank(path).tiered()}
    free = []
    for r in rows:
        v = now[r["alias"]]
        if v == "rejected" or v == f"corrected:{r['name']}":
            free.append(r)
        elif v == f"accepted:{r['name']}":
            dropped.append(f"{r['name']} | {r['alias']}: the matcher already accepts it")
        elif v.startswith("corrected:") and extends(r["alias"], keys_of[v.split(":", 1)[1]]):
            # Only a correction, and the alias is the other answer's name with more at one end ("Android Q" to
            # Android): an exact alias beats the correction, so the guard judges it, told where it goes now. A
            # misspelling of the other answer ("Kubernets") stays dropped: verify() cannot see it (review of #14).
            free.append({**r, "corrects_to": v.split(":", 1)[1]})
        else:
            dropped.append(f"{r['name']} | {r['alias']}: the matcher gives it to another answer today ({v})")
    if not free:
        return []
    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "aliases.log"
    cache = AS.ensure(cid, [], [r["alias"] for r in free])
    verdicts = SF.guard(cid, prompt, free, BE.Bank(path), SF.links_of(cid), SF.lowercase_words(), log,
                        template=ALIAS_GUARD, label="other name", wiki_of=lambda a: AS.evidence(a, cache))
    yes = []
    for r in free:
        verdict, why = verdicts[f"{r['name']}\t{r['alias']}"]
        if verdict == "yes":
            yes.append(r)
        else:
            refused.append(f"{r['name']} | {r['alias']}: {why}" + (f" [{origin(r)}]" if r.get("found") else ""))
    return yes


def extends(alias: str, keys: set[str]) -> bool:
    """The alias, normalized, is one of these keys with more at the start or end (androidq from android)."""
    k = misses.norm(alias)
    return any(k != o and (k.startswith(o) or k.endswith(o)) for o in keys if o)


def verify(cid: str, applied: list[tuple[str, str]], before: dict[str, str], sib: dict[str, set[str]]) -> dict:
    """The matcher on the bank as written. Returns {(answer, alias): why} for each applied alias that does not resolve
    to its answer, and for every alias of an answer that now takes another answer's own words (a sibling probe, resolved
    in `before`, that moved to an answer it does not come from). An answer's own words moving to it is no capture."""
    SF = short_forms()
    got = SF.match({cid: sorted({a for _, a in applied} | set(sib))})[cid]
    bad = {(n, a): f"the matcher gives it {got[a]} after the write" for n, a in applied if got[a] != f"accepted:{n}"}
    mine = {n for n, _ in applied}
    for g in sib:
        to = got[g].split(":", 1)[1] if ":" in got[g] else None
        if got[g] != before[g] and to in mine and to not in sib[g]:
            for n, a in applied:
                if n == to:
                    bad[(n, a)] = (f"{to!r} would take {g!r}, a word of {', '.join(sorted(sib[g]))} "
                                   f"(was {before[g]})")
    return bad


def plural_of(a: str, keys: set[str]) -> bool:
    return any(a == k + s for k in keys for s in ("s", "es")) or any(k == a + s for k in keys for s in ("s", "es"))


def origin(r: dict) -> str:
    """Where a proposal came from, for the report: its sources' kinds ("lead, Wikidata"), or memory."""
    kinds = []
    for f in r.get("found") or []:
        k = ("lead" if f.startswith("lead:") else "Wikidata" if f == "Wikidata alias" else "redirect"
             if f.startswith("Wikipedia redirect") else "earlier" if f.startswith("earlier") else f)
        if k not in kinds:
            kinds.append(k)
    return ", ".join(kinds) or "memory"


# Earlier drops the 2026-12-19 rules no longer make (GitHub #14): re-asked once, through the new checks and guard.
REJUDGE = re.compile(r"^- (.+?) \| (.+?): (contains another entry's name|a common English word)")


REJUDGE_FROM = "056b4879"  # the last commit before the 2026-12-19 rules: its reports hold the drops to re-ask


def report_before(cid: str) -> str | None:
    """The category's report as of REJUDGE_FROM (git), so a run without --rejudge in between loses nothing (review
    of #14); None if it had none then."""
    r = subprocess.run(["git", "show", f"{REJUDGE_FROM}:design/aliases/{cid}.md"], cwd=REPO, capture_output=True,
                       text=True)
    if r.returncode != 0:
        if "does not exist" in r.stderr or "exists on disk, but not in" in r.stderr:
            return None
        raise RuntimeError(f"git show {REJUDGE_FROM}:design/aliases/{cid}.md: {r.stderr.strip()}")
    return r.stdout


def earlier_drops(cid: str, text: str | None) -> dict[str, list[str]]:
    """{answer: [alias]} from a report (`report_before`): what the containment and common-word checks dropped, and
    every guard refusal (the guard refused on rarity before ALIAS_RARE_OK)."""
    if text is None:
        return {}
    out: dict[str, list[str]] = {}
    sec = ""
    for line in text.splitlines():
        if line.startswith("## "):
            sec = line
            continue
        m = REJUDGE.match(line)
        if not m and sec.startswith("## Refused by the Sonnet guard"):
            m = re.match(r"^- (.+?) \| (.+?): ", line)
        if m:
            out.setdefault(m.group(1), []).append(m.group(2))
    return out


def drop_reason(a: str, name: str, own: dict[str, set[str]], owner_of: dict[str, str], inbox_keys: set[str],
                proposed_by: dict[str, set[str]], dictionary: set[str], approved: bool) -> str | None:
    """Why a proposed alias is dropped before the matcher and guard, or None to keep it."""
    k = misses.norm(a)
    if len(k) < 3:
        return "shorter than 3 characters"
    if k in own[name] or plural_of(k, own[name]):
        return "matching already reaches it"
    if k in owner_of:
        return f"already a key of {owner_of[k]!r}"
    if k in inbox_keys:
        return "already in the Inbox"
    if len(proposed_by[k]) > 1:
        return f"proposed for several entries ({', '.join(sorted(proposed_by[k]))}): ambiguous"
    word = re.fullmatch(r"[a-z]+", a) if approved else " " not in a and re.fullmatch(r"[A-Za-z]+", a)
    if word and a.lower() in dictionary:
        # Approved categories drop only a word written lowercase: TST, IDA and Neptune go on to the guard (GitHub #14,
        # 157 all-caps acronyms had been dropped). Drafts have no guard, so any spelling of one stays out there.
        return "a common English word"
    # Containment ("Basic Combined Programming Language" holds BASIC) dropped 909, about 17 in 20 of them wrongly (#14): an exact
    # alias matches first, and approved categories check the real risk with the matcher before and after the write.
    if not approved and (other := embedded(a, name, owner_of)):
        return f"contains another entry's name ({other!r}): a guess would land on the wrong entry"
    return None


REPORT_BEFORE = report_before  # tests point it at a fixture


def run(cid: str, dry: bool, dictionary: set[str], bare: bool = False, with_search: bool = False,
        rejudge: bool = False, only: set[str] | None = None) -> dict:
    """One category. `only` asks about just these answers (an evaluation sample); every check still sees them all."""
    path = misses.bank_file(cid)
    b = pipeline.parse_bank(path)
    approved = b["status"] == "approved"
    es, inbox_keys = entries(path)
    if not es:
        return {"cid": cid, "skipped": "no tiered answers"}
    proposals: dict[str, list[str]] = {}
    asked = [e for e in es if not e["aliases"]] if bare else es
    if only is not None:
        if missing := only - {e["name"] for e in es}:
            raise ValueError(f"{cid}: not tiered answers: {sorted(missing)[:5]}")
        asked = [e for e in asked if e["name"] in only]
    sfile = SN.OUT / f"{cid}.json"
    scat = SN.parse(path)
    have_q = json.loads(sfile.read_text()) if sfile.exists() else {}
    need_q = [n for n in scat["names"] if n not in have_q] if with_search and not dry else []
    got_q: dict[str, str] = {k: v for k, v in have_q.items() if k in scat["names"]}
    n_calls = max(-(-len(asked) // CHUNK), -(-len(need_q) // SEARCH_CHUNK))
    for i in range(n_calls):
        qs = need_q[i * SEARCH_CHUNK:(i + 1) * SEARCH_CHUNK]
        got = ask(cid, b, asked[i * CHUNK:(i + 1) * CHUNK], qs)
        if qs:
            got_q.update(got["queries"])
            SN.write(sfile, path, got_q)  # progress survives a later chunk failing
        for k, v in got["aliases"].items():
            proposals.setdefault(k, []).extend(v)
    # Sources (GitHub #14): an approved category's (auto) lines also take the other names their own article and
    # Wikidata item give, each carrying where it was found; the guard sees that. Drafts have no guard: memory only.
    found: dict[tuple[str, str], list[str]] = {}  # (answer, normalized alias) -> where it was found
    n_source = 0
    no_source: dict[str, int] = {}  # why answers had no own article, counted, for the report
    if approved:
        auto = [e for e in asked if e["auto"]]
        src, skipped = AS.candidates(cid, auto, AS.ensure(cid, [e["name"] for e in auto]))
        for why in skipped.values():
            k = re.sub(r" \(.*|'.*", "", why).strip()
            no_source[k] = no_source.get(k, 0) + 1
        for name, als in src.items():
            for a, ev in als.items():
                proposals.setdefault(name, []).append(a)
                found[(name, misses.norm(a))] = ev
                n_source += 1
        if rejudge:
            names = {e["name"] for e in auto}
            for name, als in earlier_drops(cid, REPORT_BEFORE(cid)).items():
                if name in names:
                    for a in als:
                        proposals.setdefault(name, []).append(a)
                        found.setdefault((name, misses.norm(a)), ["earlier proposal (dropped or refused before 2026-12-19)"])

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
            if k in seen:
                continue
            seen.add(k)
            # In an approved category every proposal, a confirmed line's too, goes on to the matcher and guard.
            why = drop_reason(a, name, own, owner_of, inbox_keys, proposed_by, dictionary, approved)
            if why:
                dropped.append(f"{name} | {a}: {why}")
            else:
                keep.setdefault(name, []).append(a)

    bank = BE.Bank(path)
    applied, report_only, refused = [], [], []
    yes: set[tuple[str, str]] = set()
    if approved:
        rows = [{"name": e["name"], "alias": a, "found": found.get((e["name"], misses.norm(a)))}
                for e in es for a in keep.get(e["name"], [])]  # confirmed lines too: their survivors are proposals
        yes = {(r["name"], r["alias"]) for r in guarded(cid, b["prompt"], path, rows, dropped, refused)} if rows else set()
    def origin_of(n: str, a: str) -> str:
        return origin({"found": found.get((n, misses.norm(a)))})

    pairs: list[tuple[str, str]] = []
    for e in es:
        new = keep.get(e["name"])
        if not new:
            continue
        if e["auto"]:
            new = [a for a in new if (e["name"], a) in yes] if approved else new
            got = bank.add_aliases(e["name"], new) if new else []
            if got:
                applied.append(f"{e['name']}: + {', '.join(f'{a} [{origin_of(e['name'], a)}]' for a in got)}")
                pairs += [(e["name"], a) for a in got]
        else:
            new = [a for a in new if (e["name"], a) in yes] if approved else new
            if new:
                report_only.append(f"{e['name']}: + {', '.join(f'{a} [{origin_of(e['name'], a)}]' for a in new)} (confirmed line)")
    if applied and not dry:
        if approved:  # the other answers' own words, resolved before the write, for verify() to compare
            SF = short_forms()
            # One call per pair: sibling_probes takes {answer: alias}, and an answer here may get several aliases.
            sib: dict[str, set[str]] = {}
            pre = BE.Bank(path)
            for n, a in pairs:
                for g, src in SF.sibling_probes(pre, {n: a}).items():
                    sib.setdefault(g, set()).update(src)
            before = SF.match({cid: sorted(sib)})[cid] if sib else {}
        BE.write(path, bank.text, bank.render(), index=False)
        if approved:
            # A capture is a proposal that turned out wrong, not a broken invariant: drop it (bankedit, (auto) lines
            # only), say so in the report, and check again; a second failure fails the run.
            bad = verify(cid, pairs, before, sib)
            if bad:
                fix = BE.Bank(path)
                for n in {n for n, _ in bad}:
                    fix.drop_aliases(n, {a for n2, a in bad if n2 == n})
                BE.write(path, fix.text, fix.render(), index=False)
                dropped += [f"{n} | {a}: {why} (written, then dropped)" for (n, a), why in sorted(bad.items())]
                pairs = [x for x in pairs if x not in bad]
                still = verify(cid, pairs, before, sib)
                if still:
                    raise ValueError(f"{cid}: aliases still fail the matcher after dropping the first failures "
                                     f"(they are written: drop them with bankedit.drop_aliases): {still}")
                applied = [f"{n}: + {', '.join(f'{a} [{origin_of(n, a)}]' for n2, a in pairs if n2 == n)}"
                           for n in dict.fromkeys(n for n, _ in pairs)]

    md = [f"# Alias pass: {cid} ({b['prompt']})", "",
          f"Status {b['status']}. Generated by scripts/bank/alias-pass.py (Haiku, then mechanical checks"
          + ("; in an approved category, the matcher and a Sonnet guard" if approved else "") + ").", ""]
    md += ["## Applied to (auto) lines" + (" (dry run: not written)" if dry else ""), "", *([f"- {x}" for x in applied] or ["- none"]), ""]
    if approved:
        md += ["## Sources", "", f"- {n_source} candidates from answers' own articles and Wikidata items",
               *[f"- no own article, {why}: {n}" for why, n in sorted(no_source.items(), key=lambda x: -x[1])], ""]
    if approved:
        md += ["## Refused by the Sonnet guard", "", *([f"- {x}" for x in refused] or ["- none"]), ""]
    md += ["## Proposed (confirmed lines: add by hand if right)", "",
           *([f"- {x}" for x in report_only] or ["- none"]), ""]
    md += ["## Dropped by the checks", "", *([f"- {x}" for x in dropped] or ["- none"]), ""]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{cid}.md").write_text("\n".join(md))
    return {"cid": cid, "applied": len(applied), "proposed": len(report_only), "refused": len(refused),
            "dropped": len(dropped), "source_candidates": n_source}


def main() -> int:
    argv = sys.argv[1:]
    dry = "--dry-run" in argv
    bare = "--bare-only" in argv
    with_search = "--with-search" in argv
    whole = "--all" in argv or "--drafts" in argv or "--approved" in argv
    jobs = int(argv[argv.index("--jobs") + 1]) if "--jobs" in argv else 6
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--jobs")]
    files = list(BE.bank_files().values())
    if whole:
        if ids:
            raise SystemExit(__doc__)
        want = "draft" if "--drafts" in argv else "approved" if "--approved" in argv else None
        ids = [p.stem for p in files if want is None or pipeline.parse_bank(p)["status"] == want]
    if not ids:
        raise SystemExit(__doc__)
    dictionary = words()
    results, failed = [], []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(run, c, dry, dictionary, bare, with_search, "--rejudge" in argv): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            c = futs[f]
            try:
                r = f.result()
                results.append(r)
                print(f"{c}: {r}", flush=True)
            except (llm.LLMError, OSError, ValueError, SystemExit, pipeline.PipelineError, BE.BankEditError) as e:
                failed.append(f"{c}: {e}")
                print(f"{c}: FAILED: {e}", file=sys.stderr, flush=True)
    rows = sorted((r for r in results if "skipped" not in r), key=lambda r: r["cid"])
    md = ["# Alias pass summary", "", "| category | applied | proposed | guard refused | dropped |", "|---|---|---|---|---|"]
    md += [f"| [{r['cid']}]({r['cid']}.md) | {r['applied']} | {r['proposed']} | {r['refused']} | {r['dropped']} |" for r in rows]
    if failed:
        md += ["", "Failed:", *[f"- {x}" for x in failed]]
    if whole:
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT / "summary.md").write_text("\n".join(md) + "\n")
    if not dry and any(r.get("applied") for r in rows):
        BE.reindex()  # bankedit: its output is the error, not swallowed
    print(f"{len(rows)} categories: {sum(r['applied'] for r in rows)} entries got aliases, "
          f"{sum(r['proposed'] for r in rows)} proposals, {sum(r['refused'] for r in rows)} refused by the guard"
          + (f"; FAILED {len(failed)}: {failed}" if failed else ""))
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

#!/usr/bin/env python3
"""Same answer or not? Jev (TypeSafe decision model) scores name pairs, so merging needs no string-similarity guesswork.

  python3 -I scripts/bank/samename.py --audit [<id>...]     (no ids: every approved category; a report, no edits)

Each pair is one Jev Score question on three levels in the category prompt's context: 0 different things, 1 related
but distinct (siblings, versions, variants), 2 the same thing (another name, spelling, abbreviation, code). The
probability-weighted score runs 0-2. Measured on 450 labelled pairs from the approved banks (2026-11-29,
design/merge/jev-calibration.md): at >= 1.0 Jev catches 89-100% of real merges and flags about a third of look-alikes
(MOVSB / MOVSW). So:
  - score >= MAYBE: Haiku vets the pair (a short batched call) and its verdict decides; SAME only marks the band
    where Jev is usually right (still 1 in 8 wrong on the 2026-11-29 audit, so nothing merges unvetted);
  - below MAYBE: separate answers.
Jev costs $0.042 per million input tokens and nothing for output (about 60 tokens a pair): scoring every pair of a
category is cheap, which is what catches synonyms that share no letters (301 / Moved Permanently, Starlark / Skylark).
Scores are cached per category in scripts/bank/runs/<id>/samename-jev.json.

--audit scores (a) each alias with no lexical tie to its line's name (a low score is a suspect alias: "local file
inclusion" on Remote file inclusion) and (b) look-alike pairs of lines (candidate_pairs) (a high score is a missed duplicate:
copying collector / Copying garbage collection). It writes design/merge/audit-<id>.md and design/merge/audit.md and
changes nothing: the owner (or a reviewed fix) acts on it.
"""
import itertools
import fcntl
import contextlib
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request
from typing import Callable

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

JEV_URL = "https://api.typesafe.ai/v1/systemone"
JEV_BATCH = 25
JEV_WORKERS = 8
SAME = 1.9  # 1.75-1.9 still merges siblings (MULTOS / MultiTOS, Minix / MINI-UNIX): the audit of 2026-11-29
MAYBE = 1.0
SUSPECT_ALIAS = 0.5  # audit: an alias scoring below this against its own line's name
LEVELS = ["Different things that are not related",
          "Related but distinct things (siblings, versions, variants, a part of the other)",
          "The same thing: another name, spelling, abbreviation, code or nickname for it"]
TIERS = ["Off-by-one", "Works on my machine", "Null pointer exception", "Memory leak", "Race condition", "Heisenbug", "Bit Flip"]
AUTO = re.compile(r"\s+\(auto\)$")
OUT = REPO / "design" / "merge"


def label(names: list[str]) -> str:
    al = names[1:4]
    return f"'{names[0]}'" + (f" (also called {', '.join(al)})" if al else "")


def pair_key(a: str, b: str) -> str:
    return "\t".join(sorted((a, b)))


JEV_SLOTS = 16  # Jev requests in flight across ALL processes: 25 parallel builds x JEV_WORKERS would be ~200


@contextlib.contextmanager
def jev_slot():
    """One of JEV_SLOTS machine-wide slots (lock files under runs/.jev-slots; flock, so a dead process frees its slot)."""
    d = HERE / "runs" / ".jev-slots"
    d.mkdir(parents=True, exist_ok=True)
    while True:
        for k in range(JEV_SLOTS):
            f = open(d / f"{k}.lock", "w")
            try:
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                f.close()
                continue
            try:
                yield
            finally:
                fcntl.flock(f, fcntl.LOCK_UN)
                f.close()
            return
        time.sleep(0.2)


def _post(body: dict) -> dict:
    key = os.environ.get("TYPESAFE_API_KEY")
    if not key:
        raise SystemExit("TYPESAFE_API_KEY is not set")
    req = urllib.request.Request(JEV_URL, data=json.dumps(body).encode(), method="POST",
                                 headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
    for attempt in range(7):  # 3 s doubling: up to ~3 min of backoff before it fails the stage, loudly
        try:
            with jev_slot(), urllib.request.urlopen(req, timeout=180) as r:
                return json.loads(r.read())
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and attempt < 6:
                time.sleep(3 * 2 ** attempt)
                continue
            raise RuntimeError(f"Jev HTTP {e.code}: {e.read()[:300]!r}") from e
    raise AssertionError("unreachable")


def score_pairs(prompt: str, pairs: list[tuple[list[str], list[str]]], cache_path: pathlib.Path) -> dict[str, float]:
    """Jev's 0-2 score for each pair of name groups (a group: [name, *aliases]), keyed by pair_key of the two names.
    Cached; only uncached pairs are sent."""
    import concurrent.futures
    cache = json.loads(cache_path.read_text()) if cache_path.exists() else {}
    todo, seen = [], set()
    for a, b in pairs:
        k = pair_key(a[0], b[0])
        if k not in cache and k not in seen and a[0] != b[0]:
            seen.add(k)
            todo.append((k, a, b))

    def one(chunk):
        body = {"model": "jev-latest",
                "state": {"context": "A computing-trivia game: players type answers to a prompt. Decide whether two answer "
                                     "strings name the same answer, so that one could be an alias of the other."},
                "questions": {str(j): {"type": "score", "criteria": LEVELS,
                                       "instructions": f"Prompt: \"{prompt}\". Are {label(a)} and {label(b)} the same answer?"}
                              for j, (_, a, b) in enumerate(chunk)}}
        ans = _post(body)["answers"]
        if set(ans) != {str(j) for j in range(len(chunk))}:
            raise RuntimeError(f"Jev answered {sorted(ans)[:5]}... for {len(chunk)} questions")
        return {k: float(ans[str(j)]["score"]) for j, (k, _, _) in enumerate(chunk)}

    chunks = [todo[i:i + JEV_BATCH] for i in range(0, len(todo), JEV_BATCH)]
    with concurrent.futures.ThreadPoolExecutor(JEV_WORKERS) as ex:
        for n, got in enumerate(ex.map(one, chunks)):
            cache.update(got)
            if n % 40 == 39:  # keep progress on a long run
                cache_path.parent.mkdir(parents=True, exist_ok=True)
                cache_path.write_text(json.dumps(cache, indent=0, ensure_ascii=False))
    if todo:
        cache_path.parent.mkdir(parents=True, exist_ok=True)
        cache_path.write_text(json.dumps(cache, indent=0, ensure_ascii=False))
    return {pair_key(a[0], b[0]): cache[pair_key(a[0], b[0])] for a, b in pairs if a[0] != b[0]}


STOP = {"the", "a", "an", "of", "and", "for", "to", "in", "on", "with"}
GENERIC = STOP | {"algorithm", "protocol", "format", "function", "attack", "outage", "scheme", "model", "language",
                  "file", "system", "tool"}
DIGITS = re.compile(r"\d+")


def _flat(n: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", n.lower())


def _words(n: str) -> set[str]:
    return {w for w in re.findall(r"[a-z0-9]+", n.lower()) if w not in GENERIC and not re.fullmatch(r"(19|20)\d\d", w)}


def _initials(n: str) -> str:
    return "".join(w[0] for w in re.findall(r"[a-z0-9]+", n.lower()) if w not in STOP)


def lexical_tie(a: str, b: str) -> bool:
    """Do two names look related (one inside the other, shared words, initials, a near spelling)? Untied names are
    never asked about: synonyms that share nothing (Skylark / Starlark) are the filter's aliases to propose."""
    import difflib
    fa, fb = _flat(a), _flat(b)
    if not fa or not fb:
        return False
    if fa == _initials(b) or fb == _initials(a):
        return len(min(fa, fb, key=len)) >= 2
    if min(len(fa), len(fb)) >= 3 and (fa in fb or fb in fa):
        return True
    wa, wb = _words(a), _words(b)
    if wa and wb and (wa <= wb or wb <= wa or len(wa & wb) / len(wa | wb) >= 0.5):
        return True
    return difflib.SequenceMatcher(None, fa, fb).ratio() >= 0.75


def known_different(a: str, b: str) -> bool:
    """Settled by script: names that differ only in a number are versions or siblings (Windows 10 / Windows 11,
    DOS 3.1 / DOS 3.2), never one answer."""
    return a.lower() != b.lower() and DIGITS.sub("#", a.lower()) == DIGITS.sub("#", b.lower())


def candidate_pairs(groups: list[list[str]]) -> list[tuple[list[str], list[str]]]:
    """Pairs of name groups (lines) worth asking Jev about: blocked on a shared word, a shared 4-character prefix or
    one name being another's initials, then kept only when some name of each is lexically tied to some name of the
    other and the pair is not known_different. Everything else is settled as different without a call."""
    n = len(groups)
    def blocks(g: list[str]) -> set[str]:
        out = set()
        for x in g:
            f = _flat(x)
            out |= _words(x) | ({"p:" + f[:4]} if len(f) >= 4 else set()) | {"i:" + f}
            if len(_initials(x)) >= 2:
                out.add("i:" + _initials(x))
        return out
    bl = [blocks(g) for g in groups]
    index: dict[str, list[int]] = {}
    for i, b in enumerate(bl):
        for k in b:
            index.setdefault(k, []).append(i)
    near: set[tuple[int, int]] = set()
    for members in index.values():
        if len(members) > 400:  # a word in hundreds of names ("linux", "windows") blocks nothing useful
            continue
        near |= {(i, j) for i, j in itertools.combinations(members, 2)}
    out = []
    for i, j in sorted(near):
        a, b = groups[i], groups[j]
        if known_different(a[0], b[0]):
            continue
        if any(lexical_tie(x, y) for x in a[:4] for y in b[:4]):
            out.append((a, b))
    return out


def tier_lines(text: str) -> list[dict]:
    """Every tier line: {tier, names, auto, line} (the Inbox is not answers)."""
    out, sec = [], None
    for l in text.split("\n"):
        if l.startswith("## "):
            sec = l[3:].strip()
        elif l.startswith("- ") and sec in TIERS:
            out.append({"tier": sec, "names": [n.strip() for n in AUTO.sub("", l[2:]).split(" | ") if n.strip()],
                        "auto": bool(AUTO.search(l)), "line": l})
    return out


def vet_prompt(prompt: str, pairs: list[tuple[list[str], list[str]]]) -> str:
    rows = "\n".join(f"{i}. {label(a)} / {label(b)}" for i, (a, b) in enumerate(pairs))
    return f"""A computing-trivia game asks: "{prompt}". For each numbered pair, is it ONE answer under two names (an
alias, spelling, abbreviation, code or nickname), or two different answers (siblings, versions, variants, related
things)? A different version or variant is a different answer.
{rows}
Reply with ONLY JSON: {{"<number>": "same" | "different", ...}} covering every number."""


def check_vet(d, n: int) -> dict[int, bool]:
    if not isinstance(d, dict) or {str(i) for i in range(n)} != set(d) or not all(v in ("same", "different") for v in d.values()):
        raise ValueError(f"need {{\"0\": \"same\"|\"different\", ... \"{n - 1}\": ...}}")
    return {int(k): v == "same" for k, v in d.items()}


def decide(prompt: str, pairs: list[tuple[list[str], list[str]]], cache_path: pathlib.Path,
           vet: Callable[[str, int], dict[int, bool]]) -> list[dict]:
    """Score pairs with Jev, then vet every pair at MAYBE or above with `vet(prompt_text, n)`; returns every pair's
    decision. Jev alone is not trusted to merge: on the 2026-11-29 audit about 1 in 8 pairs at >= SAME were siblings
    (loop predication / If-conversion, PorteuX / Porteus), so the score only chooses what the vet sees."""
    scores = score_pairs(prompt, pairs, cache_path)
    rows = [{"a": a, "b": b, "score": scores[pair_key(a[0], b[0])]} for a, b in pairs if a[0] != b[0]]
    ask = sorted((r for r in rows if r["score"] >= MAYBE), key=lambda r: -r["score"])
    for i in range(0, len(ask), 60):
        chunk = ask[i:i + 60]
        verdict = vet(vet_prompt(prompt, [(r["a"], r["b"]) for r in chunk]), len(chunk))
        for j, r in enumerate(chunk):
            r["vetted"] = "same" if verdict[j] else "different"
    for r in rows:
        r["same"] = r.get("vetted") == "same"
    return rows


# ---------------------------------------------------------------- merge stage

def dedupe_candidates(cid: str, cands: list[dict], vet: Callable[[str, int], dict[int, bool]]) -> dict:
    """The merge stage's same-answer step, after merge-mined (which already folded exact loose-key matches).

    Only pairs with at least one new candidate are asked (never old against old: that is --audit's job), and only
    candidate_pairs' look-alikes. A new candidate judged the same as a tier line becomes aliases on that line (as
    merge-mined does for exact matches) and leaves the candidate list; two new candidates judged the same become one
    (the shallower judge wins). Edits the bank file's alias lists; returns {cands, folded, joined, decisions}."""
    path = misses.bank_file(cid)
    text = path.read_text()
    prompt = text.split("\n", 1)[0].lstrip("# ").strip()
    ls = tier_lines(text)
    old = [l["names"] for l in ls]
    new = [[c["name"], *c.get("aliases", [])] for c in cands]
    groups = old + new
    is_new = {id(g) for g in new}
    pairs = [(a, b) for a, b in candidate_pairs(groups) if id(a) in is_new or id(b) in is_new]
    rows = decide(prompt, pairs, REPO / "scripts" / "bank" / "runs" / cid / "samename-jev.json", vet) if pairs else []
    ladder = ["off-by-one", "npe", "leak", "race", "heisenbug"]
    by_name = {c["name"]: c for c in cands}
    line_of = {l["names"][0]: l for l in ls}
    folded: dict[str, list[str]] = {}
    into_line: set[str] = set()  # candidates folded into a tier line (a candidate joins at most one line)
    parent = {c["name"]: c["name"] for c in cands}

    def find(k):
        while parent[k] != k:
            parent[k] = parent[parent[k]]
            k = parent[k]
        return k

    paired: set[str] = set()  # no chains: a candidate joins at most one partner (KRL would pull in two languages)
    for r in sorted(rows, key=lambda r: -r["score"]):
        if not r["same"]:
            continue
        a, b = r["a"][0], r["b"][0]
        if a in by_name and b in by_name:
            if a in paired or b in paired or a in into_line or b in into_line:
                continue
            paired |= {a, b}
            parent[find(a)] = find(b)
        else:
            line, cand = (a, b) if a in line_of else (b, a)
            if cand in by_name and line in line_of and cand not in into_line and cand not in paired:
                into_line.add(cand)
                folded.setdefault(line, []).extend([by_name[cand]["name"], *by_name[cand].get("aliases", [])])
    gone_into_lines = into_line
    out, joined = [], []
    clusters: dict[str, list[dict]] = {}
    for c in cands:
        if c["name"] not in gone_into_lines:
            clusters.setdefault(find(c["name"]), []).append(c)
    for members in clusters.values():
        head = min(members, key=lambda c: ladder.index(c["judge"]))
        for c in members:
            if c is not head:
                head["aliases"] = list(dict.fromkeys([*head.get("aliases", []), c["name"], *c.get("aliases", [])]))
                joined.append(f"{head['name']} ← {c['name']}")
        out.append(head)
    if folded:  # through bankedit (it takes the bank lock): aliases, the owner's picks included
        bank = BE.Bank(path, text)
        for line, names in folded.items():
            _, e = bank.find(line, "tiers")
            have = {misses.norm(n) for n in e.names}
            bank.add_aliases(line, [n for n in dict.fromkeys(names) if misses.norm(n) not in have])
        if bank.render() != text:
            BE.write(path, text, bank.render(), index=False)
    return {"cands": out, "folded": {k: v for k, v in folded.items()}, "joined": joined,
            "decisions": [{"a": r["a"][0], "b": r["b"][0], "score": round(r["score"], 2), "vetted": r.get("vetted"),
                           "same": r["same"]} for r in rows]}


# ---------------------------------------------------------------- audit

def audit(cid: str) -> dict:
    path = misses.bank_file(cid)
    text = path.read_text()
    prompt = text.split("\n", 1)[0].lstrip("# ").strip()
    ls = tier_lines(text)
    # An alias lexically tied to its line's name (copying GC on copying collector) is settled; the rest are asked.
    within = [([l["names"][0]], [n]) for l in ls for n in l["names"][1:]
              if misses.norm(n) != misses.norm(l["names"][0]) and not lexical_tie(l["names"][0], n)]
    across = candidate_pairs([l["names"] for l in ls])
    cache = REPO / "scripts" / "bank" / "runs" / cid / "samename-jev.json"
    s = score_pairs(prompt, within + across, cache)
    line_of = {l["names"][0]: l for l in ls}
    suspects = sorted(((s[pair_key(a[0], b[0])], a[0], b[0]) for a, b in within if s[pair_key(a[0], b[0])] < SUSPECT_ALIAS))
    dups = sorted(((s[pair_key(a[0], b[0])], a[0], b[0]) for a, b in across if s[pair_key(a[0], b[0])] >= MAYBE), reverse=True)
    return {"cid": cid, "prompt": prompt, "pairs": len(within) + len(across),
            "suspects": [{"score": round(x, 2), "line": a, "alias": b, "auto": line_of[a]["auto"]} for x, a, b in suspects],
            "dups": [{"score": round(x, 2), "a": a, "b": b, "auto": line_of[a]["auto"] and line_of[b]["auto"],
                      "tiers": [line_of[a]["tier"], line_of[b]["tier"]]} for x, a, b in dups]}


def write_audit(recs: list[dict], summary_too: bool) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    summary = ["# Same-answer audit (Jev)", "",
               f"Suspect alias: Jev scores it below {SUSPECT_ALIAS} against its line's name. Possible duplicate: two "
               f"lines scoring {MAYBE}+; every pair at 1.0+ needs a vet (--vet) before --apply. Report only until then.", "",
               "| category | pairs scored | suspect aliases | possible duplicates (>= SAME) |", "|---|---|---|---|"]
    for r in recs:
        hi = sum(d["score"] >= SAME for d in r["dups"])
        summary.append(f"| [{r['cid']}](audit-{r['cid']}.md) | {r['pairs']} | {len(r['suspects'])} | {len(r['dups'])} ({hi}) |")
        md = [f"# Same-answer audit: {r['cid']}", "", f"\"{r['prompt']}\": {r['pairs']} pairs scored.", "",
              "## Suspect aliases (score, line, alias; * = confirmed line)", ""]
        md += [f"- {x['score']:.2f} {x['line']} / {x['alias']}{'' if x['auto'] else ' *'}" for x in r["suspects"]] or ["- none"]
        md += ["", "## Possible duplicates (score, a / b, tiers; * = a confirmed line)", ""]
        md += [f"- {d['score']:.2f} {d['a']} / {d['b']} ({' / '.join(d['tiers'])}){'' if d['auto'] else ' *'}" for d in r["dups"]] or ["- none"]
        (OUT / f"audit-{r['cid']}.md").write_text("\n".join(md) + "\n")
        (OUT / f"audit-{r['cid']}.json").write_text(json.dumps(r, indent=1, ensure_ascii=False) + "\n")
    if summary_too:
        (OUT / "audit.md").write_text("\n".join(summary) + "\n")


def alias_vet_prompt(prompt: str, rows: list[tuple[list[str], str]]) -> str:
    body = "\n".join(f"{j}. answer {label(g)}: is '{a}' really another name for it?" for j, (g, a) in enumerate(rows))
    return (f'A computing-trivia game asks: "{prompt}". Each numbered row is an answer with one of its listed aliases. '
            f'Is the alias a real other name, spelling, abbreviation or codename for that same answer ("keep"), or is it '
            f'wrong: a different thing, a person, a company, a generic word, a file type, junk ("drop")?\n{body}\n'
            'Reply with ONLY JSON: {"<number>": "keep" | "drop", ...} covering every number.')


def check_alias_vet(d, n: int) -> dict[int, bool]:
    if not isinstance(d, dict) or set(d) != {str(j) for j in range(n)} or not all(x in ("keep", "drop") for x in d.values()):
        raise ValueError("need {number: keep|drop} for every row")
    return {int(k): v == "keep" for k, v in d.items()}


def vet_audit(rec: dict) -> None:
    """Haiku vets every possible duplicate (score >= MAYBE) and every suspect alias."""
    import llm  # noqa: PLC0415  # pyright: ignore[reportMissingImports]
    groups = {l["names"][0]: l["names"] for l in tier_lines(misses.bank_file(rec["cid"]).read_text())}
    log = REPO / "scripts" / "bank" / "runs" / rec["cid"] / "logs" / "samename.log"
    mid = [d for d in rec["dups"] if "vetted" not in d]
    for i in range(0, len(mid), 60):
        ch = mid[i:i + 60]
        v = llm.call("haiku", vet_prompt(rec["prompt"], [(groups[d["a"]], groups[d["b"]]) for d in ch]),
                     lambda d, n=len(ch): check_vet(d, n), log=log)
        for j, d in enumerate(ch):
            d["vetted"] = "same" if v[j] else "different"
    sus = [x for x in rec["suspects"] if "vetted" not in x]
    for i in range(0, len(sus), 60):
        ch = sus[i:i + 60]
        v = llm.call("haiku", alias_vet_prompt(rec["prompt"], [(groups[x["line"]], x["alias"]) for x in ch]),
                     lambda d, n=len(ch): check_alias_vet(d, n), log=log)
        for j, x in enumerate(ch):
            x["vetted"] = "keep" if v[j] else "drop"


def apply_audit(rec: dict) -> dict:
    """Apply a vetted audit to (auto) lines only (scripts never move or delete a confirmed line): merge duplicate
    lines (vetted same) into the shallowest-tier line of each group, and drop aliases vetted wrong.
    Bit Flip and Works on my machine lines are the owner's and never merged. Keys of merged-away answers leave
    bank/search and bank/links. Returns what was done and what needs the owner (confirmed lines)."""
    path = misses.bank_file(rec["cid"])
    lines = path.read_text().split("\n")
    info, sec = {}, None
    for i, l in enumerate(lines):
        if l and l.startswith("## "):
            sec = l[3:].strip()
        elif l and l.startswith("- ") and sec in TIERS:
            names = [n.strip() for n in AUTO.sub("", l[2:]).split(" | ") if n.strip()]
            info[names[0]] = {"i": i, "tier": sec, "names": names, "auto": bool(AUTO.search(l))}
    owner: list[str] = []
    parent = {k: k for k in info}

    def find(k):
        while parent[k] != k:
            parent[k] = parent[parent[k]]
            k = parent[k]
        return k

    for d in rec["dups"]:
        if d.get("vetted") != "same" or d["a"] not in info or d["b"] not in info:
            continue
        a, b = info[d["a"]], info[d["b"]]
        if not (a["auto"] and b["auto"]) or {a["tier"], b["tier"]} & {"Bit Flip", "Works on my machine"}:
            owner.append(f"merge? {d['a']} / {d['b']} ({d['score']:.2f}{', vetted same' if d.get('vetted') else ''})")
            continue
        parent[find(d["a"])] = find(d["b"])
    drops: dict[str, set[str]] = {}
    for x in rec["suspects"]:
        if x.get("vetted") != "drop" or x["line"] not in info:
            continue
        if info[x["line"]]["auto"]:
            drops.setdefault(x["line"], set()).add(x["alias"])
        else:
            owner.append(f"drop alias? {x['line']} / {x['alias']} ({x['score']:.2f})")
    clusters: dict[str, list[str]] = {}
    for k in info:
        clusters.setdefault(find(k), []).append(k)
    bank = BE.Bank(path)
    gone, merged = set(), []
    for members in clusters.values():
        if len(members) < 2:
            continue
        keep = min(members, key=lambda k: (TIERS.index(info[k]["tier"]), -len(info[k]["names"]), info[k]["i"]))
        for k in members:
            if k != keep:
                bank.merge(keep, k)  # bankedit: (auto) lines only; their names become aliases of `keep`
                gone.add(k)
        merged.append(f"{keep} ← {', '.join(k for k in members if k != keep)}")
    for k, als in drops.items():
        if k not in gone:
            bank.drop_aliases(k, als)
    if bank.render() != bank.text:  # bankedit drops merged-away keys from bank/search and bank/links
        BE.write(path, bank.text, bank.render(), index=False)
    return {"merged": merged, "dropped": {k: sorted(v) for k, v in drops.items()}, "owner": owner}


def approved_ids() -> list[str]:
    out = []
    for p in sorted((REPO / "bank").glob("*/*.md")):
        m = re.search(r"^id: (\S+) · domain: \S+ · status: approved$", p.read_text(), re.M)
        if m:
            out.append(m.group(1))
    return out


def main() -> int:
    """--audit scores and reports; --vet adds Haiku's verdicts on the uncertain band; --apply fixes (auto) lines from a
    vetted audit (design/merge/audit-<id>.json) and lists what needs the owner in design/merge/applied.md."""
    flags = {a for a in sys.argv[1:] if a.startswith("--")}
    if not flags or flags - {"--audit", "--vet", "--apply"}:
        raise SystemExit(__doc__)
    ids = [a for a in sys.argv[1:] if not a.startswith("--")] or approved_ids()
    recs = []
    for cid in ids:
        f = OUT / f"audit-{cid}.json"
        if "--audit" in flags:
            t0 = time.time()
            r = audit(cid)
            print(f"{cid}: {r['pairs']} pairs, {len(r['suspects'])} suspect aliases, {len(r['dups'])} possible duplicates "
                  f"({time.time() - t0:.0f}s)", flush=True)
        else:
            r = json.loads(f.read_text())
        if "--vet" in flags:
            vet_audit(r)
        recs.append(r)
        write_audit([r], summary_too=False)  # per category as it goes: a long run keeps what it paid for
    write_audit(recs, summary_too=set(ids) == set(approved_ids()))
    if "--apply" in flags:
        md = ["# Same-answer fixes applied", "", "(auto) lines only. Lines marked for the owner are confirmed lines or picks.", ""]
        for r in recs:
            if any("vetted" not in d for d in r["dups"]):
                raise SystemExit(f"{r['cid']}: the audit is not vetted (run --vet first): unvetted pairs never merge")
            done = apply_audit(r)
            md += [f"## {r['cid']}", ""] + [f"- merged {m}" for m in done["merged"]]
            md += [f"- dropped from {k}: {', '.join(v)}" for k, v in done["dropped"].items()]
            md += [f"- OWNER: {o}" for o in done["owner"]] + [""]
            print(f"{r['cid']}: {len(done['merged'])} merges, {sum(map(len, done['dropped'].values()))} aliases dropped, "
                  f"{len(done['owner'])} for the owner", flush=True)
        (OUT / "applied.md").write_text("\n".join(md) + "\n")
        BE.reindex()  # the index counts answers per tier: a merge changes them
    return 0


if __name__ == "__main__":
    sys.exit(main())

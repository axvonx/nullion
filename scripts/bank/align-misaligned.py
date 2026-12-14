#!/usr/bin/env python3
"""Route align's `misaligned` rows: the player's text says in, the card says out (docs/category-card.md, Phase 1 step 3).

Usage: python3 -I scripts/bank/align-misaligned.py <align run dir> [--dry-run]

Owner, 2026-12-09: "yes" to step 3. Each misaligned guess is judged twice by Sonnet (two independent calls; Sonnet
flipped on ~4% of step 2's names between runs, so one call cannot settle a borderline), given the prompt, the
subtitle, the scope spec, the category's answers and how the guess was found:
  alias     a level-shifted or other form that maps to exactly ONE answer (the metonymy rule, docs/decisions.md
            2026-12-07) -> appended to that answer after the alias pass's mechanical checks;
  (owner Rulings in the card are settled: the judges are told to follow them)
  widen     a fair player reading the prompt and subtitle counts it, and nothing principled in the card should keep
            it out -> the card gains a Rulings line and an In line, and the name becomes an (auto) answer tiered by
            score.py (the default for a guess both reader families named unprompted or a player missed, unless an owner ruling
            keeps it out); a widening that lands on an existing answer (two guesses for one console) is its alias instead;
  subtitle  the card's line is right, but the player cannot infer it -> the card's subtitle must say it: Sonnet
            rewrites the category's subtitle once, covering every such rule, onto the card's `subtitle:` line;
  redirect  another level (a series, family, problem, program) that maps to several answers -> stays out; a Levels
            row records it for the redirect that costs no guess (not built yet), and the subtitle must say it.
Where the two calls disagree, Opus decides from both verdicts (owner, 2026-12-14: the doc's route for a split); the report
marks those rows, for the owner's veto digest.
Report: design/align/misaligned-<run>.md (+ .json with every verdict).
"""
import concurrent.futures
import datetime
import importlib.util
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]


def _load(name: str, file: str):
    spec = importlib.util.spec_from_file_location(name, HERE / file)
    m = importlib.util.module_from_spec(spec)  # pyright: ignore[reportArgumentType]
    spec.loader.exec_module(m)  # pyright: ignore[reportOptionalMemberAccess]
    return m


AL = _load("align", "align.py")
AG = _load("align_gaps", "align-gaps.py")  # place_new, short_ok, score_new, AF (mechanical)
VERDICTS = ("alias", "widen", "subtitle", "redirect")

JUDGE = """A computing trivia game asks "{p}"{sub}. Its formal definition (the scope spec) decides what counts:
---
{card}
---
Every answer the category has (names of one answer joined by |):
{entries}

Each guess below is one a player reading the prompt and subtitle would count, but the definition rules it out (the
clause it cited is shown). The rule the game follows: the text the player sees is the contract, so an out-rule a fair
player cannot infer from the prompt and subtitle is a bug. Decide each:
- "alias": the guess is another level or form of exactly ONE answer above (its version, invocation, instance, value,
  or a name used only for it), so typing it should score that answer. Give that answer's first name exactly as above.
- "widen": the definition's line is not principled for this prompt: a fair reading includes the guess and the game is
  better with it in. Give the guess's usual full name as the answer to add.
- "subtitle": the definition's line is right and worth keeping, but the player cannot infer it: the subtitle must say
  it. Give the rule in under 8 words, as the subtitle would say it ("models, not series").
- "redirect": the guess is a different level (a series, family, problem, program, brand) that maps to SEVERAL answers
  above or to none in particular. Give the level in one word (series, family, problem, program, brand, other).
Guesses marked NAMED-UNPROMPTED were named by both reader families with no hint, or a real player typed them: for
those, "widen" is the default unless the guess is an alias or a redirect, or an owner Ruling keeps it out.
Owner Rulings in the definition are settled: follow them. If several guesses are the same thing, give them the same
detail name.
Reply with ONLY a JSON object mapping each guess, exactly as written, to [verdict, detail, reason]: detail as
described for the verdict; reason under 15 words.
{items}"""


SUBTITLE = """A computing trivia game asks "{p}". Today's subtitle under it: "{sub}". The definition keeps these out,
and players cannot infer it from that text:
{rules}
Write ONE new subtitle line (under 90 characters, plain, no quotes, the register of the current one) that keeps what
the current subtitle says, keeps every example it gives (a name such as Ryzen or Snapdragon tells players where a line
is), and adds these rules where they matter most. Reply with ONLY a JSON object:
{{"subtitle": "<line>"}}"""


def hot(r: dict) -> bool:
    """Both reader families named it unprompted, or a player missed it: align's cost 2+ or a playtest origin."""
    return r.get("cost", 0) >= 2 or "playtest" in r.get("from", [])


def judge(cid: str, c: dict, entries: list[list[str]], k: int, model: str = "sonnet",
          earlier: dict[str, list[list[str]]] | None = None) -> dict[str, list[str]]:
    """k: 0 and 1 are the two Sonnet calls; 2 is the Opus tie-break, given only the rows they disagreed on
    (`earlier`: guess -> both verdicts), the doc's route for a split (docs/category-card.md)."""
    if earlier is not None:
        c = {**c, "rows": [r for r in c["rows"] if r["guess"] in earlier]}
    guesses = {r["guess"] for r in c["rows"]}
    firsts = {n[0] for n in entries}
    card, _ = AL.card_text(cid, c["prompt"])
    rows = c["rows"] if k == 0 else list(reversed(c["rows"]))  # the second call sees them in the other order
    items = "\n".join(f"- {json.dumps(r['guess'], ensure_ascii=False)}{' (NAMED-UNPROMPTED)' if hot(r) else ''}: "
                      f"clause cited: {r.get('clause') or 'none'}"
                      + (f"; two earlier judges disagreed: {json.dumps(earlier[r['guess']], ensure_ascii=False)}"
                         if earlier else "") for r in rows)

    def ok(o):
        if not isinstance(o, dict) or set(o) != guesses:
            raise ValueError(f"reply must map exactly these guesses: {sorted(guesses)}")
        for g, v in o.items():
            if not (isinstance(v, list) and len(v) == 3 and v[0] in VERDICTS and all(isinstance(x, str) for x in v)):
                raise ValueError(f"{g!r}: expected [{'|'.join(VERDICTS)}, detail, reason]")
            if v[0] == "alias" and v[1] not in firsts:
                raise ValueError(f"{g!r}: alias target {v[1]!r} is not an answer's first name as listed")
            if len(v[2].split()) < 3:
                raise ValueError(f"{g!r}: the reason must say why, in a few words, not {v[2]!r}")
            if v[0] != "alias" and not v[1].strip():
                raise ValueError(f"{g!r}: {v[0]} needs its detail")
        return o
    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / f"align-misaligned-{k}.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    sub = f' with the subtitle "{c["subtitle"]}"' if c.get("subtitle") else ""
    prompt = JUDGE.format(p=c["prompt"], sub=sub, card=card, entries="\n".join(" | ".join(n) for n in entries) or "(none)",
                          items=items)
    if earlier:
        prompt += "\nTwo earlier judges disagreed on these guesses; their verdicts are shown. Decide each yourself."
    return llm.call(model, prompt, ok, log=log)


def agreed(a: list[str], b: list[str]) -> bool:
    """Two calls agree on the verdict, and for an alias on its target."""
    return a[0] == b[0] and (a[0] != "alias" or a[1] == b[1])


def new_subtitle(cid: str, prompt: str, sub: str, rules: list[str]) -> str:
    def ok(o):
        if not (isinstance(o, dict) and isinstance(o.get("subtitle"), str) and 10 <= len(o["subtitle"]) <= 110):
            raise ValueError('expected {"subtitle": "<line under 90 characters>"}')
        return o["subtitle"].strip()
    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "align-misaligned-subtitle.log"
    return llm.call("sonnet", SUBTITLE.format(p=prompt, sub=sub or "(none)", rules="\n".join(f"- {r}" for r in rules)),
                    ok, log=log)


def card_edit(cid: str, today: str, subtitle: str | None, widened: list[tuple[str, str, str]],
              levels: list[tuple[str, str]]) -> None:
    """The scope spec gains its card parts: `subtitle:`, In lines and Rulings for widenings, Levels rows."""
    f = HERE / "scopes" / f"{cid}.md"
    if not f.exists():  # a category approved before scope specs: its card starts from the bank's definition line
        if not (subtitle or widened or levels):
            return
        bank = BE.bank_file(cid).read_text().splitlines()
        line = next((l[2:].strip() for l in bank if l.startswith("> ")), None)
        if line is None:
            raise AssertionError(f"{cid}: no scope spec and no definition line in the bank file")
        f.write_text(f"# Scope: {bank[0].removeprefix('# ').strip()}\nid: {cid} · by: align (card started {today}: the "
                     f"owner may veto any line)\n\n{line}\n")
    t = f.read_text()
    if subtitle:
        if re.search(r"^subtitle: ", t, flags=re.M):
            t = re.sub(r"^subtitle: .*$", f"subtitle: {subtitle}", t, count=1, flags=re.M)
        else:
            t = re.sub(r"^(id: .*)$", lambda m: f"{m[1]}\nsubtitle: {subtitle}", t, count=1, flags=re.M)
        if not re.search(r"^subtitle: ", t, flags=re.M):
            raise AssertionError(f"{cid}: no id line to put the subtitle under")

    def add(section: str, lines: list[str]) -> None:
        nonlocal t
        if not lines:
            return
        m = re.search(rf"^## {section}\n(.*?)(?=\n## |\Z)", t, flags=re.S | re.M)
        if m:
            t = t[:m.end(1)].rstrip("\n") + "\n" + "\n".join(lines) + "\n" + t[m.end(1):]
        else:
            t = t.rstrip("\n") + f"\n\n## {section}\n" + "\n".join(lines) + "\n"
    add("In", [f"- {name} (align {today}: {why})" for name, why, _ in widened])
    add("Rulings", [f"- {today} · {name} is in · by: align ({by}) · owner may veto" for name, _, by in widened]
        + [f"- {today} · {g} is a {lvl}, not one answer: out until the redirect exists · by: align · owner may veto"
           for g, lvl in levels])
    add("Levels", [f"- {g}: {lvl} → redirect (not built yet; no guess spent)" for g, lvl in levels])
    f.write_text(t)


def main() -> None:
    args = sys.argv[1:]
    dry = "--dry-run" in args
    args = [a for a in args if a != "--dry-run"]
    if len(args) != 1:
        raise SystemExit(__doc__)
    run = pathlib.Path(args[0])
    today = datetime.date.today().isoformat()
    by_cat: dict[str, dict] = {}
    for f in sorted(run.glob("*.json")):
        d = json.loads(f.read_text())
        rows = [x for x in d["rows"] if x["class"] == "misaligned"]
        if rows:
            by_cat[d["id"]] = {"prompt": d["prompt"], "subtitle": d.get("subtitle") or "", "rows": rows}
    files = BE.bank_files()
    votes: dict[str, list[dict]] = {}
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        futs = {(cid, k): ex.submit(judge, cid, c, [e.names for _, e in BE.Bank(files[cid]).tiered()], k)
                for cid, c in by_cat.items() for k in (0, 1)}
        for cid in by_cat:
            votes[cid] = [futs[(cid, 0)].result(), futs[(cid, 1)].result()]
        split = {cid: {g: [v[0][g], v[1][g]] for g in v[0] if not agreed(v[0][g], v[1][g])} for cid, v in votes.items()}
        tie = {cid: ex.submit(judge, cid, by_cat[cid], [e.names for _, e in BE.Bank(files[cid]).tiered()], 2, "opus", d)
               for cid, d in split.items() if d}
        opus = {cid: f.result() for cid, f in tie.items()}

    dictionary = AG.AF.AP.words()
    out: dict[str, list[dict]] = {}
    new_lines: dict[str, list[str]] = {}
    subtitles: dict[str, tuple[str, str]] = {}
    for cid, c in sorted(by_cat.items()):
        b = BE.Bank(files[cid])
        widened, levels, rules = [], [], []
        for r in c["rows"]:
            g = r["guess"]
            a, bb = votes[cid][0][g], votes[cid][1][g]
            row = {"guess": g, "hot": hot(r), "clause": r.get("clause"), "votes": [a, bb]}
            if not agreed(a, bb):
                a = opus[cid][g]
                row["votes"].append(a)
                row["by"] = "Opus tie-break"
            if a[0] == "alias":
                m = AG.AF.mechanical(g, a[1], b, dictionary)
                if m == "shorter than 3 characters" and AG.short_ok(g):
                    m = None
                if m:
                    row["outcome"] = f"alias dropped: {m}"
                else:
                    if not b.add_aliases(a[1], [g]):
                        raise AssertionError(f"{cid}: {g!r} passed the checks but add_aliases skipped it")
                    row["outcome"] = f"alias of {a[1]}"
            elif a[0] == "widen":
                m, first = AG.place_new(b, a[1], g)
                dup = re.match(r"already a name of (.+)$", m or "")
                if dup:  # another guess widened to the same answer (Genesis, Mega Drive) or it is already one
                    m2 = AG.AF.mechanical(g, dup[1], b, dictionary)
                    if m2 and not (m2 == "shorter than 3 characters" and AG.short_ok(g)):
                        row["outcome"] = f"widen dropped: {m}; as its alias: {m2}"
                    else:
                        if not b.add_aliases(dup[1], [g]):
                            raise AssertionError(f"{cid}: {g!r} passed the checks but add_aliases skipped it")
                        row["outcome"] = f"alias of {dup[1]} (widened to an answer it already is)"
                elif m:
                    row["outcome"] = f"widen dropped: {m}"
                else:
                    row["outcome"], row["name"] = "widened: new answer", first
                    new_lines.setdefault(cid, []).append(first)
                    widened.append((first, a[2], row.get("by", "two Sonnet calls agreed")))
            elif a[0] == "subtitle":
                row["outcome"] = "subtitle"
                rules.append(a[1])
            else:
                row["outcome"] = f"redirect ({a[1]})"
                levels.append((g, a[1]))
                rules.append(f"{a[1]} names such as {g} don't count")
            out.setdefault(cid, []).append(row)
        if rules:
            subtitles[cid] = (c["subtitle"], new_subtitle(cid, c["prompt"], c["subtitle"], rules))
        if not dry:
            if b.render() != b.text:
                BE.write_bank(b, index=False)
            card_edit(cid, today, subtitles.get(cid, (None, None))[1], widened, levels)

    tiers: dict[str, dict[str, str]] = {}
    if not dry and new_lines:
        import subprocess
        BE.reindex()
        ids = sorted(new_lines)
        r = subprocess.run([sys.executable, "-I", str(HERE / "inbox-triage.py"), *ids, "--names-only"], cwd=REPO)
        if r.returncode != 0:
            raise SystemExit(f"the names stages failed: rerun inbox-triage.py {' '.join(ids)} --names-only, then scoring")
        tiers = AG.score_new(new_lines)
        BE.reindex()
    accepted: dict[str, dict[str, str]] = {}
    if not dry:
        probes = {cid: [x["guess"] for x in rows if x["outcome"].startswith(("alias of", "widened"))] for cid, rows in out.items()}
        if any(probes.values()):
            accepted = AG.matcher({k: v for k, v in probes.items() if v})

    counts: dict[str, int] = {}
    for rows in out.values():
        for x in rows:
            key = re.sub(r" \(.*|: .*| of .*", "", x["outcome"])
            counts[key] = counts.get(key, 0) + 1
    rep = [f"# Misaligned rows from align's full run ({run.name})", "",
           "`scripts/bank/align-misaligned.py` (owner, 2026-12-09: \"yes\" to step 3). Two Sonnet calls per category judged "
           "each guess (alias / widen / subtitle / redirect); where they disagreed, Opus decided (the doc's route for a split). "
           "**Veto any line**: strike it or tell Claude the name.", "",
           ", ".join(f"{v} {k}" for k, v in sorted(counts.items())) + (" (dry run: nothing written)" if dry else "") + ".", ""]
    unmatched = []
    for cid, rows in sorted(out.items()):
        rep += [f"## {cid}: {by_cat[cid]['prompt']}", ""]
        if cid in subtitles:
            rep += [f"Subtitle: ~~{subtitles[cid][0] or '(none)'}~~ → **{subtitles[cid][1]}**", ""]
        for x in rows:
            m = accepted.get(cid, {}).get(x["guess"])
            if m is not None and not m.startswith("accepted"):
                unmatched.append(f"{cid}: {x['guess']} -> {m}")
            tier = tiers.get(cid, {}).get(x.get("name", ""))
            v1, v2 = x["votes"][:2]
            why = v1[2] if agreed(v1, v2) else (f"Opus tie-break: {x['votes'][2][2]} (Sonnet: {v1[0]}, then {v2[0]})")
            rep.append(f"- {x['guess']}{' ★' if x['hot'] else ''}: **{x['outcome']}**{f' ({tier})' if tier else ''} — {why}")
        rep.append("")
    rep.append("★ named by both reader families unprompted, or missed by a real player.")
    base = REPO / "design" / "align" / f"misaligned-{run.name}"
    base.with_suffix(".md").write_text("\n".join(rep) + "\n")
    base.with_suffix(".json").write_text(json.dumps({"rows": out, "subtitles": subtitles}, indent=1, ensure_ascii=False) + "\n")
    print(f"{counts}; report {base.with_suffix('.md').relative_to(REPO)}")
    if unmatched:
        raise SystemExit(f"{len(unmatched)} added names the matcher does not accept:\n" + "\n".join(unmatched))


if __name__ == "__main__":
    main()

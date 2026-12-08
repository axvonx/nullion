#!/usr/bin/env python3
"""Apply align's `form` rows as aliases: names players type for an answer the bank already has (docs/category-card.md).

Usage: python3 -I scripts/bank/align-forms.py <align run dir> [--dry-run]

Owner, 2026-12-08: "(1) yes" to adding the align full run's missing aliases. Every row align classed `form` (a gap the
Haiku form judge tied to an existing line, `form_of`) is checked twice before it is added:
  1. Sonnet, per category: is the guess a name players use for exactly that entry, or a level-shifted form of it
     (a version, instance, invocation, value) that points to that entry and to no other entry or real thing? The
     owner's metonymy rule (docs/decisions.md, 2026-12-07) allows the level-shifted ones, so this pass accepts what
     alias-pass.py's "never a version or variant" would not.
  2. the alias pass's mechanical checks: not already a key of the entry, not a plural of one, not another entry's or
     an Inbox line's key, not holding another entry's name as whole words, at least 3 characters normalized, not a
     single common English word.
What survives is appended to the entry (bankedit's add_aliases: the one edit allowed on a confirmed line). Report:
design/aliases/align-forms-<run>.md (applied, and every drop with its reason).
"""
import concurrent.futures
import importlib.util
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

_ap = importlib.util.spec_from_file_location("alias_pass", HERE / "alias-pass.py")
AP = importlib.util.module_from_spec(_ap)  # pyright: ignore[reportArgumentType]
_ap.loader.exec_module(AP)  # pyright: ignore[reportOptionalMemberAccess]  (words, embedded, plural_of)

VERIFY = """A computing trivia game's prompt is "{p}". A player typed each guess below, and it was matched to the
answer-bank entry shown (its names after the arrow). Should the guess be added as an ALIAS of that entry? Answer yes
only if the guess, typed for this prompt, refers to that entry and to no other entry or other real thing:
- yes: another spelling or wording of exactly that entry ("2-phase locking" for two-phase locking);
- yes: a level-shifted form that points only to that entry: a version, instance, invocation or value of it
  ("Android 14" for Android, "loglevel=7" for loglevel, "Therac" for Therac-25);
- no: a different thing, a sibling, a successor or a sub-model with its own identity ("Vive Cosmos" is not the HTC
  Vive), a broader thing, or a form that could equally mean another entry or thing.
Other entries in the category that share a word with these guesses: {others}
Reply with ONLY a JSON object mapping each guess, exactly as written, to [verdict, reason]: verdict "yes" or "no",
reason under 15 words.
{items}"""


def verify(cid: str, prompt: str, rows: list[dict], entries: list[list[str]]) -> dict[str, list[str]]:
    guesses = {r["guess"] for r in rows}
    toks = set().union(*(set(re.findall(r"[a-z0-9]{3,}", g.casefold())) for g in guesses))
    others = [n[0] for n in entries if toks & set(re.findall(r"[a-z0-9]{3,}", " ".join(n).casefold()))]
    target = {n[0]: n for n in entries}
    items = "\n".join(f"- {json.dumps(r['guess'], ensure_ascii=False)} -> {' | '.join(target[r['form_of']])}"
                      for r in rows)

    def ok(o):
        if not isinstance(o, dict) or set(o) != guesses:
            raise ValueError(f"reply must map exactly these guesses: {sorted(guesses)[:5]}")
        for g, v in o.items():
            if not (isinstance(v, list) and len(v) == 2 and v[0] in ("yes", "no")):
                raise ValueError(f"{g!r}: expected [\"yes\"|\"no\", reason]")
        return o
    log = REPO / "scripts" / "bank" / "runs" / cid / "logs" / "align-forms.log"
    log.parent.mkdir(parents=True, exist_ok=True)
    return llm.call("sonnet", VERIFY.format(p=prompt, others=", ".join(others[:40]) or "none", items=items), ok, log=log)


def mechanical(alias: str, name: str, b: BE.Bank, dictionary: set[str]) -> str | None:
    """alias-pass.py's checks, for one proposal. Returns why it is dropped, or None."""
    es = [e for _, e in b.tiered()]
    own = {e.name: {misses.norm(n) for n in e.names} for e in es}
    owner_of = {k: e.name for e in es for k in own[e.name]}
    inbox = {misses.norm(n) for e in b.inbox() for n in e.names}
    a = misses.norm(alias)
    if a in own[name]:
        return "already a key of the entry"
    if AP.plural_of(a, own[name]):
        return "a plural of one of its keys"
    if a in owner_of:
        return f"another entry's key ({owner_of[a]})"
    if a in inbox:
        return "an Inbox line's key"
    if (o := AP.embedded(alias, name, owner_of)):
        return f"holds another entry's name ({o})"
    if len(a) < 3:
        return "shorter than 3 characters"
    if " " not in alias.strip() and alias.strip().lower() in dictionary:
        return "a single common English word"
    return None


def main() -> None:
    args = sys.argv[1:]
    dry = "--dry-run" in args
    args = [a for a in args if a != "--dry-run"]
    if len(args) != 1:
        raise SystemExit(__doc__)
    run = pathlib.Path(args[0])
    by_cat: dict[str, dict] = {}
    for f in sorted(run.glob("*.json")):
        d = json.loads(f.read_text())
        rows = [x for x in d["rows"] if x["class"] == "form"]
        if rows:
            by_cat[d["id"]] = {"prompt": d["prompt"], "rows": rows}
    dictionary = AP.words()
    files = BE.bank_files()
    verdicts: dict[str, dict] = {}
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        futs = {ex.submit(verify, cid, c["prompt"], c["rows"], [e.names for _, e in BE.Bank(files[cid]).tiered()]): cid
                for cid, c in by_cat.items()}
        for f, cid in futs.items():
            verdicts[cid] = f.result()

    report = [f"# Aliases from align's form rows ({run.name})", "",
              "`scripts/bank/align-forms.py`: owner, 2026-12-08, \"(1) yes\". Each row was checked by Sonnet (same entry, or a "
              "level-shifted form pointing only to it) and by the alias pass's mechanical checks.", ""]
    applied = dropped = 0
    for cid, c in sorted(by_cat.items()):
        path = files[cid]
        b = BE.Bank(path)
        lines = []
        for r in c["rows"]:
            v, why = verdicts[cid][r["guess"]]
            if v != "yes":
                lines.append(f"- dropped {r['guess']} → {r['form_of']}: Sonnet: {why}")
                dropped += 1
                continue
            if (m := mechanical(r["guess"], r["form_of"], b, dictionary)):
                lines.append(f"- dropped {r['guess']} → {r['form_of']}: {m}")
                dropped += 1
                continue
            added = b.add_aliases(r["form_of"], [r["guess"]])
            if not added:
                raise AssertionError(f"{cid}: {r['guess']!r} passed the checks but add_aliases skipped it")
            lines.append(f"- **added** {r['guess']} → {r['form_of']}")
            applied += 1
        if not dry and b.render() != b.text:
            BE.write_bank(b, index=False)
        report += [f"## {cid}: {c['prompt']}", "", *lines, ""]
    report.insert(3, f"{applied} added, {dropped} dropped{' (dry run: nothing written)' if dry else ''}.\n")
    out = REPO / "design" / "aliases" / f"align-forms-{run.name}.md"
    out.write_text("\n".join(report))
    if not dry:
        BE.reindex()
    print(f"{applied} added, {dropped} dropped; report {out.relative_to(REPO)}")


if __name__ == "__main__":
    main()

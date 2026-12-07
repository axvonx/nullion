#!/usr/bin/env python3
"""Promote a category's Inbox lines into their suggested tiers, as unconfirmed `(auto)` answers.

Usage: python3 -I scripts/bank/promote-inbox.py <category id>... | --approved [--dry-run] [--kept-only]

Each `- name | alias (suggested: <tier>)` line in `## Inbox` moves to the end of its tier's section as
`- name | alias (auto)` (an `(auto)` answer plays its full tier; deleting the marker confirms it). A line stays in the
Inbox, and the run says why, when:
  - it suggests Bit Flip or Works on my machine (those are hand-picked, never auto);
  - it has no suggested tier;
  - any of its names is already a name or alias elsewhere in the file (a duplicate key is a load error: merge by hand);
  - no source names it (pipeline.sourced: a harvested line of the category, or a Wikipedia article in the plan's
    categories). Recall-probe answers are written from memory, and promoting unsourced ones failed the evidence-based
    precision check (code-smell 70%, 2026-11-29); they stay for the owner. --any-source skips this rule.
  - with --kept-only (re-sourcing an existing category): the latest filter run did not keep it (mined/<id>/final.json).
    "A source names it" alone is not membership: broad sources list neighbours (NASM and the GNU Assembler came in
    through compiler's re-source pilot, 2026-11-29).
Prints what moved and what stayed, then regenerates bank/index.md. Never deletes a line.

  --demote <id>...   the reverse, for categories promoted before the source rule: an (auto) tier line that the
                     filter never kept (not in mined/<id>/final.json) and no source names goes back to the Inbox as
                     (suggested: <its tier>). Confirmed lines never move.
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]  (norm = the game's normalize)
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]  (sourced)
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]  (the one way to edit a bank file)
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]  (where Inbox lines were found)

HEADINGS = {"off-by-one": "Off-by-one", "npe": "Null pointer exception", "leak": "Memory leak",
            "race": "Race condition", "heisenbug": "Heisenbug"}
SUGGESTED = re.compile(r"^- (.*?)\s+\(suggested: ([a-z-]+)\)$")


def filter_kept(cid: str) -> set[str]:
    """Normalized names the latest filter run kept (mined/<id>/final.json): candidates a judge passed under the scope,
    not just names some source lists."""
    final = REPO / "scripts" / "bank" / "mined" / cid / "final.json"
    if not final.exists():
        raise SystemExit(f"{cid}: no {final.relative_to(REPO)}: --kept-only needs a filter run")
    return {misses.norm(n) for e in json.loads(final.read_text()).get(cid, []) for n in [e["name"], *e.get("aliases", [])]}


def promote(path: pathlib.Path, dry: bool, any_source: bool = False, kept_only: bool = False) -> tuple[int, list[str]]:
    kept_names = filter_kept(path.stem) if kept_only else set()
    bank = BE.Bank(path)
    taken = {misses.norm(n) for _, e in bank.tiered() for n in e.names}  # the game's looser key, as in play
    notes, n = [], 0
    for e in list(bank.inbox()):
        line = e.line("Inbox")
        if not e.suggested:
            notes.append(f"stays (no suggested tier): {line}")
            continue
        if e.suggested not in HEADINGS:
            notes.append(f"stays ({e.suggested} is hand-picked, never auto): {line}")
            continue
        keys = {misses.norm(x) for x in e.names}
        if keys & taken:
            notes.append(f"stays (already in the bank as {sorted(keys & taken)}: merge by hand): {line}")
            continue
        if TITLED.match(e.name):  # merge-mined sent it here: its bare name is taken, so the owner names it
            notes.append(f"stays (a disambiguated title whose bare name is taken: name it by hand): {line}")
            continue
        if kept_only and not keys & kept_names:
            notes.append(f"stays (the filter did not keep it): {line}")
            continue
        if not any_source and not pipeline.sourced(path.stem, e.names):
            notes.append(f"stays (no source names it): {line}")
            continue
        taken |= keys
        bank.promote(e.name)
        n += 1
    if n and not dry:
        need = BE.write(path, bank.text, bank.render(), index=False)
        if need:
            notes.append(f"new answers need the names stages (links, search): {', '.join(need)}")
    return n, notes


AUTO = re.compile(r"^- (.*?)\s+\(auto\)$")
TITLED = pipeline.load_module("merge_mined", REPO / "scripts" / "merge-mined.py").PAREN  # "Name (disambiguator)"
TIER_KEY = {v: k for k, v in HEADINGS.items()}


def demote(path: pathlib.Path, dry: bool) -> tuple[int, list[str]]:
    cid = path.stem
    final = REPO / "scripts" / "bank" / "mined" / cid / "final.json"
    if not final.exists():
        raise SystemExit(f"{cid}: no {final.relative_to(REPO)}: cannot tell promoted lines from filter-kept ones")
    filtered = {misses.norm(n) for e in json.loads(final.read_text()).get(cid, []) for n in [e["name"], *e.get("aliases", [])]}
    bank = BE.Bank(path)
    back = []
    for s, e in bank.tiered():
        if e.auto and s in TIER_KEY and not {misses.norm(n) for n in e.names} & filtered and not pipeline.sourced(cid, e.names):
            back.append(e.name)
    finder = PV.Finder(cid, misses.norm) if back else None
    for name in back:
        PV.to_inbox(bank, name, "promote-inbox.py --demote (no source names it)", finder)
    if back and not dry:
        BE.write_bank(bank, index=False)
    return len(back), [f"back to the Inbox (no source names it): {b}" for b in back]


def main() -> None:
    args = [a for a in sys.argv[1:] if a not in ("--dry-run", "--any-source", "--demote", "--kept-only")]
    kept_only = "--kept-only" in sys.argv
    dry = "--dry-run" in sys.argv
    any_source, do_demote = "--any-source" in sys.argv, "--demote" in sys.argv
    if args == ["--approved"]:
        ids = [cid for cid, p in BE.bank_files().items() if BE.Bank(p).status == "approved"]
    elif args and "--approved" not in args:
        ids = args
    else:
        raise SystemExit(__doc__)
    total = run_all(ids, dry, do_demote, any_source, kept_only)  # bankedit.write holds the bank lock per file
    print(f"{total} lines {'demoted' if do_demote else 'promoted'}{' (dry run: nothing written)' if dry else ''}")


def run_all(ids: list[str], dry: bool, do_demote: bool, any_source: bool, kept_only: bool) -> int:
    total = 0
    for cid in ids:
        f = misses.bank_file(cid)
        n, notes = demote(f, dry) if do_demote else promote(f, dry, any_source, kept_only)
        if n and not dry:  # the bank changed outside the pipeline: its checks from recall on must rerun
            run = pipeline.Run(cid)
            run.reset_from("recall")
            run.save()
        total += n
        if n or notes:
            print(f"{cid}: {n} {'demoted' if do_demote else 'promoted'}")
            for x in notes:
                print(f"  {x}")
    if not dry and total:
        BE.reindex()
    return total


if __name__ == "__main__":
    main()

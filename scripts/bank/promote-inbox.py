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
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]  (norm = the game's normalize)
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]  (sourced)

HEADINGS = {"off-by-one": "Off-by-one", "npe": "Null pointer exception", "leak": "Memory leak",
            "race": "Race condition", "heisenbug": "Heisenbug"}
ORDER = ["Off-by-one", "Works on my machine", "Null pointer exception", "Memory leak", "Race condition", "Heisenbug",
         "Bit Flip"]
SUGGESTED = re.compile(r"^- (.*?)\s+\(suggested: ([a-z-]+)\)$")


def filter_kept(cid: str) -> set[str]:
    """Normalized names the latest filter run kept (mined/<id>/final.json): candidates a judge passed under the scope,
    not just names some source lists."""
    final = REPO / "scripts" / "bank" / "mined" / cid / "final.json"
    if not final.exists():
        raise SystemExit(f"{cid}: no {final.relative_to(REPO)}: --kept-only needs a filter run")
    return {misses.norm(n) for e in json.loads(final.read_text()).get(cid, []) for n in [e["name"], *e.get("aliases", [])]}


def promote(path: pathlib.Path, dry: bool, any_source: bool = False, kept_only: bool = False) -> tuple[int, list[str]]:
    lines = path.read_text().split("\n")
    kept_names = filter_kept(path.stem) if kept_only else set()
    inbox_at = lines.index("## Inbox") if "## Inbox" in lines else None
    if inbox_at is None:
        return 0, []
    head, inbox = lines[:inbox_at], lines[inbox_at + 1:]
    taken = misses.playable_keys("\n".join(head))
    moved: dict[str, list[str]] = {}
    kept, notes = [], []
    for line in inbox:
        if not line.startswith("- "):
            kept.append(line)
            continue
        m = SUGGESTED.match(line)
        if not m:
            kept.append(line)
            notes.append(f"stays (no suggested tier): {line}")
            continue
        body, tier = m.group(1), m.group(2)
        if tier not in HEADINGS:
            kept.append(line)
            notes.append(f"stays ({tier} is hand-picked, never auto): {line}")
            continue
        keys = {misses.norm(p.strip()) for p in body.split("|") if p.strip()}
        clash = keys & taken
        if clash:
            kept.append(line)
            notes.append(f"stays (already in the bank as {sorted(clash)}: merge by hand): {line}")
            continue
        names = [x.strip() for x in body.split("|") if x.strip()]
        if TITLED.match(names[0]):  # merge-mined sent it here: its bare name is taken, so the owner names it
            kept.append(line)
            notes.append(f"stays (a disambiguated title whose bare name is taken: name it by hand): {line}")
            continue
        if kept_only and not keys & kept_names:
            kept.append(line)
            notes.append(f"stays (the filter did not keep it): {line}")
            continue
        if not any_source and not pipeline.sourced(path.stem, names):
            kept.append(line)
            notes.append(f"stays (no source names it): {line}")
            continue
        taken |= keys
        moved.setdefault(HEADINGS[tier], []).append(f"- {body} (auto)")
    if not moved:
        return 0, notes
    out = list(head)
    for heading, new in moved.items():
        if f"## {heading}" not in out:  # a tier with no answers yet: add its section in tier order
            later = [h for h in ORDER[ORDER.index(heading) + 1:] if f"## {h}" in out]
            at = out.index(f"## {later[0]}") if later else len(out)
            while at > 0 and out[at - 1] == "":
                at -= 1
            out[at:at] = ["", f"## {heading}"]
        i = out.index(f"## {heading}") + 1
        while i < len(out) and not out[i].startswith("## "):
            i += 1
        while out[i - 1] == "":  # insert after the section's last line, before its trailing blank lines
            i -= 1
        out[i:i] = new
    rest = [l for l in kept if l.strip()]
    text = "\n".join(out).rstrip("\n") + "\n" + ("\n## Inbox\n" + "\n".join(rest) + "\n" if rest else "")
    if not dry:
        path.write_text(text)
    return sum(map(len, moved.values())), notes


AUTO = re.compile(r"^- (.*?)\s+\(auto\)$")
TITLED = pipeline.load_module("merge_mined", REPO / "scripts" / "merge-mined.py").PAREN  # "Name (disambiguator)"
TIER_KEY = {v: k for k, v in HEADINGS.items()}


def demote(path: pathlib.Path, dry: bool) -> tuple[int, list[str]]:
    cid = path.stem
    final = REPO / "scripts" / "bank" / "mined" / cid / "final.json"
    if not final.exists():
        raise SystemExit(f"{cid}: no {final.relative_to(REPO)}: cannot tell promoted lines from filter-kept ones")
    filtered = {misses.norm(n) for e in json.loads(final.read_text()).get(cid, []) for n in [e["name"], *e.get("aliases", [])]}
    lines = path.read_text().split("\n")
    out, back, section = [], [], None
    for line in lines:
        if line.startswith("## "):
            section = line[3:]
        m = AUTO.match(line)
        if m and section in TIER_KEY:
            names = [x.strip() for x in m.group(1).split("|") if x.strip()]
            if not {misses.norm(n) for n in names} & filtered and not pipeline.sourced(cid, names):
                back.append(f"- {m.group(1)} (suggested: {TIER_KEY[section]})")
                continue
        out.append(line)
    if not back:
        return 0, []
    text = "\n".join(out).rstrip("\n") + "\n"
    text = text + ("" if "\n## Inbox\n" in "\n" + text else "\n## Inbox\n") + "\n".join(back) + "\n"
    if not dry:
        path.write_text(text)
    return len(back), [f"back to the Inbox (no source names it): {b}" for b in back]


def main() -> None:
    args = [a for a in sys.argv[1:] if a not in ("--dry-run", "--any-source", "--demote", "--kept-only")]
    kept_only = "--kept-only" in sys.argv
    dry = "--dry-run" in sys.argv
    any_source, do_demote = "--any-source" in sys.argv, "--demote" in sys.argv
    if args == ["--approved"]:
        ids = [p.stem for p in sorted((REPO / "bank").glob("*/*.md"))
               if p.parent.name != "reports" and re.search(r"· status: approved\b", p.read_text())]
    elif args and "--approved" not in args:
        ids = args
    else:
        raise SystemExit(__doc__)
    with pipeline.global_lock("bank"):  # parallel re-sources write other bank files and rebuild the index
        total = run_all(ids, dry, do_demote, any_source, kept_only)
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
        r = subprocess.run(["npm", "run", "-s", "bank:index"], cwd=REPO, capture_output=True, text=True)
        if r.returncode:
            raise SystemExit(f"npm run bank:index failed (exit {r.returncode}):\n{(r.stdout + r.stderr)[-3000:]}")
    return total


if __name__ == "__main__":
    main()

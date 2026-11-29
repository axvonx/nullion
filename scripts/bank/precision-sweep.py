#!/usr/bin/env python3
"""Precision sweep: the evidence-aware precision reviewer (pipeline.review_answers) over EVERY unconfirmed answer of a
category, not a 20-answer sample, moving the ones it judges non-members back to the Inbox. Stdlib + lean Claude CLI.

Usage: python3 -I scripts/bank/precision-sweep.py <id>... [--dry-run] [--jobs J]

For a category whose precision sample failed because the bank holds whole classes the scope rules out (XML data
formats in markup-language, NMF variants in matrix-factorization): removing only the sampled rejects would game the
gate. Each `(auto)` line in a tier section (never Bit Flip or Works on my machine, never a confirmed line) is judged,
20 per call, with the same source and Wikipedia evidence the sample gets. Answers on the category's obvious-answer list
(scripts/bank/obvious/<id>.json) are never judged: the audit requires them to be accepted. A non-member moves to `## Inbox` as
`(suggested: <its tier>)`, so the owner can put it back; nothing is deleted. Reasons go to design/sweeps/<id>.md.

Afterwards rerun `pipeline.py <id> --from precision`. Caveat: the sample is then judged by the same reviewer that swept,
so it mostly measures that reviewer's consistency; the sweep report is the thing to skim.
"""
import concurrent.futures
import json
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import llm  # noqa: E402
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

OUT = REPO / "design" / "sweeps"
CHUNK = 20
SWEPT = {"Off-by-one": "off-by-one", "Null pointer exception": "npe", "Memory leak": "leak",
         "Race condition": "race", "Heisenbug": "heisenbug"}


def stale(cid: str) -> None:
    """The bank changed outside the pipeline: forget its checks from recall on, so the next build reruns them instead of
    reporting gates measured on the old file (build.py drafts said "ok" over a changed bank, 2026-11-29)."""
    run = pipeline.Run(cid)
    run.reset_from("recall")
    run.save()


def sweep(cid: str, dry: bool) -> dict:
    path = misses.bank_file(cid)
    lines = path.read_text().split("\n")
    items, sec = [], None
    for i, line in enumerate(lines):
        if line.startswith("## "):
            sec = line[3:].strip()
        elif line.startswith("- ") and sec in SWEPT and line.endswith(" (auto)"):
            names = [n.strip() for n in line[2:].removesuffix(" (auto)").split(" | ")]
            items.append({"line": i, "name": names[0], "aliases": names[1:], "tier": sec, "body": line[2:].removesuffix(" (auto)")})
    # The obvious-answer audit's list (scripts/bank/obvious/<id>.json) must always be accepted: players type them
    # (tcpdump for tracing tools), so the sweep never judges them away (it did, 2026-11-29).
    ob = REPO / "scripts" / "bank" / "obvious" / f"{cid}.json"
    protected = {misses.norm(n) for e in (json.loads(ob.read_text()) if ob.exists() else [])
                 for n in [e["name"], *e.get("aliases", [])]}
    items = [x for x in items if not {misses.norm(n) for n in [x["name"], *x["aliases"]]} & protected]
    if not items:
        return {"cid": cid, "judged": 0, "moved": 0}
    run = pipeline.Run(cid)
    verdicts: dict[str, dict] = {}
    for i in range(0, len(items), CHUNK):
        chunk = items[i:i + CHUNK]
        verdicts |= pipeline.review_answers(run, [{"name": x["name"], "aliases": x["aliases"], "tier": x["tier"]}
                                                  for x in chunk], "sweep")
    out_items = [x for x in items if not verdicts[x["name"]]["member"]]
    drop = {x["line"] for x in out_items}
    kept = [l for i, l in enumerate(lines) if i not in drop]
    text = "\n".join(kept).rstrip("\n") + "\n"
    if out_items:
        moved = "\n".join(f"- {x['body']} (suggested: {SWEPT[x['tier']]})" for x in out_items)
        text = text + ("" if "\n## Inbox\n" in "\n" + text else "\n## Inbox\n") + moved + "\n"
    if out_items and not dry:
        path.write_text(text)
        stale(cid)
    md = [f"# Precision sweep: {cid}", "",
          f"{len(items)} unconfirmed answers judged; {len(out_items)} moved to the Inbox"
          + (" (dry run: nothing written)" if dry else "") + ". Put one back by moving its line to its tier and dropping "
          "`(suggested: ...)` (or run promote-inbox.py --any-source).", "", "## Moved to the Inbox", ""]
    md += [f"- {x['name']} ({x['tier']}): {verdicts[x['name']]['why']}" for x in out_items] or ["- none"]
    md += ["", "## Kept", ""]
    md += [f"- {x['name']}" + ("" if verdicts[x["name"]]["tier_ok"] else f" (tier doubted: {verdicts[x['name']]['why']})")
           for x in items if verdicts[x["name"]]["member"]]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{cid}.md").write_text("\n".join(md) + "\n")
    return {"cid": cid, "judged": len(items), "moved": len(out_items)}


def main() -> int:
    argv = sys.argv[1:]
    dry = "--dry-run" in argv
    jobs = int(argv[argv.index("--jobs") + 1]) if "--jobs" in argv else 5
    ids = [a for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--jobs")]
    if not ids:
        raise SystemExit(__doc__)
    failed = []
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        futs = {ex.submit(sweep, c, dry): c for c in ids}
        for f in concurrent.futures.as_completed(futs):
            try:
                print(f.result(), flush=True)
            except (llm.LLMError, OSError, ValueError, pipeline.PipelineError) as e:
                failed.append(f"{futs[f]}: {e}")
                print(f"{futs[f]}: FAILED: {e}", file=sys.stderr, flush=True)
    if not dry:
        subprocess.run(["npm", "run", "-s", "bank:index"], cwd=REPO, check=True, capture_output=True)
    if failed:
        print(f"FAILED: {failed}", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

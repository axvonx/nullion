#!/usr/bin/env python3
"""Why did the pipeline miss it? Attribute each real answer a recall report found missing to the stage that lost it.

Usage: python3 -I scripts/bank/miss-cause.py <gap report>... [--out design/recall/miss-cause.md]
A gap report is a misses triage (`design/recall/gaps-<writer>.md`, `design/misses/*.triage.md`): `## <id> · …`
sections of `- <guess> (×N): **to the Inbox** as <name> (<tier>): …` lines. No model calls; reads the category's
harvest record in scripts/bank/mined/<id>/ (kept since the run). Causes, in pipeline order:
  no-record   the category has no harvest record (built before records were kept, or restarted)
  not-mined   no harvested line is this answer: the plan's sources lack it, or a parser dropped it
              (`mentioned` when it appears inside a longer harvested line: a parser or line-splitting question)
  filtered    harvested, and neither filter pass kept it
  compare     kept by one or both filter passes, then lost in compare/escalate (not in final.json)
  after-final in final.json but not playable: moved out later (precision sweep, scope, a merge clash)
Matching is the game's normalization (misses.norm) on the answer's name, the guess as typed, and any alias the
filter gave it. Writes a summary per cause and per category.
"""
import collections
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

SECTION = re.compile(r"^## (\S+) · ")
FOUND = re.compile(r"^- (.+?) \(×\d+\): \*\*to the Inbox\*\*(?: \(judge unsure\))? as (.+) \(([\w-]+)\): ")
HEAD_SPLIT = re.compile(r"\s+[—–-]\s+|:\s+|\t|\s+\(")
CAUSES = ("no-record", "not-mined", "mentioned", "filtered", "compare", "after-final")


def finds(report: pathlib.Path) -> list[tuple[str, str, str]]:
    out, cid = [], None
    for line in report.read_text().splitlines():
        m = SECTION.match(line)
        if m:
            cid = m.group(1)
            continue
        f = FOUND.match(line)
        if f:
            if cid is None:
                raise SystemExit(f"{report}: a find before any '## <id>' section: {line!r}")
            out.append((cid, f.group(1).strip(), f.group(2).strip()))
    return out


class Record:
    """One category's harvest record, as normalized keys per stage."""

    def __init__(self, cid: str):
        d = pipeline.MINED / cid
        self.ok = d.is_dir() and any(d.glob("batch-[0-9][0-9].txt"))
        self.heads, self.lines = set(), []
        self.kept, self.final = set(), set()
        if not self.ok:
            return
        for f in sorted(d.glob("batch-[0-9][0-9].txt")):
            for line in f.read_text().splitlines():
                if not line.strip() or line.startswith("## source"):
                    continue
                n = misses.norm(line)
                self.lines.append(n)
                self.heads |= {n, misses.norm(HEAD_SPLIT.split(line, 1)[0])}
        for f in d.glob("batch-[0-9][0-9].[ab]-candidates.json"):
            for e in json.loads(f.read_text()).get(cid, []):
                self.kept |= {misses.norm(x) for x in [e["name"], *e.get("aliases", [])]}
        fin = d / "final.json"
        if fin.exists():
            for e in json.loads(fin.read_text()).get(cid, []):
                self.final |= {misses.norm(x) for x in [e["name"], *e.get("aliases", [])]}

    def cause(self, keys: set[str]) -> str:
        if not self.ok:
            return "no-record"
        if keys & self.final:
            return "after-final"
        if keys & self.kept:
            return "compare"
        if keys & self.heads:
            return "filtered"
        # norm drops spaces and punctuation, so this is a plain substring test: short keys ("dfs") would match
        # inside unrelated words, hence the length floor
        if any(k in n for n in self.lines for k in keys if len(k) >= 6):
            return "mentioned"
        return "not-mined"


def main() -> int:
    argv = sys.argv[1:]
    out = pathlib.Path(argv[argv.index("--out") + 1]) if "--out" in argv else REPO / "design" / "recall" / "miss-cause.md"
    reports = [pathlib.Path(a) for i, a in enumerate(argv) if not a.startswith("--") and (i == 0 or argv[i - 1] != "--out")]
    if not reports:
        raise SystemExit(__doc__)
    rows: list[tuple[str, str, str, str]] = []
    recs: dict[str, Record] = {}
    for r in reports:
        for cid, guess, name in finds(r):
            rec = recs.setdefault(cid, Record(cid))
            keys = {misses.norm(guess), misses.norm(name)} - {""}
            rows.append((cid, guess, name, rec.cause(keys)))
    if not rows:
        raise SystemExit(f"no '**to the Inbox**' finds in {', '.join(map(str, reports))}")
    total = collections.Counter(c for *_, c in rows)
    per = collections.defaultdict(collections.Counter)
    for cid, _, _, c in rows:
        per[cid][c] += 1
    md = [f"# Why the pipeline missed them ({len(rows)} finds, {len(per)} categories)", "",
          "From " + ", ".join(f"`{r.relative_to(REPO) if r.is_absolute() and r.is_relative_to(REPO) else r}`" for r in reports)
          + ". Generated by `scripts/bank/miss-cause.py` (no model calls). Causes in pipeline order: "
          "no-record (no harvest record kept), not-mined (no source line is it: the plan's sources or a parser), "
          "mentioned (inside a longer harvested line: line splitting), filtered (harvested, both filter passes "
          "dropped it), compare (a filter pass kept it, compare/escalate lost it), after-final (in final.json, "
          "moved out later).", "", "| cause | finds | share |", "|---|---|---|"]
    md += [f"| {c} | {total[c]} | {total[c] / len(rows):.0%} |" for c in CAUSES]
    md += ["", "## Per category (most finds first)", "", "| category | finds | " + " | ".join(CAUSES) + " |",
           "|---|---|" + "---|" * len(CAUSES)]
    for cid, cnt in sorted(per.items(), key=lambda kv: -sum(kv[1].values())):
        md.append(f"| {cid} | {sum(cnt.values())} | " + " | ".join(str(cnt[c] or "") for c in CAUSES) + " |")
    md += ["", "## Every find", ""]
    md += [f"- {cid} · {name}" + (f" (typed {guess})" if misses.norm(guess) != misses.norm(name) else "") + f": {c}"
           for cid, guess, name, c in sorted(rows)]
    out.write_text("\n".join(md) + "\n")
    print("\n".join(md[: 10 + len(CAUSES)]))
    return 0


if __name__ == "__main__":
    sys.exit(main())

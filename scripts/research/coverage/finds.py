"""Experiment (docs/research/proactive-coverage.md): what does routing the universe find that the bank lacks?

  python3 -I scripts/research/coverage/finds.py <category-id> [--min 1.0]

Takes label.py's Jev scores (design/coverage/<id>/jev.json), keeps articles at or above --min whose title (or title
without its "(disambiguator)") the bank does not play, and judges them with the pipeline's own missed-answer judge
(misses.judge, Haiku) under the category's scope spec. Writes design/coverage/<id>/finds.md. Writes no bank file.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import misses  # noqa: E402

args = sys.argv[1:]
cid = args[0]
lo = float(args[args.index("--min") + 1]) if "--min" in args else 1.0
text = misses.bank_file(cid).read_text()
prompt = text.splitlines()[0].removeprefix("# ").strip()
scope_f = ROOT / "scripts/bank/scopes" / f"{cid}.md"
scope = scope_f.read_text() if scope_f.exists() else ""
playable, known = misses.playable_keys(text), misses.known_keys(text)
jev, desc = {}, {}
for f in sorted((ROOT / "design/coverage" / cid).glob("jev*.json")):
    jev |= json.loads(f.read_text())
for f in ("shortdesc.tsv", "kernel-docs.tsv"):
    if (ROOT / "design/coverage" / f).exists():
        desc |= dict(l.split("\t", 1) for l in (ROOT / "design/coverage" / f).read_text().splitlines())


def keys(t: str) -> set[str]:
    t = re.sub(r" \[[^]]*\]$", "", t)  # a kernel doc page's [path]
    return {misses.norm(t), misses.norm(re.sub(r" \([^)]*\)$", "", t))} - {""}


hits = sorted((t for t, s in jev.items() if s >= lo), key=lambda t: -jev[t])
in_bank = [t for t in hits if keys(t) & playable]
in_inbox = [t for t in hits if not keys(t) & playable and keys(t) & known]
new = [t for t in hits if not keys(t) & known]
out = ROOT / "design/coverage" / cid
cache = out / "judged.json"
judged = json.loads(cache.read_text()) if cache.exists() else {}
todo = [t for t in new if t not in judged]
for i in range(0, len(todo), misses.JUDGE_CHUNK):
    chunk = todo[i:i + misses.JUDGE_CHUNK]
    for t, v in zip(chunk, misses.judge(prompt, misses.accepts_line(text), chunk, out / "judge.llm.log", scope)):
        judged[t] = v
    cache.write_text(json.dumps(judged, indent=1, ensure_ascii=False))
members = [t for t in new if judged[t]["member"] and misses.norm(judged[t]["name"]) not in playable]
renamed = [t for t in new if judged[t]["member"] and misses.norm(judged[t]["name"]) in playable]
md = [f"# Universe routing finds: {cid} (experiment, 2026-12-06)", "",
      f"\"{prompt}\". {len(jev)} universe articles scored by Jev; {len(hits)} at >= {lo}: {len(in_bank)} already "
      f"played, {len(in_inbox)} only in the Inbox, {len(new)} not in the file at all. The missed-answer judge "
      f"(Haiku, the scope spec binding) calls **{len(members)} of those {len(new)} real answers the bank lacks** "
      f"(and {len(renamed)} more members the bank plays under another name).", "",
      "## Real answers the bank lacks", ""]
md += [f"- {judged[t]['name']} ({judged[t]['tier']}; Jev {jev[t]:.2f}; {desc.get(t, '')}): {judged[t]['why']}"
       for t in members]
md += ["", "## Found, but only in the Inbox (never played)", ""] + [f"- {t} (Jev {jev[t]:.2f})" for t in in_inbox]
md += ["", "## Rejected by the judge", ""] + [f"- {t} (Jev {jev[t]:.2f}): {judged[t]['why']}" for t in new
                                              if not judged[t]["member"]]
(out / "finds.md").write_text("\n".join(md) + "\n")
print("\n".join(md[:3]))
for t in jev:
    if t.startswith(("Memristor", "In-kernel memory-mapped I/O tracing")):
        print(t, jev[t], judged.get(t), "in inbox" if t in in_inbox else "played" if t in in_bank else "")

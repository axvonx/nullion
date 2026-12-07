"""Experiment: score route.py's sample. Recall on bank answers, recovery of the Jev pilot's finds, and a projection
of what a full-universe pass would add per approved category: the random sample's routed articles that the bank file
lacks are judged by misses.judge (Haiku, each category's scope spec when it has one) and scaled up by
universe/sample. Writes design/coverage/route/report.md. Judgements cached in design/coverage/route/judged.json."""
import collections
import json
import math
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import misses  # noqa: E402

OUT = ROOT / "design/coverage/route"
UNIVERSE = sum(1 for l in (ROOT / "design/coverage/universe.tsv").read_text().splitlines() if int(l.split("\t")[1]) <= 4)
routes = json.loads((OUT / "routes.json").read_text())
smp = json.loads((OUT / "sample.json").read_text())
assert all(t in routes for t in smp["random"]), "route.py has not finished"


def keys(t: str) -> set[str]:
    return {misses.norm(t), misses.norm(re.sub(r" \([^)]*\)$", "", t))} - {""}


known = smp["known"]
rec = sum(1 for t, cs in known.items() if set(cs) & set(routes[t])) / len(known)
pilot = {}
for cid in ("memory-technology", "linux-tracing-tool"):
    j = json.loads((ROOT / "design/coverage" / cid / "judged.json").read_text())
    pilot[cid] = [t for t, v in j.items() if v["member"] and t in routes]
texts = {}


def text(cid: str) -> str:
    if cid not in texts:
        texts[cid] = misses.bank_file(cid).read_text()
    return texts[cid]


cand = collections.defaultdict(list)
for t in smp["random"]:
    for cid in routes[t]:
        if not keys(t) & misses.known_keys(text(cid)):
            cand[cid].append(t)
cache_p = OUT / "judged.json"
judged = json.loads(cache_p.read_text()) if cache_p.exists() else {}
import concurrent.futures  # noqa: E402
import threading  # noqa: E402
lock = threading.Lock()
for cid in cand:
    text(cid)  # read every bank file before the threads start


def judge_cat(cid: str) -> None:
    ts = cand[cid]
    todo = [t for t in ts if f"{cid}\t{t}" not in judged]
    scope_f = ROOT / "scripts/bank/scopes" / f"{cid}.md"
    for i in range(0, len(todo), misses.JUDGE_CHUNK):
        chunk = todo[i:i + misses.JUDGE_CHUNK]
        vs = misses.judge(text(cid).splitlines()[0][2:], misses.accepts_line(text(cid)), chunk,
                          OUT / "judge.llm.log", scope_f.read_text() if scope_f.exists() else "")
        with lock:
            for t, v in zip(chunk, vs):
                judged[f"{cid}\t{t}"] = v
            cache_p.write_text(json.dumps(judged, indent=0, ensure_ascii=False))


with concurrent.futures.ThreadPoolExecutor(8) as ex:
    list(ex.map(judge_cat, sorted(cand)))
scale = UNIVERSE / len(smp["random"])
rows = []
for cid, ts in cand.items():
    real = [t for t in ts if judged[f"{cid}\t{t}"]["member"]
            and misses.norm(judged[f"{cid}\t{t}"]["name"]) not in misses.playable_keys(text(cid))]
    rows.append((cid, len(ts), len(real), real))
tiers = {}
for cid in {r[0] for r in rows}:
    tiers[cid] = sum(1 for l in text(cid).split("\n## Inbox", 1)[0].splitlines() if l.startswith("- "))
rows.sort(key=lambda r: -r[2])
tot_real = sum(r[2] for r in rows)
md = ["# Type once, route everywhere: sample test (experiment, 2026-12-06)", "",
      f"Haiku routed {len(routes)} articles against all approved prompts, 100 per call (`route.py`); this report: "
      "`route-report.py`.", "",
      f"- **Recall on bank answers:** {rec:.0%} of {len(known)} bank answers with an article were routed to their "
      "category.",
      *(f"- **Recovery of the Jev pilot ({cid}):** {sum(1 for t in ts if cid in routes[t])}/{len(ts)} of its judged "
        f"finds routed to {cid}." for cid, ts in pilot.items()),
      f"- **Random sample:** {len(smp['random'])} of {UNIVERSE} universe articles (×{scale:.1f} to project). "
      f"{sum(r[1] for r in rows)} routed article–category pairs the files lack; the judge calls {tot_real} real "
      f"answers the bank doesn't play. Projected over the universe: **~{tot_real * scale:.0f} new answers** "
      f"(±{1.96 * math.sqrt(tot_real) * scale:.0f}, Poisson).", "",
      "## Projected additions per category (sample count × scale; counts under 3 are noise)", "",
      "| category | answers now | routed, new | judged real | projected | growth |", "|---|---|---|---|---|---|"]
for cid, n, r, real in rows:
    md.append(f"| {cid} | {tiers[cid]} | {n} | {r} | ~{r * scale:.0f} | {r * scale / max(tiers[cid], 1):.0%} |")
md += ["", "## The sample's judged real answers", ""]
for cid, n, r, real in rows:
    if real:
        md.append(f"- **{cid}:** " + ", ".join(judged[f'{cid}\t{t}']['name'] for t in real))
(OUT / "report.md").write_text("\n".join(md) + "\n")
print("\n".join(md[:12]))

"""Experiment (docs/research/proactive-coverage.md): how many answers is each approved category still missing?

Incidence-based species-richness estimators (Chao2, first-order jackknife; Luggen et al. 2019 for Wikidata classes)
over the captures each category already has on disk, no model calls:
  - each "## source:" section of its harvest record (scripts/bank/mined/<id>/batch-NN.txt);
  - each probe writer's probe (design/recall/calibration/<writer>/<id>.json), except the held-out writer.
Observed members: the bank's tiered answers, plus the other writers' well-known answers the bank lacked
(head_missing). A member no capture holds (hand-added, older builds) counts as a capture of one.

Validation (held out, never a capture): the held-out writer's head_missing count, and the real answers the Opus
authority pages sent to each Inbox (design/misses/*authority-opus*.md). Writes design/recall/unseen.md.

  python3 -I scripts/research/coverage/unseen.py [--holdout claude-sonnet-5-5]
"""
import collections
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import bankedit  # noqa: E402
import misses  # noqa: E402
import importlib.util  # noqa: E402

spec = importlib.util.spec_from_file_location("misscause", ROOT / "scripts/bank/miss-cause.py")
misscause = importlib.util.module_from_spec(spec)
spec.loader.exec_module(misscause)

CAL = ROOT / "design/recall/calibration"
MINED = ROOT / "scripts/bank/mined"


def sources(cid: str) -> dict[str, set[str]]:
    out: dict[str, set[str]] = collections.defaultdict(set)
    for f in sorted((MINED / cid).glob("batch-[0-9][0-9].txt")):
        src = "?"
        for line in f.read_text().splitlines():
            if line.startswith("## source"):
                src = line.split(":", 1)[1].strip()
                continue
            if line.strip():
                out[src] |= {misses.norm(line), misses.norm(misscause.HEAD_SPLIT.split(line, 1)[0])} - {""}
    return out


def spearman(xs: list[float], ys: list[float]) -> float:
    def ranks(v):
        order = sorted(range(len(v)), key=lambda i: v[i])
        r = [0.0] * len(v)
        i = 0
        while i < len(order):
            j = i
            while j + 1 < len(order) and v[order[j + 1]] == v[order[i]]:
                j += 1
            for k in range(i, j + 1):
                r[order[k]] = (i + j) / 2
            i = j + 1
        return r
    a, b = ranks(xs), ranks(ys)
    ma, mb = sum(a) / len(a), sum(b) / len(b)
    cov = sum((x - ma) * (y - mb) for x, y in zip(a, b))
    va = sum((x - ma) ** 2 for x in a) ** 0.5
    vb = sum((y - mb) ** 2 for y in b) ** 0.5
    return cov / (va * vb)


def main() -> int:
    args = sys.argv[1:]
    holdout = args[args.index("--holdout") + 1] if "--holdout" in args else "claude-sonnet-5-5"
    writers = [d.name for d in CAL.iterdir() if d.is_dir()]
    assert holdout in writers, writers
    auth: dict[str, int] = {}
    for f in sorted((ROOT / "design/misses").glob("*authority-opus*.triage.md")):
        for line in f.read_text().splitlines():
            if (m := misscause.SECTION.match(line)):
                auth.setdefault(m.group(1), 0)
        for cid, _, _ in misscause.finds(f):
            auth[cid] = auth.get(cid, 0) + 1
    assert auth, "no authority-opus triage reports found"
    rows = []
    for cid, path in sorted(bankedit.bank_files().items()):
        if "status: approved" not in path.read_text()[:400] or not any((MINED / cid).glob("batch-[0-9][0-9].txt")):
            continue
        b = bankedit.Bank(path)
        members = [{misses.norm(n) for n in e.names} - {""} for _, e in b.tiered()]
        caps = {f"src:{k}": v for k, v in sources(cid).items()}
        held = None
        for w in writers:
            f = CAL / w / f"{cid}.json"
            if not f.exists():
                continue
            d = json.loads(f.read_text())
            if w == holdout:
                held = len(d["head_missing"])
                continue
            caps[f"probe:{w}"] = {misses.norm(x) for p in d["probe"] for x in [p["name"], *p.get("aliases", [])]}
            have = set().union(*members) if members else set()
            members += [{misses.norm(x)} for x in d["head_missing"] if misses.norm(x) not in have]
        m = len(caps) + 1  # + the "no capture" route
        inc = collections.Counter()
        for keys in members:
            n = sum(1 for c in caps.values() if keys & c) or 1
            inc[n] += 1
        s, q1, q2 = len(members), inc[1], inc[2]
        chao2 = s + ((m - 1) / m) * (q1 * q1 / (2 * q2) if q2 else q1 * (q1 - 1) / 2)
        jack1 = s + q1 * (m - 1) / m
        rows.append(dict(cid=cid, s=s, m=m, q1=q1, q2=q2, chao2=chao2, jack1=jack1, held=held, auth=auth.get(cid)))

    def corr(key: str, val: str) -> str:
        pts = [(r[key] - r["s"], r[val]) for r in rows if r[val] is not None]
        sh = [(r[key] / r["s"] - 1, r[val]) for r in rows if r[val] is not None]
        return (f"n={len(pts)}: unseen count ρ={spearman(*map(list, zip(*pts))):+.2f}; "
                f"unseen share ρ={spearman(*map(list, zip(*sh))):+.2f}")

    rows.sort(key=lambda r: r["s"] / r["chao2"])
    md = ["# Unseen answers per approved category (experiment, 2026-12-06)", "",
          "Incidence estimators over captures already on disk (harvest sources + probe writers other than "
          f"`{holdout}`); no model calls. Script: `scripts/research/coverage/unseen.py`. Method and caveats: "
          "`docs/research/proactive-coverage.md`.", "",
          "## Does it predict real gaps?", "",
          f"- vs `{holdout}`'s well-known answers the bank lacked (held out), Chao2: {corr('chao2', 'held')}; "
          f"Jack1: {corr('jack1', 'held')}",
          f"- vs real answers the Opus authority pages added, Chao2: {corr('chao2', 'auth')}; Jack1: {corr('jack1', 'auth')}",
          "", "## Categories, least complete first (Chao2)", "",
          "| category | observed | captures | found once | twice | Chao2 | complete | Jack1 | held-out gaps | authority finds |",
          "|---|---|---|---|---|---|---|---|---|---|"]
    for r in rows:
        md.append(f"| {r['cid']} | {r['s']} | {r['m']} | {r['q1']} | {r['q2']} | {r['chao2']:.0f} | "
                  f"{r['s'] / r['chao2']:.0%} | {r['jack1']:.0f} | {r['held'] if r['held'] is not None else ''} | "
                  f"{r['auth'] or ''} |")
    out = ROOT / "design/recall/unseen.md"
    out.write_text("\n".join(md) + "\n")
    print("\n".join(md[:10]))
    print(f"{len(rows)} categories → {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

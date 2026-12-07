"""Full-universe routing to the Inbox (owner, 2026-12-07: "(1) yes, (2) yes" to running route.py --all and capping
people categories). Reads design/coverage/route/routes.json (route.py --all), keeps the article–category pairs the
category's file lacks (tiers, aliases and Inbox, by the game's normalization), and hands each category's to
misses.triage under its scope spec: Haiku judges them and the real ones are appended to the Inbox (never played) with
the article as their source. People categories take only articles with >= PEOPLE_VIEWS monthly views (the clickstream
totals, which the pipeline already treats as monthly views: headrecall.HEAD_VIEWS).

  python3 -I scripts/research/coverage/route-finds.py [--dry-run] [--only cid,cid]

Writes design/coverage/route/finds/<cid>.triage.md per category and finds/summary.md. Fails loudly if routing has not
covered the universe. A category whose judging fails is listed and the run ends non-zero; rerun to retry it (pairs
already added are now known and skipped)."""
import collections
import concurrent.futures
import gzip
import json
import pathlib
import re
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import llm  # noqa: E402
import misses  # noqa: E402
import provenance as PV  # noqa: E402

OUT = ROOT / "design/coverage/route"
FINDS = OUT / "finds"
CLICKS = pathlib.Path.home() / "nullion-corpora/derived/clickstream-enwiki-2026-10-totals.tsv.gz"
PEOPLE = {"woman-in-computing", "aapi-computing-pioneer", "black-computing-pioneer",
          "hispanic-latino-computing-pioneer", "lgbtq-person-in-computing", "language-designer"}
PEOPLE_VIEWS = 1000
VIA = "route.py --all (Haiku routed the Wikipedia computing universe, 2026-12-07)"


def keys(t: str) -> set[str]:
    return {misses.norm(t), misses.norm(re.sub(r" \([^)]*\)$", "", t))} - {""}


def main() -> int:
    args = sys.argv[1:]
    dry = "--dry-run" in args
    only = set(args[args.index("--only") + 1].split(",")) if "--only" in args else None
    routes = json.loads((OUT / "routes.json").read_text())
    uni = [l.split("\t")[0] for l in (ROOT / "design/coverage/universe.tsv").read_text().splitlines()
           if int(l.split("\t")[1]) <= 4]
    missing = [t for t in uni if t not in routes]
    if missing:
        raise SystemExit(f"route.py --all has not finished: {len(missing)} universe articles unrouted")
    desc = dict(l.split("\t", 1) for l in (ROOT / "design/coverage/shortdesc.tsv").read_text().splitlines())
    if not CLICKS.exists():
        raise SystemExit(f"no {CLICKS}: the people-category cap needs the clickstream totals")
    views: dict[str, int] = {}
    with gzip.open(CLICKS, "rt") as f:
        for line in f:
            t, _, n = line.rstrip("\n").partition("\t")
            views[t.replace("_", " ")] = int(n)

    texts = {}
    cand: dict[str, list[str]] = collections.defaultdict(list)
    capped: dict[str, int] = collections.Counter()
    for t in uni:
        for cid in routes[t]:
            if only and cid not in only:
                continue
            if cid not in texts:
                texts[cid] = misses.bank_file(cid).read_text()
            if keys(t) & misses.known_keys(texts[cid]):
                continue
            if cid in PEOPLE and views.get(t, 0) < PEOPLE_VIEWS:
                capped[cid] += 1
                continue
            cand[cid].append(t)
    print(f"{sum(map(len, cand.values()))} new pairs in {len(cand)} categories; "
          f"{sum(capped.values())} people-category pairs under {PEOPLE_VIEWS} views dropped", flush=True)
    if dry:
        for cid, ts in sorted(cand.items(), key=lambda kv: -len(kv[1]))[:40]:
            print(f"  {cid}: {len(ts)}")
        return 0

    FINDS.mkdir(parents=True, exist_ok=True)
    summary: dict[str, tuple[int, int, int, int]] = {}
    failed: list[str] = []

    def one(cid: str) -> None:
        ts = cand[cid]
        # The guess is the article's title without its disambiguator; the judge gives the usual name.
        guess = {t: re.sub(r" \([^)]*\)$", "", t) for t in ts}
        ev: dict[str, list[dict]] = {}
        for t in ts:
            url = "https://en.wikipedia.org/wiki/" + urllib.parse.quote(t.replace(" ", "_"))
            ev.setdefault(guess[t], []).append(PV.record(url, VIA, text=desc.get(t) or t))
        gs = list(dict.fromkeys(guess[t] for t in ts))
        scope_f = ROOT / "scripts/bank/scopes" / f"{cid}.md"
        prompt = texts[cid].splitlines()[0].removeprefix("# ")
        r = misses.triage(cid, prompt, [(g, 1) for g in gs], False, FINDS / f"{cid}.llm.log",
                          scope_f.read_text() if scope_f.exists() else "", evidence=ev)
        (FINDS / f"{cid}.triage.md").write_text(f"# Universe routing finds: {cid}\n\n" + "\n".join(r.report) + "\n")
        summary[cid] = (len(gs), r.added, r.unsure, r.aliased)
        print(f"  {cid}: {len(gs)} judged, {r.added} added, {r.unsure} unsure (added), {r.aliased} aliased",
              flush=True)

    def guarded(cid: str) -> None:
        try:
            one(cid)
        except llm.LLMError as e:
            failed.append(f"{cid}: {e}")
            print(f"  {cid}: FAILED {e}", flush=True)

    with concurrent.futures.ThreadPoolExecutor(3) as ex:  # each triage judges JUDGE_JOBS batches at once
        list(ex.map(guarded, sorted(cand, key=lambda c: -len(cand[c]))))
    misses.bank_index()
    rows = sorted(summary.items(), key=lambda kv: -(kv[1][1] + kv[1][2]))
    md = ["# Universe routing finds (2026-12-07)", "",
          f"route.py --all routed {len(uni)} articles; {sum(v[0] for v in summary.values())} new names judged in "
          f"{len(summary)} categories; **{sum(v[1] + v[2] for v in summary.values())} added to Inboxes** "
          f"({sum(v[2] for v in summary.values())} of them judge-unsure). People categories: "
          f"{sum(capped.values())} articles under {PEOPLE_VIEWS} monthly views dropped before judging "
          f"({', '.join(f'{c} {n}' for c, n in capped.most_common())}).", "",
          "| category | judged | added | unsure (added) | already playable under another name |", "|---|---|---|---|---|"]
    md += [f"| {c} | {j} | {a} | {u} | {al} |" for c, (j, a, u, al) in rows]
    if failed:
        md += ["", "## FAILED (rerun to retry)", "", *[f"- {f}" for f in failed]]
    (FINDS / "summary.md").write_text("\n".join(md) + "\n")
    print("\n".join(md[:3]))
    if failed:
        raise SystemExit(f"{len(failed)} categories FAILED:\n" + "\n".join(failed))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

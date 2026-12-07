"""Experiment (docs/research/proactive-coverage.md): route every universe article to one category with Jev.

  python3 -I scripts/research/coverage/label.py <category-id> [--depth 4] [--sample N] [--universe kernel-docs]

One Jev score question per article (0 not an answer, 1 borderline, 2 an accepted answer), with the article's
Wikipedia short description and the category's scope line. Cached in design/coverage/<id>/jev.json. --sample N
scores N random articles plus every bank answer found in the universe (the calibration).
"""
import concurrent.futures
import json
import pathlib
import random
import re
import sys
import time
import urllib.error

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import bankedit  # noqa: E402
import samename  # noqa: E402

LEVELS = ["Not an accepted answer to this prompt",
          "Borderline: related, or an answer only under a loose reading",
          "An accepted answer: a member of exactly what the prompt asks for"]
BATCH = 25


def bank_names(cid: str) -> tuple[str, str, set[str], set[str]]:
    path = bankedit.bank_files()[cid]
    text = path.read_text()
    prompt = text.splitlines()[0].removeprefix("# ").strip()
    scope = next(l[2:] for l in text.splitlines() if l.startswith("> "))
    b = bankedit.Bank(path)
    tiers = {n.lower() for _, e in b.tiered() for n in e.names}
    inbox = {n.lower() for e in b.inbox() for n in e.names}
    return prompt, scope, tiers, inbox


def universe(depth: int) -> dict[str, str]:
    desc = dict(l.split("\t", 1) for l in (ROOT / "design/coverage/shortdesc.tsv").read_text().splitlines())
    out = {}
    for l in (ROOT / "design/coverage/universe.tsv").read_text().splitlines():
        t, d, _ = l.split("\t")
        if int(d) <= depth:
            out[t] = desc.get(t, "")
    return out


def bare(title: str) -> str:
    return re.sub(r" \([^)]*\)$", "", title).lower()


def main() -> int:
    args = sys.argv[1:]
    cid = args[0]
    depth = int(args[args.index("--depth") + 1]) if "--depth" in args else 4
    sample = int(args[args.index("--sample") + 1]) if "--sample" in args else 0
    prompt, scope, tiers, inbox = bank_names(cid)
    slice_ = args[args.index("--universe") + 1] if "--universe" in args else "wikipedia"
    uni = universe(depth) if slice_ == "wikipedia" else dict(
        l.split("\t", 1) for l in (ROOT / f"design/coverage/{slice_}.tsv").read_text().splitlines())
    out = ROOT / "design/coverage" / cid
    out.mkdir(parents=True, exist_ok=True)
    cache_path = out / ("jev.json" if slice_ == "wikipedia" else f"jev-{slice_}.json")
    cache = json.loads(cache_path.read_text()) if cache_path.exists() else {}
    titles = sorted(uni)
    if sample:
        random.seed(1)
        known = [t for t in titles if bare(t) in tiers]
        titles = sorted(set(random.sample(titles, sample)) | set(known))
        print(f"calibration: {len(known)} bank answers found in the universe + {sample} random")
    todo = [t for t in titles if t not in cache]

    def one(chunk: list[str]) -> dict[str, float]:
        body = {"model": "jev-latest",
                "state": {"context": f"A computing-trivia game. Prompt: \"{prompt}\". The prompt accepts: {scope} "
                                     "Decide whether a Wikipedia article's subject would be an accepted answer."},
                "questions": {str(j): {"type": "score", "criteria": LEVELS,
                                       "instructions": f"Article: '{t}'" + (f" ({uni[t]})" if uni[t] else "")
                                                       + f". Is it an accepted answer to \"{prompt}\"?"}
                              for j, t in enumerate(chunk)}}
        for attempt in range(6):  # DNS/network blips: retry, then fail loudly
            try:
                ans = samename._post(body)["answers"]
                break
            except urllib.error.URLError:
                if attempt == 5:
                    raise
                time.sleep(10 * (attempt + 1))
        if set(ans) != {str(j) for j in range(len(chunk))}:
            raise RuntimeError(f"Jev answered {len(ans)} of {len(chunk)}")
        return {t: float(ans[str(j)]["score"]) for j, t in enumerate(chunk)}

    chunks = [todo[i:i + BATCH] for i in range(0, len(todo), BATCH)]
    print(f"{cid}: {len(titles)} articles, {len(todo)} to score in {len(chunks)} requests", flush=True)
    with concurrent.futures.ThreadPoolExecutor(12) as ex:
        for n, got in enumerate(ex.map(one, chunks)):
            cache.update(got)
            if n % 200 == 199:
                cache_path.write_text(json.dumps(cache, ensure_ascii=False))
                print(f"  {n + 1}/{len(chunks)}", flush=True)
    cache_path.write_text(json.dumps(cache, ensure_ascii=False))
    if sample:
        k = [cache[t] for t in titles if bare(t) in tiers]
        r = [cache[t] for t in titles if bare(t) not in tiers]
        for name, xs in (("bank answers", k), ("random articles", r)):
            print(f"{name}: n={len(xs)} >=1.0: {sum(x >= 1 for x in xs)} >=1.5: {sum(x >= 1.5 for x in xs)}")
        print("random >= 1.0:", sorted((round(cache[t], 2), t) for t in titles if bare(t) not in tiers and cache[t] >= 1)[-30:])
        print("bank < 1.0:", [t for t in titles if bare(t) in tiers and cache[t] < 1])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

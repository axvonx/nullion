"""Experiment (docs/research/proactive-coverage.md): type once, route everywhere. One Haiku call sees every approved
prompt (id, prompt, the start of its Accepts line) and 100 universe articles, and names the prompts each article
answers (usually none). Tested on a sample, not the universe:

  python3 -I scripts/research/coverage/route.py [--random 10000] [--jobs 6]
  python3 -I scripts/research/coverage/route.py --all [--jobs 8]   # the whole depth <= 4 universe (owner, 2026-12-07)

Sample = N random universe articles (depth <= 4) + the pilot's judged finds (design/coverage/<pilot>/judged.json)
+ 3,000 bank answers that name a universe article (the router's recall). Cached in design/coverage/route/routes.json.
"""
import concurrent.futures
import json
import pathlib
import random
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts/bank"))
import bankedit  # noqa: E402
import llm  # noqa: E402
import misses  # noqa: E402

OUT = ROOT / "design/coverage/route"
BATCH = 100


def approved() -> dict[str, tuple[str, str]]:
    out = {}
    for cid, p in sorted(bankedit.bank_files().items()):
        t = p.read_text()
        if "status: approved" in t[:400]:
            out[cid] = (t.splitlines()[0].removeprefix("# ").strip(), misses.accepts_line(t)[:110])
    return out


def sample(n: int) -> tuple[list[str], dict[str, str], dict[str, set[str]]]:
    desc = dict(l.split("\t", 1) for l in (ROOT / "design/coverage/shortdesc.tsv").read_text().splitlines())
    uni = [l.split("\t")[0] for l in (ROOT / "design/coverage/universe.tsv").read_text().splitlines()
           if int(l.split("\t")[1]) <= 4]
    random.seed(7)
    rand = set(random.sample(uni, n))
    by_key: dict[str, list[str]] = {}
    for t in uni:
        by_key.setdefault(misses.norm(re.sub(r" \([^)]*\)$", "", t)), []).append(t)
    known: dict[str, set[str]] = {}  # article -> categories whose tiers name it
    for cid in approved():
        b = bankedit.Bank(bankedit.bank_files()[cid])
        for _, e in b.tiered():
            for n in e.names:
                for t in by_key.get(misses.norm(n), []):
                    known.setdefault(t, set()).add(cid)
    pilot = set()
    for cid in ("memory-technology", "linux-tracing-tool"):
        for f in (OUT.parent / cid).glob("judged*.json"):
            pilot |= {t for t, v in json.loads(f.read_text()).items() if v["member"] and t in desc}
    known = {t: known[t] for t in random.Random(11).sample(sorted(known), min(3000, len(known)))}
    titles = sorted(rand | set(known) | pilot)
    json.dump({"random": sorted(rand), "pilot": sorted(pilot), "known": {t: sorted(c) for t, c in known.items()}},
              (OUT / "sample.json").open("w"))
    return titles, desc, known


def main() -> int:
    args = sys.argv[1:]
    n = int(args[args.index("--random") + 1]) if "--random" in args else 10000
    jobs = int(args[args.index("--jobs") + 1]) if "--jobs" in args else 6
    OUT.mkdir(parents=True, exist_ok=True)
    cats = approved()
    if "--all" in args:  # every universe article; sample.json (the experiment's record) is left as it is
        desc = dict(l.split("\t", 1) for l in (ROOT / "design/coverage/shortdesc.tsv").read_text().splitlines())
        titles = [l.split("\t")[0] for l in (ROOT / "design/coverage/universe.tsv").read_text().splitlines()
                  if int(l.split("\t")[1]) <= 4]
        known = {}
    else:
        titles, desc, known = sample(n)
    cache_p = OUT / "routes.json"
    cache = json.loads(cache_p.read_text()) if cache_p.exists() else {}
    todo = [t for t in titles if t not in cache]
    random.Random(3).shuffle(todo)  # mix known answers among random articles in every call
    menu = "\n".join(f"{cid}: {p} ({a})" for cid, (p, a) in cats.items())
    print(f"{len(titles)} sample articles ({len(known)} bank answers), {len(todo)} to route, "
          f"{len(cats)} prompts", flush=True)

    def one(chunk: list[str]) -> dict[str, list[str]]:
        items = "\n".join(f"{i}. {t}" + (f" — {desc[t]}" if desc.get(t) else "") for i, t in enumerate(chunk))
        ask = f"""A computing-trivia game has these prompts (id: prompt (what it accepts)):
{menu}

For each Wikipedia article below, list the ids of every prompt whose players could type the article's subject as a
correct answer (a real member of exactly what the prompt asks for). Most articles answer no prompt: omit them.
{items}

Reply with ONLY a JSON object mapping the article's number to its list of ids, e.g. {{"3": ["memory-technology"]}}."""

        def validate(o):
            if not isinstance(o, dict):
                raise ValueError("need a JSON object")
            for k, v in o.items():
                if not k.isdigit() or int(k) >= len(chunk):
                    raise ValueError(f"key {k!r} is not an article number 0-{len(chunk) - 1}")
                if not isinstance(v, list) or any(c not in cats for c in v):
                    raise ValueError(f"{k}: every id must be one of the listed prompt ids")
            return o
        got = llm.call("haiku", ask, validate, log=OUT / "route.llm.log")
        return {t: got.get(str(i), []) for i, t in enumerate(chunk)}

    chunks = [todo[i:i + BATCH] for i in range(0, len(todo), BATCH)]
    with concurrent.futures.ThreadPoolExecutor(jobs) as ex:
        for k, got in enumerate(ex.map(one, chunks)):
            cache.update(got)
            cache_p.write_text(json.dumps(cache, ensure_ascii=False))
            if k % 10 == 9:
                print(f"  {k + 1}/{len(chunks)}", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

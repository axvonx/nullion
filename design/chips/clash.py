#!/usr/bin/env python3
"""One-off (owner, 2026-12-14): Sonnet reads each category's ✗ chips against every accepted answer and names the
answers a chip rules out by meaning (chips.py's check only catches a chip phrase that IS an answer name).
  python3 -I design/chips/clash.py <repo> <out.json> [--jobs N]
Reads <repo>/bank (the bank the chips ship against). Writes {id: [{chip, answer, tier, why}]}."""
import json, pathlib, sys
from concurrent.futures import ThreadPoolExecutor
repo = pathlib.Path(sys.argv[1]).resolve(); out = pathlib.Path(sys.argv[2])
jobs = int(sys.argv[sys.argv.index("--jobs") + 1]) if "--jobs" in sys.argv else 6
sys.path.insert(0, str(repo / "scripts" / "bank"))
import bankedit as BE  # noqa: E402
import llm  # noqa: E402
chips = json.loads((repo / "bank" / "chips.json").read_text())
LOGS = out.parent / "clash-logs"; LOGS.mkdir(parents=True, exist_ok=True)

PROMPT = """A trivia game asks "{prompt}". Under the prompt it shows short "doesn't count" chips telling players what is OUT of scope:
{chips}

These are the answers the game ACCEPTS (one per line: answer | aliases :: tier):
{answers}

Find every accepted answer that a reasonable player would read one of the "doesn't count" chips as ruling out: the answer is plainly an instance of what the chip excludes (example: chip "compositors" vs accepted answer "Sway", a Wayland compositor). Only clear cases a player would notice; not stretches, not answers that merely relate to the chip's topic. Use the answer text exactly as given before the first " | ".

Reply with JSON only: {{"clashes": [{{"chip": "<chip text exactly>", "answer": "<answer exactly>", "why": "<under 15 words>"}}]}}. An empty list is a fine answer."""

def one(cid):
    c = chips[cid]
    if not c["out"]:
        return cid, []
    b = BE.Bank(BE.bank_file(cid))
    tier = {}
    lines = []
    for h, e in b.tiered():
        tier[e.name] = h
        lines.append(" | ".join(e.names[:3]) + f" :: {h}")
    def validate(obj):
        res = []
        for x in obj["clashes"]:
            if x["chip"] not in c["out"]:
                raise ValueError(f"chip {x['chip']!r} is not one of {c['out']}")
            if x["answer"] not in tier:
                raise ValueError(f"answer {x['answer']!r} is not an accepted answer's first name")
            res.append({"chip": x["chip"], "answer": x["answer"], "tier": tier[x["answer"]], "why": x["why"]})
        return res
    p = PROMPT.format(prompt=b.prompt, chips="\n".join(f"- {t}" for t in c["out"]), answers="\n".join(lines))
    return cid, llm.call("sonnet", p, validate, log=LOGS / f"{cid}.log")

ids = sorted(k for k, v in chips.items() if v["out"])
if "--only" in sys.argv: ids = sys.argv[sys.argv.index("--only") + 1].split(",")
done = json.loads(out.read_text()) if out.exists() else {}
todo = [i for i in ids if i not in done]
print(f"{len(ids)} categories with ✗ chips, {len(todo)} to do", flush=True)
with ThreadPoolExecutor(jobs) as ex:
    for cid, res in ex.map(one, todo):
        done[cid] = res
        out.write_text(json.dumps(done, indent=1, ensure_ascii=False) + "\n")
        print(f"{cid}: {len(res)}", flush=True)

"""Read what a sweep put in play once more, a category at a time, with every name in view.

  python3 -I scripts/bank/accepted-audit.py <id>... --since <commit> --out <name> [--jobs 4]    judge (writes no bank file)
  python3 -I scripts/bank/accepted-audit.py <id>... --out <name> --apply                         apply what it found

Why (2026-12-22): the Opus 5.6 sweep imported whole lists, and inbox-triage judges 40 lines at a time, so nobody saw
"Doc comment" and "Doc comments", or "Error set merge" and "Error set merging", side by side; and its reviewer put
Zig's @ceil out as a function while @sin, in another group, went in.
One Opus call per CHUNK new answers (tiered now, not at --since), beside the category's scope and every other answer
(or, past FULL answers, the ones that share a word), names only the wrong ones:
  out   not an answer under the scope -> design/inbox-rejected/<id>.md with the reason, off the tiers
  same  another form of one other answer -> merged into it as an alias; when that answer is a confirmed line, the name
        goes to the Inbox and the alias to design/aliases/inbox-triage-proposals.md (scripts propose, the owner applies)
Judging writes design/accepted-audit/<name>/<id>.json, to read before --apply. Only (auto) lines that are still as they
were judged move; the owner's picks and confirmed lines never do. An unparseable or invalid reply fails the category.
"""
import argparse
import concurrent.futures as cf
import json
import pathlib
import re
import subprocess
import sys
from datetime import datetime, timezone

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import llm  # noqa: E402
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

CHUNK = 200
FULL = 1200
OUT = REPO / "design" / "accepted-audit"
REJECTED = REPO / "design" / "inbox-rejected"
PROPOSALS = REPO / "design" / "aliases" / "inbox-triage-proposals.md"


def tiered_at(path: pathlib.Path, commit: str) -> set[str]:
    """Every name (aliases too) in the tiers at `commit`; empty for a category that did not exist yet."""
    rel = str(path.relative_to(REPO))
    if not subprocess.run(["git", "ls-tree", "--name-only", commit, "--", rel], cwd=REPO, capture_output=True, text=True,
                          check=True).stdout.strip():
        return set()
    text = subprocess.run(["git", "show", f"{commit}:{rel}"], cwd=REPO, capture_output=True, text=True, check=True).stdout
    return {BE.norm(n) for _, e in BE.Bank(path, text).tiered() for n in e.names}


def new_answers(bank: BE.Bank, before: set[str]) -> list[BE.Entry]:
    """The (auto) lines outside the owner's tiers with no name that was tiered before, sorted so like names meet."""
    return sorted((e for s, e in bank.tiered() if e.auto and s not in BE.OWNER and not {BE.norm(n) for n in e.names} & before),
                  key=lambda e: e.name.lower())


def words(name: str) -> set[str]:
    return {w[:5] for w in re.findall(r"[a-z0-9]+", name.lower()) if len(w) > 2}


def others(names: list[str], every: list[str]) -> list[str]:
    """The answers to compare against: all of them, or in a huge category those that share a word with the chunk."""
    if len(every) <= FULL:
        return every
    near = set().union(*(words(n) for n in names))
    return [n for n in every if words(n) & near][:FULL]


def flags(d, names: list[str], known: set[str]) -> list[dict]:
    """A reply's flags, checked: each names one line, and a "same" names another answer of the category."""
    fs = d.get("flags") if isinstance(d, dict) else None
    if not isinstance(fs, list):
        raise ValueError('expected {"flags": [...]}')
    out, seen = [], set()
    for f in fs:
        if not (isinstance(f, dict) and isinstance(f.get("n"), int) and 0 <= f["n"] < len(names) and f["n"] not in seen
                and f.get("v") in ("out", "same") and isinstance(f.get("why"), str) and f["why"].strip()):
            raise ValueError(f"bad flag {f!r}: needs n (a line number, once), v out|same, why")
        seen.add(f["n"])
        name = names[f["n"]]
        if f["v"] == "same" and (f.get("of") not in known or f["of"] == name):
            raise ValueError(f"flag {f!r}: \"of\" must be another answer, spelled exactly as listed")
        out.append({"name": name, "v": f["v"], "why": f["why"].strip(), **({"of": f["of"]} if f["v"] == "same" else {})})
    return out


def ask(cid: str, bank: BE.Bank, chunk: list[BE.Entry], every: list[str], log: pathlib.Path) -> list[dict]:
    names = [e.name for e in chunk]
    ref = others(names, every)
    listing = "\n".join(f"{i}. {n}" for i, n in enumerate(names))
    prompt = f"""You check answers for nullion, a computing-trivia game. Category prompt: "{bank.prompt}"; accepts: {bank.accepts or 'any named kind of it'}.
An import from whole lists added the numbered names below. Most are right. Name only the wrong ones:
- "out": clearly not an answer under the scope below: a kind of thing it excludes, a section heading or description
  rather than a name, or a different thing that a list happened to hold.
- "same": the same thing as ONE other answer, under another form (singular and plural, with and without its version,
  an abbreviation and its expansion, two spellings). Give that answer as "of", spelled exactly as listed. Related
  things, siblings, variants with their own name and things the scope counts separately are NOT the same. When two
  numbered names are the same thing, flag only one of them, the one players would type less.
Apply the scope's rules the same way to every name: if one member of a group is out, so are its equals.
Not knowing a name is never a reason to flag it: every one came from a list of such things. {P.RARE_IS_MEMBER}
{P.scope_block(cid)}
All answers in the category{' that share a word with these' if len(every) > FULL else ''}, for "same":
{' · '.join(ref)}

Names to check:
{listing}

Reply with only JSON: {{"flags": [{{"n": <line number>, "v": "out"|"same", "of": "<answer, for same only>", "why": "<at most 15 words>"}}, ...]}}, an empty list if all are right."""
    return llm.call("opus", prompt, lambda d: flags(d, names, set(every)), log=log)


def judge(cid: str, since: str, out: pathlib.Path) -> str:
    f = out / f"{cid}.json"
    if f.exists():
        return f"{cid}: already judged"
    path = P.bank_path(cid)
    bank = BE.Bank(path)
    new = new_answers(bank, tiered_at(path, since))
    every = [e.name for _, e in bank.tiered()]
    log = P.Run(cid).log("accepted-audit")
    got = [x for k in range(0, len(new), CHUNK) for x in ask(cid, bank, new[k:k + CHUNK], every, log)] if new else []
    f.write_text(json.dumps({"since": since, "new": len(new), "flags": got}, ensure_ascii=False, indent=1) + "\n")
    return f"{cid}: {len(new)} new, {sum(x['v'] == 'out' for x in got)} out, {sum(x['v'] == 'same' for x in got)} the same as another"


def settle(fs: list[dict]) -> list[dict]:
    """Flags in an order that can be applied: a "same" whose target is itself flagged follows it (a -> b -> c gives
    a -> c); one whose target is out is out too; two names that point at each other keep the first listed."""
    by = {f["name"]: f for f in fs}
    out = []
    for f in fs:
        if f["v"] == "same":
            seen, t = {f["name"]}, f["of"]
            while t in by and t not in seen and by[t]["v"] == "same":
                seen.add(t)
                t = by[t]["of"]
            if t in seen:  # a loop: its first listed name stays
                keep = next(x["name"] for x in fs if x["name"] in seen)
                if f["name"] == keep:
                    continue
                t = keep
            f = {**f, "of": t} if by.get(t, {}).get("v") != "out" else {**f, "v": "out", "why": f"same as {t}: {by[t]['why']}"}
        out.append(f)
    return out


def move(bank: BE.Bank, fs: list[dict]) -> tuple[list[str], list[str]]:
    """Apply settled flags to a bank. Returns the lines for the rejected file and the aliases to propose."""
    gone, proposed = [], []
    for f in fs:
        if f["v"] == "same" and bank.find(f["of"], "tiers")[1].auto:
            bank.merge(f["of"], f["name"])
        elif f["v"] == "same":
            PV.to_inbox(bank, f["name"], "accepted-audit.py (the same as a confirmed line)")
            proposed.append(f"{f['name']} -> {f['of']}")
    for f in fs:
        if f["v"] == "out":
            gone.append(f"{bank.remove(f['name']).line('Inbox')} — {f['why']}")
    return gone, proposed


def apply(cid: str, out: pathlib.Path) -> str:
    d = json.loads((out / f"{cid}.json").read_text())
    if d.get("applied"):
        return f"{cid}: already applied"
    fs = settle(d["flags"])
    gone: list[str] = []
    proposed: list[str] = []

    if fs:
        (gone, proposed), _ = BE.edit(cid, lambda bank: move(bank, fs), index=False)
    if gone:
        REJECTED.mkdir(parents=True, exist_ok=True)
        rf = REJECTED / f"{cid}.md"
        head = rf.read_text() if rf.exists() else f"# Rejected from the {cid} Inbox\n"
        rf.write_text(head.rstrip("\n") + f"\n\n## {datetime.now(timezone.utc):%Y-%m-%d}, taken out of play by accepted-audit.py\n\n"
                      + "\n".join(gone) + "\n")
    if proposed:
        now = f"{datetime.now(timezone.utc):%Y-%m-%d}"
        PROPOSALS.write_text(PROPOSALS.read_text().rstrip("\n") + f"\n\n## {cid} ({now}, accepted-audit)\n\n"
                             + "\n".join(f"- {x}" for x in proposed) + "\n")
    (out / f"{cid}.json").write_text(json.dumps({**d, "applied": True}, ensure_ascii=False, indent=1) + "\n")
    return f"{cid}: {len(gone)} out, {len(fs) - len(gone) - len(proposed)} merged, {len(proposed)} proposed for confirmed lines"


def main() -> None:
    ap = argparse.ArgumentParser(description=(__doc__ or "").split("\n\n")[0])
    ap.add_argument("ids", nargs="+")
    ap.add_argument("--since")
    ap.add_argument("--out", required=True)
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--jobs", type=int, default=4)
    a = ap.parse_args()
    out = OUT / a.out
    out.mkdir(parents=True, exist_ok=True)
    if a.apply:
        for cid in a.ids:
            print(apply(cid, out), flush=True)
        return
    if not a.since:
        ap.error("judging needs --since <commit>")
    failed = []
    with cf.ThreadPoolExecutor(a.jobs) as ex:
        jobs = {ex.submit(judge, cid, a.since, out): cid for cid in a.ids}
        for j in cf.as_completed(jobs):
            try:
                print(j.result(), flush=True)
            except Exception as e:  # reported and counted below; the other categories still run
                failed.append(jobs[j])
                print(f"{jobs[j]}: FAILED: {type(e).__name__}: {e}", flush=True)
    if failed:
        sys.exit(f"FAILED: {', '.join(failed)}")


if __name__ == "__main__":
    main()

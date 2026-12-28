#!/usr/bin/env python3
"""Second look at guesses one category's rule turned away while a close sibling accepts them. No model calls here.

Usage: python3 -I scripts/bank/reroute.py <run name>
       python3 -I scripts/bank/align-misaligned.py design/align/<run name> --dry-run

Why (owner, 2026-12-27): "Difference Engine" was out for "Name a calculator" and in for "Name an analog computer". The
vet's judge had seen the guess and written "scope-out", and nothing read that verdict again: a rule Claude wrote was
taken as settled by the next Claude. The sign that such a rule may be wrong is a sibling: a category sharing many
answers with this one, which takes the guess.

A guess becomes a row when the newest vet of an approved category judged it `scope-out`, the game's matcher still
rejects it there, and an approved category accepts it that shares at least MIN_SHARED answers with this one and
MIN_PART of the smaller of the two. Rows go to design/align/<run name>/<id>.json in the shape align-misaligned.py reads,
which judges each (alias, widen, subtitle, redirect). Always use its --dry-run and give the owner the list to veto.
"""
import collections
import json
import pathlib
import sys
import tempfile

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import align as AL  # noqa: E402  # pyright: ignore[reportMissingImports]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]

VETS = ["2026-12-05", "drafts", "2026-12-25-sweep-82"]  # oldest first: a later vet of a category replaces an earlier
MIN_SHARED = 5
MIN_PART = 0.10


def shared(a: list[set[str]], b: set[str]) -> int:
    """How many of a's answers b also takes, under any of their names."""
    return sum(1 for keys in a if keys & b)


def sibling(cid: str, key: str, answers: dict[str, list[set[str]]], keys: dict[str, set[str]]) -> tuple[str, int] | None:
    """The category closest to `cid` that takes `key`, and how many answers they share; None when none is close."""
    best = max(((shared(answers[cid], keys[s]), s) for s in keys if s != cid and key in keys[s]), default=None)
    if best is None or best[0] < MIN_SHARED or best[0] / min(len(answers[cid]), len(answers[best[1]])) < MIN_PART:
        return None
    return best[1], best[0]


def scope_outs(approved: set[str]) -> dict[str, list[dict]]:
    out: dict[str, list[dict]] = {}
    for vet in VETS:
        files = sorted((REPO / "design" / "vet" / vet / "judge").glob("*.json"))
        if not files:
            raise SystemExit(f"design/vet/{vet}/judge holds no verdicts")
        for f in files:
            if f.stem not in approved:
                continue
            players = json.loads((f.parent.parent / "read" / f.name).read_text())["players"]
            said = collections.Counter(k for p in players for k in {BE.game_key(a) for a in p["answers"]})
            out[f.stem] = [{"guess": r["guess"], "why": r["why"], "players": said[BE.game_key(r["guess"])]}
                           for r in json.loads(f.read_text())["rejected"] if r["verdict"] == "scope-out"]
    return out


def main() -> None:
    if len(sys.argv) != 2 or sys.argv[1].startswith("-"):
        raise SystemExit(__doc__)
    run = REPO / "design" / "align" / sys.argv[1]
    files = BE.bank_files()
    parsed = {cid: P.parse_bank(f) for cid, f in files.items()}
    approved = {cid for cid, b in parsed.items() if b["status"] == "approved"}
    answers = {cid: [{BE.game_key(n) for n in e.names} for _, e in BE.Bank(files[cid]).tiered()] for cid in approved}
    keys = {cid: set().union(*a) for cid, a in answers.items()}
    outs = scope_outs(approved)
    run.mkdir(parents=True)
    with tempfile.TemporaryDirectory() as tmp:
        now = AL.match({c: sorted({r["guess"] for r in rs}) for c, rs in outs.items() if rs}, pathlib.Path(tmp))
    subs = json.loads((REPO / "bank" / "subtitles.json").read_text())
    n = 0
    for cid, rs in sorted(outs.items()):
        rows = []
        for r in rs:
            s = sibling(cid, BE.game_key(r["guess"]), answers, keys) if now[cid][r["guess"]] == "rejected" else None
            if s:
                rows.append({"guess": r["guess"], "from": ["vet"], "class": "misaligned", "clause": r["why"],
                             "cost": 2 if r["players"] >= 2 else 0, "sibling": s[0], "shared": s[1]})
        if rows:
            n += len(rows)
            (run / f"{cid}.json").write_text(json.dumps({"id": cid, "prompt": parsed[cid]["prompt"], "subtitle": subs.get(cid),
                                                         "rows": rows}, indent=1, ensure_ascii=False) + "\n")
            print(f"{cid}: " + ", ".join(f"{r['guess']} ({r['sibling']}, {r['shared']})" for r in rows))
    print(f"{sum(map(len, outs.values()))} scope-outs, {n} rows in {len(list(run.glob('*.json')))} files -> {run.relative_to(REPO)}")


if __name__ == "__main__":
    main()

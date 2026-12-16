#!/usr/bin/env python3
"""Endless pacing simulation: player profiles x frame multiplier x heart rules -> time to the kernel and the rings.

Usage: python3 -I scripts/endless-sim.py [--runs N]   (defaults: the game's settings, 2000 runs, seed 1)

Owner's targets (2026-11-27): a good player reaches the kernel in about 5 minutes, the rings in about 15, and about
10% of good runs reach the Landauer limit (since 2026-12-06: a strong player sometimes does); the scale eases off
smoothly with depth (no step).
Model, per prompt: 3 s reading, the profile's answer time, 6 s of dive / reveal / Unwind; a timeout costs the full
watchdog (endlessAnswerMs at that depth) and a heart. Accepted answers land on a tier from the profile's mix and push
`tier frames x k`. Hearts: start 3, max 3; a Bit Flip restores one; every `refill` frames earned restores one.
A run ends when the hearts run out or at the bottom (the Landauer limit).
The profiles are guesses (no play data yet): the table is for choosing k and refill, not a measurement.

Prompts (2026-12-06): drawn like the game (src/core/pool-draw.ts with ENDLESS_POOL in src/core/modes.ts, mirrored in
STRETCHES and draw() below: keep them in step) from the approved categories in bank/index.md and their entry levels
in bank/entry.md. A prompt is missed with MISS_BY_ENTRY[entry] x the profile's miss factor (owner, 2026-12-06: these
per-entry rates are the stated assumption until play data exists; the old flat rate was 6% for a good player).
`--uniform` draws the old way (every approved category alike), for comparison.

Retune (owner, 2026-12-15; docs/decisions.md round 2 (12)): the deep pull (+30 to k, linear from the rings to the
bottom; Smooth's `pull`), a heart every 300 frames, and the easier deep draw (STRETCHES from the rings down). With
`--runs 300` the default row reads: good kernel 5.4 min, rings 14.0 min (36%), bottom 10%; strong bottom 65%;
casual bottom 0%.
"""
import pathlib
import random
import re
import statistics
import sys

FRAMES = {"obo": 1, "womm": 1, "npe": 2, "leak": 3, "race": 5, "heis": 8, "bitflip": 13}
# Chance of blanking on a prompt at each entry level (bank/entry.md: 1 anyone .. 5 deep internals), for a good player.
MISS_BY_ENTRY = {1: 0.02, 2: 0.05, 3: 0.12, 4: 0.35, 5: 0.60}
PROFILES = {
    # name: (answer seconds, miss factor on MISS_BY_ENTRY, tier mix of accepted answers)
    "casual": (14, 1.5, {"obo": .45, "womm": .15, "npe": .25, "leak": .10, "race": .04, "heis": .008, "bitflip": .002}),
    "good": (10, 1.0, {"obo": .30, "womm": .15, "npe": .28, "leak": .15, "race": .08, "heis": .035, "bitflip": .005}),
    "strong": (7, 0.6, {"obo": .18, "womm": .12, "npe": .27, "leak": .20, "race": .14, "heis": .08, "bitflip": .01}),
}
KERNEL, RINGS, BOTTOM = 705, 1325, 2500  # System call entry; Virtual devices (the rings); Landauer
READ_S, SHOW_S = 3, 6
CAP_S = 3 * 3600


def answer_ms(depth: float) -> float:
    return 30 if depth < 605 else 25 if depth < 1325 else 20 if depth < 2030 else 16


ROOT = pathlib.Path(__file__).resolve().parent.parent


# topicOf (src/data/bank.ts): hardware-security-history's history and people clusters draw as their own topic.
HISTORY_CLUSTERS = {"people-in-computing", "vintage-computers-and-companies", "gaming-and-consumer-gadgets", "ai-and-machine-learning"}


def load_pool():
    """(id, topic, entry) for every approved category."""
    entry, cluster = {}, {}
    for line in (ROOT / "bank/entry.md").read_text().splitlines():
        m = re.match(r"\| ([a-z0-9-]+) \| (\d) \|", line)
        if m:
            entry[m[1]] = int(m[2])
    for line in (ROOT / "bank/clusters.md").read_text().splitlines():
        m = re.match(r"\| ([a-z0-9-]+) \| ([a-z0-9-]+) \|", line)
        if m:
            cluster[m[1]] = m[2]
    pool = []
    for line in (ROOT / "bank/index.md").read_text().splitlines():
        cells = [c.strip() for c in line.split("|")]
        if len(cells) > 5 and cells[4] == "approved":
            if cells[1] not in entry:
                raise SystemExit(f"bank/entry.md has no entry level for approved category {cells[1]}")
            topic = "computing-history" if cells[3] == "hardware-security-history" and cluster.get(cells[1]) in HISTORY_CLUSTERS else cells[3]
            pool.append((cells[1], topic, entry[cells[1]]))
    return pool


# ENDLESS_POOL (src/core/modes.ts): (from depth, home domain, max entry, target entry); the depths are Endless layers'.
HOME_SHARE = 0.55
STRETCHES = [
    (0, "everyday-computing", 2, 1),
    (190, "languages-tools", 3, 2),
    (605, "os-systems", 3, 2.5),
    (705, "os-systems", 4, 3),
    (1035, "hardware-security-history", 4, 3.5),
    (1325, "hardware-security-history", 4, 3.5),
    (2030, "hardware-security-history", 5, 4),
]
UNIFORM = "--uniform" in sys.argv


def draw(pool, depth, recent, rng):
    """drawPooled (src/core/pool-draw.ts): an entry ceiling and target by depth, the home domain HOME_SHARE of the time."""
    if UNIFORM:
        fresh = [c for c in pool if c[0] not in recent]
        return rng.choice(fresh or pool)
    _, home, ceiling, target = [s for s in STRETCHES if depth >= s[0]][-1]
    eligible = [c for c in pool if c[2] <= ceiling]
    fresh = [c for c in eligible if c[0] not in recent]
    if not fresh:
        return min(eligible, key=lambda c: recent.index(c[0]))
    at_home = [c for c in fresh if c[1] == home]
    away = [c for c in fresh if c[1] != home]
    if at_home and (not away or rng.random() < HOME_SHARE):
        cands = at_home
    else:
        d = rng.choice(sorted({c[1] for c in away}))
        cands = [c for c in away if c[1] == d]
    return rng.choices(cands, [2 ** -abs(c[2] - target) for c in cands])[0]


POOL = load_pool()
COOLDOWN = max(1, int(len(POOL) * 0.6))


def run(profile, k, refill: int | None, rng: random.Random):
    ans_s, miss_factor, mix = profile
    recent: list[str] = []
    tiers, weights = list(mix), list(mix.values())
    depth = t = 0.0
    hearts, earned_since = 3, 0.0
    t_kernel = t_rings = None
    while hearts > 0 and t < CAP_S and depth < BOTTOM:
        cat = draw(POOL, depth, recent, rng)
        recent = (recent + [cat[0]])[-COOLDOWN:]
        if rng.random() < min(1.0, MISS_BY_ENTRY[cat[2]] * miss_factor):
            t += READ_S + answer_ms(depth)
            hearts -= 1
            continue
        tier = rng.choices(tiers, weights)[0]
        push = round(FRAMES[tier] * (k(depth) if callable(k) else k))
        depth += push
        t += READ_S + ans_s + SHOW_S
        if tier == "bitflip":
            hearts = min(3, hearts + 1)
        if refill:
            earned_since += push
            while earned_since >= refill:
                earned_since -= refill
                hearts = min(3, hearts + 1)
        if t_kernel is None and depth >= KERNEL:
            t_kernel = t
        if t_rings is None and depth >= RINGS:
            t_rings = t
    return depth, t, t_kernel, t_rings


def summarize(name, k, refill, n, seed=1):
    rng = random.Random(seed)
    rs = [run(PROFILES[name], k, refill, rng) for _ in range(n)]
    depth = statistics.median(r[0] for r in rs)
    mins = statistics.median(r[1] for r in rs) / 60
    kern = [r[2] for r in rs if r[2] is not None]
    ring = [r[3] for r in rs if r[3] is not None]
    bottom = sum(1 for r in rs if r[0] >= BOTTOM) / n
    fmt = lambda xs: f"{statistics.median(xs) / 60:5.1f}m ({len(xs) / n:4.0%})" if xs else "   never     "
    kl = getattr(k, "label", k)
    return f"{name:7} k={kl:<7} refill={str(refill):5} | run {mins:5.1f}m, depth {depth:6.0f} | kernel {fmt(kern)} | rings {fmt(ring)} | bottom {bottom:4.0%}"


class Smooth:
    """The shipped scale (src/core/modes.ts endlessScale / ENDLESS_FRAME_CURVE): k0 / (1 + depth / D), never below the
    tier's own frames, plus the deep pull: 0 at the rings rising linearly to `pull` at the bottom."""

    def __init__(self, k0: float, d: float, pull: float = 0):
        self.k0, self.d, self.pull = k0, d, pull
        self.label = f"{k0:g}/(1+d/{d:g})" + (f"+{pull:g}deep" if pull else "")

    def __call__(self, depth: float) -> float:
        deep = self.pull * min(1.0, max(0.0, (depth - RINGS) / (BOTTOM - RINGS)))
        return max(1.0, self.k0 / (1 + depth / self.d)) + deep


def main():
    n = int(sys.argv[sys.argv.index("--runs") + 1]) if "--runs" in sys.argv else 2000
    # Defaults: the game's ENDLESS_FRAME_CURVE and ENDLESS_HEART_REFILL_FRAMES (src/core/modes.ts): keep them in step.
    ks = [1, 15, 20] if "--all" in sys.argv else [Smooth(38, 400, pull=30)]
    refills = (None, 100, 150, 250) if "--all" in sys.argv else (300,)
    for k in ks:
        for refill in refills:
            for name in PROFILES:
                print(summarize(name, k, refill, n))
        print()


if __name__ == "__main__":
    main()

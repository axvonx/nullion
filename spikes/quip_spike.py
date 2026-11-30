#!/usr/bin/env python3
"""
Untracked offline spike for Nullion's dynamic reveal quip engine.

Pure stdlib Python, structured as a deterministic reducer:
    step(state, telemetry) -> (next_state, Decision)

so once the formulas, weights, cooldowns, and prose feel right, porting to
TypeScript (`src/ui/quip-engine.ts`) is a direct 1-to-1 translation.

Usage:
    python3 spikes/quip_spike.py                 # run all 18 simulated personas & print transcripts + summary
    python3 spikes/quip_spike.py --summary       # print diagnostic summary table only
    python3 spikes/quip_spike.py --export-golden spikes/golden_fixtures.json
"""

from __future__ import annotations

import argparse
import dataclasses
from dataclasses import dataclass, field
import hashlib
import json
import math
from typing import Any


# ---------------------------------------------------------------------------
# Constants & Tier Definitions
# ---------------------------------------------------------------------------

TIER_RANK: dict[str, int] = {
    "timeout": 0,
    "off-by-one": 1,
    "womm": 1,
    "npe": 2,
    "leak": 3,
    "race": 4,
    "heisenbug": 5,
    "bitflip": 6,
}

TIER_FRAMES: dict[str, int] = {
    "timeout": 0,
    "off-by-one": 1,
    "womm": 1,
    "npe": 2,
    "leak": 3,
    "race": 5,
    "heisenbug": 8,
    "bitflip": 13,
}

RARE_TIERS = {"race", "heisenbug", "bitflip"}
SHALLOW_TIERS = {"off-by-one", "womm"}


def clamp(v: float, lo: float, hi: float) -> float:
    return lo if v < lo else (hi if v > hi else v)


def seeded_float(seed: int, round_idx: int, salt: str) -> float:
    """Deterministic [0, 1) float from (seed, round, salt) for reproducible sampling."""
    h = hashlib.sha256(f"{seed}:{round_idx}:{salt}".encode("utf-8")).digest()
    return int.from_bytes(h[:8], "big") / float(1 << 64)


def seeded_pick(items: list[str], seed: int, round_idx: int, salt: str, used: set[str]) -> str:
    fresh = [x for x in items if x not in used]
    pool = fresh if fresh else items
    idx = int(seeded_float(seed, round_idx, salt) * len(pool)) % len(pool)
    return pool[idx]


# ---------------------------------------------------------------------------
# Telemetry Input & Run State
# ---------------------------------------------------------------------------

@dataclass(frozen=True)
class RoundTelemetry:
    round_idx: int
    tier: str
    layer: str = "Kernel"
    answer_sec: float = 10.0
    timer_sec: float = 25.0
    semantic_rejects: int = 0       # excludes Levenshtein <= 2 typos & autocorrect
    typo_confirmations: int = 0     # autocorrect confirmations this round
    autocorrect_saved: bool = False # final accepted answer came from autocorrect
    hint_probe: bool = False        # 2 short <=3-char junk guesses in <4s before pause+hit
    duplicate_attempts: int = 0     # already-on-stack guesses this round
    keystrokes: int = 8             # 0 on idle timeout
    ttfk_sec: float = 3.0           # time to first keystroke
    watchdog_committed: bool = False  # watchdog auto-submitted draft and it scored
    deleted_better_tier: bool = False  # cleared >=4-char draft matching higher tier
    tab_away_sec: float = 0.0       # active-window visibilitychange away duration
    typed_before_away_frac: float = 0.0
    pasted: bool = False
    prop_clicks_prev_reveal: int = 0
    hide_toggles_prev_reveal: int = 0
    # Endless-specific
    hearts_before: int = 3
    hearts_after: int = 3
    passed_personal_best: bool = False
    crossed_milestone: str | None = None  # 'ring-2' | 'uarch' | 'landauer'
    # Cross-session (Round 0 only)
    revenge_run: bool = False
    daily_streak: int = 0
    return_gap_days: int = 0


@dataclass
class DimTracker:
    """Adaptive-horizon history recompute + frozen pre-break anchor for one continuous dimension."""
    n: int = 0
    history: list[float] = field(default_factory=list)
    era_start: int = 0
    u_fast: float = 0.5
    u_slow: float = 0.5
    v_slow: float = 0.0
    # Frozen pre-break anchor
    c_anc: float = 0.0
    u_anc: float = 0.5
    sig_anc: float = 0.15
    break_streak: int = 0
    # For one-sided oscillation (MASD)
    ewma_jump: float = 0.0
    # Endless long-run baseline (first 10 rounds)
    first10_sum: float = 0.0
    first10_n: int = 0
    # Timeout staleness decay (Depth only)
    consec_masked: int = 0

    @property
    def sig_slow(self) -> float:
        return math.sqrt(max(0.0, self.v_slow))

    @property
    def era_n(self) -> int:
        return len(self.history) - self.era_start


@dataclass
class RunState:
    mode: str = "daily"  # 'daily' | 'endless'
    seed: int = 42
    rounds_seen: int = 0

    depth: DimTracker = field(default_factory=DimTracker)
    fuzzer: DimTracker = field(default_factory=DimTracker)
    womm: DimTracker = field(default_factory=DimTracker)
    tempo: DimTracker = field(default_factory=DimTracker)
    idle_skip: DimTracker = field(default_factory=DimTracker)

    # Usage & cooldown tracking (rolling 12-round fire history)
    fire_history: dict[str, list[int]] = field(default_factory=dict)
    last_fired_round: dict[str, int] = field(default_factory=dict)
    used_lines: set[str] = field(default_factory=set)
    last_frame: str = ""
    one_offs_fired: set[str] = field(default_factory=set)
    last_one_off_round: int = -99
    mid_run_one_offs_count: int = 0
    milestones_fired: set[str] = field(default_factory=set)

    # Cross-round counters for guarded One-Offs
    total_autocorrects: int = 0
    total_duplicates: int = 0
    prev_round_timeout: bool = False
    prev_round_heart_loss: bool = False
    away_rare_rounds: int = 0
    away_or_paste_ranks: list[int] = field(default_factory=list)
    normal_ranks: list[int] = field(default_factory=list)
    brink_ranks: list[int] = field(default_factory=list)
    safe_heart_ranks: list[int] = field(default_factory=list)


@dataclass
class Candidate:
    key: str
    dim: str
    kind: str  # 'neutral' | 'dim' | 'pair' | 'stakes' | 'milestone' | 'one-off'
    confidence: float
    base_priority: float
    effective_weight: float
    frame: str = "single"
    note: str = ""


@dataclass
class Decision:
    round_idx: int
    tier: str
    chosen_key: str
    kind: str
    quip: str
    char_len: int
    confidence: float
    suppressed: list[str] = field(default_factory=list)
    top_candidates: list[tuple[str, float, float]] = field(default_factory=list)


# ---------------------------------------------------------------------------
# Prose Pools (mirrors future writing/reveal.md, all <= 60 chars, no '!')
# ---------------------------------------------------------------------------

NEUTRAL_QUIPS: dict[str, list[str]] = {
    "off-by-one": [
        "First thing on everyone’s mind.",
        "Counts, and almost everyone said it.",
        "Right at the top of the list.",
        "Hard to miss. Easy to guess.",
        "The default answer for a reason.",
    ],
    "womm": [
        "Felt obscure. Half the room picked it.",
        "Everyone’s favorite “secret” answer.",
        "Clever, and somehow still crowded.",
        "A niche pick that isn’t niche anymore.",
        "Reproduced locally by almost everyone.",
    ],
    "npe": [
        "A step past the obvious.",
        "Common enough, though not first to mind.",
        "Past the front row, still well known.",
        "A familiar name, just slightly buried.",
        "You skipped the headline and grabbed this.",
    ],
    "leak": [
        "Most players walked right past this one.",
        "Quietly sitting below the surface.",
        "Fewer people think to look here.",
        "Starting to thin out down here.",
        "Not many reached this far back.",
    ],
    "race": [
        "Hard to reproduce. Few players landed here.",
        "Now you’re pulling from the back shelf.",
        "Rare timing. Almost nobody grabs this.",
        "Only a handful of players remember this.",
        "Blink and you’d have missed it.",
    ],
    "heisenbug": [
        "Usually disappears the second you think of it.",
        "A deep cut. Almost everyone misses this.",
        "That one hides from nearly everyone.",
        "You weren’t supposed to spot that.",
        "Barely on the map, and you still found it.",
    ],
    "bitflip": [
        "Cosmic ray territory. Almost nobody finds this.",
        "One stray particle in a million guesses.",
        "The rarest answer on the board. You found it.",
        "Statistically unlikely, yet here you are.",
        "Nobody expects anyone to type that.",
    ],
    "timeout": [
        "No answer, so no frames this round.",
    ],
}

DIM_QUIPS: dict[str, list[str]] = {
    # Depth
    "shallow": [
        "Still sightseeing near the surface.",
        "Holding steady in the shallow end.",
        "Staying comfortably close to {layer}.",
        "One frame at a time up here.",
    ],
    "deep": [
        "Right through {layer} without blinking.",
        "Living down in the deep end of the stack.",
        "Consistently pulling from the bottom shelf.",
        "Another deep cut. Not slowing down.",
    ],
    "break-up": [
        "Quiet all stack, then you pull that.",
        "Out of nowhere, straight into {layer}.",
        "Broke off the surface in one jump.",
        "Sharp recovery. Straight down the stack.",
    ],
    "break-down": [
        "Peak frame early, steady decay to exit.",
        "Back toward the surface after all that digging.",
        "Losing depth after a strong stretch.",
        "Taking a breather after the deep end.",
    ],
    # Input Discipline
    "fuzzer": [
        "Threw inputs at the parser until one stuck.",
        "Brute-forcing the prompt one guess at a time.",
        "Noisy input stream. Something finally matched.",
    ],
    "womm-habit": [
        "Works on your machine. Nowhere else.",
        "Committed to the cliché picks this run.",
        "Collected another WOMM. Testing the glitch shader.",
    ],
    "cleaned-up": [
        "Stopped fuzzing. Found a clean symbol.",
        "Noise cleared. First-try match.",
    ],
    # Clock Tempo
    "reflexive": [
        "Muscle memory beat the parser.",
        "Zero hesitation on the keyboard.",
        "Snap-locking prompts before the clock moves.",
    ],
    "clock-rider": [
        "Milking every last tick on the watchdog.",
        "Consistently cutting it close on the clock.",
        "No rush. The watchdog can wait.",
    ],
    "idle-skipper": [
        "Skipped that branch. Zero keystrokes.",
        "Hands off the keyboard on that one.",
    ],
    # Swinginess
    "oscillating": [
        "No stable depth. Just alternating extremes.",
        "Feast or famine across this stack.",
        "Swinging from surface to basement and back.",
    ],
}

# Curated high-comedy 2-dimension compositional pairs (Process -> Outcome, <= 60 chars)
CURATED_PAIRS: dict[tuple[str, str], list[tuple[str, str]]] = {
    ("fuzzer", "deep"): [
        ("parallel", "Still spamming inputs. Still unwinding far."),
        ("pivot", "Spammed the parser, yet still landed deep."),
    ],
    ("fuzzer", "shallow"): [
        ("parallel", "Still spamming inputs. Still dropping one frame."),
        ("pair", "Threw guesses at it. Still took the default."),
    ],
    ("clock-rider", "shallow"): [
        ("pair", "Burned the whole clock. Still took the default."),
        ("parallel", "Still hugging the clock. Still dropping one frame."),
    ],
    ("clock-rider", "deep"): [
        ("pair", "Took every second. Found the deep symbol."),
        ("pivot", "Burned the clock, yet landed in {layer}."),
    ],
    ("reflexive", "shallow"): [
        ("parallel", "Still locking fast. Still hugging the surface."),
        ("pair", "Instant submit. One frame down."),
    ],
    ("reflexive", "deep"): [
        ("pair", "No hesitation. Straight into {layer}."),
        ("parallel", "Still twitch-locking. Still unwinding deep."),
    ],
    ("womm-habit", "break-up"): [
        ("pivot", "Leaned on WOMM all stack, then pulled a real cut."),
    ],
}

STAKES_QUIPS: dict[str, list[str]] = {
    "brink": [
        "One heart left. Still refusing to segfault.",
        "Down to the last heart. Watch the clock.",
    ],
    "healed": [
        "Bit Flip patched a heart back in.",
        "Cosmic ray bought you another heart.",
    ],
    "new-best": [
        "Deeper than you’ve ever been.",
        "New personal depth record on this run.",
    ],
    "milestone-ring-2": [
        "Below the hypervisor. Time stops down here.",
        "Entered Ring -2. The OS is frozen above you.",
    ],
    "milestone-uarch": [
        "Past the firmware, into branch predictors.",
        "Inside microarchitecture. Bare metal ahead.",
    ],
    "milestone-landauer": [
        "Thermodynamic floor. One bit at a time.",
        "Landauer’s limit. Nowhere deeper to go.",
    ],
}

ONE_OFF_QUIPS: dict[str, list[str]] = {
    "deleted-better": [
        "Had a deeper symbol. Backspaced out of it.",
        "Typed a rarer answer, then talked yourself out.",
    ],
    "hint-baiter": [
        "Paid the two-guess toll for the hint.",
        "Two probe inputs to unlock the hint. Clean.",
    ],
    "autocorrect-rescue": [
        "Saved by fuzzy matching. Barely.",
        "The parser is doing heavy lifting today.",
    ],
    "duplicate-freeze": [
        "Still on the stack from earlier.",
        "Tried to push a frame that’s already there.",
    ],
    "sub-2s-sniper": [
        "Sub-two-second submit. Either genius or cached.",
        "Under two seconds for a rare cut.",
    ],
    "watchdog-commit": [
        "Watchdog flushed the buffer. It compiled.",
        "Committed by timeout. Still valid.",
        "The watchdog hit Enter for you.",
    ],
    "dead-air-huddle": [
        "Long silence, then straight to the answer.",
        "Quiet for most of the clock, then a clean hit.",
    ],
    "clutch-mode": [
        "Coasts on three hearts. Hunts Bit Flips on one.",
        "One heart left seems to sharpen your aim.",
    ],
    "priorities": [
        "Lost a heart, cataloged a prop. Priorities.",
        "Ignoring the stack trace to poke the scenery.",
    ],
    "curtain-peeker": [
        "The stack does not change when you blink.",
        "Toggled the veil repeatedly. Still the same stack.",
    ],
    "phoning-a-friend": [
        "Context switch detected. Convenient timing.",
        "External lookup returned a rare symbol.",
        "Left the tab. Came back with a rare pick.",
    ],
}


# ---------------------------------------------------------------------------
# Math Core: Mode-Aware Alphas, Weibull Ramp, Dual-EWMA + Pre-Break Anchor
# ---------------------------------------------------------------------------

def mode_params(mode: str) -> dict[str, float]:
    if mode == "daily":
        return {
            "h_slow_min": 2.5, "h_slow_max": 4.5, "h_slow_slope": 0.35,
            "h_fast_min": 1.8, "h_fast_max": 1.8, "h_fast_slope": 0.0,
            "h_jump_min": 2.5, "h_jump_max": 4.0, "h_jump_slope": 0.25,
            "tau": 1.15, "dim_cd": 2, "brk_cd": 2, "one_off_gap": 99, "neutral_w": 0.16,
        }
    return {
        "h_slow_min": 2.5, "h_slow_max": 11.0, "h_slow_slope": 0.35,
        "h_fast_min": 1.8, "h_fast_max": 3.5, "h_fast_slope": 0.05,
        "h_jump_min": 2.5, "h_jump_max": 7.0, "h_jump_slope": 0.25,
        "tau": 1.6, "dim_cd": 3, "brk_cd": 4, "one_off_gap": 5, "neutral_w": 0.34,
    }


def weibull_ramp(n_obs: int, tau: float) -> float:
    r = n_obs - 1
    if r <= 0:
        return 0.0
    return 1.0 - math.exp(-((r / tau) ** 1.5))


def stability(sig: float, ref: float = 0.22) -> float:
    return 1.0 / (1.0 + (sig / ref) ** 2)


def _exp_mean_var(vals: list[float], alpha: float) -> tuple[float, float]:
    m = len(vals)
    if m == 0:
        return 0.5, 0.0
    if m == 1:
        return vals[0], 0.0
    decay = 1.0 - alpha
    w_sum = 0.0
    u_sum = 0.0
    weights: list[float] = []
    for i, v in enumerate(vals):
        w = decay ** (m - 1 - i)
        weights.append(w)
        w_sum += w
        u_sum += w * v
    mean = u_sum / w_sum
    var = sum(w * (v - mean) ** 2 for w, v in zip(weights, vals)) / w_sum
    return mean, var


def recompute_tracker(tr: DimTracker, p: dict[str, float]) -> None:
    vals = tr.history[tr.era_start:]
    m = len(vals)
    if m == 0:
        return
    h_slow = clamp(2.0 + p["h_slow_slope"] * m, p["h_slow_min"], p["h_slow_max"])
    h_fast = clamp(1.8 + p["h_fast_slope"] * m, p["h_fast_min"], p["h_fast_max"])
    h_jump = clamp(2.0 + p["h_jump_slope"] * m, p["h_jump_min"], p["h_jump_max"])
    a_slow = 2.0 / (h_slow + 1.0)
    a_fast = 2.0 / (h_fast + 1.0)
    a_jump = 2.0 / (h_jump + 1.0)
    tr.u_slow, tr.v_slow = _exp_mean_var(vals, a_slow)
    tr.u_fast, _ = _exp_mean_var(vals, a_fast)
    if m >= 2:
        jumps = [abs(vals[i] - vals[i - 1]) for i in range(1, m)]
        tr.ewma_jump, _ = _exp_mean_var(jumps, a_jump)
    else:
        tr.ewma_jump = 0.0


def update_tracker(tr: DimTracker, x: float, p: dict[str, float]) -> tuple[float, float, float]:
    """
    Append observation x in [0, 1] and recompute from history with the adaptive horizon.
    Returns (pre_break_delta, pre_break_z, era_n).
    """
    tr.n += 1
    tr.history.append(x)
    recompute_tracker(tr, p)

    delta_brk = abs(tr.u_fast - tr.u_anc)
    z_brk = delta_brk / max(tr.sig_anc, 0.10)

    if tr.first10_n < 10:
        tr.first10_sum += x
        tr.first10_n += 1

    return delta_brk, z_brk, float(tr.era_n)


def usage_decay(count: int) -> float:
    """Steep usage decay so no single dimension monopolizes a run."""
    return 0.42 ** count


def recent_uses(state: RunState, key: str, rd: int, window: int = 12) -> int:
    return sum(1 for r in state.fire_history.get(key, []) if rd - r <= window)


def record_use(state: RunState, key: str, rd: int) -> None:
    state.fire_history.setdefault(key, []).append(rd)
    state.last_fired_round[key] = rd


# ---------------------------------------------------------------------------
# Pure Reducer: step(state, telemetry) -> (next_state, Decision)
# ---------------------------------------------------------------------------

def step(state: RunState, t: RoundTelemetry) -> tuple[RunState, Decision]:
    p = mode_params(state.mode)
    rd = t.round_idx
    rank = TIER_RANK[t.tier]
    state.rounds_seen += 1

    # Track away/paste uplift statistics
    is_away_or_paste = (2.5 <= t.tab_away_sec <= 22.0 and t.typed_before_away_frac < 0.50) or t.pasted
    if rank > 0:
        if is_away_or_paste:
            state.away_or_paste_ranks.append(rank)
            if t.tier in RARE_TIERS:
                state.away_rare_rounds += 1
        else:
            state.normal_ranks.append(rank)
        if state.mode == "endless":
            if t.hearts_before == 1:
                state.brink_ranks.append(rank)
            else:
                state.safe_heart_ranks.append(rank)

    state.total_autocorrects += t.typo_confirmations
    state.total_duplicates += t.duplicate_attempts

    # --- 1. Update Continuous Dimensions ---
    c_depth_id = 0.0
    depth_pole = ""
    c_depth_brk = 0.0
    depth_brk_pole = ""
    c_osc = 0.0

    if rank > 0:
        state.depth.consec_masked = 0
        x_depth = (rank - 1) / 5.0  # 1..6 -> 0.0..1.0
        delta_brk, z_brk, _ = update_tracker(state.depth, x_depth, p)

        # Break confidence against frozen anchor
        c_depth_brk = (
            state.depth.c_anc
            * clamp((z_brk - 1.5) / 2.0, 0.0, 1.0)
            * clamp((delta_brk - 0.15) / 0.25, 0.0, 1.0)
        )
        # Also boost break-up when landing a rare tier right after a timeout
        if state.prev_round_timeout and t.tier in RARE_TIERS and rd >= 1:
            c_depth_brk = max(c_depth_brk, 0.62)
            depth_brk_pole = "break-up"
        elif c_depth_brk > 0:
            depth_brk_pole = "break-up" if state.depth.u_fast > state.depth.u_anc else "break-down"

        # 3-round Endless era-shift reset
        if c_depth_brk >= 0.45:
            state.depth.break_streak += 1
            if state.mode == "endless" and state.depth.break_streak >= 3:
                state.depth.era_start = max(0, len(state.depth.history) - 3)
                recompute_tracker(state.depth, p)
                state.depth.c_anc = 0.0
                state.depth.break_streak = 0
        else:
            state.depth.break_streak = 0

        # Sustained Depth identity (no `mid` pole!)
        ramp_d = weibull_ramp(state.depth.era_n, p["tau"])
        ext_sh = clamp((0.38 - state.depth.u_slow) / 0.28, 0.0, 1.0)
        ext_dp = clamp((state.depth.u_slow - 0.62) / 0.28, 0.0, 1.0)
        if ext_sh >= ext_dp:
            depth_pole = "shallow"
            ext_d = ext_sh
        else:
            depth_pole = "deep"
            ext_d = ext_dp
        c_depth_id = ramp_d * ext_d * stability(state.depth.sig_slow)

        # Gradual Endless fatigue (compare slow avg to first-10-round anchor after rd 18)
        if state.mode == "endless" and state.depth.n >= 18 and state.depth.first10_n == 10:
            base10 = state.depth.first10_sum / 10.0
            if base10 - state.depth.u_slow >= 0.28:
                c_depth_brk = max(c_depth_brk, 0.58)
                depth_brk_pole = "break-down"

        # Refresh frozen pre-break anchor as soon as a 2+ round baseline is clear
        tight_base = state.depth.era_n >= 2 and (state.depth.u_slow <= 0.35 or state.depth.u_slow >= 0.65) and state.depth.sig_slow <= 0.20
        if (c_depth_id >= 0.30 or tight_base) and c_depth_brk < 0.30:
            state.depth.c_anc = max(c_depth_id, 0.65 if state.depth.era_n >= 3 and tight_base else 0.45)
            state.depth.u_anc = state.depth.u_slow
            state.depth.sig_anc = state.depth.sig_slow
        elif c_depth_id < 0.25 and c_depth_brk < 0.30:
            state.depth.c_anc *= 0.80

        # One-sided Swinginess (Oscillating) via von Neumann ratio
        if state.depth.era_n >= 3:
            eta = state.depth.ewma_jump / max(math.sqrt(2.0) * state.depth.sig_slow, 0.15)
            ramp_osc = weibull_ramp(state.depth.era_n - 1, p["tau"])
            c_osc = (
                ramp_osc
                * clamp((state.depth.ewma_jump - 0.25) / 0.35, 0.0, 1.0)
                * clamp((eta - 0.75) / 0.45, 0.0, 1.0)
            )
    else:
        # Masked timeout: decay Depth confidence gently without moving u_slow
        state.depth.consec_masked += 1
        state.depth.c_anc *= 0.85

    # Input Discipline: Fuzzer (semantic rejects, excluding hint probes) & WOMM habit
    eff_rejects = 0 if t.hint_probe else t.semantic_rejects
    x_fuzz = clamp(eff_rejects / 3.0, 0.0, 1.0)
    f_delta, f_z, _ = update_tracker(state.fuzzer, x_fuzz, p)
    c_fuzz = weibull_ramp(state.fuzzer.n, p["tau"]) * clamp((state.fuzzer.u_slow - 0.30) / 0.45, 0.0, 1.0) * stability(state.fuzzer.sig_slow, 0.28)
    c_cleaned = 0.0
    if state.fuzzer.c_anc >= 0.50 and eff_rejects == 0 and t.tier != "womm" and rank > 0:
        c_cleaned = state.fuzzer.c_anc * clamp((f_delta - 0.25) / 0.35, 0.0, 1.0)
    if c_fuzz >= 0.50:
        state.fuzzer.c_anc = c_fuzz
        state.fuzzer.u_anc = state.fuzzer.u_slow
        state.fuzzer.sig_anc = state.fuzzer.sig_slow

    x_womm = 1.0 if t.tier == "womm" else 0.0
    update_tracker(state.womm, x_womm, p)
    c_womm = weibull_ramp(state.womm.n, p["tau"]) * clamp((state.womm.u_slow - 0.32) / 0.42, 0.0, 1.0) * stability(state.womm.sig_slow, 0.36)

    # Clock Tempo: reflexive / clock-rider (answered rounds) & idle-skipper
    c_tempo = 0.0
    tempo_pole = ""
    if rank > 0:
        x_time = clamp(t.answer_sec / max(1.0, t.timer_sec), 0.0, 1.0)
        update_tracker(state.tempo, x_time, p)
        ramp_t = weibull_ramp(state.tempo.n, p["tau"])
        ext_fast = clamp((0.34 - state.tempo.u_slow) / 0.20, 0.0, 1.0)
        ext_slow = clamp((state.tempo.u_slow - 0.66) / 0.20, 0.0, 1.0)
        if ext_fast >= ext_slow:
            tempo_pole = "reflexive"
            ext_t = ext_fast
        else:
            tempo_pole = "clock-rider"
            ext_t = ext_slow
        c_tempo = ramp_t * ext_t * stability(state.tempo.sig_slow, 0.18)

    x_idle = 1.0 if (rank == 0 and t.keystrokes == 0) else 0.0
    update_tracker(state.idle_skip, x_idle, p)
    c_idle = weibull_ramp(state.idle_skip.n, p["tau"]) * clamp((state.idle_skip.u_slow - 0.25) / 0.40, 0.0, 1.0) * stability(state.idle_skip.sig_slow, 0.40)

    # --- 2. Round 0 Special Handling (Guaranteed Neutral) ---
    if rd == 0:
        quip = seeded_pick(NEUTRAL_QUIPS[t.tier], state.seed, rd, "neutral", state.used_lines)
        state.used_lines.add(quip)
        _finish_round(state, t)
        return state, Decision(rd, t.tier, f"neutral:{t.tier}", "neutral", quip, len(quip), 0.0, [], [("neutral", 0.0, 1.0)])

    # --- 3. Event Layer: Endless Stakes & Layer Milestones (Pre-Empting) ---
    suppressed: list[str] = []

    if state.mode == "endless":
        if t.crossed_milestone:
            mkey = f"milestone-{t.crossed_milestone}"
            if mkey not in state.milestones_fired:
                state.milestones_fired.add(mkey)
                quip = seeded_pick(STAKES_QUIPS[mkey], state.seed, rd, mkey, state.used_lines)
                state.used_lines.add(quip)
                _finish_round(state, t)
                return state, Decision(rd, t.tier, mkey, "milestone", quip, len(quip), 1.0, [], [(mkey, 1.0, 1.0)])

        stakes_hit = None
        if t.tier == "bitflip" and t.hearts_after > t.hearts_before:
            stakes_hit = "healed"
            suppressed.append("break-up")
        elif t.hearts_after == 1 and t.hearts_before > 1:
            stakes_hit = "brink"
            suppressed.append("idle-skipper")
        elif t.passed_personal_best and "new-best" not in state.milestones_fired:
            stakes_hit = "new-best"
            state.milestones_fired.add("new-best")

        if stakes_hit and (rd - state.last_fired_round.get(stakes_hit, -99) >= 3):
            record_use(state, stakes_hit, rd)
            quip = seeded_pick(STAKES_QUIPS[stakes_hit], state.seed, rd, stakes_hit, state.used_lines)
            state.used_lines.add(quip)
            _finish_round(state, t)
            return state, Decision(rd, t.tier, stakes_hit, "stakes", quip, len(quip), 1.0, suppressed, [(stakes_hit, 1.0, 1.0)])

    # --- 4. One-Offs (Strict Triggers, 1/run, Shared Pacing Budget) ---
    one_off_budget_ok = (
        (state.mode == "daily" and state.mid_run_one_offs_count < 1)
        or (state.mode == "endless" and (rd - state.last_one_off_round) >= p["one_off_gap"])
    )

    triggered_one_off = None
    if one_off_budget_ok:
        # Check Phoning a Friend (strict uplift guard against Scratchpad Drafter!)
        phoning = False
        if is_away_or_paste and t.tier in RARE_TIERS:
            avg_away = sum(state.away_or_paste_ranks) / len(state.away_or_paste_ranks)
            avg_norm = (sum(state.normal_ranks) / len(state.normal_ranks)) if state.normal_ranks else 2.0
            uplift_ok = (avg_away - avg_norm >= 1.2) or (t.pasted and len(state.away_or_paste_ranks) == 1)
            # Suppress if they also paste/away on shallow rounds (Scratchpad Drafter)
            has_shallow_paste = any(r <= 2 for r in state.away_or_paste_ranks)
            if uplift_ok and not has_shallow_paste and (state.away_rare_rounds >= 2 or t.pasted):
                phoning = True

        # Priority-ordered One-Off checks
        checks: list[tuple[str, bool, list[str]]] = [
            ("phoning-a-friend", phoning, ["dead-air-huddle"]),
            ("deleted-better", t.deleted_better_tier and rank > 0, []),
            ("priorities", t.prop_clicks_prev_reveal >= 1 and (state.prev_round_timeout or state.prev_round_heart_loss), []),
            ("clutch-mode", state.mode == "endless" and t.hearts_before == 1 and t.tier in RARE_TIERS and len(state.brink_ranks) >= 2 and len(state.safe_heart_ranks) >= 2 and (sum(state.brink_ranks)/len(state.brink_ranks) - sum(state.safe_heart_ranks)/len(state.safe_heart_ranks) >= 1.8), []),
            ("hint-baiter", t.hint_probe and rank > 0, ["fuzzer"]),
            ("autocorrect-rescue", (t.autocorrect_saved and t.tier in RARE_TIERS) or (state.total_autocorrects >= 3 and t.typo_confirmations > 0), []),
            ("sub-2s-sniper", t.tier in RARE_TIERS and t.answer_sec <= 2.0 and t.semantic_rejects == 0, ["reflexive"]),
            ("watchdog-commit", rank > 0 and t.watchdog_committed, ["clock-rider"]),
            ("dead-air-huddle", not phoning and t.tier in RARE_TIERS and t.ttfk_sec >= 14.0 and (t.answer_sec - t.ttfk_sec) <= 3.0 and t.semantic_rejects == 0, []),
            ("duplicate-freeze", state.total_duplicates >= 2 and t.duplicate_attempts > 0, []),
            ("curtain-peeker", t.hide_toggles_prev_reveal >= 4, []),
        ]
        for key, cond, sup in checks:
            if cond and key not in state.one_offs_fired:
                triggered_one_off = key
                suppressed.extend(sup)
                break

    if triggered_one_off:
        state.one_offs_fired.add(triggered_one_off)
        state.last_one_off_round = rd
        state.mid_run_one_offs_count += 1
        quip = seeded_pick(ONE_OFF_QUIPS[triggered_one_off], state.seed, rd, triggered_one_off, state.used_lines)
        state.used_lines.add(quip)
        _finish_round(state, t)
        return state, Decision(rd, t.tier, triggered_one_off, "one-off", quip, len(quip), 0.90, suppressed, [(triggered_one_off, 0.90, 1.0)])

    # --- 5. Continuous Dimensions (Base Priority * Confidence^1.5 * Rolling Usage Decay) ---
    # Guard: timeouts don't fire positive Depth/Tempo lines (only idle-skipper or neutral timeout)
    candidates: list[Candidate] = []
    time_frac = clamp(t.answer_sec / max(1.0, t.timer_sec), 0.0, 1.0)

    def coherent(key: str) -> bool:
        if key == "womm-habit":
            return t.tier == "womm"
        if key == "fuzzer":
            return eff_rejects > 0
        if key == "clock-rider":
            return time_frac >= 0.55
        if key == "reflexive":
            return time_frac <= 0.45
        if key == "shallow":
            return rank <= 2
        if key == "deep":
            return rank >= 4
        if key == "break-up":
            return rank >= 3
        if key == "break-down":
            return rank <= 3
        return True

    def add_cand(key: str, dim: str, conf: float, base_pri: float, floor: float, cd: int):
        if key in suppressed or conf < floor or not coherent(key):
            return
        if rd - state.last_fired_round.get(key, -99) < cd:
            return
        eff = base_pri * (conf ** 1.5) * usage_decay(recent_uses(state, key, rd))
        candidates.append(Candidate(key, dim, "dim", conf, base_pri, eff))

    if rank > 0:
        # Break takes priority over sustained identity on Depth
        if c_depth_brk >= 0.50 and depth_brk_pole:
            add_cand(depth_brk_pole, "depth", c_depth_brk, 1.25, 0.50, int(p["brk_cd"]))
        elif c_depth_id >= 0.45 and depth_pole:
            # Decay stale Depth confidence if preceded by masked timeouts
            stale_mult = 0.85 ** state.depth.consec_masked
            add_cand(depth_pole, "depth", c_depth_id * stale_mult, 1.00, 0.45, int(p["dim_cd"]))

        if c_osc >= 0.45:
            add_cand("oscillating", "swinginess", c_osc, 0.85, 0.45, int(p["dim_cd"]))

        if c_cleaned >= 0.50:
            add_cand("cleaned-up", "discipline", c_cleaned, 1.05, 0.50, int(p["brk_cd"]))
        elif c_womm >= 0.45:
            add_cand("womm-habit", "discipline", c_womm, 0.95, 0.45, int(p["dim_cd"]))
        elif c_fuzz >= 0.45:
            add_cand("fuzzer", "discipline", c_fuzz, 0.95, 0.45, int(p["dim_cd"]))

        if c_tempo >= 0.45 and tempo_pole:
            add_cand(tempo_pole, "tempo", c_tempo, 0.90, 0.45, int(p["dim_cd"]))
    else:
        if c_idle >= 0.45:
            add_cand("idle-skipper", "tempo", c_idle, 0.90, 0.45, int(p["dim_cd"]))

    # Check curated 2-dimension pairs (only if both legs cleared floor, coherence & cooldown)
    active_by_key = {c.key: c for c in candidates}
    pair_candidates: list[Candidate] = []
    for (k1, k2), forms in CURATED_PAIRS.items():
        if k1 in active_by_key and k2 in active_by_key:
            c1, c2 = active_by_key[k1], active_by_key[k2]
            # Filter out repeated grammatical frame
            legal = [f for f in forms if f[0] != state.last_frame] or forms
            pair_key = f"{k1}+{k2}"
            if rd - state.last_fired_round.get(pair_key, -99) < int(p["dim_cd"]) + 1:
                continue
            conf = math.sqrt(c1.confidence * c2.confidence)
            # Moderate boost so curated pairs show up ~25-35% of dynamic reveals without drowning 1-dim lines
            eff = 1.15 * (conf ** 1.5) * usage_decay(recent_uses(state, pair_key, rd))
            pair_candidates.append(Candidate(pair_key, "pair", "pair", conf, 1.15, eff, frame=legal[0][0]))

    all_cands = candidates + pair_candidates

    # Neutral tier quip stays in the lottery as a calm baseline (lighter in short Dailies)
    neutral_weight = p["neutral_w"] if all_cands else 1.0
    pool = all_cands + [Candidate(f"neutral:{t.tier}", "neutral", "neutral", 0.0, neutral_weight, neutral_weight)]

    # Seeded weighted draw
    total_w = sum(c.effective_weight for c in pool)
    roll = seeded_float(state.seed, rd, "draw") * total_w
    acc = 0.0
    winner = pool[-1]
    for c in pool:
        acc += c.effective_weight
        if roll <= acc:
            winner = c
            break

    # Format final quip
    if winner.kind == "neutral":
        raw = seeded_pick(NEUTRAL_QUIPS[t.tier], state.seed, rd, "neutral", state.used_lines)
        state.last_frame = ""
    elif winner.kind == "pair":
        k1, k2 = winner.key.split("+")
        forms = CURATED_PAIRS[(k1, k2)]
        legal = [f for f in forms if f[0] != state.last_frame] or forms
        idx = int(seeded_float(state.seed, rd, winner.key) * len(legal)) % len(legal)
        chosen_frame, raw = legal[idx]
        state.last_frame = chosen_frame
        record_use(state, winner.key, rd)
        record_use(state, k1, rd)
        record_use(state, k2, rd)
    else:
        raw = seeded_pick(DIM_QUIPS[winner.key], state.seed, rd, winner.key, state.used_lines)
        state.last_frame = ""
        record_use(state, winner.key, rd)

    quip = raw.replace("{layer}", t.layer)
    state.used_lines.add(raw)
    top = sorted([(c.key, round(c.confidence, 2), round(c.effective_weight, 2)) for c in pool], key=lambda x: -x[2])[:4]
    _finish_round(state, t)
    return state, Decision(rd, t.tier, winner.key, winner.kind, quip, len(quip), round(winner.confidence, 2), suppressed, top)


def _finish_round(state: RunState, t: RoundTelemetry) -> None:
    state.prev_round_timeout = (t.tier == "timeout")
    state.prev_round_heart_loss = (t.hearts_after < t.hearts_before)


# ---------------------------------------------------------------------------
# Simulated Persona Suite (18 Diverse Daily & Endless Runs)
# ---------------------------------------------------------------------------

def seq_daily(tiers: list[str], **overrides: Any) -> list[RoundTelemetry]:
    layers = ["Application", "Runtime", "Libraries", "OS userspace", "Kernel", "Drivers", "Firmware"]
    out = []
    for i, tier in enumerate(tiers):
        kw = {k: (v[i] if isinstance(v, list) else v) for k, v in overrides.items()}
        out.append(RoundTelemetry(round_idx=i, tier=tier, layer=layers[min(i, len(layers) - 1)], **kw))
    return out


def build_personas() -> list[tuple[str, str, list[RoundTelemetry]]]:
    personas: list[tuple[str, str, list[RoundTelemetry]]] = []

    # 1. All Off-by-one steady surface dweller
    personas.append(("D01: Surface Dweller (All Off-by-one)", "daily",
        seq_daily(["off-by-one"] * 7, answer_sec=9.0)))

    # 2. User's EWMA trap: [1,1,1,5,5,1,1]
    personas.append(("D02: EWMA Trap [O,O,O,H,H,O,O]", "daily",
        seq_daily(["off-by-one", "off-by-one", "off-by-one", "heisenbug", "heisenbug", "off-by-one", "off-by-one"], answer_sec=10.0)))

    # 3. True Sawtooth Oscillator: [1,5,1,5,1,5,1]
    personas.append(("D03: Sawtooth [O,H,O,H,O,H,O]", "daily",
        seq_daily(["off-by-one", "heisenbug", "off-by-one", "heisenbug", "off-by-one", "heisenbug", "off-by-one"], answer_sec=10.0)))

    # 4. Deep Fuzzer (spamming inputs, unwinding far!)
    personas.append(("D04: Deep Fuzzer (spam + deep)", "daily",
        seq_daily(["race", "heisenbug", "race", "heisenbug", "bitflip", "race", "heisenbug"], semantic_rejects=[3, 4, 3, 2, 3, 3, 4], answer_sec=12.0)))

    # 5. Shallow Clock-Rider (burns clock, still takes default)
    personas.append(("D05: Shallow Clock-Rider", "daily",
        seq_daily(["off-by-one", "off-by-one", "npe", "off-by-one", "off-by-one", "off-by-one", "off-by-one"], answer_sec=[21, 22, 20, 23, 21, 22, 21])))

    # 6. Erratic Tempo (should stay silent on Tempo!)
    personas.append(("D06: Erratic Tempo [3s,24s,5s,24s...]", "daily",
        seq_daily(["npe", "leak", "npe", "leak", "npe", "leak", "npe"], answer_sec=[3, 24, 5, 24, 4, 23, 5])))

    # 7. Fat-Finger Mobile Player (typos excluded from fuzzing + autocorrect rescue)
    personas.append(("D07: Fat-Finger Mobile + Autocorrect", "daily",
        seq_daily(["npe", "leak", "race", "heisenbug", "leak", "race", "npe"],
                  semantic_rejects=0, typo_confirmations=[1, 0, 1, 1, 0, 0, 0], autocorrect_saved=[False, False, False, True, False, False, False])))

    # 8. Hint-Baiter (2 short probes -> hint -> clean hit)
    personas.append(("D08: Hint-Baiter", "daily",
        seq_daily(["race", "race", "heisenbug", "race", "heisenbug", "race", "heisenbug"],
                  semantic_rejects=2, hint_probe=[False, True, True, True, True, True, True], answer_sec=13.0)))

    # 9. Panic-Backspace Overthinker (deleted a Heisenbug at Rd 3!)
    personas.append(("D09: Overthinker (deleted Heisenbug)", "daily",
        seq_daily(["off-by-one", "npe", "off-by-one", "off-by-one", "npe", "off-by-one", "off-by-one"],
                  answer_sec=20.0, deleted_better_tier=[False, False, False, True, False, False, False])))

    # 10. Deliberate WOMM Collector
    personas.append(("D10: Deliberate WOMM Collector", "daily",
        seq_daily(["womm", "womm", "womm", "womm", "womm", "womm", "womm"], answer_sec=7.0)))

    # 11. Scratchpad Drafter (pastes EVERY round including shallow -> must NOT accuse!)
    personas.append(("D11: Scratchpad Drafter (innocent paste)", "daily",
        seq_daily(["npe", "race", "off-by-one", "heisenbug", "npe", "race", "off-by-one"],
                  tab_away_sec=7.0, pasted=True, answer_sec=14.0)))

    # 12. Real Tab-Away Googler (only leaves tab on rare rounds -> SHOULD fire once!)
    personas.append(("D12: Tab-Away Googler (rare uplift)", "daily",
        seq_daily(["off-by-one", "npe", "heisenbug", "off-by-one", "bitflip", "npe", "heisenbug"],
                  tab_away_sec=[0, 0, 8.0, 0, 9.5, 0, 7.0], answer_sec=[7, 8, 15, 7, 16, 8, 14])))

    # 13. Reflexive Deep Speedrunner + Sub-2s Sniper
    personas.append(("D13: Reflexive Deep Speedrunner", "daily",
        seq_daily(["race", "heisenbug", "race", "bitflip", "heisenbug", "race", "heisenbug"],
                  answer_sec=[4.0, 3.5, 1.7, 3.8, 4.1, 3.2, 3.6])))

    # 14. Returning Streak Player (Rd 0 Reliable Cron)
    personas.append(("D14: 7-Day Streak Player", "daily",
        seq_daily(["npe", "leak", "race", "leak", "npe", "race", "leak"], daily_streak=7)))

    # 15. Endless: 30-Round Era Shift (15x O -> 15x H)
    e15_tiers = ["off-by-one"] * 15 + ["heisenbug"] * 15
    personas.append(("E01: Endless 30-Rd Era Shift (15xO -> 15xH)", "endless",
        [RoundTelemetry(round_idx=i, tier=tr, layer=("Application" if i < 15 else "Ring -2"), answer_sec=9.0,
                        crossed_milestone=("ring-2" if i == 19 else None))
         for i, tr in enumerate(e15_tiers)]))

    # 16. Endless: 1-Heart Clutch Flip-Fisher + Revenge Run
    e16_seq = [
        ("npe", 3, 3, 7.0), ("leak", 3, 3, 8.0), ("timeout", 3, 2, 25.0), ("npe", 2, 2, 7.5),
        ("timeout", 2, 1, 25.0), ("heisenbug", 1, 1, 16.0), ("bitflip", 1, 2, 17.0), ("npe", 2, 2, 6.0),
        ("timeout", 2, 1, 25.0), ("heisenbug", 1, 1, 18.0), ("bitflip", 1, 2, 15.0), ("race", 2, 2, 10.0),
    ]
    personas.append(("E02: Endless Revenge + 1-Heart Clutch", "endless",
        [RoundTelemetry(round_idx=i, tier=tr, layer="Kernel", answer_sec=sec,
                        hearts_before=hb, hearts_after=ha, revenge_run=(i == 0),
                        prop_clicks_prev_reveal=(1 if i == 5 else 0))
         for i, (tr, hb, ha, sec) in enumerate(e16_seq)]))

    # 17. Endless: 25-Round Marathon Fatigue Collapse
    e17_tiers = ["race", "heisenbug"] * 8 + ["leak", "npe", "npe", "off-by-one", "off-by-one", "off-by-one", "timeout", "off-by-one", "off-by-one"]
    personas.append(("E03: Endless 25-Rd Fatigue Collapse", "endless",
        [RoundTelemetry(round_idx=i, tier=tr, layer=("Microarchitecture" if i >= 12 else "Kernel"),
                        answer_sec=(9.0 if i < 16 else 18.5), passed_personal_best=(i == 14),
                        crossed_milestone=("uarch" if i == 12 else None))
         for i, tr in enumerate(e17_tiers)]))

    # 18. Endless: Category Skipper (0-keystroke idle skips + deep hits)
    e18_tiers = ["heisenbug", "timeout", "race", "timeout", "bitflip", "heisenbug", "timeout", "race", "heisenbug", "timeout", "bitflip", "race"]
    personas.append(("E04: Endless Idle Category Skipper", "endless",
        [RoundTelemetry(round_idx=i, tier=tr, layer="Drivers",
                        answer_sec=(25.0 if tr == "timeout" else 7.0),
                        keystrokes=(0 if tr == "timeout" else 9))
         for i, tr in enumerate(e18_tiers)]))

    return personas


# ---------------------------------------------------------------------------
# Runner & Diagnostics
# ---------------------------------------------------------------------------

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--summary", action="store_true", help="Only print summary table")
    ap.add_argument("--export-golden", type=str, default="", help="Export golden JSON fixtures for TS parity tests")
    args = ap.parse_args()

    personas = build_personas()
    golden: list[dict[str, Any]] = []
    overflow_count = 0

    print(f"{'Persona':44s} | {'Rds':>3s} | {'Neu':>3s} {'1D':>3s} {'2D':>3s} {'Stk':>3s} {'1-Off':>5s} | {'MaxLen':>6s}")
    print("-" * 86)

    for idx, (name, mode, rounds) in enumerate(personas):
        st = RunState(mode=mode, seed=100 + idx)
        decisions: list[Decision] = []
        counts = {"neutral": 0, "dim": 0, "pair": 0, "stakes": 0, "milestone": 0, "one-off": 0}
        max_len = 0
        for rt in rounds:
            st, dec = step(st, rt)
            decisions.append(dec)
            counts[dec.kind] += 1
            max_len = max(max_len, dec.char_len)
            if dec.char_len > 60:
                overflow_count += 1

        stk = counts["stakes"] + counts["milestone"]
        print(f"{name:44s} | {len(rounds):3d} | {counts['neutral']:3d} {counts['dim']:3d} {counts['pair']:3d} {stk:3d} {counts['one-off']:5d} | {max_len:6d}")

        golden.append({
            "name": name,
            "mode": mode,
            "seed": 100 + idx,
            "rounds": [dataclasses.asdict(r) for r in rounds],
            "expected": [
                {"round_idx": d.round_idx, "chosen_key": d.chosen_key, "kind": d.kind, "quip": d.quip}
                for d in decisions
            ],
        })

        if not args.summary:
            print(f"\n=== {name} ===")
            for d in decisions:
                flag = " [>60!]" if d.char_len > 60 else ""
                print(f"  R{d.round_idx + 1:02d} ({d.tier:10s}) [{d.kind:9s} | {d.chosen_key:20s} c={d.confidence:.2f}] -> {d.quip} ({d.char_len}){flag}")
            print()

    print(f"\nLength violations (>60 chars): {overflow_count}")

    if args.export_golden:
        with open(args.export_golden, "w", encoding="utf-8") as f:
            json.dump(golden, f, indent=2)
        print(f"Exported {len(golden)} golden fixtures to {args.export_golden}")


if __name__ == "__main__":
    main()

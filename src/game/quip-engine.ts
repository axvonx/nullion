import type { TierId } from '#src/core/tiers';
import type { ModeRules } from '#src/core/modes';
import { text, variants } from '#src/text';
import { clamp, ramp } from '#src/math/scalar';
import { hashString } from '#src/math/hash';
import { expMeanVar, stability, weibullRamp } from '#src/math/stats';

export type QuipTier = TierId | 'timeout';
export type QuipMode = ModeRules['quips'];
export type QuipKind = 'neutral' | 'dim' | 'pair' | 'stakes' | 'milestone' | 'one-off';

export const TIER_RANK: Record<QuipTier, number> = {
  timeout: 0,
  'off-by-one': 1,
  womm: 1,
  npe: 2,
  leak: 3,
  race: 4,
  heisenbug: 5,
  bitflip: 6,
};

/** A habit or a change of habit the engine can remark on. */
export type DimKey = 'shallow' | 'deep' | 'break-up' | 'break-down' | 'fuzzer' | 'womm-habit' | 'cleaned-up' | 'reflexive' | 'clock-rider' | 'idle-skipper' | 'oscillating';
/** What an Endless run has at stake; a milestone is a layer reached. */
export type StakesKey = 'brink' | 'healed' | 'new-best' | `milestone-${NonNullable<RoundTelemetry['crossedMilestone']>}`;
/** Said once a run at most. */
export type OneOffKey = 'deleted-better' | 'autocorrect-rescue' | 'duplicate-freeze' | 'sub-2s-sniper' | 'watchdog-commit' | 'dead-air-huddle' | 'clutch-mode' | 'priorities' | 'curtain-peeker' | 'phoning-a-friend';
/** Two habits at once that have lines of their own. */
export type PairKey = keyof typeof CURATED_PAIRS;
/** Everything a line can be about; `neutral:` is about the tier alone. */
export type QuipKey = DimKey | StakesKey | OneOffKey | PairKey | `neutral:${QuipTier}`;

const RARE_TIERS = new Set<QuipTier>(['race', 'heisenbug', 'bitflip']);

/** How sure the engine must be, 0 to 1, before it says so: that something is a habit, and that a habit changed. */
const FLOOR = { habit: 0.45, change: 0.5 } as const;
/** Confidence for Daily's three-in-a-row deep rule (above FLOOR.habit). */
const DAILY_DEEP_CONF = 0.6;

/**
 * Where a sign of something starts to count (0) and where it counts in full (1). Averages are 0 to 1: a depth of 0 is Off-by-one and 1 a
 * Bit Flip, a tempo is the share of the clock used, the rest are how often it happens.
 */
const SIGN = {
  /** Average depth. */
  shallow: [0.38, 0.1],
  deep: [0.62, 0.9],
  /** A break with the settled depth: how many of its usual spreads away the last rounds are, and how far in depth. */
  breakSpreads: [1.5, 3.5],
  breakDistance: [0.15, 0.4],
  /** Swinging: the average jump between rounds, and that jump against what this spread would give by chance. */
  swingJump: [0.25, 0.6],
  swingOverChance: [0.75, 1.2],
  /** Rejected guesses (3 in a round count as 1), and how far they fall when a guesser cleans up. */
  fuzzer: [0.22, 0.57],
  cleanedUp: [0.25, 0.6],
  womm: [0.32, 0.74],
  /** Tempo. */
  reflexive: [0.34, 0.14],
  clockRider: [0.66, 0.86],
  /** Rounds let go by without a key. */
  idle: [0.25, 0.65],
  /** Rounds played: what a run is long enough for. */
  longRun: [5, 20],
} as const satisfies Record<string, readonly [from: number, full: number]>;
const sign = (of: keyof typeof SIGN, v: number): number => {
  const [from, full] = SIGN[of];
  return ramp(from, full, v);
};

/** The spread (standard deviation) at which a habit is only half believed. */
const HALF_SURE_SPREAD = { depth: 0.22, womm: 0.36, tempo: 0.18, idle: 0.4 } as const;
/** Never fired: longer ago than any cooldown. */
const LONG_AGO = -99;

/** One round as the UI saw it (src/ui/dynamic-quips.ts). Every field is required: the engine never makes one up. */
export interface RoundTelemetry {
  roundIdx: number;
  tier: QuipTier;
  layer: string;
  answerSec: number;
  timerSec: number;
  semanticRejects: number;
  typoConfirmations: number;
  autocorrectSaved: boolean;
  hintProbe: boolean;
  duplicateAttempts: number;
  keystrokes: number;
  ttfkSec: number;
  watchdogCommitted: boolean;
  deletedBetterTier: boolean;
  tabAwaySec: number;
  typedBeforeAwayFrac: number;
  pasted: boolean;
  propClicksPrevReveal: number;
  hideTogglesPrevReveal: number;
  heartsBefore: number;
  heartsAfter: number;
  passedPersonalBest: boolean;
  crossedMilestone: 'ring-2' | 'uarch' | 'landauer' | null;
}

interface DimTracker {
  n: number;
  history: number[];
  outlierMask: boolean[];
  eraStart: number;
  uFast: number;
  uSlow: number;
  vSlow: number;
  cAnc: number;
  uAnc: number;
  sigAnc: number;
  breakStreak: number;
  lastBreakRound: number;
  ewmaJump: number;
  peak6Avg: number;
  consecMasked: number;
}

export interface QuipRunState {
  mode: QuipMode;
  seed: number;
  roundsSeen: number;
  depth: DimTracker;
  fuzzer: DimTracker;
  womm: DimTracker;
  tempo: DimTracker;
  idleSkip: DimTracker;
  fireHistory: Partial<Record<QuipKey, number[]>>;
  lastFiredRound: Partial<Record<QuipKey, number>>;
  usedLines: Set<string>;
  lastFrame: string;
  oneOffsFired: Set<OneOffKey>;
  lastOneOffRound: number;
  midRunOneOffsCount: number;
  milestonesFired: Set<StakesKey>;
  totalAutocorrects: number;
  totalDuplicates: number;
  prevRoundTimeout: boolean;
  prevRoundHeartLoss: boolean;
  awayRareRounds: number;
  awayOrPasteRanks: number[];
  normalRanks: number[];
  brinkRanks: number[];
  safeHeartRanks: number[];
}

type Candidate = {
  confidence: number;
  basePriority: number;
  effectiveWeight: number;
} & ({ kind: 'dim'; key: DimKey } | { kind: 'pair'; key: PairKey } | { kind: 'neutral'; key: `neutral:${QuipTier}` });

export interface DimDebugRow {
  dimension: 'Depth' | 'Input Discipline' | 'Clock Tempo' | 'Swinginess';
  /** Which way it leans; the last two are neither way. */
  pole: DimKey | 'balanced' | 'moderate';
  confidence: number;
  floor: number;
  status: 'eligible' | 'winner' | 'below-floor' | 'blocked' | 'cooldown' | 'masked';
  detail: string;
  reason?: string;
}

export interface CandidateDebugRow {
  key: QuipKey;
  kind: QuipKind;
  confidence: number;
  basePriority: number;
  recentUses: number;
  usageMultiplier: number;
  weight: number;
  winChance: number;
  won: boolean;
}

export interface FilteredDebugRow {
  key: DimKey | PairKey;
  confidence: number;
  reason: string;
}

export interface QuipDebugSnapshot {
  mode: QuipMode;
  layer: string;
  reason: string;
  dimensions: DimDebugRow[];
  lottery: CandidateDebugRow[];
  filtered: FilteredDebugRow[];
  telemetry: {
    answerSec: number;
    timerSec: number;
    timePct: number;
    ttfkSec: number;
    keystrokes: number;
    semanticRejects: number;
    hintProbe: boolean;
    significantFuzzy: boolean;
    totalSignificantFuzzy: number;
    duplicateAttempts: number;
    deletedBetterTier: boolean;
    tabAwaySec: number;
    pasted: boolean;
    propClicksPrevReveal: number;
    hideTogglesPrevReveal: number;
    heartsBefore: number;
    heartsAfter: number;
    oneOffBudget: string;
  };
}

export interface QuipDecision {
  roundIdx: number;
  tier: QuipTier;
  chosenKey: QuipKey;
  kind: QuipKind;
  quip: string;
  charLen: number;
  confidence: number;
  /** What this line speaks for, so that it is not said as well. */
  suppressed: (DimKey | OneOffKey)[];
  topCandidates: [QuipKey | 'neutral', number, number][];
  debug: QuipDebugSnapshot;
}

// ---------------------------------------------------------------------------
// Prose Pools (loaded from writing/quips.md via src/text.ts)
// ---------------------------------------------------------------------------

function pairFrame(line: string): 'parallel' | 'pivot' | 'pair' {
  if (line.includes('. Still ')) return 'parallel';
  if (/, (?:yet|then|still) /i.test(line)) return 'pivot';
  return 'pair';
}

function asPairs(lines: readonly string[]): readonly (readonly [string, string])[] {
  return lines.map((line) => [pairFrame(line), line] as const);
}

export const NEUTRAL_QUIPS: Record<QuipTier, readonly string[]> = {
  'off-by-one': variants('quips.neutral.off-by-one'),
  womm: variants('quips.neutral.womm'),
  npe: variants('quips.neutral.npe'),
  leak: variants('quips.neutral.leak'),
  race: variants('quips.neutral.race'),
  heisenbug: variants('quips.neutral.heisenbug'),
  bitflip: variants('quips.neutral.bitflip'),
  timeout: [text('reveal.timeout.line')],
};

export const DIM_QUIPS: Record<DimKey, readonly string[]> = {
  shallow: variants('quips.dim.shallow', { layer: '{layer}' }),
  deep: variants('quips.dim.deep', { layer: '{layer}' }),
  'break-up': variants('quips.dim.break-up', { layer: '{layer}' }),
  'break-down': variants('quips.dim.break-down'),
  fuzzer: variants('quips.dim.fuzzer'),
  'womm-habit': variants('quips.dim.womm-habit'),
  'cleaned-up': variants('quips.dim.cleaned-up'),
  reflexive: variants('quips.dim.reflexive'),
  'clock-rider': variants('quips.dim.clock-rider'),
  'idle-skipper': variants('quips.dim.idle-skipper'),
  oscillating: variants('quips.dim.oscillating'),
};

export const CURATED_PAIRS = {
  'fuzzer+deep': asPairs(variants('quips.pair.fuzzer-deep')),
  'fuzzer+shallow': asPairs(variants('quips.pair.fuzzer-shallow')),
  'clock-rider+shallow': asPairs(variants('quips.pair.clock-rider-shallow')),
  'clock-rider+deep': asPairs(variants('quips.pair.clock-rider-deep', { layer: '{layer}' })),
  'reflexive+shallow': asPairs(variants('quips.pair.reflexive-shallow')),
  'reflexive+deep': asPairs(variants('quips.pair.reflexive-deep', { layer: '{layer}' })),
  'womm-habit+break-up': asPairs(variants('quips.pair.womm-habit-break-up')),
} satisfies Partial<Record<`${DimKey}+${DimKey}`, readonly (readonly [frame: string, line: string])[]>>;

const PAIR_KEYS = Object.keys(CURATED_PAIRS) as PairKey[];
const halvesOf = (pair: PairKey) => pair.split('+') as [DimKey, DimKey];

export const STAKES_QUIPS: Record<StakesKey, readonly string[]> = {
  brink: variants('quips.stakes.brink'),
  healed: variants('quips.stakes.healed'),
  'new-best': variants('quips.stakes.new-best'),
  'milestone-ring-2': variants('quips.stakes.milestone-ring-2'),
  'milestone-uarch': variants('quips.stakes.milestone-uarch'),
  'milestone-landauer': variants('quips.stakes.milestone-landauer'),
};

export const ONE_OFF_QUIPS: Record<OneOffKey, readonly string[]> = {
  'deleted-better': variants('quips.one-off.deleted-better'),
  'autocorrect-rescue': variants('quips.one-off.autocorrect-rescue'),
  'duplicate-freeze': variants('quips.one-off.duplicate-freeze'),
  'sub-2s-sniper': variants('quips.one-off.sub-2s-sniper'),
  'watchdog-commit': variants('quips.one-off.watchdog-commit'),
  'dead-air-huddle': variants('quips.one-off.dead-air-huddle'),
  'clutch-mode': variants('quips.one-off.clutch-mode'),
  priorities: variants('quips.one-off.priorities'),
  'curtain-peeker': variants('quips.one-off.curtain-peeker'),
  'phoning-a-friend': variants('quips.one-off.phoning-a-friend'),
};

const seededFloat = (seed: number, roundIdx: number, salt: string): number => hashString(`${seed}:${roundIdx}:${salt}`);

function seededPick(items: readonly string[], seed: number, roundIdx: number, salt: string, used: Set<string>): string {
  const fresh = items.filter((x) => !used.has(x));
  const pool = fresh.length > 0 ? fresh : items;
  const idx = Math.floor(seededFloat(seed, roundIdx, salt) * pool.length) % pool.length;
  return pool[idx]!;
}

function makeTracker(): DimTracker {
  return {
    n: 0,
    history: [],
    outlierMask: [],
    eraStart: 0,
    uFast: 0.5,
    uSlow: 0.5,
    vSlow: 0,
    cAnc: 0,
    uAnc: 0.5,
    sigAnc: 0.15,
    breakStreak: 0,
    lastBreakRound: LONG_AGO,
    ewmaJump: 0,
    peak6Avg: 0,
    consecMasked: 0,
  };
}

export function createRunState(mode: QuipMode = 'daily', seed = 42): QuipRunState {
  return {
    mode,
    seed,
    roundsSeen: 0,
    depth: makeTracker(),
    fuzzer: makeTracker(),
    womm: makeTracker(),
    tempo: makeTracker(),
    idleSkip: makeTracker(),
    fireHistory: {},
    lastFiredRound: {},
    usedLines: new Set(),
    lastFrame: '',
    oneOffsFired: new Set(),
    lastOneOffRound: LONG_AGO,
    midRunOneOffsCount: 0,
    milestonesFired: new Set(),
    totalAutocorrects: 0,
    totalDuplicates: 0,
    prevRoundTimeout: false,
    prevRoundHeartLoss: false,
    awayRareRounds: 0,
    awayOrPasteRanks: [],
    normalRanks: [],
    brinkRanks: [],
    safeHeartRanks: [],
  };
}

interface CurveParams {
  tau: number;
  dimCd: number;
  brkCd: number;
  oneOffGap: number;
  neutralW: number;
}

function curveParams(totalN: number): CurveParams {
  const s = sign('longRun', totalN);
  return {
    tau: 1.45 + 0.25 * s,
    dimCd: totalN < 10 ? 2 : 3,
    brkCd: totalN < 10 ? 2 : 4,
    oneOffGap: 5,
    neutralW: 0.16 + 0.18 * s,
  };
}

function sigSlow(tr: DimTracker): number {
  return Math.sqrt(Math.max(0, tr.vSlow));
}

function eraLen(tr: DimTracker): number {
  return tr.history.length - tr.eraStart;
}

function recomputeTracker(tr: DimTracker, totalN: number): void {
  const vals = tr.history.slice(tr.eraStart);
  const mask = tr.outlierMask.slice(tr.eraStart);
  const m = vals.length;
  if (m === 0) return;
  const mEff = Math.max(m, Math.round(0.6 * totalN));
  const hSlow = clamp(2.0 + 0.35 * mEff, 2.5, 11.0);
  const hFast = clamp(1.8 + 0.05 * totalN, 1.8, 3.5);
  const hJump = clamp(2.0 + 0.25 * mEff, 2.5, 7.0);
  const aSlow = 2 / (hSlow + 1);
  const aFast = 2 / (hFast + 1);
  const aJump = 2 / (hJump + 1);
  [tr.uSlow, tr.vSlow] = expMeanVar(vals, aSlow, mask);
  [tr.uFast] = expMeanVar(vals, aFast);
  if (m >= 2) {
    const jumps: number[] = [];
    for (let i = 1; i < m; i++) jumps.push(Math.abs(vals[i]! - vals[i - 1]!));
    [tr.ewmaJump] = expMeanVar(jumps, aJump);
  } else {
    tr.ewmaJump = 0;
  }
}

function updateTracker(tr: DimTracker, x: number, totalN: number): [number, number] {
  tr.n += 1;
  tr.history.push(x);
  tr.outlierMask.push(false);
  recomputeTracker(tr, totalN);

  const deltaBrk = Math.abs(tr.uFast - tr.uAnc);
  const zBrk = deltaBrk / Math.max(tr.sigAnc, 0.1);

  if (tr.history.length >= 6) {
    let sum6 = 0;
    for (let i = tr.history.length - 6; i < tr.history.length; i++) sum6 += tr.history[i]!;
    const avg6 = sum6 / 6;
    if (avg6 > tr.peak6Avg) tr.peak6Avg = avg6;
  }

  return [deltaBrk, zBrk];
}

function usageDecay(recency: number): number {
  return Math.pow(0.55, recency);
}

function recencyUsage(state: QuipRunState, key: QuipKey, rd: number): number {
  const hist = state.fireHistory[key];
  if (!hist) return 0;
  let sum = 0;
  for (const r of hist) {
    const age = rd - r;
    if (age >= 1) sum += Math.pow(0.82, age - 1);
  }
  return sum;
}

function recordUse(state: QuipRunState, key: QuipKey, rd: number): void {
  (state.fireHistory[key] ??= []).push(rd);
  state.lastFiredRound[key] = rd;
}

function finishRound(state: QuipRunState, tier: QuipTier, heartsBefore: number, heartsAfter: number): void {
  state.prevRoundTimeout = tier === 'timeout';
  state.prevRoundHeartLoss = heartsAfter < heartsBefore;
}

// ---------------------------------------------------------------------------
// Deterministic Reducer: stepQuipEngine(state, telemetry) -> QuipDecision
// ---------------------------------------------------------------------------

export function stepQuipEngine(state: QuipRunState, raw: RoundTelemetry): QuipDecision {
  const {
    roundIdx: rd,
    tier,
    layer,
    answerSec,
    timerSec,
    semanticRejects,
    typoConfirmations,
    autocorrectSaved,
    hintProbe,
    duplicateAttempts,
    keystrokes,
    ttfkSec,
    watchdogCommitted,
    deletedBetterTier,
    tabAwaySec,
    typedBeforeAwayFrac,
    pasted,
    propClicksPrevReveal,
    hideTogglesPrevReveal,
    heartsBefore,
    heartsAfter,
    passedPersonalBest,
    crossedMilestone,
  } = raw;

  const rank = TIER_RANK[tier];
  state.roundsSeen += 1;
  const totalN = state.roundsSeen;
  const p = curveParams(totalN);

  const isAwayOrPaste = (tabAwaySec >= 2.5 && tabAwaySec <= 22 && typedBeforeAwayFrac < 0.5) || pasted;
  if (rank > 0) {
    if (isAwayOrPaste) {
      state.awayOrPasteRanks.push(rank);
      if (RARE_TIERS.has(tier)) state.awayRareRounds += 1;
    } else {
      state.normalRanks.push(rank);
    }
    if (state.mode === 'endless') {
      if (heartsBefore === 1) state.brinkRanks.push(rank);
      else state.safeHeartRanks.push(rank);
    }
  }

  state.totalAutocorrects += typoConfirmations;
  state.totalDuplicates += duplicateAttempts;

  // --- 1. Update Continuous Dimensions ---
  let cDepthId = 0;
  let depthPole: 'shallow' | 'deep' | undefined;
  let cDepthBrk = 0;
  let depthBrkPole: 'break-up' | 'break-down' | undefined;
  let cOsc = 0;

  if (rank > 0) {
    state.depth.consecMasked = 0;
    const xDepth = (rank - 1) / 5;
    const [deltaBrk, zBrk] = updateTracker(state.depth, xDepth, totalN);

    cDepthBrk = state.depth.cAnc * sign('breakSpreads', zBrk) * sign('breakDistance', deltaBrk);
    if (state.prevRoundTimeout && RARE_TIERS.has(tier) && rd >= 1) {
      cDepthBrk = Math.max(cDepthBrk, 0.62);
      depthBrkPole = 'break-up';
    } else if (cDepthBrk > 0) {
      depthBrkPole = state.depth.uFast > state.depth.uAnc ? 'break-up' : 'break-down';
    }

    if (cDepthBrk >= FLOOR.habit) {
      state.depth.breakStreak += 1;
      state.depth.outlierMask[state.depth.outlierMask.length - 1] = true;
      state.depth.lastBreakRound = rd;
      if (state.mode === 'endless' && state.depth.breakStreak >= 3) {
        state.depth.eraStart = Math.max(0, state.depth.history.length - 3);
        recomputeTracker(state.depth, totalN);
        state.depth.cAnc = 0;
        state.depth.breakStreak = 0;
      }
    } else {
      state.depth.breakStreak = 0;
    }

    const dEraN = eraLen(state.depth);
    const rampD = weibullRamp(dEraN, p.tau);
    const extSh = sign('shallow', state.depth.uSlow);
    const extDp = sign('deep', state.depth.uSlow);
    const extD = extSh >= extDp ? extSh : extDp;
    depthPole = extSh >= extDp ? 'shallow' : 'deep';
    cDepthId = rampD * extD * stability(sigSlow(state.depth), HALF_SURE_SPREAD.depth);

    // Daily has 7 rounds: the ramp above rarely gets a strong player to "deep" in time. Three answered rounds in a row
    // at Memory leak or deeper (x >= 0.4) count as deep on their own.
    const last3 = state.depth.history.slice(-3);
    if (state.mode === 'daily' && last3.length === 3 && last3.every((x) => x >= 0.4) && cDepthId < DAILY_DEEP_CONF) {
      cDepthId = DAILY_DEEP_CONF;
      depthPole = 'deep';
    }

    if (state.mode === 'endless' && state.depth.n >= 18 && state.depth.peak6Avg - state.depth.uSlow >= 0.28) {
      cDepthBrk = Math.max(cDepthBrk, 0.58);
      depthBrkPole = 'break-down';
    }

    const tightBase = dEraN >= 2 && (state.depth.uSlow <= 0.35 || state.depth.uSlow >= 0.65) && sigSlow(state.depth) <= 0.2;
    if ((cDepthId >= 0.3 || tightBase) && cDepthBrk < 0.3) {
      state.depth.cAnc = Math.max(cDepthId, dEraN >= 3 && tightBase ? 0.65 : 0.45);
      state.depth.uAnc = state.depth.uSlow;
      state.depth.sigAnc = sigSlow(state.depth);
    } else if (cDepthId < 0.25 && cDepthBrk < 0.3) {
      state.depth.cAnc *= 0.8;
    }

    const reboundAfterBreak = rd - state.depth.lastBreakRound === 1 && Math.abs(xDepth - state.depth.uAnc) <= 0.2;
    if (dEraN >= 4 && !reboundAfterBreak) {
      const eraVals = state.depth.history.slice(state.depth.eraStart);
      const sigDiffs: number[] = [];
      for (let i = 1; i < eraVals.length; i++) {
        const dx = eraVals[i]! - eraVals[i - 1]!;
        if (Math.abs(dx) >= 0.25) sigDiffs.push(dx);
      }
      let signFlips = 0;
      for (let i = 1; i < sigDiffs.length; i++) {
        if (sigDiffs[i]! * sigDiffs[i - 1]! < 0) signFlips += 1;
      }
      if (signFlips >= 2) {
        const eta = state.depth.ewmaJump / Math.max(Math.SQRT2 * sigSlow(state.depth), 0.15);
        const rampOsc = weibullRamp(dEraN - 1, p.tau);
        cOsc = rampOsc * sign('swingJump', state.depth.ewmaJump) * sign('swingOverChance', eta);
      }
    }
  } else {
    state.depth.consecMasked += 1;
    state.depth.cAnc *= 0.85;
  }

  const effRejects = hintProbe ? 0 : semanticRejects;
  const xFuzz = clamp(effRejects / 3, 0, 1);
  const [fDelta] = updateTracker(state.fuzzer, xFuzz, totalN);
  const cFuzz = weibullRamp(state.fuzzer.n, p.tau) * sign('fuzzer', state.fuzzer.uSlow);
  let cCleaned = 0;
  if (state.fuzzer.cAnc >= FLOOR.change && effRejects === 0 && tier !== 'womm' && rank > 0) {
    cCleaned = state.fuzzer.cAnc * sign('cleanedUp', fDelta);
  }
  if (cFuzz >= FLOOR.change) {
    state.fuzzer.cAnc = cFuzz;
    state.fuzzer.uAnc = state.fuzzer.uSlow;
    state.fuzzer.sigAnc = sigSlow(state.fuzzer);
  }

  const xWomm = tier === 'womm' ? 1 : 0;
  updateTracker(state.womm, xWomm, totalN);
  const cWomm =
    weibullRamp(state.womm.n, p.tau) *
    sign('womm', state.womm.uSlow) *
    stability(sigSlow(state.womm), HALF_SURE_SPREAD.womm);

  let cTempo = 0;
  let tempoPole: 'reflexive' | 'clock-rider' | undefined;
  const timeFrac = clamp(answerSec / Math.max(1, timerSec), 0, 1);
  if (rank > 0) {
    updateTracker(state.tempo, timeFrac, totalN);
    const rampT = weibullRamp(state.tempo.n, p.tau);
    const extFast = sign('reflexive', state.tempo.uSlow);
    const extSlow = sign('clockRider', state.tempo.uSlow);
    const extT = extFast >= extSlow ? extFast : extSlow;
    tempoPole = extFast >= extSlow ? 'reflexive' : 'clock-rider';
    cTempo = rampT * extT * stability(sigSlow(state.tempo), HALF_SURE_SPREAD.tempo);
  }

  const xIdle = rank === 0 && keystrokes === 0 ? 1 : 0;
  updateTracker(state.idleSkip, xIdle, totalN);
  const cIdle =
    weibullRamp(state.idleSkip.n, p.tau) *
    sign('idle', state.idleSkip.uSlow) *
    stability(sigSlow(state.idleSkip), HALF_SURE_SPREAD.idle);

  const oneOffBudgetLabel = () =>
    state.mode === 'daily'
      ? `${state.midRunOneOffsCount} / 1 used`
      : rd - state.lastOneOffRound >= p.oneOffGap
        ? 'Ready'
        : `Cooldown (${p.oneOffGap - (rd - state.lastOneOffRound)} rds left)`;

  const buildTelemetry = () => ({
    answerSec: Math.round(answerSec * 10) / 10,
    timerSec: Math.round(timerSec * 10) / 10,
    timePct: Math.round(timeFrac * 100),
    ttfkSec: Math.round(ttfkSec * 10) / 10,
    keystrokes,
    semanticRejects,
    hintProbe,
    significantFuzzy: autocorrectSaved,
    totalSignificantFuzzy: state.totalAutocorrects,
    duplicateAttempts,
    deletedBetterTier,
    tabAwaySec: Math.round(tabAwaySec * 10) / 10,
    pasted,
    propClicksPrevReveal,
    hideTogglesPrevReveal,
    heartsBefore,
    heartsAfter,
    oneOffBudget: oneOffBudgetLabel(),
  });

  const buildDimRows = (winnerKey: QuipKey, blockedByKey: ReadonlyMap<string, string>, cooldownByKey: ReadonlyMap<string, number>): DimDebugRow[] => {
    const statusFor = (key: DimDebugRow['pole'], conf: number, floor: number, masked = false): { status: DimDebugRow['status']; reason?: string } => {
      if (masked) return { status: 'masked', reason: 'Timeout round (depth masked)' };
      if (winnerKey === key || winnerKey.split('+').includes(key)) return { status: 'winner' };
      const blk = blockedByKey.get(key);
      if (blk) return { status: 'blocked', reason: blk };
      const cdLeft = cooldownByKey.get(key);
      if (cdLeft !== undefined) return { status: 'cooldown', reason: `On cooldown (${cdLeft} rd${cdLeft === 1 ? '' : 's'} left)` };
      if (conf >= floor) return { status: 'eligible' };
      return { status: 'below-floor', reason: `Needs ${Math.round(floor * 100)}% confidence` };
    };

    const broke = cDepthBrk >= FLOOR.change ? depthBrkPole : undefined;
    const depthKey = broke ?? depthPole ?? 'balanced';
    const depthConf = broke ? cDepthBrk : cDepthId * Math.pow(0.85, state.depth.consecMasked);
    const depthFloor = broke ? FLOOR.change : FLOOR.habit;
    const avgRank = (1 + state.depth.uSlow * 5).toFixed(1);
    const fastRank = (1 + state.depth.uFast * 5).toFixed(1);
    const depthSt = statusFor(depthKey, depthConf, depthFloor, rank === 0);

    const discKey = cCleaned >= FLOOR.change ? 'cleaned-up' : cWomm >= cFuzz ? 'womm-habit' : 'fuzzer';
    const discConf = cCleaned >= FLOOR.change ? cCleaned : Math.max(cWomm, cFuzz);
    const discFloor = cCleaned >= FLOOR.change ? FLOOR.change : FLOOR.habit;
    const discSt = statusFor(discKey, discConf, discFloor, rank === 0);

    const tempoKey = rank === 0 ? 'idle-skipper' : (tempoPole ?? 'moderate');
    const tempoConf = rank === 0 ? cIdle : cTempo;
    const tempoSt = statusFor(tempoKey, tempoConf, FLOOR.habit, false);

    const oscSt = statusFor('oscillating', cOsc, FLOOR.habit, rank === 0);

    return [
      {
        dimension: 'Depth',
        pole: depthKey,
        confidence: Math.round(depthConf * 100) / 100,
        floor: depthFloor,
        ...depthSt,
        detail: `Avg tier ${avgRank}/6 · Recent ${fastRank}/6 · Spread ${(sigSlow(state.depth) * 100).toFixed(0)}%`,
      },
      {
        dimension: 'Input Discipline',
        pole: discKey,
        confidence: Math.round(discConf * 100) / 100,
        floor: discFloor,
        ...discSt,
        detail: `Rejects ${effRejects} · Fuzz avg ${(state.fuzzer.uSlow * 100).toFixed(0)}% · WOMM rate ${(state.womm.uSlow * 100).toFixed(0)}%`,
      },
      {
        dimension: 'Clock Tempo',
        pole: tempoKey,
        confidence: Math.round(tempoConf * 100) / 100,
        floor: FLOOR.habit,
        ...tempoSt,
        detail: rank === 0 ? `Idle skip rate ${(state.idleSkip.uSlow * 100).toFixed(0)}%` : `This rd ${Math.round(timeFrac * 100)}% of clock · Avg ${(state.tempo.uSlow * 100).toFixed(0)}%`,
      },
      {
        dimension: 'Swinginess',
        pole: 'oscillating',
        confidence: Math.round(cOsc * 100) / 100,
        floor: FLOOR.habit,
        ...oscSt,
        detail: `Avg jump ${(state.depth.ewmaJump * 100).toFixed(0)}% · ${state.depth.n} answered rds`,
      },
    ];
  };

  // --- 2. Round 0 Special Handling (always clean neutral) ---
  if (rd === 0) {
    const quip = seededPick(NEUTRAL_QUIPS[tier], state.seed, rd, 'neutral', state.usedLines);
    state.usedLines.add(quip);
    finishRound(state, tier, heartsBefore, heartsAfter);
    return {
      roundIdx: rd,
      tier,
      chosenKey: `neutral:${tier}`,
      kind: 'neutral',
      quip,
      charLen: quip.length,
      confidence: 0,
      suppressed: [],
      topCandidates: [['neutral', 0, 1]],
      debug: {
        mode: state.mode,
        layer,
        reason: 'Round 0 always stays neutral (every run starts with a clean slate)',
        dimensions: buildDimRows(`neutral:${tier}`, new Map(), new Map()),
        lottery: [{ key: `neutral:${tier}`, kind: 'neutral', confidence: 0, basePriority: 1, recentUses: 0, usageMultiplier: 1, weight: 1, winChance: 1, won: true }],
        filtered: [],
        telemetry: buildTelemetry(),
      },
    };
  }

  // --- 3. Event Layer: Endless Stakes & Layer Milestones ---
  const suppressed: QuipDecision['suppressed'] = [];

  if (state.mode === 'endless') {
    if (crossedMilestone) {
      const mkey = `milestone-${crossedMilestone}` as const;
      if (!state.milestonesFired.has(mkey)) {
        state.milestonesFired.add(mkey);
        const quip = seededPick(STAKES_QUIPS[mkey], state.seed, rd, mkey, state.usedLines);
        state.usedLines.add(quip);
        finishRound(state, tier, heartsBefore, heartsAfter);
        return {
          roundIdx: rd,
          tier,
          chosenKey: mkey,
          kind: 'milestone',
          quip,
          charLen: quip.length,
          confidence: 1,
          suppressed: [],
          topCandidates: [[mkey, 1, 1]],
          debug: {
            mode: state.mode,
            layer,
            reason: 'Endless layer milestone pre-empted continuous dimensions',
            dimensions: buildDimRows(mkey, new Map(), new Map()),
            lottery: [{ key: mkey, kind: 'milestone', confidence: 1, basePriority: 1, recentUses: 0, usageMultiplier: 1, weight: 1, winChance: 1, won: true }],
            filtered: [],
            telemetry: buildTelemetry(),
          },
        };
      }
    }

    let stakesHit: StakesKey | null = null;
    if (tier === 'bitflip' && heartsAfter > heartsBefore) {
      stakesHit = 'healed';
      suppressed.push('break-up');
    } else if (heartsAfter === 1 && heartsBefore > 1) {
      stakesHit = 'brink';
      suppressed.push('idle-skipper');
    } else if (passedPersonalBest && !state.milestonesFired.has('new-best')) {
      stakesHit = 'new-best';
      state.milestonesFired.add('new-best');
    }

    if (stakesHit && rd - (state.lastFiredRound[stakesHit] ?? LONG_AGO) >= 3) {
      recordUse(state, stakesHit, rd);
      const quip = seededPick(STAKES_QUIPS[stakesHit], state.seed, rd, stakesHit, state.usedLines);
      state.usedLines.add(quip);
      finishRound(state, tier, heartsBefore, heartsAfter);
      return {
        roundIdx: rd,
        tier,
        chosenKey: stakesHit,
        kind: 'stakes',
        quip,
        charLen: quip.length,
        confidence: 1,
        suppressed,
        topCandidates: [[stakesHit, 1, 1]],
        debug: {
          mode: state.mode,
          layer,
          reason: 'Endless stakes event pre-empted continuous dimensions',
          dimensions: buildDimRows(stakesHit, new Map(), new Map()),
          lottery: [{ key: stakesHit, kind: 'stakes', confidence: 1, basePriority: 1, recentUses: 0, usageMultiplier: 1, weight: 1, winChance: 1, won: true }],
          filtered: [],
          telemetry: buildTelemetry(),
        },
      };
    }
  }

  // --- 4. One-Offs (Behavioral vs Mechanical Rescues) ---
  const MECHANICAL_RESCUES = new Set<OneOffKey>(['watchdog-commit', 'autocorrect-rescue']);
  const behavioralBudgetOk =
    (state.mode === 'daily' && state.midRunOneOffsCount < 1) ||
    (state.mode === 'endless' && rd - state.lastOneOffRound >= p.oneOffGap);
  const mechanicalBudgetOk = rd - state.lastOneOffRound >= 2;

  let triggeredOneOff: OneOffKey | null = null;
  let triggeredIsMechanical = false;
  if (behavioralBudgetOk || mechanicalBudgetOk) {
    let phoning = false;
    if (isAwayOrPaste && RARE_TIERS.has(tier) && state.awayOrPasteRanks.length > 0) {
      const avgAway = state.awayOrPasteRanks.reduce((a, b) => a + b, 0) / state.awayOrPasteRanks.length;
      const avgNorm = state.normalRanks.length > 0 ? state.normalRanks.reduce((a, b) => a + b, 0) / state.normalRanks.length : 2.0;
      const upliftOk = avgAway - avgNorm >= 1.2 || (pasted && state.awayOrPasteRanks.length === 1);
      const hasShallowPaste = state.awayOrPasteRanks.some((r) => r <= 2);
      if (upliftOk && !hasShallowPaste && (state.awayRareRounds >= 2 || pasted)) phoning = true;
    }

    const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;
    const checks: [OneOffKey, when: boolean, instead: QuipDecision['suppressed']][] = [
      ['phoning-a-friend', phoning, ['dead-air-huddle']],
      ['deleted-better', deletedBetterTier && rank > 0, []],
      ['priorities', propClicksPrevReveal >= 1 && (state.prevRoundTimeout || state.prevRoundHeartLoss), []],
      [
        'clutch-mode',
        state.mode === 'endless' &&
          heartsBefore === 1 &&
          RARE_TIERS.has(tier) &&
          state.brinkRanks.length >= 2 &&
          state.safeHeartRanks.length >= 2 &&
          avg(state.brinkRanks) - avg(state.safeHeartRanks) >= 1.8,
        [],
      ],
      [
        'autocorrect-rescue',
        (autocorrectSaved && RARE_TIERS.has(tier)) || (state.totalAutocorrects >= 3 && typoConfirmations > 0),
        [],
      ],
      ['sub-2s-sniper', RARE_TIERS.has(tier) && answerSec <= 2 && semanticRejects === 0, ['reflexive']],
      ['watchdog-commit', rank > 0 && watchdogCommitted, ['clock-rider']],
      ['dead-air-huddle', !phoning && RARE_TIERS.has(tier) && ttfkSec >= 14 && answerSec - ttfkSec <= 3 && semanticRejects === 0, []],
      ['duplicate-freeze', state.totalDuplicates >= 2 && duplicateAttempts > 0, []],
      ['curtain-peeker', hideTogglesPrevReveal >= 4, []],
    ];

    for (const [key, cond, sup] of checks) {
      if (!cond || state.oneOffsFired.has(key)) continue;
      const isMech = MECHANICAL_RESCUES.has(key);
      if (isMech ? !mechanicalBudgetOk : !behavioralBudgetOk) continue;
      triggeredOneOff = key;
      triggeredIsMechanical = isMech;
      suppressed.push(...sup);
      break;
    }
  }

  if (triggeredOneOff) {
    state.oneOffsFired.add(triggeredOneOff);
    state.lastOneOffRound = rd;
    if (!triggeredIsMechanical) state.midRunOneOffsCount += 1;
    const quip = seededPick(ONE_OFF_QUIPS[triggeredOneOff], state.seed, rd, triggeredOneOff, state.usedLines);
    state.usedLines.add(quip);
    finishRound(state, tier, heartsBefore, heartsAfter);
    return {
      roundIdx: rd,
      tier,
      chosenKey: triggeredOneOff,
      kind: 'one-off',
      quip,
      charLen: quip.length,
      confidence: 0.9,
      suppressed,
      topCandidates: [[triggeredOneOff, 0.9, 1]],
      debug: {
        mode: state.mode,
        layer,
        reason: triggeredIsMechanical
          ? `Mechanical rescue one-off triggered (behavioral budget: ${oneOffBudgetLabel()})`
          : `One-off triggered (budget: ${oneOffBudgetLabel()})`,
        dimensions: buildDimRows(triggeredOneOff, new Map(), new Map()),
        lottery: [{ key: triggeredOneOff, kind: 'one-off', confidence: 0.9, basePriority: 1, recentUses: 0, usageMultiplier: 1, weight: 1, winChance: 1, won: true }],
        filtered: [],
        telemetry: buildTelemetry(),
      },
    };
  }

  // --- 5. Continuous Dimensions (with current-round coherence gates & exponential recency decay) ---
  const candidates: Candidate[] = [];
  const filtered: FilteredDebugRow[] = [];
  const blockedByKey = new Map<DimKey, string>();
  const cooldownByKey = new Map<DimKey, number>();

  const coherenceError = (key: DimKey): string | null => {
    if (key === 'womm-habit' && tier !== 'womm') return `Needs WOMM this round (got ${tier})`;
    if (key === 'fuzzer' && effRejects <= 0) return 'Needs >= 1 semantic reject this round';
    if (key === 'clock-rider' && (timeFrac < 0.55 || answerSec < 11))
      return `Answered in ${Math.round(answerSec * 10) / 10}s (${Math.round(timeFrac * 100)}% of clock; needs >= 55% and >= 11s)`;
    if (key === 'reflexive' && timeFrac > 0.45) return `Answered in ${Math.round(timeFrac * 100)}% of clock (needs <= 45%)`;
    if (key === 'shallow' && rank > 2) return `Tier too deep for shallow (${tier})`;
    if (key === 'deep' && rank < (state.mode === 'daily' ? 3 : 4))
      return `Needs ${state.mode === 'daily' ? 'Memory leak' : 'Race'}+ this round (got ${tier})`;
    if (key === 'break-up' && rank < 3) return `Needs Memory leak+ for break-up (got ${tier})`;
    if (key === 'break-down' && rank > 3) return `Tier too deep for break-down (${tier})`;
    return null;
  };

  const addCand = (key: DimKey, { conf, weight: basePri, floor, cd }: { conf: number; weight: number; floor: number; cd: number }) => {
    if (conf < floor) return;
    if (suppressed.includes(key)) {
      blockedByKey.set(key, 'Suppressed by higher-priority event');
      filtered.push({ key, confidence: Math.round(conf * 100) / 100, reason: 'Suppressed by event' });
      return;
    }
    const cohErr = coherenceError(key);
    if (cohErr) {
      blockedByKey.set(key, cohErr);
      filtered.push({ key, confidence: Math.round(conf * 100) / 100, reason: cohErr });
      return;
    }
    const elapsed = rd - (state.lastFiredRound[key] ?? LONG_AGO);
    if (elapsed < cd) {
      const left = cd - elapsed;
      cooldownByKey.set(key, left);
      filtered.push({ key, confidence: Math.round(conf * 100) / 100, reason: `On cooldown (${left} rd${left === 1 ? '' : 's'} left)` });
      return;
    }
    const eff = basePri * Math.pow(conf, 1.5) * usageDecay(recencyUsage(state, key, rd));
    candidates.push({ key, kind: 'dim', confidence: conf, basePriority: basePri, effectiveWeight: eff });
  };

  const habit = { floor: FLOOR.habit, cd: p.dimCd };
  const change = { floor: FLOOR.change, cd: p.brkCd };
  if (rank > 0) {
    if (cDepthBrk >= FLOOR.change && depthBrkPole) addCand(depthBrkPole, { conf: cDepthBrk, weight: 1.25, ...change });
    else if (cDepthId >= FLOOR.habit && depthPole) addCand(depthPole, { conf: cDepthId * Math.pow(0.85, state.depth.consecMasked), weight: 1, ...habit });
    if (cOsc >= FLOOR.habit) addCand('oscillating', { conf: cOsc, weight: 0.85, ...habit });
    if (cCleaned >= FLOOR.change) addCand('cleaned-up', { conf: cCleaned, weight: 1.05, ...change });
    else if (cWomm >= FLOOR.habit) addCand('womm-habit', { conf: cWomm, weight: 0.95, ...habit });
    else if (cFuzz >= FLOOR.habit) addCand('fuzzer', { conf: cFuzz, weight: 0.95, ...habit });
    if (cTempo >= FLOOR.habit && tempoPole) addCand(tempoPole, { conf: cTempo, weight: 0.9, ...habit });
  } else if (cIdle >= FLOOR.habit) addCand('idle-skipper', { conf: cIdle, weight: 0.9, ...habit });

  const activeByKey = new Map(candidates.map((c) => [c.key, c]));
  const pairCandidates: Candidate[] = [];
  for (const pairKey of PAIR_KEYS) {
    const [k1, k2] = halvesOf(pairKey);
    const c1 = activeByKey.get(k1);
    const c2 = activeByKey.get(k2);
    if (!c1 || !c2) continue;
    const pairCd = p.dimCd + 1;
    const elapsed = rd - (state.lastFiredRound[pairKey] ?? LONG_AGO);
    if (elapsed < pairCd) {
      const left = pairCd - elapsed;
      filtered.push({ key: pairKey, confidence: Math.round(Math.sqrt(c1.confidence * c2.confidence) * 100) / 100, reason: `Pair on cooldown (${left} rd${left === 1 ? '' : 's'} left)` });
      continue;
    }
    const conf = Math.sqrt(c1.confidence * c2.confidence);
    const eff = 1.15 * Math.pow(conf, 1.5) * usageDecay(recencyUsage(state, pairKey, rd));
    pairCandidates.push({ key: pairKey, kind: 'pair', confidence: conf, basePriority: 1.15, effectiveWeight: eff });
  }

  const allCands = [...candidates, ...pairCandidates];
  const neutralWeight = allCands.length > 0 ? p.neutralW : 1.0;
  const pool: Candidate[] = [
    ...allCands,
    { key: `neutral:${tier}`, kind: 'neutral', confidence: 0, basePriority: neutralWeight, effectiveWeight: neutralWeight },
  ];

  const totalW = pool.reduce((s, c) => s + c.effectiveWeight, 0);
  const roll = seededFloat(state.seed, rd, 'draw') * totalW;
  let acc = 0;
  let winner = pool[pool.length - 1]!;
  for (const c of pool) {
    acc += c.effectiveWeight;
    if (roll <= acc) {
      winner = c;
      break;
    }
  }

  const lottery: CandidateDebugRow[] = [...pool]
    .sort((a, b) => b.effectiveWeight - a.effectiveWeight)
    .map((c) => {
      const recency = c.kind === 'neutral' ? 0 : recencyUsage(state, c.key, rd);
      return {
        key: c.key,
        kind: c.kind,
        confidence: Math.round(c.confidence * 100) / 100,
        basePriority: c.basePriority,
        recentUses: Math.round(recency * 100) / 100,
        usageMultiplier: c.kind === 'neutral' ? 1 : Math.round(usageDecay(recency) * 100) / 100,
        weight: Math.round(c.effectiveWeight * 100) / 100,
        winChance: totalW > 0 ? Math.round((c.effectiveWeight / totalW) * 100) / 100 : 0,
        won: c.key === winner.key,
      };
    });

  const winRow = lottery.find((r) => r.won);
  const reason =
    allCands.length === 0
      ? 'No dimension cleared floor, coherence, and cooldown — fell back to neutral'
      : `Weighted draw (${Math.round((winRow?.winChance ?? 0) * 100)}% chance among ${pool.length} eligible lines)`;

  let rawLine: string;
  if (winner.kind === 'neutral') {
    rawLine = seededPick(NEUTRAL_QUIPS[tier], state.seed, rd, 'neutral', state.usedLines);
    state.lastFrame = '';
  } else if (winner.kind === 'pair') {
    const [k1, k2] = halvesOf(winner.key);
    const forms = CURATED_PAIRS[winner.key];
    const legal = forms.filter((f) => f[0] !== state.lastFrame);
    const chosenForms = legal.length > 0 ? legal : forms;
    const idx = Math.floor(seededFloat(state.seed, rd, winner.key) * chosenForms.length) % chosenForms.length;
    const [chosenFrame, line] = chosenForms[idx]!;
    rawLine = line;
    state.lastFrame = chosenFrame;
    recordUse(state, winner.key, rd);
    recordUse(state, k1, rd);
    recordUse(state, k2, totalN < 10 ? rd - 1 : rd);
  } else {
    rawLine = seededPick(DIM_QUIPS[winner.key], state.seed, rd, winner.key, state.usedLines);
    state.lastFrame = '';
    recordUse(state, winner.key, rd);
  }

  const quip = rawLine.replace('{layer}', layer);
  state.usedLines.add(rawLine);
  const topCandidates: QuipDecision['topCandidates'] = [...pool]
    .sort((a, b) => b.effectiveWeight - a.effectiveWeight)
    .slice(0, 4)
    .map((c) => [c.key, Math.round(c.confidence * 100) / 100, Math.round(c.effectiveWeight * 100) / 100]);

  finishRound(state, tier, heartsBefore, heartsAfter);
  return {
    roundIdx: rd,
    tier,
    chosenKey: winner.key,
    kind: winner.kind,
    quip,
    charLen: quip.length,
    confidence: Math.round(winner.confidence * 100) / 100,
    suppressed,
    topCandidates,
    debug: {
      mode: state.mode,
      layer,
      reason,
      dimensions: buildDimRows(winner.key, blockedByKey, cooldownByKey),
      lottery,
      filtered,
      telemetry: buildTelemetry(),
    },
  };
}


export interface SerializedQuipRunState extends Omit<QuipRunState, 'usedLines' | 'oneOffsFired' | 'milestonesFired'> {
  usedLines: string[];
  oneOffsFired: OneOffKey[];
  milestonesFired: StakesKey[];
}

export function serializeRunState(st: QuipRunState): SerializedQuipRunState {
  return {
    ...st,
    usedLines: [...st.usedLines],
    oneOffsFired: [...st.oneOffsFired],
    milestonesFired: [...st.milestonesFired],
  };
}

export function deserializeRunState(raw: SerializedQuipRunState): QuipRunState {
  return {
    ...raw,
    usedLines: new Set(raw.usedLines ?? []),
    oneOffsFired: new Set(raw.oneOffsFired ?? []),
    milestonesFired: new Set(raw.milestonesFired ?? []),
  };
}

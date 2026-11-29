import { isSignificantFuzzyMatch } from '../core/match';
import { layerAt, layerIndexAt, layersFor } from '../core/modes';
import type { TierId } from '../core/tiers';
import { browserStorage } from '../game/daily-save';
import { loadBest } from '../game/endless-save';
import type { Game, Round } from '../game/game';
import { manualStore } from '../game/manual';
import { statsKey } from '../game/stats';
import type { Hud } from '../ui/hud';

export type QuipTier = TierId | 'timeout';
export type QuipMode = 'daily' | 'endless';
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

const RARE_TIERS = new Set<QuipTier>(['race', 'heisenbug', 'bitflip']);

export interface RoundTelemetry {
  roundIdx: number;
  tier: QuipTier;
  layer?: string;
  answerSec?: number;
  timerSec?: number;
  semanticRejects?: number;
  typoConfirmations?: number;
  autocorrectSaved?: boolean;
  hintProbe?: boolean;
  duplicateAttempts?: number;
  keystrokes?: number;
  ttfkSec?: number;
  watchdogCommitted?: boolean;
  deletedBetterTier?: boolean;
  tabAwaySec?: number;
  typedBeforeAwayFrac?: number;
  pasted?: boolean;
  propClicksPrevReveal?: number;
  hideTogglesPrevReveal?: number;
  heartsBefore?: number;
  heartsAfter?: number;
  passedPersonalBest?: boolean;
  crossedMilestone?: 'ring-2' | 'uarch' | 'landauer' | null;
  revengeRun?: boolean;
  dailyStreak?: number;
  returnGapDays?: number;
}

interface DimTracker {
  n: number;
  history: number[];
  eraStart: number;
  uFast: number;
  uSlow: number;
  vSlow: number;
  cAnc: number;
  uAnc: number;
  sigAnc: number;
  breakStreak: number;
  ewmaJump: number;
  first10Sum: number;
  first10N: number;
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
  fireHistory: Record<string, number[]>;
  lastFiredRound: Record<string, number>;
  usedLines: Set<string>;
  lastFrame: string;
  oneOffsFired: Set<string>;
  lastOneOffRound: number;
  midRunOneOffsCount: number;
  milestonesFired: Set<string>;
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

interface Candidate {
  key: string;
  dim: string;
  kind: QuipKind;
  confidence: number;
  basePriority: number;
  effectiveWeight: number;
  frame: string;
}

export interface DimDebugRow {
  dimension: string;
  pole: string;
  confidence: number;
  floor: number;
  status: 'eligible' | 'winner' | 'below-floor' | 'blocked' | 'cooldown' | 'masked';
  detail: string;
  reason?: string;
}

export interface CandidateDebugRow {
  key: string;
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
  key: string;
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
  chosenKey: string;
  kind: QuipKind;
  quip: string;
  charLen: number;
  confidence: number;
  suppressed: string[];
  topCandidates: [string, number, number][];
  debug: QuipDebugSnapshot;
}

// ---------------------------------------------------------------------------
// Prose Pools (all <= 60 chars even with longest Endless layer name, no '!')
// ---------------------------------------------------------------------------

export const NEUTRAL_QUIPS: Record<QuipTier, readonly string[]> = {
  'off-by-one': [
    'First thing on everyone’s mind.',
    'Counts, and almost everyone said it.',
    'Right at the top of the list.',
    'Hard to miss. Easy to guess.',
    'The default answer for a reason.',
  ],
  womm: [
    'Felt obscure. Half the room picked it.',
    'Everyone’s favorite “secret” answer.',
    'Clever, and somehow still crowded.',
    'A niche pick that isn’t niche anymore.',
    'Reproduced locally by almost everyone.',
  ],
  npe: [
    'A step past the obvious.',
    'Common enough, though not first to mind.',
    'Past the front row, still well known.',
    'A familiar name, just slightly buried.',
    'You skipped the headline and grabbed this.',
  ],
  leak: [
    'Most players walked right past this one.',
    'Quietly sitting below the surface.',
    'Fewer people think to look here.',
    'Starting to thin out down here.',
    'Not many reached this far back.',
  ],
  race: [
    'Hard to reproduce. Few players landed here.',
    'Now you’re pulling from the back shelf.',
    'Rare timing. Almost nobody grabs this.',
    'Only a handful of players remember this.',
    'Blink and you’d have missed it.',
  ],
  heisenbug: [
    'Usually disappears the second you think of it.',
    'A deep cut. Almost everyone misses this.',
    'That one hides from nearly everyone.',
    'You weren’t supposed to spot that.',
    'Barely on the map, and you still found it.',
  ],
  bitflip: [
    'Cosmic ray territory. Almost nobody finds this.',
    'One stray particle in a million guesses.',
    'The rarest answer on the board. You found it.',
    'Statistically unlikely, yet here you are.',
    'Nobody expects anyone to type that.',
  ],
  timeout: ['No answer, so no frames this round.'],
};

export const DIM_QUIPS: Record<string, readonly string[]> = {
  shallow: [
    'Still sightseeing near the surface.',
    'Holding steady in the shallow end.',
    'Staying comfortably close to {layer}.',
    'One frame at a time up here.',
  ],
  deep: [
    'Right through {layer} without blinking.',
    'Living down in the deep end of the stack.',
    'Consistently pulling from the bottom shelf.',
    'Another deep cut. Not slowing down.',
  ],
  'break-up': [
    'Quiet all stack, then you pull that.',
    'Out of nowhere, straight into {layer}.',
    'Broke off the surface in one jump.',
    'Sharp recovery. Straight down the stack.',
  ],
  'break-down': [
    'Peak frame early, steady decay to exit.',
    'Back toward the surface after all that digging.',
    'Losing depth after a strong stretch.',
    'Taking a breather after the deep end.',
  ],
  fuzzer: [
    'Threw inputs at the parser until one stuck.',
    'Brute-forcing the prompt one guess at a time.',
    'Noisy input stream. Something finally matched.',
  ],
  'womm-habit': [
    'Works on your machine. Nowhere else.',
    'Committed to the cliché picks this run.',
    'Collected another WOMM. Testing the glitch shader.',
  ],
  'cleaned-up': [
    'Stopped fuzzing. Found a clean symbol.',
    'Noise cleared. First-try match.',
  ],
  reflexive: [
    'Muscle memory beat the parser.',
    'Zero hesitation on the keyboard.',
    'Snap-locking prompts before the clock moves.',
  ],
  'clock-rider': [
    'Milking every last tick on the watchdog.',
    'Consistently cutting it close on the clock.',
    'No rush. The watchdog can wait.',
  ],
  'idle-skipper': [
    'Skipped that branch. Zero keystrokes.',
    'Hands off the keyboard on that one.',
  ],
  oscillating: [
    'No stable depth. Just alternating extremes.',
    'Feast or famine across this stack.',
    'Swinging from surface to basement and back.',
  ],
};

export const CURATED_PAIRS: Record<string, readonly (readonly [string, string])[]> = {
  'fuzzer+deep': [
    ['parallel', 'Still spamming inputs. Still unwinding far.'],
    ['pivot', 'Spammed the parser, yet still landed deep.'],
  ],
  'fuzzer+shallow': [
    ['parallel', 'Still spamming inputs. Still dropping one frame.'],
    ['pair', 'Threw guesses at it. Still took the default.'],
  ],
  'clock-rider+shallow': [
    ['pair', 'Burned the whole clock. Still took the default.'],
    ['parallel', 'Still hugging the clock. Still dropping one frame.'],
  ],
  'clock-rider+deep': [
    ['pair', 'Took every second. Found the deep symbol.'],
    ['pivot', 'Burned the clock, yet landed in {layer}.'],
  ],
  'reflexive+shallow': [
    ['parallel', 'Still locking fast. Still hugging the surface.'],
    ['pair', 'Instant submit. One frame down.'],
  ],
  'reflexive+deep': [
    ['pair', 'No hesitation. Straight into {layer}.'],
    ['parallel', 'Still twitch-locking. Still unwinding deep.'],
  ],
  'womm-habit+break-up': [
    ['pivot', 'Leaned on WOMM all stack, then pulled a real cut.'],
  ],
};

export const STAKES_QUIPS: Record<string, readonly string[]> = {
  brink: [
    'One heart left. Still refusing to segfault.',
    'Down to the last heart. Watch the clock.',
  ],
  healed: [
    'Bit Flip patched a heart back in.',
    'Cosmic ray bought you another heart.',
  ],
  'new-best': [
    'Deeper than you’ve ever been.',
    'New personal depth record on this run.',
  ],
  'milestone-ring-2': [
    'Below the hypervisor. Time stops down here.',
    'Entered Ring -2. The OS is frozen above you.',
  ],
  'milestone-uarch': [
    'Past the firmware, into branch predictors.',
    'Inside microarchitecture. Bare metal ahead.',
  ],
  'milestone-landauer': [
    'Thermodynamic floor. One bit at a time.',
    'Landauer’s limit. Nowhere deeper to go.',
  ],
};

export const ONE_OFF_QUIPS: Record<string, readonly string[]> = {
  'deleted-better': [
    'Had a deeper symbol. Backspaced out of it.',
    'Typed a rarer answer, then talked yourself out.',
  ],
  'hint-baiter': [
    'Paid the two-guess toll for the hint.',
    'Two probe inputs to unlock the hint. Clean.',
  ],
  'autocorrect-rescue': [
    'Saved by fuzzy matching. Barely.',
    'The parser is doing heavy lifting today.',
  ],
  'duplicate-freeze': [
    'Still on the stack from earlier.',
    'Tried to push a frame that’s already there.',
  ],
  'sub-2s-sniper': [
    'Sub-two-second submit. Either genius or cached.',
    'Under two seconds for a rare cut.',
  ],
  'watchdog-commit': [
    'Watchdog flushed the buffer. It compiled.',
    'Committed by timeout. Still valid.',
    'The watchdog hit Enter for you.',
  ],
  'dead-air-huddle': [
    'Long silence, then straight to the answer.',
    'Quiet for most of the clock, then a clean hit.',
  ],
  'clutch-mode': [
    'Coasts on three hearts. Hunts Bit Flips on one.',
    'One heart left seems to sharpen your aim.',
  ],
  priorities: [
    'Lost a heart, cataloged a prop. Priorities.',
    'Ignoring the stack trace to poke the scenery.',
  ],
  'curtain-peeker': [
    'The stack does not change when you blink.',
    'Toggled the veil repeatedly. Still the same stack.',
  ],
  'phoning-a-friend': [
    'Context switch detected. Convenient timing.',
    'External lookup returned a rare symbol.',
    'Left the tab. Came back with a rare pick.',
  ],
  'revenge-run': ['Straight to Endless after that Daily. Noted.'],
  'reliable-cron': ['Day after day. Reliable cron job.'],
  'cold-boot': ['Cold boot after a few days away.'],
};

// ---------------------------------------------------------------------------
// Math Core
// ---------------------------------------------------------------------------

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seededFloat(seed: number, roundIdx: number, salt: string): number {
  const s = `${seed}:${roundIdx}:${salt}`;
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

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
    eraStart: 0,
    uFast: 0.5,
    uSlow: 0.5,
    vSlow: 0,
    cAnc: 0,
    uAnc: 0.5,
    sigAnc: 0.15,
    breakStreak: 0,
    ewmaJump: 0,
    first10Sum: 0,
    first10N: 0,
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
    lastOneOffRound: -99,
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

interface ModeParams {
  hSlowMin: number;
  hSlowMax: number;
  hSlowSlope: number;
  hFastMin: number;
  hFastMax: number;
  hFastSlope: number;
  hJumpMin: number;
  hJumpMax: number;
  hJumpSlope: number;
  tau: number;
  dimCd: number;
  brkCd: number;
  oneOffGap: number;
  neutralW: number;
}

function modeParams(mode: QuipMode): ModeParams {
  if (mode === 'daily') {
    return {
      hSlowMin: 2.5,
      hSlowMax: 4.5,
      hSlowSlope: 0.35,
      hFastMin: 1.8,
      hFastMax: 1.8,
      hFastSlope: 0,
      hJumpMin: 2.5,
      hJumpMax: 4.0,
      hJumpSlope: 0.25,
      tau: 1.15,
      dimCd: 2,
      brkCd: 2,
      oneOffGap: 99,
      neutralW: 0.16,
    };
  }
  return {
    hSlowMin: 2.5,
    hSlowMax: 11.0,
    hSlowSlope: 0.35,
    hFastMin: 1.8,
    hFastMax: 3.5,
    hFastSlope: 0.05,
    hJumpMin: 2.5,
    hJumpMax: 7.0,
    hJumpSlope: 0.25,
    tau: 1.6,
    dimCd: 3,
    brkCd: 4,
    oneOffGap: 5,
    neutralW: 0.34,
  };
}

function weibullRamp(nObs: number, tau: number): number {
  const r = nObs - 1;
  if (r <= 0) return 0;
  return 1 - Math.exp(-Math.pow(r / tau, 1.5));
}

function stability(sig: number, ref = 0.22): number {
  const q = sig / ref;
  return 1 / (1 + q * q);
}

function sigSlow(tr: DimTracker): number {
  return Math.sqrt(Math.max(0, tr.vSlow));
}

function eraLen(tr: DimTracker): number {
  return tr.history.length - tr.eraStart;
}

function expMeanVar(vals: readonly number[], alpha: number): [number, number] {
  const m = vals.length;
  if (m === 0) return [0.5, 0];
  if (m === 1) return [vals[0]!, 0];
  const decay = 1 - alpha;
  let wSum = 0;
  let uSum = 0;
  const ws = new Array<number>(m);
  for (let i = 0; i < m; i++) {
    const w = Math.pow(decay, m - 1 - i);
    ws[i] = w;
    wSum += w;
    uSum += w * vals[i]!;
  }
  const mean = uSum / wSum;
  let vSum = 0;
  for (let i = 0; i < m; i++) {
    const d = vals[i]! - mean;
    vSum += ws[i]! * d * d;
  }
  return [mean, vSum / wSum];
}

function recomputeTracker(tr: DimTracker, p: ModeParams): void {
  const vals = tr.history.slice(tr.eraStart);
  const m = vals.length;
  if (m === 0) return;
  const hSlow = clamp(2.0 + p.hSlowSlope * m, p.hSlowMin, p.hSlowMax);
  const hFast = clamp(1.8 + p.hFastSlope * m, p.hFastMin, p.hFastMax);
  const hJump = clamp(2.0 + p.hJumpSlope * m, p.hJumpMin, p.hJumpMax);
  const aSlow = 2 / (hSlow + 1);
  const aFast = 2 / (hFast + 1);
  const aJump = 2 / (hJump + 1);
  [tr.uSlow, tr.vSlow] = expMeanVar(vals, aSlow);
  [tr.uFast] = expMeanVar(vals, aFast);
  if (m >= 2) {
    const jumps: number[] = [];
    for (let i = 1; i < m; i++) jumps.push(Math.abs(vals[i]! - vals[i - 1]!));
    [tr.ewmaJump] = expMeanVar(jumps, aJump);
  } else {
    tr.ewmaJump = 0;
  }
}

function updateTracker(tr: DimTracker, x: number, p: ModeParams): [number, number] {
  tr.n += 1;
  tr.history.push(x);
  recomputeTracker(tr, p);

  const deltaBrk = Math.abs(tr.uFast - tr.uAnc);
  const zBrk = deltaBrk / Math.max(tr.sigAnc, 0.1);

  if (tr.first10N < 10) {
    tr.first10Sum += x;
    tr.first10N += 1;
  }

  return [deltaBrk, zBrk];
}

function usageDecay(count: number): number {
  return Math.pow(0.42, count);
}

function recentUses(state: QuipRunState, key: string, rd: number, window = 12): number {
  const hist = state.fireHistory[key];
  if (!hist) return 0;
  let c = 0;
  for (const r of hist) if (rd - r <= window) c += 1;
  return c;
}

function recordUse(state: QuipRunState, key: string, rd: number): void {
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
  const p = modeParams(state.mode);
  const rd = raw.roundIdx;
  const tier = raw.tier;
  const layer = raw.layer ?? 'Kernel';
  const answerSec = raw.answerSec ?? 10;
  const timerSec = raw.timerSec ?? 25;
  const semanticRejects = raw.semanticRejects ?? 0;
  const typoConfirmations = raw.typoConfirmations ?? 0;
  const autocorrectSaved = raw.autocorrectSaved ?? false;
  const hintProbe = raw.hintProbe ?? false;
  const duplicateAttempts = raw.duplicateAttempts ?? 0;
  const keystrokes = raw.keystrokes ?? 8;
  const ttfkSec = raw.ttfkSec ?? 3;
  const watchdogCommitted = raw.watchdogCommitted ?? false;
  const deletedBetterTier = raw.deletedBetterTier ?? false;
  const tabAwaySec = raw.tabAwaySec ?? 0;
  const typedBeforeAwayFrac = raw.typedBeforeAwayFrac ?? 0;
  const pasted = raw.pasted ?? false;
  const propClicksPrevReveal = raw.propClicksPrevReveal ?? 0;
  const hideTogglesPrevReveal = raw.hideTogglesPrevReveal ?? 0;
  const heartsBefore = raw.heartsBefore ?? 3;
  const heartsAfter = raw.heartsAfter ?? 3;
  const passedPersonalBest = raw.passedPersonalBest ?? false;
  const crossedMilestone = raw.crossedMilestone ?? null;
  const revengeRun = raw.revengeRun ?? false;
  const dailyStreak = raw.dailyStreak ?? 0;
  const returnGapDays = raw.returnGapDays ?? 0;

  const rank = TIER_RANK[tier];
  state.roundsSeen += 1;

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
  let depthPole = '';
  let cDepthBrk = 0;
  let depthBrkPole = '';
  let cOsc = 0;

  if (rank > 0) {
    state.depth.consecMasked = 0;
    const xDepth = (rank - 1) / 5;
    const [deltaBrk, zBrk] = updateTracker(state.depth, xDepth, p);

    cDepthBrk = state.depth.cAnc * clamp((zBrk - 1.5) / 2, 0, 1) * clamp((deltaBrk - 0.15) / 0.25, 0, 1);
    if (state.prevRoundTimeout && RARE_TIERS.has(tier) && rd >= 1) {
      cDepthBrk = Math.max(cDepthBrk, 0.62);
      depthBrkPole = 'break-up';
    } else if (cDepthBrk > 0) {
      depthBrkPole = state.depth.uFast > state.depth.uAnc ? 'break-up' : 'break-down';
    }

    if (cDepthBrk >= 0.45) {
      state.depth.breakStreak += 1;
      if (state.mode === 'endless' && state.depth.breakStreak >= 3) {
        state.depth.eraStart = Math.max(0, state.depth.history.length - 3);
        recomputeTracker(state.depth, p);
        state.depth.cAnc = 0;
        state.depth.breakStreak = 0;
      }
    } else {
      state.depth.breakStreak = 0;
    }

    const dEraN = eraLen(state.depth);
    const rampD = weibullRamp(dEraN, p.tau);
    const extSh = clamp((0.38 - state.depth.uSlow) / 0.28, 0, 1);
    const extDp = clamp((state.depth.uSlow - 0.62) / 0.28, 0, 1);
    const extD = extSh >= extDp ? extSh : extDp;
    depthPole = extSh >= extDp ? 'shallow' : 'deep';
    cDepthId = rampD * extD * stability(sigSlow(state.depth));

    if (state.mode === 'endless' && state.depth.n >= 18 && state.depth.first10N === 10) {
      const base10 = state.depth.first10Sum / 10;
      if (base10 - state.depth.uSlow >= 0.28) {
        cDepthBrk = Math.max(cDepthBrk, 0.58);
        depthBrkPole = 'break-down';
      }
    }

    const tightBase = dEraN >= 2 && (state.depth.uSlow <= 0.35 || state.depth.uSlow >= 0.65) && sigSlow(state.depth) <= 0.2;
    if ((cDepthId >= 0.3 || tightBase) && cDepthBrk < 0.3) {
      state.depth.cAnc = Math.max(cDepthId, dEraN >= 3 && tightBase ? 0.65 : 0.45);
      state.depth.uAnc = state.depth.uSlow;
      state.depth.sigAnc = sigSlow(state.depth);
    } else if (cDepthId < 0.25 && cDepthBrk < 0.3) {
      state.depth.cAnc *= 0.8;
    }

    if (dEraN >= 3) {
      const eta = state.depth.ewmaJump / Math.max(Math.SQRT2 * sigSlow(state.depth), 0.15);
      const rampOsc = weibullRamp(dEraN - 1, p.tau);
      cOsc = rampOsc * clamp((state.depth.ewmaJump - 0.25) / 0.35, 0, 1) * clamp((eta - 0.75) / 0.45, 0, 1);
    }
  } else {
    state.depth.consecMasked += 1;
    state.depth.cAnc *= 0.85;
  }

  const effRejects = hintProbe ? 0 : semanticRejects;
  const xFuzz = clamp(effRejects / 3, 0, 1);
  const [fDelta] = updateTracker(state.fuzzer, xFuzz, p);
  const cFuzz =
    weibullRamp(state.fuzzer.n, p.tau) *
    clamp((state.fuzzer.uSlow - 0.3) / 0.45, 0, 1) *
    stability(sigSlow(state.fuzzer), 0.28);
  let cCleaned = 0;
  if (state.fuzzer.cAnc >= 0.5 && effRejects === 0 && tier !== 'womm' && rank > 0) {
    cCleaned = state.fuzzer.cAnc * clamp((fDelta - 0.25) / 0.35, 0, 1);
  }
  if (cFuzz >= 0.5) {
    state.fuzzer.cAnc = cFuzz;
    state.fuzzer.uAnc = state.fuzzer.uSlow;
    state.fuzzer.sigAnc = sigSlow(state.fuzzer);
  }

  const xWomm = tier === 'womm' ? 1 : 0;
  updateTracker(state.womm, xWomm, p);
  const cWomm =
    weibullRamp(state.womm.n, p.tau) *
    clamp((state.womm.uSlow - 0.32) / 0.42, 0, 1) *
    stability(sigSlow(state.womm), 0.36);

  let cTempo = 0;
  let tempoPole = '';
  const timeFrac = clamp(answerSec / Math.max(1, timerSec), 0, 1);
  if (rank > 0) {
    updateTracker(state.tempo, timeFrac, p);
    const rampT = weibullRamp(state.tempo.n, p.tau);
    const extFast = clamp((0.34 - state.tempo.uSlow) / 0.2, 0, 1);
    const extSlow = clamp((state.tempo.uSlow - 0.66) / 0.2, 0, 1);
    const extT = extFast >= extSlow ? extFast : extSlow;
    tempoPole = extFast >= extSlow ? 'reflexive' : 'clock-rider';
    cTempo = rampT * extT * stability(sigSlow(state.tempo), 0.18);
  }

  const xIdle = rank === 0 && keystrokes === 0 ? 1 : 0;
  updateTracker(state.idleSkip, xIdle, p);
  const cIdle =
    weibullRamp(state.idleSkip.n, p.tau) *
    clamp((state.idleSkip.uSlow - 0.25) / 0.4, 0, 1) *
    stability(sigSlow(state.idleSkip), 0.4);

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

  const buildDimRows = (winnerKey: string, blockedByKey: Map<string, string>, cooldownByKey: Map<string, number>): DimDebugRow[] => {
    const statusFor = (key: string, conf: number, floor: number, masked = false): { status: DimDebugRow['status']; reason?: string } => {
      if (masked) return { status: 'masked', reason: 'Timeout round (depth masked)' };
      if (winnerKey === key || winnerKey.split('+').includes(key)) return { status: 'winner' };
      const blk = blockedByKey.get(key);
      if (blk) return { status: 'blocked', reason: blk };
      const cdLeft = cooldownByKey.get(key);
      if (cdLeft !== undefined) return { status: 'cooldown', reason: `On cooldown (${cdLeft} rd${cdLeft === 1 ? '' : 's'} left)` };
      if (conf >= floor) return { status: 'eligible' };
      return { status: 'below-floor', reason: `Needs ${Math.round(floor * 100)}% confidence` };
    };

    const depthKey = cDepthBrk >= 0.5 && depthBrkPole ? depthBrkPole : depthPole || 'balanced';
    const depthConf = cDepthBrk >= 0.5 && depthBrkPole ? cDepthBrk : cDepthId * Math.pow(0.85, state.depth.consecMasked);
    const depthFloor = cDepthBrk >= 0.5 && depthBrkPole ? 0.5 : 0.45;
    const avgRank = (1 + state.depth.uSlow * 5).toFixed(1);
    const fastRank = (1 + state.depth.uFast * 5).toFixed(1);
    const depthSt = statusFor(depthKey, depthConf, depthFloor, rank === 0);

    const discKey = cCleaned >= 0.5 ? 'cleaned-up' : cWomm >= cFuzz ? 'womm-habit' : 'fuzzer';
    const discConf = cCleaned >= 0.5 ? cCleaned : Math.max(cWomm, cFuzz);
    const discFloor = cCleaned >= 0.5 ? 0.5 : 0.45;
    const discSt = statusFor(discKey, discConf, discFloor, rank === 0);

    const tempoKey = rank === 0 ? 'idle-skipper' : tempoPole || 'moderate';
    const tempoConf = rank === 0 ? cIdle : cTempo;
    const tempoSt = statusFor(tempoKey, tempoConf, 0.45, false);

    const oscSt = statusFor('oscillating', cOsc, 0.45, rank === 0);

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
        floor: 0.45,
        ...tempoSt,
        detail: rank === 0 ? `Idle skip rate ${(state.idleSkip.uSlow * 100).toFixed(0)}%` : `This rd ${Math.round(timeFrac * 100)}% of clock · Avg ${(state.tempo.uSlow * 100).toFixed(0)}%`,
      },
      {
        dimension: 'Swinginess',
        pole: 'oscillating',
        confidence: Math.round(cOsc * 100) / 100,
        floor: 0.45,
        ...oscSt,
        detail: `Avg jump ${(state.depth.ewmaJump * 100).toFixed(0)}% · ${state.depth.n} answered rds`,
      },
    ];
  };

  // --- 2. Round 0 Special Handling ---
  if (rd === 0) {
    let opener: string | null = null;
    if (revengeRun && state.mode === 'endless') opener = 'revenge-run';
    else if (dailyStreak >= 5 && state.mode === 'daily') opener = 'reliable-cron';
    else if (returnGapDays >= 5 && state.mode === 'daily') opener = 'cold-boot';
    if (opener) {
      const quip = seededPick(ONE_OFF_QUIPS[opener]!, state.seed, rd, opener, state.usedLines);
      state.usedLines.add(quip);
      state.oneOffsFired.add(opener);
      finishRound(state, tier, heartsBefore, heartsAfter);
      return {
        roundIdx: rd,
        tier,
        chosenKey: opener,
        kind: 'one-off',
        quip,
        charLen: quip.length,
        confidence: 1,
        suppressed: [],
        topCandidates: [[opener, 1, 1]],
        debug: {
          mode: state.mode,
          layer,
          reason: 'Round 0 cross-session opener (does not spend mid-run one-off budget)',
          dimensions: buildDimRows(opener, new Map(), new Map()),
          lottery: [{ key: opener, kind: 'one-off', confidence: 1, basePriority: 1, recentUses: 0, usageMultiplier: 1, weight: 1, winChance: 1, won: true }],
          filtered: [],
          telemetry: buildTelemetry(),
        },
      };
    }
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
        reason: 'Round 0 always stays neutral unless a cross-session opener fires',
        dimensions: buildDimRows(`neutral:${tier}`, new Map(), new Map()),
        lottery: [{ key: `neutral:${tier}`, kind: 'neutral', confidence: 0, basePriority: 1, recentUses: 0, usageMultiplier: 1, weight: 1, winChance: 1, won: true }],
        filtered: [],
        telemetry: buildTelemetry(),
      },
    };
  }

  // --- 3. Event Layer: Endless Stakes & Layer Milestones ---
  const suppressed: string[] = [];

  if (state.mode === 'endless') {
    if (crossedMilestone) {
      const mkey = `milestone-${crossedMilestone}`;
      if (!state.milestonesFired.has(mkey) && STAKES_QUIPS[mkey]) {
        state.milestonesFired.add(mkey);
        const quip = seededPick(STAKES_QUIPS[mkey]!, state.seed, rd, mkey, state.usedLines);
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

    let stakesHit: string | null = null;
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

    if (stakesHit && rd - (state.lastFiredRound[stakesHit] ?? -99) >= 3) {
      recordUse(state, stakesHit, rd);
      const quip = seededPick(STAKES_QUIPS[stakesHit]!, state.seed, rd, stakesHit, state.usedLines);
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

  // --- 4. One-Offs ---
  const oneOffBudgetOk =
    (state.mode === 'daily' && state.midRunOneOffsCount < 1) ||
    (state.mode === 'endless' && rd - state.lastOneOffRound >= p.oneOffGap);

  let triggeredOneOff: string | null = null;
  if (oneOffBudgetOk) {
    let phoning = false;
    if (isAwayOrPaste && RARE_TIERS.has(tier) && state.awayOrPasteRanks.length > 0) {
      const avgAway = state.awayOrPasteRanks.reduce((a, b) => a + b, 0) / state.awayOrPasteRanks.length;
      const avgNorm = state.normalRanks.length > 0 ? state.normalRanks.reduce((a, b) => a + b, 0) / state.normalRanks.length : 2.0;
      const upliftOk = avgAway - avgNorm >= 1.2 || (pasted && state.awayOrPasteRanks.length === 1);
      const hasShallowPaste = state.awayOrPasteRanks.some((r) => r <= 2);
      if (upliftOk && !hasShallowPaste && (state.awayRareRounds >= 2 || pasted)) phoning = true;
    }

    const avg = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;
    const checks: [string, boolean, string[]][] = [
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
      ['hint-baiter', hintProbe && rank > 0, ['fuzzer']],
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
      if (cond && !state.oneOffsFired.has(key)) {
        triggeredOneOff = key;
        suppressed.push(...sup);
        break;
      }
    }
  }

  if (triggeredOneOff) {
    state.oneOffsFired.add(triggeredOneOff);
    state.lastOneOffRound = rd;
    state.midRunOneOffsCount += 1;
    const quip = seededPick(ONE_OFF_QUIPS[triggeredOneOff]!, state.seed, rd, triggeredOneOff, state.usedLines);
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
        reason: `One-off triggered (budget: ${oneOffBudgetLabel()})`,
        dimensions: buildDimRows(triggeredOneOff, new Map(), new Map()),
        lottery: [{ key: triggeredOneOff, kind: 'one-off', confidence: 0.9, basePriority: 1, recentUses: 0, usageMultiplier: 1, weight: 1, winChance: 1, won: true }],
        filtered: [],
        telemetry: buildTelemetry(),
      },
    };
  }

  // --- 5. Continuous Dimensions (with current-round coherence gates & rolling 12-round decay) ---
  const candidates: Candidate[] = [];
  const filtered: FilteredDebugRow[] = [];
  const blockedByKey = new Map<string, string>();
  const cooldownByKey = new Map<string, number>();

  const coherenceError = (key: string): string | null => {
    if (key === 'womm-habit' && tier !== 'womm') return `Needs WOMM this round (got ${tier})`;
    if (key === 'fuzzer' && effRejects <= 0) return 'Needs >= 1 semantic reject this round';
    if (key === 'clock-rider' && timeFrac < 0.55) return `Answered in ${Math.round(timeFrac * 100)}% of clock (needs >= 55%)`;
    if (key === 'reflexive' && timeFrac > 0.45) return `Answered in ${Math.round(timeFrac * 100)}% of clock (needs <= 45%)`;
    if (key === 'shallow' && rank > 2) return `Tier too deep for shallow (${tier})`;
    if (key === 'deep' && rank < 4) return `Needs Race+ this round (got ${tier})`;
    if (key === 'break-up' && rank < 3) return `Needs Memory leak+ for break-up (got ${tier})`;
    if (key === 'break-down' && rank > 3) return `Tier too deep for break-down (${tier})`;
    return null;
  };

  const addCand = (key: string, dim: string, conf: number, basePri: number, floor: number, cd: number) => {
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
    const elapsed = rd - (state.lastFiredRound[key] ?? -99);
    if (elapsed < cd) {
      const left = cd - elapsed;
      cooldownByKey.set(key, left);
      filtered.push({ key, confidence: Math.round(conf * 100) / 100, reason: `On cooldown (${left} rd${left === 1 ? '' : 's'} left)` });
      return;
    }
    const eff = basePri * Math.pow(conf, 1.5) * usageDecay(recentUses(state, key, rd));
    candidates.push({ key, dim, kind: 'dim', confidence: conf, basePriority: basePri, effectiveWeight: eff, frame: 'single' });
  };

  if (rank > 0) {
    if (cDepthBrk >= 0.5 && depthBrkPole) {
      addCand(depthBrkPole, 'depth', cDepthBrk, 1.25, 0.5, p.brkCd);
    } else if (cDepthId >= 0.45 && depthPole) {
      const staleMult = Math.pow(0.85, state.depth.consecMasked);
      addCand(depthPole, 'depth', cDepthId * staleMult, 1.0, 0.45, p.dimCd);
    }
    if (cOsc >= 0.45) addCand('oscillating', 'swinginess', cOsc, 0.85, 0.45, p.dimCd);
    if (cCleaned >= 0.5) addCand('cleaned-up', 'discipline', cCleaned, 1.05, 0.5, p.brkCd);
    else if (cWomm >= 0.45) addCand('womm-habit', 'discipline', cWomm, 0.95, 0.45, p.dimCd);
    else if (cFuzz >= 0.45) addCand('fuzzer', 'discipline', cFuzz, 0.95, 0.45, p.dimCd);
    if (cTempo >= 0.45 && tempoPole) addCand(tempoPole, 'tempo', cTempo, 0.9, 0.45, p.dimCd);
  } else {
    if (cIdle >= 0.45) addCand('idle-skipper', 'tempo', cIdle, 0.9, 0.45, p.dimCd);
  }

  const activeByKey = new Map(candidates.map((c) => [c.key, c]));
  const pairCandidates: Candidate[] = [];
  for (const [pairKey, forms] of Object.entries(CURATED_PAIRS)) {
    const [k1, k2] = pairKey.split('+') as [string, string];
    const c1 = activeByKey.get(k1);
    const c2 = activeByKey.get(k2);
    if (!c1 || !c2) continue;
    const pairCd = p.dimCd + 1;
    const elapsed = rd - (state.lastFiredRound[pairKey] ?? -99);
    if (elapsed < pairCd) {
      const left = pairCd - elapsed;
      filtered.push({ key: pairKey, confidence: Math.round(Math.sqrt(c1.confidence * c2.confidence) * 100) / 100, reason: `Pair on cooldown (${left} rd${left === 1 ? '' : 's'} left)` });
      continue;
    }
    const legal = forms.filter((f) => f[0] !== state.lastFrame);
    const chosenForms = legal.length > 0 ? legal : forms;
    const conf = Math.sqrt(c1.confidence * c2.confidence);
    const eff = 1.15 * Math.pow(conf, 1.5) * usageDecay(recentUses(state, pairKey, rd));
    pairCandidates.push({ key: pairKey, dim: 'pair', kind: 'pair', confidence: conf, basePriority: 1.15, effectiveWeight: eff, frame: chosenForms[0]![0] });
  }

  const allCands = [...candidates, ...pairCandidates];
  const neutralWeight = allCands.length > 0 ? p.neutralW : 1.0;
  const pool: Candidate[] = [
    ...allCands,
    { key: `neutral:${tier}`, dim: 'neutral', kind: 'neutral', confidence: 0, basePriority: neutralWeight, effectiveWeight: neutralWeight, frame: '' },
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
      const uses = c.kind === 'neutral' ? 0 : recentUses(state, c.key, rd);
      return {
        key: c.key,
        kind: c.kind,
        confidence: Math.round(c.confidence * 100) / 100,
        basePriority: c.basePriority,
        recentUses: uses,
        usageMultiplier: c.kind === 'neutral' ? 1 : Math.round(usageDecay(uses) * 100) / 100,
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
    const [k1, k2] = winner.key.split('+') as [string, string];
    const forms = CURATED_PAIRS[winner.key]!;
    const legal = forms.filter((f) => f[0] !== state.lastFrame);
    const chosenForms = legal.length > 0 ? legal : forms;
    const idx = Math.floor(seededFloat(state.seed, rd, winner.key) * chosenForms.length) % chosenForms.length;
    const [chosenFrame, line] = chosenForms[idx]!;
    rawLine = line;
    state.lastFrame = chosenFrame;
    recordUse(state, winner.key, rd);
    recordUse(state, k1, rd);
    recordUse(state, k2, rd);
  } else {
    rawLine = seededPick(DIM_QUIPS[winner.key]!, state.seed, rd, winner.key, state.usedLines);
    state.lastFrame = '';
    recordUse(state, winner.key, rd);
  }

  const quip = rawLine.replace('{layer}', layer);
  state.usedLines.add(rawLine);
  const topCandidates: [string, number, number][] = [...pool]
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

// ---------------------------------------------------------------------------
// Debug-Only Live Controller (mounts on Hud + DOM, never imported in prod)
// ---------------------------------------------------------------------------

const TOGGLE_KEY = 'nullion.dbg.dynamicQuips';
const RUN_STATE_KEY = 'nullion.dbg.quipRunState';

export interface SerializedQuipRunState extends Omit<QuipRunState, 'usedLines' | 'oneOffsFired' | 'milestonesFired'> {
  usedLines: string[];
  oneOffsFired: string[];
  milestonesFired: string[];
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

interface PersistedQuipRun {
  v: 1;
  runKey: string;
  state: SerializedQuipRunState;
  history: QuipDecision[];
  prevHearts: number;
  prevDepth: number;
  prevBestDepth: number | null;
}

function runKeyFor(g: Game): string {
  return `${g.mode}:${g.mode === 'daily' ? g.puzzle : g.seed}`;
}

function completedRoundsCount(g: Game): number {
  let n = 0;
  for (const r of g.rounds) if (r.locked || r.timedOut || r.missed) n += 1;
  return n;
}

export interface DynamicQuipsController {
  isEnabled(): boolean;
  setEnabled(on: boolean): void;
  lastDecision(): QuipDecision | null;
  history(): readonly QuipDecision[];
  subscribe(fn: () => void): () => void;
  reset(): void;
}

function readCrossSessionMeta(puzzle: number): { dailyStreak: number; returnGapDays: number } {
  const storage = browserStorage();
  if (!storage) return { dailyStreak: 0, returnGapDays: 0 };
  try {
    const raw = storage.getItem(statsKey());
    if (!raw) return { dailyStreak: 0, returnGapDays: 0 };
    const parsed = JSON.parse(raw) as { days?: Record<string, unknown> };
    const nums = Object.keys(parsed.days ?? {})
      .map(Number)
      .filter((n) => Number.isInteger(n) && n < puzzle)
      .sort((a, b) => a - b);
    if (nums.length === 0) return { dailyStreak: 0, returnGapDays: 0 };
    const latest = nums[nums.length - 1]!;
    const returnGapDays = Math.max(0, puzzle - latest);
    let streak = 0;
    let cur = latest;
    for (let i = nums.length - 1; i >= 0; i--) {
      if (nums[i] === cur) {
        streak += 1;
        cur -= 1;
      } else break;
    }
    return { dailyStreak: returnGapDays <= 1 ? streak : 0, returnGapDays };
  } catch {
    return { dailyStreak: 0, returnGapDays: 0 };
  }
}

export function mountDynamicQuips(hooks: { hud: Hud; game(): Game }): DynamicQuipsController {
  let enabled = false;
  try {
    enabled = localStorage.getItem(TOGGLE_KEY) === '1';
  } catch {
    enabled = false;
  }

  let runGame: Game | null = null;
  let state: QuipRunState = createRunState('daily', 42);
  let lastDec: QuipDecision | null = null;
  let historyList: QuipDecision[] = [];
  const listeners = new Set<() => void>();
  const emit = () => {
    for (const fn of listeners) fn();
  };
  let prevGameEndedDaily = false;
  let prevBestDepth = Infinity;
  let prevHearts = 3;
  let prevDepth = 0;
  let prevRevealPropClicks = 0;
  let prevRevealHideToggles = 0;

  // Per-round live telemetry scratchpad
  let trackedRound = -1;
  let roundStartMs = 0;
  let firstKeyMs: number | null = null;
  let keystrokes = 0;
  let pasted = false;
  let tabAwaySec = 0;
  let hiddenAtMs: number | null = null;
  let typedBeforeAwayFrac = 0;
  let maxDraftRank = 0;
  let prevDraft = '';
  let typoConfirmations = 0;
  let significantFuzzySaved = false;
  let duplicateAttempts = 0;
  let shortRejectTimes: number[] = [];
  let hintProbe = false;

  const resetRoundScratch = (roundIdx: number, g?: Game) => {
    trackedRound = roundIdx;
    roundStartMs =
      g && g.phase.kind === 'answering' && g.phase.until !== null ? g.phase.until - g.answerMs : Date.now();
    firstKeyMs = null;
    keystrokes = 0;
    pasted = false;
    tabAwaySec = 0;
    hiddenAtMs = null;
    typedBeforeAwayFrac = 0;
    maxDraftRank = 0;
    prevDraft = '';
    typoConfirmations = 0;
    significantFuzzySaved = false;
    duplicateAttempts = 0;
    shortRejectTimes = [];
    hintProbe = false;
  };

  const clearPersistedRun = () => {
    try {
      localStorage.removeItem(RUN_STATE_KEY);
    } catch {
      /* ignore storage errors */
    }
  };

  const savePersistedRun = (g: Game) => {
    try {
      const payload: PersistedQuipRun = {
        v: 1,
        runKey: runKeyFor(g),
        state: serializeRunState(state),
        history: historyList,
        prevHearts,
        prevDepth,
        prevBestDepth: Number.isFinite(prevBestDepth) ? prevBestDepth : null,
      };
      localStorage.setItem(RUN_STATE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore storage errors */
    }
  };

  const loadPersistedRun = (g: Game): boolean => {
    try {
      const raw = localStorage.getItem(RUN_STATE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as Partial<PersistedQuipRun>;
      if (parsed.v !== 1 || parsed.runKey !== runKeyFor(g) || !parsed.state || !Array.isArray(parsed.history)) {
        return false;
      }
      const completed = completedRoundsCount(g);
      // A restarted run has 0 completed rounds (or fewer than the saved history): start clean.
      if (completed === 0 || parsed.history.length > completed) {
        clearPersistedRun();
        return false;
      }
      state = deserializeRunState(parsed.state);
      historyList = parsed.history;
      lastDec = historyList.length > 0 ? historyList[historyList.length - 1]! : null;
      prevHearts = typeof parsed.prevHearts === 'number' ? parsed.prevHearts : g.hearts || 3;
      prevDepth = typeof parsed.prevDepth === 'number' ? parsed.prevDepth : g.depth;
      prevBestDepth = typeof parsed.prevBestDepth === 'number' ? parsed.prevBestDepth : Infinity;
      return true;
    } catch {
      return false;
    }
  };

  const ensureRun = (g: Game) => {
    if (runGame === g) return;
    if (runGame && runGame.mode === 'daily' && runGame.phase.kind === 'done') {
      prevGameEndedDaily = true;
    }
    runGame = g;
    prevRevealPropClicks = 0;
    prevRevealHideToggles = 0;
    if (!loadPersistedRun(g)) {
      const mode: QuipMode = g.mode === 'daily' ? 'daily' : 'endless';
      state = createRunState(mode, g.seed || g.puzzle);
      lastDec = null;
      historyList = [];
      prevHearts = g.hearts || 3;
      prevDepth = g.depth;
      const best = loadBest(browserStorage());
      prevBestDepth = best.kind === 'best' ? best.best.depth : Infinity;
    }
    resetRoundScratch(-1, g);
  };

  const input = hooks.hud.root.querySelector<HTMLInputElement>('#guess');
  const form = hooks.hud.root.querySelector<HTMLFormElement>('[data-el="form"]');
  const rvHide = hooks.hud.root.querySelector<HTMLElement>('[data-el="rvHide"]');
  const rvShow = hooks.hud.root.querySelector<HTMLElement>('[data-el="rvShow"]');

  const syncRound = () => {
    const g = hooks.game();
    ensureRun(g);
    if (g.phase.kind === 'answering' && g.phase.round !== trackedRound) {
      resetRoundScratch(g.phase.round, g);
    }
    return g;
  };

  input?.addEventListener('keydown', (ev) => {
    if (!enabled) return;
    const g = syncRound();
    if (g.phase.kind !== 'answering') return;
    if (ev.key.length === 1 || ev.key === 'Backspace') {
      keystrokes += 1;
      if (firstKeyMs === null) firstKeyMs = Date.now();
    }
  });

  input?.addEventListener('input', () => {
    if (!enabled) return;
    const g = syncRound();
    if (g.phase.kind !== 'answering') return;
    const cur = g.current();
    const val = input.value;
    if (prevDraft.length >= 4 && val.length <= prevDraft.length - 3 && cur) {
      const chk = g.set.check(cur.question.id, prevDraft.trim());
      if (chk.kind === 'accepted') {
        maxDraftRank = Math.max(maxDraftRank, TIER_RANK[chk.entry.tier]);
      }
    }
    prevDraft = val;
  });

  input?.addEventListener('paste', () => {
    if (!enabled) return;
    const g = syncRound();
    if (g.phase.kind !== 'answering') return;
    pasted = true;
    keystrokes += 1;
    if (firstKeyMs === null) firstKeyMs = Date.now();
  });

  form?.addEventListener(
    'submit',
    () => {
      if (!enabled) return;
      const g = syncRound();
      if (g.phase.kind !== 'answering' || !input) return;
      const cur = g.current();
      const val = input.value.trim();
      if (!cur || !val) return;
      const chk = g.set.check(cur.question.id, val);
      if (chk.kind === 'rejected') {
        if (val.length <= 3) {
          const now = Date.now();
          shortRejectTimes.push(now);
          if (shortRejectTimes.length >= 2 && now - shortRejectTimes[shortRejectTimes.length - 2]! <= 4000) {
            hintProbe = true;
          }
        }
      } else if (cur.locked?.entry === chk.entry || cur.extra.includes(chk.entry)) {
        duplicateAttempts += 1;
      } else if (isSignificantFuzzyMatch(val, chk)) {
        typoConfirmations += 1;
        significantFuzzySaved = true;
      }
    },
    true,
  );

  document.addEventListener('visibilitychange', () => {
    if (!enabled) return;
    const g = syncRound();
    if (g.phase.kind !== 'answering') return;
    if (document.visibilityState === 'hidden') {
      hiddenAtMs = Date.now();
      const len = input?.value.trim().length ?? 0;
      typedBeforeAwayFrac = len >= 4 ? 0.6 : len / 8;
    } else if (hiddenAtMs !== null) {
      tabAwaySec += (Date.now() - hiddenAtMs) / 1000;
      hiddenAtMs = null;
    }
  });

  rvHide?.addEventListener('click', () => {
    if (enabled) prevRevealHideToggles += 1;
  });
  rvShow?.addEventListener('click', () => {
    if (enabled) prevRevealHideToggles += 1;
  });
  manualStore.subscribe(() => {
    if (!enabled) return;
    const g = hooks.game();
    if (g.phase.kind === 'between') prevRevealPropClicks += 1;
  });

  const provideQuip = (roundIdx: number, r: Round, kind: QuipTier): string | undefined => {
    if (!enabled) return undefined;
    const g = hooks.game();
    ensureRun(g);
    const existing = historyList.find((d) => d.roundIdx === roundIdx);
    if (existing) {
      lastDec = existing;
      emit();
      return existing.quip;
    }

    const now = Date.now();
    const timerSec = Math.max(1, g.answerMs / 1000);
    const answerSec =
      trackedRound === roundIdx && roundStartMs > 0
        ? clamp((now - roundStartMs) / 1000, 0.2, timerSec)
        : kind === 'timeout'
          ? timerSec
          : timerSec * 0.4;
    const ttfkSec =
      trackedRound === roundIdx && firstKeyMs !== null && roundStartMs > 0
        ? clamp((firstKeyMs - roundStartMs) / 1000, 0, answerSec)
        : answerSec;

    const layer = layerAt(g.depth, g.mode).name;
    const heartsAfter = g.hearts || 3;
    const heartsBefore = prevHearts;

    let crossedMilestone: 'ring-2' | 'uarch' | 'landauer' | null = null;
    if (g.mode === 'endless') {
      const fromIdx = layerIndexAt(prevDepth, 'endless');
      const toIdx = layerIndexAt(g.depth, 'endless');
      if (toIdx > fromIdx) {
        const crossed = layersFor('endless').slice(fromIdx + 1, toIdx + 1);
        for (const l of crossed) {
          if (l.id === 'landauer') crossedMilestone = 'landauer';
          else if (l.id === 'uarch' && crossedMilestone !== 'landauer') crossedMilestone = 'uarch';
          else if (l.id === 'ring-2' && !crossedMilestone) crossedMilestone = 'ring-2';
        }
      }
    }

    const passedPersonalBest = g.mode === 'endless' && prevBestDepth < Infinity && prevDepth <= prevBestDepth && g.depth > prevBestDepth;
    const meta = roundIdx === 0 ? readCrossSessionMeta(g.puzzle) : { dailyStreak: 0, returnGapDays: 0 };
    const finalRank = TIER_RANK[kind];
    const buzzerSignificant = Boolean(
      r.locked?.corrected &&
        isSignificantFuzzyMatch(r.locked.guess, { kind: 'accepted', entry: r.locked.entry, corrected: true }),
    );

    const dec = stepQuipEngine(state, {
      roundIdx,
      tier: kind,
      layer,
      answerSec,
      timerSec,
      semanticRejects: r.rejected.length,
      typoConfirmations,
      autocorrectSaved: significantFuzzySaved || buzzerSignificant,
      hintProbe,
      duplicateAttempts,
      keystrokes: trackedRound === roundIdx ? keystrokes : kind === 'timeout' ? 0 : 8,
      ttfkSec,
      watchdogCommitted: Boolean(r.buzzer?.accepted),
      deletedBetterTier: maxDraftRank > finalRank && finalRank > 0,
      tabAwaySec,
      typedBeforeAwayFrac,
      pasted,
      propClicksPrevReveal: prevRevealPropClicks,
      hideTogglesPrevReveal: prevRevealHideToggles,
      heartsBefore,
      heartsAfter,
      passedPersonalBest,
      crossedMilestone,
      revengeRun: roundIdx === 0 && prevGameEndedDaily && g.mode === 'endless',
      dailyStreak: meta.dailyStreak,
      returnGapDays: meta.returnGapDays,
    });

    lastDec = dec;
    historyList.push(dec);
    prevHearts = heartsAfter;
    prevDepth = g.depth;
    prevRevealPropClicks = 0;
    prevRevealHideToggles = 0;
    if (roundIdx === 0 && g.mode === 'endless') prevGameEndedDaily = false;
    savePersistedRun(g);
    console.info(`[quips] R${roundIdx + 1} (${kind}) [${dec.kind}] ${dec.chosenKey} c=${dec.confidence} -> "${dec.quip}"`);
    emit();
    return dec.quip;
  };

  const applyHook = () => {
    hooks.hud.quipProvider = enabled ? provideQuip : undefined;
  };
  applyHook();
  try {
    ensureRun(hooks.game());
  } catch {
    /* game may not be ready yet */
  }

  const syncActiveGame = () => {
    try {
      const g = hooks.game();
      if (g && runGame !== g) ensureRun(g);
    } catch {
      /* ignore */
    }
  };

  return {
    isEnabled: () => enabled,
    setEnabled(on: boolean) {
      enabled = on;
      try {
        localStorage.setItem(TOGGLE_KEY, on ? '1' : '0');
      } catch {
        /* ignore storage errors */
      }
      applyHook();
      emit();
    },
    lastDecision: () => {
      syncActiveGame();
      return lastDec;
    },
    history: () => {
      syncActiveGame();
      return historyList;
    },
    subscribe(fn: () => void) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    reset() {
      clearPersistedRun();
      runGame = null;
      lastDec = null;
      historyList = [];
      emit();
    },
  };
}

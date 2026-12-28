import { text } from '../text';
import { enforce } from './enforce';
import { TIERS, type TierId } from './tiers';
import type { PoolRules } from './pool-draw';
import {
  DAILY_LAYERS,
  ENDLESS_LAYERS,
  ENDLESS_MAX_DEPTH,
  MAX_DEPTH,
  TRUE_ENDLESS_LAYERS,
  TRUE_ENDLESS_MAX_DEPTH,
  type Layer,
  type LayerId,
  type StackMode,
} from './layers';

/**
 * Per-prompt watchdog, the same in every mode and at every depth (owner, 2026-12-14: Endless used to tighten it with
 * depth; difficulty levels are pinned for later, `pins/difficulty-levels.md`).
 */
export const ANSWER_MS = 25000;
/** Endless hearts: a run starts with 3; a timeout or skip costs one; at 0 the run ends in a Kernel Panic. */
export const ENDLESS_HEARTS = 3;

/** How hearts come and go in a mode that has them. */
export interface HeartRules {
  /** Hearts at the start, and the most a run can hold. */
  readonly max: number;
  /** Every this many frames earned gives one back (0: never). */
  readonly refillFrames: number;
  /** A Bit Flip gives one back. */
  readonly bitflipRestores: boolean;
}

function endlessLayerFrom(id: LayerId): number {
  const l = ENDLESS_LAYERS.find((x) => x.id === id);
  enforce(l, `no Endless layer ${id}`);
  return l.from;
}

/**
 * Endless pacing (scripts/endless-sim.py, 2026-11-27). Owner's targets: a good player reaches the kernel in about 5
 * minutes and the rings in about 15, and about 10% of good runs reach the Landauer limit. An answer pushes its tier's
 * frames times a scale that eases off smoothly with depth, `38 / (1 + depth / 400)` (x38 at the top, ~x13 at the
 * kernel, ~x5 near the bottom; never below the tier's own frames), and every so many frames earned restores a heart.
 * Re-run 2026-12-06 with the depth draw (ENDLESS_POOL) and a miss chance per entry level: good players ran out of
 * hearts on the deep prompts (rings in 17% of runs, 0% at the bottom). Retuned 2026-12-15 (owner, docs/decisions.md
 * round 2 (12)): the **deep pull**, below the rings the scale climbs linearly by up to +30 more, reaching ~x35 at the
 * bottom (the singularity's gravity); a heart every 300 frames, not 1,000; and the easier deep draw in ENDLESS_POOL.
 * Simulated (300 runs, seed 1): good player at the kernel ~5.4 min, the rings ~14.0 min (36%), 10% at the bottom;
 * strong player 65% at the bottom; casual 0%. Daily keeps the locked 1-13.
 */
export const ENDLESS_FRAME_CURVE = {
  top: 38,
  halfAt: 400,
  /** The deep pull: added to the scale, 0 at `deepFrom` (the rings) rising linearly to `deepPull` at `deepTo` (the bottom). */
  deepPull: 30,
  deepFrom: endlessLayerFrom('vmm'),
  deepTo: ENDLESS_MAX_DEPTH,
} as const;
export const ENDLESS_HEART_REFILL_FRAMES = 300;

/**
 * Exact Endless depth where the cursor reaches the center of the Landauer Limit Event Horizon circle
 * (`landauer.ts`: `base + 56` = `bandTop + 386` ≈ `worldY(2500, 'endless') + 374`, at 6 px/frame).
 */
export const ENDLESS_SINGULARITY_DEPTH = ENDLESS_MAX_DEPTH + 62;

/**
 * Endless's draw (src/core/pool-draw.ts; owner, 2026-12-06). The stack is the topic: the surface (internet, browser,
 * application) asks everyday computing, bytecode to the linker asks languages and tools, userspace and the kernel
 * ask OS internals, the drivers down ask hardware and security; data, graphics and algorithms has no home stretch
 * and comes up as one of the other domains. Entry levels climb with depth, and nothing above entry 3 is asked above
 * the kernel. The rings down were eased on 2026-12-15 (ENDLESS_FRAME_CURVE): the rings ask at most entry 4. Entry levels are Haiku's ratings (bank/entry.md), not vetted by the owner yet.
 */
export const ENDLESS_POOL: PoolRules = {
  homeShare: 0.55,
  stretches: [
    { from: 0, home: 'everyday-computing', maxEntry: 2, targetEntry: 1 },
    { from: endlessLayerFrom('bytecode'), home: 'languages-tools', maxEntry: 3, targetEntry: 2 },
    { from: endlessLayerFrom('userspace'), home: 'os-systems', maxEntry: 3, targetEntry: 2.5 },
    { from: endlessLayerFrom('kernel-entry'), home: 'os-systems', maxEntry: 4, targetEntry: 3 },
    { from: endlessLayerFrom('drivers'), home: 'hardware-security-history', maxEntry: 4, targetEntry: 3.5 },
    { from: endlessLayerFrom('vmm'), home: 'hardware-security-history', maxEntry: 4, targetEntry: 3.5 },
    { from: endlessLayerFrom('microcode'), home: 'hardware-security-history', maxEntry: 5, targetEntry: 4 },
  ],
};

/** True Endless (debug-only pocket universes): every domain and entry level alike. */
const TRUE_ENDLESS_POOL: PoolRules = { homeShare: 0, stretches: [{ from: 0, home: null, maxEntry: 5, targetEntry: 3 }] };

/** How free-scroll (debug scroll mode) moves through a stack. */
export interface ScrollRules {
  /** Frames past the last layer the target may drift. */
  readonly capExtra: number;
  /** If the target has run further than this from the shown depth, re-anchor on the shown depth. */
  readonly snapGap: number;
  /** Wheel pixels per frame. */
  readonly wheelDivisor: number;
  readonly arrowStep: number;
  readonly pageStep: number;
}

/**
 * Everything a stack mode decides. Callers ask `MODE_RULES[mode]` / `rulesFor(mode)` and never compare mode
 * strings; `MODE_RULES` is a `Record<StackMode, ModeRules>`, so a new mode must fill every field.
 */
export interface ModeRules {
  readonly id: StackMode;
  /** The layer stack and its last depth. */
  readonly layers: readonly Layer[];
  readonly maxDepth: number;
  /** 'day': the day's 7 fixed prompts. 'pool': drawn from the whole bank round after round, by `pool`. */
  readonly promptSource: 'day' | 'pool';
  /** How a 'pool' mode draws (src/core/pool-draw.ts); null for 'day'. */
  readonly pool: PoolRules | null;
  /** Hearts, or null: no hearts, the game ends after its last prompt. */
  readonly hearts: HeartRules | null;
  /** Frames an accepted answer of `tier` pushes when it lands at `depth` (the tier's own frames in Daily). */
  framesFor(tier: TierId, depth: number): number;
  /** Per-prompt watchdog in ms at this depth. */
  answerMs(depth: number): number;
  /** Only this mode reads and writes the daily save, counts toward stats and shows the next-puzzle countdown. */
  readonly persistsDaily: boolean;
  /** A run of this mode is saved and resumed (src/game/endless-save.ts), and its best depth is kept. */
  readonly persistsRun: boolean;
  /** 'slots': one score slot per round. 'hearts': the hearts plus a round counter. */
  readonly roundCounter: 'slots' | 'hearts';
  /** The end card (and its share text) is a plain backtrace for 'daily', a KERNEL PANIC for the strike modes: the chip text. */
  puzzleChip(puzzle: number): string;
  /** The share text's headline for a final depth label and layer name (the share has no stack picture, so it names the layer). */
  headline(framesLabel: string, layerName: string): string;
  /** The end card's summary line under "nullion #n": no layer name, since the card draws the stack right under it. */
  cardLine(framesLabel: string): string;
  /** First line of the share text. */
  shareTitle(puzzle: number): string;
  /** The share's glyph line: one glyph per round ('row', a day's 7), or a count per tier ('tally', a long run). */
  readonly shareGlyphs: 'row' | 'tally';
  /** The end card's heading over the backtrace. */
  backtraceHeading(): string;
  /** World height per frame in each layer: base 160 px plus `layerPerFrameH` per frame of its span. */
  readonly layerPerFrameH: number;
  /** World px per frame inside the last (open-ended) layer. */
  readonly lastLayerPxPerFrame: number;
  /** The layer where kernel rain and auto scanlines start; null: this mode has neither. */
  readonly kernelLayerId: LayerId | null;
  /** Boundary crossing effect for a boundary label with no entry in the scene's table. */
  readonly unlistedCrossFx: 'tear' | undefined;
  /** Layer whose ambience/sound bed plays instead of the current layer's; null: follow the current layer. */
  readonly soundLayerId: LayerId | null;
  /** The realm navigator (small icons, click to scroll) is shown. */
  readonly realmNav: boolean;
  /** Free-scroll movement is on even outside scroll mode (the stack is a place to roam, not a descent). */
  readonly forcesScrollMode: boolean;
  readonly scroll: ScrollRules;
  /** Which dynamic-quip lines and rules the mode plays (src/game/quip-engine.ts). */
  readonly quips: 'daily' | 'endless';
  /** What hangs from the round panel once a run is over, to go back up its stack by (src/ui/house): a house with a pane for
   *  every room ('day'), one with a single pane and the layer's number ('run'), or nothing. */
  readonly house: 'day' | 'run' | null;
  /** Depth where the cursor reaches the centre of the Landauer Limit's event horizon and the Singularity Finale takes
   *  over from the reveal (the dive camera stops there too); null: the mode has no finale. */
  readonly singularityDepth: number | null;
}

const ENDLESS_SCROLL: ScrollRules = { capExtra: 60, snapGap: 220, wheelDivisor: 10, arrowStep: 12, pageStep: 80 };

const tierFrames = (tier: TierId) => TIERS[tier].frames;
/** Endless's frame scale at `depth`: the easing curve plus the deep pull (ENDLESS_FRAME_CURVE). */
export function endlessScale(depth: number): number {
  const c = ENDLESS_FRAME_CURVE;
  enforce(depth >= 0, `endlessScale: negative depth ${depth}`);
  const pull = c.deepPull * Math.min(1, Math.max(0, (depth - c.deepFrom) / (c.deepTo - c.deepFrom)));
  return c.top / (1 + depth / c.halfAt) + pull;
}
const endlessFrames = (tier: TierId, depth: number) => {
  const f = TIERS[tier].frames;
  return Math.max(f, Math.round(f * endlessScale(depth)));
};

const endlessHeadline = (framesLabel: string, layerName: string) => text('end-card.headline.endless', { frames: framesLabel, layer: layerName });
const endlessCardLine = (framesLabel: string) => text('end-card.summary.endless', { frames: framesLabel });

export const MODE_RULES: Record<StackMode, ModeRules> = {
  daily: {
    id: 'daily',
    layers: DAILY_LAYERS,
    maxDepth: MAX_DEPTH,
    promptSource: 'day',
    pool: null,
    hearts: null,
    framesFor: tierFrames,
    answerMs: () => ANSWER_MS,
    persistsDaily: true,
    persistsRun: false,
    roundCounter: 'slots',
    puzzleChip: (puzzle) => `#${puzzle}`,
    headline: (framesLabel, layerName) => text('end-card.headline.daily', { frames: framesLabel, layer: layerName }),
    cardLine: (framesLabel) => text('end-card.summary.daily', { frames: framesLabel }),
    shareTitle: (puzzle) => `nullion #${puzzle}`,
    shareGlyphs: 'row',
    backtraceHeading: () => text('end-card.backtrace.daily'),
    layerPerFrameH: 8,
    lastLayerPxPerFrame: 24, // = world px per stack frame of depth
    kernelLayerId: 'kernel',
    unlistedCrossFx: undefined,
    soundLayerId: null,
    realmNav: false,
    forcesScrollMode: false,
    scroll: { capExtra: 4, snapGap: 24, wheelDivisor: 26, arrowStep: 2, pageStep: 12 },
    quips: 'daily',
    house: 'day',
    singularityDepth: null,
  },
  endless: {
    id: 'endless',
    layers: ENDLESS_LAYERS,
    maxDepth: ENDLESS_MAX_DEPTH,
    promptSource: 'pool',
    pool: ENDLESS_POOL,
    hearts: { max: ENDLESS_HEARTS, refillFrames: ENDLESS_HEART_REFILL_FRAMES, bitflipRestores: true },
    framesFor: endlessFrames,
    answerMs: () => ANSWER_MS,
    persistsDaily: false,
    persistsRun: true,
    roundCounter: 'hearts',
    puzzleChip: () => 'ENDLESS',
    headline: endlessHeadline,
    cardLine: endlessCardLine,
    shareTitle: () => 'nullion endless',
    shareGlyphs: 'tally',
    backtraceHeading: () => text('end-card.backtrace.endless'),
    layerPerFrameH: 2.2,
    lastLayerPxPerFrame: 6,
    kernelLayerId: 'kernel-entry',
    unlistedCrossFx: undefined,
    soundLayerId: 'internet',
    realmNav: false,
    forcesScrollMode: false,
    scroll: ENDLESS_SCROLL,
    quips: 'endless',
    house: 'run',
    singularityDepth: ENDLESS_SINGULARITY_DEPTH,
  },
  'true-endless': {
    id: 'true-endless',
    layers: TRUE_ENDLESS_LAYERS,
    maxDepth: TRUE_ENDLESS_MAX_DEPTH,
    promptSource: 'pool',
    pool: TRUE_ENDLESS_POOL,
    // Debug-only pocket universes: unscaled frames, and hearts as the old strikes (no refills).
    hearts: { max: ENDLESS_HEARTS, refillFrames: 0, bitflipRestores: false },
    framesFor: tierFrames,
    answerMs: () => ANSWER_MS,
    persistsDaily: false,
    persistsRun: false, // debug-only pocket universes
    roundCounter: 'hearts',
    puzzleChip: () => 'ENDLESS',
    headline: endlessHeadline,
    cardLine: endlessCardLine,
    shareTitle: () => 'nullion endless',
    shareGlyphs: 'tally',
    backtraceHeading: () => text('end-card.backtrace.endless'),
    layerPerFrameH: 3.5,
    lastLayerPxPerFrame: 6,
    // Cozy pocket universes: no kernel rain or auto scanlines.
    kernelLayerId: null,
    unlistedCrossFx: 'tear',
    soundLayerId: 'slab-spa',
    realmNav: true,
    forcesScrollMode: true,
    scroll: { ...ENDLESS_SCROLL, capExtra: 30, snapGap: 24, wheelDivisor: 18 },
    quips: 'endless',
    house: null, // its realms are flat, and scrolled through anyway
    singularityDepth: null, // its realms sit above the Landauer limit
  },
};

/** The rules of a stack mode. */
export function rulesFor(mode: StackMode): ModeRules {
  return MODE_RULES[mode];
}

export function layersFor(mode: StackMode): readonly Layer[] {
  return MODE_RULES[mode].layers;
}

export function maxDepthFor(mode: StackMode): number {
  return MODE_RULES[mode].maxDepth;
}

for (const rules of Object.values(MODE_RULES)) {
  enforce((rules.promptSource === 'pool') === (rules.pool !== null), `mode ${rules.id}: pool rules iff a pooled prompt source`);
  if (rules.kernelLayerId !== null) {
    enforce(rules.layers.some((l) => l.id === rules.kernelLayerId), `mode ${rules.id}: no layer '${rules.kernelLayerId}'`);
  }
  if (rules.soundLayerId !== null) {
    enforce(rules.layers.some((l) => l.id === rules.soundLayerId), `mode ${rules.id}: no layer '${rules.soundLayerId}'`);
  }
}

export function layerIndexAt(depth: number, mode: StackMode = 'daily'): number {
  enforce(Number.isFinite(depth) && depth >= 0, `bad depth ${depth}`);
  const stack = layersFor(mode);
  let idx = 0;
  for (let i = 0; i < stack.length; i++) if (depth >= stack[i]!.from) idx = i;
  return idx;
}

export function layerAt(depth: number, mode: StackMode = 'daily'): Layer {
  const stack = layersFor(mode);
  return stack[layerIndexAt(depth, mode)]!;
}

export function layerById(id: LayerId, mode: StackMode = 'daily'): Layer {
  const l = layersFor(mode).find((x) => x.id === id);
  enforce(l, `unknown layer ${id}`);
  return l;
}

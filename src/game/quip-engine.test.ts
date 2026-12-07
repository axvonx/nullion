import { describe, expect, it } from 'vitest';
import { DAILY_LAYERS, ENDLESS_LAYERS, TRUE_ENDLESS_LAYERS } from '../core/layers';
import {
  CURATED_PAIRS,
  DIM_QUIPS,
  NEUTRAL_QUIPS,
  ONE_OFF_QUIPS,
  STAKES_QUIPS,
  createRunState,
  deserializeRunState,
  serializeRunState,
  stepQuipEngine as stepEngine,
  type QuipTier,
  type RoundTelemetry,
  type QuipRunState,
} from './quip-engine';

/** A plain round for the engine: the tests name only the fields they are about. */
const PLAIN_ROUND: Omit<RoundTelemetry, 'roundIdx' | 'tier'> = {
  layer: 'Kernel',
  answerSec: 10,
  timerSec: 25,
  semanticRejects: 0,
  typoConfirmations: 0,
  autocorrectSaved: false,
  hintProbe: false,
  duplicateAttempts: 0,
  keystrokes: 8,
  ttfkSec: 3,
  watchdogCommitted: false,
  deletedBetterTier: false,
  tabAwaySec: 0,
  typedBeforeAwayFrac: 0,
  pasted: false,
  propClicksPrevReveal: 0,
  hideTogglesPrevReveal: 0,
  heartsBefore: 3,
  heartsAfter: 3,
  passedPersonalBest: false,
  crossedMilestone: null,
};
const stepQuipEngine = (state: QuipRunState, t: Partial<RoundTelemetry> & Pick<RoundTelemetry, 'roundIdx' | 'tier'>) =>
  stepEngine(state, { ...PLAIN_ROUND, ...t });

describe('debug dynamic quip engine', () => {
  it('keeps every prose template <= 60 chars across all layers and free of exclamation marks', () => {
    const allLayerNames = [
      ...DAILY_LAYERS.map((l) => l.name),
      ...ENDLESS_LAYERS.map((l) => l.name),
      ...TRUE_ENDLESS_LAYERS.map((l) => l.name),
    ];
    const allTemplates: string[] = [
      ...Object.values(NEUTRAL_QUIPS).flat(),
      ...Object.values(DIM_QUIPS).flat(),
      ...Object.values(CURATED_PAIRS)
        .flat()
        .map(([, line]) => line),
      ...Object.values(STAKES_QUIPS).flat(),
      ...Object.values(ONE_OFF_QUIPS).flat(),
    ];
    for (const tpl of allTemplates) {
      expect(tpl).not.toContain('!');
      if (tpl.includes('{layer}')) {
        for (const layerName of allLayerNames) {
          const rendered = tpl.replace('{layer}', layerName);
          expect(rendered.length, `"${rendered}" (${rendered.length})`).toBeLessThanOrEqual(60);
        }
      } else {
        expect(tpl.length, `"${tpl}" (${tpl.length})`).toBeLessThanOrEqual(60);
      }
    }
  });

  it('always keeps Round 0 neutral with no cross-session bias', () => {
    const s1 = createRunState('daily', 101);
    const d1 = stepQuipEngine(s1, { roundIdx: 0, tier: 'heisenbug', answerSec: 1.5 });
    expect(d1.kind).toBe('neutral');

    const s2 = createRunState('endless', 103);
    const d2 = stepQuipEngine(s2, { roundIdx: 0, tier: 'bitflip', answerSec: 1.2 });
    expect(d2.kind).toBe('neutral');
  });

  it('enforces current-round coherence gates across dimensions', () => {
    // Establish strong womm-habit, then submit a bitflip on round 5 -> womm-habit must NOT fire
    for (let seed = 0; seed < 25; seed++) {
      const st = createRunState('daily', seed);
      for (let i = 0; i < 5; i++) {
        stepQuipEngine(st, { roundIdx: i, tier: 'womm', answerSec: 8 });
      }
      const d = stepQuipEngine(st, { roundIdx: 5, tier: 'bitflip', answerSec: 8 });
      expect(d.chosenKey).not.toBe('womm-habit');
      expect(d.chosenKey).not.toContain('shallow');
    }

    // Establish strong clock-rider, then submit fast on round 5 -> clock-rider must NOT fire
    for (let seed = 0; seed < 25; seed++) {
      const st = createRunState('daily', seed);
      for (let i = 0; i < 5; i++) {
        stepQuipEngine(st, { roundIdx: i, tier: 'npe', answerSec: 22, timerSec: 25 });
      }
      const d = stepQuipEngine(st, { roundIdx: 5, tier: 'npe', answerSec: 5, timerSec: 25 });
      expect(d.chosenKey).not.toContain('clock-rider');
    }
  });

  it('recovers dimension weights in long Endless runs via rolling 12-round decay', () => {
    let lateDynamic = 0;
    for (let seed = 0; seed < 10; seed++) {
      const st = createRunState('endless', seed);
      for (let i = 0; i < 36; i++) {
        const tier: QuipTier = i < 18 ? 'off-by-one' : 'heisenbug';
        const d = stepQuipEngine(st, { roundIdx: i, tier, answerSec: 9 });
        if (i >= 24 && d.kind !== 'neutral') lateDynamic += 1;
      }
    }
    expect(lateDynamic).toBeGreaterThan(0);
  });

  it('suppresses phoning-a-friend for innocent Scratchpad Drafters and fires for rare-only tab-away', () => {
    const innocent = createRunState('daily', 77);
    const innocentTiers: QuipTier[] = ['npe', 'race', 'off-by-one', 'heisenbug', 'npe', 'race', 'off-by-one'];
    const innocentKeys = innocentTiers.map((tier, i) =>
      stepQuipEngine(innocent, { roundIdx: i, tier, tabAwaySec: 7, pasted: true }).chosenKey,
    );
    expect(innocentKeys).not.toContain('phoning-a-friend');

    const googler = createRunState('daily', 77);
    const googlerTiers: QuipTier[] = ['off-by-one', 'npe', 'heisenbug', 'off-by-one', 'bitflip', 'npe', 'heisenbug'];
    const away = [0, 0, 8, 0, 9.5, 0, 7];
    const googlerKeys = googlerTiers.map((tier, i) =>
      stepQuipEngine(googler, { roundIdx: i, tier, tabAwaySec: away[i] }).chosenKey,
    );
    expect(googlerKeys).toContain('phoning-a-friend');
  });

  it('pre-empts dimensions on Endless milestones and stakes', () => {
    const st = createRunState('endless', 55);
    stepQuipEngine(st, { roundIdx: 0, tier: 'npe', heartsBefore: 3, heartsAfter: 3 });
    const brink = stepQuipEngine(st, { roundIdx: 1, tier: 'timeout', heartsBefore: 2, heartsAfter: 1 });
    expect(brink.chosenKey).toBe('brink');
    expect(brink.kind).toBe('stakes');

    const healed = stepQuipEngine(st, { roundIdx: 2, tier: 'bitflip', heartsBefore: 1, heartsAfter: 2 });
    expect(healed.chosenKey).toBe('healed');
    expect(healed.kind).toBe('stakes');

    const mile = stepQuipEngine(st, { roundIdx: 3, tier: 'race', crossedMilestone: 'ring-2' });
    expect(mile.chosenKey).toBe('milestone-ring-2');
    expect(mile.kind).toBe('milestone');
  });

  it('develops a reactive identity within a 6-round Daily run (Puzzle #3 playtest regression)', () => {
    const run: { tier: QuipTier; answerSec: number; semanticRejects?: number }[] = [
      { tier: 'npe', answerSec: 2.8 },
      { tier: 'npe', answerSec: 5.0 },
      { tier: 'off-by-one', answerSec: 2.5 },
      { tier: 'heisenbug', answerSec: 9.0, semanticRejects: 3 },
      { tier: 'off-by-one', answerSec: 2.6 },
      { tier: 'heisenbug', answerSec: 3.4 },
    ];
    let totalDynamic = 0;
    let sawBreakUp = false;
    let sawOscOrReflexive = false;
    for (let seed = 0; seed < 10; seed++) {
      const st = createRunState('daily', seed);
      const decs = run.map((r, i) =>
        stepQuipEngine(st, { roundIdx: i, tier: r.tier, answerSec: r.answerSec, timerSec: 25, semanticRejects: r.semanticRejects ?? 0 }),
      );
      totalDynamic += decs.filter((d) => d.kind !== 'neutral').length;
      if (decs[3]!.chosenKey === 'break-up') sawBreakUp = true;
      if (decs.some((d) => d.chosenKey.includes('reflexive') || d.chosenKey === 'oscillating')) sawOscOrReflexive = true;
    }
    expect(totalDynamic / 10).toBeGreaterThanOrEqual(2.5);
    expect(sawBreakUp).toBe(true);
    expect(sawOscOrReflexive).toBe(true);
  });

  it('in Daily, three Memory leak or deeper in a row make the deep habit eligible (Race+ only in Endless)', () => {
    let sawDeep = false;
    for (let seed = 0; seed < 20; seed++) {
      const st = createRunState('daily', seed);
      const decs = (['leak', 'race', 'leak', 'leak'] as const).map((tier, i) =>
        stepQuipEngine(st, { roundIdx: i, tier, answerSec: 9, timerSec: 25 }),
      );
      const depth = decs[2]!.debug.dimensions.find((d) => d.dimension === 'Depth')!;
      expect(depth.pole).toBe('deep');
      expect(['eligible', 'winner']).toContain(depth.status);
      if (decs.slice(2).some((d) => d.chosenKey === 'deep')) sawDeep = true;
    }
    expect(sawDeep).toBe(true);

    const end = createRunState('endless', 7);
    const decs = (['leak', 'leak', 'leak'] as const).map((tier, i) => stepQuipEngine(end, { roundIdx: i, tier, answerSec: 9, timerSec: 25 }));
    expect(decs[2]!.chosenKey).not.toBe('deep');
  });

  it('round-trips QuipRunState cleanly across JSON serialization for reload persistence', () => {
    const st = createRunState('daily', 99);
    stepQuipEngine(st, { roundIdx: 0, tier: 'npe', answerSec: 3 });
    stepQuipEngine(st, { roundIdx: 1, tier: 'off-by-one', answerSec: 2.5 });
    stepQuipEngine(st, { roundIdx: 2, tier: 'off-by-one', answerSec: 2.4 });

    const restored = deserializeRunState(JSON.parse(JSON.stringify(serializeRunState(st))));
    const dOrig = stepQuipEngine(st, { roundIdx: 3, tier: 'heisenbug', answerSec: 8 });
    const dRestored = stepQuipEngine(restored, { roundIdx: 3, tier: 'heisenbug', answerSec: 8 });
    expect(dRestored.chosenKey).toBe(dOrig.chosenKey);
    expect(dRestored.quip).toBe(dOrig.quip);
  });

  it('fires watchdog-commit only when the watchdog auto-submits an accepted draft', () => {
    const s1 = createRunState('daily', 12);
    stepQuipEngine(s1, { roundIdx: 0, tier: 'npe', answerSec: 10 });
    const nearEnd = stepQuipEngine(s1, { roundIdx: 1, tier: 'leak', answerSec: 24.6, timerSec: 25, watchdogCommitted: false });
    expect(nearEnd.chosenKey).not.toBe('watchdog-commit');

    const autoSaved = stepQuipEngine(s1, { roundIdx: 2, tier: 'race', answerSec: 25, timerSec: 25, watchdogCommitted: true });
    expect(autoSaved.chosenKey).toBe('watchdog-commit');
    expect(autoSaved.kind).toBe('one-off');
  });

  it('prevents false oscillating on a single stumble-recovery or monotonic climb', () => {
    const stumble = createRunState('daily', 5);
    const tiers: QuipTier[] = ['heisenbug', 'bitflip', 'heisenbug', 'bitflip', 'npe', 'heisenbug', 'bitflip'];
    const decs = tiers.map((tier, i) => stepQuipEngine(stumble, { roundIdx: i, tier, answerSec: i === 4 ? 14 : 3 }));
    expect(decs[5]!.chosenKey).not.toBe('oscillating');

    const climb = createRunState('daily', 5);
    const climbTiers: QuipTier[] = ['off-by-one', 'npe', 'leak', 'race', 'heisenbug', 'bitflip'];
    const climbDecs = climbTiers.map((tier, i) => stepQuipEngine(climb, { roundIdx: i, tier, answerSec: 8 }));
    expect(climbDecs.map((d) => d.chosenKey)).not.toContain('oscillating');
  });

  it('allows mechanical rescue watchdog-commit even after a behavioral one-off fired earlier in Daily', () => {
    const st = createRunState('daily', 21);
    stepQuipEngine(st, { roundIdx: 0, tier: 'womm', answerSec: 5 });
    const d1 = stepQuipEngine(st, { roundIdx: 1, tier: 'npe', answerSec: 12, deletedBetterTier: true });
    expect(d1.chosenKey).toBe('deleted-better');
    stepQuipEngine(st, { roundIdx: 2, tier: 'race', answerSec: 13 });
    const d3 = stepQuipEngine(st, { roundIdx: 3, tier: 'leak', answerSec: 25, timerSec: 25, watchdogCommitted: true });
    expect(d3.chosenKey).toBe('watchdog-commit');
  });
});

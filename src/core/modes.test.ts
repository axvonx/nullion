import { describe, expect, it } from 'vitest';
import { ENDLESS_MAX_DEPTH, type StackMode } from './layers';
import {
  ANSWER_MS,
  ENDLESS_FRAME_CURVE,
  ENDLESS_HEART_REFILL_FRAMES,
  ENDLESS_HEARTS,
  ENDLESS_POOL,
  MODE_RULES,
  endlessScale,
  layerAt,
  layersFor,
  maxDepthFor,
  rulesFor,
} from './modes';
import { stretchAt } from './pool-draw';

const MODES = Object.keys(MODE_RULES) as StackMode[];

describe('mode rules', () => {
  it('every mode keys its own rules and agrees with the stack accessors', () => {
    for (const m of MODES) {
      expect(rulesFor(m).id).toBe(m);
      expect(layersFor(m)).toBe(rulesFor(m).layers);
      expect(maxDepthFor(m)).toBe(rulesFor(m).maxDepth);
      expect(layerAt(0, m)).toBe(rulesFor(m).layers[0]);
    }
  });

  it('only daily persists the day, has no hearts and draws the fixed day', () => {
    expect(MODES.filter((m) => rulesFor(m).persistsDaily)).toEqual(['daily']);
    expect(rulesFor('daily')).toMatchObject({ hearts: null, promptSource: 'day', roundCounter: 'slots' });
    expect(rulesFor('daily').answerMs(5000)).toBe(ANSWER_MS);
    for (const m of ['endless', 'true-endless'] as const) {
      expect(rulesFor(m)).toMatchObject({ hearts: { max: ENDLESS_HEARTS }, promptSource: 'pool', roundCounter: 'hearts' });
    }
  });

  it('Daily pushes the locked tier frames at any depth; Endless scales them, easing off smoothly to the rings', () => {
    expect(rulesFor('daily').framesFor('bitflip', 80)).toBe(13);
    const e = rulesFor('endless');
    expect(e.framesFor('bitflip', 0)).toBe(13 * 38);
    expect(e.framesFor('bitflip', 400)).toBe(13 * 19);
    expect(e.framesFor('off-by-one', 0)).toBe(38);
    // Smooth: no step anywhere, falling down to the rings, never below the tier's own frames.
    let prev = Infinity;
    for (let d = 0; d <= ENDLESS_FRAME_CURVE.deepFrom; d += 25) {
      const f = e.framesFor('heisenbug', d);
      expect(f).toBeLessThanOrEqual(prev);
      if (prev !== Infinity) expect(prev - f).toBeLessThanOrEqual(Math.ceil(prev * 0.07)); // no cliff: under 7% per 25 frames
      expect(f).toBeGreaterThanOrEqual(8);
      prev = f;
    }
    expect(rulesFor('true-endless').framesFor('race', 10)).toBe(5);
  });

  it('the deep pull: below the rings the scale climbs linearly by up to +30, ~x35 at the bottom, with no step', () => {
    const e = rulesFor('endless');
    const curve = (d: number) => ENDLESS_FRAME_CURVE.top / (1 + d / ENDLESS_FRAME_CURVE.halfAt);
    expect(ENDLESS_FRAME_CURVE.deepFrom).toBe(1325); // the rings: Virtual devices
    expect(ENDLESS_FRAME_CURVE.deepTo).toBe(ENDLESS_MAX_DEPTH);
    // Nothing added at or above the rings; the full +30 at the bottom and past it.
    expect(endlessScale(ENDLESS_FRAME_CURVE.deepFrom)).toBeCloseTo(curve(ENDLESS_FRAME_CURVE.deepFrom), 9);
    expect(endlessScale(ENDLESS_MAX_DEPTH)).toBeCloseTo(curve(ENDLESS_MAX_DEPTH) + 30, 9);
    expect(endlessScale(ENDLESS_MAX_DEPTH + 500)).toBeCloseTo(curve(ENDLESS_MAX_DEPTH + 500) + 30, 9);
    expect(Math.round(endlessScale(ENDLESS_MAX_DEPTH))).toBe(35);
    // Halfway down the pull adds half.
    const mid = (ENDLESS_FRAME_CURVE.deepFrom + ENDLESS_MAX_DEPTH) / 2;
    expect(endlessScale(mid) - curve(mid)).toBeCloseTo(15, 9);
    expect(e.framesFor('bitflip', ENDLESS_MAX_DEPTH)).toBe(Math.round(13 * endlessScale(ENDLESS_MAX_DEPTH)));
    expect(e.framesFor('off-by-one', ENDLESS_MAX_DEPTH)).toBe(35);
    // Rising from the rings to the bottom, smoothly (no cliff: under 7% per 25 frames).
    let prev = e.framesFor('heisenbug', ENDLESS_FRAME_CURVE.deepFrom + 100);
    for (let d = ENDLESS_FRAME_CURVE.deepFrom + 125; d <= ENDLESS_MAX_DEPTH; d += 25) {
      const f = e.framesFor('heisenbug', d);
      expect(f).toBeGreaterThanOrEqual(prev);
      expect(f - prev).toBeLessThanOrEqual(Math.ceil(prev * 0.07));
      prev = f;
    }
    expect(() => endlessScale(-1)).toThrow();
  });

  it('Endless refills a heart every 300 frames; the rings ask at most entry 4 and the deep draw leans easier', () => {
    expect(ENDLESS_HEART_REFILL_FRAMES).toBe(300);
    expect(rulesFor('endless').hearts?.refillFrames).toBe(300);
    expect(stretchAt(ENDLESS_POOL, ENDLESS_FRAME_CURVE.deepFrom)).toMatchObject({ maxEntry: 4, targetEntry: 3.5 });
    expect(stretchAt(ENDLESS_POOL, 2030)).toMatchObject({ maxEntry: 5, targetEntry: 4 });
  });

  it('share and end-card text come from the rules', () => {
    expect(rulesFor('daily').shareTitle(7)).toBe('nullion #7');
    expect(rulesFor('daily').puzzleChip(7)).toBe('#7');
    expect(rulesFor('daily').headline('9 frames', 'Kernel')).toBe('9 frames ▪ Kernel');
    expect(rulesFor('true-endless').shareTitle(7)).toBe('nullion endless');
    expect(rulesFor('endless').headline('9 frames', 'Kernel')).toBe('KERNEL PANIC ▪ 9 frames ▪ Kernel');
    expect(rulesFor('endless').puzzleChip(7)).toBe('ENDLESS');
  });

  it('only true endless has the realm nav, forced scroll and no kernel rain', () => {
    expect(MODES.filter((m) => rulesFor(m).realmNav)).toEqual(['true-endless']);
    expect(MODES.filter((m) => rulesFor(m).forcesScrollMode)).toEqual(['true-endless']);
    expect(MODES.filter((m) => rulesFor(m).kernelLayerId === null)).toEqual(['true-endless']);
  });
});

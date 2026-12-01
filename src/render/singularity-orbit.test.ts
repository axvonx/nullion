import { describe, expect, it } from 'vitest';
import { ENDLESS_LAYERS } from '../core/layers';
import { ORBIT_PHASES, cardJoinAt, framesLeft, orbitU, popAt, swallowAt } from './singularity-orbit';

const n = ENDLESS_LAYERS.length;

describe('singularity orbit timeline', () => {
  it('pops Landauer first, then the rest bottom-up, all before the first ring decays', () => {
    expect(ENDLESS_LAYERS[n - 1]!.id).toBe('landauer');
    expect(popAt(n - 1, n)).toBe(ORBIT_PHASES.ignite);
    for (let i = 0; i < n - 2; i++) expect(popAt(i, n)).toBeGreaterThan(popAt(i + 1, n));
    expect(popAt(0, n)).toBeLessThan(ORBIT_PHASES.swallowFrom);
  });

  it('swallows the rings inside-out and finishes before the gulp', () => {
    for (let j = 0; j < n - 2; j++) expect(swallowAt(j + 1, n - 1)).toBeGreaterThan(swallowAt(j, n - 1));
    expect(swallowAt(0, n - 1)).toBe(ORBIT_PHASES.swallowFrom);
    expect(ORBIT_PHASES.swallowTo).toBeLessThanOrEqual(ORBIT_PHASES.gulpFrom);
  });

  it('counts the frames down to 0 by ret and never back up', () => {
    let last = Infinity;
    for (let k = 0; k <= 100; k++) {
      const f = framesLeft(orbitU(k / 100), n, 2562);
      expect(f).toBeLessThanOrEqual(last);
      last = f;
    }
    expect(framesLeft(0, n, 2562)).toBe(2562);
    expect(framesLeft(ORBIT_PHASES.swallowTo, n, 2562)).toBe(0);
  });

  it('sends the HUD cards first: they leave before the stack pops and are swallowed before any layer', () => {
    const cards = 4;
    expect(cardJoinAt(cards - 1)).toBeLessThan(ORBIT_PHASES.ignite);
    for (let k = 0; k < cards; k++) expect(swallowAt(k, cards + n - 1)).toBeLessThan(swallowAt(cards, cards + n - 1));
    // The counter only counts the stack: it holds while the cards go.
    expect(framesLeft(swallowAt(cards, cards + n - 1), n, 2562, cards)).toBe(2562);
  });

  it('ends Act 1 with the gulp complete', () => {
    expect(orbitU(1)).toBe(ORBIT_PHASES.gulpTo);
  });
});

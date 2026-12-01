import { describe, expect, it } from 'vitest';
import { ENDLESS_LAYERS } from '../core/layers';
import { INNER_RINGS, ORBIT_PHASES, cardJoinAt, entityJoinAt, framesLeft, orbitU, popAt, swallowAt } from './singularity-orbit';

const n = ENDLESS_LAYERS.length;
const P = ORBIT_PHASES;

describe('singularity orbit timeline', () => {
  it('wakes the hole, then sends the cursor, the entities and the HUD cards before the stack starts popping', () => {
    expect(P.cursorJoin).toBeLessThan(entityJoinAt(0));
    expect(entityJoinAt(0)).toBeLessThanOrEqual(cardJoinAt(0));
    expect(entityJoinAt(99)).toBeLessThan(P.landauerPop); // the stagger stops growing: any number of entities fits
    expect(cardJoinAt(5)).toBeLessThan(P.landauerPop);
    expect(P.activated).toBeLessThan(P.landauerPop);
  });

  it('pops Landauer first, then the rest bottom-up, all before the first ring decays', () => {
    expect(ENDLESS_LAYERS[n - 1]!.id).toBe('landauer');
    expect(popAt(n - 1, n)).toBe(P.landauerPop);
    for (let i = 0; i < n - 2; i++) expect(popAt(i, n)).toBeGreaterThan(popAt(i + 1, n));
    expect(popAt(0, n)).toBeLessThan(P.swallowFrom);
  });

  it('swallows the rings inside-out (entities and cards before any layer) and finishes before the gulp', () => {
    const count = INNER_RINGS + n - 1;
    for (let k = 0; k < count - 1; k++) expect(swallowAt(k + 1, count)).toBeGreaterThan(swallowAt(k, count));
    expect(swallowAt(0, count)).toBe(P.swallowFrom);
    expect(P.swallowTo).toBeLessThanOrEqual(P.gulpFrom);
  });

  it('lets the cursor fall last, into the gulp', () => {
    expect(P.cursorFallFrom).toBeGreaterThan(swallowAt(INNER_RINGS + n - 2, INNER_RINGS + n - 1));
    expect(P.cursorFallTo).toBeGreaterThan(P.gulpFrom);
    expect(P.cursorFallTo).toBeLessThanOrEqual(P.gulpTo);
  });

  it('counts the frames down to 0 by swallowTo and never back up, holding while the inner rings go', () => {
    let last = Infinity;
    for (let k = 0; k <= 100; k++) {
      const f = framesLeft(orbitU(k / 100), n, 2562, INNER_RINGS);
      expect(f).toBeLessThanOrEqual(last);
      last = f;
    }
    expect(framesLeft(0, n, 2562, INNER_RINGS)).toBe(2562);
    const firstStackRing = swallowAt(INNER_RINGS, INNER_RINGS + n - 1);
    expect(framesLeft(firstStackRing, n, 2562, INNER_RINGS)).toBe(2562);
    expect(framesLeft(P.swallowTo, n, 2562, INNER_RINGS)).toBe(0);
  });

  it('ends Act 1 with the gulp complete', () => {
    expect(orbitU(1)).toBe(P.gulpTo);
  });
});

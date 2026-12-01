import { describe, expect, it } from 'vitest';
import { ENDLESS_LAYERS } from '../core/layers';
import { INNER_RINGS, ORBIT_MAIN_MS, ORBIT_PHASES, ORBIT_PULL_MS, ORBIT_WAKE_MS, cardJoinAt, entityJoinAt, orbitU, popAt, swallowAt } from './singularity-orbit';

const n = ENDLESS_LAYERS.length;
const P = ORBIT_PHASES;

describe('singularity orbit timeline', () => {
  it('after the wake, sends the cursor, the entities and the HUD cards before the stack starts popping', () => {
    expect(P.cursorJoin).toBeLessThan(entityJoinAt(0));
    expect(entityJoinAt(0)).toBeLessThanOrEqual(cardJoinAt(0));
    expect(entityJoinAt(99)).toBeLessThan(P.landauerPop); // the stagger stops growing: any number of entities fits
    expect(cardJoinAt(5)).toBeLessThan(P.landauerPop);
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

  it('gives the wake its own stretch before the main timeline, within Act 1', () => {
    expect(ORBIT_WAKE_MS).toBeGreaterThanOrEqual(2000);
    expect(ORBIT_PULL_MS).toBe(ORBIT_WAKE_MS + ORBIT_MAIN_MS);
  });

  it('ends Act 1 with the gulp complete', () => {
    expect(orbitU(1)).toBe(P.gulpTo);
  });
});

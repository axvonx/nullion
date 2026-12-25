// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { ENDLESS_LAYERS } from '../core/layers';
import type { HoleSpot, HoleWake } from './black-hole';
import { INNER_RINGS, ORBIT_MAIN_MS, ORBIT_PHASES, ORBIT_PULL_MS, ORBIT_WAKE_MS, OrbitPull, cardJoinAt, entityJoinAt, orbitU, popAt, swallowAt } from './singularity-orbit';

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

describe("whose hole it is", () => {
  /** Act 1 over a hole drawn by `by`: what it asked of the room, and how many pixels it drew of a disk or horizon of its own. */
  const play = (by: HoleSpot['by']) => {
    let own = 0;
    const ctx = new Proxy({}, { get: (_, k) => (k === 'fillRect' ? (_x: number, _y: number, w: number) => void (own += w === 1 ? 1 : 0) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    const asked: HoleWake[] = [];
    const pull = new OrbitPull({
      root: document.body, vw: 1280, vh: 800, scene: { left: 0, top: 0, width: 1280, height: 800, sw: 427, sh: 267 },
      hole: () => ({ x: 640, y: 400, r: 236, by }), wake: (w) => asked.push(w), diskPhase0: 0, stack: null, cards: [], toCss: (v) => v,
    });
    for (let p = 0; p <= 0.4; p += 0.05) pull.render(ctx as never, p, 1); // before the stack's names: nothing else is drawn pixel by pixel
    pull.dispose();
    vi.restoreAllMocks();
    return { own, asked };
  };

  it('draws the disk itself over the flat world', () => {
    const { own, asked } = play('flat');
    expect(own).toBeGreaterThan(1000);
    expect(asked).toEqual([]);
  });

  it('leaves a 3D room its own hole, so there are never two, and wakes it: hotter, faster, everybody in', () => {
    const { own, asked } = play('room');
    expect(own).toBe(0);
    expect(asked[0]).toEqual({ spin: 0, heat: 0, fall: 0 });
    for (const [i, w] of asked.slice(1).entries()) {
      expect(w.spin).toBeGreaterThanOrEqual(asked[i]!.spin);
      expect(w.fall).toBeGreaterThanOrEqual(asked[i]!.fall);
    }
    expect(asked.at(-1)!.heat).toBe(1);
    expect(asked.at(-1)!.fall).toBeGreaterThan(0);
  });

  it("only lights the horizon of a still picture's hole, which can't wake", () => {
    const { own, asked } = play('still');
    expect(own).toBeGreaterThan(0);
    expect(own).toBeLessThan(play('flat').own / 2);
    expect(asked).toEqual([]);
  });
});

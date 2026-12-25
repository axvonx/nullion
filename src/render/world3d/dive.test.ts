// @vitest-environment happy-dom
import { existsSync } from 'node:fs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { layerIndexAt, layersFor } from '../../core/modes';
import type { Passage } from '../scene';
import { CROSSINGS } from './crossings';
import { Dive } from './dive';
import { PACKED } from './files';
import rooms from './rooms.json';

const DAILY = layersFor('daily');
const LAST = DAILY.at(-1)!.from;

describe('the packed rooms', () => {
  const has = (f: string) => existsSync(`public/world/${f}`);
  it('has every daily layer, whole, with a still for each shape of screen', () => {
    expect([rooms.lib, rooms.ways, rooms.shell, rooms.wip].filter((f) => !has(f))).toEqual([]);
    for (const { id } of DAILY) {
      const room = rooms.rooms[id as keyof typeof rooms.rooms];
      const stills = rooms.stills[id as keyof typeof rooms.stills] as { wide: string; phone: string } | undefined;
      expect(room, id).toBeDefined();
      expect(room.parts.filter((f) => !has(f)), id).toEqual([]);
      expect(stills && has(stills.wide) && has(stills.phone), `${id}'s stills`).toBe(true);
    }
  });
  it('has the code of every one-off way down', () => {
    for (const c of CROSSINGS) {
      const way = rooms.rooms[c.pair[1] as keyof typeof rooms.rooms].way;
      expect(way && has(way), `${c.pair.join(' to ')}`).toBe(true);
    }
  });
});

describe('the ways down', () => {
  it('has one for every change of room in the daily', () => {
    expect(DAILY.slice(1).filter((l, i) => !CROSSINGS.some((c) => c.pair[0] === DAILY[i]!.id && c.pair[1] === l.id)).map((l) => l.id)).toEqual([]);
  });
});

describe('the camera', () => {
  beforeAll(() => {
    // no canvas in happy-dom: a context that takes everything and hands out blank pictures
    const ctx = new Proxy({}, { get: (_, k) => (k === 'getImageData' || k === 'createImageData' ? (a: number, b: number, w = a, h = b) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
  });
  const dive = (goal: () => number) => new Dive({ day: 1, goal, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {} });
  const ctx = () => document.createElement('canvas').getContext('2d')!;
  const go = (d: Dive, depth: number, o: { W?: number; H?: number; frozen?: boolean; reduced?: boolean; dive?: { way: Passage; p: number } } = {}) => d.draw(ctx(), { W: 96, H: 60, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', ...o });

  it('stands in the right room at every depth, never between two, and never goes back up as depth grows', () => {
    let depth = 0;
    let before = -1;
    for (; depth <= LAST; depth++) {
      const d = dive(() => depth);
      go(d, depth);
      const room = layerIndexAt(depth, 'daily');
      expect(Math.floor(d.at), `depth ${depth}`).toBe(room);
      expect(d.at % 1, `depth ${depth}`).toBeLessThanOrEqual(0.5);
      expect(d.at, `depth ${depth}`).toBeGreaterThan(before);
      before = d.at;
    }
  });

  it('finishes a fall while the world is held still (Ring −2 stops its clock)', () => {
    let goal = 57;
    const d = dive(() => goal);
    go(d, goal);
    goal = 58;
    for (let i = 0; i < 300; i++) go(d, goal, { frozen: true });
    expect(d.at).toBe(8);
  });

  it('cuts straight there under reduced motion', () => {
    let goal = 0;
    const d = dive(() => goal);
    go(d, goal);
    goal = 15;
    go(d, goal, { reduced: true });
    expect(d.at).toBe(4);
  });

  it('arrives in the frame the cursor lands, from every depth and for every tier, and the layer changes as its room comes into view', () => {
    for (let from = 0; from < LAST; from++) {
      for (const frames of [1, 2, 3, 5, 8, 13]) {
        const to = Math.min(LAST, from + frames);
        const name = `${from} to ${to}`;
        let depth = from;
        const d = dive(() => to);
        const small = { W: 24, H: 15 }; // thousands of frames
        go(d, from, small);
        const least = 650 + 330 * Math.sqrt(frames);
        const way = d.plan(to, least);
        expect(way.ms, name).toBeGreaterThanOrEqual(least);
        expect(way.ms, name).toBeLessThan(4200);
        let at = d.at;
        for (let p = 0; p <= 1; p += 1 / 40) {
          const now = way.depth(p);
          expect(now, `${name}: depth at ${p}`).toBeGreaterThanOrEqual(depth - 1e-6);
          depth = now;
          go(d, depth, { ...small, dive: { way, p } });
          expect(d.at, `${name}: camera at ${p}`).toBeGreaterThanOrEqual(at);
          at = d.at;
          const inView = Math.floor(at) + (at % 1 > 0.75 ? 1 : 0);
          if (Math.abs((at % 1) - 0.75) > 1e-3) expect(layerIndexAt(depth + 1e-6, 'daily'), `${name}: layer at ${p}`).toBe(inView);
        }
        expect(way.depth(1), name).toBe(to);
        go(d, to, small); // landed: the dive is over, and this frame opens the reveal
        const rest = dive(() => to);
        go(rest, to, small);
        expect(d.at, name).toBe(rest.at);
        expect(d.arrived, name).toBe(true);
      }
    }
  });

  it('starts building a room only while nothing plays, not even the one a fall ends in', async () => {
    let goal = 0;
    const asked: string[] = [];
    const source = { ...PACKED, fetch: (id: string) => (asked.push(id), new Promise<void>(() => {})) };
    const d = new Dive({ day: 1, goal: () => goal, source, quiet: async () => {}, stillOnly: false, onGiveUp: () => {} });
    const draw = (depth: number, busy: boolean) => d.draw(ctx(), { W: 24, H: 15, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', busy });
    draw(0, true); // a reaction holds the camera still
    expect(asked).toEqual([]);
    goal = LAST;
    draw(LAST, false); // the camera sets off
    expect(d.arrived).toBe(false);
    expect(asked).toEqual([]);
    goal = 0;
    d.park();
    draw(0, false);
    expect(asked).toEqual([DAILY[0]!.id]);
  });

  it('leaves the other modes to the drawn world', () => {
    expect(dive(() => 0).draw(ctx(), { W: 96, H: 60, depth: 0, dt: 0, frozen: false, reduced: false, mode: 'endless' })).toBe(false);
  });
});

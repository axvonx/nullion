// @vitest-environment happy-dom
import { existsSync } from 'node:fs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { layerIndexAt, layersFor } from '../../core/modes';
import { CROSSINGS, usualWay } from './crossings';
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
  it('plays none that still waits for the owner\'s pick', () => {
    const usual = DAILY.slice(1).map((l, i) => usualWay(DAILY[i]!.id, l.id));
    expect(usual.filter((c) => c?.proposed)).toEqual([]);
    expect(usualWay('libraries', 'userspace')?.id).toBe('floors');
    expect(usualWay('runtime', 'libraries')).toBeUndefined();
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
  const go = (d: Dive, depth: number, o: { frozen?: boolean; reduced?: boolean } = {}) => d.draw(ctx(), { W: 96, H: 60, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', ...o });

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

  it('leaves the other modes to the drawn world', () => {
    expect(dive(() => 0).draw(ctx(), { W: 96, H: 60, depth: 0, dt: 0, frozen: false, reduced: false, mode: 'endless' })).toBe(false);
  });
});

// @vitest-environment happy-dom
import { existsSync, readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { StackMode } from '../../core/layers';
import { layerIndexAt, layersFor, rulesFor } from '../../core/modes';
import type { TierId } from '../../core/tiers';
import type { Passage } from '../scene';
import { CROSSINGS, crossingInto } from './crossings';
import { Dive, pictureFor, poseOf } from './dive';
import { moduleOf, PACKED } from './files';
import rooms from './rooms.json';

const DAILY = layersFor('daily');
const LAST = DAILY.at(-1)!.from;
/** The stacks drawn in 3D. */
const STACKS = ['daily', 'endless'] as const satisfies readonly StackMode[];
const TIERS: readonly TierId[] = ['off-by-one', 'npe', 'leak', 'race', 'heisenbug', 'bitflip'];
/** The deepest the cursor goes: Endless's end is a little under its last layer's first frame. */
const FLOOR = { daily: LAST, endless: rulesFor('endless').singularityDepth! };
/** Endless is 27 times as deep: every depth stands, and falls set off from every 29th. */
const STEP = { daily: 1, endless: 29 };

describe('the packed rooms', () => {
  const has = (f: string) => existsSync(`public/world/${f}`);
  it.each(STACKS)('has every layer of %s, whole, with a still for each shape of screen', (mode) => {
    expect([rooms.lib, rooms.ways, rooms.shell].filter((f) => !has(f))).toEqual([]);
    for (const { id } of layersFor(mode)) {
      const room = rooms.rooms[id as keyof typeof rooms.rooms];
      const stills = rooms.stills[id as keyof typeof rooms.stills] as { wide: string; phone: string } | undefined;
      expect(room, id).toBeDefined();
      expect(room.parts.filter((f) => !has(f)), id).toEqual([]);
      expect(stills && has(stills.wide) && has(stills.phone), `${id}'s stills`).toBe(true);
    }
  });
  it('has the phone shot of every room of endless, each in the room it is of', () => {
    // the packer once dropped the ones that have a file of their own: 24 rooms were stills on every phone
    for (const { id } of layersFor('endless')) {
      const { parts } = rooms.rooms[id as keyof typeof rooms.rooms];
      const own = parts.find((f) => f.startsWith(`${id}-phone.`));
      const code = readFileSync(`public/world/${own ?? parts.find((f) => f.startsWith('phone.'))}`, 'utf8');
      expect(new RegExp(own ? `views(\\.${id}|\\[["'\`]${id}["'\`]\\])\\s*=` : `["']?${id}["']?:\\{cam:`).test(code), id).toBe(true);
    }
  });
  it("has a Landauer room that says where its hole is and wakes it for the finale (pack.mjs, after a change to its scene)", () => {
    const code = rooms.rooms.landauer.parts.filter((f) => f.startsWith('landauer-')).map((f) => readFileSync(`public/world/${f}`, 'utf8')).join('');
    expect(code).toContain('SP_HOLE');
    expect(code).toContain('SP_WAKE');
  });
  it('has the code of every one-off way down', () => {
    for (const c of CROSSINGS) {
      const way = rooms.rooms[c.into as keyof typeof rooms.rooms].way;
      expect(way && has(way), c.into).toBe(true);
    }
  });
});

describe("a room's code", () => {
  it('runs in three steps, the room built before the last piece looks for it and in one go with its code', async () => {
    const log: string[] = [];
    const win = { SP_REST: async () => void log.push('rest'), SP_BUILD_ALL: () => void log.push('room') };
    const body = moduleOf(["log.push('a');", "log.push('b');", "log.push('c');", "log.push('d');"]).join('');
    const Async = (async () => {}).constructor as new (...a: string[]) => (...a: unknown[]) => Promise<void>;
    await new Async('window', 'log', body)(win, log);
    expect(log).toEqual(['a', 'rest', 'b', 'c', 'room', 'rest', 'd']);
  });
});

describe('the picture', () => {
  // scene pixels are 2 screen pixels or more on phones and tablets: 160 to 512 across, and any height a browser's bars or a keyboard leave
  const widths = Array.from({ length: 353 }, (_, i) => 160 + i);
  it('covers the whole screen, whatever its shape', () => {
    // it once ended at 74 % of an upright screen: a dark band in every room but the first
    for (const W of widths) for (let H = 60; H < 1000; H += 7) for (const held of [0, pictureFor(W, Math.ceil(W * 1.2), 0).h]) {
      const p = pictureFor(W, H, held);
      if (p.w < W || p.h < H) expect.fail(`${W}x${H}${held ? ' held' : ''}: ${p.w}x${p.h}`);
    }
  });
  it('is upright wherever the upright shot is asked for (phone.js throws at any other)', () => {
    // 768x1024 tablets, unfolded phones and phones with their keyboard open once asked for one that was wider than high
    for (const W of widths) for (let H = 60; H < 1000; H += 7) for (const held of [0, pictureFor(W, Math.ceil(W * 1.2), 0).h]) {
      const p = pictureFor(W, H, held);
      if (p.framing === 'phone' && (p.h < p.w || p.view > p.h || p.view < 190)) expect.fail(`${W}x${H}${held ? ' held' : ''}: ${p.w}x${p.h}`);
    }
  });
  it('keeps the upright shot while a keyboard makes the page low, and lets go of it when the phone is turned', () => {
    expect(pictureFor(195, 262, 422)).toEqual(pictureFor(195, 422, 0));
    expect(pictureFor(195, 150, 422)).toEqual(pictureFor(195, 422, 0));
    expect(pictureFor(422, 196, 0).framing).toBe('wide');
  });
});

describe('the ways down', () => {
  it.each(STACKS)('has one for every change of room in %s', (mode) => {
    expect(layersFor(mode).slice(1).filter((l) => !crossingInto(l.id)).map((l) => l.id)).toEqual([]);
  });
});

describe('the camera', () => {
  beforeAll(() => {
    // no canvas in happy-dom: a context that takes everything and hands out blank pictures
    const ctx = new Proxy({}, { get: (_, k) => (k === 'getImageData' || k === 'createImageData' ? (a: number, b: number, w = a, h = b) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
  });
  const dive = (goal: () => number, mode: StackMode = 'daily') => new Dive({ mode, day: 1, goal, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {} });
  const ctx = () => document.createElement('canvas').getContext('2d')!;
  const go = (d: Dive, depth: number, o: { W?: number; H?: number; frozen?: boolean; reduced?: boolean; mode?: StackMode; shift?: number; dive?: { way: Passage; p: number } } = {}) => d.draw(ctx(), { W: 96, H: 60, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', ...o });

  it.each(STACKS)('stands in the right room at every depth of %s, never between two, and never goes back up as depth grows', (mode) => {
    let depth = 0;
    let before = -1;
    for (; depth <= FLOOR[mode]; depth++) {
      const d = dive(() => depth, mode);
      go(d, depth, { mode, W: 24, H: 15 });
      const room = layerIndexAt(depth, mode);
      expect(Math.floor(d.at), `depth ${depth}`).toBe(room);
      expect(d.at % 1, `depth ${depth}`).toBeLessThanOrEqual(0.5);
      expect(d.at, `depth ${depth}`).toBeGreaterThan(before);
      before = d.at;
    }
  });

  it('waits at the top of a room while the loading screen draws it, then goes down to where the run stands', () => {
    const depth = 540;
    const d = dive(() => depth, 'endless');
    const sketch = { finished: false, broken: false, paint: () => undefined };
    d.atTop = true;
    d.sketched('linker', sketch as never);
    for (let i = 0; i < 30; i++) go(d, depth, { mode: 'endless' });
    expect(d.at).toBe(layerIndexAt(depth, 'endless'));
    expect(d.awayFrom('linker')).toBe(false);
    expect(d.awayFrom('internet')).toBe(true);
    sketch.finished = true;
    for (let i = 0; i < 300; i++) go(d, depth, { mode: 'endless' });
    const there = dive(() => depth, 'endless');
    go(there, depth, { mode: 'endless' });
    expect(d.at).toBeGreaterThan(layerIndexAt(depth, 'endless'));
    expect(d.at).toBe(there.at);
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

  it.each(STACKS)('in %s, arrives in the frame the cursor lands, from every depth and for every tier, and the layer changes as its room comes into view', (mode) => {
    for (let from = 0; from < FLOOR[mode]; from += STEP[mode]) {
      for (const tier of TIERS) {
        const frames = rulesFor(mode).framesFor(tier, from);
        const to = Math.min(FLOOR[mode], from + frames);
        const name = `${from} to ${to}`;
        let depth = from;
        const d = dive(() => to, mode);
        const small = { W: 24, H: 15, mode }; // thousands of frames
        go(d, from, small);
        const least = 650 + 330 * Math.sqrt(Math.min(13, frames));
        const way = d.plan(to, least);
        expect(way.ms, name).toBeGreaterThanOrEqual(least);
        expect(way.ms, name).toBeLessThan(5200);
        let at = d.at;
        for (let p = 0; p <= 1; p += 1 / 40) {
          const now = way.depth(p);
          expect(now, `${name}: depth at ${p}`).toBeGreaterThanOrEqual(depth - 1e-6);
          depth = now;
          go(d, depth, { ...small, dive: { way, p } });
          expect(d.at, `${name}: camera at ${p}`).toBeGreaterThanOrEqual(at);
          at = d.at;
          const inView = Math.floor(at) + (at % 1 > 0.75 ? 1 : 0);
          if (Math.abs((at % 1) - 0.75) > 1e-3) expect(layerIndexAt(depth + 1e-6, mode), `${name}: layer at ${p}`).toBe(inView);
        }
        expect(way.depth(1), name).toBe(to);
        go(d, to, small); // landed: the dive is over, and this frame opens the reveal
        const rest = dive(() => to, mode);
        go(rest, to, small);
        expect(d.at, name).toBe(rest.at);
        expect(d.arrived, name).toBe(true);
      }
    }
  });

  it('gets rooms ready while it is covered, unless told to hold', () => {
    const asked: string[] = [];
    const source = { ...PACKED, fetch: (id: string) => (asked.push(id), new Promise<void>(() => {})) };
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source, quiet: async () => {}, stillOnly: false, onGiveUp: () => {} });
    d.held = true;
    d.draw(ctx(), { W: 24, H: 15, depth: 0, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', busy: true }); // covered in the middle of a fall
    const clock = vi.spyOn(performance, 'now').mockReturnValue(performance.now() + 5000);
    try {
      d.unseen();
      expect(asked).toEqual([]);
      d.held = false;
      d.unseen();
      expect(asked).toEqual([DAILY[0]!.id]);
    } finally {
      clock.mockRestore();
    }
  });

  it('starts building a room only while nothing plays, not even the one a fall ends in', async () => {
    let goal = 0;
    const asked: string[] = [];
    const source = { ...PACKED, fetch: (id: string) => (asked.push(id), new Promise<void>(() => {})) };
    const d = new Dive({ mode: 'daily', day: 1, goal: () => goal, source, quiet: async () => {}, stillOnly: false, onGiveUp: () => {} });
    const draw = (depth: number, busy: boolean) => d.draw(ctx(), { W: 24, H: 15, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', busy });
    draw(0, true); // a reaction holds the camera still
    expect(asked).toEqual([]);
    goal = LAST;
    draw(LAST, false); // the camera sets off
    expect(d.arrived).toBe(false);
    expect(asked).toEqual([]);
    goal = 0;
    d.park();
    // it has landed, and the reveal opens: half its frames were lost to the building on a phone (2026-12-25)
    const landed = performance.now();
    const clock = vi.spyOn(performance, 'now');
    try {
      clock.mockReturnValue(landed + 1000);
      draw(0, false);
      expect(asked).toEqual([]);
      clock.mockReturnValue(landed + 2000);
      draw(0, false);
      expect(asked).toEqual([DAILY[0]!.id]);
    } finally {
      clock.mockRestore();
    }
  });

  it.each([['wide', 96, 60], ['upright', 60, 130]] as const)('says where the hole of the last room is, for the finale, and slides it with the view: %s', (_, W, H) => {
    const end = FLOOR.endless + 300; // a run may pass the end by a whole answer
    const d = dive(() => end, 'endless');
    const see = (shift: number) => {
      go(d, end, { W, H, mode: 'endless', shift });
      return d.hole()!;
    };
    const rest = see(0);
    expect(rest.by).toBe('still'); // no living room here: its picture's
    expect(Math.abs(rest.x - W / 2)).toBeLessThan(2);
    expect(rest.r).toBeGreaterThan(W * 0.1);
    for (const shift of [5, -5]) expect(see(shift).y).toBeCloseTo(rest.y + shift, 5);
    expect(see(0).y).toBeCloseTo(rest.y, 5);
  });

  it('has no hole in any other room', () => {
    const d = dive(() => 2400, 'endless');
    go(d, 2400, { mode: 'endless' });
    expect(d.hole()).toBeUndefined();
  });

  it('leaves every other stack alone', () => {
    expect(dive(() => 0).draw(ctx(), { W: 96, H: 60, depth: 0, dt: 0, frozen: false, reduced: false, mode: 'endless' })).toBe(false);
    expect(dive(() => 0, 'endless').draw(ctx(), { W: 96, H: 60, depth: 0, dt: 0, frozen: false, reduced: false, mode: 'daily' })).toBe(false);
  });

  it('sinks toward the floor while pitching up within a room, and keeps top-down and space rooms centred', () => {
    expect(poseOf('application', 0)).toEqual({ x: 0, y: 0, z: 0 });
    const mid = poseOf('kernel', 0.5);
    const low = poseOf('kernel', 1);
    expect(mid.sink).toBe(0.5);
    expect(low.sink).toBe(1);
    expect(low.pitch!).toBeGreaterThan(mid.pitch!);
    expect(low.pitch!).toBeGreaterThanOrEqual(0.05);
    expect(low.room).toBe('kernel');
    expect(poseOf('rtl', 1)).toEqual({ x: 0, y: 0, z: 5.5 });
    expect(poseOf('landauer', 1)).toEqual({ x: 0, y: 0, z: 0.35 });
    const d = dive(() => 15);
    d.at = 4; // top of Kernel
    expect(d.sink()).toBe(0);
    d.at = 4.25; // mid Kernel
    expect(d.sink()).toBeCloseTo(0.5, 5);
    d.at = 4.5; // floor of Kernel
    expect(d.sink()).toBe(1);
    d.at = 4.75; // mid crossing into Drivers
    expect(d.sink()).toBeCloseTo(0.5, 5);
    d.at = 5; // top of Drivers
    expect(d.sink()).toBe(0);
    const e = dive(() => 2400, 'endless');
    e.at = layerIndexAt(FLOOR.endless, 'endless') + 0.5; // Landauer stays centred
    expect(e.sink()).toBe(0);
  });
});

describe('what Race condition will need in the room below', () => {
  it('is made while the cursor has not set off, only in rooms the fall reaches, one room a frame', () => {
    const goal = 7; // two rooms below the first
    const d = new Dive({ mode: 'daily', day: 1, goal: () => goal, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {} });
    const asked: string[] = [];
    const inside = d as unknown as { rooms: Map<string, unknown>; act(r: string | undefined): void; falling: boolean };
    const stack = layersFor('daily');
    const left = new Map(stack.map((l) => [l.id as string, 2])); // two goes each, then nothing left to make
    const rooms = new Map(stack.map((l) => [l.id as string, { want: {}, ahead: () => { const n = left.get(l.id)!; if (n === 0) return false; left.set(l.id, n - 1); asked.push(l.id); return true; } }]));
    Object.defineProperty(inside, 'rooms', { get: () => rooms });
    d.at = 0.5;
    const below = stack.slice(1, layerIndexAt(goal, 'daily') + 1).map((l) => l.id as string);
    inside.act('leak');
    expect(asked).toEqual([]);
    for (let k = 0; k < 20; k++) inside.act('race');
    expect(asked).toEqual(below.flatMap((id) => [id, id]));
    left.set(below[0]!, 1);
    inside.falling = true;
    inside.act('race');
    expect(asked).toHaveLength(below.length * 2);
  });
});

// @vitest-environment happy-dom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { sound } from '#src/audio/sound';
import { loading } from '#src/loading/screen';
import type { StackMode } from '#src/core/layers';
import { layerIndexAt, layersFor, rulesFor } from '#src/core/modes';
import type { TierId } from '#src/core/tiers';
import { looks } from '#src/looks';
import { crossingInto } from '#src/render/world/crossings';
import { Dive, WAITED_FOR_MS } from '#src/render/world/dive';
import { PACKED } from '#src/render/world/files';
import { mountWorld } from '#src/render/world/mount';
import { ROOM_WAIT_MS, diveLeadMs } from './descent';
import { Scene } from './scene';

/**
 * Long dives where rooms are slow to build and few fit in memory: the real scene and the real camera, with rooms that only
 * take their time. How long a phone takes for one is not known here; the slowest that still plays every way is what is tested.
 * One thing happens at a time, as in a page: the clock stands still but for what a picture (`own` ms a frame) and a turn of building
 * take, and for the rest of a frame in which there is nothing to do.
 */
const machine = vi.hoisted(() => ({ ms: 0, broken: false as boolean, up: new Set<unknown>(), most: 0, built: [] as { id: string; falling: boolean }[], ways: [] as string[], falling: (): boolean => false,
  /** How the work is cut up: hardly (undefined: WHOLE_MS), as the game says (null), or in turns of so many ms. */
  turns: undefined as undefined | null | number, took: [] as { waits: boolean; turn: number }[], waits: (): boolean => false, rested: 0,
  own: 0, due: 0, busy: 0, frames: [] as ((t: number) => void)[] }));
/** The longest steps rooms were built in until 0.41.0, on a computer slowed four times. */
const WHOLE_MS = 400;
vi.mock('#src/render/world/room', async (importReal) => {
  const real = await importReal<typeof import('#src/render/world/room')>();
  class SlowRoom {
    ready = false; warm = false; failed: Error | undefined; lost = false; pic = document.createElement('canvas'); picTop = 0; below: undefined;
    way: { name: string; t: number } | undefined; gone = 0; hole: undefined; wake: undefined; cost = 0; weighed = false; used = performance.now(); waited = false; seen = []; want = {}; through = false; framed = 1; cheering = false;
    private closed = false;
    constructor(readonly id: string, _day: number, readonly framing: string, private readonly hooks: { quiet(): Promise<void>; turn?(): number | undefined }) {}
    async open() {
      machine.up.add(this);
      machine.most = Math.max(machine.most, machine.up.size);
      for (let k = 0; k < 10; k++) {
        await this.hooks.quiet();
        if (this.closed) return;
        machine.built.push({ id: this.id, falling: machine.falling() });
        // in turns as long as the game allows (page.js: 4 ms unless it says so), each with the game's leave
        for (let left = machine.ms / 10; left > 0; ) {
          const turn = Math.min(left, machine.turns === undefined ? WHOLE_MS : (machine.turns ?? this.hooks.turn?.() ?? 4));
          if (machine.turns !== undefined) machine.took.push({ waits: machine.waits(), turn });
          left -= turn;
          machine.busy += turn;
          await new Promise((r) => setTimeout(r, 0));
          if (left > 0 && machine.turns !== undefined) await this.hooks.quiet();
        }
        if (machine.broken) throw new Error('no room here');
        if (k === 4) this.ready = true;
      }
      this.warm = !this.closed;
    }
    close() { this.closed = true; this.ready = this.warm = false; machine.up.delete(this); }
    private drawnAt = -Infinity;
    /** Its picture takes `own` ms, as often as a real room draws one. */
    private paint(moving: boolean) {
      if (performance.now() - this.drawnAt < 1000 / real.pictureRate([machine.own, machine.own, machine.own], moving, this.waited) - 1) return;
      this.drawnAt = performance.now();
      machine.busy += machine.due;
      machine.due = 0;
    }
    draw(_w: number, _h: number, _n: unknown, _top: number, _now: number, _hold: boolean, moving: boolean) { this.used = performance.now(); this.paint(moving); if (this.waited) machine.rested++; if (this.way && machine.ways.at(-1) !== this.id) machine.ways.push(this.id); }
    shows() { return true; }
    enter() {} sounds() {} point() {} cheer() {} drawBelow() {} async prepareBelow() {} belowFrom() { return 1; } ahead() { return false; }
  }
  return { ...real, Room: SlowRoom };
});

const SCREEN_MS = 1000 / 60;
const SCREENS = { 'an upright phone': [390, 844, 3, 4], 'a phone on its side': [844, 390, 3, 5], 'a tablet': [820, 1180, 2, 4], 'a tablet on its side': [1180, 820, 2, 5] } as const;

beforeAll(() => {
  const ctx = new Proxy({} as Record<string | symbol, unknown>, {
    get: (o, k) => {
      if (k in o) return o[k];
      if (k === 'getImageData' || k === 'createImageData') return (a: number, b: number, w = a, h = b) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h });
      if (k === 'measureText') return (s: string) => ({ width: s.length * 5 });
      if (typeof k === 'string' && /Gradient/.test(k)) return () => ({ addColorStop() {} });
      return () => undefined;
    },
    set: (o, k, v) => ((o[k] = v), true),
  });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
});
let heard: string[] = [];
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance', 'Date'] });
  looks.set({ motion: 'full' });
  Object.assign(machine, { broken: false, most: 0, built: [], ways: [], turns: undefined, took: [], rested: 0, own: 0, due: 0, busy: 0, frames: [] });
  const clock = performance.now.bind(performance);
  vi.spyOn(performance, 'now').mockImplementation(() => clock() + machine.busy);
  vi.stubGlobal('requestAnimationFrame', (f: (t: number) => void) => machine.frames.push(f));
  machine.up.clear();
  heard = [];
  vi.spyOn(sound.ways, 'play').mockImplementation((id) => (heard.push(id), true));
  for (const k of ['dive', 'land', 'morph', 'tier'] as const) vi.spyOn(sound.answer, k).mockImplementation(() => undefined);
  vi.spyOn(sound.game, 'crossing').mockImplementation(() => undefined);
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.mocked(performance.now).mockRestore();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

/** One frame, then what else the page has to do, a task at a time, until the screen is drawn again: with a dear picture that is a refresh or two later. */
async function frame(scene: Scene) {
  const t = performance.now();
  machine.due = machine.own;
  for (const f of machine.frames.splice(0)) f(t);
  scene.tick(t);
  const next = (Math.floor(performance.now() / SCREEN_MS) + 1) * SCREEN_MS;
  let was = -1;
  do {
    const idle = machine.busy === was;
    was = machine.busy;
    await vi.advanceTimersByTimeAsync(idle ? 4 : 1);
  } while (performance.now() < next);
}

/**
 * An answer of `tier` at `from`, `idle` ms after the player got there, on a machine that takes `ms` for a room. They get there as soon as
 * the game runs (they skip the loading screen), or with `loaded` when the loading screen lets them in: their room stands.
 */
async function dive(o: { screen?: keyof typeof SCREENS; mode: StackMode; from: number; tier: TierId; ms: number; idle: number; own?: number; loaded?: boolean }) {
  const [w, h, dpr] = SCREENS[o.screen ?? 'an upright phone'];
  Object.assign(window, { innerWidth: w, innerHeight: h, devicePixelRatio: dpr });
  machine.ms = o.ms;
  machine.own = o.own ?? 0;
  machine.ways = [];
  machine.took = [];
  const scene = new Scene(document.createElement('canvas'));
  scene.setStackMode(o.mode);
  let behind = o.loaded === true;
  const world = new Dive({ mode: o.mode, day: 1, goal: () => scene.goal, source: { ...PACKED, fetch: async () => {} }, quiet: async () => {}, stillOnly: false, touch: true, loading: () => behind, onGiveUp: () => {} });
  scene.backdrop = world;
  machine.falling = () => world.at % 1 > 0.5;
  machine.waits = () => behind || (world as unknown as { waiting: boolean }).waiting;
  scene.setTarget(o.from, true);
  while (behind) {
    await frame(scene);
    behind = world.rooms.size === 0;
  }
  for (const end = performance.now() + o.idle; performance.now() < end; ) await frame(scene);
  const frames = rulesFor(o.mode).framesFor(o.tier, o.from);
  const to = o.from + frames;
  machine.built.length = 0;
  let landed = 0;
  const start = performance.now();
  scene.diveTo(to, o.tier, frames, true, () => (landed = performance.now()));
  while (!landed && performance.now() - start < 120_000) await frame(scene);
  const passed = layersFor(o.mode).slice(layerIndexAt(o.from, o.mode) + 1, layerIndexAt(to, o.mode) + 1).map((l) => l.id);
  const result = { scene, world, passed, landed: landed > 0 && scene.displayDepth === to, took: landed - start - diveLeadMs(o.tier), made: passed.reduce((n, id) => n + crossingInto(id)!.seconds * 1000, 0) };
  world.dispose();
  return result;
}

describe('behind the loading screen', () => {
  it('rooms are built in long turns, and in short ones as soon as the player is let in, a room half built included', async () => {
    const [w, h, dpr] = SCREENS['an upright phone'];
    Object.assign(window, { innerWidth: w, innerHeight: h, devicePixelRatio: dpr });
    Object.defineProperty(document, 'fonts', { configurable: true, value: { load: async () => [] } });
    vi.spyOn(Image.prototype, 'decode' as never).mockReturnValue(new Promise(() => undefined) as never);
    vi.spyOn(sound.ways, 'want').mockImplementation(() => undefined);
    Object.assign(machine, { ms: 4000, turns: null, own: 40 });
    machine.waits = () => loading.underWay;
    const scene = new Scene(document.createElement('canvas'));
    scene.setStackMode('daily');
    const run = async (ms: number) => {
      for (const end = performance.now() + ms; performance.now() < end; ) await frame(scene);
    };
    const world = mountWorld(scene, 'daily', 1, { source: { ...PACKED, fetch: async () => {} } });
    try {
      loading.start('application', 1, 'title');
      scene.setTarget(0, true);
      await run(3000);
      expect(machine.took.length).toBeGreaterThan(4);
      expect(new Set(machine.took.map((t) => t.waits))).toEqual(new Set([true]));
      expect(Math.max(...machine.took.map((t) => t.turn))).toBe(WAITED_FOR_MS);
      const half = machine.built.at(-1)!.id;
      expect(half).toBe('application');
      expect((world as unknown as { busy: boolean }).busy).toBe(true); // in the middle of the first room
      loading.ready({ stands: () => false, leave: () => {} }, true); // the player is let in
      expect(loading.underWay).toBe(false);
      machine.took.length = 0;
      await run(1000);
      expect(machine.built.at(-1)!.id).toBe(half); // still at the same room
      expect(machine.took.length).toBeGreaterThan(10);
      expect(Math.max(...machine.took.map((t) => t.turn))).toBe(4);
    } finally {
      loading.drop();
      world.dispose();
    }
  });
});

describe('a long dive on a phone', () => {
  it.each(Object.keys(SCREENS) as (keyof typeof SCREENS)[])('plays the way into every room it passes, on %s, a quick answer on the first prompt included', async (screen) => {
    machine.turns = null; // built as the game builds them
    for (const [mode, from, tier] of [['daily', 0, 'bitflip'], ['daily', 2, 'bitflip'], ['daily', 5, 'race'], ['endless', 0, 'bitflip'], ['endless', 2149, 'heisenbug']] as const) {
      machine.ways = [];
      heard = [];
      const r = await dive({ screen, mode, from, tier, ms: 4000, idle: 1000 });
      expect(r.landed).toBe(true);
      expect(machine.ways, `${mode} ${from}`).toEqual(r.passed);
      expect(heard).toEqual(r.passed.map((id) => crossingInto(id)!.id));
      expect(r.took).toBeGreaterThan(r.made); // nothing hurried
    }
    expect(machine.most).toBeLessThanOrEqual(SCREENS[screen][3]);
  }, 60_000);

  it('does not wait at all where its rooms had the time to be built', async () => {
    const r = await dive({ mode: 'daily', from: 0, tier: 'bitflip', ms: 4000, idle: 20_000 });
    expect(machine.ways).toEqual(r.passed);
    expect(r.took).toBeLessThan(r.made + 700 + 700 * (r.passed.length + 1)); // 0.7 s to go down each room
  });

  it('builds while it rests, never while it falls', async () => {
    await dive({ mode: 'endless', from: 0, tier: 'bitflip', ms: 3000, idle: 1000 });
    expect(machine.built.length).toBeGreaterThan(20);
    expect(machine.built.filter((b) => b.falling)).toEqual([]);
  });

  it.each([0, 1000, 3000, 6000, 9000, 15_000])('loses no way down to the short turns of the question, answered %i ms after the game opened', async (idle) => {
    const o = { mode: 'daily', from: 0, tier: 'bitflip', ms: 4000, idle, own: 40, loaded: true } as const;
    const whole = await dive(o); // as rooms were built until 0.41.0
    expect(machine.ways).toEqual(whole.passed);
    machine.turns = null;
    const r = await dive(o);
    expect(machine.ways).toEqual(r.passed);
    const [before, waiting] = [false, true].map((w) => machine.took.filter((t) => t.waits === w).map((t) => t.turn));
    if (idle) expect(Math.max(...before!)).toBeLessThanOrEqual(4);
    expect(Math.max(...waiting!)).toBe(WAITED_FOR_MS);
    expect(machine.rested).toBeGreaterThan(0); // and the room it rests in leaves it more of the machine (pictureRate)
    expect(r.took).toBeGreaterThan(r.made); // no fall is shorter for it
    expect(r.took).toBeLessThan(whole.took + 1000 + idle / 2); // the question's short turns get half as much done, or more
  }, 30_000);

  // [a room, answered after, a picture, the loading screen was seen out]: each lost every way down at 8 s (until 0.41.0)
  it.each([
    [5500, 5000, 40, false], [6500, 9000, 40, false], [5500, 1000, 40, false], [6500, 1000, 40, false], [6500, 3000, 40, false],
    [5500, 1000, 40, true], [6500, 1000, 40, true], [6500, 3000, 40, true],
    [4500, 3000, 80, false], [5500, 5000, 80, false], [6500, 9000, 80, false], [4000, 1000, 80, false], [5500, 1000, 80, false], [5500, 9000, 80, false], [6500, 3000, 80, false],
    [6500, 9000, 80, true], [5500, 1000, 80, true], [6500, 1000, 80, true], [6500, 3000, 80, true],
  ])('waits long enough for slower rooms: %i ms each, answered after %i ms, pictures of %i ms, loading screen seen out: %s', async (ms, idle, own, loaded) => {
    machine.turns = null;
    const r = await dive({ mode: 'daily', from: 0, tier: 'bitflip', ms, idle, own, loaded });
    expect(r.landed).toBe(true);
    expect(machine.ways).toEqual(r.passed);
  }, 30_000);

  it('waits for a room only so long, 14 s, then falls on: the round always goes on', async () => {
    const r = await dive({ mode: 'daily', from: 2, tier: 'bitflip', ms: 60_000, idle: 1000 });
    expect(r.landed).toBe(true);
    expect(machine.ways).toEqual([]);
    expect(ROOM_WAIT_MS).toBe(14_000); // the owner's, 2026-12-26
    expect(r.took).toBeGreaterThan(ROOM_WAIT_MS);
    expect(r.took).toBeLessThan(ROOM_WAIT_MS + 4000);
  });

  it('does not wait on a machine whose rooms fail', async () => {
    machine.broken = true;
    const r = await dive({ mode: 'daily', from: 2, tier: 'bitflip', ms: 500, idle: 5000 });
    expect([r.landed, r.world.stills]).toEqual([true, true]);
    expect(r.took).toBeLessThan(4000);
  });

  it('never keeps a player for the next layer alone', async () => {
    const r = await dive({ mode: 'daily', from: 2, tier: 'npe', ms: 60_000, idle: 500 });
    expect(r.passed).toHaveLength(1);
    expect(r.took).toBeLessThan(3000);
  });
});

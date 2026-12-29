// @vitest-environment happy-dom
import { existsSync, readFileSync } from 'node:fs';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { StackMode } from '#src/core/layers';
import { layerIndexAt, layersFor, rulesFor } from '#src/core/modes';
import type { TierId } from '#src/core/tiers';
import { stageMix, TUNE, type StageAt } from '#src/audio/stage-music';
import type { Passage } from '#src/render/backdrop';
import { CROSSINGS, crossingInto } from './crossings';
import { buildingShare, Dive, pictureFor, poseOf } from './dive';
import { moduleOf, PACKED } from './files';
import { poseKey, Room, STAGE_KEY, STILL, type Nudge } from './room';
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
  it('builds the room turn after turn, each when nobody would feel it, and the last piece finds it whole', async () => {
    const log: string[] = [];
    let left = 3;
    const win = {
      SP_REST: async () => void log.push('rest'),
      SP_BUILD_ALL: () => void log.push(`room ${win.SP_STEPS}`),
      SP_STEPS: false,
      SP_MORE: true,
      SP_LAYERS: { x: { more: () => (log.push('more'), (win.SP_MORE = --left > 0)) } },
    };
    const body = moduleOf(['', 'const nextTask = async () => log.push("turn");', "log.push('d');"]).join('');
    const Async = (async () => {}).constructor as new (...a: string[]) => (...a: unknown[]) => Promise<void>;
    await new Async('window', 'log', body)(win, log);
    const turn = ['turn', 'rest', 'more'];
    expect(log).toEqual(['rest', 'room true', ...turn, ...turn, ...turn, 'rest', 'd']);
  });
  it('says what went wrong in a later turn of building', async () => {
    const win = {
      SP_REST: async () => {}, SP_BUILD_ALL: () => {}, SP_MORE: true, SP_ERRORS: [] as string[], SP_BROKEN: undefined as unknown,
      SP_LAYERS: { x: { more: () => { throw new Error('a bad wall'); } } },
    };
    const heard = vi.spyOn(console, 'error').mockImplementation(() => {});
    const ran = vi.fn();
    const body = moduleOf(['', 'const nextTask = async () => {};', 'last();']).join('');
    const Async = (async () => {}).constructor as new (...a: string[]) => (...a: unknown[]) => Promise<void>;
    await expect(new Async('window', 'last', body)(win, ran)).rejects.toThrow('a bad wall');
    expect(win.SP_ERRORS).toEqual(['x: a bad wall']);
    expect(win.SP_BROKEN).toBe('x: a bad wall');
    expect(ran).not.toHaveBeenCalled();
    heard.mockRestore();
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

  describe('between a room\'s still picture, always seen level, and its living one', () => {
    /** A living room, made up: its picture is there as soon as it is asked for, unless `slow`. */
    const living = (w: number, h: number) => {
      const r = {
        ready: true, warm: false, failed: undefined, pic: { width: w, height: h }, picTop: 0, below: undefined, gone: 0, seen: [], want: {}, slow: false,
        pose: poseKey(STILL), poses: [] as Nudge[],
        draw(W: number, H: number, n: Nudge) { r.poses.push(n); if (!r.slow) Object.assign(r, { pic: { width: W, height: H }, pose: poseKey(n) }); },
        shows: (_: number, n: Nudge = STILL) => r.pose === poseKey(n),
        belowFrom: () => undefined, drawBelow() {}, enter() {}, sounds() {}, point() {}, close() {}, prepareBelow: async () => {}, ahead: () => false,
      };
      return r;
    };
    const stand = (d: Dive, i: number, r: ReturnType<typeof living>) => void ((d as unknown as { place(i: number): { live: unknown } }).place(i).live = r);
    const SIZE = { W: 320, H: 200 };
    const foot = DAILY[1]!.from - 1; // the last frame of the first room: the camera is all the way down

    it('goes down from the still\'s view when the room stands late, instead of jumping', () => {
      const d = dive(() => foot);
      go(d, foot, SIZE); // only its still so far
      const r = living(pictureFor(320, 200, 0).w, pictureFor(320, 200, 0).h);
      stand(d, 0, r);
      for (let k = 0; k < 40; k++) go(d, foot, SIZE);
      const sinks = r.poses.map((n) => n.sink ?? 0);
      const steps = sinks.map((s, k) => s - (sinks[k - 1] ?? 0));
      expect(Math.min(...steps)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...steps)).toBeLessThan(0.15);
      expect(r.poses.at(-1)).toEqual(poseOf('application', 1));
      expect(d.arrived).toBe(true);
    });

    it('is where it belongs at once in a room that stood when the camera came, and under reduced motion', () => {
      const { w, h } = pictureFor(320, 200, 0);
      const d = dive(() => foot);
      const r = living(w, h);
      stand(d, 0, r);
      go(d, foot, SIZE);
      expect(r.poses[0]).toEqual(poseOf('application', 1));
      const calm = dive(() => foot);
      go(calm, foot, { ...SIZE, reduced: true });
      const c = living(w, h);
      stand(calm, 0, c);
      go(calm, foot, { ...SIZE, reduced: true });
      expect(c.poses[0]).toEqual(poseOf('application', 1));
    });

    it('keeps the living picture, stretched, until there is one of the page\'s new size', () => {
      const d = dive(() => foot);
      const { w, h } = pictureFor(320, 200, 0);
      const r = living(w, h);
      stand(d, 0, r);
      go(d, foot, SIZE);
      r.slow = true; // in a worker: the next one takes a few frames
      const drawn: unknown[][] = [];
      const seen = new Proxy({}, { get: (_, k) => (k === 'drawImage' ? (...a: unknown[]) => void drawn.push(a) : () => undefined), set: () => true }) as CanvasRenderingContext2D;
      const pic = pictureFor(400, 250, 0);
      d.draw(seen, { W: 400, H: 250, depth: foot, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily' });
      const mine = drawn.filter((a) => a[0] === r.pic);
      expect(mine).toHaveLength(1);
      expect(mine[0]!.slice(3)).toEqual([pic.w, pic.h]);
    });

    it('has the room it leaves drawn again when the page changes size on a way down', () => {
      const goal = DAILY[1]!.from;
      const d = dive(() => goal);
      const { w, h } = pictureFor(320, 200, 0);
      const [a, b] = [living(w, h), living(w, h)];
      a.warm = b.warm = true;
      stand(d, 0, a);
      stand(d, 1, b);
      d.at = 0.7;
      go(d, goal, SIZE);
      expect(a.pose).toBe(poseKey(poseOf('application', 1)));
      go(d, goal, { W: 400, H: 250 });
      expect(a.pic).toEqual({ width: pictureFor(400, 250, 0).w, height: pictureFor(400, 250, 0).h });
    });
  });

  it('waits at the top of a room while the loading screen draws it, then goes down to where the run stands', () => {
    const depth = 540;
    const d = dive(() => depth, 'endless');
    const sketch = { finished: false, broken: false, fit: () => false, paint: () => undefined };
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
        expect(way.crossings.map((c) => c.into), name).toEqual(layersFor(mode).slice(layerIndexAt(from, mode) + 1, layerIndexAt(to, mode) + 1).map((l) => l.id));
        // (only stills here: they have no way down to take time for)
        expect(way.ms, name).toBeLessThan(Math.max(least, 700 + 850 * way.crossings.length) + 1);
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

  it('has rooms in workers built beside the game, in a hurry when the player waits, and not under a fall that needs none of them', () => {
    let goal = 0;
    let loading = true;
    const paces = new Map<string, string>();
    const rooms = new Map<string, { warm: boolean }>();
    const apart = (id: string) => {
      const r = { id, apart: true, failed: undefined, lost: false, ready: false, warm: false, used: 0, seen: [], want: {}, open: () => new Promise<void>(() => {}), close() {}, sounds() {}, point() {}, draw() {}, enter() {}, belowFrom: () => undefined, drawBelow() {}, pace: (p: string) => void paces.set(id, p) };
      rooms.set(id, r);
      return r as never;
    };
    const d = new Dive({ mode: 'daily', day: 1, goal: () => goal, source: { ...PACKED, fetch: async () => {} }, quiet: async () => {}, stillOnly: false, apart, loading: () => loading, onGiveUp: () => {} });
    const first = DAILY[0]!.id;
    const clock = vi.spyOn(performance, 'now').mockReturnValue(performance.now() + 5000);
    const at = (depth: number, o: { busy?: boolean; waiting?: boolean } = {}) => (d.draw(ctx(), { W: 24, H: 15, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', ...o }), paces.get(first));
    try {
      at(0);
      expect(at(0)).toBe('hurry'); // behind the loading screen
      loading = false;
      expect(at(0)).toBe('steady');
      expect(at(0, { busy: true })).toBe('steady'); // a reaction, but the room it plays in is not finished
      rooms.get(first)!.warm = true;
      expect(at(0, { busy: true })).toBe('hold');
      goal = DAILY[1]!.from; // the dive goes on to a room that does not stand yet
      expect(at(0, { busy: true })).toBe('steady');
      expect(at(0, { busy: true, waiting: true })).toBe('hurry'); // it stands and waits for that room
      goal = 0;
      d.park();
      d.held = true; // the intro's film
      expect(at(0)).toBe('hold');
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

  describe('with its rooms in workers', () => {
    /** A dive at rest that has long landed, whose rooms in workers are made up; and whose frames never get past their files. */
    const settledDive = () => {
      const made: { id: string; failed: Error | undefined; lost: boolean; closed: boolean }[] = [];
      const framed: string[] = [];
      const gaveUp: string[] = [];
      const source = { ...PACKED, fetch: (id: string) => (framed.push(id), new Promise<void>(() => {})) };
      const apart = (id: string) => {
        const r = { id, apart: true, failed: undefined as Error | undefined, lost: false, closed: false, ready: false, warm: false, used: 0, open: () => new Promise<void>((_, no) => (r.no = no)), no: (_: Error) => {}, close: () => void (r.closed = true), sounds() {}, point() {}, draw() {} };
        made.push(r);
        return r as never;
      };
      const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source, quiet: async () => {}, stillOnly: false, apart, onGiveUp: (why) => gaveUp.push(why) });
      go(d, 0, { W: 24, H: 15 });
      const later = async () => {
        await new Promise((r) => setTimeout(r));
        d.unseen();
      };
      return { d, made, framed, gaveUp, later };
    };
    let spies: { mockRestore(): void }[];
    beforeEach(() => {
      const from = performance.now();
      let n = 0;
      spies = [vi.spyOn(performance, 'now').mockImplementation(() => from + 5000 * ++n), vi.spyOn(console, 'error').mockImplementation(() => {}), vi.spyOn(console, 'warn').mockImplementation(() => {})];
    });
    afterEach(() => {
      for (const s of spies) s.mockRestore();
    });
    const broke = (r: object, why: string, lost: boolean) => {
      const e = new Error(why);
      Object.assign(r, { failed: e, lost });
      (r as { no(e: Error): void }).no(e);
    };

    it('builds them there', async () => {
      const { d, made, framed, later } = settledDive();
      await later();
      expect(made.map((r) => r.id)).toEqual([DAILY[0]!.id]);
      expect(framed).toEqual([]);
      expect(d.health).toContain('in workers');
    });

    it('goes over to frames for good when one breaks there, and does not hold it against the machine', async () => {
      const { d, made, framed, gaveUp, later } = settledDive();
      await later();
      broke(made[0]!, 'its worker broke', false);
      await later();
      await later();
      expect(made).toHaveLength(1);
      expect(made[0]!.closed).toBe(true);
      expect(framed).toEqual([DAILY[0]!.id]);
      expect(gaveUp).toEqual([]);
      expect(d.health).toContain('a worker broke');
      expect((d as unknown as { failures: number }).failures).toBe(0);
    });

    it('stays with workers when only the graphics were taken away', async () => {
      const { made, framed, later } = settledDive();
      await later();
      broke(made[0]!, 'its graphics were taken away', true);
      await later();
      await later();
      expect(made.length).toBeGreaterThan(1);
      expect(framed).toEqual([]);
    });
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

describe('building beside the game', () => {
  it('has 8 ms of a full frame, or half of what the picture took', () => {
    expect([0, 10, 16, 20, 40, 100].map(buildingShare)).toEqual([8, 8, 8, 10, 20, 50]);
  });
  it('takes its share of a frame that is full already, and all of one that has room', async () => {
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {} });
    const { quiet } = d as unknown as { quiet(): Promise<void> };
    let frames = 0;
    let clock = 1000;
    let own = 40; // what the game's own picture takes: a slow phone's fills the frame
    let left = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => clock);
    const ctx = new Proxy({}, { get: (_, k) => (k === 'fillRect' ? () => ((clock += left), (left = 0)) : () => undefined), set: () => true }) as CanvasRenderingContext2D;
    const frame = () => {
      frames++;
      left = own;
      d.draw(ctx, { W: 24, H: 15, depth: 0, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily' });
    };
    vi.stubGlobal('requestAnimationFrame', (f: () => void) => (frame(), queueMicrotask(f), 1));
    /** How many steps of 5 ms fit before a frame is waited for. */
    const steps = async () => {
      for (let n = 0, was = frames; ; n++) {
        await quiet.call(d);
        if (frames > was) return n;
        clock += 5;
      }
    };
    try {
      clock += 60_000; // long after any landing
      frame();
      expect(await steps()).toBe(4); // 20 ms: half of what the picture took
      own = 2;
      frame();
      expect(await steps()).toBe(3);
      // where the world is not drawn (the intro's black), every frame is building's alone
      vi.stubGlobal('requestAnimationFrame', (f: () => void) => (frames++, queueMicrotask(f), 1));
      clock += 100;
      await steps();
      expect(await steps()).toBe(4);
    } finally {
      vi.unstubAllGlobals();
      vi.mocked(performance.now).mockRestore();
    }
  });

  it('waits for no frame while the player waits for a room: a dive that stands still, or the loading screen', async () => {
    let loading = false;
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source: PACKED, quiet: async () => {}, stillOnly: true, loading: () => loading, onGiveUp: () => {} });
    const inside = d as unknown as { quiet(): Promise<void>; goes: string };
    let clock = 60_000;
    let frames = 0;
    const now = vi.spyOn(performance, 'now').mockImplementation(() => clock);
    vi.stubGlobal('requestAnimationFrame', (f: () => void) => (frames++, queueMicrotask(f), 1));
    /** Frames waited for in 100 steps of 20 ms. */
    const waited = async () => {
      frames = 0;
      for (let n = 0; n < 100; n++) {
        await inside.quiet();
        clock += 20;
      }
      return frames;
    };
    try {
      expect(await waited()).toBeGreaterThan(90);
      inside.goes = 'waiting';
      expect(await waited()).toBe(0);
      inside.goes = 'still';
      loading = true;
      expect(await waited()).toBe(0);
    } finally {
      vi.unstubAllGlobals();
      now.mockRestore();
    }
  });

  /** A room with a made-up picture: begun, ready after `later` looks, finished. */
  function room(log: string[], later = 2) {
    const r = new Room('application', 1, 'phone', { source: PACKED, quiet: async () => void log.push('rest') }) as unknown as {
      win: unknown; stands: string; pic: HTMLCanvasElement; picTop: number;
      posed(h: number, n: unknown, top: number, f: () => unknown): unknown;
      opts(): object;
      unhurried(size: { w: number; h: number }, n: typeof STILL, top: number, way: undefined, into: HTMLCanvasElement): Promise<void>;
      draw(w: number, h: number, n: typeof STILL, top: number, now: number, hold: boolean, moving: boolean): void;
    };
    let n = 0;
    r.opts = () => ({});
    r.posed = (_h, _n, _top, f) => f();
    const layer = {
      paintPhone: () => ({ canvas: document.createElement('canvas'), fx: null }),
      begin: () => {
        const me = ++n;
        let looks = 0;
        log.push(`begin ${me}`);
        let left = 2;
        return { ready: () => ++looks > later, part: () => (log.push(`part ${me}`), --left === 0), finish: () => (log.push(`finish ${me}`), { canvas: document.createElement('canvas'), fx: null }) };
      },
    };
    r.win = { performance, SP_HOLE: undefined, P3: { boxes: {} }, P3R: {}, SP_PLAYER: { S: { out: [] } }, SP_LAYERS: { application: layer } };
    return r;
  }
  it('draws a new room and finishes its picture in steps', async () => {
    const log: string[] = [];
    await room(log).unhurried({ w: 8, h: 8 }, STILL, 0, undefined, document.createElement('canvas'));
    expect(log).toEqual(['rest', 'begin 1', 'rest', 'part 1', 'rest', 'part 1', 'finish 1']);
  });
  it('waits for the picture on the screen, and finishes them in the order they were begun', async () => {
    const log: string[] = [];
    const r = room(log);
    r.stands = 'ready';
    r.draw(8, 8, STILL, 0, 0, false, false); // the first at once, the next begun
    r.draw(8, 8, STILL, 0, 5000, false, false);
    await r.unhurried({ w: 8, h: 8 }, STILL, 3, undefined, document.createElement('canvas'));
    expect(log).toEqual(['begin 1', 'rest', 'finish 1', 'begin 2', 'rest', 'part 2', 'rest', 'part 2', 'finish 2']);
    expect(r.picTop).toBe(0); // the one nobody sees is not the room's
  });
});

describe('a room that is being built', () => {
  /** A room whose page never says it is ready, or does after `turns` turns of `SP_REST`. */
  const stuck = (o: { quiet(): Promise<void>; onWindow(w: { SP_REST: () => Promise<void>; SP_BROKEN?: string; SP_TURN?: () => number | undefined }): void; build?(): Promise<void>; turn?(): number | undefined }) => {
    const source = { ...PACKED, page: () => 'about:blank', fetch: async () => {}, build: o.build ?? (async () => {}), ways: async () => {} };
    const room = new Room('application', 1, 'phone', { source, quiet: o.quiet, ...(o.turn ? { turn: o.turn } : {}), onWindow: (w) => queueMicrotask(() => o.onWindow(w as never)) });
    const el = (room as unknown as { el: HTMLElement }).el;
    Object.defineProperty(el, 'contentWindow', { value: { HTMLCanvasElement: class { getContext() {} }, performance } });
    const append = vi.spyOn(document.body, 'append').mockImplementation(() => el.dispatchEvent(new Event('load')));
    return { room, append };
  };
  const end = async (p: Promise<unknown>) => { let end = 'open'; p.then(() => (end = 'done'), (e: Error) => (end = e.message)); return () => end; };

  it('is told how long a step may take each time, and its page asks', async () => {
    let turn: number | undefined;
    let page: { SP_TURN?: () => number | undefined } = {};
    const { room, append } = stuck({ quiet: async () => {}, onWindow: (w) => (page = w), turn: () => turn });
    void room.open(() => ({ w: 8, h: 8 }));
    await new Promise((r) => setTimeout(r, 20));
    expect(page.SP_TURN!()).toBeUndefined(); // the page's own few ms
    turn = 300;
    expect(page.SP_TURN!()).toBe(300);
    room.close();
    append.mockRestore();
    const packed = rooms.rooms.application.parts.find((f) => f.startsWith('page.'))!;
    expect(readFileSync(`public/world/${packed}`, 'utf8')).toContain('window.SP_TURN?.()');
  });
  it('has a minute of its own: waiting while someone types does not count', async () => {
    vi.useFakeTimers();
    try {
      const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
      let turns = 0;
      const { room, append } = stuck({
        quiet: () => wait(6000), // somebody types on and on
        onWindow: (w) => void (async () => { for (; turns < 100; turns++) { await w.SP_REST(); await wait(20); } })(),
      });
      const how = await end(room.open(() => ({ w: 8, h: 8 })));
      await vi.advanceTimersByTimeAsync(300_000);
      expect(how()).toBe('open');
      expect(turns).toBeGreaterThan(40);
      await vi.advanceTimersByTimeAsync(600_000); // the turns are over and it still is not there
      expect(how()).toContain('loading took over a minute');
      append.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });
  it('fails after a minute if nothing moves, and at once if it says why', async () => {
    vi.useFakeTimers();
    try {
      const a = stuck({ quiet: async () => {}, onWindow: () => {} });
      const how = await end(a.room.open(() => ({ w: 8, h: 8 })));
      await vi.advanceTimersByTimeAsync(55_000);
      expect(how()).toBe('open');
      await vi.advanceTimersByTimeAsync(10_000);
      expect(how()).toContain('loading took over a minute');
      a.append.mockRestore();
      const b = stuck({ quiet: async () => {}, onWindow: (w) => (w.SP_BROKEN = 'application: a bad wall') });
      const why = await end(b.room.open(() => ({ w: 8, h: 8 })));
      await vi.advanceTimersByTimeAsync(200);
      expect(why()).toContain('a bad wall');
      b.append.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });
  it('is over when the room is closed, whatever it waits for', async () => {
    const settle = () => new Promise((r) => setTimeout(r, 20));
    // its frame has not loaded; its script has not run
    for (const at of ['frame', 'script']) {
      const { room, append } = stuck({ quiet: async () => {}, onWindow: () => {}, build: () => new Promise(() => {}) });
      if (at === 'frame') append.mockImplementation(() => {});
      const how = await end(room.open(() => ({ w: 8, h: 8 })));
      await settle();
      expect(how()).toBe('open');
      room.close();
      await settle();
      expect(how()).toBe('done');
      append.mockRestore();
    }
  });
});

describe('a dive through several rooms', () => {
  /** What the way down into each room was asked to draw, in order. */
  type Shown = { into: string; t: number; at: number }[];
  /** A dive's camera with a room standing in every layer (or all but some): no graphics, only what it is asked for. */
  function standing(goal: () => number, mode: StackMode, missing: readonly string[] = []) {
    const d = new Dive({ mode, day: 1, goal, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {} });
    const shown: Shown = [];
    const clock = { ms: 0 };
    const places = (d as unknown as { place(i: number): { live: unknown } });
    layersFor(mode).forEach((l, i) => {
      if (missing.includes(l.id)) return;
      const room = {
        id: l.id, ready: true, failed: undefined, warm: true, pic: document.createElement('canvas'), picTop: 0, gone: 0, want: {}, seen: [], way: undefined as { name: string; t: number } | undefined,
        draw() {
          if (this.way) shown.push({ into: this.way.name.split('/')[0]!, t: this.way.t, at: clock.ms });
        },
        shows: () => true, enter() {}, sounds() {}, belowFrom: () => undefined, drawBelow() {}, close() {},
      };
      places.place(i).live = room;
    });
    return { d, shown, clock };
  }
  const canvas = () => document.createElement('canvas').getContext('2d')!;
  const least = (frames: number) => (frames ? 650 + 330 * Math.sqrt(frames) : 0);
  /** Every dive of every tier: all depths of the daily, every seventh of Endless. */
  function* dives(mode: StackMode) {
    for (let from = 0; from < FLOOR[mode as 'daily']; from += mode === 'daily' ? 1 : 7) {
      for (const tier of TIERS) {
        const frames = rulesFor(mode).framesFor(tier, from);
        yield { from, frames, to: Math.min(FLOOR[mode as 'daily'], from + frames), name: `${mode} ${from} ${tier}` };
      }
    }
  }
  /** A dive planned with every room standing. */
  const plan = (mode: StackMode, from: number, to: number, frames: number, missing: readonly string[] = []) => {
    const { d } = standing(() => to, mode, missing);
    d.at = (d as unknown as { spot(depth: number): number }).spot(from);
    return d.plan(to, least(frames));
  };

  it.each(STACKS)('in %s, takes the way made for every room it passes, each for exactly as long as it was made, whatever the dive', (mode) => {
    let most = 0;
    for (const { from, to, frames, name } of dives(mode)) {
      const { crossings } = plan(mode, from, to, frames);
      const passed = layersFor(mode).slice(layerIndexAt(from, mode) + 1, layerIndexAt(to, mode) + 1);
      expect(crossings.map((c) => c.id), name).toEqual(passed.map((l) => crossingInto(l.id)!.id));
      most = Math.max(most, crossings.length);
      crossings.forEach((c, k) => {
        // the dive gathers speed at its start and comes to rest at its end, a tenth of a second or so each; between those nothing gives
        const eased = (k === 0 ? 1 : 0) + (k === crossings.length - 1 ? 1 : 0);
        const over = c.ends - c.begins - crossingInto(c.into)!.seconds * 1000;
        expect(over, `${name}: ${c.into}`).toBeGreaterThan(-2);
        expect(over, `${name}: ${c.into}`).toBeLessThan(2 + 155 * eased);
      });
    }
    expect(most).toBe({ daily: 4, endless: 6 }[mode]);
  });

  it.each(STACKS)('in %s, never passes through a room faster because the dive goes on', (mode) => {
    const stack = layersFor(mode);
    for (const { from, to, frames, name } of dives(mode)) {
      const { crossings } = plan(mode, from, to, frames);
      for (let k = 1; k < crossings.length; k++) {
        const between = crossings[k]!.begins - crossings[k - 1]!.ends;
        const i = stack.findIndex((l) => l.id === crossings[k - 1]!.into);
        // the same room, whole, on a dive that comes from the floor of the one above and ends at the top of the next
        const [out] = plan(mode, stack[i]!.from, stack[i + 1]!.from, 1).crossings;
        expect(between, `${name}: ${stack[i]!.id}`).toBeGreaterThan(150);
        expect(between, `${name}: ${stack[i]!.id}`).toBeLessThan(1000);
        expect(out!.begins, `${name}: ${stack[i]!.id}`).toBeLessThan(between + 160); // (setting off from a stand included)
      }
    }
  });

  it.each(STACKS)('in %s, takes its time to go down each room, and sets off and comes to rest softly in it', (mode) => {
    const stack = layersFor(mode);
    for (const { from, to, frames, name } of dives(mode)) {
      const way = plan(mode, from, to, frames) as Passage & { at(p: number): number };
      for (let k = 1; k < way.crossings.length; k++) {
        const i = stack.findIndex((l) => l.id === way.crossings[k - 1]!.into);
        if (stack[i]!.id === 'landauer') continue; // hardly moves
        const [a, b] = [way.crossings[k - 1]!.ends, way.crossings[k]!.begins];
        expect(b - a, `${name}: ${stack[i]!.id}`).toBeGreaterThan(690);
        const down = (share: number) => (way.at((a + (b - a) * share) / way.ms) - i) * 2;
        expect(down(0.1), `${name}: ${stack[i]!.id} sets off`).toBeLessThan(0.05);
        expect(down(0.5), `${name}: ${stack[i]!.id} half way`).toBeCloseTo(0.5, 1);
        expect(down(0.9), `${name}: ${stack[i]!.id} comes to rest`).toBeGreaterThan(0.95);
      }
    }
  });

  it('draws them one after another at their own speed, and arrives in the frame the cursor lands', () => {
    const [from, to] = [2, 15];
    const { d, shown, clock } = standing(() => to, 'daily');
    const f = { W: 24, H: 15, dt: 1 / 60, frozen: false, reduced: false, mode: 'daily' as const, busy: true };
    d.draw(canvas(), { ...f, depth: from });
    const way = d.plan(to, least(13));
    for (clock.ms = 0; clock.ms < way.ms; clock.ms += 1000 / 60) d.draw(canvas(), { ...f, depth: way.depth(clock.ms / way.ms), dive: { way, p: clock.ms / way.ms } });
    d.draw(canvas(), { ...f, depth: to });
    expect(layerIndexAt(Math.floor(d.at), 'daily')).toBe(layerIndexAt(4, 'daily'));
    expect(d.at).toBe(4);
    const order = [...new Set(shown.map((s) => s.into))];
    expect(order).toEqual(['runtime', 'libraries', 'userspace', 'kernel']);
    for (const into of order) {
      const seen = shown.filter((s) => s.into === into);
      const { seconds } = crossingInto(into as 'runtime')!;
      expect(seen[0]!.t, into).toBeLessThan(0.05);
      expect(seen.at(-1)!.t, into).toBeGreaterThan(0.95);
      expect(seen.length, into).toBeGreaterThan(seconds * 60 - 3); // a picture for every frame of it
      const middle = seen.filter((s) => s.t > 0.2 && s.t < 0.8);
      const pace = (middle.at(-1)!.t - middle[0]!.t) / ((middle.at(-1)!.at - middle[0]!.at) / 1000);
      expect(pace * seconds, into).toBeCloseTo(1, 3);
    }
  });

  it('takes the usual fall into a room that does not stand, at its own pace too, and the others keep their ways', () => {
    const all = plan('daily', 2, 15, 13);
    const some = plan('daily', 2, 15, 13, ['libraries']);
    expect(some.crossings.map((c) => c.id)).toEqual(['ledge', undefined, 'floors', 'shaft']);
    const alone = plan('daily', 3, 9, 0, ['libraries']).crossings[0]!; // the longest dive with that change of rooms alone
    const fall = some.crossings[1]!;
    expect(Math.abs(fall.ends - fall.begins - (alone.ends - alone.begins))).toBeLessThan(2);
    for (const k of [0, 2, 3]) expect(some.crossings[k]!.ends - some.crossings[k]!.begins).toBeCloseTo(all.crossings[k]!.ends - all.crossings[k]!.begins, 0);
  });
});

describe("the Audio Driver's music", () => {
  beforeAll(() => {
    // no canvas in happy-dom: a context that takes everything and hands out blank pictures
    const ctx = new Proxy({}, { get: (_, k) => (k === 'getImageData' || k === 'createImageData' ? (a: number, b: number, w = a, h = b) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : () => undefined), set: () => true });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
  });
  /** A camera with every room standing and the stage in Drivers (or nowhere), and what it told the sound. */
  function world(here = true) {
    const heard: (StageAt | null)[] = [];
    const cues: number[] = [];
    const stage = { want() {}, cue: (s: number) => cues.push(s), follow: (at: StageAt | null) => heard.push(at), now: () => undefined };
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {}, stage });
    DAILY.forEach((l, i) => {
      (d as unknown as { place(i: number): { live: unknown } }).place(i).live = {
        id: l.id, ready: true, failed: undefined, warm: true, pic: document.createElement('canvas'), picTop: 0, gone: 0, want: {}, seen: [], way: undefined,
        stage: here && l.id === 'drivers' ? { x: 0.8, y: 0.6 } : undefined,
        draw() {}, shows: () => true, enter() {}, sounds() {}, belowFrom: () => undefined, drawBelow() {}, point() {}, close() {},
      };
    });
    const step = (depth: number, o: object = {}) => {
      d.draw(document.createElement('canvas').getContext('2d')!, { W: 96, H: 60, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', ...o });
      return heard.at(-1)!;
    };
    const fall = (to: number) => {
      const way = d.plan(to, 2000);
      const n = Math.ceil(way.ms / (1000 / 30));
      return Array.from({ length: n + 1 }, (_, i) => {
        const s = step(way.depth(i / n), { dive: { way, p: i / n } });
        return { s, room: d.at };
      });
    };
    return { d, step, fall, cues, last: () => heard.at(-1) };
  }
  const drivers = DAILY.findIndex((l) => l.id === 'drivers');

  it('is let go of when the world is covered: nothing in it is heard', () => {
    const w = world();
    expect(w.step(25)).not.toBeNull();
    w.d.unseen(true); // behind the card catalog it goes on
    expect(w.last()).not.toBeNull();
    w.d.unseen();
    expect(w.last()).toBeNull();
  });

  it('comes up from below as a dive nears its room, and goes away overhead as one leaves', () => {
    const w = world();
    w.step(17);
    const down = w.fall(25);
    const coming = down.filter((q) => q.room < drivers);
    expect(coming.every((q) => q.s.up < 0)).toBe(true);
    for (let i = 1; i < coming.length; i++) expect(coming[i]!.s.near).toBeGreaterThanOrEqual(coming[i - 1]!.s.near);
    expect(down.at(-1)!.s.near).toBe(1);
    expect(w.cues).toHaveLength(1);
    w.step(25);
    const away = w.fall(33).filter((q) => q.room > drivers + 0.5);
    expect(away.length).toBeGreaterThan(5);
    expect(away.filter((q) => !(q.s.up > 0)).map((q) => [q.room, q.s.up])).toEqual([]);
    for (let i = 1; i < away.length; i++) expect(away[i]!.s.near).toBeLessThanOrEqual(away[i - 1]!.s.near);
  });

  it('is not heard from the next rooms by a player who stands there', () => {
    const w = world();
    for (const depth of [15, 21, 31, 41]) {
      let s = w.step(depth);
      for (let i = 0; i < 240; i++) s = w.step(depth);
      expect(s.near, `depth ${depth}`).toBe(0);
    }
    const down = world(); // and what is left of it at the end of a fall dies away
    down.step(25);
    down.fall(33);
    let s = down.step(33);
    for (let i = 0; i < 240; i++) s = down.step(33);
    expect(s.near).toBe(0);
  });

  it('stands back behind the prompt after a while, and is let out again while pointed at', () => {
    const w = world();
    w.step(17);
    w.fall(25);
    let s = w.step(25);
    for (let i = 0; i < 30 * 12; i++) s = w.step(25);
    expect(s.open).toBeLessThan(0.05);
    w.d.point({ layer: 'drivers', key: STAGE_KEY } as never, true);
    for (let i = 0; i < 60; i++) s = w.step(25);
    expect(s.open).toBeGreaterThan(0.9);
    for (let i = 0; i < 180; i++) s = w.step(25, { covered: true });
    expect(s.open).toBeLessThan(0.05); // the reveal lies over it
  });

  it('keeps its drop on the arrival where a dive had to wait for the room', () => {
    const cues: number[] = [];
    const stage = { want() {}, cue: (s: number) => cues.push(s), follow() {}, now: () => undefined };
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 25, source: PACKED, quiet: async () => {}, stillOnly: false, onGiveUp: () => {}, stage });
    const inside = d as unknown as { place(i: number): { live: unknown } };
    const stand = (i: number) => (inside.place(i).live = { ready: true, warm: true, failed: undefined, stage: i === drivers ? { x: 0.8, y: 0.6 } : undefined });
    for (let i = 0; i < drivers; i++) stand(i);
    d.at = drivers - 1.5;
    const first = d.plan(25, 1840, true)!;
    expect([first.to, cues]).toEqual([DAILY[drivers - 1]!.from, []]); // rests in the room above, with nothing promised
    d.at = drivers - 1;
    expect(d.plan(25, 1840, true)).toBeUndefined();
    stand(drivers);
    const on = d.plan(25, 1840, true)!;
    expect(cues).toEqual([on.crossings.at(-1)!.ends / 1000]);
  });

  it('is nothing on a day without it', () => {
    const w = world(false);
    expect(w.step(25)).toBeNull();
    w.fall(33);
    expect(w.cues).toEqual([]);
  });
});

describe("a critter with the day's tune", () => {
  const KEY = 'barrel-organ-me-minix-user';
  const home = DAILY.findIndex((l) => l.id === 'userspace');
  const from = DAILY[home]!.from;
  function world() {
    const heard: { at: StageAt | null; key: string | undefined }[] = [];
    const cues: [number, string | undefined][] = [];
    const now = { playing: true, typing: false };
    const stage = { want() {}, cue: (s: number, key?: string) => cues.push([s, key]), follow: (at: StageAt | null, key?: string) => heard.push({ at, key }), now: () => undefined };
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {}, stage, playing: () => now.playing, typing: () => now.typing });
    DAILY.forEach((l, i) => {
      (d as unknown as { place(i: number): { live: unknown } }).place(i).live = {
        id: l.id, ready: true, failed: undefined, warm: true, pic: document.createElement('canvas'), picTop: 0, gone: 0, want: {}, seen: [], way: undefined,
        stage: i === home ? { x: 0.2, y: 0.7, key: KEY } : undefined,
        draw() {}, shows: () => true, enter() {}, sounds() {}, belowFrom: () => undefined, drawBelow() {}, point() {}, close() {},
      };
    });
    const step = (depth: number, o: object = {}) => {
      d.draw(document.createElement('canvas').getContext('2d')!, { W: 96, H: 60, depth, dt: 1 / 30, frozen: false, reduced: false, mode: 'daily', ...o });
      return heard.at(-1)!;
    };
    const rest = (secs: number, o: object = {}) => {
      let s = step(from, o);
      for (let i = 0; i < 30 * secs; i++) s = step(from, o);
      return s;
    };
    return { d, step, rest, cues, now, heard };
  }

  it('begins a moment before a dive arrives, under its own key', () => {
    const w = world();
    w.step(from - 4);
    const way = w.d.plan(from, 2000);
    expect(w.cues).toHaveLength(1);
    const [secs, key] = w.cues[0]!;
    expect(key).toBe(KEY);
    const ends = way.crossings.at(-1)!.ends / 1000;
    expect(secs).toBeLessThan(ends);
    expect(secs).toBeGreaterThanOrEqual(Math.max(0, ends - 1.5));
  });

  it('stays let out while the player thinks, and is held back while they type or an answer is up', () => {
    const w = world();
    const s = w.rest(40);
    expect(s.key).toBe(KEY);
    expect(s.at!.near).toBe(1);
    expect(s.at!.open).toBeGreaterThan(0.95);
    w.now.typing = true;
    expect(w.rest(1.5).at!.open).toBeLessThan(0.05);
    w.now.typing = false;
    expect(w.rest(3).at!.open).toBeGreaterThan(0.95);
    expect(w.rest(1.5, { covered: true }).at!.open).toBeLessThan(0.05);
    expect(w.rest(0, { covered: true }).at!.near).toBe(1); // it goes on through the answer
  });

  it('is silent before the first prompt and after the last', () => {
    const w = world();
    w.now.playing = false;
    expect(w.rest(1).at!.near).toBe(0);
    w.now.playing = true;
    expect(w.rest(1).at!.near).toBe(1);
  });

  it('goes on unheard while its room is built again, and is gone with the world', () => {
    const w = world();
    w.rest(1);
    const p = (w.d as unknown as { place(i: number): { live: unknown } }).place(home);
    const { live } = p;
    p.live = undefined; // the phone was turned
    const s = w.rest(20);
    expect(s.key).toBe(KEY);
    expect(s.at!.near).toBeGreaterThan(0.001); // StageMusic goes on
    expect(stageMix(s.at!, false, TUNE).gain).toBeLessThan(1e-5);
    p.live = live;
    expect(w.rest(1).at!.near).toBe(1);
    w.d.dispose();
    expect(w.heard.at(-1)!.at).toBeNull();
  });

  it('is not heard by a player who rests in another room', () => {
    const w = world();
    for (const i of [home - 1, home + 1]) {
      let s = w.step(DAILY[i]!.from);
      for (let k = 0; k < 240; k++) s = w.step(DAILY[i]!.from);
      expect(s.at!.near, DAILY[i]!.id).toBe(0);
    }
  });
});

describe('which rooms stand ahead', () => {
  const ahead = (mode: StackMode, depth: number, shape: 'wide' | 'phone', touch: boolean) => {
    const d = new Dive({ mode, day: 1, goal: () => depth, source: PACKED, quiet: async () => {}, stillOnly: true, touch, onGiveUp: () => {} });
    const inside = d as unknown as { framing: string; at: number; spot(n: number): number; wanted(): string[]; keep: number };
    inside.framing = shape;
    inside.at = inside.spot(depth);
    const ids = inside.wanted();
    expect(ids.length).toBeLessThanOrEqual(inside.keep);
    return { ids, keep: inside.keep };
  };
  const passed = (mode: StackMode, from: number) => {
    const to = Math.min(FLOOR[mode as 'daily'], from + rulesFor(mode).framesFor('bitflip', from));
    return layersFor(mode).slice(layerIndexAt(from, mode), layerIndexAt(to, mode) + 1).map((l) => l.id);
  };
  it.each(STACKS)('on a computer, every room any answer in %s could pass, but for the sixth on', (mode) => {
    for (let from = 0; from < FLOOR[mode]; from++) {
      const { ids, keep } = ahead(mode, from, 'wide', false);
      expect(ids, `${from}`).toEqual(expect.arrayContaining(passed(mode, from).slice(0, 6)));
      expect(keep * 2, 'graphics contexts, of the 16 a browser allows').toBeLessThanOrEqual(12);
    }
  });
  it('stays within the memory a phone and a tablet had before', () => {
    for (const mode of STACKS) for (let from = 0; from < FLOOR[mode]; from += 5) {
      expect(ahead(mode, from, 'phone', true).keep).toBe(4); // two graphics contexts each at most, of the 8 Android allows
      expect(ahead(mode, from, 'wide', true).keep).toBe(5);
    }
  });
  it('on an upright phone, all of them for every answer of the daily but one: a Bit Flip from the last frame of the first room', () => {
    const short = Array.from({ length: LAST }, (_, from) => from).filter((from) => passed('daily', from).some((id) => !ahead('daily', from, 'phone', true).ids.includes(id)));
    expect(short).toEqual([2]);
  });
});

describe('a dive that waits for its rooms', () => {
  const world = (standing: readonly string[], goal: number, o: { held?: boolean } = {}) => {
    const d = new Dive({ mode: 'daily', day: 1, goal: () => goal, source: PACKED, quiet: async () => {}, stillOnly: false, onGiveUp: () => {} });
    const inside = d as unknown as { place(i: number): { live: unknown } };
    DAILY.forEach((l, i) => { if (standing.includes(l.id)) inside.place(i).live = { ready: true, warm: true, failed: undefined }; });
    d.held = o.held ?? false;
    return d;
  };
  it('goes as far as the rooms stand, and rests at the top of the last of them', () => {
    const d = world(['application', 'runtime', 'libraries'], 15);
    d.at = 0.5; // depth 2
    const first = d.plan(15, 1840, true)!;
    expect(first.crossings.map((c) => c.id)).toEqual(['ledge', 'stair']);
    expect([first.to, first.depth(1)]).toEqual([6, 6]);
    d.at = 2;
    expect(d.plan(15, 1840, true)).toBeUndefined();
    expect(d.plan(15, 1840)!.crossings.map((c) => c.id)).toEqual([undefined, undefined]); // out of patience: the usual falls
  });
  it('is one dive where all of them stand', () => {
    const d = world(DAILY.map((l) => l.id), 15);
    d.at = 0.5;
    expect(d.plan(15, 1840, true)!.to).toBe(15);
  });
  it('waits for nothing while nothing may be built (the intro), nor where there are only stills', () => {
    const d = world([], 15, { held: true });
    d.at = 0.5;
    expect(d.plan(15, 1840, true)!.to).toBe(15);
    const s = new Dive({ mode: 'daily', day: 1, goal: () => 15, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {} });
    s.at = 0.5;
    expect(s.plan(15, 1840, true)!.to).toBe(15);
  });
});

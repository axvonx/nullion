// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { layersFor } from '../../core/modes';
import { Dive } from './dive';
import { PACKED } from './files';
import { Room } from './room';

/** What a phone does to a page with many rooms: it takes graphics away. */
const DAILY = layersFor('daily');
describe('rooms whose graphics the browser takes away', () => {
  let gaveUp: string[];
  beforeEach(() => {
    gaveUp = [];
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(performance, 'now').mockReturnValue(1e6);
  });
  afterEach(() => vi.restoreAllMocks());
  const phone = () => {
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source: { ...PACKED, fetch: () => new Promise(() => {}) }, quiet: async () => {}, stillOnly: false, touch: true, onGiveUp: (why) => gaveUp.push(why) });
    const inside = d as unknown as { framing: string; wide: number; place(i: number): { live: unknown }; places: Map<string, { live: unknown }>; tend(): void; keep: number; movedAt: number };
    inside.framing = 'phone';
    inside.wide = 195;
    d.at = 0;
    inside.movedAt = performance.now(); // it has just landed: nothing new is built in these tests
    const closed: string[] = [];
    const stand = (...n: number[]) => n.forEach((i) => (inside.place(i).live = { warm: true, ready: true, used: 0, lost: false, failed: undefined, close: () => closed.push(DAILY[i]!.id) }));
    const lose = (...n: number[]) => {
      for (const i of n) Object.assign(inside.place(i).live as object, { lost: true, failed: new Error('gone') });
      inside.tend();
    };
    return { d, inside, stand, lose, closed };
  };
  it('are built again, with one fewer standing from then on, and never end in still pictures while two can stand', () => {
    const { d, inside, stand, lose, closed } = phone();
    stand(0, 1, 2, 3);
    expect(inside.keep).toBe(4);
    lose(1);
    expect(closed).toEqual(['runtime']);
    expect(inside.keep).toBe(3);
    lose(2, 3);
    expect(inside.keep).toBe(2);
    expect([gaveUp, d.stills]).toEqual([[], false]);
    expect(d.health).toBe('rooms 1/2, 3 lost, in frames');
    stand(1);
    lose(1);
    expect(gaveUp).toEqual([]);
    stand(1);
    lose(1);
    expect(gaveUp).toHaveLength(1); // not even two: stills
    expect(d.health).toMatch(/^stills: /);
  });
  it('mean nothing when the page was out of sight', () => {
    const { inside, stand, lose } = phone();
    stand(0, 1, 2, 3);
    document.dispatchEvent(new Event('visibilitychange'));
    lose(0, 1, 2, 3);
    expect([inside.keep, gaveUp]).toEqual([4, []]);
  });
});

describe('a room that loses its graphics, or is closed, while it is being built', () => {
  /** A phone whose first room hangs in the middle of its building: what it waits for never comes. */
  const building = async () => {
    const gaveUp: string[] = [];
    const frames: HTMLIFrameElement[] = [];
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const append = vi.spyOn(document.body, 'append').mockImplementation((f) => {
      frames.push(f as HTMLIFrameElement);
      Object.defineProperty(f, 'contentWindow', { value: { HTMLCanvasElement: class extends EventTarget { getContext() { return { getExtension: () => null }; } }, performance } });
      (f as HTMLElement).dispatchEvent(new Event('load'));
    });
    const d = new Dive({ mode: 'daily', day: 1, goal: () => 0, source: { ...PACKED, fetch: async () => {}, build: () => new Promise(() => {}) }, quiet: async () => {}, stillOnly: false, touch: true, onGiveUp: (why) => gaveUp.push(why) });
    const inside = d as unknown as { framing: string; wide: number; busy: boolean; moving: boolean; movedAt: number; tend(): void; clear(): void; places: Map<string, { live: Room | undefined }> };
    Object.assign(inside, { framing: 'phone', wide: 195, moving: false, movedAt: -1e6 });
    d.at = 0;
    const settle = () => new Promise((r) => setTimeout(r, 20));
    inside.tend();
    await settle();
    expect([inside.busy, frames.length]).toEqual([true, 1]);
    return { inside, frames, settle, gaveUp, done: () => (d.dispose(), append.mockRestore(), vi.restoreAllMocks()) };
  };
  it('is built again at once: nothing else waits for the one that is gone', async () => {
    const { inside, frames, settle, gaveUp, done } = await building();
    const first = inside.places.get('application')!.live!;
    const c = new (frames[0]!.contentWindow as unknown as { HTMLCanvasElement: new () => HTMLCanvasElement }).HTMLCanvasElement();
    c.getContext('webgl2');
    c.dispatchEvent(new Event('webglcontextlost'));
    await settle();
    expect([first.lost, inside.busy]).toEqual([true, false]);
    inside.tend();
    await settle();
    const second = inside.places.get('application')!.live!;
    expect(second).not.toBe(first);
    expect([frames.length, inside.busy, gaveUp]).toEqual([2, true, []]);
    done();
  });
  it('makes way for the next when it is closed', async () => {
    const { inside, frames, settle, gaveUp, done } = await building();
    inside.clear(); // the phone was turned
    await settle();
    expect(inside.busy).toBe(false);
    inside.tend();
    await settle();
    expect([frames.length, inside.busy, gaveUp]).toEqual([2, true, []]);
    done();
  });
});

describe("a room's sounds", () => {
  it('are asked for and played only while it stands: not half built, not without its graphics, not closed', () => {
    const calls: string[] = [];
    const acts = { want: () => void calls.push('want'), play: () => void calls.push('play'), level: () => void calls.push('level'), hush: () => void calls.push('hush') };
    const room = new Room('kernel', 1, 'phone', { source: PACKED, quiet: async () => {}, acts });
    const ticks: boolean[] = [];
    const inside = room as unknown as { acts: object; win: object; warm: boolean; ready: boolean; failed: Error | undefined };
    inside.acts = { tick: (_now: number, live: boolean) => ticks.push(live) };
    inside.win = { performance, SP_PLAYER: { S: { out: [], props: {} }, L: {}, musician: () => null } };
    inside.ready = true; // its first picture stands, its ways down are still being made
    room.sounds(true, false);
    expect(ticks).toEqual([]);
    inside.warm = true;
    room.sounds(true, false);
    expect(ticks).toEqual([true]);
    inside.failed = new Error('gone');
    room.sounds(true, false);
    inside.failed = undefined;
    room.close();
    room.sounds(true, false);
    expect(ticks).toEqual([true]);
    expect(calls).toEqual([]);
  });
});

describe("a room whose critter plays the day's tune", () => {
  const STAR = 'barrel-organ-me-minix-user';
  const turn = (from: number) => ({ from, a: from + 1, b: from + 20, hold: from + 23, to: from + 40, bars: 1, beats: [], melody: [], back: [] });
  function playing(musician: string | null = STAR) {
    const now = { song: undefined as number | undefined, wall: 0 };
    const stage = { want() {}, cue() {}, follow() {}, now: () => now.song };
    const room = new Room('userspace', 1, 'wide', { source: PACKED, quiet: async () => {}, stage, music: { turns: { [STAR]: [turn(0), turn(40)] }, secs: { [STAR]: 80 } } });
    const few: boolean[] = [];
    const marks: string[] = [];
    let next: { key: string }[] = [];
    const inside = room as unknown as { acts: object; win: object; warm: boolean; seen: object[]; standing: boolean; song(): number | undefined };
    inside.acts = { tick: (_n: number, _l: boolean, of: () => { key: string }[], _p: unknown, f: boolean) => (few.push(f), (next = of())) };
    const S = { out: [{ k: STAR, at: 0 }], props: {} };
    inside.win = { performance: { now: () => now.wall * 1000 }, SP_SKETCH: { [STAR]: { secs: 10 } }, SP_PLAYER: { S, L: {}, musician: () => musician }, P3FX: { sound: (_: string, key: string) => marks.push(key) } };
    inside.warm = true;
    inside.seen = [{ key: STAR, critter: true, x: 0, y: 0, w: 10, h: 10 }];
    return { room, inside, now, few, marks, next: () => next };
  }

  it('marks each phrase once as it begins and thins out the others while it plays', () => {
    const r = playing();
    expect(r.room.stage).toMatchObject({ key: STAR });
    for (r.now.song = 0; r.now.song < 80; r.now.song += 0.5) r.room.sounds(true, false);
    expect(r.marks).toEqual([STAR, STAR]);
    expect(r.few.filter(Boolean).length).toBeGreaterThan(70);
    expect(r.few.filter((f) => !f).length).toBeGreaterThan(70);
  });

  it('silences the old sound of whoever plays, and only then', () => {
    const plays = playing();
    plays.room.sounds(true, false);
    expect(plays.next()).toEqual([]);
    const other = playing(null);
    other.room.sounds(true, false);
    expect(other.next().map((c) => c.key)).toEqual([STAR]);
  });

  it('shows its marks without a sound too, on the clock its picture goes by', () => {
    const r = playing();
    for (r.now.wall = 0; r.now.wall < 80; r.now.wall += 0.5) r.room.sounds(true, false);
    expect(r.marks).toEqual([STAR, STAR]);
  });

  it('holds the music where the picture stands while the room is frozen', () => {
    const r = playing();
    r.now.song = 5;
    expect(r.inside.song()).toBe(5);
    r.inside.standing = true;
    r.now.song = 9;
    expect(r.inside.song()).toBe(5);
    r.inside.standing = false;
    expect(r.inside.song()).toBe(9);
  });
});

describe('a room that is closed', () => {
  it('gives its graphics back at once, and does not take that for a fault', () => {
    const room = new Room('kernel', 1, 'phone', { source: PACKED, quiet: async () => {} });
    const given = vi.fn();
    const inside = room as unknown as { watch(w: unknown): void };
    class Canvas extends EventTarget {
      getContext() { return this.g; }
      g = { getExtension: () => ({ loseContext: () => { given(); this.dispatchEvent(new Event('webglcontextlost')); } }) };
    }
    inside.watch({ HTMLCanvasElement: Canvas });
    const [a, b] = [new Canvas(), new Canvas()] as unknown as HTMLCanvasElement[];
    a!.getContext('webgl2');
    a!.getContext('webgl2');
    b!.getContext('webgl2');
    room.close();
    expect(given).toHaveBeenCalledTimes(2);
    expect([room.failed, room.lost]).toEqual([undefined, false]);
  });
  it('says so when they are taken from it while it stands', () => {
    const room = new Room('kernel', 1, 'phone', { source: PACKED, quiet: async () => {} });
    class Canvas extends EventTarget { getContext() { return { getExtension: () => null }; } }
    (room as unknown as { watch(w: unknown): void }).watch({ HTMLCanvasElement: Canvas });
    const c = new Canvas();
    (c.getContext as (k: string) => unknown)('webgl2');
    c.dispatchEvent(new Event('webglcontextlost'));
    expect(room.lost).toBe(true);
  });
});

describe('a machine too slow for the rooms', () => {
  it('is judged by its rooms, not by the ways down between them', () => {
    const room = new Room('kernel', 1, 'phone', { source: PACKED, quiet: async () => {} });
    const inside = room as unknown as { weigh(ms: number, way: boolean): void };
    for (let i = 0; i < 9; i++) inside.weigh(60, false);
    for (let i = 0; i < 30; i++) inside.weigh(160, true);
    expect([room.weighed, room.cost]).toEqual([true, 60]);
    for (let i = 0; i < 9; i++) inside.weigh(160, false);
    expect(room.cost).toBe(160);
  });
});

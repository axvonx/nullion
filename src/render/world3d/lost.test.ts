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
    expect(d.health).toBe('rooms 1/2, 3 lost');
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

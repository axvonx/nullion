// @vitest-environment happy-dom
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { sound } from '#src/audio/sound';
import type { StackMode } from '#src/core/layers';
import { layerAt, layerIndexAt, layersFor, rulesFor } from '#src/core/modes';
import type { TierId } from '#src/core/tiers';
import { looks } from '#src/looks';
import { CROSSINGS } from '#src/render/world/crossings';
import { Dive } from '#src/render/world/dive';
import { PACKED } from '#src/render/world/files';
import { diveLeadMs } from './descent';
import { Scene } from './scene';

/** The game's own scene over the 3D world's camera, on a clock of the test's: rooms that stand, but draw nothing. */
const recorded = new Set(['ledge', 'stair', 'floors', 'shaft', 'train', 'pins', 'rings', 'clocks', 'ice', 'parcels', 'window', 'harness']);
let now = 0;
const log: { what: string; at: number }[] = [];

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
beforeEach(() => {
  now = 5000;
  log.length = 0;
  looks.set({ motion: 'full' });
  vi.spyOn(performance, 'now').mockImplementation(() => now);
  const note = (what: string) => void log.push({ what, at: now });
  vi.spyOn(sound.ways, 'play').mockImplementation((id, mid) => (recorded.has(id) ? (log.push({ what: id, at: now + mid * 1000 }), true) : false));
  vi.spyOn(sound.answer, 'dive').mockImplementation(() => note('plunge'));
  vi.spyOn(sound.answer, 'land').mockImplementation(() => note('land'));
  vi.spyOn(sound.game, 'crossing').mockImplementation((id) => note(`cross ${id}`));
  vi.spyOn(sound.answer, 'morph').mockImplementation(() => note('morph'));
  vi.spyOn(sound.answer, 'tier').mockImplementation(() => undefined);
});
afterEach(() => vi.mocked(performance.now).mockRestore());

function world(mode: StackMode, depth: number) {
  const scene = new Scene(document.createElement('canvas'));
  scene.setStackMode(mode);
  const dive = new Dive({ mode, day: 1, goal: () => scene.goal, source: PACKED, quiet: async () => {}, stillOnly: true, onGiveUp: () => {} });
  const inside = dive as unknown as { place(i: number): { live: unknown } };
  const asked = new Map<string, number>();
  layersFor(mode).forEach((l, i) => {
    const room = {
      id: l.id, ready: true, warm: true, failed: undefined, pic: document.createElement('canvas'), picTop: 0, gone: 0, want: {}, seen: [], cheering: false, way: undefined as { t: number } | undefined,
      draw() { if (this.way) asked.set(l.id, Math.max(asked.get(l.id) ?? 0, this.way.t)); },
      shows: () => true, enter() {}, sounds() {}, point() {}, belowFrom: () => undefined, drawBelow() {}, close() {}, ahead: () => false,
    };
    inside.place(i).live = room;
  });
  scene.backdrop = dive;
  scene.setTarget(depth, true);
  const run = (ms: number) => {
    for (const end = now + ms; now < end; ) scene.tick((now += 1000 / 60));
  };
  run(200);
  log.length = 0;
  return { scene, dive, run, asked };
}

describe("an accepted rare answer's dive, in the scene", () => {
  it.each([['daily', 2, 'bitflip'], ['daily', 0, 'bitflip'], ['daily', 21, 'bitflip'], ['daily', 5, 'race'], ['endless', 0, 'bitflip'], ['endless', 700, 'heisenbug']] as const)(
    '%s from %i, %s: every way down plays out, the reaction holds, and only then does it land',
    (mode: StackMode, from: number, tier: TierId) => {
      const w = world(mode, from);
      const frames = rulesFor(mode).framesFor(tier, from);
      const to = from + frames;
      const passed = layersFor(mode).slice(layerIndexAt(from, mode) + 1, layerIndexAt(to, mode) + 1);
      const ways = passed.map((l) => CROSSINGS.find((c) => c.into === l.id)!);
      let landed = -1;
      const start = now;
      w.scene.diveTo(to, tier, frames, true, () => (landed = now));
      let flipped = true;
      while (landed < 0 && now - start < 60_000) {
        w.run(100);
        if (tier === 'bitflip' && now - start > 3000) flipped &&= w.scene.fx.flip === 'invert';
        if (landed < 0) expect(w.dive.arrived && now - start > diveLeadMs(tier) + 300).toBe(false);
      }
      const played = landed - start - diveLeadMs(tier);
      const made = ways.reduce((n, c) => n + c.seconds * 1000, 0);
      expect(played).toBeGreaterThan(made);
      // and going down each room from its top, 0.7 s (owner, 2026-12-27)
      const down = ways.length + (layersFor(mode).some((l) => l.from === from) ? 1 : 0);
      expect(played).toBeLessThan(made + 700 + 700 * down);
      expect(flipped).toBe(true);
      expect(w.scene.displayDepth).toBe(to);
      expect([...w.asked.keys()]).toEqual(passed.map((l) => l.id));
      for (const t of w.asked.values()) expect(t).toBeGreaterThan(0.95);
      // heard: each recording once, in order; the usual sounds only for the ways that have none
      const heard = ways.filter((c) => recorded.has(c.id));
      expect(log.filter((l) => recorded.has(l.what)).map((l) => l.what)).toEqual(heard.map((c) => c.id));
      expect(log.filter((l) => l.what.startsWith('cross')).map((l) => l.what)).toEqual(ways.filter((c) => !recorded.has(c.id)).map((c) => `cross ${c.into}`));
      expect(log.filter((l) => l.what === 'land')).toHaveLength(recorded.has(ways.at(-1)!.id) ? 0 : 1);
      w.run(1000);
      expect(w.dive.arrived).toBe(true);
    },
  );

  it('is over when a player comes back to a page hidden meanwhile, without the sounds of what they missed', () => {
    const w = world('daily', 2);
    let landed = false;
    w.scene.diveTo(15, 'bitflip', 13, true, () => (landed = true));
    w.run(diveLeadMs('bitflip') + 1000);
    expect(log.map((l) => l.what)).toEqual(['ledge']);
    now += 60_000;
    w.run(50);
    expect(landed).toBe(true);
    expect([w.scene.displayDepth, layerAt(15).id]).toEqual([15, 'kernel']);
    expect(log.map((l) => l.what)).not.toContain('stair');
    w.run(500);
    expect(w.dive.arrived).toBe(true);
  });

  it('cuts there under reduced motion, as before', () => {
    looks.set({ motion: 'reduced' });
    const w = world('daily', 2);
    let at = 0;
    const start = now;
    w.scene.diveTo(15, 'bitflip', 13, true, () => (at = now));
    w.run(9000);
    expect(at - start - diveLeadMs('bitflip')).toBeLessThan(1900);
    expect(w.asked.size).toBe(0);
  });
});

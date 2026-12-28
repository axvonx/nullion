import { describe, expect, it } from 'vitest';
import { AGAIN, HEAVES, KNOCKS, SLAM, STILL, stuck, STUCK_SECS } from './stuck';

const frames = Array.from({ length: 1200 }, (_, i) => ({ t: i / 1000, ...stuck(i / 1000) }));
const most = (from: number, to: number, of: (p: (typeof frames)[number]) => number) => Math.max(...frames.filter((p) => p.t >= from && p.t < to).map(of));

describe('a drawer that will not open', () => {
  it('is pulled harder each time, and shut in between and at the end', () => {
    const outs = HEAVES.map((h) => most(h.at, h.until, (p) => p.out)), shakes = HEAVES.map((h) => most(h.at, h.until, (p) => Math.abs(p.x)));
    expect(outs).toEqual([...outs].sort((a, b) => a - b));
    expect(shakes).toEqual([...shakes].sort((a, b) => a - b));
    expect(most(SLAM, STUCK_SECS, (p) => p.out)).toBeLessThan(0.3);
    for (const t of [0, SLAM, AGAIN, STUCK_SECS, 60]) expect(stuck(t).out).toBeCloseTo(0, 6);
    expect(stuck(STUCK_SECS)).toEqual({ out: 0, x: 0, turn: 0 });
  });

  it('never jumps, and never goes in past its frame', () => {
    for (const [i, p] of frames.entries()) {
      expect(p.out).toBeGreaterThanOrEqual(0);
      if (i) expect(Math.abs(p.out - frames[i - 1]!.out)).toBeLessThan(0.05);
      if (i) expect(Math.abs(p.x - frames[i - 1]!.x)).toBeLessThan(0.02);
    }
  });

  it('knocks where its shaking turns back', () => {
    expect(KNOCKS.length).toBeGreaterThan(5);
    for (const { at } of KNOCKS) for (const by of [-0.01, 0.01]) expect(stuck(at).x).toBeGreaterThan(stuck(at + by).x);
  });

  it('stands still under reduced motion', () => {
    expect([0, 0.1, 0.3].map((t) => stuck(t, true))).toEqual(Array(3).fill({ out: STILL.out, x: 0, turn: 0 }));
    expect(stuck(STILL.secs, true).out).toBe(0);
  });
});

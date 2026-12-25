import { describe, expect, it } from 'vitest';
import { NUDGE_MAX_X, NUDGE_MAX_Y, cursorNudge, pixelScale } from './cursor-geom';

describe('cursor nudge toward the real mouse', () => {
  it('leans toward the pointer, never past the cap', () => {
    const far = cursorNudge(1000, 0, 200);
    expect(far.x).toBeCloseTo(NUDGE_MAX_X);
    expect(far.y).toBeCloseTo(0);
    const up = cursorNudge(0, -1000, 200);
    expect(up.y).toBeCloseTo(-NUDGE_MAX_Y);
    for (const [dx, dy] of [[300, 300], [-50, 20], [5, -400], [-1e6, 1e6]] as const) {
      const n = cursorNudge(dx, dy, 200);
      expect(Math.abs(n.x)).toBeLessThanOrEqual(NUDGE_MAX_X + 1e-9);
      expect(Math.abs(n.y)).toBeLessThanOrEqual(NUDGE_MAX_Y + 1e-9);
      expect(Math.sign(n.x)).toBe(Math.sign(dx));
      expect(Math.sign(n.y)).toBe(Math.sign(dy));
    }
  });

  it('barely moves when the pointer is near the cursor, and not at all on top of it', () => {
    expect(cursorNudge(0, 0, 200)).toEqual({ x: 0, y: 0 });
    expect(Math.abs(cursorNudge(4, 0, 200).x)).toBeLessThan(0.2);
    expect(Math.abs(cursorNudge(100, 0, 200).x)).toBeLessThan(NUDGE_MAX_X);
  });
});

describe('how big a scene pixel is', () => {
  it('is the size the owner picked, on their window', () => {
    expect(pixelScale(1710, 977, 2)).toBe(3); // 6 real pixels, 570 across
  });

  it('is a whole number of real pixels, never coarser than before, and leaves phones as they were', () => {
    for (const dpr of [1, 1.25, 1.5, 2, 3]) {
      for (const [w, h] of [[1280, 720], [1366, 768], [1440, 900], [1710, 977], [1920, 1080], [2560, 1440], [3840, 2160]] as const) {
        const s = pixelScale(w, h, dpr);
        const before = Math.max(2, Math.min(Math.round(h / 270), Math.floor(w / 240)));
        expect(s, `${w}x${h} at ${dpr}`).toBeLessThanOrEqual(before);
        expect(s, `${w}x${h} at ${dpr}`).toBeGreaterThanOrEqual(2.4);
        if (s < before) expect(s * dpr, `${w}x${h} at ${dpr}`).toBeCloseTo(Math.round(s * dpr), 9);
      }
    }
    for (const [w, h] of [[390, 844], [360, 740], [430, 932]] as const) expect(pixelScale(w, h, 3)).toBe(2);
  });
});

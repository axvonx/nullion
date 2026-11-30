import { describe, expect, it } from 'vitest';
import { LENS_PHASES, lensFrame, type LensGeom } from './singularity-lens';

// A 1280×800 viewport at pixel scale 3, hole where the dive parks it.
const g: LensGeom = { sw: 427, sh: 267, hx: 213, hy: 160, bands: 30, bandW: 386 };
const onScreenY = (worldY: number, p: number) => {
  const f = lensFrame(p, g);
  return (worldY - g.hy) / f.scale + f.holeY;
};

describe('singularity lens timeline', () => {
  it('starts as the live screen, untouched', () => {
    const f = lensFrame(0, g);
    expect(f.scale).toBe(1);
    expect([f.holeX, f.holeY]).toEqual([g.hx, g.hy]);
    expect([f.thetaE, f.shadowR, f.drain, f.swirl, f.mark]).toEqual([0, 0, 0, 0, 0]);
    expect(f.snapAlpha).toBe(1);
  });

  it('shows the whole stack once zoomed out, with the point on screen and still massless', () => {
    const p = LENS_PHASES.zoomEnd;
    const f = lensFrame(p, g);
    const top = onScreenY(f.stackTop, p);
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(g.sh * 0.1);
    expect(f.holeY).toBeLessThan(g.sh);
    expect(f.snapAlpha).toBe(0);
    expect(f.thetaE).toBe(0);
    expect(f.mark).toBe(1);
  });

  it('keeps the hole small while the stack spirals in, so the swallow happens in the light', () => {
    expect(lensFrame(0.95, g).shadowR).toBeLessThan(g.sh * 0.2);
  });

  it('only ever grows the shadow, and ends with it covering every corner', () => {
    let last = -1;
    for (let i = 0; i <= 200; i++) {
      const f = lensFrame(i / 200, g);
      expect(f.shadowR).toBeGreaterThanOrEqual(last);
      last = f.shadowR;
    }
    const end = lensFrame(1, g);
    for (const [x, y] of [[0, 0], [g.sw, 0], [0, g.sh], [g.sw, g.sh]] as const) {
      expect(Math.hypot(x - end.holeX, y - end.holeY)).toBeLessThan(end.shadowR);
    }
  });
});

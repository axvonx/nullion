import { describe, expect, it } from 'vitest';
import { SubPixelCamera } from './sub-pixel-camera';

/** A world where depth d sits at y = 37.3 * d (never a whole pixel), the cursor row 0. */
const Y = (d: number) => 37.3 * d;

/** Run the camera from `from` to `to` along `path` (0..1 progress per frame, allowed to overshoot), then rest. */
function run(cam: SubPixelCamera, from: number, to: number, path: number[]) {
  const out: number[] = [];
  for (const p of [...path, 1, 1]) {
    const c = from + (to - from) * p;
    const { camY, subPx } = cam.place(c, to, Y(c), Y(to));
    expect(subPx).toBeGreaterThanOrEqual(0);
    expect(subPx).toBeLessThan(1);
    out.push(camY + subPx);
  }
  return out;
}

describe('SubPixelCamera', () => {
  it('lands exactly on a pixel', () => {
    const cam = new SubPixelCamera();
    cam.place(0, 0, 0, 0);
    const ys = run(cam, 0, 3, [0.1, 0.4, 0.8, 1.04, 1.01]);
    const last = cam.place(3, 3, Y(3), Y(3));
    expect(last.subPx).toBe(0);
    expect(last.camY).toBe(Math.round(Y(3)));
    expect(ys.at(-1)).toBe(Math.round(Y(3)));
  });

  it('moves continuously: no jump when a new target is set, mid-flight or at rest', () => {
    const cam = new SubPixelCamera();
    cam.place(0, 0, 0, 0);
    run(cam, 0, 1, [0.5, 1]);
    const rest = cam.place(1, 1, Y(1), Y(1));
    // A new target from rest: the first frame is where the camera already was.
    const start = cam.place(1, 4, Y(1), Y(4));
    expect(start.camY + start.subPx).toBeCloseTo(rest.camY + rest.subPx, 9);
    // Retargeting mid-flight keeps the same place too.
    const mid = cam.place(2.5, 4, Y(2.5), Y(4));
    const re = cam.place(2.5, 6, Y(2.5), Y(6));
    expect(re.camY + re.subPx).toBeCloseTo(mid.camY + mid.subPx, 9);
  });

  it('tracks the exact camera to within half a pixel along the way', () => {
    const cam = new SubPixelCamera();
    cam.place(0, 0, 0, 0);
    for (let k = 1; k <= 40; k++) {
      const c = (5 * k) / 40;
      const { camY, subPx } = cam.place(c, 5, Y(c), Y(5));
      expect(Math.abs(camY + subPx - Y(c))).toBeLessThanOrEqual(0.5 + 1e-9);
    }
  });
});

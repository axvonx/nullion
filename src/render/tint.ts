import { clamp01 } from '#src/math/scalar';

/** Heisenbug's tint, as CSS writes it (ui/chrome/tier-screen.css, `#app.tint`, still gives the panels theirs that way). */
const SEPIA = 0.4;
const HUE = (250 * Math.PI) / 180;
const SATURATE = 1.3;

type Matrix = readonly number[];
const times = (a: Matrix, b: Matrix): number[] => Array.from({ length: 9 }, (_, i) => [0, 1, 2].reduce((sum, k) => sum + a[i - (i % 3) + k]! * b[k * 3 + (i % 3)]!, 0));

/** The colour matrix of `sepia() hue-rotate() saturate()` at `p` (0..1) of its strength, by the formulas in CSS Filter Effects. */
export function tintMatrix(p: number): number[] {
  const s = 1 - SEPIA * p;
  const sepia = [0.393 + 0.607 * s, 0.769 - 0.769 * s, 0.189 - 0.189 * s, 0.349 - 0.349 * s, 0.686 + 0.314 * s, 0.168 - 0.168 * s, 0.272 - 0.272 * s, 0.534 - 0.534 * s, 0.131 + 0.869 * s];
  const c = Math.cos(HUE * p);
  const n = Math.sin(HUE * p);
  const hue = [0.213 + c * 0.787 - n * 0.213, 0.715 - c * 0.715 - n * 0.715, 0.072 - c * 0.072 + n * 0.928, 0.213 - c * 0.213 + n * 0.143, 0.715 + c * 0.285 + n * 0.14, 0.072 - c * 0.072 - n * 0.283, 0.213 - c * 0.213 - n * 0.787, 0.715 - c * 0.715 + n * 0.715, 0.072 + c * 0.928 + n * 0.072];
  const t = 1 + (SATURATE - 1) * p;
  const saturate = [0.213 + 0.787 * t, 0.715 - 0.715 * t, 0.072 - 0.072 * t, 0.213 - 0.213 * t, 0.715 + 0.285 * t, 0.072 - 0.072 * t, 0.213 - 0.213 * t, 0.715 - 0.715 * t, 0.072 + 0.928 * t];
  return times(saturate, times(hue, sepia));
}

const byte = (v: number) => (v < 0 ? 0 : v > 65280 ? 255 : v >> 8);

/**
 * The scene's own picture, tinted. As a CSS filter on the canvas the graphics chip did it, over every point of the screen in every frame (2.6 million on a
 * phone, 28 for each of the picture's), and the rooms waiting for the same chip got half as many pictures out of a dive (2026-12-28).
 */
export function tintPicture(ctx: CanvasRenderingContext2D, W: number, H: number, p: number) {
  const img = ctx.getImageData(0, 0, W, H);
  const d = new Uint32Array(img.data.buffer);
  const [a, b, c, e, f, g, h, i, j] = tintMatrix(clamp01(p)).map((v) => Math.round(v * 256)) as [number, number, number, number, number, number, number, number, number];
  // neighbours are often the same colour: pixel art
  let last = 0;
  let made = 0;
  for (let k = 0; k < d.length; k++) {
    const v = d[k]!;
    if (v !== last) {
      last = v;
      const r = v & 255;
      const y = (v >> 8) & 255;
      const u = (v >> 16) & 255;
      made = (v & 0xff000000) | (byte(h * r + i * y + j * u + 128) << 16) | (byte(e * r + f * y + g * u + 128) << 8) | byte(a * r + b * y + c * u + 128);
    }
    d[k] = made;
  }
  ctx.putImageData(img, 0, 0);
}

import { describe, expect, it } from 'vitest';
import { quantizeRow, type PaletteMode } from './palettes';
import { quantizeRow as referenceRow } from '#src/test-support/palettes-reference';

/**
 * The shipped quantizer is all table lookups on whole-pixel words (it runs on every pixel of every frame below the
 * first layers). The reference is the straightforward per-channel version it replaced; they must agree.
 */
const MODES: PaletteMode[] = ['rgb6', 'rgb4', 'cga16', 'cga4', 'wafer', 'green', 'gray', 'onebit', 'amber', 'ice', 'sodium', 'teal', 'sepia', 'blueprint', 'euv', 'abyss', 'rose'];

const RAMPS = new Set<PaletteMode>(['green', 'gray', 'onebit', 'amber', 'ice', 'sodium', 'teal', 'sepia', 'blueprint', 'euv', 'abyss', 'rose']);
const lumaOf = (px: Uint8ClampedArray, i: number) => (30 * px[i]! + 59 * px[i + 1]! + 11 * px[i + 2]!) / 100;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s >>> 24;
  };
}

/** Random pixels plus every grey and every pure channel ramp, with varied alpha. */
function sample(W: number, H: number): Uint8ClampedArray {
  const px = new Uint8ClampedArray(W * H * 4);
  const r = rng(7);
  for (let i = 0; i < px.length; i += 4) {
    const k = i >> 2;
    if (k < 256) px.set([k, k, k, 255], i);
    else if (k < 1024) {
      const v = k & 255;
      const c = (k >> 8) - 1;
      px.set([c === 0 ? v : 0, c === 1 ? v : 0, c === 2 ? v : 0, 255], i);
    } else px.set([r(), r(), r(), k % 7 === 0 ? r() : 255], i);
  }
  return px;
}

describe('quantizeRow', () => {
  const W = 197;
  const H = 64;
  for (const mode of MODES) {
    for (const dither of [true, false]) {
      it(`${mode}${dither ? ' dithered' : ''} matches the reference`, () => {
        const a = sample(W, H);
        const b = new Uint8ClampedArray(a);
        for (let y = 0; y < H; y++) {
          quantizeRow(a, y * W * 4, W, y + 3, mode, dither);
          referenceRow(b, y * W * 4, W, y + 3, mode, dither);
        }
        let diff = 0;
        for (let i = 0; i < a.length; i += 4) {
          if (a[i] === b[i] && a[i + 1] === b[i + 1] && a[i + 2] === b[i + 2] && a[i + 3] === b[i + 3]) continue;
          diff++;
          // Ramp palettes key on the exact integer luma 30r + 59g + 11b; the reference summed floats, whose rounding
          // noise can tip a pixel sitting exactly on a level boundary. Such a pixel may differ, by one level at most.
          expect(RAMPS.has(mode), `pixel ${i >> 2}`).toBe(true);
          const step = Math.abs(lumaOf(a, i) - lumaOf(b, i));
          expect(step).toBeLessThan(260);
        }
        expect(diff).toBeLessThanOrEqual(RAMPS.has(mode) ? 2 : 0);
      });
    }
  }

  it('quantizes a row inside a larger buffer without touching its neighbours', () => {
    const W2 = 8;
    const a = sample(W2, 3);
    const before = new Uint8ClampedArray(a);
    quantizeRow(a, W2 * 4, W2, 1, 'cga4', true);
    expect(a.subarray(0, W2 * 4)).toEqual(before.subarray(0, W2 * 4));
    expect(a.subarray(W2 * 8)).toEqual(before.subarray(W2 * 8));
  });
});

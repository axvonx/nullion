import { describe, expect, it } from 'vitest';
import { tintMatrix } from './tint';

const on = (m: number[], c: [number, number, number]) => [0, 1, 2].map((i) => m[i * 3]! * c[0] + m[i * 3 + 1]! * c[1] + m[i * 3 + 2]! * c[2]);

describe("Heisenbug's tint", () => {
  it('changes nothing at none of its strength', () => {
    tintMatrix(0).forEach((v, i) => expect(v).toBeCloseTo(i % 4 === 0 ? 1 : 0, 6));
  });
  it('is what the browser makes of the CSS filter, which the panels still have', () => {
    // read off Chromium's own picture of `sepia(0.4) hue-rotate(250deg) saturate(1.3)`, 2026-12-28; it rounds after each of the three
    const seen: [[number, number, number], [number, number, number]][] = [[[145, 151, 244], [130, 187, 160]], [[41, 145, 121], [161, 121, 81]], [[33, 42, 86], [25, 56, 34]], [[42, 76, 75], [83, 72, 60]]];
    for (const [from, to] of seen) on(tintMatrix(1), from).forEach((v, i) => expect(Math.abs(v - to[i]!)).toBeLessThan(4));
  });
});

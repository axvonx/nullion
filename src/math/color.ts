import { clamp, lerp } from './scalar';

/** Sums on colors. The colors themselves are in src/palette.ts. */
export type Rgb = [number, number, number];

/** #rrggbb as three bytes. Anything else is a bug: '#fff' would read as another color. */
export function rgbOf(hex: string): Rgb {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`invariant violated: ${hex} is not a #rrggbb color`);
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}
/** As CSS writes it, to whole bytes. */
export const cssOf = (c: Readonly<Rgb>): string => `rgb(${c.map((v) => Math.round(v)).join(',')})`;
export const mixRgb = (a: Readonly<Rgb>, b: Readonly<Rgb>, t: number): Rgb => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const scaleRgb = (c: Readonly<Rgb>, k: number): Rgb => [c[0] * k, c[1] * k, c[2] * k];

/** Lighten (f > 1, 2 is white) or darken (f < 1) a #rrggbb color. */
export function shade(hex: string, f: number): string {
  return cssOf(rgbOf(hex).map((c) => clamp(Math.round(f < 1 ? c * f : c + (255 - c) * (f - 1)), 0, 255)) as Rgb);
}

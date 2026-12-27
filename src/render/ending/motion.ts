import { enforce } from '../../core/enforce';
import { GLYPHS, CELL_W } from '../../ui/wordmark';

/** What moves on Endless's last screen, and when: numbers only, so tests can read them. Distances on the disc are in horizon radii. */

/** Seconds a room takes to become the next one out; each ring is this share of the one around it. */
export const STEP_S = 2.9;
export const RING_SHARE = 0.68;
/** Rooms held at once. */
export const SLOTS = 8;
/** The hole's radius as a share of the screen's height and width: the smaller counts. */
export const HOLE_SHARE = { height: 0.152, width: 0.128 };

const TAU = Math.PI * 2;
/** The words rest at the front, then go once round the back, over the hole, and come home. */
export const REST_S = 9;
export const LAP_S = 5.2;
const lapEase = (u: number) => (u < 0.5 ? 8 * u ** 4 : 1 - (-2 * u + 2) ** 4 / 2);
/** How far round the disc the words are (radians; 0, or a full turn, is the front). At 0 s they are at the back, halfway home. */
export function wordsAt(t: number): number {
  const c = (t + LAP_S / 2) % (REST_S + LAP_S);
  return (c < LAP_S ? -TAU * lapEase(c / LAP_S) : 0) + 0.05 * Math.sin(t * 0.7);
}
/** How fast they go (radians a second). The end of a lap is a full turn from its start and no jump. */
export function wordsSpeed(t: number): number {
  const d = wordsAt(t) - wordsAt(t - 0.03);
  return (d - TAU * Math.round(d / TAU)) / 0.03;
}

const FALL_S = 4.6;
/** The share of that time a digit is in the air; the rest its rings of heat spread. */
const IN_AIR = 0.56;
const DISC_INNER = 3.5073;
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
/** A lone 0 or 1 falls onto the disc now and then and is erased into rings of heat, as in the Landauer room. */
export interface Fallen {
  /** x, y, size (hole radii), and which digit; -1: none in the air. */
  bit: [number, number, number, number];
  /** Where on the disc the rings are (x, y), how far they have spread, and whether there are any. */
  burst: [number, number, number, number];
}
export function fallenAt(t: number): Fallen {
  const n = Math.floor(t / FALL_S), g = t / FALL_S - n;
  const a = 0.35 + rnd(n) * 2.4, r = 6 + rnd(n + 9) * 2;
  if (g < IN_AIR) {
    const u = g / IN_AIR, e = u * u * (0.35 + 0.65 * u);
    const to = [(r * Math.cos(a)) / 2.598, (-r * Math.sin(a) * 0.4067) / 2.598] as const;
    const from = [(rnd(n + 4) - 0.5) * 7, 3.4 + rnd(n + 2)] as const;
    return {
      bit: [from[0] + (to[0] - from[0]) * u ** 1.4 + Math.sin(u * 3.1) * 0.35, from[1] + (to[1] - from[1]) * e, 0.2 * (1 - 0.72 * u * u), n % 2],
      burst: [0, 0, 0, 0],
    };
  }
  // the rings ride the disc round
  const d = a - 0.95 * (DISC_INNER / r) ** 1.5 * (g - IN_AIR) * FALL_S;
  return { bit: [0, 0, 1, -1], burst: [r * Math.cos(d), r * Math.sin(d), ((g - IN_AIR) / (1 - IN_AIR)) * 1.25, 1] };
}

const mod = (a: number, n: number) => ((a % n) + n) % n;
/** Which room lies in each slot at `t`: rooms come out of the hole deepest first, for ever. `far`: rings that lie outside the screen's middle one. */
export function roomsAt(t: number, count: number, far: number): { slot: number; room: number }[] {
  const first = Math.floor(t / STEP_S);
  return Array.from({ length: SLOTS }, (_, i) => ({ slot: mod(first + i - far, SLOTS), room: mod(count - 1 - first - (i - far), count) }));
}

/** Rows of the words' picture: a border, the 9 rows of a letter, two for what hangs below the line, a border. */
export const WORD_ROWS = 13;
/** The words as a picture (RGBA, bottom row first): red is ink, green is ink and the dark edge around it. Letters stand by their own widths. */
export function lettering(words: string): { data: Uint8Array; w: number; h: number } {
  const set = [...words].map((ch) => {
    if (ch === ' ') return { rows: [] as readonly string[], left: 0, width: 3 };
    const rows = GLYPHS[ch];
    enforce(rows, `ending: no letter shape for ${JSON.stringify(ch)}`);
    const xs = rows.flatMap((r) => [...r].flatMap((p, x) => (p === '#' ? [x] : [])));
    const left = Math.min(...xs);
    return { rows, left, width: Math.max(...xs) - left + 1 };
  });
  const w = set.reduce((n, g) => n + g.width + 2, 0), h = WORD_ROWS, on = new Uint8Array(w * h), data = new Uint8Array(w * h * 4);
  let x = 1;
  for (const g of set) {
    g.rows.forEach((r, y) => {
      for (let i = 0; i < CELL_W; i++) if (r[i] === '#') on[(y + 1) * w + x + i - g.left] = 1;
    });
    x += g.width + 2;
  }
  const at = (px: number, py: number) => (px >= 0 && py >= 0 && px < w && py < h ? on[py * w + px]! : 0);
  for (let y = 0; y < h; y++)
    for (let px = 0; px < w; px++) {
      const o = ((h - 1 - y) * w + px) * 4;
      let near = 0;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) near |= at(px + a, y + b);
      data[o] = at(px, y) * 255;
      data[o + 1] = near * 255;
      data[o + 3] = 255;
    }
  return { data, w, h };
}
/** Where on the disc the words lie: from and to (horizon radii) and the arc they take (radians). */
export function wordBand(w: number, h: number): { from: number; to: number; arc: number } {
  const arc = 2.02, mid = 7.1, half = (arc * mid) / (w / h) / 0.64 / 2;
  return { from: mid - half, to: mid + half, arc };
}

import letters from './letters.json';
import { type Dice, type Pen2D } from './kit';
import { PIXEL } from './paper';
import { hashString, rng } from '#src/math/hash';

/**
 * The hand the catalog's notes are written in: the game's own pixel letters, copied out with a pen. It is written, not set: each letter is
 * drawn stroke by stroke and strays a little, so that no two are the same. letters.json has the strokes, in units of SIZE to a line's height.
 */
type Letter = readonly [advance: number, strokes: readonly (readonly number[])[]];
const LETTERS = letters as unknown as Readonly<Record<string, Letter>>;
const SIZE = 0.00105, SPACE = 400, WIDE = 0.066, PRESS = 0.3;
/** How far a letter leans, grows and rises, how the pen shakes, and how far a stroke runs over its end. */
const LEAN = 0.05, GROW = 0.08, RISE = 18, SHAKE = 13, OVER = 24;
const LIKE: Readonly<Record<string, string>> = { '’': "'", '‘': "'", '—': '-', '–': '-' };

type Point = readonly [x: number, y: number];

/** Slow wandering: a smooth line through chance, -1 to 1. */
function drift(roll: Dice, step: number): (t: number) => number {
  const v: number[] = [];
  return (t) => {
    const i = Math.max(0, Math.floor(t / step)), f = t / step - i, k = f * f * (3 - 2 * f);
    while (v.length < i + 2) v.push(roll() * 2 - 1);
    return v[i]! * (1 - k) + v[i + 1]! * k;
  };
}

interface Line {
  strokes: Point[][];
  /** What the pen has no strokes for, set in the letters it copies. */
  set: { c: string; x: number }[];
  /** For a height of 1. */
  width: number;
  roll: Dice;
}

function line(g: Pen2D, words: string, seed: number): Line {
  const roll = rng(seed + Math.floor(hashString(words) * 1e9)), wx = drift(roll, 170), wy = drift(roll, 210), base = drift(roll, 900), strokes: Point[][] = [], set: Line['set'] = [];
  let x = 0;
  for (const c of words) {
    if (c === ' ') {
      x += SPACE * (1 + (roll() - 0.5) * 0.5);
      continue;
    }
    const letter = LETTERS[LIKE[c] ?? c];
    if (!letter) {
      g.save();
      g.font = `134px ${PIXEL}`;
      set.push({ c, x: x * SIZE });
      x += g.measureText(c).width / 100 / SIZE;
      g.restore();
      continue;
    }
    const lean = (roll() - 0.5) * LEAN, sx = 1 + (roll() - 0.5) * GROW, sy = 1 + (roll() - 0.5) * GROW * 1.4, up = (roll() - 0.5) * RISE + base(x) * RISE * 1.4;
    for (const s of letter[1]) {
      const points: Point[] = [];
      for (let i = 0; i < s.length; i += 2) {
        let px = s[i]! * sx, py = s[i + 1]! * sy;
        px += py * lean;
        if ((i === 0 || i === s.length - 2) && s.length > 2) {
          const j = i ? i - 2 : 2, dx = s[i]! - s[j]!, dy = s[i + 1]! - s[j + 1]!, far = Math.hypot(dx, dy) || 1, over = roll() * OVER;
          px += (dx / far) * over;
          py += (dy / far) * over;
        }
        points.push([x + px, py]);
      }
      const fine: Point[] = [points[0]!];
      for (let i = 1; i < points.length; i++) {
        const [a, b] = [points[i - 1]!, points[i]!], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 34));
        for (let j = 1; j <= n; j++) fine.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]);
      }
      strokes.push(fine.map(([px, py]) => [(px + wx(px + 400 + py * 0.4) * SHAKE) * SIZE, -(py + wy(px + 400 - py * 0.5) * SHAKE + up) * SIZE]));
    }
    x += letter[0] * sx;
  }
  return { strokes, set, width: x * SIZE, roll };
}

/** Thicker where the pen goes down or slows, with a little pool where it only touches. */
function ink(g: Pen2D, { strokes, set, roll }: Line, x: number, y: number, px: number): void {
  g.save();
  g.lineCap = 'square';
  g.lineJoin = 'miter';
  g.strokeStyle = g.fillStyle;
  const wide = px * WIDE, press = drift(roll, 9);
  let n = 0;
  for (const s of strokes) {
    const [first, last] = [s[0]!, s.at(-1)!];
    if (s.length < 3 && Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.02) {
      g.beginPath();
      g.arc(x + first[0] * px, y + first[1] * px, wide * 0.75, 0, 7);
      g.fill();
      continue;
    }
    for (let i = 1; i < s.length; i++) {
      const a = s[i - 1]!, b = s[i]!, far = Math.hypot(b[0] - a[0], b[1] - a[1]), down = (b[1] - a[1]) / (far || 1), tail = Math.min(1, (s.length - i + 1) / 3, (i + 1) / 2);
      g.lineWidth = wide * (1 + PRESS * (0.38 * down + 0.5 * press(n++))) * (0.55 + 0.45 * tail);
      g.beginPath();
      g.moveTo(x + a[0] * px, y + a[1] * px);
      g.lineTo(x + b[0] * px, y + b[1] * px);
      g.stroke();
    }
  }
  g.font = `${px * 1.34}px ${PIXEL}`;
  g.textAlign = 'left';
  for (const { c, x: at } of set) g.fillText(c, x + at * px, y);
  g.restore();
}

export const penWidth = (g: Pen2D, words: string, px: number, seed = 1): number => line(g, words, seed).width * px;

/** Writes one line in the colour that is set. `max`: smaller if it would be wider. */
export function write(g: Pen2D, words: string, x: number, y: number, px: number, { seed = 1, max = Infinity, centre = false } = {}): number {
  const l = line(g, words, seed), size = Math.min(px, max / l.width);
  ink(g, l, x - (centre ? (l.width * size) / 2 : 0), y, size);
  return l.width * size;
}

/** Writes several lines, broken at words; how many. */
export function writeLines(g: Pen2D, words: string, x: number, y: number, px: number, w: number, leading: number, seed = 1): number {
  const lines: string[] = [];
  let l = '';
  for (const word of words.split(' ')) {
    const more = l ? `${l} ${word}` : word;
    if (l && penWidth(g, more, px, seed + lines.length) > w) {
      lines.push(l);
      l = word;
    } else l = more;
  }
  lines.push(l);
  lines.forEach((t, i) => write(g, t, x, y + i * leading, px, { seed: seed + i, max: w }));
  return lines.length;
}

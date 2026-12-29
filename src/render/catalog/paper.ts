import type { ManualRarity } from '#src/game/manual';
import { type Dice, type Pen2D, sheet } from './kit';
import { rng } from '#src/math/hash';

/** What is printed in the catalog: its paper, its type, and how an Error comes apart. */

export const SERIF = '"TeX Gyre Termes"', TYPED = '"Courier Prime"', PIXEL = '"VT323"';
export const INK = '#1c130a', RED = '#b0302a', BLUE = 'rgb(44,58,112)', LABEL = '#efe3c4';

/** The rarities' colours, as everywhere in the game, and the letter each has on its key. */
export const RARITY: Readonly<Record<ManualRarity, { colour: string; pale: string; letter: string }>> = {
  common: { colour: '#8c96a3', pale: '#c3ced9', letter: 'C' },
  uncommon: { colour: '#3fae68', pale: '#9fe0b4', letter: 'U' },
  rare: { colour: '#9a5fd0', pale: '#d3b5ef', letter: 'R' },
  epic: { colour: '#3f8fd8', pale: '#abd2f5', letter: 'E' },
  legendary: { colour: '#1fae9d', pale: '#92e2d6', letter: 'L' },
  mythic: { colour: '#e0527f', pale: '#f6b2cb', letter: 'M' },
  error: { colour: '#1b1c22', pale: '#d9d4e4', letter: '' },
};
export const SLABS = ['#12b5c4', '#e8246c', '#23242c'] as const;

/** Fibres, a few specks, and edges browned by handling. */
export function paper(g: Pen2D, w: number, h: number, { base = '#f1ecdf', age = 0.5, seed = 3 } = {}): void {
  const roll = rng(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < (w * h) / 700; i++) {
    g.strokeStyle = roll() > 0.5 ? 'rgba(120,90,50,.05)' : 'rgba(255,255,255,.12)';
    const x = roll() * w, y = roll() * h, a = roll() * 6.3, l = 4 + roll() * 12;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 2, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  for (let i = 0; i < 14 * age; i++) {
    g.fillStyle = `rgba(130,90,40,${0.05 + roll() * 0.1})`;
    g.beginPath();
    g.arc(roll() * w, roll() * h, 1 + roll() * 3, 0, 7);
    g.fill();
  }
  for (const [x0, y0, x1, y1] of [[0, 0, w * 0.07, 0], [w, 0, w * 0.93, 0], [0, 0, 0, h * 0.09], [0, h, 0, h * 0.9]] as const) {
    const q = g.createLinearGradient(x0, y0, x1, y1);
    q.addColorStop(0, `rgba(150,104,48,${0.34 * age})`);
    q.addColorStop(1, 'rgba(150,104,48,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, w, h);
  }
}

/** Sets the font as large as `t` allows in `w`, from `px` down to `least`; the size it took. */
export function fitted(g: Pen2D, t: string, w: number, px: number, least = 30): number {
  let size = px;
  for (;;) {
    g.font = `700 ${size}px ${SERIF}`;
    if (g.measureText(t).width <= w || size - 2 <= least) return size;
    size -= 2;
  }
}

/** A name on one line, or on two broken where they come out most alike. */
export function inTwo(g: Pen2D, t: string, w: number, px: number): string[] {
  g.font = `700 ${px}px ${SERIF}`;
  if (g.measureText(t).width <= w || !t.includes(' ')) return [t];
  const words = t.split(' ');
  let best = [t], widest = Infinity;
  for (let i = 1; i < words.length; i++) {
    const two = [words.slice(0, i).join(' '), words.slice(i).join(' ')], wide = Math.max(...two.map((l) => g.measureText(l).width));
    if (wide < widest) {
      widest = wide;
      best = two;
    }
  }
  return best;
}

/** Runs words on from line to line; the height after the last. */
export function run(g: Pen2D, words: string, x: number, y: number, w: number, leading: number): number {
  let line = '';
  for (const word of words.split(' ')) {
    if (line && g.measureText(`${line} ${word}`).width > w) {
      g.fillText(line, x, y);
      line = word;
      y += leading;
    } else line = line ? `${line} ${word}` : word;
  }
  g.fillText(line, x, y);
  return y + leading;
}

/** Error has no letter: scraps of several, in the wrong colours and the wrong places, and squares that belong to nothing. */
export function mess(g: Pen2D, w: number, h: number, n: number): void {
  const roll = rng(n * 7919 + 3), unit = h / 16;
  g.clearRect(0, 0, w, h);
  g.textAlign = 'center';
  g.font = `${h * 1.05}px ${PIXEL}`;
  for (const [colour, off] of [['#19d3e0', -unit * 1.2], ['#ff2f7d', unit * 1.2], ['#fff6dc', 0]] as const)
    for (let y = 0; y < 16; ) {
      const tall = 2 + Math.floor(roll() * 4);
      g.save();
      g.beginPath();
      g.rect(0, y * unit, w, tall * unit);
      g.clip();
      g.fillStyle = colour;
      g.fillText('E3E#E%8&E?'[Math.floor(roll() * 10)]!, w / 2 + off + Math.round((roll() - 0.5) * 7) * unit, h * 0.82 + Math.round((roll() - 0.5) * 3) * unit);
      g.restore();
      y += tall;
    }
  for (let i = 0; i < 15; i++) {
    g.fillStyle = ['#19d3e0', '#ff2f7d', '#fff6dc', '#1b1c22', '#ffe25a'][Math.floor(roll() * 5)]!;
    g.fillRect(Math.floor((roll() * w) / unit) * unit, Math.floor(roll() * 16) * unit, unit * (1 + Math.floor(roll() * 4)), unit * (1 + Math.floor(roll() * 1.6)));
  }
}

let scrap: HTMLCanvasElement | null = null;
/** A rarity's key drawn flat, for paper. */
export function badge(g: Pen2D, rarity: ManualRarity, x: number, y: number, h: number): void {
  g.save();
  g.translate(x, y);
  if (rarity === 'error') {
    SLABS.forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(-h * 0.62 + [0.12, -0.13, 0.05][i]! * h, (-0.5 + i / 3) * h, h * 1.24, h / 3 + 0.5);
    });
    if (!scrap) {
      const s = sheet(160, 128);
      mess(s, 160, 128, 2);
      scrap = s.canvas;
    }
    g.imageSmoothingEnabled = false;
    g.drawImage(scrap, -h * 0.8, -h * 0.64, h * 1.6, h * 1.28);
  } else {
    g.fillStyle = RARITY[rarity].colour;
    g.beginPath();
    g.roundRect(-h * 0.6, -h / 2, h * 1.2, h, h * 0.14);
    g.fill();
    g.fillStyle = '#fff6dc';
    g.font = `${h * 1.12}px ${PIXEL}`;
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    g.fillText(RARITY[rarity].letter, 0, h * 0.33);
  }
  g.restore();
}

export type Picture = HTMLImageElement | HTMLCanvasElement;

const NOISE = '#%&@$!?0x/\\=~^';
export const garbled = (s: string, much: number, roll: Dice): string => [...s].map((c) => (c !== ' ' && roll() < much * 0.4 ? NOISE[Math.floor(roll() * NOISE.length)]! : c)).join('');

const tints = new WeakMap<Picture, Map<string, HTMLCanvasElement>>();
function tinted(src: Picture, colour: string): HTMLCanvasElement {
  let of = tints.get(src);
  if (!of) tints.set(src, (of = new Map()));
  let t = of.get(colour);
  if (!t) {
    const g = sheet(src.width, src.height);
    g.drawImage(src, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = colour;
    g.fillRect(0, 0, src.width, src.height);
    of.set(colour, (t = g.canvas));
  }
  return t;
}

/** Draws a picture torn by `much` (0 whole, 1 in pieces): slices slip, colours part, tiles land in the wrong place. `live`: it changes each time, so its colours are left alone. */
export function torn(g: Pen2D, src: Picture, x: number, y: number, w: number, h: number, much: number, seed: number, live = false): void {
  const roll = rng(seed), { width: W, height: H } = src, k = w / W;
  g.imageSmoothingEnabled = false;
  if (!much) {
    g.drawImage(src, x, y, w, h);
    return;
  }
  const hop = roll() < 0.25 * much ? (roll() - 0.5) * w * 0.35 : 0, apart = (2 + roll() * 5 * much) * k;
  if (!live) {
    g.globalAlpha = 0.8;
    g.drawImage(tinted(src, '#19d3e0'), x + hop - apart, y, w, h);
    g.drawImage(tinted(src, '#ff2f7d'), x + hop + apart, y, w, h);
    g.globalAlpha = 1;
  }
  for (let v = 0; v < H; ) {
    const s = Math.min(H - v, 2 + Math.floor(roll() * H * 0.14)), slip = roll() < 0.45 * much + 0.1 ? Math.round((roll() - 0.5) * W * 0.5 * much) * k : 0;
    if (roll() > 0.07 * much) g.drawImage(src, 0, v, W, s, x + hop + slip, y + v * k, w, s * k);
    v += s;
  }
  for (let i = 0; i < 5 * much; i++) {
    const s = Math.min(W, H, 6 + Math.floor(roll() * W * 0.14)), a = Math.floor(roll() * (W - s)), b = Math.floor(roll() * (H - s));
    g.drawImage(src, a, b, s, s, x + Math.round(roll() * (W - s)) * k, y + Math.round(roll() * (H - s)) * k, s * k * 1.5, s * k * 0.75);
  }
}

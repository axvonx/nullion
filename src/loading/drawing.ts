import type { Framing } from '../render/world3d/files';

/**
 * A room that draws itself: blueprint lines, then clay, then colour, then light, thing by thing. The pictures are taken
 * from the room's own 3D shapes (scripts/loading/), so each step lies exactly on the finished room.
 */
const BASE = `${import.meta.env.BASE_URL}loading/`;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
/** How long one step takes to cross one thing. */
const WIPE_MS = [450, 320, 320, 320] as const;

interface Thing { px: number[]; top: number; left: number; high: number; wide: number; done: [number, number, number, number]; /** Which part of each step of the load it stands for. */ from: number[]; to: number[] }

async function pixels(name: string): Promise<ImageData> {
  const i = new Image();
  i.src = BASE + name;
  await i.decode();
  const c = document.createElement('canvas');
  c.width = i.naturalWidth;
  c.height = i.naturalHeight;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(i, 0, 0);
  return g.getImageData(0, 0, c.width, c.height);
}

export class Drawing {
  readonly canvas = document.createElement('canvas');
  private things: Thing[] = [];
  private lines: Uint8ClampedArray | undefined;
  private readonly looks: (Uint8ClampedArray | undefined)[] = [];
  private image: ImageData | undefined;
  private g: CanvasRenderingContext2D | undefined;
  /** Whether its lines have arrived. */
  readonly begun: Promise<void>;
  /** Everything in it is lit. */
  finished = false;
  /** One of its pictures did not come: it can't be finished, and nothing waits for it. */
  broken = false;

  constructor(room: string, framing: Framing) {
    const name = (k: string) => `${room}-${framing}-${k}.webp`;
    const failed = (e: unknown) => {
      this.broken = true;
      console.error(e);
    };
    this.begun = pixels(name('map')).then((m) => this.lay(m));
    for (const [k, n] of ['clay', 'flat', 'light'].entries()) {
      // the lines first: they are what the player waits for
      this.begun.then(() => pixels(name(n))).then((p) => (this.looks[k + 1] = p.data)).catch(failed);
    }
  }

  private lay(m: ImageData) {
    const { width: w, height: h, data } = m;
    this.canvas.width = w;
    this.canvas.height = h;
    this.g = this.canvas.getContext('2d')!;
    this.image = this.g.createImageData(w, h);
    this.lines = data;
    const box: { t: number; b: number; l: number; r: number; px: number[] }[] = [];
    for (let i = 0; i < w * h; i++) {
      const b = (box[data[i * 4]! + 256 * data[i * 4 + 2]!] ??= { t: h, b: 0, l: w, r: 0, px: [] });
      const x = i % w;
      const y = (i / w) | 0;
      b.px.push(i);
      b.t = Math.min(b.t, y);
      b.b = Math.max(b.b, y);
      b.l = Math.min(b.l, x);
      b.r = Math.max(b.r, x);
    }
    this.things = box.filter(Boolean).map((b) => ({ px: b.px, top: b.t, left: b.l, high: Math.max(1, b.b - b.t), wide: Math.max(1, b.r - b.l), done: [0, 0, 0, 0], from: [], to: [] }));
    // a thing takes the share of a step that it takes of the picture (small ones a little more), so the drawing moves as long as the load does
    for (let k = 0; k < 4; k++) {
      const size = this.things.map((t) => 2 + Math.sqrt(k === 0 ? t.px.reduce((n, i) => n + (data[i * 4 + 1]! > 90 ? 1 : 0), 0) : t.px.length));
      const all = size.reduce((a, b) => a + b, 0);
      let sum = 0;
      for (const [i, t] of this.things.entries()) {
        t.from[k] = (sum / all) * 0.92;
        t.to[k] = Math.min(1, (sum + size[i]! * 2.5) / all);
        sum += size[i]!;
      }
    }
    for (const t of this.things) this.color(t);
    this.g.putImageData(this.image, 0, 0);
  }

  /** Go on for `dt` ms, up to where the load has come: the share of each of the four steps. Whether anything changed. */
  advance(steps: readonly [number, number, number, number], dt: number, still: boolean): boolean {
    if (!this.image) return false;
    let moved = false;
    let all = true;
    for (const t of this.things) {
      let on = false;
      for (let k = 0; k < 4; k++) {
        if (t.done[k]! >= 1) continue;
        all = false;
        const upTo = Math.min(1, (steps[k]! - t.from[k]!) / (t.to[k]! - t.from[k]!));
        if (upTo <= t.done[k]! || (still && upTo < 1) || (k > 0 && (t.done[k - 1]! < 1 || !this.looks[k]))) break;
        t.done[k] = still ? 1 : Math.min(upTo, t.done[k]! + dt / WIPE_MS[k]!);
        on = true;
      }
      if (on) this.color(t);
      moved ||= on;
    }
    if (moved) this.g!.putImageData(this.image, 0, 0);
    this.finished = all;
    return moved;
  }

  private color(t: Thing) {
    const { width: w } = this.image!;
    const D = this.image!.data;
    const L = this.lines!;
    const v = t.done;
    for (const i of t.px) {
      const x = i % w;
      const y = (i / w) | 0;
      const p = i * 4;
      const by = BAYER[(y & 3) * 4 + (x & 3)]!;
      const up = 1 - (y - t.top) / t.high;
      const across = (x - t.left) / t.wide;
      const fold = x % 24 === 0 || y % 24 === 0;
      let r = fold ? 24 : 16;
      let g = fold ? 56 : 42;
      let b = fold ? 112 : 92;
      if (v[0] > 0 && L[p + 1]! > 90 && across * 0.85 + by * 0.15 < v[0]) {
        const wet = v[0] < 1 && across > v[0] - 0.12;
        r = wet ? 255 : 214;
        g = wet ? 255 : 232;
        b = 255;
      }
      for (let k = 1; k < 4 && v[k]! > 0; k++) {
        const S = this.looks[k]!;
        const f = v[k]! * 1.25 - (k === 3 ? across : up);
        if (f > by * 0.25) {
          r = S[p]!;
          g = S[p + 1]!;
          b = S[p + 2]!;
        } else if (f > 0 && k < 3) {
          r = 255;
          g = k === 1 ? 244 : 226;
          b = k === 1 ? 214 : 90;
        } else break;
      }
      D[p] = r;
      D[p + 1] = g;
      D[p + 2] = b;
      D[p + 3] = 255;
    }
  }

  paint(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
    if (!this.image) return;
    g.imageSmoothingEnabled = false;
    g.drawImage(this.canvas, x, y, w, h);
  }
}

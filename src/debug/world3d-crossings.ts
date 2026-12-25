import type { LayerId } from '../core/layers';

/**
 * Ways for one 3D room to give way to the next (`?world=3d&dive=<name>`; owner, 2026-12-24: "propose different formats
 * for the dive, different transitions"). Prototypes to choose from by eye: each paints one moment of the crossing from
 * the two rooms' pictures. `pair`: made for these two neighbours only; elsewhere the plain drop plays.
 */
export interface Cross {
  ctx: CanvasRenderingContext2D;
  /** The room being left (a still) and the one arriving (alive), both w x h, placed at x, y when at rest. */
  a: HTMLCanvasElement;
  b: HTMLCanvasElement;
  x: number;
  y: number;
  w: number;
  h: number;
  W: number;
  H: number;
  /** Progress, 0 to 1, steady; a fall through several rooms does not slow down between them. */
  t: number;
  /** The first and the last room change of this dive: where to pick up speed, where to come to rest. */
  first: boolean;
  last: boolean;
}
export interface Crossing {
  pair?: readonly [LayerId, LayerId];
  /** Speed against the plain drop. */
  pace: number;
  draw(c: Cross): void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => { const k = clamp01(v); return k * k * (3 - 2 * k); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const part = (t: number, from: number, to: number) => clamp01((t - from) / (to - from));
const rnd = (n: number) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
/** From 0 to 1, starting at rest only on the first change and ending at rest only on the last. */
const travel = (c: Cross) => {
  const { t } = c;
  const s0 = c.first ? 0 : 1;
  const s1 = c.last ? 0 : 1;
  return (t ** 3 - 2 * t * t + t) * s0 + (3 * t * t - 2 * t ** 3) + (t ** 3 - t * t) * s1;
};

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/** Sixteen see-through steps of the game's dither, as fills: step k covers k of 16 pixels. */
const steps = new Map<string, CanvasPattern[]>();
function ditherFill(ctx: CanvasRenderingContext2D, colour: string, share: number): CanvasPattern | null {
  const k = Math.round(clamp01(share) * 16);
  if (k === 0) return null;
  let l = steps.get(colour);
  if (!l) {
    l = Array.from({ length: 17 }, (_, n) => {
      const c = document.createElement('canvas');
      c.width = c.height = 4;
      const g = c.getContext('2d')!;
      g.fillStyle = colour;
      BAYER.forEach((v, i) => { if (v < n) g.fillRect(i & 3, i >> 2, 1, 1); });
      return ctx.createPattern(c, 'repeat')!;
    });
    steps.set(colour, l);
  }
  return l[k]!;
}
const layers = new Map<string, HTMLCanvasElement>();
function scratch(name: string, w: number, h: number): CanvasRenderingContext2D {
  let c = layers.get(name);
  if (!c) layers.set(name, (c = document.createElement('canvas')));
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  const g = c.getContext('2d')!;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, w, h);
  g.imageSmoothingEnabled = false;
  return g;
}
/** Rub out rows y0..y1 of `g` in dither, from nothing at y0 to everything at y1 (either may be the higher one). */
function rubOut(g: CanvasRenderingContext2D, y0: number, y1: number) {
  g.globalCompositeOperation = 'destination-out';
  const d = Math.sign(y1 - y0) || 1;
  const n = Math.abs(y1 - y0);
  for (let i = 0; i < n; i++) {
    const f = ditherFill(g, '#000', (i + 1) / n);
    if (!f) continue;
    g.fillStyle = f;
    g.fillRect(0, y0 + i * d, g.canvas.width, 1);
  }
  g.globalCompositeOperation = 'source-over';
}
const average = new WeakMap<HTMLCanvasElement, Map<string, string>>();
/** The usual colour of some rows of a room (looked up once per room). */
function rowColour(pic: HTMLCanvasElement, from: number, to: number, x0 = 0, x1 = 1, dim = 1): string {
  const key = `${from} ${to} ${x0} ${x1} ${dim}`;
  let m = average.get(pic);
  if (!m) average.set(pic, (m = new Map()));
  let v = m.get(key);
  if (!v) {
    const X = Math.floor(pic.width * x0);
    const Y = Math.floor(pic.height * from);
    const d = pic.getContext('2d')!.getImageData(X, Y, Math.max(1, Math.floor(pic.width * (x1 - x0))), Math.max(1, Math.floor(pic.height * (to - from)))).data;
    const s = [0, 0, 0];
    for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) s[k]! += d[i + k]!;
    m.set(key, (v = `rgb(${s.map((q) => Math.round((q / (d.length / 4)) * dim)).join(',')})`));
  }
  return v;
}

/** One picture above the other and the camera scrolls down; the seam between them is dithered. */
const drop: Crossing = {
  pace: 1,
  draw(c) {
    const lap = Math.round(c.H * 0.3);
    const go = c.h - lap;
    const up = Math.round(go * travel(c));
    c.ctx.drawImage(c.a, c.x, c.y - up);
    const g = scratch('b', c.w, c.h);
    g.drawImage(c.b, 0, 0);
    rubOut(g, lap, 0);
    c.ctx.drawImage(g.canvas, c.x, c.y - up + go);
  },
};

/** The same scroll, but the rooms are storeys of one building: a thick cut-through floor, with a shaft for the cursor. */
const slabs = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
function slab(c: Cross): HTMLCanvasElement {
  const known = slabs.get(c.b);
  if (known) return known;
  const S = Math.round(c.H * 0.62);
  const out = document.createElement('canvas');
  out.width = c.w;
  out.height = S;
  const g = out.getContext('2d')!;
  const top = rowColour(c.a, 0.9, 1, 0, 1, 1.9);
  const topDark = rowColour(c.a, 0.9, 1, 0, 1, 0.8);
  const low = rowColour(c.b, 0, 0.12, 0, 1, 2);
  const lowDark = rowColour(c.b, 0, 0.12, 0, 1, 0.9);
  const course = 14;
  for (let y = 0; y < S; y += course) {
    const down = y / S;
    const off = rnd(y) * 40;
    for (let x = -off; x < c.w; ) {
      const wide = 18 + Math.floor(rnd(x + y * 7) * 26);
      const X = Math.round(x);
      const lower = rnd(X * 3 + y) < down;
      g.fillStyle = lower ? lowDark : topDark;
      g.fillRect(X, y, wide, course);
      const f = ditherFill(g, lower ? low : top, 0.35 + rnd(X + y * 3) * 0.6);
      if (f) {
        g.fillStyle = f;
        g.fillRect(X + 1, y + 1, wide - 2, course - 3);
      }
      x += wide;
    }
  }
  // pipes and cables run down through it
  for (let i = 0; i < 7; i++) {
    const X = Math.round(c.w * (0.06 + 0.14 * i + rnd(i) * 0.05));
    if (Math.abs(X - c.w / 2) < 40) continue;
    const t = 7 + Math.floor(rnd(i + 9) * 7);
    g.fillStyle = '#08080c';
    g.fillRect(X - 1, 0, t + 2, S);
    g.fillStyle = i % 2 ? '#8c4a2c' : '#56606e';
    g.fillRect(X, 0, t, S);
    g.fillStyle = i % 2 ? '#d98a55' : '#a3b0bf';
    g.fillRect(X + 1, 0, 2, S);
    for (let y = 10 + Math.floor(rnd(i + 3) * 30); y < S; y += 52) { // collars
      g.fillStyle = '#08080c';
      g.fillRect(X - 3, y, t + 6, 8);
      g.fillStyle = i % 2 ? '#b5683f' : '#7b8796';
      g.fillRect(X - 2, y + 1, t + 4, 6);
    }
  }
  // the edges of the two rooms' floors and ceilings
  g.fillStyle = '#050508';
  g.fillRect(0, 0, c.w, 9);
  g.fillRect(0, S - 10, c.w, 10);
  for (let x = 0; x < c.w; x += 34) { // joists above, beams below
    g.fillStyle = top;
    g.fillRect(x, 2, 32, 5);
    g.fillStyle = low;
    g.fillRect(x + 12, S - 8, 32, 5);
  }
  // the shaft: straight, dark, with rungs
  const half = 32;
  const m = Math.round(c.w / 2);
  g.fillStyle = '#08080c';
  g.fillRect(m - half, 0, half * 2, S);
  g.fillStyle = top;
  g.fillRect(m - half - 3, 0, 3, S);
  g.fillRect(m + half, 0, 3, S);
  for (let y = 6; y < S; y += 9) g.fillRect(m + half - 9, y, 9, 2);
  // light from the room below
  for (let y = Math.round(S * 0.4); y < S; y++) {
    const f = ditherFill(g, '#ffd98a', ((y - S * 0.4) / (S * 0.6)) * 0.4);
    if (!f) continue;
    g.fillStyle = f;
    g.fillRect(m - half, y, half * 2, 1);
  }
  slabs.set(c.b, out);
  return out;
}
const floors: Crossing = {
  pace: 0.85,
  draw(c) {
    const s = slab(c);
    const up = Math.round((c.h + s.height) * travel(c));
    c.ctx.drawImage(c.a, c.x, c.y - up);
    c.ctx.drawImage(s, c.x, c.y - up + c.h);
    c.ctx.drawImage(c.b, c.x, c.y - up + c.h + s.height);
  },
};

/** The room swaps out page by page: tiles flip like a departure board, from the bottom up. */
const pages: Crossing = {
  pace: 0.8,
  draw(c) {
    const N = 20;
    const s = Math.ceil(c.W / N);
    const rows = Math.ceil(c.H / s);
    const up = Math.round(c.H * 0.1);
    const ya = c.y - Math.round(up * smooth(c.t));
    const yb = c.y + up - Math.round(up * smooth(c.t));
    c.ctx.drawImage(c.a, c.x, ya);
    for (let r = 0; r < rows; r++) for (let q = 0; q < N; q++) {
      const start = (1 - (r + 1) / rows) * 0.55 + rnd(r * N + q) * 0.22;
      const k = part(c.t, start, start + 0.2);
      if (k === 0) continue;
      const X = q * s;
      const Y = r * s;
      const pic = k < 0.5 ? c.a : c.b;
      const py = k < 0.5 ? ya : yb;
      const tall = Math.max(1, Math.round(s * Math.abs(1 - 2 * k)));
      const sy = Math.max(0, Math.min(c.h - s, Y - py));
      c.ctx.fillStyle = '#050508';
      c.ctx.fillRect(X, Y, s, s);
      c.ctx.imageSmoothingEnabled = false;
      c.ctx.drawImage(pic, X - c.x, sy, s, s, X, Y + ((s - tall) >> 1), s, tall);
      if (k < 1) {
        c.ctx.fillStyle = '#e8e4d8';
        c.ctx.fillRect(X, Y + ((s - tall) >> 1), s, 1);
      }
    }
  },
};

/** Doom's melt turned over: the old room rushes up past the eye in strips, each at its own speed. */
const strips: Crossing = {
  pace: 0.95,
  draw(c) {
    const wide = 6;
    const n = Math.ceil(c.w / wide);
    const rise = Math.round(c.H * 0.22 * (1 - smooth(c.t)));
    c.ctx.drawImage(c.b, c.x, c.y + rise);
    if (rise > 0) c.ctx.drawImage(c.b, 0, c.h - 1, c.w, 1, c.x, c.y + c.h + rise - 1, c.w, 1);
    let wait = 0.2;
    for (let i = 0; i < n; i++) {
      wait = Math.max(0, Math.min(0.42, wait + (rnd(i) - 0.5) * 0.13));
      const k = part(c.t, wait, wait + 0.55);
      const up = Math.round(c.h * 1.05 * k * k);
      if (up >= c.h) continue;
      // speed draws the strip out
      c.ctx.drawImage(c.a, i * wide, 0, wide, c.h, c.x + i * wide, c.y - up, wide, c.h + Math.round(c.h * 0.12 * k));
    }
  },
};

/** Each room holds the next: it waits, tiny, inside the cursor's brackets, and the eye falls into it. */
const nested: Crossing = {
  pace: 0.8,
  draw(c) {
    const e = c.t * c.t * (1.7 - 0.7 * c.t);
    const cx = Math.round(c.W / 2);
    const cy = Math.round(c.H * lerp(0.45, 0.5, e));
    const small = 0.05;
    const s = small * (1 / small) ** e; // steady zoom
    const wide = Math.round(c.w * s);
    const tall = Math.round(c.h * s);
    const big = Math.min(5, s / small) ** 0.7;
    const { ctx } = c;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(c.a, Math.round(cx - c.w * 0.5 * big), Math.round(cy - (cy - c.y) * big), Math.round(c.w * big), Math.round(c.h * big));
    const X = lerp(cx - wide / 2, c.x, e ** 4);
    const Y = lerp(cy - tall / 2, c.y, e ** 4);
    ctx.fillStyle = '#050508';
    const rim = Math.round(3 + 5 * s);
    if (s < 0.98) ctx.fillRect(Math.round(X) - rim, Math.round(Y) - rim, wide + rim * 2, tall + rim * 2);
    ctx.drawImage(c.b, Math.round(X), Math.round(Y), wide, tall);
    // the cursor's brackets are the frame
    if (s < 0.9) {
      ctx.fillStyle = '#ffb000';
      const l = Math.max(4, Math.round(wide * 0.16));
      const q = Math.max(1, Math.round(1 + 3 * s));
      for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]] as const) {
        const px = Math.round(X) - rim + sx * (wide + rim * 2);
        const py = Math.round(Y) - rim + sy * (tall + rim * 2);
        ctx.fillRect(sx ? px - l : px, sy ? py - q : py, l, q);
        ctx.fillRect(sx ? px - q : px, sy ? py - l : py, q, l);
      }
    }
  },
};

/** Libraries to Userspace: there is no floor. The hall ends in the night sky over the city, loose pages falling too. */
const sky: Crossing = {
  pair: ['libraries', 'userspace'],
  pace: 0.72,
  draw(c) {
    const { ctx, W, H } = c;
    const open = Math.round(H * 1.15);
    const lap = Math.round(H * 0.35);
    const all = c.h + open;
    const up = Math.round(all * travel(c));
    const night = rowColour(c.b, 0.02, 0.1, 0.72, 0.84);
    ctx.fillStyle = night;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 110; i++) { // far off, so they pass slowly
      const sy = rnd(i + 300) * H * 1.7 - up * 0.32 + H * 0.1;
      ctx.fillStyle = i % 5 ? '#cdd6f2' : '#ffe9a8';
      const z = i % 9 ? 1 : 2;
      ctx.fillRect(Math.round(rnd(i) * W), Math.round(sy), z, z);
    }
    const a = scratch('a', c.w, c.h);
    a.drawImage(c.a, 0, 0);
    rubOut(a, c.h - lap, c.h);
    const b = scratch('b', c.w, c.h);
    b.drawImage(c.b, 0, 0);
    rubOut(b, Math.round(lap * 0.8), 0);
    ctx.drawImage(b.canvas, c.x, c.y - up + all);
    // a bank of cloud over the roofs, near, so it passes quickly
    const cloudY = c.y - up * 1.12 + all * 1.12 - H * 0.12;
    for (let i = 0; i < 46; i++) {
      const X = rnd(i + 40) * W * 1.2 - W * 0.1;
      const r = 16 + rnd(i + 80) * 34;
      const Y = cloudY + (rnd(i + 120) - 0.5) * H * 0.34;
      for (let y = -r * 0.5; y < r * 0.5; y++) {
        const half = Math.sqrt(1 - (y / (r * 0.5)) ** 2) * r;
        const f = ditherFill(ctx, y < -r * 0.12 ? '#8f9cc9' : '#4a5488', 0.35 + 0.45 * (1 - Math.abs(y) / r));
        if (!f) continue;
        ctx.fillStyle = f;
        ctx.fillRect(Math.round(X - half), Math.round(Y + y), Math.round(half * 2), 1);
      }
    }
    ctx.drawImage(a.canvas, c.x, c.y - up);
    // pages come loose and fall beside the cursor, a little slower than it does
    const show = part(c.t, 0.12, 0.3) * (1 - part(c.t, 0.8, 0.97));
    for (let i = 0; i < 26 * show; i++) {
      const X = rnd(i + 500) * W + Math.sin(c.t * 9 + i) * 14;
      const Y = ((rnd(i + 540) * 1.6 + 1.2 - c.t * (1.3 + rnd(i + 570) * 0.9)) * H) % (H * 1.6);
      const turn = Math.abs(Math.sin(c.t * 14 + i * 1.7));
      const pw = Math.max(2, Math.round(11 * turn));
      ctx.fillStyle = '#efe3c2';
      ctx.fillRect(Math.round(X - pw / 2), Math.round(Y), pw, 13);
      if (pw > 6) {
        ctx.fillStyle = '#8a6a48';
        for (let l = 3; l < 11; l += 3) ctx.fillRect(Math.round(X - pw / 2) + 2, Math.round(Y) + l, pw - 4, 1);
      }
    }
  },
};

/** Userspace to Kernel: iron doors shut on the street. For a beat there is only the door; then the other side. */
const doors = new Map<string, HTMLCanvasElement>();
function door(W: number, H: number, upper: boolean): HTMLCanvasElement {
  const key = `${W} ${H} ${upper}`;
  const known = doors.get(key);
  if (known) return known;
  const out = document.createElement('canvas');
  out.width = W;
  out.height = H;
  const g = out.getContext('2d')!;
  g.fillStyle = '#2b2a33';
  g.fillRect(0, 0, W, H);
  const pw = Math.round(W / 6);
  const ph = Math.round(H / 2);
  for (let y = 0; y < 2; y++) for (let x = 0; x < 6; x++) {
    const X = x * pw;
    const Y = y * ph;
    const f = ditherFill(g, '#45434f', 0.35 + rnd(x + y * 6 + (upper ? 0 : 20)) * 0.45);
    if (f) { g.fillStyle = f; g.fillRect(X + 1, Y + 1, pw - 2, ph - 2); }
    g.fillStyle = '#5f5c6b';
    g.fillRect(X + 1, Y + 1, pw - 2, 1);
    g.fillStyle = '#15141a';
    g.fillRect(X, Y, 1, ph);
    g.fillRect(X, Y + ph - 1, pw, 1);
    for (const [rx, ry] of [[6, 6], [pw - 8, 6], [6, ph - 9], [pw - 8, ph - 9]] as const) {
      g.fillStyle = '#7d7988';
      g.fillRect(X + rx, Y + ry, 3, 3);
      g.fillStyle = '#15141a';
      g.fillRect(X + rx + 1, Y + ry + 3, 3, 1);
    }
  }
  // rust runs
  for (let i = 0; i < 40; i++) {
    const f = ditherFill(g, '#7a3a22', 0.5);
    if (!f) continue;
    g.fillStyle = f;
    g.fillRect(Math.floor(rnd(i + 5) * W), Math.floor(rnd(i + 50) * H * 0.7), 1 + (i % 3), 8 + Math.floor(rnd(i + 90) * 30));
  }
  // the lip where the halves meet
  const lip = 12;
  const y0 = upper ? H - lip : 0;
  for (let x = 0; x < W; x++) for (let y = 0; y < lip; y++) {
    g.fillStyle = ((x + (upper ? y : lip - y)) >> 3) % 2 ? '#d99a1c' : '#17151a';
    g.fillRect(x, y0 + y, 1, 1);
  }
  g.fillStyle = '#0a090c';
  g.fillRect(0, upper ? H - 1 : 0, W, 1);
  doors.set(key, out);
  return out;
}
const gate: Crossing = {
  pair: ['userspace', 'kernel'],
  pace: 0.6,
  draw(c) {
    const { ctx, W, H, t } = c;
    const half = Math.ceil(H / 2);
    const shut = part(t, 0.12, 0.34) ** 2;
    const open = smooth(part(t, 0.6, 0.95));
    const near = shut - open;
    const drift = Math.round(H * 0.14);
    if (t < 0.5) ctx.drawImage(c.a, c.x, c.y - Math.round(drift * smooth(t / 0.4)));
    else ctx.drawImage(c.b, c.x, c.y + Math.round(drift * (1 - smooth(part(t, 0.58, 1)))));
    if (t >= 0.5 && open < 1) { // below the picture while it still rises
      const bottom = c.y + c.h + Math.round(drift * (1 - smooth(part(t, 0.58, 1))));
      if (bottom < H) { ctx.fillStyle = '#050508'; ctx.fillRect(0, bottom, W, H - bottom); }
    }
    const hit = t > 0.34 && t < 0.42 ? Math.round(Math.sin((t - 0.34) * 160) * 3) : 0;
    const inset = Math.round(half * (1 - near));
    ctx.drawImage(door(W, half, true), 0, -inset + hit);
    ctx.drawImage(door(W, half, false), 0, H - half + inset + hit);
    // three lamps for the rings, going out one by one: 3, 2, 1, and 0 is lit
    if (near > 0.98) for (let i = 0; i < 4; i++) {
      const X = Math.round(W / 2 + (i - 1.5) * 26) - 6;
      const Y = Math.round(H * 0.33) + hit;
      const lit = i === Math.min(3, Math.floor(part(t, 0.36, 0.56) * 4));
      ctx.fillStyle = '#0a090c';
      ctx.fillRect(X - 2, Y - 2, 16, 16);
      ctx.fillStyle = lit ? (i === 3 ? '#ff5a3c' : '#ffd36a') : '#3a3640';
      ctx.fillRect(X, Y, 12, 12);
      if (lit) { ctx.fillStyle = '#fff4d8'; ctx.fillRect(X + 2, Y + 2, 4, 4); }
    }
  },
};

/** Kernel to Drivers: the eye goes into the turning wheel, and comes out of the next room's gear, still turning. */
const wheel: Crossing = {
  pair: ['kernel', 'drivers'],
  pace: 0.65,
  draw(c) {
    const { ctx, W, H, t } = c;
    const u = c.w / 532; // measured on the 532-wide picture
    const from = { x: c.x + 440 * u, y: c.y + 138 * u, r: 84 * u };
    const to = { x: c.x + 268 * u, y: c.y + 110 * u, r: 60 * u };
    const most = Math.hypot(W, H) * 0.42;
    const inn = part(t, 0, 0.5) ** 1.8;
    const out = 1 - (1 - part(t, 0.5, 1)) ** 2.2;
    const turn = 5.2 * (3 * t * t - 2 * t ** 3); // both wheels share one turn
    const mix = part(t, 0.42, 0.58);
    const paint = (g: CanvasRenderingContext2D, pic: HTMLCanvasElement, w: typeof from, k: number, angle: number) => {
      const R = w.r * (most / w.r) ** k;
      const s = R / w.r;
      const X = lerp(w.x, W / 2, k);
      const Y = lerp(w.y, H * 0.46, k);
      g.imageSmoothingEnabled = false;
      g.drawImage(pic, Math.round(X - (w.x - c.x) * s), Math.round(Y - (w.y - c.y) * s), Math.round(c.w * s), Math.round(c.h * s));
      g.save();
      g.beginPath();
      g.arc(X, Y, R, 0, 7);
      g.clip();
      g.translate(X, Y);
      g.rotate(angle);
      g.drawImage(pic, -(w.x - c.x) * s, -(w.y - c.y) * s, c.w * s, c.h * s);
      g.restore();
    };
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, W, H);
    if (mix < 1) paint(ctx, c.a, from, inn, turn);
    if (mix > 0) {
      const g = scratch('w', W, H);
      paint(g, c.b, to, 1 - out, turn - 5.2);
      if (mix < 1) {
        g.globalCompositeOperation = 'destination-in';
        g.fillStyle = ditherFill(g, '#000', mix) ?? 'rgba(0,0,0,0)';
        g.fillRect(0, 0, W, H);
      }
      ctx.drawImage(g.canvas, 0, 0);
    }
  },
};

export const CROSSINGS = { drop, floors, pages, strips, nested, sky, gate, wheel } as const;
export type CrossingName = keyof typeof CROSSINGS;

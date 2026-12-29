import { enforce } from '#src/core/enforce';
import { roomX, roomY, type Plan } from './layout';
import { mixRgb, rgbOf, scaleRgb, type Rgb } from '#src/math/color';
import { hashPair } from '#src/math/hash';
import { fbm, valueNoise, weave } from '#src/math/noise';
import { clamp01, lerp, softRamp } from '#src/math/scalar';

/**
 * The big house, painted pixel by pixel: the little one that hangs from the panel seen close, drawn the way the game's
 * rooms are (forms, light, texture, then grain and the woven dither). No page code, so a worker can do it.
 * The studies it was drawn from, and what each gave: design/way-back/README.md.
 */
export interface Painted {
  readonly w: number;
  readonly h: number;
  /** RGBA, row by row. */
  readonly data: Uint8ClampedArray<ArrayBuffer>;
  /** Where the first room's corner is in the picture. */
  readonly x0: number;
  readonly y0: number;
  /** The ridge's row, and where the smoke comes out. */
  readonly ridge: number;
  readonly smoke: { readonly x: number; readonly y: number };
  /** Pixels here to a pixel of the little house: the smoke is as big as the house is. */
  readonly scale: number;
}

const DUSK = ['#131a30', '#1c2440', '#2c2e50', '#4a3a5c', '#7a4a5a', '#b06a50', '#dc9a5c'].map(rgbOf);
const INK = rgbOf('#1d1216');
/** Shades of the finished picture, each channel. */
const SHADES = 20;

type Draw = (x: number, y: number) => void;

/**
 * `tints`: the colour of each room, from the top. `ground`: the first room below the grass; as many as there are rooms
 * if none is.
 */
export function paintHouse(plan: Plan, tints: readonly string[], ground: number): Painted {
  const N = tints.length;
  enforce(N > 0 && ground >= 0 && ground <= N, `house: ${N} rooms, ${ground} of them above ground`);
  const wide = !plan.upright;
  const { vw: VW, vh, rw, rh, shaft, gap, wall, over, frieze } = plan;
  const W = 2 * rw + shaft;
  const X0 = Math.round((VW - W) / 2);
  const SKY = Math.round(vh * (wide ? 1.32 : 1.05));
  const step = rh / 2 + gap;
  const rx = (i: number) => X0 + roomX(plan, i);
  const ry = (i: number) => SKY + roomY(plan, i);
  const lastY = ry(N - 1) + rh;
  const Hh = lastY + Math.round(vh * 0.6);
  const GY = Math.round(ry(ground) - gap * 0.62);
  const L = X0 - wall;
  const R = X0 + W + wall;
  const cx = VW / 2;
  const half = R - cx + over;
  /** Pixels to one of the little house's. */
  const S = half / 19.5;
  const eave = SKY - frieze;
  const ridge = eave - 13 * S;
  /** Details keep about the same size on the phone's smaller house. */
  const D = wide ? 1 : 0.55;
  const F = new Float32Array(VW * Hh * 3);

  // ---- brushes
  const put = (x: number, y: number, c: Rgb, k = 1) => {
    if (x < 0 || y < 0 || x >= VW || y >= Hh) return;
    const p = ((y | 0) * VW + (x | 0)) * 3;
    F[p]! += (c[0] - F[p]!) * k;
    F[p + 1]! += (c[1] - F[p + 1]!) * k;
    F[p + 2]! += (c[2] - F[p + 2]!) * k;
  };
  const darken = (x: number, y: number, m: number) => {
    if (x < 0 || y < 0 || x >= VW || y >= Hh) return;
    const p = ((y | 0) * VW + (x | 0)) * 3;
    F[p]! *= m;
    F[p + 1]! *= m;
    F[p + 2]! *= m;
  };
  const area = (x0: number, y0: number, x1: number, y1: number, fn: Draw) => {
    for (let y = Math.max(0, Math.round(y0)); y < Math.min(Hh, y1); y++) for (let x = Math.max(0, Math.round(x0)); x < Math.min(VW, x1); x++) fn(x, y);
  };
  /** A painted block: grain in it, lighter up and left, darker down and right. */
  const block = (X: number, Y: number, w0: number, h0: number, colour: string | Rgb, grain = 1) => {
    const c = typeof colour === 'string' ? rgbOf(colour) : colour;
    const [x0, y0, w, h] = [Math.round(X), Math.round(Y), Math.round(w0), Math.round(h0)];
    area(x0, y0, x0 + w, y0 + h, (x, y) => {
      const lit = (x - x0 < 1 || y - y0 < 1 ? 0.2 : 0) - (x0 + w - x <= 1 || y0 + h - y <= 1 ? 0.24 : 0) + 0.1 * (0.5 - (y - y0) / h);
      put(x, y, scaleRgb(c, 1 + lit + grain * (fbm(x / 5, y / 4, 31) - 0.5) * 0.34));
    });
  };
  const outline = (x0: number, y0: number, w: number, h: number, e = 1) =>
    area(x0 - e, y0 - e, x0 + w + e, y0 + h + e, (x, y) => {
      if (x < x0 || y < y0 || x >= x0 + w || y >= y0 + h) put(x, y, INK, 0.86);
    });
  const lamps: { x: number; y: number; r: number; c: Rgb; k: number }[] = [];
  const lamp = (x: number, y: number, r: number, c: string, k: number) => lamps.push({ x, y, r, c: rgbOf(c), k });

  // ---- outside: dusk, a haze of cloud, stars, two rows of hills with trees on them
  for (let y = 0; y < GY + 12; y++) {
    const f = clamp01(1 - (GY - y) / (vh * 1.5)) * (DUSK.length - 1);
    const k = Math.min(DUSK.length - 2, Math.floor(f));
    const base = mixRgb(DUSK[k]!, DUSK[k + 1]!, f - k);
    const low = softRamp(0.1, 0.6, y / GY);
    for (let x = 0; x < VW; x++) {
      const haze = softRamp(0.5, 0.76, fbm(x / 70 + 9, y / 13, 41)) * 0.5 * low;
      put(x, y, haze > 0 ? mixRgb(base, [214, 140, 116], haze * 0.55) : base);
    }
  }
  for (let n = 0; n < VW * 0.3; n++) put(hashPair(n, 1) * VW, hashPair(n, 2) * SKY * 0.8, hashPair(n, 3) > 0.7 ? [255, 244, 216] : [143, 148, 184], 0.9);
  for (const { base, amp, colour, seed } of [
    { base: GY - 26 * D, amp: 30 * D, colour: rgbOf('#5f3f50'), seed: 1 },
    { base: GY - 8 * D, amp: 22 * D, colour: rgbOf('#382a3c'), seed: 4 },
  ]) {
    for (let x = 0; x < VW; x++) {
      const trees = (valueNoise(x / 3.1, seed) * 7 + valueNoise(x / 1.3, seed + 2) * 4) * D * softRamp(0.35, 0.6, valueNoise(x / 26, seed + 5));
      const y0 = base - amp * (0.5 + 0.5 * Math.sin(x / (47 * D) + seed) + 0.25 * Math.sin(x / (17 * D) + seed * 3)) - trees;
      for (let y = Math.round(y0); y < GY + 12; y++) put(x, y, mixRgb(colour, [150, 92, 88], 0.22 * softRamp(0, 30, y - y0)));
    }
  }

  // ---- the rock: round stones packed together in the little one's tones, sinking into the dark, and the open air under it
  /** How far a point is outside the rock's ragged underside. */
  const under = (x: number, y: number) => {
    const f = (y - lastY - 10 * D) / (vh * 0.36);
    const width = VW * 0.62 * Math.sqrt(Math.max(0, 1 - f)) * (f > 1 ? 0 : 1);
    return Math.abs(x - cx) - width - (valueNoise(y / (15 * D), x < cx ? 1 : 2, 191) - 0.5) * 34 * D - (valueNoise(x / (11 * D), 3, 192) - 0.5) * 60 * D * softRamp(0.3, 1, f) + (f > 1 ? 99 : 0);
  };
  for (let y = Math.max(GY, lastY - 40); y < Hh; y++) {
    const f = (y - lastY) / (Hh - lastY);
    const deep = mixRgb([58, 44, 72], [20, 22, 44], softRamp(0, 1, f));
    for (let x = 0; x < VW; x++) {
      put(x, y, mixRgb(deep, [120, 84, 96], softRamp(0.5, 0.78, fbm(x / 70 + 3, y / 13, 43)) * 0.35));
      if (hashPair(x, y + 77) > 0.9988) put(x, y, [190, 184, 200]);
    }
  }
  const cw = 34 * D;
  const ch = 24 * D;
  const stones = [rgbOf('#574550'), rgbOf('#40323d'), rgbOf('#33283a')] as const;
  const depths = rgbOf('#0f0d18');
  for (let y = GY; y < Hh; y++) {
    const dark = 0.1 + 0.68 * clamp01((y - GY) / (step * Math.max(9, N * 0.8)));
    for (let x = 0; x < VW; x++) {
      const out = y > lastY - 30 ? under(x, y) : -99;
      if (out > 2 * D) continue;
      if (out > 0) {
        put(x, y, INK, 0.86);
        continue;
      }
      const wx = x + (valueNoise(x / 9, y / 9, 51) - 0.5) * 9 * D;
      const wy = y + (valueNoise(x / 8, y / 8, 52) - 0.5) * 8 * D;
      const a = Math.floor(wx / cw);
      const b = Math.floor(wy / ch);
      let [d1, d2, id, dx, dy] = [9, 9, 0, 0, 0];
      for (let j = -1; j < 2; j++)
        for (let i = -1; i < 2; i++) {
          const u = a + i;
          const v = b + j;
          const ex = wx / cw - (u + 0.2 + 0.6 * hashPair(u, v + 700));
          const ey = wy / ch - (v + 0.2 + 0.6 * hashPair(u + 300, v));
          const d = (ex * ex + ey * ey) / (0.45 + 1.25 * hashPair(u + 41, v + 83));
          if (d < d1) {
            d2 = d1;
            d1 = d;
            id = hashPair(u + 17, v + 29);
            dx = ex;
            dy = ey;
          } else if (d < d2) d2 = d;
        }
      const crack = softRamp(0.02, 0.2, Math.sqrt(d2) - Math.sqrt(d1));
      let m = (0.8 + 0.2 * id) * (1 - (dx + dy * 1.4) * 0.3) * (0.5 + 0.5 * crack);
      if (out > -14 * D) m *= 1 - 0.4 * (1 + out / (14 * D));
      m *= 0.8 + 0.4 * fbm(x / 4, y / 4, 53);
      put(x, y, mixRgb(scaleRgb(stones[id > 0.66 ? 0 : id > 0.33 ? 1 : 2], m), depths, dark));
    }
  }

  // ---- the wall: a few wide boards, each its own piece of wood
  const board = Math.max(6, S * 1.25);
  const wood = rgbOf('#94683f');
  const woodLight = rgbOf('#b98650');
  const woodDark = rgbOf('#5c3d2a');
  const plank = (x: number, y: number, y0: number, seed: number): Rgb => {
    const v = (y - y0) / board;
    const j = Math.floor(v);
    const fy = v - j;
    const u = hashPair(j, seed);
    const knot = Math.hypot((x - (L + (0.1 + 0.8 * hashPair(j, seed + 1)) * (R - L))) / 6, (fy - 0.5) * 3.2);
    let m = 1 + (fbm(x / 34 + u * 90, y / 2.1, seed + 60) - 0.5) * 0.5;
    if (knot < 1) m *= 0.72 + 0.28 * knot;
    m += (fbm(x / 60, y / 40, seed + 63) - 0.5) * 0.3;
    if (fy < 1.6 / board) m *= 1.16;
    if (fy > 1 - 1.5 / board) m *= 0.55;
    else m *= 1.05 - fy * 0.14;
    return scaleRgb(mixRgb(wood, u > 0.5 ? woodLight : woodDark, Math.abs(u - 0.5) * 0.65), m);
  };
  area(L - 2, eave - 4, R + 2, GY, (x, y) => {
    const wobble = (valueNoise(y / 13, x < cx ? 1 : 2, 71) - 0.5) * 2;
    if (x < L + wobble || x >= R + wobble) return put(x, y, INK, 0.86);
    let c = plank(x, y, eave, 5);
    const post = Math.min(x - L, R - 1 - x);
    if (post < wall * 0.36) {
      const k = post / (wall * 0.36);
      c = scaleRgb(mixRgb(x < cx ? woodLight : woodDark, wood, 0.35 + 0.4 * k), 1.02 + (fbm(x / 1.8, y / 30, 73) - 0.5) * 0.5 - (k > 0.8 ? 0.4 : 0));
    }
    const shade = 1 - 0.55 * Math.exp(-(y - eave) / (frieze * 0.6)) - 0.2 * Math.exp(-(GY - y) / 9);
    put(x, y, scaleRgb(c, shade * (1.05 - 0.16 * ((x - L) / (R - L)))));
  });

  // ---- the attic: boards, a lamp, and what people keep there
  const atticTop = eave + Math.round(frieze * 0.62);
  if (N > 1) {
    const ax = rx(1);
    const fl = ry(1) - gap - 1;
    const ah = fl - atticTop;
    if (ah > 20) {
      outline(ax, atticTop, rw, ah, wide ? 3 : 2);
      area(ax, atticTop, ax + rw, fl, (x, y) => {
        const bx = (x - ax) / (wide ? 22 : 13);
        const m = (bx - Math.floor(bx) < 0.1 ? 1.5 : 0.82 + 0.25 * hashPair(Math.floor(bx), 82)) + (fbm(x / 2, y / 22, 81) - 0.5) * 0.5;
        put(x, y, scaleRgb([52, 34, 30], m - 0.35 * (1 - softRamp(0, 10, Math.min(x - ax, ax + rw - x, y - atticTop)))));
      });
      block(ax, fl - 3, rw, 3, '#7d5234');
      const lx = Math.round(ax + rw * (wide ? 0.42 : 0.7));
      const ly = atticTop + Math.round(ah * 0.2);
      for (let y = 0; y < ah * 0.2; y++) put(lx, atticTop + y, [150, 140, 150]);
      block(lx - 3, ly, 7, 3, '#b8893c');
      block(lx - 2, ly + 3, 5, 3, '#fff0b0', 0);
      lamp(lx, ly + 5, wide ? 64 : 34, '#ffb45a', 0.62);
      const kept = (x: number, w: number, h: number, c: string, up = 3) => {
        outline(Math.round(ax + x), fl - up - h, w, h);
        block(ax + x, fl - up - h, w, h, c);
      };
      kept(rw * 0.05, wide ? 22 : 15, wide ? 14 : 11, '#8d6340');
      kept(rw * 0.075, wide ? 13 : 9, wide ? 27 : 22, '#6b5a48');
      if (wide) {
        const at = (x: number) => (x * rw) / 208; // on a narrower house they stand closer
        // an old computer still on, a trunk, a chair, a shelf of books with a tin at its end
        kept(at(56), 31, 24, '#c9bf9f');
        block(ax + at(59), fl - 24, 20, 13, '#16302a');
        for (const [q, w] of [[21, 10], [18, 13], [15, 6]] as const) block(ax + at(61), fl - q, w, 1, '#6ef09a', 0);
        lamp(ax + at(69), fl - 18, 22, '#4fd888', 0.2);
        kept(at(104), 36, 12, '#3f5a72');
        block(ax + at(119), fl - 14, 5, 3, '#d8b45a');
        kept(at(154), 26, 19, '#7d5234');
        block(ax + at(166), fl - 22, 2, 19, '#c9b48a');
        kept(at(180), 17, 11, '#94683f');
        kept(at(130), 56, 2, '#8d6340', 37);
        let q = 134;
        for (const [w, h, c] of [[7, 10, '#7a4a5a'], [5, 13, '#3f5a72'], [6, 11, '#6b7a42'], [6, 14, '#a5604a']] as const) {
          kept(at(q), w, h, c, 39);
          q += w + 1;
        }
        kept(at(166), 13, 7, '#c9b48a', 39);
      }
    }
  }

  // ---- the stairwell: thick worn steps, and by every room a lamp and an open door
  const gp = wide ? 9 : 4;
  const sx = X0 + rw + gp;
  const sw = shaft - 2 * gp;
  const floor = (i: number) => ry(i) + rh - 2;
  outline(sx, atticTop, sw, lastY - atticTop + 4, 2);
  area(sx, atticTop, sx + sw, lastY + 4, (x, y) => {
    const n = (fbm(x / 5, y / 7, 91) - 0.5) * 14;
    put(x, y, [24 + n, 17 + n, 21 + n]);
  });
  if (wide) {
    const flight = step / 3;
    const run = sw - 8;
    const treads = 5;
    const tw = run / treads;
    const th = flight / treads;
    const f0 = floor(0);
    const flights = (draw: (y: number, right: boolean, f: number) => void) => {
      for (let f = -Math.ceil((f0 - atticTop) / flight); f0 + f * flight < floor(N - 1) - 2; f++) draw(f0 + f * flight, ((f % 2) + 2) % 2 === 0, f);
    };
    flights((y0, right, f) => {
      for (let q = 0; q < treads; q++) {
        const y = Math.round(y0 + q * th);
        const x = Math.round(right ? sx + 4 + q * tw : sx + 4 + run - (q + 1) * tw);
        if (y < atticTop + 3) continue;
        block(x, y + 5, Math.ceil(tw), Math.ceil(th) + 2, '#33211b');
        area(x - 1, y - 1, x + Math.ceil(tw) + 1, y + 6, (a, b) => put(a, b, INK, 0.7));
        block(x, y, Math.ceil(tw), 5, mixRgb(rgbOf('#85593a'), rgbOf('#64432f'), hashPair(q, f + 40)), 1.6);
      }
    });
    flights((y0, right) => {
      for (let q = 0; q <= run; q++) {
        const y = Math.round(y0 + (q / run) * flight * 0.86 - 13);
        const x = Math.round(right ? sx + 4 + q : sx + 4 + run - q);
        if (y < atticTop + 3) continue;
        put(x, y, [138, 96, 62]);
        put(x, y + 1, [70, 45, 34]);
        if (q % 9 === 4) for (let p = 2; p < 13; p++) put(x, y + p, [84, 57, 42], 0.9);
      }
    });
  } else for (let y = atticTop + 5; y < lastY - 2; y += 7) block(sx + 1, y, sw - 2, 2, '#a5764a'); // no room for a stair: a ladder
  block(sx, floor(N - 1), sw, 4, '#94643f');
  area(sx, atticTop, sx + sw, lastY, (x, y) => darken(x, y, 0.62 + 0.38 * softRamp(0, wide ? 9 : 4, Math.min(x - sx, sx + sw - 1 - x))));
  for (let i = 0; i < N; i++) {
    const right = i % 2 === 1;
    const doorH = wide ? 25 : 22;
    const doorW = gp + (wide ? 3 : 1);
    const dx = right ? sx + sw - (wide ? 3 : 1) : sx - gp;
    const f = floor(i);
    outline(dx, f - doorH - 2, doorW, doorH + 2);
    block(dx, f - doorH - 2, doorW, doorH + 2, '#8a5c38');
    area(dx + (right ? 2 : 0), f - doorH, dx + doorW - (right ? 0 : 2), f, (x, y) =>
      put(x, y, scaleRgb(mixRgb([232, 166, 86], [150, 84, 46], softRamp(0.1, 1, (y - f + doorH) / doorH)), 1 + (fbm(x / 3, y / 5, 97) - 0.5) * 0.3)),
    );
    lamp(right ? sx + sw : sx, f - doorH / 2, wide ? 26 : 15, '#ffb45a', 0.34);
    const lx = right ? sx + sw - (wide ? 8 : 4) : sx + (wide ? 5 : 1);
    const ly = ry(i) + rh - (wide ? 40 : 46);
    outline(lx, ly, 3, 6);
    block(lx, ly, 3, 1, '#b8893c');
    block(lx, ly + 1, 3, 5, '#ffe9a8', 0);
    lamp(lx + 1, ly + 3, wide ? 30 : 15, '#ff9f48', 0.42);
  }

  // ---- the rooms: a window casing round each, and its own light on the wood about it (the room itself is drawn over this)
  const casing = wide ? 5 : 3;
  const reach = 26 * D;
  tints.forEach((tint, i) => {
    const x0 = rx(i);
    const y0 = ry(i);
    const c = rgbOf(tint);
    area(x0 - reach, y0 - reach, x0 + rw + reach, y0 + rh + reach, (x, y) => {
      const qx = Math.max(x0 - x, x - x0 - rw + 1, 0);
      const qy = Math.max(y0 - y, y - y0 - rh + 1, 0);
      const d = Math.hypot(qx, qy);
      if (!d || (x >= sx - 2 && x < sx + sw + 2)) return;
      if (d <= 1) return put(x, y, INK);
      if (qx <= casing && qy <= casing) {
        const across = qy > qx;
        const face = across ? (y < y0 ? 1.18 : 0.74) : x < x0 ? 1.1 : 0.82;
        const n = (across ? fbm(x / 26, y / 1.7, 95) : fbm(x / 1.7, y / 26, 95)) - 0.5;
        const w: Rgb = y < GY ? wood : [104, 84, 82];
        return put(x, y, mixRgb(scaleRgb(w, face * (1 + n * 0.5) * (Math.max(qx, qy) > casing - 1 ? 0.7 : 1)), c, 0.16));
      }
      if (qx <= casing + 1 && qy <= casing + 1) return put(x, y, INK, 0.8);
      const k = 1 - d / reach;
      if (k <= 0) return;
      darken(x, y, 1 - 0.34 * k * k * k);
      const p = (y * VW + x) * 3;
      for (let q = 0; q < 3; q++) F[p + q]! += c[q]! * 0.3 * k * k * 0.5;
    });
  });

  // ---- the chimney: a little wider at the foot, plaster over brick, soot at the lip
  const chx = cx + 10.6 * S;
  const ct = ridge + 0.6 * S;
  const brick = rgbOf('#a5604a');
  area(chx - 4 * S, ct - 1.9 * S, chx + 4 * S, ct + 10 * S, (x, y) => {
    const v = (y - ct) / S;
    const cap = v > -0.9 && v < 0.35;
    const pot = v <= -0.9;
    const hw = (pot ? 0.95 - (v + 1.4) * 0.25 : cap ? 2.35 : 1.8 + v * 0.055) * S + (valueNoise(y / 5, 3, 101) - 0.5) * 2.4 * D;
    const d = Math.abs(x - chx - (valueNoise(y / 30, 9, 102) - 0.5) * 3 * D) - hw;
    if (d > 2 * D + 0.3 || v < -1.8) return;
    if (d > 0 || v < -1.7) return put(x, y, INK, 0.86);
    const u = (x - chx) / hw;
    let m = 1.14 - 0.3 * softRamp(-0.6, 1, u);
    let c = cap ? rgbOf('#c79584') : pot ? rgbOf('#b8674a') : brick;
    if (!cap && !pot) {
      const row = Math.floor(v / 0.92);
      const bx = (u * 1.9 + 9 + (row % 2) * 0.9) / 1.75;
      const bi = Math.floor(bx);
      const fx = bx - bi;
      const fy = v / 0.92 - row;
      const shown = hashPair(bi + 7, row + 3);
      if (shown > 0.52) {
        const j = Math.min(fx * 1.75, (1 - fx) * 1.75, fy * 0.92, (1 - fy) * 0.92);
        c = mixRgb(c, rgbOf(shown > 0.76 ? '#c07a5c' : '#874c3e'), 0.62 * softRamp(0.03, 0.15, j));
        m *= 0.86 + 0.14 * softRamp(0.02, 0.12, j);
      }
      m *= 0.62 + 0.38 * softRamp(0.3, 2.2, v);
    }
    if (cap && v > 0.15) m *= 0.72;
    put(x, y, scaleRgb(c, m * (0.8 + 0.4 * fbm(x / 4.5, y / 4.5, 103))));
  });

  // ---- the roof: old clay, every tile its own tone and a little out of line, moss in the seams
  const sag = (x: number) => 0.32 * S * (1 - ((x - cx) / half) ** 2);
  const lit = [rgbOf('#b4704e'), rgbOf('#9a5c44')] as const;
  const shaded = [rgbOf('#86503e'), rgbOf('#744236')] as const;
  const moss = rgbOf('#6f7f3e');
  const mossLight = rgbOf('#94a452');
  const lichen = rgbOf('#c4b283');
  area(0, ridge - 3, VW, eave + 1.4 * S, (x, y) => {
    const v = (y - ridge - sag(x)) / S;
    const side = x < cx ? 1 : 2;
    const rough = (valueNoise(y / 7, side, 111) - 0.5) * 0.5 + (valueNoise(y / 2.3, side, 112) - 0.5) * 0.22;
    const d = Math.abs(x - cx) - (2 + v * 1.35 + rough) * S;
    if (v < -0.12 || v > 13 || d > 2 * D + 0.4) return;
    if (d > 0 || v < 0) return put(x, y, INK, 0.86);
    const right = softRamp(-1.4 * S, 1.4 * S, x - cx);
    const patch = fbm(x / (5.5 * S), y / (3.6 * S), 114);
    // which tile, and where on it
    const r0 = (v + (valueNoise(x / (1.6 * S), y / (0.8 * S), 122) - 0.5) * 0.3) / 3;
    const row = Math.floor(r0);
    const X = ((x - cx) / S + 60 + (row % 2) * 2 + (valueNoise(x / (0.9 * S), y / (1.1 * S), 121) - 0.5) * 0.55) / 4;
    const t = Math.floor(X);
    const fx = X - t;
    const fy = r0 - row + (hashPair(t + 5, row + 9) - 0.5) * 0.13;
    const u = hashPair(t, row);
    const corner = fy > 0.62 ? Math.hypot(Math.max(0, Math.abs(fx - 0.5) - 0.3) / 0.19, (fy - 0.62) / 0.29) : Math.abs(fx - 0.5) / 0.49;
    const seam = (1 - corner) * 0.42;
    const tone = u > 0.6 ? 0 : 1;
    let c = mixRgb(mixRgb(lit[tone], shaded[tone], right), rgbOf(u > 0.5 ? '#b9806a' : '#8a6a50'), 0.55 * softRamp(0.42, 0.8, patch));
    let m = (0.78 + 0.44 * fbm(x / 3.6, y / 3.6, 126)) * (0.92 + 0.16 * hashPair(t + 3, row + 1));
    m *= (0.6 + 0.4 * softRamp(0, 0.24, fy)) * (0.93 + 0.2 * softRamp(0.35, 0.78, fy)) * (1.07 - 0.14 * fx);
    const on = softRamp(0.008, 0.05, seam);
    if (seam > 0.05 && seam < 0.085) m *= fy > 0.6 ? 0.8 : 0.93;
    m *= 0.3 + 0.7 * on;
    const grows = fbm(x / (1.3 * S), y / (1.1 * S), 127) + 0.2 * (1 - softRamp(0.02, 0.16, seam)) + 0.13 * softRamp(6, 13, v) - 0.05;
    const green = 0.75 * softRamp(0.72, 0.8, grows + 0.12 * (valueNoise(x / 1.7, y / 1.7, 128) - 0.5));
    if (valueNoise(x / 2.6, y / 2.6, 129) > 0.9 && on > 0.9) c = mixRgb(c, lichen, 0.5);
    if (green > 0) {
      const k = 0.7 + 0.6 * valueNoise(x / 1.4, y / 1.4, 130);
      c = mixRgb(scaleRgb(c, m), scaleRgb(mixRgb(moss, mossLight, (1 - right) * valueNoise(x / 3, y / 3, 131)), k), green * 0.85);
      m = 1;
    }
    m *= 1.1 - (0.14 * v) / 13;
    m = lerp(m, Math.floor(m / 0.13 + weave(x, y)) * 0.13, 0.65);
    put(x, y, scaleRgb(c, m));
  });
  {
    // three round tiles along the ridge
    const rw2 = 2.75 * S;
    const h = 1.15 * S;
    const y0 = ridge - 0.42 * S;
    area(cx - rw2 - 3, y0 - 3, cx + rw2 + 3, y0 + h + 4, (x, y) => {
      const u = (x - cx) / rw2;
      const yy = (y - y0 - (valueNoise(x / 6, 7, 181) - 0.5) * 1.6 * D - sag(x)) / h;
      const e = Math.abs(yy - 0.5) - 0.5 * Math.sqrt(Math.max(0, 1 - Math.max(0, Math.abs(u) - 0.86) ** 2 / 0.0196));
      if (Math.abs(u) > 1 || e * h > 2 * D) return;
      if (e > 0) return put(x, y, INK, 0.86);
      const j = (u + 1) * 1.5;
      const joint = j - Math.floor(j) < 0.045 ? 0.45 : 1;
      put(x, y, scaleRgb(rgbOf('#a9654a'), (1.24 - 0.55 * yy) * joint * (0.9 + 0.2 * hashPair(Math.floor(j), 182)) * (1 + (fbm(x / 3.6, y / 3.6, 183) - 0.5) * 0.5) * (1 - 0.08 * (u + 1))));
    });
  }
  // its beam, hand cut: a touch of sag, round ends
  area(cx - half - 3, eave - 3, cx + half + 3, eave + 1.5 * S, (x, y) => {
    const yy = y - eave - sag(x) - (valueNoise(x / 40, 5, 141) - 0.5) * 2 * D;
    const h = 0.92 * S;
    const e = Math.min(x - cx + half, cx + half - x);
    const round = 0.34 * S;
    const k = e < round ? Math.sqrt(Math.max(0, 1 - ((round - e) / round) ** 2)) : 1;
    const a = Math.abs(yy - h / 2) - (h / 2) * k;
    if (a > 2 * D || e < -2) return;
    if (a > 0 || e < 0) return put(x, y, INK, 0.86);
    put(x, y, scaleRgb(mixRgb(rgbOf('#d3a263'), rgbOf('#8a5c38'), softRamp(0.2, 0.75, yy / h)), 1 + (fbm(x / 38, y / 1.8, 142) - 0.5) * 0.5));
  });

  // ---- the one window, somebody up reading
  {
    const x0 = Math.round(cx - 1.75 * S);
    const y0 = Math.round(ridge + 6.7 * S);
    const w = Math.round(3.5 * S);
    const h = Math.round(3.9 * S);
    const frame = 0.52 * S;
    const frameWood = rgbOf('#c39460');
    area(x0 - 3, y0 - 3, x0 + w + 3, y0 + h + 3, (x, y) => {
      const e = Math.min(x - x0, y - y0, x0 + w - 1 - x, y0 + h - 1 - y);
      if (e < 0) {
        if (e >= -2 * D - 0.3) put(x, y, INK, 0.86);
        return;
      }
      const fx = (x - x0) / w;
      const fy = (y - y0) / h;
      const bar = Math.abs(fx - 0.5) * w < 0.13 * S || Math.abs(fy - 0.47) * h < 0.13 * S;
      if (e < frame || bar) {
        const face = y - y0 < frame ? 1.15 : y0 + h - y <= frame ? 0.8 : x - x0 < frame ? 1.06 : bar ? 0.72 : 0.86;
        return put(x, y, scaleRgb(frameWood, face + (fbm(x / 3, y / 9, 151) - 0.5) * 0.4));
      }
      let c = mixRgb([236, 176, 96], [196, 112, 52], softRamp(0.1, 1, fy));
      if (Math.abs(fx - 0.5) > 0.25 + 0.1 * fy * fy) c = mixRgb(c, [214, 122, 92], 0.42 + 0.2 * Math.sin((x * 1.6) / D)); // curtains
      put(x, y, e < frame + 1.5 ? scaleRgb(c, 0.8) : c);
    });
    const sill = Math.max(3, 0.4 * S);
    outline(x0 - 3, y0 + h - 1, w + 6, sill);
    block(x0 - 3, y0 + h - 1, w + 6, sill, '#c99a62');
    lamp(cx, y0 + h * 0.5, 7.5 * S, '#ff9a3c', 0.24);
    lamp(cx, y0 + h * 0.45, 2.6 * S, '#ffb45a', 0.2);
  }

  // ---- grass: tufts in front of the wall's foot and the rock's edge, thick and soft, a flower here and there
  for (const front of [0, 1]) {
    for (let x = 0; x < VW; x++) {
      if (x > L + 5 && x < R - 5) continue;
      const h = (3 + 12 * softRamp(0.3, 0.85, valueNoise(x / (13 * D), front, 161)) + 6 * hashPair(x, front + 162)) * (front ? 0.62 : 1) * D + 2;
      const c = mixRgb(rgbOf(front ? '#5f7440' : '#3f5337'), rgbOf('#8c9a54'), valueNoise(x / 6, front, 163) * 0.4);
      const foot = GY + 3 + valueNoise(x / 5, front, 164) * 7 * D;
      for (let y = Math.round(GY - h); y < foot; y++) put(x, y, scaleRgb(c, (1.12 - 0.5 * clamp01((y - GY + h) / h)) * (0.86 + 0.28 * hashPair(x, y >> 1))));
      if (front && hashPair(x, 165) > 0.985) {
        const f = rgbOf((['#efe6d8', '#e8c35a', '#e07a6a'] as const)[(x % 3) as 0 | 1 | 2]);
        const y = Math.round(GY - h) - 1;
        for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]] as const) put(x + a, y + b, f);
      }
    }
  }

  // ---- lamplight, then the finish the game's rooms get
  for (const g of lamps)
    area(g.x - g.r, g.y - g.r, g.x + g.r, g.y + g.r, (x, y) => {
      const d = Math.hypot(x - g.x, y - g.y) / g.r;
      if (d >= 1) return;
      const f = (1 - d) * (1 - d) * g.k;
      const p = (y * VW + x) * 3;
      for (let q = 0; q < 3; q++) F[p + q]! += g.c[q]! * f * (0.3 + F[p + q]! / 150);
    });
  const data = new Uint8ClampedArray(VW * Hh * 4);
  for (let y = 0, p = 0, z = 0; y < Hh; y++)
    for (let x = 0; x < VW; x++, p += 3, z += 4) {
      const l = F[p]! * 0.3 + F[p + 1]! * 0.59 + F[p + 2]! * 0.11;
      const grain = 1 + (hashPair(x, y + 9000) - 0.5) * 0.075;
      const t = weave(x, y);
      for (let q = 0; q < 3; q++) data[z + q] = (Math.floor(clamp01(((l + (F[p + q]! - l) * 1.08) * grain) / 255) * SHADES + t) / SHADES) * 255;
      data[z + 3] = 255;
    }
  return { w: VW, h: Hh, data, x0: X0, y0: SKY, ridge: Math.round(ridge), smoke: { x: chx, y: ct - 1.7 * S }, scale: S };
}

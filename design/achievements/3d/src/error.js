// The Error rarity, a sketch: not a drawing on the menu but damage to the menu's own picture. Everything works on game pixels: `src` is the finished G2 picture
// (board, traces, lamps' light, neighbours), `atlas` an old picture of the seven chips left lying in memory, and `out` a sheet laid over the menu, M pixels wider on every side.
// Family rules from the Error critters (.lavish/fidelity/ideas/g6): jumps of 1, 2, 4 or 8 steps, a rainbow copy where it was, red and cyan edges, DEADBEEF in the place it left.
import { hash2 } from './stage.js';
export const T = 8, M = 16, TICK = 0.36; // a tile; the margin; the shortest time anything holds, so nothing changes three times in a second
const BOW = ['#ff5a5a', '#ffb03a', '#f6f04a', '#4fe07a', '#4ac8ff', '#b07cff'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))), CY = [40, 230, 255], RD = [255, 46, 106], BL = [143, 183, 255], CREAM = [235, 230, 214];
const ARROW = ['X..........', 'XX.........', 'XXX........', 'XXXX.......', 'XXXXX......', 'XXXXXX.....', 'XXXXXXX....', 'XXXXXXXX...', 'XXXXXXXXX..', 'XXXXXXXXXX.', 'XXXXXXXXXXX', 'XXXXXXX....', 'XXX.XXXX...', 'XX..XXXX...', 'X....XXXX..', '.....XXXX..', '......XX...'];
const GLYPH = { D: ['110', '101', '101', '101', '110'], E: ['111', '100', '110', '100', '111'], A: ['010', '101', '111', '101', '101'], B: ['110', '101', '110', '101', '110'], F: ['111', '100', '110', '100', '100'] };
const beef = (x, y) => { const c = Math.floor(x / 4), r = Math.floor(y / 6), i = x - c * 4, j = y - r * 6; return i < 3 && j < 5 && GLYPH['DEADBEEF'[(((c + r * 3) % 8) + 8) % 8]][j][i] === '1'; };
export const sheet = (w, h) => ({ w, h, data: new Uint8ClampedArray(w * h * 4) });
const set = (o, x, y, c, a = 255) => { if (x < 0 || y < 0 || x >= o.w || y >= o.h) return; const i = (y * o.w + x) * 4; o.data[i] = c[0]; o.data[i + 1] = c[1]; o.data[i + 2] = c[2]; o.data[i + 3] = a; };
const VOID = [12, 10, 17], get = (s, x, y) => { x = Math.max(0, Math.min(s.width - 1, x)); y = Math.max(0, Math.min(s.height - 1, y)); const i = (y * s.width + x) * 4; return s.data[i + 3] ? [s.data[i], s.data[i + 1], s.data[i + 2]] : VOID; };
/** The colours a wrong table gives: channels handed on, or only the top bits left. */
const wrong = ([r, g, b], n) => (n === 0 ? [g * 1.5, b * 0.7, r * 1.5] : n === 1 ? [b * 1.3, r * 0.5, g * 2] : n === 2 ? [r & 192, 0, (b | g) & 192] : [(255 - g) * 0.5, b, (255 - r) * 0.62]);
/** The atlas's chip of tier k at u, v (0..1), and what the page gives as the atlas: a row of seven. */
const chip = (at, k, u, v) => { const cw = at.width / 7, s = Math.min(cw, at.height) * 0.86; return get(at, Math.round((k + 0.5) * cw + (u - 0.5) * s), Math.round(at.height / 2 + (v - 0.5) * s)); };
/** The cursor, broken: rows slipped in three bands, one band in the wrong colours. z: game pixels per dot. */
export function arrow(o, x0, y0, z, q, { body = CREAM, calm = false, bow = 0, slip = 3, seed = 0, edge = true } = {}) { const H = ARROW.length, W = 11, off = (r) => { if (calm) return 0; const b = r < 5 ? 0 : r < 11 ? 1 : 2; return b === 0 ? 0 : Math.round((hash2(q * 3 + b, 41 + seed) - 0.5) * 2 * slip); }, on = (r, c) => r >= 0 && r < H && c >= 0 && c < W && ARROW[r][c] === 'X';
  if (bow) { for (let y = 0; y < H * z; y++) for (let x = 0; x < W * z; x++) if (on(Math.floor(y / z), Math.floor(x / z)) && (x + y) % 2 === 0 && hash2(x + x0, y + y0) < bow) set(o, x0 + x, y0 + y, BOW[Math.floor((y / (H * z)) * 6) % 6]); return; }
  for (const [dx, c] of edge ? [[-2, CY], [2, RD], [0, null]] : [[1, [6, 3, 10]], [-1, [6, 3, 10]], [0, null]]) for (let y = -1; y <= H * z; y++) for (let x = -1; x <= W * z; x++) { const r = Math.floor(y / z), k = Math.floor(x / z), hit = on(r, k), sh = off(Math.max(0, Math.min(H - 1, r))); if (c) { if (hit) set(o, x0 + x + dx + sh, y0 + y, c); continue; }
    if (hit) { const band = r < 5 ? 0 : r < 11 ? 1 : 2, odd = !calm && band === 1 + (q % 2) ; set(o, x0 + x + sh, y0 + y, odd ? (y % 3 === 0 ? [20, 8, 30] : wrong(body, 2)) : body); } } }
/** Its body, w by h tiles round cx, cy. grown: 0..1, tiles come in one by one. */
function body(o, at, s, q, t, grown) { const w = 6, h = 6, x0 = s.gx - (w * T) / 2, y0 = s.gy - (h * T) / 2, k = [6, 4, 5, 2][Math.floor(hash2(s.cycle, 3 + s.seed) * 4)], text = 4;
  for (let j = 0; j < h; j++) for (let i = -1; i <= w; i++) { if (hash2(i + 9, j + s.seed * 7) > grown) continue; const step = hash2(j, 50 + s.seed + s.cycle); if ((i === -1 && step < 0.6) || (i === w && step > 0.35) || (i === 0 && step > 0.88)) continue; // stepped at both ends, like the spoilt file
    const old = hash2(i + 31 * s.seed, j + 71 + s.cycle), slip = s.burst && hash2(j, q + 5) > 0.62 ? (hash2(j, q + 9) > 0.5 ? 4 : -4) : 0;
    for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const X = i * T + x, Y = j * T + y, px = x0 + X + slip, py = y0 + Y; let c;
      if (j >= text) c = i === w - 1 && Y % 8 < 5 && x < 5 ? RD : beef(X, Y + 1) ? (j === text ? [170, 140, 210] : [96, 74, 130]) : [10, 6, 16]; // one word over and over, as in the broken text screen, with its red blocks at the end
      else if (j === text - 1 && y > 1) c = hash2(Math.floor((X + q * 0) / 2), Y * 3 + s.cycle) > 0.62 ? [214, 205, 180] : [16, 10, 22]; // the band of dashes between
      else { const u = ((X + Math.floor(Y / 6)) % 16) / 16, v = Y / (text * T); c = Y % 3 === 2 ? [6, 3, 10] : chip(at, k, u < 0 ? u + 1 : u, v); if (old > 0.82) c = chip(at, (k + 3) % 7, x / 32 + 0.2, y / 32 + 0.55); else if (old < 0.3) c = wrong(c, Math.floor(old * 10)); } // the picture read with the wrong width: thin copies side by side, every third line gone
      set(o, px, py, c); } } }
/** How far it has eaten, 0..1: slowly out, a rest, back faster. */
const PERIOD = 11.5, reach = (p) => (p < 5 ? p / 5 : p < 7.2 ? 1 : p < 9.2 ? 1 - (p - 7.2) / 2 : 0);
/** What it eats beyond its place: along the rows, a tile at a time, out of what is really there. */
function eat(o, src, at, s, p) { const g = reach(p); if (!g) return; const half = 3; for (let j = -4; j <= 5; j++) for (const d of [-1, 1]) { const far = Math.abs(j + 0.5) > 3 ? 0.55 : 1, n = Math.floor((1.6 + 6.6 * hash2(j * 5 + d, s.cycle * 3 + s.seed)) * far * g), kind = Math.floor(hash2(j + 20, d + s.cycle * 7 + s.seed) * 5), y0 = s.gy + j * T, from = Math.abs(j + 0.5) > 3 ? 0 : half;
    for (let i = 0; i < n; i++) { const tx = d > 0 ? from + i : -from - i - 1, x0 = s.gx + tx * T; if (hash2(tx, j + s.cycle) > 0.93) continue; const n2 = [8, 16, 32][Math.floor(hash2(j, s.cycle + 2) * 3)];
      for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const X = x0 + x, Y = y0 + y, sx = X - M, sy = Y - M; let c;
        if (kind === 0) { c = get(src, s.gx + d * half * T - M, sy); if (i > 1) c = wrong(c, 1); } // one column dragged along the row
        else if (kind === 1) c = get(src, sx - d * n2, sy); // what stood 8, 16 or 32 pixels away
        else if (kind === 2) c = wrong(get(src, sx, sy), i % 3 === 2 ? 0 : 3);
        else if (kind === 3) c = chip(at, (j + 14) % 7, ((X % 24) + 24) % 24 / 24, (y + 8) / 32);
        else c = i === n - 1 && y === 0 ? BL : [0, 0, 0];
        set(o, X, Y, c); } } } }
function locked(o, at, s, q, t, grown) { const w = 26, h = 24, bad = Math.floor(t / TICK + s.seed * 5) % 17, slip = bad < 2 ? Math.floor(hash2(q, 8) * 5) : -1; for (let y = -h; y < h; y++) { const j = Math.floor((y + h) / 8), dx = j === slip ? 5 : 0; for (let x = -w; x < w; x++) { if (hash2(Math.floor((x + w) / T) + 9, j + s.seed * 7) < grown) continue; if (x >= w - T && y < -h + T) continue; set(o, s.gx + x + dx, s.gy + y, [0, 0, 0]); } } // black, no depth, no light, and one corner never painted
  if (grown) return; for (let x = 0; x < 10; x++) set(o, s.gx - w + 1 + x, s.gy - h + 1, BL); // the title's own hole in the picture has this blue line
  if (bad > 7 && bad < 11) { const k = Math.floor(hash2(Math.floor(t / TICK / 17), s.seed + 4) * 4), j = 1 + (k % 4); for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) set(o, s.gx - w + (1 + k) * T + x, s.gy - h + j * T + y, chip(at, 5, 0.3 + x / 40, 0.55 + y / 40)); } }
const hole = (o, s, away) => { const w = 26, h = 24; for (let y = -h; y < h; y++) for (let x = -w; x < w; x++) set(o, s.gx + x, s.gy + y, beef(x + 64, y + 60) ? [44, 32, 62] : [0, 0, 0]); const a = away < 0.4 ? 1 : away < 0.8 ? 0.6 : away < 1.2 ? 0.25 : 0; if (a) arrow(o, s.gx - 11, s.gy - 17, 2, 0, { bow: a }); };
/** One slot. s: { x, y: its middle in the menu's pixels, seed, many }; on: seconds since it was unlocked (null: locked, off: seconds since it was locked again); away: seconds since it left (null: at home). */
export function draw(o, src, at, s, t, { on = null, off = 9, away = null, still = false } = {}) { const q = still ? 4 : Math.floor(t / TICK), c = Math.floor((t + s.seed * 4.7) / PERIOD), p = still ? 6 : (t + s.seed * 4.7) % PERIOD;
  const S = { seed: s.seed, cycle: still ? 2 : c, burst: still || q % 8 < 3, gx: Math.round(s.x + M), gy: Math.round(s.y + M) };
  if (on === null) { const g = Math.max(0, 1 - off / 0.6); if (g) body(o, at, S, q, t, g); locked(o, at, S, q, still ? 0 : t, g); return; }
  if (away !== null) { hole(o, S, away); return; }
  const g = Math.min(1, on / 0.7); if (g < 1) locked(o, at, S, q, t, g); if (on > 1.2 || still) eat(o, src, at, S, p); body(o, at, S, q, t, g); if (g < 1) return;
  if (s.many) for (let i = 6; i > 0; i--) arrow(o, S.gx - 25 + i * 5, S.gy - 21 + i * 2, 2, 0, { body: (i % 2 ? [190, 20, 190] : [40, 190, 210]).map((v) => v * (1 - i * 0.1)), calm: true, edge: false }); // seven of them, each off from the last
  arrow(o, S.gx - (s.many ? 25 : 11), S.gy - (s.many ? 21 : 19), 2, q, { calm: !S.burst, seed: s.seed }); }
/** What goes to the player's pointer: the broken cursor alone, or its rainbow copy. */
export const visitor = (o, q, bow = 0) => { o.data.fill(0); arrow(o, 6, 4, 2, q, { bow, calm: q % 4 === 3 }); };
/** The five takes, each alone on a Bit Flip chip. */
export const THUMB = {
  driver: (o, at) => each(o, (x, y) => (y % 3 === 2 ? [6, 3, 10] : chip(at, 6, ((x + Math.floor(y / 6)) % 16) / 16, y / o.h))),
  corrupted: (o, at) => each(o, (x, y) => { const j = Math.floor(y / 8), e = 8 + 8 * Math.floor(hash2(j, 5) * 4); return x < e ? chip(at, 6, x / o.w, y / o.h) : wrong(chip(at, 6, e / o.w, y / o.h), 1); }),
  text: (o, at) => each(o, (x, y) => (y < 24 ? chip(at, 6, x / o.w, y / o.h) : beef(x, y) ? [170, 140, 210] : [10, 6, 16])),
  train: (o, at) => each(o, (x, y) => (y < 26 && x > 8 ? chip(at, 3, (x - 8) / o.w, (y + 12) / o.h) : chip(at, 6, x / o.w, y / o.h))),
  shop: (o) => { each(o, () => [0, 0, 0]); for (let x = 0; x < 10; x++) set(o, 1 + x, 1, BL); arrow(o, 16, 10, 2, 1, {}); },
};
const each = (o, f) => { for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) set(o, x, y, f(x, y)); };

// The Error rarity, a sketch: not a drawing on the menu but damage to the menu's own picture. Everything works on game pixels: `src` is the finished G2 picture
// (board, traces, lamps' light, neighbours), `atlas` an old picture of the seven chips left lying in memory, and `out` a sheet laid over the menu, M pixels wider on every side.
// Family rules from the Error critters (.lavish/fidelity/ideas/g6): jumps of 1, 2, 4 or 8 steps, a rainbow copy where it was, red and cyan edges, DEADBEEF in the place it left.
import { hash2 } from './stage.js';
export const T = 8, M = 16, HOLD = 0.36; // a tile; the margin; the shortest time anything holds, so nothing flashes three times in a second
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
/** The cursor, broken: rows slipped in three bands, one band in the wrong colours, as the pose says (none: whole). z: game pixels per dot; bow: only its rainbow copy, so much of it left. */
export function arrow(o, x0, y0, z, pose, { body = CREAM, bow = 0, edge = true } = {}) { const H = ARROW.length, W = 11, band = (r) => (pose ? (r < pose.cut[0] ? 0 : r < pose.cut[1] ? 1 : 2) : -1), on = (r, c) => r >= 0 && r < H && c >= 0 && c < W && ARROW[r][c] === 'X';
  if (bow) { for (let y = 0; y < H * z; y++) for (let x = 0; x < W * z; x++) if (on(Math.floor(y / z), Math.floor(x / z)) && (x + y) % 2 === 0 && hash2(x + x0, y + y0) < bow) set(o, x0 + x, y0 + y, BOW[Math.floor((y / (H * z)) * 6) % 6]); return; }
  for (const [dx, c] of edge ? [[-2, CY], [2, RD], [0, null]] : [[1, [6, 3, 10]], [-1, [6, 3, 10]], [0, null]]) for (let y = 0; y < H * z; y++) for (let x = 0; x < W * z; x++) { const r = Math.floor(y / z); if (!on(r, Math.floor(x / z))) continue; const b = band(r), sh = b < 0 ? 0 : pose.slip[b]; set(o, x0 + x + dx + sh, y0 + y, c ?? (b >= 0 && b === pose.odd ? (y % 3 === 0 ? [20, 8, 30] : wrong(body, pose.tone)) : body)); } }

// ---- chance. Nothing here runs on a beat: every wait is drawn from a spread with a long tail, from a dice that can be seeded
export const dice = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let q = Math.imul(a ^ (a >>> 15), 1 | a); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; };
export const span = (r, a, b) => a + (b - a) * r(), int = (r, a, b) => Math.floor(span(r, a, b + 1)), of = (r, list) => list[int(r, 0, list.length - 1)];
/** A wait: half are shorter than mid, a few are many times as long. */
export const wait = (r, mid, lo = mid * 0.2, hi = mid * 9) => Math.min(hi, Math.max(lo, mid * Math.exp(1.05 * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.28318 * r()))));
export const pose = (r) => { const a = int(r, 2, 8); return { cut: [a, int(r, a + 2, 14)], slip: [r() < 0.3 ? int(r, -3, 3) : 0, int(r, -5, 5), int(r, -5, 5)], odd: r() < 0.6 ? int(r, 0, 2) : -1, tone: int(r, 0, 3) }; };
const W2 = 26, H2 = 24;
/** What is wrong with a locked box for a good while: often nothing. */
const scar = (r) => { const w = int(r, 23, W2), h = int(r, 21, H2), bites = [], more = [], n = of(r, [0, 0, 0, 1, 1, 1, 2, 3]); for (let i = 0; i < n; i++) { const corner = r() < 0.5, bw = int(r, 2, corner ? 15 : 18), bh = int(r, 2, corner ? 11 : 7), side = int(r, 0, 3), x = corner ? (side & 1 ? w - bw : -w) : side < 2 ? int(r, -w, w - bw) : side === 2 ? -w : w - Math.min(bw, 7), y = corner ? (side & 2 ? h - bh : -h) : side === 0 ? -h : side === 1 ? h - bh : int(r, -h, h - bh); bites.push([x, y, !corner && side > 1 ? Math.min(bw, 7) : bw, bh]); }
  if (r() < 0.3) { const ew = int(r, 3, 14), eh = int(r, 1, 8), up = r() < 0.5; more.push(r() < 0.5 ? [int(r, -w, w - ew), up ? -h - Math.min(eh, 3) : h, ew, Math.min(eh, 3)] : [up ? -w - Math.min(ew, 5) : w, int(r, -h, h - eh), Math.min(ew, 5), eh]); }
  return { w, h, bites, more, line: r() < 0.55 ? [int(r, -w, w - 16), r() < 0.6 ? -h + 1 : int(r, -h + 1, h - 2), int(r, 3, 15)] : null, lean: r() < 0.18 ? [int(r, -h, h - 6), int(r, 2, 14), of(r, [-4, -3, -2, 2, 3, 4])] : null }; };
/** Something that goes wrong for a moment. */
const slipUp = (r) => { const kind = of(r, ['rows', 'rows', 'tile', 'tile', 'line', 'word', 'window', 'tone']); return { kind, rows: Array.from({ length: int(r, 1, 3) }, () => [int(r, -H2, H2 - 4), int(r, 1, 11), int(r, 2, 9) * (r() < 0.5 ? -1 : 1)]), tiles: Array.from({ length: of(r, [1, 1, 1, 2, 2, 3, 5]) }, () => [int(r, -W2, W2 - 8), int(r, -H2, H2 - 8), int(r, 3, 12), int(r, 3, 10), int(r, 0, 6), r() * 0.75, r() * 0.75, int(r, -1, 3)]), upright: r() < 0.35, at: int(r, -20, 20), long: int(r, 6, 44), from: int(r, -W2, 6), ink: of(r, [CY, RD, BL, CREAM, [190, 20, 190]]), seed: int(r, 0, 9999) }; };
/** How a body is put together, until something in it changes. */
const looks = (r) => ({ k: int(r, 0, 6), alt: int(r, 0, 6), copy: of(r, [10, 12, 16, 16, 24]), gap: of(r, [2, 3, 3, 4, 6]), text: int(r, 3, 5), word: int(r, 0, 7), blocks: r() < 0.6 ? of(r, [-1, 0, 5]) : 9, jag: int(r, 0, 9999), tiles: int(r, 0, 9999), old: span(r, 0.03, 0.25), odd: span(r, 0.05, 0.38), dash: span(r, 0.4, 0.75), step: [int(r, 3, 6), int(r, 1, 3)] });
/** One time of eating: a few rows or many, out, a rest, and back, each row in its own time. */
const bout = (r, t) => { const n = of(r, [1, 2, 3, 5, 7, 9, 12, 16]), seen = new Set, rows = []; for (let i = 0; i < n * 2 && rows.length < n; i++) { const j = int(r, -4, 5), d = r() < 0.5 ? -1 : 1; if (seen.has(j * d + d * 50)) continue; seen.add(j * d + d * 50); const edge = Math.abs(j + 0.5) > 3; rows.push({ j, d, edge, n: Math.max(1, Math.round((1 + 7.2 * r() ** 1.4) * (edge ? 0.6 : 1))), start: edge ? int(r, 0, 2) : 3, kind: int(r, 0, 4), far: of(r, [8, 16, 32]), tone: int(r, 0, 3), chip: int(r, 0, 6), shift: int(r, 0, 23), gaps: span(r, 0, 0.2), late: wait(r, 0.7, 0, 5), grow: wait(r, 2.4, 0.7, 9), hold: wait(r, 1.1, 0.4, 8), heal: wait(r, 0.9, 0.4, 4), seed: int(r, 0, 9999) }); }
  return { t, rows, end: t + Math.max(...rows.map((q) => q.late + q.grow + q.hold + q.heal)) }; };
/** One slot's own chance: what is wrong with it now, and when that changes. */
export const play = (r) => ({ r, order: int(r, 0, 9999), took: span(r, 0.5, 1.1), scar: scar(r), scarT: 0, slip: null, slipEnd: 0, slipT: 0, left: 0, look: looks(r), lookT: 0, pose: null, poseT: 0, moves: 0, bout: null, boutT: 0 });
export function turn(p, t, still) { const { r } = p; if (still) { if (!p.bout) { p.bout = bout(r, 0); p.slip = r() < 0.6 ? slipUp(r) : null; p.pose = pose(r); } return; } if (!p.on) { p.on = true; p.scarT = t + wait(r, 8, 1.5); p.slipT = t + wait(r, 2); p.lookT = t + wait(r, 4, 1.2); p.poseT = t + wait(r, 1.5, HOLD); p.boutT = t + wait(r, 1.2); }
  if (t >= p.scarT) { p.scar = scar(r); p.scarT = t + wait(r, 9, 1.5); }
  if (p.slip && t >= p.slipEnd) { p.slip = null; p.slipT = t + (p.left-- > 0 ? span(r, HOLD, 0.9) : wait(r, 3.2, HOLD, 40)); } else if (!p.slip && t >= p.slipT) { if (p.left < 0) p.left = of(r, [0, 0, 0, 0, 1, 1, 2, 4]); p.slip = slipUp(r); p.slipEnd = t + wait(r, 0.55, HOLD, 5); } // mostly alone, now and then a few in a row
  if (t >= p.lookT) { const n = looks(r), k = Object.keys(n); if (r() < 0.25) p.look = n; else { p.look = { ...p.look }; for (let i = int(r, 1, 3); i > 0; i--) { const q = of(r, k); p.look[q] = n[q]; } } p.lookT = t + wait(r, 5, 1.2, 45); }
  if (t >= p.poseT) { if (p.moves > 0) { p.moves--; p.pose = pose(r); p.poseT = t + span(r, HOLD, 1.1); } else { p.pose = null; p.moves = of(r, [1, 1, 2, 3, 3, 6]); p.poseT = t + wait(r, 2, HOLD, 22); } }
  if (p.bout && t >= p.bout.end) { p.bout = null; p.boutT = t + wait(r, 2, 0.4, 24); } else if (!p.bout && t >= p.boutT) p.bout = bout(r, t); }
/** Its body, six by six tiles round its place. grown: 0..1, tiles come in one by one. */
function body(o, at, s, p, grown) { const w = 6, h = 6, x0 = s.gx - (w * T) / 2, y0 = s.gy - (h * T) / 2, L = p.look, text = L.text, sl = p.slip?.kind === 'rows' ? p.slip.rows : [], tone = p.slip?.kind === 'tone' ? p.slip : null;
  for (let j = 0; j < h; j++) for (let i = -1; i <= w; i++) { if (hash2(i + 9, j + p.order) > grown) continue; const step = hash2(j, L.jag); if ((i === -1 && step < 0.6) || (i === w && step > 0.35) || (i === 0 && step > 0.88)) continue; // stepped at both ends, like the spoilt file
    const old = hash2(i + 31, j + L.tiles);
    for (let y = 0; y < T; y++) { const Y = j * T + y; let dx = 0; for (const [a, n, d] of sl) if (Y - 24 >= a && Y - 24 < a + n) dx = d; for (let x = 0; x < T; x++) { const X = i * T + x; let c;
      if (j >= text) c = i === L.blocks && Y % 8 < 5 && x < 5 ? RD : beef(X + L.word * 4, Y + 1) ? (j === text ? [170, 140, 210] : [96, 74, 130]) : [10, 6, 16]; // one word over and over, as in the broken text screen, with its red blocks
      else if (j === text - 1 && y > 1) c = hash2(Math.floor(X / 2) + 40, Y * 3 + L.jag) > L.dash ? [214, 205, 180] : [16, 10, 22]; // the band of dashes between
      else { const u = ((((X + Math.floor(Y / 6)) % L.copy) + L.copy) % L.copy) / L.copy; c = Y % L.gap === L.gap - 1 ? [6, 3, 10] : chip(at, L.k, u, Y / (text * T)); if (old > 1 - L.old) c = chip(at, L.alt, x / 32 + 0.2, y / 32 + 0.55); else if (old < L.odd) c = wrong(c, Math.floor((old / L.odd) * 3)); } // the picture read with the wrong width: thin copies side by side, lines gone
      if (tone && Y - 24 >= tone.rows[0][0] && Y - 24 < tone.rows[0][0] + tone.rows[0][1] + 5) c = wrong(c, 1);
      set(o, x0 + X + dx, y0 + Y, c); } } } }
/** What it eats beyond its place: along the rows, a tile at a time, out of what is really there. */
function eat(o, src, at, s, b, t, clear) { if (!b) return; for (const q of b.rows) { const e = t - b.t - q.late, g = e < 0 ? 0 : e < q.grow ? e / q.grow : e < q.grow + q.hold ? 1 : Math.max(0, 1 - (e - q.grow - q.hold) / q.heal), n = Math.floor(q.n * g + 0.02), { d, kind } = q, y0 = s.gy + q.j * T;
    for (let i = 0; i < n; i++) { const tx = d > 0 ? q.start + i : -q.start - i - 1, x0 = s.gx + tx * T; if (hash2(tx + 60, q.seed) < q.gaps || clear(x0, y0)) continue;
      for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) { const X = x0 + x, Y = y0 + y, sx = X - M, sy = Y - M; let c;
        if (kind === 0) { c = get(src, s.gx + d * 3 * T - M, sy); if (i > q.tone) c = wrong(c, 1); } // one column dragged along the row
        else if (kind === 1) c = get(src, sx - d * q.far, sy); // what stood 8, 16 or 32 pixels away
        else if (kind === 2) c = wrong(get(src, sx, sy), hash2(i, q.seed + 1) > 0.66 ? 0 : 3);
        else if (kind === 3) c = chip(at, q.chip, (((X + q.shift) % 24) + 24) % 24 / 24, (y + q.shift) / 32);
        else c = i === n - 1 && y === q.tone * 2 ? BL : [0, 0, 0];
        set(o, X, Y, c); } } } }
function locked(o, at, s, p, grown) { const { scar: k, slip: v } = p, { w, h } = k, has = (list, x, y) => list.some(([a, b, c, d]) => x >= a && x < a + c && y >= b && y < b + d);
  for (let y = -h - 3; y < h + 3; y++) { let dx = 0; if (k.lean && y >= k.lean[0] && y < k.lean[0] + k.lean[1]) dx = k.lean[2]; if (v?.kind === 'rows') for (const [a, n, d] of v.rows) if (y >= a && y < a + n) dx = d;
    for (let x = -w - 5; x < w + 5; x++) { if (grown && hash2(Math.floor((x + 32) / T) + 9, Math.floor((y + 32) / T) + p.order) < grown) continue; const inside = x >= -w && x < w && y >= -h && y < h; if (inside ? has(k.bites, x, y) : !has(k.more, x, y)) continue; if (v?.kind === 'window' && has(v.tiles, x, y)) continue; set(o, s.gx + x + dx, s.gy + y, [0, 0, 0]); } } // black, no depth, no light
  if (grown) return; if (k.line) for (let x = 0; x < k.line[2]; x++) set(o, s.gx + k.line[0] + x, s.gy + k.line[1], BL); // the title's own hole in the picture has this blue line
  if (!v) return; if (v.kind === 'tile') for (const [a, b, c, d, n, tu, tv, tone] of v.tiles) for (let y = 0; y < d; y++) for (let x = 0; x < c; x++) { const q = chip(at, n, tu + x / 40, tv + y / 40); set(o, s.gx + a + x, s.gy + b + y, tone < 0 ? q : wrong(q, tone)); }
  if (v.kind === 'line') for (let i = 0; i < v.long; i++) v.upright ? set(o, s.gx + v.at, s.gy + Math.min(h, -h + i), v.ink) : set(o, s.gx + v.from + i, s.gy + v.at, v.ink);
  if (v.kind === 'word' || v.kind === 'tone') for (let y = 0; y < (v.kind === 'word' ? 5 : 11); y++) for (let x = v.from; x < Math.min(w, v.from + v.long); x++) if (beef(x + v.seed * 4, y)) set(o, s.gx + x, s.gy + Math.min(h - 11, v.at) + y, v.kind === 'word' ? [96, 74, 130] : v.ink); }
const hole = (o, s, p, away) => { const L = p.look; for (let y = -H2; y < H2; y++) for (let x = -W2; x < W2; x++) set(o, s.gx + x, s.gy + y, beef(x + 64 + L.word * 4, y + 60) ? [44, 32, 62] : [0, 0, 0]); const f = p.took, a = away < 0.4 * f ? 1 : away < 0.9 * f ? 0.6 : away < 1.6 * f ? 0.25 : 0; if (a) arrow(o, s.gx - 11, s.gy - 17, 2, null, { bow: a }); };
/** One slot. clear(x, y): whether the tile there must stay off (another achievement's text, guard.js). s: { x, y: its middle in the menu's pixels, many, play }; on: seconds since it was unlocked (null: locked, off: seconds since it was locked again); away: seconds since it left (null: at home). */
export function draw(o, src, at, s, t, { on = null, off = 9, away = null, still = false, clear = () => false } = {}) { const p = s.play, S = { gx: Math.round(s.x + M), gy: Math.round(s.y + M) }; turn(p, t, still);
  if (on === null) { const g = Math.max(0, 1 - off / p.took); if (g) body(o, at, S, p, g); locked(o, at, S, p, g); return; }
  if (away !== null) { hole(o, S, p, away); return; }
  const g = Math.min(1, on / p.took); if (g < 1) locked(o, at, S, p, g); if (on > p.took + 0.4 || still) eat(o, src, at, S, p.bout, still ? p.bout.t + 5 : t, clear); body(o, at, S, p, g); if (g < 1) return;
  const [a, b] = p.look.step, X = s.many ? S.gx - 10 - a * 3 : S.gx - 11, Y = s.many ? S.gy - 17 - b * 2 : S.gy - 19;
  if (s.many) for (let i = 6; i > 0; i--) arrow(o, X + i * a, Y + i * b, 2, null, { body: (i % 2 ? [190, 20, 190] : [40, 190, 210]).map((v) => v * (1 - i * 0.1)), edge: false }); // seven of them, each off from the last
  arrow(o, X, Y, 2, p.pose); }
/** What goes to the player's pointer: the broken cursor alone, or its rainbow copy. */
export const visitor = (o, pose, bow = 0) => { o.data.fill(0); arrow(o, 6, 4, 2, pose, { bow }); };
/** The five takes, each alone on a Bit Flip chip. */
export const THUMB = {
  driver: (o, at) => each(o, (x, y) => (y % 3 === 2 ? [6, 3, 10] : chip(at, 6, ((x + Math.floor(y / 6)) % 16) / 16, y / o.h))),
  corrupted: (o, at) => each(o, (x, y) => { const j = Math.floor(y / 8), e = 8 + 8 * Math.floor(hash2(j, 5) * 4); return x < e ? chip(at, 6, x / o.w, y / o.h) : wrong(chip(at, 6, e / o.w, y / o.h), 1); }),
  text: (o, at) => each(o, (x, y) => (y < 24 ? chip(at, 6, x / o.w, y / o.h) : beef(x, y) ? [170, 140, 210] : [10, 6, 16])),
  train: (o, at) => each(o, (x, y) => (y < 26 && x > 8 ? chip(at, 3, (x - 8) / o.w, (y + 12) / o.h) : chip(at, 6, x / o.w, y / o.h))),
  shop: (o) => { each(o, () => [0, 0, 0]); for (let x = 0; x < 10; x++) set(o, 1 + x, 1, BL); arrow(o, 16, 10, 2, { cut: [5, 11], slip: [0, 0, 3], odd: 2, tone: 2 }); },
};
const each = (o, f) => { for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) set(o, x, y, f(x, y)); };

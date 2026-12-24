// Set h18: two Error critters, the otter without a date and the llama in blocks. The fault they share with set g6 is copied from there as it is:
// a place is a number, one step is always the same length, and every jump flips one bit of that number. A rainbow copy stays behind, red and cyan edges arrive.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, INK, sketch } from '../lib/kit.js';
import { fade, move, over, slices, split, flat, rainbow } from '../lib/fx.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), L = (a, b, k) => a + (b - a) * k;
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u)), hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.014, a + 0.014, u)), 0);
const free = (o) => { o.userData.detached = true; return o; }, size = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(max(1e-3, k)); };
const YAW = 0.55, PIT = 0.32, RT = [cos(YAW), 0, -sin(YAW)], UP = [-sin(PIT) * sin(YAW), cos(PIT), -sin(PIT) * cos(YAW)], FW = [sin(YAW) * cos(PIT), sin(PIT), cos(YAW) * cos(PIT)];

const STEP = 5, one = (a, b) => { const d = a ^ b; if (!d || d & (d - 1)) throw new Error(`jump ${a} to ${b} is not one bit`); };
// PATH = [[u, number], ...], first at u 0; checks the rule, and that the loop closes by one flip or none
const path = (P) => { P.forEach(([, n], i) => { const q = P[(i + 1) % P.length][1]; if (i < P.length - 1 || q !== n) one(n, q); }); const back = P.at(-1)[1] !== P[0][1];
  return (u) => { let i = P.findLastIndex(([t]) => u >= t - 1e-6); const was = i ? P[i - 1][1] : back ? P.at(-1)[1] : P[0][1], next = P[i + 1]?.[0] ?? (back ? 1 : 9); return { n: P[i][1], was, i, age: i || back ? u - P[i][0] : 9, left: next - u }; }; };
const colours = (c, u) => rainbow(flat(c, '#a8a8a8'), u, 1, 3);
// c drawn at number 0 -> the critter at its number, with the copy it left behind
const jolt = (c, q, secs, u, ghost = (g, age) => (age < 0.36 ? fade(colours(g, u), age < 0.12 ? 0.9 : age < 0.24 ? 0.55 : 0.25) : null), last = (v) => v) => {
  const age = q.age * secs, left = q.left * secs; let o = c; if (left < 0.09) o = slices(o, 0.9, q.i, 7, 8); else if (age < 0.07) o = slices(o, 0.7, q.i + 5, 9, 8);
  o = last(split(o, age < 0.07 ? 4 : age < 0.15 ? 3 : age < 0.24 ? 2 : 1)); const g = age < 2 && q.was !== q.n ? ghost(c, age) : null, at = move(o, q.n * STEP, 0); return g ? over(move(g, q.was * STEP, 0), at) : at; };
const layer = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; f(g); return c; };
// a point of the model -> its pixel; and small pictures drawn dot by dot, on whole pixels
const VV = new THREE.Vector3(), spot = (o, half, cy, x = 0, y = 0, z = 0) => { o.updateWorldMatrix(true, false); VV.set(x, y, z).applyMatrix4(o.matrixWorld); const p = [VV.x, VV.y - cy, VV.z], d = (a) => a[0] * p[0] + a[1] * p[1] + a[2] * p[2], k = 60 / half; return [75 + d(RT) * k, 60 - d(UP) * k]; };
const dots = (g, rowsOf, x, y, col, k = 1) => { const w = rowsOf[0].length, h = rowsOf.length, X = Math.round(x - w * k / 2), Y = Math.round(y - h * k / 2); g.fillStyle = col; rowsOf.forEach((r, b) => [...r].forEach((v, a) => { if (v === '1') g.fillRect(X + a * k, Y + b * k, k, k); })); };
const rim = (g, rowsOf, x, y, col, k = 1) => { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dots(g, rowsOf, x + a, y + b, col, k); };
// ================= the otter without a date: its date falls off, nought is all that is left, and nought means 1 January 1970, so it had better dress for it
const DIG = { 0: ['01110', '11011', '11011', '11011', '11011', '11011', '01110'], 1: ['00110', '01110', '00110', '00110', '00110', '00110', '01111'], 2: ['11110', '00011', '00011', '01110', '11000', '11000', '11111'], 6: ['01110', '11000', '11000', '11110', '11011', '11011', '01110'], 7: ['11111', '00011', '00110', '00110', '01100', '01100', '01100'], 9: ['01110', '11011', '11011', '01111', '00011', '00011', '01110'] };
const SMALL = { J: ['001', '001', '001', '101', '010'], A: ['010', '101', '111', '101', '101'], N: ['1001', '1101', '1011', '1001', '1001'], U: ['101', '101', '101', '101', '111'], 1: ['01', '11', '01', '01', '01'], 9: ['111', '101', '111', '001', '111'] };
const small = (g, t, cx, y, col) => { const w = [...t].reduce((n, c) => n + (c === ' ' ? 2 : SMALL[c][0].length + 1), -1); let x = Math.round(cx - w / 2); for (const c of t) { if (c === ' ') { x += 2; continue; } g.fillStyle = col; SMALL[c].forEach((r, b) => [...r].forEach((v, a) => { if (v === '1') g.fillRect(x + a, y + b, 1, 1); })); x += SMALL[c][0].length + 1; } };
const OT_SECS = 8, OHALF = 1.22, OCY = 1.05, LOSE = 0.13, NIL = 0.215, BACK = 0.31, YEAR = 0.355, HOME70 = 0.87, otterAt = path([[0, 8], [BACK, 0], [0.53, 2], [0.7, 0], [HOME70, 8]]);
export function otter() {
  const FUR = '#b87440', DEEP = '#8f5229', PALE2 = '#f3d9b0', FL = '#8d55e0', FL2 = '#ffb52e', HAIR = '#4a2438', HAIR2 = '#6b3550', K = 60 / OHALF, X0 = -28, G = new THREE.Group(), P = grp(G, RT[0] * X0 / K, 0, RT[2] * X0 / K), B = grp(P);
  ball(B, FUR, 0.3, 0, 0.72, 0, 1, 1.18, 0.95); ball(B, FUR, 0.255, 0, 1.0, 0, 1, 1.15, 0.95); ball(B, PALE2, 0.235, 0.0, 0.98, 0.075, 0.95, 1.2, 0.9);
  const tail = grp(B, -0.08, 0.5, -0.18); rod(tail, FUR, [0, 0.04, 0], [-0.26, -0.18, -0.1], 0.14, 0.1); rod(tail, FUR, [-0.25, -0.17, -0.1], [-0.52, -0.12, -0.16], 0.1, 0.035); ball(tail, FUR, 0.1, -0.255, -0.175, -0.1);
  const Hd = grp(B, 0, 1.33, 0.02); ball(Hd, FUR, 0.255, 0, 0, 0, 1.12, 0.9, 1); const ears = [-1, 1].map((s) => { const e = grp(Hd, s * 0.235, 0.12, -0.02); ball(e, FUR, 0.07, 0, 0, 0); ball(e, DEEP, 0.045, s * 0.01, 0, 0.04); return e; });
  for (const s of [-1, 1]) ball(Hd, PALE2, 0.105, s * 0.075, -0.09, 0.2, 1.05, 0.85, 0.8); ball(Hd, INK, 0.055, 0, -0.03, 0.285, 1.25, 0.8, 0.7); for (const s of [-1, 1]) for (const y of [-0.02, -0.07]) rod(Hd, PALE2, [s * 0.13, -0.085, 0.24], [s * 0.33, y * 1.8, 0.2], 0.012, 0.006);
  const mouth = ball(Hd, '#7a1f35', 0.055, 0, -0.165, 0.225, 1.1, 0.5, 0.6);
  const eyes = [-1, 1].map((s) => { const e = grp(Hd, s * 0.115, 0.055, 0.2); ball(e, '#ffffff', 0.078, 0, 0, 0); return { e, q: ball(e, INK, 0.046, 0, 0, 0.045), s }; });
  // 1970: the hair, the round orange glasses, the flares, the platform shoes
  const hair = grp(Hd, 0, 0.2, -0.06); ball(hair, HAIR, 0.36, 0, 0.09, -0.02, 1.12, 0.98, 0.9); for (let i = 0; i < 11; i++) { const a = -0.45 + i / 10 * (PI + 0.9); ball(hair, i % 2 ? HAIR : HAIR2, 0.115, cos(a) * 0.355, 0.09 + sin(a) * 0.31, 0.02); } for (const [x, y] of [[-0.17, 0.17], [0.05, 0.24], [0.21, 0.13]]) ball(hair, HAIR2, 0.08, x, y, 0.24);
  const specs = grp(Hd, 0, 0.055, 0.275); for (const s of [-1, 1]) { const o = add(specs, new THREE.CylinderGeometry(0.115, 0.115, 0.035, 18), '#ff9a1f', s * 0.13, 0, 0); o.rotation.x = PI / 2; const f = add(specs, new THREE.TorusGeometry(0.115, 0.024, 6, 20), '#fff3c4', s * 0.13, 0, 0.012); ball(specs, INK, 0.036, s * 0.13, 0, 0.022, 1, 1, 0.4); } rod(specs, '#fff3c4', [-0.03, 0.01, 0.01], [0.03, 0.01, 0.01], 0.022);
  const legs = [-1, 1].map((s) => { const g = grp(P, s * 0.15, 0.52, 0.02); const bare = grp(g); rod(bare, FUR, [0, 0.02, 0], [s * 0.01, -0.44, 0.0], 0.115, 0.075); ball(bare, DEEP, 0.1, s * 0.03, -0.465, 0.07, 1.0, 0.5, 1.45);
    const wide = grp(g); rod(wide, FL, [0, 0.06, 0], [s * 0.01, -0.22, 0], 0.15, 0.12); rod(wide, FL, [s * 0.01, -0.2, 0], [s * 0.04, -0.46, 0.0], 0.12, 0.235); rod(wide, FL2, [s * 0.036, -0.42, 0], [s * 0.043, -0.5, 0], 0.222, 0.245); bx(wide, '#e8402f', 0.17, 0.13, 0.34, s * 0.05, -0.555, 0.1); bx(wide, '#ffe9b0', 0.18, 0.05, 0.35, s * 0.05, -0.6, 0.1); return { g, bare, wide, s }; });
  const hips = grp(B, 0, 0.56, 0); ball(hips, FL, 0.3, 0, 0, 0, 1.02, 0.52, 0.99);
  const arms = [-1, 1].map((s) => { const g = grp(B, s * 0.235, 1.07, 0.04); rod(g, FUR, [0, 0, 0], [s * 0.05, -0.2, 0.05], 0.078, 0.064); const f = grp(g, s * 0.05, -0.2, 0.05); ball(f, FUR, 0.064, 0, 0, 0); rod(f, FUR, [0, 0, 0], [0, -0.17, 0], 0.064, 0.055); ball(f, DEEP, 0.07, 0, -0.19, 0); return { g, f, s }; });
  for (const s of [-1, 1]) rod(B, '#e8402f', [s * 0.17, 1.17, 0.13], [s * 0.15, 0.96, 0.27], 0.016); const tag = grp(B, 0, 0.83, 0.33); bx(tag, '#fff8e6', 0.56, 0.36, 0.03, 0, 0, 0); bx(tag, '#e8402f', 0.56, 0.14, 0.034, 0, 0.115, 0.002);
  let at = [0, 0];
  return { G, tick(u) {
    const old = u >= BACK && u < HOME70, d = env(u, 0.42, 0.45, 0.94, 0.985), beat = u * TAU * 8, b1 = sin(beat), shock = env(u, 0.225, 0.24, 0.36, 0.4), down = env(u, 0.14, 0.17, 0.27, 0.3), proud = 1 - S(0.1, 0.14, u), look = env(u, 0.32, 0.335, 0.385, 0.41), oops = env(u, 0.9, 0.92, 0.95, 0.985), dn = d * (old ? 1 : 1 - S(HOME70, 0.93, u));
    hair.visible = specs.visible = hips.visible = old; legs.forEach(({ bare, wide }) => { bare.visible = !old; wide.visible = old; }); ears.forEach((e) => { e.visible = !old; });
    P.rotation.y = YAW - 0.12 + 0.1 * dn * sin(beat / 2); const lift = old ? 0.1 : 0, sq = 0.035 * dn * (1 - Math.abs(b1)); P.position.y = lift; B.position.set(0.07 * dn * b1, -sq + 0.008 * sin(u * TAU * 4), 0); B.rotation.z = -0.09 * dn * b1;
    legs.forEach(({ g, s }) => { g.rotation.z = -0.13 * dn * b1 + s * 0.1 * dn; g.position.x = s * 0.15 + 0.05 * dn * b1; g.position.y = 0.52 + 0.05 * dn * max(0, s * b1); });
    Hd.rotation.x = 0.32 * down + 0.4 * look - 0.06 * proud; Hd.rotation.z = 0.12 * dn * b1; Hd.rotation.y = 0.12 * sin(u * TAU * 2) * (1 - down) * (1 - dn); hair.scale.setScalar(old ? 1 + 0.12 * (1 - S(BACK, BACK + 0.03, u)) * S(BACK - 0.001, BACK, u) - 0.02 * dn * b1 : 1);
    // one arm up and out, the other on the hip, and over again on the next bar
    const side = S(0.525, 0.545, u) - S(0.695, 0.715, u); arms.forEach(({ g, f, s }) => { const up = s > 0 ? 1 - side : side, away = shock * 0.9; g.rotation.z = s * (0.12 + away + dn * L(0.7, 2.0 + 0.18 * b1, up)) ; g.rotation.x = 0; f.rotation.z = s * (0.05 + 0.9 * shock - dn * L(1.75, 0.15, up)); if (proud > 0 && s > 0) { g.rotation.z += 0.62 * proud * s; f.rotation.z -= 1.75 * proud * s; } });
    const bl = blink(u, 0.06, 0.92), wide = 1 + 0.35 * shock + 0.25 * oops; eyes.forEach(({ e, q, s }) => { e.visible = !old; e.scale.set(wide, wide * (1 - 0.88 * bl), wide); q.position.set(0.02 * proud, -0.03 * down * (1 - 0.75 * shock), 0.045); }); mouth.scale.set(1.1 + 0.3 * dn, 0.45 + 0.9 * shock + 0.7 * dn, 0.6); tail.rotation.y = 0.2 * sin(u * TAU * 4) + 0.3 * dn * b1;
    at = spot(tag, OHALF, OCY, 0, 0, 0.02);
  }, post(c, u) {
    const q = otterAt(u), [tx, ty] = at.map(Math.round), old = u >= BACK && u < HOME70, year = u < NIL || u >= HOME70 ? '2026' : u < YEAR ? '0' : '1970';
    const own = layer((g) => { g.drawImage(c, 0, 0); if (year !== '0') small(g, old ? '1 JAN' : '9 JUN', tx, ty - 8, '#fff8e6');
      if (year === '0') { dots(g, DIG[0], tx, ty + 4, '#d02a1c'); return; }
      [...year].forEach((d, i) => { const t = u < NIL ? max(0, (u - LOSE - [0.012, 0, 0.026, 0.017][i]) * OT_SECS) : 0, x = tx - 9 + i * 6, y = ty + 4 + Math.round(150 * t * t); if (y > 112) return; if (t > 0.05) rim(g, DIG[d], x, y, '#fff8e6'); dots(g, DIG[d], x, y, old ? '#d02a1c' : '#1c2340'); }); });
    return jolt(own, q, OT_SECS, u);
  } };
}
sketch('no-date-userspace', otter, OHALF, OCY, 0, OT_SECS, 'all');

// ================= the llama in blocks: one block of the picture is kept in the wrong place, and it is the one with its head
// the picture is 5 x 5 blocks of 30 x 23; the head block goes from place to place by one flipped bit of the row or of the column: 4 down, 4 up, 2 down, 2 back, 2 up, 2 on
const TW = 30, TH = 23, TOP = 2, HOMEB = [3, 0], LL_SECS = 8.5, LHALF = 1.2, LCY = 1.13;
const SPOTS = [[0, [3, 0]], [0.13, [3, 4]], [0.4, [3, 0]], [0.5, [3, 2]], [0.555, [1, 2]], [0.8, [1, 0]], [0.87, [3, 0]]];
SPOTS.slice(1).forEach(([, b], i) => { const a = SPOTS[i][1]; if (a[0] === b[0]) one(a[1], b[1]); else if (a[1] === b[1]) one(a[0], b[0]); else throw new Error('a block may flip one bit only'); });
const placeOf = (u) => { let i = SPOTS.findLastIndex(([t]) => u >= t - 1e-6); return { i, p: SPOTS[i][1], was: i ? SPOTS[i - 1][1] : null, age: i ? (u - SPOTS[i][0]) * LL_SECS : 9, left: ((SPOTS[i + 1]?.[0] ?? 9) - u) * LL_SECS }; };
export function llama() {
  const WOOL = '#fff0d2', SHADE = '#e6c79a', FACE = '#d99a5b', TOE = '#6b3b2a', RED = '#ee3f5c', TEAL = '#1fb6a6', GOLD = '#ffc93e', G = new THREE.Group(), P = grp(G);
  P.rotation.y = YAW - 0.2;
  const body = grp(P, 0, 1.08, 0); ball(body, WOOL, 0.3, 0.42, 0.02, 0, 1, 1, 0.92); ball(body, WOOL, 0.3, 0.05, 0, 0, 1.25, 0.94, 0.95); ball(body, WOOL, 0.31, -0.36, 0.0, 0, 1, 1, 0.95);
  const rug = add(body, new THREE.CylinderGeometry(0.318, 0.318, 0.42, 24, 1, true, PI / 2 - 1.95, 3.9), RED, 0, 0.0, 0); rug.rotation.set(0, 0, PI / 2); for (const [x, c] of [[-0.24, GOLD], [-0.17, TEAL], [0.17, TEAL], [0.24, GOLD]]) { const o = add(body, new THREE.CylinderGeometry(0.324, 0.324, 0.07, 24, 1, true, PI / 2 - 1.95, 3.9), c, x, 0, 0); o.rotation.z = PI / 2; }
  const neck = grp(P, 0.5, 1.2, 0); rod(neck, WOOL, [-0.02, -0.12, 0], [0.0, 0.72, 0], 0.2, 0.15); for (const [y, r] of [[0.1, 0.2], [0.3, 0.185], [0.5, 0.17]]) ball(neck, WOOL, r, 0, y, 0, 1.08, 0.8, 1.05); const band = add(neck, new THREE.TorusGeometry(0.185, 0.035, 8, 22), TEAL, 0, 0.42, 0); band.rotation.x = PI / 2; for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.3; ball(neck, i % 2 ? RED : GOLD, 0.05, cos(a) * 0.2, 0.37, sin(a) * 0.2); }
  const Hd = grp(neck, 0.0, 0.84, 0); ball(Hd, WOOL, 0.165, 0, 0, 0, 1.05, 0.95, 1.05); ball(Hd, WOOL, 0.09, 0.03, 0.12, 0, 1.1, 0.65, 1); ball(Hd, FACE, 0.105, 0.17, -0.03, 0, 1.25, 0.78, 0.95); const nose = ball(Hd, TOE, 0.04, 0.29, 0.0, 0, 0.8, 0.7, 1.2), jaw = grp(Hd, 0.14, -0.085, 0); ball(jaw, FACE, 0.08, 0.06, 0, 0, 1.3, 0.5, 0.9);
  const ears = [-1, 1].map((s) => { const e = grp(Hd, -0.05, 0.12, s * 0.1); rod(e, WOOL, [0, 0, 0], [-0.05, 0.11, s * 0.05], 0.055, 0.028); ball(e, RED, 0.042, -0.055, 0.115, s * 0.055); return e; });
  const eyes = [-1, 1].map((s) => { const e = grp(Hd, 0.085, 0.045, s * 0.13); ball(e, '#ffffff', 0.075, 0, 0, 0); return { e, q: ball(e, INK, 0.044, 0.02, 0, s * 0.045), s }; });
  const tail = grp(P, -0.6, 1.14, 0); rod(tail, WOOL, [0.06, 0, 0], [-0.11, 0.05, 0], 0.08, 0.07); ball(tail, FACE, 0.09, -0.13, 0.03, 0); ball(tail, FACE, 0.07, -0.15, -0.06, 0);
  const legs = []; for (const x of [0.5, -0.42]) for (const s of [-1, 1]) { const g = grp(P, x, 0.95, s * 0.14); rod(g, s > 0 ? WOOL : SHADE, [0, 0, 0], [0, -0.62, 0], 0.13, 0.085); const f = grp(g, 0, -0.62, 0); ball(f, s > 0 ? WOOL : SHADE, 0.088, 0, 0, 0); rod(f, s > 0 ? WOOL : SHADE, [0, 0, 0], [0, -0.2, 0], 0.085, 0.08); ball(f, TOE, 0.1, 0.035, -0.235, 0, 1.35, 0.65, 1); legs.push({ g, f, s, x }); }
  return { G, tick(u) {
    const { i } = placeOf(u), on = (k, a, b) => env(u, a, a + 0.02, b - 0.02, b), foot = env(u, 0.19, 0.21, 0.38, 0.4), wag = env(u, 0.58, 0.6, 0.77, 0.795), home = !(i % 6) || i === 2, check = env(u, 0.895, 0.92, 0.95, 0.98), start = home ? (i === 6 ? 0.6 * (1 - S(0.88, 0.93, u)) : 0) : 1 - S(0, 0.5, placeOf(u).age) * 0.65, chew = i === 0 ? env(u, 0, 0.01, 0.1, 0.12) : i === 6 ? S(0.93, 0.97, u) : 0;
    const fine = legs.find((l) => l.x > 0 && l.s > 0), hoof = legs.find((l) => l.x > 0 && l.s < 0); fine.f.rotation.z = 0.5 * foot * (0.5 + 0.5 * sin(u * TAU * 17)); hoof.f.rotation.z = 0;
    neck.rotation.z = -0.3 * check; Hd.rotation.z = -0.35 * check; tail.rotation.x = 0.8 * wag * sin(u * TAU * 17); tail.rotation.z = 0.15 * wag; jaw.position.x = 0.14 + 0.02 * chew * sin(u * TAU * 17); jaw.position.y = -0.085 - 0.03 * start - 0.012 * chew * (1 + sin(u * TAU * 17));
    ears.forEach((e, k) => { e.rotation.x = 0; e.rotation.z = 0.5 * start + 0.12 * sin(u * TAU * 3 + k); });
    // the eyes go to where the head ought to be
    const lk = { 0: [0.02, 0], 1: [0.0, 0.05], 2: [0.02, 0], 3: [0, 0.05], 4: [0.045, 0.04], 5: [0.045, 0], 6: [0.02, 0] }[i], back = i === 1 ? env(u, 0.3, 0.31, 0.35, 0.36) : i === 4 ? env(u, 0.66, 0.67, 0.71, 0.72) : 0, bl = blink(u, 0.05, 0.27, 0.44, 0.63, 0.96);
    eyes.forEach(({ e, q, s }) => { const k = 1 + 0.35 * start; e.scale.set(k, k * (1 - 0.88 * bl), k); q.position.set(L(lk[0], 0, back), L(lk[1], 0, back) - 0.03 * check, s * 0.045); });
  }, post(c, u) {
    const { i, p, was, age, left } = placeOf(u), hx = HOMEB[0] * TW, hy = TOP + HOMEB[1] * TH, shut = p === HOMEB || (p[0] === HOMEB[0] && p[1] === HOMEB[1]);
    const block = (sx, sy, dx, dy, bright) => { // one block of the picture shown in another place: its square is all of it, ground and rim
      let t = layer((g) => g.drawImage(c, sx, sy, TW, TH, sx, sy, TW, TH)); t = split(t, age < 0.07 ? 3 : age < 0.24 ? 2 : 1);
      return layer((g) => { g.fillStyle = '#241b4d'; g.fillRect(dx, dy, TW, TH); g.save(); g.beginPath(); g.rect(dx, dy, TW, TH); g.clip(); g.drawImage(t, dx - sx, dy - sy); g.restore(); g.strokeStyle = bright; g.lineWidth = 1; g.strokeRect(dx + 0.5, dy + 0.5, TW - 1, TH - 1); }); };
    const x = p[0] * TW, y = TOP + p[1] * TH; let o = c;
    if (!shut) o = over(layer((g) => { g.drawImage(c, 0, 0); g.clearRect(hx, hy, TW, TH); g.clearRect(x, y, TW, TH); }), block(x, y, hx, hy, '#ff2e6a'), block(hx, hy, x, y, '#28e6ff'));
    if (was && age < 0.36) { const wx = was[0] * TW, wy = TOP + was[1] * TH, head = layer((g) => g.drawImage(c, hx, hy, TW, TH, wx, wy, TW, TH)); o = over(o, fade(colours(head, u), age < 0.12 ? 0.9 : age < 0.24 ? 0.55 : 0.25)); }
    if (left < 0.09) o = slices(o, 0.7, i, 8, 5); return split(o, age < 0.07 ? 3 : age < 0.15 ? 2 : 1);
  } };
}
sketch('broken-pixels-drivers', llama, LHALF, LCY, 0, LL_SECS, 'all');

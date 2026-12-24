// Set h8: two Error critters, the question-mark fish and the not-a-number moth. The fault they share with set g6 is copied from there as it is:
// a place is a number from 0 to 15, one step is 5 pixels, and every jump flips one bit of that number. A rainbow copy stays behind, red and cyan edges arrive.
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { fade, move, over, slices, split, mosaic, flat, halo, rainbow, hold } from '../lib/fx.js';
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
const ASK = { m: ['01110', '10001', '00001', '00110', '00100', '00000', '00100'], l: ['011110', '110011', '000011', '000110', '001100', '001100', '000000', '001100', '001100'] };
const lozenge = (r) => Array.from({ length: 2 * r + 1 }, (_, y) => Array.from({ length: 2 * r + 1 }, (_, x) => (Math.abs(x - r) + Math.abs(y - r) <= r ? '1' : '0')).join(''));
const LOZ = {}, replaced = (g, x, y, r) => { x = Math.round(x) + 0.5; y = Math.round(y) + 0.5; dots(g, LOZ[r] ??= lozenge(r), x, y, '#f4f6ff'); dots(g, LOZ[r - 1] ??= lozenge(r - 1), x, y, '#0b0c12'); dots(g, ASK.m, x, y, '#ffffff'); };
const NOTE = ['0001111111', '0001111111', '0001000001', '0001000001', '0001000001', '0001000001', '0111000111', '1111001111', '1111001111', '0110000110'];

// ================= the question-mark fish: it sings notes; then what comes out can no longer be read, nor, scale by scale, can the fish
const FISH_SECS = 8, FHALF = 1.22, FCY = 0.86, fishAt = path([[0, 0], [0.3, 8], [0.48, 9], [0.66, 1]]);
const SUNG = [0.05, 0.17, 0.3, 0.39, 0.48, 0.57, 0.66], LOST = 0.77, BAD = 2, LIFE = 0.17; // the moments of the notes; from number BAD on they are spoilt
export function fish(plain = 0) {
  const GOLD = '#ff8b2b', SIDE = 0.24, LIGHT = '#ffb457', DEEP = '#e85f1c', FIN = '#ffd9a0', LIP = '#ff5f5f', G = new THREE.Group(), X0 = -21, K = 60 / FHALF, P = grp(G, RT[0] * X0 / K, 0.5, RT[2] * X0 / K), B = grp(P);
  const A = [0.5, 0.43, 0.34], hull = grp(B); add(hull, new THREE.SphereGeometry(1, 24, 18), GOLD).scale.set(...A); ball(hull, '#ffe9c8', 0.36, 0.05, -0.12, 0, 1.15, 0.87, 0.86); // body, pale belly
  const on = (x, y, s = 1, k = 1) => [x, y, s * k * A[2] * Math.sqrt(max(0, 1 - (x / A[0]) ** 2 - (y / A[1]) ** 2))];
  const scales = []; for (const [x, y] of [[-0.34, 0], [-0.2, 0.145], [-0.2, -0.145], [-0.055, 0], [-0.055, 0.285], [-0.055, -0.285], [0.09, -0.145]]) for (const s of [1, -1]) { const p = on(x, y, s), n = new THREE.Vector3(p[0] / A[0] ** 2, p[1] / A[1] ** 2, p[2] / A[2] ** 2).normalize(), h = grp(hull, ...p); h.lookAt(h.position.clone().add(n)); const o = bx(h, scales.length % 2 ? LIGHT : '#ffc777', 0.17, 0.17, 0.04, 0, 0, 0); o.rotation.z = TAU / 8; if (s > 0) scales.push(h); }
  // what is left when the whole fish cannot be read any more: one big sign with a fish's tail, fins and face
  const sign = grp(B, 0.02, 0, 0), q1 = bx(sign, '#f4f6ff', 0.84, 0.84, 0.2, 0, 0, 0), q2 = bx(sign, INK, 0.76, 0.76, 0.24, 0, 0, 0); q1.rotation.z = q2.rotation.z = TAU / 8;
  const tail = grp(B, -0.42, 0.0, 0), lobe = (a, l, w) => { const g = grp(tail); g.rotation.z = a; ball(g, FIN, l, -l * 0.8, 0, 0, 1, w, 0.16); ball(g, DEEP, l * 0.6, -l * 0.45, 0, 0, 1, w * 0.9, 0.34); return g; }; const lobes = [lobe(-0.6, 0.25, 0.5), lobe(0.6, 0.25, 0.5)];
  const top = grp(B, -0.06, 0.38, 0); for (const [x, y, a, l] of [[-0.12, 0.02, 0.75, 0.15], [0, 0.06, 0.5, 0.18], [0.12, 0.04, 0.3, 0.15]]) { const o = ball(top, DEEP, l, x, y, 0, 0.5, 1, 0.25); o.rotation.z = a; }
  const fins = [-1, 1].map((s) => { const g = grp(B, 0.1, -0.2, s * 0.26); ball(g, FIN, 0.15, -0.09, -0.05, s * 0.05, 1.1, 0.6, 0.3); return g; });
  const face = grp(B, 0.44, -0.04, 0), lips = add(face, new THREE.TorusGeometry(0.1, 0.045, 8, 18), LIP, 0.06, 0, 0); lips.rotation.y = PI / 2; const hole = ball(face, '#5a1020', 0.1, 0.045, 0, 0, 0.45, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(B, 0.3, 0.17, s * 0.215); ball(e, '#ffffff', 0.125, 0, 0, 0); const q = ball(e, INK, 0.07, 0.06, 0, s * 0.06); const lid = tube(e, INK, [[-0.06, -0.035, s * 0.115], [0.012, 0.045, s * 0.13], [0.085, -0.035, s * 0.105]], 0.022); return { e, q, lid, s }; });
  const pts = { scales: [], mouth: [0, 0], sign: [0, 0] };
  return { G, tick(u) {
    const sing = max(...SUNG.map((t) => env(u, t - 0.025, t, t + 0.03, t + 0.06))), gone = u >= LOST, joy = 1 - S(0.3, 0.32, u), shock = env(u, 0.3, 0.315, 0.37, 0.39), w = u * TAU;
    P.position.y = 0.5 + 0.035 * sin(w * 3); B.rotation.z = 0.16 * sing + 0.05 * sin(w * 4) - (gone ? 0.1 : 0) * S(LOST, LOST + 0.05, u) * (1 - S(0.94, 1, u)); B.rotation.y = SIDE + 0.05 * sin(w * 4 + 1); const gulp = 1 + 0.06 * sing; hull.scale.set(gulp, gulp, gulp);
    hull.visible = !gone; sign.visible = gone; sign.rotation.y = YAW - SIDE; const o = max(sing, 0.55 * shock, gone ? 0.35 : 0); lips.scale.set(0.55 + 0.75 * o, 0.45 + 1.05 * o, 1); hole.scale.set(0.45, 0.4 + 1.0 * o, 0.5 + 0.7 * o); face.position.x = 0.44 + 0.04 * o + (gone ? 0.1 : 0);
    tail.rotation.y = 0.45 * sin(w * 8); lobes.forEach((l, i) => { l.rotation.z = (i ? 0.6 : -0.6) + 0.1 * sin(w * 8 + 1 + i); }); top.rotation.z = 0.08 * sin(w * 4 + 2); fins.forEach((f, i) => { f.rotation.x = (i ? 1 : -1) * (0.25 + 0.35 * sin(w * 8 + 2)); f.rotation.z = -0.2 + 0.25 * sin(w * 8); });
    const shut = joy > 0.5 && sing > 0.4, bl = blink(u, 0.44, 0.63, 0.87), up = u > 0.31 && u < LOST ? 1 : 0, down = gone && u < 0.93 ? 1 : 0;
    eyes.forEach(({ e, q, lid, s }) => { const big = 1 + 0.25 * shock + (gone ? 0.12 : 0); e.scale.set(big, big * (1 - 0.88 * bl), big); q.visible = !shut; lid.visible = shut; q.position.set(0.05 + 0.02 * up - 0.02 * down, 0.045 * up, s * (0.06 + 0.02 * down)); });
    pts.scales = scales.map((h) => spot(h, FHALF, FCY)); pts.mouth = spot(face, FHALF, FCY, 0.12, 0, 0); pts.sign = spot(sign, FHALF, FCY, 0, 0, 0.12);
  }, post(c, u) {
    const q = fishAt(u), lost = u >= LOST ? 0 : SUNG.filter((t, i) => i >= BAD && u >= t + (i === BAD && !plain ? 0.035 : 0)).length;
    const own = layer((g) => { g.drawImage(c, 0, 0); if (u >= LOST) dots(g, ASK.l, pts.sign[0] - 8, pts.sign[1] - 1, '#ffffff', 2); else [3, 2, 1, 6, 0].slice(0, lost).forEach((i) => replaced(g, ...pts.scales[i], 7)); });
    let f = jolt(own, q, FISH_SECS, u); if (u >= LOST && u < LOST + 0.03) f = split(slices(f, u < LOST + 0.012 ? 0.8 : 0, 3, 9, 8), 3);
    const songs = SUNG.map((t, i) => { const a = (u - t) / LIFE; if (a < 0 || a >= 1) return null; const at = fishAt(t).n * STEP + 75 + X0 + 31, e = 1 - (1 - a) ** 1.6, x = at + 4 * e + 2 * sin(a * 7), y = 66 - 48 * e, bad = plain || (i >= BAD && (i > BAD || a > 0.28));
      let n = layer((g) => { if (bad) replaced(g, x, y, 9); else { rim(g, NOTE, x, y, '#07080e'); dots(g, NOTE, x, y, '#ffe45c'); } }); if (bad && i === BAD && a < 0.42) n = split(n, 3); return a > 0.86 ? fade(n, a > 0.93 ? 0.35 : 0.7) : n; }).filter(Boolean);
    return over(f, ...songs);
  } };
}
sketch('mojibake-fish-libraries', fish, FHALF, FCY, 0, FISH_SECS, 'all');

// ================= the not-a-number moth: it wears NaN on its wings, and no mirror can show it itself, because it is not equal to itself
const MOTH_SECS = 8.5, MHALF = 1.28, MCY = 0.93, mothAt = path([[0, 0], [0.1, 8], [0.32, 0], [0.4, 4], [0.61, 6], [0.83, 2]]);
const LOOKS = [[0.1, 0.32], [0.4, 0.61], [0.61, 0.83]], whom = (u) => LOOKS.findIndex(([a, b]) => u >= a && u < b), NEW = 17, NE = (f) => Array.from({ length: NEW }, (_, y) => Array.from({ length: NEW }, (_, x) => (f(x - 8, y - 8) ? '1' : '0')).join('')), BARS = NE((x, y) => Math.abs(x) <= 7 && Math.abs(Math.abs(y) - 3) <= 1), SLASH = NE((x, y) => Math.abs(x + y * 0.62) <= 1.3), BOTH = BARS.map((r, y) => [...r].map((v, x) => (v === '1' || SLASH[y][x] === '1' ? '1' : '0')).join(''));
const LETTER = { N: ['1001', '1101', '1111', '1011', '1001'], a: ['0110', '0001', '0111', '1001', '0111'] };
const letter = (p, ch, q, x, y, z, col = '#2c1430') => LETTER[ch].forEach((r, b) => [...r].forEach((v, a) => { if (v === '1') bx(p, col, q * 1.04, q * 1.04, 0.03, x + (a - 1.5) * q, y + (2 - b) * q, z); }));
const flatShape = (p, col, P, z, d = 0.05) => { const sh = new THREE.Shape(); sh.moveTo(...P[0]); sh.splineThru(P.slice(1).concat([P[0]]).map(([x, y]) => new THREE.Vector2(x, y))); return add(p, new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 20 }), col, 0, 0, z); };
const looker = (p, r, x, y, z, pr = 0.55) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * pr, 0, 0, r * 0.62); return { e, q, r }; };
export function moth(back = 0) {
  const WOOL = '#ffd84a', PINK = '#ff6fa8', ROSE = '#d93f80', K = 60 / MHALF, G = new THREE.Group(), at = (x) => [RT[0] * x / K, 0, RT[2] * x / K];
  // the moth looks along its own +z
  const M = grp(G, ...at(-35)), T = grp(M); ball(T, WOOL, 0.235, 0, 0.4, 0, 1, 1.25, 0.95); ball(T, '#fff0b0', 0.255, 0, 0.68, 0.0, 1.05, 0.72, 0.98); letter(T, 'a', 0.052, 0, 0.42, 0.225);
  M.scale.setScalar(0.93); const H1 = grp(T, 0, 0.98, 0.02); ball(H1, WOOL, 0.255, 0, 0, 0, 1.08, 0.95, 0.95);
  const eyes = [-1, 1].map((s) => looker(H1, 0.115, s * 0.115, 0.035, 0.185)), mouth = ball(H1, '#7a1f45', 0.045, 0, -0.115, 0.215, 1, 1, 0.5);
  const feel = [-1, 1].map((s) => { const g = grp(H1, s * 0.1, 0.2, 0); const P = [[0, 0, 0], [s * 0.1, 0.14, 0.02], [s * 0.24, 0.24, 0.04]]; tube(g, ROSE, P, 0.022); for (const [k, l] of [[0.45, 0.07], [0.7, 0.06], [0.95, 0.045]]) rod(g, PINK, [s * (0.24 * k - l * 0.5), 0.26 * k + l, 0.03], [s * (0.24 * k + l), 0.25 * k - l * 0.6, 0.03], 0.02); return g; });
  const wings = [-1, 1].map((s) => { const g = grp(T, s * 0.12, 0.72, -0.14), f = (P) => P.map(([x, y]) => [s * x, y]); flatShape(g, ROSE, f([[0, 0.02], [0.3, -0.08], [0.42, -0.3], [0.24, -0.46], [0.02, -0.3]]), -0.06); flatShape(g, PINK, f([[-0.03, 0.08], [0.22, 0.3], [0.52, 0.36], [0.54, 0.1], [0.44, -0.16], [0.1, -0.12]]), 0); flatShape(g, '#ffe98a', f([[0.1, 0.08], [0.24, 0.22], [0.44, 0.25], [0.45, 0.06], [0.37, -0.09], [0.13, -0.06]]), 0.035, 0.03); letter(g, 'N', 0.058, s * 0.3, 0.075, 0.075); return { g, s }; });
  const arms = [-1, 1].map((s) => { const g = grp(T, s * 0.2, 0.66, 0.08); rod(g, WOOL, [0, 0, 0], [s * 0.1, -0.16, 0.06], 0.04); ball(g, '#fff6d8', 0.062, s * 0.1, -0.17, 0.06); return { g, s }; });
  for (const s of [-1, 1]) { rod(M, ROSE, [s * 0.1, 0.2, 0], [s * 0.1, 0.03, 0.01], 0.042); ball(M, ROSE, 0.06, s * 0.1, 0.035, 0.05, 1, 0.6, 1.5); }
  // the mirror, turned a little towards the moth; whoever is in it is a low relief on the glass
  const R = grp(G, ...at(51)); R.rotation.y = YAW - 0.35; const J = grp(R, 0, 0.92, 0), FR = '#8f7bf0', RX = 0.35, RY = 0.62, ell = (r, d, col, z) => { const o = add(J, new THREE.CylinderGeometry(1, 1, d, 36), col, 0, 0, z); o.rotation.x = PI / 2; o.scale.set(RX * r, 1, RY * r); return o; };
  ell(1, 0.05, '#22436b', 0); const ring = add(J, new THREE.TorusGeometry(1, 0.13, 8, 40), FR); ring.scale.set(RX + 0.035, RY + 0.035, 0.4); ball(J, '#ffd76a', 0.07, 0, RY + 0.08, 0, 1.3, 0.9, 0.8);
  rod(R, FR, [0, 0.27, 0], [0, 0.08, 0], 0.06); for (const s of [-1, 1]) rod(R, FR, [0, 0.12, 0], [s * 0.27, 0.035, 0.06], 0.05, 0.045);
  const shine = [[-0.2, 0.2, 0.0, 0.42], [-0.22, 0.02, 0.1, 0.36]].map(([a, b, c, d]) => rod(J, '#7fb4e6', [a, b, 0.03], [c, d, 0.03], 0.02));
  const bust = (col, make) => { const g = grp(J, 0.01, -0.06, 0.03); g.scale.z = 0.3; const b = ball(g, col, 0.2, 0, -0.27, 0, 1.0, 1.05, 0.8), h = grp(g, 0, 0.06, 0.12), a = grp(g, -0.17, -0.2, 0.1); rod(a, col, [0, 0, 0], [-0.08, 0.17, 0.05], 0.05); ball(a, col, 0.066, -0.08, 0.18, 0.05); return { g, b, h, a, ...make(h, g) }; };
  const guests = [
    bust('#5fd052', (h, g) => { ball(h, '#5fd052', 0.22, 0, 0, 0, 1.12, 0.78, 1); ball(g, '#d6f5a8', 0.14, 0.01, -0.29, 0.14, 1, 1, 0.5); const es = [-1, 1].map((s) => { ball(h, '#5fd052', 0.105, s * 0.125, 0.17, 0); return looker(h, 0.085, s * 0.125, 0.185, 0.1); }); tube(h, '#1d5a2a', [[-0.15, -0.02, 0.2], [0, -0.085, 0.26], [0.15, -0.02, 0.2]], 0.02); return { es }; }),
    bust('#ff9a3d', (h, g) => { ball(h, '#ff9a3d', 0.215, 0, 0, 0, 1.06, 0.92, 1); for (const s of [-1, 1]) { const e = add(h, new THREE.ConeGeometry(0.09, 0.2, 4), '#ff9a3d', s * 0.135, 0.22, 0); e.rotation.z = -s * 0.25; } ball(h, '#fff3dc', 0.095, 0, -0.085, 0.17, 1.3, 0.8, 0.6); ball(h, '#e0406a', 0.03, 0, -0.045, 0.27); ball(g, '#fff3dc', 0.12, 0.01, -0.28, 0.14, 1, 1, 0.5); return { es: [-1, 1].map((s) => looker(h, 0.075, s * 0.1, 0.045, 0.18)) }; }),
    bust('#f3f1ff', (h) => { ball(h, '#f3f1ff', 0.195, 0, -0.03, 0, 1.05, 0.95, 1); for (const s of [-1, 1]) { ball(h, '#f3f1ff', 0.2, s * 0.095, 0.27, 0, 0.36, 1, 0.5); ball(h, '#ff9dbb', 0.14, s * 0.095, 0.27, 0.07, 0.25, 1, 0.4); } ball(h, '#ff6f9d', 0.034, 0, -0.06, 0.2); for (const x of [-0.022, 0.022]) bx(h, '#ffffff', 0.036, 0.06, 0.03, x, -0.13, 0.2); return { es: [-1, 1].map((s) => { const e = looker(h, 0.07, s * 0.09, 0.03, 0.17, 0.66); e.q.material = m('#c22a55'); return e; }) }; }),
  ];
  return { G, tick(u) {
    const w = whom(u), near = w >= 0, a = near ? LOOKS[w][0] : 0, v = near ? (u - a) / (LOOKS[w][1] - a) : 0, wv = near ? env(v, 0.3, 0.4, 0.72, 0.84) : 0, wag = sin(v * TAU * 4), start = near ? 1 - S(0.04, 0.2, v) : 0, shrug = env(u, 0.86, 0.885, 0.96, 0.99), us = near ? 0 : 1, lean = near ? env(v, 0.1, 0.25, 0.8, 0.95) : 0;
    M.rotation.y = YAW + (back ? PI - 0.35 : near ? 0.5 : u < 0.1 ? 0.3 : 0.05); T.rotation.z = -0.07 * lean + 0.03 * sin(u * TAU * 4); T.position.y = 0.012 * sin(u * TAU * 8); H1.rotation.y = near ? 0.25 : u < 0.1 ? 0.3 : 0; H1.rotation.z = (near ? 0.2 * sin(v * TAU) : 0) + 0.18 * shrug;
    const bl = blink(u, 0.05, 0.345, 0.375, 0.56, 0.9); eyes.forEach(({ e, q, r }) => { const k = 1 + 0.3 * start; e.scale.set(k, k * (1 - 0.88 * bl), k); q.position.set(near ? r * 0.35 : u < 0.1 ? r * 0.35 : 0, near ? 0.01 : -0.01, r * 0.62); }); mouth.scale.set(1 + 0.2 * start, us && shrug > 0.3 ? 0.45 : 0.7 + 1.1 * start, 0.5);
    wings.forEach(({ g, s }) => { g.rotation.y = -s * (0.12 + 0.2 * sin(u * TAU * 8) * (near ? 0.6 : 1) - 0.12 * start); g.rotation.z = s * (0.16 * start + 0.12 * shrug); }); feel.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * (0.1 * sin(u * TAU * 8 + i) - 0.35 * start); });
    arms.forEach(({ g, s }) => { g.rotation.z = s * ((s > 0 ? 1.8 * wv + 0.3 * wv * wag : 0) + 1.5 * shrug); g.position.z = 0.08 + 0.05 * shrug; });
    // who is in the glass does all the moth does, as a mirror picture should
    guests.forEach(({ g, h, a: arm, es }, i) => { g.visible = i === w; if (i !== w) return; g.rotation.z = 0.07 * lean; h.rotation.z = -0.2 * sin(v * TAU); arm.rotation.z = -3.5 * (1 - wv) - 0.3 * wv * wag; es.forEach(({ e, q, r }) => { const k = 1 + 0.2 * start; e.scale.set(k, k * (1 - 0.88 * bl), k); q.position.x = -r * 0.32; }); }); shine.forEach((o) => { o.visible = !near; });
  }, post(c, u) { // the two stand apart, so the picture can be cut between them: the moth jumps, the mirror stays
    const q = mothAt(u), w = whom(u), me = jolt(layer((g) => g.drawImage(c, 0, 0, 84, H, 0, 0, 84, H)), q, MOTH_SECS, u); let glass = layer((g) => g.drawImage(c, 84, 0, W - 84, H, 84, 0, W - 84, H));
    if (w >= 0) { const age = (u - LOOKS[w][0]) * MOTH_SECS; if (age < 0.12) glass = slices(glass, 0.7, w + 2, 7, 3); if (age < 0.24) glass = split(glass, age < 0.12 ? 2 : 1); }
    const on = w >= 0 ? (u - LOOKS[w][0]) / (LOOKS[w][1] - LOOKS[w][0]) : 0, sign = layer((g) => { if (on > 0.3 && on < 0.95) { const y = 15 - Math.round(3 * hump(0.3, 0.45, on)); for (const [a, b] of [[0, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]]) rim(g, BOTH, 98 + a, y + b, '#07080e'); dots(g, BARS, 98, y, '#fff3c4'); dots(g, SLASH, 98, y, '#ff4b45'); } });
    return over(glass, me, sign);
  } };
}
sketch('nan-moth-microcode', moth, MHALF, MCY, 0, MOTH_SECS, 'all');

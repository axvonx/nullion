// The two-armed juggler, copied from ideas/e8/sketches.js; only the sign changed.
// Set e8: memory management. The walrus and the cow start from their first versions, the quill, the gap and the cage from their own code.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, show, pop, cross, burst } from '../lib/signs.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), L = (a, b, k) => a + (b - a) * k, lerp = L;
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const key3 = (u, k) => [0, 1, 2].map((j) => key(u, k.map(([t, p]) => [t, p[j]])));
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2, hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.018, a + 0.018, u)), 0);
const V = (...a) => new THREE.Vector3(...a), UP = V(0, 1, 0), VA = V(0, 0, 0), VB = V(0, 0, 0);
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k, x = 1, y = 1, z = 1) => { o.visible = k > 0.001; o.scale.set(max(1e-3, x * k), max(1e-3, y * k), max(1e-3, z * k)); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const put = (g, R, x, y, z) => { R.updateMatrix(); g.position.set(x, y, z).applyMatrix4(R.matrix); }; // a stage place, for a symbol in the unturned root
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0, 1, 1, 0.6); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.42, 1, 1, 0.6); return { e, q, look: (a, b) => q.position.set(a * r, b * r, r * 0.42), shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };
// a page block with dark edges, so blocks side by side can be counted
const block = (p, c, w, h, d) => { const j = free(grp(p)); bx(j, c, w, h, d, 0, 0, 0); const e = 0.028; for (const a of [-1, 1]) for (const b of [-1, 1]) { bx(j, INK, w + 0.01, e, e, 0, a * h / 2, b * d / 2); bx(j, INK, e, h + 0.01, e, a * w / 2, 0, b * d / 2); bx(j, INK, e, e, d + 0.01, a * w / 2, b * h / 2, 0); } return j; };

const HALF = 1.58;
function juggler() {
  const { G, R } = stage(0.38, 0.09);
  const RED = '#3f8cff', YEL = '#ffd23e', BLU = '#3ecf6a', Z = 0.16, HI = 1.02, LO = 0.5, SX = 1.22, PALE2 = new THREE.Color('#dfe9ee'), HOT = new THREE.Color('#ff5236');
  const far = free(grp(R)); bx(far, '#6b4a36', 0.44, 1.32, 0.07, SX, 0.66, Z - 0.17); for (const y of [LO, HI]) bx(far, '#a8703f', 0.44, 0.05, 0.3, SX, y - 0.24, Z); bx(far, '#6b4a36', 0.54, 0.07, 0.42, SX, 0.035, Z);
  // the sign: "work" over a progress bar that never gets anywhere, square to the viewer so the letters land on whole pixels
  const work = free(grp(R, -1.42, 0, 0.05)); bx(work, '#59648c', 0.36, 0.06, 0.3, 0, 0.03, 0); bx(work, '#59648c', 0.08, 0.5, 0.08, 0, 0.28, 0);
  const P = 2 * 2 * HALF / 120, screen = face(G, 0, 0, 0), cell = (c, x, y, w, h, z) => bx(screen, c, w * P, h * P, 0.02, (x + w / 2) * P, (y + h / 2) * P, z);
  bx(screen, '#aab4d4', 21 * P, 15 * P, 0.1, 0, 0, -0.05); bx(screen, '#141a2c', 19 * P, 13 * P, 0.02, 0, 0, 0.005);
  const FONT = { W: ['10001', '10001', '10101', '10101', '01010'], O: ['111', '101', '101', '101', '111'], R: ['110', '101', '110', '101', '101'], K: ['101', '101', '110', '101', '101'] };
  let gx = -8.5; for (const ch of 'WORK') { FONT[ch].forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') cell('#ffffff', gx + x, 4 - y - 1, 1, 1, 0.022); })); gx += FONT[ch][0].length + 1; }
  cell('#6f7ba6', -8.5, -5.5, 17, 5, 0.022); cell('#141a2c', -7.5, -4.5, 15, 3, 0.03);
  const fill = bx(screen, '#ff5a3c', P, 3 * P, 0.02, 0, -3 * P, 0.045);
  const C = grp(R), mat = m('#dfe9ee').clone(), b = ball(C, '#dfe9ee', 0.31, 0, 0, 0, 1, 1.12, 0.9); b.material = mat;
  const F = grp(C), eyes = [-1, 1].map((s) => eye(F, s * 0.12, 0.08, 0.255, 0.095)), mouth = ball(F, INK, 0.055, 0, -0.1, 0.262, 1, 1, 0.4);
  const legs = [-1, 1].map(() => ({ l: link(C, '#5a6684', 0.05), f: ball(C, '#5a6684', 0.09, 0, 0, 0, 1.4, 0.65, 1.2) }));
  const arms = [-1, 1].map(() => ({ l: link(R, '#5a6684', 0.045), h: ball(R, '#5a6684', 0.075, 0, 0, 0) }));
  const page = (p, c, s = 1) => { const g = free(grp(p)); bx(g, c, 0.32 * s, 0.42 * s, 0.05, 0, 0, 0); for (const y of [0.09, 0, -0.09]) bx(g, '#ffffff', 0.2 * s, 0.035 * s, 0.056, 0, y * s, 0); return g; };
  const blue = page(R, BLU), red = page(R, RED), yel = page(R, YEL);
  const think = [YEL, RED].map((c) => { const g = face(G, 0, 0, 0), puff = (r, x, y, z) => { const o = add(g, new THREE.CylinderGeometry(r, r, 0.05, 24), '#ffffff', x, y, z); o.rotation.x = PI / 2; }; puff(0.31, 0, 0, 0); puff(0.2, -0.24, -0.04, 0.002); puff(0.2, 0.24, -0.04, -0.002); puff(0.06, 0.02, -0.41, 0); page(g, c, 0.85).position.z = 0.1; return g; });
  const sweat = [0, 1, 2, 3].map(() => free(ball(R, '#8fd8ff', 0.05, 0, 0, 0, 0.8, 1.3, 0.8)));
  const HX = 0.47, HY = 0.62, W = -0.3, E = 0.36;
  return { G, tick(u) {
    put(screen, R, -1.42, 0.78, 0.05);
    const done = 4 * max(S(0.2, 0.3, u) * (1 - S(0.33, 0.35, u)), S(0.64, 0.73, u) * (1 - S(0.75, 0.77, u))), n = max(1, Math.round(done)); fill.scale.x = n; fill.position.x = (-7.5 + n / 2) * P; // creeps while it holds its pages, lost the moment it has to run again
    const x = key(u, [[0, W], [0.07, W], [0.19, E], [0.33, E], [0.45, W], [0.53, W], [0.63, E], [0.75, E], [0.86, W], [1, W]]);
    const runs = [[0.07, 0.19, 1], [0.33, 0.45, -1], [0.53, 0.63, 1], [0.75, 0.86, -1]]; let run = 0, dir = 0; for (const [a, c, s] of runs) { const k = env(u, a, a + 0.02, c - 0.02, c); run += k; dir += s * k; }
    const heat = key(u, [[0, 0], [0.07, 0], [0.45, 0.6], [0.86, 1], [0.9, 1], [1, 0]]), pant = env(u, 0.85, 0.88, 0.96, 1), at = env(u, 0.18, 0.2, 0.32, 0.34) + env(u, 0.62, 0.64, 0.74, 0.76);
    const step = sin(u * TAU * 26), by = 0.6 + 0.05 * run * Math.abs(step) + 0.012 * sin(u * TAU * 5) + 0.03 * pant * sin(u * TAU * 24) - 0.05 * pant;
    C.position.set(x, 0, 0); b.position.y = by; b.rotation.z = -0.16 * dir; b.scale.set(1 + 0.03 * pant * sin(u * TAU * 24), 1.12, 0.9); F.position.y = by; F.rotation.y = 0.55 * dir + 0.55 * at - 0.35 * (1 - S(0, 0.07, u) + env(u, 0.44, 0.47, 0.51, 0.54) + S(0.85, 0.88, u)); F.rotation.z = -0.16 * dir;
    mat.color.copy(PALE2).lerp(HOT, heat);
    legs.forEach(({ l, f }, i) => { const s = i ? 1 : -1, ph = u * TAU * 13 + (i ? PI : 0), p = [s * 0.13 + 0.17 * sin(ph) * dir, 0.06 + 0.13 * run * max(0, cos(ph)), 0]; f.position.set(...p); place(l, [s * 0.12, by - 0.26, 0], p); });
    // the right hand: puts its page on one ledge, takes the page from the other
    const home = [x + HX, HY + 0.03 * run * step - 0.05 * pant, Z], near = E + HX, trip = (a, z, from, to) => { const k = (u - a) / (z - a); return k <= 0 || k >= 1 ? null : key3(k, [[0, [near, HY, Z]], [0.14, [near, from, Z]], [0.3, [SX, from, Z]], [0.36, [SX, from, Z]], [0.48, [near, from, Z]], [0.6, [near, to, Z]], [0.72, [SX, to, Z]], [0.76, [SX, to, Z]], [0.88, [near, to, Z]], [1, [near, HY, Z]]]); };
    const T1 = [0.19, 0.33], T2 = [0.63, 0.75], rh = trip(...T1, LO, HI) ?? trip(...T2, HI, LO) ?? home, lh = [x - HX, HY - 0.03 * run * step - 0.05 * pant, Z];
    [[lh, 0], [rh, 1]].forEach(([p, i]) => { arms[i].h.position.set(p[0], p[1], p[2] - 0.07); place(arms[i].l, [x + (i ? 0.24 : -0.24), by + 0.04, 0.04], [p[0], p[1], p[2] - 0.07]); });
    const when = ([a, z], k) => a + (z - a) * k, inR = u < when(T1, 0.33) || u > when(T2, 0.74), inY = u > when(T1, 0.74) && u < when(T2, 0.33);
    blue.position.set(...lh); red.position.set(...(inR ? rh : [SX, LO, Z])); yel.position.set(...(inY ? rh : [SX, HI, Z]));
    think.forEach((g, i) => { put(g, R, x, 1.52, 0); const k = i ? pop(0.46, when(T2, 0.8), u, 0.03) : u > 0.9 ? pop(0.955, 1.3, u, 0.04) : pop(-0.2, when(T1, 0.8), u, 0.03); show(g, k); });
    eyes.forEach((e) => { e.look(0, -0.15 * pant); e.shut(max(0.65 * pant, blink(u, 0.04, 0.5))); e.e.scale.x = 1; }); mouth.scale.set(0.7 + 0.5 * heat, 0.35 + heat * (0.7 + 0.35 * sin(u * TAU * 24)), 0.4);
    sweat.forEach((o, i) => { const k = (u * 13 + i / 4) % 1, s = i % 2 ? 1 : -1; o.position.set(x + s * (0.2 + 0.26 * k), by + 0.3 + 0.24 * sin(PI * k) - 0.1 * k, 0.12); size(o, S(0.35, 0.7, heat) * sin(PI * k), 0.8, 1.3, 0.8); });
  } };
}
export { juggler, HALF };

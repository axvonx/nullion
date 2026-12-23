// A copy of another set's models, so that signs can be added here (made for d9).
// Agent 10's sketches. Constant across the tortoises: the green skin, the yellow cheek patch and the big half-lidded eyes.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE } from '../lib/kit.js';
export const REG = {};
const sketch = (id, make) => { REG[id] = make; };
const SKIN = '#8cc25a', SKIN2 = '#5f9143', CHEEK = '#f2c83a', GOLD = '#f4c542';
const PI = Math.PI;
// ---- shared tortoise parts
function face(p, k = 1) { // head centred on (0,0,0), looking +x
  const H = grp(p); H.scale.setScalar(k); ball(H, SKIN, 0.2, 0, 0, 0, 1.25, 1, 1);
  for (const s of [-1, 1]) { ball(H, PALE, 0.095, 0.1, 0.09, s * 0.15); ball(H, INK, 0.058, 0.17, 0.085, s * 0.19); bx(H, SKIN2, 0.19, 0.05, 0.12, 0.12, 0.18, s * 0.16).rotation.z = -0.12; ball(H, CHEEK, 0.07, 0.02, -0.06, s * 0.17, 1.4, 0.8, 0.6); }
  rod(H, INK, [0.2, -0.07, -0.1], [0.2, -0.07, 0.1], 0.014);
  return H;
}
function legs(p, x = 0.36, z = 0.3, y = 0.3) { return [[x, z], [x, -z], [-x, z], [-x, -z]].map(([a, b], i) => { const g = grp(p, a, y, b); rod(g, SKIN, [0, 0, 0], [0.02, -y + 0.07, b > 0 ? 0.04 : -0.04], 0.11); ball(g, SKIN2, 0.12, 0.05, -y + 0.07, b > 0 ? 0.04 : -0.04, 1.2, 0.6, 1); g.userData.ph = i === 0 || i === 3 ? 0 : PI; return g; }); }
const step = (L, phase, amp) => L.forEach((g) => { g.rotation.z = amp * sin(phase + g.userData.ph); });
function dashes(p, c = '#4a5070') { const D = [...Array(7)].map((_, i) => bx(p, c, 0.22, 0.03, 0.06, 0, 0.01, i % 2 ? 0.52 : -0.52)); return (dist) => D.forEach((d, i) => { d.position.x = ((((i * 0.36 - dist) % 2.1) + 2.1) % 2.1) - 1.05; }); }
function dome(p, c1, c2, r = 0.55) { const s = grp(p); add(s, new THREE.SphereGeometry(r, 18, 10, 0, TAU, 0, PI / 2), c1).scale.set(1.15, 0.95, 0.9); const rim = add(s, new THREE.TorusGeometry(r, 0.06, 6, 24), c2); rim.rotation.x = PI / 2; rim.scale.set(1.15, 0.9, 1);
  for (const [a, b] of [[0, 0], [0.85, 0.3], [-0.85, 0.3], [0, 0.82], [0, -0.82], [1.9, 0.7], [-1.9, 0.7]]) { const x = r * 1.15 * sin(a) * cos(b ? 0.5 : 0) * (b ? 0.8 : 0), z = r * 0.9 * cos(a) * (b ? 0.78 : 0), y = r * 0.95 * Math.sqrt(max(0, 1 - (x / (r * 1.15)) ** 2 - (z / (r * 0.9)) ** 2)); ball(s, c2, 0.13, x, y, z, 1.1, 0.45, 1.1); }
  return s; }
// 1. kernel-sched: the priority-inheritance tortoise
function tSched() {
  const G = new THREE.Group(), floorRun = dashes(G), B = grp(G), L = legs(B); const sh = dome(B, '#8a5a34', '#c9914e'); sh.position.y = 0.3;
  const H = face(B); const tail = ball(B, SKIN, 0.08, -0.68, 0.3, 0, 1.6, 0.8, 0.8);
  const key = grp(G); add(key, new THREE.TorusGeometry(0.11, 0.035, 6, 14), GOLD, 0, 0, 0); rod(key, GOLD, [0.1, 0, 0], [0.42, 0, 0], 0.035); bx(key, GOLD, 0.05, 0.13, 0.06, 0.4, -0.07, 0); bx(key, GOLD, 0.05, 0.09, 0.06, 0.3, -0.05, 0);
  const crown = grp(G); const band = add(crown, new THREE.CylinderGeometry(0.25, 0.22, 0.14, 12, 1, true), GOLD); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(crown, GOLD, [0.24 * cos(a), 0.05, 0.24 * sin(a)], [0.27 * cos(a), 0.3, 0.27 * sin(a)], 0.06, 0.005); } ball(crown, '#e0455f', 0.05, 0.16, 0, 0.19);
  const streak = grp(G); for (const [y, z] of [[0.3, 0.4], [0.55, 0.2], [0.78, 0.35]]) bx(streak, PALE, 0.34, 0.028, 0.02, -0.92, y, z);
  return { G, tick(u) {
    const fast = S(0.36, 0.42, u) * (1 - S(0.72, 0.78, u)), on = S(0.24, 0.36, u), off = S(0.8, 0.96, u);
    const dist = 0.72 * u + 4.32 * max(0, min(u, 0.76) - 0.38) / 0.38 * 1; floorRun(dist * (4.2 / (0.72 + 4.32)));
    step(L, fast > 0.5 ? u * TAU * 24 : u * TAU * 4, fast > 0.5 ? 0.75 : 0.3);
    B.rotation.z = -0.09 * fast; B.position.y = 0.05 * fast * Math.abs(sin(u * TAU * 24)); H.position.set(0.8 + 0.1 * fast, 0.48, 0);
    crown.position.set(-0.04, 1.75 - 0.92 * on * on + 0.8 * off, 0); crown.visible = u > 0.2 && u < 0.97; crown.rotation.y = off * 3;
    const drop = S(0.72, 0.8, u), back = S(0.92, 1, u); key.position.set(0.92 + 0.08 * fast - 0.25 * drop * (1 - back), 0.36 - 0.29 * drop * (1 - back), 0.14 + 0.36 * drop * (1 - back)); key.visible = true;
    streak.visible = fast > 0.5; streak.position.x = 0.1 * sin(u * TAU * 30);
  } };
}
// 2. firmware: the brick tortoise
function tBrick() {
  const G = new THREE.Group(), floorRun = dashes(G), B = grp(G), L = legs(B, 0.38, 0.24);
  const sh = grp(B, 0, 0.52, 0); bx(sh, '#b4523c', 1.15, 0.52, 0.66, 0, 0, 0); for (const x of [-0.32, 0.06, 0.4]) bx(sh, '#7c3226', 0.2, 0.02, 0.38, x - 0.04, 0.265, 0);
  bx(sh, INK, 0.82, 0.17, 0.02, 0, 0.02, 0.34); const cells = [...Array(8)].map((_, i) => bx(sh, '#5be08a', 0.075, 0.1, 0.02, -0.34 + i * 0.097, 0.02, 0.355));
  const H = face(B);
  bx(G, '#3a4166', 2.3, 0.04, 1.3, 0, -0.02, 0);
  cells.forEach((c) => { c.material = c.material.clone(); });
  return { G, B, tick(u) {
    const walk = 1 - S(0.34, 0.38, u) + S(0.9, 0.93, u), tuck = S(0.56, 0.66, u) * (1 - S(0.885, 0.89, u));
    cells.forEach((c) => c.material.color.set(u > 0.52 && u < 0.89 ? '#ff3b30' : '#5be08a'));
    floorRun(2.1 * (min(u, 0.36) + max(0, u - 0.92)) / 0.44); step(L, u * TAU * 7, 0.35 * min(1, walk));
    H.position.set(0.76 - 0.55 * tuck, 0.52, 0); H.visible = tuck < 0.85; L.forEach((g) => { g.visible = tuck < 0.9; g.position.y = 0.3 + 0.22 * tuck; });
    B.position.y = -0.24 * S(0.56, 0.66, u) * (1 - S(0.885, 0.89, u));
    // the dead brick goes away in a puff, and another tortoise walks in
    const gone = u > 0.84 && u < 0.89 ? 1 - S(0.84, 0.89, u) : u >= 0.89 ? 0.35 + 0.65 * S(0.89, 0.97, u) : 1;
    B.scale.setScalar(max(0.001, gone)); B.visible = gone > 0.03; B.position.x = u >= 0.89 ? -0.3 * (1 - S(0.89, 0.98, u)) : 0;
    const n = u < 0.56 ? min(4, floor(S(0.1, 0.5, u) * 4.99)) : u < 0.89 ? 4 : 0; cells.forEach((c, i) => { c.visible = i < n && !(i === 3 && u > 0.5 && u < 0.84 && floor(u * 24) % 2); });
  } };
}
// 3. smram: the callout turtle
function tSmram() {
  const G = new THREE.Group(); bx(G, '#8e2f45', 1.7, 0.04, 1.1, -0.5, 0.02, 0); bx(G, '#d9a441', 0.07, 0.05, 1.1, 0.34, 0.022, 0); for (let i = 0; i < 9; i++) bx(G, PALE, 0.12, 0.02, 0.03, 0.43, 0.03, -0.48 + i * 0.12);
  const bait = grp(G, 1.42, 0, 0); bait.scale.setScalar(1.35); for (const [x, y, z, r] of [[0, 0.14, 0, 0.14], [0.08, 0.26, 0.06, 0.1], [-0.07, 0.24, -0.08, 0.1]]) ball(bait, '#ff6fb0', r, x, y, z);
  const B = grp(G, -0.55, 0, 0), L = legs(B, 0.32, 0.28); const sh = dome(B, '#3d5a80', '#98c1d9', 0.5); sh.position.y = 0.3;
  const neck = rod(B, SKIN, [0, 0, 0], [0, 1, 0], 0.11), H = face(B), bang = grp(G, 0.2, 1.3, 0); bx(bang, GOLD, 0.1, 0.3, 0.08, 0, 0.1, 0); bx(bang, GOLD, 0.1, 0.1, 0.08, 0, -0.18, 0);
  return { G, tick(u) {
    const creep = S(0.04, 0.3, u) * (1 - S(0.82, 1, u)), out = S(0.3, 0.62, u), snap = S(0.7, 0.74, u), tuck = snap * (1 - S(0.86, 0.96, u));
    B.position.x = -0.85 + 0.35 * creep; step(L, u * TAU * 6, (u < 0.3 || u > 0.86) ? 0.35 : 0);
    const len = 0.68 + 0.97 * out * (1 - snap) - 0.55 * tuck, y = 0.5 + 0.12 * sin(PI * out) * (1 - snap);
    H.position.set(len, y - 0.12 * out * (1 - snap), 0); H.visible = tuck < 0.95;
    const a = new THREE.Vector3(0.3, 0.42, 0), b = H.position.clone(), d = b.clone().sub(a); neck.position.copy(a).addScaledVector(d, 0.5); neck.scale.set(1, max(0.01, d.length()), 1); neck.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); neck.visible = len > 0.5;
    bang.visible = u > 0.62 && u < 0.84; bang.position.x = 0.3;
  } };
}
// 4. uarch: the two-headed sea turtle
function tUarch() {
  const G = new THREE.Group(), B = grp(G); const sh = dome(B, '#2f8f83', '#8fe0c8', 0.48); sh.scale.set(1, 0.8, 1.05); ball(B, '#e8d99a', 0.44, 0, 0, 0, 1.15, 0.22, 0.9);
  const heads = [-1, 1].map((s) => { const n = grp(B, 0.38, 0.06, s * 0.2); rod(n, SKIN, [0, 0, 0], [0.28, 0.06, s * 0.1], 0.1); const h = face(n, 0.9); h.position.set(0.4, 0.1, s * 0.14); return { n, h, s }; });
  const fl = [[0.24, -1], [0.24, 1], [-0.34, -1], [-0.34, 1]].map(([x, s]) => { const g = grp(B, x, 0, s * 0.38); ball(g, SKIN, x > 0 ? 0.3 : 0.19, x > 0 ? -0.06 : -0.1, 0, s * (x > 0 ? 0.3 : 0.18), 0.55, 0.18, 1.25).rotation.y = -s * 0.5; return { g, s, x }; });
  const food = [-1, 1].map((s) => { const f = grp(G); ball(f, '#ff8f5e', 0.11, 0, 0, 0); ball(f, '#ffd1a8', 0.05, 0.05, 0.06, 0.05); return f; });
  return { G, tick(u) {
    const see = S(0.12, 0.26, u) * (1 - S(0.86, 0.96, u)), one = S(0.34, 0.44, u) * (1 - S(0.56, 0.64, u)), two = S(0.62, 0.72, u) * (1 - S(0.84, 0.94, u)), turn = one - two;
    B.position.set(-0.2 + 0.12 * one + 0.12 * two, 0.62 + 0.07 * sin(u * TAU * 3), 0.16 * turn); B.rotation.y = -0.5 * turn; B.rotation.x = 0.1 * sin(u * TAU * 2);
    heads.forEach((h) => { h.n.rotation.y = -h.s * (0.55 * see + 0.08 * sin(u * TAU * 2 + h.s)); h.n.rotation.z = 0.12 * sin(u * TAU * 3 + h.s * 2); });
    fl.forEach((f) => { const work = turn === 0 ? 1 : f.s === (turn > 0 ? -1 : 1) ? 1.6 : 0.05; f.g.rotation.x = f.s * 0.55 * work * sin(u * TAU * 6 + (f.x > 0 ? 0 : 1.5)); });
    food.forEach((f, i) => { const s = i ? 1 : -1, eaten = i ? u > 0.5 && u < 0.97 : u > 0.78 && u < 0.97; f.visible = see > 0.05 && !eaten; f.position.set(0.7, 0.65 + 0.06 * sin(u * TAU * 4 + i), s * 0.85); });
  } };
}
// 5. cmos: the latch-up snapper
function tSnap() {
  const G = new THREE.Group(), floorRun = dashes(G);
  const bar = grp(G, 1.04, 0, 0); const hot = ['#9aa3b5', '#e0913f', '#ff5a36', '#ffe08a'].map((c) => { const g = grp(bar); rod(g, c, [0, 0.4, -0.9], [0, 0.4, 0.9], 0.07); return g; }); for (const z of [-0.9, 0.9]) rod(bar, '#566079', [0, 0, z], [0, 0.46, z], 0.08);
  const lamp = grp(G, 0.2, 1.42, -0.5); const lit = ball(lamp, '#fff1a0', 0.15, 0, 0, 0), dark = ball(lamp, '#30354a', 0.15, 0, 0, 0); bx(lamp, '#566079', 0.2, 0.1, 0.2, 0, 0.17, 0);
  const B = grp(G), L = legs(B, 0.36, 0.34, 0.28); const sh = dome(B, '#4d5a32', '#7d8a4a', 0.52); sh.position.y = 0.27; for (const [x, y] of [[0.3, 0.68], [0, 0.76], [-0.3, 0.69]]) for (const z of [-0.2, 0.2]) rod(B, '#b9b37a', [x, y, z], [x - 0.08, y + 0.2, z * 1.2], 0.09, 0.005);
  for (let i = 0; i < 5; i++) { ball(B, SKIN2, 0.11 - i * 0.016, -0.66 - i * 0.13, 0.32 - i * 0.045, 0); rod(B, '#b9b37a', [-0.66 - i * 0.13, 0.38 - i * 0.05, 0], [-0.7 - i * 0.13, 0.52 - i * 0.07, 0], 0.035, 0.003); }
  const H = face(B, 1.15); rod(H, '#d9c46a', [0.2, 0.02, 0], [0.34, -0.13, 0], 0.07, 0.005);
  const jaw = grp(H, 0.0, -0.11, 0); ball(jaw, SKIN2, 0.13, 0.13, -0.04, 0, 1.5, 0.5, 1.1);
  return { G, tick(u) {
    const away = S(0.64, 0.78, u) * (1 - S(0.84, 0.98, u)), blink = u > 0.52 && u < 0.64 && floor((u - 0.52) * 33) % 2 === 0, grip = u < 0.6 || u > 0.97;
    const shake = grip ? 0.035 * sin(u * TAU * 14) : 0; B.position.x = -0.75 * away + shake; B.rotation.x = shake;
    H.position.set(0.8, 0.52 + 0.03 * sin(u * TAU * 2), 0); jaw.rotation.z = grip ? 0.0 : -0.55 * (1 - away * 0.5);
    step(L, u * TAU * 10, away > 0.02 && away < 0.98 ? 0.35 : 0); floorRun(-2.1 * away);
    const heat = u < 0.6 ? min(3, floor(u / 0.15)) : 0; hot.forEach((h, i) => { h.visible = i === heat; h.scale.x = 1; }); lit.visible = !blink; dark.visible = blink;
  } };
}
// ---- salamander on the lattice
function salamander() {
  const G = new THREE.Group(), blocks = [...Array(10)].map(() => [-1, 1].map((s) => { const g = grp(G); bx(g, '#7b63c9', 0.26, 0.26, 0.34, 0, 0, 0); bx(g, '#b9a4f0', 0.2, 0.03, 0.28, 0, 0.14, 0); return { g, s }; }));
  const K = '#17151f', Y = '#ffcf24', B = grp(G), seg = [...Array(13)].map((_, i) => { const g = grp(B), r = i < 6 ? 0.19 - Math.abs(i - 2) * 0.008 : 0.17 - (i - 5) * 0.018; ball(g, K, r, 0, 0, 0, 1.1, 0.85, 1); if (i % 3 !== 2) ball(g, Y, r * 0.6, 0, r * 0.55, (i % 2 ? 1 : -1) * r * 0.45, 1.3, 0.55, 1); return g; });
  const H = grp(B); ball(H, K, 0.21, 0, 0, 0, 1.25, 0.8, 1.05); for (const s of [-1, 1]) { ball(H, Y, 0.09, -0.08, 0.1, s * 0.13, 1.4, 0.6, 0.8); ball(H, PALE, 0.085, 0.09, 0.13, s * 0.13); ball(H, INK, 0.052, 0.14, 0.15, s * 0.16); }
  const legs = [[2, 1], [2, -1], [7, 1], [7, -1]].map(([i, s]) => { const g = grp(seg[i], 0, -0.02, s * 0.1); rod(g, K, [0, 0, 0], [0.04, 0.02, s * 0.24], 0.07); rod(g, K, [0.04, 0.02, s * 0.24], [0.1, -0.16, s * 0.34], 0.06, 0.04); ball(g, Y, 0.065, 0.13, -0.17, s * 0.35, 1.4, 0.6, 1); return { g, s, ph: (i === 2) === (s > 0) ? 0 : PI }; });
  return { G, tick(u) {
    blocks.forEach((pair, i) => { const x = ((((i * 0.32 - u * 1.28) % 3.2) + 3.2) % 3.2) - 1.6, fix = 1 - S(-0.15, 0.3, x); pair.forEach(({ g, s }) => { const j = (i % 4) * 1.7 + s; g.position.set(x + (1 - fix) * 0.07 * sin(j), 0.13 + (1 - fix) * 0.17 * sin(j * 2.3), s * 0.21); g.rotation.set((1 - fix) * 0.5 * sin(j * 3), (1 - fix) * 0.6 * cos(j), (1 - fix) * 0.55 * sin(j * 1.3)); g.visible = Math.abs(x) < 1.3; }); });
    seg.forEach((g, i) => { const x = 0.5 - i * 0.14; g.position.set(x, 0.55 - max(0, i - 8) * 0.025, 0.27 * sin(u * TAU * 3 + i * 0.6) * (i < 3 ? 0.55 : 1)); });
    H.position.set(0.74, 0.6, 0.2 * sin(u * TAU * 3 - 0.6)); H.rotation.y = 0.35 * cos(u * TAU * 3);
    legs.forEach((l) => { l.g.rotation.y = 0.7 * sin(u * TAU * 3 + l.ph); l.g.rotation.x = -l.s * 0.35 * max(0, cos(u * TAU * 3 + l.ph)); });
  } };
}
// ---- the safelight firefly
function firefly() {
  const G = new THREE.Group(); for (const [x, c] of [[-0.75, '#5a4a9a'], [0.05, '#4a5fa8'], [0.85, '#5a4a9a']]) { bx(G, c, 0.66, 0.1, 0.8, x, 0.05, 0); for (const z of [-0.18, 0.08]) bx(G, '#a9a0e0', 0.44, 0.02, 0.07, x, 0.11, z); }
  const F = grp(G), D = '#3a2b38'; ball(F, D, 0.24, 0, 0, 0, 1.15, 1, 1); ball(F, '#d95640', 0.17, 0.18, 0.08, 0); const H = grp(F, 0.36, 0.1, 0); ball(H, D, 0.16, 0, 0, 0); for (const s of [-1, 1]) { ball(H, PALE, 0.11, 0.07, 0.05, s * 0.12); ball(H, INK, 0.065, 0.15, 0.05, s * 0.15); tube(H, D, [[0, 0.1, s * 0.05], [0.1, 0.34, s * 0.1], [0.26, 0.4, s * 0.16]], 0.022); }
  const tail = grp(F, -0.34, -0.06, 0); ball(tail, '#ffd21f', 0.27, 0, 0, 0, 1.15, 1, 1); ball(tail, '#fff6a8', 0.17, -0.1, -0.04, 0.12); const rays = grp(tail); for (const a of [2.0, 2.7, 3.4, 4.1, 4.8]) rod(rays, '#ffe45a', [0.38 * cos(a), 0.38 * sin(a), 0], [0.56 * cos(a), 0.56 * sin(a), 0], 0.025);
  const wings = [-1, 1].map((s) => { const w = grp(F, -0.02, 0.2, s * 0.08); ball(w, '#cfe6ff', 0.3, -0.16, 0.04, s * 0.22, 1.25, 0.1, 0.65).rotation.y = s * 0.6; return { w, s }; });
  for (const s of [-1, 1]) for (const x of [-0.08, 0.14]) rod(F, D, [x, -0.14, s * 0.12], [x + 0.06, -0.34, s * 0.2], 0.028);
  return { G, tick(u) {
    const sit = S(0.6, 0.72, u) * (1 - S(0.86, 0.96, u)), a = u * TAU * 2;
    const x = 0.45 * sin(u * TAU) * (1 - sit) + 0.1 * sit, y = (1 - sit) * (0.95 + 0.25 * sin(a)) + sit * 0.45;
    F.position.set(x, y, 0.1 * cos(u * TAU) * (1 - sit)); F.rotation.z = 0.18 * cos(a) * (1 - sit);
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (sit > 0.9 ? -0.1 : 0.55 + 0.6 * sin(u * TAU * 8)); w.rotation.y = -s * 0.5 * sit; });
    rays.visible = floor(u * 8) % 2 === 0 || sit > 0.9; tail.scale.setScalar(1 + 0.1 * sin(u * TAU * 4));
  } };
}
// ---- the phonon spring: walks end over end; eyes ride whatever coil is on top
function coil() {
  const G = new THREE.Group(), floorRun = dashes(G), N = 17, C = ['#ff6b8b', '#ffb14a', '#ffe45a', '#66dd88', '#5ab8ff', '#b98cff'];
  const rings = [...Array(N)].map((_, i) => add(G, new THREE.TorusGeometry(0.3, 0.038, 6, 20), C[i % C.length]));
  const E = grp(G); const eyes = [-1, 1].map((s) => { rod(E, '#ff6b8b', [0, -0.1, s * 0.13], [0.04, 0.12, s * 0.15], 0.035); const e = ball(E, PALE, 0.13, 0.05, 0.19, s * 0.15); ball(E, INK, 0.075, 0.14, 0.19, s * 0.18); return e; });
  const D = 0.9, up = new THREE.Vector3(0, 1, 0), z = new THREE.Vector3(0, 0, 1);
  return { G, tick(u) {
    const k = floor(u * 2), p = (u * 2) % 1, lead = S(0.04, 0.7, p), tail = S(0.34, 0.98, p), went = D * (k + S(0, 1, p));
    floorRun(went * (2.1 / (2 * D)));
    let top = null;
    rings.forEach((r, i) => { const f = i / (N - 1); // ring 0 goes first
      const s = S(0, 1, (p - 0.04 - 0.5 * f) / 0.42), h0 = 0.06 + (N - 1 - i) * 0.042, h1 = 0.06 + i * 0.042;
      const x = D * s - S(0, 1, p) * D + D / 2 - D / 2 * 0, arc = sin(PI * s), y = h0 + (h1 - h0) * s + 0.95 * arc;
      const X = x - 0.02; r.position.set(X, y, 0);
      const n = new THREE.Vector3(sin(PI * s), cos(PI * s) * (s < 0.5 ? 1 : -1), 0).normalize(); r.quaternion.setFromUnitVectors(z, n); if (!top || y > top.y) top = r.position.clone(); });
    E.position.set(top.x + 0.12, top.y + 0.13, 0); const blink = (u > 0.46 && u < 0.5) ? 0.15 : 1; eyes.forEach((e) => { e.scale.y = blink; });
  } };
}
// ---- the noise jelly
function jelly() {
  const G = new THREE.Group(); const hot = grp(G, -1.4, 0, -0.2); ball(hot, '#ff7a2f', 0.55, 0, 0.75, 0, 0.45, 1.7, 1); ball(hot, '#ffc45a', 0.35, 0.12, 0.75, 0.1, 0.4, 1.8, 1);
  const J = grp(G), c = '#8fd8ff', c2 = '#c7a6ff';
  const bell = grp(J); add(bell, new THREE.SphereGeometry(0.42, 18, 10, 0, TAU, 0, PI * 0.55), c); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ball(bell, c2, 0.085, 0.41 * cos(a), -0.07, 0.41 * sin(a)); }
  for (const s of [-1, 1]) { ball(bell, PALE, 0.11, 0.34, 0.11, s * 0.16 + 0.1); ball(bell, INK, 0.066, 0.43, 0.11, s * 0.17 + 0.13); }
  const ten = [...Array(6)].map((_, i) => { const a = i / 6 * TAU + 0.4; return { a, b: [...Array(7)].map((_, j) => ball(J, i % 2 ? c2 : c, 0.062 - j * 0.005, 0, 0, 0, 1, 1.5, 1)) }; });
  return { G, tick(u) {
    const x = 0.1 - 0.55 * cos(u * TAU), near = 1 - S(-0.45, 0.55, x), pulse = sin(u * TAU * 4), jit = 0.015 + 0.11 * near;
    const jx = jit * sin(u * TAU * 11), jy = jit * sin(u * TAU * 9 + 1);
    J.position.set(x + jx, 0.95 + 0.17 * pulse * (0.3 + 0.7 * near) + jy, 0); J.rotation.z = 0.25 * near * sin(u * TAU * 7);
    bell.scale.set(1 - 0.16 * pulse, 1 + 0.22 * pulse, 1 - 0.16 * pulse);
    ten.forEach((t, i) => t.b.forEach((b, j) => { const r = 0.27 * (1 - 0.16 * pulse) + 0.015 * j, w = 0.03 * j * (sin(u * TAU * 4 - j * 0.9 + i) + near * 1.6 * sin(u * TAU * 10 + j * 2 + i)); b.position.set(r * cos(t.a) + w, -0.12 - j * 0.105, r * sin(t.a) + w * 0.6); }));
  } };
}
// ---- the fan-out peacock: the more it has to drive, the slower it goes
function peacock() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = -0.6;
  const blue = '#2f6fe0', teal = '#24b89a'; ball(R, blue, 0.27, 0, 0.52, 0, 1.3, 1, 0.9); ball(R, teal, 0.19, -0.14, 0.58, 0.14, 1.4, 0.75, 0.7);
  for (const s of [-1, 1]) { rod(R, '#d9a441', [0.02, 0.35, s * 0.12], [0.04, 0.03, s * 0.13], 0.035); bx(R, '#d9a441', 0.18, 0.04, 0.09, 0.09, 0.02, s * 0.13); }
  const N = grp(R, 0.24, 0.6, 0); rod(N, blue, [0, 0, 0], [0.14, 0.34, 0], 0.11, 0.075); const H = grp(N, 0.17, 0.42, 0); ball(H, blue, 0.14, 0, 0, 0); for (const s of [-1, 1]) { ball(H, PALE, 0.075, 0.07, 0.035, s * 0.1); ball(H, INK, 0.047, 0.12, 0.035, s * 0.125); } rod(H, '#f4c542', [0.1, -0.03, 0], [0.27, -0.08, 0], 0.05, 0.005);
  for (const a of [-0.3, 0.15, 0.6]) { const e = [-0.2 * sin(a), 0.1 + 0.17 * cos(a), 0]; rod(H, teal, [0, 0.1, 0], e, 0.015); ball(H, '#f4c542', 0.04, ...e); }
  const order = [0, -1, 1, -2, 2, -3, 3, -4, 4], F = order.map((k) => { const g = grp(R, -0.28 - Math.abs(k) * 0.006, 0.58, 0); rod(g, teal, [0, 0, 0], [0, 0.8, 0], 0.025); ball(g, '#1e9c6a', 0.14, 0, 0.82, 0, 0.45, 1.5, 1); ball(g, '#f4c542', 0.085, 0.07, 0.86, 0, 0.45, 1.2, 1); const eye = ball(g, '#2a3fb0', 0.05, 0.11, 0.86, 0); const glow = ball(g, '#ffffff', 0.068, 0.12, 0.86, 0); return { g, k, glow, eye }; });
  return { G, tick(u) { // three tries: one feather (quick), three (slower), nine (very slow)
    const tries = [[0, 0.2, 1, 0.03], [0.22, 0.48, 3, 0.09], [0.5, 0.98, 9, 0.28]];
    let lift = 0, n = 1, shine = false, strain = 0;
    for (const [a, b, c, rise] of tries) if (u >= a && u < b) { n = c; lift = S(a, a + rise, u) * (1 - S(b - 0.04, b, u)); shine = u > a + rise && u < b - 0.05; strain = c === 9 ? sin(PI * S(a, a + rise, u)) : 0; }
    F.forEach((f, i) => { const on = i < n; const spread = on ? f.k * 0.34 * lift : f.k * 0.04; f.g.rotation.x = spread + 0.0; f.g.rotation.z = on ? 1.75 - 1.6 * lift : 1.75; f.g.visible = true; f.g.scale.setScalar(on ? 1 : 0.8); f.glow.visible = on && shine; });
    N.rotation.z = -0.35 * strain + 0.05 * sin(u * TAU * 6); R.position.x = 0.12 + 0.02 * sin(u * TAU * 24) * strain;
  } };
}
sketch('tortoise-kernel-sched', tSched, 1.4, 0.95);
sketch('tortoise-firmware', tBrick, 1.12, 0.5);
sketch('tortoise-smram', tSmram, 1.3, 0.55);
sketch('tortoise-uarch', tUarch, 1.15, 0.55);
sketch('tortoise-cmos', tSnap, 1.42, 0.65);
sketch('salamander-litho', salamander, 1.24, 0.42);
sketch('firefly-litho', firefly, 1.15, 0.75);
sketch('coil-bandgap', coil, 1.2, 0.7);
sketch('jellyfish-landauer', jelly, 1.35, 0.7);
sketch('peacock-rtl', peacock, 1.1, 0.8);

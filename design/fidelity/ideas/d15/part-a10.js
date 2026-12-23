// Copied from the critter's own code (see list.json); decorated in sketches.js.
// Agent 10's sketches. Constant across the tortoises: the green skin, the yellow cheek patch and the big half-lidded eyes.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, tick as tickSign, star, show, pop } from '../lib/signs.js';
const SKIN = '#8cc25a', SKIN2 = '#5f9143', CHEEK = '#f2c83a', GOLD = '#f4c542';
const PI = Math.PI;
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
// walks a row of crooked blocks and leaves it flat and glowing; the blocks jolt crooked ahead of it, and it irons its way back
function salamander() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const N = 10, SP = 0.29, K = '#17151f', Y = '#ffcf24', hot = new THREE.Color('#ff8a2a'), PI2 = Math.PI;
  const blocks = [...Array(N)].map((_, i) => { const g = grp(R); g.userData.detached = true; // a row of separate blocks, not parts of the creature
    const mats = [bx(g, '#7b63c9', 0.265, 0.2, 0.62, 0, 0, 0), bx(g, '#b9a4f0', 0.21, 0.03, 0.54, 0, 0.11, 0)].map((o) => { o.material = o.material.clone(); return { m: o.material, c: o.material.color.clone() }; });
    return { g, x: (i - (N - 1) / 2) * SP, j: i * 2.4 + 0.7, mats }; });
  const B = grp(R);
  const SEG = [[0.3, 0.215], [0.13, 0.225], [-0.04, 0.22], [-0.21, 0.195], [-0.36, 0.155], [-0.49, 0.125], [-0.61, 0.1], [-0.72, 0.078]];
  const seg = SEG.map(([x, r], i) => { const g = grp(B, x, 0, 0); ball(g, K, r, 0, 0, 0, 1.1, 0.9, 1); if (i < 7 && i % 2 === 0) for (const k of [-1, 1]) ball(g, Y, r * 0.42, 0, r * 0.62, k * r * 0.52, 1.35, 0.7, 1); else if (i < 6) ball(g, Y, r * 0.3, 0, r * 0.8, 0, 1.2, 0.5, 1); return g; });
  const H = grp(B, 0.55, 0, 0); ball(H, K, 0.24, 0, 0, 0, 1.2, 0.85, 1.05); for (const s of [-1, 1]) { ball(H, Y, 0.09, -0.1, 0.15, s * 0.14, 1.4, 0.6, 0.8); ball(H, PALE, 0.11, 0.1, 0.13, s * 0.15); ball(H, INK, 0.065, 0.18, 0.15, s * 0.18); }
  const legs = [[0.22, 1], [0.22, -1], [-0.25, 1], [-0.25, -1]].map(([x, s], i) => { const g = grp(B, x, -0.02, s * 0.14); rod(g, K, [0, 0, 0], [0.03, 0, s * 0.24], 0.085); rod(g, K, [0.03, 0, s * 0.24], [0.09, -0.29, s * 0.31], 0.07, 0.055); ball(g, Y, 0.085, 0.13, -0.31, s * 0.32, 1.45, 0.6, 1.05); return { g, s, ph: i === 0 || i === 3 ? 0 : PI2 }; });
  const heat = grp(R); heat.userData.detached = true;
  const waves = [-0.34, 0.04, 0.42].map((x, i) => { const g = grp(heat, x, 0, 0); tube(g, i === 1 ? '#ffc23e' : '#ff8a2a', [[0, 0, 0], [0.11, 0.11, 0], [-0.09, 0.25, 0], [0.05, 0.38, 0]], 0.042); return { g, i }; });
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half, dir = half ? -1 : 1;
    const walk = S(0.14, 0.8, h), x = dir * (-0.75 + 1.5 * walk), going = S(0.12, 0.18, h) * (1 - S(0.76, 0.82, h)), turn = S(0.82, 0.98, h);
    B.position.set(x, 0.66 + 0.015 * sin(u * TAU * 24) * going, 0); B.rotation.y = PI2 * (half + turn);
    seg.forEach((g, i) => { g.position.z = 0.035 * i * sin(u * TAU * 8 - i * 0.7) * (i > 2 ? 0.5 : 0) * (0.4 + going); });
    legs.forEach((l) => { l.g.rotation.z = 0.45 * sin(u * TAU * 16 + l.ph) * going; l.g.position.y = -0.02 + 0.05 * max(0, cos(u * TAU * 16 + l.ph)) * going; });
    const jolt = S(0.02, 0.11, h), front = dir * x + 0.64;
    blocks.forEach((b) => {
      const past = front - dir * b.x, fixed = S(-0.12, 0.08, past), k = (1 - fixed) * jolt;
      b.g.position.set(b.x, 0.1 + k * (0.11 + 0.05 * sin(b.j * 1.7)) + 0.12 * bump(h, 0.02, 0.12) * (1 - fixed), k * 0.07 * sin(b.j));
      b.g.rotation.set(k * 0.22 * sin(b.j * 3), k * 0.4 * cos(b.j), k * 0.42 * (b.j % 2 < 1 ? 1 : -1));
      const glow = S(-0.05, 0.12, past) * (1 - S(0.35, 1.25, past)) * S(0.14, 0.24, h) * (1 - S(0.8, 0.96, h));
      b.mats.forEach((q) => q.m.color.copy(q.c).lerp(hot, 0.9 * glow));
    });
    heat.position.x = x;
    waves.forEach((w) => { const k = (u * 9 + w.i * 0.37) % 1, s = sin(PI2 * k); w.g.position.y = 1.03 + 0.35 * k; w.g.visible = s > 0.08; w.g.scale.set(max(0.001, s), max(0.001, s), 1); });
  } };
}
function firefly() {
  const G = new THREE.Group(); for (const [x, c] of [[-0.75, '#5a4a9a'], [0.05, '#4a5fa8'], [0.85, '#5a4a9a']]) { bx(G, c, 0.66, 0.1, 0.8, x, 0.05, 0); for (const z of [-0.18, 0.08]) bx(G, '#a9a0e0', 0.44, 0.02, 0.07, x, 0.11, z); }
  const F = grp(G), D = '#3a2b38'; ball(F, D, 0.24, 0, 0, 0, 1.15, 1, 1); ball(F, '#d95640', 0.17, 0.18, 0.08, 0); const H = grp(F, 0.36, 0.1, 0); ball(H, D, 0.16, 0, 0, 0); for (const s of [-1, 1]) { ball(H, PALE, 0.11, 0.07, 0.05, s * 0.12); ball(H, INK, 0.065, 0.15, 0.05, s * 0.15); tube(H, D, [[0, 0.1, s * 0.05], [0.1, 0.34, s * 0.1], [0.26, 0.4, s * 0.16]], 0.022); }
  const tail = grp(F, -0.34, -0.06, 0); ball(tail, '#ffd21f', 0.27, 0, 0, 0, 1.15, 1, 1); ball(tail, '#fff6a8', 0.17, -0.1, -0.04, 0.12); const rays = grp(tail); for (const a of [2.0, 2.7, 3.4, 4.1, 4.8]) rod(rays, '#ffe45a', [0.38 * cos(a), 0.38 * sin(a), 0], [0.56 * cos(a), 0.56 * sin(a), 0], 0.025);
  const wings = [-1, 1].map((s) => { const w = grp(F, -0.02, 0.2, s * 0.08); ball(w, '#cfe6ff', 0.3, -0.16, 0.04, s * 0.22, 1.25, 0.1, 0.65).rotation.y = s * 0.6; return { w, s }; });
  for (const s of [-1, 1]) for (const x of [-0.08, 0.14]) rod(F, D, [x, -0.14, s * 0.12], [x + 0.06, -0.34, s * 0.2], 0.028);
  const pool = grp(G, 0, 0.14, 0); pool.userData.detached = true;
  const rings = [0].map(() => { const t = add(pool, new THREE.TorusGeometry(0.34, 0.035, 8, 28), '#ffb21f'); t.rotation.x = Math.PI / 2; return t; });
  const motes = [...Array(5)].map(() => { const o = ball(G, '#ffc93e', 0.045, 0, 0, 0); o.userData.detached = true; return o; });
  const okay = tickSign(face(G, 0.1, 1.22, 0.2), '#6fdc6a', 0.62);
  return { G, tick(u) {
    const sit = S(0.6, 0.72, u) * (1 - S(0.86, 0.96, u)), a = u * TAU * 2;
    const x = 0.45 * sin(u * TAU) * (1 - sit) + 0.1 * sit, y = (1 - sit) * (0.95 + 0.25 * sin(a)) + sit * 0.45;
    F.position.set(x, y, 0.1 * cos(u * TAU) * (1 - sit)); F.rotation.z = 0.18 * cos(a) * (1 - sit);
    pool.position.set(x - 0.3, 0.14, 0.1 * cos(u * TAU) * (1 - sit));
    rings.forEach((r, i) => { const k = (u * 8) % 1, s = 0.5 + 0.8 * k; r.scale.set(s, s, max(0.001, sin(PI * k))); r.visible = sin(PI * k) > 0.1; });
    motes.forEach((o, i) => { const k = (u * 10 + i / 5) % 1; o.position.set(x - 0.34 + (i - 2) * 0.09 * (0.5 + k), y - 0.25 - (y - 0.38) * k, 0.3); o.visible = y > 0.6 && sin(PI * k) > 0.1; o.scale.setScalar(max(0.001, sin(PI * k))); });
    show(okay, pop(0.72, 0.88, u, 0.04)); okay.parent.position.x = x;
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (sit > 0.9 ? -0.1 : 0.55 + 0.6 * sin(u * TAU * 8)); w.rotation.y = -s * 0.5 * sit; });
    rays.visible = floor(u * 8) % 2 === 0 || sit > 0.9; rays.children.forEach((r, i) => { r.visible = i < 3 || sit < 0.3; }); tail.scale.setScalar(1 + 0.1 * sin(u * TAU * 4));
  } };
}
export { salamander, firefly };

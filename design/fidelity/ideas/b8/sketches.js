// Set b8: abstract critters for microcode, microarchitecture and logic gates.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, m, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
/** smooth keyframes: [[u, value], ...], eased between each pair */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const wrap = (x, a, b) => a + ((((x - a) % (b - a)) + (b - a)) % (b - a));
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
const own = (g) => { g.userData.detached = true; return g; };
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; }; // local +x runs across the picture, +z faces the eye
const size = (o, k) => o.scale.setScalar(max(0.001, k));
/** a glowing colour of its own, to blend every picture */
const own_m = (o) => { o.material = o.material.clone(); return o.material.color; };
const C = (h) => new THREE.Color(h);
const DIG = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111'];
const digit = (p, n, x, y, z, c, s) => { const g = grp(p, x, y, z); const d = DIG[n]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(g, c, s, s, 0.03, (i % 3 - 1) * s, (2 - floor(i / 3)) * s, 0); return g; };

// ---- fine-work cabinet: a crate that unfolds into a jeweller's stand for one tiny speck
function cabinet() {
  const { G, R } = stage(), WOOD = '#8a5230', WOOD2 = '#c07a3c', BRASS = '#ffd36a', GLASS = '#aee8ff';
  const rail = own(grp(R)); bx(rail, '#4a4f63', 3.0, 0.08, 0.5, 0, 0.26, 0.55); bx(rail, '#8c93ad', 3.0, 0.05, 0.06, 0, 0.32, 0.8); for (const x of [-1.52, 1.52]) { bx(rail, '#5a3f6a', 0.16, 0.56, 0.56, x, 0.52, 0.55); bx(rail, INK, 0.17, 0.42, 0.42, x * 0.995, 0.5, 0.55); } for (const x of [-1.3, 1.3]) bx(rail, '#343848', 0.12, 0.26, 0.3, x, 0.11, 0.55);
  const C0 = grp(R, 0, -0.08, -0.25); C0.scale.setScalar(1.22);
  const legs = [[-0.55, 0.12], [0.55, 0.12], [0, -0.3]].map(([x, z]) => ({ x, z, r: link(C0, BRASS, 0.06), f: ball(C0, BRASS, 0.09, 0, 0, 0, 1.3, 0.6, 1.3) }));
  const box = grp(C0); bx(box, WOOD, 1.3, 0.48, 0.55, 0, 0, 0); for (const y of [-0.17, 0.17]) bx(box, BRASS, 1.34, 0.05, 0.59, 0, y, 0); for (const x of [-0.45, 0.45]) bx(box, WOOD2, 0.3, 0.2, 0.04, x, 0, 0.29);
  const top = grp(C0); bx(top, WOOD, 1.34, 0.14, 0.59, 0, 0, 0); bx(top, BRASS, 1.38, 0.045, 0.62, 0, 0.07, 0);
  // the folding lattice between box and lid
  const lat = []; for (let s = 0; s < 3; s++) for (const k of [-1, 1]) lat.push({ s, k, r: link(C0, BRASS, 0.035), pin: ball(C0, PALE, 0.06, 0, 0, 0) });
  const lens = (R0) => { const g = grp(C0); torus(g, BRASS, R0, 0.04); const gl = add(g, new THREE.CircleGeometry(R0, 28), GLASS); gl.material = gl.material.clone(); gl.material.transparent = true; gl.material.opacity = 0.28; rod(g, PALE, [-R0 * 0.55, R0 * 0.2, 0.01], [-R0 * 0.2, R0 * 0.55, 0.01], 0.022); return g; };
  const big = lens(0.36), sides = [lens(0.17), lens(0.17), lens(0.12)];
  const arms = [big, ...sides].map(() => link(C0, BRASS, 0.03));
  const tw = [-1, 1].map((k) => ({ k, a: link(C0, PALE, 0.028), b: link(C0, PALE, 0.022), j: ball(C0, BRASS, 0.055, 0, 0, 0) }));
  const eyeL = grp(box, 0, 0.02, 0.3), white = ball(eyeL, PALE, 0.13, 0, 0, 0, 1, 1, 0.5), iris = ball(eyeL, INK, 0.065, 0, 0, 0.08);
  // the rail's traffic: four cubes and one speck, 5 slots of 1.0; everything travels 5 per loop
  const cubes = [0, 1, 2, 4].map((i) => { const o = own(grp(R)); bx(o, '#ff8fb8', 0.32, 0.32, 0.32, 0, 0, 0); bx(o, '#ffd9e6', 0.34, 0.06, 0.34, 0, 0.08, 0); return { i, o }; });
  const speck = own(grp(R)), sb = ball(speck, '#fff4a0', 0.11, 0, 0, 0), glint = grp(speck); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; rod(glint, '#fff4a0', [cos(a) * 0.14, sin(a) * 0.14, 0], [cos(a) * 0.27, sin(a) * 0.27, 0], 0.025); }
  const cube = grp(speck); bx(cube, '#8affc8', 0.32, 0.32, 0.32, 0, 0, 0); bx(cube, PALE, 0.34, 0.06, 0.34, 0, 0.08, 0);
  const mag = own(grp(R)); ball(mag, '#fff4a0', 0.2, 0, 0, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(mag, '#ffb03a', [cos(a) * 0.1, sin(a) * 0.1, 0], [cos(a) * 0.25, sin(a) * 0.25, 0], 0.03, 0.008); }
  return { G, tick(u) {
    const open = kf(u, [[0.28, 0], [0.34, -0.08], [0.47, 1.07], [0.51, 1], [0.74, 1], [0.77, 1.05], [0.85, 0]]);
    const flow = kf(u, [[0, 0], [0.24, 1.75], [0.29, 2], [0.86, 2], [0.93, 2.6], [1, 5]]) ;
    const work = env(u, 0.46, 0.52, 0.72, 0.76), br = sin(u * TAU * 6);
    const lift = 0.02 * br + 0.14 * max(0, open), by = 0.56 + lift;
    box.position.set(0, by, 0); legs.forEach((g, i) => { const lean = 0.05 * sin(u * TAU * 3 + i * 2) * (1 - work); place(g.r, [g.x * 0.7 + lean, by - 0.2, g.z], [g.x * (1 + 0.25 * max(0, open)), 0.05, g.z * 1.2]); g.f.position.set(g.x * (1 + 0.25 * max(0, open)), 0.05, g.z * 1.2); });
    const gap = 0.02 + 0.88 * max(0, open) + 0.05 * (1 - S(0.0, 0.1, max(0, open))) * (0.6 + 0.4 * sin(u * TAU * 4)), y0 = by + 0.24, y1 = y0 + gap;
    top.position.set(0, y1 + 0.07, 0); top.rotation.z = 0.02 * sin(u * TAU * 3) + 0.05 * bump(u, 0.77, 0.9);
    lat.forEach((l) => { const a = y0 + gap * l.s / 3, b = y0 + gap * (l.s + 1) / 3, w = 0.5 - 0.22 * min(1, max(0, open)); place(l.r, [-w * l.k, a, 0.05 * l.k], [w * l.k, b, 0.05 * l.k]); l.pin.position.set(0, (a + b) / 2, 0.08 * l.k); size(l.pin, S(0.05, 0.3, open)); size(l.r, S(0.0, 0.12, open)); l.r.scale.y = max(0.001, Math.hypot(2 * w, b - a)); });
    const out = S(0.15, 0.9, open), ty = y1 + 0.14;
    // the big glass swings down in front of the speck
    const dive = S(0.47, 0.54, u) * (1 - S(0.71, 0.77, u));
    const bp = [L(0, 0, dive), L(L(y1, ty + 0.35, out), 0.98, dive), L(0, 0.92, dive)];
    big.position.set(...bp); size(big, out); place(arms[0], [0, ty, 0.1], [bp[0], bp[1] + 0.34 * out, bp[2] - 0.02]);
    big.rotation.z = 0.1 * sin(u * TAU * 9) * work;
    [[-0.85, 0.05], [0.85, 0.12], [0.45, 0.55]].forEach(([x, y], i) => { const g = sides[i], p = [x * out, L(y1, ty + y, out) + 0.04 * sin(u * TAU * 7 + i * 2) * work, 0.1 * out]; g.position.set(...p); size(g, out); g.rotation.y = -0.4 * Math.sign(x); place(arms[i + 1], [x * 0.3 * out, ty, 0], p); size(arms[i + 1], out); arms[i + 1].scale.y = max(0.001, Math.hypot(p[0] - x * 0.3 * out, p[1] - ty, p[2])); });
    const pinch = S(0.54, 0.58, u) * (1 - S(0.69, 0.72, u)), carry = 0.2 * env(u, 0.58, 0.63, 0.67, 0.71);
    tw.forEach((t) => { const tip = [t.k * L(0.3, 0.1, pinch) * out, L(L(y1, 1.25, out), 0.52 + carry, dive), L(0, 0.55, dive)], j = [t.k * 0.7 * out, L(y1, L(y1 - 0.3, 0.95, dive), out), L(0, 0.35, dive)]; place(t.a, [t.k * 0.55 * out, y1, 0.1 * out], j); place(t.b, j, tip); t.j.position.set(...j); size(t.j, out); size(t.a, out); size(t.b, out); t.a.scale.y = max(0.001, Math.hypot(j[0] - t.k * 0.55 * out, j[1] - y1, j[2] - 0.1 * out)); t.b.scale.y = max(0.001, Math.hypot(tip[0] - j[0], tip[1] - j[1], tip[2] - j[2])); });
    // eye: follows the nearest cube, then stares at the speck
    const follow = sin(flow * TAU) * (1 - S(0.24, 0.3, u)) + sin(flow * TAU) * S(0.9, 0.96, u);
    iris.position.set(0.05 * follow, -0.04 * env(u, 0.26, 0.31, 0.8, 0.85), 0.08);
    eyeL.scale.y = max(0.1, kf(u, [[0, 0.3], [0.2, 0.3], [0.29, 1.35], [0.35, 1], [0.84, 1], [0.93, 0.3]]) * blink(u, 8, 0.11, 0.4, 0.66));
    cubes.forEach((c) => { const x = wrap(c.i + flow, -2.5, 2.5), jolt = 0.05 * bump(u, 0.27, 0.34) * (c.i % 2 ? 1 : -1); c.o.position.set(x, 0.47, 0.55); c.o.rotation.z = jolt; size(c.o, 1 - S(1.25, 1.5, Math.abs(x))); });
    const sx = wrap(-2 + flow, -2.5, 2.5), done = S(0.62, 0.69, u) * (sx > -1.8 ? 1 : 0);
    speck.position.set(sx, 0.36 + 0.11 * done + carry * dive, 0.55); size(sb, 1 - done); size(glint, (1 - done) * (1 + 0.3 * sin(u * TAU * 12))); size(cube, done); size(speck, 1 - S(1.25, 1.5, Math.abs(sx)));
    const see = dive * (1 - S(0.62, 0.68, u)); mag.position.set(0, 1.0, 1.1); size(mag, see); mag.rotation.z = u * TAU * 3;
  } };
}
sketch('fine-work-cabinet-microcode', cabinet, 1.83, 1.55, 0, 8);

// ---- three-dial porter: a one-wheeled cart whose face is a rolling counter
function porter() {
  const { G, R } = stage(), BODY = '#35b7c9', DARK = '#1d6b80', NUM = '#ffd84a';
  const fl = own(grp(R)); bx(fl, '#514a66', 3.5, 0.08, 1.2, 0.05, -0.04, 0.1);
  const P = grp(R), wheel = grp(P, 0, 0.36, 0); torus(wheel, '#2a2f45', 0.29, 0.09); for (let i = 0; i < 3; i++) { const s = bx(wheel, PALE, 0.54, 0.06, 0.06, 0, 0, 0); s.rotation.z = i * PI / 3; }
  const B = grp(P, 0, 0.36, 0);
  for (const z of [-0.16, 0.16]) rod(B, DARK, [0, 0, z], [-0.02, 0.42, z], 0.045);
  bx(B, BODY, 0.9, 0.16, 0.5, -0.02, 0.45, 0);
  // the big drum: how many are left. Digits ride round it so one rolls into the next
  const house = grp(B, -0.04, 0.92, 0); for (const x of [-0.37, 0.37]) bx(house, BODY, 0.12, 0.74, 0.58, x, 0, 0); bx(house, BODY, 0.86, 0.1, 0.58, 0, 0.4, 0); bx(house, DARK, 0.66, 0.7, 0.05, 0, 0, -0.27);
  const drum = grp(house); add(drum, new THREE.CylinderGeometry(0.29, 0.29, 0.6, 20), '#2a2340').rotation.z = PI / 2;
  [3, 2, 1, 0].forEach((n, i) => { const g = grp(drum); g.rotation.x = -i * PI / 2; digit(g, n, 0, 0, 0.31, NUM, 0.095); });
  // two small drums for eyes: from where, to where
  const eyes = [-1, 1].map((k) => { const g = grp(B, k * 0.24, 1.46, 0.08); rod(g, DARK, [0, -0.22, 0], [0, 0, 0], 0.035); const lid = grp(g); add(lid, new THREE.CylinderGeometry(0.15, 0.15, 0.26, 16), PALE).rotation.z = PI / 2; const d = grp(lid); bx(d, INK, 0.1, 0.1, 0.03, 0, 0, 0.15); return { g, d, lid }; });
  const armA = link(B, DARK, 0.05), scoop = grp(B); bx(scoop, '#ff8a5b', 0.36, 0.07, 0.34, 0, 0, 0); bx(scoop, '#ff8a5b', 0.06, 0.18, 0.34, -0.17, 0.09, 0);
  const post = own(grp(R, -0.15, 0, -0.62)); rod(post, '#777d95', [0, 0, 0], [0, 2.38, 0], 0.035); rod(post, '#777d95', [0, 2.38, 0], [0, 2.38, 0.12], 0.025);
  const bell = grp(R, -0.15, 1.78, -0.5); own(bell); ball(bell, '#ff5d6c', 0.2, 0, 0, 0, 1, 0.85, 1); bx(bell, '#ffd84a', 0.46, 0.06, 0.2, 0, -0.14, 0); rod(bell, '#777d95', [0, 0.14, 0], [0, 0.6, 0], 0.025);
  const rings = [-1, 1].flatMap((k) => [0.34, 0.5].map((r) => { const g = grp(bell); for (const a of [-0.35, 0.35]) rod(g, '#ffd84a', [k * r * cos(a * 0.6), r * sin(a * 0.6) * 0.6, 0], [k * (r + 0.11) * cos(a), (r + 0.11) * sin(a) * 0.6, 0], 0.025); return g; }));
  const blocks = [0, 1, 2].map(() => { const o = own(grp(R)); bx(o, '#b98cff', 0.32, 0.24, 0.32, 0, 0, 0); bx(o, PALE, 0.34, 0.05, 0.34, 0, 0.04, 0); return o; });
  const express = own(grp(R)); bx(express, '#ff4f6d', 0.5, 0.34, 0.34, 0, 0.3, 0); ball(express, '#fff4a0', 0.11, 0.1, 0.54, 0); for (const x of [-0.16, 0.16]) for (const z of [-0.19, 0.19]) ball(express, INK, 0.11, x, 0.11, z, 1, 1, 0.5);
  const PILE = [0, 1, 2].map((i) => [-1.62, 0.12 + (2 - i) * 0.245, 0.1]), ROW = [0, 1, 2].map((i) => [1.75 - i * 0.02, 0.12 + i * 0.245, 0.1]);
  // trips: [pick up, set down]
  const TRIP = [[0.07, 0.2], [0.3, 0.66], [0.76, 0.87]];
  const xk = [[0, -0.85], [0.07, -0.95], [0.09, -0.95], [0.19, 0.98], [0.21, 0.98], [0.29, -0.95], [0.32, -0.95], [0.39, -0.1], [0.57, -0.1], [0.65, 0.98], [0.68, 0.98], [0.75, -0.95], [0.77, -0.95], [0.86, 0.98], [0.89, 0.98], [0.99, -0.85]];
  return { G, tick(u) {
    const x = kf(u, xk), vx = (kf(min(1, u + 0.008), xk) - kf(max(0, u - 0.008), xk));
    const sit = env(u, 0.4, 0.45, 0.54, 0.58), br = sin(u * TAU * 9);
    P.position.set(x, -0.1 * sit, 0); wheel.rotation.z = -x / 0.38;
    B.position.y = 0.36 + 0.012 * br - 0.05 * sit; B.rotation.z = -0.5 * vx - 0.07 * sit;
    drum.rotation.x = PI / 2 * (S(0.1, 0.16, u) + S(0.6, 0.66, u) + S(0.82, 0.87, u) - 3 * S(0.92, 0.99, u));
    house.scale.setScalar(1 + 0.12 * bump(u, 0.55, 0.62));
    // which way the scoop reaches: to the pile on the left, to the row on the right
    const face = kf(u, [[0, -1], [0.09, -1], [0.14, 1], [0.21, 1], [0.26, -1], [0.33, -1], [0.38, 1], [0.69, 1], [0.73, -1], [0.78, -1], [0.82, 1], [0.91, 1], [0.97, -1]]);
    let hx = 0.62 * face, hy = 0.34;
    TRIP.forEach(([a, b], i) => { hy += (PILE[i][1] - 0.17 - 0.36 - hy) * env(u, a - 0.035, a, a, a + 0.035); hy += (ROW[i][1] - 0.17 - 0.36 - hy) * env(u, b - 0.035, b, b, b + 0.035); });
    scoop.position.set(hx, hy, 0.12); scoop.scale.x = face < 0 ? -1 : 1; place(armA, [0, 0.45, 0.22], [hx * 0.85, hy, 0.22]);
    blocks.forEach((o, i) => { const [a, b] = TRIP[i], held = [x + hx, 0.36 + hy + 0.17 - 0.1 * sit, 0.1], on = S(a - 0.004, a + 0.02, u), off = S(b - 0.02, b + 0.004, u);
      let p = [0, 1, 2].map((c) => L(L(PILE[i][c], held[c], on), ROW[i][c], off));
      const gone = S(0.9, 0.95, u); size(o, 1 - gone * (1 - S(0.95, 1, u))); if (u > 0.95) p = PILE[i]; o.position.set(...p); });
    eyes.forEach((e, i) => { const look = face * 0.5; e.g.rotation.y = look + 0.25 * sin(u * TAU * 4 + i) * sit; e.g.position.y = 1.46 - 0.04 * sit + 0.015 * br; e.d.rotation.x = -0.35 * sit + 0.1 * sin(u * TAU * 5); e.lid.scale.y = blink(u, 9, 0.24, 0.5, 0.71) * (1 + 0.35 * bump(u, 0.37, 0.45)); });
    const ring = env(u, 0.34, 0.37, 0.46, 0.5); bell.rotation.z = 0.5 * ring * sin(u * TAU * 36); bell.scale.setScalar(1 + 0.25 * ring); rings.forEach((r, i) => size(r, ring * (0.85 + 0.15 * sin(u * TAU * 24 + i))));
    express.position.set(kf(u, [[0.4, 1.5], [0.55, -1.5]]), 0, 0.62);
    size(express, env(u, 0.39, 0.42, 0.53, 0.56));
  } };
}
sketch('three-dial-porter-microcode', porter, 1.68, 1.14, 0, 9);

// ---- finish-first: a level crossing barrier that walks into the lane and holds the newer ones back
function barrier() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.92; // the lane runs a little away to the right, so the arm shows its length
  R.scale.setScalar(1.0);
  const road = own(grp(R)); bx(road, '#454a63', 3.7, 0.08, 1.0, 0, -0.04, 0); for (let x = -1.5; x < 1.7; x += 0.6) bx(road, '#ffd84a', 0.3, 0.02, 0.06, x, 0.01, 0);
  const P = grp(R), body = grp(P); P.scale.setScalar(1.18);
  const feet = [-1, 1].map((k) => { const f = ball(P, INK, 0.15, 0, 0.07, 0, 1.4, 0.6, 1); return { k, f, leg: link(P, '#c9cede', 0.07) }; });
  rod(body, PALE, [0, 0.3, 0], [0, 1.25, 0], 0.19, 0.15); ball(body, '#e8b923', 0.2, 0, 0.32, 0);
  const head = grp(body, 0, 1.45, 0); bx(head, '#2a2f45', 0.3, 0.34, 0.72, 0, 0, 0);
  const lamps = [-1, 1].map((k) => { const l = ball(head, '#ff3b4e', 0.17, -0.1, 0.03, k * 0.2); torus(head, PALE, 0.18, 0.025, -0.15, 0.03, k * 0.2).rotation.y = PI / 2; return { col: own_m(l), l, pupil: ball(head, INK, 0.065, -0.27, 0.03, k * 0.2) }; });
  const arm = grp(body, 0, 0.56, 0.5); rod(body, '#2a2f45', [0, 0.56, 0], [0, 0.56, 0.4], 0.07); for (let i = 0; i < 6; i++) bx(arm, i % 2 ? PALE : '#ff3b4e', 0.13, 0.15, 0.2, 0, 0, 0.1 + i * 0.2); ball(arm, '#ff3b4e', 0.1, 0, 0, 1.24); bx(arm, '#2a2f45', 0.24, 0.24, 0.22, 0, 0, -0.14);
  const COL = ['#38d6c4', '#b98cff', '#ffb03a', '#6dd16a'];
  const carts = COL.map((c) => { const o = own(grp(R)); bx(o, c, 0.36, 0.26, 0.42, 0, 0.25, 0); ball(o, PALE, 0.08, 0.12, 0.41, 0); for (const x of [-0.13, 0.13]) for (const z of [-0.27, 0.27]) ball(o, INK, 0.11, x, 0.11, z, 1, 1, 0.45); return o; });
  // each cart travels 6 per loop. The two ahead of the barrier leave; the two behind stop short of it
  const K = [
    [[0, 0.4], [0.18, 0.95], [0.34, 1.6], [0.5, 2.2], [0.62, 4], [0.8, 4.6], [1, 6.4]],
    [[0, -0.2], [0.18, 0.38], [0.3, 0.5], [0.44, 0.65], [0.56, 1.2], [0.68, 2.8], [0.86, 4], [1, 5.8]],
    [[0, -1.6], [0.18, -0.95], [0.3, -0.62], [0.7, -0.62], [0.82, 0.7], [1, 4.4]],
    [[0, -2.6], [0.2, -1.8], [0.36, -1.14], [0.72, -1.14], [0.86, 0.1], [1, 3.4]],
  ];
  return { G, tick(u) {
    // walks in from behind the lane, plants, later walks back
    const z = kf(u, [[0, -1.25], [0.1, -1.25], [0.24, -0.68], [0.76, -0.68], [0.9, -1.25]]), walk = env(u, 0.1, 0.12, 0.22, 0.24) + env(u, 0.76, 0.78, 0.88, 0.9);
    const down = kf(u, [[0.22, 0], [0.25, -0.1], [0.32, 1.06], [0.35, 0.95], [0.38, 1], [0.68, 1], [0.7, 1.06], [0.77, -0.06], [0.8, 0]]);
    P.position.set(0.05, 0, z);
    feet.forEach((f) => { const s = sin(u * TAU * 24 + (f.k > 0 ? PI : 0)), y = 0.07 + 0.1 * max(0, s) * walk; f.f.position.set(f.k * 0.27, y, 0.08 * cos(u * TAU * 24) * f.k * walk); place(f.leg, [f.k * 0.1, 0.34, 0], [f.k * 0.27, y, f.f.position.z]); });
    body.position.y = 0.05 * Math.abs(sin(u * TAU * 24)) * walk + 0.02 * sin(u * TAU * 7) - 0.07 * bump(u, 0.31, 0.38); body.rotation.z = 0.06 * sin(u * TAU * 12) * walk;
    arm.rotation.x = L(-1.42, 0.06, down);
    // head: peers back at the queue, then watches the last one go
    head.rotation.y = kf(u, [[0, 0], [0.27, 0], [0.33, -0.7], [0.42, -0.7], [0.47, 0.7], [0.62, 0.95], [0.68, 0], [1, 0]]); head.rotation.x = 0.08 * sin(u * TAU * 3);
    head.position.y = 1.45 + 0.1 * bump(u, 0.62, 0.7);
    const on = env(u, 0.22, 0.28, 0.7, 0.78);
    lamps.forEach((l, i) => { const w = 0.5 + 0.5 * sin(u * TAU * 16 + i * PI); l.col.copy(C('#7a3040')).lerp(C('#ff3b4e'), 1 - on + on * w).lerp(C('#6dffa0'), env(u, 0.66, 0.7, 0.82, 0.9)); l.l.scale.setScalar(1 + 0.2 * on * w); l.pupil.scale.y = blink(u, 8, 0.07, 0.52, 0.94); });
    carts.forEach((o, i) => { const x = wrap(kf(u, K[i]), -3, 3); o.position.set(x, i >= 2 ? 0.03 * Math.abs(sin(u * TAU * 20 + i)) * env(u, 0.4, 0.45, 0.65, 0.7) : 0, 0); size(o, 1 - S(1.45, 1.8, Math.abs(x))); });
  } };
}
sketch('finish-first-door-microcode', barrier, 1.79, 1.33, 0, 8);

// ---- bubble: an empty slot that rides the assembly line
function bubble() {
  const { G, R } = stage(), RIM = '#e8fbff', STEEL = '#59627c', A = '#ffd21f', B = '#ff5d5d';
  const set = own(grp(R)); bx(set, '#2d3248', 3.3, 0.16, 0.62, 0, 0.3, 0); for (let x = -1.5; x <= 1.5; x += 0.5) ball(set, '#8c93ad', 0.11, x, 0.3, 0.3, 1, 1, 0.4); for (const x of [-1.6, 1.6]) bx(set, STEEL, 0.14, 0.24, 0.4, x, 0.1, 0);
  const at = (i) => -1.35 + i * 0.9;
  const hop = own(grp(R, at(0), 2.0, 0)); add(hop, new THREE.CylinderGeometry(0.42, 0.2, 0.46, 4), '#ffb03a').rotation.y = PI / 4; bx(hop, INK, 0.24, 0.05, 0.24, 0, -0.23, 0); rod(hop, STEEL, [0, 0.2, -0.3], [0, 0.2, -0.2], 0.05); rod(hop, STEEL, [0, -1.9, -0.42], [0, 0.2, -0.42], 0.045); rod(hop, STEEL, [0, 0.2, -0.42], [0, 0.2, -0.2], 0.045);
  // the two claws, each with its own part to fit
  const gantry = own(grp(R)); bx(gantry, STEEL, 1.5, 0.09, 0.09, 0, 2.25, -0.3); for (const x of [-0.75, 0.75]) rod(gantry, STEEL, [x, 0.3, -0.42], [x, 2.25, -0.3], 0.04);
  const partA = (p) => { const g = grp(p); bx(g, A, 0.54, 0.12, 0.48, 0, 0, 0); return g; };
  const partB = (p) => { const g = grp(p); ball(g, B, 0.15, 0, 0.03, 0); rod(g, B, [0, -0.06, 0], [0, 0.03, 0], 0.08); return g; };
  const stations = [1, 2].map((k) => { const g = own(grp(R, at(k), 0, -0.02)); bx(g, STEEL, 0.34, 0.2, 0.3, 0, 2.2, -0.2); const shaft = link(g, '#c9cede', 0.045), head = grp(g); bx(head, '#ff5d8f', 0.38, 0.1, 0.16, 0, 0, 0); const jaws = [-1, 1].map((s) => { const j = grp(head, s * 0.16, 0, 0); rod(j, '#ff5d8f', [0, 0, 0], [s * 0.08, -0.17, 0], 0.04); rod(j, '#ff5d8f', [s * 0.08, -0.17, 0], [-s * 0.02, -0.3, 0], 0.04); return j; }); const held = (k === 1 ? partA : partB)(head); held.position.y = -0.24; return { k, shaft, head, jaws, held }; });
  const items = [0, 1, 2].map((j) => { const o = own(grp(R)); bx(o, '#3fbf74', 0.48, 0.4, 0.42, 0, 0, 0); const a = partA(o), b = partB(o); a.position.y = 0.25; b.position.y = 0.37; return { j, o, a, b }; });
  // the bubble: a hollow ring with one eye on its rim
  const bub = own(grp(R)), shell = grp(bub); torus(shell, RIM, 0.4, 0.06); torus(shell, '#7fd8ff', 0.345, 0.022);
  tube(shell, PALE, [[0.23, 0.2, 0.05], [0.3, 0.05, 0.05], [0.29, -0.11, 0.05]], 0.03);
  const eye = grp(shell, -0.33, 0.24, 0.07); ball(eye, PALE, 0.17, 0, 0, 0); const pupil = ball(eye, INK, 0.085, 0, 0, 0.14, 1, 1, 0.6);
  const drops = [...Array(8)].map((_, i) => { const o = own(grp(R)); ball(o, i % 2 ? RIM : '#7fd8ff', 0.085, 0, 0, 0); return o; });
  const marks = [0, 1].map(() => { const g = own(grp(R)); tube(g, '#ffffff', [[-0.11, 0.17, 0], [-0.05, 0.27, 0], [0.09, 0.25, 0], [0.11, 0.14, 0], [0.0, 0.05, 0], [0.0, -0.04, 0]], 0.045); ball(g, '#ffffff', 0.062, 0, -0.17, 0); return g; });
  const Y = 0.58;
  return { G, tick(u) {
    // four beats: the belt moves everything one place, then both claws come down
    const b = u * 4, n = floor(b), f = b - n, adv = n + S(0.02, 0.34, f);
    const bi = adv % 4, down = kf(f, [[0, 0], [0.4, 0], [0.56, 1], [0.66, 1], [0.8, 0], [1, 0]]);
    items.forEach((c) => { const i = (adv + c.j + 1) % 4; let x = at(i), y = Y, s = 1, tilt = 0;
      if (i > 3) { const k = i - 3; if (k < 0.5) { const q = k * 2; x = at(3) + 0.22 * q; y = Y - 0.7 * q * q; s = 1 - S(0.5, 1, q); tilt = -1.4 * q; } else { const q = (k - 0.5) * 2; x = at(0); y = L(1.78, Y, q * q); s = S(0, 0.5, q); } }
      c.o.position.set(x, y, 0.02); size(c.o, s); c.o.rotation.z = tilt; c.o.visible = s > 0.04;
      // the parts go on at their claw and stay until the block has left the line
      const got = (k) => (i > 3.5 ? 0 : i > k + 0.001 ? 1 : Math.abs(i - k) < 0.002 ? (f < 0.2 ? 1 : S(0.585, 0.615, f)) : 0);
      for (const [o, k] of [[c.a, 1], [c.b, 2]]) { const g = got(k); size(o, g); o.visible = g > 0.03; } });
    // the bubble: blown at the hopper's mouth, dropped into a block's place, popped at the end
    const pop = S(3.04, 3.3, bi);
    let x = at(min(bi, 3)), y = 0.83, s = 1;
    if (bi > 3.4) { const k = S(3.4, 4, bi); x = at(0); y = L(1.62, 0.83, S(0.45, 1, k)); s = S(0, 0.6, k) * (1); }
    else if (pop > 0) s = (1 + 0.35 * bump(bi, 3.0, 3.1)) * (1 - S(3.08, 3.2, bi));
    bub.position.set(x, y + 0.025 * sin(u * TAU * 8), 0.25); size(shell, s); shell.visible = s > 0.05;
    shell.scale.x *= 1 + 0.05 * sin(u * TAU * 12); shell.scale.y *= 1 - 0.05 * sin(u * TAU * 12);
    const inStation = 1 - S(0.05, 0.3, Math.min(Math.abs(bi - 1), Math.abs(bi - 2)));
    pupil.position.set(0.07 * inStation, 0.07 * inStation, 0.14); eye.scale.y = blink(u, 8, 0.2, 0.7);
    drops.forEach((d, i) => { const a = i / 8 * TAU, k = S(3.08, 3.39, bi); d.position.set(at(3) + cos(a) * (0.4 + 0.14 * k), 0.83 + sin(a) * (0.4 + 0.14 * k), 0.3); const q = S(0, 0.25, k) * (1 - S(0.6, 1, k)); size(d, q); d.visible = q > 0.05; });
    stations.forEach((st, i) => { const empty = Math.abs(bi - st.k) < 0.02;
      const low = empty ? 1.0 : st.k === 1 ? 1.08 : 1.2, hy = L(1.86, low, down) + 0.012 * sin(u * TAU * 6 + i);
      st.head.position.set(0, hy, 0); place(st.shaft, [0, 2.15, -0.1], [0, hy, 0]);
      const shrug = empty ? env(f, 0.72, 0.78, 0.92, 0.98) : 0;
      st.head.rotation.z = 0.4 * shrug * sin(f * TAU * 4);
      // over a block the jaws open to let the part go; over nothing they snap shut on air, and open again
      const open = empty ? 0.42 * bump(f, 0.44, 0.58) - 0.05 : 0.5 * env(f, 0.57, 0.62, 0.82, 0.92);
      st.jaws.forEach((j, k) => { j.rotation.z = (k ? 1 : -1) * open; });
      const hold = empty ? 1 : 1 - S(0.585, 0.615, f) * (1 - S(0.86, 0.98, f));
      size(st.held, hold); st.held.visible = hold > 0.03;
      const q = shrug; marks[i].position.set(at(st.k) + 0.42, 1.55 + 0.05 * sin(u * TAU * 16), 0.3); size(marks[i], q * 1.25); marks[i].visible = q > 0.1;
    });
    hop.scale.setScalar(1 + 0.12 * bump(bi, 3.4, 3.9));
  } };
}
sketch('hollow-bubble-uarch', bubble, 1.64, 1.1, 0, 8);

// ---- unbuilder: a folding rule that builds a bridge before it is asked, and takes it back
function unbuilder() {
  const { G, R } = stage(), N = 5, LEN = 0.42, WOOD = '#ffd04a', WOOD2 = '#f2a92c', PLANK = '#d99a62';
  const set = own(grp(R)); for (const k of [-1, 1]) bx(set, '#7a5a44', 0.55, 0.18, 0.75, k * 1.55, 0.09, 0); bx(set, '#7a5a44', 0.6, 0.18, 0.75, 0, 0.09, 0);
  const water = own(grp(R)); for (let i = 0; i < 8; i++) bx(water, i % 2 ? '#1c5a8c' : '#23699c', 0.46, 0.04, 0.95, -1.61 + i * 0.46, -0.04, 0);
  // the planks it lays, three to a side
  const planks = [-1, 1].map((k) => [0, 1, 2].map((i) => { const g = own(grp(R, k * (0.47 + i * 0.33), 0.13, 0.02)); bx(g, PLANK, 0.3, 0.1, 0.62, 0, 0, 0); for (const z of [-0.22, 0.22]) ball(g, INK, 0.025, 0, 0.055, z); return g; }));
  // the only lamp, on the left bank, with a button at its foot
  const lg = own(grp(R, -1.46, 0, -0.24)); rod(lg, '#8c93ad', [0, 0.18, 0], [0, 1.12, 0], 0.055); const lamp = grp(lg, 0, 1.32, 0); const bulb = ball(lamp, '#3a4058', 0.23, 0, 0, 0); add(lamp, new THREE.ConeGeometry(0.29, 0.18, 10), '#8c93ad', 0, 0.27, 0); const rays = grp(lamp); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.3; rod(rays, '#ffe45a', [cos(a) * 0.3, sin(a) * 0.3, 0], [cos(a) * 0.48, sin(a) * 0.48, 0], 0.035, 0.008); } const lc = own_m(bulb);
  const button = ball(lg, '#ff5d8f', 0.11, 0.06, 0.21, 0.16, 1, 0.8, 1);
  // the sign: a question first, then an arrow to the right
  const sg = own(grp(R, 0.1, 0, -0.6)); rod(sg, '#c9cede', [0, 0.18, 0], [0, 1.55, 0], 0.055); const faceG = grp(sg, 0, 1.78, 0); faceG.rotation.y = -0.55; const board_ = grp(faceG); bx(board_, '#f4f0d8', 0.86, 0.54, 0.07, 0, 0, 0);
  const q = grp(board_, 0, 0, 0.05); tube(q, '#3448a8', [[-0.13, 0.08, 0], [-0.07, 0.18, 0], [0.09, 0.17, 0], [0.12, 0.06, 0], [0.0, -0.02, 0], [0.0, -0.09, 0]], 0.045); ball(q, '#3448a8', 0.06, 0, -0.19, 0);
  const ar = grp(board_, 0, 0, -0.05); ar.rotation.y = PI; bx(ar, '#e0344a', 0.44, 0.14, 0.05, -0.1, 0, 0); const tip = add(ar, new THREE.ConeGeometry(0.2, 0.3, 4), '#e0344a', 0.22, 0, 0); tip.rotation.z = -PI / 2; tip.scale.z = 0.3;
  // the folding rule, with a spirit level for a head and two eyes on it
  const segs = [...Array(N)].map((_, i) => { const g = grp(R); bx(g, i % 2 ? WOOD2 : WOOD, LEN + 0.06, 0.17, 0.07, LEN / 2, 0, 0); for (let k = 1; k < 8; k++) bx(g, k === 4 ? '#e0344a' : INK, 0.022, k === 4 ? 0.13 : k % 2 ? 0.05 : 0.09, 0.08, LEN * k / 8, k === 4 ? 0.02 : 0.045, 0); ball(g, '#8c93ad', 0.055, 0, 0, 0.04); return g; });
  const head = grp(R); bx(head, '#e0344a', 0.54, 0.26, 0.2, 0, 0, 0); ball(head, '#d8ffe0', 0.09, 0, -0.02, 0.09, 2.1, 0.9, 0.6); const dot = ball(head, '#3fbf74', 0.06, 0, -0.02, 0.14, 1, 1, 0.6);
  const eyes = [-1, 1].map((s) => { const e = grp(head, s * 0.14, 0.21, 0.06); ball(e, PALE, 0.12, 0, 0, 0); return { e, p: ball(e, INK, 0.062, 0, 0, 0.1, 1, 1, 0.6) }; });
  const bang = own(grp(R)); bx(bang, '#ff4a4a', 0.12, 0.34, 0.08, 0, 0.11, 0); bx(bang, '#ff4a4a', 0.12, 0.12, 0.08, 0, -0.2, 0);
  const puffs = [...Array(6)].map(() => own(ball(R, '#e8ecf8', 0.14, 0, 0, 0)));
  // the hooded one, up out of the water, with a notebook
  const sn = own(grp(R, -0.82, 0, 0.45)), sh = grp(sn); add(sh, new THREE.ConeGeometry(0.42, 0.7, 10), '#6a4a94', 0, 0.3, 0); const hood = grp(sh, 0, 0.78, 0); ball(hood, '#6a4a94', 0.33, 0, 0, -0.03); ball(hood, '#140f22', 0.25, -0.04, -0.01, 0.13, 1, 0.95, 0.7);
  const spy = [-0.11, 0.09].map((x) => { const e = grp(hood, x - 0.03, 0.04, 0.31); ball(e, '#8aff9a', 0.075, 0, 0, 0, 1, 1, 0.6); return { e, p: ball(e, INK, 0.035, 0, 0, 0.05) }; });
  const grin = tube(hood, '#8aff9a', [[-0.17, -0.08, 0.31], [-0.04, -0.15, 0.33], [0.09, -0.08, 0.31]], 0.024);
  const pad = grp(sh, 0.34, 0.45, 0.32); bx(pad, '#f4f0d8', 0.34, 0.42, 0.05, 0, 0, 0); ball(pad, '#6a4a94', 0.08, -0.17, -0.12, 0.03); const mini = grp(pad, 0, 0.02, 0.04); ball(mini, '#f2a92c', 0.08, 0, 0.04, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(mini, '#f2a92c', [cos(a) * 0.1, 0.04 + sin(a) * 0.1, 0.01], [cos(a) * 0.15, 0.04 + sin(a) * 0.15, 0.01], 0.015); } rod(mini, INK, [0, -0.04, 0], [0, -0.15, 0], 0.014);
  const fold = (x, y) => ({ x, y, a: [78, -72, 76, -74, 70] });
  const BUNDLE = fold(-0.05, 0.3), LEFT = { x: 0.05, y: 0.3, a: [122, 180, 180, 192, 244] }, RIGHT = { x: -0.05, y: 0.3, a: [58, 0, 0, -8, -52] }, SHY = fold(-0.12, 0.32), DEG = PI / 180;
  const K = [[0, BUNDLE], [0.08, BUNDLE], [0.21, LEFT], [0.38, LEFT], [0.42, LEFT], [0.5, SHY], [0.52, BUNDLE], [0.62, RIGHT], [0.9, RIGHT], [0.98, BUNDLE], [1, BUNDLE]];
  return { G, tick(u) {
    const t = u * 10;
    let i = 1; while (i < K.length - 1 && u > K[i][0]) i++;
    const [t0, A] = K[i - 1], [t1, B] = K[i], raw = min(1, max(0, (u - t0) / (t1 - t0)));
    let px = L(A.x, B.x, S(0, 1, raw)), py = L(A.y, B.y, S(0, 1, raw));
    const ang = A.a.map((v, j) => { const lag = 0.22 * j / N; return L(v, B.a[j], S(lag, 0.78 + lag, raw)) * DEG; });
    const startle = bump(t, 3.55, 4.15); py += 0.24 * startle + 0.012 * sin(u * TAU * 9);
    let low = py; const pts = [[px, py]]; ang.forEach((a) => { px += LEN * cos(a); py += LEN * sin(a); pts.push([px, py]); low = min(low, py); });
    const up = max(0, 0.34 - low); pts.forEach((p) => { p[1] += up; });
    segs.forEach((g, j) => { g.position.set(pts[j][0], pts[j][1], (j % 2) * 0.075); g.rotation.z = ang[j]; });
    const e = pts[N]; head.position.set(e[0], e[1] + 0.03, 0.11); head.rotation.z = 0.12 * sin(u * TAU * 3) - 0.3 * env(t, 6.6, 7.0, 8.8, 9.0);
    const gx = kf(t, [[0, 0], [0.25, -1], [0.55, 1], [0.8, -1], [3.0, -1], [3.35, 0.4], [4.2, 0], [4.6, 1], [6.4, 1], [6.9, 1], [9.2, 1], [10, 0]]), shut = env(t, 6.6, 6.9, 8.9, 9.1);
    eyes.forEach((o) => { o.p.position.set(gx * 0.045, 0.02 * startle, 0.1); o.e.position.y = 0.21 - 0.075 * shut; o.e.scale.set(1 + 0.4 * startle, (1 + 0.4 * startle) * (1 - 0.82 * shut), 1 + 0.4 * startle); });
    dot.position.x = 0.07 * sin(u * TAU * 4);
    const b = S(3.5, 3.65, t) * (1 - S(4.0, 4.2, t)); bang.position.set(e[0] + 0.1, e[1] + 0.8, 0.3); bang.scale.setScalar(max(0.001, b)); bang.visible = b > 0.2;
    // planks go down as it stretches and come up as it pulls back; the right ones stay till the end
    planks.forEach((side, s) => side.forEach((g, j) => { const k = s ? S(5.4 + j * 0.25, 5.65 + j * 0.25, t) * (1 - S(9.2 + (2 - j) * 0.12, 9.45 + (2 - j) * 0.12, t)) : S(1.0 + j * 0.35, 1.25 + j * 0.35, t) * (1 - S(4.2 + (2 - j) * 0.3, 4.45 + (2 - j) * 0.3, t));
      g.scale.setScalar(max(0.001, k)); g.position.y = 0.13 + 0.35 * (1 - k); g.visible = k > 0.03; }));
    puffs.forEach((o, j) => { const at = 4.3 + j * 0.13, k = min(1, max(0, (t - at) / 0.5)); o.position.set(-1.1 + j * 0.16, 0.25 + 0.35 * k, 0.35); const v = sin(PI * k); o.scale.setScalar(max(0.001, v)); o.visible = v > 0.2; });
    // the button is pressed, the lamp lights, and nobody puts it out
    const on = S(2.2, 2.35, t) * (1 - S(9.3, 9.7, t)), stare = env(t, 6.6, 7.0, 8.9, 9.2);
    button.scale.y = 0.8 - 0.4 * env(t, 2.1, 2.2, 2.45, 2.6);
    lc.copy(C('#3a4058')).lerp(C('#ffc21f'), on); lamp.scale.setScalar(1 + 0.12 * on + 0.14 * stare * on); size(rays, on * (1 + 0.1 * sin(u * TAU * 24) + 0.15 * stare)); rays.visible = on > 0.1;
    // the sign turns over
    board_.rotation.y = PI * (S(3.0, 3.45, t) - S(9.35, 9.8, t));
    // the hooded one rises, looks up at the lamp, holds up its note, grins, sinks
    const rise = S(5.8, 6.6, t) * (1 - S(9.0, 9.55, t)); sn.position.y = -0.2 * (1 - rise); sn.scale.setScalar(max(0.001, rise)); sn.visible = rise > 0.02;
    const look = env(t, 6.6, 7.0, 7.8, 8.1); hood.rotation.set(-0.3 * look, -0.75 * look, 0.22 * look);
    spy.forEach((o) => { o.e.scale.setScalar(1 + 0.35 * look); o.p.position.set(-0.025 * look, 0.025 * look, 0.05); });
    const note = S(7.7, 8.0, t); size(pad, note); pad.visible = note > 0.03; size(mini, S(8.0, 8.35, t)); mini.visible = t > 8.02;
    grin.scale.y = 1; const g_ = S(8.2, 8.5, t); grin.visible = g_ > 0.03; grin.scale.setScalar(max(0.001, g_)); grin.position.set(0, 0, 0.31 * (1 - g_)); sh.position.y = 0.04 * sin(u * TAU * 7) + 0.06 * bump(t, 8.45, 8.75);
  } };
}
sketch('unbuilder-uarch', unbuilder, 1.94, 1.05, 0, 10);

// ---- shortcut tube: a springy coil that throws a result straight to whoever is waiting
function shortcut() {
  const { G, R } = stage(), N = 19, COIL = '#ff7ac8', COIL2 = '#ffd0ec';
  R.position.set(-0.08, 0, 0.05);
  const set = own(grp(R)); bx(set, '#3a4058', 3.3, 0.1, 0.9, 0, -0.05, 0);
  const rack = own(grp(R, 0.05, -0.1, -0.45)); bx(rack, '#6b5a48', 1.1, 0.9, 0.12, 0, 0.55, 0); for (const x of [-0.27, 0.27]) for (const y of [0.34, 0.76]) bx(rack, '#2a2230', 0.4, 0.3, 0.04, x, y, 0.07);
  const maker = own(grp(R, -1.25, 0, 0)); bx(maker, '#38a8d8', 0.66, 0.6, 0.6, 0, 0.3, 0); const chim = grp(maker, 0, 0.6, 0); add(chim, new THREE.CylinderGeometry(0.19, 0.16, 0.22, 12), '#c9cede', 0, 0.1, 0); const gear = grp(maker, 0, 0.3, 0.33); for (let i = 0; i < 4; i++) bx(gear, PALE, 0.34, 0.07, 0.05, 0, 0, 0).rotation.z = i * PI / 4;
  // the one waiting: a press with an empty cup, hammer drooping
  const wait = own(grp(R, 1.2, 0, 0)); bx(wait, '#6dbd5a', 0.7, 0.34, 0.6, 0, 0.17, 0); const cup = grp(wait, 0, 0.34, 0); for (const k of [-1, 1]) { bx(cup, PALE, 0.07, 0.24, 0.3, k * 0.19, 0.12, 0); } bx(cup, PALE, 0.44, 0.06, 0.34, 0, 0.02, 0);
  const wheel = grp(wait, 0.36, 0.42, 0.05); torus(wheel, '#ffd84a', 0.26, 0.055); for (let i = 0; i < 3; i++) bx(wheel, '#ffd84a', 0.5, 0.05, 0.05, 0, 0, 0).rotation.z = i * PI / 3;
  const flag = grp(wait, -0.3, 0.34, 0.2); rod(flag, '#c9cede', [0, 0, 0], [0, 0.5, 0], 0.025); bx(flag, '#ff5d6c', 0.24, 0.16, 0.03, -0.13, 0.42, 0);
  const coils = [...Array(N)].map((_, i) => { const g = grp(R); torus(g, i % 2 ? COIL : COIL2, 0.23, 0.036); return g; });
  const wires = coils.slice(1).map((_, i) => link(R, i % 2 ? COIL : COIL2, 0.024));
  const P0 = new THREE.Vector3(), P1 = new THREE.Vector3();
  const mouths = [0, 1].map((k) => { const g = grp(R); torus(g, '#c23a90', 0.29, 0.07); for (const x of [-0.13, 0.13]) { const e = grp(g, x, 0, 0); ball(e, PALE, 0.085, 0, -0.04, 0.34); ball(e, INK, 0.043, 0, -0.04, 0.42); rod(e, '#c23a90', [0, -0.04, 0.33], [0, 0, 0.24], 0.04); } return g; });
  const prize = own(grp(R)); ball(prize, '#fff4a0', 0.22, 0, 0, 0); torus(prize, '#ffb03a', 0.22, 0.035);
  const Z = new THREE.Vector3(0, 0, 1), tan = new THREE.Vector3();
  // the arch between its two mouths: feet a and b, height h
  const curve = (a, b, h, t) => [L(a[0], b[0], (1 - cos(PI * t)) / 2), L(a[1], b[1], t) + h * sin(PI * t), 0.08];
  return { G, tick(u) {
    // it sits small at the right, flips across end over end, stretches, then delivers and flips back
    const ax = kf(u, [[0, -0.1], [0.1, -0.1], [0.22, -1.25], [0.66, -1.25], [0.8, -0.1]]);
    const bxx = kf(u, [[0, 0.45], [0.22, 0.45], [0.32, 1.2], [0.62, 1.2], [0.72, 0.45]]);
    const h1 = bump(u, 0.1, 0.22), h2 = bump(u, 0.66, 0.8), ay = 0.22 + 0.93 * S(0.14, 0.24, u) * (1 - S(0.64, 0.72, u)) + 0.5 * h1 + 0.5 * h2, by = 0.22 + 0.93 * S(0.24, 0.33, u) * (1 - S(0.62, 0.72, u));
    const reach = env(u, 0.22, 0.33, 0.6, 0.7), hgt = L(0.72, 0.95, reach) + 0.08 * sin(u * TAU * 7) * (1 - reach) + 0.05 * sin(u * TAU * 14);
    const A = [ax, ay], B = [bxx, by];
    // where the ball is along the tube
    const t = kf(u, [[0.4, 0], [0.54, 1]]);
    coils.forEach((g, i) => { const k = (i + 0.5) / N, p = curve(A, B, hgt, k), q = curve(A, B, hgt, min(1, k + 0.01)), o = curve(A, B, hgt, max(0, k - 0.01)); tan.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]).normalize(); g.position.set(...p); g.quaternion.setFromUnitVectors(Z, tan); size(g, 1 + 0.42 * env(u, 0.39, 0.41, 0.53, 0.56) * max(0, 1 - Math.abs(k - t) * 7)); });
    wires.forEach((w, i) => { const a = coils[i], b = coils[i + 1], side = i % 2 ? 1 : -1; P0.set(0, side * 0.23 * a.scale.x, 0).applyQuaternion(a.quaternion).add(a.position); P1.set(0, side * 0.23 * b.scale.x, 0).applyQuaternion(b.quaternion).add(b.position); place(w, P0.toArray(), P1.toArray()); });
    mouths.forEach((g, i) => { const p = curve(A, B, hgt, i); g.position.set(p[0], p[1], p[2]); g.rotation.x = PI / 2 * 0; g.children[0].rotation.x = PI / 2; g.rotation.z = 0.08 * sin(u * TAU * 6 + i * 2); g.children.slice(1).forEach((e) => { e.scale.y = blink(u, 8, 0.06, 0.6, 0.88); e.position.y = 0.04 * S(0.3, 0.38, u) * (1 - S(0.54, 0.6, u)); }); });
    // the ball: popped up out of the maker, round the arch, down into the cup
    let p, s = S(0.33, 0.37, u) * (1 - S(0.9, 0.97, u));
    if (u < 0.4) p = [-1.25, L(0.7, ay, S(0.34, 0.4, u)), 0.08]; else if (u < 0.54) p = curve(A, B, hgt, t); else p = [1.2, L(by, 0.54, S(0.54, 0.6, u)), 0.08];
    prize.position.set(...p); size(prize, s);
    chim.scale.y = 1 - 0.3 * bump(u, 0.3, 0.36) + 0.35 * bump(u, 0.36, 0.42); gear.rotation.z = -TAU * kf(u, [[0, 0], [0.34, 1.5], [1, 2]]);
    const go = S(0.6, 0.66, u) * (1 - S(0.9, 0.98, u));
    wheel.rotation.z = -TAU * 8 * S(0.6, 0.96, u); wheel.scale.setScalar(1 + 0.12 * go * sin(u * TAU * 20));
    flag.rotation.z = L(1.35 + 0.08 * sin(u * TAU * 12), 0, go) ; wait.scale.y = 1 + 0.02 * sin(u * TAU * 9) - 0.08 * bump(u, 0.58, 0.64);
  } };
}
sketch('shortcut-tube-uarch', shortcut, 1.55, 1.05, 0, 8);

// ---- fever: a heat that comes and sits on whatever is working hardest
function fever() {
  const { G, R } = stage();
  const set = own(grp(R)); bx(set, '#2d3a58', 3.4, 0.12, 1.0, 0, -0.06, 0);
  // the machine: a flywheel and two pistons
  const M = own(grp(R, 0.2, 0, 0)); const boxm = bx(M, '#4f7fa8', 1.0, 0.62, 0.6, 0, 0.31, 0), mcol = own_m(boxm);
  const wheel = grp(M, 0, 0.42, 0.36); torus(wheel, PALE, 0.36, 0.06); for (let i = 0; i < 2; i++) bx(wheel, PALE, 0.7, 0.07, 0.05, 0, 0, 0).rotation.z = i * PI / 2; ball(wheel, '#ff5d8f', 0.09, 0.36, 0, 0.04);
  const pist = [-0.28, 0.28].map((x) => { const g = grp(M, x, 0.62, 0); rod(g, '#c9cede', [0, -0.1, 0], [0, 0.22, 0], 0.05); bx(g, '#c9cede', 0.26, 0.1, 0.26, 0, 0.24, 0); return g; });
  const small = [-1.3, 1.35].map((x) => { const g = own(grp(R, x, 0, -0.1)); bx(g, '#3c5c80', 0.5, 0.36, 0.4, 0, 0.18, 0); const w = grp(g, 0, 0.24, 0.23); torus(w, '#c9cede', 0.17, 0.035); bx(w, '#c9cede', 0.32, 0.05, 0.04, 0, 0, 0); return w; });
  // the haze
  const H = own(grp(R)); const rings = [[0.34, 0.62], [0.55, 0.4], [0.68, 0.16], [0.74, -0.08]].map(([r, y], i) => { const g = grp(H, 0, y, 0); const o = torus(g, ['#ffd84a', '#ffb03a', '#ff7a3a', '#ff4f55'][i], r, 0.075 - i * 0.004); o.rotation.x = PI / 2; return g; });
  const crown = ball(H, '#ffd84a', 0.26, 0, 0.72, 0, 1.2, 0.8, 1);
  const waves = [-0.34, 0, 0.34].map((x, i) => { const g = grp(H, x, 0.95 - Math.abs(x) * 0.4, 0); tube(g, ['#ffb03a', '#ffd84a', '#ffb03a'][i], [[0, 0, 0], [0.1, 0.11, 0], [-0.08, 0.23, 0], [0.09, 0.36, 0], [0, 0.46, 0]], 0.045); return g; });
  const coals = [-1, 1].map((k) => { const g = grp(H, k * 0.21, 0.34, 0.55); ball(g, '#fffbe8', 0.14, 0, 0, 0); const p = ball(g, INK, 0.062, 0, 0, 0.12); return { g, p }; });
  const sweat = [...Array(5)].map(() => { const g = own(grp(R)); ball(g, '#9fe6ff', 0.07, 0, 0, 0, 0.8, 1.4, 0.8); return g; });
  // the wheel's speed over the loop, summed so it lands on a whole number of turns
  const speed = (u) => kf(u, [[0, 0.8], [0.34, 4.2], [0.47, 4.4], [0.58, 0.45], [0.74, 0.35], [0.9, 1.6], [1, 0.8]]);
  const T = [0]; for (let i = 1; i <= 800; i++) T.push(T[i - 1] + speed((i - 0.5) / 800));
  const turns = Math.round(T[800] / 800 * 8), ang = (u) => { const v = u * 800, i = min(799, floor(v)); return (T[i] + (T[i + 1] - T[i]) * (v - i)) / T[800] * turns * TAU; };
  return { G, tick(u) {
    const a = ang(u); wheel.rotation.z = -a;
    pist.forEach((p, i) => { p.position.y = 0.62 + 0.14 * sin(a * 2 + i * PI) * 0.5 + 0.07; });
    const hot = kf(u, [[0, 0], [0.16, 0.1], [0.45, 1], [0.6, 0.8], [0.76, 0.1], [1, 0]]);
    mcol.copy(C('#4f7fa8')).lerp(C('#ff5a3a'), hot);
    M.position.x = 0.2 + 0.025 * sin(a * 3) * env(u, 0.2, 0.34, 0.47, 0.54); M.scale.y = 1 - 0.1 * env(u, 0.46, 0.52, 0.72, 0.8) - 0.06 * bump(u, 0.47, 0.56);
    small.forEach((w, i) => { w.rotation.z = -u * TAU * (2 + i); });
    // drifts over, looks, drops on it, lifts away
    const x = kf(u, [[0, -0.95], [0.16, -0.95], [0.36, 0.2], [0.8, 0.2], [1, -0.95]]);
    const y = kf(u, [[0, 1.3], [0.3, 1.3], [0.39, 1.4], [0.5, 0.78], [0.54, 0.86], [0.74, 0.82], [0.86, 1.34], [1, 1.3]]) + 0.04 * sin(u * TAU * 6);
    const thick = kf(u, [[0, 0.62], [0.16, 0.66], [0.4, 1.05], [0.72, 1.05], [0.86, 0.5], [1, 0.62]]);
    H.position.set(x, y, 0); H.scale.setScalar(thick);
    const sq = bump(u, 0.47, 0.58); H.scale.x *= 1 + 0.2 * sq; H.scale.y *= 1 - 0.18 * sq;
    rings.forEach((g, i) => { g.scale.setScalar(1 + 0.08 * sin(u * TAU * 16 - i * 1.1)); g.rotation.z = 0.07 * sin(u * TAU * 5 + i); g.position.x = 0.05 * sin(u * TAU * 7 + i * 1.7); });
    waves.forEach((g, i) => { g.scale.y = 0.85 + 0.25 * sin(u * TAU * 11 + i * 2) + 0.2 * env(u, 0.45, 0.52, 0.72, 0.8); g.rotation.z = 0.16 * sin(u * TAU * 7 + i * 2); });
    coals.forEach((c, i) => { c.p.position.set(0.06 * env(u, 0.05, 0.12, 0.34, 0.4), -0.05 * env(u, 0.3, 0.38, 0.5, 0.56), 0.12); c.g.scale.y = min(blink(u, 8, 0.08, 0.9), 1 - 0.8 * env(u, 0.54, 0.6, 0.7, 0.76)); });
    crown.scale.y = 0.8 + 0.1 * sin(u * TAU * 9);
    sweat.forEach((s, i) => { const k = ((u * 16 + i / 5) % 1), on = env(u, 0.2, 0.3, 0.46, 0.5); s.position.set(0.2 + (i % 2 ? 1 : -1) * (0.55 + 0.4 * k), 0.85 + 0.35 * sin(PI * k) - 0.3 * k + 0.06 * i, 0.3); size(s, on * sin(PI * k)); });
  } };
}
sketch('fever-haze-uarch', fever, 1.75, 1.3, 0, 8);

// ---- the logic-gate layer is seen from above: a board that faces the eye, x across, z down the picture, y out of the board
const board = () => { const G = new THREE.Group(), R = grp(G, 0, 1.2, 0); R.rotation.x = PI / 2; const slab = own(grp(R)); bx(slab, '#1b2c52', 3.4, 0.1, 2.65, 0, -0.07, 0); return { G, R }; };
const path = (pts) => { const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), T = len.reduce((a, b) => a + b, 0); return (k) => { let d = min(1, max(0, k)) * T, i = 0; while (i < len.length - 1 && d > len[i]) d -= len[i++]; const f = len[i] ? d / len[i] : 0; return [L(pts[i][0], pts[i + 1][0], f), L(pts[i][1], pts[i + 1][1], f)]; }; };
const wire = (p, c, pts, r = 0.05) => pts.slice(1).forEach((q, i) => { rod(p, c, [pts[i][0], 0.01, pts[i][1]], [q[0], 0.01, q[1]], r); ball(p, c, r, q[0], 0.01, q[1]); });

// ---- glitch: a spark that lives only while two messages disagree
function glitch() {
  const { G, R } = board(), W = own(grp(R));
  const src = [-1.55, 0.55], SHORT = [src, [0.15, 0.55], [0.35, 0.55]], LONG = [src, [-1.55, -0.95], [-1.0, -0.95], [-1.0, -0.15], [-0.45, -0.15], [-0.45, -0.95], [0.05, -0.95], [0.05, 0.15], [0.35, 0.15]];
  wire(W, '#5f86c8', SHORT); wire(W, '#5f86c8', LONG); ball(W, '#c9cede', 0.16, src[0], 0.02, src[1]);
  // the gate: a blunt D
  const gate = grp(R, 0.35, 0, 0.35); own(gate); bx(gate, '#9fb8e8', 0.34, 0.16, 0.66, 0.17, 0.05, 0); add(gate, new THREE.CylinderGeometry(0.33, 0.33, 0.16, 24), '#9fb8e8', 0.34, 0.05, 0);
  wire(W, '#5f86c8', [[1.0, 0.35], [1.45, 0.35]]); const lampB = ball(W, '#2c3f6a', 0.2, 1.5, 0.05, 0.35), lc = own_m(lampB);
  const beads = [0, 1].map(() => { const o = own(grp(R)); ball(o, '#fff4a0', 0.14, 0, 0, 0); torus(o, '#ffb03a', 0.16, 0.025).rotation.x = PI / 2; return o; });
  // the zigzag: a jagged rod from the gate's nose up into the board, with one eye at its end
  const BASE = [[0, 0], [0.4, -0.3], [-0.02, -0.5], [0.52, -0.82], [0.08, -1.0], [0.42, -1.3]];
  const segs = BASE.slice(1).map(() => link(R, '#ff5de0', 0.085)), knots = BASE.map(() => ball(R, '#ff5de0', 0.1, 0, 0, 0));
  const head = grp(R); ball(head, '#ff5de0', 0.23, 0, 0, 0); ball(head, PALE, 0.15, 0, 0.14, 0); const pup = ball(head, INK, 0.072, 0, 0.28, 0);
  const point = add(R, new THREE.ConeGeometry(0.15, 0.42, 4), '#ff5de0');
  const flag = grp(R); rod(flag, PALE, [0, 0, 0], [-0.55, 0, -0.1], 0.03); bx(flag, '#ff3b4e', 0.42, 0.06, 0.34, -0.68, 0, -0.12); for (const k of [-1, 1]) bx(flag, PALE, 0.34, 0.03, 0.06, -0.68, 0.05, -0.12).rotation.y = k * 0.65;
  const fast = path(SHORT), slow = path(LONG);
  return { G, tick(u) {
    const a = fast(S(0.08, 0.24, u)), b = slow(kf(u, [[0.08, 0], [0.66, 1]]));
    const vanishA = S(0.23, 0.29, u), vanishB = S(0.65, 0.69, u);
    beads[0].position.set(a[0], 0.14, a[1]); size(beads[0], S(0.01, 0.08, u) * (1 - vanishA));
    beads[1].position.set(b[0], 0.14, b[1]); size(beads[1], S(0.01, 0.08, u) * (1 - vanishB));
    const g = kf(u, [[0.24, 0], [0.31, 1.15], [0.35, 1], [0.64, 1], [0.66, 1.12], [0.7, 0]]);
    const shake = env(u, 0.3, 0.33, 0.62, 0.66), origin = [1.0, 0.3];
    const pts = BASE.map((p, i) => [origin[0] + p[0] * g * 0.75 + 0.07 * sin(u * TAU * 22 + i * 2) * shake * min(1, i) + 0.12 * g * sin(u * TAU * 3) * i / 5, origin[1] + p[1] * g]);
    pts.forEach((p, i) => { knots[i].position.set(p[0], 0.18, p[1]); size(knots[i], S(0, 0.2, g)); if (i) { place(segs[i - 1], [pts[i - 1][0], 0.18, pts[i - 1][1]], [p[0], 0.18, p[1]]); segs[i - 1].scale.x = segs[i - 1].scale.z = max(0.001, S(0, 0.2, g)); } });
    const e = pts[3]; head.position.set(e[0], 0.2, e[1]); size(head, S(0, 0.3, g));
    const t0 = pts[4], t1 = pts[5]; VA.set(t1[0] - t0[0], 0, t1[1] - t0[1]).normalize(); point.position.set(t1[0] + VA.x * 0.12, 0.18, t1[1] + VA.z * 0.12); point.quaternion.setFromUnitVectors(UP, VA); size(point, S(0, 0.2, g));
    pup.position.set(kf(u, [[0.3, 0], [0.37, -0.07], [0.45, -0.07], [0.5, 0.07], [0.55, -0.07], [0.64, -0.07], [0.68, 0]]), 0.28, 0.02 * sin(u * TAU * 6)); pup.scale.z = blink(u, 7, 0.42);
    flag.position.set(pts[2][0], 0.2, pts[2][1]); size(flag, g); flag.rotation.y = 0.35 * sin(u * TAU * 14) * shake;
    lc.copy(C('#2c3f6a')).lerp(C('#ff3b4e'), env(u, 0.27, 0.32, 0.64, 0.7)).lerp(C('#8affc8'), env(u, 0.7, 0.75, 0.9, 0.98)); lampB.scale.setScalar(1 + 0.2 * bump(u, 0.68, 0.8) + 0.04 * sin(u * TAU * 7));
    gate.scale.setScalar(1 + 0.14 * bump(u, 0.23, 0.31) + 0.18 * bump(u, 0.65, 0.73) + 0.015 * sin(u * TAU * 7));
  } };
}
sketch('glitch-spike-rtl', glitch, 1.52, 1.2, 1, 7);

// ---- never-settles: three two-faced tiles in a hoop, each must differ from the one before
function never() {
  const { G } = stage(), R = G.children[0]; R.rotation.y = 0;
  const LIGHT = '#f4f0d8', DARK = '#3448a8', CALM = '#63d8ff', ANG = '#ff3b4e';
  const set = own(grp(R)); bx(set, '#3e5a92', 1.2, 0.09, 0.5, 0, 0.045, 0);
  const CY = 1.18, Rr = 0.98, W = grp(R), spin = grp(W, 0, CY, 0);
  torus(spin, CALM, Rr, 0.055);
  const P = [0, 1, 2].map((i) => { const a = PI / 2 - i * TAU / 3; return [cos(a) * 0.6, sin(a) * 0.6]; });
  const tiles = P.map(([x, y], i) => { const g = grp(spin, x, y, 0.04); const a = PI / 2 - i * TAU / 3; rod(spin, CALM, [x, y, 0], [cos(a) * Rr, sin(a) * Rr, 0], 0.05);
    const f = grp(g); const faces = [1, -1].map((side) => { const h = grp(f); h.rotation.y = side > 0 ? 0 : PI; const col = side > 0 ? LIGHT : DARK, ink = side > 0 ? INK : '#ffffff'; bx(h, col, 0.54, 0.5, 0.05, 0, 0, 0.026);
      for (const s of [-1, 1]) ball(h, ink, 0.055, s * 0.11, 0.05, 0.06, 1, 1.2, 0.4);
      const brows = [-1, 1].map((s) => bx(h, ink, 0.14, 0.035, 0.02, s * 0.11, 0.155, 0.065)), lips = [-1, 1].map((s) => bx(h, ink, 0.11, 0.04, 0.02, s * 0.048, -0.11, 0.065)); return { brows, lips }; });
    return { g, f, faces, x, y }; });
  // the link between each pair: calm and thin, or red, thick and buzzing when both show the same face
  const links = [0, 1, 2].map((i) => { const a = P[i], b = P[(i + 1) % 3], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, len = Math.hypot(mx, my), nx = mx / len, ny = my / len;
    const bar = link(spin, CALM, 0.05); bar.material = bar.material.clone(); place(bar, [a[0], a[1], -0.1], [b[0], b[1], -0.1]);
    const buzz = own(grp(spin, mx + nx * 0.2, my + ny * 0.2, 0.14)); buzz.rotation.z = Math.atan2(ny, nx) - PI / 2;
    for (const s of [-1, 0, 1]) tube(buzz, '#ffd84a', [[s * 0.22 - 0.05, 0.0, 0], [s * 0.22 + 0.04, 0.09, 0], [s * 0.22 - 0.04, 0.17, 0], [s * 0.22 + 0.05, 0.27, 0]].map(([x, y, z]) => [x + s * y * 0.4, y, z]), 0.035);
    const glow = ball(spin, ANG, 0.17, mx, my, -0.1, 1, 1, 0.5); return { bar, buzz, glow, a, b }; });
  const calm = new THREE.Color(CALM), ang = new THREE.Color(ANG);
  return { G, tick(u) {
    // six ticks a round; in each, the tile ahead of the clash flips, and the clash moves one pair on
    const t = u * 6, n = floor(t), f = t - n, k = S(0.5, 0.86, f);
    const flips = (i) => floor((n + 2 - i) / 3) + (n % 3 === i ? k : 0);
    const clashNow = (n + 2) % 3, next = n % 3; // the pair (i, i+1) that matches: tiles clashNow and clashNow + 1
    const hot = [0, 1, 2].map((i) => (i === clashNow ? 1 - k : 0) + (i === next ? k : 0));
    const sway = (m) => (m % 2 ? 1 : -1) * 0.14;
    spin.rotation.z = L(sway(n), sway(n + 1), S(0.56, 0.8, f)) - 0.035 * sway(n + 1) / 0.14 * bump(f, 0.8, 0.97);
    W.position.y = 0.02 * bump(f, 0.6, 0.9);
    tiles.forEach((c, i) => {
      const cross = max(hot[i], hot[(i + 2) % 3]);
      c.f.rotation.y = PI * ((flips(i) % 2) + (i === 1 ? 0 : 0));
      const shake = cross * (1 - (n % 3 === i ? bump(f, 0.45, 0.92) : 0));
      c.g.position.set(c.x + 0.022 * shake * sin(u * TAU * 71 + i * 2), c.y + 0.016 * shake * sin(u * TAU * 89 + i), 0.04 + (n % 3 === i ? 0.02 * bump(f, 0.48, 0.9) : 0));
      c.g.scale.setScalar(1 + (n % 3 === i ? 0.14 * bump(f, 0.35, 0.95) : 0));
      for (const face of c.faces) { face.brows.forEach((o, j) => { o.rotation.z = (j ? 1 : -1) * 0.55 * cross; }); face.lips.forEach((o, j) => { o.rotation.z = (j ? 1 : -1) * L(0.45, -0.55, cross); }); }
    });
    links.forEach((l, i) => { const h = hot[i]; l.bar.material.color.copy(calm).lerp(ang, h); l.bar.scale.x = l.bar.scale.z = 1 + 1.1 * h;
      const pulse = 1 + 0.22 * sin(u * TAU * 48); l.buzz.scale.setScalar(max(0.001, h * pulse)); l.buzz.visible = h > 0.15; l.glow.scale.set(max(0.001, h * pulse), max(0.001, h * pulse), max(0.001, 0.5 * h)); l.glow.visible = h > 0.1; });
  } };
}
sketch('three-no-wheel-rtl', never, 1.3, 1.14, 1, 6);

// ---- unknown: a blot with an X in it that spreads from the one square nobody set
function unknown() {
  const { G, R } = board(), XS = [-1.2, -0.4, 0.4, 1.2], ZS = [-0.82, 0, 0.82];
  const tiles = [];
  ZS.forEach((z, r) => XS.forEach((x, c) => { const g = own(grp(R, x, 0, z)); const b = bx(g, '#3fa9d8', 0.64, 0.1, 0.64, 0, 0.02, 0), col = own_m(b); const bit = grp(g, 0, 0.08, 0); const one = (r + c * 2 + r * c) % 3 === 0; if (one) bx(bit, PALE, 0.1, 0.04, 0.36, 0, 0, 0); else torus(bit, PALE, 0.15, 0.045).rotation.x = PI / 2;
    // reached in order of distance from the unset square (left, middle)
    const d = Math.hypot(c, (r - 1) * 1.1); tiles.push({ g, col, bit, d, x, z, unset: c === 0 && r === 1 }); }));
  const blot = own(grp(R)); const lobes = [...Array(14)].map((_, i) => ({ o: ball(blot, i % 3 ? '#241238' : '#3a1c58', 0.3, 0, 0, 0, 1, 0.3, 1), a: i * 2.4, k: i / 14 }));
  const face = own(grp(R)); for (const s of [-1, 1]) { const b = bx(face, '#ff5de0', 0.86, 0.12, 0.15, 0, 0, 0); b.rotation.y = s * PI / 4; for (const e of [-1, 1]) ball(face, '#ff5de0', 0.1, cos(s * PI / 4) * 0.43 * e, 0, -sin(s * PI / 4) * 0.43 * e, 1, 0.6, 1); }
  const bar = own(grp(R)); bx(bar, '#fff8c0', 0.16, 0.14, 2.75, 0, 0.42, 0); for (const z of [-1.3, 1.3]) bx(bar, '#8affc8', 0.24, 0.5, 0.14, 0, 0.2, z); for (let i = 0; i < 9; i++) rod(bar, '#8affc8', [-0.08, 0.42, -1.2 + i * 0.3], [-0.34, 0.42, -1.2 + i * 0.3], 0.022, 0.004);
  return { G, tick(u) {
    const sweep = S(0.68, 0.88, u), bxp = L(-1.55, 1.55, sweep);
    bar.position.x = bxp; size(bar, env(u, 0.66, 0.69, 0.87, 0.9));
    const front = kf(u, [[0.08, 0], [0.2, 0.7], [0.27, 0.7], [0.36, 1.6], [0.42, 1.6], [0.52, 2.5], [0.57, 2.5], [0.66, 3.6]]);
    tiles.forEach((t) => { const hit = S(t.d - 0.15, t.d + 0.45, front) * (t.unset ? 1 : S(0.08, 0.16, u)), clean = t.unset ? 0 : S(t.x - 0.3, t.x + 0.3, bxp);
      const k = hit * (1 - clean); t.col.copy(C('#3fa9d8')).lerp(C('#6b6480'), k); size(t.bit, 1 - k); t.g.position.y = 0.04 * bump(front, t.d - 0.3, t.d + 0.6);
      if (t.unset) { const again = S(0.93, 0.99, u); t.col.copy(C('#1a1430')); size(t.bit, 0.001); t.g.scale.setScalar(1 + 0.12 * bump(u, 0.02, 0.1) + 0.0 * again); } });
    // the blot: lobes reaching from the unset square, shrinking ahead of the bright bar
    lobes.forEach((l) => { const reach = front * 0.68 * (0.35 + 0.65 * l.k), x = XS[0] + min(2.3, max(-0.25, cos(l.a) * reach * 1.0 + reach * 0.45)), z = sin(l.a) * min(1.0, reach * 0.8); const eaten = S(x - 0.45, x + 0.1, bxp);
      l.o.position.set(x, 0.1 + 0.004 * (l.a % 3), z); const s = max(0.001, (0.55 + 0.6 * S(0.1, 0.8, front) * (1 - l.k * 0.5)) * S(0, 0.25, front - l.k) * (1 - eaten) * (1 + 0.1 * sin(u * TAU * 7 + l.a))); l.o.scale.set(s, 0.3 * s, s); });
    const fx = kf(u, [[0, XS[0]], [0.14, XS[0]], [0.26, -0.8], [0.3, -0.8], [0.4, -0.3], [0.46, -0.3], [0.55, 0.15], [0.66, 0.45], [0.73, 0.45], [0.8, 1.35], [0.84, 1.5], [0.9, XS[0]]]);
    const born = kf(u, [[0, 0.45], [0.1, 0.55], [0.3, 0.9], [0.55, 1.2], [0.74, 1.2], [0.8, 0.85], [0.84, 0]]) + 0.45 * S(0.92, 1, u);
    face.position.set(u > 0.86 ? XS[0] : fx, 0.3, 0); size(face, born);
    face.rotation.y = kf(u, [[0, 0], [0.12, 0], [0.18, -0.45], [0.26, 0.1], [0.34, -0.45], [0.42, 0.1], [0.5, -0.45], [0.58, 0], [0.7, 0], [0.73, 0.5], [0.84, 3.5], [0.92, TAU], [1, TAU]]);
    const lean = bump(u, 0.12, 0.2) + bump(u, 0.28, 0.36) + bump(u, 0.44, 0.52); face.position.x += 0.14 * lean; face.position.x += 0.18 * env(u, 0.7, 0.73, 0.77, 0.8);
  } };
}
sketch('unknown-stain-rtl', unknown, 1.52, 1.2, 1, 8);

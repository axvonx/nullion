// Set d2: jit and runtime critters with a symbol added. Each block is one source's helpers and its critters, copied, then the symbol drawn on top.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face as front, outline, zed, bang, lock, star, pop, show, burst } from '../lib/signs.js';

{ // from c1
// Set c1: jit, runtime, libraries, linker. Simpler versions and new small critters.

const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o.material; };
const prism = (pts, d) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth: d, bevelEnabled: false });
/** shut for a moment round each time given */
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.018));
/** an eye looking along +z */
const eye = (p, x, y, z, r = 0.1) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.45, 1, 1, 0.6); return { e, q }; };


function moth() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.35;
  const M = grp(R), wingM = [], bodyM = [];
  const tint = (o, list) => { const mt = own(o); list.push(mt); return o; };
  for (const [y, r, sy] of [[0, 0.21, 1.25], [-0.21, 0.15, 1.1]]) tint(ball(M, '#9a9aae', r, 0, y, 0, 1, sy, 1), bodyM);
  tint(ball(M, '#9a9aae', 0.2, 0, 0.29, 0.03), bodyM);
  const eyes = [-1, 1].map((s) => eye(M, s * 0.1, 0.31, 0.2, 0.085));
  const ant = [-1, 1].map((s) => { const g = grp(M, s * 0.07, 0.44, 0); tube(g, '#d8d4c0', [[0, 0, 0], [s * 0.08, 0.17, 0], [s * 0.2, 0.25, 0]], 0.025); ball(g, '#d8d4c0', 0.055, s * 0.2, 0.25, 0); return g; });
  const wings = [-1, 1].map((s) => { const g = grp(M, s * 0.1, 0.02, -0.05), w = grp(g); w.scale.x = s;
    tint(add(w, prism([[0, 0.12], [0.8, 0.5], [0.66, -0.06], [0.05, -0.08]], 0.05), '#b4b4c6'), wingM);
    tint(add(w, prism([[0.02, -0.06], [0.52, -0.14], [0.36, -0.44]], 0.045), '#b4b4c6'), wingM);
    ball(w, PALE, 0.085, 0.49, 0.2, 0.05, 1, 1, 0.3); return { g, s }; });
  const feet = [-1, 1].map((s) => rod(M, '#5a5468', [s * 0.07, -0.3, 0.06], [s * 0.15, -0.43, 0.12], 0.028));
  const cold = [new THREE.Color('#9a9aae'), new THREE.Color('#b4b4c6')], hot = [new THREE.Color('#e8702a'), new THREE.Color('#ffb030')];
  return { G, tick(u) {
    const t = u * 8;
    const heat = S(0.9, 3.0, t) * (1 - S(5.7, 7.4, t));
    bodyM.forEach((q) => q.color.copy(cold[0]).lerp(hot[0], heat)); wingM.forEach((q) => q.color.copy(cold[1]).lerp(hot[1], heat));
    const shiver = env(t, 0.6, 1.2, 2.7, 3.0), fly = env(t, 3.0, 3.35, 5.4, 5.85);
    const a = S(3.2, 5.6, t) * TAU;
    const x = sin(a) * 0.48 * fly, y = 0.43 + fly * (0.42 + 0.17 * (1 - cos(a))) + 0.012 * sin(u * TAU * 6);
    M.position.set(x + 0.012 * shiver * sin(t * 55), y - 0.04 * bump(t, 2.8, 3.1) - 0.04 * bump(t, 5.75, 6.05), 0);
    M.rotation.z = -0.3 * cos(a) * fly;
    const flap = sin(t * TAU * 4);
    wings.forEach(({ g, s }) => { g.rotation.y = -s * (0.18 + 0.75 * fly * flap + 0.16 * shiver * sin(t * TAU * 6)); g.rotation.z = s * (-0.35 * (1 - heat) * (1 - fly) + 0.06 * shiver * sin(t * 40)); });
    ant.forEach((g, i) => { g.rotation.z = (i ? -1 : 1) * (0.35 * (1 - heat) - 0.1) + 0.1 * sin(u * TAU * 5 + i) + 0.25 * fly * cos(a) * 0.5; });
    eyes.forEach(({ e, q }) => { q.position.set(0.02 * cos(a) * fly, 0, 0.038); e.scale.y = blink(u, 0.05, 0.93) * (1 - 0.55 * (1 - S(0.3, 1.2, t) * (1 - S(6.2, 7.4, t)))); });
  } };
}

function skater() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.08;
  const BODY = '#e8843a', DARK = '#3a3452';
  const B = grp(R), U = grp(B);
  bx(U, BODY, 0.6, 0.54, 0.46, 0, 0.27, 0); bx(U, DARK, 0.46, 0.2, 0.04, 0.05, 0.34, 0.235);
  const visor = bx(U, '#7ff0ff', 0.14, 0.1, 0.03, 0.12, 0.34, 0.255);
  const ant = grp(U, -0.08, 0.54, 0); rod(ant, PALE, [0, 0, 0], [0, 0.2, 0], 0.025); ball(ant, '#ffe060', 0.075, 0, 0.23, 0);
  const feet = [-1, 1].map(() => { const g = grp(R); ball(g, DARK, 0.12, 0, 0, 0, 1.4, 0.65, 1.1); return g; });
  const legs = [-1, 1].map(() => link(R, DARK, 0.05));
  const skates = [-1, 1].map(() => { const g = free(grp(R)); bx(g, '#7ff0ff', 0.36, 0.07, 0.2, 0, 0.17, 0); bx(g, '#7ff0ff', 0.05, 0.12, 0.2, -0.17, 0.24, 0); const w = [-1, 1].map((s) => { const q = grp(g, s * 0.12, 0.075, 0); ring(q, PALE, 0.048, 0.03, 0, 0, 0.09); ring(q, PALE, 0.048, 0.03, 0, 0, -0.09); bx(q, PALE, 0.1, 0.025, 0.2, 0, 0, 0); return q; }); return { g, w }; });
  const rock = free(grp(R)); ball(rock, '#8d94ad', 0.11, 0, 0.07, 0, 1.2, 0.8, 1); ball(rock, '#b8bfd4', 0.04, -0.04, 0.12, 0.07);
  return { G, parts: { B }, tick(u) {
    // two halves of 5 s, the second the mirror of the first; the pebble sits still in the middle
    const half = u < 0.5 ? 0 : 1, dir = half ? -1 : 1, t = u * 10 - half * 5;
    const x = dir * kf(t, [[0, -1.02], [0.15, -1.02], [1.2, -0.64], [1.75, -0.64], [3.35, 0.64], [3.9, 0.64], [4.8, 1.02], [5, 1.02]]);
    const skx = dir * kf(t, [[0, -1.02], [0.15, -1.02], [1.2, -0.64], [1.95, -0.64], [3.0, 0.64], [3.9, 0.64], [4.8, 1.02], [5, 1.02]]);
    const z = 0.48 * S(1.3, 1.75, t) * (1 - S(3.4, 3.85, t));
    const skz = -0.4 * S(1.5, 1.95, t) * (1 - S(3.0, 3.4, t));
    const on = 1 - S(1.3, 1.7, t) * (1 - S(3.45, 3.85, t));
    const hopUp = bump(t, 1.2, 1.8) + bump(t, 3.35, 3.95);
    const tip = env(t, 1.75, 1.95, 3.15, 3.35);
    const glide = env(t, 0.15, 0.45, 0.9, 1.2) + env(t, 3.95, 4.2, 4.5, 4.8);
    B.position.set(x, 0.3 + 0.19 * on + 0.36 * hopUp + 0.06 * tip * Math.abs(sin(t * TAU * 2)), z);
    U.rotation.z = -0.2 * glide * dir + 0.09 * tip * sin(t * TAU * 2) - 0.12 * dir * bump(t, 0.95, 1.35);
    U.scale.y = 1 - 0.08 * bump(t, 1.05, 1.3) - 0.08 * bump(t, 3.85, 4.1) + 0.012 * sin(u * TAU * 11);
    feet.forEach((o, i) => { const s = i ? 1 : -1, step = max(0, s * sin(t * TAU * 2)) * tip; o.position.set(x + s * 0.19, 0.08 + 0.21 * on + 0.45 * hopUp + 0.2 * step, z + 0.03); place(legs[i], [o.position.x, o.position.y + 0.04, o.position.z], [x + s * 0.17, B.position.y + 0.04, z]); });
    skates.forEach(({ g, w }, i) => { g.position.set(skx + (i ? 1 : -1) * 0.19, 0, skz + 0.03); w.forEach((q) => { q.rotation.z = -skx / 0.075; }); });
    visor.position.x = 0.12 * dir * (1 - 2 * S(4.6, 5, t)); visor.scale.y = blink(u, 0.03, 0.46, 0.55) * (1 + 0.6 * bump(t, 0.9, 1.5));
    ant.rotation.z = 0.35 * glide * dir + 0.2 * sin(t * 11) * (tip + hopUp);
  } };
}

function roller() {
  const G = new THREE.Group(), R = grp(G);
  const IRON = '#7d86a8';
  const RAD = 0.68;
  const bed = free(grp(R)); add(bed, new THREE.CylinderGeometry(1.0, 1.0, 0.07, 32), '#584a66', 0, -0.045, 0);
  const groove = add(bed, new THREE.TorusGeometry(RAD, 0.085, 8, 48), '#2c2438', 0, -0.005, 0); groove.rotation.x = PI / 2; groove.scale.z = 0.35; const gm = own(groove);
  const C = grp(R), B = grp(C);
  ball(B, IRON, 0.36, 0, 0.48, 0); ball(B, '#b8c0dc', 0.09, -0.14, 0.72, 0.18);
  const eyes = [-1, 1].map((s) => eye(B, s * 0.13, 0.54, 0.335, 0.11));
  const feet = [-1, 1].map((s) => ball(C, '#e0a050', 0.13, s * 0.2, 0.095, 0.08, 1, 0.75, 1.5));
  const cold = new THREE.Color('#2c2438'), hot = new THREE.Color('#ffa028');
  return { G, parts: { C }, tick(u) {
    const k = min(1, max(0, (u - 0.06) / 0.66)), f = k < 0.8 ? k * k / 0.8 : 1 - (1 - k) ** 2 / 0.2;
    const a = f * TAU * 3 + PI / 2 * 0;
    const speed = k < 0.8 ? k / 0.8 : (1 - k) / 0.2;
    C.position.set(sin(a) * RAD, 0, cos(a) * RAD);
    // faces the way it runs; turns to us to nap
    const run = env(u, 0.05, 0.14, 0.68, 0.74);
    let want = a + PI / 2; want -= TAU * Math.round(want / TAU);
    C.rotation.y = 0.45 + (want - 0.45) * run * (cos(a) > -2 ? 1 : 1);
    C.rotation.y = 0.45 * (1 - run) + (a + PI * 0.32) * run;
    if (u > 0.4) C.rotation.y = 0.45 * (1 - run) + (a - TAU * 3 + PI * 0.32) * run;
    const step = a * 4.5, nap = S(0.72, 0.8, u) * (1 - S(0.94, 0.99, u));
    feet.forEach((o, i) => { o.position.y = 0.095 + 0.13 * max(0, sin(step + i * PI)) * run; });
    B.position.y = 0.022 * Math.abs(sin(step)) * run - 0.07 * nap + 0.025 * sin(u * TAU * 12) * nap;
    B.rotation.z = -0.22 * speed * run + 0.1 * nap; B.rotation.x = 0.08 * speed * run;
    feet.forEach((o, i) => { o.position.x = (i ? 1 : -1) * 0.19 - sin(B.rotation.z) * 0.32; o.position.z = 0.05 + sin(B.rotation.x) * 0.32; });
    eyes.forEach(({ e, q }) => { q.position.set(0, -0.01, 0.05); e.scale.y = max(0.1, (1 - 0.9 * nap) * blink(u, 0.03)) * (1 - 0.35 * speed * run); });
    gm.color.copy(cold).lerp(hot, S(0.12, 0.6, u) * (1 - S(0.76, 0.98, u)));
  } };
}

function whistler() {
  const G = new THREE.Group(), R = grp(G);
  const TEAL = '#2fb5a8', DEEP = '#1d7a80', ORANGE = '#ff9a3a', BRASS = '#ffd45a';
  const C = grp(R), Y = grp(C), B = grp(Y);
  // faces +x
  ball(B, TEAL, 0.38, 0, 0.57, 0, 1.05, 0.95, 0.95); ball(B, '#bfeee0', 0.27, 0.16, 0.49, 0, 1, 1, 0.95);
  const head = grp(B, 0.19, 0.93, 0); ball(head, TEAL, 0.25, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(head, 0.15, 0.06, s * 0.18); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.047, 0.045, 0, s * 0.052); return e; });
  const beak = [-1, 1].map((s) => { const g = grp(head, 0.21, -0.03, 0); add(g, new THREE.ConeGeometry(0.085, 0.2, 8), ORANGE, 0.08, s * 0.025, 0).rotation.z = -PI / 2; return { g, s }; });
  const tail = grp(B, -0.34, 0.62, 0); ball(tail, DEEP, 0.2, -0.13, 0.05, 0, 1.4, 0.4, 0.7);
  const wings = [-1, 1].map((s) => { const g = grp(B, -0.02, 0.72, s * 0.34); ball(g, DEEP, 0.2, -0.08, -0.1, s * 0.02, 1.25, 0.85, 0.35); return { g, s }; });
  const cord = ring(B, '#e0364a', 0.27, 0.025, 0.13, 0.78, 0); cord.rotation.x = PI / 2; cord.rotation.y = -0.5;
  const wh = free(grp(B)), SILVER = '#d4dcec', STEEL = '#8794b4';
  add(wh, new THREE.CylinderGeometry(0.135, 0.135, 0.15, 18), SILVER, 0.04, 0, 0).rotation.x = PI / 2; bx(wh, SILVER, 0.34, 0.085, 0.12, -0.13, 0.09, 0); add(wh, new THREE.CylinderGeometry(0.075, 0.075, 0.17, 16), STEEL, 0.04, -0.005, 0).rotation.x = PI / 2; bx(wh, INK, 0.085, 0.045, 0.1, 0.05, 0.14, 0);
  const string = link(B, '#e0364a', 0.018);
  const legs = [-1, 1].map(() => link(C, ORANGE, 0.035)), feet = [-1, 1].map(() => ball(C, ORANGE, 0.085, 0, 0, 0, 1.5, 0.5, 1));
  const rays = free(grp(R)); for (const a of [-0.55, 0, 0.55]) rod(rays, '#fff3b0', [cos(a) * 0.12, sin(a) * 0.12, 0], [cos(a) * 0.36, sin(a) * 0.36, 0], 0.05, 0.015);
  const shade = free(grp(R, -1.5, 0.006, 0)); add(shade, new THREE.CylinderGeometry(0.2, 0.2, 0.012, 24), '#151826', 0, 0, 0);
  const toy = free(grp(R, -1.5, 0, 0)); ball(toy, '#ff5a52', 0.19, 0, 0, 0); add(toy, new THREE.TorusGeometry(0.182, 0.028, 8, 28), '#fff4e0', 0, 0, 0).rotation.set(1.2, 0.35, 0);
  return { G, parts: { C }, tick(u) {
    const T = 7, t0 = u * T;
    // everything holds still from 2.75 until HOLD
    const HOLD = 3.75, t = t0 < 2.75 ? t0 : t0 < HOLD ? 2.75 : 3.45 + (t0 - HOLD) * (7 - 3.45) / (7 - HOLD);
    const X = kf(t, [[0, -0.5], [0.2, -0.5], [0.8, -0.24], [1.4, 0.02], [2.3, 0.02], [2.75, 0.18], [3.45, 0.18], [3.95, 0.34], [4.3, 0.34], [4.9, 0.34], [6.6, -0.5], [7, -0.5]]);
    const hops = [[0.2, 0.8], [0.8, 1.4], [2.45, 3.05], [3.45, 3.95], [4.9, 5.45], [5.45, 6.0], [6.0, 6.6]];
    let h = 0, sq = 0; for (const [a, b] of hops) { const k = min(1, max(0, (t - a) / (b - a))); h += 0.22 * sin(PI * k); sq += bump(t, a - 0.12, a + 0.1); }
    if (t > 2.45 && t <= 3.45) h = 0.22 * sin(PI * min(0.5, (t - 2.45) / 0.6));
    const resume = t > 3.45 ? 0.22 * max(0, 1 - (t - 3.45) / 0.45) * (1) : 0;
    if (t > 3.45 && t < 3.95) h = resume * (1 - 0) ;
    C.position.set(X, 0, 0);
    const turn = S(4.35, 4.85, t) * (1 - S(6.55, 6.95, t));
    Y.rotation.y = -0.2 - (PI - 0.4) * turn; C.rotation.y = 0;
    feet.forEach((o, i) => o.position.set(0, 0, 0));
    B.position.y = h - 0.05 * sq;
    B.scale.set(1 + 0.05 * sq, 1 - 0.09 * sq + 0.015 * sin(t / 7 * TAU * 8), 1 + 0.05 * sq);
    const blow = env(t, 1.55, 1.95, 3.45, 3.7);
    const puff = env(t, 2.0, 2.25, 2.35, 2.6);
    head.rotation.z = 0.2 * bump(t, 1.45, 1.85) + 0.06 * sin(u * TAU * 6) * (1 - blow); head.scale.setScalar(1 + 0.12 * puff);
    beak.forEach(({ g, s }) => { g.rotation.z = s * 0.3 * blow; });
    const rest = [0.45, 0.55, 0.16], at = [0.82, 0.86, 0.0], w = L3(rest, at, blow);
    w[0] += 0.03 * sin(u * TAU * 10) * (1 - blow);
    wh.position.set(...w); place(string, [0.36, 0.76, 0.08], w);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * (0.5 * min(1, h * 4) + 0.02); g.rotation.z = 0.3 * min(1, h * 4); });
    tail.rotation.z = 0.2 * sin(u * TAU * 7) * (1 - blow) + 0.3 * blow;
    // legs run from the body down to the feet, turned with it
    feet.forEach((o, i) => { const s = i ? 1 : -1, c = cos(Y.rotation.y), sn = sin(Y.rotation.y), lx = s * 0.05 * sin(t * 6) * 0, lz = s * 0.14; const px = 0.05 * c + lz * sn + lx, pz = -0.05 * sn + lz * c; o.position.set(px, 0.045 + max(0, h - 0.03) * (i ? 1 : 0.75), pz); o.rotation.y = Y.rotation.y; place(legs[i], [px, o.position.y, pz], [px * 0.8, 0.3 + B.position.y, pz * 0.8]); });
    eyes.forEach((e) => { e.scale.y = blink(u, 0.06, 0.62, 0.88) * (1 - 0.0); });
    // two sharp peeps, the second still ringing as everything stops
    const peep = max(pop(2.15, 2.5, t0, 0.08), pop(2.5, 3.0, t0, 0.08));
    rays.position.set(X + 0.95, 0.95 + h, 0.1); size(rays, peep * 1.35);
    // the ball has its own clock, which simply stops: six bounces a loop, and it is at the top of one when the whistle blows
    const tb = t0 < 2.75 ? t0 : t0 < HOLD ? 2.75 : t0 - (HOLD - 2.75), per = (7 - (HOLD - 2.75)) / 6, p = ((((tb - 2.75) / per + 0.5) % 1) + 1) % 1;
    shade.scale.setScalar(1 - 0.55 * 4 * p * (1 - p));
    toy.position.y = 0.19 + 1.12 * 4 * p * (1 - p); toy.rotation.z = -tb / per * TAU / 6;
    const squash = max(0, 1 - min(p, 1 - p) / 0.09); toy.scale.set(1 + 0.18 * squash, 1 - 0.2 * squash, 1 + 0.18 * squash);
  } };
}

function mossback() {
  const G = new THREE.Group(), R = grp(G);
  const SKIN = '#8fa3c4', SHELL = '#5f719a';
  const C = grp(R), Y = grp(C), B = grp(Y);
  ball(B, SHELL, 0.56, -0.05, 0.3, 0, 1.15, 0.85, 0.95); ball(B, SKIN, 0.54, -0.05, 0.25, 0, 1.18, 0.4, 0.98);
  const head = grp(B, 0.55, 0.3, 0); ball(head, SKIN, 0.24, 0.05, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(head, 0.2, 0.07, s * 0.16); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.047, 0.047, 0, s * 0.05); return e; });
  const feet = [[0.32, 0.3], [-0.42, 0.3], [0.32, -0.3], [-0.42, -0.3]].map(([x, z]) => ({ x, z, o: ball(Y, SKIN, 0.13, x, 0.085, z, 1.2, 0.7, 1) }));
  const sprig = (x, y, z, s) => { const g = grp(B, x, y, z); for (const [dx, dy, r] of [[0, 0.04, 0.13], [-0.1, 0.0, 0.09], [0.11, 0.01, 0.09], [0.02, 0.13, 0.08]]) ball(g, '#63c45a', r, dx, dy, 0); ball(g, '#a6e87a', 0.045, 0.02, 0.19, 0.06); g.userData.s = s; return g; };
  const moss = [sprig(-0.12, 0.76, 0, 1.15), sprig(-0.43, 0.66, 0.14, 0.85)], fresh = sprig(0.24, 0.72, 0.14, 1.3);
  ball(fresh, '#ff9ac0', 0.07, 0.02, 0.24, 0.04);
  const gust = [0.95, 0.62, 0.3].map((y, i) => { const g = free(grp(R)); tube(g, '#dfe8ff', [[-0.34, 0, 0], [-0.05, 0.05, 0], [0.22, 0.01, 0], [0.3, 0.11, 0], [0.19, 0.14, 0]], 0.022); return { g, y, i }; });
  return { G, parts: { C, gust }, tick(u) {
    const t = u * 9;
    const X = kf(t, [[0, -0.35], [0.1, -0.35], [2.2, 0.22], [9, 0.22]]) - 0.57 * S(7.0, 8.8, t);
    const walk = env(t, 0.1, 0.4, 1.9, 2.2) + env(t, 7.1, 7.4, 8.6, 8.9);
    const nap = S(2.3, 2.9, t) * (1 - S(5.4, 5.9, t));
    const turn = S(6.3, 7.1, t) * (1 - S(8.5, 9.0, t));
    C.position.set(X, 0, 0); Y.rotation.y = -0.4 - (PI - 0.8) * turn;
    feet.forEach((f, i) => { const ph = t * TAU * 1.1 + (i % 3 ? PI : 0); f.o.position.set(f.x + 0.07 * cos(ph) * walk, 0.085 + 0.1 * max(0, sin(ph)) * walk, f.z); });
    const gustK = env(t, 3.2, 3.6, 4.6, 5.0);
    B.position.y = 0.04 - 0.035 * nap + 0.025 * walk * Math.abs(sin(t * TAU * 1.1));
    B.scale.set(1, 1 + 0.035 * nap * sin(t * TAU * 0.7) - 0.05 * gustK, 1);
    B.rotation.z = 0.04 * sin(t * TAU * 1.1) * walk;
    head.position.set(0.55 - 0.16 * nap, 0.3 - 0.07 * nap + 0.06 * bump(t, 5.9, 6.3), 0);
    head.rotation.z = -0.15 * nap + 0.25 * bump(t, 5.6, 6.3);
    eyes.forEach((e) => { e.scale.y = max(0.1, (1 - 0.9 * nap) * blink(u, 0.08, 0.94)); });
    moss.forEach((g, i) => { g.scale.setScalar(g.userData.s); g.rotation.z = -0.55 * gustK * (1 + 0.25 * sin(t * 17 + i * 2)) + 0.05 * sin(u * TAU * 5 + i); });
    size(fresh, fresh.userData.s * over(t, 5.75, 6.35) * (1 - S(7.4, 8.8, t))); fresh.rotation.z = 0.2 * sin((t - 5.7) * 12) * env(t, 5.9, 6.1, 6.6, 7.0);
    gust.forEach(({ g, y, i }) => { const k = min(1, max(0, (t - 2.95 - i * 0.22) / 1.7)); g.position.set(-0.95 + 1.9 * k, y + 0.08 * sin(k * 9 + i), 0.5); size(g, sin(PI * k) * 1.25); });
  } };
}

function oneKey() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.12;
  const BRASS = '#f2bc3c', DARK = '#9a6a1e', TIN = ['#d9482f', '#3a86c8', '#43a86a'];
  const XS = [-0.82, 0, 0.82];
  const D = XS.map((x, i) => { const g = free(grp(R, x, 0, 0));
    const body = grp(g); rod(body, TIN[i], [0, 0.1, 0], [0, 0.66, 0], 0.27); for (const y of [0.13, 0.64]) rod(body, PALE, [0, y - 0.04, 0], [0, y + 0.04, 0], 0.295);
    for (const s of [-1, 1]) ball(body, INK, 0.11, s * 0.13, 0.04, 0.1, 1.1, 0.55, 1.3);
    const eyes = [-1, 1].map((s) => eye(body, s * 0.11, 0.43, 0.255, 0.085));
    const top = grp(body, 0, 0.68, 0); ball(top, TIN[i], 0.18, 0, 0.03, 0, 1, 0.6, 1);
    const arms = [-1, 1].map((s) => { const a = grp(body, s * 0.27, 0.4, 0.05); rod(a, PALE, [0, 0, 0], [s * 0.14, 0.14, 0.02], 0.035); rod(a, DARK, [s * 0.14, 0.14, 0.02], [s * 0.02, 0.38, 0.04], 0.022); ball(a, PALE, 0.065, s * 0.02, 0.39, 0.04); return a; });
    return { g, body, eyes, arms }; });
  const K = free(grp(R)), spin = grp(K, 0, 0.05, 0); rod(spin, BRASS, [0, 0.04, 0], [0, 0.24, 0], 0.05);
  const kfeet = [-1, 1].map((s) => { const f = grp(K, s * 0.1, 0.035, 0.03); ball(f, BRASS, 0.075, 0, 0, 0, 1.25, 0.6, 1.3); return f; });
  const klegs = [-1, 1].map(() => link(K, DARK, 0.03)); for (const s of [-1, 1]) ring(spin, BRASS, 0.14, 0.055, s * 0.16, 0.33, 0); ball(spin, DARK, 0.085, 0, 0.27, 0);
  return { G, tick(u) {
    const t = u * 6, i = floor(t / 2) % 3, s = t - floor(t / 2) * 2;
    const fly = S(1.55, 2.0, s), h = 0.4 * sin(PI * fly) * (i === 2 ? 1.35 : 1);
    D.forEach((d, k) => {
      const on = k === i ? env(s, 0.02, 0.22, 1.4, 1.62) : 0;
      const beat = sin(t * TAU * 3);
      d.g.position.y = on * 0.16 * Math.abs(sin(t * TAU * 1.5));
      d.body.rotation.z = 0.12 * on * sin(t * TAU * 1.5);
      d.body.scale.y = 1 + 0.012 * sin(u * TAU * 5 + k * 2) - 0.08 * ((k === i ? bump(s, 0, 0.2) : 0));
      d.arms.forEach((arm, j) => { const side = j ? 1 : -1; arm.rotation.z = -side * L(2.95, 0.3, on); arm.rotation.x = on * (0.95 + 0.75 * beat * side); arm.rotation.y = -side * 1.4 * Math.pow(sin(PI * on), 0.5); });
      const look = (L(XS[i], XS[(i + 1) % 3], fly) - XS[k]) * 0.04;
      d.eyes.forEach(({ e, q }) => { q.position.set(max(-0.03, min(0.03, look)), 0.025 * fly, 0.038); e.scale.y = blink(u, 0.2 + k * 0.27, 0.86 - k * 0.11); });
    });
    // the top of each head, following its sway and bob
    const headAt = (k) => { const d = D[k], a = d.body.rotation.z; return [XS[k] - sin(a) * 0.82 * d.body.scale.y, d.g.position.y + cos(a) * 0.82 * d.body.scale.y, a]; };
    const from = headAt(i), to = headAt((i + 1) % 3), at = L3(from, to, fly);
    const crouch = bump(s, 1.3, 1.62) + bump(t % 2, -0.2, 0.22) + bump(t % 2, 1.85, 2.2), air = sin(PI * fly);
    K.position.set(at[0], at[1] + h, 0); K.rotation.z = at[2] - 0.18 * sin(TAU * fly) * (i === 2 ? -1 : 1);
    spin.scale.set(1 + 0.3 * crouch - 0.14 * air, 1 - 0.34 * crouch + 0.28 * air, 1 + 0.3 * crouch - 0.14 * air);
    spin.rotation.y = 0.5 * sin(t * TAU) * (1 - air);
    kfeet.forEach((f, j) => { const side = j ? 1 : -1; f.position.set(side * (0.1 + 0.05 * crouch + 0.05 * air), 0.035 - 0.09 * air, 0.03); place(klegs[j], [f.position.x, f.position.y, 0.02], [side * 0.03, 0.05 + 0.06 * spin.scale.y, 0]); });
  } };
}

function parcel() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const PB = '#b9834a', IN = '#6b4326', STRING = '#f4ecd0', BALL = '#58e0d0';
  const P = grp(R), B = grp(P), W = 0.92, H = 0.62, D = 0.66;
  for (const [x, z, w, d] of [[0, D / 2, W, 0.05], [0, -D / 2, W, 0.05], [W / 2, 0, 0.05, D], [-W / 2, 0, 0.05, D]]) bx(B, PB, w, H, d, x, H / 2, z);
  bx(B, IN, W, 0.05, D, 0, 0.05, 0);
  const flaps = [-1, 1].map((s) => { const g = grp(B, s * W / 2, H, 0); bx(g, '#d29c5e', W / 2, 0.05, D + 0.04, -s * W / 4, 0, 0); const str = grp(g); bx(str, STRING, W / 2, 0.035, 0.09, -s * W / 4, 0.035, 0); return { g, s }; });
  const bands = [D / 2 + 0.035, -D / 2 - 0.035].map((z) => bx(B, STRING, 0.09, H, 0.025, 0, H / 2, z));
  const bow = free(grp(B, 0, H + 0.05, 0)); const loops = [-1, 1].map((s) => { const g = grp(bow); tube(g, STRING, [[0, 0, 0], [s * 0.1, 0.18, 0], [s * 0.26, 0.26, 0], [s * 0.31, 0.15, 0], [s * 0.18, 0.07, 0], [0, 0.02, 0]], 0.033); return g; }); ball(bow, STRING, 0.08, 0, 0.02, 0);
  const feet = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => ball(P, IN, 0.13, x * 0.4, 0.07, z * 0.3, 1.25, 0.7, 1));
  const orb = free(grp(R)); ball(orb, BALL, 0.21, 0, 0, 0); ball(orb, '#eafffb', 0.06, -0.07, 0.09, 0.15);
  const holder = free(link(R, '#dfe6ee', 0.035));
  const stone = free(grp(R)); ball(stone, '#8d94ad', 0.15, 0, 0, 0, 1.1, 0.85, 1); ball(stone, '#b8bfd4', 0.05, -0.05, 0.07, 0.1);
  return { G, parts: { P }, tick(u) {
    const t = u * 8;
    const X = kf(t, [[0, -0.34], [0.1, -0.34], [1.4, 0.06], [6.5, 0.06], [7.8, -0.34], [8, -0.34]]);
    const trot = env(t, 0.05, 0.25, 1.2, 1.45) + env(t, 6.4, 6.6, 7.6, 7.9);
    const sit = env(t, 1.45, 1.9, 6.0, 6.45);
    const openK = over(t, 3.45, 3.85) * (1 - S(5.6, 6.1, t));
    const startle = bump(t, 3.2, 3.6);
    P.position.x = X;
    feet.forEach((o, i) => { o.position.y = 0.07 + 0.13 * trot * max(0, sin(t * TAU * 2.2 + (i % 3 ? PI : 0))); });
    B.position.y = 0.09 - 0.07 * sit + 0.03 * trot * Math.abs(sin(t * TAU * 2.2)) + 0.17 * startle;
    B.rotation.z = 0.07 * sin(t * TAU * 2.2) * trot - 0.04 * sit * sin(t * TAU * 0.5);
    B.scale.set(1 + 0.02 * sin(t * TAU * 0.6) * sit, 1 + 0.045 * sin(t * TAU * 0.6 + PI) * sit - 0.14 * bump(t, 3.0, 3.25) - 0.1 * bump(t, 3.85, 4.1), 1);
    flaps.forEach(({ g, s }) => { g.rotation.z = -s * 2.25 * openK; });
    const str = max(0.001, 1 - openK); bands.forEach((o) => { o.scale.y = str; o.position.y = H / 2 * str; });
    size(bow, 1 - openK); bow.position.y = H + 0.05 + 0.3 * openK;
    loops.forEach((g, i) => { g.rotation.z = (i ? -1 : 1) * (0.2 * trot * sin(t * 14) - 0.25 * sit); });
    const up = over(t, 3.75, 4.3) * (1 - S(5.2, 5.6, t));
    const oy = 0.34 + 0.98 * up + 0.03 * sin(t * 7) * up;
    orb.position.set(X, oy, 0); size(orb, S(3.7, 3.9, t) * (1 - S(5.45, 5.65, t)));
    place(holder, [X, 0.1 + B.position.y, 0], [X, max(0.14, oy - 0.16), 0]); holder.visible = up > 0.03;
    // the pebble falls, taps the lid, hops off behind and is gone
    const fall = S(2.55, 3.1, t), off = min(1, max(0, (t - 3.1) / 0.75));
    const lid = 0.09 - 0.07 + H + 0.14;
    stone.position.set(0.06 - 0.12 + 1.05 * off, off > 0 ? L(lid, 0.12, off * off) + 0.55 * sin(PI * off) : L(1.75, lid, fall * fall), 0.14 + 0.3 * off);
    stone.rotation.z = -5 * off; size(stone, S(2.55, 2.75, t) * (1 - S(3.8, 4.3, t)));
  } };
}


// shared by the signs: a group facing the viewer at a fixed place, and a part's place in the world
const at = (G, x, y, z) => front(G, x, y, z);
const where = (G, o) => { G.updateMatrixWorld(true); return o.getWorldPosition(new THREE.Vector3()); };
const stroke = (p, c, pts, r) => { const o = tube(p, c, pts, r); for (const q of [pts[0], pts[pts.length - 1]]) ball(p, c, r, ...q); return o; };
const spark = (p, c, s) => star(p, c, s, 0, 0, 4, 0.13);

function mothSign() {
  const base = moth(), G = base.G;
  // three wavy lines of heat that climb off the wings while it warms itself
  const waves = [-0.62, 0.0, 0.62].map((x, i) => { const g = at(G, x, 1.3, 0); const w = grp(g); stroke(w, '#ff5a46', [0, 1, 2, 3, 4].map((k) => [(k % 2 ? 0.085 : -0.085) * (k === 0 || k === 4 ? 0.5 : 1), -0.26 + k * 0.13, 0]), 0.04); return { g, x, i }; });
  return { G, tick(u) {
    base.tick(u);
    const t = u * 8, on = S(0.8, 1.3, t) * (1 - S(2.8, 3.15, t));
    waves.forEach(({ g, x, i }) => { const k = ((t * 0.9 + i * 0.37) % 1); const y = (i === 1 ? 1.45 : 1.2) + 0.34 * k; g.position.set(x * 0.94, y, -x * 0.5); show(g, on * sin(Math.PI * k) ** 0.5 * (0.6 + 0.4 * S(0.8, 2.4, t))); });
  } };
}
sketch('warmup-moth-jit--sign', mothSign, 1.2, 0.98, 0, 8);

function skaterSign() {
  const base = skater(), G = base.G, { B } = base.parts;
  const alarm = at(G, 0, 1.6, 0); bang(alarm, '#ff5a52', 0.6);
  // lines of speed behind the skates, only while it rolls
  const lines = [0.2, 0.5, 0.8].map((y, i) => { const g = at(G, 0, y, 0); rod(g, '#e8f4ff', [-0.2, 0, 0], [0.2, 0, 0], 0.012, 0.035); ball(g, '#e8f4ff', 0.035, 0.2, 0, 0); return { g, y, i }; });
  return { G, tick(u) {
    base.tick(u);
    const half = u < 0.5 ? 0 : 1, dir = half ? -1 : 1, t = u * 10 - half * 5, x = B.position.x;
    alarm.position.set(x + dir * 0.34, 1.58, B.position.z); show(alarm, pop(1.0, 2.0, t, 0.2));
    const fast = env(t, 0.3, 0.5, 1.0, 1.2) + env(t, 3.9, 4.1, 4.6, 4.9);
    lines.forEach(({ g, y, i }) => { g.position.set(x - dir * (0.68 + 0.06 * (i % 2) + 0.05 * sin(t * 23 + i * 2)), y, B.position.z); g.scale.set(dir * max(0.001, fast), 1, 1); g.visible = fast > 0.05; });
  } };
}
sketch('skate-bot-jit--sign', skaterSign, 1.42, 0.76, 0, 10);

function rollerSign() {
  const base = roller(), G = base.G, { C } = base.parts;
  const flame = (p, c, s) => outline(p, c, [[0, 0.5], [0.13, 0.22], [0.27, 0.3], [0.3, -0.06], [0.17, -0.27], [-0.04, -0.31], [-0.24, -0.2], [-0.28, 0.04], [-0.17, 0.2], [-0.13, 0.06]], s);
  const fires = [...Array(7)].map((_, i) => { const a = i / 7 * TAU + 0.35, g = at(G, sin(a) * 0.68, 0.0, cos(a) * 0.68); const f = grp(g, 0, 0.14, 0); flame(f, '#ff5a2a', 0.5); const c = grp(f, 0, -0.06, 0.08); flame(c, '#ffe14a', 0.26); return { g, f, a, i }; });
  const zs = [0, 1, 2].map(() => { const g = at(G, 0, 1, 0); zed(g, '#cfe3ff', 0.34); return g; });
  return { G, tick(u) {
    base.tick(u);
    const heat = S(0.2, 0.62, u) * (1 - S(0.78, 0.94, u)), ang = Math.atan2(C.position.x, C.position.z);
    fires.forEach(({ g, f, a, i }) => { let d = a - ang; d -= TAU * Math.round(d / TAU); const clear = S(0.5, 0.85, Math.abs(d));
      const k = S(i * 0.07, i * 0.07 + 0.4, heat) * clear; show(g, k); f.scale.set(1, 1 + 0.22 * sin(u * TAU * 23 + i * 1.9), 1); f.position.y = 0.15 * f.scale.y; });
    zs.forEach((g, i) => { const k = (u - 0.75 - i * 0.06) / 0.14; g.position.set(C.position.x + 0.28 + 0.34 * k, 0.86 + 0.55 * k, C.position.z); show(g, k <= 0 || k >= 1 ? 0 : sin(Math.PI * k) ** 0.4 * (0.6 + 0.5 * k)); });
  } };
}
sketch('rut-roller-jit--sign', rollerSign, 1.08, 0.45, 0, 7);

function whistlerSign() {
  const base = whistler(), G = base.G, { C } = base.parts;
  const pause = at(G, 0, 1.8, 0); for (const s of [-1, 1]) { bx(pause, '#0b0c12', 0.25, 0.7, 0.08, s * 0.18, 0, -0.03); bx(pause, '#fff3b0', 0.18, 0.63, 0.12, s * 0.18, 0, 0.02); }
  return { G, tick(u) {
    base.tick(u);
    const t = u * 7;
    pause.position.set(C.position.x - 0.1, 1.82, 0); show(pause, pop(2.78, 3.85, t, 0.12) * (1 + 0.07 * sin((t - 2.78) * TAU * 2)));
  } };
}
sketch('whistle-bird-runtime--sign', whistlerSign, 1.36, 0.96, 0, 7);

function mossSign() {
  const base = mossback(), G = base.G, { C, gust } = base.parts;
  // a broom goes by in front and takes the litter with it; the mossy one is left where it is
  const broom = grp(G); broom.userData.detached = true; broom.scale.setScalar(1.2);
  bx(broom, '#c23b32', 0.2, 0.13, 0.34, 0, 0.27, 0);
  for (let i = -3; i <= 3; i++) for (const z of [-0.09, 0.09]) rod(broom, i % 2 ? '#f2c94c' : '#d9a62e', [i * 0.028, 0.24, z], [i * 0.075 - 0.02, 0.02, z * 1.2], 0.035, 0.024);
  rod(broom, '#c98d52', [0, 0.3, 0], [-0.34, 1.02, 0], 0.045); ball(broom, '#c98d52', 0.06, -0.34, 1.02, 0);
  const litter = [[-0.5, '#e0604f', 0.0], [0.05, '#f2eee2', 0.12], [0.55, '#b5793a', -0.06]].map(([x, c, z]) => { const g = grp(G); g.userData.detached = true; if (c === '#b5793a') { ball(g, c, 0.12, 0, 0.04, 0, 1.4, 0.3, 0.75); rod(g, '#7a4a24', [-0.22, 0.04, 0], [0.12, 0.07, 0], 0.014); } else add(g, new THREE.IcosahedronGeometry(0.1, 0), c, 0, 0.09, 0); return { g, x, z }; });
  const zs = [0, 1].map(() => { const g = at(G, 0, 1, 0); zed(g, '#cfe3ff', 0.34); return g; });
  const gleam = at(G, 0, 1.2, 0); spark(gleam, '#fff6a0', 0.45);
  return { G, tick(u) {
    base.tick(u);
    gust.forEach(({ g }) => { g.visible = false; });
    const t = u * 9, Z = 0.86;
    const k = min(1, max(0, (t - 2.9) / 2.3)), bxw = -0.82 + 2.75 * k;
    broom.position.set(bxw, 0.04 * Math.abs(sin(k * Math.PI * 6)), Z); broom.rotation.z = 0.14 * sin(k * Math.PI * 12);
    show(broom, S(2.9, 3.1, t) * (1 - S(4.95, 5.2, t)));
    litter.forEach(({ g, x, z }, i) => { const pushed = bxw + 0.34 + i * 0.05, moved = t > 2.9 && pushed > x; const px = moved && t < 6 ? pushed : x;
      g.position.set(px, moved && t < 6 ? 0.1 * Math.abs(sin(px * 9 + i)) : 0, Z + z); g.rotation.z = moved && t < 6 ? -(px - x) * 5 : 0;
      show(g, t < 6 ? 1 - S(1.45, 1.8, px) : S(7.6 + i * 0.15, 8.0 + i * 0.15, t)); });
    zs.forEach((g, i) => { const q = ((t - 2.6) / 1.2 + i * 0.5) % 1; g.position.set(C.position.x + 0.82 + 0.3 * q, 0.68 + 0.56 * q, 0); show(g, t > 2.6 && t < 5.4 ? sin(Math.PI * q) ** 0.4 * (0.6 + 0.4 * q) * env(t, 2.6, 2.9, 5.0, 5.4) : 0); });
    gleam.position.set(C.position.x + 0.55, 1.28, 0.2); gleam.rotation.z = 0; show(gleam, pop(6.0, 6.9, t, 0.15));
  } };
}
sketch('moss-back-runtime--sign', mossSign, 1.3, 0.56, 0, 9);

function oneKeySign() {
  const base = oneKey(), G = base.G;
  const note = (p, c) => { ball(p, c, 0.1, -0.06, -0.17, 0, 1.2, 0.85, 0.8); rod(p, c, [0.045, -0.17, 0], [0.045, 0.22, 0], 0.028); tube(p, c, [[0.045, 0.22, 0], [0.14, 0.15, 0], [0.17, 0.03, 0]], 0.036); };
  const notes = [0, 1, 2, 3].map((i) => { const g = at(G, 0, 1.5, 0); note(g, i % 2 ? '#bfe8ff' : '#ff8ac0'); return g; });
  return { G, tick(u) {
    base.tick(u);
    const t = u * 6, i = floor(t / 2) % 3, s = t - floor(t / 2) * 2, x = [-0.82, 0, 0.82][i];
    notes.forEach((g, j) => { const k = (s - 0.12 - j * 0.3) / 0.62, side = j % 2 ? 1 : -1;
      g.position.set(x + side * (0.48 + 0.14 * k), 1.14 + 0.74 * k, 0.25); g.rotation.z = side * 0.18 * sin(k * 7); show(g, k <= 0 || k >= 1 ? 0 : min(1, sin(Math.PI * k) * 2) * 1.05); });
  } };
}
sketch('one-key-runtime--sign', oneKeySign, 1.36, 0.92, 0, 6);

function parcelSign() {
  const base = parcel(), G = base.G, { P } = base.parts;
  const zs = [0, 1, 2].map(() => { const g = at(G, 0, 1.2, 0); zed(g, '#cfe3ff', 0.4); return g; });
  const bits = [0, 1].map(() => at(G, 0, 1.3, 0));
  const fly = burst(bits[0], 8, (g, i) => spark(g, i % 2 ? '#fff6a0' : '#ffffff', 0.46), 0.68);
  return { G, tick(u) {
    base.tick(u);
    const t = u * 8, X = where(G, P);
    zs.forEach((g, i) => { let k = -1; for (const [a, b] of [[1.3, 2.75], [6.0, 7.0]]) { const q = (t - a - i * 0.28) / 0.8; if (q > 0 && q < 1) k = q; }
      g.position.set(X.x - 0.34 - 0.34 * k, 1.05 + 0.6 * k, X.z); show(g, k <= 0 ? 0 : sin(Math.PI * k) ** 0.4 * (0.6 + 0.5 * k)); });
    bits[0].position.set(X.x, 1.3, X.z + 0.1); fly(min(1, max(0, (t - 3.95) / 0.95)));
  } };
}
sketch('lazy-parcel-runtime--sign', parcelSign, 1.3, 1.02, 0, 8);

}

{ // from b1
// Set b1: nine stranger beings for bytecode, the just-in-time compiler and the runtime. Creatures face +x. Times are in seconds.

const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t));
const bump = (t, a, b) => sin(PI * S(a, b, t));
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; }; // overshoots, then settles
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends move every picture */
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 20), c, x, y, z);
const free = (o) => { o.userData.detached = true; return o; };
const GLYPH = { 2: '111001111100111', 3: '111001111001111', 5: '111100111001111', '+': '000010111010000' };
/** a mark of little blocks on a face that looks along +z */
const glyph = (p, ch, z, s, c = INK) => { const d = GLYPH[ch]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, (i % 3 - 1) * s, (2 - Math.floor(i / 3)) * s, z); };


function smith() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.75;
  const BODY = '#e9a13b', DARK = '#3a3452', IRON = '#8d9ac0', HOT = '#fff0a0', TIRE = '#2a2438', RED = '#d8452f', WOOD = '#a5673a';
  const floor_ = free(grp(R)); bx(floor_, '#3b4262', 3.1, 0.03, 1.1, -0.05, -0.016, -0.05);
  // the stand's own patch of floor, which stays behind when the stand goes
  const SX = -1.18; for (let i = 0; i < 12; i++) { const k = Math.floor(i / 3), f = (i % 3 - 1) * 0.17; bx(floor_, PALE, k % 2 ? 0.035 : 0.11, 0.02, k % 2 ? 0.11 : 0.035, SX + (k === 1 ? 0.27 : k === 3 ? -0.27 : f), 0.01, 0.06 + (k === 0 ? 0.27 : k === 2 ? -0.27 : f)); }
  const AX = -0.02, anvil = free(grp(R, AX, 0, 0.13)); bx(anvil, DARK, 0.3, 0.3, 0.26, 0, 0.15, 0); bx(anvil, IRON, 0.5, 0.17, 0.3, 0, 0.38, 0); rod(anvil, IRON, [-0.24, 0.4, 0], [-0.47, 0.4, 0], 0.08, 0.005);
  const spark = free(grp(R, AX, 0.5, 0.3)); for (let i = 0; i < 7; i++) { const a = 0.05 + i / 6 * (PI - 0.1); rod(spark, i % 2 ? '#ffb030' : HOT, [cos(a) * 0.2, sin(a) * 0.16, 0], [cos(a) * 0.52, sin(a) * 0.46, 0], 0.045, 0.006); }
  // the tool stand: a threaded foot, a red post with a cross peg, and a fork on top where the hammer lies
  const stand = free(grp(R)); stand.rotation.order = 'ZYX'; const PH = 0.48;
  rod(stand, IRON, [0, 0, 0], [0, 0.09, 0], 0.17); for (const y of [0.02, 0.075]) { const r = ring(stand, DARK, 0.17, 0.018, 0, y, 0); r.rotation.x = PI / 2; }
  rod(stand, RED, [0, 0.08, 0], [0, PH, 0], 0.07); rod(stand, RED, [-0.17, 0.27, 0], [0.17, 0.27, 0], 0.04); for (const x of [-0.17, 0.17]) ball(stand, PALE, 0.055, x, 0.27, 0);
  for (const x of [-0.085, 0.085]) rod(stand, RED, [0, PH - 0.02, 0], [x, PH + 0.09, 0], 0.035);
  const hammer = free(grp(R)); rod(hammer, WOOD, [-0.06, 0, 0], [0.36, 0, 0], 0.05); bx(hammer, IRON, 0.2, 0.38, 0.24, 0.44, 0, 0); bx(hammer, '#d8def0', 0.21, 0.07, 0.25, 0.44, -0.18, 0);
  // the smith: one fat wheel, a tall box with a face, and a socket low on its side
  const B = grp(R), wheel = grp(B, 0, 0.27, 0); ring(wheel, TIRE, 0.19, 0.085, 0, 0, 0.09); rod(wheel, IRON, [0, 0, -0.1], [0, 0, 0.19], 0.055); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; rod(wheel, PALE, [0, 0, 0.14], [cos(a) * 0.19, sin(a) * 0.19, 0.14], 0.028); }
  const body = grp(B, 0, 0.45, -0.02); for (const z of [-0.14, 0.24]) rod(body, DARK, [0, -0.19, z], [0, 0.04, z], 0.045); rod(body, DARK, [0, -0.18, -0.14], [0, -0.18, 0.24], 0.03);
  bx(body, BODY, 0.66, 0.84, 0.46, 0, 0.45, 0); bx(body, DARK, 0.72, 0.09, 0.52, 0, 0.91, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(body, s * 0.15, 0.68, 0.23); ball(e, PALE, 0.13, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.065, 0, 0, 0.065, 1, 1, 0.5); const brow = bx(body, DARK, 0.22, 0.045, 0.05, s * 0.15, 0.83, 0.25); return { s, e, q, brow }; });
  const mouth = bx(body, INK, 0.2, 0.04, 0.03, 0, 0.47, 0.235);
  const sock = grp(body, -0.33, 0.24, 0.1); rod(sock, IRON, [0.02, 0, 0], [-0.1, 0, 0], 0.15); const collar = ring(sock, DARK, 0.11, 0.045, -0.11, 0, 0); collar.rotation.y = PI / 2; bx(sock, PALE, 0.03, 0.05, 0.05, -0.11, 0.14, 0);
  const arm = link(R, BODY, 0.065, 0.065), mitt = free(ball(R, DARK, 0.095, 0, 0, 0));
  const dust = [0, 1, 2, 3].map(() => free(ball(R, '#c9b8a8', 0.11, 0, 0, 0)));
  const WORK = 0.72, FETCH = -0.48, WORK2 = 1.0;
  /** where the smith is, in seconds: two full round trips, then one to take the stand along */
  const where = (t) => kf(t, [[0, WORK], [0.45, WORK], [1.25, FETCH], [1.55, FETCH], [2.35, WORK], [2.85, WORK], [3.55, FETCH], [3.8, FETCH], [4.5, WORK], [4.95, WORK], [5.55, FETCH], [6.45, FETCH], [6.95, WORK2], [8.9, WORK2], [9.35, FETCH], [9.65, FETCH], [10, WORK]]);
  return { G, parts: { body }, tick(u) {
    const t = u * 10, X = where(t), speed = (where(t + 0.08) - where(t - 0.08)) / 0.16;
    B.position.x = X; B.position.z = -0.25; wheel.rotation.z = -(X - WORK) / 0.27;
    const has = S(1.3, 1.5, t) * (1 - S(3.6, 3.78, t)), whole = S(5.65, 6.0, t) * (1 - S(9.35, 9.65, t));
    const strikes = [2.55, 7.25, 7.6, 7.95, 8.3, 8.65];
    let up = 0, hit = 0; for (const a of strikes) { up += env(t, a - 0.24, a - 0.11, a - 0.09, a); hit += env(t, a - 0.02, a + 0.02, a + 0.08, a + 0.2); }
    body.rotation.z = -0.1 * speed * 0.3 + 0.07 * hit - 0.05 * up; body.position.y = 0.45 + 0.012 * sin(u * TAU * 11) - 0.02 * hit;
    const sh = [X - 0.45 * 1, body.position.y + 0.24, -0.17];
    // the direction of the working arm: low to the left over the anvil, high when it winds up
    const low = whole > 0.5 ? PI + 0.3 : PI + 0.33, ang = L(L(low, PI - 1.15, up), PI - 0.55, max(0, env(t, 1.45, 1.75, 2.15, 2.4) + env(t, 6.3, 6.55, 6.9, 7.0) + env(t, 3.35, 3.5, 3.55, 3.7) + 1.35 * env(t, 5.4, 5.65, 6.85, 7.0) + 1.35 * env(t, 8.85, 9.0, 9.6, 9.8) - up));
    const dir = [cos(ang), sin(ang)];
    // the stand: on its patch, or screwed foot first into the shoulder
    const lift = whole, sp = [L(SX, sh[0], lift), L(0, sh[1], lift) + 0.45 * sin(PI * lift), L(0.06, -0.08, lift)];
    stand.position.set(...sp); stand.rotation.z = lift * (ang - PI / 2); stand.rotation.y = TAU * 3 * (S(5.95, 6.4, t) - S(8.95, 9.35, t));
    const axis = [-sin(stand.rotation.z), cos(stand.rotation.z)];
    const top = [sp[0] + axis[0] * (PH + 0.09), sp[1] + axis[1] * (PH + 0.09), sp[2]];
    // the hammer: in the mitt, lying on the fork, or carried on the end of the screwed-in post
    const grip = [sh[0] + dir[0] * 0.22, sh[1] + dir[1] * 0.22, 0.12];
    const rest = [top[0] - 0.15, top[1] + 0.02, sp[2]];
    let hp = rest.map((v, k) => L(v, grip[k], has)); hp[1] += 0.25 * sin(PI * has);
    let ha = L(0, ang, has); if (whole > 0) { const on = [top[0], top[1], sp[2]]; hp = hp.map((v, k) => L(v, on[k], whole)); ha = L(ha, ang, whole); }
    hammer.position.set(...hp); hammer.rotation.z = ha;
    const free_ = [sh[0] - 0.1, sh[1] - 0.22, -0.1], reachT = env(t, 5.45, 5.65, 5.75, 6.0) + env(t, 9.45, 9.6, 9.68, 9.85);
    let hand = free_.map((v, k) => L(v, grip[k], has)); hand = hand.map((v, k) => L(v, [SX + 0.08, 0.34, 0.14][k], reachT));
    const shown = 1 - S(5.75, 5.95, t) * (1 - S(9.45, 9.65, t));
    place(arm, sh, hand); mitt.position.set(...hand); arm.scale.x = arm.scale.z = max(0.001, shown); mitt.scale.setScalar(max(0.001, shown)); arm.visible = mitt.visible = shown > 0.05;
    sock.scale.setScalar(1 + 0.25 * env(t, 5.7, 5.95, 6.35, 6.6));
    const sigh = env(t, 4.45, 4.6, 4.85, 4.95), happy = env(t, 6.45, 6.65, 8.8, 9.0);
    const gaze = kf(t, [[0, -1], [0.45, -1], [1.3, -0.8], [1.6, 1], [2.35, -0.8], [2.85, -1], [3.6, -0.6], [3.9, 1], [4.55, -1], [5.6, -0.8], [6.1, -1], [9, -0.8], [10, -1]]);
    eyes.forEach(({ s, e, q, brow }) => { q.position.set(gaze * 0.045, -0.03 * sigh - 0.015 * hit, 0.065); e.scale.y = (1 - 0.88 * max(0, 1 - Math.abs(t - 0.25) / 0.1, 1 - Math.abs(t - 4.75) / 0.14)) * (1 - 0.45 * sigh); brow.rotation.z = s * (0.3 * sigh - 0.25 * happy); brow.position.y = 0.83 + 0.03 * happy - 0.03 * sigh; });
    mouth.scale.set(1 + 0.4 * happy, 1 + 2 * happy - 0.0 * sigh, 1);
    dust.forEach((o, i) => { const q = (u * 25 + i / 4) % 1, moving = min(1, Math.abs(speed) / 1.4), dirx = Math.tanh(speed * 3); o.position.set(X - dirx * (0.3 + 0.45 * q), 0.07 + 0.14 * q, -0.05 - 0.05 * (i % 2)); const k = moving * sin(PI * q); o.scale.setScalar(max(0.001, k)); o.visible = k > 0.15; });
    spark.scale.setScalar(max(0.001, min(1, hit))); spark.visible = hit > 0.15;
  } };
}


function smithSign() {
  const base = smith(), G = base.G, { body } = base.parts;
  const bulb = front(G, 0, 1.9, 0);
  ball(bulb, '#ffe14a', 0.23, 0, 0.06, 0); rod(bulb, '#ffe14a', [0, -0.2, 0], [0, -0.04, 0], 0.11, 0.17); for (const y of [-0.22, -0.29]) rod(bulb, '#aab4c4', [0, y - 0.025, 0], [0, y + 0.025, 0], 0.11); ball(bulb, '#fff9d0', 0.07, -0.08, 0.14, 0.2);
  const rays = [0, 1, 2, 3, 4].map((i) => { const a = Math.PI / 2 + (i - 2) * 0.82; return rod(bulb, '#fff3b0', [cos(a) * 0.34, 0.06 + sin(a) * 0.34, 0], [cos(a) * 0.52, 0.06 + sin(a) * 0.52, 0], 0.03); });
  const drops = [0, 1].map(() => { const g = front(G, 0, 1.4, 0); ball(g, '#6fd0ff', 0.09, 0, -0.04, 0); const c = add(g, new THREE.ConeGeometry(0.083, 0.16, 12), '#6fd0ff', 0, 0.09, 0); return g; });
  return { G, tick(u) {
    base.tick(u);
    const t = u * 10; G.updateMatrixWorld(true); const h = body.localToWorld(new THREE.Vector3(0, 1.0, 0));
    bulb.position.set(h.x, h.y + 0.5, h.z); show(bulb, pop(4.6, 6.0, t, 0.2) * 1.05); rays.forEach((r) => { r.visible = sin(t * 14) > -0.55; });
    drops.forEach((g, i) => { let k = -1; for (const a of [0.7, 1.75, 3.05, 4.0]) { const q = (t - a - i * 0.22) / 0.55; if (q > 0 && q < 1) k = q; }
      const s = i ? 1 : -1; g.position.set(h.x + s * (0.56 + 0.22 * k) * 0.85, h.y - 0.02 + 0.2 * k - 0.35 * k * k, h.z - s * (0.56 + 0.22 * k) * 0.52); g.rotation.z = -s * (0.5 + 0.9 * k); show(g, k <= 0 ? 0 : min(1, sin(Math.PI * k) * 2)); });
  } };
}
sketch('errand-smith-jit--sign', smithSign, 1.76, 1.1, 0, 10);

}

{ // from a8
// Agent 8's critters: rough models. Creatures face +x. Everything moves by continuous values of u.


const PI = Math.PI, abs = Math.abs, lerp = (a, b, k) => a + (b - a) * k;
const E = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)); // up over a..b, down over c..d
const blink = (u, ...at) => 1 - at.reduce((s, a) => s + E(a - 0.03, a, a, a + 0.03, u), 0);
const zero = (k) => max(1e-4, k);
const loose = (o) => { o.userData.detached = true; return o; }; // meant to come apart
const scenery = loose;
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; }; // a colour that can blend
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
const V = (a) => new THREE.Vector3(...a);
// an eye that shuts by closing: returns set(open 0..1)
function eye(p, x, y, z, r, s = Math.sign(z) || 1, lid = INK) {
  const g = grp(p, x, y, z), o = grp(g); ball(o, '#fff6d8', r, 0, 0, 0); ball(o, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, lid, [[-r, 0.01, s * r * 0.8], [0, -r * 0.35, s * r * 1.08], [r, 0.01, s * r * 0.8]], r * 0.22);
  const set = (k) => { o.scale.y = max(0.1, k); o.scale.z = 0.7 + 0.3 * k; shut.scale.setScalar(zero(1 - k * 1.6)); };
  set(1); return set;
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };
// a limb that stays joined to both of its ends: set(a, b)
function limb(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), ea = ball(p, c, r, 0, 0, 0), eb = ball(p, c, r2, 0, 0, 0), up = new THREE.Vector3(0, 1, 0);
  return (a, b) => { const A = V(a), d = V(b).sub(A), len = d.length(); o.position.copy(A).addScaledVector(d, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); ea.position.set(...a); eb.position.set(...b); };
}
// a walking foot after distance d: planted (moving back under the body) for `duty` of a stride L, then lifted forward
function gait(d, off, L, h = 0.1, duty = 0.6) {
  const p = (((d / L + off) % 1) + 1) % 1, a = (L * duty) / 2;
  if (p < duty) return { x: a - 2 * a * (p / duty), y: 0 };
  const q = (p - duty) / (1 - duty); return { x: -a + 2 * a * (0.5 - 0.5 * cos(PI * q)), y: h * sin(PI * q) };
}

// ---- the impossible anatomy. These stages are turned to face the camera, so a model's own x is the picture's left to right.
const facing = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const cyl = (p, c, r, len, x, y, z, r2 = r, n = 20) => add(p, new THREE.CylinderGeometry(r2, r, len, n), c, x, y, z);
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);


// ---- snails. Constant: butter-yellow foot with a coral stripe, two tall eye stalks with big eyes
const BUTTER = '#e9d85c', CORAL = '#e8705a';
function snailBody(p) {
  const g = grp(p), F = grp(g);
  ball(F, BUTTER, 0.18, 0, 0.11, 0, 3.6, 0.65, 1.15); for (const s of [-1, 1]) tube(F, CORAL, [[-0.55, 0.12, s * 0.19], [0, 0.14, s * 0.212], [0.5, 0.12, s * 0.19]], 0.022);
  const H = grp(F, 0.56, 0.2, 0); ball(H, BUTTER, 0.2, 0, 0, 0, 1, 1.15, 0.95); tube(H, INK, [[0.19, -0.04, -0.07], [0.205, -0.08, 0], [0.19, -0.04, 0.07]], 0.016);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.03, 0.14, s * 0.1); rod(q, BUTTER, [0, 0, 0], [0.09, 0.34, s * 0.08], 0.045, 0.035); const tip = grp(q, 0.1, 0.39, s * 0.09); const set = eye(tip, 0, 0, 0, 0.105, s); return { q, set }; });
  return { g, F, H, stalks, pose(u, lean, shutK = 1, n = 3) { stalks.forEach(({ q, set }, i) => { q.rotation.z = lean + 0.2 * sin(u * TAU * n + i * 2.2); q.rotation.x = 0.08 * sin(u * TAU * (n + 1) + i); set(shutK * blink(u, 0.2 + i * 0.01, 0.7 + i * 0.01)); }); } };
}
// glide: how far along its foot ripple it is
const ripple = (B, d) => { const c = sin(d * TAU * 3); B.F.scale.set(1 + 0.1 * c, 1 - 0.06 * c, 1); };
function coil(p, c1, c2, R) { // a flat round spiral shell
  const g = grp(p); ball(g, c1, R, 0, 0, 0, 1, 1, 0.5);
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.2, r = R * 0.82 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * (R * 0.5 * Math.sqrt(max(0, 1 - (r / R) ** 2)) + 0.008)]); } tube(g, c2, pts, 0.028); }
  return g;
}

function snailJit() {
  const { G, R } = facing(), Rd = 0.52, orange = '#f0903a', yellow = '#ffe86a', X0 = -0.5, X1 = 0.35, steel = '#8d97b0';
  const W = grp(R), S0 = grp(W); // S0: the whole snail
  const D = grp(S0); // the drum, which turns over: mouth on one face, walking foot on the other
  const body = cyl(D, orange, Rd, 0.5, 0, 0, 0, Rd, 32); body.rotation.x = PI / 2;
  for (const s of [-1, 1]) { ring(D, '#b8561f', Rd - 0.02, 0.045, 0, 0, s * 0.25); const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.1, r = 0.4 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * 0.262]); } tube(D, yellow, pts, 0.032); }
  // face one: the pouring mouth
  const M = grp(D, 0, Rd - 0.04, 0);
  add(M, new THREE.LatheGeometry([[0.19, 0], [0.19, 0.1], [0.3, 0.26], [0.36, 0.3], [0.28, 0.29]].map(([x, y]) => new THREE.Vector2(x, y)), 28), '#c8561f');
  const melt = cyl(M, yellow, 0.26, 0.04, 0, 0.26, 0); loose(melt);
  const lidH = grp(M, -0.34, 0.31, 0), lid = grp(lidH, 0.34, 0, 0); cyl(lid, '#8a4020', 0.36, 0.07, 0, 0, 0); ball(lid, '#8a4020', 0.07, 0, 0.07, 0);
  // face two: the foot, on the opposite side of the drum's turn
  const F = grp(D, -Rd - 0.07, 0, 0);
  ball(F, BUTTER, 0.17, 0, 0, 0, 1.15, 3.35, 1.3); for (const y of [-0.34, -0.12, 0.12, 0.34]) ball(F, '#c9a83a', 0.075, -0.14, y, 0, 1, 0.75, 2.1); for (const s of [-1, 1]) tube(F, CORAL, [[0, -0.5, s * 0.19], [-0.02, 0, s * 0.228], [0, 0.5, s * 0.19]], 0.025);
  // the head rides the hub and never turns over
  const H = grp(S0, 0.78, 0, 0.12); ball(H, BUTTER, 0.2, 0, 0, 0, 1, 1.15, 0.95); tube(H, INK, [[0.19, -0.04, -0.07], [0.205, -0.08, 0], [0.19, -0.04, 0.07]], 0.016);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.02, 0.14, s * 0.1); rod(q, BUTTER, [0, 0, 0], [0.09, 0.34, s * 0.08], 0.045, 0.035); const tp = grp(q, 0.1, 0.39, s * 0.09); const set = eye(tp, 0, 0, 0, 0.11, s); return { q, set }; });
  const neck = limb(S0, BUTTER, 0.14, 0.16); const hub = ball(S0, BUTTER, 0.12, 0, 0, 0.27, 1, 1, 0.6);
  // the tap
  const tx = X0, TY = 2.02; R.position.set(0.05, 0, -0.1);
  loose(rod(R, steel, [-1.5, 0, -0.55], [-1.5, TY, -0.55], 0.06)); loose(rod(R, steel, [-1.5, TY, -0.55], [tx, TY, 0], 0.06)); loose(ball(R, steel, 0.075, -1.5, TY, -0.55)); loose(ball(R, steel, 0.08, tx, TY, 0)); loose(rod(R, steel, [tx, TY, 0], [tx, TY - 0.2, 0], 0.09)); loose(bx(R, '#5a6478', 0.3, 0.06, 0.3, -1.5, 0.03, -0.55));
  const drops = [0, 1, 2].map(() => loose(ball(R, '#ffc23a', 0.1, 0, 0, 0, 1, 1.5, 1)));
  return { G, parts: { R, W, D }, tick(u) {
    // .0-.22 filled from the tap; .24 lid shuts; .28-.40 turns over; .42-.82 runs out, turns, back; .84-.96 turns back over
    const over = S(0.29, 0.41, u) * (1 - S(0.84, 0.95, u)), hop = sin(PI * S(0.28, 0.42, u)) + sin(PI * S(0.83, 0.96, u));
    const c1 = S(0.43, 0.56, u), t1 = S(0.56, 0.62, u), c2 = S(0.62, 0.76, u), t2 = S(0.76, 0.82, u), x = X0 + (X1 - X0) * (c1 - c2);
    W.position.x = x; W.rotation.y = PI * (t1 + t2);
    const cy = lerp(Rd + 0.02, Rd + 0.21, over) + 0.42 * hop + 0.035 * abs(sin((c1 + c2) * PI * 5)) + 0.008 * sin(u * TAU * 8);
    D.position.set(0, cy, 0); D.rotation.z = (PI / 2) * over;
    const rain = 1 - S(0.19, 0.23, u) + S(0.955, 0.995, u), full = S(0.0, 0.2, u) * (1 - S(0.45, 0.8, u)) + S(0.99, 1, u) * 0;
    melt.scale.setScalar(zero(max(full, 0.25 * rain))); melt.position.y = 0.2 + 0.09 * full + 0.012 * sin(u * TAU * 20) * rain;
    lidH.rotation.z = 2.0 * (1 - S(0.22, 0.27, u) + S(0.94, 0.985, u));
    const creep = (c1 + c2) * TAU * 6; F.scale.set(1 + 0.1 * sin(creep), 1 + 0.06 * sin(creep) + 0.04 * sin(u * TAU * 10) * (1 - over), 1);
    F.rotation.z = 0.12 * sin(u * TAU * 12) * (1 - over);
    const hy = lerp(cy - 0.15, cy - 0.31, over), nod = E(0.2, 0.24, 0.27, 0.3, u);
    H.position.set(0.8, hy + 0.012 * sin(u * TAU * 8 + 1) - 0.05 * nod, 0.12);
    neck([0.33, cy - 0.22, 0.16], [H.position.x - 0.04, H.position.y - 0.04, 0.12]); hub.position.set(0.33, cy - 0.22, 0.17);
    const lookup = E(0.02, 0.06, 0.18, 0.22, u);
    stalks.forEach(({ q, set }, i) => { q.rotation.z = 0.5 * lookup - 0.35 * E(0.43, 0.46, 0.74, 0.78, u) + 0.14 * sin(u * TAU * 4 + i * 2); set(blink(u, 0.12 + i * 0.01, 0.66) * (1 - 0.7 * E(0.31, 0.33, 0.37, 0.4, u))); });
    drops.forEach((d, i) => { const f = (u * 9 + i / 3) % 1; const top = cy + Rd + 0.2; d.scale.setScalar(zero(rain * S(0, 0.15, f) * (1 - S(0.9, 1, f)))); d.scale.y *= 1.5; d.position.set(tx, TY - 0.25 - (TY - 0.25 - top) * f * (0.4 + 0.6 * f), 0); });
  } };
}


function snailSign() {
  const base = snailJit(), G = base.G, { R, W, D } = base.parts;
  const holder = grp(R); holder.userData.detached = true; const L = lock(holder, '#ffd23e', 0.72);
  return { G, tick(u) {
    base.tick(u);
    const open = 1 - S(0.245, 0.275, u) * (1 - S(0.93, 0.955, u));
    holder.position.set(W.position.x + 0.56, D.position.y + 0.97, 0.1);
    L.userData.shackle.position.y = 0.17 * open; L.userData.shackle.rotation.z = -0.2 * open;
    show(holder, pop(0.14, 0.995, u, 0.04) * (1 + 0.3 * sin(Math.PI * S(0.25, 0.32, u))));
  } };
}
sketch('snail-jit--sign', snailSign, 1.5, 1.04, 0, 9);

}

{ // from 005a9eec4 a2
// Agent 2's critters. Faces +x, floor y 0, u 0..1 loops. Every visible value is a smooth, looping function of u.
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));            // eases up a..b, down c..d
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // one soft bump
const kf = (u, keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], S(keys[i - 1][0], keys[i][0], u)); return keys[keys.length - 1][1]; };
const frac = (v) => v - floor(v);
const blink = (u, ...at) => at.reduce((k, t) => k * (1 - 0.92 * hump(t - 0.025, t + 0.025, u)), 1);
const scenery = loose_ => { loose_.userData.detached = true; return loose_; };
const loose = (o) => { o.userData.detached = true; return o; };
// a limb piece that always reaches from a to b
function bone(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c); o.set = (a, b) => { const A = V(...a), d = V(...b).sub(A), l = max(1e-3, d.length()); o.scale.set(1, l, 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; return o; }
// hip -> bent joint -> foot, with balls at the three places
function limb(p, c, r, len, foot = [1.5, 0.75, 1.1]) {
  const a = bone(p, c, r, r * 0.85), b = bone(p, c, r * 0.85, r * 0.7), h = ball(p, c, r, 0, 0, 0), k = ball(p, c, r * 0.9, 0, 0, 0), f = ball(p, c, r * 1.1, 0, 0, 0, ...foot);
  const L = { meshes: [a, b, h, k, f], foot: f, set(H, F, bend) { const d = V(...F).sub(V(...H)), l = d.length(), mid = V(...H).addScaledVector(d, 0.5), n = V(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); a.set(H, K); b.set(K, F); h.position.set(...H); k.position.set(...K); f.position.set(...F); } };
  return L;
}
// a planted walking foot: distance s travelled so far; returns where along the path the foot is and how high
function step(s, stride, phase, lift) { const p = frac(s / stride + phase), stance = 0.65; if (p < stance) return [s + stride * (stance / 2 - p), 0]; const k = (p - stance) / (1 - stance); return [s + stride * (-stance / 2 + stance * S(0, 1, k)), lift * sin(PI * k)]; }
const world = (o, q) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(...q)).toArray(); };
const own = (mesh, c) => { mesh.material = m(c).clone(); return mesh; };
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
function eye(p, x, y, z, r = 0.08) { const g = grp(p, x, y, z), s = z < 0 ? -1 : 1; ball(g, '#fff8e0', r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.55, 0.005, s * r * 0.5); return g; }


function chameleon() {
  const G = new THREE.Group(), GREEN = '#6fd83f', DARK = '#2f9a4a', ORANGE = '#ff8b3d';
  scenery(rod(G, '#c9a46a', [-0.35, 0, -0.1], [-0.35, 0.75, -0.1], 0.1)); scenery(rod(G, '#c9a46a', [-1.3, 0.75, -0.05], [1.35, 0.75, -0.05], 0.085));
  const skin = m(GREEN).clone(), dark = m(DARK).clone(), stripe = m('#ffe23a').clone();
  const morph = (p, mat, x0, x1, grow) => { const g = new THREE.BoxGeometry(2, 2, 2, x1 - x0 > 1.5 ? 16 : 2, 12, 12), o = add(p, g, GREEN); o.material = mat; const base = g.attributes.position.array.slice(); o.shape = (sq) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const cx = mix(x0, x1, (base[3 * i] + 1) / 2), cy = base[3 * i + 1], cz = base[3 * i + 2], n = Math.hypot(cx, cy, cz); const e = [cx, cy * Math.sqrt(max(0, 1 - cx * cx)) / max(1e-6, Math.hypot(cy, cz)) * max(Math.abs(cy), Math.abs(cz)), cz * Math.sqrt(max(0, 1 - cx * cx)) / max(1e-6, Math.hypot(cy, cz)) * max(Math.abs(cy), Math.abs(cz))]; P.setXYZ(i, mix(e[0] * 0.44, cx * 0.33, sq) * grow, mix(e[1] * 0.3, cy * 0.33, sq) * grow, mix(e[2] * 0.21, cz * 0.27, sq) * grow); } P.needsUpdate = true; g.computeVertexNormals(); }; return o; };
  const B = grp(G), bodyM = morph(B, skin, -1, 1, 1), stripes = [-0.45, 0.02, 0.49].map((x) => morph(B, stripe, x - 0.09, x + 0.09, 1.035));
  const crest = [...Array(6)].map((_, i) => { const c = add(B, new THREE.ConeGeometry(0.07, 0.16, 6), DARK); c.material = dark; return c; });
  const H = grp(B); const hm = ball(H, GREEN, 0.21, 0, 0, 0, 1.2, 0.95, 0.85); hm.material = skin; const casque = add(H, new THREE.ConeGeometry(0.15, 0.32, 8), DARK, -0.06, 0.2, 0); casque.material = dark; casque.rotation.z = 0.5;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.05, s * 0.18); ball(e, '#ffe23a', 0.125, 0, 0, 0); const pupil = grp(e); ball(pupil, INK, 0.05, 0, 0, s * 0.11); return { e, pupil, s }; });
  const tail = grp(B), tseg = [...Array(30)].map((_, i) => { const q = ball(tail, GREEN, 0.085 * (1 - i / 45), 0, 0, 0); q.material = skin; return q; });
  const legs = [[0.24, 1], [0.24, -1], [-0.24, 1], [-0.24, -1]].map(([x, s]) => { const l = limb(G, DARK, 0.065, 0.42); l.meshes.forEach((q) => { q.material = dark; }); return { x, s, l }; });
  const cube = loose(grp(G)); bx(cube, ORANGE, 0.55, 0.55, 0.55, 0, 0, 0); const orb = loose(grp(G)); ball(orb, '#e04fa8', 0.3, 0, 0, 0); ball(orb, '#ffd0ee', 0.09, 0.02, 0.14, 0.26);
  return { G, tick(u) {
    // box arrives (.06-.2), he looks, becomes it (.24-.36); box goes; becomes lizard; ball comes, he makes a box anyway, sees, pops back
    const sq = kf(u, [[0, 0], [0.22, 0], [0.25, -0.06], [0.34, 1.08], [0.37, 1], [0.48, 1], [0.54, 0], [0.66, 0], [0.73, 1], [0.8, 1], [0.835, -0.1], [0.88, 0], [1, 0]]), k = max(0, min(1, sq));
    const orange = kf(u, [[0, 0], [0.24, 0], [0.34, 1], [0.48, 1], [0.54, 0], [0.66, 0], [0.73, 1], [0.8, 1], [0.84, 0], [1, 0]]);
    blend(skin, GREEN, ORANGE, orange); blend(dark, DARK, '#c2571c', orange); blend(stripe, '#ffe23a', '#ffb066', orange);
    const pop = hump(0.81, 0.93, u), br = sin(u * TAU * 7);
    B.position.set(-0.55 - 0.1 * pop + 0.02 * sin(u * TAU * 2), 1.1 + 0.014 * br + 0.04 * k + 0.09 * pop, -0.05); B.rotation.z = 0.2 * pop;
    bodyM.shape(sq); stripes.forEach((o) => o.shape(sq));
    crest.forEach((c, i) => { const x = -0.3 + i * 0.11; c.position.set(x, mix(0.3 * Math.sqrt(max(0, 1 - (x / 0.44) ** 2)), 0.33, k) + 0.04 * (1 - k), 0); c.scale.setScalar(1 - 0.45 * k); });
    H.position.set(mix(0.46, 0.27, k), mix(0.08, 0.1, k), 0); H.scale.setScalar(mix(1, 0.72, k));
    const look = win(0.14, 0.2, 0.46, 0.52, u) - 0.9 * win(0.54, 0.6, 0.66, 0.7, u) + win(0.76, 0.8, 0.9, 0.95, u);
    eyes.forEach(({ e, pupil, s }, i) => { pupil.rotation.y = s * (0.95 * max(0, look)) + 0.5 * sin(u * TAU * 3 + i * 2.5) * (1 - Math.abs(look)); e.position.z = s * mix(0.18, 0.29, k); e.scale.setScalar(blink(u, 0.03, 0.57) * (1 + 0.55 * hump(0.79, 0.93, u))); });
    const curl = 1 - 0.8 * hump(0.81, 0.95, u); tseg.forEach((q, i) => { const f = i / 29, an = 1.55 + f * 6.8 * curl, r = 0.3 * (1 - f * 0.72); const round = [-0.38 - 0.02 + cos(an) * r - (1 - curl) * f * 0.5, -0.3 + sin(an) * r + 0.015 * br * f, 0]; q.position.set(round[0] - 0.02, round[1], 0); });
    const sh = mix(1, 1.12, k); legs.forEach(({ x, s, l }) => { const hip = world(B, [x * sh, mix(-0.17, -0.25, k), s * 0.14]); const grip = [-0.55 + x * 1.15, 0.84, -0.05 + s * 0.1], hang = world(B, [x * 1.5, -0.45, s * 0.2]); l.set(hip, grip, [x > 0 ? 1 : -1, 0.2, s]); });
    const cx = kf(u, [[0, 1.3], [0.06, 1.3], [0.2, 0.45], [0.42, 0.45], [0.53, 1.3], [1, 1.3]]), cs = max(0.001, kf(u, [[0, 0.001], [0.05, 0.001], [0.11, 1], [0.45, 1], [0.54, 0.001], [1, 0.001]]));
    cube.position.set(cx, 0.835 + 0.275 * cs + 0.1 * hump(0.2, 0.26, u), -0.05); cube.scale.setScalar(cs); cube.rotation.z = -0.1 * hump(0.06, 0.2, u);
    const ox = kf(u, [[0, 1.3], [0.56, 1.3], [0.74, 0.42], [0.8, 0.3], [0.86, 0.4], [0.97, 1.3], [1, 1.3]]), os = max(0.001, kf(u, [[0, 0.001], [0.56, 0.001], [0.62, 1], [0.9, 1], [0.99, 0.001], [1, 0.001]]));
    orb.position.set(ox, 0.835 + 0.3 * os, -0.05); orb.scale.setScalar(os); orb.rotation.z = -(ox - 1.3) / 0.3;
  } };
}


function chameleonSign() {
  const base = chameleon(), G = base.G;
  const BX = -0.58, BY = 1.98;
  const cloud = front(G, BX, BY, 0);
  const puff = grp(cloud, 0, 0, -0.35); for (const [x, y, r] of [[0, 0, 0.36], [-0.32, -0.02, 0.24], [0.32, -0.02, 0.24], [-0.17, 0.17, 0.25], [0.17, 0.17, 0.25], [-0.17, -0.15, 0.23], [0.17, -0.15, 0.23]]) ball(puff, '#f4f6ff', r, x, y, 0, 1, 1, 0.3);
  const dots = [[-0.34, 1.53, 0.075], [-0.21, 1.4, 0.05]].map(([x, y, r]) => { const g = front(G, x, y, 0); ball(g, '#f4f6ff', r, 0, 0, 0); return g; });
  const want = grp(cloud, 0, 0, 0.06); const box = grp(want); box.rotation.set(0.45, -0.6, 0, 'XYZ'); bx(box, '#ff8b3d', 0.3, 0.3, 0.3, 0, 0, 0);
  const no = grp(cloud, 0, 0, 0.34); const x1 = grp(no); for (const a of [-1, 1]) rod(x1, '#e8302c', [-0.27, -0.27 * a, 0], [0.27, 0.27 * a, 0], 0.065);
  return { G, tick(u) {
    base.tick(u);
    const k = pop(0.09, 0.5, u, 0.04) + pop(0.6, 0.93, u, 0.04);
    show(cloud, k); dots.forEach((g) => show(g, min(1, k)));
    cloud.position.y = BY + 0.025 * sin(u * TAU * 5);
    show(no, pop(0.79, 0.93, u, 0.025));
  } };
}
sketch('chameleon-jit--sign', chameleonSign, 1.6, 1.16, 0, 8);

}


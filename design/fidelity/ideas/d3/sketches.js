// Set d3: libraries and linker, with symbols. Each block starts from the critter's own code.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as SG from '../lib/signs.js';

// ======== from c1
const c1 = (() => {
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


function cardBot() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.42;
  const WOOD = '#b9773f', EDGE = '#7a4a24', BRASS = '#ffd45a';
  const C = grp(R), B = grp(C);
  bx(B, WOOD, 0.74, 0.34, 0.52, 0, 0.66, 0); bx(B, EDGE, 0.8, 0.07, 0.58, 0, 0.86, 0);
  for (const s of [-1, 1]) bx(B, WOOD, 0.07, 0.34, 0.52, s * 0.335, 0.33, 0); bx(B, EDGE, 0.74, 0.34, 0.05, 0, 0.33, -0.235); bx(B, EDGE, 0.74, 0.07, 0.56, 0, 0.15, 0);
  bx(B, '#2a2030', 0.52, 0.16, 0.04, 0, 0.69, 0.26);
  const visor = [-1, 1].map((s) => bx(B, '#7ff0ff', 0.11, 0.09, 0.03, s * 0.12, 0.69, 0.285));
  const dr = grp(B, 0, 0.33, 0); bx(dr, WOOD, 0.58, 0.27, 0.06, 0, 0, 0.27); bx(dr, EDGE, 0.54, 0.04, 0.48, 0, -0.11, 0.02); for (const s of [-1, 1]) bx(dr, EDGE, 0.035, 0.17, 0.48, s * 0.265, -0.03, 0.02);
  ball(dr, BRASS, 0.07, 0, -0.01, 0.33);
  const cards = [...Array(5)].map((_, i) => { const g = free(grp(dr, 0, -0.09, -0.16 + i * 0.085)); bx(g, i % 2 ? '#f6ecd2' : '#e4d4a8', 0.42, 0.22, 0.025, 0, 0.11, 0); bx(g, '#c23b32', 0.12, 0.05, 0.03, -0.12 + i * 0.06, 0.235, 0); return g; });
  const feet = [-1, 1].map((s) => ball(C, EDGE, 0.13, s * 0.22, 0.065, 0.04, 1.2, 0.6, 1.4));
  const legs = [-1, 1].map(() => link(C, EDGE, 0.05));
  const q = SG.face(R, 0, 1.25, 0.2); const hook = [[-0.13, 0.11], [-0.1, 0.21], [0.02, 0.25], [0.13, 0.19], [0.13, 0.08], [0.01, 0], [0, -0.09]].map(([x, y]) => [x, y, 0]); tube(q, '#ffe14a', hook, 0.055); ball(q, '#ffe14a', 0.065, 0, -0.23, 0);
  const hit = SG.face(R, 0, 1.3, 0.25); bx(hit, '#fff6dd', 0.56, 0.4, 0.05, 0, 0, 0); bx(hit, '#c23b32', 0.56, 0.07, 0.06, 0, 0.165, 0); SG.tick(hit, '#2fae45', 0.42, 0, -0.04).position.z = 0.09;
  return { G, tick(u) {
    const t = u * 7.5;
    const K = [[0, -0.42], [0.2, -0.42], [0.65, 0], [4.6, 0], [5.05, 0.4], [5.7, 0.4], [6.7, -0.42], [7.5, -0.42]];
    const X = kf(t, K), v = (kf(t + 0.05, K) - kf(t - 0.05, K)) / 0.1;
    const run = min(1, Math.abs(v) * 1.4);
    C.position.x = X;
    B.rotation.z = -0.13 * v + 0.05 * bump(t, 0.65, 0.95) - 0.05 * bump(t, 5.05, 5.35);
    B.position.y = 0.02 * Math.abs(sin(t * TAU * 3)) * run + 0.012 * sin(u * TAU * 8);
    feet.forEach((o, i) => { const s = i ? 1 : -1; o.position.y = 0.065 + 0.1 * max(0, s * sin(t * TAU * 3)) * run; place(legs[i], [s * 0.22, o.position.y, 0], [s * 0.22, 0.17 + B.position.y, 0]); });
    const open = over(t, 1.05, 1.55) * (1 - S(3.8, 4.2, t));
    dr.position.z = 0.44 * open;
    const pick = over(t, 2.85, 3.25) * (1 - S(3.5, 3.8, t));
    SG.show(q, SG.pop(0.6 / 7.5, 2.85 / 7.5, u)); q.position.set(X, 1.28 + 0.03 * sin(t * 9), 0.2); q.rotation.z = 0.14 * sin(t * 4);
    const up = S(2.85, 3.3, t), found = SG.pop(2.85 / 7.5, 4.75 / 7.5, u, 0.04); SG.show(hit, found); hit.position.set(X, L(0.6, 1.33, up), L(0.55, 0.25, up));
    cards.forEach((g, i) => { const flick = bump(t, 1.7 + i * 0.2, 2.05 + i * 0.2); g.rotation.x = 0.65 * flick - 0.15 * open * (i < 2 ? 1 : 0); g.position.y = -0.09 + 0.26 * flick * open + (i === 2 ? 0.34 * pick : 0); g.scale.setScalar(i === 2 ? 1 + 0.15 * pick : 1); });
    const look = env(t, 1.4, 1.6, 2.6, 2.9);
    visor.forEach((o, i) => { o.position.x = (i ? 1 : -1) * 0.12 + 0.03 * max(-1, min(1, v)) ; o.position.y = 0.69 - 0.035 * look; o.scale.y = blink(u, 0.03, 0.58, 0.72) * (1 + 0.5 * pick); });
  } };
}

function dust() {
  const G = new THREE.Group(), R = grp(G);
  const FL = '#a8a3b4', LIGHT = '#c6c1d0', FADE = '#c08a98';
  const C = grp(R), B = grp(C, 0, 0.45, 0), Sq = grp(B);
  ball(Sq, FL, 0.45, 0, 0, 0);
  for (let i = 0; i < 26; i++) { const y = 1 - (i + 0.5) / 26 * 1.75, r = Math.sqrt(1 - y * y), a = i * 2.4; const x = cos(a) * r, z = sin(a) * r; if (z > 0.62 && Math.abs(y) < 0.55) continue; ball(Sq, i % 3 ? FL : LIGHT, 0.15 + 0.03 * (i % 2), x * 0.39, max(-0.27, y * 0.39), z * 0.39); }
  const eyes = [-1, 1].map((s) => { const e = grp(Sq, s * 0.16, 0.03, 0.43); ball(e, PALE, 0.11, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.06, 0, 0, 0.05, 1, 1, 0.6); const lid = bx(Sq, '#5c5670', 0.2, 0.035, 0.05, s * 0.16, 0.03, 0.505); return { e, q, lid }; });
  const bow = grp(Sq, 0.2, 0.46, 0.14); for (const s of [-1, 1]) { ball(bow, FADE, 0.12, s * 0.13, 0.02 + s * 0.015, 0, 1.2, 0.65, 0.45); tube(bow, FADE, [[0, 0, 0], [s * 0.07, -0.09, 0.08], [s * 0.15, -0.17, 0.13]], 0.026); } ball(bow, '#96606e', 0.065, 0, 0, 0.02);
  const puffs = [...Array(14)].map((_, i) => free(ball(R, i % 2 ? '#efe6cc' : '#d8d2c4', i % 3 ? 0.065 : 0.1, 0, 0, 0)));
  const zs = [0, 1, 2].map(() => { const g = SG.face(R, 0, 0, 0); SG.zed(g, '#bfe0ff'); return g; });
  return { G, tick(u) {
    const t = u * 9;
    const roll = kf(t, [[0, 0], [1.6, 0], [2.4, 1], [3.0, 1], [3.8, 0], [9, 0]]);
    const gasp = env(t, 4.3, 5.2, 5.35, 5.55), sneeze = bump(t, 5.35, 5.9);
    const breath = sin(u * TAU * 5);
    C.position.x = 0.45 * roll - 0.1 * sneeze;
    B.rotation.z = -1.25 * roll + 0.22 * gasp - 0.34 * sneeze;
    B.position.y = 0.45 + 0.16 * bump(t, 5.4, 5.85) + 0.02 * bump(t, 1.6, 2.4);
    const sx = 1 - 0.1 * gasp + 0.18 * bump(t, 5.45, 5.75), sy = 1 + 0.04 * breath * (1 - gasp) + 0.16 * gasp - 0.2 * bump(t, 5.45, 5.75) - 0.12 * bump(t, 5.85, 6.2);
    Sq.scale.set(sx, sy, sx); Sq.position.y = -0.4 * (1 - sy) * cos(B.rotation.z);
    const wake = env(t, 4.2, 4.6, 5.2, 5.35), half = env(t, 6.2, 6.5, 6.9, 7.3);
    eyes.forEach(({ e, q, lid }) => { const open = max(wake, 0.45 * half); e.scale.y = max(0.08, open); q.position.set(0, 0, 0.05); q.scale.y = max(0.08, open); lid.position.y = 0.03 - 0.015 * (1 - open) + 0.11 * open; lid.rotation.z = 0; });
    bow.rotation.z = 0.06 * breath - 0.3 * sneeze + 0.2 * sin((t - 5.6) * 16) * env(t, 5.6, 5.8, 6.2, 6.7);
    puffs.forEach((o, i) => { const k = min(1, max(0, (t - 5.45 - (i % 3) * 0.05) / 1.1)), side = i % 2 ? -1 : 1, a = -0.5 + ((i * 5) % 14) * 0.1, d = 0.5 + 0.75 * Math.sqrt(k) * (0.45 + 0.55 * ((i * 3) % 5) / 4); o.position.set(C.position.x + side * cos(a) * d, max(0.1, 0.42 + sin(a) * d * 0.6 - 0.3 * k * k), 0.3); size(o, k <= 0 ? 0 : (1 - S(0.6, 1, k)) * S(0, 0.12, k)); });
    // asleep from the end of the sneeze to the roll, across the join
    zs.forEach((g, i) => { const w = ((t - 6.9 + 9) % 9), k = (w / 1.2 - i / 3) % 1, on = w > i * 0.4 && w < 3.4 ? min(1, (3.4 - w) / 0.3) : 0, q = (k + 1) % 1; g.position.set(C.position.x + 0.55 + 0.36 * q, 0.92 + 0.5 * q, 0.3); SG.show(g, on * (0.18 + 0.24 * q) * S(0, 0.12, q) * (1 - S(0.85, 1, q))); });
  } };
}

function quill() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.28; R.position.x = 0.06;
  const BLUE = '#3553a0', GOLD = '#e0b050';
  const board = free(grp(R)); bx(board, '#a8703f', 2.3, 0.1, 1.1, -0.1, -0.06, 0.05); for (const z of [-0.2, 0.16]) bx(board, '#6b3f26', 2.3, 0.012, 0.015, -0.1, -0.008, z);
  const STOP = 0.6; bx(board, '#ec3b36', 0.11, 0.03, 1.12, STOP, 0, 0.05);
  const warn = SG.face(R, 0, 0, 0); SG.bang(warn, '#ff5a52');
  const drops = [0, 1, 2].map(() => free(ball(R, '#ff5a52', 0.065, 0, 0, 0, 0.8, 1.3, 0.8)));
  const pool = free(ball(R, '#ff5a52', 0.18, 1.2, -0.4, 0.46, 1, 0.22, 0.8));
  const inks = [...Array(29)].map((_, i) => { const x = -0.48 + i * 0.055; const d = free(bx(R, x > 0.6 ? '#ff5a52' : '#9fe0ff', 0.095, 0.045, 0.15, x, 0.005, 0.46 + 0.07 * sin(i * 1.5))); return { d, x }; });
  for (let i = 0; i < 4; i++) inks.push({ d: free(bx(R, '#ff5a52', 0.08, 0.09, 0.15, 1.08, -0.04 - i * 0.075, 0.46)), x: 1.09 + i * 0.05 });
  const C = grp(R), pot = grp(C);
  ball(pot, BLUE, 0.31, 0, 0.42, 0, 1, 0.92, 1); rod(pot, BLUE, [0, 0.62, 0], [0, 0.84, 0], 0.13); ring(pot, GOLD, 0.14, 0.035, 0, 0.84, 0).rotation.x = PI / 2; ball(pot, INK, 0.11, 0, 0.845, 0, 1, 0.12, 1);
  const eyes = [-1, 1].map((s) => eye(pot, s * 0.12, 0.47, 0.285, 0.095));
  bx(C, GOLD, 0.56, 0.06, 0.4, 0, 0.15, 0);
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((t) => { const w = grp(C, s * 0.22, 0.12, t * 0.23); ring(w, GOLD, 0.085, 0.035, 0, 0, 0); bx(w, GOLD, 0.16, 0.03, 0.03, 0, 0, 0); return w; }));
  const Fe = grp(C); rod(Fe, '#2a2636', [0, 0, 0], [0, 0.14, 0], 0.012, 0.045); rod(Fe, '#cdbb8a', [0, 0.12, 0], [0, 1.0, 0], 0.03, 0.014);
  const vane = grp(Fe, 0, 0.45, 0); ball(vane, '#f7f4ea', 0.19, 0, 0.12, 0, 0.85, 1.6, 0.18); ball(vane, '#ffffff', 0.14, 0.03, 0.4, 0, 0.8, 1.4, 0.18);
  const arm = link(C, GOLD, 0.04), knot = ball(C, GOLD, 0.07, 0, 0, 0);
  return { G, tick(u) {
    const t = u * 7;
    const nx = kf(t, [[0, -0.48], [0.4, -0.48], [3.4, 1.26], [4.9, 1.26], [6.7, -0.48], [7, -0.48]]);
    const writing = env(t, 0.35, 0.55, 3.2, 3.45), back = env(t, 4.9, 5.1, 6.5, 6.8);
    const nod = sin(t * TAU * 3.5) * writing;
    const teeter = env(t, 3.4, 3.6, 3.95, 4.15), look = env(t, 3.95, 4.3, 4.7, 5.0);
    const cx = nx - 0.65;
    C.position.x = cx; C.scale.setScalar(1.22); wheels.forEach((w) => { w.rotation.z = -cx / 0.12; });
    pot.rotation.z = 0.05 * nod - 0.22 * teeter * sin((t - 3.4) * 9) + 0.06 * look; pot.position.y = 0.012 * sin(u * TAU * 9);
    pot.rotation.y = -0.75 * look;
    const nib = [(0.5 - 0.04 * back), 0.02 + 0.2 * max(back, teeter, look) + 0.015 * Math.abs(nod), 0.38 + 0.06 * nod];
    Fe.position.set(...nib); Fe.rotation.z = -0.28 + 0.1 * nod + 0.3 * look; vane.rotation.z = 0.1 * sin(u * TAU * 8) - 0.12 * nod;
    const hold = [nib[0] - sin(Fe.rotation.z) * 0.34, nib[1] + cos(Fe.rotation.z) * 0.34, nib[2]];
    place(arm, [0.12, 0.45, 0.1], hold); knot.position.set(...hold);
    eyes.forEach(({ e, q }) => { q.position.set(0.035 * writing - 0.05 * look, -0.03 * writing, 0.043); e.scale.y = blink(u, 0.04, 0.66, 0.84); e.scale.x = e.scale.z = 1 + 0.25 * look; });
    const nxAt = (v) => kf(v, [[0, -0.48], [0.4, -0.48], [3.4, 1.26], [7, 1.26]]);
    let cross = 0.4; while (nxAt(cross) < STOP && cross < 3.4) cross += 0.02;
    SG.show(warn, 0.55 * SG.pop(cross / 7, 4.9 / 7, u)); warn.position.set(C.position.x, 1.5 + 0.03 * sin(t * 12), 0.1);
    const spill = env(t, 3.0, 3.3, 5.3, 5.7); drops.forEach((o, i) => { const k = (t * 1.7 + i / 3) % 1; o.position.set(1.2, -0.02 - 0.36 * k * k, 0.46); size(o, spill * S(0, 0.15, k)); }); size(pool, S(3.1, 4.4, t) * (1 - S(5.6, 6.2, t)));
    inks.forEach(({ d, x }) => { const k = S(x - 0.03, x + 0.03, nx) * (1 - S(5.0 + (x + 0.48) * 0.3, 5.5 + (x + 0.48) * 0.3, t)) * S(0, 0.5, t); size(d, k); });
  } };
}

function standIn() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.12;
  const CB = '#c39462', EDGE = '#6e4a2a';
  // the marked spot on the floor, the thing both of them are about
  const SPOT = -0.05;
  const pad = free(grp(R, SPOT, 0, 0)); add(pad, new THREE.CylinderGeometry(0.42, 0.42, 0.03, 28), '#4a5680', 0, 0.01, 0); ring(pad, '#7ff08a', 0.42, 0.035, 0, 0.035, 0).rotation.x = PI / 2;
  // the cut-out: a painted copy of the lever on a brown card edge, with a prop leg
  const C = grp(R), body = grp(C, 0, 0.14, 0);
  bx(body, CB, 0.6, 0.29, 0.04, 0, 0.12, 0); bx(body, '#e6bd4e', 0.5, 0.19, 0.05, 0, 0.12, 0.003);
  bx(body, CB, 0.17, 0.6, 0.038, 0, 0.5, 0.001); bx(body, '#cfd2da', 0.08, 0.56, 0.05, 0, 0.5, 0.003);
  const top = grp(body, 0, 0.82, 0); add(top, new THREE.CylinderGeometry(0.27, 0.27, 0.042, 24), CB).rotation.x = PI / 2; add(top, new THREE.CylinderGeometry(0.21, 0.21, 0.014, 24), '#d8504a', 0, 0, 0.026).rotation.x = PI / 2;
  const eyes = [-1, 1].map((s) => eye(top, s * 0.085, 0.03, 0.045, 0.072));
  rod(body, EDGE, [0, 0.62, -0.03], [-0.44, -0.07, -0.16], 0.038);
  const feet = [-1, 1].map((s) => ball(C, EDGE, 0.1, s * 0.12, 0.08, 0.03, 1.2, 0.65, 1.3));
  // the real one: round, glossy, on wheels, with the same face
  const real = free(grp(R)); bx(real, '#ffd24a', 0.56, 0.24, 0.36, 0, 0.2, 0); bx(real, '#fff3b0', 0.52, 0.04, 0.38, 0, 0.3, 0);
  const H = grp(real, 0, 0.3, 0); rod(H, '#eef2fa', [0, 0, 0], [0, 0.7, 0], 0.055); const head = grp(H, 0, 0.82, 0); ball(head, '#ec3b36', 0.25, 0, 0, 0); ball(head, '#ff9a8a', 0.06, -0.11, 0.14, 0.16);
  const mine = [-1, 1].map((s) => eye(head, s * 0.095, 0.02, 0.235, 0.078));
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((z) => { const w = grp(real, s * 0.19, 0.085, z * 0.19); ring(w, INK, 0.058, 0.03, 0, 0, 0); bx(w, PALE, 0.11, 0.025, 0.025, 0, 0, 0); return w; }));
  const sparks = [[0.04, 1.54, 0.3], [0.42, 1.36, 0.34], [0.46, 0.75, 0.24]].map(([x, y, k]) => { const g = SG.face(R, x, y, 0.3); SG.star(g, '#fff27a', 1, 0, 0, 4, 0.13); return { g, x, y, k }; });
  return { G, tick(u) {
    const t = u * 8;
    const X = kf(t, [[0, 1.05], [1.0, 1.05], [2.0, 0.68], [3.1, 0.68], [3.9, SPOT], [5.3, SPOT], [6.5, 1.05], [8, 1.05]]);
    real.position.x = X; wheels.forEach((w) => { w.rotation.z = -X / 0.088; });
    H.rotation.z = -0.16 * bump(t, 3.8, 4.3) + 0.1 * bump(t, 4.3, 4.7);
    // the cut-out sees it coming, hops off the spot (turning, so it shows how thin it is), and later hops back
    const away = S(2.3, 3.2, t) * (1 - S(6.2, 7.2, t)), moving = env(t, 2.3, 2.4, 3.1, 3.2) + env(t, 6.2, 6.3, 7.1, 7.2), hop = moving * Math.abs(sin(away * PI * 2));
    C.position.set(L(SPOT, -0.92, away), 0.035 * (1 - away) + 0.24 * hop, -0.1 * away);
    C.rotation.y = 1.15 * moving * Math.abs(sin(away * PI));
    body.rotation.z = 0.07 * hop + 0.025 * sin(u * TAU * 4) - 0.06 * bump(t, 1.7, 2.2);
    feet.forEach((o, i) => { o.position.y = 0.08 + 0.05 * hop * (i ? 1 : 0.4); });
    const see = env(t, 1.3, 1.6, 6.0, 6.3);
    eyes.forEach(({ e, q }) => { q.position.set(0.03 * see, 0, 0.032); e.scale.y = blink(u, 0.07, 0.6, 0.95); });
    mine.forEach(({ e, q }) => { q.position.set(-0.03, 0, 0.035); e.scale.y = blink(u, 0.04, 0.52, 0.86); });
    sparks.forEach(({ g, x, y, k }, i) => { g.position.set(SPOT + x, y, 0.3); SG.show(g, k * 1.25 * SG.pop((3.9 + i * 0.18) / 8, (5.2 + i * 0.08) / 8, u, 0.035)); g.rotation.z = 0.5 * sin(t * 5 + i); });
  } };
}

function piece() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.14;
  const GREEN = '#86d24a', DEEP = '#3f8a3a';
  const sh = new THREE.Shape(), h = 0.33, r = 0.14;
  sh.moveTo(-h, -h); sh.lineTo(h, -h); sh.lineTo(h, -r * 0.7); sh.absarc(h + r * 0.7, 0, r, -PI * 0.75, PI * 0.75, false); sh.lineTo(h, h);
  sh.lineTo(r * 0.7, h); sh.absarc(0, h + r * 0.7, r, -PI * 0.25, PI * 1.25, false); sh.lineTo(-h, h);
  sh.lineTo(-h, r); sh.absarc(-h, 0, r, PI / 2, -PI / 2, true); sh.lineTo(-h, -h);
  const P = grp(R), body = grp(P); const slab = add(body, new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false, curveSegments: 16 }), GREEN, 0, 0, -0.1);
  const face = free(grp(P, 0, 0, 0.12)), eyes = [-1, 1].map((s) => eye(face, s * 0.12, 0.07, 0, 0.095));
  const mouth = bx(face, INK, 0.12, 0.035, 0.03, 0, -0.13, 0);
  const legs = [-1, 1].map(() => link(P, DEEP, 0.045)), feet = [-1, 1].map(() => ball(R, DEEP, 0.1, 0, 0, 0, 1.3, 0.65, 1.2));
  const post = free(grp(R, 1.0, 0, 0)); add(post, prism([[-0.12, 0], [0.16, 0], [0.16, 1.2], [-0.12, 1.2], [-0.12, 0.87], [0.08, 0.7], [-0.12, 0.53]], 0.26), '#9aa2c4', 0, 0, -0.13); bx(post, '#6a7398', 0.42, 0.08, 0.4, 0.02, 0.04, 0);
  const no = SG.face(R, 0.72, 1.45, 0.25); SG.cross(no, '#ff5a52');
  return { G, tick(u) {
    const t = u * 8;
    const T = [2.0, 3.0, 4.0];
    let k = 0; for (const a of T) k += SG.pop((a + 0.12) / 8, (a + 0.72) / 8, u, 0.025); SG.show(no, 0.52 * k);
    let back = 0; for (const a of T) back += bump(t, a - 0.55, a + 0.15);
    const base = kf(t, [[0, -0.85], [0.15, -0.85], [1.3, 0.3], [4.55, 0.3], [5.4, 0.3], [7.7, -0.85], [8, -0.85]]);
    let poke = 0; for (const a of T) poke += env(t, a - 0.02, a + 0.18, a + 0.28, a + 0.45);
    const x = base + 0.14 * poke;
    const walk = env(t, 0.15, 0.3, 1.15, 1.3) + env(t, 5.4, 5.6, 7.5, 7.7);
    let hop = 0; for (const a of [2.0, 3.0]) hop += bump(t, a + 0.45, a + 0.95);
    const shrug = bump(t, 4.6, 5.3);
    const y = 0.7 + 0.04 * walk * Math.abs(sin(t * TAU * 1.6)) + 0.3 * hop + 0.09 * shrug + 0.012 * sin(u * TAU * 7);
    P.position.set(x, y, 0);
    body.rotation.z = -PI / 2 * (S(2.55, 2.9, t) + S(3.55, 3.9, t)) - PI * S(5.5, 6.6, t) + 0.05 * sin(t * TAU * 1.6) * walk;
    body.rotation.z += 0.08 * sin((t - 4.2) * 22) * env(t, 4.3, 4.4, 4.55, 4.65);
    feet.forEach((o, i) => { const s = i ? 1 : -1, step = max(0, s * sin(t * TAU * 1.6)) * walk; o.position.set(x + s * 0.17 + 0.06 * walk * s * cos(t * TAU * 1.6), 0.06 + 0.12 * step + 0.24 * hop, 0.04); place(legs[i], [s * 0.15, -0.25, 0], [o.position.x - x, o.position.y - y, 0.04]); });
    const sad = env(t, 4.2, 4.45, 5.2, 5.5);
    face.position.y = -0.03 * sad;
    eyes.forEach(({ e, q }) => { q.position.set(0.04 * env(t, 0.9, 1.3, 4.2, 4.5) - 0.04 * env(t, 5.3, 5.6, 7.5, 7.8), -0.03 * sad, 0.043); e.scale.y = blink(u, 0.06, 0.7, 0.9) * (1 - 0.45 * sad); });
    mouth.scale.set(1 - 0.3 * sad, 1 + 2 * min(1, poke), 1);
  } };
}

function pigeon() {
  const G = new THREE.Group(), R = grp(G);
  const BLUE = '#8796bd', DEEP = '#535f88', NECK = '#57b59a', ORANGE = '#f08a4a', BRASS = '#ffd45a';
  const post = free(grp(R, 0.9, 0, 0)); rod(post, '#6a7398', [0, 0, 0], [0, 0.55, 0], 0.07); bx(post, '#9aa2c4', 0.44, 0.09, 0.4, 0, 0.58, 0); bx(post, '#6a7398', 0.32, 0.06, 0.32, 0, 0.03, 0);
  const C = grp(R), Y = grp(C), B = grp(Y); C.scale.setScalar(1.0);
  ball(B, BLUE, 0.27, 0, 0.42, 0, 1.3, 0.95, 0.95);
  const tail = grp(B, -0.3, 0.45, 0); ball(tail, DEEP, 0.17, -0.11, 0, 0, 1.5, 0.35, 0.75);
  const head = grp(B, 0.24, 0.6, 0); ball(head, NECK, 0.15, 0, 0.0, 0, 1, 1.25, 1); ball(head, BLUE, 0.19, 0.05, 0.19, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(head, 0.11, 0.23, s * 0.155); ball(e, PALE, 0.065, 0, 0, 0); ball(e, INK, 0.036, 0.033, 0, s * 0.04); return e; });
  add(head, new THREE.ConeGeometry(0.06, 0.16, 8), ORANGE, 0.29, 0.16, 0).rotation.z = -PI / 2;
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.02, 0.52, s * 0.23); const w = grp(g); ball(w, DEEP, 0.22, -0.07, -0.05, s * 0.02, 1.25, 0.7, 0.28); bx(w, PALE, 0.05, 0.19, 0.04, -0.2, -0.06, s * 0.07); return { g, w, s }; });
  const legs = [-1, 1].map(() => link(Y, ORANGE, 0.03)), feet = [-1, 1].map((s) => ball(Y, ORANGE, 0.065, 0, 0, 0, 1.6, 0.55, 1));
  const tag = grp(Y); bx(tag, BRASS, 0.13, 0.11, 0.06, 0, 0, 0); for (const s of [-1, 1]) bx(tag, BRASS, 0.022, 0.07, 0.03, s * 0.033, -0.08, 0);
  const curve = new THREE.CatmullRomCurve3([[-1.05, 0], [-0.85, 1.05], [0.25, 0.55], [0.3, 1.25], [-0.4, 1.2], [-0.25, 0.8], [0.45, 1.05], [0.9, 0.625]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const dot = (x, y, c) => { const o = free(ball(R, c, 0.06, x, y + 0.4, -0.3)); return o; };
  const lens = [...Array(26)].map((_, i) => (i + 1) / 27);
  const first = lens.map((k) => { const p = curve.getPointAt(k); return { o: dot(p.x, p.y, '#ffd45a'), k }; });
  const second = [...Array(10)].map((_, i) => { const k = (i + 0.5) / 10; return { o: dot(L(-1.05, 0.9, k), L(0, 0.625, k) + 0.06 * sin(PI * k), '#7ff08a'), k }; });
  const q = SG.face(R, 0, 0, 0); tube(q, '#ffe14a', [[-0.13, 0.11, 0], [-0.1, 0.21, 0], [0.02, 0.25, 0], [0.13, 0.19, 0], [0.13, 0.08, 0], [0.01, 0, 0], [0, -0.09, 0]], 0.055); ball(q, '#ffe14a', 0.065, 0, -0.23, 0);
  const bulb = SG.face(R, 0, 0, 0); ball(bulb, '#ffe14a', 0.19, 0, 0.07, 0); bx(bulb, '#aab4c4', 0.17, 0.14, 0.14, 0, -0.16, 0); for (let i = 0; i < 5; i++) { const a = i * PI / 4; rod(bulb, '#fff3b0', [cos(a) * 0.27, 0.07 + sin(a) * 0.27, 0], [cos(a) * 0.4, 0.07 + sin(a) * 0.4, 0], 0.028); }
  return { G, tick(u) {
    const t = u * 9;
    // slow searching flight, preen, drop back to the start, then straight there
    const k1 = S(0.9, 3.4, t), back = S(4.7, 5.6, t), k2 = min(1, max(0, (t - 6.15) / 0.55)), k3 = S(7.7, 8.7, t);
    let x = -1.05, y = 0, z = 0, dir = 1, air = 0;
    if (t < 4.7) { const p = curve.getPoint(k1); x = p.x; y = p.y; air = env(t, 0.85, 1.05, 3.2, 3.45); dir = kf(t, [[0, 1], [1.8, 1], [2.05, -1], [2.6, -1], [2.85, 1], [4.7, 1]]); }
    else if (t < 6.15) { x = L(0.9, -1.05, back); y = L(0.625, 0, back) + 0.3 * sin(PI * back); air = env(t, 4.65, 4.85, 5.4, 5.65); dir = kf(t, [[4.7, 1], [4.95, -1], [5.55, -1], [5.95, 1]]); }
    else if (t < 7.7) { const e = k2 * k2 * (3 - 2 * k2); x = L(-1.05, 0.9, e); y = L(0, 0.625, e) + 0.06 * sin(PI * e); air = env(t, 6.1, 6.2, 6.62, 6.78); }
    else { x = L(0.9, -1.05, k3); y = L(0.625, 0, k3) + 0.35 * sin(PI * k3); air = env(t, 7.65, 7.85, 8.5, 8.75); dir = kf(t, [[7.7, 1], [7.95, -1], [8.6, -1], [8.95, 1]]); }
    C.position.set(x, y, z);
    Y.rotation.y = -0.3 - (PI - 0.6) * (1 - dir) / 2;
    const preen = env(t, 3.6, 3.9, 4.3, 4.6), proud = env(t, 6.75, 7.0, 7.45, 7.7), rummage = sin(t * TAU * 4) * preen;
    const flap = sin(t * TAU * (t > 6.1 && t < 6.8 ? 4.5 : 3));
    B.position.y = -0.04 * air * flap + 0.012 * sin(u * TAU * 9) - 0.06 * bump(t, 6.0, 6.2);
    B.rotation.z = 0.12 * air - 0.25 * air * (t > 6.1 && t < 6.8 ? 1 : 0) - 0.06 * bump(t, 6.7, 7.0);
    B.scale.setScalar(1 + 0.08 * proud);
    head.rotation.y = 1.9 * preen * (1) ; head.rotation.z = -0.35 * preen + 0.08 * rummage + 0.3 * proud + 0.1 * sin(u * TAU * 10) * (1 - air) * (1 - preen) - 0.3 * bump(t, 0.05, 0.4);
    first.forEach(({ o, k }) => size(o, S(k, k + 0.03, k1) * (1 - S(4.4, 4.8, t)) * (t < 4.8 ? 1 : 0)));
    const k2e = k2 * k2 * (3 - 2 * k2); second.forEach(({ o, k }) => size(o, t > 6.15 ? S(k - 0.02, k + 0.06, k2e) * (1 - S(7.6, 7.9, t)) : 0));
    SG.show(q, 0.85 * SG.pop(0.1 / 9, 1.35 / 9, u)); q.position.set(C.position.x + 0.3, C.position.y + 1.3, 0.1);
    SG.show(bulb, 0.85 * SG.pop(5.6 / 9, 6.55 / 9, u)); bulb.position.set(-0.7, 1.32, 0.1);
    head.position.set(0.24 - 0.08 * preen, 0.6 - 0.07 * preen + 0.03 * rummage, 0);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * air * (1.25 + 0.95 * flap) - s * 0.25 * preen * (s > 0 ? 1 : 0); });
    tail.rotation.z = 0.25 * proud + 0.15 * sin(t * 5) * air;
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(0.03 - 0.1 * air, 0.035 + 0.1 * air, s * 0.12); place(legs[i], [f.position.x, f.position.y, f.position.z], [0, 0.24 + B.position.y, s * 0.11]); });
    tag.position.set(feet[1].position.x, feet[1].position.y + 0.11, feet[1].position.z + 0.06); tag.rotation.z = 0.35 * air * sin(t * 11);
    eyes.forEach((e) => { e.scale.y = blink(u, 0.02, 0.57, 0.8) * (1 - 0.75 * proud); });
  } };
}

return { cardBot, dust, quill, standIn, piece, pigeon };
})();

// ======== from a3 at 005a9eec4 (silverfish v2)
const a3 = (() => {
const PI = Math.PI, pulse = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)), head = (dx, dz) => Math.atan2(-dz, dx);
// an eye that looks mostly along +x and outward to the side s (-1 or 1)
function eye(p, x, y, z, r, s = z < 0 ? -1 : 1) { const g = grp(p, x, y, z); ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.6, 0, s * r * 0.3); return g; }
const loose = (o) => { o.userData.detached = true; return o; }; // floors, crumbs, things that are meant to come apart
function extrude(p, c, shape, depth, z = 0) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, z - depth / 2); return add(p, g, c); }

// ---- shared motion helpers: nothing steps, everything eases
const clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, k) => a + (b - a) * k, mod1 = (v) => ((v % 1) + 1) % 1;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // 0 -> 1 -> 0, flat at both ends
// eyelids: each time is a moment (in loop fractions) to blink; w is the blink's width
const blink = (u, times, w) => 1 - 0.88 * min(1, times.reduce((n, t) => n + hump(t - w / 2, t + w / 2, u), 0));
const UP = new THREE.Vector3(0, 1, 0);
// a limb that always reaches from a to b, so it stays joined at both ends
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const n = d.length(); o.scale.y = n; o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.quaternion.setFromUnitVectors(UP, d.normalize()); }; }
// a planted gait: dist = how far the body has gone, D = one stride. Returns the foot's offset from its hip and its lift.
function gait(dist, D, off) { const q = mod1(dist / D + off); if (q < 0.5) return [D / 4 - q * D, 0]; const k = (q - 0.5) * 2; return [-D / 4 + (D / 2) * S(0, 1, k), sin(PI * k)]; }


function silverfish() {
  const G = new THREE.Group(), A = '#cfdcee', B = '#8fa4c8';
  loose(bx(G, '#5a3426', 3.2, 0.12, 2.6, 0, -0.07, 0.44));
  const book = (x, h, c, w) => { const g = grp(G, x, 0, -0.52); bx(g, c, w, h, 0.55, 0, h / 2, 0); for (const y of [0.16, h - 0.16]) bx(g, '#e8c868', w + 0.02, 0.05, 0.57, 0, y, 0); return g; };
  [[-1.25, 0.9, '#7a2a30'], [-0.99, 1.02, '#2f5a48'], [-0.73, 0.82, '#6a3f86'], [-0.47, 0.95, '#9a5a22'], [-0.21, 0.88, '#2f4a7a'], [0.05, 0.98, '#7a2a30']].forEach(([x, h, c]) => book(x, h, c, 0.24));
  // the big red book is drawn as a profile, so a bite can be taken out of its open edge
  const prof = (k) => { const sh = new THREE.Shape(); sh.moveTo(0.2, 0); sh.lineTo(0.72, 0); if (k > 0) { const cy = 0.5, r = 0.34 * k; sh.lineTo(0.72, cy - r); for (let i = 0; i < 4; i++) { const at = (j) => TAU * 0.75 - j * TAU / 8, P = (j, q) => [0.72 + cos(at(j)) * r * q, cy + sin(at(j)) * r * q]; sh.quadraticCurveTo(...P(i + 0.5, 0.62), ...P(i + 1, 1)); } } sh.lineTo(0.72, 1.06); sh.lineTo(0.2, 1.06); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.55, bevelEnabled: false, curveSegments: 6 }); g.translate(0, 0, -0.795); return g; };
  const PROF = Array.from({ length: 13 }, (_, i) => prof(i / 12)), red = add(G, PROF[0], '#c8404a');
  for (const y of [0.13, 0.93]) bx(G, '#e8c868', 0.52, 0.05, 0.57, 0.46, y, -0.52);
  const edge = Array.from({ length: 9 }, (_, i) => loose(ball(G, '#fff1c9', 0.045, 0, 0, 0)));
  const crumbs = Array.from({ length: 8 }, () => loose(bx(G, '#fff1c9', 0.15, 0.12, 0.08, 0, 0, 0)));
  // the track: a stadium, back straight first (heading +x)
  const L = 1.2, R = 0.5, Z = 0.86, P = 2 * L + TAU * R, x0 = -L / 2, x1 = L / 2;
  const path = (d) => { d = ((d % P) + P) % P; if (d < L) return [x0 + d, Z - R, 0]; d -= L; if (d < PI * R) { const a = d / R; return [x1 + R * sin(a), Z - R * cos(a), -a]; } d -= PI * R; if (d < L) return [x1 - d, Z + R, -PI]; d -= L; const a = d / R; return [x0 - R * sin(a), Z + R * cos(a), -PI - a]; };
  const F = grp(G), seg = [], N = 8;
  for (let i = 0; i < N; i++) { const g = grp(F); g.scale.setScalar(1.2); const k = 1 - i / (N + 1.2); ball(g, i % 2 ? B : A, 0.2 * k + 0.035, 0, 0, 0, 0.9, 0.62, 1.25); seg.push(g); }
  const H = seg[0], eyes = [-1, 1].map((s) => eye(H, 0.11, 0.13, s * 0.22, 0.095, s));
  const feel = [-1, 1].map((s) => { const f = grp(H, 0.15, 0.08, s * 0.08); tube(f, A, [[0, 0, 0], [0.2, 0.28, s * 0.1], [0.45, 0.38, s * 0.26], [0.6, 0.25, s * 0.42]], 0.022); return f; });
  const tail = grp(seg[N - 1]); for (const s of [-1, 0, 1]) tube(tail, B, [[0, 0, 0], [-0.2, 0.04, s * 0.12], [-0.45, 0.02 + (s ? 0 : 0.06), s * 0.32]], 0.02);
  const legs = []; for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { const g = grp(seg[i], 0, -0.02, s * 0.17); rod(g, B, [0, 0, 0], [0.04, -0.14, s * 0.2], 0.035, 0.015); legs.push([g, i + (s > 0 ? 2 : 0)]); }
  const STOP = 1.3, dist = (u) => STOP * S(0.0, 0.3, u) + (P - STOP) * S(0.56, 1, u);
  return { G, tick(u) {
    const d = dist(u), speed = min(1, (dist(min(1, u + 0.004)) - dist(max(0, u - 0.004))) / 0.03), nib = S(0.3, 0.36, u) * (1 - S(0.5, 0.56, u));
    seg.forEach((g, i) => { const [x, z, yaw] = path(d - i * 0.165), w = speed * 0.07 * sin(d * 9 - i * 1.0) * (0.3 + i / N); g.position.set(x + w * sin(yaw), 0.23, z + w * cos(yaw)); g.rotation.y = yaw + speed * 0.22 * cos(d * 9 - i * 1.0); });
    // the head turns to the shelf and pecks
    const peck = nib * (0.5 - 0.5 * cos(u * TAU * 14));
    H.rotation.y += nib * PI * 0.3; H.position.z -= nib * 0.13 + peck * 0.05; H.position.y += nib * 0.05; seg[1].rotation.y += nib * 0.6; seg[2].rotation.y += nib * 0.25;
    const sweep = S(0.2, 0.3, u) * (1 - S(0.52, 0.6, u));
    feel.forEach((f, i) => { f.rotation.z = 0.2 * sin(u * TAU * 7 + i * 2) + 1.25 * sweep; f.rotation.y = (i ? 1 : -1) * 0.15 * sin(u * TAU * 5 + i); });
    tail.rotation.y = 0.3 * sin(d * 9 - 8) * speed + 0.12 * sin(u * TAU * 4);
    legs.forEach(([g, i]) => { g.rotation.y = 0.55 * speed * sin(d * 18 + i * 2); });
    const ate = S(0.34, 0.52, u) * (1 - S(0.92, 0.98, u)), k0 = Math.round(ate * 12); red.geometry = PROF[k0];
    edge.forEach((o, i) => { const at = TAU * 0.75 - i * TAU / 16, r = 0.34 * k0 / 12 * (i % 2 ? 0.8 : 1); o.visible = k0 > 2; o.position.set(0.72 + cos(at) * r, 0.5 + sin(at) * r, -0.24); });
    crumbs.forEach((c, i) => { const k = mod1(u * 13 + i / 8), on = nib * S(0, 0.15, k) * (1 - S(0.7, 1, k)); c.scale.setScalar(max(0.001, on)); c.visible = on > 0.05; c.position.set(0.8 + (0.35 + 0.07 * (i % 4)) * k * (i % 3 ? 1.5 : 0.6), max(0.05, 0.55 + (1.5 + 0.2 * (i % 3)) * k - 2.2 * k * k), -0.12 + 0.05 * i); c.rotation.set(k * 4, k * 3, k * 5); });
    eyes.forEach((e) => { e.scale.y = blink(u, [0.1, 0.7, 0.93], 0.025); });
  } };
}

return { silverfish };
})();

// ======== from a3 at cb3aed795 (mole v1)
const mole = (() => {
const PI = Math.PI, pulse = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)), head = (dx, dz) => Math.atan2(-dz, dx);
// an eye that looks mostly along +x and outward to the side s (-1 or 1)
function eye(p, x, y, z, r, s = z < 0 ? -1 : 1) { const g = grp(p, x, y, z); ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.6, 0, s * r * 0.3); return g; }
function extrude(p, c, shape, depth, z = 0) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, z - depth / 2); return add(p, g, c); }



const FUR = '#8d5a86', BELLY = '#c58fb0', PINK = '#ff9db4';
function moleHead(p, goggles) {
  ball(p, FUR, 0.27, 0, 0, 0, 1.1, 0.95, 1); rod(p, BELLY, [0.18, -0.04, 0], [0.42, -0.07, 0], 0.13, 0.07); const nose = ball(p, PINK, 0.1, 0.45, -0.06, 0);
  for (const s of [-1, 1]) { if (goggles) { const g = grp(p, 0.22, 0.11, s * 0.14); g.rotation.y = -s * 0.35; const t = add(g, new THREE.TorusGeometry(0.11, 0.035, 8, 16), '#ffb43a'); t.rotation.y = PI / 2; eye(g, -0.02, 0, 0, 0.085, s); } else eye(p, 0.22, 0.11, s * 0.13, 0.085, s); tube(p, PALE, [[0.36, -0.08, s * 0.08], [0.42, -0.1, s * 0.22], [0.4, -0.06, s * 0.34]], 0.012); }
  if (goggles) { const t = add(p, new THREE.TorusGeometry(0.28, 0.035, 8, 20), '#8a5a1e', 0.02, 0.09, 0); t.rotation.x = PI / 2; }
  return nose;
}


function paw(p, x, y, z, s, k = 1) { const g = grp(p, x, y, z); ball(g, PINK, 0.12 * k, 0, 0, 0, 1.2, 0.55, 1); for (let i = -1; i <= 1; i++) rod(g, PALE, [0.08 * k, 0, i * 0.07 * k], [0.22 * k, -0.02, i * 0.1 * k], 0.028 * k, 0.006); g.rotation.y = -s * 0.25; return g; }
function moleLinker() {
  const G = new THREE.Group(); bx(G, '#34405f', 2.8, 0.1, 1.6, 0, -0.06, 0);
  const spots = [[-0.78, 0.05], [1.0, -0.35], [0.28, 0.5]];
  const holes = spots.map(([x, z]) => { const o = add(G, new THREE.CylinderGeometry(0.47, 0.47, 0.03, 20), INK, x, 0.005, z); const rim = add(G, new THREE.TorusGeometry(0.49, 0.05, 8, 24), '#d9a04a', x, 0.02, z); rim.rotation.x = PI / 2; const lid = grp(G, x - 0.49, 0.04, z); const l = add(lid, new THREE.CylinderGeometry(0.47, 0.47, 0.05, 20), '#6b7aa8', 0.48, 0, 0); bx(lid, '#d9a04a', 0.24, 0.08, 0.08, 0.76, 0.03, 0); return lid; });
  const M = grp(G), body = grp(M); M.scale.setScalar(1.45); ball(body, FUR, 0.31, 0, 0.18, 0, 1, 1.15, 1); ball(body, BELLY, 0.22, 0.14, 0.14, 0, 0.85, 1.2, 1); const H = grp(body, 0.04, 0.55, 0); const nose = moleHead(H, false);
  const paws = [-1, 1].map((s) => paw(M, 0.24, 0.07, s * 0.33, s, 1.15));
  const dirt = [0, 1, 2, 3, 4, 5].map((i) => { const o = ball(G, '#d9a04a', 0.05, 0, 0, 0); o.userData.detached = true; return o; });
  const die = grp(G); die.userData.detached = true; bx(die, '#fdfbf2', 0.38, 0.38, 0.38, 0, 0, 0);
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] };
  [[3, 1, 1], [4, 1, -1], [5, 0, 1], [2, 0, -1], [1, 2, 1], [6, 2, -1]].forEach(([n, ax, s]) => PIPS[n].forEach(([a, b]) => { const p = [0, 0, 0]; p[ax] = s * 0.19; p[(ax + 1) % 3] = a * 0.1; p[(ax + 2) % 3] = b * 0.1; ball(die, n === 1 ? '#e8332c' : INK, n === 1 ? 0.07 : 0.042, ...p); }));
  return { G, tick(u) {
    const k = min(2, floor(u * 3)), v = u * 3 - k, [x, z] = spots[k];
    // thrown from the shut hole, lands on the next one, which then opens
    const from = spots[v > 0.5 ? k : (k + 2) % 3], to = spots[v > 0.5 ? (k + 1) % 3 : k], f = v > 0.5 ? v - 0.74 : v + 0.26, q = min(1, max(0, f / 0.36)), land = S(0.0, 0.06, f) * (1 - S(0.36, 0.41, f));
    die.position.set(from[0] + (to[0] - from[0]) * q, 0.26 + 1.45 * sin(PI * q) + 0.14 * Math.abs(sin(PI * S(0.36, 0.42, f))), from[1] + (to[1] - from[1]) * q); die.rotation.set((1 - q) * TAU * 1.5, (1 - q) * TAU + 0.15, (1 - q) * TAU * 0.5); die.scale.setScalar(max(0.001, land)); die.visible = land > 0.03;
    const up = pulse(0.2, 0.34, 0.66, 0.76, v), pop = up + 0.12 * sin(PI * S(0.34, 0.46, v));
    M.position.set(x, -0.0, z); body.position.y = -0.95 * (1 - pop); body.scale.setScalar(1);
    body.visible = up > 0.08; const clip = max(0.001, min(1, pop * 1.0)); body.scale.set(1, clip, 1); body.position.y = 0;
    H.rotation.y = 0.9 * sin(TAU * S(0.42, 0.62, v)); nose.scale.setScalar(1 + 0.25 * Math.abs(sin(u * TAU * 18)));
    paws.forEach((p, i) => { p.visible = up > 0.35; p.position.y = 0.07 + 0.05 * Math.abs(sin(u * TAU * 12 + i)); });
    holes.forEach((l, i) => { l.rotation.z = i === k ? 2.3 * pulse(0.14, 0.24, 0.7, 0.78, v) : 0; });
    dirt.forEach((d, i) => { const q = (v - 0.22) / 0.2, a = i * TAU / 6; d.visible = q > 0 && q < 1; d.position.set(x + cos(a) * (0.45 + 0.35 * q), 1.3 * q * (1 - q), z + sin(a) * (0.45 + 0.35 * q)); });
  } };
}

return { moleLinker };
})();

// ======== from b2
const b2 = (() => {
// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eased keyframes: [[u, value], ...], first u 0, last u 1 */
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends can be moved every picture */
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const loose = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const DIG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 8: '111101111101111', 9: '111101111001111' };
/** a number in little blocks, centred at x, on a face looking along +z */
function num(p, text, x, y, z, s, c = INK) { const n = text.length, w = n * 4 - 1; [...text].forEach((ch, j) => { const d = DIG[ch]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, x + (j * 4 + (i % 3) - (w - 1) / 2) * s, y + (2 - floor(i / 3)) * s, z); }); }


// ================= libraries: the gap. A book-shaped hole that walks, carrying a book no single space on the shelf can take
function gap() {
  const G = new THREE.Group();
  const WOOD = '#7a4a2c', BRASS = '#f0c257', DARK = '#120d1a';
  const shelf = loose(grp(G));
  bx(shelf, WOOD, 2.06, 0.09, 0.34, 0.2, 1.09, -0.3);
  bx(shelf, DARK, 2.06, 0.66, 0.03, 0.2, 1.46, -0.46);
  for (const g of [-0.28, 0.3, 0.88]) for (const s of [-1, 1]) bx(shelf, BRASS, 0.035, 0.57, 0.03, g + s * 0.108, 1.41, -0.175);
  for (const x of [-0.86, 1.26]) bx(shelf, WOOD, 0.09, 1.82, 0.34, x, 0.91, -0.3);
  const GAPS = [-0.28, 0.3, 0.88], GW = 0.22;
  bx(shelf, WOOD, 2.06, 0.11, 0.34, 0.2, 1.74, -0.3);
  const cols = ['#5f9fbf', '#86b06a', '#a883c8', '#d8ad55', '#c4687a', '#738bd0'];
  let x = -0.815, k = 0;
  for (const end of [...GAPS.map((g) => g - GW / 2), 1.215]) {
    const w = (end - x) / 2;
    for (let i = 0; i < 2; i++, k++) { const h = 0.54 + 0.05 * ((k * 5) % 3) / 2; bx(shelf, cols[k % 6], w - 0.012, h, 0.24, x + w * (i + 0.5), 1.135 + h / 2, -0.3); bx(shelf, '#f0d98a', w - 0.03, 0.035, 0.012, x + w * (i + 0.5), 1.135 + h - 0.1, -0.174); }
    x = end + GW;
  }
  // the creature
  const C = grp(G), Body = grp(C);
  const F = grp(Body);
  bx(F, DARK, 0.42, 0.66, 0.05, 0, 0.33, 0);
  for (const s of [-1, 1]) bx(F, BRASS, 0.065, 0.75, 0.11, s * 0.235, 0.33, 0);
  for (const y of [-0.015, 0.675]) bx(F, BRASS, 0.53, 0.065, 0.11, 0, y, 0);
  const nos = GAPS.map((x) => { const g = SG.face(G, x, 1.86, 0.3, 1); SG.cross(g, '#ff5a52'); return g; });
  const feet = [-1, 1].map((s) => { const f = grp(C); bx(f, '#c98a35', 0.2, 0.06, 0.24, s * 0.03, 0.03, 0); bx(f, '#c98a35', 0.055, 0.2, 0.18, -s * 0.03, 0.13, 0); return f; });
  const legs = [-1, 1].map(() => link(C, '#c98a35', 0.035));
  const arms = [-1, 1].map(() => [link(C, BRASS, 0.035), link(C, BRASS, 0.035), ball(C, BRASS, 0.072, 0, 0, 0)]);
  const book = grp(C);
  bx(book, '#d8322f', 0.4, 0.5, 0.22, 0, 0, 0);
  bx(book, '#f4ead0', 0.34, 0.05, 0.19, 0.0, 0.255, 0.0);
  for (const y of [-0.15, 0.15]) bx(book, '#ffd66a', 0.41, 0.05, 0.23, 0, y, 0);
  return { G, tick(u) {
    // walk to each space, lift, shove, bounce, shake; sit; walk home
    const X = kf(u, [[0, -0.9], [0.05, -0.9], [0.14, GAPS[0]], [0.27, GAPS[0]], [0.34, GAPS[1]], [0.45, GAPS[1]], [0.52, GAPS[2]], [0.64, GAPS[2]], [0.71, 0.5], [0.86, 0.5], [0.98, -0.9], [1, -0.9]]);
    const tries = [[0.14, 0.27], [0.34, 0.45], [0.52, 0.64]];
    let lift = 0, shove = 0, shake = 0;
    for (const [a, b] of tries) { const d = b - a; lift += env(u, a, a + 0.3 * d, b - 0.22 * d, b + 0.02); shove += bump(u, a + 0.3 * d, a + 0.55 * d) + bump(u, a + 0.55 * d, a + 0.8 * d); shake += env(u, a + 0.6 * d, a + 0.7 * d, b - 0.1 * d, b); }
    nos.forEach((g, i) => { const [a, b] = tries[i], d = b - a; SG.show(g, 0.46 * SG.pop(a + 0.5 * d, b + 0.03, u, 0.025)); g.rotation.z = 0.12 * sin(u * TAU * 34) * shake; });
    const sit = env(u, 0.7, 0.77, 0.84, 0.89);
    const moving = env(u, 0.05, 0.07, 0.12, 0.14) + env(u, 0.27, 0.29, 0.32, 0.34) + env(u, 0.45, 0.47, 0.5, 0.52) + env(u, 0.64, 0.66, 0.69, 0.71) + env(u, 0.86, 0.89, 0.95, 0.98);
    const step = sin(u * TAU * 26), br = sin(u * TAU * 5);
    const hip = 0.34 - 0.24 * sit + 0.015 * br + 0.035 * moving * Math.abs(step);
    C.position.set(X, 0, 0.14);
    Body.position.set(0, hip, -0.06);
    Body.rotation.set(-0.1 * shove - 0.12 * sit, 0, 0.06 * moving * step + 0.07 * shake * sin(u * TAU * 34) + 0.05 * br * (1 - sit) - 0.13 * sit);
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(s * (0.15 + 0.14 * sit), 0.07 * moving * max(0, s * step), 0.08 * sit); place(legs[i], [f.position.x - s * 0.03, f.position.y + 0.1, f.position.z], [s * 0.15, hip + 0.02, -0.04]); });
    const by = L(0.42, 1.4, lift) - 0.2 * sit + 0.015 * br, bz = L(0.26, 0.04, S(0.7, 1, lift)) - 0.08 * shove + 0.06 * sit;
    book.position.set(0, by, bz); book.rotation.z = 0.08 * shake * sin(u * TAU * 34) + 0.16 * sit;
    arms.forEach(([a, b, h], i) => { const s = i ? 1 : -1, sh = [s * 0.26, hip + 0.5 - 0.02 * sit, -0.04], hand = [s * 0.235, by - 0.08 + s * 0.1 * sit, bz + 0.06], el = [s * 0.45, (sh[1] + hand[1]) / 2 - 0.05, (sh[2] + hand[2]) / 2]; place(a, sh, el); place(b, el, hand); h.position.set(...hand); });
  } };
}


return { gap };
})();

sketch('card-bot-libraries--sign', c1.cardBot, 1.02, 0.7, 0, 7.5);
sketch('dust-sleeper-libraries--sign', c1.dust, 1.1, 0.66, 0, 9);
sketch('runaway-quill-libraries--sign', c1.quill, 1.42, 0.52, 0, 7);
sketch('book-gap-libraries--sign', b2.gap, 1.22, 0.93, 1, 8);
sketch('silverfish-libraries--sign', a3.silverfish, 2.04, 0.35, 0, 7);
sketch('two-trip-pigeon-linker--sign', c1.pigeon, 1.45, 1.07, 0, 9);
sketch('stand-in-linker--sign', c1.standIn, 1.2, 0.72, 0, 8);
sketch('missing-piece-linker--sign', c1.piece, 1.05, 0.7, 0, 8);
sketch('mole-linker--sign', mole.moleLinker, 1.62, 0.55, 0, 6.6);

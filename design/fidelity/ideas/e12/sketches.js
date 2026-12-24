// Set e12: ring -1, the hidden memory room, ring -3. Mended versions and three new ones. In a stage x is screen right and z is towards the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';
import { guard } from './hound.js';
const { pop, show, burst } = Sg;

// ---- shared parts
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
/** eyelid: 1 open, shutting for 0.3 s round each time */
const blink = (t, ...at) => 1 - 0.88 * max(0, ...at.map((a) => 1 - Math.abs(t - a) / 0.15));
/** key frames [[t, value], ...], eased between neighbours */
const keys = (t, K) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return L(K[i][1], K[i + 1][1], S(K[i][0], K[i + 1][0], t)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 24), c, x, y, z); o.rotation.x = PI / 2; return o; };
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
/** move a stage's content s units to screen right */
const shift = (G, s) => G.position.set(s * cos(0.55), 0, -s * sin(0.55));
const stage = () => { const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55; return { Root, G }; };
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.7); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.6, dy * r * 0.6, r * 0.7); return e; };
const own = (o) => { o.material = o.material.clone(); return o; };
const free = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
/** a foot that stays planted while the body goes d along x: cycle of one stride */
function gait(d, stride, off, high) { const c = frac(d / stride + off + 1e-6); if (c < 0.5) return { dx: stride / 4 - c * stride, up: 0 }; const k = (c - 0.5) * 2; return { dx: -stride / 4 + (stride / 2) * S(0, 1, k), up: high * sin(PI * k) }; }
/** a coil from a to b, bulging towards mid */
function spring(G, n, r = 0.035) {
  const coil = [...Array(n)].map(() => free(link(G, '#e6e9f0', r)));
  const A = new THREE.Vector3(), M = new THREE.Vector3(), Z = new THREE.Vector3(), P = new THREE.Vector3(), T = new THREE.Vector3(), Q = new THREE.Vector3();
  return (a, mid, b, wide, turns, shown = 1) => {
    A.set(...a); M.set(...mid); Z.set(...b);
    const at = (s, o) => o.copy(A).multiplyScalar((1 - s) ** 2).addScaledVector(M, 2 * s * (1 - s)).addScaledVector(Z, s * s);
    let prev = null;
    for (let i = 0; i <= n; i++) {
      const s = i / n; at(s, P); at(min(1, s + 0.01), T).sub(at(max(0, s - 0.01), Q)).normalize();
      const n1 = new THREE.Vector3(0, 0, 1).cross(T).normalize(), n2 = T.clone().cross(n1), k = min(1, s * 8, (1 - s) * 8), ph = s * turns * TAU;
      P.addScaledVector(n1, wide * k * cos(ph)).addScaledVector(n2, wide * k * sin(ph));
      if (prev) { place(coil[i - 1], prev, P.toArray()); size(coil[i - 1], 1); coil[i - 1].scale.y = max(1e-4, VB.set(...P.toArray()).sub(VA.set(...prev)).length()); coil[i - 1].visible = shown > 0.02; }
      prev = P.toArray();
    }
  };
}
// symbols inside a stage (which already undoes the camera's yaw): tip them towards the eye
const flatg = (p) => { const g = free(grp(p)); g.rotation.x = -0.32; return g; };



// ---- more shared parts
const stage2 = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const kf = (u, k) => keys(u, k), wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
const torus = (p, c, R, r, x, y, z, arc = TAU) => ring(p, c, R, r, x, y, z, arc), shrink = size;
const CA = new THREE.Color(), CB = new THREE.Color(), tint = (o, a, b, k) => o.material.color.copy(CA.set(a)).lerp(CB.set(b), k);
/** a thing that gives its own light: same colour from every side */
const lit = (o, c) => { o.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); return o; };
/** a hole in the floor: dark inside, and what is below the floor cannot be seen from outside */
function pit(p, w, d, deep) {
  const geo = new THREE.BoxGeometry(w, deep, d); geo.setIndex([...geo.index.array].filter((_, i) => i < 12 || i >= 18)); // no top
  const inside = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#07070d', side: THREE.BackSide })), hide = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.FrontSide }));
  hide.renderOrder = -1; for (const o of [inside, hide]) { o.position.y = -deep / 2; free(o); p.add(o); }
}
/** a pie slice of a dial between a and b of a turn (clockwise from the top); call it with how far the hand has got */
function slice(p, c, r, a, b, z) {
  const n = 60, P = [], at = (k) => [r * sin(TAU * k), r * cos(TAU * k), 0]; for (let i = 0; i < n; i++) P.push(0, 0, 0, ...at(L(a, b, i / n)), ...at(L(a, b, (i + 1) / n)));
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); o.position.z = z; p.add(free(o));
  return (k) => { const f = max(0, min(1, (k - a) / (b - a))); g.setDrawRange(0, Math.ceil(f * n) * 3); o.visible = f > 0; };
}
const FONT = { A: ['010', '101', '111', '101', '101'], V: ['101', '101', '101', '101', '010'], X: ['101', '101', '010', '101', '101'], 3: ['111', '001', '111', '001', '111'], 0: ['111', '101', '101', '101', '111'], M: ['10001', '11011', '10101', '10001', '10001'], I: ['1', '1', '1', '1', '1'], N: ['1001', '1101', '1011', '1001', '1001'] };
/** pixel letters, centred, in one material that is returned */
function word(p, s, cell, c, x, y, z) {
  const g = grp(p, x, y, z), mat = new THREE.MeshBasicMaterial({ color: c }), wide = [...s].reduce((n, q) => n + FONT[q][0].length + 1, -1); let at = -wide / 2;
  for (const q of s) { FONT[q].forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') { const o = bx(g, c, cell * 1.02, cell * 1.02, 0.03, (at + i + 0.5) * cell, (2 - j) * cell, 0); o.material = mat; free(o); } })); at += FONT[q][0].length + 1; }
  return { g, mat };
}

// ================= ring -1
function knocker() {
  const { Root, G } = stage();
  const BRASS = '#ffc03d', DIM = '#b97f1e', STR = 0.35;
  const C = grp(G);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, DIM, 0.07), f: ball(C, BRASS, 0.13, k * 0.24, 0.07, 0.05, 1.4, 0.6, 1.3) }));
  const B = grp(C, 0, 0.78, 0);
  disc(B, BRASS, 0.55, 0.3, 0, 0, 0); ring(B, DIM, 0.53, 0.06, 0, 0, 0.15); disc(B, PALE, 0.45, 0.04, 0, 0, 0.16);
  rod(B, DIM, [0, 0.52, 0], [0, 0.66, 0], 0.09); ball(B, BRASS, 0.11, 0, 0.68, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ball(B, '#8890a8', 0.025, 0.36 * sin(a), 0.36 * cos(a), 0.18); }
  const fill = [['#3fae6a', 0, 1 / 6], ['#ff5a4a', 1 / 6, 1]].map(([c, a, b]) => slice(B, c, 0.42, a, b, 0.19)); // green for as long as an answer should take, then red
  const hand = grp(B, 0, 0, 0.22); bx(hand, '#e8332f', 0.05, 0.38, 0.02, 0, 0.16, 0); ball(hand, '#e8332f', 0.05, 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.19, 0.13, 0.27, 0.135));
  for (const k of [-1, 1]) ring(B, INK, 0.14, 0.02, k * 0.19, 0.13, 0.31);
  const coil = spring(G, 72);
  const fist = grp(G); ball(fist, BRASS, 0.2, 0, 0, 0, 1.1, 1, 1); for (let i = 0; i < 4; i++) ball(fist, BRASS, 0.075, 0.15, 0.11 - i * 0.075, 0.07, 1, 0.8, 1.2); ball(fist, BRASS, 0.085, 0.04, 0.02, 0.19);
  const DX = 1.2, HZ = 0.12, W2 = 0.42, STEEL = '#aab4cc', hatch = grp(G, DX, 0, HZ);
  pit(hatch, W2 * 2, W2 * 2, 0.9);
  for (const k of [-1, 1]) { bx(hatch, STEEL, 0.1, 0.05, W2 * 2 + 0.2, k * (W2 + 0.05), 0.0, 0); bx(hatch, STEEL, W2 * 2, 0.05, 0.1, 0, 0.0, k * (W2 + 0.05)); }
  const lid = grp(hatch, 0, 0, -W2); bx(lid, '#6f7a99', W2 * 2, 0.05, W2 * 2, 0, 0, W2); ring(lid, '#e6e9f0', 0.12, 0.028, 0.0, 0.035, W2 * 1.55).rotation.x = PI / 2;
  const who = free(grp(hatch, 0, 0, 0)); ball(who, '#8a63e0', 0.33, 0, 0, 0, 1.1, 1, 0.95); const peep = [-1, 1].map((k) => eye(who, k * 0.14, 0.1, 0.25, 0.12));
  const hit = grp(G); const strike = burst(hit, 5, (g, i) => { bx(g, '#ffe14a', 0.22, 0.075, 0.06, 0, 0, 0).rotation.z = 0.15 + i * (PI - 0.3) / 4; }, 0.62, 0, 0.15, PI - 0.15);
  shift(G, -0.26);
  return { G: Root, tick(u) {
    const t = u * 9;
    const x = keys(t, [[0, -0.6], [0.4, -0.6], [2.4, 0.12], [6.5, 0.12], [7.3, -0.6], [9, -0.6]]);
    C.position.x = x;
    const trot = env(t, 0.4, 0.6, 2.2, 2.4), jump = bump(t, 6.5, 7.3), listen = env(t, 3.8, 4.4, 6.0, 6.4);
    B.position.set(0, 0.8 + 0.5 * jump + 0.02 * sin(TAU * t * 2 / 3) + 0.06 * trot * Math.abs(sin(TAU * x / STR)) - 0.1 * bump(t, 7.2, 7.6), 0);
    B.rotation.z = -0.3 * listen + 0.12 * bump(t, 2.6, 3.2) + 0.2 * jump;
    feet.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.18); const hop = env(t, 6.45, 6.6, 7.15, 7.35); const p = [k * 0.24 + s.dx * (1 - hop), 0.07 + s.up * (1 - hop) + 0.42 * jump, 0.05]; place(r, [k * 0.2, B.position.y - 0.45, 0], p); f.position.set(...p); });
    const wind = env(t, 2.6, 3.0, 3.05, 3.25), rap = env(t, 3.05, 3.25, 4.15, 4.6), lift = bump(t, 3.4, 3.9);
    const rest = [x + 0.62, 1.75 + 0.04 * sin(TAU * t * 2 / 3) + 0.45 * jump, 0.05];
    let f = L3(rest, [x + 0.25, 2.1, 0.05], wind); f = L3(f, [x + 1.02, 0.24, 0.12], rap); f[1] += 0.5 * lift; f[0] -= 0.1 * lift;
    fist.position.set(...f); fist.rotation.z = -1.5 * rap + 0.3 * wind;
    const A = [x, B.position.y + 0.7, 0], mid = [L(A[0], f[0], 0.4 + 0.3 * rap), max(A[1], f[1]) + 0.4, 0];
    coil(A, mid, f, 0.09, 10);
    const late = keys(t, [[0, 0], [4.0, 0], [6.1, 0.97], [7.7, 0.97], [8.4, 0], [9, 0]]); hand.rotation.z = -TAU * late; fill.forEach((f) => f(late));
    hit.position.set(x + 1.02, 0.12, 0.5); strike(t < 3.88 ? S(3.18, 3.87, t) : S(3.89, 4.65, t));
    const open = env(t, 5.95, 6.3, 7.7, 8.1);
    lid.rotation.x = -1.75 * open; const out = S(0.35, 1, open); who.position.y = L(-0.6, 0.12, out); who.visible = open > 0.02;
    peep.forEach((q) => { q.scale.y = blink(t, 7.1); q.userData.look(-0.8, 0.4); });
    eyes.forEach((q) => { q.scale.y = blink(t, 1.0, 5.1, 8.2) * (1 + 0.35 * env(t, 6.45, 6.6, 7.4, 7.8)); q.userData.look(0.8 * trot + 0.9 * env(t, 2.9, 3.2, 6.3, 6.6), -0.8 * env(t, 3.2, 3.5, 6.2, 6.5)); });
  } };
}


// a modern chip with its lamps on pulls a plain old chip's shell over itself
function disguise() {
  const { G, R } = stage2(0.42); const CHIP = '#2c3352', PIN = '#e6e9f0', SHELL = '#aab2c6', STR = 0.3, BW = 1.1, BH = 0.86, BD = 0.4, LIT = ['#ff4d5e', '#6dff8f', '#ffd24a'];
  const C = grp(R), B = grp(C, 0, 0.3, 0);
  bx(B, CHIP, BW, BH, BD, 0, BH / 2, 0);
  for (let i = 0; i < 4; i++) for (const k of [-1, 1]) bx(B, PIN, 0.14, 0.09, 0.16, k * (BW / 2 + 0.05), 0.16 + i * 0.18, 0);
  const bulbs = [-1, 1].map((k, i) => { bx(B, PIN, 0.26, 0.05, 0.26, k * 0.3, BH + 0.02, 0); return lit(ball(B, LIT[i * 2], 0.15, k * 0.3, BH + 0.12, 0), LIT[i * 2]); });
  const eyes = [-1, 1].map((k) => eye(B, k * 0.2, 0.63, BD / 2 + 0.02, 0.14));
  const panel = lit(bx(B, '#0f3a20', 0.92, 0.38, 0.04, 0, 0.25, BD / 2 + 0.01), '#0f3a20'), avx = word(B, 'AVX', 0.058, LIT[1], 0, 0.25, BD / 2 + 0.045);
  const legs = [-1, 1].map((k) => ({ k, r: link(C, PIN, 0.06), f: ball(C, PIN, 0.13, k * 0.28, 0.07, 0.08, 1.35, 0.6, 1.4) }));
  // the shell: open below, with its own plain pins and two dark eye holes
  const W = BW + 0.34, H = 1.12, D = 0.74, cover = free(grp(C));
  for (const z of [-1, 1]) bx(cover, SHELL, W, H, 0.05, 0, 0, z * (D / 2)); for (const x of [-1, 1]) bx(cover, SHELL, 0.05, H, D, x * (W / 2 - 0.025), 0, 0); bx(cover, '#c3cadb', W, 0.05, D + 0.05, 0, H / 2, 0);
  for (let i = 0; i < 4; i++) for (const k of [-1, 1]) bx(cover, '#747d95', 0.12, 0.1, 0.16, k * (W / 2 + 0.05), -0.33 + i * 0.2, 0);
  const holes = [-1, 1].map((k) => { const h = disc(cover, INK, 0.17, 0.02, k * 0.22, 0.12, D / 2 + 0.03), e = eye(cover, k * 0.22, 0.12, D / 2 + 0.03, 0.135); return e; });
  const arms = [-1, 1].map((k) => ({ k, a: link(C, PIN, 0.045), b: link(C, PIN, 0.045), j: ball(C, PIN, 0.06, 0, 0, 0), h: ball(C, PIN, 0.09, 0, 0, 0) }));
  return { G, tick(u) {
    const t = u * 10, x = keys(t, [[0, -0.28], [3.7, -0.28], [5.3, 0.28], [7.2, 0.28], [8.4, 0.28], [9.8, -0.28], [10, -0.28]]);
    C.position.x = x;
    const walk = env(t, 3.7, 3.9, 5.1, 5.3) + env(t, 8.4, 8.6, 9.6, 9.8), ph = TAU * x / STR;
    const down = keys(t, [[0, 0], [1.6, 0], [1.85, -0.04], [2.9, 1], [6.9, 1], [7.9, 0], [10, 0]]);
    B.position.y = 0.3 + 0.05 * walk * Math.abs(sin(ph)) - 0.05 * bump(t, 2.75, 3.3) + 0.012 * wave(u, 5);
    legs.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.13), p = [k * 0.28 + s.dx * walk, 0.07 + s.up * walk, 0.08]; place(r, [k * 0.28, B.position.y + 0.05, 0.02], p); f.position.set(...p); });
    // each lamp goes out as the shell reaches it
    const on = [1 - S(0.2, 0.5, down), 1 - S(0.35, 0.62, down)], beat = 0.5 + 0.5 * wave(u, 10);
    bulbs.forEach((b, i) => { tint(b, '#3a3346', LIT[i * 2], on[0]); b.scale.setScalar(1 + 0.16 * on[0] * (i ? beat : 1 - beat)); });
    tint(panel, '#1b2030', '#0f4a26', on[1]); avx.mat.color.set('#39405a').lerp(CB.set(LIT[1]), on[1]);
    const cy = L(1.98, 0.66, down) + B.position.y - 0.3 + 0.3 - 0.0;
    cover.position.set(0, cy, 0); cover.rotation.z = 0.04 * wave(u, 5) * (1 - S(0, 0.25, down));
    const full = S(0.985, 1, down); holes.forEach((e) => { e.visible = full > 0.02; e.scale.set(max(0.01, full), max(0.01, full * blink(t, 3.3, 4.6, 6.4)), max(0.01, full)); e.userData.look(0.8 * env(t, 3.6, 3.8, 5.3, 5.6) - 0.7 * env(t, 5.7, 5.9, 6.2, 6.4), 0); });
    arms.forEach(({ k, a, b, j, h }) => { const from = [k * 0.5, B.position.y + 0.03, 0], top = [k * (W / 2 + 0.03), cy - H / 2 + 0.1, 0.2], n = [k * 0.95, (from[1] + top[1]) / 2 - 0.05, 0.12]; place(a, from, n); place(b, n, top); j.position.set(...n); h.position.set(...top); });
    eyes.forEach((e) => { e.scale.y = blink(t, 0.7, 8.9); e.userData.look(-0.8 * env(t, 8.3, 8.5, 9.6, 9.8), 0.9 * env(t, 1.2, 1.4, 2.4, 2.6)); });
  } };
}

// three guests in one building: one gets loud and takes the room and the light
function flat() {
  const { G, R } = stage2(0.42); const WALL = '#a8503c', ROOF = '#e9dfc6', FR = '#fff2d8', C = grp(R), B = grp(C, 0, 0.3, 0);
  bx(B, WALL, 1.16, 2.0, 0.72, 0, 1.0, 0); bx(B, ROOF, 1.28, 0.12, 0.84, 0, 2.02, 0); bx(B, '#6e3226', 1.18, 0.1, 0.74, 0, 0.05, 0);
  const legs = [-1, 1].map((k) => ({ k, r: link(C, '#6e3226', 0.09), f: ball(C, '#6e3226', 0.17, 0, 0, 0, 1.4, 0.6, 1.4) }));
  const wins = [-1, 0, 1].map((k) => { const g = grp(B, 0, 1.03, 0.37), fr = bx(g, FR, 1, 1, 0.05, 0, 0, 0), pane = lit(bx(g, '#ffd75a', 1, 1, 0.05, 0, 0, 0.02), '#ffd75a'); return { k, g, fr, pane, eyes: [-1, 1].map((s) => ({ s, e: eye(g, s * 0.1, 0, 0.08, 0.09) })) }; });
  const NOTE = ['#ff8ad0', '#7ff0ff', '#ffffff'], notes = [0, 1, 2, 3, 4].map((i) => { const g = free(grp(R)), c = NOTE[i % 3]; const n = grp(g); n.rotation.x = -0.32; lit(ball(n, c, 0.12, -0.08, -0.16, 0, 1.2, 0.85, 0.6), c); lit(rod(n, c, [0.04, -0.14, 0], [0.04, 0.26, 0], 0.03), c); lit(rod(n, c, [0.04, 0.25, 0], [0.22, 0.08, 0], 0.045), c); return g; });
  return { G, tick(u) {
    const x = keys(u, [[0, -0.22], [0.02, -0.22], [0.2, 0.22], [0.8, 0.22], [0.98, -0.22], [1, -0.22]]), walk = env(u, 0.02, 0.05, 0.17, 0.2) + env(u, 0.8, 0.83, 0.95, 0.98), STR = 0.22;
    const loud = env(u, 0.27, 0.36, 0.66, 0.74), beat = Math.abs(wave(u, 7)); // seven bars a loop: a thump twice each
    C.position.x = x; B.position.y = 0.3 + 0.05 * walk * Math.abs(sin(TAU * x / STR)) + 0.09 * loud * beat; B.rotation.z = 0.045 * loud * wave(u, 7) + 0.03 * walk * sin(TAU * x / STR);
    legs.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.12), p = [k * 0.33 + s.dx * walk, 0.1 + s.up * walk, 0.08]; place(r, [k * 0.33, B.position.y + 0.06, 0], p); f.position.set(...p); });
    const wm = L(0.7, 0.94 + 0.05 * beat, loud), hm = L(0.42, 0.86 + 0.06 * beat, loud), ws = L(0.7, 0.56, loud), hs = L(0.42, 0.26, loud);
    wins.forEach(({ k, g, fr, pane, eyes }) => { const w = k ? ws : wm, h = k ? hs : hm; g.position.y = 1.03 + k * L(0.62, 0.745, loud); fr.scale.set(w + 0.1, h + 0.1, 1); pane.scale.set(w, h, 1);
      if (k) tint(pane, '#ffd75a', '#2b2438', loud); else { tint(pane, '#ffd75a', '#fffbe0', loud * (0.4 + 0.6 * beat)); }
      eyes.forEach(({ s, e }) => { const z = k ? L(1.25, 0.95, loud) : L(1.25, 1.9, loud); e.position.set(s * (k ? L(0.14, 0.12, loud) : L(0.14, 0.2, loud)), k ? 0 : 0.07 * loud * beat, 0.05 + 0.03 * z); e.scale.set(z, z * blink(u * 7, 0.6 + k * 0.2, 6.1 + k * 0.15) * (k ? 1 - 0.5 * loud : 1), z); e.userData.look(0.5 * walk * (u < 0.5 ? 1 : -1), k ? -k * loud : 0); }); });
    notes.forEach((g, i) => { const a = 0.34 + i * 0.065, k = (u - a) / 0.2, on = k > 0 && k < 1, side = [1, -1, 1, -1, 1][i]; g.position.set(x + side * (0.62 + 0.55 * S(0, 1, k)) + 0.04 * sin(k * 9 + i), 1.25 + 0.95 * max(0, min(1, k)), 0.45); g.rotation.z = 0.25 * sin(k * 8 + i); show(g, on ? 1.3 * S(0, 0.2, k) * (1 - S(0.75, 1, k)) : 0); });
  } };
}

// ================= the hidden memory room
function padlock() {
  const { G, R } = stage2(0.38); const BRASS = '#ffbe2e', DK = '#a9761a', STEEL = '#dfe4ee', KEY = '#7ff0ff';
  const C = grp(R);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, DK, 0.085), f: ball(C, DK, 0.17, 0, 0, 0, 1.3, 0.6, 1.3) }));
  const B = grp(C, 0, 0.26, 0);
  bx(B, BRASS, 0.82, 0.9, 0.42, 0, 0.45, 0); for (const x of [-0.4, 0.4]) add(B, new THREE.CylinderGeometry(0.21, 0.21, 0.9, 16), BRASS, x, 0.45, 0);
  bx(B, DK, 0.86, 0.09, 0.46, 0, 0.9, 0);
  const sh = grp(B, 0, 1.2, 0); torus(sh, STEEL, 0.34, 0.1, 0, 0, 0, PI); rod(sh, STEEL, [0.34, -0.55, 0], [0.34, 0, 0], 0.1); rod(sh, STEEL, [-0.34, -0.3, 0], [-0.34, 0, 0], 0.1);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.23, 0.63, 0.22, 0.14));
  const mouth = grp(B, 0, 0.27, 0.22); disc(mouth, INK, 0.11, 0.03, 0, 0, 0); const slot = bx(mouth, INK, 0.09, 0.17, 0.03, 0, -0.11, 0);
  const key = grp(R); key.userData.detached = true; torus(key, KEY, 0.13, 0.05, -0.22, 0, 0); rod(key, KEY, [-0.1, 0, 0], [0.3, 0, 0], 0.045); for (const x of [0.17, 0.28]) bx(key, KEY, 0.07, 0.15, 0.06, x, -0.08, 0);
  const again = Sg.face(G, 0, 0, 0); Sg.reload(again, '#7ff0ff', 0.9); G.position.x = 0;
  const paint = []; C.traverse((o) => { if (o.isMesh) { own(o); paint.push([o, o.material.color.clone()]); } }); const DARK = new THREE.Color('#15161f');
  return { G, tick(u) {
    const x = kf(u, [[0, -0.6], [0.02, -0.6], [0.18, -0.04], [0.84, -0.04], [0.99, -0.6]]);
    const walk = env(u, 0.01, 0.05, 0.14, 0.19) + env(u, 0.84, 0.87, 0.95, 0.99), ph = x * 11;
    // restart: the arrow turns, everything goes dark, it comes back open and the key falls out
    const off = env(u, 0.56, 0.6, 0.685, 0.7), wake = bump(u, 0.69, 0.78);
    const bend = env(u, 0.18, 0.23, 0.28, 0.32), gape = max(env(u, 0.2, 0.24, 0.29, 0.32), env(u, 0.7, 0.72, 0.76, 0.8));
    const click = S(0.35, 0.38, u) * (1 - S(0.69, 0.72, u)), squash = bump(u, 0.365, 0.43), content = env(u, 0.39, 0.44, 0.53, 0.56), hic = 0.7 * wake;
    paint.forEach(([o, c]) => o.material.color.copy(c).lerp(DARK, 0.62 * off));
    again.position.set(1.3, 1.5, 0); again.rotation.z = 0; again.children[0].rotation.z = -TAU * 2 * S(0.48, 0.72, u); Sg.show(again, Sg.pop(0.47, 0.77, u));
    C.position.x = x;
    B.position.set(0, 0.26 + 0.07 * walk * Math.abs(sin(ph)) - 0.09 * squash + 0.2 * hic + 0.012 * wave(u, 6), 0);
    B.rotation.z = 0.13 * walk * sin(ph) - 0.3 * bend + 0.07 * content * wave(u, 9);
    B.scale.set(1 + 0.11 * squash, 1 - 0.12 * squash, 1);
    sh.position.y = 1.2 + 0.24 * (1 - click) + 0.02 * walk * sin(ph * 2) + 0.07 * Math.abs(sin(TAU * 1.5 * S(0.43, 0.5, u))) * 0;
    feet.forEach(({ k, r, f }) => { const lift = 0.15 * walk * max(0, k * sin(ph)), fx = k * 0.3 + 0.07 * walk * k * cos(ph); place(r, [k * 0.27, B.position.y + 0.06, 0], [fx, 0.11 + lift, 0.06]); f.position.set(fx, 0.11 + lift, 0.08); });
    mouth.scale.setScalar(1 + 0.9 * gape); slot.scale.y = 1 - 0.5 * gape;
    // the key: lies ahead, hops into the keyhole, comes out again with a hiccup
    const ground = [0.98, 0.13, 0.3], mx = x + 0.3 * bend * 0.27, mouthAt = [mx, B.position.y + 0.3, 0.34];
    const inK = S(0.23, 0.3, u), outK = S(0.71, 0.81, u);
    let k = u < 0.55 ? L3(ground, mouthAt, inK) : L3(mouthAt, ground, outK);
    k[1] += 0.5 * sin(PI * (u < 0.55 ? inK : outK));
    key.position.set(...k); key.rotation.z = u < 0.55 ? -0.5 * sin(PI * inK) : TAU * outK; key.rotation.y = -0.9 * (u < 0.55 ? inK : 1 - outK);
    shrink(key, u < 0.55 ? 1 - S(0.27, 0.305, u) : S(0.705, 0.735, u));
    eyes.forEach((e) => { e.scale.y = blink(u * 7, 0.3, 6.7) * (1 - 0.6 * content) * (1 - 0.93 * off) * (1 + 0.25 * wake); e.userData.look(0.8 * env(u, 0.0, 0.05, 0.22, 0.26) + 0.9 * env(u, 0.75, 0.79, 0.93, 0.98), -0.8 * env(u, 0.15, 0.19, 0.26, 0.3) - 0.7 * env(u, 0.76, 0.8, 0.9, 0.96)); });
  } };
}

// ================= ring -3
// the big computer sleeps; the little one does its round with its lamp lit
function night() {
  const { G, R } = stage2(0.42); const WH = '#e8ecf6', GR = '#9aa2bc', LAP = '#5f6fa8', LAPD = '#3b4670';
  const lap = grp(R, 0, 0, -0.35), lid = grp(lap, 0, 0.09, -0.42);
  bx(lap, LAP, 1.7, 0.1, 0.95, 0, 0.06, 0.03); bx(lap, '#20253a', 1.45, 0.02, 0.42, 0, 0.115, -0.1); bx(lap, LAPD, 0.4, 0.02, 0.24, 0, 0.115, 0.33);
  lid.rotation.x = -0.2; bx(lid, LAP, 1.7, 1.15, 0.07, 0, 0.58, 0); bx(lid, '#0d1020', 1.52, 0.97, 0.03, 0, 0.6, 0.035);
  for (const k of [-1, 1]) { const a = lit(tube(lid, '#8fb4e8', [[k * 0.32 - 0.16, 0.7, 0.07], [k * 0.32 - 0.08, 0.63, 0.07], [k * 0.32 + 0.08, 0.63, 0.07], [k * 0.32 + 0.16, 0.7, 0.07]], 0.03), '#8fb4e8'); }
  const mouth = lit(ball(lid, '#8fb4e8', 0.06, 0, 0.44, 0.06, 1, 1, 0.3), '#8fb4e8');
  const zs = [0, 1].map(() => { const g = Sg.face(G, 0, 0, 0); Sg.zed(g, '#bfe0ff'); return g; });
  const T = grp(R, 0, 0, 0.72), K = grp(T); K.scale.setScalar(0.74); const B = grp(K);
  bx(B, WH, 0.94, 0.62, 0.66, 0, 0.31, 0); bx(B, GR, 0.98, 0.08, 0.7, 0, 0.62, 0); bx(B, '#232838', 0.76, 0.28, 0.06, 0, 0.34, 0.33);
  const eyes = [-1, 1].map((k) => lit(bx(B, '#7ff0ff', 0.17, 0.19, 0.04, k * 0.17, 0.34, 0.37), '#7ff0ff'));
  const ant = grp(B, 0, 0.66, 0); rod(ant, GR, [0, 0, 0], [0, 0.4, 0], 0.05); const lamp = lit(ball(ant, '#ffd04a', 0.19, 0, 0.5, 0), '#ffd04a');
  const feet = [-1, 1].map((k) => ({ k, f: ball(K, GR, 0.17, 0, 0, 0, 1.2, 0.6, 1.4), r: link(K, GR, 0.075) }));
  return { G, tick(u) {
    zs.forEach((g, i) => { const k = (u * 2 + i / 2) % 1; g.position.set(0.1 + 0.85 * k, 1.42 + 0.72 * k, -0.6); show(g, (0.3 + 0.24 * k) * S(0, 0.15, k) * (1 - S(0.8, 1, k))); });
    mouth.scale.set(1 + 0.4 * wave(u, 2), 1 + 0.4 * wave(u, 2), 0.3);
    const X = 0.86, x = keys(u, [[0, -X], [0.06, -X], [0.4, X], [0.56, X], [0.9, -X], [1, -X]]), walk = env(u, 0.06, 0.1, 0.36, 0.4) + env(u, 0.56, 0.6, 0.86, 0.9), STR = 0.344;
    const face = keys(u, [[0, 0], [0.04, 0], [0.09, 0.85], [0.37, 0.85], [0.42, 0], [0.53, 0], [0.58, -0.85], [0.87, -0.85], [0.92, 0], [1, 0]]);
    T.position.x = x; K.rotation.y = face;
    const tip = Math.abs(sin(TAU * x / STR)) * walk;
    B.position.y = 0.3 + 0.09 * tip + 0.015 * wave(u, 6); B.rotation.z = -0.07 * walk * sin(TAU * x / STR);
    feet.forEach(({ k, f, r }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.24), c = cos(face), q = sin(face), fw = s.dx / 0.74 * walk, px = k * 0.25 + fw * c * 0 + (q ? fw * Math.sign(q) * Math.abs(q) : 0), pz = 0.1 + fw * c * Math.sign(q) * Math.abs(q); f.position.set(px, 0.1 + s.up * walk, pz); place(r, [px, 0.12 + s.up * walk, pz - 0.03], [k * 0.23, B.position.y + 0.05, 0]); });
    ant.rotation.z = 0.12 * walk * sin(TAU * x / STR - 1) + 0.04 * wave(u, 3); lamp.scale.setScalar(1 + 0.1 * wave(u, 6));
    eyes.forEach((e, i) => { e.position.x = (i ? 0.17 : -0.17) + 0.08 * Math.sign(face) * S(0, 0.6, Math.abs(face)); e.scale.y = blink(u * 7, 0.15, 3.2, 3.55); });
  } };
}

// it throws a small part of itself away; half an hour later it goes dark
function halfHour() {
  const { G, R } = stage2(0.4); const CASE = '#efe3c4', EDGE = '#c9b98e', CH = '#5a6cf0', GOLD = '#ffcf4a', OFF = '#0c0e18', ON = '#58d6e8';
  const C = grp(R), B = grp(C, 0, 0.3, 0);
  bx(B, CASE, 1.3, 1.32, 0.7, 0, 0.66, 0); bx(B, EDGE, 1.36, 0.08, 0.76, 0, 1.33, 0); bx(B, '#4a4f68', 1.1, 0.74, 0.05, 0, 0.85, 0.35); const pane = lit(bx(B, ON, 0.98, 0.62, 0.04, 0, 0.85, 0.37), ON);
  bx(B, '#6b6552', 0.42, 0.05, 0.03, -0.32, 0.26, 0.355); const led = lit(ball(B, '#6dff8f', 0.045, -0.5, 0.4 - 0.02, 0.36), '#6dff8f');
  const face = grp(B, 0, 0.85, 0.4), ey = [-1, 1].map((k) => lit(bx(face, OFF, 0.11, 0.2, 0.02, k * 0.22, 0.08, 0), OFF)), smile = lit(tube(face, OFF, [[-0.15, -0.1, 0], [-0.08, -0.17, 0], [0.08, -0.17, 0], [0.15, -0.1, 0]], 0.028), OFF);
  const SX = 0.38, SY = 0.25; bx(B, '#6b6552', 0.4, 0.4, 0.03, SX, SY, 0.352); bx(B, OFF, 0.33, 0.33, 0.03, SX, SY, 0.36);
  const chip = free(grp(R)), body = grp(chip); chip.scale.setScalar(1.3); bx(body, CH, 0.3, 0.3, 0.12, 0, 0, 0); for (const k of [-1, 1]) for (const y of [-0.08, 0.08]) bx(body, GOLD, 0.07, 0.06, 0.06, k * 0.17, y, 0); const ce = [-1, 1].map((k) => eye(body, k * 0.075, 0.03, 0.06, 0.06));
  const legs = [-1, 1].map((k) => ({ r: link(C, EDGE, 0.08), f: ball(C, EDGE, 0.16, k * 0.3, 0.1, 0.1, 1.4, 0.6, 1.4), k }));
  const arms = [-1, 1].map((k) => ({ k, a: link(R, EDGE, 0.055), b: link(R, EDGE, 0.055), j: ball(R, EDGE, 0.06, 0, 0, 0), h: ball(R, EDGE, 0.1, 0, 0, 0) }));
  // the hourglass, and how long it takes
  const top = Sg.face(G, 0, 0, 0), sg = (P, c, z) => { const g = Sg.outline(top, c, P); g.position.z = z; g.children[0].material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); return g; };
  sg([[-0.27, 0.36], [0.27, 0.36], [0.05, 0], [0.27, -0.36], [-0.27, -0.36], [-0.05, 0]], '#e8f6ff', 0); for (const y of [-0.4, 0.4]) bx(top, '#c8793a', 0.68, 0.1, 0.2, 0, y, 0);
  const up = sg([[-0.2, 0.31], [0.2, 0.31], [0, 0.02]], '#e08a1e', 0.08), low = sg([[-0.2, 0], [0.2, 0], [0, 0.27]], '#e08a1e', 0.08); low.position.y = -0.34; const run = lit(bx(top, '#e08a1e', 0.04, 0.34, 0.03, 0, -0.17, 0.09), '#e08a1e');
  word(top, '30', 0.085, '#ffffff', 0.72, 0.12, 0); word(top, 'MIN', 0.05, '#ffffff', 0.72, -0.27, 0);
  return { G, tick(u) {
    const X0 = -0.52; C.position.x = X0; const dead = S(0.64, 0.665, u) * (1 - S(0.875, 0.9, u)), glad = env(u, 0.25, 0.28, 0.42, 0.47), fret = env(u, 0.5, 0.53, 0.63, 0.65), tug = env(u, 0.12, 0.15, 0.165, 0.18), hopg = bump(u, 0.25, 0.32) + bump(u, 0.32, 0.39), thud = bump(u, 0.855, 0.9);
    B.position.y = 0.3 + 0.13 * hopg - 0.13 * dead + 0.012 * wave(u, 6) * (1 - dead); B.rotation.z = 0.05 * tug - 0.05 * dead + 0.05 * thud + 0.04 * glad * wave(u, 14);
    legs.forEach(({ k, r, f }) => { const p = [k * 0.32, 0.1 + 0.09 * hopg, 0.1]; f.position.set(...p); place(r, [k * 0.32, B.position.y + 0.06, 0.03], p); });
    tint(pane, OFF, ON, 1 - dead); tint(led, '#4a2a2a', '#6dff8f', 1 - dead); face.visible = dead < 0.5;
    ey.forEach((e, i) => { e.scale.set(1, blink(u * 7, 0.4, 3.0, 6.7) * (1 + 0.25 * fret) * (1 - 0.65 * glad), 1); e.position.set((i ? 0.22 : -0.22) + 0.05 * (env(u, 0.05, 0.08, 0.2, 0.24)), 0.08 + 0.07 * fret - 0.03 * env(u, 0.05, 0.08, 0.2, 0.24), 0); }); smile.scale.set(1 + 0.3 * glad, 1 + 0.5 * glad - 1.7 * fret, 1); smile.position.y = 0.02 * glad - 0.28 * fret;
    // the chip: in its socket, pulled out, thrown, sits on the floor, hops home
    const home = [X0 + SX, B.position.y + SY, 0.41], held = [X0 + 0.72, 0.85, 0.75], far = [0.98, 0.25, 0.45];
    const pull = S(0.13, 0.19, u), thr = S(0.21, 0.29, u), back = S(0.78, 0.865, u); let q = L3(home, held, pull); q = L3(q, far, thr); q[1] += 0.55 * sin(PI * thr); q = L3(q, home, back); q[1] += 0.55 * sin(PI * back) + 0.1 * bump(u, 0.29, 0.335) - 0.04 * bump(u, 0.74, 0.785); q[2] += 0.35 * sin(PI * back);
    chip.position.set(...q); body.rotation.z = -TAU * thr + TAU * back; ce.forEach((e) => { e.scale.y = blink(u * 7, 1.2, 3.6, 4.3); e.userData.look(-0.8 * env(u, 0.3, 0.34, 0.8, 0.86), 0.5 * env(u, 0.3, 0.34, 0.8, 0.86)); });
    arms.forEach(({ k, a, b, j, h }) => { const sh = [X0 + k * 0.64, B.position.y + 0.55, 0.05], rest = [X0 + k * 0.88, B.position.y + 0.2 + 0.75 * glad, 0.2]; let H = rest; if (k > 0) { const go = S(0.06, 0.12, u), rel = S(0.225, 0.27, u), on = [q[0] + 0.12, q[1] + 0.02, q[2] + 0.12]; H = L3(rest, u < 0.225 ? on : [X0 + 1.05, 1.2, 0.6], go * (1 - S(0.25, 0.3, u))); if (rel > 0 && u < 0.3) { } }
      const n = [(sh[0] + H[0]) / 2 + k * 0.14, (sh[1] + H[1]) / 2 - 0.1, (sh[2] + H[2]) / 2 + 0.03]; place(a, sh, n); place(b, n, H); j.position.set(...n); h.position.set(...H); });
    const f = S(0.36, 0.62, u); top.position.set(X0 * cos(0.4) - 0.12, 2.25, 0); show(top, pop(0.32, 0.7, u)); up.scale.setScalar(max(0.01, 1 - f)); up.visible = f < 0.99; up.position.y = 0; low.scale.set(0.4 + 0.6 * f, max(0.01, f), 1); low.visible = f > 0.01; run.visible = f > 0.005 && f < 0.985;
  } };
}

sketch('b6-r1-knocker-ring-1--rev', knocker, 1.44, 1.14, 0, 7);
sketch('b6-r1-disguise-ring-1--rev', disguise, 1.6, 1.47, 0, 7);
sketch('noisy-flat-ring-1', flat, 1.45, 1.22, 0, 7);
sketch('b6-r2-padlock-ring-2--rev', padlock, 1.44, 1.12, 0, 7);
sketch('standby-bot-ring-3--rev', night, 1.36, 0.98, 0, 7);
sketch('hound-ring-3--rev', guard, 1.99, 1.02, 0, 9);
sketch('half-hour-computer-ring-3', halfHour, 1.6, 1.42, 0, 7);

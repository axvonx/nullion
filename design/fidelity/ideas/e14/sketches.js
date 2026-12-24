// Set e14: critters of MINIX userspace and microcode, mended. Started from ideas/c7, d12, d13 and a9.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [0, 1, 2].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * b[k] + t * t * c[k]); });
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
const disc = (p, c, r, h, x, y, z, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, h, 24), c, x, y, z);
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => o.scale.setScalar(max(0.001, k));
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** an eye looking along +z of its own group; look(x, y) moves the pupil, shut(k) closes it */
function eye(p, x, y, z, r) { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const pu = ball(e, INK, r * 0.52, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look: (a, b) => pu.position.set(a * r * 0.45, b * r * 0.45, r * 0.52), open: (k) => (e.scale.y = max(0.1, k)) }; }
/** a foot that stays put on the floor while the body goes on: d = way walked so far, o = its share of the stride */
function step(d, stride, o) { const s = d / stride + o, n = floor(s), f = s - n, k = S(0, 0.5, f); return { x: (n - o + 0.75 - (1 - k)) * stride - d, lift: f < 0.5 ? sin(PI * f * 2) : 0 }; }
/** a flat musical note */
const note = (p, c) => { const g = loose(grp(p)); ball(g, c, 0.09, 0, 0, 0, 1.25, 0.9, 0.7); rod(g, c, [0.08, 0, 0], [0.08, 0.27, 0], 0.028); rod(g, c, [0.08, 0.27, 0], [0.19, 0.18, 0], 0.028); return g; };
const flyNote = (n, k, from, dx, dy) => { const c = min(1, max(0, k)); n.position.set(from[0] + dx * c, from[1] + dy * c + 0.05 * sin(c * 9), from[2]); size(n, k > 0 && k < 1 ? sin(PI * c) ** 0.6 * 1.15 : 0); n.rotation.z = 0.3 * sin(c * 7); };

// numbers and signs as pixels: 3 x 5 cells, c = one cell. A group whose middle is its origin.
const FONT = { 0: ['111', '101', '101', '101', '111'], 1: ['010', '110', '010', '010', '111'], '.': ['0', '0', '0', '0', '1'], '?': ['111', '001', '011', '000', '010'] };
const word = (p, txt, col, c, x = 0, y = 0, z = 0) => { const g = loose(grp(p, x, y, z)), n = [...txt].map((q) => FONT[q]), W = n.reduce((s, q) => s + q[0].length + 1, -1); let at = -W / 2; for (const q of n) { q.forEach((row, r) => [...row].forEach((k, i) => { if (k === '1') bx(g, col, c * 1.02, c * 1.02, 0.02, (at + i + 0.5) * c, (2 - r) * c, 0); })); at += q[0].length + 1; } return g; };

// ================= MINIX userspace

// ---- tin mouse: it runs down, falls over and is gone; the kennel that watched it sends out a fresh one just like it
function mouse() {
  const { G, R } = stage(-0.16); const TIN = '#e8a12f', TIN2 = '#b06d18', K = '#f6e2a0', PK = '#e8705a', BOXC = '#6d4a8a', BOXD = '#4b3166';
  const M = grp(R), T = grp(M), B = grp(T, 0, 0.11, 0); // T tips about the near wheels
  ball(B, TIN, 0.38, 0, 0.26, 0, 1.3, 0.9, 0.95); ball(B, TIN, 0.24, 0.42, 0.26, 0, 1.3, 0.85, 0.85); ball(B, PK, 0.07, 0.73, 0.25, 0);
  torus(B, TIN2, 0.34, 0.03, -0.05, 0.26, 0).rotation.y = PI / 2;
  const eyes = [-1, 1].map((k) => { const g = grp(B, 0.54, 0.36, k * 0.15); g.rotation.y = PI / 2 - k * 0.8; return eye(g, 0, 0, 0.03, 0.085); });
  const ears = [-1, 1].map((k) => { const g = grp(B, 0.22, 0.52, k * 0.2); disc(g, TIN2, 0.19, 0.06, 0, 0.14, 0).rotation.set(0, 0, PI / 2); disc(g, PK, 0.12, 0.07, 0.005, 0.14, 0).rotation.set(0, 0, PI / 2); g.rotation.y = -k * 0.45; return g; });
  const tail = grp(B, -0.46, 0.24, 0); tube(tail, TIN2, [[0, 0, 0], [-0.2, -0.06, 0], [-0.32, 0.08, 0.02], [-0.3, 0.26, 0]], 0.035);
  const key = grp(B, -0.2, 0.55, 0); rod(key, K, [0, 0, 0], [0, 0.24, 0], 0.045); const bow = grp(key, 0, 0.24, 0); for (const k of [-1, 1]) torus(bow, K, 0.12, 0.042, k * 0.13, 0.08, 0);
  const wh = [-0.24, 0.24].flatMap((x) => [-1, 1].map((k) => { const w = grp(T, x, 0.12, k * 0.3); disc(w, INK, 0.12, 0.09, 0, 0, 0).rotation.x = PI / 2; bx(w, K, 0.16, 0.04, 0.1, 0, 0, 0); return w; }));
  // the kennel: hollow, with a round-topped doorway in its +x end and one eye above it
  const H = loose(grp(R, -1.2, 0, 0)), D = 0.92, HW = 0.54, HH = 1.4;
  for (const k of [-1, 1]) { bx(H, BOXC, D, HH, 0.07, 0, HH / 2, k * HW); bx(H, INK, D - 0.02, HH - 0.02, 0.02, 0, HH / 2, k * (HW - 0.045)); } bx(H, INK, D + 0.05, 0.03, HW * 2 - 0.08, 0, 0.012, 0); bx(H, INK, D - 0.06, 0.02, HW * 2 - 0.08, 0, HH - 0.05, 0); bx(H, BOXD, 0.07, HH, HW * 2, -D / 2, HH / 2, 0); bx(H, INK, 0.02, HH - 0.1, HW * 2 - 0.08, -D / 2 + 0.05, HH / 2, 0); bx(H, BOXC, D, 0.07, HW * 2, 0, HH, 0);
  const sh = new THREE.Shape([[-HW, 0], [-HW, HH + 0.03], [HW, HH + 0.03], [HW, 0], [0.42, 0], [0.42, 0.5]].map(([a, b]) => new THREE.Vector2(a, b))); sh.absarc(0, 0.5, 0.42, 0, PI, false); sh.lineTo(-0.42, 0);
  const fr = new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false, curveSegments: 16 }); fr.rotateY(PI / 2); add(H, fr, '#8a62ab', D / 2 - 0.02, 0, 0);
  const wt = grp(H, D / 2 + 0.08, 1.15, 0); wt.rotation.y = PI / 2; const watch = eye(wt, 0, 0, 0, 0.17);
  const puffs = loose(grp(R)), puff = Sg.burst(puffs, 6, (g, i) => ball(g, i % 2 ? '#e4e0d4' : '#cfcdd2', 0.27, 0, 0, 0), 0.34);
  const X0 = 0.1, X1 = 1.15;
  return { G, tick(u) {
    const old = u < 0.6, x = old ? kf(u, [[0, X0], [0.02, X0 + 0.07], [0.16, 0.62], [0.27, X1]]) : kf(u, [[0.68, -1.2], [0.98, X0 - 0.07], [1, X0]]);
    const run = old ? 1 - S(0.12, 0.27, u) : S(0.7, 0.76, u), tip = old ? kf(u, [[0.3, 0], [0.33, -0.14], [0.39, 1.45], [0.41, 1.32], [0.43, 1.4]]) : 0;
    M.position.x = x; M.visible = u < 0.545 || u > 0.66; M.scale.setScalar(old ? 1 - 0.6 * S(0.5, 0.55, u) : L(0.72, 1, S(0.86, 0.97, u)));
    T.position.set(0, 0.345 * sin(Math.abs(tip)), Math.sign(tip) * 0.345 * (1 - cos(tip))); T.rotation.x = tip;
    B.position.y = 0.11 + 0.03 * run * Math.abs(sin(u * TAU * 24));
    wh.forEach((w) => (w.rotation.z = -x / 0.12));
    key.rotation.y = TAU * (old ? kf(u, [[0, 0], [0.12, 1.4], [0.3, 2.25]]) : 0) + (old ? 0 : TAU * 1.5 * S(0.88, 1.1, u) - TAU * 1.5 * S(0.88, 1.1, 1)); 
    eyes.forEach((e) => e.open(blink(u, 6, 0.1, 0.86) * (1 - 0.85 * (old ? S(0.3, 0.42, u) : 0))));
    ears.forEach((g, i) => (g.rotation.z = -0.3 * run + 0.5 * (old ? S(0.28, 0.4, u) : 0) + 0.12 * sin(u * TAU * 12 + i) * run));
    tail.rotation.y = 0.3 * sin(u * TAU * 12) * run;
    puffs.position.set(X1 - 0.1, 0.42, 0.42); puffs.rotation.y = 0.7; puff((u - 0.5) / 0.17);
    const see = env(u, 0.36, 0.42, 0.64, 0.7); watch.look(0.2 * see, L(0.1, -0.7, see)); watch.open(blink(u, 6, 0.2, 0.93) * (1 + 0.3 * see)); watch.e.scale.x = 1 + 0.2 * see;
    H.scale.set(1 + 0.05 * bump(u, 0.68, 0.78), 1 - 0.05 * bump(u, 0.68, 0.78), 1);
  } };
}
sketch('tin-comeback-mouse-me-minix-user--rev', mouse, 1.45, 0.8, 0, 6);

// ---- choosy barrel organ: the unsealed sheet is thrown out, the sealed one is played
function organ() {
  const { G, R } = stage(0.55); const WD = '#b8432f', TR = '#f0c04a', D = '#5a2a1a', MET = '#c3d2e4', MET2 = '#6f7f9c';
  const O = grp(R); O.rotation.y = -0.45;
  const wheels = [-0.38, 0.38].map((x) => { const w = grp(O, x, 0.275, 0.36); torus(w, TR, 0.22, 0.055); for (let i = 0; i < 4; i++) rod(w, TR, [0, 0, 0], [cos(i * TAU / 4) * 0.22, sin(i * TAU / 4) * 0.22, 0], 0.025); ball(w, D, 0.07, 0, 0, 0.02); return w; });
  for (const x of [-0.38, 0.38]) rod(O, D, [x, 0.275, -0.3], [x, 0.275, 0.36], 0.05);
  const bd = grp(O, 0, 0.3, 0); bx(bd, WD, 1.0, 0.9, 0.56, 0, 0.45, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.92, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.02, 0);
  bx(bd, INK, 0.62, 0.08, 0.03, -0.08, 0.42, 0.29);
  const card = loose(grp(bd)), blank = loose(grp(bd));
  bx(card, PALE, 0.52, 0.5, 0.035, 0, -0.24, 0); const seal = grp(card, 0, -0.27, 0.03); for (const k of [-1, 1]) bx(seal, '#8f1218', 0.1, 0.24, 0.02, k * 0.08, -0.17, 0).rotation.z = k * 0.3; disc(seal, '#d8232a', 0.2, 0.05, 0, 0, 0.02).rotation.x = PI / 2; disc(seal, '#ff7a6c', 0.1, 0.02, 0, 0, 0.055).rotation.x = PI / 2;
  bx(blank, '#c3c8d6', 0.52, 0.5, 0.035, 0, -0.24, 0); for (let i = 0; i < 3; i++) bx(blank, '#6c7388', 0.36, 0.045, 0.02, 0, -0.16 - i * 0.1, 0.022);
  const no = Sg.face(G, 0, 0, 0), yes = Sg.face(G, 0, 0, 0); Sg.cross(no); Sg.tick(yes);
  const lens = eye(bd, 0, 0.67, 0.3, 0.17); torus(lens.e, TR, 0.18, 0.04);
  // organ pipes: grey metal, straight, side by side, tallest in the middle, each with its dark mouth
  const pipes = [-2, -1, 0, 1, 2].map((i) => { const g = grp(bd, i * 0.2, 0.94, 0), h = 0.74 - Math.abs(i) * 0.15; rod(g, MET, [0, 0.08, 0], [0, h, 0], 0.088); rod(g, MET, [0, -0.02, 0], [0, 0.1, 0], 0.03, 0.088); bx(g, INK, 0.1, 0.06, 0.02, 0, 0.17, 0.085); disc(g, MET2, 0.09, 0.03, 0, h, 0); return g; });
  bx(bd, TR, 1.0, 0.05, 0.08, 0, 1.2, -0.07);
  const cr = grp(bd, 0.53, 0.47, 0.05); rod(cr, D, [-0.04, 0, 0], [0.09, 0, 0], 0.08); const crank = grp(cr, 0.1, 0, 0); rod(crank, TR, [0, 0, 0], [0, 0.27, 0], 0.045); rod(crank, TR, [0, 0.27, 0], [0.16, 0.27, 0], 0.035); ball(crank, D, 0.08, 0.17, 0.27, 0);
  const notes = [0, 1, 2].map(() => note(R, '#fff1b0'));
  return { G, tick(u) {
    const x = 0.25; O.position.x = x;
    const look = max(env(u, 0.1, 0.14, 0.2, 0.24), env(u, 0.46, 0.5, 0.54, 0.58)), play = env(u, 0.62, 0.66, 0.86, 0.9), nope = env(u, 0.2, 0.23, 0.32, 0.35);
    no.position.set(x, 2.42, 0.3); yes.position.set(x, 2.42, 0.3); Sg.show(no, Sg.pop(0.2, 0.38, u, 0.035) * 0.8); Sg.show(yes, Sg.pop(0.54, 0.68, u, 0.035) * 0.85);
    bd.position.y = 0.3 + 0.012 * sin(u * TAU * 6) + 0.07 * play * Math.abs(sin(u * TAU * 11));
    bd.rotation.x = 0.12 * look; bd.rotation.z = 0.015 * sin(u * TAU * 4) + 0.07 * play * sin(u * TAU * 5.5 + 0.2) - 0.05 * look + 0.1 * bump(u, 0.23, 0.31); bd.rotation.y = 0.14 * nope * sin(u * TAU * 30);
    lens.look(-0.3 * look, -1.1 * look); lens.e.scale.setScalar(1 + 0.2 * look); lens.e.scale.y *= blink(u, 7, 0.06, 0.94) * (1 - 0.65 * play) * (1 - 0.4 * nope);
    // the plain sheet is in the slot, is thrown well clear and drops out of sight; a new one slides in at the end
    const fly = min(1, max(0, (u - 0.25) / 0.17)), back = S(0.92, 0.98, u), first = u < 0.6;
    blank.position.set(-0.08 - 1.25 * (first ? fly : 0), 0.42 + (first ? 1.5 * fly - 1.95 * fly * fly : 0), 0.33 + (first ? 0.35 * S(0, 0.4, fly) : 0)); blank.rotation.set(-0.2, 0, first ? 3.4 * fly : 0); size(blank, first ? 1 - S(0.8, 1, fly) : back); blank.visible = first ? fly < 1 : back > 0.02;
    const inn = S(0.39, 0.47, u), eat = S(0.66, 0.84, u);
    card.position.set(L(0.85, -0.08, inn), L(0.95, 0.42, inn) + 0.2 * sin(PI * inn), 0.33 + 0.3 * sin(PI * inn)); card.rotation.set(-0.2, 0, -0.9 * (1 - inn)); const c = S(0.39, 0.42, u); card.scale.set(c + 0.001, max(0.001, c * (1 - eat)), c + 0.001); card.visible = u > 0.392 && eat < 0.97;
    crank.rotation.x = -TAU * 3 * S(0.63, 0.88, u);
    pipes.forEach((p, i) => p.scale.set(1, 1 + 0.14 * play * max(0, sin(u * TAU * 11 + i * 1.2)), 1));
    notes.forEach((n, i) => { flyNote(n, (u - 0.68 - i * 0.07) / 0.16, [x + [-0.35, 0.35, 0][i], 1.95, 0.2], [-0.5, 0.5, 0.1][i], 0.5); n.scale.multiplyScalar(1.35); });
  } };
}
sketch('barrel-organ-me-minix-user--rev', organ, 1.48, 1.26, 0, 7);

// ---- stowaway cricket: a shut computer chirps; its side swings open on a cricket among the cables, which pulls it shut again
function cricket() {
  const { G, R } = stage(-0.08); const CASE = '#d9c79a', CASE2 = '#b39c6c', IN = '#2a2438', GR = '#6fd04e', DG = '#2f7a34', LG = '#d2f284';
  const W = 1.5, H = 1.72, D = 0.86, P = loose(grp(R, 0.3, 0.08, -0.1));
  bx(P, CASE, W, 0.08, D, 0, 0.04, 0); bx(P, CASE, W, 0.08, D, 0, H - 0.04, 0); bx(P, IN, W, H - 0.1, 0.06, 0, H / 2, -D / 2 + 0.03); bx(P, CASE2, 0.08, H, D, -W / 2 + 0.04, H / 2, 0);
  bx(P, CASE, 0.14, H, D, W / 2 - 0.07, H / 2, 0); // the front of the tower: drive slots, a light, a button
  const fx = W / 2 + 0.01; for (const y of [1.42, 1.2]) bx(P, INK, 0.03, 0.12, 0.6, fx, y, 0); disc(P, PALE, 0.1, 0.05, fx, 0.88, 0).rotation.z = PI / 2; const led = bx(P, '#58ff7a', 0.03, 0.07, 0.12, fx, 0.66, 0); for (const y of [0.44, 0.34, 0.24]) bx(P, CASE2, 0.03, 0.05, 0.56, fx, y, 0);
  for (const [x, z] of [[-0.58, 0.28], [0.58, 0.28], [-0.58, -0.3], [0.58, -0.3]]) bx(P, INK, 0.2, 0.08, 0.16, x, -0.04, z);
  // inside: a green board with chips and two loops of cable
  bx(P, '#2b4d68', 0.96, 1.0, 0.04, 0.02, 1.08, -0.34); bx(P, INK, 0.3, 0.3, 0.05, -0.18, 1.3, -0.31); for (let i = 0; i < 3; i++) bx(P, '#e8b93a', 0.05, 0.42, 0.05, 0.16 + i * 0.12, 1.28, -0.31);
  tube(P, '#e8503c', [[-0.62, 1.5, -0.2], [-0.5, 1.1, -0.1], [-0.6, 0.6, -0.12], [-0.45, 0.12, -0.2]], 0.035); tube(P, '#ffc93e', [[-0.66, 1.4, -0.12], [-0.58, 0.95, -0.04], [-0.66, 0.5, -0.05], [-0.6, 0.1, -0.12]], 0.035);
  const door = grp(P, -W / 2, 0, D / 2 + 0.005); bx(door, CASE, W - 0.1, H - 0.02, 0.05, (W - 0.1) / 2, H / 2, 0); for (let i = 0; i < 4; i++) bx(door, CASE2, 0.4, 0.05, 0.02, 0.7, 0.42 + i * 0.12, 0.03); bx(door, CASE2, 0.05, 0.24, 0.05, W - 0.22, H / 2 + 0.2, 0.04);
  const C = grp(P, -0.04, 0.08, 0.08), B = grp(C);
  ball(B, GR, 0.2, -0.16, 0.33, 0, 1.7, 0.95, 0.95); ball(B, LG, 0.17, -0.16, 0.27, 0, 1.55, 0.75, 1.02);
  const wing = [-1, 1].map((k) => { const w = grp(B, 0.02, 0.45, k * 0.08); ball(w, DG, 0.13, -0.22, 0.02, 0, 2.1, 0.35, 0.75); return { w, k }; });
  ball(B, GR, 0.17, 0.14, 0.4, 0); const Hd = grp(B, 0.28, 0.56, 0); ball(Hd, GR, 0.23, 0, 0, 0);
  const eyes = [-1, 1].map((k) => { const g = grp(Hd, 0.1, 0.09, k * 0.14); g.rotation.y = PI / 2 - k * 0.7; return eye(g, 0, 0, 0.03, 0.125); });
  const ant = [-1, 1].map((k) => { const g = grp(Hd, 0, 0.18, k * 0.08); tube(g, DG, [[0, 0, 0], [0.02, 0.25, k * 0.06], [-0.1, 0.42, k * 0.1], [-0.28, 0.46, k * 0.12]], 0.024); return { g, k }; });
  const hind = [-1, 1].map((k) => ({ k, draw: limb(B, DG, 0.045, 2) })), front = [-1, 1].flatMap((k) => [0.02, 0.22].map((x) => ({ k, x, draw: limb(B, DG, 0.034, 2) })));
  const notes = [0, 1, 2, 3].map(() => note(R, '#fff1b0'));
  return { G, tick(u) {
    const open = kf(u, [[0.34, 0], [0.45, 2.02], [0.49, 1.94], [0.78, 1.94], [0.87, 0], [0.89, 0.07], [0.91, 0]]);
    const song = max(env(u, 0.0, 0.03, 0.3, 0.34), env(u, 0.46, 0.5, 0.62, 0.65)), shy = env(u, 0.65, 0.69, 0.88, 0.94);
    door.rotation.y = -open - 0.05 * song * (open < 0.02 ? max(0, sin(u * TAU * 12)) : 0);
    P.position.y = 0.08; P.rotation.z = 0.012 * song * sin(u * TAU * 24) * (1 - S(0, 0.2, open)); led.scale.setScalar(0.7 + 0.6 * max(0, sin(u * TAU * 7)));
    B.position.y = -0.07 * shy + 0.02 * song * Math.abs(sin(u * TAU * 24)); B.rotation.z = 0.12 * song - 0.06 * shy; Hd.rotation.y = -0.75 * shy; Hd.rotation.z = 0.1 * song * sin(u * TAU * 20);
    eyes.forEach((e) => { e.open(blink(u, 7, 0.72) * (1 - 0.72 * song * (1 - shy)) * (1 + 0.25 * shy)); e.look(0, 0); });
    ant.forEach(({ g, k: s }) => { g.rotation.z = 0.3 * shy + 0.08 * sin(u * TAU * 5 + s) + 0.12 * song * sin(u * TAU * 20 + s); });
    wing.forEach(({ w, k: s }) => { w.rotation.z = -0.5 * song * (0.6 + 0.4 * sin(u * TAU * 40)); w.rotation.x = s * 0.2 * song * sin(u * TAU * 40); });
    const drop = B.position.y; hind.forEach(({ k: s, draw }) => draw([[-0.08, 0.33, s * 0.16], [-0.36, 0.72 + 0.04 * song * sin(u * TAU * 24), s * 0.24], [-0.4, 0.045 - drop, s * 0.24]]));
    front.forEach(({ k: s, x, draw }) => draw([[x, 0.33, s * 0.1], [x + 0.08, 0.28, s * 0.22], [x + 0.1, 0.04 - drop, s * 0.2]]));
    notes.forEach((n, i) => { flyNote(n, ((u - [0.97, 0.13, 0.47, 0.55][i] + 1) % 1) / 0.15, [[0.0, 0.5, 0.2, 0.6][i], i < 2 ? 1.95 : 1.9, 0.2], i % 2 ? 0.35 : -0.25, 0.4); n.scale.multiplyScalar(1.4); });
  } };
}
sketch('cricket-me-minix-user--rev', cricket, 1.62, 1.14, 0, 7);

// ================= microcode

// ---- the porter: one job, copying a row of blocks; the pause leaves the bar and the row just as they were
function porter() {
  const { G, R } = stage(0.55), BODY = '#35b7c9', DARK = '#1d6b80', N = 6, GAP = 0.36, X0 = -0.72;
  const P = grp(R), Y = grp(P), wheel = grp(Y, 0, 0.36, 0); Y.scale.setScalar(0.88); torus(wheel, '#5a4a66', 0.27, 0.095); for (let i = 0; i < 3; i++) bx(wheel, PALE, 0.5, 0.065, 0.07, 0, 0, 0).rotation.z = i * PI / 3;
  const B = grp(Y, 0, 0.36, 0);
  for (const z of [-0.2, 0.2]) rod(B, DARK, [0, 0, z], [0, 0.5, z], 0.05); rod(B, DARK, [0, 0, -0.2], [0, 0, 0.2], 0.05);
  bx(B, BODY, 0.82, 0.66, 0.6, 0, 0.78, 0); bx(B, DARK, 0.86, 0.09, 0.64, 0, 0.47, 0);
  const eyes = [-0.19, 0.19].map((x) => eye(B, x, 0.88, 0.31, 0.14));
  const cube = (p) => { bx(p, '#b98cff', 0.27, 0.27, 0.27, 0, 0.135, 0); bx(p, PALE, 0.285, 0.05, 0.285, 0, 0.17, 0); };
  bx(B, INK, 0.76, 0.2, 0.03, 0, 0.6, 0.31); const cells = Array.from({ length: N }, (_, i) => bx(B, '#ffe14a', 0.095, 0.13, 0.03, -0.29 + i * 0.116, 0.6, 0.33));
  bx(B, DARK, 0.1, 0.36, 0.4, -0.45, 0.62, 0); bx(B, INK, 0.02, 0.28, 0.32, -0.505, 0.62, 0); // the hatch in its back
  const row = Array.from({ length: N }, () => { const g = loose(grp(R)); cube(g); return g; });
  const stands = [-1, 1].map((k) => ({ k, r: link(B, DARK, 0.045), f: ball(B, '#ff8a5b', 0.1, 0, 0, 0, 1.6, 0.7, 1.1) }));
  const pause = Sg.face(R, 0, 0, 0); pause.rotation.set(-0.32, 0, 0); disc(pause, '#ffe14a', 0.3, 0.08, 0, 0, 0).rotation.x = PI / 2; for (const x of [-0.095, 0.095]) bx(pause, INK, 0.09, 0.3, 0.04, x, 0, 0.06);
  // it stops to set down each block: the time each one leaves the hatch
  const AT = [0.05, 0.13, 0.21, 0.5, 0.58, 0.66], xs = [[0, X0]]; AT.forEach((t, i) => { xs.push([t, X0 + i * GAP]); xs.push([t + 0.025, X0 + i * GAP]); }); xs.push([0.74, X0 + 5 * GAP + 0.22], [0.82, X0 + 5 * GAP + 0.22], [0.98, X0]);
  return { G, tick(u) {
    const x = kf(u, xs); P.position.x = x; wheel.rotation.z = -x / 0.317;
    const sit = kf(u, [[0.25, 0], [0.3, 1.06], [0.32, 1], [0.42, 1], [0.45, -0.15], [0.48, 0]]), v = (kf(min(1, u + 0.008), xs) - kf(max(0, u - 0.008), xs)) / 0.016;
    B.position.y = 0.36 - 0.2 * sit + 0.012 * sin(u * TAU * 8); B.rotation.z = -0.022 * v * (1 - 0.3 * S(0.8, 0.84, u));
    const s = S(0, 0.8, max(0, sit));
    stands.forEach(({ k, r, f }) => { const foot = [k * L(0.2, 0.52, s), L(0.46, -0.36 + 0.2 * max(0, sit) + 0.07, s), 0.12]; f.position.set(...foot); place(r, [k * 0.3, 0.47, 0.12], foot); });
    eyes.forEach((e) => { e.open(blink(u, 7, 0.335, 0.4, 0.9) * (1 - 0.35 * env(u, 0.29, 0.32, 0.41, 0.44))); e.look(u > 0.8 && u < 0.97 ? -0.6 : 0.4, -0.3 * sit); });
    row.forEach((g, i) => { const k = min(1, max(0, (u - AT[i]) / 0.045)), gone = 1 - S(0.755 + i * 0.008, 0.79 + i * 0.008, u); g.visible = u >= AT[i] && gone > 0.02; const land = X0 + i * GAP - 0.68;
      g.position.set(L(land + 0.2, land, S(0, 0.6, k)), 0.68 * (1 - k * k) + 0.03 * bump(k, 0.9, 1), 0); g.scale.setScalar(max(0.001, gone * L(0.55, 1, S(0, 0.7, k)))); });
    cells.forEach((c, i) => { c.visible = u > AT[i] + 0.02 && u < 0.8 + (5 - i) * 0.012; });
    pause.position.set(x, 1.92, 0.2); Sg.show(pause, Sg.pop(0.27, 0.46, u));
  } };
}
sketch('three-dial-porter-microcode--rev', porter, 1.42, 0.98, 0, 7);

// ---- the fine-work chest: a speck; its big glass comes out, and the speck is a very small number
function cabinet() {
  const { G, R } = stage(0.55), WOOD = '#8a5230', WOOD2 = '#c07a3c', BRASS = '#ffd36a', GLASS = '#e9f7ff';
  const P = grp(R), box = grp(P);
  bx(box, WOOD, 1.1, 0.5, 0.62, 0, 0, 0); for (const y of [-0.19, 0.19]) bx(box, BRASS, 1.14, 0.06, 0.66, 0, y, 0); bx(box, INK, 0.94, 0.02, 0.46, 0, 0.25, 0);
  const lid = grp(box, 0, 0.27, -0.31); bx(lid, WOOD2, 1.14, 0.12, 0.66, 0, 0.05, 0.33); bx(lid, BRASS, 0.2, 0.07, 0.05, 0, 0.05, 0.68);
  const ey = eye(box, 0, 0.0, 0.32, 0.17);
  const legs = [[-0.42, 0.2, 0], [0.42, 0.2, PI], [-0.42, -0.2, PI], [0.42, -0.2, 0]].map(([x, z, ph]) => ({ x, z, ph, r: link(P, BRASS, 0.06), f: ball(P, BRASS, 0.1, 0, 0, 0, 1.4, 0.6, 1.3) }));
  const LR = 0.68, stem = link(P, BRASS, 0.075), cuff = ball(P, PALE, 0.11, 0, 0, 0);
  const lens = grp(P); lens.rotation.x = -0.32; torus(lens, BRASS, LR, 0.07); disc(lens, GLASS, LR, 0.02, 0, 0, 0).rotation.x = PI / 2;
  const num = word(R, '0.0001', '#16203a', 0.05); num.rotation.x = -0.32;
  const speck = loose(grp(R)); speck.rotation.x = -0.32; ball(speck, '#ffffff', 0.05, 0, 0, 0);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.75], [0.18, -0.2], [0.8, -0.2], [0.98, -0.75]]); P.position.x = x;
    const walk = env(u, 0, 0.03, 0.15, 0.19) + env(u, 0.81, 0.84, 0.95, 0.98);
    const by = 0.58 - 0.08 * bump(u, 0.19, 0.28) + 0.035 * walk * Math.abs(sin(u * TAU * 16)) + 0.01 * sin(u * TAU * 6) - 0.08 * bump(u, 0.75, 0.83);
    box.position.y = by; box.rotation.z = 0.05 * walk * sin(u * TAU * 16);
    legs.forEach((g) => { const s = sin(u * TAU * 16 + g.ph), h = 0.12 * max(0, s) * walk, fx = g.x * 1.15 + 0.1 * cos(u * TAU * 16 + g.ph) * walk; g.f.position.set(fx, 0.065 + h, g.z * 1.2); place(g.r, [g.x, by - 0.22, g.z], [fx, 0.09 + h, g.z * 1.2]); });
    const open = kf(u, [[0.23, 0], [0.28, 1], [0.73, 1], [0.77, 0]]); lid.rotation.x = -1.7 * open;
    // the glass grows up out of the chest and swings over the speck
    const rise = kf(u, [[0.26, 0], [0.37, 1.05], [0.4, 1], [0.66, 1], [0.73, 0]]), over = S(0.36, 0.44, u) * (1 - S(0.62, 0.68, u)), k = S(0, 0.7, rise);
    const c = [0.55 * over, by + 0.12 + 1.3 * rise, 0.06 + 0.12 * over]; lens.position.set(...c); size(lens, k); lens.visible = rise > 0.02;
    const foot = [c[0] - 0.12 * over, c[1] - LR * k * 0.98, c[2] + 0.2 * k * S(0.45, 0.85, rise)]; place(stem, [0, by, 0], foot); cuff.position.set(...foot); stem.visible = cuff.visible = rise > 0.02; stem.scale.x = stem.scale.z = max(0.001, k); size(cuff, k);
    const big = S(0.38, 0.45, u) * (1 - S(0.61, 0.67, u)); num.scale.setScalar(max(0.001, big)); num.visible = big > 0.05; num.position.set(0.35, 1.98, 0.3);
    speck.position.set(0.35, 1.98 + 0.03 * sin(u * TAU * 3), -0.1); speck.scale.setScalar(1 + 0.15 * sin(u * TAU * 6)); 
    ey.look(0.6, 0.6 + 0.4 * env(u, 0.25, 0.35, 0.66, 0.72)); ey.open(blink(u, 7, 0.1, 0.9) * (1 + 0.25 * env(u, 0.42, 0.47, 0.6, 0.64)));
  } };
}
sketch('fine-work-cabinet-microcode--rev', cabinet, 1.5, 1.32, 0, 6.5);

// ---- the snail whose music box shell has one bent peg: wrong note, a plaster, right note; power off, and the plaster is lost
function snail() {
  const { G, R } = stage(0.55), BUTTER = '#e9d85c', CORAL = '#e8705a', Rd = 0.46, CX = -0.36, CY = 1.1, brass = '#ffd060';
  const P = grp(R), Yw = grp(P), F = grp(Yw);
  ball(F, BUTTER, 0.19, 0, 0.12, 0, 4.0, 0.65, 1.3); for (const s of [-1, 1]) tube(F, CORAL, [[-0.66, 0.13, s * 0.22], [0, 0.15, s * 0.245], [0.62, 0.13, s * 0.22]], 0.025);
  const H = grp(F, 0.68, 0.22, 0); ball(H, BUTTER, 0.23, 0, 0, 0, 1, 1.2, 0.95);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.02, 0.18, s * 0.11); rod(q, BUTTER, [0, 0, 0], [0.09, 0.4, s * 0.09], 0.05, 0.04); const tip = grp(q, 0.095, 0.405, s * 0.092); tip.rotation.y = 0.5; return { q, s, e: eye(tip, 0, 0, 0, 0.13) }; });
  rod(Yw, '#3a55a8', [CX, 0.14, -0.3], [CX, CY, -0.3], 0.08); rod(Yw, '#3a55a8', [CX, CY, -0.34], [CX, CY, 0], 0.06);
  const D = grp(Yw, CX, CY, 0); disc(D, '#5f7fd8', Rd, 0.44, 0, 0, 0).rotation.x = PI / 2;
  for (const s of [-1, 1]) { torus(D, '#3a55a8', Rd - 0.02, 0.04, 0, 0, s * 0.22); const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.1, r = 0.36 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * 0.235]); } tube(D, '#c8d8ff', pts, 0.033); }
  for (let i = 1; i < 7; i++) { const a = PI / 2 + (i / 7) * TAU; rod(D, brass, [cos(a) * (Rd - 0.02), sin(a) * (Rd - 0.02), 0], [cos(a) * (Rd + 0.14), sin(a) * (Rd + 0.14), 0], 0.06); ball(D, brass, 0.085, cos(a) * (Rd + 0.14), sin(a) * (Rd + 0.14), 0); }
  rod(D, '#e8303c', [0, Rd - 0.02, 0], [0, Rd + 0.1, 0], 0.07); rod(D, '#e8303c', [0, Rd + 0.1, 0], [0.19, Rd + 0.19, 0], 0.07); ball(D, '#e8303c', 0.09, 0.19, Rd + 0.19, 0); ball(D, '#e8303c', 0.072, 0, Rd + 0.1, 0);
  // the sticking plaster, thick enough to swallow the peg
  const pl = loose(grp(D)), SK = '#f7c193'; bx(pl, SK, 0.56, 0.3, 0.26, 0, 0, 0); for (const k of [-1, 1]) disc(pl, SK, 0.15, 0.26, k * 0.28, 0, 0).rotation.x = PI / 2; bx(pl, '#fff0dc', 0.26, 0.302, 0.28, 0, 0, 0); for (const k of [-1, 1]) for (const y of [-0.05, 0.05]) bx(pl, '#b9744a', 0.04, 0.04, 0.02, k * 0.27, y, 0.135);
  const sour = note(R, '#ff4a55'), good = note(R, '#8dff8a'), pw = Sg.face(R, 0, 0, 0); pw.rotation.set(-0.32, 0, 0);
  { const a = add(pw, new THREE.TorusGeometry(0.27, 0.06, 6, 24, TAU * 0.78), '#ffffff'); a.rotation.z = PI / 2 + TAU * 0.11; bx(pw, '#ffffff', 0.12, 0.32, 0.1, 0, 0.2, 0); }
  return { G, tick(u) {
    const x = 0.08; P.position.x = x; const off = env(u, 0.66, 0.7, 0.84, 0.88);
    // one whole turn with the plaster on, one without; the bent peg is on top at 0.1 to 0.32 and at 0.54 to 0.86
    D.rotation.z = -TAU * kf(u, [[0, 0.8], [0.1, 1], [0.33, 1], [0.54, 2], [0.88, 2], [1, 2.0 + 0.8 - 0.0]]);
    D.position.y = CY + 0.012 * sin(u * TAU * 8) * (1 - off) - 0.05 * bump(u, 0.09, 0.16) - 0.05 * bump(u, 0.27, 0.34);
    const wince = bump(u, 0.09, 0.2), glad = env(u, 0.54, 0.58, 0.63, 0.67);
    H.rotation.z = 0.03 * sin(u * TAU * 5) * (1 - off) + 0.12 * glad - 0.15 * off; F.scale.set(1 + 0.03 * sin(u * TAU * 4), 1 - 0.03 * sin(u * TAU * 4), 1);
    stalks.forEach(({ q, s, e }, i) => { q.rotation.z = 0.35 * env(u, 0.16, 0.22, 0.32, 0.38) + 0.1 * sin(u * TAU * 4 + i * 2) * (1 - off) - 0.3 * wince - 0.55 * off; q.rotation.x = -s * 0.15 * off; e.open(blink(u, 7, 0.45, 0.95) * (1 - 0.7 * wince) * (1 - 0.95 * off)); e.look(0, 0); });
    const sh = 1 - S(0.27, 0.34, u); flyNote(sour, 0, [0, 0, 0], 0, 0); sour.position.set(x - 0.95, 1.98 + 0.06 * sin(u * 30), 0.3); size(sour, Sg.pop(0.1, 0.27, u, 0.035) * 1.7); sour.rotation.z = 0.3 * sin(u * TAU * 20) * sh;
    const g = min(1, max(0, (u - 0.54) / 0.15)); good.position.set(x - 0.95, 1.96 + 0.16 * g, 0.3); size(good, Sg.pop(0.54, 0.69, u, 0.035) * 1.7); good.rotation.z = 0.12 * sin(u * TAU * 6);
    // on: down from above. off: slides away over the back edge and drops
    const inn = S(0.2, 0.29, u), out = min(1, max(0, (u - 0.75) / 0.12)), on = u > 0.2 && out < 1; pl.visible = on;
    pl.position.set(0.09 - 0.8 * S(0, 0.6, out), Rd + 0.19 + 0.75 * (1 - inn) + 0.12 * sin(PI * min(1, out * 1.6)) - 1.0 * out * out, 0); pl.rotation.z = 0.1 * (1 - inn) + 1.6 * out + 0.12 * inn; pl.scale.setScalar(max(0.001, S(0.2, 0.225, u) * (1 - S(0.85, 1, out)))); pl.position.z = 0.32 * S(0, 0.35, out);
    pw.position.set(x + 0.7, 1.9, 0.2); Sg.show(pw, Sg.pop(0.65, 0.87, u, 0.035) * (0.86 + 0.14 * cos(u * TAU * 18)));
  } };
}
sketch('snail-microcode--rev', snail, 1.5, 1.16, 0, 7);

// ---- undocumented coelacanth
{
  // timed in seconds
  const bump = (t, a, b) => (t > a && t < b ? sin((PI * (t - a)) / (b - a)) ** 2 : 0), wob = (t, a, f = 17, d = 6) => (t > a ? sin((t - a) * f) * Math.exp(-(t - a) * d) : 0);
  const blink = (t, ...at) => at.reduce((o, a) => o * (1 - bump(t, a - 0.11, a + 0.11)), 1), free = loose, own = (o) => { o.material = o.material.clone(); return o; };
function coelacanth() {
  const G = new THREE.Group(), F = grp(G);
  const lamp = grp(G, 0.1, -0.42, 0.55); add(lamp, new THREE.CylinderGeometry(0.2, 0.26, 0.12, 16), '#aa408c', 0, -0.2, 0);
  const beam = grp(lamp); add(beam, new THREE.CylinderGeometry(0.2, 0.13, 0.3, 16), '#aa408c', 0, 0.05, 0); add(beam, new THREE.CylinderGeometry(0.21, 0.21, 0.04, 16), '#fff2fc', 0, 0.21, 0);
  // a torch beam: pale yellow with a softer rim, from the lamp up to the fish, whose body hides where it ends
  lamp.scale.setScalar(1.4); lamp.position.y = -0.75;
  const spot = free(grp(G, -0.7, -0.94, -0.75)), rays = grp(spot);
  [[0.17, 0.72, '#a8955f'], [0.1, 0.46, '#fff0a6']].forEach(([a, b, c], i) => {
    const o = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-a, 0], [a, 0], [b, 1.68], [-b, 1.68]].map(([x, y]) => new THREE.Vector2(x, y)))), new THREE.MeshBasicMaterial({ color: c })); o.position.z = i * 0.02; free(o); rays.add(o);
  });
  // the name label a museum would put on it, with a question mark where the name should be
  const found = free(Sg.face(G, 1.42, 2.12, 0.3)), tag = grp(found); Sg.outline(tag, '#a8623a', [[-0.5, 0.42], [0.5, 0.42], [0.5, -0.42], [-0.5, -0.42]], 1); const card = Sg.outline(tag, '#fff3d6', [[-0.42, 0.34], [0.42, 0.34], [0.42, -0.34], [-0.42, -0.34]], 1); card.position.z = 0.05;
  word(tag, '?', INK, 0.11, 0, 0, 0.14);
  const lit = [], mat = (o) => { own(o); lit.push([o, o.material.color.clone()]); return o; };
  const blue = '#3f6fd0', deep = '#27479a', fin = '#5f95e8', fleck = '#e6f0ff';
  const Y = 0.95, b = (p, c, ...a) => mat(ball(p, c, ...a));
  b(F, blue, 0.42, 0.05, Y, 0, 1.75, 0.95, 0.66); b(F, blue, 0.34, 0.55, Y, 0, 1.25, 1, 0.75); b(F, deep, 0.2, -0.68, Y, 0, 1.8, 0.9, 0.6);
  for (const [x, y] of [[-0.35, 0.12], [-0.08, -0.14], [0.18, 0.16], [0.32, -0.08], [-0.55, -0.02], [0.02, 0.24], [-0.22, -0.02]]) for (const s of [-1, 1]) b(F, fleck, 0.045, x, Y + y, s * (0.28 - Math.abs(y) * 0.3), 1.3, 1, 0.5);
  const jaw = grp(F, 0.66, Y - 0.14, 0); mat(ball(jaw, deep, 0.17, 0.13, -0.02, 0, 1.5, 0.55, 1.1)); tube(F, INK, [[0.98, Y - 0.06, 0.05], [0.88, Y - 0.12, 0.2], [0.66, Y - 0.13, 0.27]], 0.022);
  const eyes = [-1, 1].map((s) => { const e = grp(F, 0.7, Y + 0.09, s * 0.22); ball(e, '#ffe36a', 0.14, 0, 0, 0, 1, 1, 0.6); const p = grp(e, 0.04, 0, s * 0.075); ball(p, INK, 0.065, 0, 0, 0, 1, 1, 0.5); ball(p, '#ffffff', 0.026, 0.035, 0.035, s * 0.03); return { e, p }; });
  const lobe = (x, y, z, dir, s) => { const g = grp(F, x, y, z); mat(rod(g, deep, [0, 0, 0], [dir[0], dir[1], s * 0.14], 0.09, 0.065)); const p = grp(g, dir[0], dir[1], s * 0.14); const q = b(p, fin, 0.17, dir[0] * 0.55, dir[1] * 0.55, 0, 1.4, 0.7, 0.25); q.rotation.z = Math.atan2(dir[1], dir[0]); return { g, p }; };
  const fins = [lobe(0.3, Y - 0.26, 0.19, [-0.05, -0.27], 1), lobe(0.3, Y - 0.26, -0.19, [-0.05, -0.27], -1), lobe(-0.3, Y - 0.26, 0.14, [-0.13, -0.22], 1), lobe(-0.3, Y - 0.26, -0.14, [-0.13, -0.22], -1)];
  const top = [lobe(-0.35, Y + 0.3, 0, [-0.13, 0.22], 0), lobe(-0.42, Y - 0.22, 0, [-0.18, -0.2], 0)];
  const spines = grp(F, 0.12, Y + 0.34, 0); for (let i = 0; i < 4; i++) mat(rod(spines, fin, [-i * 0.09, 0, 0], [-0.1 - i * 0.12, 0.3 - i * 0.035, 0], 0.035, 0.008));
  const tail = grp(F, -0.92, Y, 0); mat(rod(tail, deep, [0.06, 0, 0], [-0.46, 0, 0], 0.11, 0.055)); const fan = grp(tail, -0.16, 0, 0); b(fan, fin, 0.22, 0, 0.15, 0, 1.3, 0.95, 0.2); b(fan, fin, 0.22, 0, -0.15, 0, 1.3, 0.95, 0.2); b(tail, fin, 0.11, -0.52, 0, 0, 1.3, 1, 0.3);
  const dim = new THREE.Color('#2d2c48'), T = 9;
  return { G, tick(u) {
    const t = u * T, w = (TAU * t) / T;
    // the light: in from the left, rests on the fish, on to the right, goes out, returns to the left unseen
    const ang = 0.72 - 0.72 * S(0.6, 2.2, t) - 0.72 * S(5.6, 7.1, t) + 1.44 * S(7.7, 8.5, t), on = S(0.1, 0.6, t) * (1 - S(7.1, 7.6, t));
    beam.rotation.z = ang * 0.5; spot.rotation.z = ang * 0.5 - 0.14; rays.scale.set(on + 1e-3, S(0, 0.6, on) + 1e-3, 1); rays.visible = on > 0.03; Sg.show(tag, Sg.pop(2.3 / T, 5.8 / T, u, 0.035));
    const l = S(1.5, 2.2, t) * (1 - S(5.7, 6.5, t)), start = S(2.1, 2.5, t) * (1 - S(5.4, 6.2, t)), x = 0.22 * sin(w);
    F.position.set(x - 0.12 * bump(t, 2.15, 2.6), 0.07 * sin(w * 2) + 0.14 * bump(t, 2.2, 3.0), 0); F.rotation.z = 0.04 * cos(w * 2) + 0.1 * wob(t, 2.25, 10, 2.2);
    const beat = w * 9;
    fins.forEach(({ g, p }, i) => { const ph = i === 0 || i === 3 ? 0 : Math.PI; g.rotation.z = (0.45 + 0.35 * start) * sin(beat + ph); g.rotation.x = (i % 2 ? -1 : 1) * -0.45 * start; p.rotation.z = 0.35 * sin(beat + ph - 0.9); p.scale.setScalar(1 + 0.3 * start); });
    top.forEach(({ g, p }, i) => { g.rotation.x = 0.35 * sin(beat + i * 2); p.scale.setScalar(1 + 0.3 * start); }); tail.rotation.y = 0.42 * sin(beat); fan.rotation.y = 0.35 * sin(beat - 0.9);
    spines.scale.y = 0.6 + 0.9 * start + 0.25 * wob(t, 2.4, 16, 4); jaw.rotation.z = -0.6 * (bump(t, 2.3, 3.4) + 0.5 * bump(t, 4.0, 4.8));
    eyes.forEach(({ e, p }) => { const k = 1 + 0.3 * start + 0.15 * wob(t, 2.2, 18, 4); e.scale.set(k, k * max(0.08, blink(t, 0.9, 4.6, 8.0)), 1); p.scale.setScalar(1 - 0.25 * start); });
    for (const [o, c] of lit) o.material.color.copy(dim).lerp(c, l);
  } };
}

  sketch('coelacanth-microcode--rev', coelacanth, 2.08, 0.66, 0, 7);
}

{
  const own = (o) => { o.material = o.material.clone(); return o; };
const D = { fur: '#e08a3c', dark: '#5a2a1c', belly: '#ffe6bd', pink: '#f08ca0', stripe: '#a9521f', white: '#fff8ea' };
function dormouse() {
  const G = new THREE.Group(), body = grp(G), haunch = ball(body, D.fur, 0.36, 0, 0, 0), chest = ball(body, D.belly, 0.24, 0, 0, 0);
  const H = grp(G); ball(H, D.fur, 0.25, 0, 0, 0, 1.05, 0.95, 1); ball(H, D.belly, 0.13, 0.19, -0.08, 0, 1.1, 0.8, 1.1); ball(H, D.pink, 0.05, 0.32, -0.04, 0);
  const eyes = [-1, 1].map((s) => {
    ball(H, D.dark, 0.105, 0.145, 0.055, s * 0.15, 0.85, 1, 0.8);
    const open = grp(H, 0.2, 0.065, s * 0.185); ball(open, '#ffffff', 0.082, 0, 0, 0); ball(open, INK, 0.056, 0.045, 0, s * 0.028);
    const shut = tube(H, D.white, [[0.17, 0.08, s * 0.25], [0.235, 0.035, s * 0.215], [0.255, 0.075, s * 0.15]], 0.018);
    return { open, shut };
  });
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.2, s * 0.16); ball(e, D.fur, 0.11, 0, 0.04, 0, 0.55, 1, 1); ball(e, D.pink, 0.072, 0.045, 0.04, 0, 0.45, 1, 1); return e; });
  for (const s of [-1, 1]) for (const k of [-0.04, 0.04]) rod(H, D.white, [0.26, -0.07 + k / 3, s * 0.08], [0.34, -0.09 + k, s * 0.32], 0.007);
  const paws = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const p = grp(G); ball(p, D.pink, 0.075, 0.03, 0, 0, 1.4, 0.7, 1); return { p, f, s }; });
  const tail = []; for (let i = 0; i < 13; i++) { const tip = i > 9; tail.push(ball(G, tip ? D.white : i % 3 === 2 ? D.stripe : D.fur, i > 10 ? 0.13 - (i - 10) * 0.025 : 0.085 + 0.065 * sin((Math.PI * i) / 12), 0, 0, 0)); }
  // k 1 = curled asleep, 0 = up on its feet. eye = [near, far] openness. walk = step phase or null.
  function pose(k, { eye = [0, 0], walk = null, breathe = 0, stretch = 0, ear = [0, 0], peek = 0 } = {}) {
    const b = 1 + 0.07 * breathe;
    haunch.position.set(L(-0.14 - 0.1 * stretch, -0.02, k), L(0.42, 0.4 * b, k) - 0.08 * stretch, 0); haunch.scale.set(L(1.05 + 0.3 * stretch, 1.08, k), L(0.85 - 0.2 * stretch, 0.98 * b, k), L(0.85, 1.02 * b, k));
    chest.position.set(L(0.2 + 0.15 * stretch, 0.18, k), L(0.42, 0.27, k) - 0.08 * stretch, 0.05 * k); chest.scale.set(1.1, 0.95, 0.95);
    H.position.set(L(0.45 + 0.3 * stretch, 0.34, k), L(0.64, 0.36 + 0.035 * breathe, k) - 0.2 * stretch + 0.2 * peek, L(0, 0.17, k));
    H.rotation.set(0, L(0, -0.45, k), L(0.05, -0.16, k) + 0.3 * stretch);
    eyes.forEach((e, i) => { const o = eye[i === 1 ? 0 : 1]; e.open.visible = o > 0.08; e.open.scale.y = max(o, 0.1); e.shut.visible = !e.open.visible; });
    ears.forEach((e, i) => { e.scale.y = 1 + 0.5 * ear[i === 1 ? 0 : 1]; });
    paws.forEach(({ p, f, s }) => { const ph = walk === null ? 0 : walk * TAU + (f * s > 0 ? 0 : Math.PI); p.position.set(L((f > 0 ? 0.32 + 0.45 * stretch : -0.3 - 0.25 * stretch) + (walk === null ? 0 : 0.13 * cos(ph)), f > 0 ? 0.4 : 0.14, k), 0.06 + (walk === null ? 0 : 0.13 * max(0, sin(ph))), s * L(0.19, f > 0 ? 0.3 : 0.34, k)); if (k < 0.6) { p.visible = true; } });
    tail.forEach((t, i) => {
      const f = i / 12, a = L(Math.PI * 1.08, -0.02 * Math.PI, f), curled = [0.5 * cos(a) + 0.04, 0.13 + 0.05 * sin(f * Math.PI), 0.45 * sin(a) + 0.04 * f];
      const up = [-0.44 - 0.62 * f - 0.15 * stretch, 0.42 + 0.55 * sin(f * 2.2) + (walk === null ? 0 : 0.06 * sin(walk * TAU - i * 0.6)), 0];
      t.position.set(...L3(up, curled, k));
    });
  }
  return { G, pose, H, eyes };
}

// ---- one-eye dormouse: it dozes with one eye half open while the computer is on, and is wide awake when the computer is off
function dmMinix() {
  const { G, R } = stage(0.55), d = dormouse(), O = grp(R, 0.5, 0.02, 0.5); O.add(d.G); d.G.rotation.y = -0.45; O.scale.setScalar(1.12);
  const CASE = '#cfc6ae', M = loose(grp(R, -0.68, 0, -0.35)); M.rotation.y = 0.12;
  bx(M, '#8f8874', 0.7, 0.1, 0.5, 0, 0.05, 0); bx(M, '#8f8874', 0.24, 0.24, 0.2, 0, 0.2, 0); bx(M, CASE, 1.72, 1.36, 0.26, 0, 0.98, 0); bx(M, '#141726', 1.46, 1.02, 0.03, 0, 1.05, 0.13);
  const LIT = '#4fb4e8', scr = grp(M, 0, 1.05, 0.155), pic = grp(scr), basic = (c) => new THREE.MeshBasicMaterial({ color: c }); bx(pic, LIT, 1.42, 0.98, 0.01, 0, 0, 0).material = basic(LIT);
  // a desktop: one window with lines of text
  bx(pic, PALE, 0.9, 0.62, 0.02, -0.12, 0.06, 0.01).material = basic('#f4f1e4'); bx(pic, INK, 0.9, 0.11, 0.02, -0.12, 0.32, 0.02).material = basic('#27479a'); for (let i = 0; i < 3; i++) bx(pic, INK, 0.62 - i * 0.14, 0.055, 0.02, -0.2 - i * 0.07, 0.17 - i * 0.13, 0.02).material = basic('#7d86a8');
  const flash = bx(scr, '#ffffff', 1.42, 0.06, 0.02, 0, 0, 0.02); flash.material = basic('#ffffff');
  const lamp = own(bx(M, '#58ff7a', 0.12, 0.06, 0.03, 0.6, 0.4, 0.14)), on_ = new THREE.Color('#58ff7a'), off_ = new THREE.Color('#5a3a34');
  return { G, tick(u) {
    const down = S(0.24, 0.27, u) - S(0.82, 0.85, u); // the picture shrinks to a line, the line to nothing; back the same way
    pic.scale.y = max(0.001, 1 - down); pic.visible = down < 0.97; const ln = max(env(u, 0.255, 0.265, 0.275, 0.31), env(u, 0.79, 0.815, 0.825, 0.84)); flash.visible = ln > 0.03; flash.scale.x = max(0.001, ln);
    lamp.material.color.copy(on_).lerp(off_, down);
    const wide = S(0.31, 0.36, u) * (1 - S(0.84, 0.92, u)), pop_ = bump(u, 0.31, 0.4);
    d.G.position.y = 0;
    d.pose(1, { eye: [max(0.32, wide * (1 - 0.92 * max(bump(u, 0.52, 0.55), bump(u, 0.7, 0.73)))) , wide * (1 - 0.92 * max(bump(u, 0.52, 0.55), bump(u, 0.7, 0.73)))], breathe: sin(u * TAU * 3), ear: [0.6 * wide, 0.6 * wide], peek: 0.85 * wide + 0.25 * pop_ });
    d.H.rotation.y += wide * (-0.42 + 0.35 * env(u, 0.42, 0.47, 0.56, 0.61) - 0.3 * env(u, 0.6, 0.65, 0.74, 0.79));
    d.eyes.forEach((e) => { const k = 1 + 0.2 * wide + 0.12 * pop_; e.open.scale.set(k, e.open.scale.y * k, k); }); d.eyes[0].shut.visible = false;
  } };
}
  sketch('dormouse-me-minix-user--rev', dmMinix, 1.45, 0.86, 0, 7);
}

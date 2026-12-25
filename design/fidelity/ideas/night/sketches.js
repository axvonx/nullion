// Night proposals, 2026-12-25: two new critters for each of eight thin layers. Drawn with the shared kit (../lib).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, sun, cross, bang, lock, star, outline, pop, show, burst } from '../lib/signs.js';

const PI = Math.PI, abs = Math.abs;
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const mod = (a, n) => ((a % n) + n) % n;
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const cyl = (p, c, r, h, x, y, z, axis = 'y', seg = 28) => { const o = add(p, new THREE.CylinderGeometry(r, r, h, seg), c, x, y, z); if (axis === 'x') o.rotation.z = PI / 2; if (axis === 'z') o.rotation.x = PI / 2; return o; };
const own = (o) => { o.material = o.material.clone(); return o.material; };
const glow = (o, c) => { o.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); return o.material; };
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - abs(u - a) / 0.02));
/** an eye looking along +z; q is its pupil */
const eye = (p, x, y, z, r = 0.12) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.45, 1, 1, 0.6); return { e, q, r }; };
const look = (E, x, y = 0) => E.forEach(({ q, r }) => { q.position.x = x * r * 0.42; q.position.y = y * r * 0.42; });
const A = new THREE.Color(), B = new THREE.Color();
const mix = (mat, a, b, k) => mat.color.copy(A.set(a)).lerp(B.set(b), min(1, max(0, k)));
// a 3 by 5 letter set of small blocks, for the few numbers these creatures wear
const FONT = { 0: '111101101101111', 1: '010110010010010', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 8: '111101111101111', A: '111101111101101', B: '110101110101110', C: '111100100100111', E: '111100110100111', F: '111100110100100', '.': '000000000000010', x: '000101010101000', '<': '001010100010001' };
const txt = (p, c, s, k, x, y, z) => { const g = free(grp(p, x, y, z)); const mat = new THREE.MeshBasicMaterial({ color: c }), W = [...s].length * 4 - 1; [...s].forEach((ch, i) => { if (ch === ' ') return; const f = FONT[ch]; if (!f) throw new Error('no letter ' + ch); [...f].forEach((b, j) => { if (b === '1') { const o = new THREE.Mesh(new THREE.BoxGeometry(k * 1.02, k * 1.02, k * 0.7), mat); o.position.set((i * 4 + j % 3 - (W - 1) / 2) * k, (2 - floor(j / 3)) * k, 0); g.add(o); } }); }); g.userData.mat = mat; return g; };
const vis = (o, k) => { o.visible = k > 0.03; o.scale.setScalar(max(0.001, k)); };
const arcs = (p, c, n, r0, dr, a0, a1, t = 0.035) => [...Array(n)].map((_, i) => { const g = free(grp(p)), pts = [...Array(9)].map((_, j) => { const a = L(a0, a1, j / 8), r = r0 + dr * i; return [cos(a) * r, sin(a) * r, 0]; }); glow(tube(g, c, pts, t), c); return g; });

// ================= MINIX userspace: a sleeping machine whose own hand presses its power button when somebody far away calls
function button() {
  const G = new THREE.Group(), K = grp(G, 0.28, 0, 0), R = grp(K);
  const feet = [-1, 1].map((s) => bx(K, '#3a3f52', 0.26, 0.12, 0.36, s * 0.24, 0.06, 0.04));
  const body = bx(R, '#d9cdb0', 0.98, 1.06, 0.62, 0, 0.62, 0); bx(R, '#b7a98a', 1.02, 0.1, 0.66, 0, 1.12, 0); bx(R, '#2a2d3c', 0.8, 0.3, 0.04, 0, 0.93, 0.32);
  const E = [-1, 1].map((s) => eye(R, s * 0.2, 0.93, 0.35, 0.13)), lids = [-1, 1].map((s) => bx(R, '#8b8fa6', 0.2, 0.035, 0.03, s * 0.2, 0.9, 0.36));
  const btn = grp(R, 0, 0.47, 0.32); const rim = cyl(btn, '#6c6450', 0.3, 0.06, 0, 0, 0, 'z'), cap = grp(btn, 0, 0, 0.06), disc = cyl(cap, '#20242f', 0.25, 0.1, 0, 0, 0, 'z'); const dm = own(disc);
  const sg = grp(cap, 0, -0.01, 0.07), ringm = glow(add(sg, new THREE.TorusGeometry(0.12, 0.028, 8, 24, TAU * 0.78), '#fff'), '#fff'); sg.children[0].rotation.z = PI / 2 + TAU * 0.11; const barm = glow(bx(sg, '#fff', 0.055, 0.15, 0.04, 0, 0.11, 0), '#fff');
  rod(R, '#3a3f52', [0.3, 1.15, 0], [0.3, 1.42, 0], 0.025); const tip = ball(R, '#ff5a52', 0.075, 0.3, 1.46, 0), tm = own(tip);
  const arm1 = link(R, '#3a3f52', 0.05), arm2 = link(R, '#3a3f52', 0.05), hand = grp(R); ball(hand, '#f6f1e2', 0.115, 0, 0, 0); const finger = rod(hand, '#f6f1e2', [0, 0, 0], [-0.2, 0, -0.02], 0.05); ball(hand, '#f6f1e2', 0.052, -0.2, 0, -0.02);
  const armL = link(R, '#3a3f52', 0.05), handL = ball(R, '#f6f1e2', 0.1, 0, 0, 0);
  const RC = grp(G, -1.12, 0, 0.1); RC.rotation.set(-0.35, 0.35, 0.3); bx(RC, '#23263a', 0.3, 0.62, 0.12, 0, 0.36, 0); const rb = ball(RC, '#ff5a52', 0.075, 0, 0.55, 0.06, 1, 1, 0.6), rm = own(rb); for (let i = 0; i < 6; i++) bx(RC, '#9aa6c4', 0.06, 0.05, 0.03, (i % 2 - 0.5) * 0.12, 0.37 - floor(i / 2) * 0.1, 0.065);
  const wav = [0, 1, 2].map(() => { const f = face(G, 0, 0, 0.1), g = grp(f), pts = [...Array(9)].map((_, j) => { const a = L(-0.15, 1.35, j / 8); return [cos(a) * 0.3 - 0.2, sin(a) * 0.3 - 0.16, 0]; }); glow(tube(g, '#7fe0ff', pts, 0.036), '#7fe0ff'); return f; });
  return { G, tick(u) {
    const on = u > 0.33 && u < 0.83 ? 1 : 0, lit = env(u, 0.32, 0.35, 0.82, 0.85), p1 = env(u, 0.2, 0.3, 0.36, 0.46), p2 = env(u, 0.7, 0.8, 0.86, 0.95), reach = max(p1, p2), push = max(bump(u, 0.29, 0.38), bump(u, 0.79, 0.88));
    const call = max(env(u, 0.02, 0.08, 0.22, 0.28), env(u, 0.52, 0.58, 0.7, 0.76));
    const c0 = u < 0.5 ? 0 : 0.5; wav.forEach((g, i) => { const k = (u - c0 - 0.03 - i * 0.045) / 0.13; g.position.set(L(-0.98, 0.12, k), L(0.85, 1.6, k), 0.1); show(g, k > 0 && k < 1 ? L(0.6, 1.1, k) * S(0, 0.2, k) * (1 - S(0.85, 1, k)) : 0); }); mix(rm, '#a8342e', '#ff9a8a', call); rb.scale.z = 0.6 - 0.3 * call;
    mix(tm, '#7a3636', '#7fe0ff', call); mix(ringm, '#5a6076', '#7dffa0', lit); mix(barm, '#5a6076', '#7dffa0', lit); mix(dm, '#20242f', '#14502c', lit);
    cap.position.z = 0.06 - 0.05 * push;
    const hx = L(0.78, 0.24, reach), hy = L(0.42, 0.47, reach) + 0.12 * sin(PI * reach), hz = L(0.12, 0.5, reach) - 0.05 * push + 0.1 * sin(PI * reach);
    const ex = [L(0.76, 0.78, reach), L(0.62, 0.42, reach), L(0.02, 0.34, reach)]; place(arm1, [0.47, 0.74, 0.02], ex); place(arm2, ex, [hx, hy, hz]); hand.position.set(hx, hy, hz); hand.rotation.z = L(PI / 2, 0, reach);
    const wv = 0 * lit; handL.position.set(-0.76, 0.42 + 0.07 * wv, 0.1); place(armL, [-0.47, 0.72, 0.02], [handL.position.x, handL.position.y, 0.1]);
    const wake = on ? env(u, 0.33, 0.37, 0.81, 0.84) : 0; E.forEach(({ e }) => { e.visible = wake > 0.05; e.scale.set(1, max(0.05, wake * blink(u, 0.6)), 1); }); lids.forEach((o) => { o.visible = wake <= 0.05; }); look(E, 0.5 * sin(u * TAU * 2), 0.1);
    const hop = 0.16 * abs(sin(PI * S(0.38, 0.5, u))); K.position.y = hop; const br = (1 - lit) * 0.02 * sin(u * TAU * 2); R.scale.set(1 - br / 2, 1 + br - 0.05 * push, 1); R.rotation.z = 0.045 * wv * 0.5;
  } };
}
sketch('self-button-me-minix-user', button, 1.2, 0.9, 0, 4);

// ================= MINIX userspace: a stolen laptop bites the thief and locks itself
function laptop() {
  const G = new THREE.Group(), K = grp(G, -0.36, 0, 0), Y = grp(K); Y.rotation.y = 0.12;
  const feet = [[-0.36, 0.26], [0.36, 0.26], [-0.36, -0.22], [0.36, -0.22]].map(([x, z]) => ball(Y, '#f0a030', 0.1, x, 0.08, z, 1, 0.8, 1.3)), legs = feet.map((f) => rod(Y, '#3a3f52', [f.position.x, 0.08, f.position.z], [f.position.x, 0.3, f.position.z], 0.045));
  const base = grp(Y, 0, 0.33, 0); bx(base, '#8f99b4', 1.14, 0.1, 0.78, 0, 0, 0); bx(base, '#2a3044', 0.98, 0.02, 0.42, 0, 0.055, -0.08); for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) bx(base, '#c9d2e8', 0.1, 0.025, 0.09, (c - 3) * 0.135, 0.07, -0.2 + r * 0.125);
  const lid = grp(base, 0, 0.06, -0.38), LD = grp(lid); bx(LD, '#aab4d0', 1.14, 0.78, 0.07, 0, 0.39, 0); const scr = bx(LD, '#fff', 1.0, 0.62, 0.02, 0, 0.4, 0.04), sm = glow(scr, '#2f7fd6'); ball(LD, '#dfe6f6', 0.09, 0, 0.42, -0.035, 1, 1, 0.3);
  const smile = free(tube(LD, '#eaf6ff', [[-0.13, 0.3, 0.055], [0, 0.24, 0.055], [0.13, 0.3, 0.055]], 0.022));
  const E = [-1, 1].map((s) => eye(LD, s * 0.22, 0.79, 0.03, 0.15)), brow = E.map(({ e }) => bx(e, '#3a3f52', 0.27, 0.07, 0.08, 0, 0.14, 0.05));
  // the burglar's glove
  const T = grp(G), C = '#23232e'; const cuff = cyl(T, '#f4f0e4', 0.17, 0.2, 0.46, 0.02, 0, 'x'); cyl(T, '#23232e', 0.175, 0.07, 0.46, 0.02, 0, 'x'); ball(T, C, 0.2, 0.2, 0, 0, 1.2, 0.8, 1); const fing = [-0.13, 0, 0.13].map((z) => { const g = grp(T, 0.08, 0.02, z); rod(g, C, [0, 0, 0], [-0.32, -0.02, 0], 0.062); const tp = ball(g, C, 0.066, -0.32, -0.02, 0); return { g, tm: own(tp) }; }); const th = grp(T, 0.16, -0.06, 0.16); rod(th, C, [0, 0, 0], [-0.16, -0.12, 0.06], 0.055); ball(th, C, 0.057, -0.16, -0.12, 0.06);
  const Lk = face(G, -0.36, 1.22, 0.1), lk = lock(Lk, '#ffc93e', 0.62); const O = face(G, 0.42, 0.72, 0.25), ow = burst(O, 7, (g) => star(g, '#ffe14a', 0.17), 0.42);
  return { G, tick(u) {
    const near = kf(u, [[0, 0], [0.1, 0.35], [0.16, 0.35], [0.26, 0.85], [0.31, 0.85], [0.38, 1], [0.42, 1], [0.5, -0.1], [0.62, 0], [1, 0]]), snap = kf(u, [[0, 0], [0.385, 0], [0.42, 1], [0.76, 1], [0.86, 0], [1, 0]]);
    const pain = env(u, 0.42, 0.46, 0.72, 0.82);
    T.position.set(L(0.66, 0.24, near) + 0.03 * pain * sin(u * TAU * 16), L(0.72, 0.56, near) + 0.12 * pain * abs(sin(u * TAU * 6)), L(0.1, 0.12, near)); T.rotation.z = 0.12 * sin(u * TAU * 3) * (1 - pain) + 0.25 * pain; fing.forEach(({ g, tm }, i) => { g.rotation.z = 0.22 * sin(u * TAU * 4 + i * 0.9) * (1 - S(0.3, 0.4, u) * (1 - S(0.42, 0.5, u))) - 0.3 * pain; mix(tm, C, '#ff5a52', pain); });
    lid.rotation.x = L(-0.24, 1.5, snap); E.forEach(({ e }, i) => { e.rotation.x = -lid.rotation.x; e.scale.y = blink(u, 0.04, 0.93); }); smile.visible = snap < 0.5;
    brow.forEach((o, i) => { const s = i ? 1 : -1, an = env(u, 0.3, 0.4, 0.74, 0.84); o.rotation.z = s * 0.42 * an; o.position.y = 0.14 - 0.02 * an; vis(o, an); });
    look(E, L(0.9, 0.7, near), snap > 0.5 ? 0.3 : 0); mix(sm, '#2f7fd6', '#57b0ff', 0.5 + 0.5 * sin(u * TAU * 2));
    show(lk, 1.05 * pop(0.46, 0.8, u)); lk.rotation.z = 0.12 * sin(u * TAU * 5) * env(u, 0.46, 0.5, 0.56, 0.62); ow((u - 0.41) / 0.17);
    Y.position.y = 0.1 * bump(u, 0.38, 0.5); Y.rotation.z = 0.04 * sin(u * TAU * 2) * (1 - snap);
  } };
}
sketch('biting-laptop-me-minix-user', laptop, 1.06, 0.72, 0, 4);

// ================= JIT: a little engine that lays its own rails just in time
function train() {
  const G0 = new THREE.Group(), G = grp(G0, 0.14, 0, 0), T = grp(G), N = 3, LEN = 0.62, X0 = 1.0; // a new piece every third of the loop
  const piece = (p) => { const g = free(grp(p)), hot = new THREE.MeshBasicMaterial({ color: '#ffd23e' }); g.userData.hot = hot; for (const z of [-0.26, 0.26]) bx(g, '#cfd8ee', LEN, 0.07, 0.07, 0, 0.09, z).material = hot; for (const x of [-0.18, 0.13]) bx(g, '#a8683a', 0.13, 0.06, 0.78, x, 0.03, 0); return g; };
  const track = [...Array(5)].map(() => piece(G)), held = piece(G), pile = [0, 1].map((i) => { const g = piece(T); g.scale.set(0.8, 0.8, 0.8); return g; });
  const Bd = grp(T, 0, 0.13, 0); bx(Bd, '#3b2c66', 1.12, 0.14, 0.5, -0.08, 0.2, 0); const boil = cyl(Bd, '#f07a2a', 0.27, 0.72, 0.12, 0.5, 0, 'x'); cyl(Bd, '#ffc04a', 0.285, 0.07, 0.3, 0.5, 0, 'x'); const nose = cyl(Bd, '#ffd98a', 0.25, 0.06, 0.5, 0.5, 0, 'x'); bx(Bd, '#d9531e', 0.4, 0.66, 0.56, -0.42, 0.6, 0); bx(Bd, '#3b2c66', 0.5, 0.08, 0.66, -0.42, 0.96, 0); bx(Bd, '#ffe9a8', 0.2, 0.2, 0.58, -0.42, 0.72, 0); cyl(Bd, '#3b2c66', 0.085, 0.22, 0.32, 0.84, 0); cyl(Bd, '#3b2c66', 0.13, 0.07, 0.32, 0.96, 0);
  const H = grp(Bd, 0.52, 0.54, 0.06); H.rotation.y = PI / 2 - 0.45; const E = [-1, 1].map((s) => eye(H, s * 0.135, 0.04, 0.06, 0.135)); free(tube(H, INK, [[-0.07, -0.13, 0.06], [0, -0.16, 0.08], [0.07, -0.13, 0.06]], 0.02));
  const wh = [-0.42, -0.05, 0.3].flatMap((x) => [-0.29, 0.29].map((z) => { const g = grp(Bd, x, 0.17, z); cyl(g, '#8ea2d8', 0.17, 0.07, 0, 0, 0, 'z', 16); bx(g, '#3b2c66', 0.26, 0.05, 0.085, 0, 0, 0); return g; }));
  const SH = [0.12, 0.66], arms = [-0.4, 0.4].map((z) => ({ z, o: link(T, '#ffc04a', 0.05), h: ball(T, '#fff3d0', 0.09, 0, 0, 0), s: ball(T, '#ffc04a', 0.08, SH[0], SH[1], z * 0.82) }));
  const puffs = [...Array(4)].map(() => free(ball(G, '#cdc3ea', 0.12, 0, 0, 0)));
  return { G: G0, tick(u) {
    const c = mod(u * N, 1), lay = S(0.04, 0.56, c), back = S(0.62, 0.96, c), carry = lay * (1 - back); // swing forward and down, then back up empty
    track.forEach((g, i) => { const x = X0 - (i + (c >= 0.58 ? c - 0.58 : c + 0.42)) * LEN; g.position.set(x, 0, 0); g.visible = true; const k = S(-1.62, -1.25, x); g.scale.set(max(0.02, k), max(0.02, k), max(0.02, k)); mix(g.userData.hot, '#ffd23e', '#aeb9da', S(0.95, 0.0, x) ? 1 - S(-0.1, 0.95, x) : 1); });
    const hx = kf(carry, [[0, -0.08], [0.5, 0.95], [1, X0]]), hy = kf(carry, [[0, 1.34], [0.5, 1.02], [1, 0.05]]), hold = c < 0.58 && c > 0.02; held.visible = hold; held.position.set(hx, hy - 0.05, 0); held.rotation.z = -0.25 * sin(PI * carry); held.scale.setScalar(L(0.8, 1, S(0, 0.4, carry)));
    arms.forEach(({ z, o, h }) => { h.position.set(hx, hy + 0.05, z); place(o, [SH[0], SH[1], z * 0.82], [hx, hy + 0.05, z]); });
    pile.forEach((g, i) => { mix(g.userData.hot, '#ffd23e', '#ff9a3c', 0.6 * i); g.position.set(-0.08 - 0.24, 1.14 + i * 0.12, 0); });
    wh.forEach((g) => { g.rotation.z = -u * N * LEN / 0.17 * (TAU / (LEN / 0.17)) ; });
    T.position.y = 0.012 * sin(u * TAU * N * 2); T.rotation.z = 0.012 * sin(u * TAU * N); look(E, 0.55, L(0.7, -0.7, carry)); E.forEach(({ e }) => { e.scale.y = blink(u, 0.88); });
    puffs.forEach((o, i) => { const k = mod(u * N / 2 * 1 + i / 4 + 0, 1); const kk = mod(u * 2 + i / 4, 1); o.position.set(0.3 - 1.0 * kk, 1.22 + 0.42 * kk, 0); vis(o, (0.55 + 1.0 * kk) * (1 - S(0.65, 1, kk)) * S(0, 0.12, kk)); });
  } };
}
sketch('own-rails-jit', train, 1.26, 0.76, 0, 3);

// ================= JIT: strength reduction. The heavy times-eight weight becomes a light shift by three
function lifter() {
  const G = new THREE.Group(), K = grp(G), Bd = grp(K);
  const feet = [-1, 1].map((s) => bx(K, '#3b2c66', 0.24, 0.12, 0.36, s * 0.24, 0.06, 0.04));
  ball(Bd, '#f07a2a', 0.4, 0, 0.5, 0, 1, 1.02, 0.9); bx(Bd, '#fff3d0', 0.62, 0.1, 0.5, 0, 0.28, 0.12).visible = false; const belt = cyl(Bd, '#fff3d0', 0.385, 0.1, 0, 0.33, 0); belt.scale.z = 0.93;
  const E = [-1, 1].map((s) => eye(Bd, s * 0.15, 0.62, 0.32, 0.13)); const grin = free(tube(Bd, INK, [[-0.09, 0.45, 0.36], [0, 0.41, 0.38], [0.09, 0.45, 0.36]], 0.022)), grit = free(bx(Bd, PALE, 0.2, 0.07, 0.05, 0, 0.44, 0.36));
  const up = [-1, 1].map(() => link(Bd, '#ffc04a', 0.07)), lo = [-1, 1].map(() => link(Bd, '#ffc04a', 0.06)), hd = [-1, 1].map(() => ball(Bd, '#ffd98a', 0.1, 0, 0, 0));
  const big = free(grp(G)); ball(big, '#3a4260', 0.44, 0, 0.36, 0); add(big, new THREE.TorusGeometry(0.17, 0.05, 8, 20, PI), '#5c678f', 0, 0.74, 0); cyl(big, '#3a4260', 0.27, 0.08, 0, -0.03, 0); const bf = face(big, 0, 0.36, 0); txt(bf, '#ffffff', 'x8', 0.085, 0, 0, 0.47);
  const wee = free(grp(G)); ball(wee, '#8ff5dc', 0.31, 0, 0.33, 0); ball(wee, '#5fe0c0', 0.05, 0, 0.03, 0); const wf = face(wee, 0, 0.33, 0); txt(wf, '#0c3b34', '<<3', 0.046, 0, 0, 0.33);
  const poof = burst(face(G, 0, 1.5, 0.2), 9, (g) => star(g, '#ffe14a', 0.2, 0, 0, 4, 0.12), 0.6);
  const drops = [...Array(4)].map((_, i) => free(ball(G, '#8fdcff', 0.055, 0, 0, 0, 0.8, 1.4, 0.8)));
  return { G, tick(u) {
    const heavy = u < 0.45, h = env(u, -0.1, 0.0, 0.44, 0.46), str = heavy ? 1 : 0, shake = str * 0.025 * sin(u * TAU * 24), lift = heavy ? kf(u, [[0, 0], [0.12, 0.5], [0.2, 0.28], [0.34, 0.75], [0.45, 0.6]]) : 0;
    const sq = heavy ? 0.16 * (1 - lift) : 0, dance = heavy ? 0 : env(u, 0.52, 0.58, 0.88, 0.94), bob = abs(sin(u * TAU * 5)) * dance;
    Bd.position.set(shake, -sq + 0.05 * bob, 0); Bd.scale.set(1 + sq * 0.5, 1 - sq * 0.7, 1 + sq * 0.5); Bd.rotation.z = 0.1 * dance * sin(u * TAU * 2.5 * 2);
    K.position.y = 0.0;
    const y = heavy ? 1.02 + 0.2 * lift : 1.24; big.visible = heavy; wee.visible = !heavy; const bs = u < 0.03 ? S(-0.03, 0.03, u) : 1; big.position.set(shake * 1.4, y - 0.03, 0); big.scale.setScalar(max(0.2, L(0.5, 1, bs))); big.rotation.z = 0.05 * sin(u * TAU * 5) * str;
    const tw = heavy ? 0 : 0.26 + 0.05 * bob; wee.position.set(0.3, 1.26 + 0.08 * bob, 0.05); wee.scale.setScalar(max(0.2, S(0.43, 0.49, u) * (1 + 0.15 * bump(u, 0.45, 0.55)))); wee.rotation.z = 0.12 * sin(u * TAU * 5) * dance;
    [-1, 1].forEach((s, i) => { let H, el; if (heavy) { H = [s * 0.27, y - 0.0, 0.06]; el = [s * 0.58, 0.78 + 0.12 * lift - sq, 0.05]; } else if (s > 0) { H = [0.3, 1.2 + 0.08 * bob, 0.05]; el = [0.56, 0.84, 0.05]; } else { H = [-0.44, 0.36, 0.2]; el = [-0.66, 0.54, 0.0]; }
      const inv = (q) => [(q[0] - Bd.position.x) / Bd.scale.x, (q[1] - Bd.position.y) / Bd.scale.y, q[2] / Bd.scale.z]; H = inv(H); el = inv(el); hd[i].position.set(...H); place(up[i], [s * 0.32, 0.6, 0], el); place(lo[i], el, H); });
    E.forEach(({ e }) => { e.scale.y = heavy ? 0.45 : blink(u, 0.7); }); look(E, heavy ? 0 : 0.5, heavy ? 0.4 : 0.7); grin.visible = !heavy; grit.visible = heavy;
    poof(u < 0.2 ? (u + 0.03) / 0.16 : u > 0.97 ? (u - 0.97) / 0.16 : (u - 0.42) / 0.16);
    drops.forEach((o, i) => { const k = mod(u * 9 + i / 4, 1), s = i % 2 ? 1 : -1; o.position.set(s * (0.42 + 0.35 * k), 0.92 + 0.3 * k - 0.6 * k * k, 0.2); vis(o, heavy && u > 0.05 && u < 0.41 ? 1.1 * (1 - S(0.7, 1, k)) * S(0, 0.15, k) : 0); o.scale.y *= 1.4; });
  } };
}
sketch('light-lifter-jit', lifter, 1.14, 0.98, 0, 4, [0, 0.45]);

// ================= Linker: version GLIBC_2.34 not found. The library is too short for the ride
function short() {
  const G = new THREE.Group(), P = grp(G, 0.5, 0, -0.1);
  bx(P, '#5a2020', 0.62, 0.1, 0.5, 0.16, 0.05, 0); bx(P, '#d8452e', 0.16, 1.72, 0.12, 0.2, 0.9, 0); for (let i = 0; i < 7; i++) bx(P, '#ffe9c0', 0.09, 0.03, 0.02, 0.17, 0.3 + i * 0.2, 0.07); bx(P, '#ffc93e', 0.96, 0.1, 0.16, -0.32, 1.4, 0); const Bo = grp(P, 0.06, 1.78, 0.03); bx(Bo, '#ffc93e', 0.92, 0.42, 0.1, 0, 0, 0); bx(Bo, '#2a1a30', 0.84, 0.34, 0.04, 0, 0, 0.05); txt(Bo, '#ffe14a', '2.34', 0.05, 0, 0, 0.09);
  const K = grp(G, -0.28, 0, 0.0), Bd = grp(K); const feet = [-1, 1].map((s) => ball(K, '#f0a030', 0.12, s * 0.17, 0.08, 0.04, 1, 0.7, 1.5));
  // a stout little volume with a spine
  bx(Bd, '#23b5a8', 0.62, 0.8, 0.4, 0, 0.54, 0); bx(Bd, '#f3ead2', 0.56, 0.72, 0.34, 0.05, 0.54, 0); bx(Bd, '#157a78', 0.1, 0.82, 0.42, -0.28, 0.54, 0); bx(Bd, '#23b5a8', 0.64, 0.8, 0.05, 0, 0.54, 0.2);
  const E = [-1, 1].map((s) => eye(Bd, s * 0.14 + 0.04, 0.72, 0.25, 0.12)); bx(Bd, '#0d3b46', 0.5, 0.25, 0.03, 0.03, 0.4, 0.235); txt(Bd, '#ffffff', '2.31', 0.03, 0.03, 0.4, 0.265);
  const arms = [-1, 1].map(() => link(Bd, '#157a78', 0.045)), hands = [-1, 1].map(() => ball(Bd, '#ffd98a', 0.08, 0, 0, 0));
  const X = cross(face(G, -0.62, 1.62, 0.1), '#ff5a52', 0.56);
  return { G, tick(u) {
    // up on its toes, stretching; two hops; never tall enough
    const tip = env(u, 0.04, 0.16, 0.3, 0.36), h1 = sin(PI * min(1, max(0, (u - 0.36) / 0.14))), h2 = sin(PI * min(1, max(0, (u - 0.53) / 0.14))), hop = 0.15 * h1 + 0.15 * h2, sad = env(u, 0.7, 0.76, 0.93, 0.99), land = bump(u, 0.49, 0.55) + bump(u, 0.66, 0.73);
    K.position.y = hop; Bd.position.y = 0.09 * tip; Bd.scale.set(1 - 0.05 * tip + 0.06 * land + 0.05 * sad, 1 + 0.09 * tip - 0.08 * land - 0.1 * sad, 1); Bd.rotation.z = 0.03 * sin(u * TAU * 10) * tip;
    feet.forEach((f, i) => { f.rotation.x = 0.7 * tip; f.position.y = 0.08 + 0.05 * tip; });
    const a = max(tip, h1, h2); arms.forEach((o, i) => { const s = i ? 1 : -1, H = [s * L(0.46, 0.42, a), L(0.34, 1.02, a), 0.1]; hands[i].position.set(...H); place(o, [s * 0.32, 0.56, 0.05], H); });
    look(E, 0.25 * (1 - sad), L(0.9, -0.9, sad)); E.forEach(({ e }) => { e.scale.y = blink(u, 0.02, 0.85) * (1 - 0.3 * sad); });
    show(X, pop(0.7, 0.97, u));
  } };
}
sketch('too-short-linker', short, 1.18, 1.0, 0, 3.6);

// ================= Linker: static linking. One player who carries every instrument
function band() {
  // the drum is the player: a face on its own drumhead, cymbals for a hat, a trumpet at its lips, a stick and a bell in its hands
  const G = new THREE.Group(), K = grp(G), Bd = grp(K), foot = [-1, 1].map((s) => bx(K, '#2a1a30', 0.26, 0.13, 0.4, s * 0.22, 0.065, 0.06)); const leg = [-1, 1].map(() => link(K, '#2a1a30', 0.06));
  const Y = 0.82, D = grp(Bd, 0, Y, 0); cyl(D, '#d8452e', 0.55, 0.42, 0, 0, 0, 'z', 32); cyl(D, '#fff3de', 0.49, 0.45, 0, 0, 0, 'z', 32); for (const z of [-0.2, 0.2]) add(D, new THREE.TorusGeometry(0.545, 0.045, 8, 32), '#ffc93e', 0, 0, z);
  const E = [-1, 1].map((s) => eye(D, s * 0.17, 0.14, 0.24, 0.14));
  rod(Bd, '#8a5a20', [0, Y + 0.52, 0], [0, Y + 0.98, 0], 0.03); const c0 = grp(Bd, 0, Y + 0.68, 0), c1 = grp(Bd, 0, Y + 0.76, 0); const cy = (g, d) => { const o = add(g, new THREE.CylinderGeometry(d > 0 ? 0.09 : 0.34, d > 0 ? 0.34 : 0.09, 0.07, 26), '#ffc93e'); return o; }; cy(c0, -1); cy(c1, 1);
  const Tr = grp(D, 0.02, -0.12, 0.3); rod(Tr, '#2f8fe0', [-0.02, 0, 0], [0.52, 0, 0], 0.04); rod(Tr, '#2f8fe0', [0.5, 0, 0], [0.76, 0, 0], 0.045, 0.19); for (const x of [0.2, 0.29, 0.38]) rod(Tr, '#dcefff', [x, 0, 0], [x, 0.12, 0], 0.026);
  const aR = link(Bd, '#8c2416', 0.055), hR = ball(Bd, '#ffffff', 0.09, 0, 0, 0), aL = link(Bd, '#8c2416', 0.055), hL = grp(Bd); ball(hL, '#ffffff', 0.09, 0, 0, 0); rod(hL, '#8a5a20', [0, 0, 0], [0.42, 0.02, 0.06], 0.03); ball(hL, '#ffffff', 0.075, 0.42, 0.02, 0.06);
  const note = (g, c) => { const o = grp(g); ball(o, c, 0.085, -0.05, -0.1, 0, 1.2, 0.9, 0.6); rod(o, c, [0.03, -0.1, 0], [0.03, 0.17, 0], 0.028); bx(o, c, 0.14, 0.06, 0.04, 0.08, 0.15, 0); return o; }; const N = ['#ffe14a', '#7fe0ff', '#ff8fb0'].map((c, i) => { const f = face(G, 0, 0, 0); note(f, c); return { f, i }; });
  return { G, tick(u) {
    const b = u * 4, k = mod(b, 1), hit = max(1 - S(0, 0.3, k), S(0.78, 1, k)), sway = sin(u * TAU * 2);
    K.position.y = 0; Bd.rotation.z = 0.07 * sway; Bd.position.y = 0.05 * (1 - hit); D.scale.set(1 + 0.03 * hit, 1 - 0.03 * hit, 1);
    foot.forEach((o, i) => { o.position.y = 0.065 + 0.11 * max(0, sin(u * TAU * 2 + i * PI)); place(leg[i], [o.position.x, o.position.y, 0], [(i ? 1 : -1) * 0.18, 0.44 + Bd.position.y, 0]); });
    c1.position.y = Y + 0.75 + 0.17 * (1 - hit); c1.rotation.z = 0.12 * (1 - hit) * (floor(b) % 2 ? 1 : -1);
    Tr.rotation.z = 0.06 + 0.08 * sway; const hx = [0.32 + 0, Y - 0.2 + 0.02 * sway, 0.36]; hR.position.set(...hx); place(aR, [0.52, Y - 0.1, 0.0], hx);
    const H = [-0.6, L(Y + 0.14, Y - 0.24, hit), 0.34]; hL.position.set(...H); hL.rotation.z = L(0.9, -0.05, hit); place(aL, [-0.5, Y - 0.1, 0.0], H);
    E.forEach(({ e }) => { e.scale.y = blink(u, 0.4); }); look(E, 0.5 * sway, 0.1);
    const at = [[0.86, 0.98], [-0.78, 1.18], [0.62, 1.42]]; N.forEach(({ f, i }) => { const q = mod(u * 2 + i / 3, 1); f.position.set(at[i][0] + 0.07 * sin(q * 5), at[i][1] + 0.3 * q, 0.2); show(f, 1.05 * S(0, 0.15, q) * (1 - S(0.75, 1, q))); f.rotation.z = 0.2 * sin(q * 6); });
  } };
}
sketch('one-man-band-linker', band, 1.18, 0.98, 0, 3);

// ================= SMRAM: a picture that hangs in front of the safe
function picture() {
  const G = new THREE.Group(), K = grp(grp(G, 0.32, 0, 0)), Bd = grp(K, 0, 0.14, 0); [-1, 1].forEach((s) => { const f = ball(K, '#3a3f52', 0.13, s * 0.32, 0.09, 0.05, 1.1, 0.7, 1.4); });
  bx(Bd, '#66718c', 1.1, 1.06, 0.5, 0, 0.55, -0.28); bx(Bd, '#8d99b8', 1.0, 0.96, 0.04, 0, 0.55, -0.02); bx(Bd, '#4d566f', 0.8, 0.76, 0.03, 0, 0.55, 0.01); const dial = grp(Bd, -0.06, 0.55, 0.06); cyl(dial, '#e9edf8', 0.24, 0.07, 0, 0, 0, 'z'); cyl(dial, '#2a2f40', 0.15, 0.1, 0, 0, 0, 'z'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; bx(dial, '#2a2f40', 0.035, 0.035, 0.02, cos(a) * 0.2, sin(a) * 0.2, 0.04); } bx(dial, '#ff5a52', 0.05, 0.13, 0.03, 0, 0.09, 0.055); rod(Bd, '#e9edf8', [0.27, 0.4, 0.05], [0.27, 0.7, 0.05], 0.045); rod(Bd, '#e9edf8', [0.27, 0.4, 0.05], [0.27, 0.4, 0], 0.04); rod(Bd, '#e9edf8', [0.27, 0.7, 0.05], [0.27, 0.7, 0], 0.04);
  // the picture, hinged on its left side
  const D = grp(Bd, -0.6, 0.55, 0.24), Q = grp(D, 0.6, 0, 0); for (const s of [-1, 1]) { bx(Q, '#e0a83a', 1.26, 0.14, 0.12, 0, s * 0.54, 0); bx(Q, '#e0a83a', 0.14, 1.2, 0.12, s * 0.56, 0, 0); } bx(Q, '#6b4a1c', 1.1, 1.05, 0.04, 0, 0, -0.03);
  const px = (c, x, y, w, h, z = 0.0) => free(glow(bx(Q, c, w, h, 0.02, x, y, z), c) && Q.children[Q.children.length - 1]); px('#5cc3f2', 0, 0.12, 0.98, 0.72, 0); px('#ffe14a', 0.3, 0.32, 0.2, 0.2, 0.012); px('#ffffff', -0.28, 0.36, 0.26, 0.07, 0.012); px('#3f9c50', 0, -0.3, 0.98, 0.34, 0.004); px('#57bf62', -0.2, -0.12, 0.42, 0.1, 0.008); px('#57bf62', 0.32, -0.12, 0.24, 0.06, 0.008);
  const E = [-1, 1].map((s) => eye(Q, s * 0.19, 0.08, 0.05, 0.16)); free(tube(Q, INK, [[-0.1, -0.17, 0.04], [0, -0.21, 0.05], [0.1, -0.17, 0.04]], 0.024));
  const gl = star(face(G, 0.14, 0.95, 0.4), '#ffffff', 0.4, 0, 0, 4, 0.1);
  return { G, tick(u) {
    const o = kf(u, [[0, 0], [0.34, 0], [0.46, 1.02], [0.52, 0.95], [0.72, 0.95], [0.79, 0], [1, 0]]); D.rotation.y = -1.85 * o;
    const lk = kf(u, [[0, 0], [0.06, -1], [0.14, -1], [0.2, 1], [0.29, 1], [0.34, 0], [0.85, 0], [1, 0]]); look(E, lk, 0); E.forEach(({ e }) => { e.scale.y = blink(u, 0.17, 0.92) * (1 + 0.15 * bump(u, 0.78, 0.9)); });
    dial.rotation.z = kf(u, [[0, 0], [0.46, 0], [0.56, -2.2], [0.68, 1.4], [0.8, 0], [1, 0]]); show(gl, 1.0 * pop(0.5, 0.64, u, 0.05)); gl.rotation.z = u * 6;
    const slam = bump(u, 0.78, 0.86), sw = sin(u * TAU * 4) * env(u, 0.02, 0.06, 0.28, 0.34); K.rotation.z = 0.03 * sw; Bd.scale.set(1 + 0.05 * slam, 1 - 0.06 * slam, 1); K.position.y = 0.05 * bump(u, 0.79, 0.87);
  } };
}
sketch('picture-over-safe-smram', picture, 1.12, 0.74, 0, 3.6);

// ================= SMRAM: walks in a grown-up 64, comes out a little 16, and grows up again on the way out
function door() {
  const G = new THREE.Group(), D = grp(G, 0, 0, 0), Z = 0.56; for (const s of [-1, 1]) { bx(D, '#9aa6c4', 0.16, 1.6, 0.14, 0, 0.8, s * Z); for (const y of [0.35, 0.8, 1.25]) free(ball(D, '#e9edf8', 0.045, 0.02, y, s * Z + (s > 0 ? 0.09 : 0.09))); } bx(D, '#9aa6c4', 0.2, 0.2, 1.3, 0, 1.62, 0); bx(D, '#ffc93e', 0.22, 0.05, 1.32, 0, 1.5, 0); bx(D, '#59617c', 0.36, 0.06, 1.1, 0, 0.03, 0); const lamp = ball(D, '#ff5a52', 0.09, 0, 1.76, 0), lm = own(lamp);
  const V = grp(D, 0.06, 0, -Z - 0.02); V.rotation.y = 0.12; bx(V, '#7c88a8', 1.06, 1.42, 0.16, 0.6, 0.78, 0); bx(V, '#59617c', 0.9, 1.24, 0.03, 0.6, 0.78, 0.09); const wl = grp(V, 0.6, 0.98, 0.18); add(wl, new THREE.TorusGeometry(0.24, 0.04, 8, 24), '#ffc93e'); for (let i = 0; i < 3; i++) { const b = bx(wl, '#ffc93e', 0.5, 0.05, 0.04, 0, 0, 0); b.rotation.z = i * PI / 3; } rod(V, '#e9edf8', [0.6, 0.98, 0.05], [0.6, 0.98, 0.2], 0.06); for (const y of [0.35, 0.78, 1.2]) bx(V, '#e9edf8', 0.12, 0.09, 0.09, 1.16, y, 0);
  const K = grp(G), R = grp(K), hd = grp(R); bx(hd, '#5fa8ff', 0.6, 0.62, 0.44, 0, 0.62, 0); bx(hd, '#1a2140', 0.5, 0.24, 0.03, 0, 0.77, 0.225); const E = [-1, 1].map((s) => eye(hd, s * 0.12, 0.77, 0.24, 0.1)); bx(hd, '#fff3d0', 0.5, 0.31, 0.03, 0, 0.47, 0.225); rod(hd, '#2a3a70', [0, 0.92, 0], [0, 1.06, 0], 0.03); ball(hd, '#ffe14a', 0.07, 0, 1.1, 0);
  const n64 = txt(hd, '#1a2140', '64', 0.042, 0, 0.48, 0.25), n16 = txt(hd, '#d8452e', '16', 0.054, 0, 0.47, 0.25);
  const feet = [-1, 1].map((s) => bx(R, '#2a3a70', 0.2, 0.12, 0.3, s * 0.17, 0.06, 0.02)), legs = [-1, 1].map(() => link(R, '#2a3a70', 0.055)), arms = [-1, 1].map(() => link(hd, '#2a3a70', 0.05)), hands = [-1, 1].map(() => ball(hd, '#fff3d0', 0.08, 0, 0, 0));
  return { G, tick(u) {
    const x = kf(u, [[0, -0.86], [0.08, -0.86], [0.38, 0.86], [0.6, 0.86], [0.92, -0.86], [1, -0.86]]), wee = S(-0.25, 0.3, x), sc = L(1.1, 0.68, wee), mv = max(env(u, 0.08, 0.14, 0.3, 0.36), env(u, 0.6, 0.66, 0.86, 0.92));
    K.position.x = x; R.scale.setScalar(sc); n64.visible = wee < 0.5; n16.visible = !n64.visible; const dir = u < 0.5 ? 1 : -1; R.rotation.y = 0.45 * mv * dir + 0.15;
    const st = u * TAU * 7; feet.forEach((o, i) => { const p = st + i * PI; o.position.set((i ? 1 : -1) * 0.17 + 0.1 * cos(p) * mv * dir, 0.06 + 0.11 * max(0, sin(p)) * mv, 0.02); legs[i].userData.f = [o.position.x, o.position.y, 0]; });
    hd.position.y = 0.03 * abs(sin(st)) * mv + 0.14 * bump(u, 0.46, 0.56); hd.rotation.z = 0.05 * sin(st) * mv; legs.forEach((o, i) => place(o, [(i ? 1 : -1) * 0.15, 0.36 + hd.position.y, 0], o.userData.f)); arms.forEach((o, i) => { const s = i ? 1 : -1, w = bump(u, 0.44, 0.58), H = [s * 0.42, L(0.4, 0.78, w) + 0.05 * sin(st + i * PI) * mv, 0.08]; hands[i].position.set(...H); place(o, [s * 0.3, 0.6, 0.03], H); });
    E.forEach(({ e }) => { const k = 1 + 0.42 * wee; e.scale.set(k, k * blink(u, 0.03, 0.5), k); }); look(E, mv * dir * 0.8 + env(u, 0.44, 0.47, 0.53, 0.56) * -0.2, 0.0);
    mix(lm, '#7a3636', '#ff4a42', 0.4 + 0.6 * S(-0.5, 0, x) * (1 - 0) * (0.6 + 0.4 * sin(u * TAU * 6)));
  } };
}
sketch('sixteen-again-smram', door, 1.26, 0.9, 0, 3.4);

// ================= Microcode: one word, every lever at once
const WORDS = [[1, 0, 1, 0], [0, 1, 1, 1], [1, 1, 0, 0], [0, 0, 1, 1]];
function levers() {
  const G = new THREE.Group(), XS = [-0.84, -0.3, 0.3, 0.84], C = ['#ff7a4c', '#ffd34a', '#5fe09a', '#5cbcff'];
  bx(G, '#4a2a5c', 2.1, 0.32, 0.4, 0, 0.16, 0.42); bx(G, '#7a4a92', 2.14, 0.06, 0.44, 0, 0.34, 0.42);
  const sl = XS.map((x, i) => { const g = grp(G, x, 0.36, 0.42); ball(g, '#2c1838', 0.08, 0, 0, 0); rod(g, '#e6d4f0', [0, 0, 0], [0, 0.32, 0], 0.035); ball(g, C[i], 0.11, 0, 0.36, 0); bx(G, '#2c1838', 0.38, 0.22, 0.02, x, 0.16, 0.625); const lp = free(bx(G, '#fff', 0.32, 0.16, 0.03, x, 0.16, 0.64)); return { g, lm: glow(lp, '#fff') }; });
  const Bd = grp(G, 0, 0.22, -0.3); cyl(Bd, '#e46aa8', 0.32, 0.72, 0, 0.72, 0); ball(Bd, '#e46aa8', 0.32, 0, 1.08, 0, 1, 0.75, 1); cyl(Bd, '#8c3470', 0.34, 0.08, 0, 0.5, 0); cyl(Bd, '#8c3470', 0.2, 0.6, 0, 0.1, 0); const E = [-1, 1].map((s) => eye(Bd, s * 0.14, 0.94, 0.29, 0.145)); free(tube(Bd, INK, [[-0.08, 0.71, 0.32], [0, 0.67, 0.33], [0.08, 0.71, 0.32]], 0.022)); rod(Bd, '#8c3470', [0, 1.3, 0], [0, 1.44, 0], 0.03); const tip = ball(Bd, '#fff0a0', 0.08, 0, 1.48, 0);
  const a1 = XS.map(() => link(G, '#ffd9ea', 0.055)), a2 = XS.map(() => link(G, '#ffd9ea', 0.05)), jt = XS.map(() => ball(G, '#ffd9ea', 0.06, 0, 0, 0)), hn = XS.map(() => ball(G, '#ffffff', 0.12, 0, 0, 0));
  return { G, tick(u) {
    const b = u * 4, w = floor(b) % 4, k = mod(b, 1), go = S(0.02, 0.24, k), prev = WORDS[(w + 3) % 4], cur = WORDS[w], jolt = bump(k, 0.12, 0.42);
    Bd.scale.set(1 + 0.05 * jolt, 1 - 0.06 * jolt, 1 + 0.05 * jolt); Bd.rotation.z = 0.05 * sin(u * TAU * 2);
    sl.forEach(({ g, lm }, i) => { const v = L(prev[i], cur[i], go), an = L(-0.5, 0.8, v); g.rotation.x = an; mix(lm, '#4b2f58', C[i], S(0.6, 0.95, v)); const s = i < 2 ? -1 : 1, far = i === 0 || i === 3, H = [XS[i], 0.36 + 0.38 * cos(an), 0.42 + 0.38 * sin(an)], sh = [s * 0.29, far ? 0.98 : 0.8, -0.3 + (far ? 0 : 0.12)], el = [s * (far ? 0.82 : 0.56), (far ? 1.16 : 0.78) - 0.12 * v, -0.12 + 0.12 * v];
      hn[i].position.set(H[0], H[1] + 0.03, H[2]); jt[i].position.set(...el); place(a1[i], sh, el); place(a2[i], el, [H[0], H[1] + 0.03, H[2]]); });
    const dx = [-0.8, 0.8, -0.8, 0.8]; look(E, L(dx[(w + 3) % 4], dx[w], S(0.0, 0.25, k)), -0.6); E.forEach(({ e }) => { e.scale.y = blink(u, 0.4, 0.92); }); tip.scale.setScalar(1 + 0.4 * jolt);
  } };
}
sketch('every-lever-microcode', levers, 1.18, 0.8, 0, 3.2);

// ================= Microcode: halt and catch fire
function hcf() {
  const G = new THREE.Group(), K = grp(G), Bd = grp(K, 0, 0.4, 0); bx(Bd, '#2b2f42', 1.3, 0.34, 0.66, 0, 0, 0); bx(Bd, '#454c68', 1.22, 0.05, 0.58, 0, 0.18, 0); ball(Bd, '#14172a', 0.09, -0.42, 0.2, 0.0, 1, 0.3, 1);
  const leg = [...Array(8)].map((_, i) => { const x = -0.48 + (i % 4) * 0.32, s = i < 4 ? 1 : -1, g = grp(Bd, x, 0, s * 0.33); bx(g, '#dfe6f6', 0.13, 0.08, 0.14, 0, 0, s * 0.05); const f = grp(g, 0, 0, s * 0.1); bx(f, '#dfe6f6', 0.11, 0.38, 0.06, 0, -0.19, 0); return { f, i, s, y: 0 }; });
  const H = grp(Bd, 0.52, 0.2, 0.0); H.rotation.y = 0.75; const E = [-1, 1].map((s) => eye(H, s * 0.17, 0.13, 0.04, 0.17)); const mouth = free(tube(Bd, PALE, [[0.66, -0.04, 0.02], [0.67, -0.05, 0.1], [0.66, -0.04, 0.18]], 0.022));
  const fire = [...Array(9)].map((_, i) => { const g = free(grp(Bd, -0.5 + (i % 5) * 0.21, 0.18, i < 5 ? 0.12 : -0.14)); const mk = (c, r, h) => { const o = add(g, new THREE.ConeGeometry(r, h, 7), c, 0, h / 2 - 0.02, 0); glow(o, c); const b = add(g, new THREE.SphereGeometry(r, 8, 6), c, 0, 0.02, 0); glow(b, c); return o; }; mk('#ff4a26', 0.19, 0.78); const f2 = grp(g, 0.02, 0, 0.07); const o2 = add(f2, new THREE.ConeGeometry(0.12, 0.5, 7), '#ffb52e', 0, 0.24, 0.03); glow(o2, '#ffb52e'); const o3 = add(f2, new THREE.ConeGeometry(0.06, 0.28, 7), '#fff6c0', 0, 0.13, 0.09); glow(o3, '#fff6c0'); return { g, i }; });
  const Fc = face(G, 0.62, 1.2, 0.2), stop = grp(Fc); stop.userData.detached = true; const oct = (c, r, d) => { const P = [...Array(8)].map((_, i) => { const a = (i + 0.5) / 8 * TAU; return [cos(a) * r, sin(a) * r]; }); return outline(stop, c, P, 1); }; oct('#ffffff', 0.33); const oc = oct('#e23a34', 0.28); oc.position.z = 0.03; bx(stop, '#ffffff', 0.34, 0.1, 0.05, 0, 0, 0.1);
  const smoke = [...Array(5)].map(() => free(ball(G, '#8b86a0', 0.14, 0, 0, 0)));
  return { G, tick(u) {
    const T = u * 4.8, walk = 1 - env(u, 0.2, 0.225, 0.88, 0.94), st = u * TAU * 10, skid = bump(u, 0.2, 0.3), burn = env(u, 0.36, 0.44, 0.78, 0.86);
    leg.forEach(({ f, i, s }) => { const p = st + (i % 2 ? PI : 0) + (s < 0 ? PI : 0); f.rotation.z = 0.42 * sin(p) * walk + 0.25 * skid; f.position.y = 0.09 * max(0, cos(p)) * walk; });
    Bd.position.y = 0.4 + 0.02 * abs(sin(st)) * walk; Bd.position.x = 0.12 * skid; Bd.rotation.z = -0.1 * skid + 0.015 * sin(st) * walk;
    fire.forEach(({ g, i }) => { const fl = 0.78 + 0.3 * sin(T * 13 + i * 2.1) * 0.6 + 0.14 * sin(T * 21 + i * 4); const mid = 1 - abs((i % 5) - 1.6) * 0.16; const k = burn * max(0.2, fl) * mid; g.visible = burn > 0.03; g.scale.set(max(0.01, burn * (0.85 + 0.12 * sin(T * 9 + i))), max(0.01, k * 1.15), max(0.01, burn)); g.rotation.z = 0.16 * sin(T * 7 + i * 1.7); });
    show(stop, 1.0 * pop(0.21, 0.4, u, 0.045)); E.forEach(({ e }) => { e.scale.y = (1 - 0.45 * burn) * blink(u, 0.1, 0.55, 0.7); }); look(E, 0.2 * (1 - burn), 0.6 * env(u, 0.36, 0.4, 0.5, 0.56));
    smoke.forEach((o, i) => { const k = (u - 0.76 - i * 0.02) / 0.2; o.position.set(-0.35 + i * 0.16 + 0.06 * sin(k * 7 + i), 0.75 + 0.75 * k, 0); vis(o, k > 0 && k < 1 ? (0.6 + 0.8 * k) * (1 - S(0.6, 1, k)) * S(0, 0.15, k) : 0); });
  } };
}
sketch('halt-catch-fire-microcode', hcf, 1.02, 0.72, 0, 4.8);

// ================= Logic gates: XOR. One hand lights it, both hands don't
function xor() {
  const G = new THREE.Group(), Bd = grp(G); cyl(Bd, '#8fa6cc', 0.24, 0.16, 0, 0.5, 0); cyl(Bd, '#6b80a8', 0.27, 0.06, 0, 0.44, 0); cyl(Bd, '#6b80a8', 0.27, 0.06, 0, 0.55, 0); const bulb = ball(Bd, '#fff', 0.46, 0, 0.98, 0, 1, 1.02, 1), bm = own(bulb); const neck = rod(Bd, '#fff', [0, 0.56, 0], [0, 0.76, 0], 0.24, 0.36); neck.material = bm;
  for (const s of [-1, 1]) { rod(Bd, '#3c4c78', [s * 0.12, 0.08, 0], [s * 0.12, 0.44, 0], 0.05); ball(Bd, '#3c4c78', 0.1, s * 0.13, 0.07, 0.05, 1, 0.7, 1.5); }
  const E = [-1, 1].map((s) => eye(Bd, s * 0.17, 1.02, 0.42, 0.13)), br = [-1, 1].map((s) => free(bx(Bd, INK, 0.2, 0.045, 0.04, s * 0.17, 1.18, 0.48))), smile = free(tube(Bd, INK, [[-0.1, 0.8, 0.43], [0, 0.75, 0.44], [0.1, 0.8, 0.43]], 0.024)), frown = free(tube(Bd, INK, [[-0.1, 0.75, 0.43], [0, 0.8, 0.45], [0.1, 0.75, 0.43]], 0.024));
  const pad = [-1, 1].map((s) => { const P = grp(G, s * 0.86, 0, 0.12); bx(P, '#33426c', 0.52, 0.2, 0.46, 0, 0.1, 0); const t = grp(P, 0, 0, 0), c = cyl(t, '#fff', 0.18, 0.2, 0, 0.26, 0), cm = own(c); const n0 = txt(P, '#9db4e0', '0', 0.035, 0, 0.1, 0.25), n1 = txt(P, '#ffe14a', '1', 0.035, 0, 0.1, 0.25); return { t, cm, n0, n1 }; });
  const a1 = [-1, 1].map(() => link(G, '#6b80a8', 0.05)), a2 = [-1, 1].map(() => link(G, '#6b80a8', 0.05)), hn = [-1, 1].map(() => ball(G, '#eaf2ff', 0.11, 0, 0, 0));
  const rays = free(grp(face(G, 0, 1.0, -0.2))), ry = [...Array(9)].map((_, i) => { const a = PI * (i / 8) * 1.2 - 0.1 * PI, g = grp(rays, cos(a) * 0.68, sin(a) * 0.68, 0); g.rotation.z = a; const o = bx(g, '#fff0a0', 0.17, 0.06, 0.05, 0, 0, 0); glow(o, '#fff0a0'); return g; });
  return { G, tick(u) {
    const l = env(u, 0.02, 0.07, 0.52, 0.57), r = env(u, 0.27, 0.32, 0.77, 0.82), P = [l, r]; const on = S(0.4, 0.9, l) + S(0.4, 0.9, r) - 2 * S(0.4, 0.9, l) * S(0.4, 0.9, r); // the gate itself
    mix(bm, '#5a6d9c', '#ffe35a', on); bm.emissive = bm.emissive || new THREE.Color(); bm.emissive.set('#7a5a00').multiplyScalar(on); rays.visible = on > 0.05; ry.forEach((g, i) => g.scale.setScalar(max(0.01, on * (0.9 + 0.2 * sin(u * TAU * 6 + i)))));
    pad.forEach(({ t, cm, n0, n1 }, i) => { t.position.y = -0.1 * P[i]; mix(cm, '#7486b0', '#ffe14a', P[i]); n1.visible = P[i] > 0.5; n0.visible = !n1.visible; const s = i ? 1 : -1, H = [s * 0.86, L(0.86, 0.36, P[i]), 0.12], sh = [s * 0.24, 0.6, 0.05], el = [s * L(0.62, 0.6, P[i]), L(0.62, 0.72, P[i]), 0.1]; hn[i].position.set(...H); place(a1[i], sh, el); place(a2[i], el, H); });
    smile.visible = on > 0.5; frown.visible = !smile.visible; E.forEach(({ e }) => { e.scale.y = L(0.55, 1, on) * blink(u, 0.17, 0.67); }); br.forEach((o, i) => { o.rotation.z = (i ? 1 : -1) * L(0.0, 0.1, on); o.position.y = L(1.12, 1.2, on); }); look(E, 0.8 * (r - l) * 1 + (l > 0.5 && r > 0.5 ? 0 : 0), -0.3 * (1 - on));
    Bd.position.y = 0.04 * on * abs(sin(u * TAU * 4)); Bd.scale.y = 1 - 0.03 * (1 - on) + 0.015 * sin(u * TAU * 5); Bd.rotation.z = 0.03 * sin(u * TAU * 2);
  } };
}
sketch('either-not-both-rtl', xor, 1.1, 0.8, 0, 4, [0.05, 0.302, 0.542, 0.794]);

// ================= Logic gates: bus contention. One wire, a head at either end, and they disagree
function wire() {
  const G = new THREE.Group(), N = 13, seg = [...Array(N)].map((_, i) => { const o = ball(G, '#fff', 0.13, 0, 0, 0); return { o, mt: own(o) }; }), jn = [...Array(N - 1)].map((_, i) => { const o = link(G, '#fff', 0.125); o.material = seg[i].mt; return o; });
  const HD = [-1, 1].map((s) => { const g = grp(G), c = s < 0 ? '#ffe14a' : '#5a7cff'; bx(g, c, 0.46, 0.46, 0.42, 0, 0, 0); const E = [-1, 1].map((q) => eye(g, q * 0.1 - s * 0.0, 0.07, 0.23, 0.1)); const brw = [-1, 1].map((q) => { const o = free(bx(g, INK, 0.16, 0.045, 0.04, q * 0.1, 0.2, 0.26)); o.rotation.z = -q * -0.4; return o; }); free(bx(g, PALE, 0.2, 0.07, 0.03, 0, -0.12, 0.225)); const sg = face(g, 0, 0.46, 0); txt(sg, s < 0 ? '#ffe14a' : '#9db6ff', s < 0 ? '1' : '0', 0.07, 0, 0.05, 0); const ft = [-1, 1].map((q) => ball(G, '#2a3560', 0.11, 0, 0.07, 0, 1.3, 0.7, 1)), lg = [-1, 1].map(() => link(G, '#2a3560', 0.05)); return { g, s, E, ft, lg, sg }; });
  const smoke = [...Array(4)].map(() => free(ball(G, '#aab4d0', 0.13, 0, 0, 0)));
  return { G, tick(u) {
    const pull = env(u, 0.05, 0.16, 0.76, 0.86), tug = pull * (0.17 * sin(u * TAU * 3) + 0.02 * sin(u * TAU * 21)), heat = S(0.14, 0.62, u) * (1 - S(0.8, 0.97, u)), tired = env(u, 0.8, 0.86, 0.94, 1);
    const w = L(0.72, 0.84, pull), y = L(0.42, 0.5, pull), P = [-1, 1].map((s) => [s * w + tug, y - 0.05 * tired, 0]);
    HD.forEach(({ g, s, E, ft, lg, sg }, i) => { g.position.set(...P[i]); g.rotation.z = -s * 0.2 * pull - s * 0.05 * tired; g.position.y += 0.02; ft.forEach((f, j) => { const fx = s * (w + 0.0) + (j ? 0.12 : -0.12) - s * 0.1 * pull; f.position.set(fx, 0.07, j ? 0.12 : -0.05); place(lg[j], [P[i][0] + (j ? 0.09 : -0.09), P[i][1] - 0.2, 0], [fx, 0.08, f.position.z]); }); look(E, -s * 0.8, 0); E.forEach(({ e }) => { e.scale.y = L(1, 0.55, pull) * (1 - 0.6 * tired) * blink(u, 0.02); }); sg.scale.setScalar(1 + 0.12 * pull * sin(u * TAU * 6)); });
    const ends = [[P[0][0] + 0.2, P[0][1] - 0.0], [P[1][0] - 0.2, P[1][1]]], pts = seg.map((_, i) => { const k = i / (N - 1), sag = L(0.2, 0.0, pull) * sin(PI * k); return [L(ends[0][0], ends[1][0], k), L(ends[0][1], ends[1][1], k) - sag + 0.014 * pull * sin(k * 9 + u * TAU * 14), 0]; });
    seg.forEach(({ o, mt }, i) => { o.position.set(...pts[i]); const k = i / (N - 1), h = heat * max(0, 1 - abs(k - 0.5) * 2.1), thin = 1 - 0.25 * pull * (1 - abs(k - 0.5) * 2) + 0.35 * h; o.scale.setScalar(thin); mix(mt, k < 0.5 ? '#e6cf52' : '#5a7cff', '#ff3a1e', h * 1.5); if (h > 0.5) mt.color.lerp(B.set('#ffd23e'), (h - 0.5) * 1.3 * (0.6 + 0.4 * sin(u * TAU * 11))); });
    jn.forEach((o, i) => { place(o, pts[i], pts[i + 1]); const t = seg[i].o.scale.x; o.scale.x = o.scale.z = t; });
    smoke.forEach((o, i) => { const k = mod(u * 3 + i / 4, 1), on = env(u, 0.4, 0.5, 0.88, 0.95); o.position.set(tug + (i % 2 ? 0.07 : -0.07) + 0.08 * sin(k * 6 + i), 0.75 + 0.62 * k, 0); vis(o, on * (0.55 + 0.7 * k) * (1 - S(0.65, 1, k)) * S(0, 0.15, k)); });
  } };
}
sketch('two-ended-wire-rtl', wire, 1.02, 0.68, 0, 4);

// ================= Silicon: the wheel that cuts the wafer into chips
function dicer() {
  const G = new THREE.Group(), st = 0.31, tiles = [], RR = 1.0, NC = 7, GAP = 0.085, X0 = -1.2;
  for (let i = 0; i < NC; i++) for (let j = -3; j <= 3; j++) { const x = (i - 3) * st, z = j * st; if (Math.hypot(x, z) > RR) continue; const t = free(grp(G, x, 0.05, z)); bx(t, '#6f5cc4', st, 0.13, st, 0, 0, 0); bx(t, ['#cfc6ff', '#cfc6ff', '#b4e4f6', '#cfc6ff', '#e6cdf8'][mod(i - j, 5)], st, 0.02, st, 0, 0.07, 0); const chip = grp(t); tiles.push({ t, chip, z, i, j }); }
  const K = grp(G), Wh = grp(K), R = 0.6; const blade = new THREE.Shape(), NT = 20; for (let i = 0; i < NT; i++) { const a = -i / NT * TAU, b = -(i + 0.85) / NT * TAU; const f = i ? 'lineTo' : 'moveTo'; blade[f](cos(a) * R * 0.84, sin(a) * R * 0.84); blade.lineTo(cos(b) * R, sin(b) * R); } const q = new THREE.ExtrudeGeometry(blade, { depth: 0.06, bevelEnabled: false }); q.translate(0, 0, -0.03); add(Wh, q, '#d5ddf0');
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; cyl(Wh, '#7c88a8', 0.05, 0.075, cos(a) * 0.4, sin(a) * 0.4, 0, 'z', 10); }
  const H = grp(K); cyl(H, '#3f4a6e', 0.29, 0.26, 0, 0, 0.02, 'z'); const E = [-1, 1].map((s) => eye(H, s * 0.115, 0.05, 0.17, 0.12)); free(tube(H, PALE, [[-0.08, -0.12, 0.165], [0, -0.16, 0.165], [0.08, -0.12, 0.165]], 0.022));
  const sp = [...Array(8)].map((_, i) => { const o = free(bx(G, '#fff0a0', 0.08, 0.08, 0.03, 0, 0, 0)); glow(o, i % 2 ? '#fff0a0' : '#ffb52e'); return o; });
  return { G, tick(u) {
    const E0 = -1.12, E1 = 1.1, x = u < 0.72 ? L(E0, E1, S(0.04, 0.62, u) * 0.35 + min(1, max(0, (u - 0.04) / 0.58)) * 0.65) : L(E1, E0, S(0.76, 0.97, u)), arc = sin(PI * S(0.76, 0.97, u)), cut = env(u, 0.07, 0.12, 0.56, 0.62), back = S(0.78, 0.94, u);
    K.position.set(x, 0.13 + R - 0.08 * cut + 0.3 * arc, 0); Wh.rotation.z = -u * TAU * 3;
    // each cut opens one gap; the pieces to its right shift along
    const kc = [...Array(NC)].map((_, i) => u < 0.72 ? S(-0.05, 0.22, x - (E0 + 0.12 + (i + 1) / NC * (E1 - E0 - 0.36))) : 1 - back); let acc = 0; const px = kc.map((k, i) => { const v = X0 + st / 2 + i * st + acc; acc += GAP * k; return v; });
    tiles.forEach(({ t, chip, z, i, j }) => { const k = kc[i], hp = u < 0.72 ? sin(PI * min(1, max(0, (x - px[i] - 0.1) / 0.6))) * (1 - S(0.62, 0.71, u)) : 0; t.position.set(px[i], 0.07 + 0.14 * hp * (0.6 + 0.4 * mod(i * 3 + j * 5, 3) / 2), z * (1 + 0.26 * k)); chip.visible = true; });
    H.rotation.z = -0.12 * cut + 0.3 * arc; look(E, u < 0.7 ? 0.8 : L(-0.8, 0.8, S(0.93, 1, u)) * 1, -0.6 * cut); E.forEach(({ e }) => { e.scale.y = blink(u, 0.68); });
    sp.forEach((o, i) => { const k = mod(u * 14 + i / 8, 1); o.position.set(x - 0.1 - 0.55 * k, 0.14 + (0.55 + 0.1 * (i % 3)) * k - 0.4 * k * k, 0.14 * ((i % 3) - 1)); o.rotation.z = k * 5; vis(o, cut * (1 - k) * 1.1); });
  } };
}
sketch('wafer-cutter-litho', dicer, 1.3, 0.58, 0, 4);

// ================= Silicon: zone refining. A hot ring pushes the dirt to the end of the bar
function zone() {
  const G = new THREE.Group(), Y = 0.62; for (const s of [-1, 1]) { bx(G, '#4a3a80', 0.14, 0.6, 0.34, s * 1.13, 0.3, 0); bx(G, '#6a56a8', 0.2, 0.1, 0.5, s * 1.13, 0.05, 0); bx(G, '#6a56a8', 0.14, 0.36, 0.36, s * 1.13, Y, 0); }
  const bar = cyl(G, '#c4c9e6', 0.17, 2.2, 0, Y, 0, 'x'), clean = cyl(G, '#eaf4ff', 0.176, 1, 0, Y, 0, 'x'), melt = cyl(G, '#fff', 0.182, 0.3, 0, Y, 0, 'x'); glow(melt, '#ffb038');
  const R = [[-0.78, 0.1], [-0.62, -0.2], [-0.48, 0.5], [-0.33, 0.0], [-0.2, 0.7], [-0.05, 0.25], [0.1, -0.15], [0.26, 0.55], [0.4, 0.1], [0.55, 0.65], [0.68, -0.1], [0.8, 0.4]], specks = R.map(([x, a], i) => { const o = free(ball(G, '#1d1838', 0.055, 0, 0, 0)); return { o, x, a: a + 0.35, i }; });
  const K = grp(G), T = add(K, new THREE.TorusGeometry(0.31, 0.105, 12, 32), '#ff7a2a', 0, Y, 0); T.rotation.y = PI / 2; const tm = own(T); const E = [-1, 1].map((s) => eye(K, s * 0.13 + 0.02, Y + 0.42, 0.06, 0.14)); const feet = [-1, 1].map((s) => ball(K, '#5a2c1a', 0.1, 0, 0.07, s * 0.2, 1.5, 0.7, 1)), legs = [-1, 1].map(() => link(K, '#5a2c1a', 0.05)); free(tube(K, INK, [[-0.01, Y + 0.25, 0.27], [0.03, Y + 0.21, 0.29], [0.08, Y + 0.24, 0.27]], 0.02));
  const hz = [...Array(3)].map((_, i) => free(glow(tube(K, '#ffd27a', [[0, 0, 0], [0.05, 0.08, 0], [-0.05, 0.16, 0], [0, 0.24, 0]], 0.022), '#ffd27a') && K.children[K.children.length - 1])); const gl = [0, 1].map((i) => star(face(G, -0.55 + i * 0.6, Y + 0.24, 0.2), '#ffffff', 0.36, 0, 0, 4, 0.1));
  return { G, tick(u) {
    const x = kf(u, [[0, -0.88], [0.05, -0.88], [0.62, 0.72], [0.76, 0.72], [0.97, -0.88], [1, -0.88]]), work = env(u, 0.05, 0.1, 0.6, 0.66), ret = S(0.76, 0.97, u), mv = work + env(u, 0.76, 0.8, 0.93, 0.97), dirty = S(0.8, 0.96, u); // on the way back a fresh, dirty bar takes over
    K.position.x = x; mix(tm, '#c4501c', '#ff8a2a', 0.5 + 0.5 * work); melt.position.x = x; melt.visible = work > 0.2;
    const cx = u < 0.76 ? x : 0.72, len = max(0.01, (cx + 1.06) * S(-0.88, -0.7, cx)) * (1 - dirty); clean.scale.y = max(0.01, len); clean.position.x = -1.06 + len / 2; clean.visible = len > 0.03;
    specks.forEach(({ o, x: sx, a, i }) => { const front = x + 0.24 + (i % 4) * 0.055, push = u < 0.76 ? max(sx, front) : max(sx, 0.72 + 0.24 + (i % 4) * 0.055), px = min(0.99, push); const n = S(0.78 + i * 0.01, 0.86 + i * 0.01, u), sw = S(0, 0.3, px - sx); const ang = a + (n > 0.5 ? 0 : sw) * (i * 0.37 - 1.6) * 0.4; const xx = n > 0.5 ? sx : px, sc = u < 0.76 ? 1 : abs(1 - 2 * n); o.position.set(xx, Y + 0.155 * sin(ang), 0.155 * cos(ang)); vis(o, max(0.0, sc) * 1.05); });
    const st = u * TAU * 8; feet.forEach((f, i) => { const p = st + i * PI; f.position.set(0.12 * cos(p) * mv, 0.07 + 0.09 * max(0, sin(p)) * mv, (i ? 1 : -1) * 0.2); place(legs[i], [0, Y - 0.38, (i ? 1 : -1) * 0.08], [f.position.x, f.position.y, f.position.z]); });
    K.rotation.z = -0.0; look(E, 0.9 - 1.7 * env(u, 0.68, 0.74, 0.95, 1), -0.5 * work); E.forEach(({ e }) => { e.scale.y = blink(u, 0.7, 0.02) * (1 - 0.2 * work); }); hz.forEach((o, i) => { const k = mod(u * 5 + i / 3, 1); o.position.set((i - 1) * 0.17 - 0.0, Y + 0.6 + 0.2 * k, -0.05); vis(o, work * S(0, 0.2, k) * (1 - S(0.7, 1, k))); });
    gl.forEach((g, i) => { show(g, pop(0.36 + i * 0.22, 0.52 + i * 0.22, u, 0.05)); g.rotation.z = u * 5; });
  } };
}
sketch('hot-ring-litho', zone, 1.16, 0.66, 0, 4.4);

// ================= Bytecode: a byte has eight teeth
const BITS = ['10110010', '01100101', '11011001', '00101110'];
function teeth() {
  const G = new THREE.Group(), W = grp(G); W.rotation.y = -0.62; const K = grp(W, -0.28, 0, 0);
  const arc = (r, y, h, c, p, th = 0.16) => { const sh = new THREE.Shape(); sh.absarc(0, 0, r, -PI / 2, PI / 2, false); sh.absarc(0, 0, r - th, PI / 2, -PI / 2, true); const q = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 16 }); q.rotateX(PI / 2); const o = add(p, q, c, 0, y, 0); return o; };
  const RAD = 0.52, base = grp(K, 0, 0.2, 0), up = grp(K, -0.1, 0.42, 0), U = grp(up, 0.1, -0.42, 0);
  arc(RAD + 0.06, 0.12, 0.16, '#e8506a', base); bx(base, '#e8506a', 0.2, 0.16, 1.16, -0.08, 0.04, 0); arc(RAD + 0.06, 0.8, 0.18, '#e8506a', U); bx(U, '#e8506a', 0.2, 0.18, 1.16, -0.08, 0.71, 0); cyl(U, '#c43450', 0.5, 0.05, 0.0, 0.81, 0).scale.x = 1; bx(K, '#7a2038', 0.1, 0.42, 0.9, -0.16, 0.42, 0);
  const tooth = (p, i, y, h) => { const a = (i - 3.5) / 8 * PI * 0.98, g = grp(p, cos(a) * RAD, y, sin(a) * RAD); g.rotation.y = -a; const o = bx(g, '#fff8e8', 0.13, h, 0.185, 0.02, 0, 0); return { g, o }; };
  const top = [...Array(8)].map((_, i) => { const { g } = tooth(U, i, 0.53, 0.25), q = grp(g, 0.09, 0, 0); q.rotation.y = PI / 2; return [txt(q, '#d8452e', '0', 0.038, 0, 0, 0), txt(q, '#1d2a5c', '1', 0.038, 0, 0, 0)]; }); [...Array(8)].forEach((_, i) => tooth(base, i, 0.17, 0.12));
  const E = [-1, 1].map((s) => { const g = grp(U, 0.12, 0.95, s * 0.2); g.rotation.y = PI / 2; return eye(g, 0, 0, 0, 0.17); });
  const key = grp(K, -0.2, 0.42, 0); rod(key, '#ffc93e', [0, 0, 0], [-0.3, 0, 0], 0.04); for (const s of [-1, 1]) add(key, new THREE.TorusGeometry(0.1, 0.035, 8, 16), '#ffc93e', -0.36, s * 0.11, 0); const feet = [-1, 1].map((s) => ball(K, '#3b6fd8', 0.14, 0.12, 0.08, s * 0.28, 1.6, 0.65, 1)); for (const s of [-1, 1]) rod(K, '#3b6fd8', [0.05, 0.08, s * 0.28], [0.05, 0.2, s * 0.28], 0.06);
  const st = 0.42, tile = [...Array(4)].map((_, i) => { const g = free(grp(W)); bx(g, '#4a5f94', 0.36, 0.16, 0.42, 0, 0, 0); const t = bx(g, '#8fb0f0', 0.28, 0.03, 0.34, 0, 0.09, 0); return g; }), crumb = [...Array(6)].map((_, i) => free(bx(W, i % 2 ? '#8fb0f0' : '#4a5f94', 0.07, 0.07, 0.07, 0, 0, 0)));
  return { G, tick(u) {
    const b = u * 4, w = floor(b) % 4, k = mod(b, 1), open = k < 0.5 ? S(0.05, 0.42, k) : 1 - S(0.5, 0.64, k), jolt = bump(k, 0.6, 0.9); up.rotation.z = 0.62 * open;
    const nb = k > 0.6 ? w : (w + 3) % 4; top.forEach(([z, o], i) => { o.visible = BITS[nb][7 - i] === '1'; z.visible = !o.visible; });
    tile.forEach((g, i) => { const d = i - S(0.1, 0.52, k) + 1; const x = -0.28 + RAD - 0.08 + d * st; g.position.set(x, 0.34, 0); const sc = i === 0 ? 1 - S(0.5, 0.62, k) : i === 3 ? S(0.0, 0.3, k) : 1; vis(g, sc); });
    crumb.forEach((o, i) => { const q = mod(k - 0.58, 1) / 0.5; o.position.set(0.42 + 0.35 * q + 0.03 * i, 0.4 + (0.55 + 0.1 * (i % 3)) * q - 0.85 * q * q, (i - 2.5) * 0.17 * (0.6 + q)); o.rotation.set(q * 4, i, 0); vis(o, q < 1 ? 1.1 - q : 0); });
    K.position.y = 0.06 * jolt; K.rotation.z = -0.05 * open + 0.03 * jolt; feet.forEach((f, i) => { f.position.y = 0.08 + 0.06 * (i ? jolt : bump(k, 0.75, 1)); }); key.rotation.x = u * TAU * 2; E.forEach(({ e }) => { e.scale.y = blink(u, 0.3); }); look(E, 0, L(0, -0.8, 1 - open * 0.5));
  } };
}
sketch('eight-teeth-bytecode', teeth, 0.98, 0.62, 0, 3.2);

// ================= Bytecode: CA FE BA BE, the first four bytes of every Java class file. The bytes stand in two rows: in one row (as first drawn) a letter's stroke was thinner than a pixel in the room; and each is dark on its own puff of steam, or the room's outline takes the strokes
function babe() {
  const G = new THREE.Group(), K = grp(G), Bd = grp(K, 0, 0.12, 0); const cup = add(Bd, new THREE.CylinderGeometry(0.46, 0.38, 0.72, 28), '#fff3de', 0, 0.46, 0); const lip = add(Bd, new THREE.TorusGeometry(0.44, 0.045, 8, 28), '#fff3de', 0, 0.82, 0); lip.rotation.x = PI / 2; cyl(Bd, '#6b3a1e', 0.42, 0.03, 0, 0.815, 0); const hd = add(Bd, new THREE.TorusGeometry(0.2, 0.06, 8, 20, PI), '#fff3de', -0.42, 0.52, 0); hd.rotation.z = PI / 2;
  // the nappy and its pin
  const np = add(Bd, new THREE.CylinderGeometry(0.43, 0.36, 0.26, 28), '#a9dcff', 0, 0.16, 0); rod(Bd, '#ffc93e', [-0.1, 0.18, 0.41], [0.12, 0.18, 0.41], 0.028); ball(Bd, '#ff8fb0', 0.06, 0.12, 0.18, 0.41);
  const legs = [-1, 1].map((s) => { const g = grp(Bd, s * 0.22, 0.02, 0.2); ball(g, '#ffd9b0', 0.13, 0, 0, 0.16, 0.9, 0.9, 1.6); ball(g, '#ffd9b0', 0.11, 0, 0.06, 0.36, 0.9, 1.25, 0.7); return g; }); const E = [-1, 1].map((s) => eye(Bd, s * 0.17, 0.62, 0.41, 0.14)); [-1, 1].forEach((s) => free(ball(Bd, '#ffb3b8', 0.07, s * 0.31, 0.46, 0.345, 1, 0.7, 0.4)));
  const D = grp(Bd, 0, 0.42, 0.45); cyl(D, '#ff6f8f', 0.13, 0.05, 0, 0, 0, 'z'); const rg = add(D, new THREE.TorusGeometry(0.075, 0.024, 8, 16), '#ffe14a', 0, -0.06, 0.06); ball(D, '#ffe14a', 0.045, 0, 0, 0.05);
  const curl = tube(Bd, '#fff3de', [[0, 0.82, 0], [0.02, 0.92, 0.02], [0.1, 0.97, 0.02], [0.12, 0.9, 0.02], [0.07, 0.88, 0.02]], 0.035);
  const arms = [-1, 1].map(() => link(Bd, '#ffd9b0', 0.055)), hands = [-1, 1].map(() => ball(Bd, '#ffd9b0', 0.09, 0, 0, 0));
  const Fc = face(G, 0, 1.7, 0), W = ['CA', 'FE', 'BA', 'BE'].map((s, i) => { const g = free(grp(Fc)), c = ['#fff0c4', '#fff0c4', '#cfeeff', '#cfeeff'][i]; glow(bx(g, c, 0.8, 0.5, 0.02, 0, 0, -0.045), c); glow(bx(g, c, 0.62, 0.62, 0.02, 0, 0, -0.045), c); txt(g, ['#7a3c10', '#7a3c10', '#174a8c', '#174a8c'][i], s, 0.088, 0, 0, 0); return g; }), st = [...Array(4)].map(() => free(ball(G, '#efe9d6', 0.09, 0, 0, 0)));
  return { G, tick(u) {
    const b = u * 5, w = floor(b), k = mod(b, 1), suck = w < 4 ? bump(k, 0.05, 0.6) : 0; D.position.z = 0.45 - 0.05 * suck; D.scale.setScalar(1 - 0.12 * suck); rg.rotation.x = -0.5 * suck;
    Bd.scale.set(1 + 0.035 * suck, 1 - 0.045 * suck, 1 + 0.035 * suck); K.rotation.z = 0.05 * sin(u * TAU * 2);
    W.forEach((g, i) => { const t = (b - i - 0.25) / 0.4, a = S(0, 1, t), out = S(0.9, 0.99, u); g.position.set(L(0, (i % 2 - 0.5) * 0.8, a), L(-0.45, i < 2 ? 0.3 : -0.3, a) + 0.02 * sin(u * TAU * 3 + i) + 0.12 * out, 0); vis(g, S(0, 0.5, t) * (1 - out)); });
    legs.forEach((g, i) => { g.rotation.x = -0.25 * max(0, sin(u * TAU * 5 + i * PI)); g.rotation.y = (i ? 1 : -1) * 0.25; }); hands.forEach((h, i) => { const s = i ? 1 : -1, wv = sin(u * TAU * 5 + i * PI); h.position.set(s * 0.6, 0.5 + 0.13 * wv, 0.14); place(arms[i], [s * 0.41, 0.42, 0.08], [s * 0.6, 0.5 + 0.13 * wv, 0.14]); });
    E.forEach(({ e }) => { e.scale.y = blink(u, 0.44, 0.94); }); look(E, 0.0, 0.7 * env(u, 0.05, 0.12, 0.84, 0.92)); st.forEach((o, i) => { const q = mod(u * 3 + i / 4, 1); o.position.set((i % 2 ? 0.15 : -0.13) + 0.06 * sin(q * 6 + i), 1.0 + 0.3 * q, -0.1); vis(o, 0.8 * S(0, 0.2, q) * (1 - S(0.5, 1, q))); });
  } };
}
sketch('cafe-babe-bytecode', babe, 1.22, 1.02, 0, 4);

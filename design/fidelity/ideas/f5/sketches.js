// Set f5: six kernel critters cut down to their one beat. Starts from c3 (dice, robin), e5 (disk) and e9 (sofa, flip sign, ear).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, tick, bang, cross, star, outline, pop, show, burst } from '../lib/signs.js';
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const key = (u, K) => { if (u <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (u <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], u)); return K[K.length - 1][1]; };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const hop = (u, a, b) => sin(PI * min(1, max(0, (u - a) / (b - a))));
const frac = (v) => v - floor(v);
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.012; };
// a symbol that faces the viewer, kept at a point of stage R
const badge = (G, size = 1) => { const g = face(G, 0, 0, 0), k = grp(g); k.userData.detached = true; return { g, k, size }; };
const at = (b, R, p, k = 1) => { R.updateMatrix(); b.g.position.set(...p).applyMatrix4(R.matrix); show(b.g, k * b.size); };
const free = (o) => { o.userData.detached = true; return o; };
const tread = (d, stride, phase, duty = 0.6) => { const c = d / stride + phase, f = c - floor(c); if (f < duty) return { x: stride * (duty / 2 - f), y: 0 }; const k = (f - duty) / (1 - duty); return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(PI * k) ** 2 }; };
const eye = (p, x, y, z, r, dx = 1, dz = 0.6) => { const e = grp(p, x, y, z), n = Math.hypot(dx, dz); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * 0.55, dx / n * r * 0.62, 0, dz / n * r * 0.62); return { e, q, shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };
// a group in a stage that faces the viewer (the stage already undoes the camera's turn)
const flatg = (p, x = 0, y = 0, z = 0) => { const g = free(grp(p, x, y, z)); g.rotation.x = -0.32; return g; };
// the caller, the same in both interrupt places: a small spark
const spark = (p) => { const g = flatg(p), k = free(grp(g)); star(k, '#ffd84a', 0.62, 0, 0, 4, 0.15); const c = star(k, '#fffbe0', 0.3, 0, 0, 4, 0.16); c.position.z = 0.08; return { g, k }; };
const own = (o) => { o.material = o.material.clone(); return o; };

// ==================== block layer ====================

// The four that are one: one body of four dice. One pops, the blue one hands its missing dots back, it is whole.
function parity() {
  const { G, R } = stage(0.4), s = 0.54, d = 0.295, LEG = '#8fa0c8', Y0 = 0.94;
  const Q = grp(R, 0, Y0, 0);
  const PIPS = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 6: [[-1, 1.1], [-1, 0], [-1, -1.1], [1, 1.1], [1, 0], [1, -1.1]] };
  const at4 = { 2: [-d, d], 6: [d, d], 3: [-d, -d], 1: [d, -d] };
  const cube = (n, body, dot) => { const o = grp(Q, at4[n][0], at4[n][1], 0); bx(o, body, s, s, s, 0, 0, 0); bx(o, '#26304f', s + 0.052, s + 0.052, s - 0.1, 0, 0, -0.01); const pips = PIPS[n].map(([x, y]) => ball(o, dot, n === 6 ? 0.07 : 0.085, x * 0.155, y * 0.155, s / 2 + 0.005, 1, 1, 0.5)); return { o, pips }; };
  const two = cube(2, '#f4f8ff', '#20305e'), three = cube(3, '#f4f8ff', '#20305e'), one = cube(1, '#f4f8ff', '#20305e'), six = cube(6, '#6fe6ff', '#c2187a');
  free(two.o); two.pips.forEach((p) => (p.visible = false));
  const eyes = [-1, 1].map((k) => eye(six.o, k * 0.14, s / 2 + 0.09, 0.12, 0.13, 0, 1));
  const legs = [-1, 1].map((k) => ({ k, leg: link(R, LEG, 0.06), foot: ball(R, LEG, 0.11, 0, 0, 0, 1.3, 0.55, 1.4) }));
  // the empty place, dashed
  const gap = free(grp(Q, -d, d, s / 2 - 0.02)); for (const [x, y, w, h] of [-0.19, 0, 0.19].flatMap((t) => [[t, 0.25, 0.11, 0.04], [t, -0.25, 0.11, 0.04], [0.25, t, 0.04, 0.11], [-0.25, t, 0.04, 0.11]])) bx(gap, '#dfe9ff', w, h, 0.03, x, y, 0);
  const bits = burst(free(grp(Q, -d, d, 0.35)), 7, (g) => bx(g, '#ffffff', 0.13, 0.13, 0.05, 0, 0, 0), 0.62);
  const dots = [0, 1].map((i) => ({ i, o: free(ball(Q, '#c2187a', 0.085, 0, 0, 0, 1, 1, 0.5)) }));
  const HIT = 0.14;
  return { G, tick(u) {
    const swell = S(0.02, HIT, u) * (1 - S(HIT, HIT + 0.03, u)), jolt = bump(u, HIT, 0.27), grow = S(0.5, 0.6, u), joy = hop(u, 0.62, 0.78), y = 0.1 * joy - 0.04 * bump(u, 0.56, 0.64) - 0.03 * jolt;
    Q.position.set(0, Y0 + y + 0.012 * sin(TAU * u * 3), 0); Q.rotation.z = 0.05 * jolt + 0.03 * sin(TAU * u * 2);
    const k = u < HIT ? 1 + 0.16 * swell : u < 0.5 ? 1.16 * (1 - S(HIT, HIT + 0.03, u)) : grow * (1 + 0.16 * bump(u, 0.54, 0.68));
    size(two.o, k); two.o.position.set(-d - 0.05 * swell, d + 0.05 * swell, 0); two.o.rotation.z = 0.07 * sin(TAU * u * 30) * swell;
    show(gap, u < HIT ? 0 : S(HIT, HIT + 0.05, u) * (1 - S(0.5, 0.54, u)));
    bits((u - HIT) / 0.2);
    // two of the six dots swell on the blue one and hop across into the empty place; they are the dots of the new die
    dots.forEach(({ i, o }) => {
      const from = [d - 0.155, d + (i ? -0.17 : 0.17), s / 2 + 0.03], to = [-d + (i ? 0.155 : -0.155), d + (i ? -0.155 : 0.155), s / 2 + 0.005], t = S(0.31 + 0.05 * i, 0.43 + 0.05 * i, u);
      const home = u < 0.2 || u > 0.6; o.position.set(...(home ? [two.o.position.x + (to[0] + d) * k, two.o.position.y + (to[1] - d) * k, to[2] * k] : L3(from, to, t))); if (!home) { o.position.y += 0.14 * sin(PI * t); o.position.z += 0.12 * sin(PI * t); }
      o.visible = u < HIT + 0.02 || u > 0.24 + 0.05 * i; o.scale.setScalar(home ? k : S(0.24 + 0.05 * i, 0.29 + 0.05 * i, u) * (1 + 0.4 * bump(u, 0.25, 0.48))); o.scale.z *= 0.5;
      o.material = m(!home ? '#c2187a' : '#20305e');
    });
    legs.forEach((l) => { const f = [l.k * 0.3, 0.06 + 0.8 * max(0, 0.1 * joy - 0.03), 0.05]; place(l.leg, [l.k * 0.28, Q.position.y - 2 * d + 0.06, 0], f); l.foot.position.set(f[0], f[1], f[2] + 0.04); });
    const look = env(u, 0.1, 0.17, 0.6, 0.68); eyes.forEach((e) => { e.q.position.set(-0.075 * look, -0.025 * look, 0.08); const b = max(bump(u, HIT - 0.01, HIT + 0.06), bump(u, 0.84, 0.92)); e.shut(b); e.e.position.y = s / 2 + 0.09 - 0.07 * b; });
  } };
}
sketch('blk-parity-kernel-block--quick', parity, 1.1, 0.96, 0, 3.4);

function drive(p, w, h, d) { // open-fronted, so that the round platter and its arm show; origin at the middle of its foot
  const g = grp(p); bx(g, '#5f7fa6', w, h, d, 0, h / 2, 0); bx(g, '#33465f', w * 0.88, h * 0.9, 0.02, 0, h / 2, d / 2 + 0.005);
  const y = h * 0.37, r = w * 0.38, disc = grp(g, 0, y, d / 2 + 0.035);
  const q = add(disc, new THREE.CylinderGeometry(r, r, 0.05, 28), '#dfe7f2'); q.rotation.x = Math.PI / 2; const hub = add(disc, new THREE.CylinderGeometry(r * 0.28, r * 0.28, 0.07, 16), '#5f7fa6'); hub.rotation.x = Math.PI / 2;
  const mark = bx(disc, '#9fb0c8', r * 0.62, 0.05, 0.02, r * 0.62, 0, 0.025);
  const arm = grp(g, w * 0.34, h * 0.09, d / 2 + 0.08); rod(arm, '#ffb43a', [0, 0, 0], [-w * 0.22, h * 0.2, 0], 0.045, 0.02); ball(arm, '#ffb43a', 0.06, 0, 0, 0);
  return { g, disc, mark, arm };
}
// The disk that says done: it says so with the page still in its hand. Only then does the page go in.
function hastyDisk() {
  const { G, R } = stage(0.45);
  const B = grp(R), W = 0.92, H = 1.12, D = 0.36, Y0 = 0.3, TOP = Y0 + H, dv = drive(B, W, H, D), BL = '#8fb0d4'; dv.g.position.y = Y0;
  bx(dv.g, INK, 0.62, 0.02, 0.12, 0, H + 0.004, 0);
  const eyes = [-1, 1].map((s) => eye(dv.g, s * 0.19, H * 0.83, D / 2 + 0.03, 0.135, 0, 1));
  const legs = [-1, 1].map((k) => ({ k, leg: link(R, BL, 0.06), foot: ball(R, BL, 0.11, 0, 0, 0, 1.4, 0.55, 1.3) }));
  const arms = [-1, 1].map((k) => ({ k, up: link(R, BL, 0.045), lo: link(R, BL, 0.045), elbow: ball(R, BL, 0.05, 0, 0, 0), hand: ball(R, BL, 0.085, 0, 0, 0) }));
  const page = free(grp(R)); bx(page, '#fff3cf', 0.5, 0.58, 0.04, 0, 0, 0); for (const y of [0.15, 0.02, -0.11]) bx(page, '#b08a4a', 0.34, 0.055, 0.02, 0, y, 0.025);
  // what it says: a speech bubble with a tick in it
  const say = badge(G), pts = []; for (let i = 0; i <= 28; i++) { const a = -2.0 + i / 28 * (TAU - 0.55); pts.push([0.52 * cos(a), 0.43 * sin(a)]); } pts.push([-0.52, -0.56]); outline(say.k, '#ffffff', pts); const ok = tick(say.k, '#2fae3f', 0.72, 0.01, -0.03); ok.position.z = 0.1;
  const P = [[0, [-0.98, 0.98, 0.28]], [0.44, [-0.98, 0.98, 0.28]], [0.53, [-0.62, 1.84, 0.12]], [0.59, [0, 1.84, 0]], [0.69, [0, 1.0, 0]], [1, [0, 1.0, 0]]];
  const path = (u) => { for (let i = 1; i < P.length; i++) if (u <= P[i][0]) return L3(P[i - 1][1], P[i][1], S(P[i - 1][0], P[i][0], u)); return P[P.length - 1][1]; };
  return { G, tick(u) {
    const next = u > 0.8, come = S(0.84, 0.97, u), p = next ? L3([-1.3, 1.24, 0.28], P[0][1], come) : path(u), push = bump(u, 0.59, 0.72), proud = env(u, 0.02, 0.1, 0.42, 0.5);
    const by = -0.05 * push + 0.03 * hop(u, 0.03, 0.12); B.position.y = by; B.rotation.z = -0.03 * proud;
    page.position.set(p[0], p[1] + by, p[2]); page.rotation.z = 0.1 * env(u, 0.1, 0.18, 0.42, 0.5) * sin(TAU * u * 6); show(page, next ? S(0.84, 0.9, u) : u > 0.7 ? 0 : 1);
    legs.forEach((l) => { const f = [l.k * 0.27, 0.06, 0.04]; place(l.leg, [l.k * 0.23, Y0 + 0.05 + by, 0], f); l.foot.position.set(f[0] + l.k * 0.02, f[1], 0.09); });
    const hold = u > 0.7 ? S(0.86, 0.97, u) * (next ? 1 : 0) + (1 - S(0.7, 0.81, u)) : 1, grip = [p[0] + key(u, [[0, 0.23], [0.45, 0.23], [0.53, -0.24], [1, -0.24]]) * (next ? 0 : 1) + (next ? 0.23 : 0), p[1] + by + (next ? -0.2 : key(u, [[0, -0.2], [0.45, -0.2], [0.53, -0.12], [0.6, 0.26], [1, 0.3]])), p[2] + 0.06];
    if (!next && u > 0.6) { grip[0] = L(-0.24, -0.1, S(0.6, 0.66, u)); grip[1] = max(grip[1], TOP + by + 0.08); }
    arms.forEach((q) => {
      const rest = [q.k * 0.7, 0.62 + by, 0.14], h = q.k < 0 ? L3(rest, grip, hold) : L3(rest, [0.82, 1.22 + by + 0.03 * sin(TAU * u * 6), 0.2], proud), sh = [q.k * (W / 2 - 0.02), 0.95 + by, 0];
      if (q.k < 0 && !next && u > 0.7) { h[0] -= 2.2 * hold * (1 - hold); h[1] += 1.5 * hold * (1 - hold); }
      const mid = L3(sh, h, 0.5), up = S(1.1, 1.5, h[1]), e = [mid[0] + q.k * L(0.08, 0.32, up), mid[1] - 0.08 * (1 - up), mid[2]]; if (q.k < 0 && up > 0) e[0] = min(e[0], L(e[0], -0.6, up)); place(q.up, sh, e); place(q.lo, e, h); q.elbow.position.set(...e); q.hand.position.set(...h);
    });
    // it looks at you while it says so, then up at the page
    eyes.forEach((e) => { e.q.position.set(key(u, [[0, -0.075], [0.03, -0.075], [0.09, 0.03], [0.42, 0.03], [0.5, -0.03], [0.62, 0], [0.84, 0], [0.92, -0.075], [1, -0.075]]), 0.07 * env(u, 0.46, 0.52, 0.66, 0.74), 0.09); e.shut(max(bump(u, 0.24, 0.31), bump(u, 0.73, 0.8))); });
    at(say, R, [1.02, 1.84, 0], pop(0.03, 0.86, u, 0.06));
    dv.disc.rotation.z = -TAU * 3 * S(0.64, 0.98, u); dv.arm.rotation.z = 0.25 * sin(u * TAU * 14) * env(u, 0.66, 0.7, 0.82, 0.9);
  } };
}
sketch('hasty-disk-kernel-block--quick', hastyDisk, 1.36, 1.14, 0, 3.6);

// ==================== scheduler ====================

// The long sofa: in the doorway, heaving, and three quick ones hopping behind it.
function sofa() {
  const { G, R } = stage(0.12, 0.34), P = '#a8408f', P2 = '#cf62b2', W = '#e6c079', WALL = '#b98a56', LEAF = '#7a5230', DX = 0;
  // a door: frame, and the leaf swung open against the far side
  for (const z of [-0.45, 0.45]) bx(R, WALL, 0.14, 1.44, 0.14, DX, 0.72, z); bx(R, WALL, 0.18, 0.15, 1.08, DX, 1.5, 0);
  const leaf = grp(R, DX + 0.07, 0, -0.5); bx(leaf, LEAF, 0.88, 1.36, 0.07, 0.44, 0.72, 0); for (const y of [0.4, 1.02]) bx(leaf, '#94683f', 0.6, 0.42, 0.03, 0.44, y, 0.04); ball(leaf, '#ffd23e', 0.06, 0.78, 0.72, 0.08);
  const S0 = free(grp(R)), body = grp(S0);
  bx(body, P, 1.66, 0.2, 0.62, 0, 0.34, 0); bx(body, P, 1.66, 0.62, 0.15, 0, 0.7, -0.24);
  for (const x of [-0.54, 0, 0.54]) bx(body, P2, 0.51, 0.14, 0.48, x, 0.5, 0.06);
  for (const k of [-1, 1]) { const a = grp(body, k * 0.86, 0.42, 0); bx(a, P, 0.17, 0.34, 0.66, 0, 0.0, 0); add(a, new THREE.CylinderGeometry(0.13, 0.13, 0.68, 14), P2, 0, 0.2, 0).rotation.x = PI / 2; }
  const eyes = [0.36, 0.68].map((x) => eye(body, x, 0.8, -0.13, 0.13, 0, 1));
  const legs = [-0.72, -0.26, 0.26, 0.72].flatMap((x, i) => [-0.22, 0.22].map((z, j) => ({ x, z, ph: (i + j) % 2 ? 0.5 : 0, leg: link(S0, W, 0.05), foot: ball(S0, W, 0.075, 0, 0, 0, 1.2, 0.7, 1.1) })));
  const toys = ['#ffd21e', '#4fd0f0', '#ff8a4a'].map((c, i) => { const g = free(grp(R)), b = grp(g); bx(b, c, 0.3, 0.3, 0.28, 0, 0, 0); const es = [-1, 1].map((k) => eye(b, k * 0.075, 0.035, 0.15, 0.066, 0, 1)); rod(b, '#e8eef8', [0, 0.13, 0], [0, 0.22, 0], 0.028); const kk = grp(b, 0, 0.24, 0); for (const k of [-1, 1]) add(kk, new THREE.TorusGeometry(0.06, 0.026, 6, 12), '#e8eef8', k * 0.07, 0, 0); return { g, b, es, kk, i }; });
  return { G, tick(u) {
    // two heaves, the second harder; each gains a little and slides back
    const h1 = env(u, 0.04, 0.2, 0.28, 0.4), h2 = env(u, 0.5, 0.68, 0.8, 0.94), hv = 0.7 * h1 + h2, x = DX + 0.1 + 0.2 * hv, shake = sin(TAU * u * 16) * hv;
    S0.position.set(x, 0, 0); body.rotation.z = 0.012 * shake - 0.02 * hv; body.position.y = 0.02 * hv; body.scale.set(1 + 0.03 * hv, 1 - 0.04 * hv, 1);
    for (const l of legs) { const run = min(1, hv * 1.4), f = tread(u * 3.12, 0.26, l.ph), ft = [l.x + f.x * run, 0.053 + 0.08 * f.y * run, l.z]; place(l.leg, [l.x, 0.32, l.z], ft); l.foot.position.set(...ft); }
    eyes.forEach((e) => { e.q.position.set(0.07, -0.01, 0.075); e.shut(min(1, 0.62 * hv)); });
    toys.forEach((q) => {
      const n = 4, t = frac(u * n + q.i * 0.31), j = sin(PI * min(1, t / 0.75)) * (t < 0.75 ? 1 : 0), sq = t > 0.75 ? sin(PI * (t - 0.75) / 0.25) : 0;
      q.g.position.set(-1.11 - 0.36 * q.i, 0.155 + 0.17 * j - 0.02 * sq, 0.05); q.b.scale.set(1 + 0.08 * sq, 1 - 0.12 * sq + 0.06 * j, 1); q.b.rotation.z = -0.06 * j; q.kk.rotation.y = TAU * u * 6;
      q.es.forEach((e) => e.q.position.set(0.03, 0.018, 0.036));
    });
  } };
}
sketch('sch-sofa-kernel-sched--quick', sofa, 1.42, 0.74, 0, 2.6);

// The robin: chicks in a ring, one bite each, the same for all, round and round.
function robin() {
  const { G, R } = stage(0.55), BRN = '#8a5a3c', DK = '#5e3a28', RD = '#ff6a3a', RING = 0.92;
  add(R, new THREE.TorusGeometry(RING - 0.04, 0.17, 8, 28), '#a9793f', 0, 0.17, 0).rotation.x = PI / 2; add(R, new THREE.TorusGeometry(RING - 0.04, 0.12, 8, 28), '#c99a55', 0, 0.3, 0).rotation.x = PI / 2; add(R, new THREE.CylinderGeometry(RING, RING - 0.1, 0.12, 28), '#7d5628', 0, 0.12, 0);
  const B = grp(R), b = grp(B);
  ball(b, BRN, 0.42, 0, 0, 0, 1.08, 1, 1); ball(b, RD, 0.34, 0.16, -0.05, 0, 1, 1, 1.02);
  const h = grp(b, 0.22, 0.36, 0); ball(h, BRN, 0.27, 0, 0, 0); ball(h, RD, 0.19, 0.11, -0.08, 0);
  add(h, new THREE.ConeGeometry(0.09, 0.24, 10), '#ffcc2a', 0.35, -0.02, 0).rotation.z = -PI / 2;
  const worm = free(grp(h, 0.45, -0.05, 0)); tube(worm, '#ff8fb0', [[0, 0.02, -0.17], [0.01, -0.04, -0.09], [0, 0.03, 0], [0.01, -0.04, 0.09], [0, 0.02, 0.17]], 0.04);
  const eyes = [-1, 1].map((s) => eye(h, 0.14, 0.06, s * 0.21, 0.095, 0.7, s));
  const wings = [-1, 1].map((s) => { const w = grp(b, -0.02, 0.06, s * 0.4); ball(w, DK, 0.22, -0.12, -0.06, 0, 1.35, 0.7, 0.35); return { w, s }; });
  const tail = grp(b, -0.38, 0.06, 0); bx(tail, DK, 0.4, 0.08, 0.24, -0.17, 0.08, 0).rotation.z = -0.45;
  const legs = [-1, 1].map((s) => ({ s, leg: link(B, '#ffb21e', 0.035), foot: ball(B, '#ffb21e', 0.09, 0, 0, 0, 1.5, 0.45, 1) }));
  const A = [-1.05, 0, 1.05].map((k) => k - PI / 2);
  const chicks = A.map((a, i) => { const g = free(grp(R, RING * cos(a), 0.36, -RING * sin(a))), q = grp(g); g.rotation.y = a; ball(q, ['#ffd84a', '#7fd8f0', '#a8e070'][i], 0.22, 0, 0.08, 0, 1, 1.08, 1);
    const es = [-1, 1].map((s) => eye(q, 0.15, 0.13, s * 0.11, 0.07, 1, 0.25 * s)), beak = grp(q, -0.02, 0.27, 0); beak.rotation.z = -0.5;
    add(beak, new THREE.CylinderGeometry(0.23, 0.05, 0.2, 4, 1, true), '#ffa51e', 0, 0.08, 0); add(beak, new THREE.CylinderGeometry(0.17, 0.05, 0.12, 4), '#c2203e', 0, 0.075, 0); return { g, q, es, beak, i }; });
  const T = 0.25; // one turn each, the same length; the fourth part is the whirl round the back
  return { G, tick(u) {
    const i = min(2, floor(u / T)), v = u - i * T, peck = env(v, 0.015, 0.075, 0.1, 0.155), go = i < 2 ? S(0.13, 0.27, v) : S(0.13, 0.49, v);
    const face = i < 2 ? L(A[i], A[i + 1], i < 2 ? S(0.14, 0.25, v) : 0) : L(A[2], A[0] + TAU, S(0.14, 0.49, v)), air = i < 2 ? hop(v, 0.14, 0.24) * 0.5 : hop(v, 0.15, 0.47);
    B.rotation.y = face; const y = 0.2 * air;
    b.position.y = 0.92 + y - 0.13 * peck; b.position.x = 0.02 * peck; b.rotation.z = 0.1 - 0.62 * peck; h.rotation.z = -0.22 * peck;
    for (const w of wings) w.w.rotation.x = -w.s * (0.25 * peck + 0.95 * air); tail.rotation.z = 0.25 * peck;
    for (const l of legs) { const foot = [0.04, 0.23 + y, l.s * 0.17]; place(l.leg, [0, b.position.y - 0.3, l.s * 0.14], foot); l.foot.position.set(foot[0] + 0.05, foot[1], foot[2]); }
    // the worm is in its beak on the way down and gone on the way up
    show(worm, v < 0.09 ? 1 : i < 2 ? S(0.19, 0.235, v) : S(0.36, 0.42, v));
    eyes.forEach((e) => e.shut(0));
    chicks.forEach((c) => { const w = frac(u - c.i * T), open = 1 - env(w, 0.075, 0.1, 0.24, 0.32), chew = env(w, 0.09, 0.11, 0.2, 0.26); c.beak.scale.set(L(0.3, 1, open), L(0.7, 1, open), 1); c.beak.children[1].visible = open > 0.4;
      const beg = open * Math.abs(sin(TAU * u * 4 + c.i)); c.q.position.y = 0.035 * beg - 0.03 * chew; c.q.scale.set(1 + 0.12 * chew, 1 - 0.1 * chew * (0.6 + 0.4 * sin(TAU * u * 14)), 1 + 0.12 * chew); c.es.forEach((e) => { e.q.position.y = 0.025 * open; e.shut(0.9 * chew); }); });
  } };
}
sketch('round-robin-kernel-sched--quick', robin, 1.16, 0.8, 0, 3);

// ==================== interrupts ====================

// The flip sign: old number on blue cards, new one on orange. Half and half is wrong.
function sign() {
  const { G, R } = stage(0.42);
  const FONT = { '1': ['0110', '0010', '0010', '0010', '0010', '0111'], '2': ['1110', '0001', '0001', '0110', '1000', '1111'], '9': ['0110', '1001', '1001', '0111', '0001', '0110'], '0': ['0110', '1001', '1001', '1001', '1001', '0110'] };
  const halfDigit = (p, n, top, c, z = 0.03) => { const g = grp(p, 0, 0, z), u = 0.115; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) if (FONT[n][r + (top ? 0 : 3)][k] === '1') bx(g, c, u + 0.004, u + 0.004, 0.02, (k - 1.5) * u, top ? (2.5 - r) * u : -(r + 0.5) * u, 0); return g; };
  const B = grp(R), h = 0.4, w = 0.6, SET = [['#2b55c4', '#fff6dc'], ['#ffab2e', '#3a1c08']];
  const frame = grp(B, 0, 1.14, 0);
  bx(frame, '#35d6c0', 1.41, 0.09, 0.2, 0, h + 0.05, 0); bx(frame, '#35d6c0', 1.41, 0.09, 0.2, 0, -h - 0.05, 0); for (const x of [-0.665, 0, 0.665]) bx(frame, '#35d6c0', 0.08, 0.84, 0.2, x, 0, 0);
  const cols = [-0.332, 0.332].map((x, i) => {
    const c = grp(frame, x, 0, 0), sides = [['1', '2'], ['9', '0']][i];
    const up = sides.map((n) => { const g = grp(c); const q = SET[sides.indexOf(n)]; bx(g, q[0], w, h, 0.03, 0, h / 2, 0); halfDigit(g, n, true, q[1]); return g; });
    const dn = sides.map((n) => { const g = grp(c); const q = SET[sides.indexOf(n)]; bx(g, q[0], w, h, 0.03, 0, -h / 2, 0); halfDigit(g, n, false, q[1]); return g; });
    const flap = grp(c, 0, 0, 0.06); 
    const front = sides.map((n, k) => { const g = grp(flap); bx(g, SET[k][0], w - 0.03, h - 0.02, 0.014, 0, h / 2, 0.007); halfDigit(g, n, true, SET[k][1], 0.022); return g; }), rear = sides.map((n, k) => { const g = grp(flap); g.rotation.x = PI; bx(g, SET[k][0], w - 0.03, h - 0.02, 0.014, 0, -h / 2, 0.007); halfDigit(g, n, false, SET[k][1], 0.022); return g; });
    return { up, dn, flap, front, rear, i };
  });
  const eyes = [-1, 1].map((s) => eye(frame, s * 0.22, h + 0.2, 0.02, 0.14, 0, 1));
  const posts = [-0.36, 0.36].map((x, i) => ({ x, i, a: link(B, '#b9c0cd', 0.06), b: link(B, '#b9c0cd', 0.06), k: ball(B, '#35d6c0', 0.1, 0, 0, 0), f: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.5, 1.3) }));
  const NO = badge(G), YES = badge(G); cross(NO.k, '#ff5a52', 1); tick(YES.k, '#6fdc6a', 1);
  return { G, tick(u) {
    // the same beat twice: 19 to 20, then 20 to 19. The tens turn first, the ones a moment later
    const back = u >= 0.5, v = u * 2 - (back ? 1 : 0), F = [S(0.02, 0.16, v), S(0.5, 0.64, v)], from = back ? 1 : 0, to = 1 - from;
    for (const c of cols) {
      const k = F[c.i], moving = k > 0.001 && k < 0.999;
      c.up.forEach((g, n) => (g.visible = n === (k > 0.001 ? to : from))); c.dn.forEach((g, n) => (g.visible = n === (k < 0.999 ? from : to)));
      c.flap.visible = moving; c.flap.rotation.x = PI * k; c.front.forEach((g, n) => (g.visible = n === from && k < 0.5)); c.rear.forEach((g, n) => (g.visible = n === to && k >= 0.5));
    }
    const caught = env(v, 0.13, 0.19, 0.48, 0.54), push = bump(v, 0, 0.2) + bump(v, 0.48, 0.68), shake = sin(TAU * v * 10) * env(v, 0.17, 0.2, 0.36, 0.44);
    NO.k.rotation.z = 0.12 * shake; at(NO, R, [0, 2.2, 0.05], 0.8 * pop(0.12, 0.54, v, 0.07)); at(YES, R, [0, 2.2, 0.05], 0.8 * pop(0.6, 1, v, 0.07));
    frame.position.set(0, 1.14 - 0.05 * push + 0.07 * hop(v, 0.66, 0.8), 0); frame.rotation.z = 0.035 * shake;
    for (const p of posts) { const ft = [p.x, 0.07, 0], top = [p.x, frame.position.y - h - 0.09, 0], knee = [p.x * 1.3, 0.4 - 0.04 * push, 0.05]; place(p.a, top, knee); place(p.b, knee, ft); p.k.position.set(...knee); p.f.position.set(...ft); }
    const lx = key(v, [[0, 0], [0.08, -0.05], [0.2, -0.05], [0.3, 0.05], [0.6, 0.05], [0.72, 0], [1, 0]]);
    eyes.forEach((e) => { e.q.position.set(lx, -0.05 * env(v, 0.02, 0.08, 0.6, 0.68), 0.083); e.shut(bump(v, 0.86, 0.94)); e.e.position.y = h + 0.2 - 0.1 * (1 - min(1, e.e.scale.y)); e.e.scale.x = 1 + 0.15 * caught; if (caught > 0) e.e.scale.y *= 1 + 0.15 * caught; });
  } };
}
sketch('arch-sign-kernel-arch--quick', sign, 1.38, 1.22, 0, 4.2);

// The shuttered ear: shut, with something knocking; open, it is in; shut again.
function ear() {
  const { G, R } = stage(0.5);
  const BR = '#e8b04a', BR2 = '#a9741f', AX = new THREE.Vector3(0.74, 0.02, 0.67).normalize(), HX = -0.3, HY = 1.14, HZ = -0.2;
  const head = grp(R, HX, HY, HZ), H = grp(head); H.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), AX);
  add(H, new THREE.CylinderGeometry(0.62, 0.12, 0.86, 28, 1, true), BR, 0.3, 0, 0).rotation.z = -PI / 2;
  add(H, new THREE.TorusGeometry(0.62, 0.055, 8, 32), BR2, 0.73, 0, 0).rotation.y = PI / 2;
  add(H, new THREE.CylinderGeometry(0.02, 0.4, 0.48, 20), '#5a3c10', 0.19, 0, 0).rotation.z = PI / 2;
  ball(H, BR2, 0.17, -0.13, 0, 0); tube(H, BR2, [[-0.16, 0, 0], [-0.35, -0.02, 0], [-0.43, 0.15, 0], [-0.34, 0.28, 0]], 0.07); ball(H, BR2, 0.11, -0.33, 0.29, 0);
  const lid = grp(H, 0.77, 0.64, 0); add(lid, new THREE.CylinderGeometry(0.65, 0.65, 0.08, 28), '#e0443a', 0, -0.64, 0).rotation.z = PI / 2; bx(lid, '#ffffff', 0.05, 0.2, 0.9, 0.05, -0.64, 0);
  ball(H, BR2, 0.09, 0.76, 0.66, 0);
  const eyes = [-1, 1].map((k) => eye(H, 0.06, 0.4, k * 0.17, 0.16, 1, 0)); // on the neck, looking the way the horn points
  const tri = [[0.45, 0.32], [-0.43, 0.24], [-0.02, -0.48]].map(([x, z]) => ({ x, z, leg: link(R, '#b9c0cd', 0.055), foot: ball(R, '#b9c0cd', 0.1, 0, 0, 0, 1.2, 0.6, 1.2) }));
  const hub = ball(R, '#b9c0cd', 0.15, 0, 0, 0), stem = link(R, '#b9c0cd', 0.08), Z = spark(R), EX = badge(G); bang(EX.k, '#ffe14a', 1);
  const KNOCK = [0.1, 0.22, 0.34];
  return { G, tick(u) {
    const shut = key(u, [[0, 1], [0.47, 1], [0.54, -0.08], [0.57, 0], [0.85, 0], [0.92, 1.03], [0.95, 1], [1, 1]]);
    lid.rotation.z = 2.2 * (1 - shut);
    const flinch = KNOCK.reduce((v, t) => v + bump(u, t - 0.01, t + 0.08), 0), start = env(u, 0.62, 0.65, 0.72, 0.84), leap = hop(u, 0.63, 0.76), clap = bump(u, 0.88, 0.98);
    head.position.set(HX - AX.x * (0.12 * flinch + 0.1 * start), HY - 0.03 * flinch - 0.04 * clap + 0.14 * leap, HZ - AX.z * (0.12 * flinch + 0.1 * start));
    head.rotation.set(0, 0, -0.05 * flinch + 0.12 * start); head.scale.setScalar(1 + 0.1 * leap);
    const hp = [HX - 0.05, 0.56 + 0.1 * leap, HZ]; hub.position.set(...hp);
    tri.forEach((t) => { const ft = [HX + t.x, 0.06 + 0.09 * leap, HZ + t.z]; place(t.leg, hp, ft); t.foot.position.set(...ft); });
    place(stem, hp, [head.position.x, head.position.y - 0.14, head.position.z]);
    eyes.forEach((e) => { e.shut(min(1, max(0, shut))); const w = 1 + 0.3 * start; e.e.scale.x = e.e.scale.z = w; e.e.scale.y *= w; });
    // the spark is there from the start: three knocks, then in the moment the lid is up. The next one turns up as the lid claps shut
    const hit = KNOCK.reduce((v, t) => v + bump(u, t - 0.055, t + 0.055), 0), hops = env(u, 0.4, 0.43, 0.52, 0.56) * Math.abs(sin(TAU * u * 9)), into = u > 0.75 ? 0 : S(0.545, 0.645, u);
    const Q = [L(1.32, 0.8, hit), 1.05 + 0.1 * hit + 0.13 * hops, L(-0.15, 0.25, hit)], M = [0.8, 1.3, 0.85], E = [HX + AX.x * 0.2, HY, HZ + AX.z * 0.2];
    Z.g.position.set(...L3(L3(Q, M, into), L3(M, E, into), into)); Z.k.rotation.z = 0.25 * sin(TAU * u * 5);
    show(Z.k, 1.25 * (u > 0.8 ? S(0.83, 0.92, u) : 1 - S(0.62, 0.65, u)) * (1 + 0.2 * flinch));
    EX.k.rotation.z = 0.12; at(EX, R, [-0.95, 1.98, 0], 0.85 * pop(0.62, 0.86, u, 0.05));
  } };
}
sketch('arch-shutter-kernel-arch--quick', ear, 1.52, 1.34, 0, 3.4);

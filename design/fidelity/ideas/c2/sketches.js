// Set c2: simpler critters for userspace, kernel, kernel entry and virtual file system. One body, one small trait. x runs across, +z is toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eased path through keys [u, value or [x,y,z]] */
const kf = (u, keys) => { let i = 0; while (i < keys.length - 2 && u >= keys[i + 1][0]) i++; const [a, va] = keys[i], [b, vb] = keys[i + 1], k = S(a, b, u); return Array.isArray(va) ? va.map((v, j) => L(v, vb[j], k)) : L(va, vb, k); };
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const pop = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o; };
const C = (c) => new THREE.Color(c);
const loose = (g) => { g.userData.detached = true; return g; };
const stage = (yaw = -0.4) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return [G, R]; };
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0); const q = ball(e, INK, r * 0.52, 0, 0, r * 0.66); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.55, dy * r * 0.55, r * 0.68); return e; };
/** an eye that looks along +x */
const sideEye = (p, x, y, z, r) => { const w = grp(p, x, y, z); w.rotation.y = Math.PI / 2; return eye(w, 0, 0, 0, r); };
const leaves = (p) => ['#e8943a', '#d8b848', '#c8603a'].map((c) => { const g = loose(grp(p)); ball(g, c, 0.09, 0, 0, 0, 1.4, 0.3, 0.9); rod(g, c, [-0.1, 0, 0], [-0.19, 0, 0], 0.012); return g; });
const blow = (ls, u, a, b, x0, x1, ys) => ls.forEach((g, i) => { const k = S(a + 0.025 * i, b + 0.025 * i, u); g.position.set(L(x0, x1, k), ys[i] + 0.12 * sin(k * 9 + i), 0.45 - 0.2 * i); g.rotation.set(k * 7, k * 4, k * 9 + i); pop(g, sin(Math.PI * k) * 1.3); });

// ================= userspace: the umbrella on one boot, a small flame under it
function umbrella() {
  const [G, R] = stage(-0.25);
  const U = loose(grp(R)), Boot = grp(U), Up = grp(U, 0, 0.2, 0);
  bx(Boot, '#8a4a2a', 0.22, 0.2, 0.24, -0.02, 0.14, 0); ball(Boot, '#8a4a2a', 0.14, 0.11, 0.09, 0, 1.25, 0.75, 0.9); bx(Boot, '#2a1c18', 0.42, 0.05, 0.27, 0.04, 0.025, 0);
  rod(Up, '#d8a84a', [0, 0, 0], [0, 1.14, 0], 0.035);
  const lantern = grp(Up, 0, 0.3, 0.03); ring(lantern, '#d8a84a', 0.09, 0.025, 0, -0.01, 0).rotation.x = Math.PI / 2;
  const fl = grp(lantern); ball(fl, '#ff9a2a', 0.13, 0, 0.11, 0, 1, 1.4, 1); ball(fl, '#fff08a', 0.075, 0, 0.09, 0.08, 1, 1.3, 1);
  const Can = grp(Up, 0, 1.0, 0);
  for (let i = 0; i < 8; i++) { add(Can, new THREE.ConeGeometry(0.66, 0.42, 3, 1, true, i * TAU / 8, TAU / 8), i % 2 ? '#f4ead0' : '#e8486a'); ball(Can, '#d8a84a', 0.03, sin(i * TAU / 8) * 0.66, -0.21, cos(i * TAU / 8) * 0.66); }
  ball(Can, '#d8a84a', 0.06, 0, 0.24, 0);
  const lv = leaves(R);
  return { G, tick(u) {
    const open = S(0.34, 0.39, u) * (1 - S(0.62, 0.7, u)), gust = env(u, 0.32, 0.38, 0.52, 0.6);
    const X = kf(u, [[0, -0.45], [0.02, -0.45], [0.3, 0.32], [0.68, 0.32], [0.94, -0.45], [1, -0.45]]);
    let hop = 0; for (const a of [0.02, 0.115, 0.21, 0.7, 0.782, 0.864]) hop += bump(u, a, a + 0.085);
    const yaw = Math.PI * (S(0.62, 0.69, u) - S(0.93, 1, u));
    const br = sin(u * TAU * 7);
    U.position.set(X, 0.3 * hop, 0); U.rotation.y = -yaw; Boot.rotation.z = -0.22 * hop;
    Up.scale.set(1, 1 - 0.07 * bump(u, 0.29, 0.34) + 0.015 * br, 1);
    Up.rotation.z = -0.12 * hop + 0.04 * br - 0.3 * gust + 0.08 * bump(u, 0.54, 0.62);
    const over = 0.2 * bump(u, 0.38, 0.44);
    Can.scale.set(L(0.38, 1, open) + over, L(1.5, 1, open) - over * 0.6, L(0.38, 1, open) + over);
    Can.position.y = L(0.9, 1.06, open); Can.rotation.y = 0.2 + 0.6 * S(0.34, 0.48, u) - 0.6 * S(0.62, 0.72, u);
    fl.scale.setScalar(1 + 0.1 * sin(u * TAU * 19) - 0.25 * gust * (1 - open) + 0.4 * env(u, 0.46, 0.52, 0.6, 0.68));
    fl.rotation.z = 0.35 * gust * (1 - open) + 0.1 * sin(u * TAU * 11);
    blow(lv, u, 0.27, 0.55, -1.5, 1.5, [1.0, 0.55, 1.35]);
  } };
}
sketch('hangup-umbrella-userspace--simple', umbrella, 1.14, 0.85, 0, 7);

// ================= userspace: the glove that still points
function pointer() {
  const [G, R] = stage(-0.3), SH = '#17122a';
  const chalk = loose(grp(R, 0.78, 0.012, 0.05)); for (const z of [-0.22, 0.22]) bx(chalk, PALE, 0.5, 0.02, 0.05, 0, 0, z); for (const x of [-0.25, 0.25]) bx(chalk, PALE, 0.05, 0.02, 0.44, x, 0, 0);
  const W = loose(grp(R));
  const feet = [-0.15, 0.15].map((z) => { const f = grp(W, 0, 0.07, z); ball(f, SH, 0.13, 0.05, 0, 0, 1.35, 0.6, 0.9); return f; });
  const legs = feet.map(() => link(W, SH, 0.04));
  const hip = ball(W, SH, 0.13, 0, 0.35, 0);
  const N = 7, segs = Array.from({ length: N }, () => link(W, SH, 0.085)), joints = Array.from({ length: N + 1 }, () => ball(W, SH, 0.085, 0, 0, 0));
  const head = grp(W); const barb = add(head, new THREE.ConeGeometry(0.25, 0.27, 3), SH, -0.03, 0, 0); barb.rotation.z = -Math.PI / 2; barb.scale.z = 0.45;
  const hand = grp(head, 0.18, 0, 0); ball(hand, '#ffffff', 0.17, 0, 0, 0, 1, 1, 0.8); rod(hand, '#ffffff', [0.08, 0.02, 0], [0.45, 0.02, 0], 0.068); ball(hand, '#ffffff', 0.068, 0.45, 0.02, 0);
  for (const y of [-0.06, -0.14]) ball(hand, '#dcdce8', 0.072, 0.1 + y * 0.3, y, 0.03); ball(hand, '#ffffff', 0.062, 0.02, 0.15, 0.02, 1, 1.35, 1); ring(hand, '#c8c8d8', 0.11, 0.03, -0.14, 0, 0).rotation.y = Math.PI / 2;
  const dust = loose(grp(R, 0.82, 0.06, 0.1)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(dust, PALE, 0.045, cos(a) * 0.2, 0, sin(a) * 0.17); }
  return { G, tick(u) {
    const X = kf(u, [[0, -0.6], [0.02, -0.6], [0.24, 0.02], [0.72, 0.02], [0.94, -0.6], [1, -0.6]]);
    const walk = env(u, 0.01, 0.04, 0.21, 0.25) + env(u, 0.73, 0.76, 0.91, 0.95), step = sin(u * TAU * 20) * walk;
    const yaw = Math.PI * (S(0.66, 0.73, u) - S(0.93, 1, u));
    const tap = bump(u, 0.29, 0.37) + bump(u, 0.37, 0.45) + bump(u, 0.57, 0.66);
    const lift = env(u, 0.25, 0.29, 0.29, 0.33) + env(u, 0.53, 0.57, 0.57, 0.61);
    const puzzle = env(u, 0.45, 0.49, 0.53, 0.57);
    const br = sin(u * TAU * 6);
    W.position.set(X, 0, 0); W.rotation.y = -yaw;
    feet.forEach((f, i) => { const s = i ? step : -step; f.position.x = 0.12 * s; f.position.y = 0.075 + 0.12 * max(0, s); });
    const by = 0.34 + 0.05 * Math.abs(step) + 0.01 * br;
    hip.position.y = by; legs.forEach((l, i) => place(l, [0, by, 0], [feet[i].position.x, feet[i].position.y, feet[i].position.z]));
    // the glove: carried high and forward; dives to the square; cocks itself in doubt
    const hx = 0.28 + 0.1 * tap + 0.02 * step - 0.2 * puzzle, hy = 1.12 + 0.05 * br + 0.22 * lift - 0.66 * tap + 0.2 * puzzle;
    const p0 = [0, by, 0], p1 = [-0.5 + 0.1 * tap - 0.12 * step, 1.15 + 0.1 * puzzle, 0], p2 = [-0.05 + 0.15 * tap, hy + 0.3 - 0.05 * tap, 0], p3 = [hx, hy, 0];
    const at = (t) => [0, 1, 2].map((i) => (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i]);
    for (let i = 0; i <= N; i++) { joints[i].position.set(...at(i / N)); if (i < N) place(segs[i], at(i / N), at((i + 1) / N)); }
    head.position.set(hx, hy, 0); head.rotation.z = -0.35 - 0.9 * tap + 1.5 * puzzle; head.rotation.x = 0.7 * puzzle * sin(u * TAU * 16);
    pop(dust, max(bump(u, 0.325, 0.385), bump(u, 0.405, 0.465), bump(u, 0.61, 0.68)) * 1.25);
  } };
}
sketch('dangling-shadow-userspace--simple', pointer, 1.15, 0.78, 0, 7);

// ================= kernel: the stone sleeper, woken only by its own bell
function sleeper() {
  const [G, R] = stage(-0.0), ST = '#9aa3b8', ST2 = '#6d7690', ST3 = '#c3cadb';
  R.rotation.y = 0.35;
  bx(R, ST2, 0.95, 0.16, 0.7, 0, 0.08, 0); bx(R, ST, 0.7, 0.12, 0.55, 0, 0.22, 0);
  const post = loose(grp(R)); rod(post, ST, [0, -0.22, 0], [0, 0.22, 0], 0.23, 0.2);
  const head = loose(grp(R)); bx(head, ST, 0.98, 0.72, 0.56, 0, 0, 0); bx(head, ST2, 1.08, 0.09, 0.64, 0, -0.39, 0);
  const eyes = [-0.23, 0.23].map((x) => {
    const shut = grp(head, x, 0.1, 0.3); tube(shut, INK, [[-0.15, 0.04, 0], [0, -0.06, 0.01], [0.15, 0.04, 0]], 0.03);
    const open = grp(head, x, 0.1, 0.29); bx(open, '#ffe27a', 0.32, 0.27, 0.03, 0, 0, 0); const q = bx(open, INK, 0.11, 0.12, 0.03, 0, 0, 0.025); return { shut, open, q };
  });
  const mouth = bx(head, INK, 0.34, 0.05, 0.04, 0, -0.19, 0.285);
  const cap = loose(grp(R)); rod(cap, ST2, [0, -0.1, 0], [0, 0.12, 0], 0.72, 0.3); rod(cap, ST3, [0, -0.14, 0], [0, -0.1, 0], 0.74); rod(cap, ST, [0, 0.12, 0], [0, 0.2, 0], 0.16); ball(cap, ST3, 0.12, 0, 0.25, 0);
  const bell = grp(cap, 0.66, -0.12, 0.15); rod(bell, ST2, [0, 0, 0], [0, -0.13, 0], 0.02); rod(bell, '#ffd84a', [0, -0.37, 0], [0, -0.11, 0], 0.17, 0.06); ball(bell, '#ffd84a', 0.065, 0, -0.11, 0); ball(bell, '#a86a2a', 0.055, 0, -0.39, 0);
  const rings = [0, 1].map((i) => loose(ring(R, '#fff2a0', 0.25 + 0.11 * i, 0.022, 0.66, 1.2, 0.2)));
  const pebbles = [[0.04, [-1.3, 1.6, 0.3], [-0.55, 1.62, 0.3], [-1.05, 0.09, 0.6]], [0.19, [1.35, 1.3, 0.3], [0.56, 1.15, 0.32], [1.1, 0.09, 0.55]], [0.34, [-1.15, 1.95, 0.2], [-0.2, 1.86, 0.25], [-0.62, 0.09, 0.8]]].map(([t, a, b, c]) => { const g = loose(grp(R)); add(g, new THREE.DodecahedronGeometry(0.11), '#b59a80'); return { g, t, a, b, c }; });
  return { G, tick(u) {
    const wake = S(0.56, 0.61, u) * (1 - S(0.82, 0.87, u)), stretch = env(u, 0.66, 0.71, 0.76, 0.81), br = sin(u * TAU * 4) * (1 - wake);
    const knock = pebbles.reduce((a, c) => a + bump(u, c.t + 0.07, c.t + 0.13), 0);
    post.position.set(0, 0.49 + 0.05 * stretch, 0); post.scale.set(1 - 0.12 * stretch, 1 + 0.45 * stretch, 1);
    head.position.set(0, 1.1 + 0.02 * br + 0.16 * stretch - 0.04 * bump(u, 0.54, 0.58), 0); head.rotation.z = 0.07 * (1 - wake) + 0.02 * knock; head.scale.set(1 + 0.02 * br, 1 + 0.035 * br + 0.07 * stretch, 1);
    cap.position.set(0, 1.56 + 0.05 * br + 0.2 * wake * 0.4 + 0.3 * stretch, 0); cap.rotation.z = 0.07 * (1 - wake) - 0.05 * knock;
    const ringing = env(u, 0.48, 0.5, 0.62, 0.68);
    bell.rotation.z = 0.75 * ringing * sin(u * TAU * 30) + 0.04 * sin(u * TAU * 4);
    rings.forEach((r, i) => pop(r, env(u, 0.49 + 0.03 * i, 0.53 + 0.03 * i, 0.6, 0.65)));
    const look = env(u, 0.61, 0.64, 0.66, 0.69);
    eyes.forEach(({ shut, open, q }) => { pop(shut, 1 - S(0, 0.6, wake)); open.visible = wake > 0.05; open.scale.set(S(0, 0.5, wake) + 1e-3, wake * blink(u, 8, 0.645, 0.79) + 1e-3, S(0, 0.5, wake) + 1e-3); q.position.set(0.085 * look, -0.02, 0.025); });
    mouth.scale.set(1 - 0.5 * stretch, 1 + 5 * stretch, 1);
    pebbles.forEach((c) => { const fly = S(c.t, c.t + 0.09, u), after = S(c.t + 0.09, c.t + 0.19, u); let p = L3(c.a, c.b, fly); p[1] += 0.2 * sin(Math.PI * fly); p = L3(p, c.c, after); p[1] += 0.35 * sin(Math.PI * after); c.g.position.set(...p); c.g.rotation.set(u * 30, u * 17, 0); pop(c.g, env(u, c.t, c.t + 0.03, 0.9, 0.95)); });
  } };
}
sketch('stone-sleeper-kernel--simple', sleeper, 1.28, 1.02, 0, 8);

// ================= kernel: a blue walker that changes a bad leg without stopping
function walker() {
  const [G, R] = stage(-0.0), FR = '#7fd6e8', RUST = '#b5652a', NEW = '#7dff5a';
  R.rotation.y = 0.45;
  const slats = Array.from({ length: 9 }, () => loose(bx(R, '#6a4a4a', 0.07, 0.03, 0.9, 0, 0.0, 0)));
  const body = grp(R); bx(body, FR, 1.1, 0.34, 0.6, 0, 0.1, 0); ball(body, FR, 0.3, -0.5, 0.1, 0, 0.6, 0.6, 1); ball(body, '#ffd84a', 0.26, 0.56, 0.16, 0, 0.7, 1, 1);
  const face = grp(body, 0.62, 0.19, 0.1); face.rotation.y = 0.6; const lamp = eye(face, 0, 0, 0.1, 0.15);
  const H = 0.82;
  const leg = (col) => { const g = loose(grp(R)); return { g, a: own(link(g, col, 0.07)), b: own(link(g, col, 0.058)), k: own(ball(g, col, 0.09, 0, 0, 0)), h: own(ball(g, col, 0.095, 0, 0, 0)), f: own(ball(g, col, 0.12, 0, 0, 0, 1.4, 0.55, 1.1)) }; };
  const all = (l) => [l.a, l.b, l.k, l.h, l.f];
  const setLeg = (l, hip, knee, foot) => { place(l.a, hip, knee); place(l.b, knee, foot); l.k.position.set(...knee); l.h.position.set(...hip); l.f.position.set(...foot); };
  const size = (l, s) => { l.a.scale.x = l.a.scale.z = l.b.scale.x = l.b.scale.z = max(0.001, s); l.k.scale.setScalar(max(0.001, s)); l.h.scale.setScalar(max(0.001, s)); l.f.scale.set(1.4, 0.55, 1.1).multiplyScalar(max(0.001, s)); l.g.visible = s > 0.02; };
  const paint = (l, c) => all(l).forEach((o) => o.material.color.copy(c));
  const others = [{ x: -0.4, z: 0.34, ph: 0.5 }, { x: 0.4, z: -0.34, ph: 0.5 }, { x: -0.4, z: -0.34, ph: 0 }].map((c) => ({ ...c, l: leg(FR) }));
  const old = leg(RUST), neu = leg(NEW);
  const STRIDE = 0.5, N = 5, DUTY = 0.62, SL = STRIDE * N / 8;
  const foot = (d, ph) => { const c = d / STRIDE + ph, f = c - floor(c); if (f < DUTY) return [STRIDE * (DUTY / 2 - f), 0]; const k = (f - DUTY) / (1 - DUTY); return [STRIDE * DUTY * (k - 0.5), 0.17 * sin(Math.PI * k)]; };
  const pose = (hx, hy, z, d, ph) => { const [fx, fy] = foot(d, ph), hip = [hx, hy, z], ft = [hx + 0.08 + fx, 0.08 + fy, z + Math.sign(z) * 0.09], mid = L3(hip, ft, 0.5); return [hip, [mid[0] - 0.22, mid[1] + 0.05, mid[2]], ft]; };
  return { G, tick(u) {
    const d = u * STRIDE * N, bob = 0.03 * sin(u * TAU * 2 * N), limp = (1 - S(0.5, 0.6, u)) + S(0.9, 0.99, u);
    slats.forEach((s, i) => { const x = ((i * SL - d) % (9 * SL) + 9 * SL) % (9 * SL) - 4.5 * SL; s.position.x = x; pop(s, min(1, max(0, (1.2 - Math.abs(x)) * 5))); });
    const sag = 0.07 * limp * max(0, sin(u * TAU * N)), lean = bump(u, 0.46, 0.64);
    body.position.set(0.06 * lean, H + bob - sag, 0); body.rotation.z = -0.08 * limp + 0.07 * lean;
    others.forEach((o) => setLeg(o.l, ...pose(o.x + body.position.x, body.position.y, o.z, d, o.ph)));
    const run = pose(0.4 + body.position.x, body.position.y, 0.34, d, 0);
    const unf = S(0.24, 0.45, u), take = S(0.47, 0.6, u), by = body.position.y;
    const fold = [[-0.25, by + 0.27, 0.12], [0.2, by + 0.55, 0.12], [-0.45, by + 0.36, 0.12]];
    const beside = [[0.6, by, 0.5], [0.6, 0.58, 0.54], [0.86, 0.09, 0.57]];
    const np = [0, 1, 2].map((i) => { const p = L3(fold[i], beside[i], unf); p[1] += (i ? 0.45 : 0.1) * sin(Math.PI * unf); return L3(p, run[i], take); });
    const drop = S(0.56, 0.68, u);
    const lying = [[-0.35, 0.12, 0.6], [-0.66, 0.42, 0.66], [-1.0, 0.12, 0.6]];
    const op = [0, 1, 2].map((i) => { const p = L3(run[i], lying[i], drop); p[0] -= 2.5 * max(0, u - 0.68); return p; });
    const gone = 1 - S(0.75, 0.815, u), mid = [-0.68 - 2.5 * max(0, u - 0.68), 0.12, 0.62];
    const sm = u > 0.7 ? op.map((q) => L3(mid, q, gone)) : op;
    if (u < 0.82) { setLeg(old, ...sm); paint(old, C(RUST)); size(old, gone); setLeg(neu, ...np); paint(neu, C(NEW)); size(neu, 1); }
    else { setLeg(old, ...run); paint(old, C(NEW).lerp(C(RUST), S(0.82, 0.97, u))); size(old, 1); setLeg(neu, ...fold); size(neu, S(0.84, 0.94, u)); paint(neu, C(NEW)); }
    const look = env(u, 0.14, 0.22, 0.5, 0.58), back = env(u, 0.66, 0.71, 0.8, 0.86);
    lamp.scale.y = blink(u, 6, 0.08, 0.73); lamp.userData.look(0.3 * look - 0.9 * back, -0.8 * look - 0.3 * back);
    face.rotation.y = 0.6 + 0.3 * look - 0.3 * back; face.position.y = 0.19 - 0.04 * look;
  } };
}
sketch('patch-walker-kernel--simple', walker, 1.2, 0.75, 0, 6);

// ================= kernel: the quick mask and its slow sack
function porter() {
  const [G, R] = stage(), CL = '#5b3fa8', SK = '#c9a46a', SK2 = '#8d6a3c', T = 8;
  R.rotation.y = 0.1;
  const sack = loose(grp(R)), belly = grp(sack, 0, 0.53, 0);
  ball(belly, SK, 0.58, 0, 0, 0, 1.05, 0.88, 0.85); for (const [x, y, c] of [[-0.34, -0.14, '#a96f5a'], [0.3, -0.24, '#6f8a5a'], [0.36, 0.16, '#7a6aa0']]) { const p = bx(belly, c, 0.2, 0.18, 0.05, x, y, 0.47 - x * x * 0.2); p.rotation.z = x; }
  rod(belly, SK2, [0, 0.43, 0], [0, 0.55, 0], 0.37, 0.33); const hole = bx(belly, '#2a1a10', 0.42, 0.02, 0.3, 0, 0.555, 0);
  const eyes = [-0.17, 0.17].map((x) => eye(belly, x, 0.06, 0.46, 0.13));
  const lids = [-0.17, 0.17].map((x) => { const g = grp(belly, x, 0.06, 0.55); ball(g, SK, 0.15, 0, 0, -0.04, 1, 1, 0.55); tube(g, INK, [[-0.11, 0.02, 0.06], [0, -0.04, 0.075], [0.11, 0.02, 0.06]], 0.022); return g; });
  const feet = [-0.3, 0.3].map((x) => ball(sack, SK2, 0.16, x, 0.09, 0.22, 1.25, 0.55, 1.15));
  const top = loose(grp(R)); rod(top, CL, [0, -0.02, 0], [0, 0.44, 0], 0.33, 0.14);
  const mask = grp(top, 0, 0.62, 0); for (const [c, r, z, d] of [['#f0533f', 0.38, 0.03, 0.18], ['#ffd84a', 0.29, 0.13, 0.03], ['#c23a2c', 0.22, 0.145, 0.03]]) add(mask, new THREE.CylinderGeometry(r, r, d, 4), c, 0, 0, z).rotation.x = Math.PI / 2;
  const me = [-0.085, 0.085].map((x) => { const e = ball(mask, '#ffffff', 0.07, x, 0, 0.17, 0.9, 1.3, 0.6); ball(e, INK, 0.038, 0, 0, 0.05); return e; });
  const hands = [-1, 1].map((k) => { const g = grp(top, k * 0.3, 0.2, 0.1); ball(g, '#f0533f', 0.085, k * 0.08, -0.04, 0); rod(g, '#f0533f', [0, 0.04, 0], [k * 0.08, -0.04, 0], 0.035); return { g, k }; });
  const orb = loose(grp(R)); ball(orb, '#6dfce0', 0.17, 0, 0, 0); ball(orb, '#eafffb', 0.06, 0.06, 0.07, 0.13);
  return { G, tick(u) {
    const t = u * T, br = sin(TAU * t * 4 / T);
    const sx = kf(t, [[0, 0], [4.0, 0], [5.3, -0.5], [5.6, -0.5], [7.0, 0], [8, 0]]);
    const rolling = env(t, 3.9, 4.1, 5.15, 5.35) + env(t, 5.55, 5.75, 6.85, 7.05), wad = sin(t * 9) * rolling;
    const gulp = bump(t, 2.75, 3.2), awake = env(t, 3.4, 3.65, 7.2, 7.5);
    sack.position.set(sx, 0, 0); belly.position.y = 0.53 + 0.012 * br + 0.06 * Math.abs(wad); belly.rotation.z = 0.17 * wad;
    belly.scale.set(1 + 0.1 * gulp + 0.015 * br, 1 - 0.12 * gulp + 0.02 * br, 1);
    feet.forEach((f, i) => { f.position.y = 0.09 + 0.15 * max(0, i ? wad : -wad); });
    hole.scale.set(1, 1 + 4 * env(t, 2.35, 2.6, 2.95, 3.2), 1);
    lids.forEach((l) => pop(l, 1 - awake)); eyes.forEach((e) => { e.userData.look(-0.8 * env(t, 3.9, 4.1, 5.1, 5.3) + 0.8 * env(t, 5.6, 5.8, 6.8, 7.0), 0.5 * env(t, 3.55, 3.75, 3.85, 4.05)); e.scale.y = blink(u, T, 3.9, 6.3); });
    const home = [sx, 1.02 + 0.012 * br + 0.06 * Math.abs(wad), 0], grab = [1.05, 0.0, 0.28];
    const leg = (a, b, h, t0, t1) => { const k = S(t0, t1, t), p = L3(a, b, k); p[1] += h * sin(Math.PI * k); return p; };
    let tp = home; if (t >= 1.2) tp = leg(home, grab, 0.65, 1.2, 1.65); if (t >= 2.0) tp = leg(grab, home, 0.75, 2.0, 2.55);
    const squash = bump(t, 1.0, 1.25) + bump(t, 1.6, 1.85) + bump(t, 2.5, 2.75);
    top.position.set(...tp); top.scale.set(1 + 0.1 * squash, 1 - 0.18 * squash, 1); top.rotation.z = -0.35 * env(t, 1.2, 1.4, 1.5, 1.65) + 0.25 * env(t, 1.65, 1.8, 1.9, 2.05) + 0.03 * br - 0.1 * wad;
    mask.rotation.y = 0.6 * env(t, 0.8, 1.0, 1.55, 1.75) + 0.25 * sin(TAU * t * 2 / T) * S(3.2, 3.6, t) * (1 - S(7.6, 8, t));
    mask.position.y = 0.62 + 0.012 * br + 0.07 * bump(t, 0.9, 1.15);
    me.forEach((e) => e.scale.set(0.9 * (1 + 0.4 * env(t, 0.75, 0.95, 1.1, 1.3)), 0.8 * blink(u, T, 0.4, 3.4, 6.0, 7.6) * (1 + 0.5 * env(t, 0.75, 0.95, 1.1, 1.3)), 0.6));
    const hold = env(t, 1.65, 1.85, 2.65, 2.85);
    hands.forEach(({ g, k }) => { g.rotation.z = k * (-0.1 + 0.3 * hold); g.position.set(k * 0.3 - k * 0.12 * hold, 0.2 - 0.04 * hold, 0.1 + 0.22 * hold); });
    // the marble rolls in, is picked up, held, and dropped down the neck
    let op = [L(1.6, 1.05, S(0.3, 1.0, t)), 0.17, 0.6];
    op = L3(op, [tp[0], tp[1] + 0.14, tp[2] + 0.52], S(1.65, 1.95, t));
    if (t > 2.6) op = L3([home[0], home[1] + 0.14, 0.52], [sx, 1.0, 0.0], S(2.65, 3.0, t)), op[1] += 0.55 * sin(Math.PI * S(2.65, 3.0, t));
    orb.position.set(...op); orb.rotation.z = -6 * S(0.3, 1.0, t); pop(orb, S(0.3, 0.5, t) * (1 - S(2.9, 3.05, t)));
  } };
}
sketch('two-part-porter-kernel--simple', porter, 1.36, 0.96, 0, 8);

// ================= kernel entry: the inspector and its card
function inspector() {
  const [G, R] = stage(-0.15), ROBE = '#2f8f9d';
  const desk = loose(grp(R, 0.5, 0, 0.1)); rod(desk, '#8a6248', [0, 0, 0], [0, 0.45, 0], 0.07); bx(desk, '#a87a52', 0.62, 0.07, 0.45, 0, 0.47, 0); bx(desk, '#8a6248', 0.34, 0.05, 0.34, 0, 0.025, 0);
  const card = loose(grp(R, 0.5, 0.85, 0.12)); bx(card, '#fffdf2', 0.6, 0.68, 0.05, 0, 0, 0);
  const cup = grp(card, 0, 0, 0.04); bx(cup, '#2f7fe0', 0.27, 0.26, 0.03, -0.04, -0.04, 0); ring(cup, '#2f7fe0', 0.095, 0.03, 0.12, -0.04, 0); for (const x of [-0.11, 0.03]) rod(cup, '#2f7fe0', [x, 0.14, 0], [x + 0.04, 0.26, 0], 0.024);
  const back = grp(card, 0, 0, -0.04); back.rotation.y = Math.PI; ball(back, INK, 0.2, 0, -0.07, 0, 1, 1, 0.18); rod(back, INK, [0.09, 0.09, 0], [0.17, 0.2, 0], 0.045); ball(back, '#ff5a3a', 0.08, 0.2, 0.25, 0, 1, 1, 0.3);
  const insp = loose(grp(R, -0.42, 0, 0.1)); rod(insp, ROBE, [0, 0, 0], [0, 1.15, 0], 0.36, 0.12);
  const head = grp(insp, 0, 1.4, 0); const face = own(ball(head, '#f6f3ff', 0.29, 0, 0, 0, 1, 1.1, 0.8));
  const ie = [-0.1, 0.11].map((x) => ball(head, INK, 0.048, x, 0.03, 0.23, 1, 1, 0.5)); ring(head, '#ffd84a', 0.1, 0.02, 0.11, 0.03, 0.25); const mo = bx(head, INK, 0.11, 0.03, 0.03, 0, -0.15, 0.21);
  rod(head, INK, [0, 0.27, 0], [0, 0.46, 0], 0.2, 0.18); rod(head, INK, [0, 0.27, 0], [0, 0.31, 0], 0.33);
  const arm = loose(grp(R)), i1 = link(arm, '#f6f3ff', 0.04), stamp = grp(arm); ball(stamp, '#f6f3ff', 0.085, 0, 0, 0); rod(stamp, '#a8402c', [0, 0, 0], [0, -0.14, 0], 0.05); rod(stamp, '#e0483c', [0, -0.13, 0], [0, -0.22, 0], 0.13);
  const boom = loose(grp(R, 0.45, 1.1, 0.4)); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; ball(boom, i % 2 ? '#ff9a3a' : '#ffd84a', 0.19, cos(a) * 0.34, sin(a) * 0.28, 0); } ball(boom, '#fff6d0', 0.32, 0, 0, 0.05);
  const smoke = [0, 1, 2, 3].map(() => loose(ball(R, '#8a8498', 0.17, 0, 0, 0)));
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const read = env(u, 0.04, 0.1, 0.19, 0.25), nod = bump(u, 0.13, 0.19), away = env(u, 0.23, 0.3, 0.56, 0.6);
    const hurt = env(u, 0.555, 0.6, 0.72, 0.8), soot = env(u, 0.57, 0.6, 0.77, 0.85), jump = bump(u, 0.565, 0.67);
    face.material.color.copy(C('#f6f3ff')).lerp(C('#6a6478'), soot);
    insp.rotation.z = -0.2 * read + 0.1 * away + 0.34 * hurt + 0.02 * br; insp.position.set(-0.42 - 0.26 * hurt, 0.26 * jump, 0.1);
    head.rotation.y = 0.65 * read - 0.95 * away + 0.3 * hurt; head.rotation.z = -0.22 * nod - 0.1 * away * sin(u * TAU * 7); head.position.y = 1.4 + 0.012 * br + 0.03 * away * Math.abs(sin(u * TAU * 7));
    ie.forEach((e) => e.scale.set(1 + 0.9 * hurt, max(0.12, (1 - 0.85 * away * (1 - hurt))) * (1 + 0.9 * hurt) * blink(u, 9, 0.02, 0.9), 0.5)); mo.scale.set(1 - 0.35 * hurt - 0.4 * away, 1 + 4 * hurt + 1.6 * away * (1 - hurt), 1);
    const flip = S(0.33, 0.43, u) - S(0.84, 0.93, u);
    card.rotation.y = Math.PI * flip; card.position.y = 0.85 + 0.18 * sin(Math.PI * flip) ** 2;
    const rest = [-0.86, 0.8, 0.4];
    let hp = [rest[0], rest[1] + 0.015 * br, rest[2]];
    hp = L3(hp, [0.42, 1.68, 0.2], env(u, 0.42, 0.5, 0.515, 0.55)); hp = L3(hp, [0.48, 1.41, 0.14], env(u, 0.515, 0.555, 0.565, 0.6)); hp = L3(hp, [-1.15, 1.45, 0.4], hurt);
    place(i1, [insp.position.x - 0.12, 0.98 + insp.position.y, 0.3], [hp[0], hp[1], hp[2]]); stamp.position.set(...hp);
    pop(boom, env(u, 0.553, 0.585, 0.61, 0.67) * 1.15); boom.rotation.z = u * 8;
    smoke.forEach((s, i) => { const k = S(0.6 + 0.02 * i, 0.82 + 0.02 * i, u); s.position.set(0.4 + 0.24 * (i - 1.5) - 0.2 * k, 1.1 + 0.8 * k, 0.4); pop(s, sin(Math.PI * k)); });
  } };
}
sketch('card-swapper-kernel-entry--simple', inspector, 1.34, 1.1, 0, 7);

// ================= kernel entry: the post with two faces, walking
function post() {
  const [G, R] = stage(), A = '#e0483c', B = '#f4eee0';
  R.rotation.y = 0.15;
  const P = loose(grp(R));
  const feet = [-0.26, 0.26].map((x) => ball(P, '#4b5568', 0.17, x, 0.09, 0.1, 1.2, 0.55, 1.3));
  const body = grp(P); for (let i = 0; i < 5; i++) rod(body, i % 2 ? B : A, [0, 0.2 + i * 0.13, 0], [0, 0.2 + (i + 1) * 0.13, 0], 0.15); ball(body, '#4b5568', 0.19, 0, 0.21, 0, 1, 0.7, 1);
  const legs = [0, 1].map(() => link(P, '#4b5568', 0.06));
  const head = grp(body, 0, 1.3, 0), drum = grp(head); rod(drum, '#8fa0c8', [0, -0.46, 0], [0, 0.46, 0], 0.56); rod(drum, '#ffd84a', [0, 0.46, 0], [0, 0.54, 0], 0.6); rod(drum, '#ffd84a', [0, -0.54, 0], [0, -0.46, 0], 0.6); ball(drum, '#ffd84a', 0.11, 0, 0.6, 0); rod(head, '#8a2a24', [0, -0.5, 0], [0, -0.46, 0], 0.2);
  const fa = grp(drum, 0, 0, 0.56); bx(fa, '#c9d2ea', 0.54, 0.44, 0.05, 0, 0.03, 0); bx(fa, INK, 0.42, 0.32, 0.03, 0, 0.03, 0.025); const sh = [0.11, -0.05].map((y) => bx(fa, '#7a86aa', 0.44, 0.15, 0.04, 0, y, 0.05));
  const fbw = grp(drum); fbw.rotation.y = Math.PI; const fb = grp(fbw, 0, 0, 0.56); bx(fb, '#12301f', 0.66, 0.34, 0.05, 0, -0.18, 0); const cells = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) cells.push(bx(fb, (i + j) % 2 ? '#4cff8a' : '#c8ff6a', 0.12, 0.11, 0.03, -0.23 + i * 0.153, -0.25 + j * 0.14, 0.035));
  const eyes = [[-0.3, 0.16, 0.15], [0.0, 0.27, 0.17], [0.3, 0.16, 0.15]].map(([x, y, r]) => eye(fb, x, y, 0.0, r));
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const x = kf(u, [[0, -0.4], [0.02, -0.4], [0.24, 0.35], [0.76, 0.35], [0.98, -0.4], [1, -0.4]]);
    const walking = env(u, 0.01, 0.05, 0.21, 0.25) + env(u, 0.75, 0.79, 0.95, 0.99), step = sin(u * TAU * 18) * walking;
    P.position.x = x; body.position.y = 0.05 * Math.abs(step) + 0.008 * br; body.rotation.z = 0.08 * step;
    feet.forEach((f, i) => { const s = i ? step : -step; f.position.y = 0.09 + 0.17 * max(0, s); });
    legs.forEach((l, i) => place(l, [(i ? 0.1 : -0.1), 0.26 + body.position.y, 0], [feet[i].position.x, feet[i].position.y, feet[i].position.z]));
    const turn = S(0.31, 0.43, u) - S(0.62, 0.73, u), wind = -0.35 * bump(u, 0.26, 0.32) + 0.18 * bump(u, 0.42, 0.49) + 0.3 * bump(u, 0.57, 0.63) - 0.15 * bump(u, 0.72, 0.78);
    head.position.y = 1.3 + 0.02 * br + 0.18 * bump(u, 0.31, 0.43) + 0.13 * bump(u, 0.62, 0.73);
    head.rotation.y = Math.PI * turn + wind + 0.28 * turn * sin((u - 0.46) * TAU * 5) * env(u, 0.45, 0.48, 0.59, 0.62);
    sh[0].position.y = 0.11 + 0.008 * br; sh[1].position.y = -0.05 - 0.008 * br;
    eyes.forEach((e, i) => { const open = S(0.38 + 0.025 * i, 0.43 + 0.025 * i, u) * (1 - S(0.63, 0.68, u)); e.scale.y = max(0.08, open) * blink(u, 7, 0.53 + 0.015 * i); e.userData.look(sin((u - 0.46) * TAU * 5) * env(u, 0.45, 0.48, 0.59, 0.62), -0.2); });
    cells.forEach((c, i) => pop(c, 0.45 + 0.55 * env(u, 0.39 + 0.008 * i, 0.45 + 0.008 * i, 0.6, 0.68) + 0.1 * sin(u * TAU * 8 + i)));
  } };
}
sketch('two-face-post-kernel-entry--simple', post, 1.32, 1.1, 0, 7);

// ================= kernel entry: the red pillar that always hands something back
function pillar() {
  const [G, R] = stage(), RED = '#e0483c', DK = '#8c2a2a';
  R.rotation.y = 0.15;
  const box = loose(grp(R, -0.15, 0, 0)), trunk = grp(box, 0, 0.12, 0);
  rod(box, INK, [0, 0, 0], [0, 0.18, 0], 0.46); rod(trunk, RED, [0, 0.05, 0], [0, 1.15, 0], 0.43);
  const cap = grp(trunk, 0, 1.15, 0); rod(cap, DK, [0, 0, 0], [0, 0.1, 0], 0.54); ball(cap, RED, 0.45, 0, 0.09, 0, 1, 0.42, 1);
  const front = grp(trunk, 0.06, 0, 0.39);
  const dial = grp(front, 0, 0.9, 0.04); rod(dial, '#ffd84a', [0, 0, -0.04], [0, 0, 0.05], 0.2); const de = eye(dial, 0, 0, 0.04, 0.15);
  bx(front, INK, 0.46, 0.15, 0.06, 0, 0.57, 0.03); const flap = grp(front, 0, 0.66, 0.07); bx(flap, DK, 0.52, 0.11, 0.07, 0, -0.055, 0); const lip = grp(front, 0, 0.49, 0.06); bx(lip, DK, 0.52, 0.06, 0.07, 0, 0, 0);
  const arms = [-1, 1].map((k) => { const g = loose(grp(R)); return { k, a: link(g, DK, 0.05), b: link(g, DK, 0.042), e: ball(g, DK, 0.07, 0, 0, 0), h: ball(g, '#f4eee0', 0.11, 0, 0, 0) }; });
  const slip = loose(grp(R)); for (const s of [-1, 1]) { const h = bx(slip, '#f4eee0', 0.22, 0.28, 0.02, s * 0.1, 0, 0); h.rotation.y = s * 0.5; }
  const tk = loose(grp(R)); bx(tk, '#ffd84a', 0.42, 0.26, 0.04, 0, 0, 0); for (const x of [-0.21, 0.21]) ball(tk, RED, 0.05, x, 0, 0.0, 1, 1, 0.6);
  return { G, tick(u) {
    const br = sin(u * TAU * 4);
    const inn = S(0.08, 0.28, u), chew = env(u, 0.29, 0.33, 0.46, 0.5), shrug = env(u, 0.5, 0.56, 0.61, 0.66), give = env(u, 0.64, 0.7, 0.8, 0.86);
    const wig = sin(u * TAU * 24) * chew;
    trunk.rotation.z = 0.07 * wig + 0.09 * shrug - 0.08 * give; trunk.scale.set(1 + 0.06 * chew * Math.abs(wig) - 0.015 * br, 1 + 0.015 * br - 0.08 * shrug + 0.09 * bump(u, 0.58, 0.65) - 0.05 * Math.abs(wig), 1);
    cap.position.y = 1.15 + 0.3 * shrug; cap.rotation.z = 0.25 * shrug;
    dial.rotation.y = 0.3 * env(u, 0.06, 0.12, 0.24, 0.3); de.userData.look(0.9 * env(u, 0.05, 0.1, 0.22, 0.3) + 0.8 * give, 0.7 * shrug - 0.5 * give);
    de.scale.y = blink(u, 7, 0.55, 0.92) * (1 - 0.7 * chew);
    const open = env(u, 0.2, 0.25, 0.28, 0.31) + Math.abs(wig) * 0.6 + env(u, 0.63, 0.67, 0.7, 0.75);
    flap.rotation.x = -0.9 * open; lip.position.y = 0.49 - 0.07 * open;
    let sp = L3([1.25, 1.55, 0.7], [-0.09, 0.69, 0.66], inn); sp[1] += 0.22 * sin(inn * 11) * (1 - inn);
    slip.position.set(...sp); slip.rotation.z = 0.5 * sin(u * TAU * 12) * (1 - inn); const gone = S(0.27, 0.31, u); slip.position.z -= 0.2 * gone; pop(slip, S(0.06, 0.1, u) * (1 - gone));
    arms.forEach((c) => {
      const shp = [-0.15 + c.k * 0.4, 0.72, 0.18];
      let h = [-0.15 + c.k * 0.68, 0.42 + 0.025 * br, 0.3];
      h = L3(h, [-0.15 + c.k * 0.28, 0.42 + 0.14 * c.k * wig, 0.62], chew);
      h = L3(h, [-0.15 + c.k * 0.86, 1.18, 0.3], shrug);
      if (c.k === 1) h = L3(h, [0.6, 0.74, 0.75], give);
      const e = L3(shp, h, 0.5); e[0] += c.k * 0.14; e[1] -= 0.08; place(c.a, shp, e); place(c.b, e, h); c.e.position.set(...e); c.h.position.set(...h);
    });
    const out = S(0.65, 0.71, u), off = S(0.81, 0.96, u);
    let tp = L3([-0.09, 0.69, 0.4], [0.78, 0.76, 0.78], out); tp = L3(tp, [1.4, 0.3, 0.6], off); tp[1] += 0.45 * sin(Math.PI * off);
    tk.position.set(...tp); tk.rotation.z = 0.1 * sin(u * TAU * 9) * out + 2 * off; pop(tk, S(0.65, 0.69, u) * (1 - S(0.9, 0.96, u)));
  } };
}
sketch('slip-mouth-kernel-entry--simple', pillar, 1.15, 0.83, 0, 7);

// ================= kernel VFS: the giant that is mostly gap
function gapGiant() {
  const [G, R] = stage(), H = '#b9a6ff', T = 9;
  R.rotation.y = 0.15;
  const me = loose(grp(R)), body = grp(me);
  const half = [[0.38, 0.72], [0.36, 1.02], [0.45, 1.34], [0.64, 0.74], [0.84, 0.82], [0.62, 1.58], [0.26, 1.7], [0.38, 1.94], [0.27, 2.19], [0, 2.28]];
  for (const k of [-1, 1]) for (let i = 0; i < half.length - 1; i++) { const a = [k * half[i][0], half[i][1], 0], b = [k * half[i + 1][0], half[i + 1][1], 0]; rod(body, H, a, b, 0.062); ball(body, H, 0.062, ...a); ball(body, H, 0.062, ...b); }
  const legs = [-1, 1].map((k) => ({ k, r: [0, 1, 2].map(() => link(body, H, 0.062)), b: [0, 1, 2, 3].map(() => ball(body, H, 0.062, 0, 0, 0)) }));
  const lump = bx(body, '#ffb45a', 0.22, 0.2, 0.14, 0.42, 1.52, 0);
  const eyes = [-0.13, 0.13].map((x) => eye(body, x, 1.97, 0.02, 0.12, '#fffbe0'));
  const mote = loose(grp(R)); ball(mote, '#fff0b8', 0.11, 0, 0, 0); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; ball(mote, '#fff0b8', 0.035, cos(a) * 0.13, sin(a) * 0.13, 0); }
  return { G, tick(u) {
    const t = u * T, br = sin(TAU * t * 4 / T);
    const x = kf(u, [[0, -0.6], [0.02, -0.6], [0.3, 0.3], [0.7, 0.3], [0.98, -0.6], [1, -0.6]]);
    const walking = env(u, 0.01, 0.06, 0.26, 0.31) + env(u, 0.69, 0.74, 0.94, 0.99), ph = u * TAU * 11, step = sin(ph) * walking;
    me.position.set(x, 0.2 * Math.abs(step), 0); body.scale.set(0.93, 0.93 * (1 + 0.02 * br), 1); body.rotation.z = -0.07 * step + 0.02 * sin(TAU * t * 2 / T);
    legs.forEach((l) => {
      const s = l.k * step, foot = max(0, s), dx = 0.1 * s;
      const P = [[0, 0.66, 0], [l.k * 0.16 + dx, 0.06 + 0.2 * foot, 0], [l.k * 0.46 + dx, 0.06 + 0.2 * foot, 0], [l.k * 0.38, 0.72, 0]];
      l.r.forEach((r, i) => place(r, P[i], P[i + 1])); l.b.forEach((b, i) => b.position.set(...P[i]));
    });
    const down = env(u, 0.4, 0.45, 0.58, 0.63), after = env(u, 0.62, 0.66, 0.69, 0.73);
    eyes.forEach((e) => { e.userData.look(0.9 * env(u, 0.32, 0.36, 0.4, 0.44) * -1 + 0.9 * after, -0.95 * down); e.scale.y = blink(u, T, 0.15, 0.66, 0.68, 0.9); });
    lump.rotation.z = 0.1 * sin(TAU * t * 5 / T);
    const k = S(0.3, 0.68, u);
    mote.position.set(L(-1.45, 1.6, k), 1.03 + 0.12 * sin(k * 14) + 0.55 * S(0.7, 1, k), L(0.25, -0.25, k)); mote.rotation.z = k * 6; pop(mote, env(u, 0.3, 0.34, 0.62, 0.68) * 1.15);
  } };
}
sketch('long-shadow-kernel-vfs--simple', gapGiant, 1.45, 1.17, 0, 9);

// ================= kernel VFS: the sack that picks up what lost its name
function sackKeeper() {
  const [G, R] = stage(), SK = '#7fae8c';
  R.rotation.y = 0.15;
  const sack = loose(grp(R)), bag = grp(sack, 0, 0.85, -0.1);
  ball(bag, SK, 0.58, 0, 0, 0, 1, 1.02, 0.8); rod(bag, SK, [0, 0.42, 0], [0, 0.72, 0], 0.3, 0.13); rod(bag, '#c9a24a', [0, 0.68, 0], [0, 0.75, 0], 0.17); for (const [x, z] of [[-0.12, 0], [0.04, 0.05], [0.14, -0.03]]) rod(bag, SK, [x * 0.5, 0.73, z], [x * 1.7, 0.98, z], 0.06, 0.1);
  for (const [x, y, c] of [[-0.3, -0.2, '#b57a6a'], [0.3, -0.27, '#8a7ab0']]) { const q = bx(bag, c, 0.22, 0.2, 0.05, x, y, 0.4); q.rotation.z = x * 1.3; }
  const btn = grp(bag, 0.18, 0.17, 0.46); const be = eye(btn, 0, 0, 0, 0.14);
  const mouth = bx(bag, INK, 0.3, 0.028, 0.03, 0.02, -0.08, 0.47); for (let i = 0; i < 4; i++) bx(bag, INK, 0.022, 0.09, 0.03, -0.09 + i * 0.073, -0.08, 0.48);
  const legs = [-0.25, 0.25].map((x) => ({ x, a: link(sack, '#c9a24a', 0.05), f: ball(sack, '#c9a24a', 0.12, 0, 0, 0, 1.4, 0.55, 1.1) }));
  const hook = loose(grp(R)), h1 = link(hook, '#d8dce8', 0.05), h2 = link(hook, '#d8dce8', 0.045), elb = ball(hook, '#d8dce8', 0.07, 0, 0, 0), claw = grp(hook); ring(claw, '#d8dce8', 0.12, 0.035, 0, -0.11, 0, Math.PI * 1.4).rotation.z = Math.PI * 0.6;
  const box = loose(grp(R)); bx(box, '#e8b45a', 0.38, 0.38, 0.32, 0, 0, 0); bx(box, '#8a5a2a', 0.39, 0.06, 0.33, 0, 0.15, 0); bx(box, '#f4eee0', 0.09, 0.39, 0.33, 0, 0, 0);
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const sx = kf(u, [[0, -0.6], [0.04, -0.6], [0.24, 0.05], [0.68, 0.05], [0.9, -0.6], [1, -0.6]]);
    const walking = env(u, 0.03, 0.07, 0.21, 0.25) + env(u, 0.68, 0.72, 0.88, 0.92), step = sin(u * TAU * 16) * walking;
    const gulp = bump(u, 0.62, 0.7);
    sack.position.set(sx, 0, 0); bag.position.y = 0.85 + 0.02 * br + 0.07 * Math.abs(step); bag.rotation.z = 0.12 * step - 0.14 * env(u, 0.24, 0.29, 0.32, 0.36); bag.scale.set(1 + 0.1 * gulp - 0.015 * br, 1 - 0.1 * gulp + 0.02 * br, 1);
    legs.forEach((l, i) => { const lift = max(0, i ? step : -step), ft = [l.x + 0.12 * (i ? step : -step), 0.07 + 0.16 * lift, 0.05]; place(l.a, [l.x * 0.8, bag.position.y - 0.45, -0.05], ft); l.f.position.set(...ft); });
    const look = env(u, 0.38, 0.43, 0.52, 0.57);
    be.userData.look(0.9 * env(u, 0.05, 0.1, 0.6, 0.66), -0.6 * env(u, 0.1, 0.2, 0.3, 0.36) + 0.3 * look); be.scale.y = blink(u, 8, 0.02, 0.48, 0.8);
    mouth.scale.y = 1 + 5 * env(u, 0.56, 0.6, 0.64, 0.68);
    // the box: lies by the way, is hooked up, turned over in front of the eye, tucked in at the neck
    const carry = S(0.3, 0.41, u), tuck = S(0.56, 0.66, u), turn = S(0.42, 0.55, u);
    let p = L3([1.1, 0.2, 0.15], [0.95, 1.35, 0.35], carry); p[1] += 0.2 * sin(Math.PI * carry);
    p = L3(p, [sx, 1.62, -0.1], tuck); p[1] += 0.25 * sin(Math.PI * tuck);
    if (u > 0.8) p = [1.1, 0.2 + 1.4 * (1 - S(0.85, 0.95, u)) + 0.12 * bump(u, 0.95, 0.99), 0.15];
    box.position.set(...p); box.rotation.set(TAU * turn, TAU * S(0.45, 0.55, u), 0); pop(box, u < 0.8 ? 1 - S(0.63, 0.69, u) : S(0.83, 0.88, u));
    const reach = env(u, 0.23, 0.29, 0.62, 0.68);
    const shp = [sx + 0.46, bag.position.y + 0.02, 0.28];
    const tip = L3([sx + 0.86, bag.position.y + 0.12 + 0.04 * br, 0.4], [p[0] + 0.02, p[1] + 0.34, p[2]], u < 0.8 ? reach : 0);
    const e = L3(shp, tip, 0.5); e[1] += 0.3; e[2] += 0.1; place(h1, shp, e); place(h2, e, tip); elb.position.set(...e); claw.position.set(...tip);
  } };
}
sketch('lost-found-sack-kernel-vfs--simple', sackKeeper, 1.28, 0.94, 0, 8);

// ================= userspace: the yes bird
function dippingBird() {
  const [G, R] = stage(-0.25);
  bx(R, '#6a6f86', 2.0, 0.2, 0.7, 0, 0.1, 0); bx(R, '#8a90a8', 2.04, 0.05, 0.74, 0, 0.21, 0);
  const stand = grp(R, -0.15, 0.23, 0);
  for (const z of [-0.24, 0.24]) { rod(stand, '#d8a84a', [0, 0.04, z], [0, 0.66, z], 0.04); ball(stand, '#d8a84a', 0.11, 0, 0.04, z, 2, 0.5, 1); }
  rod(stand, '#d8a84a', [0, 0.66, -0.26], [0, 0.66, 0.26], 0.028);
  const P = grp(stand, 0, 0.66, 0);
  ball(P, '#bfe8f0', 0.25, 0, -0.3, 0); ball(P, '#e0364a', 0.2, 0.04, -0.34, 0.1, 1, 0.8, 0.9);
  rod(P, '#e0364a', [0, -0.12, 0], [0, 0.62, 0], 0.07);
  const head = grp(P, 0, 0.74, 0); ball(head, '#e0364a', 0.22, 0, 0, 0);
  rod(head, '#ffb43a', [0.12, -0.02, 0], [0.56, -0.1, 0], 0.095, 0.02);
  const es = [sideEye(head, 0.13, 0.07, 0.15, 0.085), sideEye(head, 0.13, 0.07, -0.15, 0.085)];
  const hat = grp(head, -0.02, 0.18, 0); hat.userData.detached = true; rod(hat, '#20202c', [0, 0, 0], [0, 0.04, 0], 0.22); rod(hat, '#20202c', [0, 0.02, 0], [0, 0.25, 0], 0.13); rod(hat, '#ffd84a', [0, 0.05, 0], [0, 0.1, 0], 0.137);
  const tail = grp(P, -0.18, -0.34, 0); for (const k of [-1, 0, 1]) rod(tail, '#3a9ad8', [0, 0, k * 0.06], [-0.24, 0.1 + 0.02 * k, k * 0.14], 0.035, 0.008);
  const lv = leaves(R);
  return { G, tick(u) {
    // dips without end; a gust stands it up and it wobbles; then it is dipping again
    const T = 8, t = u * T;
    const dip = [0.2, 1.3, 2.4, 3.5, 6.9].reduce((a, s) => a + env(t, s, s + 0.5, s + 0.6, s + 1.0), 0);
    const gust = env(t, 4.55, 4.85, 5.3, 5.8), wob = sin((t - 4.8) * 9) * env(t, 4.9, 5.1, 5.8, 6.7);
    const rest = 0.09 * sin(TAU * t * 8 / T);
    P.rotation.z = -1.2 * dip + 0.55 * gust + 0.3 * wob + rest;
    head.rotation.z = -0.18 * dip + 0.15 * gust;
    hat.position.y = 0.18 + 0.2 * bump(t, 4.6, 5.5); hat.rotation.z = 0.5 * bump(t, 4.6, 5.5);
    es.forEach((e) => { e.scale.y = max(0.1, 1 - 0.85 * min(1, dip)) * blink(u, T, 4.2, 6.55) * (1 + 0.4 * gust); e.userData.look(0, 0); });
    blow(lv, u, 0.52, 0.72, 1.3, -1.3, [1.45, 1.0, 1.65]);
  } };
}
sketch('dipping-bird-userspace', dippingBird, 1.25, 0.96, 0, 8);

// ================= userspace: the pipe inchworm
function pipeworm() {
  const [G, R] = stage(-0.15), GR = '#3fae6a', DG = '#24704a';
  const N = 18, balls = Array.from({ length: N + 1 }, () => ball(R, GR, 0.17, 0, 0, 0)), segs = Array.from({ length: N }, () => link(R, GR, 0.17));
  const mouths = [0, 1].map(() => { const g = grp(R); rod(g, DG, [-0.08, 0, 0], [0.08, 0, 0], 0.26); ball(g, INK, 0.18, 0.075, 0, 0, 0.25, 1, 1); return g; });
  const eyes = [-0.13, 0.13].map((z) => { const g = grp(R); return { g, z, e: eye(g, 0, 0, 0, 0.12) }; });
  const marble = loose(grp(R)); ball(marble, '#ffc23a', 0.16, 0, 0, 0); ball(marble, '#fff2c0', 0.055, 0.06, 0.07, 0.11);
  const dashes = Array.from({ length: 7 }, () => loose(bx(R, '#6a6f86', 0.18, 0.025, 0.08, 0, 0.012, 0.55)));
  return { G, tick(u) {
    const stride = u * 6, f = stride - floor(stride);
    // one stride: the tail draws up into an arch, then the head pushes out
    const arch = f < 0.5 ? S(0, 0.5, f) : 1 - S(0.5, 1, f);
    const len = 1.55 - 0.55 * arch, hx = 0.62 - 0.2 * arch, tx = hx - len;
    const h = 0.18 + 0.75 * arch;
    const at = (s) => [L(tx, hx, s), 0.19 + h * sin(Math.PI * s) ** 1.5 - 0.0, 0];
    const gu = S(0.36, 0.4, u), travel = S(0.4, 0.68, u);
    const bulgeAt = 1 - travel, inBody = env(u, 0.37, 0.41, 0.67, 0.71);
    for (let i = 0; i <= N; i++) { const s = i / N, fat = 1 + 0.75 * inBody * max(0, 1 - ((s - bulgeAt) / 0.15) ** 2); balls[i].position.set(...at(s)); balls[i].scale.setScalar(fat); if (i < N) place(segs[i], at(s), at(s + 1 / N)); }
    [[0, -1], [1, 1]].forEach(([s, k], i) => { const a = at(s), b = at(s - k * 0.04); const m = mouths[i]; m.position.set(a[0] + k * 0.03, a[1], 0); m.rotation.set(0, k < 0 ? Math.PI : 0, k < 0 ? -Math.atan2(b[1] - a[1], b[0] - a[0]) : Math.atan2(a[1] - b[1], a[0] - b[0])); });
    const wide = env(u, 0.3, 0.35, 0.38, 0.42) + env(u, 0.65, 0.69, 0.72, 0.77);
    mouths[1].scale.setScalar(1 + 0.25 * env(u, 0.3, 0.35, 0.38, 0.42)); mouths[0].scale.setScalar(1 + 0.25 * env(u, 0.65, 0.69, 0.72, 0.77));
    const n = at(0.86);
    eyes.forEach(({ g, z, e }) => { g.position.set(n[0] + 0.03, n[1] + 0.22 + 0.12 * inBody * max(0, 1 - ((0.86 - bulgeAt) / 0.2) ** 2), z); e.scale.y = blink(u, 7, 0.14, 0.82); e.userData.look(0.7, wide > 0.5 ? 0 : -0.1); });
    // the marble: comes along the floor, goes in at the front, drops out at the back and rolls off
    let p, k = 1;
    if (u < 0.55) { p = [L(1.45, hx + 0.05, S(0.12, 0.37, u)), 0.18, 0.02]; k = S(0.1, 0.16, u) * (1 - gu); }
    else { const o = S(0.69, 0.9, u); p = [L(tx - 0.05, -1.5, o), 0.18 + 0.2 * bump(u, 0.7, 0.78), 0.05]; k = S(0.68, 0.71, u) * (1 - S(0.84, 0.9, u)); }
    marble.position.set(...p); marble.rotation.z = u * 30; pop(marble, k);
    dashes.forEach((d, i) => { const x = (((i * 2.7 / 7 - u * 5.4) % 2.7) + 2.7) % 2.7 - 1.35; d.position.x = x; pop(d, min(1, max(0, (1.25 - Math.abs(x)) * 4))); });
  } };
}
sketch('pipe-inchworm-userspace', pipeworm, 1.1, 0.52, 0, 7);

// ================= kernel: the idle bot
function idleBot() {
  const [G, R] = stage(-0.0), GR = '#aab0bc', GD = '#777d8c', CAP = '#4a6ad8';
  R.rotation.y = 0.1;
  const P = loose(grp(R));
  const feet = [-0.33, 0.33].map((x) => ball(P, '#343844', 0.17, x, 0.08, 0.12, 1.3, 0.55, 1.2));
  const body = grp(P, 0, 0.1, 0); bx(body, GR, 1.25, 0.66, 0.72, 0, 0.39, 0); bx(body, GD, 1.29, 0.1, 0.76, 0, 0.1, 0);
  bx(body, '#20303c', 0.9, 0.24, 0.04, 0, 0.42, 0.37);
  const eyes = [-0.2, 0.2].map((x) => bx(body, '#7dfce8', 0.19, 0.15, 0.03, x, 0.42, 0.4));
  const cap = grp(body, -0.2, 0.72, 0); rod(cap, PALE, [0, -0.02, 0], [0, 0.07, 0], 0.34); rod(cap, CAP, [0, 0.06, 0], [0, 0.36, 0], 0.31, 0.11);
  const tip = grp(cap, 0, 0.34, 0); rod(tip, CAP, [0, 0, 0], [-0.36, -0.03, 0], 0.11, 0.05); ball(tip, CAP, 0.11, 0, 0, 0); ball(tip, PALE, 0.11, -0.4, -0.05, 0);
  const ant = grp(body, 0.4, 0.72, 0); const a1 = rod(ant, '#343844', [0, 0, 0], [0, 0.26, 0], 0.028); const a2g = grp(ant, 0, 0.26, 0); rod(a2g, '#343844', [0, 0, 0], [0, 0.22, 0], 0.025); ball(a2g, '#ff6a5a', 0.07, 0, 0.23, 0);
  const spark = () => { const g = loose(grp(R)); ball(g, '#fff2a0', 0.09, 0, 0, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(g, '#ff9a3a', [cos(a) * 0.08, sin(a) * 0.08, 0], [cos(a) * 0.22, sin(a) * 0.22, 0], 0.028, 0.008); } return g; };
  const sparks = [spark(), spark()];
  return { G, tick(u) {
    // two halves, mirrored: a spark lands on one side, it shuffles to the other and drops asleep again
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, dir = half ? -1 : 1;
    const x = dir * kf(v, [[0, 0.34], [0.42, 0.34], [0.72, -0.34], [1, -0.34]]);
    const awake = env(v, 0.34, 0.4, 0.72, 0.82), hop = bump(v, 0.38, 0.52), shuffle = env(v, 0.48, 0.52, 0.68, 0.72), step = sin(v * TAU * 8) * shuffle;
    const br = sin(v * TAU * 2) * (1 - awake);
    P.position.set(x, 0.28 * hop, 0);
    body.position.y = 0.1 - 0.08 * (1 - awake) + 0.04 * br + 0.05 * Math.abs(step) + 0.1 * awake; body.scale.set(1 - 0.03 * br + 0.07 * bump(v, 0.5, 0.56) + 0.09 * bump(v, 0.72, 0.84), 1 + 0.08 * br - 0.08 * bump(v, 0.5, 0.56) - 0.11 * bump(v, 0.72, 0.84), 1);
    body.rotation.z = 0.06 * step + 0.04 * (1 - awake);
    feet.forEach((f, i) => { f.position.y = 0.09 + 0.13 * max(0, i ? step : -step); });
    eyes.forEach((e, i) => { const open = max(0.14, awake); e.scale.set(1, open, 1); e.position.x = (i ? 0.2 : -0.2) + dir * 0.09 * env(v, 0.36, 0.4, 0.46, 0.5) - dir * 0.09 * env(v, 0.48, 0.52, 0.68, 0.72); });
    a2g.rotation.z = 1.7 * (1 - awake) + 0.3 * step; cap.rotation.z = 0.04 * br + 0.2 * hop * dir; tip.rotation.z = 0.35 + 0.25 * br - 0.9 * hop;
    sparks.forEach((s, i) => { const on = i === half; const k = S(0.16, 0.4, v); s.position.set((i ? -1 : 1) * L(1.15, 0.98, k), L(1.35, 0.14, k * k), 0.3); s.rotation.z = v * 14; pop(s, on ? env(v, 0.16, 0.22, 0.6, 0.76) * (1 + 0.15 * sin(v * TAU * 14)) : 0); });
  } };
}
sketch('idle-bot-kernel', idleBot, 1.2, 0.88, 0, 9);

// ================= kernel: the panic hen
function panicHen() {
  const [G, R] = stage(-0.4), RED = '#b8503a', DR = '#8a3428', LEG = '#e0a040';
  const P = grp(R);
  const feet = [0.2, -0.2].map((z) => { const f = loose(grp(R, 0, 0.05, z)); ball(f, LEG, 0.07, 0, 0, 0, 1, 0.8, 1); for (const dz of [-0.09, 0, 0.09]) rod(f, LEG, [0, 0, 0], [0.19, -0.02, dz], 0.028); return f; });
  const legs = [0, 1].map(() => link(R, LEG, 0.04));
  const body = grp(P, 0, 0.66, 0); ball(body, RED, 0.45, 0, 0, 0, 1.12, 0.95, 0.9); for (const k of [-1, 0, 1]) rod(body, DR, [-0.36, 0.12, k * 0.08], [-0.74, 0.46 - 0.08 * Math.abs(k), k * 0.22], 0.1, 0.02);
  const wings = [-1, 1].map((k) => { const g = grp(body, 0.05, 0.08, k * 0.39); ball(g, DR, 0.27, -0.08, -0.06, 0, 1.2, 0.75, 0.3); return { g, k }; });
  const neck = grp(body, 0.3, 0.2, 0); rod(neck, RED, [0, 0, 0], [0.14, 0.32, 0], 0.19, 0.15);
  const head = grp(neck, 0.16, 0.4, 0); ball(head, RED, 0.22, 0, 0, 0); rod(head, LEG, [0.16, -0.02, 0], [0.4, -0.08, 0], 0.09, 0.01); ball(head, DR, 0.06, 0.15, -0.17, 0, 0.8, 1.5, 0.6);
  const es = [sideEye(head, 0.14, 0.05, 0.14, 0.085), sideEye(head, 0.14, 0.05, -0.14, 0.085)];
  const lamps = [-1, 1].map((k) => { const s = grp(head, -0.02, 0.17, k * 0.09); s.rotation.x = k * 0.42; rod(s, INK, [0, 0, 0], [0, 0.22, 0], 0.025); const b = own(ball(s, '#2a6a44', 0.1, 0, 0.27, 0)); const halo = loose(ring(s, '#8affb0', 0.15, 0.022, 0, 0.27, 0)); halo.rotation.y = 0.9; return { s, b, halo }; });
  return { G, tick(u) {
    const T = 8, t = u * T;
    const walk = env(t, 0, 0.3, 2.55, 2.75) + env(t, 6.5, 6.8, 7.7, 8.0);
    const frozen = env(t, 2.6, 2.75, 5.5, 5.7), shake = env(t, 5.6, 5.8, 6.2, 6.5), sh = sin(t * 34) * shake;
    const peck = bump(t, 0.3, 1.0) + bump(t, 1.35, 2.05) + bump(t, 7.0, 7.7);
    // pecking about; then it stops with one foot in the air
    const stepT = t < 4 ? min(t, 2.62) : t > 5.6 ? max(t, 6.45) - 8 : 2.62;
    const ph = sin(stepT * TAU * 1.25);
    feet.forEach((f, i) => { const s = i ? -ph : ph; const lift = max(0, s) * walk + (i === 0 ? 0.95 * frozen : 0); f.position.set(0.02 + 0.14 * s * walk + (i === 0 ? 0.2 * frozen : 0), 0.05 + 0.2 * lift, i ? -0.2 : 0.2); place(legs[i], [0, 0.34, i ? -0.18 : 0.18], [f.position.x, f.position.y, f.position.z]); f.rotation.z = -0.5 * (i === 0 ? frozen : 0); });
    const breathe = sin(TAU * t * 1.5) * (1 - frozen);
    body.position.y = 0.66 + 0.02 * breathe + 0.03 * Math.abs(ph) * walk; body.rotation.z = -0.22 * peck + 0.06 * frozen; body.rotation.x = 0.16 * sh; body.scale.set(1 + 0.03 * sh, 1 - 0.03 * sh, 1 + 0.06 * shake);
    neck.rotation.z = -1.35 * peck + 0.12 * frozen - 0.07 * ph * walk; head.rotation.x = 0.3 * sh; head.rotation.z = 0.45 * peck;
    wings.forEach(({ g, k }) => { g.rotation.x = -k * (0.9 * shake * Math.abs(sin(t * 17)) + 0.02 * breathe); });
    es.forEach((e) => { e.scale.setScalar(1 + 0.35 * frozen); e.scale.y *= blink(u, T, 1.15, 6.6); e.userData.look(0, 0); });
    // both lamps together: a soft-edged pulse
    const beat = frozen * S(0.25, 0.85, 0.5 - 0.5 * cos((t - 2.75) * TAU / 0.7));
    lamps.forEach(({ b, halo }) => { b.material.color.copy(C('#2a6a44')).lerp(C('#d8ffd0'), beat); b.scale.setScalar(1 + 0.4 * beat); pop(halo, beat * 1.25); });
  } };
}
sketch('panic-hen-kernel', panicHen, 1.08, 0.85, 0, 8);

// ================= kernel entry: the two-hat runner
function twoHat() {
  const [G, R] = stage(0.42), SHELL = '#d8dce8', BLUE = '#3a78e0', REDC = '#e0483c';
  bx(R, '#ffd23a', 0.12, 0.02, 0.85, 0.07, 0.01, 0);
  const P = loose(grp(R));
  const feet = [0.22, -0.22].map((z) => ball(P, '#343844', 0.13, 0, 0.07, z, 1.3, 0.55, 1));
  const body = grp(P, 0, 0.1, 0); body.rotation.y = -0.55; ball(body, SHELL, 0.4, 0, 0.4, 0); ball(body, '#20303c', 0.27, 0.2, 0.45, 0, 0.8, 0.6, 1.05);
  const es = [-0.11, 0.11].map((z) => ball(body, '#7dfce8', 0.065, 0.41, 0.46, z, 0.5, 1.2, 1));
  const cap = grp(body, 0, 0.77, 0); const c1 = own(ball(cap, BLUE, 0.31, 0, 0, 0, 1, 0.75, 1)), c2 = own(bx(cap, BLUE, 0.3, 0.05, 0.46, 0.32, 0.0, 0)); const knob = ball(cap, PALE, 0.07, 0, 0.25, 0);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.82], [0.02, -0.82], [0.22, -0.42], [0.27, -0.42], [0.39, 0.52], [0.64, 0.52], [0.76, -0.42], [0.8, -0.42], [0.98, -0.82], [1, -0.82]]);
    const trot = env(u, 0.01, 0.04, 0.2, 0.23) + env(u, 0.81, 0.84, 0.95, 0.99), step = sin(u * TAU * 22) * trot;
    const h1 = S(0.27, 0.39, u), h2 = S(0.64, 0.76, u), jump = 0.34 * (sin(Math.PI * h1) + sin(Math.PI * h2));
    const squat = bump(u, 0.22, 0.29) + bump(u, 0.38, 0.45) + bump(u, 0.59, 0.66) + bump(u, 0.75, 0.82);
    const bow = env(u, 0.45, 0.5, 0.54, 0.59), br = sin(u * TAU * 6);
    P.position.set(x, max(0, jump), 0);
    feet.forEach((f, i) => { const s = i ? step : -step; f.position.set(0.13 * s, 0.07 + 0.13 * max(0, s), i ? -0.22 : 0.22); });
    body.scale.set(1 + 0.1 * squat, 1 - 0.14 * squat + 0.015 * br, 1 + 0.1 * squat); body.rotation.z = -0.45 * bow - 0.06 * trot;
    const k1 = S(0.29, 0.38, u), k2 = S(0.66, 0.75, u), red = k1 - k2;
    const col = C(BLUE).lerp(C(REDC), red); c1.material.color.copy(col); c2.material.color.copy(col);
    cap.position.y = 0.77 + 0.24 * (sin(Math.PI * k1) + sin(Math.PI * k2)); cap.rotation.x = TAU * k1 + TAU * k2;
    es.forEach((e) => e.scale.set(0.5, 1.2 * blink(u, 7, 0.14, 0.9) * (1 - 0.8 * bow), 1));
  } };
}
sketch('mode-hat-kernel-entry', twoHat, 1.1, 0.76, 0, 7);

// ================= kernel entry: the picky toad
function toad() {
  const [G, R] = stage(-0.85), GR = '#7aa84a', DG = '#557a34', BELLY = '#d8d890';
  const body = grp(R);
  ball(body, GR, 0.6, -0.2, 0.55, 0, 0.95, 0.9, 1.05); ball(body, BELLY, 0.42, 0.04, 0.34, 0, 0.8, 0.7, 1);
  for (const z of [-0.55, 0.55]) { ball(body, DG, 0.27, -0.3, 0.22, z, 1.2, 0.85, 0.75); ball(body, DG, 0.12, 0.06, 0.06, z, 2, 0.5, 1); ball(body, DG, 0.11, 0.42, 0.06, z * 0.6, 1.5, 0.55, 1); rod(body, DG, [0.1, 0.42, z * 0.62], [0.42, 0.08, z * 0.6], 0.075); }
  // the mouth: a dark doorway with three bars; a lower lip rises to shut it
  bx(body, '#2a1020', 0.12, 0.34, 0.74, 0.32, 0.66, 0);
  for (const z of [-0.2, 0, 0.2]) rod(body, '#e8d8a0', [0.4, 0.49, z], [0.4, 0.83, z], 0.028);
  bx(body, DG, 0.2, 0.07, 0.82, 0.34, 0.85, 0); const jaw = grp(body, 0.36, 0.47, 0); const lip = bx(jaw, DG, 0.18, 1, 0.8, 0, 0.5, 0);
  const eyes = [-0.27, 0.27].map((z) => { ball(body, GR, 0.19, 0.06, 1.03, z); return sideEye(body, 0.17, 1.08, z, 0.14); });
  const fly = (square) => { const g = loose(grp(R)); if (square) bx(g, '#ff7a5a', 0.24, 0.24, 0.24, 0, 0, 0); else ball(g, '#7ad8ff', 0.075, 0, 0, 0); const w = [-1, 1].map((k) => { const h = grp(g, -0.02, square ? 0.13 : 0.06, 0); ball(h, PALE, 0.09, 0, 0.02, k * 0.08, 0.8, 0.25, 1); return { h, k }; }); return { g, w }; };
  const rounds = [fly(false), fly(false)], sq = fly(true);
  return { G, tick(u) {
    const br = sin(u * TAU * 5), gulp = bump(u, 0.2, 0.27) + bump(u, 0.4, 0.47), bonk = bump(u, 0.6, 0.66), shut = S(0.67, 0.73, u) * (1 - S(0.84, 0.9, u));
    body.scale.set(1 - 0.02 * br, 1 + 0.025 * br - 0.09 * gulp, 1 + 0.06 * gulp);
    body.position.x = -0.09 * bonk; body.rotation.z = 0.09 * bonk - 0.03 * bump(u, 0.14, 0.2);
    lip.scale.y = 0.09 + 0.34 * shut; lip.position.y = lip.scale.y / 2;
    rounds.forEach((f, i) => { const t0 = 0.02 + 0.2 * i, k = S(t0, t0 + 0.2, u); const p = L3([1.9, 1.2 - 0.3 * i, 0.3], [0.2, 0.66, i ? -0.1 : 0.1], k); p[1] += 0.18 * sin(k * 12) * (1 - k); f.g.position.set(...p); pop(f.g, S(t0, t0 + 0.03, u) * (1 - S(t0 + 0.19, t0 + 0.21, u))); f.w.forEach((w) => { w.h.rotation.x = w.k * 0.7 * sin(u * TAU * 40); }); });
    const k = S(0.42, 0.6, u), q = min(1, max(0, (u - 0.6) / 0.09)), r = min(1, max(0, (u - 0.69) / 0.07));
    let p = L3([1.9, 1.3, 0.2], [0.57, 0.66, 0], k); p[1] += 0.18 * sin(k * 10) * (1 - k);
    if (u > 0.6) p = [0.57 + 0.6 * q + 0.22 * r, L(0.66, 0.12, q * q) + 0.22 * sin(Math.PI * q) * (1 - q) + 0.2 * sin(Math.PI * r), 0.25 * q + 0.08 * r];
    sq.g.position.set(...p); sq.g.rotation.z = -Math.PI * (q + r) / 2; pop(sq.g, S(0.42, 0.46, u) * (1 - S(0.82, 0.88, u))); sq.w.forEach((w) => { w.h.rotation.x = w.k * 0.7 * sin(u * TAU * 40); pop(w.h, 1 - S(0.6, 0.64, u)); });
    eyes.forEach((e) => { const sour = shut; e.scale.y = blink(u, 7, 0.3, 0.95) * (1 - 0.65 * sour) * (1 - 0.6 * gulp); e.userData.look(0, 0.5 * env(u, 0.04, 0.08, 0.14, 0.2) + 0.5 * env(u, 0.44, 0.48, 0.54, 0.6) - 0.3 * sour); });
  } };
}
sketch('picky-toad-kernel-entry', toad, 1.1, 0.6, 0, 7);

// ================= kernel VFS: the tin bucket nothing fills
function bucket() {
  const [G, R] = stage(), TIN = '#9fb0bc', TD = '#687884';
  R.rotation.y = 0.15;
  const P = loose(grp(R));
  const feet = [-0.24, 0.24].map((x) => ball(P, '#4a4458', 0.14, x, 0.075, 0.14, 1.2, 0.55, 1.3));
  const legs = [0, 1].map(() => link(P, '#4a4458', 0.045));
  const body = grp(P, 0, 0.62, 0), shell = grp(body);
  add(shell, new THREE.CylinderGeometry(0.52, 0.38, 0.72, 20, 1, true), TIN); add(shell, new THREE.CylinderGeometry(0.5, 0.37, 0.7, 20, 1, true), '#2a3038', 0, 0.01, 0); add(shell, new THREE.CylinderGeometry(0.38, 0.38, 0.05, 20), TD, 0, -0.35, 0);
  ring(shell, TD, 0.52, 0.045, 0, 0.36, 0).rotation.x = Math.PI / 2; ring(shell, TD, 0.43, 0.022, 0, -0.14, 0).rotation.x = Math.PI / 2;
  ball(shell, TD, 0.13, -0.3, -0.04, 0.34, 1, 1.2, 0.5);
  const brow = grp(shell, 0, 0.2, 0); const h = ring(brow, '#d8dce8', 0.53, 0.028, 0, 0, 0, Math.PI); h.rotation.x = Math.PI / 2; for (const x of [-0.53, 0.53]) ball(brow, TD, 0.06, x * 0.94, 0, 0);
  const eyes = [-0.17, 0.17].map((x) => eye(shell, x, 0.04, 0.45, 0.12));
  const scraps = [0, 1, 2].map(() => { const g = loose(grp(R)); add(g, new THREE.DodecahedronGeometry(0.17), '#f4eee0').scale.set(1.25, 0.6, 1); bx(g, '#4a78d8', 0.2, 0.03, 0.04, 0, 0.11, 0); return g; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const gulp = [0.13, 0.25, 0.37].reduce((a, t) => a + bump(u, t, t + 0.08), 0);
    const peer = env(u, 0.47, 0.54, 0.58, 0.62), shake = env(u, 0.6, 0.64, 0.7, 0.74), sh = sin(u * TAU * 30) * shake;
    const hop = bump(u, 0.78, 0.88) + bump(u, 0.89, 0.99);
    P.position.set(0, 0.34 * hop, 0);
    body.position.y = 0.62 + 0.015 * br - 0.08 * gulp + 0.12 * shake - 0.07 * (bump(u, 0.75, 0.8) + bump(u, 0.86, 0.91));
    body.scale.set(1 + 0.1 * gulp, 1 - 0.12 * gulp + 0.015 * br, 1 + 0.1 * gulp);
    shell.rotation.x = 0.75 * peer + 1.7 * shake; shell.rotation.z = 0.2 * sh + 0.04 * sin(u * TAU * 2);
    brow.rotation.x = -0.35 * gulp - 0.5 * peer + 0.06 * br;
    eyes.forEach((e) => { e.userData.look(0.15 * sh, 0.9 * env(u, 0.06, 0.12, 0.42, 0.47) + 0.9 * peer - 0.2); e.scale.y = blink(u, 7, 0.04, 0.45, 0.76) * (1 - 0.5 * min(1, gulp)); });
    feet.forEach((f) => { f.position.y = 0.075; }); legs.forEach((l, i) => place(l, [i ? 0.2 : -0.2, body.position.y - 0.34, 0], [feet[i].position.x, 0.08, 0.14]));
    scraps.forEach((s, i) => { const t = 0.02 + 0.12 * i, k = S(t, t + 0.15, u); const from = [i === 1 ? -0.9 : 0.9, 1.4, 0.1]; const p = L3(from, [0, 0.85, 0], k); p[1] += 0.2 * sin(Math.PI * k); s.position.set(...p); s.rotation.set(u * 25, u * 19 + i, 0); pop(s, S(t, t + 0.03, u) * (1 - S(t + 0.13, t + 0.155, u))); });
  } };
}
sketch('bottomless-bin-kernel-vfs', bucket, 1.03, 0.86, 0, 7);

// ================= kernel VFS: the walking tree pot
function treePot() {
  const [G, R] = stage(), CLAY = '#d8784a', CD = '#a8502c', BARK = '#8a6248', LEAF = '#5ab85a', LEAF2 = '#86d86a';
  R.rotation.y = 0.15;
  const SX = 0.45;
  rod(R, BARK, [SX, 0, 0], [SX, 0.34, 0], 0.42, 0.34); rod(R, '#d8b888', [SX, 0.34, 0], [SX, 0.36, 0], 0.31); for (const a of [0.5, 2.6, 4.4]) rod(R, BARK, [SX + cos(a) * 0.3, 0.14, sin(a) * 0.3], [SX + cos(a) * 0.56, 0.03, sin(a) * 0.56], 0.085, 0.04);
  const P = loose(grp(R)); P.scale.setScalar(1.18);
  const feet = [-0.17, 0.17].map((x) => ball(P, '#5a3424', 0.13, x, 0.07, 0.1, 1.15, 0.55, 1.4));
  const pot = grp(P, 0, 0.14, 0); add(pot, new THREE.CylinderGeometry(0.38, 0.27, 0.48, 18), CLAY, 0, 0.24, 0); rod(pot, CD, [0, 0.46, 0], [0, 0.56, 0], 0.43); rod(pot, '#4a3024', [0, 0.55, 0], [0, 0.575, 0], 0.36);
  const eyes = [-0.13, 0.13].map((x) => eye(pot, x, 0.26, 0.3, 0.1));
  const trunk = grp(pot, 0, 0.56, 0); rod(trunk, BARK, [0, 0, 0], [0, 0.62, 0], 0.07, 0.05);
  const branches = [[-1, 0.26, 1.2, 0.56], [1, 0.34, 1.15, 0.54], [-1, 0.48, 0.65, 0.5], [1, 0.54, 0.6, 0.5], [0, 0.62, 0, 0.36]].map(([k, y, tilt, len], i) => { const g = grp(trunk, 0, y, i === 4 ? 0 : (i % 2 ? 0.02 : -0.02)); rod(g, BARK, [0, 0, 0], [0, len, 0], 0.035, 0.025); const leaf = grp(g, 0, len, 0); ball(leaf, i % 2 ? LEAF : LEAF2, 0.2, 0, 0, 0, 1, 0.95, 0.9); return { g, k, tilt, leaf }; });
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const x = kf(u, [[0, -0.66], [0.02, -0.66], [0.18, -0.3], [0.21, -0.3], [0.31, SX], [0.74, SX], [0.84, -0.3], [0.87, -0.3], [0.98, -0.66], [1, -0.66]]);
    const walk = env(u, 0.01, 0.04, 0.16, 0.19) + env(u, 0.85, 0.88, 0.96, 0.99), step = sin(u * TAU * 20) * walk;
    const up = S(0.21, 0.31, u), dn = S(0.74, 0.84, u), y = 0.36 * (up - dn) + 0.3 * (sin(Math.PI * up) + sin(Math.PI * dn));
    const squat = bump(u, 0.17, 0.23) + bump(u, 0.3, 0.36) + bump(u, 0.7, 0.76) + bump(u, 0.83, 0.89);
    P.position.set(x, y, 0);
    feet.forEach((f, i) => { const s = i ? step : -step; f.position.y = 0.07 + 0.13 * max(0, s); });
    pot.position.y = 0.14 + 0.05 * Math.abs(step) - 0.05 * S(0.33, 0.37, u) * (1 - S(0.68, 0.72, u)); pot.rotation.z = 0.09 * step; pot.scale.set(1 + 0.1 * squat, 1 - 0.13 * squat + 0.012 * br, 1 + 0.1 * squat);
    const open = S(0.37, 0.5, u) * (1 - S(0.62, 0.7, u));
    trunk.scale.y = 0.72 + 0.22 * open + 0.06 * bump(u, 0.48, 0.55);
    trunk.rotation.z = -0.1 * step + 0.04 * sin(u * TAU * 3);
    branches.forEach((b, i) => { const o = S(0.37 + 0.022 * i, 0.47 + 0.022 * i, u) * (1 - S(0.62, 0.7, u)); b.g.rotation.z = -b.k * L(0.14, b.tilt, o) + 0.03 * sin(u * TAU * 4 + i); b.leaf.scale.setScalar(0.62 + 0.75 * o + 0.12 * bump(u, 0.48 + 0.02 * i, 0.56 + 0.02 * i)); });
    eyes.forEach((e) => { const happy = env(u, 0.46, 0.5, 0.6, 0.64); e.scale.y = blink(u, 8, 0.1, 0.8) * (1 - 0.8 * happy); e.userData.look(0.7 * env(u, 0.04, 0.08, 0.28, 0.33) - 0.7 * env(u, 0.72, 0.76, 0.94, 0.98), 0.6 * env(u, 0.36, 0.4, 0.44, 0.48)); });
  } };
}
sketch('mount-pot-kernel-vfs', treePot, 1.38, 1.2, 0, 8);

// ================= kernel VFS: the trolley that fits any rail
function trolley() {
  const [G, R] = stage(-0.55), OR = '#ff8a2a', OD = '#c05a1a', RAIL = '#aab4c8'; R.position.x = 0.14;
  const NZ = -0.68, WZ = 0.66, NG = 0.3, WG = 0.62, K = 1.35; // the two tracks' middles and half-gauges
  for (const [z, g] of [[NZ, NG], [WZ, WG]]) for (const s of [-1, 1]) bx(R, RAIL, 1.95, 0.07, 0.07, 0, 0.075, z + s * g);
  const sleepers = [[NZ, NG], [WZ, WG]].flatMap(([z, g]) => Array.from({ length: 6 }, (_, i) => ({ i, o: loose(bx(R, '#6a4a3a', 0.13, 0.04, g * 2 + 0.24, 0, 0.02, z)) })));
  const P = loose(grp(R)); P.scale.setScalar(K);
  const body = grp(P, 0, 0.42, 0); bx(body, OR, 0.86, 0.36, 0.42, 0, 0.14, 0); bx(body, OD, 0.9, 0.08, 0.46, 0, -0.04, 0); bx(body, '#20303c', 0.04, 0.17, 0.36, 0.44, 0.17, 0);
  const es = [-0.11, 0.11].map((z) => sideEye(body, 0.47, 0.19, z, 0.095));
  const lamp = grp(body, -0.18, 0.32, 0); rod(lamp, INK, [0, 0, 0], [0, 0.18, 0], 0.025); ball(lamp, '#ffd84a', 0.075, 0, 0.21, 0);
  const axles = [-0.3, 0.3].map((x) => { const rodg = link(P, '#d8dce8', 0.065); const strut = link(P, '#d8dce8', 0.06); const wheels = [-1, 1].map((s) => { const w = grp(P); const spin = grp(w); add(spin, new THREE.CylinderGeometry(0.2, 0.2, 0.1, 18), '#343844').rotation.x = Math.PI / 2; bx(spin, '#d8dce8', 0.27, 0.05, 0.12, 0, 0, 0); return { w, spin, s }; }); return { x, rodg, strut, wheels }; });
  const sparks = loose(grp(R)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(sparks, '#fff27a', 0.05, cos(a) * 0.55, 0, sin(a) * 0.55); }
  return { G, tick(u) {
    const a = S(0.2, 0.34, u), b = S(0.68, 0.82, u), over = a - b;
    const z = L(NZ, WZ, over), hop = 0.75 * (sin(Math.PI * a) + sin(Math.PI * b));
    const gauge = L(NG / K, WG / K, S(0.36, 0.43, u) - S(0.84, 0.91, u));
    const click = bump(u, 0.39, 0.47) + bump(u, 0.87, 0.95);
    const crouch = bump(u, 0.14, 0.22) + bump(u, 0.33, 0.39) + bump(u, 0.62, 0.7) + bump(u, 0.81, 0.87);
    P.position.set(0, max(0, hop) * 0.75 - 0.035, z);
    body.position.y = 0.42 - 0.08 * crouch + 0.012 * sin(u * TAU * 20); body.rotation.x = 0.1 * click * sin(u * TAU * 30);
    axles.forEach((ax) => { place(ax.rodg, [ax.x, 0.31, -gauge], [ax.x, 0.31, gauge]); place(ax.strut, [ax.x, 0.31, 0], [ax.x, body.position.y, 0]); ax.wheels.forEach((w) => { w.w.position.set(ax.x, 0.31, w.s * gauge); w.spin.rotation.z = -u * TAU * 8; }); });
    sleepers.forEach(({ i, o }) => { const x = (((i * 0.36 - u * 0.36 * 18) % 2.16) + 2.16) % 2.16 - 1.08; o.position.x = x; pop(o, min(1, max(0, (0.96 - Math.abs(x)) * 6))); });
    es.forEach((e) => { e.scale.y = blink(u, 7, 0.1, 0.56) * (1 - 0.6 * click); e.userData.look(0, -0.7 * (sin(Math.PI * a) + sin(Math.PI * b)) * 0.8); });
    lamp.rotation.z = 0.3 * (sin(Math.PI * a) - sin(Math.PI * b)) + 0.06 * sin(u * TAU * 7);
    sparks.position.set(0, 0.2, z); pop(sparks, max(bump(u, 0.39, 0.46), bump(u, 0.87, 0.94)) * 1.25);
  } };
}
sketch('gauge-crab-kernel-vfs', trolley, 1.36, 0.66, 0, 7);

// Set e15: microarchitecture critters, revised (BRIEF-REVISE.md), and two new ones. Bodies copied from d8, d13, d14, c8, b8 and a9 at 005a9eec4.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline, tick as tickSign, cross, zed, pop, show, burst } from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const free = (o) => { o.userData.detached = true; return o; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 10), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 10, 32), c, x, y, z);
const disc = (p, c, r, h, x, y, z, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, h, 24), c, x, y, z);
const own = (o) => { o.material = o.material.clone(); return o.material.color; };
const C = (h) => new THREE.Color(h);
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; }; // local +x runs across the picture, +z faces the eye
/** an eye looking along dir; .look(dx, dy) moves the pupil, scale.y blinks */
function eye(p, x, y, z, r, dir = [0, 0, 1], white = '#ffffff') {
  const g = grp(p, x, y, z), d = new THREE.Vector3(...dir).normalize().multiplyScalar(r * 0.66);
  ball(g, white, r, 0, 0, 0); const q = ball(g, INK, r * 0.56, d.x, d.y, d.z);
  g.look = (dx, dy) => q.position.set(d.x + dx * r * 0.4, d.y + dy * r * 0.4, d.z);
  return g;
}
const shape = (p, c, pts, depth, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false }), c, x, y, z);

// ---------------------------------------------------------------- pipe bat: a note goes by on the pipe; it drops its old copy and takes the new one
function bat() {
  const { G, R } = stage(0.5);
  const FUR = '#c9864a', FUR2 = '#dca878', SKIN = '#6e3f63', PINK = '#f2a0b0', PY = 2.0, EX = 1.3;
  const pipe = grp(R); rod(pipe, '#3f7ea8', [-EX, PY, 0], [EX, PY, 0], 0.085);
  // the pipe runs between two chips
  for (const x of [-EX, EX]) { bx(pipe, '#2f6f5a', 0.5, 0.46, 0.2, x, PY, 0); bx(pipe, '#d6e2f2', 0.2, 0.2, 0.24, x, PY, 0); for (const s of [-1, 1]) for (const k of [-0.16, 0, 0.16]) bx(pipe, '#f0c860', 0.075, 0.13, 0.08, x + k, PY + s * 0.28, 0); }
  const B = grp(R);
  for (const s of [-1, 1]) { rod(B, FUR, [s * 0.14, 1.55, 0], [s * 0.16, PY - 0.09, 0], 0.06); add(B, new THREE.TorusGeometry(0.11, 0.04, 8, 16), PINK, s * 0.16, PY, 0).rotation.y = PI / 2; }
  ball(B, FUR, 0.34, 0, 1.33, 0, 1, 1.15, 0.85);
  const H = grp(B, 0, 0.86, 0.06); ball(H, FUR, 0.31, 0, 0, 0); ball(H, FUR2, 0.13, 0, 0.09, 0.27, 1.1, 0.8, 0.7); ball(H, INK, 0.048, 0, 0.06, 0.37);
  const eyes = [-1, 1].map((s) => eye(H, s * 0.13, -0.07, 0.25, 0.11));
  const ears = [-1, 1].map((s) => { const g = grp(H, s * 0.19, -0.19, -0.02), v = grp(g); add(v, new THREE.CylinderGeometry(0.06, 0.24, 0.46, 18, 1, true), FUR, 0, -0.23, 0); add(v, new THREE.CylinderGeometry(0.035, 0.16, 0.34, 16, 1, true), PINK, 0, -0.27, 0.04); add(v, new THREE.TorusGeometry(0.23, 0.03, 8, 22), FUR2, 0, -0.45, 0).rotation.x = PI / 2; return { g, s }; });
  const wings = [-1, 1].map((s) => { const g = grp(B, s * 0.27, 1.55, -0.06); shape(g, SKIN, [[0, 0.05], [s * 0.26, -0.1], [s * 0.3, -0.72], [s * 0.18, -0.58], [s * 0.1, -0.76], [s * 0.02, -0.56], [s * -0.06, -0.66], [s * -0.04, -0.2]], 0.04); rod(g, FUR, [0, 0.04, 0.02], [s * 0.26, -0.1, 0.02], 0.04); rod(g, FUR, [s * 0.26, -0.1, 0.02], [s * 0.3, -0.72, 0.02], 0.022); return { g, s }; });
  const note = (c, ink) => { const g = free(grp(R)); bx(g, '#f4f6ff', 0.46, 0.38, 0.05, 0, 0, 0); bx(g, c, 0.37, 0.29, 0.07, 0, 0, 0); for (const y of [0.065, -0.065]) bx(g, ink, 0.26, 0.055, 0.09, 0, y, 0); return g; };
  const COL = [['#ffd23f', '#3a2410'], ['#4fd66a', '#10351c']];
  const worn = COL.map((c) => note(...c)), pass = COL.map((c) => note(...c));
  const no = free(grp(R)); no.rotation.y = 0; const mark = cross(no, '#ff3b30', 0.56);
  const CHEST = [0, 1.3, 0.38];
  return { G, tick(u) {
    // two turns of the same story: yellow is out of date when green goes by, then green when yellow does
    const h = u < 0.5 ? 0 : 1, v = (u - h * 0.5) * 2, old = worn[h], fresh = worn[1 - h];
    const px = kf(v, [[0.06, -EX + 0.2], [0.4, -0.5], [0.52, 0], [0.62, 0.1], [0.86, EX - 0.2]]);
    pass.forEach((o, i) => { o.position.set(px, PY + 0.02, 0.24); size(o, i === 1 - h ? env(v, 0.06, 0.13, 0.79, 0.86) : 0); });
    // the old one is crossed out and falls
    const f = S(0.36, 0.5, v); old.position.set(0, L(CHEST[1], 0.16, f * f), L(CHEST[2], 0.62, S(0, 0.4, f))); old.rotation.set(-0.5 * f, 0, 0.35 * f); size(old, 1 - S(0.5, 0.58, v));
    no.position.copy(old.position); no.position.z += 0.14; no.rotation.z = old.rotation.z; show(mark, pop(0.24, 0.57, v, 0.06));
    // a copy of the one going by comes down on to its chest
    const d = S(0.54, 0.72, v); fresh.position.set(L(0.02, 0, d), L(PY + 0.02, CHEST[1], d), L(0.3, CHEST[2], d) + 0.12 * sin(PI * d)); fresh.rotation.set(0, 0, 0); size(fresh, v < 0.54 ? 0 : 1 + 0.18 * bump(v, 0.7, 0.8));
    const br = sin(u * TAU * 4), hear = env(v, 0.08, 0.18, 0.4, 0.52), glad = bump(v, 0.7, 0.84);
    B.scale.set(1 + 0.012 * br, 1, 1);
    H.position.y = 0.86 + 0.008 * br; H.rotation.z = 0.2 * hear - 0.12 * env(v, 0.66, 0.72, 0.8, 0.88);
    ears.forEach(({ g, s }) => { g.rotation.z = s * (0.42 + (s < 0 ? 1.1 : 0.35) * hear + 0.03 * br + 0.2 * glad); });
    wings.forEach(({ g, s }) => { g.rotation.z = s * (0.12 + 0.9 * env(v, 0.32, 0.4, 0.48, 0.6) + 0.35 * glad); });
    const lx = kf(v, [[0.06, 0], [0.14, -1], [0.26, -0.6], [0.34, 0], [0.55, 0], [0.7, 0.3], [0.82, 1], [0.94, 0]]), ly = kf(v, [[0.06, 0], [0.14, 0.9], [0.26, 0.9], [0.34, 1], [0.44, -1], [0.52, -0.6], [0.6, 1], [0.86, 0.8], [0.96, 0]]);
    eyes.forEach((e) => { e.look(lx, ly); e.scale.y = blink(v, 3.5, 0.02, 0.9); });
  } };
}
sketch('bat-bus-fabric--rev', bat, 1.45, 1.07, 0, 7);

// ---------------------------------------------------------------- finish-first crossing: the second cart waits until the first has its tick
function keeper() {
  const { G, R } = stage(1.45), ST = '#ff3b4e', KX = -0.45, AX = 0.39, KZ = -0.55, CZ = 0.34;
  free(bx(R, '#454c68', 3.3, 0.04, 0.72, 0, -0.03, CZ)); for (const x of [-1.3, -0.8, 0.3, 0.8, 1.3]) free(bx(R, PALE, 0.24, 0.012, 0.06, x, 0, CZ));
  const Y = grp(R, KX, 0, KZ), body = grp(Y);
  const feet = [-1, 1].map((k) => ({ k, f: ball(Y, '#5a4a66', 0.15, k * 0.24, 0.09, 0, 1.5, 0.65, 1.1), leg: link(Y, '#c9cede', 0.07) }));
  rod(body, PALE, [0, 0.32, 0], [0, 1.45, 0], 0.2, 0.15); for (const y of [0.55, 0.85]) disc(body, ST, 0.205 - (y - 0.32) * 0.042, 0.13, 0, y, 0); ball(body, '#e8b923', 0.21, 0, 0.34, 0);
  const head = grp(body, 0, 1.68, 0); head.rotation.y = -0.5; bx(head, '#3a3f5a', 0.7, 0.46, 0.34, 0, 0, 0);
  const lamps = [-1, 1].map((k) => { const g = grp(head, k * 0.17, 0, 0.18), w = ball(g, PALE, 0.145, 0, 0, 0, 1, 1, 0.55), q = ball(g, INK, 0.075, 0, 0, 0.075, 1, 1, 0.5); return { g, q, c: own(w) }; });
  rod(body, '#3a3f5a', [0, 0.66, 0], [AX, 0.66, 0.12], 0.07);
  const arm = grp(Y, AX, 0.66, 0.12); ball(arm, '#3a3f5a', 0.12, 0, 0, 0); for (let i = 0; i < 5; i++) bx(arm, i % 2 ? PALE : ST, 0.17, 0.17, 0.2, 0, 0, 0.16 + i * 0.2); ball(arm, ST, 0.13, 0, 0, 1.13);
  const cart = (col) => { const c = free(grp(R)); bx(c, col, 0.48, 0.3, 0.38, 0, 0.27, 0); ball(c, PALE, 0.1, 0.12, 0.47, 0); const w = [-0.16, 0.16].flatMap((x) => [-0.21, 0.21].map((z) => { const q = grp(c, x, 0.12, z); ball(q, INK, 0.12, 0, 0, 0, 1, 1, 0.5); ball(q, PALE, 0.035, 0.05, 0, Math.sign(z) * 0.065); return q; })); return { c, w }; };
  const first = cart('#ffa92e'), second = cart('#38b6ff');
  const done = free(grp(R)); done.rotation.y = -0.9; const mark = tickSign(done, '#6fdc6a', 0.85);
  const WHITE = C(PALE), RED = C('#ff5566'), GRN = C('#4dff8a');
  const put = (k, x, s) => { k.c.position.set(x, 0.015 * Math.abs(sin(x * 16)), CZ); show(k.c, s * 1.25); k.w.forEach((w) => (w.rotation.z = -x / 0.15)); };
  return { G, tick(u) {
    // the first goes under the raised arm; the arm comes down behind it; it gets to the end and has its tick; only then the second may go
    const x1 = kf(u, [[0, -1.38], [0.24, 0.35], [0.46, 1.3]]), x2 = kf(u, [[0.16, -1.38], [0.36, -0.62], [0.66, -0.62], [0.95, 1.3]]);
    put(first, x1, S(0, 0.05, u) * (1 - S(0.61, 0.67, u))); put(second, x2, S(0.14, 0.2, u) * (1 - S(0.94, 0.995, u)));
    done.position.set(1.3, 1.2, CZ); show(mark, pop(0.46, 0.67, u));
    const down = kf(u, [[0.21, 0], [0.29, 1.05], [0.32, 1], [0.58, 1], [0.61, 1.04], [0.69, 0]]);
    arm.rotation.x = L(-PI / 2, 0, down);
    body.position.y = 0.012 * sin(u * TAU * 6) + 0.07 * bump(u, 0.55, 0.65);
    feet.forEach((f) => place(f.leg, [f.k * 0.1, 0.34 + body.position.y, 0], [f.k * 0.24, 0.1, 0]));
    const red = env(u, 0.22, 0.28, 0.54, 0.58), green = env(u, 0.56, 0.6, 0.94, 1);
    const lx = kf(u, [[0, -0.9], [0.12, -0.7], [0.24, 0.6], [0.3, -0.8], [0.38, -0.8], [0.45, 0.9], [0.56, 0.9], [0.64, -0.8], [0.72, -0.5], [0.92, 0.9], [1, -0.9]]);
    lamps.forEach(({ g, q, c }) => { c.copy(WHITE).lerp(RED, red).lerp(GRN, green); g.scale.y = blink(u, 7, 0.34, 0.8); q.position.x = lx * 0.062; });
  } };
}
sketch('finish-first-door-microcode--rev', keeper, 1.68, 0.98, 0, 7);

// ---------------------------------------------------------------- a shoal in single file: it makes for the upper hole, that shuts, they burst on it; others take the open one
function fishes() {
  const { G, R } = stage(0.95), LOW = 0.55, HIGH = 1.55;
  const mk = (col) => { const g = free(grp(R)), b = grp(g); b.scale.setScalar(0.96); g.rotation.order = 'YXZ';
    ball(b, col, 0.24, 0, 0, 0, 1.15, 1, 0.75); ball(b, PALE, 0.15, 0.05, -0.09, 0, 1.3, 0.7, 0.9);
    const tail = grp(b, -0.24, 0, 0), t = add(tail, new THREE.ConeGeometry(0.17, 0.24, 4), col, -0.09, 0, 0); t.rotation.z = -PI / 2; t.scale.z = 0.3;
    return { g, tail, eyes: [-1, 1].map((s) => eye(b, 0.13, 0.05, s * 0.15, 0.09, [0.5, 0, s])) }; };
  const FX = 0.92, WALL = '#4a5f96', HOLE = 0.37;
  bx(R, WALL, 0.75, 2.2, 1.1, FX + 0.375, 1.1, 0);
  for (const y of [LOW, HIGH]) { const o = torus(R, '#a9bde6', HOLE, 0.06, FX, y, 0); o.rotation.y = PI / 2; const d = disc(R, '#0d1220', HOLE, 0.03, FX - 0.005, y, 0); d.rotation.z = PI / 2; }
  // the lid hangs from a hinge over the upper hole; it stands straight out while open
  const lid = grp(R, FX - 0.07, HIGH + 0.42, 0); rod(lid, '#a9bde6', [0, 0, -0.2], [0, 0, 0.2], 0.05); const plate = disc(lid, '#ff4a4f', 0.4, 0.07, 0, -0.42, 0); plate.rotation.z = PI / 2;
  for (const k of [-1, 1]) bx(lid, '#ffffff', 0.03, 0.5, 0.11, -0.045, -0.42, 0).rotation.x = k * PI / 4;
  const N = 3, wrong = [...Array(N)].map(() => mk('#ffa03a')), good = [...Array(N)].map(() => mk('#4fc3f0'));
  const HIT = 0.56, K = 7.5, GAP = 0.7, X0 = -1.7;
  const pops = wrong.map(() => { const at = face(R, HIT, HIGH, 0); at.rotation.y = -0.4; return burst(at, 7, (g, i) => ball(g, '#cfefff', i % 2 ? 0.075 : 0.1, 0, 0, 0), 0.45, -0.2); });
  return { G, tick(u) {
    const shut = kf(u, [[0.13, 0], [0.2, 1.05], [0.225, 0.97], [0.25, 1], [0.86, 1], [0.95, 0]]);
    let knock = 0;
    wrong.forEach((f, i) => { const x = X0 + K * u - i * GAP, t = (HIT + i * GAP - X0) / K; // t: when its nose meets the lid
      const sq = S(t - 0.012, t + 0.012, u), alarm = S(0.17, 0.22, u);
      f.g.position.set(min(x, HIT), HIGH + 0.04 * sin(u * TAU * 6 - i), 0); size(f.g, u > t + 0.012 ? 0 : S(X0 - 0.05, X0 + 0.45, x)); f.g.scale.x *= 1 - 0.3 * sq;
      f.eyes.forEach((e) => { e.scale.setScalar(1 + 0.4 * alarm); e.look(0.3 * alarm, 0); }); f.tail.rotation.y = 0.55 * sin(u * TAU * 21 - i);
      pops[i]((u - t - 0.008) / 0.13); knock += bump(u, t - 0.005, t + 0.05); });
    lid.rotation.z = -PI / 2 * (1 - shut) + 0 * knock; plate.scale.y = 1 + 0.5 * knock;
    good.forEach((f, i) => { const x = X0 + K * (u - 0.39) - i * GAP; f.g.position.set(x, LOW + 0.04 * sin(u * TAU * 6 - i), 0); size(f.g, S(X0 - 0.05, X0 + 0.45, x) * (x > FX + 0.4 ? 0 : 1));
      f.eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.6 + i * 0.03); }); f.tail.rotation.y = 0.55 * sin(u * TAU * 21 - i); });
  } };
}
sketch('stage-fish-uarch--rev', fishes, 1.5, 1.12, 0, 7);

// ---------------------------------------------------------------- two-headed turtle: one eats while the other dozes until its own fish turns up
function turtle() {
  const { G, R } = stage(0.55), SKIN = '#8cc25a', SKIN2 = '#5f9143', CHEEK = '#f2c83a', SH = '#2f8f83', SH2 = '#8fe0c8';
  const B = grp(R), body = grp(B); // faces the viewer
  ball(body, SH, 0.6, 0, 0.12, -0.12, 1.12, 0.72, 0.9); const rim = torus(body, SH2, 0.62, 0.075, 0, 0.0, -0.08); rim.rotation.x = PI / 2; rim.scale.set(1.12, 0.95, 1); ball(body, '#e8d99a', 0.55, 0, -0.03, -0.06, 1.1, 0.35, 0.95);
  for (const [x, y, z] of [[0, 0.53, -0.08], [-0.38, 0.4, 0.02], [0.38, 0.4, 0.02]]) ball(body, SH2, 0.15, x, y, z, 1.15, 0.5, 1).rotation.z = -x * 1.5;
  const fl = [[-1, 0.18], [1, 0.18], [-1, -0.5], [1, -0.5]].map(([s, z]) => { const big = z > 0, g = grp(B, s * 0.55, -0.06, z); ball(g, SKIN, big ? 0.4 : 0.26, s * (big ? 0.34 : 0.2), 0, 0, 1.25, 0.24, 0.55); return { g, s, big }; });
  const heads = [-1, 1].map((s) => {
    const neck = link(B, SKIN, 0.14, 0.125), root = ball(B, SKIN, 0.17, s * 0.2, 0.08, 0.5), H = grp(B); H.rotation.order = 'YZX'; H.scale.setScalar(1.22); // the head looks along its own +x
    ball(H, SKIN, 0.25, 0, 0, 0, 1.2, 1, 1); for (const k of [-1, 1]) ball(H, CHEEK, 0.085, 0.04, -0.08, k * 0.205, 1.4, 0.8, 0.5);
    const jaw = grp(H, 0.05, -0.12, 0); ball(jaw, SKIN2, 0.17, 0.1, -0.03, 0, 1.15, 0.45, 0.95);
    const eyes = [-1, 1].map((k) => eye(H, 0.12, 0.13, k * 0.155, 0.1, [0.75, 0, k * 0.6]));
    const lids = [-1, 1].map((k) => { const l = grp(H, 0.12, 0.13, k * 0.155); ball(l, SKIN, 0.112, 0, 0, 0); tube(l, INK, [[0.01, -0.02, k * 0.115], [0.075, -0.045, k * 0.088], [0.115, -0.02, k * 0.02]], 0.02); return l; });
    const zs = [0, 1].map(() => { const at = face(G, 0, 0, 0); return { at, z: zed(at, '#e4f0ff', 1) }; });
    const fish = free(grp(B)); ball(fish, '#ff9a3d', 0.17, 0, 0, 0, 1.3, 0.95, 0.7); const tl = grp(fish, -0.2, 0, 0), t = add(tl, new THREE.ConeGeometry(0.15, 0.2, 4), '#ff7a2a', -0.07, 0, 0); t.rotation.z = -PI / 2; t.scale.z = 0.3; for (const k of [-1, 1]) { ball(fish, '#ffffff', 0.055, 0.11, 0.04, k * 0.09); ball(fish, INK, 0.032, 0.13, 0.04, k * 0.125); }
    return { s, neck, root, H, jaw, eyes, lids, zs, fish, tl };
  });
  const w = new THREE.Vector3(), right = new THREE.Vector3(cos(0.55), 0, -sin(0.55));
  return { G, tick(u) {
    const bob = 0.04 * sin(u * TAU * 2);
    B.position.set(0, 0.5 + bob, 0);
    heads.forEach((h, i) => {
      // its own clock: the fish swims up from far off while it dozes, bumps its nose at 0.5, and is eaten
      const v = frac(u + (i ? 0.5 : 0)), awake = v > 0.3 ? S(0.5, 0.545, v) : 1 - S(0.02, 0.09, v), snap = bump(v, 0.55, 0.65), chew = env(v, 0.64, 0.67, 0.86, 0.92) * sin(v * TAU * 14);
      const nap = 1 - awake, nudge = bump(v, 0.485, 0.55);
      const at = [h.s * (0.6 + 0.05 * snap - 0.03 * nudge), L(0.62, 0.92, awake) + 0.02 * sin(u * TAU * 4 + i * 2) * nap + 0.03 * chew, 0.62];
      h.H.position.set(...at); h.H.rotation.y = h.s > 0 ? -0.6 : PI + 0.6; h.H.rotation.z = L(-0.22, 0.04, awake) + 0.05 * chew;
      place(h.neck, [h.s * 0.2, 0.08, 0.5], [at[0] - h.s * 0.06, at[1] - 0.08, at[2] - 0.02]);
      h.jaw.rotation.z = -0.85 * bump(v, 0.55, 0.64) - 0.25 * max(0, chew);
      const open = awake * blink(v, 7, 0.76);
      h.eyes.forEach((e) => { e.scale.setScalar(1 + 0.2 * snap); e.look(0, -0.4 * awake); }); h.lids.forEach((l) => { l.scale.set(1, max(0.001, 1 - open), 1); l.position.y = 0.13 + 0.1 * open; l.visible = open < 0.9; });
      B.updateMatrixWorld(true);
      const top = h.H.getWorldPosition(new THREE.Vector3());
      h.zs.forEach((q, j) => { const k = frac(u * 6 + j / 2 + i * 0.25); q.at.position.copy(top).addScaledVector(right, h.s * (0.06 + 0.3 * k)); q.at.position.y += 0.42 + 0.6 * k; show(q.z, S(0.6, 0.95, nap) * S(0, 0.22, k) * (1 - S(0.8, 1, k)) * (0.32 + 0.18 * k)); });
      // the fish
      h.H.localToWorld(w.set(0.46, -0.06, 0)); B.worldToLocal(w);
      const far = [h.s * 1.66, 0.6, 0.66], p = S(0.02, 0.5, v), eaten = S(0.6, 0.64, v);
      const nose = [h.s * 1.14, 0.56 + 0.03 * sin(u * TAU * 10), 0.8], near = L3(far, nose, min(1, 0.35 * (v / 0.5) + 0.65 * p));
      const inn = S(0.56, 0.62, v); h.fish.position.set(L(near[0], w.x - h.s * 0.12, inn), L(near[1], w.y, inn), L(near[2], w.z, inn));
      h.fish.rotation.y = h.s > 0 ? PI : 0; h.tl.rotation.y = 0.6 * sin(u * TAU * 16 + i); size(h.fish, S(0.0, 0.06, v) * (1 - eaten));
    });
    // whichever head is up, the same flippers row
    fl.forEach((f) => { const a = u * TAU * 6 - (f.big ? 0 : 1.2); f.g.rotation.z = f.s * (-0.12 + (f.big ? 0.32 : 0.2) * sin(a)); f.g.rotation.y = f.s * ((f.big ? -0.35 : 0.5) + 0.18 * cos(a)); });
  } };
}
sketch('tortoise-uarch--rev', turtle, 1.7, 0.95, 0, 7);

// ---------------------------------------------------------------- bubble: the empty place in the line; the stamp goes straight through it
function bubble() {
  const { G, R } = stage(0.5), RIM = '#e8fbff', BLUE = '#7fd8ff', GAP = 0.76;
  free(bx(R, '#3a4a78', 3.7, 0.08, 0.8, 0, -0.04, 0));
  // the stamp hangs from a bracket behind the line
  const post = free(grp(R)); bx(post, '#56648c', 0.2, 2.1, 0.16, 0, 1.05, -0.56); bx(post, '#56648c', 0.26, 0.2, 0.7, 0, 2.05, -0.26);
  const st = grp(post), head = grp(st); rod(st, '#cfd8ea', [0, 0.1, 0], [0, 1.2, 0], 0.07); disc(head, '#e8344a', 0.2, 0.16, 0, 0.08, 0); disc(head, '#ff7a86', 0.13, 0.1, 0, 0.2, 0, 0.08);
  const items = [...Array(8)].map((_, i) => {
    const g = free(grp(R)), hollow = i % 4 === 0;
    if (!hollow) { bx(g, '#ffb03a', 0.54, 0.46, 0.54, 0, 0.23, 0); bx(g, '#8a4f1c', 0.57, 0.07, 0.57, 0, 0.09, 0); bx(g, '#8a4f1c', 0.57, 0.07, 0.57, 0, 0.37, 0); const seal = disc(g, '#e8344a', 0.2, 0.07, 0, 0.49, 0); return { g, i, hollow, seal }; }
    const ring = grp(g, 0, 0.42, 0), q = grp(ring); q.rotation.x = 0.28; const o = torus(q, RIM, 0.37, 0.085); o.rotation.x = PI / 2; const o2 = torus(q, BLUE, 0.31, 0.04); o2.rotation.x = PI / 2;
    const e = eye(ring, 0, -0.03, 0.43, 0.17, [0, 0, 1]);
    const at = face(g, 0, 0.42, 0), fx = burst(at, 8, (b, j) => ball(b, j % 2 ? RIM : BLUE, 0.085, 0, 0, 0), 0.62);
    return { g, i, hollow, ring, e, fx };
  });
  return { G, tick(u) {
    const t = u * 4, n = floor(t) % 4, f = t - floor(t); // four beats: everybody hops one place, then the stamp comes down
    const hop = S(0.02, 0.32, f), air = sin(PI * min(1, max(0, (f - 0.02) / 0.3)));
    const under = items.find((q) => ((q.i + n + 1) % 8) - 3 === 0), low = under.hollow ? 0.02 : 0.5;
    const press = kf(f, [[0.4, 0], [0.55, 1], [0.66, 1], [0.86, 0]]); st.position.y = L(1.12, low, press);
    const squash = bump(f, 0.5, 0.7);
    items.forEach((q) => {
      const p = ((q.i + n) % 8) - 3 + hop; // -3 .. 5
      const x = p * GAP, s = q.hollow ? S(-2.5, -2.05, p) * (p < 2 ? 1 : 0) : S(-2.5, -2.05, p) * (1 - S(2.05, 2.45, p));
      const here = ((q.i + n + 1) % 8) - 3 === 0;
      q.g.position.set(x, 0.24 * air, 0);
      if (q.hollow) {
        q.g.visible = p > -2.6 && p < 3.2; const last = ((q.i + n) % 8) - 3; const done = last === 1 ? S(0.5, 0.56, f) : last >= 2 ? 1 : 0;
        size(q.ring, s * (1 - done) * (1 + (last === 1 ? 0.25 * bump(f, 0.38, 0.58) : 0))); q.ring.position.y = 0.42 + 0.03 * sin(u * TAU * 8);
        q.fx(last === 1 ? (f - 0.5) / 0.4 : 0);
        q.e.look(p < -0.5 ? 0.9 : 0, here ? 1 : 0); q.e.scale.y = blink(f, 1.5, here ? 0.8 : 0.4); q.e.scale.x = 1;
      } else { size(q.g, s); q.g.scale.y *= here ? 1 - 0.14 * squash : 1 - 0.1 * bump(f, 0.28, 0.42); const got = p > 0.01 || (here && f > 0.56); q.seal.visible = got; }
    });
  } };
}
sketch('hollow-bubble-uarch--rev', bubble, 1.74, 1.02, 0, 6);

// ---------------------------------------------------------------- fever: the heat a busy chip gives off sits down on it, and it slows to a crawl
function fever() {
  const { G, R } = stage(0.5);
  const M = grp(R), box = bx(M, '#3f6f9c', 1.15, 1.15, 0.34, 0, 0.83, 0), mcol = own(box);
  for (const k of [-0.36, 0, 0.36]) { for (const s of [-1, 1]) bx(M, '#cfd8ea', 0.2, 0.13, 0.14, s * 0.66, 0.83 + k, 0); bx(M, '#cfd8ea', 0.13, 0.28, 0.14, k, 0.14, 0); }
  const dial = disc(M, '#14213a', 0.46, 0.05, 0, 0.83, 0.18); dial.rotation.x = PI / 2;
  const hands = [PALE, '#9aa6c0', '#66738f', '#42506e'].map((c, i) => { const g = grp(M, 0, 0.83, 0.23 - i * 0.008); bx(g, c, 0.11, 0.42, 0.03, 0, 0.18, 0); return g; }); ball(M, '#ff5d6c', 0.085, 0, 0.83, 0.24);
  const H = free(grp(R)); const flame = (p, c, k, seg) => { const P = [[0.001, 0], [0.26, 0.03], [0.45, 0.17], [0.52, 0.38], [0.45, 0.62], [0.28, 0.84], [0.12, 1.06], [0.001, 1.26]].map(([a, b]) => new THREE.Vector2(a * k, b * k)); const g = new THREE.LatheGeometry(new THREE.SplineCurve(P).getPoints(seg), 24); return add(p, g, c); };
  const body = flame(H, '#ff7a26', 1, 30), base = body.geometry.attributes.position.clone(); ball(H, '#ffd84a', 0.34, 0, 0.36, 0.23, 1, 0.95, 0.95); const ring = grp(H, 0, 0.13, 0); { const o = torus(ring, '#ff4a4f', 0.45, 0.085); o.rotation.x = PI / 2; }
  const sway = (a, b) => { const P = body.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const y = base.getY(i), k = S(0.45, 1.26, y); P.setXYZ(i, base.getX(i) + k * (0.16 * a), y + 0.1 * k * b, base.getZ(i)); } P.needsUpdate = true; body.geometry.computeVertexNormals(); };
  const eyes = [-1, 1].map((k) => eye(H, k * 0.15, 0.45, 0.5, 0.125));
  const speed = (u) => kf(u, [[0, 1.4], [0.1, 3.0], [0.4, 3.2], [0.52, 0.12], [0.8, 0.12], [0.92, 0.7], [1, 1.4]]); // turns a second
  const T = [0]; for (let i = 1; i <= 800; i++) T.push(T[i - 1] + speed((i - 0.5) / 800));
  const turns = Math.round(T[800] / 800 * 7), ang = (u) => { const v = u * 800, i = min(799, floor(v)); return (T[i] + (T[i + 1] - T[i]) * (v - i)) / T[800] * turns * TAU; };
  return { G, tick(u) {
    const a = ang(u), v = speed(u); hands.forEach((h, i) => { h.rotation.z = -a + i * 0.3 * S(0.5, 3, v); h.visible = i === 0 || v > 0.6; });
    const hot = kf(u, [[0.04, 0], [0.4, 1], [0.52, 1], [0.84, 0.05], [1, 0]]); mcol.copy(C('#3f6f9c')).lerp(C('#ff4a34'), hot);
    const busy = S(1.2, 3, v), weigh = env(u, 0.42, 0.5, 0.76, 0.84);
    M.position.x = 0.018 * sin(u * TAU * 70) * busy; M.scale.y = 1 - 0.1 * weigh - 0.06 * bump(u, 0.42, 0.52);
    const top = 1.405 * M.scale.y;
    // a wisp over the chip; the hotter the chip, the bigger it grows; then it drops on to the chip and stays till that is cool
    const big = kf(u, [[0, 0.42], [0.08, 0.42], [0.38, 1.05], [0.6, 1.05], [0.84, 0.5], [1, 0.42]]);
    const lift = kf(u, [[0, 0.28], [0.3, 0.3], [0.38, 0.42], [0.47, 0], [0.76, 0], [0.88, 0.3], [1, 0.28]]);
    H.position.set(0, top + 0.02 + lift, 0); H.scale.setScalar(big); const sq = bump(u, 0.45, 0.56); H.scale.x *= 1 + 0.16 * sq; H.scale.y *= 1 - 0.18 * sq;
    ring.scale.setScalar(1 + 0.05 * sin(u * TAU * 8));
    sway(sin(u * TAU * 9), sin(u * TAU * 7 + 1));
    eyes.forEach((e) => { e.look(0, -0.9 * env(u, 0.1, 0.18, 0.44, 0.5)); e.scale.y = min(blink(u, 7, 0.05, 0.88), 1 - 0.55 * env(u, 0.52, 0.56, 0.72, 0.78)); });
  } };
}
sketch('fever-haze-uarch--rev', fever, 1.66, 1.5, 0, 7);

// ---------------------------------------------------------------- cache-line pelican: it wants the gold fish and comes up with the whole row; the rest are there for afterwards
const FISH = [[0.5, 0], [0.46, 0.22], [0.22, 0.07], [0, 0.24], [-0.28, 0.2], [-0.5, 0], [-0.28, -0.2], [0, -0.24], [0.22, -0.07], [0.46, -0.22]].map(([x, y]) => [-x, y]);
function pelican() {
  const G = new THREE.Group(), white = '#f6f3ea', grey = '#c9cbd8', bill = '#f08a3c', pouch = '#ffd25a', foot = '#f07858', T = 7;
  const tb = (t, a, b) => (t > a && t < b ? sin((PI * (t - a)) / (b - a)) ** 2 : 0), wob = (t, a, f = 17, d = 6) => (t > a ? sin((t - a) * f) * Math.exp(-(t - a) * d) : 0);
  bx(G, '#1f5f8a', 3.1, 0.08, 1.1, 0.12, -0.04, 0); for (const [x, z] of [[-1.1, 0.42], [0.9, 0.42], [1.3, -0.35]]) free(bx(G, '#4f9ec4', 0.3, 0.012, 0.05, x, 0.006, z));
  const B = grp(G, -0.85, 0, 0);
  ball(B, white, 0.46, 0, 0.36, 0, 1.3, 0.8, 0.9); ball(B, white, 0.22, 0.32, 0.45, 0, 1.1, 1.1, 1);
  const tailF = grp(B, -0.52, 0.45, 0); ball(tailF, grey, 0.16, -0.08, 0.03, 0, 1.6, 0.5, 1);
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.1, 0.52, s * 0.38); ball(w, grey, 0.3, -0.24, -0.03, s * 0.03, 1.35, 0.62, 0.3); return { w, s }; });
  const neck = []; for (let i = 0; i < 11; i++) neck.push(ball(B, white, 0.17 - 0.045 * sin((PI * i) / 10), 0, 0, 0));
  const H = grp(B); ball(H, white, 0.21, 0, 0, 0, 1.1, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.1, 0.08, s * 0.17); ball(e, '#ffffff', 0.095, 0, 0, 0); const q = ball(e, INK, 0.058, 0.05, 0, s * 0.045); return { e, q, s }; });
  const upper = grp(H, 0.16, 0, 0); rod(upper, bill, [0, 0.03, 0], [1.2, 0.02, 0], 0.085, 0.045); ball(upper, '#d8462c', 0.065, 1.21, -0.005, 0, 1.1, 1, 1);
  const lower = grp(H, 0.12, -0.08, 0); for (const s of [-1, 1]) tube(lower, bill, [[0, 0, s * 0.1], [0.55, 0, s * 0.21], [1.0, 0, s * 0.12], [1.22, 0, 0]], 0.035);
  const bag = grp(lower, 0.57, 0, 0); add(bag, new THREE.SphereGeometry(0.55, 24, 10, 0, TAU, PI / 2, PI / 2), pouch, 0, 0, 0).scale.set(1.08, 1, 0.36);
  const feet = [-1, 1].map((s) => { const f = grp(B, -0.2, 0.05, s * 0.45); ball(f, foot, 0.11, 0, 0, 0, 1.5, 0.3, 1); return f; });
  const N = 5, WANT = 2;
  const fish = Array.from({ length: N }, (_, i) => { const gold = i === WANT, c = gold ? '#ffd22e' : '#7cc6ee', c2 = gold ? '#f0a020' : '#4d9fd0', g = free(grp(G));
    ball(g, c, 0.105, 0.03, 0, 0, 1.15, 1, 0.65); const tl = grp(g, -0.09, 0, 0), t = add(tl, new THREE.ConeGeometry(0.13, 0.13, 4), c2, -0.05, 0, 0); t.rotation.z = -PI / 2; t.scale.z = 0.3;
    for (const s of [-1, 1]) { ball(g, '#ffffff', 0.036, 0.085, 0.03, s * 0.058); ball(g, INK, 0.022, 0.095, 0.03, s * 0.085); } return { g, tl, i, gold, x: 0.0 + i * 0.335 }; });
  const lumps = fish.map(() => ball(B, white, 0.2, 0, 0, 0));
  // what it is thinking of
  const think = free(grp(G, 0.32, 2.28, 0)), th = face(think, 0, 0, 0), cloud = (c, r, x, y, sx, sy, z) => { const o = add(th, new THREE.CylinderGeometry(r, r, 0.08, 26), c, x, y, z); o.rotation.x = PI / 2; o.scale.set(sx, 1, sy); return o; };
  const parts = [cloud('#f2f6ff', 0.4, 0, 0, 1.25, 0.82, 0), cloud('#f2f6ff', 0.1, -0.52, -0.38, 1, 1, 0), cloud('#f2f6ff', 0.065, -0.68, -0.54, 1, 1, 0)]; const wish = outline(th, '#f5ac12', FISH, 0.66); wish.position.z = 0.1; ball(wish, INK, 0.04, 0.17, 0.04, 0.07);
  const K = [[0, 0.3, 1.3, -0.05, 0, 0, 0.12], [0.35, 0.3, 1.3, -0.05, 0, 0, 0.12], [0.75, 0.42, 1.08, -0.42, 0, 0, 0.12], [1.55, 0.43, 1.06, -0.43, 0, 0, 0.12], [1.95, 0.15, 1.5, 0.3, 0.45, -0.25, 0.15], [2.45, 0.55, 0.42, -0.02, 0.55, -0.2, 0.2], [2.75, 0.68, 0.42, 0.02, 0.55, -0.2, 0.24], [3.3, 0.33, 1.3, 0.04, 0.6, -0.08, 0.8], [4.9, 0.3, 1.34, 0.1, 0.6, -0.08, 0.7], [5.5, 0.22, 1.36, 0.45, 0.2, -0.1, 0.3], [5.9, 0.25, 1.36, 0.35, 0, 0, 0.14], [6.7, 0.3, 1.3, -0.05, 0, 0, 0.12], [7, 0.3, 1.3, -0.05, 0, 0, 0.12]];
  const key = (t, j) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return L(K[i][j], K[i + 1][j], S(K[i][0], K[i + 1][0], t)); };
  const EAT = fish.map((f) => (f.gold ? 3.55 : 4.45 + [0, 1, 0, 2, 3][f.i] * 0.24)); // the gold one first, the others when it fancies them
  const v = new THREE.Vector3(), w = new THREE.Vector3();
  return { G, tick(u) {
    const t = u * T, bob = 0.022 * sin(TAU * u * 4), dip = tb(t, 2.4, 3.2);
    B.position.set(-0.85, bob - 0.06 * dip, 0); B.rotation.z = 0.025 * sin(TAU * u * 4 - 0.8) - 0.05 * dip;
    const hx = key(t, 1), hy = key(t, 2) + bob * 0.5, pit = key(t, 3) + 0.12 * tb(t, 3.65, 4.2);
    H.position.set(hx, hy, 0); H.rotation.z = pit; upper.rotation.z = key(t, 4); lower.rotation.z = key(t, 5);
    const depth = key(t, 6) * (1 + 0.14 * wob(t, 3.3, 13, 2.6)); bag.scale.set(1, depth, 1 + 0.6 * S(0.3, 0.85, depth));
    const s0 = [0.33, 0.55, 0], q1 = 1 - (hy - 0.3), s1 = [L(0.75, 0, S(0, 1, q1)), L(0.7, 0.45, q1) + 0.25, 0], s2 = [hx - 0.13 * cos(pit), hy - 0.13 * sin(pit) - 0.02, 0];
    neck.forEach((n, i) => { const f = i / 10, g = 1 - f; n.position.set(g * g * s0[0] + 2 * g * f * s1[0] + f * f * s2[0], g * g * s0[1] + 2 * g * f * s1[1] + f * f * s2[1], 0); });
    lumps.forEach((o, k) => { const a = EAT[k] + 0.4, gulp = min(1, max(0, (t - a) / 0.6)), gi = (1 - gulp) * 10, i0 = min(9, floor(gi)); o.position.lerpVectors(neck[i0].position, neck[i0 + 1].position, gi - i0); size(o, sin(PI * gulp) * (fish[k].gold ? 1.12 : 0.95)); });
    wings.forEach(({ w: g, s }) => { g.rotation.x = s * (-0.4 * tb(t, 3.2, 3.8) - 0.25 * tb(t, 1.7, 2.2)); });
    tailF.rotation.z = 0.5 * wob(t, 4.5, 20, 3) + 0.06 * sin(TAU * u * 6); feet.forEach((f, i) => { f.position.x = -0.2 + 0.09 * sin(TAU * u * 4 + i * PI); });
    G.updateMatrixWorld(true);
    // both eyes on the gold one until it is gone
    const aim = S(0.3, 0.6, t) * (1 - S(3.8, 4.0, t)); H.worldToLocal(w.copy(fish[WANT].g.position)); const ax = Math.atan2(w.y - 0.08, w.x - 0.1);
    const big = 1 + 0.25 * env(t, 0.4, 0.7, 2.2, 2.5);
    eyes.forEach(({ e, q, s }) => { q.position.set(0.055 * L(1, cos(ax), aim), 0.055 * aim * sin(ax), s * 0.05); e.scale.set(big, big * blink(u, T, 0.03, 0.66, 0.92), big); });
    const kk = pop(0.05, 1.75, t, 0.28); show(think, kk); parts[1].visible = parts[2].visible = kk > 0.6;
    fish.forEach((f, k) => {
      const { i, g, gold } = f, row = [f.x, 0.15 + 0.02 * sin(TAU * u * 5 + i), 0];
      const take = S(2.38 + i * 0.03, 2.8 + i * 0.03, t), gone = min(1, max(0, (t - EAT[k]) / 0.45)), rise = S(5.95 + i * 0.05, 6.5 + i * 0.05, t);
      const nest = [[0.3, 0.02, 0.09], [0.62, 0.02, 0.1], [0.55, 0.2, 0.02], [0.92, 0.05, -0.02], [0.45, 0.04, -0.13]][i];
      lower.localToWorld(v.set(nest[0], nest[1] + 0.012 * sin(TAU * u * 11 + i * 2), nest[2])); const p = L3(row, [v.x, v.y, v.z], take);
      H.localToWorld(v.set(0.05, -0.05, 0)); const q = L3(p, [v.x, v.y + 0.18 * sin(PI * gone), v.z], S(0, 1, gone));
      if (t > 5.9) { g.position.set(row[0], L(-0.05, row[1], rise), 0); size(g, rise); g.rotation.set(0, 0, 0); } else { g.position.set(...q); size(g, 1 - S(0.7, 1, gone)); g.rotation.set(0, (i % 2 ? 0.25 : -0.2) * take, H.rotation.z * 0.5 * take + (i - 2) * 0.08 * take + PI * S(0, 0.5, gone) * 0); }
      f.tl.rotation.y = 0.45 * sin(TAU * u * 14 + i);
    });
  } };
}
sketch('pelican-uarch--rev', pelican, 1.62, 1.07, 0, 7);

// ---------------------------------------------------------------- the ghost and the open drawer: it is struck out, and what it opened stays open
function ghost() {
  const { G, R } = stage(0.05), WOOD = '#9a5f38', WOOD2 = '#c98a4e', BR = '#ffd36a', DW = 0.6, FZ = 0.3;
  const cab = grp(R, -0.1, 0, 0); // hollow box, open at the front
  bx(cab, WOOD, 2.06, 0.1, 0.8, 0, 0.85, -0.1); bx(cab, WOOD, 2.06, 0.1, 0.8, 0, 0.2, -0.1); bx(cab, WOOD, 2.06, 0.7, 0.08, 0, 0.52, -0.46); for (const x of [-0.99, -0.33, 0.33, 0.99]) bx(cab, WOOD, 0.08, 0.7, 0.8, x, 0.52, -0.1); for (const x of [-0.9, 0.9]) for (const z of [-0.38, 0.18]) bx(cab, '#5e3820', 0.12, 0.2, 0.12, x, 0.09, z);
  for (const x of [-0.66, 0, 0.66]) bx(cab, '#1a1420', 0.57, 0.54, 0.02, x, 0.525, -0.41);
  const drawers = [-0.66, 0, 0.66].map((x) => { const g = grp(cab, x, 0.525, 0); bx(g, WOOD2, DW - 0.02, 0.56, 0.07, 0, 0, FZ + 0.03); ball(g, BR, 0.075, 0, 0.04, FZ + 0.11); for (const s of [-1, 1]) bx(g, WOOD2, 0.04, 0.36, 0.58, s * 0.24, -0.06, 0.0); bx(g, '#7a4a2c', 0.5, 0.04, 0.58, 0, -0.23, 0); return g; });
  const gem = ball(drawers[1], '#ffe45a', 0.19, 0, 0.06, 0.02);
  const W = free(grp(R)), g = grp(W), CO = '#dfe9ff';
  const prof = [[0.001, 0.98], [0.12, 0.96], [0.24, 0.88], [0.31, 0.76], [0.335, 0.6], [0.34, 0.4], [0.37, 0.2], [0.42, 0.06], [0.4, 0.02], [0.001, 0.1]].map(([a, b]) => new THREE.Vector2(a, b)); const cloth = add(g, new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 28), CO);
  { const P = cloth.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x), k = 1 - S(0, 0.45, y); P.setXYZ(i, x * (1 + 0.1 * k * sin(a * 6)), y + 0.09 * k * k * (1 + sin(a * 6)), z * (1 + 0.1 * k * sin(a * 6))); } cloth.geometry.computeVertexNormals(); }
  for (const s of [-1, 1]) ball(g, INK, 0.062, s * 0.12, 0.7, 0.29, 1, 1.5, 0.6); const mouth = ball(g, INK, 0.05, 0, 0.54, 0.325, 1, 1, 0.5);
  const arms = [-1, 1].map(() => link(g, CO, 0.085, 0.075)), paws = [-1, 1].map(() => ball(g, CO, 0.095, 0, 0, 0));
  const no = face(G, 0, 0, 0), mark = cross(no, '#ff3b30', 1);
  const puff = face(G, 0, 0, 0), fx = burst(puff, 8, (p, i) => ball(p, i % 2 ? '#ffffff' : '#c4d2f4', 0.14, 0, 0, 0), 0.62);
  const v = new THREE.Vector3();
  return { G, tick(u) {
    const out = kf(u, [[0.2, 0], [0.3, 0.6], [0.33, 0.58], [0.88, 0.58], [0.95, 0]]) - 0.03 * bump(u, 0.94, 0.985); drawers[1].position.z = out;
    gem.position.y = 0.06 + S(0.42, 0.57, out) * (0.2 + 0.05 * sin(u * TAU * 7)); gem.scale.setScalar(1 + 0.08 * sin(u * TAU * 7 + 1));
    // it swoops in from the right, takes the knob, hauls, and is cancelled
    const x = kf(u, [[0, 1.5], [0.14, 0.86], [0.2, 0.84], [1, 0.84]]), y = kf(u, [[0, 1.15], [0.15, 0.42], [1, 0.42]]) + 0.03 * sin(u * TAU * 5), z = kf(u, [[0.14, 0.86], [0.2, 0.86], [0.3, 1.25]]);
    W.position.set(x, y, z); W.rotation.y = kf(u, [[0, -0.9], [0.14, -0.75], [0.36, -0.75], [0.4, 0.3]]); W.rotation.z = kf(u, [[0, 0.35], [0.14, 0], [0.21, 0], [0.26, -0.22], [0.34, 0]]);
    const s = S(0, 0.05, u) * (1 - S(0.505, 0.54, u)); size(W, 0.86 * s * (1 + 0.12 * bump(u, 0.46, 0.53)));
    mouth.scale.setScalar(1 + 1.0 * env(u, 0.36, 0.39, 0.5, 0.53));
    R.updateMatrixWorld(true);
    const grab = env(u, 0.12, 0.17, 0.35, 0.39);
    arms.forEach((a, i) => { const k = i ? 1 : -1, sh = [k * 0.27, 0.5, 0.12], idle = [k * 0.5, 0.42 + 0.22 * env(u, 0.36, 0.4, 0.5, 0.53) + 0.03 * sin(u * TAU * 5), 0.2]; v.set(k * 0.03, 0.05, FZ + 0.16); drawers[1].localToWorld(v); if (W.visible && s > 0.3) g.worldToLocal(v); else v.set(...idle); const p = L3(idle, [v.x, v.y, v.z], i ? 0 : grab); place(a, sh, p); paws[i].position.set(...p); });
    W.getWorldPosition(v); no.position.set(v.x + 0.3, v.y + 0.6, v.z + 0.6); show(mark, 0.85 * pop(0.38, 0.6, u, 0.04));
    puff.position.set(v.x, v.y + 0.5, v.z); fx((u - 0.505) / 0.14);
  } };
}
sketch('ghost-drawer-uarch', ghost, 1.22, 0.66, 0, 7);

// ---------------------------------------------------------------- three out of order: 3 is done first and 1 last, and they still leave as 1, 2, 3
const DIG = { 1: '010110010010111', 2: '111001111100111', 3: '111001111001111' };
function chicks() {
  const { G, R } = stage(0.42), YL = '#ffd84a', OR = '#ff8a2a', GAP = 1.15;
  free(bx(R, '#3a4a78', 4.1, 0.06, 0.9, 0, -0.03, 0));
  const mk = (n, i) => { const g = free(grp(R)), b = grp(g, 0, 0.36, 0);
    ball(b, YL, 0.38, -0.02, 0.06, 0, 1.08, 0.95, 0.9); ball(b, YL, 0.14, -0.38, 0.18, 0, 1.2, 0.8, 0.9);
    const h = grp(b, 0.22, 0.48, 0); ball(h, YL, 0.27, 0, 0, 0); const bk = add(h, new THREE.ConeGeometry(0.09, 0.22, 12), OR, 0.33, -0.03, 0); bk.rotation.z = -PI / 2; const eyes = [-1, 1].map((s) => ball(h, INK, 0.05, 0.14, 0.06, s * 0.215));
    for (const s of [-1, 1]) { const q = grp(b, -0.04, 0.05, s * 0.3); if (s < 0) q.rotation.y = PI; ball(q, '#ffffff', 0.27, 0, 0, 0, 1, 1, 0.3); for (let k = 0; k < 15; k++) if (DIG[n][k] === '1') bx(q, '#1b2a6a', 0.088, 0.075, 0.05, (k % 3 - 1) * 0.085, (2 - floor(k / 3)) * 0.072, 0.075); }
    const legs = [-1, 1].map((s) => ({ s, l: link(g, OR, 0.035), f: ball(g, OR, 0.075, 0, 0, 0, 1.5, 0.5, 1) }));
    const r = [0.18, 0.13, 0.085][i], nut = free(grp(R)), halves = [-1, 1].map((s) => { const q = grp(nut); add(q, new THREE.SphereGeometry(r, 16, 10, 0, PI), ['#a8683a', '#c98a4e', '#e8c07a'][i], 0, 0, 0).rotation.y = s > 0 ? PI / 2 : -PI / 2; return { q, s }; });
    const at = face(R, 0, 0, 0); at.rotation.y = 0.13; return { g, b, h, eyes, legs, nut, halves, r, i, at, mark: tickSign(at, '#6fdc6a', 0.62) }; };
  const all = [1, 2, 3].map(mk), DONE = [0.61, 0.47, 0.34], HIT = [0.62, 0.85, 1.0];
  return { G, tick(u) {
    all.forEach((c, i) => {
      const home = 0.88 - i * GAP, d = DONE[i], go = 0.68;
      const x = home + (u < 0.5 ? -2.8 * (1 - S(0, 0.18, u)) : 3.4 * (u < go ? 0 : S(go, 1, u)));
      const walk = max(env(u, 0, 0.01, 0.14, 0.175), env(u, go, go + 0.03, 0.97, 0.99));
      size(c.g, 0.88 * S(-1.9, -1.55, x) * (1 - S(1.5, 1.85, x))); c.g.position.set(x, 0, 0);
      const ph = x * 14, busy = u > 0.22 && u < d;
      // pecks: whole ones, the last of them opens the nut
      const N = [7, 4, 2][i], k = busy ? (u - 0.22) / (d - 0.22) * N : 0, peck = busy ? sin(PI * frac(k)) ** 2 : 0;
      const glad = bump(u, d + 0.005, d + 0.075), wait = env(u, d + 0.08, d + 0.1, 0.64, 0.68);
      c.b.rotation.z = -HIT[i] * peck + 0.04 * walk * sin(ph); c.b.position.y = 0.36 + 0.03 * walk * Math.abs(sin(ph)) + 0.1 * glad + 0.012 * sin(u * TAU * 7 + i);
      c.h.rotation.z = 0.1 * wait * sin(u * TAU * 7); c.eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.16, d + 0.1, 0.62 + i * 0.02); });
      c.legs.forEach((l) => { const w = sin(ph + (l.s > 0 ? 0 : PI)), f = [0.02 + 0.13 * w * walk, 0.04 + max(0, cos(ph + (l.s > 0 ? 0 : PI))) * 0.08 * walk + (l.s > 0 ? 0.06 * wait * max(0, sin(u * TAU * 18)) : 0), l.s * 0.13]; place(l.l, [0, c.b.position.y - 0.2, l.s * 0.13], f); l.f.position.set(f[0] + 0.04, f[1], f[2]); });
      const drop = S(0.165, 0.21, u), nx = home + 0.53; c.nut.position.set(nx, c.r + 0.9 * (1 - drop * drop) * 1 + 0.06 * bump(u, 0.21, 0.24), 0); size(c.nut, S(0.165, 0.18, u) * (1 - S(d + 0.035, d + 0.075, u)));
      const split = S(d - 0.02, d + 0.03, u); c.halves.forEach(({ q, s: sd }) => { q.position.x = sd * 0.1 * split; q.rotation.z = -sd * 0.7 * split; });
      R.updateMatrixWorld(true);
      c.at.position.set(x + 0.1, 1.3 + 0.02 * sin(u * TAU * 4 + i), 0); show(c.mark, pop(d, go + 0.02, u, 0.035));
    });
  } };
}
sketch('three-chicks-uarch', chicks, 1.76, 0.85, 0, 7);

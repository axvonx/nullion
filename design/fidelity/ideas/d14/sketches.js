// Set d14: uarch, rtl. Symbols for abstract motions (BRIEF-SIGNS.md). Copied from c8 (and the two-headed turtle from a10 at 005a9eec4), then given signs.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline, arrow, tick, cross, bolt, star, zed, bang, pop, show, burst } from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const free = (o) => { o.userData.detached = true; return o; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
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


function rule() {
  const { G, R } = stage(0.3), N = 3, LEN = 0.58, WOOD = '#ffd04a', WOOD2 = '#f08a1c';
  const segs = [...Array(N)].map((_, i) => { const g = grp(R); bx(g, i % 2 ? WOOD2 : WOOD, LEN + 0.08, 0.42, 0.18, LEN / 2, 0, 0); for (let k = 1; k < 4; k++) bx(g, INK, 0.045, k === 2 ? 0.2 : 0.13, 0.17, LEN * k / 4, 0.12, 0); ball(g, '#8c93ad', 0.11, 0, 0, 0.09); return g; });
  const head = grp(R); head.scale.setScalar(0.92); bx(head, '#e0344a', 0.9, 0.5, 0.34, 0, 0, 0); ball(head, '#d8ffe0', 0.15, 0, -0.05, 0.16, 2.2, 0.9, 0.6); const dot = ball(head, '#3fbf74', 0.11, 0, -0.05, 0.24, 1, 1, 0.6);
  const eyes = [-1, 1].map((s) => eye(head, s * 0.24, 0.29, 0.08, 0.23, [0, 0, 1], PALE));
  const DEG = PI / 180, BUNDLE = { x: 0, a: [76, -72, 76] }, LEFT = { x: 0.72, a: [140, 180, 162] }, RIGHT = { x: -0.72, a: [40, 0, 18] };
  const K = [[0, BUNDLE], [0.08, BUNDLE], [0.2, RIGHT], [0.34, RIGHT], [0.45, BUNDLE], [0.54, BUNDLE], [0.66, LEFT], [0.84, LEFT], [0.95, BUNDLE], [1, BUNDLE]];
  const way = [1, -1].map((d) => { const o = arrow(face(G, d * 0.25, 2.08, 0.3), '#eef2ff', 1); o.rotation.z = d > 0 ? 0 : PI; return o; });
  const wrong = cross(face(G, 0.3, 2.08, 0.55), '#ff5a52', 1), right = tick(face(G, -0.3, 2.08, 0.3), '#6fdc6a', 1);
  return { G, tick(u) {
    show(way[0], 0.85 * pop(0.05, 0.4, u)); show(wrong, 0.95 * pop(0.23, 0.4, u)); show(way[1], 0.85 * pop(0.52, 0.76, u)); show(right, 1.0 * pop(0.745, 0.95, u));
    let i = 1; while (i < K.length - 1 && u > K[i][0]) i++;
    const [t0, A] = K[i - 1], [t1, B] = K[i], raw = min(1, max(0, (u - t0) / (t1 - t0)));
    let px = L(A.x, B.x, A.x > 0 && B.x === 0 ? S(0.2, 0.7, raw) : A.x === 0 ? S(0, 0.55, raw) : S(0.45, 1, raw)), py = 0.2;
    const ang = A.a.map((v, j) => { const lag = 0.14 * j / N; const a = L(v, B.a[j], S(lag, 0.86 + lag, raw)) * DEG, flat = 1 - 0.6 * sin(PI * raw) * (A === B ? 0 : 1); return Math.atan2(sin(a) * flat, cos(a)); });
    let low = py; const pts = [[px, py]]; ang.forEach((a) => { px += LEN * cos(a); py += LEN * sin(a); pts.push([px, py]); low = min(low, py); });
    const up = max(0, 0.2 - low); pts.forEach((p) => { p[1] += up; });
    segs.forEach((g, j) => { g.position.set(pts[j][0], pts[j][1], (j % 2) * 0.14); g.rotation.z = ang[j]; });
    const no = env(u, 0.23, 0.25, 0.32, 0.34), yes = env(u, 0.74, 0.76, 0.83, 0.85);
    const e = pts[N]; head.position.set(e[0], e[1] + 0.06 + 0.025 * sin(u * TAU * 8) + 0.16 * yes * sin((u - 0.74) * TAU * 13) ** 2, 0.22); head.rotation.y = 0.8 * no * sin((u - 0.23) * TAU * 18); head.rotation.z = 0.07 * sin(u * TAU * 4);
    const look = kf(u, [[0, 0], [0.04, 1], [0.21, 1], [0.25, 0], [0.34, 0], [0.45, -0.3], [0.52, -1], [0.71, -1], [0.75, 0], [0.9, 0], [1, 0]]);
    eyes.forEach((o) => { o.look(look, 0); o.scale.y = blink(u, 8, 0.36, 0.5, 0.88) * (1 - 0.55 * no); });
    dot.position.x = 0.14 * sin(u * TAU * 5);
  } };
}
sketch('unbuilder-uarch--sign', rule, 1.52, 1.16, 0, 8);

function glitch() {
  const { G, R } = stage(0), PINK = '#ff5de0';
  ball(R, '#4a2a66', 0.55, 0, 0.02, 0, 1, 0.16, 0.6);
  const nub = ball(R, PINK, 0.16, 0, 0.1, 0, 1.4, 0.7, 1);
  const bend = grp(R, 0, 0.06, 0);
  const PTS = [[0, 0], [0.34, 0.42], [-0.2, 0.68], [0.26, 1.14], [-0.04, 1.46]];
  PTS.slice(1).forEach((q, i) => { const a = PTS[i]; rod(bend, PINK, [a[0], a[1], 0], [q[0], q[1], 0], 0.13); ball(bend, PINK, 0.135, q[0], q[1], 0); }); ball(bend, PINK, 0.135, 0, 0, 0);
  const head = grp(bend, -0.04, 1.62, 0); ball(head, PINK, 0.34, 0, 0, 0); const e = eye(head, 0, 0.02, 0.24, 0.23);
  const spark = free(grp(R)); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; rod(spark, '#fff4a0', [0, 0, 0], [cos(a) * 0.3, sin(a) * 0.3, 0], 0.07, 0.008); } ball(spark, '#ffffff', 0.09, 0, 0, 0);
  const zaps = [[-0.72, 1.62, 0.5], [0.74, 1.38, -0.5], [-0.62, 0.72, -0.3], [0.72, 0.62, 0.35]].map(([x, y, a]) => { const o = bolt(face(G, x, y, 0.3, 1), '#ffe14a', 1); o.rotation.z = a; return o; });
  const out = burst(face(G, 0, 1.66, 0.35, 1), 6, (g) => bolt(g, '#ffe14a', 0.42), 0.82);
  const slices = [0.45, 0.95, 1.5].map((y) => free(bx(G, '#7ff4ff', 0.95, 0.09, 0.05, 0, y, 0.5)));
  return { G, tick(u) {
    out((u - 0.25) / 0.14);
    zaps.forEach((o, i) => { show(o, env(u, 0.35, 0.4, 0.61, 0.67) * (0.5 + 0.2 * sin(u * TAU * 14 + i * 2.1))); });
    const gone = env(u, 0.63, 0.67, 0.71, 0.76);
    slices.forEach((o, i) => { o.visible = gone > 0.05; o.scale.x = max(0.001, gone); o.position.x = 0.34 * sin(u * TAU * 22 + i * 2.4); });
    const h = kf(u, [[0.2, 0], [0.27, 1.16], [0.31, 0.94], [0.35, 1], [0.63, 1], [0.66, 1.1], [0.72, 0]]);
    bend.scale.set(max(0.001, min(1, h * 1.8)), max(0.001, h), max(0.001, min(1, h * 1.8))); bend.visible = h > 0.02; bend.position.x = 0.12 * gone * sin(u * TAU * 30);
    const shiver = env(u, 0.08, 0.12, 0.2, 0.23);
    size(nub, 1 + 0.5 * shiver + 0.1 * sin(u * TAU * 6) - 0.9 * env(u, 0.22, 0.26, 0.68, 0.73));
    nub.position.x = 0.07 * shiver * sin(u * TAU * 40);
    const wild = env(u, 0.3, 0.34, 0.62, 0.65);
    bend.rotation.z = 0.2 * wild * sin((u - 0.3) * TAU * 6);
    head.position.x = -0.04 + 0.1 * wild * sin((u - 0.3) * TAU * 9);
    e.look(kf(u, [[0.3, 0], [0.36, -1.1], [0.41, -1.1], [0.45, 1.1], [0.5, 1.1], [0.54, -1.1], [0.57, 0.3], [0.61, 0]]), 0.6 * bump(u, 0.55, 0.62));
    head.scale.setScalar(1 + 0.18 * bump(u, 0.27, 0.36));
    spark.position.set(0.12 * sin(u * TAU * 4), L(1.5, 0.45, S(0.68, 0.94, u)), 0.1); spark.rotation.z = u * TAU * 3; size(spark, env(u, 0.67, 0.72, 0.86, 0.96) * (1 + 0.2 * sin(u * TAU * 20)));
  } };
}
sketch('glitch-spike-rtl--sign', glitch, 1.38, 1.12, 1, 6);

function hoop() {
  const { G, R } = stage(0), LIGHT = '#f4f0d8', DARK = '#3448a8', CALM = '#63d8ff', Rr = 1.0, CY = Rr + 0.08;
  const W = grp(R), spin = grp(W, 0, CY, 0);
  torus(spin, CALM, Rr, 0.08);
  const P = [0, 1, 2].map((i) => { const a = PI / 2 - i * TAU / 3; return [cos(a) * 0.56, sin(a) * 0.56, a]; });
  const tiles = P.map(([x, y, a]) => { const g = grp(spin, x, y, 0.1); rod(spin, CALM, [x, y, 0], [cos(a) * Rr, sin(a) * Rr, 0], 0.065);
    const f = grp(g); const faces = [1, -1].map((side) => { const h = grp(f); h.rotation.y = side > 0 ? 0 : PI; const col = side > 0 ? LIGHT : DARK, ink = side > 0 ? INK : '#ffffff'; bx(h, col, 0.6, 0.56, 0.05, 0, 0, 0.026);
      for (const s of [-1, 1]) ball(h, ink, 0.065, s * 0.125, 0.055, 0.06, 1, 1.2, 0.4);
      const brows = [-1, 1].map((s) => bx(h, ink, 0.16, 0.042, 0.02, s * 0.125, 0.18, 0.065)), lips = [-1, 1].map((s) => bx(h, ink, 0.13, 0.048, 0.02, s * 0.056, -0.125, 0.065)); return { brows, lips }; });
    return { g, f, faces, x, y }; });
  const spark = star(face(G, 0, 0, 0, 1), '#ff4f45', 1, 0, 0, 8, 0.22), heart_ = star(spark, '#ffe14a', 0.5, 0, 0, 8, 0.22); heart_.position.z = 0.09;
  // one face turns at a time, and there is always exactly one pair that match: the trouble goes round for ever
  const INIT = [1, 0, 0], ORDER = [1, 0, 2, 1, 0, 2];
  const after = (n) => INIT.map((v, i) => (v + ORDER.slice(0, n).filter((j) => j === i).length) % 2);
  const pair = (n) => [[0, 1], [1, 2], [2, 0]].find(([i, j]) => after(n)[i] === after(n)[j]);
  return { G, tick(u) {
    const t = u * 6, n = floor(t) % 6, f = t - floor(t), k = S(0.45, 0.85, f);
    const x = -0.62 * cos(u * TAU);
    W.position.x = x; spin.rotation.z = -x / Rr;
    const now = f < 0.65 ? pair(n) : pair(n + 1), size_ = f < 0.65 ? 1 - S(0.45, 0.6, f) : S(0.8, 0.98, f);
    G.updateMatrixWorld(true);
    const A = P[now[0]], B = P[now[1]]; spark.parent.position.copy(spin.localToWorld(new THREE.Vector3((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0.45)));
    show(spark, size_ * (0.62 + 0.07 * sin(u * TAU * 36))); spark.rotation.z = 0.25 * sin(u * TAU * 24);
    tiles.forEach((c, i) => {
      const cross_ = now.includes(i) ? size_ : 0;
      c.g.rotation.z = x / Rr + 0.07 * cross_ * sin(u * TAU * 30 + i * 2);
      c.f.rotation.y = PI * (after(n)[i] + (ORDER[n] === i ? k : 0));
      c.g.scale.setScalar(1 + (ORDER[n] === i ? 0.14 * bump(f, 0.3, 0.95) : 0));
      for (const face of c.faces) { face.brows.forEach((o, j) => { o.rotation.z = (j ? 1 : -1) * 0.55 * cross_; }); face.lips.forEach((o, j) => { o.rotation.z = (j ? 1 : -1) * L(0.45, -0.55, cross_); }); }
    });
  } };
}
sketch('three-no-wheel-rtl--sign', hoop, 1.38, 1.1, 1, 8);

function blot() {
  const { G, R } = stage(), DARK = '#5a2a86', DARK2 = '#7a3aa8', PINK = '#ff8cec', CREAM = '#fff1c4';
  const query = (p, c, r) => { const q = grp(p); const o = add(q, new THREE.TorusGeometry(0.15, r, 8, 24, PI * 1.5), c, 0, 0.13, 0); o.rotation.z = -PI / 2; ball(q, c, r, -0.15, 0.13, 0); rod(q, c, [0, -0.02, 0], [0, -0.1, 0], r); ball(q, c, r, 0, -0.02, 0); ball(q, c, r * 1.3, 0, -0.27, 0); return q; };
  const B = grp(R), body = grp(B); B.scale.setScalar(1.2);
  ball(body, DARK, 0.46, 0, 0.34, 0, 1.15, 0.95, 0.85);
  for (const [x, y, z, r] of [[-0.45, 0.14, 0.1, 0.22], [0.45, 0.14, 0.05, 0.2], [-0.12, 0.62, 0, 0.27], [0.2, 0.56, -0.08, 0.25], [0.08, 0.1, 0.3, 0.2]]) ball(body, DARK2, r, x, y, z);
  const mien = grp(body, 0, 0.45, 0.5); query(mien, PINK, 0.058).scale.setScalar(1.15);
  // three tiles that each know their answer (a tick) until the blot touches the first: then the not-knowing goes down the row
  const W = 0.5, X = [0.27, 0.97, 1.67], AT = [0.3, 0.43, 0.56], BACK = [0.9, 0.86, 0.82];
  const tiles = X.map((x) => { const foot = grp(R, x + W / 2, 0, 0), turn = grp(foot, -W / 2, 0.33, 0);
    bx(turn, CREAM, W, 0.64, 0.08, 0, 0, 0.04); bx(turn, DARK2, W, 0.64, 0.08, 0, 0, -0.04);
    tick(turn, '#35b84a', 0.46).position.z = 0.15;
    const back = grp(turn, 0, 0.02, -0.14); back.rotation.y = PI; query(back, PINK, 0.05);
    return { foot, turn }; });
  return { G, tick(u) {
    const go = S(0.1, AT[0], u) * (1 - S(0.7, 0.82, u)), x = L(-1.19, -0.81, go);
    const crawl = (env(u, 0.1, 0.13, 0.25, 0.3) + env(u, 0.7, 0.73, 0.79, 0.82)) * sin(u * TAU * 14);
    const glad = bump(u, 0.62, 0.69);
    B.position.set(x, 0.16 * glad, 0);
    body.scale.set(1 + 0.12 * crawl, 1 - 0.1 * crawl + 0.025 * sin(u * TAU * 12) + 0.08 * glad, 1);
    mien.scale.y = blink(u, 8, 0.05, 0.76);
    tiles.forEach((t, i) => { const a = AT[i], flip = S(a, a + 0.07, u) - S(BACK[i], BACK[i] + 0.07, u);
      t.turn.rotation.y = PI * flip;
      // it rocks over and taps the next one
      t.foot.rotation.z = -0.42 * bump(u, a + 0.055, a + 0.135) * (i < 2 ? 1 : 0.5);
      t.foot.position.y = 0.3 * bump(u, a - 0.005, a + 0.075) + 0.18 * bump(u, BACK[i] - 0.005, BACK[i] + 0.075); });
  } };
}
sketch('unknown-stain-rtl--sign', blot, 1.74, 0.6, 0, 8);

function fishes() {
  const { G, R } = stage(0.2), N = 5, COLS = ['#ffd23a', '#ffab2e', '#ff7f45', '#f2618a', '#b86ad8'];
  const fish = [...Array(N)].map((_, i) => { const g = grp(R), b = grp(g); b.scale.setScalar(0.8); g.rotation.order = 'YXZ'; g.userData.detached = true;
    ball(b, COLS[i], 0.24, 0, 0, 0, 1.15, 1, 0.75); ball(b, PALE, 0.15, 0.05, -0.09, 0, 1.3, 0.7, 0.9);
    const tail = grp(b, -0.24, 0, 0); const t = add(tail, new THREE.ConeGeometry(0.17, 0.24, 4), COLS[i], -0.09, 0, 0); t.rotation.z = -PI / 2; t.scale.z = 0.3;
    const eyes = [-1, 1].map((s) => eye(b, 0.13, 0.05, s * 0.15, 0.09, [0.5, 0, s]));
    return { g, b, tail, eyes }; });
  const bubs = [...Array(9)].map(() => free(ball(R, '#cfefff', 0.07, 0, 0, 0)));
    const X = (i) => 1.1 - i * 0.62;
  const SC = [[0, 0], [0.05, -0.75], [-0.12, 0.8], [0.02, -0.55], [-0.1, 0.62]];
  return { G, tick(u) {
    // the leader hops; each one behind does the same a beat later
    const hop = (t) => 0.36 * bump(frac(t), 0.06, 0.2) + 0.36 * bump(frac(t), 0.22, 0.36);
    const turn = (t) => env(t, 0.48, 0.58, 0.66, 0.76);
    fish.forEach((f, i) => {
      const lag = i * 0.045, sc = i ? env(u - i * 0.012, 0.53, 0.63, 0.74, 0.9) : 0;
      const y = 1.0 + hop(u - lag) + 0.035 * sin(u * TAU * 8 - i * 0.9) + (i ? 0 : 0.85 * turn(u)) + SC[i][1] * sc;
      f.g.position.set(X(i) + SC[i][0] * sc, y, 0);
      const slope = (hop(u - lag + 0.012) - hop(u - lag - 0.012)) * 2.6;
      f.g.rotation.set(0, (i % 2 ? 1 : -1) * 1.0 * sc, i ? slope + SC[i][1] * sc * 0.9 * sin(u * TAU * 8) : slope + 1.15 * bump(u, 0.47, 0.6) - 0.9 * bump(u, 0.65, 0.78));
      f.tail.rotation.y = 0.55 * sin(u * TAU * 24 - i * 1.1);
      f.eyes.forEach((e) => { e.scale.setScalar(1 + 0.45 * sc); e.scale.y *= blink(u, 8, 0.4, 0.95); });
    });
    bubs.forEach((o, i) => { const k = frac(u * 6 + i * 0.37); o.position.set(1.0 - 2.6 * k, 0.3 + (i % 3) * 0.62 + 0.1 * sin(i), -0.5); size(o, sin(PI * k) * 0.8); });
  } };
}
sketch('stage-fish-uarch--sign', fishes, 1.52, 1.08, 0, 8);

function puffin() {
  const { G, R } = stage(0.15), BLACK = '#232640', ORANGE = '#ff8a2a';
  const water = grp(R); add(water, new THREE.CylinderGeometry(1.55, 1.55, 0.06, 32), '#1c5a8c', 0, 0.03, 0).scale.z = 0.45;
  add(R, new THREE.CylinderGeometry(0.24, 0.27, 0.56, 10), '#8a6a4a', 0, 0.34, 0); add(R, new THREE.CylinderGeometry(0.29, 0.29, 0.08, 10), '#b08a60', 0, 0.62, 0);
  const bird = free(grp(R, 0, 0.66, 0)); // faces +z in its own frame
  for (const s of [-1, 1]) ball(bird, ORANGE, 0.11, s * 0.14, 0.05, 0.14, 1, 0.55, 1.6);
  const body = grp(bird);
  ball(body, BLACK, 0.42, 0, 0.45, -0.02, 1, 1.05, 0.95); ball(body, '#f8f6ec', 0.31, 0, 0.4, 0.18, 1, 1.15, 0.8);
  const wings = [-1, 1].map((s) => { const g = grp(body, s * 0.38, 0.62, -0.05); ball(g, BLACK, 0.2, s * 0.03, -0.2, 0, 0.5, 1.35, 0.9); return g; });
  const head = grp(body, 0, 1.0, 0.06); ball(head, BLACK, 0.32, 0, 0, 0); for (const s of [-1, 1]) ball(head, '#f8f6ec', 0.19, s * 0.17, -0.03, 0.14, 0.8, 1, 1);
  const eyes = [-1, 1].map((s) => eye(head, s * 0.19, 0.06, 0.29, 0.085, [s * 0.4, 0, 1]));
  const beak = grp(head, 0, -0.07, 0.29); const bk = add(beak, new THREE.ConeGeometry(0.2, 0.5, 4), ORANGE, 0, 0, 0.22); bk.rotation.x = PI / 2; bk.scale.set(0.6, 1, 1.15);
  const bs = add(beak, new THREE.CylinderGeometry(0.165, 0.185, 0.07, 4), '#ffd23a', 0, 0, 0.08); bs.rotation.x = PI / 2; bs.scale.set(0.64, 1, 1.2);
  const fishes = [[1, 0.08], [1, 0.3], [-1, 0.58], [-1, 0.8]].map(([s, t]) => { const g = free(grp(R)); ball(g, '#a8d8ff', 0.17, 0, 0, 0, 1.6, 0.9, 0.7); const tl = add(g, new THREE.ConeGeometry(0.14, 0.2, 4), '#6aa8e0', -0.32, 0, 0); tl.rotation.z = -PI / 2; tl.scale.z = 0.3; ball(g, INK, 0.04, 0.16, 0.04, 0.11);
    const splash = [-1, 0, 1].map(() => free(ball(R, '#cfefff', 0.08, 0, 0, 0))); return { g, s, t, splash }; });
  const FISH = [[-0.5, 0], [-0.46, 0.22], [-0.22, 0.07], [0, 0.24], [0.28, 0.2], [0.5, 0], [0.28, -0.2], [0, -0.24], [-0.22, -0.07], [-0.46, -0.22]];
  const slots = [-0.48, 0.48].map((x) => { const at = face(G, x, 2.44, 0); return { dim: outline(at, '#66709c', FISH, 0.68), lit: outline(face(at.parent, x, 2.44, 0.04), '#8fe4ff', FISH, 0.72) }; });
  const FULL = [[0.145, 0.365, 0.475], [0.645, 0.865, 0.975]];
  return { G, tick(u) {
    slots.forEach((q, i) => { let k = 0, hop = 0; for (const h of FULL) { k = max(k, pop(h[i], h[2], u, 0.035)); hop += bump(u, h[1] + 0.005, h[1] + 0.07); }
      show(q.lit, k * (1 + 0.3 * hop)); show(q.dim, k > 0.9 ? 0 : 1); });
    fishes.forEach((f) => { const k = min(1, max(0, (u - f.t) / 0.13)); const x = f.s * L(0.75, 1.38, k), y = 0.1 + 1.25 * sin(PI * k);
      f.g.position.set(x, y, 0.25); f.g.rotation.set(0, f.s > 0 ? 0 : PI, L(1.2, -1.2, k)); size(f.g, S(0, 0.12, k) * (1 - S(0.88, 1, k)));
      f.splash.forEach((o, i) => { const q = min(1, max(0, (u - f.t - 0.12) / 0.07)); o.position.set(f.s * 1.3 + (i - 1) * 0.22 * q, 0.1 + 0.3 * sin(PI * q) * (i === 1 ? 1.5 : 1), 0.3); size(o, sin(PI * q)); }); });
    // facing: left, until the second fish on the right; right, until the second fish on the left
    const yaw = kf(u, [[0, -1.25], [0.35, -1.25], [0.43, 1.4], [0.47, 1.2], [0.5, 1.25], [0.85, 1.25], [0.93, -1.4], [0.97, -1.2], [1, -1.25]]);
    bird.rotation.y = yaw;
    const huff = bump(u, 0.15, 0.24) + bump(u, 0.65, 0.74);
    head.position.y = 1.0 + 0.09 * huff + 0.012 * sin(u * TAU * 12);
    head.rotation.set(-0.3 * huff, 0, 0.05 * sin(u * TAU * 5));
    body.scale.set(1 + 0.09 * huff, 1 + 0.012 * sin(u * TAU * 12), 1 + 0.06 * huff);
    const flap = bump(u, 0.35, 0.45) + bump(u, 0.85, 0.95);
    wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (1.3 * flap + 0.04 * sin(u * TAU * 12)); });
    bird.position.y = 0.66 + 0.14 * flap;
    eyes.forEach((e) => { e.scale.y = blink(u, 10, 0.02, 0.19, 0.24, 0.69, 0.74); });
  } };
}
sketch('stubborn-puffin-uarch--sign', puffin, 1.66, 1.16, 0, 10);

function striders() {
  const { G, R } = stage(), BODY = '#8ccaf5', LEG = '#bfe0ff'; R.rotation.order = 'YXZ'; R.rotation.x = 0.28;
  const pool = grp(R, 0, 0, -0.1); add(pool, new THREE.CylinderGeometry(1.75, 1.75, 0.05, 40), '#1b3a68', 0, -0.04, 0).scale.set(1.28, 1, 1.29);
  const HOME = [[0.62, -0.99], [0.17, 1.33], [-0.86, -0.41]], LATE = 1;
  const bugs = HOME.map(() => { const g = free(grp(R)), b = grp(g);
    ball(b, BODY, 0.2, -0.14, 0.4, 0, 1.75, 0.9, 0.95);
    const head = grp(b, 0.25, 0.47, 0); ball(head, BODY, 0.23, 0, 0, 0);
    const eyes = [-1, 1].map((s) => eye(head, 0.11, 0.12, s * 0.16, 0.16, [0.75, 0, s * 0.45]));
    for (const s of [-1, 1]) { rod(head, LEG, [0.1, 0.16, s * 0.06], [0.3, 0.36, s * 0.17], 0.016); ball(head, LEG, 0.035, 0.3, 0.36, s * 0.17); }
    const legs = [[0.06, 1], [0.06, -1], [-0.28, 1], [-0.28, -1]].map(([x, s]) => ({ x, s, front: x > 0, a: link(g, LEG, 0.042), bb: link(g, LEG, 0.03), pad: ball(g, BODY, 0.075, 0, 0, 0, 1.5, 0.45, 1.2) }));
    const rings = [0, 1].map(() => { const o = free(torus(R, '#8fc4f0', 0.3, 0.022)); o.rotation.x = PI / 2; return o; });
    return { g, b, head, eyes, legs, rings }; });
  const clock = face(G, 0, 1.68, 0), dial = grp(clock); dial.userData.detached = true;
  const disc = (c, r, z) => { const o = add(dial, new THREE.CylinderGeometry(r, r, 0.08, 28), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  disc('#ffc93e', 0.5, 0); disc('#fff8e4', 0.4, 0.03); bx(dial, '#ffc93e', 0.16, 0.16, 0.08, 0, 0.53, 0);
  for (let i = 0; i < 6; i++) bx(dial, '#8a7a5a', 0.05, 0.05, 0.02, sin(i / 6 * TAU) * 0.31, cos(i / 6 * TAU) * 0.31, 0.08);
  const hand = grp(dial, 0, 0, 0.1); bx(hand, INK, 0.085, 0.33, 0.02, 0, 0.13, 0); ball(dial, INK, 0.07, 0, 0, 0.1);
  const huh = bang(face(G, 0, 0, 0), '#ffe14a', 1);
  const D = 0.42, START = [0.04, 0.17, 0.30], DUR = 0.055, TURN = [0.41, 0.49];
  // one half of the loop: three darts from -1.5 D to +1.5 D. Returns how far along (in darts) and how hard it is pushing
  const darts = (v, late) => { let along = 0, push = 0; START.forEach((t, k) => { const lag = late && k === 1; const a = lag ? 0.245 : t, d = lag ? 0.04 : DUR; along += S(a, a + d, v); push += bump(v, a, a + d * 1.3) * (lag ? 1.35 : 1); }); return { along, push }; };
  return { G, tick(u) {
    const beats = [0.04, 0.17, 0.30, 0.54, 0.67, 0.80]; hand.rotation.z = -TAU / 6 * beats.reduce((n, t) => n + S(t, t + 0.022, u), 0);
    dial.scale.setScalar(0.9 * (1 + 0.2 * beats.reduce((n, t) => n + bump(u, t, t + 0.06), 0)));
    const half = u < 0.5 ? 0 : 1, v = u - half * 0.5, dir = half ? -1 : 1, turn = S(TURN[0], TURN[1], v);
    bugs.forEach((q, i) => {
      const late = i === LATE, { along, push } = darts(v, late);
      const x = HOME[i][0] + dir * D * (along - 1.5), z = HOME[i][1];
      // it has not noticed the others leave: looks out at us, then jumps to it
      const dozing = late ? env(v, 0.13, 0.17, 0.215, 0.235) : 0, jolt = late ? env(v, 0.215, 0.235, 0.29, 0.31) : 0;
      const hop = bump(v, TURN[0], TURN[1]) * 0.16 + (late ? bump(v, 0.222, 0.262) * 0.18 : 0);
      q.g.position.set(x, hop, z);
      if (late) { R.updateMatrixWorld(true); huh.parent.position.copy(R.localToWorld(new THREE.Vector3(x, 1.25 + hop, z))); show(huh, 0.66 * pop(0.205, 0.31, v, 0.025)); }
      const right = -0.75, left = -PI + 0.75;
      q.g.rotation.y = half ? L(left, right - 0, turn) : L(right, left, turn);
      q.g.scale.setScalar(0.864);
      const bob = 0.022 * sin(u * TAU * 18 + i * 2.1);
      q.b.position.y = bob - 0.05 * dozing; q.b.scale.set(1 + 0.2 * push, 1 - 0.13 * push, 1); q.b.rotation.z = -0.1 * push;
      q.head.rotation.y = -0.65 * dozing * (half ? -1 : 1); q.head.rotation.z = -0.12 * dozing;
      q.eyes.forEach((e) => { e.scale.setScalar(1 + 0.4 * jolt); e.scale.y *= blink(u, 9, 0.11 + half * 0.5, 0.19 + half * 0.5, 0.38 + i * 0.01, 0.93) * (late ? 1 - 0.5 * dozing : 1); });
      q.legs.forEach((l) => {
        const sweep = push * (l.front ? 0.12 : 0.3);
        const hip = [l.x, 0.38 + bob, l.s * 0.12], foot = [(l.front ? 0.46 : -0.56) - sweep, 0.03, l.s * (l.front ? 0.36 : 0.4)];
        const knee = [(hip[0] + foot[0]) / 2 - sweep * 0.4, 0.5 + bob * 0.5, l.s * 0.34];
        place(l.a, hip, knee); place(l.bb, knee, foot); l.pad.position.set(...foot); });
      // a ripple where it pushed off
      q.rings.forEach((o, n) => { const t0 = n ? (late ? 0.245 : START[1]) : START[0], k = min(1, max(0, (v - t0) / 0.14)); o.position.set(HOME[i][0] + dir * D * ((n ? 1 : 0) - 1.5) - dir * 0.2, 0.005, z); o.scale.set(0.35 + 0.9 * k, 0.35 + 0.9 * k, 1); o.visible = k > 0 && k < 0.99; const thin = sin(PI * k); o.scale.z = max(0.001, thin); if (thin < 0.05) o.visible = false; });
    });
  } };
}
sketch('tick-striders-rtl--sign', striders, 1.95, 0.5, 0, 9);

// ---------------------------------------------------------------- two-headed turtle
const tUarch = (() => {
const SKIN = '#8cc25a', SKIN2 = '#5f9143', CHEEK = '#f2c83a';
// ---- motion helpers
const frac = (v) => v - floor(v);
const lerp = (a, b, k) => a + (b - a) * k;
const pulse = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const blinkAt = (u, ...ts) => ts.reduce((k, t) => max(k, pulse(u, t - 0.018, t - 0.004, t + 0.004, t + 0.018)), 0);
const bump = (u, a, b) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0);
// distance travelled as a function of u, from a speed curve, scaled so that one loop covers exactly `total`
function travel(speed, total) { const N = 2000, T = [0]; for (let i = 1; i <= N; i++) T.push(T[i - 1] + speed((i - 0.5) / N)); const k = total / T[N]; return (u) => { const x = min(N, max(0, u * N)), i = min(N - 1, floor(x)); return k * lerp(T[i], T[i + 1], x - i); }; }
// a rod whose two ends can be moved every frame: limbs, necks and stalks stay joined
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = max(0.02, d.length()); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); }; }
// four legs whose feet stay where they were put down: `dist` is how far the body has travelled over the floor
function gait(B, hx, hz, hy, r = 0.11, foot = SKIN2) {
  const L = [[-hx, hz, 0], [hx, hz, 0.25], [-hx, -hz, 0.5], [hx, -hz, 0.75]].map(([x, z, off]) => ({ x, z, off, rod: limb(B, SKIN, r), pad: ball(B, foot, r * 1.1, x, 0.07, z, 1.2, 0.6, 1) }));
  return (dist, stride, moving = 1, tuck = 0) => { const duty = 0.75, A = stride * duty / 2; L.forEach((l) => {
    const q = frac(dist / stride + l.off); let dx, ly = 0; if (q < duty) dx = A * (1 - 2 * q / duty); else { const w = (q - duty) / (1 - duty); dx = A * (2 * S(0, 1, w) - 1); ly = 0.1 * sin(PI * w) * moving; }
    const f = [lerp(l.x + dx, l.x * 0.7, tuck), lerp(0.07 + ly - B.position.y, hy + 0.04, tuck), l.z * lerp(1.1, 0.7, tuck)];
    l.rod([l.x * lerp(1, 0.7, tuck), hy, l.z * lerp(1, 0.7, tuck)], f); l.pad.position.set(f[0] + 0.04, f[1], f[2]); }); };
}
function head(p, k = 1) { // head centred on (0,0,0), looking +x
  const H = grp(p); H.scale.setScalar(k); ball(H, SKIN, 0.2, 0, 0, 0, 1.25, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.1, 0.09, s * 0.15); ball(e, PALE, 0.095, 0, 0, 0); ball(e, INK, 0.058, 0.07, -0.005, s * 0.04); bx(H, SKIN2, 0.19, 0.05, 0.12, 0.12, 0.18, s * 0.16).rotation.z = -0.12; ball(H, CHEEK, 0.07, 0.02, -0.06, s * 0.17, 1.4, 0.8, 0.6); return e; });
  rod(H, INK, [0.2, -0.07, -0.1], [0.2, -0.07, 0.1], 0.014);
  H.userData.blink = (b) => eyes.forEach((e) => { e.scale.y = 1 - 0.88 * b; });
  return H;
}
function dome(p, c1, c2, r = 0.55) { const s = grp(p); add(s, new THREE.SphereGeometry(r, 18, 10, 0, TAU, 0, PI / 2), c1).scale.set(1.15, 0.95, 0.9); const rim = add(s, new THREE.TorusGeometry(r, 0.06, 6, 24), c2); rim.rotation.x = PI / 2; rim.scale.set(1.15, 0.9, 1); ball(s, c1, r * 0.9, 0, 0, 0, 1.15, 0.14, 0.9);
  for (const [a, b] of [[0, 0], [0.85, 0.3], [-0.85, 0.3], [0, 0.82], [0, -0.82], [1.9, 0.7], [-1.9, 0.7]]) { const x = r * 1.15 * sin(a) * cos(b ? 0.5 : 0) * (b ? 0.8 : 0), z = r * 0.9 * cos(a) * (b ? 0.78 : 0), y = r * 0.95 * Math.sqrt(max(0, 1 - (x / (r * 1.15)) ** 2 - (z / (r * 0.9)) ** 2)); ball(s, c2, 0.13, x, y, z, 1.1, 0.45, 1.1); }
  return s; }
function tUarch() {
  const O = new THREE.Group(), G = grp(O); G.rotation.y = -0.85; G.position.x = -0.12; // seen mostly from the front, so the two heads stand left and right
  const B = grp(G); const sh = dome(B, '#2f8f83', '#8fe0c8', 0.46); sh.scale.set(1, 0.85, 1.05); ball(B, '#e8d99a', 0.42, 0, -0.02, 0, 1.15, 0.22, 0.9);
  const HUE = ['#ff9a3d', '#ff9a3d'], skinC = new THREE.Color(SKIN), napC = new THREE.Color('#7d8f86');
  const heads = [-1, 1].map((s, i) => { const n = grp(B, 0.34, 0.08, s * 0.26); n.rotation.order = 'YZX'; rod(n, SKIN, [0, 0, 0], [0.42, 0.12, 0], 0.11); const h = head(n, 1.2); h.position.set(0.56, 0.18, 0);
        const skins = []; h.traverse((o) => { if (o.isMesh && ['#' + skinC.getHexString(), SKIN2].includes('#' + o.material.color.getHexString())) { o.material = o.material.clone(); skins.push({ m: o.material, base: o.material.color.clone() }); } });
    const nm = m(SKIN).clone(); n.children[0].material = nm; skins.push({ m: nm, base: skinC.clone() });
    const zs = [0, 1].map(() => { const at = face(O, 0, 0, 0); return { at, z: zed(at, '#e4f0ff', 1) }; });
    return { n, h, s, skins, zs }; });
  const fm = m(SKIN).clone();
  const fl = [[0.2, -1], [0.2, 1], [-0.36, -1], [-0.36, 1]].map(([x, s]) => { const g = grp(B, x, -0.02, s * 0.34); ball(g, SKIN, x > 0 ? 0.37 : 0.26, x > 0 ? -0.04 : -0.1, 0, s * (x > 0 ? 0.42 : 0.26), 0.55, 0.22, 1.35).material = fm; return { g, s, x }; });
  const fish = HUE.map((c) => { const f = grp(G); f.userData.detached = true; ball(f, c, 0.15, 0, 0, 0, 1.3, 0.95, 0.7); add(f, new THREE.ConeGeometry(0.13, 0.17, 3), c, 0.25, 0, 0).rotation.z = PI / 2; ball(f, PALE, 0.045, -0.1, 0.04, 0.09); ball(f, INK, 0.026, -0.115, 0.04, 0.125); ball(f, PALE, 0.045, -0.1, 0.04, -0.09); ball(f, INK, 0.026, -0.115, 0.04, -0.125); return f; });
  const v = new THREE.Vector3();
  return { G: O, tick(u) {
    const wake = [u < 0.5 ? S(0, 0.07, u) : 1 - S(0.49, 0.56, u), S(0.49, 0.56, u) * (1 - S(0.955, 1, u))];
    const go = [pulse(u, 0.1, 0.3, 0.38, 0.49), pulse(u, 0.6, 0.8, 0.88, 0.99)];
    const turn = go[0] - go[1], row = bump(u, 0.07, 0.34) + bump(u, 0.57, 0.84) + 0.6 * (bump(u, 0.37, 0.5) + bump(u, 0.87, 1.0));
    B.position.set(-0.15 + 0.2 * (go[0] + go[1]), 0.6 + 0.04 * sin(u * TAU * 4) + 0.05 * sin(u * TAU * 18) * min(1, row), -0.3 * turn); B.rotation.set(0.16 * turn, 0.42 * turn, 0.05 * sin(u * TAU * 8));
    heads.forEach((h, i) => { const w = wake[i], nap = 1 - w, eat = i ? 0.8 : 0.3, chomp = bump(u, eat - 0.05, eat + 0.02), chew = bump(u, eat + 0.02, eat + 0.14) * sin((u - eat) * TAU * 30);
      h.n.rotation.y = -h.s * lerp(0.92, 0.72, w); h.n.rotation.z = -0.42 * nap + 0.24 * w + 0.12 * chomp + 0.07 * chew; h.h.userData.blink(max(min(1, nap * 1.25), blinkAt(u, i ? 0.66 : 0.18)));
      h.skins.forEach((k) => k.m.color.copy(k.base).lerp(napC, 0.75 * nap));
      });
    O.updateMatrixWorld(true);
    // the Z's rise from the sleeper, out to its own side of the picture so the shell stays clear of them
    const right = new THREE.Vector3(cos(0.55), 0, -sin(0.55)), mid = B.getWorldPosition(new THREE.Vector3());
    heads.forEach((h, i) => { const nap = 1 - wake[i], top = h.h.getWorldPosition(new THREE.Vector3()), side = top.clone().sub(mid).dot(right) < 0 ? -1 : 1;
      h.zs.forEach((q, j) => { const k = frac(u * 9 + j / 2 + i * 0.25); q.at.position.copy(top).addScaledVector(right, side * (0.34 + 0.34 * k)); q.at.position.y += 0.5 + 0.72 * k; show(q.z, S(0.6, 0.95, nap) * S(0, 0.22, k) * (1 - S(0.8, 1, k)) * (0.3 + 0.2 * k)); }); });
    fm.color.copy(skinC);
    fl.forEach((f) => { const power = min(1, row), a = u * TAU * 18 - (f.x > 0 ? 0 : 1.3); f.g.rotation.x = f.s * (0.12 + 0.75 * power * sin(a)); f.g.rotation.y = f.s * 0.45 * power * cos(a); });
    G.updateMatrixWorld(true);
    fish.forEach((f, i) => { const s = i ? 1 : -1, eat = i ? 0.8 : 0.3; G.worldToLocal(heads[i].h.localToWorld(v.set(0.36, -0.07, 0)));
      const come = S(eat - 0.09, eat, u), k = (1 - S(eat + 0.005, eat + 0.05, u)) + S(eat + 0.14, eat + 0.19, u);
      const regrown = u > eat + 0.1 ? 1 : 0, home = [0.9 + 0.03 * sin(u * TAU * 6 + i), 0.62 + 0.06 * sin(u * TAU * 8 + i * 2), s * 1.48], c = come * (1 - regrown);
      f.position.set(lerp(home[0], v.x + 0.06, c), lerp(home[1], v.y, c), lerp(home[2], v.z, c)); f.rotation.y = -s * PI / 2 + 0.85 + 0.2 * sin(u * TAU * 16 + i); f.scale.setScalar(max(0.001, min(1, k))); f.visible = k > 0.12; });
  } };
}
return tUarch; })();
sketch('tortoise-uarch--sign', tUarch, 1.55, 0.8, 0, 9);

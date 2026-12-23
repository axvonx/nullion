// Set c8: uarch, rtl, cmos. One body, one small trait.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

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

// ---------------------------------------------------------------- bubble: a ring with one eye; a crate drops clean through it
function bubble() {
  const { G, R } = stage(), RIM = '#e8fbff', BLUE = '#7fd8ff';
  const bub = free(grp(R)), shell = grp(bub), flat = grp(shell); flat.rotation.x = 0.55;
  const tor = (c, r, t) => { const o = torus(flat, c, r, t); o.rotation.x = PI / 2; return o; };
  tor(RIM, 0.66, 0.11); tor(BLUE, 0.57, 0.035);
  const e = eye(shell, -0.72, 0.16, 0.06, 0.24);
  const crate = free(grp(R)); bx(crate, '#ffb03a', 0.4, 0.4, 0.4, 0, 0, 0); for (const s of [-1, 1]) bx(crate, '#8a4f1c', 0.44, 0.06, 0.44, 0, s * 0.16, 0);
  const drops = [...Array(8)].map((_, i) => free(ball(R, i % 2 ? RIM : BLUE, 0.11, 0, 0, 0)));
  return { G, tick(u) {
    // up through the hole from below, over the top, and down through it again; then it rests underneath
    const air = min(1, max(0, (u - 0.1) / 0.44)), cy = 0.2 + 1.95 * 4 * air * (1 - air);
    const land = bump(u, 0.53, 0.6) + bump(u, 0.05, 0.11);
    crate.position.set(0, cy - 0.04 * land, 0.02); crate.scale.set(1 + 0.12 * land, 1 - 0.2 * land, 1 + 0.12 * land); crate.rotation.set(0, TAU * S(0.1, 0.54, u), 0);
    const pop = S(0.68, 0.73, u), back = kf(u, [[0.77, 0], [0.88, 1.15], [0.94, 0.95], [0.98, 1]]);
    const s = u < 0.755 ? (1 + 0.22 * bump(u, 0.62, 0.71)) * (1 - pop) : back;
    size(shell, s);
    const bob = 0.09 * sin(u * TAU * 3), flinch = bump(u, 0.15, 0.25) + bump(u, 0.39, 0.49);
    bub.position.set(0, 1.2 + bob, 0);
    shell.scale.x *= 1 + 0.06 * sin(u * TAU * 9) + 0.1 * flinch; shell.scale.z *= 1 - 0.06 * sin(u * TAU * 9) + 0.1 * flinch;
    const watch = env(u, 0.06, 0.12, 0.56, 0.62);
    e.look(L(0.5 * sin(u * TAU * 2), 1, watch), watch * max(-1, min(1, (cy - 1.35) * 1.6)));
    e.scale.y = blink(u, 8, 0.57, 0.6, 0.95);
    drops.forEach((d, i) => { const a = i / 8 * TAU, k = S(0.695, 0.83, u), rr = 0.62 + 0.45 * k; d.position.set(cos(a) * rr, 1.22 + sin(a) * rr * 0.8, sin(a) * 0.15); size(d, S(0.695, 0.72, u) * (1 - S(0.76, 0.84, u))); d.position.y = max(0.55, d.position.y); });
  } };
}
sketch('hollow-bubble-uarch--simple', bubble, 1.28, 1.23, 0, 8);

// ---------------------------------------------------------------- unbuilder: a folding rule that sets off one way, changes its mind, goes the other
function rule() {
  const { G, R } = stage(0.3), N = 3, LEN = 0.58, WOOD = '#ffd04a', WOOD2 = '#f08a1c';
  const segs = [...Array(N)].map((_, i) => { const g = grp(R); bx(g, i % 2 ? WOOD2 : WOOD, LEN + 0.08, 0.42, 0.18, LEN / 2, 0, 0); for (let k = 1; k < 4; k++) bx(g, INK, 0.045, k === 2 ? 0.2 : 0.13, 0.17, LEN * k / 4, 0.12, 0); ball(g, '#8c93ad', 0.11, 0, 0, 0.09); return g; });
  const head = grp(R); head.scale.setScalar(0.92); bx(head, '#e0344a', 0.9, 0.5, 0.34, 0, 0, 0); ball(head, '#d8ffe0', 0.15, 0, -0.05, 0.16, 2.2, 0.9, 0.6); const dot = ball(head, '#3fbf74', 0.11, 0, -0.05, 0.24, 1, 1, 0.6);
  const eyes = [-1, 1].map((s) => eye(head, s * 0.24, 0.29, 0.08, 0.23, [0, 0, 1], PALE));
  const DEG = PI / 180, BUNDLE = { x: 0, a: [76, -72, 76] }, LEFT = { x: 0.72, a: [140, 180, 162] }, RIGHT = { x: -0.72, a: [40, 0, 18] };
  const K = [[0, BUNDLE], [0.08, BUNDLE], [0.2, RIGHT], [0.34, RIGHT], [0.45, BUNDLE], [0.54, BUNDLE], [0.66, LEFT], [0.84, LEFT], [0.95, BUNDLE], [1, BUNDLE]];
  return { G, tick(u) {
    let i = 1; while (i < K.length - 1 && u > K[i][0]) i++;
    const [t0, A] = K[i - 1], [t1, B] = K[i], raw = min(1, max(0, (u - t0) / (t1 - t0)));
    let px = L(A.x, B.x, A.x > 0 && B.x === 0 ? S(0.2, 0.7, raw) : A.x === 0 ? S(0, 0.55, raw) : S(0.45, 1, raw)), py = 0.2;
    const ang = A.a.map((v, j) => { const lag = 0.14 * j / N; const a = L(v, B.a[j], S(lag, 0.86 + lag, raw)) * DEG, flat = 1 - 0.6 * sin(PI * raw) * (A === B ? 0 : 1); return Math.atan2(sin(a) * flat, cos(a)); });
    let low = py; const pts = [[px, py]]; ang.forEach((a) => { px += LEN * cos(a); py += LEN * sin(a); pts.push([px, py]); low = min(low, py); });
    const up = max(0, 0.2 - low); pts.forEach((p) => { p[1] += up; });
    segs.forEach((g, j) => { g.position.set(pts[j][0], pts[j][1], (j % 2) * 0.14); g.rotation.z = ang[j]; });
    const no = env(u, 0.23, 0.25, 0.32, 0.34) + env(u, 0.73, 0.75, 0.82, 0.84);
    const e = pts[N]; head.position.set(e[0], e[1] + 0.06 + 0.025 * sin(u * TAU * 8), 0.22); head.rotation.y = 0.8 * no * sin((u - 0.23) * TAU * 18); head.rotation.z = 0.07 * sin(u * TAU * 4);
    const look = kf(u, [[0, 0], [0.04, 1], [0.21, 1], [0.25, 0], [0.34, 0], [0.45, -0.3], [0.52, -1], [0.71, -1], [0.75, 0], [0.9, 0], [1, 0]]);
    eyes.forEach((o) => { o.look(look, 0); o.scale.y = blink(u, 8, 0.36, 0.5, 0.88) * (1 - 0.55 * no); });
    dot.position.x = 0.14 * sin(u * TAU * 5);
  } };
}
sketch('unbuilder-uarch--simple', rule, 1.27, 0.93, 0, 8);

// ---------------------------------------------------------------- slinky: walks end over end, tossing its bead ahead of itself
function slinky() {
  const { G, R } = stage(0.45), N = 15, DZ = 0.07, A = '#ff7ac8', B = '#ffd0ec', X = 0.8, H = 1.0;
  const rings = [...Array(N)].map((_, i) => { const g = grp(R); torus(g, i % 2 ? A : B, 0.27, 0.052); return g; });
  const links = [...Array(N - 1)].map((_, i) => [0, 1].map(() => link(R, i % 2 ? A : B, 0.03)));
  const faces = [0, 1].map(() => { const g = grp(R); const es = [-0.14, 0.14].map((x) => eye(g, x, 0.02, 0.32, 0.11)); es.forEach((o) => rod(g, '#c23a90', [o.position.x, 0, 0.22], [o.position.x, 0.02, 0.29], 0.06)); return { g, es }; });
  const bead = free(grp(R)); ball(bead, '#fff4a0', 0.19, 0, 0, 0); torus(bead, '#ffb03a', 0.19, 0.035);
  const Z = new THREE.Vector3(0, 0, 1), tan = new THREE.Vector3(), P = new THREE.Vector3(), Q = new THREE.Vector3();
  return { G, tick(u) {
    // two steps: left to right, then back. Ring 0 leads the first step; the far end of the stack leads the second.
    const half = u < 0.5 ? 0 : 1, v = frac(u * 2), w = min(1, max(0, (v - 0.14) / 0.74));
    const pos = [...Array(N)].map((_, i) => {
      const k = i / (N - 1), order = half ? 1 - k : k, t = S(order * 0.5, order * 0.5 + 0.5, w);
      const x0 = half ? X : -X, x1 = -x0, y0 = 0.07 + DZ * (half ? k : 1 - k) * (N - 1), y1 = 0.07 + DZ * (half ? 1 - k : k) * (N - 1);
      return [L(x0, x1, (1 - cos(PI * t)) / 2), L(y0, y1, t) + H * sin(PI * t), 0];
    });
    rings.forEach((g, i) => { const a = pos[max(0, i - 1)], b = pos[min(N - 1, i + 1)]; tan.set(a[0] - b[0], a[1] - b[1], 0); if (tan.lengthSq() < 1e-6) tan.set(0, 1, 0); tan.normalize(); if (tan.y < -0.999) tan.set(0, 1, 0); g.position.set(...pos[i]); g.quaternion.setFromUnitVectors(Z, tan); });
    links.forEach((l, i) => l.forEach((o, j) => { const s = j ? 1 : -1; P.set(s * 0.27, 0, 0).applyQuaternion(rings[i].quaternion).add(rings[i].position); Q.set(s * 0.27, 0, 0).applyQuaternion(rings[i + 1].quaternion).add(rings[i + 1].position); place(o, P.toArray(), Q.toArray()); }));
    faces.forEach((f, i) => { f.g.position.set(...pos[i ? N - 1 : 0]); f.es.forEach((o) => { o.scale.y = blink(u, 7, 0.05, 0.47 + i * 0.1); }); });
    const t = S(0.08, 0.93, v), top = 0.07 + DZ * (N - 1) + 0.23;
    const bx0 = half ? X : -X;
    bead.position.set(L(bx0, -bx0, t), top + 1.05 * sin(PI * t) - 0.05 * bump(v, 0.93, 1) , 0.02);
    faces.forEach((f) => f.es.forEach((o) => o.look((bead.position.x - f.g.position.x) * 0.8, 0.8)));
  } };
}
sketch('shortcut-tube-uarch--simple', slinky, 1.4, 1.22, 0, 7);

// ---------------------------------------------------------------- glitch: up, wild look round, gone
function glitch() {
  const { G, R } = stage(0), PINK = '#ff5de0';
  ball(R, '#4a2a66', 0.55, 0, 0.02, 0, 1, 0.16, 0.6);
  const nub = ball(R, PINK, 0.16, 0, 0.1, 0, 1.4, 0.7, 1);
  const bolt = grp(R, 0, 0.06, 0);
  const PTS = [[0, 0], [0.34, 0.42], [-0.2, 0.68], [0.26, 1.14], [-0.04, 1.46]];
  PTS.slice(1).forEach((q, i) => { const a = PTS[i]; rod(bolt, PINK, [a[0], a[1], 0], [q[0], q[1], 0], 0.13); ball(bolt, PINK, 0.135, q[0], q[1], 0); }); ball(bolt, PINK, 0.135, 0, 0, 0);
  const head = grp(bolt, -0.04, 1.62, 0); ball(head, PINK, 0.34, 0, 0, 0); const e = eye(head, 0, 0.02, 0.24, 0.23);
  const spark = free(grp(R)); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4; rod(spark, '#fff4a0', [0, 0, 0], [cos(a) * 0.3, sin(a) * 0.3, 0], 0.07, 0.008); } ball(spark, '#ffffff', 0.09, 0, 0, 0);
  return { G, tick(u) {
    const h = kf(u, [[0.2, 0], [0.27, 1.16], [0.31, 0.94], [0.35, 1], [0.63, 1], [0.66, 1.1], [0.72, 0]]);
    bolt.scale.set(max(0.001, min(1, h * 1.8)), max(0.001, h), max(0.001, min(1, h * 1.8))); bolt.visible = h > 0.02;
    const shiver = env(u, 0.08, 0.12, 0.2, 0.23);
    size(nub, 1 + 0.5 * shiver + 0.1 * sin(u * TAU * 6) - 0.9 * env(u, 0.22, 0.26, 0.68, 0.73));
    nub.position.x = 0.07 * shiver * sin(u * TAU * 40);
    const wild = env(u, 0.3, 0.34, 0.62, 0.65);
    bolt.rotation.z = 0.2 * wild * sin((u - 0.3) * TAU * 6);
    head.position.x = -0.04 + 0.1 * wild * sin((u - 0.3) * TAU * 9);
    e.look(kf(u, [[0.3, 0], [0.36, -1.1], [0.41, -1.1], [0.45, 1.1], [0.5, 1.1], [0.54, -1.1], [0.57, 0.3], [0.61, 0]]), 0.6 * bump(u, 0.55, 0.62));
    head.scale.setScalar(1 + 0.18 * bump(u, 0.27, 0.36));
    spark.position.set(0.12 * sin(u * TAU * 4), L(1.5, 0.45, S(0.68, 0.94, u)), 0.1); spark.rotation.z = u * TAU * 3; size(spark, env(u, 0.67, 0.72, 0.86, 0.96) * (1 + 0.2 * sin(u * TAU * 20)));
  } };
}
sketch('glitch-spike-rtl--simple', glitch, 1.38, 1.12, 1, 6);

// ---------------------------------------------------------------- the three in a hoop: rolling, each must differ from its neighbour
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
  return { G, tick(u) {
    const t = u * 6, n = floor(t) % 6, f = t - floor(t), k = S(0.45, 0.85, f);
    const flips = (i) => floor((n + 2 - i) / 3) + (n % 3 === i ? k : 0);
    const hot = [0, 1, 2].map((i) => (i === (n + 2) % 3 ? 1 - k : 0) + (i === n % 3 ? k : 0));
    const x = -0.62 * cos(u * TAU);
    W.position.x = x; spin.rotation.z = -x / Rr;
    tiles.forEach((c, i) => {
      const cross = max(hot[i], hot[(i + 2) % 3]);
      c.g.rotation.z = x / Rr + 0.07 * cross * sin(u * TAU * 30 + i * 2);
      c.f.rotation.y = PI * (flips(i) % 2);
      c.g.scale.setScalar(1 + (n % 3 === i ? 0.14 * bump(f, 0.3, 0.95) : 0));
      for (const face of c.faces) { face.brows.forEach((o, j) => { o.rotation.z = (j ? 1 : -1) * 0.55 * cross; }); face.lips.forEach((o, j) => { o.rotation.z = (j ? 1 : -1) * L(0.45, -0.55, cross); }); }
    });
  } };
}
sketch('three-no-wheel-rtl--simple', hoop, 1.38, 1.1, 1, 8);

// ---------------------------------------------------------------- the unknown blot: oozes, leaves a grey smear, ducks under the sweeping bar
function blot() {
  const { G, R } = stage(), DARK = '#5a2a86', DARK2 = '#7a3aa8';
  const smear = [...Array(15)].map((_, i) => { const x = -1.2 + i * 0.17; return { x, o: free(ball(R, i % 2 ? '#8b8798' : '#a19dac', 0.23, x, 0.015, 0.05 * sin(i * 2.3), 1, 0.16, 1.7)) }; });
  const B = free(grp(R)), body = grp(B); B.scale.setScalar(1.35);
  ball(body, DARK, 0.46, 0, 0.34, 0, 1.15, 0.95, 0.85);
  for (const [x, y, z, r] of [[-0.45, 0.14, 0.1, 0.22], [0.45, 0.14, 0.05, 0.2], [-0.12, 0.62, 0, 0.27], [0.2, 0.56, -0.08, 0.25], [0.08, 0.1, 0.3, 0.2]]) ball(body, DARK2, r, x, y, z);
  const face = grp(body, 0, 0.42, 0.45); for (const s of [-1, 1]) { const g = grp(face); g.rotation.z = s * PI / 4; bx(g, '#ff5de0', 0.54, 0.12, 0.08, 0, 0, 0); for (const k of [-1, 1]) ball(g, '#ff5de0', 0.06, k * 0.27, 0, 0); }
  const bar = free(grp(R)); bx(bar, '#fff8c0', 0.16, 0.16, 1.5, 0, 0.66, 0); for (const z of [-0.74, 0.74]) bx(bar, '#8affc8', 0.22, 0.72, 0.14, 0, 0.36, z);
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = frac(u * 2), d = half ? -1 : 1;
    const go = S(0.02, 0.44, v), x = d * L(-0.65, 0.65, go);
    const sweep = S(0.52, 0.86, v), bpos = d * L(-1.75, 1.75, sweep), born = env(v, 0.48, 0.54, 0.84, 0.9);
    bar.position.x = bpos; size(bar, born);
    B.position.x = x;
    const duck = env(v, 0.6, 0.66, 0.83, 0.89), peep = bump(v, 0.89, 0.98);
    const crawl = env(v, 0.02, 0.08, 0.38, 0.44) * sin(u * TAU * 16);
    body.scale.set(1 + 0.14 * crawl + 0.18 * duck - 0.08 * peep, 1 - 0.1 * crawl - 0.66 * duck + 0.2 * peep + 0.025 * sin(u * TAU * 12), 1 + 0.1 * duck - 0.1 * crawl * 0.5);
    face.rotation.y = 0.3 * d * env(v, 0.02, 0.1, 0.36, 0.44) - 0.35 * bump(v, 0.88, 0.93) + 0.35 * bump(v, 0.93, 0.99);
    face.scale.y = blink(u, 10, 0.23, 0.73);
    // smear appears behind it and goes where the bar has passed
    smear.forEach((s) => { const q = half ? -s.x : s.x; const left = S(q + 0.3, q + 0.55, L(-0.65, 0.65, go)), wiped = S(q - 0.1, q + 0.15, L(-1.75, 1.75, sweep));
      // what was laid on the way out has been wiped before the way back starts
      size(s.o, left * (1 - wiped)); s.o.scale.set(s.o.scale.x, s.o.scale.x * 0.16, s.o.scale.x * 1.7); });
  } };
}
sketch('unknown-stain-rtl--simple', blot, 1.7, 0.55, 0, 10);

// ---------------------------------------------------------------- cat on a fence: teeters for too long, drops to one side, washes
function cat() {
  const { G, R } = stage(0), CREAM = '#f0ddb8', PLUM = '#7a3a72', WOOD = '#8c93b8', TOP = 0.86;
  const F = grp(R); F.rotation.y = 0.85;
  bx(R, WOOD, 0.16, TOP, 0.12, 0, TOP / 2, 0.02); bx(R, '#c9cfe6', 0.22, 0.08, 0.18, 0, TOP - 0.04, 0.02);
  for (const y of [0.25, 0.58]) bx(F, '#8c93b8', 0.08, 0.09, 1.1, 0, y, -0.55);
  for (const z of [-0.55, -1.1]) bx(F, '#8c93b8', 0.12, TOP - 0.1, 0.1, 0, (TOP - 0.1) / 2, z);
  const cat = free(grp(R)), body = grp(cat);
  ball(body, CREAM, 0.34, 0, 0.42, 0, 1, 1.08, 0.9);
  ball(body, PALE, 0.2, 0, 0.36, 0.2, 1, 1.15, 0.7);
  const paws = [-1, 1].map((s) => { const leg = link(body, CREAM, 0.09), paw = ball(body, PALE, 0.11, 0, 0, 0, 1, 0.7, 1.2); return { s, leg, paw }; });
  const head = grp(body, 0, 0.96, 0.08); ball(head, CREAM, 0.34, 0, 0, 0, 1.08, 0.9, 1);
  for (const s of [-1, 1]) { const ear = add(head, new THREE.ConeGeometry(0.14, 0.3, 4), PLUM, s * 0.22, 0.31, 0); ear.rotation.z = -s * 0.35; }
  const eyes = [-1, 1].map((s) => { const g = grp(head, s * 0.14, 0.04, 0.29); ball(g, '#5ee06a', 0.1, 0, 0, 0, 1, 1, 0.7); ball(g, INK, 0.05, 0, 0, 0.07, 0.7, 1.5, 0.7); return g; });
  ball(head, PALE, 0.1, 0, -0.11, 0.29, 1.3, 0.8, 0.8); ball(head, '#ef7f9a', 0.045, 0, -0.07, 0.38);
  for (const s of [-1, 1]) for (const d of [-0.05, 0.04]) rod(head, PALE, [s * 0.12, -0.1, 0.32], [s * 0.52, -0.1 + d * 1.6, 0.27], 0.01);
  const tail = [...Array(13)].map((_, i) => ball(body, i > 10 || i % 3 === 2 ? PLUM : CREAM, 0.1, 0, 0, 0));
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = frac(u * 2), d = half ? -1 : 1;
    // teeter: three swings, each bigger; then over it goes
    const wob = d * sin(v / 0.34 * TAU * 2.5) * 0.55 * S(0, 0.34, v) * (1 - S(0.34, 0.4, v));
    const off = S(0.36, 0.5, v), back = S(0.82, 0.95, v);
    const x = d * 0.56 * (S(0.35, 0.45, v) - S(0.84, 0.95, v));
    const y = L(TOP, 0, S(0.39, 0.5, v)) + L(0, TOP, back) + 0.42 * bump(v, 0.82, 0.95) + 0.16 * bump(v, 0.36, 0.44);
    const squash = bump(v, 0.49, 0.56) + bump(v, 0.945, 0.995) + 0.5 * bump(v, 0.79, 0.83);
    cat.position.set(x, y, 0.04);
    cat.rotation.z = -wob - d * 0.55 * bump(v, 0.34, 0.5) + 0.3 * d * bump(v, 0.83, 0.94);
    body.scale.set(1 + 0.14 * squash, 1 - 0.18 * squash + 0.012 * sin(u * TAU * 14), 1);
    const wash = env(v, 0.57, 0.62, 0.74, 0.79), lick = wash * sin((v - 0.57) * TAU * 14);
    const flail = env(v, 0.2, 0.28, 0.46, 0.5);
    paws.forEach((p) => { const w = p.s === -d ? wash : 0; const px = L(p.s * 0.12, p.s * 0.07, w) + p.s * 0.3 * flail, py = L(0.07, 0.72 + 0.09 * lick, w) + 0.32 * flail * (0.5 + 0.5 * p.s * sin(v * TAU * 9)), pz = L(0.24, 0.5, w);
      p.paw.position.set(px, py, pz); place(p.leg, [p.s * 0.16, 0.4, 0.16], [px, py, pz]); });
    head.rotation.set(0.16 * wash + 0.12 * lick, 0, wob * 0.5 - d * 0.22 * wash + 0.02 * sin(u * TAU * 4));
    const shut = max(wash * 0.9, 1 - blink(u, 10, 0.02, 0.4, 0.9));
    eyes.forEach((o) => { o.scale.y = max(0.12, 1 - 0.88 * shut); o.scale.x = 1 + 0.2 * flail; });
    tail.forEach((t, i) => { const k = i / 12, sw = L(-wob * 1.3, 0.12 * sin(u * TAU * 6 - k * 3), off * (1 - back)); t.position.set(-(0.2 + 0.3 * sin(k * 2.2)) + sw * k, 0.22 + 0.9 * k * k, -0.2 - 0.06 * sin(k * 3)); });
  } };
}
sketch('cat-rtl--simple', cat, 1.4, 1.22, 1, 10);

// ---------------------------------------------------------------- two-headed snapping turtle: the heads lock into a ring that glows, then dark, then let go
function turtle() {
  const { G, R } = stage(0.3), SKIN = '#74b83c', SKIN2 = '#54912c';
  const B = grp(R);
  const sh = grp(B, 0, 0.3, 0); add(sh, new THREE.SphereGeometry(0.62, 18, 10, 0, TAU, 0, PI / 2), '#5a6a36').scale.set(1.15, 0.95, 0.9); ball(sh, '#8f9c52', 0.57, 0, 0, 0, 1.2, 0.14, 0.95);
  for (const [x, y] of [[0.32, 0.5], [0, 0.6], [-0.32, 0.5]]) for (const z of [-0.24, 0.24]) add(sh, new THREE.ConeGeometry(0.11, 0.27, 5), '#d9d09a', x, y - 0.01, z).rotation.set(z * 1.4, 0, -x * 1.2);
  for (const x of [-0.4, 0.4]) for (const z of [-0.4, 0.4]) { ball(B, SKIN2, 0.17, x, 0.2, z, 1, 1.25, 1); ball(B, SKIN, 0.13, x + 0.07, 0.07, z * 1.08, 1.4, 0.55, 1); }
  const NS = 22;
  const necks = [0, 1].map(() => [...Array(NS)].map(() => ball(B, SKIN, 0.14, 0, 0, 0)));
  const heads = [0, 1].map(() => { const H = grp(B); H.rotation.order = 'YZX';
    ball(H, SKIN, 0.24, 0, 0, 0, 1.2, 1, 1);
    const eyes = [-1, 1].map((s) => eye(H, 0.1, 0.12, s * 0.19, 0.11, [0.8, 0, s * 0.6], PALE));
    rod(H, '#d9c46a', [0.19, -0.02, 0], [0.45, -0.05, 0], 0.11, 0.07); rod(H, '#d9c46a', [0.45, -0.05, 0], [0.47, -0.2, 0], 0.07, 0.008);
    const jaw = grp(H, 0.05, -0.15, 0); bx(jaw, SKIN2, 0.36, 0.09, 0.26, 0.17, -0.05, 0);
    return { H, eyes, jaw }; });
  const mats = []; B.traverse((o) => { if (!o.isMesh) return; o.material = o.material.clone(); mats.push({ m: o.material, base: o.material.color.clone(), neck: necks.findIndex((n) => n.includes(o)), o }); });
  necks.forEach((n) => n.forEach((o, j) => { mats.find((q) => q.o === o).j = j; }));
  const night = C('#14162a'), hotA = C('#ff8a2a'), hotB = C('#ffe86a'), tmp = new THREE.Color();
  const bez = (p, q) => p[0].map((_, k) => (1 - q) ** 3 * p[0][k] + 3 * (1 - q) ** 2 * q * p[1][k] + 3 * (1 - q) * q * q * p[2][k] + q ** 3 * p[3][k]);
  const REST = [[[0.45, 0.5, 0], [0.8, 0.45, 0], [0.7, 0.85, 0], [1.05, 0.85, 0]], [[-0.45, 0.5, 0], [-0.8, 0.45, 0], [-0.7, 0.85, 0], [-1.05, 0.85, 0]]];
  const LOCK = [[[0.45, 0.5, 0], [1.4, 0.9, 0], [1.3, 1.85, 0], [0.49, 1.75, 0]], [[-0.45, 0.5, 0], [-1.4, 0.9, 0], [-1.3, 1.85, 0], [-0.49, 1.75, 0]]];
  return { G, tick(u) {
    const lock = S(0.18, 0.32, u) * (1 - S(0.76, 0.86, u));
    const heat = env(u, 0.32, 0.6, 0.64, 0.68), dark = env(u, 0.64, 0.68, 0.74, 0.8);
    const shake = heat * sin(u * TAU * 60);
    B.position.set(0.015 * shake, 0, 0); sh.scale.set(1 + 0.04 * heat, 1 - 0.07 * heat + 0.015 * sin(u * TAU * 10), 1);
    heads.forEach((h, i) => {
      const d = i ? -1 : 1, P = REST[i].map((p, k) => p.map((v, a) => L(v, LOCK[i][k][a], lock)));
      const idle = 1 - lock; P[3][1] += idle * 0.13 * sin(u * TAU * 3 + i * 2.5); P[3][0] += idle * d * 0.06 * sin(u * TAU * 2 + i);
      necks[i].forEach((o, j) => o.position.set(...bez(P, j / (NS - 1))));
      const end = P[3]; h.H.position.set(end[0], end[1] + 0.012 * shake, end[2]);
      h.H.rotation.y = i ? PI * (1 - lock) : PI * lock; h.H.rotation.z = 0.08 * heat * sin(u * TAU * 25);
      h.jaw.rotation.z = -0.8 * max(bump(u, 0.13 + i * 0.05, 0.31 + i * 0.02), bump(u, 0.44 + i * 0.06, 0.52 + i * 0.06), bump(u, 0.74, 0.83));
      const shut = max(1 - blink(u, 9, 0.06 + i * 0.05, 0.89, 0.93), env(u, 0.66, 0.7, 0.74, 0.78));
      h.eyes.forEach((e) => { e.scale.y = max(0.12, 1 - 0.88 * shut); e.scale.x = e.scale.z = 1 + 0.2 * heat; });
    });
    mats.forEach((q) => { q.m.color.copy(q.base); if (q.neck >= 0) { const w = heat * (0.72 + 0.28 * sin(u * TAU * 20 - q.j * 0.7)); tmp.copy(hotA).lerp(hotB, S(0.5, 1, heat) * (0.5 + 0.5 * sin(u * TAU * 14 - q.j * 0.5))); q.m.color.lerp(tmp, min(1, w * 1.3)); } q.m.color.lerp(night, 0.66 * dark); });
  } };
}
sketch('tortoise-cmos--simple', turtle, 1.3, 0.98, 0, 9);

// ---------------------------------------------------------------- hamster: beads into the cheeks; they glow on while it sleeps
function hamster() {
  const { G, R } = stage(0.45), HAM = '#e8923c', CREAM = '#f8e6c4', BLUE = '#43e0ff';
  const g = grp(R, -0.2, 0, 0), B = grp(g);
  ball(B, HAM, 0.56, -0.12, 0.58, 0, 1.1, 1, 1); ball(B, CREAM, 0.44, 0.04, 0.46, 0.1, 1.05, 0.9, 1); ball(B, CREAM, 0.12, -0.72, 0.5, 0);
  for (const s of [-1, 1]) ball(B, '#f4a8b6', 0.14, 0.12, 0.08, s * 0.3, 1.5, 0.6, 1);
  const H = grp(B, 0.25, 1.02, 0); ball(H, HAM, 0.43, 0, 0, 0); ball(H, CREAM, 0.17, 0.32, -0.12, 0, 0.9, 0.8, 1.2); ball(H, '#ef7f9a', 0.08, 0.47, -0.07, 0);
  for (const s of [-1, 1]) { ball(H, HAM, 0.17, -0.08, 0.36, s * 0.26, 0.6, 1, 1); ball(H, '#ef9fb0', 0.1, 0.0, 0.36, s * 0.27, 0.5, 1, 1); }
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.32, 0.12, s * 0.23); const o = grp(e); ball(o, INK, 0.11, 0, 0, 0); ball(o, '#ffffff', 0.04, 0.08, 0.05, s * 0.035); const lid = bx(e, INK, 0.08, 0.035, 0.22, 0.06, 0, 0); return { o, lid }; });
  const cheeks = [-1, 1].map((s) => { const c = grp(H, 0.1, -0.2, s * 0.33); const b = ball(c, CREAM, 0.26, 0, 0, 0); b.material = new THREE.MeshBasicMaterial({ color: CREAM }); const gl = ball(c, '#e8fdff', 0.07, 0.15, 0.1, s * 0.17); return { c, s, col: b.material.color, gl }; });
  const paws = [-1, 1].map((s) => { const arm = link(B, HAM, 0.09), paw = ball(B, '#f4a8b6', 0.11, 0, 0, 0); return { s, arm, paw }; });
  const beadAt = [[1.15, 0.13, 0.28], [1.42, 0.13, 0.0], [1.15, 0.13, -0.28], [1.2, 0.34, 0.02]];
  const beads = beadAt.map(() => { const o = free(grp(R)); const b = ball(o, BLUE, 0.14, 0, 0, 0); b.material = new THREE.MeshBasicMaterial({ color: BLUE }); ball(o, '#e8fdff', 0.045, 0.05, 0.07, 0.11); return o; });
  const zz = [0, 1].map(() => { const o = free(grp(R)); for (const [a, b] of [[[-0.1, 0.1, 0], [0.1, 0.1, 0]], [[0.1, 0.1, 0], [-0.1, -0.1, 0]], [[-0.1, -0.1, 0], [0.1, -0.1, 0]]]) rod(o, '#ffffff', a, b, 0.03); return o; });
  const mouth = new THREE.Vector3(), tmp = new THREE.Vector3();
  return { G, tick(u) {
    const sleep = S(0.42, 0.52, u) * (1 - S(0.74, 0.8, u)), breathe = sin(u * TAU * 7) * sleep;
    const inn = [3, 0, 1, 2].map((b, n) => S(0.05 + n * 0.08, 0.13 + n * 0.08, u));
    const out = [3, 0, 1, 2].map((b, n) => S(0.82 + (3 - n) * 0.03, 0.89 + (3 - n) * 0.03, u));
    const full = [3, 0, 1, 2].reduce((k, b, n) => k + (inn[n] - out[n]) / 4, 0);
    const chomp = [0, 1, 2, 3].reduce((k, n) => k + bump(u, 0.11 + n * 0.08, 0.17 + n * 0.08), 0);
    B.scale.set(1 + 0.12 * sleep, 1 - 0.16 * sleep + 0.05 * breathe + 0.012 * sin(u * TAU * 16), 1 + 0.05 * sleep);
    H.position.set(0.25 - 0.02 * sleep, 1.02 - 0.3 * sleep, 0); H.rotation.z = -0.3 * sleep - 0.12 * chomp; H.rotation.y = -0.3 - 0.3 * sleep;
    cheeks.forEach((q) => { const k = 0.6 + 0.8 * full + 0.07 * bump(u % 0.08, 0.04, 0.078) * (u < 0.37 ? 1 : 0); q.c.scale.setScalar(k * (1 + 0.07 * sin(u * TAU * 7) * sleep)); q.c.position.set(0.1, -0.2 - 0.04 * full, q.s * (0.3 + 0.1 * full));
      q.col.copy(C(CREAM)).lerp(C(BLUE), min(1, full * 1.3)).lerp(C('#b8f6ff'), (0.5 + 0.5 * sin(u * TAU * 7)) * sleep * 0.6); size(q.gl, S(0.1, 0.6, full)); });
    eyes.forEach((e) => { const shut = max(sleep, 1 - blink(u, 10, 0.02, 0.38, 0.97)); e.o.scale.y = 1 - 0.9 * shut; size(e.lid, S(0.4, 1, shut)); });
    g.updateMatrixWorld(true); R.updateMatrixWorld(true);
    H.localToWorld(mouth.set(0.45, -0.22, 0)); R.worldToLocal(mouth);
    beads.forEach((o, n) => { const i = [3, 0, 1, 2].indexOf(n), k = inn[i] * (1 - out[i]), a = beadAt[n];
      o.position.set(L(a[0], mouth.x, k), L(a[1], mouth.y, k) + 0.35 * sin(PI * k), L(a[2], mouth.z, k)); size(o, 1 - S(0.75, 0.98, k)); });
    paws.forEach((p) => { const work = env(u, 0.03, 0.08, 0.37, 0.41) + env(u, 0.79, 0.83, 0.95, 0.99), tap = sin(u * TAU * 12.5) * 0.09 * work;
      const to = [L(0.48, 0.72, work), L(0.42, 0.66 + p.s * tap, work) - 0.22 * sleep, p.s * 0.2]; p.paw.position.set(...to); place(p.arm, [0.22, 0.6, p.s * 0.28], to); });
    zz.forEach((o, i) => { const k = frac((u - 0.5) / 0.12 + i * 0.5), on = env(u, 0.5, 0.54, 0.7, 0.74); o.position.set(0.45 + 0.35 * k, 1.35 + 0.6 * k, 0.1); size(o, on * sin(PI * k) * 1.3); });
  } };
}
sketch('hamster-cmos--simple', hamster, 1.35, 0.95, 0, 10);

// ---------------------------------------------------------------- single-file fish: each copies the one in front; a sharp turn scatters the rest
function fishes() {
  const { G, R } = stage(0.2), N = 5, COLS = ['#ffd23a', '#ffab2e', '#ff7f45', '#f2618a', '#b86ad8'];
  const fish = [...Array(N)].map((_, i) => { const g = grp(R), b = grp(g); g.rotation.order = 'YXZ'; g.userData.detached = true;
    ball(b, COLS[i], 0.24, 0, 0, 0, 1.15, 1, 0.75); ball(b, PALE, 0.15, 0.05, -0.09, 0, 1.3, 0.7, 0.9);
    const tail = grp(b, -0.24, 0, 0); const t = add(tail, new THREE.ConeGeometry(0.17, 0.24, 4), COLS[i], -0.09, 0, 0); t.rotation.z = -PI / 2; t.scale.z = 0.3;
    const eyes = [-1, 1].map((s) => eye(b, 0.13, 0.05, s * 0.15, 0.09, [0.5, 0, s]));
    return { g, b, tail, eyes }; });
  const bubs = [...Array(9)].map(() => free(ball(R, '#cfefff', 0.07, 0, 0, 0)));
  const puff = [...Array(8)].map(() => free(ball(R, '#ffffff', 0.13, 0, 0, 0)));
  const X = (i) => 1.1 - i * 0.55;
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
    puff.forEach((o, i) => { const a = i / 8 * TAU, k = S(0.52, 0.72, u); o.position.set(0.1 + cos(a) * (0.2 + 0.9 * k), 1.0 + sin(a) * (0.15 + 0.6 * k), -0.3); size(o, env(u, 0.52, 0.57, 0.62, 0.74) * 1.2); });
  } };
}
sketch('stage-fish-uarch', fishes, 1.36, 1.05, 0, 8);

// ---------------------------------------------------------------- stubborn puffin: one fish will not turn it; two will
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
  return { G, tick(u) {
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
sketch('stubborn-puffin-uarch', puffin, 1.5, 1.02, 0, 10);

// ---------------------------------------------------------------- tick striders: three dart forward on one beat; one is late and dashes to catch up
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
  const D = 0.42, START = [0.04, 0.15, 0.33], DUR = 0.055, TURN = [0.41, 0.49];
  // one half of the loop: three darts from -1.5 D to +1.5 D. Returns how far along (in darts) and how hard it is pushing
  const darts = (v, late) => { let along = 0, push = 0; START.forEach((t, k) => { const lag = late && k === 1; const a = lag ? 0.27 : t, d = lag ? 0.04 : DUR; along += S(a, a + d, v); push += bump(v, a, a + d * 1.3) * (lag ? 1.35 : 1); }); return { along, push }; };
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = u - half * 0.5, dir = half ? -1 : 1, turn = S(TURN[0], TURN[1], v);
    bugs.forEach((q, i) => {
      const late = i === LATE, { along, push } = darts(v, late);
      const x = HOME[i][0] + dir * D * (along - 1.5), z = HOME[i][1];
      // it has not noticed the others leave: looks out at us, then jumps to it
      const dozing = late ? env(v, 0.11, 0.16, 0.24, 0.26) : 0, jolt = late ? env(v, 0.24, 0.26, 0.31, 0.33) : 0;
      const hop = bump(v, TURN[0], TURN[1]) * 0.16 + (late ? bump(v, 0.247, 0.287) * 0.18 : 0);
      q.g.position.set(x, hop, z);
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
      q.rings.forEach((o, n) => { const t0 = n ? (late ? 0.27 : START[1]) : START[0], k = min(1, max(0, (v - t0) / 0.14)); o.position.set(HOME[i][0] + dir * D * ((n ? 1 : 0) - 1.5) - dir * 0.2, 0.005, z); o.scale.set(0.35 + 0.9 * k, 0.35 + 0.9 * k, 1); o.visible = k > 0 && k < 0.99; const thin = sin(PI * k); o.scale.z = max(0.001, thin); if (thin < 0.05) o.visible = false; });
    });
  } };
}
sketch('tick-striders-rtl', striders, 1.9, 0.45, 0, 9);

// ---------------------------------------------------------------- gap shufflers: each hops forward into the gap, so the gap walks back
function shufflers() {
  const { G, R } = stage(0.2), N = 7, SP = 0.46, TEAL = '#2fc7b4', TEAL2 = '#7ff0dc';
  const X = (s) => (s - (N - 1) / 2) * SP;
  const bugs = [...Array(N - 1)].map(() => { const g = grp(R), b = grp(g);
    ball(b, TEAL, 0.21, -0.02, 0.27, 0, 1, 1, 1); ball(b, TEAL2, 0.08, -0.06, 0.45, 0.06, 1.3, 0.6, 1);
    const eyes = [-1, 1].map((s) => eye(b, 0.14, 0.34, s * 0.1, 0.085, [1, 0, s * 0.5]));
    for (const s of [-1, 1]) { rod(b, TEAL2, [0.04, 0.44, s * 0.07], [0.12, 0.66, s * 0.14], 0.016); ball(b, TEAL2, 0.04, 0.12, 0.66, s * 0.14); }
    const feet = [-1, 1].map((s) => ball(g, '#1c7a70', 0.08, 0, 0.05, s * 0.13, 1.4, 0.65, 1));
    return { g, b, eyes, feet }; });
  const MOVE = 0.066, TURN = (1 - 12 * MOVE) / 2;
  return { G, tick(u) {
    // out: six hops rightward, then everyone turns round; back: six hops leftward, then turn again
    const half = u < 0.5 ? 0 : 1, v = u - half * 0.5, turn = S(6 * MOVE, 6 * MOVE + TURN, v);
    bugs.forEach((q, i) => {
      // out: bug i starts in slot i and ends in slot i+1; the rightmost (5) goes first. back: the leftmost goes first.
      const n = half ? i : N - 2 - i, k = min(1, max(0, (v - n * MOVE) / MOVE)), e = S(0, 1, k);
      const from = half ? i + 1 : i, to = half ? i : i + 1, arc = sin(PI * S(0.08, 0.92, k));
      q.g.position.set(L(X(from), X(to), e), 0.56 * arc, 0);
      const face = half ? L(PI, TAU, turn) : L(0, PI, turn);
      q.g.rotation.y = face; q.g.position.y += 0.14 * bump(turn, 0, 1);
      const squash = bump(k, 0.86, 1) + bump(k, 0, 0.14);
      q.b.scale.set(1 + 0.15 * squash, 1 - 0.2 * squash + 0.1 * arc + 0.035 * sin(u * TAU * 14 + i * 1.3), 1);
      q.eyes.forEach((o) => { o.scale.y = blink(u, 9, 0.1 + i * 0.13); });
    });
  } };
}
sketch('hole-queue-cmos', shufflers, 1.38, 0.6, 0, 9);

// ---------------------------------------------------------------- fin fish: three fins cruise under a stone arch and light up; then it surfaces and yawns
function finfish() {
  const { G, R } = stage(-0.2), STONE = '#7a6a9a', ORANGE = '#e8862a';
  bx(R, '#3c3158', 3.3, 0.1, 1.1, 0, -0.05, 0);
  for (const z of [-0.4, 0.4]) bx(R, STONE, 0.3, 0.98, 0.18, -0.15, 0.49, z); bx(R, '#9a8aba', 0.34, 0.2, 0.98, -0.15, 1.08, 0);
  const shape = new THREE.Shape(); shape.moveTo(-0.24, 0); shape.quadraticCurveTo(-0.08, 0.5, -0.14, 0.78); shape.quadraticCurveTo(0.2, 0.55, 0.24, 0); shape.lineTo(-0.24, 0);
  const fins = [-0.72, -0.24, 0.24].map((dx) => { const g = free(grp(R)); const o = add(g, new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 }), ORANGE, 0, 0, -0.04); return { g, dx, col: own(o) }; });
  const head = free(grp(R)), hb = grp(head); ball(hb, ORANGE, 0.3, 0, 0.05, 0, 1.1, 1, 0.95);
  const eyes = [-1, 1].map((s) => eye(hb, 0.14, 0.2, s * 0.2, 0.11, [0.8, 0, s * 0.5]));
  const mouth = grp(hb, 0.29, -0.02, 0); ball(mouth, '#4a1630', 0.12, 0, 0, 0, 0.7, 1, 1.1);
  const wake = [...Array(5)].map(() => free(ball(R, '#8c7ab8', 0.12, 0, 0, 0, 1.6, 0.5, 1)));
  return { G, tick(u) {
    const x = L(-0.7, 0.62, S(0.02, 0.62, u)), up = S(0.02, 0.1, u) * (1 - S(0.9, 0.97, u));
    fins.forEach((f, i) => { const fx = x + f.dx; f.g.position.set(fx, 0, 0.03 * sin(u * TAU * 8 - i * 1.6)); f.g.scale.set(max(0.001, up), max(0.001, up * (1 + 0.05 * sin(u * TAU * 8 - i * 1.6))), 1); f.g.visible = up > 0.02; f.g.rotation.y = 0.1 * sin(u * TAU * 8 - i * 1.6 + 1);
      const lit = max(0, 1 - Math.abs(fx + 0.15) * 2.4) * up; f.col.copy(C(ORANGE)).lerp(C('#fff8a0'), min(1, lit * 1.6)); f.g.scale.y *= 1 + 0.12 * lit; });
    const rise = kf(u, [[0.56, 0], [0.64, 1.15], [0.68, 1], [0.86, 1], [0.93, 0]]), yawn = env(u, 0.69, 0.75, 0.8, 0.85);
    head.position.set(x + 0.68, L(-0.05, 0.2, min(1, rise)) + 0.06 * (rise - 1) * S(0.6, 0.7, u), 0); size(head, min(1.15, rise));
    hb.rotation.z = 0.4 * yawn; hb.scale.set(1 - 0.05 * yawn, 1 + 0.12 * yawn, 1);
    mouth.scale.set(1, 0.18 + 1.5 * yawn, 0.7 + 0.5 * yawn);
    eyes.forEach((o) => { o.scale.y = max(0.12, blink(u, 9, 0.66, 0.88) * (1 - 0.85 * yawn)); });
    wake.forEach((w, i) => { const k = frac(u * 8 + i * 0.2); w.position.set(x - 0.95 - 0.35 * k, 0.03, (i % 2 ? 1 : -1) * 0.22 * k); w.scale.setScalar(1); const s = sin(PI * k) * up * (1 - S(0.55, 0.66, u)); w.scale.set(max(0.001, 1.6 * s), max(0.001, 0.5 * s), max(0.001, s)); w.visible = s > 0.05 && x - 0.95 - 0.35 * k > -1.6; });
  } };
}
sketch('fin-swimmer-cmos', finfish, 1.45, 0.6, 0, 8);

// ---------------------------------------------------------------- never-lands: hovers over the sill without touching; the lights below line up
function hummer() {
  const { G, R } = stage(0.3), VIOLET = '#9a6ae8', VIOLET2 = '#c4a0ff';
  bx(R, '#3c3158', 2.9, 0.1, 0.8, 0, -0.05, 0);
  for (const x of [-1.32, 1.32]) bx(R, '#6a5a8a', 0.22, 0.48, 0.6, x, 0.24, 0);
  bx(R, '#9a8aba', 2.9, 0.16, 0.66, 0, 0.56, 0);
  const lights = [...Array(7)].map((_, i) => { const o = free(ball(R, '#ffe45a', 0.11, 0, 0, 0)); return o; });
  const AT = [[-1.0, 0.14, 0.1], [-0.55, 0.3, -0.18], [-0.8, 0.36, 0.22], [0.1, 0.13, -0.2], [0.45, 0.34, 0.15], [0.85, 0.14, -0.05], [1.0, 0.34, 0.2]];
  const bird = free(grp(R)), b = grp(bird); bird.scale.setScalar(1.2);
  ball(b, VIOLET, 0.27, 0, 0, 0, 1.25, 0.95, 0.85); ball(b, PALE, 0.18, 0.08, -0.08, 0.07, 1.2, 0.8, 0.9);
  const head = grp(b, 0.3, 0.18, 0); ball(head, VIOLET, 0.2, 0, 0, 0); ball(head, '#43f0c0', 0.11, 0.08, -0.1, 0.05, 1.1, 0.8, 1.2);
  const eyes = [-1, 1].map((s) => eye(head, 0.09, 0.05, s * 0.14, 0.075, [0.6, 0, s]));
  rod(head, '#2a2440', [0.16, 0, 0], [0.62, -0.07, 0], 0.035, 0.01);
  for (const s of [-1, 1]) rod(b, VIOLET2, [-0.26, 0, 0], [-0.58, -0.07, s * 0.13], 0.07, 0.015);
  const wings = [-1, 1].map((s) => { const w = grp(b, -0.02, 0.13, s * 0.17); ball(w, VIOLET2, 0.24, -0.08, 0, s * 0.26, 0.65, 0.1, 1.35); return { w, s }; });
  return { G, tick(u) {
    const x = kf(u, [[0, -0.85], [0.1, -0.85], [0.26, -0.55], [0.38, -0.55], [0.54, 0.45], [0.68, 0.45], [0.86, -0.85], [1, -0.85]]);
    const near = env(u, 0.14, 0.28, 0.68, 0.8);
    const y = L(1.62, 1.12, near) + 0.055 * sin(u * TAU * 9);
    bird.position.set(x, y, 0);
    const face = kf(u, [[0, 0], [0.7, 0], [0.76, PI], [0.92, PI], [0.98, TAU], [1, TAU]]);
    b.rotation.y = face; b.rotation.z = 0.12 - 0.2 * bump(u, 0.38, 0.56) - 0.28 * bump(u, 0.29, 0.37);
    wings.forEach((q) => { q.w.rotation.x = -q.s * (0.2 + 0.75 * sin(u * TAU * 45)); });
    eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.33, 0.62); });
    const line = env(u, 0.22, 0.34, 0.68, 0.78);
    lights.forEach((o, i) => { const a = AT[i], tx = x + (i - 3) * 0.23, ty = 0.24;
      const wx = a[0] + 0.07 * sin(u * TAU * 3 + i * 2), wy = a[1] + 0.05 * sin(u * TAU * 4 + i);
      o.position.set(max(-1.1, min(1.1, L(wx, tx, line))), L(wy, ty + 0.025 * sin(u * TAU * 14 - i), line), L(a[2], 0.12, line));
      o.scale.setScalar(1 + 0.2 * line * sin(u * TAU * 12 - i * 1.1)); });
  } };
}
sketch('hover-gate-cmos', hummer, 1.56, 1.1, 0, 9);

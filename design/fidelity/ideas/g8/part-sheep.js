// The thundering herd, copied from ideas/e9/sketches.js; unchanged, only played faster in sketches.js.
// Set e9: the scheduler and interrupt critters, redrawn after the reviewers' notes, and the fair jug.
// Starts from d7 (sofa, tongs, face of blocks, flip sign, nets), c3 (ear), d10 (tops), a5 and a10 (sheep, tortoise; older versions).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, reload, lock, tick, cross, bang, star, pop, show, burst } from '../lib/signs.js';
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
const free = (o) => { o.userData.detached = true; return o; };
const tread = (d, stride, phase, duty = 0.6) => { const c = d / stride + phase, f = c - floor(c); if (f < duty) return { x: stride * (duty / 2 - f), y: 0 }; const k = (f - duty) / (1 - duty); return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(PI * k) ** 2 }; };
function eyeA(p, x, y, z, r, dir) { const g = grp(p, x, y, z), n = Math.hypot(...dir), d = dir.map((v) => v / n), o = grp(g); ball(o, '#ffffff', r, 0, 0, 0); ball(o, INK, r * 0.6, d[0] * r * 0.62, d[1] * r * 0.62, d[2] * r * 0.62); const lid = bx(g, INK, r * 1.5, r * 0.3, r * 1.5, d[0] * r * 0.4, 0, d[2] * r * 0.4); lid.visible = false; return { g, shut(k) { o.scale.y = 1 - 0.88 * min(1, max(0, k)); size(lid, S(0.35, 1, k)); } }; }
function lamb(p, W) {
  const g = grp(p), sc = grp(g), B = grp(sc), K = '#3a2c48'; sc.scale.setScalar(1.22);
  for (const [x, y, z, r] of [[0, 0, 0, 0.2], [0.11, 0.04, 0.08, 0.13], [-0.13, 0.04, 0.07, 0.13], [0.08, 0.07, -0.1, 0.13], [-0.1, 0.08, -0.08, 0.13], [0, 0.14, 0, 0.13], [-0.2, 0, -0.02, 0.11]]) ball(B, W, r, x, y, z);
  const tailg = grp(B, -0.28, 0.04, 0); ball(tailg, W, 0.07, -0.02, 0, 0);
  const H = grp(B, 0.24, 0.06, 0); ball(H, K, 0.12, 0.02, 0, 0, 1.15, 1, 0.95); ball(H, W, 0.08, -0.02, 0.12, 0);
  const ears = []; const eyes = [-1, 1].map((s) => { const e = grp(H, -0.03, 0.05, s * 0.08); ball(e, K, 0.05, 0, -0.01, s * 0.08, 0.7, 0.6, 1.7); ears.push(e); return eyeA(H, 0.09, 0.035, s * 0.085, 0.058, [0.8, 0, s * 0.6]); });
  const legs = [[0.1, 1], [0.1, -1], [-0.11, 1], [-0.11, -1]].map(([x, s]) => { const l = grp(B, x, -0.12, s * 0.09); rod(l, K, [0, 0, 0], [0, -0.18, 0], 0.038); return l; });
  return { g, B, H, eyes, ears, legs, tailg };
}
function sheep() {
  const hump = (a, b, v) => sin(PI * S(a, b, v)), G = new THREE.Group(), N = ['#fbf6e8', '#f7b8c8', '#b8dcf8', '#f6dc8a', '#cdbcf0'].map((c) => lamb(G, c));
  const P = (sx, dp) => [sx * cos(0.55) + dp * sin(0.55), -sx * sin(0.55) + dp * cos(0.55)];
  const REST = [[0, -1.1], [0.95, 1.15], [1.32, -0.75], [-1.32, -0.75], [-0.95, 1.15]].map((p) => P(...p));
  const NEAR = [[0, -0.42], [0.72, 0.62], [0.98, -0.34], [-0.98, -0.34], [-0.72, 0.62]].map((p) => P(...p));
  const dirt = grp(G); add(dirt, new THREE.CylinderGeometry(0.2, 0.22, 0.03, 20), '#7a5a3c', 0, 0.015, 0);
  const tuft = grp(G); for (let k = 0; k < 9; k++) rod(tuft, k % 2 ? '#8ae860' : '#4fae4a', [cos(k * 0.7) * 0.05, 0, sin(k * 0.7) * 0.05], [cos(k * 0.7) * 0.2, 0.34 + 0.06 * (k % 3), sin(k * 0.7) * 0.2], 0.045, 0.012);
  const bite = grp(N[0].H, 0.14, -0.05, 0); for (const [k, y] of [[-1, 0.03], [1, -0.02], [0, -0.09]]) rod(bite, k ? '#8ae860' : '#4fae4a', [0, 0, 0], [0.13, y, k * 0.17], 0.032, 0.012);
  return { G, tick(u) {
    N.forEach((n, i) => {
      const win = i === 0, lag = win ? 0 : 0.01 * (i % 3);
      const k = win ? key(u, [[0, 0], [0.2, 0], [0.3, 1], [0.7, 1], [0.87, 0], [1, 0]]) : key(u, [[0, 0], [0.21, 0], [0.37 + lag, 1], [0.62, 1], [0.86, 0], [1, 0]]);
      const [rx, rz] = REST[i], [nx, nz] = NEAR[i]; n.g.position.set(L(rx, nx, k), 0, L(rz, nz, k));
      const inward = Math.atan2(rz, -rx), rest = -PI / 2 + 0.55 + (i % 2 ? 0.4 : -0.3), d = (t) => Math.atan2(sin(t), cos(t));
      const up = env(u, 0.12, 0.19, 0.86, 0.95), t0 = win ? 0.7 : 0.6, back = env(u, t0, t0 + 0.05, 0.85, 0.92);
      n.g.rotation.y = rest + d(inward - rest) * up + PI * back;
      const stand = env(u, 0.13, 0.18, 0.87, 0.94), out = env(u, 0.2, 0.23, 0.33, 0.38), home = env(u, t0 + 0.03, t0 + 0.06, 0.83, 0.87);
      const dist = Math.hypot(rx - nx, rz - nz) * k, run = out * Math.abs(sin(TAU * (u * 15 + i * 0.2)));
      n.B.position.y = 0.2 + 0.1 * stand + 0.12 * run + 0.16 * hop(u, 0.14 + lag, 0.2 + lag) + 0.012 * sin(u * TAU * 5 + i * 2) * (1 - stand) + (win ? 0.05 * bump(u, 0.36, 0.41) : 0);
      n.B.rotation.z = 0.16 * out * cos(TAU * (u * 15 + i * 0.2)) + (win ? 0 : 0.2 * bump(u, 0.35 + lag, 0.41 + lag)) - (win ? 0.22 * env(u, 0.29, 0.32, 0.345, 0.38) : 0);
      n.B.scale.setScalar(win ? 1 + 0.16 * env(u, 0.35, 0.4, 0.75, 0.92) : 1);
      n.legs.forEach((l, q) => { const f = tread(dist, 0.2, q % 3 ? 0.5 : 0), w = home * stand; l.rotation.z = Math.atan2(f.x * w, 0.18) + out * 0.7 * sin(TAU * (u * 15 + i * 0.2) + (q < 2 ? 0 : PI)); l.scale.y = 0.2 + 0.8 * stand - 0.25 * f.y * w; });
      const gulp = win ? env(u, 0.28, 0.315, 0.345, 0.375) : 0, chew = win ? env(u, 0.37, 0.4, 0.66, 0.7) : 0, sad = win ? 0 : env(u, 0.4 + lag, 0.45 + lag, 0.84, 0.88);
      n.H.position.set(L(0.3, 0.24 + 0.05 * gulp, stand), L(0.02, 0.06, stand) - 0.13 * gulp - 0.06 * sad, 0);
      n.H.rotation.z = -0.1 * (1 - stand) - 0.9 * gulp + 0.1 * sin(u * TAU * 20) * chew + 0.12 * chew - 0.6 * sad; n.H.rotation.y = 0.45 * sin(TAU * (u - 0.47) * 12 + i) * env(u, 0.46, 0.48, 0.57, 0.6) * (win ? 0 : 1);
      n.eyes.forEach((e) => e.shut(max(1 - env(u, 0.13, 0.16, 0.88, 0.93), sad * 0.35, 0.6 * chew * (0.5 + 0.5 * sin(u * TAU * 10)))));
      n.ears.forEach((e, q) => { e.rotation.x = (q ? 1 : -1) * (0.3 * (1 - stand) - 0.5 * out + 0.45 * sad); }); n.tailg.rotation.y = 0.6 * sin(u * TAU * 14) * chew;
    });
    size(bite, env(u, 0.345, 0.36, 0.52, 0.68)); size(dirt, env(u, 0.07, 0.11, 0.8, 0.88));
    size(tuft, key(u, [[0, 0], [0.09, 0], [0.13, 1.3], [0.16, 1.05], [0.325, 1.05], [0.35, 0], [1, 0]]));
  } };
}
export { sheep };

// Copied from the critter's own code (see list.json); decorated in sketches.js.
// Set c8: uarch, rtl, cmos. One body, one small trait.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, arrow, bolt, show, pop } from '../lib/signs.js';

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
  const hole = grp(R, 0, 0.28, 0); hole.rotation.y = 0.35; hole.userData.detached = true;
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, q = bx(hole, '#ffd23e', 0.1, 0.055, 0.04, cos(a) * 0.2, sin(a) * 0.2, 0); q.rotation.z = a + PI / 2; }
  const way = arrow(face(R, 0, -0.26, 0.1), '#ffd23e', 0.64);
  return { G, tick(u) {
    // out: six hops rightward, then everyone turns round; back: six hops leftward, then turn again
    const half = u < 0.5 ? 0 : 1, v = u - half * 0.5, turn = S(6 * MOVE, 6 * MOVE + TURN, v);
    let gap = half ? 0 : N - 1;
    for (let n = 0; n < N - 1; n++) gap += (half ? 1 : -1) * S(n * MOVE, (n + 1) * MOVE, v);
    hole.position.x = X(gap); way.parent.position.x = X(gap); way.rotation.z = half ? 0 : PI;
    hole.rotation.z = -u * TAU * 2; show(way, (1 - S(6 * MOVE - 0.02, 6 * MOVE, v) * (1 - S(0.96, 1, v))));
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
  const waves = [0, 1, 2].map(() => { const g = free(grp(R)), t = torus(g, '#7ff0ff', 0.3, 0.035); t.geometry.dispose(); t.geometry = new THREE.TorusGeometry(0.3, 0.04, 8, 24, PI * 0.6); t.rotation.z = -PI / 2 - PI * 0.3; return g; });
  return { G, tick(u) {
    const x = kf(u, [[0, -0.85], [0.1, -0.85], [0.26, -0.55], [0.38, -0.55], [0.54, 0.45], [0.68, 0.45], [0.86, -0.85], [1, -0.85]]);
    const near = env(u, 0.14, 0.28, 0.68, 0.8);
    const y = L(1.78, 1.46, near) + 0.055 * sin(u * TAU * 9);
    const send = env(u, 0.2, 0.27, 0.68, 0.74);
    waves.forEach((w, i) => { const k = frac(u * 9 + i / 3); const r = 0.55 + 0.85 * k; w.position.set(x + 0.04, y - 0.36 - 0.34 * k + 0.3 * r, 0.2); size(w, send * r * (1 - S(0.85, 1, k))); });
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
  const zap = bolt(face(G, 0, 1.28, 0.2), '#fff27a', 0.85);
  const smoke = [...Array(6)].map((_, i) => free(ball(G, i % 2 ? '#aab0c8' : '#d5d9ea', 0.13, 0, 0, 0)));
  return { G, tick(u) {
    show(zap, pop(0.33, 0.67, u, 0.04) * (floor(u * 90) % 4 === 0 ? 0.82 : 1)); zap.rotation.z = 0.12 * sin(u * TAU * 30);
    smoke.forEach((s, i) => { const k = (u - 0.66 - i * 0.012) / 0.14; s.position.set((i - 2.5) * 0.17 + 0.06 * sin(i * 4 + k * 5), 1.05 + 0.75 * k + 0.12 * (i % 2), 0.15); size(s, k > 0 && k < 1 ? sin(PI * k) * 1.1 : 0); });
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
export { shufflers, hummer, turtle };

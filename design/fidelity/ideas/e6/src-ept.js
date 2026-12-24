// Set e6, ept. Shared helpers and the tin can and slippers from c5, the screen from d10; x is screen right in a stage, z toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { bang } from '../lib/signs.js';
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
const pop = (g, k) => { g.scale.setScalar(max(0.001, k)); g.visible = k > 0.03; };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; }; // arrives with a small overshoot
// one square of floor: a dark socket that stays, and the tile lying in it
const SOCK = '#1b2036', TILE = '#7f8fc4';
function square(p, w, dp = w, c = TILE) { const g = free(grp(p)); bx(g, SOCK, w, 0.05, dp, 0, 0.025, 0); const lid = grp(g, 0, 0, 0); const top = own(bx(lid, c, w * 0.9, 0.08, dp * 0.9, 0, 0.07, 0)); return { g, lid, top }; }

// ---------------------------------------------------------------- the tidy chest: 1 2 3 in front, 3 1 2 behind
const DIGIT = { 1: [[0.02, 0, 0.07, 0.3], [-0.05, 0.1, 0.09, 0.06], [0.02, -0.13, 0.2, 0.06]], 2: [[0, 0.12, 0.2, 0.06], [0.07, 0.06, 0.06, 0.13], [0, 0, 0.2, 0.06], [-0.07, -0.06, 0.06, 0.13], [0, -0.12, 0.2, 0.06]], 3: [[-0.01, 0.12, 0.2, 0.06], [0.07, 0, 0.06, 0.3], [0.01, 0, 0.15, 0.06], [-0.01, -0.12, 0.2, 0.06]] };
function drawers() {
  const { Root, G } = stage();
  const WOOD = '#c4573a', DK = '#7a3020', H = 0.42;
  const C = grp(G), B = grp(C);
  for (const [x, z] of [[-0.44, 0.24], [0.44, 0.24], [-0.44, -0.24], [0.44, -0.24]]) { rod(B, DK, [x, 0.36, z], [x, 0.1, z], 0.075); ball(B, DK, 0.11, x, 0.08, z, 1.1, 0.7, 1.1); }
  bx(B, WOOD, 1.12, 1.4, 0.62, 0, 0.98, 0); bx(B, DK, 1.24, 0.09, 0.74, 0, 1.71, 0);
  const side = (dir, order, face) => { const S1 = grp(B); if (dir < 0) S1.rotation.y = PI; return order.map((n, i) => { const d = grp(S1, 0, 1.42 - i * 0.44, 0.31); bx(d, face, 1.0, 0.39, 0.05, 0, 0, 0); for (const x of [-1, 1]) ball(d, '#ffe08a', 0.055, x * 0.38, 0, 0.045);
    for (const [x, y, w, h] of DIGIT[n]) bx(d, '#fff8e4', w, h, 0.03, x, y, 0.035);
    bx(d, DK, 0.88, 0.04, 0.28, 0, -0.15, -0.16); for (const x of [-1, 1]) bx(d, DK, 0.04, 0.2, 0.28, x * 0.42, -0.07, -0.16); return { d, n }; }); };
  const front = side(1, [1, 2, 3], '#e06a3c'), back = side(-1, [3, 1, 2], '#2f7f9c');
  const E = grp(B, 0, 0, 0), eyes = [-1, 1].map((k) => { rod(E, DK, [k * 0.34, 1.74, 0], [k * 0.34, 1.92, 0], 0.045); return eye(E, k * 0.34, 1.97, 0, 0.155); });
  const it = free(ball(G, '#fff36a', 0.155, 0, 0, 0)), HEAD = 1.755 + 0.155;
  return { G: Root, tick(u) {
    const t = u * 7, yaw = PI * (S(2.0, 2.75, t) + S(5.35, 6.1, t));       // half a turn to the back, and on round to the front
    const hopA = bump(t, 1.95, 2.8), hopB = bump(t, 5.3, 6.15);
    C.position.y = 0.16 * (hopA + hopB); C.rotation.y = yaw;
    B.scale.y = 1 + 0.012 * sin(TAU * u * 5) - 0.05 * (bump(t, 1.75, 2.05) + bump(t, 2.65, 2.95) + bump(t, 5.1, 5.4) + bump(t, 6.0, 6.3));
    const openA = env(t, 0.25, 0.55, 1.3, 1.6), openB = env(t, 3.35, 3.65, 4.65, 4.95), Z = 0.27;
    front[0].d.position.z = 0.31 + Z * openA; back[1].d.position.z = 0.31 + Z * openB;
    const y1 = B.scale.y * 1.42 - 0.02, y2 = B.scale.y * 0.98 - 0.02, head = [0, HEAD * B.scale.y, 0];
    // the ball: off its head into 1; and, round the back, out of the other 1 and up again
    let p;
    if (t < 3) { const k = S(0.6, 1.1, t); p = L3(head, [0, y1, 0.31 + Z - 0.14], k); p[1] += 0.28 * sin(PI * k); p[2] += 0.28 * sin(PI * k); p[2] -= Z * (1 - openA) * (t > 1.2 ? 1 : 0); }
    else { const k = S(3.85, 4.5, t); p = L3([0, y2, 0.17 + Z * openB], head, k); p[1] += 0.3 * sin(PI * k); p[2] += 0.75 * sin(PI * k); }
    it.position.set(p[0], p[1] + C.position.y, p[2]); it.visible = !(t > 1.62 && t < 3.33);
    if (t >= 5.3) it.position.y += 0.1 * bump(t, 5.45, 6.1);
    // the eyes go round with it and then look back at us
    E.rotation.y = -yaw + PI * (S(1.95, 2.45, t) - S(2.6, 3.05, t)) * 0.7;
    eyes.forEach((e) => { e.scale.y = blink(t, 0.12, 3.2, 5.0, 6.6); e.userData.look(0, 0.7 * (1 - S(0.55, 0.7, t)) - 0.8 * env(t, 0.7, 0.95, 1.5, 1.8) - 0.8 * env(t, 3.25, 3.45, 3.85, 4.05) + 0.7 * S(4.1, 4.4, t)); });
  } };
}

// ---------------------------------------------------------------- the two-faced screen: its head has two faces as well, an eye and a play button
function screen() {
  const { Root, G } = stage();
  const FRAME = '#e6b84a', STR = 0.3;
  const C = grp(G), T = grp(C, 0, 0.2, 0);
  for (const k of [-1, 1]) { const P = grp(T); P.rotation.y = k * 0.16;
    bx(P, FRAME, 0.72, 1.6, 0.08, k * 0.38, 0.9, 0); bx(P, '#fff2dc', 0.6, 1.44, 0.02, k * 0.38, 0.9, 0.045); bx(P, '#3a2038', 0.6, 1.44, 0.02, k * 0.38, 0.9, -0.045); }
  rod(T, FRAME, [0, 0.05, 0], [0, 1.8, 0], 0.06);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, '#8a6420', 0.06), f: ball(C, FRAME, 0.13, k * 0.45, 0.07, 0, 1.3, 0.65, 1.4) }));
  const fl = grp(T, 0, 0, 0.13); rod(fl, '#3aa05a', [0, 0.25, 0], [0, 1.05, 0], 0.05); for (const k of [-1, 1]) ball(fl, '#3aa05a', 0.17, k * 0.17, 0.56, 0, 1, 0.45, 0.3);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(fl, '#ff6fa0', 0.18, 0.25 * cos(a), 1.14 + 0.25 * sin(a), 0, 1, 1, 0.3); } ball(fl, '#ffd24a', 0.15, 0, 1.14, 0.04, 1, 1, 0.5);
  const saw = grp(T, 0, 0.9, -0.2);
  { const N = 10, pts = []; for (let i = 0; i < N; i++) { const a = i / N * TAU, b = (i + 0.04) / N * TAU; pts.push(new THREE.Vector2(0.45 * cos(a), 0.45 * sin(a)), new THREE.Vector2(0.67 * cos(b), 0.67 * sin(b))); }
    const q = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.06, bevelEnabled: false }); q.translate(0, 0, -0.03); add(saw, q, '#dfe6f2'); }
  disc(saw, '#8c97ad', 0.3, 0.09, 0, 0, 0); disc(saw, '#e8332f', 0.14, 0.12, 0, 0, 0);
  rod(T, '#38d8ff', [0, 1.8, 0], [0, 2.02, 0], 0.05);
  // the head is a badge with two sides: an open eye over the flower, a play button over the saw
  const head = grp(T, 0, 2.24, 0); disc(head, '#38d8ff', 0.32, 0.16, 0, 0, 0); ball(head, PALE, 0.25, 0, 0, 0.06, 1, 0.78, 0.35); const pup = ball(head, INK, 0.115, 0, 0, 0.13, 1, 1, 0.5);
  { const back = grp(head, 0, 0, -0.085); back.rotation.y = PI; disc(back, '#123a2a', 0.27, 0.02, 0, 0, 0); const q = new THREE.ExtrudeGeometry(new THREE.Shape([[-0.11, 0.18], [0.19, 0], [-0.11, -0.18]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.04, bevelEnabled: false }); add(back, q, '#6dff9a', 0, 0, 0.01); }
  const chips = [...Array(12)].map((_, i) => { const g = free(grp(C)); bx(g, i % 3 ? '#ffb03a' : '#ffe14a', i % 3 ? 0.17 : 0.1, 0.075, 0.06, 0, 0, 0); return g; });
  return { G: Root, tick(u) {
    const t = u * 10;
    const x = keys(t, [[0, -0.45], [0.2, -0.45], [2.2, 0.35], [7.4, 0.35], [9.6, -0.45], [10, -0.45]]);
    C.position.x = x;
    const walk = env(t, 0.2, 0.4, 2.0, 2.2) + env(t, 7.4, 7.7, 9.3, 9.6);
    const flip = keys(t, [[0, 0], [4.0, 0], [4.45, 1], [6.3, 1], [6.75, 0], [10, 0]]);
    T.rotation.y = PI * flip; T.rotation.z = 0.04 * walk * sin(TAU * x / STR);
    T.position.y = 0.2 + 0.05 * walk * Math.abs(sin(TAU * x / STR)) + 0.012 * sin(TAU * t * 0.5) + 0.12 * (bump(t, 4.0, 4.45) + bump(t, 6.3, 6.75));
    const a = PI * flip, spun = (px, y, z) => [px * cos(a) + z * sin(a), y, -px * sin(a) + z * cos(a)], air = T.position.y - 0.2;
    feet.forEach(({ k, r, f }) => { const s = gait(x, STR, k > 0 ? 0.5 : 0, 0.16); const turned = 0.7 * (bump(t, 4.0, 4.45) + bump(t, 6.3, 6.75)); const p = spun(k * 0.45 + s.dx, 0.07 + s.up + turned * air, 0); place(r, spun(k * 0.45, T.position.y + 0.14, -0.07), p); f.position.set(...p); f.rotation.y = a; });
    saw.rotation.z = TAU * 4 * S(4.3, 6.6, t);
    const cut = env(t, 4.45, 4.6, 6.0, 6.25);
    chips.forEach((g, i) => { const k = frac(t * 2.2 + i / 12), a = -0.35 + 0.95 * ((i * 5) % 12) / 11, r = 0.62 + 0.7 * k; g.position.set(r * cos(a), 0.92 + r * sin(a) - 0.35 * k * k, 0.35); g.rotation.z = a - 0.8 * k; pop(g, cut * (1 - S(0.7, 1, k))); });
    const check = -env(t, 2.4, 2.65, 2.9, 3.1) + env(t, 3.1, 3.35, 3.65, 3.9);
    head.rotation.y = 0.35 * check;
    const lid = blink(t, 1.1, 8.6); pup.position.x = 0.09 * check + 0.05 * walk * (t < 5 ? 1 : -1); pup.scale.y = lid;
  } };
}

// ---------------------------------------------------------------- the toe marker
function marker() {
  const { Root, G } = stage();
  const TIN = '#d8dde8', BAND = '#e8466a', PINK = '#ff5aa8', DEEP = '#a81c62', PITCH = 0.6;
  const C = grp(G), B = grp(C, 0, 1.0, 0);
  const legs = [[-0.2, 0.13], [0.2, 0.13], [0, -0.17]].map(([x, z]) => ({ x, z, r: link(C, '#8890a8', 0.05), f: ball(C, '#ff3f98', 0.1, 0, 0, 0, 1.2, 0.6, 1.2) }));
  add(B, new THREE.CylinderGeometry(0.36, 0.36, 0.66, 24), TIN, 0, 0, 0); add(B, new THREE.CylinderGeometry(0.373, 0.373, 0.22, 24), BAND, 0, -0.1, 0);
  for (const y of [-0.34, 0.34]) add(B, new THREE.CylinderGeometry(0.388, 0.388, 0.055, 24), '#aab2c4', 0, y, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.13, 0.15, 0.35, 0.125));
  const prints = (p) => legs.map((l) => { const o = add(p, new THREE.CylinderGeometry(0.075, 0.075, 0.03, 14), DEEP, l.x * 1.02, 0.12, l.z); return o; });
  const tiles = [0, 1, 2, 3, 4].map((i) => { const x = (i - 2) * PITCH, q = square(G, PITCH, PITCH * 1.05); q.g.position.set(x, 0, 0); const mark = grp(q.lid); prints(mark);
    const copy = free(grp(G, x, 0, 0)); bx(copy, PINK, PITCH * 0.9, 0.07, PITCH * 0.95, 0, 0.07, 0); prints(copy); return { ...q, mark, copy, x }; });
  const TC = new THREE.Color(TILE), PC = new THREE.Color(PINK), HOPS = [[0.15, 0.6, 0, 1], [0.75, 1.3, 1, 3], [1.45, 1.9, 3, 4]]; // it jumps right over the middle one
  return { G: Root, tick(u) {
    const t = u * 7, half = t < 3.5 ? 0 : 1, s = t % 3.5, dir = half ? -1 : 1, at = (i) => dir * (i - 2) * PITCH;
    let x = at(0), up = 0, sq = 0;
    for (const [a, b, i, j] of HOPS) { if (s > a) { const k = min(1, (s - a) / (b - a)); x = L(at(i), at(j), S(0, 1, k)); up = max(up, k < 1 ? 4 * k * (1 - k) * (j - i > 1 ? 0.42 : 0.26) : 0); } sq += bump(s, a - 0.14, a + 0.06) * 0.8 + bump(s, b - 0.05, b + 0.22); }
    C.position.set(x, 0.1, 0);
    const look = env(s, 2.0, 2.3, 3.1, 3.4);
    B.position.y = 0.86 + up - 0.1 * sq + 0.012 * sin(TAU * u * 6); B.scale.set(1 + 0.06 * sq, 1 - 0.08 * sq, 1 + 0.06 * sq); B.rotation.z = 0.12 * dir * look; B.rotation.y = -0.6 * dir * look;
    legs.forEach((l) => { const p = [l.x, 0.06 + up * 0.85, l.z]; place(l.r, [l.x * 0.85, B.position.y - 0.3, l.z * 0.85], p); l.f.position.set(...p); });
    tiles.forEach((q, i) => {
      const n = half ? 4 - i : i, h = HOPS.find(([, , , j]) => j === n), on = h ? S(h[1] - 0.03, h[1] + 0.06, s) : 0; // pink the moment it lands there
      const L0 = 2.25 + 0.13 * n, fly = min(1, max(0, (s - L0) / 0.85)), hit = h ? on * (1 - S(L0, L0 + 0.05, s)) : 0;
      q.top.material.color.copy(TC).lerp(PC, hit); q.mark.visible = hit > 0.5; q.lid.position.y = h ? -0.025 * bump(s, h[1] - 0.05, h[1] + 0.25) : 0;
      // a copy of each marked tile lifts away, and the tile under it is clean again
      q.copy.visible = !!h && s > L0 && fly < 0.99; const e = fly * fly * (3 - 2 * fly); const last = n === 4 ? 1 : 0, rise = S(0.3 * last, 1, fly); q.copy.position.set(q.x - dir * 0.45 * last * rise, 0.012 + L(1.0, 0.75, last) * rise, last ? 0.75 * S(0, 0.4, fly) : 0.3 * rise); q.copy.rotation.x = 0.95 * S(0.3 * last, 0.3 * last + 0.5, fly); q.copy.scale.setScalar(max(0.001, 1 - S(0.7, 1, fly)));
    });
    eyes.forEach((e) => { e.scale.y = blink(t, 1.95, 3.3, 5.45, 6.8); e.userData.look(dir * (0.6 * (1 - look) - 0.9 * look), -0.75 * look); });
  } };
}

// ---------------------------------------------------------------- a walk inside a walk: the little one runs the whole back before each step
function millipede() {
  const { Root, G } = stage();
  const CA = '#f28c38', CB = '#ffd9a0', CL = '#a33d2a', N = 8, GAP = 0.255, STEP = 0.5, X0 = -1.2;
  const segs = [...Array(N)].map((_, i) => { const x = X0 + i * GAP, g = grp(G, x, 0.44, 0), r = 0.19 + 0.02 * sin(PI * i / (N - 1)); ball(g, i % 2 ? CB : CA, r, 0, 0, 0, 0.85, 1, 1);
    return { g, x, r, legs: [-1, 1].map((s) => ({ s, a: link(G, CL, 0.042), f: ball(G, CL, 0.055, 0, 0, 0, 1.3, 0.8, 1) })) }; });
  const H = grp(G, X0 + N * GAP + 0.06, 0.52, 0); ball(H, CA, 0.27, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.13, 0.08, s * 0.17); ball(e, '#ffffff', 0.115, 0, 0, 0); const q = ball(e, INK, 0.063, 0, 0, 0); return { e, q, s }; });
  const feel = [-1, 1].map((s) => { const g = grp(H, 0.06, 0.2, s * 0.1); tube(g, CL, [[0, 0, 0], [0.08, 0.2, s * 0.06], [0.24, 0.27, s * 0.12]], 0.03); ball(g, CB, 0.07, 0.24, 0.27, s * 0.12); return g; });
  // the little one, the same animal in blue
  const BIGGER = 1.25, W = grp(G), M = 5, LA = '#46c8ff', LB = '#e6faff'; free(W);
  const mini = [...Array(M)].map((_, i) => { const g = grp(W, -0.34 + i * 0.125, 0, 0); ball(g, i % 2 ? LB : LA, 0.092, 0, 0, 0, 0.85, 1, 1); return { g, l: [-1, 1].map((s) => rod(g, '#1f5fae', [0, -0.03, s * 0.05], [0, -0.13, s * 0.11], 0.024)) }; });
  const h = grp(W, 0.31, 0.03, 0); ball(h, LA, 0.135, 0, 0, 0); for (const s of [-1, 1]) { ball(h, '#ffffff', 0.062, 0.06, 0.04, s * 0.085); ball(h, INK, 0.036, 0.075, 0.04, s * 0.125); tube(h, '#1f5fae', [[0.02, 0.1, s * 0.05], [0.05, 0.2, s * 0.07], [0.13, 0.23, s * 0.1]], 0.018); }
  const tiles = [...Array(9)].map(() => square(G, STEP, 0.95));
  const top = (x) => max(0.5, ...segs.map(({ g, x: sx, r }) => { const d = x - sx; return d * d < r * r ? g.position.y + Math.sqrt(r * r - d * d) : 0; }));
  const RUN = 0.62, XA = X0 + 0.42, XB = X0 + (N - 1) * GAP - 0.36;
  return { G: Root, tick(u) {
    const c = u * 4, n = min(3, floor(c)), k = c - n, back = n % 2, run = S(0, 1, min(1, k / RUN)), go = S(RUN + 0.04, 0.97, k); // run the whole back, then one step
    const d = (n + go) * STEP;
    tiles.forEach((q, i) => { const x = ((i * STEP - d + 1.9) % 4.5 + 4.5) % 4.5 - 1.9; q.g.position.set(x, 0, 0); pop(q.g, S(-1.78, -1.42, x) * (1 - S(1.38, 1.74, x))); });
    segs.forEach((q, i) => {
      const a = RUN + 0.04 + 0.1 * (1 - i / N), w = S(a, a + 0.22, k), lift = sin(PI * w) , wave = bump(k, a, a + 0.18);
      q.g.position.y = 0.44 + 0.06 * wave;
      q.legs.forEach(({ s, a: rod_, f }) => { const foot = [q.x + STEP * (w - go) * 1.0, 0.145 + 0.14 * lift, s * 0.31]; place(rod_, [q.x, q.g.position.y - 0.06, s * 0.13], foot); f.position.set(...foot); });
    });
    const step = bump(k, RUN + 0.02, 0.98);
    H.position.y = 0.52 + 0.07 * step; H.rotation.y = -0.5; H.rotation.z = 0.1 * step;
    // it waits and watches the little one, then looks ahead and steps
    const x = L(back ? XB : XA, back ? XA : XB, run), look = 1 - env(k, RUN, RUN + 0.06, 0.93, 1);
    eyes.forEach(({ e, q, s }) => { e.scale.y = n === 1 ? 1 - 0.88 * bump(k, 0.8, 0.92) : 1; q.position.set(L(0.075, -0.035, look), L(0, 0.03, look), s * L(0.07, 0.1, look)); });
    feel.forEach((f, i) => { f.rotation.z = 0.1 * sin(TAU * u * 8 + i * 2) - 0.25 * step; });
    // the little one: it turns on the spot at each end with a hop while the big one moves
    const turn = S(RUN + 0.08, 0.9, k), hop = bump(k, RUN + 0.06, 0.92), yaw = PI * (n + turn);
    W.position.set(x, 0, 0); W.rotation.y = yaw; W.scale.setScalar(BIGGER); const cy = cos(yaw), scurry = k < RUN ? min(1, 6 * run * (1 - run) * 2) : 0;
    const seat = (lx) => (top(x + lx * BIGGER * cy) + 0.16 * hop) / BIGGER + 0.115;
    mini.forEach(({ g, l }, i) => { g.position.y = seat(-0.34 + i * 0.125) + 0.012 * scurry * sin(TAU * u * 40 - i * 1.3); l.forEach((o, j) => { o.rotation.z = 0.6 * scurry * sin(TAU * u * 44 + i * 1.6 + j * PI); }); });
    h.position.y = seat(0.31) + 0.03;
  } };
}

// ---------------------------------------------------------------- the big slippers: each slap covers a whole block of small tiles
function slippers() {
  const { Root, G } = stage();
  const BODY = '#2b3150', MINT = '#8cffc4', FUR = '#ff7d8a', CREAM = '#fff0e4';
  const C = grp(G), B = grp(C, 0, 0.62, 0);
  bx(B, BODY, 0.54, 0.46, 0.5, 0, 0.23, 0);
  for (const s of [-1, 1]) disc(B, '#59648c', 0.1, 0.06, 0, 0.3, s * 0.27);
  bx(B, INK, 0.05, 0.25, 0.42, 0.265, 0.27, 0);
  const eyes = [-1, 1].map((s) => { const e = bx(B, MINT, 0.05, 0.15, 0.11, 0.29, 0.27, s * 0.1); return e; });
  rod(B, '#59648c', [0, 0.46, 0], [0, 0.68, 0], 0.025); const tip = ball(B, MINT, 0.075, 0, 0.7, 0);
  const arms = [-1, 1].map((s) => ({ s, r: link(B, '#59648c', 0.05), h: ball(B, MINT, 0.08, 0, 0, 0) }));
  const feet = [0, 1].map((i) => {
    const s = i ? 1 : -1, g = grp(C);
    ball(g, FUR, 0.3, 0.2, 0.07, 0, 1.75, 0.4, 1.05);
    ball(g, FUR, 0.23, 0.4, 0.14, 0, 1.15, 0.85, 1.2);
    for (let k = 0; k < 7; k++) { const a = -PI / 2 + k * PI / 6; ball(g, CREAM, 0.08, 0.14 + 0.03 * cos(a), 0.14 + 0.13 * cos(a), 0.24 * sin(a)); }
    ball(g, CREAM, 0.1, 0.52, 0.31, 0);
    const leg = link(C, '#59648c', 0.07);
    return { g, leg, s };
  });
  // the floor: two lanes of blocks, each block nine small tiles; a slapped block lights up as one square
  const PB = 0.84, LANE = 0.43, NB = 6, block = (z) => { const g = free(grp(Root, 0, 0, z)); const small = grp(g); for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { bx(small, SOCK, 0.27, 0.04, 0.27, i * 0.27, 0.02, j * 0.27); bx(small, '#8494cc', 0.205, 0.05, 0.205, i * 0.27, 0.045, j * 0.27); } const big = grp(g); bx(big, MINT, 0.78, 0.06, 0.78, 0, 0.055, 0); bx(big, SOCK, 0.81, 0.04, 0.81, 0, 0.02, 0); return { g, small, big }; };
  const floorB = [...Array(NB)].map((_, i) => [-1, 1].map((s) => block(s * LANE)));
  C.rotation.y = 0; C.position.y = 0.06;
  return { G: Root, tick(u) {
    const c = u * 4, n = min(3, floor(c)), k = c - n;                       // four slaps a loop, near foot and far foot in turn
    const go = S(0.1, 0.62, k), up = 0.34 * sin(PI * min(1, max(0, (k - 0.1) / 0.52))), D = (n + go) * PB, slap = bump(k, 0.58, 0.86);
    const mover = n % 2;                                                    // feet[1] is the near one (z +)
    feet.forEach((f, i) => { const moving = i === mover, x = moving ? PB * (-0.5 + go) - 0.0 : PB * (0.5 - go); const y = moving ? up : 0; f.g.position.set(x - 0.2, 0.03 + y, f.s * LANE); f.g.rotation.z = moving ? 0.45 * sin(PI * go) : 0; f.lx = x; f.y = y; });
    B.position.set(0, 0.64 + 0.5 * up - 0.09 * slap + 0.012 * sin(TAU * u * 8), 0); B.rotation.z = -0.12 * sin(PI * go) + 0.05 * slap; B.rotation.x = 0.1 * sin(PI * go) * (mover ? -1 : 1); B.rotation.y = -0.62;
    feet.forEach((f) => place(f.leg, [0, B.position.y + 0.03, f.s * 0.17], [f.lx - 0.08, 0.13 + f.y, f.s * LANE]));
    floorB.forEach((pair, i) => pair.forEach((b, j) => {
      const W0 = NB * PB, raw = i * PB - D, x = ((raw + W0 / 2) % W0 + W0) % W0 - W0 / 2;      // where this block is now
      b.g.position.x = x + PB * 0.5; pop(b.g, S(-1.62, -1.3, b.g.position.x) * (1 - S(1.3, 1.62, b.g.position.x)));
      const steps = Math.round((x + D) / PB), mine = ((steps % 2) + 2) % 2 === 1 - j;           // the blocks this foot comes down on: every second one
      const age = -x / PB, lit = mine ? S(-0.08, 0.02, age) : 0;                                 // x passes 0 as the slap lands
      b.big.visible = lit > 0.5; b.small.visible = lit <= 0.5;
    }));
    arms.forEach(({ s, r, h }) => { const e = [0.05 * sin(PI * go), 0.12 + 0.5 * up + 0.05 * slap, s * (0.46 + 0.12 * up)]; place(r, [0, 0.2, s * 0.26], e); h.position.set(...e); });
    tip.position.x = -0.1 * sin(PI * go);
    eyes.forEach((e) => { e.scale.y = blink(u * 5, 1.1, 3.7) * (1 + 0.35 * slap); });
  } };
}

// ---------------------------------------------------------------- the missing-tile hopper
function hopper() {
  const { Root, G } = stage();
  const FUR = '#ffb13b', BELLY = '#fff0c8', FOOT = '#d8622a', P = 0.72, NT = 8;
  const B = grp(G); ball(B, FUR, 0.31, 0, 0.36, 0, 1, 0.96, 1); ball(B, BELLY, 0.2, 0.07, 0.28, 0.14, 1, 0.9, 1);
  const eyes = [-1, 1].map((k) => eye(B, 0.12 + k * 0.105, 0.46, 0.235, 0.1)); const mouth = ball(B, INK, 0.04, 0.15, 0.31, 0.29, 1.2, 0.7, 0.5);
  const ears = [-1, 1].map((k) => { const e = grp(B, k * 0.13 - 0.02, 0.62, 0); ball(e, FUR, 0.09, 0, 0.07, 0, 0.75, 1.35, 0.6); return e; });
  const feet = [-1, 1].map((k) => ({ k, o: ball(G, FOOT, 0.1, 0, 0, 0, 1.4, 0.6, 1.2) }));
  const row = [...Array(NT)].map(() => square(G, P, 0.8));
  const spare = free(grp(G)); bx(spare, '#8cffc4', P * 0.9, 0.08, 0.72, 0, 0.07, 0);
  const sign = free(grp(G)); sign.rotation.x = -0.32; const mark = bang(sign, '#ffe14a', 0.6); mark.children.forEach((o) => { o.scale.x *= 1.5; });
  const HOP = [[0.2, 0.75], [0.95, 1.5], [4.35, 4.9], [5.35, 5.9]], FLOOR = 0.11, FROM = 1.95, LAND = 3.65; // the third hop is the one it could not make
  const MINT = new THREE.Color('#8cffc4'), TC = new THREE.Color(TILE);
  return { G: Root, tick(u) {
    const t = u * 7; let D = 0, y = 0, sq = 0;
    for (const [a, b] of HOP) { const k = min(1, max(0, (t - a) / (b - a))); D += S(0, 1, k); y += 0.42 * 4 * k * (1 - k); sq += 0.9 * bump(t, a - 0.16, a + 0.06) + bump(t, b - 0.05, b + 0.24); }
    const try_ = bump(t, 1.62, 2.1), stare = env(t, 1.75, 2.0, 3.6, 4.0), jump = 0.1 * bump(t, 3.62, 3.95);
    B.position.set(-0.3 + 0.13 * try_ - 0.06 * env(t, 1.95, 2.15, 3.9, 4.2), FLOOR + y + jump, 0); B.rotation.z = -0.24 * try_ + 0.0 * stare; B.scale.set(1 + 0.12 * sq, 1 - 0.16 * sq + 0.012 * sin(TAU * u * 7), 1 + 0.1 * sq);
    feet.forEach(({ k, o }) => { o.position.set(-0.3 + 0.03 + k * 0.13 + (k > 0 ? 0.0 : 0), FLOOR + 0.06 + y + jump, 0.08); });
    ears.forEach((e, i) => { e.rotation.z = -0.15 - 0.5 * sin(PI * min(1, y / 0.42)) * 0.8 + 0.25 * stare; });
    // the row goes by one square a hop; every fourth square has no tile in it
    row.forEach((q, i) => { const W0 = NT * P, x = (((i - D) * P + 1.9) % W0 + W0) % W0 - 1.9; q.g.position.set(x - 0.3, 0, 0); pop(q.g, S(-1.58, -1.14, x - 0.3) * (1 - S(1.14, 1.58, x - 0.3)));
      const hole = i % 4 === 3, here = i === 3; q.lid.visible = !hole || (here && t >= LAND) || (i === 7 && D < 1.7); q.top.material.color.copy(hole ? MINT : TC); });
    // the tile that drops in, over the hole it stopped at
    const fall = min(1, max(0, (t - 3.05) / (LAND - 3.05))); spare.visible = t > 2.65 && t < LAND; spare.position.set(P - 0.3, 1.62 * (1 - fall * fall) - 0.0, 0); spare.scale.setScalar(max(0.001, S(2.65, 2.95, t)));
    pop(mark, env(t, 2.0, 2.15, 2.95, 3.2) * (1 + 0.25 * bump(t, 2.0, 2.4))); sign.position.set(-0.3, 1.32, 0.1);
    const up = env(t, 2.75, 2.95, 3.15, 3.3);
    eyes.forEach((e) => { e.scale.y = blink(t, 0.1, 4.1, 6.4) * (1 + 0.2 * stare); e.userData.look(0.75, -0.8 * stare * (1 - up) + 0.8 * up); });
    mouth.scale.set(0.8 + 0.5 * stare, 0.4 + 1.1 * env(t, 1.95, 2.1, 3.6, 3.9), 0.5);
  } };
}
export { drawers, screen, marker, millipede, slippers, hopper };

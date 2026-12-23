// Set c3: simple critters for memory management, the block layer, the scheduler and interrupts.
// The "--simple" sketches start from the models in ideas/b4 and ideas/a5, with the extras taken away.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, reload, lock, tick, cross, bang, outline, arrow, star, pop, show } from '../lib/signs.js';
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

// The four-hop robin: four hops, wind, four hops.
function robin() {
  const { G, R } = stage(0.2);
  const B = grp(R), b = grp(B);
  ball(b, '#8a5a3c', 0.42, 0, 0, 0, 1.08, 1, 1); ball(b, '#ff6a3a', 0.34, 0.16, -0.05, 0, 1, 1, 1.02);
  const h = grp(b, 0.22, 0.36, 0); ball(h, '#8a5a3c', 0.27, 0, 0, 0); ball(h, '#ff6a3a', 0.19, 0.11, -0.08, 0);
  add(h, new THREE.ConeGeometry(0.09, 0.22, 10), '#ffcc2a', 0.34, -0.02, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(h, 0.14, 0.06, s * 0.21, 0.09, 0.7, s));
  const wings = [-1, 1].map((s) => { const w = grp(b, -0.02, 0.06, s * 0.4); ball(w, '#5e3a28', 0.22, -0.12, -0.06, 0, 1.35, 0.7, 0.35); return { w, s }; });
  const tail = grp(b, -0.38, 0.06, 0); bx(tail, '#5e3a28', 0.4, 0.08, 0.24, -0.17, 0.08, 0).rotation.z = -0.45;
  const k = grp(b, -0.14, 0.38, 0); rod(k, '#d8dee8', [0, -0.03, 0], [-0.04, 0.2, 0], 0.045); const wing = grp(k, -0.05, 0.29, 0); for (const s of [-1, 1]) add(wing, new THREE.TorusGeometry(0.11, 0.04, 8, 18), '#d8dee8', s * 0.13, 0, 0);
  const legs = [-1, 1].map((s) => ({ s, leg: link(B, '#ffb21e', 0.035), foot: ball(B, '#ffb21e', 0.09, 0, 0, 0, 1.5, 0.45, 1) }));
  const RAD = 0.56;
  // the round arrow its hops draw on the floor, piece by piece
  const RING = 0.9, N = 56, A0 = -0.6, MINT = '#7dffb0';
  const onRing = (a) => [RING * sin(a), 0.045, RING * cos(a)];
  const dots = Array.from({ length: N }, (_, i) => free(rod(R, MINT, onRing(A0 + TAU * i / N), onRing(A0 + TAU * (i + 1.15) / N), 0.05)));
  const head = free(grp(R)); const tip = add(head, new THREE.ConeGeometry(0.17, 0.34, 3), MINT); tip.rotation.z = -PI / 2; tip.scale.z = 0.45;
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = u * 2 - half;
    let step = half * 4, air = 0, crouch = 0;
    for (let i = 0; i < 4; i++) { const t = 0.03 + i * 0.14; step += S(t, t + 0.095, v); air += hop(v, t, t + 0.095); crouch += bump(v, t - 0.035, t + 0.012) + bump(v, t + 0.085, t + 0.13); }
    const a = TAU * step / 8 - 0.6;
    B.position.set(RAD * sin(a), 0, RAD * cos(a)); B.rotation.y = a;
    const drawn = TAU * step / 8, wipe = TAU * S(0.93, 0.995, u);
    dots.forEach((d, i) => { const t = TAU * (i + 1) / N; d.visible = t <= drawn + 0.001 && t > wipe + 0.001; });
    const n = floor(drawn / TAU * N + 0.001), end = A0 + TAU * n / N;
    head.visible = n > 0 && drawn > wipe + 0.15; head.position.set(...onRing(end + 0.1)); head.rotation.y = end + 0.1;
    const wind = env(v, 0.63, 0.67, 0.93, 0.97);
    const y = 0.34 * air;
    b.position.y = 0.66 + y - 0.1 * min(1, crouch) - 0.06 * wind; b.rotation.z = 0.16 * air - 0.06 * min(1, crouch);
    b.scale.set(1 + 0.05 * min(1, crouch), 1 - 0.07 * min(1, crouch), 1);
    h.position.y = 0.36 - 0.04 * min(1, crouch); h.rotation.z = -0.25 * wind; h.rotation.y = 0.5 * wind * sin(PI * S(0.66, 0.96, v));
    for (const w of wings) w.w.rotation.x = -w.s * (0.95 * air);
    tail.rotation.z = -0.25 * min(1, crouch) + 0.2 * air + 0.04 * sin(TAU * u * 12);
    // wound by four clicks, then it spins down as the next hops go
    let turn = half * TAU * 2; for (let i = 0; i < 4; i++) turn += (TAU / 2) * S(0.66 + i * 0.07, 0.695 + i * 0.07, v);
    wing.rotation.y = turn; k.scale.setScalar(1 + 0.2 * wind);
    for (const l of legs) { const foot = [0.04 - 0.06 * air, 0.045 + y * 1.05, l.s * 0.17]; place(l.leg, [0, b.position.y - 0.3, l.s * 0.14], foot); l.foot.position.set(foot[0] + 0.05, foot[1], foot[2]); }
    eyes.forEach((e) => e.shut(max(0.85 * wind, bump(v, 0.585, 0.615))));
  } };
}
sketch('round-robin-kernel-sched--sign', robin, 1.32, 0.76, 0, 8);

// The three-legged fair walker: the leg that is furthest behind goes next.
function tripod() {
  const { G, R } = stage(-0.2);
  const drum = grp(R);
  add(drum, new THREE.CylinderGeometry(0.42, 0.42, 0.5, 24), '#f4f6ff', 0, 0, 0);
  for (const y of [-0.26, 0.26]) add(drum, new THREE.CylinderGeometry(0.45, 0.45, 0.08, 24), '#8fa0c8', 0, y, 0);
  const eyes = [eye(drum, 0.34, 0.03, 0.27, 0.19, 0.75, 0.65)];
  const legs = [['#ff4a5a', 0.56, 0], ['#ffc81e', 0, 1 / 3], ['#2fb8ff', -0.56, 2 / 3]].map(([c, z, ph]) => ({ z, ph, a: link(R, c, 0.07), b: link(R, c, 0.06), k: ball(R, c, 0.095, 0, 0, 0), f: ball(R, c, 0.14, 0, 0, 0, 1.4, 0.55, 1.1) }));
  const STR = 0.62;
  // the mark under the foot that is furthest back: that one goes next
  const marks = legs.map(() => { const g = free(grp(R)); add(g, new THREE.TorusGeometry(0.26, 0.05, 8, 28), '#7dffb0').rotation.x = PI / 2; return g; });
  return { G, tick(u) {
    const x = key(u, [[0, -0.62], [0.05, -0.62], [0.43, 0.62], [0.55, 0.62], [0.93, -0.62], [1, -0.62]]);
    const dist = key(u, [[0, 0], [0.05, 0], [0.43, 1.24], [0.55, 1.24], [0.93, 2.48], [1, 2.48]]);
    const way = u < 0.49 ? 1 : -1;
    const walk = env(u, 0.04, 0.09, 0.4, 0.45) + env(u, 0.54, 0.59, 0.9, 0.95);
    let lean = 0, lift = 0;
    const F = legs.map((l) => { const t = tread(dist, STR, l.ph, 2 / 3); const fx = x + way * t.x * walk, fy = 0.08 + 0.34 * t.y * walk; lean += t.y * walk * l.z; lift += t.y * walk; return [fx, fy, l.z]; });
    legs.forEach((l, i) => { const c = dist / STR + l.ph, f = c - floor(c), D = 2 / 3;
      const k = S(0.45, 0.52, f) * (1 - S(0.72, 0.78, f));
      const mx = f < D ? F[i][0] : x - way * STR * (D / 2 + f - D);
      marks[i].position.set(mx, 0.04, l.z); size(marks[i], k * min(1, walk) * (1 + 0.14 * sin(TAU * u * 32))); });
    const even = env(u, 0.43, 0.46, 0.52, 0.55) + env(u, 0.93, 0.96, 0.99, 1);
    drum.position.set(x, 1.15 - 0.1 * lift + 0.015 * sin(TAU * u * 6) + 0.07 * bump(u, 0.46, 0.52), 0);
    drum.rotation.x = -0.3 * lean; drum.rotation.z = -0.1 * way * lift + 0.06 * even * sin(TAU * u * 30);
    legs.forEach((l, i) => { const f = F[i], hip = [x, drum.position.y - 0.27, l.z * 0.45], knee = [(hip[0] + f[0]) / 2 - 0.16 * way * walk, (hip[1] + f[1]) / 2 + 0.06, (hip[2] + f[2]) / 2 + l.z * 0.15]; place(l.a, hip, knee); place(l.b, knee, f); l.k.position.set(...knee); l.f.position.set(...f); });
    eyes[0].q.position.set(0.09, -0.11 * even, 0.08); eyes[0].shut(max(bump(u, 0.2, 0.23), bump(u, 0.7, 0.73)));
    eyes[0].e.position.x = 0.34;
  } };
}
sketch('furthest-behind-kernel-sched--sign', tripod, 1.15, 0.72, 0, 8);

// The long sofa, without the door: big, with eyes; it steps aside and the one cube zips past.
function sofa() {
  const { G, R } = stage(0.55);
  const S0 = free(grp(R)), P = '#9c3f86', P2 = '#c45aa8', W = '#e6c079';
  const body = grp(S0);
  bx(body, P, 0.98, 0.2, 0.52, 0, 0.34, 0); bx(body, P, 0.98, 0.46, 0.14, 0, 0.62, -0.19);
  for (const x of [-0.235, 0.235]) bx(body, P2, 0.44, 0.13, 0.4, x, 0.49, 0.05);
  for (const k of [-1, 1]) { const a = grp(body, k * 0.49, 0.42, 0); bx(a, P, 0.16, 0.26, 0.56, 0, 0.02, 0); add(a, new THREE.CylinderGeometry(0.12, 0.12, 0.58, 14), P2, k * 0.02, 0.17, 0).rotation.x = PI / 2; }
  const eyes = [-1, 1].map((k) => eye(body, k * 0.19, 0.92, -0.17, 0.15, 0, 1));
  const lids = eyes.map((e, i) => bx(body, P2, 0.29, 0.1, 0.29, (i ? 1 : -1) * 0.19, 1.05, -0.17));
  const legs = []; [-0.42, -0.14, 0.14, 0.42].forEach((x, i) => [-0.2, 0.2].forEach((z, j) => legs.push({ x, z, ph: (i + j) % 2 ? 0.5 : 0, leg: link(S0, W, 0.05), foot: ball(S0, W, 0.075, 0, 0, 0, 1.2, 0.7, 1.1) })));
  const cube = free(grp(R)), b = grp(cube); bx(b, '#ffd21e', 0.32, 0.32, 0.32, 0, 0, 0);
  const ce = [-1, 1].map((k) => eye(b, k * 0.08, 0.04, 0.17, 0.065, 0, 1));
  rod(b, '#e8eef8', [0, 0.14, 0], [0, 0.25, 0], 0.028); const kk = grp(b, 0, 0.27, 0); for (const k of [-1, 1]) add(kk, new THREE.TorusGeometry(0.07, 0.026, 6, 12), '#e8eef8', k * 0.085, 0, 0);
  const C = 1.18;
  // the bump: the block wants to get past and the sofa is in the way
  const BONK = badge(G); star(BONK.k, '#ffffff', 1, 0, 0, 8, 0.2);
  const streaks = [0, 1, 2].map((i) => free(bx(R, '#ffffff', 0.52 - 0.14 * Math.abs(i - 1), 0.065, 0.05, 0, 0, 0)));
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half, dir = half ? -1 : 1;
    // inch, inch; notice; step back out of the way; the cube zips past; step forward again
    const hit = [0.16, 0.4], jolt = hit.reduce((v, t) => v + bump(h, t - 0.005, t + 0.07), 0);
    const x = key(h, [[0, -0.1], [0.06, -0.1], [0.22, -0.04], [0.3, -0.04], [0.46, 0.04], [0.86, 0.04], [0.97, 0.1], [1, 0.1]]) * dir;
    const side = env(h, 0.53, 0.65, 0.89, 0.98), sz = -0.55 * side;
    const walk = env(h, 0.05, 0.09, 0.19, 0.23) + env(h, 0.29, 0.33, 0.43, 0.47) + bump(h, 0.52, 0.66) + bump(h, 0.88, 0.99);
    body.position.set(x + 0.05 * jolt * dir, 0.035 * walk * Math.abs(sin(TAU * u * 30)) + 0.008 * sin(TAU * u * 10), sz);
    for (const l of legs) { const f = tread(x * dir + 0.1 + side * 0.3, 0.26, l.ph), hx = x + l.x, w = min(1, walk); const foot = [hx + f.x * dir * w, 0.053 + 0.1 * f.y * w, l.z + sz]; place(l.leg, [hx, 0.3 + body.position.y, l.z + sz], foot); l.foot.position.set(...foot); }
    const go = S(0.69, 0.89, h), fast = sin(PI * go), ready = bump(h, 0.63, 0.71);
    // twice it runs at the sofa, bumps into it and is thrown back
    const gap = key(h, [[0, 1.08], [0.07, 1.08], [0.16, 0.75], [0.26, 1.02], [0.31, 1.02], [0.4, 0.75], [0.5, 1.02], [1, 1.02]]);
    const flung = hop(h, 0.16, 0.28) + hop(h, 0.4, 0.52), squash = hit.reduce((v, t) => v + bump(h, t - 0.018, t + 0.035), 0);
    const run = env(h, 0.07, 0.1, 0.14, 0.16) + env(h, 0.31, 0.34, 0.38, 0.4);
    cube.position.set(L(x - dir * gap - 0.06 * ready * dir, C * dir, go), 0.17 + 0.2 * flung + 0.04 * fast, 0.3 + 0.12 * fast);
    b.scale.set(1 + 0.6 * fast + 0.15 * ready + 0.2 * run - 0.28 * squash, 1 - 0.3 * fast - 0.22 * ready - 0.14 * run + 0.22 * squash, 1);
    b.rotation.z = -dir * 0.28 * (fast + 0.7 * run) + dir * 0.3 * flung;
    kk.rotation.y = TAU * u * 10;
    const n = h < 0.3 ? 0 : 1, t = hit[n];
    BONK.k.rotation.z = 0.5 * S(t, t + 0.1, h);
    at(BONK, R, [x - dir * 0.66, 0.5, 0.5], 0.56 * pop(t - 0.008, t + 0.11, h, 0.02));
    streaks.forEach((q, i) => { q.position.set(cube.position.x - dir * (0.5 + 0.06 * Math.abs(i - 1)), cube.position.y - 0.13 + i * 0.14, cube.position.z); size(q, min(1, max(0, fast * 1.9 - 0.35))); });
    ce.forEach((e) => { e.q.position.set(0.028 * dir, 0, 0.038); e.shut(max(bump(h, 0.93, 0.96), 0.3 * ready, 0.9 * squash)); });
    // the sofa: half asleep, then it sees who is behind it, wide awake, and watches it go by
    const seen = env(h, 0.41, 0.47, 0.86, 0.93);
    const gaze = key(h, [[0, -1], [0.07, 1], [0.41, 1], [0.47, -1], [0.76, -1], [0.83, 1], [1, 1]]) * dir;
    const look = gaze;
    eyes.forEach((e) => { e.q.position.set(0.07 * look, 0, 0.09); e.shut(bump(h, 0.36, 0.39)); e.e.scale.x = 1 + 0.12 * seen; });
    lids.forEach((l, i) => { const k = 1 - seen; l.position.y = 1.075 - 0.075 * k; size(l, S(0, 0.4, k)); });
  } };
}
sketch('sch-sofa-kernel-sched--sign', sofa, 1.25, 0.66, 0, 9);

// The polite screens, without the passage.
function screens() {
  const { G, R } = stage(0.42);
  R.rotation.order = 'YXZ'; R.rotation.x = 0.28;
  const LANE = 0.36;
  const make = (c, c2, c3) => { // the middle leaf is darker, so the fold shows
    const g = free(grp(R)), top = grp(g); g.scale.setScalar(1.25);
    const panels = [0, 1, 2].map((n) => { const p = grp(top), leaf = n === 1 ? c3 : c; bx(p, leaf, 0.27, 0.6, 0.05, 0, 0, 0); bx(p, c2, 0.16, 0.26, 0.06, 0, -0.14, 0); add(p, new THREE.CylinderGeometry(0.135, 0.135, 0.052, 16), leaf, 0, 0.3, 0).rotation.x = PI / 2; return p; });
    const hinges = [0, 1, 2, 3].map(() => ({ post: link(top, '#f3e3b5', 0.028), foot: ball(g, '#f3e3b5', 0.07, 0, 0, 0, 1.1, 0.75, 1) }));
    const eyes = [-1, 1].map((s) => { const e = grp(top, s * 0.12, 0.2, 0.17); ball(e, '#ffffff', 0.12, 0, 0, 0, 1, 1.1, 0.5); const p = ball(e, INK, 0.062, 0, 0, 0.058); return { e, p, s }; });
    return { g, top, panels, hinges, eyes };
  };
  const A = make('#ff9a2e', '#ffd07a', '#c25f10'), B = make('#8f4fe0', '#c9a0ff', '#5a2a9c');
  const arrows = [0, 1].map(() => { const x = badge(G); arrow(x.k, '#ffffff', 1); return x; });
  const pause = badge(G); for (const x of [-0.19, 0.19]) outline(pause.k, '#ffe14a', [[x - 0.12, -0.42], [x + 0.12, -0.42], [x + 0.12, 0.42], [x - 0.12, 0.42]]);
  const pose = (s, x, z, o) => {
    const { fold, walk, u, sit, face, shut } = o;
    s.g.position.set(x, 0, z);
    const w = 0.27, ang = [fold, -fold, fold], P = [[0, 0]];
    for (const a of ang) { const [px, pz] = P[P.length - 1]; P.push([px + w * cos(a), pz + w * sin(a)]); }
    const ox = (P[0][0] + P[3][0]) / 2, oz = (P[0][1] + P[3][1]) / 2;
    const lift = (i) => max(0, sin(TAU * u * 30 + i * PI)) * 0.09 * walk, tall = 1 - 0.12 * sit;
    s.top.scale.y = tall; s.top.position.y = 0.38 - 0.11 * sit + 0.4 * (lift(0) + lift(1)) + 0.008 * sin(TAU * u * 11);
    s.panels.forEach((p, i) => { p.position.set((P[i][0] + P[i + 1][0]) / 2 - ox, 0, (P[i][1] + P[i + 1][1]) / 2 - oz); p.rotation.y = -ang[i]; });
    s.hinges.forEach((h, i) => { const hx = P[i][0] - ox, hz = P[i][1] - oz; place(h.post, [hx, -0.3, hz], [hx, 0.3, hz]); h.foot.position.set(hx, 0.05 + lift(i), hz + (i === 0 || i === 3 ? 0.2 * sit : 0)); h.foot.scale.set(1.1 + 0.7 * sit, 0.75 + 0.3 * sit, 1 + 0.6 * sit); });
    s.eyes.forEach((e) => { e.e.position.set(e.s * 0.125 + face * 0.07, 0.17, 0.18); e.e.scale.y = shut; e.p.position.set(face * 0.05, -0.01, 0.058); });
  };
  // one half: they meet, mirror each other three times, one sits, the other goes by; then both walk on and turn back
  const lanes = [[0, -1], [0.2, -1], [0.27, 1], [0.33, 1], [0.39, -1], [0.43, -1], [0.48, 1], [0.51, 1], [0.55, -1], [0.58, -1]];
  const hops = [[0.2, 0.27], [0.33, 0.39], [0.43, 0.48], [0.51, 0.55]];
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half;
    const P = half ? B : A, Q = half ? A : B; // P passes and Q waits; they swap places, so next time they swap parts
    const lane = key(h, lanes);
    const jump = hops.reduce((s, [p, q]) => s + hop(h, p, q), 0);
    const sit = S(0.6, 0.66, h) * (1 - S(0.86, 0.92, h));
    const aside = S(0.66, 0.73, h) * (1 - S(0.88, 0.96, h));
    const px = key(h, [[0, -0.62], [0.04, -0.62], [0.18, -0.55], [0.72, -0.55], [0.88, 0.62], [1, 0.62]]);
    const qx = key(h, [[0, 0.62], [0.04, 0.62], [0.18, 0.55], [0.89, 0.55], [0.99, -0.62], [1, -0.62]]);
    const walkIn = env(h, 0.02, 0.05, 0.16, 0.19);
    const turn = S(0.91, 1.0, h); // faces swing round after passing, ready for the next meeting
    pose(P, px, lane * LANE + 2 * LANE * aside, { fold: 0.55 + 0.25 * jump, walk: walkIn + jump + env(h, 0.72, 0.74, 0.86, 0.89) + bump(h, 0.66, 0.73), u, sit: 0, face: L(1, -1, turn), shut: 1 - 0.85 * bump(h, 0.62, 0.645) });
    pose(Q, qx, lane * LANE, { fold: 0.55 + 0.25 * jump, walk: walkIn + jump + env(h, 0.89, 0.91, 0.97, 0.99), u, sit, face: L(-1, 1, turn), shut: max(0.14, 1 - 0.8 * env(h, 0.63, 0.67, 0.72, 0.76)) });
    // one arrow each, the same way, at every dodge
    let n = -1; hops.forEach(([p, q], k) => { if (h >= p - 0.025 && h < q + 0.035) n = k; });
    const down = n % 2 === 0, k = n < 0 ? 0 : pop(hops[n][0] - 0.025, hops[n][1] + 0.035, h, 0.02);
    [[px, P], [qx, Q]].forEach(([x], m) => { arrows[m].k.rotation.z = down ? -PI / 2 : PI / 2; at(arrows[m], R, [x, 1.4 + (down ? -0.06 : 0.06) * S(0, 1, n < 0 ? 0 : (h - hops[n][0]) / 0.07), lane * LANE], 0.46 * k); });
    at(pause, R, [qx, 1.3, lane * LANE], 0.5 * pop(0.63, 0.9, h));
  } };
}
sketch('sch-livelock-kernel-sched--sign', screens, 1.15, 0.7, 0, 10);

// The stuck pair, without the clock and hatch: one dozes off and lets go.
function tongs() {
  const { G, R } = stage(0.35);
  const make = (dir, col, col2) => {
    const g = free(grp(R));
    const legs = [-1, 1].map((k) => ({ k, leg: link(g, col, 0.08), foot: ball(g, col2, 0.11, 0, 0, 0, 1.3, 0.7, 1.1) }));
    const piv = grp(g); add(piv, new THREE.CylinderGeometry(0.23, 0.23, 0.2, 20), col2).rotation.x = PI / 2;
    const white = ball(piv, PALE, 0.17, 0, 0, 0.09, 1, 1, 0.5), pup = ball(piv, INK, 0.085, 0, 0, 0.19, 1, 1, 0.5), lid = bx(piv, INK, 0.24, 0.035, 0.04, 0, 0, 0.19);
    const arms = [0, 1].map(() => ({ a: link(g, col, 0.08), b: link(g, col, 0.07), el: ball(g, col, 0.1, 0, 0, 0), claw: [-1, 1].map((k) => ({ k, p: link(g, col2, 0.045), q: link(g, col2, 0.04) })), wrist: ball(g, col2, 0.09, 0, 0, 0) }));
    return { g, dir, legs, piv, pup, white, lid, arms };
  };
  const A = make(1, '#ff7a3a', '#ffc08a'), B = make(-1, '#35b6ff', '#a5e2ff');
  const red = free(ball(R, '#ff3355', 0.18, 0, 0, 0)), gold = free(ball(R, '#ffe23a', 0.18, 0, 0, 0));
  const pose = (T, x, y, lean, hands, grips, look, sleep, sag) => {
    const P = [x + lean * T.dir * -1, 0.68 + y - sag, 0];
    T.piv.position.set(...P); T.piv.rotation.z = -T.dir * 0.0 + (sleep ? 0.3 * sleep * T.dir * -1 : 0);
    for (const l of T.legs) { const foot = [x + l.k * (0.27 + sag * 0.5), 0.07 + max(0, y), l.k * 0.08]; place(l.leg, [P[0] - l.k * 0.06, P[1], P[2]], foot); l.foot.position.set(...foot); }
    T.pup.position.set(look[0] * 0.08, look[1] * 0.08, 0.18);
    T.white.scale.y = max(0.08, 1 - sleep); T.pup.scale.y = max(0.05, 1 - 1.3 * sleep); size(T.lid, S(0.4, 1, sleep));
    T.arms.forEach((arm, i) => {
      const H = hands[i], z = (i ? -0.04 : 0.1) * T.dir + 0.06;
      const e = [(P[0] + H[0]) / 2 - T.dir * 0.12 * (i ? 0.3 : 1), (P[1] + H[1]) / 2 + (i ? 0.3 : -0.06), z];
      const d = [H[0] - e[0], H[1] - e[1]], n = Math.hypot(...d) || 1, ux = d[0] / n, uy = d[1] / n;
      const Wr = [H[0] - ux * 0.22, H[1] - uy * 0.22, z];
      place(arm.a, P, e); arm.el.position.set(...e); place(arm.b, e, Wr); arm.wrist.position.set(...Wr);
      for (const c of arm.claw) { const open = L(0.29, 0.2, grips[i]); const mm = [H[0] - ux * 0.08 - uy * c.k * open, H[1] - uy * 0.08 + ux * c.k * open, z]; const t = [H[0] + ux * 0.13 - uy * c.k * open * 0.55, H[1] + uy * 0.13 + ux * c.k * open * 0.55, z]; place(c.p, Wr, mm); place(c.q, mm, t); }
    });
  };
  const PL = badge(G); const pad = lock(PL.k, '#ffd23e', 1);
  return { G, tick(u) {
    const shutting = S(0.39, 0.43, u), opening = S(0.555, 0.59, u), fallAway = S(0.59, 0.66, u);
    // open, the shackle swings up on its right leg
    const open = max(1 - shutting, opening), a = -0.75 * open, sk = pad.userData.shackle;
    sk.rotation.z = a; sk.position.x = 0.21 - (0.21 * cos(a) - 0.1 * sin(a)); sk.position.y = 0.035 + 0.06 * open - (0.21 * sin(a) + 0.1 * cos(a));
    PL.k.rotation.z = 0.12 * sin(TAU * u * 30) * env(u, 0.43, 0.45, 0.49, 0.52) - 0.5 * fallAway;
    at(PL, R, [0.45 * fallAway, 2.02 - 0.25 * fallAway * fallAway, 0.15], 0.66 * pop(0.37, 0.66, u, 0.04));
    const x = key(u, [[0, 1.05], [0.06, 1.05], [0.18, 0.78], [0.9, 0.78], [0.99, 1.05], [1, 1.05]]);
    const reach = S(0.16, 0.25, u) * (1 - S(0.84, 0.91, u)), pull = env(u, 0.27, 0.34, 0.6, 0.65);
    const strain = pull * (1 - S(0.4, 0.46, u)) * sin(TAU * u * 28) * 0.03, frozen = env(u, 0.4, 0.46, 0.6, 0.65);
    const doze = env(u, 0.48, 0.6, 0.77, 0.8);
    const win = env(u, 0.64, 0.69, 0.75, 0.8);
    const lean = 0.17 * pull + strain;
    const breathe = 0.02 * sin(TAU * u * 6) * (1 - frozen);
    const walk = env(u, 0.06, 0.08, 0.16, 0.19) + env(u, 0.9, 0.92, 0.97, 0.99);
    const step = 0.08 * walk * Math.abs(sin(TAU * u * 22));
    const redAt = [L(-x + 0.3, -0.02, reach), L(1.5, 1.45, reach) + breathe + step, 0.12];
    const goldAt = [L(x - 0.3, 0.02, reach), L(1.5, 0.82, reach) + breathe + step, 0.12];
    const r2 = L3(redAt, [-0.55, 1.78 + 0.07 * sin(TAU * u * 18), 0.12], win), g2 = L3(goldAt, [-0.05, 1.55 + 0.07 * sin(TAU * u * 18 + 2), 0.12], win);
    red.position.set(...r2); gold.position.set(...g2);
    const jolt = bump(u, 0.77, 0.83);
    const aLow = L3([-x + 0.35, 0.85 + breathe, 0.12], [g2[0] - 0.12, g2[1], 0.12], reach);
    pose(A, -x, step, lean, [r2, aLow], [1, env(u, 0.24, 0.27, 0.86, 0.9)], u < 0.25 ? [1, 0] : [1, key(u, [[0.25, 0], [0.42, 0.2], [0.55, -0.3], [0.66, 0.8], [0.76, 0.8], [0.84, 0], [1, 0]])], 0, 0);
    const letGo = S(0.56, 0.62, u), rk = reach * (1 - letGo);
    const bLow = L3([x - 0.35, 0.85 + breathe - 0.3 * doze, 0.12], [r2[0] + 0.12, r2[1], 0.12], rk);
    const bHold = L3([goldAt[0], goldAt[1], 0.12], [x - 0.34, 0.62, 0.12], letGo * (1 - S(0.79, 0.86, u)));
    pose(B, x, step + 0.14 * jolt, lean * (1 - doze), [bLow, bHold], [env(u, 0.24, 0.27, 0.57, 0.6), 1 - env(u, 0.56, 0.6, 0.84, 0.87)], [-1, 0], doze, 0.16 * doze + 0.012 * sin(TAU * u * 14) * doze);
  } };
}
sketch('sch-tongs-kernel-sched--sign', tongs, 1.4, 1.1, 0, 9);

// The bookmark face, without caller or blank: away mid-blink, a hop aside, and it finishes the blink.
function mosaic() {
  const { G, R } = stage();
  const s = 0.38, g = 0.41, FX = 0.3, FY = 1.0, PX = -0.6;
  const COL = ['#ff5fa2', '#ff5fa2', '#ff5fa2', '#35d6c0', '#ffd23a', '#35d6c0', '#1c1f33', '#7fc8ff', '#1c1f33'];
  const HOME = [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]].map(([c, r]) => [FX + c * g, FY + r * g, 0]);
  const cubes = COL.map((c, i) => { const o = free(grp(R)); bx(o, c, s, s, s, 0, 0, 0); const e = i === 6 || i === 8; const white = e ? ball(o, '#ffffff', 0.095, 0, -0.01, s / 2 + 0.01, 1, 1, 0.5) : null, pup = e ? ball(o, INK, 0.045, 0, -0.01, s / 2 + 0.05, 1, 1, 0.6) : null; const lid = e ? bx(o, '#7fc8ff', s + 0.02, 0.22, 0.09, 0, 0.14, s / 2 + 0.045) : null; return { o, lid, pup, i }; });
  const EX = badge(G);
  const disc = new THREE.Shape(); disc.absarc(0, 0, 0.5, 0, TAU); const rim = add(EX.k, new THREE.ExtrudeGeometry(disc, { depth: 0.1, bevelEnabled: false, curveSegments: 24 }), '#ff4a42'); rim.position.z = -0.1;
  const mk = bang(EX.k, '#ffffff', 0.66); mk.position.z = 0.09;
  return { G, tick(u) {
    const come = S(0.37, 0.45, u), go = S(0.565, 0.625, u);
    const land = bump(u, 0.44, 0.49);
    EX.k.scale.set(1 + 0.16 * land, 1 - 0.16 * land, 1);
    EX.k.rotation.z = 0.16 * sin(TAU * u * 24) * env(u, 0.47, 0.49, 0.54, 0.56);
    at(EX, R, [FX, L(2.1, FY, come * come) + 1.2 * go * go, 0.1], 0.84 * pop(0.36, 0.63, u, 0.04));
    const blink = key(u, [[0, 0], [0.08, 0], [0.14, 0.55], [0.82, 0.55], [0.88, 1.08], [0.95, 0], [1, 0]]);
    const aside = env(u, 0.45, 0.5, 0.55, 0.6);
    cubes.forEach((c, i) => {
      const go = S(0.16 + i * 0.022, 0.24 + i * 0.022, u), back = S(0.62 + (8 - i) * 0.022, 0.7 + (8 - i) * 0.022, u);
      const k = go * (1 - back);
      const lag = i * 0.004;
      const hopY = 0.14 * (hop(u, 0.45 + lag, 0.51 + lag) + hop(u, 0.54 + lag, 0.6 + lag));
      const h = HOME[i], slot = [PX - 0.45 * (S(0.45 + lag, 0.51 + lag, u) - S(0.54 + lag, 0.6 + lag, u)), 0.19 + i * 0.232 + hopY, 0];
      const p = L3(h, slot, k); p[1] += (i < 3 ? 0.2 : 0.1) * sin(PI * k);
      p[1] += 0.016 * sin(TAU * u * 6) * (1 - k); p[2] += 0.25 * sin(PI * k) * (i % 2 ? 0.4 : 1);
      c.o.position.set(...p); c.o.scale.set(L(1, 0.9, k), L(1, 0.61, k), 1);
      if (c.lid) { c.pup.position.x = 0.04 * sin(TAU * u * 2) * (1 - env(u, 0.1, 0.16, 0.8, 0.9)); const d = max(0.05, blink * 1.7); c.lid.scale.y = d; c.lid.position.y = s / 2 - 0.11 * d; size(c.pup, 1 - S(0.7, 1.05, blink)); c.lid.visible = blink > 0.04; }
    });
  } };
}
sketch('arch-mosaic-kernel-arch--sign', mosaic, 1.38, 1.18, 0, 8);

// The flip sign, without the camera: caught mid-flip it is half of each number.
function sign() {
  const { G, R } = stage(0.3);
  const FONT = { '1': ['0110', '0010', '0010', '0010', '0010', '0111'], '2': ['1110', '0001', '0001', '0110', '1000', '1111'], '7': ['1111', '0001', '0010', '0010', '0100', '0100'], '4': ['1001', '1001', '1111', '0001', '0001', '0001'] };
  const halfDigit = (p, n, top, c, z = 0.03) => { const g = grp(p, 0, 0, z), u = 0.1; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) if (FONT[n][r + (top ? 0 : 3)][k] === '1') bx(g, c, u, u, 0.02, (k - 1.5) * u, top ? (2.5 - r) * u : -(r + 0.5) * u, 0); return g; };
  const B = grp(R), h = 0.36, w = 0.54, BOARD = '#232838', WHITE = '#fff6dc';
  const frame = grp(B, 0, 1.14, 0);
  bx(frame, '#35d6c0', 1.28, 0.09, 0.2, 0, h + 0.06, 0); bx(frame, '#35d6c0', 1.28, 0.09, 0.2, 0, -h - 0.06, 0); for (const x of [-0.6, 0, 0.6]) bx(frame, '#35d6c0', 0.09, 0.8, 0.2, x, 0, 0);
  const cols = [-0.3, 0.3].map((x, i) => {
    const c = grp(frame, x, 0, 0), sides = [['1', '2'], ['7', '4']][i];
    const up = sides.map((n) => { const g = grp(c); bx(g, BOARD, w - 0.03, h - 0.02, 0.03, 0, h / 2, 0); halfDigit(g, n, true, WHITE); return g; });
    const dn = sides.map((n) => { const g = grp(c); bx(g, BOARD, w - 0.03, h - 0.02, 0.03, 0, -h / 2, 0); halfDigit(g, n, false, WHITE); return g; });
    const flap = grp(c, 0, 0, 0.06); bx(flap, '#3a415a', w - 0.03, h - 0.02, 0.025, 0, h / 2, 0);
    const front = sides.map((n) => halfDigit(flap, n, true, WHITE, 0.022)), rear = sides.map((n) => { const g = grp(flap); g.rotation.x = PI; halfDigit(g, n, false, WHITE, 0.022); return g; });
    return { up, dn, flap, front, rear, i };
  });
  const eyes = [-1, 1].map((s) => eye(frame, s * 0.22, h + 0.23, 0.02, 0.135, 0.15, 1));
  const posts = [-0.36, 0.36].map((x, i) => ({ x, i, a: link(B, '#b9c0cd', 0.06), b: link(B, '#b9c0cd', 0.06), k: ball(B, '#35d6c0', 0.1, 0, 0, 0), f: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.5, 1.3) }));
  const NO = badge(G), YES = badge(G); cross(NO.k, '#ff5a52', 1); tick(YES.k, '#6fdc6a', 1);
  return { G, tick(u) {
    // 17 flips to 24 and sticks halfway while it is looked at; later 24 flips back, unwatched and clean
    const f1 = key(u, [[0, 0], [0.24, 0], [0.3, 0.5], [0.54, 0.5], [0.6, 1], [1, 1]]);
    const f2 = S(0.86, 0.96, u);
    const prog = u < 0.75 ? f1 : f2, from = u < 0.75 ? 0 : 1, to = 1 - from;
    for (const c of cols) {
      const k = min(1, max(0, prog));
      const moving = k > 0.001 && k < 0.999;
      const shownUp = k > 0.001 ? to : from, shownDn = k < 0.999 ? from : to;
      c.up.forEach((g, n) => (g.visible = n === shownUp)); c.dn.forEach((g, n) => (g.visible = n === shownDn));
      // while it is stuck the turning card draws in, so that the two halves behind it read
      c.flap.visible = moving; c.flap.rotation.x = PI * k; c.flap.scale.y = 1 - 0.88 * env(u, 0.28, 0.33, 0.51, 0.56);
      c.front.forEach((g, n) => (g.visible = n === from && k < 0.5)); c.rear.forEach((g, n) => (g.visible = n === to && k >= 0.5));
    }
    const x = key(u, [[0, -0.34], [0.03, -0.34], [0.22, 0.34], [0.66, 0.34], [0.86, -0.34], [1, -0.34]]);
    const walk = env(u, 0.02, 0.05, 0.19, 0.23) + env(u, 0.65, 0.68, 0.83, 0.87);
    const caught = env(u, 0.3, 0.33, 0.46, 0.5), shake = env(u, 0.48, 0.5, 0.55, 0.58) * sin(TAU * u * 40);
    B.position.x = x;
    NO.k.rotation.z = 0.14 * sin(TAU * u * 24) * env(u, 0.34, 0.37, 0.44, 0.48);
    at(NO, R, [x, 2.17, 0.05], 0.68 * pop(0.31, 0.535, u));
    at(YES, R, [x, 2.15, 0.05], 0.7 * pop(0.585, 0.76, u));
    frame.position.set(0.07 * shake, 1.14 + 0.05 * walk * Math.abs(sin(TAU * u * 12)) - 0.06 * caught + 0.01 * sin(TAU * u * 7), 0);
    frame.rotation.z = 0.06 * walk * sin(TAU * u * 12) + 0.08 * shake; frame.rotation.y = -0.22 * caught;
    for (const p of posts) { const f = tread(x + 0.34, 0.3, p.i * 0.5), ft = [p.x + f.x * walk, 0.07 + 0.11 * f.y * walk, 0], top = [p.x + 0.07 * shake, frame.position.y - h - 0.09, 0], knee = [p.x * 1.3 + (ft[0] - p.x) * 0.5, 0.4 - 0.03 * caught, 0.05]; place(p.a, top, knee); place(p.b, knee, ft); p.k.position.set(...knee); p.f.position.set(...ft); }
    eyes.forEach((e) => { e.e.scale.setScalar(1 + 0.35 * caught); e.q.position.set(0.012, 0, 0.085); e.e.scale.y *= 1 - 0.85 * max(bump(u, 0.62, 0.66), bump(u, 0.12, 0.15)); });
  } };
}
sketch('arch-sign-kernel-arch--sign', sign, 1.4, 1.1, 0, 8);

// The three nets: a ball it cannot catch, then not at the second try, then not at the third; it starts again from nothing.
function nets() {
  const { G, R } = stage();
  const CY = '#4fe3ff', NET = '#dffaff', X0 = -0.3;
  const foot = free(grp(R, X0, 0, 0)); add(foot, new THREE.CylinderGeometry(0.22, 0.42, 0.14, 20), CY, 0, 0.07, 0);
  const segs = [0, 1, 2].map(() => link(R, CY, 0.05)), lampStem = link(R, CY, 0.035), lamp = ball(R, '#fff6a0', 0.14, 0, 0, 0), pup = ball(R, INK, 0.065, 0, 0, 0);
  const hoops = [0, 1, 2].map((i) => { const h = grp(R); add(h, new THREE.TorusGeometry(0.31, 0.042, 8, 28), CY).rotation.x = Math.PI / 2;
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; rod(h, NET, [cos(a) * 0.31, 0, sin(a) * 0.31], [cos(a) * 0.17, -0.25, sin(a) * 0.17], 0.015); }
    add(h, new THREE.TorusGeometry(0.17, 0.018, 6, 20), NET, 0, -0.25, 0).rotation.x = Math.PI / 2;
    return { h, arm: link(R, CY, 0.038), joint: ball(R, CY, 0.08, 0, 0, 0), y: [1.6, 1.08, 0.56][i], i }; });
  const balls = [free(ball(R, '#ffffff', 0.13, 0, 0, 0)), free(ball(R, '#ffffff', 0.13, 0, 0, 0))];
  const RS = badge(G); const ring = reload(RS.k, '#ffe14a', 1, 0, 0, 0.8);
  return { G, tick(u) {
    ring.rotation.z = -TAU * 2.5 * S(0.69, 0.91, u);
    at(RS, R, [X0 + 0.15, 1.22, 0.45], 1.25 * pop(0.69, 0.9, u, 0.04));
    // 0-.3 juggling; .3-.62 the drop; .64-.74 it goes out; .76-.92 builds again
    // seven stages, foot first: each grows out of the one before it
    const build = [1, 2, 3, 4, 5, 6, 7].map((n) => 1 - S(0.645 + (7 - n) * 0.013, 0.66 + (7 - n) * 0.013, u) + S(0.765 + (n - 1) * 0.022, 0.787 + (n - 1) * 0.022, u));
    const hx = X0 + 0.34;
    const jx = hx, top = 1.6;
    const fallx = key(u, [[0.3, jx], [0.38, jx + 0.02], [0.45, jx + 0.14], [0.52, jx + 0.5], [0.6, jx + 0.82]]);
    const fally = key(u, [[0.3, 2.14], [0.37, 1.6], [0.45, 1.08], [0.53, 0.56], [0.6, 0.13], [0.62, 0.26], [0.645, 0.13]]);
    const jug = (ph) => { const k = (u * 10 + ph) % 1; return { x: jx + 0.05 * sin(TAU * k), y: 1.5 + 0.66 * sin(Math.PI * k) }; };
    const a = jug(0);
    if (u < 0.3) balls[0].position.set(a.x, a.y, 0.06);
    else if (u < 0.75) balls[0].position.set(fallx, fally, 0.06);
    else balls[0].position.set(a.x, a.y, 0.06);
    size(balls[0], (1 - S(0.65, 0.7, u)) + S(0.93, 0.98, u));
    const lurch = bump(u, 0.38, 0.5), lurch2 = bump(u, 0.46, 0.58);
    const sway = 0.04 * sin(TAU * u * 5);
    const place3 = (h) => {
      let x = X0 + 0.34 + sway * (1 - h.i * 0.25), y = h.y + 0.012 * sin(TAU * u * 10 + h.i), tilt = 0.06 * sin(TAU * u * 10 + h.i);
      if (h.i === 0) { x += 0.06 * sin(TAU * u * 10) * (u < 0.3 ? 1 : 0); tilt -= 0.55 * bump(u, 0.38, 0.52); y -= 0.1 * bump(u, 0.37, 0.45); }
      if (h.i === 1) { x += key(u, [[0.36, 0], [0.41, -0.16], [0.49, 0.55], [0.58, 0.4], [0.63, 0]]); y -= 0.18 * lurch2; tilt -= 0.7 * bump(u, 0.43, 0.58); }
      if (h.i === 2) { x += key(u, [[0.44, 0], [0.48, -0.15], [0.57, 0.75], [0.62, 0.66], [0.66, 0]]); y -= 0.2 * bump(u, 0.52, 0.66); tilt -= 0.7 * bump(u, 0.5, 0.66); }
      return [x, y, tilt];
    };
    const joints = [], spots = [];
    for (const h of hoops) { const [x, y, t] = place3(h); spots[h.i] = [x, y, t]; joints[h.i] = [X0 - 0.12 + 0.3 * (x - X0 - 0.34) * 0.4 - 0.1 * lurch * (h.i === 1), y - 0.02, -0.14]; }
    const base = [X0 - 0.1, 0.12, -0.1];
    const [fk, k2, a2, k1, a1, k0, a0] = build;
    size(foot, fk);
    const stretch = (o, from, to, k) => { place(o, from, L3(from, to, max(0.001, k))); o.visible = k > 0.012; o.scale.x = o.scale.z = max(0.001, min(1, k * 3)); };
    stretch(segs[2], base, joints[2], k2); stretch(segs[1], joints[2], joints[1], k1); stretch(segs[0], joints[1], joints[0], k0);
    hoops.forEach((h) => { const [x, y, t] = spots[h.i], k = [a0, a1, a2][h.i], j = joints[h.i];
      size(h.joint, min(1, k * 4)); h.joint.position.set(...j);
      h.h.position.set(...L3(j, [x, y, 0.06], k)); h.h.rotation.z = t; size(h.h, k);
      stretch(h.arm, j, [x - 0.31 * cos(t), y - 0.31 * sin(t), 0.06], k); });
    const lx = joints[0][0] + 0.06 * sin(TAU * u * 5), ly = 2.04 - 0.12 * bump(u, 0.36, 0.64);
    const lampAt = L3(joints[0], [lx - 0.14, ly, -0.12], a0); stretch(lampStem, joints[0], [lx - 0.14, ly, -0.12], a0); lamp.position.set(...lampAt); size(lamp, a0);
    const b = balls[0].position, dx = b.x - lampAt[0], dy = b.y - lampAt[1], n = Math.hypot(dx, dy) || 1;
    pup.position.set(lampAt[0] + 0.1 * a0 * dx / n, lampAt[1] + 0.1 * a0 * dy / n, lampAt[2] + 0.11 * a0);
    size(pup, a0);
  } };
}
sketch('arch-tumble-kernel-arch--sign', nets, 1.3, 1.13, 0, 8);

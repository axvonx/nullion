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

// ---- sheep and tortoise parts, from a5 and a10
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
const SKIN = '#8cc25a', SKIN2 = '#5f9143', CHEEK = '#f2c83a', GOLD = '#f4c542';
// a rod whose two ends can be moved every frame: limbs, necks and stalks stay joined
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = max(0.02, d.length()); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); }; }
// four legs whose feet stay where they were put down: `dist` is how far the body has travelled over the floor
function crawl(B, hx, hz, hy, r = 0.11, foot = SKIN2) {
  const Q = [[-hx, hz, 0], [hx, hz, 0.25], [-hx, -hz, 0.5], [hx, -hz, 0.75]].map(([x, z, off]) => ({ x, z, off, rod: limb(B, SKIN, r), pad: ball(B, foot, r * 1.1, x, 0.07, z, 1.2, 0.6, 1) }));
  return (dist, stride, moving = 1, tuck = 0) => { const duty = 0.75, A = stride * duty / 2; Q.forEach((l) => {
    const q = frac(dist / stride + l.off); let dx, ly = 0; if (q < duty) dx = A * (1 - 2 * q / duty); else { const w = (q - duty) / (1 - duty); dx = A * (2 * S(0, 1, w) - 1); ly = 0.1 * sin(PI * w) * moving; }
    const f = [L(l.x + dx, l.x * 0.7, tuck), L(0.07 + ly - B.position.y, hy + 0.04, tuck), l.z * L(1.1, 0.7, tuck)];
    l.rod([l.x * L(1, 0.7, tuck), hy, l.z * L(1, 0.7, tuck)], f); l.pad.position.set(f[0] + 0.04, f[1], f[2]); }); };
}
function tFace(p, k = 1) { // head centred on (0,0,0), looking +x
  const H = grp(p); H.scale.setScalar(k); ball(H, SKIN, 0.2, 0, 0, 0, 1.25, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.1, 0.09, s * 0.15); ball(e, PALE, 0.095, 0, 0, 0); ball(e, INK, 0.058, 0.07, -0.005, s * 0.04); bx(H, SKIN2, 0.19, 0.05, 0.12, 0.12, 0.18, s * 0.16).rotation.z = -0.12; ball(H, CHEEK, 0.07, 0.02, -0.06, s * 0.17, 1.4, 0.8, 0.6); return e; });
  rod(H, INK, [0.2, -0.07, -0.1], [0.2, -0.07, 0.1], 0.014);
  H.userData.blink = (b) => eyes.forEach((e) => { e.scale.y = 1 - 0.88 * b; });
  return H;
}
function dome(p, c1, c2, r = 0.55) { const s = grp(p); add(s, new THREE.SphereGeometry(r, 18, 10, 0, TAU, 0, PI / 2), c1).scale.set(1.15, 0.95, 0.9); const rim = add(s, new THREE.TorusGeometry(r, 0.06, 6, 24), c2); rim.rotation.x = PI / 2; rim.scale.set(1.15, 0.9, 1); ball(s, c1, r * 0.9, 0, 0, 0, 1.15, 0.14, 0.9);
  for (const [a, b] of [[0, 0], [0.85, 0.3], [-0.85, 0.3], [0, 0.82], [0, -0.82], [1.9, 0.7], [-1.9, 0.7]]) { const x = r * 1.15 * sin(a) * cos(b ? 0.5 : 0) * (b ? 0.8 : 0), z = r * 0.9 * cos(a) * (b ? 0.78 : 0), y = r * 0.95 * Math.sqrt(max(0, 1 - (x / (r * 1.15)) ** 2 - (z / (r * 0.9)) ** 2)); ball(s, c2, 0.13, x, y, z, 1.1, 0.45, 1.1); }
  return s; }

// 1. The long sofa: one narrow doorway; the sofa takes for ever to squeeze through, three toys are stuck behind it, then they are through in a blink.
function sofa() {
  const { G, R } = stage(0.2), P = '#9c3f86', P2 = '#c45aa8', W = '#e6c079', K = 0.82, WALL = '#aeb8cc';
  for (const z of [-0.43, 0.43]) bx(R, WALL, 0.16, 0.9, 0.16, 0, 0.45, z); bx(R, WALL, 0.2, 0.15, 1.06, 0, 0.96, 0);
  const S0 = free(grp(R)), body = grp(S0);
  bx(body, P, 0.98, 0.2, 0.62, 0, 0.34, 0); bx(body, P, 0.98, 0.46, 0.14, 0, 0.62, -0.24);
  for (const x of [-0.235, 0.235]) bx(body, P2, 0.44, 0.13, 0.46, x, 0.49, 0.05);
  for (const k of [-1, 1]) { const a = grp(body, k * 0.49, 0.42, 0); bx(a, P, 0.16, 0.26, 0.64, 0, 0.02, 0); add(a, new THREE.CylinderGeometry(0.12, 0.12, 0.66, 14), P2, k * 0.02, 0.17, 0).rotation.x = PI / 2; }
  const eyes = [-1, 1].map((k) => eye(body, k * 0.19, 0.9, -0.2, 0.15, 0, 1));
  const legs = [-0.42, -0.14, 0.14, 0.42].flatMap((x, i) => [-0.22, 0.22].map((z, j) => ({ x, z, ph: (i + j) % 2 ? 0.5 : 0, leg: link(S0, W, 0.05), foot: ball(S0, W, 0.075, 0, 0, 0, 1.2, 0.7, 1.1) })));
  const toys = ['#ffd21e', '#4fd0f0', '#ff8a4a'].map((c, i) => { const g = free(grp(R)), b = grp(g); bx(b, c, 0.27, 0.27, 0.25, 0, 0, 0); const es = [-1, 1].map((k) => eye(b, k * 0.068, 0.035, 0.135, 0.06, 0, 1)); rod(b, '#e8eef8', [0, 0.12, 0], [0, 0.2, 0], 0.026); const kk = grp(b, 0, 0.215, 0); for (const k of [-1, 1]) add(kk, new THREE.TorusGeometry(0.056, 0.024, 6, 12), '#e8eef8', k * 0.066, 0, 0); return { g, b, es, kk, i }; });
  const X = 0.68, BACK = -0.5, gap = (r) => 0.68 + 0.29 * r; // how far toy r stands from the middle of the sofa
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half, dir = half ? -1 : 1;
    // into line, heave by heave through the doorway, aside
    const T = min(1, max(0, (h - 0.08) / 0.58)), heave = T - 0.7 * sin(TAU * T * 5) / (TAU * 5), a = L(-X, X, heave), inside = S(0.62, 0.42, Math.abs(a));
    const z = BACK * (1 - S(0, 0.08, h) + S(0.66, 0.74, h)), pull = max(0, -cos(TAU * T * 5)) * (T > 0 && T < 1 ? 1 : 0), side = bump(h, 0, 0.08) + bump(h, 0.66, 0.74), go = T > 0 && T < 1 ? 1 : 0;
    S0.position.set(a * dir, 0, z); S0.scale.set(K * (1 + 0.05 * pull), K * (1 - 0.17 * inside), K); body.position.y = 0.03 * side; body.rotation.z = -dir * 0.03 * pull;
    for (const l of legs) { const f = tread(a / K, 0.26, l.ph), ft = [l.x + f.x * dir * go, 0.053 + 0.1 * (f.y * go + (l.ph ? side : 0)), l.z]; place(l.leg, [l.x, 0.3, l.z], ft); l.foot.position.set(...ft); }
    const effort = env(h, 0.12, 0.18, 0.62, 0.67), turn = L(-dir, dir, S(0, 0.06, h));
    eyes.forEach((e) => { e.q.position.set(0.075 * turn, -0.01, 0.088); e.shut(max(effort * (0.3 + 0.35 * pull), bump(h, 0.78, 0.82))); });
    toys.forEach((q) => {
      const r = half ? 2 - q.i : q.i, fly = S(0.735 + 0.04 * r, 0.9 + 0.04 * r, h), fast = sin(PI * fly);
      const wait = env(h, 0.05, 0.09, 0.66, 0.7), jump = wait * Math.abs(sin(TAU * (h * 6 + r * 0.17)));
      // each keeps right behind the one before it, as far as the tail of the sofa lets it
      const from = -X - gap(r) + 1.02 * heave;
      q.g.position.set(dir * L(from, X + gap(2 - r), fly), 0.14 + 0.07 * jump, 0);
      q.b.scale.set(1 + 0.35 * fast - 0.05 * jump, 1 - 0.16 * fast + 0.07 * jump, 1); q.b.rotation.z = -dir * 0.1 * fast; q.kk.rotation.y = TAU * u * 10;
      q.es.forEach((e) => { e.q.position.set(0.026 * turn, 0.012 * wait, 0.036); e.shut(bump(h, 0.3 + 0.1 * r, 0.34 + 0.1 * r)); });
    });
  } };
}
sketch('sch-sofa-kernel-sched--rev', sofa, 1.66, 0.56, 0, 7);

// 2. The stuck pair: locked for half the loop; the blue one is struck out from outside, and only then does the lock open.
function tongs() {
  const { G, R } = stage(0.35);
  const make = (dir, col, col2) => {
    const g = free(grp(R));
    const legs = [-1, 1].map((k) => ({ k, leg: link(g, col, 0.08), foot: ball(g, col2, 0.11, 0, 0, 0, 1.3, 0.7, 1.1) }));
    const piv = grp(g); add(piv, new THREE.CylinderGeometry(0.23, 0.23, 0.2, 20), col2).rotation.x = PI / 2;
    const white = ball(piv, PALE, 0.17, 0, 0, 0.09, 1, 1, 0.5), pup = ball(piv, INK, 0.085, 0, 0, 0.19, 1, 1, 0.5);
    const arms = [0, 1].map(() => ({ a: link(g, col, 0.08), b: link(g, col, 0.07), el: ball(g, col, 0.1, 0, 0, 0), claw: [-1, 1].map((k) => ({ k, p: link(g, col2, 0.045), q: link(g, col2, 0.04) })), wrist: ball(g, col2, 0.09, 0, 0, 0) }));
    return { g, dir, legs, piv, pup, white, arms };
  };
  const A = make(1, '#ff7a3a', '#ffc08a'), B = make(-1, '#35b6ff', '#a5e2ff');
  const red = free(ball(R, '#ff3355', 0.18, 0, 0, 0)), gold = free(ball(R, '#ffe23a', 0.18, 0, 0, 0));
  const pose = (T, x, y, lean, hands, grips, look, blink) => {
    const P = [x - lean * T.dir, 0.68 + y, 0];
    T.piv.position.set(...P);
    for (const l of T.legs) { const foot = [x + l.k * 0.27, 0.07 + max(0, y), l.k * 0.08]; place(l.leg, [P[0] - l.k * 0.06, P[1], P[2]], foot); l.foot.position.set(...foot); }
    T.pup.position.set(look[0] * 0.08, look[1] * 0.08, 0.18); T.white.scale.y = 1 - 0.9 * blink; T.pup.scale.y = 1 - 0.9 * blink;
    T.arms.forEach((arm, i) => {
      const H = hands[i], z = (i ? -0.04 : 0.1) * T.dir + 0.06;
      const e = [(P[0] + H[0]) / 2 - T.dir * 0.12 * (i ? 0.3 : 1), (P[1] + H[1]) / 2 + (i ? 0.3 : -0.06), z];
      const d = [H[0] - e[0], H[1] - e[1]], n = Math.hypot(...d) || 1, ux = d[0] / n, uy = d[1] / n;
      const Wr = [H[0] - ux * 0.22, H[1] - uy * 0.22, z];
      place(arm.a, P, e); arm.el.position.set(...e); place(arm.b, e, Wr); arm.wrist.position.set(...Wr);
      for (const c of arm.claw) { const open = L(0.29, 0.2, grips[i]); const mm = [H[0] - ux * 0.08 - uy * c.k * open, H[1] - uy * 0.08 + ux * c.k * open, z]; const t = [H[0] + ux * 0.13 - uy * c.k * open * 0.55, H[1] + uy * 0.13 + ux * c.k * open * 0.55, z]; place(c.p, Wr, mm); place(c.q, mm, t); }
    });
  };
  const PL = badge(G), pad = lock(PL.k, '#ffd23e', 1), KILL = badge(G); cross(KILL.k, '#ff3d3d', 1);
  const cloud = flatg(R, 0.8, 0.95, 0.3), puffs = [[0, 0, 0.34], [-0.34, -0.1, 0.24], [0.34, -0.12, 0.25], [-0.2, 0.26, 0.25], [0.2, 0.28, 0.23]].map(([x, y, q], i) => { const g = free(grp(cloud)); ball(g, i % 2 ? '#dfe6f2' : '#ffffff', q, 0, 0, 0); return { g, x, y, i }; });
  return { G, tick(u) {
    const shutting = S(0.25, 0.28, u), opening = S(0.72, 0.75, u), fallAway = S(0.75, 0.81, u);
    const open = max(1 - shutting, opening), a = -0.75 * open, sk = pad.userData.shackle;
    sk.rotation.z = a; sk.position.x = 0.21 - (0.21 * cos(a) - 0.1 * sin(a)); sk.position.y = 0.035 + 0.06 * open - (0.21 * sin(a) + 0.1 * cos(a));
    PL.k.rotation.z = 0.12 * sin(TAU * u * 24) * (env(u, 0.32, 0.34, 0.37, 0.4) + env(u, 0.46, 0.48, 0.51, 0.54)) - 0.5 * fallAway;
    at(PL, R, [0.35 * fallAway, 2.02 - 0.25 * fallAway * fallAway, 0.15], 0.66 * pop(0.22, 0.81, u, 0.04));
    at(KILL, R, [0.86, 0.85, 0.5], 1.15 * pop(0.63, 0.715, u, 0.03));
    const pk = min(1, max(0, (u - 0.68) / 0.15)); puffs.forEach((q) => { const e = 1 - (1 - pk) ** 3; q.g.position.set(q.x * (0.5 + 0.6 * e), q.y * (0.5 + 0.6 * e) + 0.25 * pk, 0); size(q.g, S(0, 0.16, pk) * (1 - S(0.45 + 0.04 * q.i, 0.84 + 0.04 * q.i, pk))); });
    const kB = u < 0.5 ? 1 : u < 0.76 ? 1 - S(0.68, 0.705, u) : S(0.83, 0.88, u) * (1 + 0.15 * bump(u, 0.85, 0.9));
    const xA = key(u, [[0, 1.05], [0.02, 1.05], [0.11, 0.78], [0.86, 0.78], [0.94, 1.05], [1, 1.05]]), xB = u < 0.76 ? key(u, [[0, 1.05], [0.02, 1.05], [0.11, 0.78], [1, 0.78]]) : 1.05;
    B.g.position.set(xB * (1 - kB), 0.6 * (1 - kB), 0); B.g.scale.setScalar(max(0.001, kB)); B.g.visible = kB > 0.03;
    const reach = S(0.1, 0.17, u), pull = S(0.18, 0.24, u), end = S(0.71, 0.77, u);
    // two hard tugs while the lock holds
    const tug = (env(u, 0.31, 0.34, 0.37, 0.41) + env(u, 0.45, 0.48, 0.51, 0.55)), shake = tug * sin(TAU * u * 28) * 0.025;
    const win = env(u, 0.73, 0.78, 0.86, 0.91), toss = S(0.88, 0.955, u);
    const breathe = 0.02 * sin(TAU * u * 6) * (1 - S(0.2, 0.25, u) * (1 - S(0.9, 1, u))), walk = env(u, 0.02, 0.04, 0.09, 0.11) + env(u, 0.86, 0.88, 0.92, 0.94), st = 0.07 * walk * Math.abs(sin(TAU * u * 22));
    const rA = reach * (1 - S(0.87, 0.94, u));
    const redAt = [L(-xA + 0.3, -0.02, rA) + shake, L(1.5, 1.45, rA) + breathe + st, 0.12];
    const start = [xB - 0.3, 1.5 + breathe, 0.12], held = [L(xB - 0.3, 0.02, reach) + shake, L(1.5, 0.82, reach) + breathe + st, 0.12];
    const r2 = L3(redAt, [-0.95, 1.82 + 0.07 * sin(TAU * u * 18), 0.12], win), gA = L3(held, [-0.38, 1.62 + 0.07 * sin(TAU * u * 18 + 2), 0.12], end);
    const g2 = u < 0.6 ? held : L3(gA, [0.75, 1.5 + breathe, 0.12], toss); if (u > 0.6) g2[1] += 0.4 * sin(PI * toss);
    red.position.set(...r2); gold.position.set(...g2);
    const rest = [-xA + 0.35, 0.85 + breathe, 0.12], grab = u < 0.6 ? L3(rest, [g2[0] - 0.12, g2[1], 0.12], reach) : L3([gA[0] - 0.12, gA[1], 0.12], rest, S(0.9, 0.97, u));
    pose(A, -xA, st, 0.17 * pull * (1 - end) + 0.05 * tug, [r2, grab], [1, u < 0.5 ? S(0.17, 0.2, u) : 1 - S(0.88, 0.9, u)], [1, key(u, [[0, 0], [0.2, 0], [0.28, 0.3], [0.6, 0], [0.7, 0], [0.76, 0.8], [0.86, 0.8], [0.92, 0], [1, 0]])], max(bump(u, 0.415, 0.445), bump(u, 0.58, 0.61), bump(u, 0.7, 0.725)));
    const fresh = u > 0.76, bLow = fresh ? [xB - 0.35, 0.85 + breathe, 0.12] : L3([xB - 0.35, 0.85 + breathe, 0.12], [r2[0] + 0.12, r2[1], 0.12], reach);
    pose(B, xB, fresh ? 0 : st, fresh ? 0 : 0.17 * pull + 0.05 * tug, [bLow, fresh ? start : held], [fresh ? 0 : S(0.17, 0.2, u), fresh ? S(0.94, 0.965, u) : 1], [-1, fresh ? 0.3 * (1 - S(0.94, 0.99, u)) : 0], max(bump(u, 0.43, 0.46), bump(u, 0.55, 0.58)));
  } };
}
sketch('sch-tongs-kernel-sched--rev', tongs, 1.42, 1.12, 0, 7);

// 3. Thundering herd: one tuft, five runners; the first swallows it whole, the other four find bare ground and trudge home.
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
sketch('sheep-kernel-sched--rev', sheep, 1.55, 0.35, 0, 7);

// 4. The tortoise with the key; the bird that waits for it lends the crown, and gets it back with the key.
function tortoise() {
  const { G, R } = stage(0.25), K = 0.7, RED = '#e8563f';
  const B = free(grp(R)); B.scale.setScalar(K); const legs = crawl(B, 0.36, 0.3, 0.32); dome(B, '#8a5a34', '#c9914e').position.y = 0.3;
  const neck = limb(B, SKIN, 0.12), H = tFace(B); ball(B, SKIN, 0.08, -0.66, 0.3, 0, 1.6, 0.8, 0.8);
  const ky = free(grp(R)); add(ky, new THREE.TorusGeometry(0.12, 0.042, 8, 18), GOLD, 0.02, 0, 0); rod(ky, GOLD, [0.13, 0, 0], [0.46, 0, 0], 0.042); bx(ky, GOLD, 0.06, 0.15, 0.07, 0.43, -0.08, 0); bx(ky, GOLD, 0.06, 0.1, 0.07, 0.32, -0.06, 0);
  ky.scale.setScalar(0.85); const Bd = free(grp(R, 1.3, 0, 0)), rb = grp(Bd); ball(rb, RED, 0.26, 0, 0.5, 0, 1.05, 1, 0.95); ball(rb, '#ffd1a8', 0.185, 0.09, 0.44, 0, 0.9, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(rb, 0.19, 0.6, s * 0.11); ball(e, PALE, 0.095, 0, 0, 0); ball(e, INK, 0.058, 0.065, 0, s * 0.015); ball(rb, '#b83a2c', 0.14, -0.08, 0.48, s * 0.23, 1.4, 0.8, 0.45); return e; });
  rod(rb, GOLD, [0.22, 0.51, 0], [0.42, 0.48, 0], 0.07, 0.015); rod(rb, '#b83a2c', [-0.2, 0.54, 0], [-0.42, 0.68, 0], 0.08, 0.03);
  const rl = [-1, 1].map((s) => ({ s, l: limb(Bd, '#d9a441', 0.038), f: ball(Bd, '#d9a441', 0.065, 0, 0, 0, 1.6, 0.5, 1) }));
  const crown = free(grp(R)); add(crown, new THREE.CylinderGeometry(0.2, 0.18, 0.13, 14, 1, true), GOLD); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(crown, GOLD, [0.19 * cos(a), 0.04, 0.19 * sin(a)], [0.22 * cos(a), 0.26, 0.22 * sin(a)], 0.055, 0.012); } ball(crown, '#e0455f', 0.05, 0, 0, 0.19);
  const streak = free(grp(R)); for (const [y, x] of [[0.16, 0], [0.36, 0.1], [0.56, -0.02]]) bx(streak, '#ffffff', 0.34, 0.045, 0.03, x, y, 0.3);
  const X0 = -0.66, X1 = -0.57, X2 = -0.16;
  return { G, tick(u) {
    const tx = key(u, [[0, X0], [0.17, X1], [0.21, X1], [0.3, X2], [0.62, X2], [0.96, X0], [1, X0]]), back = S(0.58, 0.64, u) - S(0.955, 1, u), turn = PI * (S(0.58, 0.64, u) + S(0.955, 1, u)), fast = env(u, 0.21, 0.235, 0.275, 0.3);
    const trudge = max(env(u, 0, 0.02, 0.15, 0.17), env(u, 0.63, 0.66, 0.92, 0.95), fast, bump(u, 0.57, 0.65), bump(u, 0.945, 1));
    B.position.set(tx, 0.06 * fast * Math.abs(sin(u * TAU * 26)), 0); B.rotation.y = turn; B.rotation.z = -0.08 * fast;
    legs(u < 0.6 ? (tx - X0) / K : (X2 - tx) / K + 0.03 * sin(u * 200) * 0, 0.3, min(1, trudge * 2));
    const hx = 0.78 + 0.07 * fast, hy = 0.5 + 0.02 * sin(u * TAU * 7) + 0.08 * bump(u, 0.17, 0.23); H.position.set(hx, hy, 0); neck([0.4, 0.42, 0], [hx - 0.04, hy, 0]); H.userData.blink(max(bump(u, 0.05, 0.08), bump(u, 0.45, 0.48), bump(u, 0.76, 0.79)) + 0.35 * (1 - S(0.17, 0.2, u) + S(0.6, 0.64, u)) * (u < 0.98 ? 1 : 1));
    const c = cos(turn), s = -sin(turn), mouth = [tx + (hx + 0.3) * K * c, hy * K - 0.05, (hx + 0.3) * K * s];
    // the bird: taps its foot, throws the crown, watches, hops for joy, throws the key back
    const joy = hop(u, 0.42, 0.47) + hop(u, 0.48, 0.53), duck = bump(u, 0.08, 0.13) + bump(u, 0.535, 0.57), tap = env(u, 0, 0.01, 0.07, 0.09) + env(u, 0.7, 0.72, 0.96, 1);
    Bd.rotation.y = PI + 0.8; Bd.position.y = 0.2 * joy; rb.scale.set(1 + 0.08 * duck, 1 - 0.14 * duck, 1); rb.rotation.z = 0.15 * (bump(u, 0.11, 0.17) + bump(u, 0.56, 0.61));
    rl.forEach(({ s: q, l, f }) => { const y = 0.03 + (q > 0 ? 0.07 * tap * max(0, sin(TAU * u * 14)) : 0); l([0, 0.3, q * 0.1], [0.02, y, q * 0.12]); f.position.set(0.05, y, q * 0.12); });
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * max(bump(u, 0.24, 0.27), bump(u, 0.82, 0.85), 0.8 * env(u, 0.42, 0.43, 0.52, 0.535)); });
    const beak = [1.3 - 0.42 * cos(0.8), 0.44 + Bd.position.y - 0.05 * duck, 0.42 * sin(0.8)], kb = env(u, 0.32, 0.38, 0.56, 0.62);
    const p = L3(mouth, [beak[0], beak[1], beak[2]], kb); p[1] += 0.12 * bump(u, 0.31, 0.39) + 0.25 * bump(u, 0.55, 0.63); ky.position.set(...p); ky.rotation.set(0, turn * (1 - kb), -PI / 2 * kb);
    const give = S(0.12, 0.2, u), take = S(0.34, 0.42, u), kc = give * (1 - take), onBird = [1.27, 0.78 * (1 - 0.14 * duck) + Bd.position.y, 0.02], onHead = [tx + (hx - 0.02) * K * c, (hy + 0.27) * K + B.position.y, 0];
    const q = L3(onBird, onHead, kc); q[1] += 0.75 * bump(u, 0.115, 0.205) + 0.3 * bump(u, 0.335, 0.425); crown.position.set(...q); crown.scale.setScalar(1 - 0.18 * kc); crown.rotation.y = TAU * (give + take); crown.rotation.z = -0.1 * fast;
    streak.position.set(tx - 0.86, 0, 0.1); size(streak, fast);
  } };
}
sketch('tortoise-kernel-sched--rev', tortoise, 1.48, 0.74, 0, 7);

// 5. The key keeper: whoever wears the key stands still and beams; the other two whirl on the spot until their turn.
function tops() {
  const { G: Root, R: G } = stage(), GO = '#ffd24a', HOME = [[-0.95, -0.1], [0, 0.35], [0.95, -0.1]];
  const each = [0, 1, 2].map((i) => {
    const T = free(grp(G)), W = grp(T), Sp = grp(W);
    for (let n = 0; n < 6; n++) add(Sp, new THREE.CylinderGeometry(0.4, 0.03, 0.56, 5, 1, false, n * PI / 3, PI / 3), n % 2 ? GO : '#e8466a', 0, 0.28, 0);
    add(Sp, new THREE.CylinderGeometry(0.43, 0.43, 0.09, 24), '#2744c4', 0, 0.6, 0);
    for (let n = 0; n < 6; n++) add(Sp, new THREE.CylinderGeometry(0.12, 0.36, 0.14, 4, 1, false, n * PI / 3, PI / 3), n % 2 ? '#e8466a' : '#fff0d0', 0, 0.715, 0);
    rod(Sp, '#c9ced8', [0, 0.74, 0], [0, 0.9, 0], 0.05);
    // the face turns with the body: that is how you see it spin
    const eyes = [-1, 1].map((k) => eye(Sp, k * 0.14, 0.56, 0.42, 0.115, 0, 1)), smile = free(add(Sp, new THREE.TorusGeometry(0.1, 0.026, 6, 14, PI), INK, 0, 0.4, 0.33)); smile.rotation.z = PI; 
    const whirl = free(grp(T)); for (const [r, y, o] of [[0.54, 0.8, 0], [0.42, 0.3, 0.5]]) for (const k of [0, 1]) { const q = add(whirl, new THREE.TorusGeometry(r, 0.034, 6, 20, TAU * 0.3), '#bfeaff', 0, y, 0); q.rotation.set(PI / 2, 0, k * PI + o * PI); }
    return { T, W, Sp, eyes, smile, i, whirl };
  });
  const ky = free(grp(G)); add(ky, new THREE.TorusGeometry(0.2, 0.07, 8, 24), GO, 0, 0.58, 0); rod(ky, GO, [0, 0, 0], [0, 0.4, 0], 0.065); for (const [y, w] of [[0.09, 0.22], [0.22, 0.15]]) bx(ky, GO, w, 0.08, 0.08, w / 2, y, 0);
  return { G: Root, tick(u) {
    const v = (u * 3) % 3, turn = floor(v) % 3, s = v - floor(v), jump = S(0.78, 0.97, s); // each keeps the key for a third of the loop
    each.forEach((q) => {
      // w: how far this one is through its own round: 0..1 it has the key, 1..3 it waits
      const w = (v - q.i + 3) % 3, spin = w < 0.84 ? 0 : S(0.84, 1.15, w) * (1 - S(2.72, 2.98, w)), has = 1 - spin;
      const r = min(1, max(0, (w - 0.84) / 2.14)), e = 0.09, ang = r < e ? r * r / (2 * e) : r > 1 - e ? 1 - e - (1 - r) ** 2 / (2 * e) : r - e / 2; // even turning with soft ends
      q.Sp.rotation.y = TAU * 8 * ang / (1 - e);
      const land = w > 2.9 ? bump(w - 3, -0.06, 0.12) : bump(w, -0.06, 0.12);
      q.T.position.set(HOME[q.i][0] + 0.05 * sin(TAU * 4 * u + q.i) * spin, 0, HOME[q.i][1]);
      q.W.rotation.z = 0.1 * sin(TAU * 9 * u + q.i * 2) * spin; q.W.rotation.x = 0.08 * cos(TAU * 9 * u + q.i * 2) * spin; q.W.scale.set(1 + 0.08 * land, 1 - 0.14 * land, 1 + 0.08 * land);
      q.whirl.rotation.y = TAU * 14 * u + q.i; show(q.whirl, spin);
      size(q.smile, S(0.5, 1, has)); q.eyes.forEach((y) => { y.q.position.set(0, 0.02 * has, 0.07); y.shut(0.9 * (w < 0.5 ? bump(w, 0.28, 0.4) : 0)); });
    });
    const a = each[turn].T.position, b = each[(turn + 1) % 3].T.position, sq = 1 - 0.14 * bump(s, -0.06, 0.12);
    const p = L3([a.x, 0.87 * sq, a.z], [b.x, 0.87, b.z], jump); p[1] += 0.55 * sin(PI * jump); ky.position.set(...p); ky.rotation.z = -TAU * jump;
  } };
}
sketch('b6-r1-key-ring-1--rev', tops, 1.4, 0.92, 0, 7);

// 6. The fair jug: it always pours into whichever glass has the least, until all three stand level.
function jug() {
  const { G, R } = stage(), WATER = '#58c8ff', CLAY = '#f3ead6', BAND = '#7d8bd8', GX = [-0.4, 0.2, 0.8], TOP = 0.66;
  const glasses = ['#ff5468', '#ffd23a', '#4a7dff'].map((c, i) => {
    const g = free(grp(R, GX[i], 0, 0)), b = grp(g); add(b, new THREE.CylinderGeometry(0.22, 0.24, 0.2, 24), c, 0, 0.1, 0);
    add(b, new THREE.CylinderGeometry(0.235, 0.205, TOP - 0.2, 24, 1, true, PI / 2, PI), '#3c4666', 0, (TOP + 0.2) / 2, 0); add(b, new THREE.TorusGeometry(0.235, 0.026, 8, 28), c, 0, TOP, 0).rotation.x = PI / 2;
    const w = add(b, new THREE.CylinderGeometry(0.2, 0.2, 1, 24), WATER), lidw = add(b, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 24), '#b8ecff'), es = [-1, 1].map((k) => eye(b, k * 0.075, 0.11, 0.21, 0.055, 0, 1));
    return { b, w, lidw, es, i };
  });
  const J = free(grp(R)), T = grp(J); ball(T, CLAY, 0.3, 0, 0, 0, 1, 0.95, 0.9); add(T, new THREE.CylinderGeometry(0.2, 0.17, 0.24, 20), CLAY, 0, 0.34, 0); add(T, new THREE.TorusGeometry(0.2, 0.03, 8, 24), BAND, 0, 0.46, 0).rotation.x = PI / 2; add(T, new THREE.CylinderGeometry(0.17, 0.17, 0.02, 20), WATER, 0, 0.42, 0);
  rod(T, CLAY, [0.12, 0.36, 0], [0.3, 0.47, 0], 0.09, 0.05); const hd = add(T, new THREE.TorusGeometry(0.15, 0.04, 8, 18, PI * 1.1), BAND, -0.22, 0.22, 0); hd.rotation.z = PI * 0.42;
  const eyes = [-1, 1].map((k) => eye(T, k * 0.11 + 0.03, 0.06, 0.25, 0.095, 0, 1)), legs = [-1, 1].map((k) => ({ k, l: link(J, BAND, 0.045), f: ball(J, BAND, 0.07, 0, 0, 0, 1.3, 0.6, 1.1) })), stream = free(link(R, WATER, 0.045));
  const A = [0.4, 0.05, 0.19], M = 0.4, POUR = [[0.1, 0.25, 1], [0.37, 0.51, 2], [0.62, 0.75, 1]], BY = 1.17, xs = [GX[1] - 0.52, GX[2] - 0.52];
  return { G, tick(u) {
    const drink = S(0.88, 0.97, u), lv = [M, key(u, [[0.12, A[1]], [0.24, 0.25], [0.64, 0.25], [0.74, M]]), key(u, [[0.39, A[2]], [0.5, M]])].map((v, i) => L(v, A[i], drink));
    glasses.forEach((g) => { const v = lv[g.i], sw = bump(u, 0.86, 0.98); g.w.scale.y = v; g.w.position.y = 0.2 + v / 2; g.lidw.position.y = 0.2 + v; g.b.scale.set(1 + 0.07 * sw, 1 - 0.08 * sw, 1 + 0.07 * sw); g.es.forEach((e) => { e.q.position.set(0, 0.022, 0.032); e.shut(max(sw, bump(u, 0.3 + g.i * 0.13, 0.33 + g.i * 0.13))); }); });
    const x = key(u, [[0, xs[0]], [0.27, xs[0]], [0.36, xs[1]], [0.52, xs[1]], [0.61, xs[0]], [1, xs[0]]]), walk = env(u, 0.27, 0.285, 0.345, 0.36) + env(u, 0.52, 0.535, 0.595, 0.61);
    const tilt = POUR.reduce((v, [a, b]) => v + env(u, a - 0.02, a + 0.025, b - 0.01, b + 0.03), 0), joy = hop(u, 0.785, 0.825) + hop(u, 0.83, 0.87);
    T.position.set(x, BY + 0.03 * walk * Math.abs(sin(TAU * u * 22)) + 0.12 * joy, 0); T.rotation.z = -0.95 * tilt + 0.05 * walk * sin(TAU * u * 22);
    legs.forEach((q) => { const f = tread(x, 0.32, q.k > 0 ? 0.5 : 0), ft = [x + q.k * 0.13 + f.x * walk, 0.05 + 0.1 * f.y * walk + 0.12 * joy, -0.44]; place(q.l, [x + q.k * 0.1, T.position.y - 0.2, -0.16], ft); q.f.position.set(...ft); });
    const c = cos(T.rotation.z), s = sin(T.rotation.z), tip = [x + 0.31 * c - 0.46 * s, T.position.y + 0.31 * s + 0.46 * c, 0];
    const pr = POUR.find(([a, b]) => u > a && u < b + 0.02); stream.visible = !!pr;
    if (pr) { const [a, b, g] = pr, y0 = 0.2 + lv[g], head = L(tip[1], y0, S(a, a + 0.02, u)), tail = L(tip[1], y0, S(b, b + 0.02, u)); place(stream, [tip[0], min(tail, head + 0.8) + 0.001, 0], [tip[0], head, 0]); }
    // it looks along the row before each choice
    const lk = key(u, [[0, -0.2], [0.03, -1], [0.07, 1], [0.1, 0.8], [0.25, 0.8], [0.29, 1], [0.36, 0.7], [0.52, 0.7], [0.55, -1], [0.61, 0.6], [0.76, 0.6], [0.8, 0], [0.9, 0], [1, -0.2]]);
    eyes.forEach((e) => { e.q.position.set(0.045 * lk, -0.035 * (1 - joy), 0.055); e.shut(max(0.85 * env(u, 0.78, 0.79, 0.86, 0.875), bump(u, 0.44, 0.47))); });
  } };
}
sketch('fair-jug-kernel-sched', jug, 1.18, 0.88, 0, 7);

// 7. The bookmark face: a spark wants the space; the blocks pile up out of its way and go back exactly as they were.
function mosaic() {
  const { G, R } = stage(), s = 0.38, g = 0.41, FX = 0.22, FY = 0.72, PX = -0.78;
  const COL = ['#ff5fa2', '#ff5fa2', '#ff5fa2', '#35d6c0', '#ffd23a', '#35d6c0', '#1c1f33', '#7fc8ff', '#1c1f33'];
  const HOME = [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]].map(([c, r]) => [FX + c * g, FY + r * g, 0]);
  const cubes = COL.map((c, i) => { const o = free(grp(R)); bx(o, c, s, s, s, 0, 0, 0); const e = i === 6 || i === 8; if (e) ball(o, '#ffffff', 0.11, 0, -0.01, s / 2 + 0.01, 1, 1, 0.5); const pup = e ? ball(o, INK, 0.055, 0, -0.01, s / 2 + 0.05, 1, 1, 0.6) : null, lid = e ? bx(o, '#7fc8ff', s + 0.02, 0.22, 0.09, 0, 0.14, s / 2 + 0.045) : null; return { o, lid, pup, i }; });
  const Z = spark(R);
  return { G, tick(u) {
    const blink = key(u, [[0, 0], [0.1, 0], [0.15, 0.55], [0.85, 0.55], [0.9, 1.08], [0.96, 0], [1, 0]]);
    cubes.forEach((c, i) => {
      const k = S(0.17 + i * 0.02, 0.24 + i * 0.02, u) * (1 - S(0.62 + (8 - i) * 0.02, 0.69 + (8 - i) * 0.02, u));
      const p = L3(HOME[i], [PX, 0.12 + i * 0.236, 0], k); p[1] += (i < 3 ? 0.2 : 0.1) * sin(PI * k); p[2] += 0.25 * sin(PI * k) * (i % 2 ? 0.4 : 1);
      c.o.position.set(...p); c.o.scale.set(1, L(1, 0.61, k), 1);
      if (c.lid) { const d = max(0.05, blink * 1.7); c.lid.scale.y = d; c.lid.position.y = s / 2 - 0.11 * d; c.lid.visible = blink > 0.04; c.pup.position.x = 0.045 * env(u, 0.05, 0.09, 0.9, 0.96); size(c.pup, 1 - S(0.7, 1.05, blink)); }
    });
    // in from the right, waits, one turn round the free space, out again
    const inn = S(0.03, 0.12, u), wait = env(u, 0.11, 0.14, 0.4, 0.43), a = TAU * S(0.44, 0.57, u), out = S(0.57, 0.65, u), into = S(0.39, 0.45, u);
    const cx = L(1.24, FX + 0.42, into), p = [cx + (1 - inn) * 0.2 - 0.42 * into * (1 - cos(a)) + out * 0.6, 1.56 - 0.4 * into + (1 - inn) * 0.5 + 0.42 * into * sin(a) + 0.05 * wait * sin(TAU * u * 14) + 0.75 * out, 0.1];
    Z.g.position.set(...p); Z.k.rotation.z = -TAU * 3 * u; show(Z.k, 1.1 * S(0.02, 0.08, u) * (1 - S(0.6, 0.65, u)) * (1 + 0.12 * sin(TAU * u * 21)));
  } };
}
sketch('arch-mosaic-kernel-arch--rev', mosaic, 1.38, 1.08, 0, 7);

// 8. The flip sign: 19, then 29 (one digit flipped, the other not yet: wrong), then 20.
function sign() {
  const { G, R } = stage(0.42);
  const FONT = { '1': ['0110', '0010', '0010', '0010', '0010', '0111'], '2': ['1110', '0001', '0001', '0110', '1000', '1111'], '9': ['0110', '1001', '1001', '0111', '0001', '0110'], '0': ['0110', '1001', '1001', '1001', '1001', '0110'] };
  const halfDigit = (p, n, top, c, z = 0.03) => { const g = grp(p, 0, 0, z), u = 0.115; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) if (FONT[n][r + (top ? 0 : 3)][k] === '1') bx(g, c, u + 0.004, u + 0.004, 0.02, (k - 1.5) * u, top ? (2.5 - r) * u : -(r + 0.5) * u, 0); return g; };
  const B = grp(R), h = 0.4, w = 0.6, BOARD = '#232838', WHITE = '#fff6dc';
  const frame = grp(B, 0, 1.14, 0);
  bx(frame, '#35d6c0', 1.41, 0.09, 0.2, 0, h + 0.05, 0); bx(frame, '#35d6c0', 1.41, 0.09, 0.2, 0, -h - 0.05, 0); for (const x of [-0.665, 0, 0.665]) bx(frame, '#35d6c0', 0.08, 0.84, 0.2, x, 0, 0);
  const cols = [-0.332, 0.332].map((x, i) => {
    const c = grp(frame, x, 0, 0), sides = [['1', '2'], ['9', '0']][i];
    const up = sides.map((n) => { const g = grp(c); bx(g, BOARD, w, h, 0.03, 0, h / 2, 0); halfDigit(g, n, true, WHITE); return g; });
    const dn = sides.map((n) => { const g = grp(c); bx(g, BOARD, w, h, 0.03, 0, -h / 2, 0); halfDigit(g, n, false, WHITE); return g; });
    const flap = grp(c, 0, 0, 0.06); bx(flap, '#3a415a', w - 0.03, h - 0.02, 0.025, 0, h / 2, 0);
    const front = sides.map((n) => halfDigit(flap, n, true, WHITE, 0.022)), rear = sides.map((n) => { const g = grp(flap); g.rotation.x = PI; halfDigit(g, n, false, WHITE, 0.022); return g; });
    return { up, dn, flap, front, rear, i };
  });
  const eyes = [-1, 1].map((s) => eye(frame, s * 0.22, h + 0.2, 0.02, 0.14, 0, 1));
  const posts = [-0.36, 0.36].map((x, i) => ({ x, i, a: link(B, '#b9c0cd', 0.06), b: link(B, '#b9c0cd', 0.06), k: ball(B, '#35d6c0', 0.1, 0, 0, 0), f: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.5, 1.3) }));
  const NO = badge(G), YES = badge(G); cross(NO.k, '#ff5a52', 1); tick(YES.k, '#6fdc6a', 1);
  return { G, tick(u) {
    // the tens turn first, the ones only after a while; at the end both turn back together
    const F = [S(0.16, 0.23, u), S(0.5, 0.57, u)], home = S(0.91, 0.98, u);
    for (const c of cols) {
      const late = u > 0.9, k = late ? home : F[c.i], from = late ? 1 : 0, to = 1 - from, moving = k > 0.001 && k < 0.999;
      c.up.forEach((g, n) => (g.visible = n === (k > 0.001 ? to : from))); c.dn.forEach((g, n) => (g.visible = n === (k < 0.999 ? from : to)));
      c.flap.visible = moving; c.flap.rotation.x = PI * k; c.front.forEach((g, n) => (g.visible = n === from && k < 0.5)); c.rear.forEach((g, n) => (g.visible = n === to && k >= 0.5));
    }
    const caught = env(u, 0.25, 0.28, 0.46, 0.5), push = bump(u, 0.15, 0.24) + bump(u, 0.49, 0.58) + bump(u, 0.9, 0.99);
    NO.k.rotation.z = 0.12 * sin(TAU * u * 20) * env(u, 0.28, 0.31, 0.38, 0.42);
    at(NO, R, [0, 2.2, 0.05], 0.72 * pop(0.25, 0.49, u)); at(YES, R, [0, 2.2, 0.05], 0.76 * pop(0.58, 0.88, u));
    frame.position.set(0, 1.14 - 0.05 * push + 0.012 * sin(TAU * u * 5) + 0.05 * hop(u, 0.59, 0.64), 0); frame.rotation.z = 0.035 * sin(TAU * u * 20) * env(u, 0.27, 0.3, 0.36, 0.4);
    for (const p of posts) { const ft = [p.x, 0.07, 0], top = [p.x, frame.position.y - h - 0.09, 0], knee = [p.x * 1.3, 0.4 - 0.04 * push, 0.05]; place(p.a, top, knee); place(p.b, knee, ft); p.k.position.set(...knee); p.f.position.set(...ft); }
    // it looks at the digit that has not turned yet
    const lx = key(u, [[0, 0], [0.12, -0.05], [0.24, -0.05], [0.3, 0.05], [0.56, 0.05], [0.62, 0], [1, 0]]);
    eyes.forEach((e) => { e.q.position.set(lx, -0.05 * env(u, 0.1, 0.13, 0.55, 0.6), 0.083); e.shut(max(bump(u, 0.05, 0.08), bump(u, 0.8, 0.83))); e.e.position.y = h + 0.2 - 0.1 * (1 - min(1, e.e.scale.y)); e.e.scale.x = 1 + 0.15 * caught; if (caught > 0) e.e.scale.y *= 1 + 0.15 * caught; });
  } };
}
sketch('arch-sign-kernel-arch--rev', sign, 1.38, 1.22, 0, 7);

// 9. The three nets: each catches the ball, sags and rips open; after the third the whole stand goes dark, then restarts.
function nets() {
  const { G, R } = stage(), CY = '#4fe3ff', NET = '#dffaff', X0 = -0.42, HX = 0.08, YS = [1.78, 1.2, 0.62], lit = [], C1 = new THREE.Color('#262c3e');
  const L1 = (o) => { own(o); lit.push([o.material, o.material.color.clone()]); return o; };
  L1(add(R, new THREE.CylinderGeometry(0.24, 0.34, 0.12, 24), CY, X0, 0.06, 0)); L1(rod(R, CY, [X0, 0.1, 0], [X0, 2.02, 0], 0.055));
  const lamp = L1(ball(R, '#fff6a0', 0.17, X0, 2.16, 0)), pup = ball(R, INK, 0.075, 0, 0, 0);
  const lid = L1(ball(R, CY, 0.18, X0, 2.16, 0));
  const hoops = YS.map((y, i) => {
    const h = grp(R, HX, y, 0); L1(rod(h, CY, [X0 - HX, 0, 0], [-0.34, 0, 0], 0.045)); L1(add(h, new THREE.TorusGeometry(0.36, 0.05, 8, 28), CY)).rotation.x = PI / 2;
    const str = [...Array(10)].map((_, k) => { const a = k / 10 * TAU, g = grp(h, 0.35 * cos(a), 0, 0.35 * sin(a)); g.rotation.y = -a; const t = grp(g); L1(rod(t, NET, [0, 0, 0], [0, -0.44, 0], 0.024)); return { t, k }; });
    const rings = [[0.235, -0.18], [0.1, -0.36]].map(([r, yy]) => { const o = L1(add(h, new THREE.TorusGeometry(r, 0.022, 6, 24), NET, 0, yy, 0)); o.rotation.x = PI / 2; return { o, r, yy }; });
    const bits = burst(flatg(h, 0, -0.42, 0.2), 6, (g) => rod(g, '#ffffff', [-0.05, 0, 0], [0.05, 0, 0], 0.03), 0.3);
    return { str, rings, bits, i };
  });
  const bl = free(ball(R, '#ff8a3a', 0.16, 0, 0, 0)), RS = badge(G), ring = reload(RS.k, '#ffe14a', 1, 0, 0, 0.8);
  const IN = [0.09, 0.225, 0.36], RIP = [0.17, 0.305, 0.44];
  return { G, tick(u) {
    const y = key(u, [[0, 2.42], [0.03, 2.42]]);
    let by = y; const C = [[0.03, 2.42]]; IN.forEach((t, i) => C.push([t, YS[i] - 0.12], [RIP[i], YS[i] - 0.27])); C.push([0.495, 0.16]);
    for (let i = 1; i < C.length; i++) if (u >= C[i - 1][0] && u < C[i][0]) { const k = (u - C[i - 1][0]) / (C[i][0] - C[i - 1][0]), falls = i % 2 === 1; by = L(C[i - 1][1], C[i][1], falls ? k * k : S(0, 0.6, k)); }
    if (u >= 0.495) by = 0.16 + 0.22 * hop(u, 0.495, 0.545); if (u > 0.86) by = 2.42 + 0.05 * bump(u, 0.93, 1);
    bl.position.set(u > 0.86 ? HX : HX + 0.5 * S(0.49, 0.56, u), by, 0); size(bl, u < 0.7 ? 1 - S(0.6, 0.64, u) : S(0.92, 0.97, u));
    const dark = env(u, 0.55, 0.615, 0.82, 0.87), mend = S(0.78, 0.84, u);
    for (const [mt, c] of lit) mt.color.copy(c).lerp(C1, dark);
    hoops.forEach((h) => {
      const rip = S(RIP[h.i] - 0.004, RIP[h.i] + 0.022, u) * (1 - mend), sag = S(IN[h.i] - 0.01, RIP[h.i], u) * (u < RIP[h.i] ? 1 : 1 - S(RIP[h.i], RIP[h.i] + 0.01, u)), flap = 0.35 * Math.exp(-max(0, u - RIP[h.i]) * 22) * sin((u - RIP[h.i]) * 190) * rip;
      h.str.forEach((q) => { q.t.rotation.z = L(-0.63, 0.32 + 0.2 * ((q.k * 7) % 3 - 1) + flap, rip); q.t.scale.y = L(1 + 0.38 * sag, 0.38 + 0.11 * ((q.k * 3) % 4), rip); });
      h.rings.forEach((r) => { r.o.visible = rip < 0.3; r.o.position.y = r.yy * (1 + 0.38 * sag); });
      h.bits((u - RIP[h.i]) / 0.07);
    });
    const dx = bl.position.x - X0, dy = by - 2.16, n = Math.hypot(dx, dy) || 1, wide = env(u, 0.15, 0.17, 0.5, 0.55); pup.position.set(X0 + 0.1 * dx / n, 2.16 + 0.1 * dy / n, 0.135); lamp.scale.setScalar(1 + 0.12 * wide);
    size(pup, 1 - dark); size(lid, dark); 
    ring.rotation.z = -TAU * 2 * S(0.68, 0.86, u); at(RS, R, [0, 1.15, 0.6], 1.3 * pop(0.68, 0.87, u, 0.04));
  } };
}
sketch('arch-tumble-kernel-arch--rev', nets, 1.42, 1.2, 0, 7);

// 10. The shuttered ear: a spark knocks three times on the shut lid and waits; when the lid opens it gets in, once, and the horn starts.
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
  const KNOCK = [0.29, 0.37, 0.45];
  return { G, tick(u) {
    const shut = key(u, [[0, 0], [0.12, 0], [0.14, -0.06], [0.18, 1.04], [0.2, 1], [0.6, 1], [0.68, -0.08], [0.7, 0], [1, 0]]);
    lid.rotation.z = 2.2 * (1 - shut);
    const flinch = KNOCK.reduce((v, t) => v + bump(u, t - 0.008, t + 0.05), 0), hum = 1 - env(u, 0.1, 0.15, 0.93, 0.99), start = env(u, 0.765, 0.78, 0.8, 0.88), leap = hop(u, 0.77, 0.84);
    const beat = sin(TAU * u * 8) * hum;
    head.position.set(HX - AX.x * (0.12 * flinch + 0.1 * start), HY + 0.05 * Math.abs(beat) - 0.03 * flinch + 0.12 * leap, HZ - AX.z * (0.12 * flinch + 0.1 * start));
    head.rotation.set(0, 0.2 * beat, 0.1 * beat - 0.05 * flinch + 0.12 * start); head.scale.setScalar(1 + 0.1 * leap);
    const hp = [HX - 0.05 + 0.06 * beat, 0.56 + 0.1 * leap, HZ]; hub.position.set(...hp);
    tri.forEach((t) => { const ft = [HX + t.x, 0.06 + 0.09 * leap, HZ + t.z]; place(t.leg, hp, ft); t.foot.position.set(...ft); });
    place(stem, hp, [head.position.x, head.position.y - 0.14, head.position.z]);
    // the eyes squeeze shut with the lid, and go wide when the spark is in
    eyes.forEach((e) => { e.shut(max(min(1, max(0, shut)), bump(u, 0.05, 0.08), bump(u, 0.93, 0.96))); const w = 1 + 0.3 * start; e.e.scale.x = e.e.scale.z = w; e.e.scale.y *= w; });
    // the spark keeps beside the lid, clear of its swing: it knocks, goes back to its place and hops there until the lid is up
    const hit = KNOCK.reduce((v, t) => v + bump(u, t - 0.035, t + 0.035), 0), hops = env(u, 0.49, 0.51, 0.68, 0.7) * Math.abs(sin(TAU * u * 11)), into = S(0.715, 0.785, u);
    const Q = [L(1.32, 0.8, hit), 1.05 + 0.1 * hit + 0.13 * hops, L(-0.15, 0.25, hit)], M = [0.8, 1.3, 0.85], E = [HX + AX.x * 0.2, HY, HZ + AX.z * 0.2];
    Z.g.position.set(...L3(L3(Q, M, into), L3(M, E, into), into)); Z.k.rotation.z = 0.25 * sin(TAU * u * 11);
    show(Z.k, 1.05 * S(0.2, 0.25, u) * (1 - S(0.765, 0.79, u)) * (1 + 0.2 * flinch));
    EX.k.rotation.z = 0.12; at(EX, R, [-0.95, 1.98, 0], 0.8 * pop(0.77, 0.93, u, 0.03));
  } };
}
sketch('arch-shutter-kernel-arch--rev', ear, 1.52, 1.34, 0, 7);

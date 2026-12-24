// Set h19: the turnstile (Libraries, epic), from the owner's own idea. The tortoise is the Scheduler's (e9), so that it is the same character.
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, grp, add, ball, bx, rod, INK, PALE, sketch } from '../lib/kit.js';
import { lock } from '../lib/signs.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k)), frac = (v) => v - floor(v), clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.012; }, free = (o) => { o.userData.detached = true; return o; };
const YAW = 0.55, PITCH = 0.32, RIGHT = new THREE.Vector3(cos(YAW), 0, -sin(YAW)), UPW = new THREE.Vector3(-sin(YAW) * sin(PITCH), cos(PITCH), -cos(YAW) * sin(PITCH));

// ---- the Scheduler's tortoise (e9)
const SKIN = '#8cc25a', SKIN2 = '#5f9143', CHEEK = '#f2c83a', SHELL = '#8a5a34', SHELL2 = '#c9914e', GOLD = '#ffe14a';
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = max(0.02, d.length()); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); }; }
function crawl(B, hx, hz, hy, r = 0.11, foot = SKIN2) {
  const Q = [[-hx, hz, 0], [hx, hz, 0.25], [-hx, -hz, 0.5], [hx, -hz, 0.75]].map(([x, z, off]) => ({ x, z, off, rod: limb(B, SKIN, r), pad: ball(B, foot, r * 1.1, x, 0.07, z, 1.2, 0.6, 1) }));
  return (dist, stride) => { const duty = 0.75, A = stride * duty / 2; Q.forEach((l) => { const q = frac(dist / stride + l.off); let dx, ly = 0; if (q < duty) dx = A * (1 - 2 * q / duty); else { const w = (q - duty) / (1 - duty); dx = A * (2 * S(0, 1, w) - 1); ly = 0.1 * sin(PI * w); } const f = [l.x + dx, 0.07 + ly, l.z * 1.1]; l.rod([l.x, hy, l.z], f); l.pad.position.set(f[0] + 0.04, f[1], f[2]); }); };
}
function tFace(p) {
  const Q = grp(p); ball(Q, SKIN, 0.2, 0, 0, 0, 1.25, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(Q, 0.1, 0.09, s * 0.15); ball(e, PALE, 0.095, 0, 0, 0); ball(e, INK, 0.058, 0.07, -0.005, s * 0.04); bx(Q, SKIN2, 0.19, 0.05, 0.12, 0.12, 0.18, s * 0.16).rotation.z = -0.12; ball(Q, CHEEK, 0.07, 0.02, -0.06, s * 0.17, 1.4, 0.8, 0.6); return e; });
  rod(Q, INK, [0.2, -0.07, -0.1], [0.2, -0.07, 0.1], 0.014); Q.userData.blink = (b) => eyes.forEach((e) => { e.scale.y = 1 - 0.88 * b; }); return Q;
}
function dome(p, c1, c2, r = 0.55) { const s = grp(p); add(s, new THREE.SphereGeometry(r, 18, 10, 0, TAU, 0, PI / 2), c1).scale.set(1.15, 0.95, 0.9); const rim = add(s, new THREE.TorusGeometry(r, 0.06, 6, 24), c2); rim.rotation.x = PI / 2; rim.scale.set(1.15, 0.9, 1); ball(s, c1, r * 0.9, 0, 0, 0, 1.15, 0.14, 0.9);
  for (const [a, b] of [[0, 0], [0.85, 0.3], [-0.85, 0.3], [0, 0.82], [0, -0.82], [1.9, 0.7], [-1.9, 0.7]]) { const x = r * 1.15 * sin(a) * cos(b ? 0.5 : 0) * (b ? 0.8 : 0), z = r * 0.9 * cos(a) * (b ? 0.78 : 0), y = r * 0.95 * Math.sqrt(max(0, 1 - (x / (r * 1.15)) ** 2 - (z / (r * 0.9)) ** 2)); ball(s, c2, 0.13, x, y, z, 1.1, 0.45, 1.1); } return s; }
function tortoise(p) { const B = grp(p); B.scale.setScalar(0.7); const legs = crawl(B, 0.36, 0.3, 0.32); dome(B, SHELL, SHELL2).position.y = 0.3; const neck = limb(B, SKIN, 0.12), Q = tFace(B); ball(B, SKIN, 0.08, -0.66, 0.3, 0, 1.6, 0.8, 0.8);
  return { B, pose(d, out, up, look, blink) { legs(d / 0.7, 0.3); const hx = L(0.6, 0.8, out), hy = L(0.32, 0.52, up); Q.position.set(hx, hy, 0.12 * look); Q.rotation.y = -look; neck([0.4, 0.38, 0], [hx - 0.04, hy, 0.12 * look]); Q.userData.blink(blink); } }; }

// ---- a rabbit: sits up to wait, stretches out to run. green = the tortoise as a rabbit: his skin, his cheeks, his shell
const K = 0.57;
function rabbit(p, a, b, green) {
  const G = grp(p); G.scale.setScalar(green ? 0.7 : K); const k = green ? CHEEK : '#f09ab4', T = grp(G, 0, 0.36, 0), B = grp(T);
  ball(B, a, 0.33, -0.12, 0, 0, 1.12, 0.95, 0.82); ball(B, a, 0.24, 0.14, 0.1, 0, 0.95, 1.1, 0.8);
  if (green) { const d = grp(B, -0.2, 0.22, 0); d.rotation.z = 0.5; d.scale.setScalar(0.38); dome(d, SHELL, SHELL2); ball(B, '#e4f2bd', 0.2, 0.2, 0.04, 0, 0.95, 1.1, 0.85); } ball(B, green ? '#f3f8dc' : '#ffffff', green ? 0.17 : 0.13, -0.5, 0.02, 0);
  const Q = grp(B, 0.27, 0.42, 0); ball(Q, a, 0.24, 0, 0, 0, 1.12, 0.95, 0.95); ball(Q, green ? '#e4f2bd' : a, 0.13, 0.16, -0.06, 0); ball(Q, green ? INK : k, 0.045, 0.29, -0.03, 0);
  const neck = limb(B, a, 0.17), eyes = [-1, 1].map((s) => { const e = grp(Q, 0.12, 0.06, s * 0.17); ball(e, '#ffffff', 0.09, 0, 0, 0); ball(e, INK, 0.06, 0.045, 0, s * 0.045); if (green) ball(Q, CHEEK, 0.06, 0.06, -0.08, s * 0.185, 1.2, 0.8, 0.6); return e; });
  const ears = [-1, 1].map((s) => { const e = grp(Q, -0.05, 0.16, s * 0.1); ball(e, a, 0.1, 0, 0.24, 0, 0.6, 2.8, 1); ball(e, k, 0.06, 0.035, 0.24, 0, 0.5, 3.1, 0.9); if (green) e.scale.set(1.1, 1.3, 1.1); return e; });
  const F = [-1, 1].map((s) => ({ s, l: limb(G, a, 0.068), f: ball(G, a, 0.075, 0, 0, 0, 1.4, 0.75, 1) })), D = [-1, 1].map((s) => ({ s, h: ball(B, b, 0.2, -0.22, -0.08, s * 0.2, 1.1, 1, 0.55), l: limb(G, b, 0.075), f: ball(G, a, 0.085, 0, 0, 0, green ? 2.3 : 1.9, 0.75, 1) }));
  return { G, B, Q, eyes, pose({ run = 0, ph = 0, hop = 0, tap = 0, ear = 0, blink = 0, duck = 0, look = 0, wide = 0 }) { // ph: one bound; run: 0 sits, 1 gallops
    const w = ph * TAU, air = run * 0.17 * max(0, sin(w)) + hop * 0.2, st = run * (0.5 + 0.5 * sin(w)); // st: stretched
    T.position.y = 0.36 + air - 0.05 * duck; const sit = 1 - run; B.rotation.z = (green ? 0.55 : 0.42) * sit + run * (0.18 * cos(w) - 0.12); B.scale.set(1 + 0.16 * st, 1 - 0.1 * st - 0.12 * duck, 1);
    Q.position.set(0.27 + 0.1 * run, 0.42 - 0.12 * run - 0.05 * duck, 0); Q.rotation.set(0, -look, -B.rotation.z * L(0.7, 1, sit)); neck([0.16, 0.14, 0], [Q.position.x - 0.03, Q.position.y - 0.06, 0]);
    ears.forEach((e, i) => { e.rotation.set((i ? 1 : -1) * 0.16, 0, L(0.1, green ? 0.42 : 1.15, run) - (green ? 0.3 : 0.15) * st + ear * (i ? 1 : 0.3) + (green ? (i ? -0.24 : 0.24) : 0)); }); eyes.forEach((e) => { const k = 1 + 0.35 * wide; e.scale.set(k, k * (1 - 0.88 * blink), k); });
    F.forEach(({ s, l, f }) => { const x = L(0.17, 0.24 + 0.24 * sin(w + 0.5), run), y = 0.05 + air * 0.9 + run * 0.1 * max(0, cos(w)); l([0.1 + 0.13 * run, T.position.y + 0.02, s * 0.11], [x, y, s * 0.12]); f.position.set(x + 0.04, y, s * 0.12); });
    D.forEach(({ s, l, f }) => { const x = L(-0.1, -0.2 - 0.26 * sin(w + 0.2), run), y = 0.05 + air * 0.9 + run * 0.08 * max(0, -cos(w)); const tp = s > 0 ? tap : 0; l([-0.22, T.position.y - 0.1, s * 0.17], [x - 0.04, y + 0.02, s * 0.19]); f.position.set(x + 0.04, y + 0.05 * tp, s * 0.19); f.rotation.z = 0.5 * tp - run * 0.5 * max(0, sin(w)); });
  } };
}

// ---- small numbers, dot for dot, drawn on the finished picture
const DIGIT = { 1: '..#..|.##..|..#..|..#..|..#..|..#..|.###.', 9: '.###.|#...#|#...#|.####|....#|...#.|.##..' };
const bib = (g, d, x, y, w, back, ink) => { x = Math.round(x); y = Math.round(y); w = Math.round(w); if (w < 7) return; const x0 = x - (w >> 1); g.fillStyle = '#07080e'; g.fillRect(x0 - 1, y - 5, w + 2, 11); g.fillStyle = back; g.fillRect(x0, y - 5 + 1, w, 9); g.fillStyle = ink; { const o = floor((w - 5) / 2); DIGIT[d].split('|').forEach((q, b) => [...q].forEach((c, a) => { if (c === '#') g.fillRect(x0 + o + a, y - 3 + b, 1, 1); })); } };

function turnstile() {
  const T = 8.6, HALF = 1.53, CY = 0.5, PX = HALF / 60, TURN = 0.27, G = new THREE.Group(), R = grp(G, 0.16, 0, 0.1); R.rotation.y = TURN;
  // the way round: along the front, through the turnstile, and back behind it
  const F0 = 0.42, BK = -1.0, RHO = (F0 - BK) / 2, XL = -0.92, XR = 0.56, LEN = XR - XL, P = 2 * LEN + TAU * RHO, ZC = (F0 + BK) / 2;
  const way = (s) => { let q = (((s - XL) % P) + P) % P; if (q < LEN) return { x: XL + q, z: F0, a: 0 }; q -= LEN; if (q < PI * RHO) { const a = q / RHO; return { x: XR + RHO * sin(a), z: ZC + RHO * cos(a), a }; } q -= PI * RHO; if (q < LEN) return { x: XR - q, z: BK, a: PI }; const a = (q - LEN) / RHO; return { x: XL - RHO * sin(a), z: ZC - RHO * cos(a), a: PI + a }; };
  // the turnstile: a cabinet, and three arms on a slanted hub
  const HY = 0.56, AR = 0.72, C = grp(R, 0, 0, -0.27), BODY = '#3f7fc4', DARK = '#28528a', STEEL = '#dfe6f0';
  bx(C, BODY, 0.62, 0.86, 0.34, 0, 0.45, 0); bx(C, DARK, 0.68, 0.08, 0.4, 0, 0.04, 0); bx(C, STEEL, 0.68, 0.07, 0.4, 0, 0.9, 0);
  // the sign on top: a lock, shut while somebody is inside
  const [shut, open] = ['#ff5148', '#5fe37a'].map((c, i) => { const g = lock(C, c, 0.56, 0, 1.18, 0.02); g.userData.detached = false; g.rotation.y = 0.2; const h = g.userData.shackle; h.position.y = i ? 0.17 : 0.03; for (const [x, n] of [[-0.21, i ? 0.11 : 0.14], [0.21, 0.38]]) bx(h, '#d9dee8', 0.12, n, 0.12, x, 0.1 - n / 2, 0); g.children[2].visible = false; bx(g, '#3a2c14', 0.055, 0.1, 0.14, 0, -0.1, 0); return g; });
  const hub = grp(R, 0, HY, 0), al = Math.acos(1 / Math.sqrt(3)), AX = new THREE.Vector3(0, -sin(al), cos(al));
  const spin = grp(hub); rod(hub, DARK, [0, 0.02, -0.12], [0, -0.02, 0.05], 0.13); ball(spin, STEEL, 0.1, 0, 0, 0.0);
  for (let i = 0; i < 3; i++) { const d = new THREE.Vector3(0, 0, 1).applyAxisAngle(AX, i / 3 * TAU).multiplyScalar(AR); rod(spin, STEEL, [0, 0, 0], d.toArray(), 0.042); ball(spin, '#ffb52e', 0.062, d.x, d.y, d.z); }
  const PUSH = [[-0.3, 0], [-0.1, 30], [0.08, 60], [0.24, 88], [0.46, 120]], NOSE = [[-0.36, 0], [-0.17, 30], [0.03, 60], [0.24, 90], [0.46, 120]]; // how far an arm is turned when a tortoise (or a rabbit) stands at c
  const turned = (c, K) => { if (c <= K[0][0]) return 0; for (let i = 1; i < 5; i++) if (c < K[i][0]) return L(K[i - 1][1], K[i][1], (c - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return 120; };
  // who
  const M = free(grp(R)), A = grp(M), old = tortoise(A), Z = grp(M), quick = rabbit(Z, SKIN, SKIN2, true), gold1 = new THREE.Color(GOLD), black = new THREE.Color(0), own = new Map(); M.traverse((o) => { if (!o.isMesh) return; if (!own.has(o.material)) { const c = o.material.clone(); own.set(o.material, [c, c.color.clone()]); } o.material = own.get(o.material)[0]; });
  const RB = [['#f1edf5', '#c9c0da'], ['#ecd9b8', '#c8a878']].map(([a, b]) => { const g = free(grp(R)); return { g, r: rabbit(g, a, b) }; });
  const streaks = [0, 1, 2].map(() => { const g = free(grp(R)); for (const [y, x] of [[0.14, 0], [0.3, 0.1], [0.46, -0.03]]) bx(g, '#ffffff', 0.3, 0.035, 0.03, x - 0.62, y, 0); return g; });
  // times: he reaches the arm at 1.0, is wedged at 2.1, is lent the 9 at 2.95, leaps out at 3.5, stands and stares at himself, runs at 4.6, slows down at 6.35
  const GO = 3.5, OUT = 3.86, RUN = 4.6, SLOW = 6.35, LAND = 1.08, END = P - 1.95, HOLD = 0.08;
  const keys = (t, k) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const q = (t - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); return L(k[i - 1][1], k[i][1], k[i][2] ? k[i][2](q) : q); } return k[k.length - 1][1]; };
  const dash = (q) => { const a = 0.12, b = 0.12, v = 1 / (1 - a / 2 - b / 2); return q < a ? v * q * q / (2 * a) : q > 1 - b ? 1 - v * (1 - q) ** 2 / (2 * b) : v * (q - a / 2); };
  const sT = (t) => keys(t, [[1, -0.3], [2.1, HOLD, (q) => q + 0.035 * sin(q * TAU * 3)], [GO, HOLD], [OUT, LAND], [RUN, LAND], [SLOW, END, dash], [T + 1, P - 0.3]]); // t from 1 to T + 1
  const START = [4.75, 5.2], GAP = [0.83, 1.4, 1.97], HOPS = 0.5;
  // a rabbit keeps its place behind him: it runs until it has caught up, then follows in short hops
  const full = (t) => (t < T + 1 ? sT(t) : P + min(HOLD, sT(t - T))), sR = (tm, i) => { const t = tm < START[i] ? tm + T : tm, arr = START[i] + 1.95 + i * 0.02, wait = HOLD - GAP[i]; // t runs from its start to eight seconds later
    const u = max(t, arr), k = floor(u / HOPS), f = u / HOPS - k, at = (n) => full(max(SLOW, n * HOPS)) - GAP[i], goal = L(at(k), at(k + 1), S(0.35, 0.95, f)); // never closer than where he was a moment ago
    if (t < arr) { const q = (t - START[i]) / (arr - START[i]); return { s: L(wait, goal, dash(q)), run: S(0, 0.1, q) * (1 - S(0.93, 1, q)), hop: 0 }; }
    return { s: goal, run: 0, hop: f > 0.35 && f < 0.95 && at(k + 1) - at(k) > 0.03 ? sin(PI * (f - 0.35) / 0.6) * min(1, (at(k + 1) - at(k)) / 0.2) : 0 }; };
  const put = (g, s) => { const w = way(s); g.position.set(w.x, 0, w.z); g.rotation.y = w.a; return w; };
  const v = new THREE.Vector3(), spot = (g, x, y, z) => { v.set(x, y, z).applyMatrix4(g.matrixWorld); v.y -= CY; return [75 + v.dot(RIGHT) / PX, 60 - v.dot(UPW) / PX]; };
  let tags = [], lit = 0;
  return { G, tick(u) {
    const t0 = ((u % 1) + 1) % 1 * T, tm = t0 < 1 ? t0 + T : t0; // tm runs from 1 to 9
    const s = sT(tm), k1 = S(3.05, 3.44, tm), k2 = S(SLOW - 0.03, SLOW + 0.25, tm), rab = k1 * (1 - k2), w = put(M, s);
    const flash = env(tm, 2.93, 3.07, 3.42, 3.58), back = env(tm, SLOW - 0.13, SLOW - 0.01, SLOW + 0.23, SLOW + 0.37); lit = max(flash, 0); const gold = flash > 0.5 || back > 0.5;
    const gk = max(flash, back); own.forEach(([c, was]) => { c.color.copy(was).lerp(black, gk); c.emissive.copy(gold1).multiplyScalar(gk); });
    const e1 = 1 - S(0.15, 0.7, rab), e2 = S(0.3, 0.85, rab), over = tm < 5 ? 1 + 0.22 * bump(tm, 3.25, 3.7) : 1; A.scale.set(L(0.45, 1, e1), L(0.6, 1, e1) * (1 + 0.15 * bump(tm, 2.95, 3.2)), L(0.45, 1, e1)); A.visible = e1 > 0.01; Z.scale.set(L(0.4, 1, e2), L(0.35, 1, e2) * over, L(0.4, 1, e2)); Z.visible = e2 > 0.01;
    // the tortoise plods, ducks under the arm, shoves with his shell, is stuck; then he sees who is behind him
    const strain = env(tm, 1.0, 1.2, 1.95, 2.15), duck = env(tm, T - 0.2, T + 0.15, 99, 100) + (tm < 2.3 ? 1 - S(1.75, 2.1, tm) : 0), stuck = env(tm, 2.1, 2.2, 2.9, 3);
    old.pose(s + (tm < GO ? 0.05 * stuck * sin((tm - 2.1) * TAU * 1.2) : 0), 1 - 0.55 * duck, 1 - 0.85 * duck, 0.55 * env(tm, 2.3, 2.45, 2.85, 2.98), max(0.35 * (1 - S(2.25, 2.4, tm) * (tm < 5 ? 1 : 0)), bump(tm, 7.5, 7.7), 0.75 * strain)); old.B.rotation.z = 0.05 * strain * sin(tm * TAU * 2.7);
    const running = env(tm, RUN, RUN + 0.14, SLOW - 0.22, SLOW - 0.02), stare = env(tm, OUT - 0.05, OUT + 0.08, RUN - 0.2, RUN - 0.08); Z.position.y = 0.3 * sin(PI * clamp((tm - GO) / (OUT - GO)));
    quick.pose({ run: running, ph: (s - LAND) / 0.95, duck: 1.4 * bump(tm, OUT - 0.04, OUT + 0.16) + 1.8 * bump(tm, RUN - 0.16, RUN + 0.08), wide: stare, look: 0.25 * env(tm, OUT + 0.1, OUT + 0.24, RUN - 0.26, RUN - 0.12), ear: 0.22 * stare * sin((tm - OUT) * TAU * 2.4) });
    let phi = turned(tm < GO ? s : (s > 3 && tm > 7 ? s - P : s), PUSH); if (tm > T + 0.9) phi = 0;
    tags = [];
    RB.forEach(({ g, r }, i) => { const q = sR(tm, i), past = tm > START[i] && tm < START[i] + 1.9; if (past) phi += turned(q.s, NOSE); else if (tm >= START[i] + 1.9) phi += 120;
      const ww = put(g, q.s), wait = tm < START[i] ? 1 : 0, tp = (tm * 3.2 + i * 0.37) % 1, look = env(tm, 3.05, 3.15, 3.5, 3.6);
      r.pose({ run: q.run, ph: (q.s - (HOLD - GAP[i])) / 0.95, hop: q.hop + 0.5 * bump(tm, 3.1 + i * 0.05, 3.4 + i * 0.05), tap: wait * env(tm, 1.6, 1.7, 2.9, 3) * max(0, sin(tp * TAU)), ear: 0.25 * bump((tm + i * 0.7) % (T / 4), 0.2, 0.5), blink: bump((tm + i * 0.9) % (T / 3), 1, 1.18), duck: bump(tm, START[i] - 0.22, START[i] + 0.05) * 1.5 + (i === 0 ? 0.8 * bump(tm, 2.45, 2.65) : 0) });
      g.updateWorldMatrix(true, true); if (cos(ww.a) > 0.2 || ww.z > 0) tags.push([9, ...spot(g, -0.08, 0.27, 0.16), 9 * clamp(cos(ww.a) * 1.15), '#ffffff', '#c0243a']); });
    spin.quaternion.setFromAxisAngle(AX, phi / 360 * TAU); const busy = tm > 1.3 && tm < GO + 0.25 ? 1 : 0; shut.visible = !!busy; open.visible = !busy;
    M.updateWorldMatrix(true, true); const mine = spot(M, L(0, -0.08, rab), L(0.36, 0.3, rab), L(0.3, 0.16, rab)), wide = 9 * clamp(cos(w.a) * 1.15);
    if (tm < 2.95 || tm > SLOW + 0.35) { if (w.z > 0) tags.push([1, ...mine, wide, '#ffffff', '#3b4a63']); } else if (!gold && w.z > 0 && tm < SLOW - 0.2) tags.push([9, ...mine, wide, GOLD, '#8a1c2c']);
    const fk = S(2.5, 2.95, tm); if (tm > 2.5 && tm < 3.0) { const [, x, y] = tags[0]; tags.push([9, L(x, mine[0], fk), L(y, mine[1], fk) - 34 * 4 * fk * (1 - fk) * 0.8, 9, GOLD, '#8a1c2c']); }
    [[s, running, M], ...RB.map(({ g }, i) => { const q = sR(tm, i); return [q.s, q.run, g]; })].forEach(([, r, g], i) => { const o = streaks[i]; o.position.copy(g.position); o.rotation.copy(g.rotation); size(o, r > 0.6 ? r * S(0.75, 0.95, Math.abs(cos(g.rotation.y))) : 0); });
  }, post(c) { const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.drawImage(c, 0, 0);
    if (lit > 0.3) { const im = g.getImageData(0, 0, W, H), d = im.data, on = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) on[i] = d[i * 4 + 3] && d[i * 4] > 250 && Math.abs(d[i * 4 + 1] - 225) < 6 && Math.abs(d[i * 4 + 2] - 74) < 10 ? 1 : 0;
      const q = 6 * lit; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (d[i * 4 + 3] && !(d[i * 4] < 20 && d[i * 4 + 2] < 30)) continue; let n = 99; for (let b = -6; b <= 6; b++) for (let a = -6; a <= 6; a++) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < W && Y < H && on[Y * W + X]) n = min(n, Math.hypot(a, b)); } if (n <= 1.5 || (n <= q && ((x + y) & 1) === 0 && (n < 4 || (x & 1) === 0))) { d[i * 4] = 255; d[i * 4 + 1] = n <= 1.5 ? 250 : 200; d[i * 4 + 2] = n <= 1.5 ? 220 : 50; d[i * 4 + 3] = 255; } } g.putImageData(im, 0, 0); }
    for (const q of tags) bib(g, ...q); return o; } };
}
sketch('turnstile-libraries', turnstile, 1.53, 0.5, 0, 8.6, []);

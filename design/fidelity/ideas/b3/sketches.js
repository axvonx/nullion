// Set b3: nine stranger critters for the kernel, kernel entry and virtual file system. Stage: x runs across the picture, +z is toward the eye.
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
const pop = (o, k) => o.scale.setScalar(max(0.001, k));
const own = (o) => { o.material = o.material.clone(); return o; };
const C = (c) => new THREE.Color(c);
const loose = (g) => { g.userData.detached = true; return g; };
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return [G, R]; };
const floorbar = (p, c, x, w, z = 0, d = 0.9) => loose(bx(p, c, w, 0.07, d, x, -0.035, z));
const DIGITS = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 7: '111001010010010', '-': '000000111000000', '?': '111001011000010' };
/** blocks on a face that looks along +z */
const glyph = (p, ch, x, y, z, c = INK, s = 0.05) => { const d = DIGITS[ch]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s * 1.04, s * 1.04, 0.03, x + (i % 3 - 1) * s, y + (2 - floor(i / 3)) * s, z); };
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0); const q = ball(e, INK, r * 0.52, 0, 0, r * 0.66); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.55, dy * r * 0.55, r * 0.68); return e; };
/** a soot mote: the little visitor. face(1) looks right, face(-1) left */
function mote(p) {
  const g = loose(grp(p)), body = grp(g, 0, 0.3, 0), legs = [];
  ball(body, '#544c74', 0.18, 0, 0, 0);
  for (let i = 0; i < 11; i++) { const a = i / 11 * TAU; ball(body, '#544c74', 0.055, cos(a) * 0.17, sin(a) * 0.17, -0.02); }
  const eyes = [-0.07, 0.07].map((x) => eye(body, x, 0.03, 0.17, 0.062));
  for (const x of [-0.08, 0.08]) { const l = grp(g, x, 0.2, 0); rod(l, '#8a80b4', [0, 0.02, 0], [0, -0.17, 0], 0.022); ball(l, '#8a80b4', 0.04, 0.02, -0.16, 0, 1.4, 0.8, 1); legs.push(l); }
  return { g, body, eyes, set(x, step, turn, z = 0.3) { g.position.set(x, 0, z); const s = sin(step * TAU); legs[0].rotation.z = 0.6 * s; legs[1].rotation.z = -0.6 * s; body.position.y = 0.3 + 0.035 * Math.abs(s); body.rotation.y = 0.55 * turn; eyes.forEach((e) => e.userData.look(0.7 * turn, 0)); } };
}

// ---- kernel: a stone lantern sound asleep while stop signs bounce off it. The parcel it was waiting for goes in at last; it wakes, sees the
// signs, and only then falls to pieces.
function stoneSleeper() {
  const [G, R] = stage(), ST = '#9aa3b8', ST2 = '#6d7690', ST3 = '#c3cadb', T = 9;
  floorbar(R, '#4a3438', 0, 3.1);
  const base = grp(R); bx(base, ST2, 0.95, 0.16, 0.7, 0, 0.08, 0); bx(base, ST, 0.7, 0.12, 0.55, 0, 0.22, 0);
  const post = loose(grp(R)); rod(post, ST, [0, -0.2, 0], [0, 0.2, 0], 0.23, 0.2);
  const head = loose(grp(R)); bx(head, ST, 0.98, 0.72, 0.56, 0, 0, 0); bx(head, ST2, 1.08, 0.09, 0.64, 0, -0.39, 0);
  const eyes = [-0.23, 0.23].map((x) => {
    const shut = grp(head, x, 0.13, 0.3); tube(shut, INK, [[-0.15, 0.04, 0], [0, -0.06, 0.01], [0.15, 0.04, 0]], 0.028);
    const open = grp(head, x, 0.13, 0.29); bx(open, '#ffe27a', 0.32, 0.27, 0.03, 0, 0, 0); const q = bx(open, INK, 0.11, 0.12, 0.03, 0, 0, 0.025); return { shut, open, q };
  });
  const mouth = bx(head, INK, 0.46, 0.05, 0.04, 0, -0.18, 0.285);
  const cap = loose(grp(R)); rod(cap, ST2, [0, -0.1, 0], [0, 0.12, 0], 0.72, 0.3); rod(cap, ST3, [0, -0.14, 0], [0, -0.1, 0], 0.74); rod(cap, ST, [0, 0.12, 0], [0, 0.2, 0], 0.16); ball(cap, ST3, 0.12, 0, 0.25, 0);
  // stop signs
  const sign = () => { const g = loose(grp(R)); add(g, new THREE.CylinderGeometry(0.25, 0.25, 0.04, 8), '#e8343c').rotation.set(Math.PI / 2, Math.PI / 8, 0); bx(g, '#fff6ea', 0.3, 0.085, 0.02, 0, 0, 0.032); return g; };
  const signs = [{ t: 0.6, hit: [-0.66, 1.2, 0.34], rest: [-0.72, 0.25, 0.62], tilt: 0.28 }, { t: 1.5, hit: [-0.62, 0.9, 0.36], rest: [-0.27, 0.24, 0.74], tilt: -0.2 }, { t: 2.4, hit: [-0.64, 1.35, 0.34], rest: [-1.14, 0.23, 0.5], tilt: -0.45 }].map((c) => ({ ...c, g: sign() }));
  // the delivery: an arm on a post that brings the parcel to its mouth
  const dp = loose(grp(R, 1.45, 0, 0.1)); rod(dp, '#565064', [0, 0, 0], [0, 0.7, 0], 0.07); ball(dp, '#4a78d8', 0.12, 0, 0.72, 0); bx(dp, '#565064', 0.34, 0.07, 0.34, 0, 0.035, 0);
  const armG = loose(grp(R)), a1 = link(armG, '#4a78d8', 0.06), a2 = link(armG, '#4a78d8', 0.05), elb = ball(armG, '#4a78d8', 0.085, 0, 0, 0), tray = bx(armG, '#8ab0ff', 0.4, 0.06, 0.3, 0, 0, 0);
  const par = loose(grp(R)); bx(par, '#b07a3e', 0.4, 0.28, 0.26, 0, 0, 0); for (const [w, h] of [[0.41, 0.045], [0.045, 0.29]]) bx(par, '#f4ead0', w, h, 0.27, 0, 0, 0); for (const k of [-1, 1]) ball(par, '#f4ead0', 0.055, k * 0.06, 0.17, 0, 1.4, 0.8, 1);
  const zs = [0, 1, 2].map(() => { const z = loose(grp(R)); for (const [a, b] of [[[-0.1, 0.1], [0.1, 0.1]], [[0.1, 0.1], [-0.1, -0.1]], [[-0.1, -0.1], [0.1, -0.1]]]) rod(z, '#cfe0ff', [...a, 0], [...b, 0], 0.035); return z; });
  const bang = loose(grp(R)); rod(bang, '#ffe36a', [0, 0.14, 0], [0, 0.46, 0], 0.05, 0.1); ball(bang, '#ffe36a', 0.09, 0, -0.02, 0);
  return { G, tick(u) {
    const t = u * T, wake = S(4.75, 5.0, t) * (1 - S(6.6, 6.8, t)), br = sin(TAU * t * 4 / T) * (1 - wake);
    const fall = S(6.35, 6.85, t) * (1 - S(8.05, 8.75, t)), start = bump(t, 5.85, 6.35), shake = sin(t * 45) * bump(t, 6.0, 6.5);
    const gulp = bump(t, 4.45, 4.85), knock = signs.reduce((a, c) => a + bump(t, c.t, c.t + 0.3), 0);
    post.position.set(0, L(0.48, 0.32, fall) + 0.008 * br, 0); post.scale.set(1 + 0.3 * fall, 1 - 0.55 * fall, 1); post.rotation.z = 0.45 * fall;
    head.position.set(0.035 * shake + 0.015 * knock, L(1.1 + 0.02 * br + 0.07 * start, 0.55, fall), -0.05 * fall); head.rotation.z = -0.5 * fall; head.scale.set(1 + 0.05 * gulp, 1 - 0.06 * gulp + 0.04 * br, 1);
    cap.position.set(0.85 * fall + 0.02 * shake, L(1.56 + 0.04 * br + 0.14 * wake + 0.2 * start, 0.27, fall) + 0.35 * sin(Math.PI * fall), 0.3 * fall); cap.rotation.z = -0.3 * fall - 0.04 * knock;
    const look = S(5.2, 5.55, t) * (1 - S(6.5, 6.8, t));
    eyes.forEach(({ shut, open, q }) => { pop(shut, 1 - wake); open.scale.set(S(0, 0.5, wake) + 1e-3, wake * blink(t / T, T, 5.05) + 1e-3, S(0, 0.5, wake) + 1e-3); q.position.set(-0.085 * look, -0.06 * look, 0.025); q.scale.setScalar(1 - 0.4 * S(5.85, 6.05, t)); });
    mouth.scale.set(1, 1 + 5 * env(t, 4.0, 4.3, 4.65, 4.85) + 2.5 * S(5.95, 6.15, t) * (1 - S(6.5, 6.7, t)), 1);
    signs.forEach((c) => {
      const fly = S(c.t - 0.45, c.t, t), after = S(c.t, c.t + 0.5, t);
      let p = L3([-1.62, c.hit[1] + 0.2, 0.5], c.hit, fly); p[1] += 0.15 * sin(Math.PI * fly); p = L3(p, c.rest, after); p[0] -= 0.28 * sin(Math.PI * after); p[1] += 0.12 * bump(t, c.t + 0.5, c.t + 0.75);
      c.g.position.set(...p); c.g.rotation.z = c.tilt * after + (1 - after) * 4 * (1 - fly); pop(c.g, S(c.t - 0.45, c.t - 0.25, t) * (1 - S(8.3, 8.8, t)));
    });
    // the arm: waits, then brings the parcel slowly and feeds it in
    const go = S(2.9, 4.45, t), back = S(4.85, 5.4, t), k = go - back;
    const hold = L3([1.2, 0.52, 0.42], [0.42, 0.74, 0.5], k); hold[1] += 0.3 * sin(Math.PI * k);
    const el = L3([1.45, 0.72, 0.1], hold, 0.5); el[0] += 0.12; el[1] += 0.34; place(a1, [1.45, 0.72, 0.1], el); place(a2, el, hold); elb.position.set(...el); tray.position.set(...hold);
    const inn = S(4.45, 4.8, t); let pp = [hold[0], hold[1] + 0.17, hold[2]]; if (t >= 4.45 && t < 8) pp = L3([0.42, 0.91, 0.5], [0, 0.92, 0.12], inn);
    par.position.set(...pp); pop(par, t < 8 ? 1 - S(4.65, 4.85, t) : S(8.1, 8.7, t));
    zs.forEach((z, i) => { const f = (t * 0.55 + i / 3) % 1; z.position.set(0.62 + 0.45 * f, 1.72 + 0.55 * f, 0.3); pop(z, sin(Math.PI * f) * 1.25 * (1 - S(4.6, 4.9, t) * (1 - S(8.4, 8.9, t)))); });
    bang.position.set(-0.85, 1.72, 0.4); pop(bang, env(t, 5.8, 5.95, 6.25, 6.45));
  } };
}

// ---- kernel: a lamp-headed walking frame that changes a bad leg without stopping
function patchWalker() {
  const [G, R] = stage(), FR = '#7fd6e8', BR = '#cfe9ef', RUST = '#b5652a', NEW = '#7dff5a';
  floorbar(R, '#3b2a30', 0, 2.9);
  const slats = Array.from({ length: 9 }, () => loose(bx(R, '#6a4a4a', 0.07, 0.03, 0.9, 0, 0.0, 0)));
  const body = grp(R); bx(body, FR, 1.15, 0.13, 0.6, 0, 0, 0); for (const x of [-0.5, 0, 0.5]) for (const z of [-0.27, 0.27]) rod(body, BR, [x, 0, z], [x * 0.6, 0.3, z * 0.6], 0.03); bx(body, FR, 0.75, 0.08, 0.36, 0, 0.31, 0);
  const neck = grp(body, 0.5, 0.3, 0); const nk = link(neck, BR, 0.045), cord = link(neck, INK, 0.018); rod(body, '#d8a43a', [0, 0.3, 0], [0, 1.2, 0], 0.06); rod(body, '#d8a43a', [-0.3, 0.3, 0], [0, 0.95, 0], 0.03); ball(body, '#ffd84a', 0.085, 0, 1.2, 0); const head = grp(neck);
  rod(head, '#ffb43a', [0, -0.02, 0], [0, 0.3, 0], 0.3, 0.14); ball(head, '#ffb43a', 0.14, 0, 0.3, 0); const bulb = ball(head, '#fff6c8', 0.17, 0, -0.06, 0); const lamp = eye(head, 0, 0.11, 0.22, 0.11);
  const H = 0.82;
  const leg = (col) => { const g = loose(grp(R)); const parts = { g, a: own(link(g, col, 0.055)), b: own(link(g, col, 0.045)), k: own(ball(g, col, 0.075, 0, 0, 0)), h: own(ball(g, col, 0.08, 0, 0, 0)), f: own(ball(g, col, 0.1, 0, 0, 0, 1.4, 0.55, 1.1)) }; return parts; };
  const setLeg = (l, hip, knee, foot) => { place(l.a, hip, knee); place(l.b, knee, foot); l.k.position.set(...knee); l.h.position.set(...hip); l.f.position.set(...foot); };
  const paint = (l, c) => [l.a, l.b, l.k, l.h, l.f].forEach((o) => o.material.color.copy(c));
  const others = [{ x: -0.42, z: 0.34, ph: 0.5 }, { x: 0.42, z: -0.34, ph: 0.5 }, { x: -0.42, z: -0.34, ph: 0 }].map((c) => ({ ...c, l: leg(FR) }));
  const old = leg(RUST), neu = leg(NEW);
  const crack = loose(grp(R)); tube(crack, INK, [[-0.05, 0.12, 0], [0.04, 0.04, 0], [-0.04, -0.03, 0], [0.05, -0.12, 0]], 0.022);
  const sparks = [0, 1, 2].map(() => loose(ball(R, '#fff27a', 0.05, 0, 0, 0)));
  const STRIDE = 0.5, N = 5, DUTY = 0.62, SL = STRIDE * N / 8;
  const foot = (d, ph) => { const c = d / STRIDE + ph, f = c - floor(c); if (f < DUTY) return [STRIDE * (DUTY / 2 - f), 0]; const k = (f - DUTY) / (1 - DUTY); return [STRIDE * DUTY * (k - 0.5), 0.16 * sin(Math.PI * k)]; };
  const pose = (hx, hy, z, d, ph) => { const [fx, fy] = foot(d, ph), hip = [hx, hy, z], ft = [hx + 0.08 + fx, 0.06 + fy, z + Math.sign(z) * 0.07], mid = L3(hip, ft, 0.5); return [hip, [mid[0] - 0.2, mid[1] + 0.05, mid[2]], ft]; };
  return { G, tick(u) {
    const d = u * STRIDE * N, bob = 0.025 * sin(u * TAU * 2 * N), limp = (1 - S(0.5, 0.6, u)) + S(0.9, 0.99, u);
    slats.forEach((s, i) => { let x = ((i * SL - d) % (9 * SL) + 9 * SL) % (9 * SL) - 4.5 * SL; s.position.x = x; pop(s, S(1.4, 1.2, 1.4) * min(1, max(0, (1.38 - Math.abs(x)) * 6))); });
    const sag = 0.05 * limp * max(0, sin(u * TAU * N)) ; const lean = bump(u, 0.46, 0.64);
    body.position.set(0.06 * lean, H + bob - sag, 0); body.rotation.z = -0.05 * limp + 0.06 * lean;
    others.forEach((o) => setLeg(o.l, ...pose(o.x + body.position.x, body.position.y, o.z, d, o.ph)));
    const run = pose(0.42 + body.position.x, body.position.y, 0.34, d, 0);
    // the new leg: folded on the back, swung over and down beside the bad one, then it is the leg
    const unf = S(0.24, 0.45, u), take = S(0.47, 0.6, u);
    const fold = [[-0.25, body.position.y + 0.38, 0.22], [-0.7, body.position.y + 0.7, 0.22], [-0.05, body.position.y + 0.45, 0.22]];
    const beside = [[0.62 + body.position.x, body.position.y, 0.48], [0.62, 0.55, 0.52], [0.86, 0.07, 0.55]];
    const np = [0, 1, 2].map((i) => { const p = L3(fold[i], beside[i], unf); p[1] += (i ? 0.45 : 0.1) * sin(Math.PI * unf); return L3(p, run[i], take); });
    const spare = S(0.82, 0.92, u);
    if (u < 0.82) { setLeg(neu, ...np); paint(neu, C(NEW).lerp(C(RUST), S(0.66, 0.82, u) * 0)); }
    // the bad leg drops behind and is carried off by the floor; at the end the leg in use has rusted and a fresh spare is on the back
    const drop = S(0.56, 0.68, u), away = S(0.66, 0.82, u);
    const lying = [[-0.35, 0.1, 0.55], [-0.72, 0.09, 0.62], [-1.05, 0.08, 0.55]];
    const op = [0, 1, 2].map((i) => { const p = L3(run[i], lying[i], drop); p[0] -= 0.25 * away; return p; });
    if (u < 0.82) { setLeg(old, ...op); paint(old, C(RUST)); [old.a, old.b, old.k, old.h, old.f].forEach((o, i) => { if (i < 2) { o.scale.x = o.scale.z = max(0.001, 1 - away); } else o.scale.set(1, 1, 1).multiplyScalar(max(0.001, 1 - away)); }); old.f.scale.set(1.4, 0.55, 1.1).multiplyScalar(max(0.001, 1 - away)); }
    else { // the leg that walks is now the old one (same place, rust creeping in) and the spare grows back
      setLeg(old, ...run); paint(old, C(NEW).lerp(C(RUST), S(0.82, 0.97, u))); [old.k, old.h].forEach((o) => o.scale.set(1, 1, 1)); old.f.scale.set(1.4, 0.55, 1.1);
      setLeg(neu, ...fold); [neu.a, neu.b].forEach((o) => { o.scale.x = o.scale.z = max(0.001, spare); }); [neu.k, neu.h].forEach((o) => pop(o, spare)); neu.f.scale.set(1.4, 0.55, 1.1).multiplyScalar(max(0.001, spare)); paint(neu, C(NEW));
    }
    if (u < 0.82) { [neu.k, neu.h].forEach((o) => o.scale.set(1, 1, 1)); neu.f.scale.set(1.4, 0.55, 1.1); }
    const cp = u < 0.82 ? op : run, cm = L3(cp[1], cp[2], 0.45); crack.position.set(cm[0], cm[1], cm[2] + 0.08); crack.rotation.z = 0.3 - 1.5 * drop * (u < 0.82 ? 1 : 0); pop(crack, u < 0.82 ? 1 - away : S(0.88, 0.97, u));
    sparks.forEach((s, i) => { const k = (u * 10 + i / 3) % 1; s.position.set(run[1][0] - 0.1 + 0.3 * (i - 1) * k, run[1][1] + 0.3 * k - 0.3 * k * k, 0.5); pop(s, sin(Math.PI * k) * (1 - S(0.4, 0.46, u) + S(0.94, 0.99, u))); });
    const look = env(u, 0.12, 0.2, 0.5, 0.58), back = env(u, 0.66, 0.71, 0.8, 0.86), hop = bump(u, 0.62, 0.68);
    const hx = 0.2 + 0.18 * look - 0.45 * back, hy = 0.42 - 0.25 * look + 0.16 * hop + 0.025 * sin(u * TAU * 2 * N - 1);
    const tipx = hx + 0.1, tipy = hy + 0.55; place(nk, [-0.5, 0.9, 0], [tipx, tipy, 0]); place(cord, [tipx, tipy, 0], [hx, hy + 0.3, 0]); head.position.set(hx, hy, 0); head.rotation.z = -0.55 * look + 0.45 * back + 0.05 * sin(u * TAU * N);
    lamp.scale.y = blink(u, 6, 0.08, 0.73); lamp.userData.look(0.6 * look - 0.8 * back, -0.8 * look - 0.5 * back); pop(bulb, 1 + 0.12 * sin(u * TAU * 4) + 0.3 * hop);
  } };
}

// ---- kernel: a quick mask that snatches, stuffs the ball into its sack and stays behind on watch; the slow sack wakes afterwards, waddles
// away and unpacks it.
function twoPartPorter() {
  const [G, R] = stage(), CL = '#5b3fa8', SK = '#c9a46a', SK2 = '#8d6a3c', T = 9;
  floorbar(R, '#3b2a30', -0.08, 3.4);
  // the watch post: a perch for the rider and the bell over it
  const post = loose(grp(R, 1.52, 0, -0.1)); rod(post, '#565064', [0, 0, 0], [0, 2.38, 0], 0.05); rod(post, '#565064', [0, 2.38, 0], [-0.4, 2.38, 0], 0.035); bx(post, '#8a8fa8', 0.62, 0.08, 0.44, -0.33, 0.9, 0.06);
  const bell = grp(post, -0.4, 2.38, 0); rod(bell, '#565064', [0, 0, 0], [0, -0.1, 0], 0.02); rod(bell, '#ffd84a', [0, -0.38, 0], [0, -0.08, 0], 0.23, 0.08); ball(bell, '#ffd84a', 0.085, 0, -0.08, 0); ball(bell, '#a86a2a', 0.07, 0, -0.4, 0);
  const rings = [0, 1].map((i) => loose(add(R, new THREE.TorusGeometry(0.32 + 0.13 * i, 0.025, 6, 24), '#fff2a0', 1.12, 2.13, -0.05)));
  const sack = loose(grp(R)), belly = grp(sack, 0, 0.53, 0);
  ball(belly, SK, 0.58, 0, 0, 0, 1.05, 0.88, 0.85); for (const [x, y, c] of [[-0.34, -0.14, '#a96f5a'], [0.3, -0.24, '#6f8a5a'], [0.36, 0.16, '#7a6aa0']]) { const p = bx(belly, c, 0.2, 0.18, 0.05, x, y, 0.47 - x * x * 0.2); p.rotation.z = x; }
  rod(belly, SK2, [0, 0.43, 0], [0, 0.55, 0], 0.37, 0.33); const hole = bx(belly, '#2a1a10', 0.42, 0.02, 0.3, 0, 0.555, 0);
  const eyes = [-0.17, 0.17].map((x) => eye(belly, x, 0.06, 0.46, 0.13));
  const lids = [-0.17, 0.17].map((x) => { const g = grp(belly, x, 0.06, 0.55); ball(g, SK, 0.15, 0, 0, -0.04, 1, 1, 0.55); tube(g, INK, [[-0.11, 0.02, 0.06], [0, -0.04, 0.075], [0.11, 0.02, 0.06]], 0.022); return g; });
  const feet = [-0.3, 0.3].map((x) => ball(sack, SK2, 0.16, x, 0.08, 0.22, 1.25, 0.55, 1.15));
  const top = loose(grp(R)); rod(top, CL, [0, -0.02, 0], [0, 0.44, 0], 0.33, 0.14);
  const mask = grp(top, 0, 0.62, 0); for (const [c, r, z, d] of [['#f0533f', 0.38, 0.03, 0.18], ['#ffd84a', 0.29, 0.13, 0.03], ['#c23a2c', 0.22, 0.145, 0.03]]) add(mask, new THREE.CylinderGeometry(r, r, d, 4), c, 0, 0, z).rotation.x = Math.PI / 2;
  const me = [-0.085, 0.085].map((x) => { const e = ball(mask, '#ffffff', 0.07, x, 0.0, 0.17, 0.9, 1.3, 0.6); ball(e, INK, 0.038, 0, 0, 0.05); return e; }); for (const k of [-1, 1]) rod(mask, '#ffd84a', [k * 0.02, 0.09, 0.19], [k * 0.16, 0.14, 0.19], 0.022);
  const hands = [-1, 1].map((k) => { const g = grp(top, k * 0.3, 0.2, 0.1); const h = ball(g, '#f0533f', 0.085, k * 0.08, -0.04, 0); rod(g, '#f0533f', [0, 0.04, 0], [k * 0.08, -0.04, 0], 0.035); return { g, k }; });
  const tray = loose(grp(R, 0.98, 0, 0.62)); rod(tray, '#565064', [0, 0, 0], [0, 0.14, 0], 0.06); bx(tray, '#8a8fa8', 0.4, 0.05, 0.36, 0, 0.16, 0);
  const orb = loose(grp(R)); ball(orb, '#6dfce0', 0.17, 0, 0, 0); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; rod(orb, '#d8fff6', [cos(a) * 0.15, sin(a) * 0.15, 0], [cos(a) * 0.28, sin(a) * 0.28, 0], 0.028, 0.008); }
  const bricks = ['#ff77c8', '#ffd84a', '#6dfce0'].map((c) => { const o = loose(grp(R)); bx(o, c, 0.34, 0.32, 0.34, 0, 0, 0); return o; });
  const zs = [0, 1, 2].map(() => { const z = loose(grp(R)); for (const [a, b] of [[[-0.1, 0.1], [0.1, 0.1]], [[0.1, 0.1], [-0.1, -0.1]], [[-0.1, -0.1], [0.1, -0.1]]]) rod(z, '#cfe0ff', [...a, 0], [...b, 0], 0.035); return z; });
  return { G, tick(u) {
    const t = u * T, br = sin(TAU * t * 4 / T);
    const ring = env(t, 0.8, 0.9, 1.35, 1.55); bell.rotation.z = 0.6 * ring * sin(t * 30); rings.forEach((r, i) => pop(r, env(t, 0.85 + 0.12 * i, 1.0 + 0.12 * i, 1.3, 1.5)));
    const sx = kf(t, [[0, 0.1], [3.9, 0.1], [5.4, -0.68], [7.4, -0.68], [8.5, 0.1], [9, 0.1]]);
    const rolling = env(t, 3.9, 4.1, 5.2, 5.4) + env(t, 7.4, 7.6, 8.3, 8.5), wad = sin(t * 9) * rolling;
    const gulp = bump(t, 2.4, 2.8), heave = bump(t, 5.55, 5.95) + bump(t, 6.1, 6.5) + bump(t, 6.65, 7.05), awake = env(t, 3.35, 3.55, 8.45, 8.7);
    sack.position.set(sx, 0, 0); belly.position.y = 0.53 + 0.012 * br * (1 - awake) + 0.05 * Math.abs(wad); belly.rotation.z = 0.14 * wad;
    belly.scale.set(1 + 0.08 * gulp - 0.05 * heave + 0.015 * br, 1 - 0.1 * gulp + 0.09 * heave + 0.02 * br * (1 - awake), 1);
    feet.forEach((f, i) => { f.position.y = 0.08 + 0.13 * max(0, i ? wad : -wad); });
    hole.scale.set(1, 1 + 3 * (env(t, 1.75, 1.95, 2.45, 2.65) + env(t, 5.45, 5.6, 7.1, 7.3)), 1);
    lids.forEach((l) => pop(l, 1 - awake)); eyes.forEach((e) => { e.userData.look(-0.85 * env(t, 3.7, 4.0, 7.3, 7.6), 0.25 * env(t, 5.5, 5.7, 7.0, 7.2)); e.scale.y = blink(u, T, 3.75, 7.35); });
    // the rider: on the sack; leaps to the ball, stuffs it in, hops to its perch and stays; back aboard when the sack returns
    const home = [sx, 1.02 + 0.012 * br + 0.05 * Math.abs(wad), 0], perch = [1.19, 0.94, 0.02], grab = [0.98, 0.34, 0.5], above = [0.14, 1.45, 0.12];
    const leg = (a, b, h, t0, t1) => { const k = S(t0, t1, t), p = L3(a, b, k); p[1] += h * sin(Math.PI * k); return p; };
    let tp = home; if (t >= 1.15) tp = leg(home, grab, 0.55, 1.15, 1.5); if (t >= 1.6) tp = leg(grab, above, 0.5, 1.6, 1.95); if (t >= 2.45) tp = leg(above, perch, 0.4, 2.45, 2.85); if (t >= 8.45) tp = leg(perch, home, 0.55, 8.45, 8.95);
    const squash = bump(t, 0.95, 1.2) + bump(t, 1.45, 1.65) + bump(t, 2.8, 3.05) + bump(t, 8.9, 9.0);
    top.position.set(...tp); top.scale.set(1 + 0.1 * squash, 1 - 0.16 * squash, 1); top.rotation.z = -0.4 * env(t, 1.15, 1.35, 1.45, 1.6) + 0.3 * env(t, 1.65, 1.8, 2.0, 2.15);
    mask.rotation.y = 0.55 * env(t, 0.85, 1.0, 1.4, 1.6) - 0.5 * env(t, 1.8, 1.95, 2.1, 2.3); mask.rotation.x = -0.25 * S(2.9, 3.3, t) * (1 - S(8.2, 8.45, t));
    mask.position.y = 0.62 + 0.012 * br + 0.07 * bump(t, 0.9, 1.15);
    me.forEach((e) => e.scale.set(0.9 * (1 + 0.5 * ring), 1.3 * 0.62 * blink(u, T, 0.4, 3.2, 6.0, 7.9) * (1 + 0.6 * ring), 0.6));
    const lift = env(t, 1.45, 1.6, 2.0, 2.15);
    hands.forEach(({ g, k }) => { g.rotation.z = k * (-0.1 * (1 - lift) - 0.9 * lift); g.position.set(k * 0.3, 0.2 - 0.2 * lift, 0.1 + 0.12 * lift); });
    // the ball: appears on the tray as the bell rings, rides under the rider, drops into the sack
    let op = [0.98, 0.34, 0.62]; if (t > 1.5) op = L3([0.98, 0.34, 0.62], [tp[0], tp[1] - 0.08, tp[2] + 0.36], S(1.5, 1.65, t)); if (t > 1.95) op = L3([above[0], above[1] - 0.08, above[2] + 0.36], [0.1, 0.85, 0.05], S(2.1, 2.45, t));
    orb.position.set(...op); orb.rotation.z = t; pop(orb, S(0.8, 1.0, t) * (1 - S(2.35, 2.5, t)));
    bricks.forEach((b, i) => { const t0 = 5.6 + 0.55 * i, k = S(t0, t0 + 0.52, t), to = [-1.56, 0.17 + 0.33 * i, 0.3]; const p = L3([-0.68, 1.15, 0.05], to, k); p[1] += 0.85 * sin(Math.PI * k); b.position.set(...p); b.rotation.z = (1 - k) * 4; pop(b, S(t0 - 0.05, t0 + 0.08, t) * (1 - S(8.6, 8.9, t))); });
    zs.forEach((z, i) => { const f = (t * 0.6 + i / 3) % 1; z.position.set(sx - 0.45 - 0.35 * f, 1.0 + 0.6 * f, 0.35); pop(z, sin(Math.PI * f) * env(t, 2.75, 2.95, 3.25, 3.45) * 1.2); });
  } };
}

// ---- kernel entry: a paper inspector, and the shadow that swaps the card while it looks away
function cardSwapper() {
  const [G, R] = stage(), ROBE = '#2f8f9d', SH = '#2a1745';
  floorbar(R, '#3b2a30', 0, 2.9);
  loose(bx(R, '#d9d2c0', 1.65, 1.95, 0.08, 0.62, 0.98, -0.65));
  // the shadow lies flat on the wall
  const sd = loose(grp(R, 1.02, 0, -0.57)); const sbody = grp(sd); sbody.scale.z = 0.14;
  rod(sbody, SH, [0, 0, 0], [0, 1.15, 0], 0.34, 0.13); const shead = grp(sbody, 0, 1.38, 0); ball(shead, SH, 0.27, 0, 0, 0, 1, 1.05, 0.15);
  for (const x of [-0.14, 0.14]) rod(shead, SH, [x * 0.8, 0.18, 0], [x * 2.1, 0.45, 0], 0.07, 0.005);
  const seyes = [-0.09, 0.09].map((x) => ball(shead, '#ffd84a', 0.05, x, 0.05, 0.06, 1, 0.6, 0.3));
  const grin = grp(shead, 0, -0.08, 0.06); tube(grin, '#f6f3ff', [[-0.14, 0.04, 0], [-0.06, -0.035, 0], [0.06, -0.035, 0], [0.14, 0.04, 0]], 0.022);
  const sarm = loose(grp(R)), s1 = link(sarm, SH, 0.04, 0.03), shand = grp(sarm); ball(shand, SH, 0.085, 0, 0, 0); for (const k of [-1, 0, 1]) rod(shand, SH, [0, 0, 0], [-0.19, 0.08 * k - 0.03, 0.02], 0.022, 0.006);
  // the desk and the card on it: a cup on one face, a bomb on the other
  const desk = loose(grp(R, 0.42, 0, 0.1)); rod(desk, '#8a6248', [0, 0, 0], [0, 0.45, 0], 0.07); bx(desk, '#a87a52', 0.6, 0.07, 0.45, 0, 0.47, 0);
  const cup = (p, z, s, face) => { const g = grp(p, 0, 0, z); g.rotation.y = face; bx(g, '#2f7fe0', 0.2 * s, 0.19 * s, 0.03, -0.03 * s, -0.02 * s, 0); add(g, new THREE.TorusGeometry(0.07 * s, 0.022 * s, 6, 16), '#2f7fe0', 0.09 * s, -0.02 * s, 0); for (const x of [-0.08, 0.02]) rod(g, '#2f7fe0', [x * s, 0.11 * s, 0], [(x + 0.03) * s, 0.2 * s, 0], 0.017 * s); return g; };
  const card = loose(grp(R, 0.42, 0.82, 0.12)); bx(card, '#fffdf2', 0.55, 0.62, 0.05, 0, 0, 0); cup(card, 0.038, 1.25, 0);
  const back = grp(card, 0, 0, -0.038); back.rotation.y = Math.PI; ball(back, INK, 0.15, 0, -0.05, 0, 1, 1, 0.18); rod(back, INK, [0.07, 0.07, 0], [0.13, 0.15, 0], 0.035); ball(back, '#ff5a3a', 0.06, 0.15, 0.19, 0, 1, 1, 0.3);
  const insp = loose(grp(R, -0.38, 0, 0.1)); rod(insp, ROBE, [0, 0, 0], [0, 1.15, 0], 0.36, 0.12);
  const head = grp(insp, 0, 1.4, 0); const face = ball(head, '#f6f3ff', 0.27, 0, 0, 0, 1, 1.12, 0.75); own(face);
  const ie = [-0.1, 0.1].map((x) => ball(head, INK, 0.043, x, 0.03, 0.2, 1, 1, 0.5)); add(head, new THREE.TorusGeometry(0.09, 0.018, 6, 20), '#ffd84a', 0.1, 0.03, 0.22); const mo = bx(head, INK, 0.1, 0.028, 0.03, 0, -0.14, 0.19);
  rod(head, INK, [0, 0.26, 0], [0, 0.42, 0], 0.19, 0.17); rod(head, INK, [0, 0.26, 0], [0, 0.29, 0], 0.3);
  const arm = loose(grp(R)), i1 = link(arm, '#f6f3ff', 0.035), stamp = grp(arm); ball(stamp, '#f6f3ff', 0.075, 0, 0, 0); rod(stamp, '#a8402c', [0, 0, 0], [0, -0.14, 0], 0.045); rod(stamp, '#e0483c', [0, -0.13, 0], [0, -0.21, 0], 0.12);
  const copy = loose(grp(R)); bx(copy, '#fffdf2', 0.36, 0.4, 0.04, 0, 0, 0); cup(copy, 0.033, 0.85, 0); const tick = grp(copy, 0.02, -0.01, 0.07); rod(tick, '#2fc05a', [-0.14, 0.01, 0], [-0.04, -0.11, 0], 0.035); rod(tick, '#2fc05a', [-0.04, -0.11, 0], [0.17, 0.15, 0], 0.035);
  const boom = loose(grp(R, 0.3, 0.9, 0.45)); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; ball(boom, i % 2 ? '#ff9a3a' : '#ffd84a', 0.17, cos(a) * 0.3, sin(a) * 0.26, 0); } ball(boom, '#fff6d0', 0.3, 0, 0, 0.05);
  const smoke = [0, 1, 2, 3].map((i) => loose(ball(R, '#4a4458', 0.15, 0, 0, 0)));
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const read1 = env(u, 0.03, 0.08, 0.12, 0.15), turn1 = env(u, 0.13, 0.18, 0.27, 0.31), slam1 = env(u, 0.31, 0.34, 0.37, 0.41), hurt = env(u, 0.35, 0.38, 0.47, 0.54);
    const read2 = env(u, 0.55, 0.59, 0.6, 0.63), turn2 = env(u, 0.66, 0.7, 0.75, 0.78), slam2 = env(u, 0.78, 0.81, 0.85, 0.9), smug = env(u, 0.84, 0.88, 0.94, 0.98);
    const soot = env(u, 0.35, 0.38, 0.5, 0.56);
    face.material.color.copy(C('#f6f3ff')).lerp(C('#6a6478'), soot);
    insp.rotation.z = -0.2 * (read1 + read2) + 0.14 * (turn1 + turn2) - 0.12 * slam1 + 0.3 * hurt + 0.02 * br + 0.07 * smug; insp.position.x = -0.38 - 0.2 * hurt;
    head.rotation.y = 0.55 * (read1 + read2) - 0.85 * (turn1 + turn2) + 0.3 * slam2; head.rotation.z = -0.1 * (read1 + read2) - 0.12 * smug; head.position.y = 1.4 + 0.012 * br;
    ie.forEach((e) => e.scale.set(1 + 0.8 * hurt, (1 + 0.8 * hurt) * blink(u, 8, 0.02, 0.5, 0.92), 0.5)); mo.scale.set(1 - 0.3 * hurt, 1 + 4 * hurt, 1);
    // the card on the desk: swapped while the inspector looks away, both times
    const flip = S(0.21, 0.27, u) - S(0.49, 0.55, u) + S(0.71, 0.76, u) - S(0.93, 0.98, u);
    card.rotation.y = Math.PI * flip; card.position.y = 0.82 + 0.16 * sin(Math.PI * flip) ** 2;
    const reach = env(u, 0.16, 0.215, 0.27, 0.32) + env(u, 0.66, 0.71, 0.76, 0.8);
    const sh = [sd.position.x - 0.12, 0.98, -0.52], tip = L3([sh[0] - 0.02, 0.7, -0.42], [0.66, 0.95, 0.12], reach); place(s1, sh, tip); shand.position.set(...tip);
    const giggle = env(u, 0.37, 0.4, 0.48, 0.53), sulk = env(u, 0.83, 0.88, 0.95, 0.99);
    sbody.rotation.z = 0.2 * reach - 0.09 * giggle * sin(u * TAU * 30) + 0.04 * sin(u * TAU * 3); sbody.scale.y = 1 + 0.08 * reach - 0.2 * sulk;
    shead.rotation.z = 0.25 * reach - 0.35 * sulk; grin.scale.set(1 + 0.4 * giggle, (1 + 1.6 * giggle) * (1 - 2 * sulk), 1); seyes.forEach((e) => e.scale.set(1, 0.6 * blink(u, 8, 0.07, 0.62) * (1 - 0.5 * sulk), 0.3));
    // stamp: held low on the left, raised, brought down on what it believes it read
    const hold = [insp.position.x - 0.45, 0.78 + 0.015 * br, 0.4];
    let hp = L3(hold, [-0.8, 1.05, 0.35], turn1);
    hp = L3(hp, [0.36, 1.4, 0.38], env(u, 0.27, 0.31, 0.32, 0.35)); hp = L3(hp, [0.4, 1.0, 0.42], env(u, 0.32, 0.345, 0.36, 0.41)); hp = L3(hp, [-0.95, 1.05, 0.35], hurt);
    hp = L3(hp, [-0.8, 1.05, 0.35], turn2); hp = L3(hp, [-0.3, 1.38, 0.55], env(u, 0.76, 0.79, 0.8, 0.83)); hp = L3(hp, [-0.32, 0.9, 0.62], env(u, 0.8, 0.825, 0.845, 0.89));
    const shl = [insp.position.x - 0.12, 0.98, 0.3]; place(i1, shl, hp); stamp.position.set(...hp); stamp.rotation.x = -1.3 * env(u, 0.8, 0.825, 0.845, 0.89);
    // the second time it takes its own copy before turning round
    const take = S(0.59, 0.66, u), give = S(0.91, 0.96, u);
    const cp = L3([0.42, 0.82, 0.18], [insp.position.x + 0.04, 0.68, 0.37], take); cp[1] += 0.25 * sin(Math.PI * take);
    copy.position.set(...cp); pop(copy, S(0.575, 0.61, u) * (1 - give)); pop(tick, S(0.835, 0.86, u));
    pop(boom, env(u, 0.342, 0.375, 0.4, 0.45) * 1.15); boom.rotation.z = u * 8;
    smoke.forEach((s, i) => { const k = S(0.37 + 0.015 * i, 0.55 + 0.015 * i, u); s.position.set(0.15 + 0.22 * (i - 1.5) - 0.2 * k, 0.95 + 0.85 * k, 0.45); pop(s, sin(Math.PI * k)); });
  } };
}

// ---- kernel entry: a gate post whose head has two faces, and shows the whole map only when someone is inside
function twoFacePost() {
  const [G, R] = stage(), A = '#e0483c', B = '#f4eee0';
  floorbar(R, '#2b2a38', 0, 2.7);
  const plates = [-1.1, -0.66, 0.66, 1.1].map((x, i) => { const p = loose(grp(R, x, 0, 0.18)); const t = own(bx(p, '#3a4358', 0.38, 0.06, 0.6, 0, 0.03, 0)); return { t, i, x }; });
  const post = grp(R); for (let i = 0; i < 6; i++) rod(post, i % 2 ? B : A, [0, i * 0.13, 0], [0, (i + 1) * 0.13, 0], 0.15); bx(post, '#4b5568', 0.55, 0.1, 0.5, 0, 0.05, 0);
  const head = grp(R, 0, 0, 0), drum = grp(head); rod(drum, '#8fa0c8', [0, -0.46, 0], [0, 0.46, 0], 0.56); rod(drum, '#ffd84a', [0, 0.46, 0], [0, 0.54, 0], 0.6); rod(drum, '#ffd84a', [0, -0.54, 0], [0, -0.46, 0], 0.6); ball(drum, '#ffd84a', 0.09, 0, 0.6, 0); rod(head, '#8a2a24', [0, -0.74, 0], [0, -0.5, 0], 0.1);
  // sleepy side: one small shuttered window
  const fa = grp(drum, 0, 0, 0.56); bx(fa, '#c9d2ea', 0.5, 0.4, 0.05, 0, 0.05, 0); bx(fa, INK, 0.38, 0.28, 0.03, 0, 0.05, 0.025); const sh = [0.13, -0.03].map((y) => bx(fa, '#7a86aa', 0.4, 0.13, 0.04, 0, y, 0.05)); bx(fa, INK, 0.2, 0.035, 0.03, 0, -0.27, 0.01);
  // full side: a lit map and many eyes
  const fbw = grp(drum); fbw.rotation.y = Math.PI; const fb = grp(fbw, 0, 0, 0.56); bx(fb, '#12301f', 0.66, 0.42, 0.05, 0, -0.14, 0); const cells = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cells.push(bx(fb, (i + j) % 3 ? '#4cff8a' : '#c8ff6a', 0.12, 0.09, 0.03, -0.23 + i * 0.153, -0.27 + j * 0.125, 0.035));
  const eyes = [[-0.27, 0.22, 0.13], [0.0, 0.33, 0.15], [0.27, 0.22, 0.13]].map(([x, y, r]) => eye(fb, x, y, -0.01, r));
  const v = mote(R);
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const x = kf(u, [[0, -1.12], [0.06, -1.12], [0.27, -0.62], [0.42, -0.62], [0.54, 0.85], [0.62, 0.85], [0.84, -1.12], [1, -1.12]]);
    const moving = env(u, 0.06, 0.09, 0.24, 0.27) + env(u, 0.42, 0.45, 0.51, 0.54) + env(u, 0.62, 0.65, 0.81, 0.84);
    v.set(x, u * 14 * moving, kf(u, [[0, 1], [0.56, 1], [0.64, -1], [0.88, -1], [0.95, 1], [1, 1]]), 0.6); pop(v.g, 1.22);
    const turn = S(0.3, 0.4, u) - S(0.82, 0.92, u), wind = -0.3 * bump(u, 0.26, 0.31) + 0.14 * bump(u, 0.39, 0.45) + 0.3 * bump(u, 0.77, 0.83) - 0.14 * bump(u, 0.91, 0.97);
    head.position.set(0, 1.3 + 0.012 * br + 0.14 * bump(u, 0.3, 0.4) + 0.1 * bump(u, 0.82, 0.92), 0); head.rotation.y = Math.PI * turn + wind + 0.16 * (x + 0.3) * (1 - turn) * 0.7 + 0.14 * turn * x;
    head.rotation.z = 0.04 * sin(u * TAU * 2) * (1 - turn);
    const peek = env(u, 0.22, 0.27, 0.3, 0.34); sh[0].position.y = 0.13 + 0.06 * peek; sh[1].position.y = -0.03 - 0.05 * peek + 0.008 * br;
    eyes.forEach((e, i) => { const open = S(0.37 + 0.035 * i, 0.42 + 0.035 * i, u) * (1 - S(0.8, 0.84, u)); e.scale.y = max(0.08, open) * blink(u, 7, 0.64 + 0.02 * i); e.userData.look(x < 0 ? 0.8 : -0.8, -0.7); });
    cells.forEach((c, i) => pop(c, 0.35 + 0.65 * env(u, 0.38 + 0.008 * i, 0.43 + 0.008 * i, 0.78, 0.84) + 0.1 * sin(u * TAU * 8 + i)));
    plates.forEach((p) => { const d = Math.abs(p.x) > 0.9 ? 0.06 : 0; const on = env(u, 0.4 + d, 0.47 + d, 0.8 - d, 0.86 - d); p.t.material.color.copy(C('#3a4358')).lerp(C('#6dffb0'), on); p.t.position.y = 0.03 + 0.06 * bump(u, 0.4 + d, 0.48 + d); });
  } };
}

// ---- kernel entry: a post box that answers a request it cannot meet with a numbered tag
function slipMouth() {
  const [G, R] = stage(), RED = '#e0483c', DK = '#8c2a2a';
  floorbar(R, '#2b2a38', 0, 2.7);
  const box = loose(grp(R, -0.3, 0, 0)), trunk = grp(box, 0, 0.12, 0);
  rod(box, INK, [0, 0, 0], [0, 0.18, 0], 0.46); rod(trunk, RED, [0, 0.05, 0], [0, 1.15, 0], 0.43);
  const cap = grp(trunk, 0, 1.15, 0); rod(cap, DK, [0, 0, 0], [0, 0.1, 0], 0.54); ball(cap, RED, 0.45, 0, 0.09, 0, 1, 0.42, 1);
  const front = grp(trunk, 0.12, 0, 0.37); front.rotation.y = 0.3;
  const dial = grp(front, 0, 0.9, 0.04); rod(dial, '#ffd84a', [0, 0, -0.04], [0, 0, 0.05], 0.18); const de = eye(dial, 0, 0, 0.04, 0.13);
  bx(front, INK, 0.44, 0.14, 0.06, 0, 0.6, 0.03); const flap = grp(front, 0, 0.68, 0.07); bx(flap, DK, 0.5, 0.11, 0.07, 0, -0.055, 0); const tongue = grp(front, 0, 0.56, 0.05);
  bx(front, INK, 0.42, 0.3, 0.03, 0, 0.28, 0.02); const door = grp(front, -0.21, 0.28, 0.05); bx(door, DK, 0.42, 0.31, 0.035, 0.21, 0, 0);
  const tags = [-0.11, 0.02, 0.14].map((x, i) => bx(front, ['#ffd84a', '#8ff0ff', '#f4eee0'][i], 0.09, 0.2, 0.02, x, 0.27, 0.045));
  const arms = [-1, 1].map((k) => { const g = loose(grp(R)); return { k, a: link(g, DK, 0.045), b: link(g, DK, 0.038), e: ball(g, DK, 0.065, 0, 0, 0), h: ball(g, '#f4eee0', 0.095, 0, 0, 0) }; });
  const flying = [0, 1, 2].map((i) => loose(bx(R, ['#ffd84a', '#8ff0ff', '#f4eee0'][i], 0.13, 0.17, 0.03, 0, 0, 0)));
  const tag = loose(grp(R)); bx(tag, '#ffd84a', 0.46, 0.34, 0.04, 0, 0, 0); ball(tag, INK, 0.025, -0.19, 0.12, 0.025); glyph(tag, '-', -0.1, -0.01, 0.035, INK, 0.055); glyph(tag, '2', 0.08, -0.01, 0.035, INK, 0.055);
  const ask = loose(grp(R)); bx(ask, '#f4eee0', 0.4, 0.34, 0.03, 0, 0, 0); bx(ask, '#2f7fe0', 0.16, 0.22, 0.02, -0.08, 0, 0.022); bx(ask, '#f4eee0', 0.025, 0.2, 0.02, -0.13, 0, 0.035); glyph(ask, '?', 0.1, 0, 0.035, INK, 0.048);
  const v = mote(R);
  return { G, tick(u) {
    const br = sin(u * TAU * 4);
    const x = kf(u, [[0, 1.18], [0.04, 1.18], [0.2, 0.62], [0.66, 0.62], [0.73, 0.62], [0.9, 1.18], [1, 1.18]]);
    const moving = env(u, 0.04, 0.07, 0.17, 0.2) + env(u, 0.73, 0.76, 0.87, 0.9);
    v.set(x, u * 14 * moving, kf(u, [[0, -1], [0.68, -1], [0.75, 1], [0.94, 1], [1, -1]]), 0.55); const seen = S(0.03, 0.08, u) * (1 - S(0.86, 0.91, u)); pop(v.g, seen);
    const ap = [x - 0.08, 0.68 + 0.05 * bump(u, 0.2, 0.26), 0.75]; ask.position.set(...ap); pop(ask, S(0.14, 0.2, u) * (1 - S(0.54, 0.6, u)));
    const look = env(u, 0.18, 0.24, 0.3, 0.34), rum = env(u, 0.32, 0.37, 0.48, 0.52), shrug = env(u, 0.52, 0.57, 0.6, 0.64), give = env(u, 0.62, 0.68, 0.73, 0.79);
    const wig = sin(u * TAU * 26) * rum;
    trunk.rotation.z = -0.09 * look - 0.05 * wig + 0.1 * shrug - 0.07 * give; trunk.scale.set(1 - 0.015 * br, 1 + 0.015 * br - 0.07 * shrug + 0.08 * bump(u, 0.59, 0.65), 1);
    cap.position.y = 1.15 + 0.22 * shrug + 0.05 * bump(u, 0.24, 0.3) * 1; cap.rotation.z = 0.2 * shrug;
    dial.rotation.y = 0.5 * look - 0.3 * rum; de.userData.look(kf(u, [[0, 0], [0.18, 0.9], [0.32, 0.9], [0.36, -0.6], [0.42, 0.3], [0.47, -0.6], [0.54, 0], [0.62, 0.8], [0.8, 0.8], [0.9, 0]]), -0.8 * rum + 0.7 * shrug - 0.3 * look);
    de.scale.y = blink(u, 6.5, 0.1, 0.56, 0.84);
    flap.rotation.x = -0.9 * env(u, 0.22, 0.26, 0.28, 0.32) - 1.2 * give - 0.2 * bump(u, 0.8, 0.86);
    door.rotation.y = -1.9 * env(u, 0.31, 0.36, 0.49, 0.54);
    arms.forEach((c) => {
      const shp = [-0.3 + c.k * 0.42, 0.72, 0.16];
      let h = [-0.3 + c.k * 0.65, 0.42 + 0.02 * br, 0.3];
      h = L3(h, [-0.3 + c.k * 0.12 + 0.1, 0.4 + 0.13 * c.k * wig, 0.58], rum);
      h = L3(h, [-0.3 + c.k * 0.8, 1.15, 0.3], shrug);
      if (c.k === 1) h = L3(h, [0.16, 0.74, 0.68], give);
      const e = L3(shp, h, 0.5); e[0] += c.k * 0.14; e[1] -= 0.08; place(c.a, shp, e); place(c.b, e, h); c.e.position.set(...e); c.h.position.set(...h);
    });
    flying.forEach((f, i) => { const k = S(0.37 + 0.04 * i, 0.5 + 0.04 * i, u); f.position.set(-0.3 + (i - 1) * 0.65 * k - 0.1, 0.35 + 1.5 * k - 1.3 * k * k, 0.62); f.rotation.z = k * 7 * (i - 1.2); pop(f, sin(Math.PI * k) ** 0.5 || 0); });
    const out = S(0.59, 0.66, u), pass = S(0.67, 0.73, u);
    let tp = L3([-0.18, 0.55, 0.45], [0.3, 0.84, 0.82], out); tp = L3(tp, [x - 0.1, 0.72, 0.78], pass);
    tag.position.set(...tp); tag.rotation.z = 0.12 * sin(u * TAU * 10) * env(u, 0.65, 0.68, 0.72, 0.76); pop(tag, out * (1 - S(0.86, 0.91, u)) * 1.1);
  } };
}

// ---- kernel VFS: a giant that is nothing but an outline. It jumps on the high end of a seesaw and one pebble holds it up; a small visitor
// dives into one of its holes and comes out with a nought.
function longShadow() {
  const [G, R] = stage(), H = '#b9a6ff', H2 = '#7a62d8', BR = '#565064', T = 9;
  floorbar(R, '#3b2a30', 0, 3.6);
  const stand = loose(grp(R, -0.25, 0, 0)); rod(stand, BR, [0, 0, 0], [0, 0.34, 0], 0.26, 0.05);
  const tilt = 0.33, beam = grp(stand, 0, 0.36, 0); beam.rotation.z = tilt; bx(beam, '#d8dce8', 2.1, 0.09, 0.4, 0, 0, 0); for (const x of [-1.0, 1.0]) bx(beam, '#8a8fa8', 0.1, 0.13, 0.42, x, 0.03, 0);
  const rock = grp(beam, -0.78, 0.28, 0); add(rock, new THREE.DodecahedronGeometry(0.29), '#8d8f9c').scale.set(1.15, 0.85, 1); add(rock, new THREE.DodecahedronGeometry(0.15), '#a9abb8', 0.19, -0.07, 0.14);
  const me = loose(grp(R)), body = grp(me);
  const half = [[0, 0.66], [0.16, 0.04], [0.46, 0.04], [0.38, 0.72], [0.36, 1.02], [0.45, 1.34], [0.64, 0.74], [0.84, 0.82], [0.62, 1.58], [0.26, 1.7], [0.38, 1.94], [0.27, 2.19], [0, 2.28]];
  for (const k of [-1, 1]) for (let i = 0; i < half.length - 1; i++) { const a = [k * half[i][0], half[i][1], 0], b = [k * half[i + 1][0], half[i + 1][1], 0]; rod(body, H, a, b, 0.052); ball(body, H, 0.052, ...b); }
  ball(body, H, 0.052, 0, 0.66, 0);
  const lumps = [bx(body, '#ffb45a', 0.2, 0.17, 0.12, -0.31, 0.17, 0), bx(body, '#ffb45a', 0.22, 0.2, 0.12, 0.4, 1.52, 0)];
  const eyes = [-0.13, 0.13].map((x) => eye(body, x, 1.97, 0.02, 0.11, '#fffbe0'));
  // the hole the visitor uses: it opens in the empty middle
  const hole = grp(body, 0, 1.1, -0.03); add(hole, new THREE.CylinderGeometry(0.27, 0.27, 0.02, 28), '#05040c').rotation.x = Math.PI / 2; add(hole, new THREE.TorusGeometry(0.28, 0.04, 8, 28), H2);
  const v = mote(R);
  const zero = loose(grp(R)); add(zero, new THREE.TorusGeometry(0.2, 0.075, 8, 24), '#8ff0ff').scale.set(0.85, 1.2, 1);
  return { G, tick(u) {
    const t = u * T, br = sin(TAU * t * 4 / T);
    // two jumps: from the floor onto the high end, then higher on the spot; the beam never stirs
    const k1 = S(1.3, 1.95, t), k2 = S(3.0, 3.75, t), back = S(7.8, 8.45, t), on = k1 - back;
    const floorAt = [1.22, 0.02, 0], seat = [0.45, 0.36 + sin(tilt) * 0.72 + 0.04, 0];
    const p = L3(floorAt, seat, on); p[1] += 0.55 * sin(Math.PI * k1) * (k1 < 1 ? 1 : 0) + 0.38 * sin(Math.PI * k2) * (k2 < 1 ? 1 : 0) + 0.45 * sin(Math.PI * back) * (back < 1 ? 1 : 0);
    const squat = bump(t, 1.0, 1.4) + bump(t, 1.88, 2.25) + bump(t, 2.75, 3.1) + bump(t, 3.68, 4.1) + bump(t, 7.55, 7.9) + bump(t, 8.38, 8.75), sag = env(t, 4.1, 4.5, 4.8, 5.1);
    body.position.set(...p); body.scale.set(0.93 * (1 + 0.14 * squat + 0.06 * sag), 0.93 * (1 - 0.17 * squat - 0.07 * sag + 0.015 * br), 1); body.rotation.z = 0.025 * sin(TAU * t * 3 / T);
    const down = env(t, 2.2, 2.5, 2.7, 2.95) + env(t, 4.0, 4.35, 4.8, 5.1), peek = env(t, 0.3, 0.6, 1.0, 1.2), belly = env(t, 5.3, 5.55, 7.2, 7.5);
    eyes.forEach((e) => { e.userData.look(-0.9 * (down + peek), -0.85 * down - 0.3 * peek - 0.9 * belly); e.scale.y = blink(u, T, 0.2, 2.7, 4.5, 8.8); });
    lumps.forEach((b, i) => { b.rotation.z = 0.06 * sin(TAU * t * 5 / T + i * 2); });
    pop(hole, env(t, 4.75, 5.05, 7.5, 7.8));
    // the visitor: hops into the hole, is gone, comes out holding a nought
    const hc = [p[0], p[1] + 1.1 * 0.93, 0], wait = [0.25, 0, 0.9], show = [1.6, 0, 0.8];
    const inn = S(4.85, 5.3, t), out = S(6.0, 6.45, t), home = S(7.55, 8.2, t);
    let vp = wait, sc = 1;
    if (t >= 4.85 && t < 6.0) { vp = L3(wait, [hc[0], hc[1] - 0.25, 0.12], inn); vp[1] += 0.45 * sin(Math.PI * inn); sc = 1 - S(5.6, 5.95, t); vp[1] += 0.2 * S(5.6, 5.95, t); }
    else if (t >= 6.0) { vp = L3([hc[0], hc[1] - 0.25, 0.12], show, out); vp[1] += 0.45 * sin(Math.PI * out); sc = S(0, 0.3, out); if (t >= 7.55) { vp = L3(show, wait, home); vp[1] += 0.2 * sin(Math.PI * home); } }
    v.set(vp[0], u * 9, t < 6.0 ? (t < 4.85 ? -0.7 : 0.3) : t < 7.55 ? 0 : -0.6 * (1 - S(8.2, 8.5, t)), vp[2]); v.g.position.y = vp[1]; if (t < 4.6) v.g.rotation.y = 0; pop(v.g, sc * 1.25);
    const hop = 0.12 * bump(t, 6.5, 6.9);
    let z = [vp[0], vp[1] + 0.88 + hop, vp[2]]; if (t >= 7.35) z = L3([show[0], show[1] + 0.88, show[2]], [hc[0], hc[1], 0.1], S(7.35, 7.75, t)); if (t >= 7.35) z[1] += 0.35 * sin(Math.PI * S(7.35, 7.75, t));
    zero.position.set(...z); zero.rotation.z = 0.12 * sin(t * 6) * env(t, 6.4, 6.6, 7.1, 7.3); pop(zero, S(6.05, 6.45, t) * (1 - S(7.55, 7.78, t)) * (1.3 + 0.15 * bump(t, 6.4, 6.8)));
  } };
}

// ---- kernel VFS: a patched sack that gathers boxes that lost their names, and numbers them
function lostFound() {
  const [G, R] = stage(), SK = '#7fae8c', SK2 = '#4f7a62';
  floorbar(R, '#3b2a30', 0, 3.0);
  const lamp = loose(grp(R, -1.5, 0, -0.15)); rod(lamp, '#565064', [0, 0, 0], [0, 1.25, 0], 0.035); rod(lamp, '#565064', [0, 1.25, 0], [0.3, 1.35, 0], 0.03); rod(lamp, '#ffd84a', [0.3, 1.22, 0], [0.3, 1.38, 0], 0.2, 0.07);
  loose(bx(R, '#c99a3a', 0.95, 0.06, 0.45, -1.15, 0.03, 0.45));
  const sack = loose(grp(R)), bag = grp(sack, 0, 0.85, -0.1);
  ball(bag, SK, 0.58, 0, 0, 0, 1, 1.02, 0.8); rod(bag, SK, [0, 0.42, 0], [0, 0.72, 0], 0.3, 0.13); rod(bag, '#c9a24a', [0, 0.68, 0], [0, 0.75, 0], 0.17); for (const [x, z] of [[-0.12, 0], [0.04, 0.05], [0.14, -0.03]]) rod(bag, SK, [x * 0.5, 0.73, z], [x * 1.7, 0.98, z], 0.06, 0.1);
  for (const [x, y, c] of [[-0.3, -0.2, '#b57a6a'], [0.3, -0.27, '#8a7ab0']]) { const q = bx(bag, c, 0.22, 0.2, 0.05, x, y, 0.4); q.rotation.z = x * 1.3; }
  const btn = grp(bag, 0.18, 0.17, 0.45); rod(btn, '#f4eee0', [0, 0, -0.03], [0, 0, 0.04], 0.14); for (const [x, y] of [[-0.04, 0.03], [0.04, -0.03]]) ball(btn, INK, 0.028, x, y, 0.045);
  bx(bag, INK, 0.3, 0.025, 0.03, 0.02, -0.08, 0.47); for (let i = 0; i < 4; i++) bx(bag, INK, 0.022, 0.09, 0.03, -0.09 + i * 0.073, -0.08, 0.48);
  const peeks = [[-0.52, 0.16, 0.12], [0.5, 0.26, -0.1]].map(([x, y, z]) => { const q = bx(bag, '#e8b45a', 0.19, 0.19, 0.19, x, y, z); q.rotation.z = 0.5; return q; });
  const legs = [-0.25, 0.25].map((x) => ({ x, a: link(sack, '#c9a24a', 0.045), f: ball(sack, '#c9a24a', 0.11, 0, 0, 0, 1.4, 0.55, 1.1) }));
  const hook = loose(grp(R)), h1 = link(hook, '#d8dce8', 0.045), h2 = link(hook, '#d8dce8', 0.04), elb = ball(hook, '#d8dce8', 0.065, 0, 0, 0), claw = grp(hook); add(claw, new THREE.TorusGeometry(0.11, 0.03, 8, 18, Math.PI * 1.4), '#d8dce8', 0, -0.11, 0).rotation.z = Math.PI * 0.6;
  const HOME = [0.55, 0.98, 1.41], DEST = [-1.45, -1.15, -0.85];
  const boxes = HOME.map((_, i) => { const g = loose(grp(R)); bx(g, '#e8b45a', 0.3, 0.3, 0.26, 0, 0, 0); bx(g, '#8a5a2a', 0.31, 0.05, 0.27, 0, 0.12, 0); const tag = loose(grp(R)); bx(tag, '#f4eee0', 0.24, 0.14, 0.03, 0, 0, 0); for (const y of [0.025, -0.03]) bx(tag, INK, 0.16, 0.025, 0.02, 0, y, 0.022); const num = grp(g, 0, -0.02, 0.15); bx(num, '#f4eee0', 0.2, 0.22, 0.02, 0, 0, -0.01); glyph(num, i + 1, 0, 0, 0.01, INK, 0.038); return { g, tag, num, i }; });
  const T = [0.2, 0.39, 0.58];
  return { G, tick(u) {
    const br = sin(u * TAU * 5), crash = env(u, 0.05, 0.07, 0.11, 0.16), shake = sin(u * TAU * 34) * crash;
    R.position.x = 0.04 * shake;
    const sx = kf(u, [[0, -0.35], [0.14, -0.35], [0.2, 0.15], [0.31, -0.6], [0.39, 0.4], [0.5, -0.45], [0.58, 0.65], [0.69, -0.3], [0.8, -0.35], [1, -0.35]]);
    const walking = env(u, 0.14, 0.17, 0.77, 0.81), step = sin(u * TAU * 24) * walking;
    sack.position.set(sx, 0, 0); bag.position.y = 0.85 + 0.02 * br + 0.05 * Math.abs(step) + 0.1 * bump(u, 0.06, 0.13); bag.rotation.z = 0.08 * step - 0.14 * env(u, 0.14, 0.18, 0.2, 0.24); bag.scale.set(1 - 0.015 * br, 1 + 0.02 * br + 0.08 * bump(u, 0.82, 0.9), 1);
    legs.forEach((l, i) => { const lift = max(0, i ? step : -step), ft = [l.x + 0.1 * (i ? step : -step), 0.06 + 0.13 * lift, 0.05]; place(l.a, [l.x * 0.8, bag.position.y - 0.45, -0.05], ft); l.f.position.set(...ft); });
    btn.rotation.z = kf(u, [[0, 0], [0.08, 6], [0.16, 6.3], [0.8, 6.3], [1, TAU]]); btn.position.x = 0.18 + 0.05 * S(0.08, 0.14, u) * (1 - S(0.72, 0.8, u)); pop(btn, 1 + 0.35 * bump(u, 0.07, 0.15) + 0.2 * bump(u, 0.82, 0.9));
    peeks.forEach((q, i) => pop(q, 1 + 0.12 * sin(u * TAU * 6 + i * 2)));
    const shp = [sx + 0.45, bag.position.y + 0.02, 0.28];
    let tipT = [sx + 0.8, bag.position.y + 0.1 + 0.03 * br, 0.4];
    boxes.forEach((b) => {
      const t = T[b.i], grab = S(t - 0.015, t + 0.02, u), carry = S(t + 0.025, t + 0.11, u), from = [HOME[b.i], 0.15, 0.3], to = [DEST[b.i], 0.21, 0.5];
      let p = L3(from, to, carry); p[1] += 0.95 * sin(Math.PI * carry); p[2] += 0.5 * sin(Math.PI * carry);
      p[1] += 0.14 * bump(u, 0.06 + 0.008 * b.i, 0.12 + 0.008 * b.i);
      b.g.position.set(...p); b.g.rotation.z = 0.35 * sin(u * TAU * 34 + b.i) * crash; pop(b.g, 1 - S(0.87, 0.92, u) + S(0.93, 0.98, u));
      if (u > 0.93) b.g.position.set(HOME[b.i], 0.15 + 0.5 * (1 - S(0.93, 0.98, u)), 0.3);
      pop(b.num, S(t + 0.105, t + 0.13, u) * (u > 0.93 ? 0 : 1) * (1 + 0.8 * bump(u, t + 0.11, t + 0.16)));
      // the name tag flies off in the crash
      const off = S(0.07 + 0.012 * b.i, 0.19 + 0.012 * b.i, u), back = S(0.93, 0.98, u);
      const tp = u < 0.93 ? [HOME[b.i] + 0.25 * off, 0.37 + 1.5 * off, 0.45] : [HOME[b.i], 0.37 + 0.5 * (1 - back), 0.45];
      b.tag.position.set(...tp); b.tag.rotation.z = (u < 0.93 ? off * (5 + b.i) : 0); pop(b.tag, u < 0.93 ? 1 - S(0.11, 0.2, u) : back);
      const reach = env(u, t - 0.045, t - 0.005, t + 0.095, t + 0.125);
      tipT = L3(tipT, [p[0], p[1] + 0.32 - 0.04 * grab, p[2]], reach);
    });
    const e = L3(shp, tipT, 0.5); e[1] += 0.3; e[2] += 0.08 + 0.55 * S(0, 0.7, shp[0] - tipT[0]); place(h1, shp, e); place(h2, e, tipT); elb.position.set(...e); claw.position.set(...tipT);
  } };
}

// ---- kernel VFS: a walking lectern with a shut book for a head, written only while someone looks
function emptyBook() {
  const [G, R] = stage(), COV = '#2f8f7a', PAGE = '#fbf5e2', WOOD = '#c98a4a';
  floorbar(R, '#3b2a30', 0, 2.9);
  const me = loose(grp(R, 0.32, 0, 0)), legs = [-0.26, 0.26].map((x) => ({ x, a: link(me, WOOD, 0.055), f: ball(me, '#8a5a2a', 0.13, 0, 0, 0, 1.4, 0.55, 1.2) }));
  const top = grp(me); rod(top, WOOD, [0, 0, -0.05], [0, 0.42, -0.05], 0.085); bx(top, WOOD, 0.8, 0.09, 0.4, 0, 0.45, 0);
  const book = grp(top, 0, 0.98, 0);
  bx(book, '#1f5f52', 1.1, 1.02, 0.08, 0, 0, -0.11); bx(book, PAGE, 1.0, 0.98, 0.14, 0, 0, -0.01);
  const covers = [-1, 1].map((k) => { const h = grp(book, k * 0.53, 0, 0.085); bx(h, COV, 0.53, 0.88, 0.05, -k * 0.265, 0, 0); bx(h, '#ffd84a', 0.05, 0.88, 0.02, -k * 0.5, 0, 0.03); const o = grp(h, -k * 0.34, 0, 0.04); return { h, k, o }; });
  for (const c of covers) { tube(c.o, '#ffd84a', [[0.1, 0.17, 0], [0.04, 0.1, 0], [-0.04, 0.1, 0], [-0.1, 0.17, 0]].map((q) => [q[0] + c.k * 0.06, q[1], q[2]]), 0.03); }
  const zero = grp(book, 0, 0, 0.17); bx(zero, '#1f5f52', 0.24, 0.3, 0.03, 0, -0.26, 0); glyph(zero, '0', 0, -0.26, 0.03, '#ffd84a', 0.047);
  // what gets written: the visitor, and a clock
  const pm = grp(book, -0.23, -0.03, 0.075); ball(pm, '#2a2540', 0.15, 0, 0, 0, 1, 1, 0.15); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; ball(pm, '#2a2540', 0.045, cos(a) * 0.145, sin(a) * 0.145, 0, 1, 1, 0.3); } for (const x of [-0.055, 0.055]) { ball(pm, '#ffffff', 0.045, x, 0.02, 0.03, 1, 1, 0.3); ball(pm, INK, 0.022, x - 0.01, 0.02, 0.045, 1, 1, 0.3); } for (const x of [-0.06, 0.06]) rod(pm, '#2a2540', [x, -0.13, 0], [x, -0.25, 0], 0.018);
  const clock = grp(book, 0.23, 0.01, 0.075); add(clock, new THREE.TorusGeometry(0.18, 0.026, 8, 28), '#c0392b', 0, 0, 0); const hand = grp(clock, 0, 0, 0.01); rod(hand, INK, [0, 0, 0], [0, 0.14, 0], 0.022, 0.012); ball(clock, INK, 0.035, 0, 0, 0.015);
  const v = mote(R);
  return { G, tick(u) {
    const br = sin(u * TAU * 4);
    const x = kf(u, [[0, -1.15], [0.05, -1.15], [0.18, -0.62], [0.42, -0.62], [0.5, -1.15], [0.54, -1.15], [0.62, -0.62], [0.8, -0.62], [0.94, -1.15], [1, -1.15]]);
    const moving = env(u, 0.05, 0.08, 0.15, 0.18) + env(u, 0.42, 0.45, 0.46, 0.49) + env(u, 0.55, 0.58, 0.59, 0.62) + env(u, 0.8, 0.83, 0.91, 0.94);
    v.set(x, u * 18 * moving, kf(u, [[0, 1], [0.4, 1], [0.46, -1], [0.52, -1], [0.57, 1], [0.78, 1], [0.84, -1], [0.96, -1], [1, 1]]), 0.45);
    const open = env(u, 0.19, 0.27, 0.4, 0.48) + env(u, 0.6, 0.67, 0.8, 0.87), near = env(u, 0.14, 0.2, 0.4, 0.46) + env(u, 0.57, 0.63, 0.8, 0.86);
    const stir = bump(u, 0.16, 0.21) + bump(u, 0.58, 0.63);
    const shuf = bump(u, 0.47, 0.57) + bump(u, 0.87, 0.99), st = sin(u * TAU * 28) * shuf;
    top.position.y = 0.58 + 0.018 * br + 0.07 * open - 0.05 * stir + 0.04 * Math.abs(st);
    legs.forEach((l, i) => { const lift = max(0, i ? st : -st), ft = [l.x * 1.15, 0.07 + 0.14 * lift, 0.08]; place(l.a, [l.x * 0.2, top.position.y + 0.03, -0.05], ft); l.f.position.set(...ft); });
    book.rotation.z = 0.11 * near - 0.05 * stir + 0.05 * st + 0.015 * br; book.rotation.y = -0.22 * near;
    covers.forEach((c) => { c.h.rotation.y = c.k * 2.35 * open + c.k * 0.035 * (br + 1); c.o.scale.setScalar(max(0.001, 1 - open)); });
    pop(zero, 1 - open);
    const d1 = S(0.25, 0.31, u) * (1 - S(0.4, 0.44, u)) + S(0.65, 0.7, u) * (1 - S(0.8, 0.84, u));
    const d2 = S(0.29, 0.35, u) * (1 - S(0.4, 0.44, u)) + S(0.69, 0.74, u) * (1 - S(0.8, 0.84, u));
    pop(pm, d1 * 1.1); pm.rotation.z = 0.06 * sin(u * TAU * 9); pop(clock, d2 * 1.15);
    hand.rotation.z = -(u < 0.5 ? 0.9 + 1.2 * S(0.35, 0.4, u) : 3.9 + 1.2 * S(0.74, 0.8, u));
  } };
}

sketch('stone-sleeper-kernel', stoneSleeper, 1.45, 1.05, 0, 9);
sketch('patch-walker-kernel', patchWalker, 1.42, 1.08, 0, 6);
sketch('two-part-porter-kernel', twoPartPorter, 1.5, 1.18, 0, 9);
sketch('card-swapper-kernel-entry', cardSwapper, 1.25, 0.95, 0, 9);
sketch('two-face-post-kernel-entry', twoFacePost, 1.2, 0.95, 0, 7);
sketch('slip-mouth-kernel-entry', slipMouth, 1.15, 0.9, 0, 7);
sketch('long-shadow-kernel-vfs', longShadow, 1.9, 1.45, 0, 9);
sketch('lost-found-sack-kernel-vfs', lostFound, 1.36, 0.85, 0, 8);
sketch('made-on-look-kernel-vfs', emptyBook, 1.35, 1.0, 0, 8);

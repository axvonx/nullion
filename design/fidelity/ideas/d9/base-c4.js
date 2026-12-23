// A copy of another set's models, so that signs can be added here (made for d9).
// Set c4: simple critters for Drivers, Bus fabric and Firmware. Each model's x is the picture's left to right and +z looks at you.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK } from '../lib/kit.js';
export const REG = {};
const sketch = (id, make) => { REG[id] = make; };
const PI = Math.PI;
const CY = '#55ffff', CY2 = '#1f9db0', MG = '#ff55ff', MG2 = '#a8309e', WH = '#f4f6ff', GR = '#5a6277', DK = '#2b3044';
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
/** eased keyframes [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.85 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const C1 = new THREE.Color(), C2 = new THREE.Color();
const mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const stage = (turn = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; return { G, R }; };
const prop = (p, x = 0, y = 0, z = 0) => { const g = grp(p, x, y, z); g.userData.detached = true; return g; };
/** a jointed leg from a hip to a foot on the floor */
function leg(p, c, shoeC, r = 0.06) {
  const g = grp(p), a = link(g, c, r), b = link(g, c, r), knee = ball(g, c, r * 1.25, 0, 0, 0), shoe = ball(g, shoeC, r * 1.8, 0, 0, 0, 1.45, 0.65, 1);
  return (hip, foot, out = 0.1) => { const at = [foot[0], foot[1] + r * 1.1, foot[2]], k = [(hip[0] + at[0]) / 2 + out, (hip[1] + at[1]) / 2, (hip[2] + at[2]) / 2]; place(a, hip, k); place(b, k, at); knee.position.set(...k); shoe.position.set(at[0] + 0.03, at[1], at[2]); };
}
/** an eye: a white disc that looks along +z, with a pupil that moves */
function eye(p, at, r) { const e = grp(p, ...at); ball(e, WH, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = open; } }; }
const shape = (p, c, pts, depth, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false }), c, x, y, z);

// ================= drivers: the backstep, one bot and three blocks
function backstep() {
  const { G, R } = stage();
  const BX = -0.45, H = 0.28;
  const bot = grp(R), body = grp(bot), legs = [leg(bot, CY2, CY, 0.065), leg(bot, CY2, CY, 0.065)];
  ball(body, WH, 0.36, 0, 0, 0, 1, 0.92, 0.95);
  add(body, new THREE.CylinderGeometry(0.22, 0.26, 0.09, 24), '#b9c0d8', 0, 0.32, 0);
  const face = eye(body, [0.07, 0.02, 0.33], 0.17);
  const upper = link(R, CY2, 0.075), fore = link(R, CY2, 0.07), shoulder = ball(R, CY, 0.12, 0, 0, 0), elbow = ball(R, CY, 0.095, 0, 0, 0), hand = ball(R, MG, 0.1, 0, 0, 0);
  const SEG = 0.6;
  const rest = [BX + 0.6, 0.42, 0.28];
  const blocks = [MG, CY, '#ffd45c'].map((c) => { const g = prop(R); bx(g, c, H, H, H, 0, 0, 0); bx(g, WH, H * 0.5, 0.05, 0.02, 0, 0, H / 2 + 0.005); return g; });
  const home = [0.74, 0.43, 0.12].map((x) => [x, H / 2]), up = [0, 1, 2].map((i) => [BX, 0.79 + H / 2 + i * H]);
  // [start, block, to the head?]
  const moves = [[0.02, 0, 1], [0.15, 1, 1], [0.28, 2, 1], [0.53, 2, 0], [0.66, 1, 0], [0.79, 0, 0]];
  const carry = (i, k) => { const a = home[i], b = up[i], top = b[1] + 0.12; return [L(a[0], b[0], S(0.3, 0.85, k)), L(L(a[1], top, S(0, 0.45, k)), b[1], S(0.8, 1, k))]; };
  const hold = (p) => [p[0] + 0.05, p[1] - 0.02, H / 2 + 0.08];
  return { G, tick(u) {
    const at = home.map((q) => q.slice()); let h = rest.slice(), load = 0;
    const lerp3 = (a, b, k) => a.map((v, j) => L(v, b[j], k));
    for (const [t, i, on] of moves) {
      const k = S(t + 0.025, t + 0.095, u), c = carry(i, on ? k : 1 - k);
      if (u >= t + 0.025) at[i] = c;
      const near = env(u, t - 0.005, t + 0.025, t + 0.095, t + 0.125);
      if (near > 0) { const grip = hold(u < t + 0.025 ? carry(i, on ? 0 : 1) : c); h = lerp3(rest, grip, near); h[1] += sin(PI * near) * 0.12 * (u < t + 0.025 || u > t + 0.095 ? 1 : 0); }
      if (u >= t + 0.095) load += on ? 1 : -1;
    }
    // the top block slips: it slides and tips, and everything under it sways to make up
    const slip = env(u, 0.41, 0.45, 0.5, 0.53), sway = slip * sin(u * TAU * 22);
    const sq = bump(u, 0.11, 0.15) + bump(u, 0.24, 0.28) + bump(u, 0.37, 0.41);
    body.position.set(BX + sway * 0.015, 0.47 - sq * 0.02, 0); body.rotation.z = sway * 0.035; body.scale.set(1 + sq * 0.05, 1 - sq * 0.07, 1);
    legs.forEach((l, i) => { const k = i ? 1 : -1; l([BX + k * 0.17, body.position.y - 0.27, 0.05], [BX + k * (0.24 + slip * 0.07), 0, 0.12], k * 0.07); });
    blocks.forEach((b, i) => { const p = at[i], on = S(0.6, 0.9, (p[1] - home[i][1]) / (up[i][1] - home[i][1])) * (Math.abs(p[0] - BX) < 0.05 ? 1 : 0); b.position.set(p[0] + sway * 0.03 * i * on, p[1] - (i === 0 ? sq * 0.03 : sq * 0.03) * on, 0); b.rotation.z = -sway * 0.05 * i * on; if (i === 2) { b.position.x += slip * 0.13; b.rotation.z -= slip * 0.3; b.position.y -= slip * 0.02; } });
    if (u > 0.53 && u < 0.56) h[0] += slip * 0.13;
    // two bones of a fixed length, the elbow always bent out to the right
    const sh = [body.position.x + 0.29, body.position.y + 0.1, 0.24], dx = h[0] - sh[0], dy = h[1] - sh[1], d = Math.hypot(dx, dy);
    if (d > 2 * SEG) throw new Error('backstep arm out of reach: ' + d.toFixed(2) + ' at u ' + u.toFixed(2));
    const k = Math.sqrt(SEG * SEG - d * d / 4), side = dy >= 0 ? 1 : -1;
    const el = [sh[0] + dx / 2 + side * k * dy / d, sh[1] + dy / 2 - side * k * dx / d, 0.32];
    place(upper, sh, el); place(fore, el, h); shoulder.position.set(...sh); elbow.position.set(...el); hand.position.set(...h);
    face.look(kf(u, [[0, 0.9], [0.1, -0.2], [0.14, 0.9], [0.23, -0.2], [0.28, 0.9], [0.38, 0], [0.45, 0.2], [0.55, 0.3], [0.6, 0.9], [1, 0.9]]), kf(u, [[0, -0.4], [0.09, 0.8], [0.14, -0.5], [0.3, 0.6], [0.45, 1], [0.55, 0.9], [0.62, -0.6], [0.9, -0.5], [0.95, 0], [1, -0.4]]), blink(u, 8, 0.01, 0.94));
    face.e.scale.x = 1 + slip * 0.2; face.e.scale.y *= 1 + slip * 0.2;
  } };
}
sketch('backstep-tower-drivers--simple', backstep, 1.05, 0.82, 0, 7);

// ================= drivers: the stuck bell and a cup
function bell() {
  const { G, R } = stage();
  const B = grp(R), body = grp(B), legs = [leg(B, CY, WH, 0.07), leg(B, CY, WH, 0.07)];
  add(body, new THREE.SphereGeometry(0.46, 28, 14, 0, TAU, 0, PI / 2), MG, 0, 0.22, 0);
  add(body, new THREE.CylinderGeometry(0.47, 0.54, 0.24, 28), MG, 0, 0.1, 0);
  add(body, new THREE.CylinderGeometry(0.58, 0.58, 0.07, 28), MG2, 0, -0.02, 0);
  ball(body, WH, 0.07, -0.24, 0.55, 0.3, 1, 1.6, 0.5);
  const dial = eye(body, [0.06, 0.18, 0.5], 0.19);
  const clap = grp(body, 0, 0.66, 0); ball(clap, CY2, 0.1, 0, 0, 0); rod(clap, CY, [0, 0, 0], [0.06, 0.24, 0], 0.045); ball(clap, CY, 0.12, 0.07, 0.27, 0);
  const cup = prop(R);
  add(cup, new THREE.CylinderGeometry(0.62, 0.69, 0.7, 28, 1, true), '#8d97b4', 0, 0.35, 0);
  add(cup, new THREE.CircleGeometry(0.62, 28), '#aab3cc', 0, 0.7, 0).rotation.x = -PI / 2;
  add(cup, new THREE.CylinderGeometry(0.72, 0.72, 0.08, 28, 1, true), CY2, 0, 0.04, 0);
  add(cup, new THREE.TorusGeometry(0.17, 0.045, 8, 18), '#aab3cc', -0.72, 0.38, 0);
  const waves = [-1, 1].map((k) => { const g = prop(R); const arcs = [0, 1].map((i) => { const a = add(g, new THREE.TorusGeometry(0.2 + i * 0.18, 0.035, 6, 16, 1.5), i ? CY : WH); a.rotation.z = k > 0 ? -0.75 : PI - 0.75; return a; }); return { g, arcs, k }; });
  return { G, tick(u) {
    const ring = env(u, 0.22, 0.42, 0.55, 0.6), beat = u * TAU * 28, hop = max(0, sin(u * TAU * 14)) * 0.17 * ring;
    const down = S(0.55, 0.62, u) * (1 - S(0.86, 0.94, u)), under = env(u, 0.62, 0.66, 0.82, 0.86);
    const x = kf(u, [[0, -0.34], [0.2, 0.12], [0.55, 0], [0.64, 0], [0.73, -0.24], [0.84, -0.04], [0.95, -0.04], [1, -0.34]]);
    const walk = env(u, 0, 0.02, 0.17, 0.21) + under + env(u, 0.93, 0.95, 0.98, 1);
    const y = 0.3 + hop + Math.abs(sin(u * TAU * 12)) * 0.04 * walk - under * 0.07;
    body.position.set(x, y, 0); body.rotation.z = sin(beat) * (0.03 + 0.1 * ring) * S(0.2, 0.26, u) * (1 - S(0.56, 0.6, u)) + sin(u * TAU * 12) * 0.05 * walk * (1 - under); body.scale.set(1, 1 - bump(u, 0.6, 0.66) * 0.12, 1);
    legs.forEach((l, i) => { const k = i ? 1 : -1, step = sin(u * TAU * 12 + i * PI) * walk; l([x + k * 0.2, y, 0.05], [x + k * 0.25 + step * 0.08, max(0, hop - 0.02) + max(0, step) * 0.08, 0.1], k * 0.09); });
    clap.rotation.z = sin(beat) * 0.55 * ring - down * 0.9; clap.scale.setScalar(1 - down * 0.55);
    const grow = S(0.5, 0.56, u) * (1 - S(0.93, 0.98, u));
    cup.position.set(x * S(0.55, 0.62, u), L(1.2, 0.36, down) + under * (hop + Math.abs(sin(u * TAU * 12)) * 0.05), 0); cup.rotation.z = under * sin(u * TAU * 12) * 0.06 + (1 - down) * -0.12; size(cup, grow);
    waves.forEach(({ g, arcs, k }) => { g.position.set(x + k * 0.66, y + 0.45, 0.2); arcs.forEach((a, i) => a.scale.setScalar(max(0.001, ring * (0.8 + 0.3 * sin(beat * 0.5 - i * 2))))); g.visible = ring > 0.02; });
    dial.look(kf(u, [[0, 0.7], [0.18, 0.5], [0.24, -0.8], [0.32, 0.8], [0.4, -0.6], [0.5, 0], [0.56, 0], [1, 0.7]]), kf(u, [[0, 0], [0.5, 0], [0.55, 1], [0.64, 0], [1, 0]]), blink(u, 7, 0.1, 0.97));
  } };
}
sketch('stuck-bell-drivers--simple', bell, 1.22, 0.9, 0, 7);

// ================= drivers: the wedger, one box with a short leg
function wedger() {
  const { G, R } = stage(0.42);
  const HIP = 0.3, LONG = 0.5, GAP = 0.2, SHORT = LONG - GAP;
  const B = grp(R), body = grp(B);
  bx(body, WH, 0.9, 0.66, 0.5, 0, 0.33, 0); bx(body, CY2, 0.94, 0.1, 0.54, 0, 0.69, 0); bx(body, CY2, 0.94, 0.07, 0.54, 0, 0.02, 0);
  const face = eye(body, [0.1, 0.38, 0.26], 0.19);
  const smile = tube(body, INK, [[-0.04, 0.14, 0.27], [0.1, 0.09, 0.27], [0.24, 0.14, 0.27]], 0.022);
  const legs = [MG, MG].map((c) => { const r = link(B, c, 0.075), f = ball(B, CY, 0.12, 0, 0, 0, 1.35, 0.65, 1); return { r, f }; });
  const wg = prop(R); shape(wg, '#ffd45c', [[-0.26, 0], [0.22, 0], [0.22, GAP], [-0.02, GAP]], 0.36, 0, 0, -0.18);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.5], [0.3, -0.08], [0.82, -0.08], [1, -0.5]]);
    const walking = 1 - S(0.3, 0.33, u) + S(0.84, 0.87, u);
    const onW = S(0.52, 0.57, u) * (1 - S(0.8, 0.85, u));                  // the short foot stands on the wedge
    const hookT = env(u, 0.34, 0.39, 0.52, 0.57);
    const rock = walking * (0.5 + 0.5 * sin(u * TAU * 12));                  // 1 = fallen onto the short foot
    const lean = max(rock, env(u, 0.3, 0.33, 0.35, 0.37));
    const low = -Math.asin(GAP / (2 * HIP));
    const th = low * lean * (1 - onW) * (1 - hookT) + 0.04 * sin(S(0.57, 0.66, u) * TAU * 2) * (1 - S(0.57, 0.66, u)) + 0.07 * env(u, 0.36, 0.4, 0.46, 0.5);
    const Px = x - HIP, Py = LONG + walking * max(0, -sin(u * TAU * 12)) * 0.07;
    const hip = (dx) => [Px + cos(th) * (dx + HIP), Py + sin(th) * (dx + HIP)];
    body.position.set(Px + cos(th) * HIP, Py + sin(th) * HIP, 0); body.rotation.z = th;
    const h0 = hip(-HIP), h1 = hip(HIP);
    place(legs[0].r, [h0[0], h0[1] + 0.02, 0], [h0[0], Py - LONG + 0.08, 0]); legs[0].f.position.set(h0[0] + 0.03, Py - LONG + 0.08, 0);
    // the short leg hangs from its hip; to hook the wedge it swings out, pulls it in and steps up
    const free = [h1[0] + sin(th) * SHORT, h1[1] - cos(th) * SHORT + 0.08];
    const wx = kf(u, [[0, 0.74], [0.4, 0.74], [0.52, x + HIP - 0.08], [0.82, x + HIP - 0.08], [0.88, 0.74], [1, 0.74]]);
    const reach = [kf(u, [[0, 0], [0.34, h1[0]], [0.4, 0.9], [0.52, x + HIP + 0.1], [1, 0]]), 0.28];
    let f = free;
    if (hookT > 0) f = [L(free[0], reach[0], hookT), L(free[1], reach[1], hookT)];
    if (onW > 0 && hookT < 1) f = [L(f[0], h1[0], onW), L(f[1], GAP + 0.08, onW) + sin(PI * S(0.52, 0.57, u)) * 0.09 * (u < 0.6 ? 1 : 0)];
    place(legs[1].r, [h1[0], h1[1] + 0.02, 0.02], [f[0], f[1], 0.02]); legs[1].f.position.set(f[0] + 0.03, f[1], 0.02);
    wg.position.set(wx, 0, 0.02);
    const pleased = env(u, 0.6, 0.65, 0.76, 0.8);
    body.scale.set(1, 1 + 0.022 * sin(u * TAU * 11) * pleased, 1);
    smile.scale.set(1, 1 + pleased * 0.02, 1); smile.position.y = pleased * 0.02;
    face.look(kf(u, [[0, 0.7], [0.3, 0.2], [0.35, 1], [0.5, 0.8], [0.6, 0], [1, 0.7]]), kf(u, [[0, 0], [0.33, -1], [0.55, -0.8], [0.6, 0.2], [0.8, 0.1], [0.9, 0]]), blink(u, 7, 0.02, 0.9) * (1 - 0.82 * pleased));
  } };
}
sketch('shim-bot-drivers--simple', wedger, 1.02, 0.62, 0, 7);

// ================= bus fabric: the empty answer, a hollow frame on two feet
function emptyAnswer() {
  const { G, R } = stage(0.4);
  const W = 0.96, H = 0.96;
  const F = grp(R), frame = grp(F), legs = [leg(F, MG, WH, 0.065), leg(F, MG, WH, 0.065)];
  for (const k of [-1, 1]) bx(frame, MG, 0.13, H + 0.1, 0.16, k * (W / 2), H / 2, 0);
  bx(frame, MG, W + 0.13, 0.13, 0.16, 0, H + 0.04, 0); bx(frame, MG2, W + 0.13, 0.22, 0.18, 0, 0, 0);
  const face = eye(frame, [0.04, H + 0.11, 0.09], 0.15);
  const lamps = [...Array(6)].map((_, i) => own(ball(frame, DK, 0.068, -0.35 + i * 0.14, 0.12, 0.09)));
  const rays = [...Array(6)].map((_, i) => own(rod(frame, '#fff6a8', [0, -0.5, 0], [0, 0.5, 0], 0.022)));
  return { G, tick(u) {
    const x = kf(u, [[0, -0.34], [0.3, 0.26], [0.72, 0.26], [1, -0.34]]);
    const walk = 1 - S(0.27, 0.31, u) + S(0.72, 0.75, u);
    const lean = kf(u, [[0, 0], [0.33, 0], [0.4, -0.2], [0.47, -0.2], [0.53, 0.05], [0.58, 0], [1, 0]]);
    const y = 0.42 + walk * Math.abs(sin(u * TAU * 12)) * 0.07 + sin(u * TAU * 5) * 0.012 + bump(u, 0.53, 0.59) * 0.1 - env(u, 0.35, 0.41, 0.46, 0.52) * 0.08;
    frame.position.set(x - sin(lean) * 0.2, y, 0); frame.rotation.z = lean + walk * sin(u * TAU * 12) * 0.07; frame.rotation.y = env(u, 0.34, 0.4, 0.46, 0.52) * -0.45;
    legs.forEach((l, i) => { const k = i ? 1 : -1, s = sin(u * TAU * 12 + i * PI) * walk; l([x + k * 0.3, y - 0.04, 0], [x + k * 0.34 + s * 0.11, max(0, s) * 0.11, 0.06], k * 0.07); });
    const lit = env(u, 0.53, 0.56, 0.68, 0.73);
    lamps.forEach((o) => { mix(o, '#d9c4e8', '#fff6a8', lit); o.scale.setScalar(1 + lit * 0.35 + bump(u, 0.53, 0.6) * 0.3); });
    rays.forEach((o, i) => { o.scale.set(max(0.001, lit), max(0.001, lit * 0.42), max(0.001, lit)); o.position.set((i - 2.5) * 0.14 * (1 + 0.15 * lit), 0.23 + 0.2 * lit, 0.04); o.visible = lit > 0.02; });
    face.look(kf(u, [[0, 1], [0.3, 0.3], [0.38, -0.5], [0.47, 0.5], [0.55, 0], [0.7, 0], [0.76, -1], [0.97, -1], [1, 1]]), kf(u, [[0, 0], [0.33, -0.9], [0.5, -0.9], [0.56, 0.3], [0.66, 0], [1, 0]]), blink(u, 7, 0.14, 0.62, 0.9));
  } };
}
sketch('all-ones-bus-fabric--simple', emptyAnswer, 1.14, 0.82, 0, 6.5);

// ================= bus fabric: three wheels with faces and one stripe
function wheels() {
  const { G, R } = stage(0);
  R.position.x = 0.14;
  const LANE = [-1.8, 0, 1.8], RR = 0.44, STOP = 0;
  const stripe = prop(R); bx(stripe, MG, 0.12, 0.04, 4.6, STOP + RR + 0.14, 0.02, 0);
  const W = LANE.map((z) => { const g = prop(R, 0, 0, z), tip = grp(g, 0, RR + 0.09, 0), spin = grp(tip);
    add(spin, new THREE.TorusGeometry(RR, 0.09, 10, 32), '#3fe0d0');
    for (const a of [0, 1, 2]) bx(spin, WH, RR * 1.9, 0.07, 0.05, 0, 0, -0.04).rotation.z = a * PI / 3;
    // the face stays upright while the rim turns round it
    const face = grp(tip, 0, 0, 0.03); add(face, new THREE.CylinderGeometry(0.37, 0.37, 0.1, 28), MG, 0, 0, 0).rotation.x = PI / 2;
    const eyes = [-1, 1].map((k) => eye(face, [k * 0.17, 0.02, 0.08], 0.17));
    const brows = [-1, 1].map((k) => { const b = grp(face, k * 0.17, 0.24, 0.2); bx(b, INK, 0.27, 0.07, 0.03, 0, 0, 0); return { b, k }; });
    return { g, tip, spin, eyes, brows }; });
  // the nearer the lane, the later the wheel: a farther one is then always ahead, and on the screen they never cross
  const arrive = [0.25, 0.34, 0.6], from = [-0.3, -0.36, -0.62];
  return { G, tick(u) {
    W.forEach((w, i) => {
      const a = arrive[i], late = i === 2, inK = S(a - 0.25, a, u), go = S(0.68, 0.81, u), back = S(0.84, 0.995, u);
      const wait = late ? 0 : env(u, a + 0.04, a + 0.07, 0.56, 0.6), x = L(L(L(from[i], STOP, inK), 0.3, go), from[i], back);
      const land = bump(u, a, a + 0.06) + bump(u, 0.81, 0.86), hop = bump(u, 0.62 + i * 0.006, 0.69 + i * 0.006);
      w.g.position.x = x;
      w.tip.position.y = RR + 0.09 + hop * 0.24 + wait * Math.abs(sin((u - a) * TAU * 7)) * 0.09;
      w.tip.scale.set(1 + land * 0.11, 1 - land * 0.14, 1); w.tip.position.y -= land * 0.07;
      w.spin.rotation.z = -(x - from[i]) / (RR + 0.09);
      // eyes: forward while rolling; the waiting ones look round for the late one; shut on landing, wide as all set off
      const strain = late ? env(u, 0.37, 0.41, 0.55, 0.59) : 0, joy = env(u, 0.61, 0.64, 0.8, 0.83);
      const lx = late ? kf(u, [[0, 0.3], [0.3, 0.2], [0.36, 1], [0.84, 0.8], [0.88, -0.9], [0.97, -0.9], [1, 0.3]]) : kf(u, [[0, 0.8], [a + 0.04, 0.8], [a + 0.09, -1], [0.56, -1], [0.62, 0.9], [0.84, 0.8], [0.88, -0.9], [0.97, -0.9], [1, 0.8]]);
      const ly = late ? 0.1 : -0.7 * env(u, a + 0.05, a + 0.09, 0.56, 0.62);
      const open = max(0.1, (1 - 0.9 * min(1, land)) * blink(u, 7, i === 0 ? 0.47 : i === 1 ? 0.52 : 0.14, 0.93) * (1 - 0.45 * strain) * (1 + 0.18 * joy));
      w.eyes.forEach((e) => { e.look(lx, ly, open); e.e.scale.x = 1 + 0.12 * joy; });
      // brows: cross while kept waiting, worried while late, up when all are there
      w.brows.forEach(({ b, k }) => { b.rotation.z = k * (wait * 0.42 - strain * 0.42); b.position.y = 0.245 - wait * 0.045 + joy * 0.06 - land * 0.06; });
    });
  } };
}
sketch('waiting-rings-bus-fabric--simple', wheels, 1.54, 0.6, 0, 7);

// ================= bus fabric: the keep-a-copy reel
function reel() {
  const { G, R } = stage();
  const AY = 0.86;
  const B = grp(R), drum = grp(B), legs = [leg(B, MG, WH, 0.07), leg(B, MG, WH, 0.07)];
  const axle = grp(drum); axle.rotation.y = -0.5;
  const disc = (p, c, r, h, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, h, 28), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  disc(axle, '#cdd3e6', 0.47, 0.09, -0.27); disc(axle, '#2fb5b0', 0.33, 0.46, 0); for (const z of [-0.16, -0.06, 0.04, 0.14]) add(axle, new THREE.TorusGeometry(0.335, 0.022, 6, 32), '#8ff5e8', 0, 0, z);
  const face = grp(axle, 0, 0, 0.27); disc(face, WH, 0.47, 0.09, 0);
  for (let i = 0; i < 3; i++) ball(face, '#155661', 0.075, cos(i * TAU / 3) * 0.3, sin(i * TAU / 3) * 0.3, 0.045, 1, 1, 0.3);
  const crank = grp(axle, 0, 0, 0.36); ball(crank, MG, 0.11, 0, 0, 0); rod(crank, MG, [0, 0, 0.02], [0.5, 0, 0.02], 0.055); ball(crank, MG, 0.09, 0.52, 0, 0.02);
  rod(drum, MG2, [0, 0.42, 0], [0, 0.54, 0], 0.04);
  const parcel = (c, rib) => { const g = prop(R), v = grp(g); v.rotation.y = -0.4; const a = own(bx(v, c, 0.34, 0.28, 0.28, 0, 0, 0)), b = own(bx(v, rib, 0.36, 0.065, 0.3, 0, 0, 0)), d = own(bx(v, rib, 0.075, 0.3, 0.3, 0, 0, 0)); return { g, a, b, d }; };
  const first = parcel(MG, WH), spare = parcel('#cfe6ee', '#9fc4d0'), fresh = parcel('#cfe6ee', '#9fc4d0');
  const crack = grp(first.g, 0, 0, 0.19); for (const [a, b] of [[[0.03, 0.15], [-0.05, 0.03]], [[-0.05, 0.03], [0.05, -0.04]], [[0.05, -0.04], [-0.02, -0.15]]]) rod(crack, INK, [...a, 0], [...b, 0], 0.024);
  const cord = link(prop(R), '#3fe0d0', 0.03);
  return { G, tick(u) {
    // it steps on to the right after the delivery, and ambles back at the end
    const AX = kf(u, [[0, -0.6], [0.72, -0.6], [0.86, -0.3], [1, -0.6]]);
    const walk = env(u, 0.72, 0.74, 0.84, 0.87) + env(u, 0.87, 0.89, 0.98, 1);
    const wind = env(u, 0.24, 0.27, 0.34, 0.37) + env(u, 0.62, 0.64, 0.7, 0.72);
    face.rotation.z = -S(0.04, 0.18, u) * TAU + S(0.22, 0.36, u) * TAU - S(0.46, 0.58, u) * TAU + S(0.6, 0.72, u) * TAU;
    drum.position.set(AX - bump(u, 0.04, 0.09) * 0.08 - bump(u, 0.46, 0.51) * 0.08, AY + sin(u * TAU * 5) * 0.015 + wind * sin(u * TAU * 40) * 0.025 + Math.abs(sin(u * TAU * 16)) * 0.07 * walk + bump(u, 0.7, 0.76) * 0.12, 0);
    drum.rotation.z = kf(u, [[0, 0], [0.04, 0.14], [0.09, -0.14], [0.2, -0.05], [0.3, 0.08], [0.38, -0.12], [0.43, 0], [0.46, 0.14], [0.51, -0.14], [0.6, -0.05], [0.7, 0.06], [0.76, 0], [1, 0]]);
    legs.forEach((l, i) => { const k = i ? 1 : -1, s = sin(u * TAU * 16 + i * PI) * walk; l([drum.position.x + k * 0.18, drum.position.y - 0.36, 0], [AX + k * 0.3 + s * 0.08, max(0, s) * 0.09, 0.1], k * 0.12); });
    crank.rotation.z = S(0.22, 0.36, u) * TAU + S(0.6, 0.72, u) * TAU + kf(u, [[0, -0.1], [0.04, 0.5], [0.09, -0.2], [0.2, 0], [0.38, 0], [0.42, -0.7], [0.46, 0.5], [0.52, -0.1], [0.74, -0.1], [0.78, 0.9], [0.84, -0.1], [1, -0.1]]);
    const SPOUT = [AX + 0.2, AY - 0.26, 0.14], NEAR = [AX + 0.72, AY - 0.34, 0.14], END = [1.14, 0.5, 0.14], CLIP = [AX, drum.position.y + 0.7, 0];
    const go = (k) => [L(NEAR[0], END[0], k), L(NEAR[1], END[1], k) - sin(PI * k) * 0.14, 0.14];
    // the first parcel flies out and comes back cracked, then drops
    const out1 = S(0.06, 0.18, u), back1 = S(0.23, 0.35, u), drop = S(0.37, 0.45, u);
    const p1 = go(out1 - back1); first.g.position.set(p1[0] + 0.04, p1[1] - drop * (p1[1] - 0.16), p1[2] + drop * 0.4); first.g.rotation.z = -drop * 1.4;
    size(first.g, u < 0.5 ? S(0.0, 0.05, u) * (1 - S(0.46, 0.51, u)) : 0);
    const hurt = S(0.19, 0.22, u); mix(first.a, MG, '#6a4a70', hurt); size(crack, hurt);
    // the spare rides on top until it is needed, then goes out and stays out
    const down = S(0.4, 0.46, u), send = S(0.47, 0.59, u);
    const g1 = go(send); // out sideways over the top of the reel first, then down, so it never meets the rim
    const at = [L(CLIP[0], g1[0], S(0, 0.55, down)), L(CLIP[1], g1[1], S(0.45, 1, down)) + sin(PI * down) * 0.12, L(CLIP[2], g1[2], down)];
    spare.g.position.set(...at); size(spare.g, (1 - S(0.6, 0.66, u)) * (u < 0.9 ? 1 : 0));
    mix(spare.a, '#cfe6ee', MG, S(0.4, 0.45, u)); mix(spare.b, '#9fc4d0', WH, S(0.4, 0.45, u)); mix(spare.d, '#9fc4d0', WH, S(0.4, 0.45, u));
    fresh.g.position.set(...CLIP); size(fresh.g, S(0.78, 0.86, u));
    let tipK = out1 - back1; if (u > 0.45) tipK = send - S(0.62, 0.72, u);
    const t = go(max(0, tipK)); place(cord, SPOUT, [t[0] + 0.001, t[1], t[2]]); cord.visible = max(S(0.0, 0.05, u) * (1 - S(0.36, 0.38, u)), env(u, 0.46, 0.47, 0.71, 0.72)) > 0.5;
  } };
}
sketch('replay-reel-bus-fabric--simple', reel, 1.24, 0.84, 0, 7);

// ================= bus fabric: the bat and its one card
function bat() {
  const { G, R } = stage(0.45);
  const FUR = '#c9864a', FUR2 = '#dca878', SKIN = '#6e3f63', PINK = '#f2a0b0', PY = 2.0;
  const pipe = prop(R); rod(pipe, '#3d6f78', [-1.15, PY, 0], [1.15, PY, 0], 0.085); for (const x of [-1.15, 1.15]) bx(pipe, '#56707c', 0.14, 0.34, 0.34, x, PY, 0);
  const B = grp(R);
  for (const s of [-1, 1]) { rod(B, FUR, [s * 0.14, 1.55, 0], [s * 0.16, PY - 0.09, 0], 0.06); add(B, new THREE.TorusGeometry(0.11, 0.04, 8, 16), PINK, s * 0.16, PY, 0).rotation.y = PI / 2; }
  ball(B, FUR, 0.34, 0, 1.33, 0, 1, 1.15, 0.85);
  const H = grp(B, 0, 0.86, 0.06); ball(H, FUR, 0.31, 0, 0, 0); ball(H, FUR2, 0.13, 0, 0.09, 0.27, 1.1, 0.8, 0.7); ball(H, INK, 0.048, 0, 0.06, 0.37);
  const eyes = [-1, 1].map((s) => eye(H, [s * 0.13, -0.07, 0.27], 0.11));
  const lids = [-1, 1].map((s) => tube(H, INK, [[s * 0.13 - 0.09, -0.06, 0.34], [s * 0.13, -0.1, 0.35], [s * 0.13 + 0.09, -0.06, 0.34]], 0.02));
  for (const s of [-1, 1]) rod(H, WH, [s * 0.05, 0.19, 0.27], [s * 0.05, 0.28, 0.28], 0.024, 0.003);
  const ears = [-1, 1].map((s) => { const g = grp(H, s * 0.19, -0.19, -0.02), v = grp(g); add(v, new THREE.CylinderGeometry(0.06, 0.24, 0.46, 18, 1, true), FUR, 0, -0.23, 0); add(v, new THREE.CylinderGeometry(0.035, 0.16, 0.34, 16, 1, true), PINK, 0, -0.27, 0.04); add(v, new THREE.TorusGeometry(0.23, 0.03, 8, 22), FUR2, 0, -0.45, 0).rotation.x = PI / 2; return { g, s }; });
  const wings = [-1, 1].map((s) => { const g = grp(B, s * 0.27, 1.55, 0.04); shape(g, SKIN, [[0, 0.05], [s * 0.26, -0.1], [s * 0.3, -0.72], [s * 0.18, -0.58], [s * 0.1, -0.76], [s * 0.02, -0.56], [s * -0.06, -0.66], [s * -0.04, -0.2]], 0.04); rod(g, FUR, [0, 0.04, 0.02], [s * 0.26, -0.1, 0.02], 0.04); rod(g, FUR, [s * 0.26, -0.1, 0.02], [s * 0.3, -0.72, 0.02], 0.022); return { g, s }; });
  const card = prop(R); bx(card, WH, 0.42, 0.34, 0.05, 0, 0, 0); bx(card, '#ffd23f', 0.34, 0.26, 0.07, 0, 0, 0); for (const y of [0.06, -0.06]) bx(card, '#3a2410', 0.24, 0.05, 0.09, 0, y, 0);
  const spark = prop(R); for (const a of [0, PI / 3, -PI / 3]) rod(spark, '#aef2ff', [-cos(a) * 0.19, -sin(a) * 0.19, 0], [cos(a) * 0.19, sin(a) * 0.19, 0], 0.035); ball(spark, WH, 0.08, 0, 0, 0);
  return { G, tick(u) {
    const sp = S(0.12, 0.42, u);
    spark.position.set(L(-1.0, 1.0, sp), PY, 0.13); spark.rotation.z = u * TAU * 6; size(spark, env(u, 0.12, 0.16, 0.38, 0.42));
    const awake = env(u, 0.24, 0.3, 0.66, 0.73);
    const br = sin(u * TAU * 4);
    B.scale.set(1 + 0.012 * br, 1, 1);
    H.position.y = 0.86 + br * 0.008; H.rotation.z = kf(u, [[0, 0], [0.24, 0], [0.32, 0.2], [0.42, -0.15], [0.52, 0], [1, 0]]);
    ears.forEach(({ g, s }) => { const listen = s < 0 ? env(u, 0.14, 0.22, 0.44, 0.52) : env(u, 0.34, 0.4, 0.46, 0.54) * 0.5; g.rotation.z = s * (0.42 + listen * 1.15 + 0.04 * br) + bump(u, 0.88, 0.94) * s * 0.2; });
    const open = env(u, 0.46, 0.55, 0.64, 0.75) - 0.12 * bump(u, 0.41, 0.48);
    wings.forEach(({ g, s }) => { g.rotation.z = s * open * 1.35; g.position.z = 0.04; });
    eyes.forEach((e) => { e.look(kf(u, [[0, 0], [0.28, -1], [0.4, 1], [0.5, 0], [1, 0]]), kf(u, [[0, 0], [0.5, 0], [0.58, -1], [0.7, -0.6], [1, 0]]), max(0.05, awake)); size(e.e, awake); e.e.scale.y = max(0.001, awake); });
    lids.forEach((o) => { o.visible = awake < 0.5; });
    const fall = S(0.54, 0.64, u);
    card.position.set(0.05 * fall, L(1.28, 0.04, fall * fall) + bump(u, 0.64, 0.69) * 0.08, L(0.4, 0.74, S(0, 0.45, fall))); card.rotation.set(-fall * PI / 2, 0, fall * 0.5);
    if (u > 0.8) { card.position.set(0, 1.28, 0.4); card.rotation.set(0, 0, 0); }
    size(card, u < 0.8 ? 1 - S(0.72, 0.78, u) : S(0.82, 0.92, u));
  } };
}
sketch('bat-bus-fabric--simple', bat, 1.36, 1.02, 0, 7);

// ================= firmware: the leaving stair
function stair() {
  const { G, R } = stage();
  const G1 = '#3f9e62', G2 = '#2c7248', G3 = '#8fe0a8', LIT = '#d9ffe4';
  const S0 = grp(R), base = grp(S0), feet = [-0.2, 0.3].map((x) => ball(S0, G3, 0.11, x, 0.065, 0.2, 1.4, 0.65, 1));
  bx(base, G2, 0.74, 0.11, 0.56, 0.06, 0.16, 0);
  const pivot = [-0.3, 0.22];
  const steps = [0, 1, 2, 3].map((i) => { const t = bx(S0, i % 2 ? G1 : '#4fb877', 0.32, 0.1, 0.54, 0, 0, 0), arm = [link(S0, G2, 0.035), link(S0, G2, 0.035)], lip = bx(S0, G3, 0.05, 0.11, 0.55, 0, 0, 0); return { t, arm, lip }; });
  const post = link(S0, G3, 0.04), head = grp(S0); ball(head, G3, 0.19, 0, 0, -0.03); const lens = eye(head, [0.04, 0, 0.14], 0.14);
  add(head, new THREE.ConeGeometry(0.26, 0.17, 18), G1, 0, 0.18, 0); ball(head, G3, 0.05, 0, 0.28, 0);
  const cube = prop(R), cv = grp(cube); cv.rotation.y = 0.45; bx(cv, LIT, 0.23, 0.23, 0.23, 0, 0, 0); bx(cv, '#6dffa0', 0.25, 0.06, 0.25, 0, 0, 0);
  // x, y, z of every landing: up the four steps, off the top, and back round behind to where it began
  const stops = [[-1.0, 0.12, 0.02], [-0.21, 0.54, 0.02], [0.07, 0.76, 0.02], [0.35, 0.98, 0.02], [0.63, 1.2, 0.02], [1.02, 0.12, -0.25], [0.62, 0.12, -0.62], [0.1, 0.12, -0.62], [-0.45, 0.12, -0.62], [-0.95, 0.12, -0.5], [-1.0, 0.12, 0.02]];
  const when = [0.3, 0.34, 0.385, 0.43, 0.49, 0.6, 0.68, 0.76, 0.84, 0.92];
  return { G, tick(u) {
    const x = kf(u, [[0, -0.4], [0.03, -0.4], [0.17, 0], [0.74, 0], [0.86, 0.34], [1, -0.4]]);
    const walking = env(u, 0.03, 0.05, 0.15, 0.17) + env(u, 0.74, 0.76, 0.98, 1);
    S0.position.set(x, 0, 0);
    const rock = walking * sin(u * TAU * 18) * 0.045;
    feet.forEach((f, i) => { const s = sin(u * TAU * 18 + i * PI) * walking; f.position.y = 0.065 + max(0, s) * 0.09; });
    base.position.y = Math.abs(rock) * 0.5 + sin(u * TAU * 4) * 0.008 + bump(u, 0.7, 0.75) * 0.07;
    steps.forEach((st, i) => {
      const open = S(0.17 + i * 0.025, 0.22 + i * 0.025, u) - S(0.62 + (3 - i) * 0.02, 0.655 + (3 - i) * 0.02, u);
      const tx = L(0.02 + i * 0.012, -0.21 + i * 0.28, open), ty = L(0.265 + i * 0.075, 0.37 + i * 0.22, open) + base.position.y;
      st.t.position.set(tx, ty, 0); st.lip.position.set(tx - 0.14, ty, 0); st.t.rotation.z = st.lip.rotation.z = rock;
      st.arm.forEach((a, k) => place(a, [pivot[0], pivot[1] + base.position.y, k ? -0.22 : 0.22], [tx, ty, k ? -0.22 : 0.22]));
    });
    const hx = -0.38, hy = 0.82 + env(u, 0.18, 0.28, 0.56, 0.62) * 0.36 + base.position.y;
    place(post, [-0.3, 0.2 + base.position.y, 0.28], [hx, hy, 0.3]); head.position.set(hx, hy, 0.3);
    head.rotation.z = kf(u, [[0, 0], [0.54, 0], [0.58, -0.3], [0.64, 0.1], [0.72, 0], [1, 0]]);
    const lx = kf(u, [[0, -1], [0.03, -1], [0.1, 1], [0.17, -1], [0.28, -0.9], [0.34, 0.4], [0.52, 1], [0.6, 0.8], [0.66, 0], [0.76, 1], [0.86, -1], [1, -1]]);
    const ly = kf(u, [[0, -0.6], [0.17, -0.8], [0.34, -0.2], [0.52, 1], [0.6, 0.7], [0.68, -0.3], [0.76, 0], [1, -0.6]]);
    lens.look(lx, ly, blink(u, 8, 0.12, 0.68, 0.95));
    let p = stops[0];
    for (let i = 1; i < stops.length; i++) { const t = when[i - 1], k = S(t, t + (i === 5 ? 0.08 : 0.045), u); if (k > 0) p = [L(stops[i - 1][0], stops[i][0], k), L(stops[i - 1][1], stops[i][1], k) + sin(PI * k) * (i === 5 ? 0.35 : 0.14), L(stops[i - 1][2], stops[i][2], k)]; }
    cube.position.set(p[0], p[1] + bump(u, 0.24, 0.29) * 0.14, p[2]);
  } };
}
sketch('folding-stair-firmware--simple', stair, 1.02, 0.78, 0, 7);

// ================= drivers: the bell-collar finch
function finch() {
  const { G, R } = stage(0.45);
  const BRASS = '#e8b53a', BRASS2 = '#9c7420';
  const cog = prop(R, 0.05, 0, 0); add(cog, new THREE.CylinderGeometry(0.42, 0.42, 0.22, 24), BRASS2, 0, 0.11, 0); add(cog, new THREE.CylinderGeometry(0.14, 0.14, 0.24, 16), BRASS, 0, 0.12, 0);
  for (let i = 0; i < 10; i++) bx(cog, BRASS2, 0.16, 0.2, 0.12, cos(i * TAU / 10) * 0.45, 0.11, sin(i * TAU / 10) * 0.45).rotation.y = -i * TAU / 10;
  const B = grp(R), bird = grp(B);
  ball(bird, CY, 0.38, 0, 0, 0, 1.05, 1, 0.92); ball(bird, WH, 0.27, 0.08, -0.08, 0.14, 1, 0.9, 0.85);
  const head = grp(bird, 0.2, 0.34, 0.02); ball(head, CY, 0.26, 0, 0, 0);
  const eyes = [eye(head, [0.0, 0.05, 0.23], 0.085), eye(head, [0.2, 0.05, 0.13], 0.075)];
  eyes[1].e.rotation.y = 0.9;
  const beak = [0, 1].map((i) => { const g = grp(head, 0.23, -0.03, 0.06); add(g, new THREE.ConeGeometry(0.075, 0.2, 10), '#ff9d2e', 0.08, i ? -0.028 : 0.028, 0).rotation.z = -PI / 2; return g; });
  tube(bird, MG, [[-0.04, 0.2, 0.28], [0.18, 0.13, 0.35], [0.38, 0.19, 0.18]], 0.035);
  const bellG = grp(bird, 0.2, 0.12, 0.38); ball(bellG, BRASS, 0.04, 0, 0, 0); add(bellG, new THREE.CylinderGeometry(0.05, 0.12, 0.15, 14), '#ffd45c', 0, -0.09, 0); ball(bellG, BRASS2, 0.038, 0, -0.18, 0);
  const tail = grp(bird, -0.34, 0.04, 0); bx(tail, CY2, 0.34, 0.07, 0.22, -0.13, 0, 0);
  const wings = [1, -1].map((s) => { const g = grp(bird, -0.02, 0.08, s * 0.33); ball(g, MG, 0.22, -0.13, -0.04, s * 0.04, 1.35, 0.65, 0.24); return { g, s }; });
  const legs = [-0.12, 0.12].map((z) => { const r = link(B, '#ff9d2e', 0.028), f = ball(B, '#ff9d2e', 0.055, 0, 0, 0, 1.6, 0.6, 1); return { r, f, z }; });
  const waves = [-1, 1].map((k) => { const g = prop(R); for (const i of [0, 1]) { const a = add(g, new THREE.TorusGeometry(0.14 + i * 0.13, 0.025, 6, 16, 1.5), '#ffe45c'); a.rotation.z = k > 0 ? -0.75 : PI - 0.75; } return { g, k }; });
  const PERCH = 0.22;
  return { G, tick(u) {
    // perched 0.3..0.72, then a loop up and round and back down onto the cog
    const fly = u > 0.72 ? (u - 0.72) / 0.56 : u < 0.28 ? (u + 0.28) / 0.56 : 0;
    const flying = fly > 0 ? S(0, 0.08, fly) * (1 - S(0.9, 1, fly)) : 0;
    const e = fly < 0.5 ? 2 * fly * fly : 1 - 2 * (1 - fly) * (1 - fly), a = e * TAU;
    const hop = bump(u, 0.36, 0.44) * 0.2;
    const x = 0.05 + (fly > 0 && fly < 1 ? sin(a) * 0.5 : 0), y = PERCH + 0.55 + (fly > 0 && fly < 1 ? (1 - cos(a)) * 0.18 : 0) + hop - bump(u, 0.28, 0.33) * 0.07;
    B.position.set(x, y, 0);
    const squash = bump(u, 0.28, 0.33) + bump(u, 0.44, 0.48) * 0.6;
    bird.scale.set(1 + squash * 0.07, 1 - squash * 0.1 + sin(u * TAU * 4) * 0.01, 1);
    const ding = env(u, 0.5, 0.52, 0.56, 0.64);
    bird.rotation.z = flying * cos(a) * 0.25 + ding * sin((u - 0.5) * TAU * 14) * 0.13;
    bellG.rotation.z = sin((u - 0.5) * TAU * 18) * 0.8 * ding + flying * sin(u * TAU * 8) * 0.25;
    const flap = sin(u * TAU * 17);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * flying * (0.55 + flap * 0.75); g.rotation.z = -flying * 0.2; });
    tail.rotation.z = -0.3 + flying * 0.25 + bump(u, 0.44, 0.52) * 0.4;
    const look = env(u, 0.58, 0.63, 0.7, 0.73);
    head.rotation.y = -look * 0.45; head.rotation.z = look * 0.22 + ding * 0.1;
    const open = bump(u, 0.5, 0.57); beak[0].rotation.z = open * 0.35; beak[1].rotation.z = -open * 0.35;
    eyes.forEach((q) => q.look(0.3 * (1 - look), 0, blink(u, 7, 0.33, 0.67)));
    legs.forEach((l) => { const tuck = max(flying, sin(PI * S(0.36, 0.44, u))); const fy = L(y - 0.55 + (fly > 0 ? 0 : 0), y - 0.42, tuck) + 0.03, fx = x - tuck * 0.1; place(l.r, [0, -0.28, l.z], [fx - x, fy - y, l.z]); l.f.position.set(fx - x + 0.03, fy - y, l.z); });
    waves.forEach(({ g, k }) => { g.position.set(x + 0.2 + k * 0.3, y, 0.42); size(g, bump(u, 0.5, 0.64) * 1.15); });
  } };
}
sketch('bell-finch-drivers', finch, 1.1, 0.86, 0, 6.5);

// ================= drivers: the logbook moth
function moth() {
  const { G, R } = stage(0.55);
  const BR = '#c99a45', BR2 = '#8a6428', PALE_B = '#ecd9a6', STEEL = '#b9c0d8';
  // a small relay, low at the right: the contact it lands on, and an arm that swings down from a post behind
  const relay = prop(R);
  bx(relay, DK, 0.95, 0.12, 0.75, 0.78, 0.06, -0.3); add(relay, new THREE.CylinderGeometry(0.13, 0.15, 0.2, 18), STEEL, 0.38, 0.2, 0);
  rod(relay, GR, [1.2, 0.1, -0.6], [1.2, 1.38, -0.6], 0.055); ball(relay, STEEL, 0.085, 1.2, 1.38, -0.6);
  const armG = prop(R, 1.2, 1.38, -0.6); rod(armG, STEEL, [0, 0, 0], [-0.4, 0, 0.66], 0.042); ball(armG, '#ffd45c', 0.085, -0.4, 0, 0.66);
  const B = grp(R), tilt = grp(B), body = grp(tilt);
  body.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)));
  ball(body, BR, 0.17, 0, 0, -0.05, 0.95, 0.85, 1.9); for (const z of [-0.22, -0.11]) add(body, new THREE.TorusGeometry(0.135, 0.022, 6, 20), BR2, 0, 0, z);
  ball(body, PALE_B, 0.17, 0, 0.02, 0.27);
  const eyes = [-1, 1].map((s) => { const q = eye(body, [s * 0.1, 0.17, 0.31], 0.085); q.e.rotation.x = -PI / 2; return q; });
  // two feathery feelers standing up off the head
  for (const s of [-1, 1]) { tube(body, BR, [[s * 0.07, 0.07, 0.36], [s * 0.16, 0.09, 0.58], [s * 0.31, 0.09, 0.71]], 0.028); for (const [x, z] of [[0.13, 0.52], [0.2, 0.62], [0.28, 0.69]]) rod(body, BR, [s * (x - 0.075), 0.09, z + 0.035], [s * (x + 0.075), 0.09, z - 0.035], 0.024); }
  const flatShape = (p, c, pts, y) => { const o = shape(p, c, pts, 0.035, 0, y, 0); o.rotation.x = PI / 2; return o; };
  const wings = [-1, 1].map((s) => { const g = grp(body, s * 0.1, 0.07, 0); const M = (pts) => pts.map(([x, z]) => [s * x, z]);
    flatShape(g, BR, M([[0, 0.2], [0.55, 0.46], [0.86, 0.34], [0.8, 0.02], [0.4, -0.06], [0, -0.02]]), 0.02);
    flatShape(g, BR2, M([[0, 0], [0.45, -0.06], [0.54, -0.34], [0.28, -0.48], [0.02, -0.24]]), 0);
    ball(g, PALE_B, 0.085, s * 0.58, 0.035, 0.2, 1.2, 0.25, 1.2); return { g, s }; });
  const tape = bx(wings[1].g, '#f4f0dc', 0.17, 0.05, 0.52, 0.34, 0.04, 0.17); tape.rotation.y = 0.6;
  return { G, tick(u) {
    const down = env(u, 0.2, 0.34, 0.74, 0.86);
    const air = 1 - down, a = u * TAU;
    const x = L(-0.2 + sin(a * 2) * 0.2, 0.38, down), y = L(1.0 + sin(a * 4) * 0.07 + 0.05 * cos(a * 3), 0.68, down);
    const clack = env(u, 0.45, 0.49, 0.56, 0.6);
    const shake = env(u, 0.61, 0.64, 0.69, 0.73);
    B.position.set(x + shake * sin(u * TAU * 40) * 0.035, y - clack * 0.04, 0);
    tilt.rotation.z = -air * cos(a * 2) * 0.22 + shake * sin(u * TAU * 40) * 0.12 + clack * 0.07;
    tilt.scale.set(1 + clack * 0.08, 1 - clack * 0.12, 1);
    const flap = sin(u * TAU * 24);
    wings.forEach(({ g, s }) => { g.rotation.z = s * (air * (0.12 + flap * 0.5) + down * (0.03 + 0.04 * sin(a * 5)) + shake * sin(u * TAU * 34) * 0.35); });
    // the arm swings down from the side, taps the wing's edge and lifts again
    armG.rotation.z = kf(u, [[0, -0.2], [0.41, -0.2], [0.45, -0.38], [0.49, 1.0], [0.56, 1.0], [0.61, -0.28], [0.66, -0.2], [1, -0.2]]);
    eyes.forEach((e) => e.look(0, clack * 0.5, blink(u, 7, 0.38, 0.8) * (1 - 0.8 * clack)));
  } };
}
sketch('relay-moth-drivers', moth, 1.22, 0.82, 0, 7);

// ================= bus fabric: the no-reply swift
function swift() {
  const { G, R } = stage(0.45);
  const T = '#1d7d8a', T2 = '#12545e';
  const hatch = prop(R, 0.05, 0, 0); bx(hatch, '#59606c', 0.62, 0.4, 0.46, 0, 0.2, 0); bx(hatch, CY2, 0.68, 0.06, 0.52, 0, 0.41, 0); bx(hatch, INK, 0.4, 0.02, 0.18, 0, 0.445, 0);
  const B = grp(R), bird = grp(B);
  ball(bird, T, 0.25, 0, 0, 0, 1.6, 0.95, 0.9); ball(bird, T, 0.2, 0.33, 0.07, 0); ball(bird, MG, 0.14, 0.38, -0.04, 0.07, 1.1, 0.8, 1); ball(bird, WH, 0.16, 0.02, -0.12, 0.05, 1.8, 0.5, 0.9);
  const e = eye(bird, [0.39, 0.12, 0.17], 0.075);
  const beak = [0, 1].map((i) => { const g = grp(bird, 0.5, 0.05, 0); add(g, new THREE.ConeGeometry(0.05, 0.17, 8), '#ffd45c', 0.06, i ? -0.018 : 0.018, 0).rotation.z = -PI / 2; return g; });
  for (const s of [-1, 1]) shape(bird, T2, [[-0.3, -0.03], [-0.86, s * 0.2], [-0.62, s * 0.03], [-0.3, 0.05]], 0.05, 0, 0, s * 0.04);
  const wings = [1, -1].map((s) => { const g = grp(bird, 0.03, 0.08, s * 0.18); const w = shape(g, T2, [[0.16, 0], [-0.02, s * 0.52], [-0.42, s * 0.92], [-0.62, s * 0.96], [-0.36, s * 0.55], [-0.2, 0]], 0.035); w.rotation.x = PI / 2; return { g, s }; });
  const env_ = prop(R); bx(env_, WH, 0.32, 0.22, 0.04, 0, 0, 0); for (const s of [-1, 1]) rod(env_, MG, [s * 0.15, 0.1, 0.028], [0, -0.01, 0.028], 0.017);
  const path = (u) => [kf(u, [[0, -0.75], [0.12, -0.66], [0.45, -0.12], [0.56, 0.12], [0.86, 0.95], [1, 1.15]]), kf(u, [[0, 1.16], [0.12, 1.16], [0.44, 0.9], [0.56, 0.88], [0.66, 0.98], [0.86, 1.3], [1, 1.34]])];
  return { G, tick(u) {
    const [x, y] = path(u), [x2, y2] = path(min(1, u + 0.03));
    B.position.set(x, y, 0); size(B, 1.18 * S(0.0, 0.14, u) * (1 - S(0.84, 0.99, u)));
    bird.rotation.z = max(-0.36, min(0.6, Math.atan2(y2 - y, max(0.02, x2 - x)) * 0.8));
    const glide = env(u, 0.34, 0.42, 0.56, 0.62), flap = sin(u * TAU * 14);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * L(flap * 0.7 + 0.2, 0.62, glide); });
    const open = env(u, 0.46, 0.49, 0.54, 0.58); beak[0].rotation.z = open * 0.45; beak[1].rotation.z = -open * 0.45;
    e.look(kf(u, [[0, 0.7], [0.55, 0.7], [0.62, 1], [1, 1]]), kf(u, [[0, -0.6], [0.45, -1], [0.56, 0], [1, 0]]), blink(u, 5, 0.3));
    // the envelope: in the beak, then down through the slot
    const th = bird.rotation.z, bk = [x + cos(th) * 0.78, y + sin(th) * 0.78 - 0.05];
    const fall = S(0.49, 0.63, u);
    env_.position.set(L(bk[0], 0.05, S(0.49, 0.6, u)), L(bk[1], 0.26, fall * fall), L(0.04, 0, fall)); env_.rotation.z = (1 - fall) * th * 0.5;
    size(env_, u < 0.66 ? 1.15 * S(0.0, 0.14, u) : 0);
    hatch.scale.set(1 + bump(u, 0.62, 0.72) * 0.09, 1 - bump(u, 0.62, 0.72) * 0.13, 1);
  } };
}
sketch('posted-swift-bus-fabric', swift, 1.48, 1.14, 0, 5);

// ================= firmware: the one-beep wren
function wren() {
  const { G, R } = stage(0.45);
  const GN = '#4fb877', GN2 = '#2c7248', PALE_G = '#d9ffe4', OR = '#e8d44a';
  const B = grp(R), bird = grp(B);
  ball(bird, GN, 0.4, 0, 0, 0, 1.05, 0.95, 0.95); ball(bird, PALE_G, 0.29, 0.1, -0.09, 0.13, 1, 0.9, 0.85);
  const spk = grp(bird, 0.13, -0.05, 0.38); spk.rotation.y = 0.25; add(spk, new THREE.CylinderGeometry(0.14, 0.14, 0.07, 20), GN2).rotation.x = PI / 2; add(spk, new THREE.TorusGeometry(0.14, 0.025, 6, 22), WH, 0, 0, 0.035); for (const y of [-0.055, 0, 0.055]) bx(spk, INK, 0.15 - Math.abs(y), 0.026, 0.02, 0, y, 0.042);
  const head = grp(bird, 0.19, 0.36, 0.03); ball(head, GN, 0.27, 0, 0, 0);
  const eyes = [eye(head, [-0.01, 0.04, 0.24], 0.09), eye(head, [0.2, 0.04, 0.14], 0.08)]; eyes[1].e.rotation.y = 0.9;
  const beak = [0, 1].map((i) => { const g = grp(head, 0.24, -0.05, 0.05); add(g, new THREE.ConeGeometry(0.065, 0.22, 10), OR, 0.09, i ? -0.025 : 0.025, 0).rotation.z = -PI / 2; return g; });
  const tail = grp(bird, -0.3, 0.14, 0); rod(tail, GN2, [0, 0, 0], [-0.16, 0.56, 0], 0.09, 0.14);
  const wings = [1, -1].map((s) => { const g = grp(bird, 0.0, 0.08, s * 0.34); ball(g, GN2, 0.23, -0.16, -0.06, s * 0.04, 1.3, 0.75, 0.25); return { g, s }; });
  const legs = [-0.13, 0.13].map((z) => ({ r: link(B, OR, 0.032), f: ball(B, OR, 0.065, 0, 0, 0, 1.6, 0.6, 1), z }));
  const ring = prop(R); add(ring, new THREE.TorusGeometry(0.5, 0.035, 6, 40), '#b8ffc8');
  return { G, tick(u) {
    const asleep = 1 - S(0.1, 0.16, u) + S(0.92, 0.98, u);
    const fluff = env(u, 0.17, 0.21, 0.23, 0.27);
    const w1 = env(u, 0.28, 0.33, 0.37, 0.42), w2 = env(u, 0.43, 0.48, 0.52, 0.57);
    const beep = env(u, 0.6, 0.63, 0.68, 0.72);
    const hop = bump(u, 0.74, 0.81) + bump(u, 0.82, 0.89);
    const x = kf(u, [[0, 0], [0.74, 0], [0.81, 0.2], [0.89, 0], [1, 0]]);
    const y = 0.56 + hop * 0.24 - asleep * 0.09;
    B.position.set(x, y, 0);
    const puff = fluff * (0.12 + 0.03 * sin(u * TAU * 40)) + asleep * (0.04 + 0.02 * sin(u * TAU * 4)) + beep * 0.08;
    bird.scale.set(1 + puff, 1 + puff * 0.7 - bump(u, 0.57, 0.62) * 0.1, 1 + puff);
    head.position.set(0.19, 0.36 - asleep * 0.1 + beep * 0.05, 0.03);
    head.rotation.z = -asleep * 0.3 + beep * 0.45 + 0.05 * sin(u * TAU * 3);
    head.rotation.y = w1 * 0.3 - w2 * 1.1; head.rotation.x = w1 * 0.45 + w2 * 0.1;
    wings.forEach(({ g, s }) => { const out = s > 0 ? w1 : w2; g.rotation.x = -s * (out * 1.25 + hop * 0.8 + fluff * 0.3); });
    tail.rotation.z = 0.06 * sin(u * TAU * 6) - beep * 0.3 + asleep * 0.35 + hop * 0.2;
    const open = beep * 0.55; beak[0].rotation.z = open; beak[1].rotation.z = -open;
    eyes.forEach((q) => q.look(w1 * -1 + w2 * -0.8 + beep * 0.3, -w1 - w2 * 0.6, max(0.08, (1 - asleep) * blink(u, 7, 0.27, 0.73) * (1 - 0.6 * beep))));
    spk.scale.setScalar(1 + bump(u, 0.61, 0.69) * 0.35);
    legs.forEach((l) => { const fy = max(0.035, y - 0.52 + hop * 0.04), fx = x + 0.03; place(l.r, [0, -0.3, l.z], [fx - x, fy - y, l.z]); l.f.position.set(fx - x + 0.04, fy - y, l.z); });
    const k = S(0.62, 0.78, u); ring.position.set(x + 0.16, y - 0.02, 0.6); size(ring, u > 0.62 && u < 0.78 ? (0.3 + 0.75 * k) * (1 - S(0.74, 0.78, u)) * S(0.62, 0.65, u) : 0);
  } };
}
sketch('beep-wren-firmware', wren, 1.02, 0.74, 0, 6);

// ================= firmware: the coin-cell snail
function snail() {
  const { G, R } = stage(0.35);
  const paints = [];
  const P = (o, c, keep = 0) => { own(o); paints.push([o, c, keep]); return o; };
  const SK = '#a9e8b8', SIL = '#cfd6e2', SIL2 = '#8b94a8';
  const lamp = prop(R, -1.2, 0, -0.55); rod(lamp, GR, [0, 0, 0], [0, 1.55, 0], 0.045); const bulb = own(ball(lamp, '#e8ffd0', 0.17, 0, 1.6, 0)); add(lamp, new THREE.ConeGeometry(0.25, 0.16, 18), '#2c7248', 0, 1.79, 0);
  const B = grp(R);
  const foot = grp(B); P(ball(foot, SK, 0.2, 0, 0.14, 0, 3.4, 0.7, 1.3), SK);
  const neck = grp(B, 0.5, 0.18, 0); P(rod(neck, SK, [0, 0, 0], [0.16, 0.3, 0], 0.15, 0.13), SK); P(ball(neck, SK, 0.19, 0.18, 0.34, 0), SK);
  const stalks = [-1, 1].map((s) => { const g = grp(neck, 0.2, 0.45, s * 0.09); P(rod(g, SK, [0, 0, 0], [0.08, 0.24, s * 0.04], 0.035), SK); const q = eye(g, [0.09, 0.29, s * 0.04 + 0.03], 0.1); q.e.children.forEach((o, i) => P(o, i ? INK : WH, i ? 0 : 0.35)); return { g, q, s }; });
  const shell = grp(B, -0.1, 0.72, 0);
  const disc = (c, r, h, z) => { const o = add(shell, new THREE.CylinderGeometry(r, r, h, 36), c, 0, 0, z); o.rotation.x = PI / 2; return P(o, c); };
  disc(SIL2, 0.56, 0.32, 0); disc(SIL, 0.49, 0.36, 0); P(add(shell, new THREE.TorusGeometry(0.56, 0.035, 8, 40), SIL, 0, 0, 0.15), SIL);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12, k = i % 3 ? 0.028 : 0.043; for (const z of [0.19, -0.19]) P(ball(shell, DK, k, sin(a) * 0.39, cos(a) * 0.39, z, 1, 1, 0.5), DK); }
  const hands = [0.22, -0.22].map((z) => { const h = grp(shell, 0, 0, z); rod(h, '#ff5a4a', [0, -0.06, 0], [0, 0.35, 0], 0.036, 0.016); ball(h, '#ff5a4a', 0.065, 0, 0, 0); return h; });
  return { G, tick(u) {
    const dark = env(u, 0.22, 0.3, 0.68, 0.76);
    paints.forEach(([o, c, keep]) => mix(o, c, '#1a2a44', dark * (0.82 - keep)));
    mix(bulb, '#e8ffd0', '#1a2a33', dark); bulb.scale.setScalar(1 + 0.12 * bump(u, 0.74, 0.82));
    const turn = S(0.42, 0.54, u) - S(0.9, 1, u);
    const x = kf(u, [[0, -0.28], [0.42, 0.22], [0.54, 0.22], [0.9, -0.28], [1, -0.28]]);
    B.position.x = x; B.rotation.y = turn * PI;
    const creep = sin(u * TAU * 9);
    foot.scale.set(1 + creep * 0.06, 1 - creep * 0.07, 1);
    neck.position.x = 0.5 + creep * 0.055; neck.rotation.z = -creep * 0.05;
    stalks.forEach(({ g, q, s }) => { g.rotation.z = sin(u * TAU * 3 + s) * 0.14; q.e.rotation.y = -B.rotation.y * 0; q.look(0.5, dark * 0.3, blink(u, 8, 0.1, 0.6, 0.82 + s * 0.004)); });
    shell.rotation.z = creep * 0.03; shell.position.y = 0.72 + max(0, creep) * 0.015;
    // the hand ticks round once, whatever the light does; on the far side of the turn it shows on both faces
    const n = u * 12, i = Math.floor(n), t = i + S(0.45, 0.85, n - i);
    hands.forEach((h, k) => { h.rotation.z = (k ? 1 : -1) * t * TAU / 12; });
  } };
}
sketch('coin-snail-firmware', snail, 1.24, 0.86, 0, 7);

// ================= firmware: the glass-back beetle
function beetle() {
  const { G, R } = stage(0.35);
  const D = '#1f6b42', D2 = '#12442a', L3 = '#8fe0a8';
  const B = grp(R), body = grp(B);
  const paints = [], P = (o, c) => { own(o); paints.push([o, c]); return o; };
  P(ball(body, D, 0.55, -0.05, -0.04, 0, 1.15, 0.6, 0.85), D);
  // the back: a high glass dome with a seam down the middle
  const RX = 0.66, RY = 0.56, RZ = 0.5;
  const dome = own(add(body, new THREE.SphereGeometry(1, 32, 16, 0, TAU, 0, PI / 2), '#bfe8d8', -0.07, -0.02, 0)); dome.scale.set(RX, RY, RZ);
  P(tube(body, D2, [...Array(11)].map((_, i) => { const a = PI * (i / 10); return [-0.07 - cos(a) * RX * 1.005, -0.02 + sin(a) * RY * 1.01, 0]; }), 0.024), D2);
  // spots: uneven ones, in two loose rows on each side of the seam
  const spots = [[-0.55, 0.62, 0.13], [0.1, 0.95, 0.1], [0.62, 0.55, 0.085], [-0.05, 0.4, 0.075]].flatMap(([x, y, k], i) => [1, -1].map((side) => {
    const n = new THREE.Vector3(x, y, side * Math.sqrt(max(0.1, 1 - x * x - y * y))).normalize();
    const q = own(ball(body, '#10402c', k, -0.07 + n.x * RX, -0.02 + n.y * RY, n.z * RZ));
    q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(n.x / RX, n.y / RY, n.z / RZ).normalize());
    return { q, i };
  }));
  const head = grp(body, 0.64, -0.03, 0); P(ball(head, D2, 0.25, 0, 0, 0), D2);
  const eyes = [eye(head, [0.05, 0.05, 0.22], 0.095), eye(head, [0.22, 0.05, 0.1], 0.08)]; eyes[1].e.rotation.y = 1.0;
  for (const s of [-1, 1]) { P(tube(head, L3, [[0.08, 0.18, s * 0.1], [0.2, 0.36, s * 0.15], [0.36, 0.38, s * 0.2]], 0.022), L3); P(ball(head, L3, 0.05, 0.36, 0.38, s * 0.2), L3); }
  const legs = [-0.4, -0.02, 0.36].flatMap((x, i) => [1, -1].map((s) => ({ f: leg(B, L3, L3, 0.04), x, s, ph: i + (s > 0 ? 0 : 1) })));
  return { G, tick(u) {
    // walks into the light, stops to bask, walks on, turns, and ambles back through the shade
    const x = kf(u, [[0, -0.25], [0.2, 0.05], [0.58, 0.05], [0.68, 0.18], [0.77, 0.18], [0.9, -0.25], [1, -0.25]]);
    B.position.x = x; B.rotation.y = (S(0.68, 0.77, u) - S(0.9, 1, u)) * -PI;
    const walk = 1 - S(0.18, 0.22, u) + S(0.58, 0.61, u);
    const bask = env(u, 0.21, 0.28, 0.53, 0.59);
    const shine = env(u, 0.22, 0.34, 0.56, 0.66), shade = env(u, 0.66, 0.76, 0.9, 0.99);
    body.position.y = 0.5 + walk * Math.abs(sin(u * TAU * 14)) * 0.035 - bask * 0.07; body.rotation.z = walk * sin(u * TAU * 14) * 0.04;
    body.scale.set(1 + bask * 0.02 * sin(u * TAU * 8), 1 + bask * 0.035 * sin(u * TAU * 8), 1);
    legs.forEach(({ f, x: dx, s, ph }) => { const a = u * TAU * 14 + ph * PI; f([dx * 0.8, body.position.y - 0.12, s * 0.34], [dx + sin(a) * 0.1 * walk, max(0, cos(a)) * 0.1 * walk, s * (0.58 + bask * 0.08)], 0); });
    mix(dome, '#bfe8d8', '#fffbc8', shine); if (shade > 0) dome.material.color.lerp(C2.set('#4f7f78'), shade);
    dome.material.emissive.set('#fff3a0').multiplyScalar(shine * 0.35);
    paints.forEach(([o, c]) => mix(o, c, '#0c1f22', shade * 0.45));
    spots.forEach(({ q, i }) => { const g = 1 - S(0.3 + i * 0.05, 0.38 + i * 0.05, u) + S(0.72 + i * 0.035, 0.82 + i * 0.035, u); q.scale.set(max(0.001, g), max(0.001, g), max(0.001, g) * 0.32); q.visible = g > 0.03; });
    const happy = env(u, 0.5, 0.55, 0.64, 0.7);
    head.rotation.z = bask * 0.15 + happy * 0.1;
    eyes.forEach((e) => e.look(0.4, bask * 0.7, max(0.1, blink(u, 7, 0.1, 0.84) * (1 - 0.88 * max(bask, happy)))));
  } };
}
sketch('sun-beetle-firmware', beetle, 1.24, 0.62, 0, 7);

// ================= firmware: the wind-me pup
function pup() {
  const { G, R } = stage(0.5);
  const GN = '#3f9e62', GN2 = '#2c7248', L3 = '#8fe0a8', OFF = '#163524', ON = '#eaff7a';
  const B = grp(R), body = grp(B);
  bx(body, GN, 0.62, 0.52, 0.5, 0, 0, 0); ball(body, GN, 0.3, -0.24, -0.04, 0, 1, 0.9, 0.9);
  const head = grp(body, 0.02, 0.6, 0.06); bx(head, GN, 0.68, 0.5, 0.5, 0, 0, 0); bx(head, L3, 0.34, 0.2, 0.14, 0.03, -0.11, 0.29); ball(head, INK, 0.065, 0.03, -0.05, 0.37);
  const eyes = [-1, 1].map((s) => eye(head, [s * 0.16 + 0.02, 0.09, 0.26], 0.1));
  const ears = [-1, 1].map((s) => { const g = grp(head, s * 0.28, 0.19, 0); bx(g, GN2, 0.19, 0.34, 0.2, s * 0.08, -0.04, 0); ball(g, GN2, 0.13, 0, 0, 0); return { g, s }; });
  const collar = bx(body, GN2, 0.66, 0.15, 0.54, 0, 0.3, 0);
  const tag = grp(body, 0.01, 0.03, 0.31); add(tag, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24), DK).rotation.x = PI / 2; rod(tag, GN2, [0, 0.18, -0.02], [0, 0.28, -0.04], 0.03);
  const N = 8, segs = [...Array(N)].map((_, i) => { const a = i * TAU / N; return own(ball(tag, ON, 0.052, sin(a) * 0.15, cos(a) * 0.15, 0.04, 1, 1, 0.7)); });
  const tail = grp(body, -0.5, 0.06, 0); rod(tail, L3, [0, 0, 0], [-0.22, 0.24, 0], 0.045); ball(tail, ON, 0.075, -0.22, 0.24, 0);
  const legs = [[-0.22, 0.18], [0.22, 0.18], [-0.34, -0.14], [0.22, -0.16]].map(([x, z]) => ({ r: link(B, L3, 0.075), f: ball(B, L3, 0.11, 0, 0, 0, 1.3, 0.65, 1.2), x, z }));
  const stars = [[-0.85, 1.25], [0.85, 1.35], [-0.75, 0.55], [0.8, 0.6]].map(([x, y]) => { const g = prop(R, x, y, 0.2); for (const a of [0, PI / 2]) rod(g, '#eaff7a', [-cos(a) * 0.13, -sin(a) * 0.13, 0], [cos(a) * 0.13, sin(a) * 0.13, 0], 0.03); return g; });
  return { G, tick(u) {
    const shake = env(u, 0.27, 0.29, 0.36, 0.39);
    const doze = env(u, 0.48, 0.62, 0.77, 0.79);
    const spring = bump(u, 0.77, 0.88);
    // how full the ring is, in lamps: drains, refills with the shake, drains to nothing, and comes back all at once
    const fill = kf(u, [[0, 8], [0.05, 8], [0.12, 6.5], [0.19, 5], [0.27, 3.5], [0.36, 8], [0.44, 7], [0.54, 5], [0.64, 3], [0.74, 0], [0.775, 0], [0.8, 8], [1, 8]]);
    segs.forEach((o, i) => { const k = min(1, max(0, fill - i)); mix(o, OFF, ON, k); o.scale.set(0.75 + 0.3 * k, 0.75 + 0.3 * k, 0.7); });
    const sw = shake * sin(u * TAU * 36);
    const y = 0.5 - doze * 0.2 + spring * 0.42;
    body.position.set(sw * 0.04, y, 0); body.rotation.z = sw * 0.1;
    body.scale.set(1 + doze * 0.04, 1 - doze * 0.07 + bump(u, 0.765, 0.79) * -0.08 + sin(u * TAU * 4) * 0.008, 1);
    head.position.set(0.02 + sw * 0.04, 0.58 - doze * 0.13, 0.06 + doze * 0.04);
    head.rotation.z = -sw * 0.22 + doze * 0.32 + kf(u, [[0, 0], [0.12, -0.12], [0.2, 0.1], [0.26, 0], [1, 0]]); head.rotation.x = doze * 0.2;
    ears.forEach(({ g, s }) => { g.rotation.z = s * (0.12 - doze * 0.25 + spring * 1.0) + sw * 0.6; });
    tail.rotation.z = sin(u * TAU * 16) * 0.35 * (env(u, 0.36, 0.38, 0.46, 0.5) + env(u, 0.82, 0.84, 0.97, 0.99)) - doze * 0.9 + sw * 0.3;
    eyes.forEach((e) => e.look(0.1, -0.1 - doze, max(0.08, (1 - doze) * (1 - 0.7 * shake) * blink(u, 7, 0.1, 0.44, 0.95) * (1 + spring * 0.3))));
    legs.forEach((l) => { const fy = 0.07 + spring * 0.3, fx = l.x * (1 + doze * 0.3 + spring * 0.25); place(l.r, [l.x * 0.85 + body.position.x * 0.5, y - 0.2, l.z], [fx, fy, l.z]); l.f.position.set(fx + 0.02, fy, l.z); });
    stars.forEach((g) => size(g, 0));
  } };
}
sketch('watch-pup-firmware', pup, 1.18, 0.82, 0, 7);

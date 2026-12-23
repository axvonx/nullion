// Set c1: jit, runtime, libraries, linker. Simpler versions and new small critters.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o.material; };
const prism = (pts, d) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth: d, bevelEnabled: false });
/** shut for a moment round each time given */
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.018));
/** an eye looking along +z */
const eye = (p, x, y, z, r = 0.1) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.45, 1, 1, 0.6); return { e, q }; };

// ================= jit: the unrolling drum, without flag or slabs
function unroller() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.25;
  const IRON = '#8d9ac0', STAMP = '#f08a2c', HOT = '#ffd860';
  const N = 8, LL = 0.27;
  const links = [...Array(N)].map((_, i) => { const g = grp(R); bx(g, IRON, LL + 0.02, 0.07, 0.34, 0, 0, 0); ball(g, INK, 0.035, -LL / 2, 0, 0.18); if (i % 2 === 0) { bx(g, STAMP, 0.09, 0.13, 0.16, 0, -0.09, 0); bx(g, '#c9461e', 0.25, 0.07, 0.3, 0, -0.17, 0); } return g; });
  const hub = grp(R); ball(hub, STAMP, 0.1, 0, 0, 0); const spokes = [0, 1, 2, 3].map(() => link(R, IRON, 0.022));
  const prints = [0, 1, 2, 3].map((i) => { const g = free(grp(R, -0.945 + i * 0.54, 0.012, 0)); bx(g, HOT, 0.3, 0.02, 0.36, 0, 0, 0); bx(g, '#fff6c0', 0.18, 0.025, 0.2, 0, 0, 0); return g; });
  return { G, tick(u) {
    const t = u * 7;
    const open = S(1.7, 2.4, t), shut = S(4.0, 4.7, t), flat = open * (1 - shut);
    const cx = kf(t, [[0, -0.95], [0.1, -0.95], [1.6, 0], [4.8, 0], [6.7, -0.95], [7, -0.95]]);
    const spin = -TAU * (cx + 0.95) / 0.95;
    const curl = (TAU / N) * (1 - flat) - 0.0001;
    const pts = [[0, 0]]; let th = spin - (TAU / N) / 2 * (1 - flat); const ang = [];
    for (let i = 0; i < N; i++) { ang.push(th); const [x, y] = pts[i]; pts.push([x + LL * cos(th), y + LL * sin(th)]); th += curl; }
    let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += (pts[i][0] + pts[i + 1][0]) / 2 / N; my += (pts[i][1] + pts[i + 1][1]) / 2 / N; }
    let low = 9; for (let i = 0; i < N; i++) low = min(low, (pts[i][1] + pts[i + 1][1]) / 2 - my - (i % 2 ? 0.06 : 0.205) * cos(ang[i]));
    const lift = 0.6 * env(t, 2.45, 3.0, 3.05, 3.2), slam = bump(t, 3.18, 3.6), dip = bump(t, 1.5, 1.8);
    const dx = L(cx - mx, -(pts[0][0] + pts[N][0]) / 2, flat);
    const yy = -low + 0.003 + lift + 0.12 * slam * (1 - flat) + 0.12 * bump(t, 4.1, 4.7) - 0.02 * dip;
    links.forEach((g, i) => { const x = (pts[i][0] + pts[i + 1][0]) / 2, y = (pts[i][1] + pts[i + 1][1]) / 2; g.position.set(x + dx, y - my + yy, 0); g.rotation.z = ang[i]; });
    hub.position.set(L(cx, 0, flat), yy + 0.07 * flat, 0); hub.scale.setScalar(1 + 0.3 * slam + 0.04 * sin(u * TAU * 7));
    spokes.forEach((o, i) => { const g = links[i * 2]; place(o, [hub.position.x, hub.position.y, 0], [g.position.x, g.position.y, 0]); });
    const hot = S(3.2, 3.32, t) * (1 - S(5.6, 6.6, t));
    prints.forEach((g) => { g.scale.set(max(0.001, hot * (1 + 0.25 * bump(t, 3.2, 3.6))), 1, max(0.001, hot)); g.visible = hot > 0.02; });
  } };
}
sketch('loop-unroller-jit--simple', unroller, 1.22, 0.68, 0, 7);

// ================= jit: the smith and its hammer
function smith() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.3;
  const BODY = '#e9a13b', DARK = '#3a3452', IRON = '#8d9ac0', WOOD = '#a5673a';
  const B = grp(R), wheel = grp(B, 0, 0.27, 0); ring(wheel, '#2a2438', 0.19, 0.085, 0, 0, 0.09); rod(wheel, IRON, [0, 0, -0.1], [0, 0, 0.19], 0.055); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; rod(wheel, PALE, [0, 0, 0.14], [cos(a) * 0.19, sin(a) * 0.19, 0.14], 0.028); }
  const body = grp(B, 0, 0.45, -0.02); for (const z of [-0.14, 0.24]) rod(body, DARK, [0, -0.19, z], [0, 0.04, z], 0.045); rod(body, DARK, [0, -0.18, -0.14], [0, -0.18, 0.24], 0.03);
  bx(body, BODY, 0.66, 0.8, 0.46, 0, 0.43, 0); bx(body, DARK, 0.72, 0.09, 0.52, 0, 0.87, 0);
  const eyes = [-1, 1].map((s) => ({ s, ...eye(body, s * 0.15, 0.62, 0.23, 0.12) }));
  const mouth = bx(body, INK, 0.18, 0.04, 0.03, 0, 0.38, 0.235);
  const arm = link(R, BODY, 0.07), mitt = free(ball(R, DARK, 0.11, 0, 0, 0)), collar = free(ball(R, IRON, 0.095, 0, 0, 0));
  const hammer = free(grp(R)), twist = grp(hammer); rod(twist, WOOD, [-0.06, 0, 0], [0.36, 0, 0], 0.055); bx(twist, IRON, 0.22, 0.38, 0.26, 0.45, 0, 0); bx(twist, '#d8def0', 0.23, 0.08, 0.27, 0.45, -0.18, 0);
  return { G, tick(u) {
    const t = u * 7.5;
    const X = kf(t, [[0, 0.72], [0.3, 0.72], [1.4, 0.18], [5.9, 0.18], [7.0, 0.72], [7.5, 0.72]]);
    const speed = (X - kf(t - 0.06, [[0, 0.72], [0.3, 0.72], [1.4, 0.18], [5.9, 0.18], [7.0, 0.72], [7.5, 0.72]])) / 0.06;
    B.position.set(X, 0, 0); wheel.rotation.z = -(X - 0.72) / 0.27;
    const taps = bump(t, 3.55, 3.95) + bump(t, 4.05, 4.45);
    body.position.y = 0.45 + 0.015 * sin(u * TAU * 8) - 0.03 * bump(t, 1.4, 2.0); body.rotation.z = -0.08 * speed + 0.12 * bump(t, 1.4, 2.0) - 0.04 * taps;
    const sh = [X - 0.34, body.position.y + 0.27, 0.1];
    // 0 lies on the floor; then in the mitt; then screwed on the arm
    const grab = S(1.55, 1.8, t) * (1 - S(5.5, 5.75, t)), on = S(2.3, 2.9, t) * (1 - S(5.0, 5.45, t));
    const rest = [-0.45, 0.19, 0.1];
    const idle = [sh[0] - 0.12, sh[1] - 0.36, 0.1];
    const reach = env(t, 1.0, 1.55, 1.8, 2.25) + env(t, 5.3, 5.55, 5.7, 6.1);
    let hand = L3(idle, rest, reach);
    const held = [sh[0] - 0.3, sh[1] + 0.02, 0.22];
    hand = L3(hand, held, env(t, 1.8, 2.25, 5.45, 5.55));
    // the screwed-on arm swings high and down to the floor
    const up = env(t, 3.0, 3.4, 4.5, 4.9);
    const ang = kf(t, [[0, PI], [2.3, PI], [2.95, PI], [3.35, PI - 1.15], [3.6, PI - 1.15], [3.75, PI + 0.81], [3.9, PI - 0.85], [4.1, PI - 1.1], [4.25, PI + 0.81], [4.55, PI + 0.81], [4.95, PI], [7.5, PI]]);
    const tip = [sh[0] + cos(ang) * 0.27, sh[1] + sin(ang) * 0.27, 0.22];
    const end = L3(hand, tip, on);
    place(arm, sh, end);
    // the hand folds away into the collar as the hammer screws on
    mitt.position.set(...end); size(mitt, 1 - on); collar.position.set(...end); size(collar, on * 1.1);
    const hp = L3(L3(rest, hand, grab), tip, on); hammer.position.set(...hp);
    hammer.rotation.z = L(PI, ang, on); twist.rotation.x = TAU * 3 * (S(2.3, 2.95, t) - S(4.95, 5.45, t));
    const happy = env(t, 4.5, 4.75, 5.1, 5.35);
    const gx = -0.045 * env(t, 0.5, 0.9, 4.4, 4.6);
    eyes.forEach(({ e, q, s }) => { q.position.set(gx, -0.04 * env(t, 1.0, 1.4, 1.9, 2.2), 0.054); e.scale.y = blink(u, 0.04, 0.93) * (1 - 0.75 * happy); });
    mouth.scale.set(1 + 0.7 * happy, 1 + 2.6 * happy, 1);
    body.position.y += 0.07 * bump(t, 4.6, 4.95);
  } };
}
sketch('errand-smith-jit--simple', smith, 1.1, 0.72, 0, 7.5);

// ================= runtime: three drummers, one wind-up key
function oneKey() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.12;
  const BRASS = '#f2bc3c', DARK = '#9a6a1e', TIN = ['#d9482f', '#3a86c8', '#43a86a'];
  const XS = [-0.82, 0, 0.82];
  const D = XS.map((x, i) => { const g = free(grp(R, x, 0, 0));
    const body = grp(g); rod(body, TIN[i], [0, 0.1, 0], [0, 0.66, 0], 0.27); for (const y of [0.13, 0.64]) rod(body, PALE, [0, y - 0.04, 0], [0, y + 0.04, 0], 0.295);
    for (const s of [-1, 1]) ball(body, INK, 0.11, s * 0.13, 0.04, 0.1, 1.1, 0.55, 1.3);
    const eyes = [-1, 1].map((s) => eye(body, s * 0.11, 0.43, 0.255, 0.085));
    const top = grp(body, 0, 0.68, 0); ball(top, TIN[i], 0.18, 0, 0.03, 0, 1, 0.6, 1);
    const arms = [-1, 1].map((s) => { const a = grp(body, s * 0.27, 0.4, 0.05); rod(a, PALE, [0, 0, 0], [s * 0.14, 0.14, 0.02], 0.035); rod(a, DARK, [s * 0.14, 0.14, 0.02], [s * 0.02, 0.38, 0.04], 0.022); ball(a, PALE, 0.065, s * 0.02, 0.39, 0.04); return a; });
    return { g, body, eyes, arms }; });
  const K = free(grp(R)), spin = grp(K, 0, 0.05, 0); rod(spin, BRASS, [0, 0.04, 0], [0, 0.24, 0], 0.05);
  const kfeet = [-1, 1].map((s) => { const f = grp(K, s * 0.1, 0.035, 0.03); ball(f, BRASS, 0.075, 0, 0, 0, 1.25, 0.6, 1.3); return f; });
  const klegs = [-1, 1].map(() => link(K, DARK, 0.03)); for (const s of [-1, 1]) ring(spin, BRASS, 0.14, 0.055, s * 0.16, 0.33, 0); ball(spin, DARK, 0.085, 0, 0.27, 0);
  return { G, tick(u) {
    const t = u * 6, i = floor(t / 2) % 3, s = t - floor(t / 2) * 2;
    const fly = S(1.55, 2.0, s), h = 0.4 * sin(PI * fly) * (i === 2 ? 1.35 : 1);
    D.forEach((d, k) => {
      const on = k === i ? env(s, 0.02, 0.22, 1.4, 1.62) : 0;
      const beat = sin(t * TAU * 3);
      d.g.position.y = on * 0.16 * Math.abs(sin(t * TAU * 1.5));
      d.body.rotation.z = 0.12 * on * sin(t * TAU * 1.5);
      d.body.scale.y = 1 + 0.012 * sin(u * TAU * 5 + k * 2) - 0.08 * ((k === i ? bump(s, 0, 0.2) : 0));
      d.arms.forEach((arm, j) => { const side = j ? 1 : -1; arm.rotation.z = -side * L(2.95, 0.3, on); arm.rotation.x = on * (0.95 + 0.75 * beat * side); arm.rotation.y = -side * 1.4 * Math.pow(sin(PI * on), 0.5); });
      const look = (L(XS[i], XS[(i + 1) % 3], fly) - XS[k]) * 0.04;
      d.eyes.forEach(({ e, q }) => { q.position.set(max(-0.03, min(0.03, look)), 0.025 * fly, 0.038); e.scale.y = blink(u, 0.2 + k * 0.27, 0.86 - k * 0.11); });
    });
    // the top of each head, following its sway and bob
    const headAt = (k) => { const d = D[k], a = d.body.rotation.z; return [XS[k] - sin(a) * 0.82 * d.body.scale.y, d.g.position.y + cos(a) * 0.82 * d.body.scale.y, a]; };
    const from = headAt(i), to = headAt((i + 1) % 3), at = L3(from, to, fly);
    const crouch = bump(s, 1.3, 1.62) + bump(t % 2, -0.2, 0.22) + bump(t % 2, 1.85, 2.2), air = sin(PI * fly);
    K.position.set(at[0], at[1] + h, 0); K.rotation.z = at[2] - 0.18 * sin(TAU * fly) * (i === 2 ? -1 : 1);
    spin.scale.set(1 + 0.3 * crouch - 0.14 * air, 1 - 0.34 * crouch + 0.28 * air, 1 + 0.3 * crouch - 0.14 * air);
    spin.rotation.y = 0.5 * sin(t * TAU) * (1 - air);
    kfeet.forEach((f, j) => { const side = j ? 1 : -1; f.position.set(side * (0.1 + 0.05 * crouch + 0.05 * air), 0.035 - 0.09 * air, 0.03); place(klegs[j], [f.position.x, f.position.y, 0.02], [side * 0.03, 0.05 + 0.06 * spin.scale.y, 0]); });
  } };
}
sketch('one-key-runtime--simple', oneKey, 1.3, 0.9, 0, 6);

// ================= runtime: the parcel that opens only when tapped
function parcel() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const PB = '#b9834a', IN = '#6b4326', STRING = '#f4ecd0', BALL = '#58e0d0';
  const P = grp(R), B = grp(P), W = 0.92, H = 0.62, D = 0.66;
  for (const [x, z, w, d] of [[0, D / 2, W, 0.05], [0, -D / 2, W, 0.05], [W / 2, 0, 0.05, D], [-W / 2, 0, 0.05, D]]) bx(B, PB, w, H, d, x, H / 2, z);
  bx(B, IN, W, 0.05, D, 0, 0.05, 0);
  const flaps = [-1, 1].map((s) => { const g = grp(B, s * W / 2, H, 0); bx(g, '#d29c5e', W / 2, 0.05, D + 0.04, -s * W / 4, 0, 0); const str = grp(g); bx(str, STRING, W / 2, 0.035, 0.09, -s * W / 4, 0.035, 0); return { g, s }; });
  const bands = [D / 2 + 0.035, -D / 2 - 0.035].map((z) => bx(B, STRING, 0.09, H, 0.025, 0, H / 2, z));
  const bow = free(grp(B, 0, H + 0.05, 0)); const loops = [-1, 1].map((s) => { const g = grp(bow); tube(g, STRING, [[0, 0, 0], [s * 0.1, 0.18, 0], [s * 0.26, 0.26, 0], [s * 0.31, 0.15, 0], [s * 0.18, 0.07, 0], [0, 0.02, 0]], 0.033); return g; }); ball(bow, STRING, 0.08, 0, 0.02, 0);
  const feet = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => ball(P, IN, 0.13, x * 0.4, 0.07, z * 0.3, 1.25, 0.7, 1));
  const orb = free(grp(R)); ball(orb, BALL, 0.21, 0, 0, 0); ball(orb, '#eafffb', 0.06, -0.07, 0.09, 0.15);
  const holder = free(link(R, '#dfe6ee', 0.035));
  const stone = free(grp(R)); ball(stone, '#8d94ad', 0.15, 0, 0, 0, 1.1, 0.85, 1); ball(stone, '#b8bfd4', 0.05, -0.05, 0.07, 0.1);
  return { G, tick(u) {
    const t = u * 8;
    const X = kf(t, [[0, -0.34], [0.1, -0.34], [1.4, 0.06], [6.5, 0.06], [7.8, -0.34], [8, -0.34]]);
    const trot = env(t, 0.05, 0.25, 1.2, 1.45) + env(t, 6.4, 6.6, 7.6, 7.9);
    const sit = env(t, 1.45, 1.9, 6.0, 6.45);
    const openK = over(t, 3.45, 3.85) * (1 - S(5.6, 6.1, t));
    const startle = bump(t, 3.2, 3.6);
    P.position.x = X;
    feet.forEach((o, i) => { o.position.y = 0.07 + 0.13 * trot * max(0, sin(t * TAU * 2.2 + (i % 3 ? PI : 0))); });
    B.position.y = 0.09 - 0.07 * sit + 0.03 * trot * Math.abs(sin(t * TAU * 2.2)) + 0.17 * startle;
    B.rotation.z = 0.07 * sin(t * TAU * 2.2) * trot - 0.04 * sit * sin(t * TAU * 0.5);
    B.scale.set(1 + 0.02 * sin(t * TAU * 0.6) * sit, 1 + 0.045 * sin(t * TAU * 0.6 + PI) * sit - 0.14 * bump(t, 3.0, 3.25) - 0.1 * bump(t, 3.85, 4.1), 1);
    flaps.forEach(({ g, s }) => { g.rotation.z = -s * 2.25 * openK; });
    const str = max(0.001, 1 - openK); bands.forEach((o) => { o.scale.y = str; o.position.y = H / 2 * str; });
    size(bow, 1 - openK); bow.position.y = H + 0.05 + 0.3 * openK;
    loops.forEach((g, i) => { g.rotation.z = (i ? -1 : 1) * (0.2 * trot * sin(t * 14) - 0.25 * sit); });
    const up = over(t, 3.75, 4.3) * (1 - S(5.2, 5.6, t));
    const oy = 0.34 + 0.98 * up + 0.03 * sin(t * 7) * up;
    orb.position.set(X, oy, 0); size(orb, S(3.7, 3.9, t) * (1 - S(5.45, 5.65, t)));
    place(holder, [X, 0.1 + B.position.y, 0], [X, max(0.14, oy - 0.16), 0]); holder.visible = up > 0.03;
    // the pebble falls, taps the lid, hops off behind and is gone
    const fall = S(2.55, 3.1, t), off = min(1, max(0, (t - 3.1) / 0.75));
    const lid = 0.09 - 0.07 + H + 0.14;
    stone.position.set(0.06 - 0.12 + 1.05 * off, off > 0 ? L(lid, 0.12, off * off) + 0.55 * sin(PI * off) : L(1.75, lid, fall * fall), 0.14 + 0.3 * off);
    stone.rotation.z = -5 * off; size(stone, S(2.55, 2.75, t) * (1 - S(3.8, 4.3, t)));
  } };
}
sketch('lazy-parcel-runtime--simple', parcel, 1.14, 0.84, 0, 8);

// ================= libraries: the inkpot that does not stop
function quill() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.28; R.position.x = 0.06;
  const BLUE = '#3553a0', GOLD = '#e0b050';
  const board = free(grp(R)); bx(board, '#a8703f', 2.3, 0.1, 1.1, -0.1, -0.06, 0.05); for (const z of [-0.2, 0.16]) bx(board, '#6b3f26', 2.3, 0.012, 0.015, -0.1, -0.008, z);
  const inks = [...Array(29)].map((_, i) => { const x = -0.48 + i * 0.055; const d = free(bx(R, '#9fe0ff', 0.095, 0.035, 0.12, x, 0.005, 0.46 + 0.07 * sin(i * 1.5))); return { d, x }; });
  for (let i = 0; i < 4; i++) inks.push({ d: free(bx(R, '#9fe0ff', 0.05, 0.09, 0.12, 1.08, -0.04 - i * 0.075, 0.46)), x: 1.09 + i * 0.05 });
  const C = grp(R), pot = grp(C);
  ball(pot, BLUE, 0.31, 0, 0.42, 0, 1, 0.92, 1); rod(pot, BLUE, [0, 0.62, 0], [0, 0.76, 0], 0.13); ring(pot, GOLD, 0.15, 0.04, 0, 0.76, 0).rotation.x = PI / 2;
  const eyes = [-1, 1].map((s) => eye(pot, s * 0.12, 0.47, 0.285, 0.095));
  bx(C, GOLD, 0.56, 0.06, 0.4, 0, 0.15, 0);
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((t) => { const w = grp(C, s * 0.22, 0.12, t * 0.23); ring(w, GOLD, 0.085, 0.035, 0, 0, 0); bx(w, GOLD, 0.16, 0.03, 0.03, 0, 0, 0); return w; }));
  const Fe = grp(C); rod(Fe, '#2a2636', [0, 0, 0], [0, 0.14, 0], 0.012, 0.045); rod(Fe, '#cdbb8a', [0, 0.12, 0], [0, 1.0, 0], 0.03, 0.014);
  const vane = grp(Fe, 0, 0.45, 0); ball(vane, '#f7f4ea', 0.19, 0, 0.12, 0, 0.85, 1.6, 0.18); ball(vane, '#ffffff', 0.14, 0.03, 0.4, 0, 0.8, 1.4, 0.18);
  const arm = link(C, GOLD, 0.04), knot = ball(C, GOLD, 0.07, 0, 0, 0);
  return { G, tick(u) {
    const t = u * 7;
    const nx = kf(t, [[0, -0.48], [0.4, -0.48], [3.4, 1.26], [4.9, 1.26], [6.7, -0.48], [7, -0.48]]);
    const writing = env(t, 0.35, 0.55, 3.2, 3.45), back = env(t, 4.9, 5.1, 6.5, 6.8);
    const nod = sin(t * TAU * 3.5) * writing;
    const teeter = env(t, 3.4, 3.6, 3.95, 4.15), look = env(t, 3.95, 4.3, 4.7, 5.0);
    const cx = nx - 0.65;
    C.position.x = cx; C.scale.setScalar(1.22); wheels.forEach((w) => { w.rotation.z = -cx / 0.12; });
    pot.rotation.z = 0.05 * nod - 0.22 * teeter * sin((t - 3.4) * 9) + 0.06 * look; pot.position.y = 0.012 * sin(u * TAU * 9);
    pot.rotation.y = -0.75 * look;
    const nib = [(0.5 - 0.04 * back), 0.02 + 0.2 * max(back, teeter, look) + 0.015 * Math.abs(nod), 0.38 + 0.06 * nod];
    Fe.position.set(...nib); Fe.rotation.z = -0.28 + 0.1 * nod + 0.3 * look; vane.rotation.z = 0.1 * sin(u * TAU * 8) - 0.12 * nod;
    const hold = [nib[0] - sin(Fe.rotation.z) * 0.34, nib[1] + cos(Fe.rotation.z) * 0.34, nib[2]];
    place(arm, [0.12, 0.45, 0.1], hold); knot.position.set(...hold);
    eyes.forEach(({ e, q }) => { q.position.set(0.035 * writing - 0.05 * look, -0.03 * writing, 0.043); e.scale.y = blink(u, 0.04, 0.66, 0.84); e.scale.x = e.scale.z = 1 + 0.25 * look; });
    inks.forEach(({ d, x }) => { const k = S(x - 0.03, x + 0.03, nx) * (1 - S(5.0 + (x + 0.48) * 0.3, 5.5 + (x + 0.48) * 0.3, t)) * S(0, 0.5, t); size(d, k); });
  } };
}
sketch('runaway-quill-libraries--simple', quill, 1.34, 0.62, 0, 7);

// ================= linker: the cardboard stand-in
function standIn() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.12; R.position.x = -0.18;
  // the real one waits out of sight behind this panel
  const wall = free(grp(R, 1.43, 0, 0.36)); bx(wall, '#4a5680', 0.96, 1.6, 0.06, 0, 0.8, 0); bx(wall, '#8a94b8', 1.04, 0.09, 0.12, 0, 1.63, 0);
  const CB = '#c39462', EDGE = '#6e4a2a';
  const C = grp(R), body = grp(C, 0, 0.14, 0);
  const low = grp(body); bx(low, CB, 0.56, 0.24, 0.05, 0, 0.12, 0); for (const y of [0.08, 0.15]) bx(low, EDGE, 0.36, 0.02, 0.01, 0, y, 0.03);
  const up = grp(body, 0, 0.22, 0); bx(up, CB, 0.15, 0.62, 0.048, 0, 0.3, 0.001); const top = grp(up, 0, 0.28, 0); add(top, new THREE.CylinderGeometry(0.23, 0.23, 0.05, 20), CB, 0, 0.45, 0).rotation.x = PI / 2;
  add(top, new THREE.CylinderGeometry(0.16, 0.16, 0.014, 20), '#c8574a', 0, 0.45, 0.03).rotation.x = PI / 2;
  const eyes = [-1, 1].map((s) => eye(top, s * 0.075, 0.47, 0.05, 0.07));
  const feet = [-1, 1].map((s) => ball(C, EDGE, 0.1, s * 0.09, 0.07, 0.03, 1.2, 0.65, 1.3));
  const real = free(grp(R)); bx(real, '#ffd24a', 0.56, 0.24, 0.36, 0, 0.2, 0); bx(real, '#fff3b0', 0.52, 0.04, 0.38, 0, 0.3, 0);
  const H = grp(real, 0, 0.3, 0); rod(H, '#eef2fa', [0, 0, 0], [0, 0.7, 0], 0.055); ball(H, '#ec3b36', 0.23, 0, 0.82, 0); ball(H, '#ff9a8a', 0.07, -0.08, 0.91, 0.17);
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((z) => { const w = grp(real, s * 0.19, 0.085, z * 0.19); ring(w, INK, 0.058, 0.03, 0, 0, 0); bx(w, PALE, 0.11, 0.025, 0.025, 0, 0, 0); return w; }));
  return { G, tick(u) {
    const t = u * 8;
    const X = kf(t, [[0, 1.4], [0.9, 1.4], [2.1, 0.66], [3.4, 0.66], [4.4, 0.08], [5.3, 0.08], [6.6, 1.4], [8, 1.4]]);
    const roll = env(t, 0.9, 1.1, 1.9, 2.15) + env(t, 3.4, 3.6, 4.2, 4.45) + env(t, 5.3, 5.5, 6.3, 6.6);
    real.position.x = X; wheels.forEach((w) => { w.rotation.z = -X / 0.088; });
    H.rotation.z = 0.1 * roll * sin(t * 13) - 0.28 * bump(t, 4.4, 4.9) + 0.2 * bump(t, 4.9, 5.3);
    const see = env(t, 1.6, 2.0, 2.6, 2.8), bow = bump(t, 2.3, 3.05), fold = S(3.0, 3.35, t) * (1 - S(6.5, 6.9, t));
    const away = S(3.35, 4.1, t) * (1 - S(6.6, 7.35, t));
    const hopping = env(t, 3.35, 3.45, 4.0, 4.1) + env(t, 6.6, 6.7, 7.25, 7.35), hop = hopping * Math.abs(sin(away * PI * 2));
    const proud = env(t, 7.3, 7.6, 8, 8.1) + env(t, -0.1, 0, 1.3, 1.6);
    C.position.set(-0.52 * away, 0.3 * hop, -0.12 * away);
    body.rotation.z = -0.25 * bow + 0.08 * hop + 0.025 * sin(u * TAU * 4);
    up.rotation.z = 1.5 * fold; body.scale.set(1 + 0.02 * sin(u * TAU * 6), 1 + 0.07 * proud * (1 + sin(t * 6)) / 2 - 0.1 * bump(t, 4.05, 4.35), 1);
    feet.forEach((o, i) => { o.position.y = 0.06 + 0.05 * hop * (i ? 1 : 0.4); });
    eyes.forEach(({ e, q }) => { q.position.set(0.028 * see, 0, 0.03); e.scale.y = blink(u, 0.07, 0.95) * (1 - 0.6 * bow); });
  } };
}
sketch('stand-in-linker--simple', standIn, 1.4, 0.76, 0, 8);

// ================= linker: the gathering needle
function needle() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.1;
  const GOLD = '#ffd45a', RED = '#ec3b36';
  const scrap = (p) => { const g = grp(p); bx(g, RED, 0.27, 0.25, 0.06, 0, 0.125, 0); bx(g, '#ff8a70', 0.27, 0.05, 0.065, 0, 0.225, 0); return g; };
  const HOME = [-0.42, 0.14, 0.7];
  const scraps = HOME.map(() => free(scrap(R)));
  scraps.forEach((o) => o.userData.k = 1.2);
  const big = free(scrap(R));
  const N = free(grp(R)), bend = grp(N);
  rod(bend, GOLD, [0, 0, 0], [0, 0.3, 0], 0.012, 0.085); rod(bend, GOLD, [0, 0.3, 0], [0, 0.82, 0], 0.085, 0.1);
  const eh = ring(bend, GOLD, 0.12, 0.052, 0, 0.99, 0); eh.scale.set(1, 1.45, 1);
  const eyes = [-1, 1].map((s) => eye(bend, s * 0.07, 0.62, 0.085, 0.072));
  const thread = [...Array(24)].map(() => free(link(R, '#ff5a48', 0.022)));
  return { G, tick(u) {
    const t = u * 8;
    const nx = kf(t, [[0, -0.9], [0.2, -0.9], [1.0, -0.42], [1.35, -0.42], [2.05, 0.14], [2.4, 0.14], [3.1, 0.7], [3.45, 0.7], [4.2, 0.98], [6.2, 0.98], [7.8, -0.9], [8, -0.9]]);
    const hopping = env(t, 0.2, 0.35, 0.85, 1.0) + env(t, 1.35, 1.5, 1.9, 2.05) + env(t, 2.4, 2.55, 2.95, 3.1) + env(t, 3.45, 3.6, 4.05, 4.2) + env(t, 6.2, 6.4, 7.6, 7.8);
    const hop = hopping * Math.abs(sin(t * TAU * 1.45));
    const stab = bump(t, 0.95, 1.35) + bump(t, 2.0, 2.4) + bump(t, 3.05, 3.45);
    const tug = env(t, 4.25, 4.6, 5.0, 5.3), proud = env(t, 5.2, 5.45, 5.9, 6.15);
    const tilt = -0.5 * stab + 0.55 * tug - 0.06 * sin(u * TAU * 5);
    const ny = 0.24 * hop + 0.22 * proud * Math.abs(sin((t - 5.2) * 4));
    N.position.set(nx, ny, 0.22); N.rotation.z = tilt; bend.scale.y = 1 - 0.1 * stab + 0.015 * sin(u * TAU * 9);
    const top = [nx - sin(tilt) * 0.99, ny + cos(tilt) * 0.99, 0.22];
    const join = S(4.5, 4.95, t), apart = S(6.1, 6.9, t), one = S(4.8, 5.0, t) * (1 - S(6.05, 6.3, t));
    const got = [];
    scraps.forEach((o, i) => {
      const at = 1.1 + i * 1.05, take = S(at, at + 0.4, t), rest = [HOME[i], 0, -0.02];
      const strung = [-0.42 + i * 0.36, 0.14 + 0.05 * sin(t * 7 + i * 2), 0.3];
      let p = L3(rest, strung, take); p = L3(p, [0.36 + i * 0.03, 0.14, 0.3], join); p = L3(p, rest, apart);
      p[1] += 0.3 * sin(PI * take) * (1 - join) + 0.35 * sin(PI * apart);
      o.position.set(...p); o.rotation.z = 0.25 * take * (1 - join) * sin(t * 6 + i); size(o, 1.2 * (1 - one)); got.push({ p: [p[0], p[1] + 0.2, p[2]], on: S(at, at + 0.15, t) * (1 - S(6.0, 6.3, t)) });
    });
    big.position.set(0.39, 0.12 + 0.18 * proud, 0.34); size(big, one * 2.25 * (1 + 0.1 * bump(t, 4.95, 5.35))); big.rotation.z = 0.06 * sin(t * 8) * proud;
    const pts = [top]; for (let i = 2; i >= 0; i--) if (got[i].on > 0.001) pts.push(L3(pts[pts.length - 1], got[i].p, got[i].on));
    if (pts.length === 1) pts.push([nx - 0.3, 0.05, 0.25]);
    const seg = pts.length - 1;
    thread.forEach((o, j) => { const P = (f) => { const q = min(seg - 1e-4, f * seg), s = floor(q), k = q - s, v = L3(pts[s], pts[s + 1], k); v[1] = max(0.03, v[1] - 0.18 * sin(PI * k) * (1 - tug)); return v; }; place(o, P(j / 24), P((j + 1) / 24)); });
  } };
}
sketch('section-needle-linker--simple', needle, 1.02, 0.66, 0, 8);

// ================= linker: the shears and the thread tied to nothing
function shears() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.14;
  const STR = '#f0e2b0', RED = '#d8432f';
  const ledge = free(grp(R)); bx(ledge, '#4a5680', 2.52, 0.46, 0.6, 0.04, -0.24, 0); bx(ledge, '#6a7398', 2.56, 0.05, 0.64, 0.04, -0.027, 0);
  const Sh = grp(R), Piv = grp(Sh, 0, 0.6, 0);
  const half = (s) => { const g = grp(Piv, 0, 0, s * 0.032); const bl = add(g, new THREE.ConeGeometry(0.105, 0.68, 4), '#e6eef8', s * 0.03, 0.33, 0); bl.scale.z = 0.35; bx(g, '#8fa0b8', 0.04, 0.42, 0.035, 0, 0.2, 0); rod(g, RED, [0, 0, 0], [-s * 0.19, -0.33, 0], 0.06); ring(g, RED, 0.13, 0.055, -s * 0.22, -0.44, 0); return g; };
  const A = half(1), B = half(-1);
  ball(Piv, '#ffd45a', 0.085, 0, 0, 0.07);
  const face = grp(Piv, 0, 0, 0.1), eyes = [-1, 1].map((s) => eye(face, s * 0.11, 0.06, 0, 0.09));
  const lowP = free(grp(R)), hiP = free(grp(R));
  const lowS = tube(lowP, STR, [[0, -0.34, 0], [0.07, -0.18, 0], [-0.03, -0.02, 0], [0, 0, 0]], 0.022);
  ball(lowP, '#a7a3b8', 0.14, 0, -0.45, 0); ball(lowP, '#d8d5e4', 0.045, -0.05, -0.39, 0.11);
  tube(hiP, STR, [[0, 0.02, 0], [0.06, 0.16, 0], [-0.07, 0.34, 0], [0.04, 0.5, 0]], 0.022);
  return { G, tick(u) {
    const t = u * 7;
    const x = kf(t, [[0, -0.9], [0.1, -0.9], [2.1, -0.14], [4.0, -0.14], [4.8, 0.2], [6.9, -0.9], [7, -0.9]]);
    const walk = env(t, 0.1, 0.3, 1.85, 2.1) + env(t, 4.0, 4.2, 6.6, 6.9);
    const lean = env(t, 2.15, 2.6, 3.4, 3.8);
    const open = env(t, 2.5, 2.9, 3.1, 3.18);
    const gait = sin(t * TAU * 1.6) * walk;
    A.rotation.z = -0.02 - 0.3 * gait - 0.55 * open + 0.05 * sin(u * TAU * 6) * (1 - walk) * (1 - open);
    B.rotation.z = 0.02 + 0.3 * gait + 0.55 * open;
    Piv.rotation.z = -0.95 * lean + 0.1 * gait * 0.5 + 0.12 * bump(t, 3.2, 3.6);
    let foot = 9; for (const [g, s] of [[A, 1], [B, -1]]) { const a = g.rotation.z + Piv.rotation.z, px = -s * 0.22, py = -0.44; foot = min(foot, px * sin(a) + py * cos(a)); }
    Sh.position.x = x; Piv.position.y = -foot + 0.185;
    face.rotation.z = -Piv.rotation.z * 0.6;
    eyes.forEach(({ e, q }) => { q.position.set(0.035 * (env(t, 0.9, 1.3, 3.5, 3.8)), 0, 0.04); e.scale.y = blink(u, 0.08, 0.62, 0.9) * (1 - 0.6 * env(t, 3.2, 3.4, 3.8, 4.0)); });
    const cut = [0.42, 0.93], drift = 0.04 * sin(u * TAU * 4), sway = 0.1 * sin(u * TAU * 3);
    // 0 to 4.7: cut, fall, lie down, roll to the back edge, drop behind. From 5.0: the next one comes up from there.
    const fall = min(1, max(0, (t - 3.15) / 0.55)), lie = S(3.55, 3.85, t), roll = S(3.85, 4.35, t), drop = S(4.3, 4.75, t);
    const rise = S(4.9, 5.6, t), come = S(5.5, 6.5, t);
    const old = t < 4.82;
    // bead: its middle, then the group's origin (the cut end) worked back from it
    let bx_, by, bz, rz;
    if (old) {
      bx_ = cut[0] + drift + 0.2 * fall; by = L(cut[1] - 0.45 + drift, 0.12, fall * fall) + 0.14 * bump(t, 3.7, 3.95) - 0.5 * drop * drop;
      bz = -0.52 * roll; rz = sway * (1 - fall) - PI / 2 * lie - TAU * roll * 0.0;
    } else {
      bx_ = L(cut[0] + 0.2, cut[0] + drift, come); by = L(L(-0.38, 0.3, rise), cut[1] - 0.45 + drift, come); bz = -0.52 * (1 - come); rz = L(-PI / 2, sway, come);
    }
    lowP.position.set(bx_ - 0.45 * sin(rz), by + 0.45 * cos(rz), bz); lowP.rotation.z = rz;
    if (old) {
      // the loose top goes straight down behind the ledge
      hiP.position.set(cut[0] + drift + 0.1 * fall, L(cut[1] + drift, -0.34, fall * fall), -0.52 * S(3.15, 3.5, t));
      hiP.rotation.z = sway * (1 - fall) - PI / 2 * S(3.2, 3.6, t);
    } else {
      hiP.position.set(cut[0] + drift * come, L(L(-0.34, 0.34, rise), cut[1] + drift, come), -0.52 * (1 - come));
      hiP.rotation.z = L(-PI / 2, sway, come);
    }
  } };
}
sketch('sweep-shears-linker--simple', shears, 1.3, 0.5, 0, 7);

// ================= linker: the puzzle piece and the notch
function piece() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.14;
  const GREEN = '#86d24a', DEEP = '#3f8a3a';
  const sh = new THREE.Shape(), h = 0.33, r = 0.14;
  sh.moveTo(-h, -h); sh.lineTo(h, -h); sh.lineTo(h, -r * 0.7); sh.absarc(h + r * 0.7, 0, r, -PI * 0.75, PI * 0.75, false); sh.lineTo(h, h);
  sh.lineTo(r * 0.7, h); sh.absarc(0, h + r * 0.7, r, -PI * 0.25, PI * 1.25, false); sh.lineTo(-h, h);
  sh.lineTo(-h, r); sh.absarc(-h, 0, r, PI / 2, -PI / 2, true); sh.lineTo(-h, -h);
  const P = grp(R), body = grp(P); const slab = add(body, new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false, curveSegments: 16 }), GREEN, 0, 0, -0.1);
  const face = free(grp(P, 0, 0, 0.12)), eyes = [-1, 1].map((s) => eye(face, s * 0.12, 0.07, 0, 0.095));
  const mouth = bx(face, INK, 0.12, 0.035, 0.03, 0, -0.13, 0);
  const legs = [-1, 1].map(() => link(P, DEEP, 0.045)), feet = [-1, 1].map(() => ball(R, DEEP, 0.1, 0, 0, 0, 1.3, 0.65, 1.2));
  const post = free(grp(R, 1.0, 0, 0)); add(post, prism([[-0.12, 0], [0.16, 0], [0.16, 1.2], [-0.12, 1.2], [-0.12, 0.87], [0.08, 0.7], [-0.12, 0.53]], 0.26), '#9aa2c4', 0, 0, -0.13); bx(post, '#6a7398', 0.42, 0.08, 0.4, 0.02, 0.04, 0);
  return { G, tick(u) {
    const t = u * 8;
    const T = [2.0, 3.0, 4.0];
    let back = 0; for (const a of T) back += bump(t, a - 0.55, a + 0.15);
    const base = kf(t, [[0, -0.85], [0.15, -0.85], [1.3, 0.3], [4.55, 0.3], [5.4, 0.3], [7.7, -0.85], [8, -0.85]]);
    let poke = 0; for (const a of T) poke += env(t, a - 0.02, a + 0.18, a + 0.28, a + 0.45);
    const x = base + 0.14 * poke;
    const walk = env(t, 0.15, 0.3, 1.15, 1.3) + env(t, 5.4, 5.6, 7.5, 7.7);
    let hop = 0; for (const a of [2.0, 3.0]) hop += bump(t, a + 0.45, a + 0.95);
    const shrug = bump(t, 4.6, 5.3);
    const y = 0.7 + 0.04 * walk * Math.abs(sin(t * TAU * 1.6)) + 0.3 * hop + 0.09 * shrug + 0.012 * sin(u * TAU * 7);
    P.position.set(x, y, 0);
    body.rotation.z = -PI / 2 * (S(2.55, 2.9, t) + S(3.55, 3.9, t)) - PI * S(5.5, 6.6, t) + 0.05 * sin(t * TAU * 1.6) * walk;
    body.rotation.z += 0.08 * sin((t - 4.2) * 22) * env(t, 4.3, 4.4, 4.55, 4.65);
    feet.forEach((o, i) => { const s = i ? 1 : -1, step = max(0, s * sin(t * TAU * 1.6)) * walk; o.position.set(x + s * 0.17 + 0.06 * walk * s * cos(t * TAU * 1.6), 0.06 + 0.12 * step + 0.24 * hop, 0.04); place(legs[i], [s * 0.15, -0.25, 0], [o.position.x - x, o.position.y - y, 0.04]); });
    const sad = env(t, 4.2, 4.45, 5.2, 5.5);
    face.position.y = -0.03 * sad;
    eyes.forEach(({ e, q }) => { q.position.set(0.04 * env(t, 0.9, 1.3, 4.2, 4.5) - 0.04 * env(t, 5.3, 5.6, 7.5, 7.8), -0.03 * sad, 0.043); e.scale.y = blink(u, 0.06, 0.7, 0.9) * (1 - 0.45 * sad); });
    mouth.scale.set(1 - 0.3 * sad, 1 + 2 * min(1, poke), 1);
  } };
}
sketch('missing-piece-linker--simple', piece, 1.05, 0.7, 0, 8);

// ================= new, jit: the warm-up moth
function moth() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.35;
  const M = grp(R), wingM = [], bodyM = [];
  const tint = (o, list) => { const mt = own(o); list.push(mt); return o; };
  for (const [y, r, sy] of [[0, 0.21, 1.25], [-0.21, 0.15, 1.1]]) tint(ball(M, '#9a9aae', r, 0, y, 0, 1, sy, 1), bodyM);
  tint(ball(M, '#9a9aae', 0.2, 0, 0.29, 0.03), bodyM);
  const eyes = [-1, 1].map((s) => eye(M, s * 0.1, 0.31, 0.2, 0.085));
  const ant = [-1, 1].map((s) => { const g = grp(M, s * 0.07, 0.44, 0); tube(g, '#d8d4c0', [[0, 0, 0], [s * 0.08, 0.17, 0], [s * 0.2, 0.25, 0]], 0.025); ball(g, '#d8d4c0', 0.055, s * 0.2, 0.25, 0); return g; });
  const wings = [-1, 1].map((s) => { const g = grp(M, s * 0.1, 0.02, -0.05), w = grp(g); w.scale.x = s;
    tint(add(w, prism([[0, 0.12], [0.8, 0.5], [0.66, -0.06], [0.05, -0.08]], 0.05), '#b4b4c6'), wingM);
    tint(add(w, prism([[0.02, -0.06], [0.52, -0.14], [0.36, -0.44]], 0.045), '#b4b4c6'), wingM);
    ball(w, PALE, 0.085, 0.49, 0.2, 0.05, 1, 1, 0.3); return { g, s }; });
  const feet = [-1, 1].map((s) => rod(M, '#5a5468', [s * 0.07, -0.3, 0.06], [s * 0.15, -0.43, 0.12], 0.028));
  const cold = [new THREE.Color('#9a9aae'), new THREE.Color('#b4b4c6')], hot = [new THREE.Color('#e8702a'), new THREE.Color('#ffb030')];
  return { G, tick(u) {
    const t = u * 8;
    const heat = S(0.9, 3.0, t) * (1 - S(5.7, 7.4, t));
    bodyM.forEach((q) => q.color.copy(cold[0]).lerp(hot[0], heat)); wingM.forEach((q) => q.color.copy(cold[1]).lerp(hot[1], heat));
    const shiver = env(t, 0.6, 1.2, 2.7, 3.0), fly = env(t, 3.0, 3.35, 5.4, 5.85);
    const a = S(3.2, 5.6, t) * TAU;
    const x = sin(a) * 0.48 * fly, y = 0.43 + fly * (0.42 + 0.17 * (1 - cos(a))) + 0.012 * sin(u * TAU * 6);
    M.position.set(x + 0.012 * shiver * sin(t * 55), y - 0.04 * bump(t, 2.8, 3.1) - 0.04 * bump(t, 5.75, 6.05), 0);
    M.rotation.z = -0.3 * cos(a) * fly;
    const flap = sin(t * TAU * 4);
    wings.forEach(({ g, s }) => { g.rotation.y = -s * (0.18 + 0.75 * fly * flap + 0.16 * shiver * sin(t * TAU * 6)); g.rotation.z = s * (-0.35 * (1 - heat) * (1 - fly) + 0.06 * shiver * sin(t * 40)); });
    ant.forEach((g, i) => { g.rotation.z = (i ? -1 : 1) * (0.35 * (1 - heat) - 0.1) + 0.1 * sin(u * TAU * 5 + i) + 0.25 * fly * cos(a) * 0.5; });
    eyes.forEach(({ e, q }) => { q.position.set(0.02 * cos(a) * fly, 0, 0.038); e.scale.y = blink(u, 0.05, 0.93) * (1 - 0.55 * (1 - S(0.3, 1.2, t) * (1 - S(6.2, 7.4, t)))); });
  } };
}
sketch('warmup-moth-jit', moth, 1.16, 0.94, 0, 8);

// ================= new, jit: the skating bot
function skater() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.08;
  const BODY = '#e8843a', DARK = '#3a3452';
  const B = grp(R), U = grp(B);
  bx(U, BODY, 0.6, 0.54, 0.46, 0, 0.27, 0); bx(U, DARK, 0.46, 0.2, 0.04, 0.05, 0.34, 0.235);
  const visor = bx(U, '#7ff0ff', 0.14, 0.1, 0.03, 0.12, 0.34, 0.255);
  const ant = grp(U, -0.08, 0.54, 0); rod(ant, PALE, [0, 0, 0], [0, 0.2, 0], 0.025); ball(ant, '#ffe060', 0.075, 0, 0.23, 0);
  const feet = [-1, 1].map(() => { const g = grp(R); ball(g, DARK, 0.12, 0, 0, 0, 1.4, 0.65, 1.1); return g; });
  const legs = [-1, 1].map(() => link(R, DARK, 0.05));
  const skates = [-1, 1].map(() => { const g = free(grp(R)); bx(g, '#7ff0ff', 0.36, 0.07, 0.2, 0, 0.17, 0); bx(g, '#7ff0ff', 0.05, 0.12, 0.2, -0.17, 0.24, 0); const w = [-1, 1].map((s) => { const q = grp(g, s * 0.12, 0.075, 0); ring(q, PALE, 0.048, 0.03, 0, 0, 0.09); ring(q, PALE, 0.048, 0.03, 0, 0, -0.09); bx(q, PALE, 0.1, 0.025, 0.2, 0, 0, 0); return q; }); return { g, w }; });
  const rock = free(grp(R)); ball(rock, '#8d94ad', 0.11, 0, 0.07, 0, 1.2, 0.8, 1); ball(rock, '#b8bfd4', 0.04, -0.04, 0.12, 0.07);
  return { G, tick(u) {
    // two halves of 5 s, the second the mirror of the first; the pebble sits still in the middle
    const half = u < 0.5 ? 0 : 1, dir = half ? -1 : 1, t = u * 10 - half * 5;
    const x = dir * kf(t, [[0, -1.02], [0.15, -1.02], [1.2, -0.64], [1.75, -0.64], [3.35, 0.64], [3.9, 0.64], [4.8, 1.02], [5, 1.02]]);
    const skx = dir * kf(t, [[0, -1.02], [0.15, -1.02], [1.2, -0.64], [1.95, -0.64], [3.0, 0.64], [3.9, 0.64], [4.8, 1.02], [5, 1.02]]);
    const z = 0.48 * S(1.3, 1.75, t) * (1 - S(3.4, 3.85, t));
    const skz = -0.4 * S(1.5, 1.95, t) * (1 - S(3.0, 3.4, t));
    const on = 1 - S(1.3, 1.7, t) * (1 - S(3.45, 3.85, t));
    const hopUp = bump(t, 1.2, 1.8) + bump(t, 3.35, 3.95);
    const tip = env(t, 1.75, 1.95, 3.15, 3.35);
    const glide = env(t, 0.15, 0.45, 0.9, 1.2) + env(t, 3.95, 4.2, 4.5, 4.8);
    B.position.set(x, 0.3 + 0.19 * on + 0.36 * hopUp + 0.06 * tip * Math.abs(sin(t * TAU * 2)), z);
    U.rotation.z = -0.2 * glide * dir + 0.09 * tip * sin(t * TAU * 2) - 0.12 * dir * bump(t, 0.95, 1.35);
    U.scale.y = 1 - 0.08 * bump(t, 1.05, 1.3) - 0.08 * bump(t, 3.85, 4.1) + 0.012 * sin(u * TAU * 11);
    feet.forEach((o, i) => { const s = i ? 1 : -1, step = max(0, s * sin(t * TAU * 2)) * tip; o.position.set(x + s * 0.19, 0.08 + 0.21 * on + 0.45 * hopUp + 0.2 * step, z + 0.03); place(legs[i], [o.position.x, o.position.y + 0.04, o.position.z], [x + s * 0.17, B.position.y + 0.04, z]); });
    skates.forEach(({ g, w }, i) => { g.position.set(skx + (i ? 1 : -1) * 0.19, 0, skz + 0.03); w.forEach((q) => { q.rotation.z = -skx / 0.075; }); });
    visor.position.x = 0.12 * dir * (1 - 2 * S(4.6, 5, t)); visor.scale.y = blink(u, 0.03, 0.46, 0.55) * (1 + 0.6 * bump(t, 0.9, 1.5));
    ant.rotation.z = 0.35 * glide * dir + 0.2 * sin(t * 11) * (tip + hopUp);
  } };
}
sketch('skate-bot-jit', skater, 1.18, 0.66, 0, 10);

// ================= new, jit: the rut roller
function roller() {
  const G = new THREE.Group(), R = grp(G);
  const IRON = '#7d86a8';
  const RAD = 0.68;
  const bed = free(grp(R)); add(bed, new THREE.CylinderGeometry(1.0, 1.0, 0.07, 32), '#584a66', 0, -0.045, 0);
  const groove = add(bed, new THREE.TorusGeometry(RAD, 0.085, 8, 48), '#2c2438', 0, -0.005, 0); groove.rotation.x = PI / 2; groove.scale.z = 0.35; const gm = own(groove);
  const C = grp(R), B = grp(C);
  ball(B, IRON, 0.36, 0, 0.48, 0); ball(B, '#b8c0dc', 0.09, -0.14, 0.72, 0.18);
  const eyes = [-1, 1].map((s) => eye(B, s * 0.13, 0.54, 0.335, 0.11));
  const feet = [-1, 1].map((s) => ball(C, '#e0a050', 0.13, s * 0.2, 0.095, 0.08, 1, 0.75, 1.5));
  const cold = new THREE.Color('#2c2438'), hot = new THREE.Color('#ffa028');
  return { G, tick(u) {
    const k = min(1, max(0, (u - 0.06) / 0.66)), f = k < 0.8 ? k * k / 0.8 : 1 - (1 - k) ** 2 / 0.2;
    const a = f * TAU * 3 + PI / 2 * 0;
    const speed = k < 0.8 ? k / 0.8 : (1 - k) / 0.2;
    C.position.set(sin(a) * RAD, 0, cos(a) * RAD);
    // faces the way it runs; turns to us to nap
    const run = env(u, 0.05, 0.14, 0.68, 0.74);
    let want = a + PI / 2; want -= TAU * Math.round(want / TAU);
    C.rotation.y = 0.45 + (want - 0.45) * run * (cos(a) > -2 ? 1 : 1);
    C.rotation.y = 0.45 * (1 - run) + (a + PI * 0.32) * run;
    if (u > 0.4) C.rotation.y = 0.45 * (1 - run) + (a - TAU * 3 + PI * 0.32) * run;
    const step = a * 4.5, nap = S(0.72, 0.8, u) * (1 - S(0.94, 0.99, u));
    feet.forEach((o, i) => { o.position.y = 0.095 + 0.13 * max(0, sin(step + i * PI)) * run; });
    B.position.y = 0.022 * Math.abs(sin(step)) * run - 0.07 * nap + 0.025 * sin(u * TAU * 12) * nap;
    B.rotation.z = -0.22 * speed * run + 0.1 * nap; B.rotation.x = 0.08 * speed * run;
    feet.forEach((o, i) => { o.position.x = (i ? 1 : -1) * 0.19 - sin(B.rotation.z) * 0.32; o.position.z = 0.05 + sin(B.rotation.x) * 0.32; });
    eyes.forEach(({ e, q }) => { q.position.set(0, -0.01, 0.05); e.scale.y = max(0.1, (1 - 0.9 * nap) * blink(u, 0.03)) * (1 - 0.35 * speed * run); });
    gm.color.copy(cold).lerp(hot, S(0.12, 0.6, u) * (1 - S(0.76, 0.98, u)));
  } };
}
sketch('rut-roller-jit', roller, 0.98, 0.34, 0, 7);

// ================= new, runtime: the whistle bird
function whistler() {
  const G = new THREE.Group(), R = grp(G);
  const TEAL = '#2fb5a8', DEEP = '#1d7a80', ORANGE = '#ff9a3a', BRASS = '#ffd45a';
  const C = grp(R), Y = grp(C), B = grp(Y);
  // faces +x
  ball(B, TEAL, 0.38, 0, 0.57, 0, 1.05, 0.95, 0.95); ball(B, '#bfeee0', 0.27, 0.16, 0.49, 0, 1, 1, 0.95);
  const head = grp(B, 0.19, 0.93, 0); ball(head, TEAL, 0.25, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(head, 0.15, 0.06, s * 0.18); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.047, 0.045, 0, s * 0.052); return e; });
  const beak = [-1, 1].map((s) => { const g = grp(head, 0.21, -0.03, 0); add(g, new THREE.ConeGeometry(0.085, 0.2, 8), ORANGE, 0.08, s * 0.025, 0).rotation.z = -PI / 2; return { g, s }; });
  const tail = grp(B, -0.34, 0.62, 0); ball(tail, DEEP, 0.2, -0.13, 0.05, 0, 1.4, 0.4, 0.7);
  const wings = [-1, 1].map((s) => { const g = grp(B, -0.02, 0.72, s * 0.34); ball(g, DEEP, 0.2, -0.08, -0.1, s * 0.02, 1.25, 0.85, 0.35); return { g, s }; });
  const cord = ring(B, '#e0364a', 0.27, 0.025, 0.13, 0.78, 0); cord.rotation.x = PI / 2; cord.rotation.y = -0.5;
  const wh = free(grp(B)); add(wh, new THREE.CylinderGeometry(0.095, 0.095, 0.11, 14), BRASS, 0, 0, 0).rotation.x = PI / 2; bx(wh, BRASS, 0.15, 0.065, 0.09, -0.07, 0.04, 0); ball(wh, INK, 0.035, 0, -0.02, 0.06);
  const string = link(B, '#e0364a', 0.018);
  const legs = [-1, 1].map(() => link(C, ORANGE, 0.035)), feet = [-1, 1].map(() => ball(C, ORANGE, 0.085, 0, 0, 0, 1.5, 0.5, 1));
  const rays = free(grp(R)); for (const a of [-0.55, 0, 0.55]) rod(rays, '#fff3b0', [cos(a) * 0.12, sin(a) * 0.12, 0], [cos(a) * 0.36, sin(a) * 0.36, 0], 0.05, 0.015);
  const feather = free(grp(R)); ball(feather, '#eafffb', 0.14, 0, 0, 0, 0.45, 1.25, 0.2); rod(feather, DEEP, [0, -0.22, 0], [0, 0.1, 0], 0.012);
  return { G, tick(u) {
    const T = 7, t0 = u * T;
    // everything but the little ripple of the peep holds still from 2.75 to 3.45
    const t = t0 < 2.75 ? t0 : t0 < 3.45 ? 2.75 : t0;
    const X = kf(t, [[0, -0.5], [0.2, -0.5], [0.8, -0.24], [1.4, 0.02], [2.3, 0.02], [2.75, 0.18], [3.45, 0.18], [3.95, 0.34], [4.3, 0.34], [4.9, 0.34], [6.6, -0.5], [7, -0.5]]);
    const hops = [[0.2, 0.8], [0.8, 1.4], [2.45, 3.05], [3.45, 3.95], [4.9, 5.45], [5.45, 6.0], [6.0, 6.6]];
    let h = 0, sq = 0; for (const [a, b] of hops) { const k = min(1, max(0, (t - a) / (b - a))); h += 0.22 * sin(PI * k); sq += bump(t, a - 0.12, a + 0.1); }
    if (t > 2.45 && t <= 3.45) h = 0.22 * sin(PI * min(0.5, (t - 2.45) / 0.6));
    const resume = t > 3.45 ? 0.22 * max(0, 1 - (t - 3.45) / 0.45) * (1) : 0;
    if (t > 3.45 && t < 3.95) h = resume * (1 - 0) ;
    C.position.set(X, 0, 0);
    const turn = S(4.35, 4.85, t) * (1 - S(6.55, 6.95, t));
    Y.rotation.y = -0.2 - (PI - 0.4) * turn; C.rotation.y = 0;
    feet.forEach((o, i) => o.position.set(0, 0, 0));
    B.position.y = h - 0.05 * sq;
    B.scale.set(1 + 0.05 * sq, 1 - 0.09 * sq + 0.015 * sin(u * TAU * 8), 1 + 0.05 * sq);
    const blow = env(t, 1.55, 1.95, 3.45, 3.7);
    const puff = env(t, 2.0, 2.25, 2.35, 2.6);
    head.rotation.z = 0.2 * bump(t, 1.45, 1.85) + 0.06 * sin(u * TAU * 6) * (1 - blow); head.scale.setScalar(1 + 0.12 * puff);
    beak.forEach(({ g, s }) => { g.rotation.z = s * 0.3 * blow; });
    const rest = [0.45, 0.55, 0.16], at = [0.55, 0.9, 0.0], w = L3(rest, at, blow);
    w[0] += 0.03 * sin(u * TAU * 10) * (1 - blow);
    wh.position.set(...w); place(string, [0.36, 0.76, 0.08], w);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * (0.5 * min(1, h * 4) + 0.02); g.rotation.z = 0.3 * min(1, h * 4); });
    tail.rotation.z = 0.2 * sin(u * TAU * 7) * (1 - blow) + 0.3 * blow;
    // legs run from the body down to the feet, turned with it
    feet.forEach((o, i) => { const s = i ? 1 : -1, c = cos(Y.rotation.y), sn = sin(Y.rotation.y), lx = s * 0.05 * sin(t * 6) * 0, lz = s * 0.14; const px = 0.05 * c + lz * sn + lx, pz = -0.05 * sn + lz * c; o.position.set(px, 0.045 + max(0, h - 0.03) * (i ? 1 : 0.75), pz); o.rotation.y = Y.rotation.y; place(legs[i], [px, o.position.y, pz], [px * 0.8, 0.3 + B.position.y, pz * 0.8]); });
    eyes.forEach((e) => { e.scale.y = blink(u, 0.06, 0.62, 0.88) * (1 - 0.0); });
    const ring_ = env(t0, 2.6, 2.75, 3.3, 3.45);
    rays.position.set(X + 0.82, 1.0 + h, 0.1); size(rays, ring_ * (1 + 0.18 * sin((t0 - 2.6) * 14)));
    const fy = kf(t, [[0, 1.8], [0.6, 1.72], [2.75, 1.25], [3.45, 1.25], [5.2, 0.12], [6.2, 0.1], [7, 0.1]]);
    feather.position.set(-0.55 + 0.17 * sin(t * 3.2), fy, 0.25); feather.rotation.z = 0.8 * sin(t * 3.2 + 1.2) + 1.4 * S(4.9, 5.2, t); size(feather, S(0.1, 0.5, t) * (1 - S(5.7, 6.5, t)));
  } };
}
sketch('whistle-bird-runtime', whistler, 1.12, 0.85, 0, 7);

// ================= new, runtime: moss back
function mossback() {
  const G = new THREE.Group(), R = grp(G);
  const SKIN = '#8fa3c4', SHELL = '#5f719a';
  const C = grp(R), Y = grp(C), B = grp(Y);
  ball(B, SHELL, 0.56, -0.05, 0.3, 0, 1.15, 0.85, 0.95); ball(B, SKIN, 0.54, -0.05, 0.25, 0, 1.18, 0.4, 0.98);
  const head = grp(B, 0.55, 0.3, 0); ball(head, SKIN, 0.24, 0.05, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(head, 0.2, 0.07, s * 0.16); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.047, 0.047, 0, s * 0.05); return e; });
  const feet = [[0.32, 0.3], [-0.42, 0.3], [0.32, -0.3], [-0.42, -0.3]].map(([x, z]) => ({ x, z, o: ball(Y, SKIN, 0.13, x, 0.085, z, 1.2, 0.7, 1) }));
  const sprig = (x, y, z, s) => { const g = grp(B, x, y, z); for (const [dx, dy, r] of [[0, 0.04, 0.13], [-0.1, 0.0, 0.09], [0.11, 0.01, 0.09], [0.02, 0.13, 0.08]]) ball(g, '#63c45a', r, dx, dy, 0); ball(g, '#a6e87a', 0.045, 0.02, 0.19, 0.06); g.userData.s = s; return g; };
  const moss = [sprig(-0.12, 0.76, 0, 1.15), sprig(-0.43, 0.66, 0.14, 0.85)], fresh = sprig(0.24, 0.72, 0.14, 1.3);
  ball(fresh, '#ff9ac0', 0.07, 0.02, 0.24, 0.04);
  const gust = [0.95, 0.62, 0.3].map((y, i) => { const g = free(grp(R)); tube(g, '#dfe8ff', [[-0.34, 0, 0], [-0.05, 0.05, 0], [0.22, 0.01, 0], [0.3, 0.11, 0], [0.19, 0.14, 0]], 0.022); return { g, y, i }; });
  return { G, tick(u) {
    const t = u * 9;
    const X = kf(t, [[0, -0.35], [0.1, -0.35], [2.2, 0.22], [9, 0.22]]) - 0.57 * S(7.0, 8.8, t);
    const walk = env(t, 0.1, 0.4, 1.9, 2.2) + env(t, 7.1, 7.4, 8.6, 8.9);
    const nap = S(2.3, 2.9, t) * (1 - S(5.4, 5.9, t));
    const turn = S(6.3, 7.1, t) * (1 - S(8.5, 9.0, t));
    C.position.set(X, 0, 0); Y.rotation.y = -0.4 - (PI - 0.8) * turn;
    feet.forEach((f, i) => { const ph = t * TAU * 1.1 + (i % 3 ? PI : 0); f.o.position.set(f.x + 0.07 * cos(ph) * walk, 0.085 + 0.1 * max(0, sin(ph)) * walk, f.z); });
    const gustK = env(t, 3.2, 3.6, 4.6, 5.0);
    B.position.y = 0.04 - 0.035 * nap + 0.025 * walk * Math.abs(sin(t * TAU * 1.1));
    B.scale.set(1, 1 + 0.035 * nap * sin(t * TAU * 0.7) - 0.05 * gustK, 1);
    B.rotation.z = 0.04 * sin(t * TAU * 1.1) * walk;
    head.position.set(0.55 - 0.16 * nap, 0.3 - 0.07 * nap + 0.06 * bump(t, 5.9, 6.3), 0);
    head.rotation.z = -0.15 * nap + 0.25 * bump(t, 5.6, 6.3);
    eyes.forEach((e) => { e.scale.y = max(0.1, (1 - 0.9 * nap) * blink(u, 0.08, 0.94)); });
    moss.forEach((g, i) => { g.scale.setScalar(g.userData.s); g.rotation.z = -0.55 * gustK * (1 + 0.25 * sin(t * 17 + i * 2)) + 0.05 * sin(u * TAU * 5 + i); });
    size(fresh, fresh.userData.s * over(t, 5.75, 6.35) * (1 - S(7.4, 8.8, t))); fresh.rotation.z = 0.2 * sin((t - 5.7) * 12) * env(t, 5.9, 6.1, 6.6, 7.0);
    gust.forEach(({ g, y, i }) => { const k = min(1, max(0, (t - 2.95 - i * 0.22) / 1.7)); g.position.set(-0.95 + 1.9 * k, y + 0.08 * sin(k * 9 + i), 0.5); size(g, sin(PI * k) * 1.25); });
  } };
}
sketch('moss-back-runtime', mossback, 1.08, 0.6, 0, 9);

// ================= new, libraries: the flapping book
function flapper() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.2;
  const RED = '#d8433a', PAGE = '#f6ecd2', GOLD = '#f0c257';
  const W = 0.62, D = 0.72;
  const C = grp(R), K = grp(C); K.scale.setScalar(1.5);
  // two covers hinged on the spine, which runs front to back
  const half = () => { const g = grp(K); const c = grp(g); bx(c, RED, W, 0.06, D, W / 2, -0.03, 0); bx(c, PAGE, W - 0.07, 0.09, D - 0.08, (W - 0.07) / 2 + 0.02, 0.045, 0); for (const z of [-D / 2 + 0.07, D / 2 - 0.07]) bx(c, GOLD, 0.1, 0.064, 0.1, W - 0.07, -0.032, z); return g; };
  const right = half(), left = half(); left.scale.x = -1;
  const spine = rod(K, RED, [0, 0, -D / 2], [0, 0, D / 2], 0.085);
  const head = grp(K, 0, 0.03, D / 2 + 0.02); ball(head, RED, 0.17, 0, 0, 0, 1.15, 0.9, 0.7);
  const eyes = [-1, 1].map((s) => eye(head, s * 0.09, 0.04, 0.1, 0.085));
  const tail = grp(K, 0, 0, -D / 2); const rib = [...Array(5)].map(() => link(tail, GOLD, 0.04));
  const mote = free(grp(R)); ball(mote, '#ffe9a8', 0.08, 0, 0, 0); ball(mote, '#fffbe0', 0.04, -0.02, 0.03, 0.05);
  return { G, tick(u) {
    const t = u * 8;
    const open = S(2.0, 2.45, t) * (1 - S(5.8, 6.35, t));
    const fly = env(t, 2.4, 3.0, 5.0, 5.8);
    const a = S(2.6, 5.5, t) * TAU;
    const flap = sin(t * TAU * 2.6);
    const sleep = 1 - S(1.5, 1.9, t) * (1 - S(6.4, 7.2, t));
    C.position.set(L(-W / 2 * 1.5, 0, open) + 0.3 * sin(a) * fly, 0.14 + 0.7 * fly + 0.2 * (1 - cos(a)) * fly * 0.6 - 0.09 * flap * fly + 0.16 * bump(t, 1.55, 1.95), 0.25 * (cos(a) - 1) * fly);
    K.rotation.z = -0.3 * cos(a) * fly + 0.07 * sin(t * 20) * env(t, 1.45, 1.6, 1.8, 2.0); K.rotation.x = 0.28 * fly; K.rotation.y = 0.35 * cos(a) * fly;
    const wing = 0.12 + 0.62 * flap * fly + 0.3 * (1 - fly);
    right.rotation.z = wing * open;
    left.rotation.z = L(-PI, -wing, open);
    left.position.y = 0.17 * (1 - open) + 0.012 * sin(u * TAU * 6) * sleep * (1 - open);
    spine.position.y = 0.08 * (1 - open); spine.scale.set(1 + 0.0, 1, 1 + 0.9 * (1 - open)); spine.scale.set(1 + 0.6 * (1 - open), 1, 1 + 0.6 * (1 - open));
    head.position.y = 0.08 * (1 - open) + 0.03 + 0.012 * sin(u * TAU * 6) * sleep;
    head.position.x = 0.16 * (1 - open);
    eyes.forEach(({ e, q }) => { q.position.set(0.02 * cos(a) * fly, 0, 0.038); e.scale.y = max(0.1, (1 - 0.9 * sleep) * blink(u, 0.55, 0.68)); });
    let prev = [0, 0, 0]; rib.forEach((o, i) => { const next = [0.09 * sin(u * TAU * 5 - i * 0.9) * (0.3 + fly), prev[1] - 0.04 * (i < 2 ? 1 : 0) * open - 0.02 * fly * sin(t * 9 - i), -0.11 * (i + 1)]; place(o, prev, next); prev = next; });
    const come = S(0.3, 1.55, t), gone = S(1.55, 2.4, t);
    mote.position.set(L(L(1.0, 0.34, come), 1.0, gone), L(L(1.2, 0.38, come), 1.4, gone) + 0.1 * sin(t * 6) * (1 - bump(t, 1.4, 1.7)), 0.12);
    size(mote, S(0.3, 0.7, t) * (1 - S(1.9, 2.4, t)));
  } };
}
sketch('book-flapper-libraries', flapper, 1.2, 0.8, 0, 8);

// ================= new, libraries: the card-drawer bot
function cardBot() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.42;
  const WOOD = '#b9773f', EDGE = '#7a4a24', BRASS = '#ffd45a';
  const C = grp(R), B = grp(C);
  bx(B, WOOD, 0.74, 0.34, 0.52, 0, 0.66, 0); bx(B, EDGE, 0.8, 0.07, 0.58, 0, 0.86, 0);
  for (const s of [-1, 1]) bx(B, WOOD, 0.07, 0.34, 0.52, s * 0.335, 0.33, 0); bx(B, EDGE, 0.74, 0.34, 0.05, 0, 0.33, -0.235); bx(B, EDGE, 0.74, 0.07, 0.56, 0, 0.15, 0);
  bx(B, '#2a2030', 0.52, 0.16, 0.04, 0, 0.69, 0.26);
  const visor = [-1, 1].map((s) => bx(B, '#7ff0ff', 0.11, 0.09, 0.03, s * 0.12, 0.69, 0.285));
  const dr = grp(B, 0, 0.33, 0); bx(dr, WOOD, 0.58, 0.27, 0.06, 0, 0, 0.27); bx(dr, EDGE, 0.54, 0.04, 0.48, 0, -0.11, 0.02); for (const s of [-1, 1]) bx(dr, EDGE, 0.035, 0.17, 0.48, s * 0.265, -0.03, 0.02);
  ball(dr, BRASS, 0.07, 0, -0.01, 0.33);
  const cards = [...Array(5)].map((_, i) => { const g = free(grp(dr, 0, -0.09, -0.16 + i * 0.085)); bx(g, i % 2 ? '#f6ecd2' : '#e4d4a8', 0.42, 0.22, 0.025, 0, 0.11, 0); bx(g, '#c23b32', 0.12, 0.05, 0.03, -0.12 + i * 0.06, 0.235, 0); return g; });
  const feet = [-1, 1].map((s) => ball(C, EDGE, 0.13, s * 0.22, 0.065, 0.04, 1.2, 0.6, 1.4));
  const legs = [-1, 1].map(() => link(C, EDGE, 0.05));
  return { G, tick(u) {
    const t = u * 7.5;
    const K = [[0, -0.42], [0.2, -0.42], [0.65, 0], [4.6, 0], [5.05, 0.4], [5.7, 0.4], [6.7, -0.42], [7.5, -0.42]];
    const X = kf(t, K), v = (kf(t + 0.05, K) - kf(t - 0.05, K)) / 0.1;
    const run = min(1, Math.abs(v) * 1.4);
    C.position.x = X;
    B.rotation.z = -0.13 * v + 0.05 * bump(t, 0.65, 0.95) - 0.05 * bump(t, 5.05, 5.35);
    B.position.y = 0.02 * Math.abs(sin(t * TAU * 3)) * run + 0.012 * sin(u * TAU * 8);
    feet.forEach((o, i) => { const s = i ? 1 : -1; o.position.y = 0.065 + 0.1 * max(0, s * sin(t * TAU * 3)) * run; place(legs[i], [s * 0.22, o.position.y, 0], [s * 0.22, 0.17 + B.position.y, 0]); });
    const open = over(t, 1.05, 1.55) * (1 - S(3.8, 4.2, t));
    dr.position.z = 0.44 * open;
    const pick = over(t, 2.85, 3.25) * (1 - S(3.5, 3.8, t));
    cards.forEach((g, i) => { const flick = bump(t, 1.7 + i * 0.2, 2.05 + i * 0.2); g.rotation.x = 0.65 * flick - 0.15 * open * (i < 2 ? 1 : 0); g.position.y = -0.09 + 0.1 * flick * open + (i === 2 ? 0.34 * pick : 0); g.scale.setScalar(i === 2 ? 1 + 0.15 * pick : 1); });
    const look = env(t, 1.4, 1.6, 2.6, 2.9);
    visor.forEach((o, i) => { o.position.x = (i ? 1 : -1) * 0.12 + 0.03 * max(-1, min(1, v)) ; o.position.y = 0.69 - 0.035 * look; o.scale.y = blink(u, 0.03, 0.58, 0.72) * (1 + 0.5 * pick); });
  } };
}
sketch('card-bot-libraries', cardBot, 0.92, 0.55, 0, 7.5);

// ================= new, libraries: the old dust sleeper
function dust() {
  const G = new THREE.Group(), R = grp(G);
  const FL = '#a8a3b4', LIGHT = '#c6c1d0', FADE = '#c08a98';
  const C = grp(R), B = grp(C, 0, 0.45, 0), Sq = grp(B);
  ball(Sq, FL, 0.45, 0, 0, 0);
  for (let i = 0; i < 26; i++) { const y = 1 - (i + 0.5) / 26 * 1.75, r = Math.sqrt(1 - y * y), a = i * 2.4; const x = cos(a) * r, z = sin(a) * r; if (z > 0.62 && Math.abs(y) < 0.55) continue; ball(Sq, i % 3 ? FL : LIGHT, 0.15 + 0.03 * (i % 2), x * 0.39, max(-0.27, y * 0.39), z * 0.39); }
  const eyes = [-1, 1].map((s) => { const e = grp(Sq, s * 0.16, 0.03, 0.43); ball(e, PALE, 0.11, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.06, 0, 0, 0.05, 1, 1, 0.6); const lid = bx(Sq, '#5c5670', 0.2, 0.035, 0.05, s * 0.16, 0.03, 0.505); return { e, q, lid }; });
  const bow = grp(Sq, 0.2, 0.46, 0.14); for (const s of [-1, 1]) { ball(bow, FADE, 0.12, s * 0.13, 0.02 + s * 0.015, 0, 1.2, 0.65, 0.45); tube(bow, FADE, [[0, 0, 0], [s * 0.07, -0.09, 0.08], [s * 0.15, -0.17, 0.13]], 0.026); } ball(bow, '#96606e', 0.065, 0, 0, 0.02);
  const puffs = [...Array(9)].map((_, i) => free(ball(R, i % 2 ? '#d8d2c4' : LIGHT, 0.12, 0, 0, 0)));
  return { G, tick(u) {
    const t = u * 9;
    const roll = kf(t, [[0, 0], [1.6, 0], [2.4, 1], [3.0, 1], [3.8, 0], [9, 0]]);
    const gasp = env(t, 4.3, 5.2, 5.35, 5.55), sneeze = bump(t, 5.35, 5.9);
    const breath = sin(u * TAU * 5);
    C.position.x = 0.45 * roll - 0.1 * sneeze;
    B.rotation.z = -1.25 * roll + 0.22 * gasp - 0.34 * sneeze;
    B.position.y = 0.45 + 0.16 * bump(t, 5.4, 5.85) + 0.02 * bump(t, 1.6, 2.4);
    const sx = 1 - 0.1 * gasp + 0.18 * bump(t, 5.45, 5.75), sy = 1 + 0.04 * breath * (1 - gasp) + 0.16 * gasp - 0.2 * bump(t, 5.45, 5.75) - 0.12 * bump(t, 5.85, 6.2);
    Sq.scale.set(sx, sy, sx); Sq.position.y = -0.4 * (1 - sy) * cos(B.rotation.z);
    const wake = env(t, 4.2, 4.6, 5.2, 5.35), half = env(t, 6.2, 6.5, 6.9, 7.3);
    eyes.forEach(({ e, q, lid }) => { const open = max(wake, 0.45 * half); e.scale.y = max(0.08, open); q.position.set(0, 0, 0.05); q.scale.y = max(0.08, open); lid.position.y = 0.03 - 0.015 * (1 - open) + 0.11 * open; lid.rotation.z = 0; });
    bow.rotation.z = 0.06 * breath - 0.3 * sneeze + 0.2 * sin((t - 5.6) * 16) * env(t, 5.6, 5.8, 6.2, 6.7);
    puffs.forEach((o, i) => { const k = min(1, max(0, (t - 5.45 - (i % 3) * 0.06) / 1.6)), a = -0.5 + i * 0.28; const d = 0.5 + 0.75 * Math.sqrt(k) * (0.7 + 0.1 * (i % 4)); o.position.set(C.position.x + cos(a) * d, 0.42 + sin(a) * d * 0.55 - 0.25 * k * k, 0.35 + 0.1 * (i % 3)); size(o, sin(PI * k ** 0.6) * (0.95 + 0.35 * (i % 3))); });
  } };
}
sketch('dust-sleeper-libraries', dust, 0.9, 0.55, 0, 9);

// ================= new, linker: the second-time pigeon
function pigeon() {
  const G = new THREE.Group(), R = grp(G);
  const BLUE = '#8796bd', DEEP = '#535f88', NECK = '#57b59a', ORANGE = '#f08a4a', BRASS = '#ffd45a';
  const post = free(grp(R, 0.6, 0, 0)); rod(post, '#6a7398', [0, 0, 0], [0, 0.55, 0], 0.07); bx(post, '#9aa2c4', 0.44, 0.09, 0.4, 0, 0.58, 0); bx(post, '#6a7398', 0.32, 0.06, 0.32, 0, 0.03, 0);
  const C = grp(R), Y = grp(C), B = grp(Y); C.scale.setScalar(1.45);
  ball(B, BLUE, 0.27, 0, 0.42, 0, 1.3, 0.95, 0.95);
  const tail = grp(B, -0.3, 0.45, 0); ball(tail, DEEP, 0.17, -0.11, 0, 0, 1.5, 0.35, 0.75);
  const head = grp(B, 0.24, 0.6, 0); ball(head, NECK, 0.15, 0, 0.0, 0, 1, 1.25, 1); ball(head, BLUE, 0.19, 0.05, 0.19, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(head, 0.11, 0.23, s * 0.155); ball(e, PALE, 0.065, 0, 0, 0); ball(e, INK, 0.036, 0.033, 0, s * 0.04); return e; });
  add(head, new THREE.ConeGeometry(0.06, 0.16, 8), ORANGE, 0.29, 0.16, 0).rotation.z = -PI / 2;
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.02, 0.52, s * 0.23); const w = grp(g); ball(w, DEEP, 0.22, -0.07, -0.05, s * 0.02, 1.25, 0.7, 0.28); bx(w, PALE, 0.05, 0.19, 0.04, -0.2, -0.06, s * 0.07); return { g, w, s }; });
  const legs = [-1, 1].map(() => link(Y, ORANGE, 0.03)), feet = [-1, 1].map((s) => ball(Y, ORANGE, 0.065, 0, 0, 0, 1.6, 0.55, 1));
  const tag = grp(Y); bx(tag, BRASS, 0.13, 0.11, 0.06, 0, 0, 0); for (const s of [-1, 1]) bx(tag, BRASS, 0.022, 0.07, 0.03, s * 0.033, -0.08, 0);
  const curve = new THREE.CatmullRomCurve3([[-0.65, 0], [-0.4, 0.62], [0.2, 0.45], [0.0, 0.74], [-0.45, 0.7], [-0.25, 0.58], [0.3, 0.82], [0.6, 0.625]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  return { G, tick(u) {
    const t = u * 9;
    // slow searching flight, preen, drop back to the start, then straight there
    const k1 = S(0.4, 3.4, t), back = S(4.7, 5.6, t), k2 = min(1, max(0, (t - 6.15) / 0.55)), k3 = S(7.7, 8.7, t);
    let x = -0.65, y = 0, z = 0, dir = 1, air = 0;
    if (t < 4.7) { const p = curve.getPoint(k1); x = p.x; y = p.y; air = env(t, 0.35, 0.55, 3.2, 3.45); dir = kf(t, [[0, 1], [1.45, 1], [1.75, -1], [2.45, -1], [2.75, 1], [4.7, 1]]); }
    else if (t < 6.15) { x = L(0.6, -0.65, back); y = L(0.625, 0, back) + 0.3 * sin(PI * back); air = env(t, 4.65, 4.85, 5.4, 5.65); dir = kf(t, [[4.7, 1], [4.95, -1], [5.55, -1], [5.95, 1]]); }
    else if (t < 7.7) { const e = k2 * k2 * (3 - 2 * k2); x = L(-0.65, 0.6, e); y = L(0, 0.625, e) + 0.06 * sin(PI * e); air = env(t, 6.1, 6.2, 6.62, 6.78); }
    else { x = L(0.6, -0.65, k3); y = L(0.625, 0, k3) + 0.35 * sin(PI * k3); air = env(t, 7.65, 7.85, 8.5, 8.75); dir = kf(t, [[7.7, 1], [7.95, -1], [8.6, -1], [8.95, 1]]); }
    C.position.set(x, y, z);
    Y.rotation.y = -0.3 - (PI - 0.6) * (1 - dir) / 2;
    const preen = env(t, 3.6, 3.9, 4.3, 4.6), proud = env(t, 6.75, 7.0, 7.45, 7.7), rummage = sin(t * TAU * 4) * preen;
    const flap = sin(t * TAU * (t > 6.1 && t < 6.8 ? 4.5 : 3));
    B.position.y = -0.04 * air * flap + 0.012 * sin(u * TAU * 9) - 0.06 * bump(t, 6.0, 6.2);
    B.rotation.z = 0.12 * air - 0.25 * air * (t > 6.1 && t < 6.8 ? 1 : 0) - 0.06 * bump(t, 6.7, 7.0);
    B.scale.setScalar(1 + 0.08 * proud);
    head.rotation.y = 1.9 * preen * (1) ; head.rotation.z = -0.35 * preen + 0.08 * rummage + 0.3 * proud + 0.1 * sin(u * TAU * 10) * (1 - air) * (1 - preen) - 0.3 * bump(t, 0.05, 0.4);
    head.position.set(0.24 - 0.08 * preen, 0.6 - 0.07 * preen + 0.03 * rummage, 0);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * air * (1.25 + 0.95 * flap) - s * 0.25 * preen * (s > 0 ? 1 : 0); });
    tail.rotation.z = 0.25 * proud + 0.15 * sin(t * 5) * air;
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(0.03 - 0.1 * air, 0.035 + 0.1 * air, s * 0.12); place(legs[i], [f.position.x, f.position.y, f.position.z], [0, 0.24 + B.position.y, s * 0.11]); });
    tag.position.set(feet[1].position.x, feet[1].position.y + 0.11, feet[1].position.z + 0.06); tag.rotation.z = 0.35 * air * sin(t * 11);
    eyes.forEach((e) => { e.scale.y = blink(u, 0.02, 0.57, 0.8) * (1 - 0.75 * proud); });
  } };
}
sketch('two-trip-pigeon-linker', pigeon, 1.34, 1.05, 0, 9);

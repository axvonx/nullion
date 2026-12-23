// Agent 10's sketches. Constant across the tortoises: the green skin, the yellow cheek patch and the big half-lidded eyes.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const SKIN = '#8cc25a', SKIN2 = '#5f9143', CHEEK = '#f2c83a', GOLD = '#f4c542';
const PI = Math.PI;
// ---- motion helpers
const frac = (v) => v - floor(v);
const lerp = (a, b, k) => a + (b - a) * k;
const pulse = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const blinkAt = (u, ...ts) => ts.reduce((k, t) => max(k, pulse(u, t - 0.018, t - 0.004, t + 0.004, t + 0.018)), 0);
const bump = (u, a, b) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0);
// distance travelled as a function of u, from a speed curve, scaled so that one loop covers exactly `total`
function travel(speed, total) { const N = 2000, T = [0]; for (let i = 1; i <= N; i++) T.push(T[i - 1] + speed((i - 0.5) / N)); const k = total / T[N]; return (u) => { const x = min(N, max(0, u * N)), i = min(N - 1, floor(x)); return k * lerp(T[i], T[i + 1], x - i); }; }
// a rod whose two ends can be moved every frame: limbs, necks and stalks stay joined
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = max(0.02, d.length()); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); }; }
// four legs whose feet stay where they were put down: `dist` is how far the body has travelled over the floor
function gait(B, hx, hz, hy, r = 0.11, foot = SKIN2) {
  const L = [[-hx, hz, 0], [hx, hz, 0.25], [-hx, -hz, 0.5], [hx, -hz, 0.75]].map(([x, z, off]) => ({ x, z, off, rod: limb(B, SKIN, r), pad: ball(B, foot, r * 1.1, x, 0.07, z, 1.2, 0.6, 1) }));
  return (dist, stride, moving = 1, tuck = 0) => { const duty = 0.75, A = stride * duty / 2; L.forEach((l) => {
    const q = frac(dist / stride + l.off); let dx, ly = 0; if (q < duty) dx = A * (1 - 2 * q / duty); else { const w = (q - duty) / (1 - duty); dx = A * (2 * S(0, 1, w) - 1); ly = 0.1 * sin(PI * w) * moving; }
    const f = [lerp(l.x + dx, l.x * 0.7, tuck), lerp(0.07 + ly - B.position.y, hy + 0.04, tuck), l.z * lerp(1.1, 0.7, tuck)];
    l.rod([l.x * lerp(1, 0.7, tuck), hy, l.z * lerp(1, 0.7, tuck)], f); l.pad.position.set(f[0] + 0.04, f[1], f[2]); }); };
}
// ---- shared tortoise parts
function face(p, k = 1) { // head centred on (0,0,0), looking +x
  const H = grp(p); H.scale.setScalar(k); ball(H, SKIN, 0.2, 0, 0, 0, 1.25, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.1, 0.09, s * 0.15); ball(e, PALE, 0.095, 0, 0, 0); ball(e, INK, 0.058, 0.07, -0.005, s * 0.04); bx(H, SKIN2, 0.19, 0.05, 0.12, 0.12, 0.18, s * 0.16).rotation.z = -0.12; ball(H, CHEEK, 0.07, 0.02, -0.06, s * 0.17, 1.4, 0.8, 0.6); return e; });
  rod(H, INK, [0.2, -0.07, -0.1], [0.2, -0.07, 0.1], 0.014);
  H.userData.blink = (b) => eyes.forEach((e) => { e.scale.y = 1 - 0.88 * b; });
  return H;
}
// a road with dashes sliding past; they shrink away at both ends
function dashes(p, c = '#6a7294', long = 2.3) { bx(p, '#3a4160', long, 0.02, 1.24, 0, -0.012, 0).userData.detached = true; const D = [...Array(6)].map((_, i) => bx(p, c, 0.22, 0.03, 0.06, 0, 0.01, i % 2 ? 0.52 : -0.52)); return (dist) => D.forEach((d, i) => { const x = frac((i * 0.35 - dist) / 2.1) * 2.1 - 1.05; d.position.x = x; d.scale.x = max(0.001, 1 - S(0.8, 1.04, Math.abs(x))); d.visible = d.scale.x > 0.3; }); }
function dome(p, c1, c2, r = 0.55) { const s = grp(p); add(s, new THREE.SphereGeometry(r, 18, 10, 0, TAU, 0, PI / 2), c1).scale.set(1.15, 0.95, 0.9); const rim = add(s, new THREE.TorusGeometry(r, 0.06, 6, 24), c2); rim.rotation.x = PI / 2; rim.scale.set(1.15, 0.9, 1); ball(s, c1, r * 0.9, 0, 0, 0, 1.15, 0.14, 0.9);
  for (const [a, b] of [[0, 0], [0.85, 0.3], [-0.85, 0.3], [0, 0.82], [0, -0.82], [1.9, 0.7], [-1.9, 0.7]]) { const x = r * 1.15 * sin(a) * cos(b ? 0.5 : 0) * (b ? 0.8 : 0), z = r * 0.9 * cos(a) * (b ? 0.78 : 0), y = r * 0.95 * Math.sqrt(max(0, 1 - (x / (r * 1.15)) ** 2 - (z / (r * 0.9)) ** 2)); ball(s, c2, 0.13, x, y, z, 1.1, 0.45, 1.1); }
  return s; }
// a white gloved hand pointing down; its origin is the fingertip
function glove(p) { const g = grp(p), W0 = '#f4f1e8'; g.userData.detached = true; rod(g, W0, [0, 0.02, 0], [0, 0.26, 0], 0.065); ball(g, W0, 0.065, 0, 0.03, 0); ball(g, W0, 0.16, -0.05, 0.34, 0, 1.05, 0.9, 0.85); for (const [x, y] of [[-0.11, 0.23], [-0.18, 0.28]]) ball(g, W0, 0.07, x, y, 0.02); rod(g, W0, [0.04, 0.34, 0], [0.15, 0.22, 0], 0.055); ball(g, W0, 0.055, 0.15, 0.22, 0); rod(g, '#4a78c8', [-0.05, 0.42, 0], [-0.05, 0.58, 0], 0.13, 0.15); return g; }
// 1. kernel-sched: the priority-inheritance tortoise, seen from the side. A long-legged bird is shut out by a locked gate; the tortoise on the
// other side has the key and creeps. The bird unscrews its own legs, they screw in under the shell, the tortoise sprints on them, unlocks,
// and hands them back.
/** a jointed bird leg of fixed length with a screw thread on top; set(hip, foot, bend, spin) */
function stilt(p) {
  const g = grp(p), C = '#ffb02e', C2 = '#d9791e', L = 0.52; g.userData.detached = true;
  const up = limb(g, C, 0.075, 0.06), lo = limb(g, C, 0.055, 0.045), knee = ball(g, C2, 0.095, 0, 0, 0), foot = grp(g);
  for (const [a, b] of [[0.25, 0], [0.17, 0.13], [0.17, -0.13], [-0.13, 0]]) rod(foot, C2, [0, 0.02, 0], [a, -0.02, b], 0.045, 0.02);
  const screw = grp(g); add(screw, new THREE.CylinderGeometry(0.06, 0.06, 0.2, 10), '#c8cede', 0, 0.06, 0); for (const y of [0.01, 0.08, 0.15]) { const t = add(screw, new THREE.TorusGeometry(0.085, 0.022, 5, 14), '#8b93ab', 0, y, 0); t.rotation.x = PI / 2 + 0.22; } bx(screw, '#8b93ab', 0.22, 0.04, 0.05, 0, 0.17, 0);
  return (hip, foot_, bend, spin, face) => { const dx = foot_[0] - hip[0], dy = foot_[1] - hip[1], dz = foot_[2] - hip[2], d = max(0.05, Math.hypot(dx, dy)), h = Math.sqrt(max(0, L * L - min(L, d / 2) ** 2));
    const k = [hip[0] + dx / 2 + (-dy / d) * h * bend, max(0.09, hip[1] + dy / 2 + (dx / d) * h * bend), hip[2] + dz / 2];
    up(hip, k); lo(k, foot_); knee.position.set(...k); foot.position.set(...foot_); foot.rotation.y = face; screw.position.set(...hip); screw.rotation.y = spin; };
}
function tSched() {
  const O = new THREE.Group(), G = grp(O); G.rotation.y = -0.25; // cancels the camera's turn: a clean side view
  const GX = -0.3, K = 0.78, T0 = 1.34, T1 = 0.64, RED = '#e8563f';
  bx(G, '#3a4160', 4.0, 0.04, 0.9, 0, -0.022, 0).userData.detached = true;
  bx(G, '#566079', 0.14, 2.45, 0.12, GX, 1.22, -0.72); bx(G, '#566079', 0.14, 0.1, 0.5, GX, 2.45, -0.55);
  const gate = grp(G, GX, 0, 0); gate.userData.detached = true; for (let i = 0; i < 7; i++) bx(gate, i % 2 ? PALE : '#e0455f', 0.2, 0.18, 1.3, 0, 0.11 + i * 0.18, 0.08);
  const lock = grp(G); lock.userData.detached = true; bx(lock, GOLD, 0.24, 0.24, 0.16, 0, 0, 0); ball(lock, INK, 0.04, 0, 0.02, 0.085, 1, 1, 0.3); bx(lock, INK, 0.03, 0.08, 0.02, 0, -0.035, 0.085);
  const loop = add(lock, new THREE.TorusGeometry(0.085, 0.028, 6, 16, PI), '#c8cede', -0.02, 0.12, 0);
  // the tortoise, facing left
  const B = grp(G); B.rotation.y = PI; B.scale.setScalar(K); B.userData.detached = true; const legs = gait(B, 0.36, 0.3, 0.32); const sh = dome(B, '#8a5a34', '#c9914e'); sh.position.y = 0.3;
  const neck = limb(B, SKIN, 0.12), H = face(B); ball(B, SKIN, 0.08, -0.66, 0.3, 0, 1.6, 0.8, 0.8);
  const key = grp(B); key.userData.detached = true; add(key, new THREE.TorusGeometry(0.11, 0.04, 6, 14), GOLD); rod(key, GOLD, [0.1, 0, 0], [0.46, 0, 0], 0.04); bx(key, GOLD, 0.06, 0.15, 0.07, 0.43, -0.08, 0); bx(key, GOLD, 0.06, 0.1, 0.07, 0.33, -0.06, 0);
  // the one in a hurry: a red bird on two very long legs
  const R = grp(G), rb = grp(R); rb.userData.detached = true; ball(rb, RED, 0.27, 0, 0, 0, 1.05, 1, 0.95); ball(rb, '#ffd1a8', 0.19, 0.1, -0.06, 0, 0.9, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(rb, 0.21, 0.1, s * 0.11); ball(e, PALE, 0.1, 0, 0, 0); ball(e, INK, 0.06, 0.07, 0, s * 0.015); ball(rb, '#b83a2c', 0.16, -0.09, -0.01, s * 0.23, 1.4, 0.8, 0.45); return e; });
  rod(rb, GOLD, [0.25, 0.01, 0], [0.48, -0.03, 0], 0.075, 0.005); for (const [y, x] of [[0.33, -0.1], [0.3, -0.24]]) rod(rb, '#b83a2c', [-0.05, 0.22, 0], [x, y + 0.16, 0], 0.05, 0.008); rod(rb, '#b83a2c', [-0.22, 0.04, 0], [-0.5, 0.2, 0], 0.08, 0.01);
  const stilts = [stilt(G), stilt(G)];
  const bang = grp(G); bang.userData.detached = true; bx(bang, '#ffe45a', 0.11, 0.3, 0.08, 0, 0.09, 0); bx(bang, '#ffe45a', 0.11, 0.11, 0.08, 0, -0.18, 0);
  const streak = grp(G); streak.userData.detached = true; for (const [y, x] of [[0.35, 0], [0.75, 0.14], [1.1, -0.02]]) bx(streak, PALE, 0.42, 0.05, 0.02, x, y, 0.3);
  const hit = grp(G, GX - 0.18, 0.95, 0.8); hit.userData.detached = true; for (const a of [-1, -0.33, 0.33, 1]) rod(hit, '#ffffff', [-0.1 * cos(a), 0.14 * sin(a), 0], [-0.3 * cos(a), 0.38 * sin(a), 0], 0.035);
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  return { G: O, tick(u) {
    const home = S(0.86, 0.98, u); // at the end everyone walks back to their places
    // bird: runs at the gate twice, sits down, later stands and runs through
    const BX = GX - 0.5, RX0 = BX - 0.7, RX1 = 1.45;
    const charge = S(0.02, 0.07, u) - S(0.075, 0.12, u) * 0.6 + S(0.13, 0.17, u) * 0.6 - S(0.18, 0.22, u) * 0.3 + S(0.22, 0.25, u) * 0.3;
    const through = S(0.71, 0.83, u), rx = lerp(RX0, BX, charge) + (RX1 - BX) * through - (RX1 - RX0) * home;
    const bonk = bump(u, 0.062, 0.105) + bump(u, 0.162, 0.2);
    const gone = S(0.24, 0.31, u) - S(0.61, 0.70, u); // the legs are away: the bird sits
    const running = max(bump(u, 0.02, 0.22), bump(u, 0.71, 0.84), bump(u, 0.86, 0.98)), duck = pulse(u, 0.70, 0.73, 0.81, 0.85);
    const hipY = 0.9 - 0.22 * duck + 0.03 * running * sin(u * TAU * 40) ** 2;
    const sitY = 0.27, birdY = lerp(hipY + 0.14, sitY, gone) + 0.12 * (bump(u, 0.82, 0.845) + bump(u, 0.845, 0.87));
    R.position.set(rx, 0, 0.55); R.rotation.y = -0.25 - (PI - 0.5) * (S(0.84, 0.87, u) - S(0.965, 0.995, u));
    rb.position.y = birdY; rb.scale.set(1 - 0.22 * bonk, 1 + 0.1 * bonk - 0.1 * gone, 1); rb.rotation.z = 0.2 * bonk - 0.2 * duck;
    eyes.forEach((e) => { e.scale.y = 1 - 0.85 * max(min(1, bonk), blinkAt(u, 0.45, 0.93)); });
    // tortoise: creeps with shut eyes, is lifted onto the legs, sprints, crouches to unlock, is set down again
    const creep = S(0.0, 0.31, u), dash = S(0.385, 0.45, u), up = S(0.325, 0.38, u) - S(0.63, 0.69, u);
    const tx = T0 - 0.05 * creep - (T0 - 0.05 - T1) * dash + (T0 - T1) * S(0.69, 0.82, u);
    const crouch = pulse(u, 0.45, 0.475, 0.52, 0.55), fast = bump(u, 0.385, 0.455);
    const lift = 0.78 * up * (1 - crouch) + 0.06 * up * sin(u * TAU * 34) ** 2 * fast + 0.12 * bump(u, 0.37, 0.4);
    B.position.set(tx, lift, -0.18); B.rotation.z = -0.1 * fast; legs((T0 - tx) / K, 0.3, min(1, bump(u, 0.0, 0.31) * 2 + bump(u, 0.69, 0.82) * 2), min(1, up * 1.5));
    const hx = 0.78 + 0.1 * fast - 0.06 * (1 - up) * (1 - S(0.2, 0.3, u)), hy = 0.5 + 0.012 * sin(u * TAU * 8) - 0.08 * (1 - S(0.24, 0.33, u)) - 0.08 * S(0.9, 0.99, u);
    H.position.set(hx, hy, 0); neck([0.4, 0.42, 0], [hx - 0.04, hy, 0]); H.userData.blink(max(0.8 * (1 - S(0.27, 0.34, u)), 0.8 * S(0.88, 0.95, u), blinkAt(u, 0.57, 0.75)));
    key.position.set(hx + 0.29, hy - 0.075, 0); key.rotation.x = PI * (S(0.475, 0.51, u) - S(0.9, 0.95, u));
    // the lock opens, drops and lies; the gate goes up; all of it goes back at the end
    const relock = S(0.9, 0.95, u), open = S(0.495, 0.52, u) - relock, fall = S(0.51, 0.555, u) - relock;
    lock.position.set(GX + 0.22 + 0.02 * fall, lerp(0.37, 0.12, fall * fall), -0.18 + 0.55 * fall); lock.rotation.z = -0.5 * fall; loop.position.y = 0.12 + 0.07 * open; loop.rotation.z = -0.7 * open;
    gate.position.y = 1.3 * (S(0.54, 0.62, u) - S(0.85, 0.90, u)); gate.position.x = GX + 0.05 * bonk * sin(u * TAU * 70);
    // the legs: on the bird, then flying over the gate and screwing in, and back under the open gate
    const onB = [0, 1].map((i) => { const s = i ? 1 : -1, moving = running, ph = u * TAU * 26 + (i ? PI : 0);
      const step = moving * 0.24 * sin(ph), air = moving * max(0, cos(ph)) * 0.18;
      return { hip: [rx + s * 0.03, lerp(hipY, sitY - 0.1, gone), 0.55 + s * 0.14], foot: [rx + 0.04 + step + s * 0.03, 0.05 + air, 0.55 + s * 0.16] }; });
    const onT = [0, 1].map((i) => { const s = i ? 1 : -1, ph = u * TAU * 34 + (i ? PI : 0), step = fast * 0.3 * sin(ph), x = tx - 0.02 + s * 0.14;
      return { hip: [x, 0.3 * K + lift, -0.18 + s * 0.14], foot: [x - step - s * 0.05 - 0.04, 0.05 + fast * max(0, cos(ph)) * 0.2, -0.18 + s * 0.18] }; });
    stilts.forEach((set, i) => {
      const go = S(0.255 + i * 0.015, 0.325 + i * 0.015, u), ret = S(0.635 + i * 0.015, 0.695 + i * 0.015, u), k = go - ret, a = onB[i], b = onT[i];
      // while unscrewed the leg stands on its own, then flies
      const hip = mix(a.hip, b.hip, k), foot = mix(a.foot, b.foot, k), arc = sin(PI * go) * (go < 1 ? 1 : 0), low = sin(PI * ret) * (ret > 0 && ret < 1 ? 1 : 0);
      hip[1] += 1.85 * arc + 0.1 * low; foot[1] += 1.4 * arc + 0.1 * low;
      const spin = TAU * 3 * (S(0.24, 0.265, u) + S(0.31 + i * 0.015, 0.36, u) + S(0.62, 0.645, u) + S(0.685 + i * 0.015, 0.72, u));
      set(hip, foot, lerp(-1, 1, k) * (1 - 0.0 * arc), spin, PI * k);
    });
    const b = S(0.065, 0.09, u) * (1 - S(0.22, 0.25, u)); bang.position.set(rx - 0.05, 1.7 + 0.05 * sin(u * TAU * 18), 0.55); bang.scale.setScalar(max(0.001, b)); bang.visible = b > 0.3;
    const h = min(1, bonk * 1.4); hit.scale.setScalar(max(0.001, h)); hit.visible = h > 0.25;
    streak.position.set(tx + 0.5, 0, -0.18); streak.scale.setScalar(max(0.001, fast)); streak.visible = fast > 0.25;
  } };
}
// 2. firmware: the brick tortoise. It stands still taking an update down a cable; a hand pulls the plug halfway; the bar freezes red,
// it pulls in, and stays a dead brick however it is poked.
function tBrick() {
  const G = new THREE.Group(), BX = 0.25; bx(G, '#3a4160', 3.25, 0.02, 1.8, -0.33, -0.012, -0.3).userData.detached = true; bx(G, '#3a4160', 0.52, 0.02, 0.75, -2.2, -0.012, -0.825).userData.detached = true; // floor under the hiding place
  const B = grp(G, BX, 0, 0), legs = gait(B, 0.38, 0.22, 0.34);
  const sh = grp(B, 0, 0.52, 0); bx(sh, '#b4523c', 1.15, 0.52, 0.66, 0, 0, 0); for (const x of [-0.04, 0.3]) bx(sh, '#7c3226', 0.2, 0.02, 0.38, x, 0.265, 0);
  bx(sh, INK, 0.94, 0.22, 0.02, 0, 0.02, 0.338); const cells = [...Array(8)].map((_, i) => { const cm = m('#3a4160').clone(); bx(sh, '#3a4160', 0.085, 0.15, 0.02, -0.392 + i * 0.112, 0.02, 0.354).material = cm; return cm; });
  bx(sh, INK, 0.2, 0.02, 0.2, -0.36, 0.265, 0);
  const neck = limb(B, SKIN, 0.11), H = face(B);
  // the sender: a big screen with a down arrow, wide enough to hide a brick behind it
  const src = grp(G, -1.4, 0, 0); bx(src, '#566079', 1.65, 1.2, 0.14, 0, 0.6, 0); bx(src, INK, 1.43, 0.92, 0.02, 0, 0.66, 0.08); rod(src, '#5be08a', [0, 1.0, 0.11], [0, 0.6, 0.11], 0.09); add(src, new THREE.ConeGeometry(0.26, 0.3, 4), '#5be08a', 0, 0.5, 0.11).rotation.z = PI;
  bx(src, '#cfd6ea', 0.17, 0.15, 0.09, 0.62, 1.0, 0.11); // the port the cable leaves from
  const plug = grp(G); plug.userData.detached = true; bx(plug, '#8fd8ff', 0.2, 0.16, 0.2, 0, 0.08, 0);
  const NS = 14, cable = [...Array(NS)].map(() => limb(G, '#8b93ab', 0.038)), dots = [...Array(3)].map(() => { const o = ball(G, '#5be08a', 0.08, 0, 0, 0); o.userData.detached = true; return o; });
  const hand = glove(G);
  const bez = (a, b, c, d, k) => a.map((_, j) => (1 - k) ** 3 * a[j] + 3 * (1 - k) ** 2 * k * b[j] + 3 * (1 - k) * k ** 2 * c[j] + k ** 3 * d[j]);
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const green = new THREE.Color('#5be08a'), red = new THREE.Color('#ff3b3b'), dim = new THREE.Color('#3a4160');
  const SOCK = [BX - 0.36, 0.785, 0], HOVER = [-0.55, 1.35, 0.05], PULL = [-0.8, 1.32, 0.3], DOWN = [-0.68, 0.01, 0.48];
  const HIDE = [-1.85, -0.8];
  return { G, tick(t) {
    // u is the clock of the update and its failure; after it the brick is hauled away and a fresh tortoise walks out
    const u = min(1, t / 0.7), fresh = t > 0.775;
    const drag1 = S(0.655, 0.7, t), drag2 = S(0.695, 0.755, t), walkX = S(0.775, 0.885, t), walkZ = S(0.83, 0.91, t);
    const px = fresh ? lerp(HIDE[0], BX, walkX) : lerp(BX, HIDE[0], drag2), pz = fresh ? lerp(HIDE[1], 0, walkZ) : lerp(0, HIDE[1], drag1);
    const walking = bump(t, 0.775, 0.91);
    B.position.x = px; B.position.z = pz; B.rotation.y = -0.3 * bump(t, 0.83, 0.91);
    const tuck = fresh ? 0 : S(0.54, 0.62, u), startle = bump(u, 0.39, 0.47), rock = bump(u, 0.718, 0.775) + bump(u, 0.823, 0.88);
    B.position.y = (fresh ? 0 : -0.26 * S(0.57, 0.63, u)) - 0.012 * rock + 0.006 * sin(t * TAU * 8) * (1 - tuck); B.rotation.x = 0.07 * rock * sin(u * TAU * 40);
    legs(fresh ? (px - HIDE[0]) - pz * 0.6 : 0, 0.3, min(1, walking * 2), tuck);
    const hx = 0.78 - 0.56 * tuck + 0.05 * startle, hy = 0.52 + 0.015 * sin(t * TAU * 7) + 0.09 * startle; H.position.set(hx, hy, 0); H.scale.setScalar(1 - 0.12 * tuck); neck([0.3, 0.5, 0], [hx - 0.05, hy, 0]); H.userData.blink(fresh ? blinkAt(t, 0.93) : max(blinkAt(u, 0.1, 0.28), S(0.55, 0.59, u)) - 0.25 * startle);
    // the plug: in the shell, then pulled out by the hand, dropped, and left lying
    const yank = S(0.375, 0.43, u), drop = S(0.45, 0.51, u);
    // at the end the hand picks the plug up off the floor and pushes it into the fresh one
    const pick = S(0.925, 0.965, t), down = drop * (1 - pick);
    let pp = mix(SOCK, [PULL[0], PULL[1] - 0.16, PULL[2]], yank); pp = mix(pp, DOWN, drop * drop); pp[1] += 0.07 * bump(u, 0.51, 0.55);
    pp = mix(pp, SOCK, pick); pp[1] += 0.45 * bump(t, 0.925, 0.965);
    plug.position.set(...pp); plug.rotation.z = (0.5 * yank + 0.9 * drop) * (1 - pick);
    const end = [pp[0], pp[1] + 0.14 * (1 - down) + 0.08 * down, pp[2]], a = [-0.78, 1.0, 0.1], c1 = [lerp(-0.7, -0.55, down), lerp(1.45, 1.0, down), 0.1 + 0.3 * down], c2 = [end[0] - 0.05, lerp(end[1] + 0.55, 0.05, down), end[2]];
    let prev = a; cable.forEach((seg, i) => { const q = bez(a, c1, c2, end, (i + 1) / NS); seg(prev, q); prev = q; });
    const flow = fresh ? 0 : pulse(u, 0.04, 0.08, 0.34, 0.37); dots.forEach((d, i) => { const q = frac(u * 14 + i / 3); d.position.set(...bez(a, c1, c2, end, q)); const k = flow * sin(PI * q) ** 0.4; d.scale.setScalar(max(0.001, k)); d.visible = k > 0.3; });
    const hurt = S(0.42, 0.45, u), off = S(0.61, 0.65, u), blink = 1 - 0.65 * (bump(u, 0.46, 0.5) + bump(u, 0.53, 0.57));
    cells.forEach((cm, i) => { cm.color.copy(dim); if (i < 4 && !fresh) cm.color.lerp(green, S(0.08 + i * 0.075, 0.1 + i * 0.075, u)).lerp(red, hurt).lerp(dim, max(off, hurt * (1 - blink))); });
    // the hand: waits above, grabs the plug, pulls, lets go; comes back later and taps the brick twice
    const grab = [SOCK[0], SOCK[1] + 0.15, 0], top = [BX + 0.1, 0.565, 0.05];
    let hp = mix(HOVER, grab, S(0.3, 0.37, u)); hp = mix(hp, PULL, yank); hp = mix(hp, HOVER, S(0.455, 0.52, u));
    hp = mix(hp, [top[0], 0.95, top[2]], S(0.64, 0.7, u));
    const tap = pulse(u, 0.7, 0.72, 0.765, 0.785) + pulse(u, 0.805, 0.825, 0.87, 0.89);
    hp[1] -= (0.95 - top[1]) * tap; // takes hold of the dead one, hauls it round behind the screen, comes back, and plugs the cable into the new one
    const hold = S(0.63, 0.655, t); hp = mix(hp, [px + 0.1, 0.565, pz + 0.05], hold); hp = mix(hp, HOVER, S(0.755, 0.805, t));
    hp = mix(hp, [DOWN[0], DOWN[1] + 0.16, DOWN[2]], S(0.89, 0.925, t)); if (t > 0.925) hp = mix([pp[0], pp[1] + 0.15, pp[2]], HOVER, S(0.968, 0.998, t));
    hp[1] += 0.03 * sin(t * TAU * 6) * (1 - S(0.2, 0.25, t));
    hand.position.set(...hp);
  } };
}
// 3. smram: the callout turtle's shell is the vault itself. Its neck is a lazy-tongs lattice with a cord to a bell on the roof: stretched
// past the striped sill, the lattice yanks the bell and drags itself home.
function tSmram() {
  const O = new THREE.Group(), G = grp(O); G.rotation.y = 0.12;
  const STEEL = '#3d5a80', STEEL2 = '#98c1d9', VX = -1.0, SILL = 0.45;
  bx(G, '#3a4160', 3.3, 0.02, 1.3, 0, -0.012, 0).userData.detached = true;
  for (let i = 0; i < 10; i++) bx(G, i % 2 ? INK : '#ffd21f', 0.16, 0.05, 0.13, SILL, 0.025, -0.585 + i * 0.13).userData.detached = true;
  add(G, new THREE.CylinderGeometry(0.26, 0.22, 0.05, 20), PALE, 1.56, 0.03, 0);
  const berry = grp(G, 1.56, 0.06, 0); add(berry, new THREE.ConeGeometry(0.21, 0.3, 14), '#ee3b46', 0, 0.15, 0).rotation.z = PI; ball(berry, '#ee3b46', 0.21, 0, 0.3, 0, 1, 0.75, 1);
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ball(berry, '#4fb04a', 0.09, 0.1 * cos(a), 0.46, 0.1 * sin(a), 1.3, 0.35, 0.7).rotation.y = -a; } rod(berry, '#4fb04a', [0, 0.45, 0], [0.04, 0.58, 0], 0.025);
  const B = grp(G, VX, 0, 0), legs = gait(B, 0.34, 0.3, 0.36);
  const V = grp(B); // the vault: a steel strongbox with a domed lid, rivets, a wheel and a doorway in front
  bx(V, STEEL, 0.9, 0.66, 0.78, 0, 0.64, 0); add(V, new THREE.CylinderGeometry(0.39, 0.39, 0.9, 20, 1, false, 0, PI), STEEL, 0, 0.97, 0).rotation.z = PI / 2;
  for (const x of [-0.45, 0.45]) { const t = add(V, new THREE.TorusGeometry(0.39, 0.045, 6, 20, PI), STEEL2, x, 0.97, 0); t.rotation.y = PI / 2; }
  for (const y of [0.33, 0.95]) bx(V, STEEL2, 0.96, 0.08, 0.84, 0, y, 0);
  for (const x of [-0.36, 0.36]) for (const y of [0.46, 0.82]) ball(V, PALE, 0.04, x, y, 0.4);
  const wheel = grp(V, -0.02, 0.64, 0.44); add(wheel, new THREE.TorusGeometry(0.17, 0.038, 6, 20), '#d8dcea'); for (let i = 0; i < 3; i++) bx(wheel, '#d8dcea', 0.36, 0.045, 0.03, 0, 0, 0).rotation.z = i * PI / 3; ball(wheel, GOLD, 0.06, 0, 0, 0.03);
  bx(V, INK, 0.02, 0.5, 0.56, 0.455, 0.64, 0);
  const hinge = grp(V, 0.47, 0.64, -0.3); hinge.userData.detached = true; bx(hinge, STEEL2, 0.07, 0.54, 0.6, 0, 0, 0.3); add(hinge, new THREE.TorusGeometry(0.1, 0.03, 6, 16), INK, 0.045, 0, 0.3).rotation.y = PI / 2;
  // the bell on its yoke
  for (const x of [-0.06, 0.34]) rod(V, '#566079', [x, 1.3, 0.08], [x, 1.72, 0.08], 0.035); rod(V, '#566079', [-0.08, 1.72, 0.08], [0.36, 1.72, 0.08], 0.04);
  const bell = grp(V, 0.14, 1.7, 0.08); add(bell, new THREE.SphereGeometry(0.15, 16, 10, 0, TAU, 0, PI / 2), GOLD, 0, -0.18, 0); add(bell, new THREE.CylinderGeometry(0.15, 0.21, 0.13, 16), GOLD, 0, -0.24, 0); rod(bell, GOLD, [0, 0, 0], [0, -0.05, 0], 0.03); ball(bell, '#8a5a10', 0.055, 0, -0.33, 0); const tail = rod(bell, GOLD, [0, -0.06, 0], [0.19, -0.02, 0], 0.028); ball(bell, GOLD, 0.05, 0.19, -0.02, 0);
  const waves = [-1, 1].map((s) => { const g = grp(G); g.userData.detached = true; for (const r of [0.3, 0.45]) { const a = add(g, new THREE.TorusGeometry(r, 0.035, 6, 14, 1.3), r > 0.4 ? GOLD : '#fff6a8'); a.rotation.z = s > 0 ? -0.65 : PI - 0.65; } return { g, s }; });
  // the neck: crossing bars in a lattice
  const N = 5, L = 0.4; const bars = [...Array(N)].map(() => [limb(B, SKIN, 0.038), limb(B, SKIN2, 0.038)]), pins = [...Array(N * 3 + 2)].map(() => ball(B, GOLD, 0.05, 0, 0, 0));
  const H = face(B, 1.1), tongue = ball(H, '#ff7a9c', 0.07, 0.24, -0.1, 0, 1.5, 0.45, 1); tongue.userData.detached = true;
  const cordA = limb(B, PALE, 0.018), cordB = limb(B, PALE, 0.018);
  const bang = grp(G, -0.35, 1.45, 0.3); bang.userData.detached = true; bx(bang, '#ff4a4a', 0.12, 0.32, 0.08, 0, 0.1, 0); bx(bang, '#ff4a4a', 0.12, 0.12, 0.08, 0, -0.2, 0);
  return { G: O, tick(u) {
    const creep = S(0.08, 0.5, u), yank = S(0.555, 0.615, u), bounce = bump(u, 0.615, 0.66) - 0.5 * bump(u, 0.66, 0.7);
    const reach = max(0, creep * (1 - yank) + 0.1 * bounce), inside = S(0.6, 0.66, u) - S(0.86, 0.95, u);
    const w = 0.055 + 0.25 * reach - 0.04 * inside, h = Math.sqrt(max(0.01, L * L - w * w)) * 0.95;
    B.position.x = VX + 0.05 * reach - 0.09 * bump(u, 0.61, 0.7); B.position.y = 0.008 * sin(u * TAU * 9); V.rotation.z = 0.08 * bump(u, 0.61, 0.68) - 0.05 * bump(u, 0.68, 0.74) + 0.012 * sin(u * TAU * 60) * pulse(u, 0.5, 0.52, 0.57, 0.6);
    legs(B.position.x - VX, 0.2, max(bump(u, 0.1, 0.5), bump(u, 0.61, 0.68)));
    const x0 = 0.42, y = 0.62 + 0.012 * sin(u * TAU * 11);
    for (let i = 0; i < N; i++) { const a = x0 + i * w, b = a + w; bars[i][0]([a, y - h / 2, 0.02], [b, y + h / 2, 0.02]); bars[i][1]([a, y + h / 2, -0.02], [b, y - h / 2, -0.02]); }
    let p = 0; for (let i = 0; i <= N; i++) for (const s of [-1, 1]) pins[p++].position.set(x0 + i * w, y + s * h / 2, 0); for (let i = 0; i < N; i++) pins[p++].position.set(x0 + (i + 0.5) * w, y, 0.05);
    const end = x0 + N * w; H.position.set(end + 0.19, y + 0.02 * sin(u * TAU * 80) * pulse(u, 0.5, 0.52, 0.56, 0.6), 0); H.rotation.z = 0.12 * bump(u, 0.62, 0.68);
    H.userData.blink(max(blinkAt(u, 0.06, 0.97), pulse(u, 0.6, 0.63, 0.72, 0.76)));
    const lick = pulse(u, 0.4, 0.46, 0.53, 0.56); tongue.scale.set(max(0.001, 1.6 * lick), 0.45 * lick + 0.001, lick + 0.001); tongue.position.x = 0.2 + 0.1 * lick + 0.02 * sin(u * TAU * 30);
    // the bell and the cord from its arm to the fourth joint of the lattice: slack until the neck is out, then it pulls
    const ring = pulse(u, 0.5, 0.52, 0.76, 0.82), tug = S(0.47, 0.51, u) * (1 - S(0.6, 0.64, u));
    const sw = -0.35 * tug + 0.6 * ring * sin((u - 0.5) * TAU * 24); bell.rotation.z = sw; bell.scale.setScalar(1 + 0.18 * ring);
    const c = cos(sw), s = sin(sw), arm = [0.14 + (0.19 * c + 0.02 * s), 1.7 + (0.19 * s - 0.02 * c), 0.08], joint = [x0 + 4 * w, y + h / 2, 0];
    const taut = S(0.3, 0.5, u) * (1 - S(0.6, 0.63, u)) , mid = [lerp(arm[0], joint[0], 0.55) + 0.12 * (1 - taut), lerp(arm[1], joint[1], 0.55) - 0.28 * (1 - taut), 0.05];
    cordA(arm, mid); cordB(mid, joint);
    waves.forEach(({ g, s }) => { g.position.set(B.position.x + 0.14 + s * 0.1, 1.45, 0.3); g.scale.setScalar(max(0.001, ring * (0.9 + 0.2 * sin(u * TAU * 40 + s)))); g.visible = ring > 0.25; });
    const k = pulse(u, 0.5, 0.53, 0.68, 0.74) * (1 + 0.2 * bump(u, 0.51, 0.57)); bang.position.x = end + B.position.x + 0.2; bang.position.y = 1.4; bang.scale.setScalar(max(0.001, k)); bang.visible = k > 0.3;
    hinge.rotation.y = 1.9 - 0.25 * bump(u, 0.62, 0.7) - 0.15 * bump(u, 0.72, 0.8); wheel.rotation.z = TAU * S(0.62, 0.8, u);
  } };
}
// 4. uarch: the two-headed turtle. One set of flippers on a turntable under the shell swivels round to whichever head is awake
function tUarch() {
  const O = new THREE.Group(), tip = grp(O, 0, 0.6, 0); tip.quaternion.setFromAxisAngle(new THREE.Vector3(cos(0.55), 0, -sin(0.55)), 0.46);
  const G = grp(tip, 0, -0.6, 0); G.rotation.y = -(PI / 2 - 0.55); // +x of the turtle faces the watcher
  const B = grp(G); const sh = dome(B, '#2f8f83', '#8fe0c8', 0.46); sh.position.y = 0.14; sh.scale.set(1, 0.95, 1.05);
  const HUE = ['#ff9a3d', '#c56bff'], skinC = new THREE.Color(SKIN), napC = new THREE.Color('#7d8f86'), A = 1.22;
  // the turntable: a toothed steel ring on a spindle, carrying the only four flippers and a pointer
  rod(B, '#566079', [0, -0.3, 0], [0, 0.16, 0], 0.17);
  const T = grp(B, 0, -0.2, 0); add(T, new THREE.CylinderGeometry(0.76, 0.76, 0.12, 28), '#8b93ab'); for (let i = 0; i < 6; i++) add(T, new THREE.RingGeometry(0.5, 0.73, 8, 1, i * TAU / 6, TAU / 12), '#e8ecf8', 0, 0.064, 0).rotation.x = -PI / 2; add(T, new THREE.TorusGeometry(0.76, 0.04, 6, 32), '#d8dcea', 0, 0.06, 0).rotation.x = PI / 2;
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; bx(T, '#566079', 0.13, 0.12, 0.13, 0.81 * cos(a), 0, 0.81 * sin(a)).rotation.y = -a; }
  const fm = m(SKIN).clone(), mark = m(HUE[0]).clone();
  add(T, new THREE.ConeGeometry(0.27, 0.44, 4), HUE[0], 0.77, 0.12, 0).rotation.z = -PI / 2; const arrow = T.children[T.children.length - 1]; arrow.material = mark;
  const fl = [[1, -1], [1, 1], [-1, -1], [-1, 1]].map(([x, s]) => { const root = grp(T, x * 0.5, 0, s * 0.56); root.rotation.y = -s * (x > 0 ? 0.55 : -0.7) * 1; const g = grp(root); ball(g, SKIN, x > 0 ? 0.45 : 0.15, 0, 0, s * (x > 0 ? 0.52 : 0.16), 0.55, 0.22, 1.4).material = fm; ball(g, SKIN, 0.1, 0, 0, 0).material = fm; return { g, s, x }; });
  const heads = [-1, 1].map((s, i) => {
    const port = grp(B); port.rotation.y = -s * A;
    const rim = add(port, new THREE.TorusGeometry(0.2, 0.055, 8, 20), HUE[i], 0.49, 0.28, 0); rim.rotation.y = PI / 2; ball(port, INK, 0.18, 0.45, 0.28, 0, 0.3, 1, 1);
    const lid = grp(port, 0.53, 0.5, 0); lid.userData.detached = true; add(lid, new THREE.CylinderGeometry(0.22, 0.22, 0.06, 20), HUE[i], 0, -0.22, 0).rotation.z = PI / 2; ball(lid, PALE, 0.045, 0.04, -0.34, 0);
    const neck = limb(port, SKIN, 0.11), h = face(port, 1.15);
    add(h, new THREE.SphereGeometry(0.15, 14, 8, 0, TAU, 0, PI / 2), HUE[i], -0.1, 0.17, 0).scale.set(1.1, 0.8, 1.05); ball(h, HUE[i], 0.055, -0.1, 0.31, 0);
    const skins = []; h.traverse((o) => { if (o.isMesh && ['#' + skinC.getHexString(), '#' + new THREE.Color(SKIN2).getHexString()].includes('#' + o.material.color.getHexString())) { o.material = o.material.clone(); skins.push({ m: o.material, base: o.material.color.clone() }); } });
    const nm = m(SKIN).clone(); port.children[port.children.length - 2].material = nm; skins.push({ m: nm, base: skinC.clone() });
    const bub = ball(h, '#cdefff', 0.11, 0.38, -0.06, 0); bub.userData.detached = true;
    return { port, neck, h, lid, s, skins, bub }; });
  const fish = HUE.map((c) => { const f = grp(G); f.userData.detached = true; ball(f, c, 0.15, 0, 0, 0, 1.3, 0.95, 0.7); add(f, new THREE.ConeGeometry(0.13, 0.17, 3), c, -0.25, 0, 0).rotation.z = -PI / 2; ball(f, PALE, 0.045, 0.1, 0.04, 0.09); ball(f, INK, 0.026, 0.115, 0.04, 0.125); ball(f, PALE, 0.045, 0.1, 0.04, -0.09); ball(f, INK, 0.026, 0.115, 0.04, -0.125); return f; });
  return { G: O, tick(u) {
    const wake = [u < 0.5 ? S(0, 0.07, u) : 1 - S(0.49, 0.56, u), S(0.49, 0.56, u) * (1 - S(0.955, 1, u))];
    const turn = S(0.03, 0.23, u) - S(0.53, 0.73, u); // 0 = the flippers face head two, 1 = head one
    const yaw = lerp(-A, A, turn) + 0.14 * (bump(u, 0.17, 0.22) - bump(u, 0.67, 0.72));
    T.rotation.y = yaw;
    const row = bump(u, 0.23, 0.47) + bump(u, 0.73, 0.97);
    const swim = pulse(u, 0.2, 0.36, 0.42, 0.52) - pulse(u, 0.7, 0.86, 0.92, 1.0); // along the awake head's way
    const go = [pulse(u, 0.2, 0.36, 0.42, 0.52), pulse(u, 0.7, 0.86, 0.92, 1.0)];
    B.position.set(0.16 * (go[0] + go[1]), 0.62 + 0.03 * sin(u * TAU * 4) + 0.04 * sin(u * TAU * 22) * min(1, row), -0.26 * swim);
    B.rotation.z = 0.04 * sin(u * TAU * 8);
    heads.forEach((h, i) => { const w = wake[i], nap = 1 - w, eat = i ? 0.87 : 0.37, chomp = bump(u, eat - 0.04, eat + 0.02), chew = bump(u, eat + 0.02, eat + 0.1) * sin((u - eat) * TAU * 30);
      const reach = 0.56 + 0.5 * w + 0.12 * chomp, y = 0.24 + 0.34 * w - 0.08 * nap + 0.05 * chew;
      h.neck([0.3, 0.26, 0], [reach, y, 0]); h.h.position.set(reach + 0.1, y + 0.02, 0); h.h.scale.setScalar(1.15 * (0.82 + 0.18 * w)); h.h.rotation.z = -0.3 * nap + 0.1 * w;
      h.h.userData.blink(max(min(1, nap * 1.25), blinkAt(u, i ? 0.66 : 0.18)));
      h.lid.rotation.z = lerp(1.75, 2.6, w);
      h.skins.forEach((k) => k.m.color.copy(k.base).lerp(napC, 0.75 * nap));
      const z = nap * (0.6 + 0.4 * sin(u * TAU * 8 + i)); h.bub.scale.setScalar(max(0.001, z * 1.4)); h.bub.visible = z > 0.2; });
    fm.color.copy(skinC).lerp(new THREE.Color('#c25f14'), wake[0]).lerp(new THREE.Color('#7e32b8'), wake[1]);
    mark.color.set(HUE[1]).lerp(new THREE.Color(HUE[0]), turn);
    fl.forEach((f) => { const power = min(1, row), a = u * TAU * 20 - (f.x > 0 ? 0 : 1.3); f.g.rotation.x = f.s * (0.04 + 0.5 * power * sin(a)); f.g.rotation.y = f.s * 0.4 * power * cos(a); });
    G.updateMatrixWorld(true);
    fish.forEach((f, i) => { const s = i ? 1 : -1, eat = i ? 0.87 : 0.37;
      const v = new THREE.Vector3(0.36, -0.07, 0); heads[i].h.localToWorld(v); G.worldToLocal(v);
      const come = S(eat - 0.09, eat, u), k = (1 - S(eat + 0.005, eat + 0.05, u)) + S(eat + 0.1, eat + 0.125, u), regrown = S(eat + 0.099, eat + 0.1, u);
      const home = [1.45 * cos(A) + 0.03 * sin(u * TAU * 6 + i), 1.0 + 0.06 * sin(u * TAU * 8 + i * 2), s * 1.45 * sin(A)], c = come * (1 - regrown);
      f.position.set(lerp(home[0], v.x, c), lerp(home[1], v.y, c), lerp(home[2], v.z, c)); f.rotation.y = -s * A + PI + 0.2 * sin(u * TAU * 16 + i); f.scale.setScalar(max(0.001, min(1, k))); f.visible = k > 0.12; });
  } };
}
// 5. cmos: the latch-up snapper's tail is a second head. Each head bites the other's neck, each bite pulls the loop tighter, until the little
// one cuts the power
function tSnap() {
  const G = new THREE.Group(), X0 = -0.45, BOX = 1.62;
  bx(G, '#8b93ab', 0.46, 0.92, 0.6, BOX, 0.46, 0); bx(G, '#566079', 0.54, 0.08, 0.68, BOX, 0.96, 0);
  for (const [y, r] of [[1.02, 0.12], [1.08, 0.105], [1.14, 0.12]]) add(G, new THREE.CylinderGeometry(r, r, 0.05, 14), '#8b93ab', BOX, y, 0);
  const lamp = grp(G, BOX, 1.4, 0); const bulb = ball(lamp, '#ffe45a', 0.19, 0, 0.04, 0); add(lamp, new THREE.CylinderGeometry(0.15, 0.095, 0.16, 14), '#ffe45a', 0, -0.14, 0).material = bulb.material;
  const rays = grp(lamp); rays.userData.detached = true; rays.rotation.y = 0.55; for (const a of [0.45, PI / 2, PI - 0.45]) rod(rays, '#ffe45a', [0.29 * cos(a), 0.04 + 0.29 * sin(a), 0], [0.43 * cos(a), 0.04 + 0.43 * sin(a), 0], 0.028);
  const lever = limb(G, '#3a3f55', 0.05), knob = ball(G, '#ff4d4d', 0.11, 0, 0, 0); ball(G, '#3a3f55', 0.09, BOX, 0.6, 0.31);
  const B = grp(G, X0, 0, 0), legs = gait(B, 0.32, 0.34, 0.3); const sh = dome(B, '#4d5a32', '#7d8a4a', 0.5); sh.position.y = 0.29; for (const [x, y] of [[0.24, 0.69], [0, 0.76], [-0.24, 0.69]]) for (const z of [-0.2, 0.2]) rod(sh, '#b9b37a', [x, y - 0.31, z], [x - 0.06, y - 0.12, z * 1.2], 0.08, 0.005);
  // two necks and two hooked heads
  const NS = 16, mkNeck = () => ({ s: [...Array(NS)].map(() => limb(B, SKIN, 0.105)), j: [...Array(NS + 1)].map(() => ball(B, SKIN, 0.108, 0, 0, 0)) });
  const necks = [mkNeck(), mkNeck()];
  const heads = [0, 1].map(() => { const H = face(B, 1.2); H.rotation.order = 'YZX'; const K = 1 / 1.2;
    for (const z of [-0.09, 0.09]) { rod(H, '#d9c46a', [0.2 * K, 0.0, z], [0.46 * K, -0.035 * K, z], 0.06 * K); rod(H, '#d9c46a', [0.47 * K, -0.025 * K, z], [0.5 * K, -0.22 * K, z], 0.05 * K, 0.006); }
    const jaw = grp(H, 0.06 * K, -0.18 * K, 0); bx(jaw, SKIN2, 0.38 * K, 0.09 * K, 0.28 * K, 0.19 * K, -0.07 * K, 0); ball(jaw, SKIN2, 0.08 * K, 0, -0.03, 0, 1, 1, 1.5); return { H, jaw }; });
  // the cable: from the power box into a socket low on the shell
  const CN = 14, cable = [...Array(CN)].map(() => limb(G, '#3a3f55', 0.05)), sock = add(G, new THREE.CylinderGeometry(0.09, 0.09, 0.14, 12), '#d9a441'); sock.rotation.x = PI / 2;
  const juice = [...Array(3)].map(() => { const o = ball(G, '#ffe45a', 0.085, 0, 0, 0); o.userData.detached = true; return o; });
  const sparks = [...Array(6)].map((_, i) => { const g = grp(G); g.userData.detached = true; const c = i % 2 ? '#ffffff' : '#ffe45a'; for (const [a, b] of [[[0, 0, 0], [0.07, 0.11, 0]], [[0.07, 0.11, 0], [-0.01, 0.14, 0]], [[-0.01, 0.14, 0], [0.07, 0.27, 0]]]) rod(g, c, a, b, 0.028); return g; });
  const T = grp(G), t = grp(T); t.scale.setScalar(0.46); t.rotation.y = PI / 2; const tlegs = gait(t, 0.34, 0.28, 0.32); const tsh = dome(t, '#8a5a34', '#c9914e'); tsh.position.y = 0.3; const tneck = limb(t, SKIN, 0.12), tH = face(t, 1.3);
  add(tH, new THREE.SphereGeometry(0.2, 14, 8, 0, TAU, 0, PI / 2), '#ffb81f', -0.02, 0.14, 0); add(tH, new THREE.CylinderGeometry(0.25, 0.25, 0.035, 16), '#ffb81f', -0.02, 0.15, 0);
  const skins = []; G.traverse((o) => { if (!o.isMesh) return; o.material = o.material.clone(); skins.push({ m: o.material, base: o.material.color.clone() }); });
  const own = (o) => skins.find((k) => k.m === o.material);
  const neckOwn = necks.map((n) => ({ s: n.s.map((_, i) => own(B.children[0]) && null), j: n.j.map(own) }));
  // limb() adds its mesh last, so look the segment meshes up by order
  const meshes = B.children.filter((o) => o.isMesh && o.geometry.type === 'CylinderGeometry' && o.geometry.parameters.radiusTop === 0.105);
  meshes.forEach((o, i) => { neckOwn[floor(i / NS)].s[i % NS] = own(o); });
  const night = new THREE.Color('#10111c'), green = new THREE.Color(SKIN), hot = [green, new THREE.Color('#e8862a'), new THREE.Color('#ff4a2a'), new THREE.Color('#ffe86a')], lampOff = new THREE.Color('#565b70'), lampOn = new THREE.Color('#ffe45a');
  const lerp3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const bez = (p, q) => p[0].map((_, k) => (1 - q) ** 3 * p[0][k] + 3 * (1 - q) ** 2 * q * p[1][k] + 3 * (1 - q) * q * q * p[2][k] + q ** 3 * p[3][k]);
  return { G, tick(u) {
    const zapIn = S(0.1, 0.17, u);
    // first the front head bites, then the tail head bites back; then each takes another bite in turn
    const off = S(0.66, 0.7, u), lock = [S(0.17, 0.26, u) * (1 - S(0.7, 0.8, u)), S(0.27, 0.36, u) * (1 - S(0.72, 0.82, u))];
    const bites = [0.42, 0.49, 0.55, 0.6], tight = bites.reduce((k, b) => k + 0.25 * S(b, b + 0.02, u), 0) * (1 - off);
    const power = 1 - S(0.655, 0.675, u) + S(0.88, 0.9, u), dark = S(0.66, 0.7, u) * (1 - S(0.88, 0.91, u));
    const shake = tight * sin(u * TAU * 83);
    B.position.set(X0 + 0.012 * shake, -0.06 * tight + 0.006 * sin(u * TAU * 12), 0); sh.scale.set(1 + 0.05 * tight, 1 - 0.08 * tight, 1);
    legs(0, 0.3, 0);
    // necks as curves in the shell's own space: rest, then crossed over the back
    const rest = [[[0.36, 0.44, 0], [0.55, 0.45, 0], [0.62, 0.55, 0], [0.8, 0.56, 0]], [[-0.45, 0.38, 0], [-0.72, 0.34, 0], [-0.8, 0.62, 0], [-0.94, 0.66, 0]]];
    const sq = 0.3 * tight;
    const locked = [[[0.36, 0.44, 0.08], [1.08 - sq * 0.5, 1.4 - sq * 0.5, 0.1], [-0.05, 1.98 - sq, 0.12], [-0.56 - sq * 0.16, 1.2 - sq * 0.36, 0.14]], [[-0.45, 0.38, -0.08], [-1.18 + sq * 0.5, 1.4 - sq * 0.5, -0.1], [-0.02, 1.98 - sq, -0.12], [0.54 + sq * 0.16, 1.2 - sq * 0.36, -0.02]]];
    heads.forEach((h, i) => {
      const L = lock[i], d = i ? -1 : 1, rc = rest[i].map((p, k) => lerp3(p, locked[i][k], L));
      const lift = bump(u, i ? 0.27 : 0.17, i ? 0.36 : 0.26); rc[2][1] += 0.3 * lift; rc[3][1] += 0.35 * lift; rc[3][2] += (i ? -0.2 : 0.25) * sin(PI * L) * (L < 1 ? 1 : 0);
      const gulp = bites.reduce((k, b, n) => k + (n % 2 === i ? bump(u, b - 0.03, b + 0.02) : 0), 0);
      const n = necks[i]; let prev = rc[0];
      for (let j = 0; j <= NS; j++) { const q = j / NS, p = bez(rc, q); n.j[j].position.set(...p); if (j) n.s[j - 1](prev, p); prev = p;
        const heat = tight * power * 3 * (0.75 + 0.25 * sin(u * TAU * 36 - j * 0.9 + i * 2)) + lock[0] * lock[1] * 0.5 * power * (1 - off), lv = min(2, floor(heat)), col = hot[lv].clone().lerp(hot[lv + 1], min(1, heat - lv));
        neckOwn[i].j[j].base.copy(col); if (j) neckOwn[i].s[j - 1].base.copy(col); }
      const end = rc[3];
      h.H.position.set(end[0] + d * 0.06, end[1], end[2]);
      h.H.rotation.y = i ? PI * (1 - L) : PI * L; h.H.rotation.z = lerp(0, -0.65, L) + 0.08 * gulp * sin(u * TAU * 40);
      const open = max(bump(u, i ? 0.27 : 0.17, i ? 0.355 : 0.255), gulp, pulse(u, 0.69, 0.72, 0.76, 0.8));
      h.jaw.rotation.z = -0.75 * open;
      h.H.userData.blink(max(blinkAt(u, 0.05, 0.96), pulse(u, 0.42, 0.45, 0.62, 0.66) * 0.7, pulse(u, 0.72, 0.76, 0.86, 0.9)));
    });
    // the cable and what runs along it
    const P = [[BOX - 0.24, 0.42, 0.22], [BOX - 0.6, 0.0, 0.5], [X0 + 0.95, 0.02, 0.56], [X0 + 0.3, 0.42, 0.46]];
    let prev = P[0]; cable.forEach((set, i) => { const q = bez(P, (i + 1) / CN); set(prev, q); prev = q; }); sock.position.set(...P[3]);
    juice.forEach((o, i) => { const q = frac(u * 9 + i / 3); o.position.set(...bez(P, q)); const k = power * zapIn * (u < 0.66 ? 1 : 0) * sin(PI * q) ** 0.4; o.scale.setScalar(max(0.001, k)); o.visible = k > 0.3; });
    const zap = S(0.2, 0.3, u) * (1 - S(0.65, 0.67, u)); sparks.forEach((s, i) => { const a = i * TAU / 6 + 0.4 + 0.5 * sin(u * TAU * 9 + i), k = zap * (0.55 + 0.6 * tight) * (0.75 + 0.25 * sin(u * TAU * 37 + i * 2.2)), r = 0.72 - 0.14 * tight; s.position.set(B.position.x + r * cos(a) * 1.25, 1.02 - 0.2 * tight + r * 0.75 * sin(a), 0.3); s.rotation.z = a - PI / 2; s.scale.setScalar(max(0.001, k)); s.visible = k > 0.2; });
    const thrown = S(0.61, 0.665, u) * (1 - S(0.875, 0.905, u)), ang = lerp(0.62, 2.12, thrown), kn = [BOX, 0.6 + 0.44 * cos(ang), 0.3 + 0.44 * sin(ang)]; lever([BOX, 0.6, 0.31], kn); knob.position.set(...kn);
    const grab = pulse(u, 0.54, 0.61, 0.665, 0.72) + pulse(u, 0.82, 0.875, 0.905, 0.96), mouth = [BOX, 0.23, 0.74], at = [kn[0], kn[1] - 0.02, kn[2] + 0.06];
    const hop = bump(u, 0.54, 0.61) + bump(u, 0.665, 0.72) + bump(u, 0.82, 0.875) + bump(u, 0.905, 0.96);
    T.position.set(lerp(0.2, at[0] - mouth[0], grab) + BOX, lerp(0, at[1] - mouth[1], grab) + 0.14 * hop, 1.18 + lerp(0, at[2] - mouth[2], grab));
    tlegs(0, 0.2, 0); tH.position.set(0.78, 0.5 + 0.02 * sin(u * TAU * 14), 0); tneck([0.4, 0.42, 0], [0.72, 0.5, 0]); tH.userData.blink(blinkAt(u, 0.1, 0.44, 0.76));
    rays.scale.setScalar(max(0.001, power)); rays.visible = power > 0.4;
    skins.forEach((k) => k.m.color.copy(k.base).lerp(night, 0.62 * dark));
    own(bulb).m.color.copy(lampOn).lerp(lampOff, 1 - power);
  } };
}
// ---- salamander: no feet, a flat hot iron for a belly, furnace doors on its back. It irons the knocked-about blocks flush
function salamander() {
  const G = new THREE.Group(), W = grp(G); W.rotation.x = 0.34;
  const L = 1.12, TOP = 0.25, XE = 1.05, COLS = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75], ROWS = [-0.34, 0, 0.34];
  const dull = new THREE.Color('#4d3a80'), neat = new THREE.Color('#9d86e8'), ember = new THREE.Color('#ff8a2a'), tOff = new THREE.Color('#6d58a8'), tOn = new THREE.Color('#e4dbff'), tHot = new THREE.Color('#ffe27a');
  for (const x of [-L - 0.06, L + 0.06]) add(W, new THREE.CylinderGeometry(0.5, 0.54, TOP, 24), '#566079', x, TOP / 2, 0).scale.set(0.82, 1, 1.02);
  const cells = COLS.flatMap((x, i) => ROWS.map((z, j) => { const g = grp(W, x, TOP / 2, z); g.userData.detached = true; const a = m('#4d3a80').clone(), b = m('#6d58a8').clone(); bx(g, '#4d3a80', 0.27, TOP, 0.31, 0, 0, 0).material = a; bx(g, '#6d58a8', 0.22, 0.03, 0.26, 0, TOP / 2 + 0.01, 0).material = b; return { g, a, b, x, z, i, j, k: (i * 5 + j * 3) % 7 }; }));
  const ions = cells.map(() => { const g = grp(W); g.userData.detached = true; ball(g, '#7ff0ff', 0.095, 0, 0, 0); rod(g, '#7ff0ff', [0, 0, 0], [0, 0.42, 0], 0.055, 0.004); return g; });
  const K = '#17151f', Y = '#ffcf24', B = grp(W);
  // the iron is its belly: a thick pointed soleplate, glowing underneath, and its whole body arches over it like the handle
  const outline = (w) => { const s = new THREE.Shape(); s.moveTo(-0.62 - w, -0.4 - w); s.lineTo(0.1, -0.4 - w); s.quadraticCurveTo(0.6, -0.32, 0.86 + w, 0); s.quadraticCurveTo(0.6, 0.32, 0.1, 0.4 + w); s.lineTo(-0.62 - w, 0.4 + w); s.lineTo(-0.62 - w, -0.4 - w); return s; };
  const slab = (w, h, c, y) => { const o = add(B, new THREE.ExtrudeGeometry(outline(w), { depth: h, bevelEnabled: false }), c, 0, y + h, 0); o.rotation.x = PI / 2; return o; };
  const glow = slab(0.045, 0.1, '#ff8a2a', 0); glow.material = m('#ff8a2a').clone(); slab(0, 0.2, '#dfe4f2', 0.1); slab(-0.09, 0.05, '#8b93ab', 0.3);
  const ARC = [[-0.5, 0.36], [-0.43, 0.64], [-0.24, 0.8], [0, 0.84], [0.24, 0.8], [0.43, 0.66]];
  const body = grp(B); ARC.forEach(([x, y], i) => { ball(body, K, 0.17 - Math.abs(i - 2.5) * 0.008, x, y, 0); if (i) rod(body, K, [ARC[i - 1][0], ARC[i - 1][1], 0], [x, y, 0], 0.15); });
  for (const z of [-0.2, 0.2]) for (const x of [-0.46, 0.4]) { rod(body, K, [x, 0.55, z * 0.4], [x + 0.06, 0.34, z], 0.065); ball(body, Y, 0.07, x + 0.08, 0.34, z, 1.4, 0.6, 1); }
  const tail = [...Array(4)].map((_, i) => { const g = grp(B); ball(g, K, 0.14 - i * 0.026, 0, 0, 0, 1.4, 0.9, 1); if (i % 2 === 0) ball(g, Y, 0.07 - i * 0.008, 0, 0.1 - i * 0.015, 0, 1.3, 0.55, 1); return g; });
  const H = grp(B, 0.6, 0.62, 0); ball(H, K, 0.24, 0, 0, 0, 1.2, 0.85, 1.1); const eyes = [-1, 1].map((s) => { ball(H, Y, 0.09, -0.1, 0.12, s * 0.16, 1.4, 0.6, 0.8); const e = grp(H, 0.1, 0.16, s * 0.15); ball(e, PALE, 0.12, 0, 0, 0); ball(e, INK, 0.072, 0.065, 0.02, s * 0.042); return e; });
  rod(H, Y, [0.23, -0.08, -0.11], [0.23, -0.08, 0.11], 0.016);
  // furnace doors: the yellow blotches, hinged along their back edge, over a fire
  const doors = [[-0.34, 0.83, 0.02, 0.55], [0.0, 0.97, 0, 0], [0.34, 0.85, -0.02, -0.55]].map(([x, y, z, tilt]) => { const base = grp(body, x, y, z); base.rotation.z = tilt; bx(base, '#ff5a2a', 0.21, 0.035, 0.21, 0, 0.005, 0); const flame = [[-0.05, 0.14, '#ff8a2a'], [0.04, 0.2, '#ffd23a']].map(([fx, h, c]) => { const f = grp(base, fx, 0.01, 0); add(f, new THREE.ConeGeometry(0.065, h, 8), c, 0, h / 2, 0); return f; });
    const hinge = grp(base, -0.12, 0.035, 0); hinge.userData.detached = true; bx(hinge, Y, 0.25, 0.045, 0.25, 0.125, 0, 0); ball(hinge, K, 0.028, 0.2, 0.03, 0); return { hinge, flame }; });
  const steam = [...Array(6)].map(() => { const o = ball(G, '#e8e4f4', 0.12, 0, 0, 0); o.userData.detached = true; return o; });
  const hitAt = (c, d) => 0.125 + (d > 0 ? c.i : 5 - c.i) * 0.017 + [0, 0.025, 0.01][c.j];
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, p = frac(u * 2), d = half ? -1 : 1, go = S(0.27, 0.96, p), x = d * (-XE + 2 * XE * go), went = 2 * XE * go;
    cells.forEach((c, n) => {
      const at = d * c.x + XE - 0.72, hit = hitAt(c, d), knocked = S(hit, hit + 0.045, p), mend = S(at, at + 0.2, went), mm = max(mend, 1 - knocked), mess = 1 - mm;
      const hot = S(at, at + 0.15, went) * (1 - S(at + 1.0, at + 1.6, went)), jump = bump(p, hit, hit + 0.07), h = mess * (0.015 + 0.02 * c.k);
      c.g.position.set(c.x + mess * 0.03 * sin(c.k * 4), TOP / 2 + h - mess * 0.04 + 0.2 * jump, c.z + mess * 0.025 * cos(c.k * 3)); c.g.rotation.set(mess * 0.46 * sin(c.k * 2.1 + 1), mess * 0.5 * cos(c.k * 1.7), mess * 0.46 * sin(c.k * 1.3 + 2)); c.g.scale.setScalar(1 - 0.14 * mess);
      c.a.color.copy(dull).lerp(neat, mm).lerp(ember, hot); c.b.color.copy(tOff).lerp(tOn, mm).lerp(tHot, hot);
      const q = min(1, max(0, (p - hit + 0.11) / 0.118)), k = S(0, 0.2, q) * (1 - S(hit + 0.008, hit + 0.022, p)), ion = ions[n]; ion.position.set(c.x, lerp(1.6, 0.34, q), c.z); ion.scale.setScalar(max(0.001, k)); ion.visible = k > 0.2; });
    // at each end it rears up off the stone, waits out the shower and swings round
    const turn = S(0.04, 0.23, p), lift = pulse(p, 0.0, 0.08, 0.2, 0.28);
    const press = bump(p, 0.25, 0.3);
    B.position.set(x, TOP + 0.012 + 0.45 * lift - 0.012 * press, 0); B.rotation.y = (half ? 0 : PI) + PI * turn; B.rotation.z = 0.12 * lift * sin(PI * turn);
    const heat = S(0.24, 0.34, p) * (1 - S(0.94, 1.0, p)) ;
    glow.material.color.set('#8a4a3a').lerp(new THREE.Color('#ff9a1f'), 0.35 + 0.65 * heat);
    doors.forEach((o, i) => { const open = S(0.27 + i * 0.03, 0.36 + i * 0.03, p) * (1 - S(0.88 + i * 0.02, 0.96 + i * 0.01, p)); o.hinge.rotation.z = 1.9 * open + 0.12 * open * sin(u * TAU * 40 + i * 2); o.flame.forEach((f, j) => { f.scale.set(1, max(0.01, open * (1 + 0.35 * sin(u * TAU * 47 + i * 2 + j))), 1); f.visible = open > 0.02; }); });
    tail.forEach((g, i) => { const k = i + 1; g.position.set(-0.58 - i * 0.11, 0.48 - i * 0.04, 0.035 * k * sin(u * TAU * 16 - i * 0.8)); });
    body.scale.set(1, 1 + 0.02 * sin(u * TAU * 12), 1);
    H.rotation.y = 0.22 * sin(u * TAU * 10); H.rotation.z = 0.3 * lift;
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.2, 0.48, 0.72) - 0.5 * pulse(p, 0.4, 0.5, 0.8, 0.9); });
    G.updateMatrixWorld(true);
    steam.forEach((o, i) => { const q = frac(u * 14 + i / 6), s = i % 2 ? 1 : -1, v = new THREE.Vector3(-0.66 - 0.35 * q, 0.1 + 0.35 * q, s * (0.34 + 0.12 * q)); B.localToWorld(v); o.position.copy(v); const k = heat * pulse(p, 0.3, 0.36, 0.88, 0.95) * sin(PI * q) ** 0.6; o.scale.setScalar(max(0.001, k)); o.visible = k > 0.2; });
  } };
}
// ---- the safelight firefly: one fly, a lamp for a tail, and a two-colour wheel that turns over it. Amber leaves the print alone; blue burns it
function firefly() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; const TILT = 0.42, CY = 0.3, PX = -0.28;
  const AMB = '#ffc41f', BLU = '#3f7cff', clean = new THREE.Color('#4a3f8c'), mint = new THREE.Color('#7dffd0'), char = new THREE.Color('#24161a'), burnt = new THREE.Color('#8a4a24');
  bx(R, '#566079', 0.18, CY, 0.18, PX, CY / 2, 0);
  const T = grp(R, PX, CY, 0); T.rotation.x = TILT; const P = grp(T); P.userData.detached = true;
  const faces = [1, -1].map((side) => { const base = m('#4a3f8c').clone(), ink = m('#7dffd0').clone(); bx(P, '#4a3f8c', 1.4, 0.05, 1.05, 0, side * 0.025, 0).material = base;
    const bits = [[-0.38, 0, 0.17, 0.66], [0.03, -0.25, 0.44, 0.16], [0.03, 0.25, 0.44, 0.16], [0.42, 0, 0.17, 0.66], [0.03, 0, 0.18, 0.16]].map(([px, pz, w, d]) => { const o = bx(P, '#7dffd0', w, 0.02, d, px, side * 0.06, pz); o.material = ink; return o; });
    return { base, ink, bits }; });
  // the fly
  const BODY = '#3a2b38', F = grp(R);
  ball(F, BODY, 0.24, 0, 0, 0, 1.1, 0.95, 0.95); ball(F, '#d95640', 0.17, 0.2, 0.08, 0); const H = grp(F, 0.42, 0.13, 0); ball(H, BODY, 0.19, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.09, 0.05, s * 0.13); ball(e, PALE, 0.125, 0, 0, 0); ball(e, INK, 0.072, 0.09, 0, s * 0.03); return e; });
  const ant = [-1, 1].map((s) => { const a = grp(H, 0, 0.13, s * 0.06); tube(a, BODY, [[0, 0, 0], [0.12, 0.26, s * 0.05], [0.32, 0.3, s * 0.11]], 0.022); ball(a, BODY, 0.04, 0.32, 0.3, s * 0.11); return a; });
  const wings = [-1, 1].map((s) => { const w = grp(F, 0.04, 0.2, s * 0.1); ball(w, '#cfe6ff', 0.3, -0.05, 0.15, s * 0.09, 0.8, 1.15, 0.12); return { w, s }; });
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.06, 0.18]) legs.push({ s, x, up: limb(F, BODY, 0.03) });
  // the tail: a fat glass bulb that sticks out behind and below, with a big half-and-half wheel on the near side
  const glass = m(AMB).clone(), core = m('#fff6c0').clone();
  const tail = grp(F, -0.78, -0.04, 0); rod(tail, BODY, [0.62, 0.03, 0], [0.2, 0, 0], 0.11, 0.16); ball(tail, AMB, 0.42, -0.05, 0, 0, 1.05, 1, 0.9).material = glass; ball(tail, '#fff6c0', 0.16, -0.05, -0.17, 0.18).material = core;
  const wheel = grp(tail, -0.05, 0.02, 0.45); rod(tail, '#8b93ab', [-0.05, 0.02, 0.2], [-0.05, 0.02, 0.45], 0.05);
  for (const [c, a0] of [[AMB, PI], [BLU, 0]]) add(wheel, new THREE.CircleGeometry(0.31, 20, a0, PI), c, 0, 0, 0.012);
  add(wheel, new THREE.TorusGeometry(0.31, 0.035, 8, 32), '#d8dcea', 0, 0, 0.015); bx(wheel, '#d8dcea', 0.64, 0.045, 0.03, 0, 0, 0.022); ball(wheel, INK, 0.07, 0, 0, 0.04); const knob = ball(wheel, '#d8dcea', 0.07, 0.36, 0, 0.012);
  const cone = add(R, new THREE.CylinderGeometry(0.16, 0.56, 1, 24, 1, true), AMB); cone.material = new THREE.MeshBasicMaterial({ color: AMB, transparent: true, opacity: 0.5, depthWrite: false }); cone.userData.detached = true;
  const smoke = [...Array(7)].map(() => { const o = ball(R, '#a49eb0', 0.15, 0, 0, 0); o.userData.detached = true; return o; });
  const click = grp(R); click.userData.detached = true; for (const a of [0.5, PI / 2, PI - 0.5]) rod(click, PALE, [0.5 * cos(a), 0.5 * sin(a), 0], [0.66 * cos(a), 0.66 * sin(a), 0], 0.025);
  const amber = new THREE.Color(AMB), blue = new THREE.Color(BLU), v = new THREE.Vector3();
  return { G, tick(u) {
    const turn = S(0.45, 0.5, u) - S(0.76, 0.81, u), b = S(0.56, 0.66, u);
    // hover, come down over the plate under amber and sit on it; rise, click to blue, shine; recoil; click back
    const sit = pulse(u, 0.14, 0.22, 0.31, 0.38), recoil = pulse(u, 0.66, 0.7, 0.8, 0.9);
    const x = PX + 0.78 - 0.05 * sit + 0.22 * recoil, y = 1.45 - 0.6 * sit + 0.3 * recoil + 0.05 * sin(u * TAU * 7) * (1 - sit);
    F.position.set(x, y, 0.02 * sin(u * TAU * 5) * (1 - sit)); F.rotation.z = -0.1 * recoil + 0.06 * bump(u, 0.45, 0.52);
    const fold = sit; wings.forEach(({ w, s }) => { w.rotation.x = s * lerp(0.35 + 0.55 * sin(u * TAU * 40), 0.85, fold); w.rotation.z = 0.7 * fold; });
    ant.forEach((a, i) => { a.rotation.z = 0.12 * sin(u * TAU * 9 + i * 2) + 0.35 * recoil; });
    eyes.forEach((e) => { e.scale.set(1 + 0.2 * recoil, (1 - 0.88 * max(blinkAt(u, 0.26, 0.4, 0.95), 0)) * (1 + 0.25 * recoil), 1 + 0.2 * recoil); });
    const floor_ = CY + 0.09; legs.forEach((l) => { const fy = lerp(-0.34, floor_ - y, sit); l.up([l.x, -0.14, l.s * 0.12], [l.x + 0.07, fy, l.s * 0.24]); });
    wheel.rotation.z = PI * turn - 0.12 * bump(u, 0.42, 0.45) + 0.1 * bump(u, 0.5, 0.53) - 0.1 * bump(u, 0.81, 0.84);
    glass.color.copy(amber).lerp(blue, turn); core.color.set('#fff6c0').lerp(new THREE.Color('#d8f0ff'), turn);
    const c = max(bump(u, 0.45, 0.54), bump(u, 0.76, 0.85)); click.position.set(x - 0.82, y + 0.05, 0.45); click.scale.setScalar(max(0.001, c)); click.visible = c > 0.3;
    const shine = max(1 - S(0.33, 0.37, u), pulse(u, 0.52, 0.56, 0.74, 0.77), S(0.93, 0.96, u));
    const src = v.set(x - 0.82, y - 0.34, 0), tx = PX, ty = CY + 0.08, len = Math.hypot(tx - src.x, ty - src.y) * max(0.02, shine), ux = (tx - src.x), uy = (ty - src.y), ul = Math.hypot(ux, uy) || 1;
    cone.position.set(src.x + ux / ul * len / 2, src.y + uy / ul * len / 2, 0); cone.rotation.z = Math.atan2(ux, -uy); cone.scale.set(0.3 + 0.7 * shine, len, 0.3 + 0.6 * shine); cone.visible = shine > 0.06 && len > 0.12; cone.material.color.copy(amber).lerp(blue, turn); cone.material.opacity = 0.5 * (1 - 0.6 * sit);
    const f = faces[0]; f.base.color.copy(clean).lerp(char, b); f.ink.color.copy(mint).lerp(burnt, S(0.55, 0.64, u));
    f.bits.forEach((o, n) => { o.rotation.y = b * [0.5, -0.35, 0.4, -0.55, 0.8][n]; o.scale.set(1 - b * [0.1, 0.45, 0.2, 0.3, -0.6][n], 1, 1 - b * [0.3, -0.5, -0.6, 0.45, -0.6][n]); });
    const on = S(0.57, 0.61, u) * (1 - S(0.83, 0.87, u)); smoke.forEach((o, i) => { const q = frac(u * 9 + i / 7); o.position.set(PX - 0.55 + i * 0.18 + 0.07 * sin(q * 6 + i), 0.45 + 0.85 * q, -0.25 - 0.08 * (i % 2)); const k = on * sin(PI * q) ** 0.7; o.scale.setScalar(max(0.001, k)); o.visible = k > 0.2; });
    const flip = S(0.87, 0.95, u); P.rotation.x = PI * flip; P.position.y = 0.5 * sin(PI * flip);
  } };
}
// ---- the phonon spring: walks end over end; eyes ride whatever coil is on top
function coil() {
  const G = new THREE.Group(), N = 30; dashes(G, '#6a7294', 2.75)(0); const C = ['#ff6b8b', '#ffb14a', '#ffe45a', '#66dd88', '#5ab8ff', '#b98cff'];
  const rings = [...Array(N)].map((_, i) => { const r = add(G, new THREE.TorusGeometry(0.3, 0.024, 6, 22), C[floor(min(i, N - 1 - i) / 2.5) % C.length]); r.userData.detached = true; return r; });
  const E = grp(G); E.userData.detached = true; const eyes = [-1, 1].map((s) => { rod(E, '#ff6b8b', [-0.04, -0.2, s * 0.26], [0.03, 0.12, s * 0.16], 0.045); const e = grp(E, 0.04, 0.17, s * 0.16); ball(e, PALE, 0.13, 0, 0, 0); ball(e, INK, 0.075, 0.09, 0, s * 0.03); return e; });
  const D = 1.05, H = 0.03, z = new THREE.Vector3(0, 0, 1), n = new THREE.Vector3(), top = new THREE.Vector3();
  return { G, tick(u) {
    const k = floor(u * 4) % 4, p = frac(u * 4), dir = k < 2 ? 1 : -1, from = [-D, 0, D, 0][k];
    let sw = 0; top.set(0, 0, 0);
    rings.forEach((r, i) => { const f = i / (N - 1); // ring 0 leaves first: it is the top of the pile and becomes the bottom of the next
      const s = S(0, 1, (p - 0.04 - 0.46 * f) / 0.46), h0 = 0.05 + (N - 1 - i) * H, h1 = 0.05 + i * H;
      r.position.set(from + dir * D * (1 - cos(PI * s)) / 2, lerp(h0, h1, s) + 0.72 * sin(PI * s), 0);
      r.quaternion.setFromUnitVectors(z, n.set(dir * sin(PI * s), cos(PI * s), 0).normalize());
      const crest = r.position.y + 0.3 * Math.sqrt(max(0, 1 - n.y * n.y)), w = Math.exp(crest * 30); sw += w; top.x += r.position.x * w; top.y += crest * w; });
    top.multiplyScalar(1 / sw); E.position.set(top.x, top.y + 0.11, 0); eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.24, 0.73); });
  } };
}
// ---- the noise jelly: a resistor for a bell, its two wire leads for arms; its threads scratch a jagged line that runs wild by the fire
function jelly() {
  const G = new THREE.Group();
  const fire = grp(G, -1.3, 0, 0); fire.userData.detached = true; for (const [yaw, y] of [[0.5, 0.09], [-0.6, 0.17], [1.7, 0.11]]) { const l = rod(fire, '#8a5a34', [-0.36 * cos(yaw), y, -0.36 * sin(yaw)], [0.36 * cos(yaw), y, 0.36 * sin(yaw)], 0.09); l.userData.detached = true; }
  const flames = [['#ff5a2a', 0, 0, 0.28, 1.1], ['#ff8a2a', -0.19, 0.08, 0.17, 0.75], ['#ff8a2a', 0.2, -0.05, 0.17, 0.82], ['#ffd23a', 0.02, 0.2, 0.16, 0.66], ['#fff2a0', 0.0, 0.33, 0.085, 0.34]].map(([col, x, z, r, h], i) => { const f = grp(fire, x, 0.18, z); add(f, new THREE.ConeGeometry(r, h, 10), col, 0, h / 2 + r * 0.35, 0); ball(f, col, r, 0, r * 0.45, 0, 1, 0.8, 1); return { f, i }; });
  const heat = [...Array(3)].map((_, i) => { const g = grp(G); g.userData.detached = true; tube(g, '#ffa04a', [0, 1, 2, 3, 4].map((k) => [k % 2 ? 0.07 : -0.07, k * 0.12 - 0.24, 0]), 0.03); g.rotation.y = 0.55; return g; });
  const J = grp(G), TAN = '#e8c48a';
  const bell = grp(J); bell.rotation.y = 0.45;
  const barrel = add(bell, new THREE.CylinderGeometry(0.25, 0.25, 0.7, 24), TAN); barrel.rotation.z = PI / 2;
  for (const s of [-1, 1]) { ball(bell, TAN, 0.31, s * 0.35, 0, 0, 0.7, 1, 1); }
  for (const [x, c, r] of [[-0.36, '#7a3f1d', 0.318], [-0.16, '#15131c', 0.262], [-0.05, '#e0303a', 0.262], [0.34, '#d9a41f', 0.318]]) add(bell, new THREE.CylinderGeometry(r, r, 0.07, 24), c, x, 0, 0).rotation.z = PI / 2;
  const eyes = [0.07, 0.25].map((x) => { const e = grp(bell, x, 0.05, 0.25); ball(e, PALE, 0.1, 0, 0, 0); ball(e, INK, 0.058, -0.01, 0, 0.08); return e; });
  // the two wire leads: out of each end, then bent stiffly down
  const leads = [-1, 1].map((s) => ({ s, a: limb(bell, '#dfe4f2', 0.042), b: limb(bell, '#dfe4f2', 0.042), k: ball(bell, '#dfe4f2', 0.046, 0, 0, 0), foot: ball(bell, '#dfe4f2', 0.065, 0, 0, 0) }));
  const chain = (col, n) => [...Array(n)].map((_, j) => limb(J, col, 0.048 * (1 - j / (n + 3)), 0.048 * (1 - (j + 1) / (n + 3))));
  const threads = [-0.27, -0.13, 0, 0.13, 0.27].map((x, i) => ({ x, i, s: chain(i % 2 ? '#8fd8ff' : '#c7a6ff', 6) }));
  // the scratched line
  const NT = 30, trace = [...Array(NT)].map(() => { const set = limb(G, '#7dffb0', 0.026); const o = G.children[G.children.length - 1]; o.userData.detached = true; return set; });
  const pen = ball(G, '#ffffff', 0.065, 0, 0, 0); pen.userData.detached = true;
  const nearAt = (u) => { const w = frac(u); return S(0.2, 0.42, w) * (1 - S(0.64, 0.84, w)); };
  const noise = (t) => sin(t * TAU * 41) * 0.65 + sin(t * TAU * 67 + 1.3) * 0.45 + sin(t * TAU * 23 + 0.4) * 0.2;
  return { G, tick(u) {
    const near = nearAt(u), x = lerp(0.42, -0.34, near), a = u * TAU * 5, pl = sin(a + 0.55 * sin(a));
    const jit = 0.004 + 0.1 * near * near, jx = jit * sin(u * TAU * 61), jy = 0.7 * jit * sin(u * TAU * 47 + 1);
    J.position.set(x + jx, 1.3 + 0.07 * sin(a - 1.1) * (1 - near) + jy, 0); J.rotation.z = 0.05 * sin(u * TAU) + 0.2 * near * sin(u * TAU * 37);
    bell.scale.set(1 - 0.05 * pl, 1 + 0.1 * pl, 1 + 0.1 * pl); eyes.forEach((e) => { e.scale.y = (1 - 0.88 * blinkAt(u, 0.08, 0.93)) * (0.85 + 0.5 * near); e.scale.x = e.scale.z = 1 + 0.25 * near; });
    for (const l of leads) { const wob = 0.05 * sin(a - 0.8) * (1 - near) + 0.1 * near * sin(u * TAU * 53 + l.s); const p0 = [l.s * 0.5, 0, 0], p1 = [l.s * 0.68, 0.0, 0], p2 = [l.s * (0.72 + wob), -0.55, 0]; l.a(p0, p1); l.b(p1, p2); l.k.position.set(...p1); l.foot.position.set(...p2); }
    const amp = (t) => 0.012 + 0.27 * nearAt(t) ** 1.5, Y0 = 0.3, pen0 = [J.position.x, Y0 + amp(u) * noise(u), 0.3];
    let prev = pen0; trace.forEach((set, k) => { const t = u - (k + 1) * 0.0058, q = [x + (k + 1) * 0.042, Y0 + amp(t) * noise(t), 0.3]; set(prev, q); prev = q; });
    pen.position.set(...pen0);
    G.updateMatrixWorld(true);
    const local = J.worldToLocal(G.localToWorld(new THREE.Vector3(...pen0)));
    for (const t of threads) { let p = [t.x, -0.18, 0.02]; t.s.forEach((seg, j) => { const k = j + 1, q = k / 6, w = 0.02 * k * sin(u * TAU * 5 - k * 0.6 + t.i) * (1 - near) + near * 0.08 * (k % 2 ? 1 : -1) * sin(u * TAU * 53 + t.i);
      // the middle thread is the pen: it ends on the line
      const end = t.i === 2 ? [local.x, local.y, local.z] : [t.x * 1.4, -0.68 - 0.06 * (t.i % 2), 0.02];
      const n = [lerp(t.x, end[0], q) + w * (t.i === 2 ? sin(PI * q) : 1), lerp(-0.18, end[1], q), lerp(0.02, end[2], q)]; seg(p, n); p = n; }); }
    flames.forEach(({ f, i }) => { f.scale.set(1 - 0.08 * sin(u * TAU * 17 + i * 2), 1 + 0.2 * sin(u * TAU * 23 + i * 1.9) + 0.1 * sin(u * TAU * 41 + i), 1); f.rotation.z = 0.12 * sin(u * TAU * 13 + i * 2.6); });
    heat.forEach((h, i) => { const q = frac(u * 6 + i / 3); h.position.set(-1.53 + i * 0.25 + 0.04 * sin(q * 8), 1.35 + 0.6 * q, 0); h.scale.setScalar(max(0.001, sin(PI * q))); });
  } };
}
// ---- the fan-out peacock: every tail feather is a lamp on a tube, all blown up from one small bellows in its chest
function peacock() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.4; R.position.x = 0.2;
  const blue = '#2f6fe0', teal = '#24b89a'; const body = grp(R); ball(body, blue, 0.3, 0, 0.55, 0, 1.3, 1, 0.9);
  const legs = [-1, 1].map((s) => { bx(R, '#d9a441', 0.2, 0.05, 0.1, 0.1, 0.025, s * 0.14); return { s, l: limb(R, '#d9a441', 0.042) }; });
  const N = grp(body, 0.28, 0.66, 0); const neck = limb(N, blue, 0.11, 0.075), H = grp(N); ball(H, blue, 0.15, 0, 0, 0); const eyes = [-1, 1].map((s) => { const e = grp(H, 0.07, 0.035, s * 0.11); ball(e, PALE, 0.08, 0, 0, 0); ball(e, INK, 0.05, 0.05, 0, s * 0.025); return e; }); rod(H, '#f4c542', [0.1, -0.03, 0], [0.28, -0.08, 0], 0.055, 0.005);
  const crest = grp(H, 0, 0.1, 0); for (const a of [-0.3, 0.15, 0.6]) { const e = [-0.2 * sin(a), 0.17 * cos(a), 0]; rod(crest, teal, [0, 0, 0], e, 0.015); ball(crest, '#f4c542', 0.04, ...e); }
  // the bellows: an accordion on its flank, between two wooden boards
  const BW = grp(body, 0.14, 0.5, 0.36); const board = (s) => { const g = grp(BW); bx(g, '#c9914e', 0.06, 0.46, 0.22, 0, 0, 0); ball(g, '#8a5a34', 0.05, s * 0.05, 0, 0.06); return g; }; const boards = [board(-1), board(1)];
  const pleats = [...Array(5)].map((_, i) => { const o = add(BW, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 4), i % 2 ? '#8a2430' : '#e0455f'); o.rotation.z = PI / 2; o.scale.set(1.15, 1, 0.62); return o; });
  const hose = tube(body, '#8b93ab', [[-0.06, 0.45, 0.36], [-0.24, 0.42, 0.3], [-0.34, 0.6, 0.12], [-0.3, 0.7, 0]], 0.055); ball(body, '#8b93ab', 0.13, -0.3, 0.7, 0);
  // nine lamps on tubes
  const order = [4, 3, 5, 2, 6, 1, 7, 0, 8]; // the first lamp is the middle of the fan
  const off = new THREE.Color('#3f5a52'), gold = new THREE.Color('#ffe45a'), iris = new THREE.Color('#2a3fb0'), irisOn = new THREE.Color('#5ad8ff');
  const F = order.map((slot, i) => { const g = grp(R); const t = [limb(g, teal, 0.05, 0.045), limb(g, teal, 0.045, 0.038)], knee = ball(g, teal, 0.046, 0, 0, 0), bulb = grp(g); const gm = m('#3f5a52').clone(), im = m('#2a3fb0').clone();
    ball(bulb, teal, 0.15, 0, 0, 0, 1, 1.12, 0.55); ball(bulb, '#3f5a52', 0.11, 0, 0.005, 0.045, 1, 1.12, 0.55).material = gm; ball(bulb, '#2a3fb0', 0.055, 0, -0.005, 0.1, 1, 1.1, 0.6).material = im;
    const halo = add(bulb, new THREE.TorusGeometry(0.19, 0.022, 5, 20), '#fff6a8', 0, 0, 0); return { g, t, knee, bulb, gm, im, halo, slot, i }; });
  const puffs = [...Array(5)].map(() => { const o = ball(G, '#e8ecf8', 0.1, 0, 0, 0); o.userData.detached = true; return o; });
  const drops = [...Array(4)].map(() => { const d = grp(G); d.userData.detached = true; ball(d, '#7fd4ff', 0.065, 0, 0, 0, 0.8, 1.15, 0.8); add(d, new THREE.ConeGeometry(0.048, 0.095, 8), '#7fd4ff', 0, 0.09, 0); return d; });
  const v = new THREE.Vector3();
  // pumps: one hard squeeze for the single lamp; eight tired ones for all nine
  const P1 = 0.09, PUMPS = [0.4, 0.455, 0.51, 0.565, 0.625, 0.69, 0.76, 0.835];
  return { G, tick(u) {
    const one = S(P1 + 0.015, P1 + 0.06, u) * (1 - S(0.27, 0.34, u));
    let many = 0, sq = bump(u, P1, P1 + 0.075); PUMPS.forEach((t, i) => { many += S(t, t + 0.045, u) / PUMPS.length; sq += (1 - i * 0.025) * bump(u, t - 0.008, t + 0.05); });
    many *= 1 - S(0.94, 0.995, u);
    const tired = S(0.5, 0.8, u) * (1 - S(0.92, 0.99, u)), slump = pulse(u, 0.87, 0.9, 0.93, 0.98);
    const w = 0.34 * (1 - 0.6 * min(1, sq)) - 0.06 * slump;
    boards[0].position.x = -w / 2; boards[1].position.x = w / 2; pleats.forEach((o, i) => { o.position.x = (i / 4 - 0.5) * (w - 0.08); o.scale.y = max(0.2, (w - 0.06) / 5 / 0.05); }); BW.scale.setScalar(1 + 0.08 * min(1, sq));
    body.position.y = -0.03 * min(1, sq) - 0.07 * slump + 0.008 * sin(u * TAU * 9); body.rotation.z = -0.05 * min(1, sq) + 0.02 * tired * sin(u * TAU * 60);
    legs.forEach(({ s, l }) => l([0.02, 0.4 + body.position.y, s * 0.13], [0.05, 0.04, s * 0.14]));
    const nx = 0.14 + 0.1 * tired + 0.06 * slump, ny = 0.38 - 0.12 * tired - 0.14 * slump + 0.015 * sin(u * TAU * 7) - 0.03 * min(1, sq); neck([0, 0, 0], [nx, ny, 0]); H.position.set(nx + 0.03, ny + 0.07, 0); H.rotation.z = -0.35 * slump; crest.rotation.z = 0.2 * sin(u * TAU * 11) * (0.2 + tired);
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.03, 0.34) - 0.7 * tired * (1 - 0.3 * sin(u * TAU * 12) ** 2); });
    F.forEach((f) => {
      const l = f.i === 0 ? max(one, many) : many, wob = bump(u, P1 + 0.05, P1 + 0.12) * (f.i ? 0 : 1) * sin(u * TAU * 40);
      const root = [-0.3, 0.7 + body.position.y, -0.2 - f.i * 0.004];
      const up = (40 + f.slot * 17) * PI / 180, down = (188 + (f.slot - 4) * 3.2) * PI / 180;
      const ang = lerp(down, up, S(0, 0.85, l)) + 0.08 * wob + 0.025 * sin(u * TAU * 8 + f.i) * l;
      const len = lerp(0.5 + 0.035 * (f.slot % 3), 1.25, l);
      const end = [root[0] + len * cos(ang), max(0.1, root[1] + len * sin(ang)), root[2] + 0.02];
      const mid = [(root[0] + end[0]) / 2 - sin(ang) * 0.1 * (1 - l), max(0.08, (root[1] + end[1]) / 2 + cos(ang) * 0.1 * (1 - l)), root[2]];
      f.t[0](root, mid); f.t[1](mid, end); f.knee.position.set(...mid); f.bulb.position.set(...end); f.bulb.rotation.z = ang - PI / 2; f.bulb.scale.setScalar(lerp(0.55, 1.1, l));
      const lit = S(0.8, 0.98, l); f.gm.color.copy(off).lerp(gold, lit); f.im.color.copy(iris).lerp(irisOn, lit); f.halo.scale.setScalar(max(0.001, lit)); f.halo.visible = lit > 0.3;
    });
    G.updateMatrixWorld(true);
    // air wheezing out of the bellows
    BW.getWorldPosition(v); puffs.forEach((o, i) => { const q = frac(u * 14 + i / 5), k = tired * sin(PI * q) ** 0.6 * S(0.55, 0.7, u); o.position.set(v.x + 0.2 + 0.45 * q, v.y - 0.12 - 0.2 * q + 0.08 * sin(i * 2), v.z + 0.3 + 0.2 * q); o.scale.setScalar(max(0.001, k * (0.6 + q))); o.visible = k > 0.2; });
    H.localToWorld(v.set(0, 0.12, 0)); drops.forEach((d, i) => { const q = frac(u * 10 + i / 4), side = i % 2 ? 1 : -0.4, k = tired * S(0.6, 0.72, u) * sin(PI * q) ** 0.5; d.position.set(v.x + side * (0.14 + 0.3 * q), v.y + 0.08 + 0.4 * q - 0.7 * q * q, v.z + 0.1); d.rotation.z = -side * (0.6 + q * 1.4); d.scale.setScalar(max(0.001, k)); d.visible = k > 0.3; });
  } };
}
// ---- the step-and-repeat mushroom: a desk lamp of a mushroom. Its stem glows, its cap's underside is a big cut-out stencil, and the print
// lands small on the plate below
function mushroom() {
  const G = new THREE.Group(), D = 0.86, TILT = 0.5, X = [-1, 0, 1].map((i) => i * D);
  const blank = new THREE.Color('#3d2f73'), hotC = new THREE.Color('#8f7ae0');
  /** the pattern: a little mushroom, flat, facing +y, of size k */
  const glyph = (p, mat, k) => { const c = add(p, new THREE.CircleGeometry(0.34 * k, 20, 0, PI), '#7dffd0', 0, 0, 0.02 * k); c.rotation.x = -PI / 2; c.material = mat; bx(p, '#7dffd0', 0.24 * k, 0.012, 0.3 * k, 0, 0, 0.17 * k).material = mat; };
  const tiles = X.map((x) => { const g = grp(G, x, 0.2, 0.45); g.rotation.x = TILT; const sm = m('#3d2f73').clone(); bx(g, '#3d2f73', 0.74, 0.08, 0.66, 0, 0, 0).material = sm;
    const im = m('#7dffd0').clone(), print = grp(g, 0, 0.05, -0.03); print.userData.detached = true; glyph(print, im, 0.85); return { sm, print }; });
  const M = grp(G), STEM = '#ffe98a';
  const feet = [-1, 1].map((s) => ({ s, l: limb(M, '#d9cba8', 0.085), pad: ball(M, '#d9cba8', 0.12, 0, 0, 0, 1.3, 0.55, 1.2) }));
  const lm = m(STEM).clone(), NS = 10, stem = [...Array(NS)].map((_, i) => { const set = limb(M, STEM, 0.17 - i * 0.006, 0.17 - (i + 1) * 0.006); M.children[M.children.length - 1].material = lm; return set; }), knots = [...Array(NS + 1)].map((_, i) => { const o = ball(M, STEM, 0.172 - i * 0.006, 0, 0, 0); o.material = lm; return o; });
  const rings = [0, 1].map(() => add(M, new THREE.TorusGeometry(0.18, 0.04, 6, 20), '#8b93ab'));
  const face_ = grp(M); const eyes = [-1, 1].map((s) => { const e = grp(face_, s * 0.11, 0, 0.14); ball(e, PALE, 0.11, 0, 0, 0); ball(e, INK, 0.066, 0, 0, 0.08); return e; }); rod(face_, INK, [-0.06, -0.14, 0.18], [0.06, -0.14, 0.18], 0.016);
  // the cap, hollow side towards us: a red dome, a cream rim, and the stencil across the opening
  const cap = grp(M); add(cap, new THREE.SphereGeometry(0.58, 24, 12, 0, TAU, 0, PI / 2), '#e0453a').scale.set(1, 0.72, 1);
  for (const [a, t] of [[0, 0], [0.3, 0.75], [1.5, 0.95], [2.6, 0.7], [3.7, 1.0], [4.9, 0.7], [5.6, 1.15], [1.0, 1.2]]) ball(cap, '#fff6e6', 0.09, 0.575 * sin(t) * cos(a), 0.415 * cos(t), 0.575 * sin(t) * sin(a), 1, 0.55, 1);
  add(cap, new THREE.TorusGeometry(0.56, 0.055, 8, 32), '#f0d9b8').rotation.x = PI / 2;
  const plate = add(cap, new THREE.CylinderGeometry(0.53, 0.53, 0.05, 32), '#2b3044', 0, -0.01, 0);
  const hm = m('#8a7a4a').clone(), holes = grp(cap, 0, -0.045, -0.02); holes.scale.set(1, -1, 1); glyph(holes, hm, 1.3);
  const beam = add(G, new THREE.CylinderGeometry(0.42, 0.2, 1, 24, 1, true), '#fff0a0'); beam.material = new THREE.MeshBasicMaterial({ color: '#fff0a0', transparent: true, opacity: 0.5, depthWrite: false }); beam.userData.detached = true;
  M.userData.detached = false;
  const stops = [[0.13, 0.22], [0.43, 0.52], [0.73, 0.82]]; // flash windows
  const up = new THREE.Vector3(0, 1, 0), a3 = new THREE.Vector3(), d3 = new THREE.Vector3();
  const bez = (p, q) => p[0].map((_, k) => (1 - q) ** 3 * p[0][k] + 3 * (1 - q) ** 2 * q * p[1][k] + 3 * (1 - q) * q * q * p[2][k] + q ** 3 * p[3][k]);
  return { G, tick(u) {
    // hops -> 0, 1, 2, then one big leap back
    let x = X[0], hop = 0, crouch = 0, land = 0, high = 0;
    for (const [a, b] of [[0.28, 0.38], [0.58, 0.68]]) { x += D * S(a, b, u); hop += bump(u, a, b); crouch += bump(u, a - 0.04, a + 0.01); land += bump(u, b - 0.012, b + 0.035); }
    const back = S(0.87, 0.97, u); x = lerp(x, X[0], back); high = bump(u, 0.87, 0.97); crouch += bump(u, 0.83, 0.88); land += bump(u, 0.958, 1.0) ;
    const flash = stops.reduce((k, [a, b]) => k + pulse(u, a, a + 0.025, b - 0.02, b), 0), nod = stops.reduce((k, [a, b]) => k + pulse(u, a - 0.05, a, b, b + 0.03), 0), wind = stops.reduce((k, [a]) => k + bump(u, a - 0.07, a - 0.02), 0);
    const y = 0.26 * hop + 0.32 * high, sq = 0.12 * crouch + 0.14 * land;
    M.position.set(x, y, -0.42);
    const lag = hop * 0.08 + high * 0.1;
    const capAt = [0, 1.56 - sq + 0.14 * wind - 0.1 * nod + 0.012 * sin(u * TAU * 8), 0.52 + 0.3 * nod - 0.2 * wind - lag];
    const path = [[0, 0.3 - sq * 0.3, -0.05], [0, 1.2 - sq, -0.5], [0, capAt[1] + 0.45, capAt[2] - 0.55], [0, capAt[1] + 0.2, capAt[2] - 0.1]];
    let prev = path[0]; for (let i = 0; i <= NS; i++) { const p = bez(path, i / NS); knots[i].position.set(...p); if (i) stem[i - 1](prev, p); prev = p; }
    rings.forEach((r, i) => { const q = i ? 0.82 : 0.06, p = bez(path, q), n = bez(path, q + 0.02); r.position.set(...p); d3.set(n[0] - p[0], n[1] - p[1], n[2] - p[2]).normalize(); r.quaternion.setFromUnitVectors(a3.set(0, 0, 1), d3); });
    cap.position.set(...capAt); cap.rotation.x = -0.92 + 0.16 * nod - 0.14 * wind; cap.rotation.z = 0.08 * sin(u * TAU * 3) * (1 - nod);
    const fp = bez(path, 0.22); face_.position.set(fp[0], fp[1], fp[2] + 0.05);
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.05, 0.4, 0.71) - 0.7 * min(1, flash); });
    feet.forEach((f) => { const air = min(1, hop + high); f.l([0, 0.32 - sq * 0.3, -0.05], [f.s * 0.24, 0.07 + 0.1 * air, 0.02]); f.pad.position.set(f.s * 0.26, 0.06 + 0.1 * air, 0.05); });
    lm.color.set('#c9b878').lerp(new THREE.Color('#ffffd8'), min(1, flash + 0.3 * wind));
    hm.color.set('#d9b84a').lerp(new THREE.Color('#ffffe0'), min(1, flash));
    G.updateMatrixWorld(true);
    const from = a3.set(0, -0.05, 0); cap.localToWorld(from); const tx = x, ty = 0.25, tz = 0.45;
    d3.set(tx - from.x, ty - from.y, tz - from.z); const full = d3.length(), len = full * max(0.02, flash); d3.normalize();
    beam.position.copy(from).addScaledVector(d3, len / 2); beam.quaternion.setFromUnitVectors(up, d3.clone().negate()); beam.scale.set(0.5 + 0.5 * flash, len, 0.5 + 0.5 * flash); beam.visible = flash > 0.05;
    const gone = S(0.88, 0.96, u);
    tiles.forEach((t, i) => { const [a, b] = stops[i], k = S(a + 0.01, a + 0.06, u) * (1 - gone); t.print.scale.set(max(0.001, k), 1, max(0.001, k)); t.print.visible = k > 0.05; t.sm.color.copy(blank).lerp(hotC, pulse(u, a, a + 0.025, b - 0.02, b + 0.02)); });
  } };
}
// ---- the reset flamingo: two stones, 0 and 1; a reset puts it on 0 whichever it stood on, and the water steams
function flamingo() {
  const G = new THREE.Group(), PINK = '#ff6fa0', PINK2 = '#d94a80', LEG = '#e98aa0', PX = 0.34;
  const water = ball(G, '#1c3560', 1.0, 0.05, -0.02, 0.12, 1.15, 0.04, 0.85); water.userData.detached = true;
  const off = new THREE.Color('#566079'), on = new THREE.Color('#ffe45a');
  // two blocks in the water with the digit on the front face; the block it stands on lights up
  const dim = new THREE.Color('#e8ecf8'), ink = new THREE.Color('#3a2a10');
  const stones = [-1, 1].map((s) => { const sm = m('#566079').clone(), dm = m('#e8ecf8').clone(); bx(G, '#566079', 0.56, 0.43, 0.5, s * PX, 0.215, 0).material = sm;
    const d = grp(G, s * PX, 0.215, 0.27); d.userData.detached = true;
    if (s < 0) { const o = add(d, new THREE.TorusGeometry(0.1, 0.035, 8, 20), '#e8ecf8'); o.scale.set(0.85, 1.25, 1); o.material = dm; }
    else { rod(d, '#e8ecf8', [0.01, -0.15, 0], [0.01, 0.15, 0], 0.04).material = dm; rod(d, '#e8ecf8', [0.01, 0.15, 0], [-0.08, 0.07, 0], 0.035).material = dm; rod(d, '#e8ecf8', [-0.07, -0.15, 0], [0.09, -0.15, 0], 0.035).material = dm; }
    return { sm, dm }; });
  const F = grp(G, 0, 0.34, 0);
  // heat: wavy lines that climb out of the water and thin away
  const waves = [...Array(5)].map((_, i) => { const g = grp(G); g.userData.detached = true; tube(g, i % 2 ? '#ffc45a' : '#ff7a3a', [0, 1, 2, 3, 4, 5].map((k) => [(k % 2 ? 0.075 : -0.075), k * 0.11 - 0.28, 0]), 0.035); g.rotation.y = 0.55; return g; });
  // the reset button, with a round arrow on its front, and the hand that presses it
  const BTN = grp(G, -1.06, 0, 0.8); bx(BTN, '#8b93ab', 0.5, 0.36, 0.42, 0, 0.18, 0); const cap = add(BTN, new THREE.CylinderGeometry(0.17, 0.18, 0.18, 20), '#ff4d4d', 0, 0.43, 0);
  add(BTN, new THREE.TorusGeometry(0.1, 0.028, 6, 24, TAU * 0.75), INK, 0, 0.18, 0.225); add(BTN, new THREE.ConeGeometry(0.065, 0.1, 8), INK, 0.1, 0.175, 0.225).rotation.z = PI;
  const hand = glove(G);
  // steam: round white puffs that burst from the block as the bird lands on 0
  const puffs = [...Array(10)].map(() => { const o = ball(G, '#f6f1f4', 0.13, 0, 0, 0); o.userData.detached = true; return o; });
  const hot = new THREE.Color('#ff6a2a');
  const B = grp(F); ball(B, PINK, 0.34, 0, 1.12, 0, 1.3, 0.85, 0.85); for (const s of [-1, 1]) ball(B, PINK2, 0.24, -0.1, 1.15, s * 0.2, 1.5, 0.7, 0.45); rod(B, PINK2, [-0.36, 1.14, 0], [-0.66, 1.02, 0], 0.13, 0.01);
  const legs = [-1, 1].map((s) => ({ s, up: limb(F, LEG, 0.045), lo: limb(F, LEG, 0.04), knee: ball(F, LEG, 0.065, 0, 0, 0), foot: ball(F, PINK2, 0.1, 0, 0, 0, 1.6, 0.4, 1) }));
  const NS = 11, neck = [...Array(NS)].map((_, i) => limb(F, PINK, 0.085 - i * 0.003, 0.085 - (i + 1) * 0.003)), joints = [...Array(NS - 1)].map((_, i) => ball(F, PINK, 0.085 - (i + 1) * 0.003, 0, 0, 0));
  const H = grp(F); ball(H, PINK, 0.15, 0, 0, 0, 1.15, 1, 1); const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.05, s * 0.12); ball(e, PALE, 0.075, 0, 0, 0); ball(e, INK, 0.047, 0.04, 0.005, s * 0.038); return e; });
  rod(H, PALE, [0.1, -0.01, 0], [0.28, -0.06, 0], 0.07, 0.052); rod(H, INK, [0.27, -0.055, 0], [0.34, -0.2, 0], 0.055, 0.008);
  const bez = (a, b, c, d, t) => a.map((_, k) => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t ** 2 * c[k] + t ** 3 * d[k]);
  return { G, tick(u) {
    // it hops across to 1 by itself; a press sends it to 0; a second press, with it already on 0, makes it jump and land on 0 again
    const one = S(0.05, 0.14, u) * (1 - S(0.32, 0.41, u));
    const air = 0.2 * bump(u, 0.04, 0.15) + 0.3 * bump(u, 0.315, 0.415) + 0.32 * bump(u, 0.62, 0.72);
    const crouch = bump(u, 0.0, 0.055) + bump(u, 0.29, 0.325) + bump(u, 0.595, 0.63), land = bump(u, 0.14, 0.19) + bump(u, 0.41, 0.47) + bump(u, 0.715, 0.775);
    const fx = lerp(-PX, PX, one), by = -0.09 * (crouch + land) + air + 0.012 * sin(u * TAU * 7);
    B.position.set(fx, by, 0);
    legs.forEach((l) => { const stands = l.s > 0, hip = [fx + l.s * 0.07, 0.9 + by, l.s * 0.1];
      const foot = stands ? [fx + 0.04, 0.125 + air, 0.08] : [fx - 0.13, 0.55 + by, -0.2];
      const knee = stands ? [fx - 0.02 - 0.2 * (crouch + land) * 0.6, (hip[1] + foot[1]) / 2, 0.09] : [fx - 0.44, 0.74 + by, -0.22];
      l.up(hip, knee); l.lo(knee, foot); l.knee.position.set(...knee); l.foot.position.set(foot[0] + 0.07, foot[1], foot[2]); l.foot.rotation.z = stands ? 0 : -0.9; });
    const down = pulse(u, 0.42, 0.47, 0.54, 0.59) + pulse(u, 0.73, 0.78, 0.86, 0.92);
    const head = [fx + 0.72 + 0.06 * down, 1.86 + by - 0.3 * down + 0.025 * sin(u * TAU * 4), 0];
    const a = [fx + 0.3, 1.16 + by, 0], b = [fx + 0.95, 1.2 + by, 0], c = [fx + 0.2, 1.7 + by - 0.22 * down, 0];
    let prev = a; neck.forEach((n, i) => { const q = bez(a, b, c, head, (i + 1) / NS); n(prev, q); if (i < NS - 1) joints[i].position.set(...q); prev = q; });
    H.position.set(...head); H.rotation.z = -0.55 * down + 0.1 * sin(u * TAU * 3); H.rotation.y = -0.7 * (bump(u, 0.21, 0.31) + bump(u, 0.52, 0.61));
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.2, 0.55, 0.95) - 0.6 * min(1, land); });
    // the hand: waits above the button, comes down hard, lifts
    const press = pulse(u, 0.265, 0.31, 0.345, 0.39) + pulse(u, 0.555, 0.6, 0.635, 0.68), wind = bump(u, 0.23, 0.28) + bump(u, 0.52, 0.57);
    cap.position.y = 0.43 - 0.1 * press; hand.position.set(-1.06, lerp(1.0, 0.52 - 0.1, press) + 0.16 * wind + 0.025 * sin(u * TAU * 6) * (1 - press), 0.8);
    const flash = pulse(u, 0.4, 0.42, 0.48, 0.56) + pulse(u, 0.71, 0.73, 0.79, 0.87);
    stones.forEach((st, i) => { const k = i ? one : 1 - one; st.sm.color.copy(off).lerp(on, k); if (!i) st.sm.color.lerp(hot, flash); st.dm.color.copy(dim).lerp(ink, k); });
    puffs.forEach((o, i) => { let q = 0; for (const t0 of [0.41, 0.715]) { const v = (u - t0 - (i % 5) * 0.008) / 0.17; if (v > 0 && v < 1) q = v; }
      const side = i % 2 ? 1 : -1, row = floor(i / 2), out = 1 - (1 - q) ** 2; o.position.set(-PX + side * (0.26 + [0, 0.22, 0.06, 0.28, 0.16][row] * out + 0.12 * out) + 0.06 * sin(q * 9 + i), 0.3 + (0.18 + 0.15 * row) * out + 0.12 * q, 0.42 - 0.04 * row); const k = sin(PI * q) ** 0.6 * (0.8 + 0.7 * q); o.scale.setScalar(max(0.001, k)); o.visible = k > 0.2; });
  } };
}
sketch('tortoise-kernel-sched', tSched, 1.7, 1.05, 1, 10);
sketch('tortoise-firmware', tBrick, 1.68, 0.8, 0, 10);
sketch('tortoise-smram', tSmram, 1.45, 0.78, 0, 8);
sketch('tortoise-uarch', tUarch, 1.86, 0.66, 0, 9);
sketch('tortoise-cmos', tSnap, 1.64, 0.7, 0, 10);
sketch('salamander-litho', salamander, 1.8, 0.75, 0, 10);
sketch('firefly-litho', firefly, 1.55, 1.12, 0, 10);
sketch('coil-bandgap', coil, 1.45, 0.9, 0, 8);
sketch('jellyfish-landauer', jelly, 1.4, 0.92, 0, 8);
sketch('peacock-rtl', peacock, 1.35, 0.95, 0, 9);
sketch('mushroom-litho', mushroom, 1.62, 1.0, 0, 8);
sketch('flamingo-landauer', flamingo, 1.65, 1.2, 0, 9);

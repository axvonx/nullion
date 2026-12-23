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
// 1. kernel-sched: the priority-inheritance tortoise, seen from the side. A crowned bird bumps into a locked gate; the tortoise on the
// other side has the key and dawdles. The bird throws it the crown, it dashes and unlocks, the crown goes back and the bird runs through.
function tSched() {
  const O = new THREE.Group(), G = grp(O); G.rotation.y = -0.25; // cancels the camera's turn: a clean side view
  const GX = -0.45, K = 0.78, T0 = 1.38, T1 = 0.78, RED = '#e8563f';
  bx(G, '#3a4160', 3.9, 0.04, 0.9, 0, -0.022, 0).userData.detached = true;
  // the gate: a striped panel that slides up its post
  bx(G, '#566079', 0.14, 2.3, 0.12, GX, 1.15, -0.72); bx(G, '#566079', 0.14, 0.1, 0.5, GX, 2.28, -0.55);
  const gate = grp(G, GX, 0, 0); gate.userData.detached = true; for (let i = 0; i < 6; i++) bx(gate, i % 2 ? PALE : '#e0455f', 0.24, 0.18, 1.3, 0, 0.11 + i * 0.18, 0.08);
  // the padlock on the tortoise's side
  const lock = grp(G); lock.userData.detached = true; bx(lock, GOLD, 0.24, 0.24, 0.16, 0, 0, 0); ball(lock, INK, 0.04, 0, 0.02, 0.085, 1, 1, 0.3); bx(lock, INK, 0.03, 0.08, 0.02, 0, -0.035, 0.085);
  const loop = add(lock, new THREE.TorusGeometry(0.085, 0.028, 6, 16, PI), '#c8cede', -0.02, 0.12, 0);
  // the tortoise, facing left
  const B = grp(G); B.rotation.y = PI; B.scale.setScalar(K); const legs = gait(B, 0.36, 0.3, 0.32); const sh = dome(B, '#8a5a34', '#c9914e'); sh.position.y = 0.3;
  const neck = limb(B, SKIN, 0.12), H = face(B); ball(B, SKIN, 0.08, -0.66, 0.3, 0, 1.6, 0.8, 0.8);
  const key = grp(B); key.userData.detached = true; add(key, new THREE.TorusGeometry(0.11, 0.04, 6, 14), GOLD); rod(key, GOLD, [0.1, 0, 0], [0.46, 0, 0], 0.04); bx(key, GOLD, 0.06, 0.15, 0.07, 0.43, -0.08, 0); bx(key, GOLD, 0.06, 0.1, 0.07, 0.33, -0.06, 0);
  // the one in a hurry: a little red bird
  const R = grp(G), rb = grp(R); ball(rb, RED, 0.24, 0, 0.46, 0, 1.05, 1, 0.95); ball(rb, '#ffd1a8', 0.17, 0.09, 0.4, 0, 0.9, 1, 1); const eyes = [-1, 1].map((s) => { const e = grp(rb, 0.19, 0.55, s * 0.1); ball(e, PALE, 0.09, 0, 0, 0); ball(e, INK, 0.055, 0.065, 0, s * 0.015); ball(rb, '#b83a2c', 0.14, -0.08, 0.45, s * 0.21, 1.4, 0.8, 0.45); return e; });
  rod(rb, GOLD, [0.22, 0.47, 0], [0.42, 0.44, 0], 0.065, 0.005); rod(rb, '#b83a2c', [-0.2, 0.5, 0], [-0.45, 0.66, 0], 0.075, 0.01);
  const rlegs = [-1, 1].map((s) => ({ s, l: limb(R, '#d9a441', 0.035), f: ball(R, '#d9a441', 0.06, 0, 0, 0, 1.6, 0.5, 1) }));
  const crown = grp(G); crown.userData.detached = true; add(crown, new THREE.CylinderGeometry(0.19, 0.17, 0.11, 12, 1, true), GOLD); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(crown, GOLD, [0.18 * cos(a), 0.04, 0.18 * sin(a)], [0.21 * cos(a), 0.23, 0.21 * sin(a)], 0.048, 0.004); } ball(crown, '#8fd8ff', 0.05, 0, 0, 0.18);
  const bang = grp(G); bang.userData.detached = true; bx(bang, '#ffe45a', 0.11, 0.3, 0.08, 0, 0.09, 0); bx(bang, '#ffe45a', 0.11, 0.11, 0.08, 0, -0.18, 0);
  const streak = grp(G); streak.userData.detached = true; for (const [y, x] of [[0.14, 0], [0.34, 0.1], [0.54, -0.02]]) bx(streak, PALE, 0.26, 0.04, 0.02, x * 0.6, y, 0.3);
  const hit = grp(G, GX - 0.2, 0.62, 0.8); hit.userData.detached = true; for (const a of [-1, -0.33, 0.33, 1]) rod(hit, '#ffffff', [-0.1 * cos(a), 0.14 * sin(a), 0], [-0.3 * cos(a), 0.38 * sin(a), 0], 0.035);
  return { G: O, tick(t) {
    const u = min(1, t / 0.78), back = S(0.73, 0.85, t), relock = S(0.875, 0.93, t), retreat = S(0.935, 0.995, t); // then everyone goes back
    // the bird: runs into the gate twice, waits, throws, catches, runs through
    const BX = GX - 0.12 - 0.44, run = (a, b) => S(a, b, u);
    const charge = run(0.03, 0.07) - run(0.075, 0.12) + run(0.14, 0.18) - run(0.185, 0.23) + run(0.21, 0.24) * 0.5 - run(0.3, 0.34) * 0.5;
    const through = S(0.66, 0.8, u), rx = lerp(BX - 0.45, BX, charge) + (1.6 - (BX - 0.45)) * (through - back);
    const bonk = bump(u, 0.062, 0.105) + bump(u, 0.172, 0.215), joy = bump(u, 0.81, 0.845) + bump(u, 0.85, 0.885);
    const moving = max(bump(u, 0.02, 0.23), bump(u, 0.655, 0.81), bump(t, 0.725, 0.855));
    R.position.set(rx, 0.28 * joy + 0.05 * moving * sin(u * TAU * 40) ** 2, 0.55); R.rotation.y = -0.35 - (PI - 0.7) * (S(0.7, 0.735, t) - S(0.845, 0.88, t)); // turns round to walk back
    rb.scale.set(1 - 0.22 * bonk + 0.1 * moving, 1 + 0.12 * bonk - 0.12 * bump(u, 0.24, 0.29) - 0.05 * moving, 1); rb.rotation.z = 0.25 * bonk - 0.22 * moving * through * (1 - back);
    eyes.forEach((e) => { e.scale.y = 1 - 0.85 * max(min(1, bonk), blinkAt(u, 0.4, 0.89)); });
    rlegs.forEach(({ s, l, f }) => { const step = moving * 0.17 * sin(u * TAU * 22 + (s > 0 ? PI : 0)); l([0, 0.28, s * 0.09], [step, 0.03 + max(0, step) * 0.5, s * 0.11]); f.position.set(step + 0.04, 0.03 + max(0, step) * 0.5, s * 0.11); });
    // the tortoise: ambles, then with the crown on it dashes to the lock
    const dawdle = S(0.0, 0.32, u), dash = S(0.355, 0.43, u), tx = T0 - 0.06 * dawdle - (T0 - 0.06 - T1) * dash + (T0 - T1) * retreat, fast = bump(u, 0.35, 0.44);
    B.position.set(tx, 0, -0.18); B.rotation.z = -0.08 * fast; legs((T0 - tx) / K, 0.3, min(1, max(bump(u, 0.0, 0.32), fast, bump(t, 0.93, 1)) * 2));
    const nod = bump(u, 0.66, 0.75), hx = 0.78 + 0.08 * fast, hy = 0.5 + 0.015 * sin(t * TAU * 8) - 0.05 * nod; H.position.set(hx, hy, 0); neck([0.4, 0.42, 0], [hx - 0.04, hy, 0]); H.userData.blink(blinkAt(u, 0.12, 0.8));
    key.position.set(hx + 0.29, hy - 0.075, 0); key.rotation.x = PI * (S(0.435, 0.47, u) - relock);
    // the lock opens, drops off and stays on the floor; then the gate goes up
    const open = S(0.455, 0.48, u) - S(0.915, 0.935, t), fall = S(0.475, 0.52, u) - relock;
    lock.position.set(GX + 0.24 + 0.02 * fall, lerp(hy * K - 0.03, 0.12, fall * fall) + 0.04 * bump(u, 0.52, 0.55) * (1 - relock), -0.18 + 0.5 * fall); lock.rotation.z = -0.5 * fall; loop.position.y = 0.12 + 0.07 * open; loop.rotation.z = -0.7 * open;
    gate.position.y = 1.16 * (S(0.5, 0.58, u) - S(0.83, 0.875, t)) + 0.04 * bump(u, 0.58, 0.61);
    // the crown: thrown high over the gate, and back
    const give = S(0.25, 0.34, u), take = S(0.575, 0.66, u), k = give * (1 - take);
    const onBird = new THREE.Vector3(rx, R.position.y + 0.75, 0.55), onHead = new THREE.Vector3(tx - (hx - 0.02) * K, (hy + 0.21) * K, -0.18);
    crown.position.copy(onBird).lerp(onHead, k); crown.position.y += 1.2 * bump(u, 0.25, 0.34) + 0.12 * bump(u, 0.575, 0.66); crown.scale.setScalar(1 + 0.1 * k); crown.rotation.y = TAU * (give + take); // the crown goes high over the shut gate, low under the open one
    const b = S(0.065, 0.09, u) * (1 - S(0.25, 0.28, u)); bang.position.set(rx - 0.05, 1.38 + 0.05 * sin(u * TAU * 18), 0.55); bang.scale.setScalar(max(0.001, b)); bang.visible = b > 0.3;
    gate.position.x = GX + 0.05 * bonk * sin(u * TAU * 70); const h = min(1, bonk * 1.4); hit.scale.setScalar(max(0.001, h)); hit.visible = h > 0.25;
    streak.position.set(tx + 0.6, 0, -0.18); streak.scale.setScalar(max(0.001, fast)); streak.visible = fast > 0.25;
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
// 3. smram: the callout turtle reaches out of its room for a strawberry, sets off the alarm on the doorway and snaps back
function tSmram() {
  const O = new THREE.Group(), G = grp(O); G.rotation.y = -0.15;
  const DOOR = 0.3, floorOff = new THREE.Color('#5b5f86'), floorOn = new THREE.Color('#b8485a');
  const fm = m('#5b5f86').clone(); bx(G, '#5b5f86', 1.86, 0.05, 1.26, DOOR - 0.93, 0.015, -0.02).material = fm;
  bx(G, '#8b93ab', 1.86, 0.92, 0.1, DOOR - 0.93, 0.46, -0.68); bx(G, '#8b93ab', 0.1, 0.92, 1.36, DOOR - 1.9, 0.46, -0.05);
  for (let i = 0; i < 5; i++) bx(G, '#6a7290', 0.34, 0.03, 0.03, DOOR - 1.65 + i * 0.36, i % 2 ? 0.62 : 0.34, -0.62);
  bx(G, '#8b93ab', 0.1, 0.22, 0.18, DOOR, 0.11, -0.54); bx(G, '#8b93ab', 0.1, 0.22, 0.14, DOOR, 0.11, 0.54);
  for (const z of [-0.42, 0.42]) bx(G, '#c8cede', 0.14, 1.12, 0.12, DOOR, 0.56, z); bx(G, '#c8cede', 0.18, 0.14, 0.96, DOOR, 1.16, 0);
  for (let i = 0; i < 8; i++) bx(G, i % 2 ? INK : '#ffd21f', 0.13, 0.03, 0.09, DOOR + 0.04, 0.035, -0.315 + i * 0.09);
  const lamp = grp(G, DOOR, 1.23, 0), am = m('#6a2430').clone(); add(lamp, new THREE.SphereGeometry(0.17, 16, 10, 0, TAU, 0, PI / 2), '#6a2430').material = am; bx(lamp, '#566079', 0.4, 0.05, 0.4, 0, 0, 0);
  const rays = grp(lamp, 0, 0.07, 0); rays.userData.detached = true; rays.rotation.y = 0.7; for (let i = 0; i < 5; i++) { const a = 0.2 + i * (PI - 0.4) / 4; rod(rays, '#ff5a4d', [0.24 * cos(a), 0.24 * sin(a), 0], [0.46 * cos(a), 0.46 * sin(a), 0], 0.035); }
  // the treat: a strawberry on a plate
  add(G, new THREE.CylinderGeometry(0.3, 0.24, 0.05, 20), PALE, 1.52, 0.03, 0);
  const berry = grp(G, 1.52, 0.06, 0); add(berry, new THREE.ConeGeometry(0.21, 0.3, 14), '#ee3b46', 0, 0.15, 0).rotation.z = PI; ball(berry, '#ee3b46', 0.21, 0, 0.3, 0, 1, 0.75, 1);
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ball(berry, '#4fb04a', 0.09, 0.1 * cos(a), 0.46, 0.1 * sin(a), 1.3, 0.35, 0.7).rotation.y = -a; } rod(berry, '#4fb04a', [0, 0.45, 0], [0.04, 0.58, 0], 0.025);
  for (const [a, y] of [[0.2, 0.24], [1.1, 0.33], [-0.7, 0.31], [0.8, 0.18], [1.9, 0.24], [-0.1, 0.36]]) { const r = y > 0.28 ? 0.2 : 0.21 * y / 0.3 + 0.01; ball(berry, '#ffe9a0', 0.022, r * sin(a), y, r * cos(a)); }
  const B = grp(G), legs = gait(B, 0.32, 0.26, 0.34); const sh = dome(B, '#3d5a80', '#98c1d9', 0.48); sh.position.y = 0.32;
  const neck = limb(B, SKIN, 0.11), H = face(B), tongue = ball(H, '#ff7a9c', 0.07, 0.24, -0.1, 0, 1.5, 0.45, 1); tongue.userData.detached = true;
  const bang = grp(G, DOOR - 0.62, 1.25, 0.2); bang.userData.detached = true; bang.rotation.y = 0.7; bx(bang, GOLD, 0.11, 0.3, 0.08, 0, 0.1, 0); bx(bang, GOLD, 0.11, 0.11, 0.08, 0, -0.18, 0);
  const walkAt = (u) => S(0.02, 0.18, u) * (1 - S(0.86, 0.99, u));
  return { G: O, tick(u) {
    const w = walkAt(u), mv = min(1, Math.abs(walkAt(u + 0.004) - walkAt(u - 0.004)) * 70);
    const out = S(0.2, 0.46, u), snap = S(0.57, 0.62, u), tuck = pulse(u, 0.58, 0.64, 0.76, 0.88), dip = bump(u, 0.17, 0.23), reach = out * (1 - snap);
    B.position.x = -0.92 + 0.5 * w - 0.14 * pulse(u, 0.58, 0.63, 0.82, 0.9); B.position.y = -0.04 * tuck + 0.008 * sin(u * TAU * 9);
    legs(B.position.x + 0.92, 0.2, max(mv, bump(u, 0.58, 0.63)));
    const len = 0.7 + 0.76 * reach - 0.1 * dip - 0.55 * tuck + 0.04 * bump(u, 0.9, 0.96), y = 0.5 + 0.1 * bump(u, 0.12, 0.24) + 0.04 * reach + 0.012 * sin(u * TAU * 11) - 0.03 * tuck;
    const shiver = pulse(u, 0.47, 0.49, 0.56, 0.58) * sin(u * TAU * 80);
    H.position.set(len, y + 0.02 * shiver, 0); H.scale.setScalar(1 - 0.15 * tuck + 0.18 * pulse(u, 0.46, 0.49, 0.56, 0.6)); neck([0.15, 0.44, 0], [len - 0.08, y, 0]);
    H.userData.blink(max(blinkAt(u, 0.1, 0.93), pulse(u, 0.62, 0.66, 0.74, 0.78)));
    const lick = pulse(u, 0.3, 0.38, 0.45, 0.47); tongue.scale.set(max(0.001, 1.5 * lick), 0.45 * lick + 0.001, lick + 0.001); tongue.position.x = 0.2 + 0.08 * lick + 0.02 * sin(u * TAU * 30);
    const alarm = pulse(u, 0.455, 0.475, 0.78, 0.82), flash = alarm * (0.5 + 0.5 * cos((u - 0.47) * TAU * 16));
    am.color.set('#6a2430').lerp(new THREE.Color('#ff3b30'), alarm * (0.6 + 0.4 * flash)); fm.color.copy(floorOff).lerp(floorOn, flash);
    rays.scale.setScalar(max(0.001, alarm * (0.8 + 0.3 * flash))); rays.visible = alarm > 0.3; lamp.scale.setScalar(1 + 0.2 * alarm * flash);
    const k = pulse(u, 0.47, 0.5, 0.72, 0.78) * (1 + 0.25 * bump(u, 0.48, 0.54)); bang.scale.setScalar(max(0.001, k)); bang.visible = k > 0.3;
  } };
}
// 4. uarch: the two-headed sea turtle. One head naps while the other has all four flippers, then they swap
function tUarch() {
  const O = new THREE.Group(), G = grp(O); G.rotation.y = -0.85; G.position.x = -0.12; // seen mostly from the front, so the two heads stand left and right
  const B = grp(G); const sh = dome(B, '#2f8f83', '#8fe0c8', 0.46); sh.scale.set(1, 0.85, 1.05); ball(B, '#e8d99a', 0.42, 0, -0.02, 0, 1.15, 0.22, 0.9);
  const HUE = ['#ff9a3d', '#c56bff'], skinC = new THREE.Color(SKIN), napC = new THREE.Color('#7d8f86');
  const heads = [-1, 1].map((s, i) => { const n = grp(B, 0.34, 0.08, s * 0.26); n.rotation.order = 'YZX'; rod(n, SKIN, [0, 0, 0], [0.42, 0.12, 0], 0.11); const h = face(n, 1.2); h.position.set(0.56, 0.18, 0);
    add(h, new THREE.SphereGeometry(0.19, 14, 8, 0, TAU, 0, PI / 2), HUE[i], -0.04, 0.13, 0).scale.set(1.2, 0.85, 1.05); ball(h, HUE[i], 0.06, -0.04, 0.31, 0);
    const skins = []; h.traverse((o) => { if (o.isMesh && ['#' + skinC.getHexString(), SKIN2].includes('#' + o.material.color.getHexString())) { o.material = o.material.clone(); skins.push({ m: o.material, base: o.material.color.clone() }); } });
    const nm = m(SKIN).clone(); n.children[0].material = nm; skins.push({ m: nm, base: skinC.clone() });
    const bub = ball(h, '#cdefff', 0.11, 0.36, -0.06, 0); bub.userData.detached = true;
    return { n, h, s, skins, bub }; });
  const fm = m(SKIN).clone();
  const fl = [[0.2, -1], [0.2, 1], [-0.36, -1], [-0.36, 1]].map(([x, s]) => { const g = grp(B, x, -0.02, s * 0.34); ball(g, SKIN, x > 0 ? 0.37 : 0.26, x > 0 ? -0.04 : -0.1, 0, s * (x > 0 ? 0.42 : 0.26), 0.55, 0.22, 1.35).material = fm; return { g, s, x }; });
  const fish = HUE.map((c) => { const f = grp(G); f.userData.detached = true; ball(f, c, 0.15, 0, 0, 0, 1.3, 0.95, 0.7); add(f, new THREE.ConeGeometry(0.13, 0.17, 3), c, 0.25, 0, 0).rotation.z = PI / 2; ball(f, PALE, 0.045, -0.1, 0.04, 0.09); ball(f, INK, 0.026, -0.115, 0.04, 0.125); ball(f, PALE, 0.045, -0.1, 0.04, -0.09); ball(f, INK, 0.026, -0.115, 0.04, -0.125); return f; });
  const v = new THREE.Vector3();
  return { G: O, tick(u) {
    const wake = [u < 0.5 ? S(0, 0.07, u) : 1 - S(0.49, 0.56, u), S(0.49, 0.56, u) * (1 - S(0.955, 1, u))];
    const go = [pulse(u, 0.1, 0.3, 0.38, 0.49), pulse(u, 0.6, 0.8, 0.88, 0.99)];
    const turn = go[0] - go[1], row = bump(u, 0.07, 0.34) + bump(u, 0.57, 0.84) + 0.6 * (bump(u, 0.37, 0.5) + bump(u, 0.87, 1.0));
    B.position.set(-0.15 + 0.2 * (go[0] + go[1]), 0.6 + 0.04 * sin(u * TAU * 4) + 0.05 * sin(u * TAU * 18) * min(1, row), -0.3 * turn); B.rotation.set(0.16 * turn, 0.42 * turn, 0.05 * sin(u * TAU * 8));
    heads.forEach((h, i) => { const w = wake[i], nap = 1 - w, eat = i ? 0.8 : 0.3, chomp = bump(u, eat - 0.05, eat + 0.02), chew = bump(u, eat + 0.02, eat + 0.14) * sin((u - eat) * TAU * 30);
      h.n.rotation.y = -h.s * lerp(0.92, 0.72, w); h.n.rotation.z = -0.42 * nap + 0.24 * w + 0.12 * chomp + 0.07 * chew; h.h.userData.blink(max(min(1, nap * 1.25), blinkAt(u, i ? 0.66 : 0.18)));
      h.skins.forEach((k) => k.m.color.copy(k.base).lerp(napC, 0.75 * nap));
      const z = nap * (0.55 + 0.45 * sin(u * TAU * 8 + i)); h.bub.scale.setScalar(max(0.001, z * 1.2)); h.bub.visible = z > 0.2; });
    fm.color.copy(skinC).lerp(new THREE.Color(HUE[0]), wake[0]).lerp(new THREE.Color(HUE[1]), wake[1]);
    fl.forEach((f) => { const power = min(1, row), a = u * TAU * 18 - (f.x > 0 ? 0 : 1.3); f.g.rotation.x = f.s * (0.12 + 0.75 * power * sin(a)); f.g.rotation.y = f.s * 0.45 * power * cos(a); });
    G.updateMatrixWorld(true);
    fish.forEach((f, i) => { const s = i ? 1 : -1, eat = i ? 0.8 : 0.3; G.worldToLocal(heads[i].h.localToWorld(v.set(0.36, -0.07, 0)));
      const come = S(eat - 0.09, eat, u), k = (1 - S(eat + 0.005, eat + 0.05, u)) + S(eat + 0.14, eat + 0.19, u);
      const regrown = u > eat + 0.1 ? 1 : 0, home = [0.9 + 0.03 * sin(u * TAU * 6 + i), 1.16 + 0.06 * sin(u * TAU * 8 + i * 2), s * 1.36], c = come * (1 - regrown);
      f.position.set(lerp(home[0], v.x + 0.06, c), lerp(home[1], v.y, c), lerp(home[2], v.z, c)); f.rotation.y = -s * PI / 2 + 0.85 + 0.2 * sin(u * TAU * 16 + i); f.scale.setScalar(max(0.001, min(1, k))); f.visible = k > 0.12; });
  } };
}
// 5. cmos: the latch-up snapper bites a live cable and cannot let go until the little one throws the switch
function tSnap() {
  const G = new THREE.Group(), X0 = -0.75, BITE = [X0 + 0.82 + 0.49, 0.36, 0], BOX = 1.72;
  // the wooden block the loose end lies on, and the power box with its bulb and lever
  bx(G, '#8a6a44', 0.2, 0.3, 0.34, BITE[0] + 0.03, 0.15, 0).userData.detached = true;
  bx(G, '#8b93ab', 0.46, 0.92, 0.6, BOX, 0.46, 0); bx(G, '#566079', 0.54, 0.08, 0.68, BOX, 0.96, 0); rod(G, '#566079', [BOX - 0.22, 0.55, 0], [BOX - 0.3, 0.55, 0], 0.1);
  for (const [y, r] of [[1.02, 0.12], [1.08, 0.105], [1.14, 0.12]]) add(G, new THREE.CylinderGeometry(r, r, 0.05, 14), '#8b93ab', BOX, y, 0);
  const lamp = grp(G, BOX, 1.4, 0); const bulb = ball(lamp, '#ffe45a', 0.19, 0, 0.04, 0); add(lamp, new THREE.CylinderGeometry(0.15, 0.095, 0.16, 14), '#ffe45a', 0, -0.14, 0).material = bulb.material;
  const wire = grp(lamp, 0, 0, 0); wire.rotation.y = 0.55; wire.userData.detached = true; for (const [a, b] of [[[-0.07, -0.14, 0.2], [-0.07, 0.03, 0.2]], [[-0.07, 0.03, 0.2], [0, -0.04, 0.2]], [[0, -0.04, 0.2], [0.07, 0.03, 0.2]], [[0.07, 0.03, 0.2], [0.07, -0.14, 0.2]]]) rod(wire, '#8a5a10', a, b, 0.018);
  const rays = grp(lamp); rays.userData.detached = true; rays.rotation.y = 0.55; for (const a of [0.45, PI / 2, PI - 0.45]) rod(rays, '#ffe45a', [0.29 * cos(a), 0.04 + 0.29 * sin(a), 0], [0.43 * cos(a), 0.04 + 0.43 * sin(a), 0], 0.028);
  const lever = limb(G, '#3a3f55', 0.05), knob = ball(G, '#ff4d4d', 0.11, 0, 0, 0); ball(G, '#3a3f55', 0.09, BOX, 0.6, 0.31);
  // the snapper
  const B = grp(G), legs = gait(B, 0.36, 0.34, 0.3); const sh = dome(B, '#4d5a32', '#7d8a4a', 0.52); sh.position.y = 0.29; for (const [x, y] of [[0.3, 0.7], [0, 0.78], [-0.3, 0.71]]) for (const z of [-0.2, 0.2]) rod(B, '#b9b37a', [x, y, z], [x - 0.08, y + 0.2, z * 1.2], 0.09, 0.005);
  const tail = [0, 1, 2, 3, 4].map((i) => { const g = grp(B, -0.64 - i * 0.12, 0.33 - i * 0.043, 0); ball(g, SKIN2, 0.11 - i * 0.012, 0, 0, 0); rod(g, '#b9b37a', [0, 0.05, 0], [-0.04, 0.19 - i * 0.025, 0], 0.035, 0.003); return g; });
  const neck = limb(B, SKIN, 0.13), H = face(B, 1.35); const K = 1 / 1.35; // the cable sits at (0.49, -0.155) from the head
  for (const z of [-0.09, 0.09]) { rod(H, '#d9c46a', [0.22 * K, 0.0, z], [0.5 * K, -0.035 * K, z], 0.055 * K); rod(H, '#d9c46a', [0.51 * K, -0.025 * K, z], [0.56 * K, -0.2 * K, z], 0.048 * K, 0.006); }
  const jaw = grp(H, 0.06 * K, -0.2 * K, 0); bx(jaw, SKIN2, 0.44 * K, 0.1 * K, 0.3 * K, 0.22 * K, -0.07 * K, 0); ball(jaw, SKIN2, 0.08 * K, 0, -0.03, 0, 1, 1, 1.5);
  // the cable: from the box to its loose end
  const CN = 12, seg = [], cable = [...Array(CN)].map(() => { const set = limb(G, '#3a3f55', 0.06); seg.push(G.children[G.children.length - 1]); return set; }), joint = [...Array(CN + 1)].map(() => ball(G, '#3a3f55', 0.06, 0, 0, 0)), plug = add(G, new THREE.CylinderGeometry(0.075, 0.075, 0.13, 10), '#d9a441'); plug.rotation.z = PI / 2; for (const o of [plug, ...joint.slice(-4)]) o.userData.detached = true; // the jaws take the loose end and later drop it
  const sparks = [...Array(5)].map((_, i) => { const g = grp(G); g.userData.detached = true; g.rotation.y = 0.55; const c = i % 2 ? '#ffffff' : '#ffe45a'; for (const [a, b] of [[[0, 0, 0], [0.07, 0.11, 0]], [[0.07, 0.11, 0], [-0.01, 0.14, 0]], [[-0.01, 0.14, 0], [0.07, 0.27, 0]]]) rod(g, c, a, b, 0.028); return g; });
  // the little one, in a hard hat
  const T = grp(G), t = grp(T); t.scale.setScalar(0.46); t.rotation.y = PI / 2; const tlegs = gait(t, 0.34, 0.28, 0.32); const tsh = dome(t, '#8a5a34', '#c9914e'); tsh.position.y = 0.3; const tneck = limb(t, SKIN, 0.12), tH = face(t, 1.3);
  add(tH, new THREE.SphereGeometry(0.2, 14, 8, 0, TAU, 0, PI / 2), '#ffb81f', -0.02, 0.14, 0); add(tH, new THREE.CylinderGeometry(0.25, 0.25, 0.035, 16), '#ffb81f', -0.02, 0.15, 0);
  // every colour can sink into the dark when the power is cut
  const skins = []; G.traverse((o) => { if (!o.isMesh) return; o.material = o.material.clone(); skins.push({ m: o.material, base: o.material.color.clone() }); });
  const night = new THREE.Color('#10111c'), cold = new THREE.Color('#3a3f55'), hot = [cold, new THREE.Color('#d8452a'), new THREE.Color('#ff8a2a'), new THREE.Color('#ffe86a')], lampOff = new THREE.Color('#565b70'), lampOn = new THREE.Color('#ffe45a');
  const own = (o) => skins.find((k) => k.m === o.material);
  return { G, tick(u) {
    const lunge = S(0.07, 0.115, u), snapShut = S(0.115, 0.135, u), open = S(0.04, 0.09, u) * (1 - snapShut) + pulse(u, 0.71, 0.74, 0.8, 0.84);
    const tug = bump(u, 0.22, 0.37) + bump(u, 0.39, 0.54), held = pulse(u, 0.12, 0.135, 0.71, 0.735), away = S(0.74, 0.79, u) * (1 - S(0.88, 0.95, u));
    const shake = held * S(0.2, 0.3, u) * (1 - S(0.63, 0.66, u)), j = sin(u * TAU * 83);
    B.position.set(X0 - 0.32 * tug - 0.2 * away + 0.015 * j * shake, 0.006 * sin(u * TAU * 12), 0); B.rotation.x = 0.05 * sin(u * TAU * 71) * shake; B.rotation.z = 0.09 * tug;
    legs(B.position.x - X0, 0.3, min(1, 3 * (bump(u, 0.22, 0.37) + bump(u, 0.39, 0.54) + bump(u, 0.74, 0.79) + bump(u, 0.88, 0.95))));
    const before = 1 - lunge, hx = 0.82 - 0.2 * before * S(0.02, 0.07, u), hy = 0.515 + 0.16 * bump(u, 0.02, 0.1) + 0.08 * tug;
    H.position.set(hx, hy, 0); neck([0.4, 0.45, 0], [hx - 0.06, hy, 0]); jaw.rotation.z = -0.7 * open; H.userData.blink(max(blinkAt(u, 0.97), 0.9 * min(1, tug * 1.6), pulse(u, 0.64, 0.68, 0.8, 0.86)));
    // cable end: in the mouth while held, else on the block
    G.updateMatrixWorld(true); const bite = H.localToWorld(new THREE.Vector3(0.49 * K, -0.155 * K, 0));
    const E = [lerp(BITE[0], bite.x, held), lerp(BITE[1], bite.y, held), lerp(0, bite.z, held)], P0 = [BOX - 0.3, 0.55, 0], sag = 0.24 * (1 - min(1, tug * 1.4)) * (1 - 0.3 * shake) + 0.01;
    const pt = (q) => { const a = 1 - q, c1 = [P0[0] - 0.2, P0[1] - sag, 0], c2 = [E[0] + 0.2, E[1] - sag * 0.7, E[2]]; return P0.map((v, k) => a ** 3 * v + 3 * a * a * q * c1[k] + 3 * a * q * q * c2[k] + q ** 3 * E[k]); };
    const power = 1 - S(0.625, 0.65, u) + S(0.865, 0.885, u), dark = S(0.63, 0.67, u) * (1 - S(0.865, 0.895, u));
    const heatAt = (q) => S(0, 1, (u - 0.14 - q * 0.14) / 0.16) * power * (u < 0.64 ? 1 : 0);
    let prev = pt(0);
    for (let i = 0; i <= CN; i++) { const q = i / CN, p = pt(q), h = heatAt(q) * 3 * (0.85 + 0.15 * sin(u * TAU * 40 - i * 1.4)), n = min(2, floor(h)); const col = hot[n].clone().lerp(hot[n + 1], h - n); own(joint[i]).base.copy(col); if (i) own(seg[i - 1]).base.copy(col); joint[i].position.set(...p); joint[i].scale.setScalar(1 + 0.3 * h / 3); if (i) { cable[i - 1](prev, p); } prev = p; }
    plug.position.set(E[0] + 0.02, E[1], E[2]);
    const zap = S(0.25, 0.34, u) * (1 - S(0.615, 0.64, u)); sparks.forEach((s, i) => { const a = i * TAU / 5 + 0.4 + 0.5 * sin(u * TAU * 9 + i), k = zap * (0.65 + 0.35 * sin(u * TAU * 37 + i * 2.2)); s.position.set(bite.x + 0.12 * cos(a), bite.y + 0.14 * sin(a), 0.3); s.rotation.z = a - PI / 2; s.scale.setScalar(max(0.001, k * 1.25)); s.visible = k > 0.25; });
    // the switch: thrown down by the little one, pushed back up by it
    const off = S(0.585, 0.64, u) * (1 - S(0.845, 0.885, u)), ang = lerp(0.62, 2.12, off), kn = [BOX, 0.6 + 0.44 * cos(ang), 0.3 + 0.44 * sin(ang)]; lever([BOX, 0.6, 0.31], kn); knob.position.set(...kn);
    const grab = pulse(u, 0.52, 0.585, 0.64, 0.69) + pulse(u, 0.8, 0.845, 0.885, 0.93), mouth = [BOX, 0.23, 0.74], at = [kn[0], kn[1] - 0.02, kn[2] + 0.06];
    const hop = bump(u, 0.52, 0.585) + bump(u, 0.64, 0.69) + bump(u, 0.8, 0.845) + bump(u, 0.885, 0.93);
    T.position.set(lerp(0.42, at[0] - mouth[0], grab) + BOX, lerp(0, at[1] - mouth[1], grab) + 0.14 * hop, 1.18 + lerp(0, at[2] - mouth[2], grab));
    tlegs(0, 0.2, 0); tH.position.set(0.78, 0.5 + 0.02 * sin(u * TAU * 14), 0); tneck([0.4, 0.42, 0], [0.72, 0.5, 0]); tH.userData.blink(blinkAt(u, 0.1, 0.44, 0.76));
    tail.forEach((p, i) => { p.position.z = 0.012 * i * sin(u * TAU * 5 - i * 0.7); });
    rays.scale.setScalar(max(0.001, power)); rays.visible = power > 0.4;
    skins.forEach((k) => k.m.color.copy(k.base).lerp(night, 0.68 * dark));
    own(bulb).m.color.copy(lampOn).lerp(lampOff, 1 - power);
  } };
}
// ---- salamander on the lattice: ions rain down and knock the blocks crooked; it walks across and they settle flat behind it
function salamander() {
  const G = new THREE.Group(), W = grp(G); W.rotation.x = 0.34;
  const L = 1.12, RR = 0.33, TOP = 0.25, COLS = [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75], ROWS = [-0.34, 0, 0.34];
  const dull = new THREE.Color('#4d3a80'), neat = new THREE.Color('#9d86e8'), ember = new THREE.Color('#ff8a2a'), tOff = new THREE.Color('#6d58a8'), tOn = new THREE.Color('#e4dbff'), tHot = new THREE.Color('#ffe27a');
  for (const x of [-L - 0.06, L + 0.06]) { add(W, new THREE.CylinderGeometry(0.5, 0.54, TOP, 24), '#566079', x, TOP / 2, 0).scale.set(0.82, 1, 1.02); }
  const cells = COLS.flatMap((x, i) => ROWS.map((z, j) => { const g = grp(W, x, TOP / 2, z); g.userData.detached = true; const a = m('#4d3a80').clone(), b = m('#6d58a8').clone(); bx(g, '#4d3a80', 0.27, TOP, 0.31, 0, 0, 0).material = a; bx(g, '#6d58a8', 0.22, 0.03, 0.26, 0, TOP / 2 + 0.01, 0).material = b; return { g, a, b, x, z, i, j, k: (i * 5 + j * 3) % 7 }; }));
  // ions: bright pellets with a short streak, one shower for each block
  const ions = cells.map(() => { const g = grp(W); g.userData.detached = true; ball(g, '#7ff0ff', 0.095, 0, 0, 0); rod(g, '#7ff0ff', [0, 0, 0], [0, 0.42, 0], 0.055, 0.004); return g; });
  const K = '#17151f', Y = '#ffcf24', B = grp(W), N = 12, SP = 0.108;
  const seg = [...Array(N)].map((_, i) => { const g = grp(B), r = i < 6 ? 0.165 - Math.abs(i - 2) * 0.007 : 0.145 - (i - 5) * 0.015; ball(g, K, r, 0, 0, 0, 1.1, 0.85, 1); if (i % 3 !== 2) ball(g, Y, r * 0.62, 0, r * 0.55, (i % 2 ? 1 : -1) * r * 0.45, 1.3, 0.55, 1); return g; });
  const H = grp(B); ball(H, K, 0.2, 0, 0, 0, 1.25, 0.8, 1.05); const eyes = [-1, 1].map((s) => { ball(H, Y, 0.09, -0.08, 0.1, s * 0.13, 1.4, 0.6, 0.8); const e = grp(H, 0.09, 0.13, s * 0.13); ball(e, PALE, 0.095, 0, 0, 0); ball(e, INK, 0.058, 0.055, 0.02, s * 0.033); return e; });
  const legs = [[2, 1, 0.5], [2, -1, 0], [7, 1, 0.25], [7, -1, 0.75]].map(([i, s, off]) => ({ i, s, off, up: limb(B, K, 0.065), lo: limb(B, K, 0.052, 0.042), foot: ball(B, Y, 0.065, 0, 0, 0, 1.4, 0.6, 1) }));
  const HALF = 2 * L + PI * RR, LAP = 2 * HALF, WAVE = TAU * 12 / LAP, STRIDE = LAP / 22; // whole waves and strides to a lap, so the loop joins
  // the walk is a racetrack: across, round the end stone, and back. Returns [x, z, headingX, headingZ]
  const path = (s) => { let t = ((s % LAP) + LAP) % LAP; const d = t >= HALF ? -1 : 1; if (d < 0) t -= HALF;
    const a = (t - 2 * L) / RR, p = t < 2 * L ? [-L + t, RR, 1, 0] : [L + RR * sin(a), RR * cos(a), cos(a), -sin(a)]; return p.map((v) => v * d); };
  const hitAt = (c, d) => 0.125 + (d > 0 ? c.i : 5 - c.i) * 0.017 + [0, 0.025, 0.01][c.j];
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, p = frac(u * 2), d = half ? -1 : 1, went = HALF * S(0.27, 0.98, p), s = HALF * half + went;
    const surf = [];
    cells.forEach((c, n) => {
      const at = (d > 0 ? c.x + L : L - c.x) - 0.12, hit = hitAt(c, d), knocked = S(hit, hit + 0.045, p), mend = S(at, at + 0.22, went), mm = max(mend, 1 - knocked), mess = 1 - mm;
      const hot = S(at, at + 0.12, went) * (1 - S(at + 0.35, at + 0.9, went)), jump = bump(p, hit, hit + 0.07), h = mess * (0.015 + 0.02 * c.k);
      c.g.position.set(c.x + mess * 0.03 * sin(c.k * 4), TOP / 2 + h - mess * 0.04 + 0.22 * jump, c.z + mess * 0.025 * cos(c.k * 3)); c.g.rotation.set(mess * 0.46 * sin(c.k * 2.1 + 1), mess * 0.5 * cos(c.k * 1.7), mess * 0.46 * sin(c.k * 1.3 + 2)); c.g.scale.setScalar(1 - 0.14 * mess);
      c.a.color.copy(dull).lerp(neat, mm).lerp(ember, hot); c.b.color.copy(tOff).lerp(tOn, mm).lerp(tHot, hot);
      surf.push([c.x, TOP + mess * (0.02 * c.k)]);
      const q = min(1, max(0, (p - hit + 0.11) / 0.118)), k = S(0, 0.2, q) * (1 - S(hit + 0.008, hit + 0.022, p)), ion = ions[n]; ion.position.set(c.x, lerp(1.55, 0.34, q), c.z); ion.scale.setScalar(max(0.001, k)); ion.visible = k > 0.2; });
    const ground = (x) => { const i = Math.round((x - COLS[0]) / 0.3); return i >= 0 && i < 6 ? surf[i * 3 + 1][1] : TOP; };
    const walking = min(1, bump(p, 0.27, 0.98) * 3), flinch = pulse(p, 0.05, 0.1, 0.22, 0.28);
    const pos = (i) => path(s - i * SP);
    seg.forEach((g, i) => { const [x, z, hx, hz] = pos(i), w = 0.06 * sin(s * WAVE - i * 0.6) * min(1, i / 2); g.position.set(x - hz * w, 0.52 - max(0, i - 7) * 0.028 + 0.008 * sin(u * TAU * 12 - i * 0.5) - 0.03 * flinch, z + hx * w); g.rotation.y = Math.atan2(-hz, hx); });
    { const [x, z, hx, hz] = path(s + 0.15); H.position.set(x, 0.575 - 0.05 * flinch + 0.1 * bump(p, 0.9, 1.0), z); H.rotation.y = Math.atan2(-hz, hx) + 0.25 * sin(s * WAVE + 0.8); H.rotation.z = 0.3 * pulse(p, 0.02, 0.08, 0.22, 0.28); }
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.2, 0.48, 0.72) - 0.55 * flinch; });
    legs.forEach((l) => { const [x, z, hx, hz] = pos(l.i), duty = 0.75, stride = STRIDE, A = stride * duty / 2, q = frac(s / stride + l.off); let dx, ly = 0; if (q < duty) dx = A * (1 - 2 * q / duty); else { const w = (q - duty) / (1 - duty); dx = A * (2 * S(0, 1, w) - 1); ly = 0.1 * sin(PI * w) * walking; }
      const [fx, fz, gx, gz] = path(s - l.i * SP + dx + 0.06), foot = [fx - gz * l.s * 0.27, ground(fx) + 0.05 + ly, fz + gx * l.s * 0.27], y = seg[l.i].position.y;
      const hip = [x - hz * l.s * 0.08, y - 0.02, z + hx * l.s * 0.08], knee = [(hip[0] + foot[0]) / 2 - hz * l.s * 0.07, y + 0.01, (hip[2] + foot[2]) / 2 + hx * l.s * 0.07];
      l.up(hip, knee); l.lo(knee, foot); l.foot.position.set(...foot); l.foot.rotation.y = Math.atan2(-gz, gx); });
  } };
}
// ---- the safelight firefly: its yellow lamp leaves the print alone; a blue lamp burns it
function lampBug(p, lamp, core, body, collar, angry) {
  const F = grp(p); F.scale.setScalar(0.7);
  ball(F, body, 0.24, 0, 0, 0, 1.15, 1, 1); ball(F, collar, 0.17, 0.18, 0.08, 0); const H = grp(F, 0.34, 0.1, 0); ball(H, body, 0.16, 0, 0, 0); const eyes = [], ant = [];
  for (const s of [-1, 1]) { const e = grp(H, 0.07, 0.05, s * 0.12); ball(e, PALE, 0.11, 0, 0, 0); ball(e, INK, 0.065, 0.08, 0, s * 0.03); eyes.push(e); if (angry) rod(H, PALE, [0.17, 0.22, s * 0.03], [0.14, 0.15, s * 0.21], 0.025); const a = grp(H, 0, 0.1, s * 0.05); tube(a, body, [[0, 0, 0], [0.1, 0.24, s * 0.05], [0.26, 0.3, s * 0.11]], 0.022); ant.push(a); }
  const tail = grp(F, -0.34, -0.06, 0); ball(tail, lamp, 0.27, 0, 0, 0, 1.15, 1, 1); ball(tail, core, 0.17, -0.1, -0.04, 0.12);
  const wings = [-1, 1].map((s) => { const w = grp(F, -0.02, 0.21, s * 0.08); ball(w, '#cfe6ff', 0.3, -0.16, 0.03, s * 0.22, 1.25, 0.1, 0.65).rotation.y = s * 0.6; return { w, s }; });
  const legs = []; for (const s of [-1, 1]) for (const x of [-0.08, 0.14]) legs.push({ s, x, up: limb(F, body, 0.03) });
  // pos in world units; down 0..1 puts the feet on floorAt(worldZ)
  return (u, pos, tilt, down, floorAt, blink, turn = 0) => {
    F.position.set(...pos); F.rotation.set(0, turn, tilt);
    const fold = down * down; wings.forEach(({ w, s }) => { w.rotation.x = -s * lerp(0.45 + 0.6 * sin(u * TAU * 34), 0.1, fold); w.rotation.y = -s * 0.4 * fold; });
    ant.forEach((a, i) => { a.rotation.z = 0.12 * sin(u * TAU * 9 + i * 2); });
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blink; });
    legs.forEach((l) => { const wz = pos[2] + l.s * 0.2 * 0.7, y = lerp(-0.3, floorAt ? (floorAt(wz) + 0.025 - pos[1]) / 0.7 : -0.3, down); l.up([l.x, -0.14, l.s * 0.12], [l.x + 0.07, y, l.s * 0.2]); });
    tail.scale.setScalar(1 + 0.08 * (0.5 + 0.5 * sin(u * TAU * 12)));
  };
}
// a cone of light from a lamp down onto the plate, pale and see-through so the print shows in it; k 0..1 reaches it out from the lamp
function cone(p, c, tx, ty) { const o = add(p, new THREE.CylinderGeometry(0.08, 0.4, 1, 20, 1, true), c); o.material = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.54, depthWrite: false }); o.userData.detached = true;
  const up = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), d = new THREE.Vector3();
  return (src, k) => { a.set(...src); d.set(tx, ty, 0).sub(a); const len = d.length() * max(0.02, k); d.normalize(); o.position.copy(a).addScaledVector(d, len / 2); o.quaternion.setFromUnitVectors(up, d.negate()); o.scale.set(0.3 + 0.7 * k, len, (0.3 + 0.7 * k) * 0.85); o.visible = k > 0.06; }; }
// both flies do exactly the same thing over two identical prints; only the yellow lamp leaves its print as it was
function firefly() {
  const G = new THREE.Group(), TILT = 0.42, XA = -0.72, XB = 0.66, CY = 0.36;
  const clean = new THREE.Color('#4a3f8c'), mint = new THREE.Color('#7dffd0'), char = new THREE.Color('#24161a'), burnt = new THREE.Color('#8a4a24');
  const plates = [XA, XB].map((x, i) => {
    bx(G, '#566079', 0.16, CY, 0.16, x, CY / 2, 0);
    const T = grp(G, x, CY, 0); T.rotation.x = TILT; const P = grp(T); P.userData.detached = true;
    // two printed sides, so turning it over brings up a fresh one
    const faces = [1, -1].map((side) => { const base = m('#4a3f8c').clone(), ink = m('#7dffd0').clone(); bx(P, '#4a3f8c', 1.04, 0.045, 0.9, 0, side * 0.0225, 0).material = base;
      const bits = [[-0.28, 0, 0.14, 0.56], [0.02, -0.21, 0.34, 0.14], [0.02, 0.21, 0.34, 0.14], [0.3, 0, 0.14, 0.56], [0.02, 0, 0.14, 0.14]].map(([px, pz, w, d]) => { const o = bx(P, '#7dffd0', w, 0.02, d, px, side * 0.055, pz); o.material = ink; return o; });
      return { base, ink, bits }; });
    return { P, faces };
  });
  const topA = (wz) => CY + 0.07 * cos(TILT) - (wz - 0.07 * sin(TILT)) / cos(TILT) * sin(TILT);
  const yellow = lampBug(G, '#ffd21f', '#fff6a8', '#3a2b38', '#d95640', false), blue = lampBug(G, '#3f8cff', '#cdefff', '#232a4d', '#6a4fd0', false);
  const cones = [cone(G, '#fff0a0', XA, CY + 0.1), cone(G, '#9fceff', XB, CY + 0.1)];
  const smoke = [...Array(6)].map(() => { const o = ball(G, '#a49eb0', 0.13, 0, 0, 0); o.userData.detached = true; return o; });
  const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  return { G, tick(t) {
    const u = t;
    [[yellow, XA, 0.03], [blue, XB, 0.43]].forEach(([bug, X, t0], i) => {
      const come = S(t0, t0 + 0.08, u), sit = pulse(u, t0 + 0.19, t0 + 0.25, t0 + 0.31, t0 + 0.36), home = S(t0 + 0.33, t0 + 0.4, u);
      let p = mix([X + 0.24, 1.72, 0], [X + 0.24, 1.3, 0], come); p = mix(p, [X + 0.1, topA(0) + 0.245, 0], sit); p = mix(p, [X + 0.24, 1.72, 0], home);
      p[1] += 0.035 * sin(t * TAU * 9 + i * 2) * (1 - sit);
      bug(t, p, 0.14 * pulse(u, t0 + 0.07, t0 + 0.11, t0 + 0.17, t0 + 0.2), sit, topA, max(blinkAt(u, t0 + 0.27, 0.86), 0.5 * pulse(u, t0 + 0.26, t0 + 0.28, t0 + 0.29, t0 + 0.31)));
      cones[i]([p[0] - 0.24, p[1] - 0.1, p[2]], pulse(u, t0 + 0.08, t0 + 0.12, t0 + 0.2, t0 + 0.25));
    });
    const b = S(0.55, 0.67, u), f = plates[1].faces[0];
    f.base.color.copy(clean).lerp(char, b); f.ink.color.copy(mint).lerp(burnt, S(0.54, 0.63, u));
    f.bits.forEach((o, n) => { o.rotation.y = b * [0.5, -0.35, 0.4, -0.55, 0.8][n]; o.scale.set(1 - b * [0.1, 0.45, 0.2, 0.3, -0.6][n], 1, 1 - b * [0.3, -0.5, -0.6, 0.45, -0.6][n]); });
    const on = S(0.56, 0.6, u) * (1 - S(0.84, 0.885, u)); smoke.forEach((o, i) => { const q = frac(u * 7 + i / 6); o.position.set(XB - 0.34 + i * 0.13 + 0.07 * sin(q * 6 + i), 0.5 + 0.75 * q, -0.32 - 0.08 * (i % 2)); const k = on * sin(PI * q) ** 0.7; o.scale.setScalar(max(0.001, k)); o.visible = k > 0.2; });
    const flip = S(0.895, 0.975, u); plates[1].P.rotation.x = PI * flip; plates[1].P.position.y = 0.42 * sin(PI * flip);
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
// ---- the noise jelly
function jelly() {
  const G = new THREE.Group();
  // a campfire: two crossed logs, tongues of flame and heat climbing off it
  const fire = grp(G, -1.2, 0, 0); fire.userData.detached = true; for (const [yaw, y] of [[0.5, 0.09], [-0.6, 0.17], [1.7, 0.11]]) { const l = rod(fire, '#8a5a34', [-0.42 * cos(yaw), y, -0.42 * sin(yaw)], [0.42 * cos(yaw), y, 0.42 * sin(yaw)], 0.09); l.userData.detached = true; }
  const flames = [['#ff5a2a', 0, 0, 0.3, 1.1], ['#ff8a2a', -0.22, 0.08, 0.19, 0.75], ['#ff8a2a', 0.22, -0.05, 0.19, 0.82], ['#ffd23a', 0.02, 0.2, 0.17, 0.66], ['#fff2a0', 0.0, 0.34, 0.09, 0.34]].map(([col, x, z, r, h], i) => { const f = grp(fire, x, 0.18, z); add(f, new THREE.ConeGeometry(r, h, 10), col, 0, h / 2 + r * 0.35, 0); ball(f, col, r, 0, r * 0.45, 0, 1, 0.8, 1); return { f, i }; });
  const heat = [...Array(3)].map((_, i) => { const g = grp(G); g.userData.detached = true; tube(g, '#ffa04a', [0, 1, 2, 3, 4].map((k) => [k % 2 ? 0.07 : -0.07, k * 0.12 - 0.24, 0]), 0.03); g.rotation.y = 0.55; return g; });
  // tremble marks either side of the jelly, bigger the hotter it is
  const marks = [-1, 1].flatMap((s) => [0, 1].map((n) => { const g = grp(G); g.userData.detached = true; g.rotation.y = 0.55; const arc = add(g, new THREE.TorusGeometry(0.56 + n * 0.17, 0.032, 6, 14, 0.95), PALE); arc.rotation.z = (s < 0 ? PI : 0) - 0.475; return { g, s, n }; }));
  const J = grp(G), c = '#8fd8ff', c2 = '#c7a6ff';
  const bell = grp(J); add(bell, new THREE.SphereGeometry(0.42, 20, 12, 0, TAU, 0, PI * 0.55), c); ball(bell, c2, 0.36, 0, -0.04, 0, 1, 0.3, 1); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ball(bell, c2, 0.085, 0.405 * cos(a), -0.066, 0.405 * sin(a)); }
  const eyes = [-1, 1].map((s) => { const e = grp(bell, 0.34, 0.12, s * 0.16 + 0.1); ball(e, PALE, 0.11, 0, 0, 0); ball(e, INK, 0.066, 0.09, 0, s * 0.01 + 0.03); return e; });
  const chain = (col, n, r) => [...Array(n)].map((_, j) => limb(J, col, r * (1 - j / (n + 3)), r * (1 - (j + 1) / (n + 3))));
  const arms = [...Array(4)].map((_, i) => ({ a: i / 4 * TAU + 0.8, r: 0.1, L: 0.13, s: chain(i % 2 ? c : c2, 6, 0.075), i })), thin = [...Array(7)].map((_, i) => ({ a: i / 7 * TAU + 0.2, r: 0.36, L: 0.12, s: chain(i % 2 ? c2 : c, 7, 0.028), i: i + 2 }));
  return { G, tick(u) {
    // calm far out, drifts in to the fire, rattles there, drifts out and settles
    const near = S(0.2, 0.42, u) * (1 - S(0.66, 0.86, u)), x = lerp(0.72, -0.08, near), a = u * TAU * 5, pl = sin(a + 0.55 * sin(a));
    const jit = 0.006 + 0.13 * near * near, jx = jit * sin(u * TAU * 61), jy = 0.7 * jit * sin(u * TAU * 47 + 1);
    J.position.set(x + jx, 1.02 + 0.1 * sin(a - 1.1) * (1 - near) + jy, 0.012 * sin(u * TAU * 3)); J.rotation.z = 0.06 * sin(u * TAU) + 0.26 * near * sin(u * TAU * 37);
    bell.scale.set(1 - 0.14 * pl, 1 + 0.2 * pl, 1 - 0.14 * pl); eyes.forEach((e) => { e.scale.y = (1 - 0.88 * blinkAt(u, 0.08, 0.95)) * (0.5 + 0.8 * near); e.scale.x = e.scale.z = 1 + 0.3 * near; });
    for (const t of [...arms, ...thin]) { let prev = [t.r * (1 - 0.14 * pl) * cos(t.a), -0.07, t.r * (1 - 0.14 * pl) * sin(t.a)]; t.s.forEach((seg, j) => {
      const k = j + 1, lag = sin(u * TAU * 5 - k * 0.6 + t.i * 0.4), w = 0.014 * k * lag * (1 - near) + near * 0.1 * (k % 2 ? 1 : -1) * sin(u * TAU * 53 + t.i), drag = 0.004 * k * k * (S(0.2, 0.3, u) * (1 - S(0.34, 0.46, u)) - S(0.66, 0.74, u) * (1 - S(0.8, 0.9, u)));
      const q = [(t.r + 0.012 * k) * cos(t.a) + w * 0.8 + drag, -0.07 - k * t.L, (t.r + 0.012 * k) * sin(t.a) + w * 0.5]; seg(prev, q); prev = q; }); }
    flames.forEach(({ f, i }) => { f.scale.set(1 - 0.08 * sin(u * TAU * 17 + i * 2), 1 + 0.2 * sin(u * TAU * 23 + i * 1.9) + 0.1 * sin(u * TAU * 41 + i), 1); f.rotation.z = 0.12 * sin(u * TAU * 13 + i * 2.6); });
    heat.forEach((h, i) => { const q = frac(u * 6 + i / 3); h.position.set(-1.46 + i * 0.27 + 0.04 * sin(q * 8), 1.35 + 0.65 * q, 0); h.scale.setScalar(max(0.001, sin(PI * q))); });
    marks.forEach(({ g, s, n }) => { const k = S(0.1 + n * 0.3, 0.55 + n * 0.3, near) * (0.85 + 0.2 * sin(u * TAU * 43 + s + n * 2)); g.position.set(J.position.x + s * 0.02, J.position.y - 0.12, J.position.z); g.scale.setScalar(max(0.001, k)); g.visible = k > 0.25; });
  } };
}
// ---- the fan-out peacock: the more it has to drive, the slower it goes
function peacock() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = -0.6;
  const blue = '#2f6fe0', teal = '#24b89a'; const body = grp(R); ball(body, blue, 0.27, 0, 0.52, 0, 1.3, 1, 0.9); for (const s of [-1, 1]) { ball(body, '#b9a98a', 0.17, -0.1, 0.55, s * 0.18, 1.4, 0.75, 0.55); for (const x of [-0.18, -0.08, 0.02]) ball(body, '#4a3d33', 0.035, x, 0.54, s * 0.27, 0.6, 2, 0.6); }
  const legs = [-1, 1].map((s) => { bx(R, '#d9a441', 0.18, 0.04, 0.09, 0.09, 0.02, s * 0.13); return { s, l: limb(R, '#d9a441', 0.035) }; });
  const N = grp(body, 0.24, 0.6, 0); const neck = limb(N, blue, 0.11, 0.075), H = grp(N); ball(H, blue, 0.14, 0, 0, 0); const eyes = [-1, 1].map((s) => { const e = grp(H, 0.07, 0.035, s * 0.1); ball(e, PALE, 0.075, 0, 0, 0); ball(e, INK, 0.047, 0.05, 0, s * 0.025); return e; }); rod(H, '#f4c542', [0.1, -0.03, 0], [0.27, -0.08, 0], 0.05, 0.005);
  const crest = grp(H, 0, 0.1, 0); for (const a of [-0.3, 0.15, 0.6]) { const e = [-0.2 * sin(a), 0.17 * cos(a), 0]; rod(crest, teal, [0, 0, 0], e, 0.015); ball(crest, '#f4c542', 0.04, ...e); }
  // the train: each feather is a broad blade with an eye at its tip, lying back along the ground until it is raised
  const order = [0, -1, 1, -2, 2, -3, 3, -4, 4], F = order.map((k, i) => { const g = grp(body, -0.28 - Math.abs(k) * 0.008, 0.58, k * 0.014); rod(g, teal, [0, 0, 0], [0, 0.8, 0], 0.025); ball(g, teal, 0.075, 0, 0.5, 0, 0.3, 4.2, 1); ball(g, '#1e9c6a', 0.15, 0.01, 0.86, 0, 0.45, 1.4, 1); ball(g, '#f4c542', 0.095, 0.055, 0.89, 0, 0.45, 1.2, 1); ball(g, '#2a3fb0', 0.055, 0.09, 0.89, 0);
    const halo = add(g, new THREE.TorusGeometry(0.15, 0.022, 5, 18), '#ffe45a', 0.07, 0.89, 0); halo.rotation.y = PI / 2; g.rotation.order = 'YXZ'; return { g, k, i, halo }; });
  // three stopwatches in a row, one per try: each fills with red while its try rises, and stays filled
  const red = new THREE.Color('#e0455f'), pale = new THREE.Color(PALE), dull = new THREE.Color('#7b8098');
  const clocks = [-0.7, 0, 0.7].map((x) => { const clock = grp(G, x * cos(0.55), 2.16, -x * sin(0.55)); clock.userData.detached = true; clock.rotation.y = 0.55;
    const rim = add(clock, new THREE.CylinderGeometry(0.28, 0.28, 0.05, 28), '#8b93ab'); rim.rotation.x = PI / 2; const dm = m(PALE).clone(), dial = add(clock, new THREE.CylinderGeometry(0.235, 0.235, 0.06, 28), PALE); dial.rotation.x = PI / 2; dial.material = dm; bx(clock, '#8b93ab', 0.09, 0.09, 0.05, 0, 0.31, 0);
    const wedges = [...Array(12)].map((_, i) => { const wm = m(PALE).clone(); add(clock, new THREE.CircleGeometry(0.22, 6, PI / 2 - (i + 1) * TAU / 12, TAU / 12), PALE, 0, 0, 0.033).material = wm; return wm; });
    const hand = grp(clock, 0, 0, 0.045); bx(hand, INK, 0.035, 0.21, 0.012, 0, 0.095, 0); ball(clock, INK, 0.04, 0, 0, 0.045);
    return { clock, dm, wedges, hand }; });
  const drops = [...Array(6)].map(() => { const d = grp(G); d.userData.detached = true; ball(d, '#7fd4ff', 0.06, 0, 0, 0, 0.8, 1.15, 0.8); add(d, new THREE.ConeGeometry(0.045, 0.09, 8), '#7fd4ff', 0, 0.085, 0); return d; });
  // start of try, feathers (all rise together), time they take to come up, when they fall, the watch's reading in twelfths
  const tries = [[0.06, 1, 0.03, 0.19, 1], [0.28, 3, 0.11, 0.48, 4], [0.57, 9, 0.24, 0.91, 11]];
  const v = new THREE.Vector3();
  return { G, tick(u) {
    let strain = 0, dip = 0;
    tries.forEach(([a, c, rise], n) => { dip += bump(u, a - 0.035, a + 0.02); if (n) strain += pulse(u, a, a + 0.05, a + rise + 0.02, a + rise + 0.07) * (c === 9 ? 1 : 0.3); });
    F.forEach((f) => { let l = 0, shine = 0;
      tries.forEach(([a, c, rise, fall]) => { if (f.i >= c) return; l += S(a, a + rise, u) * (1 - S(fall, fall + 0.05, u)) + 0.08 * bump(u, a + rise, a + rise + 0.035); shine += pulse(u, a + rise - 0.01, a + rise + 0.015, fall - 0.01, fall + 0.01); });
      f.g.rotation.x = f.k * lerp(0.085, 0.34, min(1.05, l)); f.g.rotation.z = lerp(1.93 - Math.abs(f.k) * 0.025, 0.15, l) + 0.018 * sin(u * TAU * 9 - f.i * 0.5) + 0.035 * strain * sin(u * TAU * 90 + f.i); f.g.scale.set(1, lerp(1.08, 0.98, min(1, l)), 1); f.g.rotation.y = lerp(1.0, 0, min(1, l));
      f.halo.scale.setScalar(max(0.001, shine * (1 + 0.4 * sin(PI * min(1, shine))))); f.halo.visible = shine > 0.3; });
    body.position.y = -0.04 * dip - 0.07 * strain + 0.008 * sin(u * TAU * 9); body.position.x = 0.03 * sin(u * TAU * 75) * strain; body.rotation.z = 0.08 * strain;
    legs.forEach(({ s, l }) => l([0.02 + body.position.x, 0.37 + body.position.y, s * 0.12], [0.04, 0.03, s * 0.13]));
    const nx = 0.14 + 0.12 * strain + 0.08 * dip, ny = 0.34 - 0.07 * strain - 0.09 * dip + 0.015 * sin(u * TAU * 7); neck([0, 0, 0], [nx, ny, 0]); H.position.set(nx + 0.03, ny + 0.07, 0); crest.rotation.z = 0.2 * sin(u * TAU * 11) * (0.2 + strain + dip);
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.14, 0.53, 0.99) - 0.75 * S(0.3, 1, strain); });
    R.position.x = 0.12;
    const clear = 1 - S(0.955, 0.99, u);
    clocks.forEach((c, n) => { const [a, , rise, , full] = tries[n], t = full * S(a, a + rise, u) * clear, run = pulse(u, a - 0.02, a, a + rise, a + rise + 0.05);
      c.wedges.forEach((wm, i) => wm.color.copy(pale).lerp(red, min(1, max(0, t - i)))); c.hand.rotation.z = -t * TAU / 12;
      c.clock.scale.setScalar(1 + 0.14 * run + 0.14 * bump(u, a + rise, a + rise + 0.045)); });
    G.updateMatrixWorld(true); H.localToWorld(v.set(0, 0.12, 0));
    drops.forEach((d, i) => { const t0 = 0.62 + i * 0.045, q = min(1, max(0, (u - t0) / 0.09)), side = i % 2 ? 1 : -0.35; d.position.set(v.x + side * (0.14 + 0.3 * q), v.y + 0.1 + 0.45 * q - 0.75 * q * q, v.z + 0.1); d.rotation.z = -side * (0.6 + q * 1.4); const z = sin(PI * q) ** 0.5; d.scale.setScalar(max(0.001, z * 1.15)); d.visible = z > 0.3; });
  } };
}
// ---- the step-and-repeat mushroom: hops along a row of blank squares, presses, and leaves the same print on each
function mushroom() {
  const G = new THREE.Group(), D = 0.76, TILT = 0.42, TOP = 0.285, X = [-2, -1, 0, 1, 2].map((i) => i * D);
  const blank = new THREE.Color('#3d2f73'), hot = new THREE.Color('#8f7ae0'), mint = new THREE.Color('#7dffd0');
  const tiles = X.map((x, i) => { const end = i === 0 || i === 4; const g = grp(G, x, 0.24, 0); g.rotation.x = TILT; const sm = m('#3d2f73').clone(); const slab = bx(g, end ? '#566079' : '#3d2f73', end ? 0.56 : 0.7, 0.08, end ? 0.6 : 0.82, 0, 0, 0); if (!end) slab.material = sm;
    if (end) return null;
    const im = m('#7dffd0').clone(), print = grp(g, 0, 0.047, 0); print.userData.detached = true;
    // the print is a picture of the mushroom: a half-round cap with three spots, and a stalk
    const cap = add(print, new THREE.CircleGeometry(0.27, 20, 0, PI), '#7dffd0', 0, 0, -0.01); cap.rotation.x = -PI / 2; cap.material = im;
    bx(print, '#7dffd0', 0.2, 0.012, 0.25, 0, 0, 0.14).material = im;
    for (const [px, pz] of [[-0.12, -0.09], [0.03, -0.18], [0.14, -0.07]]) bx(print, '#3d2f73', 0.07, 0.014, 0.07, px, 0.006, pz);
    return { sm, im, print }; });
  const M = grp(G); const B = grp(M), STEM = '#f3ead2';
  const stem = grp(B, 0, 0.16, 0); add(stem, new THREE.CylinderGeometry(0.2, 0.26, 0.56, 16), STEM, 0, 0.28, 0); ball(stem, STEM, 0.26, 0, 0.03, 0, 1, 0.45, 1); const collar = add(stem, new THREE.TorusGeometry(0.22, 0.045, 6, 20), '#d9cba8', 0, 0.52, 0); collar.rotation.x = PI / 2;
  const eyes = [-1, 1].map((s) => { const e = grp(stem, 0.19, 0.34, s * 0.11); ball(e, PALE, 0.11, 0, 0, 0); ball(e, INK, 0.07, 0.08, 0, s * 0.02); return e; }); ball(stem, '#e98a8a', 0.045, 0.21, 0.2, 0.17); rod(stem, INK, [0.245, 0.19, -0.05], [0.245, 0.19, 0.05], 0.012);
  const cap = grp(B, 0, 0.72, 0); add(cap, new THREE.SphereGeometry(0.56, 22, 10, 0, TAU, 0, PI / 2), '#e0453a').scale.set(1, 0.66, 1); ball(cap, '#f0d9b8', 0.55, 0, 0.005, 0, 1, 0.1, 1);
  for (const [a, t] of [[0, 0], [0.3, 0.75], [1.5, 0.95], [2.6, 0.7], [3.7, 1.0], [4.9, 0.7], [5.6, 1.15], [1.0, 1.2]]) ball(cap, '#fff6e6', 0.085, 0.555 * sin(t) * cos(a), 0.37 * cos(t), 0.555 * sin(t) * sin(a), 1, 0.55, 1);
  const feet = [-1, 1].map((s) => ({ s, l: limb(B, STEM, 0.08), pad: ball(B, '#d9cba8', 0.1, 0, 0, 0, 1.4, 0.6, 1) }));
  M.scale.setScalar(0.64);
  const HOPS = [[0.07, 0.17], [0.27, 0.37], [0.47, 0.57], [0.67, 0.76]], BACK = [0.86, 0.96], LAND = [0.17, 0.37, 0.57];
  return { G, tick(u) {
    let x = X[0], up = 0, high = 0, crouch = 0, land = 0;
    HOPS.forEach(([a, b]) => { x += D * S(a, b, u); up += bump(u, a, b); crouch += bump(u, a - 0.045, a + 0.01); land += bump(u, b - 0.012, b + 0.03); });
    const [a, b] = BACK, back = S(a, b, u); x = lerp(x, X[0], back); high = u > a && u < b ? sin(PI * (u - a) / (b - a)) : 0; crouch += bump(u, a - 0.045, a + 0.01); land += bump(u, b - 0.012, b + 0.035);
    const press = LAND.reduce((k, t) => k + bump(u, t + 0.015, t + 0.09), 0), sq = 0.16 * crouch + 0.2 * land + 0.34 * press;
    M.position.set(x, TOP + 0.34 * up + 0.95 * high, 0); M.rotation.y = -PI * 0.78 * pulse(u, 0.76, 0.8, 0.9, 0.98);
    B.rotation.z = -0.12 * up * cos(u * TAU * 5) * 0.5; const nod = bump(u, 0.8, 0.83) + bump(u, 0.83, 0.86);
    const h = 1 - sq + 0.14 * min(1, up + high) - 0.1 * nod + 0.015 * sin(u * TAU * 8); stem.scale.set(1 + sq * 0.5, h, 1 + sq * 0.5);
    cap.position.y = 0.16 + 0.56 * h; cap.scale.set(1 + sq * 0.3, 1 - sq * 0.4, 1 + sq * 0.3); cap.rotation.z = 0.05 * sin(u * TAU * 4 - 0.8) - 0.12 * nod;
    feet.forEach((f) => { const air = min(1, up + high), y = 0.06 + 0.07 * air; f.l([0, 0.2, f.s * 0.13], [0.04, y, f.s * 0.2]); f.pad.position.set(0.08, y, f.s * 0.2); });
    eyes.forEach((e) => { e.scale.y = 1 - 0.88 * blinkAt(u, 0.03, 0.65, 0.985) - 0.75 * min(1, press); });
    tiles.forEach((t, i) => { if (!t) return; const at = LAND[i - 1], k = S(at, at + 0.06, u), gone = S(0.87, 0.95, u);
      t.print.scale.set(max(0.001, k * (1 - gone)) * (1 + 0.14 * bump(u, 0.8, 0.86)), 1, max(0.001, k * (1 - gone))); t.print.visible = k * (1 - gone) > 0.2;
      t.sm.color.copy(blank).lerp(hot, bump(u, at, at + 0.11)); });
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
sketch('tortoise-smram', tSmram, 1.45, 0.65, 0, 8);
sketch('tortoise-uarch', tUarch, 1.55, 0.62, 0, 9);
sketch('tortoise-cmos', tSnap, 1.64, 0.7, 0, 10);
sketch('salamander-litho', salamander, 1.48, 0.55, 0, 10);
sketch('firefly-litho', firefly, 1.5, 1.05, 0, 10);
sketch('coil-bandgap', coil, 1.45, 0.9, 0, 8);
sketch('jellyfish-landauer', jelly, 1.35, 0.9, 0, 8);
sketch('peacock-rtl', peacock, 1.55, 1.1, 0, 9);
sketch('mushroom-litho', mushroom, 1.42, 0.62, 0, 8);
sketch('flamingo-landauer', flamingo, 1.65, 1.2, 0, 9);

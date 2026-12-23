// Set b7: living objects and places for SMRAM, ring -3 and the two MINIX layers. Each stage is turned so that local x is screen right and z is toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** a bendy limb: rods with ball joints, moved every picture */
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const bez = (a, b, c, t) => [0, 1, 2].map((i) => (1 - t) ** 2 * a[i] + 2 * (1 - t) * t * b[i] + t * t * c[i]);
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => bez(a, b, c, i / n));
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o, c) => { o.material = o.material.clone(); if (c) o.material.color.set(c); return o; };
const A_ = new THREE.Color(), B_ = new THREE.Color();
const tint = (o, a, b, k) => o.material.color.copy(A_.set(a)).lerp(B_.set(b), k);
const torus = (p, c, r, t, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(r, t, 8, 28), c, x, y, z);
const cone = (p, c, r0, r1, h, x = 0, y = 0, z = 0) => add(p, new THREE.CylinderGeometry(r1, r0, h, 16), c, x, y, z);
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.6); const pu = ball(e, INK, r * 0.48, 0, 0, r * 0.55, 1, 1, 0.6); return { e, look(dx, dy) { pu.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.55); } }; };
/** a gloved hand that reaches in from outside; tip = where the fingers are */
function outsider(p, c = '#9aa6d6') { const g = grp(p); g.userData.detached = true; const arm = link(g, c, 0.07), h = grp(g); ball(h, c, 0.12, 0, 0, 0, 1.2, 1, 0.8); const f = []; for (const k of [-1, 0, 1]) f.push(rod(h, c, [0.06, k * 0.06, 0], [0.24, k * 0.09, 0], 0.035)); return { g, h, set(from, tip, a = 0, s = 1) { h.position.set(...tip); h.rotation.z = a; const end = [tip[0] - cos(a) * 0.1 * s, tip[1] - sin(a) * 0.1 * s, tip[2]]; place(arm, L3(end, from, max(0.001, s)), end); arm.scale.x = arm.scale.z = max(0.01, s); h.scale.setScalar(max(0.01, s)); g.visible = s > 0.02; } }; }

// ================= SMRAM
sketch('shutting-tap-smram', () => {
  const { G, R } = stage(); const BR = '#d9a441', BR2 = '#9a6a24', ST = '#8d8f9c';
  const slab = grp(R); slab.userData.detached = true; bx(slab, ST, 0.95, 0.2, 0.7, 0.62, 0.1, 0); for (let i = 0; i < 3; i++) for (let k = 0; k < 5 - i; k++) bx(slab, INK, 0.11, 0.025, 0.05, 0.3 + k * 0.16 + i * 0.05, 0.21, -0.18 + i * 0.18);
  const T = grp(R, -0.42, 0, 0);
  const feet = [-0.22, 0.22].map((x) => { const f = grp(T, x, 0, 0); cone(f, BR2, 0.2, 0.15, 0.1, 0, 0.05, 0); return f; });
  const hip = grp(T), legL = link(T, BR, 0.085), legR = link(T, BR, 0.085); ball(hip, BR2, 0.17, 0, 0, 0);
  const body = grp(hip); rod(body, BR, [0, 0, 0], [0, 0.72, 0], 0.13); rod(body, BR2, [0, 0.18, 0], [0, 0.26, 0], 0.17); ball(body, BR, 0.17, 0, 0.74, 0);
  const spout = [[0, 0.74, 0], [0.34, 0.92, 0], [0.72, 0.86, 0], [0.9, 0.66, 0], [0.92, 0.5, 0]]; tube(body, BR, spout, 0.11); rod(body, BR2, [0.92, 0.55, 0], [0.92, 0.45, 0], 0.14);
  const dial = grp(body, 0.02, 0.5, 0.17); torus(dial, BR2, 0.19, 0.045); const dg = eye(dial, 0, 0, 0, 0.17); dg.e.scale.z = 0.8;
  const stem = link(body, BR2, 0.06), wheel = grp(body, 0, 1.18, 0.06); torus(wheel, '#c0462f', 0.36, 0.065); for (let i = 0; i < 4; i++) rod(wheel, '#c0462f', [0, 0, 0], [cos(i * TAU / 4) * 0.36, sin(i * TAU / 4) * 0.36, 0], 0.04); ball(wheel, BR, 0.1, 0, 0, 0.02); ball(wheel, PALE, 0.075, 0.36, 0, 0.03);
  const drop = ball(body, '#8fe3ff', 0.17, 0.92, 0.38, 0);
  const hand = outsider(R);
  const whirl = [0, 1].map((i) => { const g = grp(R); g.userData.detached = true; const a = add(g, new THREE.TorusGeometry(0.52, 0.035, 8, 20, 1.5), PALE); a.rotation.z = i * Math.PI + 0.5; return g; });
  return { G, tick(u) {
    const come = S(0.1, 0.27, u), turn = S(0.29, 0.46, u), flung = S(0.52, 0.6, u), leave = S(0.56, 0.72, u);
    const fright = env(u, 0.42, 0.5, 0.54, 0.58), shut = S(0.5, 0.63, u), peer = env(u, 0.66, 0.74, 0.8, 0.87), shiver = env(u, 0.8, 0.83, 0.87, 0.91);
    const hop = bump(u, 0.5, 0.6), br = wave(u, 4);
    const hy = 0.45 + 0.012 * br - 0.1 * fright + 0.26 * hop - 0.08 * bump(u, 0.6, 0.66);
    hip.position.set(0.03 * shiver * wave(u, 60), hy, 0);
    body.rotation.z = 0.04 * wave(u, 2) + 0.3 * fright - 0.2 * bump(u, 0.52, 0.66) - 0.36 * peer;
    place(legL, [-0.22, 0.08 + 0.1 * hop, 0], [-0.08, hy, 0]); place(legR, [0.22, 0.08 + 0.1 * hop, 0], [0.08, hy, 0]); feet[0].position.y = feet[1].position.y = 0.1 * hop;
    wheel.rotation.z = -2.4 * turn + (2.4 + TAU) * S(0.5, 0.66, u) + 0.05 * wave(u, 3) * (1 - turn);
    wheel.position.y = 1.18 + 0.12 * turn * (1 - shut); place(stem, [0, 0.8, 0], [0, wheel.position.y, 0.04]);
    const d = S(0.36, 0.52, u) * (1 - S(0.54, 0.62, u)); drop.scale.set(max(0.01, d), max(0.01, d * 1.35), max(0.01, d)); drop.position.y = 0.45 - 0.18 * d + 0.006 * wave(u, 20) * d;
    const lx = L(wave(u, 2), 0, S(0.1, 0.2, u)), a = env(u, 0.14, 0.22, 0.38, 0.42), b = env(u, 0.39, 0.43, 0.5, 0.55);
    dg.look(L(lx, -0.8, a) + 0.9 * b - 0.1 * a * b + 0.7 * peer, 0.9 * a - 0.5 * b - 0.9 * peer); dg.e.scale.y = blink(u, 7, 0.06, 0.93); dial.scale.setScalar(1 + 0.35 * fright);
    const wx = -0.42, wy = wheel.position.y + hy;
    const spin = env(u, 0.49, 0.53, 0.63, 0.68); whirl.forEach((g) => { g.position.set(wx, wy + 0.02, 0.2); g.scale.setScalar(max(0.01, spin)); g.rotation.z = TAU * 2.5 * S(0.49, 0.68, u); g.visible = spin > 0.03; });
    const rest = [-1.2, 1.85, 0.2], grip = [wx - 0.42, wy + 0.08, 0.14];
    const circ = [wx + cos(2.95 - 1.5 * turn) * 0.42, wy + sin(2.95 - 1.5 * turn) * 0.34, 0.16];
    let tip = L3(rest, u < 0.29 ? grip : circ, come); tip = L3(tip, [-1.1, 2.15, 0.2], flung); tip = L3(tip, rest, leave);
    hand.set([-1.45, 2.1, 0.2], tip, -0.3 - 0.5 * turn + 1.3 * bump(u, 0.52, 0.64), S(0.07, 0.15, u) * (1 - S(0.68, 0.76, u)));
  } };
}, 1.45, 1.02, 0, 7);

sketch('obliging-stamp-smram', () => {
  const { G, R } = stage(); R.position.x = -0.08; const W = '#b5653a', W2 = '#7d3d22', RU = '#c94040', ST = '#aeb4c6';
  const base = grp(R, -0.35, 0, 0); bx(base, '#59607a', 1.0, 0.2, 0.7, 0, 0.1, 0); const pad = own(bx(base, RU, 0.82, 0.07, 0.54, 0, 0.22, 0)); for (const x of [-0.3, 0.3]) ball(base, '#59607a', 0.14, x, 0.07, 0.38, 1.3, 0.8, 1);
  const arm = limb(R, ST, 0.075, 3);
  const head = grp(R); const rubber = own(bx(head, INK, 0.66, 0.16, 0.46, 0, 0.08, 0)); const plate = own(bx(head, W2, 0.7, 0.14, 0.5, 0, 0.23, 0)); const neck = own(cone(head, W, 0.17, 0.1, 0.26, 0, 0.43, 0)); const knob = own(ball(head, W, 0.22, 0, 0.66, 0));
  const lamp = grp(head, 0, 0.64, 0.19); const lm = eye(lamp, 0, 0, 0, 0.15, '#ffe9a0');
  const door = grp(R); door.userData.detached = true; bx(door, '#4a4f66', 0.14, 1.35, 0.7, 1.25, 0.68, -0.15); ball(door, '#d9a441', 0.06, 1.16, 0.7, 0.14);
  const slip = grp(R); slip.userData.detached = true; bx(slip, PALE, 0.62, 0.5, 0.04, 0, 0, 0); rod(slip, INK, [0.2, 0.14, 0.04], [-0.1, -0.08, 0.04], 0.045); rod(slip, '#8a93b8', [0, -0.25, -0.02], [0, -0.7, -0.02], 0.035); bx(slip, '#8a93b8', 0.34, 0.05, 0.22, 0, -0.7, -0.02); const tipg = grp(slip, -0.14, -0.11, 0.04); tipg.rotation.z = 2.2; cone(tipg, INK, 0.12, 0.005, 0.2, 0, 0, 0);
  const blot = grp(R, -0.35, 0.27, 0); for (const [x, z, r] of [[0, 0, 0.5], [0.45, 0.2, 0.17], [-0.48, 0.16, 0.15], [-0.32, -0.25, 0.2], [0.3, -0.26, 0.18]]) ball(blot, '#4a1430', r, x, 0, z, 1, 0.12, 0.8);
  const splash = Array.from({ length: 7 }, () => { const o = ball(R, '#8a2a50', 0.075, 0, 0, 0); o.userData.detached = true; return o; });
  return { G, tick(u) {
    const sin_ = S(0.08, 0.22, u), read = env(u, 0.22, 0.28, 0.38, 0.42), nod = bump(u, 0.3, 0.34) + bump(u, 0.35, 0.39);
    const raise = S(0.4, 0.52, u), slam = S(0.55, 0.65, u), flat = env(u, 0.63, 0.665, 0.77, 0.85), rise = S(0.76, 0.9, u), away = S(0.66, 0.8, u);
    const br = wave(u, 4);
    const home = [-0.45, 1.2 + 0.03 * br, 0], readAt = [0.02, 1.05, 0.05], high = [-0.35, 1.45, 0], down = [-0.35, 0.3, 0];
    let p = L3(home, readAt, read); p = L3(p, high, raise); if (u > 0.55) p = L3(high, down, slam); if (u > 0.74) p = L3(down, home, rise);
    const sq = 1 - 0.62 * flat + 0.12 * bump(u, 0.86, 0.95);
    head.position.set(...p); head.scale.set(1 + 0.45 * flat, sq, 1 + 0.3 * flat); head.rotation.z = -0.38 * read - 0.2 * nod + 0.22 * raise * (1 - slam) + 0.02 * br + 0.14 * wave(u, 24) * env(u, 0.82, 0.86, 0.9, 0.96);
    const th = head.rotation.z, top = [p[0] - sin(th) * 0.66 * sq, p[1] + cos(th) * 0.66 * sq, p[2] - 0.12];
    const elbow = [L(-1.3, -0.9, flat), L(max(1.3, top[1] + 0.2), 0.34, flat), -0.3];
    arm([[-0.82, 0.18, -0.28], [L(-1.15, -1.1, flat), L(0.85, 0.3, flat), -0.3], elbow, top]);
    tint(rubber, INK, '#4a1430', flat); tint(plate, W2, '#4a1430', flat); tint(neck, W, '#6a1c40', flat); tint(knob, W, '#6a1c40', flat); tint(pad, RU, '#4a1430', flat);
    splash.forEach((o, i) => { const k = min(1, max(0, (u - 0.64) / 0.11)), a = (i / 6) * Math.PI, sz = sin(Math.PI * k); o.position.set(-0.35 - cos(a) * (0.35 + 0.65 * k), 0.35 + sin(a) * 1.1 * k - 0.35 * k * k, 0.3); o.scale.setScalar(max(0.01, sz * 1.3)); o.visible = sz > 0.03; });
    const b = S(0.635, 0.675, u) * (1 - S(0.76, 0.86, u)); blot.scale.setScalar(max(0.01, b * 1.15));
    lm.look(0.7 * sin_ * (1 - raise) + 0.6 * wave(u, 9) * flat, -0.8 * read + 0.6 * wave(u, 7, 0.25) * flat); lm.e.scale.y = blink(u, 8, 0.04, 0.95) * (1 - 0.5 * flat);
    lamp.scale.setScalar(1 + 0.3 * read);
    const ss = max(0.01, S(0.06, 0.12, u) * (1 - S(0.74, 0.81, u))); slip.position.set(L(L(1.18, 0.62, sin_), 1.18, away), 0.725 * ss, 0.12); slip.scale.setScalar(ss);
  } };
}, 1.46, 1.1, 0, 8);

sketch('missing-minute-smram', () => {
  const { G, R } = stage(0.42); R.position.x = 0.2; const WD = '#a5643c', WD2 = '#6e3f26', BR = '#d9a441';
  const ck = grp(R, 0.5, 0, -0.12); ck.userData.detached = true; const clock = grp(ck); cone(clock, WD2, 0.24, 0.16, 0.1, 0, 0.05, 0); rod(clock, WD2, [0, 0.1, 0], [0, 0.34, 0], 0.05); const face = grp(clock, 0, 0.64, 0); ball(face, BR, 0.34, 0, 0, 0, 1, 1, 0.35); ball(face, PALE, 0.29, 0, 0, 0.05, 1, 1, 0.3); for (let i = 0; i < 4; i++) ball(face, INK, 0.028, sin(i * TAU / 4) * 0.23, cos(i * TAU / 4) * 0.23, 0.13);
  const hand = grp(face, 0, 0, 0.15); rod(hand, '#c0302a', [0, 0, 0], [0, 0.25, 0], 0.04, 0.02); ball(hand, INK, 0.05, 0, 0, 0);
  const D = grp(R); const feet = [-0.5, 0.5].map((x) => { const f = grp(D, x, 0.07, 0); ball(f, WD2, 0.13, 0, 0, 0.06, 1, 0.6, 1.4); return f; });
  const fr = grp(D); for (const x of [-0.5, 0.5]) bx(fr, WD, 0.13, 1.6, 0.15, x, 0.87, 0); bx(fr, WD, 1.18, 0.13, 0.18, 0, 1.67, 0);
  const arch = torus(fr, WD, 0.34, 0.06, 0, 1.72, 0); arch.geometry.dispose(); arch.geometry = new THREE.TorusGeometry(0.34, 0.06, 8, 20, Math.PI);
  const ey = eye(fr, 0, 1.87, 0, 0.19);
  const hinge = grp(fr, -0.44, 0, 0.05), leaf = grp(hinge); bx(leaf, '#c9824f', 0.88, 1.5, 0.08, 0.44, 0.85, 0); for (const y of [0.5, 1.2]) bx(leaf, WD2, 0.58, 0.46, 0.02, 0.44, y, 0.05); ball(leaf, BR, 0.075, 0.74, 0.84, 0.08);
  const glow = grp(fr, 0, 0.09, 0.14); bx(glow, '#fff1b0', 0.86, 0.05, 0.04, 0, 0, 0);
  return { G, tick(u) {
    const go = S(0.2, 0.36, u), back = S(0.7, 0.86, u), shut = S(0.38, 0.47, u) * (1 - S(0.6, 0.68, u)), x = L(L(-0.55, 0.5, go), -0.55, back);
    const walking = env(u, 0.2, 0.23, 0.33, 0.36) + env(u, 0.7, 0.73, 0.83, 0.86), steps = walking * wave(u, 25);
    D.position.set(x, 0, 0.25); feet[0].position.y = 0.07 + 0.14 * max(0, steps); feet[1].position.y = 0.07 + 0.14 * max(0, -steps);
    fr.position.y = 0.035 * walking * Math.abs(wave(u, 25)) + 0.012 * wave(u, 4); fr.rotation.z = 0.05 * steps + 0.035 * shut * wave(u, 30) * env(u, 0.47, 0.5, 0.56, 0.6);
    hinge.rotation.y = -1.95 * (1 - shut);
    const think = env(u, 0.06, 0.12, 0.18, 0.22); ey.look(L(0.9 * think, 0.4 * wave(u, 2), shut), -0.7 * think + 0.8 * shut); ey.e.scale.y = blink(u, 8, 0.03, 0.66, 0.94) * (1 - 0.8 * shut); ey.e.rotation.z = -0.1 * think;
    glow.scale.set(1, max(0.01, shut * (1 + 0.6 * wave(u, 16))), 1);
    const tick = u * TAU * 8, turns = (0.11 * S(0, 0.38, u) + 0.67 * S(0.47, 0.6, u) + 0.22 * S(0.66, 1, u));
    hand.rotation.z = -TAU * turns;
    const lost = env(u, 0.82, 0.86, 0.94, 0.98); clock.rotation.y = 0.8 * lost * sin((u - 0.82) * TAU * 9); clock.rotation.z = 0.05 * sin(tick) * (1 - shut); clock.position.y = 0.14 * bump(u, 0.82, 0.88);
  } };
}, 1.4, 1.02, 0, 8);

sketch('pretend-typewriter-smram', () => {
  const { G, R } = stage(0.4); const TB = '#2f8577', TB2 = '#1f5a53', RED = '#c2503c';
  const T = grp(R, -0.35, 0, 0);
  for (const x of [-0.62, 0.62]) for (const z of [-0.25, 0.3]) { rod(T, '#565d74', [x, 0, z], [x * 0.9, 0.53, z], 0.06); ball(T, '#565d74', 0.09, x, 0.05, z, 1.2, 0.6, 1.2); }
  bx(T, TB2, 1.34, 0.06, 0.68, 0, 0.53, 0.02); rod(T, TB2, [0, 0.54, 0], [0, 0.76, 0], 0.14); const up = grp(T, 0, 0.62, 0); bx(up, TB, 1.5, 0.16, 0.85, 0, 0.08, 0); const deck = grp(up, 0, 0.18, 0.12); deck.rotation.x = 0.5; bx(deck, TB2, 1.36, 0.08, 0.6, 0, 0, 0);
  const keys = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - (r === 1); i++) { const k = grp(deck, -0.55 + i * 0.22 + (r === 1) * 0.11, 0.08, -0.19 + r * 0.19); cone(k, PALE, 0.082, 0.082, 0.06, 0, 0, 0); cone(k, INK, 0.035, 0.035, 0.02, 0, 0.04, 0); keys.push(k); }
  const top = grp(up, 0, 0.16, -0.24); bx(top, TB, 1.36, 0.34, 0.34, 0, 0.17, 0); const roll = grp(top, 0, 0.45, 0); rod(roll, INK, [-0.8, 0, 0], [0.8, 0, 0], 0.13); for (const x of [-0.84, 0.84]) ball(roll, PALE, 0.11, x, 0, 0);
  const sheet = grp(roll, 0, 0.08, -0.06); bx(sheet, PALE, 0.82, 0.6, 0.03, 0, 0.3, 0); const lines = [0, 1, 2].map((i) => { const g = grp(sheet, -0.3, 0.44 - i * 0.14, 0.025); bx(g, INK, 0.6, 0.05, 0.01, 0.3, 0, 0); return g; });
  const bell = ball(top, '#e8c050', 0.11, 0.62, 0.42, 0.14);
  const gad = grp(T, 0, 0.1, -0.02); ball(gad, '#ff9b3d', 0.27, 0, 0.2, 0, 1.25, 0.8, 1); const ge = eye(gad, 0, 0.25, 0.25, 0.13); const rods = [-1, 1].map((k) => ({ k, a: link(gad, '#ffd27a', 0.04), tip: ball(gad, '#ffd27a', 0.085, 0, 0, 0) }));
  const skirt = grp(T, 0, 0.62, 0.36); const folds = []; for (let i = 0; i < 9; i++) { const f = grp(skirt, -0.64 + i * 0.16, 0, 0); rod(f, i % 2 ? RED : '#a83c2e', [0, 0, 0], [0, -0.55, 0], 0.085, 0.085); folds.push(f); } rod(skirt, PALE, [-0.72, 0, 0.03], [0.72, 0, 0.03], 0.045);
  const mk = grp(R); mk.userData.detached = true; const kx = 1.02, kz = 0.45; bx(mk, '#20242f', 0.46, 0.13, 0.4, kx, 0.07, kz); const cap = grp(mk, kx, 0.17, kz); bx(cap, '#dfe6ee', 0.34, 0.09, 0.28, 0, 0, 0); const led = own(ball(mk, '#41506a', 0.045, kx + 0.17, 0.15, kz + 0.19));
  const cord = [[kx - 0.2, 0.07, kz], [0.65, 0.04, 0.72], [0.1, 0.04, 0.55], [-0.35, 0.1, 0.1]]; tube(mk, '#20242f', cord, 0.028);
  const cv = new THREE.CatmullRomCurve3(cord.map((q) => new THREE.Vector3(...q))); const blip = ball(mk, '#7ff0ff', 0.09, 0, 0, 0);
  const hand = outsider(R);
  return { G, tick(u) {
    const press = env(u, 0.16, 0.2, 0.24, 0.28), travel = S(0.21, 0.34, u), open = env(u, 0.3, 0.38, 0.7, 0.77), type = env(u, 0.38, 0.41, 0.68, 0.71), ding = bump(u, 0.7, 0.76), sly = env(u, 0.79, 0.84, 0.92, 0.96);
    const lift = S(0.3, 0.38, u) * (1 - S(0.7, 0.78, u));
    skirt.scale.y = 1 - 0.84 * lift; folds.forEach((f, i) => (f.rotation.x = 0.09 * wave(u, 4, i * 0.13)));
    up.position.y = 0.62 + 0.012 * wave(u, 4) + 0.04 * type * Math.abs(wave(u, 18));
    up.rotation.y = 0.3 * env(u, 0.1, 0.17, 0.27, 0.33) - 0.22 * sly * wave(u, 9); up.rotation.z = -0.06 * env(u, 0.1, 0.17, 0.27, 0.33) + 0.02 * wave(u, 2);
    top.rotation.z = 0.03 * type * wave(u, 22); roll.position.x = 0.07 * type * wave(u, 10);
    keys.forEach((k, i) => (k.position.y = 0.08 - 0.07 * type * max(0, wave(u, 17, i * 0.37)) + 0.025 * (1 - type) * max(0, wave(u, 3, -i * 0.055)) * env(u, 0.02, 0.06, 0.12, 0.16)));
    sheet.scale.y = 0.55 + 0.45 * S(0.4, 0.7, u) * (1 - S(0.86, 0.98, u)); lines.forEach((g, i) => g.scale.set(max(0.01, S(0.42 + i * 0.09, 0.5 + i * 0.09, u) * (1 - S(0.85, 0.93, u))), 1, 1));
    bell.scale.setScalar(1 + 0.8 * ding); bell.position.x = 0.62 + 0.04 * ding * wave(u, 40);
    gad.scale.setScalar(0.92 + 0.14 * lift); ge.look(0.9 * env(u, 0.3, 0.34, 0.4, 0.44) + 0.3 * wave(u, 6) * type, 0.6 * type);
    rods.forEach(({ k, a, tip }) => { const h = 0.43 + 0.07 * type * wave(u, 17, k * 0.25) + 0.02 * lift; const end = [k * (0.46 + 0.05 * wave(u, 6, k * 0.2) * type), h, 0.18]; place(a, [k * 0.22, 0.2, 0.04], end); tip.position.set(...end); });
    cap.position.y = 0.17 - 0.06 * press; const lit = env(u, 0.19, 0.22, 0.34, 0.4); tint(led, '#41506a', '#7ff0ff', lit);
    blip.position.copy(cv.getPoint(travel)); blip.scale.setScalar(max(0.01, env(u, 0.2, 0.23, 0.31, 0.35) * 1.2));
    const come = S(0.05, 0.16, u), go = S(0.27, 0.42, u); hand.set([1.45, 1.15, kz], L3(L3([1.32, 0.9, kz], [kx + 0.02, 0.36 - 0.08 * press, kz], come), [1.32, 0.9, kz], go), -2.2, S(0.03, 0.1, u) * (1 - S(0.34, 0.43, u)));
  } };
}, 1.28, 0.9, 0, 8);

// ================= ring -3
/** eased keys [[u, value], ...] */
const kf2 = (u, k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
sketch('half-hour-house-ring-3', () => {
  const { G, R } = stage(0.45); const WL = '#dfe3ee', RF = '#4d5a86', LIT = '#ffc93c', WD = '#8e96b4', BR = '#b8533f', GD = '#c9a24a', SK = '#f2c49a', DARK = '#2a3048';
  const X = -0.45, FL = 1.02;
  const all = grp(R, X, 0, 0); // the house: shrinks away at the end and a fresh one grows
  const legs = [-0.44, 0.44].flatMap((x) => [-0.22, 0.22].map((z) => ({ x, z, draw: limb(all, WD, 0.06, 2) })));
  const H = grp(all); bx(H, WL, 1.12, 0.76, 0.56, 0, 0.38, 0); bx(H, WD, 1.26, 0.09, 0.68, 0, 0.0, 0);
  for (const k of [-1, 1]) { const s = bx(H, RF, 0.82, 0.11, 0.72, k * 0.31, 0.93, 0); s.rotation.z = -k * 0.55; }
  bx(H, WL, 0.6, 0.22, 0.54, 0, 0.84, 0);
  const win = (x, y, w, h) => { const g = grp(H, x, y, 0.29); bx(g, WD, w + 0.08, h + 0.08, 0.02, 0, 0, -0.005); const glass = own(bx(g, LIT, w, h, 0.035, 0, 0, 0)); const pu = bx(g, INK, w * 0.34, h * 0.36, 0.02, 0, 0, 0.028); const lid = grp(g, 0, h / 2, 0.042); bx(lid, RF, w + 0.04, h, 0.03, 0, -h / 2, 0); return { glass, pu, lid, h }; };
  const wins = [win(-0.26, 0.4, 0.34, 0.4), win(0.26, 0.4, 0.34, 0.4)], attic = win(0, 0.86, 0.17, 0.15);
  // the sand timer where a chimney would be
  const glass = grp(H, -0.45, 1.34, 0); for (const y of [-0.3, 0.3]) cone(glass, GD, 0.29, 0.29, 0.07, 0, y, 0); for (const x of [-0.25, 0.25]) rod(glass, GD, [x, -0.3, 0], [x, 0.3, 0], 0.028);
  const sandT = cone(glass, '#ffe08a', 0.03, 0.23, 0.26, 0, 0.13, 0), sandB = cone(glass, '#ffe08a', 0.23, 0.03, 0.26, 0, -0.13, 0), neck = ball(glass, GD, 0.045, 0, 0, 0), grain = rod(glass, '#ffe08a', [0, 0, 0.02], [0, -0.26, 0.02], 0.018); sandT.userData.detached = sandB.userData.detached = true;
  rod(H, GD, [-0.45, 0.85, 0], [-0.45, 1.04, 0], 0.07);
  // the cellar: a little brick room of its own, hung on two ropes
  const cell = grp(R); cell.userData.detached = true; bx(cell, BR, 0.74, 0.44, 0.46, 0, 0, 0); for (const y of [-0.11, 0.01, 0.13]) bx(cell, '#e8b4a0', 0.75, 0.018, 0.47, 0, y, 0); for (const [x, y] of [[-0.22, -0.17], [0.14, -0.17], [-0.08, -0.05], [0.28, -0.05], [-0.26, 0.07], [0.1, 0.07], [-0.08, 0.18], [0.26, 0.18]]) bx(cell, '#e8b4a0', 0.018, 0.11, 0.47, x, y, 0); bx(cell, GD, 0.24, 0.18, 0.02, 0, 0, 0.245); bx(cell, DARK, 0.18, 0.12, 0.02, 0, 0, 0.255); bx(cell, GD, 0.025, 0.14, 0.02, 0, 0, 0.265); bx(cell, GD, 0.8, 0.07, 0.5, 0, 0.245, 0);
  const ropes = [-0.3, 0.3].map((x) => ({ x, o: link(R, GD, 0.025) })), feed = link(R, GD, 0.025);
  // the winch beside it, with a big handle that turns toward us
  const W = grp(R, 0.72, 0, 0.2); W.userData.detached = true; rod(W, '#59648c', [0, 0, -0.06], [0, 0.82, -0.06], 0.08); bx(W, '#59648c', 0.36, 0.09, 0.36, 0, 0.045, 0); const drum = add(W, new THREE.CylinderGeometry(0.17, 0.17, 0.22, 20), GD, 0, 0.82, 0.05); drum.rotation.x = Math.PI / 2;
  const crank = grp(W, 0, 0.82, 0.2); rod(crank, '#8a4b26', [0, 0, 0], [0, 0.34, 0], 0.05); ball(crank, '#8a4b26', 0.07, 0, 0, 0); const knobRod = rod(crank, '#ff5a5a', [0, 0.34, 0], [0, 0.34, 0.2], 0.065);
  // a hand: palm, four fingers, a thumb, and a sleeve
  const hand = grp(R); hand.userData.detached = true; const hi = grp(hand); ball(hi, SK, 0.15, 0.1, 0, 0, 1.15, 1, 0.75); for (let i = 0; i < 4; i++) { const y = 0.13 - i * 0.082; tube(hi, SK, [[0.1, y, 0], [-0.08, y, 0.03], [-0.15, y - 0.01, -0.1]], 0.04); ball(hi, SK, 0.042, -0.15, y - 0.01, -0.1); } tube(hi, SK, [[0.12, 0.1, 0.02], [0.02, 0.2, 0.1], [-0.08, 0.18, 0.02]], 0.047); ball(hi, SK, 0.048, -0.08, 0.18, 0.02); rod(hi, '#3f6fd8', [0.22, -0.02, 0], [0.56, -0.08, 0], 0.13, 0.15); rod(hi, '#f4f6ff', [0.2, -0.02, 0], [0.27, -0.03, 0], 0.145);
  const V = new THREE.Vector3();
  return { G, tick(u) {
    const gone = u > 0.95 ? 0 : 1, turn = S(0.1, 0.28, u), grab = S(0.29, 0.34, u), carry = S(0.35, 0.55, u);
    const shrink = S(0.915, 0.955, u), grow = S(0.957, 0.997, u), size = u < 0.956 ? 1 - shrink : grow, fresh = u >= 0.956;
    const dark1 = fresh ? 0 : S(0.66, 0.69, u), dark2 = fresh ? 0 : S(0.72, 0.75, u), dark3 = fresh ? 0 : S(0.6, 0.63, u), fold = fresh ? 0 : S(0.75, 0.81, u);
    const br = wave(u, 6), worry = fresh ? 0 : env(u, 0.46, 0.5, 0.74, 0.77);
    const y = FL - 0.78 * fold + 0.012 * br * (1 - fold) + (fresh ? 0 : 0.06 * bump(u, 0.82, 0.87));
    all.scale.setScalar(max(0.001, size)); all.visible = size > 0.01; all.position.y = 0;
    H.position.set(0, y, 0); H.rotation.z = -0.12 * fold + 0.022 * worry * wave(u, 30);
    legs.forEach((l) => l.draw([[l.x * 0.8, y - 0.02, l.z], [l.x * (1.02 + 0.7 * fold), y * 0.5 + 0.1 * fold, l.z * (1 + 0.6 * fold)], [l.x * 1.1, 0.03, l.z * 1.15]]));
    // eyes: down at the winch, after the cellar as it goes, down at the hole it left, up at the sand
    const lx = fresh ? 0 : kf2(u, [[0.06, 0], [0.12, 1], [0.34, 0.2], [0.44, 1], [0.5, 1], [0.53, 0], [0.62, -0.6], [0.66, 0]]), ly = fresh ? 0 : kf2(u, [[0.06, 0], [0.12, -0.6], [0.3, -0.9], [0.44, -0.2], [0.52, -1], [0.57, -1], [0.61, 1], [0.66, 0]]);
    [[wins[0], dark1], [wins[1], dark2], [attic, dark3]].forEach(([w, d]) => { tint(w.glass, LIT, DARK, d); w.pu.position.set(lx * 0.08, ly * 0.09, 0.028); w.pu.scale.setScalar(max(0.01, 1 - d)); w.lid.scale.y = max(0.02, d, fresh ? 0 : 0.25 * worry * (1 - d), 1 - blink(u, 10, 0.04, 0.56)); w.lid.visible = w.lid.scale.y > 0.03; });
    const run = fresh ? 0 : S(0.4, 0.6, u), full = max(0.001, 1 - run), low = max(0.001, run);
    sandT.scale.set(L(0.3, 1, full), full, L(0.3, 1, full)); sandT.position.y = 0.13 * full; sandT.visible = full > 0.02; sandB.scale.set(L(0.5, 1, low), low, L(0.5, 1, low)); sandB.position.y = -0.26 + 0.13 * low; sandB.visible = low > 0.02; neck.scale.setScalar(1); grain.visible = run > 0.005 && run < 0.995; grain.scale.x = 1 + 0.4 * wave(u, 40);
    // the cellar: wound down, taken away; a new one grows with the new house
    const low_ = turn, rest = 0.25, hang = FL - 0.27, cy_ = L(hang, rest, low_);
    let cx = X, cz = 0.02, cyy = cy_, cs = 1;
    if (!fresh) { cx = L(X, 1.55, carry); cyy = cy_ + 0.5 * Math.sin(Math.PI * min(1, carry * 1.2)) * (carry > 0 ? 1 : 0) + 0.3 * carry; cz = 0.02 + 0.6 * S(0, 0.3, carry); cs = 1 - S(0.7, 1, carry); }
    else { cx = X; cyy = hang * grow; cs = grow; }
    cell.position.set(cx, cyy, cz); cell.scale.setScalar(max(0.001, cs)); cell.visible = cs > 0.01; cell.rotation.z = 0.07 * wave(u, 14) * env(u, 0.11, 0.15, 0.25, 0.28) - 0.12 * Math.sin(Math.PI * carry);
    const loose = fresh ? 0 : S(0.3, 0.35, u);
    ropes.forEach((r) => { const a = [X + r.x * size, y * size - 0.03, 0.02], b = [cell.position.x + r.x * cs, cell.position.y + 0.27 * cs, cell.position.z]; place(r.o, a, L3(b, [a[0], a[1] - 0.3, a[2]], loose)); r.o.visible = size > 0.05; r.o.userData.detached = loose > 0.02; });
    place(feed, [X + 0.62 * size, y * size, 0.1], [0.72, 0.98, 0.2]); feed.visible = size > 0.05; feed.scale.x = feed.scale.z = max(0.01, size); feed.userData.detached = true;
    const ang = -Math.PI * 2 * 3 * turn; crank.rotation.z = ang; drum.rotation.y = ang;
    // the hand: on the handle, then on the cellar, then off with it
    const knob = [0.72 - 0.34 * Math.sin(ang), 0.82 + 0.34 * Math.cos(ang), 0.46], onCell = [cell.position.x + 0.38 * cs, cell.position.y + 0.1 * cs, cell.position.z + 0.3], away_ = [1.3, 1.6, 0.5];
    const come = S(0.03, 0.09, u); let p = L3(away_, knob, come); p = L3(p, onCell, grab);
    const hs = S(0.02, 0.08, u) * (1 - S(0.51, 0.55, u)); hand.position.set(...p); hand.scale.setScalar(max(0.001, hs)); hand.visible = hs > 0.01; hi.rotation.z = -0.15 + 0.12 * Math.sin(ang) * (1 - grab);
  } };
}, 1.6, 1.3, 0, 10);

sketch('quiet-snuffer-ring-3', () => {
  const { G, R } = stage(0.4); const P = '#8d96b8', BR = '#d9a441', CAP = '#c5ccdf';
  const B = grp(R, -0.55, 0, 0); cone(B, '#4b5375', 0.42, 0.3, 0.16, 0, 0.08, 0); cone(B, BR, 0.14, 0.11, 0.07, 0, 0.195, 0);
  rod(B, '#4b5375', [-0.2, 0.08, 0.1], [-0.52, 0.2, 0.16], 0.04); const sw = grp(R, -1.08, 0.27, 0.16); bx(sw, PALE, 0.2, 0.3, 0.1, 0, 0, 0); const lever = grp(sw, 0, 0, 0.06); rod(lever, '#c0302a', [0, 0, 0], [0, 0.13, 0.09], 0.03); ball(lever, '#c0302a', 0.055, 0, 0.13, 0.09);
  const pole = limb(R, P, 0.065, 9);
  const head = grp(R); cone(head, CAP, 0.3, 0.07, 0.42, 0, -0.14, 0); torus(head, BR, 0.29, 0.035, 0, -0.35, 0).rotation.x = Math.PI / 2; ball(head, BR, 0.08, 0, 0.09, 0);
  const ey = eye(head, 0.02, -0.14, 0.2, 0.11);
  const fl = grp(head, 0.18, -0.34, 0.16); rod(fl, BR, [-0.02, 0, -0.03], [0.14, -0.03, 0.03], 0.025); const flame = grp(fl, 0.17, 0.05, 0.03); ball(flame, '#ff9b2f', 0.11, 0, 0, 0, 0.85, 1.25, 0.85); ball(flame, '#fff1a0', 0.065, 0, -0.02, 0.05); cone(flame, '#ff9b2f', 0.075, 0.005, 0.16, 0, 0.15, 0);
  const lp = grp(R, 0.75, 0, 0); lp.userData.detached = true; cone(lp, '#4b5375', 0.24, 0.16, 0.1, 0, 0.05, 0); rod(lp, '#4b5375', [0, 0.1, 0], [0, 0.95, 0], 0.07); cone(lp, '#4b5375', 0.14, 0.24, 0.08, 0, 0.99, 0); const bulb = own(ball(lp, '#59607a', 0.3, 0, 1.3, 0)); cone(lp, '#4b5375', 0.3, 0.02, 0.18, 0, 1.68, 0);
  const rays = grp(lp, 0, 1.3, 0); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.35; rod(rays, '#ffd84a', [cos(a) * 0.38, sin(a) * 0.38, 0], [cos(a) * 0.56, sin(a) * 0.56, 0], 0.035, 0.012); }
  const smoke = [0, 1, 2].map(() => { const o = ball(R, '#c5ccdf', 0.09, 0, 0, 0); o.userData.detached = true; return o; });
  return { G, tick(u) {
    const reach = env(u, 0.1, 0.22, 0.3, 0.38), lit = S(0.24, 0.29, u) * (1 - S(0.9, 0.98, u)), peer = env(u, 0.36, 0.43, 0.49, 0.53), nod = bump(u, 0.5, 0.56), flick = S(0.58, 0.61, u) * (1 - S(0.92, 0.96, u)), lean = S(0.6, 0.64, u) * (1 - S(0.66, 0.7, u)), cap = S(0.65, 0.73, u) * (1 - S(0.84, 0.94, u));
    const br = wave(u, 4) * (1 - cap), sway = wave(u, 2);
    let h = [-0.45 + 0.05 * sway, 1.82 + 0.03 * br, 0]; h = L3(h, [0.03, 1.55, 0.05], reach); h = L3(h, [0.01, 1.62, 0.12], peer); h = [h[0] - 0.22 * lean, h[1] + 0.16 * lean - 0.1 * nod, h[2]]; h = L3(h, [-0.55, 0.585, 0], cap);
    head.position.set(...h); head.rotation.z = 0.5 * reach + 0.34 * peer - 0.2 * nod - 0.25 * lean + 0.06 * sway * (1 - cap) + TAU * 0 * cap;
    const top = [h[0] - sin(-head.rotation.z) * 0.09, h[1] + cos(head.rotation.z) * 0.09, h[2]];
    const c1 = [L(-0.95, -1.35, cap), L(1.0, 1.0, cap), 0], c2 = [L(top[0] - 0.55, -1.15, cap), L(top[1] + 0.55, 1.45, cap), 0];
    pole(Array.from({ length: 10 }, (_, i) => { const t = i / 9, q = 1 - t; return [0, 1, 2].map((k) => q ** 3 * [-0.55, 0.22, 0][k] + 3 * q * q * t * c1[k] + 3 * q * t * t * c2[k] + t ** 3 * top[k]); }));
    const f = 1 - S(0.69, 0.73, u) + S(0.88, 0.94, u); flame.scale.set(max(0.01, f * (1 + 0.1 * wave(u, 23))), max(0.01, f * (1 + 0.18 * wave(u, 17))), max(0.01, f)); fl.scale.setScalar(max(0.01, 1 - 0.9 * cap));
    tint(bulb, '#59607a', '#ffe08a', lit); bulb.scale.setScalar(1 + 0.12 * bump(u, 0.26, 0.34)); rays.scale.setScalar(max(0.01, lit * (1 + 0.07 * wave(u, 12) + 0.25 * bump(u, 0.27, 0.36)))); rays.visible = lit > 0.01;
    ey.look(0.9 * peer + 0.6 * reach - 0.7 * lean, -0.6 * lean + 0.3 * peer); ey.e.scale.y = blink(u, 8, 0.05, 0.47) * (1 - 0.9 * cap);
    lever.rotation.x = 1.9 * flick;
    smoke.forEach((o, i) => { const k = min(1, max(0, (u - 0.73 - i * 0.035) / 0.14)); const s = sin(Math.PI * k); o.scale.setScalar(max(0.01, s * (1.3 - i * 0.15))); o.position.set(-0.55 + 0.34 + 0.08 * sin(k * 6 + i), 0.35 + 0.8 * k, 0.15); o.visible = s > 0.02; });
  } };
}, 1.3, 1.02, 0, 8);

sketch('other-window-ring-3', () => {
  const { G, R } = stage(0.35); const WD = '#e3d9c4', SH = '#5a86a8';
  const pic = (p, s) => { const g = grp(p); bx(g, '#7fc8f0', 0.66 * s, 0.5 * s, 0.02, 0, 0, 0); ball(g, '#ffd23c', 0.11 * s, -0.17 * s, 0.09 * s, 0.02, 1, 1, 0.25); const t = grp(g, 0.1 * s, -0.04 * s, 0.03); cone(t, '#e0483c', 0.21 * s, 0.005, 0.3 * s, 0, 0, 0).scale.z = 0.15; bx(g, '#3f9e5a', 0.66 * s, 0.13 * s, 0.03, 0, -0.19 * s, 0.015); return g; };
  const pc = grp(R, -0.55, 0, 0.45); pc.userData.detached = true; bx(pc, '#6b5a48', 1.05, 0.1, 0.55, 0, 0.05, 0); bx(pc, '#cfc6b0', 0.82, 0.66, 0.3, 0, 0.56, -0.02); rod(pc, '#cfc6b0', [0, 0.1, 0], [0, 0.26, 0], 0.09); pic(grp(pc, 0, 0.56, 0.14), 1.05);
  const W = grp(R); const fr = grp(W); for (const x of [-0.5, 0.5]) bx(fr, WD, 0.13, 1.0, 0.17, x, 0, 0); for (const y of [-0.46, 0.46]) bx(fr, WD, 1.13, 0.13, 0.17, 0, y, 0); bx(fr, WD, 1.34, 0.1, 0.3, 0, -0.57, 0.04);
  const back = bx(fr, '#1a1f30', 0.9, 0.82, 0.03, 0, 0, -0.06); const inner = grp(fr, 0, 0, 0); inner.userData.detached = true; pic(inner, 1.33);
  const shut = [-1, 1].map((k) => { const h = grp(W, k * 0.47, 0, 0.09); rod(h, WD, [0, -0.32, 0], [0, 0.32, 0], 0.05); bx(h, SH, 0.45, 0.84, 0.07, -k * 0.225, 0, 0); for (let i = -2; i <= 2; i++) bx(h, '#33536c', 0.33, 0.05, 0.02, -k * 0.225, i * 0.14, 0.045); return h; });
  const stalk = limb(W, WD, 0.04, 2), lens = grp(W); torus(lens, '#d9a441', 0.19, 0.045); ball(lens, '#e9f6ff', 0.17, 0, 0, 0, 1, 1, 0.6); const pu = grp(lens, 0, 0, 0.1); ball(pu, INK, 0.08, 0, 0, 0, 1, 1, 0.5); ball(pu, '#ffffff', 0.028, 0.03, 0.04, 0.035);
  return { G, tick(u) {
    const come = S(0.08, 0.34, u), leave = S(0.76, 0.96, u), there = come * (1 - leave), open = S(0.42, 0.5, u) * (1 - S(0.7, 0.76, u)), glance = env(u, 0.34, 0.37, 0.41, 0.43);
    const bob = wave(u, 4);
    const at = L3([0.85, 1.15, -0.25], [0.15, 1.32, -0.3], there);
    W.position.set(at[0], at[1] + 0.05 * bob + 0.1 * bump(u, 0.4, 0.46), at[2]); W.rotation.z = -0.09 * (come * (1 - S(0.26, 0.4, u))) + 0.09 * (leave * (1 - S(0.9, 0.99, u))) + 0.025 * wave(u, 3); W.rotation.y = 0.45 * sin(TAU * S(0.33, 0.43, u)) - 0.25 * (1 - there);
    shut.forEach((h, i) => (h.rotation.y = (i ? 1 : -1) * (2.35 * open + 0.3 * bump(u, 0.12, 0.16) + 0.3 * bump(u, 0.19, 0.23))));
    const p = S(0.5, 0.6, u) * (1 - S(0.76, 0.8, u)); inner.scale.setScalar(max(0.01, p)); inner.position.set(L(-0.3, 0, S(0.5, 0.6, u)), L(-0.4, 0, S(0.5, 0.6, u)), 0.0); inner.visible = p > 0.02;
    const lz = [0, 0.82 + 0.07 * wave(u, 3, 0.2), 0.12]; const look = [L(-0.9, 0.9 * sin(TAU * S(0.33, 0.43, u)), S(0.3, 0.34, u)), -0.7];
    lens.position.set(lz[0] - 0.14 * there, lz[1], lz[2]); lens.rotation.set(0.25 * there, -0.3 * there, 0); pu.position.set(look[0] * 0.07, look[1] * 0.07, 0.11); lens.scale.set(1, blink(u, 8, 0.06, 0.66), 1);
    stalk([[0, 0.5, 0.02], [0.14, 0.7, 0.04], [lens.position.x, lens.position.y - 0.12, 0.08]]);
  } };
}, 1.46, 1.13, 0, 8);

// ================= MINIX userspace
sketch('rebuilding-house-me-minix-user', () => {
  const { G, R } = stage(0.42); const WA = ['#d9892e', '#f5cf72'], RO = ['#8e3b1c', '#7a2f62'], LEG = '#8a5a2a';
  const legs = [-0.4, 0.4].map((x) => ({ x, draw: limb(R, LEG, 0.085, 2), foot: ball(R, LEG, 0.16, 0, 0, 0, 1.3, 0.55, 1.2) }));
  const H = grp(R); bx(H, LEG, 1.0, 0.1, 0.62, 0, 0, 0); rod(H, LEG, [-0.14, 0, -0.16], [-0.14, 0.98, -0.16], 0.05);
  const lamp = grp(H, 0, 0, 0); rod(lamp, LEG, [0, 0.05, 0], [0, 0.2, 0], 0.04); const bulb = ball(lamp, '#fff6bf', 0.15, 0, 0.33, 0); own(bulb);
  /** one wall with a window hole; its pivot is at the edge it swings about, dir = +1 stands up from the pivot, -1 hangs from it */
  const wall = (p, w, h, dir, hole) => { const g = grp(p), parts = []; const piece = (pw, ph, x, y) => parts.push(own(bx(g, WA[0], pw, ph, 0.06, x, y * dir, 0)));
    if (hole) { const a = (w - 0.46) / 2; piece(a, h, -(0.23 + a / 2), h / 2); piece(a, h, 0.23 + a / 2, h / 2); piece(0.46, 0.14, 0, 0.07); piece(0.46, h - 0.56, 0, 0.56 + (h - 0.56) / 2); if (dir < 0) { parts[2].position.y = -(h - 0.07); parts[3].position.y = -(h - 0.56) / 2; } }
    else piece(w, h, 0, h / 2); return { g, parts }; };
  const shell = (s, dir, y) => [0, 1, 2, 3].map((i) => { const turn = grp(H, 0, y, 0); turn.rotation.y = (i * Math.PI) / 2; const side = i % 2, w = side ? 0.62 * s : 1.0 * s + 0.06, out = side ? 0.5 * s : 0.31 * s; const hinge = grp(turn, 0, 0, out); const wl = wall(hinge, w, 0.66 * s, dir, i === 0); return { hinge, ...wl }; });
  const old = shell(1, 1, 0.05), neu = shell(1.14, -1, 0.05 + 0.66 * 1.14); [...old, ...neu].forEach((w) => (w.g.userData.detached = true));
  const roof = (s, y) => { const g = grp(H, 0, y, 0); const m = []; for (const k of [-1, 1]) { const b = own(bx(g, RO[0], 0.72 * s, 0.11, 0.82 * s, k * 0.28 * s, 0.17 * s, 0)); b.rotation.z = -k * 0.55; m.push(b); } const mid = own(bx(g, RO[0], 0.5 * s, 0.16, 0.6 * s, 0, 0.1 * s, 0)); const seam = own(ball(g, '#fff1a0', 0.09, 0, 0.4 * s, 0, 0.9, 0.7, 4.2 * s)); m.push(mid); rod(g, LEG, [0.3 * s, 0.2, -0.1], [0.3 * s, 0.56 * s, -0.1], 0.08); return { g, m, seam }; };
  const rf = roof(1, 0.71), pack = grp(H, -0.05, 1.12, -0.1); const slabs = [0, 1, 2].map((i) => own(bx(pack, WA[1], 0.52, 0.07, 0.4, -0.04 * i, i * 0.09, 0)));
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, from = half, to = 1 - half;
    const rise = env(v, 0.06, 0.18, 0.78, 0.92), grow = S(0.2, 0.36, v), fall = S(0.38, 0.56, v), close = S(0.54, 0.7, v), settle = S(0.72, 0.86, v), gone = S(0.56, 0.64, v), peek = env(v, 0, 0.04, 0.1, 0.14);
    const br = wave(u, 8), y = 0.42 + 0.3 * rise + 0.012 * br - 0.1 * bump(v, 0.02, 0.12) - 0.07 * bump(v, 0.86, 0.98);
    H.position.set(0.02 * wave(u, 40) * env(v, 0.15, 0.2, 0.3, 0.36), y, 0); H.rotation.z = 0.06 * peek * sin(TAU * v * 8);
    legs.forEach((l) => { l.foot.position.set(l.x * 1.25, 0.08, 0.05); l.draw([[l.x, y - 0.03, 0], [l.x * 1.75, y * 0.52, 0.12], [l.x * 1.25, 0.1, 0.04]]); });
    const sc = 1.14 - 0.14 * settle;
    neu.forEach((w, i) => { const len = S(0, 0.5, grow); const ang = (1 - close) * (1.62 + 0.12 * sin(Math.PI * S(0.2, 0.42, v))); w.hinge.rotation.x = -ang; const live = v > 0.2 && v < 0.999; const s = live ? max(0.001, len) : 0.001; w.g.scale.set(1, s, 1); const k = L(1, 1 / 1.14, settle); w.hinge.position.z = (i % 2 ? 0.57 : 0.3534) * k + 0.004; w.hinge.parent.position.y = 0.05 + 0.66 * 1.14 * k; w.g.scale.set(k, s * k, 1); w.g.visible = s > 0.02;
      w.parts.forEach((p) => p.material.color.set(WA[to])); });
    old.forEach((w, i) => { const swapped = v >= 0.86; const col = swapped ? WA[to] : WA[from]; w.parts.forEach((p) => p.material.color.set(col));
      const f = swapped ? 0 : fall; w.hinge.rotation.x = 1.75 * f * f + 0.12 * sin(Math.PI * S(0.36, 0.4, v)) * (1 - f); const s = swapped ? 1 : 1 - gone; w.g.scale.setScalar(max(0.001, s)); w.g.position.y = swapped ? 0 : -0.5 * S(0.5, 0.62, v); w.g.visible = s > 0.02; });
    // at v 0.86 the settled new walls are exactly where the old ones stand: hand over
    if (v >= 0.86) neu.forEach((w) => (w.g.visible = false));
    rf.m.forEach((p) => tint(p, RO[from], RO[to], S(0.3, 0.6, v))); rf.g.position.y = 0.71 + 0.14 * sin(Math.PI * S(0.3, 0.72, v)); rf.g.scale.setScalar(1 + 0.12 * env(v, 0.22, 0.34, 0.6, 0.76));
    const have = v < 0.2 ? 1 : max(1 - S(0.2, 0.34, v), S(0.88, 0.99, v)); pack.scale.setScalar(max(0.001, have)); pack.visible = have > 0.02; pack.position.y = 1.16 + 0.03 * br; slabs.forEach((p) => p.material.color.set(v > 0.5 ? WA[from] : WA[to]));
    bulb.scale.setScalar(1 + 0.08 * br + 0.2 * env(v, 0.36, 0.44, 0.54, 0.64)); rf.seam.scale.x = 0.9 * (1 + 0.5 * max(0, wave(u, 6)));
  } };
}, 1.36, 0.92, 0, 9);

sketch('ghost-tray-me-minix-user', () => {
  const { G, R } = stage(0.38); const BODY = '#c9d2e8', D = '#4c5578';
  const tb = grp(R); tb.userData.detached = true; bx(tb, '#7a4f2a', 2.4, 0.12, 0.85, -0.2, -0.06, 0.02); rod(tb, '#8a93b8', [0.98, 0, 0.05], [0.98, 1.22, 0.05], 0.035); const fd = grp(tb, 0.98, 1.3, 0.08); const fdisc = grp(fd); for (const [r, c] of [[0.24, '#8ff0ff'], [0.15, '#e9fdff']]) torus(fdisc, c, r, 0.035); ball(fdisc, '#fff1a0', 0.07, 0, 0, 0); for (let i = 0; i < 3; i++) rod(fdisc, '#8ff0ff', [0, 0, 0], [cos(i * TAU / 3) * 0.23, sin(i * TAU / 3) * 0.23, 0], 0.025);
  const V = grp(R, -0.18, 0, 0); for (const x of [-0.34, 0.34]) for (const z of [-0.2, 0.26]) ball(V, D, 0.11, x, 0.1, z);
  const bd = grp(V, 0, 0.18, 0); bx(bd, BODY, 0.92, 0.46, 0.66, 0, 0.23, 0); bx(bd, D, 0.96, 0.07, 0.7, 0, 0.49, 0); bx(bd, INK, 0.02, 0.09, 0.56, 0.47, 0.12, 0);
  const ey = eye(bd, 0.16, 0.3, 0.37, 0.17); bx(bd, D, 0.3, 0.05, 0.02, -0.22, 0.14, 0.34); const led = own(ball(bd, '#41506a', 0.05, -0.33, 0.28, 0.34));
  const tray = grp(bd, 0.05, 0.12, 0); const plank = bx(tray, D, 0.78, 0.06, 0.58, 0, 0, 0); const disc = grp(tray, 0.08, 0.06, 0); for (const [r, c] of [[0.3, '#8ff0ff'], [0.19, '#e9fdff']]) torus(disc, c, r, 0.028, 0, 0, 0).rotation.x = Math.PI / 2; ball(disc, '#fff1a0', 0.06, 0, 0, 0); for (let i = 0; i < 3; i++) rod(disc, '#8ff0ff', [0, 0, 0], [cos(i * TAU / 3) * 0.29, 0, sin(i * TAU / 3) * 0.29], 0.018);
  const thread = limb(R, '#fff1a0', 0.03, 14);
  const pc = grp(R, -1.17, 0, 0.2); pc.scale.setScalar(1.18); bx(pc, '#8a6a44', 0.3, 0.07, 0.26, 0, 0.04, 0); rod(pc, '#8a6a44', [0, 0.06, 0], [0, 0.2, 0], 0.05); const hd = grp(pc, 0, 0.45, 0); bx(hd, '#d9b27a', 0.56, 0.46, 0.34, 0, 0, 0); const scr = own(bx(hd, INK, 0.44, 0.34, 0.02, 0, 0, 0.18));
  const img = grp(hd, 0, 0, 0.2); bx(img, '#7fc8f0', 0.4, 0.3, 0.01, 0, 0, 0); ball(img, '#ffd23c', 0.065, -0.1, 0.06, 0.02, 1, 1, 0.3); cone(img, '#e0483c', 0.13, 0.005, 0.18, 0.06, -0.04, 0.03).scale.z = 0.15;
  const ask = grp(R, -1.14, 1.0, 0.25); ask.userData.detached = true; ball(ask, PALE, 0.24, 0, 0, 0, 1.15, 0.95, 0.3); torus(ask, '#2a6a8a', 0.12, 0.03, 0, 0, 0.09); ball(ask, '#2a6a8a', 0.035, 0, 0, 0.09); ball(ask, PALE, 0.06, -0.06, -0.3, 0);
  const COL = ['#7fc8f0', '#ffd23c', '#e0483c', '#7fc8f0']; const beads = COL.map((c) => { const o = bx(R, c, 0.17, 0.17, 0.17, 0, 0, 0); o.userData.detached = true; return o; });
  const cable = [[-0.62, 0.3, 0.2], [-0.8, 0.06, 0.3], [-1.05, 0.08, 0.22]]; tube(R, D, cable, 0.035);
  return { G, tick(u) {
    const asks = env(u, 0.07, 0.13, 0.25, 0.3), out = S(0.22, 0.34, u) * (1 - S(0.8, 0.9, u)), flow = S(0.4, 0.45, u), got = S(0.56, 0.68, u) * (1 - S(0.92, 0.98, u)), tw = env(u, 0.34, 0.37, 0.42, 0.5);
    const br = wave(u, 4), gulp = env(u, 0.8, 0.86, 0.9, 0.94);
    bd.position.y = 0.18 + 0.012 * br + 0.06 * bump(u, 0.18, 0.24) - 0.04 * gulp; bd.rotation.z = 0.04 * out - 0.05 * bump(u, 0.34, 0.42);
    const tx = 0.05 + 0.7 * out + 0.04 * bump(u, 0.34, 0.38); tray.position.set(tx, 0.12, 0); plank.scale.x = 1;
    disc.scale.setScalar(max(0.01, S(0.22, 0.3, u) * (1 - S(0.82, 0.9, u)))); disc.visible = out > 0.05; disc.rotation.y = TAU * 6 * S(0.4, 0.8, u);
    fdisc.rotation.z = TAU * 3 * S(0.34, 0.8, u); fdisc.scale.setScalar(1 + 0.25 * tw);
    ey.look(L(-1, 1, S(0.3, 0.36, u) * (1 - S(0.62, 0.68, u))), L(0, -0.2, out)); ey.e.scale.y = blink(u, 8, 0.02, 0.72) * (1 - 0.7 * gulp);
    tint(led, '#41506a', '#7ff0a0', env(u, 0.38, 0.42, 0.72, 0.76));
    const cx = -0.18 + tx + 0.08, cyy = bd.position.y + 0.18 + 0.02;
    const far = [0.98, 1.3, 0.1], a = [cx, cyy, 0], sag = 0.12 * (1 - out) + 0.14 * tw * wave(u, 18);
    const pts = Array.from({ length: 15 }, (_, i) => { const t = i / 14; return bez(a, [(cx + far[0]) / 2 - 0.05, cyy + 0.3 - sag, 0.1], far, t); });
    thread(pts);
    beads.forEach((o, i) => { const k = (u - 0.4 - i * 0.055) / 0.2; const on = k > 0 && k < 1; let p = far; if (on) { p = k < 0.55 ? far : L3(a, [-0.62, 0.34, 0.25], (k - 0.55) / 0.25 > 1 ? 1 : (k - 0.55) / 0.25); if (k > 0.8) p = L3([-0.62, 0.34, 0.25], [-1.1, 0.45, 0.4], (k - 0.8) / 0.2);
        if (k < 0.55) { const q = 14 * (1 - k / 0.55), j = min(13, floor(q)); p = L3(pts[j], pts[j + 1], q - j); } }
      const s = on ? sin(Math.PI * k) ** 0.4 : 0; o.position.set(...p); o.scale.setScalar(max(0.01, s)); o.visible = s > 0.05; o.rotation.set(k * 3, k * 4, 0); });
    ask.scale.setScalar(max(0.01, asks * (1 + 0.1 * bump(u, 0.13, 0.19)))); ask.visible = asks > 0.02;
    hd.position.y = 0.45 + 0.01 * br + 0.1 * bump(u, 0.08, 0.13) + 0.08 * bump(u, 0.68, 0.73) + 0.06 * bump(u, 0.74, 0.78); hd.rotation.z = -0.18 * asks + 0.04 * wave(u, 2); hd.rotation.y = 0.45 * env(u, 0.05, 0.1, 0.5, 0.56);
    img.scale.setScalar(max(0.01, got)); img.visible = got > 0.03;
  } };
}, 1.36, 0.72, 0, 8);

sketch('barrel-organ-me-minix-user', () => {
  const { G, R } = stage(0); const WD = '#b8432f', TR = '#f0c04a', D = '#5a2a1a';
  const O = grp(R, 0.3, 0, 0); O.rotation.y = -0.55;
  const wheels = [-0.38, 0.38].map((x) => { const w = grp(O, x, 0.27, 0.36); torus(w, TR, 0.22, 0.055); for (let i = 0; i < 4; i++) rod(w, TR, [0, 0, 0], [cos(i * TAU / 4) * 0.22, sin(i * TAU / 4) * 0.22, 0], 0.025); ball(w, D, 0.07, 0, 0, 0.02); return w; });
  rod(O, D, [-0.38, 0.27, -0.3], [-0.38, 0.27, 0.36], 0.05); rod(O, D, [0.38, 0.27, -0.3], [0.38, 0.27, 0.36], 0.05);
  const bd = grp(O, 0, 0.3, 0); bx(bd, WD, 1.0, 0.78, 0.56, 0, 0.39, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.8, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.02, 0);
  bx(bd, INK, 0.56, 0.1, 0.03, 0, 0.25, 0.29); bx(bd, TR, 0.64, 0.045, 0.06, 0, 0.18, 0.3);
  const lens = grp(bd, 0, 0.55, 0.3); torus(lens, TR, 0.17, 0.045); ball(lens, PALE, 0.16, 0, 0, 0, 1, 1, 0.5); const pu = ball(lens, INK, 0.08, 0, 0, 0.08, 1, 1, 0.5);
  const pipes = [-2, -1, 0, 1, 2].map((i) => { const g = grp(bd, i * 0.19, 0.83, -0.05); g.rotation.z = -i * 0.17; const h = 0.54 - Math.abs(i) * 0.09; rod(g, TR, [0, 0, 0], [0, h, 0], 0.07); ball(g, D, 0.075, 0, h, 0, 1, 0.45, 1); return { g, h }; });
  const cr = grp(bd, 0.53, 0.42, 0.05); rod(cr, D, [-0.04, 0, 0], [0.09, 0, 0], 0.08); const crank = grp(cr, 0.1, 0, 0); rod(crank, TR, [0, 0, 0], [0, 0.27, 0], 0.045); rod(crank, TR, [0, 0.27, 0], [0.16, 0.27, 0], 0.035); ball(crank, D, 0.08, 0.17, 0.27, 0);
  const notes = Array.from({ length: 6 }, () => { const n = grp(R); n.userData.detached = true; ball(n, '#fff1b0', 0.085, 0, 0, 0, 1.25, 0.9, 0.7); rod(n, '#fff1b0', [0.08, 0, 0], [0.08, 0.27, 0], 0.025); rod(n, '#fff1b0', [0.08, 0.27, 0], [0.18, 0.18, 0], 0.025); return n; });
  const card = (seal) => { const c = grp(R); c.userData.detached = true; const k = grp(c); k.scale.setScalar(1.35); bx(k, PALE, 0.46, 0.3, 0.035, 0, 0, 0); for (let i = 0; i < 8; i++) bx(k, INK, 0.035, 0.05, 0.01, -0.16 + (i % 4) * 0.075, 0.07 - floor(i / 4) * 0.12, 0.022); if (seal) { ball(k, '#d0201f', 0.14, 0.12, -0.04, 0.03, 1, 1, 0.4); rod(k, '#d0201f', [0.12, -0.08, 0.03], [0.07, -0.29, 0.03], 0.04); rod(k, '#d0201f', [0.12, -0.08, 0.03], [0.21, -0.28, 0.03], 0.04); } return c; };
  const c1 = card(false), c2 = card(true), hand = outsider(R);
  return { G, tick(u) {
    const br = wave(u, 5);
    const in1 = S(0.04, 0.16, u), look1 = env(u, 0.12, 0.16, 0.23, 0.26), spit = S(0.25, 0.4, u), no = env(u, 0.22, 0.24, 0.31, 0.34);
    const in2 = S(0.4, 0.5, u), look2 = env(u, 0.46, 0.5, 0.55, 0.58), eat = S(0.57, 0.65, u), play = env(u, 0.65, 0.69, 0.9, 0.95);
    const nod = bump(u, 0.54, 0.6);
    bd.position.y = 0.3 + 0.012 * br + 0.09 * play * Math.abs(wave(u, 12)); bd.rotation.z = 0.02 * br + 0.09 * play * wave(u, 6) - 0.08 * bump(u, 0.24, 0.3); bd.rotation.x = 0.16 * (look1 + look2) + 0.12 * nod - 0.18 * bump(u, 0.23, 0.29);
    O.rotation.y = -0.55 + 0.34 * no * sin(TAU * u * 24);
    const lx = -0.9 * (env(u, 0.05, 0.1, 0.26, 0.3) + env(u, 0.4, 0.45, 0.58, 0.64)); pu.position.set(lx * 0.07, -0.05 * (look1 + look2), 0.09); lens.scale.set(1 + 0.3 * (look1 + look2), (1 + 0.3 * (look1 + look2)) * blink(u, 9, 0.01, 0.38) * (1 - 0.65 * play), 1);
    wheels.forEach((w, i) => (w.rotation.z = 0.25 * play * wave(u, 6, i * 0.25)));
    crank.rotation.x = -TAU * 7 * S(0.63, 0.95, u) + 0.07 * br;
    pipes.forEach((p, i) => p.g.scale.set(1, 1 + 0.22 * play * max(0, wave(u, 12, i * 0.2)), 1));
    notes.forEach((n, i) => { const k = (u - 0.66 - i * 0.038) / 0.1; const on = k > 0 && k < 1, s = on ? sin(Math.PI * k) : 0; const d = i % 2 ? 1 : -1; n.position.set(0.3 + d * (0.3 + 0.55 * max(0, min(1, k))), 1.55 + 0.6 * max(0, min(1, k)) + 0.05 * sin(k * 9), 0.2); n.scale.setScalar(max(0.01, s * 1.2)); n.visible = s > 0.03; n.rotation.z = 0.3 * sin(k * 7); });
    // the slot, in stage coordinates
    O.updateMatrixWorld(true); const slot = R.worldToLocal(bd.localToWorld(new THREE.Vector3(0, 0.25, 0.34))), mouth = slot.toArray(), held = [-0.72, 0.62, 0.62], start = [-1.02, 0.62, 0.75];
    const p1 = L3(L3(start, held, in1), [-1.0, 0.14, 0.8], spit); p1[1] += 0.85 * sin(Math.PI * spit);
    c1.position.set(...p1); c1.rotation.set(0, -0.2, -TAU * spit); const s1 = S(0.02, 0.08, u) * (1 - S(0.34, 0.41, u)); c1.scale.setScalar(max(0.01, s1)); c1.visible = s1 > 0.02;
    const p2 = L3(L3(start, held, in2), mouth, eat);
    const second = u > 0.4, cp = second ? L3(start, held, in2) : L3(start, held, in1), leave = second ? S(0.56, 0.66, u) : S(0.23, 0.31, u), at = L3([cp[0] - 0.32, cp[1] - 0.06, cp[2] + 0.04], [-1.25, 0.5, 0.75], leave);
    hand.set([-1.38, 0.35, 0.75], at, 0.15, second ? S(0.4, 0.46, u) * (1 - S(0.6, 0.68, u)) : S(0.02, 0.09, u) * (1 - S(0.25, 0.33, u)));
    c2.position.set(...p2); c2.rotation.set(-eat * 1.45, -0.55 * eat, 0); const s2 = S(0.4, 0.45, u) * (1 - S(0.62, 0.67, u)); c2.scale.setScalar(max(0.01, s2)); c2.visible = s2 > 0.02;
  } };
}, 1.38, 1.02, 0, 9);

// ================= MINIX kernel
sketch('bolt-press-me-minix-kern', () => {
  const { G, R } = stage(0.42); const Y = '#ffe34a', W = '#fffbe0', IR = '#a8705a', IR2 = '#6a3c2c', GD = '#c9a24a';
  const PX = -0.18, TOP = 0.42;
  // the press: two thick waffled plates, a hinge at the back, a handle on the lid
  const press = grp(R, PX, 0, 0); press.userData.detached = true;
  for (const x of [-0.36, 0.36]) bx(press, IR2, 0.14, 0.2, 0.56, x, 0.1, 0); const low = bx(press, IR, 0.98, 0.2, 0.74, 0, 0.3, 0); for (const x of [-0.24, 0, 0.24]) bx(press, GD, 0.05, 0.03, 0.62, x, 0.41, 0); for (const z of [-0.16, 0.16]) bx(press, GD, 0.82, 0.028, 0.05, 0, 0.41, z);
  for (const x of [-0.34, 0.34]) ball(press, IR2, 0.09, x, 0.45, -0.39);
  const lid = grp(press, 0, 0.47, -0.39); bx(lid, IR, 0.98, 0.18, 0.74, 0, 0.04, 0.39); for (const x of [-0.24, 0, 0.24]) bx(lid, GD, 0.05, 0.03, 0.62, x, -0.06, 0.39); for (const z of [0.23, 0.55]) bx(lid, GD, 0.82, 0.028, 0.05, 0, -0.06, z); for (const x of [-0.2, 0.2]) rod(lid, IR2, [x, 0.06, 0.72], [x, 0.06, 0.94], 0.04); rod(lid, '#2a2030', [-0.27, 0.06, 0.95], [0.27, 0.06, 0.95], 0.065);
  // what still sticks out of it while it is shut
  const stick = grp(press, 0, 0.45, 0); stick.userData.detached = true; const tips = [-1, 1].map((s) => { const g = grp(stick, s * 0.46, 0, 0.1); const p = [[0, 0, 0], [s * 0.16, 0.1, 0], [s * 0.2, -0.02, 0], [s * 0.4, 0.1, 0]]; for (let i = 0; i < 3; i++) rod(g, Y, p[i], p[i + 1], 0.05); return g; });
  const flash = grp(R, PX, 0.52, 0.5); flash.userData.detached = true; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; rod(flash, W, [cos(a) * 0.6, sin(a) * 0.36, 0], [cos(a) * 0.86, sin(a) * 0.6, 0], 0.04, 0.008); }
  // the being: two jagged legs, a jagged trunk, a ball of light (feet at 0)
  const B = grp(R); B.userData.detached = true; const Bi = grp(B); Bi.scale.setScalar(0.74);
  for (const s of [-1, 1]) { const p = [[s * 0.34, 0.04, 0.04], [s * 0.5, 0.34, 0.04], [s * 0.14, 0.3, 0.02], [0, 0.62, 0]]; for (let i = 0; i < 3; i++) rod(Bi, Y, p[i], p[i + 1], 0.085, 0.07); p.forEach((q) => ball(Bi, Y, 0.085, ...q)); }
  { const p = [[0, 0.62, 0], [0.22, 0.82, 0], [-0.18, 0.92, 0], [0, 1.14, 0]]; for (let i = 0; i < 3; i++) rod(Bi, Y, p[i], p[i + 1], 0.11, 0.09); p.forEach((q) => ball(Bi, Y, 0.11, ...q)); }
  const head = grp(Bi, 0, 1.36, 0); ball(head, W, 0.29, 0, 0, 0); const rays = grp(head); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; rod(rays, Y, [cos(a) * 0.16, sin(a) * 0.16, 0], [cos(a) * 0.48, sin(a) * 0.48, 0], 0.06, 0.008); } const ey = eye(head, 0, 0, 0.27, 0.16, '#ffffff');
  // the letter it becomes: the same eye, the same bolt
  const card = grp(R); card.userData.detached = true; const ci = grp(card, 0, 0.36, 0); bx(ci, PALE, 0.62, 0.72, 0.07, 0, 0, 0); bx(ci, '#2a2f4a', 0.5, 0.36, 0.02, 0, -0.13, 0.04); const zig = [[0.13, 0.03, 0.06], [-0.11, -0.11, 0.06], [0.08, -0.14, 0.06], [-0.13, -0.29, 0.06]]; for (let i = 0; i < 3; i++) rod(ci, Y, zig[i], zig[i + 1], 0.045); const ce = eye(ci, 0, 0.19, 0.06, 0.13, '#ffffff'); ball(ci, INK, 0.02, 0, 0.19, -0.03);
  // the sleeper it is for
  const bxg = grp(R, 1.2, 0, 0); bxg.userData.detached = true; const sb = grp(bxg); bx(sb, '#3f8f86', 0.72, 0.62, 0.55, 0, 0.33, 0); bx(sb, INK, 0.46, 0.06, 0.1, -0.05, 0.645, 0.05); const eyes = [-0.17, 0.17].map((x) => { const e = eye(sb, x, 0.4, 0.29, 0.14); const lidd = bx(e.e, '#2c635d', 0.31, 0.3, 0.09, 0, 0, 0.11); return { e, lidd }; }); const mouth = ball(sb, INK, 0.08, 0, 0.16, 0.29, 1.2, 0.3, 0.3);
  const zs = [0, 1].map((i) => { const z = grp(bxg, 0, 0, 0.2); for (const [a, b] of [[[-0.09, 0.1, 0], [0.09, 0.1, 0]], [[0.09, 0.1, 0], [-0.09, -0.1, 0]], [[-0.09, -0.1, 0], [0.09, -0.1, 0]]]) rod(z, PALE, a, b, 0.032); return z; });
  const bang = grp(bxg, 0, 1.22, 0.2); bx(bang, Y, 0.11, 0.3, 0.1, 0, 0.13, 0); bx(bang, Y, 0.11, 0.1, 0.1, 0, -0.12, 0);
  const HOME = -1.2;
  return { G, tick(u) {
    const next = u > 0.83;
    // stands beside the empty press, looks at it, crouches, leaps
    const look = env(u, 0.07, 0.11, 0.3, 0.34), crouch = env(u, 0.16, 0.24, 0.27, 0.3), fly = S(0.28, 0.42, u), land = bump(u, 0.41, 0.46), squash = S(0.44, 0.49, u);
    let bxp = L(HOME, PX, fly), by = L(0, TOP, fly) + 0.72 * Math.sin(Math.PI * fly), size = 1 - S(0.47, 0.5, u), walk = 0;
    if (next) { const w = S(0.84, 0.97, u); bxp = L(HOME - 0.2, HOME, w); size = S(0.83, 0.9, u); by = 0.08 * Math.abs(Math.sin(w * Math.PI * 3)) * (1 - w); walk = Math.sin(w * Math.PI * 6) * (1 - w) * w * 3; }
    const sy = 1 - 0.32 * crouch + 0.2 * Math.sin(Math.PI * fly) - 0.25 * land - (next ? 0 : 0.8 * squash);
    B.position.set(bxp, by, 0.06); B.scale.set(max(0.001, size) * (1 + 0.24 * crouch - 0.1 * Math.sin(Math.PI * fly) + (next ? 0 : 0.4 * squash)), max(0.001, size * sy), max(0.001, size)); B.visible = size > 0.01; B.rotation.z = -0.3 * Math.sin(TAU * fly) * 0.5 + 0.12 * walk;
    rays.rotation.z = TAU * u + 0.1 * wave(u, 22); rays.scale.setScalar(1 + 0.12 * max(0, wave(u, 22)) + 0.2 * crouch); head.position.x = 0.08 * look;
    ey.look(next ? 0.3 : L(wave(u, 2) * 0.4, 1, look), next ? 0 : -0.6 * look); ey.e.scale.y = blink(u, 10, 0.05, 0.96);
    // the lid: open and empty, slams, holds, lifts
    const shut = S(0.43, 0.475, u) * (1 - S(0.57, 0.65, u));
    lid.rotation.x = -1.8 * (1 - shut); const jolt = env(u, 0.475, 0.485, 0.54, 0.56);
    press.position.set(PX + 0.035 * jolt * wave(u, 40), 0, 0); press.scale.y = 1 - 0.12 * bump(u, 0.465, 0.515);
    const st = S(0.46, 0.485, u) * (1 - S(0.555, 0.59, u)); stick.visible = st > 0.01; stick.scale.set(1, max(0.01, st), max(0.01, st)); tips.forEach((t, i) => { t.scale.x = max(0.01, st); t.rotation.z = 0.35 * wave(u, 30, i * 0.5) * st; });
    const fk = bump(u, 0.465, 0.55); flash.visible = fk > 0.02; flash.scale.setScalar(max(0.01, 0.5 + 0.7 * fk) * (fk > 0.02 ? 1 : 0.01)); flash.position.x = PX;
    // the letter: lying in the press, stands up, hops across, drops into the sleeper
    const made = S(0.55, 0.58, u), stand = S(0.62, 0.67, u), hop = S(0.69, 0.77, u), post = S(0.77, 0.82, u);
    card.visible = u > 0.55 && u < 0.821; card.scale.setScalar(max(0.001, made * (1 - 0.3 * hop)));
    card.position.set(L(PX, 1.15, hop), L(L(TOP + 0.04, TOP, stand), 0.66, hop) + 0.55 * Math.sin(Math.PI * hop) - 0.6 * post, L(L(-0.2, 0.12, stand), 0.05, hop));
    card.rotation.set(-1.5 * (1 - stand), 0, -0.25 * Math.sin(TAU * hop) * 0.6); card.scale.y *= max(0.02, 1 - post * 0.9); ci.position.y = 0.36 * (1 - 0.0 * post);
    ce.look(S(0.66, 0.7, u), 0); ce.e.scale.y = 1;
    // the sleeper
    const wake = S(0.79, 0.82, u) * (1 - S(0.93, 0.98, u));
    sb.position.y = 0.42 * bump(u, 0.805, 0.87) + 0.14 * bump(u, 0.87, 0.91); sb.scale.set(1 - 0.08 * bump(u, 0.79, 0.82), 1 + 0.02 * wave(u, 4) * (1 - wake) + 0.16 * bump(u, 0.8, 0.84), 1);
    eyes.forEach(({ e, lidd }) => { lidd.scale.y = max(0.01, 1 - wake); lidd.position.y = 0.13 * wake; lidd.visible = wake < 0.97; e.e.scale.setScalar(1 + 0.2 * wake); e.look(-0.8 * wake, 0); });
    mouth.scale.set(1.2, 0.3 + 0.9 * wake, 0.3);
    bang.scale.setScalar(max(0.001, wake)); bang.visible = wake > 0.02;
    zs.forEach((z, i) => { const q = (u * 5 + i * 0.5) % 1, s = Math.sin(Math.PI * q) * (1 - S(0.74, 0.79, u) + S(0.95, 0.99, u)); z.position.set(0.12 + 0.24 * q + i * 0.04, 0.85 + 0.55 * q, 0.2); z.scale.setScalar(max(0.01, s)); z.visible = s > 0.03; });
  } };
}, 1.58, 1.07, 0, 10);

sketch('sandglass-runner-me-minix-kern', () => {
  const { G, R } = stage(0.2); const BR = '#e0a23c', ST = '#c9d0e6', SA = '#8ff0ff';
  const desk = grp(R, 1.1, 0, -0.35); desk.userData.detached = true; bx(desk, '#6e4530', 0.66, 0.1, 0.5, 0, 0.5, 0); for (const x of [-0.27, 0.27]) bx(desk, '#553222', 0.08, 0.46, 0.4, x, 0.23, 0);
  const lbase = grp(desk, 0.18, 0.56, 0); cone(lbase, '#4f9a68', 0.15, 0.1, 0.07, 0, 0, 0); const neck = limb(desk, '#4f9a68', 0.045, 3); const shade = grp(desk); cone(shade, '#5fc07f', 0.27, 0.09, 0.3, 0, -0.1, 0); ball(shade, '#fff1a0', 0.14, 0, -0.22, 0); const lp = eye(shade, 0, -0.02, 0.17, 0.09);
  const RN = grp(R); const legs = [-1, 1].map((k) => ({ k, draw: limb(RN, ST, 0.07, 2), foot: ball(RN, BR, 0.13, 0, 0, 0, 1.6, 0.6, 1.1) }));
  const body = grp(RN); const glass = grp(body);
  for (const y of [-0.55, 0.55]) cone(glass, BR, 0.42, 0.42, 0.11, 0, y, 0);
  for (const x of [-1, 1]) tube(glass, ST, [[x * 0.34, 0.51, 0], [x * 0.3, 0.3, 0], [x * 0.065, 0.02, 0], [x * 0.065, -0.02, 0], [x * 0.3, -0.3, 0], [x * 0.34, -0.51, 0]], 0.035);
  rod(glass, BR, [0, -0.55, -0.36], [0, 0.55, -0.36], 0.04);
  const sandT = cone(glass, SA, 0.04, 0.27, 0.33, 0, 0.2, 0), sandB = cone(glass, SA, 0.29, 0.03, 0.33, 0, -0.3, 0), stream = rod(glass, SA, [0, 0.02, 0], [0, -0.46, 0], 0.022);
  const caps = [-1, 1].map((k) => { const c = grp(glass, 0, k * 0.66, 0); ball(c, BR, 0.15, 0, 0, 0, 1.2, 0.8, 1.2); ball(c, ST, 0.06, 0, k * 0.14, 0); return c; });
  rod(body, BR, [0, 0, -0.5], [0, 0, -0.36], 0.06); rod(body, BR, [0, 0.04, -0.5], [0, -0.78, -0.5], 0.055); rod(body, BR, [-0.24, -0.76, -0.5], [0.24, -0.76, -0.5], 0.06);
  const cradle = grp(body, 0, 0, 0); rod(cradle, BR, [0, 0, -0.5], [-0.88, -0.1, -0.5], 0.045); rod(cradle, BR, [-0.88, -0.1, -0.5], [-0.88, -0.1, 0.1], 0.045); const tray = grp(cradle, -0.88, -0.08, 0.12); bx(tray, BR, 0.34, 0.06, 0.32, 0, 0, 0);
  const block = grp(tray, 0, 0.19, 0); bx(block, '#ff7a5c', 0.28, 0.28, 0.28, 0, 0, 0); for (const x of [-0.065, 0.065]) { ball(block, PALE, 0.055, x, 0.03, 0.145, 1, 1, 0.5); ball(block, INK, 0.028, x, 0.03, 0.17, 1, 1, 0.5); }
  const dust = [0, 1, 2].map(() => { const o = ball(R, '#b89a80', 0.1, 0, 0, 0); o.userData.detached = true; return o; });
  return { G, tick(u) {
    const X0 = -0.46, X1 = 0.26;
    const go = S(0.33, 0.49, u), ret = S(0.68, 0.85, u), x = L(L(X0, X1, go), X0, ret);
    const run = env(u, 0.32, 0.35, 0.47, 0.5) + env(u, 0.67, 0.7, 0.83, 0.86), ph = (go + ret) * 5;
    const hop = bump(u, 0.27, 0.33) + bump(u, 0.86, 0.9), flip = S(0.53, 0.64, u), lean = env(u, 0.14, 0.2, 0.25, 0.28);
    const gy = 1.12 + 0.02 * wave(u, 6) + 0.2 * hop + 0.08 * run * Math.abs(sin(Math.PI * ph)) + 0.32 * sin(Math.PI * flip);
    RN.position.set(x, 0, 0.15);
    body.position.y = gy; body.rotation.z = -0.2 * env(u, 0.33, 0.36, 0.46, 0.49) + 0.2 * env(u, 0.68, 0.71, 0.82, 0.85) + 0.14 * lean * wave(u, 6);
    // the glass turns over; once round, it is the same shape, so it starts again from upright with the sand on top
    const done = u >= 0.64; glass.rotation.z = done ? 0 : Math.PI * flip;
    legs.forEach(({ k, draw, foot }) => { const s = sin(Math.PI * ph + (k > 0 ? Math.PI : 0)); const fx = k * 0.25 + 0.2 * s * run, fy = 0.08 + 0.17 * max(0, cos(Math.PI * ph + (k > 0 ? Math.PI : 0))) * run + 0.1 * hop; foot.position.set(fx, fy, 0.02); const th = body.rotation.z, hx0 = k * 0.2 * cos(th) + 0.76 * sin(th), hipy = gy + k * 0.2 * sin(th) - 0.76 * cos(th); draw([[hx0, hipy, -0.5], [k * 0.34 + 0.08 * s * run, (hipy + fy) / 2, -0.12], [fx, fy, 0.02]]); });
    const drain = u < 0.27 ? (u + 1 - 0.87) / 0.4 : u >= 0.87 ? (u - 0.87) / 0.4 : u < 0.64 ? 1 : 0;
    const top = max(0.04, 1 - min(1, drain)), low = 1.04 - top;
    sandT.scale.set(L(0.35, 1, top), top, L(0.35, 1, top)); sandT.position.y = 0.03 + 0.165 * top; sandB.scale.set(L(0.45, 1, low), low, L(0.45, 1, low)); sandB.position.y = -0.495 + 0.165 * low;
    const flowing = u < 0.27 || u >= 0.88 ? S(0.04, 0.12, top) : 0; stream.scale.set(max(0.01, flowing), 1, max(0.01, flowing)); stream.visible = flowing > 0.05;
    caps.forEach((c) => c.scale.setScalar(1 + 0.35 * bump(u, 0.27, 0.32) * Math.abs(wave(u, 40))));
    // the block spins while there is time and stops dead when the sand is gone
    const spin = u >= 0.87 ? S(0.87, 0.93, u) : 1 - S(0.25, 0.31, u);
    block.position.y = 0.19 + 0.13 * spin * Math.abs(wave(u, 16)); block.rotation.y = 0.5 * spin * wave(u, 8); block.scale.y = 1 - 0.3 * S(0.27, 0.31, u) * (1 - S(0.87, 0.9, u));
    const look = env(u, 0.47, 0.5, 0.66, 0.72), think = env(u, 0.48, 0.5, 0.53, 0.55);
    const hx = -0.05 - 0.24 * look + 0.08 * think, hy = 1.34 - 0.04 * look + 0.02 * wave(u, 3) + 0.12 * bump(u, 0.53, 0.64);
    neck([[0.18, 0.58, 0], [0.34, 0.92, 0], [0.26, hy + 0.2, 0], [hx, hy + 0.05, 0]]); shade.position.set(hx, hy, 0); shade.rotation.z = -0.5 - 0.5 * look + 0.45 * think + 0.9 * bump(u, 0.54, 0.64);
    lp.look(-0.9 * look, -0.5); lp.e.scale.y = blink(u, 8, 0.1, 0.78);
    dust.forEach((o, i) => { const q = min(1, max(0, (ph % 1))), s = run * sin(Math.PI * q) * (1 - i * 0.2); o.position.set(x + (u < 0.6 ? -1 : 1) * (0.5 + 0.2 * i + 0.2 * q), 0.12 + 0.1 * i, 0.15); o.scale.setScalar(max(0.01, s)); o.visible = s > 0.06; });
  } };
}, 1.42, 1.02, 0, 8);

sketch('pantograph-me-minix-kern', () => {
  const { G, R } = stage(0.14); const RD = '#ffd27a', PV = '#ff7a5c', CH = '#1d2430';
  const wl = grp(R); wl.userData.detached = true; bx(wl, '#8a5a44', 0.13, 1.45, 0.5, 0, 0.72, -0.14); bx(wl, '#5a3428', 0.2, 0.09, 0.58, 0, 1.47, -0.14);
  const DX = 1.3, slates = grp(R); slates.userData.detached = true;
  for (const s of [-1, 1]) { bx(slates, CH, 0.94, 0.9, 0.08, s * DX / 2, 0.55, -0.16); for (const y of [0.08, 1.02]) bx(slates, '#c9924a', 1.0, 0.07, 0.12, s * DX / 2, y, -0.15); }
  // a house with a door: one stroke
  const SH = [[-0.27, 0.25], [-0.27, 0.62], [0, 0.88], [0.27, 0.62], [0.27, 0.25], [-0.27, 0.25], [-0.27, 0.62], [0.27, 0.62]];
  const strokes = [-1, 1].map((s) => SH.slice(1).map(() => link(R, PALE, 0.035))); strokes.flat().forEach((o) => (o.userData.detached = true));
  const scissor = (p) => { const a = Array.from({ length: 7 }, () => link(p, RD, 0.035)), b = Array.from({ length: 7 }, () => link(p, RD, 0.035)), j = Array.from({ length: 16 }, () => ball(p, PV, 0.052, 0, 0, 0));
    return (A, B) => { const n = 7, d = [(B[0] - A[0]) / n, (B[1] - A[1]) / n, (B[2] - A[2]) / n], len = Math.hypot(d[0] * n, d[1] * n) / n, h = Math.sqrt(max(0.004, 0.23 ** 2 - len ** 2)) / 2, q = Math.hypot(d[0], d[1]) || 1, nx = -d[1] / q, ny = d[0] / q;
      const pt = (i, side) => { const w = i === 0 || i === n ? 0 : h * side; return [A[0] + d[0] * i + nx * w, A[1] + d[1] * i + ny * w, A[2] + d[2] * i]; };
      for (let i = 0; i < n; i++) { place(a[i], pt(i, i % 2 ? -1 : 1), pt(i + 1, i % 2 ? -1 : 1) ); place(b[i], pt(i, i % 2 ? 1 : -1), pt(i + 1, i % 2 ? 1 : -1)); }
      for (let i = 0; i <= n; i++) { j[i * 2].position.set(...pt(i, 1)); j[i * 2 + 1].position.set(...pt(i, -1)); } }; };
  const arms = [scissor(R), scissor(R)];
  const piv = grp(R, 0, 1.68, 0.06); ball(piv, PV, 0.25, 0, 0, 0); const ey = eye(piv, 0, 0, 0.21, 0.17); rod(R, PV, [0, 1.48, -0.1], [0, 1.66, 0.04], 0.075).userData.detached = true;
  const pens = [-1, 1].map(() => { const g = grp(R), p = grp(g); cone(p, '#ffe34a', 0.085, 0.085, 0.3, 0, 0, 0.22).rotation.x = Math.PI / 2; const tp = cone(p, PALE, 0.004, 0.085, 0.13, 0, 0, 0.02); tp.rotation.x = Math.PI / 2; ball(p, PV, 0.1, 0, 0, 0.4); return g; });
  const lens = SH.slice(1).map((q, i) => Math.hypot(q[0] - SH[i][0], q[1] - SH[i][1])), total = lens.reduce((a, b) => a + b, 0);
  return { G, tick(u) {
    const start = S(0.07, 0.15, u), w = min(1, max(0, (u - 0.15) / 0.6)), home = S(0.78, 0.88, u);
    let left = w * total, i = 0; while (i < lens.length - 1 && left > lens[i]) left -= lens[i++];
    const k = S(0, 1, left / lens[i]), on = L(left / lens[i], k, 0.5);
    let q = [L(SH[i][0], SH[i + 1][0], on), L(SH[i][1], SH[i + 1][1], on)];
    const rest = [0.02 * wave(u, 4), 1.12 + 0.02 * wave(u, 5)];
    q = [L(L(rest[0], q[0], start), rest[0], home), L(L(rest[1], q[1], start), rest[1], home)];
    const wipe = 1 - S(0.9, 0.97, u);
    [-1, 1].forEach((s, n) => {
      const c = s * DX / 2, tip = [c + q[0], q[1], -0.08]; pens[n].position.set(...tip); pens[n].rotation.set(0.1 * wave(u, 4), -0.2 * s * 0 , 0);
      arms[n]([s * 0.16, 1.64, 0.14], [tip[0], tip[1] + 0.02, 0.34]);
      let done = w * total; strokes[n].forEach((o, j) => { const f = min(1, max(0, done / lens[j])) * wipe; done -= lens[j]; const A = [c + SH[j][0], SH[j][1], -0.09], B = [c + L(SH[j][0], SH[j + 1][0], f), L(SH[j][1], SH[j + 1][1], f), -0.09]; place(o, A, B); o.visible = f > 0.02; });
    });
    ey.look(0.7 * sin(TAU * u * 3) * (1 - start + home) + (q[0]) * 2.6 * start * (1 - home), -0.8 * start * (1 - home) + 0.4 * bump(u, 0.76, 0.8)); ey.e.scale.y = blink(u, 9, 0.04, 0.5, 0.95);
    piv.position.y = 1.68 + 0.025 * wave(u, 5) + 0.14 * bump(u, 0.75, 0.82); piv.scale.setScalar(1 + 0.04 * wave(u, 5, 0.25));
  } };
}, 1.18, 0.98, 0, 9);

sketch('glove-box-me-minix-kern', () => {
  const { G, R } = stage(0.3); const FR = '#dfe8ff', RUB = '#7fd86a', RUB2 = '#4fa84a';
  const B = grp(R, 0.3, 0, 0);
  for (const x of [-0.72, 0.72]) for (const z of [-0.36, 0.36]) { rod(B, FR, [x, 0, z], [x, 1.78, z], 0.035); ball(B, FR, 0.07, x, 0.05, z, 1.3, 0.7, 1.3); }
  for (const y of [0.55, 1.78]) { for (const z of [-0.36, 0.36]) rod(B, FR, [-0.72, y, z], [0.72, y, z], 0.035); for (const x of [-0.72, 0.72]) rod(B, FR, [x, y, -0.36], [x, y, 0.36], 0.035); }
  bx(B, '#5a3428', 1.42, 0.08, 0.7, 0, 0.54, 0); bx(B, '#3a2a3a', 1.42, 0.66, 0.05, 0, 1.45, -0.36);
  const ports = [-0.36, 0.36].map((x) => { const p = grp(B, x, 1.45, -0.3); torus(p, PALE, 0.23, 0.07); ball(p, INK, 0.18, 0, 0, -0.04, 1, 1, 0.3); return p; });
  const gl = [-1, 1].map((k) => ({ k, draw: limb(B, RUB, 0.095, 8), hand: (() => { const h = grp(B); ball(h, RUB, 0.15, 0, 0, 0, 1.1, 0.8, 1); for (const f of [-0.08, 0, 0.08]) rod(h, RUB, [f, -0.04, 0.02], [f * 1.3, -0.2, 0.08], 0.045); rod(h, RUB, [-k * 0.11, 0.02, 0.02], [-k * 0.21, -0.1, 0.09], 0.05); torus(h, RUB2, 0.11, 0.035, 0, 0.09, -0.04).rotation.x = 1.1; return h; })() }));
  const sw = grp(B, 0.3, 0.64, 0.14); bx(sw, '#8d96b8', 0.28, 0.14, 0.24, 0, 0, 0); const lev = grp(sw, 0, 0.05, 0); rod(lev, FR, [0, 0, 0], [0, 0.3, 0], 0.035); ball(lev, '#e0483c', 0.095, 0, 0.32, 0);
  const lamp = own(ball(B, '#59486a', 0.13, 0.5, 1.92, 0)); rod(B, FR, [0.5, 1.78, 0], [0.5, 1.86, 0], 0.05);
  const S_ = grp(R, -1.05, 0, 0.35); const sb = grp(S_); bx(sb, '#f0a040', 0.38, 0.42, 0.34, 0, 0.3, 0); for (const x of [-0.1, 0.1]) rod(sb, '#9a6a24', [x, 0, 0], [x, 0.12, 0], 0.05); const se = [-0.08, 0.08].map((x) => eye(sb, x, 0.36, 0.18, 0.065));
  const arm = link(R, '#9a6a24', 0.035); arm.userData.detached = true; const note = grp(R); note.userData.detached = true; bx(note, PALE, 0.36, 0.26, 0.03, 0, 0, 0); for (const y of [0.05, -0.04]) bx(note, INK, 0.24, 0.035, 0.01, 0, y, 0.02);
  const tickc = grp(R); tickc.userData.detached = true; bx(tickc, PALE, 0.36, 0.3, 0.03, 0, 0, 0); rod(tickc, '#2f9a4a', [-0.11, 0, 0.03], [-0.03, -0.09, 0.03], 0.038); rod(tickc, '#2f9a4a', [-0.03, -0.09, 0.03], [0.12, 0.09, 0.03], 0.038);
  return { G, tick(u) {
    const slide = S(0.1, 0.23, u), perk = S(0.2, 0.27, u) * (1 - S(0.8, 0.9, u)), grab = env(u, 0.26, 0.33, 0.37, 0.42), reach = env(u, 0.38, 0.45, 0.58, 0.64), flick = S(0.48, 0.52, u) * (1 - S(0.9, 0.97, u)), pass = S(0.67, 0.78, u), take = S(0.77, 0.86, u);
    const br = wave(u, 4);
    sb.position.y = 0.012 * br + 0.14 * bump(u, 0.05, 0.11) + 0.2 * bump(u, 0.82, 0.88) + 0.15 * bump(u, 0.89, 0.94); sb.rotation.z = -0.12 * env(u, 0.08, 0.12, 0.22, 0.26) + 0.04 * wave(u, 3);
    se.forEach((e) => { e.look(0.8, 0.1 + 0.6 * flick * (1 - take)); e.e.scale.y = blink(u, 8, 0.02, 0.6); });
    const slot = [-0.36, 0.83, 0.44];
    const n = L3([-0.78, 0.55, 0.62], slot, slide); n[1] += 0.12 * sin(Math.PI * slide);
    const ns = S(0.03, 0.09, u) * (1 - S(0.4, 0.46, u)); note.position.set(...L3(n, [-0.05, 1.0, 0.2], S(0.32, 0.39, u))); note.scale.setScalar(max(0.01, ns)); note.visible = ns > 0.02;
    gl.forEach(({ k, draw, hand }) => {
      const port = [k * 0.36, 1.45, -0.28];
      let p = [k * 0.42 + 0.02 * br, 0.83 + 0.015 * wave(u, 4, k * 0.2), 0.02];
      p = L3(p, [k * 0.34, 1.34, 0.22], perk);
      if (k < 0) { p = L3(p, [-0.46, 0.96, 0.34], grab); }
      else { p = L3(p, [0.14 + 0.34 * flick, 1.12, 0.14], reach); }
      if (k < 0) p = L3(p, [-0.62, 1.0, 0.45], env(u, 0.64, 0.73, 0.8, 0.86));
      hand.position.set(...p); hand.rotation.z = k * (0.15 * (1 - perk)) - 0.3 * reach * (k > 0 ? 1 : 0) + 0.12 * wave(u, 9) * bump(u, 0.55, 0.64) * (k > 0 ? 1 : 0);
      const mid = [k * 0.52, L(1.0, 1.55, perk) + 0.08 * (reach + grab), 0.0];
      draw(curve(port, mid, [p[0], p[1] + 0.09, p[2] - 0.04], 8));
    });
    ports.forEach((p) => (p.scale.y = blink(u, 8, 0.05, 0.7, 0.96) * (0.7 + 0.3 * S(0.2, 0.27, u) * (1 - S(0.9, 0.97, u)) ) + 0.18 * bump(u, 0.2, 0.3)));
    lev.rotation.z = 0.65 - 1.3 * flick; const on = S(0.5, 0.53, u) * (1 - S(0.9, 0.96, u)); tint(lamp, '#59486a', '#ffe34a', on); lamp.scale.setScalar(1 + 0.6 * on + 0.3 * bump(u, 0.5, 0.58));
    const ts = S(0.62, 0.68, u) * (1 - S(0.91, 0.97, u)); const tp = L3([-0.12, 0.9, 0.2], [-0.62, 0.92, 0.55], pass); const tq = L3(tp, [-0.95, 0.9, 0.6], take); tickc.position.set(...tq); tickc.scale.setScalar(max(0.01, ts * (1 + 0.25 * bump(u, 0.8, 0.9)))); tickc.visible = ts > 0.02;
    const giving = S(0.04, 0.09, u) * (1 - S(0.2, 0.27, u)), taking = S(0.76, 0.82, u) * (1 - S(0.92, 0.97, u)), held = u < 0.5 ? note.position.toArray() : tq, reachk = max(giving, taking), from = [-0.95, sb.position.y + 0.3, 0.4];
    place(arm, from, L3(from, [held[0] - 0.12, held[1], held[2]], max(0.001, reachk))); arm.scale.x = arm.scale.z = max(0.01, reachk); arm.visible = reachk > 0.02;
  } };
}, 1.3, 1.0, 0, 8);

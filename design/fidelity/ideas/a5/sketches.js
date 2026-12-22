import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI, hump = (a, b, v) => sin(PI * S(a, b, v));
// ---- shared parts
// an eye looking out along dir (a unit-ish [x,y,z]); shut(k) with k 1 closes it to a dark lid line
function eye(p, x, y, z, r, dir, white = '#ffffff') {
  const g = grp(p, x, y, z), l = Math.hypot(...dir), d = dir.map((v) => v / l);
  const w = ball(g, white, r, 0, 0, 0), q = ball(g, INK, r * 0.6, d[0] * r * 0.62, d[1] * r * 0.62, d[2] * r * 0.62);
  const lid = bx(g, INK, r * 1.7, r * 0.3, r * 1.7, d[0] * r * 0.4, 0, d[2] * r * 0.4); lid.visible = false;
  return { g, shut(k) { const c = k > 0.5; w.visible = q.visible = !c; lid.visible = c; } };
}
// ---- cow: always the same cream hide, black patches, pink muzzle, yellow horns, two tail tufts
const HIDE = '#f4efe2', SPOT = '#1d1a24', PINK = '#f29ab0', HORN = '#f0c04a';
function cowHead(p) { // nose along +x
  const H = grp(p); ball(H, HIDE, 0.23, 0, 0, 0, 1.1, 1, 1); ball(H, PINK, 0.16, 0.22, -0.08, 0, 0.9, 0.85, 1.15); for (const s of [-1, 1]) { ball(H, INK, 0.028, 0.35, -0.06, s * 0.08); ball(H, SPOT, 0.12, 0.09, 0.09, s * 0.14, 1, 1.05, 0.85); eye(H, 0.17, 0.1, s * 0.2, 0.09, [0.6, 0, s]); ball(H, SPOT, 0.11, -0.1, 0.06, s * 0.27, 0.8, 0.55, 1); rod(H, HORN, [-0.02, 0.17, s * 0.1], [0.03, 0.38, s * 0.19], 0.045, 0.012); } return H;
}
function cowLeg(p, x, z) { const g = grp(p, x, -0.18, z); rod(g, HIDE, [0, 0, 0], [0, -0.36, 0], 0.085, 0.07); ball(g, SPOT, 0.085, 0, -0.38, 0, 1.1, 0.7, 1.1); return g; }
const patch = (p, x, y, s, r = 0.16) => ball(p, SPOT, r, x, y, s * 0.3, 1.2, 0.9, 0.4);
function cowTail(p, dir) { const g = grp(p); tube(g, HIDE, [[0, 0.12, 0], [dir * 0.18, 0.08, 0.02], [dir * 0.22, -0.2, 0.04]], 0.035); ball(g, SPOT, 0.09, dir * 0.22, -0.26, 0.04, 0.8, 1.3, 0.8); return g; }
function cowCow() {
  const G = new THREE.Group(), Y = 0.74;
  const half = (s) => { const g = grp(G, 0, Y, 0); const body = ball(g, HIDE, 0.34, s * 0.3, 0, 0, 1.15, 1, 1);
    const neck = grp(g, s * 0.6, 0.1, 0); if (s < 0) neck.rotation.y = PI; const tilt = grp(neck); rod(tilt, HIDE, [-0.08, -0.05, 0], [0.18, 0.12, 0], 0.16, 0.13); const H = cowHead(tilt); H.position.set(0.28, 0.18, 0);
    const front = [-1, 1].map((k) => cowLeg(g, s * 0.5, k * 0.2)), back = [-1, 1].map((k) => cowLeg(g, s * 0.1, k * 0.2)); patch(g, s * 0.34, 0.1, 1); patch(g, s * 0.34, 0.1, -1); patch(g, s * 0.14, -0.14, 1, 0.1);
    const tail = cowTail(g, -s); const wrote = [patch(g, s * 0.2, 0.2, 1.04, 0.13), patch(g, s * 0.2, 0.2, -1.04, 0.13)]; wrote.forEach((w) => { w.material = m('#e8762c'); });
    return { g, tilt, back, front, tail, wrote, body }; };
  const A = half(1), B = half(-1);
  return { G, tick(u) {
    const split = S(0.3, 0.46, u) * (1 - S(0.76, 0.9, u)), graze = S(0.1, 0.24, u) * (1 - S(0.62, 0.72, u)), graze2 = hump(0.5, 0.74, u);
    for (const [c, s] of [[A, 1], [B, -1]]) {
      c.g.position.x = s * 0.42 * split; c.g.position.y = Y + 0.05 * hump(0.46, 0.54, u);
      c.back.forEach((l) => { const k = S(0.02, 0.6, split); l.visible = k > 0.05; l.scale.set(k || 1e-3, 1, k || 1e-3); });
      c.tail.visible = split > 0.5;
    }
    A.tilt.rotation.z = 0.2 * sin(u * TAU * 5) * (1 - graze) - 1.15 * graze + 0.06 * sin(u * TAU * 8) * graze; B.tilt.rotation.z = -1.0 * graze2 + 0.14 * sin(u * TAU * 3) * (1 - graze2);
    const w = S(0.22, 0.34, u) * (1 - S(0.74, 0.86, u)); A.wrote.forEach((p) => { p.visible = w > 0.05; p.scale.set(1.2 * w, 0.9 * w, 0.4 * w); }); B.wrote.forEach((p) => { p.visible = false; });
    const tear = 1 + 0.55 * S(0.2, 0.3, u) * (1 - S(0.3, 0.36, u)); for (const [c, s] of [[A, 1], [B, -1]]) { c.body.scale.x = 1.15 * tear; c.body.position.x = s * 0.3; }
  } };
}
function cowMerge() {
  const G = new THREE.Group(), Y = 0.74;
  const half = (s) => { const g = grp(G, 0, Y, 0); ball(g, HIDE, 0.34, 0, 0, 0, 1.15, 1, 1); patch(g, 0.06, 0.1, 1); patch(g, 0.06, 0.1, -1); patch(g, -0.16, -0.14, 1, 0.1);
    const neck = grp(g, -s * 0.3, 0.1, 0); neck.rotation.y = s > 0 ? PI : 0; rod(neck, HIDE, [-0.08, -0.05, 0], [0.18, 0.12, 0], 0.16, 0.13); const H = cowHead(neck); H.position.set(0.28, 0.18, 0);
    const legs = [-0.2, 0.2].flatMap((x) => [-1, 1].map((k) => cowLeg(g, x, k * 0.2))); const tail = cowTail(g, s); tail.position.x = s * 0.33; return { g, neck, legs, tail, inner: -s }; };
  const A = half(1), B = half(-1), one = grp(G, 0, Y + 0.22, 0.3); one.rotation.y = -PI / 2 + 0.2; const H = cowHead(one);
  return { G, tick(u) { // they walk in, necks sink into each other, one head comes out facing you; then back apart
    const near = S(0.1, 0.34, u) * (1 - S(0.8, 0.96, u)), join = S(0.34, 0.48, u) * (1 - S(0.72, 0.82, u)), walk = hump(0.1, 0.34, u) + hump(0.8, 0.96, u);
    for (const [c, s] of [[A, 1], [B, -1]]) { c.g.position.x = s * (0.95 - 0.33 * near - 0.34 * join); const k = max(1e-3, 1 - join * 1.3); c.neck.scale.setScalar(k); c.neck.visible = join < 0.75; c.legs.forEach((l, i) => { l.rotation.z = 0.5 * sin(u * TAU * 8 + (i % 2) * PI + (i > 1 ? PI : 0)) * walk; }); c.legs.forEach((l) => { l.visible = !(join > 0.6 && Math.sign(l.position.x) === c.inner); }); c.tail.rotation.z = s * (0.2 + 0.7 * sin(u * TAU * 4) * join); }
    one.visible = join > 0.2; one.scale.setScalar(max(1e-3, 1.3 * S(0.2, 1, join))); one.position.y = Y + 0.16 + 0.1 * hump(0.5, 0.7, u); one.rotation.z = 0.25 * sin(u * TAU * 6) * S(0.5, 0.56, u) * (1 - S(0.66, 0.72, u));
  } };
}
// ---- hedgehog: rolls over crates that sit side by side and leaves with them as one long load
function hedgehog() {
  const G = new THREE.Group(), sp = '#5a4fb0', sp2 = '#b8b0ff', face = '#f3d9b0';
  const P = grp(G), spin = grp(P); ball(spin, sp, 0.36, 0, 0, 0);
  const n = 70; for (let i = 0; i < n; i++) { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = [cos(a) * r, y, sin(a) * r]; rod(spin, i % 3 ? sp : sp2, d.map((v) => v * 0.3), d.map((v) => v * 0.5), 0.05, 0.004); }
  const F = grp(P, 0.34, -0.1, 0); F.rotation.y = -0.5; ball(F, face, 0.2, 0.02, 0, 0, 1.2, 1, 1); rod(F, face, [0.1, -0.02, 0], [0.42, -0.06, 0], 0.11, 0.04); ball(F, INK, 0.06, 0.44, -0.055, 0); for (const s of [-1, 1]) { eye(F, 0.17, 0.1, s * 0.13, 0.08, [0.7, 0.1, s * 0.6]); ball(F, '#e79ab0', 0.065, -0.02, 0.17, s * 0.15); }
  const feet = [[0.24, 1], [0.24, -1], [-0.2, 1], [-0.2, -1]].map(([x, s]) => ball(P, face, 0.09, x, -0.42, s * 0.22, 1.3, 0.8, 1));
  const crate = (p) => { const c = grp(p); bx(c, '#2fc4b2', 0.22, 0.24, 0.24, 0, 0, 0); bx(c, '#10655e', 0.24, 0.06, 0.26, 0, 0, 0); return c; };
  const xs = [-0.4, -0.06, 0.28], on = xs.map(() => crate(G)), lone = crate(G); lone.position.set(1.2, 0.12, -0.75);
  return { G, tick(v) {
    const u = (v + 0.42) % 1, roll = S(0.14, 0.52, u), back = S(0.82, 0.95, u), x = -1.05 + 1.75 * roll - 1.75 * back, curled = S(0.08, 0.15, u) * (1 - S(0.52, 0.6, u));
    P.position.set(x, 0.5, 0); spin.rotation.z = -TAU * 2 * roll; F.visible = curled < 0.5; feet.forEach((f, i) => { f.visible = curled < 0.5; f.position.y = -0.42 + 0.08 * max(0, sin(u * TAU * 12 + (i === 0 || i === 3 ? 0 : PI))) * (u > 0.82 || u < 0.1 ? 1 : 0); });
    P.scale.x = back > 0.01 && back < 0.99 ? -1 : 1; if (back >= 0.99) P.scale.x = 1;
    const line = S(0.55, 0.64, u), send = S(0.68, 0.82, u);
    on.forEach((c, i) => {
      const got = x >= xs[i] - 0.15 && u > 0.14 && u < 0.84; c.visible = true; c.scale.setScalar(1);
      if (!got) { c.position.set(xs[i], 0.12, 0); c.rotation.set(0, 0, 0); if (u >= 0.68) { const k = S(0.95, 0.995, u); c.visible = k > 0.02; c.scale.setScalar(k || 1e-3); c.position.y = 0.12 + 0.6 * (1 - k); } return; }
      const a = PI / 2 + (i - 1) * 1.25 - TAU * 2 * (roll - S(0.14, 0.52, 0.14)) * 1, wob = [x + cos(a) * 0.55, 0.5 + max(-0.36, sin(a) * 0.55), 0.12], flat = [x - 0.27 + i * 0.25, 1.1, 0];
      c.position.set(wob[0] + (flat[0] - wob[0]) * line + 2.4 * send * send, wob[1] + (flat[1] - wob[1]) * line, wob[2] * (1 - line)); c.rotation.set(0, 0, a * (1 - line)); if (send > 0.55) { const k = max(1e-3, 1 - S(0.55, 0.8, send)); c.scale.setScalar(k); c.position.x = x + 2.4 * 0.3 - 0.27 + i * 0.25; c.visible = k > 0.02; }
    });
  } };
}
// ---- jumping spider: thread first, then the leap; it misses, hangs, climbs back
function spider() {
  const G = new THREE.Group(), c = '#58d65a', d = '#1f7a3a', ledge = '#4a3550', top = '#8a6a80';
  for (const [x, w] of [[-0.85, 0.9], [1.0, 0.55]]) { bx(G, ledge, w, 0.9, 0.7, x, 0.45, 0); bx(G, top, w + 0.04, 0.08, 0.74, x, 0.92, 0); }
  const knot = ball(G, '#ffffff', 0.07, -0.7, 0.98, 0.22), threads = grp(G);
  const P = grp(G), B = grp(P); ball(B, d, 0.22, -0.2, 0.02, 0, 1.2, 1, 1); ball(B, '#f6f04a', 0.08, -0.27, 0.2, 0); const H = grp(B, 0.1, 0.03, 0); H.rotation.y = -0.6; ball(H, c, 0.21, 0, 0, 0);
  const eyes = [-1, 1].map((s) => eye(H, 0.17, 0.06, s * 0.095, 0.1, [1, 0, s * 0.1])); for (const s of [-1, 1]) { eye(H, 0.06, 0.17, s * 0.16, 0.045, [0.4, 0.6, s]); rod(H, '#f6f04a', [0.18, -0.1, s * 0.07], [0.22, -0.22, s * 0.08], 0.04, 0.025); }
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const g = grp(B, 0.1 - i * 0.11, -0.04, s * 0.15), dx = 0.2 - i * 0.14; rod(g, c, [0, 0, 0], [dx * 0.6, 0.14, s * 0.24], 0.036); rod(g, d, [dx * 0.6, 0.14, s * 0.24], [dx, -0.18, s * 0.38], 0.034, 0.018); legs.push([g, i, s]); }
  return { G, tick(u) {
    let x, y, rz = 0, air = 0;
    const tie = hump(0.02, 0.16, u), crouch = hump(0.16, 0.28, u), leap = S(0.28, 0.4, u), fall = S(0.4, 0.5, u), climb = S(0.62, 0.86, u), over = S(0.86, 0.96, u);
    if (u < 0.28) { x = -0.75 + 0.2 * S(0.1, 0.18, u); y = 1.2 - 0.09 * crouch; rz = 0.3 * crouch - 0.3 * tie; }
    else if (u < 0.4) { x = -0.55 + 0.9 * leap; y = 1.2 + 0.55 * sin(PI * leap * 0.8) - 0.1 * leap; rz = 0.5 - leap; air = 1; }
    else if (u < 0.62) { const sw = sin((u - 0.5) * TAU * 7) * (1 - S(0.5, 0.64, u)) * S(0.46, 0.52, u); x = 0.35 - 0.3 * fall + 0.2 * sw; y = 1.42 - 1.05 * fall + 0.06 * sin(PI * S(0.48, 0.56, u)); rz = 1.1 * fall + 0.4 * sw; air = 1; }
    else if (u < 0.86) { x = 0.05; y = 0.37 + 0.95 * climb; rz = 1.2; air = 0.6; }
    else { x = 0.05 - 0.8 * over; y = 1.32 + 0.2 * sin(PI * over) - 0.12 * over; rz = 1.2 * (1 - over); }
    P.position.set(x, y, 0.1); B.rotation.z = rz;
    legs.forEach(([g, i, s]) => { g.rotation.y = 0.35 * sin(u * TAU * (air === 0.6 ? 12 : 8) + i * PI) * (air === 0.6 || over * (1 - over) > 0 || (u > 0.08 && u < 0.18) ? 1 : 0.15); g.rotation.x = -s * 0.4 * (air === 1 ? 1 : 0); });
    threads.clear(); if (u > 0.08 && u < 0.97) { const k = [-0.7, 0.98, 0.22], e = [-0.39, 0.99, 0.2], from = [x - 0.2 * cos(rz), y - 0.2 * sin(rz), 0.1]; if (from[0] > -0.4) { rod(threads, '#eef4ff', k, e, 0.016); rod(threads, '#eef4ff', e, from, 0.016); } else rod(threads, '#eef4ff', k, from, 0.016); }
    knot.visible = u > 0.06; eyes.forEach((e) => e.g.scale.setScalar(1 + 0.25 * S(0.4, 0.44, u) * (1 - S(0.56, 0.62, u))));
  } };
}
// ---- sheep: five wake for one tuft
function lamb(p, W) {
  const g = grp(p), B = grp(g), K = '#3a2c48';
  for (const [x, y, z, r] of [[0, 0, 0, 0.2], [0.13, 0.04, 0.08, 0.13], [-0.13, 0.04, 0.07, 0.13], [0.1, 0.07, -0.1, 0.13], [-0.1, 0.08, -0.08, 0.13], [0, 0.14, 0, 0.13], [-0.2, 0, -0.02, 0.11]]) ball(B, W, r, x, y, z);
  const H = grp(B, 0.24, 0.06, 0); ball(H, K, 0.12, 0.02, 0, 0, 1.15, 1, 0.95); ball(H, W, 0.08, -0.02, 0.12, 0);
  const eyes = [-1, 1].map((s) => { ball(H, K, 0.05, -0.04, 0.05, s * 0.16, 0.7, 0.6, 1.7); return eye(H, 0.09, 0.035, s * 0.085, 0.055, [0.8, 0, s * 0.6]); });
  const legs = [[0.1, 1], [0.1, -1], [-0.11, 1], [-0.11, -1]].map(([x, s]) => { const l = grp(B, x, -0.14, s * 0.09); rod(l, K, [0, 0, 0], [0, -0.14, 0], 0.035); return l; });
  return { g, B, H, eyes, legs };
}
function sheep() {
  const G = new THREE.Group(), N = ['#fbf6e8', '#f7b8c8', '#b8dcf8', '#f6dc8a', '#cdbcf0'].map((c) => lamb(G, c)), ang = [0, 1, 2, 3, 4].map((i) => 0.45 + (i * TAU) / 5), W = 0;
  const tuft = grp(G); ball(tuft, '#4fae4a', 0.1, 0, 0.03, 0, 1.2, 0.6, 1.2); for (let k = 0; k < 7; k++) rod(tuft, k % 2 ? '#7fe05a' : '#4fae4a', [0, 0, 0], [cos(k) * 0.14, 0.24 + 0.05 * (k % 3), sin(k) * 0.14], 0.035, 0.005);
  return { G, tick(u) {
    const wake = S(0.14, 0.18, u);
    N.forEach((n, i) => {
      const win = i === W, rush = S(0.2, 0.34, u), bump = hump(0.34, 0.44, u), home = S(win ? 0.74 : 0.52, win ? 0.9 : 0.72, u), a = ang[i];
      const near = win ? 0.45 : 0.6, r = 0.98 - (0.98 - near) * rush * (1 - home) + 0.3 * bump * (win ? 0 : 1) * (1 - home);
      const awake = u > 0.15 && (win ? u < 0.92 : u < 0.72), jump = 0.55 * hump(0.2, 0.34, u) + 0.22 * bump * (win ? 0 : 1), startle = 0.3 * hump(0.14, 0.2, u);
      n.g.position.set(cos(a) * r * 1.15, 0, sin(a) * r * 0.85); const asleep = !(u > 0.15 && (win ? u < 0.92 : u < 0.72)), look = -PI / 2 + 0.7 * cos(a); n.g.rotation.y = asleep ? look : -(a + PI) + (home > 0.02 && home < 0.98 ? PI : 0);
      const lie = awake ? 0 : 1, chew = win ? S(0.42, 0.48, u) * (1 - S(0.72, 0.76, u)) : 0, walking = home > 0.02 && home < 0.98;
      n.B.position.y = (lie ? 0.2 : 0.3) + jump + startle + (walking ? 0.04 * Math.abs(sin(u * TAU * 16)) : 0) + (lie ? 0.025 * sin(u * TAU * 3 + i * 2) : 0);
      n.B.rotation.z = lie ? 0 : 0.3 * hump(0.2, 0.34, u) - 0.25 * bump * (win ? 0 : 1);
      n.legs.forEach((l, k) => { l.visible = !lie; l.rotation.z = (walking ? 0.6 * sin(u * TAU * 16 + (k % 3 ? PI : 0)) : 0) + 0.8 * hump(0.2, 0.34, u) * (k < 2 ? 1 : -1); });
      n.H.position.x = lie ? 0.3 : 0.24; n.H.rotation.z = lie ? -0.1 : -0.7 * chew + 0.15 * sin(u * TAU * 22) * chew; n.H.position.y = lie ? 0.03 : 0.06 - 0.06 * chew; n.eyes.forEach((e) => e.shut(lie)); n.B.scale.setScalar(win && chew ? 1.12 : 1);
    });
    const eaten = S(0.46, 0.68, u), grow = S(0.86, 0.98, u); tuft.scale.setScalar(max(1e-3, u < 0.8 ? 1 - eaten : grow));
  } };
}
// ---- snake: green, yellow diamonds, orange eyes, red fork tongue, in both forms
const SN = '#3fbf5a', SN2 = '#ffd23f', SKIN = '#e9e0c4';
function snakeHead(p) {
  const H = grp(p); ball(H, SN, 0.19, 0.02, 0, 0, 1.25, 0.85, 1.05); ball(H, SN2, 0.07, -0.04, 0.15, 0, 1.2, 0.6, 1); ball(H, '#d8ef9a', 0.13, 0.08, -0.08, 0, 1.3, 0.6, 1);
  for (const s of [-1, 1]) { const g = grp(H, 0.1, 0.09, s * 0.14); ball(g, '#ff9a2e', 0.085, 0, 0, 0); ball(g, INK, 0.05, 0.045, 0.005, s * 0.055, 0.5, 1.4, 0.8); }
  const T = grp(H, 0.25, -0.05, 0); rod(T, '#ff4a5e', [0, 0, 0], [0.15, 0, 0], 0.022); for (const s of [-1, 1]) rod(T, '#ff4a5e', [0.14, 0, 0], [0.25, 0.02, s * 0.07], 0.018, 0.004); return { H, T };
}
const snakeSegs = (p, n) => Array.from({ length: n }, (_, i) => { const g = grp(p), r = 0.175 * (1 - 0.6 * (i / n) ** 1.5); ball(g, SN, r, 0, 0, 0); if (i % 2) ball(g, SN2, r * 0.55, 0, r * 0.72, 0, 1, 0.6, 1); return g; });
function passenger(p, c) { const g = grp(p); ball(g, c, 0.11, 0, 0, 0, 1, 1.1, 1); for (const s of [-1, 1]) eye(g, 0.04, 0.04, 0.06 + 0.035 * s, 0.038, [0.5, 0, 1]); return g; }
function snakeArch() {
  const G = new THREE.Group(), segs = snakeSegs(G, 14), h = snakeHead(G), skin = grp(G), rings = [];
  for (let i = 0; i < 9; i++) { const g = grp(skin, -1.2 + i * 0.145, 0.19, 0), r = 0.165 + 0.055 * min(1, i / 4); const t = add(g, new THREE.CylinderGeometry(r, r * 0.94, 0.125, 14, 1, true), i % 2 ? SKIN : '#cbbd92'); t.rotation.z = -PI / 2; rings.push(g); }
  const P = ['#ff6fb5', '#56c8ff', '#ffa03c'].map((c) => passenger(G, c));
  return { G, tick(u) {
    const out = max(0, min(1, (u - 0.02) / 0.56)) * (1 - S(0.9, 1, u)), slide = 1.2 * out;
    const at = (i) => { const x = 0.16 - i * 0.125 + slide, k = S(0.15, 0.55, x); return [x, 0.17 + 0.36 * S(0.75, 1.3, x) * (i < 4 ? 1 : 0), 0.2 * sin(x * 6) * k]; };
    segs.forEach((s, i) => s.position.set(...at(i + 1))); const a = at(0); h.H.position.set(a[0] + 0.02, a[1] + 0.06, a[2]); h.T.visible = floor(u * 16) % 2 === 0; h.H.rotation.y = 0.45 * sin(u * TAU * 5); h.H.position.y += 0.06 * Math.abs(sin(u * TAU * 5));
    const crumple = S(0.72, 0.84, u), renew = S(0.88, 0.97, u);
    rings.forEach((r, i) => { const k = max(crumple * (1 - renew), 0); r.scale.set(1, max(0.05, 1 - 0.85 * k), 1 + 0.2 * k * (i % 2)); r.position.set(-1.2 + i * 0.145 * (1 - 0.45 * k) , 0.19 * (1 - 0.8 * k), 0.08 * k * sin(i * 2.5)); r.rotation.y = 0.6 * k * sin(i * 1.7); r.visible = !(u > 0.84 && u < 0.88); if (u >= 0.88) r.visible = renew * 9 >= i; });
    P.forEach((q, i) => { const off = S(0.3 + i * 0.13, 0.42 + i * 0.13, u), x0 = -1.1 + i * 0.45; q.position.set(x0 - 0.15 * off, 0.47 - 0.35 * off + 0.45 * sin(PI * off) + 0.03 * sin(u * TAU * 8 + i * 2) * (off ? 0 : 1), 0.75 * off); q.visible = u < 0.66; if (u > 0.9) { q.visible = true; q.position.set(x0, 0.47, 0); } if (u > 0.56 && u < 0.66) q.scale.setScalar(max(1e-3, 1 - S(0.56, 0.66, u))); else q.scale.setScalar(1); });
  } };
}
function snakeVfs() {
  const G = new THREE.Group(), wood = '#7a5236';
  rod(G, wood, [-0.35, 0, -0.25], [-0.35, 1.85, -0.25], 0.085); ball(G, SN2, 0.11, -0.35, 1.88, -0.25);
  for (const [y, s, c] of [[1.7, 1, '#e8dcc0'], [1.42, -1, '#9fd0e8']]) { bx(G, c, 0.55, 0.2, 0.05, -0.35 + s * 0.38, y, -0.25); for (let k = 0; k < 3; k++) bx(G, INK, 0.08, 0.04, 0.06, -0.5 + s * 0.38 + k * 0.14, y, -0.245); }
  const segs = snakeSegs(G, 30), h = snakeHead(G);
  const tubes = [0, 1, 2].map((i) => { const g = grp(G, -0.45 + i * 0.6, 0.2, 0.6); const t = add(g, new THREE.CylinderGeometry(0.19, 0.19, 0.34, 14, 1, true), SKIN); t.rotation.z = PI / 2; for (const x of [-0.17, 0.17]) { const r = add(g, new THREE.TorusGeometry(0.19, 0.028, 6, 16), ['#e0604f', '#4a8ce8', '#a45ac0'][i], x, 0, 0); r.rotation.y = PI / 2; } return g; });
  const rd = passenger(G, '#ff6fb5'), rk = 1.3;
  return { G, tick(u) {
    const climb = 0.22 * sin(u * TAU), spin = u * TAU, at = (i) => { const a = spin * 1 - i * 0.55 + 0.9, y = 1.12 + climb - i * 0.031; return [-0.35 + cos(a) * 0.26, max(0.09, y), -0.25 + sin(a) * 0.26]; };
    segs.forEach((s, i) => s.position.set(...at(i + 1))); const a = spin + 0.9;
    const p0 = at(0), peek = [p0[0] + 0.12 * cos(a), p0[1] + 0.12, p0[2] + 0.12 * sin(a)]; h.H.position.set(...peek); h.H.rotation.y = -(a + PI / 2); h.T.visible = floor(u * 16) % 2 === 0;
    const k = S(0.04, 0.72, u), x = -1.05 + 2.1 * k, inT = [0, 1, 2].some((i) => Math.abs(x - (-0.45 + i * 0.6)) < 0.2);
    let gap = 0; for (const c of [-0.15, 0.45]) if (Math.abs(x - c) < 0.14) gap = cos(((x - c) / 0.14) * PI / 2);
    rd.position.set(x, 0.17 + 0.42 * gap, 0.6); rd.scale.setScalar(u > 0.74 ? max(1e-3, rk * (1 - S(0.74, 0.8, u))) : rk); rd.visible = u < 0.8 || u > 0.96; if (u > 0.96) { rd.position.set(-1.05, 0.17, 0.6); rd.scale.setScalar(rk); }
    tubes.forEach((t, i) => { const gone = S(0.76 + i * 0.04, 0.82 + i * 0.04, u) * (1 - S(0.92, 0.99, u)); t.visible = gone < 0.95; t.scale.set(1, max(0.05, 1 - gone), 1); t.position.y = 0.2 * (1 - gone * 0.9); });
  } };
}
// ---- alarm clock
function clock() {
  const G = new THREE.Group(), T = '#26b8c8', T2 = '#146a78', brass = '#ffcf4a';
  const R = grp(G); R.rotation.y = 0.35; const B = grp(R, 0, 0.82, 0);
  const d = add(B, new THREE.CylinderGeometry(0.5, 0.5, 0.34, 28), T); d.rotation.x = PI / 2; const f = add(B, new THREE.CylinderGeometry(0.4, 0.4, 0.04, 28), PALE, 0, 0, 0.18); f.rotation.x = PI / 2;
  for (let k = 0; k < 12; k++) if (k % 3 === 0) ball(B, T2, 0.03, 0.33 * sin((k * TAU) / 12), 0.33 * cos((k * TAU) / 12), 0.2);
  const eyes = [-1, 1].map((s) => eye(B, s * 0.15, 0.09, 0.22, 0.095, [0, -0.1, 1])); const hand = grp(B, 0, -0.09, 0.22); rod(hand, INK, [0, 0, 0], [0, -0.22, 0], 0.028); const hand2 = grp(B, 0, -0.09, 0.22); rod(hand2, '#e0604f', [0, 0, 0], [0.17, 0, 0], 0.028); ball(B, INK, 0.05, 0, -0.09, 0.22);
  const bells = [-1, 1].map((s) => { const g = grp(B, s * 0.36, 0.48, 0); g.rotation.z = -s * 0.6; ball(g, brass, 0.19, 0, 0, 0, 1, 0.75, 1); ball(g, T2, 0.05, 0, 0.16, 0); return g; }); rod(B, T2, [0, 0.5, 0], [0, 0.68, 0], 0.035); ball(B, brass, 0.08, 0, 0.7, 0);
  const arms = [-1, 1].map((s) => { const g = grp(B, s * 0.48, -0.02, 0.05); rod(g, T2, [0, 0, 0], [s * 0.28, 0, 0], 0.05); ball(g, PALE, 0.11, s * 0.31, 0, 0); return g; });
  const legs = [-1, 1].map((s) => { const g = grp(R, s * 0.22, 0.42, 0); rod(g, T2, [0, 0, 0], [0, -0.3, 0], 0.085); ball(g, brass, 0.14, 0, -0.33, 0.06, 1.1, 0.65, 1.4); return g; });
  const ring = grp(B); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) rod(ring, '#fff3a0', [s * (0.54 + 0.02 * k), 0.54 + k * 0.13, 0], [s * (0.74 + 0.02 * k), 0.58 + k * 0.18, 0], 0.022);
  const zs = [0, 1].map(() => { const z = grp(G); rod(z, '#ffffff', [-0.09, 0.09, 0], [0.09, 0.09, 0], 0.025); rod(z, '#ffffff', [0.09, 0.09, 0], [-0.09, -0.09, 0], 0.025); rod(z, '#ffffff', [-0.09, -0.09, 0], [0.09, -0.09, 0], 0.025); return z; });
  return { G, tick(u) {
    const march = u < 0.55, sit = S(0.56, 0.68, u) * (1 - S(0.92, 0.98, u)), beat = (u * 6) % 1, side = floor(u * 6) % 2 ? 1 : -1;
    const slap = march ? sin(PI * S(0.1, 0.75, beat)) : 0;
    B.position.y = 0.82 - 0.36 * sit + (march ? 0.12 * Math.abs(sin(u * TAU * 3)) : 0.02 * sin(u * TAU * 5)); B.rotation.z = (march ? 0.14 * sin(u * TAU * 3) : 0) + 0.22 * sit;
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.position.y = 0.42 - 0.24 * sit + (march && s === side ? 0.26 * sin(PI * beat) : 0); l.rotation.x = -1.4 * sit; l.rotation.z = s * 0.4 * sit; });
    arms.forEach((a, i) => { const s = i ? 1 : -1, k = s === side ? slap : 0; a.rotation.z = s * (-0.35 + 1.55 * k - 0.6 * sit); });
    bells.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.z = -s * 0.6 + (march && s === side && beat > 0.4 ? 0.3 * sin(beat * TAU * 6) : 0); }); ring.visible = march && beat > 0.4 && beat < 0.75;
    hand.rotation.z = -floor(u * 6) * (TAU / 6) * (march ? 1 : 0); eyes.forEach((e) => e.shut(sit > 0.6));
    zs.forEach((z, i) => { const k = ((u - 0.68) / 0.24) * 1.6 - i * 0.5; z.visible = k > 0 && k < 1; z.position.set(0.6 + 0.25 * k + 0.1 * i, 1.0 + 0.6 * k, 0.3); z.scale.setScalar(0.6 + 0.8 * max(0, k)); });
  } };
}
// ---- hamster: the same ginger-and-cream face everywhere
const HAM = '#ee9a45', CREAM = '#fdf0d4';
function hamster(p) { // feet at y 0, nose along +x, head turned toward the viewer
  const g = grp(p), B = grp(g); ball(B, HAM, 0.3, -0.08, 0.33, 0, 1.15, 1, 1); ball(B, CREAM, 0.24, 0, 0.25, 0.03, 1.1, 0.85, 1.05); ball(B, CREAM, 0.07, -0.43, 0.3, 0);
  const H = grp(B, 0.2, 0.52, 0); H.rotation.y = -0.6; ball(H, HAM, 0.24, 0, 0, 0); ball(H, CREAM, 0.1, 0.19, -0.07, 0, 0.9, 0.8, 1.2); ball(H, '#ef7f9a', 0.045, 0.28, -0.04, 0); ball(H, CREAM, 0.08, 0.14, 0.14, 0, 0.8, 1.2, 0.55);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.18, 0.06, s * 0.13); const q = ball(e, INK, 0.062, 0, 0, 0); ball(e, '#ffffff', 0.022, 0.05, 0.028, s * 0.02); const lid = bx(e, INK, 0.06, 0.022, 0.13, 0.03, 0, 0); lid.visible = false; return { shut(k) { const c = k > 0.5; e.children.forEach((o) => { o.visible = !c; }); lid.visible = c; } }; });
  for (const s of [-1, 1]) { ball(H, HAM, 0.095, -0.05, 0.22, s * 0.17, 0.6, 1, 1); ball(H, '#ef9fb0', 0.055, -0.012, 0.22, s * 0.17, 0.5, 1, 1); }
  const cheeks = [-1, 1].map((s) => { const c = grp(H, 0.06, -0.1, s * 0.16); ball(c, CREAM, 0.12, 0, 0, 0); return c; });
  const paws = [[0.2, 1], [0.2, -1], [-0.2, 1], [-0.2, -1]].map(([x, s]) => { const f = grp(B, x, 0.12, s * 0.16); ball(f, '#f4a8b6', 0.075, 0.03, -0.07, 0, 1.4, 0.8, 1); return f; });
  return { g, B, H, eyes, cheeks, paws };
}
function hamJit() {
  const G = new THREE.Group(), cy = 0.98, R = 0.86, W = grp(G, -0.25, cy, 0), parts = [];
  for (const z of [-0.36, 0.36]) parts.push(add(W, new THREE.TorusGeometry(R, 0.04, 8, 40), '#35c8e8', 0, 0, z));
  for (let i = 0; i < 16; i++) { const a = (i * TAU) / 16; parts.push(rod(W, '#35c8e8', [R * cos(a), R * sin(a), -0.36], [R * cos(a), R * sin(a), 0.36], 0.022)); if (i % 2 === 0) parts.push(rod(W, '#35c8e8', [0, 0, -0.38], [R * cos(a), R * sin(a), -0.38], 0.025)); }
  for (const s of [-1, 1]) rod(G, '#9aa0c0', [-0.25 + s * 0.6, 0, -0.44], [-0.25, cy, -0.44], 0.05); ball(G, PALE, 0.09, -0.25, cy, -0.4);
  for (const z of [-0.36, 0.36]) ball(W, '#ffe14a', 0.11, 0, R, z);
  const h = hamster(G), lines = grp(G); for (let k = 0; k < 3; k++) rod(lines, '#ffd27a', [-0.75 - 0.1 * (k % 2), -0.18 + k * 0.2, 0], [-0.3, -0.18 + k * 0.2, 0], 0.03);
  return { G, tick(u) {
    const run = min(u, 0.72) / 0.72; W.rotation.z = -TAU * 4 * run * run + (u > 0.72 ? -TAU * (((u - 0.72) / 0.28) * (2 - (u - 0.72) / 0.28)) * 1 : 0);
    const col = u > 0.58 && u < 0.92 ? '#ff8a1e' : u > 0.44 && u < 0.97 ? '#c8a080' : '#35c8e8'; parts.forEach((o) => { o.material = m(col); });
    const shoot = S(0.68, 0.76, u), gone = u > 0.82, drop = S(0.88, 0.97, u);
    let x = -0.25, y = cy - R + 0.04, z = 0.02; if (u >= 0.68 && u < 0.88) { x = -0.25 + 1.5 * shoot; z = 0.02 + 0.85 * S(0.68, 0.71, u); y += 0.25 * sin(PI * shoot * 0.8); } if (u >= 0.88) y = cy - R + 0.04 + 1.0 * (1 - drop);
    h.g.position.set(x, y, z); h.g.visible = !(gone && u < 0.88); const k = u >= 0.68 && u < 0.82 ? max(1e-3, 1 - S(0.77, 0.82, u)) : 1; h.g.scale.setScalar(k);
    const f = u < 0.72 ? u * u * 45 : 0; h.paws.forEach((q, i) => { q.position.x = (i < 2 ? 0.2 : -0.2) + 0.13 * sin(TAU * f + (i % 2) * PI + (i > 1 ? PI : 0)); }); h.H.rotation.z = u < 0.68 ? 0.3 * sin(u * TAU * 5) : 0; h.B.position.y = u < 0.68 ? 0.09 * Math.abs(sin(TAU * f / 1)) : 0; h.g.rotation.z = u < 0.68 ? -0.22 * run : u < 0.88 ? -0.3 : 0;
    lines.visible = u >= 0.7 && u < 0.81; lines.position.set(x, y + 0.35, z);
  } };
}
function hamMm() {
  const G = new THREE.Group(), h = hamster(G); h.g.position.x = -0.45;
  const page = (p) => { const g = grp(p); bx(g, '#e8f4ff', 0.25, 0.23, 0.05, 0, 0, 0); for (const y of [0.07, 0, -0.07]) bx(g, '#3b78c8', 0.2, 0.03, 0.07, 0, y, 0); return g; };
  const Q = [0, 1, 2, 3].map(() => page(G)), block = grp(G); ball(block, '#c455d8', 0.2, 0, 0, 0); for (const s of [-1, 1]) eye(block, -0.08, 0.04, 0.14 + s * 0.06, 0.055, [-0.6, 0, 1]);
  return { G, tick(u) {
    const bump = S(0.66, 0.7, u), packed = [0, 1, 2, 3].reduce((n, i) => n + S(0.1 + i * 0.12, 0.17 + i * 0.12, u), 0) * (1 - bump);
    h.cheeks.forEach((c, i) => { const k = 1 + 0.24 * packed; c.scale.setScalar(k); c.position.z = (i ? 1 : -1) * (0.16 + 0.04 * packed); c.position.y = -0.1 - 0.035 * packed; c.position.x = 0.05; });
    h.B.scale.set(1 + 0.02 * packed, 1 + 0.03 * sin(u * TAU * 12) * (u < 0.6 ? 1 : 0), 1); h.H.rotation.z = 0.12 * sin(u * TAU * 8) * (u < 0.6 ? 1 : 0) + 0.45 * hump(0.66, 0.76, u);
    h.g.position.x = -0.45 - 0.18 * hump(0.66, 0.8, u); h.g.position.y = 0.25 * hump(0.66, 0.76, u);
    Q.forEach((q, i) => {
      const t = S(0.04 + i * 0.12, 0.16 + i * 0.12, u), fly = S(0.68, 0.82, u), sx = 0.72, sy = 0.14 + i * 0.3, a = -0.4 + i * 1.3;
      q.visible = true; q.scale.setScalar(1); q.rotation.set(0, -0.3, 0);
      if (u < 0.68) { q.position.set(sx + (-0.1 - sx) * t, sy + (0.45 - sy) * t + 0.3 * sin(PI * t), 0.15 * t); q.scale.setScalar(max(1e-3, 1 - S(0.75, 1, t))); q.visible = t < 0.98; }
      else if (u < 0.88) { q.position.set(-0.4 + cos(a) * 0.95 * fly, max(0.16, 0.45 + (0.35 + 0.14 * i) * sin(PI * fly * 0.9) - 0.4 * fly), sin(a) * 0.5 * fly); q.rotation.z = fly * (i + 2); }
      else { const k = S(0.9, 0.98, u); q.position.set(sx, sy, 0); q.scale.setScalar(max(1e-3, k)); q.visible = k > 0.02; }
    });
    const come = S(0.52, 0.66, u), away = S(0.68, 0.84, u); block.visible = u > 0.5 && u < 0.86; block.position.set(1.35 - 1.5 * come + 1.3 * away, 0.2 + 0.7 * sin(PI * come) + 0.4 * sin(PI * away), 0.45); block.scale.setScalar(max(1e-3, 1 - S(0.78, 0.86, u)));
  } };
}
function hamCmos() {
  const G = new THREE.Group(), h = hamster(G); h.g.position.set(-0.1, 0.1, 0);
  bx(G, '#4a5890', 0.95, 0.1, 0.75, -0.1, 0.05, 0); // its island
  for (let k = -3; k <= 3; k += 2) for (const s of [-1, 1]) rod(G, '#c8d0f0', [-0.1 + k * 0.13, 0.04, s * 0.37], [-0.1 + k * 0.13, 0.04, s * 0.5], 0.025);
  rod(G, '#8890b0', [-0.95, 0, -0.2], [-0.95, 1.25, -0.2], 0.04); const bulb = ball(G, '#fff27a', 0.17, -0.95, 1.38, -0.2), rays = grp(G, -0.95, 1.38, -0.2); for (let k = 0; k < 8; k++) { const a = (k * TAU) / 8; rod(rays, '#fff27a', [cos(a) * 0.23, sin(a) * 0.23, 0], [cos(a) * 0.34, sin(a) * 0.34, 0], 0.022); }
  const loose = [0, 1, 2, 3].map(() => ball(G, '#43f0ff', 0.08, 0, 0, 0));
  const held = h.cheeks.map((c, i) => { const s = i ? 1 : -1; return [[0.1, 0.02, s * 0.07], [0.04, -0.07, s * 0.11], [0.05, 0.08, s * 0.1]].map((q) => ball(c, '#43f0ff', 0.046, ...q)); });
  const zs = [0, 1].map(() => { const z = grp(G); rod(z, '#ffffff', [-0.08, 0.08, 0], [0.08, 0.08, 0], 0.022); rod(z, '#ffffff', [0.08, 0.08, 0], [-0.08, -0.08, 0], 0.022); rod(z, '#ffffff', [-0.08, -0.08, 0], [0.08, -0.08, 0], 0.022); return z; });
  return { G, tick(u) {
    const dark = u > 0.46 && u < 0.86, sleep = S(0.48, 0.56, u) * (1 - S(0.86, 0.9, u));
    bulb.material = m(dark ? '#4a4660' : '#fff27a'); rays.visible = !dark;
    const got = [0, 1, 2, 3].reduce((n, i) => n + S(0.06 + i * 0.08, 0.14 + i * 0.08, u), 0) / 4, full = u > 0.92 ? max(got, 1 - 0 * u) : got;
    const fill = u < 0.06 ? 1 : full; // cheeks stay full round the loop's end
    h.cheeks.forEach((c, i) => { c.scale.setScalar(1.2 + 0.2 * fill); c.position.set(0.04, -0.13, (i ? 1 : -1) * 0.2); });
    held.forEach((e) => e.forEach((b, k) => { b.visible = true; b.scale.setScalar(1 + 0.25 * sin(u * TAU * 8 + k * 2)); }));
    loose.forEach((b, i) => { const t = S(0.06 + i * 0.08, 0.16 + i * 0.08, u); b.visible = u > 0.02 && t < 0.97 && u < 0.45; b.position.set(0.95 - 0.7 * t, 0.3 + i * 0.3 - (i * 0.3 - 0.35) * t + 0.3 * sin(PI * t), 0.35 + 0.05 * sin(u * TAU * 9 + i)); });
    const gulp = u < 0.45 ? sin(u * TAU * 9) : 0; h.eyes.forEach((e) => e.shut(sleep > 0.5)); h.H.rotation.z = -0.4 * sleep + 0.28 * gulp; h.H.position.y = 0.52 - 0.1 * sleep; h.B.scale.set(1 + 0.08 * sleep, 1 - 0.14 * sleep + 0.05 * sin(u * TAU * 6) * sleep, 1); h.g.position.y = 0.1 + 0.18 * hump(0.87, 0.95, u);
    zs.forEach((z, i) => { const k = ((u - 0.55) / 0.3) * 1.6 - i * 0.5; z.visible = k > 0 && k < 1; z.position.set(0.45 + 0.2 * k, 0.95 + 0.5 * k, 0.3); z.scale.setScalar(0.7 + 0.7 * max(0, k)); });
  } };
}
for (const [id, a] of Object.entries({ 'cow-kernel-mm': [cowCow, 1.3, 0.65], 'cow-ept': [cowMerge, 1.3, 0.65], 'hedgehog-kernel-block': [hedgehog, 1.35, 0.55], 'jumping-spider-kernel-block': [spider, 1.35, 0.9], 'sheep-kernel-sched': [sheep, 1.3, 0.35], 'moulting-snake-kernel-arch': [snakeArch, 1.4, 0.35], 'moulting-snake-kernel-vfs': [snakeVfs, 1.4, 0.95], 'tick-clock-kernel-arch': [clock, 1.15, 0.85], 'hamster-jit': [hamJit, 1.35, 0.95], 'hamster-kernel-mm': [hamMm, 1.15, 0.65], 'hamster-cmos': [hamCmos, 1.25, 0.8] })) sketch(id, ...a);

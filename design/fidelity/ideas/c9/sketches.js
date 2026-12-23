// Set c9: silicon lattice, band gap, Landauer limit. Simple critters: one body, one trait. Each root is turned to the camera,
// so x is right on screen, y up, z toward the viewer.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const tint = (o, a, b, k) => o.material.color.set(a).lerp(new THREE.Color(b), min(1, max(0, k)));
const free = (o) => { o.userData.detached = true; return o; };
const hide = (o, s) => o.scale.setScalar(max(0.001, s));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-3, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const extrude = (pts, depth, holes = []) => { const sh = (q) => { const s = new THREE.Shape(); q.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; }; const s = sh(pts); for (const h of holes) s.holes.push(sh(h)); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return g; };
const slab = (p, c, x = 0, y = 0, z = 0) => add(p, new THREE.BufferGeometry(), c, x, y, z);
const reshape = (o, pts, depth, holes) => { o.geometry.dispose(); o.geometry = extrude(pts, depth, holes); };
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.66); return { e, q, look(a, b) { q.position.set(a * r * 0.5, b * r * 0.5, r * 0.68); } }; };

// ---- silicon lattice: the golden stencil, on its own
function stencil() {
  const { G, R } = stage();
  const GOLD = '#f2b53a', GOLD2 = '#b3761c', GLOW = '#fff6a8';
  const F = grp(R, 0, 0.82, -0.1);
  const body = slab(F, GOLD);
  const core = own(slab(F, GLOW, 0, 0, -0.04));
  const ears = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => ({ x, y, g: ball(F, GOLD, 0.15, x * 0.48, y * 0.48, 0), h: ball(F, GOLD2, 0.065, x * 0.48, y * 0.48, 0.12) }));
  const eyes = [-1, 1].map((k) => eye(F, k * 0.15, 0.4, 0.16, 0.1));
  const legs = [-1, 1].map((k) => ({ k, a: link(R, GOLD2, 0.065), f: ball(R, GOLD2, 0.13, 0, 0.07, 0, 1.4, 0.55, 1.1) }));
  const floor = free(grp(R, 0, 0.02, 0.66)); floor.rotation.x = -Math.PI / 2 + 0.22; const light = slab(floor, GLOW);
  return { G, tick(u) {
    const walk = env(u, 0, 0.04, 0.24, 0.28) + env(u, 0.72, 0.76, 0.96, 1);
    const x = L(-0.3, 0.3, S(0.02, 0.27, u)) - 0.6 * S(0.74, 0.98, u);
    const k = S(0.42, 0.5, u) * (1 - S(0.7, 0.78, u)), pinch = bump(u, 0.34, 0.45), joy = env(u, 0.5, 0.56, 0.64, 0.7);
    const step = u * TAU * 16;
    const fy = 0.82 + 0.02 * sin(u * TAU * 6) + 0.05 * walk * Math.abs(sin(step)) - 0.08 * pinch + 0.1 * bump(u, 0.5, 0.58) + 0.08 * bump(u, 0.58, 0.66);
    F.position.set(x, fy, -0.1); F.rotation.z = 0.08 * walk * sin(step); F.scale.set(1 + 0.06 * pinch, 1 - 0.07 * pinch, 1);
    const h = 0.21, e = 0.006 + 0.11 * k, t = 0.012 + 0.09 * k;
    const hole = [[-h, -h], [-h, -h - e], [-h + t, -h - e], [-h + t, -h], [h - t, -h], [h - t, -h - e], [h, -h - e], [h, -h], [h + e, -h], [h + e, -h + t], [h, -h + t], [h, h - t], [h + e, h - t], [h + e, h], [h, h], [h, h + e], [h - t, h + e], [h - t, h], [-h + t, h], [-h + t, h + e], [-h, h + e], [-h, h], [-h - e, h], [-h - e, h - t], [-h, h - t], [-h, -h + t], [-h - e, -h + t], [-h - e, -h]];
    reshape(body, [[-0.46, -0.46], [0.46, -0.46], [0.46, 0.46], [-0.46, 0.46]], 0.2, [hole]);
    reshape(core, [[-0.36, -0.36], [0.36, -0.36], [0.36, 0.36], [-0.36, 0.36]], 0.05);
    tint(core, '#c98a2a', GLOW, 0.55 + 0.25 * sin(u * TAU * 5) + 0.4 * k);
    ears.forEach((a) => a.g.scale.setScalar(1 + 0.3 * pinch));
    eyes.forEach((q) => { q.e.scale.y = blink(u, 6, 0.12, 0.66, 0.9) * (1 - 0.8 * pinch) * (1 - 0.6 * joy); q.look(0.5 * walk * (u < 0.5 ? 1 : -1), -0.9 * env(u, 0.28, 0.33, 0.66, 0.72)); });
    // the light it casts: a wobbling blob that snaps into a square
    const pts = []; for (let i = 0; i < 64; i++) { const a = i / 64 * TAU, c = cos(a), s = sin(a), sq = 0.42 / max(Math.abs(c), Math.abs(s)); const rd = 0.36 + 0.06 * sin(a * 3 + u * TAU * 4) + 0.035 * sin(a * 5 - u * TAU * 3); const r = L(rd, sq, k); pts.push([c * r, s * r]); }
    reshape(light, pts, 0.02); floor.position.x = x;
    legs.forEach((l) => { const up = walk * max(0, sin(step + (l.k > 0 ? Math.PI : 0))) * 0.1, fx = x + l.k * 0.4; VB.set(l.k * 0.4, -0.45, 0).applyEuler(F.rotation).add(F.position); place(l.a, VB.toArray(), [fx, 0.09 + up, -0.1]); l.f.position.set(fx, 0.07 + up, -0.07); });
  } };
}
sketch('li-opc-litho--simple', stencil, 1.13, 0.6, 0, 6);

// ---- silicon lattice: the tin drop, on its own
function drop() {
  const { G, R } = stage();
  const SIL = '#dce6f2', TIN = '#8a97ad', VIO = '#c05cff', VIO2 = '#f1d4ff';
  const D = grp(R); const skin = own(ball(D, SIL, 0.46, 0, 0, 0));
  const shine = ball(D, '#ffffff', 0.095, -0.22, 0.24, 0.36);
  const eyes = [-1, 1].map((k) => eye(D, k * 0.17, 0.02, 0.42, 0.12));
  const hat = free(grp(R)); rod(hat, TIN, [0, 0, 0], [0, 0.09, 0], 0.28, 0.28); rod(hat, TIN, [0, 0.09, 0], [0, 0.33, 0], 0.17, 0.1); rod(hat, '#5d6880', [0, 0.33, 0], [0, 0.42, 0], 0.13, 0.13);
  const star = free(grp(R, 0, 0.55, 0)); ball(star, VIO2, 0.3, 0, 0, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, l = i % 2 ? 0.55 : 0.78; rod(star, VIO, [cos(a) * 0.18, sin(a) * 0.18, 0], [cos(a) * l, sin(a) * l, 0], 0.11, 0.006); }
  return { G, tick(u) {
    const crouch = env(u, 0.22, 0.28, 0.3, 0.33), air = S(0.3, 0.47, u), flat = S(0.455, 0.49, u) * (1 - S(0.6, 0.64, u));
    const pop = S(0.6, 0.66, u), born = S(0.76, 0.95, u), size = u < 0.7 ? 1 - S(0.59, 0.64, u) : born;
    const br = sin(u * TAU * 6), stretch = 0.22 * sin(Math.PI * air) - 0.2 * crouch + 0.05 * br * (1 - flat);
    const sy = (1 + stretch) * (1 - 0.74 * flat), sxz = 1 - stretch * 0.5;
    const hop = 0.58 * sin(Math.PI * air);
    D.position.set(0, 0.46 * sy * size + hop, 0); D.scale.set(max(0.001, size * sxz * (1 + 0.8 * flat)), max(0.001, size * sy), max(0.001, size * sxz));
    D.rotation.z = 0.07 * sin(u * TAU * 2) * (1 - flat);
    tint(skin, SIL, VIO2, S(0.54, 0.6, u) * (1 - S(0.68, 0.72, u)));
    hide(shine, 1 - flat);
    const wary = env(u, 0.52, 0.55, 0.58, 0.6);
    eyes.forEach((e, i) => { e.e.scale.set(1 + 0.2 * flat, max(0.05, blink(u, 6, 0.1, 0.98) * (1 + 0.35 * wary)), 1); e.look(sin(u * TAU) * 0.3, air > 0 && air < 1 ? cos(Math.PI * air) : -0.2); });
    // the hat rides the drop, is thrown up by the pop and lands on the next one
    const top = D.position.y + 0.45 * D.scale.y - 0.03, f = S(0.6, 0.9, u);
    const rest = 0.46 * 2 - 0.03;
    let hy = top;
    if (u >= 0.6) hy = L(0.2, rest, S(0.8, 0.95, u)) + 1.25 * sin(Math.PI * f) * (1 - 0.15 * f);
    if (u >= 0.6 && u < 0.66) hy = L(top, hy, S(0.6, 0.66, u));
    if (u >= 0.9) hy = max(hy, top);
    hat.position.set(0.22 * sin(Math.PI * f), hy, 0); hat.rotation.z = -0.8 * sin(Math.PI * f) + 0.05 * sin(u * TAU * 4);
    hide(star, pop * (1 - S(0.68, 0.8, u)) * (1 + 0.1 * sin(u * TAU * 20))); star.rotation.z = u * TAU * 2;
  } };
}
sketch('li-droplet-litho--simple', drop, 1.26, 0.98, 0, 6);

// ---- band gap: the propeller lantern that only blazes sideways
function lantern() {
  const { G, R } = stage();
  const FR = '#f2c14e', FR2 = '#a8741f', FIRE = '#fff6b0';
  const B = grp(R);
  for (const x of [-0.28, 0.28]) for (const z of [-0.2, 0.2]) rod(B, FR, [x, 0.06, z], [x, 0.66, z], 0.045);
  bx(B, FR, 0.72, 0.11, 0.54, 0, 0.05, 0); bx(B, FR, 0.72, 0.11, 0.54, 0, 0.67, 0); rod(B, FR2, [0, 0.7, 0], [0, 0.9, 0], 0.3, 0.06);
  const vane = grp(B, 0, 0.9, 0); rod(vane, FR2, [0, -0.02, 0], [0, 0.15, 0], 0.035); const prop = grp(vane, 0, 0.15, 0); for (const k of [-1, 1]) ball(prop, FR, 0.2, k * 0.2, 0, 0, 1, 0.28, 0.55);
  const fl = grp(B, 0, 0.32, 0); const flame = own(ball(fl, FIRE, 0.23, 0, 0, 0, 1, 1.05, 0.9)); const tip = own(ball(fl, FIRE, 0.12, 0, 0.21, 0, 0.8, 1.4, 0.8));
  const eyes = [-1, 1].map((k) => eye(fl, k * 0.09, 0.02, 0.18, 0.078));
  const rays = free(grp(B, 0, 0.36, -0.28)); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; rod(rays, FIRE, [cos(a) * 0.5, sin(a) * 0.5, 0], [cos(a) * (i % 2 ? 0.66 : 0.76), sin(a) * (i % 2 ? 0.66 : 0.76), 0], 0.05, 0.016); }
  return { G, tick(u) {
    const d1 = S(0.34, 0.5, u), d2 = S(0.84, 1, u), x = L(L(-0.43, 0.43, d1), -0.43, d2);
    const go = sin(Math.PI * d1) + sin(Math.PI * d2), dir = sin(Math.PI * d1) > sin(Math.PI * d2) ? sin(Math.PI * d1) : -sin(Math.PI * d2);
    // still alight a moment after each dart
    const lit = max(env(u, 0.36, 0.41, 0.52, 0.62), S(0.86, 0.91, u), 1 - S(0.02, 0.12, u));
    const bob = sin(u * TAU * 6) * (1 - min(1, go));
    B.position.set(x, 0.62 + 0.2 * bob, 0); B.rotation.z = -0.3 * dir + 0.04 * sin(u * TAU * 3);
    prop.rotation.y = u * TAU * 14;
    const fs = 0.82 + 0.45 * lit + 0.04 * sin(u * TAU * 23); fl.scale.setScalar(fs); fl.position.y = 0.32 + 0.05 * lit;
    tint(flame, '#d9772e', FIRE, lit); tint(tip, '#d9772e', FIRE, lit);
    hide(rays, lit * (1 + 0.07 * sin(u * TAU * 18))); rays.rotation.z = u * TAU;
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.2, 0.7) * (1 - 0.35 * (1 - lit)); e.look(dir, -0.4 * (1 - lit)); });
  } };
}
sketch('bg-sidestep-bandgap--simple', lantern, 1.12, 1.05, 0, 6);

// ---- band gap: four glass balls stacked like a toy, each lighting its own colour
function stack() {
  const { G, R } = stage();
  const SPEC = [[0.48, '#ff4a4a'], [0.37, '#ffb52e'], [0.28, '#43d860'], [0.21, '#3f7dff']];
  const balls = SPEC.map(([r, col]) => { const g = free(grp(R)); const skin = own(ball(g, '#a9bcd8', r, 0, 0, 0)); ball(g, '#ffffff', r * 0.17, -r * 0.45, r * 0.45, r * 0.75); return { r, col, g, skin }; });
  const E = free(grp(R)); const eyes = [-1, 1].map((k) => eye(E, k * 0.1, 0, 0, 0.1));
  return { G, tick(u) {
    let under = 0;
    balls.forEach((b, i) => {
      const hop = bump(u, 0.05 + i * 0.025, 0.19 + i * 0.025) + bump(u, 0.23 + i * 0.025, 0.37 + i * 0.025);
      const on = S(0.45 + i * 0.08, 0.51 + i * 0.08, u) * (1 - S(0.85, 0.93, u)), pop = bump(u, 0.45 + i * 0.08, 0.55 + i * 0.08);
      const s = 1 + 0.15 * pop, cy = under + b.r * s + 0.11 * hop + 0.06 * pop - (i ? 0.025 : 0);
      const x = 0.07 * i * sin(u * TAU * 3 - i * 0.9);
      b.g.position.set(x, cy, 0); b.g.scale.set(s, s * (1 + 0.012 * sin(u * TAU * 6 - i)), s);
      tint(b.skin, '#a9bcd8', b.col, on);
      under = cy + b.r * s;
    });
    const t = balls[3].g.position; E.position.set(t.x, t.y + 0.05, 0.19);
    const up = env(u, 0.78, 0.82, 0.88, 0.92);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.02, 0.42, 0.95); e.look(sin(u * TAU * 2) * 0.5 * (1 - up), -env(u, 0.46, 0.5, 0.56, 0.6) + up * 0.5); });
  } };
}
sketch('bg-dots-bandgap--simple', stack, 1.5, 1.35, 0, 6);

// ---- band gap: the tall stool that strolls over embers
function stool() {
  const { G, R } = stage();
  const TALL = '#57d0c4', TALL2 = '#2b8d86', MARB = '#fff06a', HOT = '#ff5a2a';
  const B = grp(R);
  bx(B, TALL, 0.9, 0.11, 0.6, 0, 0.66, 0.02); bx(B, TALL, 0.68, 0.13, 0.48, 0, 1.76, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) rod(B, TALL2, [sx * 0.34, 0.62, sz * 0.2], [sx * 0.27, 1.74, sz * 0.17], 0.045);
  const d = eye(B, 0, 1.24, 0.22, 0.23); torus(d.e, TALL2, 0.24, 0.045, 0, 0, 0.02); bx(B, TALL, 0.64, 0.09, 0.1, 0, 1.24, 0.13);
  const marble = free(ball(B, MARB, 0.15, 0, 0.865, 0.18));
  const legs = [[-1, 1, 0], [1, 1, 0.5], [-1, -1, 0.5], [1, -1, 0]].map(([sx, sz, ph]) => ({ sx, sz, ph, a: link(R, TALL2, 0.055), f: ball(R, TALL2, 0.09, 0, 0, 0, 1.4, 0.7, 1) }));
  const embers = [...Array(6)].map((_, i) => { const g = free(grp(R, 0, 0, i % 2 ? 0.42 : -0.38)); ball(g, HOT, 0.11, 0, 0.02, 0, 1.3, 0.55, 1); rod(g, '#ffc23a', [0, 0.03, 0], [0, 0.22, 0], 0.055, 0.004); return g; });
  return { G, tick(u) {
    const ph = u * 5; // five strides
    B.position.set(0, 0.025 * Math.abs(sin(ph * TAU)), 0); B.rotation.z = 0.015 * sin(ph * TAU);
    legs.forEach((l) => { const c = ((ph + l.ph) % 1 + 1) % 1, fwd = c < 0.5 ? L(0.18, -0.18, c * 2) : -0.18 * cos(Math.PI * (c - 0.5) * 2), lift = c < 0.5 ? 0 : 0.17 * sin(Math.PI * (c - 0.5) * 2); const x = l.sx * 0.36 + fwd, z = l.sz * 0.22; place(l.a, [l.sx * 0.34 + B.position.x, 0.64 + B.position.y, z * 0.92], [x, 0.07 + lift, z]); l.f.position.set(x + 0.04, 0.065 + lift, z); });
    embers.forEach((g, i) => { const c = (u * 2 + i / 6) % 1, x = L(1.3, -1.3, c); g.position.x = x; g.scale.setScalar(max(0.001, S(0, 0.14, c) * (1 - S(0.86, 1, c)) * (1 + 0.18 * sin(u * TAU * 17 + i * 2)))); });
    d.look(0.7, -0.15 - 0.6 * env(u, 0.45, 0.5, 0.62, 0.68));
    d.e.scale.set(1, blink(u, 5, 0.72) * (1 - 0.9 * env(u, 0.7, 0.73, 0.76, 0.8)), 1);
  } };
}
sketch('bg-wide-bandgap--simple', stool, 1.18, 1.0, 0, 5);

// ---- Landauer limit: a ball that grows a tile for what it swallows
function hoard() {
  const { G, R } = stage();
  const TILE = '#31498c', EDGE = '#66d9ff', NEW = '#eaffff', BIT = '#fff06a';
  const N = 26, B = grp(R), Tilt = grp(B); Tilt.rotation.x = 0.75; Tilt.rotation.z = -0.35;
  const inner = ball(Tilt, '#0a0c22', 0.5, 0, 0, 0);
  const tiles = [...Array(N + 1)].map((_, i) => { const g = grp(Tilt); const face = own(bx(g, TILE, 0.235, 0.235, 0.05, 0, 0, 0)); bx(g, EDGE, 0.285, 0.285, 0.025, 0, 0, -0.008); return { g, face }; });
  const big = eye(B, 0, 0, 0, 0.19);
  const spark = free(grp(R)); ball(spark, BIT, 0.11, 0, 0, 0); for (const a of [0, 0.8, 1.6, 2.4]) rod(spark, '#ffffff', [-0.21, 0, 0], [0.21, 0, 0], 0.022).rotation.z = a + Math.PI / 2;
  const V = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  return { G, tick(u) {
    const grow = S(0.4, 0.52, u), back = S(0.78, 0.97, u), k = grow * (1 - back), gulp = bump(u, 0.34, 0.45);
    const br = sin(u * TAU * 4);
    const rad = 0.72 * (1 + 0.2 * k) * (1 + 0.025 * br + 0.1 * gulp);
    const x = -0.12, y = 1.0 + 0.07 * sin(u * TAU * 2);
    B.position.set(x, y, 0); B.scale.set(1 + 0.1 * gulp, 1 - 0.09 * gulp, 1); inner.scale.setScalar(rad * 0.975 / 0.5);
    Tilt.rotation.y = 0.3 * sin(u * TAU);
    const n = N + k;
    tiles.forEach((t, i) => {
      const h = -1 + 2 * (i + 0.5) / n, r = Math.sqrt(max(0, 1 - h * h)), a = i * 2.39996, last = i === N;
      V.set(r * cos(a), max(-1, min(1, h)), r * sin(a)).normalize(); t.g.position.copy(V).multiplyScalar(rad); t.g.quaternion.setFromUnitVectors(Z, V);
      hide(t.g, (last ? k * (1.35 + 0.4 * bump(u, 0.45, 0.6)) : 1) * (rad / 0.62));
      if (last) tint(t.face, TILE, NEW, k);
    });
    const see = env(u, 0.06, 0.14, 0.34, 0.4), proud = env(u, 0.5, 0.56, 0.72, 0.78);
    const dir = V.set(0.2 + 0.6 * see - 0.25 * proud, 0.05 + 0.55 * proud, 1).normalize();
    big.e.position.copy(dir).multiplyScalar(rad + 0.06); big.e.quaternion.setFromUnitVectors(Z, dir);
    big.e.scale.set(1 + 0.2 * see, (1 + 0.2 * see) * blink(u, 6, 0.04, 0.68, 0.92) * (1 - 0.85 * gulp), 1); big.look(0.3 * see, -0.2 * sin(u * TAU * 3));
    const come = S(0.05, 0.4, u);
    spark.position.set(L(1.2, x + rad * 0.4, come), L(1.75, y, come) + 0.22 * sin(Math.PI * come), L(0.2, rad * 0.8, come)); spark.rotation.z = u * TAU * 4;
    hide(spark, S(0.04, 0.11, u) * (1 - S(0.36, 0.41, u)));
  } };
}
sketch('la-hide-landauer--simple', hoard, 1.24, 1.04, 0, 6);

// ---- Landauer limit: a glass bead that always settles in the left hollow
function bead() {
  const { G, R } = stage();
  const SAD = '#5566b8', LIP = '#a9b8ff', GL = '#d8f4ff', WARM = '#ff8a3c';
  const curve = (x) => { const a = Math.abs(x); return a < 0.55 ? 0.2 + 0.36 * cos((a / 0.55) * Math.PI / 2) ** 2 : 0.2 + 2.2 * (a - 0.55) ** 2; };
  const pts = []; for (let i = 0; i <= 48; i++) { const x = -1.02 + i * 0.0425; pts.push([x, curve(x)]); }
  add(R, extrude([[-1.02, 0], [1.02, 0], ...pts.slice().reverse()], 0.56), SAD);
  add(R, extrude([...pts.map(([x, y]) => [x, y - 0.05]), ...pts.slice().reverse().map(([x, y]) => [x, y + 0.012])], 0.6), LIP);
  const B = grp(R); const skin = own(ball(B, GL, 0.33, 0, 0, 0)); const shine = ball(B, '#ffffff', 0.07, -0.19, 0.17, 0.22); const E = eye(B, 0.02, 0.03, 0.27, 0.15);
  const rings = free(torus(R, WARM, 0.36, 0.045, -0.55, 0.6, 0));
  // where it is, as (time, x): a small rock, a big one over the hump, and back, settling on the left
  const WAY = [[0, -0.55], [0.08, -0.55], [0.15, -0.3], [0.22, -0.72], [0.34, 0.55], [0.43, 0.76], [0.5, 0.52], [0.63, -0.76], [0.7, -0.4], [0.76, -0.62], [0.81, -0.55], [1, -0.55]];
  const at = (u) => { let i = 0; while (i < WAY.length - 2 && u > WAY[i + 1][0]) i++; const [a, p] = WAY[i], [b, q] = WAY[i + 1]; return L(p, q, S(a, b, u)); };
  return { G, tick(u) {
    const x = at(u), dx = (curve(x + 0.01) - curve(x - 0.01)) / 0.02, n = Math.hypot(dx, 1);
    const land = bump(u, 0.79, 0.87);
    // sit on the surface along its normal, so it rests in the hollow and never sinks into the hump
    B.position.set(x - 0.33 * dx / n * 0.6, curve(x) + 0.34 + 0.07 * max(0, -cos(x / 0.55 * Math.PI)) * 0 + 0.04 * Math.abs(dx) + 0.006 * sin(u * TAU * 6), 0.02);
    B.scale.set(1 + 0.08 * land, 1 - 0.1 * land + 0.012 * sin(u * TAU * 6), 1);
    tint(skin, GL, '#ffb472', env(u, 0.6, 0.86, 0.88, 0.995));
    const rest = env(u, 0.82, 0.86, 0.96, 1);
    E.e.scale.y = blink(u, 6, 0.05, 0.45) * (1 - 0.75 * rest); E.look(max(-1, min(1, (at(min(1, u + 0.04)) - x) * 6)), -0.2);
    // the ring starts small inside the warm bead and rises out of it
    const t = min(1, max(0, (u - 0.72) / 0.275)); rings.position.set(-0.55, 0.56 + 0.85 * S(0, 1, t), 0.02); rings.rotation.x = 1.15; hide(rings, S(0, 0.45, t) * (1 - S(0.7, 1, t)) * (0.7 + 0.8 * t));
  } };
}
sketch('la-tweezer-landauer--simple', bead, 1.02, 0.72, 0, 6);

// ---- silicon lattice: a bunny suit holding in a sneeze
function bunny() {
  const { G, R } = stage();
  const WHITE = '#f4f6ff', SEAM = '#b9c0e0', SKIN = '#f0b896', BOOT = '#8d96c8';
  const B = grp(R);
  const body = grp(B, 0, 0.18, 0);
  ball(body, WHITE, 0.4, 0, 0.3, 0, 1, 1.05, 0.85); torus(body, SEAM, 0.37, 0.028, 0, 0.3, 0).rotation.x = Math.PI / 2;
  const head = grp(body, 0, 0.86, 0); const hood = ball(head, WHITE, 0.43, 0, 0, 0, 1, 1, 0.92);
  const face = grp(head, 0, -0.02, 0.33); ball(face, SEAM, 0.3, 0, 0, -0.015, 1.02, 0.66, 0.42); ball(face, SKIN, 0.27, 0, 0, 0.02, 1, 0.58, 0.45);
  const eyes = [-1, 1].map((k) => eye(face, k * 0.11, 0.005, 0.12, 0.085));
  const arms = [-1, 1].map((k) => { const g = grp(body, k * 0.33, 0.47, 0.05); rod(g, WHITE, [0, 0, 0], [k * 0.18, -0.24, 0.05], 0.1, 0.085); ball(g, SEAM, 0.11, k * 0.19, -0.27, 0.05); return g; });
  const feet = [-1, 1].map((k) => ({ k, o: ball(B, BOOT, 0.17, k * 0.2, 0.11, 0.06, 1, 0.66, 1.3) }));
  const puff = free(grp(face, 0, -0.1, 0.16));
  const bits = [-1, 0, 1].map((k) => rod(puff, '#d5e8ff', [k * 0.16, -0.06 - 0.04 * (1 - Math.abs(k)), 0], [k * 0.34, -0.17 - 0.08 * (1 - Math.abs(k)), 0.03], 0.03, 0.012));
  return { G, tick(u) {
    const w1 = env(u, 0, 0.03, 0.19, 0.22), w2 = env(u, 0.68, 0.72, 0.91, 0.94), walk = w1 + w2;
    const x = L(-0.24, 0.24, S(0.01, 0.21, u)) - 0.48 * S(0.7, 0.93, u);
    const face_ = 0.45 - 0.9 * S(0.66, 0.73, u) + 0.9 * S(0.93, 0.99, u);
    const step = u * TAU * 15;
    const hold = S(0.28, 0.5, u) * (1 - S(0.53, 0.55, u)), sneeze = env(u, 0.535, 0.56, 0.585, 0.64), shake = env(u, 0.36, 0.44, 0.51, 0.54);
    B.position.set(x, 0, 0); B.rotation.y = face_;
    body.position.y = 0.18 + 0.04 * walk * Math.abs(sin(step));
    body.rotation.z = 0.11 * walk * sin(step) + 0.025 * shake * sin(u * TAU * 40);
    body.rotation.x = -0.22 * hold + 0.4 * sneeze;
    body.scale.set(1 + 0.1 * hold + 0.02 * sin(u * TAU * 5), 1 + 0.06 * hold - 0.16 * sneeze, 1 + 0.08 * hold);
    hood.scale.set(1 + 0.3 * sneeze, 1 + 0.2 * sneeze, 0.92 + 0.2 * sneeze);
    head.position.y = 0.86 + 0.05 * hold - 0.05 * sneeze;
    face.position.z = 0.33 + 0.1 * sneeze;
    arms.forEach((a, i) => { const k = i ? 1 : -1; a.rotation.z = k * (0.7 * hold - 0.2 * sneeze) + 0.3 * walk * sin(step); a.rotation.x = -0.5 * walk * k * sin(step) - 0.6 * hold; });
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.12, 0.66, 0.96) * (1 - 0.82 * max(S(0.42, 0.5, u) * (1 - S(0.6, 0.66, u)), sneeze)); e.look(0.3, 0.6 * env(u, 0.27, 0.32, 0.38, 0.44)); });
    feet.forEach((f) => { f.o.position.y = 0.11 + walk * 0.1 * max(0, sin(step + (f.k > 0 ? Math.PI : 0))); });
    hide(puff, sneeze);
  } };
}
sketch('bunny-suit-litho', bunny, 1.02, 0.82, 0, 6);

// ---- silicon lattice: a disc with one flat side
function wafer() {
  const { G, R } = stage();
  const DISC = '#9b7bf0', RIM = '#5a3fae', A = '#7ff0ff', B_ = '#ff9ad5';
  const r = 0.72, half = 0.85, pts = [];
  for (let i = 0; i <= 56; i++) { const a = -Math.PI / 2 + half + (TAU - 2 * half) * i / 56; pts.push([r * cos(a), r * sin(a)]); }
  const W = grp(R);
  add(W, extrude(pts, 0.22), RIM); const front = add(W, extrude(pts.map(([x, y]) => [x * 0.88, y * 0.88]), 0.06), DISC, 0, 0, 0.12);
  // two sheen arcs that turn with the disc
  [[A, 0.6, 1.9], [B_, 3.6, 4.6]].forEach(([c, a0, a1]) => free(tube(W, c, [...Array(7)].map((_, i) => { const a = L(a0, a1, i / 6); return [cos(a) * r * 0.72, sin(a) * r * 0.72, 0.135]; }), 0.028)));
  const Fa = free(grp(R)); const eyes = [-1, 1].map((k) => eye(Fa, k * 0.15, 0.05, 0.16, 0.125));
  const mouth = ball(Fa, INK, 0.05, 0, -0.17, 0.17, 1.4, 0.7, 0.6);
  const arms = [-1, 1].map((k) => ({ k, a: link(Fa, RIM, 0.045), h: ball(Fa, RIM, 0.08, 0, 0, 0) }));
  const chips = [...Array(6)].map((_, i) => { const o = free(ball(R, '#6b5aa8', 0.07, 0, 0.03, i % 2 ? 0.34 : -0.3, 1.5, 0.6, 1)); return o; });
  const height = (th) => -Math.min(...pts.map(([x, y]) => x * sin(th) + y * cos(th)));
  const run = (u) => S(0.45, 0.83, u);
  return { G, tick(u) {
    const rock = 0.2 * sin(Math.PI * S(0.36, 0.45, u)) - 0.16 * sin((u - 0.83) * TAU * 7) * env(u, 0.83, 0.84, 0.88, 0.98);
    const th = -TAU * 2 * run(u) + rock;
    const clunk = bump(u, 0.815, 0.865), nap = 1 - env(u, 0.3, 0.36, 0.88, 0.95);
    const cy = height(th) + 0.012 * sin(u * TAU * 5) * nap * 0;
    W.position.set(0, cy - 0.04 * clunk, 0); W.rotation.z = th; W.rotation.y = 0.14 * sin(run(u) * TAU * 3) * sin(Math.PI * run(u));
    Fa.position.set(0.03 * sin(u * TAU * 3), cy - 0.03 * clunk + 0.015 * sin(u * TAU * 4) * nap, 0); Fa.rotation.z = 0.12 * sin(Math.PI * run(u)) * sin(run(u) * TAU * 4);
    const heave = env(u, 0.32, 0.37, 0.43, 0.48);
    eyes.forEach((e) => { e.e.scale.y = max(0.08, (1 - 0.9 * nap) * blink(u, 6, 0.4)) * (1 + 0.15 * sin(Math.PI * run(u))); e.look(0.5 * (1 - nap), 0); });
    mouth.scale.set(1.4, 0.7 + 1.1 * heave + 0.3 * nap * max(0, sin(u * TAU * 4)), 0.6);
    arms.forEach((m) => { const push = heave, hx = m.k * (0.46 + 0.06 * sin(Math.PI * run(u))), hy = L(-0.14, 0.14, sin(Math.PI * run(u))) - 0.16 * push; place(m.a, [m.k * 0.27, -0.06, 0.17], [hx, hy, 0.24]); m.h.position.set(hx, hy, 0.24); });
    const dist = TAU * 2 * 0.66 * run(u), span = TAU * 2 * 0.66 / 2;
    chips.forEach((o, i) => { const c = (((dist + i * span / 6) / span) % 1 + 1) % 1, x = L(1.2, -1.2, c); o.position.x = x; const s = max(0.001, S(0, 0.2, c) * (1 - S(0.8, 1, c))); o.scale.set(1.5 * s, 0.6 * s, s); });
  } };
}
sketch('wafer-roller-litho', wafer, 0.95, 0.68, 0, 6);

// ---- silicon lattice: a bead on a thread pulling a crystal out of a glowing pool
function puller() {
  const { G, R } = stage();
  const AMB = '#ffb22e', AMB2 = '#b36a12', SIL = '#cfe0f5', POOL = '#ff8a3c', HOT = '#ffd25a';
  rod(R, '#5a4a9a', [0, 0, 0], [0, 0.16, 0], 0.5, 0.62); const pool = own(ball(R, POOL, 0.5, 0, 0.15, 0, 1, 0.12, 1)); ball(R, HOT, 0.26, 0, 0.18, 0, 1, 0.12, 1);
  const spool = grp(R, 0, 2.28, 0); rod(spool, '#8f80d0', [-0.16, 0, 0], [0.16, 0, 0], 0.08);
  const thread = link(R, '#cbb8ff', 0.02);
  const B = grp(R); ball(B, AMB, 0.3, 0, 0, 0); ball(B, AMB2, 0.09, 0, 0.29, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.12, 0.03, 0.26, 0.1));
  rod(B, SIL, [0, -0.46, 0], [0, -0.27, 0], 0.008, 0.08);
  const C = free(grp(R)); add(C, new THREE.CylinderGeometry(0.1, 0.23, 1, 6), SIL); const point = add(C, new THREE.ConeGeometry(0.23, 0.12, 6), SIL, 0, -0.56, 0); point.rotation.x = Math.PI; bx(C, '#ffffff', 0.03, 0.86, 0.03, -0.05, 0, 0.16).rotation.z = -0.1;
  const rings = free(torus(R, HOT, 0.4, 0.028, 0, 0.22, 0)); rings.rotation.x = Math.PI / 2;
  const notes = free(grp(R)); for (const a of [0.4, 1.0, 2.14, 2.74]) rod(notes, '#ffffff', [0.42 * cos(a), 0.42 * sin(a), 0], [0.6 * cos(a), 0.6 * sin(a), 0], 0.025, 0.008);
  const LOW = 0.63, HIGH = 1.82;
  return { G, tick(u) {
    const down = S(0, 0.16, u), up = S(0.22, 0.72, u), fall = S(0.77, 0.86, u);
    const y = u < 0.2 ? L(HIGH - 0.05, LOW, down) : L(LOW, HIGH, up) - 0.06 * bump(u, 0.77, 0.84) + 0.05 * bump(u, 0.83, 0.9) - 0.05 * S(0.9, 1, u);
    const sway = 0.035 * sin(u * TAU * 3);
    B.position.set(sway * (y < 1 ? 0 : (y - 1)), y + 0.008 * sin(u * TAU * 8), 0); B.rotation.z = -sway; B.rotation.y = 0.28 * sin(u * TAU * 2);
    place(thread, [0, 2.28, 0], [B.position.x, B.position.y + 0.34, 0]);
    // the crystal hangs from the point and reaches the pool while it grows, then lets go
    const top = (u < 0.77 ? B.position.y : HIGH) - 0.44, len = max(0.001, top - 0.18);
    const grown = u > 0.2 ? 1 : 0, cy = L(top - len / 2, 0.2 + len * 0.1, fall * fall);
    const melt = 1 - S(0.86, 0.95, u);
    C.visible = u > 0.2 && u < 0.96; C.position.set(B.position.x * (1 - fall), L(0.2, cy, melt), 0);
    const w = S(0.22, 0.42, u);
    C.scale.set(max(0.001, w * melt), max(0.001, len * grown * melt * (1 - 0.8 * fall)), max(0.001, w * melt)); C.rotation.y = u * TAU * 5; C.rotation.z = 0.25 * S(0.77, 0.86, u) * melt;
    const t = S(0.85, 0.99, u); hide(rings, sin(Math.PI * t) * (0.5 + 1.1 * t)); hide(notes, bump(u, 0.84, 0.96) * 1.2); notes.position.set(0, 0.28, 0.2);
    tint(pool, POOL, HOT, max(bump(u, 0.84, 0.95), 0.3 + 0.3 * sin(u * TAU * 4)));
    eyes.forEach((e) => { e.e.scale.y = blink(u, 7, 0.08, 0.5, 0.93) * (1 - 0.6 * env(u, 0.35, 0.42, 0.66, 0.72)); e.look(0, u < 0.22 || u > 0.77 ? -0.9 : 0.2); });
  } };
}
sketch('seed-spider-litho', puller, 1.35, 1.15, 0, 7);

// ---- band gap: a round little blob that gets through a wall on the third go
function slipper() {
  const { G, R } = stage();
  const BLUE = '#a8e4ff', DEEP = '#5cb4ee', WALL = '#3d4a88', TRIM = '#7d8fe0';
  bx(R, WALL, 0.32, 1.5, 1.2, 0, 0.75, 0); bx(R, TRIM, 0.4, 0.09, 1.28, 0, 1.52, 0); bx(R, TRIM, 0.4, 0.08, 1.28, 0, 0.04, 0); for (const y of [0.42, 0.8, 1.18]) bx(R, TRIM, 0.34, 0.025, 1.22, 0, y, 0);
  const B = free(grp(R)); ball(B, BLUE, 0.39, 0, 0, 0); ball(B, '#ffffff', 0.07, -0.19, 0.21, 0.29);
  const tail = ball(B, DEEP, 0.15, -0.3, -0.26, -0.06, 1.2, 0.8, 0.9);
  const hands = [-1, 1].map((k) => ball(B, DEEP, 0.1, k * 0.36, -0.1, 0.12));
  const eyes = [-1, 1].map((k) => eye(B, k * 0.14, 0.06, 0.34, 0.115));
  const mouth = ball(B, INK, 0.06, 0, -0.14, 0.37, 1, 1, 0.5);
  const HIT = 0.54; // centre when its face meets the wall
  // (time, x): two bumps, through, a lean, and it falls back through
  const WAY = [[0, -0.73], [0.06, -0.73], [0.12, -HIT], [0.18, -0.75], [0.21, -0.79], [0.27, -HIT], [0.33, -0.75], [0.37, -0.79], [0.45, -HIT], [0.55, HIT + 0.1], [0.6, 0.73], [0.72, 0.73], [0.8, HIT], [0.85, HIT], [0.93, -0.77], [1, -0.73]];
  const at = (u) => { let i = 0; while (i < WAY.length - 2 && u > WAY[i + 1][0]) i++; const [a, p] = WAY[i], [b, q] = WAY[i + 1]; return L(p, q, S(a, b, u)); };
  return { G, tick(u) {
    const x = at(u), bonk = bump(u, 0.095, 0.155) + bump(u, 0.245, 0.305);
    const thin = max(0, 1 - Math.abs(x) / 0.5);
    B.position.set(x, 0.74 + 0.08 * sin(u * TAU * 4), 0.06);
    B.scale.set(1 - 0.28 * bonk - 0.35 * thin, 1 + 0.2 * bonk + 0.08 * thin, 1);
    B.rotation.z = -0.12 * (at(min(1, u + 0.03)) - x) * 6 + 0.35 * env(u, 0.76, 0.8, 0.85, 0.89) + 0.2 * sin(u * TAU * 12) * env(u, 0.3, 0.33, 0.35, 0.38);
    const wow = env(u, 0.56, 0.6, 0.66, 0.72) + env(u, 0.92, 0.94, 0.98, 1), ouch = bump(u, 0.11, 0.19) + bump(u, 0.26, 0.34), lean = env(u, 0.76, 0.8, 0.84, 0.86);
    const back = env(u, 0.66, 0.7, 0.73, 0.77);
    eyes.forEach((e) => { e.e.scale.set(1 + 0.3 * wow, (1 + 0.3 * wow) * (1 - 0.85 * min(1, ouch)) * (1 - 0.7 * lean) * blink(u, 7, 0.03, 0.64), 1); e.look(x < 0 ? 0.8 - 1.6 * wow * S(0.9, 0.93, u) : 0.3 - 1.2 * back, 0.1); });
    mouth.scale.set(0.8 + 0.5 * wow, 0.35 + 1.3 * wow, 0.5);
    hands.forEach((h, i) => { h.position.y = -0.1 + 0.2 * wow + 0.03 * sin(u * TAU * 8 + i * 3); });
  } };
}
sketch('wall-ghost-bandgap', slipper, 1.08, 0.8, 0, 7);

// ---- band gap: a crystal bot with one bead too many
function spare() {
  const { G, R } = stage();
  const BLUE = '#4f8df0', DEEP = '#2c4f9e', PALEB = '#cfeaff', GOLD = '#ffe14a';
  const B = grp(R);
  const body = grp(B, 0, 0.58, 0); add(body, new THREE.IcosahedronGeometry(0.4, 1), BLUE);
  const eyes = [-1, 1].map((k) => eye(body, k * 0.14, 0.07, 0.36, 0.115));
  const arms = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => { const g = grp(body, sx * 0.32, sy * 0.18, 0.02); rod(g, DEEP, [0, 0, 0], [sx * 0.22, sy * 0.12, 0.04], 0.05); ball(g, PALEB, 0.095, sx * 0.25, sy * 0.14, 0.04); return { g, sx, sy }; });
  const feet = [-1, 1].map((k) => ({ k, a: link(B, DEEP, 0.055), f: ball(B, DEEP, 0.12, 0, 0, 0, 1.2, 0.6, 1.2) }));
  const bead = free(ball(R, GOLD, 0.14, 0, 0, 0)); const shine = ball(bead, '#ffffff', 0.04, -0.05, 0.06, 0.11);
  return { G, tick(u) {
    const w1 = env(u, 0.54, 0.57, 0.66, 0.69), w2 = env(u, 0.76, 0.8, 0.93, 0.96), walk = w1 + w2;
    const x = -0.32 + 0.68 * S(0.54, 0.69, u) - 0.68 * S(0.78, 0.95, u);
    const sit = env(u, 0.02, 0.08, 0.47, 0.52), step = u * TAU * 14;
    const by = 0.58 - 0.1 * sit + 0.04 * walk * Math.abs(sin(step)) - 0.12 * bump(u, 0.69, 0.76);
    B.position.x = x; body.position.y = by; body.rotation.z = 0.09 * walk * sin(step) - 0.28 * bump(u, 0.69, 0.76); body.scale.set(1, 1 + 0.015 * sin(u * TAU * 6), 1);
    feet.forEach((f) => { const up = walk * 0.11 * max(0, sin(step + (f.k > 0 ? Math.PI : 0))), fx = f.k * (0.17 + 0.1 * sit); place(f.a, [f.k * 0.16, by - 0.3, 0], [fx, 0.08 + up, 0.1 * sit]); f.f.position.set(fx, 0.072 + up, 0.1 * sit + 0.03); });
    // two tosses on its head, then it slips off and rolls away
    const top = by + 0.52, t1 = S(0.1, 0.22, u), t2 = S(0.24, 0.36, u);
    let px = x, py = top + 0.45 * sin(Math.PI * t1) + 0.55 * sin(Math.PI * t2), pz = 0.04;
    const off = S(0.42, 0.52, u), roll = S(0.52, 0.64, u);
    if (u >= 0.4) { px = x + 0.5 * off; py = L(top, 0.14, off * off) + 0.16 * sin(Math.PI * off); }
    if (u >= 0.52) { px = L(-0.32 + 0.5, 0.84, roll); py = 0.14 + 0.07 * bump(u, 0.52, 0.57); }
    const lift = S(0.7, 0.77, u);
    if (u >= 0.7) { px = L(0.84, x, lift); py = L(0.14, top, lift) + 0.3 * sin(Math.PI * lift); pz = 0.04 + 0.3 * sin(Math.PI * lift); }
    bead.position.set(px, py, pz); bead.rotation.z = -(px - x) * 6 * (u >= 0.4 && u < 0.7 ? 1 : 0);
    const oh = env(u, 0.42, 0.46, 0.54, 0.6);
    arms.forEach((a, i) => { a.g.rotation.z = 0.12 * sin(u * TAU * 5 + i * 1.6) + a.sx * a.sy * (0.35 * oh + 0.2 * bump(u, 0.7, 0.78)); });
    const lx = u < 0.4 ? 0 : max(-1, min(1, (px - x) * 2.5)), ly = u < 0.4 ? 0.9 * env(u, 0.08, 0.12, 0.36, 0.4) : max(-1, min(0.8, (py - by) * 1.5));
    eyes.forEach((e) => { e.e.scale.set(1 + 0.25 * oh, (1 + 0.25 * oh) * blink(u, 6, 0.05, 0.38, 0.98), 1); e.look(lx, ly * (1 - env(u, 0.78, 0.82, 0.96, 1))); });
  } };
}
sketch('spare-bead-bandgap', spare, 1.02, 0.82, 0, 6);

// ---- Landauer limit: it wipes its slate and lets off a warm puff
function wiper() {
  const { G, R } = stage();
  const BODY = '#5a6fc0', DEEP = '#38488a', SLATE = '#10132a', FRAME = '#b9a27a', MARK = '#8ff5ff', WARM = '#ff8a3c';
  const B = grp(R);
  ball(B, BODY, 0.52, 0, 0, 0, 1, 1.02, 0.85); const tuft = ball(B, DEEP, 0.11, 0, 0.53, 0, 0.8, 1.2, 0.8);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.17, 0.22, 0.4, 0.125));
  const sl = grp(B, 0, -0.2, 0.52); bx(sl, FRAME, 0.7, 0.48, 0.07, 0, 0, 0); bx(sl, SLATE, 0.6, 0.38, 0.05, 0, 0, 0.03);
  const mark = grp(sl, 0, 0, 0.07); tube(mark, MARK, [[-0.19, -0.06, 0], [-0.08, 0.1, 0], [0.03, -0.08, 0], [0.12, 0.08, 0], [0.2, -0.01, 0]], 0.035);
  const hold = ball(B, DEEP, 0.12, -0.38, -0.34, 0.52);
  const sh = [0.45, -0.03, 0.2]; const sleeve = link(B, DEEP, 0.095), fore = link(B, DEEP, 0.09), elbow = ball(B, DEEP, 0.1, 0, 0, 0), fist = free(ball(B, BODY, 0.13, 0, 0, 0));
  const tail = ball(B, DEEP, 0.2, 0, -0.52, -0.05, 0.9, 0.8, 0.8);
  const puff = free(grp(R)); for (const [x, y, r] of [[0, 0, 0.2], [-0.16, -0.05, 0.13], [0.16, -0.03, 0.14], [0.05, 0.13, 0.12]]) ball(puff, WARM, r, x, y, 0); ball(puff, '#ffd25a', 0.1, 0, 0.01, 0.13);
  return { G, tick(u) {
    const wipe = env(u, 0.2, 0.27, 0.48, 0.54), swing = sin((u - 0.24) * TAU * 7);
    const y = 0.86 + 0.07 * sin(u * TAU * 3), strain = env(u, 0.45, 0.52, 0.56, 0.6), out = bump(u, 0.55, 0.64);
    B.position.set(0, y - 0.05 * out, 0); B.rotation.z = 0.04 * sin(u * TAU * 2) + 0.06 * wipe * swing; B.scale.set(1 + 0.07 * strain, 1 - 0.07 * strain + 0.08 * out, 1);
    const hand = [L(0.46, 0.04 + 0.27 * swing, wipe), L(-0.22, -0.2 + 0.06 * cos((u - 0.24) * TAU * 14), wipe), L(0.42, 0.75, wipe)];
    const el = [L(0.6, 0.56, wipe), L(-0.24, -0.16, wipe), L(0.45, 0.72, wipe)]; place(sleeve, sh, el); place(fore, el, hand); elbow.position.set(...el); fist.position.set(...hand);
    hide(mark, u < 0.5 ? 1 - S(0.28, 0.45, u) : S(0.76, 0.9, u));
    const t = S(0.56, 0.86, u); puff.position.set(0.12 * sin(t * 5), y + 0.56 + 0.5 * t, 0.05); hide(puff, S(0.56, 0.62, u) * (1 - S(0.74, 0.86, u)) * (0.8 + 0.5 * t));
    const see = env(u, 0.64, 0.68, 0.76, 0.8), glad = env(u, 0.88, 0.91, 0.96, 0.99);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.08, 0.66) * (1 - 0.8 * strain) * (1 - 0.6 * glad); e.look(wipe * swing * 0.8, see * 0.9 - 0.8 * (1 - see) * (1 - strain)); });
    tuft.scale.set(0.8 + 0.5 * out, 1.2 - 0.3 * out, 0.8 + 0.5 * out);
  } };
}
sketch('slate-puff-landauer', wiper, 1.18, 1.02, 0, 6);

// ---- Landauer limit: a crab that walks back into its own footprints
function crab() {
  const { G, R } = stage();
  const SHELL = '#46408c', DEEP = '#2b2660', CYAN = '#4ff0ff', PRINT = '#8ff5ff';
  const B = grp(R);
  const body = grp(B, 0, 0.36, 0); ball(body, SHELL, 0.34, 0, 0, 0, 1.25, 0.72, 0.9);
  const eyes = [-1, 1].map((k) => { rod(body, SHELL, [k * 0.12, 0.14, 0.14], [k * 0.14, 0.36, 0.18], 0.045); return eye(body, k * 0.14, 0.4, 0.19, 0.105); });
  // a pincer: a round palm and two curved jaws that close toward each other over it
  const claws = [-1, 1].map((k) => { const arm = link(body, DEEP, 0.055), c = grp(body); ball(c, CYAN, 0.13, 0, 0, 0, 1.1, 0.9, 0.8); const jaws = [-1, 1].map((j) => { const g = grp(c, 0, 0.02, 0); tube(g, CYAN, [[j * 0.05, 0.02, 0], [j * 0.17, 0.12, 0], [j * 0.16, 0.25, 0], [j * 0.08, 0.32, 0]], 0.06); ball(g, CYAN, 0.06, j * 0.08, 0.32, 0); return { j, g }; }); return { k, arm, c, jaws }; });
  const legs = [...Array(6)].map((_, i) => ({ k: i < 3 ? -1 : 1, j: i % 3, a: link(R, DEEP, 0.042), b: link(R, DEEP, 0.036), n: ball(R, DEEP, 0.048, 0, 0, 0), t: ball(R, CYAN, 0.045, 0, 0, 0) }));
  const PX = [-1.12, -0.87, -0.62, -0.37, -0.12, 0.13, 0.38];
  const prints = PX.map((x, i) => free(ball(R, PRINT, 0.11, x, 0.02, i % 2 ? 0.56 : 0.34, 1.3, 0.4, 1)));
  const START = -0.52, END = 0.52;
  return { G, tick(u) {
    // one walk out; the second half is the very same pictures in reverse order
    const v = u < 0.5 ? u : 1 - u;
    const go = S(0.06, 0.4, v), x = L(START, END, go), walk = env(v, 0.06, 0.1, 0.36, 0.4), step = go * TAU * 5;
    const look = env(v, 0.41, 0.45, 0.5, 0.6), snip = bump(u, 0.46, 0.54);
    B.position.x = x; body.position.y = 0.36 + 0.03 * walk * Math.abs(sin(step)) + 0.012 * sin(u * TAU * 6); body.rotation.z = 0.06 * walk * sin(step);
    legs.forEach((l, i) => { const ph = step + (i % 2) * Math.PI, up = walk * 0.11 * max(0, sin(ph)), fx = x + l.k * (0.47 + 0.07 * l.j) + walk * 0.07 * cos(ph), z = (l.j - 1) * 0.28; const hip = [x + l.k * 0.32, body.position.y - 0.04, (l.j - 1) * 0.17], knee = [x + l.k * (0.52 + 0.04 * l.j), 0.34 + up, z * 0.85], toe = [fx, 0.05 + up, z]; place(l.a, hip, knee); place(l.b, knee, toe); l.n.position.set(...knee); l.t.position.set(...toe); });
    claws.forEach((c) => { const h = [c.k * 0.53, 0.22 + 0.11 * snip + 0.03 * sin(u * TAU * 6 + c.k), 0.24]; place(c.arm, [c.k * 0.34, -0.02, 0.14], h); c.c.position.set(...h); c.jaws.forEach((q) => { q.g.rotation.z = -q.j * (0.05 + 0.3 * Math.abs(sin(u * TAU * 8)) * (0.25 + snip)); }); });
    eyes.forEach((e) => { e.e.scale.y = blink(u, 7, 0.03, 0.47, 0.97); e.look(walk * (u < 0.5 ? 0.8 : -0.8) * 1, -0.5 * look); });
    prints.forEach((p, i) => { const s = S(PX[i] + 0.56, PX[i] + 0.72, x); p.scale.set(1.3 * s + 0.001, 0.4 * s + 0.001, s + 0.001); });
  } };
}
sketch('retrace-crab-landauer', crab, 1.13, 0.45, 0, 7);

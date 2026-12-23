// Copied from the critter's own code (see list.json); decorated in sketches.js.
// Set c9: silicon lattice, band gap, Landauer limit. Simple critters: one body, one trait. Each root is turned to the camera,
// so x is right on screen, y up, z toward the viewer.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, tick as tickSign, show, pop } from '../lib/signs.js';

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
  const want = grp(floor); want.userData.detached = true;
  for (let s = 0; s < 4; s++) for (let i = -1; i <= 1; i++) { const a = grp(want); a.rotation.z = s * Math.PI / 2; bx(a, '#63f0ff', 0.17, 0.07, 0.05, i * 0.33, 0.52, 0.02); }
  const motes = [...Array(5)].map(() => free(ball(R, '#fff6a8', 0.05, 0, 0, 0)));
  const okay = tickSign(face(R, 0, 0.42, 0.7), '#6fdc6a', 0.62);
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
    motes.forEach((o, i) => { const t = (u * 9 + i / 5) % 1; o.position.set(x + (i - 2) * 0.075, L(0.66, 0.05, t), L(0.12, 0.62, t)); hide(o, sin(Math.PI * t)); });
    okay.parent.position.x = x + 0.8; show(okay, pop(0.49, 0.71, u, 0.05));
    legs.forEach((l) => { const up = walk * max(0, sin(step + (l.k > 0 ? Math.PI : 0))) * 0.1, fx = x + l.k * 0.4; VB.set(l.k * 0.4, -0.45, 0).applyEuler(F.rotation).add(F.position); place(l.a, VB.toArray(), [fx, 0.09 + up, -0.1]); l.f.position.set(fx, 0.07 + up, -0.07); });
  } };
}
function drop() {
  const { G, R } = stage();
  const SIL = '#dce6f2', VIO = '#c05cff', VIO2 = '#f1d4ff';
  const D = grp(R); const skin = own(ball(D, SIL, 0.46, 0, 0, 0));
  const tip = grp(D, 0, 0.29, 0); const cap = own(add(tip, new THREE.ConeGeometry(0.352, 0.44, 24, 1, true), SIL, 0, 0.22, 0));
  const shine = ball(D, '#ffffff', 0.095, -0.22, 0.2, 0.39);
  const eyes = [-1, 1].map((k) => eye(D, k * 0.17, -0.02, 0.42, 0.12));
  const star = free(grp(R, 0, 0.55, 0)); ball(star, VIO2, 0.3, 0, 0, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, l = i % 2 ? 0.55 : 0.78; rod(star, VIO, [cos(a) * 0.18, sin(a) * 0.18, 0], [cos(a) * l, sin(a) * l, 0], 0.11, 0.006); }
  return { G, tick(u) {
    // sits, crouches, hops, lands flat, bursts into light; the next drop falls in from above
    const crouch = env(u, 0.14, 0.22, 0.25, 0.29), air = S(0.26, 0.46, u), flat = S(0.45, 0.485, u) * (1 - S(0.57, 0.62, u));
    const born = S(0.74, 0.79, u), fall = S(0.76, 0.9, u), land = bump(u, 0.89, 0.97);
    const size = u < 0.7 ? 1 - S(0.57, 0.62, u) : born;
    const falling = u > 0.74 && u < 0.9 ? 1 : 0;
    const br = sin(u * TAU * 6);
    const stretch = 0.22 * sin(Math.PI * air) - 0.2 * crouch - 0.3 * land + 0.2 * falling * sin(Math.PI * fall) + 0.04 * br * (1 - flat);
    const sy = (1 + stretch) * (1 - 0.74 * flat), sxz = 1 - stretch * 0.5;
    const hop = 0.62 * sin(Math.PI * air) + (u > 0.7 ? 0.95 * (1 - fall * fall) : 0);
    D.position.set(0, 0.46 * sy * size + hop, 0); D.scale.set(max(0.001, size * sxz * (1 + 0.85 * flat)), max(0.001, size * sy), max(0.001, size * sxz));
    D.rotation.z = 0.07 * sin(u * TAU * 2) * (1 - flat);
    tint(skin, SIL, VIO2, S(0.51, 0.57, u) * (1 - S(0.66, 0.7, u))); cap.material.color.copy(skin.material.color);
    hide(tip, 1 - flat); hide(shine, 1 - flat);
    const wary = env(u, 0.5, 0.53, 0.56, 0.58);
    eyes.forEach((e) => { e.e.scale.set(1 + 0.2 * flat, max(0.05, blink(u, 6, 0.08, 0.98) * (1 + 0.35 * wary)), 1); e.look(sin(u * TAU) * 0.3, air > 0 && air < 1 ? cos(Math.PI * air) : falling ? -0.8 : -0.2); });
    const pop = S(0.58, 0.64, u);
    hide(star, pop * (1 - S(0.66, 0.76, u)) * (1 + 0.1 * sin(u * TAU * 20))); star.rotation.z = u * TAU * 2;
  } };
}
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
  const nose = ball(face, '#ff5a5a', 0.06, 0, -0.085, 0.17); nose.userData.detached = true;
  const fog = grp(face, 0, 0, 0.2); ball(fog, '#bfeaff', 0.27, 0, 0, 0, 1.02, 0.6, 0.3);
  const drops = [[-0.16, 0.05, 0.05], [0.02, -0.04, 0.065], [0.17, 0.06, 0.045], [-0.05, 0.08, 0.035], [0.12, -0.08, 0.04], [-0.18, -0.07, 0.035]].map(([x, y, r]) => ({ x, y, o: ball(fog, '#4aa8ee', r, x, y, 0.08) }));
  const jolt = free(grp(head)); for (const k of [-1, 1]) for (const [y, a] of [[0.24, 0.5], [0, 0], [-0.24, -0.5]]) rod(jolt, '#ffe14a', [k * 0.6, y, 0.2], [k * (0.6 + 0.2 * cos(a)), y + 0.2 * sin(a), 0.2], 0.035, 0.012);
  return { G, tick(u) {
    const w1 = env(u, 0, 0.03, 0.19, 0.22), w2 = env(u, 0.68, 0.72, 0.91, 0.94), walk = w1 + w2;
    const x = L(-0.24, 0.24, S(0.01, 0.21, u)) - 0.48 * S(0.7, 0.93, u);
    const face_ = 0.45 - 0.9 * S(0.66, 0.73, u) + 0.9 * S(0.93, 0.99, u);
    const step = u * TAU * 15;
    const hold = S(0.28, 0.5, u) * (1 - S(0.53, 0.55, u)), sneeze = env(u, 0.535, 0.56, 0.585, 0.64), shake = env(u, 0.36, 0.44, 0.51, 0.54);
    B.position.set(x, 0, 0); B.rotation.y = face_;
    body.position.y = 0.18 + 0.04 * walk * Math.abs(sin(step));
    body.rotation.z = 0.11 * walk * sin(step) + 0.025 * shake * sin(u * TAU * 40);
    body.rotation.x = -0.22 * hold + 0.2 * sneeze;
    const wet = env(u, 0.545, 0.57, 0.66, 0.73), run = S(0.58, 0.72, u);
    hide(fog, wet); drops.forEach((d, i) => { d.o.position.y = d.y - run * (0.04 + 0.02 * (i % 3)); });
    hide(nose, env(u, 0.3, 0.45, 0.535, 0.56) * (1 + 0.45 * S(0.4, 0.53, u) + 0.1 * sin(u * TAU * 30)));
    hide(jolt, env(u, 0.535, 0.555, 0.59, 0.62));
    body.scale.set(1 + 0.1 * hold + 0.02 * sin(u * TAU * 5), 1 + 0.06 * hold - 0.16 * sneeze, 1 + 0.08 * hold);
    hood.scale.set(1 + 0.3 * sneeze, 1 + 0.2 * sneeze, 0.92 + 0.2 * sneeze);
    head.position.y = 0.86 + 0.05 * hold - 0.05 * sneeze;
    face.position.z = 0.33 + 0.1 * sneeze;
    arms.forEach((a, i) => { const k = i ? 1 : -1; a.rotation.z = k * (0.7 * hold - 0.2 * sneeze) + 0.3 * walk * sin(step); a.rotation.x = -0.5 * walk * k * sin(step) - 0.6 * hold; });
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.12, 0.66, 0.96) * (1 - 0.82 * max(S(0.42, 0.5, u) * (1 - S(0.6, 0.66, u)), sneeze)); e.look(0.3, 0.6 * env(u, 0.27, 0.32, 0.38, 0.44)); });
    feet.forEach((f) => { f.o.position.y = 0.11 + walk * 0.1 * max(0, sin(step + (f.k > 0 ? Math.PI : 0))); });
  } };
}
export { stencil, drop, bunny };

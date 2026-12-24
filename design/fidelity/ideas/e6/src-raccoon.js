// the raccoon (from d4/src-raccoon.js): the sheet is now a written page held up before and after the wash.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const G3 = () => new THREE.Group();
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const bump = (a, b, u) => sin(Math.PI * S(a, b, u));
const show = (o, k) => o.scale.setScalar(max(1e-3, k));                    // things arrive and leave by growing and shrinking
const blink = (u, ...at) => 1 - 0.85 * max(0, ...at.map((a) => bump(a - 0.018, a + 0.018, u)));
// a smooth curve through keyframes [[u, v], ...] that joins up: flat where it holds or turns, flowing where it travels
function path(u, ks) {
  const n = ks.length - 1, sl = (i) => (ks[i + 1][1] - ks[i][1]) / (ks[i + 1][0] - ks[i][0]);
  const tan = (i) => { const a = sl(i === 0 || i === n ? n - 1 : i - 1), b = sl(i === 0 || i === n ? 0 : i); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  let i = 0; while (i < n - 1 && u > ks[i + 1][0]) i++;
  const [x0, y0] = ks[i], [x1, y1] = ks[i + 1], h = x1 - x0, t = clamp((u - x0) / h), t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * tan(i) + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * tan(i + 1);
}
const torus = (p, c, r, t, x, y, z) => add(p, new THREE.TorusGeometry(r, t, 8, 20), c, x, y, z);
const UP = V(0, 1, 0);
// a limb that always reaches from one point to another
function limb(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
  o.set = (a, b) => { const d = b.clone().sub(a), L = max(1e-3, d.length()); o.position.copy(a).addScaledVector(d, 0.5); o.scale.set(1, L, 1); o.quaternion.setFromUnitVectors(UP, d.normalize()); };
  return o;
}
const redraw = (g, c, pts, r) => { for (const o of g.children) o.geometry.dispose(); g.clear(); return tube(g, c, pts, r); };
// where a point of one group sits, in the space of another
const at = (from, to, x, y, z) => { from.updateWorldMatrix(true, false); to.updateWorldMatrix(true, false); return to.worldToLocal(from.localToWorld(V(x, y, z))); };
// a foot that is planted while the body goes over it: d = distance walked, stride = one full step
function gait(d, stride, ph) {
  const p = (((d / stride + ph) % 1) + 1) % 1;
  if (p < 0.5) return [stride * (0.25 - p), 0];
  const k = (p - 0.5) * 2; return [stride * (-0.25 + 0.5 * S(0, 1, k)), sin(Math.PI * k)];
}

// x = screen right, z = towards the viewer
const screen = (G, x = 0) => grp(G, x * cos(0.55), 0, -x * sin(0.55)).rotateY(0.55);
const free = (o) => { o.userData.detached = true; return o; };

function raccoon() {
  const G = G3(), grey = '#9aa3b8', dk = '#2c2a3d', light = '#e9ebf2';
  const tub = add(G, new THREE.CylinderGeometry(0.36, 0.3, 0.3, 20, 1, true), '#b06f45', 0.72, 0.15, 0); const rim = torus(G, '#8c93b8', 0.36, 0.035, 0.72, 0.3, 0); rim.rotation.x = Math.PI / 2;
  add(G, new THREE.CylinderGeometry(0.33, 0.33, 0.02, 20), '#3f9fe0', 0.72, 0.22, 0); add(G, new THREE.CylinderGeometry(0.3, 0.3, 0.02, 20), '#b06f45', 0.72, 0.012, 0);
  const B = grp(G, -0.12, 0.45, 0); ball(B, grey, 0.38, 0, 0, 0, 1.05, 1.05, 1); ball(B, light, 0.25, 0.16, -0.05, 0, 0.95, 1.05, 1.1);
  const U = grp(B, 0.12, 0.2, 0), H = grp(U, 0.16, 0.28, 0);
  ball(U, grey, 0.22, 0.05, 0.08, 0);
  ball(H, grey, 0.27, 0, 0, 0, 1, 0.95, 1.12); ball(H, light, 0.14, 0.2, -0.09, 0, 1.1, 0.85, 1.25); ball(H, INK, 0.055, 0.36, -0.07, 0);
  const eyes = [-1, 1].map((s) => {
    ball(H, dk, 0.13, 0.17, 0.04, s * 0.15, 0.85, 0.85, 1.15); const e = grp(H, 0.26, 0.05, s * 0.14); ball(e, '#ffffff', 0.07, 0, 0, 0); ball(e, INK, 0.043, 0.055, 0, s * 0.008);
    ball(H, light, 0.06, 0.17, 0.18, s * 0.14, 0.8, 0.5, 1.3); ball(H, dk, 0.1, -0.02, 0.26, s * 0.2, 0.6, 1, 0.9); ball(H, light, 0.05, 0.035, 0.25, s * 0.2, 0.6, 1, 1); return e; });
  for (const s of [-1, 1]) { ball(G, dk, 0.13, 0.12, 0.07, s * 0.3, 1.7, 0.55, 1); rod(G, grey, [-0.15, 0.28, s * 0.22], [0.05, 0.09, s * 0.3], 0.12, 0.08); }
  const tail = [...Array(11)].map((_, i) => ball(G, i % 4 < 2 ? grey : dk, 0.14 - Math.abs(i - 4) * 0.007, 0, 0, 0));
  const arms = [-1, 1].map((s) => ({ s, up: limb(G, grey, 0.1, 0.065), hand: ball(G, dk, 0.085, 0, 0, 0) }));
  const YAW = 1.0, FLAT = -Math.PI / 2, W = 0.54, Hh = 0.66;               // a sheet turned to the viewer; FLAT = lying on a pile, writing up
  const LINES = [[0.23, 0.3, 0.075], [0.1, 0.42, 0.045], [0.0, 0.36, 0.045], [-0.1, 0.42, 0.045], [-0.2, 0.24, 0.045]];
  const page = () => { const g = grp(G); g.userData.detached = true; g.rotation.order = 'YXZ'; bx(g, '#fffdf4', W, Hh, 0.035, 0, 0, 0); g.marks = LINES.map(([y, w, h]) => { const l = grp(g, -0.21, y, 0); bx(l, '#2f3f9c', w, h, 0.05, w / 2, 0, 0); return l; });
    g.paint = (k) => g.marks.forEach((o, i) => { const q = 1 - S(0, 0.45, k - (4 - i) * 0.135); o.visible = q > 0.03; o.scale.x = max(1e-3, q); }); return g; };
  const A = page(), N = page(), E = page();
  const dirty = V(0.5, 0.115, -0.84), done = V(0.34, 0.115, 0.74);
  for (const p of [dirty, done]) for (const k of [0, 1]) { const o = bx(G, k ? '#e9e4d2' : '#cfcab8', W - 0.03, 0.045, Hh - 0.03, p.x, 0.0225 + 0.045 * k, p.z); o.rotation.y = YAW + (k ? 0.05 : -0.06); }
  const pool = G.children.find((o) => o.geometry?.parameters?.radiusTop === 0.33); pool.material = pool.material.clone(); const BLUE = new THREE.Color('#3f9fe0'), INKY = new THREE.Color('#27327e');
  const drops = [0, 1, 2, 3].map((i) => { const d = ball(G, '#9fd8ff', 0.045, 0, 0, 0); d.userData.detached = true; return d; });
  G.rotation.y = -0.45;                                                     // turned a little to the viewer, so both piles show
  return { G, A, tick(u) {
    // one page: up off the written pile and held up to be seen, into the tub, scrubbed, held up again, laid on the clean pile
    const ax = path(u, [[0, 0.5], [0.06, 0.5], [0.15, 0.98], [0.24, 0.98], [0.32, 0.72], [0.56, 0.72], [0.65, 0.98], [0.78, 0.98], [0.9, 0.34], [1, 0.34]]);
    const ay = path(u, [[0, 0.115], [0.06, 0.115], [0.15, 0.8], [0.24, 0.8], [0.32, 0.46], [0.56, 0.46], [0.65, 0.8], [0.78, 0.8], [0.9, 0.115], [1, 0.115]]);
    const az = path(u, [[0, -0.84], [0.06, -0.84], [0.15, -0.06], [0.24, -0.06], [0.32, 0], [0.56, 0], [0.65, -0.06], [0.78, -0.06], [0.9, 0.74], [1, 0.74]]);
    const lean = path(u, [[0, FLAT], [0.06, FLAT], [0.15, -0.12], [0.24, -0.12], [0.32, -0.2], [0.56, -0.2], [0.65, -0.12], [0.78, -0.12], [0.9, FLAT], [1, FLAT]]);
    const scrub = S(0.31, 0.34, u) * (1 - S(0.53, 0.56, u)), s1 = sin(u * TAU * 20);
    A.position.set(ax, ay + scrub * 0.05 * s1, az); A.rotation.set(lean, YAW, 0); A.paint(1.05 * S(0.33, 0.54, u));
    pool.material.color.copy(BLUE).lerp(INKY, S(0.33, 0.5, u) * (1 - S(0.7, 0.92, u)));
    N.position.copy(dirty); N.position.y -= 0.004; N.rotation.set(FLAT, YAW, 0); N.paint(0); E.position.copy(done); E.position.y -= 0.004; E.rotation.set(FLAT, YAW, 0); E.paint(2);
    const reach = S(0.01, 0.06, u) * (1 - S(0.905, 0.97, u));
    U.rotation.y = path(u, [[0, 0], [0.06, 0.6], [0.16, 0], [0.78, 0], [0.9, -0.6], [0.98, 0], [1, 0]]);
    U.rotation.z = -0.22 * bump(0.0, 0.12, u) - 0.2 * scrub - 0.03 * s1 * scrub - 0.2 * bump(0.84, 0.96, u);
    B.scale.set(1, 1 + 0.015 * sin(u * TAU * 5), 1);
    H.rotation.z = -0.3 * scrub ; H.rotation.x = 0.18 * bump(0.64, 0.8, u); H.rotation.y = 0.25 * sin(u * TAU * 3) * scrub;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.04, 0.34, 0.6, 0.95); });
    const flat = lean / FLAT;
    for (const o of arms) {
      const sh = at(U, G, 0.02, 0.0, o.s * 0.23);
      const rest = V(0.3, 0.3 + 0.012 * sin(u * TAU * 5 + o.s), o.s * 0.2);
      const grip = V(A.position.x - o.s * 0.27 * cos(YAW), A.position.y + 0.04 * (1 - flat), A.position.z + o.s * 0.27 * sin(YAW));
      const hand = rest.lerp(grip, reach); o.hand.position.copy(hand); o.up.set(sh, hand);
    }
    tail.forEach((t, i) => { const f = i / 10, a = 2.6 + f * 2.2; t.position.set(-0.3 - 0.55 * sin(f * 1.7), 0.22 - 0.08 * sin(f * Math.PI) + 0.35 * f * f + 0.02 * f * sin(u * TAU * 4 - f * 3), 0.42 * f * f + 0.07 * f * sin(u * TAU * 3 - f * 2)); });
    drops.forEach((d, i) => { const q = (u * 14 + i * 0.25) % 1, an = i * 1.7 + 0.6; d.position.set(0.72 + cos(an) * 0.36 * q, 0.3 + 0.3 * sin(Math.PI * q), sin(an) * 0.36 * q); show(d, scrub * sin(Math.PI * q)); });
  } };
}

export { raccoon };

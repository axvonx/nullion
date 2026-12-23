// Agent 8's critters: rough models. Creatures face +x. Everything moves by continuous values of u.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared helpers
const PI = Math.PI, abs = Math.abs, lerp = (a, b, k) => a + (b - a) * k;
const E = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)); // up over a..b, down over c..d
const blink = (u, ...at) => 1 - at.reduce((s, a) => s + E(a - 0.03, a, a, a + 0.03, u), 0);
const zero = (k) => max(1e-4, k);
const loose = (o) => { o.userData.detached = true; return o; }; // meant to come apart
const scenery = loose;
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; }; // a colour that can blend
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
const V = (a) => new THREE.Vector3(...a);
// an eye that shuts by closing: returns set(open 0..1)
function eye(p, x, y, z, r, s = Math.sign(z) || 1, lid = INK) {
  const g = grp(p, x, y, z), o = grp(g); ball(o, '#fff6d8', r, 0, 0, 0); ball(o, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, lid, [[-r, 0.01, s * r * 0.8], [0, -r * 0.35, s * r * 1.08], [r, 0.01, s * r * 0.8]], r * 0.22);
  const set = (k) => { o.scale.y = max(0.1, k); o.scale.z = 0.7 + 0.3 * k; shut.scale.setScalar(zero(1 - k * 1.6)); };
  set(1); return set;
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };
// a limb that stays joined to both of its ends: set(a, b)
function limb(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), ea = ball(p, c, r, 0, 0, 0), eb = ball(p, c, r2, 0, 0, 0), up = new THREE.Vector3(0, 1, 0);
  return (a, b) => { const A = V(a), d = V(b).sub(A), len = d.length(); o.position.copy(A).addScaledVector(d, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); ea.position.set(...a); eb.position.set(...b); };
}
// a walking foot after distance d: planted (moving back under the body) for `duty` of a stride L, then lifted forward
function gait(d, off, L, h = 0.1, duty = 0.6) {
  const p = (((d / L + off) % 1) + 1) % 1, a = (L * duty) / 2;
  if (p < duty) return { x: a - 2 * a * (p / duty), y: 0 };
  const q = (p - duty) / (1 - duty); return { x: -a + 2 * a * (0.5 - 0.5 * cos(PI * q)), y: h * sin(PI * q) };
}

// ---- meerkats: up out of the ground one by one, wait for the last, look, duck together
function meerkat(p) {
  const g = grp(p), a = '#d99b52', b = '#f3ddaa', d = '#4a2a1c', all = grp(g), body = grp(all);
  ball(body, a, 0.17, 0, 0.14, 0, 1, 1.2, 1);
  const chest = grp(body, 0, 0.14, 0); ball(chest, a, 0.15, 0, 0.22, 0, 1, 1.5, 0.95); ball(chest, b, 0.11, 0.08, 0.2, 0, 0.8, 1.7, 0.9);
  const arms = [-1, 1].map((s) => { const q = grp(chest, 0.04, 0.42, s * 0.12); seg(q, a, [0, 0, 0], [0.13, -0.14, -s * 0.02], 0.045, 0.035); ball(q, d, 0.042, 0.14, -0.16, -s * 0.03); return q; });
  const H = grp(chest, 0.02, 0.6, 0); ball(H, a, 0.16, 0, 0, 0, 1.05, 0.95, 1); ball(H, b, 0.09, 0.14, -0.04, 0, 1.6, 0.8, 0.9); ball(H, INK, 0.04, 0.29, -0.02, 0);
  const eyes = [], ears = [-1, 1].map((s) => { ball(H, d, 0.085, 0.085, 0.035, s * 0.105); eyes.push(eye(H, 0.11, 0.04, s * 0.135, 0.05, s)); return ball(H, d, 0.055, -0.05, 0.11, s * 0.13, 0.7, 1, 1); });
  const tl = grp(body, -0.1, 0.12, 0); tube(tl, a, [[0, 0, 0], [-0.2, -0.07, 0.02], [-0.32, 0, 0.05]], 0.035); ball(tl, d, 0.055, -0.33, 0.01, 0.05);
  return { g, all, chest, H, arms, eyes, ears, tl };
}
function meerkats() {
  const G = new THREE.Group(), at = [-1.14, -0.38, 0.38, 1.14];
  const K = at.map((x) => { const h = add(G, new THREE.TorusGeometry(0.21, 0.07, 8, 18), '#8b8b98', x, 0.02, 0); h.rotation.x = PI / 2; loose(h); loose(add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 18), INK, x, 0.005, 0)); const M = meerkat(G); M.g.position.x = x; return M; });
  scenery(bx(G, '#8a6a42', 2.9, 1.15, 0.6, 0, -0.6, 0));
  return { G, tick(u) { K.forEach((M, k) => {
    const t = 0.012 + k * 0.13;
    const rise = S(t, t + 0.07, u), pop = E(t + 0.03, t + 0.08, t + 0.08, t + 0.14, u), ready = E(0.84, 0.87, 0.89, 0.92, u), down = S(0.9, 0.965, u);
    const r = rise * (1 - down), sy = r * (1 + 0.22 * pop + 0.14 * ready) * (1 + 0.015 * sin(u * TAU * 7 + k * 2)), sxz = r * (1 - 0.1 * pop - 0.08 * ready) * (0.6 + 0.4 * r);
    M.all.scale.set(zero(sxz > 0.02 ? 1 - 0.1 * pop - 0.08 * ready : 0), zero(r > 0.001 ? 1 + 0.22 * pop + 0.14 * ready + 0.015 * sin(u * TAU * 7 + k * 2) : 0), zero(sxz > 0.02 ? 1 - 0.1 * pop : 0)); M.all.position.y = -1.12 * (1 - r);
    const look = E(0.57, 0.63, 0.78, 0.85, u), glance = sin(PI * S(t + 0.13, t + 0.21, u)) * (k % 2 ? 1 : -1);
    M.H.rotation.y = -0.15 - 1.0 * look + 0.45 * glance * (1 - look); M.H.rotation.z = 0.12 * sin(u * TAU * 5 + k) * (1 - look) - 0.1 * pop;
    M.chest.rotation.z = 0.05 * sin(u * TAU * 4 + k * 1.7); M.arms.forEach((q, i) => { q.rotation.z = 0.35 * pop + 0.08 * sin(u * TAU * 6 + i * 2 + k); });
    M.eyes.forEach((set) => set(blink(u, t + 0.25, 0.78))); M.ears.forEach((e, i) => { e.scale.y = 1 + 0.25 * sin(u * TAU * 8 + k + i) * E(t + 0.1, t + 0.14, t + 0.18, t + 0.22, u); });
    M.tl.rotation.y = 0.35 * sin(u * TAU * 3 + k * 1.3); M.tl.rotation.z = -0.2 * pop;
  }); } };
}

// ---- magpie: walks in, plucks a minute mark off the dial, stows it under a wing, struts back
function magpie() {
  const G = new THREE.Group(), k = '#1b1d30', blue = '#2f6fd0', w = '#f4f1e6', gold = '#ffb628', hipY = 0.38;
  const P = grp(G), B = grp(P, 0, 0.5, 0);
  ball(B, k, 0.27, 0, 0, 0, 1.35, 0.95, 0.9); ball(B, w, 0.22, 0.06, -0.08, 0, 1.3, 0.85, 1.08);
  const tail = grp(B, -0.3, 0.05, 0); seg(tail, k, [0, 0, 0], [-0.35, 0.16, 0], 0.09, 0.075);
  const tip = grp(tail, -0.35, 0.16, 0); seg(tip, blue, [0, 0, 0], [-0.33, 0.18, 0], 0.085, 0.045);
  const H = grp(B, 0.3, 0.2, 0); ball(H, k, 0.19, 0, 0, 0); rod(H, '#444a5c', [0.14, 0, 0], [0.42, -0.04, 0], 0.075, 0.012);
  const neck = limb(B, k, 0.16, 0.14);
  const eyes = [-1, 1].map((s) => eye(H, 0.09, 0.05, s * 0.15, 0.07, s, w)), beak = grp(H, 0.42, -0.04, 0);
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.12, 0.08, s * 0.23); ball(g, blue, 0.2, -0.18, -0.03, 0, 1.55, 0.7, 0.28); ball(g, w, 0.1, -0.03, 0, s * 0.03, 1.5, 0.9, 0.35); ball(g, k, 0.1, -0.42, -0.06, 0, 1.6, 0.5, 0.3); return g; });
  const legs = [-1, 1].map((s) => ({ s, up: limb(P, '#8a8494', 0.032), lo: limb(P, '#8a8494', 0.03), toe: bx(P, '#8a8494', 0.17, 0.04, 0.08, 0, 0, 0) }));
  const X0 = -0.75, X1 = 0.35, L = (X1 - X0) / 3;
  function pose(u) {
    const go = S(0.02, 0.3, u), back = S(0.74, 0.95, u), d = (X1 - X0) * (go + back);
    P.position.x = X0 + (X1 - X0) * (go - back);
    const face = E(0.3, 0.38, 0.54, 0.62, u), about = S(0.66, 0.74, u) + S(0.95, 1, u); P.rotation.y = 1.9 * face + PI * about;
    const turning = E(0.3, 0.33, 0.36, 0.39, u) + E(0.54, 0.57, 0.6, 0.63, u) + E(0.66, 0.69, 0.72, 0.74, u) + E(0.95, 0.97, 0.98, 1, u);
    const bob = E(0.02, 0.06, 0.27, 0.3, u) + E(0.74, 0.77, 0.92, 0.95, u), strut = sin((d / L) * TAU * 2);
    const peck = E(0.39, 0.45, 0.47, 0.53, u), wind = E(0.36, 0.39, 0.39, 0.43, u);
    B.position.set(0, 0.5 + 0.03 * abs(strut) * bob + 0.008 * sin(u * TAU * 8), 0); B.rotation.z = 0.3 * peck - 0.12 * wind;
    const stow = E(0.53, 0.6, 0.65, 0.71, u);
    H.position.set(0.3 + 0.05 * peck + 0.06 * strut * bob - 0.1 * stow, 0.2 + 0.2 * peck - 0.04 * wind + 0.1 * stow, 0.1 * stow);
    H.rotation.set(0, -2.5 * stow + 0.25 * sin(u * TAU * 3) * (1 - face - stow), -0.3 * stow - 0.25 * wind + 0.1 * peck);
    neck([0.2, 0.06, 0], [H.position.x, H.position.y, H.position.z]);
    const lift = E(0.54, 0.6, 0.66, 0.72, u); wings.forEach((g, i) => { g.rotation.set((i ? -1 : 1) * (0.06 * abs(strut) * bob + (i ? 0.95 * lift : 0.2 * lift)), 0, i ? -0.55 * lift : -0.2 * lift); });
    tail.rotation.z = 0.14 * sin((d / L) * TAU * 2 - 0.9) * bob + 0.25 * peck + 0.05 * sin(u * TAU * 5); tip.rotation.z = 0.16 * sin((d / L) * TAU * 2 - 1.8) * bob + 0.07 * sin(u * TAU * 5 - 0.8);
    eyes.forEach((set) => set(blink(u, 0.16, 0.5, 0.88)));
    legs.forEach((l, i) => {
      const f = gait(d, i * 0.5, L, 0.12), hop = turning * 0.07 * max(0, sin(u * TAU * 22 + i * PI)), hx = -0.02, z = l.s * 0.11;
      const hip = [hx, hipY + B.position.y - 0.5, z], foot = [hx + f.x, 0.03 + f.y + hop, z], knee = [(hip[0] + foot[0]) / 2 - 0.07, (hip[1] + foot[1]) / 2, z];
      l.up(hip, knee); l.lo(knee, foot); l.toe.position.set(foot[0] + 0.05, foot[1] - 0.01, z);
    });
    G.updateMatrixWorld(true);
  }
  // the dial stands where the beak reaches
  pose(0.46); const slot = beak.getWorldPosition(new THREE.Vector3()); slot.z -= 0.02;
  const cx = slot.x, cy = slot.y - 0.86, zr = slot.z - 0.07;
  const rim = add(G, new THREE.TorusGeometry(1.0, 0.045, 8, 48, PI), '#8c8c96', cx, cy, zr); loose(rim); loose(bx(G, '#8c8c96', 2.05, 0.08, 0.08, cx, cy, zr)); loose(rod(G, '#c8c8d2', [cx, cy, zr], [cx + 0.4, cy + 0.62, zr], 0.028));
  for (let i = 0; i <= 8; i++) { if (i === 4) continue; const a = PI * (0.04 + (0.92 * i) / 8), q = loose(bx(G, gold, 0.17, 0.055, 0.05, cx + cos(a) * 0.86, cy + sin(a) * 0.86, zr + 0.05)); q.rotation.z = a; }
  const mark = loose(bx(G, gold, 0.06, 0.19, 0.06, slot.x, slot.y, slot.z)), fresh = null;
  const tmp = new THREE.Vector3();
  return { G, tick(u) {
    pose(u); beak.getWorldPosition(tmp);
    const take = S(0.455, 0.49, u), gone = S(0.63, 0.69, u);
    mark.position.copy(slot).lerp(tmp, take); mark.scale.setScalar(zero((1 + 0.45 * E(0.4, 0.44, 0.46, 0.49, u)) * (1 - gone)));
    mark.rotation.z = 0.8 * take;
    if (u > 0.84) { const k = S(0.86, 0.97, u); mark.position.copy(slot); mark.position.y += 0.42 * (1 - k * k); mark.rotation.z = 0; mark.scale.setScalar(zero(S(0.85, 0.89, u))); }
  } };
}

// ---- water bears. Constant: mint body in plump creased segments, eight stubby clawed legs, a blunt tube mouth, bead eyes, no ears.
// Curls by drawing itself into a ridged barrel that still shows its mouth dimple and claw tips.
const MINT = '#66d9b8', MINT2 = '#3fae96', CREASE = '#23705f';
function bear(p, n, r, step) {
  const g = grp(p), C = -((n - 1) * step) / 2, roll = grp(g, C, r + 0.12, 0), body = grp(roll, -C, 0, 0), legs = [];
  const segs = []; for (let i = 0; i < n; i++) segs.push(ball(body, MINT, r * (i === 0 || i === n - 1 ? 0.98 : 1.06), -i * step, 0, 0, 0.72, 1, 1));
  const creases = []; for (let i = 0; i < n - 1; i++) { const t = add(body, new THREE.TorusGeometry(r * 0.86, r * 0.075, 6, 24), CREASE, -(i + 0.5) * step, 0, 0); t.rotation.y = PI / 2; creases.push(t); }
  const H = grp(body, r * 0.9, -r * 0.04, 0); ball(H, MINT, r * 0.78, 0, 0, 0); rod(H, MINT, [r * 0.45, -r * 0.12, 0], [r * 1.14, -r * 0.24, 0], r * 0.4, r * 0.34);
  const lip = add(H, new THREE.TorusGeometry(r * 0.26, r * 0.11, 8, 16), MINT2, r * 1.15, -r * 0.242, 0); lip.rotation.y = PI / 2; ball(H, INK, r * 0.2, r * 1.11, -r * 0.235, 0, 0.6, 1, 1);
  const eyes = [-1, 1].map((s) => { const q = grp(H, r * 0.36, r * 0.2, s * r * 0.64); ball(q, INK, r * 0.19, 0, 0, 0); ball(q, '#ffffff', r * 0.07, r * 0.09, r * 0.08, s * r * 0.14); return (k) => { q.scale.y = max(0.18, k); }; });
  const hc = r + 0.12, drop = hc - r * 0.5 - 0.055;
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const x = -(i / 3) * step * (n - 1) + (s < 0 ? step * 0.4 : 0), q = grp(body, x, -r * 0.5, s * r * 0.66);
    seg(q, MINT2, [0, 0, 0], [0.02, -drop, s * r * 0.62], r * 0.34, r * 0.24);
    for (const d of [-1, 0, 1]) tube(q, PALE, [[0.02 + r * 0.08, -drop, s * r * 0.68 + d * r * 0.13], [0.02 + r * 0.32, -drop + 0.004, s * r * 0.76 + d * r * 0.23], [0.02 + r * 0.44, -drop - 0.042, s * r * 0.8 + d * r * 0.27]], r * 0.065);
    legs.push({ q, x, i, s }); }
  const barrel = grp(roll); { const R = r * 1.14; const c = add(barrel, new THREE.CylinderGeometry(R, R, r * 1.5, 24), MINT, 0, 0, 0); c.rotation.z = PI / 2;
    for (const x of [-0.75, 0.75]) ball(barrel, MINT, R, x * r, 0, 0, 0.42, 1, 1);
    for (const x of [-0.72, -0.24, 0.24, 0.72]) { const t = add(barrel, new THREE.TorusGeometry(R, r * 0.085, 6, 28), CREASE, x * r, 0, 0); t.rotation.y = PI / 2; }
    const d = add(barrel, new THREE.TorusGeometry(r * 0.25, r * 0.09, 8, 16), MINT2, r * 1.23, -r * 0.1, 0); d.rotation.y = PI / 2; ball(barrel, INK, r * 0.19, r * 1.19, -r * 0.1, 0, 0.6, 1, 1);
    for (const x of [-0.48, 0, 0.48]) for (const s of [-1, 1]) { const a = 0.62, y = -sin(a) * R, z = s * cos(a) * R; ball(barrel, MINT2, r * 0.2, x * r, y, z); for (const k of [-1, 1]) tube(barrel, PALE, [[x * r + k * r * 0.07, y, z + s * r * 0.14], [x * r + k * r * 0.14 + r * 0.12, y - r * 0.08, z + s * r * 0.24], [x * r + k * r * 0.16 + r * 0.14, y - r * 0.22, z + s * r * 0.2]], r * 0.05); } }
  barrel.scale.setScalar(1e-4);
  return { g, roll, C, eyes,
    // d = distance walked, c = curled 0..1, L = stride
    pose(u, d, c, L) {
      const br = 0.03 * sin(u * TAU * 9), full = S(0.55, 0.95, c), k = S(0, 0.75, c);
      barrel.scale.setScalar(zero(full));
      segs.forEach((o, i) => { o.position.x = lerp(-i * step, C - (i - (n - 1) / 2) * r * 0.36, k); o.position.y = (1 - c) * 0.02 * sin((d / L) * TAU - i * 1.3) + br * r * (1 - c); o.scale.set(lerp(0.72, 0.55, k), 1 + br - 0.08 * k, 1 + br * 0.5 - 0.08 * k); });
      creases.forEach((t, i) => { t.position.set((segs[i].position.x + segs[i + 1].position.x) / 2, (segs[i].position.y + segs[i + 1].position.y) / 2, 0); });
      H.position.set(lerp(r * 0.9, C + r * 0.2, k), lerp(-r * 0.04, -0.03, k) + (1 - c) * 0.015 * sin((d / L) * TAU + 0.6), 0); H.scale.setScalar(lerp(1, 0.8, k)); H.rotation.z = (1 - c) * 0.07 * sin(u * TAU * 5) - 0.12 * E(0, 0.5, 0.5, 1, c);
      eyes.forEach((set) => set((1 - S(0.35, 0.8, c)) * blink(u, 0.08, 0.9)));
      legs.forEach((l) => { const f = gait(d, (l.i % 2) * 0.5 + (l.s > 0 ? 0.25 : 0), L, r * 0.3); l.q.position.set(lerp(l.x + f.x, C + (l.x - C) * 0.3, k), -r * 0.5 + lerp(f.y, r * 0.3, k), l.s * r * lerp(0.66, 0.3, k)); l.q.scale.setScalar(zero(1 - k)); });
    } };
}
function bearSmram() {
  const G = new THREE.Group(), r = 0.27, B = bear(G, 4, r, 0.2), XA = -0.76, XB = -0.27, XD = 1.1, L = (XB - XA) / 2;
  // an open drawer box with a lid hinged on its far side
  const wood = '#9a5a30', dark = '#6a3a22', D = grp(G, XD, 0, 0);
  bx(D, wood, 0.76, 0.06, 0.82, 0, 0.03, 0); for (const z of [-0.38, 0.38]) bx(D, wood, 0.76, 0.72, 0.06, 0, 0.37, z); for (const x of [-0.36, 0.36]) bx(D, x > 0 ? dark : wood, 0.06, 0.72, 0.72, x, 0.37, 0); ball(D, '#e8c868', 0.07, 0.43, 0.32, 0);
  const hinge = grp(D, 0.4, 0.79, 0), lid = bx(hinge, dark, 0.8, 0.07, 0.84, -0.4, 0, 0);
  return { G, tick(u) {
    const curl = E(0.18, 0.26, 0.66, 0.74, u), fin = S(0.27, 0.37, u), out = S(0.53, 0.63, u), f = fin - out;
    const walk1 = S(0, 0.17, u), turn1 = S(0.76, 0.82, u), walk2 = S(0.82, 0.93, u), turn2 = S(0.93, 0.99, u);
    const d = (XB - XA) * (walk1 + walk2) + L * 0.8 * E(0.14, 0.17, 0.76, 0.82, u); // it stops with a foot in the air and carries on from there
    B.pose(u, d, curl, L);
    const cx = XA + (XB - XA) * (walk1 - walk2);
    const rest = cx + B.C, fx = S(0, 0.72, f), px = lerp(rest, XD, fx), py = lerp(r + 0.12, 0.39, S(0.6, 1, f)) + 1.18 * sin(PI * min(1, f * 1.0)) * (1 - 0.25 * S(0.6, 1, f));
    B.g.position.x = px - B.C; B.roll.position.y = py - 0.06 * E(0.22, 0.26, 0.27, 0.3, u) - 0.04 * curl * (1 - S(0, 0.1, f));
    B.roll.rotation.z = -TAU * S(0, 0.8, f);
    B.g.rotation.y = 0; const yaw = PI * (turn1 + turn2); B.g.position.x = (px - B.C) + B.C * (1 - cos(yaw)); B.g.position.z = B.C * sin(yaw); B.g.rotation.y = yaw;
    const shut = E(0.39, 0.45, 0.48, 0.53, u); hinge.rotation.z = -1.85 * (1 - shut) - 0.05 * sin(u * TAU * 40) * E(0.45, 0.46, 0.47, 0.48, u);
  } };
}
function bearKern() {
  const G = new THREE.Group(), r = 0.28, B = bear(G, 3, r, 0.22), XA = -0.62, XB = -0.3, L = (XB - XA) / 2, BX = 0.75;
  loose(bx(G, '#6c7088', 0.09, 1.5, 0.09, BX + 0.55, 0.75, -0.12)); loose(bx(G, '#6c7088', 0.64, 0.08, 0.09, BX + 0.26, 1.49, -0.12));
  const bell = grp(G, BX, 1.47, -0.12); rod(bell, '#c98a22', [0, 0, 0], [0, -0.14, 0], 0.03); add(bell, new THREE.CylinderGeometry(0.11, 0.3, 0.38, 18), '#f0b73a', 0, -0.27, 0); ball(bell, '#f0b73a', 0.12, 0, -0.09, 0); add(bell, new THREE.CylinderGeometry(0.34, 0.34, 0.06, 18), '#c98a22', 0, -0.47, 0);
  const clapper = grp(bell, 0, -0.3, 0); rod(clapper, '#7a5018', [0, 0, 0], [0, -0.32, 0], 0.035); ball(clapper, '#7a5018', 0.11, 0, -0.34, 0);
  const waves = []; for (const s of [-1, 1]) for (const R of [0.46, 0.64]) { const t = loose(add(G, new THREE.TorusGeometry(R, 0.035, 6, 16, 1.1), '#ffe58a', BX, 1.12, 0)); t.rotation.z = (s > 0 ? 0 : PI) - 0.55; waves.push({ t, R }); }
  loose(bx(G, '#4a4f68', 2.0, 0.07, 0.8, -0.3, -0.035, 0));
  const dust = [...Array(6)].map(() => loose(ball(G, '#aab6d8', 0.08, 0, 0, 0)));
  return { G, tick(u) {
    const ring = E(0.19, 0.22, 0.44, 0.58, u), swing = 0.55 * ring * sin((u - 0.19) * TAU * 10);
    bell.rotation.z = swing; clapper.rotation.z = -0.8 * ring * sin((u - 0.215) * TAU * 10);
    waves.forEach(({ t }, i) => { t.scale.setScalar(zero(E(0.2 + (i % 2) * 0.02, 0.235 + (i % 2) * 0.02, 0.42, 0.49, u) * (1 + 0.08 * sin(u * TAU * 20 - i)))); });
    const flinch = E(0.23, 0.26, 0.27, 0.3, u), curl = E(0.29, 0.38, 0.72, 0.81, u), walk1 = S(0.0, 0.2, u), turn1 = S(0.82, 0.86, u), walk2 = S(0.86, 0.95, u), turn2 = S(0.95, 0.995, u);
    B.pose(u, (XB - XA) * (walk1 + walk2), curl, L);
    const full = S(0.55, 0.95, curl);
    const T = [0.42, 0.52, 0.59], Hs = [0.42, 0.16]; let hop = 0, squash = 0; Hs.forEach((h, i) => { if (u > T[i] && u < T[i + 1]) hop = h * sin(PI * (u - T[i]) / (T[i + 1] - T[i])); }); T.forEach((t) => { squash += E(t - 0.014, t, t, t + 0.022, u); });
    const x = XA + (XB - XA) * (walk1 - walk2);
    B.roll.position.y = r + 0.12 + hop + 0.16 * flinch - full * (0.12 - r * 0.25) - 0.04 * squash; B.roll.rotation.z = 0.12 * flinch + 0.1 * sin((u - 0.6) * TAU * 9) * E(0.59, 0.61, 0.62, 0.7, u);
    B.roll.scale.set(1 + 0.14 * squash, 1 - 0.16 * squash, 1 + 0.07 * squash);
    const yaw = PI * (turn1 + turn2); B.g.position.set(x + B.C * (1 - cos(yaw)), 0, B.C * sin(yaw)); B.g.rotation.y = yaw;
    dust.forEach((d, i) => { const t = T[i < 4 ? 1 : 2], k = min(1, max(0, (u - t) / 0.06)), s = i % 2 ? 1 : -1; d.position.set(x + B.C + s * (0.36 + 0.26 * k + (i > 1 ? 0.06 : 0)), 0.09 + 0.1 * k + (i > 1 ? 0.05 : 0), 0.15); d.scale.setScalar(zero(sin(PI * k) * (i > 3 ? 0.8 : 1.2))); });
  } };
}

// ---- latch clam: a chained shell that opens a crack, peeks, and claps shut
function shellHalf(up) {
  const geo = new THREE.SphereGeometry(0.72, 48, 16, 0, TAU, 0, PI / 2), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(z, x + 0.72), rib = 1 + 0.1 * cos(a * 16) * min(1, (x + 0.72) / 0.6); P.setXYZ(i, x * rib, y * 0.62 * rib + 0.05 * cos(a * 16) * (1 - y / 0.72), z * rib); }
  geo.computeVertexNormals(); if (!up) geo.scale(1, -0.7, 1); return geo;
}
function clam() {
  const G = new THREE.Group(), C = grp(G, -0.85, 0.34, 0), shell = '#8f6ad6', lip = '#e8c8ff', iron = '#aab6c8';
  const hinge = grp(C, -0.72, 0, 0), top = grp(hinge, 0.72, 0, 0), bot = grp(C);
  add(bot, shellHalf(false), shell); add(top, shellHalf(true), shell);
  const rim = (p) => { const pts = []; for (let i = 0; i <= 48; i++) { const a = (i / 48) * TAU; pts.push([cos(a) * 0.72, 0.035 * sin(a * 9), sin(a) * 0.72]); } tube(p, lip, pts, 0.045); }; rim(top); rim(bot);
  add(bot, new THREE.CylinderGeometry(0.66, 0.66, 0.03, 32), '#2a1440', 0, -0.01, 0);
  ball(bot, '#fffbe8', 0.12, -0.15, 0.09, 0);
  const eyes = [-1, 1].map((s) => { const g = grp(bot, 0.42, 0, s * 0.3), stalk = limb(g, '#e88aa0', 0.05), e = grp(g); const set = eye(e, 0, 0, 0, 0.135, s); return { g, stalk, e, set, s }; });
  // the latch: a heavy bar hinged on the lower shell that swings up over the upper lip
  bx(bot, iron, 0.2, 0.12, 0.16, 0.8, -0.17, 0);
  const latch = grp(C, 0.9, -0.17, 0); bx(latch, '#e8c868', 0.11, 0.5, 0.22, 0, 0.2, 0); ball(latch, '#e8c868', 0.11, 0, 0.45, 0); bx(latch, '#e8c868', 0.2, 0.1, 0.22, -0.07, 0.45, 0); ball(latch, iron, 0.09, 0, 0, 0.1);
  const flash = grp(C, 1.0, 0.28, 0.2); for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.55; loose(rod(flash, '#ffffff', [cos(a) * 0.16, sin(a) * 0.16, 0], [cos(a) * 0.36, sin(a) * 0.36, 0], 0.03)); }
  // the crab that would like to get in: body on `Kb`, so it can lean back on its own planted feet
  const K = grp(G, 1.7, 0, 0.1), Kb = grp(K), red = '#f08a3a', deep = '#b8551f'; ball(Kb, red, 0.23, 0, 0.29, 0, 1.2, 0.85, 1.1);
  const keyes = [-1, 1].map((s) => { rod(Kb, deep, [-0.1, 0.42, s * 0.1], [-0.14, 0.6, s * 0.12], 0.03); return eye(Kb, -0.15, 0.64, s * 0.12, 0.085, s || 1); });
  const brows = [-1, 1].map((s) => rod(Kb, INK, [-0.19, 0.69, s * 0.05], [-0.14, 0.725, s * 0.2], 0.024));
  const klegs = []; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) klegs.push({ s, i, a: limb(K, deep, 0.035), b: limb(K, deep, 0.03) });
  const claws = [-1, 1].map((s) => { const up = limb(K, deep, 0.065, 0.055), lo = limb(K, red, 0.055, 0.05), pincer = grp(K); ball(pincer, red, 0.1, 0, 0, 0); const jaws = [-1, 1].map((t) => { const j = grp(pincer); ball(j, red, 0.09, -0.11, 0, 0, 1.6, 0.55, 0.9); return { j, t }; }); return { s, up, lo, pincer, jaws }; });
  const dust = [0, 1, 2, 3, 4, 5].map(() => loose(ball(G, '#aab6d8', 0.08, 0, 0, 0)));
  const sweat = [0, 1].map(() => loose(ball(G, '#8fe0ff', 0.065, 0, 0, 0, 0.8, 1.3, 0.8)));
  // the restart sign, right over the latch
  const again = grp(G, 0.05, 1.38, 0.2); again.rotation.y = 0.55; const spin = grp(again); loose(add(spin, new THREE.TorusGeometry(0.29, 0.07, 8, 28, TAU * 0.75), '#3fdf7a')); { const t = TAU * 0.75, c = loose(add(spin, new THREE.ConeGeometry(0.15, 0.25, 8), '#3fdf7a', 0.29 * cos(t), 0.29 * sin(t), 0)); c.rotation.z = t; }
  const P3 = [0.475, 0.555, 0.635];
  return { G, tick(u) {
    // .0-.12 gaping, crab idle far off; .13-.19 shuts; .21-.27 latch swings over by itself, flash; .29-.39 crab runs up; .40 grabs;
    // .43-.67 three great heaves; .68-.73 claws slip, it lands on its behind; .73-.80 sulks; .80-.90 restart; .84 latch drops, shell opens
    const shut = S(0.13, 0.19, u) * (1 - S(0.875, 0.945, u)), lock = S(0.21, 0.27, u) * (1 - S(0.84, 0.875, u));
    const come = S(0.29, 0.39, u), grab = S(0.385, 0.425, u) * (1 - S(0.675, 0.69, u)), slip = S(0.675, 0.725, u), sit = S(0.7, 0.735, u) * (1 - S(0.9, 0.97, u));
    const heave = P3.reduce((s, c) => s + E(c - 0.04, c - 0.008, c + 0.012, c + 0.035, u), 0), strain = grab * heave, shake = sin(u * TAU * 60) * strain;
    hinge.rotation.z = max(0.004, 0.8 * (1 - shut) + 0.012 * sin(u * TAU * 5) * (1 - shut) - 0.025 * E(0.18, 0.2, 0.2, 0.23, u));
    latch.rotation.z = -2.05 * (1 - lock) - 0.12 * E(0.265, 0.285, 0.285, 0.31, u);
    flash.scale.setScalar(zero(E(0.25, 0.275, 0.3, 0.35, u)));
    const out = 1 - S(0.09, 0.14, u) + S(0.91, 0.98, u);
    eyes.forEach((q, i) => { const k = out, x = 0.06 + 0.14 * k, y = 0.04 + 0.2 * k; q.stalk([0, 0, 0], [x, y, q.s * 0.035 * k]); q.e.position.set(x, y, q.s * 0.035 * k); q.e.scale.setScalar(zero(0.25 + 0.75 * k)); q.e.rotation.y = 0.3 * sin(u * TAU * 5 + i); q.g.scale.setScalar(zero(S(0, 0.25, k))); q.set(blink(u, 0.04, 0.99)); });
    // crab
    const walk = E(0.29, 0.31, 0.37, 0.39, u) + E(0.92, 0.94, 0.96, 0.98, u);
    const hx = lerp(1.7, 0.84, come) + 0.17 * strain - 0.03 * grab * (1 - heave);
    K.position.x = lerp(lerp(hx, 1.56, slip), 1.7, S(0.9, 0.98, u)); K.position.y = 0.025 * abs(sin(u * TAU * 40)) * walk;
    const lean = 0.2 * grab + 0.3 * strain + 0.8 * E(0.675, 0.71, 0.73, 0.77, u) + 0.25 * E(0.73, 0.77, 0.9, 0.97, u);
    Kb.rotation.z = -lean; Kb.position.set(0.012 * shake, -0.1 * sit - 0.03 * strain + 0.006 * sin(u * TAU * 8), 0); Kb.updateMatrix();
    const at = (x, y, z) => V([x, y, z]).applyMatrix4(Kb.matrix).toArray();
    klegs.forEach((l) => { const x = -0.14 + l.i * 0.14, lift = walk * max(0, sin(u * TAU * 40 + l.i * 2 + l.s)) * 0.07, skid = -0.16 * grab - 0.05 * strain * sin(u * TAU * 34 + l.i), splay = sit * (l.i - 1) * 0.08;
      const foot = [x * 2 + skid + splay, 0.035 + lift - K.position.y, l.s * 0.43], hip = at(x, 0.25, l.s * 0.14), knee = [(hip[0] + foot[0]) / 2 + x * 0.6, max(0.14, (hip[1] + foot[1]) / 2 + 0.14 + lift), l.s * 0.36]; l.a(hip, knee); l.b(knee, foot); });
    claws.forEach((c) => {
      const sh = at(-0.18, 0.31, c.s * 0.17), knob = [0.26 - K.position.x, 0.62, c.s * 0.14 - 0.1];
      const idle = at(-0.44, 0.52 + 0.05 * sin(u * TAU * 6 + c.s), c.s * 0.4), droop = at(-0.3, 0.13, c.s * 0.36), flail = at(-0.4, 0.78, c.s * 0.36);
      const free = idle.map((v, k) => lerp(v, droop[k], sit)).map((v, k) => lerp(v, flail[k], E(0.68, 0.7, 0.72, 0.75, u)));
      const tip = free.map((v, k) => lerp(v, knob[k], grab));
      const elbow = [(sh[0] + tip[0]) / 2 + 0.02, max(sh[1], tip[1]) + 0.2 * (1 - 0.85 * strain) - 0.14 * sit, (sh[2] + tip[2]) / 2 + c.s * 0.1];
      c.up(sh, elbow); c.lo(elbow, tip); c.pincer.position.set(...tip);
      c.jaws.forEach(({ j, t }) => { j.rotation.z = t * lerp(0.6 + 0.2 * sin(u * TAU * 16) * walk, 0.62, grab); });
    });
    keyes.forEach((set) => set(blink(u, 0.06, 0.55) * (1 - 0.85 * strain) * (1 - 0.45 * sit)));
    brows.forEach((o, i) => { o.scale.setScalar(zero(grab)); });
    dust.forEach((d, i) => { const c = P3[floor(i / 2)], k = min(1, max(0, (u - c + 0.02) / 0.07)), s = i % 2 ? 1 : -1; d.position.set(K.position.x - 0.5 - 0.22 * k + (i % 2) * 0.2, 0.08 + 0.2 * k, 0.1 + s * 0.4); d.scale.setScalar(zero(sin(PI * k) * 1.2)); });
    sweat.forEach((d, i) => { const f = (u * 12 + i * 0.5) % 1; d.position.set(K.position.x + 0.05 + 0.3 * f + i * 0.12, 1.05 - 0.2 * f * f + 0.1 * i, 0.1); d.scale.setScalar(zero(grab * S(0.43, 0.47, u) * sin(PI * f))); d.scale.y *= 1.3; });
    again.scale.setScalar(zero(E(0.775, 0.81, 0.9, 0.95, u))); spin.rotation.z = -TAU * 2 * S(0.78, 0.93, u);
  } };
}

// ---- dolphin: leaps one way with its right eye shut, turns under water, leaps back showing the open one
function dolphin() {
  const G = new THREE.Group(), a = '#4fa8d8', b = '#d8eef8';
  loose(bx(G, '#27364f', 3.2, 0.8, 1.75, 0, -0.4, 0));
  const foam = [-0.75, 0.75].map((x) => { const t = loose(add(G, new THREE.TorusGeometry(0.2, 0.04, 6, 20), PALE, x, 0.01, 0)); t.rotation.x = PI / 2; return t; });
  const D = grp(G), body = grp(D);
  const splash = [...Array(16)].map(() => loose(ball(G, '#d8eef8', 0.065, 0, 0, 0)));
  const prof = (x) => [x, 0.05 - 0.3 * x * x], front = grp(body), rear = grp(body, -0.2, 0.03, 0);
  for (let i = 0; i <= 14; i++) { const x = -0.55 + i * 0.072, r = 0.07 + 0.19 * Math.pow(sin(PI * min(0.93, (i + 1.8) / 16.5)), 1.3); const [px, py] = prof(x), back = x < -0.2, p = back ? rear : front, ox = back ? 0.2 : 0, oy = back ? -0.03 : 0; ball(p, a, r, px + ox, py + oy, 0, 1.2, 1, 0.85); if (i > 3 && i < 13) ball(p, b, r * 0.8, px + ox, py + oy - r * 0.34, 0, 1.2, 0.85, 0.98); }
  ball(front, a, 0.19, 0.45, 0.02, 0); rod(front, a, [0.55, -0.03, 0], [0.8, -0.11, 0], 0.085, 0.045); ball(front, a, 0.045, 0.8, -0.11, 0);
  const fin = add(front, new THREE.ConeGeometry(0.15, 0.34, 4), a, -0.08, 0.33, 0); fin.rotation.z = 0.55; fin.scale.z = 0.25;
  const flips = [-1, 1].map((s) => { const g = grp(front, 0.2, -0.14, s * 0.19); const f = ball(g, a, 0.13, -0.05, -0.08, s * 0.05, 0.6, 1.5, 0.25); f.rotation.z = -0.7; f.rotation.x = -s * 0.5; return g; });
  const fl = grp(rear, -0.4, -0.11, 0); ball(fl, a, 0.07, 0, 0, 0, 1.6, 0.8, 1); for (const s of [-1, 1]) { const q = ball(fl, a, 0.13, -0.09, 0, s * 0.12, 0.8, 0.3, 1.4); q.rotation.y = -s * 0.5; }
  const eyes = [-1, 1].map((s) => eye(front, 0.49, 0.07, s * 0.175, 0.078, s));
  const Z = (p, s) => { for (const y of [0.5, -0.5]) loose(bx(p, PALE, s, s * 0.22, 0.03, 0, y * s, 0)); const d = loose(bx(p, PALE, s * 1.25, s * 0.22, 0.03, 0, 0, 0)); d.rotation.z = 0.75; }; const zz = [0.13, 0.09].map((s) => { const g = grp(G); Z(g, s); return g; });
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, f = (u * 2) % 1, g = min(1, f / 0.68), turn = S(0.66, 0.98, f), dir = half ? -1 : 1;
    const air = sin(PI * g), x = dir * (-0.75 + 1.5 * (g * 0.7 + 0.3 * S(0, 1, g))), y = -0.37 + 1.31 * air;
    D.position.set(x, y, 0); D.rotation.set(0, PI * (half + turn), 0); body.rotation.z = 0.75 * sin(TAU * g);
    front.rotation.z = -0.06 * sin(TAU * g - 0.8); rear.rotation.z = 0.28 * sin(u * TAU * 8) * (0.45 + 0.55 * (1 - air)) - 0.2 * sin(TAU * g - 1.0); fl.rotation.z = 0.35 * sin(u * TAU * 8 - 1.1);
    flips.forEach((q) => { q.rotation.z = 0.25 * sin(u * TAU * 6) - 0.3 * air; });
    eyes[1](0.02); eyes[0](blink(u, 0.72)); // one side sleeps: the turn brings the other round
    foam.forEach((t, i) => { const at = i ? 1 : 0, near = (p) => max(0, 1 - abs((((u - p + 0.5) % 1) + 1) % 1 - 0.5) / 0.09); const k = near(at ? 0.33 : 0.0) + near(at ? 0.5 : 0.83); const w = near(at ? 0.33 : 0.0), v = near(at ? 0.5 : 0.83); t.scale.setScalar(zero(min(1.4, (w + v) * 1.3))); });
    [[0.02, -0.75], [0.335, 0.75], [0.52, 0.75], [0.835, -0.75]].forEach(([t, px], j) => { for (let i = 0; i < 4; i++) { const k = min(1, max(0, (((u - t) % 1 + 1) % 1) / 0.11)), q = splash[j * 4 + i], s = (i - 1.5) / 1.5; q.position.set(px + s * 0.45 * k, 0.03 + (0.55 - 0.2 * abs(s)) * sin(PI * k), 0.25 * (i % 2 ? 1 : -1)); q.scale.setScalar(zero(sin(PI * k) * 1.3)); } });
    zz.forEach((z, i) => { const k = E(0.08 + i * 0.03, 0.13 + i * 0.03, 0.23, 0.28, u); z.scale.setScalar(zero(k)); z.position.set(x + 0.15 + i * 0.2, y + 0.52 + i * 0.17 + 0.1 * S(0.08, 0.28, u), 0.2); });
  } };
}

// ---- snails. Constant: butter-yellow foot with a coral stripe, two tall eye stalks with big eyes
const BUTTER = '#e9d85c', CORAL = '#e8705a';
function snailBody(p) {
  const g = grp(p), F = grp(g);
  ball(F, BUTTER, 0.18, 0, 0.11, 0, 3.6, 0.65, 1.15); for (const s of [-1, 1]) tube(F, CORAL, [[-0.55, 0.12, s * 0.19], [0, 0.14, s * 0.212], [0.5, 0.12, s * 0.19]], 0.022);
  const H = grp(F, 0.56, 0.2, 0); ball(H, BUTTER, 0.2, 0, 0, 0, 1, 1.15, 0.95); tube(H, INK, [[0.19, -0.04, -0.07], [0.205, -0.08, 0], [0.19, -0.04, 0.07]], 0.016);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.03, 0.14, s * 0.1); rod(q, BUTTER, [0, 0, 0], [0.09, 0.34, s * 0.08], 0.045, 0.035); const tip = grp(q, 0.1, 0.39, s * 0.09); const set = eye(tip, 0, 0, 0, 0.105, s); return { q, set }; });
  return { g, F, H, stalks, pose(u, lean, shutK = 1, n = 3) { stalks.forEach(({ q, set }, i) => { q.rotation.z = lean + 0.2 * sin(u * TAU * n + i * 2.2); q.rotation.x = 0.08 * sin(u * TAU * (n + 1) + i); set(shutK * blink(u, 0.2 + i * 0.01, 0.7 + i * 0.01)); }); } };
}
// glide: how far along its foot ripple it is
const ripple = (B, d) => { const c = sin(d * TAU * 3); B.F.scale.set(1 + 0.1 * c, 1 - 0.06 * c, 1); };
function coil(p, c1, c2, R) { // a flat round spiral shell
  const g = grp(p); ball(g, c1, R, 0, 0, 0, 1, 1, 0.5);
  for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.2, r = R * 0.82 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * (R * 0.5 * Math.sqrt(max(0, 1 - (r / R) ** 2)) + 0.008)]); } tube(g, c2, pts, 0.028); }
  return g;
}
function snailJit() {
  const G = new THREE.Group(), W = grp(G), B = snailBody(W), R = 0.42, X0 = -0.55, X1 = 0.55;
  const P = grp(W, -0.17, 0.17, 0), sh = coil(P, '#f0903a', '#ffe86a', R); sh.position.y = R - 0.03;
  const prof = [[0.17, 0], [0.16, 0.08], [0.2, 0.15], [0.31, 0.2], [0.27, 0.22], [0.2, 0.19]].map(([x, y]) => new THREE.Vector2(x, y));
  const neck = grp(P, 0, 2 * R - 0.13, 0), lipm = add(neck, new THREE.LatheGeometry(prof, 24), '#f0903a'), melt = add(neck, new THREE.CylinderGeometry(0.23, 0.23, 0.04, 24), '#ffe86a', 0, 0.19, 0);
  const bubbles = [0, 1, 2].map((i) => ball(neck, '#fff4a8', 0.06, -0.11 + i * 0.11, 0.21, (i - 1) * 0.07));
  loose(melt); bubbles.forEach(loose);
  // shell, spiral and mouth each get a material that can cool from hot orange to hard slate
  const hot = [], paint = { '#f0903a': '#5a6478', '#ffe86a': '#c2cce0' };
  sh.traverse((o) => { if (o.isMesh) { const a = '#' + o.material.color.getHexString(); hot.push([own(o), a]); } }); hot.push([own(lipm), '#f0903a']);
  const glint = grp(P, 0.18, R + 0.22, 0.34); for (const a of [0, PI / 2]) { const q = loose(bx(glint, '#ffffff', 0.24, 0.035, 0.02, 0, 0, 0)); q.rotation.z = a; }
  // the tap it parks under
  const tx = X0 - 0.17, steel = '#8d97b0';
  loose(rod(G, steel, [-1.42, 0, -0.45], [-1.42, 1.72, -0.45], 0.055)); loose(ball(G, steel, 0.055, -1.42, 1.72, -0.45)); loose(rod(G, steel, [-1.42, 1.72, -0.45], [tx, 1.72, 0], 0.055)); loose(ball(G, steel, 0.07, tx, 1.72, 0)); loose(rod(G, steel, [tx, 1.72, 0], [tx, 1.55, 0], 0.075)); loose(bx(G, '#5a6478', 0.3, 0.06, 0.3, -1.42, 0.03, -0.45));
  const drops = [0, 1, 2].map(() => loose(ball(G, '#ffc23a', 0.085, 0, 0, 0, 1, 1.5, 1)));
  return { G, tick(u) {
    const open = 1 - S(0.36, 0.48, u) + S(0.9, 0.99, u), hard = 1 - open, rain = 1 - S(0.3, 0.35, u) + S(0.975, 1, u);
    hot.forEach(([mat, a]) => blend(mat, a, paint[a], S(0.1, 0.9, hard)));
    // closing over: the lips pinch shut, then the whole mouth sinks into the shell
    const pinch = lerp(1, 0.35, S(0, 0.55, hard)), gone = 1 - S(0.55, 1, hard); neck.scale.set(zero(pinch * gone), zero(gone), zero(pinch * gone));
    const full = 1 - S(0.1, 0.5, hard); bubbles.forEach((q, i) => { q.scale.setScalar(zero(full * (0.7 + 0.45 * sin(u * TAU * 11 + i * 2)))); q.position.y = 0.21 + 0.06 * sin(u * TAU * 9 + i * 2); }); melt.scale.setScalar(zero(full));
    const c1 = S(0.5, 0.67, u), t1 = S(0.67, 0.73, u), c2 = S(0.73, 0.85, u), t2 = S(0.85, 0.9, u), x = X0 + (X1 - X0) * (c1 - c2);
    W.position.x = x; W.rotation.y = PI * (t1 + t2);
    ripple(B, (c1 + c2) * 2); const soft = open, gulp = rain * open * max(0, sin(u * TAU * 24));
    B.F.scale.y *= 1 - 0.16 * soft; B.F.scale.z = 1 + 0.12 * soft;
    B.H.position.y = 0.23 - 0.08 * soft + 0.012 * sin(u * TAU * 8);
    // soft: squat, wide and wobbling; hard: tall and round, with a knock as it sets
    const set = E(0.47, 0.485, 0.485, 0.52, u);
    P.scale.set(1 + 0.13 * soft + 0.05 * gulp * soft + 0.04 * set, 1 - 0.14 * soft - 0.05 * gulp * soft - 0.05 * set, 1 + 0.08 * soft);
    P.rotation.z = 0.045 * sin(u * TAU * 12) * soft + 0.04 * sin((c1 + c2) * TAU * 3 - 1) * hard;
    glint.scale.setScalar(zero(E(0.47, 0.5, 0.53, 0.57, u))); glint.rotation.z = 0.5 + u * 8;
    B.pose(u, 0.5 * soft - 0.12 * E(0.49, 0.53, 0.65, 0.69, u), 1 - 0.4 * soft, 4);
    // drops land on the melt, whose height follows the sag
    const top = 0.17 + P.scale.y * (2 * R - 0.13 + 0.2);
    drops.forEach((d, i) => { const f = (u * 8 + i / 3) % 1; d.scale.setScalar(zero(rain * S(0, 0.15, f) * (1 - S(0.93, 1, f)))); d.scale.y *= 1.5; d.position.set(tx, 1.52 - (1.52 - top) * f * (0.4 + 0.6 * f), 0); });
  } };
}
function snailMicro() {
  const G = new THREE.Group(), desk = '#7a5236';
  loose(bx(G, desk, 3.0, 0.08, 1.2, -0.05, -0.05, 0));
  // the desk lamp and its big rocker switch
  const lamp = grp(G, 1.25, 0, -0.45); loose(bx(lamp, '#8d9ab0', 0.46, 0.14, 0.36, 0, 0.07, 0)); rod(lamp, '#8d9ab0', [0, 0.14, 0], [0.22, 0.85, 0], 0.045); rod(lamp, '#8d9ab0', [0.22, 0.85, 0], [-0.25, 1.3, 0], 0.045);
  const shade = grp(lamp, -0.32, 1.27, 0); shade.rotation.z = -0.55; add(shade, new THREE.CylinderGeometry(0.12, 0.34, 0.32, 18), '#d8584a', 0, 0, 0); const bulb = own(ball(shade, '#fff2a0', 0.17, 0, -0.2, 0)), rays = [];
  for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * 0.55, q = grp(shade, cos(a) * 0.36, -0.2 + sin(a) * 0.36, 0); loose(rod(q, '#ffd84a', [-cos(a) * 0.09, -sin(a) * 0.09, 0], [cos(a) * 0.09, sin(a) * 0.09, 0], 0.03)); rays.push(q); }
  const sw = grp(lamp, 0, 0.17, 0.12), swm = own(bx(sw, '#3fdf5a', 0.24, 0.1, 0.14, 0, 0.02, 0));
  // the box of fresh plasters, and two used ones lying about
  const box = grp(G, -1.35, 0, -0.35); loose(bx(box, '#e8e4d8', 0.42, 0.32, 0.36, 0, 0.16, 0)); loose(bx(box, '#d8404a', 0.1, 0.22, 0.02, 0, 0.16, 0.19)); loose(bx(box, '#d8404a', 0.22, 0.1, 0.02, 0, 0.16, 0.19));
  const strip = (p) => { loose(bx(p, '#f2b88a', 0.46, 0.14, 0.035, 0, 0, 0)); loose(bx(p, '#fbe3c8', 0.14, 0.12, 0.045, 0, 0, 0)); };
  const plaster = grp(G), pa = grp(plaster); for (const rz of [0.75, -0.75]) { const q = grp(pa); q.rotation.z = rz; strip(q); }
  const W = grp(G), B = snailBody(W);
  const sh = coil(W, '#5f7fd8', '#c8d8ff', 0.45); sh.position.set(-0.14, 0.55, 0);
  tube(sh, INK, [[-0.2, 0.28, 0.2], [-0.06, 0.12, 0.245], [-0.13, 0.02, 0.255], [0.02, -0.14, 0.25], [-0.04, -0.3, 0.2]], 0.024);
  tube(sh, INK, [[-0.2, 0.28, -0.2], [-0.06, 0.12, -0.245], [-0.13, 0.02, -0.255], [0.02, -0.14, -0.25], [-0.04, -0.3, -0.2]], 0.024);
  const X0 = -0.5, X1 = 0.05;
  return { G, tick(u) {
    // .02-.14 a plaster flies from the box onto the crack; .16-.46 crawls; .5 switch off, it drops; .66 on; .68-.86 back; turns
    const off = E(0.49, 0.52, 0.66, 0.69, u);
    sw.rotation.z = lerp(0.3, -0.3, off); blend(swm, '#3fdf5a', '#d8404a', off); blend(bulb, '#fff2a0', '#2a2d3c', off); rays.forEach((q, i) => q.scale.setScalar(zero((1 - off) * (1 + 0.15 * sin(u * TAU * 8 + i * PI)))));
    const fwd = S(0.17, 0.48, u), bwd = S(0.73, 0.88, u), x = X0 + (X1 - X0) * (fwd - bwd); W.position.x = x; W.rotation.y = PI * (S(0.69, 0.74, u) + S(0.88, 0.94, u));
    ripple(B, (fwd + bwd) * 2); const droop = E(0.52, 0.56, 0.66, 0.71, u); B.pose(u, -0.45 * droop, 1 - 0.9 * droop, 4); B.H.rotation.z = -0.25 * droop + 0.05 * sin(u * TAU * 5); B.H.position.y = 0.2 - 0.06 * droop;
    const on = [x - 0.14, 0.55, 0.28];
    if (u < 0.52) { const k = S(0.02, 0.13, u); plaster.position.set(lerp(-1.35, on[0], k), lerp(0.25, on[1], k) + 0.75 * sin(PI * k), lerp(-0.35, on[2], k)); pa.rotation.set(0, 0, TAU * (1 - k)); pa.scale.setScalar(zero(S(0.02, 0.05, u) * (1 + 0.3 * E(0.12, 0.135, 0.14, 0.17, u)))); }
    else { const k = S(0.52, 0.62, u); plaster.position.set(on[0] - 0.12 * k, lerp(on[1], 0.02, k * k) + 0.2 * sin(PI * k), lerp(on[2], 0.52, k)); pa.rotation.set(-PI / 2 * k, 0, 0.5 * k); pa.scale.setScalar(zero(1 - S(0.9, 0.99, u))); }
  } };
}
function snailLandauer() {
  const G = new THREE.Group(), Z = 0.72, W = grp(G), B = snailBody(W); W.scale.setScalar(Z);
  const sh = grp(W, -0.12, 0.25, 0); sh.rotation.z = 0.6;
  const whorls = []; let parent = sh, y = 0; // each whorl rides on the one below, so the spire bends as one
  for (let i = 0; i < 6; i++) { const r = 0.29 * Math.pow(0.78, i), j = grp(parent, 0, y, 0); ball(j, i % 2 ? '#e35fb0' : '#8a55c8', r, 0, 0, 0, 1.08, 0.72, 1.08); whorls.push(j); parent = j; y = r * 0.95; }
  add(parent, new THREE.ConeGeometry(0.06, 0.18, 8), '#ffd0ee', 0, y + 0.02, 0);
  const X0 = -1.25, X1 = 1.1, TAIL = 0.65 * Z, T0 = X0 - TAIL;
  const dots = []; for (let i = 0; i < 16; i++) dots.push(loose(add(G, new THREE.OctahedronGeometry(0.095), i % 2 ? '#7ff0ff' : '#ffe870', T0 + i * 0.158, 0.09, 0)));
  const answer = loose(ball(G, '#ffffff', 0.16, 0, 0.16, 0)), shine = loose(ball(G, '#ffe870', 0.045, 0, 0, 0));
  return { G, tick(u) {
    const out = S(0.05, 0.4, u), rev = S(0.57, 0.9, u), x = X0 + (X1 - X0) * (out - rev), tail = x - TAIL; W.position.x = x;
    ripple(B, (out + rev) * 2);
    const strain = E(0.4, 0.44, 0.45, 0.48, u), push = E(0.45, 0.49, 0.5, 0.55, u), back = E(0.55, 0.6, 0.86, 0.92, u);
    B.F.scale.x *= 1 - 0.14 * strain + 0.08 * push;
    B.pose(u, 0.35 * strain - 0.3 * push - 0.55 * back, 1 - 0.8 * strain, 4); B.H.rotation.z = 0.2 * strain - 0.2 * push - 0.15 * back;
    whorls.forEach((j, i) => { j.rotation.z = 0.05 * sin((out - rev) * TAU * 3 - i * 0.6) + 0.02 * sin(u * TAU * 5 - i * 0.7) + 0.06 * strain - 0.05 * back; });
    dots.forEach((q, i) => {
      const at = T0 + i * 0.158, going = u < 0.52;
      // going out, a bead shows up just behind the tail; coming back, it hops up to the tail and is drawn under it
      const laid = S(0.02, 0.14, tail - at), pull = going ? 0 : S(0, 0.32, 0.34 - (tail - at)), k = going ? laid : (at < T0 + (X1 - X0) - 0.05 ? 1 - S(0.75, 1, pull) : 0);
      q.position.set(lerp(at, tail + 0.12, pull), 0.09 + 0.17 * sin(PI * pull), 0); q.rotation.y = u * TAU * 4 + i; q.scale.setScalar(zero(k * (1 + 0.08 * sin(u * TAU * 9 + i * 2)) * (1 - S(0.9, 0.93, u))));
    });
    // one round bead, pushed out from under the chin, stays exactly where it was put
    const born = S(0.45, 0.52, u), k = born * (1 - S(0.945, 0.99, u)), bx0 = X1 + 0.5 + 0.32 * born;
    answer.position.set(bx0, 0.05 + 0.11 * born + 0.1 * sin(PI * S(0.5, 0.56, u)), 0.04); answer.scale.setScalar(zero(k * (1 + 0.05 * sin(u * TAU * 10))));
    shine.position.set(bx0 - 0.03, answer.position.y + 0.07, 0.19); shine.scale.setScalar(zero(k));
  } };
}

// ---- goat: a barrier stands in the way, he goes straight through it, both ways
function goat() {
  const G = new THREE.Group(), coat = '#c4673f', dark = '#6e3524', horn = '#ffd060', belly = '#f0d0a8';
  const P = grp(G), B = grp(P, 0, 0.55, 0);
  ball(B, coat, 0.26, -0.02, 0, 0, 1.45, 1, 0.9); ball(B, belly, 0.2, -0.02, -0.08, 0, 1.4, 0.8, 1); const tail = grp(B, -0.34, 0.12, 0); seg(tail, coat, [0, 0, 0], [-0.07, 0.23, 0], 0.07, 0.05); ball(tail, belly, 0.055, -0.1, 0.21, 0, 0.8, 1.4, 1);
  const N = grp(B, 0.26, 0.1, 0); seg(N, coat, [0, 0, 0], [0.18, 0.2, 0], 0.13, 0.11);
  const H = grp(N, 0.23, 0.26, 0); ball(H, coat, 0.17, 0, 0, 0); rod(H, coat, [0.05, -0.02, 0], [0.31, -0.14, 0], 0.12, 0.065); ball(H, belly, 0.072, 0.31, -0.14, 0);
  const beard = grp(H, 0.19, -0.19, 0); ball(beard, belly, 0.065, 0, 0, 0); rod(beard, belly, [0, 0, 0], [-0.03, -0.32, 0], 0.07, 0.01);
  const eyes = [], ears = []; for (const s of [-1, 1]) { eyes.push(eye(H, 0.09, 0.05, s * 0.14, 0.072, s)); const ear = grp(H, -0.07, 0.01, s * 0.14); ball(ear, coat, 0.085, 0, 0, s * 0.15, 0.65, 0.4, 2.0); ball(ear, belly, 0.05, 0.03, 0.012, s * 0.17, 0.7, 0.4, 2.2); ears.push(ear);
    // long, thin horns that rise from the brow and sweep straight back
    const pts = [[0.04, 0.12, s * 0.065], [-0.03, 0.29, s * 0.085], [-0.15, 0.4, s * 0.11], [-0.3, 0.45, s * 0.14], [-0.45, 0.43, s * 0.17]], rad = [0.058, 0.05, 0.04, 0.028, 0.012];
    for (let i = 0; i < 4; i++) { rod(H, horn, pts[i], pts[i + 1], rad[i], rad[i + 1]); ball(H, horn, rad[i], ...pts[i]); } }
  const legs = [[0.24, 1, 0], [0.24, -1, 0.5], [-0.27, 1, 0.5], [-0.27, -1, 0]].map(([x, s, off]) => ({ x, s, off, up: limb(P, coat, 0.075, 0.055), lo: limb(P, dark, 0.05, 0.043), hoof: bx(P, INK, 0.11, 0.07, 0.1, 0, 0, 0) }));
  P.scale.setScalar(0.86);
  // the barrier: two posts and two rails, each rail in two halves that snap apart in the middle
  const rails = []; for (const s of [-1, 1]) { loose(bx(G, '#9aa0b4', 0.11, 0.92, 0.11, 0, 0.46, s * 0.74)); for (const y of [0.36, 0.68]) { const h = loose(grp(G)); bx(h, '#e8e4d8', 0.1, 0.15, 0.68, 0, 0, 0); for (const k of [-0.2, 0.12]) bx(h, '#d8404a', 0.115, 0.155, 0.13, 0, 0, k); rails.push({ h, s, y }); } }
  const star = grp(G, 0, 0.62, 0.3); star.rotation.y = 0.55; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, l = i % 2 ? 0.5 : 0.36; loose(rod(star, i % 2 ? '#ffffff' : '#ffe23a', [cos(a) * 0.14, sin(a) * 0.14, 0], [cos(a) * l, sin(a) * l, 0], 0.05, 0.012)); }
  const puffs = [...Array(4)].map(() => loose(ball(G, '#aab6d8', 0.09, 0, 0, 0)));
  const XE = 1.3, L = (2 * XE) / 4;
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, f = (u * 2) % 1, dir = half ? -1 : 1;
    // .02-.2 paws and lowers his head; .2-.5 charges (contact about .34); stops, lifts head; .68-.86 turns; the barrier is set back up
    const c = min(1, max(0, (f - 0.2) / 0.32)), run = c < 0.5 ? 1.6 * c * c * (1.5 - c) : 0.4 + (c - 0.5) * 1.6 - 0.8 * (c - 0.5) * (c - 0.5), x = -XE + 2 * XE * min(1, run);
    const hitF = 0.335, since = (u * 2 + 2 - hitF) % 1; // loop-halves since the last hit
    P.position.x = x * dir; P.rotation.y = PI * (half + S(0.68, 0.86, f));
    const d = 2 * XE * (half + run), going = E(0.2, 0.24, 0.48, 0.54, f), turning = E(0.68, 0.72, 0.82, 0.86, f), paw = E(0.02, 0.05, 0.15, 0.19, f), proud = E(0.55, 0.6, 0.64, 0.7, f);
    B.position.y = 0.55 + 0.08 * going * abs(sin((d / L) * PI)) + 0.012 * sin(u * TAU * 12) - 0.05 * E(0.12, 0.18, 0.19, 0.24, f);
    B.rotation.z = 0.08 * going * sin((d / L) * TAU) - 0.1 * E(0.06, 0.16, 0.45, 0.54, f) + 0.12 * proud;
    const low = E(0.04, 0.17, 0.45, 0.55, f);
    N.rotation.z = -1.0 * low + 0.3 * proud; H.rotation.z = -0.15 * low + 0.2 * sin(PI * S(0.55, 0.72, f)); beard.rotation.z = 0.5 * sin((d / L) * TAU - 1.6) * going + 0.12 * sin(u * TAU * 10); tail.rotation.z = 0.4 * sin(u * TAU * 16) - 0.3 * low;
    ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * 0.38 + 0.25 * sin((d / L) * TAU - 1.2 + i) * going + 0.1 * sin(u * TAU * 7 + i); }); eyes.forEach((set) => set(blink(u, 0.06, 0.4, 0.56, 0.9) * (1 - 0.6 * low)));
    legs.forEach((l) => {
      const g = gait(d, l.off, L, 0.2, 0.5), pawing = l.x > 0 && l.s > 0 ? paw : 0, step = turning * 0.09 * max(0, sin(f * TAU * 9 + l.off * TAU));
      const cz = cos(B.rotation.z), sn = sin(B.rotation.z), hip = [l.x * cz + 0.12 * sn, B.position.y + l.x * sn - 0.12 * cz, l.s * 0.14];
      const foot = [l.x + g.x * going + pawing * (0.14 - 0.24 * max(0, sin(f * TAU * 16))), 0.04 + g.y * going + step + pawing * 0.14 * abs(sin(f * TAU * 16)), l.s * 0.14];
      const knee = [(hip[0] + foot[0]) / 2 + (l.x > 0 ? 0.05 : -0.08), (hip[1] + foot[1]) / 2, l.s * 0.14];
      l.up(hip, knee); l.lo(knee, foot); l.hoof.position.set(foot[0] + 0.02, foot[1] - 0.005, l.s * 0.14);
    });
    puffs.forEach((p, i) => { const k = min(1, max(0, (f - 0.05 - i * 0.035) / 0.09)); p.position.set(dir * (-XE - 0.2 - 0.3 * k), 0.08 + 0.16 * k, 0.12 * (i % 2 ? 1 : -1)); p.scale.setScalar(zero(sin(PI * k))); });
    // the rails: whole until he hits; fly forward and to the sides, lie there, then are lifted back into place
    const fly = min(1, since / 0.14), wide = S(0, 0.3, fly), back = S(0.36, 0.64, since), d0 = ((u * 2 + 2 - hitF) % 2) < 1 ? 1 : -1; // which way he was going
    rails.forEach(({ h, s, y }, i) => {
      const hi = y > 0.5 ? 1 : 0, a = [0, y, s * 0.35], b = [d0 * (0.45 + 0.4 * hi), 0.09 + 0.001 * i, s * (1.0 - 0.02 * hi)], k = S(0, 1, fly) * (1 - back), air = sin(PI * fly) * (1 - back) * (fly < 1 ? 1 : 0) + 0.45 * sin(PI * back);
      h.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 0.3 * air, lerp(a[2], b[2], wide * (1 - back)));
      h.rotation.set(s * 0.5 * sin(PI * fly) * (1 - back), d0 * s * (0.5 + 0.7 * hi) * k + TAU * fly * (hi ? 1 : 0) * (1 - back) * (fly < 1 ? 1 : 0), d0 * (1.2 * sin(PI * fly)) * (fly < 1 ? 1 : 0));
    });
    star.position.y = 0.55; star.scale.setScalar(zero(E(hitF - 0.025, hitF, hitF + 0.05, hitF + 0.1, f) * 1.2));
    G.position.y = 0; G.position.x = 0.05 * dir * E(hitF - 0.005, hitF + 0.01, hitF + 0.02, hitF + 0.07, f) * sin(f * TAU * 20);
  } };
}

// ---- rooster: asleep on one leg, wakes first, crows, and only then does the big computer stir
function rooster() {
  const G = new THREE.Group(), body = '#f0913a', neckC = '#ffc24a', red = '#e8303c', tailC = '#1f8f7a', tail2 = '#2b4fa8', leg = '#ffd23a';
  const P = grp(G, -0.62, 0, 0), B = grp(P, 0, 0.66, 0);
  ball(B, body, 0.3, 0, 0, 0, 1.25, 1, 0.9); ball(B, neckC, 0.2, 0.2, 0.1, 0, 1, 1.15, 1);
  const tails = [0, 1, 2, 3].map((i) => { const g = grp(B, -0.28, 0.1 - i * 0.02, (i - 1.5) * 0.06); tube(g, i % 2 ? tail2 : tailC, [[0, 0, 0], [-0.16, 0.3 - i * 0.05, 0], [-0.42, 0.3 - i * 0.1, (i - 1.5) * 0.05], [-0.54, 0.02 - i * 0.06, (i - 1.5) * 0.08]], 0.055); ball(g, i % 2 ? tail2 : tailC, 0.055, -0.54, 0.02 - i * 0.06, (i - 1.5) * 0.08); return g; });
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.14, 0.06, s * 0.25); ball(g, '#d86a24', 0.19, -0.18, -0.03, 0, 1.35, 0.75, 0.3); ball(g, tail2, 0.11, -0.38, -0.08, 0, 1.6, 0.55, 0.3); return g; });
  const neck = limb(B, neckC, 0.17, 0.12), H = grp(B, 0.34, 0.4, 0);
  ball(H, neckC, 0.16, 0, 0, 0); for (const [x, y, r] of [[-0.06, 0.17, 0.065], [0.03, 0.2, 0.08], [0.11, 0.17, 0.06]]) ball(H, red, r, x, y, 0, 1, 1.2, 0.5);
  const top = grp(H, 0.13, -0.01, 0); rod(top, leg, [0, 0, 0], [0.19, -0.02, 0], 0.065, 0.01); const jaw = grp(H, 0.12, -0.05, 0); rod(jaw, '#e8a818', [0, 0, 0], [0.15, -0.03, 0], 0.045, 0.008); ball(H, red, 0.055, 0.15, -0.15, 0, 0.8, 1.5, 0.7);
  const eyes = [-1, 1].map((s) => eye(H, 0.07, 0.04, s * 0.125, 0.062, s));
  const legs = [-1, 1].map((s) => ({ s, up: limb(P, leg, 0.045), lo: limb(P, leg, 0.04), toes: [-0.5, 0, 0.5].map(() => limb(P, leg, 0.026, 0.018)) }));
  // the computer: a beige tower and screen with a face that is asleep
  const C = grp(G, 0.78, 0, -0.05); bx(C, '#c8bfa8', 0.5, 0.1, 0.45, 0, 0.05, 0); bx(C, '#c8bfa8', 0.16, 0.3, 0.16, 0, 0.22, 0); const mon = grp(C, 0, 0.55, 0); bx(mon, '#d8d0b8', 0.74, 0.62, 0.3, 0, 0, 0);
  const scr = own(bx(mon, '#1c2030', 0.6, 0.48, 0.02, 0, 0, 0.16)); const face = grp(mon, 0, 0, 0.178);
  const sEyes = [-1, 1].map((s) => bx(face, '#8ff0b0', 0.09, 0.13, 0.012, s * 0.13, 0.05, 0)), mouth = bx(face, '#8ff0b0', 0.2, 0.035, 0.012, 0, -0.12, 0);
  const note = (p, c) => { const g = grp(p); loose(ball(g, c, 0.075, 0, 0, 0, 1.2, 0.9, 0.7)); loose(bx(g, c, 0.028, 0.24, 0.028, 0.072, 0.11, 0)); loose(bx(g, c, 0.11, 0.045, 0.028, 0.11, 0.22, 0)); return g; };
  const notes = [0, 1, 2].map((i) => note(G, i === 1 ? '#7ff0ff' : '#ffe870'));
  const tmp = new THREE.Vector3();
  return { G, tick(u) {
    const wake = S(0.12, 0.2, u) * (1 - S(0.86, 0.95, u)), stretch = E(0.22, 0.3, 0.34, 0.4, u), inhale = E(0.34, 0.41, 0.41, 0.45, u), crow = E(0.42, 0.47, 0.6, 0.66, u), pc = S(0.56, 0.66, u) * (1 - S(0.88, 0.96, u));
    const br = sin(u * TAU * 6);
    B.position.y = 0.66 - 0.06 * (1 - wake) + 0.012 * br + 0.05 * crow + 0.04 * stretch; B.rotation.z = 0.28 * crow - 0.12 * inhale + 0.02 * br; B.scale.set(1 + 0.05 * inhale, 1 + 0.07 * inhale + 0.015 * br, 1);
    H.position.set(0.34 + 0.04 * (1 - wake) - 0.14 * inhale + 0.02 * crow, 0.4 - 0.07 * (1 - wake) + 0.14 * crow - 0.06 * inhale + 0.05 * stretch, 0);
    H.rotation.z = -0.3 * (1 - wake) - 0.2 * inhale + 0.6 * crow + 0.06 * sin(u * TAU * 18) * crow; H.rotation.y = 0.55 * E(0.66, 0.72, 0.8, 0.86, u) * -1;
    neck([0.22, 0.14, 0], [H.position.x, H.position.y, 0]);
    jaw.rotation.z = -0.65 * crow * (0.75 + 0.25 * sin(u * TAU * 24)); top.rotation.z = 0.2 * crow;
    eyes.forEach((set) => set(wake * blink(u, 0.72, 0.8) * (1 - 0.9 * crow)));
    wings.forEach((g, i) => { const s = i ? 1 : -1, flap = E(0.22, 0.27, 0.34, 0.4, u) * (0.6 + 0.4 * sin(u * TAU * 30)); g.rotation.set(-s * 0.9 * flap, 0, -0.5 * flap); });
    tails.forEach((g, i) => { g.rotation.z = 0.08 * sin(u * TAU * 5 - 0.5 - i * 0.3) - 0.3 * crow + 0.2 * inhale - 0.15 * (1 - wake); });
    legs.forEach((l, i) => {
      const tuck = i ? 1 - S(0.14, 0.24, u) + S(0.86, 0.97, u) : 0, z = l.s * 0.13;
      const hip = [0, B.position.y - 0.24, z], foot = [lerp(0.04, -0.03, tuck), lerp(0.04, 0.36, tuck), z], knee = [lerp(-0.07, -0.16, tuck), (hip[1] + foot[1]) / 2 + 0.02 * tuck, z];
      l.up(hip, knee); l.lo(knee, foot); l.toes.forEach((set, k) => { const a = (k - 1) * 0.6; set(foot, [foot[0] + 0.16 * cos(a), foot[1] - 0.02 - 0.06 * tuck, z + 0.16 * sin(a)]); });
    });
    blend(scr, '#1c2030', '#2f6a78', pc); mon.position.y = 0.55 + 0.07 * E(0.57, 0.62, 0.62, 0.68, u) - 0.008 * sin(u * TAU * 6) * (1 - pc); mon.scale.y = 1 - 0.05 * E(0.55, 0.58, 0.58, 0.61, u);
    sEyes.forEach((e) => { e.scale.y = max(0.14, pc * blink(u, 0.76)); }); mouth.scale.set(0.5 + 0.5 * pc, 1 + 1.4 * E(0.62, 0.68, 0.72, 0.78, u), 1);
    notes.forEach((n, i) => { const t0 = 0.45 + i * 0.05, f = S(t0, t0 + 0.2, u); n.scale.setScalar(zero(E(t0, t0 + 0.04, t0 + 0.14, t0 + 0.2, u))); n.position.set(-0.02 + 0.55 * f, 1.38 + 0.25 * sin(f * PI * (1 + i * 0.3)) + i * 0.04, 0.15 * (i - 1)); n.rotation.z = 0.3 * sin(u * TAU * 7 + i * 2); });
  } };
}

// ---- elephant: keeps the hot chip cool with its ears and trunk, and says nothing about it
function elephant() {
  const G = new THREE.Group(), skin = '#8d8ad0', deep = '#6f6cb0', pink = '#f29ab8', ivory = '#fff6d8';
  const P = grp(G, -0.45, 0, 0), B = grp(P, 0, 0.82, 0);
  ball(B, skin, 0.46, -0.1, 0, 0, 1.2, 1, 0.92);
  const tail = grp(B, -0.63, 0.1, 0); seg(tail, deep, [0, 0, 0], [-0.17, -0.29, 0], 0.07, 0.05); ball(tail, INK, 0.065, -0.17, -0.3, 0, 0.8, 1.4, 0.8);
  const legs = [[0.22, 1, 0], [0.22, -1, 0.5], [-0.42, 1, 0.5], [-0.42, -1, 0]].map(([x, s, off]) => ({ x, s, off, shaft: limb(P, deep, 0.15, 0.14), foot: add(P, new THREE.CylinderGeometry(0.15, 0.17, 0.1, 14), skin) }));
  const H = grp(B, 0.48, 0.28, 0); ball(H, skin, 0.33, 0, 0, 0, 1, 1.05, 0.95);
  const eyes = [-1, 1].map((s) => eye(H, 0.24, 0.07, s * 0.24, 0.08, s));
  const ears = [-1, 1].map((s) => { const g = grp(H, -0.08, 0.05, s * 0.27), q = grp(g); ball(q, skin, 0.3, -0.08, -0.02, s * 0.2, 0.95, 1.15, 0.2); ball(q, pink, 0.21, -0.07, -0.02, s * 0.245, 0.95, 1.15, 0.2); ball(q, skin, 0.1, 0, 0, s * 0.04, 1, 1.4, 1.2); return { g, s }; });
  for (const s of [-1, 1]) tube(H, ivory, [[0.22, -0.18, s * 0.13], [0.37, -0.34, s * 0.16], [0.53, -0.32, s * 0.17]], 0.042);
  const trunk = []; for (let i = 0; i < 14; i++) trunk.push(ball(H, i % 2 ? skin : deep, 0.12 - i * 0.0048, 0, 0, 0));
  // the chip it looks after: hot and red until it has been blown on
  const C = grp(G, 1.08, 0, 0); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) loose(bx(C, '#c8ccd8', 0.06, 0.1, 0.1, -0.24 + i * 0.16, 0.05, s * 0.34)); const chip = own(loose(bx(C, '#e8483a', 0.64, 0.22, 0.6, 0, 0.19, 0))); loose(bx(C, '#ffd060', 0.26, 0.02, 0.24, 0, 0.31, 0));
  const heat = [0, 1, 2].map((i) => { const g = grp(C, -0.18 + i * 0.18, 0.4, 0); loose(tube(g, '#ffb03a', [[0, 0, 0], [0.05, 0.1, 0], [-0.05, 0.2, 0], [0.02, 0.3, 0]], 0.028)); return g; });
  const puffs = [0, 1, 2, 3, 4].map(() => loose(ball(G, '#dff6ff', 0.11, 0, 0, 0)));
  const tmp = new THREE.Vector3();
  return { G, tick(u) {
    const reach = E(0.3, 0.42, 0.68, 0.8, u), inhale = E(0.26, 0.36, 0.4, 0.45, u), blow = E(0.42, 0.47, 0.64, 0.69, u), cool = S(0.46, 0.66, u) * (1 - S(0.84, 0.98, u)), nod = E(0.76, 0.81, 0.83, 0.9, u);
    const br = sin(u * TAU * 4), sway = sin(u * TAU * 2);
    B.position.set(0.03 * sway + 0.06 * reach, 0.82 + 0.015 * br, 0); B.rotation.z = -0.05 * reach + 0.03 * inhale; B.scale.set(1, 1 + 0.02 * br + 0.04 * inhale, 1 + 0.03 * inhale);
    H.position.set(0.48, 0.28 + 0.01 * sin(u * TAU * 4 - 0.8) - 0.07 * nod, 0); H.rotation.z = -0.12 * reach - 0.22 * nod + 0.1 * inhale;
    const flap = 0.25 + 0.75 * E(0.02, 0.12, 0.66, 0.78, u);
    ears.forEach((e) => { e.g.rotation.y = e.s * (0.15 + 0.55 * flap * (0.5 + 0.5 * sin(u * TAU * 9))); e.g.rotation.x = e.s * 0.05 * sin(u * TAU * 9 - 0.9); });
    eyes.forEach((set) => set(blink(u, 0.16, 0.56) * (1 - 0.75 * nod)));
    // trunk: a chain along a curve from the face to its tip
    const tip = [lerp(0.4, 0.82, reach) + 0.04 * sway, lerp(-0.66, -0.36, reach) - 0.06 * inhale + 0.04 * sin(u * TAU * 4 - 1.5), 0.1 * sin(u * TAU * 3) * (1 - reach)];
    const a = [0.24, -0.06, 0], c1 = [lerp(0.56, 0.62, reach), lerp(-0.2, -0.04, reach), 0], c2 = [lerp(0.3, 0.6, reach) + 0.1 * inhale, lerp(-0.62, -0.42, reach), tip[2] * 0.5];
    trunk.forEach((o, i) => { const t = i / 13, q = 1 - t; o.position.set(...[0, 1, 2].map((k) => q * q * q * a[k] + 3 * q * q * t * c1[k] + 3 * q * t * t * c2[k] + t * t * t * tip[k])); o.scale.setScalar(1 + 0.12 * blow * max(0, sin(u * TAU * 16 - i * 0.7))); });
    legs.forEach((l, i) => {
      const lift = l.x > 0 && l.s > 0 ? E(0.04, 0.1, 0.1, 0.18, u) : l.x < 0 && l.s < 0 ? E(0.8, 0.86, 0.86, 0.94, u) : 0, z = l.s * 0.24, fy = 0.05 + 0.12 * lift;
      l.shaft([l.x + B.position.x * 0.8, B.position.y - 0.2, z], [l.x, fy + 0.08, z]); l.foot.position.set(l.x, fy, z);
    });
    tail.rotation.z = 0.12 * sin(u * TAU * 5); tail.rotation.x = 0.25 * sin(u * TAU * 3);
    G.updateMatrixWorld(true); trunk[13].getWorldPosition(tmp);
    puffs.forEach((p, i) => { const f = (((u * 14 + i / 5) % 1) + 1) % 1; p.position.set(lerp(tmp.x + 0.08, 1.08 + (i - 2) * 0.09, f), lerp(tmp.y - 0.04, 0.48, f), (i - 2) * 0.08 * f); p.scale.setScalar(zero(blow * sin(PI * f) * (0.6 + 0.8 * f))); });
    blend(chip, '#e8483a', '#3a86e0', cool);
    heat.forEach((g, i) => { g.scale.set(1, zero((1 - cool) * (0.8 + 0.35 * sin(u * TAU * 7 + i * 2.1))), 1); g.position.x = -0.18 + i * 0.18 + 0.025 * sin(u * TAU * 9 + i); });
  } };
}

sketch('meerkats-ring-2', meerkats, 1.75, 0.15, 0, 6);
sketch('magpie-ring-2', magpie, 1.3, 0.62, 0, 7);
sketch('water-bear-smram', bearSmram, 1.6, 0.65, 0, 9);
sketch('water-bear-me-minix-kern', bearKern, 1.27, 0.72, 0, 8);
sketch('clam-smram', clam, 1.6, 0.6, 0, 10);
sketch('dolphin-ring-3', dolphin, 1.55, 0.15, 0, 6);
sketch('snail-jit', snailJit, 1.4, 0.84, 0, 9);
sketch('snail-microcode', snailMicro, 1.55, 0.6, 0, 9);
sketch('snail-landauer', snailLandauer, 1.5, 0.5, 0, 8);
sketch('goat-ring-2', goat, 1.6, 0.55, 0, 9);
sketch('rooster-ring-3', rooster, 1.25, 0.75, 0, 7);
sketch('elephant-ring-2', elephant, 1.4, 0.75, 0, 8);

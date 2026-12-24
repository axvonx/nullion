// Set e13: ring -2 and the MINIX kernel, nine critters mended after the reviewers' and the owner's notes. Bodies copied from sets c6, d11, a8, c7, d13 and b7.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, gear, pop, show } from '../lib/signs.js';

// ---- shared
const PI = Math.PI, abs = Math.abs;
const L = (a, b, k) => a + (b - a) * k, lerp = L;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
function bendy(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [0, 1, 2].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * b[k] + t * t * c[k]); });
const cone = (p, c, r0, r1, h, x, y, z, n = 18) => add(p, new THREE.CylinderGeometry(r1, r0, h, n), c, x, y, z);
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const disc = (p, c, r, h, x, y, z) => add(p, new THREE.CylinderGeometry(r, r, h, 24), c, x, y, z);
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const CA = new THREE.Color(), CB = new THREE.Color();
const tint = (o, a, b, k) => o.material.color.copy(CA.set(a)).lerp(CB.set(b), k);
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => o.scale.setScalar(max(0.001, k));
const E = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const flick = (u, ...at) => 1 - at.reduce((s, a) => s + E(a - 0.03, a, a, a + 0.03, u), 0);
const zero = (k) => max(1e-4, k);
/** a round eye looking along +z, with a pupil that can look about */
function eye(p, x, y, z, r, white = PALE) { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.6); const pu = ball(e, INK, r * 0.52, 0, 0, r * 0.55, 1, 1, 0.5); return { e, look: (a, b) => pu.position.set(a * r * 0.45, b * r * 0.45, r * 0.55), open: (k) => (e.scale.y = max(0.1, k)) }; }
/** an animal's eye that shuts by closing: returns set(open 0..1) */
function sideEye(p, x, y, z, r, s = Math.sign(z) || 1, lid = INK) {
  const g = grp(p, x, y, z), o = grp(g); ball(o, '#fff6d8', r, 0, 0, 0); ball(o, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, lid, [[-r, 0.01, s * r * 0.8], [0, -r * 0.35, s * r * 1.08], [r, 0.01, s * r * 0.8]], r * 0.22);
  const set = (k) => { o.scale.y = max(0.1, k); o.scale.z = 0.7 + 0.3 * k; shut.scale.setScalar(zero(1 - k * 1.6)); };
  set(1); return set;
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };
function limb(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), ea = ball(p, c, r, 0, 0, 0), eb = ball(p, c, r2, 0, 0, 0), up = new THREE.Vector3(0, 1, 0);
  return (a, b) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), len = d.length(); o.position.copy(A).addScaledVector(d, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); ea.position.set(...a); eb.position.set(...b); };
}
function gait(d, off, L, h = 0.1, duty = 0.6) {
  const p = (((d / L + off) % 1) + 1) % 1, a = (L * duty) / 2;
  if (p < duty) return { x: a - 2 * a * (p / duty), y: 0 };
  const q = (p - duty) / (1 - duty); return { x: -a + 2 * a * (0.5 - 0.5 * cos(PI * q)), y: h * sin(PI * q) };
}

// ================= ring -2
/** grey moth: it, and three falling drops, stop dead together with the colour gone, and go on from the very same wingbeat */
function moth() {
  const { G, R } = stage(0.45); const BODY = '#e6dccb', WING = '#c3c2cf', SPOT = '#7f7d99';
  const M = grp(R);
  ball(M, BODY, 0.3, 0, 0, 0, 1, 1.35, 0.9); ball(M, BODY, 0.25, 0, 0.45, 0.05);
  for (const k of [-1, 1]) { const e = grp(M, k * 0.13, 0.5, 0.24); ball(e, '#ffffff', 0.1, 0, 0, 0); ball(e, INK, 0.055, 0, 0, 0.062); }
  const feelers = [-1, 1].map((k) => { const g = grp(M, k * 0.09, 0.62, 0.05); tube(g, SPOT, [[0, 0, 0], [k * 0.12, 0.27, 0], [k * 0.36, 0.38, 0]], 0.045); ball(g, SPOT, 0.075, k * 0.37, 0.385, 0); return g; });
  const tri = (pts) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), { depth: 0.04, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.02, bevelSegments: 2 });
  const wings = [-1, 1].map((k) => { const g = grp(M, k * 0.2, 0.08, -0.08); add(g, tri([[0, 0.1], [k * 1.0, 0.72], [k * 0.88, -0.05]]), WING); loose(ball(g, SPOT, 0.13, k * 0.64, 0.3, 0.04, 1, 1, 0.3)); add(g, tri([[0, -0.05], [k * 0.85, -0.14], [k * 0.42, -0.68]]), SPOT); return { g, k }; });
  const drops = [[-1.72, 0.1, 0.1], [1.72, 0.1, 0.62], [1.1, -1.4, 0.3]].map(([x, z, ph]) => { const g = loose(grp(R, x, 0, z)); ball(g, '#6fb8ff', 0.12, 0, 0, 0); cone(g, '#6fb8ff', 0.108, 0.01, 0.24, 0, 0.16, 0); return { g, ph }; });
  // everything seen can lose its colour while time stands still
  const all = []; for (const root of [M, ...drops.map((d) => d.g)]) root.traverse((o) => { if (!o.isMesh) return; own(o); const c = o.material.color.clone(), l = c.r * 0.3 + c.g * 0.55 + c.b * 0.15; all.push({ o, c, d: new THREE.Color(l * 0.42, l * 0.44, l * 0.52) }); });
  // the one thing that turns while all else is halted
  const cog = gear(face(G, 0, 2.62, 0), '#ffc93e', 1);
  const ST = 0.24, A = 0.5 * (1 - ST);
  return { G, tick(u) {
    const v = (u < A ? u : u < A + ST ? A : u - ST) / (1 - ST), still = env(u, A, A + 0.012, A + ST - 0.012, A + ST); show(cog, 0.72 * pop(A + 0.02, A + ST - 0.01, u, 0.035)); cog.rotation.z = -TAU * 1.5 * (u - A) / ST;
    M.position.set(0.24 * wave(v, 1), 1.22 + 0.24 * wave(v, 2, 0.1) + 0.06 * wave(v, 8, 0.25), 0.2 * wave(v, 1, 0.25));
    M.rotation.z = -0.24 * wave(v, 1, 0.25); M.rotation.x = 0.12 * wave(v, 2);
    const flap = wave(v, 8, 0.02);
    wings.forEach(({ g, k }) => { g.rotation.y = -k * (0.15 + 0.85 * flap); g.rotation.z = k * 0.22 * flap; });
    feelers.forEach((g, i) => { g.rotation.x = -0.35 * wave(v, 8, 0.2 + i * 0.05); g.rotation.z = 0.2 * wave(v, 8, 0.25); });
    drops.forEach(({ g, ph }) => { const f = (v * 4 + ph) % 1; g.position.y = (g.position.z < -1 ? 2.3 : 2.62) - 2.6 * f ** 1.35; size(g, S(0, 0.07, f) * (1 - S(0.94, 1, f))); });
    all.forEach(({ o, c, d }) => o.material.color.copy(c).lerp(d, still));
  } };
}
sketch('held-moth-ring-2--rev', moth, 1.76, 1.32, 0, 6.5);

function magpie() {
  const G0 = new THREE.Group(), G = grp(G0, -0.3, 0, 0), k = '#1b1d30', blue = '#2f6fd0', w = '#f4f1e6', gold = '#ffb628', hipY = 0.38;
  const P = grp(G), B = grp(P, 0, 0.5, 0);
  ball(B, k, 0.27, 0, 0, 0, 1.35, 0.95, 0.9); ball(B, w, 0.22, 0.06, -0.08, 0, 1.3, 0.85, 1.08);
  const tail = grp(B, -0.3, 0.05, 0); seg(tail, k, [0, 0, 0], [-0.35, 0.16, 0], 0.09, 0.075);
  const tip = grp(tail, -0.35, 0.16, 0); seg(tip, blue, [0, 0, 0], [-0.33, 0.18, 0], 0.085, 0.045);
  const H = grp(B, 0.3, 0.2, 0); ball(H, k, 0.19, 0, 0, 0); rod(H, '#444a5c', [0.14, 0, 0], [0.42, -0.04, 0], 0.075, 0.012);
  const neck = limb(B, k, 0.16, 0.14);
  const eyes = [-1, 1].map((s) => sideEye(H, 0.09, 0.05, s * 0.15, 0.07, s, w)), beak = grp(H, 0.42, -0.04, 0);
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.12, 0.08, s * 0.23); ball(g, blue, 0.2, -0.18, -0.03, 0, 1.55, 0.7, 0.28); ball(g, w, 0.1, -0.03, 0, s * 0.03, 1.5, 0.9, 0.35); ball(g, k, 0.1, -0.42, -0.06, 0, 1.6, 0.5, 0.3); return g; });
  const legs = [-1, 1].map((s) => ({ s, up: limb(P, '#8a8494', 0.032), lo: limb(P, '#8a8494', 0.03), toe: bx(P, '#8a8494', 0.17, 0.04, 0.08, 0, 0, 0) }));
  // out from behind the clock, takes a slice of it, back behind the clock with it
  const way = new THREE.CatmullRomCurve3([[-0.1, 0, -2.35], [-0.72, 0, -1.95], [-1.3, 0, -1.25], [-1.2, 0, -0.55], [-0.6, 0, -0.3]].map((q) => new THREE.Vector3(...q))), WL = way.getLength(), STEP = WL / 8, at = new THREE.Vector3(), dir = new THREE.Vector3();
  const TAKE = 0.35, AIM = 0.95;
  function pose(u) {
    const out = S(0, 0.25, u), home = S(0.45, 0.68, u), s = out - home, d = WL * (out + home);
    way.getPointAt(min(1, max(0, s)), at); way.getTangentAt(min(1, max(0, s)), dir); P.position.copy(at); P.visible = u > 0.004 && u < 0.645;
    const heading = Math.atan2(-dir.z, dir.x); // walking out
    const end = way.getTangentAt(1, new THREE.Vector3()), eh = Math.atan2(-end.z, end.x), un = (a) => a < -1.2 ? a + TAU : a; // from about PI (screen left) down to eh
    P.rotation.y = u < 0.25 ? un(heading) : u < 0.45 ? L(un(eh), AIM, E(0.25, 0.3, 0.39, 0.45, u)) + PI * S(0.4, 0.47, u) : un(heading) + PI * S(0.4, 0.47, u);
    const turning = E(0.25, 0.26, 0.29, 0.3, u) + E(0.4, 0.41, 0.46, 0.48, u), bob = E(0, 0.03, 0.22, 0.25, u) + E(0.46, 0.49, 0.65, 0.68, u), strut = sin((d / STEP) * TAU);
    const peck = E(TAKE - 0.04, TAKE, TAKE + 0.01, TAKE + 0.05, u), wind = E(0.28, 0.31, 0.31, 0.34, u);
    B.position.set(0, 0.5 + 0.03 * abs(strut) * bob + 0.008 * sin(u * TAU * 8), 0); B.rotation.z = 0.2 * peck - 0.14 * wind;
    H.position.set(0.3 + 0.12 * peck + 0.03 * strut * bob, 0.2 + 0.06 * peck - 0.03 * wind, 0); H.rotation.set(0, 0, 0.1 * peck - 0.2 * wind + 0.12 * S(TAKE, 0.42, u));
    neck([0.2, 0.06, 0], [H.position.x, H.position.y, H.position.z]);
    wings.forEach((g, i) => g.rotation.set((i ? -1 : 1) * 0.06 * abs(strut) * bob, 0, 0));
    tail.rotation.z = 0.12 * sin((d / STEP) * TAU - 0.9) * bob + 0.25 * peck + 0.05 * sin(u * TAU * 5); tip.rotation.z = 0.14 * sin((d / STEP) * TAU - 1.8) * bob;
    eyes.forEach((set) => set(flick(u, 0.42)));
    legs.forEach((l, i) => {
      const f = gait(d, i * 0.5, STEP * 2, 0.12), hop = turning * 0.07 * max(0, sin(u * TAU * 22 + i * PI)), z = l.s * 0.11, go = min(1, bob * 1.5);
      const hip = [-0.02, hipY + B.position.y - 0.5, z], foot = [-0.02 + f.x * 0.7 * go, 0.03 + f.y * go + hop, z], knee = [(hip[0] + foot[0]) / 2 - 0.07, (hip[1] + foot[1]) / 2, z];
      l.up(hip, knee); l.lo(knee, foot); l.toe.position.set(foot[0] + 0.05, foot[1] - 0.01, z);
    });
  }
  const C = loose(grp(G, 0.35, 0.98, -1.3)); loose(bx(G, '#8a6a42', 0.6, 0.12, 0.4, 0.35, 0.04, -1.3)).rotation.y = 0.45;
  const plate = (p, c, r, t, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 36), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  plate(C, '#ffd27a', 0.93, 0.08, -0.03); plate(C, '#dfe5f4', 0.82, 0.08, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, t = bx(C, INK, i % 3 ? 0.08 : 0.17, 0.05, 0.03, cos(a) * 0.68, sin(a) * 0.68, 0.05); t.rotation.z = a; }
  const sector = (p, c, a0, a1, r, z) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(cos(a0) * r, sin(a0) * r); sh.absarc(0, 0, r, a0, a1, false); return add(p, new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), c, 0, 0, z); };
  const A0 = PI, A1 = PI * 1.42, mid = (A0 + A1) / 2;
  const gap = sector(C, '#1a1e2c', A0, A1, 0.82, 0.03), fill = sector(C, gold, A0, A1, 0.82, 0.06);
  const hand = grp(C, 0, 0, 0.14); rod(hand, '#c0302a', [-0.14, 0, 0], [0.7, 0, 0], 0.055, 0.035); ball(hand, '#c0302a', 0.1, 0, 0, 0.02);
  const slice = loose(grp(G)), piece = sector(slice, gold, A0, A1, 0.82, -0.025); piece.position.set(-cos(mid) * 0.5, -sin(mid) * 0.5, 0);
  C.rotation.y = 0.45; G0.updateMatrixWorld(true); const home = G.worldToLocal(C.localToWorld(new THREE.Vector3(cos(mid) * 0.5, sin(mid) * 0.5, 0.085)));
  const tmp = new THREE.Vector3(), fwd = new THREE.Vector3();
  const TOP = PI / 2, JUMP = 0.76, FLIP = [0.9, 0.985], rate = (TOP + TAU - A1) / (JUMP + 1 - 0.94);
  const mdir = new THREE.Vector3();
  return { G: G0, tick(u) {
    pose(u); G0.updateMatrixWorld(true); beak.getWorldPosition(tmp); fwd.set(1, 0, 0).transformDirection(beak.matrixWorld);
    // the dial turns round to a fresh side; the hole is never filled in
    const q = S(FLIP[0], FLIP[1], u), fresh = u >= (FLIP[0] + FLIP[1]) / 2; C.rotation.y = 0.45 + (fresh ? PI * (q - 1) : PI * q);
    const gone = u >= TAKE && !fresh; fill.visible = !gone; gap.visible = gone;
    const w = fresh ? u - 1 : u; // the hand: steady, then over the gap in one jump
    hand.rotation.z = TOP - rate * (min(w, JUMP) + 0.06) - (A1 - A0) * min(1, max(0, (w - JUMP) / 0.012)) - rate * max(0, w - JUMP - 0.012);
    const take = S(TAKE, TAKE + 0.05, u); G.worldToLocal(tmp); const held = S(0.4, 0.47, u), rz = 0.35 * take - 0.75 * held; mdir.set(cos(mid + rz), sin(mid + rz), 0).applyAxisAngle(UP, 0.45); tmp.addScaledVector(fwd, 0.12 * (1 - held)).addScaledVector(mdir, 0.27 * held);
    slice.position.copy(home).lerp(tmp, take); slice.rotation.set(0, 0.45, rz); show(slice, gone && P.visible ? 1 - 0.35 * take : 0);
  } };
}
sketch('magpie-ring-2--rev', magpie, 1.6, 1.0, 0, 7);


function meerkat(p) {
  const g = grp(p), a = '#d99b52', b = '#f3ddaa', d = '#4a2a1c', all = grp(g), body = grp(all);
  ball(body, a, 0.17, 0, 0.14, 0, 1, 1.2, 1);
  const chest = grp(body, 0, 0.14, 0); ball(chest, a, 0.15, 0, 0.22, 0, 1, 1.5, 0.95); ball(chest, b, 0.11, 0.08, 0.2, 0, 0.8, 1.7, 0.9);
  const arms = [-1, 1].map((s) => { const q = grp(chest, 0.04, 0.42, s * 0.12); seg(q, a, [0, 0, 0], [0.13, -0.14, -s * 0.02], 0.045, 0.035); ball(q, d, 0.042, 0.14, -0.16, -s * 0.03); return q; });
  const H = grp(chest, 0.02, 0.6, 0); ball(H, a, 0.16, 0, 0, 0, 1.05, 0.95, 1); ball(H, b, 0.09, 0.14, -0.04, 0, 1.6, 0.8, 0.9); ball(H, INK, 0.04, 0.29, -0.02, 0);
  const eyes = [], ears = [-1, 1].map((s) => { ball(H, d, 0.085, 0.085, 0.035, s * 0.105); eyes.push(sideEye(H, 0.11, 0.04, s * 0.135, 0.05, s)); return ball(H, d, 0.055, -0.05, 0.11, s * 0.13, 0.7, 1, 1); });
  const tl = grp(body, -0.1, 0.12, 0); tube(tl, a, [[0, 0, 0], [-0.2, -0.07, 0.02], [-0.32, 0, 0.05]], 0.035); ball(tl, d, 0.055, -0.33, 0.01, 0.05);
  return { g, all, chest, H, arms, eyes, ears, tl };
}
// three are up at once and wait for the fourth, staring at its empty hole; it arrives late, and all go down together
function meerkats() {
  const G = new THREE.Group(), at = [-1.14, -0.38, 0.38, 1.14], T = [0.02, 0.09, 0.16, 0.6];
  const K = at.map((x) => { const h = loose(torus(G, '#8b8b98', 0.21, 0.07, x, 0.02, 0)); h.rotation.x = PI / 2; loose(disc(G, INK, 0.2, 0.02, x, 0.005, 0)); const M = meerkat(G); M.g.position.x = x; return M; });
  loose(bx(G, '#8a6a42', 2.9, 1.15, 0.86, 0, -0.6, 0));
  return { G, tick(u) { K.forEach((M, k) => {
    const t = T[k], late = k === 3, pop = E(t + 0.02, t + 0.06, t + 0.06, t + 0.12, u), ready = E(0.85, 0.875, 0.885, 0.91, u), r = S(t, t + 0.05, u) * (1 - S(0.89, 0.95, u)), up = r > 0.02 ? 1 : 0;
    const stare = late ? 0 : S(0.27 + k * 0.025, 0.33 + k * 0.025, u) * (1 - S(0.7, 0.76, u)), sorry = late ? E(0.67, 0.71, 0.76, 0.8, u) : 0, tap = stare * (1 - S(0.58, 0.61, u));
    const wide = 1 - 0.1 * pop - 0.08 * ready; M.all.visible = !!up;
    M.all.scale.set(wide, 1 + 0.2 * pop + 0.12 * ready + 0.012 * sin(u * TAU * 7 + k * 2) + (k === 0 ? 0.14 : k === 2 ? -0.08 : 0.03) * stare, wide); M.all.position.y = -1.12 * (1 - r);
    M.g.rotation.y = L(-1.0, -0.12, stare); // to the viewer, or along the row to the hole
    M.chest.rotation.z = 0.04 * sin(u * TAU * 4 + k * 1.7) * (1 - stare) - (0.08 + 0.06 * k) * stare; M.chest.rotation.x = (k === 1 ? 0.22 : 0) * stare;
    M.H.rotation.y = 0.3 * sin(PI * S(t + 0.06, t + 0.11, u)) * (k % 2 ? 1 : -1) * (late ? 0 : 1) - 1.35 * sorry; M.H.rotation.z = -0.32 * tap - 0.1 * pop - 0.12 * sorry + 0.03 * sin(u * TAU * 6 + k) * (1 - stare);
    M.arms.forEach((q, i) => { q.rotation.z = 0.35 * pop + (i ? 0.16 * tap * sin(u * TAU * 14 + k) : 0); });
    M.eyes.forEach((set) => set(flick(u, late ? 0.82 : 0.24 + k * 0.01, 0.45 + 0.05 * k)));
    M.tl.rotation.y = 0.35 * sin(u * TAU * 3 + k * 1.3); M.tl.rotation.z = -0.2 * pop;
  }); } };
}
sketch('meerkats-ring-2--rev', meerkats, 1.64, 0.06, 0, 7);

function goat() {
  const G = new THREE.Group(), coat = '#c4673f', dark = '#6e3524', horn = '#ffd060', belly = '#f0d0a8';
  const P = grp(G), B = grp(P, 0, 0.55, 0);
  ball(B, coat, 0.26, -0.02, 0, 0, 1.45, 1, 0.9); ball(B, belly, 0.2, -0.02, -0.08, 0, 1.4, 0.8, 1); const tail = grp(B, -0.34, 0.12, 0); seg(tail, coat, [0, 0, 0], [-0.07, 0.23, 0], 0.07, 0.05); ball(tail, belly, 0.055, -0.1, 0.21, 0, 0.8, 1.4, 1);
  const N = grp(B, 0.26, 0.1, 0); seg(N, coat, [0, 0, 0], [0.18, 0.2, 0], 0.13, 0.11);
  const H = grp(N, 0.23, 0.26, 0); ball(H, coat, 0.17, 0, 0, 0); rod(H, coat, [0.05, -0.02, 0], [0.31, -0.14, 0], 0.12, 0.065); ball(H, belly, 0.072, 0.31, -0.14, 0);
  const beard = grp(H, 0.19, -0.19, 0); ball(beard, belly, 0.065, 0, 0, 0); rod(beard, belly, [0, 0, 0], [-0.03, -0.32, 0], 0.07, 0.01);
  const eyes = [], ears = []; for (const s of [-1, 1]) { eyes.push(sideEye(H, 0.09, 0.05, s * 0.14, 0.072, s)); const ear = grp(H, -0.07, 0.01, s * 0.14); ball(ear, coat, 0.085, 0, 0, s * 0.15, 0.65, 0.4, 2.0); ball(ear, belly, 0.05, 0.03, 0.012, s * 0.17, 0.7, 0.4, 2.2); ears.push(ear);
    // long, thin horns that rise from the brow and sweep straight back
    const pts = [[0.04, 0.12, s * 0.065], [-0.03, 0.29, s * 0.085], [-0.15, 0.4, s * 0.11], [-0.3, 0.45, s * 0.14], [-0.45, 0.43, s * 0.17]], rad = [0.058, 0.05, 0.04, 0.028, 0.012];
    for (let i = 0; i < 4; i++) { rod(H, horn, pts[i], pts[i + 1], rad[i], rad[i + 1]); ball(H, horn, rad[i], ...pts[i]); } }
  const legs = [[0.24, 1, 0], [0.24, -1, 0.5], [-0.27, 1, 0.5], [-0.27, -1, 0]].map(([x, s, off]) => ({ x, s, off, up: limb(P, coat, 0.075, 0.055), lo: limb(P, dark, 0.05, 0.043), hoof: bx(P, INK, 0.11, 0.07, 0.1, 0, 0, 0) }));
  P.scale.setScalar(0.86);
    // the barrier: two posts and two rails, each rail in two halves that snap apart; a no-entry sign hangs on it
  G.rotation.y = -0.4; const T0 = new THREE.Group(); T0.add(G);
  const rails = []; for (const s of [-1, 1]) { loose(bx(G, '#9aa0b4', 0.11, 0.92, 0.11, 0, 0.46, s * 0.74)); for (const y of [0.36, 0.68]) { const h = loose(grp(G)); bx(h, '#e8e4d8', 0.1, 0.15, 0.68, 0, 0, 0); for (const k of [-0.2, 0.12]) bx(h, '#d8404a', 0.115, 0.155, 0.13, 0, 0, k); rails.push({ h, s, y }); } }
  { const g = grp(rails[3].h, 0.02, -0.02, -0.35), d = disc(g, '#e0303a', 0.31, 0.15, 0, 0, 0); d.rotation.z = PI / 2; bx(g, '#ffffff', 0.17, 0.15, 0.44, 0, 0, 0); }
  const puffs = [...Array(3)].map(() => loose(ball(G, '#aab6d8', 0.09, 0, 0, 0)));
  const XE = 1.3, L = (2 * XE) / 4, HIT = 0.232;
  return { G: T0, tick(u) {
    // .01-.13 paws, head down; .14-.36 charges (contact .23); proud; turns; trots back through the hole; turns; only then is the barrier put up again
    const c = min(1, max(0, (u - 0.14) / 0.22)), run = c < 0.5 ? 1.6 * c * c * (1.5 - c) : 0.4 + (c - 0.5) * 1.6 - 0.8 * (c - 0.5) * (c - 0.5), back = S(0.55, 0.76, u);
    P.position.x = -XE + 2 * XE * (min(1, run) - back); P.rotation.y = PI * (S(0.48, 0.56, u) + S(0.75, 0.83, u));
    const d = 2 * XE * (min(1, run) + back), going = E(0.14, 0.17, 0.33, 0.37, u), trot = E(0.55, 0.58, 0.73, 0.76, u), walk = max(going, 0.55 * trot), turning = E(0.48, 0.5, 0.54, 0.56, u) + E(0.75, 0.77, 0.81, 0.83, u), paw = E(0.01, 0.03, 0.1, 0.13, u), proud = E(0.38, 0.41, 0.45, 0.49, u);
    B.position.y = 0.55 + 0.08 * walk * abs(sin((d / L) * PI)) + 0.012 * sin(u * TAU * 9) - 0.05 * E(0.08, 0.12, 0.13, 0.16, u);
    B.rotation.z = 0.08 * walk * sin((d / L) * TAU) - 0.1 * E(0.02, 0.1, 0.32, 0.37, u) + 0.12 * proud;
    const low = E(0.02, 0.12, 0.32, 0.38, u);
    N.rotation.z = -1.0 * low + 0.3 * proud; H.rotation.z = -0.15 * low; beard.rotation.z = 0.9 * low + 0.25 * sin((d / L) * TAU - 1.6) * walk + 0.12 * sin(u * TAU * 7); tail.rotation.z = 0.4 * sin(u * TAU * 14) - 0.3 * low;
    ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * 0.38 + 0.25 * sin((d / L) * TAU - 1.2 + i) * walk; }); eyes.forEach((set) => set(flick(u, 0.44, 0.9) * (1 - 0.6 * low)));
    legs.forEach((l) => {
      const g = gait(d, l.off, L, 0.2, 0.5), pawing = l.x > 0 && l.s > 0 ? paw : 0, step = turning * 0.09 * max(0, sin(u * TAU * 16 + l.off * TAU)), on = max(going, trot);
      const cz = cos(B.rotation.z), sn = sin(B.rotation.z), hip = [l.x * cz + 0.12 * sn, B.position.y + l.x * sn - 0.12 * cz, l.s * 0.14], sw = sin((u - 0.01) / 0.12 * TAU * 2);
      const foot = [l.x + g.x * on + pawing * (0.14 - 0.24 * max(0, sw)), 0.04 + g.y * on + step + pawing * 0.14 * abs(sw), l.s * 0.14];
      const knee = [(hip[0] + foot[0]) / 2 + (l.x > 0 ? 0.05 : -0.08), (hip[1] + foot[1]) / 2, l.s * 0.14];
      l.up(hip, knee); l.lo(knee, foot); l.hoof.position.set(foot[0] + 0.02, foot[1] - 0.005, l.s * 0.14);
    });
    puffs.forEach((p, i) => { const k = min(1, max(0, (u - 0.03 - i * 0.03) / 0.07)); p.position.set(-XE - 0.2 - 0.3 * k, 0.08 + 0.16 * k, 0.12 * (i % 2 ? 1 : -1)); p.scale.setScalar(zero(sin(PI * k))); });
    // the halves fly forward and to the sides, lie there while he comes back, and are lifted into place when he has gone past
    const fly = min(1, max(0, (u - HIT) / 0.09)), set = S(0.85, 0.95, u);
    rails.forEach(({ h, s, y }, i) => {
      const hi = y > 0.5 ? 1 : 0, sign = i === 3, a = [0, y, s * 0.35], b = [0.5 + 0.35 * hi, sign ? 0.12 : 0.09, s * (0.98 + 0.12 * hi)], k = S(0, 1, fly) * (1 - set), air = fly < 1 ? sin(PI * fly) : 0;
      h.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 0.38 * air + 0.3 * sin(PI * set), lerp(a[2], b[2], S(0, 0.45, fly) * (1 - set)));
      h.rotation.set(s * 0.5 * air, s * (0.3 + 0.5 * hi) * k * (sign ? 0 : 1), -(sign ? PI / 2 * k : 1.2 * air));
    });
    G.position.x = 0.05 * E(HIT - 0.003, HIT + 0.005, HIT + 0.01, HIT + 0.04, u) * sin(u * TAU * 30);
  } };
}
sketch('goat-ring-2--rev', goat, 1.42, 0.62, 0, 7);

function elephant() {
  const G = new THREE.Group(), skin = '#8d8ad0', deep = '#6f6cb0', pink = '#f29ab8', ivory = '#fff6d8';
  const P = grp(G, -0.45, 0, 0), B = grp(P, 0, 0.82, 0);
  ball(B, skin, 0.46, -0.1, 0, 0, 1.2, 1, 0.92);
  const tail = grp(B, -0.63, 0.1, 0); seg(tail, deep, [0, 0, 0], [-0.17, -0.29, 0], 0.07, 0.05); ball(tail, INK, 0.065, -0.17, -0.3, 0, 0.8, 1.4, 0.8);
  const legs = [[0.22, 1, 0], [0.22, -1, 0.5], [-0.42, 1, 0.5], [-0.42, -1, 0]].map(([x, s, off]) => ({ x, s, off, shaft: limb(P, deep, 0.15, 0.14), foot: add(P, new THREE.CylinderGeometry(0.15, 0.17, 0.1, 14), skin) }));
  const H = grp(B, 0.48, 0.28, 0); ball(H, skin, 0.33, 0, 0, 0, 1, 1.05, 0.95);
  const eyes = [-1, 1].map((s) => sideEye(H, 0.24, 0.07, s * 0.24, 0.08, s));
  // ears: big flat fans hinged at the cheeks; laid back at rest, they beat forward at the chip
  const ears = [-1, 1].map((s) => { const g = grp(H, 0.02, 0.06, s * 0.26); ball(g, skin, 0.46, -0.4, -0.16, 0, 0.95, 1.12, 0.13); ball(g, pink, 0.34, -0.4, -0.16, 0, 0.95, 1.12, 0.21); ball(g, skin, 0.1, 0, 0, 0, 1, 1.6, 1.1); return { g, s }; });
  for (const s of [-1, 1]) tube(H, ivory, [[0.22, -0.18, s * 0.13], [0.37, -0.34, s * 0.16], [0.53, -0.32, s * 0.17]], 0.042);
  const trunk = []; for (let i = 0; i < 14; i++) trunk.push(ball(H, i % 2 ? skin : deep, 0.12 - i * 0.0048, 0, 0, 0));
  const YAW = -0.3; P.rotation.y = YAW; P.position.x = -0.62;
  const CX = 1.3, CZ = 0.55, C = grp(G, CX, 0, CZ); C.rotation.y = YAW; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) loose(bx(C, '#c8ccd8', 0.06, 0.1, 0.1, -0.24 + i * 0.16, 0.05, s * 0.34)); const chip = own(loose(bx(C, '#e8483a', 0.64, 0.22, 0.6, 0, 0.19, 0))); loose(bx(C, '#ffd060', 0.26, 0.02, 0.24, 0, 0.31, 0));
  const heat = [0, 1, 2].map((i) => { const g = grp(C, -0.18 + i * 0.18, 0.4, 0); loose(tube(g, '#ffb03a', [[0, 0, 0], [0.05, 0.1, 0], [-0.05, 0.2, 0], [0.02, 0.3, 0]], 0.032)); return g; });
  // the breeze: three streaks that leave the ears and end at the chip
  const air = [[0.72, 1.05, 0.7], [0.84, 1.27, 0.55], [0.96, 1.49, 0.4]].map((a) => { const g = loose(grp(G)); const o = link(g, '#e6f7ff', 0.036); return { g, o, a, b: [CX - 0.22 + 0.9 * (a[0] - 0.72), 0.5 + 0.45 * (a[1] - 1.05), CZ + 0.4 * (a[2] - 0.55)] }; });
  return { G, tick(u) {
    const fan = E(0.16, 0.22, 0.6, 0.68, u), cool = S(0.28, 0.58, u) * (1 - S(0.84, 0.99, u)), see = E(0.05, 0.12, 0.62, 0.7, u), glad = E(0.7, 0.75, 0.8, 0.86, u), beat = 0.5 - 0.5 * cos(TAU * 9 * u);
    const br = sin(u * TAU * 4);
    B.position.set(0.04 * see, 0.82 + 0.012 * br, 0); B.rotation.z = -0.04 * see; B.scale.set(1, 1 + 0.015 * br, 1);
    H.position.set(0.48, 0.28 - 0.04 * see + 0.02 * fan * beat - 0.05 * glad, 0); H.rotation.z = -0.1 * see - 0.16 * glad;
    ears.forEach((e) => { e.g.rotation.y = e.s * ((e.s > 0 ? 0.6 : 1.45) + 0.06 * br * (1 - fan) + fan * (e.s > 0 ? 0.1 + 1.15 * beat : -0.2 + 0.75 * beat)); });
    eyes.forEach((set) => set(flick(u, 0.03) * (1 - 0.8 * glad)));
    const tip = [0.34 + 0.1 * glad, -0.7 + 0.04 * br, 0.07 * sin(u * TAU * 2)], a = [0.24, -0.06, 0], c1 = [0.56, -0.2, 0], c2 = [0.28, -0.6, tip[2] * 0.5];
    trunk.forEach((o, i) => { const t = i / 13, q = 1 - t; o.position.set(...[0, 1, 2].map((k) => q * q * q * a[k] + 3 * q * q * t * c1[k] + 3 * q * t * t * c2[k] + t * t * t * tip[k])); });
    legs.forEach((l) => { const z = l.s * 0.24; l.shaft([l.x + B.position.x * 0.8, B.position.y - 0.2, z], [l.x, 0.13, z]); l.foot.position.set(l.x, 0.05, z); });
    tail.rotation.z = 0.12 * sin(u * TAU * 5); tail.rotation.x = 0.25 * sin(u * TAU * 3);
    air.forEach(({ g, o, a: A, b: Z }, i) => { const f = (u * 9 + 0.5 + i * 0.13) % 1, k0 = max(0, f * 1.35 - 0.35), k1 = min(1, f * 1.35), w = fan * sin(PI * f); place(o, L3(A, Z, k0), L3(A, Z, max(k1, k0 + 0.02))); o.scale.x = o.scale.z = max(0.001, w * 1.2); g.visible = w > 0.05; });
    tint(chip, '#e8483a', '#3a86e0', cool);
    heat.forEach((g, i) => { g.scale.set(1, zero((1 - cool) * (0.8 + 0.35 * sin(u * TAU * 7 + i * 2.1))), 1); g.position.x = -0.18 + i * 0.18 + 0.04 * fan * beat + 0.025 * sin(u * TAU * 9 + i); g.visible = cool < 0.9; });
  } };
}
sketch('elephant-ring-2--rev', elephant, 1.42, 0.86, 0, 7);

/** borrowed typewriter: a USB plug on its cord slips out from under the skirt like a tail; all keys stare; it whips it back in */
function typer() {
  const { G, R } = stage(0.45); const TB = '#2f9783', TB2 = '#1f5a53', RED = '#d0573f', RED2 = '#a23b2d', DK = '#565d74';
  const T = grp(R), B = grp(T, 0, 0.42, 0);
  bx(B, TB, 1.5, 0.26, 0.8, 0, 0.14, 0);
  const deck = grp(B, 0, 0.36, 0.16); deck.rotation.x = 0.55; bx(deck, TB2, 1.34, 0.08, 0.56, 0, 0, 0);
  const keys = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 5 - r; i++) { const k = grp(deck, -0.5 + i * 0.25 + r * 0.125, 0.09, -0.13 + r * 0.27); add(k, new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), PALE, 0, 0, 0); cone(k, DK, 0.05, 0.05, 0.12, 0, -0.08, 0); const q = ball(k, INK, 0.05, 0, 0.045, 0, 1, 0.6, 1); keys.push({ k, q }); }
  const top = grp(B, 0, 0.26, -0.24); bx(top, TB, 1.34, 0.36, 0.34, 0, 0.17, 0); const roll = grp(top, 0, 0.46, 0); rod(roll, INK, [-0.8, 0, 0], [0.8, 0, 0], 0.13); for (const x of [-0.84, 0.84]) ball(roll, PALE, 0.11, x, 0, 0);
  bx(roll, PALE, 0.8, 0.46, 0.04, 0, 0.3, -0.06);
  const feet = [-1, 1].map((k) => ({ k, g: ball(T, DK, 0.13, k * 0.34, 0.07, 0.12, 1.2, 0.6, 1.2), leg: link(T, DK, 0.07) }));
  const skirt = grp(B, 0, 0.04, 0), folds = []; for (let i = 0; i < 9; i++) folds.push({ i, x: -0.68 + i * 0.17, z: 0.4, side: 0 });
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) folds.push({ i: j, x: s * 0.74, z: 0.22 - j * 0.25, side: s });
  folds.forEach((f) => { f.g = grp(skirt, f.x, 0, f.z); rod(f.g, (f.i + (f.side ? 1 : 0)) % 2 ? RED : RED2, [0, 0, 0], [0, -0.39, 0], 0.09, 0.09); });
  bx(skirt, PALE, 1.56, 0.07, 0.06, 0, 0, 0.45);
  // the plug: origin at its tail, pointing up (+y), face to the viewer
  const cord = bendy(T, '#20242f', 0.045, 9), plug = grp(T), CASE = '#2b3350', MET = '#d7dde8';
  bx(plug, CASE, 0.36, 0.42, 0.17, 0, 0.25, 0); rod(plug, CASE, [0, -0.02, 0], [0, 0.08, 0], 0.06, 0.09); bx(plug, MET, 0.27, 0.27, 0.12, 0, 0.58, 0); for (const x of [-0.065, 0.065]) bx(plug, INK, 0.06, 0.075, 0.125, x, 0.6, 0);
  // the three-armed USB mark
  const mk = grp(plug, 0, 0.25, 0.09); rod(mk, '#ffffff', [0, -0.13, 0], [0, 0.12, 0], 0.017); ball(mk, '#ffffff', 0.036, 0, -0.13, 0); cone(mk, '#ffffff', 0.045, 0.002, 0.07, 0, 0.14, 0, 8); rod(mk, '#ffffff', [0, -0.06, 0], [-0.09, 0.02, 0], 0.015); ball(mk, '#ffffff', 0.03, -0.09, 0.04, 0); rod(mk, '#ffffff', [0, -0.09, 0], [0.09, -0.01, 0], 0.015); bx(mk, '#ffffff', 0.055, 0.055, 0.03, 0.09, 0.02, 0);
  return { G, tick(u) {
    // out: 0 hidden under the skirt, 1 up beside it like a tail
    const out = S(0.24, 0.42, u) - S(0.7, 0.78, u), slide = S(0, 0.55, out), rise = S(0.42, 1, out), gasp = env(u, 0.47, 0.5, 0.66, 0.7), jump = bump(u, 0.47, 0.55), sit = bump(u, 0.76, 0.86);
    const go = 1 - env(u, 0.42, 0.47, 0.84, 0.9);
    T.position.x = -0.32; T.position.y = 0.14 * jump;
    B.position.y = 0.44 + 0.03 * go * abs(wave(u, 7)) - 0.09 * sit; B.rotation.z = 0.03 * go * wave(u, 7) - 0.05 * gasp;
    const pass = env(out, 0.05, 0.2, 2, 3);
    folds.forEach((f) => { f.g.scale.y = 1 - (f.side > 0 ? 0.62 * pass : 0) + 0.06 * sit; f.g.rotation.x = 0.14 * go * wave(u, 7, f.x * 0.5 + f.z); f.g.rotation.z = 0.07 * go * wave(u, 7, f.x); });
    feet.forEach(({ g, k, leg }) => { const up = 0.06 * go * max(0, k * wave(u, 7)); g.position.y = 0.07 + up; place(leg, [k * 0.34, 0.1 + up, 0.12], [k * 0.3, B.position.y + 0.04, 0.1]); });
    keys.forEach(({ k, q }, i) => { k.position.y = 0.09 + 0.07 * go * max(0, wave(u, 7, -i * 0.11)) ** 2; k.scale.setScalar(1 + 0.16 * gasp); q.position.set(0.055 * gasp, 0.045, 0.01 * gasp); q.scale.set(1, 0.6 * blink(u, 7, 0.12 + i * 0.004, 0.94), 1); });
    roll.position.x = 0.09 * (go * (((u * 7) % 1) < 0.8 ? ((u * 7) % 1) / 0.8 - 0.5 : 0.5 - (((u * 7) % 1) - 0.8) / 0.2));
    const wag = 0.16 * rise * wave(u, 7) * (1 - 0.7 * gasp), tail = [L(-0.3, 0.98, slide) + 0.18 * rise, 0.24 + 0.24 * rise, -0.12];
    plug.position.set(...tail); plug.rotation.z = -PI / 2 * (1 - rise) - 0.1 * rise + wag; plug.visible = out > 0.01;
    const dx = sin(plug.rotation.z), dy = -cos(plug.rotation.z);
    cord(curve([-0.35, 0.3, 0], [tail[0] + dx * 0.55 * rise - 0.12, max(0.1, tail[1] + dy * 0.45), -0.12], [tail[0] + dx * 0.02, tail[1] + dy * 0.02, -0.12], 9));
  } };
}
sketch('pretend-typewriter-smram--rev', typer, 1.3, 0.92, 0, 7);

// ================= the MINIX kernel
/** the hourglass: its sand runs out, it stops and looks up, and a gloved hand from above turns it over */
function sandglass() {
  const { G, R } = stage(0.55); const BR = '#e0a23c', SA = '#8ff0ff', GY = 1.0, GL = '#f4f1ff', SL = '#5668c8';
  const Y = grp(R), hub = grp(Y), glass = grp(hub);
  for (const y of [-0.55, 0.55]) disc(glass, BR, 0.42, 0.11, 0, y, 0);
  for (const x of [-1, 1]) tube(glass, '#eefaff', [[x * 0.36, 0.5, 0], [x * 0.33, 0.3, 0], [x * 0.085, 0.04, 0], [x * 0.085, -0.04, 0], [x * 0.33, -0.3, 0], [x * 0.36, -0.5, 0]], 0.062);
  rod(glass, BR, [0, -0.55, -0.36], [0, 0.55, -0.36], 0.04);
  for (const k of [-1, 1]) ball(glass, BR, 0.15, 0, k * 0.65, 0, 1.2, 0.8, 1.2);
  const wall = (y) => { const a = abs(y); return a < 0.3 ? L(0.075, 0.3, max(0, a - 0.04) / 0.26) : 0.31; };
  const sand = [0, 1].map(() => add(glass, new THREE.CylinderGeometry(0.2, 0.2, 1, 20), SA));
  const span = (o, a, b) => { const h = b - a; o.geometry.dispose(); o.geometry = new THREE.CylinderGeometry(wall(b), wall(a), max(0.001, h), 20); o.position.y = (a + b) / 2; o.visible = h > 0.012; };
  const stream = rod(glass, SA, [0, 0.04, 0], [0, -0.49, 0], 0.025);
  rod(hub, BR, [0, 0, -0.5], [0, 0, 0.42], 0.05); ball(hub, BR, 0.22, 0, 0, 0.4, 1, 1, 0.6); const ey = eye(hub, 0, 0, 0.51, 0.17);
  const legs = [-1, 1].map((k) => ({ k, draw: bendy(Y, '#a9661f', 0.065, 2), foot: ball(Y, BR, 0.13, 0, 0, 0, 1.7, 0.6, 1.1) }));
  // the hand: origin between its finger tips, palm above
  const A = loose(grp(R)), arm = link(A, SL, 0.12, 0.13), hand = grp(A); ball(hand, GL, 0.21, 0, 0.4, 0, 1.15, 0.85, 0.8); for (const [x, z] of [[-0.24, 0.02], [0.23, -0.1], [0.23, 0.1]]) seg(hand, GL, [x * 0.75, 0.32, z], [x, 0.0, z], 0.08, 0.07); const cuff = disc(hand, GL, 0.17, 0.12, 0, 0.6, 0), knot = ball(hand, SL, 0.14, 0, 0.7, 0);
  const TOP = 2.78, FULL = 0.34, w = new THREE.Vector3();
  return { G, tick(u) {
    const down = S(0.42, 0.54, u), carry = S(0.56, 0.7, u), let_go = S(0.7, 0.8, u), th = 1.75 * carry + (PI - 1.75) * S(0.68, 0.78, u) + 0.1 * bump(u, 0.75, 0.83);
    hub.position.y = GY + 0.012 * sin(u * TAU * 6) * (1 - env(u, 0.36, 0.42, 0.84, 0.9)); glass.rotation.z = u < 0.86 ? -th : 0;
    // sand: runs out by .36, waits, is turned over full
    const a = u > 0.8 ? 1 - (u - 0.8) / 0.56 : max(0, 1 - (u + 0.2) / 0.56), over = u >= 0.56 && u < 0.86;
    if (u < 0.86 && u > 0.5) { const fall = S(0.62, 0.76, u), lo = L(-0.49, -0.04 - FULL, fall), run = max(0, (u - 0.8) / 0.56); span(sand[1], lo, lo + FULL * (1 - run)); span(sand[0], 0.49 - FULL * run, 0.49); }
    else { span(sand[0], 0.04, 0.04 + FULL * a); span(sand[1], -0.49, -0.49 + FULL * (1 - a)); }
    const pour = u < 0.5 ? 1 - S(0.33, 0.36, u) : S(0.8, 0.83, u); stream.scale.x = stream.scale.z = max(0.001, pour); stream.rotation.z = over ? PI : 0; stream.position.y = over ? 0.225 : -0.225;
    const tap = 0.1 * max(0, sin((u - 0.37) / 0.05 * PI)) * (u > 0.37 && u < 0.52 ? 1 : 0);
    legs.forEach(({ k, draw, foot }) => { const fy = 0.08 + (k < 0 ? tap : 0); foot.position.set(k * 0.6, fy, -0.44); draw([[k * 0.06, GY, -0.52], [k * 0.74, GY / 2 + 0.02, -0.52], [k * 0.56, fy, -0.44]]); });
    const up = env(u, 0.36, 0.41, 0.56, 0.62), follow = env(u, 0.56, 0.62, 0.74, 0.8); ey.look(0.9 * follow, 1.1 * up + 0.5 * follow - 0.5 * env(u, 0.02, 0.08, 0.28, 0.35)); ey.open(blink(u, 7, 0.2, 0.92) * (1 + 0.2 * up));
    // the hand comes down onto the knob, takes it round, opens, goes back up
    const at = min(th, 1.75), knob = [sin(at) * 0.65, GY + cos(at) * 0.65], h = L3([0, TOP - 1.0, 0], [knob[0], knob[1] - 0.02, 0], down), off = let_go;
    const px = h[0] + 0.3 * bump(u, 0.7, 0.8) + 0.12 * off, py = L(h[1], TOP - 1.0, S(0.76, 0.87, u)), rot = -at * (1 - S(0.74, 0.86, u));
    hand.position.set(px, py, 0.02); hand.rotation.z = rot; const on = S(0.4, 0.42, u) * (1 - S(0.87, 0.92, u)); A.visible = on > 0.03;
    const wr = [px - sin(rot) * 0.7 * on, py + cos(rot) * 0.7 * on, 0.02], tp = [wr[0] * 0.75, max(wr[1] + 0.05, TOP), 0.02]; place(arm, wr, tp); arm.scale.x = arm.scale.z = max(0.01, on); hand.scale.setScalar(max(0.01, on));
  } };
}
sketch('sandglass-runner-me-minix-kern--rev', sandglass, 1.62, 1.38, 0, 7);

/** the glove box: gloves work a switch inside the glass, a lamp on the roof answers, and the box rocks */
function gloves() {
  const { G, R } = stage(0.55); const FR = '#dfe8ff', RUB = '#7fd86a', RUB2 = '#4fa84a';
  const P = grp(R), B = grp(P);
  for (const x of [-0.72, 0.72]) for (const z of [-0.36, 0.36]) rod(B, FR, [x, 0.5, z], [x, 1.78, z], 0.04);
  for (const y of [0.55, 1.78]) { for (const z of [-0.36, 0.36]) rod(B, FR, [-0.72, y, z], [0.72, y, z], 0.04); for (const x of [-0.72, 0.72]) rod(B, FR, [x, y, -0.36], [x, y, 0.36], 0.04); }
  bx(B, '#5a3428', 1.42, 0.1, 0.7, 0, 0.54, 0); bx(B, '#3a2a3a', 1.42, 0.62, 0.05, 0, 1.45, -0.36); bx(B, '#c9924a', 1.5, 0.08, 0.78, 0, 1.82, 0);
  const legs = [-0.62, 0.62].flatMap((x) => [-0.28, 0.28].map((z) => ({ x, z, r: link(P, FR, 0.06), f: ball(P, FR, 0.11, 0, 0, 0, 1.4, 0.6, 1.3) })));
  const ports = [-0.36, 0.36].map((x) => { const p = grp(B, x, 1.45, -0.3); torus(p, PALE, 0.23, 0.07); ball(p, INK, 0.18, 0, 0, -0.04, 1, 1, 0.3); return p; });
  const gl = [-1, 1].map((k) => { const h = grp(B); ball(h, RUB, 0.17, 0, 0, 0, 1.1, 0.8, 1); for (const f of [-0.09, 0, 0.09]) rod(h, RUB, [f, -0.04, 0.02], [f * 1.3, -0.2, 0.08], 0.05); rod(h, RUB, [-k * 0.12, 0.02, 0.02], [-k * 0.23, -0.1, 0.09], 0.055); torus(h, RUB2, 0.12, 0.04, 0, 0.1, -0.04).rotation.x = 1.1; return { k, draw: bendy(B, RUB, 0.1, 8), hand: h }; });
  // the switch, and the lamp it works
  bx(B, '#8d97ad', 0.46, 0.12, 0.3, 0, 0.64, 0.12); const lever = grp(B, 0, 0.7, 0.12); rod(lever, '#d7dde8', [0, 0, 0], [0, 0.36, 0], 0.055); ball(lever, '#e0483c', 0.13, 0, 0.42, 0);
  cone(B, '#6a7086', 0.2, 0.17, 0.09, 0, 1.9, 0); const lamp = own(ball(B, '#59607a', 0.2, 0, 1.98, 0, 1, 1.05, 1)); const rays = [-1.15, -0.58, 0, 0.58, 1.15].map((a) => { const g = loose(grp(B, 0, 2.0, 0)); rod(g, '#ffe14a', [sin(a) * 0.32, cos(a) * 0.32, 0], [sin(a) * 0.48, cos(a) * 0.48, 0], 0.035); return g; });
  return { G, tick(u) {
    const push = S(0.2, 0.28, u), pull = S(0.7, 0.78, u), a = 0.86 * (-0.5 + push - pull), on = S(0.27, 0.29, u) * (1 - S(0.77, 0.79, u)), rock = env(u, 0.34, 0.4, 0.54, 0.62);
    B.rotation.z = 0.075 * rock * sin((u - 0.34) / 0.28 * TAU * 3); B.position.y = 0.05 * abs(B.rotation.z) * 10 + 0.006 * sin(u * TAU * 4);
    legs.forEach((g) => { const c = cos(B.rotation.z), t = sin(B.rotation.z), lift = max(0, g.x * t) * 1.6; g.f.position.set(g.x, 0.07 + lift, g.z); place(g.r, [g.x * c - 0.55 * t, g.x * t + 0.55 * c + B.position.y, g.z], [g.x, 0.1 + lift, g.z]); });
    lever.rotation.z = -a; const kx = sin(a) * 0.42, ky = 0.7 + cos(a) * 0.42;
    gl.forEach(({ k, draw, hand }) => {
      const hold = k < 0 ? env(u, 0.1, 0.19, 0.29, 0.38) : env(u, 0.6, 0.69, 0.79, 0.88);
      let q = [k * 0.5, 1.0 + 0.02 * sin(u * TAU * 4 + k), 0.06]; q = L3(q, [kx + k * 0.29, ky + 0.05, 0.12], hold); q[1] += 0.14 * sin(PI * hold) * 0.6;
      hand.position.set(...q); hand.rotation.z = k * (0.15 - 0.55 * hold); draw(curve([k * 0.36, 1.45, -0.28], [k * 0.58, 1.5, 0.04], [q[0], q[1] + 0.1, q[2] - 0.04], 8));
    });
    tint(lamp, '#59607a', '#ffe14a', on); lamp.scale.setScalar(1 + 0.18 * bump(u, 0.27, 0.35)); lamp.scale.y *= 1.05; rays.forEach((g) => show(g, on));
    ports.forEach((o) => (o.scale.y = blink(u, 6, 0.06, 0.5, 0.94)));
  } };
}
sketch('glove-box-me-minix-kern--rev', gloves, 1.42, 1.17, 0, 6);

/** the pantograph: one arm follows a house already drawn, the other draws its copy; then the copy's slate is tipped over to a clean side */
function pantograph() {
  const { G, R } = stage(0.14); const RD = '#ffd27a', PV = '#ff7a5c', CH = '#1d2430', FR = '#c9924a';
  const wl = loose(grp(R)); bx(wl, '#8a5a44', 0.13, 1.45, 0.5, 0, 0.72, -0.14); bx(wl, '#5a3428', 0.2, 0.09, 0.58, 0, 1.47, -0.14);
  const DX = 1.3, boards = [-1, 1].map((s) => { const g = loose(grp(R, s * DX / 2, 0.55, -0.16)); bx(g, CH, 0.94, 0.84, 0.08, 0, 0, 0); for (const y of [-0.45, 0.45]) bx(g, FR, 1.0, 0.07, 0.1, 0, y, 0); return g; });
  const SH = [[-0.27, 0.25], [-0.27, 0.62], [0, 0.88], [0.27, 0.62], [0.27, 0.25], [-0.27, 0.25], [-0.27, 0.62], [0.27, 0.62]];
  const strokes = boards.map((g) => SH.slice(1).map(() => link(g, PALE, 0.04))); // drawn on the slate, so they turn with it
  const scissor = (p) => { const a = Array.from({ length: 7 }, () => link(p, RD, 0.035)), b = Array.from({ length: 7 }, () => link(p, RD, 0.035)), j = Array.from({ length: 16 }, () => ball(p, PV, 0.052, 0, 0, 0));
    return (A, B) => { const n = 7, d = [(B[0] - A[0]) / n, (B[1] - A[1]) / n, (B[2] - A[2]) / n], len = Math.hypot(d[0] * n, d[1] * n) / n, h = Math.sqrt(max(0.004, 0.23 ** 2 - len ** 2)) / 2, q = Math.hypot(d[0], d[1]) || 1, nx = -d[1] / q, ny = d[0] / q;
      const pt = (i, side) => { const w = i === 0 || i === n ? 0 : h * side; return [A[0] + d[0] * i + nx * w, A[1] + d[1] * i + ny * w, A[2] + d[2] * i]; };
      for (let i = 0; i < n; i++) { place(a[i], pt(i, i % 2 ? -1 : 1), pt(i + 1, i % 2 ? -1 : 1)); place(b[i], pt(i, i % 2 ? 1 : -1), pt(i + 1, i % 2 ? 1 : -1)); }
      for (let i = 0; i <= n; i++) { j[i * 2].position.set(...pt(i, 1)); j[i * 2 + 1].position.set(...pt(i, -1)); } }; };
  const arms = [scissor(R), scissor(R)];
  const piv = grp(R, 0, 1.68, 0.06); ball(piv, PV, 0.25, 0, 0, 0); const ey = eye(piv, 0, 0, 0.21, 0.17); loose(rod(R, PV, [0, 1.48, -0.1], [0, 1.66, 0.04], 0.075));
  // left: a blunt pointer that only follows; right: a pencil
  const pens = [-1, 1].map((s) => { const g = grp(R), p = grp(g); if (s > 0) { cone(p, '#ffe34a', 0.085, 0.085, 0.3, 0, 0, 0.22).rotation.x = PI / 2; cone(p, PALE, 0.004, 0.085, 0.13, 0, 0, 0.02).rotation.x = PI / 2; } else { rod(p, '#9fd0ff', [0, 0, 0.02], [0, 0, 0.36], 0.05); ball(p, '#9fd0ff', 0.09, 0, 0, 0.03); } ball(p, PV, 0.1, 0, 0, 0.4); return g; });
  const lens = SH.slice(1).map((q, i) => Math.hypot(q[0] - SH[i][0], q[1] - SH[i][1])), total = lens.reduce((a, b) => a + b, 0);
  return { G, tick(u) {
    const start = S(0.04, 0.11, u), w = min(1, max(0, (u - 0.11) / 0.55)), home = S(0.68, 0.75, u);
    let left = w * total, i = 0; while (i < lens.length - 1 && left > lens[i]) left -= lens[i++];
    const on = L(left / lens[i], S(0, 1, left / lens[i]), 0.5);
    const q0 = [L(SH[i][0], SH[i + 1][0], on), L(SH[i][1], SH[i + 1][1], on)], rest = [0.02 * wave(u, 4), 1.2 + 0.015 * wave(u, 5)], k = start - home, flip = S(0.86, 0.97, u), nudge = env(u, 0.8, 0.86, 0.87, 0.93);
    [-1, 1].forEach((s, n) => {
      const c = s * DX / 2, mine = n ? nudge : 0, tip = [c + L(rest[0], q0[0], k), L(rest[1], q0[1], k) - 0.17 * mine, -0.08 + 0.02 * (n ? 0 : 1) + 0.1 * mine]; pens[n].position.set(...tip);
      arms[n]([s * 0.16, 1.64, 0.14], [tip[0], tip[1] + 0.02, tip[2] + 0.42]);
      boards[n].rotation.x = n ? PI * flip * (flip < 1 ? 1 : 0) : 0;
      let done = n ? w * total : 1e9; const wiped = n && flip >= 0.999;
      strokes[n].forEach((o, j) => { const f = min(1, max(0, done / lens[j])); done -= lens[j]; const A = [SH[j][0], SH[j][1] - 0.55, 0.07], Z = [L(SH[j][0], SH[j + 1][0], f), L(SH[j][1], SH[j + 1][1], f) - 0.55, 0.07]; place(o, A, Z); o.visible = f > 0.02 && !wiped; });
    });
    const busy = start * (1 - home); ey.look(busy * (S(-0.3, 0.3, wave(u, 5)) * 1.8 - 0.9) + 0.9 * env(u, 0.7, 0.76, 0.95, 0.99), -0.8 * busy - 0.5 * env(u, 0.7, 0.76, 0.95, 0.99)); ey.e.scale.y = blink(u, 7, 0.02, 0.69);
    piv.position.y = 1.68 + 0.02 * wave(u, 5);
  } };
}
sketch('pantograph-me-minix-kern--rev', pantograph, 1.18, 0.98, 0, 7);

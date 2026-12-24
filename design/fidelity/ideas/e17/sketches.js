// Set e17: silicon lattice, band gap, Landauer limit, redrawn after the reviewers' verdicts.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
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
const frac = (v) => v - floor(v);
const lerp = (a, b, k) => a + (b - a) * k;
const pulse = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const blinkAt = (u, ...ts) => ts.reduce((k, t) => max(k, pulse(u, t - 0.018, t - 0.004, t + 0.004, t + 0.018)), 0);
// a rod whose two ends can be moved every frame: limbs, necks and stalks stay joined
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = max(0.02, d.length()); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); }; }
// polished metal: a painted mirror room, bright above, a dark horizon, a paler floor
const mirror = (() => { let t; return (c = '#ffffff', flat = false) => { if (!t) { const k = document.createElement('canvas'); k.width = k.height = 128; const g = k.getContext('2d'), a = g.createLinearGradient(20, 0, 40, 128); [[0, '#ffffff'], [0.3, '#dfe9f8'], [0.46, '#a9b8d4'], [0.52, '#39415f'], [0.64, '#566188'], [0.74, '#aab8d6'], [1, '#6f7ca3']].forEach(([s, q]) => a.addColorStop(s, q)); g.fillStyle = a; g.fillRect(0, 0, 128, 128); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(42, 34, 15, 9, -0.6, 0, TAU); g.fill(); t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; } return new THREE.MeshMatcapMaterial({ matcap: t, color: c, flatShading: flat, side: THREE.DoubleSide }); }; })();

// ---- a row of blocks knocked crooked by bright specks, ironed straight by a hot salamander
function salamander() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const N = 10, SP = 0.29, K = '#17151f', Y = '#ffcf24', hot = new THREE.Color('#ff8a2a'), PI2 = Math.PI;
  const blocks = [...Array(N)].map((_, i) => { const g = grp(R); g.userData.detached = true; // a row of separate blocks, not parts of the creature
    const mats = [bx(g, '#7b63c9', 0.265, 0.2, 0.62, 0, 0, 0), bx(g, '#b9a4f0', 0.21, 0.03, 0.54, 0, 0.11, 0)].map((o) => { o.material = o.material.clone(); return { m: o.material, c: o.material.color.clone() }; });
    return { g, x: (i - (N - 1) / 2) * SP, j: i * 2.4 + 0.7, mats }; });
  const B = grp(R);
  const SEG = [[0.3, 0.215], [0.13, 0.225], [-0.04, 0.22], [-0.21, 0.195], [-0.36, 0.155], [-0.49, 0.125], [-0.61, 0.1], [-0.72, 0.085], [-0.81, 0.074], [-0.89, 0.064]];
  const seg = SEG.map(([x, r], i) => { const g = grp(B, x, 0, 0); ball(g, K, r, 0, 0, 0, 1.1, 0.9, 1); if (i < 7 && i % 2 === 0) for (const k of [-1, 1]) ball(g, Y, r * 0.42, 0, r * 0.62, k * r * 0.52, 1.35, 0.7, 1); else if (i < 6) ball(g, Y, r * 0.3, 0, r * 0.8, 0, 1.2, 0.5, 1); return g; });
  ball(B, K, 0.21, 0.46, 0.07, 0, 1.2, 0.95, 1); const H = grp(B, 0.66, 0.16, 0); ball(H, K, 0.25, 0, 0, 0, 1.25, 0.78, 1.1); ball(H, K, 0.17, 0.2, -0.04, 0, 1.15, 0.72, 1.3); const eyes = []; for (const s of [-1, 1]) { const e = grp(H, 0.05, 0.13, s * 0.18); ball(e, Y, 0.135, 0, 0, 0); ball(e, INK, 0.095, 0.045, 0.005, s * 0.062); ball(e, '#ffffff', 0.034, 0.085, 0.05, s * 0.135); eyes.push(e); }
  const legs = [[0.22, 1], [0.22, -1], [-0.25, 1], [-0.25, -1]].map(([x, s], i) => { const g = grp(B, x, -0.02, s * 0.1); rod(g, K, [0, 0, 0], [0.02, -0.02, s * 0.1], 0.085); ball(g, Y, 0.09, 0.02, -0.03, s * 0.12); rod(g, Y, [0.02, -0.03, s * 0.12], [0.06, -0.39, s * 0.12], 0.085, 0.07); ball(g, Y, 0.09, 0.11, -0.41, s * 0.12, 1.6, 0.6, 1.0); return { g, s, ph: i === 0 || i === 3 ? 0 : PI2 }; });
  // bright specks that fly in and knock the blocks ahead of it out of line, one after another
  const HITS = [[0.32, 0.1], [0.75, 0.15], [1.16, 0.2]];
  const specks = HITS.map(() => { const g = grp(R); g.userData.detached = true; ball(g, '#ffffff', 0.095, 0, 0, 0); rod(g, '#8ff5ff', [0, 0, 0], [0.11, 0.46, 0], 0.085, 0.004); return g; });
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half, dir = half ? -1 : 1;
    const walk = S(0.29, 0.84, h), x = dir * (-0.75 + 1.5 * walk), going = S(0.28, 0.33, h) * (1 - S(0.79, 0.84, h)), turn = S(0.85, 0.99, h);
    B.position.set(x, 0.715 + 0.015 * sin(u * TAU * 24) * going, 0); B.rotation.y = PI2 * (half + turn);
    H.rotation.z = 0.12 * S(0.02, 0.08, h) * (1 - S(0.24, 0.3, h)) + 0.03 * sin(u * TAU * 6); eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.14, 0.4, 0.64, 0.9); });
    seg.forEach((g, i) => { g.position.z = 0.03 * i * sin(u * TAU * 8 - i * 0.45) * (i > 2 ? 0.5 : 0) * (0.4 + going); });
    legs.forEach((l) => { l.g.rotation.z = 0.45 * sin(u * TAU * 16 + l.ph) * going; l.g.position.y = -0.02 + 0.05 * max(0, cos(u * TAU * 16 + l.ph)) * going; });
    specks.forEach((g, i) => { const [hx, t] = HITS[i], k = (h - t + 0.085) / 0.085, on = k > 0 && k < 1; g.visible = on; const q = 1 - k; g.position.set(dir * (hx + 0.3 * q), 0.26 + 1.3 * q, 0.1); g.scale.set(dir * S(0, 0.25, k) || 0.001, S(0, 0.25, k) || 0.001, S(0, 0.25, k) || 0.001); });
    const front = dir * x + 0.5;
    blocks.forEach((b) => {
      const past = front - dir * b.x, fixed = S(-0.12, 0.08, past), near = HITS.reduce((a, q) => (Math.abs(q[0] - dir * b.x) < Math.abs(a[0] - dir * b.x) ? q : a)), safe = dir * b.x < 0;
      const jolt = safe ? 0 : S(near[1], near[1] + 0.035, h), k = (1 - fixed) * jolt;
      b.g.position.set(b.x, 0.1 + k * (0.11 + 0.05 * sin(b.j * 1.7)) + (safe ? 0 : 0.14 * bump(h, near[1], near[1] + 0.08) * (1 - fixed)), k * 0.07 * sin(b.j));
      b.g.rotation.set(k * 0.22 * sin(b.j * 3), k * 0.4 * cos(b.j), k * 0.42 * (b.j % 2 < 1 ? 1 : -1));
      const glow = S(-0.05, 0.12, past) * (1 - S(0.35, 1.25, past)) * S(0.29, 0.36, h) * (1 - S(0.84, 0.97, h));
      b.mats.forEach((q) => q.m.color.copy(q.c).lerp(hot, 0.9 * glow));
    });
  } };
}
sketch('salamander-litho--rev', salamander, 1.48, 0.76, 0, 7);

// ---- the two lamp flies
function lampBug(p, lamp, core, body, collar, angry) {
  const F = grp(p); F.scale.setScalar(1.1);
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
    legs.forEach((l) => { const wz = pos[2] + l.s * 0.2 * 1.25, y = lerp(-0.3, floorAt ? (floorAt(wz) + 0.025 - pos[1]) / 1.25 : -0.3, down); l.up([l.x, -0.14, l.s * 0.12], [l.x + 0.07, y, l.s * 0.2]); });
    tail.scale.setScalar(1 + 0.08 * (0.5 + 0.5 * sin(u * TAU * 12)));
  };
}
// a cone of light from a lamp down onto the plate, pale and see-through so the print shows in it; k 0..1 reaches it out from the lamp
function cone(p, c, tx, ty) { const o = add(p, new THREE.CylinderGeometry(0.1, 0.56, 1, 24, 1, true), c); o.material = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.54, depthWrite: false }); o.userData.detached = true;
  const up = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), d = new THREE.Vector3();
  return (src, k) => { a.set(...src); d.set(tx, ty, 0).sub(a); const len = d.length() * max(0.02, k); d.normalize(); o.position.copy(a).addScaledVector(d, len / 2); o.quaternion.setFromUnitVectors(up, d.negate()); o.scale.set(0.3 + 0.7 * k, len, (0.3 + 0.7 * k) * 0.85); o.visible = k > 0.06; }; }
// both flies do exactly the same thing over two identical prints; only the yellow lamp leaves its print as it was
// two flies do the same thing over two identical prints; under blue light the pattern fades
function fireflies() {
  const { G, R } = stage(), TILT = 0.55, CY = 0.42, X = [-0.86, 0.86];
  const base = new THREE.Color('#4a3f8c'), mint = new THREE.Color('#7dffd0'), blank = new THREE.Color('#6d62b4');
  const plates = X.map((x) => {
    bx(R, '#566079', 0.2, CY, 0.2, x, CY / 2, -0.05);
    const T = grp(R, x, CY, 0); T.rotation.x = TILT; const P = grp(T); P.userData.detached = true;
    // two printed sides, so turning it over brings up a fresh one
    const faces = [1, -1].map((side) => { const b = m('#4a3f8c').clone(), ink = m('#7dffd0').clone(); bx(P, '#4a3f8c', 1.36, 0.05, 1.1, 0, side * 0.025, 0).material = b;
      const bits = [[-0.4, 0, 0.17, 0.74], [0.02, -0.29, 0.44, 0.16], [0.02, 0.29, 0.44, 0.16], [0.42, 0, 0.17, 0.74], [0.02, 0, 0.2, 0.18]].map(([px, pz, w, d]) => { const o = bx(P, '#7dffd0', w, 0.02, d, px, side * 0.06, pz); o.material = ink; return o; });
      return { b, ink, bits }; });
    return { P, faces };
  });
  const bugs = [lampBug(R, '#ffd21f', '#fff6a8', '#2f2838', '#8a4a5e', false), lampBug(R, '#3f8cff', '#cdefff', '#2f2838', '#5a4fa0', false)];
  const cones = [cone(R, '#ffe270', X[0], CY + 0.05), cone(R, '#6fa8ff', X[1], CY + 0.05)];
  return { G, tick(u) {
    const on = env(u, 0.13, 0.2, 0.62, 0.68), dip = env(u, 0.06, 0.18, 0.66, 0.78);
    bugs.forEach((bug, i) => { const p = [X[i] + 0.2, 1.95 - 0.08 * dip + 0.1 * bump(u, 0.74, 0.97) + 0.04 * sin(u * TAU * 6 + i * 2), 0.1]; bug(u, p, 0.42 * dip + 0.08, 0, null, blinkAt(u, 0.08, 0.72 + 0.04 * i)); const a = 0.42 * dip + 0.08; cones[i]([p[0] - 0.42 * cos(a) + 0.1 * sin(a), p[1] - 0.37 * sin(a) - 0.28, 0.1], on); });
    const f = plates[1].faces[0], k = S(0.24, 0.54, u); f.ink.color.copy(mint).lerp(base, k); f.bits.forEach((o) => { o.visible = k < 0.97; });
    const flip = S(0.78, 0.93, u); plates[1].P.rotation.x = PI * flip; plates[1].P.position.y = 0.55 * sin(PI * flip);
  } };
}
sketch('firefly-litho--rev', fireflies, 1.55, 1.31, 0, 6);

// ---- the tin drop: a thin red flash flattens it in mid-air, a strong one bursts it into violet light
function tin() {
  const { G, R } = stage(), VIO = '#b04cff', PALEV = '#f4dcff', Y = 0.95, r = 0.44;
  const D = grp(R), skin = mirror(); ball(D, '#ffffff', r, 0, 0, 0).material = skin;
  const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10, a = 0.62; pts.push(new THREE.Vector2(max(0.002, r * cos(a) * (1 - k) ** 1.25), r * sin(a) + 0.42 * k)); }
  const tip = add(D, new THREE.LatheGeometry(pts, 24), '#ffffff'); tip.material = skin;
  const Fa = free(grp(R)), eyes = [-1, 1].map((k) => eye(Fa, k * 0.15, 0, 0, 0.12));
  const star = free(grp(R)); ball(star, PALEV, 0.34, 0, 0, 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, l = i % 2 ? 0.62 : 0.9; rod(star, VIO, [cos(a) * 0.2, sin(a) * 0.2, 0], [cos(a) * l, sin(a) * l, 0], 0.12, 0.006); }
  const glow = (c) => new THREE.MeshBasicMaterial({ color: c });
  // a flash is a streak of light: q 0..1 runs its head from the left edge to the drop, then its tail follows
  const flash = (w) => { const g = free(grp(R)), a = rod(g, '#ff2d3c', [-0.5, 0, 0], [0.5, 0, 0], w), b = rod(g, '#ffd0d0', [-0.5, 0, w * 0.75], [0.5, 0, w * 0.75], w * 0.42); a.material = glow('#ff2d3c'); b.material = glow('#ffd6d6'); return (h, t, y) => { const A = -1.42, B = -0.44, x0 = L(A, B, t), x1 = L(A, B, h); g.visible = x1 - x0 > 0.03; g.position.set((x0 + x1) / 2, y, 0.05); g.scale.set(max(0.001, x1 - x0), 1, 1); }; };
  const one_ = flash(0.05), two = flash(0.15);
  return { G, tick(u) {
    // hangs, falls, first flash, spreads into a disc, second flash, bursts; the next drop swells above
    const drop = S(0.1, 0.33, u), flat = S(0.36, 0.42, u), gone = S(0.565, 0.59, u), born = S(0.71, 0.9, u), fresh = u > 0.7;
    const size = fresh ? born : 1 - gone, y = fresh ? 1.62 : 1.62 - (1.62 - Y) * drop ** 1.4 - 0.1 * S(0.36, 0.58, u);
    const st = fresh ? 0 : 0.14 * sin(PI * S(0.12, 0.35, u)), wob = 0.03 * sin(u * TAU * 5) + 0.05 * bump(u, 0.41, 0.48) * sin(u * TAU * 30), f = fresh ? 0 : flat;
    // the disc stands square to the light: it is pressed thin along the way the flash came
    const turn = -0.75 * f, sr = (1 - st * 0.5 + 0.62 * f + wob * f), sy = 1 + st + 0.62 * f + wob, sz = L(1 - st * 0.5, 0.2, f);
    D.position.set(0, y, 0); D.rotation.y = turn; D.scale.set(max(0.001, sr * size), max(0.001, sy * size), max(0.001, sz * size));
    const k = max(0.001, 1 - S(0.0, 0.7, f)); tip.scale.set(1, k, 1); tip.position.y = r * sin(0.62) * (1 - k); tip.visible = k > 0.05;
    skin.color.set('#ffffff').lerp(new THREE.Color('#ff9ad8'), fresh ? 0 : S(0.55, 0.57, u));
    Fa.position.set(sin(turn) * r * sz * 0.94, y - 0.02, cos(turn) * r * sz * 0.94); Fa.rotation.y = turn; Fa.scale.setScalar(max(0.001, size)); const wow = env(u, 0.36, 0.4, 0.62, 0.66);
    Fa.position.y = y - 0.02; eyes.forEach((e) => { e.e.scale.set(1 + 0.25 * wow, blink(u, 6, 0.06, 0.97) * (1 + 0.25 * wow), L(1, 0.6, f)); e.look(-0.9 * env(u, 0.3, 0.34, 0.6, 0.64), u < 0.33 ? -0.8 * S(0.08, 0.14, u) : 0); });
    one_(S(0.3, 0.37, u), S(0.37, 0.43, u), y); two(S(0.5, 0.565, u), S(0.565, 0.63, u), y);
    const p = S(0.56, 0.61, u) * (1 - S(0.66, 0.76, u)); star.position.set(0, Y - 0.1, 0.02); star.visible = p > 0.03; hide(star, p * (1 + 0.06 * sin(u * TAU * 20))); star.rotation.z = u * TAU;
  } };
}
sketch('li-droplet-litho--rev', tin, 1.27, 1.2, 0, 6);

// ---- a silicon wafer: thin, mirror bright, a grid of chips, one flat side it always lands on
function wafer() {
  const { G, R } = stage(), r = 0.8, half = 0.62, pts = []; for (let i = 0; i <= 64; i++) { const a = -PI / 2 + half + (TAU - 2 * half) * i / 64; pts.push([r * cos(a), r * sin(a)]); }
  const W = grp(R), T = grp(W); W.rotation.y = -0.2; add(T, extrude(pts, 0.07), '#8d97b8');
  const N = 192, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x * 0.965, y * 0.965) : sh.moveTo(x * 0.965, y * 0.965))); const geo = new THREE.ShapeGeometry(sh), P = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < P.count; i++) uv.setXY(i, 0.5 + P.getX(i) / (2 * r), 0.5 + P.getY(i) / (2 * r));
  add(T, geo, '#ffffff', 0, 0, 0.04).material = new THREE.MeshBasicMaterial({ map: tex });
  const CH = 0.205, chips = []; for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) { const q = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]]; if (q.every(([a, b]) => Math.hypot(a, b) * CH < r * 0.95 && b * CH > -r * cos(half) * 0.97)) chips.push([i, j]); }
  const paint = (th, slide) => { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#c3cce2'; g.fillRect(0, 0, N, N); g.translate(N / 2, N / 2); g.save(); g.rotate(th + 0.6); // the sheen stays with the light while the disc turns under it
    const a = g.createLinearGradient(-N * 0.7, 0, N * 0.7, 0), s = 0.5 + 0.22 * slide; [[-0.5, '#aab6d6'], [-0.27, '#dfe6f6'], [-0.2, '#ff9ccb'], [-0.12, '#ffd98a'], [-0.04, '#b9f5a8'], [0.04, '#86ecff'], [0.12, '#a9a2ff'], [0.2, '#eef2ff'], [0.27, '#ffffff'], [0.5, '#98a5c8']].forEach(([o, c]) => a.addColorStop(min(1, max(0, s + o)), c)); g.fillStyle = a; g.fillRect(-N, -N, N * 2, N * 2); g.restore();
    const px = N / (2 * r); g.strokeStyle = '#4b4f86'; g.lineWidth = 3.2; for (const [i, j] of chips) g.strokeRect(i * CH * px, -(j + 1) * CH * px, CH * px, CH * px); tex.needsUpdate = true; };
  const Fa = free(grp(W, 0, 0, 0.06)), eyes = [-1, 1].map((k) => eye(Fa, k * 0.19, 0.06, 0.02, 0.15)), mouth = ball(Fa, INK, 0.06, 0, -0.17, 0.03, 1.4, 0.7, 0.6);
  const dashes = [...Array(5)].map(() => free(bx(R, '#6b6fa8', 0.34, 0.02, 0.07, 0, 0.0, 0.3)));
  const height = (th) => -Math.min(...pts.map(([x, y]) => x * sin(th) + y * cos(th))), run = (u) => S(0.36, 0.74, u);
  return { G, tick(u) {
    const roll = run(u), th = -TAU * roll + 0.2 * sin(PI * S(0.25, 0.37, u)) - 0.13 * sin((u - 0.74) * TAU * 7) * env(u, 0.74, 0.75, 0.78, 0.9);
    const nap = 1 - env(u, 0.2, 0.26, 0.88, 0.95), clunk = bump(u, 0.725, 0.78), y = height(th);
    W.position.set(0, y, 0); T.rotation.z = th; paint(th, sin(u * TAU) * 0.9 + 0.8 * sin(roll * TAU * 2));
    Fa.position.y = -0.03 * clunk + 0.012 * sin(u * TAU * 4) * nap; Fa.rotation.z = -0.16 * sin(PI * roll) + 0.12 * sin(PI * S(0.25, 0.37, u));
    eyes.forEach((e) => { e.e.scale.set(1, max(0.1, (1 - 0.9 * nap) * blink(u, 6, 0.83)), 0.6); e.look(0.6 * (1 - nap), -0.3 * clunk); }); mouth.scale.set(1.4, 0.6 + 0.9 * sin(PI * roll) + 0.3 * nap * max(0, sin(u * TAU * 4)), 0.5);
    const span = TAU * r * 0.96, gap = span / 5; dashes.forEach((o, i) => { const x = (((i * gap - roll * span) % span) + span) % span - span / 2, k = S(0, 0.3, 1.32 - Math.abs(x)); o.position.x = x; o.visible = k > 0.05; o.scale.set(max(0.001, k), 1, 1); });
  } };
}
sketch('wafer-roller-litho--rev', wafer, 1.08, 0.78, 0, 6);

// ---- a bead on a thread draws a silicon crystal out of the melt: thin neck, sloping shoulder, straight shiny body
function puller() {
  const { G, R } = stage(), AMB = '#ffb22e', AMB2 = '#b36a12', POOL = '#ff8a3c', HOT = '#ffd25a', SEA = 0.2;
  rod(R, '#5a4a9a', [0, 0, 0], [0, 0.16, 0], 0.5, 0.66); const pool = own(ball(R, POOL, 0.57, 0, 0.15, 0, 1, 0.1, 1));
  rod(grp(R, 0, 2.5, 0), '#8f80d0', [-0.16, 0, 0], [0.16, 0, 0], 0.08); const thread = link(R, '#cbb8ff', 0.02);
  const B = grp(R); ball(B, AMB, 0.3, 0, 0, 0); ball(B, AMB2, 0.09, 0, 0.29, 0); const eyes = [-1, 1].map((k) => eye(B, k * 0.12, 0.03, 0.26, 0.105)); rod(B, '#dfe9f8', [0, -0.42, 0], [0, -0.25, 0], 0.045, 0.06);
  const steel = mirror('#ffffff', true), C = free(add(R, new THREE.BufferGeometry(), '#ffffff')); C.material = steel;
  // radius of the crystal at a distance t below the seed
  const PROF = [[0, 0.05], [0.16, 0.05], [0.21, 0.08], [0.36, 0.3], [0.42, 0.33], [3, 0.33]], rad = (t) => { let i = 0; while (i < PROF.length - 2 && t > PROF[i + 1][0]) i++; const [a, p] = PROF[i], [b, q] = PROF[i + 1]; return L(p, q, (t - a) / (b - a)); };
  const grow = (len) => { const P = PROF.map(([t]) => t).filter((t) => t < len); P.push(len); C.geometry.dispose(); C.geometry = new THREE.LatheGeometry(P.map((t) => new THREE.Vector2(rad(t), -t)).reverse(), 8); };
  const ring = free(torus(R, HOT, 0.4, 0.03, 0, 0.24, 0)); ring.rotation.x = PI / 2;
  const LOW = SEA + 0.4, HIGH = 2.05;
  return { G, tick(u) {
    const down = S(0.02, 0.13, u), up = S(0.18, 0.74, u), fall = S(0.82, 0.93, u) ** 1.6;
    const y = u < 0.16 ? L(HIGH, LOW, down) : L(LOW, HIGH, up) + 0.05 * bump(u, 0.82, 0.9), sway = 0.03 * sin(u * TAU * 3) * S(1, 2, y) * (1 - env(u, 0.13, 0.2, 0.84, 0.9));
    B.position.set(sway, y + 0.012 * sin(u * TAU * 5) * (1 - env(u, 0.1, 0.16, 0.85, 0.95)), 0); B.rotation.y = 0.2 * sin(u * TAU * 2); place(thread, [0, 2.5, 0], [sway, B.position.y + 0.34, 0]);
    // it hangs from the seed and always ends in the melt, until the seed lets go and it slides back and melts
    const top = u < 0.82 ? B.position.y - 0.4 : L(HIGH - 0.4, SEA - 0.1, fall), len = top - SEA + 0.03; C.visible = u > 0.16 && len > 0.035; if (C.visible) grow(len); C.position.set(u < 0.82 ? sway : 0, top, 0); C.rotation.y = u * TAU * 2;
    const t = S(0.86, 1, u); ring.visible = t > 0.02 && t < 0.9; hide(ring, 1.35 - 0.85 * t); tint(pool, POOL, HOT, max(bump(u, 0.84, 1), 0.25 + 0.25 * sin(u * TAU * 4)));
    eyes.forEach((e) => { e.e.scale.y = blink(u, 7, 0.4, 0.62, 0.97) * (1 - 0.35 * env(u, 0.26, 0.34, 0.66, 0.74)); e.look(0, -0.8); });
  } };
}
sketch('seed-spider-litho--rev', puller, 1.45, 1.27, 0, 7);

// ---- the wall slipper, seen faintly while it is inside the wall
function slipper() {
  const { G, R } = stage();
  const BLUE = '#a8e4ff', DEEP = '#5cb4ee', WALL = '#3d4a88', TRIM = '#7d8fe0';
  bx(R, WALL, 0.32, 1.5, 1.2, 0, 0.75, 0); bx(R, TRIM, 0.4, 0.09, 1.28, 0, 1.52, 0); bx(R, TRIM, 0.4, 0.08, 1.28, 0, 0.04, 0); for (const y of [0.42, 0.8, 1.18]) bx(R, TRIM, 0.34, 0.025, 1.22, 0, y, 0);
  const B = free(grp(R)); ball(B, BLUE, 0.39, 0, 0, 0); ball(B, '#ffffff', 0.07, -0.19, 0.21, 0.29);
  const tail = ball(B, DEEP, 0.15, -0.3, -0.26, -0.06, 1.2, 0.8, 0.9);
  const hands = [-1, 1].map((k) => ball(B, DEEP, 0.1, k * 0.36, -0.1, 0.12));
  const eyes = [-1, 1].map((k) => eye(B, k * 0.14, 0.06, 0.34, 0.115));
  const mouth = ball(B, INK, 0.06, 0, -0.14, 0.37, 1, 1, 0.5);
  // the same body drawn faintly over the wall, so it is seen while it is inside
  const ghost = grp(R); ghost.userData.detached = true; let order = 5; const veil = (o) => { o.material = new THREE.MeshBasicMaterial({ color: o.material.color.clone(), transparent: true, opacity: 0.5, depthTest: false, depthWrite: false }); o.renderOrder = order++; return o; };
  veil(ball(ghost, BLUE, 0.39, 0, 0, 0)); const gEyes = [-1, 1].map((k) => { const e = eye(ghost, k * 0.14, 0.06, 0.34, 0.115); e.e.children.forEach((o) => { veil(o); o.material.opacity = 0.75; }); return e; }); const gMouth = veil(ball(ghost, INK, 0.06, 0, -0.14, 0.37, 1, 1, 0.5));
  const HIT = 0.54; // centre when its face meets the wall
  // (time, x): two bumps, through, a lean, and it falls back through
  const WAY = [[0, -0.73], [0.06, -0.73], [0.12, -HIT], [0.18, -0.75], [0.21, -0.79], [0.27, -HIT], [0.33, -0.75], [0.36, -0.79], [0.42, -HIT], [0.465, -0.12], [0.51, 0.12], [0.56, HIT + 0.1], [0.6, 0.73], [0.7, 0.73], [0.76, HIT], [0.8, HIT], [0.845, 0.12], [0.89, -0.12], [0.94, -0.77], [1, -0.73]];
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
    ghost.visible = Math.abs(x) < 0.62; ghost.position.copy(B.position); ghost.rotation.copy(B.rotation); ghost.scale.copy(B.scale); gEyes.forEach((e, i) => { e.e.scale.copy(eyes[i].e.scale); e.q.position.copy(eyes[i].q.position); }); gMouth.scale.copy(mouth.scale);
    hands.forEach((h, i) => { h.position.y = -0.1 + 0.2 * wow + 0.03 * sin(u * TAU * 8 + i * 3); });
  } };
}
sketch('wall-ghost-bandgap--rev', slipper, 1.08, 0.8, 0, 7);

// ---- two step stools on a hot plate: the same low step, a near high step and a far one. The near one is within a marble's jump
function stools() {
  const { G, R } = stage(), COLD = '#4a5578', HOT = '#ff5a2a', MARB = '#fff06a', MR = 0.14, PL = 0.14, LO = 0.4;
  const plate = own(bx(R, COLD, 2.75, 0.14, 0.95, 0, 0.07, 0));
  const make = (c, c2, x, hi) => { const g = grp(R, x, PL, 0); // a low step on the left, a high step on the right, on four stubby legs
    for (const [a, z] of [[-0.42, 0.2], [-0.42, -0.2], [0.42, 0.2], [0.42, -0.2]]) rod(g, c2, [a, 0, z], [a, 0.2, z], 0.06);
    bx(g, c2, 0.5, LO - 0.24, 0.56, -0.27, 0.13 + LO / 2 - 0.05, 0); bx(g, c, 0.56, 0.08, 0.64, -0.27, LO - 0.04, 0); bx(g, c2, 0.5, hi - 0.24, 0.56, 0.25, 0.16 + (hi - 0.24) / 2, 0); bx(g, c, 0.58, 0.08, 0.64, 0.25, hi - 0.04, 0);
    return { g, x, hi }; };
  const near = make('#d99b62', '#96603a', -0.68, 0.86), far = make('#57d0c4', '#2b8d86', 0.68, 1.86);
  const ne = [-1, 1].map((k) => eye(near.g, 0.25 + k * 0.12, 0.6, 0.3, 0.115)), fe = [-1, 1].map((k) => eye(far.g, 0.25 + k * 0.12, 1.4, 0.3, 0.115));
  const a = free(ball(R, MARB, MR, 0, 0, 0)), b = free(ball(R, MARB, MR, 0, 0, 0));
  return { G, tick(u) {
    const hot = env(u, 0.1, 0.26, 0.76, 0.9), hop = (n, h) => { const t = (u - 0.2) * 6 * TAU / TAU; return t > 0 && t < n ? h * Math.abs(sin(PI * t)) : 0; };
    tint(plate, COLD, HOT, hot); const buzz = 0.012 * hot * sin(u * TAU * 40);
    // both marbles start to hop on their low step; at the third hop the near one clears its step
    const base = PL + LO + MR, lowx = -0.29;
    const A = (() => { if (u < 0.367) return [lowx, hop(1.01, 0.2)]; const j = S(0.367, 0.46, u), f = S(0.84, 0.94, u), roam = env(u, 0.47, 0.5, 0.78, 0.83), t = (u - 0.47) * 9; const up = near.hi - LO;
      return [L(L(lowx, 0.25, j), lowx, f) + 0.17 * roam * sin((u - 0.47) * TAU * 6), up * (j - f * f) + 0.34 * sin(PI * j) + 0.2 * sin(PI * f) + (t > 0 && t < 2.79 ? 0.16 * Math.abs(sin(PI * t)) * roam : 0)]; })();
    const t = (u - 0.2) * 6, B = [lowx, t > 0 && t < 4 ? (0.2 + 0.3 * S(0.8, 1.2, t)) * Math.abs(sin(PI * t)) : 0];
    a.position.set(near.x + A[0] + buzz, base + A[1], 0.05); b.position.set(far.x + B[0] + buzz, base + B[1], 0.05);
    for (const [E, s, M, q] of [[ne, near, A, 0.6], [fe, far, B, 1.4]]) { const dx = M[0] - 0.25, dy = LO + MR + M[1] - q, n = Math.hypot(dx, dy); E.forEach((e) => e.look(0.95 * dx / n, 0.95 * dy / n)); }
    const wow = env(u, 0.42, 0.47, 0.82, 0.9); ne.forEach((e) => { e.e.scale.set(1 + 0.22 * wow, (1 + 0.22 * wow) * blink(u, 6, 0.07, 0.97), 1); }); fe.forEach((e) => { e.e.scale.y = (1 - 0.35 * hot) * blink(u, 6, 0.12, 0.6, 0.93); });
    near.g.position.x = near.x + 0.02 * wow * sin(u * TAU * 24);
  } };
}
sketch('bg-wide-bandgap--rev', stools, 1.36, 1.05, 0, 6);

// ---- the phonon spring: it lies still and passes one squeeze from end to end and back
function coil() {
  const { G, R } = stage(), Q = grp(R); Q.rotation.y = 0.42; const N = 25, LEN = 2.6, d = LEN / (N - 1), r = 0.36, C = ['#ff6b8b', '#ffb14a', '#ffe45a', '#66dd88', '#5ab8ff', '#b98cff'];
  const rings = [...Array(N)].map((_, i) => { const o = free(add(Q, new THREE.TorusGeometry(r, 0.03, 6, 26), C[floor(i / N * 6)])); o.rotation.y = PI / 2; return o; });
  const E = free(grp(Q)); E.rotation.y = -0.42; const eyes = [-1, 1].map((k) => { rod(E, C[0], [k * 0.04, -0.17, 0], [k * 0.16, 0.1, 0], 0.05); return eye(E, k * 0.16, 0.17, 0.02, 0.155); });
  const xs = Array(N).fill(0);
  return { G, tick(u) {
    // the far end stands still; wherever the bunch is, the coils lie close, and the eye end has moved up by just that much
    const go = min(1, max(0, (u - 0.1) / 0.36)), ret = min(1, max(0, (u - 0.5) / 0.36)), mid = L(-6, N - 3, u < 0.48 ? go : 1 - ret), pull = 0.25 * bump(u, 0.0, 0.17);
    xs[N - 1] = LEN / 2; for (let i = N - 2; i >= 0; i--) { const q = (i + 0.5 - mid) / 5, k = Math.abs(q) < 1 ? cos(q * PI / 2) ** 2 : 0; xs[i] = xs[i + 1] - d * (1 - 0.86 * S(0, 0.5, k) + pull * max(0, 1 - i / 6)); }
    rings.forEach((o, i) => o.position.set(xs[i] - 0.05, r + 0.03, 0)); E.position.set(xs[0] - 0.05, 2 * r + 0.14, 0);
    const run = env(u, 0.14, 0.2, 0.76, 0.84), see = min(1, max(0, mid / N)); eyes.forEach((e) => { e.e.scale.set(1, blink(u, 6, 0.05, 0.92), 1); e.look(run * L(0.4, 1, see), run * L(-0.95, -0.2, see)); }); E.rotation.z = -0.16 * bump(u, 0.12, 0.26) + 0.16 * bump(u, 0.7, 0.86) + 0.03 * sin(u * TAU * 3);
  } };
}
sketch('coil-bandgap--rev', coil, 1.38, 0.52, 0, 6);

// a figure 1, centred on the group, h high
const one = (p, c, h, r) => { for (const [a, b] of [[[0.02 * h, -0.5 * h], [0.02 * h, 0.5 * h]], [[0.02 * h, 0.5 * h], [-0.24 * h, 0.24 * h]], [[-0.2 * h, -0.5 * h], [0.24 * h, -0.5 * h]]]) { free(rod(p, c, [...a, 0], [...b, 0], r, r)); for (const q of [a, b]) free(ball(p, c, r, ...q, 0)); } };
const heatWave = (p, c, k = 1) => { const g = free(grp(p)); tube(g, c, [0, 1, 2, 3, 4].map((j) => [(j % 2 ? 0.08 : -0.08) * k, (j * 0.12 - 0.24) * k, 0]), 0.042 * k); return g; };

// ---- it rubs the 1 off its slate, and the slate itself gives off the heat, for exactly as long as it rubs
function wiper() {
  const { G, R } = stage(), BODY = '#5a6fc0', DEEP = '#38488a', SLATE = '#10132a', FRAME = '#b9a27a', MARK = '#8ff5ff', WARM = '#ff8a3c', SX = 0.5, SY = 0.72;
  const B = grp(R, -0.55, 0.62, 0); ball(B, BODY, 0.5, 0, 0, 0, 1, 1.04, 0.85); ball(B, DEEP, 0.1, 0, 0.53, 0, 0.8, 1.2, 0.8); for (const k of [-1, 1]) ball(B, DEEP, 0.14, k * 0.2, -0.52, 0.06, 1.3, 0.7, 1.2);
  const eyes = [-1, 1].map((k) => eye(B, 0.08 + k * 0.17, 0.17, 0.38, 0.13));
  const sl = free(grp(R, SX, SY, 0.1)); bx(sl, FRAME, 0.92, 0.92, 0.08, 0, 0, 0); const sides = [0, PI].map((a) => { const g = grp(sl); g.rotation.x = a; const back = own(bx(g, SLATE, 0.78, 0.78, 0.04, 0, 0, 0.03)); const mk = grp(g, 0, 0, 0.09); one(mk, MARK, 0.5, 0.062); const mat = m(MARK).clone(); mk.traverse((o) => { if (o.isMesh) o.material = mat; }); return { mk, mat, back }; });
  // a school board: it hangs between two posts and can be turned over
  for (const k of [-1, 1]) { rod(R, '#8a6f45', [SX + k * 0.52, 0.03, 0.1], [SX + k * 0.52, 0.84, 0.1], 0.045); rod(R, '#8a6f45', [SX + k * 0.52, 0.04, -0.12], [SX + k * 0.52, 0.04, 0.34], 0.05); }
  const arm = link(B, DEEP, 0.085), fist = free(ball(B, BODY, 0.125, 0, 0, 0)), other = [link(B, DEEP, 0.085), free(ball(B, BODY, 0.115, 0, 0, 0))];
  const er = free(grp(R)); bx(er, '#ff8fb4', 0.36, 0.2, 0.16, 0, 0, 0); bx(er, '#f4f6ff', 0.36, 0.08, 0.17, 0, -0.12, 0);
  const waves = [-1, 0, 1].map((k) => heatWave(R, k ? WARM : '#ffd25a'));
  return { G, tick(u) {
    const reach = env(u, 0.1, 0.18, 0.6, 0.68), rub = env(u, 0.18, 0.22, 0.54, 0.58), sw = sin((u - 0.18) * TAU * 9);
    const px = L(-0.1, SX + 0.24 * sw * rub, reach), py = L(0.5, SY + L(0.24, -0.2, S(0.2, 0.55, u)), reach), pz = L(0.6, 0.32, reach);
    B.rotation.z = -0.1 * reach + 0.03 * sw * rub; B.position.y = 0.62 + 0.012 * sin(u * TAU * 4) * (1 - reach);
    er.position.set(px, py, pz); er.rotation.z = -0.15 + 0.12 * sw * rub; B.updateMatrix(); const loc = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(B.matrix.clone().invert()).toArray(), h = loc(px - 0.12, py - 0.02, pz + 0.1); fist.position.set(...h); place(arm, [0.36, -0.12, 0.24], h);
    // the 1 goes, and where it was stays warm for a moment
    const f = sides[0], out = S(0.24, 0.52, u); f.mat.color.set(MARK).lerp(new THREE.Color('#ff7a2c'), S(0.2, 0.34, u)); if (u > 0.4) f.mat.color.lerp(new THREE.Color(SLATE), S(0.4, 0.66, u)); f.mk.visible = u < 0.655;
    f.back.material.color.set(SLATE).lerp(new THREE.Color('#6a2a1a'), S(0.2, 0.34, u) * (1 - S(0.52, 0.66, u))); void out;
    waves.forEach((g, i) => { const t = (u * 8 + i / 3) % 1, on = env(u, 0.21, 0.26, 0.54, 0.62); g.position.set(SX + (i - 1) * 0.3 + 0.02 * sin(u * TAU * 8 + i), 1.4 + 0.26 * t, 0.1); const k = on * S(0, 0.25, t) * (1 - S(0.7, 1, t)); g.visible = k > 0.05; hide(g, k * 1.15); });
    // it turns the slate over: a fresh 1 on the other side
    const turn = S(0.76, 0.92, u); sl.rotation.x = PI * turn; const push = env(u, 0.7, 0.77, 0.84, 0.92), o = loc(L(-0.2, 0.22, push), L(0.3, 1.08 - 0.3 * turn, push), L(0.42, 0.34 + 0.2 * turn, push)); other[1].position.set(...o); place(other[0], [0.32, -0.08, 0.3], o);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.06, 0.68, 0.95); e.look(0.9, reach * (-0.1 + 0.2 * sw * rub) - 0.1); });
  } };
}
sketch('slate-puff-landauer--rev', wiper, 1.3, 0.95, 0, 6);

// ---- a marble in two dips: wherever it hops, the cradle tips it into 0, and that is what warms it
function dips() {
  const { G, R } = stage(), SAD = '#5566b8', LIP = '#a9b8ff', GL = '#d8f4ff', RB = 0.27, W = 0.56, RR = 2.2, FL = 0.5;
  const curve = (x, h) => { const a = Math.abs(x); return FL + (a < W ? h * cos(a / W * PI / 2) ** 2 : 1.7 * (a - W) ** 2); };
  const Q = grp(R, 0, RR, 0), T = grp(Q, 0, -RR, 0), body = add(T, new THREE.BufferGeometry(), SAD), lip = add(T, new THREE.BufferGeometry(), LIP);
  const XS = [...Array(45)].map((_, i) => -1.06 + i * 2.12 / 44), under = XS.map((x) => [x, RR - Math.sqrt(RR * RR - x * x)]); let last = -1;
  const shape = (h) => { if (Math.abs(h - last) < 1e-4) return; last = h; const top = XS.map((x) => [x, curve(x, h)]); reshape(body, [...under, ...top.slice().reverse()], 0.6); reshape(lip, [...top.map(([x, y]) => [x, y - 0.055]), ...top.slice().reverse().map(([x, y]) => [x, y + 0.012])], 0.66); };
  // height of the ball's middle where it just touches the dip
  const rest = (x, h) => { let y = 0; for (let k = -12; k <= 12; k++) { const o = k / 12 * RB * 0.98; y = max(y, curve(x + o, h) + Math.sqrt(RB * RB - o * o)); } return y + 0.012; };
  const B = free(grp(T)), skin = own(ball(B, GL, RB, 0, 0, 0)); ball(B, '#ffffff', 0.06, -0.15, 0.15, 0.17); const E = eye(B, 0.02, 0.02, 0.2, 0.135);
  const zero = free(own(torus(T, PALE, 0.105, 0.04, -W, 0.26, 0.34))); one(grp(T, W, 0.26, 0.34), PALE, 0.34, 0.04);
  const waves = [-1, 0, 1].map((k) => heatWave(R, k ? '#ff8a3c' : '#ffd25a', 0.95));
  return { G, tick(u) {
    // twice over: it hops, into 1 the first time and into 0 the second; the hump sinks, the cradle tips left, and it ends in 0
    const n = u < 0.5 ? 0 : 1, v = u * 2 - n, hop = S(0.04, 0.24, v), tip = env(v, 0.32, 0.44, 0.6, 0.74), sink = env(v, 0.3, 0.4, 0.58, 0.68), H = 0.24 * (1 - 0.85 * sink), start = n ? -W : W;
    shape(H); Q.rotation.z = 0.3 * tip; const lean = -W - 0.08 * tip, x = v < 0.3 ? L(-W, start, hop) : L(start, lean, n ? S(0.34, 0.46, v) : S(0.36, 0.56, v)) + (n ? 0 : 0.05 * bump(v, 0.55, 0.64));
    const air = sin(PI * hop), sq = bump(v, 0, 0.07) + bump(v, 0.22, 0.3);
    B.position.set(x, rest(x, H) + (hop > 0 && hop < 1 ? (n ? 0.5 : 0.42) * air : 0), 0.02); B.rotation.z = -0.3 * tip; B.scale.set(1 + 0.08 * sq, 1 - 0.1 * sq + 0.01 * sin(u * TAU * 8), 1);
    const warm = env(v, 0.44, 0.6, 0.86, 0.99); tint(skin, GL, '#ff9a55', warm); const won = env(v, 0.54, 0.6, 0.9, 0.99); zero.material.color.set(PALE).lerp(new THREE.Color('#ffd23a'), won); const z = 1 + 0.3 * bump(v, 0.54, 0.68); zero.scale.set(z, 1.4 * z, 1);
    E.e.scale.y = blink(u, 7, 0.14, 0.4, 0.64, 0.92); E.look(v < 0.26 ? (n ? 0 : 0.9) : -0.9 * tip, v < 0.26 ? 0.4 * cos(PI * hop) : -0.2);
    waves.forEach((g, i) => { const t = min(1, max(0, (v - 0.56 - 0.03 * Math.abs(i - 1)) / 0.38)); g.position.set(-W + (i - 1) * 0.28 + 0.02 * sin(u * TAU * 8 + i), 1.38 + 0.24 * t, 0.1); const k = S(0, 0.22, t) * (1 - S(0.72, 1, t)); g.visible = k > 0.05; hide(g, k); });
  } };
}
sketch('la-tweezer-landauer--rev', dips, 1.32, 0.95, 0, 7);

// ---- the noise jelly: the warmer it gets, the more it shakes, one step at a time
function jelly() {
  const { G, R } = stage(), c = '#8fd8ff', c2 = '#c7a6ff', fire = free(grp(R, -1.2, 0, 0));
  for (const [yaw, y] of [[0.5, 0.09], [-0.6, 0.17], [1.7, 0.11]]) rod(fire, '#8a5a34', [-0.4 * cos(yaw), y, -0.4 * sin(yaw)], [0.4 * cos(yaw), y, 0.4 * sin(yaw)], 0.09);
  const flames = [['#ff5a2a', 0, 0, 0.3, 1.1], ['#ff8a2a', -0.2, 0.08, 0.18, 0.75], ['#ff8a2a', 0.2, 0.05, 0.18, 0.82], ['#ffd23a', 0.02, 0.24, 0.17, 0.6]].map(([col, x, z, r, h], i) => { const f = grp(fire, x, 0.18, z); add(f, new THREE.ConeGeometry(r, h, 10), col, 0, h / 2 + r * 0.35, 0); ball(f, col, r, 0, r * 0.45, 0, 1, 0.8, 1); return { f, i }; });
  const J = free(grp(R)), bell = grp(J); add(bell, new THREE.SphereGeometry(0.46, 20, 12, 0, TAU, 0, PI * 0.55), c); ball(bell, c2, 0.44, 0, -0.05, 0, 1, 0.24, 1);
  const eyes = [-1, 1].map((k) => { const e = eye(bell, -0.02 + k * 0.16, 0.14, 0.37, 0.125), lid = add(e.e, new THREE.SphereGeometry(0.137, 14, 8, 0, TAU, 0, PI * 0.42), '#6fc0ee'); lid.rotation.x = 0.35; return { ...e, lid }; }); tube(bell, INK, [[-0.11, 0.0, 0.44], [-0.02, -0.045, 0.46], [0.07, 0.0, 0.44]], 0.02);
  const arms = [...Array(6)].map((_, i) => { const a = i / 6 * TAU + 0.3; return { a, i, s: [...Array(6)].map((_, j) => limb(J, i % 2 ? c : c2, 0.06 * (1 - j / 9), 0.06 * (1 - (j + 1) / 9))) }; });
  // tremble marks: one pair when it is warm, a second when it is hot
  const marks = [-1, 1].flatMap((s) => [0, 1].map((n) => { const g = free(grp(R)), o = add(g, new THREE.TorusGeometry(0.6 + n * 0.17, 0.034, 6, 14, 0.8), PALE); o.rotation.z = (s < 0 ? PI : 0) - 0.4; return { g, s, n }; }));
  const STEPS = [[0.16, 0.24], [0.33, 0.41]], BACK = [[0.6, 0.68], [0.78, 0.86]];
  return { G, tick(u) {
    const near = (STEPS.reduce((a, [p, q]) => a + S(p, q, u), 0) - BACK.reduce((a, [p, q]) => a + S(p, q, u), 0)) / 2; // 0 cool, 0.5 warm, 1 hot
    const amp = 0.075 * near ** 1.5, jx = amp * sin(u * TAU * 63), jy = 0.6 * amp * sin(u * TAU * 49 + 1), pl = sin(u * TAU * 4);
    J.position.set(L(0.98, 0.04, near) + jx, 1.08 + 0.05 * sin(u * TAU * 4 - 1) + jy, 0); J.rotation.z = 2.2 * amp * sin(u * TAU * 41);
    bell.scale.set(1 - 0.05 * pl, 1 + 0.07 * pl, 1 - 0.05 * pl);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 7, 0.08, 0.5, 0.93); e.look(-0.75, -0.25); });
    arms.forEach((t) => { let prev = [0.27 * cos(t.a), -0.09, 0.27 * sin(t.a)]; t.s.forEach((seg, j) => { const k = j + 1, w = 0.014 * k * sin(u * TAU * 4 - k * 0.6 + t.i) * (1 - near) + amp * 0.8 * (k % 2 ? 1 : -1) * sin(u * TAU * 53 + t.i), q = [(0.27 + 0.01 * k) * cos(t.a) + w, -0.09 - k * 0.125, (0.27 + 0.01 * k) * sin(t.a)]; seg(prev, q); prev = q; }); });
    flames.forEach(({ f, i }) => { f.scale.set(1, 1 + 0.12 * sin(u * TAU * 11 + i * 1.9) + 0.06 * sin(u * TAU * 19 + i), 1); f.rotation.z = 0.08 * sin(u * TAU * 7 + i * 2.6); });
    marks.forEach(({ g, s, n }) => { const k = S(0.3 + 0.45 * n, 0.5 + 0.45 * n, near); g.position.set(J.position.x - jx, J.position.y - 0.1, 0); g.position.x += s * 0.03 * sin(u * TAU * 21 + n); g.visible = k > 0.2; hide(g, k); });
  } };
}
sketch('jellyfish-landauer--rev', jelly, 1.38, 0.95, 0, 7);

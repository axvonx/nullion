// Quick versions: each keeps one beat of the story.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { pop, show } from '../lib/signs.js';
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
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const len = max(0.02, d.length()); o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); }; }
const mirror = (() => { let t; return (c = '#ffffff', flat = false) => { if (!t) { const k = document.createElement('canvas'); k.width = k.height = 128; const g = k.getContext('2d'), a = g.createLinearGradient(20, 0, 40, 128); [[0, '#ffffff'], [0.3, '#dfe9f8'], [0.46, '#a9b8d4'], [0.52, '#39415f'], [0.64, '#566188'], [0.74, '#aab8d6'], [1, '#6f7ca3']].forEach(([s, q]) => a.addColorStop(s, q)); g.fillStyle = a; g.fillRect(0, 0, 128, 128); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(42, 34, 15, 9, -0.6, 0, TAU); g.fill(); t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; } return new THREE.MeshMatcapMaterial({ matcap: t, color: c, flatShading: flat, side: THREE.DoubleSide }); }; })();

// ---- a wafer that would like to roll: it tips over its corner either way and clunks back onto the flat edge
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
  // half a loop: heave up over the corner, hang there, fall back, clunk
  const MAX = 0.74, heave = (h) => MAX * (h < 0.62 ? S(0.04, 0.46, h) * (1 - S(0.5, 0.62, h) ** 1.7) : 0), jolt = (h) => -0.085 * sin(PI * S(0.62, 0.78, h)) + 0.035 * sin(PI * S(0.78, 0.9, h));
  return { G, tick(u) {
    const s = u < 0.5 ? 1 : -1, h = (u * 2) % 1, up = heave(h), a = up + jolt(h), th = -s * a, A = Math.abs(a), sg = Math.sign(th) || 1;
    // it turns about its corner until the round part takes over, then really rolls
    const t = min(A, half), x = -sg * (r * sin(half) - r * sin(half - t) + r * max(0, A - half)), y = A <= half ? r * cos(half - A) : r;
    W.position.set(x, y, 0); T.rotation.z = th; paint(th, 0.9 * sin(u * TAU));
    const clunk = bump(h, 0.59, 0.76); Fa.rotation.z = th * 0.45; Fa.position.y = -0.05 * clunk;
    eyes.forEach((e) => { e.e.scale.set(1 + 0.12 * up, (1 + 0.16 * up) * (1 - 0.75 * clunk), 0.6); e.look(0.75 * s * up, 0.35 * up - 0.5 * clunk); }); mouth.scale.set(1.4 - 0.3 * up, 0.6 + 0.9 * up, 0.5);
  } };
}
sketch('wafer-roller-litho--quick', wafer, 1.17, 0.8, 0, 3.2);

// ---- a bead draws a silicon crystal up out of the melt, dunks it, and draws it again; the two are never apart
function puller() {
  const { G, R } = stage(), AMB = '#ffb22e', AMB2 = '#b36a12', POOL = '#ff7a2c', HOT = '#ffd25a', SEA = 0.2;
  rod(R, '#5a4a9a', [0, 0, 0], [0, 0.16, 0], 0.5, 0.66); const pool = own(ball(R, POOL, 0.57, 0, 0.15, 0, 1, 0.1, 1));
  rod(grp(R, 0, 2.5, 0), '#8f80d0', [-0.16, 0, 0], [0.16, 0, 0], 0.08); const thread = link(R, '#cbb8ff', 0.025);
  const B = grp(R); ball(B, AMB, 0.32, 0, 0, 0); ball(B, AMB2, 0.09, 0, 0.31, 0); const eyes = [-1, 1].map((k) => eye(B, k * 0.13, 0.03, 0.27, 0.125)), mouth = ball(B, INK, 0.05, 0, -0.15, 0.275, 1.3, 0.7, 0.5); rod(B, '#dfe9f8', [0, -0.42, 0], [0, -0.25, 0], 0.045, 0.06);
  const steel = mirror('#ffffff', true), C = free(add(R, new THREE.BufferGeometry(), '#ffffff')); C.material = steel;
  const PROF = [[0, 0.05], [0.1, 0.05], [0.14, 0.09], [0.26, 0.31], [0.32, 0.34], [3, 0.34]], rad = (t) => { let i = 0; while (i < PROF.length - 2 && t > PROF[i + 1][0]) i++; const [a, p] = PROF[i], [b, q] = PROF[i + 1]; return L(p, q, (t - a) / (b - a)); };
  const grow = (len) => { const P = PROF.map(([t]) => t).filter((t) => t < len); P.push(len); C.geometry.dispose(); C.geometry = new THREE.LatheGeometry(P.map((t) => new THREE.Vector2(rad(t), -t)).reverse(), 8); };
  const rings = [0, 1].map(() => { const o = free(torus(R, HOT, 0.4, 0.028, 0, 0.23, 0)); o.rotation.x = PI / 2; return o; });
  const LOW = SEA + 0.78, HIGH = 1.95;
  return { G, tick(u) {
    const up = L(S(0.0, 0.72, u), min(1, u / 0.72), 0.45), y = u < 0.72 ? L(LOW, HIGH, up) : L(HIGH, LOW, S(0.75, 0.93, u) ** 1.35), work = env(u, 0.02, 0.1, 0.64, 0.74), dunk = env(u, 0.75, 0.8, 0.9, 0.98);
    B.position.set(0.012 * work * sin(u * TAU * 16), y, 0); B.scale.set(1 - 0.04 * work + 0.05 * dunk, 1 + 0.06 * work - 0.05 * dunk, 1 - 0.04 * work + 0.05 * dunk); place(thread, [0, 2.5, 0], [B.position.x, y + 0.34, 0]);
    const top = y - 0.4, len = top - SEA + 0.03; grow(len); C.position.set(B.position.x, top, 0); C.rotation.y = u * TAU / 2;
    rings.forEach((o, i) => { const t = S(0.8 + i * 0.05, 0.95 + i * 0.05, u); o.visible = t > 0.02 && t < 0.98; hide(o, 0.92 + 0.42 * t); o.position.y = 0.23 - 0.12 * S(0.55, 1, t); }); tint(pool, POOL, HOT, bump(u, 0.8, 1));
    eyes.forEach((e) => { e.e.scale.y = (1 - 0.42 * work + 0.15 * dunk) * blink(u, 3.4, 0.735); e.look(0, -0.8); }); mouth.scale.set(1.3 + 0.5 * work - 0.4 * dunk, 0.6 - 0.2 * work + 1 * dunk, 0.5);
  } };
}
sketch('seed-spider-litho--quick', puller, 1.42, 1.27, 0, 3.4);

// ---- two fireflies over a belt of printed plates: under the yellow lamp the print stays, under the blue one it washes out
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
function fireflies() {
  const { G, R: Q0 } = stage(), BLUEP = '#4a3f8c', X = [-0.8, 0.8], GAP = 1.6, TOP = 0.5, END = 1.42, R = grp(Q0, 0, 0.12, 0), T = grp(R, 0, TOP, 0); T.rotation.x = 0.5; // the belt leans toward us, so the prints show
  bx(T, '#39415f', END * 2, 0.26, 1.08, 0, -0.155, 0); for (const s of [-1, 1]) { const o = add(T, new THREE.CylinderGeometry(0.13, 0.13, 1.08, 14), '#566079', s * END, -0.155, 0); o.rotation.x = PI / 2; for (const z of [-0.3, 0.3]) rod(R, '#566079', [s * 1.05, -0.12, z], [s * 1.05, TOP - 0.2 - z * 0.55, z], 0.06); }
  const studs = [...Array(8)].map(() => free(bx(T, '#6f7ba0', 0.1, 0.08, 0.02, 0, -0.155, 0.55)));
  const mint = new THREE.Color('#7dffd0'), base = new THREE.Color(BLUEP);
  const plates = [0, 1, 2].map(() => { const P = free(grp(T)), Q = grp(P); bx(Q, BLUEP, 1.12, 0.07, 1.0, 0, 0, 0); const ink = m('#7dffd0').clone();
    const bits = [[-0.36, 0, 0.16, 0.72], [0.02, -0.28, 0.38, 0.16], [0.02, 0.28, 0.38, 0.16], [0.4, 0, 0.16, 0.72], [0.02, 0, 0.2, 0.18]].map(([x, z, w, d]) => { const o = bx(Q, '#7dffd0', w, 0.02, d, x, 0.045, z); o.material = ink; return o; }); return { P, Q, ink, bits }; });
  const bugs = [lampBug(R, '#ffd21f', '#fff6a8', '#2f2838', '#8a4a5e', false), lampBug(R, '#2f7cff', '#cdefff', '#2f2838', '#5a4fa0', false)];
  const cones = [cone(R, '#ffe270', X[0], TOP - 0.02), cone(R, '#5f9cff', X[1], TOP - 0.02)];
  return { G, tick(u) {
    // one plate further along each loop: it stops under a lamp, then moves on
    const step = S(0.0, 0.42, u);
    plates.forEach((p, i) => { const x = X[0] - GAP + (i + step) * GAP, a = max(-1.5, x - 0.56), b = min(1.5, x + 0.56), k = (b - a) / 1.12; p.P.visible = k > 0.03; p.P.position.set((a + b) / 2, 0.035, 0); p.P.scale.set(max(0.001, k), 1, 1); // it slips on and off over the rollers
      // washed out while it waits under blue
      const w = i === 1 ? S(0.42, 0.72, u) : i === 2 ? 1 : 0; p.ink.color.copy(mint).lerp(base, w); p.bits.forEach((o) => { o.visible = w < 0.97; }); });
    studs.forEach((o, i) => { const w = 0.36, x = -1.26 + ((i + step * 2) % 7) * w; o.position.x = x; o.visible = i < 7; });
    bugs.forEach((bug, i) => { const a = 0.3, p = [X[i] + 0.24, 1.88 + 0.045 * sin(u * TAU * 2 + i * 2), 0.05]; bug(u, p, a, 0, null, blinkAt(u, 0.2 + 0.5 * i)); const s = [p[0] - 0.42 * cos(a) + 0.1 * sin(a), p[1] - 0.37 * sin(a) - 0.26, 0.05]; cones[i](s, 1); });
  } };
}
sketch('firefly-litho--quick', fireflies, 1.55, 1.27, 0, 3.6);

// ---- four glass balls, big to small, always lit red to blue; a flash runs up the stack
function stack() {
  const { G, R } = stage();
  const SPEC = [[0.52, '#c02c3a', '#ff5a48'], [0.41, '#d2841e', '#ffc23a'], [0.33, '#2a9a46', '#5cff74'], [0.27, '#2a50c0', '#5aa8ff']];
  const balls = SPEC.map(([r, c, lit]) => { const g = free(grp(R)), skin = own(ball(g, c, r, 0, 0, 0)); ball(g, '#ffffff', r * 0.17, -r * 0.45, r * 0.45, r * 0.75); return { r, c, lit, g, skin }; });
  const E = free(grp(R)), eyes = [-1, 1].map((k) => eye(E, k * 0.11, 0, 0, 0.11));
  return { G, tick(u) {
    let under = 0; const q = balls.map((_, i) => { const a = 0.06 + i * 0.17; return bump(u, a, a + 0.3); });
    balls.forEach((b, i) => { const s = 1 + 0.17 * q[i], cy = under + b.r * s - (i ? 0.03 : 0); b.g.position.set(0.05 * i * sin(u * TAU - i * 0.9), cy, 0); b.g.scale.setScalar(s); tint(b.skin, b.c, b.lit, q[i]); under = cy + b.r * s; });
    const t = balls[3].g; E.position.set(t.position.x, t.position.y + 0.06, 0.24 * t.scale.x); E.scale.setScalar(t.scale.x);
    const down = 1 - S(0.4, 0.6, u) + S(0.86, 1, u); eyes.forEach((e) => { e.e.scale.y = blink(u, 2.6, 0.95); e.look(0, 0.45 - 1.15 * down); });
  } };
}
sketch('bg-dots-bandgap--quick', stack, 1.7, 1.52, 0, 2.6);

// ---- two step stools over the same flames; the marble clears the low step on every hop and never the high one
function stools() {
  const { G, R } = stage(), MARB = '#fff06a', MR = 0.15, PL = 0.12, LEG = 0.3, LO = 0.56;
  bx(R, '#3c4460', 2.75, 0.12, 0.95, 0, 0.06, 0);
  const make = (c, c2, x, hi) => { const g = grp(R, x, PL, 0);
    for (const a of [-0.48, 0.46]) for (const z of [0.24, -0.24]) rod(g, c2, [a, 0, z], [a, LEG + 0.02, z], 0.055);
    bx(g, c2, 0.54, LO - LEG - 0.08, 0.56, -0.27, (LO - 0.08 + LEG) / 2, 0); bx(g, c, 0.58, 0.08, 0.64, -0.27, LO - 0.04, 0); bx(g, c2, 0.5, hi - LEG - 0.08, 0.56, 0.25, (hi - 0.08 + LEG) / 2, 0); bx(g, c, 0.58, 0.08, 0.64, 0.25, hi - 0.04, 0); return g; };
  const NH = 0.98, FH = 2.0, near = make('#d99b62', '#96603a', -0.68, NH), far = make('#57d0c4', '#2b8d86', 0.68, FH);
  const ne = [-1, 1].map((k) => eye(near, 0.29 + k * 0.125, 0.64, 0.33, 0.12)), fe = [-1, 1].map((k) => eye(far, 0.25 + k * 0.125, 1.5, 0.3, 0.125)), smile = tube(far, INK, [[0.15, 1.27, 0.29], [0.25, 1.22, 0.3], [0.35, 1.27, 0.29]], 0.022), oh = ball(near, INK, 0.05, 0.29, 0.45, 0.285, 1, 1, 0.5);
  const flames = [-0.68, 0.68].flatMap((x) => [-0.3, 0, 0.3].map((d, i) => { const f = free(grp(R, x + d, PL, 0.1)); add(f, new THREE.ConeGeometry(0.105, 0.26, 10), '#ff6a1f', 0, 0.13, 0); add(f, new THREE.ConeGeometry(0.06, 0.15, 8), '#ffe14a', 0, 0.075, 0.07); return { f, i }; }));
  const a = free(ball(R, MARB, MR, 0, 0, 0)), b = free(ball(R, MARB, MR, 0, 0, 0));
  return { G, tick(u) {
    const base = PL + LO + MR, low = -0.29, up = NH - LO;
    // both leap together with the same push; one lands upstairs, then comes down for the next go
    const j = S(0.06, 0.3, u), f = S(0.72, 0.92, u), hop = bump(u, 0.32, 0.5) * 0.18, A = [L(L(low, 0.25, j), low, f), up * (j - f) + 0.42 * sin(PI * j) + 0.2 * sin(PI * f) + hop];
    const t = (u - 0.06) / 0.4, t2 = (u - 0.48) / 0.22, B = [low, t > 0 && t < 1 ? 3 * t * (1 - t) : t2 > 0 && t2 < 1 ? 0.9 * t2 * (1 - t2) : 0];
    const sq = 1 - 0.18 * (bump(u, 0.96, 1) + bump(u, 0, 0.06)); a.scale.y = b.scale.y = sq; a.position.set(-0.68 + A[0], base + A[1] - MR * (1 - sq), 0.02); b.position.set(0.68 + B[0], base + B[1] - MR * (1 - sq), 0.02);
    flames.forEach(({ f, i }) => { f.scale.set(1, 0.85 + 0.2 * sin(u * TAU * (4 + i) + i * 2), 1); });
    for (const [E, M, q] of [[ne, A, 0.62], [fe, B, 1.5]]) { const dx = M[0] - 0.25, dy = LO + MR + M[1] - q, n = Math.hypot(dx, dy); E.forEach((e) => e.look(0.95 * dx / n, 0.95 * dy / n)); }
    const wow = env(u, 0.18, 0.28, 0.74, 0.86); ne.forEach((e) => e.e.scale.set(1 + 0.18 * wow, 1 + 0.18 * wow, 1)); oh.scale.set(0.9 + 0.5 * wow, 0.5 + 1.1 * wow, 0.5); fe.forEach((e) => { e.e.scale.y = 0.72 * blink(u, 2.4, 0.86); });
    near.rotation.z = 0;
  } };
}
sketch('bg-wide-bandgap--quick', stools, 1.36, 1.08, 0, 2.4);

// ---- four hands, four beads held; the fifth has no hand and keeps hopping off
function spare() {
  const { G, R } = stage(), BLUE = '#4f8df0', DEEP = '#2c4f9e', PALEB = '#cfeaff', GOLD = '#ffe14a', BR = 0.145;
  const B = grp(R), body = grp(B, 0, 0.62, 0); ball(body, BLUE, 0.42, 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(body, k * 0.15, 0.08, 0.36, 0.13)), mouth = ball(body, INK, 0.05, 0, -0.14, 0.4, 1.2, 0.7, 0.5);
  const arms = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => { const g = grp(body, sx * 0.33, sy * 0.15, 0.02), tx = sx * 0.17, ty = sy * 0.07; rod(g, DEEP, [0, 0, 0], [tx, ty, 0.04], 0.055); ball(g, PALEB, 0.11, tx, ty, 0.03); ball(g, GOLD, BR, tx + sx * 0.14, ty + sy * 0.05, 0.05); return { g, sx, sy }; });
  const feet = [-1, 1].map((k) => ({ k, a: link(B, DEEP, 0.06), f: ball(B, DEEP, 0.12, k * 0.18, 0.072, 0.03, 1.2, 0.6, 1.2) }));
  const bead = free(ball(R, GOLD, BR, 0, 0, 0)); ball(bead, '#ffffff', 0.04, -0.05, 0.06, 0.11);
  return { G, tick(u) {
    const s = u < 0.5 ? 1 : -1, h = (u * 2) % 1, off = env(h, 0.1, 0.25, 0.7, 0.88), land = bump(h, 0.9, 1) + bump(h, 0, 0.1), by = 0.62 - 0.05 * land, lean = -0.13 * s * off;
    body.position.y = by; body.rotation.z = lean; feet.forEach((f) => place(f.a, [f.k * 0.17, by - 0.34, 0], [f.k * 0.18, 0.08, 0.02]));
    // off the head, out past the hands, one bounce on the floor, back up
    const top = by + 0.42 + BR - 0.01, FAR = 1.22, a = min(1, max(0, (h - 0.06) / 0.42)), b = min(1, max(0, (h - 0.48) / 0.46));
    const x = h < 0.48 ? FAR * a : FAR * (1 - b), y = h < 0.48 ? L(top, BR, a) + 3.8 * a * (1 - a) : L(BR, top, b) + 3.8 * b * (1 - b);
    bead.position.set(s * x, y, 0.05); bead.rotation.z = -s * x * 5; const sq = 1 - 0.25 * bump(h, 0.44, 0.52); bead.scale.set(1, sq, 1); bead.position.y -= BR * (1 - sq);
    arms.forEach((q, i) => { q.g.rotation.z = 0.05 * sin(u * TAU * 2 + i * 1.6) + (q.sx === s ? 0.16 * s * off : 0); });
    const dx = s * x, dy = y - by - 0.08, n = Math.hypot(dx, dy); eyes.forEach((e) => { e.e.scale.set(1 + 0.16 * off, 1 + 0.16 * off, 1); e.look(0.95 * dx / n, 0.95 * dy / n); }); mouth.scale.set(1.2, 0.5 + 1 * off, 0.5);
  } };
}
sketch('spare-bead-bandgap--quick', spare, 1.13, 0.9, 0, 3);

// ---- a black ball in a skin of number tiles: it eats a 1, and a gold 1 tile turns up on its skin
const digit = (() => { const memo = {}; return (d, ink) => memo[d + ink] ??= (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const g = k.getContext('2d'); g.strokeStyle = ink; g.lineWidth = 11; g.lineJoin = g.lineCap = 'round'; g.beginPath(); if (d) { g.moveTo(20, 20); g.lineTo(34, 9); g.lineTo(34, 54); g.moveTo(20, 54); g.lineTo(48, 54); } else g.ellipse(32, 32, 14, 22, 0, 0, TAU); g.stroke(); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.4 }); })(); })();
const one = (p, c, h, r) => { for (const [a, b] of [[[0.02 * h, -0.5 * h], [0.02 * h, 0.5 * h]], [[0.02 * h, 0.5 * h], [-0.24 * h, 0.24 * h]], [[-0.2 * h, -0.5 * h], [0.24 * h, -0.5 * h]]]) { free(rod(p, c, [...a, 0], [...b, 0], r, r)); for (const q of [a, b]) free(ball(p, c, r, ...q, 0)); } };
function hoard() {
  const { G, R } = stage(), TILE = '#31498c', EDGE = '#66d9ff', GOLD = '#ffd23a', RAD = 0.8, V = new THREE.Vector3(), M4 = new THREE.Matrix4(), O = new THREE.Vector3();
  const B = grp(R), K = grp(B); K.rotation.x = -0.2; ball(K, '#05060f', RAD - 0.02, 0, 0, 0);
  const tiles = [], tile = (lat, az, d) => { const g = grp(K); V.set(cos(lat) * sin(az), sin(lat), cos(lat) * cos(az)); g.position.copy(V).multiplyScalar(RAD); M4.lookAt(V, O, new THREE.Vector3(0, 1, 0)); g.quaternion.setFromRotationMatrix(M4); bx(g, EDGE, 0.37, 0.37, 0.04, 0, 0, -0.012); const face = own(bx(g, TILE, 0.3, 0.3, 0.05, 0, 0, 0.005)), ink = add(g, new THREE.PlaneGeometry(0.27, 0.27), '#fff', 0, 0, 0.04); ink.material = digit(d, '#a9ecff'); const q = { g, face, ink, lat, az }; tiles.push(q); return q; };
  let last = null, c = 0; for (const [lat, n, o] of [[-1.05, 6, 0.5], [-0.53, 11, 0.5], [0, 12, 0.5], [0.53, 11, 0.5], [1.05, 6, 0.5]]) for (let i = 0; i < n; i++) { const az = ((i + o) / n) * TAU, z = az > PI ? az - TAU : az; c++; if (lat === 0 && Math.abs(z) < 0.75) continue; if (Math.abs(lat) === 0.53 && Math.abs(z) < 0.2) continue; const isNew = lat === 0.53 && z > 0.8 && z < 0.9, q = tile(lat, z, isNew ? 1 : (c * 7 % 5) % 2); if (isNew) last = q; }
  if (!last) throw new Error('no tile for the new 1');
  const Fa = grp(K, 0, 0, RAD - 0.03), eyes = [-1, 1].map((k) => eye(Fa, k * 0.19, 0.1, 0, 0.175)), mouth = ball(Fa, '#ff9ad5', 0.11, 0, -0.2, -0.02, 1.2, 1, 0.5);
  const bit = free(grp(R)); one(bit, GOLD, 0.42, 0.055);
  const inkB = digit(1, '#a9ecff'), inkD = digit(1, '#1a1a3a');
  return { G, tick(u) {
    const come = S(0.0, 0.32, u), gulp = bump(u, 0.29, 0.42), born = u < 0.345 ? 1 - S(0.31, 0.345, u) : S(0.355, 0.45, u) * (1 + 0.45 * bump(u, 0.42, 0.62)), gold = env(u, 0.34, 0.35, 0.84, 0.98), swell = S(0.38, 0.5, u) * (1 - S(0.62, 1, u));
    const s = 1 + 0.1 * swell; B.position.set(-0.1, 1.0 + 0.035 * sin(u * TAU), 0); B.scale.set(s * (1 + 0.07 * gulp), s * (1 - 0.07 * gulp), s); K.rotation.y = 0.12 * sin(u * TAU);
    show(last.g, born); tint(last.face, TILE, GOLD, gold); last.ink.material = gold > 0.5 ? inkD : inkB;
    const open = env(u, 0.03, 0.14, 0.29, 0.34); mouth.scale.set(0.9 + 0.7 * open, 0.35 + 1.0 * open, 0.5);
    G.updateMatrixWorld(true); const to = R.worldToLocal(mouth.getWorldPosition(new THREE.Vector3())); bit.position.set(L(1.12, to.x, come), L(1.45, to.y, come) + 0.12 * sin(PI * come), L(0.75, to.z + 0.12, come)); bit.rotation.z = 0.2 * sin(u * TAU * 3); show(bit, S(0, 0.06, u) * (1 - 0.35 * come) * (1 - S(0.29, 0.34, u)));
    const see = 1 - S(0.3, 0.4, u) + S(0.94, 1, u), pr = env(u, 0.42, 0.5, 0.86, 0.95); eyes.forEach((e) => { e.e.scale.y = (1 - 0.8 * gulp) * blink(u, 3.4, 0.76); e.look(0.75 * see * (1 - come) + 0.75 * pr, 0.4 * see * (1 - 1.8 * come) + 0.7 * pr); });
  } };
}
sketch('la-hide-landauer--quick', hoard, 1.14, 1.02, 0, 3.4);

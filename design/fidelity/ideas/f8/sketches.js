// Set f8: five critters of the deepest layers, each cut to one beat. Bodies start from sets e12, e13, d11 and d12.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, show } from '../lib/signs.js';

// ---- shared
const PI = Math.PI, abs = Math.abs;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const E = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
const frac = (v) => v - floor(v);
/** eased keys [[u, value], ...] */
const kf = (u, K) => { let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; return L(K[i][1], K[i + 1][1], S(K[i][0], K[i + 1][0], u)); };
/** eyelid: 1 open, shut for a moment at each time; secs = the loop's length */
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const CA = new THREE.Color(), CB = new THREE.Color();
const tint = (o, a, b, k) => o.material.color.copy(CA.set(a)).lerp(CB.set(b), k);
const free = (o) => { o.userData.detached = true; return o; }, loose = free;
const zero = (k) => max(1e-4, k), flick = (u, ...at) => 1 - at.reduce((s, a) => s + E(a - 0.03, a, a, a + 0.03, u), 0);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
/** a thing that gives its own light: same colour from every side */
const lit = (o, c) => { o.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); return o; };
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 24), c, x, y, z); o.rotation.x = PI / 2; return o; };
const torus = (p, c, R, r, x = 0, y = 0, z = 0, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const prism = (p, c, pts, d, x = 0, y = 0, z = 0) => { const q = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((v) => new THREE.Vector2(...v))), { depth: d, bevelEnabled: false }); q.translate(0, 0, -d / 2); return add(p, q, c, x, y, z); };
const eye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.7); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.55, 1, 1, 0.6); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.55); return e; };
/** a point of the stage in the scene's own space, where the signs hang, so that they face the viewer */
const inG = (R, p) => { R.updateMatrixWorld(true); return R.localToWorld(new THREE.Vector3(...p)); };
const hang = (G, R, make) => { const f = face(G, 0, 0, 0); make(f); return (p, k) => { f.position.copy(inG(R, p)); show(f, k); }; };

// ---- ring -1: a house with one tenant who sings, and gets all the room and the light
function flat() {
  const { G, R } = stage(0.42); const WALL = '#a8503c', DK = '#6e3226', ROOF = '#5b6b94', FR = '#fff2d8', NIGHT = '#2b2438';
  const C = grp(R), B = grp(C, 0, 0.2, 0);
  bx(B, WALL, 1.5, 1.95, 0.74, 0, 0.975, 0); prism(B, WALL, [[-0.75, 0], [0.75, 0], [0, 0.6]], 0.74, 0, 1.94, 0);
  for (const k of [-1, 1]) { const r = bx(B, ROOF, 1.08, 0.1, 0.92, k * 0.44, 2.25, 0); r.rotation.z = -k * 0.675; }
  bx(B, DK, 0.2, 0.44, 0.22, 0.46, 2.5, -0.12); bx(B, ROOF, 0.27, 0.07, 0.29, 0.46, 2.74, -0.12);
  bx(B, DK, 1.56, 0.1, 0.8, 0, 0.05, 0);
  bx(B, '#3f7f78', 0.34, 0.5, 0.06, -0.42, 0.35, 0.37); ball(B, '#ffd23e', 0.035, -0.31, 0.34, 0.42);
  for (const k of [-1, 1]) { ball(C, DK, 0.17, k * 0.42, 0.1, 0.1, 1.4, 0.6, 1.4); }
  const legs = [-1, 1].map((k) => ({ k, r: link(C, DK, 0.1) }));
  const win = (x, y, w, h, hot) => { const g = grp(B, x, y, 0.37), fr = bx(g, FR, 1, 1, 0.05, 0, 0, 0), pane = lit(bx(g, hot ? '#fff3b0' : NIGHT, 1, 1, 0.05, 0, 0, 0.02), hot ? '#fff3b0' : NIGHT); return { g, fr, pane, w, h, x, y }; };
  const setw = (o, w, h) => { o.fr.scale.set(w + 0.1, h + 0.1, 1); o.pane.scale.set(w, h, 1); };
  // the singer
  const big = win(0, 1.27, 1.1, 0.82, 1), se = [-1, 1].map((k) => eye(big.g, k * 0.24, 0.17, 0.09, 0.16)), mouth = ball(big.g, '#8e2338', 0.17, 0, -0.17, 0.05, 1, 1, 0.35), tongue = ball(big.g, '#ff7d8c', 0.1, 0, -0.23, 0.09, 1, 0.6, 0.35);
  // the neighbours: squeezed, dark and cross
  const small = [win(0, 2.08, 0.5, 0.3), win(0.29, 0.4, 0.72, 0.42)].map((o, i) => { const r = i ? 0.15 : 0.11; o.eyes = [-1, 1].map((k) => { const e = eye(o.g, k * r * 1.08, 0, 0.06, r); return { e }; }); return o; });
  const NOTE = ['#ff8ad0', '#7ff0ff', '#ffffff', '#ffe14a'], notes = [0, 1, 2, 3].map((i) => { const g = free(grp(R)), c = NOTE[i], n = grp(g); n.rotation.x = -0.32; lit(ball(n, c, 0.12, -0.08, -0.16, 0, 1.2, 0.85, 0.6), c); lit(rod(n, c, [0.04, -0.14, 0], [0.04, 0.26, 0], 0.035), c); lit(rod(n, c, [0.04, 0.25, 0], [0.22, 0.08, 0], 0.05), c); return g; });
  return { G, tick(u) {
    const beat = abs(sin(TAU * u * 2)), swell = 0.5 - 0.5 * cos(TAU * u * 4), sway = wave(u, 2); // four thumps a loop
    B.position.y = 0.2 + 0.06 * swell; B.rotation.z = 0.045 * sway;
    legs.forEach(({ k, r }) => place(r, [k * 0.42, 0.1, 0.02], [k * 0.42, B.position.y + 0.1, 0]));
    setw(big, 1.12 + 0.1 * swell, 0.8 + 0.12 * swell); big.g.rotation.z = -0.03 * sway;
    se.forEach((e) => { e.scale.y = blink(u, 3, 0.45); e.userData.look(0.3 * sway, 0.3); });
    mouth.scale.set(0.95 + 0.25 * swell, 0.35 + 0.85 * swell, 0.35); tongue.scale.set(1, 0.15 + 0.5 * swell, 0.35);
    small.forEach((o, i) => { setw(o, o.w, o.h * (1 - 0.3 * swell)); o.g.position.y = o.y + (i ? -0.05 : 0.04) * swell; o.eyes.forEach(({ e }) => { e.scale.y = 0.95 - 0.45 * swell; e.userData.look(0, i ? 0.8 : -0.8); }); });
    notes.forEach((g, i) => { const k = frac(u + i / 4), s = i % 2 ? 1 : -1; g.position.set(s * (0.95 + 0.4 * S(0, 1, k)), 1.1 + 1.0 * k, 0.6); g.rotation.z = 0.25 * sin(k * 9 + i); show(g, 1.35 * S(0, 0.15, k) * (1 - S(0.72, 0.98, k))); });
  } };
}
sketch('noisy-flat-ring-1--quick', flat, 1.68, 1.42, 0, 3);

// ---- ring -1: a stopwatch knocks on a computer; the answer is late, and it sees who is under there
function spring(G, n, r = 0.035) {
  const coil = [...Array(n)].map(() => free(link(G, '#e6e9f0', r)));
  const A = new THREE.Vector3(), M = new THREE.Vector3(), Z = new THREE.Vector3(), P = new THREE.Vector3(), T = new THREE.Vector3(), Q = new THREE.Vector3();
  return (a, mid, b, wide, turns, shown = 1) => {
    A.set(...a); M.set(...mid); Z.set(...b);
    const at = (s, o) => o.copy(A).multiplyScalar((1 - s) ** 2).addScaledVector(M, 2 * s * (1 - s)).addScaledVector(Z, s * s);
    let prev = null;
    for (let i = 0; i <= n; i++) {
      const s = i / n; at(s, P); at(min(1, s + 0.01), T).sub(at(max(0, s - 0.01), Q)).normalize();
      const n1 = new THREE.Vector3(0, 0, 1).cross(T).normalize(), n2 = T.clone().cross(n1), k = min(1, s * 8, (1 - s) * 8), ph = s * turns * TAU;
      P.addScaledVector(n1, wide * k * cos(ph)).addScaledVector(n2, wide * k * sin(ph));
      if (prev) { place(coil[i - 1], prev, P.toArray()); size(coil[i - 1], 1); coil[i - 1].scale.y = max(1e-4, VB.set(...P.toArray()).sub(VA.set(...prev)).length()); coil[i - 1].visible = shown > 0.02; }
      prev = P.toArray();
    }
  };
}
/** a slice of the dial from a to b (parts of a turn, clockwise from the top) */
const wedge = (p, c, r, a, b, z) => { const s = new THREE.Shape(); s.moveTo(0, 0); for (let i = 0; i <= 30; i++) { const t = TAU * L(a, b, i / 30); s.lineTo(r * sin(t), r * cos(t)); } return add(p, new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false, curveSegments: 4 }), c, 0, 0, z); };
function knocker() {
  const { G, R } = stage(); const BRASS = '#ffc03d', DIM = '#b97f1e', SHELL = '#d8d2c0', DARK = '#1b2436';
  const C = grp(R, -0.78, 0, 0);
  for (const k of [-1, 1]) { ball(C, BRASS, 0.14, k * 0.26, 0.08, 0.05, 1.4, 0.6, 1.3); }
  const legs = [-1, 1].map((k) => ({ k, r: link(C, DIM, 0.075) }));
  const B = grp(C, 0, 0.86, 0);
  disc(B, BRASS, 0.64, 0.3, 0, 0, 0); torus(B, DIM, 0.61, 0.065, 0, 0, 0.15); disc(B, PALE, 0.54, 0.04, 0, 0, 0.16);
  rod(B, DIM, [0, 0.6, 0], [0, 0.76, 0], 0.1); ball(B, BRASS, 0.13, 0, 0.78, 0);
  // the dial never changes: a little green where an honest answer would come, red after it
  wedge(B, '#3fc070', 0.52, 0, 0.17, 0.185); wedge(B, '#ff6a58', 0.52, 0.17, 0.84, 0.185);
  const hand = grp(B, 0, 0, 0.23); bx(hand, INK, 0.07, 0.5, 0.03, 0, 0.23, 0); ball(hand, INK, 0.075, 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.21, 0.12, 0.29, 0.2)), lids = [-1, 1].map((k) => { const l = bx(B, INK, 0.36, 0.075, 0.08, k * 0.23, 0.36, 0.42); l.rotation.z = k * 0.3; return l; });
  const coil = spring(R, 60), fist = grp(R); ball(fist, BRASS, 0.2, 0, 0, 0, 1.1, 1, 1); for (let i = 0; i < 4; i++) ball(fist, BRASS, 0.075, 0.15, 0.11 - i * 0.075, 0.07, 1, 0.8, 1.2); ball(fist, BRASS, 0.085, 0.04, 0.02, 0.19);
  const K = grp(R, 0.88, 0, 0.1), who = free(grp(K)); ball(who, '#8a63e0', 0.4, 0, 0, 0, 1.12, 0.95, 0.9);
  const peep = [-1, 1].map((k) => eye(who, k * 0.17, 0.02, 0.31, 0.16)), PC = grp(K);
  free(PC); bx(PC, SHELL, 1.12, 0.88, 0.8, 0, 0.44, 0); bx(PC, '#aca593', 1.18, 0.09, 0.86, 0, 0.045, 0); bx(PC, DARK, 0.88, 0.56, 0.04, 0, 0.5, 0.4);
  const dots = [-1, 0, 1].map((i) => lit(ball(PC, '#7ff0ff', 0.075, i * 0.24, 0.5, 0.44, 1, 1, 0.4), '#7ff0ff'));
  return { G, tick(u) {
    const t = u * 3.8; // seconds
    const up = E(1.0, 1.35, 3.05, 3.4, t), late = kf(t, [[0, 0], [0.3, 0], [1.75, 0.66], [3.1, 0.72], [3.5, 1], [3.8, 1]]), squint = E(1.0, 1.4, 3.1, 3.4, t);
    const k1 = bump(t, 0.0, 0.42), k2 = bump(t, 0.36, 0.8), wind = max(k1 * 0.7, k2 * 0.7), near = E(0, 0.01, 1, 1.4, t);
    hand.rotation.z = -TAU * late;
    B.position.set(0.05 * squint, 0.86 + 0.02 * wave(u, 3), 0); B.rotation.z = -0.13 * squint; B.rotation.x = 0;
    legs.forEach(({ k, r }) => place(r, [k * 0.24, 0.1, 0.02], [k * 0.2 + B.position.x, B.position.y - 0.5, 0]));
    const lift = 0.64 * up + 0.02 * up * wave(u, 4); PC.position.y = lift + 0.04 * (bump(t, 0.36, 0.5) + bump(t, 0.74, 0.88)) * (1 - up); PC.rotation.z = -0.05 * up;
    who.position.y = L(0.4, 0.36, up); who.scale.y = L(0.8, 1, up); who.visible = up > 0.03;
    // the fist raps the top twice, then hangs back on its spring
    const rapped = E(-0.01, 0, 0.8, 1.15, t) + S(3.4, 3.8, t);
    const hit = [0.62, 1.09, 0.12], rest = [0.18, 2.02, 0.12]; let f = L3(rest, hit, min(1, rapped)); f[1] += 0.62 * wind; f[0] -= 0.12 * wind;
    fist.position.set(...f); fist.rotation.z = -1.3 * min(1, rapped) + 0.5 * wind;
    const A = [C.position.x + B.position.x + 0.78 * sin(-B.rotation.z), B.position.y + 0.78 * cos(B.rotation.z), 0]; coil(A, [L(A[0], f[0], 0.35), max(A[1], f[1]) + 0.32, 0.03], f, 0.09, 9);
    // its answer: three dots that keep it waiting
    dots.forEach((d, i) => { const s = 0.55 + 0.75 * max(0, sin(TAU * (u * 4 - i * 0.16))); d.scale.set(s, s, 0.4); });
    peep.forEach((q) => { q.scale.y = blink(t, 1, 2.2); q.userData.look(-0.9 + 1.6 * E(1.9, 2.05, 2.5, 2.7, t), 0.5); });
    eyes.forEach((q) => { q.scale.y = 1 - 0.2 * squint; q.userData.look(0.9, L(-0.1, -0.7, squint)); });
    lids.forEach((l, i) => { l.position.y = L(0.4, 0.31, squint); });
  } };
}
sketch('b6-r1-knocker-ring-1--quick', knocker, 1.42, 1.14, 0, 3.8);

// ---- ring -2: an elephant whose ears are a fan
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
  const CX = 1.3, CZ = 0.55, C = grp(G, CX, 0, CZ); C.rotation.y = YAW; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { loose(bx(C, '#c8ccd8', 0.07, 0.05, 0.16, -0.27 + i * 0.18, 0.025, s * 0.42)); loose(bx(C, '#c8ccd8', 0.07, 0.14, 0.05, -0.27 + i * 0.18, 0.09, s * 0.36)); } const chip = own(loose(bx(C, '#e8483a', 0.74, 0.17, 0.68, 0, 0.17, 0))); loose(bx(C, '#1c2030', 0.34, 0.02, 0.32, 0, 0.265, 0));
  const heat = [0, 1, 2].map((i) => { const g = grp(C, -0.22 + i * 0.22, 0.34, 0); loose(tube(g, '#ffb03a', [[0, 0, 0], [0.07, 0.13, 0], [-0.07, 0.27, 0], [0.03, 0.42, 0]], 0.042)); return g; });
  // the breeze: three streaks that leave the ears and end at the chip
  const air = [[0.72, 1.05, 0.7], [0.84, 1.27, 0.55], [0.96, 1.49, 0.4]].map((a) => { const g = loose(grp(G)); const o = link(g, '#e6f7ff', 0.036); return { g, o, a, b: [CX - 0.22 + 0.9 * (a[0] - 0.72), 0.5 + 0.45 * (a[1] - 1.05), CZ + 0.4 * (a[2] - 0.55)] }; });
  return { G, tick(u) {
    const fan = 1, cool = S(0.14, 0.62, u) * (1 - S(0.8, 0.97, u)), see = 1, glad = 0, beat = 0.5 - 0.5 * cos(TAU * 5 * u); // it never stops fanning
    const br = sin(u * TAU * 2);
    B.position.set(0.04 * see, 0.82 + 0.012 * br, 0); B.rotation.z = -0.04 * see; B.scale.set(1, 1 + 0.015 * br, 1);
    H.position.set(0.48, 0.28 - 0.04 * see + 0.02 * fan * beat - 0.05 * glad, 0); H.rotation.z = -0.1 * see - 0.16 * glad;
    ears.forEach((e) => { e.g.rotation.y = e.s * ((e.s > 0 ? 0.6 : 1.45) + 0.06 * br * (1 - fan) + fan * (e.s > 0 ? 0.1 + 1.15 * beat : -0.2 + 0.75 * beat)); });
    eyes.forEach((set) => set(flick(u, 0.7) * (1 - 0.8 * glad)));
    const tip = [0.34 + 0.1 * glad, -0.7 + 0.04 * br, 0.07 * sin(u * TAU * 2)], a = [0.24, -0.06, 0], c1 = [0.56, -0.2, 0], c2 = [0.28, -0.6, tip[2] * 0.5];
    trunk.forEach((o, i) => { const t = i / 13, q = 1 - t; o.position.set(...[0, 1, 2].map((k) => q * q * q * a[k] + 3 * q * q * t * c1[k] + 3 * q * t * t * c2[k] + t * t * t * tip[k])); });
    legs.forEach((l) => { const z = l.s * 0.24; l.shaft([l.x + B.position.x * 0.8, B.position.y - 0.2, z], [l.x, 0.13, z]); l.foot.position.set(l.x, 0.05, z); });
    tail.rotation.z = 0.12 * sin(u * TAU * 2); tail.rotation.x = 0.25 * sin(u * TAU);
    air.forEach(({ g, o, a: A, b: Z }, i) => { const f = (u * 5 + 0.5 + i * 0.13) % 1, k0 = max(0, f * 1.35 - 0.35), k1 = min(1, f * 1.35), w = fan * sin(PI * f); place(o, L3(A, Z, k0), L3(A, Z, max(k1, k0 + 0.02))); o.scale.x = o.scale.z = max(0.001, w * 1.2); g.visible = w > 0.05; });
    tint(chip, '#e8483a', '#3a86e0', cool);
    heat.forEach((g, i) => { g.scale.set(1, zero((1 - cool) * (0.8 + 0.35 * sin(u * TAU * 4 + i * 2.1))), 1); g.position.x = -0.22 + i * 0.22 + 0.04 * fan * beat + 0.025 * sin(u * TAU * 5 + i); g.visible = cool < 0.9; });
  } };
}
sketch('elephant-ring-2--quick', elephant, 1.42, 0.86, 0, 3.2);

// ---- ring -2: it leaves a pin where it stood, mops, and is back on the very spot
function keeper() {
  const { G, R } = stage(0.4); const HOOD = '#9ea2b4', DK = '#62667c', WATER = '#6fd6ff';
  const C = grp(R), HOME = -0.42, WORK = 0.34;
  const feet = [-1, 1].map((k) => ({ k, f: ball(C, DK, 0.15, k * 0.24, 0.09, 0.08, 1.2, 0.65, 1.4), r: link(C, DK, 0.07) }));
  const B = grp(C, 0, 0.28, 0);
  add(B, new THREE.SphereGeometry(0.5, 24, 14, 0, TAU, 0, PI / 2), HOOD, 0, 0.55, 0); add(B, new THREE.CylinderGeometry(0.5, 0.56, 0.55, 24), HOOD, 0, 0.28, 0); torus(B, DK, 0.56, 0.045, 0, 0.02, 0).rotation.x = PI / 2;
  const fc = grp(B, 0, 0.58, 0); disc(fc, '#262a3c', 0.32, 0.06, 0, 0, 0.48); const eyes = [-1, 1].map((k) => ball(fc, '#ffffff', 0.095, k * 0.13, 0, 0.53, 1, 1, 0.6));
  const arms = [-1, 1].map((k) => ({ k, a: link(C, DK, 0.075), h: ball(C, DK, 0.13, 0, 0, 0) }));
  // the mop never leaves its hand
  const mop = grp(C); rod(mop, '#d9a860', [0, 0.16, 0], [0, 1.42, 0], 0.045); ball(mop, '#d8483c', 0.12, 0, 0.2, 0, 1.3, 0.7, 1); const hair = [-2, -1, 0, 1, 2].map((i) => ball(mop, i % 2 ? '#ffffff' : '#f4e6b8', 0.12, i * 0.085, 0.08, 0.03, 0.8, 1.1, 1.2));
  const pin = hang(G, R, (f) => { const RED = '#ff5a52'; const d = add(f, new THREE.CylinderGeometry(0.3, 0.3, 0.13, 24), RED, 0, 0.62, 0); d.rotation.x = PI / 2; prism(f, RED, [[-0.28, 0.51], [0.28, 0.51], [0, 0]], 0.12); const dot = add(f, new THREE.CylinderGeometry(0.12, 0.12, 0.17, 16), '#ffffff', 0, 0.62, 0); dot.rotation.x = PI / 2; });
  const puddle = free(grp(R, 1.1, 0.02, 0.6)); for (const [x, z, r] of [[0, 0.08, 0.32], [0.3, 0.14, 0.17], [-0.26, 0.16, 0.18]]) ball(puddle, WATER, r, x, 0, z, 1, 0.12, 1);
  const drop = free(grp(R)); ball(drop, WATER, 0.13, 0, 0, 0); add(drop, new THREE.CylinderGeometry(0.005, 0.12, 0.2, 12), WATER, 0, 0.15, 0);
  return { G, tick(u) {
    const x = kf(u, [[0, HOME], [0.1, HOME], [0.27, WORK], [0.62, WORK], [0.79, HOME], [1, HOME]]), go = E(0.1, 0.14, 0.23, 0.28, u) + E(0.62, 0.66, 0.75, 0.8, u), back = E(0.6, 0.65, 0.76, 0.82, u);
    const wipe = E(0.24, 0.3, 0.57, 0.62, u), ph = x * 16, rub = wave(u, 6) * wipe;
    C.position.x = x; B.position.y = 0.3 + 0.07 * go * abs(sin(ph)) - 0.07 * wipe + 0.012 * wave(u, 3) - 0.07 * bump(u, 0.77, 0.9);
    B.rotation.z = -0.14 * E(0.09, 0.14, 0.2, 0.28, u) + 0.14 * E(0.61, 0.66, 0.72, 0.79, u) - 0.05 * wipe + 0.05 * rub; B.rotation.x = 0.16 * wipe;
    feet.forEach(({ k, f, r }) => { const lift = 0.13 * go * max(0, k * sin(ph)); f.position.y = 0.09 + lift; place(r, [k * 0.24, 0.1 + lift, 0.02], [k * 0.22, B.position.y + 0.12, 0]); });
    // mop: its head on the floor, its handle in the right hand
    const head = [0.74 + 0.17 * rub, 0.02 + 0.1 * go, 0.52], hd = [0.64 + 0.05 * rub, 0.66 + 0.05 * go * abs(sin(ph)) - 0.03 * wipe, 0.3];
    mop.position.set(...head); VB.set(...hd).sub(VA.set(...head)).normalize(); mop.quaternion.setFromUnitVectors(UP, VB); hair.forEach((h, i) => { h.position.x = (i - 2) * 0.085 - 0.07 * wave(u, 6, 0.1) * wipe * (1 + 0.2 * i); });
    // the left hand holds the pin only while it stands on its spot
    const held = max(1 - S(0.07, 0.13, u), S(0.78, 0.85, u));
    arms.forEach(({ k, a, h }) => { let p = k > 0 ? hd : L3([-0.66, 0.42 + 0.06 * go * sin(ph), 0.12], [-0.53, 0.4, 0.56], held); place(a, [k * 0.42, B.position.y + 0.42, 0.12], p); h.position.set(...p); });
    pin([HOME - 0.74, 0.02, 0.5], 1.05 + 0.2 * bump(u, 0.79, 0.95));
    const wet = u < 0.6 ? 1 - S(0.36, 0.61, u) : S(0.9, 0.96, u); size(puddle, wet);
    drop.position.set(1.1, 1.75 - 1.7 * S(0.74, 0.92, u) ** 1.6, 0.6); show(drop, S(0.7, 0.78, u) * (1 - S(0.9, 0.93, u)));
    fc.rotation.y = 0.55 * E(0.02, 0.1, 0.56, 0.62, u) - 0.55 * back; fc.rotation.x = 0.2 * wipe;
    eyes.forEach((e) => (e.scale.y = blink(u, 3.6, 0.03, 0.88)));
  } };
}
sketch('place-keeper-ring-2--quick', keeper, 1.32, 0.86, 0, 3.6);

// ---- ring -3: a window with an eye in it opens behind a memory stick and copies the noughts and ones off it
function window_() {
  const { G, R } = stage(0.4); const WD = '#e3d9c4', SH = '#5a86a8';
  // the memory stick, standing in its slot
  const M = free(grp(R, 0, 0, 0.5)), X = [-0.72, -0.24, 0.24, 0.72], LIT = '#8ffcff';
  bx(M, '#3a4056', 2.3, 0.14, 0.34, 0, 0.07, 0); for (const k of [-1, 1]) bx(M, '#f2f2f2', 0.1, 0.42, 0.24, k * 1.12, 0.22, 0);
  bx(M, '#2f9a55', 2.12, 0.66, 0.08, 0, 0.5, 0); for (let i = 0; i < 17; i++) if (i !== 9) bx(M, '#ffd257', 0.075, 0.13, 0.1, -0.96 + i * 0.12, 0.215, 0);
  const chips = X.map((x) => own(bx(M, '#1b1f2c', 0.36, 0.38, 0.08, x, 0.56, 0.05)));
  const digit = (p, one, c) => { const g = grp(p); if (one) { lit(bx(g, c, 0.085, 0.36, 0.06, 0.02, 0, 0), c); lit(bx(g, c, 0.09, 0.08, 0.06, -0.05, 0.12, 0), c); } else { const o = lit(add(g, new THREE.TorusGeometry(0.115, 0.042, 6, 18), c), c); o.scale.y = 1.45; } return g; };
  const BITS = [1, 0, 0, 1]; X.forEach((x, i) => { const d = digit(M, BITS[i], '#7ff0ff'); d.position.set(x, 0.56, 0.11); d.scale.setScalar(0.72); });
  // the window
  const W = grp(R), fr = grp(W); for (const x of [-0.6, 0.6]) bx(fr, WD, 0.14, 1.1, 0.17, x, 0, 0); for (const y of [-0.51, 0.51]) bx(fr, WD, 1.34, 0.14, 0.17, 0, y, 0); bx(fr, WD, 1.54, 0.1, 0.3, 0, -0.62, 0.04); bx(fr, '#1a1f30', 1.1, 0.92, 0.03, 0, 0, -0.06);
  const shut = [-1, 1].map((k) => { const h = grp(W, k * 0.56, 0, 0.1); rod(h, WD, [0, -0.36, 0], [0, 0.36, 0], 0.05); bx(h, SH, 0.53, 0.92, 0.06, -k * 0.27, 0, 0); for (let i = -2; i <= 2; i++) bx(h, '#33536c', 0.4, 0.05, 0.02, -k * 0.27, i * 0.15, 0.04); return h; });
  const ey = grp(W, 0, 0.02, 0.02); ey.scale.z = 0.5; ball(ey, '#f4f7ff', 0.38, 0, 0, 0, 1, 1, 0.35); const ir = grp(ey); disc(ir, '#d9a441', 0.2, 0.04, 0, 0, 0.125); disc(ir, INK, 0.115, 0.05, 0, 0, 0.135); ball(ir, '#ffffff', 0.045, 0.06, 0.07, 0.165);
  const copies = X.map((x, i) => { const g = free(grp(R)); digit(g, BITS[i], '#ffffff'); return g; });
  return { G, tick(u) {
    const open = S(0.04, 0.16, u) * (1 - S(0.8, 0.92, u)), wide = 0.42 + 1.75 * open, T0 = 0.17, DT = 0.12;
    W.position.set(0, 1.72 + 0.03 * wave(u, 2), -0.25); W.rotation.z = 0.02 * wave(u, 1);
    shut.forEach((h, i) => (h.rotation.y = (i ? 1 : -1) * (wide + 0.04 * wave(u, 3, i * 0.3))));
    const sx = kf(u, [[0, 0], [0.12, -1], [0.22, -1], [0.62, 1], [0.76, 1], [0.94, 0], [1, 0]]), dn = E(0.06, 0.15, 0.74, 0.9, u);
    ir.position.set(0.13 * sx, -0.15 * dn, -0.02 * abs(sx) * dn); ey.scale.y = blink(u, 3.4, 0.86);
    X.forEach((x, i) => { const k = (u - T0 - i * DT) / 0.24, q = S(0, 1, k); chips[i].material.color.set('#1b1f2c').lerp(CB.set('#2f7fd0'), max(0, bump(k, -0.4, 0.9)));
      const a = [x, 0.56, 0.68], b = [ir.position.x, W.position.y - 0.1, 0.08], c = [x * 1.0, 1.35, 0.75]; copies[i].position.set(...[0, 1, 2].map((j) => (1 - q) ** 2 * a[j] + 2 * q * (1 - q) * c[j] + q * q * b[j])); show(copies[i], k <= 0 || k >= 1 ? 0 : S(0, 0.15, k) * 1.15 * (1 - 0.75 * S(0.7, 1, k)) * (1 - S(0.93, 1, k))); });
  } };
}
sketch('other-window-ring-3--quick', window_, 1.42, 1.18, 0, 3.4);

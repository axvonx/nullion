// Set e10: Drivers and Bus fabric critters redrawn after the reviews (--rev), and two new ones.
// Helpers from d8; the eels from their second version.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline, tick as tickSign, cross, pop, show, burst } from '../lib/signs.js';

const PI = Math.PI;
const CY = '#55ffff', CY2 = '#1f9db0', MG = '#ff55ff', MG2 = '#a8309e', WH = '#f4f6ff', GR = '#5a6277', DK = '#2b3044';
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
/** eased keyframes [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.85 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const C1 = new THREE.Color(), C2 = new THREE.Color();
const mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const stage = (turn = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; return { G, R }; };
const prop = (p, x = 0, y = 0, z = 0) => { const g = grp(p, x, y, z); g.userData.detached = true; return g; };
/** a jointed leg from a hip to a foot on the floor */
function leg(p, c, shoeC, r = 0.06) {
  const g = grp(p), a = link(g, c, r), b = link(g, c, r), knee = ball(g, c, r * 1.25, 0, 0, 0), shoe = ball(g, shoeC, r * 1.8, 0, 0, 0, 1.45, 0.65, 1);
  return (hip, foot, out = 0.1) => { const at = [foot[0], foot[1] + r * 1.1, foot[2]], k = [(hip[0] + at[0]) / 2 + out, (hip[1] + at[1]) / 2, (hip[2] + at[2]) / 2]; place(a, hip, k); place(b, k, at); knee.position.set(...k); shoe.position.set(at[0] + 0.03, at[1], at[2]); };
}
/** an eye: a white disc that looks along +z, with a pupil that moves */
function eye(p, at, r) { const e = grp(p, ...at); ball(e, WH, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = open; } }; }
const shape = (p, c, pts, depth, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false }), c, x, y, z);


// a symbol's holder: under p, always turned to the viewer whatever p's turn is
const sg = (p, x, y, z, turn = 0) => { const g = face(p, x, y, z); g.rotation.y = 0.55 - turn; return g; };
// an impact or a spark: n short bits flying out; returns fx(k)
const sparks = (p, c, n = 6, reach = 0.4, s = 1) => burst(p, n, (g) => { bx(g, c, 0.14 * s, 0.055 * s, 0.05, 0, 0, 0); g.rotation.z = 0; }, reach);
const rays = (p, c, n, reach, len, w = 0.055) => { const B = Array.from({ length: n }, (_, i) => { const g = grp(p); g.userData.detached = true; const a = i / n * TAU + 0.3; const q = bx(g, c, len, w, 0.05, 0, 0, 0); g.rotation.z = a; return { g, q, a }; });
  return (k) => B.forEach(({ g, a }) => { const r = reach * (0.55 + 0.45 * S(0, 0.6, k)); g.position.set(cos(a) * r, sin(a) * r, 0); show(g, k <= 0 || k >= 1 ? 0 : 1 - S(0.6, 1, k)); }); };
const span = (u, a, b) => u <= a || u >= b ? 0 : (u - a) / (b - a);


// ---- the wedger: a peg-legged box with one leg too short; it rocks like a bad table until its own arm pushes a wedge under
function wedger() {
  const { G, R } = stage(0.42), HIP = 0.34, LONG = 0.56, GAP = 0.26, TOP = LONG;
  bx(prop(R), '#4a5070', 2.5, 0.07, 0.85, 0.12, -0.035, 0);
  const B = grp(R, -HIP - 0.2, 0, 0), body = grp(B, HIP, TOP, 0);
  bx(body, WH, 0.98, 0.66, 0.5, 0, 0.33, 0); bx(body, CY2, 1.02, 0.1, 0.54, 0, 0.69, 0); bx(body, CY2, 1.02, 0.07, 0.54, 0, 0.02, 0);
  const face = eye(body, [0.02, 0.4, 0.26], 0.19), smile = tube(body, INK, [[-0.12, 0.15, 0.27], [0.02, 0.1, 0.27], [0.16, 0.15, 0.27]], 0.022);
  for (const [x, y] of [[0, 0], [2 * HIP, GAP]]) { rod(B, MG, [x, y + 0.06, 0], [x, TOP + 0.03, 0], 0.085); add(B, new THREE.CylinderGeometry(0.13, 0.13, 0.1, 14), CY, x, y + 0.05, 0); }
  const a = link(R, MG2, 0.05), b = link(R, MG2, 0.05), el = ball(R, MG2, 0.06, 0, 0, 0), hand = ball(R, CY, 0.1, 0, 0, 0);
  const wg = prop(R); shape(wg, '#c9853f', [[-0.4, 0], [0.32, 0], [0.32, GAP], [-0.04, GAP]], 0.4, 0, 0, -0.2);
  const mark = tickSign(sg(R, 0.08, 1.68, 0.1, 0.42), '#6fdc6a', 0.66), LOW = -Math.asin(GAP / (2 * HIP));
  return { G, tick(u) {
    // six clacks in all: down on the short leg, back up on the long one
    const rockAt = (v) => 0.5 - 0.5 * cos(v * TAU);
    const rocking = u < 0.34 ? rockAt(u / 0.34 * 3 + 0) : u > 0.88 ? rockAt((u - 0.88) / 0.12) : 0;
    const hold = env(u, 0.32, 0.36, 0.53, 0.57), hop = bump(u, 0.8, 0.87);
    const th = LOW * rocking + 0.05 * hold; B.rotation.z = th; B.position.y = hop * 0.26;
    const wx = B.position.x + 2 * HIP - 0.14, x = kf(u, [[0, 1.0], [0.42, 1.0], [0.53, wx], [0.845, wx], [0.9, 1.0], [1, 1.0]]); wg.position.set(x, 0, 0);
    const P = (lx, ly) => [B.position.x + cos(th) * lx - sin(th) * ly, B.position.y + sin(th) * lx + cos(th) * ly];
    const sh = P(HIP + 0.5, TOP + 0.34), rest = P(HIP + 0.8, TOP + 0.62), grab = [x + 0.36, GAP * 0.62], g = env(u, 0.35, 0.42, 0.56, 0.63);
    const h = [L(rest[0], grab[0], g), L(rest[1], grab[1], g)], dx = h[0] - sh[0], dy = h[1] - sh[1], d = Math.hypot(dx, dy), out = Math.sqrt(max(0.0009, 0.46 ** 2 - (d / 2) ** 2)), e = [(sh[0] + h[0]) / 2 - dy / d * out, (sh[1] + h[1]) / 2 + dx / d * out * (dx > 0 ? 1 : 1)];
    if (g < 0.999) { const down = 1 - g; e[0] = L(e[0], (sh[0] + h[0]) / 2 + 0.12, down); e[1] = L(e[1], (sh[1] + h[1]) / 2 - 0.14, down); }
    place(a, [...sh, 0.1], [...e, 0.14]); place(b, [...e, 0.14], [...h, 0.14]); el.position.set(...e, 0.14); hand.position.set(...h, 0.14);
    show(mark, pop(0.62, 0.8, u, 0.05));
    const glad = env(u, 0.64, 0.68, 0.79, 0.82);
    face.look(kf(u, [[0, 0.2], [0.3, 0.3], [0.37, 1], [0.56, 0.9], [0.62, 0], [0.8, 0], [0.88, 0.8], [1, 0.2]]), kf(u, [[0, -0.5], [0.37, -0.9], [0.56, -0.9], [0.62, 0.2], [0.82, 0.2], [0.88, -0.8], [1, -0.5]]), blink(u, 7, 0.18) * (1 - 0.82 * glad));
  } };
}
sketch('shim-bot-drivers--rev', wedger, 1.2, 0.9, 0, 7);

// ---- the gecko: its tail is on a big two-pin plug; it walks off and leaves it, stays awake, then backs up onto it
function gecko() {
  const G = new THREE.Group(), a = '#3cc3cf', b = '#22808f', p = '#e04fa8', q = '#f6a6d6', Y = 0, W0 = '#eef1f8';
  bx(G, '#262b3c', 3.6, 2.0, 0.08, 0, 0, -0.1); for (const [x, y, w, h] of [[-0.95, 0.84, 1.5, 0.05], [0.95, -0.84, 1.5, 0.05]]) bx(G, '#4a4f78', w, h, 0.03, x, y, -0.05);
  const B = grp(G); ball(B, a, 0.25, 0, 0, 0, 1.9, 0.95, 0.6); ball(B, a, 0.2, 0.4, 0, 0, 1.2, 0.9, 0.65); for (const [x, y] of [[-0.12, 0.1], [0.05, -0.08], [0.25, 0.08]]) ball(B, p, 0.06, x, y, 0.125, 1, 1, 0.5);
  const H = grp(B, 0.66, 0, 0.02); ball(H, a, 0.2, 0, 0, 0, 1.35, 1, 0.65); ball(H, a, 0.12, 0.2, 0, 0, 1.2, 1, 0.7);
  const eyes = []; for (const s of [-1, 1]) { eyes.push([ball(H, '#ffe07a', 0.09, 0.04, s * 0.14, 0.08), 1], [ball(H, INK, 0.048, 0.06, s * 0.15, 0.15, 0.6, 1.4, 1), 1.4]); }
  const legs = [[0.34, 1], [0.34, -1], [-0.26, 1], [-0.26, -1]].map(([x, s], i) => { const g = grp(B, x, s * 0.14, -0.02), f = x > 0 ? 1 : -1; rod(g, a, [0, 0, 0], [0.1 * f, s * 0.26, 0.02], 0.07); rod(g, b, [0.1 * f, s * 0.26, 0.02], [0.24 * f, s * 0.42, -0.02], 0.06, 0.045); for (let k = -1.5; k <= 1.5; k++) { const an = s * (0.9 + k * 0.5), ex = 0.24 * f + cos(an) * 0.17 * f, ey = s * 0.42 + sin(an) * 0.17; rod(g, b, [0.24 * f, s * 0.42, -0.02], [ex, ey, -0.02], 0.025); ball(g, q, 0.05, ex, ey, -0.02, 1, 1, 0.5); } return { g, ph: (i === 0 || i === 3) ? 0 : PI }; });
  // the socket: a white block with two dark slots, open towards the tail
  const ROOT = -0.62; bx(B, W0, 0.28, 0.5, 0.2, ROOT + 0.14, 0, 0.06); for (const y of [-0.12, 0.12]) bx(B, INK, 0.21, 0.13, 0.03, ROOT + 0.1, y, 0.155);
  const T = grp(G); T.userData.detached = true; bx(T, W0, 0.2, 0.42, 0.2, -0.1, 0, 0.06); for (const y of [-0.12, 0.12]) bx(T, '#ffc93e', 0.2, 0.085, 0.05, 0.09, y, 0.165);
  const seg = Array.from({ length: 9 }, (_, i) => ball(T, i % 2 ? a : p, 0.165 - i * 0.012, 0, 0, 0, 1.1, 1, 0.8));
  const inn = face(G, 0, 0, 0, 1), click = rays(inn, '#6fdc6a', 8, 0.42, 0.18, 0.065);
  return { G, tick(u) {
    const X0 = 0.05, go = S(0.2, 0.32, u), back = S(0.68, 0.84, u), x = X0 + 0.62 * (go - back), v = env(u, 0.2, 0.23, 0.29, 0.32) + env(u, 0.68, 0.71, 0.81, 0.84), ph = x * 26;
    B.position.set(x, Y, 0.12); B.rotation.z = 0; H.rotation.z = 0.3 * bump(u, 0.03, 0.16) + 0.42 * bump(u, 0.36, 0.5) - 0.42 * bump(u, 0.48, 0.64);
    B.scale.set(1 - 0.06 * bump(u, 0.82, 0.88), 1 + 0.06 * bump(u, 0.82, 0.88), 1);
    legs.forEach((l) => { l.g.rotation.z = 0.32 * sin(ph + l.ph) * v; }); for (const [e, k] of eyes) e.scale.y = k * blink(u, 7, 0.1, 0.5, 0.92);
    T.position.set(X0 + ROOT, Y, 0.12); const amp = 0.45; let sx = -0.24, sy = 0; seg.forEach((o, i) => { o.position.set(sx, sy, 0); const an = amp * (0.1 + i * 0.13) * sin(u * TAU * 3 - i * 0.55); sx -= 0.098 * cos(an); sy -= 0.098 * sin(an); });
    inn.position.set(X0 + ROOT + 0.03, Y, 0.5); click(span(u, 0.835, 0.95));
  } };
}
sketch('gecko--rev', gecko, 1.5, 0, 1, 6.5);

// ---- the unknown device: its screen shows the yellow sign; a disc drops into its slot, the sign pops, a face comes up and it hops
function unknownDevice() {
  const { G, R } = stage(0.42), B = grp(R), OFF = '#646b80', OFF2 = '#4a5064';
  const tint = [], part = (o, off, on) => { own(o); tint.push([o, off, on]); return o; };
  part(bx(B, OFF, 1.06, 0.86, 0.56, 0, 0.43, 0), OFF, MG); for (const z of [-0.17, 0.17]) part(bx(B, OFF2, 1.12, 0.09, 0.26, 0, 0.88, z), OFF2, MG2); for (const s of [-1, 1]) part(bx(B, OFF2, 0.1, 0.09, 0.2, s * 0.51, 0.88, 0), OFF2, MG2); bx(B, INK, 0.95, 0.02, 0.12, 0, 0.87, 0);
  const scr = part(bx(B, '#10131d', 0.9, 0.66, 0.04, 0, 0.42, 0.29), '#10131d', '#0e4a55');
  const sign = grp(B, 0, 0.42, 0.33); sign.userData.detached = true; outline(sign, '#ffd23e', [[-0.36, -0.29], [0.36, -0.29], [0.4, -0.22], [0.05, 0.32], [-0.05, 0.32], [-0.4, -0.22]], 1).position.z = 0; bx(sign, INK, 0.085, 0.24, 0.05, 0, 0.03, 0.06); bx(sign, INK, 0.085, 0.08, 0.05, 0, -0.19, 0.06);
  const eyes = [-0.2, 0.2].map((x) => eye(B, [x, 0.5, 0.31], 0.135)), smile = tube(B, WH, [[-0.13, 0.26, 0.325], [0, 0.2, 0.325], [0.13, 0.26, 0.325]], 0.03);
  const legs = [-1, 1].map((s) => ({ s, l: leg(R, '#8a6a92', '#8a93a8', 0.065) })), arms = [-1, 1].map((s) => { const g = grp(B, s * 0.54, 0.5, 0.05); const r = part(rod(g, OFF2, [0, 0, 0], [0, -0.36, 0], 0.06), OFF2, CY2), h = part(ball(g, OFF, 0.1, 0, -0.38, 0), OFF, CY); return { s, g }; });
  R.children.filter((o) => o.isGroup && o !== B).forEach((g) => g.children.forEach((o, i) => part(o, i === 3 ? OFF : OFF2, i === 3 ? CY : CY2)));
  const disc = prop(B), cyl = (c, r, h, z) => { const o = add(disc, new THREE.CylinderGeometry(r, r, h, 32), c, 0, 0, z); o.rotation.x = PI / 2; return o; }; cyl('#e3eaf8', 0.4, 0.05, 0); for (const [a, c] of [[0.75, '#8fe9ff'], [1.05, '#ffb3f3'], [0.75 + PI, '#8fe9ff'], [1.05 + PI, '#ffb3f3']]) { const q = new THREE.Shape(); q.moveTo(0, 0); q.lineTo(cos(a) * 0.38, sin(a) * 0.38); q.lineTo(cos(a + 0.3) * 0.38, sin(a + 0.3) * 0.38); add(disc, new THREE.ExtrudeGeometry(q, { depth: 0.07, bevelEnabled: false }), c, 0, 0, -0.035); } cyl('#9aa4bd', 0.13, 0.09, 0); cyl(INK, 0.06, 0.11, 0);
  return { G, tick(u) {
    const on = S(0.33, 0.38, u) * (1 - S(0.88, 0.93, u)), up = S(0.36, 0.43, u) * (1 - S(0.87, 0.95, u)), dance = env(u, 0.42, 0.45, 0.78, 0.81), n = Math.abs(sin((u - 0.42) / 0.39 * PI * 4)) * dance;
    tint.forEach(([o, a, b]) => mix(o, a, b, on));
    const x = 0.24 * sin((u - 0.42) / 0.39 * TAU) * dance, y = L(0.02, 0.36, up) + n * 0.24;
    B.position.set(x, y, 0); B.rotation.z = 0.1 * sin((u - 0.42) / 0.39 * TAU * 2) * dance; const sq = bump(u, 0.27, 0.34) * 0.08; B.scale.set(1 + sq * 0.6, 1 - sq, 1);
    legs.forEach(({ s, l }) => l([x + s * 0.26, y + 0.04, L(0.2, 0, up)], [x + s * L(0.42, 0.28, up), n * 0.22, L(0.62, 0.06, up)], s * 0.04));
    arms.forEach(({ s, g }) => { g.rotation.z = s * (L(0.12, 2.3, S(0.4, 0.45, u) * (1 - S(0.78, 0.84, u))) + 0.25 * sin(u * TAU * 12) * dance); });
    // the disc: falls in, rides inside, is pushed out again at the end
    const dy = kf(u, [[0, 1.75], [0.1, 1.75], [0.2, 1.24], [0.23, 1.24], [0.3, 0.44], [0.8, 0.44], [0.87, 1.24], [0.97, 1.8], [1, 1.8]]); disc.position.set(0, dy, 0); size(disc, S(0.04, 0.1, u) * (1 - S(0.91, 0.97, u))); disc.visible = disc.visible && dy > 0.45;
    const lit = 1 - S(0.33, 0.36, u) + S(0.93, 0.97, u), blip = 1 + 0.35 * bump(u, 0.31, 0.36) ; show(sign, lit * blip);
    eyes.forEach((e) => { const k = S(0.36, 0.39, u) * (1 - S(0.88, 0.92, u)); e.look(0.5 * sin((u - 0.42) / 0.39 * TAU) * dance, 0.1, max(0.05, k * blink(u, 7, 0.6))); e.e.visible = k > 0.05; }); size(smile, S(0.36, 0.39, u) * (1 - S(0.86, 0.9, u)));
  } };
}
sketch('unknown-device-drivers', unknownDevice, 1.28, 0.94, 0, 7);

// ---- the reel: throws a parcel, gets it back broken, takes the spare off its own head and throws that
function reel() {
  const { G, R } = stage(), AX = -0.62, AY = 0.86, TW = -0.46, drum = grp(R), legs = [leg(R, MG, WH, 0.07), leg(R, MG, WH, 0.07)];
  const axle = grp(drum); axle.rotation.y = TW;
  const disc = (p, c, r, h, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, h, 28), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  disc(axle, '#cdd3e6', 0.47, 0.09, -0.27); disc(axle, '#2fb5b0', 0.33, 0.46, 0); for (const z of [-0.16, -0.06, 0.04, 0.14]) add(axle, new THREE.TorusGeometry(0.335, 0.022, 6, 32), '#8ff5e8', 0, 0, z);
  disc(axle, WH, 0.47, 0.09, 0.27); const eyes = [-0.16, 0.16].map((x) => { const g = grp(axle, x, 0.1, 0.32); ball(g, INK, 0.085, 0, 0, 0, 1, 1.25, 0.4); ball(g, '#ffffff', 0.03, 0.025, 0.045, 0.03, 1, 1, 0.5); return g; });
  const mouth = grp(axle, 0, -0.15, 0.325); tube(mouth, INK, [[-0.13, 0.04, 0], [0, -0.05, 0], [0.13, 0.04, 0]], 0.026);
  // the arm runs round between the two discs and sticks out past the rim
  const crank = grp(axle, 0, 0, 0.08), arm = link(crank, MG, 0.06), hand = ball(crank, MG, 0.105, 0, 0, 0);
  const parcel = (c, rib) => { const g = prop(R), v = grp(g); v.rotation.y = -0.4; const a = own(bx(v, c, 0.34, 0.3, 0.28, 0, 0, 0)), b = bx(v, rib, 0.36, 0.07, 0.3, 0, 0, 0), d = bx(v, rib, 0.08, 0.32, 0.3, 0, 0, 0); return { g, a }; };
  const one = parcel(MG, WH), two = parcel('#ffd0f7', '#d23fd2'), crack = grp(one.g, 0, 0, 0.21); for (const [a, b] of [[[0.05, 0.17], [-0.07, 0.04]], [[-0.07, 0.04], [0.07, -0.04]], [[0.07, -0.04], [-0.03, -0.17]]]) rod(crack, INK, [...a, 0], [...b, 0], 0.032);
  const cord = link(prop(R), '#3fe0d0', 0.03), h = sg(R, 1.12, 1.08, 0.14, 0.55), no = cross(h, '#ff5a52', 0.62), yes = tickSign(h, '#6fdc6a', 0.68);
  const HOLD = -0.12, UPA = PI / 2;
  return { G, tick(u) {
    const tilt = kf(u, [[0, 0], [0.04, 0.12], [0.09, -0.12], [0.2, 0], [0.63, 0], [0.67, 0.12], [0.72, -0.12], [0.8, 0], [1, 0]]);
    drum.position.set(AX, AY + sin(u * TAU * 4) * 0.012 - 0.06 * bump(u, 0.36, 0.46) + 0.1 * bump(u, 0.83, 0.89), 0); drum.rotation.z = tilt;
    legs.forEach((l, i) => { const k = i ? 1 : -1; l([AX + k * 0.18, drum.position.y - 0.36, 0], [AX + k * 0.3, 0, 0.1], k * 0.12); });
    const ang = kf(u, [[0, HOLD], [0.045, 0.75], [0.085, -0.3], [0.16, HOLD], [0.4, HOLD], [0.48, UPA], [0.52, UPA], [0.62, HOLD], [0.67, 0.75], [0.71, -0.3], [0.8, HOLD], [1, HOLD]]); crank.rotation.z = ang;
    const hr = kf(u, [[0, 0.68], [0.39, 0.68], [0.43, 0.42], [0.47, 0.42], [0.52, 0.68], [0.83, 0.68], [0.86, 0.42], [0.87, 0.42], [0.96, 0.68], [1, 0.68]]); place(arm, [0.2, 0, 0], [hr, 0, 0]); hand.position.x = hr;
    const sad = env(u, 0.21, 0.24, 0.44, 0.49); mouth.scale.y = 1 - 2 * sad; for (const e of eyes) e.scale.y = blink(u, 7.5, 0.13, 0.58, 0.9);
    // a point on the wheel's face at angle a, distance r, in the reel's own space
    const at = (a, r, z) => { const x0 = cos(a) * r, y0 = sin(a) * r, x1 = x0 * cos(TW) + z * sin(TW), z1 = -x0 * sin(TW) + z * cos(TW); return [drum.position.x + x1 * cos(tilt) - y0 * sin(tilt), drum.position.y + x1 * sin(tilt) + y0 * cos(tilt), z1]; };
    const END = [1.12, 0.52, 0.14], fly = (k, A) => [L(A[0], END[0], k), L(A[1], END[1], k) + sin(PI * k) * 0.12, L(A[2], END[2], k)], mixp = (A, B, k) => A.map((v, i) => L(v, B[i], k));
    const ZP = 0.08, REST = 0.64, held = at(ang, hr + 0.2, ZP), NEAR = [AX + 1.0, 0.55, 0.3], born = S(0.87, 0.96, u);
    const o1 = S(0.07, 0.2, u), b1 = S(0.25, 0.36, u), dr = S(0.35, 0.42, u) ** 1.5; let p1 = fly(o1, held); if (u > 0.24) p1 = mixp(END, NEAR, b1); if (u > 0.6) p1 = at(HOLD, L(0.2, 0.88, born), ZP);
    one.g.position.set(p1[0], u < 0.6 ? L(p1[1], 0.17, dr) : p1[1], p1[2]); one.g.rotation.z = u < 0.6 ? -dr * 1.45 : 0; size(one.g, u < 0.6 ? 1 - S(0.48, 0.54, u) : u > 0.87 ? L(0.4, 1, S(0, 0.5, born)) : 0);
    const hurt = S(0.2, 0.23, u) * (u < 0.6 ? 1 : 0); mix(one.a, MG, '#5d4664', hurt); size(crack, hurt);
    // the spare sits on its head; the arm comes round under it, lifts it off, brings it down and throws it. Both new parcels are pushed out of the reel at the end.
    const o2 = S(0.695, 0.81, u); let p2; if (u < 0.65) p2 = at(ang > UPA - 0.02 || u > 0.48 ? ang : UPA, u < 0.45 ? REST : max(REST, hr + 0.2), ZP); else if (u < 0.86) p2 = fly(o2, held); else p2 = at(UPA, L(0.15, REST, born), ZP);
    two.g.position.set(...p2); size(two.g, u < 0.86 ? 1 - S(0.82, 0.855, u) : u > 0.87 ? L(0.4, 1, S(0, 0.5, born)) : 0);
    const line = u < 0.5 ? [p1, o1 > 0.02 && u < 0.35] : [p2, o2 > 0.02 && u < 0.84]; cord.visible = line[1]; place(cord, [AX + 0.2, AY - 0.26, 0.14], line[1] ? line[0] : NEAR);
    show(no, pop(0.21, 0.4, u, 0.04)); show(yes, pop(0.8, 0.93, u, 0.04));
  } };
}
sketch('replay-reel-bus-fabric--rev', reel, 1.24, 0.86, 0, 7.5);

// ---- the empty answer: the outline of a card (bracket, gold contacts, nothing between); a question comes, FF FF fills it
function emptyCard() {
  const { G, R } = stage(0.42), W = 1.62, H = 0.84, frame = grp(R), legs = [leg(R, MG2, MG2, 0.065), leg(R, MG2, MG2, 0.065)];
  bx(frame, MG, W, 0.11, 0.14, 0, H, 0); bx(frame, MG, W, 0.13, 0.14, 0, 0, 0); bx(frame, MG, 0.11, H + 0.1, 0.14, W / 2 - 0.05, H / 2, 0);
  bx(frame, '#c9cfe0', 0.1, H + 0.46, 0.42, -W / 2, H / 2 - 0.06, 0);
  const pins = [...Array(6)].map((_, i) => own(bx(frame, '#b98a2c', 0.13, 0.26, 0.08, -0.45 + i * 0.18, -0.17, 0)));
  const e = eye(frame, [0.12, H + 0.13, 0.05], 0.17);
  const F = [-0.55, -0.23, 0.17, 0.49].map((x) => { const g = prop(frame, x + 0.02, 0.42, 0); shape(g, '#ffe14a', [[-0.14, -0.3], [-0.02, -0.3], [-0.02, -0.06], [0.1, -0.06], [0.1, 0.05], [-0.02, 0.05], [-0.02, 0.19], [0.15, 0.19], [0.15, 0.3], [-0.14, 0.3]], 0.08, 0, 0, -0.04); return g; });
  const ask = prop(sg(R, 1.06, 1.83, 0.2, 0.42)); { const q = new THREE.Shape(); q.absarc(0, 0.12, 0.24, PI, -PI / 2, true); q.lineTo(0, -0.02); q.absarc(0, 0.12, 0.1, -PI / 2, PI, false); q.closePath(); add(ask, new THREE.ExtrudeGeometry(q, { depth: 0.1, bevelEnabled: false }), '#9ff0ff'); bx(ask, '#9ff0ff', 0.14, 0.14, 0.1, 0, -0.13, 0.05); bx(ask, '#9ff0ff', 0.14, 0.14, 0.1, 0, -0.34, 0.05); }
  return { G, tick(u) {
    const x = -0.02, y = 0.5 + 0.012 * sin(u * TAU * 4) + 0.12 * bump(u, 0.44, 0.52) - 0.05 * bump(u, 0.38, 0.46), lean = -0.07 * env(u, 0.2, 0.26, 0.38, 0.44), tap = env(u, 0.02, 0.05, 0.16, 0.2) + env(u, 0.84, 0.87, 0.95, 0.99);
    frame.position.set(x, y, 0); frame.rotation.z = lean + 0.045 * sin(u * TAU * 8) * tap;
    legs.forEach((l, i) => { const k = i ? 1 : -1; l([x + k * 0.62, y - 0.02, 0], [x + k * 0.62, max(0, k * sin(u * TAU * 8)) * 0.1 * tap, 0.06], k * 0.06); });
    show(ask, pop(0.2, 0.43, u, 0.05)); ask.rotation.z = 0.1 * sin(u * TAU * 6);
    const lit = env(u, 0.45, 0.48, 0.8, 0.84); pins.forEach((o) => mix(o, '#b98a2c', '#fff3a0', lit)); F.forEach((g, i) => size(g, 1.02 * pop(0.45 + i * 0.012, 0.84, u, 0.045)));
    e.look(kf(u, [[0, 0], [0.08, -0.9], [0.17, -0.2], [0.24, 0.9], [0.42, 0.9], [0.48, 0], [0.84, 0], [0.9, -0.6], [1, 0]]), kf(u, [[0, 0], [0.24, 0.8], [0.42, 0.8], [0.5, -0.8], [0.62, -0.2], [0.84, 0], [1, 0]]), blink(u, 6.5, 0.13, 0.66, 0.92));
  } };
}
sketch('all-ones-bus-fabric--rev', emptyCard, 1.3, 0.98, 0, 6.5);

// ---- eels: the same face and the same spots in both forms; a dark one and a pale one, always opposite
const EEL = { dark: ['#5b2f6e', '#f0b23c'], pale: ['#f6d77a', '#8a3f66'] };
// a smooth tapering body with a fin along its back and round a pointed tail, a long jawed head with gill slits
function eel(G, tone, r) {
  const [c, spot] = EEL[tone], fin = tone === 'dark' ? '#8a4aa8' : '#e8a640', N = 28, K = 10;
  const mk = (n, rows, col, close) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * rows * 3), 3)); const ix = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < rows - (close ? 0 : 1); j++) { const a = i * rows + j, b = i * rows + (j + 1) % rows; ix.push(a, a + rows, b, b, a + rows, b + rows); } geo.setIndex(ix); const o = add(G, geo, col); o.frustumCulled = false; return geo; };
  const body = mk(N, K, c, true), back = mk(N, 2, fin), belly = mk(N, 2, fin);
  const dots = [0.2, 0.38, 0.56, 0.72].map((t) => ({ t, o: [-1, 1].map((s) => ({ s, m: ball(G, spot, r * 0.3, 0, 0, 0) })) }));
  const head = grp(G); ball(head, c, r * 1.25, 0, 0, 0, 1.35, 1, 1);
  ball(head, c, r * 0.75, r * 1.45, r * 0.12, 0, 1.6, 0.65, 0.95); ball(head, c, r * 0.6, r * 1.2, -r * 0.82, 0, 1.55, 0.42, 0.9); ball(head, '#2a0f22', r * 0.6, r * 1.2, -r * 0.45, 0, 1.55, 0.35, 0.92);
  for (const s of [-1, 1]) { for (const x of [1.45, 1.85]) rod(head, '#ffffff', [r * x, -r * 0.22, s * r * 0.55], [r * x, -r * 0.6, s * r * 0.55], r * 0.11, 0.004); for (const k of []) tube(head, '#1c0a18', [[-r * (0.3 + k * 0.32), r * 0.5, s * r * 1.1], [-r * (0.5 + k * 0.32), 0, s * r * 1.22], [-r * (0.3 + k * 0.32), -r * 0.5, s * r * 1.1]], r * 0.06); }
  const eyes = [-1, 1].map((s) => { const g = grp(head, r * 0.55, r * 0.62, s * r * 0.95), o = grp(g), sh = grp(g); ball(o, '#ffffff', r * 0.62, 0, 0, 0); ball(o, INK, r * 0.34, r * 0.18, 0, s * r * 0.4); ball(o, '#ffffff', r * 0.1, r * 0.32, r * 0.14, s * r * 0.68);
    ball(sh, c, r * 0.64, 0, 0, 0); tube(sh, tone === 'dark' ? '#ffffff' : '#2a0f22', [[-r * 0.55, r * 0.08, s * r * 0.55], [0, -r * 0.22, s * r * 0.72], [r * 0.55, r * 0.08, s * r * 0.55]], r * 0.12);
    return (k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.3; sh.visible = k <= 0.3; }; });
  const update = (at, up, sc = 1) => {
    const P = [...Array(N)].map((_, i) => new THREE.Vector3(...at(i / (N - 1))));
    const fr = P.map((q, i) => { const T = P[max(0, i - 1)].clone().sub(P[min(N - 1, i + 1)]).normalize(), U = new THREE.Vector3(...up(i / (N - 1))); U.addScaledVector(T, -U.dot(T)).normalize(); return { T, U, Z: T.clone().cross(U) }; });
    const rad = (t) => r * sc * (1.05 - 0.8 * t * t);
    const A = body.attributes.position, F = back.attributes.position, L = belly.attributes.position, v = new THREE.Vector3();
    P.forEach((q, i) => { const t = i / (N - 1), R = rad(t), { U, Z } = fr[i];
      for (let j = 0; j < K; j++) { const a = j * TAU / K; v.copy(q).addScaledVector(U, R * cos(a)).addScaledVector(Z, R * sin(a) * 0.85); A.setXYZ(i * K + j, v.x, v.y, v.z); }
      const tail = S(0.62, 0.9, t) * (1 - S(0.9, 1, t) * 0.92), hb = r * sc * (0.85 * S(0.08, 0.3, t) * (1 - S(0.92, 1, t) * 0.9) + 0.75 * tail), hl = r * sc * (0.3 * S(0.45, 0.6, t) * (1 - S(0.92, 1, t) * 0.9) + 1.1 * tail);
      for (const [buf, h, sg] of [[F, hb, 1], [L, hl, -1]]) { v.copy(q).addScaledVector(U, sg * R * 0.7); buf.setXYZ(i * 2, v.x, v.y, v.z); v.copy(q).addScaledVector(U, sg * (R * 0.95 + h)); buf.setXYZ(i * 2 + 1, v.x, v.y, v.z); } });
    for (const g of [body, back, belly]) { g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }
    dots.forEach(({ t, o }) => { const i = Math.round(t * (N - 1)); o.forEach(({ s, m: q }) => { q.position.copy(P[i]).addScaledVector(fr[i].Z, s * rad(t) * 0.75); q.scale.setScalar(1.1 - 0.5 * t); }); });
    head.position.copy(P[0]); head.scale.setScalar(sc); head.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fr[0].T, fr[0].U, fr[0].Z));
  };
  return { head, eyes, update };
}

// mirrored swimmers; the bolt passes through both and throws both down alike, and the arrow between their noses keeps its length
function eelsLane() {
  const G = new THREE.Group(), W = grp(G), E = [eel(W, 'dark', 0.15), eel(W, 'pale', 0.15)], HI = 1.2, LO = 0.86, D = 0.42, GC = '#6fdc6a'; W.rotation.y = 0.5;
  const rule = prop(W, 1.36); bx(rule, GC, 0.075, 2 * D - 0.3, 0.08, 0, 0, 0); for (const s of [-1, 1]) { const h = grp(rule, 0, s * (D - 0.13), 0); outline(h, GC, [[-0.15, -s * 0.08], [0.15, -s * 0.08], [0, s * 0.12]]); bx(rule, GC, 0.4, 0.06, 0.08, -0.04, s * (D + 0.02), 0); }
  const zig = prop(W, -0.22, 0, 0.32); outline(zig, '#fff27a', [[0.16, 1.02], [-0.2, 0.2], [0.02, 0.2], [-0.24, -0.98], [0.26, 0.38], [0.04, 0.38], [0.4, 1.02]], 1);
  return { G, tick(u) {
    const Y = kf(u, [[0, HI], [0.41, HI], [0.48, LO], [0.68, LO], [0.86, HI], [1, HI]]), shake = bump(u, 0.42, 0.56) * sin(u * TAU * 32) * 0.03, hurt = env(u, 0.41, 0.44, 0.64, 0.68);
    E.forEach((e, j) => { const s = j ? -1 : 1; e.update((t) => [0.78 - 1.98 * t + shake, Y + s * (D + 0.17 * sin(t * 8.5 - u * TAU * 4) * S(0, 0.4, t)), 0], () => [0, s, 0]); e.eyes.forEach((q) => q((1 - hurt) * blink(u, 6, 0.2, 0.92))); });
    rule.position.y = Y; const k = env(u, 0.36, 0.385, 0.47, 0.5); zig.visible = k > 0.02; zig.scale.set(max(0.001, k), max(0.001, k), 1); zig.position.y = 1.1;
  } };
}
sketch('eels-bus-fabric--rev', eelsLane, 1.45, 1.05, 0, 6);

function peye(p, x, y, z, r, white = PALE) { const g = grp(p, x, y, z); ball(g, white, r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.62, 0, z > 0 ? r * 0.22 : -r * 0.22); ball(g, '#ffffff', r * 0.18, r * 1.14, r * 0.2, z > 0 ? r * 0.3 : -r * 0.3); return g; }
const CA = '#f28c38', CB = '#ffd9a0', CL = '#a33d2a';
function chead(p, r) {
  const H = grp(p); ball(H, CA, r, 0, 0, 0); for (const s of [-1, 1]) peye(H, r * 0.62, r * 0.45, s * r * 0.55, r * 0.46, '#ffffff');
  const f = [-1, 1].map((s) => { const g = grp(H, r * 0.2, r * 0.8, s * r * 0.35); tube(g, CL, [[0, 0, 0], [r * 0.3, r * 0.9, s * r * 0.4], [r * 1.0, r * 1.15, s * r * 0.7]], r * 0.11); ball(g, CB, r * 0.24, r * 1.0, r * 1.15, s * r * 0.7); return g; });
  return { H, f };
}
function cleg(p, s, r, len, col = CL) { const g = grp(p, 0, -r * 0.3, s * r * 0.7); const a = rod(g, col, [0, 0, 0], [0, 0.04, s * len * 0.7], 0.035); const b = rod(g, col, [0, 0.04, s * len * 0.7], [0.03, -len * 0.75, s * len], 0.035, 0.022); return { g, a, b }; }
// ---- sixteen body rings, sixteen lanes: the last eight go dead and drop off, and its tag turns from x16 to x8
const DIG = { 1: 'bc', 6: 'afgedc', 8: 'abcdefg' };
function word(p, c, text) { const g = grp(p), W = [...text].map((t) => (t === '1' ? 0.13 : 0.25)), tot = W.reduce((a, b) => a + b) + 0.08 * (W.length - 1); let x = -tot / 2; const w = 0.075;
  [...text].forEach((t, i) => { const o = grp(g, x + W[i] / 2, 0, 0), a = W[i] / 2 - w / 2; x += W[i] + 0.08;
    if (t === 'x') for (const s of [-1, 1]) bx(o, c, 0.32, w, 0.03, 0, -0.06, 0).rotation.z = s * TAU / 8; else if (t === '1') { bx(o, c, 0.085, 0.42, 0.03, 0.02, 0, 0); bx(o, c, 0.1, w, 0.03, -0.04, 0.15, 0).rotation.z = 0.6; }
    else for (const q of DIG[t]) { if ('agd'.includes(q)) bx(o, c, W[i], w, 0.03, 0, { a: 0.172, g: 0, d: -0.172 }[q], 0); else bx(o, c, w, 0.24, 0.03, 'bc'.includes(q) ? a : -a, 'bf'.includes(q) ? 0.09 : -0.09, 0); } }); return g; }
function centipede() {
  const G = new THREE.Group(), N = 16, segs = [];
  for (let i = 0; i < N; i++) { const g = grp(G), lit = ball(g, i % 2 ? CA : CB, 0.18, 0, 0, 0, 0.5, 1, 1.05); own(lit); const legs = [-1, 1].map((s) => ({ s, ...cleg(g, s, 0.18, 0.24) })); segs.push({ g, lit, legs }); }
  const head = chead(G, 0.26), slats = [0, 1, 2, 3, 4].map(() => prop(G)); slats.forEach((g) => bx(g, '#2f6d74', 0.22, 0.02, 0.95, 0, -0.02, 0));
  const post = grp(G); rod(post, '#8b90a6', [0, 0, 0], [0, 0.34, 0], 0.035); const tag = grp(post, 0, 0.58, 0); tag.rotation.y = 0.5; const plate = grp(tag); bx(plate, WH, 1.02, 0.6, 0.06, 0, 0, 0); const t16 = word(plate, INK, 'x16'), t8 = word(plate, '#c8283c', 'x8'); t16.position.z = t8.position.z = 0.045;
  const snap = rays(sg(G, -0.1, 0.42, 0.4), '#ffe14a', 6, 0.32, 0.15, 0.06), join = rays(sg(G, -0.1, 0.42, 0.4), '#6fdc6a', 6, 0.32, 0.15, 0.06);
  return { G, tick(u) {
    const apart = S(0.33, 0.45, u) * (1 - S(0.7, 0.82, u)), grey = u < 0.6 ? (u < 0.17 ? 0 : u < 0.31 ? 0.5 - 0.5 * cos((u - 0.17) / 0.14 * TAU * 2.5) : 1) : 1 - S(0.81, 0.85, u), off = S(0.29, 0.34, u) * (1 - S(0.82, 0.86, u));
    slats.forEach((g, i) => { const x = ((i * 0.56 - u * 2.8 * 2) % 2.8 + 2.8) % 2.8 - 1.4; g.position.x = x; g.scale.set(1, 1, max(0.001, S(-1.4, -1.2, x) * (1 - S(1.2, 1.4, x)))); });
    segs.forEach((q, i) => { const rear = i >= 8, d = rear ? off : 0, gr = rear ? grey : 0, ph = u * TAU * 7 - i * 0.8;
      q.g.position.set(0.94 - (i + 1) * 0.135 + (rear ? -0.24 : 0.24) * apart, 0.28 - 0.11 * d, 0.08 * sin(u * TAU * 3 - i * 0.45) * (1 - d)); mix(q.lit, i % 2 ? CA : CB, i % 2 ? '#5d6275' : '#8b90a6', gr);
      q.legs.forEach((l) => { const k = ph + (l.s > 0 ? PI : 0); l.g.rotation.y = 0.55 * sin(k) * (1 - d); l.g.rotation.x = -l.s * (max(0, cos(k)) * 0.35 * (1 - d) + 1.7 * d); l.a.material = l.b.material = m(gr > 0.5 ? '#6a6f84' : CL); }); });
    post.position.copy(segs[5].g.position); post.position.y += 0.12;
    const look = env(u, 0.47, 0.52, 0.6, 0.65); head.H.position.set(1.04 + 0.24 * apart, 0.36 + 0.02 * sin(u * TAU * 7), 0.08 * sin(u * TAU * 3 + 0.4)); head.H.rotation.y = -look * 2.0; head.f.forEach((f, i) => { f.rotation.z = 0.22 * sin(u * TAU * 4 + i * 2); });
    const few = u > 0.375 && u < 0.86, turn = u < 0.6 ? S(0.34, 0.41, u) : S(0.825, 0.895, u); t16.visible = !few; t8.visible = few; plate.scale.set(max(0.06, Math.abs(cos(turn * PI))), 1, 1);
    snap(span(u, 0.33, 0.43)); join(span(u, 0.82, 0.93));
  } };
}
sketch('centipede-bus-fabric--rev', centipede, 1.5, 0.72, 0, 7.5);

// ---- the sagging card: a big graphics card droops at its free end; a little stand steps under it and pushes it level again
function saggingCard() {
  const { G, R } = stage(0.42), Y = 1.0, X = -1.12, FLOOR = -0.2;
  bx(R, '#1d4a50', 2.9, 2.2, 0.08, 0.16, 0.9, -0.34); bx(R, '#2a5f66', 2.9, 0.07, 0.8, 0.16, FLOOR - 0.035, 0.02); bx(R, '#c9cfe0', 0.13, 1.5, 0.62, X - 0.08, 1.0, -0.05);
  bx(R, '#0b1518', 2.3, 0.24, 0.34, 0.16, Y + 0.6, -0.14); bx(R, '#7f9aa6', 2.3, 0.05, 0.36, 0.16, Y + 0.72, -0.14);
  const seg = []; let par = grp(R, X, Y, 0.08);
  for (let i = 0; i < 3; i++) { const g = grp(par, i ? 0.72 : 0, 0, 0); bx(g, MG2, 0.74, 0.8, 0.3, 0.37, 0, 0); bx(g, WH, 0.76, 0.1, 0.32, 0.37, 0.4, 0); bx(g, WH, 0.76, 0.1, 0.32, 0.37, -0.4, 0); if (i < 2) for (let k = 0; k < 4; k++) bx(g, '#ffc93e', 0.11, 0.26, 0.05, 0.13 + k * 0.165, 0.55, -0.1); if (i === 2) bx(g, WH, 0.09, 0.9, 0.32, 0.76, 0, 0);
    const f = grp(g, 0.37, 0, 0.16), o = add(f, new THREE.CylinderGeometry(0.33, 0.33, 0.05, 28), INK, 0, 0, 0); o.rotation.x = PI / 2; const rot = grp(f, 0, 0, 0.045); for (let k = 0; k < 7; k++) { const b = grp(rot); b.rotation.z = k * TAU / 7; bx(b, CY2, 0.17, 0.12, 0.03, 0.22, 0, 0).rotation.z = 0.35; }
    seg.push({ g, rot, e: eye(f, [0, 0, 0.08], 0.17) }); par = g; }
  const ST = grp(R, 0, FLOOR, 0.08), feet = [-1, 1].map((k) => ball(ST, CY, 0.09, k * 0.1, 0.06, 0, 1.3, 0.7, 1)), post = link(ST, '#ffc93e', 0.055), cap = bx(ST, '#ffc93e', 0.36, 0.07, 0.3, 0, 0, 0); bx(ST, '#c98a2a', 0.2, 0.2, 0.2, 0, 0.18, 0); ST.userData.detached = true; const v = new THREE.Vector3();
  return { G, tick(u) {
    const sag = kf(u, [[0, 0], [0.09, 0], [0.36, 1], [0.58, 1], [0.7, -0.06], [0.74, 0], [1, 0]]), low = kf(u, [[0, 0], [0.04, 0], [0.09, 1], [0.54, 1], [0.58, 0], [1, 0]]);
    seg.forEach(({ g, rot, e }, i) => { g.rotation.z = -[0.05, 0.08, 0.11][i] * sag; rot.rotation.z = -u * 3 * TAU;
      e.look(kf(u, [[0, 0], [0.08, 0.4], [0.36, 0.7], [0.58, 0.7], [0.72, 0], [1, 0]]), kf(u, [[0, 0.1], [0.1, -0.5], [0.36, -0.9], [0.58, -0.9], [0.72, 0.3], [1, 0.1]]), kf(u, [[0, 1], [0.1, 1], [0.36, 0.5], [0.58, 0.5], [0.68, 1.08], [0.74, 1], [1, 1]]) * blink(u, 7, 0.86)); });
    G.updateMatrixWorld(true); const c = R.worldToLocal(seg[2].g.localToWorld(v.set(0.42, -0.45, 0))), x = kf(u, [[0, 0.74], [0.09, 0.74], [0.2, 1.4], [0.42, 1.4], [0.54, 0.74], [1, 0.74]]), walk = env(u, 0.09, 0.11, 0.18, 0.2) + env(u, 0.42, 0.44, 0.52, 0.54);
    const top = L(c.y - FLOOR - 0.03, 0.34, low); ST.position.x = x; cap.position.y = top; place(post, [0, 0.12, 0], [0, top, 0]); feet.forEach((f, i) => { f.position.y = 0.06 + max(0, sin(u * TAU * 22 + i * PI)) * 0.07 * walk; });
  } };
}
sketch('sagging-card-bus-fabric', saggingCard, 1.38, 0.88, 0, 7);

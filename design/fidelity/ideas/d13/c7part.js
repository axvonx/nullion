// Copied from ideas/c7/sketches.js, redrawn with signs.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { bang, cross, tick, show, pop } from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [0, 1, 2].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * b[k] + t * t * c[k]); });
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
const disc = (p, c, r, h, x, y, z, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, h, 24), c, x, y, z);
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => o.scale.setScalar(max(0.001, k));
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** an eye looking along +z of its own group; look(x, y) moves the pupil, shut(k) closes it */
function eye(p, x, y, z, r) { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const pu = ball(e, INK, r * 0.52, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look: (a, b) => pu.position.set(a * r * 0.45, b * r * 0.45, r * 0.52), open: (k) => (e.scale.y = max(0.1, k)) }; }
/** a foot that stays put on the floor while the body goes on: d = way walked so far, o = its share of the stride */
function step(d, stride, o) { const s = d / stride + o, n = floor(s), f = s - n, k = S(0, 0.5, f); return { x: (n - o + 0.75 - (1 - k)) * stride - d, lift: f < 0.5 ? sin(PI * f * 2) : 0 }; }
/** a flat musical note */
const note = (p, c) => { const g = loose(grp(p)); ball(g, c, 0.09, 0, 0, 0, 1.25, 0.9, 0.7); rod(g, c, [0.08, 0, 0], [0.08, 0.27, 0], 0.028); rod(g, c, [0.08, 0.27, 0], [0.19, 0.18, 0], 0.028); return g; };
const flyNote = (n, k, from, dx, dy) => { const c = min(1, max(0, k)); n.position.set(from[0] + dx * c, from[1] + dy * c + 0.05 * sin(c * 9), from[2]); size(n, k > 0 && k < 1 ? sin(PI * c) ** 0.6 * 1.15 : 0); n.rotation.z = 0.3 * sin(c * 7); };

// ---- metronome toddler
function metronome() {
  const { G, R } = stage(0.55); const WD = '#b05a28', WD2 = '#e09a4a', BRS = '#ffe27a';
  const P = grp(R), Y = grp(P), B = grp(Y);
  const body = add(B, new THREE.CylinderGeometry(0.2, 0.64, 1.15, 4), WD, 0, 0.78, 0); body.rotation.y = PI / 4;
  bx(B, WD2, 0.98, 0.1, 0.98, 0, 0.25, 0); bx(B, WD2, 0.3, 0.1, 0.3, 0, 1.39, 0);
  const face = grp(B, 0, 0.74, 0.33); face.rotation.x = -0.3; const eyes = [-0.14, 0.14].map((x) => eye(face, x, 0.05, 0.02, 0.12)); tube(face, INK, [[-0.07, -0.15, 0.06], [0, -0.19, 0.07], [0.07, -0.15, 0.06]], 0.022);
  const arm = grp(B, 0, 1.43, 0); rod(arm, BRS, [0, 0, 0], [0, 0.74, 0], 0.045); ball(arm, BRS, 0.07, 0, 0, 0); bx(arm, BRS, 0.28, 0.2, 0.15, 0, 0.54, 0); ball(arm, BRS, 0.08, 0, 0.74, 0);
  const feet = [-1, 1].map((k) => ({ k, f: ball(Y, BRS, 0.13, 0, 0, 0, 1.7, 0.65, 1.2), leg: link(Y, WD2, 0.07) }));
  // the click: two short strokes past the weight, on the side the arm has just reached
  const clicks = [-1, 1].map((k) => { const g = loose(grp(B, 0, 1.43, 0)); for (const [a, r] of [[0.46, 0.66], [0.98, 0.66]]) rod(g, '#ffffff', [k * sin(a) * r, cos(a) * r, 0], [k * sin(a) * (r + 0.27), cos(a) * (r + 0.27), 0], 0.042); return { g, k }; });
  const STR = 0.56;
  return { G, tick(u) {
    const t = u * 12; // ticks, half a second each
    const d = kf(u, [[0, 0], [4 / 12, 2 * STR], [7 / 12, 2 * STR], [11 / 12, 4 * STR]]);
    P.position.x = kf(u, [[0, -0.55], [4 / 12, 0.55], [7 / 12, 0.55], [11 / 12, -0.55]]);
    const hop = sin(PI * S(5.1 / 12, 6.1 / 12, u)) + 0.3 * (sin(PI * S(6.3 / 12, 7 / 12, u)) + sin(PI * S(11.1 / 12, 11.9 / 12, u)));
    const squash = bump(u, 4.7 / 12, 5.2 / 12) + bump(u, 6 / 12, 6.5 / 12);
    Y.position.y = 0.32 * hop;
    const swing = sin(PI * t);
    arm.rotation.z = -0.72 * swing;
    clicks.forEach(({ g, k }) => show(g, S(0.86, 0.98, k * swing)));
    B.rotation.z = -0.06 * swing; B.scale.set(1 + 0.1 * squash, 1 - 0.14 * squash, 1 + 0.1 * squash);
    B.position.y = 0.04 * swing * swing + 0.14;
    feet.forEach(({ k, f, leg }) => { const s = step(d, STR, k > 0 ? 0 : 0.5), fy = 0.085 + 0.16 * s.lift; f.position.set(s.x + 0.08, fy, k * 0.27); place(leg, [0, 0.24 + B.position.y, k * 0.24], [s.x, fy, k * 0.27]); });
    eyes.forEach((e) => { e.look(0.7 * swing, 0.7 * bump(u, 5 / 12, 6 / 12)); e.open(blink(u, 6, 0.2, 0.7)); });
  } };
}
sketch('metronome-toddler-me-minix-kern--sign', metronome, 1.55, 1.3, 0, 6);

// ---- the hourglass: strolls while the sand runs, cartwheels to turn itself over
function sandglass() {
  const { G, R } = stage(0.55); const BR = '#e0a23c', ST = '#c9d0e6', SA = '#8ff0ff', GY = 1.08;
  const RN = grp(R), Y = grp(RN);
  const hub = grp(Y), glass = grp(hub);
  for (const y of [-0.55, 0.55]) disc(glass, BR, 0.42, 0.11, 0, y, 0);
  for (const x of [-1, 1]) tube(glass, '#eefaff', [[x * 0.36, 0.5, 0], [x * 0.33, 0.3, 0], [x * 0.085, 0.04, 0], [x * 0.085, -0.04, 0], [x * 0.33, -0.3, 0], [x * 0.36, -0.5, 0]], 0.062);
  rod(glass, BR, [0, -0.55, -0.36], [0, 0.55, -0.36], 0.04);
  for (const k of [-1, 1]) ball(glass, BR, 0.15, 0, k * 0.65, 0, 1.2, 0.8, 1.2);
  const wall = (y) => { const a = Math.abs(y); return a < 0.3 ? L(0.075, 0.3, max(0, a - 0.04) / 0.26) : 0.31; };
  const sand = [0, 1].map(() => add(glass, new THREE.CylinderGeometry(0.2, 0.2, 1, 20), SA));
  const span = (o, a, b) => { const h = b - a; o.geometry.dispose(); o.geometry = new THREE.CylinderGeometry(wall(b), wall(a), max(0.001, h), 20); o.position.y = (a + b) / 2; size(o, S(0, 0.06, h)); };
  const stream = rod(glass, SA, [0, 0.04, 0], [0, -0.49, 0], 0.02);
  rod(hub, BR, [0, 0, -0.5], [0, 0, 0.42], 0.05); ball(hub, BR, 0.14, 0, 0, 0.42); const ey = eye(hub, 0, 0, 0.53, 0.125);
  const legs = [-1, 1].map((k) => ({ k, draw: limb(Y, '#a9661f', 0.065, 2), foot: ball(Y, BR, 0.13, 0, 0, 0, 1.7, 0.6, 1.1) }));
  const STR = 0.4, FULL = 0.34;
  return { G, tick(u) {
    // out to the right while the sand runs, turns itself over, then round and home
    const d = kf(u, [[0.02, 0], [0.36, 2 * STR], [0.62, 2 * STR], [0.9, 4 * STR]]);
    RN.position.x = kf(u, [[0.02, -0.4], [0.36, 0.4], [0.62, 0.4], [0.9, -0.4]]);
    const walking = env(u, 0.02, 0.06, 0.32, 0.36) + env(u, 0.62, 0.66, 0.86, 0.9);
    const flip = S(0.43, 0.56, u), hop = sin(PI * S(0.42, 0.58, u));
    const gy = GY - 0.12 * bump(u, 0.36, 0.43) - 0.1 * bump(u, 0.56, 0.62) + 0.55 * hop + 0.05 * walking * Math.abs(sin(PI * d / STR * 2)) + 0.012 * sin(u * TAU * 7);
    hub.position.y = gy; hub.rotation.z = -0.1 * walking;
    glass.rotation.z = u < 0.56 ? -PI * flip : 0;
    // sand: f = how much is still up
    const f = u < 0.56 ? 1 - S(-0.1, 0.38, u) : 1 - S(0.54, 1.12, u);
    const g = u < 0.56 ? f : (u < 0.9 ? f : f);
    const up = u < 0.12 ? 1 - S(-0.1, 0.38, u + 1) * 0 : 0;
    // the loop: after the turn all the sand is up; it runs out by the next cartwheel
    const run = u >= 0.56 ? (u - 0.56) / 0.8 : (u + 0.44) / 0.8, a = max(0, 1 - min(1, run));
    span(sand[0], 0.04, 0.04 + FULL * a);
    if (u < 0.56) { const fall = S(0.44, 0.55, u), lo = L(-0.49, -0.04 - FULL * (1 - a), fall); span(sand[1], lo, lo + FULL * (1 - a)); }
    else span(sand[1], -0.49, -0.49 + FULL * (1 - a));
    stream.scale.x = stream.scale.z = max(0.001, S(0.02, 0.1, a) * (1 - S(0.42, 0.45, u) + S(0.56, 0.59, u)));
    legs.forEach(({ k, draw, foot }) => { const s = step(d, STR, k > 0 ? 0 : 0.5), back = u < 0.6 ? 1 : -1; const fx = k * 0.56 + s.x * back * S(0, 0.06, Math.abs(u - 0.6)) * S(0, 0.04, u) * (1 - S(0.95, 1, u)), fy = 0.08 + 0.14 * s.lift + 0.42 * hop * S(0.44, 0.5, u) * (1 - S(0.52, 0.57, u)); foot.position.set(fx + 0.05 * k, fy, -0.44); draw([[k * 0.06, gy, -0.52], [k * 0.74 + s.x * 0.3, (gy + fy) / 2 - 0.04, -0.52], [fx, fy, -0.44]]); });
    ey.look(kf(u, [[0, 1], [0.34, 1], [0.38, 0], [0.62, 0], [0.66, 1], [1, 1]]), 0.9 * env(u, 0.34, 0.38, 0.42, 0.45)); ey.open(blink(u, 7, 0.2, 0.8) * (1 + 0.25 * bump(u, 0.37, 0.43)));
  } };
}
sketch('sandglass-runner-me-minix-kern--sign', sandglass, 1.3, 1.05, 0, 7);

// ---- the lightning bolt: darts in, folds flat, springs up and out comes a letter that flies on ahead
function bolt() {
  const { G, R } = stage(0.55), Y = '#ffd92e', D = '#c98f0e', INKB = '#3b4a78';
  const B = grp(R), Bd = grp(B, 0, 0.3, 0); // Bd: the bolt, squashed about its lower tip
  const K = 1.6, P = [[0.22, 0.5], [-0.36, -0.08], [-0.05, -0.08], [-0.17, -0.5], [0.38, 0.14], [0.06, 0.14]].map(([x, y]) => new THREE.Vector2(x * K, (y + 0.5) * K));
  const geo = new THREE.ExtrudeGeometry(new THREE.Shape(P), { depth: 0.24, bevelEnabled: false }); geo.translate(0, 0, -0.12); add(Bd, geo, Y);
  const ey = eye(Bd, 0.0, 0.93, 0.15, 0.17);
  const legs = [-1, 1].map((k) => ({ k, draw: limb(B, D, 0.065, 2), foot: ball(B, D, 0.12, 0, 0, 0, 1.6, 0.6, 1.1) }));
  const env_ = loose(grp(R)), sheet = grp(env_); bx(sheet, '#ffffff', 0.66, 0.44, 0.06, 0, 0, 0);
  for (const s of [-1, 1]) { rod(sheet, INKB, [s * 0.32, 0.21, 0.045], [0, -0.03, 0.045], 0.028); rod(sheet, INKB, [s * 0.32, -0.21, 0.045], [s * 0.09, -0.04, 0.045], 0.018); }
  ball(sheet, '#e8403c', 0.07, 0, -0.03, 0.06, 1, 1, 0.5);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.85], [0.07, -0.9], [0.17, 0.05], [0.66, 0.05], [0.7, 0.1], [0.84, -0.85]]);
    const dash = env(u, 0.07, 0.1, 0.15, 0.18) - env(u, 0.69, 0.72, 0.8, 0.84);
    const flat = max(env(u, 0.24, 0.32, 0.37, 0.4), 0.3 * bump(u, 0.02, 0.09), 0.3 * bump(u, 0.63, 0.7)) + 0.25 * bump(u, 0.52, 0.58);
    const air = sin(PI * min(1, max(0, (u - 0.39) / 0.11)));
    B.position.set(x, 0.3 * air, 0);
    Bd.position.y = 0.3 - 0.1 * flat; Bd.scale.set(1 + 0.3 * flat, 1 - 0.42 * flat + 0.06 * air, 1); Bd.rotation.z = -0.2 * dash;
    legs.forEach(({ k, draw, foot }) => { const run = Math.abs(dash) * sin(u * TAU * 30 + (k > 0 ? PI : 0)); const fx = -0.24 + k * (0.34 + 0.1 * flat) + 0.12 * run, fy = 0.07 + 0.1 * max(0, run);
      foot.position.set(fx + 0.06, fy, 0); draw([[-0.2 + k * 0.03, Bd.position.y + 0.1, 0], [fx - 0.02 + k * 0.1, 0.24, 0], [fx, fy, 0]]); });
    ey.look(0.8, 0.9 * env(u, 0.42, 0.46, 0.55, 0.62)); ey.open(blink(u, 6, 0.21, 0.9) * (1 - 0.6 * flat));
    // the letter: up out of the top, a beat to be seen, then off ahead
    const up = S(0.4, 0.5, u), away = S(0.58, 0.76, u);
    env_.position.set(0.2 + 1.12 * away, L(1.85, 2.2, up) + 0.3 * air - 0.45 * away * away, 0.2);
    env_.rotation.z = -0.2 * away + 0.06 * sin(u * TAU * 14) * up * (1 - away);
    env_.visible = u > 0.405 && u < 0.775; env_.scale.setScalar(max(0.001, S(0.4, 0.47, u) * (1 + 0.2 * bump(u, 0.46, 0.53)) * (1 - S(0.72, 0.775, u))));
  } };
}
sketch('bolt-press-me-minix-kern--sign', bolt, 1.45, 1.17, 0, 6);

// ---- the fine-work chest: walks, stops, its lens rises and peers at one mote
function cabinet() {
  const { G, R } = stage(0.55), WOOD = '#8a5230', WOOD2 = '#c07a3c', BRASS = '#ffd36a', GLASS = '#aee8ff';
  const P = grp(R), box = grp(P);
  bx(box, WOOD, 1.1, 0.5, 0.62, 0, 0, 0); for (const y of [-0.19, 0.19]) bx(box, BRASS, 1.14, 0.06, 0.66, 0, y, 0); bx(box, INK, 0.94, 0.02, 0.46, 0, 0.25, 0);
  const lid = grp(box, 0, 0.27, -0.31); bx(lid, WOOD2, 1.14, 0.12, 0.66, 0, 0.05, 0.33); bx(lid, BRASS, 0.2, 0.07, 0.05, 0, 0.05, 0.68);
  const ey = eye(box, 0, 0.0, 0.32, 0.17);
  const legs = [[-0.42, 0.2, 0], [0.42, 0.2, PI], [-0.42, -0.2, PI], [0.42, -0.2, 0]].map(([x, z, ph]) => ({ x, z, ph, r: link(P, BRASS, 0.06), f: ball(P, BRASS, 0.1, 0, 0, 0, 1.4, 0.6, 1.3) }));
  const arm = [0, 1].map(() => link(P, BRASS, 0.075)), pins = [0, 1, 2].map(() => ball(P, PALE, 0.1, 0, 0, 0)); // shoulder, elbow, wrist
  const lens = grp(P); torus(lens, BRASS, 0.34, 0.055); const gl = add(lens, new THREE.CircleGeometry(0.34, 28), GLASS); gl.material = gl.material.clone(); gl.material.transparent = true; gl.material.opacity = 0.35; rod(lens, PALE, [-0.19, 0.06, 0.01], [-0.06, 0.19, 0.01], 0.028);
  const mote = loose(grp(R)); ball(mote, '#fff4a0', 0.065, 0, 0, 0);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.75], [0.22, -0.3], [0.76, -0.3], [0.98, -0.75]]); P.position.x = x;
    const walk = env(u, 0, 0.03, 0.19, 0.23) + env(u, 0.77, 0.8, 0.95, 0.98);
    const by = 0.58 - 0.1 * bump(u, 0.23, 0.32) + 0.035 * walk * Math.abs(sin(u * TAU * 16)) + 0.01 * sin(u * TAU * 6) - 0.09 * bump(u, 0.72, 0.8);
    box.position.y = by; box.rotation.z = 0.05 * walk * sin(u * TAU * 16);
    legs.forEach((g) => { const s = sin(u * TAU * 16 + g.ph), h = 0.12 * max(0, s) * walk, fx = g.x * 1.15 + 0.1 * cos(u * TAU * 16 + g.ph) * walk; g.f.position.set(fx, 0.065 + h, g.z * 1.2); place(g.r, [g.x, by - 0.22, g.z], [fx, 0.09 + h, g.z * 1.2]); });
    const open = kf(u, [[0.28, 0], [0.33, 1], [0.69, 1], [0.73, 0]]);
    lid.rotation.x = -1.7 * open - 0.12 * bump(u, 0.725, 0.77);
    const rise = kf(u, [[0.31, 0], [0.43, 1.08], [0.46, 1], [0.64, 1], [0.69, 0]]), r = max(0, rise), lean = S(0.45, 0.52, u) * (1 - S(0.62, 0.68, u));
    const top = [0.42 * lean + 0.02, by + 0.1 + 0.98 * r, 0.05 + 0.2 * lean];
    lens.position.set(...top); size(lens, S(0, 0.55, rise)); lens.rotation.y = -0.15; lens.rotation.z = 0.06 * lean * sin(u * TAU * 12);
    // one arm with one elbow, its two bones a fixed length
    const BONE = 0.46, base = [0, by, 0], end = [top[0], top[1] - 0.34 * S(0, 0.55, rise), top[2]];
    const dx = end[0] - base[0], dy = end[1] - base[1], dl = max(1e-3, Math.hypot(dx, dy)), out = Math.sqrt(max(0, BONE * BONE - dl * dl / 4));
    const elbow = [base[0] + dx / 2 - out * dy / dl, base[1] + dy / 2 + out * dx / dl, (base[2] + end[2]) / 2];
    place(arm[0], base, elbow); place(arm[1], elbow, end);
    [base, elbow, end].forEach((p, i) => pins[i].position.set(...p));
    arm.forEach((o) => (o.scale.x = o.scale.z = max(0.001, S(0, 0.15, rise)))); pins.forEach((p) => size(p, S(0, 0.15, rise)));
    // it hangs just behind where the glass comes to rest, so it is seen through the glass, and large
    const seen = S(0.4, 0.47, u) * (1 - S(0.63, 0.68, u)); mote.position.set(0.14 + 0.05 * sin(u * TAU * 3) * (1 - seen), 1.57 + 0.08 * sin(u * TAU * 2 + 1) * (1 - seen), -0.04); mote.scale.setScalar(1 + 0.2 * sin(u * TAU * 8) * (1 - seen) + 1.7 * seen);
    ey.look(0.9, 0.5 + 0.5 * env(u, 0.3, 0.4, 0.66, 0.72)); ey.open(blink(u, 7, 0.13, 0.57, 0.88) * (1 + 0.25 * env(u, 0.45, 0.5, 0.62, 0.66)));
  } };
}
sketch('fine-work-cabinet-microcode--sign', cabinet, 1.3, 1.08, 0, 7);

// ---- the porter: one wheel, one violet block, a sit-down half way
function porter() {
  const { G, R } = stage(0.55), BODY = '#35b7c9', DARK = '#1d6b80';
  const P = grp(R), Y = grp(P), wheel = grp(Y, 0, 0.36, 0); torus(wheel, '#5a4a66', 0.27, 0.095); for (let i = 0; i < 3; i++) bx(wheel, PALE, 0.5, 0.065, 0.07, 0, 0, 0).rotation.z = i * PI / 3;
  const B = grp(Y, 0, 0.36, 0);
  for (const z of [-0.2, 0.2]) rod(B, DARK, [0, 0, z], [0, 0.5, z], 0.05); rod(B, DARK, [0, 0, -0.2], [0, 0, 0.2], 0.05);
  bx(B, BODY, 0.82, 0.66, 0.6, 0, 0.78, 0); bx(B, DARK, 0.86, 0.09, 0.64, 0, 0.47, 0);
  const eyes = [-0.19, 0.19].map((x) => eye(B, x, 0.86, 0.31, 0.14));
  const tray = grp(B, 0, 1.11, 0); bx(tray, DARK, 0.66, 0.07, 0.5, 0, 0.03, 0);
  const block = grp(tray, 0, 0.24, 0); bx(block, '#b98cff', 0.42, 0.34, 0.38, 0, 0, 0); bx(block, PALE, 0.44, 0.06, 0.4, 0, 0.05, 0);
  // worn: how far the job has got. It stops where it is while the porter sits
  bx(B, INK, 0.72, 0.17, 0.03, 0, 0.605, 0.31); const fill = bx(B, '#ffe14a', 1, 0.11, 0.03, 0, 0.605, 0.33);
  const pause = loose(grp(R)); disc(pause, '#ffe14a', 0.3, 0.08, 0, 0, 0).rotation.x = PI / 2; for (const x of [-0.095, 0.095]) bx(pause, INK, 0.09, 0.3, 0.04, x, 0, 0.06);
  const stands = [-1, 1].map((k) => ({ k, r: link(B, DARK, 0.045), f: ball(B, '#ff8a5b', 0.1, 0, 0, 0, 1.6, 0.7, 1.1) }));
  return { G, tick(u) {
    const x = kf(u, [[0, -0.75], [0.19, 0], [0.47, 0], [0.63, 0.7], [0.73, 0.7], [0.93, -0.75]]);
    P.position.x = x;
    const d = kf(u, [[0, 0], [0.19, 0.75], [0.47, 0.75], [0.63, 1.45], [0.73, 1.45], [0.93, 2.9]]); wheel.rotation.z = -x / 0.36;
    const go = env(u, 0.0, 0.05, 0.13, 0.19) + env(u, 0.47, 0.52, 0.58, 0.63) + env(u, 0.73, 0.78, 0.87, 0.93);
    const sit = kf(u, [[0.2, 0], [0.27, 1.06], [0.3, 1], [0.4, 1], [0.43, -0.2], [0.47, 0]]);
    B.position.y = 0.36 - 0.2 * sit + 0.014 * sin(u * TAU * 8); B.rotation.z = -0.16 * go * (1 - 2 * S(0.68, 0.73, u) * (1 - S(0.95, 1, u))) + 0.1 * bump(u, 0.17, 0.23) + 0.05 * sin(u * TAU * 3) * (1 - go);
    block.rotation.z = 0.07 * bump(u, 0.17, 0.24) * sin(u * TAU * 20);
    const s = S(0, 0.8, max(0, sit));
    const done = kf(u, [[0, 0.04], [0.19, 0.5], [0.47, 0.5], [0.63, 1], [0.74, 1], [0.8, 0.04]]), w = 0.66 * done;
    fill.scale.x = w; fill.position.x = -0.33 + w / 2;
    pause.position.set(x, 2.12, 0.2); show(pause, pop(0.23, 0.44, u));
    stands.forEach(({ k, r, f }) => { const foot = [k * L(0.2, 0.52, s), L(0.46, -0.36 + 0.2 * max(0, sit) + 0.07, s), 0.12]; f.position.set(...foot); place(r, [k * 0.3, 0.47, 0.12], foot); });
    eyes.forEach((e, i) => { e.open(blink(u, 7, 0.3, 0.355, 0.8) * (1 - 0.35 * env(u, 0.25, 0.28, 0.38, 0.41))); e.look(0.6 * sin(u * TAU * 2) * (1 - go), -0.3 * sit); });
  } };
}
sketch('three-dial-porter-microcode--sign', porter, 1.36, 1.15, 0, 7);

// ---- the crossing keeper: its arm holds the next cart until the one ahead has got to the end and earned its tick
function keeper() {
  const { G, R } = stage(1.45), ST = '#ff3b4e', KX = -0.45, AX = 0.39, KZ = -0.55, CZ = 0.34;
  loose(bx(R, '#454c68', 3.2, 0.04, 0.72, 0, -0.03, CZ)); for (const x of [-1.3, -0.8, 0.3, 0.8, 1.3]) loose(bx(R, PALE, 0.24, 0.012, 0.06, x, 0, CZ));
  const Y = grp(R, KX, 0, KZ), body = grp(Y);
  const feet = [-1, 1].map((k) => ({ k, f: ball(Y, '#5a4a66', 0.15, k * 0.24, 0.09, 0, 1.5, 0.65, 1.1), leg: link(Y, '#c9cede', 0.07) }));
  rod(body, PALE, [0, 0.32, 0], [0, 1.45, 0], 0.2, 0.15); for (const y of [0.55, 0.85]) disc(body, ST, 0.205 - (y - 0.32) * 0.042, 0.13, 0, y, 0); ball(body, '#e8b923', 0.21, 0, 0.34, 0);
  const head = grp(body, 0, 1.68, 0); head.rotation.y = -0.5; bx(head, '#3a3f5a', 0.62, 0.42, 0.34, 0, 0, 0);
  const lamps = [-1, 1].map((k) => { const l = eye(head, k * 0.16, 0.0, 0.18, 0.13); const white = l.e.children[0]; white.material = white.material.clone(); return { l, c: white.material.color }; });
  rod(body, '#3a3f5a', [0, 0.66, 0], [AX, 0.66, 0.12], 0.07);
  const arm = grp(Y, AX, 0.66, 0.12); ball(arm, '#3a3f5a', 0.12, 0, 0, 0); for (let i = 0; i < 5; i++) bx(arm, i % 2 ? PALE : ST, 0.17, 0.17, 0.2, 0, 0, 0.16 + i * 0.2); ball(arm, ST, 0.13, 0, 0, 1.13);
  const cart = () => { const c = loose(grp(R)); bx(c, '#38d6c4', 0.48, 0.3, 0.38, 0, 0.27, 0); ball(c, PALE, 0.1, 0.12, 0.47, 0); const w = [-0.16, 0.16].flatMap((x) => [-0.21, 0.21].map((z) => { const q = grp(c, x, 0.12, z); ball(q, INK, 0.12, 0, 0, 0, 1, 1, 0.5); ball(q, PALE, 0.035, 0.05, 0, Math.sign(z) * 0.065); return q; })); return { c, w }; };
  const ahead = cart(), next = cart();
  const done = loose(grp(R)); done.rotation.y = -0.6; const mark = tick(done, '#6fdc6a', 0.75);
  const WHITE = new THREE.Color(PALE), RED = new THREE.Color('#ff5566'), GRN = new THREE.Color('#4dff8a');
  const put = (k, x, size_, u) => { k.c.position.set(x, 0.015 * Math.abs(sin(x * 16)), CZ); show(k.c, size_ * 1.25); k.w.forEach((w) => (w.rotation.z = -x / 0.15)); };
  return { G, tick(u) {
    // ahead: just through, drives to the end, is ticked, and is gone. next: rolls up, waits at the arm, then goes through
    put(ahead, kf(u, [[0, 0.5], [0.4, 1.4]]), 1 - S(0.62, 0.7, u), u);
    put(next, kf(u, [[0.02, -1.6], [0.34, -0.66], [0.68, -0.66], [1, 0.5]]), S(0.02, 0.1, u), u);
    done.position.set(1.4, 1.15, CZ); show(mark, pop(0.42, 0.68, u));
    const down = kf(u, [[0.02, 0], [0.12, 1.05], [0.16, 1], [0.6, 1], [0.64, 1.04], [0.73, 0]]);
    arm.rotation.x = L(-PI / 2, 0, down);
    body.position.y = 0.012 * sin(u * TAU * 6) + 0.07 * bump(u, 0.58, 0.68);
    feet.forEach((f) => place(f.leg, [f.k * 0.1, 0.34 + body.position.y, 0], [f.k * 0.24, 0.1, 0]));
    const red = env(u, 0.04, 0.1, 0.56, 0.6), green = max(env(u, 0.6, 0.64, 0.96, 1), 0);
    lamps.forEach(({ l, c }) => { c.copy(WHITE).lerp(RED, red).lerp(GRN, green); l.open(blink(u, 6, 0.3, 0.86)); l.look(kf(u, [[0, 0.8], [0.14, -0.8], [0.38, -0.8], [0.46, 0.9], [0.56, 0.9], [0.66, -0.7], [0.9, 0.6], [1, 0.8]]), 0); });
  } };
}
sketch('finish-first-door-microcode--sign', keeper, 1.68, 0.98, 0, 6);

// ---- the snail whose shell is a music box drum with one bent pin
function snail() {
  const { G, R } = stage(0.55), BUTTER = '#e9d85c', CORAL = '#e8705a', Rd = 0.46, CX = -0.14, CY = 0.98, brass = '#ffd060';
  const P = grp(R), Yw = grp(P), F = grp(Yw);
  ball(F, BUTTER, 0.19, 0, 0.12, 0, 4.0, 0.65, 1.3); for (const s of [-1, 1]) tube(F, CORAL, [[-0.66, 0.13, s * 0.22], [0, 0.15, s * 0.245], [0.62, 0.13, s * 0.22]], 0.025);
  const H = grp(F, 0.64, 0.22, 0); ball(H, BUTTER, 0.23, 0, 0, 0, 1, 1.2, 0.95);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.02, 0.18, s * 0.11); rod(q, BUTTER, [0, 0, 0], [0.09, 0.4, s * 0.09], 0.05, 0.04); const tip = grp(q, 0.1, 0.45, s * 0.1); tip.rotation.y = 0.5; return { q, s, e: eye(tip, 0, 0, 0, 0.13) }; });
  rod(Yw, '#3a55a8', [CX, 0.14, -0.3], [CX, CY, -0.3], 0.08); rod(Yw, '#3a55a8', [CX, CY, -0.34], [CX, CY, 0], 0.06);
  const D = grp(Yw, CX, CY, 0); disc(D, '#5f7fd8', Rd, 0.44, 0, 0, 0).rotation.x = PI / 2;
  for (const s of [-1, 1]) { torus(D, '#3a55a8', Rd - 0.02, 0.04, 0, 0, s * 0.22); const pts = []; for (let i = 0; i <= 50; i++) { const f = i / 50, a = -1.2 + f * TAU * 2.1, r = 0.36 * (1 - f * 0.9); pts.push([cos(a) * r, sin(a) * r, s * 0.235]); } tube(D, '#c8d8ff', pts, 0.033); }
  for (let i = 1; i < 7; i++) { const a = PI / 2 + (i / 7) * TAU; rod(D, brass, [cos(a) * (Rd - 0.02), sin(a) * (Rd - 0.02), 0], [cos(a) * (Rd + 0.14), sin(a) * (Rd + 0.14), 0], 0.06); ball(D, brass, 0.085, cos(a) * (Rd + 0.14), sin(a) * (Rd + 0.14), 0); }
  rod(D, '#e8303c', [0, Rd - 0.02, 0], [0, Rd + 0.1, 0], 0.07); rod(D, '#e8303c', [0, Rd + 0.1, 0], [0.19, Rd + 0.19, 0], 0.07); ball(D, '#e8303c', 0.09, 0.19, Rd + 0.19, 0);
  const good = [0, 1].map(() => note(R, '#c8d8ff')), sour = note(R, '#ff4a55'), no = loose(grp(R)); no.rotation.y = -0.55; const mark = cross(no, '#ff4a55', 0.55);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.2], [0.55, 0.15], [0.66, 0.15], [1, -0.2]]); P.position.x = x;
    const move = env(u, 0.02, 0.08, 0.3, 0.38) + env(u, 0.45, 0.5, 0.52, 0.57) + env(u, 0.66, 0.72, 0.94, 0.99);
    const c = sin(x * 22); F.scale.set(1 + 0.08 * c * min(1, move), 1 - 0.05 * c * min(1, move), 1);
    // two whole turns a loop; the bent pin is on top a third of the way through
    D.rotation.z = -TAU * kf(u, [[0, -0.06], [0.33, 1], [0.6, 1], [0.95, 1.94], [1, 1.94]]);
    D.position.y = CY + 0.012 * sin(u * TAU * 8) - 0.05 * bump(u, 0.33, 0.4);
    const look = env(u, 0.37, 0.45, 0.6, 0.66);
    H.rotation.y = 0.35 * look; H.position.x = 0.64 + 0.12 * look; H.rotation.z = 0.04 * sin(u * TAU * 5);
    stalks.forEach(({ q, s, e }, i) => { q.rotation.z = 0.5 * look + 0.16 * sin(u * TAU * 4 + i * 2) * (1 - look) - 0.3 * bump(u, 0.33, 0.38); q.rotation.x = 0.06 * sin(u * TAU * 3 + i) - s * 0.3 * look; e.e.rotation.y = -1.6 * look; e.open(blink(u, 9, 0.19, 0.62, 0.84) * (1 - 0.7 * bump(u, 0.33, 0.39))); e.look(0, 0); });
    good.forEach((n, i) => flyNote(n, (u - [0.1, 0.21][i]) / 0.14, [x - 0.55, 1.45, 0.3], -0.45, 0.45));
    // the wrong one comes out, hangs, tips over and drops
    const k = min(1, max(0, (u - 0.33) / 0.24)), fall = S(0.46, 0.58, u); sour.position.set(x - 0.45 - 0.35 * k, 1.92 - 0.8 * fall, 0.4); size(sour, env(u, 0.33, 0.36, 0.55, 0.6) * 1.6); sour.rotation.z = 0.25 * sin(u * TAU * 22) * (1 - fall) + 2.2 * fall;
    no.position.set(x + 0.24, 2.15, 0.3); show(mark, pop(0.37, 0.6, u));
  } };
}
sketch('snail-microcode--sign', snail, 1.38, 1.13, 0, 8);


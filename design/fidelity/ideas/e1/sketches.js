// Set e1: mended critters of application and bytecode, and two new ones.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline, tick, star, arrow, reload, pop, show } from '../lib/signs.js';
// screen coordinates (x right, z towards the camera) to the world's
const scr = (x, y, z) => [0.852 * x + 0.523 * z, y, -0.523 * x + 0.852 * z];
// a mouse pointer; its origin is its tip
const pointer = (p, s = 1) => { const g = face(p, 0, 0, 0), P = [[0, 0], [0, -0.46], [0.11, -0.36], [0.19, -0.54], [0.29, -0.5], [0.21, -0.32], [0.35, -0.31]]; outline(g, '#ffffff', P, s); const rim = outline(g, INK, P, s * 1.24, -0.03 * s, 0.055 * s); rim.position.z = -0.08; return g; };
// digits in square dots, facing +z
const DIG = { 1: ['010', '110', '010', '010', '111'], 2: ['110', '001', '010', '100', '111'] };
const digit = (p, n, c, s, z) => { const g = grp(p, 0, 0, z); DIG[n].forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') bx(g, c, s * 1.02, s * 1.02, 0.03, (i - 1) * s, (2 - j) * s, 0); })); return g; };

{
// ---- motion
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0);
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const frac = (v) => v - Math.floor(v);
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.018, c + 0.018, u)), 0);
// ---- parts
const free = (o) => { o.userData.detached = true; return o; };
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 10), c, x, y, z);
const torus = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const eye = (p, x, y, z, r) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.35, 0, s * r * 0.55); return g; };
const stage = (yaw = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** ground tufts that slide back by `dist`; the loop joins when the whole distance is a multiple of `span` */
function ground(p, col, n, span, z = 0.55) {
  const T = Array.from({ length: n }, (_, i) => { const g = free(grp(p)); ball(g, col, 0.07, 0, 0.02, 0, 1.8, 0.5, 1); return g; });
  return (dist) => T.forEach((g, i) => { const x = frac((i * span / n - dist) / span) * span - span / 2; g.position.set(x, 0, i % 2 ? z : -z); show(g, S(-span / 2, -span / 2 + 0.3, x) * (1 - S(span / 2 - 0.3, span / 2, x))); });
}

function door() {
  const { G, R } = stage(0.45), JAMB = '#b0362f', LEAF = '#2fa8a0', BR = '#ffd25a';
  const body = grp(R, -0.15, 0, 0);
  bx(body, JAMB, 0.18, 1.72, 0.28, -0.53, 0.86, 0); bx(body, JAMB, 0.18, 1.72, 0.28, 0.53, 0.86, 0); bx(body, JAMB, 1.3, 0.18, 0.32, 0, 1.79, 0); bx(body, '#6a2a26', 0.88, 0.07, 0.3, 0, 0.035, 0); bx(body, '#141826', 0.88, 1.66, 0.03, 0, 0.87, -0.12);
  const hinge = grp(body, -0.43, 0.08, 0.06), leaf = grp(hinge, 0.43, 0, 0);
  bx(leaf, LEAF, 0.84, 1.6, 0.1, 0, 0.8, 0); bx(leaf, '#cdeeff', 0.46, 0.34, 0.12, 0, 1.28, 0); ball(leaf, BR, 0.075, 0.28, 0.82, 0.09);
  ball(body, '#39405a', 0.22, 0, 1.91, 0.02, 1, 0.6, 1);
  const lamp = ball(body, '#ffffff', 0.25, 0, 2.08, 0.04), lm = own(lamp);
  const pupil = ball(body, INK, 0.095, 0.02, 2.08, 0.27), brow = bx(body, '#39405a', 0.5, 0.11, 0.16, 0, 2.32, 0.22);
  const foot = free(grp(body)), sole = grp(foot); ball(sole, BR, 0.23, 0, -0.04, 0, 1, 1.2, 0.6); ball(sole, '#fff0b0', 0.13, 0, -0.07, 0.11, 1, 1.25, 0.45);
  for (const [x, y, r] of [[-0.16, 0.3, 0.11], [0.02, 0.35, 0.08], [0.16, 0.3, 0.072], [0.26, 0.21, 0.064]]) { ball(sole, BR, r, x, y, 0); ball(sole, '#fff0b0', r * 0.5, x, y, r * 0.8, 1, 1, 0.5); }
  const thigh = link(foot, '#c98a1a', 0.09), shin = link(foot, '#c98a1a', 0.08), knee = ball(foot, '#c98a1a', 0.115, 0, 0, 0);
  for (const x of [-0.53, 0.53]) ball(body, '#39405a', 0.13, x, 0.07, 0.02, 1.25, 0.6, 1.4);
  const lines = [0, 1, 2].map((i) => { const o = free(rod(body, '#fff3b0', [0, -0.11, 0], [0, 0.11, 0], 0.035)); return o; });
  const disk = face(G, ...scr(1.16, 1.5, 0.3));
  outline(disk, '#5b7cff', [[-0.45, 0.45], [0.27, 0.45], [0.45, 0.27], [0.45, -0.45], [-0.45, -0.45]]);
  bx(disk, '#f4f6ff', 0.56, 0.36, 0.05, 0, -0.2, 0.08); for (const y of [-0.13, -0.27]) bx(disk, '#8b95ad', 0.4, 0.05, 0.03, 0, y, 0.11);
  bx(disk, '#c9d2e6', 0.44, 0.28, 0.05, -0.04, 0.28, 0.08); bx(disk, '#2b3566', 0.12, 0.2, 0.03, 0.07, 0.28, 0.11);
  const done = face(G, ...scr(1.3, 1.32, 0.6)); tick(done, '#59e05a', 0.6);
  const OFF = new THREE.Color('#4a5068'), ON = new THREE.Color('#ff9a1f');
  const mix = (p, q, k) => p.map((v, i) => L(v, q[i], k));
  return { G, tick(u) {
    // open; swings to; the foot jumps in; it bounces wide, wavers, thinks; the foot goes home; it shuts; it opens again
    const a = kf(u, [0.08, 1.15], [0.12, 1.3], [0.22, 0.5], [0.25, 0.5], [0.31, 1.3], [0.37, 0.9], [0.43, 1.1], [0.5, 1.02], [0.64, 1.02], [0.7, 1.2], [0.78, 0], [0.8, 0.12], [0.82, 0], [0.88, 0], [0.98, 1.15]);
    hinge.rotation.y = -a;
    const kick = S(0.18, 0.225, u) * (1 - S(0.55, 0.66, u));
    const tgt = [0.31, 0.5, 0.62], restF = [0.45, 0.18, 0], hip = [0.4, 0.1, 0.02];
    const ankle = mix(restF, tgt, kick), kn = mix(hip, [0.9, 0.2, 0.42], kick);
    sole.position.set(...ankle); sole.scale.setScalar(max(0.001, 1.15 * S(0, 0.45, kick))); sole.rotation.z = -0.15 + 0.45 * hump(0.22, 0.32, u) + 0.2 * hump(0.45, 0.55, u);
    place(thigh, hip, kn); place(shin, kn, ankle); knee.position.set(...kn); foot.visible = kick > 0.03;
    const glare = win(0.23, 0.27, 0.34, 0.4, u), think = win(0.4, 0.45, 0.6, 0.66, u), shut = win(0.77, 0.8, 0.88, 0.93, u);
    const saved = S(0.48, 0.52, u) * (1 - S(0.9, 0.95, u));
    show(disk, 0.62 * pop(0.24, 0.72, u) * (1 + 0.18 * hump(0.47, 0.54, u))); disk.position.y = 1.5 + 0.03 * sin(u * TAU * 7); show(done, pop(0.48, 0.72, u, 0.04));
    lm.color.copy(ON).lerp(OFF, max(shut, saved)); lamp.scale.setScalar(1 + 0.3 * glare);
    pupil.position.set(0.02 + 0.13 * think * sin((u - 0.4) * TAU * 6), 2.08 - 0.03 * glare + 0.06 * think, 0.27 + 0.07 * glare); pupil.scale.y = max(0.06, min(blink(u, 0.06, 0.52, 0.96), 1 - shut));
    brow.position.y = 2.345 - 0.12 * glare + 0.012 * think - 0.22 * shut; brow.rotation.z = -0.38 * glare + 0.25 * think;
    lines.forEach((o, i) => { const an = -0.5 + i * 0.55; o.position.set(1.0 * cos(an) - 0.1 + 0.05, 0.75 + 0.55 * sin(an), 0.75); o.rotation.z = an - PI / 2; show(o, hump(0.215, 0.3, u)); });
    body.scale.set(1 + 0.04 * hump(0.775, 0.82, u), 1 - 0.05 * hump(0.775, 0.82, u) + 0.008 * sin(u * TAU * 4), 1); body.rotation.z = 0.04 * hump(0.23, 0.35, u) * sin(u * TAU * 22);
  } };
}
sketch('unsaved-door-application--rev', door, 1.34, 1.16, 0, 7);
function bellBird() {
  const { G, R } = stage(0.1), BL = '#4f8fe0', DB = '#2f5aa8', GOLD = '#ffd23a';
  const F = free(grp(R)), B = grp(F, 0, 0.62, 0);
  ball(B, BL, 0.42, 0, 0, 0, 1.05, 0.95, 0.95); ball(B, '#e6f0ff', 0.3, 0.14, -0.1, 0, 0.95, 0.9, 1.05);
  const hd = grp(B, 0.14, 0.45, 0); ball(hd, BL, 0.27, 0, 0, 0); cone(hd, '#ff9a2a', 0.09, 0.23, 0.32, -0.02, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(hd, 0.13, 0.06, s * 0.21, 0.095));
  const collar = torus(B, '#e8403c', 0.25, 0.065, 0.11, 0.27, 0); collar.rotation.set(PI / 2 - 0.0, 0, 0); collar.rotation.y = -0.3;
  const bell = grp(B, 0.42, 0.2, 0.1); ball(bell, GOLD, 0.15, 0, -0.14, 0, 1, 1, 1); add(bell, new THREE.CylinderGeometry(0.15, 0.2, 0.09, 18), GOLD, 0, -0.21, 0); ball(bell, '#8a5a10', 0.055, 0, -0.29, 0); torus(bell, GOLD, 0.055, 0.022, 0, 0.02, 0);
  const wings = [-1, 1].map((s) => { const w = grp(B, -0.08, 0.1, s * 0.39); ball(w, DB, 0.27, -0.14, -0.07, s * 0.03, 1.4, 0.7, 0.3); return { w, s }; });
  const tail = grp(B, -0.4, 0.05, 0); cone(tail, DB, 0.14, 0.48, -0.19, 0.05, 0).rotation.z = PI / 2 - 0.4;
  const legs = [-1, 1].map((s) => ({ s, leg: link(F, '#ff9a2a', 0.04), o: ball(F, '#ff9a2a', 0.075, 0, 0, 0, 1.7, 0.55, 1.1) }));
  const rings = [3, 4, 5].map((i) => { const g = free(grp(R)); const s = i < 3 ? -1 : 1; tube(g, '#fff06a', [[-0.02 * s, 0.14, 0], [0.07 * s, 0, 0], [-0.02 * s, -0.14, 0]], 0.035); return { g, s, i: i % 3 }; });
  // the red badge an app wears: it counts the rings
  const badge = face(G, 0, 0, 0); ball(badge, '#f0303a', 0.25, 0, 0, 0, 1, 1, 0.3); const nums = [1, 2].map((n) => digit(badge, n, '#ffffff', 0.075, 0.1));
  return { G, tick(u) {
    // in the air at the join: flutters down from there, and at the end climbs back to it
    const arrive = S(0, 0.17, u), leave = S(0.85, 1, u), air = 1 - S(0.13, 0.17, u) + S(0.84, 0.87, u);
    const hop1 = hump(0.2, 0.28, u), hop2 = hump(0.29, 0.37, u);
    const x = u < 0.6 ? L(-0.62, -0.42, arrive) + 0.2 * S(0.2, 0.28, u) + 0.2 * S(0.29, 0.37, u) : L(-0.02, -0.62, leave);
    const y = 0.55 * (u < 0.6 ? 1 - arrive : leave) + 0.04 * sin(u * TAU * 12) * air + 0.22 * (hop1 + hop2);
    F.position.set(x, y, 0);
    const r1 = win(0.4, 0.43, 0.52, 0.56, u), r2 = win(0.68, 0.71, 0.79, 0.83, u), ring = r1 + r2, sh = sin(u * TAU * 30);
    B.rotation.z = 0.12 * sh * ring + 0.1 * hop1; B.position.y = 0.62 + 0.04 * ring + 0.01 * sin(u * TAU * 5); B.scale.y = 1 - 0.1 * (hump(0.17, 0.21, u) + hump(0.83, 0.87, u));
    bell.rotation.z = 0.9 * ring * sin(u * TAU * 30 - 1.4) + 0.12 * sin(u * TAU * 7) - 0.3 * B.rotation.z; bell.scale.setScalar(1 + 0.25 * ring);
    show(badge, pop(0.42, 0.9, u, 0.045) * (1 + 0.22 * hump(0.69, 0.76, u))); nums[0].visible = u < 0.71; nums[1].visible = u >= 0.71; badge.position.set(...scr(x * 0.85 + 0.46, y + 1.66, 0.62));
    const wait = win(0.55, 0.59, 0.65, 0.69, u);
    hd.rotation.y = -0.5 * wait; hd.rotation.x = 0.4 * wait; hd.rotation.z = 0.1 * ring * sh;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.6, 0.64, 0.25); });
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (air * (0.8 + 0.8 * sin(u * TAU * 24)) + 0.6 * (hop1 + hop2)); });
    tail.rotation.z = 0.15 * sin(u * TAU * 4) + 0.2 * ring * sh;
    legs.forEach(({ s, leg, o }) => { o.position.set(0.04, 0.042 + 0.1 * air, s * 0.17); place(leg, o.position.toArray(), [-0.02, B.position.y - 0.3, s * 0.15]); });
    rings.forEach(({ g, s, i }) => { const k = frac(u * 14 + i / 3); g.position.set(x + 0.42 + s * (0.34 + 0.34 * k), 0.68 + y + 0.1 * k, 0.3); show(g, ring * sin(PI * k) * (0.9 + 0.6 * k)); });
  } };
}
sketch('bell-bird-application--rev', bellBird, 1.16, 1.0, 0, 6);
function hen() {
  const { G, R } = stage(0), WH = '#e9e6de', SPK = '#4a4a5a', RED = '#e8403c';
  const H = grp(R), B = grp(H, 0, 0.7, 0);
  ball(B, WH, 0.5, 0, 0, 0, 1.15, 0.95, 1);
  // its tail: a ring of dots that light one after another
  rod(B, SPK, [-0.4, 0.22, 0], [-0.58, 0.4, 0], 0.07);
  const tail = grp(B, -0.66, 0.66, 0); torus(tail, SPK, 0.3, 0.04, 0, 0, 0);
  const dots = Array.from({ length: 8 }, (_, i) => { const a = PI / 2 - i / 8 * TAU; const d = ball(tail, '#55607a', 0.095, cos(a) * 0.3, sin(a) * 0.3, 0); d.material = new THREE.MeshBasicMaterial({ color: '#55607a' }); return d; });
  const DIM = new THREE.Color('#5a6284'), LIT = new THREE.Color('#ffe64a');
  const hd = grp(B, 0.42, 0.45, 0); ball(hd, WH, 0.25, 0, 0, 0); rod(B, WH, [0.3, 0.15, 0], [0.42, 0.42, 0], 0.22, 0.19);
  cone(hd, '#ffa02a', 0.095, 0.23, 0.29, -0.01, 0).rotation.z = -PI / 2; for (const [x, y, r] of [[-0.1, 0.24, 0.09], [0.02, 0.28, 0.105], [0.14, 0.23, 0.08]]) ball(hd, RED, r, x, y, 0, 1, 1, 0.55); ball(hd, RED, 0.07, 0.19, -0.16, 0, 0.8, 1.4, 0.8);
  const eyes = [-1, 1].map((s) => eye(hd, 0.11, 0.06, s * 0.2, 0.085));
  const wings = [-1, 1].map((s) => { const w = grp(B, 0.04, 0.08, s * 0.5); ball(w, '#cfcbc4', 0.3, -0.14, -0.08, s * 0.01, 1.3, 0.75, 0.25); return { w, s }; });
  const legs = [-1, 1].map((s) => ({ s, leg: link(H, '#ffa02a', 0.055), o: ball(H, '#ffa02a', 0.1, 0, 0, 0, 1.8, 0.45, 1.2) }));
  return { G, tick(u) {
    // two turns, a look, a half sit, up again, one more turn, and down
    const spin = kf(u, [0.04, 0], [0.34, 2], [0.5, 2], [0.66, 3]);
    H.rotation.y = TAU * spin + 0.15;
    const turning = win(0.04, 0.08, 0.3, 0.34, u) + win(0.5, 0.53, 0.63, 0.66, u);
    const half = hump(0.37, 0.51, u), sit = S(0.69, 0.77, u) * (1 - S(0.91, 0.98, u)), cyc = spin * TAU * 4;
    const y = 0.7 + 0.045 * Math.abs(sin(cyc)) * turning - 0.16 * half - 0.24 * sit + 0.05 * hump(0.76, 0.82, u) + 0.008 * sin(u * TAU * 6);
    B.position.y = y; B.rotation.x = 0.09 * sin(cyc) * turning + 0.09 * sin(u * TAU * 16) * hump(0.76, 0.86, u); B.scale.set(1 + 0.07 * sit, 1 - 0.04 * sit, 1 + 0.07 * sit);
    hd.rotation.z = -0.15 * turning + 0.12 * sin(cyc * 2) * turning - 0.1 * sit; hd.rotation.y = 0.6 * win(0.34, 0.37, 0.39, 0.42, u) - 0.6 * win(0.4, 0.43, 0.46, 0.49, u);
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.02, 0.36, 0.67), 1 - 0.9 * S(0.78, 0.82, u) * (1 - S(0.9, 0.93, u)))); });
    wings.forEach(({ w, s }) => { w.rotation.x = -s * (0.45 * half + 0.6 * hump(0.75, 0.83, u) + 0.12 * turning); });
    // the ring stays facing us while she turns; the light runs round it, and all of it shines once she is down
    tail.rotation.y = 0.4 - H.rotation.y;
    const ready = win(0.75, 0.8, 0.9, 0.96, u);
    dots.forEach((d, i) => { const k = max(0, cos(TAU * (u * 8 - i / 8))) ** 3, on = L(k, 1, ready); d.material.color.copy(DIM).lerp(LIT, on); d.scale.setScalar(1 + 0.3 * on); });
    legs.forEach(({ s, leg, o }, i) => { const lift = 0.13 * max(0, sin(cyc + i * PI)) * turning; o.position.set(0.05 + 0.14 * sit, 0.042 + lift, s * 0.2); place(leg, o.position.toArray(), [0, max(0.2, y - 0.34), s * 0.18]); });
  } };
}
sketch('loading-hen-application--rev', hen, 1.14, 0.92, 0, 7);

// ================================================================ application: the not-responding snail
function snail() {
  const { G, R } = stage(-0.25), mats = [], PALEST = new THREE.Color('#c9ccd4');
  const tone = (o) => { const mt = own(o); mats.push([mt, mt.color.clone()]); return o; };
  const Sn = grp(R), SK = '#ffb03a', SH = '#e0408a';
  const foot = tone(ball(Sn, SK, 0.3, 0.02, 0.13, 0, 2.5, 0.46, 0.95)), tail = tone(ball(Sn, SK, 0.16, -0.68, 0.09, 0, 1.8, 0.55, 0.8));
  const front = grp(Sn, 0.55, 0.16, 0); tone(rod(front, SK, [-0.06, 0, 0], [0.18, 0.42, 0], 0.19, 0.17)); tone(ball(front, SK, 0.24, 0.21, 0.48, 0, 1.08, 1, 1));
  const eyes = [-1, 1].map((s) => { const g = grp(front, 0.24, 0.62, s * 0.12); tone(rod(g, SK, [0, 0, 0], [0.05, 0.3, s * 0.04], 0.045)); const e = eye(g, 0.055, 0.31, s * 0.045, 0.12); return { g, e, s }; });
  const mouth = tube(front, '#8a3a1a', [[0.42, 0.42, -0.09], [0.445, 0.385, 0], [0.42, 0.42, 0.09]], 0.018);
  const shell = grp(Sn, -0.14, 0.62, 0); const disc = tone(ball(shell, SH, 0.5, 0, 0, 0, 1, 1, 0.68));
  for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 40; i++) { const k = i / 40, a = -0.6 + k * TAU * 1.6, r = 0.39 * (1 - k * 0.92); P.push([cos(a) * r, sin(a) * r, s * 0.34 * Math.sqrt(1 - (r / 0.5) ** 2)]); } tone(add(shell, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map((q) => new THREE.Vector3(...q))), 60, 0.04, 6), '#ffd6e8')); }
  const slabs = Array.from({ length: 4 }, () => free(bx(R, '#59607e', 0.34, 0.02, 0.66, 0, -0.012, 0))), GAP = 0.62, SPAN = GAP * 4;
  const ptr = pointer(G, 1.05), clicks = face(G, 0, 0, 0); for (const a of [1.75, 2.35, 2.95]) { const q = bx(clicks, '#fff6b0', 0.17, 0.065, 0.05, cos(a) * 0.23, sin(a) * 0.23, 0); q.rotation.z = a; }
  return { G, tick(u) {
    // crawls; stops dead, half way through a stretch, and goes pale; three clicks, nothing; colour back; three hops; crawls on
    const HIT = [0.36, 0.44, 0.52], HOP = [0.68, 0.76, 0.84], hop = HOP.reduce((v, a) => v + hump(a - 0.036, a + 0.036, u), 0), sq = HOP.reduce((v, a) => v + hump(a - 0.055, a - 0.025, u) + hump(a + 0.025, a + 0.055, u), 0);
    const pale = win(0.22, 0.27, 0.6, 0.64, u), run = kf(u, [0.6, 0], [0.61, 0]);
    // its own clock stands still while it is stuck: 0.2 of the loop before, the rest after
    const c = u < 0.2 ? u : u < 0.64 ? 0.2 : u, cr = u < 0.2 ? u / 0.2 : u < 0.88 ? 1 : 1 + (u - 0.88) / 0.12, ph = cr * PI * 3 + 0.5, crawl = u < 0.64 ? 1 : win(0.88, 0.9, 1.1, 1.2, u) + 1 - S(0.62, 0.66, u);
    const went = 0.62 * min(1, cr) * 1 + HOP.reduce((v, a) => v + 0.41333 * S(a - 0.036, a + 0.036, u), 0) + 0.62 * max(0, cr - 1);
    slabs.forEach((o, i) => { const x = (((i * GAP - went) % SPAN) + SPAN) % SPAN - SPAN / 2, k = S(0, 0.32, SPAN / 2 - Math.abs(x)); o.position.x = x; o.scale.set(max(k, 0.001), 1, max(k, 0.001)); });
    const st = 0.07 * sin(ph) * crawl;
    Sn.position.y = 0.42 * hop; Sn.scale.set(1 + 0.08 * sq - 0.05 * hop + st, 1 - 0.13 * sq + 0.08 * hop - 0.6 * st, 1 + 0.05 * sq);
    front.rotation.z = -0.12 * sin(ph) * crawl + 0.16 * hop; shell.rotation.z = 0.08 * sin(ph + 0.8) * crawl - 0.1 * hop; tail.rotation.z = 0;
    eyes.forEach(({ g, e, s }) => { g.rotation.z = -0.22 * sin(ph + s * 0.7) * crawl - 0.25 * sq + 0.2 * hop; e.scale.y = min(blink(u, 0.1, 0.94), 1 - 0.45 * pale); });
    mats.forEach(([mt, col]) => mt.color.copy(col).lerp(PALEST, 0.88 * pale));
    const hit = HIT.reduce((v, a) => v + hump(a - 0.026, a + 0.026, u), 0), inn = S(0.24, 0.33, u) * (1 - S(0.56, 0.65, u));
    ptr.position.set(...scr(L(1.3, 0.38, inn), L(0.75, 0.83, inn) - 0.06 * hit, 1.0)); show(ptr, S(0.24, 0.29, u) * (1 - S(0.6, 0.65, u)) * (1 - 0.1 * hit));
    clicks.position.set(...scr(0.38, 0.8, 1.0)); show(clicks, hit);
  } };
}
sketch('frozen-snail-application', snail, 1.14, 0.7, 0, 7);

// ================================================================ bytecode: the tile hopper
function hopper() {
  const { G, R } = stage(0.55), YE = '#ffd34a', OR = '#ff8a2a', X = [-0.92, 0, 0.92], TOP = 0.66;
  const tiles = X.map((x, i) => { const g = grp(R, x, 0, 0), b = own(bx(g, '#3f4a72', 0.8, TOP, 0.62, 0, TOP / 2, 0)); const f = own(bx(g, '#59668f', 0.7, 0.56, 0.02, 0, TOP / 2, 0.315)); const sg = i === 1 ? reload(g, '#ffffff', 0.5, 0, TOP / 2) : arrow(g, '#ffffff', 0.5, 0, TOP / 2); sg.position.z = 0.36; if (i !== 1) sg.rotation.z = i ? -PI / 2 : PI / 2; return { b, f, sg }; });
  const C = free(grp(R)), B = grp(C, 0, 0.42, 0);
  ball(B, YE, 0.32, 0, 0, 0); const hd = grp(B, 0.02, 0.04, 0); cone(hd, OR, 0.085, 0.2, 0.37, 0, 0).rotation.z = -PI / 2;
  const eyes = [-1, 1].map((s) => eye(hd, 0.2, 0.1, s * 0.2, 0.08));
  const wings = [-1, 1].map((s) => { const w = grp(B, -0.04, 0.04, s * 0.28); ball(w, '#f0a92a', 0.16, -0.05, -0.08, s * 0.02, 1.2, 0.95, 0.35); return { w, s }; });
  ball(B, '#f0a92a', 0.09, -0.32, 0.07, 0, 1.3, 0.8, 0.8);
  const legs = [-1, 1].map((s) => ({ s, leg: link(C, OR, 0.035), o: ball(C, OR, 0.065, 0, 0, 0, 1.6, 0.5, 1.1) }));
  const COLD = new THREE.Color('#59668f'), HOT = new THREE.Color('#e8483c');
  return { G, tick(u) {
    // on each tile: it lights, and the chick does what it shows. up: a high jump; round: a spin; down: flat as a pancake. Then one long leap home.
    const hop1 = hump(0.25, 0.32, u), hop2 = hump(0.54, 0.61, u), home = min(1, max(0, (u - 0.85) / 0.11)), leap = sin(PI * home);
    const up = min(1, max(0, (u - 0.07) / 0.14)), high = 4 * up * (1 - up), spin = S(0.37, 0.51, u), flat = win(0.65, 0.69, 0.77, 0.8, u);
    const x = L(L(L(X[0], X[1], S(0.25, 0.32, u)), X[2], S(0.54, 0.61, u)), X[0], home), y = TOP + 0.72 * high + 0.16 * (hop1 + hop2) + 0.75 * leap;
    const sq = 0.22 * (hump(0.03, 0.08, u) + hump(0.2, 0.25, u) + hump(0.95, 1, u) + 0.6 * hump(0.31, 0.35, u) + 0.6 * hump(0.6, 0.64, u) + hump(0.81, 0.86, u)) + 0.52 * flat, air = max(high, leap, hop1, hop2);
    C.position.set(x, y, 0); C.rotation.y = -0.6 - TAU * 2 * spin; C.rotation.z = home > 0 && home < 1 ? TAU * S(0, 1, home) : 0;
    B.scale.set(1 + 0.55 * sq, 1 - sq, 1 + 0.55 * sq); B.position.y = 0.42 - 0.38 * sq + 0.01 * sin(u * TAU * 6);
    const fl = max(high, leap); wings.forEach(({ w, s }) => { w.rotation.x = -s * (1.3 * fl + 0.35 * fl * sin(u * TAU * 20) + 1.0 * win(0.37, 0.4, 0.48, 0.51, u) + 0.5 * (hop1 + hop2) + 0.9 * flat); });
    eyes.forEach((e) => { e.scale.y = min(blink(u, 0.02, 0.345, 0.63), 1 - 0.6 * flat); });
    legs.forEach(({ s, leg, o }) => { o.position.set(0.05 - 0.05 * air, 0.035 + 0.05 * air, s * 0.12); place(leg, o.position.toArray(), [0, B.position.y - 0.2 * (1 - sq), s * 0.11]); });
    [win(0.03, 0.06, 0.22, 0.26, u), win(0.33, 0.36, 0.52, 0.56, u), win(0.62, 0.65, 0.8, 0.84, u)].forEach((k, i) => { tiles[i].f.color.copy(COLD).lerp(HOT, k); tiles[i].sg.scale.setScalar(1 + 0.12 * k); });
  } };
}
sketch('tile-hopper-bytecode', hopper, 1.4, 1.12, 0, 7);

}

{
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));            // eases up a..b, down c..d
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // one soft bump
const kf = (u, keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], S(keys[i - 1][0], keys[i][0], u)); return keys[keys.length - 1][1]; };
const frac = (v) => v - floor(v);
const blink = (u, ...at) => at.reduce((k, t) => k * (1 - 0.92 * hump(t - 0.025, t + 0.025, u)), 1);
const scenery = loose_ => { loose_.userData.detached = true; return loose_; };
const loose = (o) => { o.userData.detached = true; return o; };
// a limb piece that always reaches from a to b
function bone(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c); o.set = (a, b) => { const A = V(...a), d = V(...b).sub(A), l = max(1e-3, d.length()); o.scale.set(1, l, 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; return o; }
// hip -> bent joint -> foot, with balls at the three places
function limb(p, c, r, len, foot = [1.5, 0.75, 1.1]) {
  const a = bone(p, c, r, r * 0.85), b = bone(p, c, r * 0.85, r * 0.7), h = ball(p, c, r, 0, 0, 0), k = ball(p, c, r * 0.9, 0, 0, 0), f = ball(p, c, r * 1.1, 0, 0, 0, ...foot);
  const L = { meshes: [a, b, h, k, f], foot: f, set(H, F, bend) { const d = V(...F).sub(V(...H)), l = d.length(), mid = V(...H).addScaledVector(d, 0.5), n = V(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); a.set(H, K); b.set(K, F); h.position.set(...H); k.position.set(...K); f.position.set(...F); } };
  return L;
}
// a planted walking foot: distance s travelled so far; returns where along the path the foot is and how high
function step(s, stride, phase, lift) { const p = frac(s / stride + phase), stance = 0.65; if (p < stance) return [s + stride * (stance / 2 - p), 0]; const k = (p - stance) / (1 - stance); return [s + stride * (-stance / 2 + stance * S(0, 1, k)), lift * sin(PI * k)]; }
const world = (o, q) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(...q)).toArray(); };
const own = (mesh, c) => { mesh.material = m(c).clone(); return mesh; };
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
function eye(p, x, y, z, r = 0.08) { const g = grp(p, x, y, z), s = z < 0 ? -1 : 1; ball(g, '#fff8e0', r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.55, 0.005, s * r * 0.5); return g; }


const SL = '#b59a78', SLD = '#7d6350', FACE = '#f6ead0', MASK = '#4a2f2a';
function slothHead(p) {
  const H = grp(p); ball(H, SL, 0.28, 0, 0, 0); ball(H, FACE, 0.24, 0.09, -0.01, 0, 0.8, 0.95, 1.05); ball(H, INK, 0.055, 0.29, -0.03, 0, 1, 0.8, 1.4); const mouth = ball(H, MASK, 0.06, 0.27, -0.14, 0, 0.5, 0.25, 1.2);
  const eyes = [-1, 1].map((s) => { const q = ball(H, MASK, 0.095, 0.22, 0.04, s * 0.13, 0.6, 0.8, 1.35); q.rotation.x = s * 0.5; const open = grp(H, 0.285, 0.055, s * 0.11); ball(open, '#fff8e0', 0.06, 0, 0, 0); ball(open, INK, 0.032, 0.048, 0, 0); return open; });
  return { H, mouth, look(i, o) { eyes[i].scale.set(1, max(0.12, o), 1); eyes[i].position.x = 0.27 + 0.015 * min(1, o * 3); }, eyes };
}
function claws(p) { const g = grp(p); ball(g, SL, 0.1, 0, 0, 0); for (const k of [-1, 0, 1]) tube(g, FACE, [[0, 0, k * 0.03], [0.05, 0.13, k * 0.06], [0.17, 0.07, k * 0.08]], 0.026); return g; }
function armTo(p, len) { const l = limb(p, SL, 0.09, len, [1, 1, 1]), c = claws(p); l.foot.scale.setScalar(0.8); return { set(H, F, bend) { l.set(H, F, bend); c.position.set(...F); }, c }; }
function appSloth() {
  const G = new THREE.Group();
  bx(G, '#e8edf5', 2.4, 1.6, 0.08, 0, 1.1, -0.45); bx(G, '#2f5597', 2.4, 0.26, 0.55, 0, 1.96, -0.2); bx(G, '#2f5597', 2.4, 0.1, 0.65, 0, 0.3, -0.15); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(G, c, 0.075, -1.02 + i * 0.2, 1.96, 0.08);
  bx(G, '#8d9ab8', 0.62, 0.2, 0.44, 0.62, 0.45, 0.02); const btn = own(add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.22, 20), '#e0453f', 0.62, 0.66, 0.02), '#e0453f');
  const arrow = new THREE.Shape([[0, 0], [0, -0.46], [0.11, -0.36], [0.19, -0.54], [0.29, -0.5], [0.21, -0.32], [0.35, -0.31]].map((q) => new THREE.Vector2(...q)));
  const ptr = pointer(G, 0.95);
  const taps = [0].map(() => { const g = loose(grp(G, 0.62, 0.74, 0.3)); g.rotation.y = 0.55; for (const a of [1.0, 1.57, 2.14]) { const q = bx(g, '#5b6480', 0.16, 0.06, 0.04, cos(a) * 0.36, sin(a) * 0.36, 0); q.rotation.z = a; } return g; });
  const done = loose(grp(G)); done.rotation.y = 0.55; rod(done, '#1fbf4f', [-0.22, 0.02, 0], [-0.05, -0.17, 0], 0.085); rod(done, '#1fbf4f', [-0.05, -0.17, 0], [0.27, 0.23, 0], 0.085); ball(done, '#1fbf4f', 0.085, -0.05, -0.17, 0);
  const P = grp(G, -0.25, 1.83, 0.02), B = grp(P);
  ball(B, SL, 0.3, 0, -0.74, 0, 0.95, 1.3, 0.9); ball(B, SLD, 0.24, -0.08, -0.71, -0.06, 0.95, 1.35, 0.95);
  const hold = armTo(G, 1.0), press = armTo(G, 1.05), legs = [-1, 1].map(() => armTo(G, 0.6));
  const h = slothHead(B); h.H.position.set(0.04, -0.3, 0.24); h.H.rotation.y = -1.15;
  return { G, tick(u) {
    // .0-.45 six clicks jab the button, the sloth flinches at each; .46-.62 quiet, it looks about; .62-.76 one press; tick
    const T = [...Array(5)].map((_, i) => 0.1 + i * 0.05), hit = (i) => T[i], hits = T.reduce((k, _, i) => k + hump(hit(i) - 0.022, hit(i) + 0.022, u), 0), fl = 0.35 * hits;
    const busy = win(0.04, 0.08, 0.34, 0.4, u), wake = win(0.49, 0.56, 0.9, 0.96, u), wind = win(0.62, 0.7, 0.72, 0.755, u), down = win(0.725, 0.76, 0.84, 0.92, u), br = sin(u * TAU * 6), peek = win(0.49, 0.52, 0.54, 0.57, u) - win(0.56, 0.59, 0.61, 0.64, u);
    P.rotation.z = 0.24 * min(1, fl) + 0.025 * sin(u * TAU * 3) - 0.08 * down;
    const sh = world(B, [-0.1, -0.55, 0.1]); hold.set(sh, [-0.66, 1.9, 0.14], [-1, 0, 0.3]);
    const rest = [-0.02, 1.9, 0.14], high = [0.55, 1.5, 0.2], hitp = [0.55, 0.95 - 0.1 * hump(0.755, 0.8, u), 0.08];
    let tip = mix3(rest, high, S(0.62, 0.71, u)); tip = mix3(tip, hitp, S(0.722, 0.757, u)); tip = mix3(tip, rest, S(0.86, 0.97, u));
    press.set(world(B, [0.17, -0.55, 0.1]), tip, [1, 0.4, 0.3]); press.c.rotation.z = -2.6 * down - 0.6 * wind; press.c.scale.setScalar(1 + 0.45 * win(0.62, 0.7, 0.86, 0.96, u));
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.set(world(B, [s * 0.12, -1.0, 0.1]), world(B, [s * 0.22, -1.32 + 0.04 * sin(u * TAU * 3 + i) + 0.2 * min(1, fl), 0.25]), [s, 0, 0.5]); l.c.rotation.z = PI; });
    h.H.rotation.z = 0.3 * fl - 0.18 * wind - 0.3 * down + 0.02 * br; h.H.position.y = -0.3 + 0.015 * br - 0.07 * fl; h.H.position.x = 0.04 - 0.16 * min(1, fl); h.H.rotation.y = -1.15 + 0.5 * peek;
    const o = 0.6 * (1 - busy) * (1 - wake) + 0.3 * busy * max(0, 1 - 2 * fl) + wake * (1 + 0.45 * hump(0.52, 0.66, u)); h.look(0, o); h.look(1, o); h.mouth.scale.y = 0.25 + 0.8 * down + 0.6 * min(1, fl);
    btn.position.y = 0.66 - 0.11 * down - 0.07 * hits; blend(btn.material, '#e0453f', '#6cf06a', down);
    const inn = S(0.01, 0.08, u) * (1 - S(0.33, 0.42, u)); ptr.position.set(...scr(0.72 + 0.5 * (1 - inn), 0.68 - 0.14 * (1 - inn) - 0.05 * hits + 0.03, 0.62)); show(ptr, S(0.0, 0.05, u) * (1 - S(0.37, 0.42, u)));
    show(taps[0], hits);
    const tk = win(0.775, 0.81, 0.9, 0.95, u); done.position.set(1.0, 1.32 + 0.1 * S(0.775, 0.85, u), 0.3); done.scale.setScalar(max(0.001, tk * (1 + 0.3 * hump(0.79, 0.86, u))));
  } };
}
sketch('sloth-application--rev', appSloth, 1.38, 1.08, 0, 7);
// one square machine on the bank, one round machine in the water; the same star on both
function machines(G) {
  const q = grp(G, -1.61, 0.34, -0.25), r = grp(G, 1.63, 0.62, 0.25), DIM = '#46506e';
  bx(q, '#c9b48c', 0.8, 0.94, 0.72, 0, 0.47, 0); bx(q, '#1b2136', 0.64, 0.66, 0.04, 0, 0.54, 0.36); bx(q, INK, 0.03, 0.12, 0.46, 0.4, 0.28, 0);
  const c = add(r, new THREE.CylinderGeometry(0.52, 0.52, 0.72, 28), '#e0603c'); c.rotation.x = PI / 2; const d = add(r, new THREE.CylinderGeometry(0.42, 0.42, 0.04, 28), '#1b2136', 0, 0, 0.36); d.rotation.x = PI / 2;
  bx(r, '#e0603c', 0.2, 0.2, 0.56, -0.4, -0.24, 0); bx(r, INK, 0.03, 0.12, 0.46, -0.5, -0.24, 0);
  return [[q, 0.54], [r, 0]].map(([g, y]) => { const s = star(g, DIM, 0.56, 0, y); s.position.z = 0.42; const mt = own(s.children[0], DIM).material; return (k) => { blend(mt, DIM, '#ffe14a', min(1, k)); s.scale.setScalar(1 + 0.3 * max(0, k - 0) * 1); }; });
}

function newt() {
  const G = new THREE.Group(), a = '#2fb3a6', b = '#ffa53a', d = '#176a72';
  const headY = (x) => mix(ground(x) + 0.28, 0.36, wet(x)), ground = (x) => mix(0.34, 0.03, S(-0.45, 0.25, x)), wet = (x) => S(0.0, 0.35, x);
  bx(G, '#8a5a3a', 1.62, 0.34, 1.24, -1.21, 0.17, 0); for (let i = 0; i < 16; i++) { const x = -0.4 + i * 0.045; bx(G, '#8a5a3a', 0.047, ground(x), 1.24, x, ground(x) / 2, 0); }
  bx(G, '#3f78d8', 1.98, 0.24, 1.24, 1.165, 0.12, 0);
  // the round: left along the back to the square machine, about, right along the front to the round machine, about. s = 0 at the square one.
  const RR = 0.25, SX = 0.64, A = PI * RR, L = 4 * SX + 2 * A;
  const at = (s) => { let q = frac(s / L) * L; if (q < A) { const t = q / RR; return { x: -SX - RR * sin(t), z: -RR * cos(t), fx: -cos(t), fz: sin(t) }; } q -= A; if (q < 2 * SX) return { x: -SX + q, z: RR, fx: 1, fz: 0 }; q -= 2 * SX; if (q < A) { const t = q / RR; return { x: SX + RR * sin(t), z: RR * cos(t), fx: cos(t), fz: -sin(t) }; } q -= A; return { x: SX - q, z: -RR, fx: -1, fz: 0 }; };
  const body = [], n = 12, R = (i) => (i < 6 ? 0.18 - Math.abs(i - 2) * 0.012 : 0.144 * (1 - (i - 6) / 9));
  for (let i = 0; i < n; i++) { const g = grp(G), r = R(i); ball(g, a, r, 0, 0, 0, 1.2, 0.9, 1); ball(g, b, r * 0.82, 0, -r * 0.34, 0, 1.2, 0.72, 1); if (i >= 4) g.userData.fin = ball(g, d, r, 0, r * 0.75, 0, 0.95, 1.4, 0.25); else ball(g, b, 0.045, 0, r * 0.86, 0); body.push(g); }
  const H = grp(G); ball(H, a, 0.25, 0, 0, 0, 1.25, 0.82, 1.08); ball(H, b, 0.19, 0.05, -0.085, 0, 1.25, 0.6, 1); const eyes = [-1, 1].map((s) => eye(H, 0.09, 0.19, s * 0.17, 0.105));
  const legs = [[0.3, 1], [0.3, -1], [0.72, 1], [0.72, -1]].map(([off, s], i) => ({ off, s, ph: [0, 0.5, 0.75, 0.25][i], l: limb(G, d, 0.06, 0.4) }));
  const mill = machines(G), card = grp(G); bx(card, '#ffd23e', 0.34, 0.09, 0.4, 0, 0, 0); for (const k of [-0.09, 0.03]) bx(card, '#8a5a10', 0.05, 0.02, 0.24, k, 0.05, 0);
  const drops = [...Array(8)].map(() => loose(ball(G, '#cfeaff', 0.04, 0, 0, 0))), rings = [0, 1, 2].map(() => { const r = loose(add(G, new THREE.TorusGeometry(0.2, 0.022, 6, 24), '#bfe2ff', 0, 0.11, 0)); r.rotation.x = PI / 2; return r; });
  return { G, tick(u) {
    const s = kf(u, [[0, 0], [0.13, 0], [0.5, L / 2], [0.63, L / 2], [1, L]]), head = at(s), pos = (dist, side) => { const q = at(s - dist), w = wet(q.x), off = side + w * (0.035 + 0.17 * (dist / 1.4)) * sin(u * TAU * 8 - dist * 6); return [q.x - q.fz * off, 0, q.z + q.fx * off, q]; };
    body.forEach((g, i) => { const dist = 0.18 + i * 0.11, [x, , z, q] = pos(dist, 0), w = wet(x); g.position.set(x, mix(ground(x) + R(i) * 0.9 + 0.09, 0.22, w), z); g.rotation.y = Math.atan2(-q.fz, q.fx); if (g.userData.fin) g.userData.fin.scale.y = 1.2 + 0.9 * w; });
    { const [x, , z, q] = pos(0, 0), w = wet(x); H.position.set(x, headY(x), z); H.rotation.y = Math.atan2(-q.fz, q.fx); H.rotation.z = 0; }
    eyes.forEach((e) => { e.scale.y = blink(u, 0.3, 0.8); });
    legs.forEach((lg) => { const i = lg.off > 0.5 ? 5 : 1, c = body[i].position, q = at(s - 0.18 - i * 0.11), [fs, lift] = step(s - lg.off, L / 6, lg.ph, 0.1), f = at(fs), w = wet(c.x);
      const hip = [c.x - q.fz * lg.s * 0.11, c.y - 0.03, c.z + q.fx * lg.s * 0.11], walk = [f.x - f.fz * lg.s * 0.24, ground(f.x) + 0.045 + lift, f.z + f.fx * lg.s * 0.24], tuck = [c.x - q.fx * 0.2 - q.fz * lg.s * 0.25, c.y - 0.04, c.z - q.fz * 0.2 + q.fx * lg.s * 0.25];
      lg.l.set(hip, mix3(walk, tuck, w), [-q.fz * lg.s, 0.6, q.fx * lg.s]); });
    // the card: in its mouth, pushed into the machine, taken back
    const push = win(0.02, 0.05, 0.1, 0.13, u) + win(0.52, 0.55, 0.6, 0.63, u); H.position.x += head.fx * 0.05 * push; card.position.set(H.position.x + head.fx * (0.4 + 0.29 * push), H.position.y - 0.06, H.position.z + head.fz * 0.4); card.rotation.y = H.rotation.y;
    mill[0](win(0.045, 0.07, 0.14, 0.18, u)); mill[1](win(0.545, 0.57, 0.64, 0.68, u));

    // the splash, when the head drops in
    const t = frac(u - 0.33 + 1), k = t < 0.15 ? t / 0.15 : 1; drops.forEach((o, i) => { const an = i / 8 * TAU, r = 0.12 + 0.42 * k; o.position.set(0.3 + cos(an) * r, 0.24 + 0.3 * sin(PI * k), 0.3 + sin(an) * r * 0.6); o.scale.setScalar(max(0.001, sin(PI * k)) * 1.3); });
    rings.forEach((r, i) => { const k2 = frac(u * 4 + i / 3), w = wet(head.x); r.position.set(head.x - head.fx * 0.3, 0.25, head.z - head.fz * 0.3); const sc = max(0.001, w * sin(PI * k2)); r.scale.set(sc * (0.6 + 2 * k2), sc * (0.6 + 2 * k2), sc); });
  } };
}
sketch('newt-bytecode--rev', newt, 1.82, 0.72, 0, 7);
}

{
const lerp = (a, b, k) => a + (b - a) * k, popp = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return k <= 0 ? 0 : 1 - Math.exp(-6 * k) * cos(k * 9) * (1 - k); }, bump = (a, b, u) => sin(Math.PI * S(a, b, u)), blink = (u, ...at) => { let k = 1; for (const t of at) k = min(k, max(0.08, Math.min(1, Math.abs(u - t) / 0.014))); return k; };
function hollow(s, c, w = 1.05, { top = 1.05, d = 0.92, dz = 0.37, y0 = 0, lintel = 0.82 } = {}) {
  const h = lintel - y0 - 0.09, ym = y0 + 0.09 + h / 2, t = d / 2 - dz;
  bx(s, c, w, 0.09, d, 0, y0 + 0.045, 0); bx(s, c, w, top - lintel, d, 0, (top + lintel) / 2, 0); bx(s, c, 0.06, h, d, -w / 2 + 0.03, ym, 0);
  for (const k of [-1, 1]) { bx(s, c, w, h, t, 0, ym, k * (dz + t / 2)); bx(s, INK, w - 0.08, h, 0.012, 0.02, ym, k * (dz - 0.006)); }
  bx(s, INK, 0.012, h, dz * 2, -w / 2 + 0.066, ym, 0); bx(s, INK, w - 0.08, 0.012, dz * 2, 0.02, lintel - 0.006, 0);
}
const homeWindow = (s) => { hollow(s, '#4a78c8'); bx(s, '#eef2fa', 0.9, 0.66, 0.02, 0, 0.46, 0.465); bx(s, '#2f5597', 1.05, 0.2, 0.96, 0, 0.94, 0); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(s, c, 0.06, -0.36 + i * 0.17, 0.94, 0.485); for (const [i, y] of [0.64, 0.46, 0.28].entries()) bx(s, '#7f95c0', [0.62, 0.72, 0.45][i], 0.07, 0.02, [-0.07, -0.02, -0.15][i], y, 0.48); };
// the crab of the version the owner kept: pulled in (tuck) it narrows, lowers its eyes and backs through the doorway
function crabOld(C) {
  const c1 = '#c4567c', c2 = '#8e3a60', c3 = '#e88aa0';
  const B = grp(C, 0.2, 0.3, 0); ball(B, c1, 0.26, 0, 0, 0, 1.25, 0.8, 1); ball(B, c2, 0.2, -0.3, 0.02, 0, 1.3, 0.9, 1);
  const whites = [], eyes = [-1, 1].map((s) => { rod(B, c1, [0.16, 0.1, s * 0.1], [0.24, 0.4, s * 0.13], 0.035); whites.push(ball(B, PALE, 0.085, 0.25, 0.44, s * 0.13)); return ball(B, INK, 0.055, 0.31, 0.45, s * 0.14); });
  const feel = [-1, 1].map((s) => { const f = grp(B, 0.24, 0.1, s * 0.05); tube(f, c3, [[0, 0, 0], [0.12, 0.13, s * 0.06], [0.26, 0.16, s * 0.14], [0.4, 0.08, s * 0.22]], 0.026); return f; });
  const claw = (s, k) => { const g = grp(B, 0.18, -0.06, s * 0.2); rod(g, c2, [0, 0, 0], [0.2, -0.04, s * 0.1], 0.06); const h = grp(g, 0.26, -0.03, s * 0.12); ball(h, c1, 0.15 * k, 0, 0, 0, 1.2, 0.9, 0.7); rod(h, c3, [0.1 * k, 0.05 * k, 0], [0.36 * k, 0.1 * k, 0], 0.07 * k, 0.02); const j = grp(h, 0.1 * k, -0.05 * k, 0); rod(j, c3, [0, 0, 0], [0.24 * k, 0, 0], 0.055 * k, 0.015); return { g, j }; };
  const cl = [claw(1, 1.25), claw(-1, 0.75)];
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const g = grp(B, -0.02 - i * 0.17, -0.04, s * 0.18); rod(g, c1, [0, 0, 0], [0.03, 0.1, s * 0.2], 0.05); rod(g, c2, [0.03, 0.1, s * 0.2], [0.06, -0.24, s * 0.32], 0.05, 0.02); legs.push([g, i * 2 + (s > 0 ? 1 : 0)]); }
  return { pose(u, tuck, fear, peep, idle) {
    const c = S(0, 0.25, tuck), t = tuck - 0.3 * peep;
    B.position.set(0.36 - 0.86 * t, 0.3 + 0.03 * c + 0.012 * sin(u * TAU * 6) * (1 - c), 0); B.scale.set(1 - 0.22 * c, 1 - 0.2 * c + 0.1 * peep, 1 - 0.4 * c);
    legs.forEach(([g, i]) => { g.rotation.y = 0.16 * sin(u * TAU * 4 + i * 1.6) * idle; }); feel.forEach((f, i) => { f.rotation.z = 0.2 * sin(u * TAU * 3 + i * 2) + 0.5 * fear; });
    cl.forEach(({ g, j }, i) => { g.rotation.z = 0.12 * sin(u * TAU * 2 + i) * (1 - c) + 0.25 * fear + 0.1 * c; j.rotation.z = -0.3 - 0.25 * sin(u * TAU * 4 + i) * (1 - c); });
    eyes.forEach((o) => { o.scale.setScalar(1 + 0.3 * peep); o.position.x = 0.31 + 0.03 * fear + 0.04 * peep; }); whites.forEach((o) => o.scale.setScalar(1 + 0.25 * fear + 0.4 * peep));
  } };
}
// Window crab: a pointer presses the yellow button, the crab ducks in and the window shrinks to an icon; a press on the icon brings it back
function minimise() {
  const G = new THREE.Group(), W0 = grp(G, -0.02, 0, 0), C = grp(W0), sh = grp(C, -0.45, 0, 0); W0.rotation.y = -0.18; homeWindow(sh);
  const yellow = ball(sh, '#ffcf3a', 0.085, -0.19, 0.94, 0.49, 1, 1, 0.6); bx(sh, '#5a3a08', 0.09, 0.028, 0.02, -0.19, 0.94, 0.545);
  const me = crabOld(C), ptr = pointer(G, 0.85), win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
  return { G, tick(u) {
    const tuck = S(0.27, 0.38, u) * (1 - S(0.79, 0.9, u)), fear = win(0.215, 0.24, 0.28, 0.34, u), small = S(0.38, 0.46, u) * (1 - S(0.73, 0.79, u)), peep = win(0.5, 0.55, 0.68, 0.73, u), press = bump(0.2, 0.24, u), press2 = bump(0.69, 0.73, u);
    const out = 1 - tuck; me.pose(u, tuck, fear, peep, out * (1 - fear));
    const k = 1 - 0.5 * small + 0.07 * bump(0.77, 0.86, u); C.scale.set(k, k * (1 - 0.12 * press2 - 0.1 * bump(0.45, 0.51, u)), k); C.position.set(-0.15 * small, 0.09 * fear, 0);
    yellow.scale.setScalar(1 - 0.35 * press);
    const go = S(0.05, 0.18, u), wait = S(0.27, 0.38, u), back = S(0.58, 0.68, u), off = S(0.8, 0.92, u);
    const A = [0.95, 1.7], B = [-0.71, 1.36], D = [0.9, 1.3], E = [-0.5, 0.66], mixTo = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
    let p = mixTo(A, B, go); p = mixTo(p, D, wait); p = mixTo(p, E, back); p = mixTo(p, A, off); ptr.position.set(...scr(p[0], p[1] - 0.04 * (press + press2), 0.95)); const z = 1 - 0.14 * (press + press2); show(ptr, z * max(S(0.02, 0.07, u) * (1 - S(0.32, 0.38, u)), S(0.56, 0.61, u) * (1 - S(0.86, 0.91, u))));
  } };
}
sketch('hermit-window--rev', minimise, 1.2, 0.84, 0, 7);

}

{
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t));
const bump = (t, a, b) => sin(PI * S(a, b, t));
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; }; // overshoots, then settles
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends move every picture */
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 20), c, x, y, z);
const free = (o) => { o.userData.detached = true; return o; };
const GLYPH = { 2: '111001111100111', 3: '111001111001111', 5: '111100111001111', '+': '000010111010000' };
/** a mark of little blocks on a face that looks along +z */
const glyph = (p, ch, z, s, c = INK) => { const d = GLYPH[ch]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, (i % 3 - 1) * s, (2 - Math.floor(i / 3)) * s, z); };

// ---- bytecode: the two-tile window -------------------------------------------------------------------------------------

// The note wringer, face on: the rollers are its mouth. Paper runs from the reel on its head, through the mouth, to the reel between its legs;
// the coloured lines (code) go through, the grey lines that start with // (notes) are squeezed out at the side and drop.
function wringer() {
  const G = new THREE.Group(), R = grp(G, -0.12, 0, 0.06); R.rotation.y = 0.55;
  const IRON = '#56627f', WOOD = '#c98a4a', ROLL = '#e2a65c', RED = '#d8452f', PAPER = '#fbf7e8', NOTE = '#7b8397', COL = ['#2f6fe0', '#f0503a', '#1f9e55'];
  const NIP = 0.98, TOP = 1.72, LOW = 0.32, r = 0.19, STEP = 0.48, LAP = 3 * STEP, B = grp(R);
  for (const s of [-1, 1]) { rod(B, IRON, [s * 0.6, 0.1, 0], [s * 0.6, 1.78, 0], 0.09, 0.075); ball(B, WOOD, 0.15, s * 0.62, 0.075, 0.05, 1.2, 0.5, 1.4); ball(B, IRON, 0.1, s * 0.6, 1.78, 0); }
  const reel = (y) => { const g = grp(B, 0, y, -r); rod(B, WOOD, [-0.62, y, -r], [0.62, y, -r], 0.05); rod(g, PAPER, [-0.42, 0, 0], [0.42, 0, 0], r - 0.004); for (const s of [-1, 1]) rod(g, WOOD, [s * 0.42, 0, 0], [s * 0.46, 0, 0], r + 0.035); return g; }; reel(TOP); reel(LOW);
  for (const y of [TOP, LOW]) for (const s of [-1, 1]) rod(B, IRON, [s * 0.6, y, 0], [s * 0.6, y, -r], 0.05);
  bx(B, PAPER, 0.84, TOP - LOW, 0.012, 0, (TOP + LOW) / 2, -0.006);
  const rolls = [0.15, -0.16].map((z) => { const h = grp(B, 0, NIP, z), g = grp(h); g.userData.h = h; rod(h, ROLL, [-0.56, 0, 0], [0.56, 0, 0], 0.13); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; rod(g, '#a8682e', [-0.52, cos(a) * 0.12, sin(a) * 0.12], [0.52, cos(a) * 0.12, sin(a) * 0.12], 0.022); } return g; });
  for (const s of [-1, 1]) ball(B, IRON, 0.16, s * 0.6, NIP, 0.08, 0.7, 1, 1.4);
  const wheel = grp(B, -0.84, NIP, 0.1); rod(B, IRON, [-0.6, NIP, 0.06], [-0.84, NIP, 0.06], 0.05); ring(wheel, RED, 0.2, 0.04, 0, 0, 0); for (let k = 0; k < 2; k++) { const a = k / 2 * PI; rod(wheel, RED, [cos(a) * -0.2, sin(a) * -0.2, 0], [cos(a) * 0.2, sin(a) * 0.2, 0], 0.028); }
  const eyes = [-1, 1].map((s) => { const g = grp(B, s * 0.6, 1.42, 0.13); ball(g, PALE, 0.19, 0, 0, 0); const p = ball(g, INK, 0.1, 0, 0, 0.12); return { g, p }; });
  // a line's place: d above the mouth (or below it, going down), then on round the reel
  const put = (o, d, down) => { const run = down ? NIP - LOW : TOP - NIP, a = max(0, d - run) / r, y = down ? LOW : TOP, k = down ? -1 : 1; if (a > 0) { o.position.set(0, y + k * r * sin(a), -r + r * cos(a)); o.rotation.x = -k * a; } else { o.position.set(0, NIP + k * d, 0); o.rotation.x = 0; } o.visible = a < 2.6; };
  const wrap = (v) => ((v % LAP) + LAP) % LAP;
  const line = (i) => { const g = free(grp(B)), w = [0.6, 0.44, 0.6][i % 3]; bx(g, COL[i % 3], w, 0.13, 0.03, w / 2 - 0.32, 0, 0.012); return g; }, code = [0, 1, 2].map(line), clean = [0, 1, 2, 3, 4, 5].map(line);
  const note = () => { const g = free(grp(B)); for (const x of [-0.27, -0.14]) rod(g, NOTE, [x - 0.04, -0.09, 0.02], [x + 0.04, 0.09, 0.02], 0.026); tube(g, NOTE, [[-0.01, -0.04, 0.02], [0.06, 0.04, 0.02], [0.13, -0.04, 0.02], [0.2, 0.04, 0.02], [0.27, -0.04, 0.02]], 0.026); return g; }, notes = [0, 1, 2].map(note), shed = [0, 1, 2].map(note);
  return { G, tick(u) {
    const q = u * 3, n = floor(q), f = q - n, P = STEP * (n + f + 0.12 * sin(TAU * f)), chew = S(0.28, 0.42, f) * (1 - S(0.58, 0.72, f)); // slow while it squeezes a note
    code.forEach((o, j) => put(o, wrap(j * STEP - P), false)); clean.forEach((o, j) => put(o, wrap(P / 2 - j * STEP / 2), true));
    let look = 0; notes.forEach((o, j) => { const d = wrap((j + 0.5) * STEP - P), at = (j + 0.42) / 3, k = ((u - at) % 1 + 1) % 1; // k: time since this note reached the mouth
      put(o, d, false); if (k < 0.5) o.visible = false;
      const out = S(0, 0.05, k), slide = S(0.03, 0.11, k), fall = min(1, max(0, (k - 0.09) / 0.07)), hop = fall >= 1 ? 0.09 * hump3((k - 0.16) / 0.05) : 0, s = shed[j]; look = max(look, S(0, 0.05, k) * (1 - S(0.2, 0.26, k)));
      s.visible = k < 0.4; s.position.set(1.08 * slide, L(NIP + 0.1, 0.1, fall * fall) + hop, 0.36 * out); s.rotation.z = -0.5 * sin(PI * fall); s.scale.setScalar(max(0.001, (0.8 + 0.35 * slide) * (1 - S(0.33, 0.4, k)))); });
    const turn = P / LAP * TAU; rolls[0].rotation.x = -turn * 2; rolls[1].rotation.x = turn * 2; wheel.rotation.z = -turn;
    B.scale.set(1 + 0.03 * chew, 1 - 0.04 * chew, 1); rolls[0].userData.h.position.z = 0.15 + 0.03 * chew * sin(f * TAU * 6);
    eyes.forEach(({ g, p }) => { g.scale.y = 1 - 0.45 * chew * (1 - look); p.position.set(0.07 * look, 0.05 * (1 - look) - 0.07 * look, 0.12); });
  } };
}
const hump3 = (v) => (v > 0 && v < 1 ? sin(PI * v) : 0);
sketch('comment-mangle-bytecode--rev', wringer, 1.16, 0.9, 0, 6);

}

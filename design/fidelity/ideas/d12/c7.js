// copied from ideas/c7 (mouse, paper bird, thread drive, barrel organ), then given their signs
// Set c7: simple critters for MINIX userspace, the MINIX kernel and microcode. The critter faces +x; stages are turned so +x is screen right.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';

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


function drive() {
  const { G, R } = stage(0.55), BODY = '#c9d2e8', D = '#4c5578';
  const V = grp(R, -0.3, 0, 0);
  const wheels = [-0.34, 0.34].flatMap((x) => [-0.3, 0.34].map((z) => { const w = grp(V, x, 0.16, z); disc(w, D, 0.16, 0.09, 0, 0, 0).rotation.x = PI / 2; for (const s of [-1, 1]) bx(w, PALE, 0.2, 0.045, 0.11, 0, 0, 0).rotation.z = s * PI / 4; return w; }));
  const bd = grp(V, 0, 0.22, 0); bx(bd, BODY, 0.94, 0.6, 0.66, 0, 0.3, 0); bx(bd, D, 0.98, 0.09, 0.7, 0, 0.63, 0); bx(bd, INK, 0.02, 0.1, 0.52, 0.475, 0.16, 0);
  const ey = eye(bd, 0.12, 0.38, 0.34, 0.19); const led = ball(bd, '#41506a', 0.065, -0.28, 0.36, 0.34); led.material = led.material.clone();
  const tray = grp(bd, 0.02, 0.16, 0); bx(tray, D, 0.8, 0.07, 0.5, 0, 0, 0); 
  const cloud = loose(grp(R, 0.7, 1.82, 0)); for (const [x, y, r] of [[-0.3, -0.03, 0.2], [-0.04, 0.07, 0.28], [0.27, 0, 0.22], [0.08, -0.07, 0.22], [-0.16, -0.08, 0.2]]) ball(cloud, '#eaf1ff', r, x, y, 0, 1, 0.92, 0.7);
  const cd = loose(grp(R)); const face_ = grp(cd); const ring = (c, r, t) => disc(face_, c, r, t, 0, 0, 0); ring('#b9c4d8', 0.33, 0.035); ring('#e8fbff', 0.27, 0.045); ring('#8fe8ff', 0.19, 0.05); ring('#4c5578', 0.075, 0.06);
  for (const [a0, c] of [[0.5, '#ff9ad0'], [3.6, '#ffe27a']]) add(face_, new THREE.RingGeometry(0.11, 0.25, 8, 1, a0, 0.75), c, 0, 0.032, 0).rotation.x = -PI / 2;
  const col0 = new THREE.Color('#41506a'), col1 = new THREE.Color('#7ff0a0');
  return { G, tick(u) {
    const x = kf(u, [[0, -0.55], [0.17, -0.22], [0.84, -0.22], [1, -0.55]]); V.position.x = x; wheels.forEach((w) => (w.rotation.z = -x / 0.16));
    const out = kf(u, [[0.2, 0], [0.24, -0.06], [0.34, 1.08], [0.38, 1], [0.66, 1], [0.69, 1.08], [0.76, 0]]);
    const hum = env(u, 0.75, 0.79, 0.9, 0.96), br = sin(u * TAU * 6);
    bd.position.y = 0.22 + 0.012 * br + 0.11 * bump(u, 0.76, 0.86) + 0.012 * hum * sin(u * TAU * 40);
    bd.rotation.z = -0.05 * bump(u, 0.22, 0.34) + 0.025 * hum * sin(u * TAU * 24);
    const tx = 0.02 + 0.72 * max(-0.05, out); tray.position.set(tx, 0.16, 0); tray.rotation.z = -0.05 * bump(u, 0.52, 0.6);
    const down = S(0.36, 0.53, u), up = S(0.57, 0.68, u), dip = 0.05 * bump(u, 0.52, 0.6);
    const lx = x + tx + 0.16, ly = 0.22 + 0.16 + 0.09 - dip;
    const out2 = S(0.3, 0.36, u), by = L(L(1.82, 1.45, out2), ly, S(0.38, 0.56, u));
    cd.position.set(lx, by, 0.06); const flat = S(0.46, 0.56, u); face_.rotation.set(0, TAU * 1.5 * S(0.3, 0.56, u) + TAU * 4 * S(0.56, 0.96, u), 0); cd.rotation.x = L(1.2, 0.12, flat);
    size(cd, S(0.29, 0.34, u) * (1 - S(0.71, 0.77, u)));
    size(cloud, Sg.pop(0.2, 0.96, u, 0.07)); cloud.position.y = 1.82 + 0.025 * sin(u * TAU * 4);
    ey.look(S(0.28, 0.34, u) * (1 - S(0.7, 0.76, u)), L(0, 0.9, env(u, 0.36, 0.4, 0.44, 0.52)) - 0.6 * env(u, 0.48, 0.54, 0.66, 0.72));
    ey.open(blink(u, 6, 0.08, 0.6, 0.93) * (1 - 0.75 * hum));
    led.material.color.copy(col0).lerp(col1, env(u, 0.52, 0.57, 0.9, 0.96));
  } };
}
function organ() {
  const { G, R } = stage(0.55); const WD = '#b8432f', TR = '#f0c04a', D = '#5a2a1a';
  const O = grp(R); O.rotation.y = -0.45;
  const wheels = [-0.38, 0.38].map((x) => { const w = grp(O, x, 0.275, 0.36); torus(w, TR, 0.22, 0.055); for (let i = 0; i < 4; i++) rod(w, TR, [0, 0, 0], [cos(i * TAU / 4) * 0.22, sin(i * TAU / 4) * 0.22, 0], 0.025); ball(w, D, 0.07, 0, 0, 0.02); return w; });
  for (const x of [-0.38, 0.38]) rod(O, D, [x, 0.275, -0.3], [x, 0.275, 0.36], 0.05);
  const bd = grp(O, 0, 0.3, 0); bx(bd, WD, 1.0, 0.78, 0.56, 0, 0.39, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.8, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.02, 0);
  bx(bd, INK, 0.5, 0.07, 0.03, -0.08, 0.3, 0.29);
  const card = grp(bd, -0.08, 0.3, 0.31); card.rotation.x = -0.35; bx(card, PALE, 0.42, 0.36, 0.035, 0, -0.17, 0); ball(card, '#d0201f', 0.13, 0.02, -0.21, 0.03, 1, 1, 0.4);
  const blank = grp(bd, -0.08, 0.3, 0.31); bx(blank, '#c3c8d6', 0.42, 0.36, 0.035, 0, -0.17, 0); for (let i = 0; i < 3; i++) bx(blank, '#6c7388', 0.28, 0.03, 0.02, 0, -0.14 - i * 0.07, 0.022);
  card.userData.detached = blank.userData.detached = true;
  const no = Sg.face(G, 0, 0, 0), yes = Sg.face(G, 0, 0, 0); Sg.cross(no); Sg.tick(yes);
  const lens = eye(bd, 0, 0.56, 0.3, 0.18); torus(lens.e, TR, 0.19, 0.04);
  const pipes = [-2, -1, 0, 1, 2].map((i) => { const g = grp(bd, i * 0.19, 0.83, -0.05); g.rotation.z = -i * 0.17; const h = 0.54 - Math.abs(i) * 0.09; rod(g, TR, [0, 0, 0], [0, h, 0], 0.07); ball(g, D, 0.075, 0, h, 0, 1, 0.45, 1); return g; });
  const cr = grp(bd, 0.53, 0.42, 0.05); rod(cr, D, [-0.04, 0, 0], [0.09, 0, 0], 0.08); const crank = grp(cr, 0.1, 0, 0); rod(crank, TR, [0, 0, 0], [0, 0.27, 0], 0.045); rod(crank, TR, [0, 0.27, 0], [0.16, 0.27, 0], 0.035); ball(crank, D, 0.08, 0.17, 0.27, 0);
  const notes = [0, 1, 2].map(() => note(R, '#fff1b0'));
  return { G, tick(u) {
    const x = kf(u, [[0, -0.35], [0.24, 0.2], [0.86, 0.2], [1, -0.35]]); O.position.x = x; wheels.forEach((w) => (w.rotation.z = -x / 0.27));
    const roll = env(u, 0.01, 0.05, 0.2, 0.25) + env(u, 0.86, 0.89, 0.96, 1);
    const look = max(env(u, 0.19, 0.23, 0.28, 0.32), env(u, 0.5, 0.53, 0.57, 0.6)), play = env(u, 0.62, 0.66, 0.84, 0.88), nope = env(u, 0.3, 0.33, 0.42, 0.45);
    no.position.set(x + 0.1, 2.06, 0.3); yes.position.set(x + 0.1, 2.06, 0.3); Sg.show(no, Sg.pop(0.29, 0.45, u, 0.035) * 0.8); Sg.show(yes, Sg.pop(0.57, 0.7, u, 0.035) * 0.85);
    bd.position.y = 0.3 + 0.012 * sin(u * TAU * 6) + 0.03 * roll * Math.abs(sin(u * TAU * 16)) + 0.08 * play * Math.abs(sin(u * TAU * 11));
    bd.rotation.x = 0.2 * look; bd.rotation.z = 0.02 * sin(u * TAU * 4) + 0.08 * play * sin(u * TAU * 5.5 + 0.2) - 0.09 * look;
    lens.look(-0.3 * look, -1.1 * look); lens.e.scale.setScalar(1 + 0.25 * look); lens.e.scale.y *= blink(u, 8, 0.12, 0.93) * (1 - 0.65 * play) * (1 - 0.4 * nope);
    bd.rotation.y = 0.2 * nope * sin(u * TAU * 34);
    // the unmarked card is spat out and falls; the sealed one flies in, is read and is drawn inside; a new unmarked one comes
    const spit = S(0.34, 0.44, u), back = S(0.9, 0.96, u);
    blank.position.set(-0.08 - 0.62 * (u < 0.6 ? spit : 0), 0.3 + (u < 0.6 ? 0.3 * sin(Math.PI * spit) - 0.16 * spit : 0), 0.31 + 0.3 * (u < 0.6 ? spit : 0)); blank.rotation.set(-0.35, 0, u < 0.6 ? 2.2 * spit : 0); size(blank, u < 0.6 ? 1 - S(0.41, 0.46, u) : back);
    const inn = S(0.42, 0.5, u), eat = S(0.66, 0.82, u);
    card.position.set(L(0.95, -0.08, inn), L(0.55, 0.3, inn) + 0.25 * sin(Math.PI * inn) + 0.34 * eat, 0.31 + 0.25 * sin(Math.PI * inn)); card.rotation.z = -1.2 * (1 - inn); card.scale.set(1, max(0.001, 1 - eat), 1); card.visible = u > 0.42 && eat < 0.98;
    crank.rotation.x = -TAU * 3 * S(0.63, 0.86, u);
    pipes.forEach((p, i) => p.scale.set(1, 1 + 0.25 * play * max(0, sin(u * TAU * 11 + i * 1.2)), 1));
    notes.forEach((n, i) => flyNote(n, (u - 0.66 - i * 0.07) / 0.15, [x + [-0.3, 0.3, 0][i], 1.55, 0.2], [-0.55, 0.55, 0.15][i], 0.55));
  } };
}
function mouse() {
  const { G, R } = stage(0.55); const TIN = '#e8a12f', TIN2 = '#b06d18', K = '#f6e2a0', PK = '#e8705a';
  const M = grp(R), Y = grp(M), T = grp(Y), B = grp(T, 0, 0.11, 0); // T tips about the left wheels
  ball(B, TIN, 0.38, 0, 0.26, 0, 1.3, 0.9, 0.95); ball(B, TIN, 0.24, 0.42, 0.26, 0, 1.3, 0.85, 0.85); ball(B, PK, 0.07, 0.73, 0.25, 0);
  torus(B, TIN2, 0.34, 0.03, -0.05, 0.26, 0).rotation.y = PI / 2;
  const eyes = [-1, 1].map((k) => { const g = grp(B, 0.54, 0.36, k * 0.15); g.rotation.y = PI / 2 - k * 0.8; return eye(g, 0, 0, 0.03, 0.085); });
  const ears = [-1, 1].map((k) => { const g = grp(B, 0.22, 0.52, k * 0.2); disc(g, TIN2, 0.19, 0.06, 0, 0.14, 0).rotation.set(0, 0, PI / 2); disc(g, PK, 0.12, 0.07, 0.005, 0.14, 0).rotation.set(0, 0, PI / 2); g.rotation.y = -k * 0.45; return g; });
  const tail = grp(B, -0.46, 0.24, 0); tube(tail, TIN2, [[0, 0, 0], [-0.24, -0.08, 0], [-0.4, 0.06, 0.04], [-0.46, 0.24, 0]], 0.035);
  const key = grp(B, -0.2, 0.55, 0); rod(key, K, [0, 0, 0], [0, 0.24, 0], 0.045); const bow = grp(key, 0, 0.24, 0); for (const k of [-1, 1]) torus(bow, K, 0.12, 0.042, k * 0.13, 0.08, 0);
  const wh = [-0.24, 0.24].flatMap((x) => [-1, 1].map((k) => { const w = grp(T, x, 0.12, k * 0.3); disc(w, INK, 0.12, 0.09, 0, 0, 0).rotation.x = PI / 2; bx(w, K, 0.16, 0.04, 0.1, 0, 0, 0); return w; }));
  const again = Sg.face(G, 0, 0, 0); const ring = Sg.reload(again, '#7dea6a', 0.82);
  const gl = [[-0.85, 0.75], [0.95, 0.95]].map(([a, b]) => { const g = Sg.face(G, 0, 0, 0); Sg.star(g, '#fff6c8', 1, 0, 0, 4, 0.13); return { g, a, b }; });
  return { G, tick(u) {
    again.position.set(0.34, 1.34, 0.1); Sg.show(again, Sg.pop(0.535, 0.8, u, 0.04)); ring.rotation.z = -TAU * 1.5 * S(0.54, 0.74, u);
    gl.forEach(({ g, a, b }, i) => { g.position.set(a + 0.3, b, 0.4); Sg.show(g, Sg.pop(0.61 + 0.03 * i, 0.74 + 0.03 * i, u, 0.04) * 0.36); });
    const x = kf(u, [[0, -0.35], [0.06, -0.24], [0.2, 0.3], [0.29, 0.48], [0.68, 0.48], [0.7, 0.48], [0.94, -0.35]]);
    const turn = S(0.6, 0.69, u) * PI + S(0.92, 1, u) * PI;
    const run = env(u, 0, 0.04, 0.18, 0.3) + env(u, 0.68, 0.72, 0.9, 0.96);
    const tip = kf(u, [[0.31, 0], [0.34, -0.16], [0.42, 1.45], [0.445, 1.3], [0.465, 1.4], [0.535, 1.4], [0.56, 1.5], [0.6, -0.12], [0.63, 0]]);
    M.position.x = x; Y.rotation.y = turn; Y.position.y = 0.22 * bump(u, 0.55, 0.63) + 0.13 * (bump(u, 0.6, 0.69) + bump(u, 0.92, 1));
    // tips onto its side, about the edge of the near wheels
    T.position.set(0, 0.345 * sin(Math.abs(tip)), Math.sign(tip) * 0.345 * (1 - cos(tip))); T.rotation.x = tip;
    B.position.y = 0.11 + 0.035 * run * Math.abs(sin(u * TAU * 30)); B.rotation.z = -0.07 * bump(u, 0.2, 0.3);
    wh.forEach((w) => (w.rotation.z = -x / 0.12 * (cos(turn) >= 0 ? 1 : -1)));
    key.rotation.y = TAU * kf(u, [[0, 0], [0.18, 3], [0.31, 3.75], [0.47, 3.75], [0.5, 3.6], [0.55, 5], [0.94, 9], [1, 9]]);
    key.scale.setScalar(1 + 0.45 * bump(u, 0.47, 0.57));
    eyes.forEach((e) => e.open(blink(u, 7, 0.15, 0.8) * (1 - 0.85 * env(u, 0.36, 0.44, 0.53, 0.57))));
    ears.forEach((g, i) => (g.rotation.z = -0.35 * run + 0.5 * env(u, 0.3, 0.4, 0.53, 0.58) + 0.15 * sin(u * TAU * 12 + i) * run));
    tail.rotation.y = 0.35 * sin(u * TAU * 14) * run + 0.1 * sin(u * TAU * 4);
  } };
}
function tri(p, c, a, b, d) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...d], 3)); g.computeVertexNormals(); const o = add(p, g, c); for (const [s, t] of [[a, b], [b, d], [d, a]]) rod(p, '#8a4a10', s, t, 0.014); return o; }
function dart() {
  const { G, R } = stage(0.55); const A = '#ffd27a', A2 = '#f0a83a', A3 = '#d98518';
  const house = (x) => { const roof = grp(R, x, 0, 0); roof.scale.setScalar(0.92); for (const k of [-1, 1]) { const s = bx(roof, '#9a4a24', 0.72, 0.12, 0.8, k * 0.27, 0.36, 0); s.rotation.z = -k * 0.72; } bx(roof, '#c98a3a', 0.62, 0.3, 0.56, 0, 0.15, 0); const w = bx(roof, '#6a4a28', 0.16, 0.18, 0.02, 0, 0.15, 0.29); w.material = w.material.clone(); return w; };
  const HX = 0.95, win1 = house(-HX), win2 = house(HX);
  const letter = Sg.face(G, 0, 0, 0); bx(letter, '#ffffff', 0.54, 0.36, 0.05, 0, 0, 0); for (const k of [-1, 1]) rod(letter, '#7a86a8', [k * 0.26, 0.17, 0.04], [0, -0.02, 0.04], 0.02); ball(letter, '#e0342c', 0.075, 0, -0.02, 0.05, 1, 1, 0.5);
  const beak = new THREE.Vector3(), DIM = new THREE.Color('#6a4a28'), LIT = new THREE.Color('#fff09a');
  const F = grp(R), Ba = grp(F), B = grp(Ba); B.scale.setScalar(1.25);
  // the folded body: two walls meeting in a keel
  for (const k of [-1, 1]) tri(B, k > 0 ? A2 : A3, [0.6, 0.14, 0], [-0.3, 0.2, k * 0.08], [-0.02, -0.14, 0]);
  const wings = [-1, 1].map((k) => { const w = grp(B, 0.02, 0.18, k * 0.05); tri(w, A, [0.34, -0.01, 0], [-0.22, 0.01, 0], [-0.55, 0.03, k * 0.85]); tri(w, A2, [0.34, -0.01, 0], [-0.55, 0.03, k * 0.85], [-0.02, 0.02, k * 0.48]); return { w, k }; });
  const tail = grp(B, -0.24, 0.14, 0); for (const k of [-1, 1]) tri(tail, A2, [0, 0, k * 0.02], [-0.55, 0.16, k * 0.26], [-0.22, 0.0, k * 0.03]);
  const eyes = [-1, 1].map((k) => ball(B, INK, 0.055, 0.28, 0.11, k * 0.035));
  return { G, tick(u) {
    const go = S(0.14, 0.42, u), ret = S(0.62, 0.9, u), fly = env(u, 0.14, 0.19, 0.38, 0.43) + env(u, 0.62, 0.67, 0.86, 0.91);
    const x = -HX + 2 * HX * (go - ret), up = 0.55 * sin(PI * go) ** 0.8 + 0.7 * sin(PI * ret) ** 0.8;
    F.position.set(x, 0.78 + up, 0);
    F.rotation.y = PI * (S(0.52, 0.61, u) + S(0.93, 1, u)); Ba.rotation.x = -0.4 * fly; Ba.rotation.z = 0.25 * bump(u, 0.13, 0.25) - 0.2 * bump(u, 0.3, 0.44) + 0.25 * bump(u, 0.61, 0.73) - 0.2 * bump(u, 0.78, 0.92) - 0.35 * bump(u, 0.43, 0.52) + 0.02 * sin(u * TAU * 4);
    // the letter: in the beak, then set on the far roof and taken inside
    G.updateMatrixWorld(true); B.localToWorld(beak.set(0.72, 0.02, 0));
    const set = S(0.43, 0.5, u), inn = S(0.56, 0.62, u);
    if (u < 0.43 || u > 0.9) letter.position.copy(beak);
    else { B.localToWorld(beak.set(0.72, 0.02, 0)); const t = new THREE.Vector3(HX + 0.04, 0.36, 0.6).applyMatrix4(R.matrixWorld); letter.position.lerpVectors(beak, t, set); if (u > 0.5) letter.position.copy(t).lerp(new THREE.Vector3(HX, 0.14, 0.3).applyMatrix4(R.matrixWorld), inn); }
    Sg.show(letter, u < 0.62 ? 1 - S(0.58, 0.62, u) : S(0.93, 0.98, u));
    win2.material.color.copy(DIM).lerp(LIT, env(u, 0.6, 0.63, 0.84, 0.92)); win2.scale.setScalar(1 + 0.6 * bump(u, 0.6, 0.68)); win1.material.color.copy(DIM).lerp(LIT, bump(u, 0.9, 1));
    const ruffle = 0;
    const flap = env(u, 0.13, 0.17, 0.34, 0.42) + env(u, 0.61, 0.65, 0.82, 0.9);
    wings.forEach(({ w, k }) => (w.rotation.x = -k * (0.62 * (1 - fly) + 0.55 * flap * sin(u * TAU * 16) + 0.12 * fly + 0.28 * ruffle * sin(u * TAU * 22 + k))));
    tail.rotation.z = 0.12 * sin(u * TAU * 3) + 0.25 * ruffle * sin(u * TAU * 16); tail.rotation.y = 0.3 * ruffle * sin(u * TAU * 11);
    eyes.forEach((e) => (e.scale.y = blink(u, 6, 0.1, 0.93)));
  } };
}

export { drive, organ, mouse, dart };

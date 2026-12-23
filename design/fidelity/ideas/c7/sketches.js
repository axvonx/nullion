// Set c7: simple critters for MINIX userspace, the MINIX kernel and microcode. The critter faces +x; stages are turned so +x is screen right.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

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

// ================= MINIX userspace
// ---- thread drive: a little box on wheels; its tray comes out like a tongue and a bead comes down to it
function drive() {
  const { G, R } = stage(0.55), BODY = '#c9d2e8', D = '#4c5578';
  const V = grp(R, -0.3, 0, 0);
  const wheels = [-0.34, 0.34].flatMap((x) => [-0.3, 0.34].map((z) => { const w = grp(V, x, 0.16, z); disc(w, D, 0.16, 0.09, 0, 0, 0).rotation.x = PI / 2; for (const s of [-1, 1]) bx(w, PALE, 0.2, 0.045, 0.11, 0, 0, 0).rotation.z = s * PI / 4; return w; }));
  const bd = grp(V, 0, 0.22, 0); bx(bd, BODY, 0.94, 0.6, 0.66, 0, 0.3, 0); bx(bd, D, 0.98, 0.09, 0.7, 0, 0.63, 0); bx(bd, INK, 0.02, 0.1, 0.52, 0.475, 0.16, 0);
  const ey = eye(bd, 0.12, 0.38, 0.34, 0.19); const led = ball(bd, '#41506a', 0.065, -0.28, 0.36, 0.34); led.material = led.material.clone();
  const tray = grp(bd, 0.02, 0.16, 0); bx(tray, D, 0.8, 0.07, 0.5, 0, 0, 0); const cd = grp(tray, 0.16, 0.055, 0); disc(cd, '#8ff0ff', 0.21, 0.035, 0, 0, 0); disc(cd, '#e9fdff', 0.08, 0.045, 0, 0, 0); bx(cd, '#e9fdff', 0.14, 0.04, 0.04, 0.13, 0, 0);
  const thread = loose(link(R, '#fff1a0', 0.022)), bead = loose(ball(R, '#ffd23c', 0.14, 0, 0, 0));
  const col0 = new THREE.Color('#41506a'), col1 = new THREE.Color('#7ff0a0');
  return { G, tick(u) {
    const x = kf(u, [[0, -0.55], [0.17, -0.22], [0.84, -0.22], [1, -0.55]]); V.position.x = x; wheels.forEach((w) => (w.rotation.z = -x / 0.16));
    const out = kf(u, [[0.2, 0], [0.24, -0.06], [0.34, 1.08], [0.38, 1], [0.66, 1], [0.69, 1.08], [0.76, 0]]);
    const hum = env(u, 0.75, 0.79, 0.9, 0.96), br = sin(u * TAU * 6);
    bd.position.y = 0.22 + 0.012 * br + 0.11 * bump(u, 0.76, 0.86) + 0.012 * hum * sin(u * TAU * 40);
    bd.rotation.z = -0.05 * bump(u, 0.22, 0.34) + 0.025 * hum * sin(u * TAU * 24);
    const tx = 0.02 + 0.72 * max(-0.05, out); tray.position.set(tx, 0.16, 0); tray.rotation.z = -0.05 * bump(u, 0.52, 0.6);
    const down = S(0.36, 0.53, u), up = S(0.57, 0.68, u), dip = 0.05 * bump(u, 0.52, 0.6);
    const lx = x + tx + 0.16, ly = 0.22 + 0.16 + 0.19 - dip;
    const by = L(1.62, ly, down);
    bead.position.set(u < 0.6 ? lx + 0.04 * (1 - down) * sin(u * TAU * 9) : lx, by, 0);
    // the bead stays on the tray and goes in with it
    size(bead, S(0.36, 0.4, u) * (1 - S(0.72, 0.77, u)));
    const endY = L(by + 0.1, 1.76, up); place(thread, [bead.position.x, endY, 0], [bead.position.x, 1.84, 0]); const tk = S(0.36, 0.4, u) * (1 - S(0.64, 0.68, u)); thread.scale.x = thread.scale.z = max(0.001, tk);
    ey.look(S(0.28, 0.34, u) * (1 - S(0.7, 0.76, u)), L(0, 0.9, env(u, 0.36, 0.4, 0.44, 0.52)) - 0.6 * env(u, 0.48, 0.54, 0.66, 0.72));
    ey.open(blink(u, 6, 0.08, 0.6, 0.93) * (1 - 0.75 * hum));
    led.material.color.copy(col0).lerp(col1, env(u, 0.52, 0.57, 0.9, 0.96));
    cd.rotation.y = TAU * 4 * S(0.56, 0.96, u);
  } };
}
sketch('ghost-tray-me-minix-user--simple', drive, 1.05, 0.9, 0, 6);

// ---- choosy barrel organ: one sealed card in its slot
function organ() {
  const { G, R } = stage(0.55); const WD = '#b8432f', TR = '#f0c04a', D = '#5a2a1a';
  const O = grp(R); O.rotation.y = -0.45;
  const wheels = [-0.38, 0.38].map((x) => { const w = grp(O, x, 0.275, 0.36); torus(w, TR, 0.22, 0.055); for (let i = 0; i < 4; i++) rod(w, TR, [0, 0, 0], [cos(i * TAU / 4) * 0.22, sin(i * TAU / 4) * 0.22, 0], 0.025); ball(w, D, 0.07, 0, 0, 0.02); return w; });
  for (const x of [-0.38, 0.38]) rod(O, D, [x, 0.275, -0.3], [x, 0.275, 0.36], 0.05);
  const bd = grp(O, 0, 0.3, 0); bx(bd, WD, 1.0, 0.78, 0.56, 0, 0.39, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.8, 0); bx(bd, TR, 1.08, 0.07, 0.62, 0, 0.02, 0);
  bx(bd, INK, 0.5, 0.07, 0.03, -0.08, 0.3, 0.29);
  const card = grp(bd, -0.08, 0.3, 0.31); card.rotation.x = -0.35; bx(card, PALE, 0.42, 0.36, 0.035, 0, -0.17, 0); ball(card, '#d0201f', 0.13, 0.02, -0.21, 0.03, 1, 1, 0.4);
  const lens = eye(bd, 0, 0.56, 0.3, 0.18); torus(lens.e, TR, 0.19, 0.04);
  const pipes = [-2, -1, 0, 1, 2].map((i) => { const g = grp(bd, i * 0.19, 0.83, -0.05); g.rotation.z = -i * 0.17; const h = 0.54 - Math.abs(i) * 0.09; rod(g, TR, [0, 0, 0], [0, h, 0], 0.07); ball(g, D, 0.075, 0, h, 0, 1, 0.45, 1); return g; });
  const cr = grp(bd, 0.53, 0.42, 0.05); rod(cr, D, [-0.04, 0, 0], [0.09, 0, 0], 0.08); const crank = grp(cr, 0.1, 0, 0); rod(crank, TR, [0, 0, 0], [0, 0.27, 0], 0.045); rod(crank, TR, [0, 0.27, 0], [0.16, 0.27, 0], 0.035); ball(crank, D, 0.08, 0.17, 0.27, 0);
  const notes = [0, 1, 2].map(() => note(R, '#fff1b0'));
  return { G, tick(u) {
    const x = kf(u, [[0, -0.35], [0.24, 0.2], [0.86, 0.2], [1, -0.35]]); O.position.x = x; wheels.forEach((w) => (w.rotation.z = -x / 0.27));
    const roll = env(u, 0.01, 0.05, 0.2, 0.25) + env(u, 0.86, 0.89, 0.96, 1);
    const look = env(u, 0.27, 0.34, 0.44, 0.49), play = env(u, 0.5, 0.55, 0.82, 0.87);
    bd.position.y = 0.3 + 0.012 * sin(u * TAU * 6) + 0.03 * roll * Math.abs(sin(u * TAU * 16)) + 0.08 * play * Math.abs(sin(u * TAU * 11));
    bd.rotation.x = 0.2 * look; bd.rotation.z = 0.02 * sin(u * TAU * 4) + 0.08 * play * sin(u * TAU * 5.5 + 0.2) - 0.09 * look;
    lens.look(-0.3 * look, -1.1 * look); lens.e.scale.setScalar(1 + 0.25 * look); lens.e.scale.y *= blink(u, 8, 0.12, 0.93) * (1 - 0.65 * play);
    card.rotation.z = 0.1 * bump(u, 0.45, 0.52) * sin(u * TAU * 30) + 0.03 * sin(u * TAU * 8) * roll;
    crank.rotation.x = -TAU * 3 * S(0.5, 0.85, u);
    pipes.forEach((p, i) => p.scale.set(1, 1 + 0.25 * play * max(0, sin(u * TAU * 11 + i * 1.2)), 1));
    notes.forEach((n, i) => flyNote(n, (u - 0.54 - i * 0.09) / 0.17, [x + [-0.3, 0.3, 0][i], 1.55, 0.2], [-0.55, 0.55, 0.15][i], 0.55));
  } };
}
sketch('barrel-organ-me-minix-user--simple', organ, 1.3, 1.08, 0, 7);

// ---- stowaway cricket: a green cricket and its matchbox
function cricket() {
  const { G, R } = stage(0.55); const RED = '#c4452f', TAN = '#e8c58a', GR = '#5fc24a', DG = '#2f7a34', LG = '#c8ee7a';
  const Bx = grp(R, -0.25, 0, 0);
  bx(Bx, TAN, 1.4, 0.08, 0.86, 0, 0.04, 0); bx(Bx, RED, 1.4, 0.34, 0.2, 0, 0.17, 0.43); bx(Bx, TAN, 1.4, 0.05, 0.22, 0, 0.36, 0.43);
  bx(Bx, RED, 1.4, 0.34, 0.08, 0, 0.17, -0.45); for (const x of [-0.73, 0.73]) bx(Bx, RED, 0.08, 0.34, 1.0, x, 0.17, 0.03);
  const lid = grp(Bx, 0, 0.34, -0.47); lid.rotation.x = -0.28; bx(lid, RED, 1.52, 0.8, 0.08, 0, 0.4, 0); bx(lid, PALE, 1.0, 0.42, 0.02, 0, 0.42, 0.05);
  const C = grp(R), B = grp(C);
  ball(B, GR, 0.2, -0.2, 0.33, 0, 1.75, 0.95, 0.95); ball(B, LG, 0.17, -0.2, 0.27, 0, 1.6, 0.75, 1.02);
  const wing = [-1, 1].map((k) => { const w = grp(B, 0.02, 0.45, k * 0.09); ball(w, DG, 0.13, -0.26, 0.02, 0, 2.3, 0.35, 0.75); return { w, k }; });
  ball(B, GR, 0.17, 0.14, 0.4, 0);
  const H = grp(B, 0.3, 0.56, 0); ball(H, GR, 0.22, 0, 0, 0);
  const eyes = [-1, 1].map((k) => { const g = grp(H, 0.11, 0.08, k * 0.14); g.rotation.y = PI / 2 - k * 0.6; return eye(g, 0, 0, 0.03, 0.12); });
  const ant = [-1, 1].map((k) => { const g = grp(H, 0.0, 0.18, k * 0.09); tube(g, DG, [[0, 0, 0], [0.04, 0.3, k * 0.08], [0.22, 0.46, k * 0.14], [0.44, 0.42, k * 0.18]], 0.022); return { g, k }; });
  const hind = [-1, 1].map((k) => ({ k, draw: limb(B, DG, 0.042, 2) })), front = [-1, 1].flatMap((k) => [0.02, 0.24].map((x) => ({ k, x, draw: limb(B, DG, 0.034, 2) })));
  const notes = [0, 1].map(() => note(R, '#fff1b0'));
  return { G, tick(u) {
    const go = S(0.24, 0.36, u), back = S(0.72, 0.84, u), k = go - back, air = bump(u, 0.24, 0.36) + bump(u, 0.72, 0.84);
    const nap = 1 - S(0.08, 0.16, u) + S(0.86, 0.93, u), sing = env(u, 0.43, 0.47, 0.64, 0.68);
    const crouch = bump(u, 0.18, 0.26) + bump(u, 0.34, 0.41) + bump(u, 0.66, 0.74) + bump(u, 0.82, 0.89);
    C.position.set(L(-0.35, 0.02, k), L(0.08, 0.385, k) + 0.62 * air, L(0, 0.43, k)); C.scale.setScalar(0.95);
    B.position.y = -0.07 * nap - 0.05 * crouch + 0.008 * sin(u * TAU * 8) * (1 - air);
    B.rotation.z = 0.25 * bump(u, 0.23, 0.33) - 0.2 * bump(u, 0.32, 0.38) + 0.14 * sing + 0.25 * bump(u, 0.71, 0.81);
    H.rotation.z = -0.35 * nap + 0.12 * sing * sin(u * TAU * 18) + 0.1 * bump(u, 0.14, 0.2);
    eyes.forEach((e) => { e.open((1 - 0.85 * nap) * blink(u, 8, 0.4, 0.68) * (1 - 0.7 * sing)); e.look(0, 0); });
    ant.forEach(({ g, k: s }) => { g.rotation.z = -0.5 * nap - 0.35 * air + 0.12 * sin(u * TAU * 5 + s) + 0.2 * sing * sin(u * TAU * 18 + s); });
    wing.forEach(({ w, k: s }) => { w.rotation.z = 0.45 * sing * (0.7 + 0.3 * sin(u * TAU * 60)); w.rotation.x = s * 0.25 * sing * sin(u * TAU * 60); });
    const drop = B.position.y;
    hind.forEach(({ k: s, draw }) => draw([[-0.1, 0.33, s * 0.17], [L(-0.42, -0.5, air), L(0.66, 0.34, air) - 0.14 * nap, s * 0.25], [L(-0.4, -0.72, air), L(0.03, 0.14, air) - drop, s * L(0.21, 0.24, air)]]));
    front.forEach(({ k: s, x, draw }) => draw([[x, 0.33, s * 0.1], [x + 0.08, 0.28, s * 0.22], [x + L(0.1, 0.02, air), L(0.03, 0.16, air) - drop, s * 0.17]]));
    notes.forEach((n, i) => flyNote(n, (u - 0.46 - i * 0.09) / 0.18, [0.35 - i * 0.7, 1.35, 0.45], i ? -0.3 : 0.4, 0.45));
  } };
}
sketch('cricket-me-minix-user--simple', cricket, 1.2, 0.82, 0, 8);

// ---- tin comeback mouse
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
  return { G, tick(u) {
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
sketch('tin-comeback-mouse-me-minix-user', mouse, 1.2, 0.48, 0, 6);

// ---- paper dart swift: folded from one amber sheet
function tri(p, c, a, b, d) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...d], 3)); g.computeVertexNormals(); const o = add(p, g, c); for (const [s, t] of [[a, b], [b, d], [d, a]]) rod(p, '#8a4a10', s, t, 0.014); return o; }
function dart() {
  const { G, R } = stage(0.55); const A = '#ffd27a', A2 = '#f0a83a', A3 = '#d98518';
  const roof = grp(R, 0, 0, 0); for (const k of [-1, 1]) { const s = bx(roof, '#9a4a24', 0.72, 0.12, 0.8, k * 0.27, 0.36, 0); s.rotation.z = -k * 0.72; } bx(roof, '#c98a3a', 0.62, 0.3, 0.56, 0, 0.15, 0); bx(roof, '#ffd060', 0.14, 0.16, 0.02, 0, 0.14, 0.29);
  const F = grp(R), Ba = grp(F), B = grp(Ba); B.scale.setScalar(1.25);
  // the folded body: two walls meeting in a keel
  for (const k of [-1, 1]) tri(B, k > 0 ? A2 : A3, [0.6, 0.14, 0], [-0.3, 0.2, k * 0.08], [-0.02, -0.14, 0]);
  const wings = [-1, 1].map((k) => { const w = grp(B, 0.02, 0.18, k * 0.05); tri(w, A, [0.34, -0.01, 0], [-0.22, 0.01, 0], [-0.55, 0.03, k * 0.85]); tri(w, A2, [0.34, -0.01, 0], [-0.55, 0.03, k * 0.85], [-0.02, 0.02, k * 0.48]); return { w, k }; });
  const tail = grp(B, -0.24, 0.14, 0); for (const k of [-1, 1]) tri(tail, A2, [0, 0, k * 0.02], [-0.55, 0.16, k * 0.26], [-0.22, 0.0, k * 0.03]);
  const eyes = [-1, 1].map((k) => ball(B, INK, 0.055, 0.28, 0.11, k * 0.035));
  return { G, tick(u) {
    const s = S(0.2, 0.8, u), a = s * TAU, fly = env(u, 0.2, 0.27, 0.72, 0.8);
    const lift = sin(PI * s) ** 0.8;
    F.position.set(0.65 * sin(a), 0.78 + 0.48 * lift - 0.07 * bump(u, 0.14, 0.22) - 0.07 * bump(u, 0.78, 0.86), -0.3 * (1 - cos(a)));
    F.rotation.y = a; Ba.rotation.x = -0.45 * fly; Ba.rotation.z = 0.3 * bump(u, 0.19, 0.34) - 0.2 * bump(u, 0.4, 0.62) + 0.35 * bump(u, 0.72, 0.84) + 0.02 * sin(u * TAU * 4);
    const ruffle = env(u, 0.85, 0.89, 0.97, 1) + env(u, -0.1, -0.05, 0.02, 0.07);
    const flap = env(u, 0.17, 0.23, 0.38, 0.46) + env(u, 0.68, 0.74, 0.78, 0.84);
    wings.forEach(({ w, k }) => (w.rotation.x = -k * (0.62 * (1 - fly) + 0.55 * flap * sin(u * TAU * 16) + 0.12 * fly + 0.28 * ruffle * sin(u * TAU * 22 + k))));
    tail.rotation.z = 0.12 * sin(u * TAU * 3) + 0.25 * ruffle * sin(u * TAU * 16); tail.rotation.y = 0.3 * ruffle * sin(u * TAU * 11);
    eyes.forEach((e) => (e.scale.y = blink(u, 6, 0.1, 0.93)));
  } };
}
sketch('paper-dart-swift-me-minix-user', dart, 1.6, 1.25, 0, 6);

// ================= MINIX kernel
// ---- the bolt fellow, on its own
function bolt() {
  const { G, R } = stage(0.55); const Y = '#ffe34a', W = '#fffbe0';
  const B = grp(R), Bi = grp(B); Bi.scale.setScalar(0.95);
  const legs = [-1, 1].map((s) => ({ s, draw: limb(Bi, Y, 0.085, 3) }));
  const spine = limb(Bi, Y, 0.11, 3);
  const head = grp(Bi); ball(head, W, 0.31, 0, 0, 0); const rays = grp(head); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; rod(rays, Y, [cos(a) * 0.2, sin(a) * 0.2, 0], [cos(a) * 0.52, sin(a) * 0.52, 0], 0.065, 0.008); } const ey = eye(head, 0, 0, 0.27, 0.19);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.8], [0.08, -0.85], [0.16, 0.8], [0.6, 0.8], [0.64, 0.85], [0.72, -0.8]]);
    const dash = env(u, 0.07, 0.1, 0.14, 0.17) - env(u, 0.63, 0.66, 0.7, 0.73);
    const flat = max(env(u, 0.27, 0.34, 0.39, 0.42), 0.6 * bump(u, 0.02, 0.09), 0.6 * bump(u, 0.58, 0.65)) + 0.5 * bump(u, 0.52, 0.58);
    const air = sin(PI * min(1, max(0, (u - 0.4) / 0.13)));
    const halt = (a) => (u > a ? sin((u - a) * 70) * Math.exp(-(u - a) * 30) * S(a, a + 0.02, u) : 0);
    const h = 1 - 0.55 * flat + 0.14 * air + 0.015 * sin(u * TAU * 7), w = 1 + 0.3 * flat;
    B.position.set(x, 0.45 * air, 0);
    const lean = -0.5 * dash + 0.32 * (halt(0.16) - halt(0.72));
    legs.forEach(({ s, draw }) => draw([[s * 0.34 * w - 0.22 * dash, 0.085, 0.04], [s * 0.54 * w + lean * 0.3, 0.34 * h, 0.04], [s * 0.14 * w + lean * 0.35, 0.3 * h + 0.02, 0.02], [lean * 0.55, max(0.2, 0.62 * h), 0]]));
    const y0 = max(0.2, 0.62 * h);
    spine([[lean * 0.55, y0, 0], [0.24 * w + lean * 0.7, y0 + 0.2 * h, 0], [-0.2 * w + lean * 0.85, y0 + 0.3 * h, 0], [lean, y0 + 0.52 * h, 0]]);
    head.position.set(lean * 1.15, y0 + 0.52 * h + 0.22, 0);
    rays.rotation.z = TAU * u + 0.1 * sin(u * TAU * 20); rays.scale.setScalar(1 + 0.1 * max(0, sin(u * TAU * 20)) + 0.16 * flat);
    ey.look(kf(u, [[0, 1], [0.16, 1], [0.2, -0.8], [0.24, 0.8], [0.3, 0], [0.54, 0], [0.6, -1], [0.72, -1], [0.82, 0.6], [0.92, -0.4], [1, 1]]), 0.8 * env(u, 0.3, 0.36, 0.44, 0.5));
    ey.open(blink(u, 6, 0.23, 0.88) * (1 - 0.5 * env(u, 0.3, 0.34, 0.39, 0.41)));
  } };
}
sketch('bolt-press-me-minix-kern--simple', bolt, 1.45, 1.17, 0, 6);

// ---- the hourglass: strolls while the sand runs, cartwheels to turn itself over
function sandglass() {
  const { G, R } = stage(0.55); const BR = '#e0a23c', ST = '#c9d0e6', SA = '#8ff0ff', GY = 1.08;
  const RN = grp(R), Y = grp(RN);
  const hub = grp(Y), glass = grp(hub);
  for (const y of [-0.55, 0.55]) disc(glass, BR, 0.42, 0.11, 0, y, 0);
  for (const x of [-1, 1]) tube(glass, ST, [[x * 0.36, 0.5, 0], [x * 0.33, 0.3, 0], [x * 0.085, 0.04, 0], [x * 0.085, -0.04, 0], [x * 0.33, -0.3, 0], [x * 0.36, -0.5, 0]], 0.035);
  rod(glass, BR, [0, -0.55, -0.36], [0, 0.55, -0.36], 0.04);
  for (const k of [-1, 1]) ball(glass, BR, 0.15, 0, k * 0.65, 0, 1.2, 0.8, 1.2);
  const wall = (y) => { const a = Math.abs(y); return a < 0.3 ? L(0.075, 0.3, max(0, a - 0.04) / 0.26) : 0.31; };
  const sand = [0, 1].map(() => add(glass, new THREE.CylinderGeometry(0.2, 0.2, 1, 20), SA));
  const span = (o, a, b) => { const h = b - a; o.geometry.dispose(); o.geometry = new THREE.CylinderGeometry(wall(b), wall(a), max(0.001, h), 20); o.position.y = (a + b) / 2; size(o, S(0, 0.06, h)); };
  const stream = rod(glass, SA, [0, 0.04, 0], [0, -0.49, 0], 0.02);
  rod(hub, BR, [0, 0, -0.5], [0, 0, 0.42], 0.05); ball(hub, BR, 0.19, 0, 0, 0.42); const ey = eye(hub, 0, 0, 0.56, 0.17);
  const legs = [-1, 1].map((k) => ({ k, draw: limb(Y, ST, 0.065, 2), foot: ball(Y, BR, 0.13, 0, 0, 0, 1.7, 0.6, 1.1) }));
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
    legs.forEach(({ k, draw, foot }) => { const s = step(d, STR, k > 0 ? 0 : 0.5), back = u < 0.6 ? 1 : -1; const fx = k * 0.46 + s.x * back * S(0, 0.06, Math.abs(u - 0.6)) * S(0, 0.04, u) * (1 - S(0.95, 1, u)), fy = 0.08 + 0.14 * s.lift + 0.42 * hop * S(0.44, 0.5, u) * (1 - S(0.52, 0.57, u)), z = k * 0.46; foot.position.set(fx + 0.05 * k, fy, z * 0.5); draw([[0, gy, z], [k * 0.56 + s.x * 0.3, (gy + fy) / 2 - 0.08, z * 0.8], [fx, fy, z * 0.5]]); });
    ey.look(kf(u, [[0, 1], [0.34, 1], [0.38, 0], [0.62, 0], [0.66, 1], [1, 1]]), 0.9 * env(u, 0.34, 0.38, 0.42, 0.45)); ey.open(blink(u, 7, 0.2, 0.8) * (1 + 0.25 * bump(u, 0.37, 0.43)));
  } };
}
sketch('sandglass-runner-me-minix-kern--simple', sandglass, 1.3, 1.05, 0, 7);

// ---- the gloves in the glass, on short legs
function gloves() {
  const { G, R } = stage(0.55); const FR = '#dfe8ff', RUB = '#7fd86a', RUB2 = '#4fa84a';
  const P = grp(R), B = grp(P);
  for (const x of [-0.72, 0.72]) for (const z of [-0.36, 0.36]) rod(B, FR, [x, 0.5, z], [x, 1.78, z], 0.04);
  for (const y of [0.55, 1.78]) { for (const z of [-0.36, 0.36]) rod(B, FR, [-0.72, y, z], [0.72, y, z], 0.04); for (const x of [-0.72, 0.72]) rod(B, FR, [x, y, -0.36], [x, y, 0.36], 0.04); }
  bx(B, '#5a3428', 1.42, 0.1, 0.7, 0, 0.54, 0); bx(B, '#3a2a3a', 1.42, 0.62, 0.05, 0, 1.45, -0.36);
  const legs = [-0.62, 0.62].flatMap((x) => [-0.28, 0.28].map((z) => ({ x, z, ph: (x > 0) === (z > 0) ? 0 : PI, r: link(P, FR, 0.06), f: ball(P, FR, 0.11, 0, 0, 0, 1.4, 0.6, 1.3) })));
  const ports = [-0.36, 0.36].map((x) => { const p = grp(B, x, 1.45, -0.3); torus(p, PALE, 0.23, 0.07); ball(p, INK, 0.18, 0, 0, -0.04, 1, 1, 0.3); return p; });
  const gl = [-1, 1].map((k) => ({ k, draw: limb(B, RUB, 0.1, 8), hand: (() => { const h = grp(B); ball(h, RUB, 0.17, 0, 0, 0, 1.1, 0.8, 1); for (const f of [-0.09, 0, 0.09]) rod(h, RUB, [f, -0.04, 0.02], [f * 1.3, -0.2, 0.08], 0.05); rod(h, RUB, [-k * 0.12, 0.02, 0.02], [-k * 0.23, -0.1, 0.09], 0.055); torus(h, RUB2, 0.12, 0.04, 0, 0.1, -0.04).rotation.x = 1.1; return h; })() }));
  const red = loose(ball(B, '#e0483c', 0.14, 0, 0, 0));
  return { G, tick(u) {
    const x = kf(u, [[0, -0.3], [0.18, 0.25], [0.82, 0.25], [1, -0.3]]); P.position.x = x;
    const walk = env(u, 0.01, 0.04, 0.14, 0.19) + env(u, 0.82, 0.85, 0.95, 0.99);
    B.position.y = 0.03 * walk * Math.abs(sin(u * TAU * 14)) + 0.008 * sin(u * TAU * 5); B.rotation.z = 0.07 * walk * sin(u * TAU * 14);
    legs.forEach((g) => { const s = sin(u * TAU * 14 + g.ph), lift = 0.14 * max(0, s) * walk, fx = g.x + 0.09 * cos(u * TAU * 14 + g.ph) * walk; g.f.position.set(fx, 0.07 + lift, g.z); const c = cos(B.rotation.z), t = sin(B.rotation.z); place(g.r, [g.x * c - 0.55 * t, g.x * t + 0.55 * c + B.position.y, g.z], [fx, 0.1 + lift, g.z]); }); // the hip rides the tilting frame
    const perk = S(0.2, 0.27, u) * (1 - S(0.74, 0.82, u));
    // the ball: left picks it up, gives it to the right, gets it back, puts it down
    const rest = [-0.4, 0.73, 0.18], lift = [-0.36, 1.2, 0.3], mid = [0, 1.28, 0.32], side = [0.36, 1.45, 0.3];
    const bk = [[0.34, rest], [0.41, lift], [0.47, mid], [0.53, side], [0.58, side], [0.64, mid], [0.69, lift], [0.74, rest]];
    let p = rest; for (let i = 1; i < bk.length; i++) if (u > bk[i - 1][0]) p = L3(bk[i - 1][1], bk[i][1], S(bk[i - 1][0], bk[i][0], u));
    red.position.set(p[0], p[1] + 0.02 * bump(u, 0.53, 0.58), p[2]);
    const holdL = env(u, 0.28, 0.34, 0.47, 0.52) + env(u, 0.6, 0.64, 0.74, 0.8), holdR = env(u, 0.42, 0.47, 0.64, 0.69);
    gl.forEach(({ k, draw, hand }) => {
      const hold = k < 0 ? holdL : holdR;
      let q = [k * 0.44, 0.86 + 0.015 * sin(u * TAU * 5 + k), 0.04]; q = L3(q, [k * 0.38, 1.3, 0.2], perk);
      q = L3(q, [p[0] + k * 0.13, p[1] + 0.13, p[2]], hold);
      hand.position.set(...q); hand.rotation.z = -k * 0.5 * hold + 0.15 * k * (1 - perk);
      const port = [k * 0.36, 1.45, -0.28]; draw(curve(port, [k * 0.55, L(1.0, 1.58, perk), 0.02], [q[0], q[1] + 0.1, q[2] - 0.04], 8));
    });
    ports.forEach((o) => (o.scale.y = blink(u, 8, 0.12, 0.79, 0.93) * (0.75 + 0.25 * perk) + 0.16 * bump(u, 0.2, 0.3)));
  } };
}
sketch('glove-box-me-minix-kern--simple', gloves, 1.25, 1.0, 0, 8);

// ---- two emperor penguins on one strip of ice
function penguinBody(R) {
  const g = grp(R), Y = grp(g), B = grp(Y), K = '#232a40', W = '#f6f4ea', YL = '#ffc23d', O = '#ff8a3d';
  ball(B, K, 0.4, -0.05, 0.7, 0, 0.95, 1.5, 0.98); ball(B, W, 0.36, 0.07, 0.65, 0, 0.9, 1.5, 0.95); ball(B, '#ffe79a', 0.22, 0.12, 1.02, 0, 0.95, 0.9, 1.15);
  const H = grp(B, 0.02, 1.3, 0); ball(H, K, 0.26, 0, 0, 0, 1.05, 0.95, 1);
  rod(H, K, [0.18, 0.0, 0], [0.4, -0.02, 0], 0.09, 0.055); rod(H, K, [0.39, -0.02, 0], [0.54, -0.1, 0], 0.055, 0.012); rod(H, O, [0.2, -0.05, 0], [0.42, -0.08, 0], 0.035, 0.016);
  const eyes = [-1, 1].map((k) => { ball(H, YL, 0.13, -0.09, -0.08, k * 0.18, 0.9, 1.2, 0.6); const h = grp(H, 0.13, 0.08, k * 0.19); h.rotation.y = PI / 2 - k * 1.0; return eye(h, 0, 0, 0.03, 0.085); });
  const wings = [-1, 1].map((k) => { const w = grp(B, -0.04, 0.95, k * 0.33); ball(w, K, 0.13, 0, -0.28, k * 0.04, 0.95, 2.8, 0.45); return { w, k }; });
  const feet = [-1, 1].map((k) => { const f = ball(Y, O, 0.09, 0.14, 0.055, k * 0.19, 2.3, 0.6, 1.2); return { f, k }; });
  return { g, Y, B, H, eyes, wings, feet };
}
function penguins() {
  const { G, R } = stage(0.55);
  loose(bx(R, '#8fd0ec', 3.7, 0.2, 1.45, 0, -0.12, 0)); loose(bx(R, '#e8fbff', 3.7, 0.04, 1.45, 0, -0.02, 0));
  const P = [penguinBody(R), penguinBody(R)];
  const E = 1.18, M = 0.8;
  return { G, tick(u) {
    P.forEach((p, i) => {
      // i 0 starts on the left and ends on the right by sliding; i 1 starts right and waddles home to the left
      const s = i ? -1 : 1;
      const x = i === 0 ? kf(u, [[0, -E], [0.17, -M], [0.6, -M], [0.64, -M], [0.8, E]]) : kf(u, [[0, E], [0.17, M], [0.74, M], [0.93, -E]]);
      const zz = 0.22 * (env(u, 0.3, 0.34, 0.37, 0.41) - env(u, 0.42, 0.46, 0.5, 0.54));
      const z = i === 0 ? zz + 0.5 * env(u, 0.6, 0.67, 0.8, 0.87) : zz - 0.5 * env(u, 0.6, 0.67, 0.8, 0.87);
      const walk = env(u, 0, 0.02, 0.15, 0.18) + env(u, 0.3, 0.32, 0.39, 0.41) + env(u, 0.42, 0.44, 0.52, 0.54) + (i ? env(u, 0.74, 0.77, 0.91, 0.93) : 0);
      const bow = bump(u, 0.19, 0.29);
      const flop = i === 0 ? env(u, 0.62, 0.68, 0.8, 0.86) : 0;
      // each turns about once it is at its end, which puts the pair back as it began with their places swapped
      p.g.position.set(x, 0, z);
      p.g.rotation.y = i === 0 ? PI * S(0.9, 0.98, u) : PI + PI * S(0.93, 0.995, u);
      const wob = sin(u * TAU * 16 + i);
      p.Y.rotation.z = 0;
      p.B.rotation.x = 0.17 * wob * walk * (1 - flop);
      p.B.rotation.z = -0.36 * bow - 1.45 * flop + 0.02 * sin(u * TAU * 5 + i);
      p.B.position.set(-0.8 * flop, 0.04 * Math.abs(wob) * walk + 0.3 * flop + 0.05 * bump(u, 0.54, 0.58), 0);
      p.H.rotation.z = -0.52 * bow + 1.25 * flop;
      p.H.rotation.y = 0.7 * env(u, 0.55, 0.57, 0.59, 0.61) * (i ? -1 : 1) + 0.06 * sin(u * TAU * 3 + i);
      p.wings.forEach(({ w, k }) => { w.rotation.x = -k * (0.12 + 0.1 * Math.abs(wob) * walk + 0.55 * bow + 0.7 * bump(u, 0.53, 0.6) + 0.5 * flop); w.rotation.z = -0.45 * bow; });
      p.feet.forEach(({ f, k }) => { const st = max(0, sin(u * TAU * 16 + i + (k > 0 ? PI : 0))) * walk * (1 - flop); f.position.set(0.14 - 0.95 * flop, 0.055 + 0.08 * st + 0.08 * flop, k * 0.19); });
      p.eyes.forEach((e) => { e.open(blink(u, 9, 0.24 + i * 0.01, 0.9) * (1 + 0.3 * env(u, 0.53, 0.55, 0.59, 0.61)) * (1 - 0.6 * bow)); e.look(0, 0); });
    });
  } };
}
sketch('penguin-me-minix-kern--simple', penguins, 1.86, 0.78, 0, 9);

// ---- metronome toddler
function metronome() {
  const { G, R } = stage(0.55); const WD = '#b05a28', WD2 = '#e09a4a', BRS = '#ffe27a';
  const P = grp(R), Y = grp(P), B = grp(Y);
  const body = add(B, new THREE.CylinderGeometry(0.2, 0.64, 1.15, 4), WD, 0, 0.78, 0); body.rotation.y = PI / 4;
  bx(B, WD2, 0.98, 0.1, 0.98, 0, 0.25, 0); bx(B, WD2, 0.3, 0.1, 0.3, 0, 1.39, 0);
  const face = grp(B, 0, 0.74, 0.33); face.rotation.x = -0.3; const eyes = [-0.14, 0.14].map((x) => eye(face, x, 0.05, 0.02, 0.12)); tube(face, INK, [[-0.07, -0.15, 0.06], [0, -0.19, 0.07], [0.07, -0.15, 0.06]], 0.022);
  const arm = grp(B, 0, 1.43, 0); rod(arm, BRS, [0, 0, 0], [0, 0.6, 0], 0.035); ball(arm, BRS, 0.07, 0, 0, 0); bx(arm, BRS, 0.2, 0.15, 0.13, 0, 0.45, 0); ball(arm, BRS, 0.08, 0, 0.6, 0);
  const feet = [-1, 1].map((k) => ({ k, f: ball(Y, BRS, 0.13, 0, 0, 0, 1.7, 0.65, 1.2), leg: link(Y, WD2, 0.07) }));
  const STR = 0.56;
  return { G, tick(u) {
    const t = u * 12; // ticks, half a second each
    const d = kf(u, [[0, 0], [4 / 12, 2 * STR], [7 / 12, 2 * STR], [11 / 12, 4 * STR]]);
    P.position.x = kf(u, [[0, -0.55], [4 / 12, 0.55], [7 / 12, 0.55], [11 / 12, -0.55]]);
    const hop = sin(PI * S(5.1 / 12, 6.1 / 12, u)) + 0.3 * (sin(PI * S(6.3 / 12, 7 / 12, u)) + sin(PI * S(11.1 / 12, 11.9 / 12, u)));
    const squash = bump(u, 4.7 / 12, 5.2 / 12) + bump(u, 6 / 12, 6.5 / 12);
    Y.position.y = 0.32 * hop;
    const swing = sin(PI * t);
    arm.rotation.z = -0.7 * swing;
    B.rotation.z = -0.06 * swing; B.scale.set(1 + 0.1 * squash, 1 - 0.14 * squash, 1 + 0.1 * squash);
    B.position.y = 0.04 * swing * swing + 0.14;
    feet.forEach(({ k, f, leg }) => { const s = step(d, STR, k > 0 ? 0 : 0.5), fy = 0.085 + 0.16 * s.lift; f.position.set(s.x + 0.08, fy, k * 0.27); place(leg, [0, 0.24 + B.position.y, k * 0.24], [s.x, fy, k * 0.27]); });
    eyes.forEach((e) => { e.look(0.7 * swing, 0.7 * bump(u, 5 / 12, 6 / 12)); e.open(blink(u, 6, 0.2, 0.7)); });
  } };
}
sketch('metronome-toddler-me-minix-kern', metronome, 1.4, 1.2, 0, 6);

// ================= microcode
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
    mote.position.set(0.72 + 0.05 * sin(u * TAU * 3), 1.55 + 0.09 * sin(u * TAU * 2 + 1) + 0.0, 0.45); mote.scale.setScalar(1 + 0.25 * sin(u * TAU * 8) + 0.7 * lean);
    ey.look(0.9, 0.5 + 0.5 * env(u, 0.3, 0.4, 0.66, 0.72)); ey.open(blink(u, 7, 0.13, 0.57, 0.88) * (1 + 0.25 * env(u, 0.45, 0.5, 0.62, 0.66)));
  } };
}
sketch('fine-work-cabinet-microcode--simple', cabinet, 1.3, 1.08, 0, 7);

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
    stands.forEach(({ k, r, f }) => { const foot = [k * L(0.2, 0.52, s), L(0.46, -0.36 + 0.2 * max(0, sit) + 0.07, s), 0.12]; f.position.set(...foot); place(r, [k * 0.3, 0.47, 0.12], foot); });
    eyes.forEach((e, i) => { e.open(blink(u, 7, 0.3, 0.355, 0.8) * (1 - 0.35 * env(u, 0.25, 0.28, 0.38, 0.41))); e.look(0.6 * sin(u * TAU * 2) * (1 - go), -0.3 * sit); });
  } };
}
sketch('three-dial-porter-microcode--simple', porter, 1.15, 0.92, 0, 7);

// ---- the crossing keeper and one little cart
function keeper() {
  const { G, R } = stage(0.55), ST = '#ff3b4e';
  const P = grp(R, 0, 0, -0.25), Y = grp(P), body = grp(Y);
  const feet = [-1, 1].map((k) => ({ k, f: ball(Y, '#5a4a66', 0.15, 0, 0.09, 0, 1.5, 0.65, 1.1), leg: link(Y, '#c9cede', 0.07) }));
  rod(body, PALE, [0, 0.32, 0], [0, 1.45, 0], 0.2, 0.15); for (const y of [0.55, 0.85]) disc(body, ST, 0.205 - (y - 0.32) * 0.042, 0.13, 0, y, 0); ball(body, '#e8b923', 0.21, 0, 0.34, 0);
  const head = grp(body, 0, 1.68, 0); bx(head, '#3a3f5a', 0.62, 0.42, 0.34, 0, 0, 0);
  const lamps = [-1, 1].map((k) => { const l = eye(head, k * 0.16, 0.0, 0.18, 0.13); const white = l.e.children[0]; white.material = white.material.clone(); return { l, c: white.material.color }; });
  rod(body, '#3a3f5a', [0, 1.18, 0.1], [0.48, 1.18, 0.16], 0.07); const arm = grp(body, 0.48, 1.18, 0.16); ball(arm, '#3a3f5a', 0.11, 0, 0, 0); for (let i = 0; i < 5; i++) bx(arm, i % 2 ? PALE : ST, 0.2, 0.14, 0.14, 0.16 + i * 0.2, 0, 0); ball(arm, ST, 0.13, 1.12, 0, 0);
  const cart = loose(grp(R)); bx(cart, '#38d6c4', 0.48, 0.3, 0.38, 0, 0.27, 0); ball(cart, PALE, 0.1, 0.12, 0.47, 0); const cw = [-0.16, 0.16].flatMap((x) => [-0.21, 0.21].map((z) => { const w = grp(cart, x, 0.12, z); ball(w, INK, 0.12, 0, 0, 0, 1, 1, 0.5); ball(w, PALE, 0.035, 0.05, 0, Math.sign(z) * 0.065); return w; }));
  const WHITE = new THREE.Color(PALE), RED = new THREE.Color('#ff9aa5'), GRN = new THREE.Color('#6dffa0');
  return { G, tick(u) {
    const x = kf(u, [[0, -0.7], [0.17, -0.2], [0.6, -0.2], [0.76, 0.65], [0.8, 0.65], [0.95, -0.7]]); P.position.x = x;
    // turns round to amble back
    Y.rotation.y = kf(u, [[0.0, 0.4], [0.16, 0.4], [0.21, 0], [0.58, 0], [0.63, 0.4], [0.74, 0.4], [0.8, -0.4], [0.93, -0.4], [1, 0.4]]);
    const walk = env(u, 0, 0.03, 0.15, 0.18) + env(u, 0.6, 0.63, 0.74, 0.77) + env(u, 0.79, 0.82, 0.93, 0.96);
    feet.forEach((f) => { const ph = u * TAU * 18 + (f.k > 0 ? PI : 0), y = 0.1 + 0.13 * max(0, sin(ph)) * walk; f.f.position.set(f.k * 0.24, y, 0.11 * cos(ph) * walk); place(f.leg, [f.k * 0.1, 0.34, 0], [f.k * 0.24, y, f.f.position.z]); });
    body.position.y = 0.05 * Math.abs(sin(u * TAU * 18)) * walk + 0.012 * sin(u * TAU * 6); body.rotation.z = 0.07 * sin(u * TAU * 18) * walk;
    const down = kf(u, [[0.18, 0], [0.21, -0.1], [0.27, 1.08], [0.3, 1], [0.56, 1], [0.6, -0.06], [0.63, 0]]);
    arm.rotation.z = L(1.5, 0.0, down);
    // the cart waits, drives under the arm and goes round behind the keeper to where it began, never leaving the picture
    const A = 0.62, rr = 0.76, zc = -0.14, len = 4 * A + TAU * rr, go = len * S(0.28, 0.98, u);
    let q = (go + len - 0.9) % len, cx, cz, yaw; // it waits just short of the front straight, clear of the keeper
    if (q <= 2 * A) { cx = -A + q; cz = zc + rr; yaw = 0; }
    else if ((q -= 2 * A) <= PI * rr) { yaw = q / rr; cx = A + rr * sin(yaw); cz = zc + rr * cos(yaw); }
    else if ((q -= PI * rr) <= 2 * A) { cx = A - q; cz = zc - rr; yaw = PI; }
    else { const t = (q - 2 * A) / rr; cx = -A - rr * sin(t); cz = zc - rr * cos(t); yaw = PI + t; }
    cart.position.set(cx, 0.015 * Math.abs(sin(u * TAU * 22)), cz); cart.rotation.y = yaw; cart.scale.setScalar(1.25); cw.forEach((w) => (w.rotation.z = -TAU * 8 * go / len));
    head.rotation.y = kf(u, [[0.2, 0], [0.28, -0.6], [0.36, -0.6], [0.54, 0.6], [0.6, 0.2], [0.66, 0]]); head.position.y = 1.68 + 0.09 * bump(u, 0.55, 0.63);
    const red = env(u, 0.22, 0.27, 0.52, 0.56), green = env(u, 0.55, 0.59, 0.74, 0.79);
    lamps.forEach(({ l, c }, i) => { c.copy(WHITE).lerp(RED, red).lerp(GRN, green); l.open(blink(u, 8, 0.12, 0.86)); l.e.scale.x = l.e.scale.z = 1 + 0.3 * bump(u, 0.55, 0.66); l.look(kf(u, [[0.2, 0], [0.27, -0.8], [0.36, -0.8], [0.54, 0.8], [0.66, 0]]), 0); });
  } };
}
sketch('finish-first-door-microcode--simple', keeper, 1.55, 1.2, 0, 8);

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
  const good = [0, 1].map(() => note(R, '#c8d8ff')), sour = loose(grp(R)); ball(sour, '#ff4a55', 0.13, 0, 0, 0, 1.25, 0.9, 0.7); tube(sour, '#ff4a55', [[0.11, 0, 0], [0.19, 0.14, 0], [0.04, 0.24, 0], [0.16, 0.4, 0]], 0.04);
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
    const k = min(1, max(0, (u - 0.33) / 0.24)); sour.position.set(x - 0.3 - 0.45 * k, 1.75 + 0.1 * k, 0.3); size(sour, env(u, 0.33, 0.37, 0.5, 0.57) * 1.25); sour.rotation.z = 0.35 * sin(u * TAU * 22);
  } };
}
sketch('snail-microcode--simple', snail, 1.32, 1.07, 0, 8);

// ---- three-bead tumbler
function tumbler() {
  const { G, R } = stage(0.55); const C = ['#ff6fa8', '#ff8fc0', '#ffb3d6'], H = 0.44;
  const blocks = C.map((c, i) => { const g = grp(R), Y = grp(g), B = grp(Y); bx(B, c, 0.52, H - 0.04, 0.5, 0, H / 2, 0); bx(B, '#8a3a70', 0.54, 0.06, 0.52, 0, 0.05, 0); return { g, Y, B }; });
  const top = blocks[2].B; const eyes = [-0.12, 0.12].map((x) => eye(top, x, 0.24, 0.26, 0.11));
  for (const b of [blocks[1].B, blocks[0].B]) ball(b, PALE, 0.055, 0, 0.23, 0.26, 1, 1, 0.5);
  const key = grp(blocks[1].B, 0, 0.22, -0.25); rod(key, '#ffd36a', [0, 0, 0], [0, 0, -0.18], 0.035); for (const k of [-1, 1]) torus(key, '#ffd36a', 0.07, 0.03, k * 0.075, 0, -0.2);
  const feet = [-1, 1].map((k) => ({ k, f: ball(blocks[0].Y, '#ffd36a', 0.11, 0, 0, 0, 1.6, 0.65, 1.2) }));
  const HIP = 0.1;
  return { G, tick(u) {
    const walk = env(u, 0, 0.03, 0.14, 0.17) + env(u, 0.76, 0.79, 0.9, 0.93);
    // where each block is: [x, share of the stack it sits on]
    blocks.forEach((b, i) => {
      const xa = -0.95, row = [-0.75, -0.1, 0.55][i];
      let x = kf(u, [[0, xa], [0.17, -0.75]]), y = i * H, air = 0, sq = 0;
      if (i) { const t0 = i === 2 ? 0.2 : 0.23, p = S(t0, t0 + 0.09, u); x = L(x, row, p); y = L(i * H, 0, p); air += sin(PI * p) * (0.35 + 0.25 * i); }
      // two hops along, all in a row, one after another
      for (const [n, t] of [[0, 0.35], [1, 0.45]]) { const a = t + (2 - i) * 0.02, p = S(a, a + 0.07, u); x += 0.22 * p; air += 0.34 * sin(PI * p); sq += bump(u, a - 0.025, a + 0.01) + bump(u, a + 0.06, a + 0.1); }
      // back into one, on the middle block
      const t0 = [0.59, 0.6, 0.64][i], p = S(t0, t0 + 0.08, u); x = L(x, 0.55, S(t0 + [0.02, 0.03, 0.03][i], t0 + 0.08, u)); y = L(y, i * H, p); air += sin(PI * p) * [0.2, 0.58, 0.86][i];
      sq += bump(u, 0.645 + i * 0.035, 0.685 + i * 0.035) * (i ? 1 : 0);
      x = L(x, xa, S(0.76, 0.92, u));
      const wob = sin(u * TAU * 16);
      b.g.position.set(x + 0.02 * wob * walk * i, y + air + HIP + 0.05 * walk * Math.abs(wob), 0);
      b.B.rotation.z = 0.06 * walk * wob * (1 + i * 0.6) + 0.02 * sin(u * TAU * 6 + i);
      b.B.scale.set(1 + 0.12 * sq, 1 - 0.18 * sq, 1 + 0.12 * sq);
    });
    feet.forEach(({ k, f }) => { const s = max(0, sin(u * TAU * 16 + (k > 0 ? PI : 0))) * walk; f.position.set(0.1 + 0.09 * cos(u * TAU * 16 + (k > 0 ? PI : 0)) * walk, -HIP + 0.075 + 0.1 * s, k * 0.17); });
    key.rotation.z = TAU * 6 * u;
    eyes.forEach((e) => { e.open(blink(u, 7, 0.12, 0.54, 0.88) * (1 + 0.25 * bump(u, 0.19, 0.27))); e.look(0.4 * sin(u * TAU * 3), -0.6 * env(u, 0.56, 0.6, 0.66, 0.7)); });
  } };
}
sketch('three-bead-tumbler-microcode', tumbler, 1.3, 0.9, 0, 7);

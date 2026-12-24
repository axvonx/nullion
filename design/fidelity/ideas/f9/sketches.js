// Set f9: five critters of SMRAM and MINIX that say it sooner. Started from ideas/c6, d11, e14, d12 and e13.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, show, zed } from '../lib/signs.js';

// ---- shared
const PI = Math.PI, abs = Math.abs;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
/** eased keys [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
function bendy(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const disc = (p, c, r, h, x, y, z) => add(p, new THREE.CylinderGeometry(r, r, h, 24), c, x, y, z);
const loose = (o) => { o.userData.detached = true; return o; };
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const glow = (o, c) => { o.material = new THREE.MeshBasicMaterial({ color: c }); return o; };
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };
/** a round eye looking along +z, with a pupil that can look about */
function eye(p, x, y, z, r, white = PALE) { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.6); const pu = ball(e, INK, r * 0.52, 0, 0, r * 0.55, 1, 1, 0.5); return { e, look: (a, b) => pu.position.set(a * r * 0.45, b * r * 0.45, r * 0.55), open: (k) => (e.scale.y = max(0.1, k)) }; }
/** a sign that faces the viewer; returns (stage point, size) */
const inG = (R, p) => { R.updateMatrixWorld(true); return R.localToWorld(new THREE.Vector3(...p)); };
const hang = (G, R, make) => { const f = face(G, 0, 0, 0); make(f); return (p, k) => { f.position.copy(inG(R, p)); show(f, k); }; };

// ---- strongbox: it stays put, lifts its lid, looks left and right, snaps shut
function chest() {
  const { G, R } = stage(0.35); const WD = '#a8653a', IRON = '#9aa0b4', DK = '#565a70', SECS = 2.8;
  const B = grp(R);
  const band = (p, y, h) => { for (const x of [-0.42, 0.42]) bx(p, IRON, 0.16, h, 0.94, x, y, 0); };
  bx(B, WD, 1.24, 0.6, 0.9, 0, 0.3, 0); band(B, 0.3, 0.62); bx(B, DK, 1.28, 0.09, 0.94, 0, 0.05, 0);
  bx(B, INK, 1.12, 0.04, 0.8, 0, 0.605, 0);
  const lid = grp(B, 0, 0.62, -0.45); bx(lid, WD, 1.24, 0.3, 0.9, 0, 0.17, 0.45); band(grp(lid, 0, 0, 0.45), 0.18, 0.34); bx(lid, DK, 1.28, 0.07, 0.94, 0, 0.035, 0.45);
  bx(lid, '#e8c050', 0.2, 0.22, 0.05, 0, 0.04, 0.93);
  const eyes = [-1, 1].map((k) => { const e = loose(grp(B, k * 0.23, 0.5, 0.18)); ball(e, '#fff2b0', 0.175, 0, 0, 0); const q = ball(e, INK, 0.09, 0, 0, 0.13); return { e, q }; });
  const back = bx(B, INK, 1.1, 0.5, 0.06, 0, 0.82, -0.35);
  return { G, tick(u) {
    const open = kf(u, [[0, 0], [0.12, 1.1], [0.17, 1], [0.74, 1], [0.785, 0]]), snap = bump(u, 0.775, 0.9), hop = bump(u, 0.79, 0.93);
    B.position.y = 0.09 * hop; B.scale.set(1 + 0.05 * snap - 0.02 * open, 1 - 0.05 * snap + 0.02 * open, 1);
    lid.rotation.x = -0.72 * open;
    const lx = kf(u, [[0.17, 0], [0.23, -1], [0.41, -1], [0.48, 1], [0.66, 1], [0.71, 0]]), shut = blink(u, SECS, 0.445);
    eyes.forEach(({ e, q }) => { e.position.y = 0.42 + 0.38 * open; e.position.x = Math.sign(e.position.x) * 0.23; e.scale.y = shut; q.position.set(lx * 0.085, 0.01, 0.135); });
    back.visible = open > 0.04; back.scale.y = max(0.001, min(1, open)); back.position.y = 0.6 + 0.16 * min(1, open);
  } };
}

// ---- sheet ghost: the glass never leaves; when it swings over, the ghost is only a heap of cloth
function drape() {
  const { G, R } = stage(0.35); const CL = '#d9d0b8', CL2 = '#b3a88e';
  const T = grp(R), B = grp(T);
  // a sheet over something square: four flat sides, square shoulders, a wavy hem
  const N = 48, RING = [[0.0, 0.0, 1.42], [0.34, 0.26, 1.4], [0.5, 0.4, 1.3], [0.56, 0.45, 1.0], [0.63, 0.5, 0.55], [0.76, 0.6, 0.14]];
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(RING.length * (N + 1) * 3), idx = [];
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  for (let j = 0; j < RING.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  geo.setIndex(idx); const sheet = add(B, geo, CL); sheet.frustumCulled = false;
  const sq = (a) => { const c = cos(a), s = sin(a), n = (Math.abs(c) ** 4 + Math.abs(s) ** 4) ** -0.25; return [c * n, s * n]; };
  const shape = (u, flat, sway) => { RING.forEach(([rx, rz, y], j) => { for (let i = 0; i <= N; i++) { const a = i / N * TAU, [c, s] = sq(a), hem = j === RING.length - 1 ? 1 : 0; const fold = j >= 3 ? 1 + 0.07 * cos(a * 8) * (j - 2) / 3 : 1; const w = 1 + 0.3 * flat * (j / 5), k = j * (N + 1) + i;
    pos[k * 3] = c * rx * fold * w + sway * (1 - y / 1.42); pos[k * 3 + 1] = max(0.05, y * (1 - 0.55 * flat) + hem * (0.06 * cos(a * 8 + 1) + 0.03 * wave(u, 9, i / N * 3)) * (1 - flat)); pos[k * 3 + 2] = s * rz * fold * w; } });
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  const holes = [-1, 1].map((k) => { const g = grp(B, k * 0.19, 0.94, 0.5); ball(g, INK, 0.13, 0, 0, 0, 1, 1.25, 0.35); const q = ball(g, '#fff6d0', 0.055, 0, 0, 0.055); return { g, q, k }; });
  const toes = [-1, 1].map((k) => { const o = ball(T, '#5a4636', 0.15, k * 0.26, 0.09, 0.55, 1, 0.65, 1.4); o.userData.detached = true; return { o, k }; });
  // the searcher: a magnifying glass, held by nobody
  const glass = hang(G, R, (f) => { add(f, new THREE.TorusGeometry(0.3, 0.065, 8, 32), '#f4f6ff'); add(f, new THREE.TorusGeometry(0.2, 0.028, 6, 12, 1.1), '#7ff0ff').rotation.z = 1.75; rod(f, '#d9793f', [0.23, -0.23, 0], [0.52, -0.52, 0], 0.085); });
  return { G, tick(u) {
    // the glass looks off to the side, swings over the ghost and back
    const gx = kf(u, [[0.0, 1.12], [0.26, 1.12], [0.48, -0.3], [0.72, 1.12], [1, 1.12]]), gy = kf(u, [[0.0, 1.5], [0.26, 1.5], [0.42, 1.08], [0.56, 1.08], [0.72, 1.5]]) + 0.05 * wave(u, 2);
    glass([gx, gy, 0.62], 1);
    const flat = S(0.29, 0.37, u) * (1 - S(0.64, 0.73, u)), spring = bump(u, 0.68, 0.84), brace = bump(u, 0.2, 0.31);
    shape(u, flat, 0); B.scale.set(1 - 0.05 * spring + 0.03 * brace, 1 + 0.09 * spring - 0.05 * brace, 1); B.position.y = 0.06 * spring; B.rotation.z = 0.03 * wave(u, 2) * (1 - flat);
    const seen = kf(u, [[0, 1], [0.3, 1], [0.48, -1], [0.62, 0.6], [0.7, 1]]);
    holes.forEach(({ g, q, k }) => { g.position.y = 0.94 * (1 - 0.55 * flat) + 0.03; g.position.z = 0.49 * (1 + 0.2 * flat) + 0.015; g.scale.set(1.15 + 0.2 * flat, 1.15 * max(0.1, (1 - 0.9 * flat) * blink(u, 3, 0.1)) * (1 + 0.15 * spring), 1); q.position.x = 0.05 * seen; q.position.y = 0.05 * (1 - flat); });
    toes.forEach(({ o, k }) => o.position.set(k * 0.26, 0.09, 0.55 * (1 - 0.35 * flat)));
  } };
}

// ---- night-shift dormouse: the computer is off and snoring; the dormouse is up with its lantern
const D = { fur: '#e08a3c', dark: '#5a2a1c', belly: '#ffe6bd', pink: '#f08ca0', stripe: '#a9521f', white: '#fff8ea' };
function dormouse() {
  const G = new THREE.Group(), body = grp(G), haunch = ball(body, D.fur, 0.36, 0, 0, 0), chest = ball(body, D.belly, 0.24, 0, 0, 0);
  const H = grp(G); ball(H, D.fur, 0.25, 0, 0, 0, 1.05, 0.95, 1); ball(H, D.belly, 0.13, 0.19, -0.08, 0, 1.1, 0.8, 1.1); ball(H, D.pink, 0.05, 0.32, -0.04, 0);
  const eyes = [-1, 1].map((s) => {
    ball(H, D.dark, 0.105, 0.145, 0.055, s * 0.15, 0.85, 1, 0.8);
    const open = grp(H, 0.2, 0.065, s * 0.185); ball(open, '#ffffff', 0.082, 0, 0, 0); ball(open, INK, 0.056, 0.045, 0, s * 0.028);
    const shut = tube(H, D.white, [[0.17, 0.08, s * 0.25], [0.235, 0.035, s * 0.215], [0.255, 0.075, s * 0.15]], 0.018);
    return { open, shut };
  });
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.2, s * 0.16); ball(e, D.fur, 0.11, 0, 0.04, 0, 0.55, 1, 1); ball(e, D.pink, 0.072, 0.045, 0.04, 0, 0.45, 1, 1); return e; });
  for (const s of [-1, 1]) for (const k of [-0.04, 0.04]) rod(H, D.white, [0.26, -0.07 + k / 3, s * 0.08], [0.34, -0.09 + k, s * 0.32], 0.007);
  const paws = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const p = grp(G); ball(p, D.pink, 0.075, 0.03, 0, 0, 1.4, 0.7, 1); return { p, f, s }; });
  const tail = []; for (let i = 0; i < 13; i++) { const tip = i > 9; tail.push(ball(G, tip ? D.white : i % 3 === 2 ? D.stripe : D.fur, i > 10 ? 0.13 - (i - 10) * 0.025 : 0.085 + 0.065 * sin((Math.PI * i) / 12), 0, 0, 0)); }
  // k 1 = curled asleep, 0 = up on its feet. eye = [near, far] openness. walk = step phase or null.
  function pose(k, { eye = [0, 0], walk = null, breathe = 0, stretch = 0, ear = [0, 0], peek = 0 } = {}) {
    const b = 1 + 0.07 * breathe;
    haunch.position.set(L(-0.14 - 0.1 * stretch, -0.02, k), L(0.42, 0.4 * b, k) - 0.08 * stretch, 0); haunch.scale.set(L(1.05 + 0.3 * stretch, 1.08, k), L(0.85 - 0.2 * stretch, 0.98 * b, k), L(0.85, 1.02 * b, k));
    chest.position.set(L(0.2 + 0.15 * stretch, 0.18, k), L(0.42, 0.27, k) - 0.08 * stretch, 0.05 * k); chest.scale.set(1.1, 0.95, 0.95);
    H.position.set(L(0.45 + 0.3 * stretch, 0.34, k), L(0.64, 0.36 + 0.035 * breathe, k) - 0.2 * stretch + 0.2 * peek, L(0, 0.17, k));
    H.rotation.set(0, L(0, -0.45, k), L(0.05, -0.16, k) + 0.3 * stretch);
    eyes.forEach((e, i) => { const o = eye[i === 1 ? 0 : 1]; e.open.visible = o > 0.08; e.open.scale.y = max(o, 0.1); e.shut.visible = !e.open.visible; });
    ears.forEach((e, i) => { e.scale.y = 1 + 0.5 * ear[i === 1 ? 0 : 1]; });
    paws.forEach(({ p, f, s }) => { const ph = walk === null ? 0 : walk * TAU + (f * s > 0 ? 0 : Math.PI); p.position.set(L((f > 0 ? 0.32 + 0.45 * stretch : -0.3 - 0.25 * stretch) + (walk === null ? 0 : 0.13 * cos(ph)), f > 0 ? 0.4 : 0.14, k), 0.06 + (walk === null ? 0 : 0.13 * max(0, sin(ph))), s * L(0.19, f > 0 ? 0.3 : 0.34, k)); if (k < 0.6) { p.visible = true; } });
    tail.forEach((t, i) => {
      const f = i / 12, a = L(Math.PI * 1.08, -0.02 * Math.PI, f), curled = [0.5 * cos(a) + 0.04, 0.13 + 0.05 * sin(f * Math.PI), 0.45 * sin(a) + 0.04 * f];
      const up = [-0.44 - 0.62 * f - 0.15 * stretch, 0.42 + 0.55 * sin(f * 2.2) + (walk === null ? 0 : 0.06 * sin(walk * TAU - i * 0.6)), 0];
      t.position.set(...L3(up, curled, k));
    });
  }
  return { G, pose, H, eyes, tail, paws };
}
function nightshift() {
  const { G, R } = stage(0.55), d = dormouse(), O = grp(R, 0.62, 0, 0.62); O.add(d.G); d.G.rotation.y = -2.2; O.scale.setScalar(1.15);
  const legs = d.paws.map(() => link(d.G, D.fur, 0.07, 0.11));
  const CASE = '#cfc6ae', M = loose(grp(R, -0.62, 0, -0.4)); M.rotation.y = 0.1;
  bx(M, '#8f8874', 0.7, 0.1, 0.5, 0, 0.05, 0); bx(M, '#8f8874', 0.24, 0.24, 0.2, 0, 0.2, 0); const top = grp(M, 0, 0.3, 0); bx(top, CASE, 1.72, 1.36, 0.26, 0, 0.68, 0); bx(top, '#141726', 1.46, 1.02, 0.03, 0, 0.75, 0.13);
  for (const x of [-0.36, 0.2]) glow(tube(top, PALE, [[x - 0.15, 0.93, 0.17], [x, 0.84, 0.17], [x + 0.15, 0.93, 0.17]], 0.035), '#6f7ba6'); // its shut eyes
  const lamp = own(bx(top, '#ffae3a', 0.12, 0.06, 0.03, -0.6, 0.1, 0.14)); lamp.material = new THREE.MeshBasicMaterial({ color: '#ffae3a' });
  const zs = [0, 1].map(() => hang(G, R, (f) => zed(f, '#cfe3ff', 0.5)));
  // the lantern hangs from the tip of its tail
  const T = loose(grp(d.G)); const hoop = add(T, new THREE.TorusGeometry(0.1, 0.022, 6, 18), '#4c5578', 0, -0.07, 0); hoop.rotation.y = 0.4;
  add(T, new THREE.CylinderGeometry(0.05, 0.15, 0.1, 10), '#4c5578', 0, -0.2, 0); glow(add(T, new THREE.CylinderGeometry(0.115, 0.115, 0.22, 10), PALE, 0, -0.35, 0), '#ffe27a'); disc(T, '#4c5578', 0.15, 0.06, 0, -0.48, 0);
  const tip = d.tail[d.tail.length - 1];
  return { G, tick(u) {
    const sh = 1 - 0.92 * bump(u, 0.44, 0.52), look = kf(u, [[0, 0], [0.12, 1], [0.4, 1], [0.54, -1], [0.86, -1], [1, 0]]);
    d.pose(0, { eye: [sh, sh], breathe: 0, ear: [0.35 + 0.25 * wave(u, 2), 0.35 + 0.25 * wave(u, 2)] });
    d.H.rotation.y += 0.42 * look; d.H.position.y += 0.015 * wave(u, 2); d.eyes.forEach((e) => e.open.scale.set(1.3, e.open.scale.y * 1.3, 1.3));
    d.paws.forEach(({ p, f, s }, i) => place(legs[i], [p.position.x - 0.01, 0.06, p.position.z], [f > 0 ? 0.2 : -0.2, 0.36, s * 0.13]));
    T.position.copy(tip.position); T.position.y -= 0.02; T.rotation.set(0, 0, 0.22 * wave(u, 1));
    const br = 0.5 + 0.5 * wave(u, 1, -0.25); top.scale.set(1 + 0.012 * br, 1 + 0.03 * br, 1);
    zs.forEach((z, i) => { const k = (u + i / 2) % 1; z([-1.0 + 1.0 * k, 1.86 + 0.5 * k, -0.3], min(1, k * 5) * (1 - S(0.82, 1, k)) * (0.6 + 0.5 * k)); });
  } };
}

// ---- disc from afar: a long arm out of a cloud lays a disc in this computer's own tray, and it swallows it
function afar() {
  const { G, R } = stage(0.32), BODY = '#c9d2e8', DK = '#4c5578', GL = '#f4f1ff', SL = '#5668c8';
  const bd = grp(R, -0.55, 0.1, 0); bx(bd, BODY, 0.94, 1.12, 0.72, 0, 0.56, 0); bx(bd, DK, 0.98, 0.09, 0.76, 0, 1.13, 0); bx(bd, INK, 0.02, 0.12, 0.58, 0.475, 0.3, 0);
  for (const x of [-0.32, 0.32]) for (const z of [-0.24, 0.24]) disc(R, DK, 0.1, 0.12, -0.55 + x, 0.06, z);
  const ey = eye(bd, 0.12, 0.74, 0.37, 0.23), led = own(ball(bd, '#41506a', 0.07, -0.3, 0.3, 0.36)); for (let i = 0; i < 3; i++) bx(bd, DK, 0.3, 0.035, 0.02, 0.14, 0.14 + i * 0.09, 0.365);
  const tray = grp(bd, 0, 0.3, 0); bx(tray, DK, 0.8, 0.07, 0.56, 0, 0, 0);
  const X = 0.3, cloud = loose(grp(R, X, 2.3, 0.06)); for (const [x, y, r] of [[-0.42, -0.04, 0.26], [-0.08, 0.1, 0.36], [0.34, 0, 0.29], [0.1, -0.08, 0.28], [-0.22, -0.1, 0.26]]) ball(cloud, '#eaf1ff', r, x, y, 0, 1, 0.92, 0.9);
  const cd = loose(grp(R)), ring = (c, r, t) => disc(cd, c, r, t, 0, 0, 0); ring('#b9c4d8', 0.33, 0.035); ring('#e8fbff', 0.27, 0.045); ring('#8fe8ff', 0.19, 0.05); ring(DK, 0.075, 0.06);
  for (const [a0, c] of [[0.5, '#ff9ad0'], [3.6, '#ffe27a']]) add(cd, new THREE.RingGeometry(0.11, 0.25, 8, 1, a0, 0.75), c, 0, 0.032, 0).rotation.x = -PI / 2;
  const A = loose(grp(R)), arm = link(A, SL, 0.12), hand = grp(A); ball(hand, GL, 0.19, 0, 0.3, 0, 1.1, 0.85, 0.8); for (const [x, z] of [[-0.12, 0.13], [0.12, 0.13], [0, -0.13]]) seg(hand, GL, [x, 0.24, z], [x * 0.8, -0.02, z * 0.75], 0.07, 0.06); disc(hand, GL, 0.16, 0.11, 0, 0.46, 0);
  const c0 = new THREE.Color('#41506a'), c1 = new THREE.Color('#5dff8a');
  return { G, tick(u) {
    const out = kf(u, [[0.25, 1], [0.28, 1.06], [0.37, 0], [0.47, 0], [0.56, 1.07], [0.6, 1]]), gulp = bump(u, 0.35, 0.51), nudge = 0.03 * bump(u, 0.17, 0.26);
    bd.scale.set(1 + 0.05 * gulp, 1 - 0.05 * gulp + 0.004 * wave(u, 3), 1); const tx = 0.03 + 0.7 * out; tray.position.set(tx, 0.3 - nudge, 0);
    const TY = 0.1 + 0.3 + 0.065, tipx = -0.55 + 0.73 + 0.12;
    // the hand: out of the cloud with the disc, down, lets go, back up
    const v = (u + 0.4) % 1, dn = S(-0.04, 0.54, v) * (1 - S(0.61, 0.8, v)), lay = S(0.52, 0.61, v), hy = L(2.47, TY + 0.68, dn);
    hand.position.set(tipx, hy, 0); const vis = v < 0.84; A.visible = vis; place(arm, [tipx, hy + 0.5, 0], [X, hy + 0.52 < 2.38 ? 2.38 : hy + 0.52, 0]);
    const laid = v >= 0.52, inn = v > 0.61; cd.visible = !(u > 0.375 && u < 0.6);
    cd.position.set(inn ? -0.55 + tx + 0.12 : tipx, laid ? L(hy - 0.3, TY - nudge, lay) : hy - 0.3, 0); if (laid && inn) cd.position.y = TY - nudge;
    cd.rotation.set((PI / 2) * (1 - (laid ? lay : 0)) , 0, 0);
    const deep = 1 - S(2.08, 2.4, hy); cd.scale.setScalar(v < 0.3 ? max(0.001, S(2.47, 2.42, hy)) : 1); hand.scale.setScalar(max(0.001, deep)); arm.visible = deep > 0.9; arm.scale.x = arm.scale.z = hand.scale.x;
    ey.look(0.9 * (1 - gulp), kf(u, [[0, 0], [0.12, -0.7], [0.37, -0.8], [0.52, 0], [0.62, 0.9], [0.78, 0.8], [1, 0]])); ey.open(blink(u, 3.2, 0.43) * (1 + 0.15 * env(u, 0.6, 0.7, 0.98, 1)));
    led.material.color.copy(c0).lerp(c1, env(u, 0.35, 0.38, 0.6, 0.68));
  } };
}

// ---- hourglass: when the sand is out, the hand from above spins it round for one more turn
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
  const A = loose(grp(R)), arm = link(A, SL, 0.12), hand = grp(A); ball(hand, GL, 0.23, 0, 0.42, 0, 1.1, 0.9, 0.8); seg(hand, GL, [-0.1, 0.34, 0], [-0.1, 0, 0], 0.085, 0.075); for (const z of [-0.1, 0.1]) seg(hand, GL, [0.12, 0.3, z], [0.05, 0.2, z * 1.1], 0.08); disc(hand, GL, 0.18, 0.12, 0, 0.64, 0);
  const FULL = 0.34, A0 = 0.56, A1 = 0.84; // the spin
  return { G, tick(u) {
    const p = min(1, max(0, (u - A0) / (A1 - A0))), on = u >= A0 && u < A1, PU = 0.14, th = p < PU ? 1.1 * (p / PU) ** 2 : 1.1 + (3 * PI - 1.1) * (1 - (1 - (p - PU) / (1 - PU)) ** 1.75), at = min(1.1, th) * (u >= A0), st = 0.07 * bump(u, A1 - 0.02, A1 + 0.1);
    hub.position.y = GY; glass.rotation.z = on ? -th : -st;
    // sand: runs out, is thrown over full, runs again
    const a = max(0, 1 - ((u - A1 + 1) % 1) / 0.66);
    if (on) { const lo = L(-0.49, -0.04 - FULL, S(0.3, 1, p)); span(sand[1], lo, lo + FULL); span(sand[0], 0, 0); }
    else { span(sand[0], 0.04, 0.04 + FULL * a); span(sand[1], -0.49, -0.49 + FULL * (1 - a)); }
    const pour = a > 0 && !on ? min(1, a * 12) : 0; stream.visible = pour > 0.02; stream.scale.x = stream.scale.z = max(0.001, pour);
    legs.forEach(({ k, draw, foot }) => { foot.position.set(k * 0.6, 0.08, -0.44); draw([[k * 0.06, GY, -0.52], [k * 0.74, GY / 2 + 0.02, -0.52], [k * 0.56, 0.08, -0.44]]); });
    const up = env(u, 0.42, 0.48, 0.54, 0.6), roll = on ? 1 : 0; ey.look(roll * sin(th), up + roll * cos(th) - 0.7 * (1 - up) * (1 - roll)); ey.open(blink(u, 3.2, 0.2) * (1 + 0.2 * env(u, 0.42, 0.48, A1, 0.92)));
    // the hand waits above, comes down to the knob, flicks it to the right and goes back up
    const rest = [-0.3, 2.06], k1 = S(0.45, A0 - 0.01, u), k3 = S(0.596, 0.7, u), bob = 0.04 * wave(u, 3) * (1 - env(u, 0.42, 0.46, 0.84, 0.92));
    const hit = [sin(at) * 0.83 - 0.04, GY + cos(at) * 0.83, 0], q = u < 0.6 ? L3([...rest, 0], hit, k1) : L3(hit, [...rest, 0], k3); hand.position.set(q[0] + 0.12 * sin(PI * k3), q[1] + bob + 0.3 * sin(PI * k3), 0.02); hand.rotation.z = 0.55 * (at / 1.1) * (1 - k3);
    const r = hand.rotation.z, wr = [hand.position.x - sin(r) * 0.7, hand.position.y + cos(r) * 0.7, 0.02]; place(arm, wr, [wr[0] * 0.8, 3.02, 0.02]);
  } };
}

sketch('peek-chest-smram--quick', chest, 1.0, 0.62, 0, 2.8);
sketch('dust-sheet-smram--quick', drape, 1.28, 0.86, 0, 3.2);
sketch('dormouse-me-minix-user--quick', nightshift, 1.58, 1.12, 0, 3);
sketch('ghost-tray-me-minix-user--quick', afar, 1.55, 1.3, 0, 3.2);
sketch('sandglass-runner-me-minix-kern--quick', sandglass, 1.72, 1.5, 0, 3.2);

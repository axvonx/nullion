// Agent 4's sketches: cat (4 forms), heron, mudskipper, ring lizard, jack-in-the-box, beaver, pufferfish (2 forms).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const G3 = () => new THREE.Group();
const lerp = (a, b, k) => a + (b - a) * k;
const bump = (a, b, u) => sin(Math.PI * S(a, b, u));
// keyframes [[u, v], ...], eased between
const key = (u, ks) => { let i = 0; while (i < ks.length - 2 && u > ks[i + 1][0]) i++; return lerp(ks[i][1], ks[i + 1][1], S(ks[i][0], ks[i + 1][0], u)); };
const torus = (p, c, r, t, x, y, z) => add(p, new THREE.TorusGeometry(r, t, 8, 20), c, x, y, z);

// ---- shared cat: the same face (green eyes, plum ears, pink nose) and the same ringed tail in every layer
const CREAM = '#f3e4c4', PLUM = '#5a3f7a', PINK = '#ee8fa6', GREEN = '#a6e84a';
function catHead(p) {
  const H = grp(p); ball(H, CREAM, 0.25, 0, 0, 0, 1, 0.9, 1.08);
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = grp(H, 0.2, 0.04, s * 0.11); ball(e, GREEN, 0.082, 0, 0, 0, 0.7, 1, 1); ball(e, INK, 0.045, 0.052, 0, 0, 0.6, 1.4, 0.8); eyes.push(e);
    const ear = add(H, new THREE.ConeGeometry(0.11, 0.24, 4), PLUM, -0.02, 0.26, s * 0.15); ear.rotation.x = s * 0.28;
    for (const d of [-0.035, 0.035]) rod(H, PALE, [0.21, -0.07 + d * 0.5, s * 0.1], [0.2, -0.07 + d * 2, s * 0.38], 0.008);
  }
  ball(H, PALE, 0.09, 0.19, -0.09, 0, 0.8, 0.8, 1.2); ball(H, PINK, 0.035, 0.27, -0.05, 0);
  H.eyes = eyes; return H;
}
function catTail(p, n = 9) {
  const T = grp(p), seg = [];
  for (let i = 0; i < n; i++) seg.push(ball(T, i === n - 1 ? PALE : i % 3 === 2 ? PLUM : CREAM, 0.085, 0, 0, 0));
  T.lay = (f) => seg.forEach((s, i) => s.position.set(...f(i / (n - 1))));
  return T;
}
const leg = (p, x, y, z, len, paw = CREAM) => { const g = grp(p, x, y, z); rod(g, CREAM, [0, 0, 0], [0, -len, 0], 0.075, 0.075); ball(g, paw, 0.095, 0.035, -len, 0, 1.25, 0.75, 1.05); return g; };

// 1. application: pours itself to fit the window
function catApp() {
  const G = G3(), bars = [0, 1, 2, 3].map(() => bx(G, '#5a86e0', 1, 1, 0.5, 0, 0, -0.05));
  const bar = bx(G, '#2f4f9c', 1, 0.2, 0.52, 0, 0, -0.05), dots = ['#e0604f', '#e6b84a', '#6cc06a'].map((c) => ball(G, c, 0.055, 0, 0, 0.24));
  const body = ball(G, CREAM, 0.5, 0, 0, 0), patch = ball(G, PLUM, 0.5, 0, 0, 0), H = catHead(G), T = catTail(G), paws = [0, 1].map(() => ball(G, PALE, 0.11, 0, 0, 0, 1.2, 0.8, 1));
  return { G, tick(u) {
    const w = key(u, [[0, 2.7], [0.22, 2.7], [0.34, 1.0], [0.55, 1.0], [0.67, 1.6], [0.88, 1.6], [1, 2.7]]);
    const h = key(u, [[0, 0.72], [0.22, 0.72], [0.34, 2.2], [0.55, 2.2], [0.67, 1.3], [0.88, 1.3], [1, 0.72]]);
    const t = 0.1, y0 = 0.1;
    const set = (b, sx, sy, x, y) => { b.scale.set(sx, sy, 1); b.position.set(x, y, -0.05); };
    set(bars[0], w + 2 * t, t, 0, y0 - t / 2); set(bars[1], w + 2 * t, t, 0, y0 + h + t / 2); set(bars[2], t, h, -w / 2 - t / 2, y0 + h / 2); set(bars[3], t, h, w / 2 + t / 2, y0 + h / 2);
    bar.scale.x = w + 2 * t; bar.position.y = y0 + h + 0.2; dots.forEach((d, i) => d.position.set(-w / 2 + 0.05 + i * 0.14, y0 + h + 0.2, 0.25));
    const wide = S(1.7, 2.6, w), tall = S(1.4, 2.1, h);
    const bw = w * 0.97, bh = h * lerp(0.82, 0.97, max(wide, tall) ) * (1 - 0.2 * wide);
    body.scale.set(bw, bh, 0.5); body.position.set(0, y0 + bh / 2, -0.02);
    patch.scale.set(bw * 0.4, bh * 0.35, 0.4); patch.position.set(-bw * 0.18, y0 + bh * 0.68, 0.02);
    const hx = lerp(0, w / 2 - 0.34, wide), hy = y0 + lerp(lerp(h * 0.66, 0.34, wide), h - 0.45, tall);
    H.position.set(hx, hy, 0.33); H.rotation.y = -lerp(1.25, 0.8, wide);
    paws.forEach((p, i) => p.position.set(hx - 0.2 + i * 0.4 - 0.1 * wide, y0 + 0.09 + (tall > 0.5 ? bump(0.4 + i * 0.05, 0.5 + i * 0.05, u) * 0.3 : 0), 0.33));
    T.lay((f) => [lerp(-w / 2 + 0.12, w / 2 - 0.12, f * 0.55), y0 + 0.14 + 0.16 * sin(f * 3 + u * TAU * 4) * f, 0.3]);
  } };
}
sketch('cat-application', catApp, 1.8, 1.25);

// 2. kernel: the inked paw, and the prints it leaves
const VIOLET = '#8a3fe0';
function catBody(G) {
  const C = grp(G), B = grp(C, 0, 0.55, 0);
  ball(B, CREAM, 0.33, -0.05, 0, 0, 1.45, 0.95, 0.85); ball(B, PLUM, 0.2, -0.2, 0.17, 0, 1.2, 0.75, 1);
  const H = catHead(B); H.position.set(0.52, 0.3, 0);
  const T = catTail(B);
  const legs = [[0.3, 1], [0.3, -1], [-0.34, 1], [-0.34, -1]].map(([x, s]) => leg(B, x, -0.1, s * 0.17, 0.38, x > 0 && s > 0 ? VIOLET : CREAM));
  return { C, B, H, T, legs };
}
function catKernel() {
  const G = G3(), c = catBody(G);
  const prints = [...Array(8)].map((_, i) => { const p = grp(G, -0.75 + i * 0.22, 0.015, i % 2 ? 0.3 : 0.12); ball(p, VIOLET, 0.075, 0, 0, 0, 1, 0.2, 1); for (const z of [-0.06, 0, 0.06]) ball(p, VIOLET, 0.03, 0.09, 0, z, 1, 0.3, 1); return p; });
  return { G, tick(u) {
    const x = key(u, [[0, -0.6], [0.18, 0.55], [0.5, 0.55], [0.68, -0.6], [1, -0.6]]);
    c.C.position.x = x; c.C.rotation.y = Math.PI * (S(0.45, 0.52, u) - S(0.93, 1, u));
    const walking = u < 0.18 || (u > 0.5 && u < 0.68), w = walking ? sin(u * TAU * 16) : 0;
    const sit = S(0.19, 0.24, u) * (1 - S(0.41, 0.46, u)) + S(0.69, 0.74, u) * (1 - S(0.88, 0.93, u));
    c.B.position.y = 0.55 - 0.1 * sit + 0.03 * Math.abs(w); c.B.rotation.z = 0.35 * sit;
    c.legs.forEach((l, i) => { l.rotation.z = (i === 0 || i === 3 ? 1 : -1) * 0.5 * w; l.scale.y = i > 1 ? 1 - 0.6 * sit : 1; });
    const lick = sit > 0.9 ? sin(u * TAU * 18) : 0;
    c.legs[0].rotation.z = c.legs[0].rotation.z * (1 - sit) + sit * (1.45 + 0.18 * max(0, lick)); c.legs[0].position.z = 0.17 - 0.03 * sit; c.legs[0].scale.y = 1 + 0.15 * sit;
    c.H.position.set(0.52 - 0.03 * sit, 0.3 - 0.13 * sit + 0.05 * lick, 0); c.H.rotation.z = -0.65 * sit + 0.1 * lick;
    c.T.lay((f) => [-0.48 - 0.4 * f, 0.02 + 0.5 * f * f + 0.1 * f * sin(u * TAU * 4 + f * 3), 0.15 * f * sin(u * TAU * 3)]);
    prints.forEach((p, i) => { const born = i * 0.022, k = u > born + 0.01 && u < 0.95; p.visible = k && p.position.x < (u < 0.2 ? x - 0.2 : 9); });
  } };
}
sketch('cat-kernel', catKernel, 1.25, 0.65);

// 3. rtl: cannot pick a side of the fence
function catFence() {
  const G = G3(), Y = 0.75;
  for (const x of [-1.1, 0, 1.1]) rod(G, '#8c93b8', [x, 0, 0], [x, Y, 0], 0.05);
  rod(G, '#c9cfe6', [-1.2, Y, 0], [1.2, Y, 0], 0.045);
  const zero = torus(G, '#4fd0e0', 0.17, 0.05, -0.85, 0.04, 0.75); zero.rotation.x = Math.PI / 2;
  bx(G, '#f0b35a', 0.1, 0.06, 0.4, -0.85, 0.03, -0.75);
  // its own body: long and thin, back arched high, long legs in one line, tail up as a balancing pole, clean paws
  const C = grp(G), B = grp(C), spine = [...Array(11)].map(() => ball(B, CREAM, 0.14, 0, 0, 0));
  const patches = [2, 7].map(() => ball(B, PLUM, 0.12, 0, 0, 0, 1.3, 0.8, 1.15));
  const legs = [0.4, 0.22, -0.3, -0.52].map((x) => leg(B, x, 0.55, 0, 0.5));
  const H = catHead(B), T = catTail(B, 14);
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, side = half ? -1 : 1;
    const sway = v < 0.45 ? 0.75 * S(0, 0.12, v) * sin(v * TAU * 4.4) : 0, fall = S(0.45, 0.6, v), back = S(0.76, 0.93, v), off = fall * (1 - back);
    const hop = bump(0.76, 0.93, v) * 0.45 + bump(0.45, 0.6, v) * 0.15;
    C.position.set(0, lerp(Y + 0.04, 0, off) + hop, side * 0.62 * off); C.rotation.x = sway * (1 - off);
    const arch = 0.34 + 0.12 * Math.abs(sway) - 0.14 * bump(0.58, 0.72, v);
    const at = (f) => [-0.55 + f, 0.57 + arch * sin(Math.PI * f), 0];
    spine.forEach((b, i) => b.position.set(...at(i / 10)));
    patches.forEach((b, i) => { const [x, y] = at(i ? 0.68 : 0.3); b.position.set(x, y + 0.08, 0); });
    H.position.set(0.64, 0.74, 0); H.rotation.x = -0.5 * sway; H.rotation.y = off > 0.95 ? -side * 0.7 : v < 0.45 ? 0.55 * sin(v * TAU * 2.2) : 0;
    T.lay((f) => [-0.55 - 0.55 * sin(f * 1.9), 0.57 + 0.85 * f, -1.25 * sway * f + 0.04 * sin(u * TAU * 3 + f * 3)]);
  } };
}
sketch('cat-rtl', catFence, 1.75, 1.32);

// 4. landauer: curled asleep on a ridge between two hollows
function catRidge() {
  const G = G3(), hgt = (x) => (Math.abs(x) > 1.35 ? 0.62 : 0.34 - 0.26 * cos((x / 0.7) * Math.PI) * -1);
  const ground = (x) => 0.3 + 0.2 * cos((x / 0.9) * Math.PI);          // peak at 0, hollows at +-0.72
  const sh = new THREE.Shape(); sh.moveTo(-1.6, 0); for (let i = 0; i <= 40; i++) { const x = -1.6 + i * 0.08; sh.lineTo(x, ground(x)); } sh.lineTo(1.6, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: false }); g.translate(0, 0, -0.45); add(G, g, '#3f4a78');
  const C = grp(G), roll = grp(C), R = 0.38;
  ball(roll, CREAM, R, 0, 0, 0, 1.08, 1, 0.85); ball(roll, PLUM, 0.2, -0.16, 0.24, 0, 1.1, 0.7, 1.2);
  const H = catHead(roll); H.position.set(0.22, -0.02, 0.27); H.rotation.set(0, -0.75, -0.15); H.scale.setScalar(0.9);
  const T = catTail(roll, 11); T.lay((f) => { const a = 3.4 + f * 2.7; return [cos(a) * 0.4, sin(a) * 0.33 - 0.02, 0.24 + 0.12 * f]; });
  const nudge = ball(G, '#ffe07a', 0.09, 0, 0, 0.1);
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, side = half ? -1 : 1;
    const x = side * key(v, [[0, 0], [0.28, 0], [0.45, 1.04], [0.55, 0.82], [0.63, 0.93], [0.7, 0.9], [0.96, 0], [1, 0]]);
    C.position.set(x, ground(x) + R - 0.02 + 0.05 * bump(0.7, 0.96, v), 0);
    const turn = side * key(v, [[0, 0], [0.28, 0], [0.45, -TAU], [1, -TAU]]); roll.rotation.z = v < 0.28 ? 0.12 * side * sin(v * TAU * 7) * S(0.2, 0.28, v) : turn;
    roll.scale.set(1, 1 + 0.05 * sin(u * TAU * 6), 1);
    const awake = v > 0.24 && v < 0.93; H.eyes.forEach((e) => e.scale.y = awake ? 1 : 0.2);
    const n = S(0.08, 0.27, v); nudge.visible = v < 0.34; nudge.position.set(-side * lerp(1.2, 0.45, n), lerp(1.7, 1.0, n) + bump(0.27, 0.34, v) * 0.25, 0.1);
  } };
}
sketch('cat-landauer', catRidge, 1.4, 0.82);

// ---- heron: picks the fattest parcel
function heron() {
  const G = G3(), slate = '#8fb4d9', dark = '#35507c', white = '#eef2f7', beak = '#ffc62e';
  const B = grp(G, -0.55, 1.12, 0); ball(B, slate, 0.34, 0, 0, 0, 1.45, 0.85, 0.8); ball(B, dark, 0.26, -0.25, 0.06, 0.12, 1.5, 0.6, 0.6); ball(B, dark, 0.26, -0.25, 0.06, -0.12, 1.5, 0.6, 0.6); rod(B, dark, [-0.35, 0, 0], [-0.8, -0.22, 0], 0.12, 0.02);
  rod(G, beak, [-0.55, 0.9, -0.12], [-0.5, 0.03, -0.12], 0.035); for (const z of [-0.09, 0, 0.09]) rod(G, beak, [-0.5, 0.03, -0.12], [-0.34, 0.02, -0.12 + z], 0.022);
  const L2 = grp(G, -0.5, 0.92, 0.12); rod(L2, beak, [0, 0, 0], [0.22, -0.36, 0], 0.035); rod(L2, beak, [0.22, -0.36, 0], [-0.08, -0.45, 0], 0.03);
  const neck = [...Array(14)].map((_, i) => ball(G, i % 2 ? white : slate, 0.095 - i * 0.002, 0, 0, 0));
  const H = grp(G); ball(H, white, 0.17, 0, 0, 0, 1.25, 0.95, 0.9); for (const s of [-1, 1]) { ball(H, '#ffe07a', 0.07, 0.07, 0.04, s * 0.13); ball(H, INK, 0.038, 0.1, 0.04, s * 0.18); rod(H, INK, [0.14, 0.12, s * 0.1], [-0.42, 0.2, s * 0.06], 0.028, 0.008); }
  const up = add(H, new THREE.ConeGeometry(0.07, 0.56, 6), beak, 0.44, -0.02, 0); up.rotation.z = -Math.PI / 2;
  const parcel = (x, s) => { const p = grp(G, x, 0, 0); bx(p, '#c98d52', s, s, s, 0, s / 2, 0); bx(p, '#f2e3b3', s * 0.22, s * 1.04, s * 1.04, 0, s / 2, 0); return p; };
  parcel(0.28, 0.2); const fat = parcel(0.78, 0.4); parcel(1.3, 0.22);
  const bulge = ball(G, '#c98d52', 0.17, 0, 0, 0);
  return { G, tick(u) {
    const hx = key(u, [[0, -0.05], [0.14, 0.2], [0.26, 1.2], [0.36, 0.62], [0.43, 0.62], [0.47, 0.62], [0.53, 0.62], [0.66, 0.05], [0.9, -0.05], [1, -0.05]]);
    const hy = key(u, [[0, 1.9], [0.14, 0.85], [0.26, 0.85], [0.36, 1.25], [0.43, 1.45], [0.47, 0.42], [0.53, 0.5], [0.66, 2.05], [0.9, 1.9], [1, 1.9]]);
    const tilt = key(u, [[0, -0.1], [0.14, -0.6], [0.36, -0.9], [0.43, -1.35], [0.53, -1.35], [0.66, 0.75], [0.76, 0.75], [0.88, -0.1], [1, -0.1]]);
    H.position.set(hx, hy, 0); H.rotation.z = tilt;
    const p0 = [-0.2, 1.22], p3 = [hx - 0.1 * cos(tilt), hy - 0.1 * sin(tilt)], p1 = [0.3, 1.35], p2 = [p3[0] - 0.55, p3[1] + 0.15];
    const at = (t) => [0, 1].map((k) => (1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k]);
    neck.forEach((n, i) => n.position.set(...at(i / 13), 0));
    const carried = u >= 0.5 && u < 0.68, gone = u >= 0.68 && u < 0.88;
    fat.visible = !gone; const tip = [hx + 0.6 * cos(tilt), hy + 0.6 * sin(tilt)];
    fat.scale.setScalar(carried ? 1 - 0.35 * S(0.6, 0.68, u) : u >= 0.88 ? max(0.01, S(0.88, 0.95, u)) : 1); fat.position.set(carried ? tip[0] : 0.78, carried ? tip[1] - 0.2 : 0, 0);
    const k = S(0.68, 0.86, u); bulge.visible = gone && u < 0.86; bulge.position.set(...at(1 - k), 0);
    B.scale.setScalar(1 + 0.12 * bump(0.82, 0.93, u)); L2.rotation.z = 0.15 * sin(u * TAU * 2);
  } };
}
sketch('heron-kernel', heron, 1.6, 1.08);

// ---- mudskipper: swaps one stack of pebbles for another at the water's edge
function mudskipper() {
  const G = G3(), skin = '#a7c957', dark = '#5f7f33', fin = '#ff8c42';
  bx(G, '#6b7690', 1.5, 0.08, 1.1, -0.95, 0.04, 0); const water = bx(G, '#2f7fd0', 1.4, 0.08, 1.0, -0.95, 0.1, 0);
  for (const z of [-0.55, 0.55]) bx(G, '#8d97b0', 1.55, 0.24, 0.08, -0.95, 0.12, z); for (const x of [-1.7, -0.2]) bx(G, '#8d97b0', 0.08, 0.24, 1.1, x, 0.12, 0);
  const F = grp(G), B = grp(F, 0, 0.3, 0);
  ball(B, skin, 0.25, 0, 0, 0, 1.7, 0.9, 0.85); ball(B, skin, 0.24, 0.33, 0.07, 0, 1.05, 1, 1.05); ball(B, PALE, 0.2, 0.3, -0.04, 0, 1.3, 0.6, 1);
  for (const [x, y] of [[-0.2, 0.14], [0.02, 0.2], [-0.05, 0.02]]) ball(B, '#3ec9d6', 0.045, x, y, 0.19);
  for (const s of [-1, 1]) { ball(B, skin, 0.13, 0.36, 0.3, s * 0.13); ball(B, PALE, 0.1, 0.42, 0.34, s * 0.14); ball(B, INK, 0.055, 0.51, 0.35, s * 0.15); }
  rod(B, INK, [0.54, -0.03, -0.14], [0.54, -0.03, 0.14], 0.015);
  const tail = grp(B, -0.35, 0, 0); rod(tail, skin, [0, 0, 0], [-0.3, 0, 0], 0.15, 0.05); ball(tail, fin, 0.18, -0.4, 0.02, 0, 0.9, 1, 0.18);
  const crest = grp(B, -0.12, 0.2, 0); for (let i = 0; i < 4; i++) rod(crest, fin, [-i * 0.09, -0.02, 0], [-i * 0.09 - 0.06, 0.19 - i * 0.025, 0], 0.035, 0.008);
  const fins = [-1, 1].map((s) => { const g = grp(B, 0.2, -0.08, s * 0.18); rod(g, dark, [0, 0, 0], [0.1, -0.18, s * 0.12], 0.055); ball(g, fin, 0.1, 0.14, -0.19, s * 0.13, 1.3, 0.3, 1); return g; });
  const stack = (c) => { const g = grp(G), p = [0, 1, 2].map((i) => ball(g, i === 1 ? PALE : c, 0.13 - i * 0.02, 0, 0.07 + i * 0.14, 0, 1.2, 0.65, 1)); g.p = p; return g; };
  const blue = stack('#57b8ff'), amber = stack('#ffb02e');
  return { G, tick(u) {
    const x = key(u, [[0, -1.15], [0.12, -0.8], [0.26, 0.2], [0.38, 0.55], [0.46, 0.95], [0.62, 0.95], [0.74, 0.3], [0.88, -0.8], [1, -1.15]]);
    const hop = bump(0.14, 0.26, u) * 0.55 + bump(0.28, 0.38, u) * 0.25 + bump(0.38, 0.46, u) * 0.25 + bump(0.63, 0.74, u) * 0.3 + bump(0.76, 0.88, u) * 0.55;
    F.position.set(x, hop + lerp(-0.04, 0, S(-0.4, 0, x)), 0); F.rotation.y = Math.PI * (S(0.58, 0.63, u) - S(0.93, 0.99, u));
    F.rotation.z = 0.22 * sin(TAU * S(0.14, 0.26, u)) + 0.22 * sin(TAU * S(0.76, 0.88, u));
    tail.rotation.y = 0.5 * sin(u * TAU * 10); fins.forEach((f, i) => f.rotation.z = 0.4 * sin(u * TAU * 8 + i * Math.PI));
    crest.scale.y = 1 + 0.5 * bump(0.46, 0.62, u);
    const onBack = (s) => { s.position.set(F.position.x + (F.rotation.y > 1.5 ? 0.12 : -0.12), F.position.y + 0.5, 0); s.scale.setScalar(0.85); };
    const down = u > 0.28 && u < 0.72; if (down) { blue.position.set(-0.02, 0.0, 0.5); blue.scale.setScalar(1); } else onBack(blue);
    onBack(amber); amber.visible = u > 0.46 && u < 0.74; amber.p.forEach((p, i) => p.visible = u > 0.47 + i * 0.045);
  } };
}
sketch('mudskipper-kernel-entry', mudskipper, 1.55, 0.6);

// ---- ring lizard: bites its tail and rolls through the gate, beads on its back
function lizard() {
  const G = G3(), tan = '#d9b36c', brown = '#8a5a3b', belly = '#f1dfb0';
  for (const z of [-0.45, 0.45]) rod(G, '#7b86b5', [0, 0, z], [0, 1.55, z], 0.07); rod(G, '#7b86b5', [0, 1.55, -0.5], [0, 1.55, 0.5], 0.08);
  const lamp = ball(G, '#57b8ff', 0.11, 0, 1.72, 0);
  const W = grp(G), R = 0.46, ring = grp(W);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU, s = grp(ring, cos(a) * R, sin(a) * R, 0); s.rotation.z = a; const k = i < 3 ? 0.7 + i * 0.1 : 1; ball(s, i % 2 ? tan : brown, 0.13 * k, 0, 0, 0, 0.9, 1.2, 1.1); if (i < 12) for (const z of [-0.08, 0.08]) { const c = add(s, new THREE.ConeGeometry(0.05, 0.16, 5), brown, 0.15, 0, z); c.rotation.z = -Math.PI / 2; } }
  const H = grp(ring, R, 0.02, 0); H.rotation.z = 0.15; H.scale.setScalar(1.25); ball(H, tan, 0.2, 0, 0, 0, 1, 1.15, 1.1); ball(H, belly, 0.11, -0.02, -0.19, 0, 0.9, 1.1, 1); for (const s of [-1, 1]) { ball(H, PALE, 0.085, 0.06, 0.05, s * 0.18); ball(H, INK, 0.048, 0.08, 0.05, s * 0.245); }
  const beads = [0, 1, 2, 3].map(() => [ball(W, '#57b8ff', 0.1, 0, 0, 0), ball(W, '#63e06a', 0.1, 0, 0, 0)]);
  const feet = [-1, 1].map((s) => rod(W, brown, [0, 0, 0], [0.12, 0, 0], 0.05));
  return { G, tick(u) {
    const x = -1.15 * cos(u * TAU), dir = u < 0.5 ? 1 : -1;
    W.position.set(x, R + 0.15, 0); ring.rotation.z = -x / R;
    beads.forEach((pair, i) => { const a = u * TAU * (dir > 0 ? 3 : -3) + i * 0.55 + 1.1; const bxp = cos(a) * (R + 0.24), past = dir > 0 ? x + bxp > 0 : x + bxp < 0; pair.forEach((b, k) => { b.visible = (k === 1) === past; b.position.set(bxp, sin(a) * (R + 0.24), 0.02); }); });
    feet.forEach((f, i) => f.visible = false);
    lamp.scale.setScalar(1 + 0.5 * bump(0.18, 0.32, u) + 0.5 * bump(0.68, 0.82, u));
  } };
}
sketch('ring-lizard-kernel-entry', lizard, 1.5, 0.88);

// ---- jack-in-the-box: keeps quiet until someone is on the way out
function jack() {
  const G = G3(), mag = '#d64fb0', cyan = '#4fd0e0', gold = '#ffd23f';
  for (const z of [0.3, 1.0]) rod(G, '#7b86b5', [1.05, 0, z], [1.05, 0.9, z], 0.06); rod(G, '#7b86b5', [1.05, 0.9, 0.3], [1.05, 0.9, 1.0], 0.06);
  const W = grp(G), B = grp(W, 0, 0.16, 0);
  bx(B, mag, 0.72, 0.6, 0.66, 0, 0.3, 0); bx(B, cyan, 0.76, 0.09, 0.7, 0, 0.05, 0); bx(B, cyan, 0.76, 0.09, 0.7, 0, 0.56, 0); ball(B, gold, 0.11, 0, 0.3, 0.34, 1, 1, 0.3); rod(B, gold, [-0.36, 0.3, 0], [-0.55, 0.3, 0], 0.04); const crank = grp(B, -0.55, 0.3, 0); rod(crank, gold, [0, 0, 0], [0, 0.18, 0], 0.035); ball(crank, mag, 0.07, 0, 0.2, 0);
  const lid = grp(B, -0.36, 0.61, 0); bx(lid, cyan, 0.76, 0.1, 0.7, 0.38, 0.05, 0);
  const coil = grp(B), head = grp(B); ball(head, PALE, 0.25, 0, 0, 0); for (const s of [-1, 1]) { ball(head, '#ffffff', 0.09, 0.18, 0.06, s * 0.11); ball(head, INK, 0.05, 0.26, 0.06, s * 0.12); ball(head, mag, 0.055, 0.19, -0.07, s * 0.17); } ball(head, '#e0453f', 0.07, 0.27, -0.03, 0); const hat = add(head, new THREE.ConeGeometry(0.17, 0.36, 8), gold, 0, 0.36, 0); ball(head, cyan, 0.07, 0, 0.56, 0);
  const note = grp(head, 0.34, -0.2, 0.2); bx(note, '#ffffff', 0.3, 0.22, 0.03, 0, 0, 0); bx(note, '#e0453f', 0.05, 0.12, 0.04, 0, 0.02, 0.01);
  const feet = [-1, 1].map((s) => ball(W, gold, 0.13, 0.03, 0.08, s * 0.2, 1.6, 0.65, 1));
  const car = grp(G); ball(car, '#63e06a', 0.15, 0, 0, 0); ball(car, INK, 0.035, 0.12, 0.05, 0.06); rod(car, PALE, [0, 0.1, 0], [0, 0.35, 0], 0.015); bx(car, '#63e06a', 0.18, 0.11, 0.02, -0.09, 0.3, 0);
  return { G, tick(u) {
    const x = key(u, [[0, -0.9], [0.22, 0.05], [0.89, 0.05], [1, -0.9]]), walk = u < 0.22 || u > 0.88;
    const w = walk ? sin(u * TAU * 14) : 0; W.position.x = x; W.rotation.x = 0.14 * w; feet.forEach((f, i) => { f.position.y = 0.08 + 0.1 * max(0, (i ? 1 : -1) * w); f.position.x = 0.03 + 0.12 * (i ? 1 : -1) * w; });
    const pop = S(0.56, 0.61, u) * (1 - S(0.83, 0.88, u)), wob = pop * 0.1 * sin(u * TAU * 22);
    const hy = lerp(0.52, 1.25, pop) + wob;
    head.position.set(wob * 0.8, pop > 0.02 ? hy : 0.71, 0); head.scale.setScalar(pop > 0.02 ? 1 : 0.8); hat.visible = note.visible = pop > 0.5; head.children.at(-2).visible = pop > 0.5;
    lid.rotation.z = lerp(0.56, 2.2, pop) + (walk ? 0.06 * w : 0);
    coil.clear(); if (pop > 0.02) { const pts = []; for (let i = 0; i <= 48; i++) { const f = i / 48; pts.push([wob * 0.8 * f + 0.15 * cos(f * TAU * 5), 0.55 + (hy - 0.75) * f, 0.15 * sin(f * TAU * 5)]); } tube(coil, '#c9cfe6', pts, 0.03); }
    crank.rotation.x = u * TAU * 4;
    const inward = u > 0.24 && u < 0.46, outward = u > 0.5 && u < 0.84; car.visible = inward || outward;
    if (inward) car.position.set(lerp(0.3, 1.75, S(0.24, 0.46, u)), 0.2 + 0.2 * Math.abs(sin(u * TAU * 12)), 0.62);
    else car.position.set(lerp(1.75, 0.45, S(0.5, 0.62, u)) + 0.0, 0.2 + (u < 0.62 ? 0.2 * Math.abs(sin(u * TAU * 12)) : 0), 0.62);
  } };
}
sketch('signal-jack-kernel-entry', jack, 1.55, 0.9);

// ---- beaver: notches the plan into a stick before building
function beaver() {
  const G = G3(), fur = '#c2723a', dk = '#7d4424', face = '#f0c892', wood = '#d9b36c';
  for (let i = 0; i < 6; i++) rod(G, i % 2 ? '#9a7a52' : '#7a5c3c', [1.05 + (i % 3) * 0.14, 0.08 + floor(i / 3) * 0.16, -0.5], [1.2 + (i % 3) * 0.14, 0.1 + floor(i / 3) * 0.16, 0.4], 0.075);
  const W = grp(G), B = grp(W, 0, 0.45, 0);
  ball(B, fur, 0.37, -0.05, 0, 0, 1.2, 1.05, 0.95); ball(B, face, 0.24, 0.1, -0.1, 0, 1.1, 0.95, 1.05);
  const H = grp(B, 0.36, 0.34, 0); ball(H, fur, 0.27, 0, 0, 0, 1.05, 0.95, 1.05); ball(H, face, 0.17, 0.18, -0.08, 0, 1, 0.85, 1.2); ball(H, INK, 0.065, 0.35, -0.03, 0); for (const s of [-1, 1]) { ball(H, dk, 0.085, -0.08, 0.25, s * 0.19); ball(H, PALE, 0.085, 0.17, 0.09, s * 0.16); ball(H, INK, 0.052, 0.24, 0.09, s * 0.18); bx(H, '#ffd23f', 0.05, 0.17, 0.085, 0.29, -0.22, s * 0.048); }
  const tail = grp(B, -0.42, -0.2, 0); const pad = ball(tail, dk, 0.3, -0.33, 0, 0, 1.35, 0.22, 0.9); for (let i = 0; i < 4; i++) bx(tail, '#4d2a18', 0.035, 0.03, 0.42, -0.55 + i * 0.14, 0.065, 0);
  const paws = [-1, 1].map((s) => ball(B, dk, 0.1, 0.36, -0.08, s * 0.25, 1.3, 0.8, 1));
  const feet = [-1, 1].map((s) => ball(W, dk, 0.14, 0.02, 0.07, s * 0.24, 1.7, 0.55, 1));
  const stick = grp(G); rod(stick, wood, [-0.42, 0, 0], [0.42, 0, 0], 0.1); const notch = [0, 1, 2, 3].map((i) => torus(stick, '#4d2a18', 0.1, 0.03, -0.24 + i * 0.16, 0, 0)); notch.forEach((n) => n.rotation.y = Math.PI / 2);
  return { G, tick(u) {
    const x = key(u, [[0, -0.8], [0.3, -0.8], [0.46, 0.2], [0.58, 0.2], [0.68, -0.25], [0.86, -0.25], [1, -0.8]]);
    const walk = (u > 0.3 && u < 0.46) || u > 0.86, w = walk ? sin(u * TAU * 16) : 0;
    W.position.set(x, bump(0.58, 0.68, u) * 0.5, 0); W.rotation.z = TAU * S(0.58, 0.68, u);
    if (u > 0.58 && u < 0.68) { W.position.y += 0.45 * (1 - cos(W.rotation.z)); W.position.x += 0.45 * sin(W.rotation.z); }
    B.rotation.x = 0.1 * w; const gnaw = u < 0.3 ? sin(u * TAU * 20) : 0, read = u > 0.7 && u < 0.86 ? sin(u * TAU * 9) : 0;
    H.position.set(0.36, 0.34 - (u < 0.3 ? 0.1 : 0) - (u > 0.7 && u < 0.86 ? 0.12 : 0), 0); H.rotation.z = (u < 0.3 ? -0.35 + 0.18 * gnaw : u > 0.7 && u < 0.86 ? -0.4 : 0); H.rotation.y = 0.45 * read;
    feet.forEach((f, i) => f.position.x = 0.02 + 0.16 * (i ? 1 : -1) * w);
    const slap = S(0.46, 0.5, u) * (1 - S(0.5, 0.52, u)) + S(0.52, 0.55, u) * (1 - S(0.55, 0.57, u));
    tail.rotation.z = -1.15 * slap + 0.06 * w; tail.position.y = -0.2;
    const carried = u > 0.3 && u < 0.47;
    stick.visible = true;
    if (u <= 0.3) stick.position.set(-0.02, 0.48, 0.1), stick.rotation.set(0, 1.45, 0);
    else if (carried) stick.position.set(x + 0.68, 0.62, 0), stick.rotation.set(0, 1.45, 0);
    else if (u < 0.92) stick.position.set(0.72, 0.1, 0.55), stick.rotation.set(0, 0.25, 0);
    else stick.position.set(-0.02, 0.48, 0.1), stick.rotation.set(0, 1.45, 0), stick.visible = u > 0.96;
    notch.forEach((n, i) => n.visible = u > 0.04 + i * 0.065 && u < 0.92);
  } };
}
sketch('beaver-kernel-vfs', beaver, 1.55, 0.72);

// ---- pufferfish: the same yellow face; spiny ball held by name tags, or a pleated bellows on puppet strings
const YEL = '#ffd84a', ORG = '#f08a2c';
function pufferFace(p) {
  const F = grp(p);
  for (const s of [-1, 1]) { ball(F, '#ffffff', 0.14, 0, 0.1, s * 0.19); ball(F, INK, 0.075, 0.11, 0.1, s * 0.21); }
  const lips = torus(F, ORG, 0.08, 0.045, 0.08, -0.15, 0); lips.rotation.y = Math.PI / 2; F.lips = lips; return F;
}
function puffer() {
  const G = G3(), P = grp(G), body = grp(P); ball(body, YEL, 0.45, 0, 0, 0); ball(body, PALE, 0.4, 0.02, -0.11, 0, 1.02, 0.85, 1.02);
  for (let i = 0; i < 42; i++) { const y = 1 - (2 * (i + 0.5)) / 42, r = Math.sqrt(1 - y * y), a = i * 2.4, v = new THREE.Vector3(cos(a) * r, y, sin(a) * r); if (v.x > 0.6) continue; rod(body, ORG, v.clone().multiplyScalar(0.42).toArray(), v.clone().multiplyScalar(0.6).toArray(), 0.04, 0.004); }
  const F = pufferFace(P);
  const fins = [-1, 1].map((s) => { const g = grp(P, -0.05, -0.05, s * 0.46); ball(g, ORG, 0.16, -0.12, 0, s * 0.04, 1, 0.7, 0.18); return g; });
  const tail = grp(P, -0.5, 0, 0); ball(tail, ORG, 0.19, -0.12, 0, 0, 0.9, 1, 0.15);
  const pegs = [[-1.25, 0.25], [-0.45, -0.45], [0.95, 0.15]], tags = ['#57b8ff', '#63e06a', '#ff6fb0'];
  const strings = pegs.map(([x, z], i) => { rod(G, '#8c93b8', [x, 0, z], [x, 0.16, z], 0.07); return { line: grp(G), tag: bx(G, tags[i], 0.28, 0.18, 0.05, 0, 0, 0) }; });
  const claw = grp(G, 0.35, 0, 0.55); rod(claw, '#b9b0cf', [0, 0, 0], [0.1, 0.35, 0], 0.05); const jaws = [-1, 1].map((s) => { const j = grp(claw, 0.1, 0.35, 0); tube(j, '#b9b0cf', [[0, 0, 0], [s * 0.16, 0.1, 0], [s * 0.05, 0.24, 0]], 0.04); return j; });
  const hold = grp(G);
  return { G, tick(u) {
    const cut = [0.14, 0.3, 0.46], free = S(0.58, 0.64, u), defl = S(0.64, 0.74, u), ret = S(0.88, 0.97, u);
    const k = key(u, [[0, 1], [0.62, 1], [0.74, 0.55], [0.88, 0.55], [0.97, 1], [1, 1]]);
    const drift = free * (1 - ret);
    const px = 0.12 * (S(0.14, 0.2, u) - S(0.3, 0.36, u)) * (1 - ret) + 0.8 * S(0.6, 0.86, u) * (1 - ret);
    const py = 1.25 + 0.18 * (S(0.3, 0.36, u)) * (1 - ret) + 0.5 * drift - 0.4 * S(0.72, 0.86, u) * (1 - ret) + 0.07 * sin(u * TAU * 5);
    P.position.set(px, py, 0); P.scale.set(k * (1 + 0.12 * defl * (1 - ret)), k * (1 - 0.15 * defl * (1 - ret)), k); P.rotation.z = 0.12 * sin(u * TAU * 3);
    body.scale.setScalar(1 + 0.04 * sin(u * TAU * 8)); F.position.set(0.37, 0.02, 0);
    fins.forEach((f, i) => f.rotation.y = (i ? -1 : 1) * 0.5 * sin(u * TAU * 12)); tail.rotation.y = 0.55 * sin(u * TAU * 9);
    strings.forEach((s, i) => { const [x, z] = pegs[i], snapped = u > cut[i] && u < 0.9, f = S(cut[i], cut[i] + 0.09, u);
      const top = snapped ? [x + (i - 1) * 0.15, lerp(py, 0.2, f), z] : [px + (i - 1) * 0.22, py - 0.4 * k, z * 0.4];
      s.line.clear(); tube(s.line, PALE, [[x, 0.14, z], [(x + top[0]) / 2 + (snapped ? 0.2 * f : 0), (0.14 + top[1]) / 2 - (snapped ? 0.1 : 0), (z + top[2]) / 2], top], 0.018);
      s.tag.position.set((x + top[0]) / 2 + (snapped ? 0.2 * f : 0), (0.14 + top[1]) / 2 - (snapped ? 0.1 : 0), (z + top[2]) / 2 + 0.03); s.tag.rotation.z = snapped ? (i - 1) * 0.8 * f : 0.1 * sin(u * TAU * 4 + i); });
    const open = S(0.56, 0.62, u) * (1 - ret); jaws.forEach((j, i) => j.rotation.z = (i ? -1 : 1) * 0.7 * open);
    hold.clear(); if (open < 0.3) tube(hold, PALE, [[0.45, 0.55, 0.55], [(0.45 + px) / 2, (0.55 + py) / 2, 0.45], [px + 0.1, py - 0.38 * k, 0.15]], 0.018);
  } };
}
sketch('puffer-kernel-vfs', puffer, 1.65, 1.0);

function bellows() {
  const G = G3();
  rod(G, '#a8794a', [-0.9, 2.1, 0], [0.9, 2.1, 0], 0.06); rod(G, '#a8794a', [0, 2.1, -0.45], [0, 2.1, 0.45], 0.05);
  const lines = grp(G), P = grp(G);
  const discs = [...Array(7)].map((_, i) => { const g = grp(P); ball(g, i % 2 ? ORG : YEL, 0.3, 0, 0, 0, 0.42, 1, 1); return g; });
  const F = pufferFace(P), tail = grp(P); ball(tail, ORG, 0.19, -0.14, 0, 0, 0.9, 1, 0.15); const nozzle = grp(tail); rod(nozzle, '#8c93b8', [0, -0.05, 0], [-0.34, -0.05, 0], 0.06, 0.09);
  const fins = [-1, 1].map((s) => { const g = grp(P); ball(g, ORG, 0.14, -0.08, 0, s * 0.05, 1, 0.7, 0.18); return g; });
  return { G, tick(u) {
    const swell = key(u, [[0, 0], [0.22, 0], [0.34, 0.3], [0.4, 0.24], [0.52, 0.65], [0.57, 0.58], [0.68, 1], [0.84, 1], [1, 0]]);
    const x = key(u, [[0, -0.75], [0.22, 0.35], [0.68, 0], [0.84, 0], [1, -0.75]]);
    const y = 1.0 + 0.12 * sin(u * TAU * 4) + 0.22 * swell * Math.abs(sin(u * TAU * 6));
    P.position.set(x, y, 0); P.rotation.z = 0.08 * sin(u * TAU * 3);
    const len = lerp(0.7, 1.25, swell), rad = lerp(0.62, 2.0, swell);
    discs.forEach((d, i) => { const f = i / 6, r = Math.sqrt(max(0.15, 1 - (2 * f - 1) ** 2 * 0.75)) * rad * (i % 2 ? 0.86 : 1); d.position.x = (f - 0.5) * len; d.scale.set(1, r, r); });
    const front = len / 2, R = 0.3 * rad * 0.5;
    F.position.set(front + 0.02, 0, 0); F.scale.setScalar(lerp(0.85, 1.15, swell)); F.lips.scale.setScalar(1 + 0.5 * bump(0.34, 0.4, u) + 0.5 * bump(0.52, 0.58, u));
    tail.position.set(-front - 0.03, 0, 0); tail.rotation.y = 0.6 * sin(u * TAU * 10) * (1 - swell);
    fins.forEach((f, i) => { f.position.set(0, -0.05, (i ? 1 : -1) * (0.3 * rad + 0.02)); f.rotation.y = (i ? -1 : 1) * 0.6 * sin(u * TAU * 12); });
    lines.clear(); [[-0.85, 0, -len * 0.3, 0], [0.85, 0, len * 0.3, 0], [0, -0.4, 0, -0.5], [0, 0.4, 0, 0.5]].forEach(([tx, tz, bxo, bz]) => rod(lines, PALE, [tx, 2.07, tz], [x + bxo, y + 0.3 * rad * (bz ? 0.82 : 0.8), bz * 0.3 * rad], 0.012));
  } };
}
sketch('puffer-vmm', bellows, 1.3, 1.15);

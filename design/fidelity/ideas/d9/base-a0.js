// A copy of another set's models, so that signs can be added here (made for d9).
// The first five ideas (coordinator). The worked example for the others.
import { THREE, W, H, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE } from '../lib/kit.js';
export const REG = {};
const sketch = (id, make) => { REG[id] = make; };
const lerp = (a, b, k) => a + (b - a) * k, pop = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return k <= 0 ? 0 : 1 - Math.exp(-6 * k) * cos(k * 9) * (1 - k); }, bump = (a, b, u) => sin(Math.PI * S(a, b, u)), blink = (u, ...at) => { let k = 1; for (const t of at) k = min(k, max(0.08, Math.min(1, Math.abs(u - t) / 0.014))); return k; };
const bang = (p, x, y, z) => { const g = grp(p, x, y, z); rod(g, '#ffd23e', [0, 0.14, 0], [0, 0.5, 0], 0.045, 0.085); ball(g, '#ffd23e', 0.065, 0, 0, 0); g.userData.detached = true; return (k) => g.scale.setScalar(max(1e-3, k)); };
// marks on the floor that slide by; x wraps, and each mark grows in at one end and shrinks away at the other
const ground = (p, gap, n, z, c = '#4a5070') => { const D = Array.from({ length: n }, (_, i) => z.map((zz, j) => bx(p, c, 0.2, 0.02, 0.06, 0, 0, zz)).flat()), w = gap * n; return (went) => D.forEach((r, i) => r.forEach((o, j) => { const x = (((i + j * 0.5) * gap - went + w * 50) % w) - w / 2, k = S(0, 0.35, w / 2 - Math.abs(x)); o.position.x = x; o.scale.set(max(k, 1e-3), 1, max(k, 1e-3)); })); };
// ---- 1. hermit crab: the same crab, a different home per layer. Faces +x.
// Every home is hollow, with the same way in at its +x end: floor top 0.09, lintel 0.82, jambs at z ±0.37.
function hollow(s, c, w = 1.05, { top = 1.05, d = 0.92, dz = 0.37, y0 = 0, lintel = 0.82 } = {}) {
  const h = lintel - y0 - 0.09, ym = y0 + 0.09 + h / 2, t = d / 2 - dz;
  bx(s, c, w, 0.09, d, 0, y0 + 0.045, 0); bx(s, c, w, top - lintel, d, 0, (top + lintel) / 2, 0); bx(s, c, 0.06, h, d, -w / 2 + 0.03, ym, 0);
  for (const k of [-1, 1]) { bx(s, c, w, h, t, 0, ym, k * (dz + t / 2)); bx(s, INK, w - 0.08, h, 0.012, 0.02, ym, k * (dz - 0.006)); }
  bx(s, INK, 0.012, h, dz * 2, -w / 2 + 0.066, ym, 0); bx(s, INK, w - 0.08, 0.012, dz * 2, 0.02, lintel - 0.006, 0);
}
// the walking homes use the same crab as the gull's two (crabW below), folding claws and legs in to go through the doorway:
// pose() takes how far it is pulled in (0..1). The opening is z +-0.37, floor 0.09, lintel 0.82.
function crab(C) {
  const w = crabW(C);
  return { B: w.B, pose(u, tuck, fear, peep, ph, walk) {
    const c = S(0, 0.12, tuck), narrow = 1 - 0.8 * c;
    w.pose(u, tuck, fear, peep, peep * sin(u * TAU * 7) * 0.45);
    w.B.position.set(0.56 - 1.06 * tuck + 0.22 * peep, 0.3 - 0.03 * c + 0.02 * walk * sin(ph * 2), 0); w.tail.position.y = 0.1; w.tail.scale.x = 1 + 0.45 * (1 - c) - 0.45 * tuck; // out: the tail still reaches into the doorway
    w.legs.forEach(({ g, i, k }) => { const n = i * 2 + (k > 0 ? 1 : 0); g.position.x = (0.04 - i * 0.11) * 0.55; g.position.z = k * (0.21 - 0.05 * c); g.scale.set(0.75 - 0.05 * c, 1 - 0.45 * c, narrow); g.rotation.y = 0.2 * sin(ph + n * 1.6) * walk * (1 - c); g.rotation.x = 0.2 * max(0, cos(ph + n * 1.6)) * walk * (1 - c) * (n % 2 ? -1 : 1); });
    w.claws.forEach(({ g, h, k }, i) => { g.position.set(g.position.x, -0.02 + 0.04 * c + 0.05 * fear * (1 - c), k * (0.24 - 0.15 * c)); g.scale.set(1, 1, narrow); const small = 1 - 0.32 * S(0.15, 0.6, tuck); h.scale.set(small, small, small / narrow); g.rotation.z = 0.1 * sin(ph + i * 2) * walk * (1 - c); });
    const fold = 0.9 * S(0, 0.45, tuck) * (1 - 0.3 * peep);
    w.eyes.forEach(({ g, w: e }, i) => { g.rotation.z = fold + 0.05 * sin(u * TAU * 4 + i) * (1 - c); e.rotation.z = -fold; });
  } };
}
// the story, shared by every home (and by the little one on the guest's screen, a beat later)
function fright(u) {
  const peep = S(0.66, 0.71, u) * (1 - S(0.79, 0.82, u)), walk = S(0, 0.03, u) * (1 - S(0.27, 0.32, u));
  return { peep, walk, fear: bump(0.31, 0.44, u), tuck: S(0.4, 0.54, u) * (1 - S(0.82, 0.96, u)) * (1 - 0.34 * peep), shiver: S(0.55, 0.58, u) * (1 - S(0.62, 0.65, u)) * sin(u * TAU * 46) };
}
const HOMES = {
  // a wad of loose sheets, each one a little out of line, with the top one curling up off the pile
  page(s) { const sheets = [], paper = (i) => (i % 2 ? '#d5d0c0' : '#fbf8ee'), J = [0.03, -0.05, 0.01, 0.06, -0.03, 0.04, -0.06, 0.02, 0.05, -0.02];
    for (let i = 0; i < 13; i++) { const y = 0.025 + i * 0.08, g = grp(s, J[i % 10] * 1.2, y, 0), c = paper(i), o = Math.abs(J[(i + 3) % 10]); sheets.push(g);
      if (i > 0 && i < 10) { for (const k of [-1, 1]) bx(g, c, 1.05, 0.038, 0.09, 0, 0, k * (0.42 + o * 0.6)); bx(g, c, 0.09, 0.038, 0.92, -0.48, 0, 0); } else { bx(g, c, 1.05, 0.038, 0.94 + o * 1.5, 0, 0, 0); g.rotation.y = J[(i + 1) % 10] * (i ? 2 : 0); } }
    for (const k of [-1, 1]) bx(s, '#565264', 0.94, 0.73, 0.012, -0.02, 0.455, k * 0.376); bx(s, '#565264', 0.012, 0.73, 0.74, -0.44, 0.455, 0); bx(s, '#565264', 0.9, 0.14, 0.74, -0.02, 0.89, 0);
    const chain = []; let par = grp(s, -0.5, 1.02, 0); for (let i = 0; i < 7; i++) { const g = grp(par, i ? 0.165 : 0, 0, 0); bx(g, '#fffdf4', 0.18, 0.035, 0.96, 0.082, 0, 0); if (i > 0 && i < 6) bx(g, '#4c5a86', 0.055, 0.02, i % 3 ? 0.74 : 0.5, 0.082, 0.025, i % 3 ? 0 : -0.1); chain.push(g); par = g; }
    s.userData.flap = (u, f) => { chain.forEach((g, i) => { g.rotation.z = (i ? 0.11 + 0.01 * f.fear + 0.04 * sin(u * TAU * 7 - i * 0.7) * (0.35 + f.walk) + 0.03 * sin(u * TAU * 3 - i) : 0.02 + 0.02 * f.fear); }); chain[0].parent.position.y = 1.02 + 0.06 * f.fear; sheets.forEach((g, i) => { if (i > 9) { g.position.y = 0.025 + i * 0.08 + 0.02 * f.fear * (i - 9); g.rotation.z = 0.07 * f.fear * (i % 2 ? 1 : -1); } }); }; },
};
function hermit(kind) {
  const G = new THREE.Group(), W0 = grp(G, -0.02, 0, 0), C = grp(W0), sh = grp(C, -0.45, 0, 0); W0.rotation.y = -0.18; HOMES[kind](sh);
  const me = crab(C), hey = bang(W0, 0.62, 1.04, 0);
  const pebbles = [0, 1, 2].map((i) => [-0.72, 0.72].map((z, j) => { const o = ball(W0, '#6a7194', 0.05, 0, 0.012, z, 1.5, 0.55, 1); o.userData.detached = true; return o; })), gap = 0.62, span = gap * 3;
  return { G, tick(u) { // it walks along; a fright; it backs into its home, claws in the door; its eyes peep out; it steps out again
    const f = fright(u), went = span * 0.667 * (u < 0.3 ? u / 0.3 - sin(TAU * u / 0.3) / TAU * 0.3 : 1) + span * 0.333 * S(0.96, 1, u), ph = (went / gap) * TAU * 2;
    pebbles.forEach((r, i) => r.forEach((o, j) => { const x = ((((i + j * 0.5) * gap - went) % span) + span) % span - span / 2, k = S(0, 0.3, span / 2 - Math.abs(x)); o.position.x = x; o.scale.set(max(1.5 * k, 1e-3), max(0.55 * k, 1e-3), max(k, 1e-3)); }));
    const slide = sh.userData.flap?.(u, f) ?? 0, thud = bump(0.53, 0.6, u);
    C.position.y = 0.15 * f.fear + 0.02 * f.walk * Math.abs(sin(ph / 2)); me.pose(u, f.tuck, f.fear, f.peep, ph, f.walk); me.B.position.x += slide;
    sh.position.x = -0.45 + 0.014 * f.shiver; sh.rotation.z = 0.025 * f.walk * sin(ph / 2) + 0.012 * f.shiver; sh.scale.set(1 + 0.04 * thud, 1 - 0.07 * thud, 1 + 0.04 * thud);
    hey(pop(0.3, 0.36, u) * (1 - S(0.46, 0.5, u)));
  } };
}
// ---- hermit crab, the two homes where a gull does the frightening: one gull on its rock, one swoop, the crab hides, the gull gives up.
// Screen coordinates: x to the picture's right, z towards the camera.
const P = (x, y, z) => [0.852 * x + 0.523 * z, y, -0.523 * x + 0.852 * z];
// a broader crab than the walking one, seen from the front: two raised pincers (one big, one small), legs out to the sides, a soft curled tail
function crabW(C) {
  const c1 = '#c4567c', c2 = '#8e3a60', c3 = '#f29bb0', B = grp(C, 0, 0.3, 0);
  ball(B, c1, 0.24, 0, 0, 0, 0.9, 0.72, 1.3); ball(B, c3, 0.16, 0.09, -0.07, 0, 0.9, 0.6, 1.3);
  const tail = grp(B, -0.1, 0, 0); ball(tail, c3, 0.17, -0.07, 0, 0); ball(tail, c2, 0.125, -0.22, -0.07, 0.03); ball(tail, c3, 0.09, -0.28, -0.17, 0.09); ball(tail, c2, 0.065, -0.22, -0.2, 0.16);
  const eyes = [-1, 1].map((k) => { const g = grp(B, 0.12, 0.12, k * 0.11); rod(g, c1, [0, 0, 0], [0.05, 0.3, k * 0.04], 0.042); const w = grp(g, 0.055, 0.35, k * 0.045); ball(w, PALE, 0.11, 0, 0, 0); ball(w, INK, 0.062, 0.075, 0.005, k * 0.008); return { g, w }; });
  const claws = [[1, 1.35], [-1, 0.9]].map(([k, z]) => { const g = grp(B, 0.14, -0.02, k * 0.24); rod(g, c2, [0, 0, 0], [0.14, -0.02, k * 0.3], 0.06); const h = grp(g, 0.16, 0, k * 0.37); ball(h, c3, 0.15 * z, 0, 0, 0, 0.75, 0.95, 1);
    tube(h, c3, [[0, 0.07 * z, k * 0.08 * z], [0.02, 0.21 * z, k * 0.12 * z], [0.03, 0.31 * z, k * 0.05 * z]], 0.045 * z); ball(h, c3, 0.045 * z, 0.03, 0.31 * z, k * 0.05 * z);
    const j = grp(h, 0, 0.07 * z, -k * 0.07 * z); tube(j, c3, [[0, 0, 0], [0.02, 0.1 * z, -k * 0.06 * z], [0.03, 0.2 * z, -k * 0.035 * z]], 0.038 * z); ball(j, c3, 0.038 * z, 0.03, 0.2 * z, -k * 0.035 * z); return { g, h, j, k }; });
  const legs = []; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const g = grp(B, 0.04 - i * 0.11, -0.05, k * 0.25), x = -0.09 * i + 0.05; rod(g, c1, [0, 0, 0], [x, 0.08, k * 0.22], 0.05); ball(g, c1, 0.05, x, 0.08, k * 0.22); rod(g, c1, [x, 0.08, k * 0.22], [x * 1.6, -0.24, k * 0.34], 0.045, 0.018); legs.push({ g, i, k }); }
  return { B, tail, legs, claws, eyes, pose(u, tuck, fear, peep, look) {
    const br = sin(u * TAU * 6);
    tail.scale.x = 1 - 0.45 * tuck; B.rotation.z = 0.08 * fear * (1 - tuck);
    legs.forEach(({ g, i, k }) => { g.scale.set(1 - 0.3 * tuck, 1 - 0.55 * tuck, 1 - 0.75 * tuck); g.rotation.x = 0.04 * br * k * (1 - tuck) * (i % 2 ? 1 : -1); });
    eyes.forEach(({ g, w }, i) => { const fold = 0.3 * tuck * (1 - 0.6 * peep); g.rotation.set(0, look, fold + 0.05 * sin(u * TAU * 4 + i)); w.rotation.z = -fold; w.scale.set(1 + 0.2 * fear, blink(u, 0.07, 0.68, 0.93) * (1 + 0.25 * fear), 1 + 0.2 * fear); });
    claws.forEach(({ g, j, k }, i) => { g.position.z = k * (0.24 - (k > 0 ? 0.16 : 0.1) * tuck); g.scale.set(1 - 0.35 * tuck, 1, 1 - 0.45 * tuck); g.position.y = -0.02 - 0.08 * tuck + 0.06 * fear * (1 - tuck) + 0.014 * sin(u * TAU * 5 + i * 2.5) * (1 - tuck); j.rotation.x = -k * (0.12 + 0.2 * bump(0.02, 0.07, u) + 0.2 * bump(0.09, 0.13, u) + 0.2 * bump(0.9, 0.96, u)) + k * 0.25 * tuck; });
  } };
}
function gull(p) {
  const O = grp(p), white = '#f4f6fb', grey = '#8e9bb4', orange = '#ffa126';
  const R = grp(O); ball(R, white, 0.21, -0.02, 0.4, 0, 1.45, 0.98, 0.95); rod(R, grey, [-0.26, 0.42, 0], [-0.52, 0.47, 0], 0.11, 0.03); ball(R, INK, 0.05, -0.51, 0.47, 0, 1.6, 0.7, 1);
  const neck = ball(R, white, 0.13, 0.19, 0.53, 0), H = grp(R, 0.26, 0.66, 0); ball(H, white, 0.14, 0, 0, 0); for (const k of [-1, 1]) { ball(H, INK, 0.035, 0.08, 0.035, k * 0.11); rod(H, INK, [0.02, 0.1, k * 0.1], [0.13, 0.065, k * 0.11], 0.016); }
  const beak = [1, -1].map((d) => { const g = grp(H, 0.11, -0.025, 0); const c = add(g, new THREE.ConeGeometry(0.06, 0.24, 8), orange, 0.11, d * 0.014, 0); c.rotation.z = -Math.PI / 2; c.scale.set(0.55, 1, 1); return g; });
  const wings = [-1, 1].map((k) => { const w = grp(R, -0.01, 0.48, k * 0.17); ball(w, grey, 0.13, -0.06, -0.13, k * 0.035, 1.35, 1.5, 0.32); ball(w, INK, 0.07, -0.12, -0.33, k * 0.035, 1.3, 1.2, 0.45); return { w, k }; });
  const feet = [-1, 1].map((k) => { const g = grp(O, 0, 0.27, k * 0.09); rod(g, orange, [0, 0, 0], [0.02, -0.25, 0], 0.026); ball(g, orange, 0.06, 0.06, -0.25, 0, 1.5, 0.35, 1.1); return g; });
  return { O, pose(u, air, peck, caw) {
    R.position.y = 0.008 * sin(u * TAU * 7) * (1 - air); R.rotation.z = -0.12 * peck;
    H.position.set(0.26 + 0.14 * peck, 0.66 - 0.2 * peck + 0.008 * sin(u * TAU * 5), 0); H.rotation.z = -0.45 * peck; neck.position.set(0.19 + 0.07 * peck, 0.53 - 0.08 * peck, 0);
    beak[0].rotation.z = 0.35 * caw; beak[1].rotation.z = -0.35 * caw;
    wings.forEach(({ w, k }) => { w.rotation.x = -k * air * (1.75 + 0.75 * sin(u * TAU * 22)); });
    feet.forEach((g) => { g.rotation.z = -0.7 * air; });
  } };
}
function rock(p, x, z) { const g = loose0(grp(p, ...P(x, 0, z))); ball(g, '#6a7194', 0.34, 0, 0.1, 0, 1.25, 0.85, 1.1); ball(g, '#5a607f', 0.22, -0.24, 0.05, 0.14, 1.2, 0.8, 1); ball(g, '#7b83a8', 0.18, 0.22, 0.08, 0.16, 1.2, 0.8, 1); }
const loose0 = (o) => { o.userData.detached = true; return o; };
// the gull's flight: perch -> beside the prey -> perch. face = the yaw it has when standing and when pecking
function swoop(G, u, perch, land, t, pecks, arc = 0.55) {
  const g = G.userData.gull, go = S(t[0], t[1], u), back = S(t[2], t[3], u), k = go - back, air = max(bump(t[0], t[1], u), bump(t[2], t[3], u)), lift = min(1, air * 2.2);
  const a = new THREE.Vector3(...perch), b = new THREE.Vector3(...land); g.O.position.copy(a).lerp(b, k); g.O.position.y += arc * sin(Math.PI * k) + 0.03 * lift * sin(u * TAU * 22);
  const toLand = Math.atan2(-(b.z - a.z), b.x - a.x), turn = S(t[2], t[2] + 0.04, u) - S(t[3] - 0.04, t[3] + 0.03, u);
  g.O.rotation.y = toLand + Math.PI * turn;
  const peck = pecks.reduce((n, q) => n + bump(q - 0.035, q + 0.035, u), 0), caw = bump(t[0] - 0.08, t[0], u) + bump(t[2] - 0.05, t[2], u);
  g.pose(u, lift, peck, caw); return peck;
}
// home 1: the crab's back half is a monitor. Its front half folds back into its own screen, where a smaller crab does the same a moment later.
function monitorScene(R, depth) {
  const case_ = '#c9ceb8', dark = '#8b917c', leg = '#c4567c', leg2 = '#8e3a60';
  const M = grp(R, -0.66, 0, -0.1);
  bx(M, case_, 1.66, 1.42, 0.5, 0, 1.03, -0.22); bx(M, dark, 1.2, 1.05, 0.22, 0, 1.0, -0.55);
  bx(M, depth ? '#1d3358' : '#5fd38a', 1.42, 1.14, 0.02, 0, 1.08, 0.035);
  for (const y of [0.45, 1.71]) bx(M, case_, 1.66, 0.14, 0.1, 0, y, 0.08); for (const x of [-0.77, 0.77]) bx(M, case_, 0.13, 1.34, 0.1, x, 1.08, 0.08);
  ball(M, '#5fd38a', 0.045, -0.58, 0.45, 0.14);
  const legs = []; for (const k of [-1, 1]) for (let i = 0; i < 2; i++) { const g = grp(M, k * (0.55 - i * 0.12), 0.36, -0.05 - i * 0.42); rod(g, leg, [0, 0, 0], [k * 0.3, 0.02, 0], 0.085, 0.07); ball(g, leg2, 0.085, k * 0.3, 0.02, 0); rod(g, leg, [k * 0.3, 0.02, 0], [k * 0.42, -0.34, 0.02], 0.07, 0.025); legs.push({ g, k, i }); }
  // the front half: the same crab, without legs or tail, joined to the case by a ringed waist
  const F = grp(R), C = grp(F); C.rotation.y = -Math.PI / 2 + 0.25; C.scale.setScalar(1.12); const me = crabW(C); me.tail.visible = false; me.legs.forEach(({ g }) => { g.visible = false; }); me.B.position.set(0, 0, 0);
  const waist = loose0(grp(R)), rings = [0, 1, 2, 3].map((i) => ball(waist, i % 2 ? leg2 : leg, 0.17 - i * 0.008, 0, 0, 0));
  rock(R.parent, 1.25, -0.25); R.parent.userData.gull = gull(R.parent);
  let mini = null;
  if (depth) { const scr = loose0(grp(M, -0.1, 0.6, 0.075)); scr.scale.set(0.46, 0.46, 0.012); const T = grp(scr); T.rotation.set(0.3, -0.55, 0); mini = monitorScene(grp(grp(T), 0, 0, 0), depth - 1); mini.root.rotation.y = 0.55; }
  const tick = (u) => {
    const fear = S(0.12, 0.17, u) * (1 - S(0.68, 0.74, u)), fold = S(0.2, 0.34, u) * (1 - S(0.7, 0.84, u)), thud = bump(0.32, 0.4, u);
    const pk = swoop(R.parent, u, P(1.25, 0.42, -0.25), P(0.98, 0, 0.62), [0.1, 0.27, 0.5, 0.66], [0.33, 0.43]); R.parent.userData.gull.O.rotation.y = 0.55 + Math.PI + 0.3;
    const br = sin(u * TAU * 6);
    M.position.y = -0.05 * thud; M.scale.set(1 + 0.03 * thud, 1 - 0.04 * thud, 1);
    legs.forEach(({ g, k, i }) => { g.rotation.z = k * (0.03 * sin(u * TAU * 4 + i * 2) + 0.04 * thud); });
    const k = fold, out = [0.34, 0.42, 0.45], inn = [-0.66, 0.95, -0.02], at = out.map((v, i) => lerp(v, inn[i], k));
    at[1] += 0.55 * sin(Math.PI * k) + 0.012 * sin(u * TAU * 5) * (1 - k);
    F.position.set(...at); F.scale.setScalar(max(0.001, 1 - 0.99 * S(0.45, 1, k))); F.rotation.x = -1.25 * sin(Math.PI * min(1, k * 0.85));
    me.pose(u, 0.2 * k, fear, 0, -0.35 * fear * (1 - k)); me.B.position.set(0, 0, 0);
    const a = [-0.66 + 0.62, 0.5, 0.02];
    rings.forEach((o, i) => { const f = (i + 0.3) / 4; o.position.set(lerp(a[0], at[0] - 0.12, f), lerp(a[1], at[1] - 0.03, f) + 0.1 * sin(Math.PI * f), lerp(a[2], at[2] - 0.08, f)); o.scale.setScalar(max(0.001, 1 - S(0.6, 0.95, k))); });
    mini?.((u + 0.86) % 1);
  };
  tick.root = R;
  return tick;
}
function hermitGuest() { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; const tick = monitorScene(R, 1); return { G, tick }; }
// home 2: a box in a box: it hides in its small box, then the small box backs into the big one and the door shuts
function hermitNested() {
  const G = new THREE.Group(), W0 = grp(G, ...P(-0.98, 0, 0)); W0.rotation.y = -0.12;
  const O = grp(W0); hollow(O, '#4d9aa8', 1.15, { top: 1.5, d: 1.3, dz: 0.55, lintel: 1.24 }); for (const y of [0.04, 1.47]) bx(O, '#9ad6de', 1.2, 0.08, 1.34, 0, y, 0); for (let i = 0; i < 3; i++) bx(O, '#9ad6de', 0.08, 1.44, 0.02, -0.4 + i * 0.4, 0.75, 0.655);
  const door = grp(O, 0.62, 0.09, -0.62); bx(door, '#9ad6de', 0.06, 1.18, 1.24, 0, 0.59, 0.62); for (const y of [0.22, 0.96]) bx(door, '#2c6f7c', 0.08, 0.09, 1.18, 0, y, 0.62); ball(door, '#ffd23e', 0.075, 0.07, 0.6, 1.08);
  const box = grp(W0); hollow(box, '#d3a646', 0.75, { top: 1.08, d: 0.98, dz: 0.42, lintel: 0.88 }); bx(box, '#8a6420', 0.79, 0.1, 1.02, 0, 1.04, 0); bx(box, '#8a6420', 0.1, 0.98, 0.02, -0.12, 0.53, 0.495);
  const C = grp(box), me = crabW(C); rock(G, 1.3, -0.6); G.userData.gull = gull(G);
  const REST = 1.3, land = new THREE.Vector3(1.29, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.12).add(W0.position).toArray();
  return { G, tick(u) {
    const tuck = S(0.18, 0.27, u) * (1 - S(0.86, 0.95, u)), fear = S(0.14, 0.19, u) * (1 - S(0.82, 0.88, u)), peep = S(0.83, 0.86, u) * (1 - S(0.88, 0.92, u));
    const inside = S(0.29, 0.43, u) * (1 - S(0.75, 0.86, u)), shut = S(0.39, 0.45, u) * (1 - S(0.68, 0.75, u));
    const pk = swoop(G, u, P(1.3, 0.42, -0.6), land, [0.2, 0.55, 0.64, 0.76], [0.56, 0.62], u < 0.6 ? 1 : 0.55);
    door.rotation.y = 1.72 * (1 - shut) - 0.02 * pk;
    me.tail.position.y = 0.15 * (1 - tuck); box.position.set(REST * (1 - inside) - 0.13 * inside, 0.22 * (1 - tuck) + 0.095 * S(0.1, 0.45, inside), 0); box.rotation.z = 0.025 * sin(u * TAU * 60) * bump(0.29, 0.43, u) + 0.025 * sin(u * TAU * 60) * bump(0.75, 0.86, u);
    C.position.y = 0.07 * tuck; me.pose(u, tuck, fear, peep, -0.2 * fear * (1 - tuck)); me.B.position.x = 0.7 - 0.64 * tuck + 0.12 * peep;
  } };
}
sketch('hermit-guest', hermitGuest, 1.55, 0.95, 0, 8); sketch('hermit-nested', hermitNested, 1.58, 0.74, 0, 8.5);
// ---- 2. rabbit: one becomes two becomes three, the oldest fades to an outline and goes
function bunny() {
  const G = new THREE.Group(), R = grp(G), a = '#e6e2ee', b = '#b9b0cf', p = '#e79ab0';
  ball(R, a, 0.36, -0.12, 0.36, 0, 1.12, 0.95, 0.85); ball(R, b, 0.24, -0.2, 0.26, 0.2, 1.1, 1, 0.6); ball(R, b, 0.24, -0.2, 0.26, -0.2, 1.1, 1, 0.6); ball(R, a, 0.25, 0.14, 0.5, 0, 0.9, 1.2, 0.8);
  const H = grp(R, 0.26, 0.82, 0); ball(H, a, 0.22, 0, 0, 0, 1.15, 0.95, 0.9); ball(H, a, 0.12, 0.17, -0.05, 0); ball(H, p, 0.045, 0.28, -0.02, 0);
  for (const s of [-1, 1]) { ball(H, INK, 0.055, 0.12, 0.05, s * 0.165); }
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.16, s * 0.09); ball(e, a, 0.09, 0, 0.27, 0, 0.6, 3.2, 1); ball(e, p, 0.06, 0.035, 0.27, 0, 0.5, 3.3, 0.9); return e; });
  for (const s of [-1, 1]) { rod(R, a, [0.2, 0.4, s * 0.12], [0.3, 0.05, s * 0.13], 0.07, 0.055); ball(R, a, 0.08, 0.34, 0.05, s * 0.13, 1.5, 0.7, 1); ball(R, b, 0.09, 0, 0.06, s * 0.24, 2.4, 0.7, 1); }
  ball(R, '#ffffff', 0.13, -0.52, 0.34, 0);
  return { G, R, H, ears };
}
const ears = (b, lift, u, i) => b.ears.forEach((e, s) => { e.rotation.z = 0.24 + 0.07 * sin(u * TAU * 3 + s * 2 + i) + lift; e.rotation.x = (s ? 1 : -1) * 0.16; });
// one folded-paper rabbit: a flat cut-out, its halves two shades like a crease, arms out so the copies stay joined at the paws
function paperRabbit(p) {
  const g = grp(p), pale = '#f1eef8', shade = '#c9c2de', pink = '#e79ab0';
  const half = (k, c) => { const s = new THREE.Shape(); const pt = (x, y) => [k * x, y];
    s.moveTo(...pt(0, 0.06)); s.lineTo(...pt(0.14, 0.06)); s.lineTo(...pt(0.16, 0)); s.lineTo(...pt(0.38, 0)); s.quadraticCurveTo(...pt(0.42, 0.12), ...pt(0.3, 0.2)); s.lineTo(...pt(0.24, 0.5));
    s.lineTo(...pt(0.5, 0.56)); s.quadraticCurveTo(...pt(0.58, 0.66), ...pt(0.5, 0.74)); s.lineTo(...pt(0.18, 0.75)); s.quadraticCurveTo(...pt(0.36, 0.86), ...pt(0.32, 1.04)); s.quadraticCurveTo(...pt(0.3, 1.18), ...pt(0.2, 1.22));
    s.quadraticCurveTo(...pt(0.38, 1.6), ...pt(0.26, 1.8)); s.quadraticCurveTo(...pt(0.14, 1.88), ...pt(0.07, 1.68)); s.lineTo(...pt(0.03, 1.28)); s.lineTo(...pt(0, 1.28)); s.lineTo(...pt(0, 0.06));
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false, curveSegments: 8 }); geo.translate(0, 0, -0.025); add(g, geo, c);
    const e = new THREE.Shape(); e.moveTo(k * 0.09, 1.35); e.quadraticCurveTo(k * 0.09, 1.7, k * 0.18, 1.72); e.quadraticCurveTo(k * 0.28, 1.66, k * 0.17, 1.34); const eg = new THREE.ExtrudeGeometry(e, { depth: 0.07, bevelEnabled: false }); eg.translate(0, 0, -0.035); add(g, eg, pink); };
  half(-1, pale); half(1, shade);
  const eyes = [-1, 1].map((k) => { const e = grp(g, k * 0.14, 1.03, 0); ball(e, INK, 0.07, 0, 0, 0, 1, 1.15, 0.55); ball(e, '#ffffff', 0.022, 0.022, 0.028, 0.038); return e; });
  ball(g, pink, 0.05, 0, 0.9, 0.02, 1.3, 0.9, 0.5); ball(g, pink, 0.02, 0, 0.83, 0.02, 1, 2, 0.6);
  return { g, eyes };
}
function rabbit() { // the folds in its side open: one copy, then another, held by the paws like a paper chain; they tear free and crumple away
  const G = new THREE.Group(), W = 1.05, X0 = -1.13;
  const A = paperRabbit(G), links = [1, 2].map((i) => { const hinge = loose0(grp(G)), flap = grp(hinge), b = paperRabbit(flap); b.g.position.x = W / 2; return { hinge, flap, b, i }; });
  // the perforations: a dashed line wherever two are joined
  const seam = (k) => { const g = loose0(grp(G)); for (let j = 0; j < 6; j++) bx(g, '#3a3560', 0.028, 0.07, 0.1, 0, 0.3 + j * 0.13, 0); return g; }, seams = [seam(), seam()];
  const bits = loose0(grp(G)), scraps = Array.from({ length: 12 }, () => bx(bits, '#f1eef8', 0.08, 0.055, 0.02, 0, 0, 0));
  return { G, tick(u) {
    const br = sin(u * TAU * 5), wind = [bump(0.04, 0.15, u), bump(0.25, 0.37, u)], tear = S(0.6, 0.66, u), gone = [S(0.76, 0.92, u), S(0.72, 0.88, u)];
    A.g.position.set(X0 + 0.02 * sin(u * TAU * 50) * (wind[0] + bump(0.56, 0.62, u)), 0, 0); A.g.scale.set(1 + 0.08 * wind[0], 1 - 0.07 * wind[0] + 0.008 * br, 1); A.g.rotation.z = -0.05 * bump(0.9, 0.98, u);
    let x = X0 + W / 2;
    links.forEach(({ hinge, flap, b, i }, n) => {
      const a = [0.13, 0.34][n], open = S(a, a + 0.17, u), over = 0.16 * bump(a + 0.17, a + 0.25, u), g = gone[n];
      const theta = Math.PI * (1 - open) - over, away = tear * 0.08 * i, hop = bump(0.62 + 0.03 * n, 0.74 + 0.03 * n, u) * 0.22;
      // the folded copies lie just behind, a sliver showing at the side: that is where the next one comes from
      const folded = 1 - open, px = X0 + W / 2 + n * W;
      hinge.position.set(px + away + 0.07 * i * folded * (n ? 0 : 1), hop - 0.02 * g, -0.07 * i * folded);
      flap.rotation.y = theta * (n ? 1 : 1);
      const parentFold = n ? S(0.13, 0.3, u) : 1;
      if (n) hinge.position.x = lerp(X0 - W / 2 + W + 0.14, px + away, parentFold);
      const fresh = S(0.93, 0.99, u), size = u < 0.93 ? 1 - g : fresh;
      // after crumpling, a new fold grows back in its side
      if (u >= 0.93) { flap.rotation.y = Math.PI; hinge.position.set(n ? X0 - W / 2 + W + 0.14 : X0 + W / 2 + 0.07, 0, -0.07 * i); }
      const th = u < 0.93 ? (n ? -1 : 1) * 3.4 * g : 0; b.g.position.set(W / 2 + 0.9 * size * sin(th), u < 0.93 ? 0.9 - 0.9 * size * cos(th) - 0.45 * g : 0, 0); b.g.scale.setScalar(max(0.001, size)); b.g.rotation.z = th;
      b.eyes.forEach((e) => { e.scale.y = blink(u, a + 0.19, 0.72); });
    });
    seams.forEach((s, n) => { const k = n ? S(0.46, 0.52, u) * (1 - S(0.6, 0.63, u)) : (1 - S(0.6, 0.63, u)) + S(0.95, 1, u); s.position.set(X0 + W / 2 + n * W, 0, 0.06); s.scale.set(max(0.001, k), max(0.001, k), max(0.001, k)); });
    scraps.forEach((o, j) => { const q = S(0.6, 0.74, u), n = j % 2; o.position.set(X0 + W / 2 + n * W + (j % 3 - 1) * 0.16 * q + 0.05 * sin(j), 0.45 + (j % 6) * 0.1 + 0.5 * q * (1 - q) - 0.35 * q * q, 0.12); o.rotation.z = j + 7 * q; o.scale.setScalar(max(0.001, bump(0.6, 0.76, u))); });
    A.eyes.forEach((e) => { e.scale.y = blink(u, 0.02, 0.55, 0.9); });
  } };
}
// ---- 3. boot: it lifts itself off the floor by its own laces
function boot() {
  const G = new THREE.Group(), B = grp(G), a = '#8c4a34', b = '#5e2e24', sole = '#2b2230', l = '#e8c868';
  const s = new THREE.Shape(); s.moveTo(-0.42, 0); s.lineTo(0.62, 0); s.quadraticCurveTo(0.78, 0.04, 0.74, 0.22); s.quadraticCurveTo(0.66, 0.42, 0.36, 0.44); s.quadraticCurveTo(0.14, 0.5, 0.1, 0.74); s.lineTo(0.14, 1.12); s.quadraticCurveTo(-0.12, 1.02, -0.42, 1.16); s.quadraticCurveTo(-0.34, 0.6, -0.42, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.09, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0.1, -0.15); add(B, g, a);
  bx(B, sole, 1.16, 0.1, 0.5, 0.13, 0.05, 0); bx(B, sole, 0.34, 0.12, 0.48, -0.28, -0.03, 0);
  const col = add(B, new THREE.TorusGeometry(0.24, 0.07, 8, 16), b, -0.14, 1.2, 0); col.rotation.x = Math.PI / 2; col.scale.set(1.25, 1, 1);
  const hole = add(B, new THREE.CylinderGeometry(0.25, 0.25, 0.05, 16), INK, -0.14, 1.215, 0); hole.scale.set(1.2, 1, 0.95);
  const E = grp(B, -0.02, 1.5, 0); const shade = add(G, new THREE.CylinderGeometry(0.62, 0.62, 0.02, 24), '#141724', 0.13, 0, 0); shade.userData.detached = true; const eyes = [-1, 1].map((k) => { const e = ball(E, '#fff3c0', 0.14, 0, 0, k * 0.132); const q = ball(e, INK, 0.07, 0.09, 0.01, k * 0.02); return e; });
  for (let i = 0; i < 4; i++) { const y = 0.6 + i * 0.15, x = 0.29 - i * 0.055 - (i ? 0.03 : -0.06); rod(B, l, [x, y, -0.17], [x + 0.01, y + 0.05, 0.17], 0.028); }
  const arms = [-1, 1].map((k) => ({ k, h: grp(B) }));
  const pose = (u, pull, y, lean, land, squint) => { // pull: how far the laces are hauled up; y: height off the floor
    B.position.y = 0.09 + y; B.rotation.z = lean; B.scale.set(1 + 0.1 * land - 0.05 * pull, 1 - 0.16 * land + 0.07 * pull, 1 + 0.08 * land); shade.scale.set(1.15 - 0.5 * y, 1, 0.6 - 0.28 * y);
    for (const e of eyes) { e.scale.y = (1 - 0.25 * squint) * blink(u, 0.06, 0.9); e.position.y = -0.03 * (1 - e.scale.y); }
    for (const A of arms) { A.h.clear(); const up = 1.06 + 0.74 * pull + 0.03 * sin(u * TAU * 2 + A.k), k = A.k; // in the boot's own space, so both ends stay on it: out of the top eyelet, round the side under the eyes, gripping the collar
      tube(A.h, l, [[0.12, 1.02, k * 0.16], k > 0 ? [0.02, 1.04 + 0.1 * pull, 0.47] : [0.4, 1.04 + 0.2 * pull, -0.42], [k > 0 ? -0.4 - 0.08 * pull : 0.3, up, k * (0.46 + 0.08 * pull)], [-0.36, 1.23, k * 0.19]], 0.035); ball(A.h, '#fff0b0', 0.065, -0.36, 1.23, k * 0.19); }
  };
  return { G, B, E, pose, tick(u) { // it takes hold, heaves twice, rises, hangs there trembling, slips and lands with a bump
    const h1 = bump(0.1, 0.24, u), pull = max(0.45 * h1, S(0.26, 0.44, u) * (1 - S(0.7, 0.76, u))), hold = S(0.4, 0.46, u) * (1 - S(0.68, 0.72, u)), y = 0.07 * h1 + 0.6 * S(0.3, 0.46, u) * (1 - (u > 0.7 ? min(1, ((u - 0.7) / 0.07) ** 2) : 0)) + hold * 0.03 * sin(u * TAU * 5) + 0.1 * bump(0.775, 0.84, u);
    pose(u, pull, y, 0.14 * pull + hold * (0.05 * sin(u * TAU * 4) + 0.012 * sin(u * TAU * 34)), bump(0.755, 0.8, u) + 0.4 * bump(0.835, 0.89, u) + 0.35 * bump(0.24, 0.3, u) + 0.08 * bump(0.9, 0.99, u), max(h1, pull));
  } };
}
// ---- 4. lattice looper: a chain of atoms that keeps one length
const stretch = (o, a, b) => { const d = b.clone().sub(a); o.position.copy(a).addScaledVector(d, 0.5); o.scale.set(1, d.length(), 1); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
const stick = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function worm(G) {
  const n = 9, L = 1.2, P = '#4fc3a8', Q = '#8a7ae6', body = grp(G), bs = [], links = [];
  for (let i = 0; i < n; i++) bs.push(ball(body, i === n - 1 ? '#f0b35a' : i % 2 ? P : Q, i === n - 1 ? 0.22 : 0.16, 0, 0, 0)); for (let i = 1; i < n; i++) links.push(stick(body, '#c9cfe6', 0.06));
  const face = grp(body); for (const s of [-1, 1]) { ball(face, PALE, 0.075, 0.15, 0.07, s * 0.12); ball(face, INK, 0.045, 0.205, 0.075, s * 0.135); const h = [-0.02, 0.18, s * 0.08], t = [0.04, 0.38, s * 0.15]; rod(face, '#f0b35a', h, t, 0.024); ball(face, '#ffe2a8', 0.045, ...t); }
  // the two ends are `span` apart along x; the middle rises so that the body stays L long
  return { body, face, shape(tail, span, nod) {
    const len = (h) => { let d = 0, a = [0, 0]; for (let i = 1; i <= 60; i++) { const f = i / 60, q = [span * f, h * sin(Math.PI * f) ** 2]; d += Math.hypot(q[0] - a[0], q[1] - a[1]); a = q; } return d; };
    let lo = 0, hi = 2; for (let k = 0; k < 22; k++) { const h = (lo + hi) / 2; if (len(h) < L) lo = h; else hi = h; } const h = lo, tot = len(h), pts = [[0, 0]]; let d = 0, a = [0, 0], j = 1;
    for (let i = 1; i <= 240 && j < n; i++) { const f = i / 240, q = [span * f, h * sin(Math.PI * f) ** 2]; d += Math.hypot(q[0] - a[0], q[1] - a[1]); a = q; if (d >= (tot * j) / (n - 1) - 1e-4 || i === 240) { pts.push(q); j++; } } while (pts.length < n) pts.push([span, 0]);
    bs.forEach((b, i) => { b.position.set(tail + pts[i][0], pts[i][1] + (i === n - 1 ? 0.06 : 0), 0); if (i) stretch(links[i - 1], bs[i - 1].position, b.position); }); face.position.copy(bs[n - 1].position); face.rotation.z = nod; return h;
  } };
}
function looper() { // across the crystal in three looping steps, turn round, three steps back; the atoms under each hump rise to it
  const G = new THREE.Group(), N = grp(G), cols = 9, gx = 0.44, Z = [-0.44, 0, 0.44];
  const at = Array.from({ length: cols }, (_, i) => Z.map((z) => { const o = add(N, new THREE.OctahedronGeometry(0.14, 0), '#7f9cf0', (i - 4) * gx, 0, z); return o; }));
  const bonds = []; at.forEach((col, i) => col.forEach((o, j) => { for (const q of [at[i + 1]?.[j], col[j + 1]]) if (q) bonds.push([stick(N, '#56659c', 0.032), o, q]); }));
  const w = worm(G), L = 1.2, D = 0.64, span0 = 1.14, x0 = -0.96;
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = (u * 2) % 1, walk = min(3, v / 0.25), k = min(2, floor(walk)), f = walk - k, turn = S(0.77, 0.98, v), pull = S(0.04, 0.46, f), reach = S(0.54, 0.96, f);
    const tail = x0 - span0 / 2 + D * (k + pull), head = x0 + span0 / 2 + D * (k + reach), hump = w.shape(tail, head - tail, 0.5 * bump(0.45, 1, f) - 0.2 * bump(0, 0.45, f));
    const end = x0 + 3 * D; w.body.position.set(0, 0.3 + 0.1 * bump(0.77, 0.98, v), 0); w.body.rotation.y = 0;
    // the turn: it hops round about its own middle, then the way back is the way out seen from the other side
    const a = Math.PI * turn, mid = end + (walk >= 3 ? 0 : 0); if (walk >= 3) { w.body.position.x = mid - mid * cos(a); w.body.position.z = mid * sin(a); w.body.rotation.y = a; }
    if (half) { w.body.position.x *= -1; w.body.position.z *= -1; w.body.rotation.y += Math.PI; }
    const sgn = half ? -1 : 1, cx = sgn * (tail + head) / 2, lift = walk < 3 ? S(0.15, 0.55, hump) : 0;
    at.forEach((col, i) => col.forEach((o, j) => { const d = (o.position.x - cx) / 0.24, b = lift * Math.exp(-d * d); o.position.y = 0.27 * b * (j === 1 ? 1 : 0.7); o.scale.setScalar(1 + 0.3 * b); o.rotation.y = 0.6 * b; }));
    bonds.forEach(([r, a1, b1]) => stretch(r, a1.position, b1.position));
  } };
}
// ---- 5. gecko on a wall (the wall is the picture plane), head to the right
function gecko(kind) {
  const G = new THREE.Group(), a = '#3cc3cf', b = '#22808f', p = '#e04fa8', q = '#f6a6d6', card = kind === 'card';
  const wall = bx(G, '#262b3c', 3.3, 2.1, 0.08, 0, 0, -0.1); for (const [x, y, w, h] of [[-0.9, 0.82, 1.5, 0.05], [0.95, -0.66, 1.2, 0.05], [1.55, 0.2, 0.05, 1.5], [-1.5, 0.2, 0.05, 1.2]]) bx(G, '#4a4f78', w, h, 0.03, x, y, -0.05);
  // a cable duct along the bottom of the wall: what falls goes down behind its lip
  const duct = bx(G, '#4a4f78', 3.3, 0.6, 0.1, 0, -1.04, 0.42); bx(G, '#6a70a0', 3.3, 0.07, 0.14, 0, -0.74, 0.42); duct.userData.detached = true;
  const Y = 0.14, B = grp(G, 0.15, Y, 0.12); ball(B, a, 0.24, 0, 0, 0, 1.9, 0.95, 0.6); ball(B, a, 0.2, 0.4, 0, 0, 1.2, 0.9, 0.65); for (const [x, y] of [[-0.25, 0.08], [0, -0.07], [0.22, 0.09], [-0.1, 0.12]]) ball(B, p, 0.055, x, y, 0.125, 1, 1, 0.5);
  const H = grp(B, 0.68, 0, 0.02); ball(H, a, 0.2, 0, 0, 0, 1.35, 1, 0.65); ball(H, a, 0.12, 0.2, 0, 0, 1.2, 1, 0.7); for (const s of [-1, 1]) { ball(H, '#ffe07a', 0.085, 0.04, s * 0.14, 0.08); ball(H, INK, 0.045, 0.06, s * 0.15, 0.15, 0.6, 1.4, 1); }
  const legs = [[0.34, 1], [0.34, -1], [-0.3, 1], [-0.3, -1]].map(([x, s], i) => { const g = grp(B, x, s * 0.14, -0.02), f = x > 0 ? 1 : -1; rod(g, a, [0, 0, 0], [0.1 * f, s * 0.26, 0.02], 0.07); rod(g, b, [0.1 * f, s * 0.26, 0.02], [0.24 * f, s * 0.42, -0.02], 0.06, 0.045); for (let k = -1.5; k <= 1.5; k++) { const an = s * (0.9 + k * 0.5) * 1, ex = 0.24 * f + cos(an) * 0.17 * f, ey = s * 0.42 + sin(an) * 0.17; rod(g, b, [0.24 * f, s * 0.42, -0.02], [ex, ey, -0.02], 0.025); ball(g, q, 0.05, ex, ey, -0.02, 1, 1, 0.5); } return { g, s, ph: (i === 0 || i === 3) ? 0 : Math.PI }; });
  // the tail is a chain: each bead sits a fixed way from the last, so it bends and never comes apart
  const mk = (par) => { const T = grp(par), seg = []; if (card) { ball(T, a, 0.13, 0, 0, 0, 1.15, 1, 0.8); const c = grp(T, -0.06, 0, 0); bx(c, '#2f7d5a', 0.62, 0.42, 0.07, -0.42, 0, 0); bx(c, '#1c2030', 0.2, 0.2, 0.05, -0.36, 0.03, 0.05); for (let i = 0; i < 5; i++) bx(c, '#f0c75a', 0.13, 0.05, 0.09, -0.06, -0.16 + i * 0.08, 0); bx(c, '#c9cfd8', 0.05, 0.5, 0.1, -0.74, 0, 0); } else for (let i = 0; i < 9; i++) seg.push(ball(T, i % 2 ? p : a, 0.14 - i * 0.0105, 0, 0, 0, 1.15, 1, 0.8));
    return { T, bend(amp, ph) { if (card) { T.rotation.z = amp * 0.12 * sin(ph); return; } let x = 0, y = 0, an = 0; seg.forEach((q, i) => { q.position.set(x, y, 0); an = amp * (0.25 + i * 0.12) * sin(ph - i * 0.55); x -= 0.1 * cos(an); y -= 0.1 * sin(an); }); } }; };
  const old = mk(G), stub = mk(B), hey = bang(G, 0.62, 0.36 + Y, 0.2), eyesG = H.children.filter((o) => ['ffe07a', '0b0c12'].includes(o.material?.color.getHexString())); old.T.userData.detached = true;
  // the card-edge gecko's cause: a grabber that reaches up out of the duct, takes the card and pulls it out
  const arm = grp(G); if (card) { arm.userData.detached = true; const grey = '#c9cfd8', red = '#e0604f'; const post = bx(arm, grey, 0.12, 1, 0.08, 0, 0, 0); arm.userData.post = post; bx(arm, red, 0.44, 0.12, 0.3, 0, -0.3, 0); for (const x of [-0.17, 0.17]) { bx(arm, red, 0.09, 0.52, 0.06, x, -0.05, 0.11); bx(arm, red, 0.16, 0.09, 0.06, x * 0.72, 0.23, 0.11); } bx(arm, red, 0.2, 0.3, 0.06, 0, -0.1, -0.09); }
  return { G, tick(u) { // it looks about; a fright: the tail comes off and the gecko bolts; the tail drops away; a new one grows; it creeps back
    const X0 = -0.12, bolt = pop(0.27, 0.37, u), back = S(0.88, 0.99, u), x = X0 + 0.66 * bolt * (1 - back), v = S(0.26, 0.29, u) * (1 - S(0.34, 0.4, u)) + S(0.88, 0.91, u) * (1 - S(0.96, 0.99, u)), ph = x * 26, sway = u * TAU * 3, off = u >= 0.27, strain = bump(0.57, 0.68, u);
    B.position.set(x, Y, 0.12); B.rotation.z = 0.05 * sin(ph / 2) * v + 0.02 * strain * sin(u * TAU * 30); B.scale.set(1 + 0.08 * v - 0.1 * strain, 1 + 0.12 * strain, 1); H.rotation.z = 0.35 * bump(0.03, 0.13, u) - 0.3 * bump(0.13, 0.24, u) + 0.4 * bump(0.68, 0.8, u); hey(pop(0.25, 0.29, u) * (1 - S(0.37, 0.41, u)));
    legs.forEach((l) => { l.g.rotation.z = 0.3 * sin(ph + l.ph); }); for (const e of eyesG) e.scale.y = (e.material.color.getHexString() === 'ffe07a' ? 1 : 1.4) * blink(u, 0.16, 0.8) * (1 + 0.25 * bump(0.23, 0.4, u));
    const root = -0.44, at = X0 + root - 0.1 * S(0.27, 0.31, u), down = card ? S(0.42, 0.56, u) : min(1, max(0, (u - 0.44) / 0.14)) ** 2, wild = S(0.27, 0.31, u) * (1 - S(0.42, 0.52, u));
    old.T.visible = u < 0.59; arm.visible = u > 0.1 && u < 0.6; old.T.position.set((u < 0.27 ? x + root : at), Y - 1.14 * down, 0.12); old.bend(0.42 * (1 - 0.8 * S(0.44, 0.54, u)) + 0.75 * wild, sway + 55 * max(0, min(u, 0.58) - 0.27)); if (!card) old.T.rotation.z = 0.08 * down;
    if (card) arm.position.set(X0 + root - 0.52 - 0.1 * S(0.27, 0.31, u), lerp(-1.0, Y - 0.02, S(0.12, 0.25, u)) - 1.12 * down, 0.12);
    if (card) { const len = max(0.02, arm.position.y + 0.8), post = arm.userData.post; post.scale.y = len; post.position.y = -0.3 - len / 2; }
    const grow = S(0.6, 0.86, u); stub.T.visible = off && grow > 0.01; stub.T.position.set(root, 0, 0); stub.T.scale.setScalar(max(1e-3, grow)); stub.bend(0.42, sway);
    if (u < 0.27) stub.T.visible = false;
  } };
}
// ---- the other forms: no creature is the same in two layers
function rabbitQueue() { // three in a line and three mats: only the lit mat's rabbit may hop, and the others watch it
  const G = new THREE.Group(), N = [-1.3, 0, 1.3].map((x) => { const b = bunny(); G.add(b.G); b.x = x; const mat = grp(G, x, 0, 0); mat.userData.detached = true; const c = [new THREE.MeshBasicMaterial(), new THREE.MeshBasicMaterial()]; [[0.98, 0.03, 0.82], [0.8, 0.036, 0.65]].forEach((d, j) => { bx(mat, '#ffd23e', ...d, 0, -0.005, 0).material = c[j]; }); b.c = c; return b; });
  const dim = ['#3a4064', '#2b3050'].map((c) => new THREE.Color(c)), lit = ['#ffd23e', '#b98f24'].map((c) => new THREE.Color(c));
  return { G, tick(u) { const t = u * 3, turn = floor(t) % 3, f = t % 1;
    N.forEach((b, i) => { const k = ((t - i + 3) % 3), on = k < 1, q = min(1, max(0, (k - 0.18) / 0.5)), h = on ? 4 * q * (1 - q) : 0, crouch = on ? bump(0.02, 0.22, k) + bump(0.64, 0.86, k) : 0, who = Math.sign(N[turn].x - b.x), glow = S(-0.12, 0.08, k > 2 ? k - 3 : k) * (1 - S(0.88, 1.08, k));
      b.c.forEach((m, j) => m.color.copy(dim[j]).lerp(lit[j], glow));
      b.G.position.set(b.x, 0.03 + h * 0.95, 0); b.G.scale.set(1 + crouch * 0.16 - 0.06 * h, 1 - crouch * 0.22 + 0.12 * h, 1 + crouch * 0.12); ears(b, on ? 0.7 * bump(0.24, 0.8, k) : 0, u, i); b.H.rotation.z = on ? 0.25 * h : 0.12 * bump(0.2, 0.62, f); b.H.rotation.y = who ? 0.5 * bump(0.08, 0.92, f) * (who < 0 ? 1.6 : 0.4) : 0; }); } };
}
function bootee() { // squat and wide: it strains and strains, manages one little hop, and flops back
  const b = boot(), G = new THREE.Group(), Q = grp(G); Q.add(b.G); Q.scale.set(1.12, 0.62, 1.3); b.G.traverse((o) => { const c = o.material?.color.getHexString(); if (c === '8c4a34') o.material = m('#4f7a5a'); else if (c === '5e2e24') o.material = m('#2f4d3a'); }); bx(b.B, '#2f4d3a', 0.42, 0.24, 0.5, 0.52, 0.18, 0); b.E.position.y = 1.56; b.E.scale.set(0.95, 1.45, 0.82);
  return { G, tick(u) { const strain = S(0.08, 0.34, u) * (1 - S(0.5, 0.56, u)), tremble = S(0.2, 0.42, u) * (1 - S(0.44, 0.48, u)), k = min(1, max(0, (u - 0.46) / 0.16)), k2 = min(1, max(0, (u - 0.655) / 0.08));
    b.pose(u, strain, 4 * k * (1 - k) * 0.62 + 4 * k2 * (1 - k2) * 0.1, tremble * 0.05 * sin(u * TAU * 26) - 0.22 * sin(TAU * k) * (k < 1 ? 1 : 0), 0.7 * bump(0.38, 0.48, u) + bump(0.61, 0.67, u) + 0.4 * bump(0.73, 0.82, u) + 0.12 * bump(0.84, 1, u), strain); } };
}
function looperClimb() { // no worm: a bend that travels up the crystal's own atoms. Each one swings out, wears the face for a moment, and goes back
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55;
  const rows = 10, gy = 0.25, X = [-0.78, -0.5, -0.22], amp = [0.1, 0.4, 1.0], blue = new THREE.Color('#7f9cf0'), stripe = ['#4fc3a8', '#8a7ae6'].map((c) => new THREE.Color(c)), amber = new THREE.Color('#f0b35a');
  const at = X.map((x, c) => Array.from({ length: rows }, (_, i) => { const o = ball(R, '#7f9cf0', c === 2 ? 0.12 : 0.09, x, 0.08 + i * gy, 0); o.material = o.material.clone(); return o; }));
  const bonds = []; at.forEach((col, c) => col.forEach((o, i) => { if (col[i + 1]) bonds.push([stick(R, '#56659c', c === 2 ? 0.05 : 0.03), o, col[i + 1]]); if (at[c + 1]) bonds.push([stick(R, '#56659c', 0.026), o, at[c + 1][i]]); }));
  const face = grp(R); ball(face, '#f0b35a', 0.23, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(face, 0.11, 0.06, s * 0.14); ball(e, PALE, 0.1, 0, 0, 0); ball(e, INK, 0.055, 0.07, 0.01, s * 0.03); return e; });
  const horns = [-1, 1].map((s) => { const h = grp(face, 0, 0.18, s * 0.08); rod(h, '#f0b35a', [0, 0, 0], [0.1, 0.24, s * 0.08], 0.026); ball(h, '#ffe2a8', 0.055, 0.1, 0.24, s * 0.08); return h; });
  return { G, tick(u) {
    const t = (u + 0.42) % 1, c = -0.35 + 2.95 * t, env = S(0, 0.09, t) * (1 - S(0.91, 1, t)), A = 1.15 * env;
    const w = (y) => { const d = (y - c) / 0.5; return Math.abs(d) < 1 ? cos(d * Math.PI / 2) ** 2 : 0; };
    at.forEach((col, k) => col.forEach((o, i) => { const y0 = 0.08 + i * gy, h = w(y0), pinch = -0.14 * sin(Math.PI * max(-1, min(1, (y0 - c) / 0.5))) * env;
      o.position.set(X[k] + A * amp[k] * h, max(0.08, y0 + (k === 2 ? pinch : pinch * 0.4)), 0);
      if (k === 2) { o.material.color.copy(blue).lerp(stripe[i % 2], min(1, h * env * 2.4)).lerp(amber, S(0.75, 1, h) * env); o.scale.setScalar(1 + 0.45 * h * env); } }));
    bonds.forEach(([r, a, b]) => stretch(r, a.position, b.position));
    face.position.set(X[2] + A + 0.09 * env, max(0.2, c), 0.02); face.scale.setScalar(max(0.001, S(0, 0.11, t) * (1 - S(0.89, 1, t)))); face.rotation.z = 0.12 * sin(u * TAU * 3); face.rotation.y = -0.55;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.22, 0.7); }); horns.forEach((h, i) => { h.rotation.z = 0.22 * sin(u * TAU * 4 + i); });
  } };
}
function geckoWire() { // an emulated device: only the outline of one
  const g = gecko(), line = new THREE.LineBasicMaterial({ color: '#6fe08f' }), swap = []; g.G.traverse((o) => { if (o.isMesh) swap.push(o); });
  for (const o of swap) { if (o.material.color.getHexString() === 'ffd23e') continue; if (o.position.z === 0.42) { o.material = m('#10201a'); o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 1), line)); continue; } const q = o.geometry.parameters, small = o.geometry.type === 'SphereGeometry' && q.radius < 0.07; if (o.position.z === -0.1 && o.geometry.type === 'BoxGeometry') { o.material = m('#10201a'); continue; } if (small) { o.material = new THREE.MeshBasicMaterial({ visible: false }); continue; } const geo = o.geometry.type === 'SphereGeometry' ? new THREE.SphereGeometry(q.radius, 6, 4) : o.geometry; const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), line); o.material = new THREE.MeshBasicMaterial({ visible: false }); o.add(e); }
  return g;
}
// ---- hermit crab: the two homes redrawn so that the home itself does the story
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return lerp(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const link = (o, a, b) => stretch(o, new THREE.Vector3(...a), new THREE.Vector3(...b));
const own = (o) => { o.material = o.material.clone(); return o; };
const slab = (p, c) => bx(p, c, 1, 1, 1, 0, 0, 0);
const fit = (o, x0, x1, y0, y1, z0, z1) => { o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.scale.set(x1 - x0, y1 - y0, z1 - z0); };
function frontCrab(R, k) { const C = grp(R); C.rotation.y = -Math.PI / 2; C.scale.setScalar(k); const me = crabW(C); me.claws.forEach(({ g }) => { g.visible = false; }); return { C, me }; }
// a thick pink arm with an elbow, from shoulder to hand
function arm(R) { const a = stick(R, '#8e3a60', 0.085), b = stick(R, '#c4567c', 0.07), e = ball(R, '#c4567c', 0.095, 0, 0, 0), s = ball(R, '#8e3a60', 0.095, 0, 0, 0);
  return (from, to, bow) => { const m_ = from.map((v, i) => (v + to[i]) / 2 + bow[i]); link(a, from, m_); link(b, m_, to); e.position.set(...m_); s.position.set(...from); }; }
function windowCrab() {
  const { G, R } = stage(), AX = -1.45, blue = '#4a78c8', navy = '#2f5597';
  const W = grp(R), back = slab(W, '#e4eaf6'), sill = slab(W, blue), left = slab(W, blue), right = slab(W, blue), bar = slab(W, navy), lines = [0, 1].map(() => slab(W, '#8fa3cc'));
  const dots = ['#e0604f', '#e6b84a', '#6cc06a'].map((c) => ball(W, c, 0.055, 0, 0, 0));
  const { C, me } = frontCrab(R, 1.12);
  // the big claw: the two-headed arrow that drags a window's corner
  const big = arm(R), grip = grp(R); { const c = '#ffe9a8'; rod(grip, c, [-0.14, -0.14, 0], [0.14, 0.14, 0], 0.075); for (const k of [-1, 1]) { const h = add(grip, new THREE.ConeGeometry(0.2, 0.24, 4), c, k * 0.21, k * 0.21, 0); h.rotation.z = (k > 0 ? -1 : 3) * Math.PI / 4; h.scale.z = 0.6; } ball(grip, '#c4567c', 0.11, 0, 0, 0.03); }
  // the small claw: a close button that opens and snaps
  const small = arm(R), btn = grp(R), jaws = [1, -1].map((k) => { const h = grp(btn, -0.23, 0, 0), j = grp(h, 0.23, 0, 0); bx(j, '#e8434f', 0.46, 0.22, 0.2, 0, k * 0.11, 0); for (const s of [-1, 1]) rod(j, '#ffffff', [0, k * 0.012, 0.115], [s * 0.13, k * 0.15, 0.115], 0.036); return h; });
  const ptr = loose0(grp(R)); { const s = new THREE.Shape(); [[0, 0], [0, -0.5], [0.12, -0.38], [0.2, -0.56], [0.3, -0.51], [0.22, -0.34], [0.37, -0.33]].forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); add(ptr, new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }), '#ffffff'); }
  const hey = bang(R, 0.3, 1.45, 0.8);
  return { G, tick(u) {
    const k = kf(u, [[0, 0], [0.11, 0], [0.16, -0.05], [0.31, 1.04], [0.35, 1], [0.88, 1], [0.985, 0]]), w = lerp(0.72, 1.68, k), h = lerp(0.62, 1.58, k), x1 = AX + w, pull = bump(0.11, 0.31, u) + bump(0.88, 0.985, u);
    const thud = bump(0.63, 0.69, u);
    fit(back, AX, x1, 0, h, -0.6, -0.55); fit(sill, AX, x1, 0, 0.09, -0.55, 0.22); fit(left, AX, AX + 0.09, 0.09, h - 0.2, -0.55, 0.22); fit(right, x1 - 0.09, x1, 0.09, h - 0.2, -0.55, 0.22); fit(bar, AX, x1, h - 0.2, h, -0.55, 0.22);
    lines.forEach((o, i) => fit(o, AX + 0.18, AX + 0.18 + (w - 0.36) * (i ? 0.6 : 0.9), h - 0.36 - i * 0.17, h - 0.29 - i * 0.17, -0.55, -0.52));
    dots.forEach((d, i) => d.position.set(AX + 0.12 + i * 0.13, h - 0.1, 0.23));
    W.scale.y = 1 - 0.04 * thud;
    const fright = S(0.45, 0.48, u) * (1 - S(0.72, 0.78, u)), inside = S(0.57, 0.65, u) * (1 - S(0.74, 0.8, u));
    const x = kf(u, [[0, 0.72], [0.48, 0.72], [0.52, 0.86], [0.61, -0.62], [0.77, -0.62], [0.86, 0.72]]), z = 0.82 - 0.98 * inside, walk = bump(0.52, 0.63, u) + bump(0.76, 0.87, u);
    const y = 0.09 * inside + 0.05 * walk * Math.abs(sin(u * TAU * 18)) + 0.08 * bump(0.45, 0.5, u);
    C.position.set(x, y, z); C.rotation.z = -0.05 * pull; me.pose(u, 0, fright * (1 - inside), 0, -0.3 * bump(0.02, 0.1, u) + 0.35 * bump(0.34, 0.43, u) + 0.25 * sin(u * TAU * 10) * bump(0.66, 0.76, u));
    // big claw: on the corner while dragging, tucked against its side otherwise
    const hold = 1 - S(0.36, 0.43, u) + S(0.82, 0.88, u), corner = [x1, h, 0.34], rest = [x - 0.46 + 0.1 * inside, y + 0.42, z + 0.34];
    const hand = rest.map((v, i) => lerp(v, corner[i], hold)); hand[1] += 0.25 * sin(Math.PI * hold);
    big([x - 0.24, y + 0.3, z + 0.1], hand, [0, 0.16, 0.12]); grip.position.set(hand[0], hand[1], hand[2] + 0.02); grip.scale.setScalar(1 - 0.12 * inside);
    // small claw: up and snapping when the pointer comes
    const up = S(0.43, 0.47, u) * (1 - S(0.53, 0.57, u)), snap = up * max(0, sin((u - 0.43) * TAU * 17)), idle = 0.2 + 0.15 * sin(u * TAU * 6);
    const sh = [x + 0.24, y + 0.3, z + 0.1], to = [x + 0.48 - 0.1 * inside + 0.08 * up, y + 0.42 + 0.5 * up, z + 0.34];
    small(sh, to, [0.12, 0.05, 0.1]); btn.position.set(...to); btn.position.z += 0.03; btn.scale.setScalar(1 - 0.12 * inside + 0.08 * up);
    jaws.forEach((j, i) => { j.rotation.z = (i ? -1 : 1) * (0.6 * up * (1 - snap) + 0.06 * idle * (1 - up)); });
    const come = S(0.38, 0.46, u), flee = S(0.56, 0.68, u), bite = bump(0.5, 0.56, u);
    ptr.position.set(1.08 - 0.06 * come + 0.1 * flee + 0.1 * bite, 2.02 - 0.6 * come + 0.6 * flee + 0.12 * bite, 1.0); ptr.rotation.z = 0.25 * sin(u * TAU * 14) * bite; ptr.scale.setScalar(max(0.001, S(0.37, 0.41, u) * (1 - S(0.62, 0.68, u))));
    hey(pop(0.45, 0.5, u) * (1 - S(0.56, 0.6, u)));
  } };
}
function containerCrab() {
  const { G, R } = stage(), green = '#3f8a5c', deep = '#2d6a45', steel = '#9fada6', x0 = -1.5, x1 = 0.5, zb = -0.78, zf = 0.08, H = 1.62;
  // the container, open along its whole side, its door let down as a ramp
  bx(R, green, x1 - x0, 0.12, zf - zb, (x0 + x1) / 2, H - 0.06, (zf + zb) / 2); bx(R, green, x1 - x0, 0.09, zf - zb, (x0 + x1) / 2, 0.045, (zf + zb) / 2);
  for (const x of [x0 + 0.05, x1 - 0.05]) bx(R, green, 0.1, H, zf - zb, x, H / 2, (zf + zb) / 2);
  for (const x of [x0 + 0.05, x1 - 0.05]) bx(R, steel, 0.13, H + 0.02, 0.09, x, H / 2, zf); for (const y of [0.04, H - 0.04]) bx(R, steel, x1 - x0, 0.09, 0.09, (x0 + x1) / 2, y, zf);
  for (let i = 0; i < 12; i++) bx(R, deep, 0.07, 0.04, zf - zb, x0 + 0.15 + i * 0.155, H + 0.01, (zf + zb) / 2);
  const ramp = bx(R, steel, x1 - x0, 0.05, 0.42, (x0 + x1) / 2, 0.04, zf + 0.22); ramp.rotation.x = 0.17;
  // inside: its own street
  const sky = own(bx(R, '#8fd0f5', x1 - x0 - 0.2, H - 0.2, 0.04, (x0 + x1) / 2, H / 2, zb + 0.02));
  const sun = ball(R, '#ffe27a', 0.14, -0.55, 1.28, zb + 0.07, 1, 1, 0.3); for (const [dx, r] of [[0, 0.1], [0.12, 0.075], [-0.12, 0.07]]) ball(R, '#ffffff', r, -0.05 + dx, 1.3, zb + 0.07, 1, 0.8, 0.3);
  bx(R, '#4a5070', x1 - x0 - 0.2, 0.02, 0.7, (x0 + x1) / 2, 0.1, -0.33); for (let i = 0; i < 5; i++) bx(R, '#ffd23e', 0.18, 0.012, 0.07, x0 + 0.3 + i * 0.38, 0.116, -0.2);
  const T = grp(R, -1.13, 0.09, -0.6); bx(T, '#efe3c2', 0.42, 1.15, 0.2, 0, 0.575, 0); bx(T, '#c4567c', 0.52, 0.1, 0.26, 0, 1.19, 0);
  rod(T, INK, [0.02, 0.56, 0.115], [0.02, 1.05, 0.115], 0.045); rod(T, INK, [0.02, 1.05, 0.115], [-0.11, 0.92, 0.115], 0.038); rod(T, INK, [-0.09, 0.56, 0.115], [0.13, 0.56, 0.115], 0.038);
  const wins = [-1, 1].map((k) => own(bx(T, '#4a5070', 0.11, 0.14, 0.02, k * 0.1, 0.28, 0.105)));
  const post = grp(R, 0.28, 0.09, -0.64); rod(post, '#2b3044', [0, 0, 0], [0, 1.02, 0], 0.035); rod(post, '#2b3044', [0, 1.02, 0], [-0.2, 1.06, 0.06], 0.03); const lamp = own(ball(post, '#8b917c', 0.11, -0.22, 0.98, 0.07));
  const glow = grp(post, -0.22, 0.98, 0.07); for (let i = 0; i < 6; i++) { const a = -0.15 - i * (Math.PI - 0.3) / 5; rod(glow, '#fff3a8', [cos(a) * 0.16, sin(a) * 0.16, 0], [cos(a) * 0.27, sin(a) * 0.27, 0], 0.022); }
  const { C, me } = frontCrab(R, 0.92);
  const claws = [-1, 1].map((k) => ({ k, set: arm(R), hand: grp(R) })); claws.forEach(({ hand, k }) => { const r = k < 0 ? 0.19 : 0.13; ball(hand, '#f29bb0', r, 0, 0, 0, 0.8, 1, 0.8); for (const s of [-1, 1]) tube(hand, '#f29bb0', [[0, r * 0.4, 0], [s * r * 0.8, r * 1.2, 0], [s * r * 0.25, r * 1.85, 0]], r * 0.28); });
  const hey = bang(R, 1.05, 1.25, 0.75), col = (o, a, b, t) => o.material.color.set(a).lerp(new THREE.Color(b), t);
  return { G, tick(u) {
    const fright = S(0.12, 0.16, u) * (1 - S(0.3, 0.36, u)), inx = S(0.17, 0.33, u) * (1 - S(0.78, 0.94, u)), home = S(0.33, 0.4, u) * (1 - S(0.74, 0.8, u));
    const x = kf(u, [[0, 1.02], [0.17, 1.02], [0.33, -0.17], [0.44, -0.17], [0.56, -0.3], [0.68, -0.3], [0.77, -0.17], [0.8, -0.17], [0.93, 1.02]]), z = lerp(0.68, -0.27, S(0, 1, inx));
    const walking = bump(0.17, 0.34, u) + bump(0.44, 0.57, u) + bump(0.67, 0.78, u) + bump(0.79, 0.95, u);
    const y = 0.11 * S(0.2, 0.75, inx) + 0.04 * walking * Math.abs(sin(u * TAU * 22));
    C.position.set(x, y, z); me.pose(u, 0.15 * bump(0.2, 0.34, u), fright, 0, -0.5 * bump(0.55, 0.69, u) + 0.2 * bump(0.01, 0.1, u));
    const cheer = bump(0.56, 0.7, u);
    claws.forEach(({ k, set, hand }) => { const to = [x + k * (0.42 - 0.04 * home), y + 0.32 + 0.1 * fright + (k < 0 ? 0.38 * cheer : 0) + 0.015 * sin(u * TAU * 6 + k), z + 0.22]; set([x + k * 0.18, y + 0.26, z + 0.08], to, [k * 0.08, -0.04, 0.08]); hand.position.set(...to); hand.rotation.z = -k * 0.2 + (k < 0 ? 0.3 * sin(u * TAU * 24) * cheer : 0); });
    col(lamp, '#8b917c', '#fff3a8', home); glow.scale.setScalar(max(0.001, home * (1 + 0.1 * sin(u * TAU * 20)))); wins.forEach((o, i) => col(o, '#4a5070', '#ffd23e', S(0.38 + i * 0.03, 0.43 + i * 0.03, u) * (1 - S(0.74, 0.8, u))));
    sun.position.x = -0.55 + 0.1 * sin(u * TAU); col(sky, '#8fd0f5', '#f7b98a', home);
    hey(pop(0.11, 0.16, u) * (1 - S(0.22, 0.26, u)));
  } };
}
// ---- hot-plug gecko: a part, not a reptile. Its tail is a drive sled that clicks out, and a fresh one slides out of its rump
function geckoPlug() {
  const G = new THREE.Group(), a = '#3cc3cf', b = '#22808f', p = '#e04fa8', q = '#f6a6d6', own_ = (o) => { o.material = o.material.clone(); return o; };
  bx(G, '#262b3c', 3.4, 2.3, 0.08, 0, 0, -0.14); for (const [x, y, w, h] of [[-0.9, 0.9, 1.5, 0.05], [0.95, -0.66, 1.2, 0.05], [1.65, 0.2, 0.05, 1.5]]) bx(G, '#4a4f78', w, h, 0.03, x, y, -0.09);
  const duct = bx(G, '#4a4f78', 3.4, 0.6, 0.1, 0, -1.14, 0.42); bx(G, '#6a70a0', 3.4, 0.07, 0.14, 0, -0.84, 0.42); duct.userData.detached = true;
  const B = grp(G, 0.45, 0.1, 0.1);
  // the body: a square housing with a slot in its rump
  bx(B, a, 0.74, 0.66, 0.26, 0, 0, 0); for (const x of [-0.3, 0.3]) bx(B, b, 0.08, 0.7, 0.28, x, 0, 0);
  bx(B, INK, 0.07, 0.56, 0.2, -0.37, 0, 0.05); for (const y of [-0.32, 0.32]) bx(B, q, 0.14, 0.09, 0.3, -0.38, y, 0.01);
  for (const [x, y] of [[-0.1, 0.12], [0.1, -0.1], [0.12, 0.16]]) ball(B, p, 0.06, x, y, 0.135, 1, 1, 0.4);
  const H = grp(B, 0.55, 0, 0.02); ball(H, a, 0.3, 0, 0, 0, 1.2, 1.05, 0.6); ball(H, a, 0.17, 0.27, 0, 0, 1.2, 1, 0.65);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.02, s * 0.23, 0.14); ball(e, '#ffe07a', 0.13, 0, 0, 0, 1, 1, 0.7); ball(e, INK, 0.065, 0, 0, 0.085, 0.65, 1.35, 0.6); return e; });
  // legs end in suction plugs
  const legs = [[0.28, 1], [0.28, -1], [-0.22, 1], [-0.22, -1]].map(([x, s], i) => { const g = grp(B, x, s * 0.3, -0.04), f = x > 0 ? 1 : -1; rod(g, a, [0, 0, 0], [0.18 * f, s * 0.24, 0], 0.09); ball(g, b, 0.09, 0.18 * f, s * 0.24, 0); rod(g, b, [0.18 * f, s * 0.24, 0], [0.22 * f, s * 0.46, -0.01], 0.07);
    const foot = grp(g, 0.22 * f, s * 0.46, -0.02), cup = add(foot, new THREE.CylinderGeometry(0.17, 0.17, 0.07, 18), p); cup.rotation.x = Math.PI / 2; const lip = add(foot, new THREE.TorusGeometry(0.17, 0.035, 8, 18), q, 0, 0, 0.035); ball(foot, q, 0.06, 0, 0, 0.05, 1, 1, 0.7); return { g, s, i }; });
  // a sled: metal caddy, rows of vent holes, a status lamp and a latch handle. Its inner end is at x 0
  const sled = (par) => { const g = grp(par); bx(g, '#c9cfd8', 0.96, 0.5, 0.18, -0.48, 0, 0); bx(g, '#8d97b4', 0.11, 0.56, 0.22, -0.95, 0, 0); for (let i = 0; i < 4; i++) for (const y of [-0.12, 0.02]) bx(g, '#3b3f4c', 0.07, 0.08, 0.02, -0.72 + i * 0.13, y, 0.095);
    const lamp = own_(ball(g, '#6cf06a', 0.085, -0.18, 0.12, 0.1, 1, 1, 0.6)); const latch = grp(g, -0.96, 0.25, 0.14); bx(latch, p, 0.1, 0.46, 0.08, -0.01, -0.22, 0); ball(latch, q, 0.075, -0.01, -0.42, 0.02); ball(latch, INK, 0.035, 0, 0, 0.045);
    return { g, lamp, latch }; };
  const old = sled(G), fresh = sled(B); old.g.userData.detached = true;
  const click = grp(G); click.userData.detached = true; for (let i = 0; i < 6; i++) { const an = 0.5 + i * TAU / 6; rod(click, '#ffd23e', [cos(an) * 0.13, sin(an) * 0.13, 0], [cos(an) * 0.27, sin(an) * 0.27, 0], 0.025); }
  const red = new THREE.Color('#ff3b4e'), green = new THREE.Color('#6cf06a'), off = new THREE.Color('#3b3f4c');
  return { G, tick(u) {
    const bad = S(0.1, 0.16, u), open = S(0.27, 0.32, u), out = S(0.33, 0.46, u), drop = max(0, (u - 0.47) / 0.15), grow = S(0.56, 0.72, u), shut = S(0.73, 0.78, u), happy = bump(0.8, 0.97, u);
    const X = 0.45 - 0.35, gone = u >= 0.66;
    B.position.set(0.45 + 0.05 * bump(0.3, 0.4, u) - 0.06 * bump(0.68, 0.74, u) + 0.03 * sin(u * TAU * 16) * happy, 0.1 + 0.01 * sin(u * TAU * 5), 0.1); B.scale.set(1 + 0.05 * bump(0.55, 0.64, u), 1 + 0.07 * bump(0.55, 0.64, u), 1);
    // it looks back at its own tail when the lamp turns red, and again to admire the new one
    H.rotation.z = 0.55 * (S(0.14, 0.2, u) - S(0.3, 0.36, u)) * sin(u * TAU * 6) * 0.5 + 0.12 * sin(u * TAU * 2); eyes.forEach((e) => { e.children[1].position.x = -0.06 * (S(0.13, 0.18, u) - S(0.42, 0.48, u)) - 0.06 * bump(0.76, 0.86, u); e.scale.y = blink(u, 0.07, 0.62, 0.9) * (1 + 0.15 * bump(0.14, 0.34, u)); });
    legs.forEach(({ g, s, i }) => { g.rotation.z = 0.09 * sin(u * TAU * 3 + (i === 0 || i === 3 ? 0 : Math.PI)) + 0.18 * sin(u * TAU * 12 + i * 2) * happy; });
    if (!gone) { old.g.visible = true; old.g.position.set(X - 0.42 * out, 0.1 - 1.25 * min(1, drop * drop), 0.15); old.g.rotation.z = -0.12 * drop; old.latch.rotation.z = -1.25 * open; } else old.g.visible = false;
    old.lamp.material.color.copy(green).lerp(red, bad).lerp(off, bad * max(0, sin(u * TAU * 22)) * (1 - out));
    fresh.g.position.set(-0.35, 0, 0.05); fresh.g.scale.set(max(0.001, grow), grow > 0.01 ? 1 : 0.001, grow > 0.01 ? 1 : 0.001); fresh.g.visible = u > 0.56;
    fresh.latch.rotation.z = -1.25 * (1 - shut); fresh.lamp.material.color.copy(off).lerp(green, shut);
    // the latch clicks: a spark at its hinge, going out and coming in
    const c1 = bump(0.27, 0.35, u), c2 = bump(0.74, 0.82, u); click.scale.setScalar(max(0.001, c1 + c2)); click.position.set(B.position.x - 1.31, B.position.y + 0.25, 0.4);
    // at the end of the loop the new sled is where the old one was at the start

  } };
}
for (const k of Object.keys(HOMES)) sketch('hermit-' + k, () => hermit(k), 1.18, 0.68, 0, 7);
sketch('hermit-window', windowCrab, 1.4, 0.98, 0, 8); sketch('hermit-container', containerCrab, 1.32, 0.86, 0, 8);
sketch('rabbit', rabbit, 1.46, 0.95, 1, 7); sketch('rabbit-queue', rabbitQueue, 1.9, 0.95, 0, 5); sketch('boot', boot, 1.7, 1.2, 0, 6); sketch('boot-small', bootee, 1.25, 0.72, 0, 5);
sketch('looper', looper, 1.75, 0.4, 0, 4); sketch('looper-climb', looperClimb, 1.56, 1.28, 0, 4); sketch('gecko', geckoPlug, 1.64, 0, 1, 7); sketch('gecko-card', () => gecko('card'), 1.54, 0, 1, 7); sketch('gecko-wire', geckoWire, 1.54, 0, 1, 7);

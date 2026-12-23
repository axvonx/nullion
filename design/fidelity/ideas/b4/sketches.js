// Set b4: thirteen abstract critters for memory management, the block layer, the scheduler and interrupts.
// Each is built in "stage space": Root turns so that x runs across the picture and +z comes toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
/** keyframes [[u, value], ...], eased from each to the next */
const key = (u, K) => { if (u <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (u <= K[i][0]) return L(K[i - 1][1], K[i][1], S(K[i - 1][0], K[i][0], u)); return K[K.length - 1][1]; };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const hop = (u, a, b) => sin(Math.PI * min(1, max(0, (u - a) / (b - a))));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends can be moved every picture */
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
/** grow or shrink a part; it is gone only once too small to see */
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.012; };
const free = (o) => { o.userData.detached = true; return o; };
/** a foot's place under its hip after the body has gone d: it stands still while it carries weight */
const tread = (d, stride, phase, duty = 0.6) => { const c = d / stride + phase, f = c - floor(c); if (f < duty) return { x: stride * (duty / 2 - f), y: 0 }; const k = (f - duty) / (1 - duty); return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(Math.PI * k) ** 2 }; };

/** a two-blade rotor on a short mast: what holds a small caller up */
const rotor = (p, y) => { rod(p, '#e8eef8', [0, y, 0], [0, y + 0.1, 0], 0.02); const g = grp(p, 0, y + 0.11, 0); bx(g, '#e8eef8', 0.36, 0.025, 0.06, 0, 0, 0); ball(g, '#e8eef8', 0.035, 0, 0, 0); return g; };

// ==== memory management ====

// The loose floor: sixteen little tiles that fit themselves into one slab with one lamp.
function tiles() {
  const { G, R } = stage(0.55, -0.1), T = 0.34, N = 16;
  const list = [];
  const jit = [0.06, -0.09, 0.02, 0.1, -0.05, 0.08, -0.1, 0.03, 0.09, -0.02, 0.05, -0.08, -0.04, 0.07, -0.06, 0.04];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const i = r * 4 + c, o = free(grp(R));
    const face = bx(o, '#f3e3b5', T, T, 0.12, 0, 0, 0);
    const trim = bx(o, '#c99a55', T * 0.72, T * 0.72, 0.02, 0, 0, 0.061);
    const inner = bx(o, '#f3e3b5', T * 0.62, T * 0.62, 0.03, 0, 0, 0.062);
    const lamp = free(ball(R, '#46e6d0', 0.062, 0, 0, 0));
    const feet = [-1, 1].map((k) => ({ leg: rod(o, '#8a5a2a', [k * 0.09, -T / 2 + 0.02, 0], [k * 0.1, -T / 2 - 0.09, 0.02], 0.028), foot: ball(o, '#8a5a2a', 0.05, k * 0.11, -T / 2 - 0.09, 0.04, 1.2, 0.7, 1.3) }));
    // rabble: two loose ranks on the floor; the bottom row of the slab starts nearest the eye
    const home = [(c - 1.5) * 0.72 + (r % 2 ? 0.3 : -0.12) + jit[i] * 0.6, T / 2 + 0.13, 0.85 - r * 0.5 + jit[(i + 5) % 16]];
    const slot = [(c - 1.5) * T, T / 2 + 0.16 + r * T, 0];
    list.push({ o, face, trim, inner, lamp, feet, home, slot, r, c, i });
  }
  const big = free(ball(R, '#46e6d0', 0.27, 0, 0, 0)), glint = free(ball(R, '#ffffff', 0.075, 0, 0, 0)), dark = free(ball(R, '#0b3b45', 0.12, 0, 0, 0));
  const post = free(grp(R)); rod(post, '#5a6480', [1.66, 0, -0.1], [1.66, 1.8, -0.1], 0.05); ball(post, '#5a6480', 0.09, 1.66, 1.8, -0.1); ball(post, '#5a6480', 0.14, 1.66, 0.03, -0.1, 1.4, 0.4, 1.4);
  const poke = free(link(R, '#b9c0cd', 0.045)), tip = free(ball(R, '#e0483c', 0.11, 0, 0, 0));
  const cy = 0.16 + 2 * T;
  return { G, tick(u) {
    const merge = env(u, 0.47, 0.54, 0.7, 0.75), flush = env(u, 0.42, 0.53, 0.69, 0.73);
    const tilt = 0.2 * env(u, 0.54, 0.59, 0.66, 0.7), look = sin(TAU * S(0.55, 0.69, u)) * 0.2;
    const pivot = [-2 * T, 0.16];
    const turn = (x, y) => [pivot[0] + (x - pivot[0]) * cos(tilt) - (y - pivot[1]) * sin(tilt), pivot[1] + (x - pivot[0]) * sin(tilt) + (y - pivot[1]) * cos(tilt)];
    for (const t of list) {
      const hit = t.r === 3 && t.c === 3;
      const go = S(0.13 + t.r * 0.065 + t.c * 0.008, 0.25 + t.r * 0.065 + t.c * 0.008, u);
      const back = hit ? S(0.71, 0.84, u) : S(0.745 + (3 - t.r) * 0.03 + t.c * 0.006, 0.86 + (3 - t.r) * 0.03 + t.c * 0.006, u);
      const k = go * (1 - back);
      const [sx, sy] = turn(t.slot[0], t.slot[1]);
      // up and over: height leads on the way in, depth follows
      const x = L(t.home[0], sx, k), z = L(t.home[2], t.slot[2], k * k);
      let y = L(t.home[1], sy, 1 - (1 - k) * (1 - k)) + (go < 1 || back > 0 ? 0.28 * sin(Math.PI * k) : 0);
      const mill = (1 - env(u, 0.08, 0.14, 0.9, 0.95)) * max(0, sin(TAU * (u * 9 + t.i * 0.37))) * 0.08;
      y += mill;
      let px = x, py = y;
      if (hit) { const fly = bump(u, 0.705, 0.83); px += 0.55 * fly; py += 0.25 * fly; }
      t.o.position.set(px, py, z);
      const aim = (1 - k) * env(u, 0.05, 0.1, 0.2, 0.3);
      t.o.rotation.set(0, -x * 0.35 * aim, tilt * k + (hit ? -5 * 0 : 0) + (hit ? -1.4 * bump(u, 0.705, 0.83) : 0));
      const s = L(0.82, 1, flush * (hit ? 1 - S(0.69, 0.72, u) : 1));
      t.face.scale.set(s, s, 1);
      const seam = 1 - flush;
      t.trim.scale.set(s * max(0.01, seam), s * max(0.01, seam), 1); t.trim.visible = t.inner.visible = seam > 0.05; t.inner.scale.copy(t.trim.scale);
      for (const f of t.feet) { const fk = 1 - k * (t.r > 0 ? 1 : 0); f.leg.scale.setScalar(max(0.001, fk)); f.leg.position.y = -T / 2 - 0.035 * fk; f.foot.position.y = -T / 2 - 0.09 * fk + 0.02 * (1 - fk); size(f.foot, fk); f.leg.visible = fk > 0.02; }
      // the little lamps run together into the one big lamp
      const [mx, my] = turn(look, cy);
      const lk = merge * (hit ? 1 - S(0.69, 0.72, u) : 1);
      t.lamp.position.set(L(px - (px * 0.04) * aim, mx, lk), L(py + 0.02, my, lk), L(z + 0.1, 0.12, lk));
      size(t.lamp, 1 - S(0.7, 1, lk));
    }
    const [mx, my] = turn(look, cy);
    big.position.set(mx, my, 0.1); dark.position.set(mx + look * 0.45, my, 0.33); glint.position.set(mx - 0.09 + look * 0.3, my + 0.11, 0.39);
    const b = S(0.5, 0.56, u) * (1 - S(0.7, 0.76, u)); size(big, b); size(dark, b * (1 - 0.85 * bump(u, 0.6, 0.63))); size(glint, b);
    const draw = bump(u, 0.64, 0.7), strike = bump(u, 0.68, 0.75);
    const at = L3([1.36 + 0.12 * draw, 1.92 + 0.08 * draw, 0.03], [0.66, 0.16 + 3.5 * T + 0.06, 0.03], strike);
    tip.position.set(...at); place(poke, [1.66, 1.8, -0.1], at);
  } };
}
sketch('mm-tiles-kernel-mm', tiles, 1.44, 0.82, 0, 7.5);

// The squeeze-box: a walking flower press. Its two boards are its jaws and its wing nuts screw themselves down.
function press() {
  const { G, R } = stage(0.5, -0.22);
  const B = grp(R); // the whole press
  const WOOD = '#e2a654', EDGE = '#9c6428', STEEL = '#c8d2e0', NUT = '#35c4b0';
  const low = grp(B); bx(low, WOOD, 1.1, 0.14, 0.72, 0, 0, 0); bx(low, EDGE, 1.12, 0.04, 0.74, 0, -0.05, 0);
  const top = grp(B); bx(top, WOOD, 1.1, 0.14, 0.72, 0, 0, 0); bx(top, EDGE, 1.12, 0.04, 0.74, 0, 0.05, 0);
  const eye = grp(top, 0.5, 0.22, 0.14); rod(top, STEEL, [0.48, 0.05, 0.14], [0.5, 0.2, 0.14], 0.035); ball(eye, PALE, 0.15, 0, 0, 0); const pup = ball(eye, INK, 0.075, 0.11, 0, 0.06);
  const posts = [-0.26, 0.26].map((z) => { const post = link(B, STEEL, 0.045), n = grp(B); rod(n, NUT, [-0.16, 0, 0], [0.16, 0, 0], 0.045); ball(n, NUT, 0.075, -0.17, 0.02, 0); ball(n, NUT, 0.075, 0.17, 0.02, 0); ball(n, NUT, 0.085, 0, 0, 0); return { z, post, n }; });
  const legs = [[-0.34, 0.24, 0], [0.3, 0.24, 0.5], [-0.34, -0.24, 0.5], [0.3, -0.24, 0]].map(([x, z, ph]) => ({ x, z, ph, leg: link(R, EDGE, 0.06), foot: ball(R, EDGE, 0.095, 0, 0, 0, 1.3, 0.65, 1.1) }));
  // the shelf it feeds from, hinged so that it tips the page in
  const stand = free(grp(R)); rod(stand, '#7a8499', [1.42, 0, -0.05], [1.42, 0.44, -0.05], 0.05); ball(stand, '#7a8499', 0.11, 1.42, 0.02, -0.05, 1.4, 0.4, 1.4);
  const tray = free(grp(R, 1.45, 0.47, 0)); bx(tray, '#9aa6bd', 0.7, 0.05, 0.56, -0.33, 0, 0);
  const page = free(grp(R));
  const sheet = grp(page); bx(sheet, '#fff6dc', 0.56, 0.4, 0.46, 0, 0.2, 0); for (const y of [0.09, 0.2, 0.31]) bx(sheet, '#c8b98e', 0.565, 0.018, 0.465, 0, y, 0); bx(sheet, '#e8489a', 0.09, 0.405, 0.01, 0.12, 0.2, 0.236); bx(sheet, '#e8489a', 0.09, 0.012, 0.47, 0.12, 0.403, 0);
  return { G, tick(u) {
    const x = key(u, [[0, -0.2], [0.55, -0.2], [0.67, -0.55], [0.8, -0.2], [1, -0.2]]);
    const gap = key(u, [[0, 0.22], [0.08, 0.16], [0.18, 0.66], [0.32, 0.66], [0.36, 0.7], [0.5, 0.075], [0.54, 0.1], [0.8, 0.085], [0.83, 0.05], [0.89, 0.78], [0.93, 0.62], [1, 0.22]]);
    const breathe = 0.018 * sin(u * TAU * 7), shudder = 0.02 * sin(u * TAU * 40) * env(u, 0.38, 0.42, 0.5, 0.53);
    const walk = env(u, 0.55, 0.58, 0.77, 0.8);
    const rock = 0.07 * sin(u * TAU * 16) * walk;
    B.position.set(x, 0.4 + breathe * 0.6 + 0.03 * walk * Math.abs(sin(u * TAU * 16)), 0);
    B.rotation.z = rock - 0.06 * bump(u, 0.86, 0.97) + 0.05 * bump(u, 0.1, 0.2);
    low.position.set(0, 0, 0);
    const h = 0.14 + gap + max(0, breathe);
    top.position.set(shudder, h, 0); top.rotation.z = 0.05 * bump(u, 0.12, 0.3) - 0.03 * sin(u * TAU * 16) * walk;
    const tall = 0.98;
    posts.forEach((p) => { place(p.post, [-0.45, 0, p.z], [-0.45, max(h + 0.14, 0.34), p.z]); p.n.position.set(-0.45, h + 0.14, p.z); p.n.rotation.y = -TAU * 4 * S(0.36, 0.52, u) + TAU * 4 * S(0.82, 0.92, u) + p.z * 3; });
    pup.position.set(0.11, key(u, [[0, 0], [0.1, -0.05], [0.33, -0.06], [0.45, 0.05], [0.6, 0], [0.9, 0.04], [1, 0]]), 0.07);
    eye.scale.y = 1 - 0.85 * max(bump(u, 0.48, 0.56), bump(u, 0.02, 0.05));
    for (const l of legs) { const f = tread(x + 0.2, 0.35, l.ph), hip = [x + l.x, B.position.y - 0.04 + l.x * rock, l.z], foot = [x + l.x + f.x, 0.06 + 0.12 * f.y, l.z + Math.sign(l.z) * 0.04]; place(l.leg, hip, foot); l.foot.position.set(...foot); }
    tray.rotation.z = 0.3 * env(u, 0.17, 0.22, 0.3, 0.36) + 0.3 * env(u, 0.86, 0.9, 0.95, 0.99) * 0;
    // the page: on the shelf, slid into the mouth, carried, spat back to the shelf
    const inK = S(0.2, 0.33, u), outK = S(0.86, 0.98, u), in1 = inK * (1 - outK);
    const inside = [x + 0.06, B.position.y + 0.075, 0], shelf = [1.1, 0.5, 0];
    const p = L3(shelf, inside, in1); p[1] += 0.34 * sin(Math.PI * outK);
    page.position.set(...p); page.rotation.z = -0.12 * bump(u, 0.86, 0.98) + (in1 > 0.99 ? rock : 0);
    const flat = L(1, max(0.14, min(1, (gap - 0.0) / 0.4)), env(u, 0.34, 0.37, 0.86, 0.9));
    sheet.scale.set(1 + 0.1 * (1 - flat), flat, 1);
  } };
}
sketch('mm-squeeze-kernel-mm', press, 1.2, 0.72, 0, 7);

// The empty promise: a big proud cube of thin rods with nothing in it, until something lands in one compartment.
function wire() {
  const { G, R } = stage(0.3, -0.18);
  const C = grp(R, 0, 0, 0), c = 0.44, W = 3 * c, D = 0.4, y0 = 0.34, ROD = '#cfe6ff', THIN = '#8fb0d8', GOLD = '#ffd84a', GOLD2 = '#c98a1e';
  const xs = [-1.5, -0.5, 0.5, 1.5].map((k) => k * c), ys = [0, 1, 2, 3].map((k) => y0 + k * c);
  // what it really is: nine empty compartments drawn in rods
  for (const z of [-D / 2, D / 2]) { const f = z > 0;
    for (const x of xs) rod(C, f ? ROD : THIN, [x, ys[0], z], [x, ys[3], z], f ? 0.035 : 0.014);
    for (const y of ys) rod(C, f ? ROD : THIN, [xs[0], y, z], [xs[3], y, z], f ? 0.035 : 0.014); }
  for (const x of [xs[0], xs[3]]) for (const y of [ys[0], ys[3]]) { rod(C, ROD, [x, y, -D / 2], [x, y, D / 2], 0.035); ball(C, ROD, 0.055, x, y, D / 2); }
  // the boast: a shell painted to look like one massive block, hinged along the bottom and down the side
  const face = (p, w, h) => { bx(p, GOLD, w, h, 0.05, 0, h / 2, 0); for (const y of [0.04, h - 0.04]) bx(p, GOLD2, w, 0.08, 0.06, 0, y, 0.004); for (const x of [-w / 2 + 0.04, w / 2 - 0.04]) bx(p, GOLD2, 0.08, h, 0.06, x, h / 2, 0.004);
    for (const x of [-w / 2 + 0.13, w / 2 - 0.13]) for (const y of [0.13, h - 0.13]) ball(p, '#fff0b0', 0.045, x, y, 0.035); };
  const front = free(grp(C, 0, y0, D / 2 + 0.05)); face(front, W + 0.06, W + 0.04);
  // a huge weight painted on it
  { const s = grp(front, 0, W / 2, 0.04); add(s, new THREE.ExtrudeGeometry(new THREE.Shape([[-0.36, -0.3], [0.36, -0.3], [0.21, 0.13], [-0.21, 0.13]].map((q) => new THREE.Vector2(...q))), { depth: 0.012, bevelEnabled: false }), INK, 0, 0, 0); add(s, new THREE.TorusGeometry(0.11, 0.035, 8, 20), INK, 0, 0.21, 0.006); }
  const side = free(grp(C, xs[3] + 0.05, y0, 0)); { const g = grp(side); g.rotation.y = Math.PI / 2; face(g, D + 0.08, W + 0.04); }
  const top = free(grp(C, 0, ys[3] + 0.05, -D / 2)); bx(top, '#ffe47a', W + 0.1, 0.05, D + 0.08, 0, 0, D / 2);
  // one proud eye on a stalk, and four rod legs
  const stalk = link(C, ROD, 0.035), head = grp(C); ball(head, '#ffffff', 0.18, 0, 0, 0); const pupil = ball(head, INK, 0.085, 0.02, 0, 0.14);
  const lid = bx(head, '#ff6fae', 0.38, 0.11, 0.07, 0, 0.12, 0.17);
  const legs = [[xs[0], D / 2], [xs[3], D / 2], [xs[0], -D / 2], [xs[3], -D / 2]].map(([x, z], i) => ({ x, z, i, leg: link(R, ROD, 0.045), foot: ball(R, ROD, 0.09, 0, 0, 0, 1.4, 0.6, 1.2) }));
  // two things thrown at it; each makes one compartment real, and only that one
  const cells = [[-c, ys[0] + c * 1.5], [c, ys[0] + c * 2.5]].map(([x, y]) => [x, y, 0]);
  cells[0] = [-c, ys[1] - c / 2, 0]; cells[1] = [c, ys[2] + c / 2, 0];
  const fills = cells.map((q) => { const g = free(grp(C, ...q)); bx(g, GOLD, c * 0.9, c * 0.9, D, 0, 0, 0); for (const y of [-1, 1]) bx(g, GOLD2, c * 0.92, 0.06, D + 0.01, 0, y * c * 0.42, 0); for (const x of [-1, 1]) bx(g, GOLD2, 0.06, c * 0.9, D + 0.01, x * c * 0.42, 0, 0); return g; });
  const balls = [0, 1].map(() => free(ball(R, '#ff5a5a', 0.15, 0, 0, 0)));
  const pops = cells.map((q) => { const g = free(grp(C, q[0], q[1], D / 2 + 0.12)); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.4; rod(g, '#ffffff', [0.27 * cos(a), 0.27 * sin(a), 0], [0.44 * cos(a), 0.44 * sin(a), 0], 0.035, 0.012); } return g; });
  const sweat = [0, 1].map(() => free(ball(R, '#9fe0ff', 0.07, 0, 0, 0, 0.8, 1.4, 0.8)));
  const dust = [...Array(6)].map(() => free(ball(R, '#e8e4da', 0.11, 0, 0, 0, 1.3, 0.8, 1)));
  return { G, tick(u) {
    // the shell drops open, stays down while two things land, then is hauled back up
    const open = S(0.22, 0.29, u) * (1 - S(0.87, 0.95, u));
    front.rotation.x = 1.5 * open + 0.09 * bump(u, 0.29, 0.33); side.rotation.z = -1.5 * open - 0.09 * bump(u, 0.29, 0.33);
    top.rotation.x = -1.9 * open; size(top, 1 - S(0.24, 0.3, u) * (1 - S(0.86, 0.9, u)));
    const strut = env(u, 0.02, 0.05, 0.17, 0.2);
    const bob = 0.05 * Math.abs(sin(u * TAU * 15)) * strut;
    C.position.y = bob - 0.05 * bump(u, 0.19, 0.23);
    C.scale.set(1 + 0.04 * strut, 1 + 0.02 * strut + 0.008 * sin(u * TAU * 6), 1);
    legs.forEach((l) => { const up = 0.1 * max(0, sin(u * TAU * 15 + (l.i % 3 ? Math.PI : 0))) * strut; const hip = [l.x * C.scale.x, y0 * C.scale.y + C.position.y, l.z], foot = [l.x * 1.1, 0.05 + up, l.z * 1.3]; place(l.leg, hip, foot); l.foot.position.set(...foot); });
    dust.forEach((d, i) => { const q = S(0.285, 0.37, u), s = i < 3 ? -1 : 1; d.position.set((i % 3) * 0.4 - 0.4 + s * 0.3 * q, 0.1 + 0.15 * q, 1.2 + 0.1 * s); size(d, sin(Math.PI * q)); });
    // the throws
    const hit = [S(0.5, 0.515, u), S(0.67, 0.685, u)];
    balls.forEach((b, i) => { const t0 = i ? 0.6 : 0.43, t1 = i ? 0.672 : 0.502, k = min(1, max(0, (u - t0) / (t1 - t0))), from = [1.45, 0.35, 0.9], to = cells[i];
      b.position.set(L(from[0], to[0], k), L(from[1], to[1], k) + 0.75 * sin(Math.PI * k), L(from[2], to[2], k)); size(b, S(t0 - 0.02, t0, u) * (1 - hit[i])); });
    fills.forEach((f, i) => { const gone = S(0.83, 0.88, u), a = i ? 0.672 : 0.502; const k = hit[i] * (1 + 0.45 * bump(u, a, a + 0.05)) * (1 - gone); size(f, k); });
    pops.forEach((p, i) => size(p, bump(u, i ? 0.672 : 0.502, i ? 0.74 : 0.57)));
    // the eye: chin up and half shut with pride; caught out; then watching each corner that turns real
    const proud = 1 - S(0.23, 0.27, u) + S(0.93, 0.97, u), shock = env(u, 0.28, 0.31, 0.37, 0.41);
    const lx = key(u, [[0, 0], [0.3, 0], [0.34, -0.5], [0.38, 0.5], [0.42, 0.9], [0.49, -0.9], [0.58, -0.9], [0.62, 0.9], [0.68, 0.7], [0.8, 0.4], [0.86, 0], [1, 0]]);
    const ly = key(u, [[0, 0.3], [0.23, 0.3], [0.3, -0.6], [0.4, -0.3], [0.48, -0.4], [0.62, -0.5], [0.68, 0], [0.86, -0.3], [0.95, 0.3], [1, 0.3]]);
    const hx = 0.12 + 0.1 * lx * (1 - proud), hy = ys[3] + 0.34 + 0.08 * proud - 0.1 * shock + 0.14 * bump(u, 0.28, 0.33);
    head.position.set(hx, hy, D / 2); place(stalk, [0.02, ys[3], D / 2], [hx, hy - 0.1, D / 2]);
    head.rotation.z = 0.28 * proud; pupil.position.set(0.02 + 0.08 * lx, 0.07 * ly, 0.15); pupil.scale.setScalar(1 - 0.35 * shock);
    lid.position.z = 0.155; lid.position.y = L(0.13, 0.05, max(proud * 0.9, bump(u, 0.77, 0.8))); lid.scale.y = max(0.2, 1 - 0.8 * shock);
    sweat.forEach((w, i) => { const s = i ? 1 : -1, k = (u * 14 + i / 2) % 1; w.position.set(hx + s * (0.28 + 0.14 * k), hy + 0.05 - 0.25 * k, D / 2 + 0.1); size(w, env(u, 0.3, 0.33, 0.45, 0.48) * sin(Math.PI * k)); });
  } };
}
sketch('mm-wire-kernel-mm', wire, 1.55, 1.08, 0, 10);

// ==== block layer ====

// The four that are one: three cubes with pips and a fourth with their total.
function parity() {
  const { G, R } = stage(0.55, -0.14);
  const Q = grp(R, -0.38, 0.98, 0), s = 0.48, d = 0.34, dy = 0.46;
  const PIPS = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 6: [[-1, 1.1], [1, 1.1], [-1, 0], [1, 0], [-1, -1.1], [1, -1.1]] };
  const cube = (n, body, dot) => { const o = grp(Q); bx(o, body, s, s, s, 0, 0, 0); const pips = PIPS[n].map(([x, y]) => ball(o, dot, n === 6 ? 0.062 : 0.078, x * 0.14, y * 0.14, s / 2 + 0.005, 1, 1, 0.5)); return { o, pips }; };
  const C = [cube(2, '#f4f8ff', '#20305e'), cube(3, '#f4f8ff', '#20305e'), cube(1, '#f4f8ff', '#20305e'), cube(6, '#8ff0ff', '#c2187a')];
  const AT = [[-d, dy], [d, dy], [-d, -dy], [d, -dy]];
  const bits = []; for (let i = 0; i < 14; i++) { const o = free(bx(R, i % 4 ? '#f4f8ff' : '#20305e', 0.17, 0.17, 0.17, 0, 0, 0)); bits.push({ o, a: i * 2.4, v: 0.35 + (i % 3) * 0.2 }); }
  const P = [1.0, 2.08]; const beam = free(grp(R)); bx(beam, '#6a5340', 0.5, 0.11, 0.14, P[0] + 0.12, P[1] + 0.05, 0);
  const rope = free(link(R, '#c9b48a', 0.028)), crate = free(grp(R)); bx(crate, '#e8873a', 0.42, 0.42, 0.42, 0, 0, 0); bx(crate, '#8a4a1a', 0.44, 0.07, 0.44, 0, 0.1, 0); bx(crate, '#8a4a1a', 0.44, 0.07, 0.44, 0, -0.1, 0);
  return { G, tick(u) {
    const hit = 0.3;
    const a = key(u, [[0, 0.06], [0.1, 0.05], [0.22, 0.4], [hit, -0.72], [0.36, -0.45], [0.46, 0.3], [0.58, -0.1], [0.7, 0.16], [0.82, 0], [1, 0.06]]);
    const len = 0.94, cp = [P[0] + len * sin(a), P[1] - len * cos(a), 0];
    place(rope, [P[0], P[1], 0], [cp[0], cp[1] + 0.2, 0]); crate.position.set(...cp); crate.rotation.z = a;
    const lean = env(u, 0.42, 0.52, 0.74, 0.84), turn = env(u, 0.38, 0.48, 0.74, 0.84);
    const watch = env(u, 0.1, 0.2, 0.27, 0.3);
    Q.position.y = 0.98 + 0.05 * sin(u * TAU * 3); Q.rotation.z = 0.07 * sin(u * TAU * 2) - 0.14 * watch + 0.2 * bump(u, hit, 0.42);
    Q.position.x = -0.38 - 0.12 * watch - 0.16 * bump(u, hit, 0.44);
    const born = S(0.54, 0.7, u) + (1 - S(hit - 0.001, hit + 0.02, u));
    C.forEach((c, i) => {
      const [x, y] = AT[i];
      const near = i === 1 ? 0 : 0.14 * lean;
      c.o.position.set(x * (1 - near), y * (1 - near), 0);
      // the other three turn to face the gap at the top right
      if (i !== 1) c.o.rotation.set(y < 0 ? -0.3 * turn : 0, x < 0 ? 0.45 * turn : 0, -0.22 * lean * (i === 3 ? -0.6 : 1));
    });
    const gone = S(hit - 0.005, hit + 0.025, u) * (1 - S(0.52, 0.66, u));
    const grow = 1 - gone; size(C[1].o, grow * (1 + 0.16 * bump(u, 0.64, 0.74)));
    C[1].pips.forEach((p, k) => size(p, u < 0.5 ? 1 : S(0.66 + k * 0.035, 0.7 + k * 0.035, u)));
    C[1].pips.forEach((p) => (p.position.z = s / 2 + 0.005));
    C.forEach((c, i) => { if (i !== 1) c.o.scale.setScalar(1 + 0.1 * bump(u, 0.52 + 0.02 * i, 0.64 + 0.02 * i)); });
    const t = S(hit, 0.52, u), show = S(hit, hit + 0.02, u) * (1 - S(0.44, 0.52, u));
    for (const b of bits) { size(b.o, show > 0.15 ? show : 0); const tt = max(0, min(1, (u - hit) / 0.2)); b.o.position.set(-0.04 - 0.1 - cos(b.a) * b.v * tt * 1.1 - 0.5 * tt, max(0.09, 1.32 + sin(b.a) * b.v * tt - 1.4 * tt * tt), sin(b.a * 1.7) * 0.35 * tt); b.o.rotation.set(b.a * t * 3, t * 4, b.a); }
  } };
}
sketch('blk-parity-kernel-block', parity, 1.33, 1.04, 0, 7);

// The early stamper: it says "done" the moment a crate goes in, long before the crate has gone anywhere.
function stamper() {
  const { G, R } = stage(0.4);
  const B = grp(R, -0.28, 0, 0), STEEL = '#8fd6ea', w = 0.5, y0 = 0.46, y1 = 1.3, dz = 0.3;
  const C = grp(B);
  for (const x of [-w, w]) for (const z of [-dz, dz]) { rod(C, STEEL, [x, y0, z], [x, y1, z], 0.045); ball(C, STEEL, 0.065, x, y1, z); }
  for (const y of [y0, y1]) { for (const z of [-dz, dz]) rod(C, STEEL, [-w, y, z], [w, y, z], 0.045); for (const x of [-w, w]) rod(C, STEEL, [x, y, -dz], [x, y, dz], 0.045); }
  rod(C, '#ffffff', [-w + 0.08, 1.02, dz], [-w + 0.26, 1.22, dz], 0.018); rod(C, '#ffffff', [-w + 0.1, 0.92, dz], [-w + 0.18, 1.01, dz], 0.018);
  const flaps = [-1, 1].map((k) => { const f = grp(C, k * w, y0, 0); bx(f, '#4f8fb0', w, 0.06, dz * 2, -k * w / 2, 0, 0); return { f, k }; });
  const legs = [-1, 1].flatMap((i) => [-1, 1].map((j) => ({ i, j, leg: link(R, STEEL, 0.05), foot: ball(R, STEEL, 0.09, 0, 0, 0, 1.3, 0.6, 1.2) })));
  // the bell on its side
  const bell = grp(C, -w - 0.17, 1.14, 0.08); rod(C, STEEL, [-w, 1.3, 0.08], [-w - 0.17, 1.3, 0.08], 0.03); rod(bell, '#ffd84a', [0, 0.16, 0], [0, 0.1, 0], 0.02); add(bell, new THREE.CylinderGeometry(0.07, 0.17, 0.22, 12), '#ffd84a', 0, 0, 0); ball(bell, '#c99a1e', 0.055, 0, -0.14, 0);
  const rings = [0, 1].map((i) => free(add(R, new THREE.TorusGeometry(0.25 + i * 0.1, 0.022, 6, 18, 1.3), '#fff6c0')));
  // the stamping arm, and the card it stamps
  const pivot = [w - 0.05, y1 + 0.02, -dz], arm = link(B, '#c8d2e0', 0.055), elbow = ball(B, '#c8d2e0', 0.085, 0, 0, 0), arm2 = link(B, '#c8d2e0', 0.05), head = grp(B);
  ball(B, '#c8d2e0', 0.1, ...pivot); rod(head, '#b5485e', [0, 0.24, 0], [0, 0.04, 0], 0.06); ball(head, '#e05a70', 0.11, 0, 0.27, 0); bx(head, '#7a2338', 0.34, 0.12, 0.3, 0, 0, 0);
  const desk = free(grp(R, 0.72, 0, 0.05)); rod(desk, '#7a8499', [0, 0, 0], [0, 0.66, 0], 0.05); bx(desk, '#aab4c8', 0.5, 0.06, 0.46, 0, 0.69, 0);
  const card = free(grp(R, 0.72, 0.74, 0.25)); bx(card, '#ffffff', 0.54, 0.5, 0.05, 0, 0.25, 0);
  const tick = grp(card, 0, 0.25, 0.035); rod(tick, '#19a35a', [-0.17, 0.02, 0], [-0.05, -0.12, 0], 0.052); rod(tick, '#19a35a', [-0.05, -0.12, 0], [0.19, 0.15, 0], 0.052); ball(tick, '#19a35a', 0.055, -0.05, -0.12, 0);
  const crates = [[-0.22, 0.66, 0.09], [0.22, 0.66, 0.34], [0, 1.05, 0.59]].map(([x, y, t]) => { const o = free(grp(R)); bx(o, '#ffe08a', 0.37, 0.37, 0.37, 0, 0, 0); bx(o, '#a5701e', 0.39, 0.07, 0.39, 0, 0, 0); return { o, x, y, t }; });
  const hatch = free(grp(R, -0.28, 0.015, 0)); bx(hatch, '#10131c', 0.92, 0.02, 0.54, 0, 0, 0); for (const x of [-0.48, 0.48]) bx(hatch, '#ffd84a', 0.06, 0.05, 0.58, x, 0, 0);
  return { G, tick(u) {
    const full = key(u, [[0, 0], [0.09, 0], [0.14, 1], [0.34, 1], [0.39, 2], [0.59, 2], [0.64, 3], [0.76, 3], [0.84, 0]]);
    const jump = bump(u, 0.73, 0.8), droop = env(u, 0.83, 0.88, 0.93, 0.99);
    const rise = 0.035 * full + 0.012 * sin(u * TAU * 9) - 0.11 * droop + 0.2 * jump;
    B.position.y = rise; B.scale.set(1 + 0.02 * full - 0.03 * jump, 1, 1); C.rotation.z = 0.04 * sin(u * TAU * 3) + 0.07 * droop;
    for (const l of legs) { const hip = [-0.28 + l.i * w * 0.85, y0 + rise, l.j * dz * 0.85], foot = [-0.28 + l.i * (w + 0.1), 0.05 + 0.08 * jump, l.j * (dz + 0.08)]; place(l.leg, hip, foot); l.foot.position.set(...foot); }
    const open = env(u, 0.745, 0.775, 0.86, 0.9);
    for (const f of flaps) f.f.rotation.z = -f.k * 1.35 * open;
    for (const c of crates) {
      const arrive = S(c.t - 0.07, c.t - 0.03, u), drop = S(c.t - 0.03, c.t + 0.05, u), out = S(0.76 + (1.05 - c.y) * 0.02, 0.85, u);
      let y = L(1.83, c.y + rise, drop * drop) + 0.05 * bump(u, c.t + 0.05, c.t + 0.09);
      y = L(y, 0.03, out * out);
      c.o.position.set(-0.28 + c.x * (1 - 0.4 * out), y, 0);
      size(c.o, arrive * (1 - S(0.5, 1, out)));
    }
    // cock back, slam down on the card, lift clear; then the card stands up to say done
    let hy = 1.6; for (const t of [0.09, 0.34, 0.59]) hy += key(u, [[t - 0.01, 0], [t + 0.04, 0.14], [t + 0.075, -0.76], [t + 0.105, -0.76], [t + 0.145, 0]]);
    hy += 0.02 * sin(u * TAU * 9);
    head.position.set(0.72, hy - rise, 0.02);
    const e = [0.82, max(hy + 0.36, 1.62) - rise, -0.2], hp = [0.72, hy + 0.27 - rise, 0.02];
    place(arm, pivot, e); elbow.position.set(...e); place(arm2, e, hp);
    const up = key(u, [[0, 0], [0.235, 0], [0.27, 1.1], [0.285, 1], [0.315, 1], [0.355, 0], [0.485, 0], [0.52, 1.1], [0.535, 1], [0.565, 1], [0.605, 0], [0.735, 0], [0.77, 1.1], [0.785, 1], [0.84, 1], [0.89, 0]]);
    card.rotation.x = -Math.PI / 2 * (1 - up);
    size(tick, S(0.17, 0.2, u) * (1 - S(0.9, 0.94, u)));
    bell.rotation.z = 0.75 * sin(u * TAU * 28) * env(u, 0.68, 0.71, 0.79, 0.83) + 0.05 * sin(u * TAU * 3);
    rings.forEach((r, i) => { const k = env(u, 0.69 + 0.02 * i, 0.72 + 0.02 * i, 0.78, 0.82); size(r, k); r.position.set(-0.28 - w - 0.2, 1.14, 0.1); r.rotation.z = Math.PI - 0.65; });
  } };
}
sketch('blk-flush-kernel-block', stamper, 1.25, 1.0, 0, 8);

// The reel that will not wait: it lowers a crate, watches its sand run out, hauls up and tries again.
function reel() {
  const { G, R } = stage(0.35, 0.26);
  const BX = -0.55, B = grp(R, BX, 0, 0);
  const body = grp(B, 0, 0.78, 0);
  const drum = grp(body); const rim = (z) => add(drum, new THREE.CylinderGeometry(0.45, 0.45, 0.09, 24), '#ff8a5a', 0, 0, z); for (const z of [-0.16, 0.16]) rim(z).rotation.x = Math.PI / 2;
  add(drum, new THREE.CylinderGeometry(0.28, 0.28, 0.3, 18), '#f3e3b5').rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; bx(drum, '#7a2e22', 0.82, 0.07, 0.02, 0, 0, 0.215).rotation.z = a; }
  ball(drum, '#ffd84a', 0.1, 0, 0, 0.22); rod(drum, '#ffd84a', [0.22, 0.22, 0.22], [0.22, 0.22, 0.34], 0.055);
  const legs = [-1, 1].map((k) => ({ k, leg: link(B, '#b9c0cd', 0.07), foot: ball(B, '#b9c0cd', 0.13, 0, 0, 0, 1.4, 0.55, 1.2) }));
  const glass = grp(body, 0, 0.78, 0); const stem = link(body, '#c9a24a', 0.05);
  for (const y of [-0.31, 0.31]) add(glass, new THREE.CylinderGeometry(0.22, 0.22, 0.07, 16), '#c9a24a', 0, y, 0);
  for (const x of [-0.19, 0.19]) rod(glass, '#c9a24a', [x, -0.3, 0], [x, 0.3, 0], 0.028);
  const sandTop = add(glass, new THREE.CylinderGeometry(0.15, 0.015, 0.25, 12), '#fff0a0', 0, 0.145, 0), sandLow = add(glass, new THREE.CylinderGeometry(0.015, 0.15, 0.25, 12), '#fff0a0', 0, -0.145, 0);
  const trickle = rod(glass, '#fff0a0', [0, -0.27, 0], [0, 0.03, 0], 0.014);
  const arm = link(B, '#9fd8e8', 0.065, 0.035), tipB = ball(B, '#9fd8e8', 0.07, 0, 0, 0), line = free(link(R, '#ffffff', 0.017));
  const WX = 0.82;
  const well = free(grp(R, WX, 0, 0.0)); add(well, new THREE.CylinderGeometry(0.4, 0.4, 0.5, 20, 1, true), '#6a7390', 0, 0.25, 0); add(well, new THREE.TorusGeometry(0.4, 0.05, 8, 24), '#aab4c8', 0, 0.5, 0).rotation.x = Math.PI / 2; add(well, new THREE.CylinderGeometry(0.39, 0.39, 0.02, 20), '#0b0c12', 0, 0.02, 0);
  const crate = free(grp(R)); bx(crate, '#ffd84a', 0.34, 0.34, 0.34, 0, 0, 0); bx(crate, '#a5701e', 0.36, 0.07, 0.36, 0, 0, 0); add(crate, new THREE.TorusGeometry(0.06, 0.02, 6, 12), '#ffffff', 0, 0.21, 0);
  const pole = rod(body, '#b9c0cd', [-0.36, -0.16, 0.05], [-0.56, 0.02, 0.05], 0.045), flag = grp(body, -0.56, 0.02, 0.05); rod(flag, '#c8d2e0', [0, 0, 0], [0, 0.6, 0], 0.028); bx(flag, '#ff2e3e', 0.4, 0.28, 0.03, -0.2, 0.46, 0);
  return { G, tick(u) {
    // three tries: down (.0-.07), wait (.07-.2), haul (.2-.245); period .26
    const down = key(u, [[0, 0], [0.085, 1], [0.19, 1], [0.235, 0], [0.26, 0], [0.335, 1], [0.44, 1], [0.485, 0], [0.51, 0], [0.585, 1], [0.69, 1], [0.735, 0], [1, 0]]);
    const listen = env(u, 0.07, 0.12, 0.17, 0.2) + env(u, 0.32, 0.37, 0.42, 0.45) + env(u, 0.57, 0.62, 0.67, 0.7);
    const yank = bump(u, 0.19, 0.25) + bump(u, 0.44, 0.5) + bump(u, 0.69, 0.75), sulk = env(u, 0.78, 0.84, 0.92, 0.98);
    body.position.set(0.14 * listen - 0.16 * yank, 0.78 - 0.07 * listen + 0.08 * yank + 0.012 * sin(u * TAU * 8) - 0.07 * sulk, 0);
    body.rotation.z = -0.22 * listen + 0.22 * yank + 0.03 * sin(u * TAU * 5);
    drum.rotation.z = -down * 7;
    for (const l of legs) { place(l.leg, [body.position.x + l.k * 0.22, body.position.y - 0.34, l.k * 0.1], [l.k * 0.34, 0.06, l.k * 0.16]); l.foot.position.set(l.k * 0.34, 0.07, l.k * 0.16); }
    // the glass turns over between tries
    const turns = S(0.235, 0.285, u) + S(0.485, 0.535, u) + S(0.93, 0.985, u);
    glass.rotation.z = Math.PI * turns; place(stem, [0, 0.4, 0], [0, 0.6, 0]);
    let run = u < 0.26 ? S(0.07, 0.195, u) : u < 0.51 ? S(0.31, 0.445, u) : S(0.56, 0.695, u);
    if (u > 0.93) run = 0;
    const flipped = floor(turns + 0.5) % 2; // which cup is on top: they swap as the glass turns over
    let a = flipped ? run : 1 - run, b = flipped ? 1 - run : run;
    const mid = bump(turns % 1, 0, 1); a = L(a, 0.6, mid); b = L(b, 0.6, mid);
    sandTop.scale.set(max(0.05, a), max(0.05, a), max(0.05, a)); sandTop.position.y = 0.02 + 0.125 * max(0.05, a);
    sandLow.scale.set(max(0.05, b), max(0.05, b), max(0.05, b)); sandLow.position.y = -0.27 + 0.125 * max(0.05, b);
    size(trickle, env(run, 0.02, 0.1, 0.9, 0.99));
    const tip = [1.37 - 0.0 + 0.06 * listen - 0.2 * yank, 1.62 - 0.14 * listen + 0.22 * yank + 0.02 * sin(u * TAU * 8) - 0.12 * sulk, 0];
    place(arm, [body.position.x + 0.26, body.position.y + 0.26, 0], tip); tipB.position.set(...tip);
    const sway = 0.04 * sin(u * TAU * 11) * (1 - down) + 0.14 * sulk * sin(u * TAU * 7);
    const cy = L(1.0, 0.2, down) + 0.05 * sin(u * TAU * 5) * (1 - down), cx = WX + sway * (1 - down);
    crate.position.set(cx, cy, 0); place(line, [BX + tip[0], tip[1], 0], [cx, cy + 0.24, 0]);
    flag.rotation.z = key(u, [[0, 2.35], [0.73, 2.35], [0.79, -0.18], [0.83, 0.08], [0.86, 0], [0.91, 0], [0.99, 2.35]]) + 0.12 * sin(u * TAU * 24) * env(u, 0.82, 0.85, 0.9, 0.93);
  } };
}
sketch('blk-retry-kernel-block', reel, 1.32, 0.98, 0, 9);

// ==== scheduler ====

// The polite screens: each steps aside exactly when the other does.
// keyframes, flat where it holds
const path_ = key;
function screens() {
  const { G, R } = stage(0.55);
  R.rotation.order = 'YXZ'; R.rotation.x = 0.5;
  // a passage seen from above: two lanes, a low wall each side, a dark doorway at each end
  const WL = '#7a86a8', CAP = '#c3cbe0', LANE = 0.46;
  const set = free(grp(R));
  for (const s of [-1, 1]) bx(set, s < 0 ? '#3d4766' : '#4a557a', 2.6, 0.04, 0.9, 0, -0.03, s * LANE);
  for (let x = -0.9; x <= 0.91; x += 0.3) bx(set, '#ffd84a', 0.16, 0.02, 0.05, x, 0.0, 0);
  for (const [z, h] of [[-0.98, 0.3], [0.98, 0.1]]) { bx(set, WL, 2.6, h, 0.1, 0, h / 2, z); bx(set, CAP, 2.6, 0.05, 0.14, 0, h, z); }
  for (const x of [-1.34, 1.34]) { bx(set, WL, 0.14, 0.62, 2.06, x, 0.31, 0); for (const z of [-LANE, LANE]) bx(set, '#10131f', 0.02, 0.5, 0.56, x - Math.sign(x) * 0.075, 0.26, z); bx(set, CAP, 0.18, 0.07, 2.1, x, 0.65, 0); }
  const make = (c, c2, face) => {
    const g = free(grp(R)), top = grp(g);
    const panels = [0, 1, 2].map(() => { const p = grp(top); bx(p, c, 0.25, 0.6, 0.05, 0, 0, 0); bx(p, c2, 0.16, 0.26, 0.06, 0, -0.14, 0); const cap = add(p, new THREE.CylinderGeometry(0.125, 0.125, 0.052, 16), c, 0, 0.3, 0); cap.rotation.x = Math.PI / 2; return p; });
    const hinges = [0, 1, 2, 3].map(() => ({ post: link(top, '#f3e3b5', 0.026), foot: ball(g, '#f3e3b5', 0.065, 0, 0, 0, 1.1, 0.75, 1) }));
    const eyes = [-1, 1].map((s) => { const e = grp(top, s * 0.11, 0.2, 0.16); ball(e, '#ffffff', 0.11, 0, 0, 0, 1, 1.1, 0.5); const p = ball(e, INK, 0.055, face * 0.04, 0, 0.055); return { e, p, s }; });
    // the hand that says "after you"
    const arm = link(g, c, 0.048), mitt = ball(g, '#f3e3b5', 0.1, 0, 0, 0);
    return { g, top, panels, hinges, eyes, arm, mitt, face };
  };
  const A = make('#ff9a2e', '#ffd07a', 1), Bv = make('#8f4fe0', '#c9a0ff', -1);
  const sweat = [0, 1, 2, 3].map(() => free(ball(R, '#9fe0ff', 0.075, 0, 0, 0, 0.8, 1.4, 0.8)));
  const pose = (s, x, z, o) => {
    const { fold, walk, u, sit, bow, give, giveZ, lookx, shut } = o;
    s.g.position.set(x, 0, z);
    const w = 0.24, ang = [fold, -fold, fold], P = [[0, 0]];
    for (const a of ang) { const [px, pz] = P[P.length - 1]; P.push([px + w * cos(a), pz + w * sin(a)]); }
    const ox = (P[0][0] + P[3][0]) / 2, oz = (P[0][1] + P[3][1]) / 2;
    const lift = (i) => max(0, sin(TAU * u * 26 + i * Math.PI)) * 0.08 * walk;
    const tall = 1 - 0.45 * sit;
    s.top.scale.y = tall; s.top.position.y = 0.38 * tall + 0.4 * (lift(0) + lift(1)) + 0.008 * sin(TAU * u * 9); s.top.rotation.z = -bow * 0.24 * s.face;
    s.panels.forEach((p, i) => { p.position.set((P[i][0] + P[i + 1][0]) / 2 - ox, 0, (P[i][1] + P[i + 1][1]) / 2 - oz); p.rotation.y = -ang[i]; });
    s.hinges.forEach((h, i) => { const hx = P[i][0] - ox, hz = P[i][1] - oz; place(h.post, [hx, -0.3, hz], [hx, 0.3, hz]); h.foot.position.set(hx + 0.3 * sin(-s.top.rotation.z) * 0.6, 0.05 + lift(i), hz); });
    s.eyes.forEach((e) => { e.e.position.set(e.s * 0.115 + s.face * 0.08, 0.17, 0.17); e.e.scale.y = shut; e.p.position.set(lookx * 0.045, -0.01, 0.055); });
    const from = [s.face * 0.3, 0.34 * tall, 0.06], to = [s.face * 0.06, 0.6 + 0.07 * sin(TAU * u * 20), giveZ * 0.7];
    const hand = L3([s.face * 0.32, 0.22 * tall, 0.1], to, give); s.mitt.scale.setScalar(1 + 0.4 * give); place(s.arm, from, hand); s.mitt.position.set(...hand); s.arm.visible = s.mitt.visible = give > 0.05;
  };
  // lane (+1 front, -1 back), shared by both: they always pick the same one
  const LK = [[0, 1], [0.185, 1], [0.235, -1], [0.305, -1], [0.355, 1], [0.41, 1], [0.452, -1], [0.492, -1], [0.528, 1], [0.556, 1], [0.584, -1], [0.6, -1], [0.624, 1], [1, 1]];
  const hops = [[0.185, 0.235], [0.305, 0.355], [0.41, 0.452], [0.492, 0.528], [0.556, 0.584], [0.6, 0.624]];
  const bows = [[0.1, 0.18], [0.243, 0.3], [0.362, 0.405], [0.456, 0.488], [0.53, 0.554]];
  return { G, tick(u) {
    const enter = S(0.0, 0.1, u), born = S(0.0, 0.025, u);
    const lane = key(u, LK);
    const jump = hops.reduce((a, [p, q]) => a + (u > p && u < q ? hop(u, p, q) : 0), 0);
    // the violet one gives up and sits; the orange one takes the other lane and goes by
    const sit = S(0.64, 0.69, u) * (1 - S(0.855, 0.885, u));
    const aside = S(0.715, 0.755, u);
    const ax = L(-1.02, -0.5, enter) + 1.52 * S(0.765, 0.865, u);
    const bxx = L(1.02, 0.5, enter) - 1.52 * S(0.885, 0.97, u);
    const az = lane * LANE - 2 * LANE * aside;
    const bz = lane * LANE;
    const walkA = env(u, 0, 0.01, 0.09, 0.1) + env(u, 0.765, 0.775, 0.855, 0.865) + jump + bump(u, 0.715, 0.755);
    const walkB = env(u, 0, 0.01, 0.09, 0.1) + env(u, 0.885, 0.895, 0.96, 0.97) + jump;
    const bow = bows.reduce((a, [p, q]) => a + env(u, p, p + 0.018, q - 0.018, q), 0);
    const next = -lane || 1;
    const sh = (t) => 1 - 0.85 * bump(u, t, t + 0.02);
    pose(A, ax, az, { fold: 0.55 + 0.25 * jump, walk: walkA, u, sit: 0, bow: bow + 0.6 * env(u, 0.77, 0.79, 0.82, 0.84), give: min(1, bow), giveZ: u < 0.6 ? next : 0, lookx: u < 0.765 ? 1 : 0, shut: sh(0.69) });
    pose(Bv, bxx, bz, { fold: 0.55 + 0.25 * jump + 0.7 * sit, walk: walkB, u, sit, bow, give: min(1, bow) * (1 - sit) + env(u, 0.7, 0.72, 0.78, 0.8), giveZ: u < 0.6 ? next : -1, lookx: -1, shut: max(0.14, 1 - 0.75 * env(u, 0.66, 0.69, 0.72, 0.74)) });
    const sa = born * (1 - S(0.855, 0.875, u)), sb = born * (1 - S(0.955, 0.985, u));
    for (const [s, k] of [[A, sa], [Bv, sb]]) { s.g.scale.setScalar(max(0.001, 1.18 * k)); s.g.visible = k > 0.03; }
    sweat.forEach((w, i) => { const right = i % 2, k = (u * (20 + 16 * S(0.3, 0.6, u)) + i * 0.29) % 1, s = right ? 1 : -1; w.position.set(s * (0.62 + 0.26 * k), 0.82 + 0.2 * sin(Math.PI * k) - 0.15 * k, lane * LANE + (i > 1 ? 0.14 : -0.1)); size(w, env(u, 0.36, 0.42, 0.66, 0.7) * sin(Math.PI * k) * (i > 1 ? S(0.46, 0.52, u) : 1)); });
  } };
}
sketch('sch-livelock-kernel-sched', screens, 1.28, 0.34, 0, 10);

// The long sofa: everything quick waits behind it at the door.
function sofa() {
  const { G, R } = stage(0.3);
  const S0 = free(grp(R)), P = '#9c3f86', P2 = '#c45aa8', W = '#e6c079';
  const body = grp(S0);
  bx(body, P, 0.98, 0.2, 0.52, 0, 0.34, 0); bx(body, P, 0.98, 0.46, 0.14, 0, 0.62, -0.19);
  for (const x of [-0.235, 0.235]) { bx(body, P2, 0.44, 0.13, 0.4, x, 0.49, 0.05); ball(body, P2, 0.19, x, 0.68, -0.15, 1.35, 1, 0.55); }
  const arms = [-1, 1].map((k) => { const a = grp(body, k * 0.49, 0.42, 0); bx(a, P, 0.16, 0.26, 0.56, 0, 0.02, 0); add(a, new THREE.CylinderGeometry(0.12, 0.12, 0.58, 14), P2, k * 0.02, 0.17, 0).rotation.x = Math.PI / 2; return { a, k }; });
  const legs = []; [-0.42, -0.14, 0.14, 0.42].forEach((x, i) => [-0.2, 0.2].forEach((z, j) => legs.push({ x, z, ph: (i + j) % 2 ? 0.5 : 0, leg: link(S0, W, 0.045), foot: ball(S0, W, 0.065, 0, 0, 0, 1.2, 0.7, 1.1) })));
  // the narrow door
  const door = free(grp(R)); for (const z of [-0.42, 0.42]) { bx(door, '#e8e4da', 0.11, 1.18, 0.11, 0, 0.59, z); } bx(door, '#e8e4da', 0.11, 0.11, 0.95, 0, 1.2, 0);
  bx(door, '#5a6478', 0.09, 0.9, 0.4, 0, 0.45, -0.67); bx(door, '#5a6478', 0.09, 0.32, 0.3, 0, 0.16, 0.6);
  const cubes = [['#ff4a4a', -1.5, 0.08, 0, 0], ['#ffd21e', -1.79, -0.02, 0.33, 0], ['#2ee0d0', -1.645, 0.03, 0.66, 0.27]].map(([c, x, z, ph, up], i) => { const o = free(grp(R)), b = grp(o); bx(b, c, 0.25, 0.25, 0.25, 0, 0, 0); ball(b, INK, 0.03, 0.05, 0.03, 0.128); ball(b, INK, 0.03, -0.07, 0.03, 0.128); const k = grp(b, 0, 0.17, 0); rod(b, '#e8eef8', [0, 0.11, 0], [0, 0.2, 0], 0.022); const kk = grp(b, 0, 0.21, 0); for (const s of [-1, 1]) add(kk, new THREE.TorusGeometry(0.055, 0.022, 6, 12), '#e8eef8', s * 0.065, 0, 0); return { o, b, kk, x, z, ph, i, up }; });
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, h = u * 2 - half, dir = half ? -1 : 1;
    // it inches: a shuffle, a stop to feel the frame, another shuffle
    const x = key(h, [[0, -0.66], [0.08, -0.66], [0.2, -0.42], [0.27, -0.42], [0.38, -0.18], [0.44, -0.18], [0.54, 0.12], [0.6, 0.12], [0.76, 0.66], [1, 0.66]]) * dir;
    const walk = env(h, 0.07, 0.1, 0.18, 0.21) + env(h, 0.26, 0.29, 0.36, 0.39) + env(h, 0.43, 0.46, 0.52, 0.55) + env(h, 0.59, 0.62, 0.74, 0.77);
    S0.position.set(0, 0, 0); body.position.set(x, 0.025 * walk * Math.abs(sin(TAU * u * 30)) + 0.008 * sin(TAU * u * 10), 0);
    const feel = bump(h, 0.19, 0.29) + bump(h, 0.37, 0.46) + bump(h, 0.53, 0.62);
    body.rotation.z = 0.05 * feel * dir;
    for (const a of arms) { const front = a.k === dir; a.a.position.y = 0.42 + (front ? 0.17 * feel : 0); a.a.rotation.z = front ? a.k * 0.35 * feel : 0; }
    for (const l of legs) { const f = tread(x * dir + 0.66, 0.264, l.ph), hx = x + l.x; const foot = [hx + f.x * dir * env(h, 0.05, 0.1, 0.74, 0.82), 0.045 + 0.08 * f.y, l.z]; place(l.leg, [hx, 0.3 + body.position.y + l.x * body.rotation.z, l.z], foot); l.foot.position.set(...foot); }
    for (const c of cubes) {
      // each waits, hops and taps, then shoots through the door and over the sofa to the other end
      const go = S(0.77 + c.i * 0.035, 0.89 + c.i * 0.035, h);
      const from = c.x * dir, to = -c.x * dir;
      const creep = 0.18 * S(0.1, 0.7, h) * (1 - go) * dir * (c.i === 0 ? 0.3 : 1);
      const px = L(from, to, go) + creep;
      const imp = env(h, 0.1 + c.i * 0.05, 0.16 + c.i * 0.05, 0.72, 0.76);
      const bounce = Math.abs(sin(TAU * (h * 7 + c.ph))) * 0.16 * imp;
      const py = 0.14 + c.up + bounce * (c.up ? 1.3 : 1) + sin(Math.PI * go) * (0.86 - c.up);
      c.o.position.set(px, py, c.z * (1 - sin(Math.PI * go) * 0.8) + 0.52 * env(px * dir, 0.1, 0.4, 1.3, 1.5) * sin(Math.PI * go) ** 0.25);
      c.b.scale.set(1 + 0.45 * sin(Math.PI * go), 1 - 0.25 * sin(Math.PI * go) - 0.14 * max(0, 1 - bounce * 14) * imp, 1);
      c.b.rotation.z = -dir * 0.22 * bump(h, 0.45 + c.i * 0.05, 0.55 + c.i * 0.05);
      c.kk.rotation.y = TAU * (u * 8 + c.ph) ;
    }
  } };
}
sketch('sch-sofa-kernel-sched', sofa, 1.58, 0.66, 0, 9);

// The stuck pair: each holds one ball and pulls at the other's.
function tongs() {
  const { G, R } = stage();
  const make = (dir, col, col2) => {
    const g = free(grp(R));
    const legs = [-1, 1].map((k) => ({ k, leg: link(g, col, 0.075), foot: ball(g, col2, 0.1, 0, 0, 0, 1.3, 0.7, 1.1) }));
    const piv = grp(g); add(piv, new THREE.CylinderGeometry(0.21, 0.21, 0.2, 20), col2).rotation.x = Math.PI / 2;
    const white = ball(piv, PALE, 0.15, 0, 0, 0.08, 1, 1, 0.5), pup = ball(piv, INK, 0.075, 0, 0, 0.17, 1, 1, 0.5);
    const arms = [0, 1].map((i) => ({ a: link(g, col, 0.075), b: link(g, col, 0.065), el: ball(g, col, 0.095, 0, 0, 0), claw: [-1, 1].map((k) => ({ k, p: link(g, col2, 0.04), q: link(g, col2, 0.035) })), wrist: ball(g, col2, 0.085, 0, 0, 0) }));
    return { g, dir, legs, piv, pup, white, arms };
  };
  const A = make(1, '#ff7a3a', '#ffc08a'), B = make(-1, '#35b6ff', '#a5e2ff');
  const red = free(ball(R, '#ff3355', 0.17, 0, 0, 0)), blue = free(ball(R, '#ffe23a', 0.17, 0, 0, 0));
  const stand = free(grp(R)); rod(stand, '#4c5470', [0, 0, -0.55], [0, 1.62, -0.55], 0.04); ball(stand, '#4c5470', 0.1, 0, 0.03, -0.55, 1.4, 0.4, 1.4);
  const dial = free(grp(R, 0, 1.83, -0.55)); add(dial, new THREE.TorusGeometry(0.21, 0.035, 8, 24), '#e8e4da'); const hand = grp(dial); rod(hand, '#e8e4da', [0, 0, 0], [0, 0.17, 0], 0.025); ball(dial, '#e8e4da', 0.045, 0, 0, 0);
  const dust = []; for (let i = 0; i < 8; i++) dust.push(free(ball(R, '#cfc9bb', 0.075, 0, 0, 0, 1.3, 0.7, 1.2)));
  const hatch = free(grp(R, 0.82, 0.02, 0)); const hole = bx(hatch, '#05060a', 0.9, 0.02, 0.8, 0, 0, 0); const doors = [-1, 1].map((k) => { const d = grp(hatch, k * 0.45, 0.025, 0); bx(d, '#8a93a8', 0.45, 0.04, 0.8, -k * 0.225, 0, 0); return { d, k }; });
  const pose = (T, x, y, lean, hands, grips, k, look) => {
    const P = [x + lean * T.dir * -1, 0.68 + y, 0];
    T.piv.position.set(...P);
    for (const l of T.legs) { const foot = [x + l.k * 0.27, 0.06 + y, l.k * 0.08]; place(l.leg, [P[0] - l.k * 0.06, P[1], P[2]], foot); l.foot.position.set(...foot); }
    T.pup.position.set(look[0] * 0.07, look[1] * 0.07, 0.16);
    T.arms.forEach((arm, i) => {
      const H = hands[i], z = (i ? -0.04 : 0.1) * T.dir + 0.06;
      const e = [(P[0] + H[0]) / 2 - T.dir * 0.12 * (i ? 0.3 : 1), (P[1] + H[1]) / 2 + (i ? 0.3 : -0.06), z];
      const d = [H[0] - e[0], H[1] - e[1]], n = Math.hypot(...d) || 1, ux = d[0] / n, uy = d[1] / n;
      const W = [H[0] - ux * 0.22, H[1] - uy * 0.22, z];
      place(arm.a, P, e); arm.el.position.set(...e); place(arm.b, e, W); arm.wrist.position.set(...W);
      for (const c of arm.claw) { const open = L(0.27, 0.19, grips[i]); const m = [H[0] - ux * 0.08 - uy * c.k * open, H[1] - uy * 0.08 + ux * c.k * open, z]; const t = [H[0] + ux * 0.13 - uy * c.k * open * 0.55, H[1] + uy * 0.13 + ux * c.k * open * 0.55, z]; place(c.p, W, m); place(c.q, m, t); }
    });
  };
  return { G, tick(u) {
    const x = key(u, [[0, 1.05], [0.06, 1.05], [0.18, 0.78], [0.66, 0.78], [0.9, 0.78], [0.99, 1.05]]);
    const reach = S(0.2, 0.28, u) * (1 - S(0.86, 0.93, u)), pull = env(u, 0.3, 0.37, 0.62, 0.65);
    const strain = pull * (1 - S(0.44, 0.5, u)) * sin(TAU * u * 28) * 0.025, frozen = env(u, 0.44, 0.5, 0.62, 0.65);
    const drop = S(0.66, 0.73, u) * (1 - S(0.82, 0.88, u));
    const win = env(u, 0.67, 0.72, 0.79, 0.86);
    const lean = 0.17 * pull + strain;
    const breathe = 0.02 * sin(TAU * u * 6) * (1 - frozen);
    const walk = env(u, 0.06, 0.08, 0.16, 0.19) + env(u, 0.9, 0.92, 0.97, 0.99);
    const step = 0.07 * walk * Math.abs(sin(TAU * u * 22));
    // where each ball hangs: held close by its owner, then stretched between the two
    const redAt = [L(-x + 0.3, -0.02, reach), L(1.5, 1.45, reach) + breathe + step, 0.12];
    const blueAt = [L(x - 0.3, 0.02, reach), L(1.5, 0.82, reach) + breathe + step, 0.12];
    const r2 = L3(redAt, [-0.55, 1.75 + 0.06 * sin(TAU * u * 9), 0.12], win), b2 = L3(blueAt, [-0.05, 1.5 + 0.06 * sin(TAU * u * 9 + 2), 0.12], win);
    red.position.set(...r2); blue.position.set(...b2);
    // orange: its own red in the high claw; the low claw goes for the other's ball, and later hands it back
    const aLow = L3([-x + 0.35, 0.85 + breathe, 0.12], [b2[0] - 0.12, b2[1], 0.12], reach);
    pose(A, -x, step, lean, [r2, aLow], [1, env(u, 0.27, 0.3, 0.9, 0.93)], 0, u < 0.28 ? [1, 0] : [1, key(u, [[0.28, 0], [0.45, 0.2], [0.55, -0.3], [0.62, 0.3], [0.7, 0.9], [0.8, 0.9], [0.86, -0.6], [0.95, 0]])]);
    // blue: the other way round
    const let_go = S(0.63, 0.67, u), rk = reach * (1 - let_go);
    const bLow = L3([x - 0.35, 0.85 + breathe, 0.12], [r2[0] + 0.12, r2[1], 0.12], rk);
    const bHold = L3([blueAt[0], blueAt[1], 0.12], [x - 0.3, 0.9, 0.12], let_go * (1 - S(0.83, 0.9, u)));
    const low = drop * -0.4, shrink = 1 - 0.75 * drop;
    B.g.scale.setScalar(shrink); B.g.position.set(x * (1 - shrink), 0, 0); B.g.visible = drop < 0.97;
    pose(B, x, low + step, lean, [bLow, [bHold[0], bHold[1] + low, 0.12]], [env(u, 0.27, 0.3, 0.63, 0.66), 1 - env(u, 0.63, 0.66, 0.88, 0.91)], 0, [-1, key(u, [[0.45, 0], [0.55, 0.3], [0.62, -0.3], [0.9, 0]])]);
    dial.scale.setScalar(1 + 0.25 * env(u, 0.43, 0.48, 0.62, 0.67)); hand.rotation.z = -TAU * 3 * S(0.47, 0.64, u);
    dust.forEach((d, i) => { const s = i % 2 ? 1 : -1, k = S(0.46 + i * 0.012, 0.56 + i * 0.012, u); size(d, env(u, 0.46 + i * 0.012, 0.5 + i * 0.012, 0.63, 0.67)); d.position.set(s * (0.7 + 0.17 * (i % 4) - 0.2) + lean * s, L(1.75, 0.92 + 0.02 * (i % 3), k), 0.18 - 0.05 * (i % 3)); });
    const open = env(u, 0.64, 0.67, 0.86, 0.9);
    hatch.position.x = 0.82; for (const d of doors) d.d.rotation.z = -d.k * 1.9 * open; size(hole, open);
  } };
}
sketch('sch-tongs-kernel-sched', tongs, 1.36, 1.06, 0, 9);

// ==== interrupts ====

// The three nets: a ball it cannot catch, then not at the second try, then not at the third; it starts again from nothing.
function nets() {
  const { G, R } = stage();
  const CY = '#4fe3ff', NET = '#dffaff', X0 = -0.3;
  const foot = free(grp(R, X0, 0, 0)); add(foot, new THREE.CylinderGeometry(0.22, 0.42, 0.14, 20), CY, 0, 0.07, 0);
  const segs = [0, 1, 2].map(() => link(R, CY, 0.05)), lampStem = link(R, CY, 0.035), lamp = ball(R, '#fff6a0', 0.14, 0, 0, 0), pup = ball(R, INK, 0.065, 0, 0, 0);
  const hoops = [0, 1, 2].map((i) => { const h = grp(R); add(h, new THREE.TorusGeometry(0.31, 0.042, 8, 28), CY).rotation.x = Math.PI / 2;
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; rod(h, NET, [cos(a) * 0.31, 0, sin(a) * 0.31], [cos(a) * 0.17, -0.25, sin(a) * 0.17], 0.015); }
    add(h, new THREE.TorusGeometry(0.17, 0.018, 6, 20), NET, 0, -0.25, 0).rotation.x = Math.PI / 2;
    return { h, arm: link(R, CY, 0.038), joint: ball(R, CY, 0.08, 0, 0, 0), y: [1.6, 1.08, 0.56][i], i }; });
  const balls = [free(ball(R, '#ffffff', 0.13, 0, 0, 0)), free(ball(R, '#ffffff', 0.13, 0, 0, 0))];
  return { G, tick(u) {
    // 0-.3 juggling; .3-.62 the drop; .64-.74 it goes out; .76-.92 builds again
    // seven stages, foot first: each grows out of the one before it
    const build = [1, 2, 3, 4, 5, 6, 7].map((n) => 1 - S(0.645 + (7 - n) * 0.013, 0.66 + (7 - n) * 0.013, u) + S(0.765 + (n - 1) * 0.022, 0.787 + (n - 1) * 0.022, u));
    const hx = X0 + 0.34;
    const jx = hx, top = 1.6;
    const fallx = key(u, [[0.3, jx], [0.38, jx + 0.02], [0.45, jx + 0.14], [0.52, jx + 0.5], [0.6, jx + 0.82]]);
    const fally = key(u, [[0.3, 2.14], [0.37, 1.6], [0.45, 1.08], [0.53, 0.56], [0.6, 0.13], [0.62, 0.26], [0.645, 0.13]]);
    const jug = (ph) => { const k = (u * 10 + ph) % 1; return { x: jx + 0.05 * sin(TAU * k), y: 1.5 + 0.66 * sin(Math.PI * k) }; };
    const a = jug(0);
    if (u < 0.3) balls[0].position.set(a.x, a.y, 0.06);
    else if (u < 0.75) balls[0].position.set(fallx, fally, 0.06);
    else balls[0].position.set(a.x, a.y, 0.06);
    size(balls[0], (1 - S(0.65, 0.7, u)) + S(0.93, 0.98, u));
    const lurch = bump(u, 0.38, 0.5), lurch2 = bump(u, 0.46, 0.58);
    const sway = 0.04 * sin(TAU * u * 5);
    const place3 = (h) => {
      let x = X0 + 0.34 + sway * (1 - h.i * 0.25), y = h.y + 0.012 * sin(TAU * u * 10 + h.i), tilt = 0.06 * sin(TAU * u * 10 + h.i);
      if (h.i === 0) { x += 0.06 * sin(TAU * u * 10) * (u < 0.3 ? 1 : 0); tilt -= 0.55 * bump(u, 0.38, 0.52); y -= 0.1 * bump(u, 0.37, 0.45); }
      if (h.i === 1) { x += key(u, [[0.36, 0], [0.41, -0.16], [0.49, 0.55], [0.58, 0.4], [0.63, 0]]); y -= 0.18 * lurch2; tilt -= 0.7 * bump(u, 0.43, 0.58); }
      if (h.i === 2) { x += key(u, [[0.44, 0], [0.48, -0.15], [0.57, 0.75], [0.62, 0.66], [0.66, 0]]); y -= 0.2 * bump(u, 0.52, 0.66); tilt -= 0.7 * bump(u, 0.5, 0.66); }
      return [x, y, tilt];
    };
    const joints = [], spots = [];
    for (const h of hoops) { const [x, y, t] = place3(h); spots[h.i] = [x, y, t]; joints[h.i] = [X0 - 0.12 + 0.3 * (x - X0 - 0.34) * 0.4 - 0.1 * lurch * (h.i === 1), y - 0.02, -0.14]; }
    const base = [X0 - 0.1, 0.12, -0.1];
    const [fk, k2, a2, k1, a1, k0, a0] = build;
    size(foot, fk);
    const stretch = (o, from, to, k) => { place(o, from, L3(from, to, max(0.001, k))); o.visible = k > 0.012; o.scale.x = o.scale.z = max(0.001, min(1, k * 3)); };
    stretch(segs[2], base, joints[2], k2); stretch(segs[1], joints[2], joints[1], k1); stretch(segs[0], joints[1], joints[0], k0);
    hoops.forEach((h) => { const [x, y, t] = spots[h.i], k = [a0, a1, a2][h.i], j = joints[h.i];
      size(h.joint, min(1, k * 4)); h.joint.position.set(...j);
      h.h.position.set(...L3(j, [x, y, 0.06], k)); h.h.rotation.z = t; size(h.h, k);
      stretch(h.arm, j, [x - 0.31 * cos(t), y - 0.31 * sin(t), 0.06], k); });
    const lx = joints[0][0] + 0.06 * sin(TAU * u * 5), ly = 2.04 - 0.12 * bump(u, 0.36, 0.64);
    const lampAt = L3(joints[0], [lx - 0.14, ly, -0.12], a0); stretch(lampStem, joints[0], [lx - 0.14, ly, -0.12], a0); lamp.position.set(...lampAt); size(lamp, a0);
    const b = balls[0].position, dx = b.x - lampAt[0], dy = b.y - lampAt[1], n = Math.hypot(dx, dy) || 1;
    pup.position.set(lampAt[0] + 0.1 * a0 * dx / n, lampAt[1] + 0.1 * a0 * dy / n, lampAt[2] + 0.11 * a0);
    size(pup, a0);
  } };
}
sketch('arch-tumble-kernel-arch', nets, 1.3, 1.13, 0, 8);

// The bookmark face: stacks itself away mid-blink, lets a blank do the errand, and comes back exactly as it was.
function mosaic() {
  const { G, R } = stage();
  const s = 0.34, g = 0.37, FX = -0.2, FY = 0.93, PX = -1.12;
  // bottom row first: it is stacked first and comes back last
  const COL = ['#ff5fa2', '#ff5fa2', '#ff5fa2', '#35d6c0', '#ffd23a', '#35d6c0', '#1c1f33', '#7fc8ff', '#1c1f33'];
  const HOME = [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]].map(([c, r]) => [FX + c * g, FY + r * g - (r === -1 && c !== 0 ? -0.0 : 0), 0]);
  const cubes = COL.map((c, i) => { const o = free(grp(R)); bx(o, c, s, s, s, 0, 0, 0); let eye = null; if (i === 6 || i === 8) eye = ball(o, '#ffffff', 0.075, 0, 0.02, s / 2 + 0.01, 1, 1, 0.5); const lid = (i === 6 || i === 8) ? bx(o, '#7fc8ff', s + 0.02, 0.19, 0.05, 0, 0.14, s / 2 + 0.035) : null; return { o, eye, lid, i }; });
  const blank = HOME.map((h) => free(bx(R, '#f2f4fa', s, s, s, 0, 0, 0)));
  const knock = free(grp(R)); ball(knock, '#ff8a2a', 0.2, 0, 0, 0); ball(knock, INK, 0.035, -0.17, 0.05, 0.09); ball(knock, INK, 0.035, -0.11, 0.05, 0.16); rod(knock, '#ffffff', [-0.1, -0.08, 0.1], [-0.3, -0.16, 0.1], 0.03); ball(knock, '#ffffff', 0.08, -0.32, -0.17, 0.1);
  const spin = rotor(knock, 0.17);
  const pop = free(grp(R)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; rod(pop, '#ffe23a', [cos(a) * 0.14, sin(a) * 0.14, 0], [cos(a) * 0.3, sin(a) * 0.3, 0], 0.03, 0.006); }
  return { G, tick(u) {
    const blink = key(u, [[0, 0], [0.1, 0], [0.15, 0.55], [0.82, 0.55], [0.87, 1.1], [0.93, 0], [1, 0]]);
    const toK = env(u, 0.14, 0.17, 0.5, 0.56);
    cubes.forEach((c, i) => {
      const go = S(0.19 + i * 0.022, 0.25 + i * 0.022, u), back = S(0.6 + (8 - i) * 0.022, 0.67 + (8 - i) * 0.022, u);
      const k = go * (1 - back);
      const h = HOME[i], slot = [PX, 0.17 + i * 0.262, 0];
      const p = L3(h, slot, k); p[1] += (i < 3 ? 0.2 : 0.1) * sin(Math.PI * k);
      p[1] += 0.014 * sin(TAU * u * 6) * (1 - k); p[2] += 0.25 * sin(Math.PI * k) * (i % 2 ? 0.4 : 1);
      // a knock: the middle row shifts to a frown
      const frown = env(u, 0.13, 0.17, 0.19, 0.24);
      if (i === 0 || i === 2) p[1] -= 0.11 * frown;
      c.o.position.set(...p); c.o.scale.set(L(1, 0.9, k), L(1, 0.76, k), 1);
      if (c.eye) { c.eye.position.x = 0.08 * (i < 9 ? toK : 0) + 0.05 * sin(TAU * u * 2) * (1 - toK); c.lid.scale.y = max(0.05, blink * 1.7); c.lid.position.y = s / 2 - 0.095 * max(0.05, blink * 1.7); c.lid.visible = blink > 0.04; }
    });
    // the blank set: grows where the face was, leans at the knocker, shoves it off, and goes
    const bk = S(0.37, 0.42, u) * (1 - S(0.56, 0.61, u));
    const lunge = key(u, [[0.42, 0], [0.45, -0.14], [0.49, 0.42], [0.53, 0.3], [0.57, 0]]);
    blank.forEach((b, i) => { const h = HOME[i]; b.position.set(h[0] + lunge, h[1], 0); size(b, bk > 0.1 ? bk : 0); });
    const kx = key(u, [[0, 1.4], [0.09, 1.4], [0.13, 0.66], [0.155, 0.86], [0.18, 0.66], [0.21, 0.9], [0.47, 0.82], [0.49, 0.96], [0.55, 1.4], [1, 1.4]]);
    const up = bump(u, 0.48, 0.58);
    knock.position.set(kx, 0.93 + 0.04 * sin(TAU * u * 9), 0.1); knock.rotation.z = -0.9 * up;
    const ks = S(0.04, 0.09, u) * (1 - S(0.52, 0.58, u));
    size(knock, ks); spin.rotation.y = TAU * u * 36;
    const hit = env(u, 0.12, 0.135, 0.145, 0.165) + env(u, 0.17, 0.185, 0.195, 0.215) + env(u, 0.475, 0.49, 0.51, 0.54);
    size(pop, hit); pop.position.set(u < 0.3 ? 0.36 : FX + g + lunge + 0.28, FY, 0.22);
  } };
}
sketch('arch-mosaic-kernel-arch', mosaic, 1.34, 1.18, 0, 9);

// The shuttered ear: shut while it sets the last block; three knocks leave one lit bead.
function ear() {
  const { G, R } = stage(0.45);
  const BR = '#e8b04a', BR2 = '#a9741f', AX = new THREE.Vector3(0.74, 0.02, 0.67).normalize();
  const HX = -0.22, HY = 1.12, HZ = -0.25;
  const head = grp(R, HX, HY, HZ);
  const H = grp(head); H.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), AX);
  const cone = add(H, new THREE.CylinderGeometry(0.56, 0.11, 0.8, 28, 1, true), BR, 0.3, 0, 0); cone.rotation.z = -Math.PI / 2;
  add(H, new THREE.TorusGeometry(0.56, 0.05, 8, 32), BR2, 0.7, 0, 0).rotation.y = Math.PI / 2;
  add(H, new THREE.CylinderGeometry(0.02, 0.36, 0.45, 20), '#5a3c10', 0.17, 0, 0).rotation.z = Math.PI / 2;
  ball(H, BR2, 0.16, -0.12, 0, 0); tube(H, BR2, [[-0.15, 0, 0], [-0.33, -0.02, 0], [-0.4, 0.14, 0], [-0.32, 0.26, 0]], 0.065); ball(H, BR2, 0.1, -0.31, 0.27, 0);
  // a plain red shutter with a white keep-out bar, hinged at the top
  const lid = grp(H, 0.73, 0.58, 0); const disc = add(lid, new THREE.CylinderGeometry(0.6, 0.6, 0.08, 28), '#e0443a', 0, -0.58, 0); disc.rotation.z = Math.PI / 2; bx(lid, '#ffffff', 0.05, 0.19, 0.82, 0.05, -0.58, 0);
  ball(H, BR2, 0.08, 0.72, 0.6, 0);
  // one lamp, on top of the horn
  const LP = [HX + AX.x * 0.5, HY + 0.93, HZ + AX.z * 0.5];
  const post = link(R, BR2, 0.045); const bulb = ball(R, '#5a5468', 0.17, ...LP); bulb.material = bulb.material.clone(); const DIM = new THREE.Color('#5a5468'), LIT = new THREE.Color('#fff36a');
  const rays = free(grp(R, ...LP)); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.2; rod(rays, '#fff36a', [cos(a) * 0.23, sin(a) * 0.23, 0], [cos(a) * 0.36, sin(a) * 0.36, 0], 0.024); }
  const tri = [[0.42, 0.3], [-0.4, 0.22], [-0.02, -0.45]].map(([x, z]) => ({ x, z, leg: link(R, '#b9c0cd', 0.05), foot: ball(R, '#b9c0cd', 0.09, 0, 0, 0, 1.2, 0.6, 1.2) })); const hub = ball(R, '#b9c0cd', 0.14, 0, 0, 0), stem = link(R, '#b9c0cd', 0.07);
  // the delicate work: a tall leaning stack on a bench of its own, and two gloved hands to finish it
  const BX = -1.24, BZ = 0.42, TOP = 0.34, bench = grp(R, BX, 0, BZ); bx(bench, '#8a93a8', 0.7, 0.08, 0.42, 0, TOP - 0.04, 0); for (const x of [-0.27, 0.27]) rod(bench, '#8a93a8', [x, 0, 0], [x, TOP - 0.05, 0], 0.045);
  const cols = ['#35d6c0', '#ff5fa2', '#8ee04a', '#ffe23a'], BK = 0.2;
  const stack = cols.map((c) => free(bx(R, c, BK, BK * 0.9, BK, 0, 0, 0)));
  const hands = [-1, 1].map((s) => ({ s, arm: link(R, '#c8d2e0', 0.035), elbow: ball(R, '#c8d2e0', 0.05, 0, 0, 0), hand: ball(R, '#ffffff', 0.085, 0, 0, 0, 0.8, 1.2, 1) }));
  const glint = free(grp(R)); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + 0.6; rod(glint, '#ffffff', [cos(a) * 0.08, sin(a) * 0.08, 0], [cos(a) * 0.2, sin(a) * 0.2, 0], 0.022); }
  const callers = ['#ff5a4a', '#4fb4ff', '#8ee04a'].map((c, i) => { const o = free(grp(R)); ball(o, c, 0.16, 0, 0, 0); for (const s of [-1, 1]) { ball(o, '#ffffff', 0.055, -0.08 + s * 0.05, 0.04, 0.14); ball(o, INK, 0.03, -0.1 + s * 0.05, 0.04, 0.18); } const h = grp(o, -0.06, -0.04, 0.1); rod(h, '#e8eef8', [0, 0, 0], [-0.2, 0.06, 0], 0.028); bx(h, '#e8eef8', 0.1, 0.2, 0.12, -0.23, 0.07, 0); return { o, h, i, spin: rotor(o, 0.14) }; });
  const marks = [0, 1, 2].map((i) => { const g = free(grp(R)); for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + i * 0.5; rod(g, '#ffffff', [cos(a) * 0.13, sin(a) * 0.13, 0], [cos(a) * 0.3, sin(a) * 0.3, 0], 0.028); } return g; });
  const toot = [0, 1, 2].map(() => free(add(R, new THREE.TorusGeometry(0.27, 0.04, 6, 28), '#fff6c0')));
  const KNOCK = [0.25, 0.37, 0.49];
  return { G, tick(u) {
    const shut = key(u, [[0, 0], [0.12, 0], [0.145, -0.06], [0.185, 1.05], [0.2, 1], [0.66, 1], [0.69, 1.03], [0.735, -0.08], [0.76, 0], [1, 0]]);
    lid.rotation.z = 2.2 * (1 - shut);
    const flinch = KNOCK.reduce((s, t) => s + bump(u, t - 0.005, t + 0.035), 0), blast = bump(u, 0.735, 0.82);
    head.position.set(HX - AX.x * (0.06 * flinch + 0.1 * blast), HY + 0.012 * sin(TAU * u * 9) - 0.025 * flinch, HZ - AX.z * (0.06 * flinch + 0.1 * blast));
    head.rotation.set(0, 0.12 * sin(TAU * u * 2) * (1 - env(u, 0.1, 0.16, 0.8, 0.9)), 0.07 * sin(TAU * u * 3) * (1 - shut) + 0.08 * blast);
    head.scale.setScalar(1 + 0.1 * blast);
    const hp = [HX - 0.05, 0.56, HZ]; hub.position.set(...hp); tri.forEach((t) => { const foot = [HX + t.x, 0.05, HZ + t.z]; place(t.leg, hp, foot); t.foot.position.set(...foot); });
    place(stem, hp, [head.position.x, head.position.y - 0.13, head.position.z]);
    place(post, [head.position.x + AX.x * 0.5, head.position.y + 0.4, head.position.z + AX.z * 0.5], LP);
    // the lamp: on at the first knock, and nothing more happens to it however many follow
    const lit = S(0.25, 0.27, u) * (1 - S(0.75, 0.79, u));
    bulb.material.color.copy(DIM).lerp(LIT, lit); bulb.scale.setScalar(1 + 0.25 * lit + 0.35 * bump(u, 0.25, 0.3)); size(rays, lit * (1 + 0.3 * bump(u, 0.25, 0.3)));
    // the stack sways until the last block is set
    const place_ = key(u, [[0, 0], [0.16, 0], [0.34, 0.5], [0.46, 0.56], [0.6, 1], [1, 1]]);
    const sway = sin(TAU * u * 14) * (0.012 + 0.03 * env(u, 0.3, 0.4, 0.55, 0.6)) * (1 - S(0.6, 0.64, u));
    const topple = S(0.9, 0.95, u);                                        // the finished work goes off the bench, and a new top block waits
    stack.forEach((b, i) => {
      const hgt = TOP + BK * 0.45 + i * BK * 0.9, off = [0, 0.04, -0.035, 0.015][i];
      if (i < 3) { b.position.set(BX + off + sway * i, hgt, BZ); b.rotation.z = -sway * i; }
      else {
        const from = [BX + 0.4, TOP + BK * 0.45, BZ], to = [BX + off + sway * i, hgt, BZ];
        const p = u < 0.9 ? L3(from, to, place_) : L3(to, from, topple); p[1] += 0.5 * sin(Math.PI * (u < 0.9 ? place_ : topple)); b.position.set(...p); b.rotation.z = -sway * 3 * place_;
      }
    });
    const busy = env(u, 0.1, 0.16, 0.62, 0.68);
    const top = stack[3].position;
    hands.forEach((h) => {
      const rest = [HX - 0.42 + h.s * 0.12, 0.62, HZ + 0.45 + h.s * 0.1], hold = [top.x + h.s * 0.17, top.y + 0.01, top.z + 0.06];
      const p = L3(rest, hold, busy), sh = [head.position.x - 0.12, head.position.y - 0.28, head.position.z + 0.2 + h.s * 0.08];
      const el = [(sh[0] + p[0]) / 2 + 0.05 * h.s, (sh[1] + p[1]) / 2 + 0.2, (sh[2] + p[2]) / 2];
      place(h.arm, sh, el); h.hand.position.set(...p); h.elbow.position.set(...el);
      if (!h.fore) h.fore = link(R, '#c8d2e0', 0.03); place(h.fore, el, p);
    });
    glint.position.set(BX + 0.2, TOP + BK * 3.9, BZ + 0.15); size(glint, bump(u, 0.605, 0.69) * 1.2);
    // three callers, one knock each, then they wait; one answer serves all
    const front = new THREE.Vector3(0.8, 0, 0).applyQuaternion(H.quaternion).add(head.position);
    for (const c of callers) {
      const t = KNOCK[c.i], wait = [HX + 1.56, 1.66 - c.i * 0.56, 0.35 + c.i * 0.12], hit = [front.x + 0.34, front.y + [0.22, -0.02, -0.26][c.i], front.z + 0.12];
      const come = S(t - 0.085, t - 0.012, u), back = S(t + 0.012, t + 0.085, u), leave = S(0.83, 0.935, u), arrive = S(t - 0.14, t - 0.085, u);
      const p = L3(L3(wait, hit, come), wait, back);
      p[0] += 0.12 * (1 - arrive) + 0.08 * leave; p[1] += 0.75 * leave * leave + 0.02 * sin(TAU * u * 8 + c.i * 2) - 0.12 * bump(u, 0.79, 0.84);
      c.o.position.set(...p); size(c.o, arrive * (1 - S(0.9, 0.95, u)));
      const swing = bump(u, t - 0.03, t + 0.03);
      c.h.rotation.z = -0.7 * come * (1 - back) + 1.1 * swing; c.o.rotation.z = -0.22 * bump(u, t + 0.005, t + 0.06) + 0.25 * bump(u, 0.79, 0.84);
      c.spin.rotation.y = TAU * (u * 40 + c.i / 3);
      const m_ = marks[c.i]; m_.position.set(hit[0] - 0.26, hit[1], hit[2] + 0.22); size(m_, bump(u, t - 0.015, t + 0.055) * 1.1);
    }
    toot.forEach((o, i) => { const k = S(0.735 + i * 0.018, 0.835 + i * 0.018, u); size(o, env(u, 0.735 + i * 0.018, 0.755 + i * 0.018, 0.815 + i * 0.018, 0.84 + i * 0.018) * (0.7 + 0.9 * k)); o.position.copy(front).addScaledVector(AX, 0.08 + 0.55 * k); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), AX); });
  } };
}
sketch('arch-shutter-kernel-arch', ear, 1.46, 1.1, 0, 10);

// The flip sign: a picture taken mid-flip is half of each number, so it is torn up and taken again.
function sign() {
  const { G, R } = stage(0.4);
  const FONT = { '1': ['0110', '0010', '0010', '0010', '0010', '0111'], '2': ['1110', '0001', '0001', '0110', '1000', '1111'], '7': ['1111', '0001', '0010', '0010', '0100', '0100'], '4': ['1001', '1001', '1111', '0001', '0001', '0001'] };
  /** the top (rows 0-2) or bottom (rows 3-5) half of a number, as blocks on a face looking +z, centred on the flap's middle line */
  const halfDigit = (p, n, top, c, u = 0.09, z = 0.03) => { const g = grp(p, 0, 0, z); for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) if (FONT[n][r + (top ? 0 : 3)][k] === '1') bx(g, c, u, u, 0.02, (k - 1.5) * u, top ? (2.5 - r) * u : -(r + 0.5) * u, 0); return g; };
  const B = grp(R, -0.45, 0, 0), h = 0.32, w = 0.48, BOARD = '#232838', WHITE = '#fff6dc';
  const frame = grp(B, 0, 1.12, 0);
  bx(frame, '#35d6c0', 1.14, 0.08, 0.2, 0, h + 0.06, 0); bx(frame, '#35d6c0', 1.14, 0.08, 0.2, 0, -h - 0.06, 0); for (const x of [-0.53, 0, 0.53]) bx(frame, '#35d6c0', 0.08, 0.72, 0.2, x, 0, 0);
  const cols = [-0.265, 0.265].map((x, i) => {
    const c = grp(frame, x, 0, 0); const pair = [['1', '2'], ['7', '4']][i];
    const sides = [pair[0], pair[1]];
    const up = sides.map((n) => { const g = grp(c, 0, 0, 0); bx(g, BOARD, w - 0.03, h - 0.02, 0.03, 0, h / 2, 0); halfDigit(g, n, true, WHITE); return g; });
    const dn = sides.map((n) => { const g = grp(c, 0, 0, 0); bx(g, BOARD, w - 0.03, h - 0.02, 0.03, 0, -h / 2, 0); halfDigit(g, n, false, WHITE); return g; });
    const flap = grp(c, 0, 0, 0.06); const card = bx(flap, '#3a415a', w - 0.03, h - 0.02, 0.025, 0, h / 2, 0);
    const front = sides.map((n) => halfDigit(flap, n, true, WHITE, 0.09, 0.022)), rear = sides.map((n) => { const g = grp(flap); g.rotation.x = Math.PI; halfDigit(g, n, false, WHITE, 0.09, 0.022); return g; });
    return { up, dn, flap, front, rear, i };
  });
  const posts = [-0.36, 0.36].map((x) => ({ x, a: link(B, '#b9c0cd', 0.055), b: link(B, '#b9c0cd', 0.055), k: ball(B, '#35d6c0', 0.09, 0, 0, 0), f: ball(B, '#b9c0cd', 0.12, x, 0.05, 0, 1.4, 0.5, 1.3) }));
  const lamp = ball(frame, '#46303a', 0.12, 0, h + 0.2, 0); lamp.material = lamp.material.clone(); const OFF = new THREE.Color('#46303a'), ON = new THREE.Color('#ffb02e');
  const rays = grp(frame, 0, h + 0.2, 0); for (let i = 0; i < 5; i++) { const a = 0.3 + i / 4 * (Math.PI - 0.6); rod(rays, '#ffd84a', [cos(a) * 0.18, sin(a) * 0.18, 0], [cos(a) * 0.3, sin(a) * 0.3, 0], 0.024, 0.008); }
  // the camera grows out of the same frame
  const cam = grp(R); const lens = grp(cam); bx(lens, '#e05a70', 0.36, 0.32, 0.26, 0, 0, 0); rod(lens, '#10131c', [-0.16, 0, 0], [-0.29, 0, 0], 0.12); rod(lens, '#9fd8e8', [-0.29, 0, 0], [-0.3, 0, 0], 0.075); ball(lens, '#ffffff', 0.05, -0.02, 0.19, 0.06);
  const flash = grp(lens, -0.04, 0.3, 0.1); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; rod(flash, '#ffffff', [cos(a) * 0.09, sin(a) * 0.09, 0], [cos(a) * 0.3, sin(a) * 0.3, 0], 0.035, 0.008); }
  const st1 = link(R, '#35d6c0', 0.05), st2 = link(R, '#35d6c0', 0.05), sk = ball(R, '#35d6c0', 0.085, 0, 0, 0);
  const photo = (top, bot) => { const o = free(grp(R)); const halves = [1, 0].map((isTop) => { const g = grp(o); bx(g, '#ffffff', 0.64, 0.27, 0.03, 0, isTop ? 0.135 : -0.135, 0); const d = isTop ? top : bot; [0, 1].forEach((i) => { const q = grp(g, (i - 0.5) * 0.27, isTop ? 0.012 : -0.012, 0); halfDigit(q, d[i], !!isTop, '#232838', 0.053, 0.022); }); return g; }); return { o, halves }; };
  const clip = link(R, '#c8d2e0', 0.024);
  const bad = photo(['2', '4'], ['1', '7']), good = photo(['2', '4'], ['2', '4']);
  return { G, tick(u) {
    // two flips a loop: 17 becomes 24 early, and back again at the end
    const f1 = S(0.1, 0.34, u), f2 = S(0.86, 0.98, u);
    const at24 = f1 >= 1 && f2 <= 0;
    const prog = u < 0.6 ? f1 : f2, from = u < 0.6 ? 0 : 1, to = 1 - from;
    for (const c of cols) {
      const k = min(1, max(0, prog * 1.25 - c.i * 0.25));
      const moving = k > 0.001 && k < 0.999;
      const shownUp = k > 0.001 ? to : from, shownDn = k < 0.999 ? from : to;
      c.up.forEach((g, n) => (g.visible = n === shownUp)); c.dn.forEach((g, n) => (g.visible = n === shownDn));
      c.flap.visible = moving; c.flap.rotation.x = Math.PI * k;
      c.front.forEach((g, n) => (g.visible = n === from && k < 0.5)); c.rear.forEach((g, n) => (g.visible = n === to && k >= 0.5));
    }
    const busy = env(u, 0.09, 0.11, 0.33, 0.36) + env(u, 0.85, 0.87, 0.97, 0.99);
    lamp.material.color.copy(OFF).lerp(ON, busy); lamp.scale.setScalar(1 + 0.3 * busy); size(rays, busy * (1 + 0.15 * sin(TAU * u * 24)));
    const fidget = bump(u, 0.04, 0.1) + bump(u, 0.8, 0.86);
    const sway = 0.03 * sin(TAU * u * 4) + 0.06 * fidget * sin(TAU * u * 30);
    frame.position.set(sway, 1.12 - 0.07 * fidget + 0.012 * sin(TAU * u * 8), 0);
    for (const p of posts) { const topP = [p.x + sway, frame.position.y - h - 0.08, 0], knee = [p.x * 1.3 + sway * 0.4, 0.38 - 0.03 * fidget, 0.02], ft = [p.x, 0.07, 0]; place(p.a, topP, knee); place(p.b, knee, ft); p.k.position.set(...knee); }
    // the camera: cranes, snaps in mid-flip, reads the lamp, tears up, waits, snaps again
    const peer = key(u, [[0, 0], [0.12, 0], [0.19, 1], [0.24, 0.8], [0.34, 0], [0.5, 0], [0.56, 1], [0.62, 0.6], [0.72, 0], [1, 0]]);
    const up = env(u, 0.34, 0.39, 0.42, 0.46);
    const C = [0.98 - 0.24 * peer, 1.2 + 0.18 * up + 0.04 * sin(TAU * u * 6) - 0.04 * peer, 0.16];
    lens.position.set(...C); lens.rotation.set(0, -0.12 - 0.2 * peer, -0.42 * up + 0.1 * peer + 0.06 * sin(TAU * u * 3));
    const root = [-0.45 + 0.53 + sway, 1.12 - h - 0.06, 0], elbow = [0.82 - 0.06 * peer, 0.62 + 0.1 * up, 0.14];
    place(st1, root, elbow); sk.position.set(...elbow); place(st2, elbow, [C[0], C[1] - 0.15, C[2]]);
    size(flash, env(u, 0.195, 0.215, 0.23, 0.27) + env(u, 0.565, 0.585, 0.6, 0.64));
    // first print: out of the camera, held up, torn in two
    const out1 = S(0.23, 0.33, u), tear = S(0.42, 0.52, u);
    const slot = [C[0] - 0.02, C[1] - 0.14, 0.34], show = [C[0] - 0.04, C[1] - 0.58, 0.42];
    const fall = S(0.44, 0.53, u);
    bad.o.position.set(...L3(L3(slot, show, out1), [show[0], 0.54, 0.4], fall * fall)); size(bad.o, out1 * (1 - S(0.52, 0.57, u)) * 1.12);
    bad.halves[0].position.set(-0.24 * tear, 0.14 * tear, 0); bad.halves[0].rotation.z = 0.6 * tear;
    bad.halves[1].position.set(0.2 * tear, -0.2 * tear, 0); bad.halves[1].rotation.z = -0.5 * tear;
    const out2 = S(0.6, 0.68, u), away = S(0.78, 0.84, u);
    good.o.position.set(...L3(L3(slot, show, out2), slot, away)); size(good.o, out2 * (1 - away) * 1.12);
    const held = max(out1 * (1 - S(0.42, 0.44, u)), out2 * (1 - away)), at = u < 0.56 ? bad.o.position : good.o.position;
    place(clip, [C[0], C[1] - 0.12, 0.2], [at.x, at.y + 0.14, at.z]); clip.visible = held > 0.05; clip.scale.x = clip.scale.z = max(0.001, min(1, held * 2)); if (held <= 0.05) clip.scale.y = 0.001;
  } };
}
sketch('arch-sign-kernel-arch', sign, 1.24, 0.8, 0, 9);

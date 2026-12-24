// Set f1: four critters cut down to their one beat. Each starts from the critter's own code (e1, e2, a3, d3).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as SG from '../lib/signs.js';

const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t));
const bump = (t, a, b) => sin(PI * S(a, b, t));
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const free = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const glow = (o, c) => { o.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); return o; };
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.025));
/** an eye looking along +z */
const eye = (p, x, y, z, r = 0.1) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.45, 1, 1, 0.6); return { e, q }; };

// ================= bytecode: the comment wringer. Coloured lines (code) go through its mouth; grey // lines pop out at the side into a bin
function wringer() {
  const G = new THREE.Group(), R = grp(G, -0.2, 0, 0.12); R.rotation.y = 0.55;
  const IRON = '#56627f', WOOD = '#c98a4a', ROLL = '#e2a65c', RED = '#d8452f', PAPER = '#fbf7e8', COL = ['#2f6fe0', '#f0503a', '#1f9e55'];
  const NIP = 0.98, TOP = 1.72, LOW = 0.32, r = 0.19, STEP = 0.48, LAP = 3 * STEP, B = grp(R);
  for (const s of [-1, 1]) { rod(B, IRON, [s * 0.6, 0.1, 0], [s * 0.6, 1.78, 0], 0.09, 0.075); ball(B, WOOD, 0.15, s * 0.62, 0.075, 0.05, 1.2, 0.5, 1.4); ball(B, IRON, 0.1, s * 0.6, 1.78, 0); }
  for (const y of [TOP, LOW]) { rod(B, WOOD, [-0.62, y, -r], [0.62, y, -r], 0.05); rod(B, PAPER, [-0.42, y, -r], [0.42, y, -r], r - 0.004); for (const s of [-1, 1]) { rod(B, WOOD, [s * 0.42, y, -r], [s * 0.46, y, -r], r + 0.035); rod(B, IRON, [s * 0.6, y, 0], [s * 0.6, y, -r], 0.05); } }
  bx(B, PAPER, 0.84, TOP - LOW, 0.012, 0, (TOP + LOW) / 2, -0.006);
  const rolls = [0.15, -0.16].map((z) => { const h = grp(B, 0, NIP, z), g = grp(h); g.userData.h = h; rod(h, ROLL, [-0.56, 0, 0], [0.56, 0, 0], 0.13); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; rod(g, '#a8682e', [-0.52, cos(a) * 0.12, sin(a) * 0.12], [0.52, cos(a) * 0.12, sin(a) * 0.12], 0.022); } return g; });
  for (const s of [-1, 1]) ball(B, IRON, 0.16, s * 0.6, NIP, 0.08, 0.7, 1, 1.4);
  const wheel = grp(B, -0.84, NIP, 0.1); rod(B, IRON, [-0.6, NIP, 0.06], [-0.84, NIP, 0.06], 0.05); ring(wheel, RED, 0.2, 0.04, 0, 0, 0); for (let k = 0; k < 2; k++) { const a = k / 2 * PI; rod(wheel, RED, [cos(a) * -0.2, sin(a) * -0.2, 0], [cos(a) * 0.2, sin(a) * 0.2, 0], 0.028); }
  const eyes = [-1, 1].map((s) => { const g = grp(B, s * 0.6, 1.42, 0.13); ball(g, PALE, 0.19, 0, 0, 0); const p = ball(g, INK, 0.1, 0, 0, 0.12); return { g, p }; });
  const put = (o, d, down) => { const run = down ? NIP - LOW : TOP - NIP, a = max(0, d - run) / r, y = down ? LOW : TOP, k = down ? -1 : 1; if (a > 0) { o.position.set(0, y + k * r * sin(a), -r + r * cos(a)); o.rotation.x = -k * a; } else { o.position.set(0, NIP + k * d, 0); o.rotation.x = 0; } o.visible = a < 2.6; };
  const wrap = (v) => ((v % LAP) + LAP) % LAP;
  const line = (i) => { const g = free(grp(B)), w = [0.6, 0.44, 0.6][i % 3]; bx(g, COL[i % 3], w, 0.13, 0.03, w / 2 - 0.32, 0, 0.012); return g; }, code = [0, 1, 2].map(line), clean = [0, 1, 2, 3, 4, 5].map(line);
  const note = (p = B, NOTE = '#7b8397') => { const g = free(grp(p)); for (const x of [-0.27, -0.13]) rod(g, NOTE, [x - 0.04, -0.09, 0.02], [x + 0.04, 0.09, 0.02], 0.028); tube(g, NOTE, [[-0.01, -0.04, 0.02], [0.06, 0.04, 0.02], [0.13, -0.04, 0.02], [0.2, 0.04, 0.02], [0.27, -0.04, 0.02]], 0.026); return g; }, notes = [0, 1, 2].map(() => note()), shed = [0, 1, 2].map(() => note(B, '#b9c1d6'));
  // the bin, marked for what goes in it
  const BXX = 1.16, bin = free(grp(R, BXX, 0, 0.12)); add(bin, new THREE.CylinderGeometry(0.31, 0.24, 0.42, 14, 1, true), '#8a63b8', 0, 0.21, 0); const lip = ring(bin, '#b48ae0', 0.31, 0.035, 0, 0.42, 0); lip.rotation.x = PI / 2; add(bin, new THREE.CylinderGeometry(0.29, 0.24, 0.3, 14), '#3a2a52', 0, 0.17, 0);
  for (const x of [-0.07, 0.07]) rod(bin, '#f4ecff', [x - 0.045, 0.1, 0.275], [x + 0.045, 0.32, 0.31], 0.034);
  const heap = [[0.02, 0.56, 0.02, 0.75]].map(([x, y, z, a]) => { const o = note(bin, '#b9c1d6'); o.position.set(x, y, z); o.rotation.z = a; o.scale.setScalar(1.15); return { o, y, a }; });
  return { G, tick(u) {
    const q = u * 3, n = floor(q), f = q - n, P = STEP * (n + f + 0.12 * sin(TAU * f)), chew = S(0.28, 0.42, f) * (1 - S(0.58, 0.72, f)); // slow while it squeezes one out
    code.forEach((o, j) => put(o, wrap(j * STEP - P), false)); clean.forEach((o, j) => put(o, wrap(P / 2 - j * STEP / 2), true));
    let look = 0, jolt = 0; notes.forEach((o, j) => { const d = wrap((j + 0.5) * STEP - P), at = (j + 0.42) / 3, k = ((u - at) % 1 + 1) % 1; // k: time since this one reached the mouth
      put(o, d, false); if (k < 0.5) o.visible = false;
      const out = S(0, 0.05, k), slide = S(0.02, 0.17, k), fall = min(1, max(0, (k - 0.1) / 0.1)), s = shed[j]; look = max(look, S(0, 0.05, k) * (1 - S(0.2, 0.28, k))); jolt = max(jolt, bump(k, 0.18, 0.28));
      s.visible = k < 0.24; s.position.set(L(0.3, BXX, slide), L(NIP, 0.5, fall * fall) + 0.2 * sin(PI * S(0.03, 0.17, k)), 0.4 * out - 0.28 * fall); s.rotation.z = -1.3 * S(0.06, 0.2, k); s.scale.setScalar(1.15 - 0.85 * S(0.19, 0.24, k)); });
    heap.forEach(({ o, y, a }, i) => { o.position.y = y + 0.07 * jolt; o.rotation.z = a + (i ? -0.2 : 0.2) * jolt; });
    const turn = P / LAP * TAU; rolls[0].rotation.x = -turn * 2; rolls[1].rotation.x = turn * 2; wheel.rotation.z = -turn;
    B.scale.set(1 + 0.03 * chew, 1 - 0.04 * chew, 1); rolls[0].userData.h.position.z = 0.15 + 0.03 * chew * sin(f * TAU * 6);
    eyes.forEach(({ g, p }) => { g.scale.y = 1 - 0.45 * chew * (1 - look); p.position.set(0.07 * look, 0.05 * (1 - look) - 0.07 * look, 0.12); });
  } };
}
sketch('comment-mangle-bytecode--quick', wringer, 1.26, 0.92, 0, 3.9);

// ================= jit: the shears, always at the loose thread. Snip, it drops, more comes down, snip
function shears() {
  const T = 2.6, SNIP = 0.9, G = new THREE.Group(), R = grp(G); R.rotation.y = 0.4;
  R.position.set(-0.03, 0, 0); const RED = '#d8432f', IRON = '#6b5888', TOP = 1.62, BX = -0.5, GX = 0.2, CUT = 1.02, GREY = '#a3a0b4', PX = 0.6;
  const floorP = free(grp(R)); bx(floorP, '#4a3d60', 2.3, 0.08, 0.9, 0, -0.04, 0);
  const beam = free(grp(R)); rod(beam, IRON, [-1.0, 0, 0], [-1.0, TOP + 0.04, 0], 0.055); rod(beam, IRON, [-1.0, TOP, 0], [GX + 0.22, TOP, 0], 0.055); for (const x of [BX, GX]) ball(beam, '#f08a2c', 0.085, x, TOP - 0.02, 0);
  const live = grp(R, BX, TOP - 0.03, 0); glow(rod(live, '#ffc23c', [0, 0, 0], [0, -0.42, 0], 0.035), '#ffc23c'); rod(live, '#8a6a3c', [0, -0.38, 0], [0, -0.52, 0], 0.085); const bulb = glow(ball(live, '#ffe680', 0.2, 0, -0.69, 0, 1, 1.08, 1), '#ffe680'); glow(ball(live, '#fffbe0', 0.09, -0.03, -0.66, 0.14), '#fffbe0');
  const LEN = 0.62, stub = free(grp(R, GX, TOP - 0.03, 0)), dead = free(grp(R)), shape = [[0, 0, 0], [0.05, -0.16, 0], [-0.06, -0.33, 0], [0.05, -0.5, 0], [0, -LEN, 0]];
  tube(stub, GREY, [[0, 0, 0], [0.04, -0.2, 0], [-0.04, -0.4, 0], [0, CUT - TOP + 0.03, 0]], 0.036); tube(dead, GREY, shape, 0.036);
  // earlier snippets lie about
  for (const [x, z, a, k] of [[0.72, 0.36, -0.4, 0.6]]) { const g = free(grp(R, x, 0.036, z)); g.rotation.set(PI / 2, 0, a + PI / 2); tube(g, GREY, shape.map(([p, q]) => [p, q * k, 0]), 0.034); }
  const Piv = grp(R, PX, 0.6, 0);
  const half = (s) => { const g = grp(Piv, 0, 0, s * 0.034); const bl = add(g, new THREE.ConeGeometry(0.125, 0.78, 4), '#e6eef8', s * 0.03, 0.38, 0); bl.scale.z = 0.3; bx(g, '#8fa0b8', 0.04, 0.46, 0.035, 0, 0.22, 0); rod(g, RED, [0, 0, 0], [-s * 0.21, -0.33, 0], 0.07); ring(g, RED, 0.15, 0.062, -s * 0.24, -0.46, 0); return g; };
  const A = half(1), B = half(-1); ball(Piv, '#ffd45a', 0.09, 0, 0, 0.07);
  const face = grp(Piv, 0, 0, 0.12), eyes = [-1, 1].map((s) => eye(face, s * 0.125, 0.05, 0, 0.12));
  return { G, tick(u) {
    const t = u * T;
    const open = kf(t, [[0, 0.35], [0.6, 1], [0.76, 1], [SNIP, 0], [1.35, 0], [T, 0.35]]), kick = bump(t, SNIP, SNIP + 0.35);
    A.rotation.z = -0.02 - 0.44 * open; B.rotation.z = 0.02 + 0.44 * open;
    const lean = 0.72 - 0.16 * env(t, 1.0, 1.5, 1.9, T) + 0.08 * kick; Piv.rotation.z = lean;
    let foot = 9; for (const [g, s] of [[A, 1], [B, -1]]) { const a = g.rotation.z + lean; foot = min(foot, -s * 0.24 * sin(a) - 0.46 * cos(a)); }
    Piv.position.y = -foot + 0.212; face.rotation.z = -lean * 0.75;
    const down = env(t, SNIP + 0.05, SNIP + 0.2, 1.6, 1.9);
    eyes.forEach(({ e, q }) => { q.position.set(-0.055, 0.02 - 0.06 * down, 0.055); e.scale.y = blink(u, 0.78) * (1 - 0.4 * env(t, 0.7, 0.8, SNIP + 0.05, SNIP + 0.2)); });
    live.rotation.z = 0.04 * sin(u * TAU); 
    // the cut piece drops and lies down; then more of the thread comes down
    const fall = min(1, max(0, (t - SNIP) / 0.34)), lie = S(SNIP + 0.16, SNIP + 0.42, t), cut = t >= SNIP && t < 1.72, sway = 0.035 * sin(u * TAU); stub.rotation.z = sway; const cx = GX + sin(sway) * (TOP - CUT - 0.03);
    if (cut) { dead.visible = true; dead.position.set(cx - 0.1 * lie, L(CUT, 0.62, fall * fall) - 0.58 * lie, 0.16 * lie); dead.rotation.set(0, 0, sway * (1 - lie) - PI / 2 * lie); dead.scale.setScalar(max(0.001, 1 - S(1.5, 1.72, t))); }
    else { const k = t < SNIP ? S(-0.75, 0.25, t) : S(1.85, 2.85, t); dead.visible = k > 0.03; dead.position.set(cx, CUT, 0); dead.rotation.set(0, 0, sway); dead.scale.set(1, max(0.001, k), 1); }
  } };
}
sketch('sweep-shears-linker--quick', shears, 1.12, 0.78, 0, 2.6);

// ================= linker: the cuckoo. The parent holds out a worm to its own chick; the huge one in the same nest gets there first
function bird(p, k, body, wing) {
  const O = grp(p), R = grp(O); O.scale.setScalar(k); ball(R, body, 0.17, 0, 0, 0, 1.15, 1, 1); const H = grp(R, 0.12, 0.19, 0); ball(H, body, 0.125, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.035, s * 0.098); ball(e, PALE, 0.05, 0, 0, 0); ball(e, INK, 0.03, 0.02, 0, s * 0.03); return e; });
  const jaws = [1, -1].map((d) => { const g = grp(H, 0.09, -0.02, 0), c = add(g, new THREE.ConeGeometry(0.055, 0.15, 8), '#f08a2c', 0.075, d * 0.012, 0); c.rotation.z = -PI / 2; c.scale.set(0.5, 1, 1.1); return g; });
  const wings = [-1, 1].map((s) => { const w = grp(R, -0.02, 0.03, s * 0.15); ball(w, wing, 0.11, -0.04, 0, s * 0.02, 1.35, 0.7, 0.5); return w; });
  return { O, R, H, eyes, wings, open(v) { jaws[0].rotation.z = 0.6 * v; jaws[1].rotation.z = -0.6 * v; } };
}
function cuckoo() {
  const T = 3.2, SNAP = 1.3, G = new THREE.Group(), R = grp(G, -0.38, 0, 0.18); R.rotation.y = 0.36;
  const LILAC = '#a986e0', DEEP = '#7a55b8', YEL = '#f5cb45', BROWN = '#a8702a', WORM = '#ff7f9e', STRAW = '#c08a48';
  free(bx(R, '#4a3428', 2.6, 0.07, 1.1, 0.42, -0.035, 0));
  const HX = 0.64, HZ = 0.12; ball(free(grp(R)), '#20140e', 0.12, HX, 0, HZ, 1, 0.12, 0.8);
  // one nest for both
  const NX = -0.24, nest = grp(R, NX, 0, 0); for (let i = 0; i < 3; i++) { const o = ring(nest, i % 2 ? '#8a5a30' : STRAW, 0.46 + i * 0.03, 0.075, 0, 0.07 + i * 0.085, 0); o.rotation.x = PI / 2 + (i - 1) * 0.05; } ball(nest, '#6a4424', 0.46, 0, 0.1, 0, 1, 0.25, 1);
  // the big chick: one plain colour, one curl of down, a beak that is mostly mouth
  const Q = grp(R, NX - 0.2, 0.55, -0.06); ball(Q, LILAC, 0.45, 0, 0, 0, 1, 1, 0.95); const stubs = [-1, 1].map((s) => { const w = grp(Q, -0.08, 0.04, s * 0.4); ball(w, DEEP, 0.16, -0.03, -0.04, s * 0.02, 1.1, 0.8, 0.5); return w; });
  const H = grp(Q, 0.08, 0.56, 0); ball(H, LILAC, 0.35, 0, 0, 0); tube(H, DEEP, [[-0.05, 0.3, 0], [-0.07, 0.43, 0], [0.0, 0.52, 0], [0.08, 0.48, 0], [0.06, 0.41, 0]], 0.045);
  const big = [-1, 1].map((s) => { const e = grp(H, 0.1, 0.09, s * 0.245); ball(e, PALE, 0.12, 0, 0, 0); ball(e, INK, 0.075, 0.035, 0, s * 0.065); return e; });
  const jaws = [1, -1].map((d) => { const g = grp(H, 0.24, -0.07, 0), c = add(g, new THREE.ConeGeometry(0.2, 0.42, 12), '#ffb62e', 0.2, d * 0.03, 0); c.rotation.z = -PI / 2; c.scale.set(0.34, 1, 1.05); const r = add(g, new THREE.ConeGeometry(0.165, 0.35, 12), '#e0304a', 0.18, d * -0.018, 0); r.rotation.z = -PI / 2; r.scale.set(0.3, 1, 1.05); return g; });
  const gape = ball(H, '#b01c38', 0.17, 0.27, -0.07, 0);
  const lump = ball(Q, LILAC, 0.2, 0.2, 0.3, 0);
  const own = bird(R, 1.15, YEL, BROWN), mum = bird(R, 1.75, YEL, BROWN); ball(mum.H, BROWN, 0.115, -0.025, 0.05, 0, 1.02, 0.7, 1.05); rod(mum.R, BROWN, [-0.13, 0, 0], [-0.31, 0.07, 0], 0.06, 0.035);
  const legs = [-1, 1].map(() => link(R, '#f08a2c', 0.028)), MX = 1.2; for (const s of [-1, 1]) ball(R, '#f08a2c', 0.06, MX - 0.03, 0.025, HZ + s * 0.11, 1.6, 0.5, 1);
  const worm = free(grp(R)), W = Array.from({ length: 8 }, () => ball(worm, WORM, 0.05, 0, 0, 0)), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const at = (o, v) => R.worldToLocal(o.localToWorld(v));
  return { G, tick(u) {
    const t = u * T;
    // the parent: down for a worm, up with it, down for the next
    const peck = t < 1.5 ? 1 - S(0.12, 0.55, t) : S(2.45, 2.95, t), tug = 0.06 * sin(t * 26) * env(t, 2.95, 3.0, 3.15, 3.2), offer = env(t, 0.55, 0.8, 1.35, 1.6);
    mum.O.position.set(MX, L(0.5, 0.35, peck) + 0.03 * offer, HZ); mum.O.rotation.y = PI; mum.R.rotation.z = L(0.3, -0.92, peck) + tug; mum.H.rotation.z = -0.1 * offer + 0.3 * env(t, 1.45, 1.6, 2.2, 2.45); mum.H.rotation.x = 0.35 * env(t, 1.6, 1.8, 2.2, 2.4);
    mum.open(t < SNAP ? 0.12 : 0.12 + 0.5 * env(t, SNAP, SNAP + 0.08, 1.9, 2.2)); mum.eyes.forEach((e) => { e.scale.y = blink(u, 0.6, 0.85); });
    legs.forEach((o, i) => { const s = i ? 1 : -1; place(o, [MX - 0.02, 0.03, HZ + s * 0.11], [MX + 0.03, mum.O.position.y - 0.18, HZ + s * 0.1]); });
    // its own chick begs, and is left with its mouth open
    const beg = 1 - env(t, 1.6, 1.8, 2.5, 2.8), sad = 1 - beg; own.O.position.set(NX + 0.42, 0.36 + 0.025 * beg * Math.abs(sin(u * TAU * 4)) - 0.03 * sad, 0.2); own.H.rotation.z = 0.5 * beg - 0.3 * sad; own.open(1.1 * beg); own.wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * 0.6 * beg * Math.abs(sin(u * TAU * 8)); }); own.eyes.forEach((e) => { e.scale.y = blink(u, 0.7) * (1 - 0.45 * sad); });
    // the big one: mouth open and waiting, a lunge over the little one, shut, a gulp, open again
    const lunge = env(t, 0.98, SNAP - 0.04, SNAP + 0.1, 1.6), shut = env(t, SNAP - 0.07, SNAP + 0.02, 2.45, 2.7), gulp = env(t, 1.95, 2.08, 2.15, 2.35), glad = env(t, 1.9, 2.02, 2.35, 2.5), v = 1 - shut, jig = sin(u * TAU * 4) * v * (1 - lunge);
    Q.rotation.z = -0.15 * lunge + 0.03 * jig; Q.position.y = 0.55 + 0.015 * jig; Q.scale.set(1 + 0.06 * gulp, 1 - 0.05 * gulp, 1 + 0.06 * gulp);
    H.position.set(0.08 + 0.25 * lunge, 0.56 + 0.01 * lunge - 0.04 * gulp, 0.1 * lunge); H.rotation.z = 0.42 * v * (1 - lunge) - 0.02 * lunge + 0.12 * glad; 
    jaws[0].rotation.z = 0.06 + 0.5 * v; jaws[1].rotation.z = -0.06 - 0.5 * v; gape.scale.set(0.5, 0.25 + 0.6 * v, 0.95); big.forEach((e) => { e.scale.y = blink(u, 0.02) * (1 - 0.85 * glad); });
    stubs.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * 0.5 * (glad + 0.5 * v) * Math.abs(sin(u * TAU * 8)); }); lump.position.set(0.24, L(0.42, 0.05, S(1.95, 2.4, t)), 0); lump.scale.setScalar(1 + 0.25 * gulp);
    // the worm: in its hole, in the parent's beak, in the wrong mouth
    G.updateMatrixWorld(true); const tip = at(mum.H, V(0.215, -0.03, 0)), mouth = at(H, V(0.42, -0.09, 0)), inn = at(H, V(0.18, -0.08, 0)), hole = V(HX, 0.02, HZ), take = S(SNAP - 0.02, SNAP + 0.05, t), slurp = S(SNAP + 0.38, SNAP + 0.75, t);
    W.forEach((o, i) => { const f = i / 7, w = 0.035 * sin(f * 7 + u * TAU * 6); let q, k = 1;
      if (t < 2.4) { const out = S(0.12, 0.42, t); q = V(tip.x + w * out, tip.y - f * 0.34, tip.z); if (q.y < 0.02) { q.y = 0.02; if (out < 0.8) k = f > 0.3 ? 0.001 : 1; } const e = V(mouth.x + w, mouth.y - f * 0.3, mouth.z); q.lerp(e, take); q.lerp(inn, min(1, slurp * (1.9 - f))); if (slurp > 0) k = q.distanceTo(inn) < 0.06 ? 0.001 : 1; }
      else { const rise = S(2.4, 2.75, t), h = 0.2 * rise * (1 - f); q = V(HX + w * rise, h, HZ).lerp(V(tip.x, max(0.02, tip.y - f * 0.2), tip.z), S(2.8, 3.0, t)); k = rise > 0.05 ? 1 : 0.001; }
      o.position.copy(q); o.visible = k > 0.5; });
  } };
}
sketch('cuckoo-linker--quick', cuckoo, 1.14, 0.72, 0, 3.2);

// ================= linker: the lost piece, always at the post. One side, a cross, a quarter turn, the next side
function piece() {
  const G = new THREE.Group(), R = grp(G, -0.4, 0, 0.2); R.rotation.y = 0.2;
  const GREEN = '#86d24a', DEEP = '#3f8a3a', sh = new THREE.Shape(), h = 0.36, r = 0.15;
  sh.moveTo(-h, -h); sh.lineTo(h, -h); sh.lineTo(h, -r * 0.7); sh.absarc(h + r * 0.7, 0, r, -PI * 0.75, PI * 0.75, false); sh.lineTo(h, h);
  sh.lineTo(r * 0.7, h); sh.absarc(0, h + r * 0.7, r, -PI * 0.25, PI * 1.25, false); sh.lineTo(-h, h);
  sh.lineTo(-h, r); sh.absarc(-h, 0, r, PI / 2, -PI / 2, true); sh.lineTo(-h, -h);
  const P = grp(R), body = grp(P); add(body, new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: false, curveSegments: 16 }), GREEN, 0, 0, -0.11);
  const face = free(grp(P, 0, 0, 0.13)), eyes = [-1, 1].map((s) => eye(face, s * 0.13, 0.08, 0, 0.105)), mouth = bx(face, INK, 0.13, 0.04, 0.03, 0, -0.14, 0);
  const legs = [-1, 1].map(() => link(P, DEEP, 0.05)), feet = [-1, 1].map(() => ball(R, DEEP, 0.11, 0, 0, 0, 1.3, 0.65, 1.2));
  const Y = 0.74, D = 0.26, HH = 0.11, post = free(grp(R, 0.92, 0, 0)), ps = new THREE.Shape([[-0.12, 0], [0.32, 0], [0.32, 1.3], [-0.12, 1.3], [-0.12, Y + HH], [-0.12 + D, Y], [-0.12, Y - HH]].map(([x, y]) => new THREE.Vector2(x, y)));
  add(post, new THREE.ExtrudeGeometry(ps, { depth: 0.2, bevelEnabled: false }), '#9aa2c4', 0, 0, -0.1); bx(post, '#6a7398', 0.62, 0.09, 0.46, 0.1, 0.045, 0);
  const no = SG.face(R, 0.68, 1.62, 0.3); SG.cross(no, '#ff5a52');
  const STOP = [0.17, 0.17, 0.4, 0.4]; // how far each side gets: two knobs, the hollow side, the flat side
  return { G, tick(u) {
    const q = u * 4, n = min(3, floor(q)), f = q - n; // f: 0 to 1 for one try
    const push = env(f, 0.02, 0.16, 0.34, 0.5), hop = sin(PI * S(0.52, 0.94, f)), turn = S(0.54, 0.92, f), rattle = env(f, 0.16, 0.2, 0.3, 0.38) * sin(f * 95);
    const x = L(-0.03, STOP[n], push) - 0.05 * hop, y = Y + 0.2 * hop - 0.03 * bump(f, 0.92, 1) ;
    P.position.set(x, y, 0); body.rotation.z = -PI / 2 * (n + turn) + 0.045 * rattle; face.rotation.z = 0.045 * rattle;
    SG.show(no, 0.62 * SG.pop(0.16, 0.66, f, 0.08));
    feet.forEach((o, i) => { const s = i ? 1 : -1; o.position.set(x + s * 0.18 - 0.08 * push, 0.07 + 0.17 * hop, 0.04); place(legs[i], [s * 0.16, -0.27, 0], [o.position.x - x, o.position.y - y, 0.04]); });
    const sad = env(f, 0.24, 0.34, 0.5, 0.62); eyes.forEach(({ e, q: p }) => { p.position.set(0.045, -0.02 - 0.02 * sad, 0.05); e.scale.y = (1 - 0.4 * sad) * (n === 2 ? blink(f, 0.75) : 1); }); mouth.scale.set(1 - 0.25 * push, 1 + 2 * push, 1);
  } };
}
sketch('missing-piece-linker--quick', piece, 1.04, 0.8, 0, 3.4);

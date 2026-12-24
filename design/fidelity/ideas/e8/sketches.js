// Set e8: memory management. The walrus and the cow start from their first versions, the quill, the gap and the cage from their own code.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, show, pop, cross, burst } from '../lib/signs.js';
const PI = Math.PI, clamp = (v) => max(0, min(1, v)), L = (a, b, k) => a + (b - a) * k, lerp = L;
const key = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const key3 = (u, k) => [0, 1, 2].map((j) => key(u, k.map(([t, p]) => [t, p[j]])));
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2, hump = (a, b, v) => sin(PI * S(a, b, v));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.018, a + 0.018, u)), 0);
const V = (...a) => new THREE.Vector3(...a), UP = V(0, 1, 0), VA = V(0, 0, 0), VB = V(0, 0, 0);
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k, x = 1, y = 1, z = 1) => { o.visible = k > 0.001; o.scale.set(max(1e-3, x * k), max(1e-3, y * k), max(1e-3, z * k)); };
const stage = (turn = 0.55, shift = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; R.position.set(shift * cos(turn), 0, -shift * sin(turn)); return { G, R }; };
const put = (g, R, x, y, z) => { R.updateMatrix(); g.position.set(x, y, z).applyMatrix4(R.matrix); }; // a stage place, for a symbol in the unturned root
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0, 1, 1, 0.6); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.42, 1, 1, 0.6); return { e, q, look: (a, b) => q.position.set(a * r, b * r, r * 0.42), shut: (k) => { e.scale.y = max(0.12, 1 - 0.88 * k); } }; };
// a page block with dark edges, so blocks side by side can be counted
const block = (p, c, w, h, d) => { const j = free(grp(p)); bx(j, c, w, h, d, 0, 0, 0); const e = 0.028; for (const a of [-1, 1]) for (const b of [-1, 1]) { bx(j, INK, w + 0.01, e, e, 0, a * h / 2, b * d / 2); bx(j, INK, e, h + 0.01, e, a * w / 2, 0, b * d / 2); bx(j, INK, e, e, d + 0.01, a * w / 2, b * h / 2, 0); } return j; };

// ================= the walrus: packs the used pages against the wall until the wide block it carries fits
function walrus() {
  const { G, R } = stage(0.27, 0);
  const a = '#c9785c', d = '#8e4a3c', l = '#efb59a', P = 0.4, HOME = [0.1, 0.9, 1.7], ROW = [0.9, 1.3, 1.7];
  const lane = free(grp(R)); bx(lane, '#59648c', 3.9, 0.08, 1.3, 0, 0.04, 0); bx(lane, '#8b8fa3', 0.1, 0.26, 1.3, 1.95, 0.13, 0);
  for (let i = 0; i < 6; i++) bx(lane, '#8d9ac8', 0.025, 0.012, 0.42, -0.1 + i * P, 0.084, 0);
  const used = HOME.map(() => { const j = block(R, '#3fb6e0', 0.385, 0.385, 0.385); return j; });
  const big = block(R, '#ffcf3a', 0.785, 0.385, 0.385); bx(big, '#fff4d8', 0.79, 0.08, 0.39, 0, 0, 0);
  const K = grp(R); K.scale.setScalar(0.84);
  const chest = ball(K, a, 0.46, 0, 0, 0), belly = ball(K, a, 0.4, 0, 0, 0, 1.15, 0.9, 0.95), rear = ball(K, a, 0.28, 0, 0, 0, 1.25, 0.8, 0.95);
  const fan = [-1, 1].map(() => ball(K, d, 0.14, 0, 0, 0, 1.6, 0.35, 0.8));
  const H = grp(K); ball(H, a, 0.3, 0, 0, 0); const snout = grp(H, 0.2, -0.08, 0);
  for (const s of [-1, 1]) { ball(snout, l, 0.15, 0.04, 0, s * 0.11); rod(snout, '#fff8e0', [0.04, -0.08, s * 0.09], [0.1, -0.42, s * 0.12], 0.055, 0.02); }
  ball(snout, INK, 0.055, 0.17, 0.1, 0, 0.8, 0.7, 1.4);
  const eyes = [-1, 1].map((s) => { const g = grp(H, 0.17, 0.13, s * 0.21); ball(g, '#fff8e0', 0.08, 0, 0, 0); ball(g, INK, 0.047, 0.044, 0.004, s * 0.04); return g; });
  const neck = ball(K, a, 0.34, 0, 0, 0);
  const arm = [-1, 1].map((s) => ({ s, up: link(K, d, 0.11, 0.1), j: ball(K, d, 0.11, 0, 0, 0), f: ball(K, d, 0.12, 0, 0, 0, 2, 0.5, 1.2) }));
  return { G, tick(u) {
    // it tries the wide block on a gap (.05-.2), shoves the pages together (.24-.45), backs off, lays the block in, is pleased, takes it up, slaps the floor
    const front = key(u, [[0, -0.3], [0.23, -0.3], [0.32, 0.2], [0.35, 0.2], [0.44, 0.7], [0.48, 0.7], [0.58, -0.3], [1, -0.3]]);
    const reach = env(u, 0.03, 0.09, 0.15, 0.2) + env(u, 0.58, 0.64, 0.67, 0.71) + env(u, 0.77, 0.81, 0.82, 0.87);
    const low = env(u, 0.58, 0.64, 0.67, 0.71) + env(u, 0.77, 0.81, 0.82, 0.87);
    const lead = bump(u, 0.23, 0.34) + bump(u, 0.34, 0.46), proud = env(u, 0.69, 0.73, 0.76, 0.79), rise = env(u, 0.865, 0.895, 0.9, 0.918), br = sin(u * TAU * 4);
    const hx = -0.33 + 0.2 * reach, hy = 0.8 + 0.1 * lead + 0.2 * proud + 0.18 * rise - 0.2 * low + 0.012 * br;
    K.position.x = front;
    H.position.set(hx, hy, 0); H.rotation.z = -0.2 * reach - 0.15 * low + 0.3 * proud;
    const bxp = -0.68 + 0.06 * reach, cy = 0.5 + 0.06 * lead + 0.1 * proud + 0.14 * rise + 0.008 * br;
    chest.position.set(bxp, cy, 0); chest.scale.set(1.05 + 0.06 * lead, 1 + 0.015 * br + 0.1 * proud, 0.95);
    belly.position.set(bxp - 0.36 - 0.05 * lead, 0.43 + 0.08 * lead + 0.05 * rise, 0); rear.position.set(bxp - 0.64 - 0.09 * lead, 0.33, 0);
    fan.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(rear.position.x - 0.32, 0.17, s * 0.18); f.rotation.y = s * (0.5 + 0.15 * sin(u * TAU * 7)); });
    neck.position.set(L(bxp, hx, 0.62), L(cy, hy, 0.62), 0);
    eyes.forEach((e) => { e.scale.setScalar(1 - 0.9 * max(blink(u, 0.22, 0.52, 0.94), env(u, 0.7, 0.73, 0.75, 0.78))); });
    arm.forEach(({ s, up, j, f }) => { const sh = [bxp + 0.16, cy - 0.12, s * 0.33], ft = [bxp + 0.24 + 0.1 * lead, 0.16 + 0.1 * lead * Math.abs(sin(u * TAU * 9)) + 0.34 * rise, s * 0.56]; place(up, sh, ft); j.position.set(...sh); f.position.set(...ft); f.rotation.z = 0.5 * rise; });
    // the used pages: pushed, each by the one before it; the slap makes them slide apart again
    const apart = S(0.915, 0.985, u); let prev = -9;
    const X = u < 0.47 ? HOME.map((h, i) => (prev = i ? max(h, prev + P) : max(h, front + 0.2))) : ROW.map((r, i) => L(r, HOME[i], apart));
    used.forEach((j, i) => { j.position.set(X[i], 0.274 + 0.07 * hump(0.912, 0.95, u) * (i < 2 ? 1 : 0.6), 0); });
    // the wide block: on its head, across the gap (too wide to drop), on its head, in the space, on its head
    const top = [front + 0.84 * (hx + 0.17), 0.84 * (hy + 0.29) + 0.19, 0];
    const over = env(u, 0.03, 0.09, 0.15, 0.21), inn = env(u, 0.585, 0.655, 0.77, 0.855);
    const at = over > 0 ? [L(top[0], 0.5, over), L(top[1], 0.66, S(0.3, 1, over)), 0] : [L(top[0], 0.3, S(0, 0.7, inn)), L(top[1], 0.274, S(0.35, 1, inn)), 0];
    big.position.set(at[0], at[1] + 0.09 * bump(u, 0.1, 0.13), 0); big.rotation.z = 0.05 * sin(u * TAU * 6) * (1 - max(over, inn)) + 0.12 * bump(u, 0.1, 0.13);
  } };
}

// ================= the quill: writes along its own board and runs into the barrier after it
function quill() {
  const { G, R } = stage(0.12, 0.05);
  const BLUE = '#3553a0', GOLD = '#e0b050', END = 0.66;
  const board = free(grp(R)); bx(board, '#a8703f', 2.3, 0.1, 1.1, -0.45, -0.06, 0.05); for (const z of [-0.2, 0.16]) bx(board, '#6b3f26', 2.3, 0.012, 0.015, -0.45, -0.008, z);
  // next door: somebody else's board with its own neat mark
  bx(board, '#3f9a8a', 0.62, 0.1, 1.1, 1.24, -0.06, 0.05); for (const z of [-0.2, 0.06, 0.32]) bx(board, '#d8fff2', 0.36, 0.02, 0.08, 1.26, 0, z);
  const gate = free(grp(R, 0.82, 0, 0.05)); for (let i = 0; i < 5; i++) bx(gate, i % 2 ? '#fff4e6' : '#ec3b36', 0.09, 0.2, 0.22, 0, 0.27, -0.44 + i * 0.22); for (const z of [-0.42, 0.42]) bx(gate, '#8b2a2a', 0.07, 0.36, 0.09, 0, 0.08, z);
  const no = face(G, 0, 0, 0); cross(no, '#ff5a52');
  const inks = [...Array(21)].map((_, i) => { const x = -0.48 + i * 0.054; return { d: free(bx(R, '#9fe0ff', 0.095, 0.04, 0.14, x, 0.005, 0.46 + 0.06 * sin(i * 1.5))), x }; });
  const C = grp(R), pot = grp(C);
  ball(pot, BLUE, 0.31, 0, 0.42, 0, 1, 0.92, 1); rod(pot, BLUE, [0, 0.62, 0], [0, 0.84, 0], 0.13); ring(pot, GOLD, 0.14, 0.035, 0, 0.84, 0).rotation.x = PI / 2; ball(pot, INK, 0.11, 0, 0.845, 0, 1, 0.12, 1);
  const eyes = [-1, 1].map((s) => eye(pot, s * 0.12, 0.47, 0.285, 0.095));
  bx(C, GOLD, 0.56, 0.06, 0.4, 0, 0.15, 0);
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((t) => { const w = grp(C, s * 0.22, 0.12, t * 0.23); ring(w, GOLD, 0.085, 0.035, 0, 0, 0); bx(w, GOLD, 0.16, 0.03, 0.03, 0, 0, 0); return w; }));
  const Fe = grp(C); rod(Fe, '#2a2636', [0, 0, 0], [0, 0.14, 0], 0.012, 0.045); rod(Fe, '#cdbb8a', [0, 0.12, 0], [0, 1.0, 0], 0.03, 0.014);
  const vane = grp(Fe, 0, 0.45, 0); ball(vane, '#f7f4ea', 0.19, 0, 0.12, 0, 0.85, 1.6, 0.18); ball(vane, '#ffffff', 0.14, 0.03, 0.4, 0, 0.8, 1.4, 0.18);
  const arm = link(C, GOLD, 0.04), knot = ball(C, GOLD, 0.07, 0, 0, 0);
  return { G, tick(u) {
    const t = u * 6.5, HIT = 2.75;
    // writes at an even pace straight into the barrier, bounces off it, stares, rolls home
    const nx = t < 0.4 ? -0.48 : t < HIT ? L(-0.48, END, (t - 0.4) ** 1.25 / (HIT - 0.4) ** 1.25) : key(t, [[HIT, END], [HIT + 0.22, END - 0.2], [4.5, END - 0.2], [6.1, -0.48], [6.5, -0.48]]);
    const writing = env(t, 0.3, 0.5, HIT - 0.05, HIT + 0.05), back = env(t, 4.4, 4.7, 5.9, 6.3), after = t - HIT, shock = after > 0 ? Math.exp(-3.2 * after) * S(0, 0.06, after) : 0, stare = env(t, HIT, HIT + 0.2, 4.3, 4.6);
    const nod = sin(t * TAU * 3.5) * writing, cx = nx - 0.61;
    C.position.x = cx; C.scale.setScalar(1.22); wheels.forEach((w) => { w.rotation.z = -cx / 0.146; });
    pot.rotation.z = 0.05 * nod - 0.3 * shock * cos(after * 13); pot.position.y = 0.012 * sin(u * TAU * 8); pot.rotation.y = 0.12 * stare;
    const nib = [0.5, 0.02 + 0.16 * max(back, stare) + 0.015 * Math.abs(nod), 0.38 + 0.05 * nod];
    Fe.position.set(...nib); Fe.rotation.z = -0.2 + 0.1 * nod + 0.05 * stare + 0.4 * shock * cos(after * 16); vane.rotation.z = 0.08 * sin(u * TAU * 6) - 0.12 * nod;
    const hold = [nib[0] - sin(Fe.rotation.z) * 0.34, nib[1] + cos(Fe.rotation.z) * 0.34, nib[2]]; place(arm, [0.12, 0.45, 0.1], hold); knot.position.set(...hold);
    eyes.forEach((e) => { e.look(0.3 * writing + 0.35 * stare, -0.35 * writing - 0.1 * stare); e.shut(blink(u, 0.03, 0.6, 0.83)); e.e.scale.x = 1 + 0.25 * stare; e.e.scale.y *= 1 + 0.25 * stare; });
    gate.rotation.z = -0.3 * shock * cos(after * 18);
    put(no, R, 1.2, 0.84, 0.05); show(no, 0.62 * pop(HIT, 4.5, t, 0.22));
    inks.forEach(({ d, x }) => size(d, S(x - 0.03, x + 0.03, nx) * (t < HIT ? 1 : 0) + (t >= HIT ? 1 - S(4.75 + (0.7 - x) * 0.75, 5.05 + (0.7 - x) * 0.75, t) : 0)));
  } };
}

// ================= the porter: a block two tiles wide, a floor with two single tiles missing
function porter() {
  const { G, R } = stage(0.42);
  const BRASS = '#f0c257', DARK = '#b57f2c', P = 0.43, HT = 0.3, HOLES = [-2 * P, 2 * P];
  const floorG = free(grp(R)); bx(floorG, '#59648c', 7 * P + 0.06, 0.07, 0.6, 0, 0.035, 0);
  for (let i = -3; i <= 3; i++) if (Math.abs(i) !== 2) block(floorG, '#3fb6e0', P - 0.012, HT, 0.52).position.set(i * P, 0.07 + HT / 2, 0);
  const lit = HOLES.map((x) => { const o = bx(floorG, '#dfe9ff', P - 0.06, 0.02, 0.5, x, 0.075, 0); o.material = o.material.clone(); return o; });
  const C = grp(R, 0, 0, -0.66), B = grp(C);
  bx(B, BRASS, 0.52, 0.74, 0.3, 0, 0.37, 0); bx(B, DARK, 0.54, 0.07, 0.32, 0, 0.03, 0);
  const eyes = [-1, 1].map((s) => eye(B, s * 0.115, 0.56, 0.15, 0.1));
  const feet = [-1, 1].map((s) => bx(C, DARK, 0.2, 0.08, 0.26, s * 0.14, 0.04, 0)), legs = [-1, 1].map(() => link(C, DARK, 0.045));
  const arms = [-1, 1].map(() => [link(R, BRASS, 0.042), link(R, BRASS, 0.042), ball(R, BRASS, 0.075, 0, 0, 0), ball(R, BRASS, 0.045, 0, 0, 0)]);
  const big = block(R, '#e23a34', 2 * P - 0.02, HT, 0.48); big.userData.detached = false; bx(big, INK, 0.03, HT + 0.012, 0.492, 0, 0, 0); for (const x of [-1, 1]) bx(big, '#ffd66a', 0.24, 0.07, 0.49, x * P / 2, 0, 0);
  const nos = HOLES.map(() => { const g = face(G, 0, 0, 0); cross(g, '#ff5a52'); return g; });
  const DIM = new THREE.Color('#93a4d6'), LIT = new THREE.Color('#ffffff');
  return { G, tick(u) {
    const X = key(u, [[0, 0], [0.03, 0], [0.12, HOLES[0]], [0.35, HOLES[0]], [0.49, HOLES[1]], [0.72, HOLES[1]], [0.81, 0], [1, 0]]);
    const walk = env(u, 0.03, 0.05, 0.1, 0.12) + env(u, 0.35, 0.37, 0.47, 0.49) + env(u, 0.72, 0.74, 0.79, 0.81), step = sin(u * TAU * 22), br = sin(u * TAU * 4);
    const T = [[0.12, 0.35], [0.49, 0.72]]; let down = 0, hit = 0;
    for (const [a, b] of T) { const d = b - a; down += env(u, a, a + 0.32 * d, a + 0.72 * d, b); hit += bump(u, a + 0.36 * d, a + 0.5 * d) + 0.6 * bump(u, a + 0.5 * d, a + 0.62 * d); }
    const sad = env(u, 0.81, 0.86, 0.95, 1), hip = 0.34 + 0.012 * br + 0.03 * walk * Math.abs(step) - 0.05 * down - 0.07 * sad;
    C.position.x = X; B.position.y = hip; B.rotation.set(0.1 * down, 0, 0.05 * walk * step);
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.y = 0.04 + 0.08 * walk * max(0, s * step); place(legs[i], [s * 0.14, f.position.y, 0], [s * 0.14, hip + 0.05, 0]); });
    // overhead while walking; down in front of it on to the tiles, where it lies across the gap
    const by = L(hip + 1.04 - 0.02 * sad, 0.07 + 1.5 * HT + 0.008, S(0.25, 1, down)) + 0.11 * hit, bz = L(-0.6, 0, S(0, 0.55, down));
    big.position.set(X, by, bz); big.rotation.z = 0.05 * walk * step;
    arms.forEach(([p, q, h, e], i) => { const s = i ? 1 : -1, sh = [X + s * 0.25, hip + 0.55, -0.62], hand = [X + s * (P + 0.02), by - 0.02, bz], el = [X + s * 0.56, (sh[1] + hand[1]) / 2 - 0.02, (sh[2] + hand[2]) / 2 - 0.03]; place(p, sh, el); place(q, el, hand); h.position.set(...hand); e.position.set(...el); });
    // at the end it looks from one gap to the other: two spaces, enough together, no use apart
    const gl = key(u, [[0, 0], [0.84, 0], [0.87, -1], [0.905, -1], [0.93, 1], [0.965, 1], [1, 0]]);
    eyes.forEach((e) => { e.look(0.45 * gl, -0.4 * max(down, sad) + 0.0); e.shut(blink(u, 0.02, 0.42, 0.78)); });
    lit.forEach((o, i) => o.material.color.copy(DIM).lerp(LIT, max(env(u, T[i][0], T[i][0] + 0.05, T[i][1] - 0.05, T[i][1]), max(0, i ? gl : -gl))));
    nos.forEach((g, i) => { const [a, b] = T[i], d = b - a; put(g, R, HOLES[i], 1.62, 0); show(g, 0.6 * pop(a + 0.42 * d, a + 0.82 * d, u, 0.02)); });
  } };
}

// ================= the cage: the box in it is only a dashed outline until the cage touches it
function wire() {
  const { G, R } = stage(0.3);
  const B = grp(R), C = grp(B), h = 0.56, w = 0.6, ROD = '#cfe6ff';
  for (const a of [-h, h]) for (const b of [-h, h]) { rod(C, ROD, [a, b, -h], [a, b, h], 0.05); rod(C, ROD, [-h, a, b], [h, a, b], 0.05); rod(C, ROD, [a, -h, b], [a, h, b], 0.05); }
  for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) ball(C, ROD, 0.07, x, y, z);
  bx(C, '#6f8fbd', 2 * h, 0.07, 2 * h, 0, -h, 0);
  const eyes = [-1, 1].map((s) => eye(C, s * 0.2, h + 0.1, h + 0.02, 0.16));
  const legs = [[-h, h], [h, h], [-h, -h], [h, -h]].map(([x, z]) => ({ x, z, leg: link(R, ROD, 0.045), foot: ball(R, ROD, 0.09, x * 1.06, 0.05, z * 1.06, 1.4, 0.6, 1.2) }));
  const BY = -h + 0.045 + w / 2, idea = free(grp(C, 0, BY, -0.05)), real = free(grp(C, 0, BY, -0.05));
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const k of [-0.4, 0, 0.4]) { if (a < 0 && b < 0) continue; const q = w / 2, t = 0.05, n = 0.14; bx(idea, '#ffe08a', n, t, t, k * w, a * q, b * q); bx(idea, '#ffe08a', t, n, t, a * q, k * w, b * q); bx(idea, '#ffe08a', t, t, n, a * q, b * q, k * w); }
  bx(real, '#ffc61e', w, w, w, 0, 0, 0); bx(real, '#a5701e', w + 0.015, 0.12, w + 0.015, 0, 0, 0);
  const SH = [h, 0.05, h], up = link(C, ROD, 0.05), lo = link(C, ROD, 0.05), el = ball(C, ROD, 0.055, 0, 0, 0), hand = ball(C, '#ffffff', 0.1, 0, 0, 0);
  ball(C, ROD, 0.075, ...SH);
  const spark = face(C, 0, BY + 0.05, 0.4), rays = burst(spark, 8, (g, i) => { const o = bx(g, '#fff3b0', 0.2, 0.06, 0.04, 0, 0, 0); o.rotation.z = i / 8 * TAU; }, 0.72);
  return { G, tick(u) {
    // looks at the outline, reaches in, touches: solid. Later it nods off, and the unused box is taken back
    const TOUCH = 0.34, near = S(0.2, TOUCH, u) * (1 - S(0.42, 0.54, u)), k = S(TOUCH, TOUCH + 0.035, u), gone = S(0.8, 0.93, u);
    const doze = env(u, 0.66, 0.74, 0.93, 0.98), joy = env(u, 0.42, 0.46, 0.56, 0.62), pok = bump(u, TOUCH - 0.02, TOUCH + 0.08);
    const y = 0.34 + h + 0.05 * Math.abs(sin(u * TAU * 10)) * joy - 0.05 * doze + 0.012 * sin(u * TAU * 3) - 0.03 * pok;
    B.position.y = y; C.rotation.z = 0.04 * sin(u * TAU * 10) * joy;
    legs.forEach((l) => place(l.leg, [l.x, y - h, l.z], [l.x * 1.06, 0.05, l.z * 1.06]));
    const H1 = [h + 0.14, -0.38, h + 0.1], H2 = [0.12, BY + 0.06, w / 2 + 0.03], hp = [0, 1, 2].map((j) => L(H1[j], H2[j], near)); hp[2] += 0.32 * sin(PI * near);
    const ep = [(SH[0] + hp[0]) / 2 + 0.17, (SH[1] + hp[1]) / 2 + 0.02, (SH[2] + hp[2]) / 2 + 0.12]; place(up, SH, ep); place(lo, ep, hp); el.position.set(...ep); hand.position.set(...hp);
    eyes.forEach((e) => { e.look(0, -0.3); const c = max(doze, joy * 0.7, blink(u, 0.1)); e.shut(c); e.e.position.y = h + 0.1 - 0.05 * c; });
    const pulse = 1 + 0.03 * sin(u * TAU * 6); size(idea, k > 0.5 && gone < 0.05 ? 0 : (gone >= 0.05 ? 1 : pulse));
    size(real, k < 0.02 ? 0 : (0.8 + 0.2 * k + 0.16 * bump(u, TOUCH, TOUCH + 0.1)) * (1 - S(0.6, 1, gone))); real.position.y = BY + 1.3 * gone;
    rays((u - TOUCH) / 0.13);
  } };
}
function cowEye(p, x, y, z, r, dir, white = '#ffffff') {
  const g = grp(p, x, y, z), l = Math.hypot(...dir), d = dir.map((v) => v / l), o = grp(g);
  ball(o, white, r, 0, 0, 0); ball(o, INK, r * 0.6, d[0] * r * 0.62, d[1] * r * 0.62, d[2] * r * 0.62);
  const lid = bx(g, INK, r * 1.5, r * 0.3, r * 1.5, d[0] * r * 0.4, 0, d[2] * r * 0.4); lid.visible = false;
  return { g, shut(k) { o.scale.y = 1 - 0.88 * clamp(k); size(lid, S(0.35, 1, k)); } };
}
// ---- cow: always the same cream hide, black patches, pink muzzle, yellow horns
const HIDE = '#f4efe2', SPOT = '#1d1a24', PINK = '#f29ab0', HORN = '#f0c04a';
function cowHead(p) { // nose along +x
  const H = grp(p), eyes = []; ball(H, HIDE, 0.23, 0, 0, 0, 1.1, 1, 1); ball(H, PINK, 0.16, 0.22, -0.08, 0, 0.9, 0.85, 1.15);
  const ears = []; for (const s of [-1, 1]) { ball(H, INK, 0.028, 0.35, -0.06, s * 0.08); ball(H, SPOT, 0.12, 0.09, 0.09, s * 0.14, 1, 1.05, 0.85); eyes.push(cowEye(H, 0.17, 0.1, s * 0.2, 0.09, [0.6, 0, s])); const e = grp(H, -0.08, 0.08, s * 0.18); ball(e, SPOT, 0.11, -0.02, -0.01, s * 0.08, 0.8, 0.55, 1.1); ears.push(e); rod(H, HORN, [-0.02, 0.17, s * 0.1], [0.03, 0.38, s * 0.19], 0.045, 0.012); }
  return { H, eyes, ears, shut: (k) => eyes.forEach((e) => e.shut(k)) };
}
function cowLeg(p, x, z) { const g = grp(p, x, -0.18, z); rod(g, HIDE, [0, 0, 0], [0, -0.45, 0], 0.085, 0.07); ball(g, SPOT, 0.085, 0, -0.47, 0, 1.1, 0.75, 1.1); return g; } // hoof on the floor at body height 0.71
const patch = (p, x, y, s, r = 0.16) => ball(p, SPOT, r, x, y, s * 0.3, 1.2, 0.9, 0.4);
function cowTail(p) { const g = grp(p); tube(g, HIDE, [[0.04, 0, 0], [-0.14, -0.03, 0.02], [-0.18, -0.3, 0.04]], 0.035); ball(g, SPOT, 0.09, -0.18, -0.36, 0.04, 0.8, 1.3, 0.8); return g; }
const Y = 0.72;
// one end of a cow: body, neck and head pointing s along x, two outer legs, two inner legs that only a whole cow needs
function cowHalf(G, s) {
  const g = grp(G, 0, Y, 0), body = grp(g, s * 0.3, 0, 0); ball(body, HIDE, 0.34, 0, 0, 0, 1.15, 1, 1); patch(body, s * 0.04, 0.1, 1); patch(body, s * 0.04, 0.1, -1); patch(body, -s * 0.16, -0.14, 1, 0.1);
  const neck = grp(g, s * 0.6, 0.1, 0); if (s < 0) neck.rotation.y = PI; const tilt = grp(neck); rod(tilt, HIDE, [-0.08, -0.05, 0], [0.18, 0.12, 0], 0.16, 0.13); const head = cowHead(tilt); head.H.position.set(0.28, 0.18, 0);
  const front = [-1, 1].map((k) => cowLeg(g, s * 0.52, k * 0.2)), back = [-1, 1].map((k) => cowLeg(g, s * 0.1, k * 0.2));
  const tail = cowTail(g); tail.position.set(-s * 0.08, 0.14, 0); if (s < 0) tail.rotation.y = PI;
  return { s, g, body, neck, tilt, head, front, back, tail };
}
const walkLegs = (legs, dist, w, stride = 0.22) => legs.forEach((l, i) => { const [x, up] = gait(dist, stride, i % 2 ? 0.5 : 0); l.rotation.z = Math.atan2(x * w, 0.47); l.position.y = -0.18 + 0.07 * up * w; });
const gait = (dist, stride, off = 0) => { const p = (((dist / (2 * stride) + off) % 1) + 1) % 1; if (p < 0.5) return [stride / 2 - p * 2 * stride, 0]; const k = (p - 0.5) * 2; return [-stride / 2 + S(0, 1, k) * stride, sin(PI * k)]; };
function cow() {
  const Q = new THREE.Group(), G = grp(Q, 0.3, 0, 0), A = cowHalf(G, 1), B = cowHalf(G, -1);
  const taffy = add(G, new THREE.CylinderGeometry(1, 1, 1, 16), HIDE, 0, Y, 0); taffy.rotation.z = PI / 2;
  const mark = A.body.children[1], was = mark.scale.clone(); mark.material = m(SPOT).clone(); // the one patch that is written
  const K0 = new THREE.Color(SPOT), K1 = new THREE.Color('#ff7a1a');
  const flower = free(grp(G, 1.12, 0, 0.02)); rod(flower, '#4fae4a', [0, 0, 0], [0, 0.2, 0], 0.03); for (const s of [-1, 1]) ball(flower, '#4fae4a', 0.09, s * 0.09, 0.05, 0, 1.3, 0.4, 0.7);
  const bloom = grp(flower, 0, 0.25, 0); ball(bloom, '#ff7a1a', 0.13, 0, 0, 0, 1, 0.9, 1); ball(bloom, '#ffd23e', 0.07, 0, 0.09, 0.03);
  return { G: Q, tick(u) {
    // one cow; one head bites the orange flower; one patch turns orange; at that moment it comes apart; two cows; the colour goes and they join again
    const BITE = 0.24, split = key(u, [[0, 0], [0.33, 0], [0.42, 1.08], [0.47, 0.96], [0.51, 1], [0.76, 1], [0.92, 0], [1, 0]]);
    const da = 0.1 * split, db = 0.9 * split; A.g.position.x = da; B.g.position.x = -db; taffy.position.x = (da - db) / 2;
    const gap = split, neckW = 0.3 * clamp(1 - gap / 0.55); size(taffy, neckW > 0.012 ? 1 : 0); taffy.scale.set(neckW || 1e-3, gap + 0.2, neckW || 1e-3);
    for (const c of [A, B]) {
      const open = S(0.08, 0.6, split); c.back.forEach((l) => { l.visible = open > 0.02; l.scale.y = 0.25 + 0.75 * open; }); size(c.tail, open);
      const w = env(u, 0.32, 0.35, 0.45, 0.5) + env(u, 0.75, 0.79, 0.89, 0.93); const d = c === A ? da : -db; walkLegs(c.front, d, w); walkLegs(c.back, d, w * S(0.55, 0.95, split)); c.back.forEach((l) => { l.position.y += 0.34 * (1 - open); });
      c.body.scale.x = 1 + 0.12 * hump(0.4, 0.5, u); c.g.position.y = Y + 0.01 * sin(u * TAU * 3 + c.s); c.tail.rotation.z = 0.2 * sin(u * TAU * 4 + c.s);
    }
    const lift = S(BITE, 0.31, u);
    A.tilt.rotation.z = key(u, [[0, 0], [0.07, 0], [0.11, 0.14], [0.2, -1.05], [BITE + 0.01, -1.05], [0.32, 0], [1, 0]]) + 0.06 * sin(u * TAU * 14) * env(u, 0.3, 0.34, 0.6, 0.66);
    B.tilt.rotation.z = key(u, [[0, 0], [0.38, 0], [0.45, 0.3], [0.6, 0.15], [0.72, 0], [1, 0]]);
    B.neck.rotation.y = PI + 0.9 * env(u, 0.4, 0.48, 0.68, 0.76); // the other one looks round
    A.head.shut(max(blink(u, 0.05, 0.9), 0.7 * env(u, 0.32, 0.36, 0.58, 0.64))); B.head.shut(blink(u, 0.04, 0.6, 0.95));
    [A, B].forEach((c) => c.head.ears.forEach((e, i) => { e.rotation.x = 0.17 * sin(u * TAU * 5 + i * 2 + c.s) + (i ? 1 : -1) * 0.4 * hump(0.38, 0.55, u); }));
    const wrote = env(u, 0.265, 0.315, 0.66, 0.75); mark.material.color.copy(K0).lerp(K1, wrote); mark.scale.copy(was).multiplyScalar(1 + 0.5 * wrote + 0.35 * bump(u, 0.265, 0.35));
    size(bloom, 1 - S(BITE - 0.02, BITE + 0.015, u) + S(0.88, 0.99, u));
  } };
}

// ================= the juggler: two hands, three pages, and a job that never starts
function juggler() {
  const { G, R } = stage(0.38, 0.09);
  const RED = '#3f8cff', YEL = '#ffd23e', BLU = '#3ecf6a', Z = 0.16, HI = 1.02, LO = 0.5, SX = 1.22, PALE2 = new THREE.Color('#dfe9ee'), HOT = new THREE.Color('#ff5236');
  const far = free(grp(R)); bx(far, '#6b4a36', 0.44, 1.32, 0.07, SX, 0.66, Z - 0.17); for (const y of [LO, HI]) bx(far, '#a8703f', 0.44, 0.05, 0.3, SX, y - 0.24, Z); bx(far, '#6b4a36', 0.54, 0.07, 0.42, SX, 0.035, Z);
  const work = free(grp(R, -1.42, 0, 0.05)); bx(work, '#59648c', 0.36, 0.06, 0.3, 0, 0.03, 0); bx(work, '#59648c', 0.08, 0.5, 0.08, 0, 0.28, 0); bx(work, '#aab4d4', 0.76, 0.56, 0.12, 0, 0.78, 0); bx(work, '#141a2c', 0.66, 0.46, 0.02, 0, 0.78, 0.065);
  const glyph = (s, x, w) => [...s].forEach((c, i) => { if (c === '1') bx(work, '#ffffff', 0.062, 0.062, 0.02, x + (i % w) * 0.06, 0.9 - floor(i / w) * 0.06, 0.08); });
  glyph('111101101101111', -0.24, 3); glyph('1100111010001000101110011', 0.02, 5);
  const C = grp(R), mat = m('#dfe9ee').clone(), b = ball(C, '#dfe9ee', 0.31, 0, 0, 0, 1, 1.12, 0.9); b.material = mat;
  const F = grp(C), eyes = [-1, 1].map((s) => eye(F, s * 0.12, 0.08, 0.255, 0.095)), mouth = ball(F, INK, 0.055, 0, -0.1, 0.262, 1, 1, 0.4);
  const legs = [-1, 1].map(() => ({ l: link(C, '#5a6684', 0.05), f: ball(C, '#5a6684', 0.09, 0, 0, 0, 1.4, 0.65, 1.2) }));
  const arms = [-1, 1].map(() => ({ l: link(R, '#5a6684', 0.045), h: ball(R, '#5a6684', 0.075, 0, 0, 0) }));
  const page = (p, c, s = 1) => { const g = free(grp(p)); bx(g, c, 0.32 * s, 0.42 * s, 0.05, 0, 0, 0); for (const y of [0.09, 0, -0.09]) bx(g, '#ffffff', 0.2 * s, 0.035 * s, 0.056, 0, y * s, 0); return g; };
  const blue = page(R, BLU), red = page(R, RED), yel = page(R, YEL);
  const think = [YEL, RED].map((c) => { const g = face(G, 0, 0, 0), puff = (r, x, y, z) => { const o = add(g, new THREE.CylinderGeometry(r, r, 0.05, 24), '#ffffff', x, y, z); o.rotation.x = PI / 2; }; puff(0.31, 0, 0, 0); puff(0.2, -0.24, -0.04, 0.002); puff(0.2, 0.24, -0.04, -0.002); puff(0.06, 0.02, -0.41, 0); page(g, c, 0.85).position.z = 0.1; return g; });
  const sweat = [0, 1, 2, 3].map(() => free(ball(R, '#8fd8ff', 0.05, 0, 0, 0, 0.8, 1.3, 0.8)));
  const HX = 0.47, HY = 0.62, W = -0.3, E = 0.36;
  return { G, tick(u) {
    const x = key(u, [[0, W], [0.07, W], [0.19, E], [0.33, E], [0.45, W], [0.53, W], [0.63, E], [0.75, E], [0.86, W], [1, W]]);
    const runs = [[0.07, 0.19, 1], [0.33, 0.45, -1], [0.53, 0.63, 1], [0.75, 0.86, -1]]; let run = 0, dir = 0; for (const [a, c, s] of runs) { const k = env(u, a, a + 0.02, c - 0.02, c); run += k; dir += s * k; }
    const heat = key(u, [[0, 0], [0.07, 0], [0.45, 0.6], [0.86, 1], [0.9, 1], [1, 0]]), pant = env(u, 0.85, 0.88, 0.96, 1), at = env(u, 0.18, 0.2, 0.32, 0.34) + env(u, 0.62, 0.64, 0.74, 0.76);
    const step = sin(u * TAU * 26), by = 0.6 + 0.05 * run * Math.abs(step) + 0.012 * sin(u * TAU * 5) + 0.03 * pant * sin(u * TAU * 24) - 0.05 * pant;
    C.position.set(x, 0, 0); b.position.y = by; b.rotation.z = -0.16 * dir; b.scale.set(1 + 0.03 * pant * sin(u * TAU * 24), 1.12, 0.9); F.position.y = by; F.rotation.y = 0.55 * dir + 0.55 * at - 0.35 * (1 - S(0, 0.07, u) + env(u, 0.44, 0.47, 0.51, 0.54) + S(0.85, 0.88, u)); F.rotation.z = -0.16 * dir;
    mat.color.copy(PALE2).lerp(HOT, heat);
    legs.forEach(({ l, f }, i) => { const s = i ? 1 : -1, ph = u * TAU * 13 + (i ? PI : 0), p = [s * 0.13 + 0.17 * sin(ph) * dir, 0.06 + 0.13 * run * max(0, cos(ph)), 0]; f.position.set(...p); place(l, [s * 0.12, by - 0.26, 0], p); });
    // the right hand: puts its page on one ledge, takes the page from the other
    const home = [x + HX, HY + 0.03 * run * step - 0.05 * pant, Z], near = E + HX, trip = (a, z, from, to) => { const k = (u - a) / (z - a); return k <= 0 || k >= 1 ? null : key3(k, [[0, [near, HY, Z]], [0.14, [near, from, Z]], [0.3, [SX, from, Z]], [0.36, [SX, from, Z]], [0.48, [near, from, Z]], [0.6, [near, to, Z]], [0.72, [SX, to, Z]], [0.76, [SX, to, Z]], [0.88, [near, to, Z]], [1, [near, HY, Z]]]); };
    const T1 = [0.19, 0.33], T2 = [0.63, 0.75], rh = trip(...T1, LO, HI) ?? trip(...T2, HI, LO) ?? home, lh = [x - HX, HY - 0.03 * run * step - 0.05 * pant, Z];
    [[lh, 0], [rh, 1]].forEach(([p, i]) => { arms[i].h.position.set(p[0], p[1], p[2] - 0.07); place(arms[i].l, [x + (i ? 0.24 : -0.24), by + 0.04, 0.04], [p[0], p[1], p[2] - 0.07]); });
    const when = ([a, z], k) => a + (z - a) * k, inR = u < when(T1, 0.33) || u > when(T2, 0.74), inY = u > when(T1, 0.74) && u < when(T2, 0.33);
    blue.position.set(...lh); red.position.set(...(inR ? rh : [SX, LO, Z])); yel.position.set(...(inY ? rh : [SX, HI, Z]));
    think.forEach((g, i) => { put(g, R, x, 1.52, 0); const k = i ? pop(0.46, when(T2, 0.8), u, 0.03) : u > 0.9 ? pop(0.955, 1.3, u, 0.04) : pop(-0.2, when(T1, 0.8), u, 0.03); show(g, k); });
    eyes.forEach((e) => { e.look(0, -0.15 * pant); e.shut(max(0.65 * pant, blink(u, 0.04, 0.5))); e.e.scale.x = 1; }); mouth.scale.set(0.7 + 0.5 * heat, 0.35 + heat * (0.7 + 0.35 * sin(u * TAU * 24)), 0.4);
    sweat.forEach((o, i) => { const k = (u * 13 + i / 4) % 1, s = i % 2 ? 1 : -1; o.position.set(x + s * (0.2 + 0.26 * k), by + 0.3 + 0.24 * sin(PI * k) - 0.1 * k, 0.12); size(o, S(0.35, 0.7, heat) * sin(PI * k), 0.8, 1.3, 0.8); });
  } };
}

sketch('walrus-runtime--rev', walrus, 1.72, 0.62, 0, 7);
sketch('runaway-quill-mm-kernel-mm', quill, 1.44, 0.62, 0, 6.5);
sketch('book-gap-mm-kernel-mm', porter, 1.32, 0.92, 0, 7);
sketch('mm-wire-kernel-mm--rev', wire, 1.16, 0.86, 0, 6);
sketch('cow-kernel-mm--rev', cow, 1.42, 0.65, 0, 7);
sketch('two-armed-juggler-kernel-mm', juggler, 1.46, 0.96, 0, 7);

// Set b2 (abstract critters): libraries, linker, userspace. Old tools, household things, paper, string and cloth, come alive.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, m, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eased keyframes: [[u, value], ...], first u 0, last u 1 */
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends can be moved every picture */
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const loose = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const DIG = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 8: '111101111101111', 9: '111101111001111' };
/** a number in little blocks, centred at x, on a face looking along +z */
function num(p, text, x, y, z, s, c = INK) { const n = text.length, w = n * 4 - 1; [...text].forEach((ch, j) => { const d = DIG[ch]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, x + (j * 4 + (i % 3) - (w - 1) / 2) * s, y + (2 - floor(i / 3)) * s, z); }); }

// ================= libraries: the gap. A book-shaped hole that walks, carrying a book no single space on the shelf can take
sketch('book-gap-libraries', () => {
  const G = new THREE.Group();
  const WOOD = '#7a4a2c', BRASS = '#f0c257', DARK = '#120d1a';
  const shelf = loose(grp(G));
  bx(shelf, WOOD, 2.06, 0.09, 0.34, 0.2, 1.09, -0.3);
  bx(shelf, DARK, 2.06, 0.66, 0.03, 0.2, 1.46, -0.46);
  for (const g of [-0.28, 0.3, 0.88]) for (const s of [-1, 1]) bx(shelf, BRASS, 0.035, 0.57, 0.03, g + s * 0.108, 1.41, -0.175);
  for (const x of [-0.86, 1.26]) bx(shelf, WOOD, 0.09, 1.82, 0.34, x, 0.91, -0.3);
  const GAPS = [-0.28, 0.3, 0.88], GW = 0.22;
  bx(shelf, WOOD, 2.06, 0.11, 0.34, 0.2, 1.74, -0.3);
  const cols = ['#5f9fbf', '#86b06a', '#a883c8', '#d8ad55', '#c4687a', '#738bd0'];
  let x = -0.815, k = 0;
  for (const end of [...GAPS.map((g) => g - GW / 2), 1.215]) {
    const w = (end - x) / 2;
    for (let i = 0; i < 2; i++, k++) { const h = 0.54 + 0.05 * ((k * 5) % 3) / 2; bx(shelf, cols[k % 6], w - 0.012, h, 0.24, x + w * (i + 0.5), 1.135 + h / 2, -0.3); bx(shelf, '#f0d98a', w - 0.03, 0.035, 0.012, x + w * (i + 0.5), 1.135 + h - 0.1, -0.174); }
    x = end + GW;
  }
  // the creature
  const C = grp(G), Body = grp(C);
  const F = grp(Body);
  bx(F, DARK, 0.42, 0.66, 0.05, 0, 0.33, 0);
  for (const s of [-1, 1]) bx(F, BRASS, 0.065, 0.75, 0.11, s * 0.235, 0.33, 0);
  for (const y of [-0.015, 0.675]) bx(F, BRASS, 0.53, 0.065, 0.11, 0, y, 0);
  const feet = [-1, 1].map((s) => { const f = grp(C); bx(f, '#c98a35', 0.2, 0.06, 0.24, s * 0.03, 0.03, 0); bx(f, '#c98a35', 0.055, 0.2, 0.18, -s * 0.03, 0.13, 0); return f; });
  const legs = [-1, 1].map(() => link(C, '#c98a35', 0.035));
  const arms = [-1, 1].map(() => [link(C, BRASS, 0.035), link(C, BRASS, 0.035), ball(C, BRASS, 0.072, 0, 0, 0)]);
  const book = grp(C);
  bx(book, '#d8322f', 0.4, 0.5, 0.22, 0, 0, 0);
  bx(book, '#f4ead0', 0.34, 0.05, 0.19, 0.0, 0.255, 0.0);
  for (const y of [-0.15, 0.15]) bx(book, '#ffd66a', 0.41, 0.05, 0.23, 0, y, 0);
  return { G, tick(u) {
    // walk to each space, lift, shove, bounce, shake; sit; walk home
    const X = kf(u, [[0, -0.9], [0.05, -0.9], [0.14, GAPS[0]], [0.27, GAPS[0]], [0.34, GAPS[1]], [0.45, GAPS[1]], [0.52, GAPS[2]], [0.64, GAPS[2]], [0.71, 0.5], [0.86, 0.5], [0.98, -0.9], [1, -0.9]]);
    const tries = [[0.14, 0.27], [0.34, 0.45], [0.52, 0.64]];
    let lift = 0, shove = 0, shake = 0;
    for (const [a, b] of tries) { const d = b - a; lift += env(u, a, a + 0.3 * d, b - 0.22 * d, b + 0.02); shove += bump(u, a + 0.3 * d, a + 0.55 * d) + bump(u, a + 0.55 * d, a + 0.8 * d); shake += env(u, a + 0.6 * d, a + 0.7 * d, b - 0.1 * d, b); }
    const sit = env(u, 0.7, 0.77, 0.84, 0.89);
    const moving = env(u, 0.05, 0.07, 0.12, 0.14) + env(u, 0.27, 0.29, 0.32, 0.34) + env(u, 0.45, 0.47, 0.5, 0.52) + env(u, 0.64, 0.66, 0.69, 0.71) + env(u, 0.86, 0.89, 0.95, 0.98);
    const step = sin(u * TAU * 26), br = sin(u * TAU * 5);
    const hip = 0.34 - 0.24 * sit + 0.015 * br + 0.035 * moving * Math.abs(step);
    C.position.set(X, 0, 0.14);
    Body.position.set(0, hip, -0.06);
    Body.rotation.set(-0.1 * shove - 0.12 * sit, 0, 0.06 * moving * step + 0.07 * shake * sin(u * TAU * 34) + 0.05 * br * (1 - sit) - 0.13 * sit);
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(s * (0.15 + 0.14 * sit), 0.07 * moving * max(0, s * step), 0.08 * sit); place(legs[i], [f.position.x - s * 0.03, f.position.y + 0.1, f.position.z], [s * 0.15, hip + 0.02, -0.04]); });
    const by = L(0.42, 1.4, lift) - 0.2 * sit + 0.015 * br, bz = L(0.26, 0.04, S(0.7, 1, lift)) - 0.08 * shove + 0.06 * sit;
    book.position.set(0, by, bz); book.rotation.z = 0.08 * shake * sin(u * TAU * 34) + 0.16 * sit;
    arms.forEach(([a, b, h], i) => { const s = i ? 1 : -1, sh = [s * 0.26, hip + 0.5 - 0.02 * sit, -0.04], hand = [s * 0.235, by - 0.08 + s * 0.1 * sit, bz + 0.06], el = [s * 0.45, (sh[1] + hand[1]) / 2 - 0.05, (sh[2] + hand[2]) / 2]; place(a, sh, el); place(b, el, hand); h.position.set(...hand); });
  } };
}, 1.18, 0.86, 1, 8);

// ================= libraries: the quill that won't stop. It writes off its own card, over the next, and the row goes down
sketch('runaway-quill-libraries', () => {
  const G = new THREE.Group();
  const CX = [-0.62, 0.08, 0.78], CW = 0.6;
  const desk = loose(bx(G, '#6b3f26', 2.3, 0.1, 0.7, 0.06, -0.05, 0));
  const stand = loose(grp(G)); bx(stand, '#8a5a34', 2.1, 0.07, 0.3, 0.08, 0.38, -0.14); for (const x of [-0.9, 1.04]) bx(stand, '#8a5a34', 0.08, 0.36, 0.26, x, 0.18, -0.14);
  const cards = CX.map((x, i) => { const hinge = loose(grp(G, x + CW / 2, 0.42, -0.12)), c = grp(hinge, -CW / 2, 0, 0); bx(c, i ? '#e9dcb5' : '#fbf3d8', CW, 0.62, 0.05, 0, 0.31, 0); bx(c, ['#c23b32', '#3d6fb0', '#4f8a4a'][i], CW, 0.09, 0.06, 0, 0.575, 0); return { hinge, c }; });
  const inks = [];
  for (let i = 0; i < 26; i++) { const x = -0.84 + i * 0.062, ci = x < CX[0] + CW / 2 + 0.05 ? 0 : x < CX[1] + CW / 2 + 0.05 ? 1 : 2; const d = bx(cards[ci].c, '#15122a', 0.095, 0.085, 0.02, x - CX[ci], 0.31 + 0.085 * sin(i * 1.9), 0.04); d.userData.detached = true; inks.push([d, x, sin(i * 1.9)]); }
  const Q = loose(grp(G)); // the inkpot cart and feather
  const cart = grp(Q);
  ball(cart, '#2c3f73', 0.24, 0, 0.3, 0, 1, 0.92, 1); rod(cart, '#2c3f73', [0, 0.44, 0], [0, 0.58, 0], 0.1); ring(cart, '#d8a84a', 0.12, 0.035, 0, 0.58, 0).rotation.x = Math.PI / 2;
  bx(cart, '#d8a84a', 0.5, 0.06, 0.36, 0, 0.12, 0);
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((t) => { const w = grp(cart, s * 0.19, 0.11, t * 0.2); ring(w, '#d8a84a', 0.08, 0.03, 0, 0, 0); bx(w, '#d8a84a', 0.15, 0.03, 0.03, 0, 0, 0); return w; }));
  const a1 = link(Q, '#d8a84a', 0.035), a2 = link(Q, '#d8a84a', 0.035), elbow = ball(Q, '#f0c257', 0.065, 0, 0, 0);
  const Fe = grp(Q); // origin at the nib tip, feather up +y
  rod(Fe, '#2a2636', [0, 0, 0], [0, 0.14, 0], 0.008, 0.04);
  rod(Fe, '#cdbb8a', [0, 0.12, 0], [0.0, 1.02, 0], 0.028, 0.012);
  const vane = [grp(Fe, 0, 0.36, 0), grp(Fe, 0, 0.7, 0)];
  ball(vane[0], '#f7f4ea', 0.19, -0.02, 0.14, 0, 0.9, 1.35, 0.16); ball(vane[1], '#ffffff', 0.17, 0.02, 0.1, 0, 0.82, 1.7, 0.16);
  for (const [y, s] of [[0.3, -1], [0.55, 1]]) rod(vane[0], '#cdbb8a', [0, y - 0.3, 0.035], [s * 0.14, y - 0.18, 0.035], 0.012);
  ball(Fe, '#f0c257', 0.06, 0, 0.3, 0);
  return { G, tick(u) {
    const nx = kf(u, [[0, -0.86], [0.06, -0.86], [0.34, -0.36], [0.56, 0.72], [0.66, 0.74], [0.8, 0.74], [0.97, -0.86], [1, -0.86]]);
    const writing = env(u, 0.06, 0.08, 0.54, 0.58);
    const nod = sin(u * TAU * 30) * writing;
    const shock = env(u, 0.6, 0.66, 0.74, 0.8), back = env(u, 0.8, 0.84, 0.93, 0.98);
    const ny = 0.73 + 0.085 * sin((nx + 0.84) / 0.062 * 1.9) * writing + 0.22 * shock + 0.14 * back;
    Fe.position.set(nx, ny, -0.02); Fe.rotation.z = -0.16 + 0.07 * nod - 0.14 * writing + 0.42 * shock + 0.025 * sin(u * TAU * 4); Fe.rotation.x = 0.04 * nod;
    vane[1].rotation.z = -0.05 * nod + 0.25 * shock + 0.04 * sin(u * TAU * 7);
    const cx = nx - 0.34;
    Q.position.set(0, 0, 0); cart.position.set(cx, 0, 0.3); cart.rotation.z = 0.03 * nod - 0.1 * shock;
    wheels.forEach((w) => (w.rotation.z = -cx / 0.11));
    const th = Fe.rotation.z, hold = [nx - sin(th) * 0.3, ny + cos(th) * 0.3, -0.02], sh = [cx, 0.58, 0.3], el = [(sh[0] + hold[0]) / 2 - 0.1, max(sh[1], hold[1]) + 0.2, 0.16];
    place(a1, sh, el); place(a2, el, hold); elbow.position.set(...el);
    inks.forEach(([d, x]) => { const k = S(x - 0.03, x + 0.03, nx) * (1 - S(0.82, 0.88, u)); d.scale.setScalar(max(0.001, k)); d.visible = k > 0.01; });
    // the trespassed card buckles, then tips into the last one; both lie, then stand up again
    const up = S(0.86, 0.96, u);
    const f1 = S(0.55, 0.66, u) * (1 - up), f2 = S(0.62, 0.72, u) * (1 - up), j = sin(u * TAU * 30) * env(u, 0.4, 0.46, 0.54, 0.58);
    cards[0].c.rotation.z = 0;
    cards[1].hinge.rotation.z = -1.12 * f1 + 0.05 * j - 0.06 * bump(u, 0.66, 0.71);
    cards[2].hinge.rotation.z = -0.22 * f2; cards[2].hinge.rotation.x = -1.45 * f2 * f2 + 0.07 * bump(u, 0.72, 0.77);
  } };
}, 1.3, 0.85, 1, 7);

// ================= libraries: the last page. A walking tear-off calendar reaches the end of its count
sketch('tear-calendar-libraries', () => {
  const G = new THREE.Group();
  const floorb = loose(bx(G, '#6b3f26', 2.2, 0.1, 0.6, 0, -0.05, -0.1));
  const C = grp(G), Tip = grp(C), B = grp(Tip);
  bx(B, '#8a2f2a', 1.3, 1.12, 0.12, 0, 0.56, -0.12);
  for (let i = 0; i < 5; i++) bx(B, i % 2 ? '#c9bd98' : '#efe6c8', 1.22, 0.93, 0.04, 0, 0.5, -0.04 + i * 0.012);
  bx(B, '#d8433a', 1.3, 0.2, 0.18, 0, 1.07, -0.04);
  for (const x of [-0.36, 0.36]) { ring(B, '#e8edf5', 0.09, 0.025, x, 1.17, 0.03); }
  const page = (paper, ink, year, day) => { const p = grp(B); bx(p, paper, 1.2, 0.9, 0.025, 0, -0.45, 0); num(p, year, 0, -0.34, 0.022, 0.072, ink); if (day) num(p, day, 0, -0.73, 0.022, 0.05, '#c23b32'); return p; };
  const old = page('#e2bd5c', '#5a2c12', '1901'); old.position.set(0, 0.965, 0.04);
  for (const [x, y, r] of [[-0.48, -0.14, 0.06], [0.45, -0.68, 0.09], [-0.36, -0.76, 0.04]]) ball(old, '#a87a2c', r, x, y, 0.008, 1, 1, 0.08);
  const p19 = loose(page('#fbf6e6', INK, '2038', '19'));
  const p18 = loose(page('#ffffff', INK, '2038', '18'));
  const fresh = loose(page('#ffffff', INK, '2038', '18'));
  const feet = [-1, 1].map((s) => { const f = grp(C, s * 0.36, 0, 0); ring(f, '#e8edf5', 0.11, 0.038, 0, 0.14, 0); return f; });
  const legs = feet.map(() => link(C, '#e8edf5', 0.03));
  const arms = [-1, 1].map(() => [link(C, '#d8a84a', 0.032), ball(C, '#d8a84a', 0.07, 0, 0, 0)]);
  const T = grp(B, -0.62, 0.3, -0.1); // clock hand tail
  rod(T, '#2a2636', [0, 0, 0], [-0.34, 0.1, 0], 0.035); const head = add(T, new THREE.ConeGeometry(0.11, 0.2, 4), '#2a2636', -0.42, 0.124, 0); head.rotation.z = Math.PI / 2 - 0.29;
  return { G, tick(u) {
    const br = sin(u * TAU * 4);
    const walk = env(u, 0.0, 0.03, 0.14, 0.17);
    const step = sin(u * TAU * 18);
    const X = kf(u, [[0, -0.16], [0.17, 0.02], [0.82, 0.02], [1, -0.16]]);
    const see = env(u, 0.55, 0.6, 0.64, 0.68);
    const fall = kf(u, [[0, 0], [0.62, 0], [0.66, 0.16], [0.74, -1.12], [0.77, -0.98], [0.8, -1.08], [0.86, -1.08], [0.95, 0], [1, 0]]);
    C.position.set(X, 0, 0);
    const lift = 0.25 + 0.015 * br + 0.04 * walk * Math.abs(step);
    Tip.position.set(0, lift, 0); Tip.rotation.x = fall; Tip.rotation.z = 0.05 * walk * step + 0.025 * sin(u * TAU * 2);
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.y = 0.09 * walk * max(0, s * step) + 0.3 * env(u, 0.66, 0.74, 0.84, 0.92) * (1 + 0.3 * sin(u * TAU * 16 + i * 2)); f.position.z = 0.3 * env(u, 0.66, 0.74, 0.84, 0.92); place(legs[i], [f.position.x, f.position.y + 0.24, f.position.z], [s * 0.36, lift + 0.03, -0.05]); });
    T.rotation.z = 0.12 * sin(u * TAU * 8) + 0.6 * see - 0.3 * env(u, 0.7, 0.76, 0.86, 0.92);
    // two rips, each a tug then a flight down to the floor where the page shrinks away
    const rip = (p, a, side, gone) => { const tug = S(a, a + 0.04, u), fly = S(a + 0.04, a + 0.16, u), shrink = S(a + 0.13, a + 0.2, u);
      p.position.set(side * 0.85 * fly, 0.965 - 0.04 * tug - 0.62 * fly * fly + 0.2 * sin(Math.PI * fly), 0.07 + gone + 0.35 * fly);
      p.rotation.set(-0.5 * fly, 0.3 * fly * side, -0.06 * tug * side - 1.1 * fly * side); p.scale.setScalar(max(0.001, 1 - shrink)); p.visible = shrink < 0.99; };
    rip(p18, 0.2, 1, 0.03); rip(p19, 0.42, -1, 0.0);
    // the next day's page comes down from under the header as the calendar stands up again
    const grow = S(0.88, 0.98, u); fresh.visible = grow > 0.01; fresh.position.set(0, 0.965, 0.1); fresh.scale.set(1, max(0.001, grow), 1);
    if (u > 0.9) { p19.visible = true; p19.scale.set(1, S(0.9, 0.99, u), 1); p19.position.set(0, 0.965, 0.07); p19.rotation.set(0, 0, 0); }
    if (u > 0.9) { p18.visible = false; }
    const hold = env(u, 0.16, 0.2, 0.24, 0.3), hold2 = env(u, 0.38, 0.42, 0.46, 0.52), shock = env(u, 0.6, 0.68, 0.84, 0.9);
    arms.forEach(([a, h], i) => { const s = i ? 1 : -1, sh = [s * 0.63, lift + 0.55 * cos(fall) + 0.12 * sin(fall), 0.55 * sin(fall) - 0.12 * cos(fall)], g = i ? hold : hold2;
      const rest = [s * 0.82, sh[1] - 0.24 + 0.02 * br, 0.14 + sh[2]], grab = [s * 0.55, lift + 0.12, 0.22], up = [s * 0.82, sh[1] + 0.36 + 0.05 * sin(u * TAU * 20), sh[2] + 0.1];
      const at = L3(L3(rest, grab, g), up, shock); place(a, sh, at); h.position.set(...at); });
  } };
}, 1.2, 0.85, 1, 7);

// ================= linker: the cardboard stand-in. It holds the post until the real lever turns up, then folds and goes
sketch('stand-in-linker', () => {
  const G = new THREE.Group();
  const desk = loose(grp(G));
  bx(desk, '#3b4a78', 1.02, 0.12, 0.6, 0.24, 0.52, 0);
  for (const x of [-0.2, 0.68]) bx(desk, '#2b3658', 0.1, 0.46, 0.5, x, 0.23, 0);
  bx(desk, '#6a7390', 2.6, 0.08, 0.7, 0.05, -0.04, 0);
  const shed = loose(grp(G, 1.08, 0.58, 0)); bx(shed, '#2b3658', 0.64, 0.06, 0.5, 0, 0, 0); bx(shed, '#8a94b8', 0.64, 0.1, 0.52, 0, 1.38, 0); bx(shed, '#4a5680', 0.64, 1.35, 0.05, 0, 0.7, -0.25); bx(shed, '#4a5680', 0.05, 1.35, 0.5, 0.31, 0.7, 0);
  loose(bx(G, '#2b3658', 0.1, 0.56, 0.3, 1.3, 0.28, 0));
  const door = loose(grp(G, 1.08, 1.92, 0.27)), flap = bx(door, '#8a94b8', 0.62, 1.3, 0.03, 0, -0.65, 0);
  bx(desk, '#c9963a', 0.62, 0.05, 0.42, 0.05, 0.6, 0);
  bx(desk, '#10101a', 0.4, 0.02, 0.1, 0.05, 0.63, 0);
  const lamp = ball(desk, '#2f5c46', 0.1, 0.6, 0.66, 0.05); lamp.material = lamp.material.clone();
  // the card: one sheet cut to the outline of a lever
  const CB = '#b98a57', EDGE = '#6e4a2a';
  const Card = loose(grp(G)), Sheet = grp(Card);
  bx(Sheet, CB, 0.5, 0.24, 0.035, 0, 0.12, 0);
  bx(Sheet, CB, 0.13, 0.6, 0.035, 0.0, 0.52, 0);
  add(Sheet, new THREE.CylinderGeometry(0.2, 0.2, 0.035, 20), CB, 0, 0.93, 0).rotation.x = Math.PI / 2;
  add(Sheet, new THREE.CylinderGeometry(0.13, 0.13, 0.01, 20), '#c8574a', 0, 0.93, 0.022).rotation.x = Math.PI / 2;
  for (let i = 0; i < 9; i++) bx(Sheet, EDGE, 0.025, 0.045, 0.045, -0.22 + i * 0.055, 0.015, 0);
  for (let i = 0; i < 9; i++) bx(Sheet, EDGE, 0.035, 0.022, 0.045, 0.072, 0.27 + i * 0.055, 0);
  for (const y of [0.1, 0.17]) bx(Sheet, EDGE, 0.34, 0.016, 0.01, 0, y, 0.022);
  const prop = grp(Sheet, 0, 0.5, -0.02); bx(prop, EDGE, 0.1, 0.56, 0.025, 0, -0.25, 0);
  // the real one, on its own little wheels
  const R = loose(grp(G));
  bx(R, '#ffd24a', 0.54, 0.24, 0.34, 0, 0.19, 0); bx(R, '#fff3b0', 0.5, 0.04, 0.36, 0, 0.29, 0);
  const H = grp(R, 0, 0.28, 0); rod(H, '#e9eef8', [0, 0, 0], [0, 0.62, 0], 0.07); ball(H, '#e02f2f', 0.21, 0, 0.72, 0); ball(H, '#ffffff', 0.05, -0.07, 0.8, 0.17);
  const wheels = [-0.18, 0.18].map((x) => { const w = grp(R, x, 0.075, 0.19); add(w, new THREE.CylinderGeometry(0.075, 0.075, 0.05, 14), '#2a2f45').rotation.x = Math.PI / 2; bx(w, '#e9eef8', 0.1, 0.025, 0.06, 0, 0, 0); return w; });
  const glint = loose(grp(G)); for (const a of [0, Math.PI / 2]) bx(glint, '#ffffff', 0.32, 0.03, 0.02, 0, 0, 0).rotation.z = a;
  const ramp = loose(grp(G)); const rp = bx(ramp, '#59688f', 0.64, 0.05, 0.4, 0.66, 0.6, 0);
  return { G, tick(u) {
    const br = sin(u * TAU * 5);
    const notice = env(u, 0.2, 0.27, 0.42, 0.48), bow = bump(u, 0.42, 0.52), fold = S(0.5, 0.6, u);
    // card: stands on the plate; bows, lies back, slides off the left end, drops and tucks under the desk; comes back up after
    const off = S(0.55, 0.68, u) * (1 - S(0.87, 0.96, u));
    const lie = fold * (1 - S(0.64, 0.72, u));
    const sat = S(0.66, 0.73, u) * (1 - S(0.85, 0.9, u));
    Card.position.set(L(0.05, -0.86, off), L(0.62, 0.02, off) + 0.45 * sin(Math.PI * S(0.55, 0.68, u)) * (1 - S(0.7, 0.71, u)) + 0.5 * bump(u, 0.87, 0.96), 0.02 + 0.18 * off);
    Card.rotation.y = 0.55 * notice * sin(S(0.24, 0.34, u) * Math.PI / 2) + 0.12 * sin(u * TAU * 3) * (1 - notice) * (1 - lie);
    Card.rotation.x = -1.3 * lie; Card.rotation.z = 0.2 * sat;
    Sheet.rotation.z = 0.05 * br * (1 - lie) - 0.42 * bow;
    Sheet.scale.set(1.12 - 0.03 * br, (1 + 0.04 * br * (1 - lie) + 0.06 * env(u, 0.02, 0.1, 0.16, 0.22)) * (1.12 - 0.34 * sat), 1.12);
    prop.rotation.x = 0.55 * (1 - lie);
    const X = kf(u, [[0, 1.08], [0.2, 1.08], [0.36, 0.68], [0.56, 0.65], [0.68, 0.65], [0.78, 0.05], [0.85, 0.05], [0.96, 1.08], [1, 1.08]]);
    const shut = 1 - S(0.14, 0.22, u) * (1 - S(0.94, 0.99, u)); flap.scale.y = max(0.04, shut); flap.position.y = -0.65 * max(0.04, shut);
    R.position.set(X, 0.625 - 0.0, 0); R.rotation.z = 0.05 * sin(u * TAU * 22) * (env(u, 0.2, 0.23, 0.33, 0.36) + env(u, 0.68, 0.7, 0.76, 0.78)) - 0.1 * bump(u, 0.77, 0.83);
    R.scale.set(1 + 0.06 * bump(u, 0.77, 0.82), 1 - 0.08 * bump(u, 0.77, 0.82), 1);
    wheels.forEach((w) => (w.rotation.z = -X / 0.075));
    H.rotation.z = -0.05 * br - 0.5 * env(u, 0.79, 0.83, 0.86, 0.9);
    const on = env(u, 0.79, 0.82, 0.86, 0.92);
    lamp.material.color.set('#3f8f62').lerp(new THREE.Color('#9dffb8'), on); lamp.scale.setScalar(1 + 0.7 * on);
    const g = env(u, 0.79, 0.82, 0.85, 0.89); glint.visible = g > 0.01; glint.position.set(X - 0.2, 1.72, 0.3); glint.scale.setScalar(max(0.01, g)); glint.rotation.z = u * 9;
    rp.position.set(0.66, 0.595, 0);
  } };
}, 1.26, 0.98, 1, 7);

// ================= linker: the gathering needle. It takes the red pocket off every coat and makes one red cloth of them
sketch('section-needle-linker', () => {
  const G = new THREE.Group();
  const rail = loose(grp(G)); rod(rail, '#8a94b8', [-1.2, 1.66, -0.3], [1.2, 1.66, -0.3], 0.028);
  loose(bx(G, '#4a5680', 2.5, 0.08, 0.7, 0, -0.04, 0.05));
  const CX = [-0.82, 0, 0.82], coatc = ['#7d6a52', '#55708a', '#6f7a56'], RED = '#ec3b36';
  const coats = CX.map((x, i) => { const c = loose(grp(G, x, 1.66, -0.24)); c.scale.set(1.2, 1.2, 1); ring(c, '#d8a84a', 0.07, 0.018, 0, 0, -0.04); bx(c, coatc[i], 0.44, 0.7, 0.08, 0, -0.45, 0); for (const s of [-1, 1]) { const a = bx(c, coatc[i], 0.14, 0.55, 0.07, s * 0.27, -0.42, 0); a.rotation.z = s * 0.17; bx(c, '#e8e0c8', 0.13, 0.17, 0.02, s * 0.075, -0.16, 0.045).rotation.z = s * 0.5; } bx(c, '#3f7fe0', 0.17, 0.14, 0.03, 0.1, -0.64, 0.055); bx(c, '#1a1420', 0.17, 0.14, 0.01, -0.1, -0.5, 0.045); return c; });
  const pockets = CX.map(() => { const p = loose(grp(G)); bx(p, RED, 0.29, 0.25, 0.04, 0, 0, 0); bx(p, '#ff8a70', 0.29, 0.05, 0.045, 0, 0.11, 0); return p; });
  const cloth = loose(grp(G)); bx(cloth, RED, 0.95, 0.6, 0.05, 0, 0, 0); bx(cloth, '#ff8a70', 0.95, 0.07, 0.06, 0, 0.29, 0); for (const x of [-0.16, 0.16]) bx(cloth, '#b4201f', 0.02, 0.54, 0.06, x, -0.02, 0);
  const N = loose(grp(G)); // origin at the point
  const BR = '#ffd45a';
  rod(N, BR, [0, 0, 0], [0, 0.34, 0], 0.008, 0.07); rod(N, BR, [0, 0.34, 0], [0, 0.82, 0], 0.07, 0.085);
  const eye = ring(N, BR, 0.12, 0.05, 0, 0.99, 0); eye.scale.set(1, 1.5, 1);
  const thread = Array.from({ length: 30 }, () => loose(link(G, '#ff5a48', 0.018)));
  return { G, tick(u) {
    const visit = [[0.04, 0.17], [0.22, 0.35], [0.4, 0.53]];
    const nx = kf(u, [[0, -1.02], [0.04, -1.02], [0.12, -0.9], [0.18, -0.66], [0.22, -0.66], [0.3, -0.12], [0.36, 0.12], [0.4, 0.12], [0.48, 0.66], [0.56, 0.84], [0.62, 0.84], [0.72, 0.94], [0.86, 0.94], [0.98, -1.02], [1, -1.02]]);
    let hop = bump(u, 0.12, 0.18) + bump(u, 0.24, 0.3) + bump(u, 0.3, 0.36) + bump(u, 0.42, 0.48) + bump(u, 0.48, 0.56) + bump(u, 0.86, 0.92) + bump(u, 0.92, 0.98);
    const tug = env(u, 0.6, 0.68, 0.76, 0.82), proud = env(u, 0.72, 0.76, 0.82, 0.86);
    let stab = 0; for (const [a] of visit) stab += bump(u, a + 0.02, a + 0.08);
    const ny = 0.2 * hop + 0.015 * Math.abs(sin(u * TAU * 6)) + 0.14 * proud;
    const tilt = -0.55 * stab + 0.5 * tug - 0.14 * sin(u * TAU * 4) * (1 - tug) + 0.1 * proud * sin(u * TAU * 30);
    N.position.set(nx, ny, 0.2); N.rotation.z = tilt; N.scale.set(1, 1 - 0.07 * bump(u, 0.18, 0.21) - 0.07 * bump(u, 0.36, 0.39), 1);
    eye.rotation.y = 0.6 * sin(u * TAU * 5) * (1 - tug);
    const top = [nx - sin(tilt) * 0.99, ny + cos(tilt) * 0.99, 0.2];
    const gather = S(0.62, 0.72, u), apart = S(0.86, 0.94, u);
    const merged = gather * (1 - apart);
    const pts = [top];
    const pos = CX.map((cx, i) => {
      const [a] = visit[i], take = S(a + 0.06, a + 0.13, u) * (1 - S(0.87 + 0.02 * i, 0.96 + 0.02 * i, u));
      const from = [cx - 0.12, 1.06, -0.15], strung = [-0.72 + 0.62 * i, 0.3 + 0.03 * sin(u * TAU * 5 + i * 2), 0.26], joined = [0.34 + 0.02 * i, 0.55, 0.3];
      const at = L3(L3(from, strung, take), joined, merged);
      at[1] += 0.18 * sin(Math.PI * take) * (1 - merged);
      pockets[i].position.set(...at); pockets[i].rotation.z = 0.25 * take * (1 - merged) * sin(u * TAU * 7 + i);
      const sh = S(0.7, 0.75, u) * (1 - S(0.84, 0.88, u)); pockets[i].scale.setScalar(max(0.001, 1 - sh)); pockets[i].visible = sh < 0.99;
      return { at, take };
    });
    const c = S(0.69, 0.76, u) * (1 - S(0.84, 0.89, u));
    cloth.visible = c > 0.01; cloth.position.set(0.22, 0.6 + 0.12 * proud, 0.34); cloth.scale.set(max(0.001, c), max(0.001, c * (1 + 0.06 * sin(u * TAU * 12))), 1); cloth.rotation.z = 0.05 * sin(u * TAU * 8);
    // thread: from the eye back through the pockets already taken, newest first
    for (let i = 2; i >= 0; i--) if (pos[i].take > 0.001) pts.push(L3(pts[pts.length - 1], pos[i].at, S(0, 0.3, pos[i].take)));
    const tail = pts[pts.length - 1]; pts.push(L3([tail[0] - 0.22, 0.04, 0.3], tail, merged));
    const seg = []; for (let i = 0; i + 1 < pts.length; i++) seg.push([pts[i], pts[i + 1]]);
    thread.forEach((t, j) => { const q = j / 30 * seg.length, s = min(seg.length - 1, floor(q)), [a, b] = seg[s];
      const P = (k) => { const v = L3(a, b, k); v[1] = max(0.02, v[1] - 0.1 * sin(Math.PI * k) * (1 - tug)); return v; };
      place(t, P(q - s), P(min(1, q - s + seg.length / 30))); });
  } };
}, 1.17, 0.9, 1, 8);

// ================= linker: the pruning shears. Every string that leads back to the brass ring stays; the one that doesn't is cut
sketch('sweep-shears-linker', () => {
  const G = new THREE.Group();
  const STR = '#f0e2b0', DEAD = '#8b8f9c', BR = '#ffd45a';
  loose(bx(G, '#4a5680', 2.5, 0.08, 0.6, 0, -0.08, -0.05));
  const top = loose(grp(G));
  const big = ring(top, BR, 0.15, 0.05, -0.45, 1.86, -0.15);
  ring(top, DEAD, 0.07, 0.022, 0.86, 1.86, -0.15);
  const paper = (p, kind, c) => { const g = grp(p); if (kind === 0) add(g, new THREE.CylinderGeometry(0.15, 0.15, 0.04, 3), c).rotation.x = Math.PI / 2; else if (kind === 1) bx(g, c, 0.23, 0.23, 0.04, 0, 0, 0).rotation.z = 0.78; else add(g, new THREE.CylinderGeometry(0.14, 0.14, 0.04, 16), c).rotation.x = Math.PI / 2; return g; };
  const live = [[-0.97, 1.3, 0, '#ff7a59'], [-0.6, 1.08, 1, '#ffd45a'], [-0.2, 1.33, 2, '#5ad1a0']].map(([x, y, k, c]) => ({ x, y, s: loose(link(G, STR, 0.016)), p: loose(paper(G, k, c)) }));
  const deadc = [[0.68, 0.82, 2], [0.95, 0.62, 0], [1.08, 0.95, 1]].map(([x, y, k]) => ({ x, y, s: loose(link(G, DEAD, 0.016)), p: loose(paper(G, k, '#a7a3b8')) }));
  const upper = loose(link(G, DEAD, 0.018)), stub = loose(link(G, DEAD, 0.016));
  // the shears: two halves crossing at the screw; each is a blade up and a loop handle down
  const Sh = loose(grp(G)), Piv = grp(Sh, 0, 0.55, 0.1);
  const half = (s) => { const g = grp(Piv, 0, 0, s * 0.028); const bl = add(g, new THREE.ConeGeometry(0.095, 0.7, 4), '#e6eef8', s * 0.035, 0.34, 0); bl.scale.z = 0.3; bx(g, '#8fa0b8', 0.04, 0.45, 0.03, s * 0.0, 0.22, 0); rod(g, '#d8432f', [0, 0, 0], [-s * 0.17, -0.33, 0], 0.055); ring(g, '#d8432f', 0.12, 0.048, -s * 0.2, -0.43, 0); return g; };
  const A = half(1), B = half(-1);
  ball(Piv, BR, 0.065, 0, 0, 0.055);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.75], [0.08, -0.75], [0.16, -0.6], [0.2, -0.6], [0.26, -0.2], [0.3, -0.2], [0.4, 0.36], [0.66, 0.36], [0.74, 0.15], [0.84, 0.15], [0.97, -0.75], [1, -0.75]]);
    const moving = env(u, 0.08, 0.1, 0.14, 0.16) + env(u, 0.2, 0.22, 0.24, 0.26) + env(u, 0.3, 0.32, 0.38, 0.4) + env(u, 0.66, 0.68, 0.72, 0.74) + env(u, 0.84, 0.87, 0.94, 0.97);
    const taps = [bump(u, 0.02, 0.09), bump(u, 0.14, 0.21), bump(u, 0.25, 0.32)];
    const look = env(u, 0.4, 0.43, 0.49, 0.53), ready = env(u, 0.52, 0.57, 0.595, 0.615), snip = bump(u, 0.6, 0.66);
    const step = sin(u * TAU * 24);
    let open = 0.14 + 0.03 * sin(u * TAU * 5) + 0.22 * moving * Math.abs(step) + 0.2 * (taps[0] + taps[1] + taps[2]) + 0.5 * ready;
    open = L(open, 0.02, env(u, 0.6, 0.63, 0.68, 0.72)) ;
    const reach = taps[0] + taps[1] + taps[2];
    const lean = 0.3 * taps[0] - 0.05 * taps[1] + 0.05 * taps[2] - 0.42 * ready - 0.62 * env(u, 0.585, 0.615, 0.68, 0.73) + 0.16 * look * sin(S(0.4, 0.52, u) * TAU) + 0.06 * sin(u * TAU * 3);
    const y = 0.11 * moving * Math.abs(step) + 0.13 * reach + 0.12 * env(u, 0.57, 0.61, 0.66, 0.7) + 0.25 * bump(u, 0.72, 0.8);
    Sh.position.set(x, y + 0.1, 0.06); Sh.scale.setScalar(1.12); Piv.rotation.z = lean; A.rotation.z = open; B.rotation.z = -open;
    // the live strings hang from the ring and hop when tapped, and all cheer when the dead bunch is gone
    live.forEach((q, i) => { const sw = 0.06 * sin(u * TAU * 3 + i * 2) + 0.14 * taps[i] * sin(u * TAU * 40), jig = 0.1 * sin(u * TAU * 28 + i) * env(u, 0.7, 0.74, 0.8, 0.86), px = q.x + sw, py = q.y + jig + 0.09 * taps[i]; q.p.position.set(px, py, -0.1); q.p.rotation.z = sw * 2; place(q.s, [-0.45 + (i - 1) * 0.07, 1.74, -0.15], [px, py + 0.1, -0.1]); });
    big.scale.setScalar(1 + 0.25 * env(u, 0.7, 0.74, 0.8, 0.86));
    const cut = S(0.615, 0.63, u), fall = S(0.625, 0.74, u), gone = S(0.76, 0.84, u), back = S(0.88, 0.98, u);
    const sway = 0.05 * sin(u * TAU * 4), knot = [0.86 + sway * (1 - fall), 1.22, -0.1];
    place(upper, [0.86, 1.8, -0.15], cut > 0.02 && back < 0.5 ? L3(knot, [0.9, 1.42, -0.12], cut) : knot);
    const drop = fall * fall * (1 - S(0.84, 0.86, u));
    deadc.forEach((q, i) => { const k = back > 0 ? back : 1 - gone; const px = q.x + sway * (1 - drop) + (i - 1) * 0.06 * drop, py = L(q.y, 0.1 + 0.03 * i, drop) - 0.04 * bump(u, 0.74, 0.79);
      q.p.position.set(px, py, -0.05); q.p.rotation.z = drop * (1.5 - i); q.p.scale.setScalar(max(0.001, k)); q.p.visible = k > 0.01;
      const from = [knot[0], knot[1] - (knot[1] - 0.34) * drop, -0.12]; place(q.s, from, [px, py + 0.08 * (1 - drop), -0.07]); q.s.visible = k > 0.5 && (back > 0 ? back > 0.6 : true); });
    stub.visible = false;
  } };
}, 1.24, 0.99, 1, 8);

// ================= userspace: the stay-behind umbrella. The phone hangs up, every lamp blows out but its own, and it hops on
sketch('hangup-umbrella-userspace', () => {
  const G = new THREE.Group();
  const pave = loose(bx(G, '#4a4f63', 2.5, 0.12, 0.8, 0, -0.06, -0.1));
  const ph = loose(grp(G, -0.9, 0, -0.2));
  rod(ph, '#2b3047', [0, 0, 0], [0, 0.9, 0], 0.05); bx(ph, '#3a62b8', 0.42, 0.6, 0.18, 0, 1.18, 0); bx(ph, '#cfd8ee', 0.26, 0.18, 0.02, 0, 1.08, 0.1);
  bx(ph, '#d8a84a', 0.34, 0.05, 0.1, 0, 1.45, 0.12);
  const hs = grp(G); bx(hs, '#14141c', 0.42, 0.1, 0.11, 0, 0, 0); for (const s of [-1, 1]) ball(hs, '#14141c', 0.105, s * 0.19, -0.04, 0); loose(hs);
  const cord = Array.from({ length: 14 }, () => loose(link(G, '#14141c', 0.017)));
  const lamps = [[0.2, -0.38], [0.98, -0.38]].map(([x, z]) => { const l = loose(grp(G, x, 0, z)); rod(l, '#2b3047', [0, 0, 0], [0, 0.56, 0], 0.035); ring(l, '#8a94b8', 0.08, 0.02, 0, 0.58, 0).rotation.x = Math.PI / 2; const f = grp(l, 0, 0.6, 0); ball(f, '#ff9a2a', 0.11, 0, 0.1, 0, 1, 1.4, 1); ball(f, '#ffe66a', 0.065, 0, 0.08, 0.06, 1, 1.3, 1); const s = grp(l, 0, 0.72, 0); for (let i = 0; i < 3; i++) ball(s, '#9aa0b4', 0.055 - 0.01 * i, 0.04 * i, 0.09 * i, 0); return { f, s }; });
  const wind = [[1.0, 0.0], [0.62, 0.15], [1.34, -0.1], [0.34, 0.05]].map(([y, o]) => { const w = loose(grp(G)); tube(w, '#dfe8ff', [[-0.34, 0, 0], [0, 0.04, 0], [0.22, 0.02, 0], [0.3, 0.09, 0], [0.22, 0.14, 0]], 0.022); return { w, y, o }; });
  const U = loose(grp(G)), Boot = grp(U), Up = grp(U);
  bx(Boot, '#8a4a2a', 0.2, 0.2, 0.22, -0.02, 0.13, 0); ball(Boot, '#8a4a2a', 0.13, 0.1, 0.08, 0, 1.2, 0.75, 0.9); bx(Boot, '#2a1c18', 0.38, 0.045, 0.24, 0.04, 0.02, 0);
  const stem = rod(Up, '#d8a84a', [0, 0, 0], [0, 1.12, 0], 0.035);
  const lantern = grp(Up, 0, 0.56, 0.02); ring(lantern, '#d8a84a', 0.085, 0.022, 0, -0.04, 0).rotation.x = Math.PI / 2;
  const fl = grp(lantern, 0, 0, 0); ball(fl, '#ff9a2a', 0.105, 0, 0.06, 0, 1, 1.35, 1); ball(fl, '#fff08a', 0.062, 0, 0.05, 0.06, 1, 1.3, 1);
  const Can = grp(Up, 0, 1.0, 0);
  for (let i = 0; i < 8; i++) { const c = i % 2 ? '#f4ead0' : '#e8486a'; add(Can, new THREE.ConeGeometry(0.62, 0.4, 3, 1, true, i * TAU / 8, TAU / 8), c, 0, 0, 0); const a = (i + 0.5) * TAU / 8; ball(Can, '#d8a84a', 0.028, sin(i * TAU / 8) * 0.62, -0.2, cos(i * TAU / 8) * 0.62); }
  ball(Can, '#d8a84a', 0.055, 0, 0.23, 0);
  return { G, tick(u) {
    const slam = S(0.2, 0.25, u), lift = S(0.86, 0.93, u), down = slam * (1 - lift);
    const gust = env(u, 0.26, 0.3, 0.46, 0.54), open = S(0.3, 0.38, u) * (1 - S(0.8, 0.87, u));
    const hold = [-0.34, 1.2, 0.1], hook = [-0.9, 1.54, -0.06];
    const hp = L3(hold, hook, down); hp[1] += 0.3 * sin(Math.PI * slam) * (u < 0.5 ? 1 : 0) - 0.03 * bump(u, 0.25, 0.3);
    hs.position.set(...hp); hs.rotation.z = 0.5 * (1 - down) + 0.02 * sin(u * TAU * 6);
    const c0 = [-0.9, 0.95, -0.08], c1 = [hp[0] - 0.19, hp[1] - 0.1, hp[2]];
    cord.forEach((r, i) => { const P = (k) => { const v = L3(c0, c1, k); v[1] -= 0.26 * sin(Math.PI * k); v[0] += 0.02 * sin(k * 50); return v; }; place(r, P(i / 14), P((i + 1) / 14)); });
    wind.forEach(({ w, y, o }, i) => { const k = S(0.25 + 0.02 * i, 0.5 + 0.02 * i, u); w.visible = gust > 0.01; w.position.set(-0.6 + 1.55 * k + o, y, 0.3); w.scale.setScalar(max(0.01, gust)); });
    lamps.forEach(({ f, s }, i) => { const t = 0.33 + 0.07 * i, out = S(t, t + 0.05, u) * (1 - S(0.88, 0.95, u)); f.scale.set((1 - out), (1 - out) * (1 + 0.1 * sin(u * TAU * 17 + i)), (1 - out)); f.visible = out < 0.99; f.rotation.z = -1.2 * S(t - 0.06, t, u) * (1 - S(0.6, 0.7, u)); const sm = env(u, t + 0.02, t + 0.07, t + 0.14, t + 0.22); s.visible = sm > 0.01; s.scale.setScalar(max(0.01, sm)); s.position.x = 0.3 * S(t, t + 0.2, u); });
    const X = kf(u, [[0, -0.32], [0.4, -0.32], [0.48, -0.02], [0.56, 0.3], [0.64, 0.58], [0.8, 0.58], [0.86, 0.28], [0.92, -0.02], [0.98, -0.32], [1, -0.32]]);
    let hop = 0; for (const a of [0.4, 0.48, 0.56]) hop += bump(u, a, a + 0.08); for (const a of [0.8, 0.86, 0.92]) hop += 0.6 * bump(u, a, a + 0.06);
    const listen = env(u, 0.02, 0.08, 0.18, 0.22), flinch = bump(u, 0.23, 0.32), peek = env(u, 0.66, 0.7, 0.76, 0.8);
    const br = sin(u * TAU * 6);
    U.position.set(X, 0.26 * hop, 0.08);
    Boot.rotation.z = -0.2 * hop;
    Up.position.set(0, 0.2, 0); Up.scale.set(1 + 0.05 * flinch, 1 - 0.14 * flinch + 0.015 * br, 1);
    Up.rotation.z = 0.2 * listen + 0.04 * br + 0.24 * gust * open - 0.12 * hop + 0.3 * peek * sin(S(0.66, 0.8, u) * TAU);
    const pop = 0.16 * bump(u, 0.37, 0.43);
    Can.scale.set(L(0.27, 1, open) + pop, L(1.75, 1, open) - pop * 0.6, L(0.27, 1, open) + pop);
    Can.position.y = L(0.82, 1.06, open); Can.rotation.y = 0.2 + 0.5 * S(0.3, 0.42, u) * (1 - S(0.8, 0.9, u));
    fl.scale.setScalar(1 - 0.35 * gust * (1 - open) + 0.08 * sin(u * TAU * 19) + 0.3 * env(u, 0.46, 0.54, 0.76, 0.82));
    fl.rotation.z = -0.5 * gust * (1 - open);
  } };
}, 1.18, 0.83, 1, 7);

// ================= userspace: the shadow that still points. The mailbox leaves; the pointing goes on
sketch('dangling-shadow-userspace', () => {
  const G = new THREE.Group();
  const SH = '#0d0a18', RED = '#e0483c';
  const pave = loose(bx(G, '#6a6f86', 2.55, 0.12, 0.8, 0, -0.06, -0.1));
  const wall = loose(grp(G)); bx(wall, '#c9b488', 1.95, 1.86, 0.06, -0.3, 0.93, -0.42); for (const y of [0.5, 1.0, 1.5]) bx(wall, '#b39d72', 1.95, 0.02, 0.01, -0.3, y, -0.385);
  const post = loose(grp(G, -1.05, 0, -0.1)); rod(post, '#2b3047', [0, 0, 0], [0, 1.5, 0], 0.05); bx(post, '#3f8f62', 0.3, 0.2, 0.07, 0.02, 1.54, 0); bx(post, '#e8f0e8', 0.2, 0.04, 0.02, 0.02, 1.54, 0.045);
  const van = loose(grp(G, 0.98, 0, -0.1));
  bx(van, '#d9b23e', 0.54, 0.82, 0.05, 0, 0.55, -0.25); bx(van, '#d9b23e', 0.05, 0.82, 0.5, 0.27, 0.55, 0); bx(van, '#d9b23e', 0.58, 0.06, 0.52, 0, 0.98, 0); bx(van, '#8a6a20', 0.58, 0.06, 0.52, 0, 0.14, 0);
  for (const x of [-0.14, 0.14]) add(van, new THREE.CylinderGeometry(0.11, 0.11, 0.07, 16), '#14141c', x, 0.11, 0.27).rotation.x = Math.PI / 2;
  const door = grp(van, -0.27, 0.95, 0.27); const shutter = bx(door, '#b8922c', 0.54, 0.76, 0.03, 0.27, -0.38, 0);
  const box = loose(grp(G));
  bx(box, RED, 0.34, 0.42, 0.3, 0, 0.38, 0); add(box, new THREE.CylinderGeometry(0.17, 0.17, 0.3, 20), RED, 0, 0.59, 0).rotation.x = Math.PI / 2; bx(box, INK, 0.22, 0.04, 0.02, 0, 0.5, 0.16); bx(box, '#f4ead0', 0.16, 0.11, 0.02, 0, 0.34, 0.16);
  for (const x of [-0.11, 0.11]) { rod(box, '#2b3047', [x, 0.05, 0], [x, 0.2, 0], 0.025); ball(box, '#14141c', 0.055, x, 0.055, 0.08); }
  const spot = loose(grp(G, 0.12, 0.005, 0.08));
  const waves = [0, 1].map(() => { const r = ring(spot, PALE, 0.2, 0.018, 0, 0.02, 0); r.rotation.x = Math.PI / 2; return r; });
  // the shadow: a fat flat black band from the foot of the post, with a white gloved hand at its end
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(16 * 3), 3)); geo.setIndex([0, 4, 8, 12].flatMap((i) => [i, i + 1, i + 2, i + 1, i + 3, i + 2])); geo.computeVertexNormals();
  const band = loose(add(G, geo, SH)); band.frustumCulled = false;
  const tipA = loose(add(G, new THREE.ConeGeometry(0.3, 0.3, 3), SH)); tipA.scale.z = 0.15;
  const print = loose(grp(G, 0.12, 0.012, 0.1)); for (const z of [-0.17, 0.17]) bx(print, PALE, 0.46, 0.012, 0.035, 0, 0, z); for (const x of [-0.22, 0.22]) bx(print, PALE, 0.035, 0.012, 0.34, x, 0, 0);
  const foot = loose(ball(G, SH, 0.2, -1.0, 0.012, 0.05, 1.5, 0.08, 0.9));
  const hand = loose(grp(G)); hand.scale.setScalar(1.25);
  ball(hand, '#ffffff', 0.13, 0, 0, 0, 1, 1, 0.75); rod(hand, '#ffffff', [0.05, -0.02, 0], [0.34, -0.02, 0], 0.052); ball(hand, '#ffffff', 0.052, 0.34, -0.02, 0);
  for (const [y, x] of [[0.07, 0.07], [-0.085, 0.045]]) ball(hand, '#e4e4ee', 0.058, x, y, 0.03); ball(hand, '#ffffff', 0.05, -0.01, 0.13, 0.02, 1, 1.3, 1);
  bx(hand, SH, 0.07, 0.19, 0.14, -0.13, 0, 0);
  const marks = loose(grp(G)); for (const a of [-0.6, 0, 0.6]) rod(marks, '#ffe66a', [sin(a) * 0.1, cos(a) * 0.1, 0], [sin(a) * 0.22, cos(a) * 0.22, 0], 0.022);
  return { G, tick(u) {
    const away = S(0.34, 0.5, u) * (1 - S(0.86, 0.97, u)), bx0 = L(0.12, 0.98, away);
    box.position.set(bx0, 0.0 + 0.11 * S(0.3, 0.7, away) + 0.03 * bump(u, 0.3, 0.34), 0.04 - 0.1 * away); box.rotation.z = 0.05 * sin(u * TAU * 24) * env(u, 0.34, 0.37, 0.47, 0.5);
    const shut = S(0.5, 0.56, u) * (1 - S(0.82, 0.87, u)); shutter.scale.y = max(0.02, shut); shutter.position.y = -0.38 * max(0.02, shut);
    // taps: on the box at first, then on the bare ground where it was
    const onBox = [0.06, 0.15, 0.24], onNone = [0.6, 0.69, 0.78];
    let t1 = 0, t2 = 0; for (const a of onBox) t1 += bump(u, a, a + 0.08); for (const a of onNone) t2 += env(u, a, a + 0.035, a + 0.05, a + 0.085);
    const search = env(u, 0.5, 0.55, 0.57, 0.62);
    const restB = [0.1, 0.96, 0.08], touchB = [0.11, 0.78, 0.08], restN = [0.1, 0.75, 0.08], touchN = [0.12, 0.08, 0.08];
    const gone = S(0.46, 0.6, u) * (1 - S(0.86, 0.96, u));
    let tip = L3(L3(restB, touchB, t1), L3(restN, touchN, t2), gone);
    tip = [tip[0] + 0.3 * search * sin(S(0.5, 0.62, u) * TAU), tip[1] + 0.1 * search, tip[2]];
    tip[1] += 0.03 * sin(u * TAU * 7);
    const down = -Math.PI / 2 + 0.25 * search * sin(S(0.5, 0.62, u) * TAU);
    hand.position.set(tip[0], tip[1] + 0.45, tip[2]); hand.rotation.z = down;
    const end = [tip[0] - cos(down) * 0.17, tip[1] + 0.45 - sin(down) * 0.17, tip[2] - 0.03];
    const hi = 1.7 + 0.03 * sin(u * TAU * 3), mid = -0.55 + 0.03 * sin(u * TAU * 4);
    const P = [[-0.98, 0.09, -0.36], [mid, 0.09, -0.36], [mid, hi, -0.36], [end[0], hi, -0.36], end];
    const W = 0.11, pa = geo.attributes.position; let k = 0;
    // one quad per run, each a little longer than the run so the corners are square
    for (let i = 0; i < 4; i++) { const c = P[i], d = P[i + 1], dx = d[0] - c[0], dy = d[1] - c[1], n = Math.hypot(dx, dy) || 1, ex = dx / n, ey = dy / n, a0 = [c[0] - ex * W, c[1] - ey * W], a1 = [d[0] + ex * (i < 3 ? W : 0), d[1] + ey * (i < 3 ? W : 0)];
      for (const [q, g] of [[a0, -1], [a0, 1], [a1, -1], [a1, 1]]) pa.setXYZ(k++, q[0] - ey * W * g, q[1] + ex * W * g, (q === a0 ? c[2] : d[2]) + i * 0.002); }
    pa.needsUpdate = true; geo.computeBoundingSphere();
    tipA.position.set(end[0], end[1] + 0.03, end[2] - 0.02); tipA.rotation.z = Math.PI;
    waves.forEach((w, i) => { let k = 0; for (const a of onNone) { const z = (u - a - 0.035 - 0.012 * i) / 0.055; if (z > 0 && z < 1) k = z; } w.visible = k > 0; w.scale.setScalar(0.5 + 1.9 * k); w.scale.z = max(0.05, 1 - k); });
    const hit = max(0, t1 - 0.6, t2 - 0.6) * 2.5; marks.visible = hit > 0.02; marks.position.set(tip[0] + 0.24, tip[1] + 0.05, 0.2); marks.scale.setScalar(max(0.01, hit)); marks.rotation.z = -0.7;
  } };
}, 1.2, 0.86, 1, 8);

// ================= userspace: the plaster double. The toy breaks down; its mould shuts and opens on a white copy to be studied
sketch('core-cast-userspace', () => {
  const G = new THREE.Group();
  const stage = loose(bx(G, '#4a4f63', 2.5, 0.12, 0.8, 0, -0.06, -0.05));
  function drummer(white) {
    const c = (x) => (white ? (x === 'b' ? '#cfccc2' : '#f1eee4') : { a: '#3f6fd0', b: '#d8a84a', r: '#e0483c', s: '#c8d0dc', p: '#f4ead0', k: '#2a2f45' }[x] ?? x);
    const D = grp(G), legs = [-1, 1].map((s) => { const g = grp(D, s * 0.11, 0.36, 0); rod(g, c('s'), [0, 0, 0], [0, -0.31, 0], 0.035); bx(g, c('k'), 0.15, 0.08, 0.2, 0.01, -0.32, 0.03); return g; });
    const Body = grp(D, 0, 0.36, 0);
    rod(Body, c('a'), [0, -0.02, 0], [0, 0.46, 0], 0.2); for (const y of [0.04, 0.38]) rod(Body, c('b'), [0, y, 0], [0, y + 0.05, 0], 0.212);
    const Key = grp(Body, -0.2, 0.28, 0); rod(Key, c('b'), [0, 0, 0], [-0.14, 0, 0], 0.028); for (const s of [-1, 1]) ring(Key, c('b'), 0.075, 0.028, -0.2, s * 0.08, 0).rotation.y = 0.5;
    const Head = grp(Body, 0, 0.46, 0); rod(Head, c('s'), [0, 0, 0], [0, 0.22, 0], 0.13); rod(Head, c('r'), [0, 0.22, 0], [0, 0.34, 0], 0.15, 0.1); ball(Head, c('b'), 0.05, 0, 0.37, 0);
    const Drum = grp(Body, 0, 0.1, 0.3); rod(Drum, c('r'), [0, -0.1, 0], [0, 0.1, 0], 0.16); rod(Drum, c('p'), [0, 0.1, 0], [0, 0.125, 0], 0.165); for (const y of [-0.1, 0.09]) ring(Drum, c('b'), 0.162, 0.016, 0, y, 0).rotation.x = Math.PI / 2;
    const arms = [-1, 1].map((s) => { const g = grp(Body, s * 0.23, 0.38, 0.02); ball(g, c('b'), 0.055, 0, 0, 0); rod(g, c('s'), [0, 0, 0], [s * 0.1, -0.1, 0.12], 0.034); rod(g, c('b'), [s * 0.1, -0.1, 0.12], [s * 0.02, -0.08, 0.3], 0.028); ball(g, c('p'), 0.05, s * 0.02, -0.08, 0.3); return g; });
    return { D, legs, Body, Key, Head, Drum, arms };
  }
  const live = drummer(false), cast = drummer(true);
  loose(live.D); loose(cast.D);
  const pose = (d, t, beat, key) => { d.D.position.set(0, 0, 0); d.legs.forEach((l, i) => { l.rotation.x = -0.55 * max(0, (i ? 1 : -1) * sin(t)) * beat; });
    d.arms.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.x = L(-0.15, -1.15 * max(0, s * cos(t)), beat); a.rotation.z = 0; a.position.set(s * 0.23, 0.38, 0.02); });
    d.Key.rotation.x = key; d.Body.rotation.set(0, 0, 0.05 * sin(t) * beat); d.Body.position.set(0, 0.36 + 0.025 * Math.abs(sin(t)) * beat, 0); d.Head.position.set(0, 0.46, 0); d.Head.rotation.set(0, 0, 0); d.Drum.position.set(0, 0.1, 0.3); d.Drum.rotation.set(0, 0, 0); };
  // the last pose: one stick high, one foot up
  const LAST = (d) => { pose(d, 0, 1, 0.9); d.arms[1].rotation.x = -2.2; d.arms[0].rotation.x = -0.1; d.legs[1].rotation.x = -0.6; d.Body.rotation.z = 0.08; };
  const moulds = [-1, 1].map((s) => { const g = loose(grp(G)); add(g, new THREE.CylinderGeometry(0.52, 0.52, 1.32, 20, 1, true, s > 0 ? 0 : Math.PI, Math.PI), '#e9e5da', 0, 0.67, 0); const cap = add(g, new THREE.CylinderGeometry(0.52, 0.52, 0.05, 20, 1, false, s > 0 ? 0 : Math.PI, Math.PI), '#cfccc2', 0, 1.35, 0); add(g, new THREE.CylinderGeometry(0.49, 0.49, 1.28, 20, 1, true, s > 0 ? 0 : Math.PI, Math.PI), '#8d8878', 0, 0.67, 0); for (const y of [0.22, 1.05]) add(g, new THREE.CylinderGeometry(0.535, 0.535, 0.07, 20, 1, true, s > 0 ? 0 : Math.PI, Math.PI), '#9c988c', 0, y, 0); return g; });
  const lens = loose(grp(G)); ring(lens, '#ffd45a', 0.23, 0.045, 0, 0, 0); rod(lens, '#8a4a2a', [0.17, -0.17, 0], [0.42, -0.42, 0], 0.05); tube(lens, '#dff4ff', [[-0.13, 0.04, 0], [-0.09, 0.11, 0], [-0.02, 0.14, 0]], 0.018);
  return { G, tick(u) {
    const march = u < 0.3 ? u : 0.3, stutter = env(u, 0.22, 0.25, 0.29, 0.31);
    const t = march * TAU * 14 + 0.5 * stutter * sin(u * TAU * 40);
    pose(live, t, 1 - S(0.27, 0.3, u), march * TAU * 8 + 0.3 * stutter * sin(u * TAU * 30));
    // wind back up to the last pose (stick high), then give way
    const last = S(0.27, 0.32, u), fail = S(0.36, 0.44, u);
    live.arms[1].rotation.x = L(live.arms[1].rotation.x, -2.2, last * (1 - fail)); live.legs[1].rotation.x = L(live.legs[1].rotation.x, -0.6, last * (1 - fail)); live.Body.rotation.z += 0.08 * last * (1 - fail);
    const f = fail * fail;
    live.Body.position.y -= 0.25 * f; live.Body.rotation.z += 0.28 * f; live.Body.rotation.x = 0.2 * f;
    live.Head.position.set(0.24 * fail, 0.46 - 0.12 * f + 0.14 * sin(Math.PI * fail), 0); live.Head.rotation.z = -1.7 * fail;
    live.arms[0].position.set(-0.23 - 0.08 * f, 0.38 - 0.3 * f, 0.02); live.arms[0].rotation.z = -0.7 * f;
    live.Drum.position.set(0.08 * f, 0.1 + 0.02 * f, 0.3); live.D.position.y = 0.04 * f; live.Drum.rotation.z = -0.9 * f;
    live.legs.forEach((l, i) => (l.rotation.z = (i ? 1 : -1) * 0.8 * f));
    LAST(cast);
    const shut1 = S(0.46, 0.53, u) * (1 - S(0.58, 0.65, u)), shut2 = S(0.88, 0.93, u) * (1 - S(0.95, 1.0, u)), shut = max(shut1, shut2);
    const inside = u > 0.555 && u < 0.94;
    live.D.visible = !inside; cast.D.visible = inside;
    if (u >= 0.94) pose(live, 0, S(0.97, 1, u), 0);
    moulds.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(s * L(0.84, 0.0, shut) + 0.015 * sin(u * TAU * 40) * bump(u, 0.53, 0.58) , 0, -0.02); g.rotation.y = s * 1.15 * (1 - shut); g.scale.set(1.14, 1, 1.14); });
    const come = S(0.65, 0.71, u) * (1 - S(0.84, 0.89, u)), a = S(0.68, 0.85, u) * TAU * 1.5;
    lens.visible = come > 0.01; lens.scale.setScalar(max(0.01, come)); lens.position.set(L(0.9, 0.1 + 0.2 * cos(a), come), L(1.6, 0.8 + 0.28 * sin(a), come), 0.75);
  } };
}, 1.18, 0.78, 1, 8);

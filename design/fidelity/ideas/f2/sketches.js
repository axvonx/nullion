// Set f2: libraries, said sooner. Each starts from the critter's own code (e4, d3).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as SG from '../lib/signs.js';
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const extr = (p, c, pts, d, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth: d, bevelEnabled: false }), c, x, y, z);
/** shut for a moment round each time given */
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.018));
/** an eye looking along +z */
const eye = (p, x, y, z, r = 0.1) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.45, 1, 1, 0.6); return { e, q }; };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; };

// ---- retired, its name struck off, and the phone still rings: ring, answer, doze
function dust() {
  const G = new THREE.Group(), R = grp(G, -0.22, 0, 0); R.rotation.y = 0.3;
  const FL = '#a8a3b4', LIGHT = '#c6c1d0', FADE = '#c08a98', RED = '#d23f38', DEEP = '#8e2426';
  const C = grp(R), B = grp(C, 0, 0.45, 0), Sq = grp(B);
  ball(Sq, FL, 0.45, 0, 0, 0);
  for (let i = 0; i < 26; i++) { const y = 1 - (i + 0.5) / 26 * 1.75, r = Math.sqrt(1 - y * y), a = i * 2.4; const x = cos(a) * r, z = sin(a) * r; if (z > 0.62 && Math.abs(y) < 0.55) continue; ball(Sq, i % 3 ? FL : LIGHT, 0.15 + 0.03 * (i % 2), x * 0.39, max(-0.27, y * 0.39), z * 0.39); }
  const eyes = [-1, 1].map((s) => { const e = grp(Sq, s * 0.16, 0.03, 0.43); ball(e, PALE, 0.11, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.06, 0, 0, 0.05, 1, 1, 0.6); const lid = bx(Sq, '#5c5670', 0.2, 0.035, 0.05, s * 0.16, 0.03, 0.505); return { e, q, lid }; });
  const bow = grp(Sq, -0.2, 0.46, 0.14); for (const s of [-1, 1]) { ball(bow, FADE, 0.12, s * 0.13, 0.02 + s * 0.015, 0, 1.2, 0.65, 0.45); tube(bow, FADE, [[0, 0, 0], [s * 0.07, -0.09, 0.08], [s * 0.15, -0.17, 0.13]], 0.026); } ball(bow, '#96606e', 0.065, 0, 0, 0.02);
  const puffs = [...Array(10)].map((_, i) => free(ball(R, i % 2 ? '#efe6cc' : '#d8d2c4', i % 3 ? 0.07 : 0.1, 0, 0, 0)));
  const zs = [0, 1, 2].map(() => { const g = SG.face(R, 0, 0, 0); SG.zed(g, '#bfe0ff'); return g; });
  // its name plate, struck through
  const tag = free(grp(R, -0.86, 0, 0.46)); tag.rotation.y = 0.12; rod(tag, '#7a4a2c', [0, 0, -0.03], [0, 0.4, -0.03], 0.04); bx(tag, '#fff3d2', 0.74, 0.44, 0.05, 0, 0.5, 0); ['..#..#.#..', '.#..#...#.', '###.#...#.', '.#..#...#.', '.#...#.#..'].forEach((l, j) => [...l].forEach((c, i) => { if (c === '#') bx(tag, '#3a3550', 0.064, 0.064, 0.02, (i - 4.2) * 0.064, 0.628 - j * 0.064, 0.03); })); bx(tag, '#e0322c', 0.8, 0.045, 0.03, 0, 0.5, 0.055).rotation.z = 0.42;
  // an old dial telephone
  const PX = 1.06, T = free(grp(R, PX, 0, 0)); extr(T, RED, [[-0.34, 0], [0.34, 0], [0.2, 0.42], [-0.2, 0.42]], 0.4, 0, 0, -0.2);
  const dial = grp(T, 0, 0.2, 0.2); add(dial, new THREE.CylinderGeometry(0.15, 0.15, 0.04, 20), PALE, 0, 0, 0.01).rotation.x = PI / 2; add(dial, new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), DEEP, 0, 0, 0.02).rotation.x = PI / 2;
  for (const s of [-1, 1]) bx(T, DEEP, 0.07, 0.12, 0.2, s * 0.13, 0.46, 0);
  const rec = free(grp(R)); rod(rec, RED, [-0.24, 0.05, 0], [0.24, 0.05, 0], 0.06); for (const s of [-1, 1]) add(rec, new THREE.CylinderGeometry(0.09, 0.115, 0.13, 14), RED, s * 0.27, 0, 0);
  const cord = [...Array(8)].map(() => free(link(R, DEEP, 0.022)));
  const arm = link(R, FL, 0.075), paw = ball(R, LIGHT, 0.12, 0, 0, 0);
  const waves = [-1, 1].flatMap((s) => [0, 1].map((j) => { const g = SG.face(R, 0, 0, 0); const P = [...Array(7)].map((_, i) => { const a = (i / 6 - 0.5) * 1.5; return [s * cos(a) * (0.13 + j * 0.13), sin(a) * (0.13 + j * 0.13), 0]; }); tube(g, '#ffe14a', P, 0.034); return { g, s, j }; }));
  return { G, tick(u) {
    const t = u * 3.4;
    const ringing = env(t, 0.02, 0.12, 0.85, 0.95), rr = ringing * (0.55 + 0.45 * Math.sign(sin((t - 0.02) * TAU * 1.6)) * min(1, 4 * Math.abs(sin((t - 0.02) * TAU * 1.6)))), buzz = rr * sin(t * TAU * 9);
    const startle = bump(t, 0.3, 0.75), gasp = 0, sneeze = 0.6 * bump(t, 0.24, 0.62), breath = sin(u * TAU * 2);
    const take = S(0.72, 0.95, t) * (1 - S(2.45, 2.65, t)), ear = S(0.95, 1.25, t) * (1 - S(2.15, 2.45, t)), talk = env(t, 1.25, 1.35, 2.0, 2.15);
    B.rotation.z = 0.16 * gasp - 0.24 * sneeze - 0.1 * ear + 0.06 * talk * sin(t * TAU * 2.5) - 0.08 * take * (1 - ear);
    B.position.y = 0.45 + 0.14 * startle + 0.05 * sneeze;
    const sx = 1 - 0.08 * gasp + 0.14 * sneeze, sy = 1 + 0.035 * breath * (1 - gasp) + 0.13 * gasp - 0.15 * sneeze; Sq.scale.set(sx, sy, sx); Sq.position.y = -0.4 * (1 - sy);
    const open = env(t, 0.3, 0.42, 2.45, 2.75);
    eyes.forEach(({ e, q, lid }) => { e.scale.y = max(0.08, open); q.position.set(0.04 * open * (1 - talk), 0, 0.05); q.scale.y = max(0.08, open); lid.position.y = 0.03 - 0.015 * (1 - open) + 0.11 * open; });
    bow.rotation.z = 0.05 * breath - 0.25 * sneeze;
    puffs.forEach((o, i) => { const k = min(1, max(0, (t - 0.34 - (i % 3) * 0.04) / 0.95)), side = i % 2 ? -1 : 1, a = -0.2 + ((i * 3) % 10) * 0.12, d = 0.5 + 0.6 * Math.sqrt(k) * (0.5 + 0.5 * ((i * 3) % 5) / 4); o.position.set(side * cos(a) * d, max(0.1, 0.42 + sin(a) * d * 0.7 - 0.25 * k * k), 0.3); size(o, k <= 0 ? 0 : (1 - S(0.5, 1, k)) * S(0, 0.12, k)); });
    T.rotation.z = 0.045 * buzz; T.position.y = 0.02 * Math.abs(buzz);
    const home = [PX, 0.58 + 0.05 * Math.abs(buzz), 0], at = [0.56, 0.52, 0.3], rp = [L(home[0], at[0], ear), L(home[1], at[1], ear) + 0.22 * sin(PI * ear), L(home[2], at[2], ear)];
    rec.position.set(...rp); rec.rotation.z = 0.06 * buzz + 1.25 * ear + 0.05 * talk * sin(t * TAU * 2.5);
    const ca = [PX - 0.3, 0.06, 0.12], cb = [rp[0] + 0.27 * cos(rec.rotation.z) * (ear > 0.02 ? L(1, -1, ear) : 1), rp[1] - 0.07 + 0.27 * sin(rec.rotation.z) * L(1, -1, ear), rp[2]];
    const cp = [...Array(9)].map((_, i) => { const k = i / 8; return [L(ca[0], cb[0], k) - 0.12 * sin(PI * k) * (1 - ear), max(0.03, L(ca[1], cb[1], k) - 0.16 * sin(PI * k)), L(ca[2], cb[2], k) + 0.12 * sin(PI * k)]; }); cord.forEach((o, i) => { place(o, cp[i], cp[i + 1]); o.visible = ear > 0.04; });
    const rest = [0.3, 0.4, 0.2], hold = [rp[0], rp[1] + 0.05, rp[2] + 0.07], hand = [0, 1, 2].map((i) => L(rest[i], hold[i], take)); place(arm, [0.25, 0.4, 0.15], hand); paw.position.set(...hand); size(paw, 0.6 + 0.4 * take);
    waves.forEach(({ g, s, j }) => { g.position.set(PX + s * 0.36, 0.78, 0.1); SG.show(g, rr > 0.3 ? S(0.3, 0.7, rr) * (0.9 + 0.12 * j) : 0); });
    zs.forEach((g, i) => { const w = (t - 2.55 + 3.4) % 3.4, k = min(1, max(0, (w - i * 0.22) / 0.72)); g.position.set(0.42 + 0.3 * k, 0.95 + 0.42 * k, 0.3); SG.show(g, (0.2 + 0.24 * k) * S(0, 0.15, k) * (1 - S(0.8, 1, k))); });
  } };
}

// ---- the symbol table: asked for a symbol, it pulls out that card: symbol and place
function cardBot() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.42;
  const WOOD = '#b9773f', EDGE = '#7a4a24', BRASS = '#ffd45a';
  const C = grp(R), B = grp(C);
  bx(B, WOOD, 0.74, 0.34, 0.52, 0, 0.66, 0); bx(B, EDGE, 0.8, 0.07, 0.58, 0, 0.86, 0);
  for (const s of [-1, 1]) bx(B, WOOD, 0.07, 0.34, 0.52, s * 0.335, 0.33, 0); bx(B, EDGE, 0.74, 0.34, 0.05, 0, 0.33, -0.235); bx(B, EDGE, 0.74, 0.07, 0.56, 0, 0.15, 0);
  bx(B, '#2a2030', 0.52, 0.16, 0.04, 0, 0.69, 0.26);
  const visor = [-1, 1].map((s) => bx(B, '#7ff0ff', 0.11, 0.09, 0.03, s * 0.12, 0.69, 0.285));
  const dr = grp(B, 0, 0.33, 0); bx(dr, WOOD, 0.58, 0.27, 0.06, 0, 0, 0.27); bx(dr, EDGE, 0.54, 0.04, 0.48, 0, -0.11, 0.02); for (const s of [-1, 1]) bx(dr, EDGE, 0.035, 0.17, 0.48, s * 0.265, -0.03, 0.02);
  ball(dr, BRASS, 0.07, 0, -0.01, 0.33);
  const cards = [...Array(5)].map((_, i) => { const g = free(grp(dr, 0, -0.09, -0.16 + i * 0.085)); bx(g, i % 2 ? '#f6ecd2' : '#e4d4a8', 0.42, 0.22, 0.025, 0, 0.11, 0); bx(g, '#c23b32', 0.12, 0.05, 0.03, -0.12 + i * 0.06, 0.235, 0); return g; });
  const feet = [-1, 1].map((s) => ball(C, EDGE, 0.13, s * 0.22, 0.065, 0.04, 1.2, 0.6, 1.4));
  const legs = [-1, 1].map(() => link(C, EDGE, 0.05));
  // the question, a symbol and a question mark; the answer, the same symbol and its shelf number
  const SYM = [(p, x) => SG.star(p, '#e2453c', 0.4, x, 0), (p, x) => SG.moon(p, '#3b6fd4', 0.42, x, 0)], NUM = ['111001010010010', '010110010010111'];
  const mark = (p, c, x) => { const g = grp(p, x, 0, 0.02); tube(g, c, [[-0.11, 0.09], [-0.08, 0.17], [0.01, 0.2], [0.1, 0.15], [0.1, 0.06], [0.01, -0.01], [0, -0.08]].map(([a, b]) => [a, b, 0]), 0.042); ball(g, c, 0.052, 0, -0.19, 0); };
  const digit = (p, c, bits, x) => { for (let i = 0; i < 15; i++) if (bits[i] === '1') bx(p, c, 0.092, 0.082, 0.05, x + ((i % 3) - 1) * 0.09, (2 - floor(i / 3)) * 0.08, 0.05); };
  const asks = SYM.map((f) => { const g = SG.face(R, 0, 0, 0); f(g, -0.23); mark(g, '#ffe14a', 0.24); return g; });
  const hits = SYM.map((f, i) => { const g = SG.face(R, 0, 0, 0); bx(g, '#fff6dd', 0.98, 0.54, 0.05, 0, 0, 0); f(g, -0.24).position.z = 0.06; digit(g, '#2a2030', NUM[i], 0.25); return g; });
  return { G, tick(u) {
    const n = u < 0.5 ? 0 : 1, t = (u * 2 - n) * 1.9; // one question each half of the loop
    const open = S(0.42, 0.62, t) * (1 - S(1.2, 1.42, t)), up = over(t, 0.72, 1.0), hop = bump(t, 0.8, 1.15);
    const lean = env(t, 0.05, 0.25, 0.45, 0.65);
    B.position.y = 0.07 * hop + 0.012 * sin(u * TAU * 4); B.rotation.z = (n ? -1 : 1) * 0.07 * lean;
    feet.forEach((o, i) => { const s = i ? 1 : -1; place(legs[i], [s * 0.22, 0.065, 0], [s * 0.22, 0.17 + B.position.y, 0]); });
    dr.position.z = 0.44 * open;
    asks.forEach((g, i) => { SG.show(g, i === n ? SG.pop(0.02, 0.8, t, 0.12) : 0); g.position.set(0, 1.32 + 0.02 * sin(u * TAU * 4), 0.25); });
    hits.forEach((g, i) => { SG.show(g, i === n ? S(0.7, 0.85, t) * (1 - S(1.75, 1.88, t)) : 0); g.position.set(0, L(0.5, 1.32, up) + 0.012 * sin(u * TAU * 4), L(0.5, 0.25, up)); });
    cards.forEach((g, i) => { const flick = bump(t, 0.5 + i * 0.05, 0.66 + i * 0.05); g.rotation.x = 0.5 * flick * open; g.position.y = -0.09 + 0.14 * flick * open; });
    visor.forEach((o, i) => { o.position.x = (i ? 1 : -1) * 0.12; o.position.y = 0.69 + 0.03 * lean - 0.03 * bump(t, 0.45, 0.8) + 0.02 * up * (1 - S(1.6, 1.88, t)); o.scale.y = blink(t / 1.9, 0.93) * (1 + 0.45 * hop); });
  } };
}

// ---- technical debt: the book has split; it slaps a plaster on, and another, and never mends the crack
const plaster = (p, k = 1) => { const g = grp(p), c = '#eeb184'; bx(g, c, 0.36 * k, 0.19, 0.035, 0, 0, 0); for (const s of [-1, 1]) add(g, new THREE.CylinderGeometry(0.095, 0.095, 0.035, 14), c, s * 0.18 * k, 0, 0).rotation.x = PI / 2; bx(g, '#fff0d8', 0.16, 0.15, 0.05, 0, 0, 0); return g; };
function silverfish() {
  const O = new THREE.Group(), G = grp(O, 0.08, 0, 0), A = '#dbe5f4', B = '#8fa4c8', RED = '#b8383e', DEEP = '#7c2530', PAGE = '#efe3c2';
  const W = 0.98, H = 1.5, D = 0.3, K = grp(G, 0.66, 0, 0); K.rotation.y = -0.38;
  // the split: a zigzag from the spine (left) to the far edge; the top half turns on the far end of it
  const Z = [[-W / 2, 0.86], [-0.3, 0.7], [-0.14, 0.86], [0.06, 0.68], [0.22, 0.82], [W / 2, 0.7]], PV = [W / 2, 0.7];
  const half = (top) => { const g = grp(K, ...PV, 0), at = (P) => P.map(([x, y]) => [x - PV[0], y - PV[1]]), y = top ? H : 0, i = top ? -0.05 : 0.05;
    const cov = at([...Z, [W / 2, y], [-W / 2, y]]), pg = at([...Z.slice(0, -1), [W / 2 - 0.05, 0.71], [W / 2 - 0.05, y + i], [-W / 2, y + i]]);
    extr(g, RED, cov, 0.05, 0, 0, D / 2 - 0.05); extr(g, RED, cov, 0.05, 0, 0, -D / 2); extr(g, PAGE, pg, D - 0.1, 0, 0, -D / 2 + 0.05);
    const h = top ? H - 0.86 : 0.86; bx(g, DEEP, 0.06, h, D, -W - 0.02, (top ? 0.86 + h / 2 : h / 2) - PV[1], 0); return g; };
  const lo = half(false), hi = half(true);
  for (const [g, a] of [[lo, 0], [hi, 0.012]]) tube(g, '#2a0d14', Z.flatMap((q, i) => (i ? [[(Z[i - 1][0] + q[0]) / 2, (Z[i - 1][1] + q[1]) / 2], q] : [q])).map(([x, y]) => [x - PV[0], y - PV[1] + a, D / 2 + 0.005]), 0.018);
  const on = (g, x, y, r, k) => { const p = plaster(g, k); p.position.set(x - PV[0], y - PV[1], D / 2 + 0.02); p.rotation.z = r; return p; };
  on(lo, 0.02, 0.36, 0.2); on(hi, 0.16, 1.22, -0.35); on(hi, 0.26, 1.16, 0.7).position.z += 0.02;
  on(hi, -0.02, 0.86, 1.15); on(hi, 0.26, 0.84, 1.75); // older ones, still holding by their upper ends
  const F = grp(G), N = 9, seg = [];
  for (let i = 0; i < N; i++) { const k = 1 - i / (N + 1), g = grp(F); ball(g, i % 2 ? B : A, i ? 0.21 * k + 0.03 : 0.25, 0, 0, 0, 0.95, i ? 0.85 : 0.95, 1.05); seg.push(g); }
  const Hd = grp(seg[0]), eyes = [-1, 1].map((s) => { const e = grp(Hd, 0.12, 0.09, s * 0.14); ball(e, PALE, 0.115, 0, 0, 0); const q = ball(e, INK, 0.07, 0.06, 0, s * 0.03 + 0.03); return { e, q }; });
  const feel = [-1, 1].map((s) => { const f = grp(Hd, -0.02, 0.18, s * 0.09); tube(f, A, [[0, 0, 0], [-0.02, 0.2, s * 0.06], [-0.16, 0.38, s * 0.14], [-0.4, 0.44, s * 0.2]], 0.026); return f; });
  const tail = grp(seg[N - 1]); for (const s of [-1, 0, 1]) tube(tail, B, [[0, 0, 0], [-0.13, 0.05, s * 0.1], [-0.3, 0.06 + (s ? 0 : 0.1), s * 0.2]], 0.024);
  const feet = [4, 5, 6].flatMap((i) => [-1, 1].map((s) => { const g = grp(seg[i], 0, -0.02, s * 0.1); rod(g, B, [0, 0, 0], [0.04, -0.15, s * 0.1], 0.035, 0.025); return g; }));
  const arms = [-1, 1].map(() => [link(G, B, 0.04), ball(G, B, 0.065, 0, 0, 0)]);
  const next = free(plaster(G)), fresh = free(plaster(G)), gone = free(plaster(G)); next.rotation.y = fresh.rotation.y = gone.rotation.y = K.rotation.y;
  const loc = (x, y, z) => { const c = cos(K.rotation.y), s = sin(K.rotation.y); return [K.position.x + x * c + z * s, y, K.position.z - x * s + z * c]; }, SPOT = loc(-0.32, 0.8, D / 2 + 0.03), RZ = 1.35;
  const bits = grp(G, ...SPOT), pow = SG.burst(bits, 6, (g) => SG.star(g, '#ffe14a', 0.17, 0, 0, 4, 0.13), 0.42);
  return { G: O, tick(u) {
    const t = u * 2.8; // it holds; it splits at 0.75; slapped shut at 1.6; the next plaster is already out
    const T0 = 0.75, HIT = 1.6, split = (S(T0, T0 + 0.16, t) + 0.12 * bump(t, T0 + 0.16, T0 + 0.5)) * (1 - S(HIT - 0.04, HIT + 0.05, t)), creak = env(t, 0.3, 0.6, 0.7, T0) * sin(t * TAU * 9);
    hi.rotation.z = -0.3 * split - 0.012 * creak - 0.012;
    const shock = env(t, T0, T0 + 0.1, 1.15, 1.35), wind = env(t, 1.12, 1.35, 1.42, 1.56), hit = env(t, 1.42, HIT, 1.72, 2.05), glad = env(t, 1.95, 2.1, 2.6, 2.8), nod = glad * sin((t - 1.95) * TAU * 2.35);
    const hx = -0.42 - 0.14 * shock - 0.12 * wind + 0.2 * hit, hy = 0.86 + 0.07 * shock + 0.06 * wind - 0.02 * hit + 0.025 * nod;
    seg.forEach((g, i) => { const k = i / (N - 1), r = 1 - (1 - k) ** 1.0, down = S(0, 0.62, r); g.position.set(L(hx, -1.32, r ** 1.25) + 0.1 * sin(PI * r) * (1 - r), max(0.16 - 0.08 * k, L(hy, 0.17, down)), 0.06 + 0.03 * sin(u * TAU * 2 - i * 0.8) * r); });
    Hd.rotation.set(0, -0.45, 0.1 * shock - 0.12 * hit + 0.08 * nod);
    feel.forEach((f, i) => { f.rotation.z = 0.07 * sin(u * TAU * 3 + i) + 0.35 * shock - 0.25 * hit; }); tail.rotation.y = 0.2 * sin(u * TAU * 3);
    eyes.forEach(({ e, q }) => { const k = 1 + 0.25 * shock; e.scale.set(k, k * blink(u, 0.1, 0.9) * (1 - 0.35 * hit), k); q.position.y = 0.02 * shock - 0.02 * (1 - shock); });
    // the plaster: in its hands until the slap, then on the book until the book splits again
    const chest = seg[1].position, held = [hx + 0.27, hy - 0.27 + 0.1 * wind, 0.34], go = S(1.42, HIT, t);
    fresh.position.set(...held.map((v, i) => L(v, SPOT[i], go))); fresh.rotation.z = L(0.9, RZ, go);
    next.position.set(...(t < T0 ? SPOT : held)); next.rotation.z = t < T0 ? RZ : 0.9; SG.show(next, t < T0 ? 1 : SG.pop(1.98, 9, t, 0.16)); // on the book until it splits; then the next one in hand
    const f = min(1, max(0, (t - T0) / 0.75)); gone.position.set(SPOT[0] - 0.35 * f, SPOT[1] + 1.5 * f - 1.9 * f * f, SPOT[2] + 0.35 * f); gone.rotation.z = RZ + 5 * f; SG.show(gone, f <= 0 || f >= 1 ? 0 : 1 - S(0.7, 1, f));
    const grab = 1 - env(t, 1.7, 1.86, 1.94, 2.06);
    arms.forEach(([a, h], i) => { const s = i ? 1 : -1, p = t < 1.9 ? fresh.position : next.position, rest = [chest.x + 0.26, chest.y - 0.1 + 0.14 * shock + 0.03 * nod, chest.z + 0.16 * s + 0.06], hand = [p.x - 0.06, p.y + s * 0.1, p.z + 0.03].map((v, j) => L(rest[j], v, grab)); place(a, [chest.x + 0.08, chest.y, chest.z + 0.1 * s], hand); h.position.set(...hand); });
    pow((t - HIT) / 0.45);
  } };
}

// ---- external fragmentation: three free places on the shelf, and the wide book needs two side by side
function gap() {
  const G = new THREE.Group(), U = 0.32, HB = 0.86, FY = 0.1, DP = 0.4, WOOD = '#7a4a2c', RED = '#e0342f', DEEP = '#8e1f24';
  const shelf = free(grp(G)), ROW = 'b.bb.bb.b', X = (i) => (i - 4) * U, cols = ['#3f74a8', '#4b8f58', '#7a57a6', '#3f8f8a', '#4b5fae', '#75589a'];
  const E = 4.5 * U; bx(shelf, WOOD, E * 2 + 0.3, 0.1, DP + 0.12, 0, FY - 0.05, 0); for (const s of [-1, 1]) bx(shelf, WOOD, 0.1, HB + 0.1, DP + 0.12, s * (E + 0.06), FY + HB / 2, 0); bx(shelf, '#33201a', E * 2, HB - 0.1, 0.03, 0, FY + HB / 2 - 0.05, -DP / 2 - 0.03);
  let k = 0; [...ROW].forEach((c, i) => { if (c !== 'b') return; const q = cols[k++ % 6]; bx(shelf, q, U - 0.012, HB, DP, X(i), FY + HB / 2, 0); for (const y of [0.14, HB - 0.14]) bx(shelf, '#e9d08a', U - 0.03, 0.04, 0.012, X(i), FY + y, DP / 2 + 0.004); });
  const C = grp(G), Q = grp(C), BW = U * 2 - 0.02, BH = 0.86;
  bx(Q, RED, BW, BH, 0.4, 0, BH / 2, 0.02); bx(Q, '#f6ecd2', BW - 0.1, 0.04, 0.32, 0, BH + 0.005, 0); for (const y of [0.1, BH - 0.1]) bx(Q, '#ffd66a', BW + 0.015, 0.055, 0.415, 0, y, 0.02);
  const eyes = [-1, 1].map((s) => eye(Q, s * 0.145, 0.53, 0.235, 0.125)), brow = [-1, 1].map((s) => { const b = bx(Q, DEEP, 0.2, 0.05, 0.05, s * 0.15, 0.7, 0.25); return b; }), mouth = bx(Q, DEEP, 0.16, 0.04, 0.03, 0, 0.29, 0.235);
  const legs = [-1, 1].map((s) => { const g = grp(Q, s * 0.075, 0.02, 0.06); const l = link(g, '#ff8a5c', 0.04), f = ball(g, '#ffc24a', 0.075, 0, 0, 0, 0.9, 0.7, 1.3); return { l, f, s }; });
  const STOP = [1, 4, 7, 4].map(X);
  return { G, tick(u) {
    const n = min(3, floor(u * 4)), t = u * 4 - n, a = STOP[n], b = STOP[(n + 1) % 4], dir = Math.sign(b - a); // each quarter: legs in, shove, shove, hop on
    const j = S(0.62, 0.98, t), air = 4 * j * (1 - j), out = S(0.55, 0.68, t) * (1 - S(0.9, 1, t)), shove = bump(t, 0.12, 0.32) + bump(t, 0.32, 0.52), land = bump(t, 0, 0.14), crouch = bump(t, 0.5, 0.68);
    C.position.set(L(a, b, j), FY + HB + 0.42 * air, 0.0);
    const sy = 1 - 0.1 * shove - 0.08 * land - 0.06 * crouch + 0.05 * air; Q.scale.set(1 + 0.05 * shove + 0.03 * land, sy, 1); Q.rotation.z = -0.1 * dir * air + 0.035 * sin(t * TAU * 5) * env(t, 0.1, 0.2, 0.45, 0.55);
    legs.forEach(({ l, f, s }) => { const y = L(-0.36, -0.13, out), kick = env(t, 0.1, 0.2, 0.45, 0.55) * sin(t * TAU * 5) * 0.09 * s; f.position.set(0.0, y, 0.03 + kick); place(l, [0, 0.03, 0], [0, y, kick]); });
    eyes.forEach(({ e, q }) => { e.scale.y = 1 - 0.35 * shove; q.position.x = 0.05 * dir * S(0.5, 0.62, t); q.position.y = L(-0.05, -0.02, S(0.5, 0.62, t)); });
    brow.forEach((o, i) => { o.rotation.z = (i ? 1 : -1) * 0.3 * shove - (i ? 1 : -1) * 0.25 * (1 - shove); o.position.y = 0.7 - 0.04 * shove; }); mouth.scale.x = 1 + 0.4 * shove;
  } };
}

sketch('dust-sleeper-libraries--quick', dust, 1.34, 0.76, 0, 3.4);
sketch('card-bot-libraries--quick', cardBot, 1.0, 0.8, 0, 3.8);
sketch('silverfish-libraries--quick', silverfish, 1.34, 0.8, 1, 2.8);
sketch('book-gap-libraries--quick', gap, 1.36, 1.1, 1, 4);

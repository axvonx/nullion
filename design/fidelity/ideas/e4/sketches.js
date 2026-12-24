// Set e4: libraries, mended after the reviews. Each starts from the critter's own code (d3, c1, a1).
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

// ---- two packages that need each other: each snake holds the other's tail; one tries to leave and is hauled back
const GLYPH = { A: '010101111101101', B: '110101110101110' };
function pair() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.35;
  const N = 24, RAD = 0.6, r = 0.14, SPAN = 0.88 * PI, LEN = SPAN * RAD;
  const make = (col, belly, ch) => {
    const g = grp(R), body = [...Array(N)].map((_, i) => { const s = i / (N - 1); return ball(g, col, r * (0.42 + 0.58 * S(0, 0.32, s)), 0, 0, 0); });
    const H = grp(g); ball(H, col, 0.2, -0.02, 0, 0, 1.1, 0.95, 1.05); ball(H, col, 0.15, 0.17, 0.1, 0, 1.4, 0.55, 1.1); const jaw = grp(H, 0.03, -0.06, 0); ball(jaw, belly, 0.125, 0.12, -0.03, 0, 1.4, 0.42, 1.1);
    const eyes = [-1, 1].map((s) => { const e = grp(H, 0.0, 0.15, s * 0.14); ball(e, PALE, 0.105, 0, 0, 0); const q = ball(e, INK, 0.06, 0.04, 0, s * 0.075); return { e, q, s }; });
    const bk = grp(g); bx(bk, '#fff1cf', 0.4, 0.46, 0.1, 0, 0, 0); bx(bk, belly, 0.06, 0.48, 0.12, -0.2, 0, 0); [...GLYPH[ch]].forEach((b, i) => { if (b === '1') bx(bk, INK, 0.072, 0.072, 0.03, 0.03 + (i % 3 - 1) * 0.07, (2 - floor(i / 3)) * 0.07, 0.06); });
    return { body, H, jaw, eyes, bk };
  };
  const A = make('#e2468f', '#ffc2dc', 'A'), B = make('#35a854', '#d9ef8a', 'B');
  const pts = (x, y, a0, bend) => { const P = []; let a = a0; const ds = LEN / (N - 1); for (let i = 0; i < N; i++) { const s = i / (N - 1); P.push([x, y, a]); const da = bend(s) * SPAN / (N - 1); x += cos(a + da / 2) * ds; y += sin(a + da / 2) * ds; a += da; } return P; };
  const lay = (O, P, headTurn) => { O.body.forEach((o, i) => o.position.set(P[i][0], P[i][1], 0)); const e = P[N - 1]; O.H.position.set(e[0], e[1], 0); O.H.rotation.z = headTurn(e[2]); };
  return { G, tick(u) {
    const t = u * 6.5;
    const open = S(0.9, 2.0, t) * (1 - S(3.7, 4.35, t)), strain = env(t, 1.9, 2.2, 3.4, 3.7), tug = sin((t - 2) * TAU * 1.6) * strain, land = bump(t, 4.25, 4.75);
    R.position.x = -0.5 + 0.06 * tug - 0.05 * land;
    const y0 = r + 0.02;
    const k = open * (1 + 0.06 * tug);
    // the tail lies on the floor at the bottom of the ring, in the other's mouth
    const a = pts(0, y0, 0, (s) => L(1, 0.95 * S(0.25, 0.7, s) * (1 + 0.12 * tug), k)); lay(A, a, (h) => L(h, 0.05 + 0.12 * tug, open * 0.9));
    const b = pts(0, y0 + 2 * RAD + 0.0, PI, () => 1 - 0.04 * open * (1 + tug)); const bh = b[N - 1], want = [-0.185, y0 + 0.0]; // keep the holding head just behind the held tail
    b.forEach((q, i) => { const w = i / (N - 1); q[0] += (want[0] - bh[0]) * w; q[1] += (want[1] - bh[1]) * w; }); lay(B, b, () => -0.02 + 0.05 * tug);
    A.jaw.rotation.z = -0.5 * bump(t, 0.7, 1.4) - 0.35 * env(t, 2.2, 2.4, 3.6, 4.2); B.jaw.rotation.z = 0;
    const mid = floor(N * 0.52); for (const [O, P, o] of [[A, a, open], [B, b, 0]]) { const q = P[mid]; O.bk.position.set(q[0], max(q[1], 0.3 * o), 0.17); O.bk.rotation.z = 0.05 * sin(u * TAU * 3) + 0.1 * tug * o; }
    A.eyes.forEach(({ e, q, s }) => { e.scale.setScalar(1 + 0.3 * strain); e.scale.y *= blink(u, 0.08, 0.8); q.position.x = 0.04 + 0.02 * open; }); B.eyes.forEach(({ e, q }) => { e.scale.y = blink(u, 0.2, 0.62, 0.9) * (1 - 0.35 * strain); });
  } };
}

// ---- the dust sleeper: it sleeps until somebody calls
function dust() {
  const G = new THREE.Group(), R = grp(G, -0.38, 0, 0); R.rotation.y = 0.3;
  const FL = '#a8a3b4', LIGHT = '#c6c1d0', FADE = '#c08a98', RED = '#d23f38', DEEP = '#8e2426';
  const C = grp(R), B = grp(C, 0, 0.45, 0), Sq = grp(B);
  ball(Sq, FL, 0.45, 0, 0, 0);
  for (let i = 0; i < 26; i++) { const y = 1 - (i + 0.5) / 26 * 1.75, r = Math.sqrt(1 - y * y), a = i * 2.4; const x = cos(a) * r, z = sin(a) * r; if (z > 0.62 && Math.abs(y) < 0.55) continue; ball(Sq, i % 3 ? FL : LIGHT, 0.15 + 0.03 * (i % 2), x * 0.39, max(-0.27, y * 0.39), z * 0.39); }
  const eyes = [-1, 1].map((s) => { const e = grp(Sq, s * 0.16, 0.03, 0.43); ball(e, PALE, 0.11, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.06, 0, 0, 0.05, 1, 1, 0.6); const lid = bx(Sq, '#5c5670', 0.2, 0.035, 0.05, s * 0.16, 0.03, 0.505); return { e, q, lid }; });
  const bow = grp(Sq, -0.2, 0.46, 0.14); for (const s of [-1, 1]) { ball(bow, FADE, 0.12, s * 0.13, 0.02 + s * 0.015, 0, 1.2, 0.65, 0.45); tube(bow, FADE, [[0, 0, 0], [s * 0.07, -0.09, 0.08], [s * 0.15, -0.17, 0.13]], 0.026); } ball(bow, '#96606e', 0.065, 0, 0, 0.02);
  const puffs = [...Array(10)].map((_, i) => free(ball(R, i % 2 ? '#efe6cc' : '#d8d2c4', i % 3 ? 0.07 : 0.1, 0, 0, 0)));
  const zs = [0, 1, 2].map(() => { const g = SG.face(R, 0, 0, 0); SG.zed(g, '#bfe0ff'); return g; });
  // an old dial telephone
  const PX = 1.06, T = free(grp(R, PX, 0, 0)); extr(T, RED, [[-0.34, 0], [0.34, 0], [0.2, 0.42], [-0.2, 0.42]], 0.4, 0, 0, -0.2);
  const dial = grp(T, 0, 0.2, 0.2); add(dial, new THREE.CylinderGeometry(0.15, 0.15, 0.04, 20), PALE, 0, 0, 0.01).rotation.x = PI / 2; add(dial, new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16), DEEP, 0, 0, 0.02).rotation.x = PI / 2;
  for (const s of [-1, 1]) bx(T, DEEP, 0.07, 0.12, 0.2, s * 0.13, 0.46, 0);
  const rec = free(grp(R)); rod(rec, RED, [-0.24, 0.05, 0], [0.24, 0.05, 0], 0.06); for (const s of [-1, 1]) add(rec, new THREE.CylinderGeometry(0.09, 0.115, 0.13, 14), RED, s * 0.27, 0, 0);
  const cord = [...Array(8)].map(() => free(link(R, DEEP, 0.022)));
  const arm = link(R, FL, 0.075), paw = ball(R, LIGHT, 0.12, 0, 0, 0);
  const waves = [-1, 1].flatMap((s) => [0, 1].map((j) => { const g = SG.face(R, 0, 0, 0); const P = [...Array(7)].map((_, i) => { const a = (i / 6 - 0.5) * 1.5; return [s * cos(a) * (0.13 + j * 0.13), sin(a) * (0.13 + j * 0.13), 0]; }); tube(g, '#ffe14a', P, 0.034); return { g, s, j }; }));
  return { G, tick(u) {
    const t = u * 7;
    const ringing = env(t, 1.5, 1.6, 2.9, 3.0), rr = ringing * (0.55 + 0.45 * Math.sign(sin((t - 1.5) * TAU * 1.6)) * min(1, 4 * Math.abs(sin((t - 1.5) * TAU * 1.6)))), buzz = rr * sin(t * TAU * 9);
    const startle = bump(t, 2.05, 2.55), gasp = env(t, 2.6, 2.95, 3.0, 3.12), sneeze = bump(t, 3.0, 3.45), breath = sin(u * TAU * 3);
    const take = S(3.55, 3.85, t) * (1 - S(5.3, 5.6, t)), ear = S(3.85, 4.25, t) * (1 - S(4.9, 5.3, t)), talk = env(t, 4.25, 4.4, 4.75, 4.9);
    B.rotation.z = 0.16 * gasp - 0.24 * sneeze - 0.1 * ear + 0.06 * talk * sin(t * TAU * 2.5) - 0.08 * take * (1 - ear);
    B.position.y = 0.45 + 0.14 * startle + 0.05 * sneeze;
    const sx = 1 - 0.08 * gasp + 0.14 * sneeze, sy = 1 + 0.035 * breath * (1 - gasp) + 0.13 * gasp - 0.15 * sneeze; Sq.scale.set(sx, sy, sx); Sq.position.y = -0.4 * (1 - sy);
    const open = max(env(t, 2.05, 2.25, 2.7, 2.95), env(t, 3.4, 3.6, 5.6, 6.1)) * blink(u, 0.64);
    eyes.forEach(({ e, q, lid }) => { e.scale.y = max(0.08, open); q.position.set(0.04 * open * (1 - talk), 0, 0.05); q.scale.y = max(0.08, open); lid.position.y = 0.03 - 0.015 * (1 - open) + 0.11 * open; });
    bow.rotation.z = 0.05 * breath - 0.25 * sneeze;
    puffs.forEach((o, i) => { const k = min(1, max(0, (t - 3.06 - (i % 3) * 0.04) / 0.95)), side = i % 2 ? -1 : 1, a = -0.2 + ((i * 3) % 10) * 0.12, d = 0.5 + 0.6 * Math.sqrt(k) * (0.5 + 0.5 * ((i * 3) % 5) / 4); o.position.set(side * cos(a) * d, max(0.1, 0.42 + sin(a) * d * 0.7 - 0.25 * k * k), 0.3); size(o, k <= 0 ? 0 : (1 - S(0.5, 1, k)) * S(0, 0.12, k)); });
    T.rotation.z = 0.045 * buzz; T.position.y = 0.02 * Math.abs(buzz);
    const home = [PX, 0.58 + 0.05 * Math.abs(buzz), 0], at = [0.56, 0.52, 0.3], rp = [L(home[0], at[0], ear), L(home[1], at[1], ear) + 0.22 * sin(PI * ear), L(home[2], at[2], ear)];
    rec.position.set(...rp); rec.rotation.z = 0.06 * buzz + 1.25 * ear + 0.05 * talk * sin(t * TAU * 2.5);
    const ca = [PX - 0.3, 0.06, 0.12], cb = [rp[0] + 0.27 * cos(rec.rotation.z) * (ear > 0.02 ? L(1, -1, ear) : 1), rp[1] - 0.07 + 0.27 * sin(rec.rotation.z) * L(1, -1, ear), rp[2]];
    const cp = [...Array(9)].map((_, i) => { const k = i / 8; return [L(ca[0], cb[0], k) - 0.12 * sin(PI * k) * (1 - ear), max(0.03, L(ca[1], cb[1], k) - 0.16 * sin(PI * k)), L(ca[2], cb[2], k) + 0.12 * sin(PI * k)]; }); cord.forEach((o, i) => { place(o, cp[i], cp[i + 1]); o.visible = ear > 0.04; });
    const rest = [0.3, 0.4, 0.2], hold = [rp[0], rp[1] + 0.05, rp[2] + 0.07], hand = [0, 1, 2].map((i) => L(rest[i], hold[i], take)); place(arm, [0.25, 0.4, 0.15], hand); paw.position.set(...hand); size(paw, 0.6 + 0.4 * take);
    waves.forEach(({ g, s, j }) => { g.position.set(PX + s * 0.36, 0.78, 0.1); SG.show(g, rr > 0.3 ? S(0.3, 0.7, rr) * (0.9 + 0.12 * j) : 0); });
    zs.forEach((g, i) => { const w = (t - 6.1 + 7) % 7, k = (w / 1.2 - i / 3) % 1, q = (k + 1) % 1, on = w > i * 0.4 && w < 2.35 ? min(1, (2.35 - w) / 0.25) : 0; g.position.set(0.42 + 0.3 * q, 0.95 + 0.42 * q, 0.3); SG.show(g, on * (0.2 + 0.24 * q) * S(0, 0.12, q) * (1 - S(0.85, 1, q))); });
  } };
}

// ---- the quill: its own page ends, the line runs on over the neighbour's drawing
function quill() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.35;
  const BLUE = '#3553a0', GOLD = '#e0b050', W = 1.2, SL = 0.62; // two writing desks side by side; the fronts slope towards us
  const page = (x, wood, dark) => { const g = free(grp(R, x, 0, 0)), e = extr(g, wood, [[-0.42, 0], [0.86, 0], [0.86, 0.06], [0.36, 0.56], [-0.42, 0.56]], W - 0.04); e.rotation.y = -PI / 2; e.position.x = W / 2 - 0.02; const f = grp(g, 0, 0.31, 0.61); f.rotation.x = -PI / 4; bx(f, '#fff4d6', W - 0.18, 0.58, 0.02, 0, 0, 0.005); return { g, f }; };
  const mine = page(-W / 2, '#a8703f'), theirs = page(W / 2, '#2f8f83');
  for (const y of [-0.17, 0.17]) bx(mine.f, '#d9c49a', W - 0.3, 0.02, 0.022, 0, y, 0.008);
  const heart = SG.heart(theirs.f, '#f0476c', 0.52, 0, 0); heart.position.z = 0.02; heart.scale.z = 0.3;
  const ink = free(grp(R, 0, 0.31, 0.61)); ink.rotation.x = -PI / 4;
  const X0 = -0.88, X1 = 1.02, wav = (x) => (x < 0.02 ? 0.045 : L(0.045, 0.17, S(0, 0.3, x))) * sin((x - X0) * (TAU / 0.2));
  const M = 96, inks = [...Array(M)].map((_, i) => { const a = L(X0, X1, i / M), b = L(X0, X1, (i + 1) / M), o = link(ink, '#24409a', 0.034); place(o, [a, wav(a), 0.055], [b, wav(b), 0.055]); return { o, x: a, sy: o.scale.y }; });
  const C = grp(R, 0, 0.56, 0), pot = grp(C); C.scale.setScalar(1.15);
  ball(pot, BLUE, 0.31, 0, 0.42, 0, 1, 0.92, 1); rod(pot, BLUE, [0, 0.62, 0], [0, 0.82, 0], 0.13); ring(pot, GOLD, 0.14, 0.035, 0, 0.82, 0).rotation.x = PI / 2; ball(pot, INK, 0.12, 0, 0.82, 0, 1, 0.12, 1);
  const eyes = [-1, 1].map((s) => eye(pot, s * 0.12, 0.47, 0.285, 0.1));
  bx(C, GOLD, 0.56, 0.06, 0.4, 0, 0.15, 0);
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((q) => { const w = grp(C, s * 0.22, 0.12, q * 0.23); ring(w, GOLD, 0.085, 0.035, 0, 0, 0); bx(w, GOLD, 0.16, 0.03, 0.03, 0, 0, 0); return w; }));
  const Fe = grp(R); rod(Fe, '#2a2636', [0, 0, 0], [0, 0.16, 0], 0.012, 0.045); rod(Fe, '#cdbb8a', [0, 0.14, 0], [0, 1.1, 0], 0.03, 0.014);
  const vane = grp(Fe, 0, 0.62, 0); ball(vane, '#f7f4ea', 0.19, 0, 0.12, 0, 0.85, 1.6, 0.18); ball(vane, '#ffffff', 0.14, 0.03, 0.4, 0, 0.8, 1.4, 0.18);
  const arm = link(R, GOLD, 0.045), knot = ball(R, GOLD, 0.075, 0, 0, 0);
  return { G, tick(u) {
    const t = u * 7;
    const nx = kf(t, [[0, X0], [0.4, X0], [3.7, X1], [5.0, X1], [6.7, X0], [7, X0]]);
    const writing = env(t, 0.35, 0.55, 3.55, 3.75), off = env(t, 3.7, 3.95, 6.6, 6.9), look = env(t, 3.95, 4.25, 4.9, 5.2);
    const cx = L(-1.0, 0.36, (nx - X0) / (X1 - X0)); C.position.x = cx; wheels.forEach((w) => { w.rotation.z = -cx / 0.12; });
    pot.rotation.z = 0.03 * sin(t * TAU * 3) * writing + 0.06 * look; pot.rotation.y = 0.25 * writing + 0.1 * look; pot.position.y = 0.05 * bump(t, 4.0, 4.4);
    // the nib follows the line; off the page it is lifted
    const w = wav(nx) , c = cos(PI / 4), n = 0.09 + 0.2 * off, nib = [nx, 0.31 + (w + n) * c, 0.61 - w * c + n * c];
    Fe.position.set(...nib); Fe.rotation.set(-0.18, 0, -0.36 + 0.05 * sin(t * TAU * 3) * writing + 0.12 * look);
    vane.rotation.z = 0.08 * sin(u * TAU * 7);
    const hold = new THREE.Vector3(0, 0.42, 0).applyEuler(Fe.rotation).add(Fe.position).toArray();
    place(arm, [cx + 0.28, 0.56 + 0.5, 0.12], hold); knot.position.set(...hold);
    eyes.forEach(({ e, q }) => { q.position.set(0.035 * writing + 0.045 * look, -0.03 * writing - 0.04 * look, 0.045); e.scale.y = blink(u, 0.04, 0.8) * (1 + 0.3 * look); e.scale.x = e.scale.z = 1 + 0.3 * look; });
    const back = S(5.2, 6.5, t); inks.forEach(({ o, x, sy }) => { const k = t < 5.1 ? S(x - 0.01, x + 0.03, nx - 0.02) : 1 - S(0, 0.12, back * 1.15 - (X1 - x) / (X1 - X0)); o.visible = k > 0.03; o.scale.set(max(k, 0.01), sy, max(k, 0.01)); });
  } };
}

// ---- the gap: plenty of free room on the shelf, all of it in slices too thin for the book
function gap() {
  const G = new THREE.Group();
  const WOOD = '#7a4a2c', BRASS = '#e7ad3f', DARKB = '#a86f24';
  const shelf = free(grp(G));
  const GAPS = [-0.62, 0.12, 0.86], GW = 0.27, X0 = -1.12, X1 = 1.3, MX = (X0 + X1) / 2, WW = X1 - X0;
  bx(shelf, WOOD, WW, 0.09, 0.34, MX, 1.09, -0.3); bx(shelf, '#a9764a', WW, 0.66, 0.03, MX, 1.46, -0.46); bx(shelf, WOOD, WW, 0.1, 0.34, MX, 1.77, -0.3);
  for (const x of [X0, X1]) bx(shelf, WOOD, 0.09, 1.82, 0.34, x, 0.91, -0.3);
  const cols = ['#4d86b0', '#5f9550', '#8a62b0', '#4b5fae', '#3f8f8a', '#75589a'], neigh = [];
  let x = X0 + 0.045, k = 0;
  for (const end of [...GAPS.map((g) => g - GW / 2), X1 - 0.045]) { const n = end - x > 0.3 ? 2 : 1, w = (end - x) / n; for (let i = 0; i < n; i++, k++) { const h = 0.41 + 0.035 * ((k * 5) % 3); const b = grp(shelf, x + w * (i + 0.5), 1.135, -0.3); bx(b, cols[k % 6], w - 0.014, h, 0.26, 0, h / 2, 0); bx(b, '#f0d98a', w - 0.03, 0.04, 0.012, 0, h - 0.1, 0.134); neigh.push(b); } x = end + GW; }
  const C = grp(G), Body = grp(C);
  ball(Body, BRASS, 0.3, 0, 0.34, 0, 0.95, 1.3, 0.72); const eyes = [-1, 1].map((s) => eye(Body, s * 0.105, 0.5, 0.18, 0.09));
  const nos = GAPS.map((x) => { const g = SG.face(G, x, 1.98, 0.3, 1); SG.cross(g, '#ff5a52'); return g; });
  const feet = [-1, 1].map(() => ball(C, DARKB, 0.11, 0, 0, 0, 1.1, 0.6, 1.3)), legs = [-1, 1].map(() => link(C, DARKB, 0.045));
  const arms = [-1, 1].map(() => [link(C, BRASS, 0.045), link(C, BRASS, 0.045), ball(C, BRASS, 0.08, 0, 0, 0)]);
  const book = grp(C); bx(book, '#d8322f', 0.48, 0.5, 0.22, 0, 0, 0); bx(book, '#f4ead0', 0.42, 0.05, 0.19, 0, 0.255, 0); for (const y of [-0.15, 0.15]) bx(book, '#ffd66a', 0.49, 0.05, 0.23, 0, y, 0);
  return { G, tick(u) {
    const X = kf(u, [[0, -0.95], [0.03, -0.95], [0.1, GAPS[0]], [0.25, GAPS[0]], [0.33, GAPS[1]], [0.46, GAPS[1]], [0.54, GAPS[2]], [0.67, GAPS[2]], [0.73, 0.6], [0.86, 0.6], [0.985, -0.95], [1, -0.95]]);
    const tries = [[0.1, 0.25], [0.33, 0.46], [0.54, 0.67]]; let lift = 0, shove = 0, shake = 0;
    for (const [a, b] of tries) { const d = b - a; lift += env(u, a - 0.01, a + 0.3 * d, b - 0.2 * d, b + 0.03); shove += bump(u, a + 0.3 * d, a + 0.56 * d) + bump(u, a + 0.56 * d, a + 0.82 * d); shake += env(u, a + 0.62 * d, a + 0.7 * d, b - 0.1 * d, b); }
    nos.forEach((g, i) => { const [a, b] = tries[i], d = b - a; SG.show(g, 0.42 * SG.pop(a + 0.5 * d, b + 0.03, u, 0.025)); });
    const sit = env(u, 0.72, 0.78, 0.84, 0.88), step = sin(u * TAU * 22), br = sin(u * TAU * 4);
    const moving = env(u, 0.03, 0.05, 0.08, 0.1) + env(u, 0.25, 0.27, 0.31, 0.33) + env(u, 0.46, 0.48, 0.52, 0.54) + env(u, 0.67, 0.69, 0.71, 0.73) + env(u, 0.86, 0.89, 0.95, 0.985);
    const hip = 0.24 - 0.17 * sit + 0.012 * br + 0.03 * moving * Math.abs(step);
    C.position.set(X, 0, 0.2); Body.position.set(0, hip, -0.06); Body.rotation.set(-0.08 * shove, 0, 0.05 * moving * step - 0.1 * sit);
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(s * (0.15 + 0.12 * sit), 0.065 + 0.07 * moving * max(0, s * step), 0.02 + 0.2 * sit); place(legs[i], f.position.toArray(), [s * 0.13, hip + 0.1, -0.04]); });
    const by = L(0.36, 1.395, lift) - 0.08 * sit + 0.012 * br, bz = L(0.32, 0.12, S(0.7, 1, lift)) - 0.12 * min(1, shove) * S(0.9, 1, lift) + 0.03 * sit; // stops against the books on both sides
    book.position.set(0, by, bz); book.rotation.z = 0.05 * shake * sin(u * TAU * 28) - 0.1 * sit;
    arms.forEach(([a, b, h], i) => { const s = i ? 1 : -1, sh = [s * 0.25, hip + 0.4, -0.02], hand = [s * 0.27, by - 0.08 - s * 0.03 * sit, bz + 0.04], el = [s * 0.42, (sh[1] + hand[1]) / 2 - 0.05, (sh[2] + hand[2]) / 2]; place(a, sh, el); place(b, el, hand); h.position.set(...hand); });
    eyes.forEach(({ e, q }) => { q.position.set(0.03 * moving * (u < 0.8 ? 1 : -1), 0.04 * lift - 0.035 * sit, 0.04); e.scale.y = blink(u, 0.3, 0.62, 0.95) * (1 - 0.45 * sit); });
  } };
}

// ---- the silverfish: props up a shelf that lost its leg with one odd block after another, until the pile gives way
function silverfish() {
  const O = new THREE.Group(), G = grp(O, 0.25, 0, 0), A = '#cfdcee', B = '#8fa4c8', WOOD = '#8a4f2c', LT = '#b9773f', BRASS = '#e8c868';
  const C0 = 0.42, W = 0.3, HT = 0.25, YP = 3 * HT, LB = 1.3, XP = C0 - 0.1 + LB; // the pile stands at C0; the shelf turns on its one good leg
  free(bx(G, '#5a3426', 4.0, 0.08, 1.2, -0.25, -0.045, 0.05));
  const post = free(grp(G, XP - 0.12, 0, 0)); for (const z of [-0.22, 0.22]) { rod(post, WOOD, [0, 0.05, z], [0, YP - 0.02, z], 0.07, 0.085); ball(post, BRASS, 0.09, 0, 0.06, z, 1, 0.7, 1); }
  const bd = free(grp(G, XP, YP, 0)); bx(bd, LT, LB, 0.09, 0.66, -LB / 2, 0.045, 0); bx(bd, WOOD, 0.06, 0.2, 0.66, -LB + 0.03, 0.14, 0);
  const books = [['#2f5a48', 0.24, 0.62], ['#cf3d47', 0.3, 0.74], ['#4a3f86', 0.22, 0.58]]; let bxx = -LB + 0.09; books.forEach(([c, w, h]) => { const g = grp(bd, bxx + w / 2, 0.09, 0); bx(g, c, w - 0.012, h, 0.46, 0, h / 2, 0); for (const y of [0.12, h - 0.12]) bx(g, BRASS, w, 0.045, 0.475, 0, y, 0); bxx += w; });
  const BL = [['#f2b63c', 0.5, 0.05, 0.12], ['#3f9f98', 0.4, -0.05, -0.16], ['#e2658f', 0.54, 0.03, 0.08]].map(([c, d, dx, a]) => { const g = free(grp(G)); bx(g, c, W - 0.01, HT - 0.006, d, 0, HT / 2, 0); return { g, dx, a }; });
  const F = grp(G), seg = [], N = 8; 
  for (let i = 0; i < N; i++) { const g = grp(F); const k = 1 - i / (N + 1.2); ball(g, i % 2 ? B : A, 0.2 * k + 0.035, 0, 0, 0, 0.9, 0.7, 1.15); seg.push(g); }
  const H = seg[0], eyes = [-1, 1].map((s) => { const g = grp(H, 0.08, 0.15, s * 0.17); ball(g, PALE, 0.105, 0, 0, 0); const q = ball(g, INK, 0.064, 0.05, 0, s * 0.045); return { g, q }; });
  const feel = [-1, 1].map((s) => { const f = grp(H, 0.08, 0.1, s * 0.07); tube(f, A, [[0, 0, 0], [0.02, 0.26, s * 0.08], [-0.1, 0.46, s * 0.18], [-0.32, 0.52, s * 0.28]], 0.024); return f; });
  const tail = grp(seg[N - 1]); for (const s of [-1, 0, 1]) tube(tail, B, [[0, 0, 0], [-0.14, 0.04, s * 0.1], [-0.32, 0.02 + (s ? 0 : 0.06), s * 0.24]], 0.02);
  const legs = []; for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { const g = grp(seg[i], 0, -0.02, s * 0.15); rod(g, B, [0, 0, 0], [0.04, -0.16, s * 0.17], 0.035, 0.018); legs.push([g, i + (s > 0 ? 2 : 0)]); }
  const T0 = 4.8; // the pile gives way
  return { G: O, tick(u) {
    const t = u * 7, after = t >= T0;
    // the row of blocks is pushed in from the left; each one heaves up what is already there, then slides in under it
    const q = after ? 0 : kf(t, [[0, 0], [0.5, 0], [0.95, 1], [1.35, 1], [1.8, 2], [2.2, 2], [2.65, 3], [7, 3]]);
    const lift = [0.25, 1.1, 1.95].map((a) => (after ? 0 : S(a, a + 0.25, t)));
    const sway = after ? 0 : 0.05 * sin((t - 3.0) * TAU * 1.5) * S(3.0, 4.6, t) + 0.1 * S(4.5, T0, t);
    let top = HT * (lift[0] + lift[1] + lift[2]);
    if (after) { const k = min(1, (t - T0) / 0.32); top = YP * (1 - k * k) + 0.07 * bump(t, T0 + 0.32, T0 + 0.6); }
    BL.forEach(({ g, dx, a }, i) => { const row = C0 - (i + 1) * W, s = 2 - i; let x, y, put;
      if (!after) { x = min(C0, C0 - (i + 1 - q) * W); y = 0; for (let j = i + 1; j < 3; j++) y += HT * lift[j]; put = S(i + 0.4, i + 1, q); x += dx * put + sway * (y / HT + 0.3); }
      else { const d = T0 + 0.07 * i, lean = 0.1 * (s + 0.3) , k = 1 - (1 - min(1, max(0, (t - T0 - 0.05 * s * 0) / (0.3 + 0.08 * i)))) ** 2; x = L(C0 + dx + lean, row, k); const f = min(1, max(0, (t - T0 - 0.06) / (0.2 + 0.04 * s))); y = s * HT * (1 - f * f) + 0.05 * bump(t, d + 0.3, d + 0.55); put = 1 - k; }
      g.position.set(x, y, 0.02); g.rotation.set(0, a * put, after ? 0.5 * put * (1 - put) * 4 * (i - 1) : -sway * 0.5); });
    bd.rotation.z = Math.asin(min(1, (YP - top) / LB));
    // the silverfish: pushing, stepping back pleased, jumping clear, coming back to push again
    const touch = C0 - W * 3.5 - 0.215, HX = kf(t, [[0, touch], [0.5, touch], [0.95, touch + W], [1.35, touch + W], [1.8, touch + 2 * W], [2.2, touch + 2 * W], [2.65, touch + 3 * W], [2.85, touch + 3 * W], [3.6, touch - 0.02], [4.85, touch - 0.02], [5.1, touch - 0.13], [6.3, touch - 0.13], [6.85, touch], [7, touch]]);
    const heave = [0.25, 1.1, 1.95].reduce((n, a) => n + bump(t, a - 0.1, a + 0.45), 0), jump = bump(t, T0 + 0.02, T0 + 0.5), shock = env(t, T0, T0 + 0.12, 5.7, 6.0), proud = env(t, 3.2, 3.5, 4.5, 4.75), droop = env(t, 5.8, 6.05, 6.5, 6.8);
    const walk = env(t, 0.45, 0.6, 0.85, 1.0) + env(t, 1.3, 1.45, 1.7, 1.85) + env(t, 2.15, 2.3, 2.55, 2.7) + env(t, 2.85, 3.0, 3.4, 3.6) + env(t, 6.3, 6.45, 6.7, 6.85);
    seg.forEach((g, i) => { const b = i / N; g.position.set(HX - i * (0.145 - 0.008 * heave), 0.2 + 0.05 * heave * sin(PI * b) + 0.14 * jump * (1 - b * 0.6) + (i < 3 ? (0.1 * proud - 0.03 * droop) * (1 - i / 3) : 0), 0.02 + 0.035 * walk * sin(t * 14 - i)); g.rotation.set(0, 0.12 * walk * cos(t * 14 - i), i ? 0 : 0.15 * proud - 0.12 * droop); });
    feel.forEach((f, i) => { f.rotation.z = 0.08 * sin(u * TAU * 5 + i) - 0.35 * shock + 0.2 * heave + 0.75 * env(t, 0.5, 1.0, 2.8, 3.3); });
    tail.rotation.y = 0.12 * sin(u * TAU * 4); legs.forEach(([g, i]) => { g.rotation.y = 0.5 * walk * sin(t * 22 + i * 2); });
    eyes.forEach(({ g, q: p }) => { const k = 1 + 0.3 * shock; g.scale.set(k, k * blink(u, 0.52, 0.93) * (1 - 0.4 * droop), k); p.position.y = 0.03 * proud; });
  } };
}

// ---- the stand-in: the cardboard copy keeps the place, the real lever takes it
function standIn() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.12;
  const CB = '#c39462', EDGE = '#6e4a2a', BRASS = '#f0c257', WOOD = '#8a4f2c', SPOT = -0.05;
  const pad = free(grp(R, SPOT, 0, 0)); add(pad, new THREE.CylinderGeometry(0.44, 0.46, 0.05, 28), WOOD, 0, 0.005, 0); ring(pad, BRASS, 0.42, 0.035, 0, 0.04, 0).rotation.x = PI / 2;
  const C = grp(R), body = grp(C, 0, 0.14, 0);
  bx(body, CB, 0.6, 0.29, 0.04, 0, 0.12, 0); bx(body, '#b98a4e', 0.5, 0.19, 0.05, 0, 0.12, 0.003);
  bx(body, CB, 0.17, 0.6, 0.038, 0, 0.5, 0.001); bx(body, '#cfd2da', 0.08, 0.56, 0.05, 0, 0.5, 0.003);
  const top = grp(body, 0, 0.82, 0); add(top, new THREE.CylinderGeometry(0.27, 0.27, 0.042, 24), CB).rotation.x = PI / 2; add(top, new THREE.CylinderGeometry(0.21, 0.21, 0.014, 24), '#d8504a', 0, 0, 0.026).rotation.x = PI / 2;
  const eyes = [-1, 1].map((s) => eye(top, s * 0.085, 0.03, 0.036, 0.072)); eyes.forEach(({ e }) => { e.scale.z = 0.35; });
  rod(body, EDGE, [0, 0.62, -0.03], [-0.3, -0.07, -0.22], 0.034);
  const feet = [-1, 1].map((s) => ball(C, EDGE, 0.1, s * 0.12, 0.08, 0.03, 1.2, 0.65, 1.0));
  const real = free(grp(R)); bx(real, WOOD, 0.56, 0.24, 0.36, 0, 0.2, 0); bx(real, BRASS, 0.6, 0.05, 0.4, 0, 0.31, 0);
  const H = grp(real, 0, 0.3, 0); rod(H, '#eef2fa', [0, 0, 0], [0, 0.7, 0], 0.055); const head = grp(H, 0, 0.82, 0); ball(head, '#ec3b36', 0.25, 0, 0, 0); ball(head, '#ff9a8a', 0.06, -0.11, 0.14, 0.16);
  const mine = [-1, 1].map((s) => eye(head, s * 0.095, 0.02, 0.235, 0.078));
  const wheels = [-1, 1].flatMap((s) => [-1, 1].map((z) => { const w = grp(real, s * 0.19, 0.085, z * 0.21); ring(w, BRASS, 0.058, 0.03, 0, 0, 0); bx(w, BRASS, 0.11, 0.025, 0.025, 0, 0, 0); return w; }));
  const sparks = [[0.04, 1.54, 0.3], [0.42, 1.36, 0.34], [0.46, 0.75, 0.24]].map(([x, y, k]) => { const g = SG.face(R, x, y, 0.3); SG.star(g, '#fff27a', 1, 0, 0, 4, 0.13); return { g, x, y, k }; });
  return { G, tick(u) {
    const t = u * 7;
    const X = kf(t, [[0, 1.05], [0.7, 1.05], [1.6, 0.86], [2.9, 0.86], [3.6, SPOT], [4.7, SPOT], [5.6, 1.05], [7, 1.05]]);
    real.position.set(X, 0.05 * (1 - S(0.35, 0.6, Math.abs(X - SPOT))), 0); wheels.forEach((w) => { w.rotation.z = -X / 0.088; });
    H.rotation.z = -0.16 * bump(t, 3.5, 3.95) + 0.1 * bump(t, 3.95, 4.3);
    // the copy sees it coming, turns edge-on (a thin strip), and hops off the spot sideways; later the same way back
    const go = (a) => ({ edge: env(t, a, a + 0.35, a + 0.95, a + 1.3), move: S(a + 0.3, a + 1.0, t) }), g1 = go(1.65), g2 = go(5.45);
    const away = g1.move - g2.move, edge = g1.edge + g2.edge, hop = sin(PI * away);
    C.position.set(L(SPOT, -0.95, away), 0.04 * (1 - away) + 0.24 * hop, -0.1 * away);
    C.rotation.y = 0.18 + (PI / 2 + 0.38 - 0.18) * edge; // edge-on to us
    body.rotation.z = 0.025 * sin(u * TAU * 4) * (1 - edge) - 0.06 * bump(t, 1.0, 1.5);
    feet.forEach((o, i) => { o.position.y = 0.08 + 0.05 * hop * (i ? 1 : 0.4); });
    const see = env(t, 0.9, 1.2, 5.2, 5.5);
    eyes.forEach(({ e, q }) => { q.position.set(0.03 * see, 0, 0.032); e.scale.y = blink(u, 0.07, 0.95); });
    mine.forEach(({ e, q }) => { q.position.set(-0.03, 0, 0.035); e.scale.y = blink(u, 0.04, 0.55, 0.86); });
    sparks.forEach(({ g, x, y, k }, i) => { g.position.set(SPOT + x, y, 0.3); SG.show(g, k * 1.25 * SG.pop((3.6 + i * 0.15) / 7, (4.65 + i * 0.08) / 7, u, 0.035)); g.rotation.z = 0.5 * sin(t * 5 + i); });
  } };
}

// ---- the tag-along books: a tiny book walks in, and everything tied to it follows
function tagAlong() {
  const G = new THREE.Group(), R = grp(G, 0.14, 0, 0); R.rotation.y = 0.12;
  const WOOD = '#7a4a2c', DARK = '#2a1a1c', ROPE = '#f1dfae', BX = -1.55; // the cupboard they come out of, open towards +x
  const box = free(grp(R, BX, 0, 0)); bx(box, WOOD, 0.8, 0.09, 0.96, 0, 1.33, 0); bx(box, WOOD, 0.8, 1.3, 0.08, 0, 0.65, 0.44); bx(box, WOOD, 0.8, 1.3, 0.08, 0, 0.65, -0.44); bx(box, DARK, 0.06, 1.3, 0.8, -0.37, 0.65, 0); bx(box, DARK, 0.76, 0.02, 0.8, 0, 0.01, 0); for (const z of [-1, 1]) bx(box, '#a8703f', 0.05, 1.36, 0.1, 0.4, 0.68, z * 0.44); bx(box, '#a8703f', 0.05, 0.11, 0.98, 0.4, 1.33, 0); for (const y of [0.36, 0.96]) bx(box, '#5f3520', 0.5, 0.42, 0.02, -0.04, y, 0.485);
  const book = (p, c, w, h, d, y = 0) => { const g = grp(p, 0, y, 0); bx(g, c, w, h, d, 0, h / 2, 0); bx(g, '#fff1cf', w - 0.05, 0.03, d - 0.05, 0, h, 0); bx(g, '#ffd66a', w + 0.015, 0.045, d + 0.015, 0, h * 0.8, 0); return g; };
  const tiny = grp(R), tb = grp(tiny); bx(tb, '#ffcf3f', 0.34, 0.4, 0.16, 0, 0.3, 0); bx(tb, '#fff1cf', 0.29, 0.03, 0.12, 0, 0.505, 0); bx(tb, '#d98a1f', 0.05, 0.41, 0.17, -0.16, 0.3, 0);
  const eyes = [-1, 1].map((s) => eye(tb, 0.02 + s * 0.08, 0.35, 0.09, 0.075)); const feet = [-1, 1].map(() => ball(tiny, '#b8651f', 0.06, 0, 0, 0, 1.4, 0.8, 1.1)), legs = [-1, 1].map(() => link(tiny, '#b8651f', 0.03));
  const two = free(grp(R)); book(two, '#3f9a5a', 0.32, 0.6, 0.3); const three = free(grp(R)); book(three, '#3d74c4', 0.42, 0.85, 0.4);
  const cart = free(grp(R)); bx(cart, '#a8703f', 0.7, 0.07, 0.6, 0, 0.2, 0); const cw = [-1, 1].flatMap((s) => [-1, 1].map((z) => { const w = grp(cart, s * 0.22, 0.11, z * 0.27); ring(w, INK, 0.075, 0.035, 0, 0, 0); bx(w, PALE, 0.13, 0.03, 0.03, 0, 0, 0); return w; }));
  const pile = grp(cart, 0, 0.235, 0), P = [['#c8404a', 0.62, 0.17], ['#8a62b0', 0.54, 0.15], ['#e08a3a', 0.6, 0.17], ['#3f8f8a', 0.48, 0.14], ['#c8404a', 0.52, 0.15]]; let y = 0;
  const lying = P.map(([c, w, h], i) => { const g = grp(pile, 0.03 * (i % 2 ? 1 : -1), y, 0); bx(g, c, w, h - 0.012, 0.46, 0, h / 2, 0); bx(g, '#fff1cf', w - 0.03, h - 0.06, 0.47, 0.03, h / 2, 0); y += h; return g; });
  const ropes = [0, 1, 2].map(() => free(link(R, ROPE, 0.036)));
  const OFF = [0, 0.58, 1.22, 2.08], HALF = [0.17, 0.16, 0.21, 0.35], RY = [0.3, 0.34, 0.36, 0.33];
  return { G, tick(u) {
    const t = u * 7;
    const D = kf(t, [[0, -0.92], [0.3, -0.92], [3.9, 1.42], [5.4, 1.42], [6.85, -0.92], [7, -0.92]]);
    const v = env(t, 0.15, 0.6, 3.3, 3.9), back = env(t, 5.4, 5.7, 6.5, 6.85), look = env(t, 4.05, 4.35, 5.25, 5.5), jump = bump(t, 4.4, 4.8);
    const xs = OFF.map((o) => D - o), inn = xs.map((x) => S(BX - 0.12, BX + 0.02, x));
    tiny.position.set(xs[0], 0, 0);
    const w = sin(t * TAU * 2.6) * v;
    tb.position.y = 0.035 * Math.abs(w) + 0.16 * jump; tb.rotation.y = 0.45 * (1 - look) - 0.4 * look; tb.rotation.z = -0.13 * v + 0.12 * back + 0.05 * w;
    feet.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(s * 0.08 + 0.08 * s * cos(t * TAU * 2.6) * v, 0.05 + 0.07 * max(0, s * w) + 0.12 * jump, 0.03); place(legs[i], f.position.toArray(), [s * 0.08, 0.14 + tb.position.y, 0]); });
    eyes.forEach(({ e, q }) => { const k = 1 + 0.45 * look; e.scale.set(k, k * blink(u, 0.2, 0.42), k); q.position.x = L(0.025, -0.03, look); });
    [two, three, cart].forEach((o, i) => { o.position.set(xs[i + 1], 0, 0); size(o, inn[i + 1]); });
    two.rotation.z = -0.05 * v + 0.05 * back + 0.03 * sin(t * 13) * v; three.rotation.z = -0.04 * v + 0.04 * back + 0.02 * sin(t * 11 + 1) * v;
    cw.forEach((g) => { g.rotation.z = -D / 0.11; });
    const sway = 0.02 * sin(t * 7) * (v + back) + 0.05 * bump(t, 3.7, 4.3) - 0.03 * bump(t, 4.3, 4.8); lying.forEach((g, i) => { g.position.x = 0.03 * (i % 2 ? 1 : -1) + sway * i * 0.9; g.rotation.z = -sway * 0.4 * i * 0.3; });
    ropes.forEach((o, i) => { const a = [xs[i] - HALF[i], RY[i] + (i ? 0 : tb.position.y), 0], bxx = max(xs[i + 1] + HALF[i + 1] * inn[i + 1], BX - 0.3), b = [bxx, RY[i + 1], 0]; o.visible = (i === 0 || inn[i] > 0.5) && a[0] > b[0] + 0.02; if (o.visible) place(o, a, b); });
  } };
}

sketch('hoop-snake-libs-libraries', pair, 1.16, 0.78, 0, 6.5);
sketch('dust-sleeper-libraries--rev', dust, 1.12, 0.7, 0, 7);
sketch('runaway-quill-libraries--rev', quill, 1.42, 0.82, 0, 7);
sketch('book-gap-libraries--rev', gap, 1.28, 1.05, 1, 7);
sketch('silverfish-libraries--rev', silverfish, 1.74, 0.6, 0, 7);
sketch('stand-in-linker--rev', standIn, 1.2, 0.72, 0, 7);
sketch('tag-along-books-libraries', tagAlong, 1.6, 0.6, 0, 7);

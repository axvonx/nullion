// Set h11: the clapperboard that was deleted and its copy in a blanket (OS userspace), and the jerboa caught in second 60 (Interrupts).
import { THREE, TAU, W, H, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, sketch } from '../lib/kit.js';
import { fade, over, wipe, halo, flat, hold } from '../lib/fx.js';
import { show } from '../lib/signs.js';
const PI = Math.PI, L = (a, b, k) => a + (b - a) * k, env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u)), hump = (a, b, v) => (v <= a || v >= b ? 0 : sin(PI * (v - a) / (b - a)));
const blink = (u, ...at) => at.reduce((v, a) => max(v, hump(a - 0.014, a + 0.014, u)), 0), free = (o) => { o.userData.detached = true; return o; };
const layer = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; f(g); return c; };
const GL = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001111', ':': '010010', r: '000000110100100', m: '0000000000111101010110101', '*': '0010010101011101010100100', ' ': '' };
const wide = (ch) => (ch === ':' || ch === ' ' ? 1 : ch === 'm' || ch === '*' ? 5 : 3);
// words in whole pixels with the dark outline; parts = [[text, colour], ...], x = the middle
const words = (parts, x, y, z = 2) => { const all = parts.flatMap(([t, c]) => [...t].map((ch) => [ch, c])), w = all.reduce((n, [ch]) => n + wide(ch) + 1, -1) * z; let X = Math.round(x - w / 2); const dots = [];
  for (const [ch, c] of all) { if (ch === ':') dots.push([X, y + z, c], [X, y + 3 * z, c]); else { const n = wide(ch); [...GL[ch]].forEach((b, i) => { if (b === '1') dots.push([X + (i % n) * z, y + floor(i / n) * z, c]); }); } X += (wide(ch) + 1) * z; }
  return layer((g) => { g.fillStyle = '#07080e'; for (const [a, b] of dots) { g.fillRect(a - 1, b, z + 2, z); g.fillRect(a, b - 1, z, z + 2); } for (const [a, b, c] of dots) { g.fillStyle = c; g.fillRect(a, b, z, z); } }); };

// ================= the clapperboard: thirty blocks, eaten one at a time by rm *, and brought back by the copy that was asleep in a blanket
const FSECS = 8.4, Q = 0.2, COLS = 5, ROWS = 4, SLATE = '#3d6fb0', SLATE2 = '#34609b', CHALK = '#f4f1e2', DARKBAR = '#262a3a';
const BX = -0.42, KX = 0.78, KS = 0.52; // where the big one and the copy stand, and how large the copy is
// what is left after the delete: the column with the first eye, and the leg under it
const EATEN = []; for (let i = COLS - 1; i >= 0; i--) EATEN.push(['T', i, 0]); for (let i = COLS - 1; i >= 0; i--) EATEN.push(['H', i, 0]); for (const [c, r] of [[4, 3], [4, 2], [3, 3], [4, 1], [3, 2], [2, 3], [4, 0], [3, 1], [2, 2], [3, 0], [1, 3], [2, 1], [1, 2], [2, 0], [1, 1], [1, 0]]) EATEN.push(['B', c, r]);
const DEL0 = 0.15, DEL1 = 0.385, FIX0 = 0.56, FIX1 = 0.7;
const goneAt = (n) => L(DEL0, DEL1, n / (EATEN.length - 1)), backAt = (n) => L(FIX0, FIX1, 1 - n / (EATEN.length - 1)) ; // back in the opposite order
const eyeOn = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0, 1, 1.1, 0.6); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.5, 1, 1.1, 0.5); return { e, q }; };
function board(parent) {
  const G = grp(parent), parts = {}, eyes = [], legs = [], x0 = -COLS * Q / 2, y0 = 0.27;
  const put = (p, k, i, r, x, y, c, d = 0.2) => { const g = grp(p, x, y, 0); bx(g, c, Q + 0.004, Q + 0.004, d, 0, 0, 0); parts[k + i + ',' + r] = g; return g; };
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const g = put(G, 'B', c, r, x0 + (c + 0.5) * Q, y0 + (r + 0.5) * Q, SLATE);
    if (r === 0 && c !== 2) bx(g, CHALK, c === 4 ? 0.1 : Q, 0.035, 0.02, c === 4 ? -0.05 : 0, 0.0, 0.105);
    if (r === 2 && (c === 0 || c === 3)) eyes.push(eyeOn(g, c ? 0.0 : 0.1, 0.02, 0.1, 0.105)); }
  const mouth = ball(parts['B2,1'], INK, 0.075, -0.03, 0.04, 0.1, 1.2, 0.5, 0.35), smile = tube(parts['B2,1'], INK, [[-0.13, 0.08, 0.108], [-0.09, 0.035, 0.108], [-0.03, 0.02, 0.108], [0.03, 0.035, 0.108], [0.07, 0.08, 0.108]], 0.02);
  for (let i = 0; i < COLS; i++) put(G, 'H', i, 0, x0 + (i + 0.5) * Q, y0 + (ROWS + 0.5) * Q - 0.02, i % 2 ? DARKBAR : CHALK, 0.22);
  const stick = grp(G, x0 + 0.03, y0 + (ROWS + 1) * Q - 0.02, 0); for (let i = 0; i < COLS; i++) put(stick, 'T', i, 0, (i + 0.5) * Q - 0.03, Q / 2, i % 2 ? CHALK : DARKBAR, 0.22);
  for (const c of [0, 3]) { const g = grp(G, x0 + (c + 0.5) * Q + 0.02, y0 + 0.03, 0); rod(g, '#ffb03a', [0, 0.02, 0], [0, -0.24, 0], 0.045); ball(g, '#ffb03a', 0.085, 0.03, -0.26, 0.03, 1.25, 0.55, 1.2); legs.push(g); }
  return { G, parts, eyes, legs, stick, mouth, smile };
}
export function film() {
  const G = new THREE.Group(), T = grp(G); T.rotation.y = 0.33; const A = grp(T, BX, 0, 0), big = board(A), K = grp(T, KX, 0, 0.05), kid = board(K); kid.G.scale.setScalar(KS);
  // the blanket: a soft cone round the copy up to its chin, open at the face, with a belt round it
  const wrap = grp(K), RUG = '#e2574c', RUG2 = '#ffd9a0', lathe = (P, from, len, c) => { const o = add(wrap, new THREE.LatheGeometry(P.map(([a, b]) => new THREE.Vector2(a, b)), 24, from, len), c); o.scale.z = 0.7; return o; };
  lathe([[0, 0], [0.27, 0], [0.33, 0.05], [0.345, 0.14], [0.31, 0.27]], 0, TAU, RUG); // round its feet and belly
  lathe([[0.31, 0.26], [0.325, 0.42], [0.325, 0.56], [0.29, 0.66]], TAU * 0.16, TAU * 0.68, RUG); // up behind its back like a shawl, open in front
  const ring = (y, r, a, n) => { const P = Array.from({ length: 21 }, (_, i) => { const t = a + n * i / 20; return [sin(t) * r, y(t), cos(t) * r * 0.7]; }); tube(wrap, RUG2, P, 0.026); };
  ring(() => 0.665, 0.29, TAU * 0.16, TAU * 0.68); tube(wrap, RUG2, [[0.245, 0.66, 0.108], [0.274, 0.5, 0.121], [0.26, 0.36, 0.13], [0.12, 0.25, 0.215], [-0.06, 0.13, 0.245], [-0.2, 0.03, 0.2]], 0.026); tube(wrap, RUG2, [[-0.245, 0.66, 0.108], [-0.274, 0.5, 0.121], [-0.26, 0.36, 0.13], [-0.1, 0.255, 0.215], [0.03, 0.2, 0.235]], 0.026);
  const fly = EATEN.map(([k, i, r]) => { const src = big.parts[k + i + ',' + r], g = free(grp(T)); g.add(src.clone(true)); g.children[0].position.set(0, 0, 0); g.visible = false; return { g, src }; });
  const v = new THREE.Vector3(), to = new THREE.Vector3();
  const rm = words([['rm *', '#ff6a5c']], 117, 34, 3);
  return { G, tick(u) {
    const clap = (a, b, c) => S(a, b, u) * (1 - S(c - 0.012, c, u)); // opens slowly, shuts at once
    const open = 0.5 * clap(0.0, 0.03, 0.055) + 0.5 * clap(0.065, 0.095, 0.12) + 0.16 * env(u, 0.14, 0.16, 0.2, 0.23) + 0.5 * clap(0.72, 0.765, 0.79), hit = hump(0.12, 0.15, u) + hump(0.055, 0.075, u) + 1.6 * hump(0.79, 0.83, u);
    big.stick.rotation.z = open; const left = S(0.36, 0.39, u) * (1 - S(0.55, 0.6, u)), scared = env(u, 0.15, 0.18, 0.55, 0.62), glad = S(0.68, 0.73, u);
    A.position.y = 0.05 * hump(0.75, 0.795, u); A.scale.set(1 + 0.03 * hit, 1 - 0.06 * hit, 1);
    A.rotation.z = 0.045 * scared * sin(u * TAU * 22) * (1 - left) + left * 0.09 * sin(u * TAU * 11); A.position.x = BX;
    EATEN.forEach(([k, i, r], n) => { const o = big.parts[k + i + ',' + r], a = goneAt(n), b = backAt(n), out = u > a && u < b; show(o, out ? 1 - S(a, a + 0.02, u) : 1); o.userData.detached = out; }); // a block that is going has let go of the others
    // the second leg goes with the block above it, and comes back with it
    const n3 = EATEN.findIndex(([k, i, r]) => k === 'B' && i === 3 && r === 0); show(big.legs[1], u > goneAt(n3) && u < backAt(n3) ? 1 - S(goneAt(n3), goneAt(n3) + 0.02, u) : 1); big.legs[1].userData.detached = u > goneAt(n3) && u < backAt(n3);
    const look = env(u, 0.16, 0.18, 0.3, 0.33), see = env(u, 0.44, 0.47, 0.86, 0.9);
    big.eyes.forEach(({ e, q }, j) => { const w = 1 + 0.25 * scared; e.scale.set(w, w * (1 - 0.88 * max(blink(u, 0.04, 0.34, 0.68, 0.93), glad * env(u, 0.79, 0.8, 0.84, 0.86))), 1); q.position.set(0.035 * look + 0.045 * see, 0.045 * look - 0.03 * see, 0.0525); }); big.mouth.scale.set(1.2 - 0.3 * scared , 0.5 + 0.7 * scared + 0.35 * open, 0.35); big.mouth.visible = scared > 0.4 || open > 0.12; big.smile.visible = !big.mouth.visible;
    // the copy: asleep, wakes, hops over in its blanket, claps, and everything it claps out is a block of the big one
    const wake = env(u, 0.4, 0.43, 0.93, 0.97), go = S(0.45, 0.54, u) - S(0.87, 0.95, u), hop = Math.abs(sin(PI * 3 * min(1, max(0, (u - 0.45) / 0.09)))) * (u > 0.45 && u < 0.54 ? 1 : 0) + Math.abs(sin(PI * 2 * min(1, max(0, (u - 0.87) / 0.08)))) * (u > 0.87 && u < 0.95 ? 1 : 0);
    K.position.x = KX + 0.12 - 0.12 * go; K.position.y = 0.11 * hop + 0.02 * wake * env(u, 0.79, 0.795, 0.81, 0.82); K.rotation.z = (1 - wake) * (-0.1 + 0.02 * sin(u * TAU * 3)) + 0.08 * go * sin(u * TAU * 12) * env(u, 0.55, 0.565, 0.68, 0.7);
    const work = env(u, 0.54, 0.555, 0.68, 0.7), beat = ((u - 0.545) * FSECS * 2.6) % 1; kid.stick.rotation.z = 0.08 * wake + work * (0.75 * S(0, 0.55, beat) * (1 - S(0.7, 0.95, beat))) + 0.6 * clap(0.735, 0.765, 0.79);
    kid.eyes.forEach(({ e, q }) => { e.scale.set(1.25, 1.25 * L(0.12, 1, wake) * (1 - 0.88 * blink(u, 0.5, 0.8)), 1); q.position.set(-0.045 * wake, 0.01, 0.0525); }); kid.mouth.visible = work > 0.3; kid.smile.visible = !kid.mouth.visible; kid.mouth.scale.set(0.9, 0.35 + 0.5 * work, 0.35);
    G.updateMatrixWorld(true); fly.forEach(({ g, src }, n) => { const b = backAt(n), a = b - 0.05, k = min(1, max(0, (u - a) / (b - a))); g.visible = u > a && u < b; if (!g.visible) return;
      const vis = src.visible, sc = src.scale.x; src.getWorldPosition(to); T.worldToLocal(to); v.set(K.position.x - 0.12, 0.62, 0.05); g.position.set(L(v.x, to.x, k), L(v.y, to.y, k) + 0.34 * sin(PI * k), L(v.z, to.z, k) + 0.25 * sin(PI * k)); g.scale.setScalar(L(0.35, 1, k)); g.rotation.z = -TAU * (1 - S(0, 1, k)) * 0.5; });
  }, post(c, u) {
    let o = c; if (u > 0.1 && u < 0.4) { const k = S(0.105, 0.125, u) * (1 - S(0.385, 0.4, u)); o = over(o, fade(rm, k)); }
    const a = 0.792, k = S(a, a + 0.05, u), out = 1 - S(0.93, 0.985, u); if (u > a && out > 0) { const st = strip(u); o = over(fade(reveal(st, k), out), o); }
    return o;
  } };
}
// the film itself, running behind them once it is whole again: a sunrise over a hill, one step per picture
const FW = 34, strip = (u) => layer((g) => { g.beginPath(); g.rect(4, 0, W - 8, H); g.clip(); const y = 25, h = 46, off = Math.round((u - 0.79) * FSECS * 34); g.fillStyle = '#07080e'; g.fillRect(0, y - 1, W, h + 2); g.fillStyle = '#5b3a5e'; g.fillRect(0, y, W, h);
  for (let i = -1; i < 12; i++) { const x = i * FW - off; if (x > W || x < -FW) continue; for (let j = 0; j < 4; j++) { g.fillStyle = '#ffe9b8'; g.fillRect(x + 2 + j * 8.5 | 0, y + 3, 4, 4); g.fillRect(x + 2 + j * 8.5 | 0, y + h - 7, 4, 4); }
    const s = min(1, i / 7); g.save(); g.beginPath(); g.rect(x + 2, y + 10, FW - 4, h - 20); g.clip(); g.fillStyle = s < 0.35 ? '#6c5bb8' : s < 0.65 ? '#f08a6a' : '#7fd0ef'; g.fillRect(x + 2, y + 10, FW - 4, h - 20); g.fillStyle = '#fff0a0'; const sy = Math.round(y + 34 - 20 * s), cx = x + 17; g.fillRect(cx - 5, sy - 3, 10, 6); g.fillRect(cx - 3, sy - 5, 6, 10); g.fillStyle = '#3f9a5a'; g.fillRect(x + 2, y + 31, FW - 4, 8); g.fillRect(x + 8, y + 28, 18, 4); g.restore(); } });
const reveal = (c, k) => layer((g) => { const r = Math.round(k * W); g.drawImage(c, 0, 0, max(1, r), H, 0, 0, max(1, r), H); });
sketch('lost-film-userspace', film, 1.14, 0.88, 0, FSECS, []);

// ================= the jerboa: one hop a second, from stone to stone. Second 60 has no stone
const LSECS = 7.6, LK = 60 / 1.12, LCY = 0.82, SP = 0.78, HUB = 0.46; // HUB = height of the middle of its body when it sits
const HOPS = [[0.075, 0.125], [0.19, 0.24]], UP0 = 0.305, STUCK = 0.35, FREE = 0.62, LAND = 0.655, TURNS = 6;
const spin = (u) => { const k = min(1, max(0, (u - STUCK) / (FREE - STUCK))); return TURNS * (k < 0.25 ? k * k * 2.2857 : k > 0.8 ? 1 - (1 - k) ** 2 * 2.857 : 0.142857 + (k - 0.25) * 1.34805); };
export function jerboa() {
  const FUR = '#e9b36a', PALE2 = '#fff1d6', DK = '#8a5a34', PINK = '#ff9d8c', G = new THREE.Group(), stones = [];
  for (let i = -2; i < 7; i++) { const g = grp(G, 0, 0, 0); add(g, new THREE.CylinderGeometry(0.24, 0.27, 0.13, 14), '#7f8cc4', 0, 0.065, 0); add(g, new THREE.CylinderGeometry(0.2, 0.2, 0.03, 14), '#c4cdf2', 0, 0.135, 0); free(g); stones.push([g, i]); }
  const J = grp(G, 0, 0, 0), B = grp(J), body = grp(B); ball(body, FUR, 0.235, 0, 0, 0, 1.12, 1, 0.95); ball(body, PALE2, 0.19, 0.045, -0.06, 0, 1.05, 0.95, 1.06);
  const Hd = grp(body, 0.2, 0.17, 0); ball(Hd, FUR, 0.185, 0, 0, 0, 1.05, 0.98, 1); ball(Hd, PALE2, 0.1, 0.13, -0.06, 0, 1.15, 0.8, 1.05); ball(Hd, PINK, 0.036, 0.245, -0.035, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(Hd, 0.11, 0.05, s * 0.105); ball(e, '#ffffff', 0.072, 0, 0, 0); const q = ball(e, INK, 0.05, 0.02, 0, s * 0.036); return { e, q, s }; });
  const ears = [[-1, 0.3], [1, 0.5]].map(([s, l]) => { const g = grp(Hd, -0.05, 0.13, s * 0.085); const o = ball(g, FUR, 0.075, 0, l * 0.5, 0, 0.62, l / 0.15, 1); ball(g, PINK, 0.05, 0.022, l * 0.5, 0, 0.7, l / 0.13, 1); return g; });
  const tail = grp(body, -0.21, -0.06, 0), T1 = grp(tail); tube(T1, FUR, [[0.03, 0, 0], [-0.17, -0.04, 0], [-0.33, 0.06, 0], [-0.43, 0.24, 0]], 0.028); ball(T1, DK, 0.065, -0.44, 0.27, 0, 0.9, 1.5, 0.9); ball(T1, '#ffffff', 0.045, -0.455, 0.36, 0, 0.9, 1.3, 0.9);
  for (const s of [-1, 1]) { rod(body, FUR, [0.17, -0.06, s * 0.1], [0.27, -0.11, s * 0.08], 0.035, 0.028); }
  const legs = [-1, 1].map((s) => { const hip = grp(body, -0.07, -0.1, s * 0.14); ball(hip, FUR, 0.115, 0, 0, 0, 1.1, 1, 0.75); const shin = grp(hip, 0, -0.03, 0), rodd = rod(shin, FUR, [0, 0, 0], [0, -0.16, 0], 0.036), foot = grp(shin, 0, -0.16, 0); ball(foot, PALE2, 0.05, 0.05, 0, 0, 2.3, 0.7, 1); return { hip, shin, rodd, foot }; });
  return { G, tick(u) {
    // how far along the row it is, in stones; the row moves, the animal stays in the middle of the picture
    let went = 0, air = 0, sq = 0; for (const [a, b] of HOPS) { went += S(a, b, u); const k = (u - a) / (b - a); if (k > 0 && k < 1) air = max(air, 0.36 * 4 * k * (1 - k)); sq = max(sq, hump(a - 0.035, a + 0.004, u), hump(b - 0.002, b + 0.03, u)); }
    went += 0.5 * S(UP0, STUCK, u) + 0.5 * S(FREE, LAND, u); const hang = S(UP0, STUCK, u) * (1 - (min(1, max(0, (u - FREE) / (LAND - FREE)))) ** 2), mad = env(u, STUCK, STUCK + 0.03, FREE - 0.03, FREE);
    air = max(air, 0.47 * (u < STUCK ? 1 - (1 - min(1, max(0, (u - UP0) / (STUCK - UP0)))) ** 2 : hang)); sq = max(sq, hump(UP0 - 0.035, UP0 + 0.004, u), 1.5 * hump(LAND - 0.002, LAND + 0.05, u));
    for (const [g, i] of stones) { const x = (i - went) * SP, k = S(0, 0.28, 1.22 - Math.abs(x)); g.position.x = x; g.position.y = -0.02 * (Math.abs(x) < 0.1 ? sq : 0); show(g, k < 0.15 ? 0 : k); }
    const fly = min(1, air / 0.2), dizzy = env(u, LAND + 0.01, LAND + 0.03, 0.88, 0.93), flop = env(u, LAND + 0.045, LAND + 0.08, 0.88, 0.94);
    J.position.y = 0.15 + HUB - 0.09 + air - 0.06 * sq - 0.075 * flop; B.rotation.z = -TAU * spin(u); body.scale.set(1 + 0.1 * sq, 1 - 0.14 * sq, 1 + 0.06 * sq); body.rotation.z = 0.22 * fly * (1 - mad) - 0.1 * sq + 0.05 * dizzy * sin(u * TAU * 9);
    const low = 0.06 * sq + 0.075 * flop; legs.forEach(({ hip, shin, rodd, foot }, i) => { const st = 1 - fly; hip.rotation.z = 0; shin.rotation.z = -body.rotation.z * st - fly * (0.75 - 0.0 * i) + mad * (0.75 + 0.7 * sin(u * TAU * 26 + i * PI)); const len = L(0.215 - low * 0.95, 0.26, fly); rodd.scale.y = len / 0.16; rodd.position.y = -len / 2; foot.position.y = -len; foot.rotation.z = -0.5 * fly; });
    Hd.rotation.z = 0.06 * sin(u * TAU * 2) * (1 - fly) - 0.12 * flop + 0.14 * dizzy * sin(u * TAU * 9); Hd.rotation.y = -0.85; const tock = S(0.12, 0.135, u) + S(0.235, 0.25, u);
    ears.forEach((g, i) => { const calm = i ? 0.42 - 0.16 * tock : -0.0; g.rotation.z = L(calm, 0.0, S(0.3, 0.34, u) - S(0.94, 0.995, u)) * 1 + 1.1 * mad + 0.35 * fly * (1 - mad) + (i ? 0.55 : 0.9) * flop + 0.12 * dizzy * sin(u * TAU * 9 + i); g.rotation.x = (i ? 1 : -1) * (0.1 + 0.25 * flop); });
    T1.rotation.z = 0.12 * sin(u * TAU * 4) * (1 - fly) - 0.35 * fly + 0.35 * flop; const wideE = 1 + 0.35 * S(UP0, STUCK, u) * (1 - S(LAND + 0.05, LAND + 0.09, u));
    eyes.forEach(({ e, q, s }) => { const shut = max(blink(u, 0.05, 0.16, 0.96), 0.55 * flop); e.scale.set(wideE, wideE * (1 - 0.88 * shut), wideE); const a = u * TAU * 12; q.position.set(0.045 - 0.008 * dizzy, 0.034 * dizzy * sin(a), s * 0.014 + 0.034 * dizzy * cos(a)); });
  }, post(c, u) {
    const hot = env(u, STUCK, STUCK + 0.08, FREE - 0.02, LAND + 0.1), hub = Math.round(60 - LK * ((0.15 + HUB - 0.09 + 0.47) - LCY) * cos(0.32)), rate = (spin(u + 0.004) - spin(u - 0.004)) / 0.008 / LSECS; let o = c;
    if (hot > 0.02) { const cut = 83, up = layer((g) => g.drawImage(c, 0, 0, W, cut, 0, 0, W, cut)), low = layer((g) => g.drawImage(c, 0, cut, W, H - cut, 0, cut, W, H - cut)), red = heat(up, hot), below = heat(low, hot);
      const turned = (deg, col, k) => fade(layer((g) => { g.translate(75, hub); g.rotate(-deg * PI / 180); g.translate(-75, -hub); g.drawImage(flat(up, col), 0, 0); }), k), r = min(1, rate / 3); o = r > 0.1 ? over(below, turned(75 * r, '#a8232f', 0.3), turned(50 * r, '#e8412f', 0.5), turned(25 * r, '#ff8a3a', 0.75), red) : over(below, red); }
    return over(o, clock(u)); // the time stands above it all the way
  } };
}
// red heat for the animal only: the stones and the whites of its eyes are too blue or too pale to count
const heat = (c, k) => layer((g) => { g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3] || d[i] < d[i + 2] + 12) continue; const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255; if (l < 0.1 || l > 0.97) continue; const t = [255, 40 + 190 * l * l, 30 + 90 * l * l * l]; for (let n = 0; n < 3; n++) d[i + n] = L(d[i + n], t[n], 0.85 * k); } g.putImageData(im, 0, 0); });
const clock = (u) => { const CALM = '#dfe6ff', y = 4; if (u >= LAND) return fade(words([['00:00:00', '#8df0a0']], 75, y), 1 - S(0.92, 0.95, u)); if (u >= 0.33) return over(words([['23:59:', CALM]], 65, y), words([['60', '#ff4a3d']], 99, y - 2, 3)); return fade(words([['23:59:' + (u < 0.115 ? 57 : u < 0.23 ? 58 : 59), CALM]], 75, y), S(0.0, 0.03, u)); };
sketch('leap-second-kernel-arch', jerboa, 1.12, LCY, 0, LSECS, []);

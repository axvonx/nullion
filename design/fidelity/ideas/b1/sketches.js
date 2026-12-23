// Set b1: nine stranger beings for bytecode, the just-in-time compiler and the runtime. Creatures face +x. Times are in seconds.
import { THREE, TAU, sin, cos, max, min, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t));
const bump = (t, a, b) => sin(PI * S(a, b, t));
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; }; // overshoots, then settles
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends move every picture */
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 20), c, x, y, z);
const free = (o) => { o.userData.detached = true; return o; };
const GLYPH = { 2: '111001111100111', 3: '111001111001111', 5: '111100111001111', '+': '000010111010000' };
/** a mark of little blocks on a face that looks along +z */
const glyph = (p, ch, z, s, c = INK) => { const d = GLYPH[ch]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, (i % 3 - 1) * s, (2 - Math.floor(i / 3)) * s, z); };

// ---- bytecode: the two-tile window -------------------------------------------------------------------------------------
function peephole() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.38;
  const WOOD = '#8a5236', DARK = '#4a2c22', BRASS = '#e8b84a', TILE = '#f4ecd0', P = 0.44;
  const counter = free(grp(R)); bx(counter, WOOD, 2.2, 0.5, 0.36, 0, 0.25, 0); bx(counter, DARK, 2.28, 0.07, 0.4, 0, 0.5, 0);
  const tile = (kind) => { const g = free(grp(R)); bx(g, TILE, 0.39, 0.44, 0.08, 0, 0, 0);
    const c = kind === 'u' ? '#d9482f' : kind === 'd' ? '#2f62c9' : INK, a = grp(g, 0, 0, 0.055); a.rotation.z = kind === 'u' ? 0 : kind === 'd' ? PI : -PI / 2;
    rod(a, c, [0, -0.15, 0], [0, 0.03, 0], 0.045); rod(a, c, [0, 0.01, 0], [0, 0.17, 0], 0.13, 0.002); return g; };
  const T = ['r', 'u', 'd', 'r'].map(tile), x = (i) => (i - 1.5) * P;
  const W = grp(R), head = grp(W);
  for (const y of [-0.31, 0.31]) bx(head, BRASS, 1.04, 0.11, 0.14, 0, y, 0);
  for (const s of [-1, 1]) { bx(head, BRASS, 0.11, 0.72, 0.14, s * 0.49, 0, 0); ball(head, DARK, 0.07, s * 0.49, -0.33, 0.06); }
  const lid = grp(head, 0, 0.27, 0.06), flap = bx(lid, '#b5452f', 0.9, 1, 0.07, 0, -0.5, 0), edge = grp(lid);
  bx(edge, DARK, 0.94, 0.07, 0.1, 0, 0, 0); for (let i = -3; i <= 3; i++) rod(edge, INK, [i * 0.12, -0.02, 0.04], [i * 0.15, -0.14, 0.09], 0.022, 0.008);
  const legs = [-1, 1].map((s) => ({ s, up: link(W, '#cfd8ee', 0.062), tip: link(W, '#8f9bc0', 0.008, 0.062), hip: ball(W, '#cfd8ee', 0.095, 0, 0, 0) }));
  return { G, tick(u) {
    const t = u * 8;
    const go = S(1.5, 2.3, t), ret = S(6.3, 7.4, t);
    const cx = L(L(x(0.5), x(1.5), go), x(0.5), ret);
    const squint = max(env(t, 0.4, 0.8, 1.1, 1.4), env(t, 2.45, 2.8, 3.15, 3.35));
    const slam = env(t, 3.4, 3.55, 4.25, 4.6), jolt = bump(t, 3.55, 3.85), startle = env(t, 2.4, 2.55, 3.2, 3.4);
    const hop = bump(t, 4.75, 5.25) + bump(t, 5.3, 5.7) * 0.6;
    const hy = 0.77 + 0.012 * sin(u * TAU * 7) + 0.14 * startle - 0.04 * jolt + 0.16 * hop;
    head.position.set(cx, hy, 0.27); head.rotation.z = 0.05 * sin(u * TAU * 3) * (1 - slam) - 0.09 * squint + 0.06 * sin(t * 16) * env(t, 3.55, 3.6, 3.75, 4.0);
    const h = L(0.12 + 0.03 * sin(u * TAU * 4), 0.32, squint); const down = L(h, 0.56, slam);
    lid.position.y = 0.28; flap.scale.y = down; flap.position.y = -down / 2; edge.position.y = -down;
    // the legs: each foot stays put until it is lifted to its next place
    legs.forEach(({ s, up, tip, hip }, i) => {
      const a = i ? 1.5 : 1.85, b = i ? 6.3 : 6.7, A = x(0.5) + s * 0.6, B = x(1.5) + s * 0.6;
      const k = S(a, a + 0.5, t), r = S(b, b + 0.6, t), fx = L(L(A, B, k), A, r), lift = 0.14 * (bump(t, a, a + 0.5) + bump(t, b, b + 0.6)) + 0.09 * hop;
      const H = [cx + s * 0.5, hy - 0.3, 0.3], F = [fx + s * 0.05, lift + 0.03, 0.55], K = [L(H[0], F[0], 0.62) + s * 0.1, L(H[1], F[1], 0.6), 0.45];
      place(up, H, K); place(tip, F, K); hip.position.set(...H);
    });
    // the tiles: the middle pair drops into the counter behind the shut lid, the row closes, then makes room again
    const gone = S(3.65, 4.05, t), back = S(6.2, 6.8, t), close = S(4.45, 4.95, t), open = S(5.75, 6.2, t);
    T.forEach((g, i) => {
      const mid = i === 1 || i === 2, y = mid ? L(0.76, 0.24, gone * (1 - back)) : 0.76;
      let px = x(i); if (i === 3) px -= 2 * P * close * (1 - open);
      g.position.set(px, y + (mid ? 0.03 * bump(t, 2.5, 2.9) : 0), mid ? 0 : 0); g.scale.z = mid ? L(1, 0.5, gone * (1 - back)) : 1;
    });
  } };
}
sketch('peephole-frame-bytecode', peephole, 1.07, 0.66, 0, 8);

// ---- bytecode: the note wringer ----------------------------------------------------------------------------------------
function mangle() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.02;
  const IRON = '#49536b', WOOD = '#c98a4a', ROLL = '#e6d3a8', RED = '#c8432f', PAPER = '#fbf7e8';
  const B = grp(R);
  for (const z of [-0.36, 0.36]) { bx(B, IRON, 0.16, 0.86, 0.09, 0, 0.86, z); bx(B, IRON, 0.66, 0.12, 0.1, 0, 0.5, z); ball(B, IRON, 0.11, 0, 1.31, z); }
  bx(B, IRON, 0.16, 0.1, 0.8, 0, 1.27, 0);
  const rollers = [0.67, 1.02].map((y, i) => { const g = grp(B, 0, y, 0); rod(g, ROLL, [0, 0, -0.33], [0, 0, 0.33], i ? 0.17 : 0.18); for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; bx(g, WOOD, 0.045, 0.045, 0.6, cos(a) * 0.165, sin(a) * 0.165, 0); } return g; });
  const wheel = grp(B, 0, 0.9, 0.47); ring(wheel, RED, 0.27, 0.042, 0, 0, 0); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; rod(wheel, RED, [0, 0, 0], [cos(a) * 0.27, sin(a) * 0.27, 0], 0.026); } ball(wheel, INK, 0.07, 0, 0, 0); rod(wheel, WOOD, [0.27, 0, 0], [0.27, 0, 0.14], 0.05);
  rod(B, IRON, [0, 0.9, 0.36], [0, 0.9, 0.47], 0.05);
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sz]) => ({ sx, sz, up: link(R, WOOD, 0.05, 0.085), foot: ball(R, WOOD, 0.09, 0, 0, 0, 1.3, 0.7, 1) }));
  // the ribbon: short flat pieces laid along the path it takes: a heap on the floor, up over the front lip, the nip, out the back
  const N = 34, seg = [], mark = [];
  for (let i = 0; i < N; i++) { const g = free(grp(R)); const s = bx(g, PAPER, 1, 0.022, 0.46, 0, 0, 0); const sc = grp(g); tube(sc, INK, [[-0.035, 0.03, -0.17 + (i % 3) * 0.03], [0.025, 0.03, -0.07], [-0.02, 0.03, 0.04], [0.03, 0.03, 0.17 - (i % 2) * 0.05]], 0.027); seg.push({ g, s, sc }); }
  const puddle = free(grp(R, 0.02, 0.025, 0.05)); ball(puddle, INK, 0.3, 0, 0, 0, 1, 0.08, 0.8); ball(puddle, '#2b2f66', 0.12, 0.26, 0, 0.14, 1, 0.14, 1);
  const drops = [0, 1, 2].map(() => free(ball(R, INK, 0.045, 0, 0, 0, 0.8, 1.4, 0.8)));
  const at = (P, s) => { for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= d || i === P.length - 1) { const k = s / d; const a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]); return [L(P[i - 1][0], P[i][0], k), L(P[i - 1][1], P[i][1], k), cos(a) < 0 ? a + PI : a]; } s -= d; } };
  return { G, tick(u) {
    const t = u * 8;
    const sniff = env(t, 0.5, 1.1, 1.7, 2.1), feed = S(2.2, 5.6, t), work = env(t, 2.1, 2.4, 5.4, 5.7), shake = env(t, 5.7, 5.85, 6.3, 6.6), clear = S(6.6, 7.5, t);
    const bob = 0.03 * sin(t * TAU * 1.5) * work + 0.008 * sin(u * TAU * 6);
    const tilt = -0.2 * sniff + 0.07 * bump(t, 0.2, 0.6);
    B.position.set(0.1 * sniff + 0.035 * sin(t * 38) * shake, bob - 0.07 * sniff, 0.03 * sin(t * 31) * shake); B.rotation.z = tilt + 0.03 * sin(t * TAU * 1.5) * work + 0.06 * sin(t * 33) * shake;
    const spin = -TAU * 5 * S(2.1, 5.9, t); wheel.rotation.z = spin; rollers[0].rotation.z = spin * 1.6; rollers[1].rotation.z = -spin * 1.6;
    legs.forEach(({ sx, sz, up, foot }, i) => {
      const lift = 0.09 * work * max(0, sin(t * TAU * 1.5 + (i === 0 || i === 3 ? 0 : PI)));
      const hx = B.position.x + sx * 0.28, hy = 0.5 + B.position.y + sx * sin(B.rotation.z) * 0.28, F = [sx * 0.46, 0.065 + lift, sz * 0.42];
      place(up, F, [hx, hy, sz * 0.36]); foot.position.set(...F);
    });
    // long and scrawled in front; short and clean behind
    const nip = [B.position.x, 0.845 + B.position.y];
    const front = [[1.3, 0.03], [0.86, 0.04], [0.45, 0.68 + B.position.y], nip], len = 1.75;
    const behind = [nip, [-0.42, 0.86 + B.position.y], [-0.78, 0.06], [-1.35, 0.035]];
    const ds = len / N, appear = S(7.4, 8, t) + 1 - S(0, 0.01, t);
    seg.forEach(({ g, s, sc }, i) => {
      const d0 = len - (i + 0.5) * ds; // how far this piece still has to go to the rollers
      const d = d0 - feed * len; // under zero: it has been through
      let p, size = 1, scrawl = 1, zz = d > 0 ? 0 : 0.3 * S(0, 0.4, -d);
      if (d > 0) { p = at(front, len - d); if (t > 6.4) size = 1; }
      else { p = at(behind, min(1, -d / len) * 1.55); scrawl = 1 - S(0, 0.1, -d); size = 1 - clear; }
      if (feed >= 1 && t > 7.0) { const k = S(7.1 + i * 0.012, 7.5 + i * 0.012, t); if (k > 0) { p = at(front, len - d0); size = k; scrawl = 1; zz = 0; } }
      g.position.set(p[0], p[1], zz); g.rotation.z = p[2]; g.scale.setScalar(max(0.001, size));
      s.scale.x = (d > 0 || (feed >= 1 && t > 7.0 && size > 0 && scrawl === 1) ? ds : ds * 0.9) * 1.5; sc.scale.setScalar(max(0.001, i % 2 ? scrawl : 0));
    });
    puddle.scale.setScalar(max(0.001, S(2.5, 5.6, t) * (1 - S(6.4, 7.4, t))));
    drops.forEach((o, i) => { const f = (t * 2.6 + i / 3) % 1; o.position.set(nip[0] + 0.05 * (i - 1), L(0.55, 0.05, f * f), 0.1 * (i - 1) + 0.06); o.scale.setScalar(max(0.001, work * sin(PI * f) ** 0.4)); });
  } };
}
sketch('comment-mangle-bytecode', mangle, 1.14, 0.68, 0, 8);

// ---- bytecode: the early adder -----------------------------------------------------------------------------------------
function adder() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.42;
  const WOOD = '#d79a52', DARK = '#7a4a2a', BRASS = '#f0c24a', CUP = '#8b95ad';
  const block = (ch, c, s) => { const g = free(grp(R)); bx(g, c, s, s, s, 0, 0, 0); glyph(g, ch, s / 2 + 0.012, s * 0.16); return g; };
  const two = block('2', '#f4ecd0', 0.34), plus = block('+', '#f5a93c', 0.3), three = block('3', '#f4ecd0', 0.34), five = block('5', '#7ee08a', 0.4);
  const legs = [-1, 1].map((s) => { const rail = link(R, WOOD, 0.075, 0.095), grip = link(R, DARK, 0.1, 0.1), cup = grp(R);
    bx(cup, CUP, 0.09, 0.46, 0.46, s * 0.21, 0.23, 0); bx(cup, CUP, 0.22, 0.07, 0.46, s * 0.12, 0.465, 0); for (const z of [-0.23, 0.23]) bx(cup, CUP, 0.22, 0.46, 0.05, s * 0.12, 0.23, z);
    return { s, rail, grip, cup }; });
  const hinge = grp(R); rod(hinge, BRASS, [0, 0, -0.17], [0, 0, 0.17], 0.14); ball(hinge, DARK, 0.06, 0, 0, 0.18);
  const neck = grp(hinge, 0, 0.1, 0); rod(neck, BRASS, [0, 0, 0], [0, 0.2, 0], 0.035);
  const lamp = grp(neck, 0, 0.24, 0); rod(lamp, '#c8432f', [0, 0.06, 0], [0, -0.1, 0], 0.06, 0.18); const bulb = ball(lamp, '#fff6b0', 0.09, 0, 0.1 - 0.22, 0);
  return { G, tick(u) {
    const t = u * 8;
    const read = env(t, 0.4, 0.8, 2.4, 2.7), look = env(t, 0.5, 0.9, 1.0, 1.4) * -1 + env(t, 1.8, 2.2, 2.4, 2.7); // left block, then right
    const wind = env(t, 2.7, 3.2, 3.3, 3.5), clap = S(3.35, 3.55, t) * (1 - S(4.4, 4.9, t)), bang = bump(t, 3.53, 3.9);
    const proud = env(t, 5.0, 5.3, 5.9, 6.3), after = S(4.4, 4.9, t) * (1 - S(6.6, 7.2, t));
    const spread = L(L(L(0.66, 0.86, wind), 0.03, clap), 0.82, after) + 0.012 * sin(u * TAU * 5);
    const hy = 1.34 - 0.14 * wind + 0.1 * clap - 0.06 * bang + 0.09 * proud + 0.02 * sin(u * TAU * 3);
    hinge.position.set(0, hy, 0); neck.rotation.z = -0.75 * look + 0.12 * sin(t * 30) * env(t, 3.55, 3.6, 3.8, 4.2) + 0.5 * sin(t * 9) * proud * 0.4;
    lamp.rotation.z = -0.6 * look; lamp.position.y = 0.24 - 0.05 * read; bulb.scale.setScalar(1 + 0.5 * read * bump(t % 0.7, 0, 0.7) + 0.6 * bang);
    legs.forEach(({ s, rail, grip, cup }) => {
      const lift = 0.1 * bump(t, 2.7, 3.1) * (s < 0 ? 1 : 0) + 0.1 * bump(t, 2.95, 3.35) * (s > 0 ? 1 : 0) + 0.16 * bang + 0.1 * bump(t, 6.6, 7.2);
      const fx = s * (spread + 0.04);
      cup.position.set(fx, lift, 0); const top = [fx + s * 0.2, lift + 0.44, 0];
      place(rail, top, [s * 0.05, hy, 0]); place(grip, top, [L(top[0], 0, 0.34), L(top[1], hy, 0.34), 0]);
    });
    // the three blocks are squeezed together inside the closed cups; one block is left when they open
    const squash = S(3.4, 3.55, t), done = S(3.55, 3.75, t), away = S(6.3, 6.9, t), fresh = S(7.0, 7.6, t);
    const before = t < 5 ? 1 - done : fresh;
    [[two, -0.42, 0.17], [plus, 0, 0.15], [three, 0.42, 0.17]].forEach(([g, x, y], i) => {
      const fall = t > 5 ? 1 - S(7.0 + i * 0.15, 7.55 + i * 0.15, t) : 0;
      g.position.set(t < 5 ? x * (1 - squash) : x, y + 0.6 * fall, 0.02); g.scale.setScalar(max(0.001, t < 5 ? before : S(6.95 + i * 0.15, 7.3 + i * 0.15, t)));
    });
    const s5 = S(4.4, 4.75, t) * (1 - away);
    five.position.set(0, 0.2 + 0.24 * bump(t, 4.9, 5.4), 0.02); five.scale.setScalar(max(0.001, s5 * (1 + 0.15 * bump(t, 4.9, 5.4))));
  } };
}
sketch('sum-nutcracker-bytecode', adder, 1.12, 0.86, 0, 8);

// ---- just-in-time: the unrolling drum ----------------------------------------------------------------------------------
function unroller() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const IRON = '#8d9ac0', STAMP = '#f08a2c', HOT = '#fff0a0', SLAB = '#7a689c';
  const N = 8, LL = 0.27, XS = [-0.81, -0.27, 0.27, 0.81];
  const ingots = XS.map((x) => { const g = free(grp(R, x, 0, 0)); bx(g, SLAB, 0.42, 0.14, 0.46, 0, 0.07, 0); const mk = grp(g, 0, 0.145, 0); bx(mk, HOT, 0.28, 0.02, 0.08, 0, 0, 0); bx(mk, HOT, 0.08, 0.02, 0.3, 0, 0, 0); const face = grp(g, 0, 0.07, 0.235); bx(face, HOT, 0.26, 0.05, 0.02, 0, 0, 0); return [mk, face]; });
  const links = [...Array(N)].map((_, i) => { const g = grp(R); bx(g, IRON, LL + 0.02, 0.07, 0.34, 0, 0, 0); ball(g, INK, 0.035, -LL / 2, 0, 0.18); if (i % 2 === 0) { bx(g, STAMP, 0.09, 0.13, 0.16, 0, -0.09, 0); bx(g, '#c9461e', 0.25, 0.07, 0.3, 0, -0.17, 0); } return g; });
  const hub = grp(R), pole = grp(hub); rod(pole, PALE, [0, 0, 0], [0, 0.55, 0], 0.03); const flag = grp(pole, 0, 0.45, 0);
  for (let i = 0; i < 6; i++) bx(flag, i % 2 ^ (i > 2 ? 1 : 0) ? INK : PALE, 0.13, 0.11, 0.03, 0.09 + (i % 3) * 0.13, 0.055 - (i > 2 ? 0.11 : 0), 0);
  const axle = ball(hub, STAMP, 0.08, 0, 0, 0); const spokes = [0, 1, 2, 3].map(() => link(R, IRON, 0.018));
  return { G, tick(u) {
    const t = u * 9;
    // hops from slab to slab, a quarter turn each; rolls home; uncoils; rises; slams; coils up again
    const h1 = S(1.5, 2.0, t), home = S(3.3, 4.2, t), open = S(4.4, 5.2, t), shut = S(7.8, 8.6, t), flat = open * (1 - shut);
    const hop = 0.34 * bump(t, 1.5, 2.0) + 0.16 * bump(t, 3.3, 3.75) + 0.12 * bump(t, 3.75, 4.2);
    const lift = 0.55 * env(t, 5.3, 5.85, 5.95, 6.1), squashed = bump(t, 0.35, 0.65) + bump(t, 2.0, 2.3), slam = bump(t, 6.08, 6.45);
    const cx = L(L(XS[0], XS[1], h1), XS[0], home) * (1 - flat);
    const spin = -(PI / 2) * h1 + (PI / 2) * home;
    const curl = (TAU / N) * (1 - flat) - 0.0001 - 0.05 * bump(t, 6.1, 6.5) * flat;
    // the chain of links: lay it out from its first joint, then put its middle (curled) or its whole length (flat) where it belongs
    const pts = [[0, 0]]; let th = spin - (TAU / N) / 2 * (1 - flat); const ang = [];
    for (let i = 0; i < N; i++) { ang.push(th); const [x, y] = pts[i]; pts.push([x + LL * cos(th), y + LL * sin(th)]); th += curl; }
    let mx = 0, my = 0; for (let i = 0; i < N; i++) { mx += (pts[i][0] + pts[i + 1][0]) / 2 / N; my += (pts[i][1] + pts[i + 1][1]) / 2 / N; }
    let low = 9; for (let i = 0; i < N; i += 2) low = min(low, (pts[i][1] + pts[i + 1][1]) / 2 - my - 0.205 * cos(ang[i]));
    const flatMid = (pts[0][0] + pts[N][0]) / 2 - 0; // the flat strip is centred over the four slabs
    const dx = L(cx - mx, -(pts[0][0] + pts[N - 1][0]) / 2, flat);
    const y0 = L(0.145 - low - my, 0, 0) + my;
    const yy = L(y0, 0.35, flat) + hop + lift - 0.04 * slam * (1 - flat) - 0.05 * squashed;
    links.forEach((g, i) => { const x = (pts[i][0] + pts[i + 1][0]) / 2, y = (pts[i][1] + pts[i + 1][1]) / 2; g.position.set(x + dx, y - my + yy + flat * 0, 0); g.rotation.z = ang[i]; });
    const hx = L(cx, 0, flat), hy = L(yy, yy + 0.06, flat); hub.position.set(hx, hy, 0.02); axle.scale.setScalar(1 + 0.2 * squashed);
    spokes.forEach((o, i) => { const g = links[i * 2]; place(o, [hx, hy, 0.02], [g.position.x, g.position.y, 0.02]); });
    const check = bump(t, 0.6, 1.4) + bump(t, 2.3, 3.2), one = env(t, 6.6, 6.9, 7.4, 7.7);
    pole.rotation.z = 0.08 * sin(u * TAU * 4) - 0.95 * check + 0.6 * sin(t * 14) * one; pole.rotation.y = 0.3 * sin(u * TAU * 3) * (1 - one);
    flag.rotation.y = 0.5 * sin(t * 11) * (check + one + 0.25); pole.scale.setScalar(1 + 0.25 * min(1, check + one));
    // each print glows where a stamp has struck, and cools
    ingots.forEach((parts, i) => {
      const slow = i === 0 ? S(0.4, 0.55, t) : i === 1 ? S(2.0, 2.15, t) : 0;
      const k = max(slow * (1 - S(3.4, 4.3, t)), S(6.1, 6.25, t) * (1 - S(7.8, 8.6, t)));
      parts.forEach((o) => o.scale.setScalar(max(0.001, k * (1 + 0.3 * slam))));
    });
  } };
}
sketch('loop-unroller-jit', unroller, 1.14, 0.62, 0, 9);

// ---- just-in-time: the errand arm --------------------------------------------------------------------------------------
function smith() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.75;
  const BODY = '#e9a13b', DARK = '#3a3452', IRON = '#8d9ac0', HOT = '#fff0a0', TIRE = '#2a2438', RED = '#d8452f', WOOD = '#a5673a';
  const floor_ = free(grp(R)); bx(floor_, '#3b4262', 3.1, 0.03, 1.1, -0.05, -0.016, -0.05);
  // the stand's own patch of floor, which stays behind when the stand goes
  const SX = -1.18; for (let i = 0; i < 12; i++) { const k = Math.floor(i / 3), f = (i % 3 - 1) * 0.17; bx(floor_, PALE, k % 2 ? 0.035 : 0.11, 0.02, k % 2 ? 0.11 : 0.035, SX + (k === 1 ? 0.27 : k === 3 ? -0.27 : f), 0.01, 0.06 + (k === 0 ? 0.27 : k === 2 ? -0.27 : f)); }
  const AX = -0.02, anvil = free(grp(R, AX, 0, 0.13)); bx(anvil, DARK, 0.3, 0.3, 0.26, 0, 0.15, 0); bx(anvil, IRON, 0.5, 0.17, 0.3, 0, 0.38, 0); rod(anvil, IRON, [-0.24, 0.4, 0], [-0.47, 0.4, 0], 0.08, 0.005);
  const spark = free(grp(R, AX, 0.5, 0.3)); for (let i = 0; i < 7; i++) { const a = 0.05 + i / 6 * (PI - 0.1); rod(spark, i % 2 ? '#ffb030' : HOT, [cos(a) * 0.2, sin(a) * 0.16, 0], [cos(a) * 0.52, sin(a) * 0.46, 0], 0.045, 0.006); }
  // the tool stand: a threaded foot, a red post with a cross peg, and a fork on top where the hammer lies
  const stand = free(grp(R)); stand.rotation.order = 'ZYX'; const PH = 0.48;
  rod(stand, IRON, [0, 0, 0], [0, 0.09, 0], 0.17); for (const y of [0.02, 0.075]) { const r = ring(stand, DARK, 0.17, 0.018, 0, y, 0); r.rotation.x = PI / 2; }
  rod(stand, RED, [0, 0.08, 0], [0, PH, 0], 0.07); rod(stand, RED, [-0.17, 0.27, 0], [0.17, 0.27, 0], 0.04); for (const x of [-0.17, 0.17]) ball(stand, PALE, 0.055, x, 0.27, 0);
  for (const x of [-0.085, 0.085]) rod(stand, RED, [0, PH - 0.02, 0], [x, PH + 0.09, 0], 0.035);
  const hammer = free(grp(R)); rod(hammer, WOOD, [-0.06, 0, 0], [0.36, 0, 0], 0.05); bx(hammer, IRON, 0.2, 0.38, 0.24, 0.44, 0, 0); bx(hammer, '#d8def0', 0.21, 0.07, 0.25, 0.44, -0.18, 0);
  // the smith: one fat wheel, a tall box with a face, and a socket low on its side
  const B = grp(R), wheel = grp(B, 0, 0.27, 0); ring(wheel, TIRE, 0.19, 0.085, 0, 0, 0.09); rod(wheel, IRON, [0, 0, -0.1], [0, 0, 0.19], 0.055); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU; rod(wheel, PALE, [0, 0, 0.14], [cos(a) * 0.19, sin(a) * 0.19, 0.14], 0.028); }
  const body = grp(B, 0, 0.45, -0.02); for (const z of [-0.14, 0.24]) rod(body, DARK, [0, -0.19, z], [0, 0.04, z], 0.045); rod(body, DARK, [0, -0.18, -0.14], [0, -0.18, 0.24], 0.03);
  bx(body, BODY, 0.66, 0.84, 0.46, 0, 0.45, 0); bx(body, DARK, 0.72, 0.09, 0.52, 0, 0.91, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(body, s * 0.15, 0.68, 0.23); ball(e, PALE, 0.13, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.065, 0, 0, 0.065, 1, 1, 0.5); const brow = bx(body, DARK, 0.22, 0.045, 0.05, s * 0.15, 0.83, 0.25); return { s, e, q, brow }; });
  const mouth = bx(body, INK, 0.2, 0.04, 0.03, 0, 0.47, 0.235);
  const sock = grp(body, -0.33, 0.24, 0.1); rod(sock, IRON, [0.02, 0, 0], [-0.1, 0, 0], 0.15); const collar = ring(sock, DARK, 0.11, 0.045, -0.11, 0, 0); collar.rotation.y = PI / 2; bx(sock, PALE, 0.03, 0.05, 0.05, -0.11, 0.14, 0);
  const arm = link(R, BODY, 0.065, 0.065), mitt = free(ball(R, DARK, 0.095, 0, 0, 0));
  const dust = [0, 1, 2, 3].map(() => free(ball(R, '#c9b8a8', 0.11, 0, 0, 0)));
  const WORK = 0.72, FETCH = -0.48, WORK2 = 1.0;
  /** where the smith is, in seconds: two full round trips, then one to take the stand along */
  const where = (t) => kf(t, [[0, WORK], [0.45, WORK], [1.25, FETCH], [1.55, FETCH], [2.35, WORK], [2.85, WORK], [3.55, FETCH], [3.8, FETCH], [4.5, WORK], [4.95, WORK], [5.55, FETCH], [6.45, FETCH], [6.95, WORK2], [8.9, WORK2], [9.35, FETCH], [9.65, FETCH], [10, WORK]]);
  return { G, tick(u) {
    const t = u * 10, X = where(t), speed = (where(t + 0.08) - where(t - 0.08)) / 0.16;
    B.position.x = X; B.position.z = -0.25; wheel.rotation.z = -(X - WORK) / 0.27;
    const has = S(1.3, 1.5, t) * (1 - S(3.6, 3.78, t)), whole = S(5.65, 6.0, t) * (1 - S(9.35, 9.65, t));
    const strikes = [2.55, 7.25, 7.6, 7.95, 8.3, 8.65];
    let up = 0, hit = 0; for (const a of strikes) { up += env(t, a - 0.24, a - 0.11, a - 0.09, a); hit += env(t, a - 0.02, a + 0.02, a + 0.08, a + 0.2); }
    body.rotation.z = -0.1 * speed * 0.3 + 0.07 * hit - 0.05 * up; body.position.y = 0.45 + 0.012 * sin(u * TAU * 11) - 0.02 * hit;
    const sh = [X - 0.45 * 1, body.position.y + 0.24, -0.17];
    // the direction of the working arm: low to the left over the anvil, high when it winds up
    const low = whole > 0.5 ? PI + 0.3 : PI + 0.33, ang = L(L(low, PI - 1.15, up), PI - 0.55, max(0, env(t, 1.45, 1.75, 2.15, 2.4) + env(t, 6.3, 6.55, 6.9, 7.0) + env(t, 3.35, 3.5, 3.55, 3.7) + 1.35 * env(t, 5.4, 5.65, 6.85, 7.0) + 1.35 * env(t, 8.85, 9.0, 9.6, 9.8) - up));
    const dir = [cos(ang), sin(ang)];
    // the stand: on its patch, or screwed foot first into the shoulder
    const lift = whole, sp = [L(SX, sh[0], lift), L(0, sh[1], lift) + 0.45 * sin(PI * lift), L(0.06, -0.08, lift)];
    stand.position.set(...sp); stand.rotation.z = lift * (ang - PI / 2); stand.rotation.y = TAU * 3 * (S(5.95, 6.4, t) - S(8.95, 9.35, t));
    const axis = [-sin(stand.rotation.z), cos(stand.rotation.z)];
    const top = [sp[0] + axis[0] * (PH + 0.09), sp[1] + axis[1] * (PH + 0.09), sp[2]];
    // the hammer: in the mitt, lying on the fork, or carried on the end of the screwed-in post
    const grip = [sh[0] + dir[0] * 0.22, sh[1] + dir[1] * 0.22, 0.12];
    const rest = [top[0] - 0.15, top[1] + 0.02, sp[2]];
    let hp = rest.map((v, k) => L(v, grip[k], has)); hp[1] += 0.25 * sin(PI * has);
    let ha = L(0, ang, has); if (whole > 0) { const on = [top[0], top[1], sp[2]]; hp = hp.map((v, k) => L(v, on[k], whole)); ha = L(ha, ang, whole); }
    hammer.position.set(...hp); hammer.rotation.z = ha;
    const free_ = [sh[0] - 0.1, sh[1] - 0.22, -0.1], reachT = env(t, 5.45, 5.65, 5.75, 6.0) + env(t, 9.45, 9.6, 9.68, 9.85);
    let hand = free_.map((v, k) => L(v, grip[k], has)); hand = hand.map((v, k) => L(v, [SX + 0.08, 0.34, 0.14][k], reachT));
    const shown = 1 - S(5.75, 5.95, t) * (1 - S(9.45, 9.65, t));
    place(arm, sh, hand); mitt.position.set(...hand); arm.scale.x = arm.scale.z = max(0.001, shown); mitt.scale.setScalar(max(0.001, shown)); arm.visible = mitt.visible = shown > 0.05;
    sock.scale.setScalar(1 + 0.25 * env(t, 5.7, 5.95, 6.35, 6.6));
    const sigh = env(t, 4.45, 4.6, 4.85, 4.95), happy = env(t, 6.45, 6.65, 8.8, 9.0);
    const gaze = kf(t, [[0, -1], [0.45, -1], [1.3, -0.8], [1.6, 1], [2.35, -0.8], [2.85, -1], [3.6, -0.6], [3.9, 1], [4.55, -1], [5.6, -0.8], [6.1, -1], [9, -0.8], [10, -1]]);
    eyes.forEach(({ s, e, q, brow }) => { q.position.set(gaze * 0.045, -0.03 * sigh - 0.015 * hit, 0.065); e.scale.y = (1 - 0.88 * max(0, 1 - Math.abs(t - 0.25) / 0.1, 1 - Math.abs(t - 4.75) / 0.14)) * (1 - 0.45 * sigh); brow.rotation.z = s * (0.3 * sigh - 0.25 * happy); brow.position.y = 0.83 + 0.03 * happy - 0.03 * sigh; });
    mouth.scale.set(1 + 0.4 * happy, 1 + 2 * happy - 0.0 * sigh, 1);
    dust.forEach((o, i) => { const q = (u * 25 + i / 4) % 1, moving = min(1, Math.abs(speed) / 1.4), dirx = Math.tanh(speed * 3); o.position.set(X - dirx * (0.3 + 0.45 * q), 0.07 + 0.14 * q, -0.05 - 0.05 * (i % 2)); const k = moving * sin(PI * q); o.scale.setScalar(max(0.001, k)); o.visible = k > 0.15; });
    spark.scale.setScalar(max(0.001, min(1, hit))); spark.visible = hit > 0.15;
  } };
}
sketch('errand-smith-jit', smith, 1.64, 0.82, 0, 10);

// ---- just-in-time: the punch-out ---------------------------------------------------------------------------------------
function stencil() {
  const G = new THREE.Group(), tip = grp(G, 0, 0.3, 0); tip.quaternion.setFromAxisAngle(new THREE.Vector3(cos(0.55), 0, -sin(0.55)), 0.34);
  const R = grp(tip, 0, -0.3, 0); R.rotation.y = 0.4;
  const IRON = '#a2492c', IRON2 = '#6e2e22', RIVET = '#e8c49a', PLUG = '#ffa51e', HOT = '#fff08a', SAND = '#8a6a68';
  const bed = free(grp(R)); bx(bed, SAND, 2.9, 0.06, 1.9, 0.02, -0.09, 0.45);
  // a striped screen behind, so the holes are seen to go right through
  const wall = free(grp(R, -0.45, 0, -0.55)); for (let i = 0; i < 9; i++) bx(wall, i % 2 ? '#e8e4f4' : '#3f6fd0', 0.2, 1.5, 0.05, (i - 4) * 0.2, 0.69, 0);
  // the sheet: thick rusty iron, three uprights and three cross bars round four square holes, hinged on its foot
  const PX = -0.45, W = 1.28, A = 0.2, hole = (W - 3 * A) / 2, TH = 0.15;
  const H = grp(R, PX, 0.06, 0), F = grp(H);
  for (const y of [A / 2, W / 2, W - A / 2]) bx(F, IRON, W, A, TH, 0, y, 0);
  for (const x of [-W / 2 + A / 2, 0, W / 2 - A / 2]) for (const y of [A + hole / 2, W - A - hole / 2]) bx(F, IRON, A, hole, TH - 0.002, x, y, 0);
  const holes = [0, 1].flatMap((j) => [-1, 1].map((s) => [s * (A / 2 + hole / 2), j ? W - A - hole / 2 : A + hole / 2]));
  for (const [x, y] of holes) for (const s of [-1, 1]) for (const [w, h, dx, dy] of [[hole, 0.035, 0, s * hole / 2], [0.035, hole, s * hole / 2, 0]]) bx(F, IRON2, w, h, TH + 0.03, x + dx, y + dy, 0);
  for (const x of [-W / 2 + A / 2, 0, W / 2 - A / 2]) for (const y of [A / 2, W / 2, W - A / 2]) for (const s of [-1, 1]) ball(F, RIVET, 0.045, x, y, s * TH / 2);
  const eyes = [-1, 1].map((s) => { const e = grp(F, s * 0.47, W + 0.11, 0.02); ball(e, PALE, 0.13, 0, 0, 0); const q = ball(e, INK, 0.065, 0, 0, 0.11, 1, 1, 0.6); return { e, q }; });
  const feet = [-1, 1].map((s) => ball(F, IRON2, 0.14, s * 0.5, -0.02, 0, 1.35, 0.7, 1.4));
  // the pouch: an open sack on its head, full of plugs
  const pouch = grp(F, 0, W + 0.19, 0); add(pouch, new THREE.CylinderGeometry(0.36, 0.25, 0.22, 16, 1, true), '#c9a06a'); ball(pouch, '#a87c48', 0.25, 0, -0.1, 0, 1, 0.35, 1); const lip = add(pouch, new THREE.TorusGeometry(0.36, 0.035, 6, 20), '#7c5530', 0, 0.11, 0); lip.rotation.x = PI / 2;
  /** a plug: a square stopper, wider at its head, with a knob */
  const plug = (p) => { const g = grp(p), s = hole * 0.86; const b = add(g, new THREE.CylinderGeometry(s * 0.68, s * 0.55, 0.24, 4), PLUG); b.rotation.y = PI / 4; bx(g, HOT, s * 0.98, 0.06, s * 0.98, 0, 0.13, 0); rod(g, IRON2, [0, 0.15, 0], [0, 0.23, 0], 0.035); ball(g, HOT, 0.065, 0, 0.25, 0); return g; };
  const spares = [[-0.23, 0.14, 0.02], [0.23, 0.14, 0.02], [-0.08, 0.27, -0.03], [0.08, 0.27, -0.03]].map((p, i) => { const g = plug(pouch); g.position.set(...p); g.rotation.z = [0.3, -0.3, 0.08, -0.08][i]; g.scale.setScalar(0.7); return g; });
  // the finished block, with the plugs that were set in the holes
  const out = free(grp(R)), slab = grp(out); bx(slab, '#d8f0ff', W * 0.94, 0.13, W * 0.94, 0, 0, 0); bx(slab, '#6fb6e8', W * 0.96, 0.05, W * 0.96, 0, -0.05, 0);
  const set = holes.map(([x, y]) => { const g = plug(out); g.position.set(x, 0.02, y - W / 2); return g; });
  const flying = holes.map(() => free(plug(R)));
  const puffs = [...Array(8)].map(() => free(ball(R, '#d8c4b0', 0.16, 0, 0, 0)));
  const LIE = PI / 2, order = [0, 1, 2, 3], at = (i) => 2.5 + i * 0.55;
  return { G, tick(u) {
    const t = u * 9;
    const down = kf(t, [[0, 0], [1.4, 0], [1.75, -0.14], [2.25, 1], [4.95, 1], [5.75, -0.05], [6.0, 0], [9, 0]]);
    const stroll = 1 - env(t, 1.0, 1.4, 5.8, 6.2);
    H.rotation.set(LIE * down, 0, 0.09 * sin(t * TAU * 11 / 9) * stroll * (1 - env(t, 6.2, 6.5, 8.2, 8.6)));
    H.position.y = 0.075 + 0.05 * Math.abs(sin(t * TAU * 11 / 9)) * stroll;
    F.scale.y = 1 - 0.07 * bump(t, 1.4, 1.75) + 0.05 * bump(t, 5.7, 6.1);
    feet.forEach((o, i) => { o.position.y = -0.02 + 0.1 * stroll * max(0, sin(t * TAU * 11 / 9 + i * PI)); });
    const gx = 0.06 * env(t, 6.4, 6.8, 8.2, 8.6);
    eyes.forEach(({ e, q }, i) => { q.position.set(gx, -0.04 * env(t, 6.0, 6.3, 8.2, 8.6), 0.11); e.scale.y = 1 - 0.88 * max(0, 1 - Math.abs(t - 0.7) / 0.1, 1 - Math.abs(t - 6.3) / 0.1); });
    spares.forEach((g, i) => { const k = 1 - S(at(i) - 0.04, at(i) + 0.06, t) * (1 - S(8.2 + i * 0.08, 8.6 + i * 0.08, t)); g.scale.setScalar(max(0.001, 0.7 * k)); g.visible = k > 0.03; });
    G.updateMatrixWorld(true);
    // one at a time out of the sack, high over, into a hole
    flying.forEach((g, i) => { const k = S(at(i), at(i) + 0.45, t), [hx, hy] = holes[order[i]];
      const from = R.worldToLocal(spares[i].getWorldPosition(new THREE.Vector3())), to = new THREE.Vector3(PX + hx, 0.09, hy);
      const p = from.lerp(to, k); p.y += 0.85 * sin(PI * k); g.position.copy(p); g.rotation.x = -TAU * k;
      const show = S(at(i) - 0.04, at(i) + 0.03, t) * (1 - S(4.75, 4.85, t)); g.scale.setScalar(max(0.001, show * (1 + 0.25 * bump(t, at(i) + 0.42, at(i) + 0.62)))); g.visible = show > 0.03; });
    // the block: made under the lying sheet, left on the sand, then slid well away and gone
    const made = S(4.6, 4.8, t), go = S(6.5, 7.4, t), leave = S(8.25, 8.75, t);
    out.position.set(PX + 1.65 * go, 0.08 + 0.12 * bump(t, 6.5, 7.4) + 0.9 * leave, W / 2 + 0.1 * go);
    out.scale.setScalar(max(0.001, (1 - 0.28 * go) * (1 - leave))); slab.scale.y = max(0.001, made); out.visible = made > 0.02 && leave < 0.97;
    set.forEach((g) => { g.scale.setScalar(max(0.001, S(4.72, 4.84, t))); g.visible = t > 4.7; });
    puffs.forEach((o, i) => { const q = min(1, max(0, (t - 2.18) / 0.6)), s = i % 2 ? 1 : -1; o.position.set(PX + s * (0.66 + 0.3 * q), 0.08 + 0.25 * q, 0.2 + Math.floor(i / 2) * 0.35); const k = sin(PI * q) ** 0.6; o.scale.setScalar(max(0.001, k)); o.visible = k > 0.15; });
  } };
}
sketch('stencil-walker-jit', stencil, 1.67, 0.45, 0, 9);

// ---- runtime: the only key ---------------------------------------------------------------------------------------------
function onlyKey() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55;
  const BRASS = '#f2bc3c', DARK = '#9a6a1e', TIN = ['#d9482f', '#3a86c8', '#43a86a'];
  const drum = (i, x, z, face) => { const g = free(grp(R, x, 0, z)); g.scale.setScalar(0.82); const hole = grp(g); hole.rotation.y = face;
    const body = grp(g); rod(body, TIN[i], [0, 0.04, 0], [0, 0.62, 0], 0.25); for (const y of [0.07, 0.6]) rod(body, PALE, [0, y - 0.04, 0], [0, y + 0.04, 0], 0.275); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; bx(body, BRASS, 0.07, 0.3, 0.07, sin(a) * 0.245, 0.33, cos(a) * 0.245); }
    ball(hole, INK, 0.075, 0, 0.42, 0.262, 1, 1, 0.4); bx(hole, INK, 0.05, 0.13, 0.03, 0, 0.34, 0.268);
    const top = grp(g, 0, 0.66, 0); ball(top, TIN[i], 0.16, 0, 0.04, 0, 1, 0.8, 1); ball(top, BRASS, 0.05, 0, 0.19, 0);
    const arms = [-1, 1].map((s) => { const a = grp(g, s * 0.25, 0.52, 0); rod(a, PALE, [0, 0, 0], [s * 0.13, 0.18, 0], 0.035); rod(a, DARK, [s * 0.13, 0.18, 0], [s * 0.02, 0.4, 0], 0.022); ball(a, PALE, 0.06, s * 0.02, 0.41, 0); return a; });
    return { g, body, top, arms }; };
  const D = [drum(0, -1.2, 0, PI / 2), drum(1, 0.55, -1.15, -0.45), drum(2, 1.2, 0, -PI / 2)];
  const K = grp(R, 0, 0, 0.05); K.scale.setScalar(1.32); const bow = [-1, 1].map((s) => { const g = grp(K); ring(g, BRASS, 0.19, 0.062, 0, 0, 0); return g; });
  const hips = bow.map(() => link(K, BRASS, 0.055)); const hub = ball(K, DARK, 0.12, -0.2, 0.46, 0);
  const shank = grp(K, -0.2, 0.46, 0); rod(shank, BRASS, [0, 0, 0], [0.66, 0, 0], 0.07); rod(shank, DARK, [0.16, 0, 0], [0.23, 0, 0], 0.11); bx(shank, BRASS, 0.09, 0.2, 0.08, 0.6, -0.12, 0); bx(shank, BRASS, 0.06, 0.13, 0.08, 0.47, -0.09, 0); ball(shank, BRASS, 0.075, 0.66, 0, 0);
  // yaw of the key: 0 points right, PI/2 points to the back, PI points left
  const AIM = Math.atan2(1.15, 0.55), seq = [PI, AIM, 0];
  return { G, tick(u) {
    const t = u * 8.4, T = 2.8, i = Math.floor(min(2, t / T)), s = t - i * T; // each drum gets 2.8 s: turn, plug in, wind, pull out
    const prev = seq[(i + 2) % 3], want = seq[i];
    const turn = S(0.05, 0.7, s), dither = sin(s * 11) * 0.22 * env(s, 0.55, 0.65, 0.8, 0.95);
    const yaw = L(i === 0 ? 0 - 0 : prev, want, turn) + dither * 0;
    const y = i === 0 ? L(0, PI, turn) : L(prev, want, turn);
    const draw = env(s, 0.7, 0.95, 0.95, 1.1), inn = S(0.98, 1.3, s) * (1 - S(2.3, 2.55, s)), wind = S(1.3, 2.3, s);
    const reach = (i === 1 ? 0.42 : 0.34) * inn - 0.1 * draw;
    const dirx = cos(want), dirz = -sin(want);
    K.position.set(dirx * reach, 0, 0.05 * (1 - inn) + dirz * (reach + (i === 1 ? 0.0 : 0)) );
    K.rotation.y = y + dither;
    shank.rotation.x = TAU * 2 * wind; shank.rotation.z = 0.12 * draw - 0.04 * sin(u * TAU * 6) * (1 - inn) + 0.09 * env(s, 0.2, 0.5, 0.75, 0.95);
    const hy = 0.46 + 0.02 * sin(u * TAU * 9) + 0.05 * bump(s, 2.45, 2.8) - 0.04 * inn; shank.position.y = hy; hub.position.y = hy;
    bow.forEach((g, k) => { const side = k ? 1 : -1; const step = max(bump(s, 0.05 + k * 0.22, 0.42 + k * 0.22), 0) + bump(s, 0.98 + k * 0.1, 1.28 + k * 0.1) * 0.6 + bump(s, 2.3 + k * 0.1, 2.6 + k * 0.1) * 0.6;
      const fy = 0.252 + 0.11 * step; g.position.set(-0.24, fy, side * 0.22); g.rotation.y = 0; place(hips[k], [-0.2, hy, 0], [-0.22, fy + 0.17, side * 0.21]); });
    D.forEach((d, k) => {
      const on = k === i ? S(1.32, 1.5, s) * (1 - S(2.25, 2.4, s)) : 0, keen = k === i ? 0 : env(s, 0.15, 0.35, 0.8, 1.0);
      d.body.rotation.y = TAU * (k === i ? S(1.3, 2.4, s) : 0); d.top.rotation.y = d.body.rotation.y * 2;
      d.g.position.y = 0.36 * on * Math.abs(sin(t * 9)) + 0.015 * keen * Math.abs(sin(t * 23 + k * 2));
      d.arms.forEach((a, j) => { const side = j ? 1 : -1; const beat = sin(t * 17 + j * PI); a.rotation.z = -side * (L(2.3, 0.45 + 0.75 * beat, on) - 0.5 * keen); });
      d.top.scale.setScalar(1 + 0.3 * on); d.top.position.y = 0.66 + 0.16 * on * Math.abs(sin(t * 9 + 1.2)) - 0.05 * (1 - on);
    });
  } };
}
sketch('one-key-runtime', onlyKey, 1.5, 0.64, 0, 8.4);

// ---- runtime: the unopened parcel --------------------------------------------------------------------------------------
function parcel() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.45;
  const PAPERB = '#b9834a', IN = '#6b4326', STRING = '#f4ecd0', BALL = '#58e0d0', ROD = '#dfe6ee';
  const P = grp(R, -0.15, 0, 0), B = grp(P), W = 0.92, H = 0.62, D = 0.66;
  for (const [x, z, w, d] of [[0, D / 2, W, 0.05], [0, -D / 2, W, 0.05], [W / 2, 0, 0.05, D], [-W / 2, 0, 0.05, D]]) bx(B, PAPERB, w, H, d, x, H / 2, z);
  bx(B, IN, W, 0.05, D, 0, 0.05, 0);
  const flaps = [-1, 1].map((s) => { const g = grp(B, s * W / 2, H, 0); bx(g, '#d29c5e', W / 2, 0.05, D + 0.04, -s * W / 4, 0, 0); const str = grp(g); bx(str, STRING, W / 2, 0.035, 0.09, -s * W / 4, 0.035, 0); return { g, s }; });
  const bands = [D / 2 + 0.035, -D / 2 - 0.035].map((z) => bx(B, STRING, 0.09, H, 0.025, 0, H / 2, z)); const sides = [-1, 1].map((s) => bx(B, STRING, 0.025, H, 0.09, s * (W / 2 + 0.035), H / 2, 0));
  const bow = free(grp(B, 0, H + 0.05, 0)); const loops = [-1, 1].map((s) => { const g = grp(bow); tube(g, STRING, [[0, 0, 0], [s * 0.1, 0.22, 0], [s * 0.28, 0.33, 0], [s * 0.34, 0.2, 0], [s * 0.19, 0.1, 0], [0, 0.02, 0]], 0.033); ball(g, STRING, 0.055, s * 0.29, 0.32, 0); return g; }); ball(bow, STRING, 0.08, 0, 0.02, 0);
  const feet = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => ball(P, IN, 0.12, x * 0.42, 0.065, z * 0.3, 1.25, 0.7, 1));
  const gears = grp(B, 0, 0.45, 0); free(gears); const whirl = [0, 1].map((k) => { const g = grp(gears, k ? 0.18 : -0.18, k ? 0.04 : 0, 0.02); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; rod(g, ROD, [0, 0, 0], [cos(a) * 0.19, sin(a) * 0.19, 0], 0.028); ball(g, ROD, 0.045, cos(a) * 0.19, sin(a) * 0.19, 0); } return g; });
  const orb = free(grp(R)); ball(orb, BALL, 0.19, 0, 0, 0); ball(orb, '#eafffb', 0.055, -0.06, 0.08, 0.14);
  const holder = link(R, ROD, 0.035);
  const lamp = free(grp(R)); rod(lamp, '#4b5578', [1.15, 0, -0.2], [1.15, 1.6, -0.2], 0.04); bx(lamp, '#4b5578', 0.34, 0.06, 0.34, 1.15, 0.03, -0.2); rod(lamp, '#4b5578', [1.15, 1.6, -0.2], [0.78, 1.72, -0.1], 0.035);
  const head = grp(lamp, 0.78, 1.72, -0.1); rod(head, '#c8432f', [0, 0.06, 0], [0, -0.22, 0], 0.07, 0.22); const bulb = ball(head, '#fff6b0', 0.11, 0, -0.22, 0);
  const rays = grp(head, 0, -0.3, 0); for (const x of [-0.16, 0, 0.16]) rod(rays, '#fff09a', [x * 0.6, 0, 0], [x * 1.9, -0.38, 0], 0.028, 0.012);
  return { G, tick(u) {
    const t = u * 9;
    const first = env(t, 1.9, 2.3, 5.4, 5.8), again = env(t, 6.4, 6.7, 7.5, 7.9), lit = first + again;
    const perk = env(t, 0.9, 1.2, 1.7, 2.0), shy = env(t, 2.2, 2.4, 2.6, 2.8);
    const openK = S(2.55, 2.95, t) * (1 - S(8.15, 8.65, t)), work = env(t, 2.9, 3.2, 4.0, 4.3);
    const rise = over(t, 4.2, 4.8) * (1 - S(5.4, 5.9, t)), rise2 = over(t, 6.6, 6.95) * (1 - S(7.6, 8.1, t));
    const up = rise + rise2;
    // shuffling on its corners before anyone asks
    const shuf = env(t, 0.05, 0.25, 0.8, 1.0) + env(t, 1.8, 1.9, 2.1, 2.25);
    const creep = env(t, 0.1, 0.9, 1.2, 1.5), flee = env(t, 1.8, 2.15, 8.3, 8.9);
    P.position.x = -0.15 + 0.2 * creep - 0.12 * flee * (1 - openK) - 0.1 * shy;
    feet.forEach((o, i) => o.position.y = 0.065 + 0.12 * shuf * max(0, sin(t * TAU * 2.4 + (i % 3 ? PI : 0))));
    B.position.y = 0.05 + 0.02 * sin(u * TAU * 7) + 0.025 * work * Math.abs(sin(t * 19)) + 0.06 * bump(t, 2.55, 2.85);
    B.rotation.z = 0.08 * sin(t * TAU * 2.4) * shuf + 0.05 * sin(t * 27) * work + 0.14 * shy - 0.2 * env(t, 0.9, 1.15, 1.6, 1.85); B.scale.set(1 + 0.05 * work * sin(t * 23), 1 - 0.14 * shy + 0.08 * bump(t, 4.2, 4.6), 1);
    flaps.forEach(({ g, s }) => g.rotation.z = -s * 2.25 * openK);
    const str = 1 - openK; bands.forEach((o) => { o.scale.y = max(0.001, str); o.position.y = H / 2 * str; }); sides.forEach((o) => { o.scale.y = max(0.001, str); o.position.y = H / 2 * str; });
    bow.scale.setScalar(max(0.001, 1 - openK)); bow.position.y = H + 0.05 + 0.5 * openK; bow.rotation.y = 0.5 * perk + 3 * openK;
    loops.forEach((g, i) => { const s = i ? 1 : -1; g.rotation.z = -s * 0.5 * perk + 0.12 * sin(u * TAU * 7 + i * 2) + s * 0.6 * shy; });
    gears.scale.setScalar(max(0.001, work)); gears.position.y = 0.4 + 0.42 * work; whirl.forEach((g, k) => g.rotation.z = (k ? -1 : 1) * t * 9);
    const ox = P.position.x, oy = L(0.3, 1.14, up) + 0.015 * sin(t * 6) * up; orb.position.set(ox, oy, 0); orb.scale.setScalar(max(0.001, min(1, max(S(4.15, 4.35, t) * (1 - S(5.75, 5.95, t)), S(6.6, 6.75, t) * (1 - S(7.95, 8.15, t))))));
    holder.visible = true; place(holder, [ox, 0.1 + B.position.y, 0], [ox, max(0.12, min(oy - 0.14, 0.12 + up * 1.0)), 0]);
    head.rotation.z = L(0.55, -0.62, min(1, lit)); head.scale.setScalar(1 + 0.12 * min(1, lit));
    bulb.scale.setScalar(0.7 + 0.6 * min(1, lit)); rays.scale.setScalar(max(0.001, min(1, lit)));
  } };
}
sketch('lazy-parcel-runtime', parcel, 1.14, 0.88, 0, 9);

// ---- runtime: the ladder that asks itself ------------------------------------------------------------------------------
function ladder() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.32;
  const WOOD = ['#e2a358', '#f0bd6c', '#d98a4a', '#f5cf82'], DARK = '#6a3f28', BEAM = '#7a3b35';
  const roof = free(grp(R)); bx(roof, BEAM, 1.9, 0.2, 0.36, 0, 2.45, 0); for (const x of [-0.6, 0.6]) bx(roof, DARK, 0.1, 0.12, 0.38, x, 2.45, 0.01);
  const H = 0.72, SC = [1, 0.84, 0.71, 0.6];
  const make = (i) => { const g = free(grp(R)), k = grp(g); k.scale.setScalar(SC[i]);
    for (const s of [-1, 1]) { rod(k, WOOD[i], [s * 0.45, 0.02, 0], [s * 0.3, H, 0], 0.078); ball(k, DARK, 0.11, s * 0.46, 0.04, 0.03, 1.3, 0.7, 1.2); }
    for (const y of [0.22, 0.45]) rod(k, DARK, [-0.42 + y * 0.2, y, 0], [0.42 - y * 0.2, y, 0], 0.052);
    const jaw = grp(k, -0.31, H, 0); rod(jaw, '#c8432f', [0, 0, 0], [0.62, 0, 0], 0.095); ball(jaw, '#c8432f', 0.12, 0, 0, 0); for (const x of [0.2, 0.37, 0.52]) rod(jaw, PALE, [x, -0.02, 0.02], [x, -0.13, 0.02], 0.03, 0.004);
    return { g, k, jaw }; };
  const C = [0, 1, 2, 3].map(make);
  const base = [0]; for (let i = 0; i < 3; i++) base.push(base[i] + H * SC[i] + 0.02);
  const born = [0, 2.0, 3.1, 4.0];
  return { G, tick(u) {
    const t = u * 8;
    const bonk = bump(t, 4.55, 4.85), sway = env(t, 4.7, 5.2, 5.7, 5.9) * sin((t - 4.7) * 6.5) * (0.6 + 0.4 * S(4.7, 5.6, t)), fall = S(5.75, 6.55, t);
    const look = env(t, 0.5, 0.9, 1.5, 1.8), rock = env(t, 0, 0.3, 1.2, 1.5) * sin(t * 6.3) + env(t, 6.9, 7.3, 7.7, 8) * sin((t - 6.9) * 6.3 * 1.0);
    const tilt = 0.14 * sway;
    C.forEach(({ g, k, jaw }, i) => {
      let x = 0, y = base[i], rz = 0, sc = 1;
      for (let j = 0; j < i; j++) y -= 0;
      // the lean of the whole stack
      x = -y * sin(tilt); y = y * cos(tilt); rz = tilt;
      if (i) {
        const up = over(t, born[i], born[i] + 0.6), shown = S(born[i], born[i] + 0.25, t);
        const py = base[i - 1];
        x = L(-py * sin(tilt), x, up); y = L(py * cos(tilt) + 0.2 * SC[i - 1], y, up); sc = shown * L(0.4, 1, min(1, up));
        const f = S(5.75 + (3 - i) * 0.08, 6.5 + (3 - i) * 0.08, t), side = i % 2 ? 1 : -1;
        x += side * (0.45 + 0.18 * i) * f; y = L(y, 0.3, f * f) + 0.25 * sin(PI * f); rz += -side * 1.55 * f;
        sc *= 1 - S(6.75, 7.1, t);
      } else { x = 0.012 * sin(u * TAU * 8); y = 0.02 * Math.abs(rock); rz = tilt * 0.6 + 0.07 * rock; }
      g.position.set(x, y, i * 0.012); g.rotation.z = rz; g.scale.setScalar(max(0.001, sc));
      k.scale.set(SC[i], SC[i] * (1 - 0.12 * bump(t, born[i] + 0.5, born[i] + 0.8) * (i ? 1 : 0) - 0.14 * bonk - 0.1 * bump(t, 6.5, 6.9) * (i ? 0 : 1) - 0.1 * bump(t, 1.55, 1.95) * (i ? 0 : 1)), SC[i]);
      // the top rung lifts: to look, to let the next one out, and it chatters as the pile comes down
      const open = i < 3 ? env(t, born[i + 1] - 0.35, born[i + 1], born[i + 1] + 0.45, born[i + 1] + 0.7) : 0;
      const shut = i < 3 ? 1 : 0;
      jaw.rotation.z = 1.5 * open + 0.55 * (i === 0 ? look : 0) + 0.06 * sin(u * TAU * 5 + i) * shut + 0.5 * Math.abs(sin(t * 17)) * env(t, 4.8, 5.0, 5.6, 5.8) * (i === 3 ? 1 : 0.2) + 0.7 * bump(t, 6.6, 7.0) * (i ? 0 : 1);
    });
  } };
}
sketch('self-ladder-runtime', ladder, 1.54, 1.17, 0, 8);

// Agent 1, round 2: ten forms. One thing is kept constant per creature (a face), bodies change per layer.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI;
// ---- shared parts --------------------------------------------------------------------------------------------------
const eye = (p, x, y, z, r, look = 0.3) => { ball(p, PALE, r, x, y, z); const s = Math.sign(z) || 1; ball(p, INK, r * 0.62, x + r * look, y, z + s * r * 0.55); };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 8), c, x, y, z);
const pulse = (a, b, u, e = 0.03) => S(a - e, a, u) * (1 - S(b, b + e, u));
const show = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(max(k, 1e-3)); };
// the possum face: white face, black eye patches, black round ears, pink pointed nose
function possumHead(p, x, y, z, k = 1) {
  const H = grp(p, x, y, z); H.scale.setScalar(k);
  ball(H, '#f4f1ea', 0.26, 0, 0, 0, 1.05, 0.95, 1); const sn = cone(H, '#f4f1ea', 0.17, 0.36, 0.33, -0.06, 0); sn.rotation.z = -PI / 2; ball(H, '#f08ca8', 0.065, 0.51, -0.06, 0);
  for (const s of [-1, 1]) { ball(H, '#24212c', 0.12, -0.08, 0.24, s * 0.19, 0.6, 1, 1); ball(H, '#f08ca8', 0.06, -0.04, 0.24, s * 0.2, 0.6, 1, 1); ball(H, '#3a3544', 0.1, 0.17, 0.06, s * 0.18, 1.2, 0.85, 0.7); }
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.22, 0.07, s * 0.23); eye(e, 0, 0, s * 0.015, 0.065); return e; });
  return { H, eyes };
}
const pinkTail = (p, pts) => tube(p, '#f08ca8', pts, 0.055);
// the dog face: golden head, floppy brown ears, one brown patch over the right eye, black nose
function dogHead(p, x, y, z, k = 1) {
  const H = grp(p, x, y, z); H.scale.setScalar(k); const gold = '#e8a84a', brown = '#8a4b26';
  ball(H, gold, 0.25, 0, 0, 0); ball(H, '#f6d9a0', 0.15, 0.22, -0.07, 0, 1.35, 0.85, 1); ball(H, INK, 0.065, 0.42, -0.02, 0); ball(H, brown, 0.13, 0.13, 0.07, 0.15, 1, 1.1, 0.75);
  for (const s of [-1, 1]) eye(H, 0.19, 0.09, s * 0.2, 0.07);
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.07, 0.17, s * 0.2); ball(e, brown, 0.13, -0.02, -0.17, s * 0.06, 0.85, 1.7, 0.45); return e; });
  const tongue = ball(H, '#f0607a', 0.07, 0.27, -0.2, 0, 1.1, 0.45, 0.8);
  return { H, ears, tongue };
}
// a dog: body shape differs per layer, the head is the same
function dog({ len = 0.62, girth = 0.25, leg = 0.34, head = 1, fur = '#e8a84a', fluff = true, waist = false }) {
  const D = new THREE.Group(), B = grp(D, 0, leg + girth * 0.6, 0);
  if (waist) { ball(B, fur, girth * 1.25, len * 0.28, 0.02, 0, 1.1, 1.05, 0.85); ball(B, fur, girth * 0.6, -len * 0.08, 0.06, 0, 2.4, 0.8, 0.8); ball(B, fur, girth * 0.85, -len * 0.45, 0.05, 0, 1, 1, 0.85); }
  else ball(B, fur, girth, 0, 0, 0, len / girth / 1.55, 1, 0.92);
  const neck = [len * 0.42, girth * 0.5, 0], hx = len * 0.55 + (waist ? 0.08 : 0), hy = girth + (waist ? 0.24 : 0.14);
  rod(B, fur, neck, [hx, hy, 0], girth * 0.55, girth * 0.42);
  const h = dogHead(B, hx + 0.03, hy + 0.06, 0, head);
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const g = grp(D, f * len * 0.34, leg + girth * 0.35, s * girth * 0.6); rod(g, fur, [0, 0.02, 0], [0.02, -leg - girth * 0.3, 0], waist ? 0.065 : 0.09, waist ? 0.04 : 0.07); ball(g, '#f6d9a0', 0.08, 0.06, -leg - girth * 0.3, 0, 1.3, 0.75, 1); return { g, ph: f * s > 0 ? 0 : PI }; });
  const tail = grp(B, -len * 0.55, girth * 0.3, 0); if (fluff) tube(tail, fur, [[0, 0, 0], [-0.2, 0.1, 0], [-0.3, 0.34, 0]], 0.08), ball(tail, '#f6d9a0', 0.1, -0.31, 0.36, 0); else tube(tail, fur, [[0, 0, 0], [-0.24, -0.06, 0], [-0.36, 0.18, 0]], 0.035);
  return { D, B, h, legs, tail, run(p, amp = 0.7) { legs.forEach((l) => { l.g.rotation.z = amp * sin(p + l.ph); }); } };
}
// the hoop snake's head (all three snakes share it): big jaw, big amber-rimmed eyes standing up on both sides, red forked tongue
function snakeHead(p, col) {
  const H = grp(p); ball(H, col, 0.19, 0.04, 0, 0, 1.4, 0.9, 1.05); ball(H, '#f7e27a', 0.12, 0.08, -0.08, 0, 1.6, 0.6, 1.1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.13, s * 0.13); ball(e, '#ffb02e', 0.095, 0, 0, 0); ball(e, PALE, 0.07, 0.015, 0.005, s * 0.045); ball(e, INK, 0.043, 0.035, 0.005, s * 0.095); return e; });
  const tg = grp(H, 0.28, -0.03, 0); for (const s of [-1, 1]) rod(tg, '#e8415e', [0, 0, 0], [0.15, 0, s * 0.06], 0.018);
  return { H, eyes, tg };
}
const chain = (p, n, c1, c2, r) => Array.from({ length: n }, (_, i) => ball(p, floor(i / 3) % 2 ? c2 : c1, r * (i > n - 9 ? 0.45 + 0.55 * (n - 1 - i) / 8 : 1), 0, 0, 0));

// ---- 1. hop mayfly -------------------------------------------------------------------------------------------------
function mayfly() {
  const G = new THREE.Group(), F = grp(G), body = '#e8b83c', dk = '#7a5418';
  const fly = grp(F); ball(fly, body, 0.2, 0, 0, 0, 1.25, 1, 1); ball(fly, body, 0.17, 0.3, 0.05, 0); for (const s of [-1, 1]) eye(fly, 0.38, 0.11, s * 0.13, 0.095);
  for (const s of [-1, 1]) for (const x of [-0.08, 0.14]) tube(fly, dk, [[x, -0.1, s * 0.08], [x + 0.08, -0.25, s * 0.16], [x + 0.16, -0.36, s * 0.14]], 0.022);
  const shape = new THREE.Shape(); shape.moveTo(0.1, 0); shape.quadraticCurveTo(0.22, 0.6, -0.14, 0.8); shape.quadraticCurveTo(-0.42, 0.55, -0.2, 0); shape.lineTo(0.1, 0);
  const wings = [-1, 1].map((s) => { const w = grp(fly, 0.03, 0.14, s * 0.07); add(w, new THREE.ShapeGeometry(shape), '#bfe8f4'); for (const e of [[-0.14, 0.76], [-0.3, 0.45], [0.06, 0.45]]) rod(w, '#4a93b8', [0, 0.02, s * 0.006], [e[0], e[1], s * 0.006], 0.012); return { w, s }; });
  const beads = Array.from({ length: 4 }, (_, i) => ball(F, i % 2 ? '#e0508c' : '#ff7a3c', 0.135 - i * 0.012, 0, 0, 0));
  const fil = grp(F); for (const s of [-1, 1]) tube(fil, dk, [[0, 0, 0], [-0.28, 0.08, s * 0.09], [-0.54, 0.24, s * 0.18]], 0.018);
  const fallen = ball(G, '#e0508c', 0.11, 0, 0, 0);
  const mast = () => { const g = grp(G); rod(g, '#8d97b8', [0, 0, 0], [0, 0.36, 0], 0.045, 0.03); bx(g, '#59648c', 0.3, 0.07, 0.3, 0, 0.035, 0); const lamp = ball(g, '#57d6a0', 0.12, 0, 0.42, 0); const hoop = add(g, new THREE.TorusGeometry(0.18, 0.028, 6, 20), '#57d6a0', 0, 0.42, 0); hoop.rotation.y = 0.7; return { g, lamp }; };
  const masts = [mast(), mast()];
  const bpos = (i) => [-0.29 - i * 0.2, 0.01 + 0.028 * i * i];
  return { G, tick(u) {
    const k = min(3, floor(u / 0.2)), t = (u - k * 0.2) / 0.2; // four hops: a mast slides under, one bead drops
    const left = u < 0.8 ? 4 - (k + (t > 0.55 ? 1 : 0)) : 0;
    const gone = S(0.8, 0.88, u) * (1 - S(0.9, 0.92, u)), rise = u > 0.9 ? S(0.9, 1, u) : 1;
    const y = 1.02 + 0.12 * sin(u * TAU * 5) + (u < 0.8 ? 0.2 * pulse(0.55, 0.62, t, 0.08) : 0) - 1.0 * (1 - rise) - 0.1 * S(0.8, 0.88, u) * (u < 0.9 ? 1 : 0);
    F.position.set(0.1, y, 0); show(F, u < 0.9 ? 1 - gone : 0.2 + 0.8 * rise);
    const n = u < 0.9 ? left : 4; beads.forEach((b, i) => { const [x, yy] = bpos(i); b.position.set(x, yy + 0.04 * sin(u * TAU * 5 - i * 0.8), 0); b.visible = i < n; });
    const [tx, ty] = bpos(n - 0.6); fil.position.set(tx, ty, 0);
    wings.forEach(({ w, s }) => { w.rotation.x = s * (0.3 + 0.55 * sin(u * TAU * 8)); });
    const f = S(0.55, 0.95, t), [dx, dy] = bpos(3 - k); fallen.visible = u < 0.8 && t > 0.55 && t < 0.97; fallen.position.set(0.1 + dx - 0.25 * f, max(0.1, y + dy - 1.3 * f * f), 0.05);
    masts.forEach((q, j) => { const p = ((u * 5 + j * 0.5) % 1), x = 1.15 - 2.4 * ((p + 0.0) % 1); q.g.position.set(x, 0, 0); show(q.g, S(0, 0.14, p) * (1 - S(0.86, 1, p))); });
  } };
}
// ---- 2. masquerade possum ------------------------------------------------------------------------------------------
function possumNat() {
  const G = new THREE.Group(), M = grp(G, -0.35, 0, 0), grey = '#8e8a9c';
  ball(M, grey, 0.36, 0, 0.44, 0, 1.35, 0.95, 0.95); for (const s of [-1, 1]) for (const x of [-0.25, 0.25]) { rod(M, grey, [x, 0.35, s * 0.22], [x + 0.03, 0.05, s * 0.25], 0.085, 0.055); ball(M, '#f08ca8', 0.065, x + 0.07, 0.05, s * 0.25, 1.4, 0.7, 1); }
  pinkTail(M, [[-0.44, 0.42, 0], [-0.75, 0.3, 0.1], [-0.82, 0.62, 0.15], [-0.62, 0.66, 0.15]]);
  const h = possumHead(M, 0.66, 0.46, 0, 1.12);
  const mask = grp(h.H); h.eyes.forEach((e, i) => { e.position.z = (i ? 1 : -1) * 0.27; e.scale.setScalar(1.15); }); for (const s of [-1, 1]) { ball(mask, '#7b3fd0', 0.16, 0.19, 0.08, s * 0.21, 1.1, 0.9, 0.55); for (const [k, c] of ['#2fd0b0', '#f2c13c', '#ff5f9e'].entries()) { const f = ball(mask, c, 0.05, 0.14 - k * 0.11, 0.3 + 0.03 * k, s * 0.27, 0.7, 2.6, 0.6); f.rotation.z = 0.3 + k * 0.4; } tube(mask, '#7b3fd0', [[0.2, 0.1, s * 0.28], [0.02, 0.12, s * 0.29], [-0.2, 0.05, s * 0.18]], 0.025); } rod(mask, '#7b3fd0', [0.33, 0.1, -0.2], [0.33, 0.1, 0.2], 0.045);
  const joey = (col) => { const j = new THREE.Group(); ball(j, grey, 0.13, 0, 0.13, 0, 1.1, 1, 1); const jh = possumHead(j, 0.1, 0.3, 0, 0.55); ball(j, col, 0.1, 0.05, 0.2, 0, 1.35, 0.45, 1.35); pinkTail(j, [[-0.1, 0.1, 0], [-0.24, 0.12, 0], [-0.24, 0.27, 0]]); return j; };
  const cols = ['#e8574a', '#2fb6e8', '#6cc85a'], seat = [[-0.12, 0.77], [-0.47, 0.67], [0.23, 0.77]];
  const J = cols.map((c, i) => { const j = joey(c); G.add(j); return j; });
  const parcel = grp(G); bx(parcel, '#d9a860', 0.26, 0.22, 0.24, 0, 0, 0); bx(parcel, '#2fb6e8', 0.27, 0.23, 0.07, 0, 0, 0); bx(parcel, '#2fb6e8', 0.07, 0.23, 0.25, 0, 0, 0);
  return { G, tick(u) {
    J.forEach((j, i) => { const [x, y] = seat[i]; j.position.set(M.position.x + x, y + 0.012 * sin(u * TAU * 3 + i * 2), 0); j.rotation.y = 0; j.visible = true; j.scale.setScalar(1); });
    // the blue joey goes out (0.06-0.36); a blue parcel comes in (0.42-0.58); she hands it back over her head; the blue joey is back
    const j = J[1], [x0, y0] = seat[1], sx = M.position.x + x0;
    if (u > 0.06 && u < 0.62) { const a = S(0.06, 0.2, u), w = S(0.2, 0.36, u); const x = sx + (1.0 - sx) * a + 0.45 * w, y = y0 * (1 - a) + sin(PI * a) * 0.95 + 0.1 * Math.abs(sin(u * TAU * 8)) * (w > 0 ? 1 : 0); j.position.set(x, y, 0.35 * a); show(j, 1 - S(0.3, 0.37, u)); }
    else if (u >= 0.62) { show(j, S(0.62, 0.68, u)); }
    const inK = S(0.4, 0.55, u), over = S(0.62, 0.8, u), nose = [M.position.x + 1.33, 0.44];
    parcel.position.set(1.3 + (nose[0] - 1.3) * inK, 0.11 + (nose[1] - 0.11) * S(0.48, 0.56, u), 0.0);
    if (over > 0) parcel.position.set(nose[0] + (sx + 0.05 - nose[0]) * over, nose[1] + 0.45 * sin(PI * over) + (1.12 - nose[1]) * over, 0.02);
    show(parcel, pulse(0.42, 0.9, u)); parcel.rotation.z = over * TAU;
    const nod = S(0.52, 0.6, u) * (1 - S(0.64, 0.74, u)); h.H.rotation.z = 0.55 * nod + 0.06 * sin(u * TAU * 2); mask.position.y = 0;
  } };
}
// ---- 3. zombie possum ----------------------------------------------------------------------------------------------
function possumZombie() {
  const G = new THREE.Group(), Z = grp(G, 0.3, 0, 0), grey = '#8e8a9c';
  const B = grp(Z); ball(B, grey, 0.32, 0, 0.25, 0, 1.4, 0.75, 1); ball(B, '#d9d4e0', 0.25, 0, 0.36, 0, 1.35, 0.55, 0.95);
  const paws = []; for (const s of [-1, 1]) for (const x of [-0.22, 0.2]) { const g = grp(B, x, 0.42, s * 0.19); rod(g, grey, [0, 0, 0], [x > 0 ? 0.04 : -0.04, 0.38, s * 0.04], 0.07, 0.045); ball(g, '#f08ca8', 0.075, x > 0 ? 0.04 : -0.04, 0.4, s * 0.04, 1, 0.8, 1); paws.push(g); }
  pinkTail(B, [[-0.42, 0.18, 0], [-0.75, 0.07, 0.14], [-0.95, 0.07, -0.05]]);
  const h = possumHead(B, 0.54, 0.3, 0.04, 1.05); h.H.rotation.set(-0.25, -0.5, 0.3);
  const lid = rod(h.H, INK, [0.19, 0.075, -0.29], [0.32, 0.055, -0.27], 0.02); const lid2 = rod(h.H, INK, [0.17, 0.075, 0.3], [0.32, 0.06, 0.29], 0.022);
  const tongue = ball(h.H, '#f0607a', 0.06, 0.36, -0.2, 0.06, 0.8, 1.5, 0.7);
  const tag = grp(G); bx(tag, '#ffe9a8', 0.26, 0.36, 0.05, 0, -0.18, 0); for (const y of [-0.1, -0.19, -0.28]) bx(tag, '#7a5418', 0.17, 0.035, 0.07, 0, y, 0); rod(tag, '#e8415e', [0, 0, 0], [0, 0.07, 0], 0.014);
  const P = grp(G); ball(P, grey, 0.22, 0, 0.55, 0, 0.95, 1.35, 0.95); for (const s of [-1, 1]) { rod(P, grey, [0, 0.4, s * 0.1], [0.03, 0.04, s * 0.12], 0.08, 0.055); ball(P, '#f08ca8', 0.06, 0.08, 0.04, s * 0.12, 1.5, 0.7, 1); rod(P, grey, [0.05, 0.65, s * 0.2], [0.3, 0.55, s * 0.14], 0.055, 0.04); }
  const ph = possumHead(P, 0.04, 1.02, 0, 0.95); ph.H.rotation.y = -0.45; rod(P, '#e8415e', [0.2, 0.74, 0], [0.22, 0.45, 0.03], 0.05, 0.015); pinkTail(P, [[-0.15, 0.35, 0], [-0.4, 0.15, 0], [-0.4, 0.4, 0]]);
  const poof = grp(G); const puffs = Array.from({ length: 9 }, (_, i) => ball(poof, i % 2 ? '#d9d4e0' : '#b4aec6', 0.16, 0, 0, 0));
  return { G, tick(u) {
    const peek = pulse(0.14, 0.24, u) + pulse(0.33, 0.38, u), up = S(0.6, 0.68, u), gone = S(0.74, 0.79, u), back = S(0.92, 1, u);
    lid2.visible = peek < 0.5 && up < 0.5; lid.visible = up < 0.5; h.eyes[1].visible = !lid2.visible; h.eyes[0].visible = !lid.visible; h.eyes[1].scale.setScalar(peek > 0.5 ? 1.5 : 1); tongue.visible = up < 0.5;
    paws.forEach((p, i) => { p.rotation.z = 0.07 * sin(u * TAU * 9 + i * 2) * peek; });
    Z.position.y = 0.65 * sin(PI * up * 0.5) + (u < 0.08 ? 0 : 0); B.rotation.x = -up * 0.25; B.rotation.z = 0.25 * up;
    show(B, u < 0.9 ? 1 - gone : back);
    const come = S(0.36, 0.54, u), leave = S(0.78, 0.92, u); P.position.set(-1.25 + 0.55 * come - 0.55 * leave, 0.07 * Math.abs(sin((come + leave) * PI * 4)), 0.1); show(P, S(0.34, 0.42, u) * (1 - S(0.88, 0.93, u)));
    ph.H.rotation.z = -0.25 * pulse(0.55, 0.62, u);
    const take = S(0.56, 0.64, u), at = [-0.02, 0.8 + 0.0, 0.2]; const hand = [P.position.x + 0.34, 0.62, 0.3];
    tag.position.set(at[0] + (hand[0] - at[0]) * take, at[1] + (hand[1] - at[1]) * take + 0.2 * sin(PI * take), at[2] + (hand[2] - at[2]) * take); tag.rotation.z = (1 - take) * 0.25 * sin(u * TAU * 3);
    show(tag, u < 0.9 ? 1 - S(0.88, 0.9, u) : back);
    const pf = S(0.73, 0.86, u); poof.visible = pf > 0.01 && pf < 0.99; puffs.forEach((p, i) => { const a = (i / 9) * TAU; p.position.set(0.35 + cos(a) * 0.65 * pf, 0.75 + sin(a) * 0.55 * pf, 0.12 * sin(a * 2)); p.scale.setScalar(max(0.01, sin(PI * pf))); });
  } };
}
// ---- 4. backoff marmot ---------------------------------------------------------------------------------------------
function marmot() {
  const G = new THREE.Group(), fur = '#b06a34', cream = '#f0cf98';
  bx(G, '#59648c', 2.5, 0.62, 0.85, 0, 0.11, 0); bx(G, '#e9f1fa', 2.54, 0.09, 0.89, 0, 0.44, 0);
  for (const s of [-1, 1]) { ball(G, INK, 0.34, s * 0.68, 0.49, 0, 1, 0.06, 1); const rim = add(G, new THREE.TorusGeometry(0.35, 0.065, 8, 20), '#8a6a50', s * 0.68, 0.49, 0); rim.rotation.x = PI / 2; }
  const mk = (band) => { const R = grp(G), L = grp(R); R.scale.setScalar(1.15); ball(L, fur, 0.25, 0, 0.24, 0, 0.95, 1.45, 0.95); ball(L, cream, 0.18, 0.09, 0.22, 0, 0.9, 1.4, 1); ball(L, band, 0.2, 0.01, 0.5, 0, 1.1, 0.3, 1.1);
    const H = grp(L, 0.05, 0.72, 0); ball(H, fur, 0.23, 0, 0, 0, 1.05, 0.95, 1.05); ball(H, cream, 0.14, 0.16, -0.06, 0, 1, 0.8, 1.2); ball(H, '#3a2418', 0.06, 0.3, -0.01, 0); bx(H, '#ffffff', 0.04, 0.1, 0.1, 0.26, -0.16, 0);
    for (const s of [-1, 1]) { ball(H, '#7a4522', 0.08, -0.05, 0.19, s * 0.17); eye(H, 0.16, 0.07, s * 0.17, 0.065); rod(L, fur, [0.1, 0.34, s * 0.19], [0.29, 0.28, s * 0.11], 0.065, 0.045); }
    return { R, L }; };
  const A = mk('#e8415e'), B = mk('#2fb6e8');
  const star = grp(G, 0, 1.35, 0.1); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, g = grp(star); g.rotation.z = a; cone(g, '#ffe14a', 0.06, 0.26, 0, 0.24, 0).rotation.z = 0; } ball(star, '#ffffff', 0.09, 0, 0, 0);
  const waits = [[0.11, 0.17, 1], [0.27, 0.42, 2], [0.52, 0.68, 4]].map(([a, b, k]) => ({ a, b, dots: Array.from({ length: k }, (_, i) => ball(G, '#ffe14a', 0.085, (i - (k - 1) / 2) * 0.24, 1.05, 0.1)) }));
  // bonks at 0.07, 0.23, 0.48: the wait underground doubles. Then red gets through alone at 0.74, blue after.
  const up = (u, a, b) => S(a, a + 0.035, u) * (1 - S(b, b + 0.035, u));
  return { G, tick(u) {
    const a = max(up(u, 0.02, 0.09), up(u, 0.18, 0.25), up(u, 0.43, 0.5), up(u, 0.68, 0.83));
    const b = max(up(u, 0.02, 0.09), up(u, 0.18, 0.25), up(u, 0.43, 0.5), up(u, 0.88, 0.95));
    const bonk = [0.075, 0.235, 0.485].reduce((v, t) => max(v, pulse(t - 0.008, t + 0.012, u, 0.02)), 0);
    [[A, a, -1], [B, b, 1]].forEach(([q, p, s]) => { q.R.position.set(s * 0.68, 0.46 - 0.72 * (1 - p), 0); q.R.visible = p > 0.04; q.R.rotation.y = s < 0 ? -0.55 : PI + 0.55; const lean = S(0.0, 0.5, p) * (pulse(0.055, 0.09, u) + pulse(0.215, 0.25, u) + pulse(0.465, 0.5, u)); q.L.rotation.z = -0.55 * min(1, lean) + 0.12 * (bonk); });
    const proud = up(u, 0.73, 0.81); A.L.scale.set(1, 1 + 0.12 * proud * Math.abs(sin(u * TAU * 12)), 1);
    waits.forEach((w) => w.dots.forEach((d, i) => { d.visible = u > w.a && u < w.b + 0.01 && u > w.a + (w.b - w.a) * (i / w.dots.length) * 0.8; }));
    show(star, bonk * 1.0); star.rotation.z = u * TAU * 3;
  } };
}
// ---- 5. prefetch retriever -----------------------------------------------------------------------------------------
const page = (p) => { const g = grp(p); bx(g, '#f6f6ff', 0.46, 0.56, 0.05, 0, 0, 0); bx(g, '#3f6fd8', 0.46, 0.13, 0.07, 0, 0.22, 0); ball(g, '#ffd24a', 0.035, -0.15, 0.22, 0.04); bx(g, '#59c08a', 0.34, 0.14, 0.07, 0, 0.03, 0); for (const y of [-0.11, -0.19]) bx(g, '#8d97b8', 0.34, 0.035, 0.07, 0, y, 0); return g; };
function retriever() {
  const G = new THREE.Group(), d = dog({ len: 0.72, girth: 0.28, leg: 0.3 }); G.add(d.D);
  const stand = grp(G, 1.22, 0, -0.1); rod(stand, '#59648c', [0, 0, 0], [0, 0.36, 0], 0.035); bx(stand, '#59648c', 0.3, 0.05, 0.3, 0, 0.03, 0);
  const pg = page(G);
  return { G, tick(u) {
    const out = S(0.04, 0.26, u), turn = S(0.28, 0.34, u), back = S(0.36, 0.6, u), face = S(0.6, 0.66, u), sit = S(0.66, 0.72, u) * (1 - S(0.95, 1, u));
    const x = -0.65 + 1.2 * out - 1.05 * back + 0.0 + (-0.15 - -0.65 - 0.15) * S(0.95, 1, u) * 0 - 0.15 * S(0.96, 1, u) * 1, running = (out > 0 && out < 1) || (back > 0 && back < 1);
    const xx = u < 0.95 ? x : -0.65 + (1 - S(0.95, 1, u)) * 0.0 + 0;
    d.D.position.set(u < 0.95 ? -0.65 + 1.2 * out - 1.05 * back : -0.5 - 0.15 * S(0.95, 1, u), running ? 0.14 * Math.abs(sin(u * TAU * 9)) : 0, 0.05);
    d.D.rotation.y = PI * turn * (1 - face); d.run(u * TAU * 9, running ? 0.75 : 0);
    d.B.rotation.z = 0.4 * sit; d.B.position.y = 0.3 + 0.17 - 0.1 * sit; d.legs.slice(2).forEach((l) => { if (sit > 0) l.g.rotation.z = 1.35 * sit; l.g.position.y = 0.4 - 0.16 * sit; });
    d.tail.rotation.x = 0.8 * sin(u * TAU * (sit > 0.5 ? 14 : 5)); d.tail.rotation.z = -0.5 * sit; d.h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * (running ? 0.7 * Math.abs(sin(u * TAU * 9)) : 0.05); });
    const hope = pulse(0.78, 0.92, u); d.h.H.rotation.z = -0.4 * sit + 0.25 * hope * sin(u * TAU * 6) * 0 - 0.0; d.h.H.rotation.x = 0.35 * hope; d.h.tongue.visible = u > 0.62;
    const mouth = new THREE.Vector3(0.45, -0.16, 0); d.D.updateMatrixWorld(true); d.h.H.localToWorld(mouth);
    const drop = S(0.72, 0.8, u);
    if (u < 0.27) { pg.position.set(1.22, 0.66, -0.1); pg.rotation.set(0, -0.2, 0); }
    else if (u < 0.72) { pg.position.set(mouth.x + (turn > 0.5 && face < 0.5 ? -0.08 : 0.08), mouth.y - 0.08, mouth.z + 0.14); pg.rotation.set(0, 0.35, 0.12 * sin(u * TAU * 9)); }
    else { pg.position.set(mouth.x + (0.35 - mouth.x + 0.0) * drop, (mouth.y - 0.08) * (1 - drop) + 0.29 * drop, 0.45); pg.rotation.set(-0.15 * drop, 0.45, 0); }
    show(pg, u < 0.86 ? 1 : u < 0.95 ? 1 - S(0.86, 0.94, u) : S(0.95, 1, u)); if (u >= 0.95) { pg.position.set(1.22, 0.66, -0.1); pg.rotation.set(0, -0.2, 0); }
  } };
}
// ---- 6. eager dog (guesses the throw) ------------------------------------------------------------------------------
function eager() {
  const G = new THREE.Group(), wood = '#6b4a3a', wood2 = '#8a6248';
  const plank = (ax, az, bxx, bz) => { const n = 6, a = Math.atan2(bz - az, bxx - ax), L = Math.hypot(bxx - ax, bz - az); for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, p = bx(G, i % 2 ? wood : wood2, L / n * 0.9, 0.08, 0.55, ax + (bxx - ax) * f, -0.04, az + (bz - az) * f); p.rotation.y = -a; } };
  plank(-1.5, 0, -0.35, 0); plank(-0.45, 0, 1.45, 0.85); plank(-0.45, 0, 1.45, -0.85);
  const d = dog({ len: 0.7, girth: 0.17, leg: 0.5, waist: true, fluff: false, head: 1 }); G.add(d.D); d.D.scale.setScalar(1.18);
  const post = grp(G, -1.35, 0, -0.2); rod(post, '#8d97b8', [0, 0, 0], [0, 0.8, 0], 0.05); ball(post, '#ffd24a', 0.08, 0, 0.82, 0);
  const stick = grp(G); stick.scale.setScalar(1.45); rod(stick, '#c08a50', [-0.24, 0, 0], [0.24, 0, 0], 0.045); rod(stick, '#c08a50', [0.06, 0, 0], [0.16, 0.13, 0], 0.028);
  const prints = Array.from({ length: 10 }, (_, i) => { const f = 0.08 + i * 0.085, g = grp(G, -0.45 + 1.9 * f, 0.02, 0.85 * f + (i % 2 ? 0.12 : -0.12)); ball(g, '#5ef2ff', 0.075, 0, 0, 0, 1.2, 0.2, 1); for (const s of [-1, 0, 1]) ball(g, '#5ef2ff', 0.028, 0.11 - Math.abs(s) * 0.02, 0, s * 0.055, 1, 0.3, 1); return { g, f }; });
  const at = (f) => [-0.45 + 1.6 * f, 0.72 * f];
  const ang = Math.atan2(0.85, 1.9);
  return { G, tick(u) {
    const go = S(0.08, 0.3, u), skid = S(0.3, 0.38, u), turn = S(0.46, 0.52, u), back = S(0.54, 0.82, u), face = S(0.83, 0.9, u);
    const f = go * 0.78 + skid * 0.1; let [x, z] = at(f); [x, z] = [x + (-0.75 - x) * back, z * (1 - back)];
    if (u < 0.08) [x, z] = [-0.75, 0]; else if (u < 0.14) { const k = S(0.08, 0.14, u); x = -0.75 + (x + 0.75) * k; z *= k; }
    const running = (u > 0.09 && u < 0.3) || (u > 0.54 && u < 0.82);
    d.D.position.set(x, running ? 0.2 * Math.abs(sin(u * TAU * 10)) : 0, z); d.D.rotation.y = -ang * S(0.08, 0.14, u) * (1 - turn) + (PI + 0.0) * turn * (1 - face) - ang * 0 ;
    d.run(u * TAU * (u < 0.4 ? 10 : 7), running ? (u < 0.4 ? 1.0 : 0.5) : 0);
    const sk = pulse(0.31, 0.44, u); d.B.rotation.z = 0.3 * sk + (u > 0.09 && u < 0.3 ? -0.08 : 0); d.legs.slice(0, 2).forEach((l) => { if (sk > 0) l.g.rotation.z = 0.7 * sk; });
    d.h.ears.forEach((e) => { e.rotation.z = running ? -0.9 : 0; }); d.h.H.rotation.y = 0.9 * pulse(0.4, 0.46, u); d.tail.rotation.x = 0.5 * sin(u * TAU * 8); d.h.tongue.visible = u > 0.5;
    // the stick is thrown only after the dog has gone, and down the other arm
    const th = S(0.24, 0.46, u); const sx = -1.3 + 2.45 * th, sz = -0.2 - 0.45 * th; stick.position.set(sx, u < 0.24 ? 0.95 : 0.95 * (1 - th) + 0.08 * th + 0.8 * sin(PI * th), u < 0.24 ? -0.2 : sz); stick.rotation.z = th * TAU * 2; stick.rotation.y = 0.3; show(stick, u < 0.9 ? 1 : u < 0.95 ? 1 - S(0.9, 0.94, u) : S(0.95, 1, u)); if (u >= 0.95) { stick.position.set(-1.3, 0.95, -0.2); stick.rotation.z = 0; }
    prints.forEach((p, i) => { const born = 0.09 + 0.2 * (p.f / 0.85); show(p.g, S(born, born + 0.02, u) * (1 - S(0.9, 0.99, u))); p.g.rotation.y = -ang; });
  } };
}
// ---- 7. spinlock pup -----------------------------------------------------------------------------------------------
function pup() {
  const G = new THREE.Group(), d = dog({ len: 0.46, girth: 0.25, leg: 0.17, head: 1.2 }); const P = grp(G); P.add(d.D);
  const ring = add(G, new THREE.TorusGeometry(0.46, 0.085, 8, 36), '#e8a84a', -0.55, 0.36, 0); ring.rotation.x = PI / 2;
  const ring2 = add(G, new THREE.TorusGeometry(0.46, 0.03, 6, 36), '#f6d9a0', -0.55, 0.52, 0); ring2.rotation.x = PI / 2;
  const bone = () => { const g = grp(G); rod(g, '#fbf5e2', [-0.2, 0, 0], [0.2, 0, 0], 0.06); for (const s of [-1, 1]) for (const t of [-1, 1]) ball(g, '#fbf5e2', 0.08, s * 0.21, t * 0.06, 0); return g; };
  const bn = bone();
  const dock = grp(G, 1.02, 0, 0); bx(dock, '#59648c', 0.55, 0.12, 0.45, 0, 0.06, 0);
  const cage = grp(dock); for (const x of [-0.27, -0.09, 0.09, 0.27]) for (const z of [-0.18, 0.18]) rod(cage, '#aab4d8', [x, 0.12, z], [x, 0.55, z], 0.018); bx(cage, '#59648c', 0.6, 0.07, 0.45, 0, 0.56, 0); const lamp = ball(cage, '#ff4a5e', 0.085, 0, 0.66, 0); const lamp2 = ball(cage, '#57e08a', 0.085, 0, 0.66, 0);
  return { G, tick(u) {
    // spin faster and faster until it is a ring; at 0.56 the cage lifts; stop, grab, trot off
    const lift = S(0.54, 0.6, u) * (1 - S(0.93, 0.98, u)), spinning = u < 0.57;
    const turns = 9 * Math.pow(min(u, 0.57) / 0.57, 1.7); cage.position.y = 0.95 * lift; lamp.visible = lift < 0.5; lamp2.visible = lift >= 0.5;
    const blur = S(0.3, 0.38, u) * (1 - S(0.55, 0.58, u)); show(ring, blur); show(ring2, blur);
    const go = S(0.64, 0.74, u), away = S(0.82, 0.93, u);
    let x = -0.55, ry = turns * TAU;
    if (!spinning) { ry = turns * TAU * (1 - S(0.57, 0.62, u)) + (turns * TAU - (turns * TAU) % TAU) * 0; const rest = (9 * TAU) % TAU; ry = rest; x = -0.55 + 0.78 * go - 0.78 * away; if (away > 0) ry = PI * S(0.8, 0.83, u); }
    P.position.x = x + (spinning ? -0.0 : 0); P.position.y = !spinning && ((go > 0 && go < 1) || (away > 0 && away < 1)) ? 0.1 * Math.abs(sin(u * TAU * 12)) : 0;
    P.rotation.y = ry; d.D.position.set(0, 0, spinning ? 0.0 : 0);
    // curl while spinning: nose after tail
    d.h.H.rotation.y = spinning ? -0.9 : 0; d.tail.rotation.y = spinning ? -1.1 : 0; d.tail.rotation.x = spinning ? 0 : 0.8 * sin(u * TAU * 12);
    d.run(u * TAU * 14, spinning || (go > 0 && go < 1) || (away > 0 && away < 1) ? 0.8 : 0); d.h.tongue.visible = true;
    d.B.scale.setScalar(1); show(P, u < 0.93 ? 1 : u < 0.97 ? 1 - S(0.93, 0.96, u) : S(0.97, 1, u)); if (u >= 0.97) { P.position.set(-0.55, 0, 0); P.rotation.y = 0; }
    const held = !spinning && go > 0.97 && u < 0.97;
    if (held) { const v = new THREE.Vector3(0.46, -0.15, 0); P.updateMatrixWorld(true); d.h.H.localToWorld(v); bn.position.copy(v); bn.rotation.y = P.rotation.y + PI / 2; show(bn, u < 0.93 ? 1 : 1 - S(0.93, 0.96, u)); }
    else { bn.position.set(1.02, 0.27, 0); bn.rotation.y = 0; show(bn, 1); }
  } };
}
// ---- 8. phishing angler --------------------------------------------------------------------------------------------
function angler() {
  const G = new THREE.Group(), A = grp(G, -0.35, 0.95, 0), skin = '#4b2f73', belly = '#6a4596';
  const hemi = (p, c, r, top, sx, sy, sz) => { const o = add(p, new THREE.SphereGeometry(r, 24, 12, 0, TAU, top ? 0 : PI / 2, PI / 2), c); o.scale.set(sx, sy, sz); return o; };
  const Up = grp(A, -0.45, 0, 0); hemi(Up, skin, 0.6, 1, 1.05, 0.95, 0.85).position.x = 0.45;
  const Lo = grp(A, -0.45, 0, 0); hemi(Lo, belly, 0.6, 0, 1.12, 0.85, 0.86).position.x = 0.47;
  for (const [g, y] of [[Up, 0.005], [Lo, -0.005]]) { const q = add(g, new THREE.CircleGeometry(0.58, 24), '#160a1c', 0.45, y, 0); q.rotation.x = PI / 2; q.scale.set(1.04, 0.83, 1); }
  for (let i = -5; i <= 5; i++) { const a = i * 0.26, x = 0.45 + 0.6 * cos(a), z = 0.49 * sin(a), h = i % 2 ? 0.2 : 0.13; cone(Up, '#fbf7e8', 0.045, h, x, -h / 2, z).rotation.x = PI; if (i < 5) { const b = a + 0.13; cone(Lo, '#fbf7e8', 0.045, h + 0.03, 0.47 + 0.64 * cos(b), h / 2, 0.49 * sin(b)); } }
  for (const s of [-1, 1]) { const e = grp(Up, 0.73, 0.33, s * 0.38); ball(e, '#d8ff6a', 0.135, 0, 0, 0); ball(e, INK, 0.065, 0.07, -0.01, s * 0.09); rod(e, skin, [-0.14, 0.17, s * 0.02], [0.14, 0.08, s * 0.05], 0.045); }
  for (let i = 0; i < 5; i++) rod(Up, '#c85ad0', [0.34 - i * 0.14, 0.45 - i * 0.02 - i * i * 0.008, 0], [0.18 - i * 0.16, 0.76 - i * 0.06, 0], 0.04, 0.012);
  const tail = grp(A, -0.55, 0, 0); ball(tail, skin, 0.22, -0.02, 0, 0, 1.4, 0.8, 0.6); const fin = grp(tail, -0.22, 0, 0); for (const y of [-0.3, -0.1, 0.1, 0.3]) rod(fin, '#c85ad0', [0, 0, 0], [-0.32, y, 0], 0.055, 0.02);
  const fins = [-1, 1].map((s) => { const f = grp(A, -0.12, -0.2, s * 0.5); for (const d of [-0.16, 0, 0.14]) rod(f, '#c85ad0', [0, 0, 0], [-0.28, d - 0.05, s * 0.14], 0.045, 0.015); return { f, s }; });
  const rodg = grp(G); const lure = grp(G); ball(lure, '#ffd83a', 0.12, 0, 0, 0, 1.25, 1.05, 0.9); const sh = add(lure, new THREE.TorusGeometry(0.085, 0.028, 8, 16, PI), '#fff2b0', 0, 0.11, 0); ball(lure, INK, 0.03, 0.02, 0.015, 0.11); rod(lure, INK, [0.02, 0.01, 0.11], [0.02, -0.055, 0.11], 0.014);
  const rays = grp(lure); for (let i = 0; i < 6; i++) { const g = grp(rays); g.rotation.z = (i / 6) * TAU; rod(g, '#ffe98a', [0, 0.24, 0], [0, 0.3, 0], 0.018); }
  const cur = grp(G); const sp = new THREE.Shape(); sp.moveTo(0, 0); sp.lineTo(0, -0.36); sp.lineTo(0.09, -0.27); sp.lineTo(0.15, -0.4); sp.lineTo(0.22, -0.37); sp.lineTo(0.16, -0.24); sp.lineTo(0.27, -0.23); sp.lineTo(0, 0); add(cur, new THREE.ExtrudeGeometry(sp, { depth: 0.06, bevelEnabled: false }), '#ffffff');
  return { G, tick(u) {
    const come = S(0.08, 0.46, u), open = S(0.4, 0.55, u) * (1 - S(0.6, 0.64, u)), lunge = S(0.56, 0.62, u) * (1 - S(0.72, 0.9, u)), flee = S(0.62, 0.8, u);
    const y = 0.95 + 0.08 * sin(u * TAU * 2); A.position.set(-0.45 + 0.42 * lunge, y, 0);
    Up.rotation.z = 0.1 + 0.3 * open; Lo.rotation.z = -0.1 - 0.5 * open; tail.rotation.y = 0.5 * sin(u * TAU * 4); fin.rotation.y = 0.4 * sin(u * TAU * 4 - 1); fins.forEach(({ f, s }) => { f.rotation.x = s * 0.4 * sin(u * TAU * 5); });
    const lx = 0.72 + 0.05 * sin(u * TAU * 3) + 0.14 * lunge, ly = y + 0.28 + 0.07 * sin(u * TAU * 5) + 0.42 * open; lure.position.set(lx, ly, 0); rays.rotation.z = u * TAU; show(rays, 0.7 + 0.3 * sin(u * TAU * 8));
    rodg.clear(); tube(rodg, '#c85ad0', [[A.position.x - 0.1, y + 0.52 + 0.1 * open, 0], [A.position.x + 0.25, y + 0.95 + 0.25 * open, 0], [lx - 0.12, ly + 0.42, 0], [lx, ly + 0.17, 0]], 0.028);
    cur.position.set(1.28 - 0.42 * come + 0.45 * flee, 0.55 + 0.6 * come - 0.5 * flee, 0.25); cur.rotation.z = flee * TAU * 2; show(cur, u < 0.82 ? S(0.04, 0.1, u) : 1 - S(0.82, 0.9, u));
  } };
}
// ---- 9. redirect hoop snake: one snake, rolls, lets go, sits dizzy -------------------------------------------------
function hoop() {
  const G = new THREE.Group(), n = 54, seg = chain(G, n, '#3fbf5a', '#f7e27a', 0.13), h = snakeHead(G, '#3fbf5a');
  const stars = grp(G); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; const s = grp(stars, cos(a) * 0.34, 0, sin(a) * 0.34); ball(s, '#ffe14a', 0.075, 0, 0, 0); for (const k of [0, 1]) rod(s, '#ffe14a', k ? [0, -0.12, 0] : [-0.12, 0, 0], k ? [0, 0.12, 0] : [0.12, 0, 0], 0.022); }
  const R = 0.66, cy = R + 0.14;
  return { G, tick(u) {
    const roll = u < 0.6 ? 0.55 * sin((u / 0.6) * TAU) : 0, open = S(0.6, 0.72, u) * (1 - S(0.9, 0.99, u)), spin = u < 0.6 ? -roll / R - (u / 0.6) * TAU * 2 : 0;
    const a0 = 0.55 + spin, pos = (i) => { const f = i / (n - 1), a = a0 - f * (TAU - 0.34); const c = [roll + R * cos(a), cy + R * sin(a), 0];
      // flopped: head reared up at the right, body in a loose S along the floor
      const fx = f < 0.2 ? 0.55 - f * 0.8 : 0.39 - (f - 0.2) * 1.8, fy = f < 0.2 ? 0.13 + 0.7 * (1 - f / 0.2) : 0.13, fz = f < 0.2 ? 0 : 0.36 * sin((f - 0.2) * 11);
      return [c[0] + (fx - c[0]) * open, c[1] + (fy - c[1]) * open, fz * open]; };
    seg.forEach((s, i) => s.position.set(...pos(i + 1.6)));
    const p = pos(0), q = pos(2.5); h.H.position.set(...p); const ang = Math.atan2(p[1] - q[1], p[0] - q[0]); h.H.rotation.set(0, -0.3 * open + 0.3 * sin(u * TAU * 9) * open, ang * (1 - open)); h.H.rotation.z = ang * (1 - open) + 0.25 * sin(u * TAU * 7) * open; h.H.scale.setScalar(1.15);
    h.tg.visible = open > 0.6; h.eyes.forEach((e, i) => { e.scale.y = open > 0.6 ? 0.55 + 0.4 * sin(u * TAU * 10 + i * PI) : 1; });
    show(stars, S(0.7, 0.74, u) * (1 - S(0.88, 0.91, u))); stars.position.set(p[0], p[1] + 0.42, 0); stars.rotation.y = u * TAU * 6;
  } };
}
// ---- 10. two snakes, each holding the other's tail, along the gallery ----------------------------------------------
function twins() {
  const G = new THREE.Group(), R = 0.66, cy = R + 0.15, n = 26;
  for (let i = -6; i <= 6; i++) bx(G, i % 2 ? '#4a4f78' : '#666ca0', 0.22, 0.09, 0.6, i * 0.22, -0.05, 0);
  for (let i = -3; i <= 3; i++) rod(G, '#8d97b8', [i * 0.45, 0, -0.38], [i * 0.45, 0.5, -0.38], 0.025); rod(G, '#8d97b8', [-1.4, 0.5, -0.38], [1.4, 0.5, -0.38], 0.03);
  const two = [['#3fbf5a', '#f7e27a'], ['#e0489a', '#8fe8ff']].map(([c1, c2]) => ({ seg: chain(G, n, c1, c2, 0.135), h: snakeHead(G, c1) }));
  return { G, tick(u) {
    const x = 0.6 * sin(u * TAU), a0 = -x / R - u * TAU;
    two.forEach((t, k) => { const base = a0 + k * PI, sq = 1 + 0.04 * sin(u * TAU * 4); const pos = (a) => [x + R * cos(a) * sq, cy + R * sin(a) / sq - 0.02, 0];
      t.seg.forEach((s, i) => s.position.set(...pos(base - ((i + 1.5) / (n + 0.5)) * (PI - 0.02)))); const p = pos(base); t.h.H.position.set(...p); t.h.H.rotation.z = base + PI / 2; t.h.H.scale.setScalar(1.2); t.h.tg.visible = false; });
  } };
}
sketch('mayfly-internet', mayfly, 1.34, 0.97);
sketch('possum-internet', possumNat, 1.2, 0.65);
sketch('possum-userspace', possumZombie, 1.2, 0.7);
sketch('marmot-internet', marmot, 1.2, 0.62);
sketch('fetch-dog-browser', retriever, 1.38, 0.6);
sketch('fetch-dog-uarch', eager, 1.5, 0.6);
sketch('fetch-dog-kernel-arch', pup, 1.25, 0.6);
sketch('angler-browser', angler, 1.25, 1.05);
sketch('hoop-snake-browser', hoop, 1.1, 0.8);
sketch('hoop-snake-runtime', twins, 1.3, 0.7);

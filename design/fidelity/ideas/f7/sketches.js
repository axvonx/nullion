// Set f7: Firmware critters cut to their one beat.
// In a stage() x is the picture's left to right, y is up and +z looks at you.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { sun, cross, star, arrow, reload, outline, pop, show, burst } from '../lib/signs.js';

// ---- shared parts
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
/** eased key frames [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3(), C1 = new THREE.Color(), C2 = new THREE.Color();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const free = (o) => { o.userData.detached = true; return o; };
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const mark = (p, x, y, z = 0.6) => { const g = free(grp(p, x, y, z)); g.rotation.x = -0.32; return g; }; // holds a symbol, turned to the eye
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 32), c, x, y, z); o.rotation.x = PI / 2; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
/** an eye that looks along +z */
function eye(p, at, r) { const e = grp(p, ...at); ball(e, '#f4f6ff', r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = max(0.1, open); } }; }
/** block letters, centred, on a surface that looks along +z */
const GL = { 0: '###|#.#|#.#|#.#|###', 1: '.#.|##.|.#.|.#.|###', 2: '###|..#|###|#..|###', 3: '###|..#|.##|..#|###', C: '###|#..|#..|#..|###', R: '##.|#.#|##.|#.#|#.#', F: '###|#..|##.|#..|#..', N: '#..#|##.#|#.##|#..#|#..#', E: '###|#..|##.|#..|###' };
function text(p, s, c, px, x, y, z, gap = 1) { const g = free(grp(p, x, y, z)), rows = [...s].map((ch) => GL[ch].split('|')), w = rows.reduce((n, r) => n + r[0].length + gap, -gap); let at = -w / 2; for (const r of rows) { r.forEach((line, j) => [...line].forEach((q, i) => { if (q === '#') bx(g, c, px * 1.04, px * 1.04, 0.02, (at + i + 0.5) * px, (2 - j) * px, 0); })); at += r[0].length + gap; } return g; }

import { tick as tickMark } from '../lib/signs.js';

// ================= the thing on the chip that will not wash off: every pass of the brush, still there
function barnacle() {
  const G = new THREE.Group(), AG = '#d5dae8', RD = '#d42a48', RD2 = '#8c1433';
  bx(G, '#1d3b2a', 2.6, 2.1, 0.08, 0, 0, -0.1); for (const x of [-1.16, 1.16]) for (const y of [-0.9, 0.9]) ball(G, '#3f7a55', 0.07, x, y, -0.05);
  const B = grp(G, 0, -0.14, 0); B.scale.setScalar(1.12); bx(B, '#2a2f3f', 1.2, 1.2, 0.1, 0, 0, -0.01);
  const body = add(B, new THREE.CylinderGeometry(0.66, 0.8, 0.36, 4), '#e8dcc0', 0, 0, 0.21); body.rotation.set(PI / 2, PI / 4, 0);
  for (const s of [-1, 1]) for (const y of [-0.34, 0, 0.34]) { rod(B, AG, [s * 0.48, y, 0.2], [s * 0.82, y, 0.2], 0.07); ball(B, AG, 0.071, s * 0.82, y, 0.2); rod(B, AG, [s * 0.82, y, 0.2], [s * 0.82, y, -0.05], 0.07); ball(B, '#aab2c4', 0.13, s * 0.82, y, -0.05, 1, 1, 0.6); }
  // the intruder: a fat red tick with its four claws hooked over the chip's edges
  for (const s of [-1, 1]) for (const t of [-1, 1]) { tube(B, RD2, [[s * 0.2, t * 0.2, 0.46], [s * 0.36, t * 0.46, 0.54], [s * 0.43, t * 0.6, 0.38], [s * 0.42, t * 0.62, 0.16]], 0.075); ball(B, RD2, 0.085, s * 0.36, t * 0.46, 0.54); ball(B, INK, 0.075, s * 0.42, t * 0.62, 0.15, 0.9, 0.9, 1.5); }
  const T = grp(B, 0, 0, 0.36); ball(T, RD, 0.42, 0, 0, 0.04, 1.08, 1, 0.7);
  const face = grp(T, 0, 0, 0.27), eyes = [-1, 1].map((s) => { const q = grp(face, s * 0.165, 0.09, 0); ball(q, '#ffe14a', 0.13, 0, 0, 0, 1, 1, 0.5); const pu = ball(q, INK, 0.06, 0, 0, 0.055, 0.7, 1.25, 0.4); const br = bx(face, RD2, 0.3, 0.09, 0.09, s * 0.165, 0.22, 0.045); br.rotation.z = s * 0.45; return { q, pu, br, s }; });
  const mouth = grp(face, 0, -0.16, 0.0); ball(mouth, INK, 0.2, 0, 0, -0.02, 1.1, 0.5, 0.35); for (const x of [-0.11, 0, 0.11]) add(mouth, new THREE.ConeGeometry(0.05, 0.1, 4), '#ffffff', x, 0.015, 0.06).rotation.z = PI;
  // a yellow rubber glove with a scrubbing brush
  const H = free(grp(G)), PK = '#ffd23e', PK2 = '#d99a1e';
  const br = grp(H); br.rotation.x = 0.4; bx(br, '#3f86d8', 0.86, 0.17, 0.3, 0, 0, 0); for (let i = 0; i < 8; i++) for (const z of [-0.08, 0.08]) rod(br, i % 2 ? '#f4f7ff' : '#cfd6ea', [-0.36 + i * 0.103, -0.07, z], [-0.38 + i * 0.109, -0.33, z], 0.054, 0.046);
  const hand = grp(H, 0.02, 0.2, 0.02); ball(hand, PK, 0.27, 0.06, 0.02, 0, 1.15, 0.72, 0.9); for (let i = 0; i < 4; i++) { const x = -0.22 + i * 0.145; rod(hand, PK, [x, 0.06, 0.12], [x - 0.02, -0.19, 0.24], 0.075, 0.07); ball(hand, PK, 0.071, x - 0.02, -0.19, 0.24); ball(hand, PK, 0.076, x, 0.06, 0.12); }
  rod(hand, PK, [0.18, 0.08, -0.02], [0.52, 0.34, -0.02], 0.17, 0.2); rod(hand, PK2, [0.5, 0.325, -0.02], [0.58, 0.386, -0.02], 0.25, 0.25);
  const lump = (p, k) => { const g = free(grp(p)); for (const [x, y, r] of [[-0.12, -0.02, 0.13], [0.05, 0.06, 0.16], [0.16, -0.06, 0.11], [0, -0.09, 0.12]]) ball(g, k ? '#ffffff' : '#dff3ff', r, x, y, 0, 1, 1, 0.7); return g; };
  const SUDS = [[-0.68, 0.4, 0.12], [0.68, -0.42, 0.24], [-0.66, -0.44, 0.34], [0.04, -0.6, 0.42]], suds = SUDS.map((_, i) => lump(B, i % 2));
  return { G, tick(u) {
    // three passes right over it; between them, and after, it has not moved
    const X = 0.86, x = kf(u, [[0.03, X], [0.17, -X], [0.23, -X], [0.37, X], [0.43, X], [0.57, -X], [0.62, -X], [0.76, X]]), over = max(0, 1 - Math.abs(x) / 0.6), lift = bump(u, 0.62, 0.76);
    H.position.set(x, 0.2 + 0.04 * sin(u * TAU * 14) * over * (1 - lift) + 0.62 * lift - 0.0, 1.12); H.rotation.z = 0.16 * sin(x * 1.6) * (1 - lift);
    const rub = over * (1 - lift); T.scale.set(1 + 0.08 * rub, 1 - 0.1 * rub, 1 - 0.18 * rub); T.rotation.z = -0.05 * sin(u * TAU * 14) * rub;
    SUDS.forEach(([sx, sy, w], i) => { const k = S(w - 0.05, w + 0.05, u), off = S(0.66 + i * 0.015, 0.8 + i * 0.015, u), g = suds[i]; g.position.set(sx, sy - 0.16 * off, 0.42); size(g, k * (1 - off)); });
    const you = env(u, 0.66, 0.72, 0.94, 1), laugh = env(u, 0.72, 0.76, 0.9, 0.95), ha = laugh * Math.abs(sin((u - 0.72) / 0.23 * PI * 4));
    eyes.forEach(({ q, pu, br: b, s }) => { pu.position.x = L(0.055 * max(-1, min(1, x * 1.6)), 0, you); q.scale.y = 1 - 0.75 * rub; b.position.y = 0.22 - 0.05 * rub + 0.02 * ha; });
    mouth.scale.set(1 + 0.1 * laugh, 1 + 0.55 * ha, 1); T.position.y = 0.035 * ha;
  } };
}
sketch('barnacle-firmware--quick', barnacle, 1.5, 0.06, 1, 4.6);

// ================= the wren: wing, wing, beep
const note = (p, c, s) => { const g = free(grp(p)); outline(g, c, Array.from({ length: 14 }, (_, i) => [cos(i / 14 * TAU) * 0.22, sin(i / 14 * TAU) * 0.16]), s, -0.1 * s, -0.3 * s); outline(g, c, [[0.04, -0.3], [0.13, -0.3], [0.13, 0.48], [0.04, 0.48]], s); outline(g, c, [[0.13, 0.48], [0.44, 0.22], [0.4, -0.04], [0.32, 0.16], [0.13, 0.26]], s); return g; };
const at = (sx, y, d = 0) => [sx * cos(0.55) + d * sin(0.55), y, -sx * sin(0.55) + d * cos(0.55)];
const spot = (G, sx, y, d = 0.7) => { const g = free(grp(G, ...at(sx, y, d))); g.rotation.set(-0.32, 0.55, 0, 'YXZ'); return g; };
function wren() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = -0.37;
  const GN = '#4fb877', GN2 = '#2c7248', PG = '#d9ffe4', OR = '#f0b93a';
  const B = grp(R), bird = grp(B, 0, 0, 0);
  ball(bird, GN, 0.42, 0, 0, 0, 1.05, 0.98, 1); ball(bird, PG, 0.32, 0.13, -0.07, 0, 1, 0.98, 0.98);
  // the speaker: a round grille on its front
  const spk = grp(bird, 0.4, -0.08, 0.13); spk.rotation.set(0, PI / 2 - 0.32, 0); disc(spk, '#39405a', 0.21, 0.09, 0, 0, 0); ring(spk, '#e8ecf6', 0.2, 0.032, 0, 0, 0.045); disc(spk, INK, 0.15, 0.02, 0, 0, 0.046); const cone = ball(spk, '#8f9ab4', 0.075, 0, 0, 0.055, 1, 1, 0.5);
  const head = grp(bird, 0.12, 0.44, 0); ball(head, GN, 0.29, 0, 0, 0);
  const eyes = [-1, 1].map((s) => { const f = 0.62, q = eye(head, [cos(f) * 0.25, 0.06, s * sin(f) * 0.25], 0.095); q.e.rotation.y = Math.atan2(cos(f), s * sin(f)); return q; });
  const beak = [0, 1].map((i) => { const g = grp(head, 0.25, -0.06, 0); add(g, new THREE.ConeGeometry(0.075, 0.24, 10), OR, 0.09, i ? -0.025 : 0.025, 0).rotation.z = -PI / 2; return g; });
  const tail = grp(bird, -0.3, 0.12, 0); rod(tail, GN2, [0, 0, 0], [-0.2, 0.5, 0], 0.09, 0.14);
  const wings = [1, -1].map((s) => { const g = grp(bird, -0.04, 0.12, s * 0.36); for (const [x, w, l] of [[0.1, 0.12, 0.5], [-0.02, 0.13, 0.56], [-0.14, 0.12, 0.48]]) ball(g, GN2, 1, x, -l / 2 + 0.06, 0, w, l / 2, 0.06); return { g, s }; });
  const legs = [-0.14, 0.14].map((z) => ({ r: link(B, OR, 0.036), f: ball(B, OR, 0.07, 0, 0, 0, 1.6, 0.6, 1), z }));
  const wave = spot(G, 0.24, 0.62, 0.9), wr = add(wave, new THREE.TorusGeometry(0.5, 0.04, 6, 40), '#ffe07a');
  const t1 = tickMark(spot(G, -0.42, 1.78), '#7dff8a', 0.56), t2 = tickMark(spot(G, 0.38, 1.78), '#7dff8a', 0.56);
  const nh = spot(G, 0.8, 1.2, 0.8), n = note(nh, '#ffd23e', 0.62);
  return { G, tick(u) {
    const w1 = env(u, 0.02, 0.09, 0.17, 0.25), w2 = env(u, 0.22, 0.29, 0.37, 0.45), beep = env(u, 0.52, 0.56, 0.7, 0.77);
    const y = 0.58 + 0.03 * beep, puff = 0.09 * beep; B.position.y = y; bird.scale.set(1 + puff, 1 + puff * 0.6 - 0.07 * bump(u, 0.45, 0.55), 1 + puff);
    head.rotation.y = -0.55 * w1 + 0.5 * w2; head.rotation.z = 0.32 * beep - 0.08 * (w1 + w2);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * (0.12 + 2.35 * (s > 0 ? w1 : w2) + 0.3 * beep); });
    tail.rotation.z = -0.2 * beep; beak[0].rotation.z = 0.5 * beep; beak[1].rotation.z = -0.5 * beep;
    eyes.forEach((q) => q.look(-0.8 * w1 + 0.8 * w2, 0.1, blink(u, 3, 0.48, 0.93) * (1 - 0.35 * beep)));
    cone.scale.set(1 + 0.5 * beep, 1 + 0.5 * beep, 0.5 + 0.3 * beep * sin(u * TAU * 30)); 
    legs.forEach((l) => { place(l.r, [0, -0.34, l.z], [0.05, 0.04 - y, l.z]); l.f.position.set(0.09, 0.04 - y, l.z); });
    show(t1, pop(0.09, 0.93, u)); show(t2, pop(0.29, 0.93, u));
    const k = S(0.53, 0.72, u); wr.visible = k > 0 && k < 1; wr.scale.setScalar(max(0.001, (0.45 + 0.5 * k) * (1 - S(0.67, 0.72, u))));
    show(n, pop(0.53, 0.93, u)); const f = S(0.53, 0.9, u); nh.position.set(...at(0.68 + 0.24 * f, 1.02 + 0.42 * f, 0.8)); n.rotation.z = 0.2 * sin(f * TAU);
  } };
}
sketch('beep-wren-firmware--quick', wren, 1.18, 0.98, 0, 3);

// ================= the brick tortoise: update, fail, brick
const SKIN = '#8cc25a', SKIN2 = '#5f9143';
function bricked(G) {
  const B = free(grp(G)), sh = grp(B, 0, 0.56, 0); bx(sh, '#b4523c', 1.15, 0.54, 0.7, 0, 0, 0); for (const x of [-0.38, 0, 0.38]) bx(sh, '#6a281e', 0.22, 0.02, 0.4, x, 0.273, 0);
  const win = grp(sh, -0.02, 0, 0.355); bx(win, INK, 0.9, 0.25, 0.02, 0, 0, 0); const cells = [...Array(6)].map((_, i) => own(bx(win, '#5be08a', 0.115, 0.17, 0.02, -0.35 + i * 0.14, 0, 0.012)));
  bx(sh, '#3a130d', 0.02, 0.44, 0.52, 0.576, 0, 0); // the hole it looks out of
  const H = grp(B); rod(H, SKIN2, [-0.4, -0.08, 0], [0.02, -0.02, 0], 0.13, 0.13); ball(H, SKIN, 0.235, 0.04, 0, 0, 1.2, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.15, 0.1, s * 0.16); ball(e, PALE, 0.105, 0, 0, 0); ball(e, INK, 0.06, s > 0 ? 0.072 : 0.055, -0.005, s * 0.04); bx(H, SKIN2, 0.19, 0.05, 0.13, 0.16, 0.2, s * 0.16).rotation.z = -0.1; return e; }); rod(H, INK, [0.27, -0.08, -0.1], [0.27, -0.08, 0.1], 0.016);
  const legs = [-1, 1].flatMap((a) => [-1, 1].map((s) => { const g = grp(B, a * 0.37, 0.36, s * 0.26); rod(g, SKIN, [0, 0.02, 0], [0, -0.24, 0], 0.125); ball(g, SKIN2, 0.14, 0.03, -0.28, 0, 1.2, 0.55, 1); return { g, ph: a * s }; }));
  const tail = rod(B, SKIN, [-0.5, 0.42, 0], [-0.82, 0.32, 0], 0.08, 0.02);
  return { B, cells, pose(tuck, walk, ph) { B.position.y = -0.29 * S(0.35, 1, tuck); H.position.set(L(0.8, 0.43, S(0, 0.7, tuck)), 0.58, 0); tail.visible = tuck < 0.5; legs.forEach(({ g, ph: q }) => { g.position.y = 0.36 + 0.26 * tuck; g.visible = tuck < 0.95; g.rotation.z = 0.35 * walk * sin(ph + (q > 0 ? 0 : PI)); }); }, blink(k) { eyes.forEach((e) => { e.scale.y = k; }); } };
}
function tortoise() {
  const G = new THREE.Group(), STEP = 0.43, D = STEP * 4, N = 8;
  const belt = free(grp(G)); bx(belt, '#39406a', N * STEP, 0.14, 1.0, 0, -0.08, 0); const slats = [...Array(N)].map(() => bx(belt, '#59628c', 0.05, 0.02, 0.98, 0, 0, 0));
  const now = bricked(G), next = bricked(G);
  const dn = arrow(spot(G, 0, 1.64, 0.5), '#7fd8ff', 0.72); dn.rotation.z = -PI / 2; const xx = cross(spot(G, 0, 1.55, 0.5), '#ff3b30', 0.95);
  return { G, tick(u) {
    const go = S(0.77, 0.97, u);
    slats.forEach((s, i) => { const x = ((i * STEP + go * D + 0.2) % (N * STEP)) - N / 2 * STEP, k = S(0, 0.2, N / 2 * STEP - 0.03 - Math.abs(x)); s.position.x = x; s.scale.set(max(k, 0.001), 1, 1); s.visible = k > 0.05; });
    const tuck = S(0.35, 0.42, u), g1 = 1 - S(0.4, 0.75, go), thud = bump(u, 0.41, 0.47);
    now.pose(tuck, 0, 0); now.B.position.x = go * D; size(now.B, g1); now.B.position.y *= g1; now.B.scale.y *= 1 - 0.1 * thud; now.blink(blink(u, 3.4, 0.12) * (1 + 0.25 * env(u, 0.31, 0.33, 0.36, 0.4)) * (1 - 0.9 * S(0.36, 0.42, u)));
    const n = u < 0.03 ? 0 : min(4, 1 + floor((u - 0.03) / 0.07)), red = u > 0.31; now.cells.forEach((c, i) => { c.visible = i < n && !(i === n - 1 && red && u > 0.45 && (u * 20) % 2 < 1); c.material.color.set(red ? '#ff3b30' : '#5be08a'); });
    const g2 = S(0.12, 0.5, go); next.pose(0, bump(u, 0.77, 0.98), u * TAU * 8); next.B.position.x = (go - 1) * D; size(next.B, g2); next.cells.forEach((c) => { c.visible = false; });
    show(dn, pop(0.0, 0.32, u, 0.04)); dn.position.y = -0.08 * sin(u * TAU * 7);
    show(xx, pop(0.31, 0.79, u, 0.04)); xx.position.y = -0.12 * S(0.36, 0.42, u); xx.position.x = 0.05 * sin(u * TAU * 16) * env(u, 0.32, 0.34, 0.42, 0.46);
  } };
}
sketch('tortoise-firmware--quick', tortoise, 1.46, 0.78, 0, 3.2);

// ================= the snail: the computer goes off, its clock does not
function snail() {
  const { G, R } = stage(), SK = '#a9e8b8', DK = '#3d4558';
  const B = grp(R, -0.52, 0, 0), foot = grp(B); ball(foot, SK, 0.2, 0, 0.14, 0, 3.3, 0.7, 1.3);
  const neck = grp(B, 0.6, 0.18, 0.06); rod(neck, SK, [0, 0, 0], [0.14, 0.3, 0], 0.15, 0.13); ball(neck, SK, 0.2, 0.16, 0.34, 0); tube(neck, INK, [[0.14, 0.31, 0.195], [0.2, 0.26, 0.19], [0.28, 0.27, 0.165], [0.32, 0.33, 0.125]], 0.018);
  const stalks = [-1, 1].map((s) => { const g = grp(neck, 0.16 + s * 0.08, 0.45, 0); rod(g, SK, [0, 0, 0], [s * 0.035, 0.29, 0], 0.04); return { g, q: eye(g, [s * 0.035, 0.31, 0.03], 0.115), s }; });
  const shell = grp(B, -0.1, 0.84, 0); disc(shell, '#8b94a8', 0.7, 0.2, 0, 0, 0); disc(shell, '#d5dbe6', 0.62, 0.26, 0, 0, 0); ring(shell, '#eef2f8', 0.68, 0.035, 0, 0, 0.09);
  for (let i = 0; i < 12; i++) { if (i === 4 || i === 8) continue; const g = grp(shell, 0, 0, 0.135); g.rotation.z = i * TAU / 12; bx(g, DK, i % 3 ? 0.035 : 0.06, i % 3 ? 0.08 : 0.12, 0.02, 0, 0.55, 0); }
  bx(shell, DK, 0.26, 0.08, 0.02, 0, 0.27, 0.135); bx(shell, DK, 0.08, 0.26, 0.02, 0, 0.27, 0.135); text(shell, 'CR2032', DK, 0.036, 0, -0.24, 0.135);
  const hand = grp(shell, 0, 0, 0.17); rod(hand, '#ff4a3a', [0, -0.1, 0], [0, 0.5, 0], 0.055, 0.03); ball(hand, '#ff4a3a', 0.085, 0, 0, 0);
  const M = grp(R, 1.02, 0, -0.1), CS = '#7f8ba0'; bx(M, CS, 0.86, 0.68, 0.14, 0, 0.74, 0); bx(M, CS, 0.12, 0.34, 0.1, 0, 0.26, -0.02); bx(M, CS, 0.46, 0.07, 0.3, 0, 0.04, 0);
  const scr = own(bx(M, '#7fe3ff', 0.74, 0.54, 0.02, 0, 0.75, 0.075)); const pic = free(grp(M, 0, 0.75, 0.09)); for (const x of [-0.14, 0.14]) bx(pic, '#12425c', 0.09, 0.15, 0.01, x, 0.07, 0); bx(pic, '#12425c', 0.22, 0.045, 0.01, 0, -0.13, 0); for (const x of [-0.13, 0.13]) bx(pic, '#12425c', 0.05, 0.06, 0.01, x, -0.1, 0);
  const lineG = free(grp(M, 0, 0.75, 0.092)), line = bx(lineG, '#e8fbff', 0.7, 0.03, 0.01, 0, 0, 0);
  return { G, tick(u) {
    const off = S(0.27, 0.35, u) * (1 - S(0.9, 0.98, u)); mix(scr, '#7fe3ff', '#0a0f18', off); size(pic, 1 - S(0.27, 0.33, u) + S(0.94, 1, u));
    const l = 1 - S(0.33, 0.41, u); line.visible = u > 0.315 && l > 0.03; line.scale.x = max(0.001, l);
    const creep = sin(u * TAU * 3); foot.scale.set(1 + creep * 0.04, 1 - creep * 0.05, 1); neck.position.x = 0.6 + creep * 0.02; neck.rotation.z = -creep * 0.04;
    const see = env(u, 0.32, 0.38, 0.5, 0.56); stalks.forEach(({ g, q, s }) => { g.rotation.z = sin(u * TAU * 2 + s) * 0.07 - 0.12 * see; q.look(L(0, 0.95, see), 0.1, blink(u, 3.2, 0.15, 0.6) * (1 + 0.15 * see)); });
    const n = u * 12, i = floor(n), t = i + S(0.45, 0.85, n - i); hand.rotation.z = -t * TAU / 12; shell.rotation.z = creep * 0.012;
  } };
}
sketch('coin-snail-firmware--quick', snail, 1.19, 0.82, 0, 3.2);

// ================= the F2 key ducks before the finger lands
function keycap(p, c, h) { const s = add(p, new THREE.CylinderGeometry(0.46, 0.565, h, 4), c, 0, h / 2, 0); s.rotation.y = PI / 4; const l = add(p, new THREE.CylinderGeometry(0.4, 0.46, 0.06, 4), '#ffffff', 0, h + 0.02, 0); l.rotation.y = PI / 4; }
function f2() {
  const { G, R } = stage(), KEY = '#c3cedb', SLAB = 0.56, X = 0.94;
  const base = grp(R); bx(base, '#2c5a42', 3.0, 0.12, 1.24, 0, SLAB - 0.06, 0); bx(base, '#1d3f2e', 2.92, SLAB - 0.1, 1.16, 0, (SLAB - 0.1) / 2, 0); bx(base, '#07100c', 0.86, 0.02, 0.86, 0, SLAB + 0.005, 0.02);
  for (const [s, t] of [[-1, 'F1'], [1, 'F3']]) { const g = grp(R, s * X, SLAB - 0.02, 0.02); keycap(g, '#8794a8', 0.42); const f = grp(g, 0, 0.21, 0.365); f.rotation.x = -0.17; text(f, t, '#1d2a36', 0.055, 0, 0, 0.012); }
  const cap = free(grp(R, 0, 0, 0.02)); keycap(cap, '#ffd34d', 0.78); const front = grp(cap, 0, 0.39, 0.365); front.rotation.x = -0.1; text(front, 'F2', '#1d2a36', 0.06, 0, -0.07, 0.008); const eyes = [-0.14, 0.14].map((x) => eye(front, [x, 0.23, -0.02], 0.1));
  // a white glove with one finger out; its fingertip is at the group's origin
  const H = free(grp(R)), W0 = '#f7f3e6', W1 = '#d8d2c0'; ball(H, W0, 0.09, 0, 0.09, 0); rod(H, W0, [0, 0.09, 0], [0.16, 0.56, 0], 0.09, 0.105);
  ball(H, W0, 0.27, 0.34, 0.68, 0, 1.1, 0.9, 1); for (let i = 0; i < 3; i++) { ball(H, W0, 0.1, 0.28 + i * 0.12, 0.47 + i * 0.03, 0.12, 1, 1.2, 1); } rod(H, W0, [0.3, 0.72, 0.2], [0.1, 0.6, 0.24], 0.085, 0.075); ball(H, W0, 0.076, 0.1, 0.6, 0.24);
  rod(H, W1, [0.5, 0.76, 0], [0.64, 0.83, 0], 0.2, 0.21); rod(H, '#3a6fc0', [0.62, 0.82, 0], [0.98, 1.0, 0], 0.17, 0.19);
  const poof = burst(mark(R, 0, SLAB + 0.16, 0.7), 6, (g, i) => { const o = outline(g, '#ffe14a', [[-0.1, -0.035], [0.1, -0.035], [0.1, 0.035], [-0.1, 0.035]]); o.rotation.z = 0.3 + i / 5 * (PI - 0.6); }, 0.75, 0, 0.3, PI - 0.3);
  return { G, tick(u) {
    const upK = 1 - S(0.36, 0.42, u) + S(0.75, 0.82, u), jump = bump(u, 0.76, 0.88), dread = env(u, 0.2, 0.26, 0.4, 0.42);
    cap.position.y = L(-0.02, SLAB - 0.11, upK) + 0.09 * jump; cap.visible = upK > 0.01; cap.scale.set(1, L(0.66, 1, upK) * (1 - 0.1 * dread * upK), 1);
    const look = kf(u, [[0, -0.8], [0.06, -0.8], [0.12, 0.9], [0.88, 0.9], [0.95, -0.8], [1, -0.8]]); eyes.forEach((e) => e.look(look, 0.1 + 0.75 * dread, blink(u, 2.8, 0.08) * (1 + 0.15 * dread))); cap.rotation.y = 0.1 * look * (1 - dread) * S(0.95, 1, upK);
    const hit = S(0.36, 0.44, u) - S(0.62, 0.74, u), aim = env(u, 0.2, 0.3, 0.35, 0.4), b = bump(u, 0.43, 0.49), poke = bump(u, 0.5, 0.62);
    H.position.set(L(0.42, 0.04, hit), L(1.42, SLAB + 0.03, hit) + 0.12 * aim + 0.05 * b + 0.09 * poke + 0.02 * sin(u * TAU * 2) * (1 - hit), 0.08); H.rotation.z = L(0.12, -0.05, hit);
    poof(S(0.43, 0.58, u));
  } };
}
sketch('f2-key-firmware--quick', f2, 1.5, 1.27, 0, 2.8);

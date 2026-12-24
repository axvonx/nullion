// Set e11: Firmware and Virtual devices critters, mended after review, and two new ones.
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

// ================= firmware: the beetle whose back is a chip with a glass window
function beetle() {
  const { G, R } = stage(), DK = '#2d3a44', DK2 = '#1c262e', AG = '#cfd8e2', GN = '#2c7a4c', GN2 = '#8fe0a8';
  const B = grp(R), body = grp(B, 0, 0.5, 0);
  bx(body, DK, 1.36, 0.3, 0.96, 0, 0, 0); bx(body, DK2, 1.38, 0.06, 0.98, 0, 0, 0);
  const RR = 0.5, top = 0.13;
  const dome = own(add(body, new THREE.SphereGeometry(RR, 32, 14, 0, TAU, 0, PI / 2), '#bfe8d8', -0.06, top, 0)); dome.scale.y = 0.95;
  const rim = add(body, new THREE.TorusGeometry(RR, 0.05, 8, 40), '#e0b84a', -0.06, top + 0.03, 0); rim.rotation.x = PI / 2;
  const bits = [['1', -40, 36], ['0', 0, 36], ['1', 40, 36]].map(([ch, az, el], i) => {
    const a = az * PI / 180, e = el * PI / 180, n = new THREE.Vector3(sin(a) * cos(e), sin(e), cos(a) * cos(e)), g = free(grp(body, -0.06 + n.x * RR, top + n.y * RR * 0.95, n.z * RR));
    g.rotation.order = 'YXZ'; g.rotation.set(-e, a, 0); text(g, ch, '#10402c', 0.07, 0, 0, 0.012); return { g, i };
  });
  const head = grp(body, 0.78, 0.02, 0.1); ball(head, GN, 0.25, 0, 0, 0);
  const eyes = [eye(head, [-0.03, 0.07, 0.23], 0.1), eye(head, [0.17, 0.07, 0.17], 0.09)]; eyes[1].e.rotation.y = 0.7;
  for (const s of [-1, 1]) { tube(head, GN2, [[0.04, 0.2, s * 0.08], [0.12, 0.38, s * 0.12], [0.27, 0.42, s * 0.15]], 0.026); ball(head, GN2, 0.055, 0.27, 0.42, s * 0.15); }
  const legs = [-0.5, -0.17, 0.17, 0.5].flatMap((x, i) => [1, -1].map((s) => { const g = grp(body, x, -0.02, s * 0.46); bx(g, AG, 0.1, 0.06, 0.18, 0, 0, s * 0.08); bx(g, AG, 0.1, 0.44, 0.06, 0, -0.2, s * 0.15); return { g, ph: i + (s > 0 ? 0 : 1) }; }));
  const sh = mark(R, -0.06, 1.75, 0.2), su = sun(sh, '#ffd23e', 0.9);
  const st = free(grp(R)); add(st, new THREE.CylinderGeometry(0.58, 0.58, 0.5, 28, 1, true), '#b5533c', 0, 0.25, 0); add(st, new THREE.CylinderGeometry(0.6, 0.58, 0.08, 28), '#d9775a', 0, 0.54, 0); rod(st, '#e0b070', [0, 0.56, 0], [0, 0.78, 0], 0.09); ball(st, '#e0b070', 0.17, 0, 0.86, 0, 1.1, 0.8, 1.1); text(st, '101', '#ffe9c8', 0.07, 0, 0.27, 0.59);
  return { G, tick(u) {
    const shine = env(u, 0.18, 0.32, 0.46, 0.54), hit = bump(u, 0.695, 0.755), step = env(u, 0.86, 0.88, 0.97, 0.99) + env(u, 0.01, 0.03, 0.1, 0.12);
    B.position.x = 0.02 * sin(u * TAU); body.position.y = 0.5 - 0.07 * hit + 0.02 * step * Math.abs(sin(u * TAU * 12));
    body.scale.set(1 + 0.03 * hit, 1 - 0.06 * hit, 1);
    legs.forEach(({ g, ph }) => { g.rotation.z = 0.2 * step * sin(u * TAU * 12 + ph * PI); });
    show(su, pop(0.1, 0.56, u, 0.06)); su.rotation.z = u * TAU / 3;
    mix(dome, '#bfe8d8', '#fffbc8', shine); dome.material.emissive.set('#fff3a0').multiplyScalar(shine * 0.35);
    // the sun wipes them out one by one; they are back only once the stamp has been down
    bits.forEach(({ g, i }) => { const k = u > 0.72 ? 1 : 1 - S(0.24 + i * 0.06, 0.34 + i * 0.06, u); size(g, k); });
    const down = S(0.655, 0.705, u) - S(0.755, 0.84, u); show(st, pop(0.58, 0.9, u, 0.045)); st.position.set(-0.06 + B.position.x, L(1.42, 0.655, down) - 0.07 * hit * down, 0);
    const up = max(env(u, 0.12, 0.2, 0.5, 0.56), env(u, 0.6, 0.64, 0.68, 0.7)), squint = max(0.75 * env(u, 0.22, 0.28, 0.48, 0.54), 0.9 * env(u, 0.68, 0.7, 0.76, 0.79));
    head.rotation.z = 0.12 * up; eyes.forEach((e) => e.look(-0.4 * up, 0.9 * up, blink(u, 7, 0.07, 0.94) * (1 - squint)));
  } };
}
sketch('sun-beetle-firmware--rev', beetle, 1.42, 1.19, 0, 7);

// ================= firmware: the pup that must be patted, and the computer that forgets to
function pup() {
  const { G, R } = stage(), GN = '#3f9e62', GN2 = '#2c7248', L4 = '#8fe0a8', OFF = '#163524', ON = '#eaff7a', PX = -0.68, BX = 0.78;
  const B = grp(R, PX, 0, 0), body = grp(B);
  bx(body, GN, 0.62, 0.52, 0.5, 0, 0, 0); ball(body, GN, 0.3, -0.24, -0.04, 0, 1, 0.9, 0.9);
  const head = grp(body, 0.02, 0.58, 0.06); bx(head, GN, 0.68, 0.5, 0.5, 0, 0, 0); bx(head, L4, 0.34, 0.16, 0.14, 0.03, -0.07, 0.29); ball(head, INK, 0.065, 0.03, -0.02, 0.37);
  const jaw = grp(head, 0.03, -0.15, 0.22); bx(jaw, L4, 0.3, 0.07, 0.14, 0, -0.03, 0.06); const maw = bx(head, '#7a2434', 0.26, 0.1, 0.1, 0.03, -0.17, 0.25);
  const eyes = [-1, 1].map((s) => eye(head, [s * 0.16 + 0.02, 0.11, 0.26], 0.1));
  const ears = [-1, 1].map((s) => { const g = grp(head, s * 0.28, 0.19, 0); bx(g, GN2, 0.19, 0.34, 0.2, s * 0.08, -0.04, 0); ball(g, GN2, 0.13, 0, 0, 0); return { g, s }; });
  bx(body, GN2, 0.66, 0.13, 0.54, 0, 0.29, 0);
  const tag = grp(body, 0.01, 0.0, 0.31); disc(tag, '#1c2b26', 0.23, 0.06, 0, 0, 0);
  const N = 8, segs = [...Array(N)].map((_, i) => { const a = i * TAU / N; return own(ball(tag, ON, 0.058, sin(a) * 0.165, cos(a) * 0.165, 0.04, 1, 1, 0.7)); });
  const tail = grp(body, -0.5, 0.06, 0); rod(tail, L4, [0, 0, 0], [-0.2, 0.24, 0], 0.05); ball(tail, L4, 0.07, -0.2, 0.24, 0);
  const legs = [[-0.22, 0.18], [0.22, 0.18], [-0.34, -0.14], [0.22, -0.16]].map(([x, z]) => ({ r: link(B, L4, 0.075), f: ball(B, L4, 0.11, 0, 0, 0, 1.3, 0.65, 1.2), x, z }));
  // the computer: a screen with a face, on two feet, with one arm
  const M = grp(R, BX, 0, 0), CASE = '#c3cbd6', CASE2 = '#8590a3';
  bx(M, CASE, 0.86, 0.72, 0.4, 0, 0.92, 0); const scr = own(bx(M, '#123a5c', 0.7, 0.54, 0.02, 0, 0.93, 0.205)); rod(M, CASE2, [0, 0.6, 0], [0, 0.2, 0], 0.1); bx(M, CASE2, 0.6, 0.14, 0.4, 0, 0.13, 0); for (const x of [-0.2, 0.2]) ball(M, CASE2, 0.09, x, 0.06, 0.08, 1.4, 0.7, 1.3);
  const glad = free(grp(M, 0, 0.93, 0.225)); for (const x of [-0.15, 0.15]) bx(glad, '#9ff0ff', 0.1, 0.16, 0.01, x, 0.08, 0); bx(glad, '#9ff0ff', 0.2, 0.05, 0.01, 0, -0.14, 0); for (const x of [-0.12, 0.12]) bx(glad, '#9ff0ff', 0.05, 0.06, 0.01, x, -0.1, 0);
  const hung = free(grp(M, 0, 0.93, 0.225)); for (const x of [-0.16, 0.16]) for (const a of [1, -1]) bx(hung, '#ffffff', 0.21, 0.05, 0.01, x, 0.07, 0).rotation.z = a * PI / 4; bx(hung, '#ffffff', 0.24, 0.05, 0.01, 0, -0.15, 0);
  const up = link(R, CASE2, 0.06), lo = link(R, CASE2, 0.055), elbow = ball(R, CASE2, 0.08, 0, 0, 0), hand = grp(R); ball(hand, '#f4f6ff', 0.17, -0.04, 0, 0, 1.3, 0.6, 1); ball(hand, '#f4f6ff', 0.075, 0.08, -0.05, 0.14, 1.2, 0.8, 1); ball(R, CASE2, 0.1, BX - 0.45, 0.98, 0.05);
  const rh = mark(R, BX, 1.86, 0.2), re = reload(rh, '#7fd8ff', 0.82);
  const waves = [0.5, 0, -0.5].map((a) => { const g = mark(R, PX + 0.72, 1.12, 0.5); const o = outline(g, '#ffe14a', [[0, -0.035], [0.2, -0.05], [0.2, 0.05], [0, 0.035]]); o.rotation.z = a; o.position.set(cos(a) * 0.04, sin(a) * 0.26, 0); return o; });
  return { G, tick(u) {
    const pat = bump(u, 0.02, 0.09) + bump(u, 0.09, 0.16) + bump(u, 0.88, 0.94) + bump(u, 0.94, 1), patting = 1 - S(0.16, 0.2, u) + S(0.84, 0.88, u);
    const bark = bump(u, 0.6, 0.65) + bump(u, 0.66, 0.71), watch = env(u, 0.33, 0.38, 0.84, 0.88);
    const fill = kf(u, [[0, 8], [0.2, 8], [0.56, 0], [0.86, 0], [0.9, 8], [1, 8]]);
    segs.forEach((o, i) => { const k = min(1, max(0, fill - i)); mix(o, OFF, fill < 3 ? '#ff5a4a' : ON, k); o.scale.set(0.75 + 0.3 * k, 0.75 + 0.3 * k, 0.7); });
    const y = 0.5 - 0.035 * pat + 0.1 * bark + 0.008 * sin(u * TAU * 4);
    body.position.set(0, y, 0); head.position.y = 0.58 - 0.03 * pat; head.rotation.set(-0.1 * bark, 0.55 * watch, 0.08 * watch * sin(u * TAU * 2));
    jaw.position.y = -0.125 - 0.09 * min(1, bark); jaw.rotation.x = 0.3 * bark; maw.scale.y = max(0.9, min(1.2, bark * 1.2));
    ears.forEach(({ g, s }) => { g.rotation.z = s * (0.12 + 0.5 * bark); });
    tail.rotation.z = 0.3 * sin(u * TAU * 14) * patting;
    eyes.forEach((e) => e.look(0.5 * watch, 0.5 * patting * (1 - watch), blink(u, 7, 0.27, 0.45, 0.79) * (1 - 0.75 * min(1, pat) * patting)));
    legs.forEach((l) => { place(l.r, [l.x * 0.85, y - 0.2, l.z], [l.x, 0.07, l.z]); l.f.position.set(l.x + 0.02, 0.07, l.z); });
    waves.forEach((o) => show(o, min(1, bark * 1.3)));
    // the computer stops dead with its hand in the air; the restart brings it back
    const stuck = S(0.2, 0.23, u) * (1 - S(0.68, 0.71, u)), blank = env(u, 0.69, 0.72, 0.77, 0.8);
    size(glad, 1 - S(0.19, 0.21, u) + S(0.79, 0.82, u)); size(hung, S(0.21, 0.23, u) * (1 - S(0.68, 0.7, u))); mix(scr, '#123a5c', '#2f4fd0', stuck); scr.material.color.lerp(C2.set('#0a0d14'), blank);
    const h = L3([PX + 0.78, 1.62, 0.1], [PX + 0.06, 1.5 - 0.09 * pat + (y - 0.5), 0.1], patting), sh = [BX - 0.47, 0.98, 0.05], el = [(h[0] + sh[0]) / 2 + 0.12, 1.62 + 0.08 * patting, 0.05];
    place(up, sh, el); place(lo, el, h); elbow.position.set(...el); hand.position.set(...h);
    show(re, pop(0.68, 0.86, u, 0.04)); re.rotation.z = -TAU * 1.5 * S(0.69, 0.85, u);
  } };
}
sketch('watch-pup-firmware--rev', pup, 1.34, 1.04, 0, 7);

// ================= firmware: the brick tortoise, on a line of others that went the same way
const SKIN = '#8cc25a', SKIN2 = '#5f9143';
function bricked(G) {
  const B = free(grp(G)), sh = grp(B, 0, 0.52, 0); bx(sh, '#b4523c', 1.15, 0.52, 0.66, 0, 0, 0); for (const x of [-0.36, 0.02, 0.4]) bx(sh, '#6a281e', 0.22, 0.02, 0.38, x - 0.02, 0.263, 0);
  const win = grp(sh, 0, 0, 0.335); bx(win, INK, 0.86, 0.22, 0.02, 0, 0, 0); const cells = [...Array(8)].map((_, i) => own(bx(win, '#5be08a', 0.08, 0.14, 0.02, -0.35 + i * 0.1, 0, 0.012)));
  const H = grp(B); ball(H, SKIN, 0.2, 0, 0, 0, 1.25, 1, 1);
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.1, 0.09, s * 0.15); ball(e, PALE, 0.095, 0, 0, 0); ball(e, INK, 0.058, 0.07, -0.005, s * 0.04); bx(H, SKIN2, 0.19, 0.05, 0.12, 0.12, 0.18, s * 0.16).rotation.z = -0.12; ball(H, '#f2c83a', 0.07, 0.02, -0.06, s * 0.17, 1.4, 0.8, 0.6); return e; }); rod(H, INK, [0.2, -0.07, -0.1], [0.2, -0.07, 0.1], 0.014);
  const legs = [-1, 1].flatMap((a) => [-1, 1].map((s) => { const g = grp(B, a * 0.38, 0.34, s * 0.24); rod(g, SKIN, [0, 0.02, 0], [0, -0.24, 0], 0.11); ball(g, SKIN2, 0.12, 0.03, -0.27, 0, 1.2, 0.55, 1); return { g, ph: a * s }; }));
  return { B, cells, win, pose(tuck, walk, ph, shut) { const drop = S(0.35, 1, tuck); B.position.y = -0.26 * drop; H.position.set(0.76 - 0.55 * S(0, 0.6, tuck), 0.52, 0); H.visible = tuck < 0.6; legs.forEach(({ g, ph: q }) => { g.position.y = 0.34 + 0.24 * tuck; g.visible = tuck < 0.95; g.rotation.z = 0.35 * walk * sin(ph + (q > 0 ? 0 : PI)); }); win.scale.y = max(0.001, 1 - shut); win.visible = shut < 0.98; }, blink(k) { eyes.forEach((e) => { e.scale.y = k; }); } };
}
function tortoise() {
  const G = new THREE.Group(), X = [-1.6, -0.76, 0.91], K = 0.86, STEP = 0.4175;
  const belt = free(grp(G)); bx(belt, '#39406a', 3.36, 0.14, 1.0, 0, -0.08, 0); const slats = [...Array(8)].map(() => bx(belt, '#59628c', 0.05, 0.02, 0.98, 0, 0, 0));
  const old = bricked(G), now = bricked(G), next = bricked(G);
  for (const q of [old, now, next]) q.B.scale.setScalar(K);
  const place3 = (x, y, d = 0) => [x * cos(0.55) + d * sin(0.55), y, -x * sin(0.55) + d * cos(0.55)];
  const holder = (x, y) => { const g = free(grp(G, ...place3(x, y, 0.6))); g.rotation.set(-0.32, 0.55, 0, 'YXZ'); return g; };
  const cx = X[1] * cos(0.55); const dh = holder(cx, 1.5), dn = arrow(dh, '#7fd8ff', 0.66); dn.rotation.z = -PI / 2; const xx = cross(holder(cx, 1.44), '#ff3b30', 0.85);
  return { G, tick(u) {
    const go = S(0.8, 0.98, u), run = bump(u, 0.8, 0.98);
    slats.forEach((s, i) => { const x = ((i * STEP + go * (X[2] - X[1]) + 0.2) % (8 * STEP)) - 4 * STEP, k = S(0, 0.2, 4 * STEP - 0.03 - Math.abs(x)); s.position.x = x; s.scale.set(max(k, 0.001), 1, 1); s.visible = k > 0.05; });
    old.B.position.x = X[2] + go * 0.7; const og = 1 - S(0.35, 0.7, go); old.pose(1, 0, 0, 1); size(old.B, og * K); old.B.position.y *= og * K;
    const tuck = S(0.5, 0.6, u); now.B.position.x = L(X[1], X[2], go); now.pose(tuck, 0, 0, S(0.63, 0.65, u)); now.B.position.y *= K; now.blink(blink(u, 7, 0.08, 0.3));
    const n = floor(S(0.12, 0.38, u) * 4.99), red = u > 0.42; now.cells.forEach((c, i) => { c.visible = i < n && u < 0.63; c.material.color.set(red ? '#ff3b30' : '#5be08a'); });
    const ng = S(0.12, 0.42, go); next.B.position.x = L(X[0], X[1], go); next.pose(0, run, u * TAU * 14, 0); size(next.B, ng * K); next.cells.forEach((c) => { c.visible = false; });
    show(dn, pop(0.07, 0.42, u)); dn.position.y = -0.08 * sin(u * TAU * 12);
    show(xx, pop(0.43, 0.77, u)); xx.position.x = 0.04 * sin(u * TAU * 30) * env(u, 0.43, 0.44, 0.49, 0.52);
  } };
}
sketch('tortoise-firmware--rev', tortoise, 1.5, 0.66, 0, 7);

// ================= firmware: the snail whose shell is a coin cell
function snail() {
  const { G, R } = stage(), SK = '#a9e8b8', paints = [], P = (o, c, keep = 0) => { own(o); paints.push([o, c, keep]); return o; };
  const B = grp(R, -0.52, 0, 0), foot = grp(B); P(ball(foot, SK, 0.2, 0, 0.14, 0, 3.3, 0.7, 1.3), SK);
  const neck = grp(B, 0.6, 0.18, 0.06); P(rod(neck, SK, [0, 0, 0], [0.14, 0.3, 0], 0.15, 0.13), SK); P(ball(neck, SK, 0.19, 0.16, 0.34, 0), SK);
  const stalks = [-1, 1].map((s) => { const g = grp(neck, 0.16 + s * 0.07, 0.45, 0); P(rod(g, SK, [0, 0, 0], [s * 0.03, 0.29, 0], 0.035), SK); const q = eye(g, [s * 0.03, 0.29, 0.03], 0.1); q.e.children.forEach((o, i) => P(o, i ? INK : '#f4f6ff', i ? 0 : 0.45)); return { g, q, s }; });
  const shell = grp(B, -0.1, 0.84, 0), put = (o, c, keep) => P(o, c, keep);
  put(disc(shell, '#8b94a8', 0.68, 0.2, 0, 0, 0), '#8b94a8', 0.4); put(disc(shell, '#d5dbe6', 0.6, 0.26, 0, 0, 0), '#d5dbe6', 0.45); put(ring(shell, '#eef2f8', 0.66, 0.035, 0, 0, 0.09), '#eef2f8', 0.45);
  const DK = '#3d4558'; put(bx(shell, DK, 0.36, 0.1, 0.02, 0, 0.3, 0.135), DK, 0.3); put(bx(shell, DK, 0.1, 0.36, 0.02, 0, 0.3, 0.135), DK, 0.3);
  text(shell, 'CR2032', DK, 0.0395, 0, -0.27, 0.135).children.forEach((o) => put(o, DK, 0.3));
  const hand = grp(shell, 0, 0, 0.17); rod(hand, '#ff4a3a', [0, -0.08, 0], [0, 0.52, 0], 0.04, 0.02); ball(hand, '#ff4a3a', 0.075, 0, 0, 0);
  // the computer it belongs to
  const M = grp(R, 1.02, 0, -0.1), CS = '#7f8ba0'; bx(M, CS, 0.82, 0.64, 0.14, 0, 0.72, 0); bx(M, CS, 0.12, 0.3, 0.1, 0, 0.28, -0.02); bx(M, CS, 0.46, 0.07, 0.3, 0, 0.04, 0);
  const scr = own(bx(M, '#7fe3ff', 0.7, 0.5, 0.02, 0, 0.73, 0.075)); const pic = free(grp(M, 0, 0.73, 0.09)); for (const x of [-0.13, 0.13]) bx(pic, '#12425c', 0.08, 0.14, 0.01, x, 0.07, 0); bx(pic, '#12425c', 0.22, 0.045, 0.01, 0, -0.12, 0); for (const x of [-0.12, 0.12]) bx(pic, '#12425c', 0.045, 0.06, 0.01, x, -0.09, 0);
  return { G, tick(u) {
    const off = S(0.26, 0.31, u) * (1 - S(0.78, 0.83, u)), dark = env(u, 0.27, 0.34, 0.79, 0.84);
    mix(scr, '#7fe3ff', '#0a0f18', off); size(pic, 1 - S(0.255, 0.28, u) + S(0.81, 0.835, u));
    paints.forEach(([o, c, keep]) => mix(o, c, '#1a2a44', dark * (0.72 - keep)));
    const creep = sin(u * TAU * 5); foot.scale.set(1 + creep * 0.04, 1 - creep * 0.05, 1); neck.position.x = 0.6 + creep * 0.02; neck.rotation.z = -creep * 0.04 - 0.1 * dark;
    const start = bump(u, 0.27, 0.36); stalks.forEach(({ g, q, s }) => { g.rotation.z = sin(u * TAU * 3 + s) * 0.08; q.look(L(0.9, 0.2, bump(u, 0.45, 0.7)), 0.1, blink(u, 7, 0.12, 0.44, 0.7) * (1 + 0.15 * start)); });
    shell.rotation.z = creep * 0.012;
    const n = u * 12, i = floor(n), t = i + S(0.35, 0.75, n - i); hand.rotation.z = -t * TAU / 12;
  } };
}
sketch('coin-snail-firmware--rev', snail, 1.19, 0.82, 0, 7);

// ================= firmware: the chip that will not come off
function barnacle() {
  const G = new THREE.Group(), a = '#e8dcc0', AG = '#d5dae8';
  bx(G, '#1d3b2a', 2.3, 2.0, 0.08, -0.25, 0, -0.1); for (const x of [-1.22, 0.72]) for (const y of [-0.8, 0.8]) ball(G, '#3f7a55', 0.07, x, y, -0.05);
  const B = grp(G, -0.35, 0, 0); bx(B, '#2a2f3f', 1.2, 1.2, 0.1, 0, 0, -0.01);
  const body = add(B, new THREE.CylinderGeometry(0.66, 0.8, 0.36, 4), a, 0, 0, 0.21); body.rotation.set(PI / 2, PI / 4, 0);
  for (const s of [-1, 1]) for (const y of [-0.34, 0, 0.34]) { rod(B, AG, [s * 0.48, y, 0.2], [s * 0.82, y, 0.2], 0.07); ball(B, AG, 0.071, s * 0.82, y, 0.2); rod(B, AG, [s * 0.82, y, 0.2], [s * 0.82, y, -0.05], 0.07); ball(B, '#aab2c4', 0.13, s * 0.82, y, -0.05, 1, 1, 0.6); }
  add(B, new THREE.CircleGeometry(0.36, 28), '#23101c', 0, 0, 0.4); ring(B, '#ffc23d', 0.36, 0.06, 0, 0, 0.44);
  const E = grp(B, 0, 0, 0.36); ball(E, '#ffffff', 0.3, 0, 0, 0.06, 1, 1, 0.55); const iris = grp(E); ball(iris, '#f07a12', 0.17, 0, 0, 0.21, 1, 1, 0.3); ball(iris, INK, 0.1, 0, 0, 0.25, 1, 1, 0.3); ball(iris, '#ffffff', 0.04, 0.06, 0.06, 0.28);
  const floorY = -1.29; free(bx(G, '#4a5064', 3.1, 0.06, 0.7, 0.1, floorY, 0.05));
  const BX = 1.42, bot = free(grp(G, BX, -1.02, 0)); bx(bot, '#9aa3b8', 0.5, 0.48, 0.34, 0, 0, 0); ball(bot, '#9aa3b8', 0.25, 0, 0.24, 0, 1, 0.8, 0.68);
  const beyes = [-1, 1].map((s) => eye(bot, [s * 0.12, 0.24, 0.17], 0.1)), brows = [-1, 1].map((s) => bx(bot, '#e8332f', 0.2, 0.055, 0.05, s * 0.12, 0.38, 0.22));
  const boom = free(grp(G)), sleeve = rod(boom, '#7d869e', [0, 0, 0], [0, 1, 0], 0.095), inner = rod(boom, '#c6cbdb', [0, 0, 0], [0, 1, 0], 0.055);
  const br = free(grp(G)); bx(br, '#d88a3a', 0.72, 0.2, 0.26, 0, 0, 0); bx(br, '#f0ab58', 0.72, 0.05, 0.27, 0, 0.11, 0); ball(br, '#7d869e', 0.1, 0.1, 0.17, 0);
  const bristles = [...Array(7)].map((_, i) => { const g = grp(br, -0.3 + i * 0.1, -0.09, 0); rod(g, '#f4f7ff', [0, 0, 0], [(i - 3) * 0.012, -0.27, 0], 0.05, 0.035); return g; });
  const lost = [...Array(7)].map(() => { const g = free(grp(G)); rod(g, '#f4f7ff', [0, 0.12, 0], [0, -0.12, 0], 0.045, 0.032); return g; });
  // scrubs up and down across the chip, rests, scrubs again, gives up; then fetches a new brush from behind the board
  const PATH = [[0, 0.95, 0.62, 0.95], [0.06, 0.95, 0.62, 0.95], [0.13, -0.35, 0.8, 0.95], [0.6, -0.35, 0.8, 0.95], [0.68, 1.12, -0.12, 0.95], [0.78, 1.12, -0.3, 0.95], [0.82, 1.45, 0.1, 0.3], [0.855, 1.45, 0.25, -0.5], [0.895, 0.42, 0.3, -0.5], [0.915, 0.42, 0.3, -0.5], [0.95, 1.45, 0.4, -0.5], [0.975, 1.45, 0.5, 0.3], [1, 0.95, 0.62, 0.95]];
  const at = (u) => { let i = 0; while (i < PATH.length - 2 && u > PATH[i + 1][0]) i++; const p = PATH[i], q = PATH[i + 1], k = S(p[0], q[0], u); return [1, 2, 3].map((j) => L(p[j], q[j], k)); };
  return { G, tick(u) {
    const scrub = env(u, 0.13, 0.18, 0.55, 0.6), [px, py, pz] = at(u), ph = u * TAU * 11;
    const x = px + 0.42 * sin(ph) * scrub, y = py - scrub * (0.52 - 0.28 * sin(u * TAU * 4.3 + 0.6)), z = pz;
    br.position.set(x, y, z); br.rotation.z = -0.1 * cos(ph) * scrub - 0.35 * env(u, 0.64, 0.7, 0.76, 0.8);
    bristles.forEach((g, i) => { const j = (i * 3) % 7, t = 0.26 + j * 0.045, gone = u > t && u < 0.905 ? 1 : 0; g.visible = !(gone && i !== 2); g.scale.y = i === 2 && gone ? 0.6 : 1; g.rotation.z = -0.35 * cos(ph) * scrub; const k = min(1, max(0, (u - t) / 0.13)), q = lost[i], on = i !== 2 && k > 0 && k < 1; q.visible = on; if (on) { const p = at(t), a0 = t * TAU * 11, sx = p[0] + 0.42 * sin(a0); q.position.set(sx + (i - 3) * (0.1 + 0.16 * k), L(0.2, floorY + 0.12, k * k) + 0.35 * sin(PI * k) * 0.6, 1.15); q.rotation.z = (i % 2 ? 4 : -4) * k; size(q, 1 - S(0.85, 1, k)); } });
    const from = new THREE.Vector3(BX, -0.76, 0), to = new THREE.Vector3(x + 0.1, y + 0.17, z), v = to.clone().sub(from), len = v.length(), dir = v.normalize(), q0 = new THREE.Quaternion().setFromUnitVectors(UP, dir);
    for (const [o, s, e] of [[sleeve, 0, len * 0.55], [inner, len * 0.45, len]]) { o.position.copy(from).addScaledVector(dir, (s + e) / 2); o.quaternion.copy(q0); o.scale.y = max(0.001, e - s); }
    const angry = env(u, 0.12, 0.2, 0.58, 0.64), sag = env(u, 0.64, 0.7, 0.77, 0.81);
    bot.position.y = -1.02; bot.position.x = BX + 0.025 * sin(ph * 2) * scrub; bot.rotation.z = 0.12 * angry - 0.1 * sag; brows.forEach((q, i) => { q.rotation.z = (i ? 1 : -1) * (0.5 * angry - 0.5 * sag); });
    beyes.forEach((e) => e.look(-0.8 * (1 - sag), 0.7 - 1.4 * sag, 1 - 0.45 * sag));
    // the eye never shuts: it only follows the brush
    iris.position.set(max(-0.11, min(0.11, (x + 0.35) * 0.2)), max(-0.1, min(0.1, y * 0.2)), -0.02);
  } };
}
sketch('barnacle-firmware--rev', barnacle, 1.55, -0.08, 1, 7);

// ================= firmware: the F2 key
function f2() {
  const { G, R } = stage(), KEY = '#c3cedb';
  const base = grp(R); bx(base, '#2c5a42', 1.5, 0.12, 1.3, 0, 0.72, 0); bx(base, '#1d3f2e', 1.42, 0.68, 1.22, 0, 0.34, 0);
  const W = 0.43; for (const s of [-1, 1]) { bx(base, '#3f7f5e', 0.09, 0.07, 1.0, s * (W + 0.035), 0.8, 0.02); bx(base, '#3f7f5e', 0.95, 0.07, 0.09, 0, 0.8, 0.02 + s * (W + 0.035)); }
  bx(base, '#07100c', W * 2, 0.02, W * 2, 0, 0.785, 0.02);
  const K = free(grp(R, 0, 0, 0.02)), cap = grp(K); const shell = add(cap, new THREE.CylinderGeometry(0.46, 0.565, 0.74, 4), KEY, 0, 0.37, 0); shell.rotation.y = PI / 4; const lid = add(cap, new THREE.CylinderGeometry(0.4, 0.46, 0.06, 4), '#ffffff', 0, 0.76, 0); lid.rotation.y = PI / 4;
  const front = grp(cap, 0, 0.37, 0.365); front.rotation.x = -0.1; text(front, 'F2', '#1d2a36', 0.062, 0, -0.13, 0.005); const eyes = [-0.13, 0.13].map((x) => eye(front, [x, 0.2, -0.02], 0.095));
  // the hand: a white glove, flat, coming down from the upper right
  const H = free(grp(R)), W0 = '#f7f3e6', W1 = '#d8d2c0'; ball(H, W0, 0.32, 0, 0.1, 0, 1.15, 0.42, 1); for (let i = 0; i < 4; i++) { const z = -0.24 + i * 0.16; rod(H, W0, [-0.2, 0.09, z], [-0.58 + 0.05 * Math.abs(i - 1.6), 0.07, z * 1.15], 0.082, 0.075); ball(H, W0, 0.076, -0.58 + 0.05 * Math.abs(i - 1.6), 0.07, z * 1.15); } rod(H, W0, [0.02, 0.09, 0.22], [-0.16, 0.07, 0.46], 0.085, 0.075); ball(H, W0, 0.076, -0.16, 0.07, 0.46); rod(H, W1, [0.3, 0.12, 0], [0.44, 0.17, 0], 0.2, 0.21); rod(H, '#3a6fc0', [0.42, 0.16, 0], [0.78, 0.3, 0], 0.17, 0.19);
  const slap = burst(mark(R, 0, 0.98, 0.75), 6, (g, i) => { const o = outline(g, '#ffe14a', [[-0.1, -0.035], [0.1, -0.035], [0.1, 0.035], [-0.1, 0.035]]); o.rotation.z = 0.45 + i / 5 * (PI - 0.9); }, 0.92, 0, 0.45, PI - 0.45);
  const TOP = 0.8;
  return { G, tick(u) {
    // up, a look round, down; the hand lands on the empty hole. Then once more, quicker
    const upK = env(u, 0.05, 0.1, 0.315, 0.345) + env(u, 0.57, 0.61, 0.735, 0.765), jump = bump(u, 0.05, 0.12) + bump(u, 0.57, 0.63);
    cap.position.y = L(-0.03, TOP, upK) + 0.05 * jump; cap.visible = upK > 0.001 && cap.position.y > 0.02; cap.scale.set(1 - 0.05 * jump, 1 + 0.06 * jump, 1 - 0.05 * jump);
    const look = kf(u, [[0.1, 0], [0.14, -0.9], [0.19, -0.9], [0.23, 0.9], [0.62, 0.9], [0.64, -0.8], [0.68, -0.8], [0.7, 0.9], [1, 0.9]]), scared = env(u, 0.27, 0.29, 0.34, 0.36) + env(u, 0.7, 0.715, 0.76, 0.78);
    eyes.forEach((e) => { e.look(look, 0.2 + 0.7 * scared, 1 + 0.15 * scared); }); cap.rotation.y = 0.16 * look * (1 - scared) * S(0.9, 1, upK);
    const hit = S(0.32, 0.365, u) - S(0.46, 0.55, u) + S(0.74, 0.785, u) - S(0.88, 0.97, u), aim = env(u, 0.24, 0.3, 0.32, 0.36) + env(u, 0.66, 0.72, 0.74, 0.78);
    const b = bump(u, 0.365, 0.39) + bump(u, 0.785, 0.81), feel = (env(u, 0.4, 0.42, 0.45, 0.47) + env(u, 0.82, 0.84, 0.87, 0.89)) * sin(u * TAU * 22);
    H.position.set(L(0.72, 0.12, hit) + 0.03 * feel, L(1.72, 0.835, hit) + 0.12 * aim + 0.02 * sin(u * TAU * 3) * (1 - hit) + 0.05 * b, 0.02); H.rotation.z = L(-0.5, 0, hit) - 0.2 * aim; H.rotation.y = 0.1 * feel;
    slap(S(0.36, 0.45, u) + S(0.78, 0.87, u) * (u > 0.5 ? 1 : 0) - (u > 0.5 ? 1 : 0));
    base.position.y = 0; base.scale.y = 1 - 0.02 * b;
  } };
}
sketch('f2-key-firmware', f2, 1.35, 1.12, 0, 6);

// ================= vmm: grandpa, an old network card with somebody younger inside
function costume() {
  const { G, R } = stage(), OLD = '#7d9474', OLD2 = '#5d7058', BR = '#e0b84a', GREY = '#e9e6dd', CY = '#38e8ff', NEW = '#f4f8ff', BK = '#11172c';
  const P = grp(R, 0.08, 0, 0), B = grp(P, 0, 0.26, 0), WD = 1.5, HT = 2.1, Hw = 0.6, y0 = 0.15, y1 = 1.2, D = 0.5;
  // a box with a big opening in its belly
  bx(B, BK, WD - 0.06, HT - 0.06, 0.05, 0, HT / 2, -D / 2); for (const s of [-1, 1]) bx(B, OLD2, 0.08, HT, D, s * (WD / 2 - 0.04), HT / 2, 0); for (const y of [0.04, HT - 0.04]) bx(B, OLD2, WD, 0.08, D, 0, y, 0);
  bx(B, OLD, WD, HT - y1, 0.08, 0, (HT + y1) / 2, D / 2); bx(B, OLD, WD, y0, 0.08, 0, y0 / 2, D / 2); for (const s of [-1, 1]) bx(B, OLD, WD / 2 - Hw, y1 - y0, 0.08, s * (WD / 2 + Hw) / 2, (y0 + y1) / 2, D / 2);
  for (let i = 0; i < 9; i++) bx(B, BR, 0.09, 0.15, 0.1, -0.56 + i * 0.14, 0.05, D / 2 + 0.01);
  bx(B, '#aab0b8', 0.09, HT + 0.2, D * 0.8, -WD / 2 - 0.04, HT / 2 + 0.1, 0); bx(B, '#aab0b8', 0.28, 0.08, D * 0.8, -WD / 2 - 0.14, HT + 0.2, 0);
  const F = D / 2 + 0.04, eyes = [-0.27, 0.27].map((x) => eye(B, [x, 1.75, F + 0.02], 0.13)); for (const x of [-0.27, 0.27]) ring(B, BR, 0.2, 0.032, x, 1.75, F + 0.06); rod(B, BR, [-0.08, 1.78, F + 0.06], [0.08, 1.78, F + 0.06], 0.026);
  const brows = [-1, 1].map((k) => { const b = grp(B, k * 0.29, 2.0, F + 0.03); rod(b, GREY, [-0.14, 0, 0], [0.14, 0, 0], 0.05); return b; });
  const stache = grp(B, 0, 1.43, F + 0.05); for (const k of [-1, 1]) { tube(stache, GREY, [[0, 0.02, 0], [k * 0.2, 0.05, 0.02], [k * 0.4, -0.02, 0], [k * 0.5, -0.15, 0]], 0.075); ball(stache, GREY, 0.12, k * 0.13, -0.01, 0, 1.3, 0.85, 0.7); }
  const door = grp(B, Hw, 0, F); bx(door, '#48584a', Hw * 2, y1 - y0, 0.05, -Hw, (y0 + y1) / 2, 0.03); text(door, 'NE2000', '#e8e2c8', 0.044, -Hw, 0.7, 0.065); ball(door, BR, 0.05, -Hw * 2 + 0.12, 0.38, 0.08);
  // the young one inside, on its wheel
  const IN = grp(B, 0, 0, 0.02), WY = 0.42, wheel = grp(IN, 0.02, WY, -0.06); ring(wheel, '#1c9fc4', 0.26, 0.04, 0, 0, 0); for (let i = 0; i < 3; i++) rod(wheel, '#1c9fc4', [-0.25 * cos(i * PI / 3), -0.25 * sin(i * PI / 3), 0], [0.25 * cos(i * PI / 3), 0.25 * sin(i * PI / 3), 0], 0.022);
  rod(IN, '#8d9ac0', [0.02, 0.08, -0.16], [0.02, 0.8, -0.16], 0.04);
  const box = grp(IN, 0, 0.92, 0); bx(box, NEW, 0.66, 0.4, 0.26, 0, 0, 0); bx(box, '#0d1226', 0.54, 0.27, 0.02, 0, 0, 0.135); const ne = [-0.13, 0.13].map((x) => bx(box, CY, 0.11, 0.14, 0.02, x, 0.0, 0.15));
  const pl = [-1, 1].map((k) => ({ k, a: link(IN, NEW, 0.045), b: link(IN, NEW, 0.042), f: ball(IN, '#ff9a3c', 0.085, 0, 0, 0, 1.4, 0.7, 1) }));
  const feet = [-1, 1].map((k) => ({ k, r: link(P, BR, 0.06), f: ball(P, BR, 0.14, 0, 0, 0, 1.4, 0.6, 1.3) }));
  return { G, tick(u) {
    const walk = env(u, 0, 0.03, 0.22, 0.26) + env(u, 0.86, 0.89, 0.97, 1), ph = u * TAU * 8, open = S(0.33, 0.42, u) - S(0.76, 0.83, u), caught = env(u, 0.6, 0.63, 0.78, 0.82);
    P.position.x = 0.08 + kf(u, [[0, 0.06], [0.25, -0.06], [0.87, -0.06], [1, 0.06]]); B.position.y = 0.26 + 0.04 * walk * Math.abs(sin(ph)); B.rotation.z = 0.035 * walk * sin(ph);
    feet.forEach(({ k, r, f }) => { const up = 0.13 * walk * max(0, sin(ph) * k); place(r, [k * 0.34, B.position.y + 0.06, 0], [k * 0.34, 0.08 + up, 0.03]); f.position.set(k * 0.34, 0.08 + up, 0.06); });
    door.rotation.y = 1.95 * open;
    const ang = -TAU * (5 * S(0.28, 0.63, u) + S(0.63, 0.8, u)); wheel.rotation.z = ang; box.position.y = 0.92 + 0.018 * sin(ang * 2);
    pl.forEach(({ k, a, b, f }) => { const q = ang + (k > 0 ? 0 : PI), z = 0.08, ft = [k * 0.13 + 0.05 * cos(q), WY + 0.15 * sin(q), z + 0.05], h = [k * 0.2, box.position.y - 0.17, z], n = [k * 0.36, (h[1] + ft[1]) / 2 + 0.05, z + 0.02]; place(a, h, n); place(b, n, ft); f.position.set(...ft); });
    ne.forEach((e) => { e.scale.set(1 + 0.25 * caught, blink(u, 7, 0.5, 0.7) * (1 + 0.45 * caught), 1); });
    eyes.forEach((e) => e.look(0.4 * walk * (u < 0.5 ? -1 : 1), -1 * env(u, 0.3, 0.36, 0.76, 0.82), blink(u, 7, 0.12, 0.29, 0.9) * (1 + 0.15 * env(u, 0.42, 0.46, 0.74, 0.8)))); brows.forEach((b) => { b.position.y = 2.0 + 0.05 * env(u, 0.4, 0.45, 0.76, 0.82); });
    stache.rotation.z = 0.06 * sin(ph) * walk; stache.position.y = 1.43 + 0.03 * bump(u, 0.82, 0.9);
  } };
}
sketch('b6-vmm-costume-vmm--rev', costume, 1.5, 1.28, 0, 7);

// ================= vmm: the guest crab moves house
function guestCase(p, x, flip) {
  const s = free(grp(p, x, 0, 0)), c = '#9aa39a', w = 0.84, d = 0.96, top = 1.1, lin = 0.84, dz = 0.38; s.scale.x = flip;
  bx(s, '#6d756d', w, 0.09, d, 0, 0.045, 0); bx(s, c, w, top - lin, d, 0, (top + lin) / 2, 0); bx(s, c, 0.07, lin - 0.09, d, -w / 2 + 0.035, (lin + 0.09) / 2, 0);
  for (const k of [-1, 1]) { bx(s, c, w, lin - 0.09, d / 2 - dz, 0, (lin + 0.09) / 2, k * (dz + d / 2) / 2); bx(s, INK, w - 0.08, lin - 0.09, 0.012, 0.02, (lin + 0.09) / 2, k * (dz - 0.006)); } bx(s, INK, 0.012, lin - 0.09, dz * 2, -w / 2 + 0.076, (lin + 0.09) / 2, 0); bx(s, INK, w - 0.08, 0.012, dz * 2, 0.02, lin - 0.006, 0);
  const scr = own(bx(s, '#12241a', 0.66, 0.6, 0.02, 0, 0.6, d / 2 + 0.005)), f = grp(s, 0, 0.6, d / 2 + 0.025); for (const x1 of [-0.14, 0.14]) bx(f, '#6ff0a0', 0.1, 0.17, 0.02, x1, 0.09, 0); bx(f, '#6ff0a0', 0.24, 0.07, 0.02, 0, -0.17, 0); for (const x1 of [-0.17, 0.17]) bx(f, '#6ff0a0', 0.09, 0.08, 0.02, x1, -0.1, 0);
  return { s, face(k) { size(f, k); f.scale.z = 1; scr.material.color.set('#0a0d0b').lerp(C2.set('#14402a'), k); }, squash(k) { s.scale.set(flip * (1 + 0.05 * k), 1 - 0.07 * k, 1 + 0.03 * k); } };
}
function guest() {
  const { G, R } = stage(), c1 = '#c4567c', c2 = '#8e3a60', c3 = '#f29bb0', CX = 1.08;
  const TURN = 0.5, A = guestCase(R, -CX, 1), Z = guestCase(R, CX, -1); A.s.rotation.y = -TURN; Z.s.rotation.y = TURN; // both ways in are turned a little to the eye
  const C = free(grp(R)), B = grp(C, 0, 0.32, 0);
  ball(B, c1, 0.25, 0, 0, 0, 0.9, 0.72, 1.2); ball(B, c3, 0.16, 0.1, -0.07, 0, 0.9, 0.6, 1.25);
  const tail = grp(B, -0.1, 0, 0); ball(tail, c3, 0.17, -0.09, 0, 0); ball(tail, c2, 0.13, -0.24, -0.03, 0); ball(tail, c3, 0.095, -0.35, -0.08, 0);
  const eyes = [-1, 1].map((k) => { const g = grp(B, 0.1, 0.12, k * 0.12); rod(g, c1, [0, 0, 0], [0.04, 0.28, k * 0.04], 0.045); const w = grp(g, 0.045, 0.33, k * 0.045); ball(w, PALE, 0.12, 0, 0, 0); ball(w, INK, 0.068, 0.075, 0.005, k * 0.012); return { g, w }; });
  // two raised pincers, one bigger than the other, held out in front of the way in
  const claws = [[1, 1.25], [-1, 0.95]].map(([k, z]) => { const g = grp(B, 0.14, -0.02, k * 0.2); rod(g, c2, [0, 0, 0], [0.2, 0, k * 0.2], 0.06); const h = grp(g, 0.22, 0.02, k * 0.24); ball(h, c3, 0.15 * z, 0, 0, 0, 0.75, 0.95, 1);
    tube(h, c3, [[0, 0.07 * z, k * 0.08 * z], [0.02, 0.21 * z, k * 0.12 * z], [0.03, 0.31 * z, k * 0.05 * z]], 0.045 * z); ball(h, c3, 0.045 * z, 0.03, 0.31 * z, k * 0.05 * z);
    const j = grp(h, 0, 0.07 * z, -k * 0.07 * z); tube(j, c3, [[0, 0, 0], [0.02, 0.1 * z, -k * 0.06 * z], [0.03, 0.2 * z, -k * 0.035 * z]], 0.038 * z); ball(j, c3, 0.038 * z, 0.03, 0.2 * z, -k * 0.035 * z); return { g, j, k }; });
  const legs = [-1, 1].flatMap((k) => [0, 1].map((i) => { const g = grp(B, 0.08 - i * 0.12, -0.05, k * 0.17); rod(g, c1, [0, 0, 0], [0, 0.06, k * 0.13], 0.05); ball(g, c1, 0.05, 0, 0.06, k * 0.13); rod(g, c1, [0, 0.06, k * 0.13], [0, -0.25, k * 0.17], 0.045, 0.022); return { g, i, k }; }));
  // one move: k 0..1 across; the case it leaves goes dark, the one it backs into lights up
  return { G, tick(u) {
    const half = u < 0.5 ? 0 : 1, v = (u % 0.5) * 2, out = S(0.3, 0.4, v), hop = S(0.42, 0.66, v), back = S(0.68, 0.78, v);
    // where it sits, measured from the middle of a case along the way that case faces
    const spot = (side, d) => [side * (CX - d * cos(TURN)), 0, d * sin(TURN)], IN = 0.68, OUT = 1.02, me = half ? 1 : -1;
    const p = L3(spot(me, L(IN, OUT, out)), spot(-me, L(OUT, IN, back)), hop), scuttle = env(v, 0.3, 0.32, 0.38, 0.4) + env(v, 0.68, 0.7, 0.76, 0.78);
    C.position.set(p[0], 0.62 * sin(PI * hop) + 0.03 * Math.abs(sin(v * TAU * 5)) * scuttle, p[2]);
    // looks out, turns past the viewer in the air, and lands with its back to the other way in
    const yA = -TURN, yZ = -PI + TURN, turn = S(0.05, 0.95, hop); C.rotation.y = half ? L(yZ, yA, turn) : L(yA, yZ, turn);
    const crouch = bump(v, 0.38, 0.45) + bump(v, 0.64, 0.7), air = sin(PI * hop); B.position.y = 0.32 - 0.06 * crouch; B.scale.set(1, 1 - 0.1 * crouch, 1);
    A.face(half ? S(0.72, 0.8, v) : 1 - S(0.31, 0.38, v)); Z.face(half ? 1 - S(0.31, 0.38, v) : S(0.72, 0.8, v));
    const th = bump(v, 0.75, 0.84); (half ? A : Z).squash(th); (half ? Z : A).squash(0);
    eyes.forEach(({ g, w }, i) => { g.rotation.z = 0.05 * sin(u * TAU * 4 + i) + 0.2 * air; w.scale.y = blink(v, 3.5, 0.12, 0.92); });
    claws.forEach(({ g, j, k }) => { g.position.y = -0.02 + 0.1 * air + 0.012 * sin(u * TAU * 6 + k); g.rotation.z = 0.15 * bump(v, 0.82, 0.96); j.rotation.x = -k * (0.1 + 0.25 * max(0, sin(u * TAU * 6 + k))); });
    legs.forEach(({ g, i, k }) => { g.rotation.z = 0.4 * sin(v * TAU * 5 + (i + (k > 0 ? 1 : 0)) * PI) * scuttle; g.scale.y = 1 - 0.3 * air; });
  } };
}
sketch('hermit-guest--rev', guest, 1.42, 0.72, 0, 7);

/** n steps of walking: at progress w (0..1) the body has gone `body` steps and the two feet stand or swing; a standing foot never slides */
function walker(w, n) {
  const q = w * (n + 1), feet = [0, 0], lift = [0, 0];
  for (let i = 0; i <= n; i++) { const k = i % 2, from = feet[k], to = min(i + 1, n), t = min(1, max(0, q - i)); feet[k] = from + (to - from) * S(0, 1, t); if (t > 0 && t < 1) lift[k] = sin(Math.PI * t) * min(1, to - from); }
  return { body: q * n / (n + 1), feet, lift };
}

const eye7 = (p, at, r, look = [1, 0, 0], white = PALE, bar = false) => { const e = grp(p, ...at); ball(e, white, r, 0, 0, 0); ball(e, INK, r * 0.52, look[0] * r * 0.66, look[1] * r * 0.66, look[2] * r * 0.66, bar ? 0.8 : 1, bar ? 0.6 : 1, bar ? 1.35 : 1); return e; };
// ================= vmm: the stage horse, two performers in one cloth skin (their gap wider and the parcel bigger than before)
const CL = '#3f7fd8', CL2 = '#2c5aa8', PATCH = '#e85fa8', HOSE = '#f1ead8';
/** a performer's leg: hip in the cloth, knee, shoe on the floor */
function leg(p, x, z) { const g = grp(p); const thigh = link(g, CL2, 0.12), shin = link(g, HOSE, 0.085), knee = ball(g, CL2, 0.11, 0, 0, 0), bands = [0.35, 0.65].map(() => link(g, PATCH, 0.092)), shoe = ball(g, '#4a2b22', 0.12, 0, 0, 0, 1.6, 0.75, 1);
  return { x, set(hipY, foot, lift) { const hip = [x, hipY, z], ankle = [x + foot, 0.11 + 0.16 * lift, z], k = L3(hip, ankle, 0.5); k[0] += 0.07 + 0.1 * lift; place(thigh, hip, k); place(shin, k, ankle); knee.position.set(...k); bands.forEach((b, i) => { const f = 0.35 + 0.3 * i; place(b, L3(k, ankle, f), L3(k, ankle, f + 0.09)); }); shoe.position.set(x + foot + 0.07, 0.085 + 0.16 * lift, z); shoe.rotation.z = -0.25 * lift; } }; }
function half(front) {
  const g = new THREE.Group(), s = front ? 1 : -1;
  const body = grp(g, 0, 0.98, 0);
  ball(body, CL, 0.38, s * 0.08, 0, 0, 1.1, 0.95, 0.9);
  rod(body, CL, [s * 0.08, 0, 0], [-s * 0.34, 0, 0], 0.36, 0.34);
  // the open seam: hem, the dark inside and a row of fasteners
  const seam = grp(body); seam.userData.detached = true;
  const hem = add(seam, new THREE.TorusGeometry(0.34, 0.035, 8, 24), PALE, -s * 0.34, 0, 0); hem.rotation.y = Math.PI / 2;
  const hole = add(seam, new THREE.CylinderGeometry(0.31, 0.31, 0.02, 20), '#1b1020', -s * 0.345, 0, 0); hole.rotation.z = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(seam, '#ffd84a', 0.035, -s * 0.355, cos(a) * 0.34, sin(a) * 0.34); }
  ball(body, PATCH, 0.14, s * 0.06, 0.17, 0.28, 1.2, 1, 0.4); ball(body, PATCH, 0.12, -s * 0.06, 0.22, -0.27, 1, 1, 0.4);
  const legs = [leg(g, s * 0.22, 0.23), leg(g, -s * 0.18, -0.2)];
  // the cloth hangs: a loose skirt with a scalloped hem
  const skirt = grp(body, 0, -0.2, 0); skirt.scale.set(1.12, 1, 0.92);
  add(skirt, new THREE.CylinderGeometry(0.33, 0.4, 0.24, 24, 1, true), CL, 0, -0.06, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; const f = add(skirt, new THREE.ConeGeometry(0.105, 0.14, 4), i % 2 ? CL2 : CL, cos(a) * 0.39, -0.23, sin(a) * 0.39); f.rotation.x = Math.PI; }
  // the person inside, who only shows when the horse comes apart
  const man = grp(body); man.userData.detached = true;
  const face = grp(man); ball(face, '#f2b98c', 0.19, 0, 0, 0); ball(face, front ? '#6a3d1f' : '#1f1a22', 0.195, s * 0.045, 0.07, -0.03, 1, 0.95, 1.02);
  for (const k of [-1, 1]) { ball(face, '#ffffff', 0.05, -s * 0.165, 0.02, k * 0.075 + 0.02); ball(face, INK, 0.028, -s * 0.21, 0.02, k * 0.075 + 0.025); }
  rod(face, INK, [-s * 0.18, -0.08, -0.04], [-s * 0.18, -0.08, 0.08], 0.018);
  const arms = [-1, 1].map((k) => ({ k, a: link(man, front ? '#e8a23a' : '#4fbf74', 0.07), h: ball(man, '#f2b98c', 0.085, 0, 0, 0) }));
  let head = null, tail = null; const eyes = [], ears = [];
  if (front) {
    head = grp(body, 0.3, 0.16, 0);
    rod(head, CL, [0, 0, 0], [0.24, 0.46, 0], 0.2, 0.15);
    ball(head, CL, 0.23, 0.3, 0.55, 0, 1.15, 1, 0.95); rod(head, CL, [0.34, 0.52, 0], [0.64, 0.36, 0], 0.17, 0.15); ball(head, HOSE, 0.17, 0.66, 0.34, 0, 1, 0.95, 1);
    for (const k of [-1, 1]) { ball(head, INK, 0.035, 0.81, 0.38, k * 0.07); const e = grp(head, 0.24, 0.7, k * 0.12); rod(e, CL, [0, 0, 0], [-0.06, 0.28, k * 0.05], 0.085, 0.01); ears.push(e); eyes.push(eye7(head, [0.42, 0.66, k * 0.19], 0.105, [0.8, -0.2, k * 0.55])); }
    for (let i = 0; i < 6; i++) ball(head, PATCH, 0.1 - i * 0.004, 0.2 - i * 0.055, 0.82 - i * 0.13, 0, 1, 1, 0.6);
  } else {
    tail = [];
    let q = grp(body, -0.4, 0.14, 0);
    for (let i = 0; i < 7; i++) { ball(q, PATCH, 0.13 - i * 0.008, 0, 0, 0, 1, 1.15, 0.85); tail.push(q); q = grp(q, -0.075, -0.03 - 0.012 * i, 0); }
  }
  return { g, legs, head, tail, body, eyes, ears, man, face, arms, s };
}
function horse() {
  const G = new THREE.Group(), F = half(true), R = half(false); G.add(F.g, R.g);
  const P = grp(G); P.userData.detached = true; P.scale.setScalar(1.75); bx(P, '#ffd84a', 0.28, 0.24, 0.28, 0, 0, 0); bx(P, '#b0472f', 0.3, 0.05, 0.3, 0, 0, 0); bx(P, '#b0472f', 0.05, 0.26, 0.3, 0, 0, 0);
  const NEAR = 0.375, FAR = 1.12, N = 3;
  return { G, tick(u) {
    // three steps apart, the parcel thrown across, three steps back together
    const open = u < 0.5, w = open ? walker(S(0.08, 0.3, u) * 0.999999 + 0, N) : walker(S(0.73, 0.93, u), N);
    const gone = w.body / N, x = open ? L(NEAR, FAR, gone) : L(FAR, NEAR, gone), dir = open ? 1 : -1, step = (FAR - NEAR) / N;
    const fx = x, rx = -x;
    F.g.position.x = fx; R.g.position.x = rx;
    const br = sin(u * TAU * 4), crouch = bump(u, 0.31, 0.39), catchIt = bump(u, 0.56, 0.66);
    [F, R].forEach((h, k) => {
      const s = k ? -1 : 1, bodyY = 0.98 + 0.015 * br - 0.04 * (w.lift[0] + w.lift[1]) * 0.6 - 0.07 * (k ? catchIt : crouch);
      h.body.position.y = bodyY;
      h.legs.forEach((l, i) => { const off = (w.feet[i] - w.body) * step * dir * s; l.set(bodyY - 0.2, off, w.lift[i]); });
    });
    // two people lean out; one holds the parcel out, the other takes it in
    const peek = env(u, 0.29, 0.38, 0.66, 0.72), give = S(0.39, 0.47, u), take = S(0.54, 0.63, u);
    const inF = fx - 0.46, mid = 0.0, inR = rx + 0.46;
    const emerge = S(0.33, 0.4, u), stow = S(0.63, 0.69, u);
    const px = u < 0.39 ? L(fx - 0.18, inF, emerge) : u < 0.54 ? L(inF, mid, give) : u < 0.63 ? L(mid, inR, take) : L(inR, rx + 0.18, stow), py = 0.9 + 0.08 * bump(u, 0.5, 0.56), pz = 0.2 * emerge * (1 - S(0.61, 0.65, u)) + 0.02;
    P.position.set(px, py, pz); P.rotation.z = 0.15 * sin(u * TAU * 6) * peek;
    P.visible = u > 0.33 && u < 0.69;
    [F, R].forEach((q) => {
      const sg = q.s, out = L(0.08, 0.5, peek), world = q.g.position.x, by = q.body.position.y;
      q.man.visible = peek > 0.02;
      q.face.position.set(-sg * out, 0.02 + 0.18 * peek + 0.03 * sin(u * TAU * 5 + sg) * peek, 0.08 * peek); q.face.scale.setScalar(0.55 + 0.45 * peek);
      const reach = sg > 0 ? env(u, 0.33, 0.4, 0.56, 0.62) : env(u, 0.43, 0.52, 0.66, 0.7);
      q.arms.forEach(({ k, a, h: hand }) => {
        const sh = [-sg * (out - 0.2), -0.04, (0.08 + k * 0.17) * (0.4 + 0.6 * peek)];
        const holding = sg > 0 ? u < 0.56 : u >= 0.52;
        const to = holding ? [px + sg * 0.11 - world, py - by - 0.02, 0.2 + k * 0.17] : [mid + sg * 0.14 - world, -0.06, 0.2 + k * 0.17];
        const at = L3(sh, to, reach);
        place(a, sh, at); hand.position.set(...at);
      });
    });
    F.head.rotation.z = 0.07 * sin(u * TAU * 4 - 0.6) - 0.22 * crouch + 0.2 * bump(u, 0.38, 0.5) - 0.06;
    F.eyes.forEach((e) => { e.scale.y = blink(u, 6, 0.04, 0.63, 0.66); });
    F.ears.forEach((e, i) => { e.rotation.z = 0.18 * sin(u * TAU * 4 - 1.4 + i) + 0.3 * bump(u, 0.44, 0.6); });
    R.tail.forEach((q, i) => { q.rotation.x = 0.13 * sin(u * TAU * 4 - i * 0.55); q.rotation.z = -0.14 * bump(u, 0.58 + i * 0.008, 0.72 + i * 0.008) + 0.03 * sin(u * TAU * 8 - i * 0.5); });
  } };
}
sketch('horse-vmm--rev', horse, 1.95, 0.95, 0, 6);

// ================= vmm: the instant photo, a stack of blocks and its saved moment
const BLOCKS = [['#4f86e8', 0.66, 0.44, 0.52], ['#ffd45c', 0.56, 0.46, 0.46], ['#f0607a', 0.42, 0.34, 0.38]];
function snapshot() {
  const { G, R } = stage(), SX = -0.78, CX = 0.8, Y = [0.22, 0.67, 1.07];
  const face = (p, z, flat) => { if (!flat) return [-0.12, 0.12].map((x) => eye(p, [x, 0.05, z], 0.085)); for (const x of [-0.12, 0.12]) { bx(p, '#ffffff', 0.13, 0.13, 0.01, x, 0.05, z); bx(p, INK, 0.07, 0.07, 0.01, x, 0.05, z + 0.01); } return []; };
  const bl = BLOCKS.map(([c, w, h, d], i) => { const g = free(grp(R)); bx(g, c, w, h, d, 0, 0, 0); return g; }); const eyes = face(bl[1], 0.24);
  const mouth = free(grp(bl[1], 0, -0.1, 0.235)), glad = grp(mouth), oh = grp(mouth); bx(glad, INK, 0.16, 0.035, 0.02, 0, -0.02, 0); for (const x of [-0.09, 0.09]) bx(glad, INK, 0.035, 0.04, 0.02, x, 0.005, 0); ball(oh, INK, 0.055, 0, -0.01, 0, 1, 1.1, 0.4);
  // the camera, and the photo that comes up out of it
  const M = grp(R, CX, 0, 0), BODY = '#f2ede0'; bx(M, BODY, 0.92, 0.76, 0.5, 0, 0.45, 0); bx(M, '#3a4056', 0.96, 0.1, 0.54, 0, 0.07, 0); bx(M, '#20242f', 0.8, 0.03, 0.16, 0, 0.83, 0);
  disc(M, '#3a4056', 0.21, 0.1, -0.12, 0.43, 0.28); disc(M, '#7fb4e8', 0.13, 0.04, -0.12, 0.43, 0.34); const lamp = own(bx(M, '#cfd6e2', 0.2, 0.13, 0.04, 0.29, 0.68, 0.26)); bx(M, '#e8332f', 0.09, 0.09, 0.04, 0.32, 0.28, 0.26);
  const PH = free(grp(M)), paper = own(bx(PH, '#ffffff', 0.72, 0.78, 0.03, 0, 0, 0)); const back = own(bx(PH, '#26304a', 0.6, 0.6, 0.01, 0, 0.04, 0.02)); const pic = grp(PH, 0, 0.04, 0.03); pic.scale.set(0.44, 0.44, 0.3);
  BLOCKS.forEach(([c, w, h], i) => bx(pic, c, w, h, 0.02, 0, Y[i] - 0.63, 0)); const pf = grp(pic, 0, Y[1] - 0.63, 0.015); face(pf, 0, 1); bx(pf, INK, 0.18, 0.05, 0.01, 0, -0.12, 0.005);
  const fl = mark(R, CX + 0.29, 0.7, 0.7), flash = star(fl, '#ffffff', 1, 0, 0, 8, 0.2);
  const rw = mark(R, SX, 1.62, 0.3); const flip = grp(rw); flip.scale.x = -1; const back2 = reload(flip, '#7fd8ff', 0.62);
  // where each block ends up: [x, y, z, turn]
  const DOWN = [[SX - 0.2, 0.22, -0.2, 0], [SX + 0.46, 0.28, 0.4, -PI / 2], [SX - 0.1, 0.17, 0.62, PI]];
  return { G, tick(u) {
    const sway = env(u, 0.3, 0.42, 0.47, 0.49) * sin((u - 0.3) * TAU * 14) * S(0.28, 0.46, u);
    bl.forEach((g, i) => {
      const lean = 0.1 * sway * (i + 0.4), home = [SX + lean * 1.1, Y[i], 0], d = DOWN[i], k = i ? S(0.475, 0.575, u) : S(0.485, 0.54, u), b = S(0.74 + i * 0.04, 0.83 + i * 0.04, u);
      // falls outward first and then down; comes back up first and then in, the bottom one first
      const out = b > 0 ? 1 - S(0.4, 1, b) : S(0, 0.75, k), low = b > 0 ? 1 - S(0, 0.65, b) : k * k;
      g.position.set(L(home[0], d[0], out), L(home[1], d[1], low) + (i ? (i > 1 ? 0.34 : 0.12) * sin(PI * k) + 0.14 * sin(PI * b) : 0), L(0, d[2], out)); g.rotation.z = L(-lean * 0.35 * (i ? 1 : 0.2), d[3], k * (1 - b));
      g.scale.y = 1 + 0.03 * bump(u, 0.05, 0.1);
    });
    const down = env(u, 0.5, 0.56, 0.78, 0.82), worry = env(u, 0.38, 0.42, 0.8, 0.86);
    eyes.forEach((e) => e.look(u < 0.28 ? 0.6 * env(u, 0.13, 0.17, 0.25, 0.28) : 0.7 * sway * (1 - down), 0.1, blink(u, 7, 0.03, 0.27, 0.62, 0.96) * (1 + 0.2 * worry))); glad.visible = worry < 0.4; oh.visible = !glad.visible;
    show(flash, 0.95 * pop(0.085, 0.14, u, 0.02)); mix(lamp, '#cfd6e2', '#ffffff', bump(u, 0.08, 0.15)); 
    const out = S(0.14, 0.25, u) - S(0.92, 0.99, u), glowK = env(u, 0.66, 0.69, 0.82, 0.87) * (0.75 + 0.25 * cos(u * TAU * 21));
    PH.position.set(0, L(0.435, 1.2, out), 0); paper.material.color.set('#f1efe8').lerp(C2.set('#fff27a'), glowK);
    show(back2, pop(0.66, 0.85, u)); back2.rotation.z = -TAU * 1.5 * S(0.67, 0.88, u);
  } };
}
sketch('snapshot-stack-vmm', snapshot, 1.32, 0.98, 0, 7);

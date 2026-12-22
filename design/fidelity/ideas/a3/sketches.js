// Agent 3: silverfish, ant, kangaroo, cuckoo chick, jigsaw piece, moles, ducks. Every creature faces +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI, pulse = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)), head = (dx, dz) => Math.atan2(-dz, dx);
// an eye that looks mostly along +x and outward to the side s (-1 or 1)
function eye(p, x, y, z, r, s = z < 0 ? -1 : 1) { const g = grp(p, x, y, z); ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.6, 0, s * r * 0.3); return g; }
function extrude(p, c, shape, depth, z = 0) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, z - depth / 2); return add(p, g, c); }

// ---- silverfish: skitters to a book, bites a notch out of it, skitters back
function silverfish() {
  const G = new THREE.Group(), A = '#cfdcee', B = '#8fa4c8';
  bx(G, '#5a3426', 3.0, 0.12, 1.3, 0.1, -0.07, -0.15);
  const book = (x, z, h, c, w = 0.24) => { const g = grp(G, x, 0, z); bx(g, c, w, h, 0.55, 0, h / 2, 0); for (const y of [0.16, h - 0.16]) bx(g, '#e8c868', w + 0.02, 0.05, 0.57, 0, y, 0); return g; };
  [[-1.3, 0.9, '#7a2a30'], [-1.04, 1.02, '#2f5a48'], [-0.78, 0.82, '#6a3f86'], [-0.52, 0.95, '#9a5a22'], [-0.26, 0.88, '#2f4a7a']].forEach(([x, h, c]) => book(x, -0.52, h, c));
  book(1.42, 0.05, 1.0, '#9a2f36', 0.3);
  const notch = grp(G, 1.26, 0.27, 0.12); const bite = [[0, 0, 0.14], [0, 0.13, 0.09], [0, -0.11, 0.09]].map(([x, y, r]) => ball(notch, '#f0e8cc', r, x, y, 0.1, 0.35, 1, 1.9));
  const crumbs = [0, 1, 2, 3, 4].map(() => bx(G, '#f0e8cc', 0.07, 0.04, 0.07, 0, 0, 0));
  const F = grp(G), seg = [], N = 8;
  for (let i = 0; i < N; i++) { const g = grp(F); const k = 1 - i / (N + 1.2); ball(g, i % 2 ? B : A, 0.2 * k + 0.035, 0, 0, 0, 0.85, 0.62, 1.25); seg.push(g); }
  const H = seg[0]; for (const s of [-1, 1]) eye(H, 0.11, 0.1, s * 0.15, 0.095, s);
  const feel = [-1, 1].map((s) => { const f = grp(H, 0.15, 0.08, s * 0.08); tube(f, A, [[0, 0, 0], [0.2, 0.28, s * 0.1], [0.45, 0.38, s * 0.26], [0.6, 0.25, s * 0.42]], 0.022); return f; });
  const tail = grp(F); for (const s of [-1, 0, 1]) tube(tail, B, [[0, 0, 0], [-0.22, 0.04, s * 0.14], [-0.5, 0.02 + (s ? 0 : 0.06), s * 0.36]], 0.02);
  const legs = []; for (let i = 1; i < 4; i++) for (const s of [-1, 1]) { const g = grp(seg[i], 0, -0.02, s * 0.18); rod(g, B, [0, 0, 0], [0.04, -0.12, s * 0.2], 0.035, 0.015); legs.push([g, i + (s > 0 ? 1 : 0)]); }
  return { G, tick(u) {
    // 0-0.3 go right, 0.3-0.55 nibble, 0.55-0.62 turn, 0.62-0.9 go back, 0.9-1 turn
    const go = S(0.02, 0.3, u) - S(0.63, 0.9, u), x = -0.4 + 1.14 * go, t1 = S(0.54, 0.64, u), t2 = S(0.9, 1, u), turn = PI * t1 - PI * t2;
    const nib = pulse(0.3, 0.33, 0.51, 0.55, u), moving = 1 - nib;
    F.position.set(x, 0.19, 0.12); F.rotation.y = turn;
    seg.forEach((g, i) => { g.position.set(0.28 - i * 0.14, 0, moving * 0.13 * sin(u * TAU * 8 - i * 0.95) * (0.35 + i / N)); g.rotation.y = moving * 0.3 * cos(u * TAU * 8 - i * 0.95); });
    H.position.x += nib * 0.11 * max(0, sin(u * TAU * 16)); H.position.y = nib * 0.05 * sin(u * TAU * 16);
    tail.position.copy(seg[N - 1].position); tail.rotation.y = 0.3 * sin(u * TAU * 8 - 8);
    feel.forEach((f, i) => { f.rotation.z = 0.22 * sin(u * TAU * 5 + i * 2) + 1.25 * pulse(0.2, 0.29, 0.53, 0.6, u); });
    legs.forEach(([g, i]) => { g.rotation.y = 0.6 * moving * sin(u * TAU * 16 + i * 2); });
    const ate = S(0.34, 0.5, u) * (1 - S(0.94, 0.99, u)); bite.forEach((b, i) => { b.visible = ate > i * 0.3 + 0.05; });
    crumbs.forEach((c, i) => { const k = (u * 8 + i / 5) % 1; c.visible = nib > 0.5; c.position.set(1.2 - 0.3 * k, 0.3 * (1 - k * k), 0.32 + (i - 2) * 0.09); c.rotation.set(k * 4, k * 3, 0); });
  } };
}

// ---- ant under a tower: it steps out, the tower drops and lurches, the ant dashes back under
function ant() {
  const G = new THREE.Group(), A = '#4fb6c8', D = '#2a6f8a';
  bx(G, '#3a2630', 2.6, 0.08, 1.2, 0, -0.04, 0);
  const T = grp(G, -0.38, 0.66, 0), cols = ['#e8c868', '#c4567c', '#e6e2ee', '#6cc06a', '#7a6fd6', '#e0804f', '#e8c868'], blocks = [];
  cols.forEach((c, i) => { const g = grp(T); const w = [0.95, 0.62, 0.8, 0.5, 0.7, 0.42, 0.54][i]; bx(g, c, w, 0.24, 0.5, 0, 0.12, 0); bx(g, '#2b2230', w * 0.6, 0.05, 0.52, 0, 0.12, 0); blocks.push(g); });
  const stumps = [-1, 1].map((s) => bx(G, '#8a8494', 0.16, 0.36, 0.4, -0.38 + s * 0.6, 0.18, -0.35));
  const N = grp(G); ball(N, A, 0.24, -0.38, 0.3, 0, 1.25, 1, 1); ball(N, D, 0.245, -0.45, 0.3, 0, 0.3, 1.02, 1.02); ball(N, D, 0.1, -0.08, 0.31, 0); ball(N, A, 0.14, 0.1, 0.33, 0, 1.2, 1, 1);
  const H = grp(N, 0.38, 0.38, 0); ball(H, A, 0.19, 0, 0, 0); for (const s of [-1, 1]) eye(H, 0.11, 0.06, s * 0.12, 0.085, s);
  for (const s of [-1, 1]) { tube(H, D, [[0.06, 0.15, s * 0.06], [0.22, 0.3, s * 0.12], [0.4, 0.2, s * 0.2]], 0.022); rod(H, PALE, [0.16, -0.08, s * 0.08], [0.28, -0.12, s * 0.02], 0.03, 0.01); }
  const legs = []; [-0.12, 0.06, 0.2].forEach((x, i) => { for (const s of [-1, 1]) { const g = grp(N, x, 0.3, s * 0.08); tube(g, D, [[0, 0, 0], [(i - 1) * 0.1, 0.1, s * 0.24], [(i - 1) * 0.24, -0.29, s * 0.4]], 0.03); legs.push([g, i + (s > 0 ? 1 : 0)]); } });
  return { G, tick(u) {
    const out = pulse(0.2, 0.37, 0.64, 0.78, u), x = -0.3 + 1.3 * out, drop = pulse(0.35, 0.42, 0.62, 0.66, u), walking = pulse(0.2, 0.22, 0.35, 0.37, u) + pulse(0.64, 0.66, 0.76, 0.78, u);
    N.position.x = x; T.position.y = 0.62 - 0.36 * drop + 0.03 * sin(u * TAU * 6) * (1 - drop);
    const wob = 0.02 + drop * 0.085; const lean = wob * sin(u * TAU * (drop > 0.5 ? 5 : 3));
    let px = 0, py = 0; blocks.forEach((b, i) => { const a = lean * (0.5 + i * 0.28); b.position.set(px, py, 0); b.rotation.z = -a; px += sin(a) * 0.25; py += 0.25 * cos(a); });
    legs.forEach(([g, i]) => { g.rotation.z = 0.45 * walking * sin(u * TAU * 16 + i * PI); }); H.rotation.y = -1.3 * pulse(0.4, 0.46, 0.58, 0.63, u);
    N.rotation.y = 0; N.position.y = -0.04 * (1 - out);
  } };
}

// ---- kangaroo: big hops, a joey-book with its own eyes looking out of the pouch
function kangaroo() {
  const G = new THREE.Group(), A = '#3f9e98', B = '#2c6f74', C = '#cfe6d8';
  const marks = [0, 1, 2, 3].map(() => bx(G, '#59648c', 0.3, 0.03, 0.7, 0, 0, 0));
  const K = grp(G); const body = grp(K, 0, 0.82, 0); body.rotation.z = -0.35; ball(body, A, 0.36, 0, 0, 0, 0.95, 1.4, 0.85); ball(body, C, 0.26, 0.16, -0.08, 0, 0.8, 1.45, 0.9);
  const H = grp(K, 0.34, 1.52, 0); ball(H, A, 0.2, 0, 0, 0, 1.1, 1, 0.9); ball(H, A, 0.12, 0.2, -0.06, 0, 1.6, 0.85, 0.85); ball(H, INK, 0.055, 0.4, -0.05, 0); for (const s of [-1, 1]) eye(H, 0.11, 0.07, s * 0.14, 0.075, s);
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.06, 0.14, s * 0.11); ball(e, A, 0.1, 0, 0.21, 0, 0.55, 2.4, 1); ball(e, '#e79ab0', 0.06, 0.035, 0.21, 0, 0.5, 2.6, 0.8); return e; });
  for (const s of [-1, 1]) { rod(K, B, [0.26, 1.18, s * 0.24], [0.5, 1.0, s * 0.3], 0.065, 0.05); rod(K, B, [0.5, 1.0, s * 0.3], [0.62, 1.1, s * 0.22], 0.05, 0.04); }
  const P = grp(K, 0.33, 0.62, 0);
  const J = grp(P, 0.1, 0.2, 0.04); J.rotation.y = -0.25; bx(J, '#d8504a', 0.2, 0.46, 0.4, 0, 0.1, 0); bx(J, PALE, 0.16, 0.42, 0.42, 0.04, 0.11, 0); bx(J, '#d8504a', 0.2, 0.46, 0.04, 0, 0.1, 0.22); for (const z of [-0.08, 0.12]) eye(J, 0.12, 0.22, z, 0.075, z < 0 ? -1 : 1); bx(J, '#e8c868', 0.22, 0.04, 0.42, 0, -0.02, 0);
  ball(P, B, 0.25, 0.08, -0.02, 0, 1, 0.8, 1.25); ball(P, C, 0.2, 0.1, 0.14, 0, 1.05, 0.2, 1.4);
  const legs = [-1, 1].map((s) => { const hip = grp(K, -0.1, 0.66, s * 0.3); ball(hip, B, 0.24, 0, 0, 0, 1.15, 1.05, 0.55); const shin = grp(hip, 0.16, -0.18, s * 0.02); rod(shin, A, [0, 0, 0], [-0.3, -0.24, 0], 0.09, 0.065); const foot = grp(shin, -0.3, -0.24, 0); ball(foot, A, 0.1, 0.23, 0, 0, 2.9, 0.7, 1); return { hip, shin, foot }; });
  const tail = grp(K, -0.26, 0.58, 0); tube(tail, A, [[0, 0, 0], [-0.4, -0.32, 0], [-0.8, -0.42, 0], [-1.05, -0.3, 0]], 0.1); tube(tail, A, [[0.1, 0.1, 0], [-0.25, -0.22, 0], [-0.55, -0.37, 0]], 0.14);
  return { G, tick(u) {
    const p = (u * 3) % 1, air = sin(PI * S(0.18, 1, p)), crouch = sin(PI * min(1, p / 0.18));
    K.position.set(0.05, 0.62 * air - 0.09 * crouch, 0); K.rotation.z = 0.12 * sin(TAU * S(0.18, 1, p));
    legs.forEach((l) => { l.hip.rotation.z = -0.55 * air + 0.12 * crouch; l.shin.rotation.z = -0.3 * air; l.foot.rotation.z = 0.35 * air; });
    tail.rotation.z = -0.35 * air + 0.12 * crouch; ears.forEach((e, i) => { e.rotation.z = 0.2 + 0.45 * air; e.rotation.x = (i ? 1 : -1) * 0.2; });
    J.position.y = 0.16 + 0.22 * sin(PI * S(0.35, 1, p)) - 0.14 * crouch; J.rotation.z = -0.2 * sin(TAU * p);
    marks.forEach((q, i) => { q.position.set(((i * 0.6 - u * 3.6) % 2.4 + 3.6) % 2.4 - 1.2, -0.02, 0); });
  } };
}

// ---- cuckoo chick: far too big for the nest, shoves the owner out, answers the call with a huge mouth
function cuckoo() {
  const G = new THREE.Group(), A = '#b49ad8', B = '#6f57a0', C = '#ece4f6';
  const nest = grp(G, 0, 0.2, 0); for (let i = 0; i < 4; i++) { const t = add(nest, new THREE.TorusGeometry(0.5 - (i % 2) * 0.05, 0.055, 6, 20), i % 2 ? '#8a5a30' : '#b8864a', 0, i * 0.055 - 0.08, 0); t.rotation.x = PI / 2 + (i - 1.5) * 0.07; t.rotation.y = (i % 2 ? 1 : -1) * 0.06; }
  ball(nest, '#6a4424', 0.45, 0, -0.1, 0, 1, 0.45, 1); rod(G, '#5a3a20', [-0.7, -0.02, -0.1], [0.9, 0.08, -0.1], 0.07, 0.04);
  const Q = grp(G, -0.14, 0.62, 0); ball(Q, A, 0.46, 0, 0, 0, 1.1, 1.05, 1); ball(Q, C, 0.34, 0.2, -0.08, 0, 0.9, 1, 1.05);
  for (let i = 0; i < 4; i++) { const t = add(Q, new THREE.TorusGeometry(0.33 - Math.abs(i - 1.5) * 0.05, 0.022, 6, 16, PI), B, 0.34 + (i === 0 || i === 3 ? -0.04 : 0.03), -0.27 + i * 0.11, 0); t.rotation.x = PI / 2; t.rotation.z = -PI / 2; }
  rod(Q, B, [-0.4, -0.05, 0], [-0.85, 0.12, 0], 0.14, 0.05);
  const wings = [-1, 1].map((s) => { const w = grp(Q, -0.02, 0.08, s * 0.44); ball(w, B, 0.22, -0.12, -0.08, s * 0.02, 1.4, 0.8, 0.35); return w; });
  const H = grp(Q, 0.22, 0.46, 0); ball(H, A, 0.31, 0, 0, 0); for (const s of [-1, 1]) eye(H, 0.17, 0.12, s * 0.22, 0.11, s); tube(H, B, [[0, 0.3, 0], [-0.04, 0.42, 0], [-0.16, 0.46, 0]], 0.025);
  const jaw = (up) => { const g = grp(H, 0.22, -0.07, 0); const o = add(g, new THREE.ConeGeometry(0.17, 0.36, 8), '#f0b33a', 0.17, up * 0.025, 0); o.rotation.z = -PI / 2; o.scale.set(0.45, 1, 1); ball(g, '#e8384a', 0.14, 0.09, -up * 0.01, 0, 1.3, 0.25, 0.95); return g; };
  const up = jaw(1), lo = jaw(-1);
  const O = grp(G); ball(O, '#f0c84a', 0.15, 0, 0, 0, 1.2, 1, 1); ball(O, '#f0c84a', 0.11, 0.12, 0.17, 0); for (const s of [-1, 1]) eye(O, 0.19, 0.2, s * 0.07, 0.05, s); rod(O, '#e0804f', [0.2, 0.15, 0], [0.33, 0.14, 0], 0.04, 0.005); rod(O, '#8a5a30', [-0.14, 0, 0], [-0.33, 0.07, 0], 0.05, 0.02);
  const owl = [-1, 1].map((s) => { const w = grp(O, -0.02, 0.03, s * 0.14); ball(w, '#c8952a', 0.11, -0.04, 0, s * 0.03, 1.4, 0.45, 0.7); return w; });
  const ring = [0, 1].map(() => add(G, new THREE.TorusGeometry(0.16, 0.028, 6, 20), '#7fe0ff', 1.15, 1.3, 0));
  return { G, tick(u) {
    // shove (0.08-0.3), the owner falls (0.3-0.45), a call rings (0.45-0.6), the chick gapes (0.55-0.85), the owner flutters back (0.82-1)
    const shove = pulse(0.1, 0.24, 0.32, 0.45, u), gape = pulse(0.54, 0.6, 0.8, 0.88, u), fall = S(0.24, 0.42, u), back = S(0.78, 0.98, u);
    Q.position.set(-0.14 + 0.24 * shove, 0.62 + 0.12 * gape, 0); Q.rotation.z = -0.25 * shove + 0.04 * sin(u * TAU * 3);
    wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.2 * shove + gape * 0.9 * Math.abs(sin(u * TAU * 12))); });
    const open = 0.08 + gape * (0.75 + 0.15 * sin(u * TAU * 14)); up.rotation.z = open; lo.rotation.z = -open; H.rotation.z = 0.35 * gape;
    const sx = 0.64, sy = 0.48;
    if (u < 0.78) { const push = S(0.14, 0.27, u); O.position.set(sx + 0.22 * push + 0.3 * S(0.27, 0.42, u), sy + 0.1 * sin(PI * S(0.24, 0.34, u)) - 0.42 * fall * fall, 0.06); O.rotation.z = -2.6 * fall; O.rotation.y = 0; }
    else { O.position.set(sx + 0.52 - 0.52 * back, 0.08 + 0.42 * back + 0.35 * sin(PI * back), 0.06); O.rotation.z = -2.6 * (1 - S(0.78, 0.84, u)); }
    owl.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (u > 0.24 ? 1.1 * sin(u * TAU * 14) : 0); });
    ring.forEach((r, i) => { const k = (u - 0.44 - i * 0.07) / 0.16; r.visible = k > 0 && k < 1; const s = 1.5 - k; r.scale.setScalar(max(0.01, s)); r.position.set(1.1 - 0.35 * k, 1.35, 0); });
  } };
}

// ---- jigsaw piece on two legs: tries one gap, shakes, turns round, tries the other
function jigShape(x = 0, y = 0, k = 1) {
  const s = new THREE.Shape(), h = 0.36 * k; s.moveTo(x - h, y - h);
  s.lineTo(x - 0.13 * k, y - h); s.absarc(x, y - h + 0.03 * k, 0.13 * k, PI, 0, true); s.lineTo(x + h, y - h);
  s.lineTo(x + h, y - 0.11 * k); s.absarc(x + h + 0.11 * k, y, 0.155 * k, PI * 1.25, PI * 0.75, false); s.lineTo(x + h, y + h);
  s.lineTo(x + 0.11 * k, y + h); s.absarc(x, y + h + 0.11 * k, 0.155 * k, -PI * 0.25, PI * 1.25, false); s.lineTo(x - h, y + h);
  s.lineTo(x - h, y + 0.13 * k); s.absarc(x - h + 0.03 * k, y, 0.13 * k, PI / 2, -PI / 2, true); s.lineTo(x - h, y - h);
  return s;
}
function piece() {
  const G = new THREE.Group(), A = '#8ee05a', B = '#4f9a3a';
  bx(G, '#2c3350', 3.2, 0.06, 0.9, 0, -0.03, 0);
  const slot = (x, s, kind) => { const g = grp(G, x, 0, -0.05); bx(g, '#8b93b8', 0.34, 1.15, 0.4, s * 0.14, 0.575, 0); const t = new THREE.Shape(); const y = 0.68; if (kind) { t.moveTo(0, y - 0.22); t.lineTo(-s * 0.32, y); t.lineTo(0, y + 0.22); } else { t.moveTo(0, y - 0.17); t.lineTo(-s * 0.26, y - 0.17); t.lineTo(-s * 0.26, y + 0.17); t.lineTo(0, y + 0.17); } extrude(g, '#8b93b8', t, 0.4); const lamp = ball(g, '#e8384a', 0.1, s * 0.14, 1.28, 0); return { g, lamp }; };
  const L = slot(-1.22, -1, 1), R = slot(1.22, 1, 0);
  const P = grp(G), Bd = grp(P, 0, 0.68, 0); extrude(Bd, A, jigShape(), 0.24); extrude(Bd, B, jigShape(0, 0, 0.82), 0.04, -0.14);
  const F = grp(Bd, 0, 0.06, 0.15); const eyes = [-1, 1].map((s) => { const e = grp(F, s * 0.14, 0, 0); ball(e, PALE, 0.11, 0, 0, 0, 1, 1, 0.6); const q = ball(e, INK, 0.06, 0, 0, 0.07, 1, 1, 0.6); return { e, q }; });
  const mouth = ball(F, INK, 0.05, 0, -0.18, 0, 1.6, 0.6, 0.4);
  const legs = [-1, 1].map((s) => { const g = grp(P, s * 0.22, 0.38, 0); rod(g, B, [0, 0, 0], [0, -0.3, 0], 0.06); ball(g, B, 0.09, 0.03, -0.32, 0.03, 1.6, 0.7, 1.2); return g; });
  return { G, tick(u) {
    // right 0-0.22, try 0.22-0.4, left 0.44-0.68, try 0.68-0.86, home 0.88-1
    const x = 0.5 * S(0.04, 0.22, u) - 1.0 * S(0.44, 0.68, u) + 0.5 * S(0.88, 1, u);
    const tryR = pulse(0.22, 0.25, 0.36, 0.4, u), tryL = pulse(0.68, 0.71, 0.82, 0.86, u), no = tryR + tryL;
    const jab = tryR * 0.09 * max(0, sin((u - 0.22) * TAU * 14)) - tryL * 0.09 * max(0, sin((u - 0.68) * TAU * 14));
    const walk = pulse(0.04, 0.07, 0.19, 0.22, u) + pulse(0.44, 0.47, 0.65, 0.68, u) + pulse(0.88, 0.9, 0.97, 1, u);
    P.position.set(x + jab, 0.07 * walk * Math.abs(sin(u * TAU * 10)), 0); Bd.rotation.z = 0.12 * walk * sin(u * TAU * 10);
    legs.forEach((g, i) => { g.rotation.z = 0.65 * walk * sin(u * TAU * 10 + i * PI); });
    const dir = u < 0.4 ? 1 : u < 0.88 ? -1 : 1; eyes.forEach(({ e, q }) => { q.position.x = 0.05 * dir; e.scale.y = 1 - 0.6 * pulse(0.38, 0.4, 0.44, 0.47, u); });
    mouth.scale.set(1.6 - no * 0.6, 0.6 + no * 0.9, 0.4);
    L.lamp.visible = tryL > 0.4 && sin(u * TAU * 16) > -0.3; R.lamp.visible = tryR > 0.4 && sin(u * TAU * 16) > -0.3;
    L.g.position.x = -1.22 - 0.05 * tryL * max(0, sin((u - 0.68) * TAU * 14)); R.g.position.x = 1.22 + 0.05 * tryR * max(0, sin((u - 0.22) * TAU * 14));
  } };
}

// ---- moles: the same pink star of a nose, pink digging paws and small bright eyes
const FUR = '#8d5a86', BELLY = '#c58fb0', PINK = '#ff9db4';
function moleHead(p, goggles) {
  ball(p, FUR, 0.27, 0, 0, 0, 1.1, 0.95, 1); rod(p, BELLY, [0.18, -0.04, 0], [0.42, -0.07, 0], 0.13, 0.07); const nose = ball(p, PINK, 0.1, 0.45, -0.06, 0);
  for (const s of [-1, 1]) { if (goggles) { const g = grp(p, 0.22, 0.11, s * 0.14); g.rotation.y = -s * 0.35; const t = add(g, new THREE.TorusGeometry(0.11, 0.035, 8, 16), '#ffb43a'); t.rotation.y = PI / 2; eye(g, -0.02, 0, 0, 0.085, s); } else eye(p, 0.22, 0.11, s * 0.13, 0.085, s); tube(p, PALE, [[0.36, -0.08, s * 0.08], [0.42, -0.1, s * 0.22], [0.4, -0.06, s * 0.34]], 0.012); }
  if (goggles) { const t = add(p, new THREE.TorusGeometry(0.28, 0.035, 8, 20), '#8a5a1e', 0.02, 0.09, 0); t.rotation.x = PI / 2; }
  return nose;
}
function paw(p, x, y, z, s, k = 1) { const g = grp(p, x, y, z); ball(g, PINK, 0.12 * k, 0, 0, 0, 1.2, 0.55, 1); for (let i = -1; i <= 1; i++) rod(g, PALE, [0.08 * k, 0, i * 0.07 * k], [0.22 * k, -0.02, i * 0.1 * k], 0.028 * k, 0.006); g.rotation.y = -s * 0.25; return g; }
function moleLinker() {
  const G = new THREE.Group(); bx(G, '#34405f', 2.8, 0.1, 1.6, 0, -0.06, 0);
  const spots = [[-0.78, 0.05], [1.0, -0.35], [0.28, 0.5]];
  const holes = spots.map(([x, z]) => { const o = add(G, new THREE.CylinderGeometry(0.47, 0.47, 0.03, 20), INK, x, 0.005, z); const rim = add(G, new THREE.TorusGeometry(0.49, 0.05, 8, 24), '#d9a04a', x, 0.02, z); rim.rotation.x = PI / 2; const lid = grp(G, x - 0.49, 0.04, z); const l = add(lid, new THREE.CylinderGeometry(0.47, 0.47, 0.05, 20), '#6b7aa8', 0.48, 0, 0); bx(lid, '#d9a04a', 0.24, 0.08, 0.08, 0.76, 0.03, 0); return lid; });
  const M = grp(G), body = grp(M); M.scale.setScalar(1.45); ball(body, FUR, 0.31, 0, 0.18, 0, 1, 1.15, 1); ball(body, BELLY, 0.22, 0.14, 0.14, 0, 0.85, 1.2, 1); const H = grp(body, 0.04, 0.55, 0); const nose = moleHead(H, false);
  const paws = [-1, 1].map((s) => paw(M, 0.24, 0.07, s * 0.33, s, 1.15));
  const dirt = [0, 1, 2, 3, 4, 5].map((i) => ball(G, '#d9a04a', 0.05, 0, 0, 0));
  return { G, tick(u) {
    const k = floor(u * 3), v = u * 3 - k, [x, z] = spots[k];
    const up = pulse(0.08, 0.3, 0.72, 0.92, v), pop = up + 0.12 * sin(PI * S(0.26, 0.42, v));
    M.position.set(x, -0.0, z); body.position.y = -0.95 * (1 - pop); body.scale.setScalar(1);
    body.visible = up > 0.08; const clip = max(0.001, min(1, pop * 1.0)); body.scale.set(1, clip, 1); body.position.y = 0;
    H.rotation.y = 0.9 * sin(TAU * S(0.36, 0.7, v)); nose.scale.setScalar(1 + 0.25 * Math.abs(sin(u * TAU * 18)));
    paws.forEach((p, i) => { p.visible = up > 0.35; p.position.y = 0.07 + 0.05 * Math.abs(sin(u * TAU * 12 + i)); });
    holes.forEach((l, i) => { l.rotation.z = i === k ? 2.3 * pulse(0.0, 0.14, 0.86, 1, v) : 0; });
    dirt.forEach((d, i) => { const q = (v - 0.1) / 0.3, a = i * TAU / 6; d.visible = q > 0 && q < 1; d.position.set(x + cos(a) * (0.45 + 0.35 * q), 1.3 * q * (1 - q), z + sin(a) * (0.45 + 0.35 * q)); });
  } };
}
function moleEpt() {
  const G = new THREE.Group(); bx(G, '#1f4a4c', 3.0, 0.1, 1.9, 0, -0.06, 0);
  const post = (z) => { rod(G, '#cfe8e4', [0.3, 0, z], [0.3, 0.6, z], 0.05); ball(G, '#cfe8e4', 0.07, 0.2, 0.63, z); };
  for (const z of [-0.02, 0.45, 0.92]) post(z); for (const y of [0.18, 0.42]) rod(G, '#cfe8e4', [0.3, y, -0.02], [0.3, y, 0.92], 0.035);
  post(-0.82); rod(G, '#ffb43a', [0.3, 0.65, -0.82], [0.3, 0.65, -0.02], 0.045); const gate = grp(G, 0.3, 0, -0.82); for (const y of [0.18, 0.42]) rod(gate, '#ffb43a', [0, y, 0.04], [0, y, 0.74], 0.04); rod(gate, '#ffb43a', [0, 0.18, 0.74], [0, 0.54, 0.74], 0.035);
  const M = grp(G), B = grp(M); B.scale.setScalar(1.15); ball(B, FUR, 0.27, -0.14, 0.27, 0, 1.45, 0.95, 1); ball(B, BELLY, 0.2, -0.1, 0.17, 0, 1.5, 0.8, 1); const H = grp(B, 0.3, 0.33, 0); moleHead(H, true); rod(B, PINK, [-0.5, 0.25, 0], [-0.72, 0.36, 0], 0.035, 0.015);
  const paws = [-1, 1].map((s) => paw(M, 0.26, 0.09, s * 0.3, s, 1.3));
  const mound = grp(G), heap = grp(mound); heap.scale.setScalar(1.4); for (const [x, r] of [[0, 0.24], [-0.27, 0.17], [-0.5, 0.11]]) ball(heap, '#c79a68', r, x, 0.02, 0, 1.2, 0.85, 1.2); for (const s of [-1, 1]) rod(heap, PINK, [0.3, 0.05, s * 0.08], [0.34, 0.12, s * 0.1], 0.04, 0.02); ball(heap, PINK, 0.08, 0.27, 0.14, 0);
  const trail = Array.from({ length: 6 }, (_, i) => ball(G, '#8a6a48', 0.13, -1.35 + i * 0.2, 0.01, 0.35, 1.2, 0.55, 1.2));
  const stars = [0, 1, 2].map(() => { const g = grp(G); bx(g, '#ffe27a', 0.16, 0.05, 0.05, 0, 0, 0); bx(g, '#ffe27a', 0.05, 0.16, 0.05, 0, 0, 0); return g; });
  return { G, tick(t) { const u = (t + 0.22) % 1;
    // dig 0-0.28 and bonk; up and dazed 0.3-0.52; walk to the gate 0.52-0.66, through 0.66-0.8, dive 0.82-0.9
    const dig = S(0.0, 0.27, u), under = u < 0.3 || u >= 0.86;
    mound.visible = under; M.visible = !under;
    if (u < 0.3) { const rec = 0.14 * sin(PI * S(0.26, 0.3, u)); mound.position.set(-0.9 + 0.66 * dig - rec, 0.04 * Math.abs(sin(u * TAU * 14)), 0.35); mound.scale.set(1, 1 + 0.25 * sin(u * TAU * 14), 1); }
    else if (u >= 0.86) { mound.position.set(0.95 + 0.45 * S(0.86, 1, u), 0.03 * Math.abs(sin(u * TAU * 14)), -0.42); const k = 1 - S(0.95, 1, u); mound.scale.setScalar(max(0.01, k)); }
    trail.forEach((t, i) => { t.visible = u < 0.5 && -1.35 + i * 0.2 < mound.position.x - 0.45; if (u >= 0.3) t.visible = u < 0.5 && i < 5; });
    const rise = S(0.3, 0.36, u), a = S(0.52, 0.62, u), b = S(0.62, 0.82, u), c = S(0.8, 0.86, u);
    const x = -0.85 + 1.65 * b, z = 0.35 - 0.77 * a; M.position.set(x, 0, z); M.scale.set(1, max(0.02, rise * (1 - c)), 1);
    const dazed = pulse(0.34, 0.38, 0.5, 0.54, u); B.rotation.x = 0.28 * dazed * sin(u * TAU * 9); H.rotation.y = 0.5 * dazed * cos(u * TAU * 9);
    M.rotation.y = head(1, -1.2) * pulse(0.52, 0.56, 0.6, 0.66, u);
    const walking = u > 0.52 && u < 0.84 ? 1 : 0; paws.forEach((p, i) => { p.position.x = 0.26 + 0.09 * walking * sin(u * TAU * 16 + i * PI); });
    gate.rotation.y = -1.45 * pulse(0.5, 0.58, 0.86, 0.94, u) * -1;
    stars.forEach((s, i) => { const an = u * TAU * 5 + i * TAU / 3; s.visible = dazed > 0.5; s.position.set(x + 0.3 + 0.36 * cos(an), 1.12 + 0.05 * sin(an * 2), z + 0.36 * sin(an)); });
  } };
}

// ---- ducks: one face for both (orange bill, round eyes, a curl on top)
const BILL = '#f08a2a';
function duck(p, body, shade, k = 1) {
  const D = grp(p), R = grp(D); D.scale.setScalar(k);
  ball(R, body, 0.3, -0.05, 0.36, 0, 1.3, 0.95, 1); rod(R, body, [-0.3, 0.4, 0], [-0.56, 0.58, 0], 0.14, 0.02);
  const wings = [-1, 1].map((s) => { const w = grp(R, 0.02, 0.45, s * 0.28); ball(w, shade, 0.17, -0.09, -0.04, s * 0.02, 1.4, 0.8, 0.35); return w; });
  const H = grp(R, 0.22, 0.72, 0); ball(H, body, 0.23, 0, 0, 0); tube(H, shade, [[0, 0.21, 0], [0.03, 0.32, 0], [-0.08, 0.34, 0]], 0.025);
  for (const s of [-1, 1]) eye(H, 0.14, 0.07, s * 0.15, 0.08, s);
  const top = ball(H, BILL, 0.11, 0.27, -0.03, 0, 1.4, 0.38, 1.05), low = ball(H, '#c9661c', 0.09, 0.24, -0.09, 0, 1.3, 0.35, 0.95);
  const feet = [-1, 1].map((s) => { const f = grp(D, -0.02, 0.17, s * 0.14); rod(f, BILL, [0, 0, 0], [0.02, -0.14, 0], 0.035); ball(f, BILL, 0.09, 0.1, -0.14, 0, 1.3, 0.3, 1.1); return f; });
  return { D, R, H, wings, peep(v) { low.position.y = -0.09 - 0.08 * v; low.rotation.z = -0.5 * v; top.rotation.z = 0.25 * v; }, waddle(t, v) { R.rotation.x = 0.2 * v * sin(t); feet.forEach((f, i) => { f.position.y = 0.17 + 0.09 * v * max(0, sin(t + i * PI)); f.position.x = -0.02 + 0.1 * v * cos(t + i * PI); }); } };
}
function orphan() {
  const G = new THREE.Group(); bx(G, '#2a2633', 3.2, 0.06, 1.1, 0, -0.03, 0);
  const T = grp(G, 1.2, 0, -0.15); bx(T, '#8d86a8', 0.55, 0.3, 0.55, 0, 0.15, 0); bx(T, '#a59ec2', 0.38, 0.75, 0.38, 0, 0.67, 0); add(T, new THREE.ConeGeometry(0.3, 0.55, 4), '#d9a04a', 0, 1.32, 0).rotation.y = PI / 4; const door = bx(T, '#14101c', 0.08, 0.3, 0.24, -0.27, 0.16, 0.1); const lamp = ball(T, '#ffe27a', 0.13, -0.2, 0.82, 0.12);
  const d = duck(G, '#ffd84a', '#d8a820', 0.95);
  const notes = [0, 1].map(() => { const g = grp(G); ball(g, PALE, 0.06, 0, 0, 0); rod(g, PALE, [0.05, 0, 0], [0.05, 0.2, 0], 0.018); bx(g, PALE, 0.1, 0.05, 0.03, 0.09, 0.19, 0); return g; });
  const heart = grp(G); for (const s of [-1, 1]) ball(heart, '#ff6a8a', 0.09, s * 0.07, 0, 0); const tip = add(heart, new THREE.ConeGeometry(0.15, 0.17, 12), '#ff6a8a', 0, -0.11, 0); tip.rotation.z = PI;
  return { G, tick(u) {
    // lost: looks left and right and peeps (0-0.42), sees the spire (0.42), waddles over (0.46-0.82), snuggles
    const go = S(0.46, 0.82, u), lost = 1 - S(0.4, 0.46, u), x = -0.95 + 1.44 * go;
    const appear = S(0, 0.05, u) * (1 - S(0.95, 1, u)); d.D.scale.setScalar(max(0.01, 0.95 * appear));
    d.D.position.set(x, 0, 0.1); d.D.rotation.y = lost * 1.5 * sin(TAU * S(0.02, 0.4, u) * 1.5);
    const peep = lost * max(0, sin(u * TAU * 9)); d.peep(peep + 0.6 * S(0.84, 0.88, u) * max(0, sin(u * TAU * 12)));
    const walking = pulse(0.46, 0.49, 0.79, 0.82, u); d.waddle(u * TAU * 12, walking);
    d.H.rotation.z = 0.35 * lost - 0.25 * S(0.84, 0.9, u); d.D.position.y = 0.12 * sin(PI * S(0.4, 0.46, u));
    notes.forEach((n, i) => { const k = (u * 4.5 + i * 0.5) % 1; n.visible = lost > 0.5 && u > 0.05; n.position.set(x + (i ? -0.45 : 0.45) * (0.6 + k), 1.0 + 0.4 * k, 0.1); });
    lamp.scale.setScalar(u > 0.82 ? 1.3 + 0.3 * sin(u * TAU * 10) : 0.8);
    const h = S(0.82, 0.93, u); heart.visible = u > 0.82 && u < 0.96; heart.position.set(x, 1.1 + 0.35 * h, 0.1);
  } };
}
function microDucks() {
  const G = new THREE.Group(), R = 1.18;
  add(G, new THREE.CylinderGeometry(1.55, 1.55, 0.06, 40), '#3a1f45', 0, -0.04, 0);
  add(G, new THREE.CylinderGeometry(0.5, 0.6, 0.22, 24), '#7a4a8c', 0, 0.11, 0); ball(G, '#ff8ae0', 0.4, 0, 0.24, 0, 1, 0.55, 1); add(G, new THREE.TorusGeometry(0.48, 0.05, 8, 28), '#d9a8e8', 0, 0.25, 0).rotation.x = PI / 2;
  const mum = duck(G, '#f4f0e6', '#b9b0c8', 1.2); const kids = [0, 1, 2, 3, 4].map(() => duck(G, '#ffd84a', '#d8a820', 0.62));
  const shell = [0, 1].map(() => ball(G, PALE, 0.13, 0, 0, 0, 1, 0.6, 1));
  const put = (d, a, y = 0) => { d.D.position.set(R * cos(a), y, R * sin(a)); d.D.rotation.y = head(-sin(a), cos(a)); };
  return { G, tick(u) {
    const a0 = u * TAU + 0.9; put(mum, a0); mum.waddle(u * TAU * 10, 1); mum.peep(max(0, sin(u * TAU * 4)) * 0.6); mum.H.rotation.y = 0;
    let newest = -1; kids.forEach((k, i) => {
      const born = 0.04 + i * 0.13, on = S(born, born + 0.07, u) * (1 - S(0.86 + (4 - i) * 0.02, 0.91 + (4 - i) * 0.02, u)); k.D.visible = on > 0.03;
      put(k, a0 - 0.8 - i * 0.56, 0.14 * sin(PI * S(born, born + 0.1, u))); k.D.scale.setScalar(max(0.01, 0.62 * on)); k.waddle(u * TAU * 20 + i * 1.3, 1);
      if (u > born && u < born + 0.1) newest = i; });
    shell.forEach((s, j) => { s.visible = newest >= 0; if (newest >= 0) { const q = (u - (0.04 + newest * 0.13)) / 0.1, a = a0 - 0.8 - newest * 0.56; s.position.set(R * cos(a) * (1 + (j ? 0.22 : -0.22) * q), 0.1 + 0.6 * q * (1 - q), R * sin(a) * (1 + (j ? 0.22 : -0.22) * q)); s.rotation.z = (j ? 1 : -1) * 2 * q; } });
  } };
}

sketch('silverfish-libraries', silverfish, 1.5, 0.45);
sketch('ant-libraries', ant, 1.62, 1.08);
sketch('kangaroo-libraries', kangaroo, 1.6, 1.2);
sketch('cuckoo-linker', cuckoo, 1.3, 0.75);
sketch('missing-piece-linker', piece, 1.45, 0.62);
sketch('mole-linker', moleLinker, 1.62, 0.45);
sketch('mole-ept', moleEpt, 1.56, 0.4);
sketch('duck-userspace', orphan, 1.38, 0.65);
sketch('duck-microcode', microDucks, 1.5, 0.4);

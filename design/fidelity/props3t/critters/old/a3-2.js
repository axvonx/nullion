// Agent 3: silverfish, ant, kangaroo, cuckoo chick, jigsaw piece, moles, ducks, owl. Every creature faces +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI, pulse = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)), head = (dx, dz) => Math.atan2(-dz, dx);
// an eye that looks mostly along +x and outward to the side s (-1 or 1)
function eye(p, x, y, z, r, s = z < 0 ? -1 : 1) { const g = grp(p, x, y, z); ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.6, 0, s * r * 0.3); return g; }
const loose = (o) => { o.userData.detached = true; return o; }; // floors, crumbs, things that are meant to come apart
function extrude(p, c, shape, depth, z = 0) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, z - depth / 2); return add(p, g, c); }

// ---- shared motion helpers: nothing steps, everything eases
const clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, k) => a + (b - a) * k, mod1 = (v) => ((v % 1) + 1) % 1;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // 0 -> 1 -> 0, flat at both ends
// eyelids: each time is a moment (in loop fractions) to blink; w is the blink's width
const blink = (u, times, w) => 1 - 0.88 * min(1, times.reduce((n, t) => n + hump(t - w / 2, t + w / 2, u), 0));
const UP = new THREE.Vector3(0, 1, 0);
// a limb that always reaches from a to b, so it stays joined at both ends
function limb(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), d = new THREE.Vector3(); return (a, b) => { d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const n = d.length(); o.scale.y = n; o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); o.quaternion.setFromUnitVectors(UP, d.normalize()); }; }
// a planted gait: dist = how far the body has gone, D = one stride. Returns the foot's offset from its hip and its lift.
function gait(dist, D, off) { const q = mod1(dist / D + off); if (q < 0.5) return [D / 4 - q * D, 0]; const k = (q - 0.5) * 2; return [-D / 4 + (D / 2) * S(0, 1, k), sin(PI * k)]; }

// ---- silverfish: walks a loop along the shelf, the body following the head, stops and bites a notch out of a spine
function silverfish() {
  const G = new THREE.Group(), A = '#cfdcee', B = '#8fa4c8';
  loose(bx(G, '#5a3426', 3.2, 0.12, 2.6, 0, -0.07, 0.44));
  const book = (x, h, c, w) => { const g = grp(G, x, 0, -0.52); bx(g, c, w, h, 0.55, 0, h / 2, 0); for (const y of [0.16, h - 0.16]) bx(g, '#e8c868', w + 0.02, 0.05, 0.57, 0, y, 0); return g; };
  [[-1.25, 0.9, '#7a2a30'], [-0.99, 1.02, '#2f5a48'], [-0.73, 0.82, '#6a3f86'], [-0.47, 0.95, '#9a5a22'], [-0.21, 0.88, '#2f4a7a'], [0.05, 0.98, '#7a2a30']].forEach(([x, h, c]) => book(x, h, c, 0.24));
  book(0.45, 1.06, '#c8404a', 0.5);
  const bite = [[0, 0, 0.14], [0.11, 0.02, 0.09], [-0.1, -0.01, 0.09]].map(([x, y, r]) => ball(G, '#2a1216', r, 0.45 + x, 0.3 + y, -0.245, 1.2, 1, 0.3));
  const crumbs = [0, 1, 2, 3, 4].map(() => loose(bx(G, '#f0e8cc', 0.07, 0.05, 0.07, 0, 0, 0)));
  // the track: a stadium, back straight first (heading +x)
  const L = 1.2, R = 0.5, Z = 0.86, P = 2 * L + TAU * R, x0 = -L / 2, x1 = L / 2;
  const path = (d) => { d = ((d % P) + P) % P; if (d < L) return [x0 + d, Z - R, 0]; d -= L; if (d < PI * R) { const a = d / R; return [x1 + R * sin(a), Z - R * cos(a), -a]; } d -= PI * R; if (d < L) return [x1 - d, Z + R, -PI]; d -= L; const a = d / R; return [x0 - R * sin(a), Z + R * cos(a), -PI - a]; };
  const F = grp(G), seg = [], N = 8;
  for (let i = 0; i < N; i++) { const g = grp(F); g.scale.setScalar(1.2); const k = 1 - i / (N + 1.2); ball(g, i % 2 ? B : A, 0.2 * k + 0.035, 0, 0, 0, 0.9, 0.62, 1.25); seg.push(g); }
  const H = seg[0], eyes = [-1, 1].map((s) => eye(H, 0.11, 0.13, s * 0.22, 0.095, s));
  const feel = [-1, 1].map((s) => { const f = grp(H, 0.15, 0.08, s * 0.08); tube(f, A, [[0, 0, 0], [0.2, 0.28, s * 0.1], [0.45, 0.38, s * 0.26], [0.6, 0.25, s * 0.42]], 0.022); return f; });
  const tail = grp(seg[N - 1]); for (const s of [-1, 0, 1]) tube(tail, B, [[0, 0, 0], [-0.2, 0.04, s * 0.12], [-0.45, 0.02 + (s ? 0 : 0.06), s * 0.32]], 0.02);
  const legs = []; for (let i = 1; i < 5; i++) for (const s of [-1, 1]) { const g = grp(seg[i], 0, -0.02, s * 0.17); rod(g, B, [0, 0, 0], [0.04, -0.14, s * 0.2], 0.035, 0.015); legs.push([g, i + (s > 0 ? 2 : 0)]); }
  const STOP = 1.05, dist = (u) => STOP * S(0.0, 0.3, u) + (P - STOP) * S(0.56, 1, u);
  return { G, tick(u) {
    const d = dist(u), speed = min(1, (dist(min(1, u + 0.004)) - dist(max(0, u - 0.004))) / 0.03), nib = S(0.3, 0.36, u) * (1 - S(0.5, 0.56, u));
    seg.forEach((g, i) => { const [x, z, yaw] = path(d - i * 0.165), w = speed * 0.07 * sin(d * 9 - i * 1.0) * (0.3 + i / N); g.position.set(x + w * sin(yaw), 0.23, z + w * cos(yaw)); g.rotation.y = yaw + speed * 0.22 * cos(d * 9 - i * 1.0); });
    // the head turns to the shelf and pecks
    const peck = nib * (0.5 - 0.5 * cos(u * TAU * 14));
    H.rotation.y += nib * PI * 0.3; H.position.z -= nib * 0.13 + peck * 0.05; H.position.y += nib * 0.05; seg[1].rotation.y += nib * 0.6; seg[2].rotation.y += nib * 0.25;
    const sweep = S(0.2, 0.3, u) * (1 - S(0.52, 0.6, u));
    feel.forEach((f, i) => { f.rotation.z = 0.2 * sin(u * TAU * 7 + i * 2) + 1.25 * sweep; f.rotation.y = (i ? 1 : -1) * 0.15 * sin(u * TAU * 5 + i); });
    tail.rotation.y = 0.3 * sin(d * 9 - 8) * speed + 0.12 * sin(u * TAU * 4);
    legs.forEach(([g, i]) => { g.rotation.y = 0.55 * speed * sin(d * 18 + i * 2); });
    const ate = S(0.36, 0.52, u) * (1 - S(0.9, 0.97, u)); bite.forEach((b, i) => { const k = max(0.001, S(i * 0.25, i * 0.25 + 0.4, ate)); b.scale.set(1.2 * k, k, 0.3 * k); });
    crumbs.forEach((c, i) => { const k = mod1(u * 16 + i / 5), on = nib * sin(PI * k); c.scale.setScalar(max(0.001, on)); c.position.set(0.45 + (i - 2) * 0.1, 0.3 - 0.27 * k * k, -0.2 + 0.2 * k); c.rotation.set(k * 4, k * 3, 0); });
    eyes.forEach((e) => { e.scale.y = blink(u, [0.1, 0.7, 0.93], 0.025); });
  } };
}

// ---- ant under a tower: it steps forward, the tower teeters on its back end, the ant scurries back under
function ant() {
  const G = new THREE.Group(), A = '#4fb6c8', D = '#2a6f8a';
  loose(bx(G, '#3a2630', 2.6, 0.08, 1.3, 0, -0.04, 0));
  const T = grp(G), cols = ['#e8c868', '#c4567c', '#e6e2ee', '#6cc06a', '#7a6fd6', '#e0804f', '#e8c868'];
  const blocks = cols.map((c, i) => { const g = grp(T); const w = [0.95, 0.62, 0.8, 0.5, 0.7, 0.42, 0.54][i]; bx(g, c, w, 0.245, 0.5, 0, 0.122, 0); bx(g, '#2b2230', w * 0.6, 0.05, 0.52, 0, 0.122, 0); return g; });
  const N = grp(G), body = grp(N);
  const gaster = ball(body, A, 0.26, -0.38, 0.36, 0, 1.3, 1, 1); ball(body, D, 0.265, -0.48, 0.36, 0, 0.28, 1.01, 1.01); ball(body, D, 0.07, -0.05, 0.35, 0, 1.3, 1, 1); ball(body, A, 0.13, 0.11, 0.37, 0, 1.3, 1, 1); ball(body, D, 0.06, 0.28, 0.39, 0);
  const H = grp(body, 0.42, 0.4, 0); ball(H, A, 0.19, 0, 0, 0, 1.05, 0.95, 1.05); const eyes = [-1, 1].map((s) => eye(H, 0.12, 0.07, s * 0.165, 0.08, s));
  const ants = [-1, 1].map((s) => { const g = grp(H, 0.12, 0.1, s * 0.07); tube(g, D, [[0, 0, 0], [0.1, 0.16, s * 0.08]], 0.024); const tip = grp(g, 0.1, 0.16, s * 0.08); ball(tip, D, 0.03, 0, 0, 0); tube(tip, D, [[0, 0, 0], [0.18, -0.06, s * 0.07], [0.28, -0.22, s * 0.1]], 0.02); return { g, tip }; });
  for (const s of [-1, 1]) rod(H, PALE, [0.15, -0.08, s * 0.08], [0.27, -0.12, s * 0.02], 0.03, 0.01);
  const legs = []; [-0.1, 0.1, 0.24].forEach((x, i) => { for (const s of [-1, 1]) legs.push({ x, s, i, up: limb(G, D, 0.035, 0.028), low: limb(G, D, 0.028, 0.02), knee: ball(G, D, 0.035, 0, 0, 0), foot: ball(G, D, 0.035, 0, 0, 0, 1.6, 0.7, 1), off: (i + (s > 0 ? 1 : 0)) % 2 * 0.5 }); });
  const xAt = (u) => -0.04 * hump(0.14, 0.24, u) + 0.38 * (S(0.22, 0.4, u) - S(0.6, 0.72, u));
  return { G, tick(u) {
    const x = xAt(u), travel = 0.38 * (S(0.22, 0.4, u) + S(0.6, 0.72, u)), moving = min(1, Math.abs(xAt(min(1, u + 0.004)) - xAt(max(0, u - 0.004))) / 0.008);
    const breathe = 0.008 * sin(u * TAU * 5);
    N.position.x = x; body.position.y = breathe + 0.015 * moving * Math.abs(sin(u * TAU * 12));
    // the tower sits on the highest point of the gaster; as that moves forward the tower tips back about it
    const d = x;
    const after = max(0, u - 0.72), ring = after > 0 ? 0.09 * sin(after * 70) * Math.exp(-after * 16) * (1 - S(0.92, 1, u)) : 0;
    const tip = 0.75 * max(0, d) + 0.05 * sin(u * TAU * 11) * S(0.04, 0.3, d) + ring + 0.012 * sin(u * TAU * 3);
    // the base is a tangent to the gaster ellipsoid (0.338 by 0.26), so it touches at any tilt
    const ea = 0.338, eb = 0.26, nn = Math.hypot(ea * sin(tip), eb * cos(tip));
    T.position.set(x - 0.38 - ea * ea * sin(tip) / nn, 0.36 + body.position.y + eb * eb * cos(tip) / nn, 0); T.rotation.z = tip;
    let bxp = -0.55 * d, byp = 0; blocks.forEach((b, i) => { const a = tip * i * 0.09 + ring * i * 0.12; b.position.set(bxp, byp, 0); b.rotation.z = a; bxp -= sin(a) * 0.245; byp += cos(a) * 0.245; });
    legs.forEach((l) => {
      const [dx, lift] = gait(travel, 0.38, l.off), rest = x + l.x + (l.i - 1) * 0.24;
      const hip = [x + l.x, 0.33 + body.position.y, l.s * 0.07], foot = [rest + dx * moving, 0.03 + 0.1 * lift * moving, l.s * 0.44], knee = [(hip[0] + foot[0]) / 2, 0.45 + 0.05 * lift * moving + body.position.y, l.s * 0.34];
      l.up(hip, knee); l.low(knee, foot); l.knee.position.set(...knee); l.foot.position.set(...foot); });
    H.rotation.y = -1.15 * (S(0.42, 0.47, u) - S(0.52, 0.57, u)); H.rotation.z = 0.18 * hump(0.46, 0.56, u) + 0.05 * sin(u * TAU * 4);
    ants.forEach(({ g, tip: t }, i) => { g.rotation.z = 0.18 * sin(u * TAU * 7 + i * 2) - 0.25 * moving; t.rotation.z = 0.25 * sin(u * TAU * 7 + i * 2 - 0.8); });
    eyes.forEach((e) => { e.scale.y = blink(u, [0.08, 0.66, 0.86], 0.025) * (1 + 0.25 * hump(0.34, 0.5, u)); });
  } };
}

// ---- kangaroo: hops up to the shared shelf, is offered a book, shows that it carries the very same one, and hops home
function joeyBook(p) {
  const J = grp(p); bx(J, PALE, 0.36, 0.46, 0.15, 0.02, 0, 0); for (const z of [-0.095, 0.095]) bx(J, '#d8504a', 0.42, 0.52, 0.045, 0, 0, z);
  bx(J, '#a8342f', 0.07, 0.52, 0.235, -0.19, 0, 0); for (const y of [-0.17, 0.19]) bx(J, '#e8c868', 0.43, 0.04, 0.24, 0, y, 0);
  for (const z of [-0.125, 0.125]) { bx(J, '#ffd23e', 0.19, 0.19, 0.015, 0.02, 0, z).rotation.z = PI / 4; bx(J, '#a8342f', 0.08, 0.08, 0.02, 0.02, 0, z).rotation.z = PI / 4; }
  return J;
}
function kangaroo() {
  const G = new THREE.Group(), A = '#3f9e98', B = '#2c6f74', C = '#cfe6d8';
  loose(bx(G, '#3a2a40', 4.0, 0.06, 1.5, -0.1, -0.03, -0.1));
  // the shared shelf: three books just like the one in the pouch
  const Sh = grp(G, 1.4, 0, -0.55); for (const x of [-0.75, 0.75]) bx(Sh, '#7a4a30', 0.08, 1.55, 0.36, x, 0.775, 0); for (const y of [0.62, 1.5]) bx(Sh, '#7a4a30', 1.58, 0.08, 0.36, 0, y, 0); bx(Sh, '#4a2a1e', 1.5, 0.86, 0.04, 0, 1.06, -0.19);
  const shelf = [-0.5, 0, 0.5].map((x) => { const b = joeyBook(Sh); b.scale.setScalar(0.92); b.position.set(x, 0.9, 0); return b; });
  loose(shelf[0]); // the one that is offered
  // the librarian: a small grey mouse in round glasses, who takes a copy off the shelf and holds it out
  const LX = 0.98, L = grp(G, LX, 0, 0.06), F = '#b9a795', F2 = '#8d7a6c'; L.rotation.y = 0.85;
  ball(L, F, 0.24, 0, 0.42, 0, 0.95, 1.35, 0.9); ball(L, '#4f619a', 0.245, 0.01, 0.36, 0, 0.97, 0.85, 0.93); for (const z of [-0.12, 0.12]) { ball(L, F2, 0.09, -0.07, 0.07, z, 1.8, 0.75, 1); }
  tube(L, F2, [[0.16, 0.22, 0], [0.42, 0.08, 0.05], [0.56, 0.16, 0.12], [0.6, 0.38, 0.1]], 0.028);
  const LH = grp(L, -0.04, 0.88, 0); ball(LH, F, 0.2, 0, 0, 0); ball(LH, F, 0.12, -0.17, -0.05, 0, 1.6, 0.8, 0.85); ball(LH, '#e79ab0', 0.05, -0.36, -0.05, 0);
  for (const z of [-1, 1]) { ball(LH, F, 0.14, 0.06, 0.2, z * 0.17, 0.4, 1, 1); ball(LH, '#e79ab0', 0.09, 0.02, 0.2, z * 0.17, 0.4, 1, 1); ball(LH, INK, 0.04, -0.17, 0.05, z * 0.1); add(LH, new THREE.TorusGeometry(0.075, 0.016, 6, 16), '#ffd23e', -0.2, 0.05, z * 0.1).rotation.y = PI / 2; }
  const larms = [-1, 1].map((s) => ({ s, set: limb(G, F, 0.055, 0.05), paw: loose(ball(G, F2, 0.07, 0, 0, 0)) }));
  const no = loose(grp(G)); for (const r of [-1, 1]) bx(no, '#ff3b4e', 0.5, 0.11, 0.08, 0, 0, 0).rotation.z = r * PI / 4;
  const K = grp(G), U = grp(K);
  const body = grp(U, 0, 0.82, 0); body.rotation.z = -0.35; ball(body, A, 0.36, 0, 0, 0, 0.95, 1.4, 0.85); ball(body, C, 0.26, 0.16, -0.08, 0, 0.8, 1.45, 0.9);
  rod(U, A, [0.1, 1.08, 0], [0.32, 1.46, 0], 0.17, 0.13);
  const H = grp(U, 0.34, 1.48, 0); ball(H, A, 0.21, 0, 0, 0, 1.1, 1, 0.9); ball(H, A, 0.12, 0.2, -0.06, 0, 1.6, 0.85, 0.85); ball(H, INK, 0.055, 0.4, -0.05, 0); const heye = [-1, 1].map((s) => eye(H, 0.08, 0.07, s * 0.16, 0.075, s));
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.06, 0.13, s * 0.11); ball(e, A, 0.1, 0, 0.2, 0, 0.55, 2.4, 1); ball(e, '#e79ab0', 0.06, 0.035, 0.2, 0, 0.5, 2.6, 0.8); return e; });
  const J = joeyBook(U); J.rotation.y = 0.5; J.scale.setScalar(1.08);
  const P = grp(U, 0.33, 0.62, 0); ball(P, B, 0.27, 0.14, -0.02, 0, 1.05, 0.85, 1.1); ball(P, C, 0.21, 0.17, 0.17, 0, 1.15, 0.22, 1.3);
  const arms = [-1, 1].map((s) => ({ s, set: limb(U, A, 0.1, 0.075), paw: ball(U, C, 0.095, 0, 0, 0) }));
  const legs = [-1, 1].map((s) => ({ s, hip: ball(U, B, 0.25, -0.1, 0.66, s * 0.28, 1.15, 1.05, 0.6), thigh: limb(U, B, 0.12, 0.09), shin: limb(U, A, 0.09, 0.065), knee: ball(U, B, 0.09, 0, 0, 0), foot: grp(U) }));
  legs.forEach((l) => { ball(l.foot, A, 0.1, 0.2, 0, 0, 2.7, 0.7, 1); });
  const tail = Array.from({ length: 14 }, (_, i) => ball(U, A, 0.15 - i * 0.0055, 0, 0, 0));
  // [from x, to x, from heading, to heading, start, end]
  const X0 = -1.3, X1 = -0.55;
  const HOPS = [[X0, -0.92, 0, 0, 0.0, 0.1], [-0.92, X1, 0, 0, 0.1, 0.2], [X1, X1, 0, PI, 0.66, 0.75], [X1, -0.92, PI, PI, 0.75, 0.83], [-0.92, X0, PI, PI, 0.83, 0.91], [X0, X0, PI, TAU, 0.91, 1.0]];
  return { G, tick(u) {
    let x = u < 0.5 ? (u < 0.2 ? X0 : X1) : X1, yaw = 0, p = -1, y0 = 0, y1 = 0;
    for (const [a, b, c, d, t0, t1] of HOPS) if (u >= t0 && u < t1) { p = (u - t0) / (t1 - t0); const f = clamp((p - 0.22) / 0.66, 0, 1); x = mix(a, b, S(0, 1, f)); yaw = mix(c, d, S(0, 1, f)); y0 = c; y1 = d; }
    const hop = p >= 0, fly = hop ? clamp((p - 0.22) / 0.66, 0, 1) : 0, air = 4 * fly * (1 - fly), height = y0 === y1 ? 0.46 : 0.3;
    const crouch = hop ? hump(0.0, 0.32, p) : 0, land = hop ? hump(0.82, 1, p) : 0;
    K.position.set(x, height * air, 0); K.rotation.y = yaw;
    U.position.y = -0.11 * crouch - 0.08 * land + 0.006 * sin(u * TAU * 8); U.rotation.z = hop && fly > 0 && fly < 1 ? 0.12 * sin(TAU * fly) * sin(PI * fly) : 0;
    const Y = K.position.y + U.position.y;
    legs.forEach((l) => {
      const tuck = sin(PI * fly), foot = [-0.04 - 0.16 * sin(TAU * fly) * tuck, 0.07 - U.position.y + 0.2 * tuck, l.s * 0.3], hip = [-0.1, 0.66, l.s * 0.3];
      const knee = [(hip[0] + foot[0]) / 2 + 0.3, (hip[1] + foot[1]) / 2 + 0.02, l.s * 0.34];
      l.thigh(hip, knee); l.shin(knee, foot); l.knee.position.set(...knee); l.foot.position.set(...foot); l.foot.rotation.z = -0.5 * sin(TAU * fly) * tuck; });
    const swing = sin(TAU * fly) * sin(PI * fly), end = max(-Y + 0.09, 0.3 + 0.28 * swing), midY = max(-Y + 0.12, 0.2 + 0.12 * swing);
    tail.forEach((t, i) => { const k = i / 13, q = 1 - k; t.position.set(q * q * -0.18 + 2 * q * k * -0.7 + k * k * -1.18, max(-Y + 0.15 - i * 0.0055, q * q * 0.62 + 2 * q * k * midY + k * k * end), 0); });
    // at the desk: the librarian fetches a copy and holds it out; palm up, a red cross, a shake of the head; "I have this one"; the copy goes back
    const fetch = S(0.2, 0.27, u) * (1 - S(0.63, 0.7, u)), give = S(0.27, 0.34, u) * (1 - S(0.57, 0.64, u)), stop = S(0.35, 0.4, u) * (1 - S(0.57, 0.62, u)), own = S(0.44, 0.49, u) * (1 - S(0.57, 0.62, u)), shake = S(0.37, 0.4, u) * (1 - S(0.5, 0.53, u)), shove = S(0.54, 0.58, u) * (1 - S(0.62, 0.66, u));
    const rest = [0.9, 0.9, -0.55], held = [0.66, 0.78, 0.22], out = [0.36 + 0.14 * shove, 1.08, 0.22];
    const bk = rest.map((v, i) => mix(mix(v, held[i], fetch), out[i], give)); shelf[0].position.set(bk[0] - 1.4, bk[1], bk[2] + 0.55);
    larms.forEach(({ s: sd, set, paw }) => { const sh = [LX - 0.08, 0.66, 0.06 + sd * 0.19], down = [LX - 0.2, 0.46, 0.06 + sd * 0.2], on = [bk[0] + 0.2, bk[1] - 0.08, bk[2] + sd * 0.11], r = S(0.19, 0.23, u) * (1 - S(0.69, 0.73, u)); const h = down.map((v, i) => mix(v, on[i], r)); set(sh, h); paw.position.set(...h); });
    LH.rotation.z = 0.04 * sin(u * TAU * 5) - 0.22 * S(0.6, 0.64, u) * (1 - S(0.72, 0.78, u)); LH.rotation.x = 0.25 * S(0.62, 0.66, u) * (1 - S(0.72, 0.78, u));
    no.position.set(0.58, 1.68, 0.35); no.rotation.y = 0.55; no.scale.setScalar(max(0.001, S(0.39, 0.43, u) * (1 - S(0.54, 0.58, u)) * (1 + 0.12 * sin(u * TAU * 16))));
    J.position.set(0.56 + 0.05 * own, 0.8 + 0.26 * own + 0.04 * sin(PI * fly) - 0.04 * crouch, 0.36 * own); J.rotation.z = -0.1 * sin(TAU * fly) + 0.1 * own * sin(u * TAU * 22); J.scale.setScalar(0.86);
    H.rotation.y = 0.9 * shake * sin((u - 0.37) * TAU * 17); H.rotation.z = 0.09 * crouch - 0.07 * air + 0.06 * stop + 0.03 * sin(u * TAU * 4);
    ears.forEach((e, i) => { e.rotation.z = 0.2 + 0.55 * sin(PI * fly) + 0.3 * stop + 0.06 * sin(u * TAU * 9 + i); e.rotation.x = (i ? 1 : -1) * 0.2; });
    arms.forEach((m2) => { const hand = [J.position.x + 0.02, J.position.y - 0.1, J.position.z + m2.s * 0.2];
      if (m2.s > 0) { const goal = [bk[0] - 0.22 - x, 1.45, 0.44]; goal.forEach((v, i) => { hand[i] = mix(hand[i], v, stop); }); m2.paw.scale.set(1 - 0.4 * stop, 1 + 1.4 * stop, 1 + 1.2 * stop); }
      else { hand[1] += 0.05 * own * max(0, sin(u * TAU * 22)); }
      m2.set([0.16, 1.14, m2.s * 0.27], hand); m2.paw.position.set(...hand); });
    heye.forEach((e) => { e.scale.y = blink(u, [0.12, 0.7], 0.022); }); 
  } };
}

// ---- cuckoo chick: far too big for the nest; it shoves the little one out, then takes the worm the parent brings
const WORM = '#ff7f9e';
// a small songbird facing +x: yellow with brown wings (the little one and its parent)
function songbird(p, k, cap) {
  const O = grp(p), R = grp(O); O.scale.setScalar(k); ball(R, '#f0c84a', 0.15, 0, 0, 0, 1.2, 1, 1); const H = grp(R, 0.12, 0.17, 0); ball(H, '#f0c84a', 0.11, 0, 0, 0);
  if (cap) ball(H, '#8a5a30', 0.1, -0.02, 0.05, 0, 1.05, 0.65, 1.05);
  const eyes = [-1, 1].map((s) => eye(H, 0.07, 0.025, s * 0.075, 0.05, s));
  const jaws = [1, -1].map((d) => { const g = grp(H, 0.09, -0.025, 0); const c = add(g, new THREE.ConeGeometry(0.05, 0.14, 8), '#e0804f', 0.07, d * 0.012, 0); c.rotation.z = -PI / 2; c.scale.set(0.55, 1, 1); return g; });
  rod(R, '#8a5a30', [-0.14, 0, 0], [-0.33, 0.07, 0], 0.05, 0.02);
  const wings = [-1, 1].map((s) => { const w = grp(R, -0.02, 0.03, s * 0.14); ball(w, '#a8702a', 0.11, -0.04, 0, s * 0.03, 1.4, 0.55, 0.7); return w; });
  return { O, R, H, eyes, wings, open(v) { jaws[0].rotation.z = 0.55 * v; jaws[1].rotation.z = -0.55 * v; }, flap(v) { wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * v; }); } };
}
function cuckoo() {
  const G = new THREE.Group(), A = '#b49ad8', B = '#6f57a0', C = '#ece4f6', W = new THREE.Vector3();
  const nest = grp(G, -0.55, 0.32, 0); for (let i = 0; i < 4; i++) { const t = add(nest, new THREE.TorusGeometry(0.52 - (i % 2) * 0.05, 0.06, 6, 20), i % 2 ? '#8a5a30' : '#b8864a', 0, i * 0.055 - 0.08, 0); t.rotation.x = PI / 2 + (i - 1.5) * 0.07; t.rotation.y = (i % 2 ? 1 : -1) * 0.06; }
  ball(nest, '#6a4424', 0.47, 0, -0.1, 0, 1, 0.45, 1); rod(G, '#5a3a20', [-1.15, 0.0, -0.1], [-0.6, 0.25, -0.1], 0.08, 0.05); loose(bx(G, '#4a3428', 2.7, 0.06, 1.7, 0, -0.03, 0));
  // the cuckoo: a huge baby, all down, stub wings, a bit of its eggshell still on its head, and a mouth as wide as its face
  const Q = grp(G, -0.6, 0.74, 0); ball(Q, A, 0.45, 0, 0, 0, 1.05, 1, 1); ball(Q, C, 0.32, 0.18, -0.08, 0, 0.92, 1, 1.05);
  for (let i = 0; i < 16; i++) { const an = i * 2.4, y = -0.18 + (i % 5) * 0.11, r = Math.sqrt(max(0, 1 - (y / 0.47) ** 2)) * 0.43; ball(Q, i % 3 ? A : C, 0.085, cos(an) * r, y, sin(an) * r); }
  const wings = [-1, 1].map((s) => { const w = grp(Q, 0.0, 0.08, s * 0.42); ball(w, B, 0.12, -0.03, -0.03, s * 0.04, 1.1, 0.75, 0.55); for (let i = 0; i < 3; i++) ball(w, B, 0.05, -0.12, 0.0 - i * 0.05, s * 0.05); return w; });
  const H = grp(Q, 0.16, 0.5, 0); ball(H, A, 0.34, 0, 0, 0); const qeye = [-1, 1].map((s) => eye(H, 0.21, 0.16, s * 0.18, 0.095, s));
  const shellG = grp(H, -0.08, 0.2, 0); shellG.rotation.z = 0.28; add(shellG, new THREE.SphereGeometry(0.25, 16, 8, 0, TAU, 0, PI * 0.45), '#fffaf0', 0, 0, 0); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, c = add(shellG, new THREE.ConeGeometry(0.075, 0.18, 4), '#fffaf0', cos(an) * 0.238, -0.04, sin(an) * 0.238); c.rotation.x = PI; }
  const jaw = (up) => { const g = grp(H, 0.22, -0.07, 0); const o = add(g, new THREE.ConeGeometry(0.27, 0.46, 10), '#ffd23f', 0.22, up * 0.038, 0); o.rotation.z = -PI / 2; o.scale.set(0.42, 1, 1.1); ball(g, '#d81f45', 0.165, 0.14, -up * 0.016, 0, 1.25, 0.24, 0.95); return g; };
  const up = jaw(1), lo = jaw(-1);
  // the nest's own chick, and its mother: the same yellow and brown, but grown, with a brown cap and a long tail
  const chick = songbird(G, 0.95, false), mum = songbird(G, 1.3, true);
  rod(mum.R, '#8a5a30', [-0.2, 0.03, 0], [-0.55, 0.2, 0], 0.06, 0.035); mum.wings.forEach((w, i) => { ball(w, '#8a5a30', 0.11, -0.1, 0.0, (i ? 1 : -1) * 0.12, 1.3, 0.3, 1.3); });
  const legs = [-1, 1].map((s) => rod(mum.O, '#c96a2a', [0, -0.08, s * 0.07], [0.03, -0.22, s * 0.07], 0.018));
  const soil = loose(grp(G, 0.66, 0, 0.12)); ball(soil, '#2e1e16', 0.17, 0, 0.0, 0, 1.3, 0.25, 1); for (const [x, z] of [[-0.2, 0.08], [0.18, 0.1], [0.1, -0.14]]) ball(soil, '#6a4a34', 0.05, x, 0.02, z);
  const worm = loose(grp(G)), segs = Array.from({ length: 9 }, () => ball(worm, WORM, 0.055, 0, 0, 0));
  const GROUND = [1.12, 0.29, 0.12], HOVER = [0.56, 1.66, 0.04], SEAT = [0.07, 0.55, 0.38], DOWN = [0.14, 0.15, 0.66], HOLE = new THREE.Vector3(0.66, 0.04, 0.12);
  return { G, tick(u) {
    const breathe = sin(u * TAU * 7), shove = S(0.07, 0.17, u) - S(0.23, 0.31, u), wind = hump(0.01, 0.1, u);
    const gape = S(0.36, 0.45, u) - S(0.63, 0.67, u), gulp = hump(0.645, 0.74, u), glad = S(0.67, 0.71, u) * (1 - S(0.8, 0.85, u));
    Q.position.set(-0.6 - 0.07 * wind + 0.3 * shove, 0.74 + 0.07 * gape + 0.012 * breathe - 0.04 * gulp, 0); Q.rotation.z = -0.32 * shove + 0.1 * wind;
    Q.scale.set(1 + 0.012 * breathe + 0.1 * gulp, 1 - 0.012 * breathe - 0.07 * gulp, 1 + 0.08 * gulp);
    wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.4 * shove + 0.9 * gape * (0.5 - 0.5 * cos(u * TAU * 22))); });
    const open = 0.05 + gape * (0.68 + 0.1 * sin(u * TAU * 30)); up.rotation.z = open; lo.rotation.z = -open;
    H.rotation.z = 0.42 * gape - 0.1 * wind - 0.22 * gulp; H.rotation.y = -0.45 * gape - 0.1 * glad;
    qeye.forEach((e) => { e.scale.y = blink(u, [0.16, 0.34, 0.92], 0.022) * (1 - 0.85 * glad); });
    // the little one: heaved over the rim, stays on the ground watching, and only at the very end flutters back
    const fall = clamp((u - 0.13) / 0.11, 0, 1), back = clamp((u - 0.82) / 0.15, 0, 1), b = S(0, 1, back), away = S(0, 1, fall) * (1 - b), O = chick.O;
    const pushX = max(SEAT[0], Q.position.x + 0.7);
    O.position.set(mix(back > 0 ? SEAT[0] : pushX, DOWN[0], away), mix(SEAT[1], DOWN[1], (back > 0 ? 1 - b : fall * fall)) + 0.22 * hump(0.1, 0.2, u) + 0.4 * sin(PI * back), mix(SEAT[2], DOWN[2], away));
    O.rotation.z = -TAU * S(0, 1, fall); O.rotation.y = -0.3 * (1 - away) + 0.9 * away * S(0.24, 0.3, u);
    const sad = S(0.27, 0.34, u) * (1 - S(0.79, 0.83, u));
    chick.H.rotation.z = -0.15 * sad + 0.55 * S(0.4, 0.46, u) * (1 - S(0.6, 0.66, u)); chick.open(0.6 * hump(0.12, 0.26, u)); chick.flap(1.2 * min(1, hump(0.11, 0.27, u) + hump(0.8, 0.99, u)) * sin(u * TAU * 30));
    chick.eyes.forEach((e) => { e.scale.y = blink(u, [0.05, 0.5, 0.74], 0.022); });
    // the mother: tugs a worm out of the ground, flies up with it, drops it into the gape, flies back down
    const tug = S(0.24, 0.3, u), pull = S(0.3, 0.38, u), rise = S(0.39, 0.52, u), land = S(0.66, 0.79, u), k = rise * (1 - land), M = mum.O;
    const dip = tug * (1 - pull);
    M.position.set(mix(GROUND[0], HOVER[0], k), mix(GROUND[1], HOVER[1], k) + 0.06 * k * sin(u * TAU * 26) + 0.2 * pull * (1 - rise), mix(GROUND[2], HOVER[2], k)); M.rotation.y = PI; M.rotation.z = 0;
    mum.H.rotation.z = -1.0 * dip - 0.45 * k * S(0.52, 0.57, u) * (1 - S(0.62, 0.66, u));
    const flying = min(1, k * 5); mum.flap(1.35 * flying * sin(u * TAU * 34)); mum.open(0.25 + 0.4 * hump(0.57, 0.64, u));
    legs.forEach((l) => { l.scale.y = 1 - 0.3 * flying; });
    mum.eyes.forEach((e) => { e.scale.y = blink(u, [0.12, 0.7, 0.9], 0.022); });
    G.updateMatrixWorld(true); const beak = mum.H.localToWorld(W.set(0.23, -0.04, 0)).clone(), mouth = H.localToWorld(W.set(0.4, -0.07, 0)).clone();
    const inBeak = S(0.28, 0.3, u), freed = S(0.33, 0.39, u), drop = S(0.57, 0.625, u), eaten = S(0.615, 0.655, u), regrow = S(0.84, 0.93, u), gone = u > 0.8 ? 1 : 0; // once eaten (size 0) it goes back to the ground unseen
    segs.forEach((g, i) => {
      const f = i / 8, poke = new THREE.Vector3(HOLE.x + 0.03 * sin(i + u * TAU * 8), HOLE.y + 0.2 * f, HOLE.z);
      const stretch = HOLE.clone().lerp(beak, f), hang = new THREE.Vector3(beak.x + 0.05 * sin(i * 1.1 + u * TAU * 14), beak.y - (1 - f) * 0.34, beak.z);
      const p = poke.clone().lerp(stretch, inBeak * (1 - gone)).lerp(hang, freed * (1 - gone));
      p.lerp(new THREE.Vector3(mouth.x, mouth.y + 0.06 * (1 - f) * (1 - eaten), mouth.z), drop * (1 - gone));
      g.position.copy(p); g.scale.setScalar(max(0.001, u > 0.8 ? regrow : 1 - eaten));
    });
  } };
}

// ---- jigsaw piece: its knob won't go in the gap on one side, the tab on the other won't go in its hole
function jigShape() {
  const s = new THREE.Shape(), h = 0.36; s.moveTo(-h, -h); s.lineTo(h, -h);
  s.lineTo(h, -0.09); s.absarc(h + 0.17, 0, 0.16, PI * 1.19, PI * 0.81, false); s.lineTo(h, h);
  s.lineTo(0.09, h); s.absarc(0, h + 0.17, 0.16, PI * 1.69, PI * 1.31, false); s.lineTo(-h, h);
  s.lineTo(-h, 0.09); s.absarc(-h + 0.17, 0, 0.16, PI * 0.81, PI * 1.19, true); s.lineTo(-h, -h);
  return s;
}
function piece() {
  const G = new THREE.Group(), A = '#8ee05a', B = '#3f8a2c', W = '#9aa2c8';
  loose(bx(G, '#2c3350', 3.5, 0.06, 0.9, 0, -0.03, 0));
  const slab = (shape, x) => { const g = grp(G, x, 0, 0); extrude(g, W, shape, 0.26); return g; };
  const ys = 0.7;
  const r = new THREE.Shape(); r.moveTo(0, 0); r.lineTo(0.42, 0); r.lineTo(0.42, 1.25); r.lineTo(0, 1.25); r.lineTo(0, ys + 0.11); r.lineTo(0.26, ys); r.lineTo(0, ys - 0.11); r.lineTo(0, 0);
  const l = new THREE.Shape(); l.moveTo(0, 0); l.lineTo(-0.42, 0); l.lineTo(-0.42, 1.25); l.lineTo(0, 1.25); l.lineTo(0, ys + 0.18); l.lineTo(0.24, ys + 0.18); l.lineTo(0.24, ys - 0.18); l.lineTo(0, ys - 0.18); l.lineTo(0, 0);
  const XR = 1.25, XL = -1.3, R = slab(r, XR), L = slab(l, XL);
  const crosses = [1.3, -1.35].map((x) => { const g = grp(G, x, 1.6, 0.1); for (const a of [PI / 4, -PI / 4]) bx(g, '#ff4a5a', 0.52, 0.13, 0.1, 0, 0, a > 0 ? 0 : 0.01).rotation.z = a; return g; });
  const P = grp(G), Bd = grp(P, 0, ys, 0); extrude(Bd, A, jigShape(), 0.24);
  const F = grp(Bd, 0.03, 0.14, 0.15); const eyes = [-1, 1].map((s) => { const e = grp(F, s * 0.13, 0, 0); ball(e, PALE, 0.1, 0, 0, 0, 1, 1, 0.5); const q = ball(e, INK, 0.055, 0, 0, 0.05, 1, 1, 0.5); return { e, q }; });
  const brows = [-1, 1].map((s) => bx(F, INK, 0.14, 0.035, 0.03, s * 0.13, 0.14, 0.03));
  const mouth = ball(F, INK, 0.06, 0, -0.25, 0, 1.6, 0.55, 0.4);
  const legs = [-1, 1].map(() => { const set = limb(P, B, 0.065), foot = ball(P, B, 0.1, 0, 0, 0, 1.5, 0.65, 1.2); return { set: (a, b) => { set(a, b); foot.position.set(b[0] + 0.03, b[1], b[2] + 0.03); } }; });
  const atR = XR - 0.53 - 0.115, atL = XL + 0.24 + 0.36; // where the knob, or the left edge, touches
  // two tries each: run in, stop dead, pull back, try again
  const hit = (t, a) => S(a, a + 0.035, t) - S(a + 0.06, a + 0.095, t);
  const pos = (t) => (atR - 0.14) * S(0.02, 0.14, t) + 0.14 * (hit(t, 0.155) + S(0.265, 0.3, t)) - 0.14 * S(0.37, 0.42, t)
    + (atL + 0.14 - (atR - 0.14)) * S(0.44, 0.6, t) - 0.14 * (hit(t, 0.615) + S(0.725, 0.76, t)) + 0.14 * S(0.83, 0.87, t) - (atL + 0.14) * S(0.89, 0.99, t);
  const travel = (t) => { let d = 0; for (let i = 1; i <= 120; i++) d += Math.abs(pos(t * i / 120) - pos(t * (i - 1) / 120)); return d; };
  const total = travel(1);
  return { G, tick(u) {
    const x = pos(u), walk = min(1, Math.abs(pos(min(1, u + 0.004)) - pos(max(0, u - 0.004))) / 0.006);
    const d = travel(u) * (0.3 * Math.round(total / 0.3) / total), bob = 0.05 * walk * (0.5 - 0.5 * cos(d * TAU / 0.3 * 2));
    const xR = hump(0.175, 0.235, u) + hump(0.28, 0.34, u), xL = hump(0.635, 0.695, u) + hump(0.74, 0.8, u);
    const badR = S(0.185, 0.215, u) * (1 - S(0.38, 0.42, u)), badL = S(0.645, 0.675, u) * (1 - S(0.84, 0.88, u)), sad = max(S(0.33, 0.37, u) - S(0.44, 0.48, u), S(0.79, 0.83, u) - S(0.91, 0.95, u));
    P.position.set(x, bob, 0); Bd.rotation.z = 0.07 * walk * sin(d * TAU / 0.3); Bd.rotation.y = 0.5 * sad * sin(u * TAU * 22);
    Bd.scale.set(1, 1 - 0.035 * sad + 0.008 * sin(u * TAU * 8), 1);
    legs.forEach((g, i) => { const [dx, lift] = gait(d, 0.3, i * 0.5), side = i ? 1 : -1; g.set([side * 0.2, -0.0 + ys - 0.34, 0], [side * 0.21 + dx * walk, 0.07 + 0.1 * lift * walk - bob, 0]); });
    const look = 1 - 2 * (S(0.41, 0.46, u) - S(0.88, 0.92, u));
    eyes.forEach(({ e, q }) => { q.position.x = 0.04 * look; q.position.y = -0.03 * sad; e.scale.y = blink(u, [0.1, 0.43, 0.55, 0.93], 0.022); });
    brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * (0.15 + 0.35 * sad); });
    mouth.scale.set(1.6 - 0.5 * sad, 0.55 + 0.8 * (badR * (1 - sad) + badL * (1 - sad)), 0.4);
    crosses.forEach((c, i) => { const k = i ? badL : badR; c.scale.setScalar(max(0.001, k * (1 + 0.3 * hump(i ? 0.645 : 0.185, i ? 0.69 : 0.23, u) + 0.2 * (i ? xL : xR)))); });
    R.position.x = XR + 0.045 * xR; L.position.x = XL - 0.045 * xL;
  } };
}

// ---- moles: the same pink star of a nose, pink digging paws and small bright eyes
const FUR = '#8d5a86', BELLY = '#c58fb0', PINK = '#ff9db4';
function moleHead(p, goggles) {
  ball(p, FUR, 0.27, 0, 0, 0, 1.1, 0.95, 1); rod(p, BELLY, [0.18, -0.04, 0], [0.42, -0.07, 0], 0.13, 0.07); const nose = ball(p, PINK, 0.1, 0.45, -0.06, 0);
  p.userData.eyes = []; for (const s of [-1, 1]) { if (goggles) { const g = grp(p, 0.22, 0.11, s * 0.14); g.rotation.y = -s * 0.35; const t = add(g, new THREE.TorusGeometry(0.11, 0.035, 8, 16), '#ffb43a'); t.rotation.y = PI / 2; p.userData.eyes.push(eye(g, -0.02, 0, 0, 0.085, s)); } else p.userData.eyes.push(eye(p, 0.22, 0.11, s * 0.13, 0.085, s)); tube(p, PALE, [[0.36, -0.08, s * 0.08], [0.42, -0.1, s * 0.22], [0.4, -0.06, s * 0.34]], 0.012); }
  if (goggles) { const t = add(p, new THREE.TorusGeometry(0.28, 0.035, 8, 20), '#8a5a1e', 0.02, 0.09, 0); t.rotation.x = PI / 2; }
  return nose;
}
function paw(p, x, y, z, s, k = 1) { const g = grp(p, x, y, z); ball(g, PINK, 0.12 * k, 0, 0, 0, 1.2, 0.55, 1); for (let i = -1; i <= 1; i++) rod(g, PALE, [0.08 * k, 0, i * 0.07 * k], [0.22 * k, -0.02, i * 0.1 * k], 0.028 * k, 0.006); g.rotation.y = -s * 0.25; return g; }
function moleLinker() {
  const G = new THREE.Group(); loose(bx(G, '#34405f', 2.8, 0.1, 1.6, 0, -0.06, 0));
  const spots = [[-0.78, 0.05], [1.0, -0.35], [0.28, 0.5]];
  const holes = spots.map(([x, z]) => { const o = add(G, new THREE.CylinderGeometry(0.47, 0.47, 0.03, 20), INK, x, 0.005, z); const rim = loose(add(G, new THREE.TorusGeometry(0.49, 0.05, 8, 24), '#d9a04a', x, 0.02, z)); o.userData.detached = true; rim.rotation.x = PI / 2; const lid = loose(grp(G, x, 0.04, z - 0.49)); add(lid, new THREE.CylinderGeometry(0.47, 0.47, 0.05, 20), '#6b7aa8', 0, 0, 0.48); bx(lid, '#d9a04a', 0.24, 0.08, 0.08, 0, 0.03, 0.76); return lid; });
  const M = grp(G), body = grp(M); M.scale.setScalar(1.45); ball(body, FUR, 0.31, 0, 0.36, 0, 1, 1.15, 1); ball(body, BELLY, 0.22, 0.14, 0.32, 0, 0.85, 1.2, 1); const H = grp(body, 0.04, 0.72, 0); const nose = moleHead(H, false);
  const paws = [-1, 1].map((s) => paw(body, 0.2, 0.22, s * 0.21, s, 1.15));
  const dirt = [0, 1, 2, 3, 4, 5].map((i) => ball(G, '#d9a04a', 0.05, 0, 0, 0));
  return { G, tick(u) {
    const k = min(2, floor(u * 3)), v = u * 3 - k, [x, z] = spots[k];
    // the lid lifts, the mole rises (a small overshoot), looks about, sinks, the lid shuts; everything is gone between hatches
    const rise = S(0.1, 0.3, v) * (1 - S(0.74, 0.9, v)), pop = rise + 0.13 * hump(0.26, 0.4, v) - 0.08 * hump(0.66, 0.76, v), w = S(0.08, 0.2, v) * (1 - S(0.82, 0.92, v));
    M.position.set(x, 0, z); body.scale.set(max(0.001, w), max(0.001, pop), max(0.001, w));
    H.rotation.y = 0.95 * (S(0.36, 0.45, v) - 2 * S(0.52, 0.62, v) + S(0.66, 0.74, v)); H.rotation.z = 0.12 * hump(0.3, 0.44, v) + 0.05 * sin(u * TAU * 12);
    nose.scale.setScalar(1 + 0.16 * (0.5 - 0.5 * cos(u * TAU * 24)));
    const out = S(0.2, 0.34, v) * (1 - S(0.7, 0.82, v));
    paws.forEach((p, i) => { p.position.y = 0.22 + 0.035 * (0.5 - 0.5 * cos(u * TAU * 15 + i * PI)) * out; });
    holes.forEach((l, i) => { l.rotation.x = i === k ? -(1.75 * (S(0.0, 0.14, v) - S(0.88, 1, v)) + 0.1 * hump(0.12, 0.24, v)) : 0; });
    dirt.forEach((d, i) => { const q = clamp((v - 0.12) / 0.3, 0, 1), a = i * TAU / 6; d.scale.setScalar(max(0.001, sin(PI * q))); d.position.set(x + cos(a) * (0.45 + 0.35 * q), 0.06 + 1.2 * q * (1 - q), z + sin(a) * (0.45 + 0.35 * q)); });
    H.userData.eyes.forEach((e) => { e.scale.y = blink(v, [0.48], 0.07); });
  } };
}
function moleEpt() {
  const G = new THREE.Group(); loose(bx(G, '#1f4a4c', 3.0, 0.1, 2.45, 0.1, -0.06, 0.12));
  const P = '#cfe8e4';
  // the fence stands across the back half; the only way through is the gate in front of it
  const fence = grp(G, 0.3, 0, 0); for (const z of [-0.95, -0.63, -0.32, 0]) { rod(fence, P, [0, 0, z], [0, 0.68, z], 0.05); ball(fence, P, 0.07, 0, 0.69, z); } for (const y of [0.2, 0.46]) rod(fence, P, [0, y, -0.95], [0, y, 0], 0.035);
  const knob = grp(fence, 0, 0.73, 0); ball(knob, '#e8c868', 0.1, 0, 0, 0, 1, 0.5, 1); const red = ball(knob, '#e8384a', 0.09, 0, 0.06, 0, 1, 0.75, 1), green = ball(knob, '#6cf06a', 0.09, 0, 0.06, 0, 1, 0.75, 1);
  rod(G, P, [0.3, 0, 1.17], [0.3, 0.6, 1.17], 0.06); const gate = grp(G, 0.3, 0.55, 1.17); rod(gate, '#ffb43a', [0, 0, 0], [0, 0, -1.03], 0.06); for (const z of [-0.28, -0.56, -0.84]) ball(gate, INK, 0.07, 0, 0, z, 1, 1, 0.6); ball(gate, '#ffb43a', 0.1, 0, 0, 0);
  const M = grp(G), B = grp(M); B.scale.setScalar(1.15); ball(B, FUR, 0.27, -0.14, 0.27, 0, 1.45, 0.95, 1); ball(B, BELLY, 0.2, -0.1, 0.17, 0, 1.5, 0.8, 1); const H = grp(B, 0.3, 0.36, 0); moleHead(H, true); rod(B, PINK, [-0.5, 0.25, 0], [-0.72, 0.36, 0], 0.035, 0.015);
  const crosses = H.userData.eyes.map((e) => { const g = grp(e, 0.1, 0, 0); for (const a of [PI / 4, -PI / 4]) bx(g, INK, 0.025, 0.2, 0.045, a * 0.004, 0, 0).rotation.x = a; return g; });
  const paws = [-1, 1].map((s) => paw(M, 0.26, 0.09, s * 0.3, s, 1.3)), arms = [-1, 1].map(() => limb(M, FUR, 0.09, 0.07));
  const mound = grp(G), heap = grp(mound); heap.scale.setScalar(1.4); for (const [x, r] of [[0, 0.24], [-0.27, 0.17], [-0.5, 0.11]]) ball(heap, '#c79a68', r, x, 0.02, 0, 1.2, 0.85, 1.2); for (const s of [-1, 1]) rod(heap, PINK, [0.3, 0.05, s * 0.08], [0.34, 0.12, s * 0.1], 0.04, 0.02); ball(heap, PINK, 0.08, 0.27, 0.14, 0);
  const trail = Array.from({ length: 5 }, (_, i) => loose(ball(G, '#8a6a48', 0.13, -1.45 + i * 0.2, 0.01, -0.45, 1.2, 0.55, 1.2)));
  const dust = Array.from({ length: 6 }, () => loose(ball(G, '#c79a68', 0.08, 0, 0, 0)));
  const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, r = i % 2 ? 0.075 : 0.18; star[i ? 'lineTo' : 'moveTo'](r * cos(a), r * sin(a)); }
  const stars = [0, 1, 2].map(() => { const g = grp(G); g.rotation.y = 0.55; extrude(g, '#ffe27a', star, 0.05); return g; });
  const Z0 = -0.45, Z1 = 0.58;
  return { G, tick(t) { const u = (t + 0.13) % 1;
    // tunnel in, slam the fence, surface seeing stars, go to the gate, hit the button, walk through, dig in
    const run = S(0.02, 0.24, u) ** 1.0, slam = 0.24, after = max(0, u - slam);
    const shake = after > 0 ? -0.34 * Math.exp(-after * 22) * sin(after * 90) * (1 - S(0.36, 0.42, u)) : 0; fence.rotation.z = shake;
    const up = S(0.26, 0.32, u), down = S(0.84, 0.9, u);
    if (u < 0.55) { const k = S(0.0, 0.05, u) * (1 - up); mound.position.set(-1.0 + 0.82 * run * run - 0.12 * hump(0.24, 0.3, u), 0, Z0); mound.scale.set(max(0.001, k), max(0.001, k * (1 + 0.6 * hump(0.23, 0.28, u) + 0.15 * sin(u * TAU * 28))), max(0.001, k)); }
    else { const k = down * (1 - S(0.94, 0.995, u)); mound.position.set(1.1 + 0.2 * S(0.9, 0.99, u), 0, Z1); mound.scale.set(max(0.001, k), max(0.001, k), max(0.001, k)); }
    trail.forEach((d, i) => { const k = S(0, 0.15, run * run * 0.82 - (i * 0.2 - 0.0) + 0.15) * (1 - S(0.42, 0.52, u)) * S(0.02, 0.05, u); d.scale.set(max(0.001, 1.2 * k), max(0.001, 0.55 * k), max(0.001, 1.2 * k)); });
    dust.forEach((d, i) => { const q = clamp((u - 0.24) / 0.09, 0, 1), a = i * TAU / 6; d.scale.setScalar(max(0.001, sin(PI * q))); d.position.set(0.1 + 0.45 * q * cos(a) - 0.2 * q, 0.15 + 0.9 * q * (1 - q * 0.6), Z0 + 0.45 * q * sin(a)); });
    const shown = S(0.26, 0.3, u) * (1 - S(0.87, 0.91, u)), rise = S(0.27, 0.33, u) + 0.15 * hump(0.31, 0.37, u);
    const cross1 = S(0.5, 0.57, u), x = mix(-0.82, -0.72, S(0.55, 0.62, u)) + 1.82 * S(0.7, 0.85, u), z = mix(Z0, Z1, cross1);
    M.position.set(x, 0, z); M.scale.set(max(0.001, shown), max(0.001, rise * (1 - 0.95 * down) * shown), max(0.001, shown));
    M.rotation.y = -(PI / 2) * (S(0.47, 0.51, u) - S(0.55, 0.6, u));
    const dazed = S(0.29, 0.33, u) - S(0.46, 0.5, u); B.rotation.x = 0.18 * dazed * sin(u * TAU * 16); H.rotation.y = -0.75 * dazed + 0.2 * dazed * cos(u * TAU * 16);
    const walking = min(1, (hump(0.49, 0.6, u) + hump(0.55, 0.64, u) + hump(0.68, 0.87, u)) * 1.8), travel = (Z1 - Z0) * cross1 + 0.1 * S(0.55, 0.62, u) + 1.82 * S(0.7, 0.85, u);
    const press = S(0.62, 0.66, u) - S(0.69, 0.72, u), slap = hump(0.6, 0.66, u);
    paws.forEach((p, i) => { const [dx, lift] = gait(travel, 0.33, i * 0.5), sd = i ? 1 : -1; let at = [0.26 + dx * walking, 0.09 + 0.07 * lift * walking, sd * 0.3];
      if (i === 0) { const goal = [0.26 - x, 0.93, 0.03 - z]; at = at.map((v, j) => mix(v, goal[j], press)); at[1] += 0.16 * slap * (1 - press); }
      p.position.set(...at); arms[i]([0.08, 0.3, sd * 0.14], [at[0], at[1] + 0.02, at[2]]); });
    const on = S(0.65, 0.68, u) * (1 - S(0.93, 0.98, u)); knob.position.y = 0.73 - 0.04 * hump(0.64, 0.69, u); red.scale.set(max(0.001, 1 - on), max(0.001, 0.75 * (1 - on)), max(0.001, 1 - on)); green.scale.set(max(0.001, on * 1.05), max(0.001, 0.8 * on), max(0.001, on * 1.05));
    gate.rotation.x = 1.5 * (S(0.67, 0.73, u) - S(0.9, 0.98, u));
    stars.forEach((s, i) => { const an = u * TAU * 7 + i * TAU / 3; s.scale.setScalar(max(0.001, dazed)); s.position.set(x + 0.35 + 0.42 * cos(an), 1.12 + 0.07 * sin(an * 2), z + 0.42 * sin(an)); });
    crosses.forEach((c) => c.scale.setScalar(max(0.001, dazed))); H.userData.eyes.forEach((e) => { e.children[1].scale.setScalar(max(0.001, 1 - dazed)); e.scale.y = blink(u, [0.56, 0.78], 0.022); });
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
  const feet = [-1, 1].map((s) => { const leg = limb(D, BILL, 0.035), f = ball(D, BILL, 0.09, 0, 0, 0, 1.3, 0.3, 1.1); return (dx, y) => { leg([-0.02, 0.2, s * 0.14], [-0.02 + dx, y, s * 0.14]); f.position.set(0.07 + dx, y, s * 0.14); }; }); feet.forEach((f) => f(0, 0.03));
  const eyes = R.children.length && H.children.filter((o) => o.isGroup);
  return { D, R, H, wings, blink(k) { eyes.forEach((e) => { e.scale.y = k; }); }, peep(v) { low.position.y = -0.09 - 0.08 * v; low.rotation.z = -0.5 * v; top.rotation.z = 0.25 * v; }, waddle(dist, stride, v) { R.rotation.x = 0.17 * v * sin(TAU * dist / stride); R.position.y = 0.025 * v * (0.5 - 0.5 * cos(2 * TAU * dist / stride)); feet.forEach((f, i) => { const [dx, lift] = gait(dist, stride, i * 0.5); f(dx * v, 0.03 + 0.08 * lift * v); }); } };
}
function orphan() {
  const G = new THREE.Group(); loose(bx(G, '#2a2633', 3.2, 0.06, 1.9, 0, -0.03, -0.3));
  // the init tower: a hollow house with a door facing the front
  const T = grp(G, 0.95, 0, -0.1), W = '#8d86a8', W2 = '#a59ec2';
  for (const x of [-0.47, 0.47]) bx(T, W, 0.16, 1.2, 1.38, x, 0.6, -0.66); bx(T, W, 0.78, 1.2, 0.08, 0, 0.6, -1.31); bx(T, W2, 1.1, 0.2, 1.42, 0, 1.28, -0.66); for (const x of [-0.45, 0.45]) bx(T, W2, 0.2, 1.2, 0.08, x, 0.6, 0);
  add(T, new THREE.ConeGeometry(0.85, 0.6, 4), '#d9a04a', 0, 1.68, -0.66).rotation.y = PI / 4; bx(T, '#ffd98a', 0.7, 1.1, 0.02, 0, 0.6, -1.26);
  const leaves = [-1, 1].map((sd) => { const g = grp(T, sd * 0.38, 0, 0.01); bx(g, '#6a4a3a', 0.375, 1.18, 0.05, -sd * 0.19, 0.59, 0); ball(g, '#e8c868', 0.045, -sd * 0.31, 0.55, 0.04); return { g, sd }; });
  const bush = grp(G, -1.18, 0, 0.23); for (const [x, y, z, r] of [[0, 0.32, 0, 0.45], [-0.32, 0.26, 0, 0.32], [0.32, 0.26, 0, 0.32], [0, 0.93, 0, 0.42], [-0.3, 0.72, 0, 0.34], [0.3, 0.72, 0, 0.34]]) ball(bush, y > 0.5 ? '#3f7a52' : '#2f5f42', r, x, y, z, 1, 1, 0.75);
  const d = duck(G, '#ffd84a', '#d8a820', 0.66), mum = duck(G, '#b8804a', '#8a5a30', 0.92), old = duck(G, '#f4f0e6', '#b9b0c8', 0.86);
  const hug = loose(grp(G)), wing = limb(hug, '#d9d2e8', 0.05, 0.12), wingTip = ball(hug, '#d9d2e8', 0.12, 0, 0, 0); // it closes round the duckling and lets go
  const ask = grp(G); const hook = add(ask, new THREE.TorusGeometry(0.13, 0.045, 8, 16, PI * 1.45), PALE, 0, 0.17, 0); hook.rotation.z = -PI * 0.5; rod(ask, PALE, [0, 0.05, 0], [0, -0.04, 0], 0.045); ball(ask, PALE, 0.055, 0, -0.17, 0);
  const tears = [0, 1, 2, 3].map(() => loose(ball(G, '#7fd8ff', 0.055, 0, 0, 0, 0.8, 1.3, 0.8)));
  const heart = grp(G); for (const s of [-1, 1]) ball(heart, '#ff6a8a', 0.09, s * 0.07, 0, 0); add(heart, new THREE.ConeGeometry(0.15, 0.17, 12), '#ff6a8a', 0, -0.11, 0).rotation.z = PI;
  const go = (t, pts) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const a = pts[i - 1], b = pts[i], k = S(0, 1, (t - a[0]) / (b[0] - a[0])); return [mix(a[1], b[1], k), mix(a[2], b[2], k)]; } return pts[pts.length - 1].slice(1); };
  // [u, x, z]
  const DP = [[0, 0.2, 0.45], [0.45, 0.2, 0.45], [0.6, 0.85, 0.5], [0.66, 0.85, 0.5], [0.76, 0.8, -0.3], [0.82, 0.8, -0.4]];
  const MP = [[0, -0.62, -0.32], [0.07, -0.62, -0.32], [0.21, -1.5, -0.7], [0.83, -1.5, -0.7], [0.97, -0.62, -0.32], [1, -0.62, -0.32]];
  const dk = (t) => (t < 0.835 ? go(t, DP) : go(t - 0.01, [[0.82, -1.15, -0.25], [0.825, -1.15, -0.25], [0.915, -0.18, -0.02], [0.985, 0.2, 0.45]]));
  // distance walked up to each moment, leaving out the unseen move from the house to behind the bush
  const odo = (pos) => { const t = [0]; let q = pos(0); for (let i = 1; i <= 1000; i++) { const n = pos(i / 1000), d = Math.hypot(n[0] - q[0], n[1] - q[1]); t.push(t[i - 1] + (d < 0.1 ? d : 0)); q = n; } return (u) => { const k = min(999, floor(u * 1000)); return mix(t[k], t[k + 1], u * 1000 - k); }; };
  const dOdo = odo(dk), mOdo = odo((t) => go(t, MP));
  const step = (o, pos, far, u, stride) => { const [x, z] = pos(u), a = pos(max(0, u - 0.004)), b = pos(min(1, u + 0.004)), sp = Math.hypot(b[0] - a[0], b[1] - a[1]); o.D.position.x = x; o.D.position.z = z; o.waddle(far(u) / o.D.scale.x, stride, sp > 0.1 ? 0 : min(1, sp / 0.012)); };
  return { G, tick(u) {
    step(d, dk, dOdo, u, 0.36); step(mum, (t) => go(t, MP), mOdo, u, 0.5);
    // the parent turns away and goes behind the bush; a new one brings the next duckling out
    const away = S(0.05, 0.1, u) - S(0.81, 0.83, u); mum.D.rotation.y = head(-1, -0.35) * away + 0.0;
    if (u > 0.83) mum.D.rotation.y = 0;
    mum.H.rotation.z = -0.2 * (1 - away) * (1 - S(0.05, 0.1, u)) ; mum.blink(blink(u, [0.03, 0.14, 0.93], 0.022));
    const lost = S(0.2, 0.24, u) - S(0.45, 0.48, u), watch = S(0.07, 0.12, u) - S(0.2, 0.24, u), inward = S(0.66, 0.7, u) - S(0.83, 0.835, u);
    d.D.rotation.y = (u < 0.66 ? PI * watch + lost * 1.5 * sin(TAU * S(0.23, 0.45, u) * 1.5) : 0) + (PI / 2) * inward;
    d.D.position.y = 0.14 * hump(0.45, 0.49, u);
    d.peep(lost * max(0, sin(u * TAU * 17)) ** 2); d.H.rotation.z = 0.3 * lost * (0.3 - 1) - 0.25 * S(0.62, 0.66, u) * (1 - S(0.8, 0.82, u));
    d.wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.9 * hump(0.44, 0.5, u) + 0.3 * lost * sin(u * TAU * 17)); });
    d.blink(blink(u, [0.02, 0.3, 0.55, 0.92], 0.022) * (1 - 0.55 * lost));
    const [x, z] = dk(u);
    const q = lost * S(0.23, 0.27, u); ask.scale.setScalar(max(0.001, q * (1.15 + 0.12 * sin(u * TAU * 9)))); ask.position.set(x, 1.05, z); ask.rotation.y = 0.45;
    tears.forEach((t, i) => { const k = mod1(u * 14 + i / 4), sd = i % 2 ? 1 : -1; t.scale.setScalar(max(0.001, q * sin(PI * k))); t.position.set(x + sd * (0.16 + 0.22 * k), 0.53 - 0.45 * k * k, z + 0.14); });
    // the door opens and the keeper comes out to the sill, puts a wing round the little one and takes it in
    const open = S(0.4, 0.46, u) - S(0.77, 0.82, u); leaves.forEach(({ g, sd }) => { g.rotation.y = -sd * 1.55 * open; });
    const out = S(0.43, 0.52, u) - S(0.66, 0.76, u);
    old.D.position.set(0.99, 0, mix(-0.95, -0.22, out)); old.D.rotation.y = -PI / 2 + 0.3 * out * S(0.55, 0.6, u) * -1;
    old.waddle(1.6 * out, 0.4, min(1, hump(0.43, 0.52, u) + hump(0.66, 0.76, u))); old.peep(hump(0.49, 0.58, u) * max(0, sin(u * TAU * 22))); old.H.rotation.z = -0.25 * S(0.6, 0.64, u) * (1 - S(0.7, 0.74, u)); old.blink(blink(u, [0.53, 0.64], 0.022));
    const reach = S(0.57, 0.63, u) * (1 - S(0.75, 0.79, u));
    const a = [old.D.position.x - 0.2, 0.46, old.D.position.z + 0.12], b = [x - 0.14, 0.34, z + 0.22], tip = a.map((v, i) => mix(v, b[i], reach));
    wing(a, tip); wingTip.position.set(...tip); wingTip.scale.setScalar(max(0.001, reach));
    const h = S(0.62, 0.74, u); heart.scale.setScalar(max(0.001, S(0.62, 0.66, u) * (1 - S(0.74, 0.79, u)))); heart.position.set(x, 0.9 + 0.3 * h, z + 0.1);
  } };
}
function microDucks() {
  const G = new THREE.Group(), R = 1.3, AT = 1.85; // AT: where the twig lies, front and centre
  loose(add(G, new THREE.CylinderGeometry(1.6, 1.6, 0.06, 40), '#3a1f45', 0, -0.04, 0));
  add(G, new THREE.CylinderGeometry(0.5, 0.6, 0.22, 24), '#7a4a8c', 0, 0.11, 0); ball(G, '#ff8ae0', 0.4, 0, 0.24, 0, 1, 0.55, 1); add(G, new THREE.TorusGeometry(0.48, 0.05, 8, 28), '#d9a8e8', 0, 0.25, 0).rotation.x = PI / 2;
  // the one thing they all have to get over: a log across the path
  const log = loose(grp(G)); rod(log, '#a86a34', [cos(AT) * 0.86, 0.13, sin(AT) * 0.86], [cos(AT) * 1.68, 0.13, sin(AT) * 1.68], 0.14); for (const r of [0.86, 1.68]) { ball(log, '#e8bb72', 0.125, cos(AT) * r, 0.13, sin(AT) * r); ball(log, '#8a5a30', 0.05, cos(AT) * (r + (r > 1 ? 0.11 : -0.11)), 0.13, sin(AT) * (r + (r > 1 ? 0.11 : -0.11))); }
  const mum = duck(G, '#f4f0e6', '#b9b0c8', 1.1); const kids = [0, 1, 2, 3].map(() => duck(G, '#ffd84a', '#d8a820', 0.62));
  const shadows = [0.4, 0.24, 0.24, 0.24, 0.24].map((r) => loose(add(G, new THREE.CylinderGeometry(r, r, 0.012, 20), '#12071a'))); // left on the floor, so a hop shows
  const put = (d, a, h) => { const near = mod1((a - AT) / TAU + 0.5) * TAU - PI, w = 0.4, j = Math.abs(near) < w ? cos(near / w * PI / 2) : 0; d.D.position.set(R * cos(a), h * j, R * sin(a)); d.D.rotation.y = head(-sin(a), cos(a)); d.D.rotation.order = 'YXZ'; d.R.rotation.z = -0.3 * sin(PI * near / w) * (j > 0 ? 1 : 0); return j; };
  return { G, tick(u) {
    const a0 = u * TAU + 1.0, lap = TAU * R;
    const all = [[mum, 0, 1.1, 0.7], ...kids.map((k, i) => [k, 0.9 + i * 0.6, 0.62, 0.72])];
    all.forEach(([d, back, k, h], i) => {
      const j = put(d, a0 - back, h); shadows[i].position.set(d.D.position.x, 0.001, d.D.position.z); shadows[i].scale.setScalar(1 - 0.3 * j); d.waddle(u * lap / k, lap / k / (i ? 30 : 20), 1 - min(1, j * 3));
      d.wings.forEach((w, n) => { w.rotation.x = (n ? -1 : 1) * 1.3 * j * (0.7 + 0.3 * sin(u * TAU * 40)); }); d.peep(i ? 0 : max(0, sin(u * TAU * 7)) ** 2 * 0.5);
      d.H.rotation.z = 0.07 * sin(u * TAU * 32 - i);
      d.blink(blink(u, [0.2 + i * 0.09, 0.7 + i * 0.04], 0.02));
    });
  } };
}

// ---- index owl: sits on a stack of books, swings its head right round to search, and one book slides out to it
function owl() {
  const G = new THREE.Group(), A = '#7f93c4', B = '#4f619a', C = '#efe6d0', Y = '#ffd23f';
  loose(bx(G, '#3a2a40', 3.0, 0.06, 1.4, 0.1, -0.03, 0));
  const stack = [['#2f7a62', 1.0, 0], ['#c4567c', 0.9, 0.09], ['#e0a03a', 0.96, -0.05]]; stack.forEach(([c, w, t], i) => { const g = grp(G, -0.62, 0.09 + i * 0.18, 0); g.rotation.y = t; bx(g, c, w, 0.18, 0.72, 0, 0, 0); bx(g, C, w - 0.02, 0.11, 0.74, 0.04, 0, 0); });
  // the shelf it searches
  bx(G, '#5a3426', 1.1, 0.1, 0.55, 0.57, 0.05, -0.25); const cols = ['#c8404a', '#2f5a48', '#6a3f86', '#9a5a22', '#2f4a7a'];
  const books = cols.map((c, i) => { const g = grp(G, 0.16 + i * 0.205, 0.1, -0.25), h = [0.76, 0.66, 0.7, 0.62, 0.68][i]; bx(g, c, 0.19, h, 0.45, 0, h / 2, 0); bx(g, '#e8c868', 0.2, 0.05, 0.47, 0, h - 0.14, 0); return g; });
  const O = grp(G, -0.62, 0.54, 0), Bd = grp(O);
  ball(Bd, A, 0.38, 0, 0.42, 0, 0.95, 1.15, 0.95); ball(Bd, C, 0.28, 0.14, 0.36, 0, 0.9, 1.15, 1.05); for (const [y, z] of [[0.42, -0.1], [0.42, 0.1], [0.28, 0], [0.3, -0.18], [0.3, 0.18]]) ball(Bd, B, 0.035, 0.39 - Math.abs(z) * 0.3, y, z, 0.5, 1, 1);
  const wings = [-1, 1].map((s) => { const w = grp(Bd, -0.02, 0.6, s * 0.33); ball(w, B, 0.22, -0.04, -0.2, s * 0.02, 0.9, 1.35, 0.4); return w; });
  rod(Bd, B, [-0.25, 0.2, 0], [-0.45, 0.08, 0], 0.14, 0.06);
  for (const s of [-1, 1]) for (const k of [-1, 0, 1]) rod(O, '#f08a2a', [0.14, 0.05, s * 0.13], [0.31, 0.015, s * 0.13 + k * 0.06], 0.035, 0.012);
  const H = grp(Bd, 0.02, 0.98, 0); ball(H, A, 0.33, 0, 0, 0, 0.95, 0.92, 1.1);
  const eyes = [-1, 1].map((s) => { ball(H, C, 0.19, 0.2, 0.01, s * 0.14, 0.7, 1, 1); const g = grp(H, 0.31, 0.03, s * 0.14); ball(g, Y, 0.115, 0, 0, 0, 0.6, 1, 1); const q = ball(g, INK, 0.07, 0.055, 0, 0, 0.6, 1, 1); return { g, q }; });
  add(H, new THREE.ConeGeometry(0.06, 0.16, 8), '#f08a2a', 0.36, -0.1, 0).rotation.z = PI;
  const tufts = [-1, 1].map((s) => { const g = grp(H, 0.02, 0.23, s * 0.24); add(g, new THREE.ConeGeometry(0.09, 0.26, 8), B, 0, 0.09, 0); g.rotation.x = s * 0.45; return g; });
  const V = new THREE.Vector3(), Q = new THREE.Quaternion(), DOWN = new THREE.Vector3(0, -1, 0);
  return { G, tick(u) {
    // swing right round one way, then the other; reach over, hook the book out with a wing tip, read, push it back
    const look = -2.7 * (S(0.05, 0.17, u) - S(0.2, 0.36, u)) + 2.3 * (S(0.2, 0.36, u) - S(0.38, 0.46, u));
    const reach = S(0.47, 0.55, u) * (1 - S(0.85, 0.91, u)), out = S(0.56, 0.66, u) - S(0.76, 0.85, u), read = S(0.64, 0.68, u) - S(0.76, 0.8, u), breathe = sin(u * TAU * 4);
    H.rotation.y = look - 0.2 * reach; H.rotation.z = -0.3 * reach - 0.12 * read + 0.12 * hump(0.89, 0.98, u); H.rotation.x = 0.2 * hump(0.89, 0.98, u);
    Bd.scale.set(1 + 0.015 * breathe, 1 - 0.012 * breathe, 1 + 0.015 * breathe); Bd.rotation.z = -0.24 * reach + 0.06 * out;
    books[0].position.z = -0.25 + 0.34 * out; books[0].rotation.x = 0.12 * out;
    G.updateMatrixWorld(true);
    // the wing tip rests on the top front edge of the book
    const tip = books[0].localToWorld(V.set(0, 0.77, 0.16)); Bd.worldToLocal(tip);
    const w = wings[1], to = tip.clone().sub(w.position), len = to.length(); Q.setFromUnitVectors(DOWN, to.normalize());
    w.quaternion.identity().slerp(Q, reach); w.scale.set(1 - 0.25 * reach, mix(1, len / 0.47, reach), 1);
    wings[0].rotation.x = 0.06 * hump(0.05, 0.4, u);
    eyes.forEach(({ g, q }) => { const wide = 1 + 0.22 * hump(0.4, 0.56, u); g.scale.set(1, wide * blink(u, [0.03, 0.44, 0.74, 0.94], 0.022), wide); q.position.z = 0.035 * sin(TAU * S(0.66, 0.77, u)); });
    tufts.forEach((t, i) => { t.rotation.z = 0.25 * hump(0.4, 0.56, u) - 0.12 * sin(TAU * S(0.08, 0.4, u)); });
  } };
}

sketch('silverfish-libraries', silverfish, 2.04, 0.35, 0, 7);
sketch('ant-libraries', ant, 1.62, 1.08, 0, 6);
sketch('kangaroo-libraries', kangaroo, 1.9, 1.05, 0, 8);
sketch('cuckoo-linker', cuckoo, 1.48, 0.9, 0, 8.5);
sketch('missing-piece-linker', piece, 1.5, 0.82, 1, 8);
sketch('mole-linker', moleLinker, 1.62, 0.45, 0, 7.5);
sketch('mole-ept', moleEpt, 1.65, 0.4, 0, 8);
sketch('duck-userspace', orphan, 1.68, 0.8, 0, 9);
sketch('duck-microcode', microDucks, 1.6, 0.45, 0, 8);
sketch('owl-libraries', owl, 1.48, 0.8, 0, 7);

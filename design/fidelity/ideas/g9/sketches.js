// Set g9: the goat that no longer walks back, the guard dog that rolls over head and all, and the tower that keeps the same heat as the feverish chip away.
// Bodies copied from sets e13 (goat), e12 (dog, in hound.js), f11 (tower) and e15 (the flame).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { fade } from '../lib/fx.js';
import { guard } from './hound.js';
const SECS = 5, SECS2 = 7.8;

// ---- shared
const PI = Math.PI, abs = Math.abs;
const L = (a, b, k) => a + (b - a) * k, lerp = L;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
function bendy(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [0, 1, 2].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * b[k] + t * t * c[k]); });
const cone = (p, c, r0, r1, h, x, y, z, n = 18) => add(p, new THREE.CylinderGeometry(r1, r0, h, n), c, x, y, z);
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const disc = (p, c, r, h, x, y, z) => add(p, new THREE.CylinderGeometry(r, r, h, 24), c, x, y, z);
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const CA = new THREE.Color(), CB = new THREE.Color();
const tint = (o, a, b, k) => o.material.color.copy(CA.set(a)).lerp(CB.set(b), k);
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => o.scale.setScalar(max(0.001, k));
const E = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const flick = (u, ...at) => 1 - at.reduce((s, a) => s + E(a - 0.03, a, a, a + 0.03, u), 0);
const zero = (k) => max(1e-4, k);
/** a round eye looking along +z, with a pupil that can look about */
function eye(p, x, y, z, r, white = PALE) { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.6); const pu = ball(e, INK, r * 0.52, 0, 0, r * 0.55, 1, 1, 0.5); return { e, look: (a, b) => pu.position.set(a * r * 0.45, b * r * 0.45, r * 0.55), open: (k) => (e.scale.y = max(0.1, k)) }; }
/** an animal's eye that shuts by closing: returns set(open 0..1) */
function sideEye(p, x, y, z, r, s = Math.sign(z) || 1, lid = INK) {
  const g = grp(p, x, y, z), o = grp(g); ball(o, '#fff6d8', r, 0, 0, 0); ball(o, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, lid, [[-r, 0.01, s * r * 0.8], [0, -r * 0.35, s * r * 1.08], [r, 0.01, s * r * 0.8]], r * 0.22);
  const set = (k) => { o.scale.y = max(0.1, k); o.scale.z = 0.7 + 0.3 * k; shut.scale.setScalar(zero(1 - k * 1.6)); };
  set(1); return set;
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };
function limb(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), ea = ball(p, c, r, 0, 0, 0), eb = ball(p, c, r2, 0, 0, 0), up = new THREE.Vector3(0, 1, 0);
  return (a, b) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), len = d.length(); o.position.copy(A).addScaledVector(d, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); ea.position.set(...a); eb.position.set(...b); };
}
function gait(d, off, L, h = 0.1, duty = 0.6) {
  const p = (((d / L + off) % 1) + 1) % 1, a = (L * duty) / 2;
  if (p < duty) return { x: a - 2 * a * (p / duty), y: 0 };
  const q = (p - duty) / (1 - duty); return { x: -a + 2 * a * (0.5 - 0.5 * cos(PI * q)), y: h * sin(PI * q) };
}
const free = loose, C = (h) => new THREE.Color(h);

// ---- the goat nobody can refuse
function goat() {
  const G = new THREE.Group(), coat = '#c4673f', dark = '#6e3524', horn = '#ffd060', belly = '#f0d0a8';
  const P = grp(G), B = grp(P, 0, 0.55, 0);
  ball(B, coat, 0.26, -0.02, 0, 0, 1.45, 1, 0.9); ball(B, belly, 0.2, -0.02, -0.08, 0, 1.4, 0.8, 1); const tail = grp(B, -0.34, 0.12, 0); seg(tail, coat, [0, 0, 0], [-0.07, 0.23, 0], 0.07, 0.05); ball(tail, belly, 0.055, -0.1, 0.21, 0, 0.8, 1.4, 1);
  const N = grp(B, 0.26, 0.1, 0); seg(N, coat, [0, 0, 0], [0.18, 0.2, 0], 0.13, 0.11);
  const H = grp(N, 0.23, 0.26, 0); ball(H, coat, 0.17, 0, 0, 0); rod(H, coat, [0.05, -0.02, 0], [0.31, -0.14, 0], 0.12, 0.065); ball(H, belly, 0.072, 0.31, -0.14, 0);
  const beard = grp(H, 0.19, -0.19, 0); ball(beard, belly, 0.065, 0, 0, 0); rod(beard, belly, [0, 0, 0], [-0.03, -0.32, 0], 0.07, 0.01);
  const eyes = [], ears = []; for (const s of [-1, 1]) { eyes.push(sideEye(H, 0.09, 0.05, s * 0.14, 0.072, s)); const ear = grp(H, -0.07, 0.01, s * 0.14); ball(ear, coat, 0.085, 0, 0, s * 0.15, 0.65, 0.4, 2.0); ball(ear, belly, 0.05, 0.03, 0.012, s * 0.17, 0.7, 0.4, 2.2); ears.push(ear);
    // long, thin horns that rise from the brow and sweep straight back
    const pts = [[0.04, 0.12, s * 0.065], [-0.03, 0.29, s * 0.085], [-0.15, 0.4, s * 0.11], [-0.3, 0.45, s * 0.14], [-0.45, 0.43, s * 0.17]], rad = [0.058, 0.05, 0.04, 0.028, 0.012];
    for (let i = 0; i < 4; i++) { rod(H, horn, pts[i], pts[i + 1], rad[i], rad[i + 1]); ball(H, horn, rad[i], ...pts[i]); } }
  const legs = [[0.24, 1, 0], [0.24, -1, 0.5], [-0.27, 1, 0.5], [-0.27, -1, 0]].map(([x, s, off]) => ({ x, s, off, up: limb(P, coat, 0.075, 0.055), lo: limb(P, dark, 0.05, 0.043), hoof: bx(P, INK, 0.11, 0.07, 0.1, 0, 0, 0) }));
  P.scale.setScalar(0.86);
    // the barrier: two posts and two rails, each rail in two halves that snap apart; a no-entry sign hangs on it
  G.rotation.y = -0.4; const T0 = new THREE.Group(); T0.add(G);
  const rails = []; for (const s of [-1, 1]) { loose(bx(G, '#9aa0b4', 0.11, 0.92, 0.11, 0, 0.46, s * 0.74)); for (const y of [0.36, 0.68]) { const h = loose(grp(G)); bx(h, '#e8e4d8', 0.1, 0.15, 0.68, 0, 0, 0); for (const k of [-0.2, 0.12]) bx(h, '#d8404a', 0.115, 0.155, 0.13, 0, 0, k); rails.push({ h, s, y }); } }
  { const g = grp(rails[3].h, 0.02, -0.02, -0.35), d = disc(g, '#e0303a', 0.31, 0.15, 0, 0, 0); d.rotation.z = PI / 2; bx(g, '#ffffff', 0.17, 0.15, 0.44, 0, 0, 0); }
  const puffs = [...Array(3)].map(() => loose(ball(G, '#aab6d8', 0.09, 0, 0, 0)));
  const XE = 1.3, L = (2 * XE) / 4, HIT = 0.209;
  return { G: T0, post: (c, t) => { const k = 0.07 + 0.93 * (1 - S(0.75, 0.83, t) + S(0.85, 0.95, t)); return k > 0.99 ? c : fade(c, k); }, tick(t) {
    // t = the loop, u = the charge's own clock: it paws, smashes through and stands proud in the wreck; both fade out, and a fresh goat and barrier fade in
    const u = ((t > 0.84 ? t - 1 : t) * SECS - 0.25) / 7;
    const c = min(1, max(0, (u - 0.14) / 0.22)), run = c < 0.5 ? 1.6 * c * c * (1.5 - c) : 0.4 + (c - 0.5) * 1.6 - 0.8 * (c - 0.5) * (c - 0.5);
    P.position.x = -XE + 2 * XE * min(1, run);
    const d = 2 * XE * min(1, run), going = E(0.14, 0.17, 0.33, 0.37, u), walk = going, paw = E(0.01, 0.03, 0.1, 0.13, u), proud = S(0.38, 0.42, u);
    B.position.y = 0.55 + 0.08 * walk * abs(sin((d / L) * PI)) + 0.012 * sin(t * TAU * 6) - 0.05 * E(0.08, 0.12, 0.13, 0.16, u);
    B.rotation.z = 0.08 * walk * sin((d / L) * TAU) - 0.1 * E(0.02, 0.1, 0.32, 0.37, u) + 0.12 * proud;
    const low = E(0.02, 0.12, 0.32, 0.38, u);
    N.rotation.z = -1.0 * low + 0.3 * proud; H.rotation.z = -0.15 * low; beard.rotation.z = 0.9 * low + 0.25 * sin((d / L) * TAU - 1.6) * walk + 0.12 * sin(t * TAU * 5); tail.rotation.z = 0.4 * sin(t * TAU * 10) - 0.3 * low;
    ears.forEach((e, i) => { e.rotation.x = (i ? 1 : -1) * 0.38 + 0.25 * sin((d / L) * TAU - 1.2 + i) * walk; }); eyes.forEach((set) => set(flick(u, 0.46) * (1 - 0.6 * low)));
    legs.forEach((l) => {
      const g = gait(d, l.off, L, 0.2, 0.5), pawing = l.x > 0 && l.s > 0 ? paw : 0, on = going;
      const cz = cos(B.rotation.z), sn = sin(B.rotation.z), hip = [l.x * cz + 0.12 * sn, B.position.y + l.x * sn - 0.12 * cz, l.s * 0.14], sw = sin((u - 0.01) / 0.12 * TAU * 2);
      const foot = [l.x + g.x * on + pawing * (0.14 - 0.24 * max(0, sw)), 0.04 + g.y * on + pawing * 0.14 * abs(sw), l.s * 0.14];
      const knee = [(hip[0] + foot[0]) / 2 + (l.x > 0 ? 0.05 : -0.08), (hip[1] + foot[1]) / 2, l.s * 0.14];
      l.up(hip, knee); l.lo(knee, foot); l.hoof.position.set(foot[0] + 0.02, foot[1] - 0.005, l.s * 0.14);
    });
    puffs.forEach((p, i) => { const k = min(1, max(0, (u - 0.03 - i * 0.03) / 0.07)); p.position.set(-XE - 0.2 - 0.3 * k, 0.08 + 0.16 * k, 0.12 * (i % 2 ? 1 : -1)); p.scale.setScalar(zero(sin(PI * k))); });
    // the halves fly forward and to the sides, and stay where they land
    const fly = min(1, max(0, (u - HIT) / 0.09));
    rails.forEach(({ h, s, y }, i) => {
      const hi = y > 0.5 ? 1 : 0, sign = i === 3, a = [0, y, s * 0.35], b = [0.5 + 0.35 * hi, sign ? 0.12 : 0.09, s * (0.98 + 0.12 * hi)], k = 1 - (1 - fly) ** 2, air = fly < 1 ? sin(PI * fly) : 0;
      h.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 0.38 * air, lerp(a[2], b[2], 1 - (1 - min(1, fly / 0.5)) ** 2));
      h.rotation.set(s * 0.5 * air, s * (0.3 + 0.5 * hi) * k * (sign ? 0 : 1), -(sign ? PI / 2 * k : 1.2 * air));
    });
    G.position.x = 0.05 * E(HIT - 0.003, HIT + 0.005, HIT + 0.01, HIT + 0.04, u) * sin(u * TAU * 30);
  } };
}
sketch('goat-ring-2--fix', goat, 1.42, 0.62, 0, SECS, [0.84]);

// ---- the dog that lets in whoever says nothing
sketch('hound-ring-3--fix', guard, 1.99, 1.02, 0, 9);

// ---- the heat from the feverish chip (e15), the same body and the same moves
function heat(p) {
  const H = free(grp(p)), P = [[0.001, 0], [0.26, 0.03], [0.45, 0.17], [0.52, 0.38], [0.45, 0.62], [0.28, 0.84], [0.12, 1.06], [0.001, 1.26]].map(([a, b]) => new THREE.Vector2(a, b));
  const body = add(H, new THREE.LatheGeometry(new THREE.SplineCurve(P).getPoints(30), 24), '#ff7a26'), base = body.geometry.attributes.position.clone(); ball(H, '#ffd84a', 0.34, 0, 0.36, 0.23, 1, 0.95, 0.95); const ring = grp(H, 0, 0.13, 0); torus(ring, '#ff4a4f', 0.45, 0.085).rotation.x = PI / 2;
  const eyes = [-1, 1].map((k) => { const g = grp(H, k * 0.15, 0.45, 0.5), r = 0.125; ball(g, '#ffffff', r, 0, 0, 0); const q = ball(g, INK, r * 0.56, 0, 0, r * 0.66); g.look = (dx, dy) => q.position.set(dx * r * 0.4, dy * r * 0.4, r * 0.66); return g; });
  return { H, eyes, set(u, floorY, big, lift, squash) {
    H.position.set(0, floorY + lift, 0); H.scale.set(big * (1 + 0.16 * squash), big * (1 - 0.18 * squash), big); ring.scale.setScalar(1 + 0.05 * sin(u * TAU * 8));
    const a = sin(u * TAU * 9), b = sin(u * TAU * 7 + 1), Q = body.geometry.attributes.position; for (let i = 0; i < Q.count; i++) { const y = base.getY(i), k = S(0.45, 1.26, y); Q.setXYZ(i, base.getX(i) + k * 0.16 * a, y + 0.1 * k * b, base.getZ(i)); } Q.needsUpdate = true; body.geometry.computeVertexNormals();
  } };
}
const ownc = (o) => own(o).material.color;
const eyeOn = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.66); return { e, look: (a, b) => q.position.set(a * r * 0.5, b * r * 0.5, r * 0.68) }; };
// ---- a tower block with power for three windows: when a fourth lights, the heat over the roof swells, and another must go dark
function tower() {
  const { G, R } = stage(), WALL = C('#8fa3c8'), WARM = C('#d58f9a'), DARK = C('#1d2340'), LIT = C('#ffe45c'), TRIM = '#d8deee', RED = '#ff4b3e';
  const legs = [-1, 1].map((k) => { const g = grp(R, k * 0.27, 0, 0); bx(g, '#7c3f28', 0.34, 0.12, 0.4, 0.03 * k, 0.06, 0.04); return { k, a: link(R, '#b4603c', 0.12) }; });
  const B = grp(R), wall = ownc(bx(B, '#8fa3c8', 1.12, 1.84, 0.6, 0, 0.92, 0));
  bx(B, TRIM, 1.26, 0.11, 0.72, 0, 1.87, 0); bx(B, TRIM, 1.2, 0.08, 0.66, 0, 0.03, 0);
  bx(B, TRIM, 0.32, 0.31, 0.05, 0, 0.2, 0.3); bx(B, '#7c3f28', 0.24, 0.27, 0.05, 0, 0.19, 0.32); ball(B, '#ffd23e', 0.025, 0.07, 0.19, 0.355);
  const W = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = (c - 1) * 0.35, y = 1.22 - r * 0.33; bx(B, TRIM, 0.3, 0.28, 0.04, x, y, 0.3); W.push({ x: c - 1, y: 1 - r, c: ownc(bx(B, '#1d2340', 0.25, 0.23, 0.04, x, y, 0.315)) }); }
  const eyes = [-1, 1].map((k) => eyeOn(B, k * 0.2, 1.6, 0.3, 0.15)), brows = [-1, 1].map((k) => bx(B, INK, 0.22, 0.045, 0.05, k * 0.22, 1.78, 0.42));
  const F = heat(R);
  // the order they light in: each new one puts out the one that has been lit the longest. The other three are never lit.
  const ORDER = [0, 5, 7, 2, 3, 8], N = ORDER.length;
  return { G, tick(u) {
    const q = u * N, n = min(N - 1, floor(q)), p = q - n, on = S(0.16, 0.24, p), off = S(0.42, 0.5, p), over = env(p, 0.18, 0.3, 0.42, 0.62), relief = bump(p, 0.44, 0.76);
    const at = (k) => ORDER[(k + N) % N], fresh = at(n), old = at(n - 3);
    W.forEach((w, i) => { const k = i === fresh ? on : i === old ? 1 - off : i === at(n - 1) || i === at(n - 2) ? 1 : 0; w.c.copy(DARK).lerp(LIT, k); });
    wall.copy(WALL).lerp(WARM, 0.45 * over);
    const y = 0.26 + 0.03 * over - 0.035 * relief; B.position.set(0, y, 0); B.rotation.z = 0.015 * sin(u * TAU * 2); B.scale.set(1 + 0.02 * relief, 1 - 0.025 * relief, 1);
    legs.forEach((l) => place(l.a, [l.k * 0.27, 0.09, 0], [l.k * 0.27, y + 0.04, 0]));
    // the heat over the roof: it swells and sinks towards the tower while four windows burn, and must shrink back when one goes out
    F.set(u, y + 1.955 * B.scale.y, 0.44 + 0.36 * over, 0.26 - 0.2 * over + 0.04 * relief, 0); F.eyes.forEach((e) => { e.look(0.1, -0.9 * over); e.scale.y = blink(u, SECS2, 0.25, 0.75); });
    // it sees the new one light, then watches the old one go
    const a = W[at(n - 4)], b = W[fresh], c = W[old], s1 = S(0.14, 0.26, p), s2 = S(0.38, 0.5, p), mix = (f) => L(L(f(a), f(b), s1), f(c), s2);
    eyes.forEach((e) => { e.e.scale.set(1 + 0.12 * over, (1 + 0.12 * over) * blink(u, SECS2, 0.15, 0.65), 1); e.look(0.9 * mix((w) => w.x), -0.75 + 0.2 * mix((w) => w.y)); });
    brows.forEach((o, i) => { o.rotation.z = (i ? -1 : 1) * (0.1 + 0.3 * over); o.position.y = 1.78 + 0.03 * over; });
  } };
}
sketch('cm-darkblock-cmos--fix', tower, 1.76, 1.6, 0, SECS2);

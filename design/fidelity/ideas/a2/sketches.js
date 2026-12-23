// Agent 2's critters. Faces +x, floor y 0, u 0..1 loops. Every visible value is a smooth, looping function of u.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));            // eases up a..b, down c..d
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // one soft bump
const kf = (u, keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], S(keys[i - 1][0], keys[i][0], u)); return keys[keys.length - 1][1]; };
const frac = (v) => v - floor(v);
const blink = (u, ...at) => at.reduce((k, t) => k * (1 - 0.92 * hump(t - 0.025, t + 0.025, u)), 1);
const scenery = loose_ => { loose_.userData.detached = true; return loose_; };
const loose = (o) => { o.userData.detached = true; return o; };
// a limb piece that always reaches from a to b
function bone(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c); o.set = (a, b) => { const A = V(...a), d = V(...b).sub(A), l = max(1e-3, d.length()); o.scale.set(1, l, 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; return o; }
// hip -> bent joint -> foot, with balls at the three places
function limb(p, c, r, len, foot = [1.5, 0.75, 1.1]) {
  const a = bone(p, c, r, r * 0.85), b = bone(p, c, r * 0.85, r * 0.7), h = ball(p, c, r, 0, 0, 0), k = ball(p, c, r * 0.9, 0, 0, 0), f = ball(p, c, r * 1.1, 0, 0, 0, ...foot);
  const L = { meshes: [a, b, h, k, f], foot: f, set(H, F, bend) { const d = V(...F).sub(V(...H)), l = d.length(), mid = V(...H).addScaledVector(d, 0.5), n = V(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); a.set(H, K); b.set(K, F); h.position.set(...H); k.position.set(...K); f.position.set(...F); } };
  return L;
}
// a planted walking foot: distance s travelled so far; returns where along the path the foot is and how high
function step(s, stride, phase, lift) { const p = frac(s / stride + phase), stance = 0.65; if (p < stance) return [s + stride * (stance / 2 - p), 0]; const k = (p - stance) / (1 - stance); return [s + stride * (-stance / 2 + stance * S(0, 1, k)), lift * sin(PI * k)]; }
const world = (o, q) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(...q)).toArray(); };
const own = (mesh, c) => { mesh.material = m(c).clone(); return mesh; };
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
function eye(p, x, y, z, r = 0.08) { const g = grp(p, x, y, z), s = z < 0 ? -1 : 1; ball(g, '#fff8e0', r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.55, 0.005, s * r * 0.5); return g; }

// ---- newt: walks its round, down the ramp into the millrace, swims, climbs out. The body follows the head along one path.
function newt() {
  const G = new THREE.Group(), a = '#2fb3a6', b = '#ffa53a', d = '#176a72';
  const RX = 0.9, RZ = 0.64, ground = (x) => mix(0.34, 0.03, S(-0.45, 0.25, x)), wet = (x) => S(0.0, 0.35, x);
  // boards on the left, a ramp, the water on the right
  bx(G, '#8a5a3a', 1.0, 0.34, 1.4, -0.95, 0.17, 0); for (let i = 0; i < 14; i++) { const x = -0.45 + i * 0.05 + 0.025; bx(G, '#8a5a3a', 0.052, ground(x), 1.4, x, ground(x) / 2, 0); }
  bx(G, '#3f78d8', 1.15, 0.24, 1.6, 0.82, 0.12, 0);
  for (let x = -1.45; x < -0.45; x += 0.2) scenery(bx(G, '#4a2a1a', 0.026, 0.012, 1.42, x + 0.1, 0.343, 0));
  for (const x of [-0.3, -0.1, 0.1]) { const q = scenery(bx(G, '#4a2a1a', 0.026, 0.02, 1.42, x, ground(x) + 0.012, 0)); q.rotation.z = -0.5; }
  const flow = [...Array(9)].map((_, i) => loose(bx(G, '#cfeaff', 0.035, 0.012, 0.3, 0.42 + (i % 3) * 0.36, 0.245, 0)));
  const wheel = grp(G, 0.72, 0.42, -0.98); for (const z of [-0.1, 0.1]) add(wheel, new THREE.TorusGeometry(0.5, 0.045, 8, 28), '#8a5a3a', 0, 0, z);
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU, q = bx(wheel, '#c08a55', 0.2, 0.05, 0.26, cos(an) * 0.54, sin(an) * 0.54, 0); q.rotation.z = an; rod(wheel, '#8a5a3a', [0, 0, 0], [cos(an) * 0.5, sin(an) * 0.5, 0], 0.03); }
  const table = [], N = 240; let L = 0, prev = null; for (let i = 0; i <= N; i++) { const t = i / N * TAU, p = [RX * cos(t), RZ * sin(t)]; if (prev) L += Math.hypot(p[0] - prev[0], p[1] - prev[1]); table.push([L, t]); prev = p; }
  const angle = (s) => { const q = frac(s / L) * L; let lo = 0, hi = N; while (hi - lo > 1) { const md = (lo + hi) >> 1; table[md][0] <= q ? (lo = md) : (hi = md); } return mix(table[lo][1], table[hi][1], (q - table[lo][0]) / (table[hi][0] - table[lo][0])); };
  const at = (s) => { const t = angle(s), dx = -RX * sin(t), dz = RZ * cos(t), l = Math.hypot(dx, dz); return { x: RX * cos(t), z: RZ * sin(t), fx: dx / l, fz: dz / l }; };
  const body = [], n = 12, R = (i) => (i < 6 ? 0.18 - Math.abs(i - 2) * 0.012 : 0.144 * (1 - (i - 6) / 9));
  for (let i = 0; i < n; i++) { const g = grp(G), r = R(i); ball(g, a, r, 0, 0, 0, 1.2, 0.9, 1); ball(g, b, r * 0.82, 0, -r * 0.34, 0, 1.2, 0.72, 1); if (i >= 4) g.userData.fin = ball(g, d, r, 0, r * 0.75, 0, 0.95, 1.4, 0.25); else ball(g, b, 0.045, 0, r * 0.86, 0); body.push(g); }
  const H = grp(G); ball(H, a, 0.25, 0, 0, 0, 1.25, 0.82, 1.08); ball(H, b, 0.19, 0.05, -0.085, 0, 1.25, 0.6, 1); const eyes = [-1, 1].map((s) => eye(H, 0.09, 0.19, s * 0.17, 0.105));
  const legs = [[0.3, 1], [0.3, -1], [0.72, 1], [0.72, -1]].map(([off, s], i) => ({ off, s, ph: [0, 0.5, 0.75, 0.25][i], l: limb(G, d, 0.06, 0.4) }));
  const drops = [...Array(8)].map(() => loose(ball(G, '#cfeaff', 0.06, 0, 0, 0))), rings = [0, 1, 2].map(() => { const r = loose(add(G, new THREE.TorusGeometry(0.2, 0.022, 6, 24), '#bfe2ff', 0, 0.11, 0)); r.rotation.x = PI / 2; return r; });
  return { G, tick(u) {
    const s = L * (u + 0.42), head = at(s), pos = (dist, side) => { const q = at(s - dist), w = wet(q.x), off = side + w * (0.035 + 0.17 * (dist / 1.4)) * sin(u * TAU * 8 - dist * 6); return [q.x - q.fz * off, 0, q.z + q.fx * off, q]; };
    body.forEach((g, i) => { const dist = 0.18 + i * 0.11, [x, , z, q] = pos(dist, 0), w = wet(x); g.position.set(x, mix(ground(x) + R(i) * 0.9 + 0.09, 0.22, w), z); g.rotation.y = Math.atan2(-q.fz, q.fx); if (g.userData.fin) g.userData.fin.scale.y = 1.2 + 0.9 * w; });
    { const [x, , z, q] = pos(0, 0), w = wet(x); H.position.set(x, mix(ground(x) + 0.28, 0.33, w) + 0.02 * sin(u * TAU * 8), z); H.rotation.y = Math.atan2(-q.fz, q.fx); H.rotation.z = 0.09 * sin(u * TAU * 4); }
    eyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.74); });
    legs.forEach((lg) => { const i = lg.off > 0.5 ? 5 : 1, c = body[i].position, q = at(s - 0.18 - i * 0.11), [fs, lift] = step(s - lg.off, L / 6, lg.ph, 0.1), f = at(fs), w = wet(c.x);
      const hip = [c.x - q.fz * lg.s * 0.11, c.y - 0.03, c.z + q.fx * lg.s * 0.11], walk = [f.x - f.fz * lg.s * 0.29, ground(f.x) + 0.045 + lift, f.z + f.fx * lg.s * 0.29], tuck = [c.x - q.fx * 0.2 - q.fz * lg.s * 0.25, c.y - 0.04, c.z - q.fz * 0.2 + q.fx * lg.s * 0.25];
      lg.l.set(hip, mix3(walk, tuck, w), [-q.fz * lg.s, 0.6, q.fx * lg.s]); });
    flow.forEach((q, i) => { const k = frac(u * 3 + i * 0.37); q.position.z = -0.62 + 1.24 * k; q.scale.z = max(0.001, sin(PI * k)); }); wheel.rotation.z = -u * TAU;
    // the splash, when the head drops in
    const t = frac(u - 0.33 + 1), k = t < 0.15 ? t / 0.15 : 1; drops.forEach((o, i) => { const an = i / 8 * TAU, r = 0.12 + 0.42 * k; o.position.set(0.3 + cos(an) * r, 0.26 + 0.75 * sin(PI * k), -0.45 + sin(an) * r * 0.6); o.scale.setScalar(max(0.001, sin(PI * k)) * 1.3); });
    rings.forEach((r, i) => { const k2 = frac(u * 4 + i / 3), w = wet(head.x); r.position.set(head.x - head.fx * 0.3, 0.25, head.z - head.fz * 0.3); const sc = max(0.001, w * sin(PI * k2)); r.scale.set(sc * (0.6 + 2 * k2), sc * (0.6 + 2 * k2), sc); });
  } };
}

// ---- hounds: one family. Same white blaze, big black nose, cream coat with a slate saddle.
const FUR = '#efe3c4', SADDLE = '#4d5fa8', EAR = '#a8552f', WHITE = '#ffffff';
function houndHead(p, ears, k = 1) {
  const H = grp(p); H.scale.setScalar(k); ball(H, FUR, 0.23, 0, 0, 0, 1, 0.95, 0.95); ball(H, FUR, 0.14, 0.23, -0.05, 0, 1.35, 0.8, 1); ball(H, INK, 0.085, 0.43, -0.02, 0); ball(H, WHITE, 0.09, 0.14, 0.11, 0, 1.6, 0.9, 0.5);
  const jaw = grp(H, 0.08, -0.11, 0); ball(jaw, FUR, 0.09, 0.17, -0.03, 0, 1.8, 0.5, 0.9); ball(jaw, '#ff6f91', 0.06, 0.18, 0.0, 0, 1.8, 0.35, 0.8);
  const eyes = [-1, 1].map((s) => { const e = eye(H, 0.15, 0.06, s * 0.15, 0.068); bx(H, EAR, 0.11, 0.035, 0.05, 0.16, 0.14, s * 0.17).rotation.z = -0.25; return e; });
  const E = [-1, 1].map((s) => { const e = grp(H, -0.05, 0.13, s * 0.19); if (ears === 'up') { const c = add(e, new THREE.ConeGeometry(0.11, 0.38, 8), EAR, 0, 0.17, 0); c.scale.z = 0.55; e.rotation.x = s * 0.25; } else { ball(e, EAR, 0.13, 0, -0.2, s * 0.03, 0.9, 2.0, 0.45); e.rotation.x = -s * 0.15; } return e; });
  return { H, E, jaw, eyes };
}
function tailUp(p, len) { const T = grp(p); rod(T, FUR, [0, 0, 0], [-0.16, len, 0], 0.075, 0.05); ball(T, WHITE, 0.072, -0.16, len, 0); return T; }
// Proof Hound: lets the good block through, barks the bad one off the belt
function basset() {
  const G = new THREE.Group(), BX = 1.02;
  bx(G, '#3a3d52', 0.62, 0.1, 1.9, BX, 0.05, 0); const stripes = [...Array(7)].map(() => bx(G, '#8b8fa3', 0.62, 0.11, 0.05, BX, 0.055, 0));
  const good = loose(grp(G)); bx(good, '#7fd4ff', 0.34, 0.34, 0.34, 0, 0, 0); bx(good, '#d9f4ff', 0.36, 0.08, 0.36, 0, 0, 0);
  const tick = loose(grp(G)); rod(tick, '#2fdf5a', [-0.18, 0.02, 0], [-0.04, -0.13, 0], 0.07); rod(tick, '#2fdf5a', [-0.04, -0.13, 0], [0.22, 0.2, 0], 0.07); ball(tick, '#2fdf5a', 0.07, -0.04, -0.13, 0);
  const bad = loose(grp(G)); bx(bad, '#e0304f', 0.36, 0.36, 0.36, 0, 0, 0); for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]]) { const c = add(bad, new THREE.ConeGeometry(0.09, 0.2, 6), '#5a1030', d[0] * 0.24, d[1] * 0.24, d[2] * 0.24); c.quaternion.setFromUnitVectors(V(0, 1, 0), V(...d)); }
  const woof = [-1, 0, 1].map(() => loose(bx(G, '#fff6a8', 0.24, 0.055, 0.055, 0, 0, 0)));
  const B = grp(G, -0.55, 0.55, 0);
  ball(B, FUR, 0.28, 0, 0, 0, 2.1, 1, 1); ball(B, SADDLE, 0.27, -0.1, 0.07, 0, 1.55, 0.95, 1.05);
  const legs = [[0.36, 1], [0.36, -1], [-0.4, 1], [-0.4, -1]].map(([x, s]) => ({ x, s, l: limb(G, FUR, 0.095, 0.46) }));
  const tail = tailUp(grp(B, -0.54, 0.08, 0), 0.5); const neck = bone(B, FUR, 0.17, 0.14);
  const { H, E, jaw, eyes } = houndHead(B, 'down', 1.2);
  return { G, tick(u) {
    // 0-.14 good arrives, .14-.26 sniff, .28 tick, leaves; .42-.55 bad arrives, sniff; .6 recoil; .66-.76 barks it off
    const gz = kf(u, [[0, -0.75], [0.14, 0], [0.3, 0], [0.44, 0.75], [1, 0.75]]), gs = kf(u, [[0, 0.001], [0.07, 1], [0.38, 1], [0.46, 0.001], [1, 0.001]]);
    good.position.set(BX, 0.1 + 0.17 * gs, gz); good.scale.setScalar(gs);
    const tk = kf(u, [[0, 0.001], [0.24, 0.001], [0.29, 1.35], [0.32, 1], [0.4, 1], [0.45, 0.001], [1, 0.001]]); tick.scale.setScalar(tk); tick.position.set(BX, 0.75 + 0.2 * S(0.26, 0.4, u), gz);
    const fly = S(0.7, 0.86, u), bz = kf(u, [[0, -0.75], [0.4, -0.75], [0.53, 0], [1, 0]]), bs = kf(u, [[0, 0.001], [0.4, 0.001], [0.46, 1], [0.8, 1], [0.88, 0.001], [1, 0.001]]);
    bad.position.set(BX + 0.4 * fly, 0.1 + 0.18 * bs + 0.95 * sin(PI * fly), bz - 0.5 * fly); bad.rotation.z = -TAU * fly; bad.scale.setScalar(bs);
    const run = frac(u * 1.0); stripes.forEach((st, i) => { st.position.z = -0.92 + 1.84 * frac(i / 7 + run * 2); });
    const sniff = win(0.12, 0.17, 0.24, 0.29, u) + win(0.5, 0.55, 0.57, 0.61, u), recoil = win(0.58, 0.64, 0.66, 0.7, u), bark = hump(0.67, 0.74, u) + hump(0.745, 0.815, u), proud = win(0.82, 0.88, 0.95, 1, u);
    const quiver = sin(u * TAU * 40) * sniff, br = sin(u * TAU * 4);
    B.position.set(-0.55 - 0.16 * recoil + 0.14 * bark, 0.55 - 0.06 * sniff + 0.015 * br + 0.05 * bark, 0); B.rotation.z = 0.2 * recoil - 0.12 * sniff + 0.14 * bark + 0.1 * proud;
    H.position.set(0.66 + 0.1 * sniff, 0.2 - 0.24 * sniff + 0.22 * recoil + 0.18 * bark + 0.16 * proud + 0.015 * br, 0); H.rotation.z = -0.35 * sniff + 0.035 * quiver + 0.45 * recoil + 0.35 * bark + 0.3 * proud;
    neck.set([0.36, 0.04, 0], H.position.toArray()); jaw.rotation.z = -0.75 * bark; eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.06, 0.93) * (1 + 0.4 * recoil)); });
    E.forEach((e, i) => { e.rotation.z = 0.08 * sin(u * TAU * 4 - 1) + 0.5 * sniff - 0.9 * hump(0.58, 0.72, u) - 0.5 * hump(0.73, 0.86, u); });
    woof.forEach((w, i) => { const k = max(hump(0.67, 0.76, u), hump(0.75, 0.84, u)), an = (i - 1) * 0.6 + 0.35; const go = min(1, max(0, (u - 0.67) / 0.1)); w.position.set(mix(0.45, 0.85, go) + cos(an) * 0.25, mix(0.95, 0.6, go) + sin(an) * 0.3, 0.15); w.rotation.z = an; w.scale.setScalar(max(0.001, k)); });
    legs.forEach(({ x, s, l }) => { const hip = world(B, [x, -0.12, s * 0.2]); l.set(hip, [-0.55 + x + 0.06, 0.075, s * 0.24], [x > 0 ? -1 : 1, 0, 0]); });
    tail.rotation.z = 0.15 + 0.08 * br - 0.5 * recoil; tail.rotation.x = 0.25 * sin(u * TAU * 4) + 0.6 * proud * sin(u * TAU * 30);
  } };
}
// Gate Hound: a bug creeps out from behind a rock towards his door; he sniffs it, rears up, stamps it flat and flicks it back where it came from
function gate() {
  const G = new THREE.Group(); bx(G, '#8b8fa3', 0.16, 0.7, 0.16, -1.35, 0.35, 0.65); ball(G, '#c9cfe6', 0.13, -1.35, 0.72, 0.65);
  const arch = grp(G, -0.85, 0, -0.85); for (const x of [-0.5, 0.5]) scenery(bx(arch, '#6b6f8c', 0.24, 1.55, 0.3, x, 0.775, 0)); scenery(bx(arch, '#44475f', 1.34, 0.24, 0.36, 0, 1.66, 0));
  scenery(bx(arch, '#c8793a', 0.78, 1.52, 0.08, 0, 0.76, -0.04)); for (const x of [-0.19, 0.19]) scenery(bx(arch, '#8a4a22', 0.04, 1.48, 0.02, x, 0.76, 0.01)); for (const y of [0.4, 1.16]) scenery(bx(arch, '#3a3d52', 0.76, 0.1, 0.03, 0, y, 0.015)); scenery(ball(arch, '#ffd23a', 0.08, 0.2, 0.8, 0.04));
  const rk = scenery(grp(G, 1.25, 0, -0.85)); ball(rk, '#6a7194', 0.46, 0, 0.2, 0, 1.15, 1.05, 0.9); ball(rk, '#5a607f', 0.3, -0.38, 0.1, 0.1, 1.1, 0.9, 0.9); ball(rk, '#7b83a8', 0.24, 0.36, 0.12, 0.2, 1.2, 0.8, 1);
  const links = [...Array(26)].map(() => add(G, new THREE.TorusGeometry(0.068, 0.024, 6, 10), '#d9deef'));
  // the bug: fat, green, angry, six busy legs; it faces +x in its own frame
  const bug = loose(grp(G)), shell = grp(bug), G1 = '#6fd13a', G2 = '#3f8a24';
  ball(shell, G1, 0.23, -0.06, 0.27, 0, 1.35, 0.95, 1.1); for (const [x, y, z] of [[-0.2, 0.45, 0.1], [0.02, 0.47, -0.08], [-0.05, 0.36, 0.23]]) ball(shell, G2, 0.065, x, y, z);
  const bh = grp(shell, 0.27, 0.27, 0); ball(bh, G2, 0.15, 0, 0, 0);
  for (const z of [-1, 1]) { ball(bh, '#fff8e0', 0.075, 0.08, 0.07, z * 0.09); ball(bh, INK, 0.042, 0.14, 0.065, z * 0.1); rod(bh, INK, [0.14, 0.17, z * 0.02], [0.11, 0.12, z * 0.17], 0.02); tube(bh, G2, [[0.03, 0.12, z * 0.06], [0.1, 0.3, z * 0.12], [0.22, 0.3, z * 0.16]], 0.022); ball(bh, G1, 0.04, 0.22, 0.3, z * 0.16); }
  const blegs = []; for (const z of [-1, 1]) for (let i = 0; i < 3; i++) { const g = grp(bug, 0.14 - i * 0.18, 0.2, z * 0.18); tube(g, INK, [[0, 0, 0], [0.02, 0.02, z * 0.17], [0.05, -0.18, z * 0.24]], 0.028); blegs.push({ g, i, z }); }
  // the burst when he stamps
  const burst = loose(grp(G)); const rays = [...Array(10)].map((_, i) => { const g = grp(burst); g.rotation.y = i / 10 * TAU + 0.3; const c = add(g, new THREE.ConeGeometry(0.11, i % 2 ? 0.44 : 0.66, 6), i % 2 ? '#fff6a8' : '#ffd23a', 0.68, 0.3, 0); c.rotation.z = -PI / 2 + 0.45; return g; });
  const B = grp(G, 0, 0.92, 0);
  ball(B, FUR, 0.27, 0.05, 0, 0, 1.7, 1.15, 0.95); ball(B, SADDLE, 0.25, -0.1, 0.09, 0, 1.4, 1, 1.02);
  const hackles = [...Array(5)].map((_, i) => { const g = grp(B, -0.28 + i * 0.13, 0.3, 0); const c = add(g, new THREE.ConeGeometry(0.07, 0.24, 6), '#2f3a70', 0, 0.09, 0); c.rotation.z = 0.35; return g; });
  const legs = [[0.36, 1], [0.36, -1], [-0.34, 1], [-0.34, -1]].map(([x, s]) => ({ x, s, l: limb(G, FUR, 0.09, 0.84) }));
  const neck = bone(B, FUR, 0.17, 0.14); const col = add(B, new THREE.TorusGeometry(0.175, 0.065, 8, 20), '#d23b4e'); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; ball(col, '#f4f4ff', 0.048, cos(an) * 0.225, sin(an) * 0.225, 0); }
  const tail = tailUp(grp(B, -0.45, 0.12, 0), 0.45), { H, E, jaw, eyes } = houndHead(B, 'up', 1.2);
  const brows = [-1, 1].map((s) => { const g = grp(H, 0.2, 0.15, s * 0.15); bx(g, INK, 0.16, 0.045, 0.06, 0, 0, 0); return g; });
  const HIDE = [1.1, -1.25], MID = [0.85, -0.68], STOP = [0.98, 0.14];
  return { G, tick(u) {
    const angry = win(0.13, 0.2, 0.68, 0.78, u), sniff = win(0.23, 0.29, 0.34, 0.38, u), rear = win(0.36, 0.43, 0.455, 0.495, u), there = win(0.37, 0.5, 0.66, 0.76, u), press = win(0.485, 0.5, 0.64, 0.68, u), br = sin(u * TAU * 5), proud = win(0.54, 0.6, 0.66, 0.72, u), swipe = hump(0.71, 0.82, u);
    // the bug: out from behind the rock, along to the door, squashed, flicked back, plump again out of sight
    const w1 = S(0.04, 0.13, u), w2 = S(0.14, 0.26, u), fly = S(0.755, 0.87, u), flat = S(0.487, 0.502, u) * (1 - S(0.9, 0.95, u));
    let x = mix(mix(HIDE[0], MID[0], w1), STOP[0], w2), z = mix(mix(HIDE[1], MID[1], w1), STOP[1], w2);
    x = mix(x, HIDE[0], fly); z = mix(z, HIDE[1], fly);
    bug.position.set(x, 1.0 * sin(PI * fly), z); bug.rotation.y = u < 0.5 ? mix(PI * 0.8, PI, S(0.1, 0.2, u)) : PI + PI * 2 * fly - PI * 0.2 * S(0.93, 0.97, u); bug.rotation.z = -TAU * fly;
    const flinch = win(0.29, 0.33, 0.47, 0.49, u);
    shell.scale.set(1 + 0.45 * flat, 1 - 0.8 * flat, 1 + 0.4 * flat); shell.position.y = 0.012 * sin(u * TAU * 30) * (w1 - w2 * S(0.24, 0.27, u)); bh.rotation.z = 0.5 * flinch * (1 - flat);
    const walking = win(0.03, 0.06, 0.24, 0.27, u);
    blegs.forEach(({ g, i, z: s }) => { g.rotation.y = 0.45 * sin(u * TAU * 26 + i * 2.1 + (s > 0 ? PI : 0)) * walking; g.scale.set(1 + 0.3 * flat, 1 - 0.75 * flat, 1 + 0.5 * flat); g.position.y = 0.2 - 0.14 * flat; });
    const boom = S(0.488, 0.515, u) * (1 - S(0.6, 0.68, u)); burst.position.set(STOP[0], 0, STOP[1]); burst.scale.setScalar(max(0.001, boom * (0.7 + 0.5 * S(0.49, 0.6, u))));
    // the dog
    B.position.set(-0.55 + 0.04 * sniff - 0.08 * rear + 0.72 * there, 0.92 - 0.14 * sniff + 0.22 * rear - 0.24 * press + 0.014 * br + 0.012 * sin(u * TAU * 60) * boom, 0); B.rotation.z = -0.12 * sniff + 0.55 * rear - 0.3 * press;
    const hd = [0.68 + 0.02 * sniff - 0.08 * rear, 0.55 - 0.5 * sniff + 0.05 * rear - 0.24 * press + 0.14 * proud, 0]; H.position.set(...hd); H.rotation.z = -0.3 * sniff - 0.2 * angry * (1 - sniff) - 0.45 * rear - 0.2 * press + 0.5 * proud + 0.07 * sniff * sin(u * TAU * 40); neck.set([0.34, 0.06, 0], hd);
    const na = V(0.34, 0.06, 0), nd = V(...hd).sub(na).normalize(); col.position.copy(na).addScaledVector(V(...hd).sub(na), 0.42); col.quaternion.setFromUnitVectors(V(0, 0, 1), nd);
    jaw.rotation.z = -0.12 * angry; eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.06, 0.95)); });
    brows.forEach((g, i) => { g.position.y = 0.17 - 0.035 * angry; g.rotation.z = -0.55 * angry; g.rotation.x = (i ? -1 : 1) * 0.2 * angry; });
    hackles.forEach((g, i) => { g.scale.setScalar(max(0.001, angry * (1 + 0.1 * sin(u * TAU * 34 + i)))); });
    E.forEach((e, i) => { e.rotation.z = 0.06 * br + 0.55 * angry * (1 - proud) - 0.3 * proud; });
    tail.rotation.z = 0.2 - 0.5 * angry; tail.rotation.x = 0.12 * br * (1 - angry) + 0.7 * proud * sin(u * TAU * 34);
    legs.forEach(({ x: lx, s, l }) => { const hip = world(B, [lx, -0.14, s * 0.18]), front = lx > 0, base = -0.55 + lx + (front ? 0.06 : -0.1);
      const go = front ? S(0.45, 0.5, u) * (1 - S(0.66, 0.76, u)) : S(0.44, 0.52, u) * (1 - S(0.7, 0.8, u)), up = front ? S(0.36, 0.43, u) * (1 - S(0.46, 0.497, u)) : 0;
      let fx = base + (front ? 0.86 : 0.55) * go + (front ? 0.5 * up : 0), fy = 0.075 + (front ? 0.95 * up + 0.16 * S(0.48, 0.5, u) * (1 - S(0.66, 0.7, u)) + 0.22 * hump(0.66, 0.74, u) : 0.14 * hump(0.44, 0.52, u) + 0.12 * hump(0.7, 0.8, u));
      if (front && s > 0) { fx += 0.72 * swipe; fy += 0.14 * swipe; }
      l.set(hip, [fx, fy, s * (0.23 + (front ? 0.06 * up : 0))], [front ? -0.3 : -1, 0, 0]); });
    const c = world(col, [0, 0.2, 0]), a = [-1.35, 0.68, 0.65], dist = V(...c).distanceTo(V(...a)), sag = min(0.8, Math.sqrt(max(0, 2.12 * 2.12 - dist * dist)) * 0.45) * (1 - 0.6 * sniff);
    const P = (f) => V(mix(a[0], c[0], f), max(0.09, mix(a[1], c[1], f) - sag * sin(PI * f)), mix(a[2], c[2], S(0.6, 1, f)) + 0.2 * sniff * sin(PI * f));
    links.forEach((q, i) => { const f = i / 25, d = P(min(1, f + 0.02)).sub(P(max(0, f - 0.02))).normalize(); q.position.copy(P(f)); q.quaternion.setFromUnitVectors(V(1, 0, 0), d); q.rotateX(i % 2 ? PI / 2 : 0); });
  } };
}
// Silent Bob's Guard Dog: guards a door. Barks at a visitor who says a password, flops over for one who says nothing
function guard() {
  const G = new THREE.Group(), R = grp(G, 0, 0.66, 0); R.scale.setScalar(0.88);
  ball(R, FUR, 0.4, -0.05, 0, 0, 1.5, 1.08, 1.08); ball(R, SADDLE, 0.38, -0.2, 0.12, 0, 1.25, 0.98, 1.1);
  for (let i = 0; i < 14; i++) { const an = i * 2.4, x = -0.5 + (i % 7) * 0.15; ball(R, i % 3 ? FUR : WHITE, 0.13, x, sin(an) * 0.3 - 0.04, cos(an) * 0.33); }
  for (let i = 0; i < 9; i++) ball(R, WHITE, 0.16, 0.42 + 0.05 * sin(i * 1.7), 0.1 + 0.24 * cos(i * TAU / 9), 0.27 * sin(i * TAU / 9));
  const legs = [[0.36, 1], [0.36, -1], [-0.42, 1], [-0.42, -1]].map(([x, s]) => ({ x, s, l: limb(G, FUR, 0.115, 0.55, [1.4, 0.8, 1.1]) }));
  const tail = tailUp(grp(R, -0.6, 0.12, 0), 0.45); tail.scale.setScalar(1.15);
  const { H, E, jaw, eyes } = houndHead(R, 'down', 1.5);
  // the door he guards, and the porch on the far side that visitors come out of
  const shed = (x, z0, open) => { const g = grp(G, x, 0, z0), c = '#6b6f8c', d = '#44475f'; scenery(bx(g, '#1a1c2a', 0.08, 1.6, 1.04, -0.31 * open, 0.8, 0)); for (const z of [-0.56, 0.56]) scenery(bx(g, c, 0.7, 1.6, 0.08, 0, 0.8, z)); scenery(bx(g, d, 0.82, 0.14, 1.34, 0, 1.67, 0)); return g; };
  shed(-1.95, 0, 1); shed(1.2, -1.3, -1);
  const hinge = grp(G, -1.6, 0, 0.5), door = grp(hinge); scenery(bx(door, '#c8793a', 0.07, 1.52, 1.0, 0, 0.78, -0.5)); for (const y of [0.4, 1.15]) scenery(bx(door, '#8a4a22', 0.09, 0.08, 0.94, 0, y, -0.5)); scenery(ball(door, '#ffd23a', 0.07, 0.06, 0.8, -0.82));
  // the visitor: hood, shadowed face, legs, and a big speech bubble
  const W = loose(grp(G)), robe = grp(W); add(robe, new THREE.ConeGeometry(0.3, 0.66, 14), '#3fae6a', 0, 0.55, 0);
  const feet = [-1, 1].map((s) => ({ s, l: limb(W, '#1f6b42', 0.07, 0.3, [1.7, 0.8, 1.1]) }));
  const head = grp(robe, 0, 0.92, 0); ball(head, '#3fae6a', 0.25, 0, 0, 0); add(head, new THREE.ConeGeometry(0.15, 0.32, 10), '#3fae6a', -0.17, 0.17, 0).rotation.z = 0.85; ball(head, '#12141f', 0.19, 0.11, -0.03, 0, 0.75, 1, 0.95); for (const s of [-1, 1]) ball(head, '#fff8e0', 0.04, 0.255, 0.0, s * 0.075);
  const Q = loose(grp(G)); Q.rotation.y = 0.55; ball(Q, '#f4f4ff', 0.36, 0, 0, 0, 1.55, 0.85, 0.22); rod(Q, '#f4f4ff', [0.02, -0.2, 0], [0.04, -0.5, 0], 0.1, 0.015);
  const txt = [-0.36, -0.12, 0.12, 0.36].map((x) => { const g = grp(Q, x, 0, 0.11); for (const a of [0, PI / 3, -PI / 3]) bx(g, '#2a2f5e', 0.036, 0.2, 0.03, 0, 0, 0).rotation.z = a; return g; });
  const arcs = [...Array(9)].map(() => loose(add(G, new THREE.TorusGeometry(0.3, 0.05, 6, 16, PI * 0.55), '#fff6a8')));
  return { G, tick(u) {
    const mad = win(0.05, 0.1, 0.31, 0.37, u), roll = win(0.5, 0.59, 0.85, 0.93, u), bt = [0.09, 0.17, 0.25], bark = bt.reduce((k, t) => k + hump(t, t + 0.075, u), 0), br = sin(u * TAU * 7), ask = win(0.4, 0.45, 0.49, 0.53, u), look = win(0.93, 0.95, 0.98, 1, u);
    R.position.set(-0.4 + 0.14 * bark + 0.05 * mad, 0.66 - 0.1 * roll + 0.1 * bark + 0.012 * br, -0.42 * roll); R.rotation.x = -PI * roll; R.rotation.z = -0.08 * mad + 0.14 * bark - 0.1 * ask;
    H.position.set(0.7, mix(0.4 - 0.08 * mad + 0.16 * bark + 0.1 * ask, 0.0, roll), 0); H.rotation.x = PI * roll + 0.4 * ask; H.rotation.z = 0.5 * bark - 0.05 * mad + 0.1 * roll * sin(u * TAU * 14) + 0.15 * look;
    jaw.rotation.z = -1.05 * bark - 0.6 * roll; eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.02, 0.74) * (1 + 0.45 * ask)); });
    E.forEach((e) => { e.rotation.z = -0.8 * bark + 0.45 * ask + 0.05 * br; });
    tail.rotation.z = mix(0.15 + 0.3 * mad, 0.5, roll); tail.rotation.x = 0.1 * br + 0.8 * roll * sin(u * TAU * 24);
    legs.forEach(({ x, s, l }, i) => { const hip = world(R, [x, -0.2, s * 0.27]), front = x > 0, floorPt = [-0.4 + x * 0.9 + 0.04, 0.09, s * 0.3], air = world(R, [x + (front ? 0.2 : -0.08) + 0.12 * sin(u * TAU * 14 + i * 1.6), -0.66 + 0.1 * cos(u * TAU * 14 + i), s * 0.3]); l.set(hip, mix3(floorPt, air, roll), [front ? -0.4 : -1, 0, 0]); });
    // the visitor's path: out of the porch, waits, walks round the dog and in at the door; goes back to the porch unseen
    const along = (keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) { const [a, x0, z0] = keys[i - 1], [b, x1, z1] = keys[i], k = S(a, b, u); return [mix(x0, x1, k), mix(z0, z1, k)]; } const l = keys[keys.length - 1]; return [l[1], l[2]]; };
    const flinch = bt.reduce((k, t) => k + hump(t + 0.02, t + 0.09, u), 0);
    const [wx, wz] = along([[0, 1.2, -1.3], [0.022, 0.3, -1.25], [0.048, 0.92, -0.48], [0.075, 1.55, 0], [0.575, 1.55, 0], [0.63, 0.9, 0.92], [0.745, -0.95, 0.92], [0.79, -1.35, 0], [0.83, -1.98, 0], [0.9, -1.98, 0], [0.901, 1.2, -1.3], [1, 1.2, -1.3]]);
    const walking = win(0.0, 0.01, 0.065, 0.075, u) + win(0.575, 0.6, 0.81, 0.83, u), stride = sin(u * TAU * 22);
    const turn = kf(u, [[0, PI + 0.7], [0.575, PI + 0.7], [0.595, TAU * 0.75], [0.625, TAU * 0.75], [0.65, PI], [0.74, PI], [0.765, PI * 0.72], [0.79, PI], [0.9, PI], [0.901, PI + 0.7], [1, PI + 0.7]]);
    W.position.set(wx + 0.12 * flinch, 0.05 * Math.abs(stride) * walking + 0.1 * flinch, wz); W.rotation.y = turn; W.rotation.z = 0.2 * flinch;
    feet.forEach(({ s, l }) => { const sw = 0.2 * stride * s * walking; l.set([0, 0.34, s * 0.11], [sw + 0.03, 0.06 + 0.08 * max(0, stride * s) * walking, s * 0.13], [1, 0, 0]); });
    head.rotation.z = 0.07 * sin(u * TAU * 5) + 0.15 * ask;
    // bubble: a password, barked away; then an empty one
    const full = win(0.05, 0.085, 0.33, 0.37, u), empty = win(0.385, 0.43, 0.565, 0.6, u), q = full + empty;
    Q.position.set(1.4, 1.92 + 0.03 * sin(u * TAU * 3), 0); Q.scale.setScalar(max(0.001, q * (1 + 0.05 * bark + 0.12 * hump(0.43, 0.49, u))));
    txt.forEach((t, i) => { t.scale.setScalar(max(0.001, u < 0.375 ? S(0.06 + i * 0.008, 0.085 + i * 0.008, u) : 0)); });
    const nose = world(H, [0.5, -0.02, 0]);
    arcs.forEach((a, i) => { const t = bt[floor(i / 3)], r = i % 3, k = min(1, max(0, (u - t - 0.01 - r * 0.012) / 0.06)), sz = max(0.001, sin(PI * k)); a.position.set(nose[0] - 0.2 + 0.2 * k + r * 0.04, nose[1], nose[2] + 0.35); a.rotation.z = -0.27 * PI; a.scale.set(sz * (0.6 + 0.35 * r + 0.3 * k), sz * (0.6 + 0.35 * r + 0.3 * k), sz); });
    door.scale.z = 1 - 0.9 * win(0.56, 0.62, 0.835, 0.875, u);
  } };
}

// ---- sloths: one face (pale disc, dark eye stripes), two ways of hanging
const SL = '#b59a78', SLD = '#7d6350', FACE = '#f6ead0', MASK = '#4a2f2a';
function slothHead(p) {
  const H = grp(p); ball(H, SL, 0.28, 0, 0, 0); ball(H, FACE, 0.24, 0.09, -0.01, 0, 0.8, 0.95, 1.05); ball(H, INK, 0.055, 0.29, -0.03, 0, 1, 0.8, 1.4); const mouth = ball(H, MASK, 0.06, 0.27, -0.14, 0, 0.5, 0.25, 1.2);
  const eyes = [-1, 1].map((s) => { const q = ball(H, MASK, 0.095, 0.22, 0.04, s * 0.13, 0.6, 0.8, 1.35); q.rotation.x = s * 0.5; const open = grp(H, 0.285, 0.055, s * 0.11); ball(open, '#fff8e0', 0.06, 0, 0, 0); ball(open, INK, 0.032, 0.048, 0, 0); return open; });
  return { H, mouth, look(i, o) { eyes[i].scale.set(1, max(0.12, o), 1); eyes[i].position.x = 0.27 + 0.015 * min(1, o * 3); }, eyes };
}
function claws(p) { const g = grp(p); ball(g, SL, 0.1, 0, 0, 0); for (const k of [-1, 0, 1]) tube(g, FACE, [[0, 0, k * 0.03], [0.05, 0.13, k * 0.06], [0.17, 0.07, k * 0.08]], 0.026); return g; }
function armTo(p, len) { const l = limb(p, SL, 0.09, len, [1, 1, 1]), c = claws(p); l.foot.scale.setScalar(0.8); return { set(H, F, bend) { l.set(H, F, bend); c.position.set(...F); }, c }; }
// Debounce sloth: waits out the rain of clicks, then presses the button once
function appSloth() {
  const G = new THREE.Group();
  bx(G, '#e8edf5', 2.4, 1.6, 0.08, 0, 1.1, -0.45); bx(G, '#2f5597', 2.4, 0.26, 0.55, 0, 1.96, -0.2); bx(G, '#2f5597', 2.4, 0.1, 0.65, 0, 0.3, -0.15); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(G, c, 0.075, -1.02 + i * 0.2, 1.96, 0.08);
  bx(G, '#8d9ab8', 0.62, 0.2, 0.44, 0.62, 0.45, 0.02); const btn = own(add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.22, 20), '#e0453f', 0.62, 0.66, 0.02), '#e0453f');
  const star = [...Array(10)].map(() => loose(ball(G, '#ffd23a', 0.07, 0, 0, 0, 2.2, 0.8, 0.8)));
  const arrow = new THREE.Shape([[0, 0], [0, -0.46], [0.11, -0.36], [0.19, -0.54], [0.29, -0.5], [0.21, -0.32], [0.35, -0.31]].map((q) => new THREE.Vector2(...q)));
  const clicks = [...Array(6)].map(() => { const g = loose(grp(G)); g.rotation.y = 0.55; add(g, new THREE.ExtrudeGeometry(arrow, { depth: 0.06, bevelEnabled: false }), '#ffffff', 0, 0, 0); const rim = add(g, new THREE.ExtrudeGeometry(arrow, { depth: 0.03, bevelEnabled: false }), INK, -0.035, 0.07, -0.05); rim.scale.set(1.26, 1.22, 1); return g; });
  const taps = [...Array(6)].map(() => { const g = loose(grp(G, 0.62, 0.8, 0.4)); g.rotation.y = 0.55; for (const a of [0.45, 1.25, 2.05, 2.85, 3.65]) { const q = bx(g, '#c2185b', 0.24, 0.075, 0.05, cos(a) * 0.3, sin(a) * 0.3, 0); q.rotation.z = a; } return g; });
  const done = loose(grp(G)); done.rotation.y = 0.55; rod(done, '#1fbf4f', [-0.22, 0.02, 0], [-0.05, -0.17, 0], 0.085); rod(done, '#1fbf4f', [-0.05, -0.17, 0], [0.27, 0.23, 0], 0.085); ball(done, '#1fbf4f', 0.085, -0.05, -0.17, 0);
  const P = grp(G, -0.25, 1.83, 0.02), B = grp(P);
  ball(B, SL, 0.3, 0, -0.74, 0, 0.95, 1.3, 0.9); ball(B, SLD, 0.24, -0.08, -0.71, -0.06, 0.95, 1.35, 0.95);
  const hold = armTo(G, 1.0), press = armTo(G, 1.05), legs = [-1, 1].map(() => armTo(G, 0.6));
  const h = slothHead(B); h.H.position.set(0.04, -0.3, 0.24); h.H.rotation.y = -1.15;
  return { G, tick(u) {
    // .0-.45 six clicks jab the button, the sloth flinches at each; .46-.62 quiet, it looks about; .62-.76 one press; tick
    const T = [...Array(6)].map((_, i) => 0.02 + i * 0.068), hit = (i) => T[i] + 0.042, fl = T.reduce((k, _, i) => k + hump(hit(i) - 0.012, hit(i) + 0.04, u), 0);
    const busy = win(0.04, 0.08, 0.42, 0.48, u), wake = win(0.49, 0.56, 0.9, 0.96, u), wind = win(0.62, 0.7, 0.72, 0.755, u), down = win(0.725, 0.76, 0.84, 0.92, u), br = sin(u * TAU * 6), peek = win(0.49, 0.52, 0.54, 0.57, u) - win(0.56, 0.59, 0.61, 0.64, u);
    P.rotation.z = 0.24 * min(1, fl) + 0.025 * sin(u * TAU * 3) - 0.08 * down;
    const sh = world(B, [-0.1, -0.55, 0.1]); hold.set(sh, [-0.66, 1.9, 0.14], [-1, 0, 0.3]);
    const rest = [-0.02, 1.9, 0.14], high = [0.55, 1.5, 0.2], hitp = [0.55, 0.95 - 0.1 * hump(0.755, 0.8, u), 0.08];
    let tip = mix3(rest, high, S(0.62, 0.71, u)); tip = mix3(tip, hitp, S(0.722, 0.757, u)); tip = mix3(tip, rest, S(0.86, 0.97, u));
    press.set(world(B, [0.17, -0.55, 0.1]), tip, [1, 0.4, 0.3]); press.c.rotation.z = -2.6 * down - 0.6 * wind; press.c.scale.setScalar(1 + 0.45 * win(0.62, 0.7, 0.86, 0.96, u));
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.set(world(B, [s * 0.12, -1.0, 0.1]), world(B, [s * 0.22, -1.32 + 0.04 * sin(u * TAU * 3 + i) + 0.2 * min(1, fl), 0.25]), [s, 0, 0.5]); l.c.rotation.z = PI; });
    h.H.rotation.z = 0.3 * fl - 0.18 * wind - 0.3 * down + 0.02 * br; h.H.position.y = -0.3 + 0.015 * br - 0.07 * fl; h.H.position.x = 0.04 - 0.16 * min(1, fl); h.H.rotation.y = -1.15 + 0.5 * peek;
    const o = 0.6 * (1 - busy) * (1 - wake) + 0.3 * busy * max(0, 1 - 2 * fl) + wake * (1 + 0.45 * hump(0.52, 0.66, u)); h.look(0, o); h.look(1, o); h.mouth.scale.y = 0.25 + 0.8 * down + 0.6 * min(1, fl);
    btn.position.y = 0.66 - 0.11 * down - 0.02 * min(1, fl); blend(btn.material, '#e0453f', '#6cf06a', down);
    star.forEach((s, i) => { const an = i / 10 * TAU, k = hump(0.755, 0.9, u), r = 0.3 + 0.3 * S(0.755, 0.86, u); s.position.set(0.62 + cos(an) * r, 0.62 + sin(an) * r * 0.8, 0.3); s.rotation.z = an; const z = max(0.001, k); s.scale.set(2.2 * z, 0.8 * z, 0.8 * z); });
    clicks.forEach((c, i) => { const k = min(1, max(0, (u - T[i]) / 0.095)), away = k < 0.45 ? (1 - S(0, 0.45, k)) : S(0.62, 1, k) * 0.7; const x = [0.62, 0.68, 0.56, 0.66, 0.58, 0.63][i]; c.position.set(x + 0.55 * away, 0.82 + 0.65 * away, 0.4); c.scale.setScalar(max(0.001, S(0, 0.22, k) * (1 - S(0.72, 1, k)) * 1.05)); });
    taps.forEach((t, i) => { t.scale.setScalar(max(0.001, hump(hit(i) - 0.006, hit(i) + 0.045, u) * 1.25)); });
    const tk = win(0.775, 0.81, 0.9, 0.95, u); done.position.set(1.0, 1.32 + 0.1 * S(0.775, 0.85, u), 0.3); done.scale.setScalar(max(0.001, tk * (1 + 0.3 * hump(0.79, 0.86, u))));
  } };
}
// No-op Sloth: something wakes it; a huge yawn, one stretch, and back to sleep having done nothing
function nopSloth() {
  const G = new THREE.Group(); bx(G, '#8a5a3a', 2.8, 0.2, 0.3, 0, 1.75, 0); for (const x of [-1.3, 1.3]) bx(G, '#6b4028', 0.14, 1.85, 0.2, x, 0.92, -0.1);
  scenery(rod(G, '#6b4028', [1.3, 1.75, 0], [1.3, 1.75, 0.75], 0.06)); const cord = bone(G, '#efe9d6', 0.022); const bell = loose(grp(G)); add(bell, new THREE.ConeGeometry(0.2, 0.3, 14), '#ffd23a', 0, 0, 0); ball(bell, '#ffd23a', 0.1, 0, 0.13, 0); ball(bell, '#a86a10', 0.075, 0, -0.18, 0); const rings = [-1, 1, -2, 2].map(() => loose(bx(G, '#fff6a8', 0.17, 0.05, 0.05, 0, 0, 0)));
  const B = grp(G);
  ball(B, SL, 0.3, 0, 0, 0, 1.7, 0.98, 1); ball(B, SLD, 0.26, -0.06, -0.12, 0, 1.65, 0.86, 1.02);
  const limbs = [[0.3, 0.55, 0.17], [0.2, 0.28, -0.17], [-0.4, -0.72, 0.17], [-0.28, -0.4, -0.17]].map(([x, gx, z]) => ({ x, gx, z, a: armTo(G, 0.95) }));
  const h = slothHead(B); h.H.rotation.order = 'YXZ';
  const zs = [0, 1, 2].map(() => { const z = loose(grp(G)); for (const [a, b] of [[[-0.1, 0.1], [0.1, 0.1]], [[0.1, 0.1], [-0.1, -0.1]], [[-0.1, -0.1], [0.1, -0.1]]]) rod(z, '#fff6a8', [...a, 0], [...b, 0], 0.034); return z; });
  return { G, tick(u) {
    // asleep; .18-.34 bell rings; .3-.4 eyes open; .42-.62 enormous yawn and stretch; .66 bell leaves; back to sleep
    const ring = win(0.16, 0.2, 0.36, 0.4, u), wake = win(0.3, 0.38, 0.62, 0.72, u), yawn = win(0.42, 0.52, 0.6, 0.68, u), br = sin(u * TAU * 3), flinch = hump(0.17, 0.3, u);
    B.position.set(0.03 * sin(u * TAU), 0.88 + 0.04 * br - 0.1 * yawn + 0.07 * flinch, 0); B.rotation.z = 0.05 * sin(u * TAU) + 0.12 * yawn; B.rotation.x = 0.06 * sin(u * TAU * 2);
    h.H.position.set(0.6 + 0.08 * yawn, -0.1 + 0.08 * wake - 0.05 * yawn, 0.18 + 0.1 * wake); h.H.rotation.set(0, -1.05 - 0.1 * yawn, 0.35 * (1 - wake) + 0.45 * yawn);
    h.look(0, 0.15 + 0.85 * wake * (1 - yawn) * S(0.34, 0.4, u)); h.look(1, 0.15 + 0.85 * wake * (1 - yawn)); h.mouth.scale.set(0.5, 0.25 + 2.6 * yawn, 1.2 + 0.6 * yawn); h.mouth.position.y = -0.14 - 0.03 * yawn; h.mouth.position.x = 0.27 + 0.03 * yawn;
    limbs.forEach((l, i) => { const stretch = i === 0 ? yawn : 0, grab = [l.gx, 1.78, l.z * 1.05], far = [1.2, 1.3, 0.55]; l.a.set(world(B, [l.x, 0.08, l.z]), mix3(grab, far, stretch), mix3([l.x > 0 ? 1 : -1, -0.2, 0], [0, 0.6, 1], stretch)); l.a.c.rotation.z = -1.9 * stretch; l.a.c.scale.setScalar(1 + 0.4 * stretch); });
    const sw = 0.06 * sin(u * TAU * 2) + 0.5 * sin(u * TAU * 28) * ring, bp = [1.3 + 1.1 * sin(sw) * 0.55, 0.45 + 0.3 * (1 - cos(sw)), 0.75]; bell.position.set(...bp); bell.rotation.z = sw; cord.set([1.3, 1.75, 0.75], [bp[0] - 0.14 * sin(sw), bp[1] + 0.14 * cos(sw), 0.75]);
    rings.forEach((r, i) => { const s = i % 2 ? 1 : -1, hi = i > 1 ? 0.13 : -0.05, k = max(0.001, ring * (0.6 + 0.4 * sin(u * TAU * 14 + i))); r.position.set(1.3 + s * 0.36, 0.45 + hi, 0.75); r.rotation.z = s * (hi > 0 ? 0.5 : -0.2); r.scale.setScalar(k); });
    const sleeping = u < 0.5 ? 1 - S(0.14, 0.2, u) : S(0.72, 0.8, u);
    zs.forEach((z, i) => { const k = frac(u * 4 + i / 3); z.position.set(0.95 + 0.3 * k, 0.95 + 0.45 * k, 0.45); z.scale.setScalar(max(0.001, sleeping * sin(PI * k) * (0.6 + 0.7 * k))); });
  } };
}

// ---- chameleon: copies the box in shape and colour; the next thing is a ball and the guess goes wrong
function chameleon() {
  const G = new THREE.Group(), GREEN = '#6fd83f', DARK = '#2f9a4a', ORANGE = '#ff8b3d';
  scenery(rod(G, '#c9a46a', [-0.35, 0, -0.1], [-0.35, 0.75, -0.1], 0.1)); scenery(rod(G, '#c9a46a', [-1.3, 0.75, -0.05], [1.35, 0.75, -0.05], 0.085));
  const skin = m(GREEN).clone(), dark = m(DARK).clone(), stripe = m('#ffe23a').clone();
  const morph = (p, mat, x0, x1, grow) => { const g = new THREE.BoxGeometry(2, 2, 2, x1 - x0 > 1.5 ? 16 : 2, 12, 12), o = add(p, g, GREEN); o.material = mat; const base = g.attributes.position.array.slice(); o.shape = (sq) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const cx = mix(x0, x1, (base[3 * i] + 1) / 2), cy = base[3 * i + 1], cz = base[3 * i + 2], n = Math.hypot(cx, cy, cz); const e = [cx, cy * Math.sqrt(max(0, 1 - cx * cx)) / max(1e-6, Math.hypot(cy, cz)) * max(Math.abs(cy), Math.abs(cz)), cz * Math.sqrt(max(0, 1 - cx * cx)) / max(1e-6, Math.hypot(cy, cz)) * max(Math.abs(cy), Math.abs(cz))]; P.setXYZ(i, mix(e[0] * 0.44, cx * 0.33, sq) * grow, mix(e[1] * 0.3, cy * 0.33, sq) * grow, mix(e[2] * 0.21, cz * 0.27, sq) * grow); } P.needsUpdate = true; g.computeVertexNormals(); }; return o; };
  const B = grp(G), bodyM = morph(B, skin, -1, 1, 1), stripes = [-0.45, 0.02, 0.49].map((x) => morph(B, stripe, x - 0.09, x + 0.09, 1.035));
  const crest = [...Array(6)].map((_, i) => { const c = add(B, new THREE.ConeGeometry(0.07, 0.16, 6), DARK); c.material = dark; return c; });
  const H = grp(B); const hm = ball(H, GREEN, 0.21, 0, 0, 0, 1.2, 0.95, 0.85); hm.material = skin; const casque = add(H, new THREE.ConeGeometry(0.15, 0.32, 8), DARK, -0.06, 0.2, 0); casque.material = dark; casque.rotation.z = 0.5;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.05, s * 0.18); ball(e, '#ffe23a', 0.125, 0, 0, 0); const pupil = grp(e); ball(pupil, INK, 0.05, 0, 0, s * 0.11); return { e, pupil, s }; });
  const tail = grp(B), tseg = [...Array(30)].map((_, i) => { const q = ball(tail, GREEN, 0.085 * (1 - i / 45), 0, 0, 0); q.material = skin; return q; });
  const legs = [[0.24, 1], [0.24, -1], [-0.24, 1], [-0.24, -1]].map(([x, s]) => { const l = limb(G, DARK, 0.065, 0.42); l.meshes.forEach((q) => { q.material = dark; }); return { x, s, l }; });
  const cube = loose(grp(G)); bx(cube, ORANGE, 0.55, 0.55, 0.55, 0, 0, 0); const orb = loose(grp(G)); ball(orb, '#e04fa8', 0.3, 0, 0, 0); ball(orb, '#ffd0ee', 0.09, 0.02, 0.14, 0.26);
  return { G, tick(u) {
    // box arrives (.06-.2), he looks, becomes it (.24-.36); box goes; becomes lizard; ball comes, he makes a box anyway, sees, pops back
    const sq = kf(u, [[0, 0], [0.22, 0], [0.25, -0.06], [0.34, 1.08], [0.37, 1], [0.48, 1], [0.54, 0], [0.66, 0], [0.73, 1], [0.8, 1], [0.835, -0.1], [0.88, 0], [1, 0]]), k = max(0, min(1, sq));
    const orange = kf(u, [[0, 0], [0.24, 0], [0.34, 1], [0.48, 1], [0.54, 0], [0.66, 0], [0.73, 1], [0.8, 1], [0.84, 0], [1, 0]]);
    blend(skin, GREEN, ORANGE, orange); blend(dark, DARK, '#c2571c', orange); blend(stripe, '#ffe23a', '#ffb066', orange);
    const pop = hump(0.81, 0.93, u), br = sin(u * TAU * 7);
    B.position.set(-0.55 - 0.1 * pop + 0.02 * sin(u * TAU * 2), 1.1 + 0.014 * br + 0.04 * k + 0.09 * pop, -0.05); B.rotation.z = 0.2 * pop;
    bodyM.shape(sq); stripes.forEach((o) => o.shape(sq));
    crest.forEach((c, i) => { const x = -0.3 + i * 0.11; c.position.set(x, mix(0.3 * Math.sqrt(max(0, 1 - (x / 0.44) ** 2)), 0.33, k) + 0.04 * (1 - k), 0); c.scale.setScalar(1 - 0.45 * k); });
    H.position.set(mix(0.46, 0.27, k), mix(0.08, 0.1, k), 0); H.scale.setScalar(mix(1, 0.72, k));
    const look = win(0.14, 0.2, 0.46, 0.52, u) - 0.9 * win(0.54, 0.6, 0.66, 0.7, u) + win(0.76, 0.8, 0.9, 0.95, u);
    eyes.forEach(({ e, pupil, s }, i) => { pupil.rotation.y = s * (0.95 * max(0, look)) + 0.5 * sin(u * TAU * 3 + i * 2.5) * (1 - Math.abs(look)); e.position.z = s * mix(0.18, 0.29, k); e.scale.setScalar(blink(u, 0.03, 0.57) * (1 + 0.55 * hump(0.79, 0.93, u))); });
    const curl = 1 - 0.8 * hump(0.81, 0.95, u); tseg.forEach((q, i) => { const f = i / 29, an = 1.55 + f * 6.8 * curl, r = 0.3 * (1 - f * 0.72); const round = [-0.38 - 0.02 + cos(an) * r - (1 - curl) * f * 0.5, -0.3 + sin(an) * r + 0.015 * br * f, 0]; q.position.set(round[0] - 0.02, round[1], 0); });
    const sh = mix(1, 1.12, k); legs.forEach(({ x, s, l }) => { const hip = world(B, [x * sh, mix(-0.17, -0.25, k), s * 0.14]); const grip = [-0.55 + x * 1.15, 0.84, -0.05 + s * 0.1], hang = world(B, [x * 1.5, -0.45, s * 0.2]); l.set(hip, grip, [x > 0 ? 1 : -1, 0.2, s]); });
    const cx = kf(u, [[0, 1.3], [0.06, 1.3], [0.2, 0.45], [0.42, 0.45], [0.53, 1.3], [1, 1.3]]), cs = max(0.001, kf(u, [[0, 0.001], [0.05, 0.001], [0.11, 1], [0.45, 1], [0.54, 0.001], [1, 0.001]]));
    cube.position.set(cx, 0.835 + 0.275 * cs + 0.1 * hump(0.2, 0.26, u), -0.05); cube.scale.setScalar(cs); cube.rotation.z = -0.1 * hump(0.06, 0.2, u);
    const ox = kf(u, [[0, 1.3], [0.56, 1.3], [0.74, 0.42], [0.8, 0.3], [0.86, 0.4], [0.97, 1.3], [1, 1.3]]), os = max(0.001, kf(u, [[0, 0.001], [0.56, 0.001], [0.62, 1], [0.9, 1], [0.99, 0.001], [1, 0.001]]));
    orb.position.set(ox, 0.835 + 0.3 * os, -0.05); orb.scale.setScalar(os); orb.rotation.z = -(ox - 1.3) / 0.3;
  } };
}

// ---- pack rat: stuffs three boxes into its sack, until the sack bursts and it all starts again
function rat() {
  const G = new THREE.Group(), a = '#a9a4b8', p = '#f29cb0';
  bx(G, '#3a3d52', 3.0, 0.08, 1.2, 0, 0.04, 0);
  const R = grp(G, 0.25, 0.44, 0); ball(R, a, 0.27, 0, 0, 0, 1.35, 0.95, 0.85); ball(R, '#e9e3ee', 0.2, 0.05, -0.08, 0, 1.3, 0.8, 0.9);
  const neck = bone(R, a, 0.19, 0.14), H = grp(R); ball(H, a, 0.19, 0, 0, 0, 1.15, 1, 0.95); add(H, new THREE.ConeGeometry(0.13, 0.28, 10), a, 0.24, -0.04, 0).rotation.z = -PI / 2; ball(H, p, 0.058, 0.39, -0.04, 0);
  const eyes = [], ears = []; for (const s of [-1, 1]) { const e = grp(H, -0.06, 0.15, s * 0.14); ball(e, a, 0.14, 0, 0.05, 0, 0.45, 1, 1); ball(e, p, 0.092, 0.048, 0.05, 0, 0.4, 1, 1); ears.push(e); eyes.push(eye(H, 0.11, 0.055, s * 0.145, 0.062)); for (const y of [-0.03, -0.11]) rod(H, PALE, [0.21, -0.05, s * 0.03], [0.31, y * 0.8, s * 0.3], 0.011); }
  const legs = [[0.22, 1], [0.22, -1], [-0.22, 1], [-0.22, -1]].map(([x, s]) => ({ x, s, l: limb(G, p, 0.055, 0.36) }));
  const tseg = [...Array(9)].map(() => bone(G, p, 0.045)), tj = [...Array(10)].map(() => ball(G, p, 0.045, 0, 0, 0));
  const Sk = grp(G), bag = ball(Sk, '#d9a441', 0.4, 0, 0, 0), patch = bx(Sk, '#a8602e', 0.2, 0.18, 0.06, 0, 0, 0), tie = grp(Sk); rod(tie, '#d9a441', [0, -0.05, 0], [0.04, 0.16, 0], 0.11, 0.07); add(tie, new THREE.TorusGeometry(0.1, 0.035, 6, 14), '#a8602e', 0.015, 0.03, 0).rotation.x = PI / 2;
  const rope = bone(G, '#efe9d6', 0.032);
  const homes = [[1.12, 0.3], [1.18, -0.02], [1.1, -0.36]], cols = ['#e0453f', '#3fb6e0', '#6cc06a'], loot = cols.map((c) => { const j = loose(grp(G)); bx(j, c, 0.22, 0.22, 0.22, 0, 0, 0); bx(j, '#fff4d8', 0.23, 0.05, 0.23, 0, 0, 0); return j; });
  return { G, tick(u) {
    const T = [0.04, 0.2, 0.36]; // each grab: reach T..T+.05, toss T+.06..T+.13
    const grown = kf(u, [[0, 0], [0.15, 0], [0.18, 1.25], [0.2, 1], [0.31, 1], [0.34, 2.3], [0.36, 2], [0.47, 2], [0.5, 3.4], [0.53, 3], [0.7, 3], [0.725, 3.5], [0.78, 0], [0.8, -0.25], [0.84, 0], [1, 0]]);
    const s = 0.62 + 0.31 * grown, strain = win(0.54, 0.6, 0.69, 0.72, u), burst = hump(0.72, 0.86, u), br = sin(u * TAU * 8), full = max(0, grown) / 3;
    const tremble = sin(u * TAU * 45) * (win(0.62, 0.66, 0.71, 0.725, u));
    let reach = 0, rz = 0; T.forEach((t, i) => { const k = win(t, t + 0.05, t + 0.065, t + 0.1, u); reach += k; rz += k * homes[i][1]; });
    R.position.set(0.25 + 0.16 * strain * (1 + 0.15 * sin(u * TAU * 30)) - 0.05 * reach + 0.1 * burst, 0.44 + 0.012 * br + 0.36 * burst - 0.05 * strain, 0); R.rotation.z = -0.12 * reach - 0.2 * strain + 0.3 * burst;
    const hd = [0.4 + 0.2 * reach, 0.14 - 0.19 * reach - 0.02 * strain + 0.04 * burst, rz * 0.7]; H.position.set(...hd); H.rotation.z = -0.25 * reach - 0.1 * strain + 0.3 * burst; H.rotation.y = -rz * 0.8; neck.set([0.18, 0.03, 0], hd);
    eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.015, 0.93) * (1 - 0.6 * strain + 0.4 * burst)); }); ears.forEach((e, i) => { e.rotation.z = 0.1 * br * 0.5 + 0.5 * strain - 0.5 * burst + 0.3 * hump(0.86, 0.94, u); });
    legs.forEach(({ x, s: sd, l }) => { const hip = world(R, [x, -0.13, sd * 0.17]), dig = x > 0 ? 0.06 : -0.08; l.set(hip, [0.25 + x + 0.04 + dig * strain + 0.1 * burst, 0.125 + 0.3 * burst, sd * (0.23 + 0.05 * burst)], [x > 0 ? -1 : 1, 0, 0]); });
    const cxs = R.position.x - 0.47 - 0.4 * s, cy = 0.08 + 0.37 * s;
    Sk.position.set(cxs - 0.02 * tremble, cy, 0); bag.scale.set(s * (1 + 0.04 * tremble), s * 0.93 * (1 - 0.04 * tremble), s); patch.position.set(-0.05, 0.02, 0.39 * s); patch.scale.setScalar(s); tie.position.set(0.22 * s, 0.32 * s, 0); tie.rotation.z = -0.5 - 0.15 * full + 0.1 * tremble;
    rope.set([Sk.position.x + 0.24 * s, cy + 0.33 * s, 0], world(R, [-0.1, 0.19, 0]));
    const base = world(R, [-0.3, -0.02, 0]), pts = [...Array(10)].map((_, i) => { const f = i / 9; return [base[0] - 0.75 * f, mix(base[1], 0.14, min(1, f * 1.8)) + 0.22 * max(0, f - 0.6) + 0.05 * f * sin(u * TAU * 6 - f * 4), (0.4 * s + 0.14) * min(1, f * 3) + 0.06 * f * sin(u * TAU * 4 - f * 3)]; });
    pts.forEach((q, i) => { tj[i].position.set(...q); if (i) tseg[i - 1].set(pts[i - 1], q); });
    loot.forEach((j, i) => { const t = T[i], home = [homes[i][0], 0.2, homes[i][1]]; let pos = home, sc = 1, rot = 0;
      const mouth = world(H, [0.52, -0.02, 0]), top = [Sk.position.x + 0.2 * s, cy + 0.24 * s, 0];
      if (u >= t + 0.05 && u < t + 0.065) pos = mix3(home, mouth, S(t + 0.05, t + 0.06, u));
      else if (u >= t + 0.065 && u < t + 0.155) { const k = S(t + 0.065, t + 0.14, u); pos = mix3(mouth, top, k); pos[1] += 0.55 * sin(PI * k); rot = TAU * k; sc = 1 - S(t + 0.132, t + 0.155, u); }
      else if (u >= t + 0.155 && u < 0.72) { pos = top; sc = 0; }
      else if (u >= 0.72) { const k = S(0.72, 0.86, u), from = [cxs, cy, 0]; pos = mix3(from, home, k); pos[1] += (1.25 + 0.15 * i) * Math.pow(max(0, sin(PI * k)), 0.55); rot = -TAU * k; sc = S(0.72, 0.76, u); }
      j.position.set(...pos); j.scale.setScalar(max(0.001, sc)); j.rotation.z = rot; });
  } };
}

// ---- Lazarus fern: rides to the furnace as a dead brown ball, bursts into life, walks back, dries out again
function fern() {
  const G = new THREE.Group();
  bx(G, '#3a3d52', 2.6, 0.08, 0.8, 0, 0.04, 0); const marks = [...Array(8)].map(() => bx(G, '#8b8fa3', 0.06, 0.09, 0.8, 0, 0.05, 0));
  bx(G, '#4a2a26', 0.26, 1.1, 0.9, -1.45, 0.55, 0); bx(G, '#ff9a2e', 0.06, 0.6, 0.62, -1.3, 0.45, 0);
  const flames = [-1, 0, 1].map((k) => add(G, new THREE.ConeGeometry(0.11, 0.4, 8), '#ffd23a', -1.25, 0.45, k * 0.2));
  const green = m('#4fd45a').clone(), green2 = m('#2c9a52').clone(), core = m('#4a2f1c').clone();
  const F = grp(G), pot = grp(F, 0, 0.5, 0);
  add(pot, new THREE.CylinderGeometry(0.3, 0.21, 0.38, 14), '#e0704a', 0, 0, 0); add(pot, new THREE.CylinderGeometry(0.34, 0.34, 0.09, 14), '#f49b6a', 0, 0.2, 0);
  const eyes = [-1, 1].map((s) => { const g = grp(pot, 0.13 + s * 0.13, 0.0, 0.29 - s * 0.05); const o = grp(g); ball(o, '#fff8e0', 0.11, 0, 0, 0); ball(o, INK, 0.058, 0.025, 0, 0.085); bx(g, '#7a3a2a', 0.18, 0.032, 0.05, 0, 0, 0.0); return { g, o }; });
  const roots = [[0.15, 1], [0.04, -1], [-0.15, 1], [-0.04, -1]].map(([x, s], i) => ({ x, s, i, l: limb(G, '#f2dcae', 0.052, 0.4, [1.8, 0.8, 1.2]) }));
  const N = 9, fr = grp(pot, 0, 0.24, 0), fronds = [...Array(7)].map(() => [...Array(N)].map((_, i) => { const st = bone(fr, '#2c9a52', 0.032), lv = [-1, 1].map(() => ball(fr, '#4fd45a', 0.1, 0, 0, 0, 1.2, 0.45, 1)); st.material = green2; lv.forEach((q) => { q.material = green; }); return { st, lv }; }));
  const heart = ball(fr, '#4a2f1c', 0.25, 0, 0.36, 0); heart.material = core; scenery(heart);
  return { G, tick(u) {
    // .0-.34 rides left; .36 jolts awake (bursts open, leaps); .5-.82 walks back; .86-.97 dries and curls
    const open = kf(u, [[0, 0], [0.34, 0], [0.37, -0.12], [0.45, 1.16], [0.5, 0.96], [0.53, 1], [0.84, 1], [0.96, 0], [1, 0]]), k = max(0, min(1, open));
    const x = kf(u, [[0, 0.7], [0.34, -0.28], [0.53, -0.28], [0.84, 0.7], [1, 0.7]]), alive = S(0.36, 0.44, u) * (1 - S(0.87, 0.95, u)), jump = hump(0.38, 0.52, u), walk = win(0.52, 0.56, 0.8, 0.85, u);
    const ripe = S(0.36, 0.56, u) * (1 - S(0.8, 0.99, u)); blend(green, '#a8743c', '#4fd45a', ripe); blend(green2, '#7a4e2a', '#2c9a52', ripe);
    // the belt runs while the fern is dead, stops while it is alive
    const belt = kf(u, [[0, 0], [0.34, 1.1], [0.4, 1.155], [0.86, 1.155], [1, 1.2]]); marks.forEach((q, i) => { q.position.x = -1.2 + 2.4 * frac(i / 8 - belt / 2.4); const edge = min(1, (1.2 - Math.abs(q.position.x)) / 0.1); q.scale.set(max(0.001, edge), 1, 1); });
    const flare = 1 + 0.35 * sin(u * TAU * 17) + 1.0 * hump(0.28, 0.46, u); flames.forEach((f, i) => { f.scale.set(1, max(0.3, flare * (i === 1 ? 1.2 : 0.8) + 0.2 * sin(u * TAU * 23 + i * 2)), 1); f.position.y = 0.2 + 0.2 * f.scale.y; });
    F.position.x = x; const stepd = x + 0.28;
    pot.position.y = 0.29 + 0.28 * alive + 0.55 * jump + 0.04 * Math.abs(sin(stepd * PI / 0.22)) * walk + 0.014 * sin(u * TAU * 8); pot.rotation.z = 0.1 * sin(stepd * PI / 0.22) * walk + 0.13 * sin(u * TAU * 9) * (1 - k) - 0.2 * hump(0.3, 0.4, u);
    roots.forEach((r) => { const hip = world(pot, [r.x, -0.17, r.s * 0.13]), [fx, lift] = step(stepd, 0.44, r.i < 2 ? (r.s > 0 ? 0 : 0.5) : (r.s > 0 ? 0.5 : 0), 0.12), planted = [walk > 0.01 ? mix(x + r.x * 1.5, -0.28 + fx + r.x * 1.5, walk) : x + r.x * 1.5, 0.12 + lift * walk, r.s * 0.24], dangle = [hip[0] + r.x * 0.5, hip[1] - 0.27, hip[2] + r.s * 0.1], tucked = [hip[0], hip[1] + 0.03, hip[2]];
      const out = mix3(planted, dangle, min(1, jump * 2)), f = mix3(tucked, out, alive); r.l.set(hip, f, [r.x > 0 ? 1 : -1, 0, r.s]); r.l.meshes.forEach((q) => { const w = max(0.001, S(0, 0.25, alive)); if (q.geometry.type === 'SphereGeometry') q.scale.set(w * (q === r.l.foot ? 1.8 : 1), w * (q === r.l.foot ? 0.8 : 1), w * (q === r.l.foot ? 1.2 : 1)); else q.scale.x = q.scale.z = w; }); });
    eyes.forEach(({ o }) => { const e = S(0.4, 0.45, u) * (1 - S(0.86, 0.92, u)); o.scale.set(1, max(0.02, e * blink(u, 0.62, 0.78) * (1 + 0.4 * hump(0.42, 0.56, u))), max(0.3, e)); o.position.z = -0.06 * (1 - e); });
    fronds.forEach((segs, a) => { const an = a / 7 * TAU + 0.3, dx = cos(an), dz = sin(an), drag = sin(u * TAU * 6 + a) * 0.04 - 0.35 * hump(0.38, 0.46, u) + 0.3 * hump(0.45, 0.55, u) + 0.07 * sin(stepd * PI / 0.22 - 1) * walk;
      const P = (f) => { const curl = f * 3.6, cr = 0.36 * (1 - 0.3 * S(0.7, 1, f)), tw = an + f * 1.3, dead = [cos(tw) * sin(curl) * cr, 0.36 - cos(curl) * cr, sin(tw) * sin(curl) * cr], live = [dx * f * 0.85, 1.15 * f - 0.95 * f * f + drag * f * f, dz * f * 0.85]; return mix3(dead, live, open); };
      segs.forEach((sg, i) => { const q0 = P(i / N), q1 = P((i + 1) / N); sg.st.set(q0, q1); const w = 0.115 * (1 - i * 0.085) * (0.55 + 0.45 * k); sg.lv.forEach((b, j) => { const sd = j ? 1 : -1; b.position.set(q1[0] - dz * sd * w * 0.8, q1[1], q1[2] + dx * sd * w * 0.8); b.scale.set(w * 11, w * 4, w * 9); }); }); });
    heart.scale.setScalar(max(0.001, 1 - S(0.36, 0.42, u) * (1 - S(0.9, 0.96, u))));
    fr.rotation.y = 0.5 * sin(u * TAU * 3) * (1 - k);
  } };
}

// ---- undo lobster: walks forward writing marks, then flicks back and each flick rubs out the newest
function lobster() {
  const G = new THREE.Group(), a = '#e8452f', b = '#a82a2a', c = '#ff8a5c', SC = 0.8;
  scenery(bx(G, '#e8edf5', 2.9, 0.05, 1.4, 0, 0.0, 0)); for (const z of [-0.25, 0.3]) scenery(bx(G, '#c3cbe0', 2.7, 0.054, 0.03, 0, 0, z));
  const marks = [0, 1, 2].map((i) => { const g = loose(grp(G, -0.62 + i * 0.5, 0.05, 0.32)); bx(g, '#2f5597', 0.3, 0.03, 0.1, 0, 0, 0).rotation.y = 0.7; bx(g, '#2f5597', 0.3, 0.03, 0.1, 0, 0, 0).rotation.y = -0.7; return g; });
  const puffs = [...Array(6)].map(() => loose(ball(G, '#aab6d8', 0.09, 0, 0, 0)));
  const B = grp(G); B.scale.setScalar(SC);
  ball(B, a, 0.23, 0.05, 0, 0, 1.5, 0.95, 0.95); add(B, new THREE.ConeGeometry(0.09, 0.22, 8), b, 0.42, 0.08, 0).rotation.z = -PI / 2;
  const eyes = [], feel = []; for (const s of [-1, 1]) { rod(B, b, [0.3, 0.12, s * 0.09], [0.38, 0.34, s * 0.15], 0.035); const e = grp(B, 0.38, 0.38, s * 0.15); ball(e, '#fff8e0', 0.092, 0, 0, 0); ball(e, INK, 0.052, 0.05, 0, s * 0.032); eyes.push(e); feel.push({ s, segs: [...Array(8)].map(() => bone(B, c, 0.019)) }); }
  const claws = [-1, 1].map((s) => { const g = grp(B, 0.22, -0.04, s * 0.2); rod(g, b, [0, 0, 0], [0.25, -0.0, s * 0.2], 0.065); const h = grp(g, 0.34, 0.0, s * 0.21); ball(h, a, 0.17, 0, 0, 0, 1.35, 0.8, 0.85); ball(h, c, 0.09, 0.2, 0.06, 0, 1.8, 0.7, 0.8); const j = grp(h, 0.08, -0.06, 0); ball(j, c, 0.07, 0.13, -0.02, 0, 2.1, 0.7, 0.8); return { g, j, s }; });
  const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) legs.push({ s, i, l: limb(G, b, 0.035, 0.5 , [1.4, 0.9, 1.2]) });
  const segs = [0, 1, 2, 3].map((i) => { const g = grp(B); ball(g, i % 2 ? b : a, 0.18 - i * 0.02, 0, 0, 0, 0.95, 0.85, 1.1); return g; });
  const fan = grp(B); for (const k of [-1, 0, 1]) ball(fan, c, 0.14, -0.06, 0, k * 0.14, 1.3, 0.3, 0.75).rotation.y = k * 0.5;
  return { G, tick(u) {
    const X0 = -0.75, D = 1.35, H = [0.55, 0.68, 0.81], fwd = S(0.02, 0.44, u), walk = win(0.0, 0.05, 0.4, 0.46, u);
    let back = 0, air = 0, cock = 0; H.forEach((t) => { back += S(t, t + 0.085, u) / 3; air += hump(t - 0.005, t + 0.1, u); cock += hump(t - 0.055, t + 0.012, u); });
    const x = X0 + D * fwd - D * back, br = sin(u * TAU * 7);
    B.position.set(x, 0.33 + 0.012 * br + 0.38 * air - 0.04 * cock + 0.02 * Math.abs(sin(fwd * PI * 8)) * walk, -0.08); B.rotation.z = 0.32 * air - 0.12 * cock;
    let px = -0.28, py = 0, an = PI; segs.forEach((g, i) => { if (i) { an += 0.08 - 0.36 * cock + 0.55 * air + 0.04 * sin(u * TAU * 5 - i); px += cos(an) * 0.15; py += sin(an) * 0.15; } g.position.set(px, py, 0); }); fan.position.set(px + cos(an) * 0.13, py + sin(an) * 0.13, 0); fan.rotation.z = an - PI + 0.3 * cock;
    legs.forEach(({ s, i, l }) => { const hx = 0.14 - i * 0.14, hip = world(B, [hx, -0.1, s * 0.14]), [fs, lift] = step(fwd * D, 0.337, (i % 2) * 0.5 + (s > 0 ? 0 : 0.5), 0.09), ground = [X0 + fs * walk + fwd * D * (1 - walk) + hx * SC * 1.2 - back * D, 0.06 + lift * walk, s * 0.34 - 0.08], tuck = [hip[0] - 0.14, hip[1] - 0.17, hip[2] + s * 0.14]; l.set(hip, mix3(ground, tuck, min(1, air * 1.4)), [-0.2, 1, s * 0.6]); });
    feel.forEach(({ s, segs: f }) => { const trail = 0.55 * air - 0.25 * cock; const P = (q) => [0.4 + 0.55 * sin(q * PI) * 0.6 - 0.75 * q * q + 0.6 * trail * q, 0.1 + 1.05 * sin(q * PI * 0.62) + 0.06 * q * sin(u * TAU * 4 - q * 3 + s), s * (0.05 + 0.45 * q)]; f.forEach((o, i) => o.set(P(i / 8), P((i + 1) / 8))); });
    eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.2, 0.96)); });
    claws.forEach(({ g, j, s }) => { g.rotation.z = 0.12 * sin(u * TAU * 5 + s) + 0.3 * air; g.rotation.y = -s * 0.25 * air; j.rotation.z = -0.5 * (0.5 + 0.5 * sin(u * TAU * 6 + s * 2)); });
    marks.forEach((q, i) => { const born = [0.12, 0.23, 0.34][i], gone = H[2 - i] + 0.02, sc = u < born - 0.01 ? 0 : S(born, born + 0.04, u) * (1 + 0.5 * hump(born, born + 0.08, u)) * (1 - S(gone, gone + 0.05, u)); q.scale.setScalar(max(0.001, sc)); q.rotation.y = 3 * S(gone, gone + 0.05, u); });
    puffs.forEach((q, i) => { const m0 = 2 - floor(i / 2), t = H[floor(i / 2)] + 0.02, k = min(1, max(0, (u - t) / 0.09)), sd = i % 2 ? 1 : -1; q.position.set(-0.62 + m0 * 0.5 + sd * 0.26 * k, 0.12 + 0.3 * k, 0.32); q.scale.setScalar(max(0.001, sin(PI * k) * 1.4)); });
  } };
}

// ---- compacting walrus: shoves the crates into one tight row, then a sneeze scatters them again
function walrus() {
  const G = new THREE.Group(), a = '#c9785c', d = '#8e4a3c', l = '#efb59a'; G.position.x = 0.24;
  scenery(bx(G, '#59648c', 3.6, 0.08, 1.3, -0.2, 0.04, 0)); scenery(bx(G, '#8b8fa3', 0.14, 0.24, 1.2, 1.62, 0.16, 0));
  const crate = ['#ffcf3a', '#3fb6e0', '#6cc06a'].map((c) => { const j = loose(grp(G)); bx(j, c, 0.36, 0.36, 0.36, 0, 0, 0); bx(j, '#fff4d8', 0.37, 0.07, 0.37, 0, 0, 0); const h = 0.18; for (const a of [-h, h]) for (const b of [-h, h]) { bx(j, INK, 0.37, 0.028, 0.028, 0, a, b); bx(j, INK, 0.028, 0.37, 0.028, a, 0, b); bx(j, INK, 0.028, 0.028, 0.37, a, b, 0); } return j; });
  const K = grp(G); K.scale.setScalar(0.84);
  const B = grp(K), chest = ball(B, a, 0.46, 0, 0, 0, 1.05, 1.0, 0.95), belly = ball(B, a, 0.4, 0, 0, 0, 1.15, 0.9, 0.95), rear = ball(B, a, 0.28, 0, 0, 0, 1.25, 0.8, 0.95);
  const fan = [-1, 1].map((s) => ball(K, d, 0.14, 0, 0, 0, 1.6, 0.35, 0.8));
  const H = grp(K); ball(H, a, 0.3, 0, 0, 0); const snout = grp(H, 0.2, -0.08, 0); for (const s of [-1, 1]) { ball(snout, l, 0.15, 0.04, 0, s * 0.11); for (const [y, z] of [[0.02, 0.2], [-0.05, 0.21], [-0.09, 0.15]]) rod(snout, PALE, [0.08, y, s * z * 0.8], [0.18, y - 0.03, s * (z + 0.08)], 0.012); rod(snout, '#fff8e0', [0.04, -0.08, s * 0.08], [0.11, -0.42, s * 0.11], 0.05, 0.016); }
  ball(snout, INK, 0.055, 0.17, 0.1, 0, 0.8, 0.7, 1.4);
  const eyes = [-1, 1].map((s) => eye(H, 0.17, 0.13, s * 0.21, 0.075));
  const neck = ball(K, a, 0.34, 0, 0, 0);
  const flip = [-1, 1].map((s) => ({ s, l: limb(K, d, 0.11, 0.55, [2.1, 0.5, 1.3]) }));
  const spray = [...Array(34)].map(() => loose(ball(G, '#dff2ff', 0.05, 0, 0, 0)));
  const whoosh = [-1, 0, 1].map(() => loose(bx(G, '#ffffff', 0.42, 0.04, 0.04, 0, 0, 0)));
  return { G, tick(u) {
    // three shoves pack the crates to the wall (.04-.36), he backs away and sits up over the clear floor, sneezes, they scatter
    const front = kf(u, [[0, -0.75], [0.04, -0.75], [0.12, -0.35], [0.15, -0.35], [0.23, 0.0], [0.26, 0.0], [0.35, 0.38], [0.39, 0.38], [0.51, -0.75], [1, -0.75]]);
    const lead = hump(0.02, 0.14, u) + hump(0.14, 0.25, u) + hump(0.25, 0.37, u) + hump(0.39, 0.45, u) + hump(0.45, 0.51, u), proud = win(0.51, 0.55, 0.6, 0.64, u), twitch = win(0.62, 0.64, 0.7, 0.72, u), inhale = win(0.63, 0.73, 0.745, 0.765, u), choo = win(0.745, 0.77, 0.83, 0.92, u), br = sin(u * TAU * 5);
    const hx = -0.33 - 0.34 * inhale + 0.12 * choo, hy = 0.78 + 0.2 * lead + 0.34 * proud + 0.46 * inhale - 0.3 * choo + 0.015 * br;
    K.position.x = front - 0.12 * choo;
    H.position.set(hx, hy, 0); H.rotation.z = 0.12 * lead + 0.4 * proud + 0.7 * inhale - 0.5 * choo + 0.1 * twitch * sin(u * TAU * 40); snout.scale.setScalar(1 + 0.18 * twitch * (0.5 + 0.5 * sin(u * TAU * 34)) + 0.15 * choo);
    const bxp = -0.68 - 0.14 * inhale;
    B.position.set(0, 0, 0); chest.position.set(bxp, 0.5 + 0.07 * lead + 0.14 * (proud + inhale) + 0.01 * br, 0); chest.scale.set(1.05 + 0.08 * lead + 0.16 * inhale, 1 + 0.02 * br + 0.26 * inhale - 0.07 * lead, 0.95 + 0.1 * inhale);
    belly.position.set(bxp - 0.36 - 0.09 * lead, 0.43 + 0.1 * lead, 0); rear.position.set(bxp - 0.64 - 0.17 * lead, 0.31, 0);
    fan.forEach((f, i) => { const s = i ? 1 : -1; f.position.set(rear.position.x - 0.32, 0.13 + 0.14 * lead * Math.abs(sin(u * TAU * 7)), s * 0.2); f.rotation.y = s * (0.5 + 0.15 * sin(u * TAU * 7)); });
    neck.position.set(mix(chest.position.x, hx, 0.62), mix(chest.position.y, hy, 0.62), 0);
    eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.56, 0.96) * (1 - 0.88 * win(0.68, 0.73, 0.8, 0.84, u))); });
    flip.forEach(({ s, l }) => { const sx = bxp + 0.16; const fx = sx + 0.06 + 0.12 * lead, lift = 0.2 * lead;
      l.set([sx, chest.position.y - 0.12, s * 0.33], [fx, 0.16 + lift, s * 0.55], [0.3, 0.2, s]); });
    const scatter = S(0.765, 0.88, u), up = sin(PI * scatter), homes = [-0.3, 0.46, 1.22], row = [0.58, 0.97, 1.36];
    let prev = null; const pushed = homes.map((h, i) => { const x = i === 0 ? max(h, front + 0.2) : max(h, prev + 0.39); prev = x; return x; });
    crate.forEach((j, i) => { const x = u < 0.39 ? pushed[i] : u < 0.765 ? row[i] : mix(row[i], homes[i], scatter); j.position.set(x, 0.26 + (u > 0.7 ? (1.25 - 0.3 * i) * up : 0) + 0.12 * hump(0.52 + i * 0.015, 0.6 + i * 0.015, u), 0); j.rotation.z = u > 0.7 && i < 2 ? TAU * scatter : 0; });
    const nx = K.position.x + 0.84 * (hx + 0.45), ny = 0.84 * (hy - 0.1);
    spray.forEach((q, i) => { const k = min(1, max(0, (u - 0.75 - (i % 5) * 0.008) / 0.15)), an = -0.42 + ((i * 7) % 12) * 0.075, r = 0.05 + (1.5 - 0.09 * (i % 5)) * k; q.position.set(nx + cos(an) * r, max(0.09, ny + sin(an) * r), ((i % 3) - 1) * 0.42 * k); q.scale.setScalar(max(0.001, sin(PI * k) * (0.9 + 0.3 * (i % 4)))); });
    whoosh.forEach((q, i) => { const s = i - 1, k = min(1, max(0, (u - 0.75) / 0.13)), an = s * 0.38, r = 0.3 + 0.9 * k; q.position.set(nx + cos(an) * r, ny + sin(an) * r, 0.3); q.rotation.z = an; q.scale.setScalar(max(0.001, sin(PI * k) * 1.2)); });
  } };
}

sketch('newt-bytecode', newt, 1.55, 0.45, 0, 6);
sketch('hound-bytecode', basset, 1.36, 0.65, 0, 7);
sketch('hound-kernel-entry', gate, 1.78, 0.92, 0, 7);
sketch('hound-ring-3', guard, 1.99, 1.02, 0, 9);
sketch('sloth-application', appSloth, 1.38, 1.08, 0, 7);
sketch('sloth-bytecode', nopSloth, 1.35, 1.0, 0, 7);
sketch('chameleon-jit', chameleon, 1.3, 0.85, 0, 8);
sketch('pack-rat-runtime', rat, 1.4, 0.7, 0, 8);
sketch('fern-runtime', fern, 1.35, 0.8, 0, 8);
sketch('lobster-application', lobster, 1.45, 0.55, 0, 7);
sketch('walrus-runtime', walrus, 1.73, 0.72, 0, 9);

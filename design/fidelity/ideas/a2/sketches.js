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
  const G = new THREE.Group(), a = '#2fb3a6', b = '#ffa53a', d = '#176a72', WOOD = '#d9a05a'; G.position.x = -0.12;
  const ground = (x) => mix(0.3, 0.2, S(-0.25, 0.35, x)), wet = (x) => S(0.05, 0.45, x);
  bx(G, '#8a5a3a', 1.2, 0.3, 1.25, -0.95, 0.15, 0);
  for (let i = 0; i < 12; i++) { const x = -0.35 + i * 0.05 + 0.025; bx(G, '#8a5a3a', 0.052, ground(x), 1.25, x, ground(x) / 2, 0); }
  bx(G, '#3f78d8', 1.4, 0.2, 1.4, 0.95, 0.1, 0);
  for (let x = -1.45; x < -0.4; x += 0.22) scenery(bx(G, '#4a2a1a', 0.026, 0.012, 1.27, x, 0.303, 0));
  const flow = [...Array(9)].map((_, i) => loose(bx(G, '#cfeaff', 0.035, 0.012, 0.3, 0.55 + (i % 3) * 0.4, 0.205, 0)));
  const mill = grp(G, 0.9, 0.5, -1.05); for (const z of [-0.1, 0.1]) add(mill, new THREE.TorusGeometry(0.5, 0.045, 8, 28), '#8a5a3a', 0, 0, z);
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU, q = bx(mill, '#c08a55', 0.2, 0.05, 0.26, cos(an) * 0.54, sin(an) * 0.54, 0); q.rotation.z = an; rod(mill, '#8a5a3a', [0, 0, 0], [cos(an) * 0.5, sin(an) * 0.5, 0], 0.03); }
  // the newt: its own x is forward, y 0 is the axle of its two wheels
  const N = grp(G), B = grp(N);
  ball(B, a, 0.27, -0.02, 0.1, 0, 1.75, 0.95, 0.95); ball(B, b, 0.22, 0.03, 0.01, 0, 1.8, 0.75, 0.9);
  for (const [x, y] of [[-0.25, 0.33], [0.0, 0.36], [0.25, 0.33]]) ball(B, b, 0.055, x, y, 0);
  const H = grp(B, 0.55, 0.22, 0); ball(H, a, 0.27, 0, 0, 0, 1.2, 0.85, 1.05); ball(H, b, 0.2, 0.06, -0.09, 0, 1.3, 0.6, 1); const eyes = [-1, 1].map((s) => eye(H, 0.07, 0.22, s * 0.16, 0.12));
  const tail = [...Array(9)].map((_, i) => ball(B, a, 0.17 * (1 - i / 11), 0, 0, 0, 1.3, 0.9, 0.9));
  rod(B, d, [-0.05, 0, -0.4], [-0.05, 0, 0.4], 0.07);
  const RW = 0.39, wheels = [-1, 1].map((s) => { const w = grp(N, -0.05, 0, s * 0.39); add(w, new THREE.TorusGeometry(0.31, 0.07, 8, 24), '#c08a55'); ball(w, d, 0.1, 0, 0, s * 0.02);
    for (let i = 0; i < 6; i++) { const an = i / 6 * TAU, c = cos(an), sn = sin(an); rod(w, a, [0, 0, 0], [c * 0.34, sn * 0.34, 0], 0.045); ball(w, '#efe9d6', 0.05, c * 0.31, sn * 0.31, s * 0.07); const p = bx(w, '#8a5a3a', 0.13, 0.11, 0.22, c * 0.39, sn * 0.39, 0); p.rotation.z = an; } return w; });
  const spray = [...Array(16)].map(() => loose(ball(G, '#dff2ff', 0.055, 0, 0, 0)));
  const rings = [0, 1, 2].map(() => { const r = loose(add(G, new THREE.TorusGeometry(0.3, 0.025, 6, 24), '#bfe2ff', 0, 0.205, 0)); r.rotation.x = PI / 2; return r; });
  return { G, tick(u) {
    // rolls down the boards (.04-.34), paddles hard in the race (.34-.58), turns, rolls home (.62-.9), turns back
    const x = kf(u, [[0, -0.85], [0.04, -0.85], [0.34, 0.55], [0.44, 0.9], [0.52, 0.9], [0.6, 0.85], [0.9, -0.85], [1, -0.85]]);
    const turn = PI * S(0.47, 0.58, u) + PI * S(0.9, 0.99, u), w = wet(x), face = cos(turn);
    const spin = kf(u, [[0, 0], [0.04, 0], [0.34, 1.4 / RW], [0.62, 1.4 / RW + 34], [0.9, 1.4 / RW + 34 + 1.7 / RW], [1, TAU * 8]]);
    const bob = 0.03 * sin(u * TAU * 16) * w;
    N.position.set(x, mix(ground(x) + RW, 0.33, w) + bob, 0); N.rotation.y = turn;
    wheels.forEach((q) => { q.rotation.z = -spin; });
    mill.rotation.z = -u * TAU;
    B.rotation.z = 0.06 * sin(u * TAU * 8) - 0.12 * hump(0.2, 0.34, u) + 0.16 * w * hump(0.36, 0.5, u);
    H.rotation.z = 0.08 * sin(u * TAU * 4) + 0.1 * w;
    eyes.forEach((e) => { e.scale.y = blink(u, 0.02, 0.75); });
    tail.forEach((q, i) => { const f = (i + 1) / 9; q.position.set(-0.36 - f * 0.66, 0.08 - 0.12 * f + 0.18 * f * f, 0.14 * f * sin(u * TAU * 10 - f * 4)); });
    const churn = win(0.33, 0.37, 0.6, 0.66, u) + 0.6 * win(0.66, 0.68, 0.7, 0.74, u);
    spray.forEach((q, i) => { const k = frac(u * 14 + i * 0.3183), s = i % 2 ? 1 : -1, back = (0.3 + 0.55 * k) * face; q.position.set(x - back, 0.24 + 0.55 * sin(PI * k) * (0.6 + 0.4 * (i % 3) / 2), s * (0.45 + 0.2 * k)); q.scale.setScalar(max(0.001, churn * sin(PI * k) * 1.4)); });
    rings.forEach((r, i) => { const k = frac(u * 8 + i / 3); r.position.set(x - 0.2 * face, 0.205, 0); const sc = max(0.001, w * sin(PI * k)); r.scale.set(sc * (1 + 1.6 * k), sc * (1 + 1.6 * k), sc); });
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
  const G = new THREE.Group(), DIM = '#f4ead0', S0 = grp(G); S0.rotation.y = -0.3;
  const B = grp(S0), XS = [-0.66, -0.22, 0.22, 0.66];
  // the body is a tunnel: four square notched ribs on a spine and two sills, open to look through
  const ribs = XS.map((x) => { const mat = m(DIM).clone(), g = grp(B, x, 0.62, 0), parts = [bx(g, DIM, 0.1, 0.13, 0.8, 0, 0.34, 0), bx(g, DIM, 0.1, 0.1, 0.8, 0, -0.33, 0)];
    for (const s of [-1, 1]) { parts.push(bx(g, DIM, 0.1, 0.66, 0.11, 0, 0, s * 0.35)); for (const y of [-0.13, 0.13]) parts.push(bx(g, DIM, 0.09, 0.08, 0.1, 0, y, s * 0.26)); parts.push(bx(g, DIM, 0.09, 0.1, 0.08, 0, 0.25, s * 0.1)); }
    parts.forEach((q) => { q.material = mat; }); return mat; });
  ball(B, SADDLE, 0.16, 0, 1.0, 0, 4.9, 0.8, 1.6);
  for (const s of [-1, 1]) rod(B, SADDLE, [-0.68, 0.3, s * 0.35], [0.68, 0.3, s * 0.35], 0.05);
  const legs = [[0.66, 1], [0.66, -1], [-0.66, 1], [-0.66, -1]].map(([x, s]) => ({ x, s, l: limb(S0, FUR, 0.1, 0.34) }));
  const tail = tailUp(grp(B, -0.72, 0.98, 0), 0.55);
  const neck = bone(B, FUR, 0.17, 0.14);
  const { H, E, eyes } = houndHead(B, 'down', 1.55);
  const tongue = grp(B, 0.72, 0.3, 0); bx(tongue, '#ff6f91', 0.62, 0.05, 0.46, 0.31, 0, 0);
  const good = loose(grp(S0)); bx(good, '#2fb8ff', 0.4, 0.4, 0.4, 0, 0, 0); bx(good, '#d9f4ff', 0.42, 0.09, 0.42, 0, 0, 0);
  const bad = loose(grp(S0)); ball(bad, '#e0304f', 0.21, 0, 0, 0); for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [.6, .6, .5], [-.6, .6, -.5], [.6, -.6, -.5], [-.6, -.6, .5], [.6, .6, -.5], [-.6, .6, .5]]) { const n = V(...d).normalize(), c = add(bad, new THREE.ConeGeometry(0.09, 0.26, 6), '#ff8b3d', n.x * 0.29, n.y * 0.29, n.z * 0.29); c.quaternion.setFromUnitVectors(V(0, 1, 0), n); }
  const cough = [...Array(10)].map(() => loose(ball(S0, '#fff6a8', 0.07, 0, 0, 0)));
  return { G, tick(u) {
    // good block: in at the mouth, through every rib, out under the tail. spiky block: jams, ribs go red, coughed back out
    const gx = kf(u, [[0, 1.85], [0.05, 1.85], [0.13, 1.3], [0.19, 0.66], [0.33, -0.66], [0.41, -1.2], [0.47, -1.6], [1, -1.6]]);
    const gy = kf(u, [[0, 0.19], [0.13, 0.19], [0.19, 0.56], [0.33, 0.56], [0.39, 0.19], [1, 0.19]]);
    const gs = kf(u, [[0, 0.001], [0.03, 0.001], [0.09, 1], [0.41, 1], [0.47, 0.001], [1, 0.001]]);
    good.position.set(gx, gy + 0.001, 0); good.scale.setScalar(gs);
    const jam = win(0.6, 0.64, 0.75, 0.79, u), shake = sin(u * TAU * 50) * jam;
    const bxp = kf(u, [[0, 1.75], [0.46, 1.75], [0.54, 1.28], [0.6, 0.34], [0.64, 0.4], [0.68, 0.3], [0.73, 0.36], [0.77, 0.3], [0.86, 1.62], [0.95, 1.75], [1, 1.75]]);
    const byp = kf(u, [[0, 0.24], [0.54, 0.24], [0.6, 0.6], [0.77, 0.6], [0.81, 0.95], [0.87, 0.24], [0.9, 0.34], [0.93, 0.24], [1, 0.24]]);
    const bs = kf(u, [[0, 0.001], [0.43, 0.001], [0.5, 1], [0.9, 1], [0.97, 0.001], [1, 0.001]]);
    bad.position.set(bxp + 0.015 * shake, byp, 0.01 * shake); bad.rotation.z = -TAU * S(0.77, 0.9, u) * -1; bad.scale.setScalar(bs);
    ribs.forEach((mat, i) => { const x = XS[i], pass = max(0, 1 - Math.abs(gx - x) / 0.34) * (gs > 0.5 ? 1 : gs) * S(0.14, 0.18, u) * (1 - S(0.34, 0.4, u)); mat.color.set(DIM).lerp(new THREE.Color('#3ce05a'), min(1, pass * 1.6)).lerp(new THREE.Color('#ff2b3d'), jam * (0.8 + 0.2 * sin(u * TAU * 25 - i))); });
    const inhale = win(0.72, 0.755, 0.77, 0.79, u), hack = hump(0.775, 0.85, u), happy = win(0.34, 0.39, 0.44, 0.48, u), br = sin(u * TAU * 5);
    B.position.set(0.012 * shake - 0.14 * hack + 0.05 * inhale, 0.012 * br + 0.05 * hack - 0.05 * jam, 0); B.rotation.z = 0.04 * jam + 0.13 * inhale - 0.1 * hack;
    const open = max(win(0.08, 0.13, 0.2, 0.25, u), win(0.48, 0.53, 0.6, 0.65, u), win(0.75, 0.78, 0.86, 0.91, u));
    H.position.set(0.88, 1.32 + 0.16 * open + 0.1 * inhale - 0.06 * jam + 0.012 * br, 0); neck.set([0.66, 0.98, 0], [H.position.x, H.position.y - 0.06, 0]); H.rotation.z = 0.22 * open + 0.3 * inhale - 0.35 * hack - 0.18 * jam + 0.05 * shake + 0.15 * happy;
    tongue.rotation.z = -0.19 - 0.02 * br + 0.14 * jam;
    eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.42, 0.97) * (1 + 0.5 * jam) * (1 - 0.8 * hack)); });
    E.forEach((e, i) => { e.rotation.z = 0.08 * br - 0.5 * hack + 0.4 * jam * sin(u * TAU * 20 + i) + 0.25 * happy; });
    tail.rotation.z = 0.2 + 0.05 * br - 0.6 * jam; tail.rotation.x = 0.2 * br + 0.8 * happy * sin(u * TAU * 30);
    legs.forEach(({ x, s, l }) => { const hip = world(B, [x, 0.3, s * 0.35]); l.set(hip, [x + 0.08, 0.08, s * 0.44], [x > 0 ? -1 : 1, 0, 0]); });
    cough.forEach((q, i) => { const k = min(1, max(0, (u - 0.775 - (i % 3) * 0.008) / 0.09)), an = -0.5 + (i % 5) * 0.28; q.position.set(1.0 + cos(an) * 0.8 * k, max(0.08, 0.6 + sin(an) * 0.7 * k), (i % 2 ? 0.3 : -0.3) * k); q.scale.setScalar(max(0.001, sin(PI * k) * 1.3)); });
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
// Silent Bob's Guard Dog: its body is as long as what you show it. One slice per thing offered, each slice checks one;
// offered nothing, it has no middle at all, finds nothing wrong, and the way is clear
function guard() {
  const G = new THREE.Group(); G.rotation.y = 0.55;
  G.position.x = -0.1;
  const Y = 0.72, XS = [-0.08, 0.36, 0.8, 1.24], HOLE = [0, 1, 2, 3], SAID = [0, 3, 2, 1], Z = -0.12;
  const flat = (p, c, k, d = 0.05) => { // 0 square, 1 disc, 2 triangle, 3 cross
    const g = grp(p);
    if (k === 0) bx(g, c, 0.21, 0.21, d, 0, 0, 0);
    else if (k === 3) { bx(g, c, 0.28, 0.085, d, 0, 0, 0); bx(g, c, 0.085, 0.28, d, 0, 0, 0); }
    else add(g, new THREE.CylinderGeometry(k === 1 ? 0.13 : 0.17, k === 1 ? 0.13 : 0.17, d, k === 1 ? 24 : 3), c, 0, k === 2 ? -0.02 : 0, 0).rotation.set(PI / 2, 0, 0);
    if (k === 2) g.children[0].rotation.set(-PI / 2, 0, 0);
    return g;
  };
  const cyl = (p, c, r, len, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, len, 24), c, x, y, z); o.rotation.z = PI / 2; return o; };
  // front end: chest, head, two legs
  const front = grp(G, -0.52, Y, Z);
  ball(front, FUR, 0.36, 0, 0, 0, 0.75, 1, 1); ball(front, SADDLE, 0.3, -0.02, 0.14, 0, 0.75, 0.85, 1.05);
  const H = grp(front, -0.2, 0.42, 0.12), face = grp(H); ball(face, FUR, 0.34, 0, 0, 0); ball(face, WHITE, 0.12, 0, 0.2, 0.25, 0.8, 1.6, 0.6); ball(face, FUR, 0.2, 0, -0.09, 0.3, 1.1, 0.85, 1); ball(face, INK, 0.11, 0, -0.02, 0.5);
  const jaw = grp(face, 0, -0.2, 0.22); ball(jaw, FUR, 0.12, 0, -0.03, 0.1, 1.2, 0.55, 1.3); ball(jaw, '#ff6f91', 0.09, 0, 0.02, 0.12, 0.9, 0.35, 1.3);
  const eyes = [-1, 1].map((s) => { const e = grp(face, s * 0.13, 0.11, 0.3); ball(e, '#fff8e0', 0.095, 0, 0, 0); ball(e, INK, 0.052, 0, 0, 0.07); const brow = bx(face, EAR, 0.15, 0.045, 0.06, s * 0.14, 0.23, 0.32); return { e, brow, s }; });
  const ears = [-1, 1].map((s) => { const e = grp(face, s * 0.3, 0.18, 0); ball(e, EAR, 0.15, s * 0.05, -0.2, 0, 0.6, 1.8, 0.8); return { e, s }; });
  const leg = (p, x, z) => { const g = grp(p, x, -0.2, z); rod(g, FUR, [0, 0, 0], [0, -0.46, 0], 0.1, 0.085); ball(g, WHITE, 0.11, 0, -0.45, 0.05, 1.1, 0.65, 1.3); return g; };
  leg(front, -0.14, 0.2); leg(front, 0.1, -0.2);
  // the slices of its middle, each with one shaped hole and nothing joining it to the next
  const slice = XS.map((x, i) => { const g = loose(grp(G, x, Y, Z)); const fur = cyl(g, FUR, 0.34, 0.29, 0, 0, 0), top = cyl(g, SADDLE, 0.345, 0.27, 0, 0.05, -0.03); const plate = bx(g, '#fff8ea', 0.29, 0.36, 0.05, 0, -0.01, 0.34); const hole = flat(g, INK, HOLE[i], 0.03); hole.position.set(0, -0.01, 0.37); const mat = own(plate, '#fff8ea').material; return { g, mat }; });
  // rear end: rump, two legs, tail
  const rear = loose(grp(G, 1.67, Y, Z));
  ball(rear, FUR, 0.35, 0, 0, 0, 0.7, 1, 1); ball(rear, SADDLE, 0.3, 0.02, 0.13, 0, 0.7, 0.85, 1.05); leg(rear, -0.02, 0.2); leg(rear, 0.08, -0.2);
  const tail = grp(rear, 0.14, 0.2, 0); rod(tail, FUR, [0, 0, 0], [0.16, 0.45, 0], 0.085, 0.055); ball(tail, WHITE, 0.085, 0.16, 0.46, 0);
  // the door behind
  const DX = 0.72, DZ = -1.15; for (const s of [-1, 1]) scenery(bx(G, '#8a8fb4', 0.12, 1.7, 0.3, DX + s * 0.52, 0.85, DZ)); scenery(bx(G, '#8a8fb4', 1.16, 0.14, 0.3, DX, 1.74, DZ)); scenery(bx(G, '#0b0c14', 0.92, 1.66, 0.04, DX, 0.83, DZ - 0.12));
  const hinge = grp(G, DX - 0.46, 0, DZ + 0.02), door = grp(hinge); scenery(bx(door, '#c8793a', 0.92, 1.62, 0.07, 0.46, 0.82, 0)); for (const y of [0.4, 1.22]) scenery(bx(door, '#8a4a22', 0.86, 0.08, 0.09, 0.46, y, 0)); scenery(ball(door, '#ffd23a', 0.07, 0.78, 0.82, 0.06));
  // the visitor
  const W = loose(grp(G)), robe = grp(W); add(robe, new THREE.ConeGeometry(0.29, 0.62, 14), '#3fae6a', 0, 0.46, 0);
  const feet = [-1, 1].map((s) => ({ s, f: ball(W, '#1f6b42', 0.09, s * 0.12, 0.07, 0.05, 1, 0.75, 1.4) }));
  const head = grp(robe, 0, 0.85, 0); ball(head, '#3fae6a', 0.24, 0, 0, 0); add(head, new THREE.ConeGeometry(0.14, 0.3, 10), '#3fae6a', -0.14, 0.2, 0).rotation.z = 0.7; ball(head, '#12141f', 0.17, 0.05, -0.02, 0.11, 0.95, 1, 0.7); for (const s of [-1, 1]) ball(head, '#fff8e0', 0.042, 0.05 + s * 0.065, 0.01, 0.23);
  const arm = [-1, 1].map((s) => { const g = grp(robe, s * 0.17, 0.56, 0.08); rod(g, '#3fae6a', [0, 0, 0], [s * 0.2, 0, 0.06], 0.06, 0.05); ball(g, '#f3d0a8', 0.065, s * 0.22, 0, 0.07); return { g, s }; });
  // what the visitor says: a bubble over the slices, one thing above each
  const Q = loose(grp(G, 0.52, 1.96, Z)); bx(Q, '#f4f4ff', 1.86, 0.44, 0.06, 0, 0, -0.06); for (const s of [-1, 1]) ball(Q, '#f4f4ff', 0.22, s * 0.93, 0, -0.06, 1, 1, 0.14); rod(Q, '#f4f4ff', [-0.95, -0.1, -0.06], [-1.45, -0.55, -0.06], 0.1, 0.02);
  const said = SAID.map((k, i) => { const g = loose(grp(G)); flat(g, '#2a2f5e', k, 0.08); flat(g, '#ffd23a', k, 0.1).scale.set(0.72, 0.72, 1); return { g, fit: k === HOLE[i] }; });
  const tick = loose(grp(G, -0.72, 1.98, 0.1)); ball(tick, '#2fc45a', 0.27, 0, 0, 0, 1, 1, 0.25); rod(tick, WHITE, [-0.14, 0.0, 0.09], [-0.03, -0.11, 0.09], 0.05); rod(tick, WHITE, [-0.03, -0.11, 0.09], [0.15, 0.11, 0.09], 0.05);
  const bang = [0, 1, 2].map((k) => { const g = loose(grp(G, -1.18, 1.35 - 0.22 * k, 0.3)); g.rotation.z = (k - 1) * -0.45; rod(g, '#fff6a8', [-0.3, 0, 0], [-0.06, 0, 0], 0.045); return g; });
  const path = (u, keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) { const [a, x0, z0] = keys[i - 1], [b, x1, z1] = keys[i], k = S(a, b, u); return [mix(x0, x1, k), mix(z0, z1, k)]; } const l = keys[keys.length - 1]; return [l[1], l[2]]; };
  return { G, tick(u) {
    // long dog; four things, one into each slice; two do not fit: barked back. Nothing: the middle goes, a tick, in the visitor walks
    const mad = win(0.34, 0.37, 0.46, 0.5, u), bark = hump(0.36, 0.41, u) + hump(0.41, 0.46, u), happy = win(0.66, 0.7, 0.86, 0.9, u), ask = win(0.52, 0.55, 0.6, 0.64, u);
    // the middle: each slice goes in turn from the tail end, and the rear end closes up behind it
    const gone = XS.map((_, i) => win(0.565 + (3 - i) * 0.025, 0.61 + (3 - i) * 0.025, 0.875 + i * 0.018, 0.915 + i * 0.018, u));
    let off = 0; slice.forEach((s, i) => { const k = 1 - gone[i]; s.g.scale.set(max(0.001, k), 0.4 + 0.6 * k, 0.4 + 0.6 * k); s.g.visible = k > 0.02; let before = 0; for (let j = 0; j < i; j++) before += gone[j]; s.g.position.set(XS[i] - 0.44 * before - 0.22 * gone[i] - 0.03 * bark, Y + 0.018 * sin(u * TAU * 8 - i * 0.9) * k, Z); off += gone[i]; });
    rear.position.set(1.67 - 0.47 * off, Y, Z);
    front.position.set(-0.52 - 0.09 * bark + 0.03 * ask, Y + 0.012 * sin(u * TAU * 8) + 0.07 * bark, Z);
    H.rotation.y = -0.25 - 0.45 * (1 - happy) + 0.1 * sin(u * TAU * 3); H.rotation.x = -0.18 * bark + 0.16 * ask; H.rotation.z = 0.22 * happy * sin(u * TAU * 12);
    jaw.rotation.x = 0.75 * min(1, bark) + 0.35 * happy;
    eyes.forEach(({ e, brow, s }) => { e.scale.set(1, max(0.1, blink(u, 0.06, 0.58) * (1 - 0.85 * happy)) * (1 + 0.3 * ask), 1); brow.rotation.z = -s * -0.55 * mad; brow.position.y = 0.23 - 0.04 * mad + 0.04 * ask; });
    ears.forEach(({ e, s }) => { e.rotation.z = s * (0.05 + 0.6 * min(1, bark) - 0.15 * happy); });
    tail.rotation.z = 0.1 - 0.5 * mad; tail.rotation.x = 0.1 * sin(u * TAU * 6) + 0.8 * happy * sin(u * TAU * 28);
    slice.forEach(({ mat }, i) => { const on = S(0.155 + i * 0.05, 0.175 + i * 0.05, u) * (1 - S(0.44, 0.49, u)); blend(mat, '#fff8ea', said[i].fit ? '#4fe07a' : '#ff4a66', on); });
    const full = win(0.04, 0.08, 0.46, 0.5, u), empty = win(0.51, 0.55, 0.68, 0.72, u);
    Q.scale.setScalar(max(0.001, full + empty * (1 + 0.08 * hump(0.55, 0.6, u)))); Q.visible = full + empty > 0.01;
    said.forEach(({ g, fit }, i) => {
      const down = S(0.11 + i * 0.05, 0.165 + i * 0.05, u), spit = S(0.37, 0.45, u), shake = fit ? 0 : win(0.165 + i * 0.05, 0.175 + i * 0.05, 0.34, 0.37, u);
      const hx = XS[i] + 0.035 * shake * sin(u * TAU * 40), hy = Y - 0.01, hz = fit ? Z + 0.39 : Z + 0.56;
      let x = mix(XS[i], hx, down), y = mix(1.96, hy, down), z = mix(Z + 0.02, hz, down);
      x += (i - 2) * 0.22 * spit; y += (1.0 + 0.1 * i) * sin(PI * spit * 0.75); z += 0.5 * spit;
      g.position.set(x, y, z); g.rotation.z = spit * TAU * (i % 2 ? 1 : -1); const k = S(0.05 + i * 0.008, 0.085 + i * 0.008, u) * (1 - S(0.4, 0.46, u)); g.scale.setScalar(max(0.001, k)); g.visible = k > 0.01;
    });
    tick.scale.setScalar(max(0.001, happy * (1 + 0.3 * hump(0.66, 0.73, u)))); tick.visible = happy > 0.01;
    bang.forEach((g, k) => { const s = min(1, bark); g.scale.setScalar(max(0.001, s * (1 + 0.15 * sin(u * TAU * 30 + k)))); g.visible = s > 0.02; });
    door.rotation.y = -1.3 * win(0.66, 0.73, 0.86, 0.9, u);
    // in from the left, up to the dog; after the tick, round the tiny dog and in at the door
    const [wx, wz] = path(u, [[0, -1.55, 0.75], [0.7, -1.55, 0.75], [0.77, 0.45, 0.6], [0.84, DX, -1.0], [0.87, DX, -1.45], [1, DX, -1.45]]);
    const back = u > 0.89, walking = win(0.0, 0.01, 0.04, 0.06, u) + win(0.7, 0.72, 0.85, 0.87, u), stride = sin(u * TAU * 30), size = back ? S(0.93, 0.985, u) : 1 - S(0.845, 0.875, u);
    W.position.set(back ? -1.55 : wx, 0.06 * Math.abs(stride) * walking + 0.08 * bark, back ? 0.75 : wz); W.scale.setScalar(max(0.001, size)); W.visible = size > 0.02;
    feet.forEach(({ s, f }) => { f.position.z = 0.05 + 0.1 * stride * s * walking; f.position.y = 0.07 + 0.07 * max(0, stride * s) * walking; });
    robe.rotation.z = 0.2 * bark; head.rotation.z = 0.08 * sin(u * TAU * 5) + 0.2 * ask;
    arm.forEach(({ g, s }) => { g.rotation.z = s * (-0.9 + 1.0 * full + 1.5 * ask); });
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
  const G = new THREE.Group(), SAND = '#ff5a00', CAP = '#8a4a22';
  bx(G, '#c3cbe0', 2.5, 2.1, 0.08, 0, 1.3, -0.55); bx(G, '#2f5597', 2.5, 0.24, 0.6, 0, 2.42, -0.25); bx(G, '#2f5597', 2.5, 0.1, 0.8, 0, 0.2, -0.15); for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(G, c, 0.07, -1.07 + i * 0.19, 2.42, 0.08);
  bx(G, '#8d9ab8', 0.56, 0.2, 0.44, 0.82, 0.35, 0.05); const btn = own(add(G, new THREE.CylinderGeometry(0.19, 0.19, 0.22, 20), '#e0453f', 0.82, 0.55, 0.05), '#e0453f');
  const cur = loose(grp(G)); cur.rotation.y = 0.55; const arrow = new THREE.Shape([[0, 0], [0, -0.46], [0.11, -0.36], [0.19, -0.54], [0.29, -0.5], [0.21, -0.32], [0.35, -0.31]].map((q) => new THREE.Vector2(...q)));
  add(cur, new THREE.ExtrudeGeometry(arrow, { depth: 0.06, bevelEnabled: false }), '#ffffff'); add(cur, new THREE.ExtrudeGeometry(arrow, { depth: 0.03, bevelEnabled: false }), INK, -0.035, 0.07, -0.05).scale.set(1.26, 1.22, 1);
  const taps = loose(grp(G, 0.82, 0.68, 0.45)); taps.rotation.y = 0.55; for (const a of [0.45, 1.25, 2.05, 2.85]) { const q = bx(taps, '#c2185b', 0.22, 0.07, 0.05, cos(a) * 0.3, sin(a) * 0.3, 0); q.rotation.z = a; }
  const done = loose(grp(G)); done.rotation.y = 0.55; rod(done, '#1fbf4f', [-0.22, 0.02, 0], [-0.05, -0.17, 0], 0.085); rod(done, '#1fbf4f', [-0.05, -0.17, 0], [0.27, 0.23, 0], 0.085); ball(done, '#1fbf4f', 0.085, -0.05, -0.17, 0);
  const P = grp(G, -0.3, 2.3, 0.05), B = grp(P, 0, -1.22, 0);
  // the middle of the sloth is a furry hoop, and in the hoop a sand timer that swings right over
  add(B, new THREE.TorusGeometry(0.67, 0.085, 10, 40), SL); ball(B, SLD, 0.16, 0, -0.7, 0, 1.6, 0.8, 1.2); ball(B, SLD, 0.16, 0, 0.69, 0, 1.6, 0.75, 1.2);
  const T = grp(B); T.scale.setScalar(0.9);
  for (const s of [-1, 1]) add(T, new THREE.CylinderGeometry(0.4, 0.4, 0.08, 20), CAP, 0, s * 0.45, 0);
  for (const x of [-0.31, 0.31]) rod(T, CAP, [x * 1.18, -0.45, 0], [x * 1.18, 0.45, 0], 0.035);
  for (const x of [-1, 1]) { rod(B, CAP, [x * 0.33, 0, 0], [x * 0.6, 0, 0], 0.045); ball(B, CAP, 0.07, x * 0.59, 0, 0); }
  const glassMat = new THREE.MeshBasicMaterial({ color: '#8fd8ff', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
  for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.42, 20, 1, true), glassMat); c.position.y = s * 0.21; if (s > 0) c.rotation.x = PI; T.add(c); add(T, new THREE.TorusGeometry(0.35, 0.03, 6, 24), '#f4fbff', 0, s * 0.41, 0).rotation.x = PI / 2; for (const x of [-1, 1]) rod(T, '#f4fbff', [x * 0.35, s * 0.42, 0], [0, 0, 0], 0.03); }
  // sand: a cone for the upper bulb (tip at the neck) and one for the lower (standing on the floor cap), for both ways up
  const cone = (flip) => { const o = add(T, new THREE.ConeGeometry(0.3, 0.36, 20), SAND); o.userData.flip = flip; if (flip) o.rotation.x = PI; return o; };
  const inA = cone(true), inB = cone(false), stream = rod(T, SAND, [0, -0.4, 0], [0, 0, 0], 0.028);
  const hold = armTo(G, 1.0), press = armTo(G, 1.5), legs = [-1, 1].map(() => armTo(G, 0.6));
  const h = slothHead(B); h.H.position.set(0.02, 0.85, 0.2); h.H.rotation.y = -1.15; h.H.scale.setScalar(1.05);
  return { G, tick(u) {
    // three clicks, each swings the timer over to full; then the sand runs right out, and only then the arm comes down
    const clicks = [0.06, 0.2, 0.34], hit = clicks.map((t) => t + 0.045);
    let ang = 0, top = 0, fl = 0; // top: how much sand is up
    const run = 0.1; // share of the timer that runs out per 0.1 of the loop between clicks
    if (u < hit[0]) top = 0; else if (u < hit[1]) top = 1 - 0.6 * S(hit[0] + 0.07, hit[1], u); else if (u < hit[2]) top = 1 - 0.6 * S(hit[1] + 0.07, hit[2], u); else top = 1 - S(hit[2] + 0.08, 0.68, u);
    // while it swings, the sand in it ends up all at the top; the glass looks the same half a turn round, so it then reads as upright
    let flipping = 0, k = 0, before = 0;
    hit.forEach((h0, i) => { if (u >= h0 && u < h0 + 0.07) { flipping = 1; k = S(h0, h0 + 0.07, u); before = i ? 0.4 : 0; } });
    let upper, lower;
    if (flipping) { ang = PI * k; upper = mix(before, 0, k); lower = mix(1 - before, 1, k); } else { upper = top; lower = 1 - top; }
    T.rotation.z = ang;
    const s1 = max(0.001, Math.cbrt(upper)), s2 = max(0.001, lower);
    inA.scale.setScalar(s1); inA.position.y = 0.02 + 0.18 * s1;
    inB.scale.set(0.45 + 0.55 * Math.cbrt(s2), max(0.001, Math.cbrt(s2)), 0.45 + 0.55 * Math.cbrt(s2)); inB.position.y = -0.41 + 0.18 * inB.scale.y;
    if (lower < 0.01) inB.scale.setScalar(0.001);
    const pouring = !flipping && upper > 0.01 && upper < 0.999 ? S(0, 0.08, upper) : 0; stream.scale.set(max(0.001, pouring), pouring > 0 ? 1 : 0.001, max(0.001, pouring)); stream.position.y = -0.2;
    hit.forEach((h0) => { fl += hump(h0 - 0.012, h0 + 0.05, u); });
    const wake = win(0.66, 0.7, 0.92, 0.97, u), wind = win(0.68, 0.72, 0.74, 0.77, u), down = win(0.745, 0.79, 0.86, 0.93, u), br = sin(u * TAU * 5);
    P.rotation.z = 0.08 * fl * sin(u * TAU * 30) + 0.02 * sin(u * TAU * 3) + 0.05 * down;
    hold.set(world(B, [-0.34, 0.5, 0.05]), [-0.85, 2.34, 0.14], [-1, 0, 0.3]);
    const rest = [0.1, 2.34, 0.14], high = [0.95, 1.95, 0.3], hitp = [0.82, 0.74, 0.12];
    let tip = mix3(rest, high, S(0.68, 0.735, u)); tip = mix3(tip, hitp, S(0.755, 0.79, u)); tip = mix3(tip, rest, S(0.87, 0.96, u));
    press.set(world(B, [0.38, 0.47, 0.08]), tip, [1, 0.4, 0.3]); press.c.rotation.z = -2.6 * down - 0.6 * wind; press.c.scale.setScalar(1.15 + 0.4 * win(0.69, 0.75, 0.87, 0.95, u));
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.set(world(B, [s * 0.25, -0.66, 0.08]), world(B, [s * 0.45, -0.86 + 0.04 * sin(u * TAU * 3 + i), 0.28]), [s, 0, 0.5]); l.c.rotation.z = PI; });
    h.H.rotation.z = 0.15 * fl - 0.15 * wind - 0.25 * down + 0.02 * br; h.H.position.y = 0.85 + 0.012 * br;
    const o = 0.3 * (1 - wake) + wake * (1 + 0.45 * hump(0.67, 0.76, u)) + 0.5 * min(1, fl); h.look(0, min(1.4, o) * blink(u, 0.52)); h.look(1, min(1.4, o) * blink(u, 0.52)); h.mouth.scale.y = 0.25 + 0.8 * down + 0.6 * min(1, fl);
    btn.position.y = 0.55 - 0.11 * down; blend(btn.material, '#e0453f', '#6cf06a', down);
    // the pointer: in, jab, lift, three times over
    let cx = 1.6, cy = 0.75, cs = 0.001, tap = 0;
    clicks.forEach((t) => { if (u >= t - 0.03 && u < t + 0.11) { const app = S(t - 0.03, t + 0.01, u), jab = S(t + 0.015, t + 0.043, u), gone = S(t + 0.06, t + 0.11, u); cx = 0.9 + 0.45 * (1 - jab) + 0.35 * gone; cy = 0.78 + 0.55 * (1 - jab) + 0.4 * gone; cs = max(0.001, app * (1 - gone)); tap = hump(t + 0.036, t + 0.085, u); } });
    cur.position.set(cx, cy, 0.5); cur.scale.setScalar(cs); taps.scale.setScalar(max(0.001, tap * 1.25));
    const tk = win(0.79, 0.825, 0.9, 0.95, u); done.position.set(0.9, 1.35 + 0.12 * S(0.79, 0.87, u), 0.4); done.scale.setScalar(max(0.001, tk * (1 + 0.3 * hump(0.81, 0.88, u))));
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
  const G = new THREE.Group(), GREEN = '#6fd83f', DARK = '#2f9a4a', ORANGE = '#ff8b3d', ROD = '#d9deef';
  const R = grp(G); R.rotation.y = -0.35;
  bx(R, '#4a4f6e', 2.9, 0.1, 1.2, 0.1, 0.05, 0);
  const X0 = -0.55, L = [0.64, 0.26, 0.22], C = 0.43, LY = 0.62, BY = 0.55;
  const skin = m(GREEN).clone(), dark = m(DARK).clone(), gold = m('#ffe23a').clone();
  // tiles: four to each face of the box; in the lizard they lie as scales round its middle. the +x face is the mouth, its tiles swing out as flaps
  const tiles = [], FACES = [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]];
  for (const [ax, sg] of FACES) for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const q = grp(R), i = tiles.length, body = bx(q, GREEN, 0.39, 0.39, 0.07, 0, 0, 0), stud = bx(q, DARK, 0.15, 0.15, 0.09, 0, 0, 0); body.material = i % 5 === 2 ? gold : skin; stud.material = dark;
    const o = [0, 1, 2].filter((k) => k !== ax), boxP = [0, 0, 0]; boxP[ax] = sg * C; boxP[o[0]] = a * C / 2; boxP[o[1]] = b * C / 2;
    const n = [0, 0, 0]; n[ax] = sg; const boxQ = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), V(...n));
    const dir = V(...boxP).normalize(), lp = V(dir.x * L[0], dir.y * L[1], dir.z * L[2]), ln = V(dir.x / L[0], dir.y / L[1], dir.z / L[2]).normalize();
    const lizQ = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), ln);
    if (ax === 0 && sg > 0) { const [ey, ez] = a > 0 ? (b > 0 ? [1, 0] : [0, -1]) : (b > 0 ? [0, 1] : [-1, 0]); boxP[0] = C + 0.13; boxP[1] = ey * (C + 0.13); boxP[2] = ez * (C + 0.13); boxQ.setFromUnitVectors(V(0, 0, 1), V(0.7, -ey * 0.7, -ez * 0.7).normalize()); }
    q.userData.detached = true; tiles.push({ q, lp, lizQ, boxP: V(...boxP), boxQ, fly: V(boxP[0] * 1.3, max(-0.1, boxP[1] * 1.2 + 0.2), boxP[2] * 1.9), i });
  }
  // the bare frame: twelve rods that are the box's edges, or the lizard's ribs
  const ends = []; for (const y of [-1, 1]) for (const z of [-1, 1]) ends.push([[-1, y, z], [1, y, z]]); for (const x of [-1, 1]) for (const z of [-1, 1]) ends.push([[x, -1, z], [x, 1, z]]); for (const x of [-1, 1]) for (const y of [-1, 1]) ends.push([[x, y, -1], [x, y, 1]]);
  const frame = ends.map((e) => ({ e, o: bone(R, ROD, 0.032) })); const joints = [...Array(8)].map(() => ball(R, ROD, 0.055, 0, 0, 0));
  const spine = bone(R, ROD, 0.05), neck = bone(R, ROD, 0.055);
  const H = grp(R); const hm = ball(H, GREEN, 0.23, 0, 0, 0, 1.25, 0.92, 0.85); hm.material = skin; const casque = add(H, new THREE.ConeGeometry(0.16, 0.34, 4), DARK, -0.08, 0.22, 0); casque.material = dark; casque.rotation.z = 0.5;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.05, s * 0.19); ball(e, '#ffe23a', 0.135, 0, 0, 0); const pupil = grp(e); ball(pupil, INK, 0.055, 0, 0, s * 0.115); return { e, pupil, s }; });
  const tail = [...Array(22)].map((_, i) => { const q = ball(R, GREEN, 0.12 * (1 - i / 34), 0, 0, 0); q.material = skin; return q; });
  const legs = [[0.34, 1], [0.34, -1], [-0.34, 1], [-0.34, -1]].map(([x, s]) => ({ x, s, l: limb(R, ROD, 0.055, 0.6) }));
  const cube = loose(grp(R)); bx(cube, ORANGE, 0.66, 0.66, 0.66, 0, 0, 0); bx(cube, '#ffd0a0', 0.68, 0.14, 0.68, 0, 0, 0);
  const orb = loose(grp(R)); ball(orb, '#e04fa8', 0.42, 0, 0, 0); ball(orb, '#ffd0ee', 0.12, 0.08, 0.2, 0.34);
  return { G, tick(u) {
    // folds into a box mould (.07-.2), a box slides in and fits (.22-.34) and goes out again; the mould waits; a ball hits it (.6); tiles burst off and click home
    const box = kf(u, [[0, 0], [0.09, 0], [0.12, -0.05], [0.2, 1.05], [0.22, 1], [0.635, 1], [0.69, 0], [1, 0]]), k = max(0, min(1, box));
    const boom = S(0.635, 0.69, u) * (1 - S(0.73, 0.82, u)), home = S(0.73, 0.82, u);
    const snug = win(0.33, 0.35, 0.4, 0.44, u);
    blend(skin, GREEN, '#ffe23a', snug); blend(dark, DARK, '#c2a01c', snug);
    const br = sin(u * TAU * 6), y = mix(LY + 0.012 * br, BY, k), hit = hump(0.6, 0.66, u);
    const O = V(X0 - 0.08 * hit, y, 0);
    tiles.forEach((t) => { const lag = (t.i % 6) * 0.006, f = max(0, min(1, box >= 1 ? 1 : u < 0.5 ? S(0.09 + lag * 2, 0.17 + lag * 2, u) : k));
      const pos = t.lp.clone().lerp(t.boxP, u < 0.635 ? f : 0); const qq = t.lizQ.clone().slerp(t.boxQ, u < 0.635 ? f : 0);
      if (u >= 0.635) { const out = S(0.635 + lag, 0.675 + lag, u), back = S(0.73 + lag * 3, 0.8 + lag * 3, u); pos.copy(t.boxP).lerp(t.fly, out).lerp(t.lp, back); pos.y += 0.25 * sin(PI * back); qq.copy(t.boxQ).slerp(t.lizQ, back); qq.multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 1, 0).normalize(), TAU * S(0.635 + lag, 0.73, u) * (t.i % 2 ? 1 : -1))); }
      t.q.scale.setScalar(mix(0.74, 1, u < 0.635 ? k : 1 - S(0.73, 0.82, u))); t.q.position.copy(pos).add(O); if (t.q.position.y < 0.14) t.q.position.y = 0.14; t.q.quaternion.copy(qq); });
    const cage = (v) => { const liz = [v[0] * 0.42, v[1] * 0.14, v[2] * 0.12], sq = [v[0] * C, v[1] * C, v[2] * C], f = mix3(liz, sq, k); return [O.x + f[0], O.y + f[1], O.z + f[2]]; };
    frame.forEach(({ e, o }) => o.set(cage(e[0]), cage(e[1]))); joints.forEach((j, i) => j.position.set(...cage([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1])));
    spine.set([O.x - mix(0.55, C, k), O.y, 0], [O.x + mix(0.42, -C, k), O.y + mix(0, C, k), 0]);
    const hx = O.x + mix(0.86, 0.12, k), hy = O.y + mix(0.14, C + 0.3, k) - 0.05 * hit;
    H.scale.setScalar(mix(1.35, 1.1, k)); H.position.set(hx, hy, 0); H.rotation.z = -0.25 * k * (1 - boom) - 0.15 * snug + 0.25 * boom;
    neck.set([O.x + mix(0.42, 0.0, k), O.y + mix(0.0, C, k), 0], [hx - 0.06, hy - 0.06, 0]);
    const stare = win(0.45, 0.5, 0.6, 0.62, u);
    eyes.forEach(({ e, pupil, s }, i) => { pupil.rotation.y = s * (0.9 * win(0.02, 0.06, 0.3, 0.36, u) + 0.9 * stare) + 0.5 * sin(u * TAU * 3 + i * 2.5) * (1 - stare); e.scale.setScalar(blink(u, 0.42, 0.93) * (1 + 0.6 * boom) * (1 - 0.35 * snug)); });
    tail.forEach((q, i) => { const f = i / 21, an = 1.6 + f * 6.6, r = mix(0.42, 0.3, k) * (1 - f * 0.7), bx0 = O.x - mix(0.55, C, k); q.position.set(bx0 - 0.06 + cos(an) * r, O.y - mix(0.2, 0.27, k) + sin(an) * r + 0.012 * br * f, 0); if (q.position.y < 0.14) q.position.y = 0.14; });
    legs.forEach(({ x, s, l }) => { const hip = [O.x + x * mix(1, 1.05, k), O.y - mix(0.14, C, k), s * mix(0.12, C, k)]; l.set(hip, [X0 + x * 1.35, 0.15, s * 0.5], [x > 0 ? 1 : -1, 0.3, s]); });
    const cx = kf(u, [[0, 1.25], [0.22, 1.25], [0.33, X0], [0.42, X0], [0.5, 1.25], [1, 1.25]]);
    const cs = max(0.001, kf(u, [[0, 0.001], [0.01, 0.001], [0.07, 1], [0.48, 1], [0.55, 0.001], [1, 0.001]]));
    cube.position.set(cx, mix(0.1 + 0.33 * cs, BY, S(0.6, 1.0, (1.25 - cx) / (1.25 - X0))), 0); cube.scale.setScalar(cs);
    const ox = kf(u, [[0, 1.3], [0.53, 1.3], [0.635, X0 + C + 0.5], [0.7, 1.05], [0.76, 1.15], [0.9, 1.35], [1, 1.3]]);
    const os = max(0.001, kf(u, [[0, 0.001], [0.5, 0.001], [0.56, 1], [0.86, 1], [0.93, 0.001], [1, 0.001]]));
    orb.position.set(ox, 0.1 + 0.42 * os + 0.3 * hump(0.64, 0.76, u), 0); orb.scale.setScalar(os); orb.rotation.z = -(ox - 1.3) / 0.42;
  } };
}

// ---- pack rat: stuffs three boxes into its sack, until the sack bursts and it all starts again
function rat() {
  const G = new THREE.Group(), a = '#a9a4b8', p = '#f29cb0', NET = '#ffe0a0', NET2 = '#e8a93a', X0 = 0.2; G.position.x = 0.05;
  scenery(bx(G, '#3a3d52', 3.5, 0.08, 1.4, -0.05, 0.04, 0));
  // the front of a rat
  const H = grp(G); ball(H, a, 0.27, 0, 0, 0, 1.1, 1, 1); add(H, new THREE.ConeGeometry(0.18, 0.36, 10), a, 0.34, -0.02, 0).rotation.z = -PI / 2; ball(H, p, 0.08, 0.53, -0.02, 0);
  const jaw = grp(H, 0.12, -0.13, 0); ball(jaw, '#e9e3ee', 0.11, 0.16, -0.02, 0, 1.7, 0.55, 1.1); ball(jaw, '#7a2a4a', 0.09, 0.14, 0.03, 0, 1.6, 0.4, 0.9);
  const eyes = [], ears = []; for (const s of [-1, 1]) { const e = grp(H, -0.08, 0.2, s * 0.2); ball(e, a, 0.2, 0, 0.09, 0, 0.45, 1, 1); ball(e, p, 0.13, 0.068, 0.09, 0, 0.4, 1, 1); ears.push(e); eyes.push(eye(H, 0.15, 0.08, s * 0.2, 0.09)); for (const y of [-0.02, -0.11]) rod(H, PALE, [0.3, -0.04, s * 0.05], [0.42, y, s * 0.4], 0.012); }
  const collar = add(G, new THREE.TorusGeometry(0.2, 0.06, 8, 20), a); collar.rotation.y = PI / 2;
  // the rest of it is a string net with a drawstring for a tail
  const M = 10, N = 10, RT = [3, 5, 7];
  const mer = [...Array(M)].map(() => [...Array(N)].map(() => bone(G, NET, 0.022)));
  const hoops = RT.map(() => [...Array(M)].map(() => bone(G, NET2, 0.02)));
  const knot = ball(G, p, 0.11, 0, 0, 0), tail = [...Array(14)].map(() => bone(G, p, 0.05)), joint = [...Array(15)].map(() => ball(G, p, 0.05, 0, 0, 0)), bead = add(G, new THREE.TorusGeometry(0.13, 0.05, 8, 20), p);
  const front = [-1, 1].map((s) => ({ s, l: limb(G, p, 0.07, 0.4) })), hind = [-1, 1].map((s) => ({ s, l: limb(G, p, 0.07, 0.38) }));
  const cols = ['#e0453f', '#3fb6e0', '#6cc06a', '#ffd23a', '#c06be0'];
  const loot = cols.map((c) => { const j = loose(grp(G)); bx(j, c, 0.32, 0.32, 0.32, 0, 0, 0); bx(j, '#fff4d8', 0.33, 0.07, 0.33, 0, 0, 0); return j; });
  const HOME = [[1.3, 0.56, -0.05], [1.12, 0.24, 0.24], [1.48, 0.24, 0.2], [1.12, 0.24, -0.32], [1.48, 0.24, -0.32]];
  const SLOT = [[0.3, -0.5, 0.15], [-0.32, -0.5, -0.1], [0.36, -0.02, -0.15], [-0.02, 0.34, 0.05], [-0.46, 0.08, 0.15]];
  scenery(rod(G, '#6b6f8c', [-1.65, 0.08, -0.85], [-1.65, 2.1, -0.85], 0.06)); scenery(rod(G, '#6b6f8c', [-1.65, 2.1, -0.85], [-1.65, 2.1, 0.0], 0.05)); scenery(rod(G, '#6b6f8c', [-1.65, 2.1, 0.0], [0.0, 2.1, 0.0], 0.05));
  const trolley = bx(G, '#55ffff', 0.22, 0.16, 0.16, -1.4, 2.1, 0), cable = bone(G, '#d9deef', 0.022), hook = loose(grp(G)); add(hook, new THREE.TorusGeometry(0.13, 0.045, 8, 20, PI * 1.45), '#55ffff', 0, 0, 0).rotation.z = PI * 0.95; rod(hook, '#55ffff', [0, 0.12, 0], [0, 0.3, 0], 0.045);
  const rays = [...Array(12)].map(() => loose(bx(G, '#fff6a8', 0.34, 0.07, 0.07, 0, 0, 0)));
  const T = [0.04, 0.12, 0.2, 0.28, 0.36], TUG = [0.53, 0.66], BANG = 0.81;
  const seq = (n, v) => { const i = min(v.length - 2, floor(n)); return mix(v[i], v[i + 1], n - i); };
  return { G, tick(u) {
    // swallows five boxes (.04-.43), so big its feet leave the floor; the hook tugs two, the drawstring holds them; it bursts (.81)
    const gone = S(BANG, BANG + 0.045, u);
    let n = 0, gulp = 0, open = 0; T.forEach((t) => { n += S(t + 0.035, t + 0.065, u); gulp += hump(t + 0.035, t + 0.085, u); open += win(t - 0.012, t + 0.008, t + 0.028, t + 0.044, u); });
    n = min(5, max(0, n * (1 - gone)));
    const lift = (i) => { const t = TUG[i]; return win(t - 0.01, t + 0.025, t + 0.045, t + 0.06, u); }, pull = lift(0) + lift(1), taut = win(0.5, 0.54, 0.77, BANG, u);
    const strain = win(0.72, 0.77, BANG - 0.005, BANG + 0.01, u), shiver = strain * sin(u * TAU * 45), splay = hump(BANG, BANG + 0.09, u);
    const A = seq(n, [0.34, 0.5, 0.62, 0.72, 0.82, 0.92]) + 0.05 * gulp, B = (seq(n, [0.21, 0.33, 0.45, 0.56, 0.66, 0.76]) + 0.05 * gulp + 0.015 * sin(u * TAU * 6)) * (1 + 0.07 * strain + 0.04 * shiver);
    const cy = max(0.45, B + 0.1) + 0.012 * sin(u * TAU * 7);
    const centre = [X0 - A, cy, 0];
    // where box i sits inside
    const slot = (i) => { const q = SLOT[i]; return [centre[0] + q[0] * max(A, 0.6), max(0.27, cy + q[1] * max(B, 0.35)), q[2] * B / 0.76]; };
    const hooked = [3, 4], tugAt = hooked.map((i) => slot(i));
    const at = (t, ph) => { const th = PI * t, bulge = 1 + 0.55 * splay; let r = (B * Math.pow(max(0, sin(th)), 0.75) + 0.19 * (1 - t) + 0.04 * t) * bulge; const q = [X0 - A * (1 - cos(th)), cy + r * cos(ph), r * sin(ph)];
      hooked.forEach((i, k) => { const w = lift(k); if (w > 0) { const c = tugAt[k], d = Math.hypot(q[0] - c[0], q[2] - c[2]); if (q[1] > cy) q[1] += 0.45 * w * max(0, 1 - d / 0.65); } });
      q[1] = max(0.1, q[1]); return q; };
    const P = [...Array(M)].map((_, j) => [...Array(N + 1)].map((_, i) => at(i / N, j / M * TAU + 0.3)));
    mer.forEach((segs, j) => segs.forEach((o, i) => o.set(P[j][i], P[j][i + 1])));
    hoops.forEach((segs, h) => segs.forEach((o, j) => o.set(P[j][RT[h]], P[(j + 1) % M][RT[h]])));
    const end = at(1, 0); knot.position.set(...end);
    // the tail: curls lazily; when the hook pulls, it snaps straight and hauls the other way
    const TL = [...Array(15)].map((_, i) => { const f = i / 14, curl = [end[0] - 0.42 * sin(f * 2.6), end[1] + 0.5 * f * f + 0.08 * sin(u * TAU * 4 - f * 4) * f, 0.3 * f], hard = [end[0] - 0.4 * f, end[1] + 0.62 * f + 0.012 * sin(u * TAU * 40) * sin(PI * f), 0.15 * f], q = mix3(curl, hard, taut); q[1] = max(0.13, q[1]); return q; });
    TL.forEach((q, i) => { joint[i].position.set(...q); if (i) tail[i - 1].set(TL[i - 1], q); }); bead.position.set(TL[14][0] - 0.1, TL[14][1] + 0.05, TL[14][2]); bead.scale.setScalar(1 + 0.3 * taut);
    // head, collar, legs
    const hx = X0 + 0.24 - 0.08 * pull, hy = cy + 0.06 + 0.05 * gulp - 0.12 * open;
    H.position.set(hx + 0.02 * shiver, hy, 0); H.rotation.z = -0.3 * open + 0.12 * gulp + 0.3 * strain + 0.25 * hump(0.43, 0.52, u) - 0.15 * pull; H.rotation.y = -0.5 * pull; H.scale.setScalar(1 + 0.08 * gulp);
    jaw.rotation.z = -0.95 * min(1, open) - 0.3 * strain;
    collar.position.set(X0 + 0.04, cy, 0);
    eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.47, 0.96) * (1 + 0.45 * pull + 0.4 * strain + 0.3 * splay)); }); ears.forEach((e, i) => { e.rotation.z = 0.05 * sin(u * TAU * 5) + 0.45 * strain - 0.5 * splay; });
    const air = min(1, max(0, (cy - 0.5) / 0.3)), kick = sin(u * TAU * 22) * air;
    front.forEach(({ s, l }) => { const hip = [X0 + 0.08, cy - 0.08, s * 0.2]; l.set(hip, [X0 + 0.24 + 0.14 * kick * s, max(0.13, hip[1] - mix(0.34, 0.1, air)), s * (0.3 + 0.28 * air)], [1, 0, s]); });
    hind.forEach(({ s, l }) => { const hip = at(0.7, s * 1.6); l.set(hip, [hip[0] - 0.02 - 0.16 * kick * s, max(0.13, hip[1] - mix(0.3, 0.1, air)), hip[2] + s * (0.08 + 0.22 * air)], [-1, 0, s]); });
    // boxes: from the pile, in at the mouth, down into the net; blown back to the pile
    const mouth = [hx + 0.48, hy - 0.1, 0], throat = [X0 - 0.12, cy, 0];
    loot.forEach((j, i) => { const t = T[i]; let pos = HOME[i], sc = 1, rz = 0;
      // the top box drops into the gap under it once that is taken
      if (u >= t && u < t + 0.022) { pos = mix3(HOME[i], mouth, S(t, t + 0.022, u)); pos[1] += 0.2 * sin(PI * S(t, t + 0.022, u)); }
      else if (u >= t + 0.022 && u < t + 0.04) { const f = S(t + 0.022, t + 0.04, u); pos = mix3(mouth, throat, f); sc = 1 - 0.45 * sin(PI * f * 0.5); }
      else if (u >= t + 0.04 && u < BANG) { const f = S(t + 0.04, t + 0.075, u); pos = mix3(throat, slot(i), f); sc = mix(0.55, 1, f); rz = 0.12 * sin(i * 2.3) * f; const k = hooked.indexOf(i); if (k >= 0) { pos = [pos[0], pos[1] + 0.5 * lift(k), pos[2]]; rz += 0.3 * lift(k); } pos = [pos[0] + 0.015 * shiver, pos[1], pos[2]]; }
      else if (u >= BANG) { const f = S(BANG, BANG + 0.12, u), from = slot(i); const A2 = 0.92, c = [X0 - A2, 0.86, 0]; const s0 = [c[0] + SLOT[i][0] * A2, c[1] + SLOT[i][1] * 0.76, SLOT[i][2]]; pos = mix3(s0, HOME[i], f); pos[1] += (1.0 + 0.12 * (i % 3)) * sin(PI * f); rz = TAU * f * (i % 2 ? 1 : -1); }
      j.position.set(...pos); j.scale.setScalar(sc); j.rotation.z = rz; });
    // the hook: down through the mesh onto a box, up with it, the box is pulled back out of its grip
    const c0 = slot(3), c1 = slot(4);
    const hx2 = kf(u, [[0, -1.35], [0.45, -1.35], [0.51, c0[0]], [0.6, c0[0]], [0.64, c1[0]], [0.72, c1[0]], [0.78, -1.35], [1, -1.35]]);
    const down = win(0.49, 0.525, 0.53, 0.531, u) + win(0.62, 0.655, 0.66, 0.661, u), tug = win(0.53, 0.555, 0.575, 0.6, u) + win(0.66, 0.685, 0.705, 0.73, u);
    const tgt = u < 0.6 ? c0 : c1, on = min(1, down + tug);
    const hy2 = mix(1.82, tgt[1] + 0.2 + 0.5 * pull, on) + 0.14 * (hump(0.575, 0.62, u) + hump(0.705, 0.75, u));
    hook.position.set(hx2, hy2, mix(0, tgt[2], on)); trolley.position.x = hx2; cable.set([hx2, 2.06, 0], [hx2, hy2 + 0.28, mix(0, tgt[2], on)]);
    rays.forEach((q, i) => { const f = min(1, max(0, (u - BANG) / 0.085)), an = i / 12 * TAU; q.position.set(X0 - 0.9 + cos(an) * (0.3 + 0.95 * f), max(0.15, 0.85 + sin(an) * (0.2 + 0.85 * f)), 0.6); q.rotation.z = an; q.scale.setScalar(max(0.001, sin(PI * f) * 1.2)); });
  } };
}

// ---- Lazarus fern: rides to the furnace as a dead brown ball, bursts into life, walks back, dries out again
function fern() {
  const G = new THREE.Group();
  scenery(bx(G, '#3a3d52', 3.0, 0.08, 0.9, -0.05, 0.04, 0)); const marks = [...Array(9)].map(() => bx(G, '#8b8fa3', 0.06, 0.09, 0.9, 0, 0.05, 0));
  bx(G, '#4a2a26', 0.3, 1.15, 0.95, -1.62, 0.575, 0); bx(G, '#ff9a2e', 0.06, 0.66, 0.66, -1.46, 0.47, 0);
  const flames = [-1, 0, 1].map((k) => add(G, new THREE.ConeGeometry(0.12, 0.42, 8), '#ffd23a', -1.4, 0.47, k * 0.21));
  rod(G, '#8b8fa3', [1.55, 0.05, 0], [1.55, 1.5, 0], 0.08); ball(G, '#8b8fa3', 0.14, 1.55, 0.1, 0, 1.6, 0.6, 1.6); const ring = add(G, new THREE.TorusGeometry(0.17, 0.055, 8, 22), '#ffd23a', 1.55, 1.66, 0);
  const green = m('#4fd45a').clone();
  const pot = grp(G, 0, 0.28, 0);
  add(pot, new THREE.CylinderGeometry(0.34, 0.24, 0.42, 14), '#e0704a', 0, 0, 0); add(pot, new THREE.CylinderGeometry(0.39, 0.39, 0.1, 14), '#f49b6a', 0, 0.22, 0); ball(pot, '#4a2f1c', 0.3, 0, 0.26, 0, 1, 0.4, 1);
  // five fronds that are coiled cords, each ending in a hook
  const cords = [...Array(5)].map((_, a) => { const mesh = new THREE.Mesh(new THREE.BufferGeometry(), green); G.add(mesh); const hook = grp(G); add(hook, new THREE.TorusGeometry(0.13, 0.042, 8, 20, PI * 1.5), '#4fd45a', 0.13, 0, 0).material = green; const tipBall = ball(hook, '#4fd45a', 0.055, 0, 0, 0); tipBall.material = green; loose(mesh); loose(hook); return { mesh, hook, a }; });
  const tugs = [...Array(3)].map(() => loose(bx(G, '#fff6a8', 0.26, 0.05, 0.05, 0, 0, 0)));
  return { G, tick(u) {
    // rides to the fire curled and brown; one cord shoots out, hooks the ring, turns green, reels the pot back; lets go, dries, rides again
    const x = kf(u, [[0, 0.75], [0.04, 0.75], [0.42, -0.86], [0.5, -0.92], [0.55, -0.82], [0.78, 0.75], [1, 0.75]]);
    const shot = kf(u, [[0, 0], [0.38, 0], [0.42, -0.06], [0.49, 1], [0.8, 1], [0.88, 0], [1, 0]]), s = max(0, min(1, shot)), held = win(0.485, 0.54, 0.8, 0.9, u);
    const brace = hump(0.36, 0.47, u), heat = S(0.2, 0.4, u) * (1 - S(0.55, 0.62, u));
    blend(green, '#a8743c', '#4fd45a', held);
    const marksAt = frac(u * 6); marks.forEach((q, i) => { const k = frac((i - marksAt) / 9); q.position.x = -1.4 + 2.75 * k; q.scale.x = max(0.001, min(1, min(k, 1 - k) * 14)); });
    const flare = 1 + 0.3 * sin(u * TAU * 17) + 0.9 * hump(0.3, 0.55, u); flames.forEach((f, i) => { f.scale.set(1, max(0.3, flare * (i === 1 ? 1.2 : 0.8) + 0.2 * sin(u * TAU * 23 + i * 2)), 1); f.position.y = 0.2 + 0.21 * f.scale.y; });
    pot.position.set(x, 0.29 + 0.05 * hump(0.55, 0.62, u) + 0.008 * sin(u * TAU * 12) + 0.06 * hump(0.76, 0.84, u), 0); pot.rotation.z = 0.12 * brace - 0.16 * win(0.48, 0.55, 0.72, 0.79, u) + 0.03 * sin(u * TAU * 9) + 0.12 * heat * sin(u * TAU * 25) * (1 - held);
    ring.scale.setScalar(1 + 0.25 * hump(0.485, 0.54, u));
    cords.forEach(({ mesh, hook, a }) => {
      const main = a === 0, an = main ? 0.2 : [2.1, 3.3, 4.4, 5.4][a - 1], dx = cos(an), dz = sin(an), wave = 0.06 * sin(u * TAU * 5 + a * 2);
      const root = world(pot, [dx * 0.14, 0.3, dz * 0.14]);
      const limp = 1 - held, reach = main ? 1 : 0;
      // curled: droops over the rim. open: arches up and out
      const e0 = [x + dx * (0.55 - 0.18 * heat * limp) + wave * dx, 0.72 + 0.42 * held + (main ? 0.35 : 0) - 0.2 * heat * limp + wave, dz * 0.55];
      const tgt = [1.55 - 0.13, 1.66, 0], end = main ? mix3(e0, tgt, s) : e0;
      if (main) end[1] += 0.35 * sin(PI * s);
      const mid = [(root[0] + end[0]) / 2, max(root[1], end[1]) + 0.3 - 0.3 * reach * s, (root[2] + end[2]) / 2];
      const A = V(...root), M = V(...mid), B = V(...end), turns = main ? 9 : 6, rad = 0.085 * (main ? 1 - 0.35 * s : 1);
      const pts = [...Array(91)].map((_, i) => { const f = i / 90, q = A.clone().multiplyScalar((1 - f) ** 2).addScaledVector(M, 2 * f * (1 - f)).addScaledVector(B, f * f);
        const tan = M.clone().sub(A).multiplyScalar(2 * (1 - f)).addScaledVector(B.clone().sub(M), 2 * f).normalize(), n1 = V(0, 0, 1).addScaledVector(tan, -tan.z).normalize(), n2 = tan.clone().cross(n1), r = rad * min(1, min(f, 1 - f) * 9), ph = f * turns * TAU;
        return q.addScaledVector(n1, cos(ph) * r).addScaledVector(n2, sin(ph) * r); });
      mesh.geometry.dispose(); mesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.028, 5);
      const tan = B.clone().sub(M).normalize(); hook.position.copy(B); hook.quaternion.setFromUnitVectors(V(1, 0, 0), tan); hook.scale.setScalar(main ? 1.25 : 0.9);
    });
    tugs.forEach((q, i) => { const k = win(0.56, 0.6, 0.72, 0.76, u), f = frac(u * 14 + i / 3); q.position.set(x - 0.45 - 0.3 * f, 0.25 + 0.18 * i, 0.4); q.scale.setScalar(max(0.001, k * sin(PI * f))); });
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
  const G = new THREE.Group(), a = '#c9785c', d = '#8e4a3c', l = '#efb59a', IVORY = '#fff8e0'; G.position.x = -0.22;
  scenery(bx(G, '#59648c', 3.9, 0.08, 1.4, 0.2, 0.04, 0)); scenery(bx(G, '#8b8fa3', 0.14, 0.34, 1.3, 2.22, 0.21, 0));
  const crate = ['#ffcf3a', '#3fb6e0', '#6cc06a'].map((c) => { const j = loose(grp(G)); bx(j, c, 0.32, 0.32, 0.32, 0, 0, 0); bx(j, '#fff4d8', 0.33, 0.065, 0.33, 0, 0, 0); const h = 0.16; for (const p of [-h, h]) for (const q of [-h, h]) { bx(j, INK, 0.33, 0.026, 0.026, 0, p, q); bx(j, INK, 0.026, 0.33, 0.026, p, 0, q); bx(j, INK, 0.026, 0.026, 0.33, p, q, 0); } return j; });
  // hind end planted; the middle is three sleeves, one inside the next
  const rear = grp(G, -1.3, 0.55, 0), mid = grp(G, -1.3, 0.55, 0), front = grp(G, -1.3, 0.55, 0);
  const sleeve = (g, r, c) => { const o = add(g, new THREE.CylinderGeometry(r, r, 0.8, 20), c); o.rotation.z = PI / 2; add(g, new THREE.TorusGeometry(r, 0.045, 8, 24), l, 0.4, 0, 0).rotation.y = PI / 2; add(g, new THREE.TorusGeometry(r, 0.03, 8, 24), d, -0.4, 0, 0).rotation.y = PI / 2; };
  sleeve(rear, 0.42, d); sleeve(mid, 0.34, a); sleeve(front, 0.26, d); ball(rear, d, 0.41, -0.3, 0, 0, 0.7, 1, 1);
  const fan = [-1, 1].map((s) => ball(G, d, 0.17, -1.72, 0.17, s * 0.25, 1.6, 0.4, 0.85));
  for (const s of [-1, 1]) ball(rear, d, 0.16, -0.05, -0.42, s * 0.3, 1.7, 0.6, 0.9);
  const H = grp(G); ball(H, a, 0.36, 0, 0, 0); const snout = grp(H, 0.25, -0.09, 0); for (const s of [-1, 1]) { ball(snout, l, 0.17, 0.03, 0, s * 0.13); for (const [y, z] of [[0.04, 0.24], [-0.04, 0.26]]) rod(snout, PALE, [0.08, y, s * z * 0.8], [0.2, y - 0.03, s * (z + 0.1)], 0.014); }
  ball(snout, INK, 0.065, 0.17, 0.11, 0, 0.8, 0.7, 1.4);
  const eyes = [-1, 1].map((s) => eye(H, 0.21, 0.17, s * 0.24, 0.09));
  // the tusks are one wide bar along the floor
  const tusks = [-1, 1].map((s) => bone(G, IVORY, 0.085, 0.06)), bar = grp(G); const bm = add(bar, new THREE.CylinderGeometry(0.1, 0.1, 1.15, 14), IVORY); bm.rotation.x = PI / 2; for (const s of [-1, 1]) ball(bar, IVORY, 0.1, 0, 0, s * 0.575);
  const spray = [...Array(30)].map(() => loose(ball(G, '#dff2ff', 0.05, 0, 0, 0)));
  return { G, tick(u) {
    // reaches the whole length of the floor (.07-.38), draws back (.46-.6), sneezes them apart (.72-.84)
    const e = kf(u, [[0, 0], [0.04, 0], [0.07, -0.05], [0.38, 1], [0.46, 1], [0.6, 0], [1, 0]]), s = 1.22 * e;
    const strain = win(0.07, 0.12, 0.34, 0.39, u), proud = win(0.6, 0.63, 0.66, 0.69, u), inhale = win(0.66, 0.73, 0.735, 0.76, u), choo = win(0.73, 0.77, 0.82, 0.9, u), br = sin(u * TAU * 5);
    rear.scale.setScalar(1 + 0.015 * br + 0.14 * inhale);
    mid.position.x = -1.3 + 0.12 + max(0, s) * 0.5; front.position.x = -1.3 + 0.24 + s;
    const hx = -1.3 + 0.66 + s - 0.14 * inhale + 0.08 * choo, hy = 0.6 + 0.012 * br + 0.14 * proud + 0.24 * inhale - 0.12 * choo - 0.04 * strain;
    H.position.set(hx, hy, 0); H.rotation.z = -0.1 * strain + 0.3 * proud + 0.55 * inhale - 0.35 * choo;
    const by = 0.19 + 0.2 * inhale * 1.0 + 0.1 * proud, bxp = hx + 0.48 + 0.02 * choo;
    bar.position.set(bxp, by, 0);
    tusks.forEach((t, i) => { const sd = i ? 1 : -1; t.set(world(H, [0.28, -0.14, sd * 0.13]), [bxp, by, sd * 0.3]); });
    fan.forEach((f, i) => { f.rotation.y = (i ? 1 : -1) * (0.5 + 0.2 * strain * sin(u * TAU * 16)); });
    eyes.forEach((q) => { q.scale.setScalar(blink(u, 0.56, 0.95) * (1 - 0.88 * win(0.69, 0.73, 0.8, 0.84, u)) * (1 - 0.4 * strain)); });
    const homes = [0.25, 0.9, 1.55], row = [1.33, 1.66, 1.99], face = bxp + 0.1;
    let prev = null; const pushed = homes.map((h, i) => { const x = i === 0 ? max(h, face + 0.17) : max(h, prev + 0.33); prev = x; return x; });
    const scatter = S(0.755, 0.87, u), up = sin(PI * scatter);
    crate.forEach((j, i) => { const x = u < 0.4 ? min(row[i], pushed[i]) : u < 0.755 ? row[i] : mix(row[i], homes[i], scatter); j.position.set(x, 0.24 + (u > 0.7 ? (0.95 - 0.2 * i) * up : 0) + 0.1 * hump(0.41 + i * 0.012, 0.47 + i * 0.012, u), 0); j.rotation.z = u > 0.7 && i < 2 ? TAU * scatter : 0; });
    const nx = hx + 0.55, ny = hy - 0.05;
    spray.forEach((q, i) => { const k = min(1, max(0, (u - 0.745 - (i % 5) * 0.007) / 0.13)), an = -0.3 + ((i * 7) % 12) * 0.08, r = 0.05 + (1.7 - 0.1 * (i % 5)) * k; q.position.set(nx + cos(an) * r, max(0.12, ny + sin(an) * r), ((i % 3) - 1) * 0.42 * k); q.scale.setScalar(max(0.001, sin(PI * k) * (0.9 + 0.3 * (i % 4)))); });
  } };
}

sketch('newt-bytecode', newt, 1.5, 0.55, 0, 8);
sketch('hound-bytecode', basset, 1.55, 0.75, 0, 9);
sketch('hound-kernel-entry', gate, 1.78, 0.92, 0, 7);
sketch('hound-ring-3', guard, 1.8, 0.95, 0, 10);
sketch('sloth-application', appSloth, 1.55, 1.34, 0, 8);
sketch('sloth-bytecode', nopSloth, 1.35, 1.0, 0, 7);
sketch('chameleon-jit', chameleon, 1.4, 0.78, 0, 9);
sketch('pack-rat-runtime', rat, 1.7, 1.02, 0, 10);
sketch('fern-runtime', fern, 1.45, 0.82, 0, 8);
sketch('lobster-application', lobster, 1.45, 0.55, 0, 7);
sketch('walrus-runtime', walrus, 1.84, 0.62, 0, 8);

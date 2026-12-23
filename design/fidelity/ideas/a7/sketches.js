// Agent 7: pantomime horse, trapdoor spider, woodlouse, octopus (four forms), axolotl, nautilus. Creatures face +x.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const bez = (p, t) => { const q = 1 - t; return [0, 1, 2].map((i) => q * q * q * p[0][i] + 3 * q * q * t * p[1][i] + 3 * q * t * t * p[2][i] + t * t * t * p[3][i]); };
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
/** eyelids: 1 open, dips over about 0.18 s at each time given (u), for a loop of `secs` */
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod whose two ends can be moved every picture */
function link(p, c, r) { return add(p, new THREE.CylinderGeometry(r, r, 1, 8), c); }
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const L = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, L, 1); }
/** n steps of walking: at progress w (0..1) the body has gone `body` steps and the two feet stand or swing; a standing foot never slides */
function walker(w, n) {
  const q = w * (n + 1), feet = [0, 0], lift = [0, 0];
  for (let i = 0; i <= n; i++) { const k = i % 2, from = feet[k], to = min(i + 1, n), t = min(1, max(0, q - i)); feet[k] = from + (to - from) * S(0, 1, t); if (t > 0 && t < 1) lift[k] = sin(Math.PI * t) * min(1, to - from); }
  return { body: q * n / (n + 1), feet, lift };
}
/** a steady tread: the foot's place under its hip after the body has gone `d`; it stands still on the floor for `duty` of each stride */
function tread(d, stride, phase, duty = 0.6) {
  const c = d / stride + phase, f = c - floor(c);
  if (f < duty) return { x: stride * (duty / 2 - f), y: 0 };
  const k = (f - duty) / (1 - duty);
  return { x: stride * duty * (-0.5 + S(0, 1, k)) - stride * (1 - duty) * k * (1 - k) * (1 - 2 * k), y: sin(Math.PI * k) ** 2 };
}
const eye = (p, at, r, look = [1, 0, 0], white = PALE, bar = false) => { const e = grp(p, ...at); ball(e, white, r, 0, 0, 0); ball(e, INK, r * 0.52, look[0] * r * 0.66, look[1] * r * 0.66, look[2] * r * 0.66, bar ? 0.8 : 1, bar ? 0.6 : 1, bar ? 1.35 : 1); return e; };
const DIGITS = ['010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001010010010', '111101111101111'];
/** digit n (1..8) as little blocks on a face that looks along +z */
const digit = (p, n, x, y, z, c = INK, s = 0.05) => { const d = DIGITS[n - 1]; for (let i = 0; i < 15; i++) if (d[i] === '1') bx(p, c, s, s, 0.02, x + (i % 3 - 1) * s, y + (2 - floor(i / 3)) * s, z); };
/** a parcel with its number on the two faces the eye can see */
const crate = (p, n, w = 0.32, c = '#e8b45a') => { const o = grp(p), g = grp(o); g.rotation.y = 0.55; bx(g, c, w, w, w, 0, 0, 0); bx(g, '#8a5a2a', w * 1.04, w * 0.1, w * 1.04, 0, w * 0.45, 0); digit(g, n, 0, -0.01, w / 2 + 0.012, INK, w * 0.16); return o; };

// ---- the octopus: one head for all four (violet, gold eyes with bar pupils, three pale spots on the brow)
const OC = '#a96fd8', OC2 = '#7d4aad', OSP = '#f3ddff', SUCK = '#f2a8c8';
function octoHead(p, r = 0.42, shut = false) {
  const H = grp(p);
  ball(H, OC, r * 1.05, -r * 0.42, r * 0.34, 0, 1.05, 1.08, 0.95);
  ball(H, OC, r * 0.88, r * 0.12, 0, 0);
  for (const [x, y, z, s] of [[0.42, 1.0, 0, 0.17], [0.0, 1.27, 0.22, 0.13], [-0.05, 1.27, -0.26, 0.13]]) ball(H, OSP, r * s, r * x, r * y, r * z);
  for (const k of [-1, 1]) {
    const at = [r * 0.74, r * 0.24, k * r * 0.56];
    if (shut) { // the same bulge as the open eye, closed by a lid a shade darker than the skin, one dark lash curve turned to the eye
      const e = grp(H, at[0] * 1.08, at[1], at[2] * 1.08); ball(e, '#d9bcf5', r * 0.33, 0, 0, 0);
      const n = new THREE.Vector3(1, 0.05, k * 0.45).normalize(), side = new THREE.Vector3(-n.z, 0, n.x).normalize(), R = r * 0.38;
      tube(e, INK, [-1, -0.5, 0, 0.5, 1].map((f) => { const v = n.clone().multiplyScalar(cos(f * 0.95)).addScaledVector(side, sin(f * 0.95)); return [v.x * R, v.y * R + r * (0.11 * f * f - 0.09), v.z * R]; }), r * 0.08); }
    else eye(H, at, r * 0.34, [0.85, -0.1, k * 0.5], '#ffd84a', true);
  }
  return H;
}
const lids = (H, k) => H.children.forEach((c) => { if (c.isGroup) c.scale.y = k; });
/** one arm: a pool of beads laid along a bezier each picture, with pale suckers under it */
function armMaker(p, r0 = 0.13, r1 = 0.045, n = 24) {
  const g = grp(p), beads = [], suck = [];
  for (let i = 0; i < n; i++) { const o = add(g, new THREE.SphereGeometry(L(r0, r1, i / (n - 1)), 12, 9), i % 4 < 2 ? OC : OC2); beads.push(o); if (i % 4 === 1 && i < n - 1) { const q = add(g, new THREE.SphereGeometry(L(r0, r1, i / (n - 1)) * 0.48, 8, 6), SUCK); suck.push([q, i]); } }
  return (pts) => { beads.forEach((o, i) => o.position.set(...bez(pts, i / (n - 1)))); suck.forEach(([o, i]) => { const q = bez(pts, i / (n - 1)), r = L(r0, r1, i / (n - 1)); o.position.set(q[0], q[1] - r * 0.7, q[2] + r * 0.55); }); };
}

// drivers: every arm ends in a different plug
function plug(p, kind, at, dir) {
  const g = grp(p, ...at); g.scale.setScalar(1.3); g.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...dir).normalize());
  const M = '#dfe6ee', D = '#39404e';
  if (kind === 0) { bx(g, D, 0.14, 0.14, 0.24, 0.03, 0, 0); bx(g, M, 0.18, 0.08, 0.18, 0.18, 0, 0); }
  if (kind === 1) { rod(g, D, [0, 0, 0], [0.12, 0, 0], 0.09); rod(g, M, [0.1, 0, 0], [0.32, 0, 0], 0.035); for (const x of [0.18, 0.25]) rod(g, INK, [x, 0, 0], [x + 0.02, 0, 0], 0.04); ball(g, M, 0.045, 0.33, 0, 0); }
  if (kind === 2) { bx(g, '#3f7fe0', 0.1, 0.16, 0.34, 0.03, 0, 0); for (let i = -2; i <= 2; i++) rod(g, '#ffd84a', [0.08, 0.035 * (i % 2), i * 0.055], [0.18, 0.035 * (i % 2), i * 0.055], 0.016); }
  if (kind === 3) { bx(g, '#e8f4ff', 0.22, 0.15, 0.17, 0.08, 0, 0); bx(g, '#ffb03a', 0.04, 0.08, 0.14, 0.19, 0.01, 0); bx(g, '#9fb4c8', 0.2, 0.03, 0.07, 0.05, 0.1, 0); }
  if (kind === 4) { ball(g, '#f2efe4', 0.11, 0.04, 0, 0); for (const z of [-0.055, 0.055]) rod(g, '#c9a24a', [0.08, 0, z], [0.28, 0, z], 0.028); }
  if (kind === 5) { rod(g, '#e0483c', [0, 0, 0], [0.14, 0, 0], 0.08); rod(g, M, [0.14, 0, 0], [0.2, 0, 0], 0.07); rod(g, M, [0.2, 0, 0], [0.29, 0, 0], 0.025); }
  if (kind === 6) { bx(g, '#f2efe4', 0.16, 0.18, 0.18, 0.05, 0, 0); bx(g, D, 0.1, 0.11, 0.11, 0.17, 0, 0); }
  if (kind === 7) { rod(g, '#3fbf74', [0, 0, 0], [0.1, 0, 0], 0.1); rod(g, M, [0.1, 0, 0], [0.22, 0, 0], 0.075); for (const [y, z] of [[0.03, 0], [-0.025, 0.035], [-0.025, -0.035]]) ball(g, INK, 0.016, 0.225, y, z); }
}
function bigPlug(p, kind) {
  const g = grp(p), M = '#eef3fa', D = '#2a2f3d';
  if (kind === 0) { bx(g, D, 0.24, 0.3, 0.34, 0.11, 0, 0); for (const z of [-0.095, 0.095]) bx(g, M, 0.3, 0.085, 0.055, 0.37, 0, z); }
  if (kind === 1) { bx(g, '#3f7fe0', 0.2, 0.22, 0.32, 0.08, 0, 0); bx(g, M, 0.22, 0.12, 0.24, 0.28, 0, 0); bx(g, D, 0.02, 0.05, 0.17, 0.4, 0.01, 0); }
  if (kind === 2) { rod(g, '#e0483c', [0, 0, 0], [0.2, 0, 0], 0.13); rod(g, M, [0.2, 0, 0], [0.4, 0, 0], 0.045); ball(g, M, 0.065, 0.42, 0, 0); rod(g, D, [0.27, 0, 0], [0.3, 0, 0], 0.052); }
  if (kind === 3) { bx(g, '#3fbf74', 0.3, 0.22, 0.26, 0.13, 0, 0); bx(g, '#ffd84a', 0.05, 0.07, 0.2, 0.3, 0.07, 0); bx(g, '#d9f5e4', 0.18, 0.05, 0.1, 0.1, 0.14, 0); }
  return g;
}
function octoDrivers() {
  const G = new THREE.Group(), Root = grp(G), B = grp(Root), A = grp(Root); Root.rotation.y = 0.55; // seen side-on
  // a wall socket, turned a little toward the walker
  const post = grp(Root); post.userData.detached = true; bx(post, '#4b5568', 0.16, 0.5, 0.16, 1.55, 0.25, -0.02);
  const sock = grp(post, 1.47, 0.72, 0.06); sock.rotation.y = -Math.PI / 4; // its face (+z) looks back and to the front
  bx(sock, '#eef0f4', 0.56, 0.66, 0.12, 0, 0, 0); bx(sock, '#b9c0cd', 0.42, 0.5, 0.02, 0, 0, 0.065);
  for (const x of [-0.085, 0.085]) bx(sock, INK, 0.06, 0.16, 0.02, x, 0, 0.078);
  const lamp = ball(sock, '#39404e', 0.075, 0, 0.42, 0.02); lamp.material = lamp.material.clone();
  const DIM = new THREE.Color('#39404e'), ON = new THREE.Color('#6dffa0');
  const spark = grp(Root, 1.36, 0.72, 0.19); spark.userData.detached = true; spark.rotation.y = 0;
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.2; rod(spark, i % 2 ? '#ffd84a' : '#ffffff', [cos(a) * 0.24, sin(a) * 0.24, 0.1], [cos(a) * (i % 2 ? 0.42 : 0.54), sin(a) * (i % 2 ? 0.42 : 0.54), 0.1], 0.045, 0.008); }
  const H = octoHead(B, 0.42);
  // each arm: where its tip rests beside the body, its plug (or a bare curl), and when it steps
  const ARMS = [
    { at: [0.8, 0.16, 0.45], root: [0.2, 0.2], plug: 0, t: 0 },
    { at: [-0.78, 0.17, 0.55], root: [-0.18, 0.2], plug: 1, t: 1 },
    { at: [-0.82, 0.17, -0.2], root: [-0.22, -0.05], plug: 2, t: 2 },
    { at: [0.55, 0.17, -0.75], root: [0.12, -0.2], plug: 3, t: 3 },
    { at: [0.12, 0.1, 0.72], root: [0.04, 0.24], t: 2 }, { at: [-0.34, 0.1, 0.74], root: [-0.08, 0.22], t: 0 },
    { at: [-0.55, 0.1, -0.68], root: [-0.14, -0.2], t: 1 }, { at: [0.0, 0.1, -0.7], root: [0, -0.22], t: 3 },
  ].map((c) => ({ ...c, run: armMaker(A, 0.13, c.plug === undefined ? 0.045 : 0.075, 26), pl: c.plug === undefined ? null : bigPlug(A, c.plug) }));
  const X = new THREE.Vector3(1, 0, 0), D = new THREE.Vector3(), X0 = -0.45, X1 = 0.08;
  return { G, tick(u) {
    const bx0 = L(L(X0, X1, S(0.04, 0.26, u)), X0, S(0.8, 0.98, u));
    const raise = S(0.28, 0.38, u), back = bump(u, 0.39, 0.46), slam = S(0.445, 0.485, u), pull = S(0.74, 0.82, u);
    const hit = slam * (1 - pull), br = sin(u * TAU * 3), jolt = bump(u, 0.485, 0.54);
    const hx = bx0 - 0.1 * back + 0.14 * hit, walking = env(u, 0.04, 0.07, 0.23, 0.26) + env(u, 0.8, 0.83, 0.95, 0.98);
    H.position.set(hx, 0.86 + 0.03 * br + 0.06 * walking * Math.abs(sin(u * TAU * 12)) + 0.1 * raise * (1 - slam) - 0.06 * jolt, 0);
    H.rotation.z = 0.04 * br + 0.2 * raise * (1 - slam) - 0.16 * hit; H.rotation.y = -0.55;
    lids(H, blink(u, 6, 0.02, 0.62, 0.68));
    lamp.material.color.copy(DIM).lerp(ON, env(u, 0.48, 0.5, 0.75, 0.8)); lamp.scale.setScalar(1 + 0.8 * env(u, 0.48, 0.52, 0.75, 0.8));
    const sp = env(u, 0.475, 0.51, 0.58, 0.66); spark.visible = sp > 0.01; spark.scale.setScalar(max(0.01, sp * (1 + 0.12 * sin(u * TAU * 30)))); spark.rotation.z = 0.5 * S(0.475, 0.66, u);
    ARMS.forEach((c, i) => {
      // walking: each tip stays planted until its turn, then swings forward in an arc
      const out = S(0.04 + 0.035 * c.t, 0.155 + 0.035 * c.t, u), home = S(0.8 + 0.028 * c.t, 0.9 + 0.028 * c.t, u);
      const lift = sin(Math.PI * out) + sin(Math.PI * home);
      let tip = [L(X0, X1, out) * (1 - home) + X0 * home + c.at[0], c.at[1] + 0.22 * lift, c.at[2]];
      let mid = [(tip[0] + hx) / 2 + c.at[0] * 0.3, 0.6 + 0.25 * lift, c.at[2] * 0.85];
      let dir = c.at[0] > 0 ? [1, 0, c.at[2] * 0.4] : [-1, 0, c.at[2] * 0.4];
      if (i === 0) {
        const high = [hx + 0.78 - 0.16 * back, 1.72 + 0.04 * back, 0.55], into = [1.24, 0.72, 0.29];
        tip = L3(L3(tip, high, raise), into, slam * (1 - pull)); mid = L3(L3(mid, [hx + 0.95, 1.35, 0.5], raise), [1.0, 1.2, 0.5], slam * (1 - pull));
        dir = L3(L3(dir, [1, 0.12, -0.15], raise), [0.707, 0, -0.707], slam * (1 - pull));
        if (pull > 0) { tip = L3(into, tip, pull); tip[1] += 0.2 * sin(Math.PI * pull); if (u > 0.82) { const k = S(0.82, 0.9, u); tip = L3(high, [bx0 + c.at[0], c.at[1], c.at[2]], k); tip = L3([1.0, 0.9, 0.5], tip, S(0.8, 0.84, u)); mid = L3([hx + 0.95, 1.35, 0.5], [(tip[0] + hx) / 2 + 0.25, 0.6, 0.4], k); dir = L3([1, 0.12, -0.15], [1, 0, 0.18], k); } }
      }
      const base = [hx + c.root[0], H.position.y - 0.24, c.root[1]];
      c.run([base, [hx + c.at[0] * 0.55, 0.62 + 0.03 * br, c.at[2] * 0.6], mid, tip]);
      if (c.pl) { c.pl.position.set(...tip); c.pl.quaternion.setFromUnitVectors(X, D.set(...dir).normalize()); if (i === 0) c.pl.rotateX(Math.PI / 2 * raise * (1 - max(slam * (1 - pull), S(0.82, 0.9, u)))); }
    });
  } };
}
// kernel block layer: a juggler's fan of numbered parcels, let go in a jumbled order
function octoBlock() {
  const G = new THREE.Group(), Root = grp(G), B = grp(Root), A = grp(Root), P = grp(Root); Root.rotation.y = 0.55; // the row of parcels runs across the picture
  const H = octoHead(B, 0.42);
  const runs = Array.from({ length: 8 }, () => armMaker(A, 0.12, 0.065, 28));
  const fl = grp(Root); fl.userData.detached = true; bx(fl, '#6b4a3a', 3.55, 0.08, 0.7, 0, -0.04, 1.15); bx(fl, '#8a6248', 3.6, 0.13, 0.08, 0, 0.0, 1.5);
  const spots = [[-1.45, 0.72, 0], [-1.18, 1.42, -0.1], [-0.66, 1.9, 0], [-0.15, 2.14, -0.1], [0.38, 2.12, -0.1], [0.89, 1.86, 0], [1.34, 1.4, -0.1], [1.5, 0.72, 0]];
  const floorX = [-1.54, -1.1, -0.66, -0.22, 0.22, 0.66, 1.1, 1.54];
  const order = [2, 6, 0, 4, 7, 1, 5, 3]; // which arm lets go first, second, ...
  const boxes = spots.map((_, i) => { const c = crate(P, i + 1, 0.36); c.children[0].rotation.y = 0.12; c.userData.detached = true; return c; });
  return { G, tick(u) {
    const br = sin(u * TAU * 4);
    H.position.set(0, 0.8 + 0.04 * br, 0); H.rotation.y = -1.45 + 0.14 * sin(u * TAU * 2); H.rotation.z = 0.06 * sin(u * TAU * 3);
    lids(H, blink(u, 7, 0.06, 0.45, 0.76));
    spots.forEach((s, i) => {
      const t = 0.12 + order.indexOf(i) * 0.075;
      const fall = min(1, max(0, (u - t) / 0.075)), reach = S(0.8, 0.86, u), lift = S(0.865, 0.965, u);
      const held = [s[0], s[1], s[2] + 0.03], down = [floorX[i], 0.18, 1.15];
      // it drops from the hand (slow, then fast), lands, hops once
      let at = [L(held[0], down[0], fall), L(held[1], down[1], fall * fall) + 0.14 * bump(u, t + 0.073, t + 0.11), L(held[2], down[2], S(0, 0.7, fall))];
      if (u > 0.86) { at = L3(down, held, lift); at[2] += 0.15 * sin(Math.PI * lift); }
      boxes[i].position.set(...at); boxes[i].rotation.z = (i % 2 ? 1 : -1) * 0.5 * sin(Math.PI * fall);
      // the arm: holds, flicks open, later goes down for it
      const open = S(t - 0.01, t + 0.03, u) * (1 - S(0.79, 0.83, u));
      let tip = [s[0] * (1 + 0.07 * bump(u, t - 0.02, t + 0.06)), s[1] - 0.19 - 0.16 * open, s[2]];
      const grab = [down[0], down[1] + 0.02, down[2] - 0.2];
      if (u > 0.8) tip = u < 0.865 ? L3(tip, grab, reach) : [at[0], at[1] - 0.19, at[2] - 0.06 - 0.12 * (1 - lift)];
      const a = Math.atan2(s[1] - 0.9, s[0]);
      runs[i]([[s[0] * 0.14, 0.58 + 0.03 * br, 0], [s[0] * 0.55, 0.42 + 0.04 * sin(u * TAU * 3 + i), 0.15], [tip[0] - cos(a) * (0.3 - 0.45 * open), tip[1] - 0.35 + 0.55 * open, tip[2] - 0.05], tip]);
    });
  } };
}
// ring -3: flat and wide, head asleep on the shore rocks while the arm tips get on with their own jobs
function octoRing3() {
  const G = new THREE.Group(), B = grp(G), A = grp(G), W = grp(G);
  for (const [x, y, z, r] of [[-0.25, 0.14, -0.2, 0.36], [0.22, 0.1, -0.32, 0.27], [-0.7, 0.1, 0.05, 0.25]]) ball(G, '#59606c', r, x, y, z, 1.25, 0.75, 1);
  const H = octoHead(B, 0.44, true);
  ball(B, OC, 0.27, -0.02, 0.47, 0.02, 1.15, 0.95, 1.1); // the neck, between the head and the arm roots
  const runs = Array.from({ length: 8 }, () => armMaker(A, 0.12, 0.05, 30));
  const lever = (x, z) => { const g = grp(G, x, 0, z); bx(g, '#3b4252', 0.3, 0.16, 0.26, 0, 0.08, 0); const h = grp(g, 0, 0.16, 0); rod(h, PALE, [0, 0, 0], [0, 0.3, 0], 0.035); ball(h, '#ff6b4a', 0.085, 0, 0.32, 0); const l = ball(g, '#6dffa0', 0.06, 0.1, 0.19, 0.12); return { h, l, x, z }; };
  
  const lv = [lever(1.25, -0.35), lever(-1.35, 0.55)];
  const piles = [[0.35, 0.95], [1.35, 0.7]];
  for (const [i, [x, z]] of piles.entries()) bx(G, i ? '#3fb8c8' : '#e0b04a', 0.46, 0.03, 0.36, x, 0.015, z);
  const zs = [0, 1].map(() => { const g = grp(G); bx(g, PALE, 0.2, 0.05, 0.04, 0, 0.09, 0); bx(g, PALE, 0.2, 0.05, 0.04, 0, -0.09, 0); const d = bx(g, PALE, 0.23, 0.05, 0.04, 0, 0, 0); d.rotation.z = 0.8; return g; });
  const peb = [0, 1, 2, 3].map((i) => ball(W, i % 2 ? '#4fd0e0' : '#ffc857', 0.11, 0, 0, 0, 1.2, 0.8, 1)); W.userData.detached = true;
  return { G, tick(u) {
    const br = sin(u * TAU);
    H.position.set(0, 0.82 + 0.1 * br, 0); H.rotation.z = -0.14 - 0.06 * br; H.rotation.y = -1.0; H.scale.set(1 + 0.03 * br, 1 + 0.07 * br, 1);
    zs.forEach((z, i) => { const k = (u + i * 0.5) % 1; z.position.set(0.55 + 0.5 * k + 0.07 * sin(k * TAU), 1.05 + 0.62 * k, 0.15); z.rotation.y = 0.55; z.scale.setScalar(max(0.05, (0.6 + 0.7 * k) * (1 - S(0.85, 1, k)) * S(0, 0.1, k))); });
    // arms 1 and 2 each lift a pebble across to the other mat, set it down, and later carry it back
    [0, 1].forEach((k) => {
      if (k === 1) { const tw1 = sin(u * TAU * 2); runs[1]([[0.1, 0.34, 0.25], [-0.05, 0.14, 0.55], [-0.15, 0.1, 0.8 + 0.06 * tw1], [-0.42 + 0.06 * tw1, 0.11, 1.05]]); }
      const t = (u * 2 + k * 0.5) % 1, go = S(0.06, 0.46, t), back = S(0.56, 0.96, t), f = k ? 1 - go + back : go - back;
      const x = L(piles[0][0], piles[1][0], f), y = 0.11 + 0.42 * (sin(Math.PI * go) + sin(Math.PI * back)) * (k ? 1.25 : 1), z = L(piles[0][1], piles[1][1], f) + (k ? 0.26 : -0.08);
      peb[k].position.set(x, y, z);
      if (k === 0) runs[k]([[0.3 - 0.1 * k, 0.34, 0.1 + 0.2 * k], [0.7 + 0.2 * k, 0.45, 0.5 + 0.3 * k], [x - 0.1, y + 0.3, z], [x, y + 0.07, z]]);
    });
    peb[1].position.set(piles[1][0] - 0.05, 0.11, piles[1][1] - 0.02);
    peb[2].position.set(piles[0][0] - 0.34, 0.09, piles[0][1] + 0.12); peb[3].position.set(piles[1][0] + 0.3, 0.09, piles[1][1] + 0.16);
    // arms 3 and 4 throw switches
    lv.forEach((v, i) => {
      const on = S(0.2, 0.3, (u + i * 0.37) % 1) * (1 - S(0.7, 0.8, (u + i * 0.37) % 1)), tilt = 0.6 - 1.2 * on;
      v.h.rotation.z = tilt; v.l.scale.setScalar(0.3 + 0.8 * on);
      const tip = [v.x - sin(tilt) * 0.34, 0.16 + cos(tilt) * 0.34, v.z + 0.05], s = i ? -1 : 1;
      runs[2 + i]([[s * 0.15, 0.4, i ? 0.2 : -0.15], [s * 0.55, 0.14, v.z + (i ? 0.2 : -0.1)], [tip[0] - s * 0.4, 0.7, v.z], tip]);
    });
    // the other four trail loose, their tips twitching
    [[-1.05, 0.05], [-0.95, -0.75], [0.7, -0.95], [-0.45, -1.0]].forEach(([x, z], i) => {
      const tw = sin(u * TAU * 3 + i * 1.7);
      runs[4 + i]([[x * 0.15, 0.34, z * 0.2], [x * 0.55 - 0.15, 0.12, z * 0.6], [x, 0.11, z + 0.2 * tw], [x + 0.18 * tw, 0.08, z - 0.12]]);
    });
  } };
}
// uarch: finishes crates in any order, sets them down in numbered places, hands them on in order
function octoUarch() {
  const G = new THREE.Group(), Root = grp(G), B = grp(Root), A = grp(Root), P = grp(Root); Root.rotation.y = 0.3;
  for (let i = 0; i < 9; i++) bx(Root, i % 2 ? '#8a5f3c' : '#a5764a', 0.4, 0.12, 1.9, -1.72 + i * 0.43, -0.06, 0.1);
  const H = octoHead(B, 0.4);
  const runs = Array.from({ length: 8 }, () => armMaker(A, 0.12, 0.055, 30));
  const slots = [-0.78, -0.26, 0.26, 0.78], SZ = 0.86, BIN = 1.55;
  slots.forEach((x, i) => { bx(Root, '#eef2f8', 0.42, 0.02, 0.42, x, 0.01, SZ); digit(Root, i + 1, x, 0.06, SZ + 0.27, '#ffd84a', 0.055); });
  for (const x of [-BIN, BIN]) { const b = grp(Root, x, 0, SZ); for (const z of [-0.25, 0.25]) bx(b, '#3f7fd8', 0.56, 0.44, 0.06, 0, 0.22, z); for (const q of [-0.25, 0.25]) bx(b, '#2c5aa8', 0.06, 0.44, 0.44, q, 0.22, 0); for (const z of [-0.25, 0.25]) bx(b, '#cfe4ff', 0.6, 0.06, 0.08, 0, 0.45, z); }
  const boxes = slots.map((_, i) => crate(P, i + 1, 0.34));
  boxes.forEach((b) => { b.children[0].rotation.y = 0.25; });
  const start = [[-1.15, 0.6, -0.1], [-0.82, 1.38, -0.4], [0.85, 1.38, -0.35], [1.15, 0.6, -0.1]];
  P.userData.detached = true;
  const t0 = [0.22, 0.06, 0.36, 0.14]; // finished in the order 2, 4, 1, 3
  const arc = (a, b, k, h) => { const q = L3(a, b, k); q[1] += sin(Math.PI * k) * h; return q; };
  return { G, tick(u) {
    H.position.set(-0.02, 0.76 + 0.04 * sin(u * TAU * 4), -0.2); H.rotation.y = -1.25 + 0.18 * sin(u * TAU * 2); H.rotation.z = 0.06 * sin(u * TAU * 3);
    lids(H, blink(u, 8, 0.1, 0.5, 0.82));
    slots.forEach((x, i) => {
      const down = S(t0[i], t0[i] + 0.14, u), busy = 1 - S(t0[i] - 0.05, t0[i], u) * (1 - S(0.97, 1, u)), work = sin(u * TAU * 16 + i * 2) * busy;
      const go = S(0.54 + i * 0.075, 0.63 + i * 0.075, u), fresh = S(0.855 + (3 - i) * 0.018, 0.93 + (3 - i) * 0.018, u);
      const from = [start[i][0], start[i][1] + 0.06 * work, start[i][2]], to = [x, 0.19, SZ], over = [BIN, 0.62, SZ], inBin = [BIN, 0.14, SZ], src = [-BIN, 0.14, SZ], lip = [-BIN, 0.62, SZ];
      let at = arc(from, to, down, 0.62);
      if (go > 0) at = go < 0.75 ? arc(to, over, go / 0.75, 0.55) : L3(over, inBin, (go - 0.75) / 0.25);
      if (u > 0.84) at = fresh < 0.25 ? L3(src, lip, fresh / 0.25) : arc(lip, from, (fresh - 0.25) / 0.75, 0.6);
      const b = boxes[i];
      b.visible = !((go >= 1 && u <= 0.84) || (u > 0.84 && fresh <= 0));
      b.position.set(...at); b.rotation.z = 0.12 * work * (go > 0 ? 0 : 1);
      // the arm carries it all the way, lets go, and comes back
      const rest = [x * 1.1, 0.08, 0.38 + 0.1 * (i % 2)], hold = [at[0], at[1] - 0.04, at[2] - 0.18];
      let tip = hold;
      if (down >= 1 && go <= 0) tip = L3(hold, rest, S(t0[i] + 0.15, t0[i] + 0.22, u) * (1 - S(0.5 + i * 0.075, 0.54 + i * 0.075, u)));
      if (go >= 1 && u <= 0.84) tip = L3([BIN, 0.5, SZ - 0.18], rest, S(0.63 + i * 0.075, 0.69 + i * 0.075, u));
      if (u > 0.84 && fresh <= 0) tip = L3(rest, [-BIN, 0.5, SZ - 0.18], S(0.84, 0.855 + (3 - i) * 0.018, u));
      if (u > 0.84 && fresh > 0 && fresh < 0.25) tip = L3([-BIN, 0.5, SZ - 0.18], hold, fresh / 0.25);
      runs[i]([[x * 0.2, 0.52, -0.12], [L(start[i][0] * 0.8, tip[0] * 0.5, 0.5), max(0.42, tip[1] * 0.7), 0.15], [tip[0], tip[1] + 0.22, tip[2] - 0.3], tip]);
    });
    [[-1.0, -0.55], [-0.45, -0.85], [0.45, -0.85], [1.0, -0.55]].forEach(([x, z], i) => { const tw = sin(u * TAU * 2 + i * 1.6); runs[4 + i]([[x * 0.2, 0.46, -0.25], [x * 0.6, 0.14, z * 0.6], [x * 0.9, 0.07, z], [x + 0.14 * tw, 0.06, z + 0.14]]); });
  } };
}
// ---- pantomime horse: two performers in one cloth skin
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
    for (const k of [-1, 1]) { ball(head, INK, 0.035, 0.81, 0.38, k * 0.07); const e = grp(head, 0.24, 0.7, k * 0.12); rod(e, CL, [0, 0, 0], [-0.06, 0.28, k * 0.05], 0.085, 0.01); ears.push(e); eyes.push(eye(head, [0.42, 0.66, k * 0.19], 0.105, [0.8, -0.2, k * 0.55])); }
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
  const P = grp(G); P.userData.detached = true; bx(P, '#ffd84a', 0.28, 0.24, 0.28, 0, 0, 0); bx(P, '#b0472f', 0.3, 0.05, 0.3, 0, 0, 0); bx(P, '#b0472f', 0.05, 0.26, 0.3, 0, 0, 0);
  const NEAR = 0.375, FAR = 0.86, N = 3;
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

// ---- trapdoor spider in its burrow
function spider() {
  const G = new THREE.Group(), c1 = '#e8763a', c2 = '#a8442a', c3 = '#ffc48a';
  const ground = grp(G); ground.userData.detached = true;
  bx(ground, '#4a4f66', 2.3, 0.62, 1.7, 0, 0.31, 0);
  for (const [x, z] of [[-0.95, 0.6], [0.9, -0.55], [-0.8, -0.6], [0.95, 0.62]]) bx(ground, '#707896', 0.22, 0.04, 0.18, x, 0.63, z);
  const collar = add(ground, new THREE.TorusGeometry(0.585, 0.045, 8, 32), '#9a8f7a', 0, 0.625, 0); collar.rotation.x = Math.PI / 2; // the silk collar the lid sits on
  const hole = add(ground, new THREE.CylinderGeometry(0.56, 0.56, 0.02, 24), INK, 0, 0.625, 0);
  const lid = grp(ground, -0.6, 0.66, 0), disc = add(lid, new THREE.CylinderGeometry(0.6, 0.6, 0.1, 24), '#8a93b4', 0.6, 0.02, 0); ball(lid, '#c3cbe6', 0.08, 1.02, 0.1, 0); add(lid, new THREE.CylinderGeometry(0.4, 0.4, 0.02, 24), '#6a7296', 0.6, 0.075, 0);
  const Sp = grp(G), body = grp(Sp);
  ball(body, c1, 0.33, -0.27, 0.05, 0, 1.1, 0.95, 1); for (const [x, y] of [[-0.39, 0.34], [-0.18, 0.33]]) ball(body, c3, 0.09, x, y, 0, 1, 0.5, 1.3);
  ball(body, c2, 0.25, 0.14, 0.02, 0, 1.1, 0.95, 1);
  const eyes = [];
  for (const k of [-1, 1]) { eyes.push(eye(body, [0.35, 0.16, k * 0.105], 0.105, [0.85, 0.1, k * 0.4])); eyes.push(eye(body, [0.27, 0.22, k * 0.17], 0.065, [0.7, 0.4, k * 0.5])); rod(body, c3, [0.34, -0.04, k * 0.08], [0.46, -0.22, k * 0.06], 0.055, 0.015); }
  const legs = [];
  for (const k of [-1, 1]) [[0.2, 35], [0.08, 68], [-0.02, 108], [-0.12, 145]].forEach(([x, d], i) => {
    const g = grp(body), a = d * Math.PI / 180;
    legs.push({ a: link(g, c1, 0.056), b: link(g, c2, 0.034), j: ball(g, c3, 0.058, 0, 0, 0), tip: ball(g, c2, 0.045, 0, 0, 0), i, k, x, ang: a });
  });
  const inst = grp(G); inst.userData.detached = true; bx(inst, '#ff4f6a', 0.28, 0.28, 0.28, 0, 0, 0); bx(inst, PALE, 0.06, 0.14, 0.3, 0, 0.04, 0); bx(inst, PALE, 0.06, 0.05, 0.3, 0, -0.09, 0);
  const res = grp(G); res.userData.detached = true; bx(res, '#4fe08a', 0.28, 0.28, 0.28, 0, 0, 0); for (const [x, y, w, h] of [[-0.06, -0.03, 0.05, 0.12], [0.03, 0.0, 0.05, 0.2]]) { const q = bx(res, INK, w, h, 0.3, x, y, 0); q.rotation.z = x < 0 ? 0.7 : -0.7; }
  return { G, tick(u) {
    // the lid cracks and it peeps; an instruction drops; out it comes, catches it, throws back the answer, down again
    const peep = env(u, 0.07, 0.15, 0.24, 0.3), open = env(u, 0.27, 0.36, 0.91, 0.965), out = env(u, 0.31, 0.5, 0.73, 0.91);
    const slam = bump(u, 0.958, 0.995), idle = bump(u, 0.0, 0.07);
    lid.rotation.z = 0.22 * peep + 2.2 * open + 0.16 * bump(u, 0.355, 0.42) + 0.09 * slam + 0.04 * idle;
    const catchIt = S(0.46, 0.52, u), eat = S(0.57, 0.64, u), toss = S(0.66, 0.82, u);
    const y = 0.11 + 0.13 * peep + 0.86 * out + 0.09 * bump(u, 0.43, 0.5) - 0.07 * bump(u, 0.5, 0.57) + 0.015 * sin(u * TAU * 7) * out;
    Sp.position.set(0.05, y, 0);
    body.rotation.z = -0.07 * bump(u, 0.3, 0.38) + 0.2 * env(u, 0.44, 0.52, 0.56, 0.62) - 0.14 * bump(u, 0.62, 0.68) + 0.2 * bump(u, 0.65, 0.73);
    eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.19, 0.74); });
    const reach = env(u, 0.4, 0.48, 0.58, 0.66), spread = S(0.55, 1, out);
    const block = [L(0.74, 0.86, eat), 0, 0];
    block[1] = L(L(2.0, 1.36, S(0.16, 0.5, u)), max(0.95, y + 0.06), eat);
    legs.forEach((l) => {
      const { i, k, x, ang } = l, root = [x, -0.02, k * 0.17], w = 0.04 * sin(u * TAU * 7 + i * 1.7 + k) * spread;
      // folded small in the burrow, unfolding once above the rim
      let knee = L3([x + cos(ang) * 0.1, 0.16, k * 0.22], [x + cos(ang) * 0.42, 0.32 + w, k * sin(ang) * 0.42], spread);
      let foot = L3([x + cos(ang) * 0.15, -0.08, k * 0.24], [x + cos(ang) * 0.72, 0.65 - y + max(0, w), k * sin(ang) * 0.68], spread);
      if (i === 0) { const hand = [block[0] - 0.05 - 0.05, block[1] - y - 0.02, k * 0.17]; knee = L3(knee, [0.55, 0.42, k * 0.34], reach); foot = L3(foot, hand, reach); }
      place(l.a, root, knee); place(l.b, knee, foot); l.j.position.set(...knee); l.tip.position.set(...foot);
    });
    inst.position.set(...block); inst.rotation.z = (1 - catchIt) * 5 * (1 - S(0.16, 0.5, u));
    inst.scale.setScalar(max(0.001, S(0.1, 0.17, u) * (1 - S(0.585, 0.645, u))));
    res.position.set(L(0.88, 1.15, toss), max(0.95, y + 0.06) + 1.0 * sin(toss * Math.PI * 0.6), 0.02); res.rotation.z = toss * TAU;
    res.scale.setScalar(max(0.001, S(0.63, 0.69, u) * (1 - S(0.79, 0.86, u))));
  } };
}

// ---- woodlouse: its back is a flat tile painted like the floor. It backs under a sleeping house, then walks off with house and floor
const V1 = '#8b4fe0', V2 = '#5b2fae', V3 = '#d9b8ff', ICE = ['#cfeefa', '#7fb4d8'];
function louse() {
  const G = new THREE.Group(), W = grp(G), House = grp(G), Z = grp(G), Floor = grp(G); G.rotation.y = 0; House.userData.detached = true; Z.userData.detached = true; Floor.userData.detached = true;
  // the floor: a checker of ice slabs
  for (let i = -7; i < 7; i++) for (let k = -3; k < 3; k++) bx(Floor, ICE[(i + k + 40) % 2], 0.25, 0.06, 0.25, i * 0.25 + 0.125, -0.03, k * 0.25 + 0.125);
  bx(House, '#efe2c0', 0.6, 0.38, 0.5, 0, 0.19, 0);
  const roof = add(House, new THREE.ConeGeometry(0.5, 0.34, 4), '#e0483c', 0, 0.55, 0); roof.rotation.y = Math.PI / 4;
  bx(House, '#ffd84a', 0.16, 0.14, 0.03, 0.13, 0.22, 0.26); bx(House, '#7a4a30', 0.13, 0.24, 0.03, -0.14, 0.13, 0.26); bx(House, '#ffd84a', 0.03, 0.13, 0.16, 0.31, 0.22, 0); bx(House, '#59606c', 0.1, 0.2, 0.1, -0.2, 0.55, -0.08);
  const zz = (p, s) => { const g = grp(p); bx(g, PALE, s, s * 0.22, 0.03, 0, s / 2, 0); bx(g, PALE, s, s * 0.22, 0.03, 0, -s / 2, 0); const d = bx(g, PALE, s * 1.25, s * 0.22, 0.03, 0, 0, 0); d.rotation.z = 0.75; return g; };
  const zs = [zz(Z, 0.12), zz(Z, 0.17)];
  // its back: the same slabs, four by four
  const back = grp(W);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) bx(back, ICE[(i + k) % 2], 0.25, 0.08, 0.25, -0.375 + i * 0.25, -0.04, -0.375 + k * 0.25);
  // its own colour shows all round the edge
  for (const e of [-1, 1]) { bx(back, V2, 1.06, 0.07, 0.05, 0, -0.085, e * 0.5); bx(back, V2, 0.05, 0.07, 1.06, e * 0.5, -0.085, 0); }
  // under it: ringed violet belly
  const segs = [...Array(6)].map((_, i) => { const g = grp(W), r = 0.2 + 0.07 * sin(Math.PI * (i + 0.5) / 6); ball(g, i % 2 ? V1 : V2, r, 0, 0, 0, 0.62, 1, 1.75); const rim = add(g, new THREE.TorusGeometry(r, 0.025, 6, 24), V3, -0.075, 0, 0); rim.rotation.y = Math.PI / 2; rim.scale.x = 1.75; return g; });
  const prongs = grp(W); for (const k of [-1, 1]) rod(prongs, V3, [0, 0, k * 0.12], [-0.24, -0.02, k * 0.22], 0.05, 0.012);
  const legs = []; for (let i = 0; i < 5; i++) for (const k of [-1, 1]) { const g = grp(W); legs.push({ a: link(g, V1, 0.052), b: link(g, V2, 0.042), knee: ball(g, V1, 0.056, 0, 0, 0), i, k }); }
  const head = grp(W); ball(head, V1, 0.22, 0, 0, 0, 0.95, 0.85, 1.2);
  const stalks = [-1, 1].map((k) => { const s = link(head, V1, 0.042), e = eye(head, [0.2, 0.3, k * 0.22], 0.11, [0.75, 0, k * 0.6]); const f = grp(head, 0.16, 0, k * 0.1); tube(f, V3, [[0, 0, 0], [0.22, 0.12, k * 0.18], [0.36, -0.06, k * 0.3]], 0.028); return { s, e, f, k }; });
  const HX = -0.65, XS = 0.75;
  return { G, tick(u) {
    // where the middle of the back is: back under the house, hold, stand, walk off to the right, come in from the left, set down, slide out
    let x = XS;
    if (u < 0.44) x = L(XS, HX, S(0.04, 0.25, u));
    else if (u < 0.63) x = L(HX, XS, S(0.44, 0.62, u));
    else if (u < 0.86) x = L(XS, HX, S(0.66, 0.8, u));
    else x = L(HX, XS, S(0.87, 0.98, u));
    const up = S(0.34, 0.42, u) * (1 - S(0.81, 0.86, u)), squat = bump(u, 0.31, 0.35) + bump(u, 0.415, 0.46);
    const moving = max(win(0.04, 0.25), win(0.44, 0.62), win(0.66, 0.8), win(0.87, 0.98)); function win(a, b) { return S(a, a + 0.02, u) * (1 - S(b - 0.02, b, u)); }
    const top = 0.17 + 0.72 * up - 0.05 * squat + 0.02 * moving * up * sin(x * 24);
    W.position.set(x, 0, 0); back.position.y = top; back.rotation.z = 0.03 * up * moving * sin(x * 12);
    const th = L(0.34, 1, up), by = top - 0.08 - 0.2 * th;
    segs.forEach((g, i) => { g.position.set(-0.42 + i * 0.165, max(0.07, by) + 0.012 * sin(u * TAU * 6 - i), 0); g.scale.set(1, th, 1); });
    prongs.position.set(-0.5, max(0.07, by), 0);
    legs.forEach(({ a, b, knee, i, k }) => {
      const sx = -0.4 + i * 0.2, g = tread(x, 0.3, i * 0.34 + (k > 0 ? 0.5 : 0), 0.55);
      const hip = [sx, max(0.07, by), k * 0.3], foot = [sx + g.x * moving, 0.035 + 0.1 * g.y * moving, k * L(0.66, 0.58, up)];
      const kn = [(hip[0] + foot[0]) / 2, L(0.11, hip[1] * 0.75 + 0.06, up), k * L(0.58, 0.68, up)];
      place(a, hip, kn); place(b, kn, foot); knee.position.set(...kn);
    });
    // the head stays out in front, clear of the house
    const peek = win(0.25, 0.34) ;
    head.position.set(0.68, max(0.17, top - 0.12), 0); head.rotation.y = -1.0 * peek + 0.25 * sin(u * TAU * 3) * (1 - moving) * (1 - peek); head.rotation.z = 0.06 * sin(u * TAU * 4) + 0.25 * bump(u, 0.43, 0.5);
    stalks.forEach(({ s, e, f, k }, i) => { const tall = 0.34 + 0.22 * (1 - up) + 0.06 * sin(u * TAU * 5 + i * 2) * peek; e.position.set(0.18, tall, k * 0.23); place(s, [0.03, 0.06, k * 0.1], [0.16, tall - 0.04, k * 0.22]);
      e.scale.y = blink(u, 8, 0.02, 0.29, 0.86); f.rotation.z = 0.2 * sin(u * TAU * 9 + i * 2); });
    // the house does not move while the tile slides in under it, only rises by the thickness of the tile
    const riding = u >= 0.25 && u < 0.87, on = u < 0.44 ? S(HX + 0.95, HX + 0.7, x) : u < 0.86 ? 1 : 1 - S(HX + 0.7, HX + 0.95, x);
    House.position.set(u >= 0.44 && u < 0.86 ? x : HX, top * on, 0); House.rotation.z = 0.04 * up * moving * sin(x * 12);
    zs.forEach((z, i) => { const f = (u * 5 + i * 0.5) % 1; z.position.set(House.position.x + 0.32 + 0.24 * f + 0.08 * i, House.position.y + 0.6 + 0.4 * f, 0.1); z.scale.setScalar(max(0.001, S(0, 0.2, f) * (1 - S(0.75, 1, f)))); });
  } };
}

// ---- axolotl: walks, loses a leg and a gill, buds them back
function axolotl() {
  const G = new THREE.Group(), B = grp(G), a = '#ff9ec4', b = '#e5638f', g1 = '#ff4f7e', RAW = '#d81f55';
  const floorG = grp(G); floorG.userData.detached = true; bx(floorG, '#8a7248', 2.9, 0.24, 2.0, 0.0, -0.12, 0.15);
  for (const [x, z] of [[-1.2, 0.8], [-0.5, 1.05], [1.35, -0.5], [-1.3, -0.6], [0.1, -0.8]]) ball(floorG, '#c2a878', 0.07, x, 0.0, z, 1.3, 0.5, 1);
  const spine = []; for (let i = 0; i < 6; i++) spine.push(ball(B, a, 0.28 - i * 0.018, 0.36 - i * 0.2, 0.42, 0, 1.15, 0.82, 1));
  const tail = []; for (let i = 0; i < 7; i++) { const t = grp(B); ball(t, a, 0.17 - i * 0.012, 0, 0, 0, 1.4, 0.9, 0.85); ball(t, b, 0.22 - i * 0.016, 0, 0.02, 0, 0.8, 1.45, 0.25); tail.push(t); }
  const H = grp(B, 0.66, 0.54, 0); ball(H, a, 0.34, 0, 0, 0, 1.05, 0.8, 1.22);
  const eyes = [];
  for (const k of [-1, 1]) { eyes.push(eye(H, [0.2, 0.11, k * 0.3], 0.11, [0.8, 0.15, k * 0.55])); ball(H, b, 0.06, 0.24, -0.06, k * 0.3, 0.6, 0.6, 1); }
  tube(H, INK, [[0.27, -0.07, -0.24], [0.37, -0.13, 0], [0.27, -0.07, 0.24]], 0.022);
  const gill = (p, k, i, s = 1) => {
    const g = grp(p), tip = [(-0.2 - i * 0.05) * s, (0.36 - i * 0.18) * s, k * (0.22 + i * 0.05) * s]; rod(g, b, [0, 0, 0], tip, 0.06 * s, 0.035 * s);
    for (let j = 1; j <= 4; j++) { const f = j / 4.2, q = tip.map((v) => v * f); ball(g, g1, (0.075 - j * 0.004) * s, q[0] - 0.03, q[1] + 0.04, q[2]); ball(g, g1, 0.058 * s, q[0] + 0.03, q[1] - 0.03, q[2]); }
    return g;
  };
  const gills = []; for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { const g = gill(H, k, i, k > 0 && i === 0 ? 1.25 : 1); g.position.set(-0.1 - i * 0.04, 0.16 - i * 0.14, k * 0.34); gills.push({ g, k, i }); }
  /** a leg from its hip at the origin: out to the elbow, down to a three-toed hand */
  const limb = (p, k) => {
    const g = grp(p), el = [0.02, -0.07, k * 0.3], toe = [0.12, -0.3, k * 0.42];
    rod(g, a, [0, 0, 0], el, 0.125, 0.11); ball(g, a, 0.115, ...el); rod(g, a, el, toe, 0.11, 0.09); ball(g, b, 0.115, ...toe, 1.2, 0.65, 1);
    for (let t = -1; t <= 1; t++) ball(g, b, 0.065, toe[0] + 0.12, toe[1] - 0.015, toe[2] + t * 0.1, 1.4, 0.7, 1);
    return g;
  };
  const legs = []; for (const k of [-1, 1]) for (const x of [0.3, -0.45]) { const g = limb(B, k); g.position.set(x, 0.38, k * 0.17); legs.push({ g, k, x }); }
  const lost = legs.find((l) => l.k > 0 && l.x > 0), lostGill = gills.find((l) => l.k > 0 && l.i === 0);
  const stump = ball(B, RAW, 0.14, 0.31, 0.35, 0.35, 1, 1, 0.8), stumpG = ball(H, RAW, 0.085, -0.11, 0.19, 0.38);
  const old = grp(G); old.userData.detached = true; const oldLeg = limb(old, 1), oldGill = gill(old, 1, 0, 1.25);
  const greys = []; old.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); greys.push({ m: o.material, c: o.material.color.clone() }); } });
  const GREY = new THREE.Color('#8b8791');
  const bang = grp(G); bang.userData.detached = true; bx(bang, '#ffd84a', 0.13, 0.34, 0.08, 0, 0.13, 0); bx(bang, '#ffd84a', 0.13, 0.12, 0.08, 0, -0.16, 0);
  return { G, tick(u) {
    const br = sin(u * TAU * 4), shiver = env(u, 0.1, 0.13, 0.17, 0.19) * sin(u * TAU * 45);
    const fall = min(1, max(0, (u - 0.18) / 0.09)), sag = S(0.19, 0.27, u) * (1 - S(0.66, 0.8, u));
    const grow = 0.16 + 0.34 * S(0.42, 0.54, u) + 0.5 * S(0.58, 0.76, u), gone = u >= 0.18 && u < 0.97;
    B.position.set(0.025 * shiver, -0.02 * sag, 0); B.rotation.set(0.05 * sag, 0, -0.05 * sag);
    spine.forEach((s, i) => { s.position.z = 0.03 * sin(u * TAU * 3 - i * 0.9); s.position.y = 0.42 + 0.012 * sin(u * TAU * 4 - i * 0.7); });
    tail.forEach((t, i) => { const wg = sin(u * TAU * 3 - 2 - i * 0.55) * (1 + env(u, 0.78, 0.82, 0.92, 0.96)); t.position.set(-0.73 - i * 0.115, 0.42 + i * 0.01, 0.1 * (i / 6) * wg); t.rotation.y = 0.15 * (i / 6) * wg; });
    // it looks down at what fell, then up as the new one comes
    const look = env(u, 0.27, 0.34, 0.45, 0.55), joy = bump(u, 0.77, 0.86) + bump(u, 0.86, 0.93);
    H.position.set(0.66, 0.54 + 0.02 * br + 0.1 * joy, 0); H.rotation.set(0.1 * look, -0.5 * look + 0.06 * sin(u * TAU * 2), -0.3 * look + 0.14 * joy);
    eyes.forEach((e) => { e.scale.y = blink(u, 8, 0.06, 0.4, 0.66, 0.8); e.scale.x = e.scale.z = 1 + 0.35 * env(u, 0.2, 0.25, 0.34, 0.4); });
    bang.position.set(1.12, 1.35, 0.1); bang.scale.setScalar(max(0.001, env(u, 0.21, 0.25, 0.36, 0.41)));
    gills.forEach(({ g, k, i }) => { g.rotation.z = 0.14 * sin(u * TAU * 5 - 1.2 - i * 0.6) + 0.05; g.rotation.x = 0.1 * k * sin(u * TAU * 7 - i); });
    lost.g.scale.setScalar(gone ? grow : 1); lostGill.g.scale.setScalar(gone ? grow : 1);
    stump.scale.set(1, 1, 0.8).multiplyScalar(max(0.001, gone ? 1 - S(0.5, 0.66, u) : 0)); stumpG.scale.setScalar(max(0.001, gone ? 1 - S(0.5, 0.66, u) : 0));
    lost.g.rotation.x = -0.25 * bump(u, 0.77, 0.83) - 0.2 * bump(u, 0.83, 0.88);
    // the old leg and gill: fall forward, bounce, lie; later turn grey and settle into the sand
    old.visible = gone;
    const sink = S(0.84, 0.965, u), hop = 0.12 * bump(u, 0.27, 0.33), f2 = fall * fall;
    oldLeg.position.set(L(0.3, 0.98, fall), L(0.36, 0.13, f2) + hop - 0.3 * sink, L(0.17, 0.52, S(0, 1, fall)));
    oldLeg.rotation.set(-0.71 * S(0, 1, fall), 0.55 * S(0, 1, fall), 0);
    oldGill.position.set(L(0.56, 1.3, fall), L(0.7, 0.09, f2) + hop - 0.3 * sink, L(0.34, -0.05, fall));
    oldGill.rotation.set(1.25 * S(0, 1, fall), 0, -0.5 * S(0, 1, fall));
    greys.forEach(({ m, c }) => m.color.copy(c).lerp(GREY, S(0.55, 0.75, u)));
  } };
}
// ---- nautilus: a cutaway shell of sealed rooms; one goes dark and it swims on

function nautilus() {
  const G = new THREE.Group(), Root = grp(G), B = grp(Root), C = '#f6ead2', RS = '#c8502f'; Root.rotation.y = 0.55; // the cut face looks at us
  // the spiral: f = the angle turned back from the mouth, going clockwise
  const R = (f) => 1.04 * Math.exp(-0.14 * f), P = (f, k) => [R(f) * k * cos(0.12 - f), R(f) * k * sin(0.12 - f)];
  const band = (f0, f1, k0, k1, N = 12) => { const q = []; for (let i = 0; i <= N; i++) q.push(P(L(f0, f1, i / N), k1)); for (let i = N; i >= 0; i--) q.push(P(L(f0, f1, i / N), k0)); return q; };
  const geo = (pts, depth) => { const sh = new THREE.Shape(); pts.forEach((p, i) => (i ? sh.lineTo(...p) : sh.moveTo(...p))); return depth ? new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }) : new THREE.ShapeGeometry(sh); };
  const Sh = grp(B);
  for (let i = 0; i < 14; i++) { const f0 = i * TAU / 14, f1 = f0 + TAU / 14; add(Sh, geo(band(f0, f1, 0.8, 1.04, 5), 0.34), i % 2 ? C : RS, 0, 0, -0.17); }
  add(Sh, geo(band(0, TAU, 0, 0.82, 48), 0.3), C, 0, 0, -0.14);
  const DRY = '#5a3c4c', rooms = [[1.05, 2.5], [2.68, 3.95], [4.13, 5.4]];
  const FLOOD = 0;
  rooms.forEach(([f0, f1]) => add(Sh, geo(band(f0, f1, 0.22, 0.77)), DRY, 0, 0, 0.172));
  const room = band(...rooms[FLOOD], 0.22, 0.77, 16), ys = room.map((p) => p[1]), lo = Math.min(...ys), hi = Math.max(...ys);
  const water = add(Sh, new THREE.BufferGeometry(), '#35b4ff', 0, 0, 0.19), surf = link(Sh, '#e6fbff', 0.022);
  const bubbles = [0, 1, 2].map(() => ball(Sh, '#e6fbff', 0.038, 0, 0, 0.21)); bubbles.forEach((q) => { q.userData.detached = true; });
  const under = (poly, y) => { const q = []; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], A = a[1] <= y, Bn = b[1] <= y; if (A) q.push(a); if (A !== Bn) q.push([L(a[0], b[0], (y - a[1]) / (b[1] - a[1])), y]); }); return q; };
  // the crack through the bottom wall of that room
  const fc = 1.7, cr = [[0, 1.07], [0.14, 0.93], [-0.04, 0.85], [0.1, 0.7]].map(([df, k]) => [...P(fc + df, k), 0.215]);
  const crack = grp(Sh); crack.userData.detached = true; for (let i = 0; i < cr.length - 1; i++) rod(crack, INK, cr[i], cr[i + 1], 0.026);
  // the animal in the mouth of the shell: hood, big eye, short tentacles
  const A = grp(B, 0.82, -0.14, 0.06); ball(A, '#f4b890', 0.3, 0, -0.04, 0, 1.0, 0.95, 0.85); ball(A, '#a83c2c', 0.27, -0.08, 0.17, 0, 1.25, 0.55, 0.92);
  for (const [x, z] of [[-0.22, 0.1], [-0.02, -0.12], [0.08, 0.13], [0.17, -0.04], [-0.1, 0.16]]) ball(A, '#fff2df', 0.038, x, 0.3 - 0.35 * (x + 0.02) ** 2, z);
  for (const k of [-1, 1]) eye(A, [0.1, -0.02, k * 0.24], 0.15, [0.55, 0, k * 0.8], '#ffd84a');
  const eyes = A.children.filter((c) => c.isGroup), T = grp(A);
  // the sea bed and the sharp rock
  const bed = grp(Root); bed.userData.detached = true; bx(bed, '#b09a6a', 3.3, 0.12, 1.1, 0, -0.24, 0); for (let i = 0; i < 9; i++) ball(bed, i % 2 ? '#c6b27f' : '#99845a', 0.17, -1.45 + i * 0.36, -0.2, 0.25 * sin(i * 2.3), 1.5, 0.6, 1);
  add(bed, new THREE.ConeGeometry(0.34, 0.62, 5), '#737b92', -0.14, 0.13, 0.05); add(bed, new THREE.ConeGeometry(0.22, 0.34, 5), '#767f99', 0.24, -0.01, 0.2);
  return { G, tick(u) {
    const jet = sin(u * TAU * 5), drop = S(0.14, 0.27, u), bounce = bump(u, 0.27, 0.36), heavy = S(0.34, 0.54, u), right = S(0.62, 0.76, u), home = S(0.7, 0.92, u);
    // down onto the rock, knocked aside, sagging with the weight, level again, and away
    const x = L(L(-0.38, 0.04, heavy), -0.38, home) + 0.04 * jet * (1 - drop + right);
    const y = 1.42 - 0.26 * drop * (1 - S(0.27, 0.36, u)) + 0.16 * bounce - 0.28 * heavy + 0.28 * right + 0.04 * jet * (1 - drop + right);
    B.position.set(x - 0.0, y, 0);
    B.rotation.z = 0.04 * jet - 0.2 * bump(u, 0.27, 0.34) - 0.24 * heavy * (1 - right) + 0.1 * bump(u, 0.74, 0.84);
    A.scale.set(1 + 0.05 * jet, 1 - 0.04 * jet, 1);
    eyes.forEach((e) => { e.scale.y = blink(u, 8, 0.08, 0.6, 0.93) * (1 - 0.75 * env(u, 0.27, 0.29, 0.34, 0.37)); e.scale.x = e.scale.z = 1 + 0.2 * env(u, 0.36, 0.4, 0.55, 0.6); });
    const cz = S(0.268, 0.3, u) * (1 - S(0.9, 0.97, u)); crack.visible = cz > 0.01; crack.children.forEach((c) => { c.scale.x = c.scale.z = cz; });
    const level = S(0.3, 0.56, u) * (1 - S(0.82, 0.98, u)), wy = L(lo, hi + 0.002, level * 0.9);
    const poly = level > 0.01 ? under(room, wy) : [];
    water.geometry.dispose(); water.visible = surf.visible = poly.length > 2;
    if (water.visible) {
      water.geometry = geo(poly);
      const top = poly.filter((p) => Math.abs(p[1] - wy) < 1e-6).map((p) => p[0]);
      if (top.length > 1) place(surf, [Math.min(...top), wy, 0.205], [Math.max(...top), wy, 0.205]); else surf.visible = false;
    }
    const leak = env(u, 0.3, 0.33, 0.55, 0.6), start = P(fc, 0.62);
    bubbles.forEach((q, i) => { const f = (u * 18 + i / 3) % 1; q.position.set(start[0] + 0.05 * sin(f * 9 + i), L(start[1], max(start[1], wy), f), 0.215); q.scale.setScalar(max(0.001, leak * sin(Math.PI * f))); });
    T.children.forEach((o) => o.geometry.dispose()); T.clear();
    for (let i = 0; i < 9; i++) {
      const z = (i % 3 - 1) * 0.16, yy = -0.06 - floor(i / 3) * 0.11, w = sin(u * TAU * 8 - i * 0.5), w2 = sin(u * TAU * 8 - i * 0.5 - 1.2), len = 0.46 + 0.08 * sin(u * TAU * 5 - 1.6);
      const pts = [[0.18, yy, z], [0.18 + len * 0.45, yy - 0.03 + 0.07 * w, z * 1.3], [0.18 + len * 0.8, yy - 0.09 + 0.09 * w2, z * 1.6], [0.18 + len, yy - 0.12 + 0.12 * sin(u * TAU * 8 - i * 0.5 - 2.3), z * 1.8]];
      tube(T, i % 2 ? '#f4b890' : '#ffd9b8', pts, 0.04); ball(T, '#ffd9b8', 0.048, ...pts[3]);
    }
  } };
}

// ---- emperor penguins: two meet at an ice bridge, each waits for the other for ever, until the chick stops one
function penguinBody() {
  const g = new THREE.Group(), B = grp(g), K = '#232a40', W = '#f6f4ea', Y = '#ffc23d', O = '#ff8a3d';
  ball(B, K, 0.4, -0.05, 0.78, 0, 0.95, 1.6, 0.98); ball(B, W, 0.36, 0.07, 0.72, 0, 0.9, 1.6, 0.95); ball(B, '#ffe79a', 0.22, 0.12, 1.12, 0, 0.95, 0.9, 1.15);
  rod(B, K, [-0.28, 0.34, 0], [-0.52, 0.1, 0], 0.13, 0.015);
  const H = grp(B, 0.02, 1.43, 0); ball(H, K, 0.25, 0, 0, 0, 1.05, 0.95, 1);
  rod(H, K, [0.18, 0.0, 0], [0.38, -0.02, 0], 0.085, 0.05); rod(H, K, [0.37, -0.02, 0], [0.5, -0.1, 0], 0.05, 0.012); rod(H, O, [0.2, -0.05, 0], [0.4, -0.075, 0], 0.032, 0.015);
  const eyes = [];
  for (const k of [-1, 1]) { ball(H, Y, 0.13, -0.09, -0.08, k * 0.17, 0.9, 1.2, 0.6); eyes.push(eye(H, [0.14, 0.07, k * 0.19], 0.08, [0.75, -0.1, k * 0.6])); }
  const wings = [-1, 1].map((k) => { const w = grp(B, -0.04, 1.04, k * 0.31); ball(w, K, 0.13, 0, -0.3, k * 0.05, 0.9, 3, 0.45); return { w, k }; });
  const feet = [-1, 1].map((k) => { const f = grp(g); ball(f, '#4a3a44', 0.09, 0.14, 0.052, 0, 2.2, 0.55, 1.1); for (const z of [-0.06, 0, 0.06]) ball(f, O, 0.028, 0.33, 0.045, z); const leg = link(g, '#4a3a44', 0.075); return { f, leg, k }; });
  return { g, B, H, eyes, wings, feet };
}
/** a walk along straight legs of floor: at time u the body's place, each foot's place and how high it is lifted */
function route(u, start, legsOf) {
  let from = start;
  for (const [a, b, to, n] of legsOf) {
    if (u < a) break;
    if (u < b) { const w = walker((u - a) / (b - a), n), at = (d) => [L(from[0], to[0], d / n), L(from[1], to[1], d / n)]; return { body: at(w.body), feet: w.feet.map(at), lift: w.lift }; }
    from = to;
  }
  return { body: from, feet: [from, from], lift: [0, 0] };
}
function chick() {
  const g = new THREE.Group(), B = grp(g), F = '#b9bdc9';
  ball(B, F, 0.26, 0, 0.27, 0, 1, 1.15, 0.95); for (const k of [-1, 1]) { ball(g, '#4a3a44', 0.075, k * 0.11, 0.035, 0.1, 1, 0.55, 1.6); }
  const H = grp(B, 0, 0.66, 0); ball(H, '#20242f', 0.21, 0, 0, 0); ball(H, '#f6f4ea', 0.175, 0, -0.035, 0.07, 1.05, 0.9, 0.9); rod(H, '#20242f', [0, -0.06, 0.2], [0, -0.09, 0.35], 0.05, 0.008);
  const eyes = [-1, 1].map((k) => eye(H, [k * 0.09, 0.02, 0.195], 0.062, [k * 0.1, 0, 1]));
  return { g, B, H, eyes };
}
function penguin() {
  const Root = new THREE.Group(), G = grp(Root), P = [penguinBody(), penguinBody()]; G.rotation.y = 0.55;
  const Y = 0.42, set = grp(G); set.userData.detached = true;
  bx(set, '#1c4a86', 1.7, 0.1, 1.5, 0, 0.05, 0.15);
  for (const s of [-1, 1]) { bx(set, '#8fd0ec', 1.75, Y - 0.08, 2.3, s * 1.66, (Y - 0.08) / 2, -0.05); bx(set, '#e8fbff', 1.75, 0.08, 2.3, s * 1.66, Y - 0.04, -0.05); }
  bx(set, '#c4ecfb', 1.66, 0.11, 0.55, 0, Y - 0.055, 0);
  // a tall berg at each side to come out from behind; the chick has the right one to itself
  const BH = 2.02;
  for (const s of [-1, 1]) { bx(set, '#a6dcf2', 1.06, BH, 0.36, s * 2.03, Y + BH / 2, 0.82); bx(set, '#e8fbff', 1.1, 0.1, 0.42, s * 2.03, Y + BH, 0.82); }
  // each bird: the head comes off its shoulders on one long hinged arm-neck that ends in a hook
  const K = '#232a40', J = '#ffc23d', O = '#ff8a3d', N = 6;
  const arms = P.map((p, i) => {
    G.add(p.g); p.B.remove(p.H); G.add(p.H);
    const rods = [...Array(N - 1)].map(() => link(G, K, 0.095)), joints = [...Array(N - 1)].map((_, j) => ball(G, j ? J : K, j ? 0.125 : 0.15, 0, 0, 0));
    const hook = add(p.H, new THREE.TorusGeometry(0.19, 0.06, 10, 22, Math.PI * 1.55), O, 0.55, 0, 0);
    return { rods, joints, hook };
  });
  const C = chick(); G.add(C.g); const TOP = Y + 0.02; C.g.position.set(1.95, TOP + BH + 0.03, 0.8);
  // its reach: one long thin arm of its own, with a mitten
  const reachA = link(G, '#8d93a8', 0.06), reachB = link(G, '#8d93a8', 0.06), mitt = ball(G, '#8d93a8', 0.11, 0, 0, 0), elbow = ball(G, '#8d93a8', 0.075, 0, 0, 0);
  // the closed ring, as joints measured from the middle of the bridge: the left bird's goes over the top, the right one's under
  const CY = Y + 1.3;
  const RING = [[[-0.85, 0.02], [-0.6, 0.55], [-0.15, 0.8], [0.35, 0.74], [0.72, 0.42], [0.72, 0.02]], [[0.85, -0.02], [0.6, -0.5], [0.15, -0.68], [-0.35, -0.64], [-0.7, -0.38], [-0.7, 0.02]]];
  const A = [[0.0, 0.13, [-1.05, 0], 3], [0.74, 0.79, [-1.2, -0.85], 2], [0.79, 0.93, [-2.03, -0.85], 3]];
  const Bq = [[0.0, 0.13, [1.05, 0], 3], [0.79, 0.93, [-2.03, 0], 9]];
  return { G: Root, tick(u) {
    const paths = [route(u, [-2.03, 0], A), route(u, [2.03, 0], Bq)];
    const reach = S(0.13, 0.27, u), pull = win(0.3, 0.6), tug = sin(u * TAU * 22) * pull;
    function win(a, b) { return S(a, a + 0.04, u) * (1 - S(b - 0.04, b, u)); }
    const grab = S(0.53, 0.62, u) * (1 - S(0.76, 0.83, u)), lift = S(0.63, 0.69, u) * (1 - S(0.76, 0.83, u)), drop = S(0.66, 0.73, u);
    P.forEach((p, i) => {
      const { body, feet, lift: lf } = paths[i];
      // the left one is sent back; it turns about. Both face inward again where they are hidden
      const yaw = i ? Math.PI * (1 - S(0.94, 0.99, u)) : Math.PI * S(0.735, 0.775, u);
      const c = cos(yaw), sn = sin(yaw), rock = lf[0] - lf[1], lean = (0.22 + 0.05 * tug) * S(0.28, 0.32, u) * (1 - S(0.64, 0.68, u));
      p.g.position.set(body[0], Y, body[1]); p.g.rotation.y = yaw;
      const br = sin(u * TAU * 7);
      p.B.rotation.set(0.1 * rock, 0, lean); p.B.position.set(0, 0.012 * br + 0.04 * (lf[0] + lf[1]) + (i ? 0.14 * bump(u, 0.69, 0.75) : 0), 0);
      p.wings.forEach(({ w: q, k }) => q.rotation.set(-k * (0.16 + 0.5 * pull + 0.15 * tug * k + 0.12 * (lf[0] + lf[1]) + 0.03 * br), 0, 0.12 * rock));
      p.feet.forEach((f, j) => { const k = f.k, wx = feet[j][0] - body[0], wz = feet[j][1] - body[1], fx = wx * c - wz * sn, fz = wx * sn + wz * c + k * 0.17, up = 0.13 * lf[j];
        f.f.position.set(fx, up, fz); place(f.leg, [-0.03, 0.34, k * 0.17], [fx + 0.05, 0.07 + up, fz]); });
      // the arm-neck: folded it is an upright neck; reaching it goes out along its half of the ring
      const s = i ? -1 : 1, bob = [0, 0.012 * br, 0];
      const folded = [[0, 1.05], [-0.14, 1.27], [0.02, 1.43], [-0.12, 1.58], [0.0, 1.72], [0.1, 1.86]].map(([dx, dy]) => [body[0] + (c * dx), Y + dy + 0.012 * br + 0.04 * (lf[0] + lf[1]), body[1] - sn * dx]);
      const kk = reach * (1 - (i ? S(0.69, 0.76, u) : S(0.68, 0.75, u)));
      const limp = drop * (1 - S(0.72, 0.8, u));
      const pts = folded.map((f, j) => { const [rx, ry] = RING[i][j], w = j / (N - 1); const t = [rx + 0.04 * tug * (j > 0 && j < 5 ? 1 : 0) * s - 0.0, CY + ry - (i ? 0.0 : 0), (i ? 0.14 : -0.14) * (j ? 1 : 0.3)];
        const q = L3(f, t, j ? S(0, 1, kk) : 0); q[1] += 0.35 * sin(Math.PI * kk) * w * (i ? -0.3 : 1);
        if (j === 0) return q; q[1] -= (i ? 0.15 : 0.45) * limp * w * (1 - w) * 4; return q; });
      // the chick takes the left one's head and lifts it out of the ring
      if (!i && lift > 0) for (let j = 2; j < N; j++) { const w = (j - 1) / (N - 2); pts[j][1] += 0.62 * lift * w * (1 - 0.4 * S(0.7, 0.76, u)); pts[j][0] += 0.12 * lift * w; }
      arms[i].rods.forEach((r, j) => place(r, pts[j], pts[j + 1])); arms[i].joints.forEach((o, j) => o.position.set(...pts[j]));
      const end = pts[N - 1], prev = pts[N - 2];
      p.H.position.set(...end);
      // folded it looks ahead; hooked its beak points down the last link, so the hook closes round the other's arm
      const fwd = yaw, aim = i ? Math.PI / 2 : -Math.PI / 2, on = S(0.6, 1, kk) * (1 - (i ? 0 : lift));
      p.H.rotation.set(0, on > 0.5 ? 0 : fwd, on > 0.5 ? aim * S(0.5, 1, on) : 0.15 * sin(u * TAU * 4));
      arms[i].hook.position.set(L(0.3, 0.42, kk), 0, 0); arms[i].hook.scale.setScalar(L(0.55, 1, kk)); arms[i].hook.rotation.z = -Math.PI * 0.78;
      p.eyes.forEach((e) => { e.scale.y = blink(u, 10, 0.1, 0.29, 0.5, 0.9) * (1 + 0.35 * pull + 0.3 * bump(u, 0.69, 0.76)); });
    });
    // the chick on its berg watches them pull, then reaches down, takes hold and hauls one head up
    const hop = bump(u, 0.5, 0.55) + bump(u, 0.73, 0.78);
    C.g.position.y = TOP + BH + 0.03 + 0.12 * hop; C.B.scale.set(1, 1 + 0.02 * sin(u * TAU * 9) - 0.1 * bump(u, 0.47, 0.5), 1);
    C.H.rotation.set(0.25, -0.5 - 0.4 * sin(u * TAU * 7) * win(0.3, 0.5), 0);
    C.eyes.forEach((e) => { e.scale.y = blink(u, 10, 0.08, 0.4, 0.95); });
    const from = [1.83, C.g.position.y + 0.32, 0.7], head = P[0].H.position, hold = [head.x + 0.14, head.y + 0.2, head.z];
    const hand = L3([1.72, C.g.position.y + 0.24, 0.72], hold, grab), mid = L3(from, hand, 0.5); mid[1] += 0.3;
    place(reachA, from, mid); place(reachB, mid, hand); elbow.position.set(...mid); mitt.position.set(...hand);
  } };
}

sketch('horse-vmm', horse, 1.7, 0.95, 0, 6);
sketch('trapdoor-spider-ring-1', spider, 1.45, 0.95, 0, 7);
sketch('woodlouse-ring-1', louse, 1.65, 0.82, 0, 8);
sketch('octopus-drivers', octoDrivers, 1.62, 0.8, 0, 6);
sketch('octopus-kernel-block', octoBlock, 1.65, 1.02, 0, 7);
sketch('octopus-ring-3', octoRing3, 1.4, 0.55, 0, 7);
sketch('octopus-uarch', octoUarch, 1.82, 0.7, 0, 8);
sketch('axolotl-me-minix-user', axolotl, 1.62, 0.55, 0, 8);
sketch('nautilus-me-minix-kern', nautilus, 1.6, 0.95, 0, 8);
sketch('penguin-me-minix-kern', penguin, 2.22, 1.42, 0, 10);

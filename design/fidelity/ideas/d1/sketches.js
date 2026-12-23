// Set d1: symbols and effects for critters of application and bytecode. Each starts from the critter's own code.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline, tick, cross, star, arrow, burst, pop, show } from '../lib/signs.js';
// screen coordinates (x right, z towards the camera) to the world's
const scr = (x, y, z) => [0.852 * x + 0.523 * z, y, -0.523 * x + 0.852 * z];

{ // ======== from c0
// ---- motion
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0);
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const frac = (v) => v - Math.floor(v);
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.018, c + 0.018, u)), 0);
// ---- parts
const free = (o) => { o.userData.detached = true; return o; };
const show = (o, k) => { o.visible = k > 0.01; o.scale.setScalar(max(0.001, k)); };
const own = (mesh) => { mesh.material = mesh.material.clone(); return mesh.material; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 10), c, x, y, z);
const torus = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const eye = (p, x, y, z, r) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * 0.35, 0, s * r * 0.55); return g; };
const stage = (yaw = 0) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
function door() {
  const { G, R } = stage(0.45), JAMB = '#b0362f', LEAF = '#2fa8a0', BR = '#ffd25a';
  const body = grp(R, -0.15, 0, 0);
  bx(body, JAMB, 0.18, 1.72, 0.28, -0.53, 0.86, 0); bx(body, JAMB, 0.18, 1.72, 0.28, 0.53, 0.86, 0); bx(body, JAMB, 1.3, 0.18, 0.32, 0, 1.79, 0); bx(body, '#6a2a26', 0.88, 0.07, 0.3, 0, 0.035, 0); bx(body, '#141826', 0.88, 1.66, 0.03, 0, 0.87, -0.12);
  const hinge = grp(body, -0.43, 0.08, 0.06), leaf = grp(hinge, 0.43, 0, 0);
  bx(leaf, LEAF, 0.84, 1.6, 0.1, 0, 0.8, 0); bx(leaf, '#cdeeff', 0.46, 0.34, 0.12, 0, 1.28, 0); ball(leaf, BR, 0.075, 0.28, 0.82, 0.09);
  ball(body, '#39405a', 0.22, 0, 1.91, 0.02, 1, 0.6, 1);
  const lamp = ball(body, '#ffffff', 0.25, 0, 2.08, 0.04), lm = own(lamp);
  const pupil = ball(body, INK, 0.095, 0.02, 2.08, 0.27), brow = bx(body, '#39405a', 0.5, 0.11, 0.16, 0, 2.32, 0.22);
  const foot = free(grp(body)), sole = grp(foot); ball(sole, BR, 0.23, 0, -0.04, 0, 1, 1.2, 0.6); ball(sole, '#fff0b0', 0.13, 0, -0.07, 0.11, 1, 1.25, 0.45);
  for (const [x, y, r] of [[-0.16, 0.3, 0.11], [0.02, 0.35, 0.08], [0.16, 0.3, 0.072], [0.26, 0.21, 0.064]]) { ball(sole, BR, r, x, y, 0); ball(sole, '#fff0b0', r * 0.5, x, y, r * 0.8, 1, 1, 0.5); }
  const thigh = link(foot, '#c98a1a', 0.09), shin = link(foot, '#c98a1a', 0.08), knee = ball(foot, '#c98a1a', 0.115, 0, 0, 0);
  for (const x of [-0.53, 0.53]) ball(body, '#39405a', 0.13, x, 0.07, 0.02, 1.25, 0.6, 1.4);
  const lines = [0, 1, 2].map((i) => { const o = free(rod(body, '#fff3b0', [0, -0.11, 0], [0, 0.11, 0], 0.035)); return o; });
  const disk = face(G, ...scr(0.92, 1.5, 0.5));
  outline(disk, '#5b7cff', [[-0.45, 0.45], [0.27, 0.45], [0.45, 0.27], [0.45, -0.45], [-0.45, -0.45]]);
  bx(disk, '#f4f6ff', 0.56, 0.36, 0.05, 0, -0.2, 0.08); for (const y of [-0.13, -0.27]) bx(disk, '#8b95ad', 0.4, 0.05, 0.03, 0, y, 0.11);
  bx(disk, '#c9d2e6', 0.44, 0.28, 0.05, -0.04, 0.28, 0.08); bx(disk, '#2b3566', 0.12, 0.2, 0.03, 0.07, 0.28, 0.11);
  const done = face(G, ...scr(1.08, 1.2, 0.85)); tick(done, '#59e05a', 0.85);
  const OFF = new THREE.Color('#4a5068'), ON = new THREE.Color('#ff9a1f');
  const mix = (p, q, k) => p.map((v, i) => L(v, q[i], k));
  return { G, tick(u) {
    // open; swings to; the foot jumps in; it bounces wide, wavers, thinks; the foot goes home; it shuts; it opens again
    const a = kf(u, [0.08, 1.15], [0.12, 1.3], [0.22, 0.5], [0.25, 0.5], [0.31, 1.3], [0.37, 0.9], [0.43, 1.1], [0.5, 1.02], [0.64, 1.02], [0.7, 1.2], [0.78, 0], [0.8, 0.12], [0.82, 0], [0.88, 0], [0.98, 1.15]);
    hinge.rotation.y = -a;
    const kick = S(0.18, 0.225, u) * (1 - S(0.55, 0.66, u));
    const tgt = [0.31, 0.5, 0.62], restF = [0.45, 0.18, 0], hip = [0.4, 0.1, 0.02];
    const ankle = mix(restF, tgt, kick), kn = mix(hip, [0.9, 0.2, 0.42], kick);
    sole.position.set(...ankle); sole.scale.setScalar(max(0.001, 1.15 * S(0, 0.45, kick))); sole.rotation.z = -0.15 + 0.45 * hump(0.22, 0.32, u) + 0.2 * hump(0.45, 0.55, u);
    place(thigh, hip, kn); place(shin, kn, ankle); knee.position.set(...kn); foot.visible = kick > 0.03;
    const glare = win(0.23, 0.27, 0.34, 0.4, u), think = win(0.4, 0.45, 0.6, 0.66, u), shut = win(0.77, 0.8, 0.88, 0.93, u);
    const saved = S(0.48, 0.52, u) * (1 - S(0.9, 0.95, u));
    show(disk, pop(0.24, 0.7, u)); disk.position.y = 1.5 + 0.07 * sin(u * TAU * 7); show(done, pop(0.48, 0.7, u, 0.04));
    lm.color.copy(ON).lerp(OFF, max(shut, saved)); lamp.scale.setScalar(1 + 0.3 * glare);
    pupil.position.set(0.02 + 0.13 * think * sin((u - 0.4) * TAU * 6), 2.08 - 0.03 * glare + 0.06 * think, 0.27 + 0.07 * glare); pupil.scale.y = max(0.06, min(blink(u, 0.06, 0.52, 0.96), 1 - shut));
    brow.position.y = 2.345 - 0.12 * glare + 0.012 * think - 0.22 * shut; brow.rotation.z = -0.38 * glare + 0.25 * think;
    lines.forEach((o, i) => { const an = -0.5 + i * 0.55; o.position.set(1.0 * cos(an) - 0.1 + 0.05, 0.75 + 0.55 * sin(an), 0.75); o.rotation.z = an - PI / 2; show(o, hump(0.215, 0.3, u)); });
    body.scale.set(1 + 0.04 * hump(0.775, 0.82, u), 1 - 0.05 * hump(0.775, 0.82, u) + 0.008 * sin(u * TAU * 4), 1); body.rotation.z = 0.04 * hump(0.23, 0.35, u) * sin(u * TAU * 22);
  } };
}
sketch('unsaved-door-application--sign', door, 1.34, 1.16, 0, 7);
// ================================================================ application: the sloth and the flower
const SL = '#b59a78', SLD = '#7d6350', FACE = '#f6ead0', MASK = '#4a2f2a';
function slothHead(p) {
  const H = grp(p); ball(H, SL, 0.32, 0, 0, 0); ball(H, FACE, 0.28, 0.1, -0.01, 0, 0.8, 0.95, 1.05); ball(H, INK, 0.065, 0.33, -0.03, 0, 1, 0.8, 1.4); const mouth = ball(H, MASK, 0.07, 0.3, -0.16, 0, 0.5, 0.25, 1.2);
  const eyes = [-1, 1].map((s) => { ball(H, MASK, 0.11, 0.25, 0.045, s * 0.15, 0.6, 0.8, 1.35).rotation.x = s * 0.5; const o = grp(H, 0.33, 0.065, s * 0.125); ball(o, '#fff8e0', 0.07, 0, 0, 0); ball(o, INK, 0.038, 0.055, 0, 0); return o; });
  return { H, mouth, eyes };
}
/** shoulder, elbow, hand: the elbow bends toward `bend`; two curled claws at the hand */
function arm(p, len, r = 0.1) {
  const a = link(p, SL, r, r * 0.85), b = link(p, SL, r * 0.85, r * 0.75), h = ball(p, SL, r, 0, 0, 0), k = ball(p, SL, r * 0.9, 0, 0, 0), c = grp(p);
  ball(c, SL, r * 1.1, 0, 0, 0); for (const z of [-1, 0, 1]) tube(c, FACE, [[0, 0, z * 0.035], [0.05, 0.14, z * 0.065], [0.18, 0.08, z * 0.085]], 0.028);
  return { c, set(H, F, bend) { const d = new THREE.Vector3(...F).sub(new THREE.Vector3(...H)), l = d.length(), mid = new THREE.Vector3(...H).addScaledVector(d, 0.5), n = new THREE.Vector3(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); place(a, H, K); place(b, K, F); h.position.set(...H); k.position.set(...K); c.position.set(...F); } };
}
function sloth() {
  const { G, R } = stage(-0.08), W = grp(R);
  bx(W, '#dfe3ee', 2.3, 2.05, 0.08, 0, 1.2, -0.55); bx(W, '#2f5597', 2.3, 0.26, 0.5, 0, 2.32, -0.25); bx(W, '#2f5597', 2.3, 0.12, 0.5, 0, 0.14, -0.15);
  for (const [i, c] of ['#e0604f', '#e6b84a', '#6cc06a'].entries()) ball(W, c, 0.075, -0.97 + i * 0.19, 2.32, 0.08);
  const P = grp(W, -0.38, 2.24, 0.08), B = grp(P, 0, -0.95, 0); B.scale.setScalar(1.15);
  ball(B, SL, 0.42, 0, 0, 0, 0.95, 1.15, 0.85); ball(B, FACE, 0.3, 0.06, -0.08, 0.14, 0.85, 1, 0.8);
  const hold = arm(W, 1.15), reach = arm(W, 1.55), legs = [-1, 1].map(() => arm(W, 0.62));
  const h = slothHead(B); h.H.position.set(0.08, 0.58, 0.22); h.H.rotation.y = -1.2;
  const flower = free(grp(W)); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; ball(flower, '#ff4a5e', 0.16, cos(a) * 0.16, sin(a) * 0.16, 0, 1, 1, 0.45); } ball(flower, '#ffe04a', 0.095, 0, 0, 0.06);
  const stem = link(W, '#3f9a58', 0.035), leaf = ball(W, '#57b86e', 0.1, 0, 0, 0, 1.5, 0.5, 0.7);
  const jolts = [-1, 1].map((s) => { const g = free(grp(R)); for (const d of [0, 0.16]) tube(g, '#ffffff', [[s * d, 0.22, 0], [s * (d + 0.08), 0, 0], [s * d, -0.22, 0]], 0.032); return g; });
  const HOME = [0.76, 0.98, 0.14];
  const glass = face(R, 1.87, 1.05, 0.55), spin = grp(glass), WD = '#e08a3c', SAND = '#ffd23e', H = 0.37;
  for (const s of [-1, 1]) { bx(spin, WD, 0.62, 0.11, 0.2, 0, s * (H + 0.05), 0); outline(spin, '#bfe9ff', [[-0.25, s * H], [0.25, s * H], [0.04, 0], [-0.04, 0]]); }
  const tri = (up) => { const g = grp(spin, 0, up ? 0 : -H, 0.09); outline(g, SAND, up ? [[0, 0], [0.21, H - 0.04], [-0.21, H - 0.04]] : [[-0.22, 0], [0.22, 0], [0, H - 0.04]]); return g; };
  const top = tri(true), pile = tri(false), grain = bx(spin, SAND, 0.045, H, 0.03, 0, -H / 2, 0.09);
  const ding = face(R, 1.87, 1.05, 0.8), ring = burst(ding, 8, (g) => star(g, '#fff6a8', 0.24, 0, 0, 4, 0.13), 0.55);
  const world = (o, q) => { o.updateWorldMatrix(true, false); W.updateWorldMatrix(true, false); return W.worldToLocal(o.localToWorld(new THREE.Vector3(...q))).toArray(); };
  return { G, tick(u) {
    const shake = win(0.27, 0.3, 0.37, 0.42, u), br = sin(u * TAU * 4);
    W.position.x = 0.1 * shake * sin(u * TAU * 26);
    P.rotation.z = 0.11 * shake * sin(u * TAU * 26 - 1.6) + 0.025 * sin(u * TAU * 2);
    hold.set(world(B, [-0.3, 0.32, 0]), [-0.95, 2.26, 0.2], [-1, -0.2, 0.3]); hold.c.rotation.z = 0.2;
    // reach, very slowly; the shake sends the hand home; reach again, all the way; bring it to the face; munch
    const try1 = kf(u, [0.04, 0], [0.27, 0.78], [0.3, 0.8], [0.36, 0]), try2 = kf(u, [0.44, 0], [0.66, 1]), t = max(try1 * (u < 0.4 ? 1 : 0), try2);
    const bring = S(0.69, 0.79, u), back = S(0.87, 0.995, u);
    const rest = [0.3, 0.86, 0.45], grab = [HOME[0] - 0.06, HOME[1] - 0.04, HOME[2] + 0.08], face = [0.16, 1.55, 0.62];
    let tip = rest.map((v, i) => L(v, grab[i], t)); tip = tip.map((v, i) => L(v, face[i], bring)); tip = tip.map((v, i) => L(v, rest[i], back));
    tip[1] += 0.12 * sin(PI * min(1, t)) * (1 - bring);
    reach.set(world(B, [0.32, 0.28, 0.1]), tip, [0.1, -0.25, 1]); reach.c.rotation.z = -1.3;
    legs.forEach((l, i) => { const s = i ? 1 : -1; l.set(world(B, [s * 0.2, -0.36, 0.08]), world(B, [s * 0.34, -0.66 + 0.025 * br, 0.3]), [s, 0, 0.5]); l.c.rotation.z = PI; });
    const munch = win(0.79, 0.81, 0.88, 0.9, u), surprise = win(0.28, 0.31, 0.38, 0.43, u);
    h.H.rotation.z = -0.22 * t * (1 - bring) + 0.14 * surprise + 0.06 * sin(u * TAU * 24) * munch; h.H.position.y = 0.58 + 0.012 * br;
    const open = 0.55 + 0.65 * surprise - 0.4 * win(0.7, 0.76, 0.9, 0.94, u); h.eyes.forEach((e) => { e.scale.set(1, max(0.12, open * blink(u, 0.14, 0.52)), 1); });
    h.mouth.scale.y = 0.25 + 0.8 * surprise + 0.55 * munch * Math.abs(sin(u * TAU * 24));
    // the flower goes with the hand once picked, is eaten, and another grows
    const picked = S(0.66, 0.7, u), eaten = S(0.79, 0.88, u), grow = S(0.88, 1, u);
    const sway = 0.025 * sin(u * TAU * 3);
    const tall = kf(u, [0.67, HOME[1] - 0.04], [0.76, 0.55], [0.88, 0.55], [0.99, HOME[1] - 0.04]);
    const pos = [L(HOME[0] + sway, tip[0] + 0.04, picked), L(HOME[1], tip[1] + 0.12, picked), L(HOME[2], tip[2] + 0.08, picked)];
    if (u > 0.885) { flower.position.set(HOME[0] + sway, tall + 0.04, HOME[2]); show(flower, grow); } else { flower.position.set(...pos); show(flower, 1 - eaten); }
    place(stem, [0.78, 0.18, 0.1], [HOME[0] + sway, tall, HOME[2] - 0.05]); leaf.position.set(0.89, 0.45, 0.12);
    const left = u < 0.29 ? 1 - 0.55 * S(0.03, 0.29, u) : u < 0.4 ? L(0.45, 1, S(0.3, 0.38, u)) : u < 0.86 ? 1 - S(0.4, 0.66, u) : S(0.9, 0.97, u);
    spin.rotation.z = TAU * S(0.29, 0.39, u) + TAU * S(0.88, 0.98, u);
    show(top, max(0, Math.sqrt(left) - 0.02)); show(pile, Math.sqrt(1 - left)); grain.visible = (u > 0.04 && u < 0.27) || (u > 0.41 && u < 0.65);
    glass.scale.setScalar(1.1 + 0.14 * hump(0.65, 0.72, u)); ring(S(0.65, 0.8, u));
    jolts.forEach((g, i) => { g.position.set((i ? 1.32 : -1.32), 1.9, 0.3); show(g, shake); });
  } };
}
sketch('sloth-application--sign', sloth, 1.72, 1.31, 0, 7);
function peephole() {
  // one brass window on two legs, seen face on; an up arrow and a down arrow sit on its sill; it squeezes them together and they cancel
  const { G, R } = stage(0.55), BRASS = '#e8b84a', DK = '#6a4020', LEG = '#cfd8ee';
  const W = grp(R);
  const sill = bx(W, BRASS, 1, 0.14, 0.34, 0, 0, 0), top = bx(W, BRASS, 1, 0.14, 0.2, 0, 0, 0);
  const posts = [-1, 1].map((s) => ({ s, post: bx(W, BRASS, 0.14, 1.14, 0.2, 0, 0, 0), leg: link(W, LEG, 0.075), foot: ball(W, '#8f9bc0', 0.11, 0, 0, 0, 1.4, 0.65, 1.3) }));
  const eyes = [-1, 1].map((s) => { const e = grp(W, s * 0.22, 0, 0.02); ball(e, PALE, 0.15, 0, 0, 0); return { e, pupil: ball(e, INK, 0.075, 0, 0, 0.12) }; });
  const pair = [['#ff6a24', PI / 2, -1], ['#3f86ff', -PI / 2, 1]].map(([c, turn, s]) => { const g = free(grp(R)); arrow(g, c, 0.8).rotation.z = turn; return { g, s, up: -s }; });
  const poof = face(R, 0, 0.88, 0.4), bits = burst(poof, 11, (g, i) => { star(g, ['#ffb020', '#ffffff', '#6fb0ff'][i % 3], 0.34, 0, 0, 4, 0.13); }, 1.05);
  return { G, tick(u) {
    const squeeze = S(0.32, 0.52, u) * (1 - S(0.58, 0.68, u)), hop = hump(0.64, 0.76, u), br = sin(u * TAU * 4);
    const half = L(0.82, 0.51, squeeze), lift = 0.2 * hop; W.position.x = 0.007 * sin(u * TAU);
    sill.position.set(0, 0.33 + lift, 0); top.position.set(0, 1.47 + lift, 0); sill.scale.x = top.scale.x = 2 * half + 0.14;
    posts.forEach(({ s, post, leg, foot }) => { post.position.set(s * (half + 0.07), 0.9 + lift, 0); const f = [s * (half + 0.16), 0.07 + lift * 0.6, 0.04]; place(leg, [s * (half + 0.07), 0.35 + lift, 0], f); foot.position.set(...f); });
    const look = win(0.08, 0.12, 0.17, 0.21, u) * -1 + win(0.19, 0.23, 0.28, 0.32, u), shut = win(0.45, 0.49, 0.55, 0.6, u);
    eyes.forEach(({ e, pupil }) => { e.scale.y = max(0.12, min(blink(u, 0.02, 0.92), 1 - 0.88 * shut, 1 - 0.7 * hop)); e.position.y = 1.52 + 0.14 * e.scale.y + lift; pupil.position.set(0.06 * look, -0.05, 0.12); });
    // the pair: there at the start, pressed together, gone in the burst, and a new pair drops in from the top
    const drop = S(0.8, 0.9, u), there = u < 0.5 ? 1 : u < 0.8 ? 0 : S(0.8, 0.84, u);
    pair.forEach(({ g, s, up }) => { const x = min(0.42, half - 0.255), nudge = 0.06 * up * (hump(0.2, 0.28, u) + hump(0.28, 0.36, u));
      g.position.set(s * x, 0.85 + lift + nudge + (u >= 0.8 ? 0.2 * (1 - drop * drop) : 0), 0); show(g, there); });
    bits(S(0.47, 0.72, u)); poof.scale.setScalar(0.25 + 0.75 * S(0.47, 0.57, u));
  } };
}
sketch('peephole-frame-bytecode--sign', peephole, 1.2, 0.95, 0, 5);
function tongs() {
  const { G, R } = stage(0.55), WOOD = '#d79a52', DK = '#7a4a2a', BRASS = '#f0c24a', CUP = '#8b95ad';
  const nut = (r) => { const g = free(grp(R)); ball(g, '#c8803c', r, 0, 0, 0, 1, 1.05, 1); ball(g, '#7a4a26', r * 0.95, 0, r * 0.45, 0, 1.08, 0.6, 1.08); rod(g, '#7a4a26', [0, r * 0.9, 0], [r * 0.25, r * 1.35, 0], r * 0.12); return g; };
  const small = [nut(0.18), nut(0.18)], big = nut(0.36);
  const sum = face(R, 0, 0.62, 0.3); outline(sum, '#7dff6a', [[-0.08, 0.3], [0.08, 0.3], [0.08, 0.08], [0.3, 0.08], [0.3, -0.08], [0.08, -0.08], [0.08, -0.3], [-0.08, -0.3], [-0.08, -0.08], [-0.3, -0.08], [-0.3, 0.08], [-0.08, 0.08]], 0.9);
  const flash = face(R, 0, 0.45, 0.6), rays = burst(flash, 10, (g, i) => star(g, i % 2 ? '#fff6a8' : '#ffd23e', 0.3, 0, 0, 4, 0.13), 0.7, 0, -0.2, Math.PI + 0.2);
  const gleam = face(R, 0, 0.8, 1.0), shine = burst(gleam, 7, (g) => star(g, '#fff6a8', 0.26, 0, 0, 4, 0.13), 0.6);
  const T = grp(R);
  const legs = [-1, 1].map((s) => { const rail = link(T, WOOD, 0.085, 0.105), grip = link(T, DK, 0.115, 0.115), cup = grp(T);
    bx(cup, CUP, 0.1, 0.46, 0.46, s * 0.21, 0.23, 0); bx(cup, CUP, 0.22, 0.08, 0.46, s * 0.12, 0.465, 0); for (const z of [-0.23, 0.23]) bx(cup, CUP, 0.22, 0.46, 0.06, s * 0.12, 0.23, z);
    return { s, rail, grip, cup }; });
  const hinge = grp(T); rod(hinge, BRASS, [0, 0, -0.17], [0, 0, 0.17], 0.16); ball(hinge, DK, 0.07, 0, 0, 0.19);
  const neck = grp(hinge, 0, 0.12, 0); rod(neck, BRASS, [0, 0, 0], [0, 0.18, 0], 0.045);
  const cap = grp(neck, 0, 0.24, 0); rod(cap, '#e0473a', [0, 0.08, 0], [0, -0.1, 0], 0.07, 0.21); ball(cap, '#fff6b0', 0.095, 0, -0.12, 0);
  return { G, tick(u) {
    const come = S(0.04, 0.24, u), leave = S(0.82, 0.98, u), tx = L(L(-0.24, 0, come), -0.24, leave);
    const walking = win(0.04, 0.08, 0.2, 0.24, u) + win(0.82, 0.85, 0.95, 0.98, u), cyc = (tx + 0.24) / 0.24 * TAU;
    const look = win(0.25, 0.28, 0.31, 0.33, u) * -1 + win(0.31, 0.34, 0.37, 0.39, u), wind = win(0.37, 0.42, 0.43, 0.46, u);
    const clap = S(0.44, 0.47, u) * (1 - S(0.51, 0.55, u)), bang = hump(0.465, 0.52, u), amazed = win(0.56, 0.6, 0.63, 0.67, u);
    const again = 0, bang2 = 0;
    const swing = L(L(L(L(0.74, 0.94, wind), 0.05, clap), 0.84, amazed), 0.05, again) + 0.012 * sin(u * TAU * 5);
    // the two nuts are squeezed together and turn into one; the jaws never go further in than the surface of what they hold
    // the exchange takes a few pictures: the two close up into the one, and later the one parts into the two
    const made = S(0.455, 0.53, u), away = S(0.69, 0.79, u), k = u < 0.79 ? made : 0;
    const hasBig = k > 0.02, twins = k < 0.98 && !(u > 0.6 && u < 0.8);
    const size = L(0.5, 1, k);
    const need = hasBig && away < 0.3 ? 0.36 * size - 0.03 : (u > 0.4 && u < 0.6 ? 0.3 : 0);
    const spread = max(swing, need);
    const hy = 1.34 - 0.14 * wind + 0.1 * clap - 0.07 * (bang + bang2) + 0.1 * again + 0.12 * amazed + 0.05 * Math.abs(sin(cyc)) * walking;
    T.position.x = tx - 0.04 * amazed; T.rotation.z = 0;
    hinge.position.set(0, hy, 0); neck.rotation.z = -0.6 * look + 0.1 * sin(u * TAU * 30) * hump(0.47, 0.58, u) + 0.25 * amazed;
    legs.forEach(({ s, rail, grip, cup }, i) => {
      const lift = 0.16 * max(0, sin(cyc + i * PI)) * walking + 0.14 * (bang + bang2);
      const fx = s * (spread + 0.04); cup.position.set(fx, lift, 0); const top = [fx + s * 0.2, lift + 0.44, 0];
      place(rail, top, [s * 0.05, hy, 0]); place(grip, top, [L(top[0], 0, 0.34), L(top[1], hy, 0.34), 0]);
    });
    // the small ones ride just inside the jaws
    const x = min(0.3, max(0.18, spread - 0.13)) * (1 - 0.5 * k);
    const drop = S(0.8, 0.9, u), fresh = u >= 0.8 ? S(0.8, 0.83, u) : 1;
    small.forEach((g, i) => { g.position.set((i ? 1 : -1) * x, 0.19 + (u >= 0.8 ? 0.5 * (1 - drop * drop) + 0.08 * hump(0.9, 0.96, u) : 0), 0.02); show(g, twins ? (1 - 0.4 * k) * fresh : 0); });
    show(sum, u < 0.6 ? pop(-0.1, 0.47, u) : pop(0.87, 1.2, u)); rays(S(0.47, 0.62, u)); shine(S(0.72, 0.86, u));
    big.position.set(0.04 * amazed, L(0.19, 0.37, k) + 0.2 * hump(0.55, 0.65, u) + 0.5 * away, 0.02 + 1.0 * away); show(big, hasBig ? size * (1 + 0.1 * hump(0.56, 0.65, u)) * (1 - S(0.72, 0.79, u)) : 0);
  } };
}
sketch('sum-nutcracker-bytecode--sign', tongs, 1.26, 0.9, 0, 7);
function toad() {
  const { G, R } = stage(-0.1), SK = '#8fa83c', DK = '#647a28', BEL = '#e8dfa0';
  const T = grp(R), B = grp(T, 0, 0.36, 0);
  ball(B, SK, 0.45, 0, 0, 0, 1.15, 0.75, 1); ball(B, BEL, 0.34, 0.2, -0.07, 0, 0.9, 0.75, 1.05);
  for (const [x, y, z] of [[-0.25, 0.27, 0.25], [-0.4, 0.14, -0.2], [-0.05, 0.3, -0.3], [-0.38, 0.05, 0.36]]) ball(B, DK, 0.075, x, y, z);
  const hd = grp(B, 0.3, 0.22, 0); ball(hd, SK, 0.29, 0, 0, 0, 1, 0.82, 1.15); const mouth = ball(hd, '#5a2030', 0.16, 0.2, -0.09, 0, 0.7, 0.16, 1.4);
  const eyes = [-1, 1].map((s) => { ball(hd, SK, 0.14, 0.04, 0.17, s * 0.24); return eye(hd, 0.14, 0.21, s * 0.27, 0.11); });
  const legs = [-1, 1].map((s) => ({ s, thigh: ball(T, DK, 0.2, -0.3, 0.23, s * 0.42, 1.25, 0.95, 0.65), foot: ball(T, SK, 0.11, -0.2, 0.06, s * 0.48, 2, 0.55, 1), fore: link(T, SK, 0.085), hand: ball(T, SK, 0.1, 0.45, 0.055, s * 0.3, 1.5, 0.55, 1.1) }));
  const cap = (p, col, r) => { const g = grp(p); add(g, new THREE.CylinderGeometry(r * 0.55, r * 0.9, 0.2, 18), col, 0, 0.1, 0); add(g, new THREE.CylinderGeometry(r * 1.2, r * 1.2, 0.045, 18), col, 0, 0.012, 0); ball(g, '#fff0da', 0.05, 0, 0.215, 0); return g; };
  // three caps ride on its head; the fourth is its own thing on the floor
  const stack = [['#e8483c', 0.25], ['#3f8fe0', 0.23], ['#ffc53d', 0.21]].map(([c, r], i) => cap(hd, c, r));
  const fourth = free(cap(R, '#c264e0', 0.22));
  const tongue = free(link(R, '#f0607a', 0.04));
  const achoo = face(R, 0, 0, 0.3), spray = burst(achoo, 11, (g, i) => { const a = -0.55 + 1.5 * i / 10; bx(g, i % 2 ? '#ffffff' : '#9fdcff', i % 2 ? 0.34 : 0.22, 0.085, 0.05, 0, 0, 0).rotation.z = a; }, 1.05, 0, -0.55, 0.95);
  const HOME = -0.58, AT = -0.16, CX = 0.88;
  const at = (o, x, y, z) => { G.updateMatrixWorld(true); return R.worldToLocal(o.localToWorld(new THREE.Vector3(x, y, z))); };
  return { G, tick(u) {
    const h1 = S(0.05, 0.16, u), h2 = S(0.84, 0.97, u), x = L(L(HOME, AT, h1), HOME, h2), air = sin(PI * h1) + sin(PI * h2);
    T.position.set(x, 0.34 * air, 0);
    const squat = hump(0.02, 0.07, u) + hump(0.15, 0.21, u) + hump(0.81, 0.86, u) + hump(0.95, 1, u), sniff = win(0.51, 0.59, 0.6, 0.62, u), sneeze = hump(0.61, 0.68, u);
    B.scale.set(1 + 0.08 * squat, 1 - 0.14 * squat + 0.1 * sniff + 0.012 * sin(u * TAU * 6), 1); B.position.y = 0.36 - 0.03 * squat + 0.04 * sniff; B.rotation.z = 0.2 * sin(TAU * h1) * (u < 0.2 ? 1 : 0) + 0.22 * sniff - 0.28 * sneeze;
    hd.rotation.z = 0.22 * sniff - 0.3 * sneeze;
    mouth.scale.y = 0.16 + 0.7 * win(0.25, 0.28, 0.33, 0.36, u) + 0.9 * sneeze;
    eyes.forEach((e) => { e.scale.y = max(0.1, min(blink(u, 0.1, 0.47, 0.79), 1 - 0.9 * max(sniff, sneeze))); });
    legs.forEach(({ s, thigh, foot, fore, hand }) => { thigh.position.set(-0.3 - 0.08 * air, 0.23 - 0.05 * air, s * 0.42); foot.position.set(-0.2 - 0.3 * air, 0.062 + 0.0 * air, s * 0.48); foot.rotation.z = -0.6 * min(1, air); hand.position.set(0.45 + 0.08 * air, 0.056 + 0.1 * air, s * 0.3); place(fore, hand.position.toArray(), [0.28, B.position.y - 0.08, s * 0.26]); });
    const n = stack.length;
    stack.forEach((c, i) => { const lag = 0.035 * sin(u * TAU * 6 - i * 0.7) * (0.4 + 0.3 * i); c.position.set(-0.06 + lag * 0.5 - 0.05 * sneeze * i, 0.23 + i * 0.2 + 0.07 * i * (hump(0.16, 0.24, u) + hump(0.96, 1, u)) + 0.04 * sneeze * i, 0); c.rotation.z = lag + 0.14 * sin(u * TAU * 16) * hump(0.63, 0.78, u) * (i / 2); });
    // the fourth cap: the tongue lifts it onto the top; the sneeze sends that one, and only that one, back
    const lift = S(0.31, 0.43, u), fly = S(0.63, 0.77, u);
    const top = at(hd, -0.06, 0.23 + n * 0.2, 0), rest = new THREE.Vector3(CX, 0, 0.05);
    if (u < 0.31) fourth.position.copy(rest); else if (u < 0.63) { fourth.position.lerpVectors(rest, top, lift); fourth.position.y += 0.35 * sin(PI * lift); }
    else { fourth.position.lerpVectors(top, rest, fly); fourth.position.y += 0.6 * sin(PI * fly) + 0.08 * hump(0.77, 0.82, u); }
    fourth.rotation.z = TAU * S(0.63, 0.77, u) * -1;
    const mw = at(hd, 0.27, -0.1, 0), reach = S(0.26, 0.31, u) * (1 - S(0.42, 0.46, u));
    const tip = mw.clone().lerp(fourth.position.clone().add(new THREE.Vector3(0, 0.08, 0.12)), reach);
    place(tongue, mw.toArray(), tip.toArray()); tongue.visible = reach > 0.05; tongue.scale.x = tongue.scale.z = max(0.001, min(1, reach * 4));
    achoo.position.set(mw.x + 0.12, mw.y, mw.z + 0.3); spray(S(0.62, 0.77, u));
  } };
}
sketch('hat-toad-bytecode--sign', toad, 1.15, 0.8, 0, 7);
}

{ // ======== from b1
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
  // the comment marks squeezed out of the rollers: a speech bubble each, which bursts
  const notes = [0, 1].map(() => { const n = face(G, 0, 0, 0); outline(n, '#ffd84a', [[-0.5, 0.36], [0.5, 0.36], [0.5, -0.2], [-0.08, -0.2], [-0.36, -0.46], [-0.3, -0.2], [-0.5, -0.2]]); for (const [y, w] of [[0.2, 0.72], [0.04, 0.54]]) bx(n, '#4a2a10', w, 0.08, 0.04, -0.36 + w / 2, y, 0.08); return n; });
  const pops = [0, 1].map(() => { const g = face(G, 0, 0, 0); return { g, fx: burst(g, 9, (b) => bx(b, '#ffd84a', 0.11, 0.11, 0.05, 0, 0, 0), 0.45, 0.25) }; });
  return { G, tick(u) {
    const t = u * 8;
    notes.forEach((n, i) => { const a = 2.5 + i * 1.6, k = S(a, a + 0.7, t), x = L(0.3, 0.96, k), y = L(1.22, 1.36, k) + 0.12 * sin(PI * k), z = 0.6;
      n.position.set(x, y + 0.04 * sin(t * 9), z); show(n, t > a && t < a + 1.55 ? 0.62 * over(t, a, a + 0.5) * (1 - S(a + 1.25, a + 1.55, t)) : 0); pops[i].g.position.set(0.96, 1.36, z); pops[i].fx(S(a + 1.3, a + 2.1, t)); });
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
sketch('comment-mangle-bytecode--sign', mangle, 1.14, 0.68, 0, 8);
}

{ // ======== from a2, the round the owner's page shows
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
function basset() {
  const G = new THREE.Group(), BX = 1.02;
  bx(G, '#3a3d52', 0.62, 0.1, 1.9, BX, 0.05, 0); const stripes = [...Array(7)].map(() => bx(G, '#8b8fa3', 0.62, 0.11, 0.05, BX, 0.055, 0));
  const good = loose(grp(G)); bx(good, '#7fd4ff', 0.34, 0.34, 0.34, 0, 0, 0); bx(good, '#d9f4ff', 0.36, 0.08, 0.36, 0, 0, 0);
  const tick = loose(grp(G)); rod(tick, '#2fdf5a', [-0.18, 0.02, 0], [-0.04, -0.13, 0], 0.07); rod(tick, '#2fdf5a', [-0.04, -0.13, 0], [0.22, 0.2, 0], 0.07); ball(tick, '#2fdf5a', 0.07, -0.04, -0.13, 0);
  const bad = loose(grp(G)); bx(bad, '#e0304f', 0.36, 0.36, 0.36, 0, 0, 0); for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]]) { const c = add(bad, new THREE.ConeGeometry(0.09, 0.2, 6), '#5a1030', d[0] * 0.24, d[1] * 0.24, d[2] * 0.24); c.quaternion.setFromUnitVectors(V(0, 1, 0), V(...d)); }
  const no = face(G, BX, 0.92, 0.1); cross(no, '#ff3b30', 0.82);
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
    const tk = kf(u, [[0, 0.001], [0.24, 0.001], [0.29, 1.35], [0.32, 1], [0.4, 1], [0.45, 0.001], [1, 0.001]]); tick.scale.setScalar(1.2 * tk); tick.position.set(BX, 0.75 + 0.2 * S(0.26, 0.4, u), gz);
    show(no, pop(0.57, 0.73, u));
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
sketch('hound-bytecode--sign', basset, 1.36, 0.65, 0, 7);
}

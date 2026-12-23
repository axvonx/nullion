// Set b6: twelve beings that are not animals. x is screen right, z is toward the eye (the inner group undoes the camera's yaw).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.1));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod of length 1 whose ends are moved every picture */
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** a disc facing the eye */
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 24), c, x, y, z); o.rotation.x = PI / 2; return o; };
const ring = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const stage = () => { const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55; return { Root, G }; };
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.7); e.userData.q = q; e.userData.look = (dx, dy) => q.position.set(dx * r * 0.6, dy * r * 0.6, r * 0.7); return e; };
/** its own paint, so a light can change colour without changing every part of that colour */
const own = (o) => { o.material = o.material.clone(); return o; };
const tint = (o, a, b, k) => o.material.color.set(a).lerp(new THREE.Color(b), k);

// ---- 1. the catch-up clock -------------------------------------------------------------------------------------------------
function cuckoo() {
  const { Root, G } = stage();
  const WOOD = '#a04a2a', DARK = '#5a2618', ROOF = '#2f7d5a', GOLD = '#ffcf4a';
  // the right time, on a post
  const REF = grp(G, 1.25, 0, -0.15);
  rod(REF, '#8890a8', [0, 0, 0], [0, 1.25, 0], 0.06); bx(REF, '#8890a8', 0.45, 0.07, 0.3, 0, 0.035, 0);
  disc(REF, '#8890a8', 0.45, 0.12, 0, 1.65, 0); disc(REF, PALE, 0.38, 0.04, 0, 1.65, 0.07);
  const rh = grp(REF, 0, 1.65, 0.11); bx(rh, '#e8332f', 0.07, 0.33, 0.03, 0, 0.14, 0); ball(rh, INK, 0.06, 0, 0, 0);
  // the clock
  const C = grp(G, -0.45, 0, 0), B = grp(C, 0, 0.55, 0);
  const legs = [-1, 1].map((k) => ({ k, r: link(C, GOLD, 0.045), bob: ball(C, GOLD, 0.16, 0, 0, 0, 1, 0.75, 1) }));
  bx(B, WOOD, 1.0, 1.05, 0.5, 0, 0.525, 0);
  for (const k of [-1, 1]) { const r = bx(B, ROOF, 0.75, 0.13, 0.66, k * 0.29, 1.25, 0); r.rotation.z = -k * 0.66; }
  add(B, new THREE.CylinderGeometry(0.02, 0.52, 0.34, 4), DARK, 0, 1.19, -0.02).scale.set(1, 1, 0.55);
  disc(B, DARK, 0.36, 0.06, 0, 0.4, 0.27); disc(B, PALE, 0.3, 0.04, 0, 0.4, 0.3);
  for (let i = 0; i < 4; i++) ball(B, INK, 0.03, 0.23 * sin(i * PI / 2), 0.4 + 0.23 * cos(i * PI / 2), 0.32);
  const ch = grp(B, 0, 0.4, 0.35); bx(ch, INK, 0.065, 0.26, 0.03, 0, 0.11, 0); ball(ch, INK, 0.05, 0, 0, 0);
  // eyes in the gable, the little door between them
  const eyes = [-1, 1].map((k) => eye(B, k * 0.3, 0.88, 0.25, 0.14));
  disc(B, INK, 0.13, 0.02, 0, 0.98, 0.255);
  const door = grp(B, 0.13, 0.98, 0.285); const leaf = disc(door, ROOF, 0.135, 0.03, -0.13, 0, 0);
  const arm = link(B, '#c9ced8', 0.035), bird = grp(B, 0, 0.98, 0.1);
  ball(bird, '#ff4d5e', 0.16, 0, 0, 0); const beak = add(bird, new THREE.ConeGeometry(0.075, 0.18, 8), '#ffcf4a', -0.19, 0, 0.04); beak.rotation.z = PI / 2; ball(bird, INK, 0.035, -0.08, 0.05, 0.14);
  // the curtain on its rail
  rod(B, GOLD, [-0.58, 0.77, 0.39], [0.58, 0.77, 0.39], 0.035); for (const k of [-1, 1]) { rod(B, GOLD, [k * 0.49, 0.77, 0.25], [k * 0.49, 0.77, 0.39], 0.03); ball(B, GOLD, 0.055, k * 0.58, 0.77, 0.39); }
  const cur = grp(B, 0, 0.76, 0.39); for (let i = 0; i < 7; i++) bx(cur, i % 2 ? '#5566d8' : '#3d49ad', 0.15, 0.74, 0.05, -0.45 + i * 0.15, -0.37, (i % 2) * 0.03);
  return { G: Root, tick(u) {
    const down = env(u, 0.17, 0.23, 0.56, 0.61);
    cur.scale.y = L(0.12, 1, down);
    // the right time goes round once; ours stops behind the curtain and then races after it
    const real = u, mine = u < 0.2 ? u : u < 0.66 ? 0.2 : u < 0.86 ? L(0.2, u, S(0.66, 0.86, u)) : u;
    rh.rotation.z = -TAU * real; ch.rotation.z = -TAU * mine;
    const late = env(u, 0.59, 0.63, 0.66, 0.69), rush = env(u, 0.66, 0.69, 0.85, 0.88), done = env(u, 0.87, 0.91, 0.97, 1);
    const awake = 1 - env(u, 0.18, 0.24, 0.55, 0.61);
    const sway = sin(u * TAU * 8) * awake;
    B.position.set(0.02 * sway, 0.55 - 0.1 * (1 - awake) + 0.22 * bump(u, 0.615, 0.67) + 0.07 * done * sin(u * TAU * 40) ** 2 + 0.05 * rush * sin(u * TAU * 35) ** 2, 0);
    B.rotation.z = 0.05 * sway - 0.22 * late + 0.07 * (1 - awake);
    legs.forEach(({ k, r, bob }) => { const x = k * 0.27 + 0.09 * sway * k + 0.1 * k * late, y = 0.12 + 0.12 * max(0, k * sway) * awake; place(r, [B.position.x + k * 0.27, B.position.y + 0.06, 0], [x, y, 0]); bob.position.set(x, y, 0); });
    // five cuckoos in a blur
    const pop = rush * sin(PI * ((u - 0.66) * 26 % 1)) ** 2, out = pop;
    leaf.parent.rotation.y = 2.2 * S(0, 0.3, out);
    bird.position.set(-0.62 * out, 0.98 + 0.34 * out, 0.1 + 0.55 * out); bird.scale.setScalar(0.45 + 1.45 * out);
    place(arm, [0, 0.98, 0.05], bird.position.toArray());
    eyes.forEach((e) => { e.scale.y = blink(u, 8, 0.06, 0.93) * L(0.15, 1 + 0.35 * late, awake); e.userData.look(0.9 * (late + env(u, 0.04, 0.08, 0.14, 0.18)), 0.4 * late); });
  } };
}

// ---- 2. the way out ---------------------------------------------------------------------------------------------------------
function jack() {
  const { Root, G } = stage();
  const BODY = '#3346b8', SIDE = '#232f7e', CAN = '#d9b06a', SEAM = '#8a6030', WOOD = '#8a5a30';
  const loose = (o) => { o.userData.detached = true; return o; };
  // a painted scenery flat on a prop brace: planks, seams, a painted sky and hill. No door.
  const W = grp(G, 0.95, 0, -0.1), HX = -0.02, HY = 1.32, HW = 0.56, HH = 0.56, WW = 0.95, TOP = 2.3;
  const panel = (p, x0, x1, y0, y1) => bx(p, CAN, x1 - x0, y1 - y0, 0.1, (x0 + x1) / 2, (y0 + y1) / 2, 0);
  panel(W, -WW, WW, 0, HY - HH); panel(W, -WW, WW, HY + HH, TOP); panel(W, -WW, HX - HW, HY - HH, HY + HH); panel(W, HX + HW, WW, HY - HH, HY + HH);
  for (const x of [-0.65, 0.65]) bx(W, SEAM, 0.04, TOP, 0.02, x, TOP / 2, 0.052); for (const y of [0.72, 1.93]) bx(W, SEAM, 2 * WW, 0.03, 0.015, 0, y, 0.051);
  for (const y of [0.03, TOP - 0.03]) bx(W, WOOD, 2 * WW + 0.06, 0.1, 0.14, 0, y, 0);
  for (const x of [-WW, WW]) bx(W, WOOD, 0.1, TOP, 0.14, x, TOP / 2, 0);
  for (const [c, r, x, sy, z] of [['#5f9a44', 0.55, -0.35, 0.95, 0.056], ['#79b352', 0.5, 0.42, 0.68, 0.062]]) add(W, new THREE.CircleGeometry(r, 24, 0, PI), c, x, 0.07, z).scale.y = sy;
  for (const [x, y, r] of [[-0.6, 2.02, 0.13], [-0.45, 2.06, 0.17], [-0.3, 2.01, 0.12]]) ball(W, '#f4f0ff', r, x, y, 0.055, 1, 0.8, 0.15);
  rod(W, WOOD, [WW, 1.7, -0.05], [WW + 0.24, 0.02, -0.45], 0.06); G.position.x = -0.18;
  loose(bx(W, '#141226', 2 * HW + 0.16, 2 * HH + 0.16, 0.02, HX, HY, -0.52));
  // the middle of the flat, in pieces that fly when it is hit
  const shards = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = HX - HW + (i + 0.5) * 2 * HW / 3, y = HY - HH + (j + 0.5) * 2 * HH / 3; const g = loose(grp(W, x, y, 0)); bx(g, CAN, 2 * HW / 3, 2 * HH / 3, 0.1, 0, 0, 0); shards.push({ g, x, y, dx: i - 1 || (j - 1) * 0.3, dy: j - 1, n: i * 3 + j }); }
  // ragged teeth of torn canvas round the hole
  const teeth = [], tri = (len, wid) => { const s = new THREE.Shape(); s.moveTo(-wid / 2, 0); s.lineTo(wid / 2, 0); s.lineTo(0.02, len); return new THREE.ShapeGeometry(s); };
  for (let side = 0; side < 4; side++) for (let i = 0; i < 4; i++) { const f = -0.75 + i * 0.5, g = loose(grp(W, HX + [f * HW, -HW, -f * HW, HW][side], HY + [-HH, -f * HH, HH, f * HH][side], 0.065)); g.rotation.z = [0, -PI / 2, PI, PI / 2][side]; add(g, tri([0.3, 0.17, 0.24, 0.13][(i + side) % 4], 0.3), CAN); tube(g, SEAM, [[-0.14, 0, 0.004], [0.02, [0.3, 0.17, 0.24, 0.13][(i + side) % 4], 0.004], [0.14, 0, 0.004]], 0.018); teeth.push(g); }
  const splinters = [...Array(10)].map((_, i) => { const g = loose(grp(G)); bx(g, i % 2 ? WOOD : CAN, 0.26, 0.055, 0.04, 0, 0, 0); return g; });
  // the puppet behind, on strings from a bar over the flat
  const P = grp(G, 0.93, 0, -0.38); P.userData.detached = true; rod(P, '#7a5a32', [-0.38, 2.72, 0], [0.38, 2.72, 0], 0.05);
  const pup = grp(P); bx(pup, '#ff7a3a', 0.34, 0.38, 0.14, 0, 1.12, 0); const ph = grp(pup, 0, 1.49, 0); ball(ph, '#ffd9a0', 0.2, 0, 0, 0, 1, 1, 0.7);
  for (const k of [-1, 1]) { ball(ph, '#ffffff', 0.07, k * 0.08, 0.04, 0.13); ball(ph, INK, 0.035, k * 0.08, 0.04, 0.19); }
  ball(ph, INK, 0.05, 0, -0.09, 0.13, 1, 1.3, 0.6);
  const arms = [-1, 1].map((k) => ({ k, r: link(pup, '#ffd9a0', 0.055), h: ball(pup, '#ffd9a0', 0.085, 0, 0, 0) }));
  for (const k of [-1, 1]) rod(pup, '#7a5a32', [k * 0.1, 0.95, 0], [k * 0.19, 0.62, 0], 0.055);
  const str = [-1, 1].map((k) => ({ k, r: link(P, PALE, 0.014) }));
  // the disk, on four feet
  const D = grp(G, -1.3, 0, 0.25);
  const feet = [[-0.36, 0.2], [0.36, 0.2], [-0.36, -0.24], [0.36, -0.24]].map(([x, z]) => ({ x, z, r: link(D, '#c9ced8', 0.065), f: ball(D, '#ffcf4a', 0.11, x, 0.07, z, 1.3, 0.7, 1.2) }));
  const B = grp(D, 0, 0.42, 0);
  bx(B, BODY, 0.95, 0.9, 0.34, 0, 0.45, 0); bx(B, SIDE, 0.13, 0.13, 0.36, 0.42, 0.85, 0);
  bx(B, PALE, 0.7, 0.34, 0.03, 0, 0.23, 0.18); for (let i = 0; i < 3; i++) bx(B, '#8890a8', 0.54, 0.025, 0.02, 0, 0.13 + i * 0.1, 0.2);
  bx(B, INK, 0.64, 0.3, 0.02, -0.02, 0.65, 0.175);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.15 - 0.03, 0.65, 0.19, 0.12));
  const shut = grp(B, -0.02, 0.65, 0.31); bx(shut, '#c9ced8', 0.54, 0.34, 0.035, 0, 0, 0); bx(shut, '#8890a8', 0.1, 0.22, 0.02, -0.12, 0, 0.02);
  bx(B, INK, 0.5, 0.012, 0.26, 0, 0.903, 0);
  const lid = grp(B, -0.3, 0.92, 0); bx(lid, SIDE, 0.58, 0.05, 0.32, 0.29, 0.01, 0);
  // the spring and a proper boxing glove
  const N = 70, coil = [...Array(N)].map(() => link(G, '#e6e9f0', 0.035));
  const glove = grp(G), RED = '#ff3b4e', DR = '#8a1426';
  ball(glove, RED, 0.3, 0.06, 0, 0, 1.15, 1, 1); ball(glove, RED, 0.15, 0.05, -0.21, 0.16, 1.5, 0.85, 1); tube(glove, DR, [[-0.1, -0.13, 0.27], [0.1, -0.1, 0.3], [0.24, -0.17, 0.25]], 0.022);
  for (const y of [-0.02, 0.11]) tube(glove, DR, [[0.22, y, 0.25], [0.34, y + 0.01, 0.17], [0.4, y + 0.02, 0.03]], 0.022);
  const cuff = add(glove, new THREE.CylinderGeometry(0.21, 0.21, 0.2, 18), PALE, -0.33, 0, 0); cuff.rotation.z = PI / 2; const band = add(glove, new THREE.CylinderGeometry(0.22, 0.22, 0.06, 18), DR, -0.33, 0, 0); band.rotation.z = PI / 2;
  const q = new THREE.Vector3(), base = new THREE.Vector3(), tip = new THREE.Vector3(), c1 = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), t = new THREE.Vector3();
  return { G: Root, tick(u) {
    const creep = env(u, 0.23, 0.39, 0.84, 0.97);
    D.position.x = -1.3 + 0.55 * creep;
    const walk = env(u, 0.22, 0.25, 0.37, 0.4) + env(u, 0.83, 0.86, 0.95, 0.98);
    const duck = env(u, 0.7, 0.75, 0.82, 0.87), crouch = env(u, 0.44, 0.48, 0.52, 0.55) + duck;
    const lift = 0.1 * walk;
    B.position.y = 0.42 + lift - 0.24 * min(1, crouch) + 0.012 * sin(u * TAU * 9);
    const step = u * TAU * 22;
    B.rotation.z = -0.12 * env(u, 0.44, 0.49, 0.52, 0.55) + 0.14 * bump(u, 0.54, 0.64) + 0.08 * walk * sin(step);
    feet.forEach((f, i) => { const s = walk * max(0, sin(step + (i === 0 || i === 3 ? 0 : PI))); const up = 0.24 * s; place(f.r, [f.x * 0.75, B.position.y + 0.05, f.z * 0.75], [f.x + 0.08 * s, 0.09 + up, f.z]); f.f.position.set(f.x + 0.08 * s, 0.075 + up, f.z); });
    const open = env(u, 0.02, 0.06, 0.9, 0.96);
    shut.position.x = -0.02 + 0.44 * open; shut.scale.x = L(1, 0.24, open);
    const lookL = env(u, 0.06, 0.08, 0.13, 0.15), lookR = env(u, 0.15, 0.17, 0.22, 0.24);
    eyes.forEach((e) => { e.userData.look(-lookL + lookR + env(u, 0.23, 0.26, 0.8, 0.85), 0.4 * duck + 0.3 * env(u, 0.56, 0.6, 0.68, 0.72)); e.scale.y = blink(u, 7.5, 0.37, 0.89) * (1 - 0.5 * duck); });
    D.rotation.y = -0.45 * lookL + 0.3 * lookR;
    lid.rotation.z = 2.0 * env(u, 0.4, 0.45, 0.64, 0.69);
    // up, wind back, punch, and in again
    const rise = S(0.41, 0.47, u) * (1 - S(0.63, 0.68, u)), wind = env(u, 0.45, 0.5, 0.525, 0.56), out = S(0.53, 0.565, u) * (1 - S(0.6, 0.66, u));
    Root.updateMatrixWorld(true);
    base.set(0, 0.7, 0); B.localToWorld(base); G.worldToLocal(base);
    tip.set(HX - 0.05, HY, 0.2); W.localToWorld(tip); G.worldToLocal(tip);
    const up = base.clone(); up.y += 0.62; up.x += 0.12;
    q.copy(base).lerp(up, rise); q.x -= 0.42 * wind; q.y += 0.12 * wind; q.lerp(tip, out);
    c1.copy(base).lerp(q, 0.5); c1.y += 0.35 * out + 0.25 * wind + 0.001;
    const at = (s, o) => { o.copy(base).multiplyScalar((1 - s) ** 2).addScaledVector(c1, 2 * s * (1 - s)).addScaledVector(q, s * s); return o; };
    let prev = null;
    for (let i = 0; i <= N; i++) {
      const s = i / N * 0.93; at(s, a); at(min(1, s + 0.01), t); at(max(0, s - 0.01), b); t.sub(b).normalize();
      const n1 = new THREE.Vector3(0, 0, 1).cross(t).normalize(), n2 = t.clone().cross(n1);
      const k = sin(PI * min(1, s * 8, (1 - s) * 8) / 2), ph = s * 8 * TAU;
      a.addScaledVector(n1, 0.12 * k * cos(ph)).addScaledVector(n2, 0.12 * k * sin(ph));
      if (prev) place(coil[i - 1], prev, a.toArray());
      prev = a.toArray();
    }
    glove.position.copy(q);
    const aim = out; glove.rotation.set(0, 0, L(0.5, 0.05, aim) + 0.45 * wind);
    const gs = max(0.001, rise); glove.scale.setScalar(gs * (1 + 0.2 * env(u, 0.555, 0.565, 0.575, 0.6)));
    coil.forEach((c) => { c.scale.x = c.scale.z = max(0.001, S(0, 0.3, rise)); c.visible = rise > 0.002; }); glove.visible = rise > 0.002;
    // the hit: pieces fly, splinters spray, the flat shakes; it all goes back at the very end
    const hit = S(0.56, 0.62, u), mend = S(0.93, 0.985, u), broke = S(0.558, 0.57, u) * (1 - mend);
    shards.forEach((s) => { const k = hit * (1 - mend), gone = S(0.55, 1, hit) * (1 - S(0, 0.5, mend)); s.g.position.set(s.x + s.dx * 0.75 * k, s.y + (s.dy * 0.6 + 0.35) * sin(PI * min(1, k) * 0.7) - 0.3 * k * k, 0.7 * sin(PI * k * 0.5)); s.g.rotation.set(k * (s.n % 3 - 1) * 2, k * 1.5, k * (s.n - 4) * 0.7); s.g.scale.setScalar(max(0.001, 1 - gone)); });
    teeth.forEach((g) => g.scale.setScalar(max(0.001, broke)));
    const fly = min(1, max(0, (u - 0.56) / 0.12));
    splinters.forEach((g, i) => { const ang = i / splinters.length * TAU + 0.3, r = 0.45 + 0.65 * fly; g.position.set(0.93 + cos(ang) * r, HY + sin(ang) * r - 0.4 * fly * fly, 0.35); g.rotation.z = ang + fly * 3 * (i % 2 ? 1 : -1); g.scale.setScalar(max(0.001, sin(PI * fly) * 1.2)); });
    W.rotation.z = 0.07 * sin((u - 0.56) * TAU * 26) * env(u, 0.558, 0.57, 0.6, 0.68);
    // the puppet leaps up into the hole, arms flung up, and stays startled
    const leap = S(0.62, 0.67, u) * (1 - S(0.86, 0.92, u)), hop = bump(u, 0.66, 0.73) * 0.16, tremble = env(u, 0.68, 0.7, 0.82, 0.85);
    pup.position.set(0.018 * sin(u * TAU * 60) * tremble, -0.55 + 0.53 * leap + hop + 0.015 * sin(u * TAU * 7), 0);
    ph.rotation.z = 0.12 * sin(u * TAU * 14) * tremble;
    arms.forEach(({ k, r, h }) => { const e = [k * L(0.27, 0.36, leap), L(0.95, 1.66, leap), 0.06]; place(r, [k * 0.16, 1.25, 0.02], e); h.position.set(...e); });
    str.forEach(({ k, r }) => place(r, [k * 0.3, 2.72, 0], [pup.position.x + k * 0.33, pup.position.y + L(0.95, 1.66, leap), 0.02]));
  } };
}

// ---- 3. grandpa suit ----------------------------------------------------------------------------------------------------------
// A dusty cardboard false front made up as an old network card, moustache and spectacles. A puppet plugs its old-fashioned plug into it.
// Then the front swings open like a cupboard door, towards us only: a sleek new box inside is pedalling away, doing all the work.
function costume() {
  const { Root, G } = stage();
  const OLD = '#7d9474', OLD2 = '#5d7058', CARD = '#b98d5a', CARD2 = '#8d6538', DULL = '#b59a55', GREY = '#d9d6cc', NEW = '#f2f7ff', CY = '#38e8ff';
  const loose = (o) => { o.userData.detached = true; return o; };
  const pop = (o, k) => o.scale.setScalar(max(0.001, k));
  const X0 = -1.08, W0 = 1.34, H0 = 1.78, T = 9;
  // the cardboard box, open at the front: back, sides, top, bottom
  const C = grp(G, X0, 0, 0), mid = W0 / 2;
  bx(C, '#151a30', W0, H0, 0.05, mid, H0 / 2, -0.5);
  for (const x of [0.04, W0 - 0.04]) { bx(C, OLD2, 0.08, H0, 0.78, x, H0 / 2, -0.12); }
  for (const y of [0.04, H0 - 0.04]) bx(C, OLD2, W0, 0.08, 0.78, mid, y, -0.12);
  for (const x of [0.04, W0 - 0.04]) bx(C, CARD, 0.1, H0, 0.04, x, H0 / 2, 0.27);
  for (const y of [0.04, H0 - 0.04]) bx(C, CARD, W0, 0.1, 0.04, mid, y, 0.27);
  // the old card's metal bracket
  bx(C, '#9aa0a8', 0.1, 2.14, 0.2, -0.05, 1.07, 0.05); bx(C, '#9aa0a8', 0.3, 0.08, 0.2, -0.14, 2.1, 0.05);
  // a cobweb on top
  for (const [a, b] of [[[0.1, H0], [0.34, H0 + 0.3]], [[0.34, H0 + 0.3], [0.62, H0]], [[0.34, H0 + 0.3], [0.34, H0]], [[0.22, H0 + 0.15], [0.48, H0 + 0.15]]]) rod(C, GREY, [...a, 0], [...b, 0], 0.012);
  // the socket on its side, where the old plug goes
  bx(C, '#4a4f5c', 0.16, 0.5, 0.36, W0 + 0.07, 0.95, 0); bx(C, DULL, 0.04, 0.56, 0.42, W0 + 0.01, 0.95, 0);
  // the front: a door hinged on the puppet's side
  const D = grp(C, W0, 0, 0.33), F = grp(D, -mid, 0, 0);
  bx(F, OLD, W0, H0, 0.07, 0, H0 / 2, 0); bx(F, CARD, W0 - 0.14, H0 - 0.16, 0.02, 0, H0 / 2, -0.045);
  for (const [y, a] of [[0.45, 0.35], [1.3, -0.25]]) bx(F, '#d9c79a', 0.7, 0.13, 0.02, 0, y, -0.066).rotation.z = a;
  for (let i = 0; i < 9; i++) bx(F, DULL, 0.075, 0.2, 0.03, -0.5 + i * 0.125, 0.13, 0.042);
  for (const [x, y, w, h] of [[-0.33, 0.55, 0.36, 0.3], [0.2, 0.5, 0.24, 0.2]]) { bx(F, '#2b2f33', w, h, 0.04, x, y, 0.045); for (let i = 0; i < 4; i++) for (const k of [-1, 1]) bx(F, '#9aa0a8', 0.03, 0.05, 0.02, x - w * 0.36 + i * w * 0.24, y + k * (h / 2 + 0.02), 0.04); }
  for (const [x, y, r] of [[0.46, 0.55, 0.075], [0.46, 0.36, 0.055]]) disc(F, '#a86a4a', r, 0.06, x, y, 0.05);
  for (const [x, y] of [[-0.56, 1.66], [0.5, 1.6], [-0.5, 0.9], [0.55, 0.92], [0.05, 0.32]]) ball(F, '#c9c4b0', 0.028, x, y, 0.04, 1.4, 1, 0.3);
  const eyes = [-0.27, 0.27].map((x) => eye(F, x, 1.33, 0.06, 0.12));
  for (const x of [-0.27, 0.27]) ring(F, '#e6c14a', 0.19, 0.03, x, 1.33, 0.19);
  rod(F, '#e6c14a', [-0.09, 1.36, 0.19], [0.09, 1.36, 0.19], 0.025);
  const brows = [-1, 1].map((k) => { const b = grp(F, k * 0.3, 1.6, 0.1); rod(b, GREY, [-0.15, 0.03 * k, 0], [0.15, -0.03 * k, 0], 0.05); return b; });
  const stache = grp(F, 0, 1.03, 0.11); for (const k of [-1, 1]) { tube(stache, GREY, [[0, 0.02, 0], [k * 0.22, 0.05, 0.02], [k * 0.42, -0.05, 0], [k * 0.5, -0.2, 0]], 0.075); ball(stache, GREY, 0.12, k * 0.13, -0.01, 0, 1.3, 0.85, 0.7); }
  // inside: the sleek new machine on a saddle, pedalling a wheel
  const IN = grp(C, mid, 0, -0.13);
  const WX = 0.02, WY = 0.44, wheel = grp(IN, WX, WY, 0.02); ring(wheel, CY, 0.3, 0.04, 0, 0, 0); for (let i = 0; i < 3; i++) rod(wheel, CY, [-0.29 * cos(i * PI / 3), -0.29 * sin(i * PI / 3), 0], [0.29 * cos(i * PI / 3), 0.29 * sin(i * PI / 3), 0], 0.022); ball(wheel, NEW, 0.07, 0, 0, 0);
  rod(IN, '#8d9ac0', [WX, 0.06, -0.08], [WX, WY, -0.08], 0.035);
  const box = grp(IN, -0.04, 1.13, 0.02);
  bx(box, NEW, 0.68, 0.5, 0.26, 0, 0, 0); for (const x of [-0.34, 0.34]) disc(box, NEW, 0.25, 0.26, x * 0.86, 0, 0).scale.set(0.5, 1, 1);
  bx(box, '#0d1226', 0.56, 0.3, 0.03, 0, 0.03, 0.14); bx(box, CY, 0.6, 0.04, 0.03, 0, -0.19, 0.14);
  const neye = [-0.13, 0.13].map((x) => bx(box, CY, 0.11, 0.14, 0.03, x, 0.04, 0.16));
  rod(box, NEW, [0, 0.24, 0], [0, 0.38, 0], 0.025); const tipL = own(ball(box, CY, 0.06, 0, 0.41, 0));
  const legs = [-1, 1].map((k) => ({ k, a: link(IN, '#8d9ac0', 0.05), b: link(IN, '#8d9ac0', 0.045), knee: ball(IN, NEW, 0.065, 0, 0, 0), foot: ball(IN, CY, 0.09, 0, 0, 0, 1.4, 0.7, 1), crank: link(IN, NEW, 0.03) }));
  const speed = [0, 1, 2].map((i) => loose(bx(IN, NEW, 0.24, 0.028, 0.02, 0, 0, 0)));
  // the wire from the socket to the machine inside, with what it carries running along it
  const cp = new THREE.CubicBezierCurve3(new THREE.Vector3(W0 - 0.03, 0.95, 0), new THREE.Vector3(1.0, 1.1, -0.05), new THREE.Vector3(1.15, 1.35, -0.1), new THREE.Vector3(mid + 0.3, 1.13, -0.11));
  tube(C, '#ffb020', [...Array(8)].map((_, i) => cp.getPoint(i / 7).toArray()), 0.035);
  const bits = [0, 1, 2].map(() => loose(ball(C, '#fff27a', 0.075, 0, 0, 0)));
  // the puppet and its old plug
  const P = grp(G, 1.55, 0, 0); rod(P, '#7a5a32', [-0.25, 2.3, 0], [0.25, 2.3, 0], 0.035);
  const pup = grp(P); bx(pup, '#e2823a', 0.34, 0.46, 0.26, 0, 0.72, 0); const ph = grp(pup, 0, 1.16, 0); ball(ph, '#f0c27a', 0.22, 0, 0, 0);
  const peyes = [-1, 1].map((k) => { const e = grp(ph, -0.1, 0.04, 0.17); e.position.x = -0.07 + k * 0.08; ball(e, '#ffffff', 0.065, 0, 0, 0); ball(e, INK, 0.038, -0.02, 0, 0.045); return e; });
  tube(ph, '#7a2a20', [[-0.17, -0.08, 0.15], [-0.08, -0.13, 0.2], [0.02, -0.09, 0.19]], 0.018);
  for (const k of [-1, 1]) { rod(pup, '#7a5a32', [k * 0.09, 0.5, 0], [k * 0.13, 0.1, 0], 0.055); ball(pup, '#7a5a32', 0.09, k * 0.13 - 0.02, 0.07, 0.03, 1.4, 0.7, 1); }
  const str = [-1, 1].map((k) => ({ k, r: link(P, PALE, 0.012) }));
  const parm = link(G, '#f0c27a', 0.055), parm2 = link(G, '#f0c27a', 0.055), hand2 = ball(G, '#f0c27a', 0.085, 0, 0, 0);
  const plug = loose(grp(G)); bx(plug, '#d9cfae', 0.3, 0.44, 0.34, 0, 0, 0); bx(plug, '#8a7f60', 0.07, 0.47, 0.37, 0.08, 0, 0); for (const y of [-0.12, 0, 0.12]) bx(plug, DULL, 0.24, 0.055, 0.16, -0.25, y, 0);
  const bang = loose(grp(G)); rod(bang, '#ffe36a', [0, 0.12, 0], [0, 0.4, 0], 0.045, 0.085); ball(bang, '#ffe36a', 0.075, 0, -0.01, 0);
  return { G: Root, tick(u) {
    const t = u * T, br = sin(TAU * t * 5 / T);
    const offer = S(0.7, 1.4, t) * (1 - S(8.2, 8.8, t)), take = S(1.8, 2.45, t) * (1 - S(7.6, 8.3, t)), click = bump(t, 2.4, 2.75);
    const open = S(3.0, 3.8, t) * (1 - S(6.7, 7.4, t));
    D.rotation.y = 1.86 * open + 0.06 * (t > 3.8 ? sin((t - 3.8) * 16) * Math.exp(-(t - 3.8) * 5) : 0);
    C.rotation.z = 0.03 * click * sin(t * 40);
    // the old front: squints at the plug, then knows it
    const known = env(t, 1.3, 1.55, 2.9, 3.0);
    eyes.forEach((e) => { e.userData.look(0.8 * env(t, 0.8, 1.1, 2.5, 2.9), -0.3 * env(t, 1.0, 1.3, 2.3, 2.6)); e.scale.y = blink(u, T, 0.4, 7.9) * (1 - 0.3 * env(t, 0.9, 1.1, 1.35, 1.5)); });
    brows.forEach((b, i) => { b.position.y = 1.6 + 0.07 * known + 0.008 * br; }); stache.rotation.z = 0.09 * sin(t * 14) * click + 0.008 * br; stache.position.y = 1.03 + 0.03 * known;
    // the new machine: pedals hard, all the more once the plug is in
    const rate = t * 1.6 + 1.6 * S(2.45, 6.8, t) * 4.6; const ang = -TAU * rate; wheel.rotation.z = ang;
    box.position.y = 1.13 + 0.03 * Math.abs(sin(ang));
    legs.forEach(({ k, a, b, knee, foot, crank }) => { const q = ang + (k > 0 ? 0 : PI), z = 0.02 + k * 0.13; const f = [WX + 0.17 * cos(q), WY + 0.17 * sin(q), z], h = [-0.04 + k * 0.14, box.position.y - 0.25, z], n = [(h[0] + f[0]) / 2 + 0.17, (h[1] + f[1]) / 2 + 0.05, z]; place(a, h, n); place(b, n, f); knee.position.set(...n); foot.position.set(...f); place(crank, [WX, WY, z], f); });
    neye.forEach((e) => { e.scale.y = blink(u, T, 4.4, 6.0); });
    tipL.material.color.set('#1d4a5a').lerp(new THREE.Color(CY), 0.5 + 0.5 * sin(t * 12));
    speed.forEach((o, i) => { const f = (t * 2.4 + i / 3) % 1; o.position.set(-0.28 - 0.2 * f, 0.34 + i * 0.16, 0.14); pop(o, sin(PI * f) * open); });
    bits.forEach((o, i) => { const f = 1 - ((t * 1.3 + i / 3) % 1); cp.getPoint(1 - f, o.position); o.position.z += 0.05; pop(o, S(2.45, 2.7, t) * (1 - S(7.4, 7.6, t)) * sin(PI * f) ** 0.4); });
    // the puppet: holds the plug out, lights up, plugs in, is pleased, and never looks round the door
    const hop = 0.16 * bump(t, 1.35, 1.75) + 0.1 * (bump(t, 2.7, 3.05) + bump(t, 3.05, 3.4));
    pup.position.set(-0.18 * offer - 0.1 * take, hop + 0.012 * br, 0);
    ph.rotation.z = 0.1 * env(t, 0.9, 1.1, 1.3, 1.45) - 0.13 * env(t, 2.8, 3.2, 6.8, 7.2) + 0.03 * sin(TAU * t * 4 / T);
    peyes.forEach((e) => { e.scale.y = blink(u, T, 0.3, 4.2, 5.8, 8.9) * (1 + 0.35 * env(t, 1.3, 1.45, 1.8, 2.0)); });
    str.forEach(({ k, r }) => place(r, [k * 0.2, 2.3, 0], [pup.position.x + k * 0.12, 1.3 + pup.position.y, 0]));
    const px = P.position.x + pup.position.x, held = [px - 0.42, 0.95 + pup.position.y, 0.05], inn = [X0 + W0 + 0.47, 0.95, 0];
    plug.position.set(...L3(held, inn, take));
    const joy = env(t, 2.75, 3.1, 7.3, 7.6), wave = 0.1 * sin(t * 9) * joy;
    // one hand on the plug until it is in; then both arms up
    const onPlug = [plug.position.x + 0.17, plug.position.y - 0.08, 0.14], up1 = [px - 0.36, 1.45 + pup.position.y + wave, 0.14];
    place(parm, [px - 0.14, 0.86 + pup.position.y, 0.12], L3(onPlug, up1, joy));
    const up2 = L3([px + 0.3, 0.6 + pup.position.y, 0.12], [px + 0.38, 1.45 + pup.position.y - wave, 0.12], joy);
    place(parm2, [px + 0.14, 0.86 + pup.position.y, 0.1], up2); hand2.position.set(...up2);
    bang.position.set(px - 0.05, 1.62 + pup.position.y, 0.2); pop(bang, env(t, 1.3, 1.45, 1.75, 1.95));
  } };
}

// ---- 4. the knocker -------------------------------------------------------------------------------------------------------------
function knocker() {
  const { Root, G } = stage();
  const BRASS = '#ffc03d', DIM = '#b97f1e';
  const FL = 0.34; // the floor it raps: two raised blocks, the right one is hollow
  bx(G, '#46628a', 0.8, FL, 0.8, 0.45, FL / 2, 0); bx(G, '#7f9cc4', 0.74, 0.02, 0.74, 0.45, FL, 0);
  const HX = 1.3;
  for (const z of [-0.37, 0.37]) bx(G, '#46628a', 0.8, FL, 0.06, HX, FL / 2, z); for (const x of [-0.37, 0.37]) bx(G, '#46628a', 0.06, FL, 0.8, HX + x, FL / 2, 0); bx(G, INK, 0.7, 0.02, 0.7, HX, 0.02, 0);
  rod(G, '#c4d6f2', [HX + 0.4, FL + 0.02, -0.4], [HX + 0.4, FL + 0.02, 0.4], 0.05);
  const lid = grp(G, HX + 0.4, FL + 0.035, 0); bx(lid, '#7f9cc4', 0.8, 0.07, 0.8, -0.4, 0, 0);
  const who = grp(G, HX, 0, 0); const stalk = link(who, '#c36bff', 0.05); const head = grp(who); ball(head, '#c36bff', 0.2, 0, 0, 0, 1.15, 0.85, 1); const we = eye(head, 0, 0.01, 0.15, 0.11);
  // the watch body and its feet
  const C = grp(G, -0.85, 0, 0);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, DIM, 0.07), f: ball(C, BRASS, 0.13, k * 0.24, 0.07, 0.05, 1.4, 0.6, 1.3) }));
  const B = grp(C, 0, 0.78, 0);
  disc(B, BRASS, 0.55, 0.3, 0, 0, 0); ring(B, DIM, 0.53, 0.06, 0, 0, 0.15); disc(B, PALE, 0.45, 0.04, 0, 0, 0.16);
  rod(B, DIM, [0, 0.52, 0], [0, 0.66, 0], 0.09); ball(B, BRASS, 0.11, 0, 0.68, 0);
  const dots = [...Array(12)].map((_, i) => { const a = (i + 0.5) / 12 * TAU; ball(B, '#8890a8', 0.025, 0.35 * sin(a), 0.35 * cos(a), 0.18); return ball(B, '#e8332f', 0.07, 0.35 * sin(a), 0.35 * cos(a), 0.19, 1, 1, 0.5); });
  const hand = grp(B, 0, 0, 0.22); bx(hand, INK, 0.06, 0.36, 0.03, 0, 0.15, 0); ball(hand, INK, 0.07, 0, 0, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.14, 0.11, 0.21, 0.085));
  // the spring neck and the fist
  const N = 72, coil = [...Array(N)].map(() => link(G, '#e6e9f0', 0.035));
  const fist = grp(G); ball(fist, BRASS, 0.19, 0, 0, 0, 1.1, 1, 1); for (let i = 0; i < 4; i++) ball(fist, BRASS, 0.07, 0.15, 0.11 - i * 0.075, 0.07, 1, 0.8, 1.2); ball(fist, BRASS, 0.08, 0.04, 0.02, 0.19);
  const echo = own(ring(G, '#6fe8ff', 0.3, 0.025, 0, FL + 0.04, 0)); echo.rotation.x = PI / 2; echo.userData.detached = true;
  const A = new THREE.Vector3(), M = new THREE.Vector3(), Z = new THREE.Vector3(), P = new THREE.Vector3(), T = new THREE.Vector3(), U2 = new THREE.Vector3();
  return { G: Root, tick(u) {
    // 1st rap on the left block, a step, 2nd rap on the hollow one, a long wait, a leap back
    const walk = S(0.27, 0.37, u) * (1 - S(0.84, 0.97, u));
    const jump = bump(u, 0.66, 0.74), back = S(0.665, 0.735, u) * (1 - S(0.84, 0.97, u));
    C.position.x = -0.95 + 0.7 * walk - 0.45 * back; C.position.y = 0;
    const stepping = env(u, 0.27, 0.29, 0.35, 0.37) + env(u, 0.84, 0.86, 0.95, 0.97);
    B.position.set(0, 0.8 + 0.42 * jump + 0.02 * sin(u * TAU * 8) + 0.05 * stepping * sin(u * TAU * 30) ** 2, 0);
    const wait = env(u, 0.45, 0.5, 0.62, 0.66);
    B.rotation.z = -0.16 * wait - 0.1 * bump(u, 0.1, 0.16) + 0.14 * jump;
    feet.forEach(({ k, r, f }) => { const up = 0.14 * stepping * max(0, k * sin(u * TAU * 30)) + 0.34 * jump; place(r, [k * 0.2, B.position.y - 0.45, 0], [k * 0.26, 0.09 + up, 0.03]); f.position.set(k * 0.26, 0.09 + up, 0.05); });
    const wind1 = env(u, 0.05, 0.1, 0.11, 0.13), rap1 = env(u, 0.11, 0.13, 0.15, 0.19);
    const wind2 = env(u, 0.35, 0.39, 0.4, 0.42), rap2 = env(u, 0.4, 0.42, 0.47, 0.52);
    const rest = [C.position.x + 0.55, 1.75 + 0.03 * sin(u * TAU * 6) + 0.3 * jump, 0.05];
    let f = L3(rest, [0.2, 2.05, 0.05], wind1); f = L3(f, [0.45, FL + 0.18, 0.05], rap1); f = L3(f, [0.75, 2.05, 0.05], wind2); f = L3(f, [HX - 0.12, FL + 0.19, 0.05], rap2);
    f = L3(f, [-0.8, 1.95, 0.05], env(u, 0.66, 0.71, 0.78, 0.86));
    fist.position.set(...f);
    fist.rotation.z = -1.5 * max(rap1, rap2) + 0.3 * max(wind1, wind2);
    A.set(C.position.x, B.position.y + 0.7, 0); Z.set(...f); M.copy(A).lerp(Z, 0.4); M.y = max(A.y, Z.y) + 0.45;
    let prev = null;
    for (let i = 0; i <= N; i++) {
      const s = i / N, at = (s, o) => o.copy(A).multiplyScalar((1 - s) ** 2).addScaledVector(M, 2 * s * (1 - s)).addScaledVector(Z, s * s);
      at(s, P); at(min(1, s + 0.01), T).sub(at(max(0, s - 0.01), U2)).normalize();
      const n1 = new THREE.Vector3(0, 0, 1).cross(T).normalize(), n2 = T.clone().cross(n1), k = min(1, s * 8, (1 - s) * 8), ph = s * 10 * TAU;
      P.addScaledVector(n1, 0.09 * k * cos(ph)).addScaledVector(n2, 0.09 * k * sin(ph));
      if (prev) place(coil[i - 1], prev, P.toArray()); prev = P.toArray();
    }
    // the hand: a flick for a quick answer, nearly all round for a slow one
    const q1 = S(0.13, 0.17, u) * (1 - S(0.23, 0.28, u)), q2 = S(0.43, 0.63, u) * (1 - S(0.82, 0.9, u));
    const turn = 1.6 / 12 * q1 + 11 / 12 * q2; hand.rotation.z = -TAU * turn;
    dots.forEach((d, i) => d.scale.setScalar(0.01 + 0.99 * S(i / 12, i / 12 + 0.06, turn)));
    const e1 = S(0.13, 0.22, u), e1x = env(u, 0.13, 0.14, 0.2, 0.23), e2 = S(0.43, 0.63, u), e2x = env(u, 0.43, 0.45, 0.62, 0.66);
    const second = u > 0.3;
    echo.position.set(second ? HX : 0.45, FL + 0.05, 0); echo.scale.setScalar(0.1 + 1.2 * (second ? e2 : e1)); echo.visible = (second ? e2x : e1x) > 0.001; echo.scale.z = second ? e2x : e1x;
    eyes.forEach((e) => { e.scale.y = blink(u, 8, 0.23, 0.55, 0.96) * (1 + 0.45 * env(u, 0.63, 0.67, 0.8, 0.85)); e.userData.look(0.9 - 1.0 * env(u, 0.5, 0.54, 0.6, 0.63), -0.6 + 0.5 * jump); });
    const peek = S(0.68, 0.73, u) * (1 - S(0.8, 0.85, u));
    lid.rotation.z = -1.25 * peek + 0.04 * sin(u * TAU * 40) * env(u, 0.62, 0.64, 0.66, 0.68);
    const hy = L(0.15, 0.66, peek); head.position.set(-0.12 * peek, hy, 0); place(stalk, [0, 0.03, 0], [head.position.x, hy - 0.1, 0]);
    head.scale.setScalar(L(0.6, 1, peek)); who.visible = peek > 0.001;
    we.userData.look(-1, 0.2); we.scale.y = blink(u, 8, 0.775);
  } };
}

// ---- 5. the key keeper ------------------------------------------------------------------------------------------------------------
function keys() {
  const { Root, G } = stage();
  const GOLD = '#ffd24a';
  const R = 0.92, BASE = 0.2;
  add(G, new THREE.CylinderGeometry(1.2, 1.25, BASE, 32), '#46628a', 0, BASE / 2, 0);
  const plate = grp(G, 0, BASE, 0); add(plate, new THREE.CylinderGeometry(1.12, 1.12, 0.03, 32), '#7f9cc4', 0, 0, 0); for (let i = 0; i < 4; i++) ball(plate, '#c4d6f2', 0.07, 1.0 * sin(i * PI / 2 + PI / 4), 0.02, 1.0 * cos(i * PI / 2 + PI / 4), 1, 0.4, 1);
  const tops = [0, 1, 2, 3].map(() => {
    const T = grp(G), W = grp(T), Sp = grp(W);
    for (let n = 0; n < 6; n++) add(Sp, new THREE.CylinderGeometry(0.4, 0.015, 0.56, 5, 1, false, n * PI / 3, PI / 3), n % 2 ? '#ffd24a' : '#e8466a', 0, 0.28, 0);
    add(Sp, new THREE.CylinderGeometry(0.43, 0.43, 0.09, 24), '#2744c4', 0, 0.6, 0);
    for (let n = 0; n < 6; n++) add(Sp, new THREE.CylinderGeometry(0.12, 0.36, 0.14, 4, 1, false, n * PI / 3, PI / 3), n % 2 ? '#e8466a' : '#fff0d0', 0, 0.715, 0);
    rod(Sp, '#c9ced8', [0, 0.74, 0], [0, 1.0, 0], 0.045); ball(Sp, '#c9ced8', 0.07, 0, 1.01, 0);
    const eyes = [-1, 1].map((k) => eye(W, k * 0.11, 0.6, 0.45, 0.075));
    const puffs = [0, 1, 2].map(() => { const p = ball(T, '#e8ecf6', 0.12, 0, 1, 0); p.userData.detached = true; return p; });
    return { T, W, Sp, eyes, puffs };
  });
  const key = grp(G); key.userData.detached = true; ring(key, GOLD, 0.19, 0.065, 0, 0.55, 0); rod(key, GOLD, [0, 0, 0], [0, 0.37, 0], 0.06); for (const [y, w] of [[0.09, 0.2], [0.22, 0.14]]) bx(key, GOLD, w, 0.08, 0.08, w / 2, y, 0);
  // the crane
  rod(G, '#8890a8', [-1.6, 0, -0.1], [-1.6, 3.3, -0.1], 0.09); bx(G, '#8890a8', 0.5, 0.1, 0.45, -1.6, 0.05, -0.1); rod(G, '#8890a8', [-1.6, 3.3, -0.1], [0, 3.3, R], 0.065); ball(G, '#8890a8', 0.12, 0, 3.3, R); rod(G, '#8890a8', [-1.6, 2.55, -0.1], [-0.9, 3.25, 0.3], 0.045);
  const rope = link(G, PALE, 0.022), hook = grp(G); ball(hook, '#ff9a3d', 0.1, 0, 0.22, 0); const h = ring(hook, '#ff9a3d', 0.11, 0.035, 0, 0.07, 0, PI * 1.55); h.rotation.z = -PI * 0.3;
  return { G: Root, tick(u) {
    const down = env(u, 0.06, 0.15, 0.17, 0.2); // hook comes down to the key's ring
    const lift = S(0.17, 0.28, u) * (1 - S(0.6, 0.7, u));
    const gone = S(0.2, 0.28, u) * (1 - S(0.64, 0.7, u));
    const pass = S(0.75, 0.84, u), turnp = S(0.84, 0.97, u);
    const panic = S(0.3, 0.55, u) * (1 - S(0.68, 0.74, u));
    const HI = 0.92;
    tops.forEach((t, i) => {
      const a = i * PI / 2 - turnp * PI / 2;
      const held = i === 0 ? lift * HI : 0;
      const wob = i === 0 ? 0 : panic;
      t.T.position.set(R * sin(a), BASE + 0.015 + held, R * cos(a));
      t.W.rotation.z = 0.05 * sin(u * TAU * 5) + 0.22 * wob * sin(u * TAU * 17 + i * 2) + (i === 0 ? 0.1 * sin(u * TAU * 3) * gone : 0);
      t.W.rotation.x = 0.16 * wob * cos(u * TAU * 17 + i * 2);
      // calm spin, then frantic; whole turns per loop
      const spin = TAU * (6 * u + (i === 0 ? 0 : 14 * S(0.28, 0.72, u)));
      t.Sp.rotation.y = i === 0 ? TAU * (7 * u - S(0.17, 0.28, u) + S(0.62, 0.72, u) - 1 * u) : spin;
      t.eyes.forEach((e, j) => { e.scale.y = blink(u, 8, 0.03, 0.9) * (1 + 0.4 * wob) * (i === 0 ? 1 - 0.85 * gone : 1); e.userData.look(0, i === 0 ? 0 : 0.8 * wob); });
      t.puffs.forEach((p, j) => { const c = (u * 9 + j / 3 + i * 0.2) % 1; p.scale.setScalar(0.001 + wob * sin(PI * c) * 1.1); p.visible = wob > 0.01; p.position.set(0.25 * (j - 1) * c, 0.95 + 0.7 * c, -0.1); });
    });
    const t0 = tops[0].T.position, t1 = tops[1].T.position;
    const on0 = [t0.x, t0.y + 1.02, t0.z], on1 = [t1.x, t1.y + 1.02, t1.z];
    const k = L3(on0, on1, pass); k[1] += 0.55 * sin(PI * pass);
    // after the platform has turned, the next top stands where the first one did
    key.position.set(...k); key.rotation.z = -TAU * pass;
    const ky = BASE + 0.015 + 1.02 + 0.55; // height of the key's ring on the front top
    const hy = L(2.8, ky - 0.07, down) * (1 - S(0.17, 0.2, u) * (1 - S(0.7, 0.72, u))) + (ky - 0.07 + lift * HI) * (S(0.17, 0.2, u) * (1 - S(0.7, 0.72, u)));
    const y = L(hy, 2.8, S(0.71, 0.78, u));
    hook.position.set(0, y, R); place(rope, [0, 3.3, R], [0, y + 0.25, R]);
  } };
}

// ---- 6. the plain chip ---------------------------------------------------------------------------------------------------------------
function disguise() {
  const { Root, G } = stage();
  const GREY = '#9aa3b8', DK = '#5d667d';
  // the big house it starts from, the small one it goes to, and the walkway between
  bx(G, '#3c5a9c', 0.45, 2.1, 0.45, -1.55, 1.05, -0.85); for (let i = 0; i < 3; i++) bx(G, '#bfe0ff', 0.26, 0.14, 0.02, -1.55, 0.6 + i * 0.5, -0.62);
  bx(G, '#3c5a9c', 0.45, 0.85, 0.45, 1.55, 0.42, -0.85); bx(G, '#bfe0ff', 0.18, 0.18, 0.02, 1.55, 0.55, -0.62);
  bx(G, '#20242f', 2.9, 0.18, 0.8, 0, 0.09, 0); for (const s of [-1, 1]) { const w = add(G, new THREE.CylinderGeometry(0.12, 0.12, 0.8, 14), DK, s * 1.45, 0.12, 0); w.rotation.x = PI / 2; }
  const slats = [...Array(10)].map(() => bx(G, DK, 0.07, 0.025, 0.72, 0, 0.185, 0));
  G.position.set(-0.12, 0, 0.07);
  const C = grp(G, 0, 0.19, 0), Big = grp(C), B = grp(Big, 0, 0.14, 0);
  Big.scale.setScalar(1.15);
  const pins = []; for (let i = 0; i < 4; i++) for (const z of [-1, 1]) pins.push({ x: -0.36 + i * 0.24, z, r: link(Big, '#e6e9f0', 0.04) });
  bx(B, '#2a2f3f', 0.95, 0.28, 0.66, 0, 0.14, 0); disc(B, '#e6e9f0', 0.04, 0.02, -0.38, 0.2, 0.34);
  // everything it is proud of
  const gad = grp(B, 0, 0.28, 0);
  for (let i = 0; i < 4; i++) bx(gad, '#e6e9f0', 0.05, 0.3, 0.45, -0.4 + i * 0.1, 0.15, 0);
  const prop = grp(gad, 0.13, 0.42, 0); rod(gad, DK, [0.13, 0, 0], [0.13, 0.42, 0], 0.035); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU, b = bx(prop, '#38d8ff', 0.3, 0.025, 0.1, 0.15 * cos(a), 0, 0.15 * sin(a)); b.rotation.y = -a; }
  const lamps = [['#ff4d5e', 0.0, 0.2], ['#ffd24a', 0.2, 0.22], ['#5fe08a', 0.4, 0.2]].map(([c, x, z]) => ball(gad, c, 0.1, x, 0.06, z));
  rod(gad, DK, [0.38, 0, -0.15], [0.38, 0.45, -0.15], 0.025); const bub = ball(gad, '#c36bff', 0.1, 0.38, 0.5, -0.15);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.17, 0.16, 0.34, 0.1));
  // the plain box, held aloft on two arms behind
  const cover = grp(G);
  cover.scale.setScalar(1.15);
  cover.userData.detached = true;
  for (const z of [-1, 1]) bx(cover, GREY, 1.12, 0.92, 0.05, 0, 0, z * 0.43); for (const x of [-1, 1]) bx(cover, GREY, 0.05, 0.92, 0.82, x * 0.54, 0, 0); bx(cover, '#b7c0d4', 1.12, 0.06, 0.9, 0, 0.47, 0);
  disc(cover, PALE, 0.05, 0.02, -0.42, 0.3, 0.46); bx(cover, DK, 0.5, 0.05, 0.02, 0, -0.1, 0.46);
  const arms = [-1, 1].map((k) => ({ k, a: link(G, '#e6e9f0', 0.04), b: link(G, '#e6e9f0', 0.04), j: ball(G, '#38d8ff', 0.07, 0, 0, 0) }));
  // the others on the walkway, all the same
  const twins = [0].map(() => { const t = grp(G); t.userData.detached = true; const c = cover.clone(true); c.position.set(0, 0.59 + 0.19, 0); c.rotation.set(0, 0, 0); t.add(c); return t; });
  return { G: Root, tick(u) {
    const sigh = env(u, 0.25, 0.3, 0.34, 0.39), down = S(0.34, 0.46, u) * (1 - S(0.86, 0.94, u));
    const go = S(0.49, 0.64, u) * (1 - S(0.72, 0.85, u));
    const strut = env(u, 0.02, 0.06, 0.2, 0.25);
    C.position.x = -0.95 + 0.14 * strut * sin((u - 0.02) * TAU * 4) + 0.9 * go;
    const moving = env(u, 0.49, 0.52, 0.62, 0.65) + env(u, 0.72, 0.75, 0.83, 0.86);
    B.position.y = 0.14 + 0.06 * strut * sin(u * TAU * 24) ** 2 - 0.05 * sigh - 0.07 * bump(u, 0.43, 0.49);
    B.rotation.z = 0.1 * strut * sin(u * TAU * 8);
    pins.forEach((p, i) => place(p.r, [C.position.x * 0 + p.x, B.position.y + 0.08, p.z * 0.29], [p.x + 0.02, 0.02 + 0.07 * strut * max(0, sin(u * TAU * 24 + i * PI)), p.z * 0.42]));
    gad.scale.set(1, 1 - 0.1 * down, 1);
    prop.rotation.y = TAU * 14 * u; lamps.forEach((l, i) => l.scale.setScalar(1 + 0.25 * sin(u * TAU * 14 + i * 2.1) * (1 - down))); bub.scale.setScalar(1 + 0.25 * sin(u * TAU * 10));
    eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.1, 0.32, 0.96) * (1 - 0.45 * sigh); e.userData.look(sigh * 1 + env(u, 0.06, 0.1, 0.14, 0.18) * -0.4, env(u, 0.06, 0.1, 0.18, 0.22) - 0.7 * sigh); });
    const x = C.position.x;
    const cy = L(2.15, 0.19 + 0.59, down) + 0.02 * sin(u * TAU * 9) * moving;
    const cx = x;
    cover.position.set(cx, cy, 0); cover.rotation.z = 0.1 * sin(u * TAU * 4) * (1 - down) + 0.05 * sin(u * TAU * 30) * env(u, 0.45, 0.47, 0.48, 0.5);
    arms.forEach(({ k, a, b, j }) => { const h = [x + k * 0.52, 0.19 + (B.position.y + 0.12) * 1.15, 0], t = [cx + k * 0.66, cy - 0.15, 0], n = [x + k * (0.82 + 0.06 * down), (h[1] + t[1]) / 2 - 0.1, 0.05]; place(a, h, n); place(b, n, t); j.position.set(...n); });
    slats.forEach((s, i) => { s.position.x = -1.3 + ((i * 0.26 + u * 9 * 0.26) % 2.6); });
    twins.forEach((t) => { t.position.set(1.42, 0.012 * sin(u * TAU * 7), 0); });
  } };
}

// ---- 7. the tidy chest ----------------------------------------------------------------------------------------------------------------
function drawers() {
  const { Root, G } = stage();
  const WOOD = '#c4573a', FACE = '#ef8a54', KNOB = '#ffe08a';
  const C = grp(G, -0.95, 0, 0.1), B = grp(C);
  C.rotation.y = -0.45;
  for (const x of [-0.42, 0.42]) for (const z of [-0.22, 0.22]) rod(C, '#7a3020', [x * 1.15, 0, z * 1.2], [x, 0.3, z], 0.05, 0.075);
  bx(B, WOOD, 1.05, 1.36, 0.6, 0, 0.96, 0); bx(B, '#7a3020', 1.15, 0.08, 0.68, 0, 1.68, 0);
  const Y = [1.45, 1.13, 0.81, 0.49];
  const fronts = Y.map((y, i) => {
    const d = grp(B, 0, y, 0.31); bx(d, FACE, 0.94, 0.27, 0.05, 0, 0, 0);
    for (let j = 0; j <= i; j++) ball(d, INK, 0.068, (j - i / 2) * 0.16, 0, 0.035, 1, 1, 0.5);
    ball(d, KNOB, 0.045, -0.37, 0, 0.05); ball(d, KNOB, 0.045, 0.37, 0, 0.05);
    return d;
  });
  const tray = grp(fronts[0], 0, -0.06, -0.2); bx(tray, '#8a3824', 0.86, 0.04, 0.6, 0, -0.05, -0.12); for (const x of [-1, 1]) bx(tray, '#8a3824', 0.04, 0.14, 0.6, x * 0.41, 0, -0.12); bx(tray, '#8a3824', 0.86, 0.14, 0.03, 0, 0, -0.41);
  const eyes = [-1, 1].map((k) => { rod(B, '#7a3020', [k * 0.27, 1.7, 0.1], [k * 0.27, 1.95, 0.12], 0.04); return eye(B, k * 0.27, 1.95, 0.13, 0.15); });
  // the far shelf
  const SX = 1.3; bx(G, '#46628a', 1.0, 0.09, 0.6, SX, 0.7, 0); for (const x of [-0.44, 0.44]) bx(G, '#46628a', 0.08, 0.66, 0.55, SX + x, 0.33, 0);
  bx(G, '#8fe8d0', 0.22, 0.3, 0.22, SX - 0.22, 0.9, 0); ball(G, '#8fe8d0', 0.15, SX + 0.22, 0.89, 0);
  // the same drawer, round the back, on its jointed arm
  const back = grp(G); back.userData.detached = true; bx(back, FACE, 0.42, 0.04, 0.34, 0, -0.1, 0); for (const x of [-1, 1]) bx(back, FACE, 0.04, 0.18, 0.34, x * 0.21, -0.02, 0); for (const z of [-1, 1]) bx(back, FACE, 0.42, 0.18, 0.04, 0, -0.02, z * 0.17);
  const segs = [0, 1, 2].map(() => link(G, '#e6e9f0', 0.05)), joints = [0, 1, 2].map(() => ball(G, '#38d8ff', 0.09, 0, 0, 0));
  const ball1 = ball(G, '#fff36a', 0.14, 0, 0, 0); ball1.userData.detached = true;
  const bez = (p, t) => { const q = 1 - t; return [0, 1, 2].map((i) => q * q * q * p[0][i] + 3 * q * q * t * p[1][i] + 3 * q * t * t * p[2][i] + t * t * t * p[3][i]); };
  return { G: Root, tick(u) {
    // ball off its head into the drawer; shut; carried round the back; left; fetched; found at the front
    const open1 = env(u, 0.07, 0.12, 0.2, 0.25), open2 = env(u, 0.77, 0.81, 0.89, 0.93);
    const openK = max(open1, open2);
    fronts[0].position.z = 0.31 + 0.5 * openK;
    C.updateMatrix(); const onC = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(C.matrix).toArray();
    const out = S(0.27, 0.45, u) * (1 - S(0.5, 0.62, u));
    const fetch = S(0.62, 0.7, u) * (1 - S(0.72, 0.8, u));
    const k = max(out, fetch);
    const proud = env(u, 0.5, 0.54, 0.58, 0.62), pat = env(u, 0.93, 0.95, 0.98, 1);
    B.rotation.z = -0.07 * bump(u, 0.04, 0.12) + 0.05 * sin((u - 0.5) * TAU * 16) * proud;
    B.position.y = 0.012 * sin(u * TAU * 7) + 0.06 * bump(u, 0.9, 0.97);
    const start = onC(0.2, 1.45, -0.15), end = [SX, 0.26, 0.02];
    let p = bez([start, [-0.05, 2.6, -0.4], [SX, 0.2, 1.5], end], k);
    back.position.set(...p); back.scale.setScalar(L(0.6, 1, S(0, 0.25, k))); back.visible = k > 0.002;
    const root = onC(0.15, 1.45, -0.27);
    const j1 = L3(root, [-0.15, 2.25, -0.35], S(0, 0.45, k)), j2 = L3(root, [p[0] - 0.2 * k, p[1] + 0.75 * k, p[2] + 0.9 * S(0.6, 1, k) - 0.15 * (1 - k)], S(0, 0.35, k));
    const pts = [root, j1, j2, [p[0], p[1] - 0.05, p[2] - 0.17]];
    segs.forEach((s, i) => { place(s, pts[i], pts[i + 1]); s.visible = k > 0.002; });
    joints.forEach((b, i) => { b.position.set(...pts[i + 1]); b.visible = k > 0.002; });
    // the ball
    const head = onC(0, 1.86, 0.05), inTop = onC(0, 1.42, 0.61), deep = onC(0, 1.42, 0.1);
    const under = [SX, 0.14, 0.04];
    let b;
    if (u < 0.12) b = head;
    else if (u < 0.2) { const t = S(0.12, 0.19, u); b = L3(head, inTop, t); b[2] += 0.25 * sin(PI * t); b[1] += 0.18 * sin(PI * t); }
    else if (u < 0.27) b = L3(inTop, deep, S(0.2, 0.25, u));
    else if (u < 0.45) b = L3(deep, [p[0], p[1] + 0.02, p[2]], S(0.27, 0.31, u));
    else if (u < 0.5) b = L3([p[0], p[1] + 0.02, p[2]], under, S(0.45, 0.5, u));
    else if (u < 0.7) b = under;
    else if (u < 0.81) b = L3(under, [p[0], p[1] + 0.02, p[2]], S(0.69, 0.72, u));
    else if (u < 0.82) b = deep;
    else { const t = S(0.83, 0.9, u); b = L3(deep, head, t); b[2] += 0.45 * sin(PI * t); b[1] += 0.3 * sin(PI * t); }
    if (u >= 0.72 && u < 0.82) b = L3([p[0], p[1] + 0.02, p[2]], deep, S(0.76, 0.8, u));
    ball1.position.set(...b);
    eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.02, 0.56, 0.93) * (1 - 0.7 * proud); e.userData.look(0.9 * env(u, 0.64, 0.68, 0.76, 0.8), -env(u, 0.05, 0.09, 0.2, 0.26) - env(u, 0.8, 0.84, 0.88, 0.92) * 0.6); });
  } };
}

// ---- 8. the two-faced screen --------------------------------------------------------------------------------------------------------------
function screen() {
  const { Root, G } = stage();
  const FRAME = '#e6b84a';
  G.position.set(-0.22, 0, 0.13);
  const C = grp(G, -0.35, 0, -0.2);
  add(C, new THREE.CylinderGeometry(0.9, 0.95, 0.08, 32), '#46628a', 0, 0.04, 0);
  const T = grp(C, 0, 0.08, 0);
  const panels = [-1, 1].map((k) => {
    const P = grp(T); P.rotation.y = k * 0.16;
    bx(P, FRAME, 0.74, 1.6, 0.08, k * 0.39, 0.96, 0); bx(P, '#fff2dc', 0.62, 1.44, 0.02, k * 0.39, 0.96, 0.045); bx(P, '#3a2038', 0.62, 1.44, 0.02, k * 0.39, 0.96, -0.045);
    for (const x of [0.14, 0.66]) ball(P, INK, 0.08, k * x, 0.08, 0);
    return P;
  });
  rod(T, FRAME, [0, 0.1, 0], [0, 1.85, 0], 0.06);
  // front: a flower
  const fl = grp(T, 0, 0, 0.13); rod(fl, '#3aa05a', [0, 0.35, 0], [0, 1.15, 0], 0.045); for (const k of [-1, 1]) ball(fl, '#3aa05a', 0.16, k * 0.16, 0.66, 0, 1, 0.45, 0.3);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ball(fl, '#ff6fa0', 0.17, 0.23 * cos(a), 1.22 + 0.23 * sin(a), 0, 1, 1, 0.3); } ball(fl, '#ffd24a', 0.14, 0, 1.22, 0.04, 1, 1, 0.5);
  // back: a saw on an arm that swings out and down
  const sawA = link(T, '#c9ced8', 0.06), saw = grp(T); const wheel = grp(saw);
  disc(wheel, '#c9ced8', 0.34, 0.05, 0, 0, 0);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, t = add(wheel, new THREE.ConeGeometry(0.075, 0.16, 4), '#e8332f', 0.38 * sin(a), 0.38 * cos(a), 0); t.rotation.z = -a; }
  ball(wheel, INK, 0.08, 0, 0, 0); ball(wheel, INK, 0.05, 0, 0.18, 0);
  const lampS = link(T, FRAME, 0.04), head = grp(T); ball(head, '#38d8ff', 0.2, 0, 0, 0); const le = eye(head, 0, 0, 0.16, 0.13);
  // the block it saws, in two halves
  const halves = [-1, 1].map((k) => { const h = grp(G); h.userData.detached = true; bx(h, '#b9793f', 0.3, 0.34, 0.38, k * 0.155, 0.17, 0); bx(h, '#e6b06a', 0.012, 0.3, 0.34, k * 0.01, 0.17, 0); return { k, h }; });
  const chips = [...Array(6)].map(() => { const c = ball(G, '#ffd24a', 0.05, 0, 0, 0); c.userData.detached = true; return c; });
  // the looker: a glass on a jointed stalk
  bx(G, '#8890a8', 0.4, 0.1, 0.4, 1.75, 0.05, 0.1); const s1 = link(G, '#8890a8', 0.06), s2 = link(G, '#8890a8', 0.05), j = ball(G, '#c9ced8', 0.09, 0, 0, 0);
  const glass = grp(G); ring(glass, '#e8332f', 0.3, 0.055, 0, 0, 0); const sheen = ball(glass, '#d8f8ff', 0.05, -0.13, 0.13, 0);
  return { G: Root, tick(u) {
    const look1 = env(u, 0.08, 0.19, 0.31, 0.4), look2 = env(u, 0.71, 0.8, 0.9, 0.98);
    const flip = S(0.42, 0.49, u) * (1 - S(0.7, 0.76, u));
    T.rotation.y = PI * flip + 0.04 * sin(u * TAU * 5) * (1 - flip);
    
    const cut = env(u, 0.49, 0.53, 0.66, 0.69), dip = S(0.52, 0.6, u) * (1 - S(0.65, 0.69, u));
    // the arm is on the back face; turned about, the back is toward the eye
    const hinge = [0, 1.45, -0.08], sp = L3([0, 1.05, -0.17], L3([0.0, 1.25, -1.05], [0.0, 0.62, -1.08], dip), cut);
    saw.position.set(...sp); wheel.rotation.z = TAU * (40 * S(0.48, 0.7, u)); saw.scale.setScalar(L(0.75, 1, cut)); place(sawA, hinge, sp);
    const apart = S(0.57, 0.63, u) * (1 - S(0.88, 0.96, u));
    halves.forEach(({ k, h }) => { h.position.set(-0.35 + k * 0.14 * apart, 0, -0.2 + 1.16); h.rotation.z = -k * 0.3 * apart; h.position.y = 0.09 * apart; });
    const spray = env(u, 0.55, 0.57, 0.63, 0.65);
    chips.forEach((c, i) => { const p = (u * 40 + i / 6) % 1, a = i % 2 ? 1 : -1; c.visible = spray > 0.01; c.scale.setScalar(max(0.001, spray * sin(PI * p))); c.position.set(-0.35 + a * p * (0.3 + i * 0.07), 0.4 + 0.6 * sin(PI * p), 0.96 + 0.1 * (i - 3) * p); });
    // the lamp watches whoever is coming
    const watch = env(u, 0.04, 0.09, 0.38, 0.45), alarm = env(u, 0.66, 0.7, 0.76, 0.8);
    const hy = 2.12 + 0.02 * sin(u * TAU * 8) + 0.14 * alarm; place(lampS, [0, 1.83, 0], [0, hy, 0]); head.position.set(0, hy, 0);
    head.rotation.y = -PI * flip + 0.75 * max(watch, alarm) - 0.5 * env(u, 0.52, 0.55, 0.64, 0.67);
    le.scale.y = blink(u, 8, 0.02, 0.27, 0.86) * (1 + 0.4 * alarm) * (1 - 0.5 * env(u, 0.8, 0.83, 0.88, 0.91)); le.userData.look(0, -0.7 * env(u, 0.52, 0.55, 0.64, 0.67));
    const k = max(look1, look2);
    const g = L3([1.55, 1.85, 0.2], [0.05, 1.2, 0.72], k);
    g[0] += 0.14 * sin(u * TAU * 18) * k * (env(u, 0.19, 0.21, 0.29, 0.31) + env(u, 0.8, 0.82, 0.88, 0.9)); g[1] += 0.14 * sin(PI * k);
    glass.position.set(...g); glass.rotation.z = 0.15 * (1 - k);
    const elbow = [L(2.0, 1.35, k), L(1.0, 2.0, k), L(0.1, 0.35, k)];
    place(s1, [1.75, 0.1, 0.1], elbow); place(s2, elbow, [g[0] + 0.28, g[1] + 0.12, g[2]]); j.position.set(...elbow);
  } };
}

// ---- 9. the toe marker ------------------------------------------------------------------------------------------------------------------------
function chalk() {
  const { Root, G } = stage();
  const TIN = '#d8dde8', BAND = '#e8466a';
  G.position.set(0.1, 0, -0.06);
  const X = [-0.99, -0.33, 0.33, 0.99], HIT = [0, 2, 3], TH = 0.34, TIP = 0.42;
  const FL = grp(G, 0, TH, 0); FL.rotation.x = TIP;
  X.forEach((x) => { bx(FL, '#46628a', 0.6, 0.12, 0.6, x, -0.06, 0); bx(FL, '#8fb4d8', 0.54, 0.02, 0.54, x, 0, 0); rod(G, '#46628a', [x, 0, -0.1], [x, TH - 0.04, -0.02], 0.08); });
  const dots = HIT.map((i) => add(FL, new THREE.CylinderGeometry(0.23, 0.23, 0.07, 20), '#ff4fa0', X[i], 0.04, 0));
  // the can behind the row, its stamp on a boom out over it
  const C = grp(G, 0, 0, -0.68), B = grp(C, 0, 0.95, 0);
  const legs = [[-0.3, 0.1], [0.3, 0.1], [0, -0.3]].map(([x, z]) => ({ x, z, r: link(C, '#8890a8', 0.045), f: ball(C, '#8890a8', 0.085, x, 0.05, z, 1.2, 0.6, 1.2) }));
  add(B, new THREE.CylinderGeometry(0.36, 0.36, 0.66, 24), TIN, 0, 0, 0); add(B, new THREE.CylinderGeometry(0.372, 0.372, 0.22, 24), BAND, 0, -0.08, 0);
  for (const y of [-0.34, 0.34]) add(B, new THREE.CylinderGeometry(0.385, 0.385, 0.05, 24), '#aab2c4', 0, y, 0);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.13, 0.16, 0.35, 0.11));
  const boom = link(G, '#8890a8', 0.055), pist = link(G, '#e6e9f0', 0.04), head = grp(G); add(head, new THREE.CylinderGeometry(0.21, 0.24, 0.14, 20), '#ff4fa0', 0, 0, 0); ball(head, '#aab2c4', 0.09, 0, 0.09, 0);
  const lampA = link(G, '#8890a8', 0.03), lamp = grp(G); ball(lamp, '#fff36a', 0.1, 0, 0, 0); add(lamp, new THREE.CylinderGeometry(0.07, 0.16, 0.12, 16), '#38a8c8', 0, 0.08, 0);
  // the ball and its cup
  rod(G, '#8890a8', [-1.75, 0, 0], [-1.75, 0.5, 0], 0.05); add(G, new THREE.CylinderGeometry(0.17, 0.08, 0.14, 16), '#8890a8', -1.75, 0.55, 0);
  const b = ball(G, '#c36bff', 0.17, 0, 0, 0); b.userData.detached = true;
  // the tray that copies only the dotted ones
  const W = grp(G, -1.3, 0, 0.68); W.userData.detached = true; bx(W, '#e2a13a', 0.66, 0.08, 0.45, 0, 0.2, 0); for (const x of [-0.24, 0.24]) for (const z of [-0.24, 0.24]) disc(W, INK, 0.11, 0.06, x, 0.11, z); rod(W, '#e2a13a', [-0.33, 0.2, 0], [-0.52, 0.5, 0], 0.03);
  const copies = HIT.map(() => { const c = grp(G); c.userData.detached = true; bx(c, '#8fb4d8', 0.5, 0.07, 0.4, 0, 0, 0); add(c, new THREE.CylinderGeometry(0.16, 0.16, 0.05, 16), '#ff4fa0', 0, 0.05, 0); return c; });
  return { G: Root, tick(u) {
    // ball: cup -> 0 -> 2 -> 3 -> high arc back to the cup
    const stops = [[-1.75, 0.72], [X[0], TH + 0.21], [X[2], TH + 0.21], [X[3], TH + 0.21], [-1.75, 0.72]];
    const when = [[0.03, 0.11], [0.17, 0.25], [0.31, 0.39], [0.45, 0.6]], hi = [0.8, 1.1, 0.8, 1.45];
    let bp = stops[0];
    when.forEach(([a, c], i) => { if (u >= a) { const t = min(1, (u - a) / (c - a)); bp = [L(stops[i][0], stops[i + 1][0], t), L(stops[i][1], stops[i + 1][1], t) + hi[i] * 4 * t * (1 - t)]; } });
    const sq = Math.max(bump(u, 0.095, 0.135), bump(u, 0.235, 0.275), bump(u, 0.375, 0.415));
    b.position.set(bp[0], bp[1] - 0.05 * sq, 0); b.scale.set(1 + 0.25 * sq, 1 - 0.3 * sq, 1 + 0.25 * sq);
    // the can trots behind and stamps where the ball has just been
    const stampAt = [0.17, 0.31, 0.45];
    const goes = [[0.08, 0.14], [0.21, 0.28], [0.35, 0.42], [0.55, 0.66]], xs = [0.9, X[0], X[2], X[3], 0.9];
    let cx = xs[0], step = 0;
    goes.forEach(([a, c], i) => { if (u >= a) { cx = L(xs[i], xs[i + 1], S(a, c, u)); step = max(step, env(u, a, a + 0.02, c - 0.02, c)); } });
    C.position.x = cx;
    const hit = max(...stampAt.map((t) => env(u, t - 0.03, t, t + 0.015, t + 0.045))), wind = max(...stampAt.map((t) => env(u, t - 0.06, t - 0.035, t - 0.03, t)));
    B.position.y = 0.95 + 0.07 * step * sin(u * TAU * 40) ** 2 - 0.16 * hit + 0.07 * wind + 0.015 * sin(u * TAU * 11);
    B.rotation.z = -0.08 * step * sin(u * TAU * 20);
    legs.forEach((l, i) => { const up = 0.14 * step * max(0, sin(u * TAU * 40 + i * 2.1)); place(l.r, [l.x * 0.8, B.position.y - 0.3, l.z * 0.8], [l.x, 0.07 + up, l.z]); l.f.position.set(l.x, 0.07 + up, l.z); });
    const hy = 0.88 + 0.16 * wind - (0.88 - TH - 0.19) * hit;
    const top = [cx, B.position.y + 0.55, -0.05], hp = [cx, hy, 0];
    place(boom, [cx, B.position.y + 0.3, -0.68], top); place(pist, top, hp); head.position.set(...hp);
    const lp = [cx + 0.52, B.position.y + 0.08 - 0.25 * hit, -0.2]; place(lampA, [cx + 0.3, B.position.y + 0.25, -0.55], lp); lamp.position.set(...lp);
    eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.05, 0.52, 0.93); e.userData.look(max(-1, min(1, (bp[0] - cx) * 1.2)), -0.5); });
    // the tray rolls past, takes a copy of each dotted tile and wipes the dot
    const wx = u < 0.6 ? -1.3 : u < 0.86 ? L(-1.3, 1.2, S(0.6, 0.86, u)) : L(1.2, -1.3, S(0.89, 1, u));
    W.position.x = wx;
    const took = [0.625, 0.745, 0.8];
    dots.forEach((d, i) => { const on = S(stampAt[i], stampAt[i] + 0.012, u) * (1 - S(took[i], took[i] + 0.04, u)); const pop = 1 + 0.35 * bump(u, stampAt[i], stampAt[i] + 0.05); d.scale.set(max(0.001, on * pop), on > 0.001 ? 1 : 0.001, max(0.001, on * pop)); d.visible = on > 0.001; });
    copies.forEach((c, i) => { const t = S(took[i] - 0.01, took[i] + 0.04, u), gone = S(0.86, 0.9, u); const from = [X[HIT[i]], TH + 0.05, 0], to = [wx, 0.29 + i * 0.09, 0.68]; const p = L3(from, to, t); p[1] += 0.55 * sin(PI * t); c.position.set(...p); c.scale.setScalar(max(0.001, S(took[i] - 0.02, took[i], u) * (1 - gone))); c.visible = u > took[i] - 0.02 && gone < 0.999; });
  } };
}

// ---- 10. the lock that eats its key ------------------------------------------------------------------------------------------------------------------
function padlock() {
  const { Root, G } = stage();
  const BRASS = '#ffbe2e', DK = '#a9761a', STEEL = '#dfe4ee';
  // the little hatch it guards
  const HX = 0.55;
  bx(G, '#6a7286', 0.8, 0.34, 0.65, HX, 0.17, 0); bx(G, INK, 0.62, 0.02, 0.48, HX, 0.345, 0); disc(G, STEEL, 0.085, 0.03, HX - 0.18, 0.18, 0.335); bx(G, INK, 0.03, 0.09, 0.02, HX - 0.18, 0.18, 0.355);
  rod(G, STEEL, [HX + 0.4, 0.36, -0.33], [HX + 0.4, 0.36, 0.33], 0.055);
  const lid = grp(G, HX + 0.4, 0.39, 0); bx(lid, '#aab2c4', 0.82, 0.08, 0.66, -0.41, 0, 0); ball(lid, STEEL, 0.07, -0.68, 0.07, 0);
  // the light
  rod(G, '#6a7286', [-1.4, 0, -0.5], [-1.4, 1.9, -0.5], 0.05); const bulb = own(ball(G, '#fff6b0', 0.2, -1.4, 2.0, -0.5)); add(G, new THREE.CylinderGeometry(0.08, 0.27, 0.14, 16), '#6a7286', -1.4, 2.2, -0.5);
  const rays = [-2, -1, 1, 2].map((i) => { const a = i * 0.8, r = rod(G, '#fff6b0', [-1.4 + 0.3 * sin(a), 2.0 - 0.3 * cos(a), -0.5], [-1.4 + 0.42 * sin(a), 2.0 - 0.42 * cos(a), -0.5], 0.025); r.userData.detached = true; return r; });
  // the lock
  const C = grp(G, -0.62, 0, 0.1);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, DK, 0.09), f: ball(C, DK, 0.15, k * 0.28, 0.08, 0.06, 1.3, 0.6, 1.3) }));
  const B = grp(C, 0, 0.24, 0);
  bx(B, BRASS, 1.0, 0.92, 0.4, 0, 0.46, 0); for (const x of [-0.5, 0.5]) add(B, new THREE.CylinderGeometry(0.2, 0.2, 0.92, 16), BRASS, x * 0.96, 0.46, 0);
  bx(B, DK, 1.05, 0.08, 0.44, 0, 0.9, 0);
  const sh = grp(B, 0, 1.2, 0); ring(sh, STEEL, 0.36, 0.1, 0, 0, 0, PI); for (const x of [-0.36, 0.36]) rod(sh, STEEL, [x, -0.3, 0], [x, 0, 0], 0.1);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.22, 0.66, 0.21, 0.13));
  const mouth = grp(B, 0, 0.3, 0.21); disc(mouth, INK, 0.13, 0.03, 0, 0, 0); const slot = bx(mouth, INK, 0.11, 0.2, 0.03, 0, -0.13, 0);
  const armR = link(G, DK, 0.06), fist = ball(G, DK, 0.1, 0, 0, 0);
  const key = grp(G); key.userData.detached = true; ring(key, '#7ff0ff', 0.12, 0.045, -0.2, 0, 0); rod(key, '#7ff0ff', [-0.1, 0, 0], [0.26, 0, 0], 0.04); for (const x of [0.14, 0.24]) bx(key, '#7ff0ff', 0.06, 0.13, 0.05, x, -0.07, 0);
  const chain = [...Array(9)].map(() => { const l = ball(G, STEEL, 0.035, 0, 0, 0); l.userData.detached = true; return l; });
  // the crowbar that tries it
  const Cr = grp(G, 1.7, 0, 0.15); Cr.userData.detached = true; const cb = grp(Cr, 0, 0.45, 0);
  rod(cb, '#e8332f', [0, -0.05, 0], [0, 0.85, 0], 0.07); tube(cb, '#e8332f', [[0, 0.83, 0], [-0.03, 1.02, 0], [-0.18, 1.08, 0], [-0.3, 0.96, 0]], 0.065); bx(cb, '#e8332f', 0.2, 0.06, 0.14, -0.06, -0.06, 0);
  for (const k of [-1, 1]) eye(cb, -0.05, 0.62, k * 0.075 + 0.02, 0.07);
  const cf = [-1, 1].map((k) => ({ k, r: link(Cr, '#8a1f1d', 0.035), f: ball(Cr, '#8a1f1d', 0.08, k * 0.16, 0.05, 0, 1.3, 0.6, 1.2) }));
  return { G: Root, tick(u) {
    // shut the hatch, turn the key, swallow it; the crowbar fails; lights out and on; cough it up; open
    const reach = env(u, 0.03, 0.09, 0.12, 0.16), shutting = S(0.09, 0.14, u) * (1 - S(0.9, 0.97, u));
    const turn = env(u, 0.15, 0.19, 0.25, 0.28), gulp = S(0.28, 0.35, u) * (1 - S(0.79, 0.85, u));
    const dark = S(0.66, 0.69, u) * (1 - S(0.74, 0.77, u)), cough = bump(u, 0.77, 0.83);
    lid.rotation.z = -1.7 * (1 - shutting);
    const smug = env(u, 0.37, 0.41, 0.62, 0.66);
    B.position.y = 0.24 + 0.015 * sin(u * TAU * 8) - 0.07 * bump(u, 0.33, 0.39) - 0.1 * dark + 0.22 * cough;
    B.rotation.z = -0.12 * reach - 0.14 * turn + 0.11 * smug - 0.16 * cough;
    B.scale.set(1 + 0.07 * bump(u, 0.34, 0.4), 1 - 0.07 * bump(u, 0.34, 0.4), 1);
    sh.position.y = 1.2 + 0.1 * bump(u, 0.36, 0.42) + 0.1 * cough;
    feet.forEach(({ k, r, f }) => { const up = 0.12 * max(0, k) * bump(u, 0.45, 0.5) + 0.12 * max(0, k) * bump(u, 0.52, 0.57); place(r, [k * 0.25, B.position.y + 0.04, 0], [k * 0.28, 0.09 + up, 0.05]); f.position.set(k * 0.28, 0.09 + up, 0.06); });
    const gape = max(env(u, 0.29, 0.32, 0.36, 0.38), env(u, 0.77, 0.79, 0.84, 0.87));
    mouth.scale.setScalar(1 + 1.0 * gape); slot.scale.y = 1 - 0.5 * gape;
    const at = [C.position.x, B.position.y + 0.3, 0.55];
    const carry = [C.position.x + 0.72, B.position.y + 0.55, 0.4];
    const lock = [HX - 0.2, 0.2, 0.5];
    let k = L3(carry, lock, turn); k = L3(k, L3(at, [at[0], at[1], 0.16], S(0.34, 0.37, u) * (1 - S(0.8, 0.82, u))), gulp);
    key.position.set(...k);
    key.rotation.set(4 * bump(u, 0.19, 0.25), -PI / 2 * max(turn, gulp) , 0);
    key.scale.setScalar(max(0.001, 1 - S(0.34, 0.375, u) * (1 - S(0.79, 0.825, u)))); key.visible = key.scale.x > 0.01;
    const sj = [C.position.x + 0.55, B.position.y + 0.35, 0.05];
    const hand = L3(L3(carry, lock, turn), [C.position.x + 0.78, B.position.y + 0.3, 0.25], gulp);
    const grip = [hand[0] - 0.2, hand[1], hand[2]]; place(armR, sj, grip); fist.position.set(...grip);
    chain.forEach((l, i) => { const t = (i + 0.5) / 9, from = [C.position.x + 0.5, B.position.y + 0.12, 0.2]; const to = [key.position.x - 0.2 * (1 - max(turn, gulp)), key.position.y, key.position.z]; const p = L3(from, to, t); p[1] = max(0.05, p[1] - 0.28 * sin(PI * t) * (1 - gulp)); l.position.set(...p); l.scale.setScalar(max(0.001, 1 - S(0.32, 0.37, u) * (1 - S(0.8, 0.84, u)))); l.visible = l.scale.x > 0.01; });
    const eyeShut = max(dark, smug * 0.6);
    eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.02, 0.9) * (1 - 0.85 * eyeShut); e.userData.look(env(u, 0.4, 0.44, 0.62, 0.66) + 0.6 * turn, -0.8 * max(reach, turn)); });
    tint(bulb, '#fff6b0', '#2a2f40', dark); rays.forEach((r) => { r.scale.set(1 - dark * 0.99, 1 - dark * 0.99, 1 - dark * 0.99); });
    // the crowbar: walks up, jams its claw at the lid twice, is thrown back, goes away
    const come = S(0.37, 0.45, u) * (1 - S(0.6, 0.68, u)), pry1 = env(u, 0.45, 0.49, 0.5, 0.52), pry2 = env(u, 0.52, 0.55, 0.555, 0.57);
    Cr.position.x = 1.72 - 0.34 * come + 0.3 * bump(u, 0.56, 0.63);
    Cr.position.y = 0.3 * bump(u, 0.565, 0.625);
    cb.rotation.z = 0.62 * max(pry1, pry2) - 0.3 * bump(u, 0.555, 0.63) + 0.05 * sin(u * TAU * 9);
    const walking = env(u, 0.37, 0.39, 0.43, 0.45) + env(u, 0.6, 0.62, 0.66, 0.68);
    cf.forEach(({ k, r, f }) => { const up = 0.12 * walking * max(0, k * sin(u * TAU * 30)); place(r, [0, 0.42, 0], [k * 0.16, 0.06 + up, 0]); f.position.set(k * 0.16, 0.06 + up, 0); });
  } };
}

// ---- 11. the pacer -------------------------------------------------------------------------------------------------------------------------------------------
function pacer() {
  const { Root, G } = stage();
  const STEEL = '#dfe4ee', LEG = 1.3, D = 0.5;
  bx(G, '#3d4356', 3.8, 0.08, 0.7, 0, 0.04, 0);
  const Y = 0.08;
  // dots at each place a foot comes down
  const DX = [-1.55, -1.05, -0.55, -0.05, 1.15, 1.65];
  const dots = DX.map((x) => add(G, new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18), '#7ff0ff', x, Y + 0.02, 0));
  const legs = [['#ffc92e', '#e8b887', 0.11], ['#dfe4ee', '#8890a8', 0.06]].map(([c, t, w]) => ({ up: link(G, c, w, w), tip: link(G, t, 0.01, w), lead: link(G, '#20242f', 0.008, 0.035) }));
  const head = grp(G); disc(head, '#dfe4ee', 0.24, 0.26, 0, 0, 0); disc(head, '#8890a8', 0.09, 0.3, 0, -0.11, 0); rod(head, '#dfe4ee', [0, 0.18, 0], [0, 0.48, 0], 0.085); for (let i = 0; i < 4; i++) add(head, new THREE.CylinderGeometry(0.11, 0.11, 0.035, 14), '#8890a8', 0, 0.27 + i * 0.06, 0);
  const eyes = [eye(head, 0, 0.05, 0.15, 0.13)];
  const flag = grp(head, 0, 0.45, 0); rod(flag, PALE, [0, 0, 0], [0, 0.6, 0], 0.025); bx(flag, '#e8332f', 0.45, 0.28, 0.03, 0.23, 0.45, 0);
  // the blink of dark: a blind that drops from its rail
  rod(G, '#6a7286', [-0.25, 2.55, 0.55], [1.95, 2.55, 0.55], 0.06); rod(G, '#6a7286', [1.95, 0, 0.55], [1.95, 2.55, 0.55], 0.05);
  const blind = grp(G, 0.82, 2.52, 0.55); bx(blind, '#07080e', 2.05, 2.4, 0.04, 0, -1.2, 0);
  // a red lamp on the blind: the only thing to be seen while it is down
  const red = ball(G, '#e8332f', 0.13, 0.82, 1.3, 0.62); red.userData.detached = true;
  // foot moves: [start, end, which foot, to x]; a foot swings round the other one, out to the front
  const F0 = [-1.55, -1.05];
  const MV = [[0.04, 0.09, 0, -0.55], [0.11, 0.16, 1, -0.05], [0.18, 0.23, 0, 0.45],
    [0.265, 0.3, 1, 1.15, 'dark'], [0.3, 0.33, 0, 1.65, 'dark'],
    [0.385, 0.43, 0, 0.65], // a step it stops short of, looking back
    [0.53, 0.59, 0, -0.05], // back: one foot on each side of the gap
    // home, ending where it began
    [0.77, 0.82, 1, -0.55], [0.82, 0.87, 0, -1.55], [0.88, 0.94, 1, -1.05]];
  return { G: Root, tick(u) {
    const feet = F0.map((x) => [x, 0, 0]);
    for (const [a, b, w, to] of MV) {
      if (u < a) break;
      const k = S(a, b, u), from = feet[w][0], piv = feet[1 - w][0];
      // round the standing foot in plan: angle goes half a turn
      const r0 = from - piv, r1 = to - piv, ang = PI * k, x = piv + L(r0, r1, k), z = (Math.sign(r0) !== Math.sign(r1) ? 0.42 * sin(ang) : 0);
      feet[w] = [x, k < 1 ? 0.2 * sin(PI * k) : 0, z];
    }
    const A = feet[0], B = feet[1], mid = [(A[0] + B[0]) / 2, 0, (A[2] + B[2]) / 2];
    const half = Math.hypot(A[0] - B[0], A[2] - B[2]) / 2, H = Math.sqrt(max(0.2, LEG * LEG - half * half));
    const doubt = env(u, 0.34, 0.37, 0.45, 0.48), bow = max(...[0.09, 0.16, 0.23].map((t) => bump(u, t - 0.02, t + 0.035)));
    const hp = [mid[0], Y + H + (A[1] + B[1]) / 2 + 0.012 * sin(u * TAU * 9), mid[2]];
    [A, B].forEach((f, i) => { const foot = [f[0], Y + f[1] + 0.02, f[2]], cut = L3(hp, foot, 0.72); place(legs[i].up, hp, cut); place(legs[i].tip, foot, cut); place(legs[i].lead, foot, L3(hp, foot, 0.9)); });
    head.position.set(...hp);
    const meas = env(u, 0.6, 0.64, 0.74, 0.78);
    head.rotation.z = -0.22 * bow + 0.2 * doubt + 0.28 * sin((u - 0.61) * TAU * 14) * meas;
    head.rotation.y = -0.8 * env(u, 0.35, 0.39, 0.44, 0.47);
    const shock = env(u, 0.345, 0.37, 0.4, 0.43);
    head.scale.setScalar(1 + 0.12 * shock);
    eyes.forEach((e) => { e.scale.y = blink(u, 9, 0.02, 0.2, 0.75) * (1 + 0.45 * shock); e.userData.look(-doubt + 0.8 * sin((u - 0.61) * TAU * 14) * meas, -0.8 * max(bow, meas) - 0.2); });
    const fl = S(0.65, 0.7, u) * (1 - S(0.76, 0.8, u));
    flag.scale.setScalar(max(0.001, fl * (1 + 0.15 * bump(u, 0.69, 0.73)))); flag.visible = fl > 0.001; flag.rotation.y = 0.5 * sin(u * TAU * 18) * fl;
    const shut = S(0.225, 0.26, u) * (1 - S(0.34, 0.37, u));
    blind.scale.y = L(0.04, 1, shut);
    const lit = max(0.001, S(0.6, 1, shut) * (1 + 0.35 * sin(u * TAU * 36))); red.scale.setScalar(lit); red.visible = lit > 0.002;
    // each dot appears as a foot lands on it, and is picked up on the way home
    const on = [0.001, 0.001, 0.09, 0.16, 0.3, 0.33], off = [0.975, 0.95, 0.9, 0.85, 0.83, 0.815];
    dots.forEach((d, i) => { const k = i < 2 ? 1 : S(on[i] - 0.004, on[i] + 0.015, u) * (1 - S(off[i] - 0.03, off[i], u)); const s = max(0.001, k * (1 + 0.5 * bump(u, on[i], on[i] + 0.04))); d.scale.set(s, 1, s); d.visible = s > 0.01; });
  } };
}

// ---- 12. the sealed pen ---------------------------------------------------------------------------------------------------------------------------------------------
function press() {
  const { Root, G } = stage();
  const IRON = '#5a6277', DK = '#3a4054', BRASS = '#ffbe2e', STONE = '#d6d0bc', RED = '#e8332f';
  const loose = (o) => { o.userData.detached = true; return o; };
  // the strongbox with the stone inside; its two lids open and the stone comes up
  const BX = 0.5;
  bx(G, IRON, 1.4, 0.8, 0.7, BX, 0.4, 0); bx(G, DK, 1.44, 0.09, 0.74, BX, 0.8, 0);
  disc(G, BRASS, 0.2, 0.05, BX, 0.38, 0.37); disc(G, DK, 0.12, 0.03, BX, 0.38, 0.4); for (let i = 0; i < 4; i++) rod(G, BRASS, [BX, 0.38, 0.42], [BX + 0.17 * cos(i * PI / 2 + 0.4), 0.38 + 0.17 * sin(i * PI / 2 + 0.4), 0.42], 0.028);
  for (const x of [-0.6, 0.6]) for (const y of [0.1, 0.7]) ball(G, BRASS, 0.05, BX + x, y, 0.36);
  const lids = [-1, 1].map((k) => { const h = grp(G, BX + k * 0.7, 0.87, 0.02); bx(h, BRASS, 0.7, 0.07, 0.66, -k * 0.35, 0, 0); return { h, k }; });
  const tab = grp(G, BX, 0, -0.02);
  bx(tab, STONE, 0.98, 0.86, 0.18, 0, 0, 0); disc(tab, '#8f8a78', 0.04, 0.02, -0.4, 0.34, 0.1); disc(tab, '#8f8a78', 0.04, 0.02, 0.4, 0.34, 0.1);
  for (const y of [0.22, 0.02]) bx(tab, '#4a4458', 0.74, 0.085, 0.03, 0, y, 0.1);
  const piston = link(G, '#dfe4ee', 0.1);
  const fresh = own(bx(tab, '#ff8a1e', 0.76, 0.12, 0.04, 0, -0.2, 0.11));
  // the being: a press on two feet, a lamp with one eye for a head, one long arm holding the die over the box
  const PX = -0.55;
  for (const k of [-1, 1]) ball(G, DK, 0.2, PX + k * 0.17, 0.08, 0.12, 1.2, 0.5, 1.3);
  rod(G, BRASS, [PX, 0.1, -0.1], [PX, 2.38, -0.1], 0.13); ball(G, BRASS, 0.16, PX, 2.38, -0.1);
  rod(G, BRASS, [PX, 2.38, -0.1], [BX, 2.56, -0.02], 0.095); ball(G, BRASS, 0.14, BX, 2.56, -0.02);
  const stem = link(G, '#dfe4ee', 0.085), die = grp(G, BX, 2.3, 0.02); bx(die, RED, 0.74, 0.24, 0.42, 0, 0, 0); bx(die, '#8a1426', 0.82, 0.08, 0.46, 0, -0.14, 0); ball(die, RED, 0.14, 0, 0.16, 0);
  const neck = link(G, BRASS, 0.07), head = grp(G); ball(head, '#7ff0ff', 0.3, 0, 0, 0); add(head, new THREE.CylinderGeometry(0.16, 0.36, 0.18, 20), BRASS, 0, 0.25, 0); const le = eye(head, 0, -0.02, 0.24, 0.18);
  const brow = bx(head, DK, 0.34, 0.07, 0.14, 0, 0.16, 0.31);
  // the slips come in on a shelf, one at a time
  rod(G, DK, [PX, 0.8, -0.1], [-1.55, 0.8, 0.15], 0.06);
  const slip = (sealed) => { const s = loose(grp(G)); bx(s, PALE, 0.74, 0.92, 0.05, 0, 0, 0); for (const y of [0.3, 0.16]) bx(s, IRON, 0.5, 0.055, 0.01, 0, y, 0.03);
    if (sealed) { for (const k of [-1, 1]) { const r = bx(s, '#8a1426', 0.11, 0.3, 0.015, k * 0.1, -0.3, 0.032); r.rotation.z = k * 0.45; } for (let i = 0; i < 10; i++) disc(s, RED, 0.07, 0.03, 0.17 * cos(i / 10 * TAU), -0.13 + 0.17 * sin(i / 10 * TAU), 0.04); disc(s, RED, 0.18, 0.05, 0, -0.13, 0.05); disc(s, BRASS, 0.07, 0.02, 0, -0.13, 0.085); }
    else for (let i = 0; i < 8; i++) { const d = ring(s, '#9a96a8', 0.19, 0.02, 0, -0.15, 0.035, 0.45); d.rotation.z = i / 8 * TAU; }
    return s; };
  const bad = slip(false), good = slip(true);
  const cross = loose(grp(G, -1.3, 1.45, 0.45)); for (const k of [-1, 1]) { const b = bx(cross, RED, 1.0, 0.17, 0.06, 0, 0, k * 0.01); b.rotation.z = k * PI / 4; }
  // the clock: it freezes, greys and shows a pause while the stone is written
  const CX = 1.62, CY = 2.12;
  rod(G, IRON, [CX, 0, -0.35], [CX, CY - 0.4, -0.35], 0.06); bx(G, IRON, 0.4, 0.07, 0.3, CX, 0.035, -0.35);
  disc(G, IRON, 0.48, 0.1, CX, CY, -0.35); const face = own(disc(G, PALE, 0.4, 0.04, CX, CY, -0.29));
  const hand = grp(G, CX, CY, -0.24); bx(hand, INK, 0.08, 0.34, 0.03, 0, 0.14, 0); ball(hand, INK, 0.065, 0, 0, 0);
  const bars = loose(grp(G, CX, CY, -0.19)); for (const k of [-1, 1]) bx(bars, '#2a3aa0', 0.13, 0.46, 0.04, k * 0.13, 0, 0);
  const chips = [...Array(10)].map(() => loose(bx(G, STONE, 0.1, 0.1, 0.06, 0, 0, 0)));
  const spark = loose(grp(G, BX, 1.82, 0.3)); for (let i = 0; i < 9; i++) { const a = -0.5 + i / 8 * (PI + 1); loose(rod(spark, i % 2 ? '#ffffff' : '#ffe23a', [cos(a) * 0.5, sin(a) * 0.2, 0], [cos(a) * 0.82, sin(a) * 0.55, 0], 0.05, 0.012)); }
  return { G: Root, tick(u) {
    // .0-.1 the blank slip; .1-.27 a shake and a red cross, flung back; .3-.4 the sealed one; .42 the clock stops; .46-.54 the stone comes up;
    // .62 struck; .74-.82 it goes down; .84 the clock runs again
    const inB = S(0.02, 0.09, u), fling = S(0.23, 0.29, u);
    const bs = S(0.015, 0.05, u) * (1 - S(0.4, 1, fling));
    bad.position.set(L(-1.75, -1.3, inB) - 0.3 * fling, 1.34 + 0.55 * sin(PI * fling) - 0.2 * fling, 0.3); bad.rotation.z = 1.6 * fling; bad.scale.setScalar(max(0.001, bs * 0.95)); bad.visible = bs > 0.002;
    const cs = env(u, 0.14, 0.165, 0.245, 0.285); cross.scale.setScalar(max(0.001, cs * (1 + 0.25 * bump(u, 0.15, 0.19)))); cross.visible = cs > 0.002;
    const inG = S(0.31, 0.38, u), feed = S(0.45, 0.52, u);
    const gs = S(0.3, 0.34, u) * (1 - S(0.5, 1, feed));
    good.position.set(L(L(-1.75, -1.3, inG), PX, feed), 1.34 - 0.35 * feed, L(0.3, -0.05, feed)); good.scale.setScalar(max(0.001, gs * 0.95)); good.visible = gs > 0.002;
    const lookSlip = max(env(u, 0.06, 0.1, 0.24, 0.29), env(u, 0.36, 0.39, 0.46, 0.5)), no = env(u, 0.13, 0.15, 0.22, 0.25), yes = env(u, 0.39, 0.4, 0.44, 0.46), lookStone = S(0.5, 0.55, u) * (1 - S(0.76, 0.82, u));
    const nod = yes * sin((u - 0.39) * TAU * 14) ** 2;
    const hp = [PX - 0.12 * lookSlip + 0.16 * lookStone, 2.82 - 0.62 * lookSlip - 0.22 * nod - 0.12 * lookStone + 0.012 * sin(u * TAU * 11), 0.12 + 0.3 * lookSlip];
    place(neck, [PX, 2.38, -0.1], hp); head.position.set(...hp);
    head.rotation.set(0.2 * lookSlip + 0.35 * nod, -0.75 * lookSlip + 0.7 * lookStone + 0.8 * sin((u - 0.13) * TAU * 17) * no, 0.12 * lookSlip);
    le.userData.look(-0.5 * lookSlip + 0.6 * lookStone, -0.5 * lookSlip - 0.4 * lookStone); le.scale.y = blink(u, 9, 0.01, 0.66, 0.9);
    brow.rotation.z = 0.45 * no; brow.position.y = 0.17 + 0.07 * yes - 0.03 * no;
    const open = S(0.44, 0.5, u) * (1 - S(0.79, 0.84, u)), rise = S(0.48, 0.55, u) * (1 - S(0.74, 0.8, u));
    lids.forEach(({ h, k }) => { h.rotation.z = -k * 2.0 * open; });
    const thud = bump(u, 0.615, 0.66);
    // (the piston under the stone keeps it on its box all the way up)
    const ty = L(0.4, 1.3, rise) - 0.09 * thud; tab.position.y = ty; tab.scale.set(1, L(0.7, 1, rise), 1); place(piston, [BX, 0.55, -0.02], [BX, ty - 0.3, -0.02]);
    const wind = env(u, 0.54, 0.58, 0.595, 0.62), strike = S(0.595, 0.62, u) * (1 - S(0.66, 0.71, u));
    const dy = 2.24 + 0.16 * wind - (2.24 - (1.3 + 0.43 + 0.18 - 0.09 * thud)) * strike + 0.01 * sin(u * TAU * 8);
    die.position.y = dy; place(stem, [BX, 2.56, -0.02], [BX, dy + 0.1, 0.02]);
    const cut = S(0.618, 0.628, u) * (1 - S(0.82, 0.84, u)); fresh.scale.x = max(0.001, cut); fresh.visible = cut > 0.002; tint(fresh, '#fff27a', '#e8651e', S(0.64, 0.72, u));
    const f = min(1, max(0, (u - 0.62) / 0.11));
    chips.forEach((c, i) => { const k = i % 2 ? 1 : -1, n = floor(i / 2); c.position.set(BX + k * (0.5 + (0.25 + 0.1 * n) * f), 1.72 + (0.3 + 0.13 * n) * sin(PI * f) - (0.4 + 0.1 * n) * f * f, 0.25); c.rotation.z = f * 6 * k; c.scale.setScalar(max(0.001, sin(PI * f) * 1.2)); c.visible = c.scale.x > 0.002; });
    const sk = env(u, 0.615, 0.63, 0.65, 0.69); spark.scale.setScalar(max(0.001, sk)); spark.visible = sk > 0.002;
    const still = env(u, 0.42, 0.45, 0.82, 0.85);
    tint(face, PALE, '#8fa2e8', still); bars.scale.setScalar(max(0.001, still * (1 + 0.2 * bump(u, 0.43, 0.48)))); bars.visible = still > 0.002;
    // two turns of the hand in each loop, none of them while the stone is written
    const t = u < 0.43 ? u / 0.59 * 1 : u < 0.84 ? 0.43 / 0.59 : (0.43 + (u - 0.84)) / 0.59;
    hand.rotation.z = -TAU * 2 * t;
  } };
}

sketch('b6-vmm-cuckoo-vmm', cuckoo, 1.5, 1.2, 0, 8);
sketch('b6-vmm-jack-vmm', jack, 1.8, 1.32, 0, 8);
sketch('b6-vmm-costume-vmm', costume, 1.68, 1.04, 0, 9);
sketch('b6-r1-knocker-ring-1', knocker, 1.5, 1.15, 0, 8);
sketch('b6-r1-key-ring-1', keys, 2.15, 1.55, 0, 8);
sketch('b6-r1-disguise-ring-1', disguise, 1.8, 1.3, 0, 9);
sketch('b6-ept-drawers-ept', drawers, 1.6, 1.15, 0, 9);
sketch('b6-ept-screen-ept', screen, 1.75, 1.15, 0, 8);
sketch('b6-ept-chalk-ept', chalk, 1.72, 0.8, 0, 9);
sketch('b6-r2-padlock-ring-2', padlock, 1.7, 1.05, 0, 9);
sketch('b6-r2-stride-ring-2', pacer, 1.7, 1.25, 0, 9);
sketch('b6-r2-press-ring-2', press, 1.78, 1.42, 0, 10);

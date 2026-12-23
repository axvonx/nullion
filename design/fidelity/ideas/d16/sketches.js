// Set d16: band gap and Landauer limit, with a sign for what each one does.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline, reload, tick, star, arrow, pop, show } from '../lib/signs.js';

// ---- shared
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const stage = () => { const G = new THREE.Group(), R = grp(G); R.rotation.y = 0.55; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const tint = (o, a, b, k) => o.material.color.set(a).lerp(new THREE.Color(b), min(1, max(0, k)));
const free = (o) => { o.userData.detached = true; return o; };
const hide = (o, s) => o.scale.setScalar(max(0.001, s));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-3, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 28), c, x, y, z);
const extrude = (pts, depth, holes = []) => { const sh = (q) => { const s = new THREE.Shape(); q.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; }; const s = sh(pts); for (const h of holes) s.holes.push(sh(h)); const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return g; };
const slab = (p, c, x = 0, y = 0, z = 0) => add(p, new THREE.BufferGeometry(), c, x, y, z);
const reshape = (o, pts, depth, holes) => { o.geometry.dispose(); o.geometry = extrude(pts, depth, holes); };
const eye = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.66); return { e, q, look(a, b) { q.position.set(a * r * 0.5, b * r * 0.5, r * 0.68); } }; };

// a figure 1, centred on the group, h high
const one = (p, c, h, r) => { for (const [a, b] of [[[0.02 * h, -0.5 * h], [0.02 * h, 0.5 * h]], [[0.02 * h, 0.5 * h], [-0.24 * h, 0.24 * h]], [[-0.2 * h, -0.5 * h], [0.24 * h, -0.5 * h]]]) { free(rod(p, c, [...a, 0], [...b, 0], r, r)); for (const q of [a, b]) free(ball(p, c, r, ...q, 0)); } };

function slipper() {
  const { G, R } = stage();
  const BLUE = '#a8e4ff', DEEP = '#5cb4ee', WALL = '#3d4a88', TRIM = '#7d8fe0';
  bx(R, WALL, 0.32, 1.5, 1.2, 0, 0.75, 0); bx(R, TRIM, 0.4, 0.09, 1.28, 0, 1.52, 0); bx(R, TRIM, 0.4, 0.08, 1.28, 0, 0.04, 0); for (const y of [0.42, 0.8, 1.18]) bx(R, TRIM, 0.34, 0.025, 1.22, 0, y, 0);
  const B = free(grp(R)); ball(B, BLUE, 0.39, 0, 0, 0); ball(B, '#ffffff', 0.07, -0.19, 0.21, 0.29);
  const tail = ball(B, DEEP, 0.15, -0.3, -0.26, -0.06, 1.2, 0.8, 0.9);
  const hands = [-1, 1].map((k) => ball(B, DEEP, 0.1, k * 0.36, -0.1, 0.12));
  const eyes = [-1, 1].map((k) => eye(B, k * 0.14, 0.06, 0.34, 0.115));
  const mouth = ball(B, INK, 0.06, 0, -0.14, 0.37, 1, 1, 0.5);
  const rip = [0, 1].map(() => free(torus(R, '#d9f6ff', 0.3, 0.035, 0, 0.74, 0.68)));
  const hit = [0, 1].map(() => star(R, '#ffe14a', 1, -0.19, 0.74, 4, 0.14)); hit.forEach((h) => { h.position.z = 0.72; });
  const HIT = 0.54; // centre when its face meets the wall
  // (time, x): two bumps, through, a lean, and it falls back through
  const WAY = [[0, -0.73], [0.06, -0.73], [0.12, -HIT], [0.18, -0.75], [0.21, -0.79], [0.27, -HIT], [0.33, -0.75], [0.37, -0.79], [0.45, -HIT], [0.55, HIT + 0.1], [0.6, 0.73], [0.72, 0.73], [0.8, HIT], [0.85, HIT], [0.93, -0.77], [1, -0.73]];
  const at = (u) => { let i = 0; while (i < WAY.length - 2 && u > WAY[i + 1][0]) i++; const [a, p] = WAY[i], [b, q] = WAY[i + 1]; return L(p, q, S(a, b, u)); };
  return { G, tick(u) {
    const x = at(u), bonk = bump(u, 0.095, 0.155) + bump(u, 0.245, 0.305);
    const thin = max(0, 1 - Math.abs(x) / 0.5);
    B.position.set(x, 0.74 + 0.08 * sin(u * TAU * 4), 0.06);
    B.scale.set(1 - 0.28 * bonk - 0.35 * thin, 1 + 0.2 * bonk + 0.08 * thin, 1);
    B.rotation.z = -0.12 * (at(min(1, u + 0.03)) - x) * 6 + 0.35 * env(u, 0.76, 0.8, 0.85, 0.89) + 0.2 * sin(u * TAU * 12) * env(u, 0.3, 0.33, 0.35, 0.38);
    const wow = env(u, 0.56, 0.6, 0.66, 0.72) + env(u, 0.92, 0.94, 0.98, 1), ouch = bump(u, 0.11, 0.19) + bump(u, 0.26, 0.34), lean = env(u, 0.76, 0.8, 0.84, 0.86);
    const back = env(u, 0.66, 0.7, 0.73, 0.77);
    eyes.forEach((e) => { e.e.scale.set(1 + 0.3 * wow, (1 + 0.3 * wow) * (1 - 0.85 * min(1, ouch)) * (1 - 0.7 * lean) * blink(u, 7, 0.03, 0.64), 1); e.look(x < 0 ? 0.8 - 1.6 * wow * S(0.9, 0.93, u) : 0.3 - 1.2 * back, 0.1); });
    mouth.scale.set(0.8 + 0.5 * wow, 0.35 + 1.3 * wow, 0.5);
    // rings spread on the wall while it is inside it, a knock star when it is turned back
    rip.forEach((r, i) => { let k = 0; for (const [a, b] of [[0.455, 0.6], [0.855, 0.97]]) { const t = (u - a - i * 0.04) / (b - a); if (t > 0 && t < 1) k = t; } show(r, k ? (0.45 + 1.5 * k) * (1 - S(0.7, 1, k)) : 0); });
    show(hit[0], 0.75 * pop(0.11, 0.19, u, 0.02)); show(hit[1], 0.75 * pop(0.26, 0.34, u, 0.02));
    hit.forEach((h, i) => { h.position.y = i ? 0.98 : 0.56; h.rotation.z = i * 0.5; });
    hands.forEach((h, i) => { h.position.y = -0.1 + 0.2 * wow + 0.03 * sin(u * TAU * 8 + i * 3); });
  } };
}
sketch('wall-ghost-bandgap--sign', slipper, 1.08, 0.8, 0, 7);

function stack() {
  const { G, R } = stage();
  const SPEC = [[0.48, '#ff4a4a'], [0.37, '#ffb52e'], [0.28, '#43d860'], [0.21, '#3f7dff']];
  const balls = SPEC.map(([r, col]) => { const g = free(grp(R)); const skin = own(ball(g, '#a9bcd8', r, 0, 0, 0)); ball(g, '#ffffff', r * 0.17, -r * 0.45, r * 0.45, r * 0.75); const rays = grp(g); rays.userData.detached = true; for (const side of [0, Math.PI]) for (const d of [-0.55, 0, 0.55]) { const a = side + d; free(rod(rays, col, [cos(a) * (r + 0.09), sin(a) * (r + 0.09), 0], [cos(a) * (r + 0.27), sin(a) * (r + 0.27), 0], 0.035, 0.035)); } return { r, col, g, skin, rays }; });
  const E = free(grp(R)); const eyes = [-1, 1].map((k) => eye(E, k * 0.1, 0, 0, 0.1));
  return { G, tick(u) {
    let under = 0;
    balls.forEach((b, i) => {
      const hop = bump(u, 0.05 + i * 0.025, 0.19 + i * 0.025) + bump(u, 0.23 + i * 0.025, 0.37 + i * 0.025);
      const on = S(0.45 + i * 0.08, 0.51 + i * 0.08, u) * (1 - S(0.85, 0.93, u)), pop = bump(u, 0.45 + i * 0.08, 0.55 + i * 0.08);
      const s = 1 + 0.15 * pop, cy = under + b.r * s + 0.11 * hop + 0.06 * pop - (i ? 0.025 : 0);
      const x = 0.07 * i * sin(u * TAU * 3 - i * 0.9);
      b.g.position.set(x, cy, 0); b.g.scale.set(s, s * (1 + 0.012 * sin(u * TAU * 6 - i)), s);
      tint(b.skin, '#a9bcd8', b.col, on);
      show(b.rays, on * (1 + 0.35 * pop + 0.08 * sin(u * TAU * 12 + i * 1.7)) / s);
      under = cy + b.r * s;
    });
    const t = balls[3].g.position; E.position.set(t.x, t.y + 0.05, 0.19);
    const up = env(u, 0.78, 0.82, 0.88, 0.92);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.02, 0.42, 0.95); e.look(sin(u * TAU * 2) * 0.5 * (1 - up), -env(u, 0.46, 0.5, 0.56, 0.6) + up * 0.5); });
  } };
}
sketch('bg-dots-bandgap--sign', stack, 1.5, 1.35, 0, 6);

function lantern() {
  const { G, R } = stage();
  const FR = '#f2c14e', FR2 = '#a8741f', FIRE = '#fff6b0';
  const B = grp(R);
  for (const x of [-0.28, 0.28]) for (const z of [-0.2, 0.2]) rod(B, FR, [x, 0.06, z], [x, 0.66, z], 0.045);
  bx(B, FR, 0.72, 0.11, 0.54, 0, 0.05, 0); bx(B, FR, 0.72, 0.11, 0.54, 0, 0.67, 0); rod(B, FR2, [0, 0.7, 0], [0, 0.9, 0], 0.3, 0.06);
  const vane = grp(B, 0, 0.9, 0); rod(vane, FR2, [0, -0.02, 0], [0, 0.15, 0], 0.035); const prop = grp(vane, 0, 0.15, 0); for (const k of [-1, 1]) ball(prop, FR, 0.2, k * 0.2, 0, 0, 1, 0.28, 0.55);
  const fl = grp(B, 0, 0.32, 0); const flame = own(ball(fl, FIRE, 0.23, 0, 0, 0, 1, 1.05, 0.9)); const tip = own(ball(fl, FIRE, 0.12, 0, 0.21, 0, 0.8, 1.4, 0.8));
  const eyes = [-1, 1].map((k) => eye(fl, k * 0.09, 0.02, 0.18, 0.078));
  const rays = free(grp(B, 0, 0.36, -0.28)); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; rod(rays, FIRE, [cos(a) * 0.5, sin(a) * 0.5, 0], [cos(a) * (i % 2 ? 0.66 : 0.76), sin(a) * (i % 2 ? 0.66 : 0.76), 0], 0.05, 0.016); }
  // the sideways dart draws its own arrow under it
  const WAY = '#6fe6ff', shaft = free(bx(R, WAY, 1, 0.13, 0.08, 0, 0.2, 0.36)), head = outline(R, WAY, [[-0.14, 0.23], [0.24, 0], [-0.14, -0.23]], 1, 0, 0.2); head.position.z = 0.36;
  return { G, tick(u) {
    const d1 = S(0.34, 0.5, u), d2 = S(0.84, 1, u), x = L(L(-0.43, 0.43, d1), -0.43, d2);
    const go = sin(Math.PI * d1) + sin(Math.PI * d2), dir = sin(Math.PI * d1) > sin(Math.PI * d2) ? sin(Math.PI * d1) : -sin(Math.PI * d2);
    // still alight a moment after each dart
    const lit = max(env(u, 0.36, 0.41, 0.52, 0.62), S(0.86, 0.91, u), 1 - S(0.02, 0.12, u));
    const bob = sin(u * TAU * 6) * (1 - min(1, go));
    B.position.set(x, 0.62 + 0.2 * bob, 0); B.rotation.z = -0.3 * dir + 0.04 * sin(u * TAU * 3);
    prop.rotation.y = u * TAU * 14;
    const fs = 0.82 + 0.45 * lit + 0.04 * sin(u * TAU * 23); fl.scale.setScalar(fs); fl.position.y = 0.32 + 0.05 * lit;
    tint(flame, '#d9772e', FIRE, lit); tint(tip, '#d9772e', FIRE, lit);
    hide(rays, lit * (1 + 0.07 * sin(u * TAU * 18))); rays.rotation.z = u * TAU;
    let k = 0, from = -0.43, to = 0.43;
    if (u > 0.345 && u < 0.64) k = 1 - S(0.57, 0.64, u); else if (u > 0.845 || u < 0.1) { k = u < 0.1 ? 1 - S(0.04, 0.1, u) : 1; from = 0.43; to = -0.43; }
    const sgn = Math.sign(to - from), tipX = (u < 0.1 ? to : x) + sgn * 0.14, tail = tipX + (from - sgn * 0.3 - tipX) * k, len = max(0.001, Math.abs(tipX - tail));
    shaft.visible = k > 0.03; shaft.position.x = (tipX + tail) / 2; shaft.scale.set(len, max(0.001, k), k); show(head, k); head.position.x = tipX; head.rotation.z = sgn > 0 ? 0 : Math.PI;
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.2, 0.7) * (1 - 0.35 * (1 - lit)); e.look(dir, -0.4 * (1 - lit)); });
  } };
}
sketch('bg-sidestep-bandgap--sign', lantern, 1.24, 1.02, 0, 6);

function wiper() {
  const { G, R } = stage();
  const BODY = '#5a6fc0', DEEP = '#38488a', SLATE = '#10132a', FRAME = '#b9a27a', MARK = '#8ff5ff', WARM = '#ff8a3c';
  const B = grp(R);
  ball(B, BODY, 0.52, 0, 0, 0, 1, 1.02, 0.85); const tuft = ball(B, DEEP, 0.11, 0, 0.53, 0, 0.8, 1.2, 0.8);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.17, 0.22, 0.4, 0.125));
  const sl = grp(B, 0, -0.2, 0.52); bx(sl, FRAME, 0.7, 0.48, 0.07, 0, 0, 0); bx(sl, SLATE, 0.6, 0.38, 0.05, 0, 0, 0.03);
  const mark = grp(sl, 0, 0, 0.07); one(mark, MARK, 0.27, 0.04);
  const hold = ball(B, DEEP, 0.12, -0.38, -0.34, 0.52);
  const sh = [0.45, -0.03, 0.2]; const sleeve = link(B, DEEP, 0.095), fore = link(B, DEEP, 0.09), elbow = ball(B, DEEP, 0.1, 0, 0, 0), fist = free(ball(B, BODY, 0.13, 0, 0, 0));
  const tail = ball(B, DEEP, 0.2, 0, -0.52, -0.05, 0.9, 0.8, 0.8);
  const eraser = free(grp(R)); bx(eraser, '#ff8fb4', 0.34, 0.2, 0.14, 0, 0, 0); bx(eraser, '#f4f6ff', 0.34, 0.08, 0.15, 0, -0.11, 0);
  const crumbs = [...Array(7)].map((_, i) => free(bx(R, i % 2 ? '#f4f6ff' : MARK, 0.07, 0.07, 0.05, 0, 0, 0)));
  const heat = [-1, 0, 1].map((k) => { const g = free(grp(R)); tube(g, k ? WARM : '#ffd25a', [0, 1, 2, 3, 4].map((j) => [j % 2 ? 0.075 : -0.075, j * 0.11 - 0.22, 0]), 0.038); return { g, k }; });
  return { G, tick(u) {
    const wipe = env(u, 0.2, 0.27, 0.48, 0.54), swing = sin((u - 0.24) * TAU * 7);
    const y = 0.86 + 0.07 * sin(u * TAU * 3), strain = env(u, 0.45, 0.52, 0.56, 0.6), out = bump(u, 0.55, 0.64);
    B.position.set(0, y - 0.05 * out, 0); B.rotation.z = 0.04 * sin(u * TAU * 2) + 0.06 * wipe * swing; B.scale.set(1 + 0.07 * strain, 1 - 0.07 * strain + 0.08 * out, 1);
    const hand = [L(0.46, 0.04 + 0.27 * swing, wipe), L(-0.22, -0.2 + 0.06 * cos((u - 0.24) * TAU * 14), wipe), L(0.42, 0.75, wipe)];
    const el = [L(0.6, 0.56, wipe), L(-0.24, -0.16, wipe), L(0.45, 0.72, wipe)]; place(sleeve, sh, el); place(fore, el, hand); elbow.position.set(...el); fist.position.set(...hand);
    hide(mark, u < 0.5 ? 1 - S(0.28, 0.45, u) : S(0.76, 0.9, u));
    eraser.position.set(hand[0] - 0.02, y - 0.05 * out + hand[1] + 0.05, hand[2] + 0.14); eraser.rotation.z = -0.2 + 0.25 * wipe * swing;
    crumbs.forEach((c, i) => { const t = (u * 14 + i / 7) % 1, w = env(u, 0.27, 0.31, 0.47, 0.53); c.position.set(eraser.position.x + (i - 3) * 0.09, eraser.position.y - 0.1 - 0.42 * t, eraser.position.z + 0.02); c.rotation.z = t * 6 + i; hide(c, w * (1 - S(0.6, 1, t))); });
    heat.forEach(({ g, k }) => { const t = S(0.55 + 0.02 * Math.abs(k), 0.9, u); g.position.set(k * (0.26 + 0.08 * t) + 0.03 * sin(u * TAU * 9 + k), y + 0.82 + 0.3 * t - 0.06 * Math.abs(k), 0.1); hide(g, S(0.55, 0.62, u) * (1 - S(0.8, 0.9, u)) * 1.1); });
    const see = env(u, 0.64, 0.68, 0.76, 0.8), glad = env(u, 0.88, 0.91, 0.96, 0.99);
    eyes.forEach((e) => { e.e.scale.y = blink(u, 6, 0.08, 0.66) * (1 - 0.8 * strain) * (1 - 0.6 * glad); e.look(wipe * swing * 0.8, see * 0.9 - 0.8 * (1 - see) * (1 - strain)); });
    tuft.scale.set(0.8 + 0.5 * out, 1.2 - 0.3 * out, 0.8 + 0.5 * out);
  } };
}
sketch('slate-puff-landauer--sign', wiper, 1.2, 1.08, 0, 6);

function crab() {
  const { G, R } = stage();
  const SHELL = '#46408c', DEEP = '#2b2660', CYAN = '#4ff0ff', PRINT = '#8ff5ff';
  const B = grp(R);
  const body = grp(B, 0, 0.36, 0); ball(body, SHELL, 0.34, 0, 0, 0, 1.25, 0.72, 0.9);
  const eyes = [-1, 1].map((k) => { rod(body, SHELL, [k * 0.12, 0.14, 0.14], [k * 0.14, 0.36, 0.18], 0.045); return eye(body, k * 0.14, 0.4, 0.19, 0.105); });
  // a pincer: a round palm and two curved jaws that close toward each other over it
  const claws = [-1, 1].map((k) => { const arm = link(body, DEEP, 0.055), c = grp(body); ball(c, CYAN, 0.13, 0, 0, 0, 1.1, 0.9, 0.8); const jaws = [-1, 1].map((j) => { const g = grp(c, 0, 0.02, 0); tube(g, CYAN, [[j * 0.05, 0.02, 0], [j * 0.17, 0.12, 0], [j * 0.16, 0.25, 0], [j * 0.08, 0.32, 0]], 0.06); ball(g, CYAN, 0.06, j * 0.08, 0.32, 0); return { j, g }; }); return { k, arm, c, jaws }; });
  const legs = [...Array(6)].map((_, i) => ({ k: i < 3 ? -1 : 1, j: i % 3, a: link(R, DEEP, 0.042), b: link(R, DEEP, 0.036), n: ball(R, DEEP, 0.048, 0, 0, 0), t: ball(R, CYAN, 0.045, 0, 0, 0) }));
  const PX = [-1.12, -0.87, -0.62, -0.37, -0.12, 0.13, 0.38];
  const prints = PX.map((x, i) => free(ball(R, PRINT, 0.11, x, 0.02, i % 2 ? 0.56 : 0.34, 1.3, 0.4, 1)));
  const START = -0.52, END = 0.52;
  const back = grp(R, 0, 1.27, 0.2); back.userData.detached = true; for (const x of [-0.2, 0.2]) outline(back, '#ffe14a', [[-0.22, 0], [0.18, 0.28], [0.18, -0.28]], 1, x, 0);
  return { G, tick(u) {
    // one walk out; the second half is the very same pictures in reverse order
    const v = u < 0.5 ? u : 1 - u;
    const go = S(0.06, 0.4, v), x = L(START, END, go), walk = env(v, 0.06, 0.1, 0.36, 0.4), step = go * TAU * 5;
    const look = env(v, 0.41, 0.45, 0.5, 0.6), snip = bump(u, 0.46, 0.54);
    B.position.x = x; body.position.y = 0.36 + 0.03 * walk * Math.abs(sin(step)) + 0.012 * sin(u * TAU * 6); body.rotation.z = 0.06 * walk * sin(step);
    legs.forEach((l, i) => { const ph = step + (i % 2) * Math.PI, up = walk * 0.11 * max(0, sin(ph)), fx = x + l.k * (0.47 + 0.07 * l.j) + walk * 0.07 * cos(ph), z = (l.j - 1) * 0.28; const hip = [x + l.k * 0.32, body.position.y - 0.04, (l.j - 1) * 0.17], knee = [x + l.k * (0.52 + 0.04 * l.j), 0.34 + up, z * 0.85], toe = [fx, 0.05 + up, z]; place(l.a, hip, knee); place(l.b, knee, toe); l.n.position.set(...knee); l.t.position.set(...toe); });
    claws.forEach((c) => { const h = [c.k * 0.53, 0.22 + 0.11 * snip + 0.03 * sin(u * TAU * 6 + c.k), 0.24]; place(c.arm, [c.k * 0.34, -0.02, 0.14], h); c.c.position.set(...h); c.jaws.forEach((q) => { q.g.rotation.z = -q.j * (0.05 + 0.3 * Math.abs(sin(u * TAU * 8)) * (0.25 + snip)); }); });
    // the rewind sign from the turn until it is home again
    back.position.x = x; show(back, pop(0.47, 0.95, u, 0.04) * (1 + 0.1 * sin(u * TAU * 14)));
    eyes.forEach((e) => { e.e.scale.y = blink(u, 7, 0.03, 0.47, 0.97); e.look(walk * (u < 0.5 ? 0.8 : -0.8) * 1, -0.5 * look); });
    prints.forEach((p, i) => { const s = S(PX[i] + 0.56, PX[i] + 0.72, x); p.scale.set(1.3 * s + 0.001, 0.4 * s + 0.001, s + 0.001); });
  } };
}
sketch('retrace-crab-landauer--sign', crab, 1.13, 0.6, 0, 7);

function bead() {
  const { G, R: R0 } = stage(), R = grp(R0, 0, 0.34, 0);
  const SAD = '#5566b8', LIP = '#a9b8ff', GL = '#d8f4ff', WARM = '#ff8a3c';
  const curve = (x) => { const a = Math.abs(x); return a < 0.55 ? 0.2 + 0.36 * cos((a / 0.55) * Math.PI / 2) ** 2 : 0.2 + 2.2 * (a - 0.55) ** 2; };
  const pts = []; for (let i = 0; i <= 48; i++) { const x = -1.02 + i * 0.0425; pts.push([x, curve(x)]); }
  add(R, extrude([[-1.02, -0.34], [1.02, -0.34], ...pts.slice().reverse()], 0.56), SAD);
  add(R, extrude([...pts.map(([x, y]) => [x, y - 0.05]), ...pts.slice().reverse().map(([x, y]) => [x, y + 0.012])], 0.6), LIP);
  const B = grp(R); const skin = own(ball(B, GL, 0.33, 0, 0, 0)); const shine = ball(B, '#ffffff', 0.07, -0.19, 0.17, 0.22); const E = eye(B, 0.02, 0.03, 0.27, 0.15);
  const zero = free(torus(R, PALE, 0.105, 0.038, -0.55, -0.11, 0.31)); zero.scale.y = 1.4; zero.material = zero.material.clone();
  one(grp(R, 0.55, -0.11, 0.31), PALE, 0.36, 0.038);
  const heat = [-1, 0, 1].map((k) => { const g = free(grp(R)); tube(g, k ? WARM : '#ffd25a', [0, 1, 2, 3, 4].map((j) => [j % 2 ? 0.07 : -0.07, j * 0.1 - 0.2, 0]), 0.036); return { g, k }; });
  // where it is, as (time, x): a small rock, a big one over the hump, and back, settling on the left
  const WAY = [[0, -0.55], [0.08, -0.55], [0.15, -0.3], [0.22, -0.72], [0.34, 0.55], [0.43, 0.76], [0.5, 0.52], [0.63, -0.76], [0.7, -0.4], [0.76, -0.62], [0.81, -0.55], [1, -0.55]];
  const at = (u) => { let i = 0; while (i < WAY.length - 2 && u > WAY[i + 1][0]) i++; const [a, p] = WAY[i], [b, q] = WAY[i + 1]; return L(p, q, S(a, b, u)); };
  return { G, tick(u) {
    const x = at(u), dx = (curve(x + 0.01) - curve(x - 0.01)) / 0.02, n = Math.hypot(dx, 1);
    const land = bump(u, 0.79, 0.87);
    // sit on the surface along its normal, so it rests in the hollow and never sinks into the hump
    B.position.set(x - 0.33 * dx / n * 0.6, curve(x) + 0.34 + 0.07 * max(0, -cos(x / 0.55 * Math.PI)) * 0 + 0.04 * Math.abs(dx) + 0.006 * sin(u * TAU * 6), 0.02);
    B.scale.set(1 + 0.08 * land, 1 - 0.1 * land + 0.012 * sin(u * TAU * 6), 1);
    tint(skin, GL, '#ffb472', env(u, 0.6, 0.86, 0.88, 0.995));
    const rest = env(u, 0.82, 0.86, 0.96, 1);
    E.e.scale.y = blink(u, 6, 0.05, 0.45) * (1 - 0.75 * rest); E.look(max(-1, min(1, (at(min(1, u + 0.04)) - x) * 6)), -0.2);
    // the 0 lights as it comes to rest there, and heat lines rise off it
    const won = env(u, 0.78, 0.83, 0.97, 1); zero.material.color.set(PALE).lerp(new THREE.Color('#ffd23a'), won); zero.scale.set(1 + 0.3 * bump(u, 0.8, 0.9), 1.4 * (1 + 0.3 * bump(u, 0.8, 0.9)), 1);
    heat.forEach(({ g, k }) => { const t = min(1, max(0, (u - 0.74 - 0.02 * Math.abs(k)) / 0.24)); g.position.set(-0.55 + k * 0.3 + 0.03 * sin(u * TAU * 8 + k), 1.02 + 0.3 * t - 0.08 * Math.abs(k), 0.1); hide(g, S(0, 0.25, t) * (1 - S(0.7, 1, t))); });
  } };
}
sketch('la-tweezer-landauer--sign', bead, 1.02, 0.82, 0, 6);

function hoard() {
  const { G, R } = stage();
  const TILE = '#31498c', EDGE = '#66d9ff', NEW = '#eaffff', BIT = '#fff06a';
  const N = 26, B = grp(R), Tilt = grp(B); Tilt.rotation.x = 0.75; Tilt.rotation.z = -0.35;
  const inner = ball(Tilt, '#0a0c22', 0.5, 0, 0, 0);
  const tiles = [...Array(N + 1)].map((_, i) => { const g = grp(Tilt); const face = own(bx(g, TILE, 0.235, 0.235, 0.05, 0, 0, 0)); bx(g, EDGE, 0.285, 0.285, 0.025, 0, 0, -0.008); return { g, face }; });
  const big = eye(B, 0, 0, 0, 0.19);
  const spark = free(grp(R)); one(spark, BIT, 0.42, 0.055);
  const mouth = ball(big.e, '#ff9ad5', 0.1, 0.03, -0.24, -0.11, 1.3, 1, 0.8);
  const stamp = free(grp(R)); one(stamp, '#141a4a', 0.34, 0.043);
  const V = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  return { G, tick(u) {
    const grow = S(0.4, 0.52, u), back = S(0.78, 0.97, u), k = grow * (1 - back), gulp = bump(u, 0.34, 0.45);
    const br = sin(u * TAU * 4);
    const rad = 0.72 * (1 + 0.2 * k) * (1 + 0.025 * br + 0.1 * gulp);
    const x = -0.12, y = 1.0 + 0.07 * sin(u * TAU * 2);
    B.position.set(x, y, 0); B.scale.set(1 + 0.1 * gulp, 1 - 0.09 * gulp, 1); inner.scale.setScalar(rad * 0.975 / 0.5);
    Tilt.rotation.y = 0.3 * sin(u * TAU);
    const n = N + k;
    tiles.forEach((t, i) => {
      const h = -1 + 2 * (i + 0.5) / n, r = Math.sqrt(max(0, 1 - h * h)), a = i * 2.39996, last = i === N;
      V.set(r * cos(a), max(-1, min(1, h)), r * sin(a)).normalize(); t.g.position.copy(V).multiplyScalar(rad); t.g.quaternion.setFromUnitVectors(Z, V);
      hide(t.g, (last ? k * (1.8 + 0.4 * bump(u, 0.45, 0.6)) : 1) * (rad / 0.62));
      if (last) tint(t.face, TILE, '#ffd23a', min(1, k * 3));
    });
    const see = env(u, 0.06, 0.14, 0.34, 0.4), proud = env(u, 0.5, 0.56, 0.72, 0.78);
    const dir = V.set(0.2 + 0.6 * see - 0.25 * proud, 0.05 + 0.55 * proud, 1).normalize();
    big.e.position.copy(dir).multiplyScalar(rad + 0.06); big.e.quaternion.setFromUnitVectors(Z, dir);
    big.e.scale.set(1 + 0.2 * see, (1 + 0.2 * see) * blink(u, 6, 0.04, 0.68, 0.92) * (1 - 0.85 * gulp), 1); big.look(0.3 * see, -0.2 * sin(u * TAU * 3));
    const come = S(0.05, 0.4, u);
    G.updateMatrixWorld(true); const to = R.worldToLocal(mouth.getWorldPosition(new THREE.Vector3()));
    spark.position.set(L(1.22, to.x, come), L(1.75, to.y, come) + 0.2 * sin(Math.PI * come), L(0.4, to.z + 0.1, come)); spark.rotation.z = 0.25 * sin(u * TAU * 6);
    const open = env(u, 0.22, 0.3, 0.39, 0.43); show(mouth, open); mouth.scale.set(1.3 * open + 0.001, open + 0.001, 0.9);
    const at = R.worldToLocal(tiles[N].g.getWorldPosition(new THREE.Vector3())); stamp.position.set(at.x, at.y, at.z + 0.34); hide(stamp, S(0.3, 1, k) * (1 + 0.3 * bump(u, 0.45, 0.6)));
    hide(spark, S(0.04, 0.11, u) * (1 - S(0.38, 0.42, u)));
  } };
}
sketch('la-hide-landauer--sign', hoard, 1.24, 1.04, 0, 6);

function ratchet() {
  const { G, R } = stage(); R.position.x = -0.15;
  const COG = '#9a8fd6', PAD = '#e6e9f8', POST = '#8d97b8', COLD = '#4aa8ff', HOT = '#ff5a2c', ICE = '#eaffff', GOLD = '#ffd23a';
  const CX = -0.42, CY = 0.98, PX = 0.95, PY = 2.02;
  for (const k of [-1, 1]) { rod(R, POST, [CX + k * 0.5, 0.05, -0.3], [CX, CY, -0.3], 0.06); bx(R, POST, 0.3, 0.09, 0.3, CX + k * 0.5, 0.045, -0.3); }
  rod(R, POST, [CX, CY, -0.38], [CX, CY, 0.32], 0.09);
  const W = grp(R, CX, CY, 0);
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4, arm = grp(W, 0, 0, -0.16); arm.rotation.z = a; rod(arm, POST, [0, 0, 0], [0.6, 0, 0], 0.045); bx(arm, PAD, 0.26, 0.38, 0.1, 0.68, 0, 0); }
  // teeth slope so that it can ride forward under the catch and, held cold, not back
  const TEETH = 8, out = []; for (let i = 0; i < TEETH; i++) { const a = i / TEETH * TAU, b = (i + 0.92) / TEETH * TAU; out.push([cos(a) * 0.6, sin(a) * 0.6], [cos(b) * 0.38, sin(b) * 0.38]); }
  const cog = add(W, new THREE.BufferGeometry(), COG, 0, 0, 0.06); reshape(cog, out, 0.18);
  const drum = add(W, new THREE.CylinderGeometry(0.16, 0.16, 0.14, 20), '#6a5a9a', 0, 0, 0.21); drum.rotation.x = Math.PI / 2; ball(W, GOLD, 0.06, 0.09, 0, 0.3);
  // the load it winds up: a rope from its hub over a pulley to a gold weight
  rod(R, POST, [PX + 0.3, 0.05, -0.1], [PX + 0.3, PY, -0.1], 0.05); rod(R, POST, [PX + 0.3, PY, -0.1], [PX, PY, 0.22], 0.045); bx(R, POST, 0.3, 0.09, 0.3, PX + 0.3, 0.045, -0.1);
  torus(R, '#c9cfe6', 0.1, 0.04, PX, PY, 0.22);
  const rope1 = link(R, PALE, 0.028), rope2 = link(R, PALE, 0.028);
  const load = free(grp(R)); bx(load, GOLD, 0.42, 0.4, 0.34, 0, 0, 0); bx(load, '#a86a10', 0.44, 0.08, 0.36, 0, 0.1, 0); torus(load, '#a86a10', 0.08, 0.03, 0, 0.25, 0);
  // the catch: a creature with one big eye whose beak sits on the teeth
  const H = [CX - 0.68, 1.82];
  rod(R, POST, [CX, CY, -0.34], [H[0], H[1], 0.0], 0.055);
  const P = grp(R, H[0], H[1], 0.1);
  const head = own(ball(P, COLD, 0.25, 0, 0, 0, 1.1, 1, 0.9));
  const beak = free(grp(P)); const arm = own(rod(beak, COLD, [0.05, -0.04, 0], [0.62, -0.19, 0], 0.11, 0.075)); const hook = own(rod(beak, COLD, [0.6, -0.17, 0], [0.66, -0.4, 0], 0.085, 0.015));
  const e = eye(P, -0.02, 0.06, 0.2, 0.17);
  const lid = own(ball(P, COLD, 0.185, -0.02, 0.2, 0.22, 1.05, 0.3, 0.9));
  const ice = free(grp(P)); for (const [x, y, r] of [[-0.18, 0.23, 0.1], [0.0, 0.29, 0.13], [0.18, 0.22, 0.1]]) ball(ice, ICE, r, x, y, 0, 1.1, 0.75, 1); for (const x of [-0.2, 0.22]) rod(ice, ICE, [x, -0.16, 0.14], [x, -0.36, 0.14], 0.045, 0.003);
  const flake = [0, 1, 2].map(() => { const g = free(grp(R)); for (const a of [0, 1.05, 2.1]) rod(g, ICE, [-0.11, 0, 0], [0.11, 0, 0], 0.022).rotation.z = a + Math.PI / 2; return g; });
  const steam = [0, 1, 2].map(() => free(tube(R, HOT, [[0, 0, 0], [0.07, 0.09, 0], [-0.06, 0.19, 0], [0.03, 0.29, 0]], 0.032)));
  const specks = [...Array(10)].map((_, i) => free(ball(R, i % 2 ? HOT : '#ff8a3c', 0.085, 0, 0, 0)));
  const up = arrow(R, '#6fdc6a', 0.62, 1.56, 1), down = arrow(R, '#ff5a52', 0.62, 1.56, 1); up.rotation.z = Math.PI / 2; down.rotation.z = -Math.PI / 2;
  for (const q of [up, down]) { q.position.z = 0.22; q.scale.set(0.62, 0.62, 1); }
  const tooth = TAU / TEETH;
  return { G, tick(u) {
    // cold: six clicks, the weight climbs and stays. catch turns as hot as the specks: it rattles, the wheel slips, the weight sinks and goes nowhere. cool it again
    const heat = env(u, 0.47, 0.55, 0.86, 0.95);
    let climb = 0, lift = 0; for (let i = 0; i < 6; i++) { const t = 0.03 + i * 0.062; climb += S(t + 0.008, t + 0.042, u) + 0.1 * bump(u, t + 0.036, t + 0.056); lift += env(u, t, t + 0.03, t + 0.034, t + 0.047); }
    climb *= 1 - S(0.57, 0.74, u);
    const loose = env(u, 0.53, 0.58, 0.84, 0.89), jit = loose * (0.62 * sin(u * TAU * 24) + 0.2 * sin(u * TAU * 47));
    const turn = climb + jit;
    W.rotation.z = turn * tooth;
    const y = max(0.21, 0.27 + 0.2 * turn + (turn < 0 ? 0 : 0)), ly = min(1.62, y);
    load.position.set(PX - 0.1, ly, 0.22); load.rotation.z = 0.12 * jit;
    place(rope1, [CX, CY + 0.16, 0.22], [PX, PY + 0.1, 0.22]); place(rope2, [PX - 0.1, PY, 0.22], [PX - 0.1, ly + 0.3, 0.22]);
    beak.rotation.z = -0.06 + 0.32 * lift + loose * (0.34 + 0.28 * sin(u * TAU * 24 + 1.2));
    tint(head, COLD, HOT, heat); tint(arm, COLD, HOT, heat); tint(hook, COLD, HOT, heat); tint(lid, COLD, HOT, heat);
    P.position.set(H[0] + 0.03 * loose * sin(u * TAU * 37), H[1] + 0.03 * loose * sin(u * TAU * 29), 0.1);
    lid.position.y = 0.23 - 0.14 * loose; lid.scale.y = 0.25 + 0.55 * loose;
    e.e.scale.y = blink(u, 10, 0.44, 0.97); e.look(0.45 + 0.45 * loose * sin(u * TAU * 11), -0.5 + loose * 0.7 * sin(u * TAU * 8 + 1) - 0.0);
    hide(ice, 1 - env(u, 0.47, 0.53, 0.9, 0.97));
    const fall = env(u, 0.85, 0.89, 0.95, 0.98);
    flake.forEach((f, i) => { const t = (u * 14 + i / 3) % 1; f.position.set(H[0] - 0.3 + 0.3 * i, 2.52 - 0.45 * t, 0.3); hide(f, fall * S(0, 0.2, t) * (1 - S(0.75, 1, t))); f.rotation.z = t * 3; });
    steam.forEach((q, i) => { const w = env(u, 0.55, 0.6, 0.83, 0.87), t = (u * 12 + i / 3) % 1; q.position.set(H[0] - 0.22 + 0.22 * i + 0.03 * sin(u * TAU * 20 + i), H[1] + 0.25 + 0.12 * t, 0.15); hide(q, w * (0.75 + 0.25 * sin(t * Math.PI))); });
    // an arrow beside the weight says which way it is going
    const ay = min(1.45, max(0.55, ly)), beat = 0.08 * sin(u * TAU * 16);
    show(up, pop(0.03, 0.45, u, 0.04)); up.position.y = ay + beat; show(down, 1.15 * pop(0.57, 0.8, u, 0.04)); down.position.y = ay - beat;
    // the same hail on the paddles the whole time: only the catch's warmth changes
    specks.forEach((s, i) => { const t = (u * 11 + i * 0.37) % 1, a = [0.2, 1.66, 3.97, 5.86, 1.45, 3.33, 5.2, 0.82, 2.98, 4.6][i], k = t < 0.5 ? S(0, 0.5, t) : 1 - S(0.5, 1, t); s.position.set(CX + cos(a) * L(1.12, 0.84, k), max(0.1, CY + sin(a) * L(1.05, 0.8, k)), 0); hide(s, S(0, 0.15, t) * (1 - S(0.85, 1, t))); });
  } };
}
sketch('la-ratchet-landauer--sign', ratchet, 1.45, 1.12, 0, 7);

// ---- the snail, from the version on the page (its own helpers)
const snail = (() => {
// ---- shared parts
// an eye: white ball, dark pupil looking forward and out on side s; returns a setter for open (1) or shut (0)
function eye(p, x, y, z, r, s = Math.sign(z) || 1) {
  const g = grp(p, x, y, z), open = grp(g); ball(open, '#fff6d8', r, 0, 0, 0); ball(open, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, INK, [[-r, 0.01, s * r * 0.75], [0, -r * 0.5, s * r * 1.05], [r, 0.01, s * r * 0.75]], r * 0.24); shut.visible = false;
  return (o) => { open.visible = o > 0.5; shut.visible = !open.visible; };
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };

// ---- snails. Constant: butter-yellow foot with a coral stripe, two tall eye stalks with big eyes
const BUTTER = '#e9d85c', CORAL = '#e8705a';
function snailBody(p, soft = 0) {
  const g = grp(p), F = grp(g);
  ball(F, BUTTER, 0.18, 0, 0.11, 0, 3.6, 0.65, 1.15); tube(F, CORAL, [[-0.55, 0.12, 0.19], [0, 0.14, 0.215], [0.5, 0.12, 0.19]], 0.022); tube(F, CORAL, [[-0.55, 0.12, -0.19], [0, 0.14, -0.215], [0.5, 0.12, -0.19]], 0.022);
  const H = grp(F, 0.56, 0.2, 0); ball(H, BUTTER, 0.2, 0, 0, 0, 1, 1.15, 0.95); tube(H, INK, [[0.19, -0.04, -0.07], [0.205, -0.08, 0], [0.19, -0.04, 0.07]], 0.016);
  const stalks = [-1, 1].map((s) => { const q = grp(H, 0.03, 0.14, s * 0.1); rod(q, BUTTER, [0, 0, 0], [0.09, 0.34, s * 0.08], 0.045, 0.035); eye(q, 0.1, 0.39, s * 0.09, 0.105, s); return q; });
  return { g, F, H, stalks, wave(u, n = 2) { stalks.forEach((q, i) => { q.rotation.z = 0.22 * sin(u * TAU * n + i * 2.2); }); } };
}
function snailLandauer() {
  const G = new THREE.Group(), W = grp(G), B = snailBody(W);
  // a tall pointed shell: stacked whorls shrinking to a tip, leaning back
  const sh = grp(W, -0.12, 0.3, 0); sh.rotation.z = 0.7;
  let y = 0; for (let i = 0; i < 6; i++) { const r = 0.29 * Math.pow(0.78, i); const t = add(sh, new THREE.SphereGeometry(r, 16, 12), i % 2 ? '#e35fb0' : '#8a55c8', 0, y, 0); t.scale.set(1.08, 0.72, 1.08); y += r * 0.95; } const tip = add(sh, new THREE.ConeGeometry(0.06, 0.18, 8), '#ffd0ee', 0, y + 0.02, 0);
  const dots = []; for (let i = 0; i < 12; i++) { const q = add(G, new THREE.OctahedronGeometry(0.085), i % 2 ? '#7ff0ff' : '#ffe870', -1.2 + i * 0.13, 0.08, i % 2 ? 0.07 : -0.07); q.userData.detached = true; dots.push(q); }
  const answer = ball(G, '#ffffff', 0.17, 0, 0.17, 0);
  const rew = face(G, 0, 1.4, 0.2), ring = reload(rew, '#ffffff', 0.7, 0, 0, 0.74);
  const okay = face(G, 1.35, 0.62, 0.1), good = tick(okay, '#6fdc6a', 0.62);
  const X0 = -0.6, X1 = 0.4;
  return { G, tick(u) {
    const out = S(0.02, 0.4, u), rev = S(0.56, 0.94, u), x = X0 + (X1 - X0) * (out - rev); W.position.x = x;
    const moving = (u > 0.02 && u < 0.4) || (u > 0.56 && u < 0.94); B.F.scale.x = 1 + 0.09 * sin(u * TAU * 12) * (S(0.02, 0.09, u) * (1 - S(0.34, 0.4, u)) + S(0.56, 0.62, u) * (1 - S(0.88, 0.94, u))); void moving; B.wave(u, 4);
    dots.forEach((q) => { const tail = x - 0.62; q.visible = q.position.x < tail && q.position.x > X0 - 0.62; q.rotation.y = u * TAU * 4 + q.position.x * 5; q.scale.setScalar(0.8 + 0.35 * sin(u * TAU * 6 + q.position.x * 9)); });
    // the one bead it keeps is put down ahead and ticked; then the ring arrow turns backwards while the trail comes in
    const born = S(0.4, 0.48, u), k = born * (1 - S(0.95, 1, u)); answer.position.set(1.35, 0.17 + 0.45 * sin(Math.PI * born), 0); answer.visible = k > 0.03; answer.scale.setScalar(max(0.01, k));
    show(good, pop(0.47, 0.95, u, 0.04));
    rew.position.x = x - 0.15; show(ring, pop(0.55, 0.96, u, 0.04)); ring.rotation.z = u * TAU * 7;
  } };
}
return snailLandauer;
})();
sketch('snail-landauer--sign', snail, 1.34, 0.66, 0, 7);

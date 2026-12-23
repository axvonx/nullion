// Set d8: Drivers and Bus fabric critters with a symbol or effect where the motion alone did not say what happens.
// The bodies and motions are copied from c4 (and rebuilt from the recommended pictures for the gecko, eels and centipede); ids end in --sign.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, outline, reload, tick as tickSign, cross, bolt as boltSign, star, pop, show, burst } from '../lib/signs.js';

const PI = Math.PI;
const CY = '#55ffff', CY2 = '#1f9db0', MG = '#ff55ff', MG2 = '#a8309e', WH = '#f4f6ff', GR = '#5a6277', DK = '#2b3044';
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
/** eased keyframes [[u, value], ...] */
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u < k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.85 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const len = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, len, 1); }
const own = (o) => { o.material = o.material.clone(); return o; };
const C1 = new THREE.Color(), C2 = new THREE.Color();
const mix = (o, a, b, k) => o.material.color.copy(C1.set(a)).lerp(C2.set(b), k);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const stage = (turn = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = turn; return { G, R }; };
const prop = (p, x = 0, y = 0, z = 0) => { const g = grp(p, x, y, z); g.userData.detached = true; return g; };
/** a jointed leg from a hip to a foot on the floor */
function leg(p, c, shoeC, r = 0.06) {
  const g = grp(p), a = link(g, c, r), b = link(g, c, r), knee = ball(g, c, r * 1.25, 0, 0, 0), shoe = ball(g, shoeC, r * 1.8, 0, 0, 0, 1.45, 0.65, 1);
  return (hip, foot, out = 0.1) => { const at = [foot[0], foot[1] + r * 1.1, foot[2]], k = [(hip[0] + at[0]) / 2 + out, (hip[1] + at[1]) / 2, (hip[2] + at[2]) / 2]; place(a, hip, k); place(b, k, at); knee.position.set(...k); shoe.position.set(at[0] + 0.03, at[1], at[2]); };
}
/** an eye: a white disc that looks along +z, with a pupil that moves */
function eye(p, at, r) { const e = grp(p, ...at); ball(e, WH, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.5, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look(x, y, open = 1) { q.position.set(x * r * 0.45, y * r * 0.45, r * 0.52); e.scale.y = open; } }; }
const shape = (p, c, pts, depth, x = 0, y = 0, z = 0) => add(p, new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false }), c, x, y, z);


// a symbol's holder: under p, always turned to the viewer whatever p's turn is
const sg = (p, x, y, z, turn = 0) => { const g = face(p, x, y, z); g.rotation.y = 0.55 - turn; return g; };
// an impact or a spark: n short bits flying out; returns fx(k)
const sparks = (p, c, n = 6, reach = 0.4, s = 1) => burst(p, n, (g) => { bx(g, c, 0.14 * s, 0.055 * s, 0.05, 0, 0, 0); g.rotation.z = 0; }, reach);
const rays = (p, c, n, reach, len, w = 0.055) => { const B = Array.from({ length: n }, (_, i) => { const g = grp(p); g.userData.detached = true; const a = i / n * TAU + 0.3; const q = bx(g, c, len, w, 0.05, 0, 0, 0); g.rotation.z = a; return { g, q, a }; });
  return (k) => B.forEach(({ g, a }) => { const r = reach * (0.55 + 0.45 * S(0, 0.6, k)); g.position.set(cos(a) * r, sin(a) * r, 0); show(g, k <= 0 || k >= 1 ? 0 : 1 - S(0.6, 1, k)); }); };
const span = (u, a, b) => u <= a || u >= b ? 0 : (u - a) / (b - a);

function finch() {
  const { G, R } = stage(0.45);
  const BRASS = '#e8b53a', BRASS2 = '#9c7420';
  const cog = prop(R, 0.05, 0, 0); add(cog, new THREE.CylinderGeometry(0.42, 0.42, 0.22, 24), BRASS2, 0, 0.11, 0); add(cog, new THREE.CylinderGeometry(0.14, 0.14, 0.24, 16), BRASS, 0, 0.12, 0);
  for (let i = 0; i < 10; i++) bx(cog, BRASS2, 0.16, 0.2, 0.12, cos(i * TAU / 10) * 0.45, 0.11, sin(i * TAU / 10) * 0.45).rotation.y = -i * TAU / 10;
  const B = grp(R), bird = grp(B);
  ball(bird, CY, 0.38, 0, 0, 0, 1.05, 1, 0.92); ball(bird, WH, 0.27, 0.08, -0.08, 0.14, 1, 0.9, 0.85);
  const head = grp(bird, 0.2, 0.34, 0.02); ball(head, CY, 0.26, 0, 0, 0);
  const eyes = [eye(head, [0.0, 0.05, 0.23], 0.085), eye(head, [0.2, 0.05, 0.13], 0.075)];
  eyes[1].e.rotation.y = 0.9;
  const beak = [0, 1].map((i) => { const g = grp(head, 0.23, -0.03, 0.06); add(g, new THREE.ConeGeometry(0.075, 0.2, 10), '#ff9d2e', 0.08, i ? -0.028 : 0.028, 0).rotation.z = -PI / 2; return g; });
  tube(bird, MG, [[-0.04, 0.22, 0.28], [0.3, 0.14, 0.43], [0.44, 0.2, 0.18]], 0.04);
  const bellG = grp(bird, 0.3, 0.15, 0.44); bellG.scale.setScalar(1.7); ball(bellG, BRASS, 0.04, 0, 0, 0); add(bellG, new THREE.CylinderGeometry(0.05, 0.12, 0.15, 14), '#ffd45c', 0, -0.09, 0); ball(bellG, BRASS2, 0.038, 0, -0.18, 0);
  const tail = grp(bird, -0.34, 0.04, 0); bx(tail, CY2, 0.34, 0.07, 0.22, -0.13, 0, 0);
  const wings = [1, -1].map((s) => { const g = grp(bird, -0.1, 0.08, s * 0.33); ball(g, MG, 0.22, -0.13, -0.04, s * 0.04, 1.35, 0.65, 0.24); return { g, s }; });
  const legs = [-0.12, 0.12].map((z) => { const r = link(B, '#ff9d2e', 0.028), f = ball(B, '#ff9d2e', 0.055, 0, 0, 0, 1.6, 0.6, 1); return { r, f, z }; });
  const waves = [-1, 1].map((k) => { const g = prop(R); for (const i of [0, 1]) { const a = add(g, new THREE.TorusGeometry(0.2 + i * 0.17, 0.042, 6, 16, 1.5), '#ffe45c'); a.rotation.z = k > 0 ? -0.75 : PI - 0.75; } return { g, k }; });
  const PERCH = 0.22;
  // the bell swings wide while it rings
  return { G, tick(u) {
    // perched 0.3..0.72, then a loop up and round and back down onto the cog
    const fly = u > 0.72 ? (u - 0.72) / 0.56 : u < 0.28 ? (u + 0.28) / 0.56 : 0;
    const flying = fly > 0 ? S(0, 0.08, fly) * (1 - S(0.9, 1, fly)) : 0;
    const e = fly < 0.5 ? 2 * fly * fly : 1 - 2 * (1 - fly) * (1 - fly), a = e * TAU;
    const hop = bump(u, 0.36, 0.44) * 0.2;
    const x = 0.05 + (fly > 0 && fly < 1 ? sin(a) * 0.5 : 0), y = PERCH + 0.55 + (fly > 0 && fly < 1 ? (1 - cos(a)) * 0.18 : 0) + hop - bump(u, 0.28, 0.33) * 0.07;
    B.position.set(x, y, 0);
    const squash = bump(u, 0.28, 0.33) + bump(u, 0.44, 0.48) * 0.6;
    bird.scale.set(1 + squash * 0.07, 1 - squash * 0.1 + sin(u * TAU * 4) * 0.01, 1);
    const ding = env(u, 0.5, 0.52, 0.56, 0.64);
    bird.rotation.z = flying * cos(a) * 0.25 + ding * sin((u - 0.5) * TAU * 14) * 0.13;
    bellG.rotation.z = sin((u - 0.5) * TAU * 18) * 1.05 * ding + flying * sin(u * TAU * 8) * 0.25;
    const flap = sin(u * TAU * 17);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * flying * (0.55 + flap * 0.75); g.rotation.z = -flying * 0.2; });
    tail.rotation.z = -0.3 + flying * 0.25 + bump(u, 0.44, 0.52) * 0.4;
    const look = env(u, 0.58, 0.63, 0.7, 0.73);
    head.rotation.y = -look * 0.45; head.rotation.z = look * 0.22 + ding * 0.1;
    const open = bump(u, 0.5, 0.57); beak[0].rotation.z = open * 0.35; beak[1].rotation.z = -open * 0.35;
    eyes.forEach((q) => q.look(0.3 * (1 - look), 0, blink(u, 7, 0.33, 0.67)));
    legs.forEach((l) => { const tuck = max(flying, sin(PI * S(0.36, 0.44, u))); const fy = L(y - 0.55 + (fly > 0 ? 0 : 0), y - 0.42, tuck) + 0.03, fx = x - tuck * 0.1; place(l.r, [0, -0.28, l.z], [fx - x, fy - y, l.z]); l.f.position.set(fx - x + 0.03, fy - y, l.z); });
    waves.forEach(({ g, k }) => { g.position.set(x + 0.3 + k * 0.3, y - 0.02, 0.62); size(g, bump(u, 0.48, 0.68) * 1.15); });
  } };
}

sketch('bell-finch-drivers--sign', finch, 1.14, 0.88, 0, 6.5);

function moth() {
  const { G, R } = stage(0.55);
  const BR = '#c99a45', BR2 = '#8a6428', PALE_B = '#ecd9a6', STEEL = '#b9c0d8';
  // a small relay, low at the right: the contact it lands on, and an arm that swings down from a post behind
  const relay = prop(R);
  bx(relay, DK, 0.95, 0.12, 0.75, 0.78, 0.06, -0.3); add(relay, new THREE.CylinderGeometry(0.13, 0.15, 0.2, 18), STEEL, 0.38, 0.2, 0);
  rod(relay, GR, [1.2, 0.1, -0.6], [1.2, 1.38, -0.6], 0.055); ball(relay, STEEL, 0.085, 1.2, 1.38, -0.6);
  const armG = prop(R, 1.2, 1.38, -0.6); rod(armG, STEEL, [0, 0, 0], [-0.4, 0, 0.66], 0.042); ball(armG, '#ffd45c', 0.085, -0.4, 0, 0.66);
  const B = grp(R), tilt = grp(B), body = grp(tilt);
  body.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)));
  ball(body, BR, 0.17, 0, 0, -0.05, 0.95, 0.85, 1.9); for (const z of [-0.22, -0.11]) add(body, new THREE.TorusGeometry(0.135, 0.022, 6, 20), BR2, 0, 0, z);
  ball(body, PALE_B, 0.17, 0, 0.02, 0.27);
  const eyes = [-1, 1].map((s) => { const q = eye(body, [s * 0.1, 0.17, 0.31], 0.085); q.e.rotation.x = -PI / 2; return q; });
  // two feathery feelers standing up off the head
  for (const s of [-1, 1]) { tube(body, BR, [[s * 0.07, 0.07, 0.36], [s * 0.16, 0.09, 0.58], [s * 0.31, 0.09, 0.71]], 0.028); for (const [x, z] of [[0.13, 0.52], [0.2, 0.62], [0.28, 0.69]]) rod(body, BR, [s * (x - 0.075), 0.09, z + 0.035], [s * (x + 0.075), 0.09, z - 0.035], 0.024); }
  const flatShape = (p, c, pts, y) => { const o = shape(p, c, pts, 0.035, 0, y, 0); o.rotation.x = PI / 2; return o; };
  const wings = [-1, 1].map((s) => { const g = grp(body, s * 0.1, 0.07, 0); const M = (pts) => pts.map(([x, z]) => [s * x, z]);
    flatShape(g, BR, M([[0, 0.2], [0.55, 0.46], [0.86, 0.34], [0.8, 0.02], [0.4, -0.06], [0, -0.02]]), 0.02);
    flatShape(g, BR2, M([[0, 0], [0.45, -0.06], [0.54, -0.34], [0.28, -0.48], [0.02, -0.24]]), 0);
    ball(g, PALE_B, 0.085, s * 0.58, 0.035, 0.2, 1.2, 0.25, 1.2); return { g, s }; });
  const tape = bx(wings[1].g, '#f4f0dc', 0.17, 0.05, 0.52, 0.34, 0.04, 0.17); tape.rotation.y = 0.6;
  return { G, tick(u) {
    const down = env(u, 0.2, 0.34, 0.74, 0.86);
    const air = 1 - down, a = u * TAU;
    const x = L(-0.2 + sin(a * 2) * 0.2, 0.38, down), y = L(1.0 + sin(a * 4) * 0.07 + 0.05 * cos(a * 3), 0.68, down);
    const clack = env(u, 0.45, 0.49, 0.56, 0.6);
    const shake = env(u, 0.61, 0.64, 0.69, 0.73);
    B.position.set(x + shake * sin(u * TAU * 40) * 0.035, y - clack * 0.04, 0);
    tilt.rotation.z = -air * cos(a * 2) * 0.22 + shake * sin(u * TAU * 40) * 0.12 + clack * 0.07;
    tilt.scale.set(1 + clack * 0.08, 1 - clack * 0.12, 1);
    const flap = sin(u * TAU * 24);
    wings.forEach(({ g, s }) => { g.rotation.z = s * (air * (0.12 + flap * 0.5) + down * (0.03 + 0.04 * sin(a * 5)) + shake * sin(u * TAU * 34) * 0.35); });
    // the arm swings down from the side, taps the wing's edge and lifts again
    armG.rotation.z = kf(u, [[0, -0.2], [0.41, -0.2], [0.45, -0.38], [0.49, 1.0], [0.56, 1.0], [0.61, -0.28], [0.66, -0.2], [1, -0.2]]);
    eyes.forEach((e) => e.look(0, clack * 0.5, blink(u, 7, 0.38, 0.8) * (1 - 0.8 * clack)));
  } };
}

function mothSign() {
  const M = moth(), turn = 0.55, R = M.G.children[0];
  const at = new THREE.Vector3(0.98, 1.02, 0.12).applyAxisAngle(UP, turn);
  const hit = sg(M.G, at.x, at.y, at.z + 0.15);
  const flash = star(hit, '#ffffff', 0.55, 0, 0, 8, 0.24), core = star(hit, '#ff5a52', 0.3, 0, 0, 8, 0.24); core.position.z = 0.1;
  const fly = rays(hit, '#ffe14a', 6, 0.42, 0.2, 0.07);
  const dz = [0, 1, 2].map(() => { const g = sg(M.G, 0, 0, 0); star(g, '#ffe14a', 0.3); return g; });
  return { G: M.G, tick(u) { M.tick(u);
    const k = pop(0.47, 0.61, u, 0.03); show(flash, k); show(core, k); fly(span(u, 0.475, 0.6));
    const d = env(u, 0.55, 0.6, 0.72, 0.77), c = new THREE.Vector3(0.38, 1.24, 0).applyAxisAngle(UP, turn);
    dz.forEach((g, i) => { const a = u * TAU * 9 + i * TAU / 3; g.position.set(c.x + cos(a) * 0.42, c.y + sin(a) * 0.13, c.z + 0.2 + sin(a) * 0.2); show(g, d); });
  } };
}
sketch('relay-moth-drivers--sign', mothSign, 1.22, 0.82, 0, 7);

function wedger() {
  const { G, R } = stage(0.42);
  const HIP = 0.3, LONG = 0.5, GAP = 0.2, SHORT = LONG - GAP;
  const B = grp(R), body = grp(B);
  bx(body, WH, 0.9, 0.66, 0.5, 0, 0.33, 0); bx(body, CY2, 0.94, 0.1, 0.54, 0, 0.69, 0); bx(body, CY2, 0.94, 0.07, 0.54, 0, 0.02, 0);
  const face = eye(body, [0.1, 0.38, 0.26], 0.19);
  const smile = tube(body, INK, [[-0.04, 0.14, 0.27], [0.1, 0.09, 0.27], [0.24, 0.14, 0.27]], 0.022);
  const legs = [MG, MG].map((c) => { const r = link(B, c, 0.075), f = ball(B, CY, 0.12, 0, 0, 0, 1.35, 0.65, 1); return { r, f }; });
  const wg = prop(R); shape(wg, '#b8763a', [[-0.26, 0], [0.22, 0], [0.22, GAP], [-0.02, GAP]], 0.36, 0, 0, -0.18); for (const [x, y, w] of [[0.06, 0.065, 0.26], [0.1, 0.135, 0.18]]) bx(wg, '#6e4220', w, 0.028, 0.02, x, y, 0.185);
  const ok = sg(R, -0.08 + 0.02, 1.4, 0.1, 0.42), mark = tickSign(ok, '#6fdc6a', 0.62);
  return { G, tick(u) {
    show(mark, pop(0.6, 0.83, u, 0.05));
    const x = kf(u, [[0, -0.5], [0.3, -0.08], [0.82, -0.08], [1, -0.5]]);
    const walking = 1 - S(0.3, 0.33, u) + S(0.84, 0.87, u);
    const onW = S(0.52, 0.57, u) * (1 - S(0.8, 0.85, u));                  // the short foot stands on the wedge
    const hookT = env(u, 0.34, 0.39, 0.52, 0.57);
    const rock = walking * (0.5 + 0.5 * sin(u * TAU * 12));                  // 1 = fallen onto the short foot
    const lean = max(rock, env(u, 0.3, 0.33, 0.35, 0.37));
    const low = -Math.asin(GAP / (2 * HIP));
    const th = low * lean * (1 - onW) * (1 - hookT) + 0.04 * sin(S(0.57, 0.66, u) * TAU * 2) * (1 - S(0.57, 0.66, u)) + 0.07 * env(u, 0.36, 0.4, 0.46, 0.5);
    const Px = x - HIP, Py = LONG + walking * max(0, -sin(u * TAU * 12)) * 0.07;
    const hip = (dx) => [Px + cos(th) * (dx + HIP), Py + sin(th) * (dx + HIP)];
    body.position.set(Px + cos(th) * HIP, Py + sin(th) * HIP, 0); body.rotation.z = th;
    const h0 = hip(-HIP), h1 = hip(HIP);
    place(legs[0].r, [h0[0], h0[1] + 0.02, 0], [h0[0], Py - LONG + 0.08, 0]); legs[0].f.position.set(h0[0] + 0.03, Py - LONG + 0.08, 0);
    // the short leg hangs from its hip; to hook the wedge it swings out, pulls it in and steps up
    const free = [h1[0] + sin(th) * SHORT, h1[1] - cos(th) * SHORT + 0.08];
    const wx = kf(u, [[0, 0.74], [0.4, 0.74], [0.52, x + HIP - 0.08], [0.82, x + HIP - 0.08], [0.88, 0.74], [1, 0.74]]);
    const reach = [kf(u, [[0, 0], [0.34, h1[0]], [0.4, 0.9], [0.52, x + HIP + 0.1], [1, 0]]), 0.28];
    let f = free;
    if (hookT > 0) f = [L(free[0], reach[0], hookT), L(free[1], reach[1], hookT)];
    if (onW > 0 && hookT < 1) f = [L(f[0], h1[0], onW), L(f[1], GAP + 0.08, onW) + sin(PI * S(0.52, 0.57, u)) * 0.09 * (u < 0.6 ? 1 : 0)];
    place(legs[1].r, [h1[0], h1[1] + 0.02, 0.02], [f[0], f[1], 0.02]); legs[1].f.position.set(f[0] + 0.03, f[1], 0.02);
    wg.position.set(wx, 0, 0.02);
    const pleased = env(u, 0.6, 0.65, 0.76, 0.8);
    body.scale.set(1, 1 + 0.022 * sin(u * TAU * 11) * pleased, 1);
    smile.scale.set(1, 1 + pleased * 0.02, 1); smile.position.y = pleased * 0.02;
    face.look(kf(u, [[0, 0.7], [0.3, 0.2], [0.35, 1], [0.5, 0.8], [0.6, 0], [1, 0.7]]), kf(u, [[0, 0], [0.33, -1], [0.55, -0.8], [0.6, 0.2], [0.8, 0.1], [0.9, 0]]), blink(u, 7, 0.02, 0.9) * (1 - 0.82 * pleased));
  } };
}

sketch('shim-bot-drivers--sign', wedger, 1.02, 0.66, 0, 7);

function backstep() {
  const { G, R } = stage();
  const BX = -0.45, H = 0.28;
  const bot = grp(R), body = grp(bot), legs = [leg(bot, CY2, CY, 0.065), leg(bot, CY2, CY, 0.065)];
  ball(body, WH, 0.36, 0, 0, 0, 1, 0.92, 0.95);
  add(body, new THREE.CylinderGeometry(0.22, 0.26, 0.09, 24), '#b9c0d8', 0, 0.32, 0);
  const face = eye(body, [0.07, 0.02, 0.33], 0.17);
  const upper = link(R, CY2, 0.075), fore = link(R, CY2, 0.07), shoulder = ball(R, CY, 0.12, 0, 0, 0), elbow = ball(R, CY, 0.095, 0, 0, 0), hand = ball(R, MG, 0.1, 0, 0, 0);
  const SEG = 0.6;
  const rest = [BX + 0.6, 0.42, 0.28];
  const blocks = [MG, CY, '#ffd45c'].map((c) => { const g = prop(R); bx(g, c, H, H, H, 0, 0, 0); bx(g, WH, H * 0.5, 0.05, 0.02, 0, 0, H / 2 + 0.005); return g; });
  const home = [0.74, 0.43, 0.12].map((x) => [x, H / 2]), up = [0, 1, 2].map((i) => [BX, 0.79 + H / 2 + i * H]);
  // [start, block, to the head?]
  const moves = [[0.02, 0, 1], [0.15, 1, 1], [0.28, 2, 1], [0.53, 2, 0], [0.66, 1, 0], [0.79, 0, 0]];
  const carry = (i, k) => { const a = home[i], b = up[i], top = b[1] + 0.12; return [L(a[0], b[0], S(0.3, 0.85, k)), L(L(a[1], top, S(0, 0.45, k)), b[1], S(0.8, 1, k))]; };
  const hold = (p) => [p[0] + 0.05, p[1] - 0.02, H / 2 + 0.08];
  return { G, tick(u) {
    const at = home.map((q) => q.slice()); let h = rest.slice(), load = 0;
    const lerp3 = (a, b, k) => a.map((v, j) => L(v, b[j], k));
    for (const [t, i, on] of moves) {
      const k = S(t + 0.025, t + 0.095, u), c = carry(i, on ? k : 1 - k);
      if (u >= t + 0.025) at[i] = c;
      const near = env(u, t - 0.005, t + 0.025, t + 0.095, t + 0.125);
      if (near > 0) { const grip = hold(u < t + 0.025 ? carry(i, on ? 0 : 1) : c); h = lerp3(rest, grip, near); h[1] += sin(PI * near) * 0.12 * (u < t + 0.025 || u > t + 0.095 ? 1 : 0); }
      if (u >= t + 0.095) load += on ? 1 : -1;
    }
    // the top block slips: it slides and tips, and everything under it sways to make up
    const slip = env(u, 0.41, 0.45, 0.5, 0.53), sway = slip * sin(u * TAU * 22);
    const sq = bump(u, 0.11, 0.15) + bump(u, 0.24, 0.28) + bump(u, 0.37, 0.41);
    body.position.set(BX + sway * 0.015, 0.47 - sq * 0.02, 0); body.rotation.z = sway * 0.035; body.scale.set(1 + sq * 0.05, 1 - sq * 0.07, 1);
    legs.forEach((l, i) => { const k = i ? 1 : -1; l([BX + k * 0.17, body.position.y - 0.27, 0.05], [BX + k * (0.24 + slip * 0.07), 0, 0.12], k * 0.07); });
    blocks.forEach((b, i) => { const p = at[i], on = S(0.6, 0.9, (p[1] - home[i][1]) / (up[i][1] - home[i][1])) * (Math.abs(p[0] - BX) < 0.05 ? 1 : 0); b.position.set(p[0] + sway * 0.03 * i * on, p[1] - (i === 0 ? sq * 0.03 : sq * 0.03) * on, 0); b.rotation.z = -sway * 0.05 * i * on; if (i === 2) { b.position.x += slip * 0.13; b.rotation.z -= slip * 0.3; b.position.y -= slip * 0.02; } });
    if (u > 0.53 && u < 0.56) h[0] += slip * 0.13;
    // two bones of a fixed length, the elbow always bent out to the right
    const sh = [body.position.x + 0.29, body.position.y + 0.1, 0.24], dx = h[0] - sh[0], dy = h[1] - sh[1], d = Math.hypot(dx, dy);
    if (d > 2 * SEG) throw new Error('backstep arm out of reach: ' + d.toFixed(2) + ' at u ' + u.toFixed(2));
    const k = Math.sqrt(SEG * SEG - d * d / 4), side = dy >= 0 ? 1 : -1;
    const el = [sh[0] + dx / 2 + side * k * dy / d, sh[1] + dy / 2 - side * k * dx / d, 0.32];
    place(upper, sh, el); place(fore, el, h); shoulder.position.set(...sh); elbow.position.set(...el); hand.position.set(...h);
    face.look(kf(u, [[0, 0.9], [0.1, -0.2], [0.14, 0.9], [0.23, -0.2], [0.28, 0.9], [0.38, 0], [0.45, 0.2], [0.55, 0.3], [0.6, 0.9], [1, 0.9]]), kf(u, [[0, -0.4], [0.09, 0.8], [0.14, -0.5], [0.3, 0.6], [0.45, 1], [0.55, 0.9], [0.62, -0.6], [0.9, -0.5], [0.95, 0], [1, -0.4]]), blink(u, 8, 0.01, 0.94));
    face.e.scale.x = 1 + slip * 0.2; face.e.scale.y *= 1 + slip * 0.2;
  } };
}

function undoStack() {
  const M = backstep(), u0 = 0.52, u1 = 0.92;
  const h = sg(M.G, 0, 0, 0), spin = grp(h), arrowG = reload(spin, '#ff8a3c', 0.72, 0, 0, 0.72); arrowG.scale.x = -1; // mirrored: it points anticlockwise, as the undo button does
  const p = new THREE.Vector3(-0.98, 1.34, 0).applyAxisAngle(UP, 0.55); h.position.copy(p);
  return { G: M.G, tick(u) { M.tick(u); const k = pop(u0, u1, u, 0.05); spin.visible = k > 0.03; spin.scale.setScalar(max(0.001, k)); spin.rotation.z = S(u0, u1, u) * TAU * 2; } };
}
sketch('backstep-tower-drivers--sign', undoStack, 1.2, 0.86, 0, 7);

function swift() {
  const { G, R } = stage(0.45);
  const T = '#1d7d8a', T2 = '#12545e';
  const hatch = prop(R, 0.05, 0, 0); bx(hatch, '#59606c', 0.62, 0.4, 0.46, 0, 0.2, 0); bx(hatch, CY2, 0.68, 0.06, 0.52, 0, 0.41, 0); bx(hatch, INK, 0.4, 0.02, 0.18, 0, 0.445, 0);
  const B = grp(R), bird = grp(B);
  ball(bird, T, 0.25, 0, 0, 0, 1.6, 0.95, 0.9); ball(bird, T, 0.2, 0.33, 0.07, 0); ball(bird, MG, 0.14, 0.38, -0.04, 0.07, 1.1, 0.8, 1); ball(bird, WH, 0.16, 0.02, -0.12, 0.05, 1.8, 0.5, 0.9);
  const e = eye(bird, [0.39, 0.12, 0.17], 0.075);
  const beak = [0, 1].map((i) => { const g = grp(bird, 0.5, 0.05, 0); add(g, new THREE.ConeGeometry(0.05, 0.17, 8), '#ffd45c', 0.06, i ? -0.018 : 0.018, 0).rotation.z = -PI / 2; return g; });
  for (const s of [-1, 1]) shape(bird, T2, [[-0.3, -0.03], [-0.86, s * 0.2], [-0.62, s * 0.03], [-0.3, 0.05]], 0.05, 0, 0, s * 0.04);
  const wings = [1, -1].map((s) => { const g = grp(bird, 0.03, 0.08, s * 0.18); const w = shape(g, T2, [[0.16, 0], [-0.02, s * 0.52], [-0.42, s * 0.92], [-0.62, s * 0.96], [-0.36, s * 0.55], [-0.2, 0]], 0.035); w.rotation.x = PI / 2; return { g, s }; });
  const env_ = prop(R); bx(env_, WH, 0.32, 0.22, 0.04, 0, 0, 0); for (const s of [-1, 1]) rod(env_, MG, [s * 0.15, 0.1, 0.028], [0, -0.01, 0.028], 0.017);
  const path = (u) => [kf(u, [[0, -0.75], [0.12, -0.66], [0.45, -0.12], [0.56, 0.12], [0.86, 0.95], [1, 1.15]]), kf(u, [[0, 1.16], [0.12, 1.3], [0.4, 1.34], [0.56, 1.42], [0.66, 1.46], [0.86, 1.52], [1, 1.54]])];
  return { G, tick(u) {
    const [x, y] = path(u), [x2, y2] = path(min(1, u + 0.03));
    B.position.set(x, y, 0); size(B, 1.18 * S(0.0, 0.14, u) * (1 - S(0.84, 0.99, u)));
    bird.rotation.z = max(-0.36, min(0.6, Math.atan2(y2 - y, max(0.02, x2 - x)) * 0.8));
    const glide = env(u, 0.34, 0.42, 0.56, 0.62), flap = sin(u * TAU * 14);
    wings.forEach(({ g, s }) => { g.rotation.x = -s * L(flap * 0.7 + 0.2, 0.62, glide); });
    const open = env(u, 0.46, 0.49, 0.54, 0.58); beak[0].rotation.z = open * 0.45; beak[1].rotation.z = -open * 0.45;
    e.look(kf(u, [[0, 0.7], [0.55, 0.7], [0.62, 1], [1, 1]]), kf(u, [[0, -0.6], [0.45, -1], [0.56, 0], [1, 0]]), blink(u, 5, 0.3));
    // the envelope: in the beak, then down through the slot
    const th = bird.rotation.z, bk = [x + cos(th) * 0.78, y + sin(th) * 0.78 - 0.05];
    const fall = S(0.44, 0.7, u);
    const drop = S(0.44, 0.52, u); env_.position.set(L(bk[0], 0.05, drop), L(bk[1], 0.28, fall * fall), L(0.04, 0.02, drop) + 0.55 * sin(PI * S(0.44, 0.62, u)) ** 0.5); env_.rotation.z = drop * sin(fall * TAU * 1.5) * 0.22 * (1 - S(0.5, 0.64, u));
    size(env_, u < 0.72 ? 1.15 * S(0.0, 0.14, u) : 0);
    hatch.scale.set(1 + bump(u, 0.69, 0.8) * 0.12, 1 - bump(u, 0.69, 0.8) * 0.18, 1);
  } };
}

sketch('posted-swift-bus-fabric--sign', swift, 1.55, 1.2, 0, 5);

function reel() {
  const { G, R } = stage();
  const AY = 0.86;
  const B = grp(R), drum = grp(B), legs = [leg(B, MG, WH, 0.07), leg(B, MG, WH, 0.07)];
  const axle = grp(drum); axle.rotation.y = -0.5;
  const disc = (p, c, r, h, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, h, 28), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  disc(axle, '#cdd3e6', 0.47, 0.09, -0.27); disc(axle, '#2fb5b0', 0.33, 0.46, 0); for (const z of [-0.16, -0.06, 0.04, 0.14]) add(axle, new THREE.TorusGeometry(0.335, 0.022, 6, 32), '#8ff5e8', 0, 0, z);
  const face = grp(axle, 0, 0, 0.27); disc(face, WH, 0.47, 0.09, 0);
  for (let i = 0; i < 3; i++) ball(face, '#155661', 0.075, cos(i * TAU / 3) * 0.3, sin(i * TAU / 3) * 0.3, 0.045, 1, 1, 0.3);
  const crank = grp(axle, 0, 0, 0.36); ball(crank, MG, 0.11, 0, 0, 0); rod(crank, MG, [0, 0, 0.02], [0.5, 0, 0.02], 0.055); ball(crank, MG, 0.09, 0.52, 0, 0.02);
  rod(drum, MG2, [0, 0.42, 0], [0, 0.54, 0], 0.04);
  const parcel = (c, rib) => { const g = prop(R), v = grp(g); v.rotation.y = -0.4; const a = own(bx(v, c, 0.34, 0.28, 0.28, 0, 0, 0)), b = own(bx(v, rib, 0.36, 0.065, 0.3, 0, 0, 0)), d = own(bx(v, rib, 0.075, 0.3, 0.3, 0, 0, 0)); return { g, a, b, d }; };
  const first = parcel(MG, WH), spare = parcel('#cfe6ee', '#9fc4d0'), fresh = parcel('#cfe6ee', '#9fc4d0');
  const crack = grp(first.g, 0, 0, 0.19); for (const [a, b] of [[[0.03, 0.15], [-0.05, 0.03]], [[-0.05, 0.03], [0.05, -0.04]], [[0.05, -0.04], [-0.02, -0.15]]]) rod(crack, INK, [...a, 0], [...b, 0], 0.024);
  const cord = link(prop(R), '#3fe0d0', 0.03);
  return { G, tick(u) {
    // it steps on to the right after the delivery, and ambles back at the end
    const AX = kf(u, [[0, -0.6], [0.72, -0.6], [0.86, -0.3], [1, -0.6]]);
    const walk = env(u, 0.72, 0.74, 0.84, 0.87) + env(u, 0.87, 0.89, 0.98, 1);
    const wind = env(u, 0.24, 0.27, 0.34, 0.37) + env(u, 0.62, 0.64, 0.7, 0.72);
    face.rotation.z = -S(0.04, 0.18, u) * TAU + S(0.22, 0.36, u) * TAU - S(0.46, 0.58, u) * TAU + S(0.6, 0.72, u) * TAU;
    drum.position.set(AX - bump(u, 0.04, 0.09) * 0.08 - bump(u, 0.46, 0.51) * 0.08, AY + sin(u * TAU * 5) * 0.015 + wind * sin(u * TAU * 40) * 0.025 + Math.abs(sin(u * TAU * 16)) * 0.07 * walk + bump(u, 0.7, 0.76) * 0.12, 0);
    drum.rotation.z = kf(u, [[0, 0], [0.04, 0.14], [0.09, -0.14], [0.2, -0.05], [0.3, 0.08], [0.38, -0.12], [0.43, 0], [0.46, 0.14], [0.51, -0.14], [0.6, -0.05], [0.7, 0.06], [0.76, 0], [1, 0]]);
    legs.forEach((l, i) => { const k = i ? 1 : -1, s = sin(u * TAU * 16 + i * PI) * walk; l([drum.position.x + k * 0.18, drum.position.y - 0.36, 0], [AX + k * 0.3 + s * 0.08, max(0, s) * 0.09, 0.1], k * 0.12); });
    crank.rotation.z = S(0.22, 0.36, u) * TAU + S(0.6, 0.72, u) * TAU + kf(u, [[0, -0.1], [0.04, 0.5], [0.09, -0.2], [0.2, 0], [0.38, 0], [0.42, -0.7], [0.46, 0.5], [0.52, -0.1], [0.74, -0.1], [0.78, 0.9], [0.84, -0.1], [1, -0.1]]);
    const SPOUT = [AX + 0.2, AY - 0.26, 0.14], NEAR = [AX + 0.72, AY - 0.34, 0.14], END = [1.14, 0.5, 0.14], CLIP = [AX, drum.position.y + 0.7, 0];
    const go = (k) => [L(NEAR[0], END[0], k), L(NEAR[1], END[1], k) - sin(PI * k) * 0.14, 0.14];
    // the first parcel flies out and comes back cracked, then drops
    const out1 = S(0.06, 0.18, u), back1 = S(0.23, 0.35, u), drop = S(0.37, 0.45, u);
    const p1 = go(out1 - back1); first.g.position.set(p1[0] + 0.04, p1[1] - drop * (p1[1] - 0.16), p1[2] + drop * 0.4); first.g.rotation.z = -drop * 1.4;
    size(first.g, u < 0.5 ? S(0.0, 0.05, u) * (1 - S(0.46, 0.51, u)) : 0);
    const hurt = S(0.19, 0.22, u); mix(first.a, MG, '#6a4a70', hurt); size(crack, hurt);
    // the spare rides on top until it is needed, then goes out and stays out
    const down = S(0.4, 0.46, u), send = S(0.47, 0.59, u);
    const g1 = go(send); // out sideways over the top of the reel first, then down, so it never meets the rim
    const at = [L(CLIP[0], g1[0], S(0, 0.55, down)), L(CLIP[1], g1[1], S(0.45, 1, down)) + sin(PI * down) * 0.12, L(CLIP[2], g1[2], down)];
    spare.g.position.set(...at); size(spare.g, (1 - S(0.6, 0.66, u)) * (u < 0.9 ? 1 : 0));
    mix(spare.a, '#cfe6ee', MG, S(0.4, 0.45, u)); mix(spare.b, '#9fc4d0', WH, S(0.4, 0.45, u)); mix(spare.d, '#9fc4d0', WH, S(0.4, 0.45, u));
    fresh.g.position.set(...CLIP); size(fresh.g, S(0.78, 0.86, u));
    let tipK = out1 - back1; if (u > 0.45) tipK = send - S(0.62, 0.72, u);
    const t = go(max(0, tipK)); place(cord, SPOUT, [t[0] + 0.001, t[1], t[2]]); cord.visible = max(S(0.0, 0.05, u) * (1 - S(0.36, 0.38, u)), env(u, 0.46, 0.47, 0.71, 0.72)) > 0.5;
  } };
}

function reelSign() {
  const M = reel(), turn = 0.55, p = new THREE.Vector3(1.1, 1.08, 0.14).applyAxisAngle(UP, turn);
  const h = sg(M.G, p.x, p.y, p.z), no = cross(h, '#ff5a52', 0.62), yes = tickSign(h, '#6fdc6a', 0.68);
  return { G: M.G, tick(u) { M.tick(u); show(no, pop(0.2, 0.4, u, 0.04)); show(yes, pop(0.59, 0.77, u, 0.04)); } };
}
sketch('replay-reel-bus-fabric--sign', reelSign, 1.24, 0.84, 0, 7);

function wheels() {
  const { G, R } = stage(0);
  R.position.x = 0.14;
  const LANE = [-1.8, 0, 1.8], RR = 0.44, STOP = 0;
  const stripe = prop(R); bx(stripe, MG, 0.12, 0.04, 4.6, STOP + RR + 0.14, 0.02, 0);
  const W = LANE.map((z) => { const g = prop(R, 0, 0, z), tip = grp(g, 0, RR + 0.09, 0), spin = grp(tip);
    add(spin, new THREE.TorusGeometry(RR, 0.09, 10, 32), '#3fe0d0');
    for (const a of [0, 1, 2]) bx(spin, WH, RR * 1.9, 0.07, 0.05, 0, 0, -0.04).rotation.z = a * PI / 3;
    // the face stays upright while the rim turns round it
    const face = grp(tip, 0, 0, 0.03); add(face, new THREE.CylinderGeometry(0.37, 0.37, 0.1, 28), MG, 0, 0, 0).rotation.x = PI / 2;
    const eyes = [-1, 1].map((k) => eye(face, [k * 0.17, 0.02, 0.08], 0.17));
    const brows = [-1, 1].map((k) => { const b = grp(face, k * 0.17, 0.24, 0.2); bx(b, INK, 0.27, 0.07, 0.03, 0, 0, 0); return { b, k }; });
    return { g, tip, spin, eyes, brows }; });
  // the nearer the lane, the later the wheel: a farther one is then always ahead, and on the screen they never cross
  const arrive = [0.25, 0.34, 0.6], from = [-0.3, -0.36, -0.62];
  return { G, tick(u) {
    W.forEach((w, i) => {
      const a = arrive[i], late = i === 2, inK = S(a - 0.25, a, u), go = S(0.68, 0.81, u), back = S(0.84, 0.995, u);
      const wait = late ? 0 : env(u, a + 0.04, a + 0.07, 0.56, 0.6), x = L(L(L(from[i], STOP, inK), 0.3, go), from[i], back);
      const land = bump(u, a, a + 0.06) + bump(u, 0.81, 0.86), hop = bump(u, 0.62 + i * 0.006, 0.69 + i * 0.006);
      w.g.position.x = x;
      w.tip.position.y = RR + 0.09 + hop * 0.24 + wait * Math.abs(sin((u - a) * TAU * 7)) * 0.09;
      w.tip.scale.set(1 + land * 0.11, 1 - land * 0.14, 1); w.tip.position.y -= land * 0.07;
      w.spin.rotation.z = -(x - from[i]) / (RR + 0.09);
      // eyes: forward while rolling; the waiting ones look round for the late one; shut on landing, wide as all set off
      const strain = late ? env(u, 0.37, 0.41, 0.55, 0.59) : 0, joy = env(u, 0.61, 0.64, 0.8, 0.83);
      const lx = late ? kf(u, [[0, 0.3], [0.3, 0.2], [0.36, 1], [0.84, 0.8], [0.88, -0.9], [0.97, -0.9], [1, 0.3]]) : kf(u, [[0, 0.8], [a + 0.04, 0.8], [a + 0.09, -1], [0.56, -1], [0.62, 0.9], [0.84, 0.8], [0.88, -0.9], [0.97, -0.9], [1, 0.8]]);
      const ly = late ? 0.1 : -0.7 * env(u, a + 0.05, a + 0.09, 0.56, 0.62);
      const open = max(0.1, (1 - 0.9 * min(1, land)) * blink(u, 7, i === 0 ? 0.47 : i === 1 ? 0.52 : 0.14, 0.93) * (1 - 0.45 * strain) * (1 + 0.18 * joy));
      w.eyes.forEach((e) => { e.look(lx, ly, open); e.e.scale.x = 1 + 0.12 * joy; });
      // brows: cross while kept waiting, worried while late, up when all are there
      w.brows.forEach(({ b, k }) => { b.rotation.z = k * (wait * 0.42 - strain * 0.42); b.position.y = 0.245 - wait * 0.045 + joy * 0.06 - land * 0.06; });
    });
  } };
}

function hourglass(p) {
  const g = grp(p); g.userData.detached = true;
  const tri = (c, pts, z) => { const o = outline(g, c, pts); o.position.z = z; return o; };
  tri('#dff3ff', [[-0.3, 0.4], [0.3, 0.4], [0.07, 0], [0.3, -0.4], [-0.3, -0.4], [-0.07, 0]], 0);
  tri('#ffb52e', [[-0.19, 0.27], [0.19, 0.27], [0, 0.03]], 0.09); tri('#ffb52e', [[-0.23, -0.37], [0.23, -0.37], [0, -0.14]], 0.09);
  for (const y of [-0.46, 0.46]) bx(g, '#c9864a', 0.76, 0.13, 0.2, 0, y, 0.02);
  return g;
}
function wheelsSign() {
  const M = wheels(), h = sg(M.G, -0.62, 1.66, 0.3), glass = hourglass(h), h2 = sg(M.G, 0.2, 1.7, 0.3), yes = tickSign(h2, '#6fdc6a', 0.85);
  return { G: M.G, tick(u) { M.tick(u);
    const k = pop(0.32, 0.615, u, 0.04); show(glass, k * 0.9); glass.rotation.z = (S(0.41, 0.47, u) + S(0.52, 0.58, u)) * Math.PI;
    show(yes, pop(0.7, 0.86, u, 0.04));
  } };
}
sketch('waiting-rings-bus-fabric--sign', wheelsSign, 1.66, 0.74, 0, 7);

function emptyAnswer() {
  const { G, R } = stage(0.4);
  const W = 0.96, H = 0.96;
  const F = grp(R), frame = grp(F), legs = [leg(F, MG, WH, 0.065), leg(F, MG, WH, 0.065)];
  for (const k of [-1, 1]) bx(frame, MG, 0.13, H + 0.1, 0.16, k * (W / 2), H / 2, 0);
  bx(frame, MG, W + 0.13, 0.13, 0.16, 0, H + 0.04, 0); bx(frame, MG2, W + 0.13, 0.22, 0.18, 0, 0, 0);
  const face = eye(frame, [0.04, H + 0.11, 0.09], 0.15);
  const lamps = [...Array(6)].map((_, i) => own(ball(frame, DK, 0.068, -0.35 + i * 0.14, 0.12, 0.09)));
  const ones = [-0.27, 0, 0.27].map((x) => { const g = prop(frame, x, 0.52, 0.04); shape(g, '#ffe14a', [[-0.035, -0.22], [0.075, -0.22], [0.075, 0.27], [0.0, 0.27], [-0.11, 0.17], [-0.11, 0.07], [-0.035, 0.13]], 0.07); return g; });
  const ah = sg(R, 0.95, 1.55, 0.2, 0.4), ask = prop(ah);
  { const q = new THREE.Shape(); q.absarc(0, 0.12, 0.24, Math.PI, -Math.PI / 2, true); q.lineTo(0, -0.02); q.absarc(0, 0.12, 0.1, -Math.PI / 2, Math.PI, false); q.closePath(); const g = new THREE.ExtrudeGeometry(q, { depth: 0.1, bevelEnabled: false }); add(ask, g, '#9ff0ff'); bx(ask, '#9ff0ff', 0.14, 0.14, 0.1, 0.0, -0.13, 0.05); bx(ask, '#9ff0ff', 0.14, 0.14, 0.1, 0.0, -0.34, 0.05); }
  return { G, tick(u) {
    const x = kf(u, [[0, -0.34], [0.3, 0.26], [0.72, 0.26], [1, -0.34]]);
    const walk = 1 - S(0.27, 0.31, u) + S(0.72, 0.75, u);
    const lean = kf(u, [[0, 0], [0.33, 0], [0.4, -0.2], [0.47, -0.2], [0.53, 0.05], [0.58, 0], [1, 0]]);
    const y = 0.42 + walk * Math.abs(sin(u * TAU * 12)) * 0.07 + sin(u * TAU * 5) * 0.012 + bump(u, 0.53, 0.59) * 0.1 - env(u, 0.35, 0.41, 0.46, 0.52) * 0.08;
    frame.position.set(x - sin(lean) * 0.2, y, 0); frame.rotation.z = lean + walk * sin(u * TAU * 12) * 0.07; frame.rotation.y = env(u, 0.34, 0.4, 0.46, 0.52) * -0.45;
    legs.forEach((l, i) => { const k = i ? 1 : -1, s = sin(u * TAU * 12 + i * PI) * walk; l([x + k * 0.3, y - 0.04, 0], [x + k * 0.34 + s * 0.11, max(0, s) * 0.11, 0.06], k * 0.07); });
    const lit = env(u, 0.53, 0.56, 0.68, 0.73);
    lamps.forEach((o) => { mix(o, '#d9c4e8', '#fff6a8', lit); o.scale.setScalar(1 + lit * 0.35 + bump(u, 0.53, 0.6) * 0.3); });
    ones.forEach((o, i) => { const k = pop(0.53 + i * 0.02, 0.73, u, 0.04); size(o, k * 1.15); o.position.y = 0.3 + 0.3 * S(0.53 + i * 0.02, 0.58 + i * 0.02, u); });
    show(ask, pop(0.3, 0.52, u, 0.05)); ask.rotation.z = sin(u * TAU * 7) * 0.12;
    face.look(kf(u, [[0, 1], [0.3, 0.3], [0.38, -0.5], [0.47, 0.5], [0.55, 0], [0.7, 0], [0.76, -1], [0.97, -1], [1, 1]]), kf(u, [[0, 0], [0.33, -0.9], [0.5, -0.9], [0.56, 0.3], [0.66, 0], [1, 0]]), blink(u, 7, 0.14, 0.62, 0.9));
  } };
}

sketch('all-ones-bus-fabric--sign', emptyAnswer, 1.14, 0.82, 0, 6.5);

function bat() {
  const { G, R } = stage(0.45);
  const FUR = '#c9864a', FUR2 = '#dca878', SKIN = '#6e3f63', PINK = '#f2a0b0', PY = 2.0;
  const pipe = prop(R); rod(pipe, '#3d6f78', [-1.15, PY, 0], [1.15, PY, 0], 0.085); for (const x of [-1.15, 1.15]) bx(pipe, '#56707c', 0.14, 0.34, 0.34, x, PY, 0);
  const B = grp(R);
  for (const s of [-1, 1]) { rod(B, FUR, [s * 0.14, 1.55, 0], [s * 0.16, PY - 0.09, 0], 0.06); add(B, new THREE.TorusGeometry(0.11, 0.04, 8, 16), PINK, s * 0.16, PY, 0).rotation.y = PI / 2; }
  ball(B, FUR, 0.34, 0, 1.33, 0, 1, 1.15, 0.85);
  const H = grp(B, 0, 0.86, 0.06); ball(H, FUR, 0.31, 0, 0, 0); ball(H, FUR2, 0.13, 0, 0.09, 0.27, 1.1, 0.8, 0.7); ball(H, INK, 0.048, 0, 0.06, 0.37);
  const eyes = [-1, 1].map((s) => eye(H, [s * 0.13, -0.07, 0.27], 0.11));
  const lids = [-1, 1].map((s) => tube(H, INK, [[s * 0.13 - 0.09, -0.06, 0.34], [s * 0.13, -0.1, 0.35], [s * 0.13 + 0.09, -0.06, 0.34]], 0.02));
  for (const s of [-1, 1]) rod(H, WH, [s * 0.05, 0.19, 0.27], [s * 0.05, 0.28, 0.28], 0.024, 0.003);
  const ears = [-1, 1].map((s) => { const g = grp(H, s * 0.19, -0.19, -0.02), v = grp(g); add(v, new THREE.CylinderGeometry(0.06, 0.24, 0.46, 18, 1, true), FUR, 0, -0.23, 0); add(v, new THREE.CylinderGeometry(0.035, 0.16, 0.34, 16, 1, true), PINK, 0, -0.27, 0.04); add(v, new THREE.TorusGeometry(0.23, 0.03, 8, 22), FUR2, 0, -0.45, 0).rotation.x = PI / 2; return { g, s }; });
  const wings = [-1, 1].map((s) => { const g = grp(B, s * 0.27, 1.55, 0.04); shape(g, SKIN, [[0, 0.05], [s * 0.26, -0.1], [s * 0.3, -0.72], [s * 0.18, -0.58], [s * 0.1, -0.76], [s * 0.02, -0.56], [s * -0.06, -0.66], [s * -0.04, -0.2]], 0.04); rod(g, FUR, [0, 0.04, 0.02], [s * 0.26, -0.1, 0.02], 0.04); rod(g, FUR, [s * 0.26, -0.1, 0.02], [s * 0.3, -0.72, 0.02], 0.022); return { g, s }; });
  const card = prop(R); bx(card, WH, 0.42, 0.34, 0.05, 0, 0, 0); bx(card, '#ffd23f', 0.34, 0.26, 0.07, 0, 0, 0); for (const y of [0.06, -0.06]) bx(card, '#3a2410', 0.24, 0.05, 0.09, 0, y, 0);
  const spark = prop(R); bx(spark, WH, 0.42, 0.34, 0.05, 0, 0, 0); bx(spark, '#4fd66a', 0.34, 0.26, 0.07, 0, 0, 0); for (const y of [0.06, -0.06]) bx(spark, '#10351c', 0.24, 0.05, 0.09, 0, y, 0);
  for (const [y, w] of [[0.11, 0.3], [0, 0.42], [-0.11, 0.24]]) bx(spark, '#aef2ff', w, 0.035, 0.04, -0.27 - w / 2, y, 0);
  const no = prop(R), nok = sg(no, 0, 0, 0, 0.45), mark = cross(nok, '#ff3b30', 0.66);
  return { G, tick(u) {
    const sp = S(0.12, 0.42, u);
    spark.position.set(L(-0.55, 0.95, sp), PY + 0.02, 0.24); size(spark, env(u, 0.12, 0.16, 0.38, 0.42));
    const awake = env(u, 0.24, 0.3, 0.66, 0.73);
    const br = sin(u * TAU * 4);
    B.scale.set(1 + 0.012 * br, 1, 1);
    H.position.y = 0.86 + br * 0.008; H.rotation.z = kf(u, [[0, 0], [0.24, 0], [0.32, 0.2], [0.42, -0.15], [0.52, 0], [1, 0]]);
    ears.forEach(({ g, s }) => { const listen = s < 0 ? env(u, 0.14, 0.22, 0.44, 0.52) : env(u, 0.34, 0.4, 0.46, 0.54) * 0.5; g.rotation.z = s * (0.42 + listen * 1.15 + 0.04 * br) + bump(u, 0.88, 0.94) * s * 0.2; });
    const open = env(u, 0.46, 0.55, 0.64, 0.75) - 0.12 * bump(u, 0.41, 0.48);
    wings.forEach(({ g, s }) => { g.rotation.z = s * open * 1.35; g.position.z = 0.04; });
    eyes.forEach((e) => { e.look(kf(u, [[0, 0], [0.28, -1], [0.4, 1], [0.5, 0], [1, 0]]), kf(u, [[0, 0], [0.5, 0], [0.58, -1], [0.7, -0.6], [1, 0]]), max(0.05, awake)); size(e.e, awake); e.e.scale.y = max(0.001, awake); });
    lids.forEach((o) => { o.visible = awake < 0.5; });
    const fall = S(0.54, 0.64, u);
    card.position.set(0.05 * fall, L(1.28, 0.04, fall * fall) + bump(u, 0.64, 0.69) * 0.08, L(0.4, 0.74, S(0, 0.45, fall))); card.rotation.set(-fall * PI / 2, 0, fall * 0.5);
    if (u > 0.8) { card.position.set(0, 1.28, 0.4); card.rotation.set(0, 0, 0); }
    size(card, u < 0.8 ? 1 - S(0.72, 0.78, u) : S(0.82, 0.92, u));
    // the cross rides on the card as it goes
    no.position.set(card.position.x, max(0.4, card.position.y), card.position.z + 0.22); show(mark, pop(0.43, 0.72, u, 0.04));
  } };
}

sketch('bat-bus-fabric--sign', bat, 1.36, 1.02, 0, 7);

// ---- eels: they swim in step, so the gap between them is one length everywhere; a bolt knocks both down and the measure between them holds
function eel(G, tone) {
  const [c, spot] = tone === 'dark' ? ['#5b2f6e', '#f0b23c'] : ['#f6d77a', '#8a3f66'], N = 30, seg = [], head = grp(G);
  for (let i = 0; i < N; i++) { const g = grp(G), k = 0.13 * (1 - 0.55 * (i / N)); ball(g, c, k, 0, 0, 0); if (i % 6 === 3) ball(g, spot, k * 0.5, 0, k * 0.6, k * 0.55, 1.2, 0.7, 1); seg.push(g); }
  ball(head, c, 0.175, 0, 0, 0, 1.3, 1, 1); ball(head, c, 0.1, 0.17, -0.06, 0, 1.3, 0.55, 0.9); ball(head, '#2a0f22', 0.08, 0.19, -0.015, 0, 1.3, 0.3, 0.95);
  const eyes = [-1, 1].map((s) => eye(head, [0.09, 0.09, s * 0.11], 0.072));
  return { seg, head, eyes };
}
function eelsSign() {
  const G = new THREE.Group(), E = [eel(G, 'dark'), eel(G, 'pale')];
  const marks = []; for (const s of [-1, 1]) for (let i = 0; i < 7; i++) marks.push({ i, o: bx(G, '#2f6d74', 0.2, 0.035, 0.05, 0, -0.02, s * 0.3) });
  const MID = 0.82, D = 0.37;
  const hb = sg(G, -0.25, 1.95, 0.2), zig = boltSign(hb, '#ffe14a', 0.95);
  const hit = sg(G, -0.3, 1.5, 0.3), fl = rays(hit, '#ffffff', 7, 0.3, 0.16, 0.06);
  const rule = prop(G), GC = '#6fdc6a';
  const bar = bx(rule, GC, 0.085, 2 * D - 0.34, 0.08, 0, 0, 0);
  for (const s of [-1, 1]) { const h = grp(rule, 0, s * (D - 0.13), 0); outline(h, GC, [[-0.14, -s * 0.08], [0.14, -s * 0.08], [0, s * 0.12]]); bx(rule, GC, 0.34, 0.055, 0.08, 0, s * D, 0); }
  return { G, tick(u) {
    const jolt = -0.17 * sin(PI * S(0.45, 0.68, u)), shake = bump(u, 0.45, 0.62) * sin(u * TAU * 30) * 0.035;
    marks.forEach(({ i, o }) => { const x = ((i * 0.38 - u * 2.66 * 2) % 2.66 + 2.66) % 2.66 - 1.4; o.position.x = x; size(o, S(-1.4, -1.2, x) * (1 - S(1.05, 1.26, x))); });
    const at = (i, s) => { const x = 0.7 - i * 0.068; return [x + shake, MID + s * D + jolt + 0.15 * sin(u * TAU * 3 + i * 0.3) * min(1, 0.25 + i / 10), 0]; };
    E.forEach((e, j) => { const s = j ? -1 : 1; e.seg.forEach((g, i) => g.position.set(...at(i + 1.6, s)));
      const h = at(0, s), h1 = at(2, s); e.head.position.set(...h); e.head.rotation.z = Math.atan2(h[1] - h1[1], h[0] - h1[0]) * 0.6;
      const shut = env(u, 0.45, 0.48, 0.64, 0.68); e.eyes.forEach((q) => q.look(0.6, 0, max(0.12, (1 - shut) * blink(u, 8, 0.2, 0.9)))); });
    show(zig, pop(0.4, 0.57, u, 0.035)); zig.rotation.z = sin(u * TAU * 40) * 0.05; fl(span(u, 0.45, 0.6));
    rule.position.set(1.32, MID + jolt + 0.15 * sin(u * TAU * 3) * 0.25, 0); rule.scale.setScalar(1 + 0.16 * bump(u, 0.68, 0.8));
  } };
}
sketch('eels-bus-fabric--sign', eelsSign, 1.42, 1.06, 0, 6.5);

function peye(p, x, y, z, r, white = PALE) { const g = grp(p, x, y, z); ball(g, white, r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.62, 0, z > 0 ? r * 0.22 : -r * 0.22); ball(g, '#ffffff', r * 0.18, r * 1.14, r * 0.2, z > 0 ? r * 0.3 : -r * 0.3); return g; }
// ---- centipede: one head everywhere (big eyes, two ball-tipped feelers, orange with cream bands)
const CA = '#f28c38', CB = '#ffd9a0', CL = '#a33d2a';
function chead(p, r) {
  const H = grp(p); ball(H, CA, r, 0, 0, 0); for (const s of [-1, 1]) peye(H, r * 0.62, r * 0.45, s * r * 0.55, r * 0.46, '#ffffff');
  const f = [-1, 1].map((s) => { const g = grp(H, r * 0.2, r * 0.8, s * r * 0.35); tube(g, CL, [[0, 0, 0], [r * 0.3, r * 0.9, s * r * 0.4], [r * 1.0, r * 1.15, s * r * 0.7]], r * 0.11); ball(g, CB, r * 0.24, r * 1.0, r * 1.15, s * r * 0.7); return g; });
  return { H, f };
}
function cleg(p, s, r, len, col = CL) { const g = grp(p, 0, -r * 0.3, s * r * 0.7); const a = rod(g, col, [0, 0, 0], [0, 0.04, s * len * 0.7], 0.035); const b = rod(g, col, [0, 0.04, s * len * 0.7], [0.03, -len * 0.75, s * len], 0.035, 0.022); return { g, a, b }; }
// lightning strikes the rear; the front half snaps off and goes on alone, then comes back for it
function centiSign() {
  const G = new THREE.Group(), N = 16, segs = [];
  for (let i = 0; i < N; i++) { const g = grp(G), lit = ball(g, i % 2 ? CA : CB, 0.16, 0, 0, 0, 0.55, 1, 1.1); const legs = [-1, 1].map((s) => ({ s, ...cleg(g, s, 0.16, 0.24) })); segs.push({ g, lit, legs }); }
  const head = chead(G, 0.24);
  const slats = [0, 1, 2, 3, 4].map(() => bx(G, '#2f6d74', 0.22, 0.02, 0.95, 0, -0.02, 0));
  const hb = sg(G, -0.72, 1.03, 0.2), zig = boltSign(hb, '#ffe14a', 1.05);
  const hit = sg(G, -0.7, 0.52, 0.4), fl = rays(hit, '#ffffff', 7, 0.34, 0.18, 0.065);
  const br = sg(G, -0.08, 0.52, 0.35), snap = rays(br, '#aef2ff', 6, 0.24, 0.14, 0.06), join = rays(sg(G, -0.08, 0.52, 0.35), '#6fdc6a', 6, 0.24, 0.14, 0.06);
  return { G, tick(u) { const off = S(0.26, 0.31, u) * (1 - S(0.8, 0.86, u)), apart = S(0.38, 0.5, u) * (1 - S(0.7, 0.82, u)), shake = bump(u, 0.25, 0.36) * sin(u * TAU * 34) * 0.03;
    slats.forEach((b, i) => { b.position.x = -1.2 + ((i * 0.52 - u * 2.6 * 2) % 2.6 + 2.6) % 2.6; });
    segs.forEach((q, i) => { const rear = i >= 8, dead = rear ? off : 0, ph = u * TAU * 7 - i * 0.8;
      q.g.position.set(0.98 - (i + 1) * 0.135 + (rear ? -0.27 * apart + shake : 0.27 * apart), 0.26 - 0.11 * dead, 0.1 * sin(u * TAU * 3 - i * 0.45) * (1 - dead));
      q.lit.material = m(dead > 0.5 ? (i % 2 ? '#5d6275' : '#8b90a6') : i % 2 ? CA : CB);
      q.legs.forEach((l) => { l.g.rotation.y = 0.55 * sin(ph + (l.s > 0 ? PI : 0)) * (1 - dead); l.g.rotation.x = -l.s * (max(0, cos(ph + (l.s > 0 ? PI : 0))) * 0.35 * (1 - dead) + 1.7 * dead);
        const c = m(dead > 0.5 ? '#6a6f84' : CL); l.a.material = l.b.material = c; }); });
    const look = env(u, 0.5, 0.55, 0.64, 0.69);
    head.H.position.set(1.08 + 0.27 * apart, 0.33 + 0.02 * sin(u * TAU * 7) + 0.06 * look, 0.1 * sin(u * TAU * 3 + 0.4)); head.H.rotation.y = -look * 2.1; head.f.forEach((f, i) => { f.rotation.z = 0.25 * sin(u * TAU * 4 + i * 2); });
    show(zig, pop(0.2, 0.34, u, 0.035)); fl(span(u, 0.25, 0.4)); snap(span(u, 0.38, 0.5)); join(span(u, 0.8, 0.92));
  } };
}
sketch('centipede-bus-fabric--sign', centiSign, 1.5, 0.55, 0, 8);

const geckoSign = (() => {
const lerp = (a, b, k) => a + (b - a) * k, pop = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return k <= 0 ? 0 : 1 - Math.exp(-6 * k) * cos(k * 9) * (1 - k); }, bump = (a, b, u) => sin(Math.PI * S(a, b, u)), blink = (u, ...at) => { let k = 1; for (const t of at) k = min(k, max(0.08, Math.min(1, Math.abs(u - t) / 0.014))); return k; };
const unused = (p, x, y, z) => { const g = grp(p, x, y, z); rod(g, '#ffd23e', [0, 0.14, 0], [0, 0.5, 0], 0.045, 0.085); ball(g, '#ffd23e', 0.065, 0, 0, 0); g.userData.detached = true; return (k) => g.scale.setScalar(max(1e-3, k)); };
function gecko(kind) {
  const G = new THREE.Group(), a = '#3cc3cf', b = '#22808f', p = '#e04fa8', q = '#f6a6d6', card = kind === 'card';
  const wall = bx(G, '#262b3c', 3.3, 2.1, 0.08, 0, 0, -0.1); for (const [x, y, w, h] of [[-0.9, 0.72, 1.5, 0.05], [0.9, -0.75, 1.5, 0.05], [1.35, 0.2, 0.05, 1.5], [-1.4, -0.3, 0.05, 1.2]]) bx(G, '#4a4f78', w, h, 0.03, x, y, -0.05);
  const Y = 0.14, B = grp(G, 0.15, Y, 0.12); ball(B, a, 0.24, 0, 0, 0, 1.9, 0.95, 0.6); ball(B, a, 0.2, 0.4, 0, 0, 1.2, 0.9, 0.65); for (const [x, y] of [[-0.25, 0.08], [0, -0.07], [0.22, 0.09], [-0.1, 0.12]]) ball(B, p, 0.055, x, y, 0.125, 1, 1, 0.5);
  const H = grp(B, 0.68, 0, 0.02); ball(H, a, 0.2, 0, 0, 0, 1.35, 1, 0.65); ball(H, a, 0.12, 0.2, 0, 0, 1.2, 1, 0.7); for (const s of [-1, 1]) { ball(H, '#ffe07a', 0.085, 0.04, s * 0.14, 0.08); ball(H, INK, 0.045, 0.06, s * 0.15, 0.15, 0.6, 1.4, 1); }
  const legs = [[0.34, 1], [0.34, -1], [-0.3, 1], [-0.3, -1]].map(([x, s], i) => { const g = grp(B, x, s * 0.14, -0.02), f = x > 0 ? 1 : -1; rod(g, a, [0, 0, 0], [0.1 * f, s * 0.26, 0.02], 0.07); rod(g, b, [0.1 * f, s * 0.26, 0.02], [0.24 * f, s * 0.42, -0.02], 0.06, 0.045); for (let k = -1.5; k <= 1.5; k++) { const an = s * (0.9 + k * 0.5) * 1, ex = 0.24 * f + cos(an) * 0.17 * f, ey = s * 0.42 + sin(an) * 0.17; rod(g, b, [0.24 * f, s * 0.42, -0.02], [ex, ey, -0.02], 0.025); ball(g, q, 0.05, ex, ey, -0.02, 1, 1, 0.5); } return { g, s, ph: (i === 0 || i === 3) ? 0 : Math.PI }; });
  // the tail is a chain: each bead sits a fixed way from the last, so it bends and never comes apart
  const mk = (par) => { const T = grp(par), seg = []; if (card) { ball(T, a, 0.13, 0, 0, 0, 1.15, 1, 0.8); const c = grp(T, -0.06, 0, 0); bx(c, '#2f7d5a', 0.62, 0.42, 0.07, -0.42, 0, 0); bx(c, '#1c2030', 0.2, 0.2, 0.05, -0.36, 0.03, 0.05); for (let i = 0; i < 5; i++) bx(c, '#f0c75a', 0.13, 0.05, 0.09, -0.06, -0.16 + i * 0.08, 0); bx(c, '#c9cfd8', 0.05, 0.5, 0.1, -0.74, 0, 0); } else for (let i = 0; i < 9; i++) seg.push(ball(T, i % 2 ? p : a, 0.14 - i * 0.0105, 0, 0, 0, 1.15, 1, 0.8));
    const plug = grp(T, 0.14, 0, 0.1); bx(plug, '#e8ecf5', 0.2, 0.25, 0.12, 0, 0, 0); for (const y of [-0.055, 0.055]) bx(plug, INK, 0.075, 0.05, 0.02, 0.025, y, 0.065);
    return { T, plug, bend(amp, ph) { if (card) { T.rotation.z = amp * 0.12 * sin(ph); return; } let x = 0, y = 0, an = 0; seg.forEach((q, i) => { q.position.set(x, y, 0); an = amp * (0.25 + i * 0.12) * sin(ph - i * 0.55); x -= 0.1 * cos(an); y -= 0.1 * sin(an); }); } }; };
  const old = mk(G), stub = mk(B);
  // the socket in its rump, seen once the tail is out
  const sock = grp(B, -0.4, 0, 0.14); bx(sock, '#e8ecf5', 0.13, 0.27, 0.05, 0, 0, 0); bx(sock, INK, 0.07, 0.19, 0.03, 0, 0, 0.022);
  const out = face(G, 0, 0, 0, 1), inn = face(G, 0, 0, 0, 1), pull = rays(out, '#ffe14a', 8, 0.3, 0.17, 0.06), click = rays(inn, '#6fdc6a', 8, 0.34, 0.18, 0.065), eyesG = H.children.filter((o) => ['ffe07a', '0b0c12'].includes(o.material?.color.getHexString())); old.T.userData.detached = true;
  // the card-edge gecko's cause: a grabber that reaches up out of the duct, takes the card and pulls it out
  const arm = grp(G); if (card) { arm.userData.detached = true; const grey = '#c9cfd8', red = '#e0604f'; const post = bx(arm, grey, 0.12, 1, 0.08, 0, 0, 0); arm.userData.post = post; bx(arm, red, 0.44, 0.12, 0.3, 0, -0.3, 0); for (const x of [-0.17, 0.17]) { bx(arm, red, 0.09, 0.52, 0.06, x, -0.05, 0.11); bx(arm, red, 0.16, 0.09, 0.06, x * 0.72, 0.23, 0.11); } bx(arm, red, 0.2, 0.3, 0.06, 0, -0.1, -0.09); }
  return { G, tick(u) { // it looks about; a fright: the tail comes off and the gecko bolts; the tail drops away; a new one grows; it creeps back
    const X0 = -0.12, bolt = pop(0.27, 0.37, u), back = S(0.9, 0.995, u), x = X0 + 0.66 * bolt * (1 - back), v = S(0.26, 0.29, u) * (1 - S(0.34, 0.4, u)) + S(0.9, 0.93, u) * (1 - S(0.96, 0.995, u)), ph = x * 26, sway = u * TAU * 3, off = u >= 0.27, strain = bump(0.57, 0.68, u);
    B.position.set(x, Y, 0.12); B.rotation.z = 0.05 * sin(ph / 2) * v + 0.02 * strain * sin(u * TAU * 30); B.scale.set(1 + 0.08 * v - 0.1 * strain, 1 + 0.12 * strain, 1); H.rotation.z = 0.35 * bump(0.03, 0.13, u) - 0.3 * bump(0.13, 0.24, u) + 0.4 * bump(0.68, 0.8, u); 
    legs.forEach((l) => { l.g.rotation.z = 0.3 * sin(ph + l.ph); }); for (const e of eyesG) e.scale.y = (e.material.color.getHexString() === 'ffe07a' ? 1 : 1.4) * blink(u, 0.16, 0.8) * (1 + 0.25 * bump(0.23, 0.4, u));
    const root = -0.44, at = X0 + root - 0.1 * S(0.27, 0.31, u), down = min(1, max(0, (u - 0.44) / 0.14)) ** 2, wild = S(0.27, 0.31, u) * (1 - S(0.42, 0.52, u));
    old.T.visible = u < 0.585; old.T.scale.setScalar(max(0.001, 1 - S(0.5, 0.584, u))); arm.visible = u > 0.1 && u < 0.6; old.T.position.set((u < 0.27 ? x + root : at), Y - 1.14 * down, 0.12); old.bend(0.42 * (1 - 0.8 * S(0.44, 0.54, u)) + 0.75 * wild, sway + 55 * max(0, min(u, 0.58) - 0.27)); if (!card) old.T.rotation.z = 0.08 * down;
    if (card) arm.position.set(X0 + root - 0.52 - 0.1 * S(0.27, 0.31, u), lerp(-1.0, Y - 0.02, S(0.12, 0.25, u)) - 1.12 * down, 0.12);
    if (card) { const len = max(0.02, arm.position.y + 0.8), post = arm.userData.post; post.scale.y = len; post.position.y = -0.3 - len / 2; }
    // the new tail comes in from the left and is pushed home
    const slide = S(0.6, 0.76, u) * 0.72 + S(0.78, 0.82, u) * 0.28; stub.T.visible = u >= 0.6; stub.T.position.set(root - (1 - slide) * 0.75, 0, 0); stub.T.scale.setScalar(max(1e-3, S(0.6, 0.66, u))); stub.bend(0.42, sway);
    sock.visible = off && u < 0.81; old.plug.visible = u >= 0.27; stub.plug.visible = u < 0.81;
    out.position.set(X0 + root + 0.12, Y, 0.45); pull((u - 0.27) / 0.13); inn.position.set(B.position.x + root + 0.06, Y, 0.45); click((u - 0.815) / 0.11);
  } };
}
return () => gecko();
})();
sketch('gecko--sign', geckoSign, 1.54, 0, 1, 7);

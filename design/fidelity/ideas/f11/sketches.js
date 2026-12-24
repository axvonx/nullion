// Set f11: four from the transistor layer, each cut down to one beat that comes round every two to four seconds.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, bolt, outline, show, burst } from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const free = (o) => { o.userData.detached = true; return o; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
const own = (o) => { o.material = o.material.clone(); return o.material.color; };
const C = (h) => new THREE.Color(h);
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; }; // local +x runs across the picture, +z faces the eye

// ---- struck again and again, and it creeps on: the shock runs down its iron into the ground
const ironSnail = (() => {
const frac = (v) => v - floor(v), clamp = (v, a = 0, b = 1) => min(b, max(a, v)), loose = (o) => { o.userData.detached = true; return o; };
function eye(p, r, x, y, z, dir = [0.6, 0, 0.8]) { const g = grp(p, x, y, z), d = new THREE.Vector3(...dir).normalize(); ball(g, '#ffffff', r, 0, 0, 0); ball(g, INK, r * 0.55, d.x * r * 0.62, d.y * r * 0.62, d.z * r * 0.62); ball(g, '#ffffff', r * 0.16, d.x * r * 1.12 - 0.01, d.y * r * 1.12 + r * 0.22, d.z * r * 1.12); return g; }
function ironSnail() {
  const G = new THREE.Group(), N = grp(G);
  const FLESH = '#f0c8a0', SHELL = '#6c78a8', STRIPE = '#e8932f';
  const foot = grp(N); ball(foot, FLESH, 0.2, 0.0, 0.17, 0, 3.25, 0.85, 1.45);
  // the shell: a big whorl and a small one, with a spiral stripe on each side
  const home = grp(N), C = [-0.1, 0.62, 0], A = [0.45, 0.42, 0.33];
  ball(home, SHELL, 1, C[0], C[1], C[2], ...A);
  ball(home, SHELL, 0.21, -0.45, 0.72, 0, 1.1, 1, 0.9);
  ball(home, STRIPE, 0.075, -0.66, 0.78, 0);
  [1, -1].forEach((s) => { const pts = []; for (let i = 0; i <= 44; i++) { const t = i / 44, a = -0.5 + t * TAU * 1.85, rr = 0.87 * (1 - 0.82 * t); const px = cos(a) * rr, py = sin(a) * rr; pts.push([C[0] + px * A[0] - 0.02, C[1] + py * A[1], s * (A[2] * Math.sqrt(max(0, 1 - px * px - py * py)) + 0.004)]); } tube(home, STRIPE, pts, 0.026); });
  // head with two eyes on stalks and two short feelers
  const neck = link(N, FLESH, 0.19, 0.15), head = grp(N, 0.66, 0.42, 0); ball(head, FLESH, 0.21, 0.04, 0, 0, 1.15, 1, 1); ball(foot, FLESH, 0.13, -0.74, 0.1, 0, 1.9, 0.7, 0.9);
  const stalks = [1, -1].map((s) => ({ s, rod: link(head, FLESH, 0.042, 0.034), eye: eye(head, 0.11, 0, 0, 0, [0.6, 0, 0.8]), feel: link(head, FLESH, 0.028, 0.02) }));
  // iron armour: one smooth skirt round the sides and tail
  const IRON = '#4d566e', EDGE = '#aab4ca';
  // points at equal steps round the foot's outline, leaving the front open for the head
  const ring = (() => { const pts = [], n = 400, T0 = 0.55, T1 = TAU - 0.55; let len = 0, px, pz; for (let i = 0; i <= n; i++) { const t = L(T0, T1, i / n), x = 0.65 * cos(t), z = 0.29 * sin(t); if (i) len += Math.hypot(x - px, z - pz); px = x; pz = z; pts.push([len, x, z]); } return { len, at: (d) => { const q = pts.find((e) => e[0] >= d) ?? pts[n]; const nx = q[1] / (0.65 * 0.65), nz = q[2] / (0.29 * 0.29), k = Math.hypot(nx, nz); return [q[1], q[2], nx / k, nz / k]; } }; })();
  let skirt;
  { const N0 = 48, pos = [], idx = [], rows = [[0.5, 0.36, 0], [0.9, 0.35, 0], [1, 0.29, 0.03], [1, 0.17, 0.065], [1, 0.03, 0.085]];
    for (let i = 0; i <= N0; i++) { const [x, z, nx, nz] = ring.at(ring.len * i / N0); rows.forEach(([k, y, o]) => pos.push(x * k + nx * o, y, z * k + nz * o)); }
    for (let i = 0; i < N0; i++) for (let j = 0; j < 4; j++) { const q = i * 5 + j; idx.push(q, q + 5, q + 1, q + 1, q + 5, q + 6); }
    const hem = new THREE.BufferGeometry(); hem.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hem.setIndex(idx); hem.computeVertexNormals(); skirt = add(N, hem, IRON); }
  tube(N, EDGE, Array.from({ length: 25 }, (_, i) => { const [x, z, nx, nz] = ring.at(ring.len * i / 24); return [x + nx * 0.085, 0.045, z + nz * 0.085]; }), 0.024);
  tube(head, '#8a4a38', [[0.23, -0.05, 0.02], [0.215, -0.1, 0.08], [0.17, -0.09, 0.14]], 0.017);
  // the piece of earth it sits on, and the storm cloud the bolt comes from
  const slab = add(G, new THREE.CylinderGeometry(1, 0.94, 0.42, 32), '#7a5238', 0.02, -0.22, 0); slab.scale.set(1.08, 1, 0.68); const turf = add(G, new THREE.CylinderGeometry(1, 1, 0.07, 32), '#5f9a56', 0.02, -0.035, 0); turf.scale.set(1.09, 1, 0.69);
  const cloud = loose(grp(G, -0.1, 1.78, 0)); [[0, 0.04, 0.24], [-0.27, -0.03, 0.18], [0.27, -0.02, 0.19], [0.12, 0.12, 0.17]].forEach(([x, y, r]) => ball(cloud, '#8d97b8', r, x, y, 0, 1.15, 0.85, 1));
  const ZAP = '#ffe14a', zap = bolt(face(G, -0.1, 0, 0.12), ZAP, 0.72);
  // where the shock ends up: three jagged streaks down through the earth
  const gnd = face(G, 0.38, -0.02, 0.68), streaks = [-0.42, 0, 0.42].map((x, i) => { const g = grp(gnd, x, 0, 0); outline(g, ZAP, [[-0.05, 0], [0.05, 0], [0.0, -0.09], [0.08, -0.09], [-0.02, -0.27], [0.0, -0.14], [-0.08, -0.14]].map(([a, b]) => [(i === 0 ? -a : a) * 1.3, b * 1.2]), 1); return g; });
  const tone = (o) => { o.material = o.material.clone(); return { c: o.material.color, b: o.material.color.clone() }; }, GOLD = new THREE.Color('#fff08a');
  const shellTone = tone(home.children[0]), ironTone = tone(skirt);
  const whorlTone = tone(home.children[1]), HIT = 0.2;
  return { G, tick(u) {
    const p = frac(u * 2), step = u * TAU * 4, squash = bump(p, HIT, HIT + 0.16);
    foot.scale.set(1 + 0.03 * sin(step), 1 - 0.05 * sin(step), 1);
    home.position.set(0.014 * sin(step), 0.014 * sin(step - 1) - 0.05 * squash, 0); home.rotation.z = 0.025 * sin(step - 1.6);
    // the soft part is never touched: it only glances up, and goes on smiling
    head.position.set(0.68 + 0.02 * sin(step - 0.6), 0.42 + 0.012 * sin(step), 0); place(neck, [0.42, 0.2, 0], head.position.toArray());
    stalks.forEach((g) => {
      const sway = sin(u * TAU * 2 + g.s), e = [0.15 + 0.03 * sway - 0.05 * squash, 0.4, g.s * 0.17];
      place(g.rod, [0.08, 0.1, g.s * 0.1], e); g.eye.position.set(...e); g.eye.scale.y = blink(u, 4, 0.02, 0.46);
      place(g.feel, [0.2, -0.04, g.s * 0.08], [0.29, -0.14 + 0.02 * sway, g.s * 0.14]);
    });
    // out of the cloud, onto the shell, down the iron, into the earth
    const dark = env(p, 0, HIT - 0.06, HIT + 0.02, HIT + 0.2), down = S(HIT - 0.08, HIT, p), k = 1 - S(HIT + 0.16, HIT + 0.22, p);
    cloud.scale.set(1 + 0.08 * dark, 1 + 0.08 * dark, 1); cloud.position.x = -0.1 + 0.03 * sin(u * TAU);
    zap.visible = down > 0.03 && k > 0.03; zap.scale.set(max(0.001, k * (1 + 0.15 * sin(p * TAU * 14))), max(0.001, down), 1); zap.parent.position.y = 1.71 - 0.34 * down;
    const lit = (t, a, b) => t.c.copy(t.b).lerp(GOLD, env(p, a, a + 0.09, b, b + 0.16));
    lit(shellTone, HIT - 0.03, HIT + 0.14); lit(whorlTone, HIT - 0.03, HIT + 0.14); lit(ironTone, HIT + 0.05, HIT + 0.26);
    streaks.forEach((g, i) => { const a = HIT + 0.17 + 0.02 * i, q = S(a, a + 0.08, p) * (1 - S(0.82, 0.94, p)); g.visible = q > 0.03; g.scale.set(S(0, 0.3, q) || 0.001, max(0.001, q), 1); });
  } };
}
return ironSnail; })();
sketch('iron-snail-cmos--quick', ironSnail, 1.42, 0.72, 0, 4);

// ---- the lamp goes out and the cheeks stay lit
function hamster() {
  const { G, R } = stage(0.45), HAM = '#e8923c', CREAM = '#f8e6c4';
  const g = grp(R, -0.3, 0, 0), B = grp(g); g.rotation.y = -0.95;
  ball(B, HAM, 0.56, -0.12, 0.58, 0, 1.1, 1, 1); ball(B, CREAM, 0.44, 0.04, 0.46, 0.1, 1.05, 0.9, 1); ball(B, CREAM, 0.12, -0.72, 0.5, 0);
  for (const s of [-1, 1]) ball(B, '#f4a8b6', 0.14, 0.12, 0.08, s * 0.3, 1.5, 0.6, 1);
  const H = grp(B, 0.25, 1.02, 0); ball(H, HAM, 0.43, 0, 0, 0); ball(H, CREAM, 0.17, 0.32, -0.12, 0, 0.9, 0.8, 1.2); ball(H, '#ef7f9a', 0.08, 0.47, -0.07, 0);
  for (const s of [-1, 1]) { ball(H, HAM, 0.17, -0.08, 0.36, s * 0.26, 0.6, 1, 1); ball(H, '#ef9fb0', 0.1, 0.0, 0.36, s * 0.27, 0.5, 1, 1); }
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.32, 0.12, s * 0.23); const o = grp(e); ball(o, INK, 0.11, 0, 0, 0); ball(o, '#ffffff', 0.04, 0.08, 0.05, s * 0.035); const lid = bx(e, INK, 0.08, 0.035, 0.22, 0.06, 0, 0); return { o, lid }; });
  // cheeks full of glowing charge: they keep their own light
  const lit = (o) => { o.material = o.material.clone(); o.material.color.set('#35c8f0'); o.material.emissive.set('#1c8fc0'); o.userData.lit = true; return o; };
  const cheeks = [-1, 1].map((s) => { const c = grp(H, 0.22, -0.2, s * 0.29), parts = [[0, 0, 0, 0.3]].map(([x, y, z, r]) => lit(ball(c, '#35c8f0', r, x, y, z))); return { c, s, parts }; });
  const paws = [-1, 1].map((s) => { const arm = link(B, HAM, 0.09), paw = ball(B, '#f4a8b6', 0.11, 0, 0, 0); return { s, arm, paw }; });
  // the power: one lamp. When it goes out, everything goes dark but what is in the cheeks
  const LX = 1.12, LZ = -0.75; rod(R, '#7a6a9a', [LX, 0, LZ], [LX, 0.08, LZ], 0.28, 0.24); rod(R, '#7a6a9a', [LX, 0.05, LZ], [LX, 1.72, LZ], 0.05); add(R, new THREE.CylinderGeometry(0.17, 0.38, 0.36, 16, 1, true), '#c86a3a', LX, 1.86, LZ);
  const bulb = ball(R, '#fff27a', 0.24, LX, 1.68, LZ), light = (bulb.material = new THREE.MeshBasicMaterial({ color: '#fff27a' })).color;
  const mats = new Map(); G.traverse((o) => { if (o.isMesh && o.material.isMeshToonMaterial && !o.userData.lit) { if (!mats.has(o.material)) { const k = o.material.clone(); mats.set(o.material, { k, b: k.color.clone() }); } o.material = mats.get(o.material).k; } }); const NIGHT = C('#1a1b30');
  const GLOW = C('#1c8fc0'), BRIGHT = C('#3fc4f0');
  return { G, tick(u) {
    const dark = S(0.25, 0.31, u) - S(0.88, 0.94, u), sleep = S(0.33, 0.44, u) * (1 - S(0.91, 0.96, u)), breathe = sin(u * TAU * 3) * sleep, chew = 1 - max(dark, S(0.2, 0.26, u)), start = bump(u, 0.27, 0.35) + 0.7 * bump(u, 0.9, 0.99);
    B.scale.set(1 + 0.08 * sleep, 1 - 0.1 * sleep + 0.03 * breathe + 0.04 * start, 1 + 0.05 * sleep);
    H.position.set(0.25 + 0.03 * sleep, 1.02 - 0.17 * sleep, 0); H.rotation.z = -0.16 * sleep; H.rotation.y = 0.12 * sin(u * TAU) * (1 - sleep);
    cheeks.forEach((q) => { const k = 1 + 0.05 * sin(u * TAU * 10 + q.s) * chew + 0.05 * breathe; q.c.scale.setScalar(k); q.parts.forEach((o) => o.material.emissive.copy(GLOW).lerp(BRIGHT, dark)); });
    eyes.forEach((e) => { const shut = max(sleep, 1 - blink(u, 3.6, 0.12)); e.o.scale.setScalar(1 + 0.2 * start); e.o.scale.y *= 1 - 0.9 * shut; size(e.lid, S(0.4, 1, shut)); });
    paws.forEach((p) => { const to = [0.5, 0.42 + 0.02 * breathe, p.s * 0.17]; p.paw.position.set(...to); place(p.arm, [0.22, 0.6, p.s * 0.28], to); });
    light.copy(C('#fff27a')).lerp(C('#33304a'), dark); mats.forEach((q) => q.k.color.copy(q.b).lerp(NIGHT, 0.75 * dark));
  } };
}
sketch('hamster-cmos--quick', hamster, 1.38, 1.0, 0, 3.6);

/** two-ball eye; look(a, b) moves the pupil */
const eyeOn = (p, x, y, z, r) => { const e = grp(p, x, y, z); ball(e, '#ffffff', r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.66); return { e, look: (a, b) => q.position.set(a * r * 0.5, b * r * 0.5, r * 0.68) }; };

// ---- a tower block with power for three windows: whenever another lights, one must go dark
function tower() {
  const { G, R } = stage(), WALL = C('#8fa3c8'), WARM = C('#d58f9a'), DARK = C('#1d2340'), LIT = C('#ffe45c'), TRIM = '#d8deee', RED = '#ff4b3e';
  const legs = [-1, 1].map((k) => { const g = grp(R, k * 0.27, 0, 0); bx(g, '#7c3f28', 0.34, 0.12, 0.4, 0.03 * k, 0.06, 0.04); return { k, a: link(R, '#b4603c', 0.12) }; });
  const B = grp(R), wall = own(bx(B, '#8fa3c8', 1.12, 1.84, 0.6, 0, 0.92, 0));
  bx(B, TRIM, 1.26, 0.11, 0.72, 0, 1.87, 0); bx(B, TRIM, 1.2, 0.08, 0.66, 0, 0.03, 0);
  bx(B, TRIM, 0.32, 0.31, 0.05, 0, 0.2, 0.3); bx(B, '#7c3f28', 0.24, 0.27, 0.05, 0, 0.19, 0.32); ball(B, '#ffd23e', 0.025, 0.07, 0.19, 0.355);
  const W = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = (c - 1) * 0.35, y = 1.22 - r * 0.33; bx(B, TRIM, 0.3, 0.28, 0.04, x, y, 0.3); W.push({ x: c - 1, y: 1 - r, c: own(bx(B, '#1d2340', 0.25, 0.23, 0.04, x, y, 0.315)) }); }
  const eyes = [-1, 1].map((k) => eyeOn(B, k * 0.2, 1.6, 0.3, 0.15)), brows = [-1, 1].map((k) => bx(B, INK, 0.22, 0.045, 0.05, k * 0.22, 1.78, 0.42));
  // a small thermometer: three windows already fill it to the red mark
  rod(B, TRIM, [0.34, 1.9, 0], [0.34, 2.36, 0], 0.08); ball(B, TRIM, 0.08, 0.34, 2.36, 0); ball(B, RED, 0.12, 0.34, 1.98, 0.02); const merc = bx(B, RED, 0.08, 1, 0.04, 0.34, 2.1, 0.075); bx(B, INK, 0.2, 0.03, 0.05, 0.34, 2.3, 0.07);
  // the order they light in: each new one puts out the one that has been lit the longest. The other three are never lit.
  const ORDER = [0, 5, 7, 2, 3, 8], N = ORDER.length;
  return { G, tick(u) {
    const q = u * N, n = min(N - 1, floor(q)), p = q - n, on = S(0.16, 0.24, p), off = S(0.42, 0.5, p), over = env(p, 0.18, 0.3, 0.42, 0.62), relief = bump(p, 0.44, 0.76);
    const at = (k) => ORDER[(k + N) % N], fresh = at(n), old = at(n - 3);
    W.forEach((w, i) => { const k = i === fresh ? on : i === old ? 1 - off : i === at(n - 1) || i === at(n - 2) ? 1 : 0; w.c.copy(DARK).lerp(LIT, k); });
    wall.copy(WALL).lerp(WARM, 0.45 * over);
    const y = 0.26 + 0.03 * over - 0.035 * relief; B.position.set(0, y, 0); B.rotation.z = 0.015 * sin(u * TAU * 2); B.scale.set(1 + 0.02 * relief, 1 - 0.025 * relief, 1);
    legs.forEach((l) => place(l.a, [l.k * 0.27, 0.09, 0], [l.k * 0.27, y + 0.04, 0]));
    const h = 0.24 + 0.09 * over; merc.scale.y = h; merc.position.y = 2.04 + h / 2;
    // it sees the new one light, then watches the old one go
    const a = W[at(n - 4)], b = W[fresh], c = W[old], s1 = S(0.14, 0.26, p), s2 = S(0.38, 0.5, p), mix = (f) => L(L(f(a), f(b), s1), f(c), s2);
    eyes.forEach((e) => { e.e.scale.set(1 + 0.12 * over, (1 + 0.12 * over) * blink(u, 6.6, 0.15, 0.65), 1); e.look(0.9 * mix((w) => w.x), -0.75 + 0.2 * mix((w) => w.y)); });
    brows.forEach((o, i) => { o.rotation.z = (i ? -1 : 1) * (0.1 + 0.3 * over); o.position.y = 1.78 + 0.03 * over; });
  } };
}
sketch('cm-darkblock-cmos--quick', tower, 1.45, 1.25, 0, 6.6);

// ---- a tap turned off as hard as it can, and still it drips
function tap() {
  const { G, R } = stage(), MET = '#d9913f', MET2 = '#96562a', ZAP = '#ffe14a', MITT = '#fff0d0';
  rod(R, MET2, [0, 0, 0], [0, 0.13, 0], 0.5, 0.44);
  const B = grp(R, 0, 0.1, 0); rod(B, MET, [0, 0, 0], [0, 1.18, 0], 0.36); ball(B, MET, 0.36, 0, 1.18, 0, 1, 0.7, 1); torus(B, MET2, 0.36, 0.05, 0, 0.16, 0).rotation.x = PI / 2;
  // the spout: out and down
  tube(B, MET, [[0.2, 0.84, 0.05], [0.55, 0.92, 0.05], [0.82, 0.87, 0.05], [0.92, 0.66, 0.05]], 0.15); rod(B, MET2, [0.92, 0.58, 0.05], [0.92, 0.7, 0.05], 0.2);
  const eyes = [-1, 1].map((k) => eyeOn(B, 0.02 + k * 0.155, 1.13, 0.33, 0.14)), brows = [-1, 1].map((k) => bx(B, INK, 0.2, 0.045, 0.05, 0.02 + k * 0.16, 1.31, 0.4));
  // the handle on top, held by both hands
  const T = grp(B, 0, 1.62, 0); rod(T, MET2, [0, -0.32, 0], [0, 0, 0], 0.09); ball(T, '#4d7fd0', 0.15, 0, 0.03, 0, 1, 0.7, 1);
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; rod(T, '#4d7fd0', [0, 0, 0], [0.42 * cos(a), 0, 0.42 * sin(a)], 0.065); ball(T, '#4d7fd0', 0.1, 0.44 * cos(a), 0, 0.44 * sin(a)); }
  const arms = [-1, 1].map((k) => ({ k, a: link(B, MET2, 0.06), b: link(B, MET2, 0.06), el: ball(B, MET2, 0.07, 0, 0, 0), sh: ball(B, MET2, 0.09, k * 0.35, 0.9, -0.06), fist: ball(B, MITT, 0.14, 0, 0, 0) }));
  const drip = bolt(face(R, 0.92, 0, 0.1), ZAP, 1), spark = face(R, 0.92, 0.08, 0.1), fx = burst(spark, 5, (g) => ball(g, ZAP, 0.055, 0, 0, 0), 0.42, 0, 0.25, PI - 0.25);
  return { G, tick(u) {
    // turned hard shut in two heaves; the grip slips back while nobody minds
    const turn = 0.5 * kf(u, [[0, 0], [0.1, 0.75], [0.16, 0.6], [0.28, 1], [0.72, 1], [0.94, 0], [1, 0]]), push = env(u, 0, 0.08, 0.3, 0.38), a = -0.25 + turn, strain = push * sin(u * TAU * 26);
    T.rotation.y = -a; T.position.y = 1.62 - 0.03 * push; B.scale.set(1 + 0.03 * push, 1 - 0.03 * push + 0.008 * sin(u * TAU * 2), 1 + 0.03 * push); B.position.x = 0.008 * strain;
    arms.forEach((m) => { const h = [m.k * 0.44 * cos(a), T.position.y + 0.06, m.k * 0.44 * sin(a)], el = [m.k * 0.74, 1.18 - 0.03 * push, 0.02 + 0.2 * m.k * sin(a)]; m.el.position.set(...el); m.fist.position.set(...h); place(m.a, [m.k * 0.35, 0.9, -0.06], el); place(m.b, el, h); });
    // the bolt swells at the mouth of the shut tap, lets go and is lost on the floor
    const d = frac(u + 0.32), grow = S(0, 0.62, d), fall = max(0, min(1, (d - 0.76) / 0.18)); show(drip, d < 0.94 ? 0.48 * grow : 0); drip.parent.position.y = L(0.7 - 0.28 * grow, 0.2, fall * fall); fx((u - 0.61) / 0.24);
    const see = env(u, 0.42, 0.48, 0.78, 0.9), low = S(0.46, 0.62, u);
    eyes.forEach((e) => { const s = (1 - 0.6 * push) * blink(u, 2.6, 0.93); e.e.scale.set(1 + 0.12 * see, (1 + 0.12 * see) * s, 1); e.look(see, -0.4 * see - 0.6 * see * low); });
    brows.forEach((b, i) => { const k = i ? 1 : -1; b.rotation.z = k * 0.4 * push - k * 0.3 * see; b.position.y = 1.31 - 0.05 * push + 0.03 * see; });
  } };
}
sketch('cm-leak-cmos--quick', tap, 1.3, 1.0, 0, 2.6);

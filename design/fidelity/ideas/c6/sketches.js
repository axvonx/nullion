// Set c6: simple, quiet creatures for ring -2, SMRAM and ring -3. In a stage, x is screen right and z is toward the eye.
import { THREE, TAU, sin, cos, max, min, floor, S, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const wave = (u, n, ph = 0) => sin(TAU * (n * u + ph));
/** eased keys [[u, value], ...] */
const kf = (u, k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, secs, ...at) => 1 - 0.9 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.11));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** a bendy limb: rods with ball joints, moved every picture */
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
const own = (o) => { o.material = o.material.clone(); return o; };
const CA = new THREE.Color(), CB = new THREE.Color();
const tint = (o, a, b, k) => o.material.color.copy(CA.set(a)).lerp(CB.set(b), k);
const disc = (p, c, r, t, x, y, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 24), c, x, y, z); o.rotation.x = PI / 2; return o; };
const cone = (p, c, r0, r1, h, x, y, z, n = 18) => add(p, new THREE.CylinderGeometry(r1, r0, h, n), c, x, y, z);
const torus = (p, c, R, r, x, y, z, arc = TAU) => add(p, new THREE.TorusGeometry(R, r, 8, 28, arc), c, x, y, z);
const shrink = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
/** a round eye looking along +z, with a pupil that can look about */
function eye(p, x, y, z, r, white = PALE) { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.62); e.userData.look = (dx, dy) => q.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.62); return e; }

// ================= ring -2
function padlock() {
  const { G, R } = stage(0.38); const BRASS = '#ffbe2e', DK = '#a9761a', STEEL = '#dfe4ee', KEY = '#7ff0ff';
  const C = grp(R);
  const feet = [-1, 1].map((k) => ({ k, r: link(C, DK, 0.085), f: ball(C, DK, 0.17, 0, 0, 0, 1.3, 0.6, 1.3) }));
  const B = grp(C, 0, 0.26, 0);
  bx(B, BRASS, 0.82, 0.9, 0.42, 0, 0.45, 0); for (const x of [-0.4, 0.4]) add(B, new THREE.CylinderGeometry(0.21, 0.21, 0.9, 16), BRASS, x, 0.45, 0);
  bx(B, DK, 0.86, 0.09, 0.46, 0, 0.9, 0);
  const sh = grp(B, 0, 1.2, 0); torus(sh, STEEL, 0.34, 0.1, 0, 0, 0, PI); rod(sh, STEEL, [0.34, -0.55, 0], [0.34, 0, 0], 0.1); rod(sh, STEEL, [-0.34, -0.3, 0], [-0.34, 0, 0], 0.1);
  const eyes = [-1, 1].map((k) => eye(B, k * 0.23, 0.63, 0.22, 0.14));
  const mouth = grp(B, 0, 0.27, 0.22); disc(mouth, INK, 0.11, 0.03, 0, 0, 0); const slot = bx(mouth, INK, 0.09, 0.17, 0.03, 0, -0.11, 0);
  const key = grp(R); key.userData.detached = true; torus(key, KEY, 0.13, 0.05, -0.22, 0, 0); rod(key, KEY, [-0.1, 0, 0], [0.3, 0, 0], 0.045); for (const x of [0.17, 0.28]) bx(key, KEY, 0.07, 0.15, 0.06, x, -0.08, 0);
  return { G, tick(u) {
    const x = kf(u, [[0, -0.55], [0.03, -0.55], [0.22, 0.02], [0.72, 0.02], [0.8, -0.04], [0.97, -0.55]]);
    const walk = env(u, 0.02, 0.06, 0.18, 0.23) + env(u, 0.8, 0.84, 0.94, 0.98), ph = x * 11;
    const bend = env(u, 0.22, 0.27, 0.32, 0.37), gape = max(env(u, 0.24, 0.28, 0.33, 0.37), env(u, 0.7, 0.73, 0.77, 0.81));
    const click = S(0.44, 0.47, u) * (1 - S(0.7, 0.74, u)), squash = bump(u, 0.455, 0.53), content = env(u, 0.47, 0.54, 0.66, 0.7), hic = bump(u, 0.7, 0.78);
    C.position.x = x;
    B.position.set(0, 0.26 + 0.07 * walk * Math.abs(sin(ph)) - 0.09 * squash + 0.2 * hic + 0.012 * wave(u, 6), 0);
    B.rotation.z = 0.13 * walk * sin(ph) - 0.3 * bend + 0.09 * content * wave(u, 9);
    B.scale.set(1 + 0.11 * squash, 1 - 0.12 * squash, 1);
    sh.position.y = 1.2 + 0.24 * (1 - click) + 0.02 * walk * sin(ph * 2) + 0.05 * bump(u, 0.53, 0.58);
    feet.forEach(({ k, r, f }) => { const lift = 0.15 * walk * max(0, k * sin(ph)), fx = k * 0.3 + 0.07 * walk * k * cos(ph); place(r, [k * 0.27, B.position.y + 0.06, 0], [fx, 0.11 + lift, 0.06]); f.position.set(fx, 0.11 + lift, 0.08); });
    mouth.scale.setScalar(1 + 0.9 * gape); slot.scale.y = 1 - 0.5 * gape;
    // the key: lies ahead, hops into the keyhole, comes out again with a hiccup
    const ground = [0.98, 0.13, 0.3], mx = x + 0.3 * bend * 0.27, mouthAt = [mx, B.position.y + 0.3, 0.34];
    const inK = S(0.28, 0.35, u), outK = S(0.73, 0.84, u);
    let k = u < 0.55 ? L3(ground, mouthAt, inK) : L3(mouthAt, ground, outK);
    k[1] += 0.5 * sin(PI * (u < 0.55 ? inK : outK));
    key.position.set(...k); key.rotation.z = u < 0.55 ? -0.5 * sin(PI * inK) : TAU * outK; key.rotation.y = -0.9 * (u < 0.55 ? inK : 1 - outK);
    shrink(key, u < 0.55 ? 1 - S(0.32, 0.355, u) : S(0.725, 0.76, u));
    eyes.forEach((e) => { e.scale.y = blink(u, 7, 0.08, 0.92) * (1 - 0.85 * content) * (1 - 0.7 * hic); e.userData.look(0.8 * env(u, 0.0, 0.06, 0.26, 0.3) + 0.8 * env(u, 0.78, 0.82, 0.92, 0.97), -0.8 * env(u, 0.18, 0.23, 0.3, 0.34) - 0.6 * env(u, 0.8, 0.84, 0.9, 0.95)); });
  } };
}

function pacer() {
  const { G, R } = stage(0.3); const STEEL = '#dfe4ee', LEG = 1.35, STEP = 0.5, N = 8, D = N * STEP, DOT = '#7ff0ff';
  const legs = [['#ffc92e', '#e8b887', 0.11], ['#dfe4ee', '#8890a8', 0.085]].map(([c, t, w]) => ({ up: link(R, c, w, w), tip: link(R, t, 0.015, w) }));
  const head = grp(R); disc(head, STEEL, 0.3, 0.28, 0, 0, 0); rod(head, STEEL, [0, 0.22, 0], [0, 0.55, 0], 0.09); for (let i = 0; i < 3; i++) add(head, new THREE.CylinderGeometry(0.13, 0.13, 0.045, 14), '#8890a8', 0, 0.34 + i * 0.08, 0);
  const e = eye(head, 0, 0.02, 0.15, 0.19, '#ffffff');
  // one print for each footfall; two places (the fourth and fifth) are never stepped on
  const prints = []; for (let c = -2; c <= 2; c++) for (let i = 0; i < N; i++) { if (i === 4 || i === 5) continue; const o = add(R, new THREE.CylinderGeometry(0.16, 0.16, 0.06, 18), DOT); o.userData.detached = true; prints.push({ o, x: i * STEP + c * D }); }
  const dark = []; [head, ...legs.flatMap((l) => [l.up, l.tip])].forEach((n) => n.traverse((o) => { if (o.isMesh) { own(o); dark.push([o, '#' + o.material.color.getHexString()]); } }));
  prints.forEach((p) => { own(p.o); });
  // step n carries the walker from print n to print n+1 (feet at (n-1)*STEP and n*STEP, then n*STEP and (n+1)*STEP)
  const steps = [[0.04, 0.16], [0.18, 0.3], [0.32, 0.44], [0.485, 0.51], [0.51, 0.535], [0.535, 0.56], [0.56, 0.585], [0.86, 0.985]];
  return { G, tick(u) {
    // how far the leading foot has got, in steps
    let done = 0; steps.forEach(([a, b]) => (done += S(a, b, u)));
    const dk = env(u, 0.45, 0.49, 0.58, 0.62);
    // the eye follows the walker evenly; in the dark it is left behind, and catches up while the walker stares back
    // (in the dark the eye moves on only two and a half of the walker's four steps)
    const camx = u < 0.46 ? done * STEP : L(3 * STEP + 2.5 * STEP * S(0.485, 0.585, u), D, S(0.66, 1.0, u));
    const feet = [0, 1].map(() => [0, 0, 0]);
    // foot f stands on even or odd prints
    let prevDone = floor(min(done, 7.99999)), k = done - prevDone; if (done >= 8 - 1e-6) { prevDone = 8; k = 0; }
    const lead = prevDone % 2, pos = prevDone * STEP; // the leading foot, on its print
    feet[lead] = [pos, 0, 0];
    const other = 1 - lead; const from = pos - STEP, to = pos + STEP;
    feet[other] = [L(from, to, k), 0.24 * sin(PI * k), 0.34 * sin(PI * k)];
    const A = feet[0], B = feet[1], mx = (A[0] + B[0]) / 2, half = Math.hypot(A[0] - B[0], A[2] - B[2]) / 2, H = Math.sqrt(max(0.3, LEG * LEG - half * half));
    const shock = env(u, 0.6, 0.63, 0.7, 0.74), back = env(u, 0.66, 0.71, 0.82, 0.86);
    const hp = [mx - camx + 0.06, 0.08 + H + (A[1] + B[1]) / 2 + 0.015 * wave(u, 8) + 0.1 * bump(u, 0.6, 0.66), (A[2] + B[2]) / 2];
    [A, B].forEach((f, i) => { const foot = [f[0] - camx + 0.06, 0.1 + f[1], f[2]], cut = L3(hp, foot, 0.72); place(legs[i].up, hp, cut); place(legs[i].tip, foot, cut); });
    head.position.set(...hp);
    head.rotation.z = -0.1 * wave(u, 8) * (1 - env(u, 0.55, 0.6, 0.85, 0.9)) + 0.3 * back; head.rotation.y = -0.95 * back;
    head.scale.setScalar(1 + 0.18 * shock);
    e.scale.y = blink(u, 7, 0.2, 0.64, 0.83) * (1 - 0.92 * env(u, 0.46, 0.49, 0.57, 0.605)) * (1 + 0.3 * shock); e.userData.look(0.3 - 1.2 * back, -0.8 * back - 0.1);
    dark.forEach(([o, c]) => tint(o, c, '#141826', dk * 0.93));
    prints.forEach(({ o, x }) => { const sx = x - camx + 0.06; o.position.set(sx, 0.04, 0); const landed = x <= pos + 1e-6 ? 1 : x <= pos + STEP + 1e-6 ? S(0.75, 1, k) : 0; const s = landed * S(-1.48, -1.18, sx) * (1 - S(1.18, 1.48, sx)); o.scale.set(max(0.001, s), 1, max(0.001, s)); o.visible = s > 0.02; tint(o, DOT, '#141826', dk * 0.93); });
  } };
}

function sealer() {
  const { G, R } = stage(0.35); const RED = '#e8332f', DEEP = '#8a1426', GOLD = '#ffcf4a';
  const mark = grp(R, 0.45, 0, 0.05); mark.userData.detached = true; const ringm = torus(mark, RED, 0.4, 0.07, 0, 0.03, 0); ringm.rotation.x = PI / 2; const dot = add(mark, new THREE.CylinderGeometry(0.17, 0.17, 0.04, 6), RED, 0, 0.03, 0);
  const P = grp(R), B = grp(P);
  cone(B, DEEP, 0.52, 0.52, 0.18, 0, 0.09, 0); cone(B, RED, 0.5, 0.4, 0.3, 0, 0.33, 0); cone(B, GOLD, 0.2, 0.17, 0.3, 0, 0.62, 0); const knob = grp(B, 0, 1.03, 0); ball(knob, RED, 0.36, 0, 0, 0);
  const e = eye(knob, 0.03, 0.02, 0.28, 0.19);
  return { G, tick(u) {
    const crouch = bump(u, 0.06, 0.16), up = S(0.14, 0.34, u), thud = bump(u, 0.33, 0.43), crouch2 = bump(u, 0.42, 0.48), back = S(0.47, 0.63, u);
    const x = L(L(-0.55, 0.45, up), -0.55, back);
    const y = 0.72 * sin(PI * S(0.16, 0.34, u)) + 0.5 * sin(PI * S(0.48, 0.63, u)) + 0.16 * (bump(u, 0.74, 0.8) + bump(u, 0.8, 0.86));
    const sq = 1 - 0.18 * crouch - 0.32 * thud - 0.14 * crouch2 - 0.12 * bump(u, 0.62, 0.68) + 0.1 * bump(u, 0.19, 0.3) + 0.02 * wave(u, 5);
    P.position.set(x, y, 0.05); B.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
    B.rotation.z = 0.12 * crouch - 0.2 * bump(u, 0.15, 0.28) + 0.15 * bump(u, 0.48, 0.62) - 0.22 * env(u, 0.64, 0.7, 0.88, 0.95);
    knob.rotation.y = 0.3 * env(u, 0.64, 0.7, 0.86, 0.92);
    const admire = env(u, 0.63, 0.68, 0.86, 0.92);
    e.userData.look(0.3 + 0.7 * admire, -0.9 * admire - 0.8 * bump(u, 0.2, 0.34)); e.scale.y = blink(u, 6, 0.04, 0.78) * (1 - 0.8 * thud);
    shrink(mark, S(0.34, 0.37, u) * (1 - S(0.88, 0.97, u))); mark.scale.multiplyScalar(1 + 0.18 * bump(u, 0.35, 0.44));
  } };
}

function moth() {
  const { G, R } = stage(0.45); const BODY = '#d9d7d0', WING = '#b9bcc8', SPOT = '#77798c';
  const M = grp(R);
  ball(M, BODY, 0.3, 0, 0, 0, 1, 1.35, 0.9); ball(M, BODY, 0.25, 0, 0.45, 0.05);
  for (const k of [-1, 1]) eye(M, k * 0.13, 0.5, 0.24, 0.1, '#ffffff');
  const feelers = [-1, 1].map((k) => { const g = grp(M, k * 0.09, 0.66, 0.05); g.userData.detached = true; tube(g, SPOT, [[0, 0, 0], [k * 0.12, 0.25, 0], [k * 0.34, 0.38, 0]], 0.03); for (let i = 0; i < 3; i++) ball(g, SPOT, 0.06 - i * 0.008, k * (0.17 + i * 0.09), 0.3 + i * 0.045, 0, 0.7, 1.4, 0.7); return g; });
  const tri = (pts) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), { depth: 0.04, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.02, bevelSegments: 2 });
  const wings = [-1, 1].map((k) => { const g = grp(M, k * 0.2, 0.08, -0.08); add(g, tri([[0, 0.1], [k * 1.0, 0.72], [k * 0.88, -0.05]]), WING); ball(g, SPOT, 0.13, k * 0.64, 0.3, 0.04, 1, 1, 0.3).userData.detached = true; add(g, tri([[0, -0.05], [k * 0.85, -0.14], [k * 0.42, -0.68]]), SPOT); return { g, k }; });
  return { G, tick(u) {
    // the flight runs on its own clock, which stops dead twice
    const STOP = 0.72 / 6, A = 0.3, B = 0.76;
    const t = u < A ? u : u < A + STOP ? A : u < B + STOP ? u - STOP : u < B + 2 * STOP ? B : u - 2 * STOP;
    const v = t / (1 - 2 * STOP);
    M.position.set(0.28 * wave(v, 1), 1.15 + 0.26 * wave(v, 2, 0.1) + 0.07 * wave(v, 8, 0.25), 0.25 * wave(v, 1, 0.25));
    M.rotation.z = -0.22 * wave(v, 1, 0.25); M.rotation.x = 0.12 * wave(v, 2);
    const flap = wave(v, 8);
    wings.forEach(({ g, k }) => { g.rotation.y = -k * (0.15 + 0.85 * flap); g.rotation.z = k * 0.22 * flap; });
    feelers.forEach((g, i) => (g.rotation.x = -0.25 * wave(v, 8, 0.2 + i * 0.05)));
  } };
}

function keeper() {
  const { G, R } = stage(0.4); const HOOD = '#9ea2b4', DK = '#62667c';
  const stone = grp(R); stone.userData.detached = true; ball(stone, '#ffffff', 0.17, 0, 0, 0, 1.15, 0.8, 1);
  const C = grp(R);
  const feet = [-1, 1].map((k) => ({ k, f: ball(C, DK, 0.15, k * 0.24, 0.09, 0.08, 1.2, 0.65, 1.4), r: link(C, DK, 0.07) }));
  const B = grp(C, 0, 0.28, 0);
  add(B, new THREE.SphereGeometry(0.5, 24, 14, 0, TAU, 0, PI / 2), HOOD, 0, 0.55, 0); add(B, new THREE.CylinderGeometry(0.5, 0.56, 0.55, 24), HOOD, 0, 0.28, 0); torus(B, DK, 0.56, 0.045, 0, 0.02, 0).rotation.x = PI / 2;
  const face = grp(B, 0, 0.58, 0); disc(face, '#262a3c', 0.3, 0.06, 0, 0, 0.48);
  const eyes = [-1, 1].map((k) => ball(face, '#ffffff', 0.085, k * 0.12, 0, 0.53, 1, 1, 0.6));
  const arms = [-1, 1].map((k) => ({ k, a: link(B, DK, 0.07), h: ball(B, DK, 0.13, 0, 0, 0) }));
  return { G, tick(u) {
    const x = kf(u, [[0.2, -0.5], [0.38, 0.55], [0.56, 0.55], [0.76, -0.5]]);
    const walk = env(u, 0.19, 0.23, 0.35, 0.39) + env(u, 0.56, 0.6, 0.73, 0.77), ph = x * 12;
    const stoop = max(env(u, 0.04, 0.1, 0.12, 0.18), env(u, 0.8, 0.86, 0.88, 0.94)), wipe = env(u, 0.39, 0.43, 0.53, 0.57);
    C.position.x = x;
    B.position.y = 0.3 + 0.06 * walk * Math.abs(sin(ph)) - 0.14 * stoop - 0.08 * wipe + 0.012 * wave(u, 6) + 0.1 * bump(u, 0.945, 0.99);
    B.rotation.z = 0.1 * walk * sin(ph) + 0.05 * wipe * wave(u, 16); B.rotation.x = 0.42 * stoop + 0.28 * wipe;
    feet.forEach(({ k, f, r }) => { const lift = 0.13 * walk * max(0, k * sin(ph)); f.position.y = 0.09 + lift; place(r, [k * 0.24, 0.1 + lift, 0.02], [k * 0.22, B.position.y + 0.12, 0]); });
    // the pebble: in one hand, set down, left, taken up again
    const held = u < 0.11 ? 1 : u < 0.87 ? 1 - S(0.11, 0.12, u) : 1;
    const down = S(0.06, 0.11, u) * (1 - S(0.87, 0.93, u));
    const wx = 0.22 * wave(u, 16) * wipe;
    arms.forEach(({ k, a, h }) => {
      let p = [k * 0.66, 0.2 + 0.05 * walk * sin(ph + k), 0.1];
      // while it has the pebble, that hand is cupped under it in front of the body
      if (k < 0) p = L3(p, [-0.66, 0.24, 0.55], u < 0.5 ? 1 - S(0.13, 0.2, u) : S(0.78, 0.85, u));
      p = L3(p, [k * 0.16, 0.14, 0.72], k < 0 ? env(u, 0.02, 0.07, 0.11, 0.17) + env(u, 0.79, 0.85, 0.89, 0.95) : 0);
      if (k > 0) p = L3(p, [0.45 + wx, 0.02, 0.66], wipe);
      place(a, [k * 0.45, 0.34, 0.3], p); h.position.set(...p);
    });
    const spot = [-0.5, 0.135, 0.82];
    // where the lower hand is, in the stage
    R.updateMatrixWorld(true); const hand = R.worldToLocal(arms[0].h.getWorldPosition(new THREE.Vector3()));
    const inHand = [hand.x + 0.02, hand.y + 0.16, hand.z - 0.04];
    const set = u < 0.5 ? S(0.085, 0.13, u) : 1 - S(0.85, 0.89, u);
    stone.position.set(...L3(inHand, spot, set));
    const gl = 1 + 0.25 * (bump(u, 0.13, 0.19) + bump(u, 0.75, 0.81)); stone.scale.setScalar(gl);
    face.rotation.y = 0.5 * env(u, 0.2, 0.24, 0.33, 0.38) - 0.5 * env(u, 0.56, 0.6, 0.72, 0.77);
    eyes.forEach((e) => (e.scale.y = blink(u, 7, 0.17, 0.5, 0.97)));
  } };
}

// ================= SMRAM
function tap() {
  const { G, R } = stage(0.4); const BR = '#d9a441', BR2 = '#9a6a24', RED = '#c0462f';
  const T = grp(R, -0.3, 0, 0);
  const feet = [-0.26, 0.26].map((x) => { const f = grp(T, x, 0, 0); cone(f, BR2, 0.21, 0.15, 0.11, 0, 0.055, 0); return f; });
  const hip = grp(T), legL = link(T, BR, 0.09), legR = link(T, BR, 0.09); ball(hip, BR2, 0.18, 0, 0, 0);
  const body = grp(hip); rod(body, BR, [0, 0, 0], [0, 0.72, 0], 0.15); ball(body, BR, 0.18, 0, 0.74, 0);
  tube(body, BR, [[0, 0.74, 0], [0.34, 0.93, 0], [0.72, 0.87, 0], [0.9, 0.66, 0], [0.92, 0.48, 0]], 0.12); rod(body, BR2, [0.92, 0.54, 0], [0.92, 0.43, 0], 0.155);
  const dial = grp(body, 0.02, 0.45, 0.16); torus(dial, BR2, 0.22, 0.05, 0, 0, 0); const e = eye(dial, 0, 0, 0, 0.2);
  rod(body, BR2, [0, 0.8, 0], [0, 1.2, 0], 0.07);
  const wheel = grp(body, 0, 1.2, 0.06); torus(wheel, RED, 0.4, 0.075, 0, 0, 0); for (let i = 0; i < 4; i++) rod(wheel, RED, [0, 0, 0], [cos(i * TAU / 4) * 0.4, sin(i * TAU / 4) * 0.4, 0], 0.045); ball(wheel, BR, 0.11, 0, 0, 0.03); ball(wheel, PALE, 0.09, 0.4, 0, 0.04);
  const drop = ball(R, '#8fe3ff', 0.16, 0, 0, 0); drop.userData.detached = true;
  const puddle = ball(R, '#8fe3ff', 0.2, 0, 0.02, 0, 1, 0.12, 0.8); puddle.userData.detached = true;
  return { G, tick(u) {
    const creep = S(0.04, 0.4, u), notice = env(u, 0.37, 0.41, 0.48, 0.52), spin = S(0.49, 0.64, u), peer = env(u, 0.68, 0.76, 0.87, 0.94);
    const hop = bump(u, 0.49, 0.61);
    const hy = 0.47 + 0.014 * wave(u, 5) - 0.1 * bump(u, 0.45, 0.51) + 0.24 * hop - 0.08 * bump(u, 0.6, 0.67) - 0.06 * peer;
    hip.position.set(0, hy, 0);
    body.rotation.z = 0.04 * wave(u, 2) + 0.14 * notice - 0.34 * peer;
    hip.rotation.y = 0.5 * wave(u, 9) * env(u, 0.49, 0.53, 0.6, 0.66);
    place(legL, [-0.26, 0.09 + 0.12 * hop, 0], [-0.08, hy, 0]); place(legR, [0.26, 0.09 + 0.12 * hop, 0], [0.08, hy, 0]); feet[0].position.y = feet[1].position.y = 0.12 * hop;
    wheel.rotation.z = 2.6 * creep - (2.6 + TAU * 2) * spin;
    const grow = S(0.14, 0.42, u), fall = S(0.54, 0.63, u);
    R.updateMatrixWorld(true); const s = R.worldToLocal(body.localToWorld(new THREE.Vector3(0.92, 0.42, 0)));
    const d = max(0.001, grow * (1 - S(0.615, 0.635, u)));
    drop.position.set(s.x, L(s.y - 0.15 * d, 0.12, fall * fall), s.z); drop.scale.set(d * (1 - 0.1 * wave(u, 12)), d * (1.35 + 0.15 * wave(u, 12)), d); drop.visible = d > 0.02;
    const pd = S(0.62, 0.68, u) * (1 - S(0.86, 0.98, u)); puddle.position.set(s.x, 0.025, s.z); puddle.scale.set(max(0.001, pd * 1.5), 0.12, max(0.001, pd * 1.1)); puddle.visible = pd > 0.02;
    e.userData.look(kf(u, [[0, 0], [0.34, -0.1], [0.4, 1], [0.5, 0.8], [0.54, 0], [0.68, 0], [0.73, 0.9], [0.9, 0.9], [0.95, 0]]), kf(u, [[0, 0], [0.34, 0], [0.4, 0.1], [0.7, 0], [0.75, -1], [0.9, -1], [0.95, 0]]));
    e.scale.y = blink(u, 7, 0.08, 0.96) * (1 - 0.45 * env(u, 0.02, 0.1, 0.3, 0.38)); dial.scale.setScalar(1 + 0.3 * notice);
  } };
}

function stamper() {
  const { G, R } = stage(0.35); const W = '#c9794a', W2 = '#8a4a28', RUB = '#3a3340', INKED = '#c8327a';
  const P = grp(R), B = grp(P);
  const plate = bx(B, W2, 0.82, 0.16, 0.56, 0, 0.42, 0); bx(B, RUB, 0.76, 0.11, 0.5, 0, 0.3, 0); cone(B, W, 0.2, 0.13, 0.36, 0, 0.67, 0); const head = grp(B, 0, 1.08, 0); ball(head, W, 0.36, 0, 0, 0);
  const e = eye(head, 0.03, 0.02, 0.28, 0.19);
  const feet = [-1, 1].map((k) => ({ k, r: link(P, W2, 0.07), f: own(ball(P, W2, 0.17, 0, 0, 0, 1.3, 0.6, 1.2)) }));
  const dart = grp(R); dart.userData.detached = true; { const g = grp(dart); const tri = (pts, z) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); geo.computeVertexNormals(); add(g, geo, z); };
    tri([[0, 0, 0], [0.75, 0.25, 0.18], [0.66, 0.04, 0]], PALE); tri([[0, 0, 0], [0.66, 0.04, 0], [0.75, 0.25, -0.18]], '#d8d2bc'); tri([[0, 0, 0], [0.66, 0.04, 0], [0.7, -0.08, 0]], '#aaa590'); }
  const splat = Array.from({ length: 6 }, () => { const o = ball(R, INKED, 0.075, 0, 0, 0); o.userData.detached = true; return o; });
  return { G, tick(u) {
    const land = S(0.06, 0.18, u), look = env(u, 0.18, 0.22, 0.34, 0.37), put = S(0.3, 0.37, u) * (1 - S(0.62, 0.68, u));
    const wind = env(u, 0.37, 0.43, 0.45, 0.49), slam = S(0.455, 0.49, u) * (1 - S(0.57, 0.64, u));
    const limpX = kf(u, [[0.62, 0], [0.76, -0.42], [0.84, -0.42], [0.99, 0]]), limp = env(u, 0.63, 0.67, 0.96, 0.99);
    const hops = limp * Math.abs(sin((u - 0.63) * PI / 0.09));
    const x = -0.22 + limpX;
    P.position.set(x, 0, 0);
    const y = 0.08 * wind - 0.1 * slam + 0.17 * hops + 0.012 * wave(u, 6);
    B.position.set(0.3 * slam - 0.1 * wind, y, 0); B.rotation.z = 0.34 * wind - 0.44 * slam + 0.1 * limp * wave(u, 11) - 0.12 * look;
    B.scale.y = 1 + 0.08 * wind - 0.1 * bump(u, 0.48, 0.54);
    const inked = S(0.485, 0.5, u) * (1 - S(0.93, 0.99, u));
    const lift = env(u, 0.6, 0.66, 0.95, 0.99);
    feet.forEach(({ k, r, f }) => {
      const out = k > 0 ? put : 0;
      // the sore foot is held up out to the front, clear of the plate
      const sore_ = k > 0 ? lift : 0, fx = k * 0.24 + 0.34 * out + 0.36 * sore_, fy = 0.1 + (k > 0 ? 0.1 * lift + 0.17 * hops * lift + 0.12 * bump(u, 0.3, 0.37) : 0.13 * hops) , fz = 0.05 + 0.1 * out + 0.34 * sore_;
      f.position.set(fx, fy, fz); place(r, [fx - 0.06 * k, fy + 0.04, fz - 0.02], [k * 0.2 + B.position.x, 0.34 + y + k * 0.2 * sin(B.rotation.z), 0]);
      if (k > 0) { tint(f, W2, INKED, inked); f.scale.set(1.3 * (1 + 0.3 * inked), 0.6 * (1 + 0.3 * inked), 1.2 * (1 + 0.3 * inked)); }
    });
    // the dart flies in and sticks nose-down beside its foot, pointing at it
    const tip = [x + 0.72, 0.03, 0.32];
    dart.position.set(...L3([x + 0.68, 1.3, 0.32], tip, land)); dart.rotation.z = L(0.1, 0.42, land) + 0.14 * wave(u, 18) * env(u, 0.18, 0.19, 0.22, 0.28);
    shrink(dart, S(0.04, 0.09, u) * (1 - S(0.7, 0.82, u)));
    splat.forEach((o, i) => { const k = min(1, max(0, (u - 0.485) / 0.12)), a = i / 5 * PI, s = sin(PI * k); o.position.set(x + 0.55 + cos(a) * (0.25 + 0.4 * k), 0.12 + sin(a) * 0.7 * k - 0.1 * k * k, 0.3); shrink(o, s); });
    const sore = env(u, 0.52, 0.56, 0.9, 0.96);
    e.userData.look(0.9 * look + 0.3 * sore, -0.8 * look - 0.6 * put * (1 - slam) - 0.3 * sore); e.scale.y = blink(u, 8, 0.03, 0.75) * (1 - 0.88 * env(u, 0.485, 0.5, 0.55, 0.58));
    head.scale.setScalar(1 + 0.15 * env(u, 0.52, 0.56, 0.6, 0.66));
  } };
}

function typer() {
  const { G, R } = stage(0.45); const TB = '#2f9783', TB2 = '#1f5a53', RED = '#d0573f', RED2 = '#a23b2d';
  const DK = '#565d74';
  const T = grp(R), B = grp(T, 0, 0.42, 0);
  bx(B, TB, 1.5, 0.26, 0.8, 0, 0.14, 0);
  const deck = grp(B, 0, 0.36, 0.16); deck.rotation.x = 0.55; bx(deck, TB2, 1.34, 0.08, 0.56, 0, 0, 0);
  const keys = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 5 - r; i++) { const k = grp(deck, -0.5 + i * 0.25 + r * 0.125, 0.09, -0.13 + r * 0.27); add(k, new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), PALE, 0, 0, 0); cone(k, DK, 0.05, 0.05, 0.12, 0, -0.08, 0); const q = ball(k, INK, 0.05, 0, 0.045, 0, 1, 0.6, 1); keys.push({ k, q }); }
  const top = grp(B, 0, 0.26, -0.24); bx(top, TB, 1.34, 0.36, 0.34, 0, 0.17, 0); const roll = grp(top, 0, 0.46, 0); rod(roll, INK, [-0.8, 0, 0], [0.8, 0, 0], 0.13); for (const x of [-0.84, 0.84]) ball(roll, PALE, 0.11, x, 0, 0);
  bx(roll, PALE, 0.8, 0.46, 0.04, 0, 0.3, -0.06);
  const feet = [-1, 1].map((k) => { const g = grp(T, k * 0.34, 0, 0.2); ball(g, '#f4f6ff', 0.2, 0.03, 0.11, 0.06, 1.25, 0.6, 1.2); ball(g, '#3f6fd8', 0.15, 0, 0.17, 0.02, 1.1, 0.7, 1); return { g, k, leg: link(T, '#565d74', 0.07) }; });
  const skirt = grp(B, 0, 0.04, 0);
  const folds = []; for (let i = 0; i < 9; i++) folds.push({ i, x: -0.68 + i * 0.17, z: 0.4, side: 0 });
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) folds.push({ i: j, x: s * 0.74, z: 0.22 - j * 0.25, side: s });
  folds.forEach((f) => { f.g = grp(skirt, f.x, 0, f.z); rod(f.g, (f.i + (f.side ? 1 : 0)) % 2 ? RED : RED2, [0, 0, 0], [0, -0.39, 0], 0.09, 0.09); });
  bx(skirt, PALE, 1.56, 0.07, 0.06, 0, 0, 0.45);
  return { G, tick(u) {
    const lift = S(0.42, 0.5, u) * (1 - S(0.72, 0.76, u)), tug = bump(u, 0.73, 0.84), oh = env(u, 0.47, 0.52, 0.66, 0.72);
    const go = 1 - env(u, 0.42, 0.48, 0.8, 0.86);
    T.position.x = 0.2 * wave(u, 1) * 1;
    B.position.y = 0.44 + 0.035 * go * Math.abs(wave(u, 7)) + 0.2 * lift - 0.09 * tug + 0.008 * wave(u, 5);
    B.rotation.z = 0.04 * go * wave(u, 7) - 0.05 * lift;
    folds.forEach((f) => { const front = f.side ? 0.55 : 1; f.g.scale.y = 1 - 0.72 * lift * front * (f.side ? 1 : 0.75 + 0.25 * sin(PI * (f.i + 0.5) / 9)) + 0.08 * tug; f.g.rotation.x = 0.16 * go * wave(u, 7, f.x * 0.5 + f.z) - 0.1 * lift; f.g.rotation.z = 0.08 * go * wave(u, 7, f.x); });
    feet.forEach(({ g, k, leg }) => { const up = 0.09 * go * max(0, k * wave(u, 7)) + 0.07 * lift * bump(u, 0.55, 0.6) * (k > 0) + 0.07 * lift * bump(u, 0.62, 0.67) * (k < 0); g.position.y = up; place(leg, [k * 0.34, 0.18 + up, 0.2], [k * 0.3, B.position.y + 0.04, 0.1]); });
    keys.forEach(({ k, q }, i) => { k.position.y = 0.09 + 0.07 * go * max(0, wave(u, 7, -i * 0.11)) ** 2; k.scale.setScalar(1 + 0.16 * oh); q.position.set(0.02 * wave(u, 3, i * 0.01) * go, 0.045, 0.05 * oh); q.scale.set(1, 0.6 * blink(u, 8, 0.2 + i * 0.004, 0.94), 1); });
    roll.position.x = 0.05 * go * wave(u, 7, 0.25);
  } };
}

function chest() {
  const { G, R } = stage(0.35); const WD = '#a8653a', IRON = '#9aa0b4', DK = '#565a70';
  const T = grp(R), B = grp(T);
  const band = (p, y, h) => { for (const x of [-0.42, 0.42]) bx(p, IRON, 0.16, h, 0.94, x, y, 0); };
  bx(B, WD, 1.24, 0.6, 0.9, 0, 0.3, 0); band(B, 0.3, 0.62); bx(B, DK, 1.28, 0.09, 0.94, 0, 0.05, 0);
  bx(B, INK, 1.12, 0.04, 0.8, 0, 0.605, 0);
  const lid = grp(B, 0, 0.62, -0.45); bx(lid, WD, 1.24, 0.3, 0.9, 0, 0.17, 0.45); band(grp(lid, 0, 0, 0.45), 0.18, 0.34); bx(lid, DK, 1.28, 0.07, 0.94, 0, 0.035, 0.45);
  const clasp = bx(lid, '#e8c050', 0.2, 0.22, 0.05, 0, 0.04, 0.93);
  const eyes = [-1, 1].map((k) => { const e = grp(B, k * 0.2, 0.74, 0.3); e.userData.detached = true; ball(e, '#fff2b0', 0.13, 0, 0, 0); const q = ball(e, INK, 0.06, 0, 0, 0.1); e.userData.q = q; return e; });
  const back = bx(B, INK, 1.1, 0.5, 0.06, 0, 0.82, -0.35);
  const feet = [-1, 1].map((k) => ({ k, f: ball(T, DK, 0.19, k * 0.36, 0.09, 0.3, 1.25, 0.55, 1.3), r: link(T, DK, 0.09) }));
  return { G, tick(u) {
    const h = u < 0.5 ? u : u - 0.5, far = u >= 0.5;
    const open = env(h, 0.05, 0.11, 0.26, 0.285), snap = bump(h, 0.285, 0.33), stand = env(h, 0.3, 0.35, 0.45, 0.49), go = S(0.34, 0.47, h);
    const x = far ? L(0.36, -0.36, go) : L(-0.36, 0.36, go);
    T.position.x = x;
    const walk = env(h, 0.33, 0.36, 0.44, 0.48), ph = go * PI * 4;
    B.position.y = 0.04 + 0.22 * stand + 0.06 * walk * Math.abs(sin(ph)) - 0.035 * snap + 0.008 * wave(u, 6);
    B.rotation.z = 0.09 * walk * sin(ph); B.scale.set(1 + 0.05 * snap, 1 - 0.07 * snap, 1);
    lid.rotation.x = -0.6 * open - 0.015 * (1 - open) * max(0, wave(u, 4));
    feet.forEach(({ k, f, r }) => { const up = 0.13 * walk * max(0, k * sin(ph)); f.position.y = 0.09 + up; place(r, [k * 0.36, 0.1 + up, 0.2], [k * 0.34, B.position.y + 0.08, 0.15]); });
    const show = S(0.07, 0.12, h) * (1 - S(0.255, 0.28, h));
    const lx = kf(h, [[0.1, 0], [0.13, -1], [0.17, -1], [0.2, 1], [0.24, 1], [0.27, 0]]);
    eyes.forEach((e) => { shrink(e, show); e.position.y = 0.54 + 0.23 * open; e.scale.y = max(0.001, show * blink(u, 7, 0.19, 0.69)); e.userData.q.position.set(lx * 0.065, 0, 0.105); });
    shrink(back, open > 0.05 ? min(1, open * 2) : 0); back.position.y = 0.6 + 0.12 * open; back.scale.set(1, max(0.001, open), 1);
  } };
}

function drape() {
  const { G, R } = stage(0.35); const CL = '#d9d0b8', CL2 = '#b3a88e';
  const T = grp(R), B = grp(T);
  // a sheet over something square: four flat sides, square shoulders, a wavy hem
  const N = 48, RING = [[0.0, 0.0, 1.42], [0.34, 0.26, 1.4], [0.5, 0.4, 1.3], [0.56, 0.45, 1.0], [0.63, 0.5, 0.55], [0.76, 0.6, 0.14]];
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(RING.length * (N + 1) * 3), idx = [];
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  for (let j = 0; j < RING.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  geo.setIndex(idx); const sheet = add(B, geo, CL); sheet.frustumCulled = false;
  const sq = (a) => { const c = cos(a), s = sin(a), n = (Math.abs(c) ** 4 + Math.abs(s) ** 4) ** -0.25; return [c * n, s * n]; };
  const shape = (u, flat, sway) => { RING.forEach(([rx, rz, y], j) => { for (let i = 0; i <= N; i++) { const a = i / N * TAU, [c, s] = sq(a), hem = j === RING.length - 1 ? 1 : 0; const fold = j >= 3 ? 1 + 0.07 * cos(a * 8) * (j - 2) / 3 : 1; const w = 1 + 0.3 * flat * (j / 5), k = j * (N + 1) + i;
    pos[k * 3] = c * rx * fold * w + sway * (1 - y / 1.42); pos[k * 3 + 1] = max(0.05, y * (1 - 0.55 * flat) + hem * (0.06 * cos(a * 8 + 1) + 0.03 * wave(u, 9, i / N * 3)) * (1 - flat)); pos[k * 3 + 2] = s * rz * fold * w; } });
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  const holes = [-1, 1].map((k) => { const g = grp(B, k * 0.19, 0.94, 0.5); ball(g, INK, 0.13, 0, 0, 0, 1, 1.25, 0.35); const q = ball(g, '#fff6d0', 0.055, 0, 0, 0.055); return { g, q, k }; });
  const toes = [-1, 1].map((k) => { const o = ball(T, '#5a4636', 0.15, k * 0.26, 0.09, 0.55, 1, 0.65, 1.4); o.userData.detached = true; return { o, k }; });
  return { G, tick(u) {
    const x = kf(u, [[0.02, -0.45], [0.28, 0.2], [0.72, 0.2], [0.97, -0.45]]);
    const walk = env(u, 0.02, 0.06, 0.24, 0.3) + env(u, 0.72, 0.76, 0.93, 0.98), tip = env(u, 0.7, 0.76, 0.93, 0.98), ph = x * 13;
    const flat = S(0.31, 0.39, u) * (1 - S(0.66, 0.72, u));
    const sway = 0.09 * walk * sin(ph);
    T.position.x = x; shape(u, flat, sway);
    B.position.y = 0.05 * walk * Math.abs(sin(ph)) + 0.1 * bump(u, 0.68, 0.75) + 0.008 * wave(u, 4) * (1 - flat); B.rotation.z = 0.07 * walk * sin(ph);
    const one = env(u, 0.46, 0.5, 0.64, 0.68);
    holes.forEach(({ g, q, k }) => { g.position.y = 0.94 * (1 - 0.55 * flat) + 0.03; g.position.z = 0.49 * (1 + 0.2 * flat) + 0.015; const shut = flat * (k > 0 ? 1 - one : 1); const y = max(0.08, (1 - 0.92 * shut) * blink(u, 7, 0.1, 0.88)); g.scale.set(1 + 0.25 * flat * one * (k > 0), y * (1 + 0.2 * one * (k > 0)), 1); q.position.x = 0.04 * kf(u, [[0, 1], [0.3, 1], [0.34, 0], [0.5, -1], [0.56, -1], [0.6, 1], [0.66, 1], [0.7, -1], [0.95, 1]]) ; });
    toes.forEach(({ o, k }) => { const up = 0.13 * walk * max(0, k * sin(ph)); o.position.set(k * 0.26 + 0.05 * walk * k * cos(ph), 0.09 + up + 0.06 * tip * (1 - walk * 0.5), 0.55 * (1 - 0.3 * flat)); });
  } };
}

// ================= ring -3
function standby() {
  const { G, R } = stage(0.4); const WH = '#e8ecf6', GR = '#9aa2bc';
  const T = grp(R), B = grp(T);
  bx(B, WH, 0.94, 0.62, 0.66, 0, 0.31, 0); bx(B, GR, 0.98, 0.08, 0.7, 0, 0.62, 0);
  const slot = bx(B, '#232838', 0.76, 0.26, 0.06, 0, 0.34, 0.33);
  const eyes = [-1, 1].map((k) => own(bx(B, '#7ff0ff', 0.15, 0.17, 0.04, k * 0.17, 0.34, 0.37)));
  const ant = grp(B, -0.2, 0.66, 0); rod(ant, GR, [0, 0, 0], [0, 0.46, 0], 0.045); const lamp = own(ball(ant, '#ffb13b', 0.16, 0, 0.56, 0)); const halo = torus(ant, '#ffd27a', 0.27, 0.028, 0, 0.56, 0);
  const feet = [-1, 1].map((k) => ({ k, f: ball(T, GR, 0.17, k * 0.27, 0.09, 0.12, 1.2, 0.6, 1.4), r: link(T, GR, 0.075) }));
  return { G, tick(u) {
    const awake = S(0.3, 0.36, u) * (1 - S(0.84, 0.9, u)), up = S(0.34, 0.4, u) * (1 - S(0.83, 0.89, u));
    const x = kf(u, [[0.42, 0], [0.49, 0.62], [0.57, 0.62], [0.66, -0.6], [0.74, -0.6], [0.81, 0]]);
    const run = env(u, 0.41, 0.43, 0.47, 0.5) + env(u, 0.57, 0.59, 0.64, 0.67) + env(u, 0.74, 0.76, 0.8, 0.82), ph = x * 17;
    T.position.x = x;
    B.position.y = 0.02 + 0.32 * up + 0.05 * run * Math.abs(sin(ph)) + 0.015 * wave(u, 4) * (1 - up) + 0.012 * wave(u, 9) * up;
    B.rotation.z = -0.13 * run * cos(ph * 0.5) * (u < 0.57 || u > 0.74 ? 1 : -1) + 0.04 * run * sin(ph);
    B.scale.y = 1 + 0.02 * wave(u, 4) * (1 - up);
    feet.forEach(({ k, f, r }) => { const lift = 0.13 * run * max(0, k * sin(ph)); f.position.set(k * 0.27, 0.09 + lift, 0.12 + 0.22 * (1 - up)); place(r, [k * 0.27, 0.11 + lift, 0.08], [k * 0.25, B.position.y + 0.06, 0]); });
    const beat = max(bump(u, 0.03, 0.14), bump(u, 0.17, 0.28), bump(u, 0.88, 0.99)), on = max(beat, awake);
    tint(lamp, '#6a4a28', '#ffd04a', on); lamp.scale.setScalar(1 + 0.3 * beat); shrink(halo, beat); halo.scale.multiplyScalar(0.7 + 0.5 * beat);
    ant.rotation.z = -0.55 * (1 - up) + 0.16 * run * sin(ph - 1) + 0.05 * wave(u, 3);
    const lx = kf(u, [[0.36, 0], [0.4, 1], [0.54, 1], [0.57, -1], [0.71, -1], [0.74, 1], [0.79, 0]]);
    eyes.forEach((e, i) => { e.position.x = (i ? 0.17 : -0.17) + 0.09 * lx * awake; e.scale.y = max(0.14, awake * blink(u, 7, 0.53, 0.705)); tint(e, '#3a5a6e', '#7ff0ff', awake); });
  } };
}

function gull() {
  const { G, R } = stage(0.25); const WH = '#f4f6fb', GR = '#9fabc4', OR = '#ff9b3d';
  const legs = [-1, 1].map((k) => ({ k, up: limb(R, OR, 0.045, 2), f: ball(R, OR, 0.11, 0, 0, 0, 1.6, 0.4, 1.1) }));
  const B = grp(R, 0, 0.92, 0);
  ball(B, WH, 0.46, -0.06, 0, 0, 1.35, 0.95, 0.9); const tail = cone(B, GR, 0.2, 0.02, 0.55, -0.78, 0.06, 0); tail.rotation.z = PI / 2 - 0.25;
  for (const k of [-1, 1]) { const w = ball(B, GR, 0.3, -0.2, 0.03, k * 0.36, 1.55, 0.72, 0.35); w.rotation.z = 0.12; }
  const H = grp(B, 0.42, 0.5, 0.02); ball(H, WH, 0.31, 0, 0, 0);
  const neck = link(B, WH, 0.2, 0.17);
  const upper = grp(H, 0.25, -0.02, 0.06), lower = grp(H, 0.25, -0.08, 0.06);
  const bk = cone(upper, OR, 0.11, 0.02, 0.36, 0.17, 0, 0); bk.rotation.z = -PI / 2; const bk2 = cone(lower, '#e07b22', 0.08, 0.015, 0.3, 0.14, 0, 0); bk2.rotation.z = -PI / 2;
  const eyes = [-1, 1].map((k) => { const g = grp(H, 0.1, 0.07, k * 0.26); ball(g, PALE, 0.095, 0, 0, 0); ball(g, INK, 0.058, 0.02, 0, k * 0.06); const lid = ball(g, WH, 0.11, 0, 0, k * 0.02, 1, 1, 0.95); const line = rod(g, INK, [-0.08, -0.01, k * 0.11], [0.08, -0.01, k * 0.11], 0.018); return { g, lid, line, k }; });
  const ant = grp(H, -0.05, 0.28, 0); rod(ant, GR, [0, 0, 0], [0, 0.36, 0], 0.028); const tip = own(ball(ant, '#5a6277', 0.09, 0, 0.4, 0));
  const arcs = [0.2, 0.33].map((r) => { const g = grp(ant, 0, 0.4, 0.02); for (const s of [-1, 1]) { const a = torus(g, '#7ff0ff', r, 0.028, 0, 0, 0, 1.2); a.rotation.z = (s > 0 ? 0 : PI) - 0.6; } g.userData.detached = true; return g; });
  return { G, tick(u) {
    const ring = env(u, 0.18, 0.2, 0.34, 0.37), peek = S(0.3, 0.37, u) * (1 - S(0.72, 0.78, u)), lift = env(u, 0.4, 0.46, 0.66, 0.72), chirp = bump(u, 0.49, 0.56) + bump(u, 0.57, 0.63);
    const sway = 0.03 * wave(u, 2);
    B.position.set(sway, 0.93 + 0.018 * wave(u, 4) + 0.05 * lift, 0);
    B.rotation.z = 0.04 * wave(u, 2, 0.2) + 0.08 * lift;
    B.scale.y = 1 + 0.025 * wave(u, 4, 0.2);
    H.position.set(0.42 + 0.06 * lift - 0.08 * (1 - peek), 0.46 + 0.16 * lift - 0.07 * (1 - peek) + 0.012 * wave(u, 4, 0.7), 0.02);
    place(neck, [0.24, 0.12, 0], [H.position.x, H.position.y - 0.05, 0]);
    H.rotation.z = -0.14 * (1 - peek) + 0.22 * chirp; H.rotation.y = -0.6 * env(u, 0.36, 0.42, 0.68, 0.74);
    upper.rotation.z = 0.35 * chirp; lower.rotation.z = -0.5 * chirp;
    ant.rotation.z = 0.5 * wave(u, 26) * ring + 0.06 * wave(u, 3);
    tint(tip, '#5a6277', '#7ff0ff', env(u, 0.18, 0.21, 0.4, 0.46)); tip.scale.setScalar(1 + 0.35 * bump(u, 0.19, 0.27) + 0.35 * bump(u, 0.27, 0.35));
    arcs.forEach((g, i) => shrink(g, bump(u, 0.19 + i * 0.05, 0.35 + i * 0.05)));
    // only the eye nearer the watcher opens
    eyes.forEach(({ g, lid, line, k }) => { const open = k > 0 ? peek : 0; const s = max(0.001, 1 - open); lid.scale.set(1, s, 0.95); lid.visible = s > 0.04; lid.position.y = 0.09 * open; line.visible = s > 0.04; line.position.y = L(-0.01, 0.06, open); g.scale.setScalar(1 + 0.3 * open); });
    legs.forEach(({ k, up, f }) => {
      const tuck = k > 0 ? 1 : 0;
      const foot = [k * 0.14 + 0.02, 0.05 + 0.5 * tuck, k * 0.14];
      const hip = [B.position.x + k * 0.1, B.position.y - 0.32, k * 0.14];
      up([hip, [hip[0] + 0.14 * tuck, L(hip[1], foot[1], 0.5) - 0.02 * tuck, foot[2]], foot]); f.position.set(foot[0] + 0.08, foot[1], foot[2]);
    });
  } };
}

function periscope() {
  const { G, R } = stage(0.55); const TUBE = '#dfe4f2', DK = '#8690b0', WATER = '#8fc4ff';
  const pool = ball(R, '#46609a', 0.55, 0, 0.02, 0, 1.25, 0.07, 1.1);
  const rings = [0, 1].map(() => { const t = torus(R, WATER, 1, 0.03, 0, 0.06, 0); t.rotation.x = PI / 2; t.userData.detached = true; return t; });
  const neck = limb(R, TUBE, 0.14, 6);
  const H = grp(R); const can = cone(H, TUBE, 0.3, 0.3, 0.55, 0, 0, 0.02, 24); can.rotation.x = PI / 2;
  torus(H, DK, 0.3, 0.06, 0, 0, 0.3); const e = eye(H, 0, 0, 0.2, 0.24, '#ffffff'); const lid = grp(H, 0, 0.27, 0.34); bx(lid, DK, 0.5, 0.52, 0.04, 0, -0.26, 0.11);
  return { G, tick(u) {
    const rise = S(0.1, 0.3, u) * (1 - S(0.76, 0.9, u)), over = bump(u, 0.27, 0.37);
    const h = L(-0.4, 1.4, rise) + 0.1 * over + 0.025 * wave(u, 5) * rise;
    const yaw = kf(u, [[0.28, 0], [0.36, -1.35], [0.43, -1.35], [0.53, 1.35], [0.6, 1.35], [0.66, 0]]);
    const caught = env(u, 0.66, 0.69, 0.75, 0.78);
    const pts = [], lean = 0.16 * sin(yaw) * rise;
    for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push([lean * t * t + 0.06 * sin(t * PI) * wave(u, 3), L(0.14, max(0.14, h - 0.06), t), 0]); }
    neck(pts);
    H.position.set(lean, h, 0); H.rotation.y = yaw; H.scale.setScalar(max(0.001, S(-0.35, 0.3, h)) * (1 + 0.18 * caught)); H.visible = h > -0.34;
    pool.scale.set(1.25 + 0.04 * wave(u, 3), 0.07, 1.1 + 0.04 * wave(u, 3, 0.25));
    rings.forEach((t, i) => { const s = 0.5 + 0.22 * i + 0.07 * wave(u, 3, -i * 0.22); t.scale.set(s * 1.15, s, 1); });
    e.userData.look(0.25 * sin(yaw), 0); e.scale.y = blink(u, 7, 0.32, 0.715) * (1 + 0.15 * caught);
    lid.scale.y = max(0.001, S(0.75, 0.79, u) * (1 - S(0.92, 0.96, u)) + 0.25 * env(u, 0.4, 0.43, 0.6, 0.64)); lid.visible = lid.scale.y > 0.02;
  } };
}

function ray() {
  const { G, R } = stage(0.5); const WH = '#eef2fc', GR = '#9fabc8';
  const M = grp(R), B = grp(M);
  // a flat diamond whose wing tips beat
  const NU = 16, NV = 8, geo = new THREE.BufferGeometry(), pos = new Float32Array((NU + 1) * (NV + 1) * 2 * 3), idx = [];
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  for (let s = 0; s < 2; s++) for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = s * (NU + 1) * (NV + 1) + i * (NV + 1) + j, b = a + NV + 1; if (s) idx.push(a, a + 1, b, b, a + 1, b + 1); else idx.push(a, b, a + 1, b, b + 1, a + 1); }
  geo.setIndex(idx); const skin = add(B, geo, WH); skin.frustumCulled = false;
  const W = 1.15, shape = (u) => { for (let s = 0; s < 2; s++) for (let i = 0; i <= NU; i++) { const a = i / NU * 2 - 1, aa = Math.abs(a); for (let j = 0; j <= NV; j++) { const v = j / NV, front = 0.72 * (1 - aa) ** 0.9 + 0.02, back = -0.55 * (1 - aa) ** 1.4 - 0.02; const x = L(back, front, v) - 0.12 * aa;
      const th = 0.19 * (1 - aa) ** 1.5 * sin(PI * v); const y = 0.46 * aa ** 1.6 * wave(u, 4, -aa * 0.18 - v * 0.05) + (s ? -th * 0.5 : th);
      const k = (s * (NU + 1) * (NV + 1) + i * (NV + 1) + j) * 3; pos[k] = x; pos[k + 1] = y; pos[k + 2] = a * W; } } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  const eyes = [-1, 1].map((k) => { const g = grp(B, 0.2, 0, k * 0.19); ball(g, PALE, 0.11, 0, 0, 0, 1, 0.55, 1); ball(g, INK, 0.07, 0.035, 0.035, k * 0.01, 1, 0.6, 1); g.userData.k = k; return g; });
  const tail = limb(B, GR, 0.045, 7); const lamp = own(ball(B, '#ffd04a', 0.14, 0, 0, 0)); const halo = torus(B, '#fff0a8', 0.24, 0.028, 0, 0, 0);
  return { G, tick(u) {
    shape(u);
    // the top of the back under each eye (same sums as the skin)
    eyes.forEach((g) => { const a = g.position.z / W, aa = Math.abs(a), front = 0.72 * (1 - aa) ** 0.9 + 0.02, back = -0.55 * (1 - aa) ** 1.4 - 0.02, v = (g.position.x + 0.12 * aa - back) / (front - back);
      g.position.y = 0.19 * (1 - aa) ** 1.5 * sin(PI * v) + 0.46 * aa ** 1.6 * wave(u, 4, -aa * 0.18 - v * 0.05); });
    M.position.set(0.28 * wave(u, 1) + 0.3, 1.05 + 0.2 * wave(u, 1, 0.3) + 0.05 * wave(u, 4, 0.5), 0.1 * wave(u, 1, 0.25));
    M.rotation.y = 0.3 * wave(u, 1, 0.25); M.rotation.z = 0.2 * wave(u, 1, 0.55);
    const roll = S(0.55, 0.8, u);
    B.rotation.x = 0.75 + TAU * roll;
    const pts = []; for (let i = 0; i <= 7; i++) { const t = i / 7; pts.push([-0.6 - 1.0 * t, 0.16 * t * wave(u, 4, -t * 0.5) + 0.3 * t * t, 0.2 * t * wave(u, 2, -t * 0.4)]); }
    tail(pts); lamp.position.set(...pts[7]); halo.position.copy(lamp.position); halo.rotation.x = -0.75 - TAU * roll; halo.rotation.y = -M.rotation.y;
    const beat = bump(u * 6 % 1, 0, 0.4);
    lamp.scale.setScalar(1 + 0.5 * beat); tint(lamp, '#a8802e', '#ffe45a', beat); shrink(halo, beat); halo.scale.multiplyScalar(0.7 + 0.6 * beat);
    eyes.forEach((g) => (g.scale.y = blink(u, 6, 0.3, 0.86)));
  } };
}

function house() {
  const { G, R } = stage(0.38); const WL = '#dfe3ee', RF = '#4d5a86', LIT = '#ffc93c', WD = '#8e96b4', GD = '#c9a24a', DARK = '#2a3048';
  const all = grp(R);
  const legs = [-0.4, 0.4].map((x) => ({ x, draw: limb(all, WD, 0.075, 2), f: ball(all, WD, 0.16, 0, 0, 0, 1.4, 0.55, 1.2) }));
  const H = grp(all); bx(H, WL, 1.16, 0.78, 0.6, 0, 0.39, 0); bx(H, WD, 1.3, 0.1, 0.72, 0, 0, 0);
  for (const k of [-1, 1]) { const r = bx(H, RF, 0.86, 0.12, 0.76, k * 0.32, 0.96, 0); r.rotation.z = -k * 0.55; }
  bx(H, WL, 0.62, 0.24, 0.58, 0, 0.86, 0);
  const win = (x, y, w, h) => { const g = grp(H, x, y, 0.31); bx(g, WD, w + 0.08, h + 0.08, 0.02, 0, 0, -0.005); const glass = own(bx(g, LIT, w, h, 0.035, 0, 0, 0)); const pu = bx(g, INK, w * 0.36, h * 0.4, 0.02, 0, 0, 0.028); const lid = grp(g, 0, h / 2, 0.042); bx(lid, RF, w + 0.04, h, 0.03, 0, -h / 2, 0); return { glass, pu, lid }; };
  const wins = [win(0, 0.87, 0.18, 0.16), win(-0.27, 0.4, 0.34, 0.42), win(0.27, 0.4, 0.34, 0.42)];
  // the sand-glass hat
  const neck = rod(H, GD, [0, 1.0, 0], [0, 1.24, 0], 0.07);
  const glass = grp(H, 0, 1.55, 0); for (const y of [-0.31, 0.31]) cone(glass, GD, 0.3, 0.3, 0.08, 0, y, 0); for (const x of [-0.26, 0.26]) rod(glass, GD, [x, -0.31, 0], [x, 0.31, 0], 0.03);
  const sandT = cone(glass, '#ffe08a', 0.03, 0.23, 0.27, 0, 0.135, 0), sandB = cone(glass, '#ffe08a', 0.23, 0.03, 0.27, 0, -0.135, 0); ball(glass, GD, 0.05, 0, 0, 0);
  sandT.userData.detached = sandB.userData.detached = true;
  return { G, tick(u) {
    const x = kf(u, [[0, -0.3], [0.3, 0.3], [0.78, 0.3], [1, -0.3]]);
    const walk = env(u, 0, 0.04, 0.26, 0.31) + env(u, 0.78, 0.81, 0.96, 1), ph = x * PI * 5 / 0.6 + PI / 2 * 0;
    const dark = [0, 1, 2].map((i) => S(0.34 + i * 0.07, 0.37 + i * 0.07, u) * (1 - S(0.68 + i * 0.015, 0.71 + i * 0.015, u)));
    const fold = S(0.54, 0.62, u) * (1 - S(0.7, 0.77, u));
    all.position.x = x;
    const y = 0.86 - 0.62 * fold + 0.05 * walk * Math.abs(sin(ph)) + 0.012 * wave(u, 6) + 0.07 * bump(u, 0.75, 0.8);
    H.position.set(0, y, 0); H.rotation.z = 0.07 * walk * sin(ph) - 0.1 * fold;
    legs.forEach((l, i) => { const k = i ? 1 : -1, lift = 0.17 * walk * max(0, k * sin(ph)), fx = l.x * (1.1 + 0.35 * fold) + 0.08 * walk * k * cos(ph); l.f.position.set(fx + 0.05, 0.09 + lift, 0.08); l.draw([[l.x * 0.8, y - 0.02, 0], [l.x * (1.1 + 0.9 * fold), y * 0.5 + 0.07 + lift * 0.6, 0.04], [fx, 0.11 + lift, 0.06]]); });
    const lx = kf(u, [[0.28, 0.7], [0.32, 0], [0.36, 0], [0.4, -1], [0.43, -1], [0.47, 1], [0.6, 0], [0.74, 0], [0.8, 0.7]]);
    wins.forEach((w, i) => { const d = dark[i]; tint(w.glass, LIT, DARK, d); w.pu.position.set(lx * 0.07, i ? 0 : 0.01, 0.028); shrink(w.pu, 1 - d); w.lid.scale.y = max(0.001, d, 1 - blink(u, 7, 0.14, 0.9)); w.lid.visible = w.lid.scale.y > 0.02; });
    // the sand runs while it sleeps; on waking the glass turns over
    const run = S(0.32, 0.68, u), flip = S(0.73, 0.82, u);
    const full = max(0.001, 1 - run), low = max(0.001, run);
    sandT.scale.set(L(0.3, 1, full), full, L(0.3, 1, full)); sandT.position.y = 0.135 * full; sandT.visible = full > 0.02;
    sandB.scale.set(L(0.5, 1, low), low, L(0.5, 1, low)); sandB.position.y = -0.27 + 0.135 * low; sandB.visible = low > 0.02;
    glass.rotation.z = PI * flip + 0.06 * walk * sin(ph - 1);
  } };
}

sketch('b6-r2-padlock-ring-2--simple', padlock, 1.36, 1.04, 0, 7);
sketch('b6-r2-stride-ring-2--simple', pacer, 1.33, 1.05, 0, 7);
sketch('b6-r2-press-ring-2--simple', sealer, 1.36, 1.02, 0, 6);
sketch('held-moth-ring-2', moth, 1.5, 1.22, 0, 6);
sketch('place-keeper-ring-2', keeper, 1.15, 0.72, 0, 7);
sketch('shutting-tap-smram--simple', tap, 1.45, 1.05, 0, 7);
sketch('obliging-stamp-smram--simple', stamper, 1.25, 0.85, 0, 7);
sketch('pretend-typewriter-smram--simple', typer, 1.3, 0.94, 0, 7);
sketch('peek-chest-smram', chest, 1.12, 0.7, 0, 7);
sketch('dust-sheet-smram', drape, 1.2, 0.78, 0, 7);
sketch('standby-bot-ring-3', standby, 1.15, 0.72, 0, 7);
sketch('own-line-gull-ring-3', gull, 1.3, 1.12, 0, 6);
sketch('rising-periscope-ring-3', periscope, 1.2, 0.82, 0, 7);
sketch('lamp-ray-ring-3', ray, 1.6, 1.1, 0, 6);
sketch('half-hour-house-ring-3--simple', house, 1.68, 1.33, 0, 7);

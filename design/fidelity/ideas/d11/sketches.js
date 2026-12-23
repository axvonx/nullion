// Set d11: ring -2 and SMRAM, the same critters with a sign where the motion alone did not say it. Models copied from sets c6, b7 and a8.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face, tick, star, arrow, pop, show, trail, burst } from '../lib/signs.js';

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

// ---- signs of our own
/** a point of the stage in the scene's own space, where the signs hang (so that they face the viewer whatever the stage's turn) */
const inG = (R, p) => { R.updateMatrixWorld(true); return R.localToWorld(new THREE.Vector3(...p)); };
/** a sign that faces the viewer; returns (stage point, size) */
const hang = (G, R, make) => { const f = face(G, 0, 0, 0); make(f); return (p, k) => { f.position.copy(inG(R, p)); show(f, k); }; };
const flatShape = (p, c, pts, d = 0.12) => { const q = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((v) => new THREE.Vector2(...v))), { depth: d, bevelEnabled: false }); q.translate(0, 0, -d / 2); return add(p, q, c); };
const question = (p, c) => { const a = add(p, new THREE.TorusGeometry(0.22, 0.085, 8, 24, PI * 1.45), c, 0, 0.18, 0); a.rotation.z = -PI * 0.5; rod(p, c, [0, -0.04, 0], [0, -0.18, 0], 0.085); ball(p, c, 0.085, 0, -0.04, 0); ball(p, c, 0.11, 0, -0.42, 0); };

function moth() {
  const { G, R } = stage(0.45); const BODY = '#d9d7d0', WING = '#b9bcc8', SPOT = '#77798c';
  const M = grp(R);
  ball(M, BODY, 0.3, 0, 0, 0, 1, 1.35, 0.9); ball(M, BODY, 0.25, 0, 0.45, 0.05);
  const eyes = [-1, 1].map((k) => eye(M, k * 0.13, 0.5, 0.24, 0.1, '#ffffff'));
  const feelers = [-1, 1].map((k) => { const g = grp(M, k * 0.09, 0.66, 0.05); g.userData.detached = true; tube(g, SPOT, [[0, 0, 0], [k * 0.12, 0.25, 0], [k * 0.34, 0.38, 0]], 0.03); for (let i = 0; i < 3; i++) ball(g, SPOT, 0.06 - i * 0.008, k * (0.17 + i * 0.09), 0.3 + i * 0.045, 0, 0.7, 1.4, 0.7); return g; });
  const tri = (pts) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), { depth: 0.04, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.02, bevelSegments: 2 });
  const wings = [-1, 1].map((k) => { const g = grp(M, k * 0.2, 0.08, -0.08); add(g, tri([[0, 0.1], [k * 1.0, 0.72], [k * 0.88, -0.05]]), WING); ball(g, SPOT, 0.13, k * 0.64, 0.3, 0.04, 1, 1, 0.3).userData.detached = true; add(g, tri([[0, -0.05], [k * 0.85, -0.14], [k * 0.42, -0.68]]), SPOT); return { g, k }; });
  const pause = hang(G, R, (f) => { for (const x of [-0.21, 0.21]) bx(f, '#ffd23e', 0.24, 0.72, 0.14, x, 0, 0); });
  M.scale.setScalar(0.74);
  return { G, tick(u) {
    // one flight from side to side on its own clock, which stops dead once, mid-stroke, for over two seconds
    const STOP = 0.36, A = 0.5 * (1 - STOP);
    const t = u < A ? u : u < A + STOP ? A : u - STOP;
    const v = t / (1 - STOP);
    M.position.set(0.82 * wave(v, 1), 0.98 + 0.3 * wave(v, 3, 0.25) + 0.08 * wave(v, 16, 0.4), 0);
    M.rotation.z = -0.34 * wave(v, 1, 0.25);
    const flap = wave(v, 16, 0.14);
    wings.forEach(({ g, k }) => { g.rotation.y = -k * (0.15 + 0.6 * flap); g.rotation.z = k * 0.6 * flap; });
    feelers.forEach((g, i) => (g.rotation.x = -0.25 * wave(v, 16, 0.2 + i * 0.05)));
    const held = (u - A) / STOP;
    pause([M.position.x, M.position.y + 1.38, M.position.z], held > 0 && held < 1 ? pop(0, 1, held, 0.1) * (1 + 0.08 * sin(held * TAU * 4)) : 0);
  } };
}

function keeper() {
  const { G, R } = stage(0.4); const HOOD = '#9ea2b4', DK = '#62667c', WATER = '#6fd6ff';
  const C = grp(R);
  const feet = [-1, 1].map((k) => ({ k, f: ball(C, DK, 0.15, k * 0.24, 0.09, 0.08, 1.2, 0.65, 1.4), r: link(C, DK, 0.07) }));
  const B = grp(C, 0, 0.28, 0);
  add(B, new THREE.SphereGeometry(0.5, 24, 14, 0, TAU, 0, PI / 2), HOOD, 0, 0.55, 0); add(B, new THREE.CylinderGeometry(0.5, 0.56, 0.55, 24), HOOD, 0, 0.28, 0); torus(B, DK, 0.56, 0.045, 0, 0.02, 0).rotation.x = PI / 2;
  const fc = grp(B, 0, 0.58, 0); disc(fc, '#262a3c', 0.3, 0.06, 0, 0, 0.48);
  const eyes = [-1, 1].map((k) => ball(fc, '#ffffff', 0.085, k * 0.12, 0, 0.53, 1, 1, 0.6));
  const arms = [-1, 1].map((k) => ({ k, a: link(B, DK, 0.07), h: ball(B, DK, 0.13, 0, 0, 0) }));
  const cloth = grp(R); cloth.userData.detached = true; bx(cloth, '#ffd23e', 0.34, 0.09, 0.26, 0, 0, 0);
  // the map pin it carries: its point is the group's origin
  const pin = hang(G, R, (f) => { const RED = '#ff5a52'; const d = add(f, new THREE.CylinderGeometry(0.25, 0.25, 0.12, 24), RED, 0, 0.5, 0); d.rotation.x = PI / 2; flatShape(f, RED, [[-0.233, 0.41], [0.233, 0.41], [0, 0]]); const dot = add(f, new THREE.CylinderGeometry(0.1, 0.1, 0.15, 16), '#ffffff', 0, 0.5, 0); dot.rotation.x = PI / 2; });
  // a puddle from a drip overhead
  const puddle = grp(R, 1.02, 0.02, 0.68); puddle.userData.detached = true; for (const [x, z, r] of [[0, 0, 0.24], [0.2, 0.08, 0.13], [-0.17, 0.1, 0.12]]) ball(puddle, WATER, r, x, 0, z, 1, 0.12, 1);
  const drop = grp(R); drop.userData.detached = true; ball(drop, WATER, 0.11, 0, 0, 0); add(drop, new THREE.CylinderGeometry(0.005, 0.1, 0.17, 12), WATER, 0, 0.13, 0);
  const gleams = [[-0.12, 0.3, 0.34], [0.2, 0.55, 0.26]].map(([x, y, sz]) => ({ x, y, set: hang(G, R, (f) => star(f, '#ffffff', sz, 0, 0, 4, 0.13)) }));
  return { G, tick(u) {
    const x = kf(u, [[0.2, -0.22], [0.38, 0.55], [0.56, 0.55], [0.76, -0.22]]);
    const walk = env(u, 0.19, 0.23, 0.35, 0.39) + env(u, 0.56, 0.6, 0.73, 0.77), ph = x * 12;
    const stoop = max(env(u, 0.05, 0.1, 0.13, 0.19), env(u, 0.77, 0.81, 0.83, 0.88)), wipe = env(u, 0.39, 0.43, 0.53, 0.57);
    C.position.x = x;
    B.position.y = 0.3 + 0.06 * walk * Math.abs(sin(ph)) - 0.14 * stoop - 0.08 * wipe + 0.012 * wave(u, 6);
    B.rotation.z = 0.1 * walk * sin(ph) + 0.05 * wipe * wave(u, 16); B.rotation.x = 0.36 * stoop + 0.28 * wipe;
    feet.forEach(({ k, f, r }) => { const lift = 0.13 * walk * max(0, k * sin(ph)); f.position.y = 0.09 + lift; place(r, [k * 0.24, 0.1 + lift, 0.02], [k * 0.22, B.position.y + 0.12, 0]); });
    const wx = 0.22 * wave(u, 16) * wipe;
    const reach = max(env(u, 0.04, 0.1, 0.13, 0.19), env(u, 0.76, 0.81, 0.82, 0.83));
    arms.forEach(({ k, a, h }) => {
      let p = [k * 0.66, 0.2 + 0.05 * walk * sin(ph + k), 0.1];
      if (k < 0) p = L3([-0.82, 0.26, 0.2], [-0.78, 0.1, 0.45], reach);
      if (k > 0) p = L3(p, [0.45 + wx, 0.02, 0.66], wipe);
      place(a, [k * 0.45, 0.34, 0.3], p); h.position.set(...p);
    });
    const spot = [-1.02, 0.02, 0.7];
    R.updateMatrixWorld(true); const hand = R.worldToLocal(arms[0].h.getWorldPosition(new THREE.Vector3()));
    // carried in the hand, stood on the floor, left there, taken up again
    const set = u < 0.5 ? S(0.08, 0.13, u) : 1 - S(0.82, 0.88, u);
    const at = L3([hand.x, hand.y + 0.04, hand.z + 0.1], spot, set);
    pin(at, 1 + 0.2 * (bump(u, 0.13, 0.2) + bump(u, 0.74, 0.8)));
    const rh = R.worldToLocal(arms[1].h.getWorldPosition(new THREE.Vector3()));
    cloth.position.set(rh.x, max(0.06, rh.y - 0.08), rh.z + 0.08); show(cloth, wipe);
    shrink(puddle, u < 0.6 ? 1 - S(0.43, 0.55, u) : S(0.9, 0.95, u));
    drop.position.set(1.02, 1.55 - 1.5 * S(0.85, 0.91, u) ** 2, 0.68); show(drop, S(0.79, 0.85, u) * (1 - S(0.9, 0.93, u)));
    gleams.forEach((g, i) => g.set([1.02 + g.x, g.y, 0.68], pop(0.54 + i * 0.02, 0.68 + i * 0.02, u)));
    fc.rotation.y = 0.5 * max(env(u, 0.14, 0.18, 0.33, 0.38), env(u, 0.89, 0.92, 0.97, 1)) - 0.5 * env(u, 0.56, 0.6, 0.72, 0.77);
    eyes.forEach((e) => (e.scale.y = blink(u, 7, 0.02, 0.5, 0.7)));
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
  const ASK = '#ffd23e';
  const ask = hang(G, R, (f) => question(f, ASK));
  // the two places it never stepped on: broken rings, only shown once it has seen the gap
  const holes = [4, 5].map((i) => { const g = grp(R); g.userData.detached = true; add(g, new THREE.TorusGeometry(0.21, 0.036, 6, 24), ASK).rotation.x = PI / 2; return { g, x: i * STEP }; });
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
    const seen = S(0.63, 0.66, u) * (1 - S(0.9, 0.95, u));
    holes.forEach(({ g, x }) => { const sx = x - camx + 0.06; g.position.set(sx, 0.05, 0); show(g, seen * (1 + 0.14 * wave(u, 18)) * S(-1.48, -1.18, sx)); });
    ask([hp[0] - 0.68, hp[1] + 0.22, hp[2]], pop(0.64, 0.9, u));
  } };
}

function sealer() {
  const { G, R } = stage(0.35); const RED = '#e8332f', DEEP = '#8a1426', GOLD = '#ffcf4a';
  const mark = grp(R, 0.45, 0, 0.05); mark.userData.detached = true; const ringm = torus(mark, RED, 0.4, 0.07, 0, 0.03, 0); ringm.rotation.x = PI / 2; const dot = add(mark, new THREE.CylinderGeometry(0.17, 0.17, 0.04, 6), RED, 0, 0.03, 0);
  const P = grp(R), B = grp(P);
  cone(B, DEEP, 0.52, 0.52, 0.18, 0, 0.09, 0); cone(B, RED, 0.5, 0.4, 0.3, 0, 0.33, 0); cone(B, GOLD, 0.2, 0.17, 0.3, 0, 0.62, 0); const knob = grp(B, 0, 1.03, 0); ball(knob, RED, 0.36, 0, 0, 0);
  const e = eye(knob, 0.03, 0.02, 0.28, 0.19);
  const ok = hang(G, R, (f) => tick(f, '#6fdc6a', 0.85));
  const lines = [[-1, 0.15], [-1, 0.75], [1, 0.15], [1, 0.75]].map(([k, a]) => { const g = grp(R); g.userData.detached = true; const o = bx(g, '#fff3c4', 0.28, 0.08, 0.08, 0, 0, 0); o.rotation.z = k * a; return { g, k, a }; });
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
    const hit = S(0.34, 0.45, u);
    lines.forEach(({ g, k, a }) => { const d = 0.62 + 0.35 * hit; g.position.set(0.45 + k * cos(a) * d, 0.1 + sin(a) * d, 0.3); show(g, u > 0.345 && u < 0.46 ? 1 - S(0.42, 0.46, u) : 0); });
    ok([0.5, 0.2 + 0.68 * S(0.5, 0.62, u) + 0.03 * wave(u, 9), 0.05], pop(0.5, 0.94, u, 0.06));
  } };
}

// ---- magpie (as first recommended), its helpers
const abs = Math.abs;
const E = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u)); // up over a..b, down over c..d
const flick = (u, ...at) => 1 - at.reduce((s, a) => s + E(a - 0.03, a, a, a + 0.03, u), 0);
const zero = (k) => max(1e-4, k);
const mine = (o) => { o.userData.detached = true; return o; }; // meant to come apart

const V3 = (a) => new THREE.Vector3(...a);
// an eye that shuts by closing: returns set(open 0..1)
function birdEye(p, x, y, z, r, s = Math.sign(z) || 1, lid = INK) {
  const g = grp(p, x, y, z), o = grp(g); ball(o, '#fff6d8', r, 0, 0, 0); ball(o, INK, r * 0.58, r * 0.45, 0.01, s * r * 0.62);
  const shut = grp(g); tube(shut, lid, [[-r, 0.01, s * r * 0.8], [0, -r * 0.35, s * r * 1.08], [r, 0.01, s * r * 0.8]], r * 0.22);
  const set = (k) => { o.scale.y = max(0.1, k); o.scale.z = 0.7 + 0.3 * k; shut.scale.setScalar(zero(1 - k * 1.6)); };
  set(1); return set;
}
const seg = (p, c, a, b, r, r2 = r) => { rod(p, c, a, b, r, r2); ball(p, c, r, ...a); ball(p, c, r2, ...b); };
// a limb that stays joined to both of its ends: set(a, b)
function joint(p, c, r, r2 = r) {
  const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c), ea = ball(p, c, r, 0, 0, 0), eb = ball(p, c, r2, 0, 0, 0), up = new THREE.Vector3(0, 1, 0);
  return (a, b) => { const A = V3(a), d = V3(b).sub(A), len = d.length(); o.position.copy(A).addScaledVector(d, 0.5); o.scale.set(1, len, 1); o.quaternion.setFromUnitVectors(up, d.normalize()); ea.position.set(...a); eb.position.set(...b); };
}
// a walking foot after distance d: planted (moving back under the body) for `duty` of a stride L, then lifted forward
function gait(d, off, L, h = 0.1, duty = 0.6) {
  const p = (((d / L + off) % 1) + 1) % 1, a = (L * duty) / 2;
  if (p < duty) return { x: a - 2 * a * (p / duty), y: 0 };
  const q = (p - duty) / (1 - duty); return { x: -a + 2 * a * (0.5 - 0.5 * cos(PI * q)), y: h * sin(PI * q) };
}

function magpie() {
  const G = new THREE.Group(), k = '#1b1d30', blue = '#2f6fd0', w = '#f4f1e6', gold = '#ffb628', hipY = 0.38;
  const P = grp(G), B = grp(P, 0, 0.5, 0);
  ball(B, k, 0.27, 0, 0, 0, 1.35, 0.95, 0.9); ball(B, w, 0.22, 0.06, -0.08, 0, 1.3, 0.85, 1.08);
  const tail = grp(B, -0.3, 0.05, 0); seg(tail, k, [0, 0, 0], [-0.35, 0.16, 0], 0.09, 0.075);
  const tip = grp(tail, -0.35, 0.16, 0); seg(tip, blue, [0, 0, 0], [-0.33, 0.18, 0], 0.085, 0.045);
  const H = grp(B, 0.3, 0.2, 0); ball(H, k, 0.19, 0, 0, 0); rod(H, '#444a5c', [0.14, 0, 0], [0.42, -0.04, 0], 0.075, 0.012);
  const neck = joint(B, k, 0.16, 0.14);
  const eyes = [-1, 1].map((s) => birdEye(H, 0.09, 0.05, s * 0.15, 0.07, s, w)), beak = grp(H, 0.42, -0.04, 0);
  const wings = [-1, 1].map((s) => { const g = grp(B, 0.12, 0.08, s * 0.23); ball(g, blue, 0.2, -0.18, -0.03, 0, 1.55, 0.7, 0.28); ball(g, w, 0.1, -0.03, 0, s * 0.03, 1.5, 0.9, 0.35); ball(g, k, 0.1, -0.42, -0.06, 0, 1.6, 0.5, 0.3); return g; });
  const legs = [-1, 1].map((s) => ({ s, up: joint(P, '#8a8494', 0.032), lo: joint(P, '#8a8494', 0.03), toe: bx(P, '#8a8494', 0.17, 0.04, 0.08, 0, 0, 0) }));
  const X0 = -0.95, X1 = -0.35, L = (X1 - X0) / 3;
  function pose(u) {
    const go = S(0.02, 0.3, u), back = S(0.74, 0.95, u), d = (X1 - X0) * (go + back);
    P.position.x = X0 + (X1 - X0) * (go - back);
    const face = E(0.3, 0.38, 0.54, 0.62, u), about = S(0.66, 0.74, u) + S(0.95, 1, u); P.rotation.y = 1.9 * face + PI * about;
    const turning = E(0.3, 0.33, 0.36, 0.39, u) + E(0.54, 0.57, 0.6, 0.63, u) + E(0.66, 0.69, 0.72, 0.74, u) + E(0.95, 0.97, 0.98, 1, u);
    const bob = E(0.02, 0.06, 0.27, 0.3, u) + E(0.74, 0.77, 0.92, 0.95, u), strut = sin((d / L) * TAU * 2);
    const peck = E(0.39, 0.45, 0.47, 0.53, u), wind = E(0.36, 0.39, 0.39, 0.43, u);
    B.position.set(0, 0.5 + 0.03 * abs(strut) * bob + 0.008 * sin(u * TAU * 8), 0); B.rotation.z = 0.3 * peck - 0.12 * wind;
    const stow = E(0.53, 0.6, 0.65, 0.71, u);
    H.position.set(0.3 + 0.05 * peck + 0.06 * strut * bob - 0.1 * stow, 0.2 + 0.2 * peck - 0.04 * wind + 0.1 * stow, 0.1 * stow);
    H.rotation.set(0, -2.5 * stow + 0.25 * sin(u * TAU * 3) * (1 - face - stow), -0.3 * stow - 0.25 * wind + 0.1 * peck);
    neck([0.2, 0.06, 0], [H.position.x, H.position.y, H.position.z]);
    const lift = E(0.54, 0.6, 0.66, 0.72, u); wings.forEach((g, i) => { g.rotation.set((i ? -1 : 1) * (0.06 * abs(strut) * bob + (i ? 0.95 * lift : 0.2 * lift)), 0, i ? -0.55 * lift : -0.2 * lift); });
    tail.rotation.z = 0.14 * sin((d / L) * TAU * 2 - 0.9) * bob + 0.25 * peck + 0.05 * sin(u * TAU * 5); tip.rotation.z = 0.16 * sin((d / L) * TAU * 2 - 1.8) * bob + 0.07 * sin(u * TAU * 5 - 0.8);
    eyes.forEach((set) => set(flick(u, 0.16, 0.5, 0.88)));
    legs.forEach((l, i) => {
      const f = gait(d, i * 0.5, L, 0.12), hop = turning * 0.07 * max(0, sin(u * TAU * 22 + i * PI)), hx = -0.02, z = l.s * 0.11;
      const hip = [hx, hipY + B.position.y - 0.5, z], foot = [hx + f.x, 0.03 + f.y + hop, z], knee = [(hip[0] + foot[0]) / 2 - 0.07, (hip[1] + foot[1]) / 2, z];
      l.up(hip, knee); l.lo(knee, foot); l.toe.position.set(foot[0] + 0.05, foot[1] - 0.01, z);
    });
    G.updateMatrixWorld(true);
  }
  // the clock behind it, turned to the viewer, with a gold slice in the lower left that the bird takes
  const C = mine(grp(G, 0.35, 0.9, -1.3)); C.rotation.y = 0.45;
  const disc = (p, c, r, t, z) => { const o = add(p, new THREE.CylinderGeometry(r, r, t, 36), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  disc(C, '#ffd27a', 0.93, 0.08, -0.03); disc(C, '#dfe5f4', 0.82, 0.08, 0);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, t = bx(C, INK, i % 3 ? 0.08 : 0.17, 0.05, 0.03, cos(a) * 0.68, sin(a) * 0.68, 0.05); t.rotation.z = a; }
  const sector = (p, c, a0, a1, r, z) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(cos(a0) * r, sin(a0) * r); sh.absarc(0, 0, r, a0, a1, false); const q = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }); return add(p, q, c, 0, 0, z); };
  const A0 = PI * 1.0, A1 = PI * 1.42, N = 5;
  const gap = Array.from({ length: N }, (_, i) => sector(C, '#232838', A0 + (A1 - A0) * i / N, A0 + (A1 - A0) * (i + 1) / N + 0.01, 0.82, 0.02));
  const fill = Array.from({ length: N }, (_, i) => sector(C, '#ffb628', A0 + (A1 - A0) * i / N, A0 + (A1 - A0) * (i + 1) / N + 0.01, 0.82, 0.06));
  const hands = grp(C, 0, 0, 0.14); const long = grp(hands), short = grp(hands, 0, 0, -0.02); rod(long, INK, [0, 0, 0], [0, 0.6, 0], 0.045, 0.025); rod(short, INK, [0, 0, 0], [0.34, 0.2, 0], 0.055); ball(hands, '#c0302a', 0.09, 0, 0, 0.02);
  // the slice on its way: its own copy, held by its pointed end
  const slice = mine(grp(G)); const piece = sector(slice, '#ffb628', A0, A1, 0.82, -0.05); piece.position.set(-cos((A0 + A1) / 2) * 0.5, -sin((A0 + A1) / 2) * 0.5, 0.015);
  const gleam = mine(grp(G)); gleam.rotation.y = 0.55; star(gleam, '#ffffff', 0.45, 0, 0, 4, 0.13);
  C.updateMatrixWorld(true); const mid = (A0 + A1) / 2, home = C.localToWorld(new THREE.Vector3(cos(mid) * 0.5, sin(mid) * 0.5, 0.06));
  const tmp = new THREE.Vector3();
  return { G, tick(u) {
    pose(u); beak.getWorldPosition(tmp);
    const take = S(0.44, 0.54, u), taken = u >= 0.44 && u < 0.985;
    fill.forEach((o, i) => (o.visible = !taken || u > 0.86 + i * 0.025));
    gap.forEach((o) => (o.visible = taken));
    slice.position.copy(home).lerp(tmp, take); slice.position.y += 0.12 * sin(PI * take); slice.position.z += 0.45 * sin(PI * take); slice.rotation.set(0, 0.45, 0.5 * take);
    show(slice, u < 0.44 ? 0 : (1 - S(0.9, 0.95, u)) * (1 - 0.3 * take));
    gleam.position.copy(slice.position); gleam.position.y += 0.3; gleam.position.z += 0.25; show(gleam, max(pop(0.49, 0.66, u, 0.08), pop(0.76, 0.9, u, 0.08)));
    long.rotation.z = -TAU * (2 * u); short.rotation.z = -TAU * u / 6 * sin(PI * u);
  } };
}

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
  // a curved arrow round the wheel while it winds itself shut
  const turn = grp(body, 0, 1.2, 0.17); turn.userData.detached = true;
  { const W2 = '#ffffff', r = 0.56, w = 0.06, sh = new THREE.Shape(); sh.absarc(0, 0, r + w, PI * 0.95, PI * -0.35, true); sh.absarc(0, 0, r - w, PI * -0.35, PI * 0.95, false); add(turn, new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false, curveSegments: 20 }), W2);
    const a = PI * -0.35, n = [cos(a), sin(a)], t = [sin(a), -cos(a)], P = (k, j) => [n[0] * (r + k) + t[0] * j, n[1] * (r + k) + t[1] * j]; flatShape(turn, W2, [P(0.19, -0.02), P(-0.19, -0.02), P(0, 0.3)], 0.08).position.z += 0.04; }
  return { G, tick(u) {
    const creep = S(0.04, 0.4, u), notice = env(u, 0.37, 0.41, 0.48, 0.52), spin = S(0.49, 0.64, u), peer = env(u, 0.68, 0.76, 0.87, 0.94);
    const hop = bump(u, 0.49, 0.61);
    const hy = 0.47 + 0.014 * wave(u, 5) - 0.1 * bump(u, 0.45, 0.51) + 0.24 * hop - 0.08 * bump(u, 0.6, 0.67) - 0.06 * peer;
    hip.position.set(0, hy, 0);
    body.rotation.z = 0.04 * wave(u, 2) + 0.14 * notice - 0.34 * peer;
    hip.rotation.y = 0.5 * wave(u, 9) * env(u, 0.49, 0.53, 0.6, 0.66);
    place(legL, [-0.26, 0.09 + 0.12 * hop, 0], [-0.08, hy, 0]); place(legR, [0.26, 0.09 + 0.12 * hop, 0], [0.08, hy, 0]); feet[0].position.y = feet[1].position.y = 0.12 * hop;
    wheel.rotation.z = 2.6 * creep - (2.6 + TAU * 2) * spin;
    turn.rotation.z = -TAU * 1.5 * S(0.48, 0.7, u); show(turn, pop(0.485, 0.72, u));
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
  const { G, R } = stage(0.2); const W = '#c9794a', W2 = '#8a4a28', RUB = '#3a3340', SORE = '#ff4f4a';
  const P = grp(R, -0.3, 0, 0), B = grp(P);
  bx(B, W2, 0.82, 0.18, 0.56, 0, 0.43, 0); bx(B, RUB, 0.78, 0.13, 0.52, 0, 0.295, 0); cone(B, W, 0.2, 0.13, 0.36, 0, 0.68, 0); const head = grp(B, 0, 1.1, 0); ball(head, W, 0.36, 0, 0, 0);
  const e = eye(head, 0.03, 0.02, 0.28, 0.19);
  const feet = [-1, 1].map((k) => ({ k, r: link(P, W2, 0.1), f: own(ball(P, W2, 0.19, 0, 0, 0, 1.3, 0.62, 1.2)) }));
  const point = hang(G, R, (f) => { const g = grp(f); arrow(g, '#ffd23e', 0.85); g.rotation.z = -PI / 2; });
  const ache = [0.25, 0.9, 1.57, 2.25, 2.9].map((a) => { const g = grp(R); g.userData.detached = true; bx(g, '#fff3c4', 0.24, 0.075, 0.075, 0, 0, 0).rotation.z = a; return { g, a }; });
  return { G, tick(u) {
    // put a foot out; the arrow points at it; jump; come down on it; hop about holding it
    const out = S(0.05, 0.12, u) * (1 - S(0.9, 0.97, u));
    const crouch = bump(u, 0.33, 0.42), jump = S(0.4, 0.5, u), squash = bump(u, 0.49, 0.62), off = S(0.6, 0.68, u), home = S(0.88, 0.97, u);
    const bx_ = 0.62 * jump * (1 - off), stuck = S(0.47, 0.5, u) * (1 - off);
    const hurt = S(0.6, 0.66, u) * (1 - S(0.88, 0.93, u));
    const hop = hurt * Math.abs(sin((u - 0.6) * PI / 0.085));
    const y = 0.75 * sin(PI * S(0.4, 0.5, u)) - 0.13 * stuck + 0.2 * hop - 0.07 * crouch + 0.012 * wave(u, 6);
    const x = -0.14 * hurt;
    B.position.set(x + bx_, y, 0); B.scale.set(1 + 0.1 * squash, 1 - 0.08 * squash - 0.06 * crouch, 1); B.rotation.z = 0.12 * hurt * wave(u, 11) - 0.14 * sin(PI * S(0.4, 0.5, u));
    const front = [0.3 + 0.34 * out + 0.42 * hurt, 0.11 + 0.3 * hurt + 0.08 * hop - 0.04 * stuck, 0.1 + 0.2 * out];
    feet.forEach(({ k, r, f }) => {
      const p = k > 0 ? front : [x - 0.25 + 0.3 * bx_, 0.11 + 0.14 * hop + 0.3 * sin(PI * S(0.4, 0.5, u)), 0];
      f.position.set(...p); place(r, p, [B.position.x + k * 0.18, 0.36 + y, 0]);
      if (k > 0) { const big = hurt * (1.4 + 0.25 * Math.abs(wave(u, 14))) + (1 - hurt); f.scale.set(1.3 * big * (1 + 0.3 * stuck), 0.62 * big * (1 - 0.4 * stuck), 1.2 * big); tint(f, W2, SORE, hurt); }
    });
    const nag = Math.abs(sin((u - 0.14) * PI / 0.085)) * env(u, 0.14, 0.17, 0.32, 0.36);
    point([P.position.x + front[0], 0.82 + 0.18 * nag, front[2]], pop(0.12, 0.45, u, 0.05));
    ache.forEach(({ g, a }) => { const hitting = u > 0.495 && u < 0.6, d = hitting ? 0.6 + 0.3 * S(0.5, 0.6, u) : 0.5 + 0.08 * Math.abs(wave(u, 14));
      const cx = P.position.x + (hitting ? 0.7 : front[0]), cy = hitting ? 0.15 : front[1];
      g.position.set(cx + cos(a) * d * (hitting ? 1.15 : 1), cy + sin(a) * d * 0.8, front[2] + 0.3); show(g, hitting ? 1 - S(0.56, 0.6, u) : hurt); });
    const see = env(u, 0.14, 0.19, 0.38, 0.46);
    e.userData.look(0.85 * see + 0.4 * hurt, -0.8 * see - 0.4 * hurt); e.scale.y = blink(u, 8, 0.03, 0.97) * (1 - 0.88 * env(u, 0.49, 0.51, 0.6, 0.63)) * (1 - 0.7 * hurt * (0.5 + 0.5 * wave(u, 7)));
    head.scale.setScalar(1 + 0.15 * env(u, 0.62, 0.65, 0.68, 0.73));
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
  // the searcher: a magnifying glass, held by nobody
  const glass = hang(G, R, (f) => { add(f, new THREE.TorusGeometry(0.3, 0.065, 8, 32), '#f4f6ff'); add(f, new THREE.TorusGeometry(0.2, 0.028, 6, 12, 1.1), '#7ff0ff').rotation.z = 1.75; rod(f, '#d9793f', [0.23, -0.23, 0], [0.52, -0.52, 0], 0.085); });
  return { G, tick(u) {
    const x = kf(u, [[0.02, -0.45], [0.28, 0.2], [0.72, 0.2], [0.97, -0.45]]);
    const walk = env(u, 0.02, 0.06, 0.24, 0.3) + env(u, 0.72, 0.76, 0.93, 0.98), tip = env(u, 0.7, 0.76, 0.93, 0.98), ph = x * 13;
    const flat = S(0.31, 0.39, u) * (1 - S(0.66, 0.72, u));
    const sway = 0.09 * walk * sin(ph);
    T.position.x = x; shape(u, flat, sway);
    B.position.y = 0.05 * walk * Math.abs(sin(ph)) + 0.1 * bump(u, 0.68, 0.75) + 0.008 * wave(u, 4) * (1 - flat); B.rotation.z = 0.07 * walk * sin(ph);
    const one = env(u, 0.55, 0.59, 0.66, 0.69);
    const gx = kf(u, [[0.2, 0.95], [0.29, 0.9], [0.38, 0.35], [0.45, -0.15], [0.52, 0.5], [0.58, 0.95]]);
    const gy = kf(u, [[0.29, 1.55], [0.4, 1.12], [0.52, 1.18], [0.58, 1.55]]);
    glass([gx, gy, 0.5], S(0.19, 0.24, u) * (1 - S(0.54, 0.59, u)));
    holes.forEach(({ g, q, k }) => { g.position.y = 0.94 * (1 - 0.55 * flat) + 0.03; g.position.z = 0.49 * (1 + 0.2 * flat) + 0.015; const shut = flat * (k > 0 ? 1 - one : 1); const y = max(0.08, (1 - 0.92 * shut) * blink(u, 7, 0.1, 0.88)); g.scale.set(1 + 0.25 * flat * one * (k > 0), y * (1 + 0.2 * one * (k > 0)), 1); q.position.x = 0.04 * kf(u, [[0, 1], [0.3, 1], [0.34, 0], [0.5, -1], [0.56, -1], [0.6, 1], [0.66, 1], [0.7, -1], [0.95, 1]]) ; });
    toes.forEach(({ o, k }) => { const up = 0.13 * walk * max(0, k * sin(ph)); o.position.set(k * 0.26 + 0.05 * walk * k * cos(ph), 0.09 + up + 0.06 * tip * (1 - walk * 0.5), 0.55 * (1 - 0.3 * flat)); });
  } };
}

const lookEye = (p, x, y, z, r, white = PALE) => { const e = grp(p, x, y, z); ball(e, white, r, 0, 0, 0, 1, 1, 0.6); const pu = ball(e, INK, r * 0.48, 0, 0, r * 0.55, 1, 1, 0.6); return { e, look(dx, dy) { pu.position.set(dx * r * 0.5, dy * r * 0.5, r * 0.55); } }; };
function minute() {
  const { G, R } = stage(0.34); R.position.x = -0.2; const WD = '#a5643c', WD2 = '#6e3f26', BR = '#d9a441';
  const ck = grp(R, 0.62, 0, -0.35); ck.userData.detached = true; const clock = grp(ck); cone(clock, WD2, 0.24, 0.16, 0.1, 0, 0.05, 0); rod(clock, WD2, [0, 0.1, 0], [0, 0.34, 0], 0.05); const face = grp(clock, 0, 0.64, 0); ball(face, BR, 0.34, 0, 0, 0, 1, 1, 0.35); ball(face, PALE, 0.29, 0, 0, 0.05, 1, 1, 0.3); for (let i = 0; i < 4; i++) ball(face, INK, 0.028, sin(i * TAU / 4) * 0.23, cos(i * TAU / 4) * 0.23, 0.13);
  // the part of the face the hand jumped over while the door was shut
  const lost = (() => { const sh = new THREE.Shape(), at = (t) => PI / 2 - TAU * t; sh.moveTo(0, 0); sh.lineTo(cos(at(0.11)) * 0.275, sin(at(0.11)) * 0.275); sh.absarc(0, 0, 0.275, at(0.11), at(0.78), true); return add(face, new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false, curveSegments: 24 }), '#ff8a3d', 0, 0, 0.12); })();
  const hand = grp(face, 0, 0, 0.17); rod(hand, '#c0302a', [0, 0, 0], [0, 0.25, 0], 0.04, 0.02); ball(hand, INK, 0.05, 0, 0, 0);
  const D = grp(R); const feet = [-0.5, 0.5].map((x) => { const f = grp(D, x, 0.07, 0); ball(f, WD2, 0.13, 0, 0, 0.06, 1, 0.6, 1.4); return f; });
  const fr = grp(D); for (const x of [-0.5, 0.5]) bx(fr, WD, 0.13, 1.6, 0.15, x, 0.87, 0); bx(fr, WD, 1.18, 0.13, 0.18, 0, 1.67, 0);
  // the clock is the only one with a face, so the question is plainly its own
  const eyes = [-1, 1].map((k) => lookEye(face, k * 0.16, 0.38, 0.04, 0.13, '#ffffff'));
  const hinge = grp(fr, -0.44, 0, 0.05), leaf = grp(hinge); bx(leaf, '#c9824f', 0.88, 1.5, 0.08, 0.44, 0.85, 0); for (const y of [0.5, 1.2]) bx(leaf, WD2, 0.58, 0.46, 0.02, 0.44, y, 0.05); ball(leaf, BR, 0.075, 0.74, 0.84, 0.08);
  const glow = grp(fr, 0, 0.09, 0.14); bx(glow, '#fff1b0', 0.86, 0.05, 0.04, 0, 0, 0);
  const ask = hang(G, R, (f) => question(f, '#ffd23e'));
  return { G, tick(u) {
    const go = S(0.18, 0.34, u), back = S(0.66, 0.8, u), shut = S(0.36, 0.44, u) * (1 - S(0.56, 0.63, u)), x = L(L(-0.45, 0.82, go), -0.45, back);
    const walking = env(u, 0.18, 0.21, 0.31, 0.34) + env(u, 0.66, 0.69, 0.77, 0.8), steps = walking * wave(u, 25);
    D.position.set(x, 0, 0.6); feet[0].position.y = 0.07 + 0.14 * max(0, steps); feet[1].position.y = 0.07 + 0.14 * max(0, -steps);
    fr.position.y = 0.035 * walking * Math.abs(wave(u, 25)) + 0.012 * wave(u, 4); fr.rotation.z = 0.05 * steps + 0.035 * shut * wave(u, 30) * env(u, 0.44, 0.47, 0.52, 0.56);
    hinge.rotation.y = -1.95 * (1 - shut);
    const look = env(u, 0.1, 0.16, 0.3, 0.36), puzzled = env(u, 0.8, 0.83, 0.95, 0.99);
    eyes.forEach((q) => { q.look(-0.9 * look + puzzled * 0.8 * sin((u - 0.8) * TAU * 7), 0.5 * puzzled); q.e.scale.y = blink(u, 8, 0.05, 0.64, 0.97) * (1 + 0.15 * puzzled); });
    glow.scale.set(1, max(0.01, shut * (1 + 0.6 * wave(u, 16))), 1);
    const tick = u * TAU * 8, turns = (0.11 * S(0, 0.36, u) + 0.67 * S(0.45, 0.55, u) + 0.22 * S(0.66, 1, u));
    hand.rotation.z = -TAU * turns;
    show(lost, S(0.56, 0.6, u) * (1 - S(0.9, 0.99, u)) * (1 + 0.05 * wave(u, 20)));
    ask([0.62, 1.93 + 0.05 * wave(u, 6), -0.35], pop(0.8, 0.99, u, 0.08));
    const lostk = env(u, 0.82, 0.86, 0.94, 0.98); clock.rotation.y = 0.45 * lostk * sin((u - 0.82) * TAU * 9); clock.rotation.z = 0.05 * sin(tick) * (1 - shut); clock.position.y = 0.14 * bump(u, 0.82, 0.88); ck.scale.setScalar(1.18);
  } };
}

sketch('held-moth-ring-2--sign', moth, 1.65, 1.36, 0, 6);
sketch('place-keeper-ring-2--sign', keeper, 1.32, 0.76, 0, 7);
sketch('b6-r2-stride-ring-2--sign', pacer, 1.36, 1.08, 0, 7);
sketch('b6-r2-press-ring-2--sign', sealer, 1.36, 1.02, 0, 6);
sketch('magpie-ring-2--sign', magpie, 1.68, 0.98, 0, 7);
sketch('shutting-tap-smram--sign', tap, 1.55, 1.14, 0, 7);
sketch('obliging-stamp-smram--sign', stamper, 1.3, 0.9, 0, 7);
sketch('dust-sheet-smram--sign', drape, 1.25, 0.82, 0, 7);
sketch('missing-minute-smram--sign', minute, 1.55, 1.14, 0, 8);

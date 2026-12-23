// Set c12: barreleye (ring-1), slime mould (internet), Hallucigenia (libraries), iron snail (cmos).
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';

// ---- shared parts
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(Math.PI * S(a, b, u)) ** 2;
const frac = (v) => v - floor(v);
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
/** a rod of length 1 whose two ends are placed every picture */
const link = (p, c, r, r2 = r, seg = 8) => add(p, new THREE.CylinderGeometry(r2, r, 1, seg), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
/** grows or shrinks a thing that comes and goes */
const show = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const loose = (o) => { o.userData.detached = true; return o; };
/** an eye: white ball, dark pupil looking towards `dir`, a glint */
function eye(p, r, x, y, z, dir = [0.6, 0, 0.8]) { const g = grp(p, x, y, z), d = new THREE.Vector3(...dir).normalize(); ball(g, '#ffffff', r, 0, 0, 0); ball(g, INK, r * 0.55, d.x * r * 0.62, d.y * r * 0.62, d.z * r * 0.62); ball(g, '#ffffff', r * 0.16, d.x * r * 1.12 - 0.01, d.y * r * 1.12 + r * 0.22, d.z * r * 1.12); return g; }

// ---------------------------------------------------------------- barreleye
function barreleye() {
  const G = new THREE.Group(), F = grp(G);
  const BODY = '#8a4a6a', BELLY = '#b56e82', FIN = '#d98a7c', GLASS = '#5f93ad', RIM = '#e6fbff', EYE = '#55f08a';
  // body and tail
  const trunk = grp(F);
  ball(trunk, BODY, 0.34, -0.3, 0.0, 0, 1.3, 0.92, 0.82);
  ball(trunk, BELLY, 0.27, -0.2, -0.1, 0, 1.3, 0.7, 0.93);
  const stalk = grp(trunk, -0.66, 0.01, 0); ball(stalk, BODY, 0.17, -0.02, 0, 0, 1.4, 0.8, 0.6);
  const tail = grp(stalk, -0.18, 0, 0);
  ball(tail, FIN, 0.14, -0.1, 0.09, 0, 1.25, 0.8, 0.22).rotation.z = -0.55; ball(tail, FIN, 0.14, -0.1, -0.09, 0, 1.25, 0.8, 0.22).rotation.z = 0.55; ball(tail, FIN, 0.11, -0.04, 0, 0, 1, 1, 0.25);
  const dorsal = add(trunk, new THREE.ConeGeometry(0.15, 0.27, 6), FIN, -0.45, 0.36, 0); dorsal.scale.z = 0.25; dorsal.rotation.z = 0.7;
  const fins = [1, -1].map((s) => { const g = grp(trunk, -0.12, -0.14, s * 0.27); const f = ball(g, FIN, 0.19, -0.14, -0.05, s * 0.05, 1.2, 0.28, 0.75); f.rotation.z = 0.35; return g; });
  // head: chin below, clear dome above (only its far wall is painted, so what is inside shows)
  ball(F, BODY, 0.29, 0.22, -0.11, 0, 1.3, 0.66, 0.92);
  ball(F, BELLY, 0.15, 0.5, -0.11, 0, 1.3, 0.7, 0.9);
  const jaw = grp(F, 0.36, -0.17, 0); ball(jaw, BELLY, 0.13, 0.2, -0.035, 0, 1.4, 0.45, 0.95);
  const mouth = ball(F, INK, 0.13, 0.64, -0.14, 0, 0.8, 1, 1);
  const glass = m(GLASS).clone(); glass.side = THREE.BackSide;
  const dome = add(F, new THREE.SphereGeometry(0.41, 24, 16), GLASS, 0.2, 0.12, 0); dome.material = glass; dome.scale.set(1.12, 0.96, 0.95);
  const arc = (a0, a1, rr, r, z = 0, c = RIM) => tube(F, c, Array.from({ length: 9 }, (_, i) => { const a = L(a0, a1, i / 8); return [0.2 + cos(a) * 0.41 * 1.12 * rr, 0.12 + sin(a) * 0.41 * 0.96 * rr, z]; }), r);
  arc(0.02, 2.55, 1.0, 0.022);
  arc(1.2, 1.9, 0.82, 0.016, 0.29); arc(0.75, 0.9, 0.82, 0.016, 0.29);
  arc(1.2, 1.9, 0.82, 0.016, -0.29); arc(0.75, 0.9, 0.82, 0.016, -0.29);
  // the two tube eyes, turning about their roots
  const eyes = [1, -1].map((s) => { const g = grp(F, 0.19, 0.05, s * 0.155); g.scale.setScalar(1.18);
    add(g, new THREE.CylinderGeometry(0.095, 0.07, 0.21, 12), '#1f9a63', 0, 0.09, 0);
    ball(g, EYE, 0.115, 0, 0.2, 0, 1, 0.82, 1);
    ball(g, INK, 0.05, 0, 0.29, 0, 1, 0.55, 1); ball(g, '#ffffff', 0.025, 0.04, 0.3, s * 0.05);
    return g; });
  const lids = eyes.map((g) => loose(ball(g, '#1f9a63', 0.118, 0, 0.21, 0, 1, 0.84, 1)));
  // supper: a glowing scrap drifting down
  const food = loose(grp(G)), morsel = grp(food); morsel.scale.setScalar(1.35); ball(morsel, '#ffd35a', 0.085, 0, 0, 0); ball(morsel, '#fff3c0', 0.035, 0.03, 0.035, 0.06);
  const bits = [0, 1, 2].map((i) => ball(morsel, '#ff9b4a', 0.035, cos(i * 2.1) * 0.11, sin(i * 2.1) * 0.11, 0));
  const bubbles = [0, 1, 2].map(() => loose(ball(G, '#cfefff', 0.04, 0, 0, 0)));
  const Y0 = 0.62;
  return { G, tick(u) {
    const bob = 0.035 * sin(u * TAU * 2), lunge = env(u, 0.56, 0.66, 0.74, 0.9), back = bump(u, 0.5, 0.6);
    F.position.set(-0.04 + 0.24 * lunge - 0.06 * back, Y0 + bob - 0.1 * lunge, 0);
    F.rotation.z = -0.06 * lunge + 0.02 * sin(u * TAU * 2 - 1);
    const beat = sin(u * TAU * 6) * (0.22 + 0.25 * lunge);
    stalk.rotation.y = beat * 0.7; tail.rotation.y = sin(u * TAU * 6 - 1) * 0.4;
    fins.forEach((g, i) => { g.rotation.x = (i ? -1 : 1) * (0.25 * sin(u * TAU * 4) + 0.1); g.rotation.z = 0.15 * sin(u * TAU * 4 - 1); });
    // the scrap: in from above, down in front of the nose, into the mouth
    const d = S(0.1, 0.55, u), eat = S(0.58, 0.66, u), swallow = S(0.66, 0.72, u);
    const e = 1 - d; // a curve that stays outside the dome
    let fx = 0.55 * e * e + 2.45 * d * e + 0.99 * d * d, fy = 1.48 * e * e + 2.7 * d * e + 0.5 * d * d;
    const mx = F.position.x + 0.62, my = F.position.y - 0.16;
    fx = L(fx, mx + 0.13, eat) - 0.2 * swallow; fy = L(fy, my - 0.01, eat);
    food.position.set(fx, fy, 0); show(food, S(0.08, 0.18, u) * (1 - 0.25 * eat) * (1 - S(0.71, 0.73, u)));
    bits.forEach((b, i) => { const a = i * 2.1 + u * TAU * 3; b.position.set(cos(a) * 0.12, sin(a) * 0.12, 0); show(b, 1 - eat); });
    // eyes: up, following the scrap round to the front, then up again
    const ex = F.position.x + 0.19, ey = F.position.y + 0.06, want = clamp(Math.atan2(fx - ex, fy - ey), 0, 1.62);
    const follow = env(u, 0.1, 0.2, 0.7, 0.86), turn = L(0.06 * sin(u * TAU * 3), want, follow);
    eyes.forEach((g) => { g.rotation.z = -turn; });
    const blink = bump(u, 0.93, 0.98) + bump(u, 0.75, 0.84);
    lids.forEach((o) => show(o, blink));
    const open = env(u, 0.52, 0.6, 0.69, 0.74), chew = env(u, 0.74, 0.77, 0.83, 0.87) * max(0, sin((u - 0.74) * TAU * 16));
    jaw.rotation.z = -0.8 * open - 0.15 * chew; show(mouth, open); mouth.scale.set(0.8, 1, 1).multiplyScalar(max(0.001, open));
    bubbles.forEach((b, i) => { const k = frac((u - 0.72) * 3.2 - i * 0.16), on = env(u, 0.7 + i * 0.04, 0.74 + i * 0.04, 0.88, 0.94);
      b.position.set(mx + 0.06 + 0.1 * i + 0.04 * sin(k * 9), my + 0.08 + k * 0.6, 0); show(b, on * env(k, 0, 0.15, 0.7, 0.95)); });
  } };
}
sketch('barreleye-ring-1', barreleye, 0.92, 0.76, 0, 6);

// ---------------------------------------------------------------- slime mould
function slime() {
  const G = new THREE.Group();
  const Y = '#ffd21f', Y2 = '#f0a800', HI = '#fff08a';
  const body = grp(G), skin = grp(body);
  const dome = ball(skin, Y, 0.4, 0, 0.29, 0, 1.12, 0.86, 1);
  const feet = [0.2, 1.25, 2.35, 3.3, 4.25, 5.35].map((a) => ({ a, o: ball(body, Y, 0.15, 0, 0, 0) }));
  const spots = [[-0.2, 0.55, 0.19, 0.055], [-0.05, 0.63, -0.02, 0.07], [-0.3, 0.35, 0.3, 0.045]].map(([x, y, z, r]) => ball(skin, Y2, r, x, y, z));
  const eyes = [eye(skin, 0.115, 0.04, 0.55, 0.33, [0.45, 0.05, 0.9]), eye(skin, 0.115, 0.3, 0.52, 0.25, [0.6, 0.05, 0.8])];
  // closed eyes are a dark arched line where the eye was
  const lids = [[0.04, 0.55, 0.335, 0.45, 0.9], [0.3, 0.52, 0.255, 0.6, 0.8]].map(([x, y, z, dx, dz]) => { const g = grp(skin, x + dx * 0.075, y, z + dz * 0.075); g.rotation.y = Math.atan2(dx, dz); tube(g, INK, [[-0.085, -0.02, -0.02], [0, 0.035, 0.012], [0.085, -0.02, -0.02]], 0.022); return g; });
  const smile = tube(skin, INK, [[0.16, 0.37, 0.415], [0.23, 0.335, 0.405], [0.31, 0.36, 0.37]], 0.018);
  // feelers: chains of beads that overlap, each ending in a little fan
  const feeler = () => { const g = grp(G), n = 24, beads = Array.from({ length: n }, () => ball(g, Y, 0.1, 0, 0, 0)), tip = grp(g); ball(tip, Y, 0.105, 0, 0, 0); const toes = [-1, 0, 1].map((k) => ball(tip, HI, 0.055, 0, 0, 0)); return { beads, tip, toes }; };
  const R = feeler(), Lf = feeler();
  const lay = (f, a, b, c, grow, thick, pulse, u) => {
    const n = f.beads.length;
    const at = (s) => [0, 1, 2].map((i) => (1 - s) * (1 - s) * a[i] + 2 * s * (1 - s) * b[i] + s * s * c[i]);
    f.beads.forEach((o, i) => { const s = i / (n - 1) * grow, p = at(s), w = 1 + pulse * 0.45 * max(0, sin(TAU * (i / 8 + u * 14))) ** 2; o.position.set(...p); o.scale.setScalar(L(1.15, 0.7, i / (n - 1)) * thick * w * (0.4 + 0.6 * S(0, 0.15, grow))); o.visible = grow > 0.02; });
    const p = at(grow), q = at(max(0, grow - 0.05)), h = Math.atan2(p[2] - q[2], p[0] - q[0]);
    f.tip.position.set(...p); show(f.tip, S(0, 0.25, grow) * L(1, thick, 0.5));
    f.toes.forEach((o, i) => { const an = h + (i - 1) * 0.9 + 0.2 * sin(u * TAU * 9 + i * 2); o.position.set(cos(an) * 0.13, i === 1 ? 0.02 : -0.01, sin(an) * 0.13); });
  };
  // a rolled oat: thin, ragged at the edge, flecked
  const oat = loose(grp(G)), oatIn = grp(oat); oatIn.rotation.x = 0.22;
  const ragged = new THREE.Shape(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU, k = i % 2 ? 0.86 : 1.06; return new THREE.Vector2(cos(a) * 0.22 * k, sin(a) * 0.16 * k); }));
  const flake = add(oatIn, new THREE.ExtrudeGeometry(ragged, { depth: 0.035, bevelEnabled: false }), '#f6ead0', 0, 0.02, 0); flake.rotation.x = -Math.PI / 2;
  tube(oatIn, '#c8a46c', [[-0.15, 0.062, 0], [0, 0.064, 0.015], [0.15, 0.062, 0]], 0.012);
  [[-0.07, 0.07], [0.08, -0.06], [0.05, 0.08], [-0.1, -0.05]].forEach(([x, z]) => ball(oatIn, '#a98450', 0.017, x, 0.058, z, 1, 0.4, 1));
  const D = 0.74;
  const drips = Array.from({ length: 8 }, () => { const g = loose(grp(G)); ball(g, '#6f7f9e', 0.055, 0, 0, 0, 1.6, 0.35, 1); return g; });
  const START = -0.08;
  return { G, tick(u) {
    const go = S(0.6, 0.8, u), cam = D * S(0.77, 0.99, u), x = START + D * go - cam, ox = START + D + 0.04 - cam;
    const moving = bump(u, 0.6, 0.82) + bump(u, 0.82, 0.98) * 0.4, gulp = bump(u, 0.74, 0.86), br = sin(u * TAU * 4);
    body.position.set(x, 0, 0);
    skin.scale.set(1 + 0.14 * moving + 0.13 * gulp - 0.015 * br, 1 - 0.1 * moving + 0.12 * bump(u, 0.82, 0.92) + 0.02 * br, 1 + 0.06 * gulp);
    feet.forEach(({ a, o }, i) => { const w = sin(u * TAU * 5 + i * 1.7); o.position.set(cos(a) * (0.37 + 0.035 * w + 0.07 * moving * max(0, -cos(a))), 0.085, sin(a) * (0.31 + 0.025 * w)); o.scale.set(1.15, 0.58, 1); });
    // eyes look towards the oat, and close with joy while eating
    const happy = env(u, 0.79, 0.83, 0.9, 0.95), blink = bump(u, 0.01, 0.11) + bump(u, 0.47, 0.57);
    const shut = clamp(happy + blink);
    eyes.forEach((o) => { loose(o); o.scale.set(1, max(0.03, 1 - shut), 1); o.visible = shut < 0.96; }); lids.forEach((o) => show(o, S(0.0, 1.0, shut)));
    smile.scale.set(1, 1, 1);
    // the flake drops in; the feeler hauls it up onto the front of the body, where it sinks in
    const fall = S(0.02, 0.13, u), hop = 0.14 * bump(u, 0.13, 0.19), haul = S(0.62, 0.74, u), sink = S(0.77, 0.88, u);
    oat.position.set(L(L(ox, x + 0.26, haul), x + 0.16, sink), L(L(L(1.2, 0.015, fall * fall) + hop, 0.13, haul), 0.2, sink), L(L(0.08, 0.5, haul), 0.22, sink));
    show(oat, S(0.015, 0.06, u) * (1 - S(0.87, 0.9, u))); oat.rotation.set(0.95 * haul, 0.35 * sink, (1 - fall) * 1.2 + 0.25 * sink);
    // both feel along the ground; the left finds nothing and draws back, then the right thickens
    const gr = S(0.14, 0.38, u) * (1 - S(0.6, 0.72, u)), found = S(0.48, 0.58, u) * (1 - S(0.78, 0.86, u)), pulse = env(u, 0.49, 0.55, 0.72, 0.8);
    const rEnd = [ox - 0.2 - 0.3 * haul, 0.09, 0.1];
    lay(R, [x + 0.3, 0.14, 0.1], [(x + 0.3 + rEnd[0]) / 2, 0.3 - 0.12 * found, 0.18], rEnd, gr, 0.85 + 0.6 * found, pulse, u);
    const gl = S(0.14, 0.3, u) * (1 - S(0.37, 0.48, u)), sniff = env(u, 0.24, 0.28, 0.35, 0.39), a = sin((u - 0.24) * TAU * 9) * sniff;
    lay(Lf, [x - 0.3, 0.14, 0.05], [x - 0.66, 0.2, 0.22], [x - 0.88 + 0.05 * a, 0.09 + 0.07 * Math.abs(a), 0.24 + 0.16 * a], gl, 1.0 - 0.25 * S(0.37, 0.45, u), 0, u);
    drips.forEach((g, i) => { const P = D / 2, x2 = frac((i * P - cam) / (8 * P) + 10) * 8 * P - 2.0; g.position.set(x2, 0.02, i % 2 ? 0.58 : -0.52); show(g, env(x2, -0.9, -0.68, 0.62, 0.84)); });
  } };
}
sketch('slime-mould-internet', slime, 0.96, 0.46, 0, 7);

// ---------------------------------------------------------------- Hallucigenia
function hallucigenia() {
  const G = new THREE.Group(), B = grp(G);
  const SKIN = '#d38be0', SKIN2 = '#a85fc0', BONE = '#fff0c2';
  const HL = 0.42, HS = 0.62, N = 6, XS = Array.from({ length: N }, (_, i) => -0.5 + i * 0.19);
  for (let i = 0; i < 17; i++) { const x = -0.62 + i * 0.074; ball(B, i % 4 < 2 ? SKIN : SKIN2, 0.125 - 0.04 * S(-0.3, -0.62, -(-x)) * 0 - 0.05 * S(0.45, 0.62, -x), x, 0, 0); }
  ball(B, SKIN, 0.065, -0.7, 0.01, 0);
  // neck and head: two eyes and a round little mouth
  const neck = grp(B, 0.56, 0.0, 0);
  for (let i = 0; i < 5; i++) ball(neck, SKIN, 0.09, 0.05 + i * 0.055, i * 0.028, 0);
  const head = grp(neck, 0.35, 0.16, 0); head.scale.setScalar(1.2);
  ball(head, SKIN, 0.155, 0, 0, 0, 1.12, 0.95, 1);
  const eyes = [1, -1].map((s) => eye(head, 0.066, 0.13, 0.075, s * 0.074, [0.75, 0, 0.65]));
  const lids = [1, -1].map((s) => ball(head, SKIN2, 0.074, 0.132, 0.077, s * 0.076));
  const lip = add(head, new THREE.TorusGeometry(0.05, 0.022, 8, 14), BONE, 0.172, -0.035, 0); lip.rotation.y = Math.PI / 2;
  ball(head, INK, 0.042, 0.158, -0.035, 0, 0.5, 1, 1);
  // six pairs of spines on the back, six pairs of soft legs below
  const spines = [], legs = [];
  XS.forEach((x, i) => [1, -1].forEach((s) => {
    spines.push({ x, i, s, o: link(B, BONE, 0.042, 0.009, 6), cap: ball(B, BONE, 0.022, 0, 0, 0), base: ball(B, SKIN2, 0.055, x, 0.095, s * 0.07) });
    legs.push({ x, i, s, o: link(B, SKIN, 0.05, 0.034), foot: ball(B, SKIN2, 0.047, 0, 0, 0) });
  }));
  const D = 0.5, STRIDE = D / 2, BETA = 0.65, v = new THREE.Vector3();
  const gait = (s, ph) => { const p = frac(s / STRIDE + ph); if (p < BETA) return [STRIDE * BETA * (0.5 - p / BETA), 0]; const q = (p - BETA) / (1 - BETA); return [STRIDE * BETA * (-0.5 + q * q * (3 - 2 * q)), sin(Math.PI * q)]; };
  const pose = (u) => {
    const fwd = S(0.01, 0.24, u), bwd = S(0.56, 0.75, u);
    const x = -D / 2 - 0.13 + D * (fwd - bwd);
    const k1 = S(0.355, 0.49, u), k2 = S(0.835, 0.97, u), on = k1 - k2; // 0 on its legs, 1 on its spines
    // two swings to work up to it, bigger the second time, then over
    const rock = (a) => { const w = env(u, a, a + 0.02, a + 0.095, a + 0.115); return w * sin((u - a) / 0.1 * TAU * 1.5) * L(0.28, 0.6, S(a, a + 0.09, u)); };
    const sway = rock(0.245) + rock(0.735), roll = Math.PI * (k1 + k2) - sway;
    const jump = bump(u, 0.34, 0.505) + bump(u, 0.82, 0.985), crouch = bump(u, 0.31, 0.365) + bump(u, 0.79, 0.845), land = bump(u, 0.49, 0.54) + bump(u, 0.965, 0.999);
    const rebound = bump(u, 0.54, 0.575);
    const wL = env(u, 0.0, 0.04, 0.22, 0.25), wS = env(u, 0.55, 0.58, 0.73, 0.76);
    const tot = wS * sin((bwd * D) / STRIDE * TAU);
    const y = L(HL, HS, on) + 0.45 * jump - 0.11 * crouch - 0.12 * land + 0.05 * rebound + 0.012 * wL * sin((fwd * D) / STRIDE * TAU * 2) + 0.012 * sin(u * TAU * 6);
    return { x, y, roll, sway, fwd, bwd, on, wL, wS, tot, jump, land };
  };
  return { G, tick(u) {
    const P = pose(u);
    B.position.set(P.x + 0.0, P.y, 0); B.rotation.set(P.roll, 0, 0.085 * P.tot + 0.4 * P.sway, 'ZYX'); // the seesaw shows from the side, where the roll barely does
    eyes.forEach((o) => { o.rotation.x = -P.roll; });
    G.updateMatrixWorld(true);
    const groundL = (1 - S(0.355, 0.39, u) + S(0.49, 0.53, u) * 0) * 1, footDown = 1 - clamp(env(u, 0.35, 0.39, 0.5, 0.54) + env(u, 0.84, 0.88, 0.99, 1.0));
    // legs-down stretch of the loop: feet hold the floor; spines-down stretch: spine tips do
    const legsOn = (1 - S(0.34, 0.37, u)) + S(0.97, 0.995, u), spinesOn = env(u, 0.485, 0.505, 0.822, 0.85);
    const set = (tipLocal, wx, wy, wz, k) => { if (k <= 0) return tipLocal; v.set(wx, wy, wz); B.worldToLocal(v); return [L(tipLocal[0], v.x, k), L(tipLocal[1], v.y, k), L(tipLocal[2], v.z, k)]; };
    legs.forEach((g) => {
      const ph = g.i * 0.34 + (g.s > 0 ? 0 : 0.5), [off, lift] = gait(P.fwd * D, ph);
      const dx = off * P.wL, air = P.jump * 0.1, wig = P.on * 0.09 * sin(u * TAU * 9 + g.i + g.s);
      const rest = [g.x + wig + 0.08 * P.jump * sin(u * TAU * 14 + g.i), -HL + 0.047 + air, g.s * 0.17];
      const tip = set(rest, P.x + g.x + dx, 0.047 + 0.12 * lift * P.wL, g.s * 0.17, clamp(legsOn));
      place(g.o, [g.x, -0.07, g.s * 0.07], tip); g.foot.position.set(...tip);
    });
    spines.forEach((g) => {
      const ph = g.i * 0.34 + (g.s > 0 ? 0 : 0.5), [off, lift] = gait(P.bwd * D, ph);
      const lean = (g.i - 2.5) * 0.045, root = [g.x, 0.09, g.s * 0.07];
      const rest = [g.x + lean, HS - 0.022, g.s * 0.24];
      // world z is flipped while it is rolled over
      const tip = set(rest, P.x + g.x + lean - off * P.wS, 0.022 + 0.13 * lift * P.wS, -g.s * 0.24, spinesOn);
      place(g.o, root, tip); g.cap.position.set(...tip);
    });
    neck.rotation.z = 0.12 * sin(u * TAU * 3) * (1 - P.jump) - 0.3 * (bump(u, 0.31, 0.37) + bump(u, 0.79, 0.85)) + 0.3 * (bump(u, 0.54, 0.62) - 0.4 * P.wS);
    head.rotation.y = 0.45 * (bump(u, 0.52, 0.57) + bump(u, 0.975, 1.0));
    const blink = clamp(bump(u, 0.11, 0.15) + bump(u, 0.6, 0.65) + bump(u, 0.68, 0.72));
    lids.forEach((o) => show(o, blink));
  } };
}
sketch('hallucigenia-libraries', hallucigenia, 0.99, 0.67, 0, 8);

// ---------------------------------------------------------------- iron snail
function ironSnail() {
  const G = new THREE.Group(), N = grp(G);
  const FLESH = '#f0c8a0', SHELL = '#3f4468', STRIPE = '#e8932f';
  const foot = grp(N); ball(foot, FLESH, 0.2, 0.0, 0.17, 0, 3.25, 0.85, 1.45);
  // the shell: a big whorl and a small one, with a spiral stripe on each side
  const home = grp(N), C = [-0.1, 0.62, 0], A = [0.45, 0.42, 0.33];
  ball(home, SHELL, 1, C[0], C[1], C[2], ...A);
  ball(home, SHELL, 0.21, -0.45, 0.72, 0, 1.1, 1, 0.9);
  ball(home, STRIPE, 0.075, -0.66, 0.78, 0);
  [1, -1].forEach((s) => { const pts = []; for (let i = 0; i <= 44; i++) { const t = i / 44, a = -0.5 + t * TAU * 1.85, rr = 0.87 * (1 - 0.82 * t); const px = cos(a) * rr, py = sin(a) * rr; pts.push([C[0] + px * A[0] - 0.02, C[1] + py * A[1], s * (A[2] * Math.sqrt(max(0, 1 - px * px - py * py)) + 0.004)]); } tube(home, STRIPE, pts, 0.026); });
  // head with two eyes on stalks and two short feelers
  const head = grp(N, 0.52, 0.27, 0); ball(head, FLESH, 0.17, 0.06, 0, 0, 1.15, 0.95, 1);
  const stalks = [1, -1].map((s) => ({ s, rod: link(head, FLESH, 0.042, 0.034), eye: eye(head, 0.085, 0, 0, 0, [0.6, 0, 0.8]), feel: link(head, FLESH, 0.028, 0.02) }));
  // iron armour: three staggered rows of small pointed plates wrap the sides and tail like roof tiles
  const scales = [], IRON = '#4a5165', EDGE = '#aab4ca', RUST = '#8c5540';
  const shield = (w, l, depth) => new THREE.ExtrudeGeometry(new THREE.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, -l * 0.52], [w * 0.22, -l * 0.9], [0, -l], [-w * 0.22, -l * 0.9], [-w / 2, -l * 0.52]].map((q) => new THREE.Vector2(...q))), { depth, bevelEnabled: false });
  const rim = shield(0.215, 0.23, 0.012), face = shield(0.165, 0.185, 0.012);
  // points at equal steps round the foot's outline, leaving the front open for the head
  const ring = (() => { const pts = [], n = 400, T0 = 0.55, T1 = TAU - 0.55; let len = 0, px, pz; for (let i = 0; i <= n; i++) { const t = L(T0, T1, i / n), x = 0.65 * cos(t), z = 0.29 * sin(t); if (i) len += Math.hypot(x - px, z - pz); px = x; pz = z; pts.push([len, x, z]); } return { len, at: (d) => { const q = pts.find((e) => e[0] >= d) ?? pts[n]; const nx = q[1] / (0.65 * 0.65), nz = q[2] / (0.29 * 0.29), k = Math.hypot(nx, nz); return [q[1], q[2], nx / k, nz / k]; } }; })();
  const STEP = ring.len / 11;
  // the iron hem the plates hang from: from the foot's back out to each row of roots
  { const N0 = 48, pos = [], idx = [], rows = [[0.5, 0.34, 0], [1, 0.31, 0.04], [1, 0.22, 0.006]];
    for (let i = 0; i <= N0; i++) { const [x, z, nx, nz] = ring.at(ring.len * i / N0); rows.forEach(([k, y, o]) => pos.push(x * k + nx * o, y, z * k + nz * o)); }
    for (let i = 0; i < N0; i++) for (let j = 0; j < 2; j++) { const q = i * 3 + j; idx.push(q, q + 3, q + 1, q + 1, q + 3, q + 4); }
    const hem = new THREE.BufferGeometry(); hem.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hem.setIndex(idx); hem.computeVertexNormals(); add(N, hem, IRON); }
  [[0.22, 0.012, 0], [0.31, 0.046, 0.5]].forEach(([y, out, shift], row) => {
    for (let i = 0; i < 12 - (shift ? 1 : 0); i++) {
      const [x, z, nx, nz] = ring.at((i + shift) * STEP), r = out + (i % 2) * 0.007;
      const g = grp(N, x + nx * r, y, z + nz * r); g.rotation.y = Math.atan2(nx, nz);
      const tilt = grp(g); add(tilt, rim, EDGE); add(tilt, face, (i * 5 + row * 3) % 11 === 4 ? RUST : IRON, 0, -0.008, 0.008);
      scales.push({ g: tilt, i: (i + shift), side: nz });
    }
  });
  // a stone, the clang, and the ground going by
  const stone = loose(grp(G)); add(stone, new THREE.DodecahedronGeometry(0.18, 0), '#b9c0d6'); add(stone, new THREE.DodecahedronGeometry(0.1, 0), '#8d96b4', 0.11, 0.05, 0.06);
  const clang = loose(grp(G)); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.2; rod(clang, i % 2 ? '#fff2a8' : '#ffffff', [cos(a) * 0.17, sin(a) * 0.17, 0], [cos(a) * 0.34, sin(a) * 0.34, 0], 0.035, 0.012); }
  const glint = loose(grp(G)); rod(glint, '#ffffff', [-0.09, 0, 0], [0.09, 0, 0], 0.016); rod(glint, '#ffffff', [0, -0.09, 0], [0, 0.09, 0], 0.016);
  const dots = Array.from({ length: 10 }, (_, i) => loose(ball(G, '#6a648c', 0.035, 0, 0, 0, 1.5, 0.45, 1)));
  // how far it has crept: it stops while it hides
  const speed = (u) => 1 - env(u, 0.27, 0.33, 0.66, 0.76), M = 600, run = [0];
  for (let i = 0; i < M; i++) run.push(run[i] + speed((i + 0.5) / M));
  const P = 0.34, DIST = 4 * P, travelled = (u) => { const k = min(M - 1, floor(u * M)); return L(run[k], run[k + 1], u * M - k) / run[M] * DIST; };
  const HIT = 0.44, LIFT = HIT + 0.035, TOP = [-0.1, 1.085, 0.05]; // it rests on the shell from HIT to LIFT
  return { G, tick(u) {
    const s = travelled(u), go = speed(u), hide = env(u, 0.33, 0.41, 0.56, 0.68), peek = env(u, 0.56, 0.6, 0.63, 0.66);
    const squash = bump(u, HIT, HIT + 0.075), ring = u > HIT && u < 0.62 ? sin((u - HIT) * 160) * (1 - S(HIT, 0.56, u)) : 0;
    const step = sin((s / P) * TAU);
    N.position.set(0.06 + 0.02 * ring, 0, 0);
    foot.scale.set(1 + 0.025 * step * go - 0.04 * hide, 1 - 0.04 * step * go - 0.08 * squash, 1);
    home.position.set(0.012 * step * go, -0.11 * hide - 0.09 * squash + 0.012 * sin((s / P) * TAU - 1) * go, 0);
    home.rotation.z = 0.035 * ring + 0.02 * sin((s / P) * TAU - 1.6) * go;
    // head draws back under the shell, then one careful look
    const tuck = clamp(hide - 0.3 * peek);
    head.position.set(0.55 - 0.3 * tuck, 0.29 - 0.04 * tuck, 0);
    head.scale.setScalar(1 - 0.22 * tuck);
    const look = env(u, 0.27, 0.31, 0.34, 0.38);
    stalks.forEach((g) => {
      const up = 1 - hide + 0.75 * peek * (g.s > 0 ? 1 : 0.4), sway = sin(u * TAU * 3 + g.s);
      const e = [0.09 + 0.1 * up - 0.1 * look + 0.02 * sway, 0.07 + 0.34 * up + 0.04 * look, g.s * (0.1 + 0.05 * up)];
      place(g.rod, [0.08, 0.08, g.s * 0.08], e); g.eye.position.set(...e); loose(g.eye); show(g.eye, 1 - S(0.5, 0.95, hide - peek * (g.s > 0 ? 1 : 0.6)));
      place(g.feel, [0.2, -0.02, g.s * 0.07], [0.22 + 0.13 * up, -0.04 - 0.02 * up + 0.02 * sway, g.s * (0.09 + 0.07 * up)]);
    });
    // scales: a slow ripple as it creeps; all flare out together when the stone lands
    const flare = env(u, 0.35, 0.41, 0.54, 0.66);
    scales.forEach((c) => { const w = sin((s / P) * TAU + c.i * 0.7) * go; c.g.rotation.set(-(0.14 + 0.035 * w + 0.42 * flare + 0.1 * ring * flare), 0, -0.3 * c.side - 0.05 * w * c.side); });
    // the stone: falls on the shell, clangs off backwards, lies there and is left behind
    const fall = clamp((u - 0.34) / (HIT - 0.34)), fly = clamp((u - LIFT) / 0.12), past = travelled(u) - travelled(LIFT + 0.12);
    let sx = TOP[0], sy = TOP[1] - 0.09 * squash;
    if (u < HIT) sy = L(1.34, TOP[1], fall * fall);
    else if (u >= LIFT) { sx = L(TOP[0], -0.95, fly); sy = L(TOP[1] - 0.09, 0.16, fly * fly) + 0.3 * sin(Math.PI * fly) + 0.06 * bump(u, LIFT + 0.12, LIFT + 0.16); if (u > LIFT + 0.12) sx -= max(0, past) * 0.5; }
    stone.position.set(sx, sy, TOP[2] + 0.25 * fly); stone.rotation.z = u < HIT ? u * 6 : HIT * 6 + 5 * fly;
    show(stone, S(0.31, 0.36, u) * (1 - S(0.67, 0.75, u)));
    clang.position.set(TOP[0], TOP[1] - 0.17, 0.42); show(clang, bump(u, HIT - 0.012, HIT + 0.085)); clang.rotation.z = u * 3;
    const tw = bump(u, 0.8, 0.9), tw2 = bump(u, 0.12, 0.22);
    glint.position.set(tw > 0 ? 0.3 : -0.2, 0.28, 0.45); show(glint, tw + tw2);
    dots.forEach((o, i) => { const x = frac((i * P - s) / (10 * P) + 10) * 10 * P - 1.7; o.position.set(x, 0.02, i % 2 ? 0.42 : -0.45); show(o, env(x, -0.95, -0.75, 0.78, 0.96)); o.scale.multiply(VA.set(1.5, 0.45, 1)); });
  } };
}
sketch('iron-snail-cmos', ironSnail, 0.95, 0.63, 0, 6.5);

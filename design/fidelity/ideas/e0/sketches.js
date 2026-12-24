// Set e0: internet and browser, mended after the review of 2026-12-23. One body, one act, at most one kind of sign.
// G is turned to face the viewer in most of these (YAW), so x runs along the picture and z comes towards us.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { tick as tickSign, outline } from '../lib/signs.js';
const PI = Math.PI, YAW = 0.55;
// ---- motion
const lerp = (a, b, k) => a + (b - a) * k;
const env = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const hump = (a, b, u) => (u <= a || u >= b ? 0 : sin(PI * (u - a) / (b - a)) ** 2);
const kf = (u, ...k) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) v += (k[i][1] - k[i - 1][1]) * S(k[i - 1][0], k[i][0], u); return v; };
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.016, c + 0.016, u)), 0);
const settle = (a, b, u) => { const k = min(1, max(0, (u - a) / (b - a))); return 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; }; // overshoots, then rests
const frac = (v) => v - floor(v);
// ---- parts
const free = (o) => { o.userData.detached = true; return o; };
const show = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(max(0.001, k)); };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 8), c, x, y, z);
const eye = (p, x, y, z, r, look = 0.3) => { const g = grp(p, x, y, z), s = Math.sign(z) || 1; ball(g, PALE, r, 0, 0, 0); ball(g, INK, r * 0.62, r * look, 0, s * r * 0.55); return g; };
const arch = (p, x, y, z, ry, w) => { const g = grp(p, x, y, z); g.rotation.y = ry; tube(g, INK, [[-w, -w * 0.3, 0], [0, w * 0.45, 0], [w, -w * 0.3, 0]], 0.024); return g; };
// ---- pixel letters, middle at the group's origin; each row's runs are one bar, so there are no seams
const GLYPH = { S: '111 100 111 001 111', Y: '101 101 010 010 010', N: '1001 1101 1011 1001 1001', A: '010 101 111 101 101', C: '111 100 100 100 111', K: '101 101 110 101 101', I: '1 1 1 1 1', M: '10001 11011 10101 10001 10001', O: '111 101 101 101 111', T: '111 010 010 010 010', R: '110 101 110 101 101', B: '110 101 110 101 110', "'": '1 1 0 0 0', ' ': '00 00 00 00 00', 0: '111 101 101 101 111', 2: '111 001 111 100 111', 3: '111 001 111 001 111' };
function text(p, str, c, q, x = 0, y = 0, z = 0, d = 0.03) {
  const g = free(grp(p, x, y, z)), G5 = [...str].map((k) => GLYPH[k].split(' ')), W = G5.reduce((n, r) => n + r[0].length + 1, -1); let at = -W / 2;
  for (const r of G5) { r.forEach((row, j) => { for (const k of row.matchAll(/1+/g)) bx(g, c, k[0].length * q, q * 1.02, d, (at + k.index + k[0].length / 2) * q, (2 - j) * q, 0); }); at += r[0].length + 1; }
  return g;
}
function eyeS(p, r, x, y, z, dir = [0.6, 0, 0.8]) { const g = grp(p, x, y, z), d = new THREE.Vector3(...dir).normalize(); ball(g, '#ffffff', r, 0, 0, 0); ball(g, INK, r * 0.55, d.x * r * 0.62, d.y * r * 0.62, d.z * r * 0.62); ball(g, '#ffffff', r * 0.16, d.x * r * 1.12 - 0.01, d.y * r * 1.12 + r * 0.22, d.z * r * 1.12); return g; }
const L = lerp, away = (o, v) => { o.userData.detached = v; }, win = (a, b, u, e = 0.04) => S(a, a + e, u) * (1 - S(b - e, b, u));
// ================ internet: the echo hare
function hare() {
  const G = new THREE.Group(), R = grp(G), WH = '#f4f7ff', BLUE = '#3f8fe8';
  R.rotation.y = 0.4; const H = grp(R, -0.78, 0, 0), B = grp(H, 0, 0.5, 0);
  ball(B, WH, 0.4, -0.08, 0, 0, 1.25, 1, 0.95); ball(B, WH, 0.17, -0.62, 0.12, 0);
  const hd = grp(B, 0.4, 0.34, 0); ball(hd, WH, 0.3, 0, 0, 0); ball(hd, WH, 0.17, 0.2, -0.08, 0, 1.1, 0.8, 1); ball(hd, '#f08ca8', 0.055, 0.39, -0.05, 0);
  const eyes = [-1, 1].map((s) => eye(hd, 0.14, 0.08, s * 0.24, 0.085));
  const ears = [-1, 1].map((s) => { const e = grp(hd, -0.06, 0.22, s * 0.13); ball(e, WH, 0.11, 0, 0.3, 0, 0.75, 3.1, 0.9); ball(e, BLUE, 0.095, 0, 0.6, 0, 0.82, 1.5, 0.95); return { e, s }; });
  const haunch = [-1, 1].map((s) => ball(B, WH, 0.24, -0.3, -0.12, s * 0.27, 1.1, 1, 0.7));
  const hind = [-1, 1].map((s) => ({ s, o: ball(H, WH, 0.11, -0.16, 0.07, s * 0.29, 2.3, 0.7, 1) }));
  const fore = [-1, 1].map((s) => ({ s, leg: link(H, WH, 0.075), o: ball(H, WH, 0.09, 0.36, 0.06, s * 0.17, 1.4, 0.75, 1) }));
  // the other machine: a small computer on the snow, whose screen lights when the message arrives
  const M = grp(R, 1.3, 0, 0); M.rotation.y = -0.3; bx(M, '#c9ceb8', 0.52, 0.5, 0.34, 0, 0.42, 0); bx(M, '#8b917c', 0.2, 0.12, 0.2, 0, 0.13, 0); bx(M, '#c9ceb8', 0.46, 0.08, 0.36, 0, 0.04, 0);
  bx(M, '#16304f', 0.4, 0.34, 0.02, 0, 0.44, 0.175); const lit = bx(M, '#ffd23e', 0.4, 0.34, 0.03, 0, 0.44, 0.175); const face = [-1, 1].map((k) => bx(M, '#5fb4ff', 0.06, 0.1, 0.02, k * 0.09, 0.46, 0.19)), faceLit = [-1, 1].map((k) => bx(M, '#5a3a00', 0.06, 0.12, 0.02, k * 0.09, 0.46, 0.2));
  // three arcs that travel together: blue on the way there, gold on the way back
  const A = 0.8, wave = (c, flip) => [0, 1, 2].map(() => { const g = free(grp(R)), t = add(g, new THREE.TorusGeometry(0.42, 0.042, 8, 20, A * 2), c); t.rotation.z = (flip ? PI : 0) - A; return g; });
  const there = wave('#4aa8ff', 0), home = wave('#ffd23e', 1);
  return { G, tick(u) {
    const thump = env(0.1, 0.13, 0.15, 0.18, u), still = S(0.14, 0.2, u) * (1 - S(0.62, 0.66, u)), heard = env(0.64, 0.68, 0.9, 0.97, u);
    const hop = S(0.74, 0.86, u), air = sin(PI * hop), crouch = hump(0.69, 0.76, u) + hump(0.85, 0.92, u);
    H.position.y = 0.3 * air;
    B.position.y = 0.5 - 0.07 * crouch - 0.04 * thump + 0.012 * sin(u * TAU * 4) * (1 - still); B.rotation.z = 0.12 * sin(TAU * hop); B.scale.set(1 + 0.06 * crouch, 1 - 0.09 * crouch, 1);
    hd.rotation.y = -0.15 * still; hd.rotation.z = 0.1 * heard;
    ears.forEach(({ e, s }) => { let z = 0.35 + 0.08 * sin(u * TAU * 2 + s); z = L(z, 0.95, still); z = L(z, s > 0 ? -0.05 - 0.3 * hump(0.65, 0.7, u) : 0.7, heard); e.rotation.z = z + 0.3 * air; e.rotation.x = s * 0.16; });
    eyes.forEach((e) => { e.scale.y = blink(u, 0.04, 0.94); });
    hind.forEach(({ s, o }) => { o.position.set(-0.16 - 0.12 * air, 0.07 + (s > 0 ? 0.26 * hump(0.03, 0.13, u) : 0) + 0.02 * air, s * 0.29); o.rotation.z = -0.4 * air + (s > 0 ? 0.35 * hump(0.03, 0.13, u) : 0); });
    fore.forEach(({ s, leg, o }) => { o.position.set(0.36 + 0.08 * air, 0.065 + 0.08 * air, s * 0.17); place(leg, [o.position.x - 0.03, o.position.y, s * 0.17], [0.24, B.position.y - 0.14, s * 0.15]); });
    const run = (W, a, b, x0, x1) => W.forEach((g, i) => { const t = (u - a - i * 0.028) / (b - a); g.position.set(lerp(x0, x1, min(1, max(0, t))), 0.42, 0); show(g, S(0, 0.12, t) * (1 - S(0.88, 1, t)) * (1 - 0.2 * i)); });
    run(there, 0.13, 0.36, -0.55, 0.62); run(home, 0.43, 0.66, 1.4, 0.23);
    const k = env(0.35, 0.38, 0.68, 0.76, u), nod = hump(0.35, 0.43, u); lit.scale.set(max(0.001, k), max(0.001, k), 1); lit.visible = k > 0.02; faceLit.forEach((o) => { o.visible = k > 0.5; }); face.forEach((o) => { o.visible = k < 0.5; }); M.scale.set(1 + 0.08 * nod, 1 + 0.12 * nod, 1);
  } };
}
sketch('echo-hare-internet--rev', hare, 1.32, 0.98, 0, 6);

// ================ internet: the slime mould
function slime() {
  const G = new THREE.Group();
  const Y = '#ffd21f', Y2 = '#f0a800', HI = '#fff08a';
  const R0 = grp(G); R0.rotation.y = 0.45; const body = grp(R0), skin = grp(body);
  const dome = ball(skin, Y, 0.4, 0, 0.29, 0, 1.12, 0.86, 1);
  const feet = [0.2, 1.25, 2.35, 3.3, 4.25, 5.35].map((a) => ({ a, o: ball(body, Y, 0.15, 0, 0, 0) }));
  const spots = [[-0.2, 0.55, 0.19, 0.055], [-0.05, 0.63, -0.02, 0.07], [-0.3, 0.35, 0.3, 0.045]].map(([x, y, z, r]) => ball(skin, Y2, r, x, y, z));
  const eyes = [eyeS(skin, 0.115, 0.04, 0.55, 0.33, [0.45, 0.05, 0.9]), eyeS(skin, 0.115, 0.3, 0.52, 0.25, [0.6, 0.05, 0.8])];
  // closed eyes are a dark arched line where the eye was
  const lids = [[0.04, 0.55, 0.335, 0.45, 0.9], [0.3, 0.52, 0.255, 0.6, 0.8]].map(([x, y, z, dx, dz]) => { const g = grp(skin, x + dx * 0.075, y, z + dz * 0.075); g.rotation.y = Math.atan2(dx, dz); tube(g, INK, [[-0.085, -0.02, -0.02], [0, 0.035, 0.012], [0.085, -0.02, -0.02]], 0.022); return g; });
  const smile = tube(skin, INK, [[0.16, 0.37, 0.415], [0.23, 0.335, 0.405], [0.31, 0.36, 0.37]], 0.018);
  // feelers: chains of beads that overlap, each ending in a little fan
  const feeler = () => { const g = grp(R0), n = 44, beads = Array.from({ length: n }, () => ball(g, Y, 0.1, 0, 0, 0)), tip = grp(g); ball(tip, Y, 0.105, 0, 0, 0); const toes = [-1, 0, 1].map((k) => ball(tip, HI, 0.055, 0, 0, 0)); return { beads, tip, toes }; };
  const R = feeler(), Lf = feeler();
  /** lays a feeler along the points P as far as `grow` (0..1) */
  const lay = (f, P, grow, thick, col, u, pulse = 0) => {
    const c = new THREE.CatmullRomCurve3(P.map((q) => new THREE.Vector3(...q))), n = f.beads.length;
    f.beads.forEach((o, i) => { const s = i / (n - 1), w = 1 + 0.16 * pulse * max(0, sin(TAU * (i / 14 + u * 12))) ** 2; o.position.copy(c.getPointAt(s * grow)); o.scale.setScalar(max(0.001, lerp(1.1, 0.85, s) * thick * w)); o.visible = grow > 0.02; o.material = col; });
    const p = c.getPointAt(grow), q = c.getPointAt(max(0, grow - 0.04)), h = Math.atan2(p.z - q.z, p.x - q.x);
    f.tip.position.copy(p); show(f.tip, S(0.02, 0.15, grow) * thick); f.tip.children[0].material = col;
    f.toes.forEach((o, i) => { const an = h + (i - 1) * 0.9 + 0.2 * sin(u * TAU * 9 + i * 2); o.position.set(cos(an) * 0.13, 0, sin(an) * 0.13); });
  };
  // a rolled oat: thin, ragged at the edge, flecked
  const oat = free(grp(R0)), oatIn = grp(oat); oatIn.rotation.x = 0.22;
  const ragged = new THREE.Shape(Array.from({ length: 14 }, (_, i) => { const a = i / 14 * TAU, k = i % 2 ? 0.86 : 1.06; return new THREE.Vector2(cos(a) * 0.22 * k, sin(a) * 0.16 * k); }));
  const flake = add(oatIn, new THREE.ExtrudeGeometry(ragged, { depth: 0.035, bevelEnabled: false }), '#f6ead0', 0, 0.02, 0); flake.rotation.x = -Math.PI / 2;
  tube(oatIn, '#c8a46c', [[-0.15, 0.062, 0], [0, 0.064, 0.015], [0.15, 0.062, 0]], 0.012);
  [[-0.07, 0.07], [0.08, -0.06], [0.05, 0.08], [-0.1, -0.05]].forEach(([x, z]) => ball(oatIn, '#a98450', 0.017, x, 0.058, z, 1, 0.4, 1));
  const fresh = m(Y), dull = new THREE.MeshToonMaterial({ color: Y, gradientMap: fresh.gradientMap }), pale = new THREE.Color('#a08a5c'), gold = new THREE.Color(Y);
  return { G, tick(u) {
    const X = -0.82, FAR = 0.98, haul = S(0.64, 0.76, u), sink = S(0.78, 0.87, u), gulp = hump(0.76, 0.88, u), br = sin(u * TAU * 4), lean = hump(0.6, 0.78, u);
    body.position.set(X, 0, 0);
    skin.scale.set(1 + 0.08 * lean + 0.12 * gulp - 0.015 * br, 1 - 0.05 * lean + 0.1 * hump(0.82, 0.92, u) + 0.02 * br, 1 + 0.06 * gulp);
    feet.forEach(({ a, o }, i) => { const w = sin(u * TAU * 5 + i * 1.7); o.position.set(cos(a) * (0.37 + 0.025 * w), 0.085, sin(a) * (0.31 + 0.02 * w)); o.scale.set(1.15, 0.58, 1); });
    const shut = min(1, env(0.8, 0.84, 0.92, 0.96, u) + hump(0.03, 0.09, u));
    eyes.forEach((o) => { free(o); o.scale.set(1, max(0.03, 1 - shut), 1); o.visible = shut < 0.96; }); lids.forEach((o) => show(free(o), shut));
    const fall = S(0.02, 0.12, u), hop = 0.1 * hump(0.12, 0.18, u), ox = lerp(FAR, X + 0.5, haul);
    oat.position.set(lerp(ox, X + 0.2, sink), lerp(lerp(1.1, 0.03, fall * fall) + hop, 0.2, sink), lerp(lerp(0, 0.16, haul), 0.2, sink)); oat.rotation.set(0.5 * haul, 0.3 * sink, (1 - fall) * 1.2); show(oat, 1.35 * S(0.015, 0.06, u) * (1 - S(0.85, 0.89, u)));
    // two ways to the same flake: one straight, one round a wide bend. Both get there; the straight one thickens and pulls, the bent one dries up and shrinks back
    const won = S(0.46, 0.56, u) * (1 - S(0.76, 0.84, u)), gs = S(0.16, 0.32, u) * (1 - S(0.79, 0.86, u)), gl = S(0.16, 0.44, u) * (1 - S(0.56, 0.7, u)), dry = S(0.46, 0.56, u);
    lay(R, [[X + 0.25, 0.13, 0.02], [lerp(X + 0.6, X + 0.32, haul), 0.12, 0.02], [ox - 0.2, 0.1, lerp(0, 0.14, haul)]], gs, 0.75 + 0.75 * won, fresh, u, won * (1 - S(0.72, 0.76, u)));
    dull.color.copy(gold).lerp(pale, dry); lay(Lf, [[X + 0.12, 0.1, 0.2], [X + 0.2, 0.08, 0.75], [X + 0.65, 0.07, 1.15], [0.35, 0.07, 1.2], [0.85, 0.07, 0.8], [FAR + 0.02, 0.08, 0.22]], gl, 0.75 - 0.42 * dry, dull, u);
  } };
}
sketch('slime-mould-internet--rev', slime, 1.2, 0.36, 0, 7);

// the dog face: golden head, floppy brown ears, one brown patch over the right eye, black nose
function dogHead(p, x, y, z, k = 1) {
  const H = grp(p, x, y, z); H.scale.setScalar(k); const gold = '#e8a84a', brown = '#8a4b26';
  ball(H, gold, 0.25, 0, 0, 0); ball(H, '#f6d9a0', 0.15, 0.22, -0.07, 0, 1.35, 0.85, 1); ball(H, INK, 0.065, 0.42, -0.02, 0); ball(H, brown, 0.13, 0.13, 0.07, 0.15, 1, 1.1, 0.75);
  const eyes = [-1, 1].map((s) => eye(H, 0.19, 0.09, s * 0.22, 0.07));
  const ears = [-1, 1].map((s) => { const e = grp(H, -0.07, 0.15, s * 0.17); ball(e, brown, 0.13, -0.02, -0.13, s * 0.045, 0.85, 1.7, 0.55); return e; });
  const tongue = grp(H, 0.25, -0.17, 0); ball(tongue, '#f0607a', 0.07, 0.03, -0.03, 0, 1.1, 0.45, 0.8);
  return { H, ears, eyes, tongue };
}
// a dog: body shape differs per layer, the head is the same. Feet rest on y 0.
function dog({ len = 0.62, girth = 0.25, leg = 0.34, head = 1, fur = '#e8a84a', fluff = true, waist = false }) {
  const D = new THREE.Group(), I = grp(D, 0, 0.062 - girth * 0.05, 0), B = grp(I, 0, leg + girth * 0.6, 0);
  if (waist) { ball(B, fur, girth * 1.25, len * 0.28, 0.02, 0, 1.1, 1.05, 0.85); ball(B, fur, girth * 0.6, -len * 0.08, 0.06, 0, 2.4, 0.8, 0.8); ball(B, fur, girth * 0.85, -len * 0.45, 0.05, 0, 1, 1, 0.85); }
  else ball(B, fur, girth, 0, 0, 0, len / girth / 1.55, 1, 0.92);
  const hx = len * 0.55 + (waist ? 0.08 : 0), hy = girth + (waist ? 0.24 : 0.14);
  rod(B, fur, [len * 0.3, girth * 0.3, 0], [hx, hy, 0], girth * 0.55, girth * 0.42);
  const h = dogHead(B, hx + 0.03, hy + 0.06, 0, head);
  const legs = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([f, s]) => { const g = grp(I, f * len * 0.34, leg + girth * 0.35, s * girth * 0.6); rod(g, fur, [0, 0.02, 0], [0.02, -leg - girth * 0.3, 0], waist ? 0.065 : 0.09, waist ? 0.04 : 0.07); ball(g, '#f6d9a0', 0.08, 0.06, -leg - girth * 0.3, 0, 1.3, 0.75, 1); return { g, f, z: s * girth * 0.6, ph: f * s > 0 ? 0 : PI, y: leg + girth * 0.35 }; });
  const tail = grp(B, -len * (waist ? 0.55 : 0.5), girth * 0.2, 0); if (fluff) { tube(tail, fur, [[0, 0, 0], [-0.2, 0.1, 0], [-0.3, 0.34, 0]], 0.08); ball(tail, '#f6d9a0', 0.1, -0.31, 0.36, 0); } else tube(tail, fur, [[0, 0, 0], [-0.24, -0.02, 0], [-0.36, 0.2, 0]], 0.04);
  const stride = 2 * (leg + girth * 0.3); // ground covered by half a gait cycle = stride * sin(amp)
  return { D, B, h, legs, tail, stride, gait(dist, amp = 0.55, k = 1) { const p = PI * dist / (stride * sin(amp)); legs.forEach((l) => { l.g.rotation.z = amp * k * sin(p * 0.5 * 2 + l.ph); l.g.position.y = l.y + 0.05 * k * max(0, cos(p + l.ph)); }); return p; } };
}


// the hoop snake's head (all three snakes share it): big jaw, big amber-rimmed eyes standing up on both sides, red forked tongue
function snakeHead(p, col) {
  const H = grp(p); ball(H, col, 0.17, -0.01, 0, 0, 1.15, 0.95, 1.05);
  ball(H, col, 0.13, 0.17, 0.115, 0, 1.5, 0.55, 1.15); ball(H, '#f7e27a', 0.12, 0.16, -0.125, 0, 1.5, 0.48, 1.1); // upper and lower jaw, open around what it holds
  ball(H, '#7a1830', 0.08, 0.1, 0, 0, 0.8, 1, 1.3); for (const s of [-1, 1]) for (const t of [-1, 1]) cone(H, '#ffffff', 0.025, 0.07, 0.29, t * 0.055, s * 0.08).rotation.x = t > 0 ? PI : 0;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.13, s * 0.13); ball(e, '#ffb02e', 0.095, 0, 0, 0); ball(e, PALE, 0.07, 0.015, 0.005, s * 0.045); ball(e, INK, 0.043, 0.035, 0.005, s * 0.095); return e; });
  const tg = grp(H, 0.26, -0.02, 0); for (const s of [-1, 1]) rod(tg, '#e8415e', [-0.04, 0, 0], [0.15, 0, s * 0.06], 0.018);
  return { H, eyes, tg };
}
const chain = (p, n, c1, c2, r) => Array.from({ length: n }, (_, i) => ball(p, floor(i / 3) % 2 ? c2 : c1, r * (i > n - 9 ? 0.45 + 0.55 * (n - 1 - i) / 8 : 1), 0, 0, 0));



// ================ browser: the phishing angler
function angler() {
  const G = new THREE.Group(), A = grp(G, -0.45, 0.95, 0), skin = '#4b2f73', belly = '#6a4596';
  const hemi = (p, c, r, top, sx, sy, sz) => { const o = add(p, new THREE.SphereGeometry(r, 24, 12, 0, TAU, top ? 0 : PI / 2, PI / 2), c); o.scale.set(sx, sy, sz); return o; };
  const Up = grp(A, -0.45, 0, 0); hemi(Up, skin, 0.6, 1, 1.05, 0.95, 0.85).position.x = 0.45;
  const Lo = grp(A, -0.45, 0, 0); hemi(Lo, belly, 0.6, 0, 1.12, 0.85, 0.86).position.x = 0.47;
  for (const [g, y] of [[Up, 0.005], [Lo, -0.005]]) { const q = add(g, new THREE.CircleGeometry(0.58, 24), '#160a1c', 0.45, y, 0); q.rotation.x = PI / 2; q.scale.set(1.04, 0.83, 1); }
  for (let i = -5; i <= 5; i++) { const a = i * 0.26, x = 0.45 + 0.6 * cos(a), z = 0.49 * sin(a), hh = i % 2 ? 0.2 : 0.13; cone(Up, '#fbf7e8', 0.045, hh, x, -hh / 2, z).rotation.x = PI; if (i < 5) { const b = a + 0.13; cone(Lo, '#fbf7e8', 0.045, hh + 0.03, 0.47 + 0.64 * cos(b), hh / 2, 0.49 * sin(b)); } }
  const eyes = [-1, 1].map((s) => { const e = grp(Up, 0.73, 0.32, s * 0.38); ball(e, '#d8ff6a', 0.135, 0, 0, 0); ball(e, INK, 0.065, 0.07, -0.01, s * 0.09); return e; }); [-1, 1].forEach((s) => rod(Up, skin, [0.59, 0.49, s * 0.4], [0.87, 0.4, s * 0.43], 0.045));
  const dors = Array.from({ length: 5 }, (_, i) => { const g = grp(Up, 0.36 - i * 0.14, 0.53 - i * i * 0.012, 0); rod(g, '#c85ad0', [0, -0.03, 0], [-0.15, 0.27 - i * 0.02, 0], 0.04, 0.012); return g; });
  const tail = grp(A, -0.5, 0, 0); ball(tail, skin, 0.22, -0.07, 0, 0, 1.4, 0.8, 0.6); const fin = grp(tail, -0.3, 0, 0); for (const y of [-0.3, -0.1, 0.1, 0.3]) rod(fin, '#c85ad0', [0, 0, 0], [-0.3, y, 0], 0.055, 0.02);
  const fins = [-1, 1].map((s) => { const f = grp(A, -0.1, -0.2, s * 0.46); for (const d of [-0.16, 0, 0.14]) rod(f, '#c85ad0', [0, 0, 0], [-0.28, d - 0.05, s * 0.14], 0.045, 0.015); return { f, s }; });
  // the lure: a big padlock, gold body, tall grey shackle, keyhole, facing us
  const stalk = grp(G), lure = grp(G), lk = grp(lure); lk.rotation.y = 0.55; lk.scale.setScalar(1.12);
  bx(lk, '#ffc31e', 0.5, 0.4, 0.14, 0, -0.1, 0); bx(lk, '#ffe27a', 0.5, 0.06, 0.16, 0, 0.08, 0);
  for (const s of [-1, 1]) rod(lk, '#dfe6f8', [s * 0.15, 0.08, 0], [s * 0.15, 0.27, 0], 0.048); add(lk, new THREE.TorusGeometry(0.15, 0.048, 8, 20, PI), '#dfe6f8', 0, 0.27, 0);
  ball(lk, INK, 0.062, 0, -0.07, 0.07, 1, 1, 0.4); bx(lk, INK, 0.048, 0.13, 0.03, 0, -0.16, 0.074);
  const cur = grp(G); away(cur, true); const sp = new THREE.Shape(); sp.moveTo(0, 0); sp.lineTo(0, -0.36); sp.lineTo(0.09, -0.27); sp.lineTo(0.15, -0.4); sp.lineTo(0.22, -0.37); sp.lineTo(0.16, -0.24); sp.lineTo(0.27, -0.23); sp.lineTo(0, 0); add(cur, new THREE.ExtrudeGeometry(sp, { depth: 0.06, bevelEnabled: false }), '#ffffff');
  const HANG = [0.98, 1.36], P0 = new THREE.Vector3(1.5, 0.6, 0.24), BAIT = new THREE.Vector3(1.08, 1.2, 0.24);
  return { G, tick(u) {
    // a pointer comes up to the padlock and clicks it; the fish gulps the pointer, chews and grins; along comes the next
    const come = S(0.1, 0.32, u), tap = hump(0.35, 0.41, u), open = S(0.43, 0.52, u) * (1 - S(0.6, 0.64, u)), back = hump(0.43, 0.56, u), lunge = S(0.52, 0.6, u) * (1 - S(0.7, 0.84, u)), chew = hump(0.67, 0.725, u) + hump(0.73, 0.785, u);
    const y = 0.95 + 0.05 * sin(u * TAU * 3) + 0.14 * lunge; A.position.set(-0.45 - 0.14 * back + 0.7 * lunge, y, 0); A.rotation.z = 0.04 * sin(u * TAU * 3 + 1) + 0.09 * back;
    Up.rotation.z = 0.06 + 0.46 * open + 0.12 * chew; Lo.rotation.z = -0.06 - 0.66 * open - 0.14 * chew;
    tail.rotation.y = 0.45 * sin(u * TAU * 6); fin.rotation.y = 0.4 * sin(u * TAU * 6 - 1); fins.forEach(({ f, s }) => { f.rotation.x = s * 0.4 * sin(u * TAU * 9 - 0.5); f.rotation.y = s * 0.15 * sin(u * TAU * 6 - 2); });
    dors.forEach((g, i) => { g.rotation.z = 0.1 * sin(u * TAU * 6 - 1.6 - i * 0.5) - 0.2 * lunge; });
    eyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.93) * (1 - 0.5 * win(0.64, 0.84, u, 0.03)); });
    const whisk = S(0.45, 0.55, u) * (1 - S(0.74, 0.9, u)), lx = HANG[0] + 0.46 * whisk, ly = HANG[1] + 0.02 * sin(u * TAU * 4) + 0.3 * whisk - 0.05 * tap; lure.position.set(lx, ly, 0); lure.rotation.z = 0.03 * sin(u * TAU * 4 - 1.2) - 0.12 * tap;
    G.updateMatrixWorld(true); const root = G.worldToLocal(Up.localToWorld(new THREE.Vector3(0.66, 0.5, 0))), top = G.worldToLocal(lk.localToWorld(new THREE.Vector3(0, 0.42, 0)));
    stalk.clear(); tube(stalk, '#c85ad0', [root.toArray(), [root.x + 0.05, root.y + 0.4, 0], [lx - 0.14, ly + 0.62, 0], top.toArray()], 0.03);
    const mouth = new THREE.Vector3(A.position.x + 0.2, A.position.y - 0.02, 0.1), caught = S(0.53, 0.61, u);
    cur.position.lerpVectors(P0, BAIT, come); cur.position.lerp(mouth, caught); cur.rotation.z = 0.7 * caught; cur.scale.setScalar(max(0.001, 1.4 * (1 - 0.5 * caught) * S(0.02, 0.08, u) * (1 + 0.0 * tap) * (1 - 0.18 * tap))); cur.visible = u > 0.021 && u < 0.635;
  } };
}
sketch('angler-browser--rev', angler, 1.44, 1.02, 0, 7);

// ================ browser: the redirect hoop snake
function hoop() {
  const G0 = new THREE.Group(), G = grp(G0), n = 54, seg = chain(G, n, '#3fbf5a', '#f7e27a', 0.13), h = snakeHead(G, '#3fbf5a');
  const stars = grp(G); away(stars, true); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; const s = grp(stars, cos(a) * 0.34, 0, sin(a) * 0.34); ball(s, '#ffe14a', 0.075, 0, 0, 0); for (const k of [0, 1]) rod(s, '#ffe14a', k ? [0, -0.12, 0] : [-0.12, 0, 0], k ? [0, 0.12, 0] : [0.12, 0, 0], 0.022); }
  G.rotation.y = 0.3; const R = 0.62, cy = R + 0.14, TURNS = 3, LAST = 0.6;
  // 302, the reply that means "go elsewhere", pops up each time the head comes over the top
  const no = grp(G0, 0, 0, 0); no.rotation.set(-0.32, YAW, 0, 'YXZ'); free(no); text(no, '302', '#ffffff', 0.088); 
  const marks = Array.from({ length: 5 }, (_, i) => { const g = free(grp(G)); ball(g, '#4a5070', 0.08, 0, 0, i % 2 ? 0.34 : -0.34, 1.9, 0.4, 1); return g; });
  const wind = (u) => { const k = min(1, max(0, u / LAST)); return k - 0.06 * sin(TAU * k) / TAU * 8 * (k < 0.5 ? 1 : 1); };
  return { G: G0, tick(u) {
    const turn = TURNS * wind(u), open = S(0.61, 0.76, u) * (1 - S(0.88, 0.998, u)), a0 = 1.5 - turn * TAU;
    const flat = (f) => { const sway = 0.06 * sin(u * TAU * 8) * win(0.72, 0.9, u);
      return f < 0.2 ? [0.62 - f * 0.8 + sway * (1 - f / 0.2), 0.13 + 0.62 * (1 - f / 0.2), 0] : [0.46 - (f - 0.2) * 1.9, 0.13, 0.3 * sin((f - 0.2) * 11) * S(0.2, 0.32, f)]; };
    const pos = (i) => { const f = i / (n - 1), a = a0 + f * (TAU - 0.34), k = S(0, 1, open * 1.5 - 0.5 * f), c = [R * cos(a), cy + R * sin(a), 0], g = flat(f); return [lerp(c[0], g[0], k), lerp(c[1], g[1], k), g[2] * k]; };
    seg.forEach((s, i) => s.position.set(...pos((i + 1.6) * (n - 1) / (n + 0.6))));
    const p = pos(0), q = pos(2.5); h.H.position.set(...p); const ang = Math.atan2(p[1] - q[1], p[0] - q[0]);
    h.H.quaternion.setFromEuler(new THREE.Euler(0, 0, ang)).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.35 + 0.35 * sin(u * TAU * 7), 0.15 * sin(u * TAU * 9))), S(0.2, 0.9, open)); h.H.scale.setScalar(1.2);
    const out = S(0.5, 1, open); show(h.tg, out); h.eyes.forEach((e, i) => { e.scale.y = 1 - 0.5 * out * (0.5 + 0.5 * sin(u * TAU * 8 + i * PI)); });
    show(stars, 1.35 * S(0.74, 0.78, u) * (1 - S(0.88, 0.92, u))); stars.position.set(p[0], p[1] + 0.44, 0); stars.rotation.y = u * TAU * 5;
    const near = turn < TURNS - 0.02 && turn > 0.5 ? 0 : 0, t = turn - 0.0, f = frac(t), k = turn > 0.02 && turn < TURNS - 0.05 ? S(0.03, 0.14, f) * (1 - S(0.62, 0.78, f)) * (1 + 0.25 * hump(0.08, 0.26, f)) : 0; no.position.set(0, 1.93 + 0.05 * S(0.03, 0.2, f), 0); show(no, k);
    const span = 2.6; marks.forEach((g, i) => { const x = frac((i / 5) - turn * TAU * R / span * 1 + 0.0) * span - span / 2; g.position.set(x, 0, 0); show(g, S(0, 0.4, span / 2 - Math.abs(x))); });
  } };
}
sketch('hoop-snake-browser--rev', hoop, 1.34, 1.02, 0, 7);

// ================ browser: the fetch retriever
const PAGE = (p) => { const g = free(grp(p)); bx(g, '#f6f6ff', 0.5, 0.62, 0.05, 0, 0, 0); bx(g, '#3f6fd8', 0.5, 0.14, 0.07, 0, 0.24, 0); bx(g, '#59c08a', 0.38, 0.17, 0.07, 0, 0.05, 0); for (const y of [-0.12, -0.21]) bx(g, '#8d97b8', 0.38, 0.045, 0.07, 0, y, 0); return g; };
function retriever() {
  const G = new THREE.Group(), R = grp(G), d = dog({ len: 0.72, girth: 0.28, leg: 0.3, head: 1.1 }); R.rotation.y = 0.45; R.position.x = 0.09; R.add(d.D);
  // the server: a small cabinet with two lamps; the page comes up out of the slot in its top
  const V = grp(R, 1.32, 0, -0.1); bx(V, '#59648c', 0.6, 0.62, 0.42, 0, 0.31, 0); bx(V, '#39425f', 0.52, 0.03, 0.12, 0, 0.625, 0); for (const y of [0.17, 0.42]) { bx(V, '#39425f', 0.5, 0.17, 0.02, 0, y, 0.215); bx(V, '#aab4d4', 0.24, 0.04, 0.02, 0.08, y, 0.23); }
  const lamps = [0.17, 0.42].map((y) => ball(V, '#5fe08a', 0.045, -0.17, y, 0.23));
  const pg = PAGE(R), HOME = -0.68, AT = 0.28, floorAt = new THREE.Vector3(0.12, 0.4, 0.45);
  return { G, tick(u) {
    const go = S(0.05, 0.25, u), ret = S(0.45, 0.66, u), x = lerp(HOME, AT, go - ret), dist = 1 * (go + ret), run = env(0.05, 0.08, 0.22, 0.25, u) + env(0.45, 0.48, 0.63, 0.66, u);
    const turn = S(0.39, 0.46, u), face = S(0.66, 0.73, u), wag = env(0.27, 0.3, 0.36, 0.38, u) + env(0.78, 0.82, 0.95, 0.99, u);
    d.D.position.set(x, 0.04 * run * Math.abs(sin(dist * 9)), 0); d.D.rotation.y = -0.2 - (PI - 0.4) * turn * (1 - face) ;
    const p = dist * 3 * PI; d.legs.forEach((l) => { l.g.rotation.z = 0.5 * run * sin(p + l.ph); l.g.position.y = l.y + 0.05 * run * max(0, cos(p + l.ph)); });
    const bow = hump(0.3, 0.42, u) * 0.0 + env(0.73, 0.77, 0.79, 0.83, u); d.B.rotation.z = -0.12 * bow; d.h.H.rotation.z = -0.35 * bow + 0.12 * env(0.45, 0.48, 0.68, 0.73, u) + 0.12 * env(0.83, 0.86, 0.95, 0.99, u);
    d.tail.rotation.x = 0.75 * wag * sin(u * TAU * 16) + 0.15 * sin(u * TAU * 6); d.h.ears.forEach((e, i) => { e.rotation.x = (i ? -1 : 1) * 0.35 * run * Math.abs(sin(p)); }); d.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.03, 0.88); }); show(d.h.tongue, 0.001 + S(0.79, 0.83, u) * (1 - S(0.95, 0.99, u)));
    // the page: up out of the slot, into the mouth, home, down on the ground in front of us
    const up = S(0.26, 0.34, u), bite = S(0.36, 0.4, u), down = S(0.73, 0.79, u); R.updateMatrixWorld(true);
    const mouth = R.worldToLocal(d.h.H.localToWorld(new THREE.Vector3(0.5, -0.2, 0.0))); mouth.z += 0.1;
    const slot = new THREE.Vector3(1.32, 0.32 + 0.62 * up, -0.1); pg.position.copy(slot).lerp(mouth, bite).lerp(floorAt, down); pg.rotation.set(-0.3 * down, 0, 0.06 * run * sin(p) * bite);
    const s = u < 0.36 ? 1 : 1 + 0.25 * down; show(pg, u > 0.255 ? s * (1 - S(0.94, 0.985, u)) : 0);
    lamps.forEach((o, i) => { o.scale.setScalar(1 + 0.6 * hump(0.24 + i * 0.02, 0.31 + i * 0.02, u)); });
  } };
}
sketch('fetch-dog-browser--rev', retriever, 1.52, 0.7, 0, 7);

// ================ internet: the two penguins that open a connection
function penguinBody(R) {
  const g = grp(R), Y = grp(g), B = grp(Y), K = '#2b4a86', W = '#f8f7f0', O = '#ff8a3d';
  ball(B, K, 0.34, 0, 0.46, 0, 0.95, 1.25, 0.98); ball(B, W, 0.3, 0.075, 0.42, 0, 0.92, 1.2, 0.94);
  const H = grp(B, 0.02, 0.92, 0); ball(H, K, 0.26, 0, 0, 0); ball(H, W, 0.2, 0.09, -0.04, 0, 0.95, 0.85, 1.05); const bk = cone(H, O, 0.075, 0.2, 0.34, -0.05, 0); bk.rotation.z = -PI / 2;
  const eyes = [-1, 1].map((k) => ball(H, INK, 0.05, 0.215, 0.06, k * 0.13));
  const wings = [-1, 1].map((k) => { const w = grp(B, 0, 0.68, k * 0.27); ball(w, K, 0.1, 0, -0.2, k * 0.03, 1, 2.7, 0.55); return { w, k }; });
  for (const k of [-1, 1]) ball(Y, O, 0.1, 0.1, 0.05, k * 0.15, 1.5, 0.5, 1);
  return { g, Y, B, H, eyes, wings };
}
function handshake() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = YAW;
  const X = 1.02, P = [-1, 1].map((s) => { const f = grp(R, s * X, 0, 0); free(add(f, new THREE.CylinderGeometry(0.62, 0.54, 0.26, 18), '#8fd0ec', 0, -0.13, 0)); free(add(f, new THREE.CylinderGeometry(0.62, 0.62, 0.04, 18), '#eefbff', 0, 0, 0)); const p = penguinBody(R); p.g.position.set(s * (X + 0.08), 0.02, -0.05); p.g.rotation.y = s < 0 ? -0.95 : PI + 0.95; return p; });
  // the plank stands at the first penguin's edge and tips over to the second floe
  const hinge = free(grp(R, -0.5, 0.05, 0.12)); bx(hinge, '#c98a4a', 1.14, 0.08, 0.36, 0.57, 0, 0); for (const x of [0.12, 1.02]) bx(hinge, '#8a5a2a', 0.07, 0.1, 0.37, x, 0, 0);
  const say = (x, str) => { const g = free(grp(R, x, 1.58, 0.2)); g.rotation.x = -0.32; const L2 = str.split('/'), q = 0.047, w = L2.length > 1 ? 0.76 : 0.7, h = L2.length > 1 ? 0.72 : 0.4; bx(g, '#ffffff', w, h, 0.05, 0, h / 2, 0); outline(g, '#ffffff', [[-0.1, 0.02], [0.1, 0.02], [0, -0.14]], 1); L2.forEach((s, i) => text(g, s, '#1d2c4c', q, 0, h / 2 + (L2.length > 1 ? (i ? -0.16 : 0.16) : 0), 0.05)); return g; };
  const says = [[say(-X - 0.05, 'SYN'), 0.08, 0.28], [say(X + 0.05, 'SYN/ACK'), 0.3, 0.52], [say(-X - 0.05, 'ACK'), 0.54, 0.7]];
  return { G, tick(u) {
    const [a, b] = P, wave = [env(0.07, 0.11, 0.22, 0.27, u), env(0.29, 0.33, 0.42, 0.47, u)], nod = [hump(0.54, 0.6, u) + hump(0.6, 0.66, u), hump(0.44, 0.51, u)];
    const fall = S(0.68, 0.76, u) ** 1.6, lift = S(0.92, 0.995, u), ang = (PI / 2 + 0.06) * (1 - fall + lift) + 0.07 * hump(0.76, 0.81, u), push = hump(0.65, 0.73, u), joy = env(0.78, 0.81, 0.88, 0.92, u);
    P.forEach((p, i) => { const hop = joy * Math.abs(sin((u - 0.78) / 0.14 * TAU)); p.Y.position.y = 0.1 * hop; p.B.rotation.z = -0.1 * nod[i] - (i ? 0 : 0.14 * push) + 0.015 * sin(u * TAU * 3 + i); p.H.rotation.z = -0.5 * nod[i]; p.eyes.forEach((e) => { e.scale.y = blink(u, 0.03 + i * 0.02, 0.9); });
      p.wings.forEach(({ w, k }) => { const outer = i ? k < 0 : k > 0; w.rotation.x = -k * (0.15 + 0.7 * joy + (outer ? wave[i] * (2.3 + 0.4 * sin(u * TAU * 15)) : 0)); w.rotation.z = !i && !outer ? 1.3 * push : 0; }); });
    hinge.rotation.z = ang;
    says.forEach(([g, t0, t1]) => show(g, S(t0, t0 + 0.035, u) * (1 - S(t1 - 0.03, t1, u))));
  } };
}
sketch('syn-penguins-internet', handshake, 1.42, 1.0, 0, 7);

// ================ browser: a robot ticks the box that robots cannot tick
function captcha() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = YAW;
  const C = grp(R, 0.62, 0.86, -0.28); free(C); C.rotation.x = -0.32; const q = 0.0417;
  bx(C, '#8d97b8', 1.92, 1.0, 0.05, 0, 0, -0.02); bx(C, '#ffffff', 1.86, 0.94, 0.06, 0, 0, 0);
  bx(C, '#5a6382', 0.46, 0.46, 0.03, -0.61, 0, 0.03); bx(C, '#ffffff', 0.36, 0.36, 0.03, -0.61, 0, 0.04);
  text(C, "I'M NOT", '#1d2c4c', q, 0.25, 0.17, 0.05); text(C, 'A ROBOT', '#1d2c4c', q, 0.25, -0.17, 0.05);
  const tk = tickSign(C, '#2fc85a', 0.52, -0.6, 0.05); tk.position.z = 0.12;
  for (const x of [-0.6, 0.6]) free(rod(R, '#5a6382', [0.62 + x, 0, -0.5], [0.62 + x, 0.6, -0.36], 0.05));
  // the robot: square head, one aerial, two round eyes
  const B = grp(R), Y = grp(B), T1 = '#4fb3bf', T2 = '#2d7480';
  bx(Y, T1, 0.42, 0.4, 0.38, 0, 0.44, 0); bx(Y, '#e9f3f4', 0.03, 0.2, 0.22, 0.215, 0.45, 0);
  const H = grp(Y, 0, 0.68, 0); rod(H, T2, [0, -0.06, 0], [0, 0.06, 0], 0.09); bx(H, T1, 0.5, 0.44, 0.52, 0, 0.26, 0); bx(H, '#12232b', 0.03, 0.27, 0.42, 0.25, 0.27, 0); rod(H, T2, [0, 0.46, 0], [0, 0.66, 0], 0.03); ball(H, '#ff5a52', 0.075, 0, 0.7, 0);
  for (const k of [-1, 1]) ball(H, T2, 0.08, 0, 0.26, k * 0.27, 1, 1, 0.5);
  const eyes = [-1, 1].map((k) => ball(H, '#ffe27a', 0.07, 0.262, 0.28, k * 0.105, 0.4, 1, 1));
  const legs = [-1, 1].map((k) => { const g = grp(B, 0, 0.28, k * 0.11); rod(g, T2, [0, 0, 0], [0, -0.2, 0], 0.06); bx(g, T2, 0.2, 0.09, 0.15, 0.03, -0.235, 0); return { g, k }; });
  const arms = [-1, 1].map((k) => ({ k, sh: ball(Y, T2, 0.075, 0, 0.52, k * 0.23), a: link(B, T2, 0.05), h: ball(B, T1, 0.075, 0, 0, 0), f: link(B, T1, 0.035) }));
  const HOME = -1.12, AT = -0.62;
  return { G, tick(u) {
    const go = S(0.03, 0.16, u), ret = S(0.72, 0.84, u), x = lerp(HOME, AT, go - ret), walk = env(0.03, 0.05, 0.14, 0.16, u) + env(0.72, 0.735, 0.825, 0.84, u), turn = S(0.67, 0.73, u) * (1 - S(0.86, 0.96, u));
    const look = -0.95 * env(0.18, 0.22, 0.27, 0.31, u) + 0.75 * env(0.27, 0.31, 0.36, 0.41, u), reach = S(0.41, 0.48, u) * (1 - S(0.62, 0.68, u)), step = (go * 2 + ret * 3) * TAU;
    B.position.set(x, 0, 0.42); B.rotation.y = -0.5 - (PI - 1.0) * turn; Y.position.y = 0.035 * walk * Math.abs(sin(step)) + 0.04 * hump(0.61, 0.67, u); Y.rotation.z = -0.06 * reach - 0.1 * walk; H.rotation.y = look * 1 + 0.2 * reach; H.rotation.z = 0;
    legs.forEach(({ g, k }) => { g.rotation.z = 0.6 * walk * sin(step + (k > 0 ? 0 : PI)); });
    eyes.forEach((e) => { const s = blink(u, 0.24, 0.9) * (1 - 0.6 * env(0.7, 0.74, 0.84, 0.9, u)); e.scale.set(0.4, s, 1); });
    B.updateMatrixWorld(true); R.updateMatrixWorld(true);
    // the finger follows the stroke of the tick, a little ahead of the green
    const d1 = S(0.48, 0.52, u), d2 = S(0.52, 0.58, u), tx = lerp(lerp(-0.8, -0.66, d1), -0.42, d2), ty = lerp(lerp(0.06, -0.12, d1), 0.24, d2);
    const spot = B.worldToLocal(C.localToWorld(new THREE.Vector3(tx, ty, 0.14)));
    arms.forEach(({ k, sh, a, h, f }) => { const s = [0, 0.52 + Y.position.y, k * 0.25], rest = [0.1 + 0.16 * walk * sin(step + (k > 0 ? PI : 0)), 0.3 + Y.position.y, k * 0.3], r = k < 0 ? reach : 0, tip = [0, 1, 2].map((i) => lerp(rest[i], [spot.x, spot.y, spot.z][i], r)), dir = tip.map((v, i) => v - s[i]), n = Math.hypot(...dir), hand = tip.map((v, i) => v - dir[i] / n * 0.12 * r); place(a, s, hand); h.position.set(...hand); f.visible = r > 0.05; if (f.visible) place(f, hand, tip); });
    show(tk, S(0.5, 0.58, u) * (1 + 0.25 * hump(0.55, 0.63, u)) * (1 - S(0.92, 0.98, u)));
  } };
}
sketch('tick-bot-browser', captcha, 1.32, 0.86, 0, 6);

// ================ internet: two generals who can never be sure
const QMARK = '01110 11011 00011 00110 00100 00000 00100'.split(' ');
function general(R, s) {
  const g = grp(R), Y = grp(g), B = grp(Y, 0, 0.5, 0), K = '#3d5fc4', GOLD = '#ffd23e', HAT = '#1c2240', SK = '#f2b98c';
  ball(B, K, 0.27, 0, 0, 0, 1, 1.02, 1); for (const y of [0.1, -0.02]) ball(B, GOLD, 0.035, 0.265, y, 0);
  for (const k of [-1, 1]) { ball(B, GOLD, 0.09, 0, 0.16, k * 0.23, 1.1, 0.6, 1.1); rod(B, K, [0, 0.12, k * 0.25], [0.07, -0.1, k * 0.31], 0.055); ball(B, '#ffffff', 0.06, 0.07, -0.12, k * 0.31); }
  const H = grp(B, 0, 0.38, 0); ball(H, SK, 0.22, 0, 0, 0); ball(H, SK, 0.055, 0.23, -0.01, 0); for (const k of [-1, 1]) ball(H, '#ffffff', 0.075, 0.2, -0.075, k * 0.07, 0.7, 0.55, 1.3);
  const eyes = [-1, 1].map((k) => ball(H, INK, 0.038, 0.195, 0.055, k * 0.095));
  // the big hat, worn side to side
  const sh = new THREE.Shape(); sh.moveTo(-0.44, 0); sh.quadraticCurveTo(-0.2, 0.08, 0, 0.36); sh.quadraticCurveTo(0.2, 0.08, 0.44, 0); sh.quadraticCurveTo(0, -0.08, -0.44, 0);
  const hat = grp(H, 0, 0.14, 0); hat.rotation.y = PI / 2; add(hat, new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false, curveSegments: 10 }), HAT, 0, 0, -0.17); tube(hat, GOLD, [[-0.42, 0.0, 0.13], [-0.2, 0.095, 0.13], [0, 0.34, 0.13], [0.2, 0.095, 0.13], [0.42, 0.0, 0.13]], 0.026); ball(hat, '#ff5a52', 0.065, 0, 0.13, 0.13, 1, 1, 0.5);
  const legs = [-1, 1].map((k) => { const l = grp(Y, 0, 0.33, k * 0.12); rod(l, '#f4f1ea', [0, 0, 0], [0, -0.25, 0], 0.07); ball(l, INK, 0.095, 0.035, -0.28, 0, 1.35, 0.6, 1); return l; });
  return { g, Y, B, H, eyes, legs };
}
function twoGenerals() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = YAW;
  const X = 1.17, HR = 0.52, HH = 0.42, hill = (x) => { const d = Math.abs(Math.abs(x) - X) / HR; return d < 1 ? HH * Math.sqrt(1 - d * d) : 0; };
  for (const s of [-1, 1]) free(add(R, new THREE.SphereGeometry(1, 24, 10, 0, TAU, 0, PI / 2), '#6f86a8', s * X, 0, 0)).scale.set(HR, HH, 0.46);
  const P = [-1, 1].map((s) => { const p = general(R, s); p.g.position.set(s * (X + 0.06), HH - 0.045, 0); p.g.rotation.y = s < 0 ? -0.6 : PI + 0.6; return p; });
  // the fog hangs between the hills and hides whatever flies into it
  const fog = [[-0.2, 0.86, 0.1, 0.22], [0.2, 0.86, 0.1, 0.22], [0, 0.84, 0.16, 0.26], [-0.12, 1.1, 0.06, 0.22], [0.13, 1.08, 0.06, 0.22], [0, 0.95, -0.2, 0.26]].map(([x, y, z, r], i) => ({ o: free(ball(R, '#dfe8f4', r, x, y, z)), x, y, i }));
  // a letter with two small wings
  const letter = () => { const g = free(grp(R)); bx(g, '#fffdf4', 0.5, 0.35, 0.05, 0, 0, 0); bx(g, '#e2574c', 0.09, 0.09, 0.03, 0, -0.04, 0.035); for (const k of [-1, 1]) rod(g, '#8d97b8', [k * 0.24, 0.16, 0.03], [0, -0.03, 0.03], 0.017); const w = [-1, 1].map((k) => { const l = grp(g, k * 0.12, 0.16, -0.02); ball(l, '#cfe3ff', 0.11, 0, 0.09, 0, 0.6, 1.2, 0.35); return { l, k }; }); return { g, w }; };
  const go = letter(), re = letter();
  const ask = [-1, 1].map((s) => { const g = free(grp(R, s * (X + 0.06), 2.16, 0.1)); g.rotation.x = -0.32; const q = 0.05; QMARK.forEach((row, j) => { for (const k of row.matchAll(/1+/g)) bx(g, '#ffe14a', k[0].length * q, q * 1.02, 0.05, (k.index + k[0].length / 2 - 2.5) * q, (3 - j) * q, 0); }); return g; });
  const fly = (L, x, y, k, flap, u) => { L.g.position.set(x, y, 0); show(L.g, k); L.w.forEach(({ l, k: s }) => { l.rotation.z = -s * (1.35 - 0.7 * flap + 0.4 * flap * sin(u * TAU * 21)); }); };
  const E = 0.71;
  return { G, tick(u) {
    const a = S(0.05, 0.31, u), b = S(0.38, 0.52, u), t = min(1, max(0, (u - 0.51) / 0.08)), drop = t * t, hop = 0.07 * hump(0.59, 0.64, u);
    fly(go, lerp(-E, E, a), 0.98 + 0.03 * sin(u * TAU * 7), S(0.02, 0.06, u) * (1 - S(0.31, 0.35, u)), 1, u);
    // the answer goes into the fog, and falls out of it on to the ground
    fly(re, lerp(E, 0, b), lerp(0.98, 0.19, drop) + hop, S(0.35, 0.39, u) * (1 - S(0.94, 0.985, u)), 1 - S(0.49, 0.52, u), u); re.g.position.z = 0.3 * drop; re.g.rotation.z = -(TAU + 0.22) * t * t * (3 - 2 * t);
    const gulp = hump(0.47, 0.57, u); fog.forEach(({ o, x, y, i }) => { o.position.set(x + 0.02 * sin(u * TAU * 2 + i), y + 0.015 * sin(u * TAU * 3 + i * 2) + 0.05 * gulp, o.position.z); o.scale.setScalar(1 + 0.12 * gulp); });
    // both lift a foot to charge, neither goes, both put it down again
    const lift = env(0.66, 0.71, 0.82, 0.89, u), doubt = env(0.75, 0.79, 0.92, 0.96, u), shake = lift * sin(u * TAU * 24) * 0.02;
    P.forEach((p, i) => { const got = i ? hump(0.31, 0.37, u) : 0, send = hump(i ? 0.34 : 0.01, i ? 0.42 : 0.09, u);
      p.Y.position.y = 0.07 * got; p.Y.rotation.z = -0.16 * lift + shake; p.B.rotation.z = -0.1 * send + 0.012 * sin(u * TAU * 3 + i * 2);
      p.legs.forEach((l, j) => { const up = j === (i ? 0 : 1) ? lift : 0; l.rotation.z = 0.85 * up; l.position.x = 0.13 * up; l.position.y = 0.33 + 0.03 * up; });
      p.H.rotation.z = -0.12 * send + 0.1 * doubt; p.H.rotation.y = (i ? 1 : -1) * 0.4 * doubt; p.eyes.forEach((e) => { e.scale.y = blink(u, 0.2, 0.46 + i * 0.03, 0.98); }); show(ask[i], doubt * (1 + 0.2 * hump(0.75, 0.81, u))); });
  } };
}
sketch('two-generals-internet', twoGenerals, 1.46, 1.13, 0, 7);

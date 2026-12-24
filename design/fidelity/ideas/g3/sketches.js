// Set g3: the airmen's gremlin. He draws himself into his own goggles and is gone, and whatever he was holding works again.
// x is screen right in the stage, z toward the eye. He is worked in stage places; only his head and body turn.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, W, H, sketch } from '../lib/kit.js';
import { face, cross, tick as tickSign, burst, star, pop, show } from '../lib/signs.js';
const PI = Math.PI, SKIN = '#a8bdf2', SKIN2 = '#7f94d8', CAP = '#9a5a2c', CAP2 = '#6b3a1c', WOOL = '#f0dfb4', SCARF = '#ee4a44', LENS = '#d6ff4a', GR = '#5a6277', RIM = '#3b2a3c';
const L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k)), clamp = (v) => min(1, max(0, v)), lin = (t, a, b) => clamp((t - a) / (b - a));
const env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t)), bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0);
/** key frames [[t, value], ...], eased between neighbours; values may be lists */
const keys = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const k = S(K[i - 1][0], K[i][0], t), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? L3(a, b, k) : L(a, b, k); } return K[K.length - 1][1]; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const link = (p, c, r) => add(p, new THREE.CylinderGeometry(r, r, 1, 10), c), free = (o) => { o.userData.detached = true; return o; };
const stage = () => { const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55; return { Root, G }; };
const plain = (o, c) => { o.material = new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }); return o; };

// ---- the gremlin -----------------------------------------------------------------------------------------------------------
function gremlin(G) {
  const A = grp(G), uC = { value: new THREE.Vector3() }, uR = { value: 9 }, mats = new Map();
  // his skin and clothes are only there within uR of his goggles; the rim of what is left burns in the colour of the lenses
  const own = (c) => { if (!mats.has(c)) { const q = new THREE.MeshToonMaterial({ color: c, gradientMap: m('#ffffff').gradientMap, side: THREE.DoubleSide }); q.onBeforeCompile = (s) => { s.uniforms.uC = uC; s.uniforms.uR = uR; s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;');
    s.fragmentShader = 'varying vec3 vW; uniform vec3 uC; uniform float uR;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nvec3 cell = floor(vW * 13.0); float left = uR - distance(vW, uC) - 0.2 * fract(sin(dot(cell, vec3(12.99, 78.23, 37.72))) * 43758.5); if (uR < 4.0 && left < 0.0) discard;')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\nif (uR < 4.0 && (left < 0.07 || !gl_FrontFacing)) gl_FragColor = vec4(0.95, 1.0, 0.62, 1.0);'); }; mats.set(c, q); } return mats.get(c); };
  const B = grp(A), torso = grp(B), head = grp(B);
  ball(torso, SKIN, 0.25, 0, 0, 0, 1, 1.12, 0.95); ball(torso, '#cfdcff', 0.2, 0, -0.03, 0.085, 0.95, 1.05, 0.9);
  // scarf
  const ring = add(torso, new THREE.TorusGeometry(0.165, 0.07, 8, 22), SCARF, 0, 0.25, 0); ring.rotation.x = PI / 2;
  const tail = grp(torso, -0.12, 0.25, -0.12); rod(tail, SCARF, [0, 0, 0], [-0.17, 0.0, -0.04], 0.07, 0.075); const tail2 = grp(tail, -0.17, 0, -0.04); rod(tail2, SCARF, [0, 0, 0], [-0.2, 0, 0], 0.075, 0.095); bx(tail2, WOOL, 0.05, 0.17, 0.17, -0.2, 0, 0);
  // head: the face looks along +z
  ball(head, SKIN, 0.33, 0, 0, 0, 1.06, 1, 1); ball(head, SKIN, 0.2, 0, -0.17, 0.11, 1.15, 0.8, 1);
  const nose = grp(head, 0, -0.04, 0.29); rod(nose, SKIN, [0, 0, -0.04], [0, 0.015, 0.33], 0.085, 0.03); ball(nose, '#ff8fa0', 0.05, 0, 0.018, 0.34);
  const capG = add(head, new THREE.SphereGeometry(0.355, 22, 12, 0, TAU, 0, PI * 0.46), CAP); capG.scale.set(1.06, 1, 1.03); capG.rotation.x = -0.42;
  for (const s of [-1, 1]) { ball(head, CAP, 0.13, s * 0.315, -0.07, -0.05, 0.55, 1.35, 1); ball(head, CAP2, 0.065, s * 0.385, -0.05, -0.04, 0.4, 1, 1); }
  const ears = [-1, 1].map((s) => { const g = grp(head, s * 0.3, 0.1, -0.07); const c = add(g, new THREE.ConeGeometry(0.12, 0.44, 10), SKIN, s * 0.18, 0.05, 0); c.scale.z = 0.5; c.rotation.z = -s * 1.3; const d = add(g, new THREE.ConeGeometry(0.065, 0.3, 8), '#ff9db0', s * 0.17, 0.048, 0.04); d.scale.z = 0.5; d.rotation.z = -s * 1.3; return { g, s }; });
  const tuft = grp(head, 0, 0.32, -0.08); for (const x of [-0.09, 0, 0.09]) tube(tuft, SKIN2, [[x * 0.4, -0.02, 0], [x * 0.9, 0.12, -0.03], [x * 2.1, 0.23 - Math.abs(x), -0.09]], 0.026);
  const eyes = [-1, 1].map((s) => { const g = grp(head, s * 0.135, 0.065, 0.285); ball(g, '#ffffff', 0.105, 0, 0, 0, 1, 1.15, 0.6); const q = ball(g, INK, 0.055, 0, 0, 0.055, 1, 1.1, 0.5); return { g, q }; });
  const grin = grp(head, 0, -0.2, 0.275); { const h = new THREE.Shape(); h.moveTo(-0.17, 0.06); h.quadraticCurveTo(0, -0.03, 0.17, 0.06); h.quadraticCurveTo(0, -0.21, -0.17, 0.06); const o = add(grin, new THREE.ExtrudeGeometry(h, { depth: 0.05, bevelEnabled: false }), '#4a1530'); o.rotation.x = 0.35; for (const x of [-0.06, 0.055]) { const t = add(grin, new THREE.ConeGeometry(0.036, 0.075, 4), '#ffffff', x, -0.01, 0.055); t.rotation.x = PI + 0.35; } }
  const oh = grp(head, 0, -0.21, 0.3); ball(oh, '#4a1530', 0.052, 0, 0, 0, 1, 1.2, 0.6);
  // goggles: pushed up on the cap, or pulled down over the eyes. The lenses outlast everything else
  const gog = grp(head), LZ = 0.385; { const st = add(gog, new THREE.TorusGeometry(0.352, 0.035, 6, 30), CAP2, 0, 0, 0); st.rotation.x = PI / 2; st.scale.set(1.09, 1.04, 1); }
  const lens = [-1, 1].map((s) => { const g = grp(gog, s * 0.145, 0, LZ - 0.02); g.rotation.y = s * 0.24; const r = add(g, new THREE.CylinderGeometry(0.15, 0.15, 0.09, 20), RIM, 0, 0, -0.03); r.rotation.x = PI / 2; const e = grp(g, 0, 0, 0.025); const d = plain(add(e, new THREE.CylinderGeometry(0.118, 0.118, 0.035, 20), LENS), LENS); d.rotation.x = PI / 2; const q = plain(ball(e, INK, 0.05, 0, 0, 0.02, 1, 1.15, 0.4), INK); return { s, e, d, q }; });
  const legs = [-1, 1].map((s) => { const boot = grp(A); ball(boot, CAP, 0.095, 0, 0.09, -0.02, 1, 0.95, 1.05); ball(boot, CAP, 0.09, 0, 0.07, 0.11, 1, 0.75, 1.35); rod(boot, CAP, [0, 0.08, -0.02], [0, 0.2, -0.02], 0.085, 0.09); add(boot, new THREE.TorusGeometry(0.08, 0.036, 6, 16), WOOL, 0, 0.21, -0.02).rotation.x = PI / 2; return { s, boot, a: link(A, SKIN, 0.06) }; });
  const arms = [-1, 1].map((s) => { const hand = grp(A); ball(hand, SKIN, 0.088, 0, 0, 0); const fingers = [-1, 0, 1].map((i) => { const f = grp(hand); rod(f, SKIN, [0, 0, 0], [0.13, 0, 0], 0.036, 0.03); f.rotation.set(0, 0, i * 0.5); f.position.set(0.03, i * 0.045, 0); return f; }); return { s, hand, fingers, a: link(A, SKIN, 0.055), b: link(A, SKIN, 0.052), e: ball(A, SKIN, 0.056, 0, 0, 0) }; });
  const skinParts = []; A.traverse((o) => { if (o.isMesh && !o.material.isMeshBasicMaterial) { o.material = own('#' + o.material.color.getHexString()); skinParts.push(o); } });
  const lamp = new THREE.PointLight(LENS, 0, 3.2, 1); gog.add(lamp); lamp.position.set(0, 0, 0.75);
  const E3 = new THREE.Vector3();
  /** q: every number of a pose; hands are places in the stage */
  return { A, head, lens, tail, tail2, lamp, set(q) {
    const { x = 0, y = 0, lean = 0, sq = 0, yaw = 0.9, hyaw = 0.8, hp = 0, hr = 0, feet, hands, elbow = [[-0.1, -0.1, -0.1], [0, -0.14, 0.1]], down = 0, there = 1, glow = 0, shut = 1, lsize = 1, look = [0, 0], open = 1, smile = 1, ear = 0, grip = [0, 0], handr = [0, 0], flap = 0 } = q;
    const by = 0.62 + y - 0.1 * sq, sy = 1 - 0.25 * sq; B.position.set(x, by, 0); B.rotation.z = -lean; torso.rotation.y = yaw; torso.scale.set(1 + 0.1 * sq, sy, 1 + 0.1 * sq);
    head.position.set(0.03, 0.555 - 0.06 * sq, 0.03); head.rotation.set(hp, hyaw, hr, 'YXZ'); head.rotation.z = hr + lean * 0.6;
    tail.rotation.set(0, -yaw * 0.6, 0.25 + 0.2 * flap); tail2.rotation.z = -0.5 + 0.5 * flap;
    ears.forEach(({ g, s }) => { g.rotation.z = s * ear; }); tuft.rotation.x = 0.25 * ear;
    eyes.forEach(({ g, q: p }) => { g.scale.y = max(0.1, open); p.position.set(look[0] * 0.05, look[1] * 0.05, 0.055); g.visible = down < 0.75; });
    grin.visible = smile > 0.5; oh.visible = !grin.visible; oh.scale.setScalar(1);
    gog.rotation.x = L(-0.92, -0.14, down); gog.scale.setScalar(1);
    lens.forEach(({ e, d, q: p }) => { d.material.color.set(glow > 0.5 ? LENS : '#5f8f86'); e.scale.set(max(0.02, lsize), max(0.02, shut * lsize), 1); e.visible = lsize > 0.04; p.visible = down > 0.6; p.position.set(look[0] * 0.05, look[1] * 0.045, 0.02); });
    lamp.intensity = glow * lsize * L(2.6, 0.12, S(0, 0.6, there));
    const at = (lx, ly, lz) => { const c = cos(-lean), s = sin(-lean); return [x + lx * c - ly * s, by + lx * s + ly * c, lz]; };
    legs.forEach(({ s, boot, a }, i) => { const f = feet[i]; boot.position.set(f[0], f[1], f[2]); boot.rotation.set(f[3] ?? 0, yaw * 0.95, 0, 'YXZ'); const hip = at(s * 0.1 * cos(yaw), -0.15 * sy, -s * 0.1 * sin(yaw)); place(a, hip, [f[0], f[1] + 0.17, f[2]]); });
    arms.forEach(({ s, hand, fingers, a, b, e }, i) => { const sh = at(s * 0.2 * cos(yaw), 0.13 * sy, -s * 0.2 * sin(yaw)), h = hands[i], k = L3(sh, h, 0.5).map((v, j) => v + elbow[i][j]); place(a, sh, k); place(b, k, h); e.position.set(...k); hand.position.set(...h); hand.rotation.set(0, 0, 0); hand.rotation.z = handr[i]; fingers.forEach((f, j) => { f.rotation.y = -1.5 * grip[i]; f.scale.x = 1 - 0.25 * grip[i]; }); });
    G.updateWorldMatrix(true, true); gog.localToWorld(E3.set(0, 0, 0.3)); uC.value.copy(E3); uR.value = there >= 1 ? 9 : L(-0.02, 1.55, there); skinParts.forEach((o) => { o.visible = there > 0.01; }); 
  } };
}

// ---- the engine on its stand: spin(angle), cough shakes it -----------------------------------------------------------------
function engine(G, x, y) {
  const E = grp(G, x, 0, 0), st = grp(E), M = grp(E, 0, y, 0);
  for (const s of [-1, 1]) rod(st, '#8c6a45', [s * 0.26, 0.04, -0.12], [s * 0.05, y - 0.1, -0.12], 0.05); rod(st, '#8c6a45', [-0.19, 0.24, -0.12], [0.19, 0.24, -0.12], 0.04); rod(st, '#8c6a45', [0, 0.04, -0.52], [0, y - 0.12, -0.2], 0.05);
  const cyl = (c, r, d, z, r2 = r) => { const o = add(M, new THREE.CylinderGeometry(r, r2, d, 22), c, 0, 0, z); o.rotation.x = PI / 2; return o; };
  cyl('#3f7f8c', 0.25, 0.3, -0.14); cyl('#2b5964', 0.2, 0.12, 0.05); cyl('#2b5964', 0.14, 0.12, -0.32, 0.22);
  const P = grp(M, 0, 0, 0.17); ball(P, SCARF, 0.115, 0, 0, 0.02, 1, 1, 1.35);
  const LEN = 0.52; for (const s of [-1, 1]) { const h = new THREE.Shape(); h.moveTo(0, -0.045); h.quadraticCurveTo(0.22, -0.12, LEN - 0.04, -0.06); h.quadraticCurveTo(LEN + 0.02, 0, LEN - 0.04, 0.05); h.quadraticCurveTo(0.22, 0.075, 0, 0.045); const o = add(P, new THREE.ExtrudeGeometry(h, { depth: 0.045, bevelEnabled: false }), '#d9a35c', 0, 0, -0.02); if (s < 0) o.rotation.z = PI; const t = grp(P); t.rotation.z = s < 0 ? PI : 0; bx(t, '#ffe14a', 0.09, 0.115, 0.055, LEN - 0.07, -0.005, 0.0); }
  const arcs = free(grp(M, 0, 0, 0.16)), ar = [0, 1].flatMap((i) => [0.5, 0.36].map((r, j) => { const o = add(arcs, new THREE.TorusGeometry(r, 0.016, 5, 22, 1.25 - j * 0.3), '#e8eefc'); o.rotation.z = i * PI - 1.5 + j * 0.2; return o; }));
  return { E, M, P, LEN, y, x, set(ang, speed, cough) { P.rotation.z = ang; arcs.rotation.z = ang; ar.forEach((o) => { o.visible = speed > 0.7; }); M.position.set(0.018 * cough[0], y + 0.018 * cough[1], 0); M.rotation.z = 0.05 * cough[0]; } };
}
const puffs = (G, n, x, y, z) => { const Q = Array.from({ length: n }, (_, i) => { const g = free(grp(G)); ball(g, i % 2 ? '#7b8098' : '#9aa0b8', 0.17, 0, 0, 0); ball(g, i % 2 ? '#7b8098' : '#9aa0b8', 0.12, 0.14, 0.06, 0); return g; }); return (i, k) => { const g = Q[i]; g.position.set(x + 0.04 * sin(i * 2.4) + 0.3 * k, y + 0.3 * k, z); show(g, k <= 0 || k >= 1 ? 0 : S(0, 0.25, k) * (1 - S(0.5, 1, k)) * (0.8 + 0.5 * k)); }; };
// the lenses are the only things in their plain colour, so the light round them can be found in the finished picture
const KEY = [0xd6, 0xff, 0x4a];
const glowing = (c, r, k) => { if (k <= 0.02) return c; const g = c.getContext('2d'), im = g.getImageData(0, 0, W, H), d = im.data, hot = []; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && Math.abs(d[i] - KEY[0]) < 6 && Math.abs(d[i + 1] - KEY[1]) < 6 && Math.abs(d[i + 2] - KEY[2]) < 6) hot.push([i / 4 % W, floor(i / 4 / W)]); if (!hot.length) return c;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = (y * W + x) * 4; if (d[i + 3]) continue; let n = 99; for (const [a, b] of hot) { const q = Math.hypot(a - x, b - y); if (q < n) n = q; } if (n < 1.5 || n > r) continue; const s = k * (1 - n / (r + 1)); if (((x + y) & 1) === 0 ? s > 0.3 : s > 0.72) { d[i] = 0x7e; d[i + 1] = 0xa8; d[i + 2] = 0x2c; d[i + 3] = 255; } } g.putImageData(im, 0, 0); return c; };

const SEC = 6, GRAB = 5.32, LET = 1.4, UPTO = 2.6, TURNS = 6, HALF = 1.04;
function make() {
  const { Root, G } = stage(), g = gremlin(G), e = engine(G, 0.56, 0.8), smoke = puffs(G, 4, 0.66, 0.98, -0.34);
  const w = TURNS * TAU / (GRAB - (LET + UPTO) / 2), angle = (t) => (t < LET || t >= GRAB ? 0 : t < UPTO ? w * (t - LET) ** 2 / 2 / (UPTO - LET) : w * (t - (LET + UPTO) / 2));
  const fx = face(G, 0.56, 1.56, 0.1), yes = tickSign(fx, '#6fdc6a', 0.5), no = cross(fx, '#ff5a52', 0.52), hit = face(G, 0.06, 0.82, 0.42), sparks = burst(hit, 5, (p) => star(p, '#fff3a0', 0.2, 0, 0, 4, 0.13), 0.36);
  const KNOT = (a, r, z) => [0.56 - r * cos(a), 0.8 - r * sin(a), z];
  return { G: Root, tick(u) {
    const t = (u % 1) * SEC, held = t < LET || t >= GRAB, tj = t >= GRAB ? t - SEC : t; // tj runs on through the seam
    // 1: he holds the blade fast and the engine chokes
    const strain = held ? 1 - S(1.2, 1.32, tj) : 0, shock = t >= GRAB ? Math.exp(-(t - GRAB) * 7) : 0, buzz = sin(TAU * u * 48), slow = sin(TAU * u * 12), pull = S(0, 1, 0.5 - 0.5 * cos(TAU * u * 6)) - 0.35;
    const ang = held ? strain * (0.045 * buzz + 0.24 * pull) + 0.22 * shock * sin((t - GRAB) * 40) : angle(t), run = env(t, LET + 0.1, UPTO, GRAB, GRAB + 0.001);
    e.set(ang, run, [1.5 * strain * buzz + 2 * shock * sin(t * 50), strain * 0.8 * sin(TAU * u * 36)]);
    for (let i = 0; i < 4; i++) { const age = (tj + SEC - (GRAB + 0.1 + i * 0.44)) / 0.85; smoke(i, age); }
    sparks(lin(t, GRAB, GRAB + 0.4)); show(yes, pop(3.42, 4.5, t, 0.14)); show(no, pop(GRAB + 0.04 - SEC, LET + 0.12, tj, 0.14) * (1 + 0.07 * strain * slow));
    // 2: caught; 3: goggles down, and he is drawn into them; 4: two lenses, playing innocent, and then not even those; 5: back out of them, and at it again
    const seen = env(t, 1.3, 1.46, 4.62, 4.85), jolt = bump(t, 1.3, 1.62), down = env(t, 1.72, 1.9, 4.62, 4.82), there = t < 3 ? 1 - S(2.08, 2.52, t) : S(3.95, 4.36, t);
    const lsize = (1 + 0.35 * bump(t, 2.36, 2.66) + 0.35 * bump(t, 3.72, 4.0)) * (t < 3.6 ? 1 - S(3.3, 3.42, t) : S(3.72, 3.84, t)), glow = env(t, 1.86, 1.94, 4.62, 4.66);
    const heave = strain * (0.65 - pull), creep = env(t, 4.86, 5.12, GRAB - 0.12, GRAB), laugh = env(t, 4.62, 4.72, 4.86, 5.0);
    const steps = env(t, 2.62, 2.72, 3.14, 3.26), x = L(-0.52, -0.6, S(1.4, 1.9, t) * (1 - S(4.85, GRAB, t))) - 0.03 * heave;
    const y = 0.1 * jolt + 0.05 * steps * Math.abs(sin((t - 2.62) * 11)) + 0.02 * laugh * sin(t * 45);
    const HX = x + 0.03, up = [[HX - 0.37, 1.19 + y, 0.36], [HX + 0.37, 1.19 + y, 0.36]], rest = [[x - 0.34, 0.6, 0.2], [x + 0.36, 0.62, 0.2]], tip = [KNOT(ang, 0.5, 0.27), KNOT(ang, 0.4, 0.2)], flung = [[x - 0.42, 1.0 + y, 0.25], [x + 0.36, 0.98 + y, 0.28]], sly = [[x + 0.16, 0.8 + 0.03 * sin(t * 26), 0.36], [x + 0.24, 0.84 - 0.03 * sin(t * 26), 0.32]], cocked = [[x + 0.1, 0.98, 0.46], [x + 0.2, 1.06, 0.42]];
    const hands = [0, 1].map((i) => (held && t >= GRAB ? tip[i] : t < 1.32 ? tip[i] : keys(t, [[1.32, tip[i]], [1.5, flung[i]], [1.58, flung[i]], [1.72, [up[i][0], up[i][1] + 0.18, up[i][2]]], [1.9, up[i]], [2.5, up[i]], [4.0, up[i]], [4.6, up[i]], [4.76, [up[i][0], up[i][1] + 0.18, up[i][2]]], [4.92, sly[i]], [5.06, sly[i]], [5.2, cocked[i]], [GRAB, tip[i]]])));
    const grip = held && t < 1.3 || t >= GRAB ? 1 : t > 1.6 && t < 4.76 ? 0.6 : 0;
    const lk = keys(t, [[0, [0.7, -0.3]], [1.3, [0.7, -0.3]], [1.42, [0, 0.1]], [2.6, [0, 0]], [2.68, [-0.9, 0]], [2.84, [-0.9, 0]], [2.94, [0.9, 0]], [3.12, [0.9, 0]], [3.2, [0, 0]], [3.8, [0, 0]], [4.8, [0, 0]], [4.95, [0.8, -0.2]], [6, [0.7, -0.3]]].map(([a, b]) => [a, [...b, 0]]));
    const sq = 0.35 * heave - 0.35 * jolt + 0.7 * env(t, 1.95, 2.15, 2.5, 2.6) + 0.5 * env(t, 3.9, 4.0, 4.1, 4.3) - 0.25 * bump(t, 4.2, 4.5) + 0.4 * creep + 0.35 * shock;
    g.set({ x, y, lean: -0.14 * strain - 0.16 * heave + 0.12 * creep - 0.05 * jolt, sq, yaw: L(1.0, 0.35, seen), hyaw: L(0.95, 0.06, seen), hp: L(0.05, -0.16, seen), hr: 0.05 * strain * slow + 0.06 * laugh * sin(t * 24),
      feet: [[-0.72, 0, 0.1], [-0.4, 0, 0.0]].map(([a, b, c]) => [a, b + 0.8 * max(0, y - 0.03), c]), hands, elbow: [[-0.04, -0.13 - 0.05 * strain, 0.06], [0.03, -0.13 + 0.27 * strain, 0.08]], down, there, glow, lsize, look: lk, shut: 1 - 0.9 * max(bump(t, 3.16, 3.32), 0.55 * bump(t, 4.36, 4.66)), open: (1 + 0.2 * jolt) * (1 - 0.5 * laugh) * (1 - 0.35 * strain * (0.5 + 0.5 * slow)), smile: t > 1.3 && t < 3 ? 0 : 1, ear: 0.45 * jolt + 0.25 * env(t, 1.4, 1.6, 2.4, 2.5) - 0.2 * strain, grip: [grip, grip], handr: [0, 0], flap: (0.3 + 0.7 * run) * sin(TAU * u * 18) });
  }, post: (c, u) => glowing(c, 7, clamp(env(u * SEC, 2.2, 2.6, 4.0, 4.3)) * (0.85 + 0.15 * sin(TAU * u * 12))) };
}
sketch('gremlin-drivers', make, HALF, 0.88, 0, SEC);

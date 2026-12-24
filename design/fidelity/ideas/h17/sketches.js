// Set h17: the Hydra. One head too many, so another eats it; what goes down one neck comes back up the other as two. In the end one head has eaten all the
// rest and is very pleased, and then nine come up. She leaves the way the old one did: into the sky, as stars and lines, with a number at every star.
import { THREE, TAU, sin, cos, max, min, floor, S, W, H, m, grp, ball, INK, sketch } from '../lib/kit.js';
import { face, tick as yes, cross as no, pop, show } from '../lib/signs.js';
import { fade, wipe, flat, over } from '../lib/fx.js';
const PI = Math.PI, T = 10, HALF = 1.1, CY = 0.93, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, L3 = (a, b, k) => a.map((v, i) => L(v, b[i], k));
const bump = (t, a, b) => (t > a && t < b ? sin(PI * (t - a) / (b - a)) ** 2 : 0), env = (t, a, b, c, d) => S(a, b, t) * (1 - S(c, d, t));
const key = (t, K) => { if (t <= K[0][0]) return typeof K[0][1] === 'number' ? K[0][1] : [...K[0][1]]; for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const k = S(K[i - 1][0], K[i][0], t), a = K[i - 1][1], b = K[i][1]; return typeof a === 'number' ? L(a, b, k) : L3(a, b, k); } const z = K.at(-1)[1]; return typeof z === 'number' ? z : [...z]; };
const SKIN = '#2f9e68', DEEP = '#1f7350', BELLY = '#f3e2a4', CREST = '#f0603c', GOLD = '#ffd75e', PAPER = '#fff3d2';
const RIGHT = -0.5, LEFT = -(PI - 0.5), FRONT = -PI / 2; // which way a head looks

// ---- her skin: a neck is one bent tube, drawn anew for every picture, green with a pale throat
const skin = m(SKIN).clone(); skin.vertexColors = true; skin.color.set('#ffffff'); const cS = new THREE.Color(SKIN), cB = new THREE.Color(BELLY);
function neck(p) {
  const N = 26, M = 12, P = new Float32Array((N + 1) * M * 3), Q = new Float32Array(P.length), C = new Float32Array(P.length), ix = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * M + j, b = i * M + (j + 1) % M; ix.push(a, a + M, b, b, a + M, b + M); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(ix);
  const o = new THREE.Mesh(g, skin); o.frustumCulled = false; p.add(o); const t = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1), f = new THREE.Vector3();
  const at = (c, s) => { const q = 1 - s; return [0, 1, 2].map((k) => q ** 3 * c[0][k] + 3 * q * q * s * c[1][k] + 3 * q * s * s * c[2][k] + s ** 3 * c[3][k]); };
  return { o, at, set(c, rad, yaw) { f.set(cos(yaw), 0, -sin(yaw)); for (let i = 0; i <= N; i++) { const s = i / N, p0 = at(c, s), a = at(c, max(0, s - 0.02)), d = at(c, min(1, s + 0.02)); t.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]).normalize(); b.crossVectors(t, Z).normalize(); n.crossVectors(b, t); const r = rad(s);
    for (let j = 0; j < M; j++) { const w = j / M * TAU, x = cos(w), y = sin(w), k = (i * M + j) * 3, nx = b.x * x + n.x * y, ny = b.y * x + n.y * y, nz = b.z * x + n.z * y; P[k] = p0[0] + nx * r; P[k + 1] = p0[1] + ny * r; P[k + 2] = p0[2] + nz * r; Q[k] = nx; Q[k + 1] = ny; Q[k + 2] = nz; const q = yaw !== null && nx * f.x + ny * f.y + nz * f.z > 0.45 ? cB : cS; C[k] = q.r; C[k + 1] = q.g; C[k + 2] = q.b; } }
    for (const q of ['position', 'normal', 'color']) g.attributes[q].needsUpdate = true; } };
}
/** a head: the origin is where the neck comes in, she looks along +x */
function head(p) {
  const g = grp(p), up = grp(g), jaw = grp(g, 0.02, -0.05, 0);
  ball(g, SKIN, 0.15, 0, 0, 0); const mouth = ball(g, '#8c1c34', 0.11, 0.1, -0.01, 0, 1.2, 0.8, 0.95);
  ball(up, SKIN, 0.165, 0.03, 0.035, 0, 1.08, 0.95, 1.02); ball(up, SKIN, 0.115, 0.2, 0.005, 0, 1.45, 0.8, 1.05);
  for (const s of [-1, 1]) ball(up, INK, 0.02, 0.345, 0.045, s * 0.05);
  ball(jaw, BELLY, 0.1, 0.16, -0.035, 0, 1.6, 0.5, 1.05);
  const fangs = [-1, 1].map((s) => { const o = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.11, 6), m('#fffbe8')); o.position.set(0.27, -0.095, s * 0.07); o.rotation.x = PI; up.add(o); return o; });
  const fin = grp(up, -0.06, 0.12, 0); for (const [x, y, q] of [[0.045, 0.055, 0.1], [-0.045, 0.02, 0.105], [-0.1, -0.07, 0.095]]) ball(fin, CREST, q, x, y, 0, 1, 1, 0.55);
  const eyes = [-1, 1].map((s) => { const e = grp(up, 0.1, 0.13, s * 0.09); ball(e, SKIN, 0.082, -0.02, -0.012, 0); const w = ball(e, '#fffdf2', 0.074, 0.012, 0.012, s * 0.012), q = ball(e, INK, 0.038, 0.064, 0.016, s * 0.014, 0.7, 1.1, 1), lid = grp(e, 0.012, 0.012, s * 0.012), brow = grp(e, 0.03, 0.075, 0); const o = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 0.13), m(DEEP)); brow.add(o); ball(lid, SKIN, 0.078, 0, 0, 0); const arc = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.017, 6, 12, PI), m(INK)); arc.position.set(0.062, -0.02, s * 0.012); arc.rotation.y = PI / 2; lid.add(arc); return { s, e, w, q, lid, brow }; });
  return { g, pose({ jaw: j = 0, open = 1, cross: x = 0, big = 0 }) {
    up.rotation.z = 0.62 * j; jaw.rotation.z = -0.55 * j; mouth.visible = j > 0.1; for (const f of fangs) f.visible = j > 0.22;
    for (const e of eyes) { const shut = open < 0.4; e.lid.visible = shut; e.w.visible = e.q.visible = !shut; e.w.scale.setScalar(1 + 0.25 * big); e.q.position.x = 0.064 + 0.018 * big; e.brow.visible = x > 0.05 && !shut; e.brow.position.y = 0.085 - 0.03 * x; e.brow.rotation.x = -e.s * 0.55 * x; } } };
}
// ---- small numbers in whole pixels
const D5 = { 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110' };
const digit = (g, n, x, y, z, c) => { g.fillStyle = c; [...D5[n]].forEach((b, i) => { if (b === '1') g.fillRect(x + (i % 3) * z, y + floor(i / 3) * z, z, z); }); };
const layer = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
const proj = ([x, y, z]) => [W / 2 + x / HALF * H / 2, H / 2 - ((y - CY) * cos(0.32) - z * sin(0.32)) / HALF * H / 2].map(Math.round);

// ---- when things happen, in seconds
const BITE1 = 1.38, UP2 = 2.2, BITE2 = 3.95, BITE3 = 4.4, NINE = 5.85, SKY = 7.3, MEET = 8.5, BACK = 9.05;
// where the nine end up; the first four are the ones we know: 1, 2, 3, 4
const SLOT = [[-0.95, 0.82, 0], [0.86, 1.3, -0.05], [-0.84, 1.3, -0.05], [0, 1.24, 0.3], [0.33, 1.66, -0.1], [-0.47, 1.06, 0.26], [0.95, 0.82, 0], [-0.33, 1.66, -0.1], [0.47, 1.06, 0.26]];
const LOOK = [LEFT, LEFT, RIGHT, FRONT, LEFT, LEFT, RIGHT, RIGHT, RIGHT], CROWD = 0.7;
const HOME = [[-0.36, 1.26, 0], [0.36, 1.26, 0]]; // the first two, nose to nose

function hydra() {
  const Root = new THREE.Group(), G = grp(Root); G.rotation.y = 0.55; // x is right on the screen, z toward the eye
  const plates = m(BELLY).clone(); plates.vertexColors = true; plates.color.set('#ffffff'); const sack = ball(G, SKIN, 1, 0, 0.4, 0), chest = ball(G, SKIN, 1, 0, 0.68, 0), belly = ball(G, BELLY, 1, 0, 0.42, 0.1), tail = neck(G), tail2 = neck(G), tip = ball(G, CREST, 0.07, 0, 0, 0);
  { const q = belly.geometry, y = q.attributes.position, C = new Float32Array(y.count * 3), dk = new THREE.Color('#d9b973'); for (let i = 0; i < y.count; i++) { const k = floor(i / 17) % 2 ? cB : dk; C.set([k.r, k.g, k.b], i * 3); } q.setAttribute('color', new THREE.BufferAttribute(C, 3)); belly.material = plates; }
  const Hs = SLOT.map(() => ({ n: neck(G), h: head(G) })), stump = neck(G), knob = ball(G, SKIN, 0.125, 0, 0, 0);
  const ok = [0, 1].map(() => { const q = face(Root, 0, 0, 0); return { q, o: yes(q, '#7dff72', 0.34) }; }), bad = [0, 1].map(() => { const q = face(Root, 0, 0, 0); return { q, o: no(q, '#ff5a4a', 0.27) }; });
  const inRoot = ([x, y, z]) => [x * cos(0.55) + z * sin(0.55), y, -x * sin(0.55) + z * cos(0.55)];
  let tags = [], stars = [];
  return { G: Root, tick(u) {
    const t = (u % 1) * T, breath = sin(TAU * u * 6), again = t > BACK - 0.05; // the last second is already the first two again, coming out of the stars
    // ---- the body fills up with what she eats, and empties when the nine come
    const swell = again ? 0 : key(t, [[1.75, 0], [2.05, 0.35], [2.2, 0.35], [2.5, 0], [4.3, 0], [4.55, 0.45], [4.8, 0.55], [5.02, 1.05], [5.4, 1], [NINE - 0.1, 1.2], [NINE + 0.35, 0]]), rumble = again ? 0 : env(t, 5.3, 5.5, NINE, NINE + 0.15) * sin(t * 40) * 0.022;
    const rx = 0.36 + 0.13 * swell + 0.006 * breath, ry = 0.38 + 0.05 * swell;
    sack.position.set(rumble, ry, 0); sack.scale.set(rx, ry, 0.33 + 0.1 * swell); chest.position.set(rumble * 0.5, 0.66 + 0.05 * swell, 0); chest.scale.set(0.27 + 0.05 * swell, 0.27, 0.25 + 0.03 * swell); belly.position.set(rumble - 0.02, ry + 0.06, 0.1 + 0.06 * swell); belly.scale.set(rx * 0.66, ry * 0.86, 0.26 + 0.07 * swell);
    const top = 0.76 + 0.05 * swell, wag = 0.05 * sin(TAU * u * 5);
    const c1 = [[0.05, 0.17, -0.1], [0.4, 0.12, -0.12], [0.62, 0.02, 0.1], [0.82, 0.14, 0.1]], c2 = [[0.82, 0.14, 0.1], [1.02, 0.26, 0.1], [0.98 + wag, 0.5, 0.08], [0.76 + wag, 0.4 + wag * 0.5, 0.08]];
    tail.set(c1, (s) => L(0.17, 0.095, s), null); tail2.set(c2, (s) => L(0.095, 0.04, s), null); tip.position.set(...c2[3]);
    // ---- what each head does
    const X = SLOT.map((sl, i) => ({ on: false, base: [0, top, 0], p: [...sl], yaw: LOOK[i], tilt: 0, jaw: 0, open: 1, cross: 0, big: 0, size: 1, lump: [], r: 0.085 }));
    const [a, b, c, d] = X, spat = again ? 0 : 1 - S(0.95, 1.1, t), butt = 0.05 * (bump(t, 0.1, 0.5) + bump(t, 0.5, 0.9)) * spat, first = t < BITE3 + 0.45 || again, tt = again ? 0 : t;
    if (first) {
      // 1 eats 2
      a.on = tt < BITE3 + 0.06; a.base = [-0.13, top, 0.03];
      a.p = key(tt, [[0.95, HOME[0]], [1.2, [-0.52, 1.42, 0.06]], [BITE1, [0.12, 1.32, 0.06]], [1.7, [-0.16, 1.42, 0.06]], [2.3, [-0.16, 1.42, 0.06]], [2.75, [-0.46, 1.22, 0.06]], [3.9, [-0.46, 1.22, 0.06]], [BITE3, [-0.36, 1.2, 0.06]]]); a.p[0] += butt; a.p[1] += 0.012 * breath;
      a.jaw = key(tt, [[0, 0.25], [0.3, 0.45], [0.5, 0.2], [0.7, 0.45], [0.95, 0.2], [1.2, 1], [BITE1 - 0.04, 1], [BITE1 + 0.08, 0], [2.7, 0], [2.95, 0.35], [4.0, 0.3], [4.3, 0.5]]);
      a.yaw = key(tt, [[1.5, RIGHT], [1.8, -1.05], [2.35, -1.05], [2.6, RIGHT]]); a.tilt = key(tt, [[1.0, 0], [1.2, 0.2], [BITE1, -0.1], [1.7, 0.28], [2.3, 0.28], [2.6, 0.1]]); a.open = tt > 1.72 && tt < 2.4 ? 0 : 1; a.cross = tt < 1.5 ? 1 : 0; a.big = S(2.5, 2.8, tt); a.lump = [[tt, 1.5, 1.95]];
      b.on = tt < BITE1 + 0.02; b.base = [0.13, top, 0.0]; b.p = key(tt, [[1.0, HOME[1]], [1.25, [0.42, 1.24, 0]]]); b.p = [b.p[0] - butt, b.p[1] - 0.012 * breath, 0]; b.jaw = key(tt, [[0, 0.45], [0.3, 0.2], [0.5, 0.45], [0.7, 0.2], [0.95, 0.4], [1.2, 0]]); b.cross = tt < 1.05 ? 1 : 0; b.big = S(1.05, 1.2, tt); b.size = 1 - 0.55 * S(BITE1 - 0.08, BITE1 + 0.02, tt);
    }
    if (t >= UP2 && t < BITE3 + 0.45) { // what went down comes up twice, out of the one stump
      const g = S(UP2 + 0.06, UP2 + 0.5, t), o = 1 + 0.12 * bump(t, UP2 + 0.3, UP2 + 0.75), root = [0.17, 0.93, 0];
      for (const [q, to, s] of [[c, [0.05, 1.47, -0.02], -1], [d, [0.6, 1.2, 0.04], 1]]) { q.on = true; q.base = [0.13, top, 0]; q.p = L3(root, to, g * o); q.p[1] += 0.012 * breath * s; q.size = 0.25 + 0.75 * S(UP2, UP2 + 0.4, t); q.lump = [[t, UP2 + 0.35, UP2 - 0.2]]; q.jaw = 0.55 * env(t, UP2 + 0.15, UP2 + 0.35, 2.85, 3.05) + 0.4 * (bump(t, 3.1, 3.4) + bump(t, 3.4, 3.7)); q.cross = S(2.7, 2.9, t); }
      c.yaw = key(t, [[2.7, FRONT], [3.0, RIGHT], [3.8, RIGHT]]); d.yaw = key(t, [[2.5, RIGHT], [2.95, LEFT]]);
      c.on = t < BITE2 + 0.02; c.size *= 1 - 0.55 * S(BITE2 - 0.08, BITE2 + 0.02, t);
    }
    if (t >= 3.6 && !again) { // 4 eats 3, then 1, and is all alone and very pleased
      d.on = true; const nine = S(NINE, NINE + 0.4, t); d.yaw = key(t, [[4.6, LEFT], [4.95, -1.2], [5.45, -1.2], [5.7, FRONT]]); d.base = [L(0.13, 0, S(4.4, 4.8, t)), top, L(0, 0.05, S(4.4, 4.8, t))];
      d.p = key(t, [[3.65, [0.6, 1.2, 0.04]], [3.8, [0.66, 1.56, 0.06]], [BITE2, [0.29, 1.5, 0.06]], [4.2, [0.3, 1.5, 0.1]], [BITE3, [-0.12, 1.28, 0.1]], [4.8, [0, 1.42, 0.08]], [5.4, [0, 1.42, 0.08]], [NINE - 0.1, [0, 1.2, 0.1]], [NINE + 0.3, SLOT[3]]]);
      d.jaw = max(t < 3.7 ? d.jaw : 0, key(t, [[3.62, 0], [3.8, 1], [BITE2 - 0.04, 1], [BITE2 + 0.08, 0], [4.12, 0], [4.28, 1], [BITE3 - 0.04, 1], [BITE3 + 0.08, 0]])); d.tilt = key(t, [[3.65, 0], [3.8, 0.2], [BITE2, 0], [BITE3, -0.2], [4.8, 0.25], [5.4, 0.25], [5.6, 0]]);
      d.open = t > 4.75 && t < 5.5 ? 0 : 1; d.big = S(5.45, 5.6, t); d.cross = t < 4.5 ? 1 : 0; d.lump = [[t, BITE2 + 0.1, 4.45], [t, BITE3 + 0.12, 4.95]]; d.size = L(1, CROWD, nine);
    }
    if (t >= NINE - 0.05 && !again) X.forEach((q, i) => { if (i === 3) return; const t0 = NINE + 0.03 * ((i * 4) % 9), g = S(t0, t0 + 0.42, t) * (1 + 0.1 * bump(t, t0 + 0.25, t0 + 0.7)); q.on = t > t0; q.base = [SLOT[i][0] * 0.17, top - 0.04, SLOT[i][2] * 0.4]; q.p = L3([q.base[0], top - 0.05, q.base[2]], SLOT[i], g); q.size = CROWD * L(0.3, 1, g); q.yaw = LOOK[i]; });
    if (t >= NINE && !again) X.forEach((q, i) => { const k = S(NINE + 0.4, NINE + 0.6, t), f = i * 0.37 % 1, w = (t - NINE) * 1.7 + f, sn = k * max(0, sin(TAU * w)) ** 2; q.jaw = i === 3 ? 0 : max(0.8 * (1 - k), 0.85 * sn); q.cross = i === 3 ? 0 : k; q.p = [q.p[0] + 0.05 * sn * cos(q.yaw), q.p[1] + 0.02 * k * sin(TAU * (w + 0.3)), q.p[2]]; q.r = L(0.085, 0.062, i === 3 ? S(NINE, NINE + 0.4, t) : 1); });
    // ---- put them there
    tags = []; X.forEach((q, i) => { const { n, h } = Hs[i]; n.o.visible = q.on; h.g.visible = q.on; if (!q.on) return; const dx = cos(q.yaw), len = max(0.1, q.p[1] - q.base[1]), out = q.p[0] - q.base[0];
      const cc = [q.base, [q.base[0] + out * 0.25 - dx * 0.04, q.base[1] + len * 0.45, q.base[2]], [q.p[0] - dx * 0.16 * q.size, q.p[1] - 0.3 * q.size * min(1, len * 2), q.p[2] - 0.02], q.p];
      const side = t >= NINE - 0.05 && !again ? S(0.45, 0.75, Math.abs(out)) : 0, low = i === 0 || i === 6; // the outer necks rise first and then reach out
      if (side) { cc[1] = L3(cc[1], [q.base[0] + out * 0.35, q.base[1] + (low ? 0.4 : 0.06), q.base[2]], side); cc[2] = L3(cc[2], low ? [q.p[0] - out * 0.3, q.p[1] + 0.06, q.p[2]] : [q.p[0] + out * 0.12, q.p[1] - 0.24, q.p[2]], side); }
      n.set(cc, (s) => q.r * L(1.18, 0.95, s) * (1 + q.lump.reduce((v, [now, from, to]) => { const k = (now - from) / (to - from); return v + (k > -0.1 && k < 1.1 ? 0.95 * Math.exp(-(((s - (1 - k)) / 0.13) ** 2)) : 0); }, 0)), q.yaw);
      h.g.position.set(...q.p); h.g.scale.setScalar(q.size); h.g.rotation.set(0, q.yaw, q.tilt, 'YXZ'); h.pose(q);
      if (q.size > 0.6) { const s = n.at(cc, t >= NINE && !again ? (i === 1 || i === 2 ? 0.84 : i === 0 || i === 6 ? 0.7 : 0.62) : 0.66); tags.push({ n: i + 1, at: [s[0], s[1], s[2] + 0.1], z: q.p[2], big: q.size > 0.9 }); } });
    // the stumps: 2's waits and swells, 3's and 1's slip back into the body
    const S1 = !again && t >= BITE1 && t < UP2 + 0.02, S2 = !again && t >= BITE2 && t < BITE2 + 0.4, S3 = !again && t >= BITE3 && t < BITE3 + 0.4; stump.o.visible = knob.visible = S1 || S2 || S3;
    if (S1 || S2 || S3) { const k = S1 ? S(BITE1, BITE1 + 0.35, t) : S2 ? S(BITE2, BITE2 + 0.38, t) : S(BITE3, BITE3 + 0.38, t), bs = S3 ? [-0.13, top, 0.03] : [0.13, top, 0], e = S1 ? L3([0.36, 1.18, 0], [0.17, 0.93, 0], k) : S2 ? L3([0.08, 1.36, -0.02], [0.1, top - 0.12, 0], k) : L3([-0.38, 1.12, 0.06], [-0.1, top - 0.12, 0], k), sw = S1 ? S(2.0, UP2, t) : 0;
      stump.set([bs, L3(bs, e, 0.33), L3(bs, e, 0.66), e], (s) => (S1 ? L(0.085, 0.13, k) : 0.09) * L(1.12, 0.95, s) * (1 + (S1 ? 0.25 * bump(t, 1.95, 2.25) * Math.exp(-(((s - S(1.95, 2.2, t)) / 0.35) ** 2)) : 0)), null); knob.position.set(...e); knob.scale.setScalar((S1 ? L(0.7, 1, k) : 0.72) * (1 + 0.3 * sw)); }
    // solved! no: two more
    const mark = ({ q, o }, p, k) => { q.position.set(...inRoot(p)); show(o, k * 1); };
    mark(ok[0], [-0.02, 1.85, 0], again ? 0 : pop(1.6, 2.35, t, 0.14)); mark(ok[1], [0.02, 1.86, 0], again ? 0 : pop(4.8, 5.55, t, 0.14)); mark(bad[0], [0.08, 1.9, 0], again ? 0 : pop(2.75, 3.75, t, 0.14)); mark(bad[1], [0.64, 1.62, 0], again ? 0 : pop(2.85, 3.65, t, 0.14));
    // ---- the stars: one for each head, some along her body
    const m2 = S(MEET, BACK, t); stars = SLOT.map((s, i) => ({ n: i + 1, p: L3(s, [HOME[i % 2][0], HOME[i % 2][1], 0], m2) })); stars.top = [0, 0.74, 0]; stars.t = t; stars.tail = [[0, 0.3, 0], [0.42, 0.1, 0], [0.82, 0.14, 0], [1.0, 0.36, 0], [0.76, 0.42, 0]];
  }, post(c) {
    const t = stars.t, night = S(SKY, SKY + 0.35, t), gone = S(SKY + 0.25, SKY + 0.65, t) * (1 - S(BACK, BACK + 0.6, t)), lit = env(t, SKY, SKY + 0.45, BACK + 0.35, BACK + 0.75);
    let o = c; const lab = layer(), g = lab.getContext('2d');
    if (t < SKY + 0.25 || t > BACK + 0.3) { for (const q of [...tags].sort((a, b) => a.z - b.z)) { const [x, y] = proj(q.at), z = q.big ? 2 : 1, w = 3 * z + 2, h = 5 * z + 2; g.fillStyle = INK; g.fillRect(x - (w >> 1) - 1, y - (h >> 1) - 1, w + 2, h + 2); g.fillStyle = PAPER; g.fillRect(x - (w >> 1), y - (h >> 1), w, h); digit(g, q.n, x - (w >> 1) + 1, y - (h >> 1) + 1, z, '#7a1f2c'); } o = over(c, lab); }
    if (lit <= 0.12) return o;
    if (t < BACK) o = flat(o, '#3a4f8f', night); else o = flat(o, '#3a4f8f', 1 - S(BACK + 0.3, BACK + 0.7, t));
    o = fade(o, 1 - gone); const sk = layer(), k = sk.getContext('2d'), hub = proj(stars.top);
    const line = (a, b, e) => { const n = max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])); k.fillStyle = '#8fb4ff'; for (let i = 0; i <= n * e; i++) k.fillRect(Math.round(L(a[0], b[0], i / n)), Math.round(L(a[1], b[1], i / n)), 1, 1); };
    const spark = ([x, y], r, col) => { k.fillStyle = col; k.fillRect(x - r, y, 2 * r + 1, 1); k.fillRect(x, y - r, 1, 2 * r + 1); if (r > 2) k.fillRect(x - 1, y - 1, 3, 3); };
    const E = stars.map((s) => proj(s.p)), tl = stars.tail.map(proj); E.forEach((e) => line(hub, e, lit)); [hub, ...tl].forEach((e, i, A) => i && line(A[i - 1], e, lit));
    tl.forEach((e, i) => spark(e, lit > 0.3 ? 1 + (i === 0) : 0, '#dfe9ff')); spark(hub, lit > 0.3 ? 2 : 1, '#dfe9ff'); E.forEach((e, i) => spark(e, Math.round(lit * (3 + (floor(t * 5 + i * 1.7) % 3 === 0 ? 1 : 0))), GOLD));
    if (t > SKY + 0.4 && t < MEET + 0.15) E.forEach(([x, y], i) => digit(k, i + 1, x + 5, y - 6, 1, '#ffffff'));
    return over(o, sk);
  } };
}
sketch('hydra-libraries', hydra, HALF, CY, 0, T, [BITE1 / T, UP2 / T, BITE2 / T, BITE3 / T]);

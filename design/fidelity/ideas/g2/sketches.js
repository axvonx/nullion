// Set g2: the golem. Clay the whole way: his skin is one surface, worked out anew for every picture from soft capsules that melt together
// (the leshy's method, e18), hung between joints that two limbs share, so nothing can come off. Light runs from the word on his brow
// down to his feet and on into the ground; when the word is wiped, the grey runs the same way.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, ball, INK, sketch } from '../lib/kit.js';
import { halo } from '../lib/fx.js';
const PI = Math.PI, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k, mix = (A, B, k) => A.map((v, i) => L(v, B[i], k));
const bump = (v, a, b) => (v > a && v < b ? sin(PI * (v - a) / (b - a)) ** 2 : 0), env = (v, a, b, c, d) => S(a, b, v) * (1 - S(c, d, v));
const DRY = '#8b8579', CLAY = '#b9683f', DARK = '#8a4630', DARKDRY = '#6d6862', GLOW = '#8dffa6';

// ---- joints: [x, y, z, thickness]. He faces +x. A name ending in L is given for his left (+z) and mirrored for his right (R).
const both = (o) => { const r = {}; for (const [n, v] of Object.entries(o)) { r[n] = v; if (n.endsWith('L')) r[n.slice(0, -1) + 'R'] ??= [v[0], v[1], -v[2], v[3]]; } return r; };
const STAND = both({ hip: [-0.02, 0.72, 0, 0.35], chest: [0, 1.14, 0, 0.38], shL: [-0.04, 1.3, 0.46, 0.32], jaw: [0.12, 1.5, 0, 0.36], crown: [0.1, 1.8, 0, 0.385], browL: [0.44, 1.68, 0.17, 0.08],
  legL: [0, 0.6, 0.2, 0.23], kneeL: [0.05, 0.36, 0.27, 0.2], heelL: [0, 0.17, 0.29, 0.17], toeL: [0.2, 0.13, 0.33, 0.13], elL: [-0.04, 0.94, 0.74, 0.17], wrL: [0.1, 0.66, 0.78, 0.2], fiL: [0.17, 0.48, 0.76, 0.22] });
// asleep: a lump of clay. Knees drawn up, arms round them, chin down; everything melted together
const LUMP = both({ hip: [-0.24, 0.36, 0, 0.36], chest: [-0.2, 0.46, 0, 0.42], shL: [-0.14, 0.46, 0.3, 0.32], jaw: [0.14, 0.42, 0, 0.36], crown: [0.12, 0.7, 0, 0.385], browL: [0.46, 0.58, 0.17, 0.08],
  legL: [-0.1, 0.24, 0.24, 0.22], kneeL: [0.16, 0.24, 0.36, 0.2], heelL: [0.2, 0.17, 0.36, 0.17], toeL: [0.32, 0.13, 0.32, 0.13], elL: [-0.02, 0.28, 0.54, 0.2], wrL: [0.2, 0.2, 0.52, 0.18], fiL: [0.36, 0.17, 0.42, 0.17] });
const from = (A, o) => ({ ...A, ...both(o) }), shift = (A, d, names) => { const r = { ...A }; for (const n of Object.keys(A)) if (!names || names.some((q) => n.startsWith(q))) r[n] = [A[n][0] + d[0], A[n][1] + d[1], A[n][2] + d[2], A[n][3]]; return r; };
const UP = ['hip', 'chest', 'sh', 'jaw', 'crown', 'brow'];
// pushing himself up: fists on the ground, the body half way
const PUSH = from(STAND, { hip: [-0.24, 0.56, 0, 0.36], chest: [-0.02, 0.82, 0, 0.39], shL: [0.02, 0.88, 0.42, 0.3], jaw: [0.22, 1.02, 0, 0.36], crown: [0.24, 1.32, 0, 0.385], browL: [0.58, 1.2, 0.17, 0.08],
  legL: [-0.12, 0.46, 0.22, 0.23], kneeL: [0.12, 0.34, 0.32, 0.2], elL: [0.08, 0.6, 0.76, 0.18], wrL: [0.3, 0.34, 0.76, 0.19], fiL: [0.36, 0.22, 0.74, 0.22] });
// one foot up, both fists up: about to stamp
const LIFT = { ...shift(STAND, [-0.04, 0.04, -0.12], UP), ...both({ elL: [0.0, 1.5, 0.84, 0.17], wrL: [0.08, 1.78, 0.9, 0.2], fiL: [0.1, 1.95, 0.88, 0.22] }), kneeL: [0.24, 0.66, 0.34, 0.2], heelL: [0.24, 0.45, 0.36, 0.17], toeL: [0.43, 0.42, 0.4, 0.13], legL: [0.04, 0.64, 0.18, 0.23] };
// on guard: feet apart, arms spread like a shield
const GUARD = from(shift(STAND, [0, -0.08, 0], UP), { legL: [0, 0.54, 0.22, 0.24], kneeL: [0.06, 0.35, 0.36, 0.2], heelL: [0, 0.17, 0.42, 0.17], toeL: [0.2, 0.13, 0.46, 0.13], elL: [0.02, 1.02, 0.86, 0.17], wrL: [0.12, 0.98, 1.04, 0.19], fiL: [0.18, 1.04, 1.16, 0.2] });
const ARM = (e, w, f) => ({ elL: [...e, 0.16], wrL: [...w, 0.16], fiL: [...f, 0.17] });
const REST = shift(STAND, [0, -0.01, 0], UP);
const WIPE1 = { ...REST, ...ARM([0.26, 1.2, 0.92], [0.56, 1.56, 0.8], [0.66, 1.78, 0.6]) }; // his hand comes up beside his brow
const WIPE2 = { ...REST, ...ARM([0.5, 1.26, 0.74], [0.76, 1.66, 0.42], [0.76, 1.86, 0.18]) };
const WIPE3 = { ...REST, ...ARM([0.54, 1.3, 0.6], [0.8, 1.72, 0.12], [0.74, 1.88, -0.16]) }; // and has gone across it
const DROP = { ...REST, ...ARM([0.24, 1.0, 0.86], [0.56, 0.94, 0.78], [0.74, 0.88, 0.7]) };

// ---- capsules between the joints: [joint, joint, how softly it melts in, how far the light has run at either end]
const CAPS = [['hip', 'chest', 0.14, 0.55, 0.34], ['shL', 'shR', 0.14, 0.36, 0.36], ['chest', 'jaw', 0.12, 0.34, 0.16], ['jaw', 'crown', 0.1, 0.12, 0.05], ['browL', 'browR', 0.06, 0.02, 0.02]];
for (const s of 'LR') CAPS.push(['leg' + s, 'knee' + s, 0.08, 0.62, 0.78], ['knee' + s, 'heel' + s, 0.06, 0.78, 0.94], ['heel' + s, 'toe' + s, 0.05, 0.94, 1], ['sh' + s, 'el' + s, 0.08, 0.36, 0.58], ['el' + s, 'wr' + s, 0.06, 0.58, 0.78], ['wr' + s, 'fi' + s, 0.05, 0.78, 0.9]);

for (const s of 'LR') for (let i = 0; i < 3; i++) CAPS.push(['fi' + s, 'f' + i + s, 0.02, 0.9, 1]);

function skin(p) {
  const base = m('#ffffff'), U = { on: { value: 0 }, off: { value: -1 }, cD: { value: new THREE.Color(DRY) }, cC: { value: new THREE.Color(CLAY) }, cG: { value: new THREE.Color(GLOW) }, cI: { value: new THREE.Color('#2a1512') }, cE: { value: new THREE.Color(DARK) }, cF: { value: new THREE.Color(DARKDRY) } };
  const mat = new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: base.gradientMap, side: THREE.FrontSide });
  mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, U);
    s.vertexShader = 'attribute vec2 paint; varying vec2 vPaint;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint = paint;');
    s.fragmentShader = 'varying vec2 vPaint; uniform float on, off; uniform vec3 cD, cC, cG, cI, cE, cF;\n' + s.fragmentShader.replace('#include <color_fragment>', 'float w = vPaint.x; diffuseColor.rgb = (w < on && w > off) ? (w > 1.04 ? cE : cC) : (w > 1.04 ? cF : cD); if (vPaint.y > 0.0) diffuseColor.rgb = cI;')
      .replace('#include <opaque_fragment>', 'if (vPaint.y <= 0.0 && w < on && w > on - 0.13 && w > off) outgoingLight = w > on - 0.07 ? cG : mix(outgoingLight, cG, 0.45);\n#include <opaque_fragment>'); };
  const H = 0.044, patches = [], TRI = 120; // drawn as small patches, so the loose-part check can feel all of it
  const patch = (i) => { if (!patches[i]) { const g = new THREE.BufferGeometry(); for (const [n, k] of [['position', 3], ['normal', 3], ['paint', 2]]) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(TRI * 3 * k), k)); const o = new THREE.Mesh(g, mat); o.frustumCulled = false; p.add(o); patches[i] = o; } return patches[i]; };
  // asked a million times a picture: a capsule's numbers lie ready (set), and nothing here makes an object
  const along = (q, x, y, z) => { if (q.l < 1e-8) return 0; const t = ((x - q.x) * q.X + (y - q.y) * q.Y + (z - q.z) * q.Z) / q.l; return t < 0 ? 0 : t > 1 ? 1 : t; };
  const one = (q, x, y, z) => { const t = along(q, x, y, z), a = x - q.x - t * q.X, b = y - q.y - t * q.Y, c = z - q.z - t * q.Z; return Math.sqrt(a * a + b * b + c * c) - (q.r + q.R * t); };
  let C = [];
  const field = (x, y, z, list = C) => { let d = 9; for (let i = 0; i < list.length; i++) { const q = list[i], e = one(q, x, y, z), k = q.k, g = k - Math.abs(d - e); if (e < d) d = e; if (g > 0) d -= (g / k) * (g / k) * k * 0.25; } return d; };
  const grad = (x, y, z, list = C, to = new THREE.Vector3()) => { const e = 0.012; return to.set(field(x + e, y, z, list) - field(x - e, y, z, list), field(x, y + e, z, list) - field(x, y - e, z, list), field(x, y, z + e, list) - field(x, y, z - e, list)).normalize(); };
  return { field, grad, U, set(caps) { C = caps.map((q) => { const [x, y, z, r] = q.a, X = q.b[0] - x, Y = q.b[1] - y, Z = q.b[2] - z; return { ...q, x, y, z, r, X, Y, Z, R: q.b[3] - r, l: X * X + Y * Y + Z * Z }; }); }, draw(mouth) {
    const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const q of C) for (const e of [q.a, q.b]) for (let i = 0; i < 3; i++) { lo[i] = min(lo[i], e[i] - e[3] - 0.12); hi[i] = max(hi[i], e[i] + e[3] + 0.12); }
    const o = lo.map((v) => floor(v / H) * H), n = hi.map((v, i) => Math.ceil((v - o[i]) / H) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz).fill(1), at = (i, j, k) => i + nx * (j + ny * k), Q = 6, bx = Math.ceil(nx / Q), by = Math.ceil(ny / Q), reach = [], block = (i, j, k) => floor(i / Q) + bx * (floor(j / Q) + by * floor(k / Q)), G = new THREE.Vector3(); // reach: which capsules a block feels
    for (let K = 0; K < nz; K += Q) for (let J = 0; J < ny; J += Q) for (let I = 0; I < nx; I += Q) { // only the blocks near the surface, with only the capsules that reach them
      const c = [I, J, K].map((v, i) => o[i] + (v + Q / 2) * H), R = Q * H * 0.9, d = field(...c); if (Math.abs(d) > R + 0.12) { if (d < 0) for (let k = K; k < min(nz, K + Q); k++) for (let j = J; j < min(ny, J + Q); j++) for (let i = I; i < min(nx, I + Q); i++) D[at(i, j, k)] = -1; continue; }
      const near = C.filter((q) => one(q, ...c) < R + 0.4); reach[block(I, J, K)] = near;
      for (let k = K; k < min(nz, K + Q); k++) for (let j = J; j < min(ny, J + Q); j++) for (let i = I; i < min(nx, I + Q); i++) D[at(i, j, k)] = field(o[0] + i * H, o[1] + j * H, o[2] + k * H, near);
    }
    // surface nets: a point in every cell the surface crosses, a square round every edge it crosses
    const id = new Int32Array(nx * ny * nz).fill(-1), V = [], N = [], T = [], v = new Float32Array(8);
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let neg = 0, s = 0, X = 0, Y = 0, Z = 0; const w0 = at(i, j, k); for (let q = 0; q < 8; q++) { const d = v[q] = D[w0 + (q & 1) + (q >> 1 & 1) * nx + (q >> 2) * nx * ny]; if (d < 0) neg++; } if (!neg || neg === 8) continue;
      for (let q = 0; q < 8; q++) for (let b = 1; b < 8; b *= 2) { if (q & b) continue; const A = v[q], B = v[q | b]; if ((A < 0) === (B < 0)) continue; const t = A / (A - B); X += (q & 1) + (b === 1 ? t : 0); Y += (q >> 1 & 1) + (b === 2 ? t : 0); Z += (q >> 2) + (b === 4 ? t : 0); s++; }
      const x = o[0] + (i + X / s) * H, y = o[1] + (j + Y / s) * H, z = o[2] + (k + Z / s) * H, near = reach[block(i, j, k)] ?? C, g = grad(x, y, z, near, G); let sw = 0, w = 0; for (const q of near) { const e = Math.exp(-max(0, one(q, x, y, z) + 0.02) / 0.035); sw += e; w += e * L(q.wa, q.wb, along(q, x, y, z)); }
      id[w0] = V.length / 3; V.push(x, max(0, y), z); N.push(g.x, g.y, g.z); // the ground is flat, so clay on it is too
      T.push(w / sw + 0.5 * min(0.4, Math.hypot(x - mouth.wx, y - mouth.wy, z - mouth.wz)), x > mouth.x ? 1 - Math.hypot((z - mouth.z) / mouth.w, (y - mouth.y) / mouth.h) : -1); // the mouth is painted on
    }
    const tri = [], quad = (out, p, q, r, t) => { const a = id[out ? p : t], b = id[out ? q : r], c = id[out ? r : q], d = id[out ? t : p]; if (a < 0 || b < 0 || c < 0 || d < 0) throw new Error('a hole in the skin'); tri.push(a, b, c, a, c, d); }; for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = D[at(i, j, k)] < 0;
      if (a !== D[at(i + 1, j, k)] < 0) quad(a, at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k));
      if (a !== D[at(i, j + 1, k)] < 0) quad(!a, at(i - 1, j, k - 1), at(i, j, k - 1), at(i, j, k), at(i - 1, j, k));
      if (a !== D[at(i, j, k + 1)] < 0) quad(a, at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k)); }
    const cnt = Math.ceil(tri.length / 3 / TRI); for (let i = 0; i < max(cnt, patches.length); i++) { const q = patch(i); q.visible = i < cnt; if (!q.visible) continue; const A = q.geometry.attributes; let last = 0;
      for (let v = 0; v < TRI * 3; v++) { const w = tri[i * TRI * 3 + v] ?? last; last = w; for (let c = 0; c < 3; c++) { A.position.array[v * 3 + c] = V[w * 3 + c]; A.normal.array[v * 3 + c] = N[w * 3 + c]; } A.paint.array[v * 2] = T[w * 2]; A.paint.array[v * 2 + 1] = T[w * 2 + 1]; } A.position.needsUpdate = A.normal.needsUpdate = A.paint.needsUpdate = true; }
  } };
}

// ---- the word, one dot to one dot of the picture: 55 AA, cut into the brow and filled with light
const FIVE = ['####', '#...', '###.', '...#', '...#', '#..#', '.##.'], AY = ['.##.', '#..#', '#..#', '####', '#..#', '#..#', '#..#'], WORD = [[1, FIVE], [6, FIVE], [13, AY], [18, AY]], WW = 24, WH = 10;
const NEAR = new THREE.Vector3(sin(0.55) * cos(0.32), sin(0.32), cos(0.55) * cos(0.32));
function word(p, half) {
  const k = document.createElement('canvas'); k.width = WW; k.height = WH; const g = k.getContext('2d'), map = new THREE.CanvasTexture(k); map.magFilter = map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; map.colorSpace = THREE.SRGBColorSpace;
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, alphaTest: 0.5 })); o.scale.set(WW * half / 60, WH * half / 60, 1); p.add(o);
  const dots = WORD.flatMap(([x, q], n) => q.flatMap((r, y) => [...r].map((c, i) => (c === '#' ? [x + i, 1 + y, (n + (y + i / 4) / 7) / 4, n] : null)).filter(Boolean)));
  return { o, draw(write, wiped, hot) { // write 0..1: how much has been written; wiped 0..1: how far a hand has gone across it, from the picture's left to its right
    g.clearRect(0, 0, WW, WH); const live = dots.filter((d) => d[2] < write && d[0] >= WW * wiped); o.visible = live.length > 0; g.fillStyle = '#14231b'; for (const [x, y] of live) g.fillRect(x - 1, y - 1, 3, 3);
    for (const [x, y, t] of live) { g.fillStyle = write - t < 0.12 && write < 1.1 || hot > 0.5 ? '#ffffff' : GLOW; g.fillRect(x, y, 1, 1); } map.needsUpdate = true; } };
}

// ---- him. keys: [u, pose]; the hands and head follow a little after the hips
const HALF = 1.4, CY = 0.97, YAW = -0.86;
const LATE = { hip: 0, leg: 0, knee: 0, heel: 0, toe: 0, chest: 0.006, sh: 0.01, jaw: 0.014, crown: 0.018, brow: 0.018, el: 0.012, wr: 0.018, fi: 0.024 };
const STORY = [[0, LUMP], [0.2, LUMP], [0.27, PUSH], [0.29, PUSH], [0.36, STAND], [0.385, STAND], [0.435, LIFT], [0.45, LIFT], [0.472, GUARD], [0.62, GUARD], [0.665, REST], [0.71, WIPE1], [0.735, WIPE2], [0.765, WIPE3], [0.785, WIPE3], [0.83, DROP], [0.87, DROP], [0.935, LUMP], [1, LUMP]];
function golem(KEYS = STORY) {
  const G = new THREE.Group(), R = grp(G), body = skin(R), sign = word(R, HALF); R.rotation.y = YAW;
  const lit = new THREE.MeshBasicMaterial({ color: GLOW });
  const eyes = [1, -1].map((s) => { const g = grp(R), e = grp(g); ball(e, '#1a0f10', 1, 0, 0, 0, 1.05, 1, 0.45); const q = ball(e, GLOW, 0.62, 0, 0, 0.36, 1, 1, 0.4); q.material = lit; return { s, g, e, q }; });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 48), lit); ring.rotation.x = -PI / 2; ring.position.y = 0.012; ring.userData.detached = true; G.add(ring);
  const pose = (n, u) => { const v = clamp(u - LATE[n.replace(/[LR]$/, '')]); let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] <= v) i++; const [a, A] = KEYS[i], [b, B] = KEYS[i + 1]; return mix(A[n], B[n], S(a, b, v)); };
  let glow = 0, flare = 0;
  return { G, tick(u) { u %= 1;
    const on = 1.42 * clamp((u - 0.145) / 0.095), off = L(-0.02, 1.26, clamp((u - 0.765) / 0.075)), live = env(u, 0.15, 0.19, 0.775, 0.8), dead = u < 0.145 || u > 0.84 ? 1 : 0;
    const J = {}, melt = 1 + 1.3 * (1 - S(0.2, 0.3, u)) + 1.3 * S(0.87, 0.94, u);
    // weight: down before he goes up, over the top, and the ground shakes him
    const sq = 0.05 * bump(u, 0.17, 0.24) - 0.05 * bump(u, 0.31, 0.39) + 0.035 * bump(u, 0.37, 0.42) + 0.1 * bump(u, 0.463, 0.51) - 0.03 * bump(u, 0.5, 0.54) + 0.12 * bump(u, 0.915, 0.965) - 0.03 * bump(u, 0.955, 0.99), sy = 1 - sq, sx = 1 / Math.sqrt(sy);
    const breath = 0.018 * live * sin(TAU * u * 4), look = env(u, 0.52, 0.535, 0.555, 0.57) - env(u, 0.575, 0.59, 0.61, 0.63), tap = [0, 1, 2, 3].reduce((t, i) => t + bump(u, 0.035 + i * 0.0275, 0.06 + i * 0.0275), 0);
    for (const n of Object.keys(STAND)) { const q = pose(n, u), up = /^(chest|sh|jaw|crown|brow)/.test(n) ? 1 : 0; let [x, y, z, r] = q; y += breath * up; if (n === 'chest') r += breath * 0.7;
      if (/^(jaw|crown|brow)/.test(n)) { const a = 0.2 * look, X = x - 0.05; x = 0.05 + X * cos(a) - z * sin(a); z = X * sin(a) + z * cos(a); y -= 0.012 * tap; }
      J[n] = [x * sx, max(r * (n === 'hip' ? 0.5 : 0.92), y * sy), z * sx, r]; }
    for (const s of 'LR') { const w = J['wr' + s], f = J['fi' + s], d = new THREE.Vector3(f[0] - w[0], f[1] - w[1], f[2] - w[2]).normalize(), side = new THREE.Vector3(1, 0, 0).cross(d); if (side.length() < 0.3) side.set(0, 0, 1); side.normalize();
      for (let i = 0; i < 3; i++) { const k = (i - 1) * 0.16, r = 0.078; J['f' + i + s] = [f[0] + d.x * 0.25 + side.x * k, max(r, f[1] + d.y * 0.25 + side.y * k), f[2] + d.z * 0.25 + side.z * k, r]; } }
    const near = env(u, 0.68, 0.7, 0.8, 0.84); body.set(CAPS.map(([a, b, k, wa, wb]) => ({ a: J[a], b: J[b], k: /^(el|wr|fi)L$/.test(a) ? L(k * melt, 0.02, near) : k * melt, wa, wb })));
    body.U.on.value = on; body.U.off.value = off;
    const h = mix(J.jaw, J.crown, 0.5), turn = 0.2 * look, fwd = [cos(turn), sin(turn)], face = (f, y, s) => new THREE.Vector3(h[0] + f * fwd[0] - s * fwd[1], h[1] + y, h[2] + f * fwd[1] + s * fwd[0]);
    const stick = (p) => { let g; for (let t = 0; t < 6; t++) { g = body.grad(p.x, p.y, p.z); p.addScaledVector(g, -body.field(p.x, p.y, p.z)); } return g; };
    const open = env(u, 0.185, 0.215, 0.79, 0.825) * (1 - 0.9 * bump(u, 0.31, 0.33)) * (1 - 0.35 * env(u, 0.66, 0.69, 0.8, 0.82)), up = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4();
    for (const e of eyes) { const p = face(0.36, -0.11, e.s * 0.17), g = stick(p); g.y *= 0.3; g.x += fwd[0] * 0.6; g.z += fwd[1] * 0.6; g.normalize(); const rx = up.clone().cross(g).normalize(); M.makeBasis(rx, g.clone().cross(rx), g); e.g.quaternion.setFromRotationMatrix(M); e.g.position.copy(p); e.g.scale.setScalar(0.11);
      e.e.scale.set(1.1, 0.24 + 0.56 * open, 1); e.e.rotation.z = -0.32 * e.s * open; e.q.visible = open > 0.15; e.q.position.x = -0.3 * look; }
    lit.color.set(GLOW).lerp(new THREE.Color('#26402f'), 1 - S(0.0, 0.5, live));
    const brow = face(0.38, 0.17, 0), mo = face(0.36, -0.3, 0); body.draw({ x: mo.x - 0.3, y: mo.y, z: mo.z, w: 0.13, wx: brow.x, wy: brow.y, wz: brow.z, h: 0.03 + 0.045 * env(u, 0.45, 0.465, 0.49, 0.52) });
    // the word sits on the brow, turned to whoever reads it, and is hidden by the hand that wipes it
    const w = face(0.38, 0.17, 0); stick(w); sign.o.position.copy(w).addScaledVector(NEAR.clone().applyAxisAngle(up, -YAW), 0.1);
    sign.draw(1.2 * clamp((u - 0.03) / 0.115), S(0.722, 0.765, u), bump(u, 0.14, 0.19) + bump(u, 0.468, 0.5));
    // the light runs on into the ground, and again when he stamps
    const rg = u < 0.4 ? clamp((u - 0.215) / 0.06) : clamp((u - 0.468) / 0.06); ring.visible = rg > 0 && rg < 1; const rr = L(0.45, 1.14, 1 - (1 - rg) ** 2); ring.scale.set(rr, rr, 1); if (ring.visible) { ring.geometry.dispose(); ring.geometry = new THREE.RingGeometry(1 - 0.085 * (1 - rg) ** 0.6, 1, 48); }
    glow = live; flare = bump(u, 0.145, 0.27) + bump(u, 0.445, 0.56);
  }, post: (c) => { const a = glow > 0.03 ? halo(c, '#2f8a50', 1, 1.6 * glow) : c; return flare > 0.03 ? halo(a, '#3fae66', 2, flare) : a; } }; // his own light: a thin rim while he is awake, wider when the word wakes him and when he stamps
}
sketch('golem-firmware', golem, HALF, CY, 0, 9);

// Set g0: the leshy, grander. The same spirit and the same call as set e18 (one soft skin worked out anew for every picture, so shapes flow into each other), with his forest magic on top:
// a gust of leaves runs through him at every change, he blows away until only his eyes are left, comes back as tall as the trees, and shrinks to grass before he is himself again.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, ball, rod, INK, sketch } from '../lib/kit.js';
import { W, H } from '../lib/kit.js';
const PI = Math.PI, clamp = (v) => min(1, max(0, v)), L = (a, b, k) => a + (b - a) * k;
const bump = (v, a, b) => (v > a && v < b ? sin(PI * (v - a) / (b - a)) ** 2 : 0), env = (v, a, b, c, d) => S(a, b, v) * (1 - S(c, d, v));
const BIRCH = '#dccda2', MOSS = '#3f9a52', BARK = '#8d5a3b', GOLD = '#ffd23e';

// ---- the capsules: [name, colour (0 birch, 1 moss, 2 bark), how softly it melts in, what it hangs from, how late it changes, two of them]
const PARTS = [
  ['hips', 0, 0.12, null, 0.0], ['chest', 0, 0.12, 'hips', 0.04], ['head', 0, 0.09, 'chest', 0.1], ['snout', 0, 0.07, 'head', 0.16],
  ['leg', 0, 0.06, 'hips', 0.0, 1], ['foot', 2, 0.03, 'leg', 0.0, 1], ['arm', 0, 0.06, 'chest', 0.08, 1], ['fore', 0, 0.05, 'arm', 0.12, 1],
  ['f1', 2, 0.035, 'fore', 0.15, 1], ['f2', 2, 0.035, 'fore', 0.17, 1], ['f3', 2, 0.035, 'fore', 0.19, 1],
  ['horn', 2, 0.03, 'head', 0.2, 1], ['fork', 2, 0.03, 'horn', 0.24, 1], ['tail', 0, 0.08, 'hips', 0.12], ['mane', 1, 0.06, 'head', 0.13], ['beard', 1, 0.05, 'head', 0.14], ['tip', 1, 0.07, 'beard', 0.2], ['nose', 2, 0.02, 'snout', 0.16],
];
const P = []; for (const [n, c, k, up, late, two] of PARTS) for (const s of two ? [1, -1] : [0]) P.push({ n, c, k, late, s, up: up && P.findLastIndex((q) => q.n === up && (!q.s || q.s === s)) });
// each shape: name: [from, to, thickness at each end]; pairs are given for the +z side. eye, mouth: places on the head
const LESHY = { hips: [[-0.04, 0.56, 0], [-0.05, 0.68, 0], 0.27, 0.27], chest: [[-0.05, 0.8, 0], [-0.03, 1.0, 0], 0.25, 0.25], head: [[0.07, 1.34, 0], [0.08, 1.44, 0], 0.28, 0.27], snout: [[0.16, 1.32, 0], [0.22, 1.32, 0], 0.2, 0.17],
  leg: [[-0.03, 0.48, 0.17], [0.0, 0.17, 0.2], 0.14, 0.1], foot: [[0, 0.1, 0.2], [0.32, 0.1, 0.27], 0.1, 0.11], arm: [[-0.02, 1.02, 0.24], [-0.06, 0.74, 0.47], 0.11, 0.09], fore: [[-0.06, 0.74, 0.47], [0.1, 0.42, 0.52], 0.09, 0.08],
  f1: [[0.1, 0.4, 0.52], [0.2, 0.22, 0.46], 0.07, 0.05], f2: [[0.1, 0.4, 0.52], [0.15, 0.18, 0.56], 0.07, 0.05], f3: [[0.1, 0.4, 0.52], [0.04, 0.22, 0.64], 0.07, 0.05],
  horn: [[0.02, 1.6, 0.15], [-0.03, 1.93, 0.46], 0.075, 0.055], fork: [[-0.01, 1.77, 0.31], [0.0, 2.03, 0.2], 0.06, 0.05], tail: [[-0.1, 0.6, 0], [-0.16, 0.6, 0], 0.1, 0.08], mane: [[-0.05, 1.53, 0], [-0.16, 1.08, 0], 0.28, 0.35],
  beard: [[0.23, 1.2, 0], [0.27, 0.96, 0], 0.2, 0.19], tip: [[0.27, 0.96, 0], [0.3, 0.44, 0], 0.19, 0.05], nose: [[0.4, 1.35, 0], [0.45, 1.3, 0], 0.065, 0.08], eye: [0.32, 1.45, 0.125], r: 0.095, mouth: [0.4, 1.185, 0], yaw: -0.8 };
const BEAR = { mane: [[0.36, 1.0, 0], [0.02, 1.0, 0], 0.12, 0.13], hips: [[-0.52, 0.6, 0], [-0.3, 0.64, 0], 0.32, 0.33], chest: [[0.0, 0.7, 0], [0.2, 0.68, 0], 0.37, 0.34], head: [[0.56, 0.87, 0], [0.62, 0.9, 0], 0.31, 0.29], snout: [[0.76, 0.8, 0], [0.95, 0.76, 0], 0.17, 0.145],
  leg: [[-0.5, 0.45, 0.2], [-0.5, 0.17, 0.22], 0.17, 0.13], foot: [[-0.5, 0.09, 0.22], [-0.38, 0.085, 0.22], 0.09, 0.085], arm: [[0.22, 0.56, 0.2], [0.24, 0.36, 0.23], 0.17, 0.14], fore: [[0.24, 0.36, 0.23], [0.26, 0.15, 0.23], 0.14, 0.125],
  f1: [[0.27, 0.09, 0.23], [0.37, 0.085, 0.16], 0.085, 0.07], f2: [[0.27, 0.09, 0.23], [0.39, 0.085, 0.23], 0.085, 0.07], f3: [[0.27, 0.09, 0.23], [0.37, 0.085, 0.3], 0.085, 0.07],
  horn: [[0.52, 1.08, 0.19], [0.5, 1.15, 0.25], 0.09, 0.095], fork: [[0.51, 1.14, 0.21], [0.51, 1.14, 0.23], 0.07, 0.07], tail: [[-0.76, 0.72, 0], [-0.88, 0.76, 0], 0.1, 0.09],
  beard: [[0.74, 0.66, 0], [0.78, 0.55, 0], 0.13, 0.12], tip: [[0.78, 0.55, 0], [0.76, 0.32, 0], 0.12, 0.04], nose: [[1.05, 0.86, 0], [1.08, 0.85, 0], 0.075, 0.07], eye: [0.86, 1.02, 0.12], r: 0.088, mouth: [1.07, 0.69, 0], yaw: -0.48 };
const OWL = { mane: [[-0.12, 1.12, 0], [-0.2, 0.8, 0], 0.28, 0.24], hips: [[0, 0.42, 0], [0, 0.5, 0], 0.3, 0.34], chest: [[0, 0.6, 0], [0, 0.72, 0], 0.35, 0.34], head: [[0.03, 1.02, 0], [0.03, 1.08, 0], 0.33, 0.32], snout: [[0.1, 1.0, 0], [0.13, 1.0, 0], 0.26, 0.24],
  leg: [[0, 0.3, 0.14], [0.04, 0.13, 0.16], 0.12, 0.08], foot: [[0.02, 0.075, 0.16], [0.24, 0.07, 0.2], 0.075, 0.07], arm: [[0, 0.82, 0.3], [-0.02, 0.66, 0.4], 0.12, 0.12], fore: [[-0.02, 0.66, 0.4], [-0.04, 0.48, 0.4], 0.12, 0.1],
  f1: [[-0.02, 0.48, 0.41], [-0.02, 0.28, 0.37], 0.08, 0.05], f2: [[-0.05, 0.48, 0.41], [-0.1, 0.26, 0.35], 0.08, 0.05], f3: [[-0.08, 0.48, 0.4], [-0.18, 0.28, 0.32], 0.08, 0.05],
  horn: [[0.02, 1.28, 0.17], [-0.01, 1.54, 0.33], 0.1, 0.035], fork: [[0.01, 1.38, 0.23], [0.0, 1.45, 0.27], 0.06, 0.04], tail: [[-0.2, 0.4, 0], [-0.45, 0.2, 0], 0.14, 0.09],
  beard: [[0.27, 0.84, 0], [0.32, 0.72, 0], 0.15, 0.14], tip: [[0.32, 0.72, 0], [0.38, 0.44, 0], 0.14, 0.04], nose: [[0.37, 1.02, 0], [0.45, 0.93, 0], 0.075, 0.03], eye: [0.33, 1.12, 0.15], r: 0.125, mouth: [0.42, 0.9, 0], yaw: -0.86 };
// what each does when it is called: only what differs
const LAUGH = { ...LESHY, head: [[0.0, 1.37, 0], [-0.02, 1.47, 0], 0.28, 0.27], arm: [[-0.02, 1.02, 0.24], [0.0, 0.88, 0.52], 0.11, 0.09], fore: [[0.0, 0.88, 0.52], [0.06, 1.1, 0.74], 0.09, 0.08],
  f1: [[0.06, 1.12, 0.74], [0.12, 1.3, 0.66], 0.07, 0.05], f2: [[0.06, 1.12, 0.74], [0.08, 1.34, 0.8], 0.07, 0.05], f3: [[0.06, 1.12, 0.74], [0.04, 1.26, 0.93], 0.07, 0.05] };
const ROAR = { ...BEAR, head: [[0.5, 1.0, 0], [0.56, 1.05, 0], 0.31, 0.29], snout: [[0.68, 1.0, 0], [0.88, 1.03, 0], 0.18, 0.165], nose: [[0.96, 1.18, 0], [0.99, 1.18, 0], 0.075, 0.07], eye: [0.76, 1.23, 0.12], mouth: [1.02, 0.97, 0],
  beard: [[0.7, 0.84, 0], [0.76, 0.7, 0], 0.13, 0.12], tip: [[0.76, 0.7, 0], [0.76, 0.44, 0], 0.12, 0.04], horn: [[0.42, 1.22, 0.19], [0.39, 1.28, 0.25], 0.09, 0.095], fork: [[0.4, 1.28, 0.21], [0.39, 1.27, 0.23], 0.07, 0.07] };
const HOOT = { ...OWL, arm: [[0, 0.78, 0.26], [-0.02, 0.92, 0.55], 0.15, 0.14], fore: [[-0.02, 0.92, 0.55], [-0.03, 1.1, 0.86], 0.14, 0.11],
  f1: [[-0.03, 1.08, 0.86], [-0.03, 1.02, 1.14], 0.12, 0.07], f2: [[-0.03, 0.96, 0.74], [-0.03, 0.76, 0.98], 0.13, 0.08], f3: [[-0.03, 0.82, 0.54], [-0.03, 0.56, 0.72], 0.14, 0.08] };
// the bear is the bulky one
for (const F of [BEAR, ROAR]) for (const [n, v] of Object.entries(F)) { if (n === 'yaw') continue; if (n === 'r') F.r *= 1.12; else F[n] = v.map((q) => (Array.isArray(q) ? q.map((t) => t * 1.17) : q * 1.17)); }
const FORMS = [LESHY, BEAR, OWL], CALLED = [LAUGH, ROAR, HOOT];

// ---- the skin: one closed surface over all the capsules ------------------------------------------------------------------
const U = { uFront: { value: -9 }, uEye: { value: new THREE.Vector3() }, uLeft: { value: 9 }, uDark: { value: 0 }, uSize: { value: 1 } }; // the gust's height, where his eyes are, how far from them he is still there, how dark, how large
const SKIN = `varying vec3 vPaint, vAt; uniform vec3 cM, cB, cI, uEye; uniform float uFront, uLeft, uDark, uSize;
float bit(vec3 p) { return fract(sin(dot(floor(p), vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void leaves(inout vec3 c) { vec3 q = vAt * uSize; q.xy = mat2(0.8, -0.6, 0.6, 0.8) * q.xy; float n = bit(q * vec3(6.0, 11.0, 7.0)), far = distance(vAt, uEye) * uSize + 0.55 * n - uLeft;
  if (far > 0.0) discard; vec3 leaf = n < 0.35 ? vec3(0.09, 0.42, 0.1) : n < 0.75 ? vec3(0.28, 0.72, 0.16) : vec3(0.78, 0.8, 0.2);
  c = mix(c, vec3(0.012, 0.05, 0.045), uDark); if (far > -0.3 || abs(vAt.y - uFront) < 0.1 + 0.26 * n) c = leaf; }
`;
function skin(p) {
  const base = m('#ffffff'), mat = new THREE.MeshToonMaterial({ color: BIRCH, gradientMap: base.gradientMap, side: THREE.FrontSide });
  mat.onBeforeCompile = (s) => { s.uniforms.cM = { value: new THREE.Color(MOSS) }; s.uniforms.cB = { value: new THREE.Color(BARK) }; Object.assign(s.uniforms, U); s.uniforms.cI = { value: new THREE.Color('#3a1420') };
    s.vertexShader = 'attribute vec3 paint; varying vec3 vPaint, vAt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint = paint; vAt = position;');
    s.fragmentShader = SKIN + s.fragmentShader.replace('#include <color_fragment>', 'if (vPaint.z > 0.0) diffuseColor.rgb = cI; else if (vPaint.y > 0.0) diffuseColor.rgb = cB; else if (vPaint.x > 0.0) diffuseColor.rgb = cM;\nleaves(diffuseColor.rgb);'); };
  const H = 0.042, patches = [], TRI = 120; // drawn as small patches, so the loose-part check can feel all of it
  const patch = (i) => { if (!patches[i]) { const g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'paint']) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(TRI * 9), 3)); const o = new THREE.Mesh(g, mat); o.frustumCulled = false; p.add(o); patches[i] = o; } return patches[i]; };
  // asked a million times a picture: a capsule's numbers lie ready (set), and nothing here makes an object
  const one = (q, x, y, z) => { const px = x - q.x, py = y - q.y, pz = z - q.z; let t = q.l < 1e-8 ? 0 : (px * q.X + py * q.Y + pz * q.Z) / q.l; t = t < 0 ? 0 : t > 1 ? 1 : t; const a = px - t * q.X, b = py - t * q.Y, c = pz - t * q.Z; return Math.sqrt(a * a + b * b + c * c) - (q.ra + q.R * t); };
  let C = [];
  const field = (x, y, z, list = C) => { let d = 9; for (let i = 0; i < list.length; i++) { const q = list[i], e = one(q, x, y, z), k = q.k, g = k - Math.abs(d - e); if (e < d) d = e; if (g > 0) d -= (g / k) * (g / k) * k * 0.25; } return d; };
  const grad = (x, y, z, list = C, to = new THREE.Vector3()) => { const e = 0.012; return to.set(field(x + e, y, z, list) - field(x - e, y, z, list), field(x, y + e, z, list) - field(x, y - e, z, list), field(x, y, z + e, list) - field(x, y, z - e, list)).normalize(); };
  return { field, grad, set(caps) { C = caps.map((q) => { const [x, y, z] = q.a, X = q.b[0] - x, Y = q.b[1] - y, Z = q.b[2] - z; return { k: q.k, c: q.c, ra: q.ra, rb: q.rb, a: q.a, b: q.b, x, y, z, X, Y, Z, R: q.rb - q.ra, l: X * X + Y * Y + Z * Z }; }); }, draw(mouth) {
    const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const q of C) for (const e of ['a', 'b']) for (let i = 0; i < 3; i++) { const r = q[e === 'a' ? 'ra' : 'rb'] + 0.1; lo[i] = min(lo[i], q[e][i] - r); hi[i] = max(hi[i], q[e][i] + r); }
    const o = lo.map((v) => floor(v / H) * H), n = hi.map((v, i) => Math.ceil((v - o[i]) / H) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz).fill(1), at = (i, j, k) => i + nx * (j + ny * k), Q = 6, bx = Math.ceil(nx / Q), by = Math.ceil(ny / Q), reach = [], block = (i, j, k) => floor(i / Q) + bx * (floor(j / Q) + by * floor(k / Q)), G = new THREE.Vector3(); // reach: which capsules a block feels
    for (let K = 0; K < nz; K += Q) for (let J = 0; J < ny; J += Q) for (let I = 0; I < nx; I += Q) { // only the blocks near the surface, with only the capsules that reach them
      const c = [I, J, K].map((v, i) => o[i] + (v + Q / 2) * H), R = Q * H * 0.9, d = field(...c); if (Math.abs(d) > R + 0.12) { if (d < 0) for (let k = K; k < min(nz, K + Q); k++) for (let j = J; j < min(ny, J + Q); j++) for (let i = I; i < min(nx, I + Q); i++) D[at(i, j, k)] = -1; continue; }
      const near = C.filter((q) => one(q, ...c) < R + 0.35); reach[block(I, J, K)] = near;
      for (let k = K; k < min(nz, K + Q); k++) for (let j = J; j < min(ny, J + Q); j++) for (let i = I; i < min(nx, I + Q); i++) D[at(i, j, k)] = field(o[0] + i * H, o[1] + j * H, o[2] + k * H, near);
    }
    // surface nets: a point in every cell the surface crosses, a square round every edge it crosses
    const id = new Int32Array(nx * ny * nz).fill(-1), V = [], N = [], T = [], v = new Float32Array(8), best = [9, 9, 9];
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let neg = 0, s = 0, X = 0, Y = 0, Z = 0; const w0 = at(i, j, k); for (let q = 0; q < 8; q++) { const d = v[q] = D[w0 + (q & 1) + (q >> 1 & 1) * nx + (q >> 2) * nx * ny]; if (d < 0) neg++; } if (!neg || neg === 8) continue;
      for (let q = 0; q < 8; q++) for (let b = 1; b < 8; b *= 2) { if (q & b) continue; const A = v[q], B = v[q | b]; if ((A < 0) === (B < 0)) continue; const t = A / (A - B); X += (q & 1) + (b === 1 ? t : 0); Y += (q >> 1 & 1) + (b === 2 ? t : 0); Z += (q >> 2) + (b === 4 ? t : 0); s++; }
      const x = o[0] + (i + X / s) * H, y = o[1] + (j + Y / s) * H, z = o[2] + (k + Z / s) * H, g = grad(x, y, z, reach[block(i, j, k)] ?? C, G); best.fill(9); for (const q of C) best[q.c] = min(best[q.c], one(q, x, y, z));
      id[w0] = V.length / 3; V.push(x, y, z); N.push(g.x, g.y, g.z);
      const wide = (z - mouth.z) / mouth.w, dy = y - mouth.y - mouth.curl * wide * wide; // the mouth is painted on, so it can never come off
      T.push(min(best[0], best[2]) - best[1], min(best[0], best[1]) - best[2], x > mouth.x ? 1 - Math.hypot(wide, dy / mouth.h) : -1);
    }
    const tri = [], quad = (out, p, q, r, t) => { const a = id[out ? p : t], b = id[out ? q : r], c = id[out ? r : q], d = id[out ? t : p]; if (a < 0 || b < 0 || c < 0 || d < 0) throw new Error('a hole in the skin'); tri.push(a, b, c, a, c, d); }; for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = D[at(i, j, k)] < 0;
      if (a !== D[at(i + 1, j, k)] < 0) quad(a, at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k));
      if (a !== D[at(i, j + 1, k)] < 0) quad(!a, at(i - 1, j, k - 1), at(i, j, k - 1), at(i, j, k), at(i - 1, j, k));
      if (a !== D[at(i, j, k + 1)] < 0) quad(a, at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k)); }
    const cnt = Math.ceil(tri.length / 3 / TRI); for (let i = 0; i < max(cnt, patches.length); i++) { const q = patch(i); q.visible = i < cnt; if (!q.visible) continue; const A = q.geometry.attributes; let last = 0;
      for (let v = 0; v < TRI * 3; v++) { const w = tri[i * TRI * 3 + v] ?? last; last = w; for (let c = 0; c < 3; c++) { A.position.array[v * 3 + c] = V[w * 3 + c]; A.normal.array[v * 3 + c] = N[w * 3 + c]; A.paint.array[v * 3 + c] = T[w * 3 + c]; } } A.position.needsUpdate = A.normal.needsUpdate = A.paint.needsUpdate = true; }
  } };
}

// ---- words, one dot to one dot of the picture -----------------------------------------------------------------------------
const GLYPHS = { s: '....|....|.###|#...|.##.|...#|###.', p: '.....|.....|####.|#...#|#...#|#...#|####.|#....|#....', e: '.....|.....|.###.|#...#|#####|#....|.###.', a: '.....|.....|.###.|....#|.####|#...#|.####', k: '#...|#...|#..#|#.#.|##..|#.#.|#..#',
  '(': '.#|#.|#.|#.|#.|#.|.#', ')': '#.|.#|.#|.#|.#|.#|#.', h: '#....|#....|####.|#...#|#...#|#...#|#...#', o: '.....|.....|.###.|#...#|#...#|#...#|.###.', g: '.....|.....|.####|#...#|.####|....#|.###.', r: '....|....|#.##|##..|#...|#...|#...',
  'H': '#...#|#...#|#...#|#####|#...#|#...#|#...#', 'A': '.###.|#...#|#...#|#####|#...#|#...#|#...#', '!': '#|#|#|#|#|.|#', ' ': '..|..|..|..|..|..|..' };
// the call itself, a size larger, its brackets two clear curves with room around them
const CALL = { s: '.....|.....|.####|#....|.###.|....#|....#|####.', p: '.....|.....|####.|#...#|#...#|#...#|#...#|####.|#....|#....', e: '.....|.....|.###.|#...#|#####|#....|#...#|.###.', a: '.....|.....|.###.|....#|.####|#...#|#...#|.####', k: '#....|#....|#...#|#..#.|###..|#.#..|#..#.|#...#',
  '(': '...#|..#.|.#..|.#..|.#..|.#..|.#..|..#.|...#', ')': '..#...|...#..|....#.|....#.|....#.|....#.|....#.|...#..|..#...' };
const NIGHT = new THREE.Color('#353c52'), YAW = 0.55, PITCH = 0.32, RIGHT = new THREE.Vector3(cos(YAW), 0, -sin(YAW)), UPWARD = new THREE.Vector3(-sin(YAW) * sin(PITCH), cos(PITCH), -cos(YAW) * sin(PITCH)), NEAR = new THREE.Vector3(sin(YAW) * cos(PITCH), sin(PITCH), cos(YAW) * cos(PITCH));
function word(G, text, colour, half, font = GLYPHS) {
  const rows = [...text].map((ch) => { const g = font[ch]; if (!g) throw new Error('no glyph ' + ch); return g.split('|'); }), w = rows.reduce((t, g) => t + g[0].length + 1, -1), W2 = w + w % 2, k = document.createElement('canvas'); k.width = W2; k.height = 10; // even sizes, so every dot lands on a dot
  const g = k.getContext('2d'); g.fillStyle = '#fff'; let x = 0; for (const q of rows) { q.forEach((line, y) => [...line].forEach((c, i) => { if (c === '#') g.fillRect(x + i, y, 1, 1); })); x += q[0].length + 1; }
  const map = new THREE.CanvasTexture(k); map.magFilter = map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; map.colorSpace = THREE.SRGBColorSpace;
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, alphaTest: 0.5 })); o.scale.set(W2 * half / 60, 10 * half / 60, 1); G.add(o); const full = new THREE.Color(colour);
  return (k2, X, Y) => { o.visible = k2 > 0.03; o.material.color.copy(NIGHT).lerp(full, clamp(k2)); const s = half / 60; o.position.set(0, CY, 0).addScaledVector(RIGHT, Math.round(X / s) * s).addScaledVector(UPWARD, Math.round(Y / s) * s).addScaledVector(NEAR, 3); };
}

// ---- the leaves and the light ----------------------------------------------------------------------------------------------
const HALF = 1.75, CY = 1.42, LEAF = ['#4fb54a', '#8fd048', '#e3c53c', '#3f9a52'];
const toPicture = (p) => { const q = p.clone(); q.y -= CY; return [W / 2 + q.dot(RIGHT) * H / 2 / HALF, H / 2 - q.dot(UPWARD) * H / 2 / HALF]; };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
// his eyes shine: a dithered glow round each of them, behind everything, and gold light on whatever is near
function shine(c, spots, k, r) { if (k < 0.02) return c; const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.drawImage(c, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let l = 0; for (const [a, b] of spots) l = max(l, 1 - Math.hypot(x + 0.5 - a, y + 0.5 - b) / r); l *= k; if (l <= 0) continue; const i = (y * W + x) * 4, t = (B4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
    if (!d[i + 3]) { if (l > 0.55 + 0.3 * t) d.set([214, 150, 40, 255], i); else if (l > t * 0.75) d.set([112, 92, 44, 255], i); } else if (d[i] + d[i + 1] + d[i + 2] > 45 && d[i] < 200) { d[i] = min(255, d[i] + 70 * l); d[i + 1] = min(255, d[i + 1] + 48 * l); } }
  g.putImageData(im, 0, 0); return o; }
// a gust: leaves on a rising screw round him. k 0..1 = how far it has blown; low, high = where it starts and ends; r = how wide
function gust(G, n) {
  const sh = new THREE.Shape(); sh.moveTo(-0.13, 0); sh.quadraticCurveTo(0, 0.1, 0.14, 0); sh.quadraticCurveTo(0, -0.1, -0.13, 0); const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false, curveSegments: 4 }); geo.translate(0, 0, -0.015);
  const B = Array.from({ length: n }, (_, i) => { const g = grp(G); g.userData.detached = true; g.add(new THREE.Mesh(geo, m(LEAF[i % 4]))); return g; });
  return (k, spots, low, high, r, turns = 1.6) => B.forEach((g, i) => { const lag = (i / n) * 0.45, t = clamp((k - lag) / 0.55), on = S(0, 0.16, t) * (1 - S(0.78, 1, t)); g.visible = on > 0.12; if (!g.visible) return;
    const a = i * 2.4 + t * TAU * turns, h = L(low, high, t) + 0.16 * sin(i * 5.1), R = r * (0.8 + 0.3 * t + 0.1 * sin(i * 3.3)); g.position.set(R * cos(a), max(0.12, h), -R * sin(a)); const [X, Y] = toPicture(g.position), clear = S(9, 17, min(...spots.map(([p, q]) => Math.hypot(X - p, Y - q)))); g.visible = clear * on > 0.12; g.scale.setScalar(max(0.01, on * clear) * (1.3 + 0.25 * sin(i * 7))); g.rotation.set(0.9 * sin(i + t * 9), a + TAU / 4, 0.7 + 0.8 * sin(i * 2 + t * 11)); });
}

// ---- the spirit -----------------------------------------------------------------------------------------------------------
// as tall as the trees, he carries a crown of leaves
const TREE = { ...LESHY, horn: [[0.02, 1.6, 0.15], [-0.03, 1.94, 0.66], 0.085, 0.06], fork: [[-0.01, 1.72, 0.36], [0.02, 1.62, 0.84], 0.065, 0.055] }, TREELAUGH = { ...LAUGH, arm: [[-0.02, 1.02, 0.24], [0.0, 0.82, 0.52], 0.11, 0.09], fore: [[0.0, 0.82, 0.52], [0.08, 0.92, 0.8], 0.09, 0.08],
  f1: [[0.08, 0.94, 0.8], [0.14, 1.12, 0.74], 0.07, 0.05], f2: [[0.08, 0.94, 0.8], [0.1, 1.14, 0.88], 0.07, 0.05], f3: [[0.08, 0.94, 0.8], [0.06, 1.04, 1.0], 0.07, 0.05], horn: TREE.horn, fork: TREE.fork, head: [[0.02, 1.36, 0], [0.0, 1.46, 0], 0.28, 0.27] };
const ANSWERS = { leshy: [LESHY, LAUGH, 0], bear: [BEAR, ROAR, 1], owl: [OWL, HOOT, 2], tree: [TREE, TREELAUGH, 0] };
const MW = [[0.16, 0.2], [0.14, 0.14], [0.05, 0.075]], MH = [[0.032, 0.09], [0.034, 0.12], [0.012, 0.07]], CURL = [0.07, 0.04, 0];
// beats: { is, call (second he is called), says, from, to (seconds of the change to the next shape), gone (the change happens while he is blown away), size }
function leshy(secs, BEATS) {
  const G = new THREE.Group(), R = grp(G), body = skin(R), leavesA = gust(G, 22), n = BEATS.length, g0 = BEATS.find((b) => b.gone)?.gone ?? [99, 100, 101, 102], tree = BEATS.find((b) => b.is === 'tree'); let spots = [], glow = 0, wide = 0;
  const eyes = [1, -1].map((s) => { const g = grp(R), e = grp(g), q = grp(e); ball(e, GOLD, 1, 0, 0, 0, 1, 1, 0.6); ball(q, INK, 0.52, 0, 0, 0.42, 0.8, 1, 0.5); return { s, g, e, q, brow: rod(g, MOSS, [-0.75, 1.05, 0.2], [0.75, 1.05, 0.2], 0.27) }; });
  const call = word(G, 'speak()', '#ffe9a8', HALF, CALL), says = BEATS.map((b) => b.says.map(([s, c, x, y, d]) => { const f = word(G, s, c, HALF); return (T, o) => f(env(T, 0.24 + d, 0.36 + d, o, o + 0.2), x, y + 0.06 * S(0.3, 1.3, T)); }));
  const mixv = (A, B, k) => A.map((v, i) => L(v, B[i], k)), sided = (v, s) => (s < 0 ? [v[0], v[1], -v[2]] : v);
  return { G, post: (c) => shine(c, spots, glow, wide), tick(u) {
    const t = (u % 1) * secs; let i = 0; while (i < n - 1 && t >= BEATS[i].to) i++; const b = BEATS[i], j = (i + 1) % n, nx = BEATS[j], c = clamp((t - b.from) / (b.to - b.from)), T = t - b.call, len = b.end ?? 1.05;
    const [A, X, ai] = ANSWERS[b.is], [B, , bi] = ANSWERS[nx.is];
    // it is called, takes a breath, answers
    const ans = env(T, 0.22, 0.46, len, len + 0.32) - 0.12 * bump(T, 0.05, 0.3) + 0.1 * bump(T, 0.32, 0.66), shake = env(T, 0.38, 0.5, len - 0.15, len + 0.15);
    const flow = (late) => { const q = clamp((c - 0.14 - late * 0.9) / 0.62); return S(0, 0.72, q) + 0.13 * sin(PI * clamp((q - 0.5) / 0.5)) ** 2; };
    const get = (nm, q) => (q > 1 ? L(A[nm][q], X[nm][q], ans) : mixv(A[nm][q], X[nm][q], ans)), caps = [];
    for (const q of P) { const k = flow(q.late), up = q.up === null ? null : caps[q.up], pa = q.up === null ? null : P[q.up].n;
      // every part is placed from the one it grows out of, so it can lag behind and never come off
      const rel = (F, e) => { const p = F(q.n, e), z = pa ? F(pa, 1) : [0, 0, 0]; return sided(p, q.s).map((v, h) => v - sided(z, P[q.up ?? 0].s)[h] * (pa ? 1 : 0)); }, f2 = (nm, e) => B[nm][e];
      const r = (e) => max(0.03, L(get(q.n, e), f2(q.n, e), k)), o = up ? up.b0 : [0, 0, 0], a = mixv(rel(get, 0), rel(f2, 0), k).map((v, h) => v + o[h]), e = mixv(rel(get, 1), rel(f2, 1), k).map((v, h) => v + o[h]); caps.push({ ...q, a, b: e, b0: e, ra: r(2), rb: r(3) }); }
    // the crown of leaves on his antlers
    const crown = (b.is === 'tree' ? 1 - S(0.0, 0.3, c) : 0) + (nx.is === 'tree' ? S(0.6, 0.95, c) : 0);
    if (crown > 0.02) for (const q of caps.filter((v) => v.n === 'horn' || v.n === 'fork')) caps.push({ n: 'crown', c: 1, k: 0.03, a: [...q.b0], b: q.b0.map((v, h) => v + [0, 0.04, 0][h]), ra: (q.n === 'horn' ? 0.185 : 0.16) * crown, rb: (q.n === 'horn' ? 0.165 : 0.14) * crown });
    // weight: down, up and round, down again, settle
    const hid = b.gone ? 0 : 1, breath = 0.012 * sin(TAU * u * floor(secs * 1.15)), squash = hid * (0.2 * bump(c, 0.0, 0.3) - 0.17 * bump(c, 0.22, 0.68) + 0.13 * bump(c, 0.62, 0.84) - 0.05 * bump(c, 0.8, 1)) + breath, sy = 1 - squash, sx = 1 / Math.sqrt(sy);
    const wring = hid * (0.75 * bump(c, 0.12, 0.56) - 0.28 * bump(c, 0.5, 0.84)), jig = 0.03 * shake * sin(T * TAU * (ai === 1 ? 7.8 : 3.9)), sway = 0.05 * sin(TAU * u * 3);
    const move = (p) => { const q = (wring + sway * 0.6) * (p[1] - 0.3), x = p[0] * sx, z = p[2] * sx; return [x * cos(q) - z * sin(q), max(0, p[1] * sy) + jig * p[1], x * sin(q) + z * cos(q)]; };
    for (const q of caps) { q.a = move(q.a); q.b = move(q.b); q.a[1] = max(q.ra, q.a[1]); q.b[1] = max(q.rb, q.b[1]); if (q.n === 'tip') { q.b[2] += 0.07 * sin(TAU * u * 6) + hid * 0.2 * (bump(c, 0.3, 0.6) - bump(c, 0.55, 0.85)); q.b[0] += 0.05 * shake * sin(T * TAU * 3.4); } }
    body.set(caps); R.rotation.y = L(A.yaw, B.yaw, flow(0.06));
    // how large he is; how much of him the wind has left
    const sz = b.shrink ? (c < 0.45 ? L(b.size, b.shrink, S(0, 0.42, c)) : L(b.shrink, nx.size, S(0.62, 0.92, c) + 0.14 * bump(c, 0.8, 1))) : L(b.size, nx.size, S(0.3, 0.75, c)) + 0.05 * (b.is === 'tree' ? bump(T, 0.1, 0.7) : 0); R.scale.setScalar(sz);
    const away = S(g0[0], g0[1], t) * (1 - clamp((t - g0[2]) / (g0[3] - g0[2]))), back = t > g0[2]; U.uSize.value = sz; U.uLeft.value = away > 0 ? L(back ? 3.3 : 3.0, -0.05, away) : 9;
    U.uDark.value = tree ? 0.86 * S(g0[1], g0[2], t) * (1 - S(tree.call + 0.42, tree.call + 0.75, t)) : 0; U.uFront.value = !b.gone && !b.shrink ? L(-0.5, 2.7, S(0.08, 0.85, c)) : -9;
    // the face rides on the head
    const hd = caps[2], kf = flow(0.1), relE = (nm) => { const p1 = mixv(A[nm], X[nm], ans), h1 = mixv(A.head[1], X.head[1], ans), p2 = B[nm], h2 = B.head[1]; return (s) => mixv(p1.map((v, h) => v - h1[h]), p2.map((v, h) => v - h2[h]), kf).map((v, h) => (h === 2 ? v * s : v) + hd.b0[h]); }, eyeAt = relE('eye'), mouthAt = relE('mouth');
    const er = L(A.r, B.r, kf) * (1 + 0.25 * S(0.6, 1, away)), sly = env(T, len + 0.05, len + 0.2, len + 0.42, len + 0.6) * (b.sly ?? 1), look = bump(t, g0[1] + 0.02, g0[2] + 0.1), shut = max(bump(T, 0.05, 0.24), hid * 0.75 * bump(c, 0.0, 0.3), bump(t, g0[1] + 0.02, g0[1] + 0.24));
    const up = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4(), mid = new THREE.Vector3();
    for (const e of eyes) { const p = new THREE.Vector3(...move(eyeAt(e.s))); let g; for (let q = 0; q < 6; q++) { g = body.grad(p.x, p.y, p.z); p.addScaledVector(g, -body.field(p.x, p.y, p.z)); } mid.addScaledVector(p, 0.5);
      g.y *= 0.5; g.x += 0.5; g.normalize(); const rx = up.clone().cross(g).normalize(), uy = g.clone().cross(rx); M.makeBasis(rx, uy, g); e.g.quaternion.setFromRotationMatrix(M); e.g.position.copy(p).addScaledVector(g, -0.2 * er); e.g.scale.setScalar(er);
      const wink = e.s < 0 ? bump(T, len + 0.12, len + 0.42) * (b.sly ?? 1) : 0, laugh = ai === 0 ? 0.5 * shake : 0, o = 1 - 0.88 * max(shut, wink, laugh); e.e.scale.set(1, o, 1); e.q.position.set(0.16 * sly, 0.2 * look, 0); const bs = 1 - S(0.55, 0.9, away); e.brow.visible = bs > 0.05; e.brow.scale.setScalar(max(0.01, bs)); e.brow.position.y = 1.0 - 0.45 * (1 - o) + 0.22 * ans + (e.s > 0 ? 0.35 * sly : 0); e.brow.rotation.z = PI / 2 - e.s * (0.1 + (ai === 1 ? 0.25 * ans : 0)); }
    U.uEye.value.copy(mid);
    const mo = move(mouthAt(1)), open = max(0, ans) * (0.8 + 0.2 * sin(T * TAU * 3.75)), pick = (F, f, o2) => L(F[f][0], F[f][1], o2);
    body.draw({ x: hd.b[0], y: mo[1], z: mo[2], w: max(0.02, L(pick(MW, ai, open), MW[bi][0], kf)), h: max(0.012, L(pick(MH, ai, open), MH[bi][0], kf)), curl: L(CURL[ai], CURL[bi], kf) * (1 - 0.6 * open) });
    // the call never changes; it lights up each time it is made
    const lit = (T1) => env(T1, 0, 0.1, 0.4, 0.8); call(0.65 + 0.35 * max(lit(T), lit(t - nx.call), lit(t - secs - nx.call)), 0, 1.53);
    says.forEach((l, q) => l.forEach((f) => f(q === i ? T : -1, len + 0.05)));
    // the light of his eyes
    G.updateMatrixWorld(true); spots = eyes.map((e) => toPicture(e.g.getWorldPosition(new THREE.Vector3()))); glow = S(g0[0] + 0.2, g0[1], t) * (tree ? 1 - S(tree.call + 0.2, tree.call + 1.2, t) : 0) * (1 - 0.5 * shut); wide = 16 * sz;
    // the leaves, which part before his eyes
    if (t > g0[0]) leavesA(clamp((t - g0[0]) / (g0[3] + 0.35 - g0[0])), spots, 0.2, 2.45, 1.0, 2.2); else leavesA(c, spots, 0.1, 2.3, 0.95);
  } };
}
const HA = '#8fe08a', RO = '#ff9d7a', HO = '#9fd4ff';
const GRAND = [
  { is: 'leshy', size: 1, call: 0, says: [['ha ha!', HA, 1.25, 0.55, 0]], from: 1.45, to: 2.45 },
  { is: 'bear', size: 1, call: 2.4, says: [['roar!', RO, 1.25, 0.45, 0]], sly: 0, end: 0.9, from: 3.55, to: 4.55 },
  { is: 'owl', size: 1, call: 4.45, says: [['hoo hoo!', HO, 1.2, 0.4, 0]], sly: 0, end: 0.9, from: 6.05, to: 6.9, gone: [5.6, 6.2, 6.7, 7.5] },
  { is: 'tree', size: 1.32, call: 7.4, says: [['HA', HA, -1.72, 0.62, 0.3], ['HA!', HA, 1.72, 0.5, 0.6]], sly: 0, end: 1.35, from: 8.85, to: 10, shrink: 0.48 },
];
sketch('leshy-runtime--grand', () => leshy(10, GRAND), HALF, CY, 0, 10);

// Set e18: the leshy, a spirit that flows from one shape into the next. His skin is one surface, worked out anew for every picture from soft
// capsules that melt together, so nothing is swapped: arms become forelegs become wings, antlers become ears become tufts.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, ball, rod, INK, sketch } from '../lib/kit.js';
import { show } from '../lib/signs.js';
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
function skin(p) {
  const base = m('#ffffff'), mat = new THREE.MeshToonMaterial({ color: BIRCH, gradientMap: base.gradientMap, side: THREE.FrontSide });
  mat.onBeforeCompile = (s) => { s.uniforms.cM = { value: new THREE.Color(MOSS) }; s.uniforms.cB = { value: new THREE.Color(BARK) }; s.uniforms.cI = { value: new THREE.Color('#3a1420') };
    s.vertexShader = 'attribute vec3 paint; varying vec3 vPaint;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaint = paint;');
    s.fragmentShader = 'varying vec3 vPaint; uniform vec3 cM, cB, cI;\n' + s.fragmentShader.replace('#include <color_fragment>', 'if (vPaint.z > 0.0) diffuseColor.rgb = cI; else if (vPaint.y > 0.0) diffuseColor.rgb = cB; else if (vPaint.x > 0.0) diffuseColor.rgb = cM;'); };
  const H = 0.042, patches = [], TRI = 120; // drawn as small patches, so the loose-part check can feel all of it
  const patch = (i) => { if (!patches[i]) { const g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'paint']) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(TRI * 9), 3)); const o = new THREE.Mesh(g, mat); o.frustumCulled = false; p.add(o); patches[i] = o; } return patches[i]; };
  const one = (q, x, y, z) => { const bxx = q.b[0] - q.a[0], by = q.b[1] - q.a[1], bz = q.b[2] - q.a[2], px = x - q.a[0], py = y - q.a[1], pz = z - q.a[2], l = bxx * bxx + by * by + bz * bz, t = l < 1e-8 ? 0 : clamp((px * bxx + py * by + pz * bz) / l); return Math.hypot(px - t * bxx, py - t * by, pz - t * bz) - (q.ra + (q.rb - q.ra) * t); };
  let C = [];
  const field = (x, y, z, list = C) => { let d = 9; for (const q of list) { const e = one(q, x, y, z), k = q.k, h = max(0, k - Math.abs(d - e)) / k; d = min(d, e) - h * h * k * 0.25; } return d; };
  const grad = (x, y, z) => { const e = 0.012, g = new THREE.Vector3(field(x + e, y, z) - field(x - e, y, z), field(x, y + e, z) - field(x, y - e, z), field(x, y, z + e) - field(x, y, z - e)); return g.normalize(); };
  return { field, grad, set(caps) { C = caps; }, draw(mouth) {
    const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const q of C) for (const e of ['a', 'b']) for (let i = 0; i < 3; i++) { const r = q[e === 'a' ? 'ra' : 'rb'] + 0.1; lo[i] = min(lo[i], q[e][i] - r); hi[i] = max(hi[i], q[e][i] + r); }
    const o = lo.map((v) => floor(v / H) * H), n = hi.map((v, i) => Math.ceil((v - o[i]) / H) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz).fill(1), at = (i, j, k) => i + nx * (j + ny * k), Q = 6;
    for (let K = 0; K < nz; K += Q) for (let J = 0; J < ny; J += Q) for (let I = 0; I < nx; I += Q) { // only the blocks near the surface, with only the capsules that reach them
      const c = [I, J, K].map((v, i) => o[i] + (v + Q / 2) * H), R = Q * H * 0.9, d = field(...c); if (Math.abs(d) > R + 0.12) { if (d < 0) for (let k = K; k < min(nz, K + Q); k++) for (let j = J; j < min(ny, J + Q); j++) for (let i = I; i < min(nx, I + Q); i++) D[at(i, j, k)] = -1; continue; }
      const near = C.filter((q) => one(q, ...c) < R + 0.35);
      for (let k = K; k < min(nz, K + Q); k++) for (let j = J; j < min(ny, J + Q); j++) for (let i = I; i < min(nx, I + Q); i++) D[at(i, j, k)] = field(o[0] + i * H, o[1] + j * H, o[2] + k * H, near);
    }
    // surface nets: a point in every cell the surface crosses, a square round every edge it crosses
    const id = new Int32Array(nx * ny * nz).fill(-1), V = [], N = [], T = [];
    for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      let neg = 0, s = 0, X = 0, Y = 0, Z = 0; const v = []; for (let q = 0; q < 8; q++) { const d = D[at(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; v.push(d); if (d < 0) neg++; } if (!neg || neg === 8) continue;
      for (let q = 0; q < 8; q++) for (const b of [1, 2, 4]) { if (q & b) continue; const A = v[q], B = v[q | b]; if ((A < 0) === (B < 0)) continue; const t = A / (A - B); X += (q & 1) + (b === 1 ? t : 0); Y += (q >> 1 & 1) + (b === 2 ? t : 0); Z += (q >> 2) + (b === 4 ? t : 0); s++; }
      const x = o[0] + (i + X / s) * H, y = o[1] + (j + Y / s) * H, z = o[2] + (k + Z / s) * H, g = grad(x, y, z), best = [9, 9, 9]; for (const q of C) best[q.c] = min(best[q.c], one(q, x, y, z));
      id[at(i, j, k)] = V.length; V.push([x, y, z]); N.push([g.x, g.y, g.z]);
      const wide = (z - mouth.z) / mouth.w, dy = y - mouth.y - mouth.curl * wide * wide; // the mouth is painted on, so it can never come off
      T.push([min(best[0], best[2]) - best[1], min(best[0], best[1]) - best[2], x > mouth.x ? 1 - Math.hypot(wide, dy / mouth.h) : -1]);
    }
    const F = [], quad = (out, ...q) => F.push(out ? q : q.reverse()); for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = D[at(i, j, k)] < 0;
      if (a !== D[at(i + 1, j, k)] < 0) quad(a, at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k));
      if (a !== D[at(i, j + 1, k)] < 0) quad(!a, at(i - 1, j, k - 1), at(i, j, k - 1), at(i, j, k), at(i - 1, j, k));
      if (a !== D[at(i, j, k + 1)] < 0) quad(a, at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k)); }
    const tri = F.flatMap((q) => { const [a, b, c, d] = q.map((v) => id[v]); if (min(a, b, c, d) < 0) throw new Error('a hole in the skin'); return [a, b, c, a, c, d]; });
    const cnt = Math.ceil(tri.length / 3 / TRI); for (let i = 0; i < max(cnt, patches.length); i++) { const q = patch(i); q.visible = i < cnt; if (!q.visible) continue; const A = q.geometry.attributes; let last = 0;
      for (let v = 0; v < TRI * 3; v++) { const w = tri[i * TRI * 3 + v] ?? last; last = w; A.position.setXYZ(v, ...V[w]); A.normal.setXYZ(v, ...N[w]); A.paint.setXYZ(v, ...T[w]); } A.position.needsUpdate = A.normal.needsUpdate = A.paint.needsUpdate = true; }
  } };
}

// ---- words, one dot to one dot of the picture -----------------------------------------------------------------------------
const GLYPHS = { s: '....|....|.###|#...|.##.|...#|###.', p: '.....|.....|####.|#...#|#...#|#...#|####.|#....|#....', e: '.....|.....|.###.|#...#|#####|#....|.###.', a: '.....|.....|.###.|....#|.####|#...#|.####', k: '#...|#...|#..#|#.#.|##..|#.#.|#..#',
  '(': '.#|#.|#.|#.|#.|#.|.#', ')': '#.|.#|.#|.#|.#|.#|#.', h: '#....|#....|####.|#...#|#...#|#...#|#...#', o: '.....|.....|.###.|#...#|#...#|#...#|.###.', g: '.....|.....|.####|#...#|.####|....#|.###.', r: '....|....|#.##|##..|#...|#...|#...',
  '!': '#|#|#|#|#|.|#', ' ': '..|..|..|..|..|..|..' };
// the call itself, a size larger, its brackets two clear curves with room around them
const CALL = { s: '.....|.....|.####|#....|.###.|....#|....#|####.', p: '.....|.....|####.|#...#|#...#|#...#|#...#|####.|#....|#....', e: '.....|.....|.###.|#...#|#####|#....|#...#|.###.', a: '.....|.....|.###.|....#|.####|#...#|#...#|.####', k: '#....|#....|#...#|#..#.|###..|#.#..|#..#.|#...#',
  '(': '...#|..#.|.#..|.#..|.#..|.#..|.#..|..#.|...#', ')': '..#...|...#..|....#.|....#.|....#.|....#.|....#.|...#..|..#...' };
const NIGHT = new THREE.Color('#353c52'), YAW = 0.55, PITCH = 0.32, RIGHT = new THREE.Vector3(cos(YAW), 0, -sin(YAW)), UPWARD = new THREE.Vector3(-sin(YAW) * sin(PITCH), cos(PITCH), -cos(YAW) * sin(PITCH)), NEAR = new THREE.Vector3(sin(YAW) * cos(PITCH), sin(PITCH), cos(YAW) * cos(PITCH));
function word(G, text, colour, half, font = GLYPHS) {
  const rows = [...text].map((ch) => { const g = font[ch]; if (!g) throw new Error('no glyph ' + ch); return g.split('|'); }), w = rows.reduce((t, g) => t + g[0].length + 1, -1), W2 = w + w % 2, k = document.createElement('canvas'); k.width = W2; k.height = 10; // even sizes, so every dot lands on a dot
  const g = k.getContext('2d'); g.fillStyle = '#fff'; let x = 0; for (const q of rows) { q.forEach((line, y) => [...line].forEach((c, i) => { if (c === '#') g.fillRect(x + i, y, 1, 1); })); x += q[0].length + 1; }
  const map = new THREE.CanvasTexture(k); map.magFilter = map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; map.colorSpace = THREE.SRGBColorSpace;
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, alphaTest: 0.5 })); o.scale.set(W2 * half / 60, 10 * half / 60, 1); G.add(o); const full = new THREE.Color(colour);
  return (k2, X, Y) => { o.visible = k2 > 0.03; o.material.color.copy(NIGHT).lerp(full, clamp(k2)); const s = half / 60; o.position.set(0, 1.05, 0).addScaledVector(RIGHT, Math.round(X / s) * s).addScaledVector(UPWARD, Math.round(Y / s) * s).addScaledVector(NEAR, 3); };
}

// ---- the spirit -----------------------------------------------------------------------------------------------------------
const HOLD = 0.56; // of each third: the rest is the change
const HALF = 1.45;
function leshy() {
  const G = new THREE.Group(), R = grp(G), body = skin(R);
  const eyes = [1, -1].map((s) => { const g = grp(R), e = grp(g), q = grp(e); ball(e, GOLD, 1, 0, 0, 0, 1, 1, 0.6); ball(q, INK, 0.52, 0, 0, 0.42, 0.8, 1, 0.5); return { s, g, e, q, brow: rod(g, MOSS, [-0.75, 1.05, 0.2], [0.75, 1.05, 0.2], 0.27) }; });
  const call = word(G, 'speak()', '#ffe9a8', HALF, CALL), says = [['ha ha!', '#8fe08a'], ['roar!', '#ff9d7a'], ['hoo hoo!', '#9fd4ff']].map(([s, c]) => word(G, s, c, HALF));
  const mixv = (A, B, k) => A.map((v, i) => L(v, B[i], k)), sided = (v, s) => (s < 0 ? [v[0], v[1], -v[2]] : v);
  return { G, tick(u) {
    const w = (u % 1) * 3, i = min(2, floor(w)), v = w - i, j = (i + 1) % 3, c = clamp((v - HOLD) / (1 - HOLD)); // c: how far through the change
    // it is called, takes a breath, answers
    const ans = env(v, 0.1, 0.19, 0.37, 0.5) - 0.12 * bump(v, 0.03, 0.13) + 0.1 * bump(v, 0.14, 0.26), shake = env(v, 0.16, 0.2, 0.32, 0.42);
    const flow = (late) => { const t = clamp((c - 0.14 - late * 0.9) / 0.62); return S(0, 0.72, t) + 0.13 * sin(PI * clamp((t - 0.5) / 0.5)) ** 2; };
    const A = FORMS[i], B = FORMS[j], X = CALLED[i], get = (n, q) => { const a = q === 2 || q === 3 ? L(A[n][q], X[n][q], ans) : mixv(A[n][q], X[n][q], ans); return a; };
    const K = flow(0.05), caps = [];
    for (const q of P) { const k = flow(q.late), up = q.up === null ? null : caps[q.up], pa = q.up === null ? null : P[q.up].n;
      // every part is placed from the one it grows out of, so it can lag behind and never come off
      const rel = (F, e) => { const b = F(q.n, e), z = pa ? F(pa, 1) : [0, 0, 0]; return sided(b, q.s).map((t, h) => t - sided(z, P[q.up ?? 0].s)[h] * (pa ? 1 : 0)); }, f1 = get, f2 = (n, e) => B[n][e];
      const r = (e) => max(0.03, L(f1(q.n, e), f2(q.n, e), k)); const o = up ? up.b0 : [0, 0, 0];
      const a = mixv(rel(f1, 0), rel(f2, 0), k).map((t, h) => t + o[h]), b = mixv(rel(f1, 1), rel(f2, 1), k).map((t, h) => t + o[h]); caps.push({ ...q, a, b, b0: b, ra: r(2), rb: r(3) }); }
    // weight: down, up and round, down again, settle
    const squash = 0.2 * bump(c, 0.0, 0.3) - 0.17 * bump(c, 0.22, 0.68) + 0.13 * bump(c, 0.62, 0.84) - 0.05 * bump(c, 0.8, 1) + 0.012 * sin(TAU * u * 9) * (1 - bump(c, 0, 1)) , sy = 1 - squash, sx = 1 / Math.sqrt(sy);
    const wring = 0.75 * bump(c, 0.12, 0.56) - 0.28 * bump(c, 0.5, 0.84), jig = 0.03 * shake * sin(v * TAU * 3 * (i === 1 ? 7 : 3.5)), sway = 0.05 * sin(TAU * u * 3);
    const move = (p) => { const t = (wring + sway * 0.6) * (p[1] - 0.3), x = p[0] * sx, z = p[2] * sx; return [x * cos(t) - z * sin(t), max(0.0, p[1] * sy) + jig * p[1], x * sin(t) + z * cos(t)]; };
    for (const q of caps) { q.a = move(q.a); q.b = move(q.b); q.a[1] = max(q.ra, q.a[1]); q.b[1] = max(q.rb, q.b[1]); if (q.n === 'tip') { q.b[2] += 0.07 * sin(TAU * u * 6) + 0.2 * (bump(c, 0.3, 0.6) - bump(c, 0.55, 0.85)); q.b[0] += 0.05 * shake * sin(v * TAU * 9); } }
    body.set(caps); R.rotation.y = L(A.yaw, B.yaw, flow(0.06));
    // the face rides on the head
    const hd = caps[2], kf = flow(0.1), face = (F1, F2) => move(mixv(F1, F2, kf).map((t, h) => t + 0)), headAt = (F) => F.head[1], relE = (n, s) => { const p1 = mixv(A[n], X[n], ans), h1 = mixv(headAt(A), headAt(X), ans), p2 = B[n], h2 = headAt(B); return mixv(p1.map((t, h) => t - h1[h]), p2.map((t, h) => t - h2[h]), kf).map((t, h) => (h === 2 ? t * s : t) + hd.b0[h]); };
    const er = L(A.r, B.r, kf), sly = env(v, 0.44, 0.5, 0.6, 0.7), shut = max(bump(v, 0.03, 0.09), 0.75 * bump(c, 0.0, 0.3));
    const q0 = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1), up = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4();
    for (const e of eyes) { const p = new THREE.Vector3(...move(relE('eye', e.s))); let g; for (let t = 0; t < 6; t++) { g = body.grad(p.x, p.y, p.z); p.addScaledVector(g, -body.field(p.x, p.y, p.z)); }
      g.y *= 0.5; g.x += 0.5; g.normalize(); const rx = up.clone().cross(g).normalize(), uy = g.clone().cross(rx); M.makeBasis(rx, uy, g); e.g.quaternion.setFromRotationMatrix(M); e.g.position.copy(p).addScaledVector(g, -0.2 * er); e.g.scale.setScalar(er);
      const wink = e.s < 0 ? bump(v, 0.47, 0.6) : 0, laugh = i === 0 ? 0.5 * shake : 0, o = 1 - 0.88 * max(shut, wink, laugh); e.e.scale.set(1, o, 1); e.q.position.set(0.16 * sly, 0, 0); e.brow.position.y = 1.0 - 0.45 * (1 - o) + 0.22 * ans + (e.s > 0 ? 0.35 * sly : 0); e.brow.rotation.z = PI / 2 - e.s * (0.1 + (i === 1 ? 0.25 * ans : 0)); }
    const mo = move(relE('mouth', 1)), open = max(0, ans) * (0.8 + 0.2 * sin(v * TAU * 10)), MW = [[0.16, 0.2], [0.14, 0.14], [0.05, 0.075]], MH = [[0.032, 0.09], [0.034, 0.12], [0.012, 0.07]], pick = (T, f, o2) => L(T[f][0], T[f][1], o2);
    body.draw({ x: hd.b[0], y: mo[1], z: mo[2], w: max(0.02, L(pick(MW, i, open), MW[j][0], kf)), h: max(0.012, L(pick(MH, i, open), MH[j][0], kf)), curl: L([0.07, 0.04, 0][i], [0.07, 0.04, 0][j], kf) * (1 - 0.6 * open) });
    call(0.65 + 0.35 * env(v, 0.0, 0.04, 0.14, 0.3), 0, 1.28 - 0.025 * bump(v, 0.0, 0.12));
    says.forEach((f, n) => f(n === i ? env(v, 0.13, 0.17, 0.42, 0.5) : 0, [1.08, 1.18, 1.0][n], [0.66, 0.7, 0.72][n] + 0.05 * S(0.13, 0.5, v)));
  } };
}
sketch('leshy-runtime', leshy, HALF, 1.05, 0, 8);

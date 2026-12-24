// Set e3: runtime critters mended after the owner's picks, and the hot potato. Each block is one source's helpers and its critters, copied and reworked.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import { face as front, zed, bang, pop, show as showK } from '../lib/signs.js';
const PI = Math.PI;

{ // ---- moss back
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { let i = 0; while (i < k.length - 2 && u > k[i + 1][0]) i++; return L(k[i][1], k[i + 1][1], S(k[i][0], k[i + 1][0], u)); };
const over = (t, a, b) => { const k = min(1, max(0, (t - a) / (b - a))); return 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; };
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
const place = (o, a, b) => { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); };
const free = (o) => { o.userData.detached = true; return o; };
const ring = (p, c, R, r, x, y, z) => add(p, new THREE.TorusGeometry(R, r, 8, 24), c, x, y, z);
const size = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };
const own = (o) => { o.material = o.material.clone(); return o.material; };
const prism = (pts, d) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), { depth: d, bevelEnabled: false });
/** shut for a moment round each time given */
const blink = (u, ...at) => 1 - 0.9 * max(0, ...at.map((a) => 1 - Math.abs(u - a) / 0.018));
/** an eye looking along +z */
const eye = (p, x, y, z, r = 0.1) => { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const q = ball(e, INK, r * 0.55, 0, 0, r * 0.45, 1, 1, 0.6); return { e, q }; };


function moss() {
  const G = new THREE.Group(), R = grp(G);
  const SKIN = '#8fa3c4', SHELL = '#5f719a';
  const C = grp(R), Y = grp(C), B = grp(Y);
  ball(B, SHELL, 0.56, -0.05, 0.3, 0, 1.15, 0.85, 0.95); ball(B, SKIN, 0.54, -0.05, 0.25, 0, 1.18, 0.4, 0.98);
  const head = grp(B, 0.55, 0.3, 0); ball(head, SKIN, 0.24, 0.05, 0, 0);
  const eyes = [-1, 1].map((s) => { const e = grp(head, 0.2, 0.07, s * 0.16); ball(e, PALE, 0.085, 0, 0, 0); ball(e, INK, 0.047, 0.047, 0, s * 0.05); return e; });
  const feet = [[0.32, 0.3], [-0.42, 0.3], [0.32, -0.3], [-0.42, -0.3]].map(([x, z]) => ({ x, z, o: ball(Y, SKIN, 0.13, x, 0.085, z, 1.2, 0.7, 1) }));
  const sprig = (x, y, z, s) => { const g = grp(B, x, y, z); for (const [dx, dy, r] of [[0, 0.04, 0.13], [-0.1, 0.0, 0.09], [0.11, 0.01, 0.09], [0.02, 0.13, 0.08]]) ball(g, '#63c45a', r, dx, dy, 0); ball(g, '#a6e87a', 0.045, 0.02, 0.19, 0.06); g.userData.s = s; return g; };
  const moss = [sprig(-0.12, 0.76, 0, 1.15), sprig(-0.43, 0.66, 0.14, 0.85)], fresh = sprig(0.24, 0.72, 0.14, 1.3);
  ball(fresh, '#ff9ac0', 0.07, 0.02, 0.24, 0.04);
  // the broom: bristles down, the handle leaning back
  const broom = free(grp(G)); 
  bx(broom, '#c23b32', 0.2, 0.13, 0.36, 0, 0.27, 0);
  for (let i = -3; i <= 3; i++) for (const z of [-0.1, 0.1]) rod(broom, i % 2 ? '#f2c94c' : '#d9a62e', [i * 0.028, 0.24, z], [i * 0.075, 0.02, z * 1.3], 0.036, 0.026);
  rod(broom, '#c98d52', [0, 0.3, 0], [-0.2, 0.92, 0], 0.045); ball(broom, '#c98d52', 0.06, -0.2, 0.92, 0);
  // its way round the sleeper, k 0..1: up to its back, out in front of it, past it and away
  const WAY = new THREE.CatmullRomCurve3([[-0.95, 0, 0.12], [-0.8, 0, 0.6], [-0.4, 0, 0.98], [0.2, 0, 1.02], [0.85, 0, 0.98], [1.45, 0, 0.9]].map((q) => new THREE.Vector3(...q)));
  const way = (k) => WAY.getPointAt(min(1, max(0, k)));
  // fresh litter: two bits behind the sleeper, two in front. k = where on the way it lies when the broom comes round
  const litter = [['#e0604f', 0.1, 0], ['#f2eee2', 0.15, 0.1], ['#58b7d8', 0.6, 0.02], ['#f0a03c', 0.76, 0.08]].map(([c, k, dz], i) => { const g = free(grp(G)); add(g, new THREE.IcosahedronGeometry(0.115, 1), c, 0, 0.1, 0); return { g, k, dz, i }; });
  const zs = [0, 1].map(() => { const g = front(G, 0, 1, 0); zed(g, '#cfe3ff', 0.36); return g; });
  return { G, tick(u) {
    const t = u * 7;
    const pats = bump(t, 2.15, 2.5) + bump(t, 2.5, 2.85), wake = env(t, 5.15, 5.4, 6.05, 6.35), br = sin(u * TAU * 5);
    C.position.set(0.3, 0, 0); Y.rotation.y = -0.4;
    feet.forEach((f) => f.o.position.set(f.x, 0.085, f.z));
    B.position.y = 0.005; B.scale.set(1, 1 + 0.03 * br, 1);
    head.position.set(0.39 + 0.12 * wake, 0.23 + 0.07 * wake, 0); head.rotation.z = -0.15 + 0.3 * wake;
    eyes.forEach((e) => { e.scale.y = 0.1 + 0.9 * wake * blink(u, 0.82); });
    moss.forEach((g, i) => { const s = g.userData.s * 1.12; g.scale.set(s * (1 + 0.1 * pats), s * (1 - 0.22 * pats), s); g.rotation.z = 0.05 * sin(u * TAU * 4 + i); });
    size(fresh, fresh.userData.s * 1.1 * over(t, 4.85, 5.5) * (1 - S(6.35, 6.95, t))); fresh.rotation.z = 0.16 * sin((t - 4.8) * 11) * env(t, 5.0, 5.2, 5.6, 6.0);
    // broom: sweeps up to the sleeper, lifts, pats the moss, thinks better of it, goes round
    const s1 = S(0.95, 1.75, t), up = S(1.8, 2.12, t) * (1 - S(2.95, 3.3, t)), k = S(3.25, 4.75, t), p = way(k);
    const x0 = L(-1.3, p.x, s1), z0 = L(0.05, p.z, s1);
    broom.position.set(L(x0, -0.22, up), L(0.03 * Math.abs(sin(k * PI * 7)), 1.0 - 0.13 * pats, up), L(z0, 0.1, up));
    broom.rotation.z = 0.16 * sin(s1 * PI * 4) + 0.14 * sin(k * PI * 10) + 0.12 * up - 0.12 * pats + 0.28 * bump(t, 2.85, 3.3);
    showK(broom, 1.05 * S(0.8, 1.0, t) * (1 - S(4.6, 4.85, t)));
    litter.forEach(({ g, k: k0, dz, i }) => { const lead = 0.1 + (i % 2) * 0.05 + (i > 1 ? 0.03 : 0), home = way(k0); let q = home, roll = 0;
      if (i < 2) { const rest = -1.02 + i * 0.22; if (k <= 0) { const f = S(1.0, 1.75, t); q = new THREE.Vector3(L(rest, home.x, f), 0, L(0.12, home.z, f)); roll = f * 2; } }
      if (k > 0) { const kk = max(k0, k + lead); q = way(kk); roll = 2 * (i < 2) + (kk - k0) * 14; }
      const drop = S(0.02 + i * 0.12, 0.42 + i * 0.12, t), hop = 0.12 * bump(t, 0.42 + i * 0.12, 0.72 + i * 0.12);
      g.position.set(q.x, 1.1 * (1 - drop) ** 2 + hop, q.z + dz); g.children[0].rotation.z = -roll;
      showK(g, S(0.0 + i * 0.12, 0.14 + i * 0.12, t) * (1 - S(0.93, 1.02, k + lead))); });
    zs.forEach((g, i) => { const q = (u * 5 + i * 0.5) % 1; g.position.set(0.96 + 0.28 * q, 0.74 + 0.56 * q, 0); showK(g, sin(PI * q) ** 0.4 * (0.6 + 0.4 * q) * (1 - env(t, 4.9, 5.15, 6.2, 6.5))); });
  } };
}
sketch('moss-back-runtime--rev', moss, 1.4, 0.8, 0, 7);
}

{ // ---- shapeless
const PINK = { body: '#e9a7a6', pale: '#f4c8bd', lip: '#b9486a', fin: '#cf7f95', spot: '#b9788f', gape: '#4a1730', word: '#f3cbc8' };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const N = (x, y, z) => V(x, y, z).normalize();
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => (u > a && u < b ? sin(Math.PI * (u - a) / (b - a)) ** 2 : 0);
const show = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };

// ---- the words -------------------------------------------------------------------------------------------------------
// a tiny lower-case pixel face, one texel to one pixel of the picture; sprites always face the viewer
const GLYPHS = { h: '#....|#....|####.|#...#|#...#|#...#|#...#', p: '.....|.....|####.|#...#|####.|#....|#....', u: '.....|.....|#...#|#...#|#...#|#...#|.####', '=': '....|....|####|....|####|....|....', ' ': '..|..|..|..|..|..|..', a: '.....|.....|.###.|....#|.####|#...#|.####', b: '#....|#....|####.|#...#|#...#|#...#|####.', c: '....|....|.###|#...|#...|#...|.###',
  d: '....#|....#|.####|#...#|#...#|#...#|.####', e: '.....|.....|.###.|#...#|#####|#....|.###.', f: '..##|.#..|####|.#..|.#..|.#..|.#..',
  i: '#|.|#|#|#|#|#', l: '#.|#.|#.|#.|#.|#.|.#', m: '.....|.....|##.#.|#.#.#|#.#.#|#.#.#|#.#.#', n: '....|....|###.|#..#|#..#|#..#|#..#',
  o: '.....|.....|.###.|#...#|#...#|#...#|.###.', r: '....|....|#.##|##..|#...|#...|#...', s: '....|....|.###|#...|.##.|...#|###.',
  t: '.#..|.#..|####|.#..|.#..|.#..|..##', v: '.....|.....|#...#|#...#|.#.#.|.#.#.|..#..', w: '.....|.....|#...#|#...#|#.#.#|#.#.#|.#.#.',
  x: '.....|.....|#...#|.#.#.|..#..|.#.#.|#...#', '.': '.|.|.|.|.|.|#' };
const NIGHT = new THREE.Color('#353c52'), YAW = 0.55, PITCH = 0.32;
const RIGHT = new THREE.Vector3(cos(YAW), 0, -sin(YAW)), UPWARD = new THREE.Vector3(-sin(YAW) * sin(PITCH), cos(PITCH), -cos(YAW) * sin(PITCH));
function word(G, text, colour, half) {
  const rows = [...text].map((ch) => { const g = GLYPHS[ch]; if (!g) throw new Error('no glyph ' + ch); return g.split('|'); });
  const w = rows.reduce((t, g) => t + g[0].length + 1, -1), k = document.createElement('canvas'); k.width = w; k.height = 7;
  const g = k.getContext('2d'); g.fillStyle = '#fff'; let x = 0;
  for (const glyph of rows) { glyph.forEach((line, y) => [...line].forEach((c, i) => { if (c === '#') g.fillRect(x + i, y, 1, 1); })); x += glyph[0].length + 1; }
  const map = new THREE.CanvasTexture(k); map.magFilter = map.minFilter = THREE.NearestFilter; map.generateMipmaps = false; map.colorSpace = THREE.SRGBColorSpace;
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, alphaTest: 0.5 })); o.scale.set(w * half / 60, 7 * half / 60, 1); G.add(o);
  return { o, full: new THREE.Color(colour) };
}
// ---- shared parts ----------------------------------------------------------------------------------------------------
function mesh(p, c, pos, index) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(index);
  const o = new THREE.Mesh(g, m(c)); o.frustumCulled = false; p.add(o); return o;
}
const refresh = (o, pts) => { const P = o.geometry.attributes.position; pts.forEach((q, i) => P.setXYZ(i, q.x, q.y, q.z)); P.needsUpdate = true; o.geometry.computeVertexNormals(); };
function skin(p, c, nu = 48, nv = 32) { // a ball of directions with shared seam and poles
  const dirs = [V(0, 1, 0)], idx = [];
  for (let j = 1; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j / nv * Math.PI, b = i / nu * TAU; dirs.push(V(sin(a) * cos(b), cos(a), sin(a) * sin(b))); }
  dirs.push(V(0, -1, 0));
  const at = (j, i) => 1 + (j - 1) * nu + (i % nu), last = dirs.length - 1;
  for (let i = 0; i < nu; i++) { idx.push(0, at(1, i + 1), at(1, i), last, at(nv - 1, i), at(nv - 1, i + 1));
    for (let j = 1; j < nv - 1; j++) idx.push(at(j, i), at(j, i + 1), at(j + 1, i), at(j + 1, i), at(j, i + 1), at(j + 1, i + 1)); }
  // drawn as small patches (shading worked out on the whole skin), so the loose-part check can feel all of the surface
  const whole = new THREE.BufferGeometry(); whole.setAttribute('position', new THREE.BufferAttribute(new Float32Array(dirs.length * 3), 3)); whole.setIndex(idx);
  const patches = [];
  for (let s = 0; s < idx.length; s += 3 * 128) {
    const map = new Map(), own = idx.slice(s, s + 3 * 128).map((v) => { if (!map.has(v)) map.set(v, map.size); return map.get(v); });
    const o = mesh(p, c, new Array(map.size * 3).fill(0), own); o.geometry.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(map.size * 3), 3));
    patches.push({ o, from: [...map.keys()] });
  }
  return { update(deform) {
    const P = whole.attributes.position; dirs.forEach((d, i) => { const q = deform(d); P.setXYZ(i, q.x, q.y, q.z); }); whole.computeVertexNormals();
    const Nn = whole.attributes.normal;
    for (const { o, from } of patches) { const g = o.geometry; from.forEach((v, i) => { g.attributes.position.setXYZ(i, P.getX(v), P.getY(v), P.getZ(v)); g.attributes.normal.setXYZ(i, Nn.getX(v), Nn.getY(v), Nn.getZ(v)); }); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; }
  } };
}
function ribbon(p, c, n) { // a flat fin between a root line and an edge line of n points each
  const idx = []; for (let i = 0; i < n - 1; i++) idx.push(i, i + n, i + 1, i + 1, i + n, i + n + 1);
  const o = mesh(p, c, new Array(n * 6).fill(0), idx);
  return { update: (root, edge) => refresh(o, [...root, ...edge]) };
}
function hose(p, c, r) { const o = new THREE.Mesh(new THREE.BufferGeometry(), m(c)); o.frustumCulled = false; p.add(o);
  return { o, update(pts, rr = r) { o.geometry.dispose(); const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, rr, 8); o.geometry = new THREE.BufferGeometry().copy(g); g.dispose(); } }; }
const normal = (deform, d) => { const a = V(0, 1, 0); if (Math.abs(d.y) > 0.95) a.set(1, 0, 0); const t = a.cross(d).normalize(), s = d.clone().cross(t), e = 0.02;
  const q = (v, k) => deform(d.clone().addScaledVector(v, k).normalize()); const n = q(t, e).sub(q(t, -e)).cross(q(s, e).sub(q(s, -e))).normalize(); return n.dot(d) < 0 ? n.negate() : n; };
// the face: two small eyes, the big droopy nose and the downturned mouth
function face(R, C, size = 1, o = {}) {
  const eyeY = o.eyeY ?? 0.36, eyeZ = o.eyeZ ?? 0.46, mw = o.mw ?? 0.62;
  const eyes = [-1, 1].map((s) => { const g = grp(R); ball(g, C.eye ?? PALE, 0.092 * size, 0, 0, 0); ball(g, INK, 0.058 * size, 0, 0, 0.058 * size); ball(g, '#ffffff', 0.018 * size, 0.026 * size, 0.028 * size, 0.11 * size); return { g, d: N(1, eyeY, s * eyeZ) }; });
  const nose = ball(R, C.pale, 0.14 * size, 0, 0, 0, 1, 1.12, 1);
  const lip = hose(R, C.lip, 0.042 * size), gape = ball(R, C.gape, 0.1 * size, 0, 0, 0);
  const spots = [N(0.35, 0.9, 0.3), N(-0.1, 0.8, -0.55), N(0.1, 0.45, 0.9), N(0.2, 0.3, -0.95), N(-0.55, 0.7, 0.35)].map((d, i) => ({ d, o: ball(R, C.spot, (0.05 - 0.004 * i) * size, 0, 0, 0) }));
  return (deform, { blink = 0, droop = 0, open = 0, spotted = 0 } = {}) => {
    for (const e of eyes) { const n = normal(deform, e.d); e.g.position.copy(deform(e.d)).addScaledVector(n, 0.025 * size); e.g.quaternion.setFromUnitVectors(V(0, 0, 1), n); e.g.scale.set(1, max(0.12, 1 - blink), 1); }
    const nd = N(1, 0.03, 0), nn = normal(deform, nd); nose.position.copy(deform(nd)).addScaledVector(nn, 0.045 * size); nose.position.y -= (0.02 + 0.05 * droop) * size;
    const md = [-1, -0.55, 0, 0.55, 1].map((k) => N(1, -0.32 - 0.2 * k * k - 0.03 * droop, mw * k));
    lip.update(md.map((d) => deform(d).addScaledVector(normal(deform, d), 0.02 * size)));
    const gd = N(1, -0.45, 0), gn = normal(deform, gd); gape.position.copy(deform(gd)).addScaledVector(gn, -0.02); gape.quaternion.setFromUnitVectors(V(1, 0, 0), gn); gape.scale.set(0.55, max(0.001, open), max(0.001, 1.5 * open)); gape.visible = open > 0.03;
    for (const s of spots) { const n = normal(deform, s.d); s.o.position.copy(deform(s.d)).addScaledVector(n, -0.004); s.o.quaternion.setFromUnitVectors(V(0, 1, 0), n); const k = 1 + 1.7 * spotted; s.o.scale.set(k, 0.35, k); }
  };
}

// ---- runtime: a blob that keeps half becoming other things -------------------------------------------------------------
function runtime() {
  const G = new THREE.Group(), R = grp(G); R.rotation.y = -0.92; // face to the viewer; +z is screen left
  const body = skin(R, PINK.body, 64, 44), look = face(R, PINK, 1.05);
  const knob = ball(R, PINK.fin, 0.09, 0, 0, 0), handle = hose(R, PINK.body, 0.07);
  const lump = (d, dir, w, sharp = 2) => Math.exp(-((Math.acos(max(-1, min(1, d.dot(dir)))) / w) ** sharp));
  const EAR = [N(0.25, 0.85, 0.55), N(0.25, 0.85, -0.55)], TAIL = N(-0.3, 0.05, -0.95), TOP = V(0, 1, 0), SPOUT = N(0.12, 0.02, 1);
  // a mushroom, drawn as a side line from the top of the cap to the foot of the stalk: [angle from the top, radius, height]
  const CAP = [[0, 0, 1.66], [12, 0.42, 1.61], [24, 0.74, 1.47], [35, 0.88, 1.24], [42, 0.8, 1.17], [52, 0.42, 1.18], [62, 0.35, 0.84], [72, 0.36, 0.72], [90, 0.36, 0.52], [120, 0.39, 0.27], [148, 0.45, 0.05], [180, 0, 0.015]];
  const mush = (d) => {
    const t = Math.acos(max(-1, min(1, d.y))) * 180 / Math.PI, i = max(1, CAP.findIndex((c) => c[0] >= t)), [a0, r0, y0] = CAP[i - 1], [a1, r1, y1] = CAP[i], k = (t - a0) / (a1 - a0);
    const h = Math.hypot(d.x, d.z) || 1, rr = L(r0, r1, k);
    return V(d.x / h * rr, L(y0, y1, k), d.z / h * rr);
  };
  // what it is told to be: the words come first, the shape follows, and it slumps when they go
  const say = [['x = cat', 0.03, 0.25], ['x = mushroom', 0.34, 0.57], ['x = teapot', 0.65, 0.9]].map(([s, a, z]) => ({ ...word(G, s, '#ffe9a8', 1.36), a, z }));
  return { G, tick(u) {
    const cat = env(u, 0.07, 0.14, 0.25, 0.32) + 0.14 * bump(u, 0.12, 0.2);
    const cap = env(u, 0.38, 0.45, 0.57, 0.63) + 0.08 * bump(u, 0.43, 0.51);
    const pot = env(u, 0.69, 0.76, 0.9, 0.96) + 0.14 * bump(u, 0.74, 0.82);
    const sway = 0.09 * sin(TAU * (u - 0.45) * 12) * env(u, 0.44, 0.48, 0.55, 0.59);
    const plop = bump(u, 0.585, 0.65), rise = bump(u, 0.07, 0.15) + bump(u, 0.38, 0.45) + bump(u, 0.69, 0.76);
    const swish = sin(TAU * u * 16) * cat, tip = 0.3 * env(u, 0.79, 0.83, 0.86, 0.91);
    const tall = 1 + 0.06 * sin(TAU * u * 7) + 0.12 * rise - 0.24 * plop + 0.1 * pot;
    const deform = (d) => {
      const up = d.y > 0, low = max(0, 0.35 - d.y);
      const wob = 1 + (0.055 * sin(3 * d.z + 2 * d.x + TAU * u * 7) + 0.04 * sin(4 * d.x - 3 * d.y + TAU * u * 11)) * (d.y + 1) / 2 * (1 - 0.5 * max(0, d.x));
      const wide = (1 + 0.3 * low * (1 - 0.6 * pot)) / Math.sqrt(tall);
      const p = V(d.x * 0.6 * wide * wob, (up ? d.y * 0.68 : d.y * (0.34 + 0.14 * pot)) * tall * wob, d.z * 0.66 * wide * wob);
      p.y += 0.34 + 0.14 * pot;
      for (let i = 0; i < 2; i++) { const s = i ? -1 : 1;
        const e = lump(d, EAR[i], 0.25, 1.5) * cat; p.y += 0.46 * e; p.z += s * 0.12 * e;
      }
      const t = lump(d, TAIL, 0.27, 1.6) * cat; p.z -= 0.42 * t; p.y += 0.62 * t * t; p.z += 0.16 * t * t * swish; p.x -= 0.1 * t;
      const sp = lump(d, SPOUT, 0.27, 1.6) * pot; p.z += 0.47 * sp; p.y += 0.5 * sp * sp;
      const lid = max(0, min(1, (d.y - 0.72) * 9)) * pot; p.y += 0.09 * lid;
      // tipping like a pot, about its bottom
      const a = tip, y = p.y, z = p.z; p.y = y * cos(a) - max(0, z) * sin(a) * 0.5; p.z = z + y * sin(a) * 0.6;
      if (cap > 0) p.lerp(mush(d), min(1.05, cap));
      p.z += sway * p.y * p.y;
      p.y = max(0.015, p.y);
      return p;
    };
    body.update(deform);
    look(deform, { blink: bump(u, 0.015, 0.05) + bump(u, 0.645, 0.68) + bump(u, 0.33, 0.36), droop: plop + 0.4 * (1 - max(cat, cap, pot)), open: 0.6 * plop, spotted: min(1, cap) });
    say.forEach(({ o, full, a, z }) => { const k = env(u, a, a + 0.025, z - 0.01, z + 0.025); o.visible = k > 0.03; o.material.color.copy(NIGHT).lerp(full, k); o.position.set(0, 0.86, 0).addScaledVector(UPWARD, 1.13 + 0.1 * bump(u, a, a + 0.06)); });
    knob.position.copy(deform(TOP)); knob.position.y += 0.05 * pot; show(knob, min(1.1, pot) * 1.15);
    const hd = [N(0, 0.55, -0.83), N(0, -0.15, -1)], a = deform(hd[0]), b = deform(hd[1]);
    const mid = (k, out, dy) => a.clone().lerp(b, k).add(V(0, dy * pot, -out * pot));
    handle.update([a.clone().add(V(0, 0, 0.08)), mid(0.12, 0.3, 0.1), mid(0.5, 0.42, 0), mid(0.88, 0.3, -0.04), b.clone().add(V(0, 0, 0.08))], 0.07 * max(0.02, min(1, pot))); handle.o.visible = pot > 0.02;
  } };
}
sketch('blobfish-runtime--rev', runtime, 1.36, 0.86, 0, 7);
}

{ // ---- pack rat and Lazarus fern
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
const win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));            // eases up a..b, down c..d
const hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0); // one soft bump
const kf = (u, keys) => { for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], S(keys[i - 1][0], keys[i][0], u)); return keys[keys.length - 1][1]; };
const frac = (v) => v - floor(v);
const blink = (u, ...at) => at.reduce((k, t) => k * (1 - 0.92 * hump(t - 0.025, t + 0.025, u)), 1);
const scenery = loose_ => { loose_.userData.detached = true; return loose_; };
const loose = (o) => { o.userData.detached = true; return o; };
// a limb piece that always reaches from a to b
function bone(p, c, r, r2 = r) { const o = add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c); o.set = (a, b) => { const A = V(...a), d = V(...b).sub(A), l = max(1e-3, d.length()); o.scale.set(1, l, 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }; return o; }
// hip -> bent joint -> foot, with balls at the three places
function limb(p, c, r, len, foot = [1.5, 0.75, 1.1]) {
  const a = bone(p, c, r, r * 0.85), b = bone(p, c, r * 0.85, r * 0.7), h = ball(p, c, r, 0, 0, 0), k = ball(p, c, r * 0.9, 0, 0, 0), f = ball(p, c, r * 1.1, 0, 0, 0, ...foot);
  const L = { meshes: [a, b, h, k, f], foot: f, set(H, F, bend) { const d = V(...F).sub(V(...H)), l = d.length(), mid = V(...H).addScaledVector(d, 0.5), n = V(...bend); n.addScaledVector(d, -n.dot(d) / max(1e-6, l * l)).normalize(); mid.addScaledVector(n, Math.sqrt(max(0, (len / 2) ** 2 - (l / 2) ** 2))); const K = mid.toArray(); a.set(H, K); b.set(K, F); h.position.set(...H); k.position.set(...K); f.position.set(...F); } };
  return L;
}
// a planted walking foot: distance s travelled so far; returns where along the path the foot is and how high
function step(s, stride, phase, lift) { const p = frac(s / stride + phase), stance = 0.65; if (p < stance) return [s + stride * (stance / 2 - p), 0]; const k = (p - stance) / (1 - stance); return [s + stride * (-stance / 2 + stance * S(0, 1, k)), lift * sin(PI * k)]; }
const world = (o, q) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(...q)).toArray(); };
const own = (mesh, c) => { mesh.material = m(c).clone(); return mesh; };
const blend = (mat, a, b, k) => mat.color.set(a).lerp(new THREE.Color(b), k);
function eye(p, x, y, z, r = 0.08) { const g = grp(p, x, y, z), s = z < 0 ? -1 : 1; ball(g, '#fff8e0', r, 0, 0, 0); ball(g, INK, r * 0.58, r * 0.55, 0.005, s * r * 0.5); return g; }

function rat() {
  const G = new THREE.Group(), a = '#a9a4b8', p = '#f29cb0';
  bx(G, '#3a3d52', 3.0, 0.08, 1.2, 0, 0.04, 0);
  const R = grp(G, 0.25, 0.44, 0); ball(R, a, 0.27, 0, 0, 0, 1.35, 0.95, 0.85); ball(R, '#e9e3ee', 0.2, 0.05, -0.08, 0, 1.3, 0.8, 0.9);
  const neck = bone(R, a, 0.19, 0.14), H = grp(R); ball(H, a, 0.19, 0, 0, 0, 1.15, 1, 0.95); add(H, new THREE.ConeGeometry(0.13, 0.28, 10), a, 0.24, -0.04, 0).rotation.z = -PI / 2; ball(H, p, 0.058, 0.39, -0.04, 0);
  const eyes = [], ears = []; for (const s of [-1, 1]) { const e = grp(H, -0.06, 0.15, s * 0.14); ball(e, a, 0.14, 0, 0.05, 0, 0.45, 1, 1); ball(e, p, 0.092, 0.048, 0.05, 0, 0.4, 1, 1); ears.push(e); eyes.push(eye(H, 0.11, 0.055, s * 0.145, 0.062)); for (const y of [-0.03, -0.11]) rod(H, PALE, [0.21, -0.05, s * 0.03], [0.31, y * 0.8, s * 0.3], 0.011); }
  const legs = [[0.22, 1], [0.22, -1], [-0.22, 1], [-0.22, -1]].map(([x, s]) => ({ x, s, l: limb(G, p, 0.055, 0.36) }));
  const tseg = [...Array(9)].map(() => bone(G, p, 0.045)), tj = [...Array(10)].map(() => ball(G, p, 0.045, 0, 0, 0));
  const Sk = grp(G), bag = ball(Sk, '#d9a441', 0.4, 0, 0, 0), patch = bx(Sk, '#a8602e', 0.2, 0.18, 0.06, 0, 0, 0), tie = grp(Sk); rod(tie, '#d9a441', [0, -0.05, 0], [0.04, 0.16, 0], 0.11, 0.07); add(tie, new THREE.TorusGeometry(0.1, 0.035, 6, 14), '#a8602e', 0.015, 0.03, 0).rotation.x = PI / 2;
  const rope = bone(G, '#efe9d6', 0.032);
  const smoke = [...Array(7)].map((_, i) => loose(ball(G, i % 2 ? '#e9e3d6' : '#c9c2b4', 0.3, 0, 0, 0)));
  const homes = [[1.12, 0.3], [1.18, -0.02], [1.1, -0.36]], cols = ['#e0453f', '#3fb6e0', '#6cc06a'], loot = cols.map((c) => { const j = loose(grp(G)); bx(j, c, 0.22, 0.22, 0.22, 0, 0, 0); bx(j, '#fff4d8', 0.23, 0.05, 0.23, 0, 0, 0); return j; });
  return { G, tick(u) {
    const T = [0.04, 0.2, 0.36]; // each grab: reach T..T+.05, toss T+.06..T+.13
    const grown = kf(u, [[0, 0], [0.15, 0], [0.18, 1.25], [0.2, 1], [0.31, 1], [0.34, 2.3], [0.36, 2], [0.47, 2], [0.5, 3.4], [0.53, 3], [0.66, 3], [0.725, 4], [0.76, 4], [0.8, 0], [1, 0]]);
    const gone = S(0.722, 0.74, u) * (1 - S(0.86, 0.92, u));
    const s = (0.62 + 0.31 * grown) * max(0.001, (1 - gone) * (1 + 0.25 * hump(0.89, 0.95, u))), strain = win(0.54, 0.6, 0.69, 0.72, u), burst = 0, flop = win(0.725, 0.77, 0.83, 0.89, u), br = sin(u * TAU * 8), full = max(0, grown) / 3;
    const tremble = sin(u * TAU * 45) * (win(0.62, 0.66, 0.71, 0.725, u));
    let reach = 0, rz = 0; T.forEach((t, i) => { const k = win(t, t + 0.05, t + 0.065, t + 0.1, u); reach += k; rz += k * homes[i][1]; });
    R.position.set(0.25 + 0.16 * strain * (1 + 0.15 * sin(u * TAU * 30)) - 0.05 * reach + 0.1 * burst, 0.44 + 0.012 * br + 0.36 * burst - 0.05 * strain - 0.12 * flop, 0); R.position.x += 0.16 * flop; R.rotation.z = -0.12 * reach - 0.2 * strain - 0.1 * flop;
    const hd = [0.4 + 0.2 * reach, 0.14 - 0.19 * reach - 0.02 * strain + 0.04 * burst - 0.09 * flop, rz * 0.7]; H.position.set(...hd); H.rotation.z = -0.25 * reach - 0.1 * strain + 0.3 * burst; H.rotation.y = -rz * 0.8; neck.set([0.18, 0.03, 0], hd);
    eyes.forEach((e) => { e.scale.setScalar(blink(u, 0.015, 0.93) * (1 - 0.6 * strain + 0.4 * burst)); }); ears.forEach((e, i) => { e.rotation.z = 0.1 * br * 0.5 + 0.5 * strain - 0.5 * burst + 0.3 * hump(0.86, 0.94, u); });
    legs.forEach(({ x, s: sd, l }) => { const hip = world(R, [x, -0.13, sd * 0.17]), dig = x > 0 ? 0.06 : -0.08; l.set(hip, [0.25 + x + 0.04 + dig * strain + (x > 0 ? 0.24 : -0.16) * flop + 0.07 * strain * sin(u * TAU * 22 + (x * sd > 0 ? 0 : PI)), 0.125 + 0.3 * burst, sd * (0.23 + 0.05 * burst)], [x > 0 ? -1 : 1, 0, 0]); });
    const cxs = R.position.x - 0.47 - 0.4 * s, cy = 0.08 + 0.37 * s;
    Sk.position.set(cxs - 0.02 * tremble, cy, 0); bag.scale.set(s * (1 + 0.04 * tremble), s * 0.93 * (1 - 0.04 * tremble), s); patch.position.set(-0.05, 0.02, 0.39 * s); patch.scale.setScalar(s); tie.position.set(0.22 * s, 0.32 * s, 0); tie.rotation.z = -0.5 - 0.15 * full + 0.1 * tremble;
    Sk.visible = rope.visible = gone < 0.97; rope.set([Sk.position.x + 0.24 * s, cy + 0.33 * s, 0], world(R, [-0.1, 0.19, 0])); if (gone > 0) { rope.scale.x = rope.scale.z = max(0.05, 1 - gone); }
    smoke.forEach((q, i) => { const k = min(1, max(0, (u - 0.722) / 0.13)), an = i / 7 * TAU, e = 1 - (1 - k) ** 2, d = 0.25 + 0.42 * e; q.position.set(-1.0 + cos(an) * d, 0.68 + sin(an) * d * 0.8 + 0.15 * k, 0.2 * cos(i * 2.4)); q.visible = k > 0 && k < 1; q.scale.setScalar(max(0.001, S(0, 0.12, k) * (1 - S(0.3, 1, k)) * 1.1)); if (k > 0.8) q.visible = false; });
    const base = world(R, [-0.3, -0.02, 0]), pts = [...Array(10)].map((_, i) => { const f = i / 9; return [base[0] - 0.75 * f, mix(base[1], 0.14, min(1, f * 1.8)) + 0.22 * max(0, f - 0.6) + 0.05 * f * sin(u * TAU * 6 - f * 4), (0.4 * s + 0.14) * min(1, f * 3) + 0.06 * f * sin(u * TAU * 4 - f * 3)]; });
    pts.forEach((q, i) => { tj[i].position.set(...q); if (i) tseg[i - 1].set(pts[i - 1], q); });
    loot.forEach((j, i) => { const t = T[i], home = [homes[i][0], 0.2, homes[i][1]]; let pos = home, sc = 1, rot = 0;
      const mouth = world(H, [0.52, -0.02, 0]), top = [Sk.position.x + 0.2 * s, cy + 0.24 * s, 0];
      if (u >= t + 0.05 && u < t + 0.065) pos = mix3(home, mouth, S(t + 0.05, t + 0.06, u));
      else if (u >= t + 0.065 && u < t + 0.155) { const k = S(t + 0.065, t + 0.14, u); pos = mix3(mouth, top, k); pos[1] += 0.55 * sin(PI * k); rot = TAU * k; sc = 1 - S(t + 0.132, t + 0.155, u); }
      else if (u >= t + 0.155 && u < 0.72) { pos = top; sc = 0; }
      else if (u >= 0.72) { const a = 0.88 + i * 0.025, k = S(a, a + 0.05, u); pos = home; sc = k * (1 + 0.2 * hump(a + 0.02, a + 0.07, u)); }
      j.position.set(...pos); j.scale.setScalar(max(0.001, sc)); j.rotation.z = rot; });
  } };
}

sketch('pack-rat-runtime--rev', rat, 1.45, 0.72, 0, 7);

function fern() {
  const G = new THREE.Group();
  bx(G, '#3a3d52', 2.6, 0.08, 0.8, 0, 0.04, 0); const marks = [...Array(8)].map(() => bx(G, '#8b8fa3', 0.06, 0.09, 0.8, 0, 0.05, 0));
  bx(G, '#4a2a26', 0.26, 1.1, 0.9, -1.45, 0.55, 0); bx(G, '#ff9a2e', 0.06, 0.6, 0.62, -1.3, 0.45, 0);
  const flames = [-1, 0, 1].map((k) => add(G, new THREE.ConeGeometry(0.11, 0.4, 8), '#ffd23a', -1.25, 0.45, k * 0.2));
  const green = m('#4fd45a').clone(), green2 = m('#2c9a52').clone(), core = m('#4a2f1c').clone();
  const F = grp(G), pot = grp(F, 0, 0.5, 0);
  add(pot, new THREE.CylinderGeometry(0.3, 0.21, 0.38, 14), '#e0704a', 0, 0, 0); add(pot, new THREE.CylinderGeometry(0.34, 0.34, 0.09, 14), '#f49b6a', 0, 0.2, 0);
  const eyes = [-1, 1].map((s) => { const g = grp(pot, 0.13 + s * 0.13, 0.0, 0.29 - s * 0.05); const o = grp(g); ball(o, '#fff8e0', 0.11, 0, 0, 0); ball(o, INK, 0.058, 0.025, 0, 0.085); bx(g, '#7a3a2a', 0.18, 0.032, 0.05, 0, 0, 0.0); return { g, o }; });
  const roots = [[0.15, 1], [0.04, -1], [-0.15, 1], [-0.04, -1]].map(([x, s], i) => ({ x, s, i, l: limb(G, '#f2dcae', 0.052, 0.4, [1.8, 0.8, 1.2]) }));
  const N = 9, fr = grp(pot, 0, 0.24, 0), fronds = [...Array(6)].map(() => [...Array(N)].map((_, i) => { const st = bone(fr, '#2c9a52', 0.032), lv = [-1, 1].map(() => ball(fr, '#4fd45a', 0.1, 0, 0, 0, 1.2, 0.45, 1)); st.material = green2; lv.forEach((q) => { q.material = green; }); return { st, lv }; }));
  const heart = ball(fr, '#4a2f1c', 0.25, 0, 0.36, 0); heart.material = core; scenery(heart);
  // the rail beside the belt, and the one frond that catches hold of it
  const RY = 1.42, RZ = -0.56, HX = 0.62; for (const x of [-0.45, 1.25]) rod(G, '#8a5f3c', [x, 0, RZ], [x, RY, RZ], 0.05); rod(G, '#c08a55', [-0.62, RY, RZ], [1.4, RY, RZ], 0.055);
  const M = 16, arm = [...Array(M)].map((_, i) => { const st = own(bone(fr, '#2c9a52', 0.042), '#2c9a52'), lv = i < M - 5 && i > 1 ? [-1, 1].map(() => own(ball(fr, '#4fd45a', 0.1, 0, 0, 0), '#4fd45a')) : [], j = own(ball(fr, '#2c9a52', 0.042, 0, 0, 0), '#2c9a52'); st.userData.detached = j.userData.detached = true; lv.forEach((q) => { q.userData.detached = true; }); return { st, lv, j }; });
  return { G, tick(u) {
    // it dries as it lets go, rides to the fire, throws one frond over the rail, greens from there, and hauls itself back
    const X0 = 0.78, X1 = -0.45, RIDE = 0.3417, SPEED = 3.6;
    const x = u < 0.42 ? X0 - (X0 - X1) * (u < 0.05 ? 0 : u < RIDE + 0.05 ? (u - 0.05) / RIDE : 1) : mix(X1, X0, S(0.6, 0.9, u));
    const reach = S(0.33, 0.41, u) * (1 - S(0.93, 0.985, u)), creep = S(0.43, 0.56, u), dry = S(0.93, 0.995, u);
    const open = kf(u, [[0, 0], [0.51, 0], [0.6, 1.04], [0.65, 0.98], [0.68, 1], [0.92, 1], [1, 0]]), k = max(0, min(1, open));
    const alive = S(0.52, 0.6, u) * (1 - S(0.93, 0.99, u)), walk = win(0.6, 0.64, 0.86, 0.9, u), ripe = S(0.5, 0.6, u) * (1 - dry), tug = hump(0.4, 0.5, u);
    blend(green, '#a8743c', '#4fd45a', ripe); blend(green2, '#7a4e2a', '#2c9a52', ripe);
    marks.forEach((q, i) => { q.position.x = -1.2 + 2.4 * frac(i / 8 - u * SPEED / 2.4); const edge = min(1, (1.2 - Math.abs(q.position.x)) / 0.1); q.scale.set(max(0.001, edge), 1, 1); });
    flames.forEach((f, i) => { f.scale.set(1, 1.1 * (i === 1 ? 1.2 : 0.8) + 0.25 * sin(u * TAU * 16 + i * 2), 1); f.position.y = 0.2 + 0.2 * f.scale.y; });
    F.position.x = x; const stepd = x - X1;
    pot.position.y = 0.29 + 0.28 * alive + 0.04 * Math.abs(sin(stepd * PI / 0.22)) * walk; pot.rotation.z = 0.08 * sin(stepd * PI / 0.22) * walk + 0.05 * sin(u * TAU * 9) * (1 - k) * S(0, 0.06, u) * (1 - reach) + 0.12 * tug;
    roots.forEach((r) => { const hip = world(pot, [r.x, -0.17, r.s * 0.13]), [fx, lift] = step(stepd, 0.44, r.i < 2 ? (r.s > 0 ? 0 : 0.5) : (r.s > 0 ? 0.5 : 0), 0.12), planted = [walk > 0.01 ? mix(x + r.x * 1.5, X1 + fx + r.x * 1.5, walk) : x + r.x * 1.5, 0.12 + lift * walk, r.s * 0.24], tucked = [hip[0], hip[1] + 0.03, hip[2]];
      r.l.set(hip, mix3(tucked, planted, S(0, 0.3, alive)), [r.x > 0 ? 1 : -1, 0, r.s]); r.l.meshes.forEach((q) => { const w = max(0.001, S(0, 0.25, alive)); if (q.geometry.type === 'SphereGeometry') q.scale.set(w * (q === r.l.foot ? 1.8 : 1), w * (q === r.l.foot ? 0.8 : 1), w * (q === r.l.foot ? 1.2 : 1)); else q.scale.x = q.scale.z = w; }); });
    eyes.forEach(({ o }) => { const e = S(0.54, 0.59, u) * (1 - S(0.92, 0.97, u)); o.scale.set(1, max(0.02, e * blink(u, 0.7, 0.84) * (1 + 0.3 * hump(0.56, 0.66, u))), max(0.3, e)); o.position.z = -0.06 * (1 - e); });
    fr.rotation.y = 0;
    fronds.forEach((segs, a) => { const an = a / 6 * TAU + 0.05, dx = cos(an), dz = sin(an), drag = sin(u * TAU * 5 + a) * 0.04 + 0.07 * sin(stepd * PI / 0.22 - 1) * walk;
      const P = (f) => { const curl = f * 3.6, cr = 0.36 * (1 - 0.3 * S(0.7, 1, f)), tw = an + f * 1.3, dead = [cos(tw) * sin(curl) * cr, 0.36 - cos(curl) * cr, sin(tw) * sin(curl) * cr], live = [dx * f * 0.8, 1.0 * f - 0.98 * f * f + drag * f * f, dz * f * 0.62]; return mix3(dead, live, open); };
      segs.forEach((sg, i) => { const q0 = P(i / N), q1 = P((i + 1) / N); sg.st.set(q0, q1); const w = 0.115 * (1 - i * 0.085) * (0.55 + 0.45 * k); sg.lv.forEach((b, j) => { const sd = j ? 1 : -1; b.position.set(q1[0] - dz * sd * w * 0.8, q1[1], q1[2] + dx * sd * w * 0.8); b.scale.set(w * 11, w * 4, w * 9); }); }); });
    heart.scale.setScalar(max(0.001, 1 - S(0.51, 0.57, u) * (1 - S(0.94, 0.99, u))));
    // the catching frond, in the pot's own measure: up out of the crown, over the rail, and once round it
    fr.updateWorldMatrix(true, false); const at = (x_, y_, z_) => fr.worldToLocal(V(x_, y_, z_)).toArray();
    const from = world(fr, [0, 0, 0]), over = 0.35 * sin(PI * min(1, reach)) + 0.12;
    const A = (f) => { const curl = f * 3.6, dead = [cos(f * 1.3 - 0.9) * sin(curl) * 0.33, 0.36 - cos(curl) * 0.33, sin(f * 1.3 - 0.9) * sin(curl) * 0.33]; const g = min(1, f / 0.72), w = max(0, (f - 0.72) / 0.28), c = PI * 0.95 - w * TAU * 0.92, r = 0.11;
      const end = [HX, RY + r * sin(PI * 0.95), RZ - r * cos(PI * 0.95)]; const p = w > 0 ? [HX + 0.16 * w, RY + r * sin(c), RZ - r * cos(c)] : [mix(from[0], end[0], g ** 1.15), mix(from[1], end[1], 1 - (1 - g) ** 1.8) + over * sin(PI * g) * 0.3, mix(from[2], end[2], g ** 1.6)]; return mix3(dead, at(...p), reach); };
    const sag = 0.55 + 0.45 * min(1, Math.hypot(HX - x, 0.7) / 1.1);
    arm.forEach((sg, i) => { const q0 = A(i / M), q1 = A((i + 1) / M), f = (i + 1) / M, g = S(0, 0.25, creep * 1.25 - (1 - f)) * (1 - dry); sg.st.set(q0, q1); sg.j.position.set(...q1); blend(sg.st.material, '#7a4e2a', '#2c9a52', g); blend(sg.j.material, '#7a4e2a', '#2c9a52', g);
      sg.lv.forEach((b, j) => { const w = 0.085 * (0.7 + 0.3 * g) * sag; blend(b.material, '#a8743c', '#4fd45a', g); const d = V(...q1).sub(V(...q0)).normalize(), n = V(0.5, 0, 0.85).cross(d).normalize().multiplyScalar((j ? 1 : -1) * w * 0.9); b.position.set(...q1).add(n); b.scale.set(w * 10, w * 7, w * 6); }); });
  } };
}
sketch('fern-runtime--rev', fern, 1.45, 0.85, 0, 7);

// ---- the pointer (owner's idea): nose down on bare ground, "!", points at the ball far off, gallops to it, then sniffs its way back
function pointer() {
  const G = new THREE.Group(), PALE_ = '#ece3d3', LIVER = '#7d4429', DARK = '#5c2f1d', C0 = -1.17, C1 = 0.53, FAR = 1.71;
  bx(G, '#6b4a38', 4.05, 0.08, 1.12, 0, -0.04, 0); for (let x = -1.875; x <= 1.9; x += 0.25) loose(bx(G, '#4b3228', 0.03, 0.012, 1.12, x, 0.004, 0));
  const orb = loose(ball(G, '#58e0e6', 0.17, FAR, 0.17, 0)); orb.material = m('#58e0e6').clone();
  const dust = [...Array(6)].map((_, i) => loose(ball(G, i % 2 ? '#d8c6b0' : '#bfa98f', 0.15, 0, 0, 0)));
  const W = grp(G), B = grp(W, 0, 0.76, 0);
  ball(B, PALE_, 0.25, 0.3, 0, 0, 1.15, 1.08, 0.86); ball(B, PALE_, 0.215, -0.02, 0.035, 0, 1.6, 0.92, 0.84); ball(B, PALE_, 0.225, -0.34, 0.025, 0, 1.1, 1, 0.88);
  ball(B, LIVER, 0.2, -0.1, 0.065, 0, 1.15, 0.95, 0.99); ball(B, LIVER, 0.16, -0.47, 0.07, 0, 0.95, 1, 1.02);
  const tail = grp(B, -0.55, 0.12, 0); rod(tail, LIVER, [0.04, 0, 0], [-0.3, 0, 0], 0.055, 0.032); ball(tail, LIVER, 0.033, -0.3, 0, 0);
  const neck = bone(B, PALE_, 0.165, 0.125), H = grp(B); ball(H, LIVER, 0.165, 0, 0, 0, 1.1, 1, 0.95); rod(H, LIVER, [0.08, -0.03, 0], [0.34, -0.05, 0], 0.105, 0.078); ball(H, LIVER, 0.08, 0.34, -0.05, 0); ball(H, INK, 0.047, 0.41, -0.015, 0);
  const eyes = [-1, 1].map((k) => eye(H, 0.1, k > 0 ? 0.065 : 0.03, k * (k > 0 ? 0.125 : 0.105), k > 0 ? 0.052 : 0.045)), ears = [-1, 1].map((k) => { const e = grp(H, -0.05, 0.08, k * 0.14); ball(e, DARK, 0.1, -0.01, -0.12, k * 0.015, 0.8, 1.5, 0.38); return e; });
  const legs = [[0.32, 1, 0], [0.32, -1, 0.5], [-0.36, 1, 0.5], [-0.36, -1, 0]].map(([x, k, ph]) => ({ x, k, ph, l: limb(W, PALE_, 0.062, 0.72, [1.5, 0.7, 1.05]) }));
  const hey = front(G, 0, 0, 0); bang(hey, '#ffe14a', 0.62);
  return { G, tick(u) {
    // nose down, "!", the point (held), the dash, nose to the ball; then it sniffs its way back to where it began. The ball stays put
    const go = min(1, max(0, (u - 0.4) / 0.125)), went = mix(S(0, 1, go), go, 0.45), home = min(1, max(0, (u - 0.7) / 0.21)), hw = S(0, 1, home), x = mix(C0, C1, went) + (C0 - C1) * hw;
    const run = win(0.395, 0.415, 0.49, 0.52, u), skid = win(0.495, 0.52, 0.535, 0.57, u), trot = win(0.7, 0.72, 0.885, 0.91, u), t1 = S(0.625, 0.7, u), t2 = S(0.91, 0.985, u), spin = hump(0.625, 0.7, u) + hump(0.91, 0.985, u);
    const aim = win(0.17, 0.2, 0.385, 0.405, u), start = hump(0.085, 0.14, u), sniff = (1 - S(0.08, 0.105, u) + S(0.525, 0.565, u)) * (1 - 0.6 * spin), g = go * 3 * TAU, tg = home * 4 * TAU, calm = 1 - max(aim, run, skid);
    W.position.set(x, 0, 0); W.rotation.y = -PI * (t1 - t2);
    const touch = hump(0.555, 0.63, u); orb.scale.setScalar(1 + 0.08 * touch); orb.position.y = 0.17 * (1 + 0.08 * touch); orb.material.emissive.set('#1f8f9c').multiplyScalar(0.6 + 0.9 * touch);
    B.position.set(0.05 * aim + 0.06 * S(0.2, 0.39, u) * aim - 0.06 * skid, 0.76 - 0.03 * sniff + 0.03 * start + 0.04 * spin + 0.015 * Math.abs(sin(tg)) * trot + run * (-0.1 + 0.05 * sin(g + 0.6)) - 0.08 * skid, 0); B.rotation.z = -0.07 * sniff + 0.05 * start + 0.11 * sin(g) * run + 0.13 * skid;
    const nod = 0.02 * sin(u * TAU * 12) * sniff * (1 - spin); let hd = [mix(0.62, 0.68, sniff), mix(0.3, -0.2, sniff), 0]; hd = mix3(hd, [0.78, 0.2, 0], aim); hd = mix3(hd, [0.72, 0.13, 0], run); hd[1] += nod;
    H.position.set(...hd); H.rotation.z = mix(0.02, -0.8, sniff) * (1 - aim) * (1 - run) + 0.07 * aim + nod - 0.08 * sin(g) * run; neck.set([0.38, 0.06, 0], [hd[0] - 0.04, hd[1] - 0.02, 0]);
    ears.forEach((e) => { e.rotation.z = 0.8 * sniff - 0.15 * aim - (1.35 + 0.25 * sin(g - 1)) * run + 0.7 * skid * (1 - sniff); });
    eyes.forEach((e) => { e.scale.set(1 + 0.2 * start, (1 + 0.3 * start) * blink(u, 0.03, 0.6), 1); });
    tail.rotation.set(0, 0.45 * sin(u * TAU * 14) * calm, mix(-0.55, -0.04, max(aim, run))); tail.scale.x = 1 + 0.45 * aim; tail.rotation.z += 0.035 * sin(u * TAU * 40) * aim;
    B.updateMatrix();
    legs.forEach(({ x: lx, k, l }, i) => { const hip = V(lx, -0.1, k * 0.13).applyMatrix4(B.matrix).toArray(), fore = lx > 0, a = g + (fore ? 0 : PI) + (k > 0 ? 0 : -0.45), q = tg + (fore === (k > 0) ? 0 : PI);
      const stand = [lx + (fore ? 0.03 - 0.06 * aim : -0.05 - 0.16 * aim) + 0.2 * skid * (fore ? 1 : 0.9), 0.045 + 0.1 * spin * max(0, sin((t1 + t2) * TAU * 1.5 + (i % 3 ? PI : 0))), k * 0.16], going = [lx + 0.47 * cos(a), 0.045 + 0.2 * max(0, -sin(a)), k * 0.13], walk = [lx + 0.2 * cos(q), 0.045 + 0.13 * max(0, -sin(q)), k * 0.15];
      let f = mix3(mix3(stand, walk, trot), going, run); if (fore && k < 0) f = mix3(f, [lx + 0.17, 0.33 + 0.012 * sin(u * TAU * 20), k * 0.18], aim); l.set(hip, f, [fore ? 1 : -1, 0, 0]); });
    showK(hey, pop(0.085, 0.2, u, 0.02)); hey.position.set(x + 0.64, 1.62, 0);
    // dust: two puffs behind the hind feet, one thrown up in front as it stops
    dust.forEach((o, i) => { const n = floor(i / 2), [t0, at] = [[0.405, C0 - 0.45], [0.445, -0.75], [0.51, C1 + 0.62]][n], k = min(1, max(0, (u - t0) / 0.07)), s_ = n === 2 ? 1 : -1; o.position.set(at + s_ * (0.12 + (i % 2) * 0.16) * k, 0.1 + (0.1 + 0.12 * (i % 2)) * k, 0.2); const sc = sin(PI * k ** 0.7); showK(o, sc > 0.25 ? sc * (i % 2 ? 0.75 : 1) : 0); });
  } };
}
sketch('pointer-dog-runtime', pointer, 1.68, 0.76, 0, 7);
}

{ // ---- hoop snakes
const hump = (a, b, u) => (u <= a || u >= b ? 0 : sin(PI * (u - a) / (b - a)) ** 2);   // 0 -> 1 -> 0, at rest at both ends
const blink = (u, ...at) => 1 - 0.9 * at.reduce((v, c) => max(v, hump(c - 0.014, c + 0.014, u)), 0);
const cone = (p, c, r, h, x, y, z) => add(p, new THREE.ConeGeometry(r, h, 8), c, x, y, z);
function snakeHead(p, col) {
  const H = grp(p); ball(H, col, 0.17, -0.01, 0, 0, 1.15, 0.95, 1.05);
  ball(H, col, 0.13, 0.17, 0.115, 0, 1.5, 0.55, 1.15); ball(H, '#f7e27a', 0.12, 0.16, -0.125, 0, 1.5, 0.48, 1.1); // upper and lower jaw, open around what it holds
  ball(H, '#7a1830', 0.08, 0.1, 0, 0, 0.8, 1, 1.3); for (const s of [-1, 1]) for (const t of [-1, 1]) cone(H, '#ffffff', 0.025, 0.07, 0.29, t * 0.055, s * 0.08).rotation.x = t > 0 ? PI : 0;
  const eyes = [-1, 1].map((s) => { const e = grp(H, 0.05, 0.13, s * 0.13); ball(e, '#ffb02e', 0.095, 0, 0, 0); ball(e, PALE, 0.07, 0.015, 0.005, s * 0.045); ball(e, INK, 0.043, 0.035, 0.005, s * 0.095); return e; });
  const tg = grp(H, 0.26, -0.02, 0); for (const s of [-1, 1]) rod(tg, '#e8415e', [-0.04, 0, 0], [0.15, 0, s * 0.06], 0.018);
  return { H, eyes, tg };
}

const L = (a, b, k) => a + (b - a) * k;
const DIGIT = { 1: ['..#..', '.##..', '..#..', '..#..', '..#..', '.###.'], 2: ['.###.', '#...#', '...#.', '..#..', '.#...', '#####'] };
// two snakes in a ring, each with the other's tail in its mouth; the number is how many hold that snake. The peg goes, and one still does
function twins() {
  const G = new THREE.Group(), R = 0.64, REST = R + 0.24, n = 30, LEN = PI * R - 0.3, Q = grp(G); Q.rotation.y = 0.38; const W = grp(Q, 0, REST, 0);
  for (let i = -5; i <= 5; i++) bx(Q, i % 2 ? '#4a4f78' : '#666ca0', 0.2, 0.09, 0.9, i * 0.2, -0.05, -0.08);
  bx(Q, '#3c4166', 2.2, 2.12, 0.1, 0, 0.965, -0.5); bx(Q, '#23263f', 0.14, 0.5, 0.02, 0, REST + 0.36, -0.445); // a plain wall with a short slot
  const two = ['#3fbf5a', '#e0489a'].map((c) => { const seg = Array.from({ length: n }, (_, i) => ball(W, c, 0.2 * (0.42 + 0.58 * S(0, 0.45, i / n)), 0, 0, 0)), h = snakeHead(W, c); h.tg.visible = false;
    const tag = grp(W), disc = add(tag, new THREE.CylinderGeometry(0.235, 0.235, 0.06, 20), '#fff6dc', 0, 0, 0); disc.rotation.x = PI / 2;
    const num = [1, 2].map((d) => { const g = grp(tag); DIGIT[d].forEach((row, y) => [...row].forEach((q, x) => { if (q === '#') bx(g, INK, 0.062, 0.062, 0.03, (x - 2) * 0.06, (2.5 - y) * 0.06, 0.035); })); return g; });
    return { seg, h, tag, num }; });
  const lay = (t, [x, y], a, turn, len, at) => { const P = (q) => { const k = turn / len, b = a - k * q; return [x + (sin(a) - sin(b)) / k, y - (cos(a) - cos(b)) / k, 0]; };
    t.seg.forEach((o, i) => { o.position.set(...P(len * i / (n - 1))); }); const e = P(len); t.h.H.position.set(...e); t.h.H.rotation.z = a - turn; t.h.H.scale.setScalar(1.3);
    const c = P(len * at); t.tag.position.set(c[0], c[1], 0.195); return [e[0] + 0.2 * cos(a - turn), e[1] + 0.2 * sin(a - turn)]; };
  // the peg: comes out of the wall under the green one, and slides back in
  const peg = grp(Q); peg.userData.detached = true; const stem = rod(peg, '#e8a23c', [0, 0, 0], [0, 0, 1], 0.12), knob = rod(peg, '#ffd98a', [0, 0, 0], [0, 0, 0.05], 0.125);
  return { G, tick(u) {
    const up = 1 - S(0.12, 0.26, u) + S(0.93, 1, u), slack = S(0.27, 0.31, u) - S(0.89, 0.93, u), off = S(0.31, 0.41, u) - S(0.79, 0.88, u), land = hump(0.25, 0.32, u);
    const roll = 0.07 * sin((u - 0.5) / 0.24 * TAU) * S(0.5, 0.52, u) * (1 - S(0.72, 0.74, u));
    W.position.set(-roll * 0.8, REST + 0.2 * up - 0.02 * land, 0); W.rotation.z = roll; W.scale.set(1 + 0.03 * land, 1 - 0.04 * land, 1);
    const turn = PI - 0.28, held = lay(two[1], [R, -0.06], -PI / 2 - 0.05, turn, LEN, 0.5); lay(two[0], held, PI / 2 - 0.05, turn, LEN, 0.7);
    const len = 0.02 + 0.76 * (1 - off); peg.position.set(0, REST + 0.2 * up + 0.275 - 0.05 * slack, -0.45); stem.scale.y = len; stem.position.z = len / 2; knob.position.z = len + 0.025; peg.visible = off < 0.98;
    const one = u > 0.4 && u < 0.9, tick = hump(0.4, 0.48, u) + hump(0.9, 0.96, u);
    two.forEach((t, k) => { t.num[0].visible = k === 1 || one; t.num[1].visible = k === 0 && !one; t.tag.rotation.z = -roll; t.tag.scale.set(1 + 0.3 * (k ? 0 : tick), 1 + 0.3 * (k ? 0 : tick), 1); t.h.eyes.forEach((e) => { e.scale.y = blink(u, 0.47 + k * 0.03, 0.7 + k * 0.02); }); });
  } };
}
sketch('hoop-snake-runtime--rev', twins, 1.32, 0.95, 0, 6);
}

{ // ---- the hot potato: thrown from the top step, over a head, into a pan
const mix = (a, b, k) => a + (b - a) * k, hump = (a, b, u) => (u > a && u < b ? sin(PI * (u - a) / (b - a)) ** 2 : 0), win = (a, b, c, d, u) => S(a, b, u) * (1 - S(c, d, u));
const free = (o) => { o.userData.detached = true; return o; };
function dozer(G, c, x, y, yaw) { // a round little body with two feet; +x is its front
  const W = grp(G, x, y, 0); W.rotation.y = yaw; for (const s of [-1, 1]) ball(W, '#39476e', 0.1, 0.05, 0.055, s * 0.13, 1.4, 0.6, 1);
  const B = grp(W, 0, 0.07, 0); ball(B, c, 0.29, 0, 0.29, 0, 1, 1.08, 1);
  const eyes = [-1, 1].map((s) => { const g = grp(B, 0.24, 0.4, s * 0.11); ball(g, '#fff8e0', 0.082, 0, 0, 0); ball(g, INK, 0.045, 0.05, 0, 0); return g; });
  return { W, B, eyes };
}
function limb(p, c, r) { const o = add(p, new THREE.CylinderGeometry(r, r, 1, 8), c), h = ball(p, c, r * 1.35, 0, 0, 0), k = ball(p, c, r, 0, 0, 0); return (a, b) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A); o.scale.set(1, d.length(), 1); o.position.copy(A).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); h.position.set(...b); k.position.set(...a); }; }
function potatoes() {
  const G = new THREE.Group(), X = [-1.02, 0, 1.06], Y = [0.9, 0.5, 0.1], C = '#7f9bd6';
  X.forEach((x, i) => { bx(G, i % 2 ? '#a06a42' : '#8a5a3a', 1.04, Y[i], 0.86, x, Y[i] / 2, 0); bx(G, '#c08a55', 1.06, 0.06, 0.9, x, Y[i] - 0.03, 0); });
  const top = dozer(G, C, X[0] - 0.12, Y[0], -0.35), mid = dozer(G, C, X[1] - 0.12, Y[1], -0.35), low = dozer(G, C, X[2] + 0.2, Y[2], PI + 1.2);
  const armsT = [-1, 1].map((s) => ({ s, set: limb(G, C, 0.055) })), armsL = [-1, 1].map((s) => ({ s, set: limb(G, C, 0.055) }));
  const pan = grp(G); const dish = add(pan, new THREE.CylinderGeometry(0.33, 0.27, 0.1, 20), '#3b4152', 0, 0, 0); add(pan, new THREE.CylinderGeometry(0.28, 0.28, 0.02, 20), '#1b1e2a', 0, 0.045, 0); add(pan, new THREE.TorusGeometry(0.325, 0.03, 6, 22), '#8c95ad', 0, 0.05, 0).rotation.x = PI / 2; rod(pan, '#3b4152', [0.3, 0.02, 0], [0.62, 0.04, 0], 0.045);
  low.eyes.forEach((g) => { g.position.y = 0.46; });
  // the potato, with a face and two short legs; its skin goes from brown to glowing
  const P = free(grp(G)), roll = grp(P), skin = ball(roll, '#c08a4c', 0.21, 0, 0, 0, 1.0, 1.18, 0.95); skin.material = m('#c08a4c').clone();
  const spots = [[0.12, 0.13, 0.1], [-0.02, -0.13, 0.15], [-0.13, 0.08, 0.1]].map((q) => { const o = ball(roll, '#8a5a2c', 0.035, ...q); o.material = m('#8a5a2c').clone(); return o; });
  const pe = [-1, 1].map((s) => { const g = grp(roll, 0.075 + s * 0.075, 0.05, 0.185 - s * 0.03); ball(g, '#ffffff', 0.058, 0, 0, 0); ball(g, INK, 0.034, 0.012, 0, 0.034); return g; });
  const legs = [-1, 1].map((s) => { const g = grp(roll, s * 0.09, -0.2, 0); rod(g, '#6e4522', [0, 0.04, 0], [0, -0.13, 0], 0.028); ball(g, '#6e4522', 0.045, 0.02, -0.14, 0.02, 1.4, 0.7, 1); return g; });
  return { G, tick(u) {
    const T0 = 0.27, T1 = 0.43, T2 = 0.6, heat = S(0.09, 0.22, u) * (1 - S(0.63, 0.8, u)), jig = win(0.13, 0.18, 0.21, 0.24, u) * sin(u * TAU * 28), wind = hump(0.2, 0.27, u), after = hump(0.26, 0.36, u);
    const lift = S(0.0, 0.08, u), hold = [X[0] + 0.02 - 0.14 * wind + 0.3 * (1 - lift), Y[0] + 1.02 - 0.55 * (1 - lift) + 0.03 * jig - 0.05 * wind, 0.06], land = [0.4, Y[1] + 0.33, 0.06], dip = -0.13 * hump(T2 - 0.005, T2 + 0.09, u), panAt = [0.88, Y[2] + mix(0.24, 0.36, S(0.42, 0.54, u) * (1 - S(0.93, 1, u))) + dip, 0.24], sit = [panAt[0], panAt[1] + 0.29, panAt[2]];
    let p = hold, turn = 0, sq = 0;
    if (u > T0 && u <= T1) { const k = (u - T0) / (T1 - T0); p = hold.map((v, i) => mix(v, land[i], k)); p[1] += 4 * 0.42 * k * (1 - k); turn = -TAU * k; }
    else if (u > T1 && u <= T2) { const k = (u - T1) / (T2 - T1); p = land.map((v, i) => mix(v, sit[i], k)); p[1] += 4 * 0.6 * k * (1 - k); turn = -TAU * k; }
    else if (u > T2) p = sit;
    sq = hump(T1 - 0.012, T1 + 0.03, u) + 0.8 * hump(T2 - 0.005, T2 + 0.06, u);
    P.position.set(...p); roll.rotation.z = turn + 0.08 * jig; roll.rotation.y = 0.35;
    const alive = u < 0.5 ? S(0.0, 0.06, u) * (1 + 0.15 * hump(0.03, 0.09, u)) : 1 - S(0.9, 0.97, u); showK(P, alive); P.scale.multiply(new THREE.Vector3(1 + 0.18 * sq, 1 - 0.25 * sq, 1 + 0.18 * sq));
    skin.material.color.set('#c08a4c').lerp(new THREE.Color('#ff5a1c'), heat); skin.material.emissive.set('#ff3a00').multiplyScalar(0.4 * heat); spots.forEach((o) => o.material.color.set('#8a5a2c').lerp(new THREE.Color('#ffd23e'), heat));
    legs.forEach((g, i) => { g.rotation.z = (i ? 1 : -1) * 0.25 + 0.6 * sin(u * TAU * 14 + i * PI) * S(0.1, 0.16, u) * (1 - S(T2, T2 + 0.04, u)); });
    pe.forEach((g) => { g.scale.set(1 + 0.2 * heat, (1 + 0.35 * heat) * (1 - 0.9 * win(0.76, 0.8, 0.95, 0.97, u)), 1); });
    // the thrower
    top.B.scale.set(1 + 0.05 * wind, 1 - 0.1 * wind + 0.08 * after, 1); top.B.rotation.z = 0.16 * wind - 0.22 * after; top.eyes.forEach((g) => { g.scale.setScalar(1 + 0.35 * S(0.14, 0.2, u) * (1 - S(0.34, 0.42, u))); });
    const idle = max(1 - lift, S(0.34, 0.46, u)); armsT.forEach(({ s, set }) => { const a = [top.W.position.x + 0.05, Y[0] + 0.45, s * 0.25], up = [hold[0] + 0.08 * after * 3, hold[1] - 0.12, s * 0.17 + 0.05], dn = [top.W.position.x + 0.14, Y[0] + 0.24, s * 0.36]; set(a, up.map((v, i) => mix(v, dn[i], idle))); });
    // the one it goes past: down flat, then up again
    const duck = win(0.27, 0.33, 0.45, 0.53, u); mid.B.scale.set(1 + 0.28 * duck, 1 - 0.52 * duck + 0.06 * hump(0.48, 0.56, u), 1 + 0.22 * duck); mid.eyes.forEach((g) => { const o = 1 - 0.88 * win(0.29, 0.33, 0.44, 0.5, u) - 0.88 * hump(0.74, 0.78, u); g.scale.set(1, max(0.1, o), 1); g.children[1].position.z = 0; });
    // the catcher
    pan.position.set(...panAt); pan.rotation.y = -0.18; pan.rotation.z = 0; const grip = [panAt[0] + 0.52, panAt[1] + 0.03, panAt[2] + 0.09]; low.W.position.set(X[2] + 0.2, Y[2], -0.12);
    low.B.scale.set(1, 1 + 0.4 * dip, 1); low.eyes.forEach((g) => { g.scale.set(1, 1 - 0.85 * hump(0.86, 0.9, u) + 0.25 * win(0.44, 0.5, 0.6, 0.66, u), 1); });
    armsL.forEach(({ s, set }) => set([low.W.position.x + 0.04 * s, Y[2] + 0.3, -0.12 + (s > 0 ? 0.24 : -0.05) ], [grip[0] - 0.1 * (s > 0), grip[1], grip[2]]));
  } };
}
sketch('hot-potato-runtime', potatoes, 1.46, 0.98, 0, 6);
}

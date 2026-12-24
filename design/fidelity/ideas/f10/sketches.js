// Set f10: microcode, uarch and rtl critters that say it sooner. Bodies started from c10, c7, e14, e15 and e16.
import { THREE, TAU, sin, cos, max, min, floor, S, m, grp, add, ball, bx, rod, tube, INK, PALE, sketch } from '../lib/kit.js';
import * as Sg from '../lib/signs.js';

// ---- shared
const PI = Math.PI;
const L = (a, b, k) => a + (b - a) * k;
const L3 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k), L(a[2], b[2], k)];
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => sin(PI * S(a, b, u)) ** 2;
const kf = (u, k) => { if (u <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (u <= k[i][0]) return L(k[i - 1][1], k[i][1], S(k[i - 1][0], k[i][0], u)); return k[k.length - 1][1]; };
const blink = (u, secs, ...at) => 1 - 0.88 * max(0, ...at.map((t) => 1 - Math.abs(u - t) * secs / 0.12));
const UP = new THREE.Vector3(0, 1, 0), VA = new THREE.Vector3(), VB = new THREE.Vector3();
const link = (p, c, r, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, 1, 8), c);
function place(o, a, b) { VA.set(...a); VB.set(...b).sub(VA); const n = max(1e-4, VB.length()); o.position.copy(VA).addScaledVector(VB, 0.5); o.quaternion.setFromUnitVectors(UP, VB.normalize()); o.scale.set(1, n, 1); }
function limb(p, c, r, n) { const rods = [], joints = []; for (let i = 0; i < n; i++) rods.push(link(p, c, r)); for (let i = 0; i <= n; i++) joints.push(ball(p, c, r * 1.08, 0, 0, 0)); return (pts) => { joints.forEach((j, i) => j.position.set(...pts[i])); rods.forEach((o, i) => place(o, pts[i], pts[i + 1])); }; }
const curve = (a, b, c, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [0, 1, 2].map((k) => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * b[k] + t * t * c[k]); });
const torus = (p, c, R, r, x = 0, y = 0, z = 0) => add(p, new THREE.TorusGeometry(R, r, 8, 32), c, x, y, z);
const disc = (p, c, r, h, x, y, z, r2 = r) => add(p, new THREE.CylinderGeometry(r2, r, h, 24), c, x, y, z);
const loose = (o) => { o.userData.detached = true; return o; };
const size = (o, k) => o.scale.setScalar(max(0.001, k));
const stage = (yaw = 0.55) => { const G = new THREE.Group(), R = grp(G); R.rotation.y = yaw; return { G, R }; };
/** an eye looking along +z of its own group; look(x, y) moves the pupil, shut(k) closes it */
function eye(p, x, y, z, r) { const e = grp(p, x, y, z); ball(e, PALE, r, 0, 0, 0, 1, 1, 0.55); const pu = ball(e, INK, r * 0.52, 0, 0, r * 0.52, 1, 1, 0.5); return { e, look: (a, b) => pu.position.set(a * r * 0.45, b * r * 0.45, r * 0.52), open: (k) => (e.scale.y = max(0.1, k)) }; }
/** a foot that stays put on the floor while the body goes on: d = way walked so far, o = its share of the stride */
function step(d, stride, o) { const s = d / stride + o, n = floor(s), f = s - n, k = S(0, 0.5, f); return { x: (n - o + 0.75 - (1 - k)) * stride - d, lift: f < 0.5 ? sin(PI * f * 2) : 0 }; }
const hide = (o, k) => { size(o, k); o.visible = k > 0.02; };
const frac = (v) => v - floor(v);
const FONT = { 0: ['111', '101', '101', '101', '111'], 1: ['010', '110', '010', '010', '111'], '.': ['0', '0', '0', '0', '1'], '?': ['111', '001', '011', '000', '010'] };
const word = (p, txt, col, c, x = 0, y = 0, z = 0) => { const g = loose(grp(p, x, y, z)), n = [...txt].map((q) => FONT[q]), W = n.reduce((s, q) => s + q[0].length + 1, -1); let at = -W / 2; for (const q of n) { q.forEach((row, r) => [...row].forEach((k, i) => { if (k === '1') bx(g, col, c * 1.02, c * 1.02, 0.02, (at + i + 0.5) * c, (2 - r) * c, 0); })); at += q[0].length + 1; } return g; };

const ext = (p, c, sh, s, d) => { const q = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 16 }); q.translate(0, 0, -d / 2); const o = add(p, q, c); o.scale.set(s, s, 1); return o; };
const zero = (p, c, s = 1, d = 0.1) => { const g = grp(p), a = new THREE.Shape(), h = new THREE.Path(); a.absellipse(0, 0, 0.34, 0.5, 0, TAU); h.absellipse(0, 0, 0.16, 0.31, 0, TAU, true); a.holes.push(h); g.o = ext(g, c, a, s, d); return g; };
const one = (p, c, s = 1, d = 0.1) => { const g = grp(p), a = new THREE.Shape([[-0.28, 0.24], [0.0, 0.5], [0.13, 0.5], [0.13, -0.33], [0.29, -0.33], [0.29, -0.5], [-0.25, -0.5], [-0.25, -0.33], [-0.06, -0.33], [-0.06, 0.24], [-0.2, 0.12]].map((q) => new THREE.Vector2(...q))); g.o = ext(g, c, a, s, d); return g; };



// ================= the blobfish, firm
{
const GREY = { body: '#cdd8e8', pale: '#eef3fb', lip: '#3f465c', fin: '#66718f', spot: '#626c86', gape: '#151826', word: '#e4ecfb', eye: '#ffffff' };
const steep = new THREE.DataTexture(new Uint8Array([55, 125, 225, 255]), 4, 1, THREE.RedFormat); steep.minFilter = steep.magFilter = THREE.NearestFilter; steep.needsUpdate = true;
for (const part of ['body', 'pale', 'lip', 'fin', 'spot']) m(GREY[part]).gradientMap = steep;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const N = (x, y, z) => V(x, y, z).normalize();
const L = (a, b, k) => a + (b - a) * k;
const env = (u, a, b, c, d) => S(a, b, u) * (1 - S(c, d, u));
const bump = (u, a, b) => (u > a && u < b ? sin(Math.PI * (u - a) / (b - a)) ** 2 : 0);
const show = (o, k) => { o.scale.setScalar(max(0.001, k)); o.visible = k > 0.02; };

// ---- the words -------------------------------------------------------------------------------------------------------
// a tiny lower-case pixel face, one texel to one pixel of the picture; sprites always face the viewer
const GLYPHS = { a: '.....|.....|.###.|....#|.####|#...#|.####', b: '#....|#....|####.|#...#|#...#|#...#|####.', c: '....|....|.###|#...|#...|#...|.###',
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
// whole words leave one after another, drift along their own short path, brighten, then dim into the dark.
// paths are [from x, from height, to x, to height] as seen in the picture, measured from its middle
function trail(G, texts, colour, half, cy, paths) {
  const all = texts.map((t) => word(G, t, colour, half));
  return (u) => all.forEach(({ o, full }, i) => {
    const age = (((u - i / all.length) % 1) + 1) % 1 / 0.66, a = min(1, age), k = age < 1 ? env(age, 0, 0.17, 0.76, 1) : 0, [x0, y0, x1, y1] = paths[i];
    o.visible = k > 0.03; o.material.color.copy(NIGHT).lerp(full, k);
    o.position.set(0, cy, 0).addScaledVector(RIGHT, L(x0, x1, a)).addScaledVector(UPWARD, L(y0, y1, a));
  });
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

const HIT = 0.32;
function microcode() {
  const G = new THREE.Group(), R = grp(G), AHEAD = 0.4; // it swims right of the middle, to leave room for what it leaves behind
  R.position.copy(RIGHT).multiplyScalar(AHEAD);
  const F = grp(R);
  const body = skin(F, GREY.body, 48, 32), look = face(F, GREY, 0.88, { eyeY: 0.34, eyeZ: 0.52, mw: 0.6 });
  const tail = ribbon(F, GREY.fin, 9), dorsal = ribbon(F, GREY.fin, 12), belly = ribbon(F, GREY.fin, 6), pecs = [-1, 1].map((s) => ({ s, r: ribbon(F, GREY.fin, 7) }));
  // the brick: whole until it lands on the head, then two halves and some grit
  const brick = grp(G); brick.userData.detached = true; const half = [-1, 1].map((s) => { const g = grp(brick); bx(g, '#d9623f', 0.23, 0.2, 0.22, 0, 0, 0); bx(g, '#f0a184', 0.235, 0.035, 0.225, 0, 0.045, 0); return { s, g }; });
  const grit = [-1, 0, 1].map((s) => { const g = grp(brick); bx(g, '#f0a184', 0.07, 0.07, 0.07, 0, 0, 0); return { s, g }; });
  const say = trail(G, ['mov', 'add', 'ret'], GREY.word, 1.12, 0.78, [[-0.74, 0.0, -1.14, 0.1], [-0.74, -0.32, -1.14, -0.36], [-0.72, 0.32, -1.12, 0.46]]);
  return { G, tick(u) {
    const beat = TAU * u * 4;
    R.rotation.y = -0.4;
    const wave = (x) => 0.13 * sin(beat + x * 3.0) * S(0.25, -1.0, x);
    const deform = (d) => {
      const rear = max(0, -d.x), taper = 1 - 0.74 * rear ** 1.5, x = d.x * (d.x > 0 ? 0.62 : 0.86);
      const fat = 1;
      return V(x, d.y * (d.y > 0 ? 0.43 : 0.36) * taper * fat + 0.05 * rear * rear, d.z * 0.37 * taper * fat + wave(x));
    };
    F.position.set(-0.04, 0.6 + 0.03 * sin(TAU * u), 0);
    F.rotation.z = 0.02 * sin(TAU * u + 1.2);
    body.update(deform);
    look(deform, { blink: bump(u, HIT + 0.12, HIT + 0.24) });
    const line = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
    const end = -0.84;
    tail.update(line(9, (k) => V(end + 0.04, 0.05 + (k - 0.5) * 0.14, wave(end + 0.04))), line(9, (k) => { const a = (k - 0.5) * 2, x = end - 0.36 + 0.07 * a * a; return V(x, 0.05 + a * 0.31, wave(x)); }));
    const top = (k) => deform(N(0.3 - 1.25 * k, 1, 0));
    dorsal.update(line(12, (k) => top(k).add(V(0, -0.02, 0))), line(12, (k) => { const q = top(k); q.y += 0.2 * Math.sqrt(sin(Math.PI * min(0.97, 0.03 + k * 0.94))); q.x -= 0.09; q.z += 0.02 * sin(beat - k * 4); return q; }));
    const bot = (k) => deform(N(-0.35 - 0.6 * k, -1, 0));
    belly.update(line(6, (k) => bot(k).add(V(0, 0.02, 0))), line(6, (k) => { const q = bot(k); q.y -= 0.13 * sin(Math.PI * (0.05 + k * 0.9)); q.x -= 0.07; return q; }));
    for (const { s, r } of pecs) {
      const flap = sin(TAU * u * 4 + 1.6);
      const root = line(7, (k) => deform(N(0.18 - 0.14 * k, -0.05 - 0.6 * k, s)).add(V(0, 0, -0.015 * s)));
      r.update(root, root.map((q, i) => { const k = i / 6; return q.clone().add(V(-0.2 - 0.12 * sin(Math.PI * (0.15 + 0.7 * k)), -0.01 - 0.11 * k, s * (0.13 + 0.07 * flap) * (0.5 + sin(Math.PI * k)))); }));
    }
    // the brick drops on its head and breaks; the head does not give at all
    R.updateMatrixWorld(true);
    const crown = F.localToWorld(deform(N(0.5, 0.85, 0)).add(V(0, 0.15, 0))), t = max(0, (u - HIT) / 0.42), fall = min(1, max(0, (u - 0.17) / (HIT - 0.17)));
    brick.position.set(crown.x, L(1.72, crown.y, fall * fall), crown.z); brick.rotation.y = YAW;
    brick.scale.setScalar(max(0.001, S(0, 0.09, u))); brick.visible = u > 0.01;
    for (const { s, g } of half) { g.position.set(s * (0.115 + 0.62 * t), 1.15 * t - 1.75 * t * t, 0.35 * t); g.rotation.z = -s * 4.2 * t; show(g, 1 - S(0.75, 1, t)); }
    for (const { s, g } of grit) { g.position.set(s * 0.42 * t, 0.05 + (1.9 - 0.4 * Math.abs(s)) * t - 2.0 * t * t, 0.45 * t); g.rotation.z = 9 * t; show(g, t > 0 ? 1 - S(0.6, 0.95, t) : 0); }
    say(u);
  } };
}
sketch('blobfish-microcode--quick', microcode, 1.12, 0.78, 0, 2.4);
}

// ================= microcode
// ---- one toy, three hoppers, one toy: the bottom block stays, the other two hop off it and back on
function tumbler() {
  const { G, R } = stage(0.55), C = ['#ff6fa8', '#ff8fc0', '#ffb3d6'], H = 0.46, HIP = 0.1, X = [-0.86, 0, 0.86];
  const blocks = C.map((c, i) => { const g = grp(R), B = grp(g); bx(B, c, 0.56, H - 0.04, 0.54, 0, H / 2, 0); bx(B, '#8a3a70', 0.58, 0.06, 0.56, 0, 0.05, 0);
    const feet = [-1, 1].map((k) => ({ k, f: ball(g, '#ffd36a', 0.11, 0, 0, 0, 1.3, 0.65, 1.3) })); return { g, B, feet }; });
  const top = blocks[2].B, eyes = [-0.13, 0.13].map((x) => eye(top, x, 0.25, 0.28, 0.12));
  const key = grp(top, 0, H - 0.03, 0); rod(key, '#ffd36a', [0, 0, 0], [0, 0.16, 0], 0.04); for (const k of [-1, 1]) torus(key, '#ffd36a', 0.09, 0.035, k * 0.1, 0.22, 0);
  return { G, tick(u) {
    blocks.forEach((b, i) => {
      const off = [0, 0.13, 0.08][i], on = [0, 0.64, 0.7][i], p = i ? S(off, off + 0.15, u) : 0, q = i ? S(on, on + 0.15, u) : 0, away = S(0.12, 1, p) - S(0, 0.88, q);
      const h = 0.37 + i * 0.065, k = min(1, max(0, (u - h) / 0.12)); // each does its own hop, one after another
      const air = [0, 0.5, 0.66][i] * (sin(PI * p) + sin(PI * q)) + 0.42 * sin(PI * k);
      const sq = (i ? bump(u, off + 0.13, off + 0.21) + bump(u, on + 0.13, on + 0.21) : 0.7 * bump(u, 0.77, 0.85) + 0.7 * bump(u, 0.83, 0.92)) + bump(u, h - 0.03, h + 0.01) + bump(u, h + 0.11, h + 0.17);
      b.g.position.set(L(X[0], X[i], away), HIP + i * H * (1 - p + q) + air, 0);
      b.B.scale.set(1 + 0.1 * sq, 1 - 0.16 * sq, 1 + 0.1 * sq); b.B.rotation.z = 0.035 * sin(u * TAU * 2 + i) * (1 - away);
      b.feet.forEach(({ k: s, f }) => f.position.set(s * 0.15, i ? L(0.2, -HIP + 0.075, S(0.1, 0.5, away)) : -HIP + 0.075, 0.1)); // tucked inside while stacked
    });
    key.rotation.y = TAU * 3 * u;
    eyes.forEach((e) => { e.open(blink(u, 3, 0.95) * (1 + 0.2 * bump(u, 0.06, 0.2))); e.look(-0.7 * env(u, 0.3, 0.36, 0.44, 0.5), -0.3 * env(u, 0.58, 0.64, 0.7, 0.8)); });
  } };
}
sketch('three-bead-tumbler-microcode--quick', tumbler, 1.18, 0.92, 0, 3);

// ---- the copier: a row on one side, the same row growing on the other; the sign stops it with a block in mid air, and it goes on with that block
function copier() {
  const { G, R } = stage(0.55), BODY = '#35b7c9', DARK = '#1d6b80', HUE = ['#ff6f8f', '#ffd23e', '#5f9bff', '#7ed957'], SZ = 0.31, X = HUE.map((_, i) => 0.7 + i * 0.35), SRC = X.map((_, i) => -X[3 - i]), HIGH = 1.36;
  const B = grp(R); for (const k of [-1, 1]) ball(R, '#ff8a5b', 0.15, k * 0.22, 0.09, 0.12, 1.2, 0.6, 1.5);
  bx(B, BODY, 0.86, 0.94, 0.56, 0, 0.65, 0); const eyes = [-0.2, 0.2].map((x) => eye(B, x, 0.8, 0.29, 0.17));
  bx(B, INK, 0.74, 0.22, 0.03, 0, 0.36, 0.285); const cells = HUE.map((c, i) => bx(B, '#ffe14a', 0.14, 0.15, 0.03, -0.255 + i * 0.17, 0.36, 0.305));
  const cube = (c) => { const g = loose(grp(R)); bx(g, c, SZ, SZ, SZ, 0, SZ / 2, 0); return g; };
  HUE.forEach((c, i) => cube(c).position.set(SRC[i], 0, 0)); const copy = HUE.map(cube);
  const arm = limb(R, DARK, 0.055, 8), claw = grp(R); bx(claw, PALE, 0.3, 0.07, 0.2, 0, 0.03, 0); for (const k of [-1, 1]) bx(claw, PALE, 0.045, 0.14, 0.2, k * 0.18, -0.04, 0);
  const sign = Sg.face(R, 0, 2.12, 0.1); sign.rotation.set(-0.32, 0, 0); disc(sign, '#ffe14a', 0.29, 0.08, 0, 0, 0).rotation.x = PI / 2; for (const x of [-0.09, 0.09]) bx(sign, INK, 0.085, 0.29, 0.04, x, 0, 0.06);
  const STEP = 0.1556, W0 = 2.295, P0 = W0 * STEP, P1 = P0 + 0.236;
  return { G, tick(u) {
    const w = min(3.9999, u < P0 ? u / STEP : u < P1 ? W0 : W0 + (u - P1) / STEP), n = floor(w), f = w - n, held = env(u, P0, P0 + 0.02, P1 - 0.02, P1), clear = S(0.91, 0.98, u);
    const k = S(0.09, 0.44, f), b = S(0.7, 0.93, f), carrying = f < 0.62, lift = carrying ? S(0, 0.15, f) * (1 - S(0.42, 0.6, f)) : S(0.63, 0.74, f) * (1 - S(0.9, 1, f)), x = carrying ? L(SRC[n], X[n], k) : L(X[n], SRC[(n + 1) % 4], b), y = HIGH * lift;
    claw.position.set(x, y + SZ + 0.01, 0); arm(curve([0, 1.08, 0], [x * 0.55, 1.62 + 0.45 * lift, 0], [x, y + SZ + 0.05, 0], 8));
    copy.forEach((g, i) => { const mine = i === n && carrying; g.position.set(mine ? x : X[i], mine ? y : 0, 0); hide(g, (i < n || i === n ? 1 : 0) * (1 - clear)); });
    cells.forEach((q, i) => (q.visible = (i < n || (i === n && f > 0.58)) && u < 0.94));
    const done = bump(u, 0.82, 0.96); B.scale.set(1, 1 + 0.05 * done + 0.01 * sin(u * TAU * 3), 1);
    eyes.forEach((e) => { e.look(L(max(-1, min(1, x * 0.9)), 0, held), L(y / HIGH * 1.4 - 0.8, 0.9, held)); e.open(blink(u, 3.6, 0.48, 0.97)); });
    Sg.show(sign, Sg.pop(P0 - 0.01, P1 + 0.02, u, 0.04));
  } };
}
sketch('three-dial-porter-microcode--quick', copier, 1.6, 1.12, 0, 3.6);

// ---- the chest and its glass: the glass is always out; a speck comes along, and under the glass it is a very small number
function cabinet() {
  const { G, R } = stage(0.55), WOOD = '#8a5230', WOOD2 = '#c07a3c', BRASS = '#ffd36a', GLASS = '#e9f7ff', CX = -0.5, NX = 0.32, NY = 1.86;
  const P = grp(R, CX, 0, 0), box = grp(P);
  bx(box, WOOD, 1.1, 0.5, 0.62, 0, 0, 0); for (const y of [-0.19, 0.19]) bx(box, BRASS, 1.14, 0.06, 0.66, 0, y, 0); bx(box, INK, 0.94, 0.02, 0.46, 0, 0.25, 0);
  const lid = grp(box, 0, 0.27, -0.31); bx(lid, WOOD2, 1.14, 0.12, 0.66, 0, 0.05, 0.33); bx(lid, BRASS, 0.2, 0.07, 0.05, 0, 0.05, 0.68); lid.rotation.x = -1.7;
  const ey = eye(box, 0, 0.0, 0.32, 0.19);
  const legs = [[-0.42, 0.2], [0.42, 0.2], [-0.42, -0.2], [0.42, -0.2]].map(([x, z]) => ({ x, z, r: link(P, BRASS, 0.06), f: ball(P, BRASS, 0.1, x * 1.15, 0.065, z * 1.2, 1.4, 0.6, 1.3) }));
  const LR = 0.68, stem = link(P, BRASS, 0.075), cuff = ball(P, PALE, 0.11, 0, 0, 0);
  const lens = grp(P); lens.rotation.x = -0.32; torus(lens, BRASS, LR, 0.07); disc(lens, GLASS, LR, 0.02, 0, 0, 0).rotation.x = PI / 2;
  const num = word(R, '0.0001', '#16203a', 0.05); num.rotation.x = -0.32;
  const speck = loose(grp(R)); ball(speck, '#ffffff', 0.065, 0, 0, 0);
  return { G, tick(u) {
    const on = kf(u, [[0.03, 0], [0.17, 1.06], [0.21, 1], [0.84, 1], [0.97, 0]]), by = 0.58 + 0.012 * sin(u * TAU * 2) - 0.04 * bump(u, 0.03, 0.17);
    box.position.y = by; box.rotation.z = -0.05 * on; legs.forEach((g) => place(g.r, [g.x, by - 0.22 - g.x * 0.05 * on, g.z], [g.x * 1.15, 0.09, g.z * 1.2]));
    const c = [L(0.02, NX - CX, on), L(1.62, NY, on), 0.18]; lens.position.set(...c); lens.rotation.z = 0.12 * (1 - on);
    const a = L(0, -0.62, on), foot = [c[0] + LR * sin(a), c[1] - LR * cos(a) * 0.95, c[2] + LR * cos(a) * 0.31]; place(stem, [0, by + 0.05, 0], foot); cuff.position.set(...foot);
    const big = S(0.13, 0.21, u) * (1 - S(0.82, 0.89, u)); hide(num, big); num.position.set(L(NX + 0.25, NX, S(0.13, 0.22, u)), NY, 0.3);
    speck.position.set(L(1.42, NX + 0.1, S(-0.02, 0.2, frac(u + 0.12))), NY + 0.03 * sin(u * TAU * 2), -0.1); hide(speck, S(0, 0.05, frac(u + 0.12)) * (1 - S(0.3, 0.36, frac(u + 0.12))));
    ey.look(0.75, 0.7 + 0.2 * on); ey.open(blink(u, 3.4, 0.6) * (1 - 0.35 * env(u, 0.24, 0.3, 0.44, 0.5)));
  } };
}
sketch('fine-work-cabinet-microcode--quick', cabinet, 1.5, 1.28, 0, 3.4);

// ================= uarch
// ---- a garden fence across the road: the next cart may only go once the one before it is over the line and has its tick
function fence() {
  const { G, R } = stage(1.35), LINE = 1.5, WAIT = -0.6, WOOD = '#c98f5c', RAIL = '#7d4f2c';
  loose(bx(R, '#454c68', 3.9, 0.04, 0.8, 0, -0.03, 0));
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) loose(bx(R, (i + j) % 2 ? '#ffffff' : INK, 0.2, 0.03, 0.2, LINE + 0.1 + i * 0.2, 0.005, -0.3 + j * 0.2));
  const F = grp(R), Y = grp(F); Y.rotation.y = -PI / 2; // its face to the cart that waits, and to us
  for (const y of [0.34, 0.68]) bx(Y, RAIL, 1.5, 0.11, 0.08, 0, y, -0.07);
  [-0.57, -0.19, 0.19, 0.57].forEach((x) => { const s = new THREE.Shape([[-0.12, 0.12], [0.12, 0.12], [0.12, 0.92], [0, 1.12], [-0.12, 0.92]].map((q) => new THREE.Vector2(...q))), g = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false }); add(Y, g, WOOD, x, 0, -0.03); });
  const eyes = [-0.19, 0.19].map((x) => eye(Y, x, 0.86, 0.1, 0.185));
  const feet = [-1, 1].map((k) => { rod(Y, '#e08a3c', [k * 0.57, 0.06, 0], [k * 0.57, 0.2, 0], 0.05); return ball(Y, '#e08a3c', 0.12, k * 0.57, 0.06, 0.05, 1.1, 0.55, 1.5); });
  const carts = ['#ffd23e', '#38b6ff'].map((col) => { const c = loose(grp(R)); bx(c, col, 0.48, 0.3, 0.38, 0, 0.27, 0); ball(c, PALE, 0.1, 0.1, 0.45, 0); const w = [-0.16, 0.16].flatMap((x) => [-0.21, 0.21].map((z) => { const q = grp(c, x, 0.12, z); ball(q, INK, 0.12, 0, 0, 0, 1, 1, 0.5); ball(q, PALE, 0.035, 0.05, 0, Math.sign(z) * 0.065); return q; }));
    const t = loose(grp(R)); t.rotation.set(-0.32, -0.8, 0, 'YXZ'); return { c, w, mark: Sg.tick(t, '#6fdc6a', 0.8), t }; });
  return { G, tick(u) {
    const v = frac(u * 2);
    carts.forEach((k, i) => { const a = (u * 2 + i) % 2; // its age in beats: 0 to 1 it comes up and waits, 1 to 2 it goes through and finishes
      const x = kf(a, [[0, -1.75], [0.3, WAIT], [1.05, WAIT], [1.24, 0.45], [1.62, LINE]]);
      k.c.position.set(x, 0, 0); hide(k.c, 1.25 * S(0, 0.08, a) * (1 - S(1.9, 1.99, a))); k.w.forEach((q) => (q.rotation.z = -x / 0.15));
      k.t.position.set(LINE, 1.12, 0); Sg.show(k.mark, Sg.pop(1.6, 1.99, a, 0.07)); });
    const up = kf(v, [[0, 0], [0.09, 1], [0.21, 1], [0.32, 0]]), crouch = bump(v, 0.31, 0.42) + S(0.95, 1, v) * (1 - S(0, 0.02, v));
    F.position.y = 0.84 * up; Y.scale.set(1 + 0.05 * crouch, 1 - 0.1 * crouch, 1); Y.rotation.z = 0.02 * sin(u * TAU * 4) * (1 - up);
    const stern = 1 - S(0, 0.06, v) * (1 - S(0.3, 0.42, v));
    eyes.forEach((e) => { e.open(blink(v, 2.6, 0.68)); e.look(0, -0.9 * stern); });
  } };
}
sketch('finish-first-door-microcode--quick', fence, 1.4, 0.8, 0, 5.2);

// ================= rtl
// ---- a metronome in a pond: on every tick all the frogs hop to the next leaf at the same moment, and in between nobody moves
function frogs() {
  const { G, R } = stage(), SKIN = '#7ed957', SKIN2 = '#4fae43', RING = 1.3, N = 6;
  const pond = loose(grp(R)); add(pond, new THREE.CylinderGeometry(1.78, 1.78, 0.05, 48), '#1f4a7a', 0, -0.06, 0);
  const spot = (k) => { const a = k / N * TAU; return [RING * cos(a), -RING * sin(a)]; };
  for (let k = 0; k < N; k++) { const [x, z] = spot(k); loose(add(R, new THREE.CylinderGeometry(0.42, 0.42, 0.05, 24, 1, false, 0.3, TAU - 0.6), '#2c7d57', x, -0.01, z)).rotation.y = k; }
  const M = grp(R); disc(M, '#5b6a9c', 0.56, 0.12, 0, 0.02, 0, 0.5); const box = add(M, new THREE.CylinderGeometry(0.2, 0.5, 1.3, 4), '#d9703c', 0, 0.72, 0); box.rotation.y = PI / 4;
  const arm = grp(M, 0, 0.36, 0.42); rod(arm, '#fff1c4', [0, 0, 0], [0, 1.3, 0], 0.05); bx(arm, '#ffe14a', 0.28, 0.22, 0.1, 0, 0.92, 0); ball(arm, '#fff1c4', 0.08, 0, 0, 0);
  const team = [0, 1, 2].map(() => { const g = loose(grp(R)), b = grp(g); ball(b, SKIN, 0.3, 0, 0.25, 0, 1.15, 0.78, 0.95); ball(b, '#d9f5b0', 0.24, 0.12, 0.2, 0, 1, 0.75, 0.85);
    const eyes = [-1, 1].map((s) => { ball(b, SKIN, 0.13, 0.12, 0.48, s * 0.15); const e = eye(b, 0.17, 0.5, s * 0.17, 0.115); e.e.rotation.y = PI / 2 - s * 0.5; return e; });
    const legs = [-1, 1].map((s) => { ball(b, SKIN2, 0.17, -0.17, 0.16, s * 0.25, 1.25, 0.85, 0.7); return { s, hind: link(b, SKIN2, 0.06), foot: ball(b, SKIN2, 0.08, 0, 0, 0, 1.7, 0.5, 1.1), fore: link(b, SKIN2, 0.05), hand: ball(b, SKIN2, 0.065, 0, 0, 0, 1.4, 0.5, 1.2) }; });
    return { g, b, eyes, legs }; });
  return { G, tick(u) {
    const t = u * 4, n = floor(t), f = t - n, p = min(1, f / 0.42), k = S(0, 1, p), air = sin(PI * p);
    arm.rotation.z = 0.6 * cos(PI * t);
    team.forEach((q, i) => { const from = n + i * 2, [x0, z0] = spot(from), [x1, z1] = spot(from + 1);
      q.g.position.set(L(x0, x1, k), 0.02 + 0.5 * air, L(z0, z1, k));
      q.g.rotation.y = (from + 0.5) / N * TAU + PI / 2 + TAU / N * S(0.55, 1, p); // it lands already looking at the next leaf
      const sq = bump(f, 0.4, 0.56) + 0.8 * (S(0.92, 1, f) * (f < 1 ? 1 : 0) + (1 - S(0, 0.05, f))); q.b.scale.set(1 + 0.08 * sq + 0.1 * air, 1 - 0.14 * sq, 1 + 0.06 * sq); q.b.rotation.z = 0.35 * (0.5 - p) * air;
      q.legs.forEach((l) => { const foot = [L(-0.1, -0.52, air), L(0.04, 0.02, air), l.s * 0.34], hand = [L(0.3, 0.42, air), 0.03 + 0.06 * air, l.s * 0.24]; place(l.hind, [-0.2, 0.14, l.s * 0.25], foot); l.foot.position.set(...foot); place(l.fore, [0.16, 0.2, l.s * 0.18], hand); l.hand.position.set(...hand); });
      q.eyes.forEach((e) => e.open(blink(f, 0.8, 0.75) < 1 && n === 1 ? blink(f, 0.8, 0.75) : 1)); });
  } };
}
sketch('tick-striders-rtl--quick', frogs, 1.55, 0.5, 0, 3.2);

// ---- the unknown: every 0 or 1 that bounces off its head comes down an X
function blot() {
  const { G, R } = stage(), DARK2 = '#7a3aa8', PINK = '#ff8cec', CREAM = '#fff1c4', TOP = 1.02;
  const body = grp(R); ball(body, DARK2, 0.47, 0, 0.5, 0, 1.08, 1.1, 0.85); ball(body, DARK2, 0.5, 0, 0.31, 0.02, 1.17, 0.62, 0.92);
  Sg.cross(grp(body, 0, 0.3, 0.52), PINK, 0.5); const eyes = [-1, 1].map((k) => eye(body, k * 0.18, 0.7, 0.35, 0.145));
  const W = 0.46, H = 0.56, A = [-1.62, -1.02, 1.02, 1.62];
  const cards = [0, 1, 2, 3].map((j) => { const g = loose(grp(R)); bx(g, CREAM, W, H, 0.07, 0, 0, 0.035); bx(g, '#4a1f78', W, H, 0.07, 0, 0, -0.035);
    const n = (j % 2 ? one : zero)(g, '#2b2350', 0.44, 0.05); n.position.z = 0.1; const back = grp(g, 0, 0, -0.1); back.rotation.y = PI; Sg.cross(back, PINK, 0.5); return g; });
  return { G, tick(u) {
    const f = frac(u * 2); let hit = 0;
    cards.forEach((g, j) => { const t = (u * 2 + j) % 4 + 0.75, on = S(0.75, 0.95, t) * (1 - S(4.12, 4.32, t)); // its age in beats
      const s1 = S(1.5, 1.72, t), s2 = S(3.35, 3.57, t), p = min(1, max(0, (t - 2.05) / 0.3)), q = min(1, max(0, (t - 2.35) / 0.36));
      const x = t < 2.05 ? L(A[0], A[1], s1) : t < 2.35 ? L(A[1], 0, p) : t < 3.3 ? L(0, A[2], q) : L(A[2], A[3], s2);
      const y = t < 2.05 ? 0.12 * sin(PI * s1) : t < 2.35 ? L(0, TOP, p) + 0.62 * p * (1 - p) * 4 * 0.6 : t < 3.3 ? L(TOP, 0, q) + 0.42 * q * (1 - q) * 4 : 0.12 * sin(PI * s2);
      g.position.set(x, y + H / 2, 0); g.rotation.y = PI * S(0.05, 0.75, q); g.rotation.z = -0.25 * sin(PI * p); hide(g, on);
      if (t > 1.95 && t < 2.95) hit = t; });
    const sq = bump(hit, 2.27, 2.48), up = bump(hit, 2.42, 2.66); body.scale.set(1 + 0.1 * sq - 0.04 * up, 1 - 0.13 * sq + 0.06 * up + 0.012 * sin(u * TAU * 2), 1 + 0.05 * sq);
    eyes.forEach((e) => { e.open(1 - 0.85 * bump(f, 0.22, 0.4)); e.look(kf(f, [[0, -0.9], [0.1, -0.9], [0.35, 0], [0.6, 0.9], [0.78, 0.9], [0.95, -0.9]]), kf(f, [[0, -0.2], [0.2, 0.9], [0.45, 0.9], [0.65, -0.2]])); });
  } };
}
sketch('unknown-stain-rtl--quick', blot, 1.62, 0.88, 0, 2.6);

// ---- a flip-flop: a somersault on every beat, and it comes up holding the other digit
function flipflop() {
  const { G, R } = stage(0.2), SOLE = '#1fa596', EDGE = '#14776f', BAND = '#ff6f8f', MID = 0.93;
  const J = grp(R, 0, 0, 0), B = grp(J), K = grp(B, 0, -MID, 0); // turns about its middle
  const sole = (w) => { const s = new THREE.Shape(); s.moveTo(0, 0.1 - w); s.bezierCurveTo(0.34 + w, 0.1 - w, 0.4 + w, 0.4, 0.34 + w, 0.72); s.bezierCurveTo(0.32 + w, 0.95, 0.52 + w, 1.1, 0.47 + w, 1.4); s.bezierCurveTo(0.42 + w, 1.72 + w, 0.14, 1.76 + w, -0.06, 1.74 + w); s.bezierCurveTo(-0.42 - w, 1.7 + w, -0.5 - w, 1.4, -0.45 - w, 1.12); s.bezierCurveTo(-0.42 - w, 0.92, -0.34 - w, 0.9, -0.34 - w, 0.68); s.bezierCurveTo(-0.4 - w, 0.36, -0.32 - w, 0.1 - w, 0, 0.1 - w); return s; };
  const slab = (c, w, d, z) => add(K, new THREE.ExtrudeGeometry(sole(w), { depth: d, bevelEnabled: false, curveSegments: 14 }), c, 0, 0, z); slab(EDGE, 0.035, 0.12, -0.16); slab(SOLE, 0.03, 0.09, -0.04); slab('#6fded0', -0.045, 0.03, 0.05);
  for (const s of [-1, 1]) { tube(K, BAND, [[0, 1.22, 0.06], [s * 0.07, 1.16, 0.26], [s * 0.26, 0.97, 0.36], [s * 0.42, 0.76, 0.2], [s * 0.4, 0.68, 0.0]], 0.085); }
  rod(K, BAND, [0, 1.22, 0.04], [0, 1.18, 0.26], 0.085); const eyes = [-1, 1].map((s) => eye(K, s * 0.2, 1.45, 0.1, 0.14));
  const patch = disc(K, '#ffffff', 0.25, 0.03, 0, 0.42, 0.09); patch.rotation.x = PI / 2; const hue = (patch.material = new THREE.MeshBasicMaterial({ color: '#fff' })).color, LIT = new THREE.Color('#ffe14a'), OUT = new THREE.Color('#33406a');
  const digits = [zero(K, '#dfe8ff', 0.36, 0.04), one(K, '#2b2350', 0.36, 0.04)]; digits.forEach((d) => d.position.set(0, 0.42, 0.13));
  return { G, tick(u) {
    const t = u * 2, n = floor(t), f = t - n, p = min(1, max(0, (f - 0.12) / 0.4)), is = p < 0.5 ? n % 2 : (n + 1) % 2; // the digit changes while its back is to us
    J.position.y = MID + 0.62 * 4 * p * (1 - p); B.rotation.x = -TAU * S(-0.12, 1.12, p) + (p <= 0 ? TAU * S(-0.12, 1.12, 0) : p >= 1 ? -TAU * (1 - S(-0.12, 1.12, 1)) : 0);
    digits.forEach((d, i) => (d.visible = i === is)); hue.copy(is ? LIT : OUT);
    const sq = bump(f, 0.02, 0.14) + bump(f, 0.5, 0.64), pat = 1 + 0.012 * sin(u * TAU * 4); K.scale.set(1 + 0.06 * sq, (1 - 0.1 * sq) * pat, 1); 
    eyes.forEach((e) => { e.open((1 - 0.8 * bump(f, 0.5, 0.62)) * blink(u, 2.4, 0.42)); e.look(0, 0.4 * env(f, 0.6, 0.7, 0.9, 1)); });
  } };
}
sketch('blinking-owl-rtl--quick', flipflop, 1.38, 1.15, 0, 2.4);

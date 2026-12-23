import { THREE, TAU, sin, cos, max, min, S, m, grp, ball, INK, PALE, sketch } from '../lib/kit.js';

// The blobfish, three times over. One face; the body gets firmer (shapeless, half set, a fish) and loses its colour with
// depth (pink, dusty pink, grey). Each leaves a few words behind: code keywords, section names, instructions.
// Every body is one skin bent by a function deform(direction) -> point, and the face and fins are placed with the same
// function, so nothing can come loose however the body bends.
const PINK = { body: '#e9a7a6', pale: '#f4c8bd', lip: '#b9486a', fin: '#cf7f95', spot: '#b9788f', gape: '#4a1730', word: '#f3cbc8' };
const DUSTY = { body: '#dcb6b9', pale: '#f2dad6', lip: '#7d3f58', fin: '#9a627a', spot: '#8d5b70', gape: '#3a1426', word: '#f0d8de', eye: '#ffffff' };
const GREY = { body: '#cdd8e8', pale: '#eef3fb', lip: '#3f465c', fin: '#66718f', spot: '#626c86', gape: '#151826', word: '#e4ecfb', eye: '#ffffff' };
// the two faded ones get a harder step between their lit and shaded sides, so they stay lively on a dark ground
const steep = new THREE.DataTexture(new Uint8Array([55, 125, 225, 255]), 4, 1, THREE.RedFormat); steep.minFilter = steep.magFilter = THREE.NearestFilter; steep.needsUpdate = true;
for (const c of [DUSTY, GREY]) for (const part of ['body', 'pale', 'lip', 'fin', 'spot']) m(c[part]).gradientMap = steep;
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
  const say = trail(G, ['class', 'new', 'if'], PINK.word, 1.36, 0.82, [[-0.68, 0.97, -0.84, 1.22], [0.6, 0.98, 0.72, 1.2], [-0.22, 1.02, -0.3, 1.24]]);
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
    say(u);
    knob.position.copy(deform(TOP)); knob.position.y += 0.05 * pot; show(knob, min(1.1, pot) * 1.15);
    const hd = [N(0, 0.55, -0.83), N(0, -0.15, -1)], a = deform(hd[0]), b = deform(hd[1]);
    const mid = (k, out, dy) => a.clone().lerp(b, k).add(V(0, dy * pot, -out * pot));
    handle.update([a.clone().add(V(0, 0, 0.08)), mid(0.12, 0.3, 0.1), mid(0.5, 0.42, 0), mid(0.88, 0.3, -0.04), b.clone().add(V(0, 0, 0.08))], 0.07 * max(0.02, min(1, pot))); handle.o.visible = pot > 0.02;
  } };
}
sketch('blobfish-runtime', runtime, 1.36, 0.86, 0, 8);

// ---- linker: half set, a face and one fin, going round --------------------------------------------------------------
function linker() {
  const G = new THREE.Group(), R = grp(G);
  const body = skin(R, DUSTY.body, 56, 40), look = face(R, DUSTY, 1.05);
  const say = trail(G, ['.text', '.data', '.bss'], DUSTY.word, 1.08, 0.58, [[-0.76, 0.66, -0.82, 0.9], [0.68, 0.67, 0.74, 0.88], [-0.1, 0.71, -0.12, 0.93]]);
  const fin = ribbon(R, DUSTY.fin, 9), rays = [0, 1, 2].map(() => hose(R, DUSTY.lip, 0.016));
  const turned = (u) => { let k = 0; for (let i = 0; i < 4; i++) k += S(0.05, 0.14, u - i * 0.185); return k; }; // in quarter turns
  return { G, tick(u) {
    // four strokes, then, facing us again, it is dizzy: sways, sags flat and pops back up
    const dizzy = env(u, 0.72, 0.76, 0.9, 0.96), sag = env(u, 0.8, 0.86, 0.89, 0.93), pop = bump(u, 0.92, 0.99), sway = 0.34 * sin(TAU * (u - 0.73) * 13) * dizzy;
    const t = u < 0.74 ? (u / 0.185) % 1 : 0, power = S(0.25, 0.75, t), back = S(0.8, 1.25, t) + (1 - S(-0.2, 0.25, t));
    const sweep = t < 0.25 ? L(0, 1, S(0, 0.25, t)) : t < 0.75 ? L(1, -1, power) : L(-1, 0, S(0.75, 1, t)); // 1 = reaching forward, -1 = pushed back
    const spin = u < 0.004 || u > 0.996 ? 0 : (turned(u + 0.004) - turned(u - 0.004)) / 0.008 / 18;
    R.rotation.y = -0.6 + turned(u) * Math.PI / 2;
    const br = sin(TAU * u * 4), jiggle = sin(TAU * u * 12);
    const deform = (d) => {
      const rear = max(0, -d.x), front = max(0, d.x);
      const soft = (0.06 * sin(5 * d.x + 3 * d.z + TAU * u * 8) + 0.04 * sin(4 * d.y + 4 * d.z - TAU * u * 12)) * rear;
      const p = V(d.x * (d.x > 0 ? 0.62 : 0.92) * (1 + soft), 0, d.z * (0.54 + 0.1 * rear) * (1 - 0.35 * rear ** 3) * (1 + soft));
      const h = d.y > 0 ? d.y * (0.54 - 0.28 * rear ** 1.4) : d.y * (0.4 - 0.06 * rear);
      p.y = max(0.015, 0.42 - 0.24 * rear ** 1.2 + h * (1 + soft) + 0.014 * br * (1 + d.y) + 0.035 * power * (1 - power) * 4 * front);
      p.z += rear ** 2 * (0.3 * min(1.4, spin) + 0.035 * jiggle);
      p.x += 0.06;
      const tall = 1 - 0.34 * sag + 0.16 * pop;
      p.y *= tall; p.x *= 1 + 0.12 * sag - 0.05 * pop; p.z = p.z * (1 + 0.16 * sag - 0.05 * pop) + sway * p.y * p.y; p.y = max(0.015, p.y);
      return p;
    };
    say(u);
    body.update(deform);
    look(deform, { blink: 0.6 * dizzy + bump(u, 0.945, 0.985) + bump(u, 0.42, 0.45), droop: 0.5 + 0.5 * sag, open: 0.55 * bump(t, 0.25, 0.75) + 0.5 * sag });
    // one fin, on its right side: a fan that reaches forward, then shoves back
    const root = [], edge = [], n = 9;
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1) - 0.5;
      const r = deform(N(0.12 + 0.34 * k, -0.02 - 0.12 * k, 1)); r.z -= 0.03; root.push(r);
      const ang = sweep * 0.9 + k * 1.5, len = 0.74 - 0.14 * k * k * 4;
      const e = r.clone().add(V(sin(ang) * len, -0.14 + 0.1 * (t >= 0.75 || t < 0.25 ? 1 - Math.abs(sweep) : 0), cos(ang) * len * 0.82)); e.y += 0.08 * (1 - Math.abs(sweep)); e.y = max(0.03, e.y); edge.push(e);
    }
    fin.update(root, edge);
    rays.forEach((h, j) => { const i = 2 + j * 2; h.update([root[i].clone(), root[i].clone().lerp(edge[i], 0.5), edge[i].clone()]); });
  } };
}
sketch('blobfish-linker', linker, 1.08, 0.58, 0, 7);

// ---- microcode: a firm little fish, straight ahead -------------------------------------------------------------------
function microcode() {
  const G = new THREE.Group(), R = grp(G), AHEAD = 0.4; // it swims right of the middle, to leave room for what it leaves behind
  R.position.copy(RIGHT).multiplyScalar(AHEAD);
  const F = grp(R);
  const body = skin(F, GREY.body, 48, 32), look = face(F, GREY, 0.88, { eyeY: 0.34, eyeZ: 0.52, mw: 0.6 });
  const tail = ribbon(F, GREY.fin, 9), dorsal = ribbon(F, GREY.fin, 12), belly = ribbon(F, GREY.fin, 6), pecs = [-1, 1].map((s) => ({ s, r: ribbon(F, GREY.fin, 7) }));
  const crumb = grp(G); crumb.userData.detached = true; ball(crumb, '#ffe27a', 0.1, 0, 0, 0); ball(crumb, '#fff6cf', 0.04, 0.02, 0.05, 0.07);
  // the open mouth: a dark round hole with a lip round it, grown from the frown
  const jaws = grp(F); ball(jaws, GREY.gape, 0.18, 0, 0, 0, 0.45, 1, 1);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.05, 8, 20), m(GREY.lip)); rim.rotation.y = Math.PI / 2; jaws.add(rim);
  const say = trail(G, ['mov', 'add', 'ret'], GREY.word, 1.03, 0.66, [[-0.72, 0.14, -1.1, 0.22], [-0.72, -0.16, -1.1, -0.2], [-0.7, 0.44, -1.08, 0.56]]);
  return { G, tick(u) {
    const beat = TAU * u * 9, open = env(u, 0.5, 0.6, 0.69, 0.73), gulp = bump(u, 0.72, 0.83), happy = bump(u, 0.82, 0.95);
    R.rotation.y = -0.22 - 0.42 * env(u, 0.44, 0.58, 0.78, 0.9); // turns its face a little our way to eat
    const wave = (x) => 0.13 * sin(beat + x * 3.0) * S(0.25, -1.0, x);
    const deform = (d) => {
      const rear = max(0, -d.x), taper = 1 - 0.74 * rear ** 1.5, x = d.x * (d.x > 0 ? 0.62 : 0.86);
      const fat = 1 + 0.07 * gulp * max(0, 1 - Math.abs(d.x + 0.05) * 2);
      return V(x, d.y * (d.y > 0 ? 0.43 : 0.36) * taper * fat + 0.05 * rear * rear, d.z * 0.37 * taper * fat + wave(x));
    };
    F.position.set(-0.04, 0.66 + 0.035 * sin(TAU * u * 3), 0);
    F.rotation.z = 0.05 * sin(TAU * u * 3 + 1.2) * 0.5 + 0.1 * happy * sin(TAU * u * 18);
    body.update(deform);
    look(deform, { blink: bump(u, 0.82, 0.93) + bump(u, 0.3, 0.33), droop: -2.2 * open });
    const md = N(1, -0.5, 0), mn = normal(deform, md), lips = deform(md).addScaledVector(mn, 0.03);
    lips.y -= 0.05 * open; jaws.position.copy(lips); jaws.quaternion.setFromUnitVectors(V(1, 0, 0), mn); show(jaws, open);
    const line = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
    const end = -0.84;
    tail.update(line(9, (k) => V(end + 0.04, 0.05 + (k - 0.5) * 0.14, wave(end + 0.04))), line(9, (k) => { const a = (k - 0.5) * 2, x = end - 0.36 + 0.07 * a * a; return V(x, 0.05 + a * 0.31, wave(x)); }));
    const top = (k) => deform(N(0.3 - 1.25 * k, 1, 0));
    dorsal.update(line(12, (k) => top(k).add(V(0, -0.02, 0))), line(12, (k) => { const q = top(k); q.y += 0.2 * Math.sqrt(sin(Math.PI * min(0.97, 0.03 + k * 0.94))); q.x -= 0.09; q.z += 0.02 * sin(beat - k * 4); return q; }));
    const bot = (k) => deform(N(-0.35 - 0.6 * k, -1, 0));
    belly.update(line(6, (k) => bot(k).add(V(0, 0.02, 0))), line(6, (k) => { const q = bot(k); q.y -= 0.13 * sin(Math.PI * (0.05 + k * 0.9)); q.x -= 0.07; return q; }));
    for (const { s, r } of pecs) {
      const flap = sin(TAU * u * 9 + 1.6);
      const root = line(7, (k) => deform(N(0.18 - 0.14 * k, -0.05 - 0.6 * k, s)).add(V(0, 0, -0.015 * s)));
      r.update(root, root.map((q, i) => { const k = i / 6; return q.clone().add(V(-0.2 - 0.12 * sin(Math.PI * (0.15 + 0.7 * k)), -0.01 - 0.11 * k, s * (0.13 + 0.07 * flap) * (0.5 + sin(Math.PI * k)))); }));
    }
    // a crumb floats up from ahead; the fish opens wide, takes it in, shuts and swallows
    R.updateMatrixWorld(true);
    const mouth = F.localToWorld(deform(md).addScaledVector(mn, 0.05).add(V(0, -0.05, 0)));
    const far = V(0, 0.16, 0).addScaledVector(RIGHT, 1.14), near = mouth.clone().add(V(0.2, -0.03, 0.04));
    const go = S(0.3, 0.6, u), snap = S(0.62, 0.69, u);
    crumb.position.copy(far).lerp(near, go).lerp(mouth.clone().addScaledVector(V(1, 0, 0), -0.05), snap);
    crumb.position.y += 0.03 * sin(TAU * u * 9) * (1 - go);
    show(crumb, S(0.24, 0.34, u) * (1 - S(0.66, 0.705, u)));
    say(u);
  } };
}
sketch('blobfish-microcode', microcode, 1.03, 0.66, 0, 6);

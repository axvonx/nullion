// The block layer's props as three.js objects in the ore hall (kernel-block/z4-3t). The game's own prop types (src/layers/kernel-block.ts, and the lift it borrows from kernel.ts), each the same thing as its 2D drawing, built as large
// as the hall's own gear (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// The hall is brick and copper throughout, so the props are grey, blue and teal with cream and yellow. The stack of platters is new: what everything in this hall is on its way to. The pallet of crates is in kernel-block.play.js.
// The shot: eye 7.4 m at x -6.5, z 1.3, looking 12 degrees down: depth = 0.978 (z - 1.3) + 0.208 (7.4 - y), screen x = 80 + 135 (x + 6.5) / depth, y = 62 + 135 (0.978 (7.4 - y) - 0.208 (z - 1.3)) / depth. One sees the tops of things.
// The tank stands left of x -9; the hopper's legs from x 0, z 6.4; the staging before it (kernel-block.play.js) is 3 m high. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'kernel-block/z4-3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const ring = (r, q, m) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 8, 20), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ steel: M('rock', { colour: '#7d848e', fill: 0.16 }), steelHi: M('rock', { colour: '#a9b0b8', fill: 0.18 }), steelLo: M('rock', { colour: '#4c525c', fill: 0.14 }), dark: M('void', { colour: '#0c0c10', fill: 0.05 }),
  wood: M('ore', { colour: '#a8743c', fill: 0.2 }), woodHi: M('paint', { colour: '#c8954a', fill: 0.18 }), woodLo: M('ore', { colour: '#6e4826', fill: 0.16 }), brass: M('paint', { colour: '#d8a848', fill: 0.18 }), white: M('tube', { colour: '#aca89c', fill: 0.08 }),
  yellow: M('paint', { colour: '#b8963c', fill: 0.14 }), red: M('signal', { colour: '#c04a38', fill: 0.2 }), blue: M('blue', { colour: '#4a68b0', fill: 0.22 }), blueLo: M('blue', { colour: '#2c4078', fill: 0.18 }), cyan: M('cyan', { colour: '#48a8a0', fill: 0.22 }), cyanLo: M('cyan', { colour: '#2a6664', fill: 0.18 }), magenta: M('magenta', { colour: '#a05aa0', fill: 0.2 }),
  lit: M('lamp', { colour: '#ffe8b0', emissive: '#e8b860' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'kernel-block', name, game, mount: 'floor', how, build });
// a number of little blocks, three by five, on a face that looks to the front: cx, cy its middle, z its front, s the size of a block
const ROWS = { 0: [7, 5, 5, 5, 7], 1: [2, 6, 2, 2, 7], 2: [7, 1, 7, 4, 7], 3: [7, 1, 7, 1, 7], 4: [5, 5, 7, 1, 1], 5: [7, 4, 7, 1, 7], 7: [7, 1, 2, 2, 2], 9: [7, 5, 7, 1, 7] };
const digit = (n, cx, cy, z, s, m) => { const g = new THREE.Group(); ROWS[n].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r & (4 >> i)) g.add(box(cx + (i - 1.5) * s, cx + (i - 0.5) * s, cy + (1.5 - j) * s, cy + (2.5 - j) * s, z - 0.012, z, m)); }); return g; };
// a crate on its base, w wide, h high, d deep: a coloured box in a lighter frame
const crate = (c, m, w = 0.5, h = 0.42, d = 0.46, f = 0.05) => group(box(-w / 2 + 0.01, w / 2 - 0.01, 0.01, h - 0.01, -d / 2 + 0.01, d / 2 - 0.01, m), ...[-1, 1].flatMap((s) => [box(s * w / 2 - (s > 0 ? f : 0), s * w / 2 + (s > 0 ? 0 : f), 0, h, -d / 2 - 0.012, d / 2 + 0.012, c.white)]), box(-w / 2, w / 2, h - f, h + 0.005, -d / 2 - 0.01, -d / 2 + f, c.white), box(-w / 2, w / 2, h - f, h + 0.005, d / 2 - f, d / 2 + 0.01, c.white), box(-w / 2, w / 2, 0, f, -d / 2 - 0.01, -d / 2 + f, c.white));

// struct bio: the 2D drawing's stencilled crate, one request's pages. The lid lifts at the back, and the pages stand in it like cards.
def('kb-bio', 'Crate of pages', 'Bio Crate', 'A crate with an arrow on it and pages packed inside. One request to a disk is just that: a few pages of memory, and where on the disk they should go.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0.12, 1.12, -0.66, -0.58, c.cyan), box(-0.95, 0.95, 0.12, 1.12, 0.58, 0.66, c.cyanLo), box(-0.95, -0.87, 0.12, 1.12, -0.58, 0.58, c.cyanLo), box(0.87, 0.95, 0.12, 1.12, -0.58, 0.58, c.cyanLo), box(-0.95, 0.95, 0.12, 0.2, -0.66, 0.66, c.dark)];
  for (const x of [-0.7, 0.7]) P.push(box(x - 0.12, x + 0.12, 0, 0.12, -0.62, 0.62, c.woodLo)); for (const x of [-0.92, 0.92]) for (const z of [-0.63, 0.63]) P.push(box(x - 0.09, x + 0.09, 0.1, 1.18, z - 0.08, z + 0.08, c.woodHi)); for (const y of [0.19, 1.1]) P.push(box(-0.95, 0.95, y - 0.08, y + 0.08, -0.7, -0.64, c.woodHi));
  P.push(box(-0.95, 0.95, 1.04, 1.18, 0.6, 0.7, c.woodHi)); for (const x of [-0.92, 0.92]) P.push(box(x - 0.05, x + 0.05, 1.04, 1.18, -0.6, 0.6, c.woodHi)); P.push(flat([[-0.1, 0.34], [0.1, 0.34], [0.1, 0.62], [0.27, 0.62], [0, 0.92], [-0.27, 0.62], [-0.1, 0.62]], -0.69, -0.66, c.white));
  const pages = [0, 1, 2, 3, 4].map((k) => { const g = group(box(-0.74, 0.74, 0, 0.95, -0.035, 0.035, c.white), box(-0.62, -0.2, 0.79, 0.87, -0.045, -0.034, [c.red, c.blue, c.magenta, c.blue, c.red][k])); P.push(at(g, 0, 0.24, -0.4 + k * 0.17)); return g; });
  const lid = group(box(-1.0, 1.0, 0, 0.09, -1.36, 0.04, c.cyan), ...[-0.72, 0.72].map((x) => box(x - 0.09, x + 0.09, 0.09, 0.15, -1.36, 0.04, c.woodHi))); lid.rotation.x = 1.75; P.push(at(lid, 0, 1.18, 0.7));
  return { obj: group(P), tick: (t) => { const u = mod(t, 10); lid.rotation.x = 1.75 + 0.03 * Math.sin(t * 0.9); pages.forEach((g, k) => { const a = 0.6 + k * 0.7; g.position.y = 0.24 + 0.34 * smooth(a, a + 0.5, u) * (1 - smooth(6 + k * 0.3, 6.6 + k * 0.3, u)); }); } };
});

// blk_plug: the 2D drawing's bung in a drain, holding the requests back until they can leave together.
def('kb-plug', 'Vat with a bung', 'Plug Drain', 'A vat of crates with a bung in the drain. Requests are held back for a moment, and when the bung comes out they all leave together: neighbours can be joined on the way.', ({ M }) => {
  const c = pal(M), P = [], wall = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.86, 1.0, 26, 1, true), c.steel), inner = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.8, 1.0, 26, 1, true).scale(-1, 1, 1), c.steelLo); P.push(at(wall, 0, 1.0, 0), at(inner, 0, 1.0, 0), at(cylY(0.84, 0.06, c.dark, 26), 0, 0.55, 0));
  const rim = ring(0.95, 0.065, c.steelHi); rim.rotation.x = PI / 2; P.push(at(rim, 0, 1.5, 0)); for (const y of [0.72, 1.2]) { const b = ring(0.86 + (y - 0.5) * 0.12, 0.035, c.blue); b.rotation.x = PI / 2; P.push(at(b, 0, y, 0)); } for (const [x, z] of [[-0.6, -0.5], [0.6, -0.5], [-0.6, 0.5], [0.6, 0.5]]) P.push(box(x - 0.08, x + 0.08, 0, 0.62, z - 0.08, z + 0.08, c.steelLo));
  P.push(at(cylZ(0.3, 0.34, c.steelHi, 20), 0, 0.72, -0.98), at(cylZ(0.23, 0.02, c.dark, 20), 0, 0.72, -1.16)); const bung = group(at(cylZ(0.25, 0.3, c.woodHi, 20), 0, 0, -0.1), at(cylZ(0.27, 0.05, c.woodLo, 20), 0, 0, -0.26), at(ring(0.09, 0.03, c.brass), 0, 0, -0.33)); P.push(bung);
  P.push(rod([0.62, 1.45, -0.8], [0.62, 1.95, -0.8], 0.04, c.steelHi), rod([0.62, 1.93, -0.8], [0, 1.93, -1.3], 0.04, c.steelHi)); const chain = rod([0, 0, 0], [0, 1, 0], 0.022, c.brass, 6); chain.position.set(0, 0, 0); P.push(chain);
  const load = group(); [[c.cyan, -0.42, 0, -0.3, 0.2], [c.magenta, 0.2, 0, -0.42, -0.25], [c.yellow, 0.46, 0, 0.2, 0.5], [c.red, -0.1, 0, 0.38, 0.1], [c.blue, -0.05, 0.34, -0.05, 0.4]].forEach(([m, x, y, z, r]) => { const g = crate(c, m, 0.5, 0.4, 0.46); g.rotation.y = r; load.add(at(g, x, y, z)); }); P.push(load);
  return { obj: group(P), tick: (t) => { const u = mod(t, 11), k = smooth(5, 5.4, u) * (1 - smooth(8.2, 8.8, u)); load.position.y = 0.6 + 0.5 * (smooth(0, 4.2, u) * (1 - smooth(5.4, 7.4, u))); const y = 0.72 + 0.62 * k, z = -1.14 - 0.2 * smooth(0, 0.3, k); bung.position.copy(V(0, y, z)); bung.rotation.z = 0.12 * Math.sin(t * 5) * k; const len = 1.93 - y - 0.06; chain.scale.set(1, len, 1); chain.position.copy(V(0, y + 0.06 + len / 2, -1.36)); } };
});

// bio_split: the 2D drawing's guillotine. A box too long for the device goes under the blade and comes out as two.
def('kb-split', 'Guillotine for crates', 'Split Guillotine', 'A guillotine for boxes. A request too big for the disk to take in one go is cut in two, and both halves go down the queue one after the other.', ({ M }) => {
  const c = pal(M), P = [box(-1.2, 1.2, 0.42, 0.56, -0.5, 0.5, c.steelHi), box(-1.12, 1.12, 0.3, 0.42, -0.42, 0.42, c.steel)]; for (const x of [-1.0, 1.0]) P.push(box(x - 0.1, x + 0.1, 0, 0.3, -0.42, 0.42, c.steelLo));
  for (const z of [-0.56, 0.56]) P.push(box(-0.1, 0.1, 0.4, 2.3, z - 0.08, z + 0.08, c.blue)); P.push(box(-0.14, 0.14, 2.28, 2.44, -0.68, 0.68, c.blue));
  const blade = group(box(-0.035, 0.035, 0.12, 0.62, -0.48, 0.48, c.white), box(-0.07, 0.07, 0.5, 0.74, -0.5, 0.5, c.red)); const e = flat([[-0.48, 0.12], [0.48, 0.12], [0.48, 0.02], [-0.48, -0.1]], -0.03, 0.03, c.white); e.rotation.y = PI / 2; blade.add(e); P.push(blade); const line = rod([0, 0, 0], [0, 1, 0], 0.025, c.brass, 6); P.push(line);
  const L = crate(c, c.cyan, 0.84, 0.5, 0.62), R = crate(c, c.cyan, 0.84, 0.5, 0.62); P.push(L, R);
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), cut = smooth(3, 3.18, u), up = smooth(5, 6.4, u), y = 1.42 - 0.8 * cut * (1 - up), away = 0.26 * smooth(3.4, 4.2, u) * (1 - smooth(6.8, 7.8, u)), s = u < 3 || u > 7.8 ? 1 : 0; blade.position.copy(V(0, y, 0)); const len = 2.3 - y - 0.74; line.scale.set(1, Math.max(0.02, len), 1); line.position.copy(V(0, y + 0.74 + len / 2, 0)); L.position.copy(V(-0.42 - away, 0.57, 0)); R.position.copy(V(0.42 + away, 0.57, 0)); void s; } };
});

// blk-mq tags: the 2D drawing's board of numbered tags on hooks. A tag is taken, its hook stays empty, and it comes back.
def('kb-tagboard', 'Board of tags', 'Tag Board', 'Numbered tags on hooks. A request takes a tag along to the disk and brings it back when it is done; when every hook is empty, the next one has to wait.', ({ M }) => {
  const c = pal(M), P = [box(-1.3, 1.3, 0.62, 2.2, -0.05, 0.08, c.blue), box(-1.38, 1.38, 2.14, 2.28, -0.12, 0.13, c.woodHi), box(-1.38, 1.38, 0.54, 0.66, -0.12, 0.13, c.woodHi)]; for (const x of [-1.33, 1.33]) P.push(box(x - 0.07, x + 0.07, 0, 2.26, -0.11, 0.12, c.woodHi), box(x - 0.09, x + 0.09, 0, 0.1, -0.5, 0.5, c.woodLo));
  const tags = []; for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const x = -0.93 + k * 0.62, y = 2.0 - r * 0.72, n = r * 4 + k; P.push(rod([x, y, -0.05], [x, y + 0.03, -0.2], 0.03, c.brass, 6)); const N = [1, 2, 3, 4, 5, 7, 9, 0][n], g = group(flat([[-0.23, -0.54], [0.23, -0.54], [0.23, -0.12], [0.1, 0.03], [-0.1, 0.03], [-0.23, -0.12]], -0.03, 0.02, [c.white, c.yellow][n % 2]), digit(N, 0, -0.32, -0.03, 0.068, c.dark)); P.push(at(g, x, y, -0.13)); tags.push({ g, x, y }); }
  const OUT = [[2, 0, 5], [6, 2.5, 5.5], [3, 5, 4.5]]; // which hook, when it goes, for how long
  return { obj: group(P), tick: (t) => { const u = mod(t, 12); tags.forEach(({ g, x, y }, n) => { const o = OUT.find((q) => q[0] === n), v = o ? mod(u - o[1], 12) : 99, k = o ? smooth(0, 0.7, v) * (1 - smooth(o[2], o[2] + 0.7, v)) : 0; g.visible = k < 0.97; g.position.copy(V(x, y + 0.35 * k, -0.13 - 0.1 * k)); g.scale.setScalar(Math.max(0.02, 1 - k)); g.rotation.z = 0.05 * Math.sin(t * 1.3 + n * 1.9); }); } };
});

// Writeback throttling: the 2D drawing's valve wheel and pressure gauge on a pipe.
def('kb-wbt', 'Valve and gauge on a pipe', 'Writeback Valve', 'A pipe with a big wheel and a gauge. When the disk slows down, the wheel closes a little, so that writing in the background does not get in the way of somebody who is waiting to read.', ({ M }) => {
  const c = pal(M), P = [at(cylX(0.27, 2.5, c.cyan, 22), 0, 0.72, 0), at(ball(0.42, c.cyan), -0.25, 0.72, 0)]; for (const x of [-1.25, -0.78, 0.35, 1.25]) P.push(at(cylX(0.38, 0.12, c.steelHi, 22), x, 0.72, 0)); for (const x of [-1.0, 0.95]) P.push(box(x - 0.12, x + 0.12, 0, 0.5, -0.24, 0.24, c.steelLo), box(x - 0.2, x + 0.2, 0, 0.08, -0.36, 0.36, c.steel));
  P.push(at(cylY(0.17, 0.46, c.steelHi, 18), -0.25, 1.22, 0), at(cylY(0.055, 0.5, c.steelHi, 12), -0.25, 1.6, 0)); const wheel = group(ring(0.52, 0.075, c.red), at(ball(0.12, c.red), 0, 0, 0)); for (let k = 0; k < 3; k++) { const a = (k * PI) / 3; wheel.add(rod([-0.5 * Math.cos(a), -0.5 * Math.sin(a), 0], [0.5 * Math.cos(a), 0.5 * Math.sin(a), 0], 0.045, c.red)); }
  const tilt = group(wheel); tilt.rotation.x = -1.05; P.push(at(tilt, -0.25, 1.78, -0.02)); P.push(at(cylY(0.06, 0.56, c.steelHi, 12), 0.78, 1.22, 0));
  const g = group(at(cylZ(0.46, 0.18, c.brass, 28), 0, 0, 0), at(cylZ(0.38, 0.02, c.white, 28), 0, 0, -0.1)); for (let k = 0; k < 5; k++) { const a = PI * (1.1 - k * 0.3); g.add(rod([Math.cos(a) * 0.24, Math.sin(a) * 0.24, -0.12], [Math.cos(a) * 0.34, Math.sin(a) * 0.34, -0.12], 0.028, k > 3 ? c.red : c.dark, 6)); } const hand = box(-0.03, 0.03, -0.06, 0.29, -0.15, -0.12, c.red); g.add(hand); g.rotation.x = -0.35; P.push(at(g, 0.78, 1.74, -0.02));
  return { obj: group(P), tick: (t) => { const u = mod(t, 10), k = smooth(1, 3.4, u) * (1 - smooth(6, 8.6, u)); wheel.rotation.z = -2.4 * smooth(2.6, 5, u) * (1 - smooth(8, 9.8, u)); hand.rotation.z = 0.9 - 1.8 * k + 0.05 * Math.sin(t * 7) * k; } };
});

// The I/O scheduler: Kernel's lift, its folding doors ajar, with a row of lamps for the floors.
def('kr-elevator', 'Goods lift', 'I/O Elevator', 'A goods lift with a row of lamps for the floors. It takes the requests in the order of its way, up and then down again, and not in the order they came: the oldest way to share a disk is called the elevator.', ({ M }) => {
  const c = pal(M), P = [box(-0.86, -0.66, 0, 2.3, -0.5, 0.5, c.steel), box(0.66, 0.86, 0, 2.3, -0.5, 0.5, c.steel), box(-0.66, 0.66, 0, 2.3, 0.42, 0.5, c.steelLo), box(-0.9, 0.9, 2.3, 2.42, -0.56, 0.54, c.steelHi), box(-0.86, 0.86, 1.92, 2.3, -0.5, -0.3, c.steel), box(-0.9, 0.9, 0, 0.1, -0.56, 0.5, c.steelHi), box(-0.56, 0.56, 2.0, 2.22, -0.53, -0.5, c.dark)];
  const on = [], off = []; for (let k = 0; k < 5; k++) { const x = -0.42 + k * 0.21; P.push(on[k] = at(cylZ(0.075, 0.03, c.lit, 12), x, 2.11, -0.54), off[k] = at(cylZ(0.075, 0.03, c.steelLo, 12), x, 2.11, -0.54)); }
  P.push(box(-0.64, 0.64, 0.1, 1.92, 0.36, 0.41, c.brass)); const inside = group(at(crate(c, c.magenta, 0.62, 0.46, 0.5), -0.02, 0.1, 0.02), at(crate(c, c.cyan, 0.52, 0.4, 0.46), 0.04, 0.57, 0.02)); P.push(inside); const leaves = [-1, 1].map((s) => { const g = group(box(-0.33, 0.33, 0.1, 1.92, -0.44, -0.37, c.blue), box(-0.2, 0.2, 1.16, 1.66, -0.46, -0.43, c.cyan), box(-s * 0.26 - 0.03, -s * 0.26 + 0.03, 0.72, 1.06, -0.5, -0.44, c.brass)); P.push(g); return { g, s }; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 10), open = smooth(0.4, 1.4, u) * (1 - smooth(4.2, 5.2, u)), f = u < 5.4 ? 0 : [1, 2, 3, 4, 3, 2, 1][Math.min(6, Math.floor((u - 5.4) / 0.66))]; leaves.forEach(({ g, s }) => { g.position.x = s * (0.33 + 0.27 * open); g.scale.x = 1 - 0.68 * open; }); on.forEach((l, k) => { l.visible = k === f; off[k].visible = k !== f; }); } };
});

// New, not in the game: a disk pack as large as a table, with the arm that reads it.
def('kb-platters', 'Stack of platters', 'new', 'Four spinning platters on a drum and an arm that swings in and out over them. A disk can only read where its arm is, which is why this whole layer sorts, joins and waits.', ({ M }) => {
  const c = pal(M), P = [at(cylY(1.05, 0.36, c.blueLo, 30, 1.0), -0.2, 0.18, 0), at(cylY(1.02, 0.06, c.blue, 30), -0.2, 0.39, 0)], spin = new THREE.Group(); P.push(at(spin, -0.2, 0, 0)); for (let k = 0; k < 4; k++) { const y = 0.62 + k * 0.27; spin.add(at(cylY(0.92, 0.07, c.steelHi, 34), 0, y, 0)); const tr = ring(0.62, 0.014, c.steelLo); tr.rotation.x = PI / 2; spin.add(at(tr, 0, y + 0.04, 0)); } spin.add(at(cylY(0.22, 1.24, c.brass, 18), 0, 0.98, 0), at(cylY(0.13, 0.12, c.steelLo, 6), 0, 1.64, 0)); { const m = box(0.34, 0.86, 1.466, 1.476, -0.09, 0.09, c.red); spin.add(m); const n = box(-0.8, -0.4, 1.466, 1.476, -0.06, 0.06, c.cyan); spin.add(n); }
  P.push(box(0.88, 1.36, 0, 0.36, -0.95, -0.45, c.blueLo), at(cylY(0.17, 1.5, c.steel, 18), 1.12, 0.86, -0.7)); const arm = new THREE.Group(); for (let k = 0; k < 4; k++) { const y = 0.7 + k * 0.27 + 0.05; const b = group(flat([[-1.0, -0.05], [0, -0.13], [0, 0.13], [-1.0, 0.05]], 0, 0.05, c.yellow)); b.rotation.x = -PI / 2; arm.add(at(b, 0, y, 0)); arm.add(at(box(-1.08, -0.94, -0.05, 0.03, -0.06, 0.06, c.red), 0, y, 0)); } arm.add(at(cylY(0.21, 0.14, c.brass, 18), 0, 1.68, 0)); P.push(at(arm, 1.12, 0, -0.7));
  return { obj: group(P), tick: (t) => { spin.rotation.y = -t * 1.6; const u = mod(t, 8), a = 0.2 * smooth(0.5, 0.8, u) + 0.22 * smooth(2.2, 2.6, u) - 0.32 * smooth(4, 4.4, u) + 0.16 * smooth(5.4, 5.6, u) - 0.26 * smooth(7, 7.4, u); arm.rotation.y = -0.15 - a; } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order.
const ALL = ['kb-split', 'kb-tagboard', 'kb-plug', 'kr-elevator', 'kb-wbt', 'kb-platters', 'kb-bio'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'tank', mount: 'floor', at: [-9.35, 0, 12.3], yaw: 14, scale: 1.3, label: 'on the bay floor behind the tank', only: ALL.filter((k) => k !== 'kb-tagboard') },
  { id: 'sign', mount: 'floor', at: [-5.0, 0, 12.3], yaw: -10, scale: 1.3, label: 'on the bay floor, right of the sign', only: ALL.filter((k) => k !== 'kr-elevator') },
  { id: 'staging', mount: 'floor', at: [-1.2, 3.0, 6.0], yaw: -24, scale: 0.55, label: 'on the staging before the hopper', only: ALL },
  // seen alone only: nearer, on the bay floor
  { id: 'near', mount: 'floor', at: [-5.6, 0, 9.4], yaw: 0, scale: 1.45, label: 'on the bay floor', mix: false, prefer: ALL },
];
}

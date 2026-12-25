// System call entry's props as three.js objects on the bank of the mine shaft (kernel-entry/z3t). The game's own prop types (src/layers/kernel-entry.ts, their Field Manual entries), each the same thing as its 2D
// drawing, built as large as pit-bank furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// Old brass, pale stone and cast iron out of the scene's own ramps, one cold blue or lit part each: what goes across the border.
// The shot: eye 1.7 m at x 0, z -2.8; screen x = 215 + 185 x / (z + 2.8), y = 92 + 185 (1.7 - y) / (z + 2.8). The mouth of the shaft: x -1.7 to 1.7, z 4.7 to 7.3, its kerb 0.3 wider, the steel apron from z 3.6 (0.03 high);
// the headframe's legs at x +-3.4, z 3.6 and 8.4; the signaller's cabin x -8.7 to -5.3, z 4.8 to 9.4. The cage stands on the picture at x 183 to 247. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'kernel-entry/z3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const ring = (r, q, m, arc = 2 * PI) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 8, 22, arc), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ brass: M('brasz', { colour: '#b08a30', fill: 0.28 }), brassHi: M('brasz', { colour: '#e0bc58', fill: 0.34 }), brassLo: M('brasz', { colour: '#79581c', fill: 0.28 }), stone: M('stone', { colour: '#8a8076', fill: 0.28 }), stoneHi: M('stone', { colour: '#b8ae9e', fill: 0.31 }), stoneLo: M('stone', { colour: '#5e564e', fill: 0.28 }),
  iron: M('iron', { colour: '#5a463a', fill: 0.34 }), ironHi: M('steel', { colour: '#7e6a5a', fill: 0.34 }), steel: M('steel', { colour: '#a8927e', fill: 0.34 }), dark: M('rock', { colour: '#1c1410', fill: 0.42 }), wood: M('timber', { colour: '#79421e', fill: 0.31 }), woodHi: M('timber', { colour: '#a36328', fill: 0.31 }),
  blue: M('glass', { colour: '#4a7088', fill: 0.42 }), blueHi: M('glass', { colour: '#8cb8cc', fill: 0.48 }), cold: M('trace', { colour: '#a8dcec', emissive: '#6aa8c0' }), lit: M('lamp', { colour: '#efdf91', emissive: '#c68b39' }), red: M('lampR', { colour: '#bd6251', fill: 0.42 }), green: M('lampG', { colour: '#6e9e63', fill: 0.39 }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'kernel-entry', name, game, mount: 'floor', how, build });

// Seccomp: the 2D drawing's brass coin sorter on four short feet, a hopper on top, three stepped sieve plates behind a cutout in its front. A coin runs down the steps; now and then a square one is let out at the side.
def('ke-seccomp', 'Brass coin sorter', 'Syscall Sieve', 'A brass coin sorter with three sieves behind its open front. A program can hand the system a short list of the calls it may make; whatever is not on the list drops out here.', ({ M }) => {
  const c = pal(M), P = [], W = 0.72, y0 = 0.16, y1 = 1.32; for (const x of [-0.58, 0.58]) for (const z of [-0.28, 0.28]) P.push(box(x - 0.09, x + 0.09, 0, y0, z - 0.09, z + 0.09, c.iron));
  P.push(box(-W, W, y0, y0 + 0.14, -0.4, 0.4, c.brass), box(-W, W, y1 - 0.12, y1, -0.4, 0.4, c.brassHi), box(-W, -W + 0.16, y0 + 0.14, y1 - 0.12, -0.4, 0.4, c.brass), box(W - 0.16, W, y0 + 0.14, y1 - 0.12, -0.4, 0.4, c.brass), box(-W + 0.16, W - 0.16, y0 + 0.14, y1 - 0.12, 0.1, 0.4, c.dark));
  // the hopper: a funnel with a lip, wide at the top
  const F = lathe([[0.16, 1.32], [0.18, 1.4], [0.6, 1.72], [0.66, 1.72], [0.66, 1.82], [0.58, 1.82], [0.14, 1.44], [0.12, 1.32]], c.brassHi, 4); F.geometry.rotateY(PI / 4); F.scale.set(1.25, 1, 0.8); P.push(F);
  for (const [x, y, z] of [[-0.3, 1.74, 0], [0.1, 1.78, -0.12], [0.34, 1.74, 0.1], [-0.05, 1.72, 0.14]]) { const q = cylY(0.15, 0.05, c.lit, 14); q.rotation.z = x; P.push(at(q, x, y, z)); }
  const step = [[-0.5, 0.14, 1.0], [-0.14, 0.5, 0.76], [-0.5, 0.14, 0.52]].map(([a, b, y], i) => { P.push(box(a - (i % 2 ? 0 : 0.06), b + (i % 2 ? 0.06 : 0), y - 0.05, y, -0.36, 0.1, c.steel)); for (let k = 0; k < 3; k++) P.push(box(a + 0.08 + k * 0.19, a + 0.16 + k * 0.19, y - 0.055, y + 0.005, -0.37, -0.1, c.dark)); return y; });
  const tray = group(box(-0.3, 0.3, 0.02, 0.06, -0.7, -0.4, c.ironHi), box(-0.3, 0.3, 0.06, 0.14, -0.72, -0.68, c.ironHi), box(-0.3, -0.26, 0.06, 0.14, -0.7, -0.4, c.ironHi), box(0.26, 0.3, 0.06, 0.14, -0.7, -0.4, c.ironHi)); P.push(tray);
  const coin = cylZ(0.11, 0.05, c.lit, 16); P.push(coin); const way = [[0, 0, 1.22], [0.6, -0.36, step[0] + 0.11], [1.4, 0.24, step[0] + 0.11], [1.7, 0.32, step[1] + 0.11], [2.5, -0.26, step[1] + 0.11], [2.8, -0.34, step[2] + 0.11], [3.6, 0.3, step[2] + 0.11], [3.9, 0.36, 0.41]];
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), i = way.findIndex((w) => w[0] > u), k = i < 1 ? way.length - 1 : i, a = way[k - 1], b = way[k], f = Math.min(1, (u - a[0]) / (b[0] - a[0])); coin.position.copy(V(a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f * f, -0.22)); coin.visible = u < 4.4; } };
});

// Uaccess: the 2D drawing's stone customs counter on a plinth, a lit tray let into its middle, an inspection lamp on the left. A parcel goes through the tray.
def('ke-uaccess', 'Customs counter with a lit tray', 'Uaccess Inspection Desk', 'A stone customs counter with a lit tray through its middle and a lamp to look closely by. The system never reaches into a program: what it needs is handed across here, and checked.', ({ M }) => {
  const c = pal(M), P = [box(-1.2, 1.2, 0, 0.16, -0.46, 0.46, c.stoneLo), box(-1.08, 1.08, 0.86, 1.02, -0.44, 0.44, c.stoneHi), box(-1.05, -0.45, 0.16, 0.86, -0.36, 0.36, c.stone), box(0.45, 1.05, 0.16, 0.86, -0.36, 0.36, c.stone), box(-0.45, 0.45, 0.16, 0.3, -0.36, 0.36, c.stone), box(-0.45, 0.45, 0.3, 0.86, 0.2, 0.36, c.dark)];
  P.push(box(-1.12, 1.12, 0.98, 1.04, -0.47, -0.4, c.brassHi), box(-0.5, 0.5, 0.3, 0.36, -0.42, 0.2, c.brass), box(-0.42, 0.42, 0.36, 0.4, -0.38, 0.18, c.lit), box(-0.52, -0.45, 0.3, 0.86, -0.42, -0.34, c.brass), box(0.45, 0.52, 0.3, 0.86, -0.42, -0.34, c.brass)); for (const s of [-1, 1]) P.push(box(s * 0.75 - 0.2, s * 0.75 + 0.2, 0.3, 0.74, -0.39, -0.35, c.stoneLo));
  P.push(at(cylY(0.13, 0.05, c.iron, 14), -0.82, 1.045, 0.05), rod([-0.82, 1.04, 0.05], [-0.86, 1.62, 0.05], 0.035, c.iron), rod([-0.86, 1.62, 0.05], [-0.5, 1.8, -0.1], 0.035, c.iron), at(cylY(0.2, 0.18, c.brass, 14, 0.07), -0.5, 1.72, -0.1), at(cylY(0.13, 0.04, c.lit, 12), -0.5, 1.625, -0.1)); // the lamp
  P.push(box(0.5, 0.86, 1.02, 1.07, -0.2, 0.16, c.wood), at(cylY(0.05, 0.16, c.woodHi, 10), 0.68, 1.15, -0.02), at(ball(0.075, c.woodHi), 0.68, 1.25, -0.02)); // the stamp on its pad
  const parcel = group(box(-0.15, 0.15, 0, 0.24, -0.13, 0.13, c.blue), box(-0.155, 0.155, 0, 0.245, -0.03, 0.03, c.blueHi), box(-0.03, 0.03, 0, 0.245, -0.135, 0.135, c.blueHi)); P.push(parcel);
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), z = 0.34 - 0.52 * smooth(0.3, 2.0, u) + 0.52 * smooth(4.4, 5.9, u); at(parcel, 0, 0.4, Math.min(z, 0.05)); } };
});

// Ptrace: the 2D drawing's brass periscope on a heavy tripod, a mirror hood at the top, a hooded eyepiece at the bottom. The head turns slowly.
def('ke-ptrace', 'Brass periscope on a tripod', 'Ptrace Periscope', 'A brass periscope on a tripod, its hood turning slowly. One program can watch another through it, and see every call it makes to the system: this is how debuggers look in.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.13, 1.25, c.brass, 16), 0, 1.13, 0), at(cylY(0.165, 0.08, c.brassHi, 16), 0, 0.72, 0), at(cylY(0.165, 0.08, c.brassHi, 16), 0, 1.4, 0), at(cylY(0.2, 0.16, c.iron, 16), 0, 0.52, 0)];
  for (const [x, z] of [[-0.66, -0.3], [0.66, -0.3], [0, 0.66]]) P.push(rod([x * 0.2, 0.56, z * 0.2], [x, 0.05, z], 0.055, c.ironHi, 8), at(cylY(0.1, 0.05, c.iron, 12), x, 0.025, z));
  P.push(rod([0, 0.86, 0], [0.36, 0.86, -0.18], 0.075, c.brass, 12), rod([0.34, 0.86, -0.17], [0.5, 0.86, -0.25], 0.12, c.dark, 14), rod([-0.13, 0.98, 0], [-0.42, 0.94, -0.06], 0.035, c.ironHi), at(ball(0.065, c.red), -0.42, 0.94, -0.06)); // the eyepiece, a handle
  const head = group(box(-0.32, 0.32, 0, 0.42, -0.24, 0.24, c.brass), box(-0.36, 0.36, 0.4, 0.48, -0.3, 0.28, c.brassHi), box(-0.36, 0.36, -0.04, 0.04, -0.28, 0.28, c.brassHi), box(-0.24, 0.24, 0.08, 0.36, -0.26, -0.24, c.dark), box(-0.2, 0.2, 0.11, 0.33, -0.275, -0.26, c.blue), flat([[-0.16, 0.13], [-0.04, 0.13], [0.12, 0.31], [0.0, 0.31]], -0.285, -0.275, c.cold)); P.push(at(head, 0, 1.74, 0));
  return { obj: group(P), tick: (t) => { head.rotation.y = 0.5 * Math.sin(t * 0.6); } };
});

// Credentials: the 2D drawing's heavy brass ring with three keys, each cut differently, on its peg; here the peg is the arm of a post.
def('ke-cred', 'Ring of three keys on a post', 'Capability Keyring', 'Three keys on a heavy brass ring, each cut for a different lock. The system never asks a program its name twice: it looks at the keys it carries, and each one allows one thing.', ({ M }) => {
  const c = pal(M), P = [box(-0.5, 0.5, 0, 0.1, -0.36, 0.36, c.iron), box(-0.42, -0.26, 0.1, 1.95, -0.08, 0.08, c.wood), box(-0.42, 0.44, 1.8, 1.95, -0.07, 0.07, c.wood), rod([-0.3, 1.42, 0], [0.02, 1.82, 0], 0.045, c.woodHi), rod([0.2, 1.86, -0.05], [0.2, 1.8, -0.26], 0.035, c.ironHi), rod([0.2, 1.8, -0.24], [0.2, 1.9, -0.28], 0.035, c.ironHi)];
  const hoop = group(at(ring(0.34, 0.05, c.brassHi), 0, -0.34, 0)), key = (m, bow, len, cuts) => { const g = group(at(ring(bow, 0.042, m), 0, -bow, 0), box(-0.045, 0.045, -bow * 2 - len, -bow * 2 + 0.03, -0.035, 0.035, m)); for (const [y, w] of cuts) g.add(box(0.03, 0.03 + w, -bow * 2 - y - 0.07, -bow * 2 - y, -0.035, 0.035, m)); return g; };
  const K3 = [[key(c.steel, 0.12, 0.56, [[0.32, 0.12], [0.46, 0.18]]), -0.62, -0.38], [key(c.blueHi, 0.13, 0.62, [[0.26, 0.17], [0.4, 0.1], [0.53, 0.17]]), 0, 0], [key(c.red, 0.12, 0.52, [[0.4, 0.2]]), 0.62, 0.38]].map(([g, a, tilt]) => { hoop.add(at(g, Math.sin(a) * 0.34, -0.34 - Math.cos(a) * 0.34, -0.07 - 0.03 * a)); g.userData.t = tilt * 0.8; return g; });
  P.push(at(hoop, 0.2, 1.86, -0.17));
  return { obj: group(P), tick: (t) => { hoop.rotation.z = 0.07 * Math.sin(t * 1.5); K3.forEach((g, i) => { g.rotation.z = g.userData.t + 0.08 * Math.sin(t * 1.5 - 0.7 - i * 0.4); }); } };
});

// The vDSO: the 2D drawing's curved brass pneumatic tube on two brackets with a glass chamber in the middle. A capsule shoots through; it shows in the glass.
def('ke-vdso', 'Pneumatic tube with a glass chamber', 'vDSO Pneumatic Tube', 'A brass message tube that bends over the border, with a glass chamber at its top. A few questions, like what time it is, need no trip down the shaft: the answer is sent straight across.', ({ M }) => {
  const c = pal(M), P = [box(-1.1, 1.1, 0, 0.12, -0.3, 0.3, c.wood)], R0 = 0.42, H = 1.15, X = 0.86, bend = (s) => { const g = ring(R0, 0.13, c.brassHi, PI / 2); if (s < 0) g.rotation.z = PI / 2; return at(g, s * (X - R0), H, 0); };
  for (const s of [-1, 1]) P.push(at(cylY(0.13, H - 0.12, c.brassHi, 16), s * X, 0.12 + (H - 0.12) / 2, 0), bend(s), at(cylY(0.2, 0.12, c.iron, 16), s * X, 0.18, 0), at(cylY(0.17, 0.09, c.brass, 16), s * X, H - 0.1, 0), at(cylX(0.2, 0.09, c.brass, 18), s * 0.38, H + R0, 0), box(s * 0.62 - 0.05, s * 0.62 + 0.05, 0.12, H + R0 - 0.3, 0.02, 0.12, c.ironHi), box(Math.min(s * 0.62, s * X), Math.max(s * 0.62, s * X), 0.62, 0.72, 0.0, 0.13, c.ironHi)); // upright, bend, collars, bracket
  const back = cylX(0.18, 0.76, c.blue, 20); P.push(at(back, 0, H + R0, 0.0)); for (const y of [-0.17, 0.17]) P.push(box(-0.36, 0.36, H + R0 + y - 0.02, H + R0 + y + 0.02, -0.12, -0.06, c.brassHi)); // the glass, its two rails
  const cap = group(cylX(0.11, 0.24, c.lit, 14), at(cylX(0.125, 0.05, c.red, 14), -0.11, 0, 0), at(cylX(0.125, 0.05, c.red, 14), 0.11, 0, 0)); P.push(cap);
  return { obj: group(P), tick: (t) => { const u = mod(t, 3.4), n = Math.floor(t / 3.4) % 2 ? -1 : 1, x = -0.5 + smooth(0.3, 0.6, u) * 0.5 + smooth(2.2, 2.5, u) * 0.5; at(cap, n * x, H + R0, -0.12); cap.visible = Math.abs(x) < 0.27; } };
});

// Ioctl: the 2D drawing's cast iron manifold bolted to the floor, three brass handwheels in a row. They turn one after another.
def('ke-ioctl', 'Pipe with three handwheels', 'Ioctl Valve Manifold', 'A cast iron pipe with three brass handwheels in a row. When no ordinary call fits a device, there is one call for all the rest, with a number that says which wheel to turn.', ({ M }) => {
  const c = pal(M), P = [box(-1.1, 1.1, 0, 0.08, -0.34, 0.34, c.stoneLo), at(cylX(0.24, 1.9, c.ironHi, 20), 0, 0.42, 0)], wheels = [];
  for (const x of [-1.02, 1.02]) P.push(at(cylX(0.34, 0.12, c.steel, 20), x, 0.42, 0)); for (const x of [-0.36, 0.36]) P.push(box(x - 0.09, x + 0.09, 0.08, 0.3, -0.24, 0.24, c.iron), at(cylX(0.28, 0.1, c.iron, 20), x, 0.42, 0));
  [-0.68, 0, 0.68].forEach((x, i) => { P.push(at(cylY(0.13, 0.3, c.iron, 14, 0.1), x, 0.76, 0), at(cylY(0.05, 0.34, c.steel, 10), x, 1.0, 0), at(cylZ(0.055, 0.26, c.steel, 10), x, 1.16, -0.1)); const g = group(ring(0.28, 0.05, c.brassHi), at(cylZ(0.085, 0.12, [c.red, c.blueHi, c.green][i], 14), 0, 0, -0.02)); for (let k = 0; k < 3; k++) { const s = box(-0.27, 0.27, -0.03, 0.03, -0.03, 0.03, c.brass); s.rotation.z = k * PI / 3; g.add(s); } P.push(at(g, x, 1.16, -0.22)); wheels.push(g); });
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 6), u = t - n * 6; wheels.forEach((g, i) => { g.rotation.z = -(n + smooth(i * 2 + 0.3, i * 2 + 1.7, u)) * PI * 2 / 3; }); } };
});

// The gatehouse: the 2D drawing's two crenellated towers, the lintel between them, the iron portcullis with a brass padlock on its bar. The gate goes up a hand's breadth, and down again.
def('ke-gatehouse', 'Small stone gatehouse', 'Syscall Gatehouse', 'A stone gatehouse, waist high, its iron gate locked with a brass padlock. There is one way from a program into the system, and it is this one: ask at the gate, and wait for it to go up.', ({ M }) => {
  const c = pal(M), P = [box(-1.25, 1.25, 0, 0.1, -0.46, 0.46, c.stoneLo), box(-0.62, 0.62, 0.1, 1.3, 0.12, 0.3, c.dark), box(-0.62, 0.62, 1.22, 1.6, -0.26, 0.34, c.stone), box(-0.66, 0.66, 1.54, 1.64, -0.32, 0.36, c.stoneHi)];
  for (const s of [-1, 1]) { const x0 = s < 0 ? -1.15 : 0.6, x1 = x0 + 0.55, m = (x0 + x1) / 2; P.push(box(x0, x1, 0.1, 1.72, -0.38, 0.38, c.stone), box(x0 - 0.05, x1 + 0.05, 1.68, 1.8, -0.43, 0.43, c.stoneHi)); for (const x of [x0 + 0.03, m, x1 - 0.03]) for (const z of [-0.32, 0.32]) P.push(box(x - 0.09, x + 0.09, 1.8, 1.98, z - 0.1, z + 0.1, c.stoneHi)); 
    for (let k = 0; k < 4; k++) P.push(box(x0 - 0.01, x1 + 0.01, 0.42 + k * 0.34, 0.445 + k * 0.34, -0.39, 0.39, c.stoneLo)); }
  P.push(box(-0.96, -0.8, 0.86, 1.3, -0.4, -0.38, c.blue), flat([[-0.96, 0.86], [-0.88, 0.76], [-0.8, 0.86]], -0.4, -0.38, c.blue), box(-1.0, -0.76, 1.3, 1.34, -0.43, -0.38, c.brass), box(0.72, 1.04, 0.9, 1.12, -0.41, -0.38, c.brass), box(0.76, 1.0, 0.95, 1.07, -0.42, -0.41, c.dark)); // a banner on one tower, a plate on the other: nothing that looks like eyes
  const gate = group(box(-0.6, 0.6, 0.66, 0.76, -0.05, 0.05, c.steel), box(-0.6, 0.6, 0.28, 0.34, -0.04, 0.04, c.steel)); for (let k = 0; k < 6; k++) { const x = -0.5 + k * 0.2; gate.add(box(x - 0.035, x + 0.035, 0.06, 1.2, -0.035, 0.035, c.steel), at(cylY(0.0, 0.08, c.steel, 6, 0.045), x, 0.02, 0)); }
  gate.add(box(-0.15, 0.15, 0.42, 0.68, -0.16, -0.05, c.brassHi), at(ring(0.095, 0.03, c.steel, PI), 0, 0.68, -0.1), box(-0.03, 0.03, 0.48, 0.58, -0.17, -0.16, c.dark)); P.push(at(gate, 0, 0.14, -0.06));
  return { obj: group(P), tick: (t) => { const u = mod(t, 8); gate.position.y = 0.14 + 0.2 * smooth(2, 3.4, u) * (1 - smooth(5.6, 6.1, u)); } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order.
const SLIM = ['ke-seccomp', 'ke-ptrace', 'ke-cred'], BROAD = ['ke-vdso', 'ke-ioctl', 'ke-uaccess', 'ke-gatehouse'], ALL = [...SLIM, ...BROAD]; // never two broad ones side by side
(P3.PROP_SEATS ??= {})[VID] = [ // the barrier's leaves swing forward to z 2.45 at x +-2, so on the right a prop stands before them
  { id: 'leg', mount: 'floor', at: [-4.62, 0, 4.0], yaw: 8, scale: 0.76, label: 'by the headframe\'s left leg', only: BROAD },
  { id: 'cabin', mount: 'floor', at: [-6.82, 0, 4.0], yaw: 14, scale: 0.76, label: 'before the signaller\'s cabin', only: SLIM },
  { id: 'right', mount: 'floor', at: [1.56, 0, 1.96], yaw: -10, scale: 0.55, label: 'on the planks right of the cage, before the barrier', only: SLIM },
  // seen alone only: nearer, on the planks
  { id: 'near', mount: 'floor', at: [-3.75, 0, 2.2], yaw: 10, scale: 0.9, label: 'on the planks, left of the middle', mix: false, prefer: ALL },
];
}

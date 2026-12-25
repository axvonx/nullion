// JIT's props as three.js objects in the foundry (jit/y3t, the hall with the pour on the left and the great door at its end). The game's own prop types (src/layers/jit.ts, their Field Manual entries), each the same
// thing as its 2D drawing, built as large as foundry gear (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner,
// 2026-12-24). Indigo castings with orange heat in them, as in the 2D layer: the heat is what moves. The scene hands over all its colours, so nothing is added here.
// The shot: eye 1.7 m at x 1.2, z -3.3, straight ahead; a place x, z on the floor is screen x = 150 + 105 (x - 1.2) / (z + 3.3), y = 84 + 178.5 / (z + 3.3). The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'jit/y3t', PI = Math.PI;

const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m);
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const rope = (pts, r, m, seg = 24) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), seg, r, 6), m);
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ cast: M('plate', { colour: '#7474b8', fill: 0.3 }), castHi: M('plate', { colour: '#b0b0ec', fill: 0.3 }), castLo: M('plate', { colour: '#3c3c70', fill: 0.24 }), iron: M('iron', { colour: '#b0b0cc', fill: 0.26 }), ironLo: M('iron', { colour: '#44445c', fill: 0.14 }),
  brass: M('bronze', { colour: '#b07c34', fill: 0.14 }), brassHi: M('bronze', { colour: '#e0b058', fill: 0.16 }), orange: M('critter', { colour: '#cc5020', fill: 0.2 }), yellow: M('critter', { colour: '#e8b030', fill: 0.2 }), black: M('coal', { colour: '#1c1824', fill: 0.1 }), leather: M('timber', { colour: '#dc9068', fill: 0.34 }), leatherLo: M('timber', { colour: '#844c40', fill: 0.24 }),
  hot: M('melt', { colour: '#ff9820', emissive: '#ff9820' }), hotHi: M('melt', { colour: '#ffdc70', emissive: '#ffdc70' }), warm: M('critter', { colour: '#993300', emissive: '#7c2800' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'jit', name, game, mount: 'floor', how, build: (kit) => { const o = build(kit); o.tick?.(0); return o; } }); // posed before it is measured
const heat = (m) => { m.userData.noShadow = true; return m; };

// Giving up on a guess: the 2D drawing's pedestal, its hood striped black and orange, a yellow lever that is pulled down, and the entry's lit yellow cross.
def('jit-deopt', 'Emergency lever', 'Uncommon Trap', 'A lever under a striped hood. Fast code is built on a guess; when the guess turns out wrong, this is pulled, the fast code is dropped and the slow, careful way takes over.', ({ M }) => {
  const c = pal(M), P = [box(-0.72, 0.72, 0, 0.2, -0.5, 0.5, c.castLo), box(-0.58, 0.58, 0.2, 1.72, -0.24, 0.4, c.cast), box(-0.62, 0.62, 0.2, 0.32, -0.3, 0.42, c.castHi)], y0 = 1.72, y1 = 2.12;
  P.push(box(-0.84, 0.84, y0, y1, -0.52, 0.46, c.orange), box(-0.88, 0.88, y1, y1 + 0.08, -0.56, 0.5, c.brassHi)); for (let k = 0; k < 4; k++) { const x = -0.78 + k * 0.42; P.push(flat([[x, y0], [x + 0.2, y0], [x + 0.34, y1], [x + 0.14, y1]], -0.55, -0.52, c.black)); }
  P.push(box(-0.4, 0.4, 0.42, 1.6, -0.27, -0.22, c.black)); const X = group(rod([-0.2, -0.2, 0], [0.2, 0.2, 0], 0.055, M('critter', { colour: '#ffcc33', emissive: '#ffb020' }), 6), rod([-0.2, 0.2, 0], [0.2, -0.2, 0], 0.055, M('critter', { colour: '#ffcc33', emissive: '#ffb020' }), 6)); at(X, 0, 0.74, -0.31); X.traverse(heat); P.push(X);
  P.push(at(cylX(0.13, 1.44, c.iron, 14), 0, 1.3, -0.02)); const lev = group(rod([0.86, 0, 0], [0.86, 0.82, 0], 0.055, c.iron, 8), at(cylX(0.1, 0.36, c.yellow, 12), 0.86, 0.86, 0), at(cylX(0.17, 0.16, c.brass, 14), 0.8, 0, 0)); at(lev, 0, 1.3, -0.02); P.push(lev);
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), d = smooth(3, 3.25, u) * (1 - smooth(5.6, 6.6, u)); lev.rotation.x = 0.35 - 2.1 * d; X.visible = d < 0.5 || mod(t, 0.5) < 0.28; X.scale.setScalar(d > 0.5 ? 1.3 : 1); } };
});

// The inline cache: the 2D drawing's plaque, brass hook and one gold key; here the plaque is a board on a post, and the key as long as an arm.
def('jit-inline-cache', 'Key on a hook', 'Hot Key Hook', 'One hook, one key. The last door this code went to is nearly always the next one as well, so its key hangs right here instead of in the office.', ({ M }) => {
  const c = pal(M), P = [box(-0.6, 0.6, 0, 0.16, -0.42, 0.42, c.castLo), box(-0.1, 0.1, 0.16, 2.2, 0.06, 0.24, c.ironLo), box(-0.72, 0.72, 0.86, 2.36, -0.04, 0.08, c.castHi), box(-0.63, 0.63, 0.95, 2.27, -0.08, -0.04, c.castLo)]; for (const x of [-0.6, 0.6]) for (const y of [0.98, 2.24]) P.push(at(cylZ(0.05, 0.05, c.brassHi, 8), x, y, -0.07));
  P.push(at(cylZ(0.13, 0.06, c.brass, 14), 0, 2.08, -0.1), rod([0, 2.08, -0.1], [0, 2.05, -0.3], 0.045, c.brassHi, 8), rod([0, 2.05, -0.3], [0, 2.16, -0.34], 0.045, c.brassHi, 8));
  const g = M('bronze', { colour: '#f0c050', emissive: '#7c4808' }), ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.065, 8, 22), g), key = group(at(ring, 0, -0.2, 0), box(-0.055, 0.055, -1.12, -0.4, -0.045, 0.045, g), at(cylY(0.1, 0.07, g, 12), 0, -0.47, 0), box(0.05, 0.33, -1.1, -0.98, -0.045, 0.045, g), box(0.05, 0.25, -0.9, -0.79, -0.045, 0.045, g)); at(key, 0, 2.1, -0.22); P.push(key);
  return { obj: group(P), tick: (t) => { key.rotation.z = 0.13 * Math.sin(t * 2.1) * (0.6 + 0.4 * Math.sin(t * 0.37)); } };
});

// Many targets from one call: the 2D drawing's round brass switchboard on an indigo pedestal, eight studs, an orange wiper that goes from stud to stud.
def('jit-megamorphic', 'Dial with eight studs', 'Many-Way Dial', 'A brass dial with eight ways out. One hook will do while a call always goes to the same place; when it goes anywhere at all, the machine has to look it up on this, and that is slow.', ({ M }) => {
  const c = pal(M), Y = 1.52, P = [box(-0.7, 0.7, 0, 0.18, -0.46, 0.46, c.castLo), box(-0.46, 0.46, 0.18, 0.76, -0.3, 0.32, c.cast), box(-0.52, 0.52, 0.6, 0.72, -0.34, 0.36, c.castHi), at(cylZ(0.92, 0.2, c.brass, 32), 0, Y, 0), at(cylZ(0.8, 0.06, c.castLo, 32), 0, Y, -0.12)], rim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 8, 36), c.brassHi); P.push(at(rim, 0, Y, -0.1));
  const lamps = Array.from({ length: 8 }, (_, k) => { const a = k * PI / 4, x = Math.sin(a) * 0.62, y = Y + Math.cos(a) * 0.62; P.push(at(cylZ(0.1, 0.1, c.brassHi, 12), x, y, -0.18)); const h = heat(at(cylZ(0.135, 0.08, c.hotHi, 14), x, y, -0.21)); P.push(h); return h; });
  const w = group(box(-0.055, 0.055, -0.16, 0.54, -0.04, 0.04, c.orange), at(cylZ(0.14, 0.14, c.yellow, 16), 0, 0, 0)); at(w, 0, Y, -0.26); P.push(w); const ORD = [0, 3, 1, 6, 4, 7, 2, 5];
  return { obj: group(P), tick: (t) => { const u = t / 1.1, n = Math.floor(u), a = ORD[mod(n, 8)], b = ORD[mod(n + 1, 8)], k = smooth(0.6, 0.9, u - n); let d = mod(b - a + 4, 8) - 4; w.rotation.z = (a + d * k) * PI / 4; const on = k < 0.1 ? a : k > 0.95 ? b : -1; lamps.forEach((m, i) => { m.visible = i === on; }); } }; // seen from the front (from -z) a turn about +z in the scene goes clockwise
});

// Changing over in mid-run: the 2D drawing's switch stand, its weighted lever and rails that run together. A mould car with hot metal in it comes along the slow rail, the lever falls, and it goes on along the fast one.
def('jit-osr-switch', 'Rail switch', 'Mid-Run Switch', 'A weighted lever by a track. The car is already rolling when the lever drops, and it changes to the faster rail without stopping: a loop can be swapped for quicker code in the middle of a lap.', ({ M }) => {
  const c = pal(M), P = [box(-1.5, 1.5, 0, 0.08, -0.8, 0.5, c.castLo)], rail = (a, b) => P.push(rod([a[0], 0.15, a[1]], [b[0], 0.15, b[1]], 0.05, c.iron, 6)); for (const x of [-1.3, -0.9, -0.5, -0.1, 0.3, 0.7, 1.1]) P.push(box(x - 0.07, x + 0.07, 0.08, 0.12, -0.74, 0.12, c.leatherLo));
  for (const z of [-0.12, 0.08]) rail([-1.45, z], [-0.3, z]); for (const z of [-0.12, 0.08]) { rail([-0.3, z], [0.4, z - 0.42]); rail([0.4, z - 0.42], [1.45, z - 0.42]); rail([-0.3, z], [1.45, z]); }
  P.push(box(-0.24, 0.24, 0.08, 0.5, 0.2, 0.48, c.cast), box(-0.1, 0.1, 0.5, 1.4, 0.26, 0.42, c.cast), at(cylZ(0.16, 0.3, c.brass, 16), 0, 1.4, 0.32)); const lev = group(rod([0, 0, 0], [0.95, 0, 0], 0.06, c.iron, 8), at(cylZ(0.25, 0.18, c.orange, 20), 1.0, 0, 0), at(cylZ(0.11, 0.2, c.yellow, 14), 1.0, 0, 0), rod([0, 0, 0], [-0.34, 0, 0], 0.045, c.iron, 8)); at(lev, 0, 1.4, 0.14); P.push(lev);
  const car = group(flat([[-0.26, 0.14], [0.26, 0.14], [0.34, 0.42], [-0.34, 0.42]], -0.14, 0.14, c.ironLo), heat(box(-0.29, 0.29, 0.4, 0.46, -0.1, 0.1, c.hotHi)), ...[-0.16, 0.16].flatMap((x) => [-0.15, 0.15].map((z) => at(cylZ(0.09, 0.05, c.iron, 12), x, 0.1, z)))); P.push(car);
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), k = smooth(1.0, 1.4, u) * (1 - smooth(6.6, 7.4, u)); lev.rotation.z = 0.75 - 1.15 * k; const x = -1.1 + 2.2 * Math.min(1, u < 2 ? u * 0.17 : 0.34 + (u - 2) * 0.33), // slow, then twice as fast
     q = smooth(-0.3, 0.4, x), size = smooth(0, 0.4, u) * (1 - smooth(5.6, 6, u)); car.position.copy(V(x, 0.14, -0.02 - 0.42 * q)); car.visible = size > 0.03; car.scale.setScalar(Math.max(size, 0.03)); } };
});

// Recording a trace: the 2D drawing's spindle on its base, the paper reel, the brass guide roller low beside it and the glowing loop between them.
def('jit-trace-recorder', 'Reel of glowing tape', 'Spark Reel', 'A reel of tape that glows where it has just been written. The machine writes down every step of one lap of a loop, and then forges that one lap into fast code.', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.18, -0.46, 0.46, c.castLo), box(-0.84, 0.84, 0.18, 0.34, -0.36, 0.36, c.castHi), box(-0.5, -0.26, 0.34, 1.6, 0.14, 0.34, c.cast)], X = -0.38, Y = 1.5, reel = group(at(cylZ(0.56, 0.05, c.brass, 28), 0, 0, 0.13), at(cylZ(0.42, 0.24, c.leather, 24), 0, 0, 0), ...Array.from({ length: 5 }, (_, k) => { const a = k * PI * 2 / 5; return rod([0, 0, -0.15], [Math.cos(a) * 0.56, Math.sin(a) * 0.56, -0.15], 0.05, c.brassHi, 6); }), at(cylZ(0.13, 0.4, c.iron, 14), 0, 0, 0)); const rm = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 8, 30), c.brassHi); reel.add(at(rm, 0, 0, -0.15)); at(reel, X, Y, 0); P.push(reel);
  P.push(box(0.5, 0.62, 0.34, 0.86, 0.1, 0.24, c.cast)); const roll = group(at(cylZ(0.16, 0.36, c.brassHi, 16), 0, 0, 0), box(-0.13, 0.13, -0.025, 0.025, -0.2, -0.17, c.ironLo)); at(roll, 0.56, 0.84, 0); P.push(roll);
  // the loop: off the top of the reel, down round the roller, back to the underside of the reel; short links of hot tape travel along it
  const cur = new THREE.CatmullRomCurve3([[X + 0.1, Y + 0.44], [0.36, Y + 0.3], [0.74, 1.24], [0.78, 0.8], [0.54, 0.62], [0.24, 0.8], [X + 0.2, Y - 0.4]].map(([x, y]) => V(x, y, 0))), N = 22, links = Array.from({ length: N }, (_, k) => { const m = heat(box(-0.065, 0.065, -0.025, 0.025, -0.12, 0.12, [c.hotHi, c.hot, c.hot, c.warm][k % 4])); P.push(m); return m; });
  return { obj: group(P), tick: (t) => { links.forEach((m, k) => { const u = mod(k / N + t * 0.0909, 1), p = cur.getPointAt(u), d = cur.getTangentAt(u); m.position.copy(p); m.rotation.z = Math.atan2(d.y, d.x); }); reel.rotation.z = t * 0.6; roll.rotation.z = -t * 2; } };
});

// Handing out registers: the 2D drawing's anvil on its stepped block, the horn to the left, four glowing notches across its face. They light up in turn, as something is put in each.
def('jit-register-anvil', 'Anvil with four slots', 'Register Anvil', 'An anvil with four hot slots in its face. A processor has only a handful of places to work in, so somebody has to decide what lies on the anvil and what waits on the floor.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0, 0.34, -0.56, 0.56, c.castLo), box(-0.72, 0.72, 0.34, 0.66, -0.42, 0.42, c.cast)]; for (const x of [-0.84, 0.84]) P.push(at(ball(0.07, c.iron), x, 0.36, -0.42));
  P.push(flat([[-0.5, 0.66], [0.5, 0.66], [0.27, 0.86], [0.27, 1.06], [0.52, 1.26], [-0.52, 1.26], [-0.27, 1.06], [-0.27, 0.86]], -0.28, 0.28, c.cast), box(-0.66, 1.14, 1.26, 1.62, -0.36, 0.36, c.cast), box(-0.66, 1.14, 1.62, 1.69, -0.36, 0.36, c.castHi)); const horn = cylX(0.05, 0.72, c.castHi, 16); horn.geometry.dispose(); horn.geometry = new THREE.CylinderGeometry(0.27, 0.05, 0.72, 16); horn.rotation.z = -PI / 2; P.push(at(horn, -1.02, 1.44, 0));
  const slots = [-0.42, 0.02, 0.46, 0.9].map((x) => { P.push(box(x - 0.13, x + 0.13, 1.4, 1.71, -0.38, 0.37, c.black)); const cold = heat(box(x - 0.09, x + 0.09, 1.44, 1.73, -0.4, 0.37, c.warm)), hot = heat(box(x - 0.09, x + 0.09, 1.44, 1.75, -0.41, 0.37, c.hotHi)); P.push(cold, hot); return [cold, hot]; }), ON = ['1000', '1100', '1101', '1111', '0111', '0110', '1110', '1010'];
  return { obj: group(P), tick: (t) => { const s = ON[Math.floor(mod(t / 0.9, 8))]; slots.forEach(([a, b], i) => { b.visible = s[i] === '1'; a.visible = !b.visible; }); } };
});

// Warming up: the 2D drawing's hand bellows, two indigo boards with ribbed leather between and an orange nozzle, on a trestle. It breathes, and the coals before its nozzle brighten.
def('jit-warmup-bellows', 'Bellows', 'Warmup Bellows', 'A leather bellows at a pan of coals. The first runs of a program are slow and cold; the oftener a piece of code runs, the hotter it gets, until it is worth forging.', ({ M }) => {
  const c = pal(M), Y = 1.02, P = []; for (const x of [-0.75, 0.35]) P.push(rod([x - 0.1, 0, -0.42], [x, Y - 0.06, -0.1], 0.06, c.ironLo, 8), rod([x + 0.1, 0, 0.42], [x, Y - 0.06, 0.1], 0.06, c.ironLo, 8)); P.push(box(-1.2, 0.62, Y - 0.06, Y + 0.05, -0.42, 0.42, c.cast), box(-1.5, -1.2, Y - 0.04, Y + 0.03, -0.09, 0.09, c.leather));
  P.push(at(cylX(0.16, 0.2, c.brass, 14), 0.68, Y + 0.08, 0)); const noz = cylX(0.1, 0.44, c.orange, 12); P.push(at(noz, 0.96, Y + 0.08, 0), at(cylX(0.12, 0.08, c.yellow, 12), 1.16, Y + 0.08, 0));
  const top = group(box(-1.78, 0, -0.05, 0.06, -0.42, 0.42, c.castHi), box(-2.12, -1.78, -0.03, 0.04, -0.09, 0.09, c.leather), at(cylY(0.07, 0.08, c.brassHi, 10), -0.3, 0.08, -0.3), at(cylY(0.07, 0.08, c.brassHi, 10), -1.5, 0.08, -0.3)); at(top, 0.6, Y + 0.16, 0); P.push(top);
  const ribs = Array.from({ length: 5 }, (_, k) => { const m = box(-1.66, -0.06, -0.05, 0.05, -(k % 2 ? 0.4 : 0.33), k % 2 ? 0.4 : 0.33, k % 2 ? c.leather : c.leatherLo), g = group(m); at(g, 0.6, Y + 0.1, 0); P.push(g); return g; });
  P.push(rod([1.5, 0, 0], [1.5, 0.72, 0], 0.07, c.ironLo, 8), box(1.26, 1.74, 0, 0.08, -0.24, 0.24, c.castLo), at(cylY(0.2, 0.2, c.castLo, 16, 0.34), 1.5, 0.8, 0)); const coals = [[1.38, -0.12], [1.6, -0.14], [1.5, 0.1], [1.48, -0.02]].map(([x, z], k) => { const a = at(ball(0.13, c.warm), x, 0.94 + (k === 3 ? 0.1 : 0), z), b = heat(at(ball(0.145, k % 2 ? c.hot : c.hotHi), x, 0.94 + (k === 3 ? 0.1 : 0), z)); P.push(a, b); return b; });
  const fl = heat(at(cylY(0.13, 0.42, c.hotHi, 8, 0.01), 1.5, 1.22, 0)); P.push(fl); const all = group(P); all.position.x = -0.05;
  return { obj: group(all), tick: (t) => { const u = mod(t, 3.2), open = smooth(0, 1.9, u) * (1 - smooth(2.1, 2.7, u)), a = 0.1 + 0.36 * open; top.rotation.z = -a; ribs.forEach((g, k) => { g.rotation.z = -a * (k + 0.6) / 5.2; }); const blow = smooth(2.1, 2.4, u) + (u < 0.7 ? 1 - smooth(0, 0.7, u) : 0); coals.forEach((m, k) => { m.visible = blow > 0.2 + k * 0.12; }); fl.scale.setScalar(Math.max(0.05, Math.min(1, blow) * (0.85 + 0.15 * Math.sin(t * 21)))); fl.visible = blow > 0.2; } };
});

// The hot path: the 2D drawing's wide indigo furnace, its orange hopper with the gold rim on top, the black firebox and five bars of flame in it, each at its own height.
def('jit-forge', 'Small furnace', 'Hotspot Hearth', 'A furnace with a hopper on top and five flames in a row. Only the code that runs most goes in here: a tenth of a program takes nearly all of the time.', ({ M }) => {
  const c = pal(M), P = [box(-1.16, 1.16, 0, 0.16, -0.52, 0.52, c.castLo), box(-1.05, 1.05, 0.16, 1.6, -0.1, 0.46, c.cast), box(-1.1, 1.1, 1.5, 1.64, -0.48, 0.48, c.castHi), box(-1.05, 1.05, 0.16, 0.4, -0.44, -0.1, c.cast), box(-0.75, 0.75, 0.4, 1.34, -0.14, -0.1, c.black), box(-1.05, 1.05, 1.34, 1.5, -0.44, -0.1, c.cast)]; for (const s of [-1, 1]) P.push(box(s * 0.9 - 0.15, s * 0.9 + 0.15, 0.4, 1.34, -0.44, -0.1, c.cast)); for (const x of [-0.9, 0.9]) for (const y of [0.3, 1.42]) P.push(at(cylZ(0.05, 0.05, c.iron, 8), x, y, -0.46));
  const hop = cylY(0.36, 0.5, c.orange, 4, 0.62); hop.rotation.y = PI / 4; hop.scale.z = 0.8; P.push(at(hop, 0, 1.89, 0), box(-0.5, 0.5, 2.12, 2.22, -0.41, 0.41, c.brassHi), box(-0.4, 0.4, 2.22, 2.24, -0.32, 0.32, c.black));
  const fl = [-0.56, -0.28, 0, 0.28, 0.56].map((x, k) => { const g = group(heat(box(-0.1, 0.1, 0, 0.8, -0.05, 0.05, k % 2 ? c.hot : c.hotHi)), heat(box(-0.05, 0.05, 0, 0.5, -0.08, -0.05, c.hotHi))); at(g, x, 0.42, -0.26); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const n = Math.floor(t * 7); fl.forEach((g, k) => { const h = mod(Math.sin((n + k * 13) * 12.9898) * 43758.5453, 1); g.scale.y = 0.45 + 0.65 * h; }); } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order.
const ALL = ['jit-forge', 'jit-register-anvil', 'jit-warmup-bellows', 'jit-osr-switch', 'jit-megamorphic', 'jit-trace-recorder', 'jit-deopt', 'jit-inline-cache'], TALL = ['jit-megamorphic', 'jit-trace-recorder', 'jit-deopt', 'jit-inline-cache'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'right', mount: 'floor', at: [3.72, 0, 2.9], yaw: -12, scale: 0.78, label: 'on the sand, before the heap', only: ALL },
  { id: 'left', mount: 'floor', at: [-3.75, 0, 0.95], yaw: 24, scale: 0.56, label: 'at the furnace end of the flasks', only: TALL },
  { id: 'bins', mount: 'floor', at: [5.15, 0, 0.95], yaw: -26, scale: 0.52, label: 'before the sand bins', only: ALL.filter((k) => k !== 'jit-osr-switch' && k !== 'jit-warmup-bellows') },
  { id: 'near', mount: 'floor', at: [3.3, 0, 1.5], yaw: -8, scale: 0.78, label: 'on the sand, right of the middle', mix: false, prefer: ALL },
];
}

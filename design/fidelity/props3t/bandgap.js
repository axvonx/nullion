// Band gap's props as three.js objects on the lit plate (bandgap/y3t, shot 5). The game's own prop types (src/layers/bandgap.ts, their Field Manual entries), each the same thing as its 2D drawing, built as large as
// furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// Four abyss colours and a black void: a prop is told by its outline against the black, dark blue metal with pale edges, and one part that is lit. The phantom wall, which two critters come through, is in bandgap.play.js,
// and so are the raised tiles that everything stands on (the lattice's lights rise and fall through the plate itself).
// The shot: eye 3.2 m at x -26, z 10, turned 0.9 to the right (51.6 degrees); a point d metres ahead is 150 / d px a metre, the horizon at y 88. The cursor's lane is x 128 to 172, the barrier's foot x 130 to 183.
{
const K = T3, { THREE, box, V } = K, VID = 'bandgap/y3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m, w = 18, h = 12) => new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const quiet = (o) => { o.traverse((m) => { m.userData.noShadow = true; }); return o; };
const pal = (M) => ({ iron: M('stone', { colour: '#3c5c94', fill: 0.3 }), ironHi: M('stone', { colour: '#6c9cc8', fill: 0.3 }), ironLo: M('stone', { colour: '#1c2c54', fill: 0.3 }), dark: M('stone', { colour: '#03040a', fill: 0 }),
  edge: M('ghost', { colour: '#8cc8e8', fill: 0.34 }), pale: M('orb', { colour: '#b8dcf0', fill: 0.34 }), glass: M('pool', { colour: '#5c98cc', fill: 0.3, phong: true, shininess: 60, specular: 0x88b8dd }), glow: M('dotB', { colour: '#000000', emissive: '#4ca8d6' }), lit: M('dotC', { colour: '#000000', emissive: '#e6f8ff' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'bandgap', name, game, mount: 'floor', how, build: (kit) => { const o = build(kit); o.tick?.(0); return o; } }); // posed before it is measured

// The wave: the 2D drawing's glass tank on four stubby legs, a hand crank at its left, a stepped wave standing in it. The crank turns, and the wave goes up and down where it stands.
def('bg-wave-tank', 'Wave tank with a crank', 'Wave Tank', 'A glass tank with a crank, and a wave that goes up and down without going anywhere. An electron held in a small space is such a wave, and only the ones that fit are allowed.', ({ M }) => {
  const c = pal(M), X = 1.5, Y0 = 0.62, Y1 = 2.3, Z = 0.42, P = []; for (const x of [-1.2, 1.2]) for (const z of [-0.26, 0.26]) P.push(box(x - 0.13, x + 0.13, 0, Y0, z - 0.1, z + 0.1, c.iron));
  P.push(box(-X - 0.1, X + 0.1, Y0, Y0 + 0.16, -Z - 0.08, Z + 0.08, c.ironHi), box(-X, X, Y0 + 0.16, Y1, Z - 0.05, Z, c.ironLo)); for (const x of [-X, X]) P.push(box(x - 0.06, x + 0.06, Y0 + 0.16, Y1, -Z - 0.03, -Z + 0.09, c.edge), box(x - 0.05, x + 0.05, Y0 + 0.16, Y1, Z - 0.1, Z + 0.02, c.edge)); P.push(box(-X - 0.06, X + 0.06, Y1 - 0.08, Y1 + 0.04, -Z - 0.05, -Z + 0.07, c.pale), box(-X - 0.06, X + 0.06, Y1 - 0.08, Y1 + 0.04, Z - 0.07, Z + 0.05, c.edge)); for (const x of [-X, X]) P.push(box(x - 0.06, x + 0.06, Y1 - 0.08, Y1 + 0.04, -Z + 0.07, Z - 0.07, c.edge));
  const N = 14, W = (2 * X - 0.14) / N, cols = []; for (let i = 0; i < N; i++) { const x = -X + 0.07 + i * W, b = box(x, x + W, 0, 1, -Z + 0.12, Z - 0.12, c.glass), top = quiet(box(x, x + W, 0, 0.13, -Z + 0.1, Z - 0.12, c.lit)); at(b, 0, Y0 + 0.16, 0); P.push(b, top); cols.push([b, top, Math.cos((i + 0.5) / N * PI * 4)]); }
  const crank = group(at(cylX(0.34, 0.1, c.ironHi, 20), 0, 0, 0), at(cylX(0.1, 0.24, c.pale, 12), -0.04, 0, 0), box(-0.2, -0.12, -0.06, 0.5, -0.07, 0.07, c.pale), at(cylX(0.07, 0.34, c.edge, 10), -0.32, 0.44, 0)); at(crank, -X - 0.26, 1.42, 0); P.push(at(cylX(0.08, 0.3, c.iron, 10), -X - 0.12, 1.42, 0), crank);
  return { obj: group(P), tick: (t) => { const s = Math.cos(t * 1.7); crank.rotation.x = -t * 1.7; cols.forEach(([b, top, a]) => { const h = 0.62 + 0.42 * a * s; b.scale.y = h; top.position.y = Y0 + 0.16 + h - 0.06; }); } };
});

// Lifted by light: the 2D drawing's prism on a pedestal with a little shelf above, where a bead sits. A ray comes in on one side and leaves as three; each time it flashes, the bead is up on the shelf.
def('bg-photon-lamp', 'Prism with a ray of light', 'Photon Lamp', 'A glass prism on a pedestal, a ray going in and three coming out, and a bead that each flash throws up to the high shelf. One grain of light with enough energy lifts an electron across the gap.', ({ M }) => {
  const c = pal(M), P = [box(-0.62, 0.62, 0, 0.2, -0.45, 0.45, c.ironLo), box(-0.4, 0.4, 0.2, 0.34, -0.3, 0.3, c.iron), lathe([[0.24, 0.34], [0.2, 0.5], [0.5, 0.66], [0.5, 0.76]], c.ironHi)], Y = 0.76, H = 1.75;
  P.push(flat([[-1, Y], [1, Y], [0, Y + H]], -0.28, 0.28, c.glass)); for (const [a, b] of [[[-1, Y + 0.04], [1, Y + 0.04]], [[-1, Y + 0.04], [0, Y + H]], [[1, Y + 0.04], [0, Y + H]]]) P.push(rod([...a, -0.29], [...b, -0.29], 0.075, c.lit, 6));
  P.push(box(0.4, 1.3, 0.02, 0.18, 0.3, 0.42, c.ironLo), rod([1.2, 0.1, 0.36], [1.2, 2.8, 0.36], 0.06, c.edge, 8), box(0.86, 1.54, 2.76, 2.88, -0.1, 0.44, c.edge), box(0.94, 1.46, 0.6, 0.7, -0.1, 0.44, c.edge));
  const ray = quiet(group(rod([-1.7, 1.25, -0.36], [-0.5, 1.66, -0.36], 0.06, c.lit, 6))), fan = quiet(group([0, 1, 2].map((i) => rod([0.42, 1.72 - i * 0.08, -0.36], [1.75, 1.9 - i * 0.34, -0.36], 0.05, i === 1 ? c.lit : c.glow, 6)))), bead = quiet(ball(0.17, c.lit)); P.push(ray, fan, bead);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), up = smooth(0.9, 1.3, u) * (1 - smooth(4.1, 4.6, u)); ray.visible = fan.visible = u > 0.5 && u < 3.9; at(bead, 1.2 + 0.42 * Math.sin(PI * up), 0.87 + (3.05 - 0.87) * up, 0.12); } };
});

// The other way: the 2D drawing's domed bulb on two wire legs. Inside, the cup and the post that every such light has. It glows, dims, and glows.
def('bg-led-bulb', 'LED on its two legs', 'LED Bulb', 'A light-emitting diode as tall as a lamp post, on its two legs. When an electron falls back across the gap, it gives its energy off as light, and the width of the gap decides the colour.', ({ M }) => {
  const c = pal(M), L = quiet(lathe([[0.62, 1.42], [0.62, 2.45], [0.58, 2.7], [0.46, 2.92], [0.26, 3.07], [0.001, 3.12]], c.glow)), P = [at(box(-0.5, 0.5, 0, 0.12, -0.32, 0.32, c.ironLo), 0, 0, 0), box(-0.34, -0.22, 0.1, 1.25, -0.06, 0.06, c.edge), box(0.22, 0.34, 0.1, 1.25, -0.06, 0.06, c.edge), box(-0.4, -0.16, 0.86, 0.96, -0.1, 0.1, c.edge), box(0.16, 0.4, 0.86, 0.96, -0.1, 0.1, c.edge)];
  const dome = lathe([[0.62, 1.42], [0.62, 2.45], [0.58, 2.7], [0.46, 2.92], [0.26, 3.07], [0.001, 3.12]], c.glass); L.scale.set(1.004, 1, 1.004); P.push(lathe([[0.001, 1.2], [0.78, 1.2], [0.78, 1.38], [0.64, 1.44]], c.ironHi), dome, L);
  // what stands inside, seen through the front of the dome: the post with its cup, the other post, a hair of wire between them
  const Z = -0.66, inner = group(flat([[-0.36, 1.5], [-0.1, 1.5], [-0.1, 1.95], [0.06, 2.2], [-0.46, 2.2], [-0.36, 1.95]], Z, Z + 0.3, c.ironLo), flat([[0.14, 1.5], [0.32, 1.5], [0.32, 2.3], [0.14, 2.16]], Z, Z + 0.3, c.ironLo)); P.push(inner); const spark = quiet(box(-0.3, -0.1, 2.2, 2.38, Z - 0.04, Z + 0.3, c.lit)), shine = quiet(group(box(0.32, 0.42, 2.36, 2.62, -0.54, -0.36, c.lit))); P.push(spark, shine);
  return { obj: group(P), tick: (t) => { const u = mod(t, 4.4); L.visible = u < 2.9; spark.visible = u < 3.2; } };
});

// The level: the 2D drawing's upright sight glass between two thick caps, half full, a bright line where the fluid ends. Marks beside it. The line moves a little and settles.
def('bg-fermi-gauge', 'Sight glass, half full', 'Fermi Gauge', 'A glass tube between two metal caps, filled to a bright line. Electrons fill a material from the bottom up like this, and where the line ends decides whether it conducts.', ({ M }) => {
  const c = pal(M), P = [box(-0.72, 0.72, 0, 0.16, -0.46, 0.46, c.ironLo), at(cylY(0.56, 0.4, c.ironHi, 20), 0, 0.36, 0), at(cylY(0.62, 0.1, c.edge, 20), 0, 0.58, 0), at(cylY(0.62, 0.1, c.edge, 20), 0, 2.72, 0), at(cylY(0.56, 0.3, c.ironHi, 20), 0, 2.9, 0), at(cylY(0.2, 0.2, c.edge, 12), 0, 3.12, 0), at(cylY(0.36, 2.1, c.ironLo, 20), 0, 1.65, 0)];
  for (const x of [-0.54, 0.54]) P.push(rod([x, 0.6, 0], [x, 2.7, 0], 0.05, c.edge, 8)); for (let i = 0; i < 7; i++) P.push(box(0.6, 0.6 + (i % 3 ? 0.16 : 0.3), 0.85 + i * 0.27, 0.91 + i * 0.27, -0.05, 0.03, c.pale));
  const fluid = at(cylY(0.4, 1, c.glow, 20), 0, 0, 0), line = quiet(at(cylY(0.425, 0.11, c.lit, 20), 0, 0, 0)); P.push(fluid, line);
  return { obj: group(P), tick: (t) => { const h = 1.05 + 0.14 * Math.sin(t * 0.9) + 0.05 * Math.sin(t * 2.3); fluid.scale.y = h; fluid.position.y = 0.62 + h / 2; line.position.y = 0.62 + h; } };
});

// A pinch of something else: the 2D drawing's salt shaker, faceted glass under a silver cap full of holes, pale crystals in it. Now and then one more lies beside it.
def('bg-dopant-cruet', 'Salt shaker of crystals', 'Dopant Cruet', 'A salt shaker with a pinch of blue crystals. Pure silicon hardly conducts; one foreign atom among a million changes that, and chips are made by sprinkling them in the right places.', ({ M }) => {
  const c = pal(M), P = [lathe([[0.001, 0], [0.86, 0], [0.9, 0.14], [0.86, 0.24]], c.ironHi, 8), lathe([[0.84, 0.2], [0.8, 1.0], [0.56, 1.9]], c.glass, 8), lathe([[0.62, 1.86], [0.66, 1.9], [0.66, 2.2], [0.56, 2.44], [0.3, 2.62], [0.001, 2.66]], c.pale, 16), lathe([[0.67, 1.9], [0.7, 1.94], [0.7, 2.04], [0.67, 2.08]], c.iron, 16)];
  for (let i = 0; i < 8; i++) { const a = i * PI / 4; P.push(rod([0.85 * Math.sin(a), 0.2, 0.85 * Math.cos(a)], [0.57 * Math.sin(a), 1.88, 0.57 * Math.cos(a)], 0.035, c.edge, 5)); }
  for (const [n, y, r, off] of [[9, 2.33, 0.6, 0], [5, 2.55, 0.4, 0.3]]) for (let i = 0; i < n; i++) { const a = off + i * 2 * PI / n; P.push(at(ball(0.055, c.dark, 8, 6), r * Math.sin(a), y, r * Math.cos(a))); }
  const cr = (x, y, z, s, m) => { const o = at(new THREE.Mesh(new THREE.OctahedronGeometry(s, 0), m), x, y, z); o.rotation.set(x * 7, z * 9, y * 5); return o; }; for (let i = 0; i < 26; i++) { const y = 0.3 + Math.floor(i / 9) * 0.22 + 0.06 * (i % 2), r = 0.8 - (y - 0.2) * 0.1, a = i * 0.7 + Math.floor(i / 9) * 0.35; P.push(cr(r * Math.sin(a), y, r * Math.cos(a), 0.15, i % 3 ? c.edge : c.lit)); } P.push(cr(-0.8, 0.1, -0.62, 0.15, c.lit));
  const drop = cr(0.75, 0.1, -0.8, 0.15, c.lit); P.push(drop); return { obj: group(P), tick: (t) => { const u = mod(t, 5); drop.visible = u > 1; const k = smooth(1, 1.7, u); at(drop, 0.45 + 0.3 * k, 2.5 - 2.4 * k * k, -0.6 - 0.2 * k); drop.rotation.x = 3 * k; } };
});

// The one that lets go on purpose: the 2D drawing's cartridge fuse standing between two clips, a jagged arc inside. The arc jumps.
def('bg-zener-gate', 'Glass fuse with an arc', 'Zener Fuse', 'A glass fuse between two metal clips, a jagged arc inside. Push hard enough and electrons break through even a closed gap; a Zener diode does it at one exact voltage, and is not hurt.', ({ M }) => {
  const c = pal(M), P = [box(-0.72, 0.72, 0, 0.18, -0.44, 0.44, c.ironLo), box(-0.56, 0.56, 0.18, 0.34, -0.3, 0.3, c.iron), at(cylY(0.44, 0.52, c.pale, 20), 0, 0.6, 0), at(cylY(0.44, 0.52, c.pale, 20), 0, 2.84, 0), at(cylY(0.36, 1.75, c.ironLo, 20), 0, 1.72, 0), box(-0.12, 0.12, 0.18, 3.2, 0.42, 0.56, c.iron)];
  for (const y of [0.6, 2.84]) for (const s of [-1, 1]) P.push(box(s * 0.5 - 0.06, s * 0.5 + 0.06, y - 0.16, y + 0.16, -0.34, 0.5, c.ironHi)); P.push(box(-0.56, 0.56, 0.44, 0.76, 0.42, 0.52, c.ironHi), box(-0.56, 0.56, 2.68, 3.0, 0.42, 0.52, c.ironHi)); for (const s of [-1, 1]) P.push(box(s * 0.36 - 0.035, s * 0.36 + 0.035, 0.86, 2.58, -0.12, -0.04, c.edge));
  const arc = (seed) => { const n = 7, g = []; let p = [0, 0.84, -0.4]; for (let i = 1; i <= n; i++) { const q = [i === n ? 0 : (i % 2 ? 1 : -1) * (0.08 + 0.1 * K.hash2(i, seed)), 0.84 + i * 1.76 / n, -0.4]; g.push(rod(p, q, 0.05, c.lit, 5)); p = q; } return quiet(group(g)); }, A = [arc(3), arc(8), arc(14)]; A[1].scale.x = -1; P.push(...A);
  return { obj: group(P), tick: (t) => { const n = Math.floor(t * 2.5); A.forEach((a, i) => { a.visible = mod(n * 2 + (n >> 2), 3) === i; }); } };
});

// What is missing: the game's hollow ring, in the place it is missing from. A crystal model of balls and sticks with one ball gone; the empty ring moves, because its neighbours fill it one after another.
def('bg-hole', 'Crystal model with a ball missing', 'Electron Hole', 'A model of a crystal, balls on sticks, and one ball is not there. A neighbour moves in, and the gap is next door: the missing electron travels, and engineers count it as a thing of its own.', ({ M }) => {
  const c = pal(M), S = 0.94, Y = 0.62, P = [box(-1.3, 1.3, 0, 0.16, -0.5, 0.5, c.ironLo), box(-0.1, 0.1, 0.16, Y, -0.1, 0.1, c.iron), box(-S - 0.1, -S + 0.1, 0.16, Y, -0.1, 0.1, c.iron), box(S - 0.1, S + 0.1, 0.16, Y, -0.1, 0.1, c.iron)], pt = (i, j) => [(i - 1) * S, Y + j * S, 0], balls = [], holes = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { if (i < 2) P.push(rod(pt(i, j), pt(i + 1, j), 0.065, c.edge, 6)); if (j < 2) P.push(rod(pt(i, j), pt(i, j + 1), 0.065, c.edge, 6)); const b = at(ball(0.3, c.ironHi), ...pt(i, j)), g = quiet(at(new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.075, 8, 20), c.lit), ...pt(i, j))), k = at(cylZ(0.25, 0.16, c.dark, 18), ...pt(i, j)), s = quiet(box(-0.15, -0.03, 0.08, 0.18, -0.31, -0.22, c.pale)); at(s, ...pt(i, j)); balls.push(group(b, s)); holes.push(group(g, k)); } P.push(...balls, ...holes);
  const WAY = [4, 5, 8, 7, 6, 3, 0, 1]; return { obj: group(P), tick: (t) => { const n = WAY[mod(Math.floor(t / 1.6), WAY.length)]; balls.forEach((b, i) => { b.visible = i !== n; holes[i].visible = i === n; }); } };
});

// The whole idea in one bench: the 2D layer's big piece, two decks with nothing between them but five glass lifts, a bead in each at its own height. One bead goes up at a time, and down again.
def('bg-diagram', 'Two decks and five lifts', 'Band Diagram', 'Two decks, one above the other, and five glass lifts between them. Electrons may be on the lower deck or on the upper one, never in between for long: the empty space is the band gap.', ({ M }) => {
  const c = pal(M), X = 1.75, P = [], Y0 = 0.42, Y1 = 2.1; for (const x of [-1.45, 0, 1.45]) P.push(box(x - 0.16, x + 0.16, 0, Y0, -0.3, 0.3, c.iron)); P.push(box(-X, X, Y0, Y0 + 0.3, -0.5, 0.5, c.iron), box(-X - 0.05, X + 0.05, Y0 + 0.24, Y0 + 0.34, -0.55, 0.5, c.glow), box(-X, X, Y1, Y1 + 0.34, -0.5, 0.5, c.iron), box(-X - 0.05, X + 0.05, Y1 + 0.28, Y1 + 0.4, -0.55, 0.52, c.pale)); for (const x of [-X + 0.08, X - 0.08]) P.push(box(x - 0.08, x + 0.08, Y0 + 0.3, Y1, 0.2, 0.4, c.ironHi));
  const beads = []; for (let i = 0; i < 5; i++) { const x = -1.24 + i * 0.62; P.push(box(x - 0.17, x + 0.17, Y0 + 0.34, Y1, 0.02, 0.1, c.ironLo)); for (const s of [-0.18, 0.18]) P.push(rod([x + s, Y0 + 0.3, -0.12], [x + s, Y1, -0.12], 0.035, c.edge, 6)); const b = quiet(at(ball(0.15, c.lit, 12, 8), x, 1, -0.12)); P.push(b); beads.push([b, x]); }
  return { obj: group(P), tick: (t) => { beads.forEach(([b, x], i) => { const u = mod(t + i * 2.3, 11.5), k = smooth(1, 1.9, u) * (1 - smooth(6, 6.7, u)); at(b, x, Y0 + 0.5 + (Y1 - Y0 - 0.68) * k, -0.12); }); } };
});

// Joined to the version's seats by build.py. Wide things at the far left and right of the barrier, against the black; tall ones beside the barrier and at the far right: never two wide ones together. The tiles under them are in bandgap.play.js.
const WIDE = ['bg-wave-tank', 'bg-hole', 'bg-diagram', 'bg-photon-lamp'], TALL = ['bg-led-bulb', 'bg-fermi-gauge', 'bg-zener-gate', 'bg-dopant-cruet'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'west', mount: 'floor', at: [-22.2, 1.2, 24.25], yaw: -24, scale: 1, label: 'far left, on raised tiles', only: WIDE },
  { id: 'east', mount: 'floor', at: [-13.25, 1.3, 13.0], yaw: -66, scale: 1, label: 'right of the barrier, on raised tiles', only: WIDE },
  { id: 'stone', mount: 'floor', at: [-18.3, 1.2, 19.75], yaw: -42, scale: 0.92, label: 'left of the barrier, on raised tiles', only: TALL },
  { id: 'edge', mount: 'floor', at: [-10.25, 1.3, 9.25], yaw: -84, scale: 1, label: 'far right, on raised tiles', only: TALL },
  { id: 'near', mount: 'floor', at: [-13.25, 1.3, 13.0], yaw: -66, scale: 1.1, label: 'right of the barrier, on raised tiles', mix: false, prefer: [...WIDE, ...TALL] }, // seen alone only
];
}

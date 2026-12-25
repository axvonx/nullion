// Silicon lattice's props as three.js objects on the die floor of the crystal cavern (litho/z5-3t). The game's own prop types (src/layers/litho.ts, their Field Manual entries), each the same thing as its 2D drawing, as large as
// the crystals' lesser neighbours. A prop stays in its place and has no face (owner, 2026-12-24). Everything here is of one colour, violet from almost black to almost white, so they are told apart by outline and by where the light sits.
// The shot: eye 2.8 m at x -4, z -14.5; screen x = 150 + 200 (x + 4) / (z + 14.5), y = 100 + 200 (2.8 - y) / (z + 14.5). Flat floor at 0: x 0 to 128 from y 125 down, x 252 to 300 from y 126 down; the struck stage is at x 162 to 250,
// y 122 to 150; crystals reach the floor at x 38 to 55 (y 121), 98 to 110 (y 127) and 145 (y 125). The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'litho/z5-3t', PI = Math.PI;
const furnish = P3.furnish; let R0 = null;
P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...(R0 ??= (({ rock, quartz, floor, glow, beam }) => ({ rock, quartz, floor, glow, beam }))(SCENES[VID].ramps)), ...kit.R } } : kit);

const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const quiet = (g) => { g.traverse((m) => { m.userData.noShadow = true; }); return g; };
const pal = (M) => ({ ink: M('floor', { colour: '#120828', fill: 0.3 }), dark: M('rock', { colour: '#34186a', fill: 0.3 }), mid: M('quartz', { colour: '#6c3cb4', fill: 0.26 }), hi: M('quartz', { colour: '#a274e0', fill: 0.24 }), pale: M('floor', { colour: '#d4c0f4', fill: 0.24 }), lit: M('glow', { colour: '#f4ecff', emissive: '#d8c0ff' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'litho', name, game, mount: 'floor', how, build });

// The crystal itself: atoms on their sites, joined by rods; one is missing, and a pale stray one sits where the gap was.
def('li-lattice', 'Lattice with one stray', 'Silicon Lattice', 'A crystal, built large: balls in rows, each joined to its neighbours. One place is empty, and one pale ball does not belong. It moves from gap to gap. Real silicon has fewer such faults than anything else people make.', ({ M }) => {
  const c = pal(M), P = [box(-1.35, 1.35, 0, 0.24, -0.75, 0.75, c.dark), box(-1.25, 1.25, 0.24, 0.32, -0.65, 0.65, c.mid)], X = [-0.96, -0.32, 0.32, 0.96], Y = [0.62, 1.26, 1.9], gaps = [[1, 1], [2, 1], [2, 2]];
  for (const z of [-0.32, 0.38]) { for (const y of Y) P.push(rod([X[0], y, z], [X[3], y, z], 0.05, c.mid, 6)); for (const x of X) P.push(rod([x, 0.3, z], [x, Y[2], z], 0.05, c.mid, 6)); } for (const x of X) for (const y of Y) P.push(rod([x, y, -0.32], [x, y, 0.38], 0.05, c.mid, 6));
  X.forEach((x, i) => Y.forEach((y, j) => { P.push(at(ball(0.18, c.mid), x, y, 0.38)); if (!gaps.some(([a, b]) => a === i && b === j)) P.push(at(ball(0.2, c.hi), x, y, -0.32)); }));
  const others = gaps.map(([i, j]) => { const b = at(ball(0.2, c.hi), X[i], Y[j], -0.32); P.push(b); return b; }), s = quiet(ball(0.25, c.lit)); P.push(s);
  return { obj: group(P), tick: (t) => { const u = t / 2.4, n = Math.floor(u), k = smooth(0.7, 1, u - n), way = [0, 1, 2, 1], a = gaps[way[mod(n, 4)]], b = gaps[way[mod(n + 1, 4)]]; s.position.copy(V(X[a[0]] + (X[b[0]] - X[a[0]]) * k, Y[a[1]] + (Y[b[1]] - Y[a[1]]) * k, -0.36 - 0.3 * Math.sin(PI * k))); others.forEach((o, i) => { o.visible = k > 0 && k < 1 ? i !== way[mod(n, 4)] && i !== way[mod(n + 1, 4)] : i !== way[mod(k >= 1 ? n + 1 : n, 4)]; }); } };
});

// The ingot: one single crystal, drawn from the melt on a seed no thicker than a pencil; it lies in its cradle.
def('li-boule', 'Ingot in a cradle', 'Silicon Boule', 'One single crystal as long as a man, lying in its cradle. It was pulled slowly out of molten silicon, hanging from the thin seed at its tip. Sawn into slices and polished, it becomes hundreds of wafers.', ({ M }) => {
  const c = pal(M), P = [box(-1.15, 1.5, 0, 0.26, -0.55, 0.55, c.dark)], y = 1.02; for (const x of [-0.65, 1.0]) P.push(flat([[-0.62, 0], [0.62, 0], [0.62, 0.62], [0.36, 0.62], [0, 0.24], [-0.36, 0.62], [-0.62, 0.62]], -0.13, 0.13, c.mid)), P.at(-1).rotation.y = PI / 2, P.at(-1).position.copy(V(x, 0.2, 0));
  const g = group(at(cylX(0.62, 2.3, c.hi, 26), 0.42, 0, 0), at(cylX(0.5, 0.05, c.pale, 26), 1.59, 0, 0)), cone = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.62, 0.62, 26), c.hi); cone.rotation.z = PI / 2; g.add(at(cone, -1.04, 0, 0), at(cylX(0.1, 0.5, c.pale, 10), -1.55, 0, 0)); for (const x of [-0.3, 0.42, 1.14]) g.add(at(cylX(0.635, 0.05, c.mid, 26), x, 0, 0)); P.push(at(g, 0, y, 0));
  const gl = quiet(box(-0.12, 0.12, y + 0.18, y + 0.32, -0.64, -0.58, c.lit)); P.push(gl);
  return { obj: group(P), tick: (t) => { const u = mod(t / 4.5, 1); gl.position.x = -0.6 + 2.0 * smooth(0, 0.5, u); gl.visible = u < 0.5; } };
});

// The grating: one ray in, a fan of rays out.
def('li-grating', 'Grooved glass and rays', 'Ruled Grating', 'A plate of glass with fine grooves, clamped in its foot. One ray falls on it from the left and leaves as a fan. Waves from many slits add up in some directions and cancel in all others; that is how light can draw finer than any pen.', ({ M }) => {
  const c = pal(M), P = [box(-0.75, 0.75, 0, 0.3, -0.7, 0.7, c.dark), box(-0.5, 0.5, 0.3, 0.52, -0.55, 0.55, c.mid)], G = group(box(-0.09, 0.09, 0.5, 2.3, -0.62, 0.62, c.hi)); for (let i = 0; i < 6; i++) G.add(box(-0.13, 0.13, 0.62, 2.2, -0.55 + i * 0.2, -0.47 + i * 0.2, c.ink)); G.add(box(-0.14, 0.14, 2.3, 2.42, -0.68, 0.68, c.pale)); G.rotation.y = -0.62; P.push(G);
  const ray = (a, b, r) => { const q = quiet(rod(a, b, r, c.lit, 5)); P.push(q); return q; }; ray([-1.75, 1.4, -0.35], [-0.1, 1.4, -0.1], 0.06); const fan = [[2.18, 0.045], [1.79, 0.055], [1.4, 0.07], [1.01, 0.055], [0.62, 0.045]].map(([y, r]) => ray([0.1, 1.4, -0.1], [1.7, y, -0.35], r));
  P.push(box(-2.0, -1.7, 1.18, 1.62, -0.55, -0.15, c.mid), box(-1.92, -1.78, 0, 1.18, -0.42, -0.28, c.dark), box(-2.1, -1.6, 0, 0.14, -0.6, -0.1, c.dark));
  return { obj: group(P), tick: (t) => { const n = Math.floor(mod(t / 0.9, 6)); fan.forEach((q, i) => { q.visible = Math.abs(i - 2) <= Math.min(2, n); }); } };
});

// The boat: wafers standing in their slots; one is lifted out and put back.
def('li-wafer-boat', 'Rack of wafers', 'Wafer Boat', 'A rack with round wafers standing in its slots, like plates in a kitchen. They go everywhere together, into the furnace too, and nobody touches one with a hand: a single flake of skin would be a mountain on it.', ({ M }) => {
  const c = pal(M), P = [box(-1.4, 1.4, 0.14, 0.34, -0.62, 0.62, c.dark)]; for (const x of [-1.2, 1.2]) P.push(box(x - 0.18, x + 0.18, 0, 0.14, -0.7, 0.7, c.mid)); for (const z of [-0.66, 0.54]) P.push(box(-1.4, 1.4, 0.72, 0.86, z, z + 0.12, c.mid)); for (const x of [-1.4, 1.28]) P.push(box(x, x + 0.12, 0.34, 0.86, -0.66, 0.66, c.mid));
  const w = [-0.98, -0.49, 0, 0.49, 0.98].map((x, i) => { const g = at(group(cylX(0.86, 0.1, i % 2 ? c.hi : c.pale, 28), at(cylX(0.72, 0.012, c.hi, 28), -0.056, 0, 0), at(cylX(0.72, 0.012, c.hi, 28), 0.056, 0, 0)), x, 1.16, 0); P.push(g); return g; }), g = group(P); g.rotation.y = 0.55;
  return { obj: group(g), tick: (t) => { const u = t / 3, n = Math.floor(u), k = Math.sin(PI * smooth(0.25, 0.9, u - n)); w.forEach((m, i) => { m.position.y = 1.16 + (i === mod(n * 2, 5) ? 0.4 * k : 0); }); } };
});

// The coater: a drop falls on a wafer that spins, and becomes a skin.
def('li-coater', 'Turntable with a nozzle', 'Spin Coater', 'A drop of varnish falls on the middle of a spinning wafer and is a skin all over it a moment later, thinner than a soap bubble. It is this skin that takes the picture when the light comes.', ({ M }) => {
  const c = pal(M), P = [at(cylY(1.15, 0.7, c.dark, 28), 0, 0.35, 0), at(cylY(1.32, 0.12, c.mid, 28), 0, 0.76, 0), at(cylY(0.3, 0.3, c.mid, 14), 0, 0.92, 0)], w = group(cylY(1.08, 0.08, c.hi, 32)); for (let i = 0; i < 2; i++) { const g = quiet(box(-1.0, 1.0, 0.04, 0.055, -0.035, 0.035, c.pale)); g.rotation.y = i * PI / 2; w.add(g); } P.push(at(w, 0, 1.1, 0));
  P.push(box(1.32, 1.6, 0, 2.05, 0.1, 0.4, c.mid), box(-0.1, 1.6, 2.0, 2.18, 0.0, 0.26, c.hi), box(-0.12, 0.1, 1.72, 2.06, -0.0, 0.22, c.pale)); const drop = quiet(ball(0.11, c.lit)), skin = quiet(at(cylY(1, 0.02, c.lit, 28), 0, 1.16, 0)); P.push(drop, skin);
  return { obj: group(P), tick: (t) => { w.rotation.y = t * 5; const u = mod(t / 3.6, 1), f = Math.min(1, u / 0.12); drop.visible = u < 0.12; drop.position.copy(V(0, 1.7 - 0.52 * f * f, 0.1)); const k = smooth(0.12, 0.3, u); skin.visible = u > 0.12 && u < 0.42; skin.scale.set(0.12 + 0.92 * k, 1, 0.12 + 0.92 * k); } };
});

// The mask: a dark frame with two openings that do not stand in line; light goes through where it is open.
def('li-mask', 'Frame with two openings', 'Bitwise Mask', 'A standing plate that lets no light through except at two openings, a square one and a tall one. Whatever stands behind it is lit only there. Dark and clear, nothing between: a picture in ones and zeros.', ({ M }) => {
  const c = pal(M), P = [], F = (x0, x1, y0, y1, m, z0 = -0.09, z1 = 0.09) => box(x0, x1, y0, y1, z0, z1, m); for (const x of [-0.85, 0.85]) P.push(F(x - 0.13, x + 0.13, 0, 0.4, c.dark, -0.14, 0.14), F(x - 0.2, x + 0.2, 0, 0.13, c.mid, -0.6, 0.6));
  P.push(F(-1.2, 1.2, 0.36, 0.52, c.hi, -0.16, 0.16), F(-1.2, 1.2, 2.24, 2.4, c.hi, -0.16, 0.16), F(-1.2, -1.04, 0.52, 2.24, c.hi, -0.16, 0.16), F(1.04, 1.2, 0.52, 2.24, c.hi, -0.16, 0.16));
  P.push(F(-1.04, -0.8, 0.52, 2.24, c.dark), F(-0.8, -0.1, 0.52, 1.35, c.dark), F(-0.8, -0.1, 2.02, 2.24, c.dark), F(-0.1, 0.2, 0.52, 2.24, c.dark), F(0.2, 0.8, 0.52, 0.72, c.dark), F(0.2, 0.8, 1.72, 2.24, c.dark), F(0.8, 1.04, 0.52, 2.24, c.dark));
  const L = [[-0.8, -0.1, 1.35, 2.02], [0.2, 0.8, 0.72, 1.72]].map(([a, b, d, e]) => { const on = quiet(F((a - b) / 2, (b - a) / 2, d, e, c.lit, 0.01, 0.05)), off = quiet(F(a, b, d, e, c.ink, 0.02, 0.06)); P.push(on, off); return [on, off, b - a, a]; });
  return { obj: group(P), tick: (t) => { const x = -1.3 + 2.8 * smooth(0.05, 0.75, mod(t / 5, 1)), done = mod(t / 5, 1) < 0.92; for (const [on, , w, a] of L) { const k = Math.max(0, Math.min(1, (x - a) / w)); on.visible = done && k > 0.02; on.scale.x = Math.max(k, 0.01); on.position.x = a + (w * k) / 2; } } };
});

// The resist: four walls left standing after the bath, light falling into the trenches between.
def('li-resist', 'Four walls in a row', 'Photoresist Trench', 'Four thin walls on a slab, with trenches between them. Where light fell, the varnish was washed away; where it did not, it stood fast. What comes next, acid or metal, goes only into the trenches.', ({ M }) => {
  const c = pal(M), P = [box(-1.5, 1.5, 0, 0.42, -0.7, 0.7, c.dark), box(-1.5, 1.5, 0.42, 0.5, -0.7, 0.7, c.mid)], X = [-1.2, -0.4, 0.4, 1.2]; for (const x of X) P.push(box(x - 0.17, x + 0.17, 0.5, 1.95, -0.62, 0.62, c.hi), box(x - 0.2, x + 0.2, 1.95, 2.05, -0.65, 0.65, c.pale));
  const beam = [-0.8, 0, 0.8].map((x) => { const g = at(quiet(group(box(-0.13, 0.13, 0, 1.75, 0.05, 0.12, c.lit))), x, 0.5, 0); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const u = mod(t / 1.4, 4), n = Math.floor(u), f = u - n; beam.forEach((g, i) => { g.visible = i === n && f > 0.08; g.scale.set(1 - 0.75 * smooth(0.6, 1, f), Math.max(0.02, smooth(0.08, 0.35, f)), 1); }); } };
});

// The alignment target: a cross fixed on its stand, a ring that drifts, and comes to rest in the middle.
def('li-reticle', 'Target on a stand', 'Alignment Reticle', 'A round target with a cross through it. Before each new layer is printed, the machine looks for a mark like this one and shifts the wafer until the inner ring sits in the middle. It has to be right to within a few atoms.', ({ M }) => {
  const c = pal(M), y = 1.4, P = [box(-0.7, 0.7, 0, 0.18, -0.5, 0.5, c.dark), box(-0.11, 0.11, 0.18, 0.5, -0.1, 0.1, c.mid)], ring = (r, w, m) => new THREE.Mesh(new THREE.TorusGeometry(r, w, 8, 36), m);
  P.push(at(ring(0.98, 0.1, c.hi), 0, y, 0), at(cylZ(0.96, 0.05, c.ink, 32), 0, y, 0.06), box(-1.18, 1.18, y - 0.05, y + 0.05, -0.06, 0.04, c.pale), box(-0.05, 0.05, y - 1.0, y + 1.18, -0.06, 0.04, c.pale));
  const drift = group(ring(0.62, 0.08, c.mid), at(quiet(ring(0.3, 0.075, c.lit)), 0, 0, -0.06)); P.push(drift);
  return { obj: group(P), tick: (t) => { const u = mod(t / 6, 1), k = 1 - smooth(0.1, 0.6, u) + smooth(0.88, 1, u), a = 0.8 + Math.floor(t / 6 + 0.06) * 2.1; drift.position.copy(V(0.26 * k * Math.cos(a), y + 0.26 * k * Math.sin(a), -0.12)); } };
});

const ALL = ['li-lattice', 'li-boule', 'li-grating', 'li-wafer-boat', 'li-coater', 'li-mask', 'li-resist', 'li-reticle'], S = (px, py) => { const d = 560 / (py - 100); return [-4 + ((px - 150) * d) / 200, 0, d - 14.5]; };
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'far', mount: 'floor', at: S(35, 135), yaw: 10, scale: 0.94, label: 'on the die floor before the leaning crystals', only: ['li-boule', 'li-wafer-boat', 'li-grating', 'li-lattice', 'li-coater'] },
  { id: 'mid', mount: 'floor', at: S(80, 134), yaw: 6, scale: 0.94, label: 'on the die floor at the left (the ingot is too long for it)', only: ['li-wafer-boat', 'li-grating', 'li-coater', 'li-resist', 'li-mask', 'li-reticle'] },
  { id: 'lane', mount: 'floor', at: S(115, 136), yaw: 4, scale: 0.76, label: 'on the die floor beside the lit crystal', only: ['li-lattice', 'li-mask', 'li-reticle', 'li-resist'] },
  { id: 'right', mount: 'floor', at: S(274, 136), yaw: -12, scale: 0.94, label: 'right of the struck stage (its light burns out whatever is pale)', only: ['li-lattice', 'li-coater', 'li-mask', 'li-reticle'] },
  { id: 'near', mount: 'floor', at: S(70, 152), yaw: 8, label: 'on the die floor, nearer', mix: false, prefer: ALL },
];
}

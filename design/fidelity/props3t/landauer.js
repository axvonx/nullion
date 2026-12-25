// Landauer limit's props as three.js objects before the black hole (landauer/z4-3t). The game's own prop types (src/layers/landauer.ts, their Field Manual entries), each the same thing as its 2D drawing, built as large
// as furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// There is no ground here, and the owner had the loose stones taken away: so the props are instruments let down on chains from the ship far above, as the anchor chain is, into the black water beside the disk's halo.
// Dark iron takes the disk's red; glass and bits are the lone bit's blue; what is hot is the disk's own orange. The game's lone bit and its horizon are the scene itself.
// The shot: eye at 0, 0, 0, straight ahead, lens about 560: screen x = 150 + f x / z, y = 94 - f y / z, nearly without perspective. The anchor chain hangs at x 57, the bit falls between x 188 and 244, the lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'landauer/z4-3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m, w = 16, h = 10) => new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m);
const torus = (r, q, m, seg = 24, arc = 2 * PI) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 6, seg, arc), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const quiet = (o) => { o.traverse((m) => { m.userData.noShadow = true; }); return o; };
const pal = (M) => ({ iron: M('rock', { colour: '#7c4a3c', fill: 0.22 }), ironHi: M('rock', { colour: '#a86848', fill: 0.22 }), ironLo: M('rock', { colour: '#4a2620', fill: 0.24 }), edge: M('rock', { colour: '#e09860', fill: 0.27 }), dark: M('void', { colour: '#03040a', fill: 0 }), brass: M('lamp', { colour: '#c08840', fill: 0.2 }),
  glass: M('kt', { colour: '#4a90c0', fill: 0.34 }), glassHi: M('bit', { colour: '#8cc8e8', fill: 0.5 }), blue: M('bit', { colour: '#000000', emissive: '#4ca8d6' }), white: M('bit', { colour: '#000000', emissive: '#e6f8ff' }), hot: M('lamp', { colour: '#000000', emissive: '#f2922a' }), hotHi: M('lamp', { colour: '#000000', emissive: '#fff0c8' }), ember: M('rock', { colour: '#000000', emissive: '#dc5a1a' }) });
const UP = 2.4; // metres of chain above the thing: enough for the phone's taller picture
/** Lets a thing down: its parts are drawn from their own foot (y 0) to `h`; two chains go up from [x, y] on it to where they leave the picture. It sways a little, as things do in deep water. */
const lower = (c, h, hooks, parts, phase, tick) => {
  const body = group(parts), n = 0.2; for (const [x, y] of hooks) { const top = h + UP; for (let k = 0, q = y; q < top; k++, q += n) { const l = torus(0.075, 0.026, c.iron, 10); l.scale.y = 1.55; if (k % 2) l.rotation.y = PI / 2; body.add(at(l, x, q + n / 2, 0)); } }
  body.position.y = -(h + UP); const root = group(body); return { obj: root, tick: (t) => { root.rotation.z = 0.022 * Math.sin(t * 0.7 + phase); tick?.(t); } };
};
const def = (id, name, game, how, build) => P3.def(id, { layer: 'landauer', name, game, mount: 'hang', how, build: (kit) => { const o = build(kit); o.tick?.(0); return o; } }); // posed before it is measured

// The heat of forgetting: the 2D drawing's glass thermometer on a metal plate, a round bulb below. Each time a bit goes into the disk it climbs, and sinks again.
def('la-thermometer', 'Big thermometer', 'Waste-Heat Thermometer', 'A thermometer as tall as a door. Every bit a machine forgets must leave as heat, at least a tiny, exactly known amount: Landauer worked that out in 1961.', ({ M }) => {
  const c = pal(M), P = [box(-0.42, 0.42, 0, 2.1, 0, 0.12, c.iron), box(-0.46, 0.46, 2.02, 2.12, -0.03, 0.14, c.edge), box(-0.46, 0.46, -0.02, 0.07, -0.03, 0.14, c.edge), at(cylY(0.13, 1.4, c.glass, 14), 0, 1.2, -0.1), at(ball(0.13, c.glass), 0, 1.9, -0.1), at(ball(0.28, c.hot), 0, 0.4, -0.2), at(torus(0.28, 0.035, c.glassHi, 24), 0, 0.4, -0.2)];
  for (let i = 0; i < 6; i++) P.push(box(0.17, i % 2 ? 0.28 : 0.36, 0.8 + i * 0.2, 0.84 + i * 0.2, -0.03, 0, c.edge)); const col = quiet(at(cylY(0.1, 1, c.hot, 12), 0, 0, -0.17)); P.push(col);
  return lower(c, 2.12, [[-0.3, 2.1], [0.3, 2.1]], P, 0, (t) => { const u = mod(t, 3.57), h = 0.45 + 0.75 * smooth(2.0, 2.4, u) * (1 - smooth(2.7, 3.5, u)) + 0.02 * Math.sin(t * 5); col.scale.y = h; col.position.y = 0.5 + h / 2; });
});

// It cannot be undone: the 2D drawing's hand bellows, two boards with pleated leather between them, hung by its handles with the nozzle down. It breathes out a spark, and the spark does not come back.
def('la-bellows', 'Bellows with a spark', 'Irreversible Bellows', 'A pair of bellows, hung by its handles. Blow, and the breath is gone into the water; nothing brings it back. Forgetting a bit is like that, and that is why it costs.', ({ M }) => {
  const c = pal(M), shape = [[-0.2, 0.42], [0.2, 0.42], [0.62, 1.0], [0.62, 1.4], [0.36, 1.72], [0.13, 1.8], [0.13, 2.2], [-0.13, 2.2], [-0.13, 1.8], [-0.36, 1.72], [-0.62, 1.4], [-0.62, 1.0]];
  const front = group(flat(shape, -0.08, 0, c.ironHi), flat(shape.map(([x, y]) => [x * 0.72, 1.2 + (y - 1.2) * (y > 1.72 ? 0 : 0.72)]).filter(([, y]) => y !== 1.2), -0.11, -0.08, c.iron), at(cylZ(0.13, 0.06, c.edge, 14), 0, 1.2, -0.12)), back = flat(shape, 0, 0.08, c.iron), pleats = [0, 1, 2, 3].map((k) => { const g = flat([[-0.18, 0.44], [0.18, 0.44], [0.58, 1.0], [0.58, 1.4], [0.33, 1.7], [-0.33, 1.7], [-0.58, 1.4], [-0.58, 1.0]].map(([x, y]) => [x * (k % 2 ? 1.12 : 0.94), y]), 0, 0.075, k % 2 ? c.edge : c.ironLo); return g; });
  const noz = group(at(cylY(0.07, 0.46, c.brass, 12, 0.16), 0, 0.23, 0.12), at(cylY(0.19, 0.08, c.edge, 14), 0, 0.46, 0.12)), sp = [0, 1, 2].map((i) => quiet(ball(0.06 - i * 0.012, i ? c.hot : c.hotHi, 8, 6))); 
  return lower(c, 2.2, [[0, 2.14]], [front, back, ...pleats, noz, at(cylZ(0.045, 0.62, c.brass, 10), 0, 2.08, 0), ...sp], 1.3, (t) => { const u = mod(t, 4), k = 1 - 0.7 * smooth(1.2, 1.9, u) * (1 - smooth(2.6, 3.8, u)), w = 0.42 * k; front.position.z = w / 2; back.position.z = -w / 2; front.rotation.x = -0.05 * k; pleats.forEach((p, i) => { p.position.z = w / 2 - (i + 0.4) * (w / 4); p.scale.z = -k * 1.1; }); sp.forEach((s, i) => { const q = u - 1.4 - i * 0.12; s.visible = q > 0 && q < 0.9; at(s, 0.1 * i * Math.sin(q * 9), -0.05 - 0.55 * q, 0.12); }); });
});

// The demon's box, without the demon: the 2D drawing's framed box parted down the middle, a sliding door in the partition and a knob on it. Fast grains on one side, slow ones on the other: the door only opens for the right one.
def('la-demon', 'Box with a sliding door', "Maxwell's Partition", 'A glass box parted in two, hot grains on the left, cold ones on the right, and a small door that opens for the right ones. Somebody must remember which is which, and forgetting it costs the heat it saved.', ({ M }) => {
  const c = pal(M), X = 1.0, H = 1.35, P = [box(-X, X, 0, 0.12, -0.36, 0.36, c.ironHi), box(-X, X, H - 0.12, H, -0.36, 0.36, c.ironHi), box(-X, X, 0.12, H - 0.12, 0.28, 0.34, c.dark)]; for (const x of [-X, X]) for (const z of [-0.36, 0.26]) P.push(box(x - 0.06, x + 0.06, 0, H, z, z + 0.1, c.edge)); for (const x of [-0.7, 0.7]) P.push(box(x - 0.14, x + 0.14, -0.14, 0, -0.2, 0.2, c.iron));
  P.push(box(-0.07, 0.07, 0.12, 0.44, -0.34, 0.28, c.edge), box(-0.07, 0.07, 0.88, H, -0.34, 0.28, c.edge)); const door = group(box(-0.045, 0.045, 0.42, 0.9, -0.3, 0.24, c.brass), at(cylY(0.03, 0.5, c.edge, 8), 0, 1.14, 0), at(ball(0.1, c.brass), 0, 1.45, 0)); P.push(door);
  const L = [[-0.72, 0.42], [-0.35, 0.95], [-0.62, 0.9], [-0.3, 0.38]], Rr = [[0.68, 0.36], [0.4, 0.86], [0.75, 0.9]], hs = L.map(([x, y], i) => { const b = quiet(ball(0.1, i % 2 ? c.hotHi : c.hot, 10, 8)); P.push(b); return [b, x, y, i]; }), cs = Rr.map(([x, y], i) => { const b = quiet(ball(0.1, c.blue, 10, 8)); P.push(b); return [b, x, y, i]; }), go = quiet(ball(0.1, c.hotHi, 10, 8)); P.push(go);
  return lower(c, H, [[-0.8, H], [0.8, H]], P, 2.2, (t) => { for (const [b, x, y, i] of hs) at(b, x + 0.1 * Math.sin(t * (4.1 + i) + i * 2), y + 0.12 * Math.cos(t * (3.7 + i * 0.6) + i), -0.05); for (const [b, x, y, i] of cs) at(b, x + 0.06 * Math.sin(t * 0.9 + i * 2), y + 0.05 * Math.cos(t * 0.8 + i), -0.05); const u = mod(t, 5), k = smooth(1.6, 1.9, u) * (1 - smooth(2.7, 3.0, u)), q = smooth(1.7, 2.6, u); door.position.y = 0.46 * k; go.visible = u > 0.5 && u < 3.6; at(go, 0.55 - 1.05 * q, 0.66 + 0.05 * Math.sin(t * 8), -0.05); });
});

// Work out of one bit: the 2D drawing's glass cylinder with a piston in it, and a weight on a cord over a pulley. The one grain pushes, the piston goes out, the weight goes up.
def('la-szilard', 'Glass cylinder, piston and weight', 'Szilard Engine', 'A glass cylinder with one grain in it, a piston, and a weight on a cord. If you know which side the grain is on, it lifts the weight for you: one known bit is worth exactly that much work.', ({ M }) => {
  const c = pal(M), Y = 0.95, P = [box(-1.05, 1.05, 0.2, 0.32, -0.3, 0.3, c.ironHi), box(-0.72, -0.56, 0.32, 0.62, -0.2, 0.2, c.iron), box(0.24, 0.4, 0.32, 0.62, -0.2, 0.2, c.iron), at(cylX(0.36, 0.12, c.edge, 24), -0.92, Y, 0), at(cylX(0.36, 0.1, c.edge, 24), 0.5, Y, 0), box(-0.88, 0.46, Y - 0.31, Y + 0.31, 0.1, 0.16, c.glass)];
  for (const a of [PI / 2, -PI / 2, 0, PI]) P.push(rod([-0.9, Y + 0.33 * Math.sin(a), -0.33 * Math.cos(a)], [0.5, Y + 0.33 * Math.sin(a), -0.33 * Math.cos(a)], 0.03, c.glassHi, 6)); P.splice(-2, 1); // the front rod would cross the grain
  const pis = group(at(cylX(0.29, 0.14, c.brass, 22), 0, 0, 0), rod([0, 0, 0], [1.15, 0, 0], 0.045, c.edge, 8)); at(pis, 0, Y, 0); const grain = quiet(ball(0.11, c.white, 12, 8)), wh = group(at(cylZ(0.2, 0.08, c.iron, 18), 0, 0, 0), at(torus(0.2, 0.035, c.edge, 20), 0, 0, 0), box(-0.18, 0.18, -0.02, 0.02, -0.06, -0.04, c.edge)); at(wh, 1.02, Y + 0.28, -0.02); P.push(rod([1.0, 0.3, 0.1], [1.02, Y + 0.28, 0.1], 0.05, c.iron, 8));
  const cord = rod([1.22, 0, 0], [1.22, 1, 0], 0.022, c.glassHi, 5), w = group(box(-0.16, 0.16, -0.36, 0, -0.14, 0.14, c.ironHi), box(-0.18, 0.18, -0.38, -0.3, -0.16, 0.16, c.edge), at(torus(0.06, 0.02, c.edge, 10), 0, 0.05, 0)); P.push(pis, grain, wh, cord, w);
  return lower(c, 1.5, [[-0.92, Y + 0.34], [0.5, Y + 0.34]], P, 3.1, (t) => { const u = mod(t, 6), k = smooth(0.6, 3.4, u) * (1 - smooth(4.6, 5.6, u)), x = -0.42 + 0.66 * k; at(pis, x, Y, 0); const span = x - 0.12 + 0.7, f = Math.abs(mod(t * 1.3, 2) - 1); at(grain, -0.72 + Math.max(0.02, span - 0.12) * f, Y + 0.12 * Math.sin(t * 5), -0.04); wh.rotation.z = 2.6 * k; const y = -0.35 + 0.55 * k, top = Y + 0.28; at(w, 1.22, y, 0); cord.scale.y = top - y; cord.position.y = (top + y) / 2; });
});

// Where the heat has to go: the 2D drawing's cast-iron radiator, six ribs between two pipes on short feet, a valve wheel at its side. A glow runs along the ribs.
def('la-radiator', 'Cast-iron radiator', 'Heat Radiator', 'An old cast-iron radiator on two chains. However clever the machine, the heat of what it forgets has to leave somewhere: a data centre is mostly a way to carry it off.', ({ M }) => {
  const c = pal(M), P = [at(cylX(0.09, 2.0, c.ironLo, 12), 0, 0.42, 0), at(cylX(0.09, 2.0, c.ironLo, 12), 0, 1.5, 0)], glow = []; for (let k = 0; k < 6; k++) { const x = -0.8 + k * 0.32; for (const z of [-0.14, 0.14]) P.push(at(cylY(0.12, 1.2, c.ironHi, 12), x, 0.96, z), at(ball(0.12, c.ironHi, 12, 8), x, 1.56, z), at(ball(0.12, c.ironHi, 12, 8), x, 0.36, z)); P.push(box(x - 0.13, x + 0.13, 0.7, 0.78, -0.27, 0.27, c.edge), box(x - 0.13, x + 0.13, 1.2, 1.28, -0.27, 0.27, c.edge)); const g = quiet(at(cylY(0.123, 1.16, c.ember, 12), x, 0.96, -0.143)); P.push(g); glow.push(g); }
  for (const x of [-0.8, 0.8]) P.push(box(x - 0.1, x + 0.1, 0, 0.32, -0.2, 0.2, c.iron), box(x - 0.14, x + 0.14, 0, 0.07, -0.24, 0.24, c.edge)); const v = group(at(torus(0.17, 0.04, c.brass, 18), 0, 0, 0), box(-0.16, 0.16, -0.025, 0.025, -0.02, 0.02, c.brass), box(-0.025, 0.025, -0.16, 0.16, -0.02, 0.02, c.brass)); at(v, 1.12, 0.42, -0.12); P.push(at(cylZ(0.05, 0.2, c.edge, 8), 1.12, 0.42, -0.02), v);
  return lower(c, 1.68, [[-0.64, 1.56], [0.64, 1.56]], P, 4.0, (t) => { const n = Math.floor(mod(t * 1.6, 9)); glow.forEach((g, i) => { g.visible = i === n || i === n - 1; }); v.rotation.z = 0.5 * Math.sin(t * 0.5); });
});

// What can be undone: the 2D drawing's pendulum in an A-shaped stand. Out and back, out and back: a film of it runs the same both ways.
def('la-pendulum', 'Pendulum in its stand', 'Reversible Pendulum', 'A pendulum in an A-shaped stand. Film it, play the film backwards, and nobody can tell: a step that can be undone need not cost any heat. Computers could work like that, and hardly any do.', ({ M }) => {
  const c = pal(M), H = 1.95, P = [box(-0.95, 0.95, 0, 0.14, -0.4, 0.4, c.ironHi), box(-0.98, 0.98, 0.11, 0.17, -0.43, 0.43, c.edge)]; for (const z of [-0.3, 0.3]) P.push(rod([-0.8, 0.14, z], [0, H, z], 0.06, c.edge, 8), rod([0.8, 0.14, z], [0, H, z], 0.06, c.edge, 8)); P.push(at(cylZ(0.09, 0.8, c.brass, 14), 0, H - 0.04, 0));
  const g = group(rod([0, 0, 0], [0, -1.25, 0], 0.035, c.glassHi, 8), at(ball(0.24, c.blue), 0, -1.32, 0), at(quiet(ball(0.07, c.white, 8, 6)), -0.09, -1.23, -0.2)); at(g, 0, H - 0.04, 0); P.push(g); return lower(c, H, [[0, H + 0.02]], P, 5.2, (t) => { g.rotation.z = 0.44 * Math.sin(t * 2.1); });
});

// The measurement itself: the 2D drawing's stout vessel with a bolted lid, a grip on either side and a short dial on top. The needle just moves.
def('la-calorimeter', 'Vessel with a dial', 'Landauer Calorimeter', 'A heavy closed vessel with a dial. The heat of one forgotten bit is so small that nobody could measure it until 2012: it took a glass bead in a laser beam, and half a century.', ({ M }) => {
  const c = pal(M), P = [lathe([[0.001, 0.06], [0.62, 0.06], [0.72, 0.16], [0.74, 1.02], [0.001, 1.02]], c.iron, 28), lathe([[0.74, 0.3], [0.77, 0.32], [0.77, 0.4], [0.74, 0.42]], c.edge, 28), lathe([[0.74, 0.76], [0.77, 0.78], [0.77, 0.86], [0.74, 0.88]], c.edge, 28), lathe([[0.001, 1.0], [0.86, 1.0], [0.86, 1.14], [0.7, 1.22], [0.001, 1.24]], c.ironHi, 28), at(cylY(0.09, 0.24, c.brass, 12), 0, 1.33, 0)];
  for (let k = 0; k < 10; k++) { const a = k * PI / 5 + 0.3; P.push(at(cylY(0.055, 0.1, c.brass, 6), 0.78 * Math.sin(a), 1.17, 0.78 * Math.cos(a))); } for (const s of [-1, 1]) { const h = torus(0.17, 0.045, c.edge, 14); h.scale.y = 1.3; P.push(at(h, s * 0.86, 0.66, 0)); } for (const a of [0.5, 2.6, 4.7]) P.push(at(cylY(0.09, 0.12, c.ironLo, 8), 0.5 * Math.sin(a), 0.03, 0.5 * Math.cos(a)));
  const Y = 1.74, n = group(box(-0.025, 0.025, -0.05, 0.25, -0.02, 0.02, c.hot)); P.push(at(cylZ(0.36, 0.16, c.brass, 26), 0, Y, 0), at(cylZ(0.3, 0.02, c.dark, 26), 0, Y, -0.085)); for (let k = 0; k < 7; k++) { const a = -1.9 + k * 0.633, m = group(box(-0.018, 0.018, 0.2, 0.28, -0.105, -0.095, c.glassHi)); m.rotation.z = -a; P.push(at(m, 0, Y, 0)); } at(n, 0, Y, -0.12); P.push(n);
  return lower(c, 2.1, [[-0.86, 0.8], [0.86, 0.8]], P, 0.8, (t) => { const u = mod(t, 3.57); n.rotation.z = 1.5 - 1.1 * smooth(2.0, 2.3, u) * (1 - smooth(2.6, 3.5, u)) + 0.04 * Math.sin(t * 11); });
});

// Joined to the version's seats by build.py. Three hang in the black above the disk's halo: two on either side of the anchor chain, one at the far right. `at` is where the chains leave the picture.
const F = 560, hang = (sx, z, sy = -42) => [(sx - 150) * z / F, (94 - sy) * z / F, z];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'west', mount: 'hang', at: hang(25, 26), yaw: 14, scale: 0.94, label: 'on chains from the ship, far left', only: ['la-thermometer', 'la-bellows', 'la-demon', 'la-radiator', 'la-pendulum', 'la-calorimeter'] },
  { id: 'east', mount: 'hang', at: hang(270, 26), yaw: -14, scale: 0.94, label: 'on chains from the ship, far right' },
  { id: 'north', mount: 'hang', at: hang(91, 30, -33), yaw: 8, scale: 0.86, label: 'on chains from the ship, right of the anchor chain', only: ['la-thermometer', 'la-bellows', 'la-demon', 'la-radiator', 'la-pendulum', 'la-calorimeter'] },
];
}

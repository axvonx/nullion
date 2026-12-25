// Transistors' props as three.js objects in the quarry under the cut face (cmos/z3t). The game's own prop types (src/layers/cmos.ts, their Field Manual entries), each the same thing as its 2D drawing, as large as a quarryman's
// bench tools. A prop stays in its place and has no face (owner, 2026-12-24). They are made of what the mountain is made of: violet stone, teal silicon, copper, cream oxide; a step quieter than the critters before them.
// The shot: eye 1.7 m at x 0, z 0; screen x = 150 + 150 x / z, y = 114 + 150 (1.7 - y) / z. Bare floor (0) from z 9.4 forward, the tiled apron (0.06) from about 9 to 13.4 under a sheet of water; the gates' tops are ledges
// of copper about 5.1 m up, x -7.4 to -1.2 and 1.2 to 7.4, z 15.1 to 15.8 (seen from below: their lip hides a hand's breadth of what stands there), under the name board (its lower edge is at y 59 on the picture). The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'cmos/z3t', PI = Math.PI;
const furnish = P3.furnish; let R0 = null;
P3.furnish = (vid, scene, cam, t, kit) => furnish(vid, scene, cam, t, vid === VID ? { ...kit, R: { ...(R0 ??= (({ rock, deep, nwell, quartz, copper, cream, trace, lamp, floor }) => ({ rock, deep, nwell, quartz, copper, cream, trace, lamp, floor }))(SCENES[VID].ramps)), ...kit.R } } : kit);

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
const pal = (M) => ({ vio: M('rock', { colour: '#6a4a90', fill: 0.18 }), vioHi: M('rock', { colour: '#9a7cc0', fill: 0.18 }), dark: M('deep', { colour: '#2c2040', fill: 0.2 }), teal: M('nwell', { colour: '#2a7c7c', fill: 0.2 }), tealHi: M('nwell', { colour: '#5ab0a8', fill: 0.2 }),
  cop: M('copper', { colour: '#a8602c', fill: 0.18 }), copHi: M('copper', { colour: '#d8935a', fill: 0.18 }), copLo: M('copper', { colour: '#6a3a1e', fill: 0.18 }), cream: M('cream', { colour: '#c4b8c8', fill: 0.16 }), glass: M('quartz', { colour: '#7cc8c0', fill: 0.3 }), lit: M('lamp', { colour: '#e4fff4', emissive: '#7ad8c4' }), hot: M('trace', { colour: '#f0b070', emissive: '#c87430' }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'cmos', name, game, mount: 'floor', how, build });

// The FinFET: a silicon fin on its slab, the gate saddled over it on three sides, a contact at each end.
def('cm-finfet', 'Fin with a saddle', 'FinFET Cell', 'One transistor, as big as a bench. A thin fin of silicon runs from end to end, and the copper gate sits across it like a saddle, holding it from three sides. When the gate is charged, sparks run through the fin; when it is not, nothing passes.', ({ M }) => {
  const c = pal(M), P = [box(-1.5, 1.5, 0, 0.3, -0.7, 0.7, c.vio), box(-1.42, 1.42, 0.3, 0.4, -0.62, 0.62, c.cream), box(-1.4, 1.4, 0.4, 1.15, -0.16, 0.16, c.tealHi)];
  for (const x of [-1.12, 1.12]) P.push(box(x - 0.32, x + 0.32, 0.4, 1.3, -0.36, 0.36, c.teal), box(x - 0.2, x + 0.2, 1.3, 1.48, -0.22, 0.22, c.cream));
  const gate = (m) => group(box(-0.36, 0.36, 0.4, 1.7, -0.6, -0.24, m), box(-0.36, 0.36, 0.4, 1.7, 0.24, 0.6, m), box(-0.36, 0.36, 1.22, 1.7, -0.24, 0.24, m)), off = gate(c.cop), on = gate(c.copHi); P.push(off, on, box(-0.2, 0.2, 1.7, 1.86, -0.3, 0.3, c.cream));
  const run = [0, 1, 2].map(() => { const g = quiet(box(-0.09, 0.09, 0.62, 0.86, -0.24, -0.16, c.lit)); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const u = mod(t / 4, 1), hot = u < 0.5; on.visible = hot; off.visible = !hot; run.forEach((g, i) => { const x = mod(t * 0.9 + i * 0.52, 1.56) - 0.78; g.visible = hot && Math.abs(x) > 0.38; g.position.x = x; }); } };
});

// The two tubs: a violet bath and an orange one, a teal wall between them.
def('cm-tub', 'Bath with two basins', 'Complementary Tub', 'One stone bath with two basins, violet at the left, orange at the right, and a wall between them that must never leak. Each kind of transistor needs ground of the other kind to stand in, so a chip has both, side by side.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-1.25, 1.25]) for (const z of [-0.45, 0.45]) P.push(box(x - 0.17, x + 0.17, 0, 0.3, z - 0.15, z + 0.15, c.dark));
  P.push(box(-1.6, 1.6, 0.3, 0.46, -0.75, 0.75, c.dark), box(-1.6, -0.1, 0.46, 1.2, -0.75, -0.57, c.vio), box(-1.6, -0.1, 0.46, 1.2, 0.57, 0.75, c.vio), box(-1.6, -1.42, 0.46, 1.2, -0.57, 0.57, c.vio), box(0.1, 1.6, 0.46, 1.2, -0.75, -0.57, c.cop), box(0.1, 1.6, 0.46, 1.2, 0.57, 0.75, c.cop), box(1.42, 1.6, 0.46, 1.2, -0.57, 0.57, c.cop));
  P.push(box(-1.68, -0.1, 1.2, 1.3, -0.83, -0.55, c.vioHi), box(-1.68, -1.4, 1.2, 1.3, -0.55, 0.83, c.vioHi), box(-1.4, -0.1, 1.2, 1.3, 0.55, 0.83, c.vioHi), box(0.1, 1.68, 1.2, 1.3, -0.83, -0.55, c.copHi), box(1.4, 1.68, 1.2, 1.3, -0.55, 0.83, c.copHi), box(0.1, 1.4, 1.2, 1.3, 0.55, 0.83, c.copHi), box(-0.12, 0.12, 0.3, 1.72, -0.86, 0.86, c.teal), box(-0.18, 0.18, 1.72, 1.84, -0.9, 0.9, c.tealHi));
  const L = quiet(box(-1.42, -0.12, 0.9, 1.0, -0.57, 0.57, c.vioHi)), Q = quiet(box(0.12, 1.42, 0.9, 1.0, -0.57, 0.57, c.hot)), dot = [0, 1, 2, 3].map((i) => { const b = quiet(ball(0.1, i < 2 ? c.cream : c.lit)); P.push(b); return b; }); P.push(L, Q);
  return { obj: group(P), tick: (t) => { L.position.y = 0.1 + 0.03 * Math.sin(t * 1.3); Q.position.y = 0.1 + 0.03 * Math.sin(t * 1.3 + 2); dot.forEach((b, i) => { const s = i < 2 ? -1 : 1, a = t * 0.7 + i * PI; b.position.copy(V(s * 0.78 + 0.42 * Math.cos(a) * s, 1.12, 0.26 * Math.sin(a))); }); } };
});

// Electromigration: the current carries the metal away with it: a pit on one side, a heap on the other.
def('cm-void', 'Copper bar with a pit', 'Electromigration Void', 'A thick copper bar on two insulators, with a hole eaten into it. Nobody did that: the current itself carries the metal along, grain by grain, and heaps it up further on. One day the bar is through, and the chip is dead.', ({ M }) => {
  const c = pal(M), P = []; for (const x of [-1.25, 1.25]) P.push(box(x - 0.4, x + 0.4, 0, 0.16, -0.42, 0.42, c.dark), at(cylY(0.26, 0.5, c.cream), x, 0.4, 0), at(cylY(0.36, 0.1, c.cream), x, 0.3, 0), at(cylY(0.36, 0.1, c.cream), x, 0.5, 0));
  const H = [1, 1, 1, 0.82, 0.42, 0.24, 0.32, 0.62, 0.92, 1, 1, 1.16, 1.28, 1.1, 1, 1], w = 3.6 / H.length; H.forEach((h, i) => { const x = -1.8 + i * w, top = 0.64 + 0.82 * h; P.push(box(x, x + w, 0.64, top, -0.34, 0.34, h < 0.9 ? c.copLo : c.cop), box(x, x + w, top, top + 0.06, -0.34, 0.34, h < 0.9 ? c.dark : c.copHi)); });
  const bits = [0, 1, 2].map(() => { const b = quiet(box(-0.08, 0.08, -0.07, 0.07, -0.08, 0.08, c.hot)); P.push(b); return b; });
  return { obj: group(P), tick: (t) => bits.forEach((b, i) => { const u = mod(t / 3.6 + i / 3, 1); b.position.copy(V(-0.72 + 1.75 * u, 1.0 + 0.85 * Math.sin(PI * Math.min(1, u * 1.05)) + 0.62 * u, -0.1 + 0.12 * i)); b.rotation.z = u * 7; b.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8) + 0.01); }) };
});

// The metal layers: three tiers of rails between two porcelain posts.
def('cm-busbar', 'Rack with three rails', 'Metal Busbar Rack', 'Three thick rails, one over the other, held by two porcelain posts so that they never touch. A chip stacks its wires in the same way, a dozen layers and more, with glass between them.', ({ M }) => {
  const c = pal(M), P = [box(-1.5, 1.5, 0, 0.2, -0.5, 0.5, c.dark)]; for (const x of [-1.1, 1.1]) { P.push(at(cylY(0.15, 1.9, c.cream), x, 1.1, 0.12)); for (let i = 0; i < 6; i++) P.push(at(cylY(0.27, 0.12, c.cream, 14), x, 0.36 + i * 0.3, 0.12)); }
  [[0.46, c.teal, c.tealHi], [1.0, c.vio, c.vioHi], [1.54, c.cop, c.copHi]].forEach(([y, a, b]) => P.push(box(-1.45, 1.45, y - 0.13, y + 0.13, -0.32, -0.1, a), box(-1.45, 1.45, y + 0.13, y + 0.18, -0.34, -0.08, b)));
  const run = [0.46, 1.0, 1.54].map((y) => { const g = quiet(box(-0.16, 0.16, y - 0.07, y + 0.07, -0.36, -0.32, c.lit)); P.push(g); return g; });
  return { obj: group(P), tick: (t) => run.forEach((g, i) => { g.position.x = (i % 2 ? -1 : 1) * (mod(t * (0.7 + 0.25 * i) + i, 2.6) - 1.3); }) };
});

// The probe: a needle comes down on a pad; its lamp says whether the pad answers.
def('cm-probe', 'Needle on an arm', 'Wafer Microprobe', 'A needle on a jointed arm, finer than a hair in life. It comes down on a contact of a finished chip, and the lamp says whether something is alive there. So the bad ones are found before they are cut out.', ({ M }) => {
  const c = pal(M), P = [box(-1.6, -0.3, 0, 0.34, -0.42, 0.42, c.dark), box(-1.5, -0.4, 0.34, 0.42, -0.34, 0.34, c.copLo), at(cylY(0.15, 1.1, c.cream), -1.0, 0.95, -0.1), box(0.35, 1.65, 0, 0.56, -0.45, 0.45, c.vio), box(0.42, 1.58, 0.56, 0.68, -0.4, 0.4, c.tealHi)];
  for (const x of [0.62, 1.0, 1.38]) P.push(box(x - 0.1, x + 0.1, 0.68, 0.76, -0.2, 0.0, c.copHi)); const on = at(ball(0.15, c.lit), -1.35, 0.56, -0.2), off = at(ball(0.15, c.copLo), -1.35, 0.56, -0.2); P.push(on, off);
  const arm = at(group(at(ball(0.2, c.cop), 0, 0, 0), rod([0, 0, 0], [1.5, 0.28, 0], 0.1, c.copHi), at(ball(0.14, c.cop), 1.5, 0.28, 0), rod([1.5, 0.28, 0], [2.0, -0.76, 0], 0.07, c.cream)), -1.0, 1.52, -0.1); P.push(arm);
  return { obj: group(P), tick: (t) => { const u = mod(t / 3.4, 1), k = smooth(0.1, 0.3, u) * (1 - smooth(0.7, 0.9, u)); arm.rotation.z = 0.16 * (1 - k); const hit = k > 0.95; on.visible = hit; off.visible = !hit; } };
});

// Polishing: a wafer pressed face down on a turning pad.
def('cm-cmp', 'Polishing table', 'Planarizing Platen', 'A heavy round table with a teal pad turns, and an arm presses a wafer face down on to it. After every layer of metal the chip is ground flat like this; without it the next layer would stand on hills.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.95, 0.24, c.dark, 20), 0, 0.12, 0), at(cylY(0.5, 0.5, c.vio, 16), 0, 0.46, 0), at(cylY(1.5, 0.22, c.cream, 32), 0, 0.8, 0)], pad = group(at(cylY(1.42, 0.08, c.teal, 32), 0, 0.95, 0)); for (let i = 0; i < 4; i++) { const g = box(-1.36, 1.36, 0.985, 1.005, -0.045, 0.045, c.tealHi); g.rotation.y = i * PI / 4; pad.add(quiet(g)); } P.push(pad);
  P.push(box(1.35, 1.72, 0, 1.6, 0.25, 0.65, c.copLo)); const arm = group(box(-1.15, 0.12, -0.11, 0.11, -0.12, 0.12, c.cop), at(cylY(0.1, 0.55, c.copHi, 10), -0.95, -0.2, 0), at(cylY(0.56, 0.2, c.copHi, 22), -0.95, -0.46, 0), at(cylY(0.5, 0.1, c.vioHi, 22), -0.95, -0.6, 0)); P.push(at(arm, 1.52, 1.66, 0.45)); arm.rotation.y = 0.3;
  return { obj: group(P), tick: (t) => { pad.rotation.y = t * 0.8; arm.rotation.y = 0.24 + 0.16 * Math.sin(t * 0.7); } };
});

// The reticle: a quartz plate in a frame on an easel, the pattern of the chip on it.
def('cm-mask', 'Glass plate on an easel', 'Quartz Reticle', 'A plate of quartz glass in a dark frame, standing on an easel like a painting. Its lines are the wires of the chip: light is sent through it, and what is drawn here is printed small, a million times over.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0.42, 0.58, -0.3, 0.1, c.copLo), rod([-0.8, 0, -0.35], [-0.3, 2.2, 0.12], 0.07, c.cop), rod([0.8, 0, -0.35], [0.3, 2.2, 0.12], 0.07, c.cop), rod([0, 0, 0.9], [0, 2.1, 0.12], 0.07, c.copLo)], y0 = 0.58, y1 = 2.12;
  P.push(box(-0.82, 0.82, y0 + 0.1, y1 - 0.1, -0.16, -0.08, c.glass)); for (const [a, b, d, e] of [[-0.95, 0.95, y0, y0 + 0.13], [-0.95, 0.95, y1 - 0.13, y1], [-0.95, -0.82, y0, y1], [0.82, 0.95, y0, y1]]) P.push(box(a, b, d, e, -0.22, -0.04, c.dark));
  for (const [a, b, d, e] of [[-0.62, -0.5, 0.86, 1.86], [-0.5, 0.1, 1.74, 1.86], [-0.02, 0.1, 1.3, 1.74], [-0.3, 0.6, 0.86, 0.98], [0.32, 0.6, 1.2, 1.5], [0.32, 0.44, 1.5, 1.86], [-0.3, -0.18, 0.98, 1.45]]) P.push(quiet(box(a, b, d, e, -0.18, -0.16, c.dark)));
  const gl = quiet(flat([[-0.1, y0 + 0.13], [0.06, y0 + 0.13], [0.3, y1 - 0.13], [0.14, y1 - 0.13]], -0.2, -0.185, c.lit)); P.push(gl);
  return { obj: group(P), tick: (t) => { const u = mod(t / 5, 1); gl.position.x = -0.6 + 1.1 * smooth(0.1, 0.45, u); gl.visible = u > 0.1 && u < 0.45; } };
});

// The capacitor: two plates, glass between them; charge gathers on both sides and never crosses.
def('cm-capacitor', 'Two plates and a slab', 'Dielectric Sandwich', 'Two copper plates with a slab of glowing glass between them. Charge climbs both plates and waits, since the glass lets none of it through; then it all runs off at once. Chips are full of these, some on purpose.', ({ M }) => {
  const c = pal(M), P = [box(-1.25, 1.25, 0, 0.36, -0.6, 0.6, c.dark), box(-1.15, 1.15, 0.36, 0.46, -0.5, 0.5, c.vio)]; const slab = box(-0.32, 0.32, 0.46, 1.86, -0.42, 0.42, c.glass); P.push(slab);
  for (const s of [-1, 1]) P.push(box(Math.min(s * 0.36, s * 0.62), Math.max(s * 0.36, s * 0.62), 0.46, 2.05, -0.5, 0.5, c.cop), box(Math.min(s * 0.34, s * 0.64), Math.max(s * 0.34, s * 0.64), 2.05, 2.13, -0.52, 0.52, c.copHi), box(Math.min(s * 0.62, s * 1.05), Math.max(s * 0.62, s * 1.05), 0.46, 0.66, -0.16, 0.16, c.cream));
  const pip = []; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const g = quiet(box(s * 0.49 - 0.08, s * 0.49 + 0.08, 0.62 + i * 0.27, 0.78 + i * 0.27, -0.55, -0.5, c.lit)); P.push(g); pip.push([g, i]); }
  return { obj: group(P), tick: (t) => { const u = mod(t / 4.5, 1), n = u < 0.8 ? u / 0.8 * 6 : 6 * (1 - (u - 0.8) / 0.1); for (const [g, i] of pip) g.visible = i < n - 0.5; } };
});

// The metal stack: columns and rails crossing, a cream via at every crossing.
def('cm-viatower', 'Lattice of rails', 'Metal Manhattan', 'A tower of wires: violet columns, copper rails, and a pale plug wherever one is joined to another. Seen from a chip, this is what hangs overhead: many storeys of streets, and only the plugs lead from one to the next.', ({ M }) => {
  const c = pal(M), P = [box(-1.35, 1.35, 0, 0.18, -0.6, 0.6, c.dark)], X = [-0.96, -0.32, 0.32, 0.96], Y = [0.5, 0.98, 1.46, 1.94]; for (const z of [-0.36, 0.36]) for (const x of X) P.push(box(x - 0.1, x + 0.1, 0.18, 2.2, z - 0.09, z + 0.09, c.vio));
  Y.forEach((y, i) => { for (const z of [-0.36, 0.36]) P.push(box(-1.3, 1.3, y - 0.07, y + 0.07, z - 0.18, z - 0.05, i % 2 ? c.cop : c.copHi)); for (const x of [-1.2, 1.2]) P.push(box(x - 0.06, x + 0.06, y - 0.06, y + 0.06, -0.45, 0.4, c.teal)); for (const x of X) P.push(quiet(box(x - 0.07, x + 0.07, y - 0.07, y + 0.07, -0.58, -0.54, c.cream))); });
  const s = quiet(box(-0.11, 0.11, -0.11, 0.11, -0.66, -0.56, c.lit)); P.push(s); const way = [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2], [2, 2], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1]];
  return { obj: group(P), tick: (t) => { const u = t * 1.6, n = Math.floor(u), k = smooth(0.3, 1, u - n), [a, b] = way[mod(n, 12)], [d, e] = way[mod(n + 1, 12)]; s.position.x = X[a] + (X[d] - X[a]) * k; s.position.y = Y[b] + (Y[e] - Y[b]) * k; } };
});

const LOW = ['cm-void', 'cm-probe', 'cm-tub', 'cm-finfet'], TALL = ['cm-busbar', 'cm-cmp', 'cm-mask', 'cm-capacitor', 'cm-viatower'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'gateN', mount: 'floor', at: [-5.55, 5.02, 15.7], yaw: 5, scale: 1.02, label: 'on the copper ledge at the left', only: LOW },
  { id: 'gateP', mount: 'floor', at: [5.85, 5.02, 15.7], yaw: -5, scale: 1.02, label: 'on the copper ledge at the right', only: LOW },
  { id: 'left', mount: 'floor', at: [-4.15, 0, 9.0], yaw: 16, scale: 0.86, label: 'before the wells at the left', only: TALL },
  { id: 'right', mount: 'floor', at: [6.9, 0, 9.2], yaw: -18, scale: 0.86, label: 'before the wells at the right', only: TALL },
  { id: 'near', mount: 'floor', at: [2.9, 0, 7.4], yaw: -14, label: 'on the bare floor, right of the middle', mix: false, prefer: [...LOW, ...TALL] },
];
}

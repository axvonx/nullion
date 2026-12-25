// EPT's props as three.js objects in the museum hall (ept/z5-3t, the case in the case). The game's own prop types (src/layers/ept.ts, their Field Manual entries), each the same thing as its 2D drawing, built as large
// as museum furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// The hall has four teals and nothing else, so a prop is told by its outline and by one lit part: dark iron and stone, a pale edge, a lamp.
// The shot: eye 10.4 m at x 0, z -10.6, looking 27 degrees down, lens 240: tops show as much as fronts. The big case's lowest step begins at z 1.6 (x -7.4 to 7.4); the small cases stand at x +-10.6 from z 6;
// the floor before the step is seen from z -0.7. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'ept/z5-3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const lathe = (pts, m, seg = 24) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); // a turned thing: [radius, height] from the bottom up
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const quiet = (o) => { o.traverse((m) => { m.userData.noShadow = true; }); return o; };
const pal = (M) => ({ stone: M('conc', { colour: '#1c9c8e', fill: 0.19 }), stoneHi: M('conc', { colour: '#6cd0c0', fill: 0.21 }), stoneLo: M('stone', { colour: '#0e5a50', fill: 0.21 }), iron: M('steel', { colour: '#0e5650', fill: 0.22 }), steel: M('steel', { colour: '#2aa394', fill: 0.19 }), steelHi: M('steel', { colour: '#8ce4d4', fill: 0.21 }),
  wood: M('wood', { colour: '#13695e', fill: 0.21 }), woodHi: M('wood', { colour: '#1f9a8b', fill: 0.21 }), brass: M('brass', { colour: '#48b4a4', fill: 0.21 }), brassHi: M('brass', { colour: '#a0fcec', fill: 0.22 }), dark: M('stone', { colour: '#000c0c', fill: 0 }), paper: M('lamp', { colour: '#a0fcec', fill: 0.5 }), lit: M('lamp', { colour: '#ffffff', emissive: '#a0fcec' }), dim: M('steel', { colour: '#146a60', fill: 0.19 }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'ept', name, game, mount: 'floor', how, build: (kit) => { const o = build(kit); o.tick?.(0); return o; } }); // posed before it is measured

// The table walk: the 2D drawing's solid stone staircase, a lantern on its lowest step. A light goes down it, step by step, to the lantern.
def('ept-walker', 'Stone steps with a lantern', 'Page Walker', 'Four stone steps down to a lantern. To find one page the processor goes through four tables, each telling it where the next one is; only the last knows the place.', ({ M }) => {
  const c = pal(M), P = [], W = 0.62, edges = [];
  for (let n = 0; n < 4; n++) { const x0 = -1.24 + n * W, y = 2.0 - n * 0.5; P.push(box(x0, x0 + W, 0, y - 0.1, -0.5, 0.5, n % 2 ? c.stone : c.stoneLo), box(x0 - 0.03, x0 + W + 0.03, y - 0.1, y, -0.55, 0.53, c.stoneHi)); if (n < 3) { const e = quiet(box(x0 + 0.1, x0 + W - 0.1, y - 0.32, y - 0.18, -0.54, -0.5, c.lit)), d = box(x0 + 0.1, x0 + W - 0.1, y - 0.32, y - 0.18, -0.53, -0.5, c.dark); edges.push(e); P.push(e, d); } }
  const x = 0.93, y = 0.5, L = [at(cylY(0.2, 0.07, c.iron, 12), x, y + 0.035, -0.1), at(cylY(0.2, 0.06, c.iron, 12), x, y + 0.56, -0.1), at(cylY(0.2, 0.18, c.brassHi, 12, 0.05), x, y + 0.68, -0.1)]; for (let k = 0; k < 4; k++) { const a = PI / 4 + k * PI / 2; L.push(rod([x + 0.17 * Math.cos(a), y + 0.05, -0.1 + 0.17 * Math.sin(a)], [x + 0.17 * Math.cos(a), y + 0.55, -0.1 + 0.17 * Math.sin(a)], 0.025, c.iron, 6)); }
  const flame = quiet(at(cylY(0.12, 0.38, c.lit, 12), x, y + 0.28, -0.1)), cold = at(cylY(0.115, 0.37, c.dim, 12), x, y + 0.28, -0.1), hoop = at(new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 6, 16, PI), c.brassHi), x, y + 0.76, -0.1); P.push(...L, flame, cold, hoop);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5); edges.forEach((e, i) => { e.visible = u >= i * 0.6 && u < i * 0.6 + 0.75; }); flame.visible = u >= 1.8; cold.visible = !flame.visible; } };
});

// Two levels: the 2D drawing's sorting cabinet on four stubby feet, two tiers of three holes, one parcel that glows. Letters in the others.
def('ept-pigeonhole', 'Sorting cabinet, two tiers', 'Two-Level Mail Sorter', 'A cabinet with two rows of pigeonholes, and one lit parcel. The guest looks an address up in its own row, and the machine looks the answer up again in the one below.', ({ M }) => {
  const c = pal(M), X = 1.2, P = [], y0 = 0.3, y1 = 2.1, H = 0.74; for (const x of [-1.02, 1.02]) for (const z of [-0.3, 0.3]) P.push(box(x - 0.12, x + 0.12, 0, y0, z - 0.1, z + 0.1, c.iron));
  P.push(box(-X + 0.02, X - 0.02, y0 + 0.02, y1 - 0.02, 0.3, 0.43, c.dark), box(-X, X, y0, y0 + 0.12, -0.42, 0.45, c.woodHi), box(-X, X, y0 + 0.84, y0 + 0.96, -0.42, 0.45, c.woodHi), box(-X - 0.07, X + 0.07, y1 - 0.12, y1, -0.5, 0.48, c.stoneHi)); for (let k = 0; k < 4; k++) { const x = -X + 0.06 + k * (2 * X - 0.12) / 3; P.push(box(x - 0.06, x + 0.06, y0 + 0.12, y1 - 0.12, -0.42, 0.45, c.woodHi)); }
  const hole = (i, r) => [-X + 0.06 + (i + 0.5) * (2 * X - 0.12) / 3, y0 + 0.12 + r * 0.84]; const letters = (i, r, n) => { const [x, y] = hole(i, r); for (let k = 0; k < n; k++) P.push(box(x - 0.24 + k * 0.03, x + 0.2 + k * 0.03, y + k * 0.09, y + 0.06 + k * 0.09, -0.34, 0.1, k % 2 ? c.steel : c.steelHi)); }; letters(0, 1, 3); letters(1, 0, 2); letters(0, 0, 1); letters(1, 1, 1);
  const ps = [[2, 1], [2, 0]].map(([i, r]) => { const [x, y] = hole(i, r), g = group(quiet(box(x - 0.24, x + 0.24, y, y + 0.44, -0.4, 0.05, c.lit)), box(x - 0.05, x + 0.05, y - 0.001, y + 0.45, -0.42, 0.06, c.iron), box(x - 0.245, x + 0.245, y + 0.18, y + 0.25, -0.415, 0.055, c.iron)); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 6); ps[0].visible = u < 2.6; ps[1].visible = u >= 2.6; } }; // looked up in the upper row, then in the lower
});

// DMA remapping: the 2D drawing's switch stand, a slotted plate on a post on a base, a long lever with a weight. The lever goes over and the plate turns.
def('ept-switchstand', 'Switch stand with a slotted plate', 'DMA Switchstand', 'A railway switch stand. A card in a slot writes straight into memory by itself, so every address it uses is switched onto a track it was given, away from everybody else.', ({ M }) => {
  const c = pal(M), P = [box(-1.05, 1.05, 0, 0.12, -0.55, 0.5, c.iron), box(-0.92, 0.92, 0.12, 0.2, -0.42, 0.38, c.steel), at(cylY(0.3, 0.42, c.iron, 12, 0.18), 0, 0.41, 0), at(cylY(0.09, 1.3, c.steelHi, 12), 0, 1.1, 0)]; for (const x of [-0.85, 0.85]) for (const z of [-0.42, 0.38]) P.push(at(cylY(0.07, 0.08, c.brassHi, 6), x, 0.24, z * 0.75));
  const S = group(box(-0.62, 0.62, -0.42, 0.42, -0.05, 0.05, c.steelHi), box(-0.54, 0.54, -0.34, 0.34, -0.065, 0.065, c.iron)); for (const y of [-0.2, 0, 0.2]) S.add(box(-0.42, 0.42, y - 0.05, y + 0.05, -0.08, 0.08, c.brassHi)); S.add(at(cylY(0.12, 0.14, c.brass, 12, 0.05), 0, 0.49, 0)); at(S, 0, 1.98, 0); P.push(S);
  const lev = group(rod([0, 0, 0], [0, 1.05, 0], 0.055, c.steelHi, 8), at(cylZ(0.21, 0.2, c.brassHi, 18), 0, 0.92, 0), at(cylZ(0.1, 0.22, c.iron, 14), 0, 0.92, 0), at(cylZ(0.14, 0.18, c.iron, 14), 0, 0, 0)); at(lev, 0, 0.55, -0.34); P.push(lev);
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), k = smooth(1.5, 2.1, u) * (1 - smooth(5, 5.6, u)); lev.rotation.z = -1.0 + 2.0 * k; S.rotation.y = 0.12 + 0.95 * k; } };
});

// Posted interrupts: the 2D drawing's dispatch canister lying in its cradle, a pale ring round its middle; as long as a barrel. The ring lights when something is waiting inside.
def('ept-canister', 'Dispatch canister in its cradle', 'Interrupt Canister', 'A tube-post canister in a cradle. When its band lights, a message for a guest is waiting inside, and the guest gets it without anybody having to stop the machine.', ({ M }) => {
  const c = pal(M), Y = 0.92, R = 0.52, P = []; for (const x of [-0.72, 0.72]) P.push(flat([[-0.62, 0], [0.62, 0], [0.62, 0.14], [0.5, 0.7], [0.28, 0.46], [-0.28, 0.46], [-0.5, 0.7], [-0.62, 0.14]], -0.09, 0.09, c.iron)); P.forEach((m, i) => { m.rotation.y = PI / 2; at(m, i ? 0.72 : -0.72, 0, 0); }); P.push(box(-0.72, 0.72, 0.08, 0.2, -0.08, 0.08, c.iron));
  P.push(at(cylX(R, 2.0, c.steel, 24), 0, Y, 0)); for (const s of [-1, 1]) P.push(at(cylX(R + 0.07, 0.2, c.brassHi, 24), s * 1.02, Y, 0), at(cylX(R * 0.72, 0.1, c.brass, 24), s * 1.16, Y, 0)); for (const x of [-0.5, 0.5]) P.push(at(cylX(R + 0.025, 0.07, c.iron, 24), x, Y, 0));
  P.push(at(cylX(R + 0.03, 0.46, c.dim, 24), 0, Y, 0)); const on = quiet(at(cylX(R + 0.045, 0.34, c.lit, 24), 0, Y, 0)); P.push(on, box(-0.12, 0.12, Y + R - 0.02, Y + R + 0.2, -0.05, 0.05, c.iron), box(-0.3, 0.3, Y + R + 0.18, Y + R + 0.27, -0.07, 0.07, c.brassHi));
  return { obj: group(P), tick: (t) => { const u = mod(t, 5.5); on.visible = u > 1.4 && (u > 2.4 || mod(u, 0.4) < 0.2); } };
});

// The fault log: the 2D drawing's register with two spools and a strip of notched tape. Here on a tall stand; one reel is full and high, the other small and low, so that they are reels and not eyes.
def('ept-fault-reel', 'Tape register on a stand', 'Fault Tape Reel', 'A register that prints on paper tape. Each time a device reaches for memory it was not given, the reach is stopped and one more line is punched here.', ({ M }) => {
  const c = pal(M), P = [box(-0.85, 0.85, 0, 0.14, -0.5, 0.45, c.iron), box(-0.62, -0.46, 0.14, 1.1, -0.05, 0.11, c.steel), box(0.46, 0.62, 0.14, 1.1, -0.05, 0.11, c.steel), box(-0.95, 0.95, 1.02, 1.2, -0.42, 0.42, c.woodHi), box(-0.85, 0.85, 1.2, 1.42, -0.26, 0.34, c.wood), box(-0.9, 0.9, 1.4, 1.46, -0.3, 0.38, c.stoneHi)];
  const reel = (r, m) => { const g = group(at(cylZ(r, 0.05, c.steelHi, 28), 0, 0, -0.12), at(cylZ(r * 0.86, 0.2, m, 28), 0, 0, 0), at(cylZ(r, 0.05, c.steel, 28), 0, 0, 0.12), at(cylZ(0.09, 0.36, c.iron, 12), 0, 0, 0)); for (let k = 0; k < 3; k++) { const a = k * 2 * PI / 3; g.add(rod([0, 0, -0.16], [Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, -0.16], 0.04, c.iron, 6)); } return g; };
  const A = at(reel(0.56, c.paper), -0.32, 2.04, 0.05), B = at(reel(0.26, c.dim), 0.58, 1.74, 0.05); P.push(A, B, box(-0.4, -0.24, 1.4, 2.1, 0.22, 0.32, c.iron), box(0.52, 0.64, 1.4, 1.8, 0.22, 0.32, c.iron));
  // the tape: out of the machine's lip over the table's edge, down to the floor, notches running along it
  P.push(box(-0.2, 0.5, 1.22, 1.3, -0.5, -0.26, c.brassHi), box(-0.03, 0.33, 0.14, 1.24, -0.5, -0.47, c.paper), box(-0.03, 0.33, 0.14, 0.18, -0.62, -0.47, c.paper)); const N = Array.from({ length: 6 }, (_, i) => { const b = quiet(box(i % 3 ? 0.03 : 0.12, i % 2 ? 0.14 : 0.26, -0.035, 0.035, -0.52, -0.5, c.dark)); P.push(b); return b; });
  return { obj: group(P), tick: (t) => { const s = Math.floor(t / 0.8) + smooth(0.5, 0.8, mod(t, 0.8)); A.rotation.z = s * 0.35; B.rotation.z = s * 0.75; N.forEach((b, i) => { b.position.y = 1.16 - mod(i * 0.17 + s * 0.17, 1.02); }); } };
});

// The cached answer: the 2D drawing's wooden-handled stamp over its pad, on a pedestal. It comes down and leaves its mark.
def('ept-tlb-stamp', 'Rubber stamp on a pedestal', 'Cached Address Stamp', 'A big rubber stamp over its pad. Looking an address up takes many steps, so the answer is kept, and next time it is simply stamped.', ({ M }) => {
  const c = pal(M), P = [box(-0.78, 0.78, 0, 0.14, -0.52, 0.52, c.stoneLo), box(-0.6, 0.6, 0.14, 0.78, -0.38, 0.38, c.stone), box(-0.86, 0.86, 0.78, 0.92, -0.58, 0.58, c.stoneHi), box(-0.74, 0.74, 0.92, 1.0, -0.48, 0.48, c.iron), box(-0.64, 0.64, 1.0, 1.02, -0.4, 0.4, c.dark)];
  const mark = quiet(group(box(-0.4, 0.4, 1.02, 1.035, -0.3, -0.22, c.lit), box(-0.4, 0.4, 1.02, 1.035, 0.16, 0.24, c.lit), box(-0.4, -0.32, 1.02, 1.035, -0.22, 0.16, c.lit), box(0.32, 0.4, 1.02, 1.035, -0.22, 0.16, c.lit), box(-0.2, 0.2, 1.02, 1.035, -0.08, 0.02, c.lit))); P.push(mark); for (const x of [-0.45, 0.45]) P.push(at(cylY(0.035, 1.2, c.steelHi, 8), x, 1.6, 0.0), at(ball(0.07, c.brassHi), x, 2.22, 0.0)); // the two rods it slides on
  const S = group(box(-0.5, 0.5, 0, 0.1, -0.33, 0.33, c.iron), box(-0.54, 0.54, 0.1, 0.32, -0.37, 0.37, c.woodHi), at(lathe([[0.15, 0], [0.13, 0.12], [0.1, 0.3], [0.16, 0.42], [0.25, 0.54], [0.27, 0.66], [0.2, 0.8], [0, 0.86]], c.brassHi, 18), 0, 0.32, 0)); P.push(S);
  return { obj: group(P), tick: (t) => { const u = mod(t, 4.5), d = smooth(1.6, 1.85, u) * (1 - smooth(2.3, 3, u)); at(S, 0, 1.03 + 0.46 * (1 - d), 0); mark.visible = u > 1.85 || u < 0.9; } };
});

// The root pointer: the 2D drawing's square iron plaque, a rivet in each corner, a keyhole in its middle with light behind it. On a stand like a museum's label.
def('ept-root-plaque', 'Plaque with a lit keyhole', 'Root Pointer Plaque', 'An iron plaque with one keyhole. Every guest has a first table that leads to all its others; this is the one place that says where that table is.', ({ M }) => {
  const c = pal(M), P = [box(-0.7, 0.7, 0, 0.14, -0.45, 0.45, c.stoneLo), box(-0.5, 0.5, 0.14, 0.24, -0.32, 0.32, c.stoneHi), box(-0.13, 0.13, 0.24, 1.0, 0.0, 0.2, c.steel)], G = group(box(-0.88, 0.88, -0.78, 0.78, -0.02, 0.12, c.steelHi), box(-0.78, 0.78, -0.68, 0.68, -0.08, -0.02, c.iron), box(-0.5, 0.5, -0.5, 0.5, -0.12, -0.08, c.steel));
  for (const x of [-0.65, 0.65]) for (const y of [-0.55, 0.55]) G.add(at(cylZ(0.08, 0.06, c.brassHi, 8), x, y, -0.1)); const keyhole = (m, z0, z1, k) => group(at(cylZ(0.17 * k, z1 - z0, m, 18), 0, 0.12, -(z0 + z1) / 2 * -1), flat([[-0.07 * k, 0.1], [0.07 * k, 0.1], [0.15 * k, -0.34 * k], [-0.15 * k, -0.34 * k]], z0, z1, m));
  G.add(keyhole(c.dark, -0.14, -0.12, 1.35)); const on = quiet(keyhole(c.lit, -0.16, -0.14, 1)), off = keyhole(c.brass, -0.155, -0.14, 1); G.add(on, off); G.rotation.x = 0.2; at(G, 0, 1.72, 0.02); P.push(G);
  return { obj: group(P), tick: (t) => { on.visible = mod(t, 6) > 1.2; off.visible = !on.visible; } };
});

// Two address spaces: the 2D layer's twin-towered gatehouse with a catwalk between, as a museum's model on its base. A lamp crosses from one tower to the other.
def('ept-matrix', 'Model of a twin-towered gate', 'Translation Matrix', 'A model of two towers with one bridge between them. On one side stand the addresses a guest believes in, on the other the real ones, and everything crosses here.', ({ M }) => {
  const c = pal(M), P = [box(-1.32, 1.32, 0, 0.22, -0.55, 0.55, c.woodHi), box(-1.24, 1.24, 0.22, 0.3, -0.48, 0.48, c.stoneHi)], y0 = 0.3;
  for (const [s, h] of [[-1, 1.72], [1, 1.45]]) { const x = s * 0.82, w = 0.36; P.push(box(x - w, x + w, y0, y0 + h, -0.34, 0.34, c.stone), box(x - w - 0.05, x + w + 0.05, y0 + h, y0 + h + 0.1, -0.39, 0.39, c.stoneHi)); for (const q of [-1, 0, 1]) for (const z of [-0.3, 0.3]) P.push(box(x + q * 0.31 - 0.09, x + q * 0.31 + 0.09, y0 + h + 0.1, y0 + h + 0.26, z - 0.08, z + 0.08, c.stoneHi)); for (let k = 0; k < 3; k++) P.push(box(x - 0.07, x + 0.07, y0 + 0.22 + k * 0.42, y0 + 0.46 + k * 0.42, -0.36, -0.33, c.dark)); }
  P.push(box(-0.48, 0.48, y0 + 0.92, y0 + 1.04, -0.2, 0.2, c.steelHi)); for (const x of [-0.36, -0.12, 0.12, 0.36]) P.push(box(x - 0.02, x + 0.02, y0 + 1.04, y0 + 1.22, -0.2, -0.16, c.steelHi)); P.push(box(-0.48, 0.48, y0 + 1.2, y0 + 1.24, -0.21, -0.15, c.steelHi));
  P.push(flat([[-0.46, y0], [-0.46, y0 + 0.7], [-0.24, y0 + 0.86], [0.24, y0 + 0.86], [0.46, y0 + 0.7], [0.46, y0]], 0.0, 0.1, c.dark)); const lamp = quiet(at(ball(0.13, c.lit), 0, y0 + 1.36, 0)); P.push(lamp);
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), k = smooth(0.4, 2.4, u) - smooth(3.4, 5.4, u); lamp.position.x = -0.42 + 0.84 * k; } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order: two on the dark floor beside the big case, two before its steps.
const LOW = ['ept-canister', 'ept-tlb-stamp', 'ept-root-plaque', 'ept-walker', 'ept-switchstand'], TALL = ['ept-fault-reel', 'ept-pigeonhole', 'ept-matrix', 'ept-switchstand', 'ept-walker'], ALL = [...new Set([...LOW, ...TALL])];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'west', mount: 'floor', at: [-9.0, 0, 3.7], yaw: 14, scale: 0.84, label: 'left of the big case', only: TALL },
  { id: 'east', mount: 'floor', at: [9.0, 0, 3.7], yaw: -14, scale: 0.84, label: 'right of the big case', only: TALL },
  { id: 'step-west', mount: 'floor', at: [-4.3, 0, 1.0], yaw: 10, scale: 0.8, label: 'before the steps, left', only: LOW },
  { id: 'step-east', mount: 'floor', at: [4.3, 0, 1.0], yaw: -10, scale: 0.8, label: 'before the steps, right', only: LOW },
  { id: 'near', mount: 'floor', at: [-3.4, 0, 0.3], yaw: 10, label: 'on the floor before the case', mix: false, prefer: ALL }, // seen alone only
];
}

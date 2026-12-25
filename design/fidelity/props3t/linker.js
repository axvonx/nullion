// Linker's props as three.js objects in the transmission house after dusk (linker/z6-3t, the shot from behind the symbol tank). The game's own prop types (src/layers/linker.ts, their Field Manual entries), each the same
// thing as its 2D drawing, built as large as shop furniture (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face
// (owner, 2026-12-24). Black bakelite, brass, walnut and steel, with one bright yellow part each, as in the 2D drawings: the part you would move.
// The shot: eye at (-0.02, 1.5, 2.03), turned 48 degrees to the right (yaw 0.84), f 100, centre (150, 84). With d = 0.745 (x + 0.02) + 0.667 (z - 2.03) and l = 0.667 (x + 0.02) - 0.745 (z - 2.03): screen x = 150 + 100 l / d,
// y = 84 + 100 (1.5 - y) / d. The tank's plinth: x -0.7 to 2.5, z 4.2 to 7.4, top 0.72, the tank 1.28 round (0.9, 5.8); the red machine x 4.45 to 6.05, z 3 to 4; the switchboards' desk from x 5.75, z 1.75 to 4.25; right wall at x 7,
// its iron dado at 6.9 up to 1.0; the sign on the picture x 200 to 280, y 18 to 61. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'linker/z6-3t', PI = Math.PI;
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
const pal = (M) => ({ black: M('ink', { colour: '#2a2630', fill: 0.3 }), blackHi: M('ink', { colour: '#4a4654', fill: 0.3 }), wood: M('wood', { colour: '#8a5228', fill: 0.2 }), woodHi: M('wood', { colour: '#b87c40', fill: 0.2 }), woodLo: M('wood', { colour: '#54301a', fill: 0.2 }),
  steel: M('stone', { colour: '#8a929e', fill: 0.24, phong: true, shininess: 60 }), steelHi: M('stone', { colour: '#b8c0c8', fill: 0.26 }), iron: M('iron', { colour: '#4c5464', fill: 0.26 }), brass: M('brass', { colour: '#c08a2c', fill: 0.24, phong: true, shininess: 60 }), brassHi: M('brass', { colour: '#e8b848', fill: 0.26 }), copper: M('belt', { colour: '#d0703c', fill: 0.3, phong: true, shininess: 70 }),
  yellow: M('lamp', { colour: '#f4cc3c', fill: 0.42 }), blue: M('enam', { colour: '#2f6288', fill: 0.34 }), teal: M('tlamp', { colour: '#2f9c94', fill: 0.32 }), orange: M('belt', { colour: '#dc7a34', fill: 0.3 }), cream: M('cord', { colour: '#d8cca4', fill: 0.26 }), red: M('lead', { colour: '#b03c2c', fill: 0.3 }) });
const def = (id, name, game, how, mount, build) => P3.def(id, { layer: 'linker', name, game, mount, how, build });

// The ELF header: the 2D drawing's upright steel canister on a flat base, a blue riveted collar round its top, a brass clasp on the front.
def('ld-elf-canister', 'Steel canister with a blue collar', 'ELF Header Canister', 'A steel dispatch canister, as tall as a man, with a riveted blue collar and a brass clasp. Every program file on Linux starts with such a collar: a short header that says what is inside and where.', 'floor', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.62, 0.14, c.iron, 28), 0, 0.07, 0), at(cylY(0.55, 0.08, c.steelHi, 28), 0, 0.18, 0), lathe([[0, 0.2], [0.46, 0.2], [0.46, 1.32], [0, 1.32]], c.steel, 28)];
  for (const y of [0.45, 1.02]) P.push(at(cylY(0.475, 0.05, c.steelHi, 28), 0, y, 0)); // two ribs
  P.push(at(cylY(0.53, 0.32, c.blue, 28), 0, 1.44, 0), lathe([[0.5, 1.6], [0.44, 1.66], [0.4, 1.78], [0.2, 1.86], [0, 1.87]], c.steelHi, 28)); for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI + 0.26; P.push(at(ball(0.042, c.cream), Math.sin(a) * 0.53, 1.51, -Math.cos(a) * 0.53)); }
  const h = ring(0.17, 0.04, c.brass, PI); P.push(at(h, 0, 1.85, 0)); // the handle on its lid
  P.push(box(-0.13, 0.13, 1.12, 1.58, -0.6, -0.42, c.brass), box(-0.19, 0.19, 1.34, 1.46, -0.65, -0.5, c.brassHi), at(cylZ(0.05, 0.06, c.black, 12), 0, 1.2, -0.6)); // the clasp and its keyhole
  P.push(box(-0.25, 0.25, 0.58, 0.9, -0.5, -0.4, c.cream)); for (const [i, w] of [0.34, 0.22].entries()) P.push(box(-0.18, -0.18 + w, 0.78 - i * 0.12, 0.83 - i * 0.12, -0.52, -0.5, c.blue)); // its label
  return group(P);
});

// The procedure linkage table: the 2D drawing's bakelite block with two brass binding posts and a copper bar that arches from one to the other.
def('ld-plt-jumper', 'Copper jumper on two posts', 'PLT Jump-Jack', 'A black terminal block with two brass posts and a copper bar that jumps from one to the other. A call to a library function lands on the first post, and the bar takes it to where the function really is.', 'floor', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.12, -0.42, 0.42, c.wood), box(-0.85, 0.85, 0.12, 0.5, -0.34, 0.34, c.black), box(-0.78, 0.78, 0.5, 0.56, -0.28, 0.28, c.blackHi)], X = 0.56, Y = 0.96;
  for (const x of [-X, X]) P.push(at(cylY(0.17, 0.08, c.brassHi, 6), x, 0.6, 0), at(cylY(0.085, 0.44, c.brass, 14), x, 0.8, 0), at(cylY(0.15, 0.12, c.brass, 16), x, 0.76, 0));
  P.push(box(-0.5, 0.5, 0.24, 0.38, -0.36, -0.34, c.cream)); for (const x of [-0.3, 0, 0.3]) P.push(box(x - 0.08, x + 0.08, 0.28, 0.34, -0.375, -0.36, c.black)); // the plate
  const arc = ring(X, 0.075, c.copper, PI), arm = group(at(arc, X, 0, 0), at(cylY(0.13, 0.12, c.copper, 14), 0, 0.0, 0), at(cylY(0.13, 0.12, c.copper, 14), 2 * X, 0, 0), at(cylY(0.05, 0.16, c.yellow, 10), 0, 0.12, 0), at(ball(0.1, c.yellow), X, X, 0)); at(arm, -X, Y + 0.05, 0); P.push(arm); // it turns on the left post
  const spark = at(ball(0.13, M('lamp', { colour: '#fff4b0', emissive: '#ffd860' })), X, Y + 0.14, -0.02); spark.userData.noShadow = true; P.push(spark);
  return { obj: group(P), tick: (t) => { const u = mod(t, 5), up = smooth(0.6, 1.3, u) * (1 - smooth(2.6, 2.85, u)); arm.rotation.z = 0.62 * up; spark.visible = u > 2.82 && u < 3.1; } };
});

// Relocation: the 2D drawing's tape press on four feet, a dark strip under a hinged lever with a yellow handle; the strip comes off one reel and goes onto the other.
def('ld-splicer', 'Tape press with a yellow lever', 'Relocation Splicer', 'A press for cutting and joining tape, its yellow lever as long as an arm. When a program is loaded somewhere new, every address written in it is cut out and spliced in again, corrected.', 'floor', ({ M }) => {
  const c = pal(M), P = [box(-1.05, 1.05, 0.2, 0.42, -0.36, 0.4, c.wood), box(-1.0, 1.0, 0.42, 0.47, -0.31, 0.35, c.woodHi)], reel = (x) => { const g = group(cylZ(0.3, 0.14, c.black, 24)); for (const z of [-0.09, 0.09]) g.add(at(ring(0.31, 0.035, c.brass), 0, 0, z)); g.add(at(cylZ(0.09, 0.26, c.brassHi, 12), 0, 0, 0)); for (let k = 0; k < 3; k++) { const s = box(-0.27, 0.27, -0.03, 0.03, -0.1, -0.075, c.brass); s.rotation.z = k * PI / 3; g.add(s); } P.push(at(g, x, 0.84, 0.05), box(x - 0.05, x + 0.05, 0.42, 0.84, 0.16, 0.24, c.iron)); return g; };
  for (const x of [-0.85, 0.85]) for (const z of [-0.24, 0.28]) P.push(at(cylY(0.1, 0.2, c.iron, 12, 0.08), x, 0.1, z));
  const A = reel(-0.72), B = reel(0.72); P.push(box(-0.72, 0.72, 0.51, 0.55, -0.05, 0.13, c.blackHi), box(-0.24, 0.24, 0.47, 0.51, -0.15, 0.22, c.steel)); // the strip, the anvil under it
  const patch = [0, 1, 2].map(() => { const b = box(-0.07, 0.07, 0.55, 0.56, -0.04, 0.12, c.cream); P.push(b); return b; });
  P.push(box(0.2, 0.36, 0.47, 1.0, 0.18, 0.32, c.brass), at(cylX(0.06, 0.3, c.brassHi, 12), 0.28, 0.98, 0.24)); // the hinge's post
  const lever = group(rod([0, 0, 0], [-0.62, 0.02, -0.12], 0.05, c.steelHi, 10), rod([-0.6, 0.02, -0.115], [-1.06, 0.03, -0.2], 0.085, c.yellow, 12), at(ball(0.09, c.yellow), -1.06, 0.03, -0.2), box(-0.36, -0.2, -0.34, 0.0, -0.17, 0.02, c.steel)); at(lever, 0.28, 0.98, 0.18); P.push(lever);
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 4), u = t - n * 4, go = smooth(0.2, 1.8, u), dn = smooth(2.2, 2.5, u) * (1 - smooth(2.9, 3.6, u)); lever.rotation.z = -0.62 * (1 - dn) + 0.0; A.rotation.z = B.rotation.z = -(n + go) * 1.4; patch.forEach((b, k) => { const x = mod((n + go) * 0.42 + k * 0.42, 1.26) - 0.63; b.position.x = x; b.visible = Math.abs(x) < 0.4; }); } };
});

// The global offset table: the 2D drawing's dark iron rack, four rows of brass hooks, one bright key on the second row.
def('ld-got-rack', 'Key rack with one bright key', 'GOT Key-Rack', 'An iron rack of brass hooks on the wall, a number over each, one bright key hanging. A program keeps one table of addresses for everything it borrows: each hook is filled in when its key is found.', 'wall', ({ M }) => {
  const c = pal(M), back = M('ink', { colour: '#1c1a24', fill: 0.4 }), P = [box(-1.0, 1.0, 0, 2.1, -0.08, 0, back), box(-1.08, 1.08, 2.02, 2.16, -0.16, 0, c.iron), box(-1.08, 1.08, -0.06, 0.08, -0.16, 0, c.iron), box(-1.08, -0.94, 0.08, 2.02, -0.16, 0, c.iron), box(0.94, 1.08, 0.08, 2.02, -0.16, 0, c.iron)], hang = [];
  for (let r = 0; r < 4; r++) { const y = 1.82 - r * 0.5; P.push(box(-0.94, 0.94, y - 0.02, y + 0.03, -0.11, -0.08, c.iron)); for (let k = 0; k < 4; k++) { const x = -0.69 + k * 0.46; P.push(rod([x, y - 0.06, -0.08], [x, y - 0.09, -0.2], 0.03, c.brassHi, 8), at(ball(0.045, c.brassHi), x, y - 0.075, -0.2), box(x - 0.09, x + 0.09, y + 0.05, y + 0.13, -0.12, -0.08, c.cream)); } }
  const key = (x, y, m, s) => { const g = group(at(ring(0.13, 0.042, m), 0, -0.13, 0), box(-0.042, 0.042, -0.78, -0.24, -0.035, 0.035, m), box(0.03, 0.2, -0.76, -0.68, -0.035, 0.035, m), box(0.03, 0.16, -0.62, -0.54, -0.035, 0.035, m)); g.scale.setScalar(s); P.push(at(g, x, y, -0.2)); hang.push(g); };
  key(0.23, 1.26, c.yellow, 1.15); key(-0.69, 1.76, c.brass, 0.52); key(-0.23, 0.76, c.brass, 0.52); key(0.69, 0.76, c.brass, 0.52);
  return { obj: group(P), tick: (t) => hang.forEach((g, i) => { g.rotation.z = (i ? 0.05 : 0.12) * Math.sin(t * 1.9 + i * 2); }) };
});

// The search path: the 2D drawing's iron signpost on a round foot with three blades, yellow, teal and orange, pointing different ways.
def('ld-rpath-post', 'Signpost with three blades', 'RPATH Signpost', 'An iron signpost with three blades, one above the other. They say where to look for a library, and in which order: the top one first.', 'floor', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.46, 0.1, c.iron, 24), 0, 0.05, 0), at(cylY(0.3, 0.1, c.steel, 24, 0.16), 0, 0.15, 0), at(cylY(0.075, 2.0, c.steel, 14), 0, 1.15, 0), at(ball(0.13, c.brass), 0, 2.2, 0)];
  const blade = (y, dir, m, w, turn) => { const pts = [[-0.24, -0.17], [w - 0.2, -0.17], [w, 0], [w - 0.2, 0.17], [-0.24, 0.17]].map(([x, q]) => [x * dir, q]), g = group(flat(dir < 0 ? pts.reverse() : pts, -0.14, -0.07, m)); for (const [a, b, q] of [[0.0, 0.42, 0.045], [0.0, 0.28, -0.055]]) g.add(box(Math.min(a * dir, b * dir), Math.max(a * dir, b * dir), q - 0.022, q + 0.022, -0.155, -0.14, c.black)); g.rotation.y = turn; P.push(at(g, 0, y, 0), at(cylY(0.11, 0.1, c.iron, 14), 0, y + 0.22, 0)); };
  blade(1.82, 1, c.yellow, 0.92, 0.16); blade(1.38, -1, c.teal, 0.92, -0.14); blade(0.94, 1, c.orange, 0.8, -0.22);
  return group(P);
});

// The binary interface: the 2D drawing's brass caliper on a dark mat, its jaws set to a gap marked in yellow. Here it hangs from two posts, and a block stands between the jaws, the gap marked on the beam.
def('ld-abi-gauge', 'Caliper on its stand', 'ABI Caliper', 'A brass caliper as long as a bench, its jaws closing on a block, the right width marked in yellow. Two pieces of a program built apart fit together only when both were made to the same measure.', 'floor', ({ M }) => {
  const c = pal(M), P = [box(-1.1, 1.1, 0, 0.1, -0.42, 0.42, c.black), box(-1.02, 1.02, 0.1, 0.13, -0.36, 0.36, c.blackHi)], Y = 1.22;
  for (const x of [-0.98, 0.98]) P.push(box(x - 0.07, x + 0.07, 0.1, Y + 0.16, 0.12, 0.28, c.wood)); P.push(box(-1.12, 1.12, Y - 0.12, Y + 0.12, 0.0, 0.12, c.brass)); // the beam, with its marks
  for (let k = 0; k < 13; k++) P.push(box(-0.98 + k * 0.16, -0.945 + k * 0.16, Y - (k % 4 ? 0.02 : 0.08), Y + 0.1, -0.012, 0, c.black));
  const jaw = (s) => group(flat([[0, 0.2], [0.34 * s, 0.2], [0.34 * s, -0.16], [0.17 * s, -0.42], [0.06 * s, -0.78], [0, -0.78]].slice()[s > 0 ? 'reverse' : 'slice'](), -0.1, 0.14, c.brassHi)); // its inner edge is straight
  P.push(at(jaw(-1), -0.3, Y, 0)); const J = jaw(1); J.add(at(cylZ(0.09, 0.08, c.steelHi, 14), 0.18, 0.02, -0.13)); P.push(at(J, 0.3, Y, 0));
  P.push(box(-0.29, 0.29, 0.13, 0.8, -0.16, 0.2, c.teal), box(-0.2, 0.2, 0.3, 0.62, -0.18, -0.16, c.steelHi), box(-0.3, 0.3, Y + 0.12, Y + 0.2, 0, 0.12, c.yellow)); // what is measured; the measure, marked in yellow
  return { obj: group(P), tick: (t) => { const u = mod(t, 6); J.position.x = 0.3 + 0.34 * smooth(0.5, 1.8, u) * (1 - smooth(3.4, 4.6, u)); } };
});

// Lazy binding: the 2D drawing's trip switch on a wooden plinth: the arm is held back by a yellow pin, its spring stretched. Now and then the pin goes up and the arm falls over to its contact; then it is set again.
def('ld-lazy', 'Trip switch held by a pin', 'Deferred Resolver', 'A trip switch with its arm held back by a yellow pin. Nothing is looked up until it is needed: only the first call pulls the pin, and then the arm goes over once.', 'floor', ({ M }) => {
  const c = pal(M), P = [box(-0.95, 0.95, 0, 0.22, -0.42, 0.42, c.wood), box(-0.9, 0.9, 0.22, 0.28, -0.37, 0.37, c.woodHi), box(-0.78, 0.78, 0.28, 0.5, -0.3, 0.3, c.black)];
  P.push(box(0.5, 0.72, 0.5, 0.92, -0.14, 0.14, c.copper), box(-0.74, -0.52, 0.5, 0.8, -0.2, 0.2, c.steel), box(-0.09, 0.09, 0.5, 0.72, -0.2, -0.1, c.brass), box(-0.09, 0.09, 0.5, 0.72, 0.1, 0.2, c.brass), at(cylZ(0.06, 0.46, c.brassHi, 12), 0, 0.66, 0)); // contact, the pin's block, the hinge
  const arm = group(box(-0.07, 0.07, 0, 0.92, -0.07, 0.07, c.steelHi), at(cylY(0.085, 0.3, c.red, 12), 0, 1.02, 0), at(ball(0.14, c.red), 0, 1.22, 0)); at(arm, 0, 0.66, 0); P.push(arm);
  const pin = group(rod([0, 0, 0], [0, 0.62, 0], 0.045, c.yellow, 10), at(ring(0.12, 0.04, c.yellow), 0, 0.73, 0)); at(pin, -0.63, 0.62, 0); P.push(pin);
  const coil = Array.from({ length: 7 }, () => { const r = ring(0.085, 0.024, c.steel); P.push(r); return r; }), tipL = new THREE.Vector3(), end = V(0.6, 0.84, 0), x0 = new THREE.Vector3(0, 0, 1);
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), pull = smooth(5, 5.5, u) * (1 - smooth(8.1, 8.6, u)), over = smooth(5.45, 5.7, u) * (1 - smooth(6.9, 8.1, u)), a = 0.62 - 1.22 * over; pin.position.y = 0.62 + 0.34 * pull; arm.rotation.z = a;
    tipL.set(-Math.sin(a) * 0.55, 0.66 + Math.cos(a) * 0.55, 0); const d = end.clone().sub(tipL); coil.forEach((r, i) => { r.position.copy(tipL).addScaledVector(d, (i + 0.5) / 7); r.quaternion.setFromUnitVectors(x0, d.clone().normalize()); }); } };
});

// The symbol switchboard: the 2D drawing's black frame of knife switches, brass contacts, blades down or standing open, yellow handles.
def('ld-switchboard', 'Board of knife switches', 'Symbol Switchboard', 'A black board of knife switches on two feet, some closed, some standing open. Each closed blade is one name matched with the place it stands for.', 'floor', ({ M }) => {
  const c = pal(M), slab = M('ink', { colour: '#1c1a24', fill: 0.4 }), W = 0.98, P = [box(-W, W, 0.3, 1.98, -0.06, 0.08, slab), box(-W - 0.08, W + 0.08, 1.92, 2.04, -0.12, 0.12, c.iron), box(-W - 0.08, W + 0.08, 0.26, 0.38, -0.12, 0.12, c.iron), box(-W - 0.08, -W + 0.04, 0.38, 1.92, -0.12, 0.12, c.iron), box(W - 0.04, W + 0.08, 0.38, 1.92, -0.12, 0.12, c.iron)], blades = [];
  for (const x of [-0.78, 0.78]) P.push(box(x - 0.09, x + 0.09, 0, 0.3, -0.1, 0.1, c.iron), box(x - 0.13, x + 0.13, 0, 0.08, -0.36, 0.36, c.iron));
  for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { const x = -0.8 + k * 0.88, y = 1.62 - r * 0.5; P.push(box(x, x + 0.14, y - 0.12, y + 0.12, -0.2, -0.06, c.brass), box(x + 0.56, x + 0.7, y - 0.12, y + 0.12, -0.2, -0.06, c.brass));
    const b = group(box(0, 0.62, -0.045, 0.045, -0.035, 0.035, c.copper), box(0.44, 0.6, -0.05, 0.05, -0.26, -0.03, c.yellow)); at(b, x + 0.07, y, -0.2); b.rotation.y = -[0, 0.95, 0.95, 0, 0, 0][r * 2 + k]; blades.push(b); P.push(b); }
  return { obj: group(P), tick: (t) => { const u = mod(t, 7); blades[2].rotation.y = -0.95 * (1 - smooth(2, 2.4, u) * (1 - smooth(5.4, 6.2, u))); } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order.
const LOW = ['ld-plt-jumper', 'ld-splicer', 'ld-abi-gauge', 'ld-lazy'], TALL = ['ld-switchboard', 'ld-rpath-post', 'ld-elf-canister'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'rack', mount: 'wall', at: [6.9, 0.98, 1.22], yaw: -90, scale: 0.8, label: 'on the wall under the sign' },
  { id: 'desk', mount: 'floor', at: [4.9, 0, 2.25], yaw: -62, scale: 0.74, label: 'before the switchboards', only: TALL },
  { id: 'wall', mount: 'floor', at: [6.05, 0, 0.92], yaw: -66, scale: 0.58, label: 'by the right wall, under the rack', only: LOW },
  { id: 'plinth', mount: 'floor', at: [0.08, 0.72, 4.5], yaw: -28, scale: 0.34, label: 'on the corner of the tank\'s plinth', only: [...LOW, 'ld-elf-canister'] },
  // seen alone only: nearer, on the open floor
  { id: 'near', mount: 'floor', at: [3.95, 0, 1.95], yaw: -58, label: 'on the open floor on the right', mix: false, prefer: [...LOW, ...TALL] },
];
}

// Memory management's props as three.js objects in the ship's hold (kernel-mm/z3t). The game's own prop types (src/layers/kernel-mm.ts and the memory props it borrows from kernel.ts), each the same thing as its 2D drawing,
// built as large as ship's gear (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// Riveted iron, red lead, brass, wet teal: the hold's own bands, so every colour here is one the hold already has. The sweeper cart, which wakes up, is in kernel-mm.play.js.
// The shot: eye 2.7 m at x 2.9, z 0; screen x = 228 + 116 (x - 2.9) / z, y = 28 + 116 (2.7 - y) / z. The tank top is y 0; the open tank x -3.6 to -0.9, z 2 to 5.8, its water at -0.4, its rim 0.14 high; the pump from z 5.15 at
// x 2.45 to 3.35, its post at x 1.85, z 5.6; the right hull's frames from x 3.8. The cursor's lane is x 128 to 172. The staging over the far end of the tank is in kernel-mm.play.js (dress).
{
const K = T3, { THREE, box, V } = K, VID = 'kernel-mm/z3t', PI = Math.PI;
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
const pal = (M) => ({ iron: M('rib', { colour: '#5c6268', fill: 0.22 }), ironHi: M('rib', { colour: '#7c8288', fill: 0.26 }), ironLo: M('rib', { colour: '#34383e', fill: 0.22 }), dark: M('rib', { colour: '#14161a', fill: 0.15 }),
  wood: M('timber', { colour: '#70441f', fill: 0.26 }), woodHi: M('timber', { colour: '#8e5a28', fill: 0.27 }), woodLo: M('timber', { colour: '#5a3218', fill: 0.22 }), red: M('rust', { colour: '#983e30', fill: 0.30 }), redLo: M('rust', { colour: '#702722', fill: 0.26 }),
  brass: M('brass', { colour: '#b0843a', fill: 0.27 }), brassLo: M('brass', { colour: '#96621e', fill: 0.24 }), teal: M('water', { colour: '#438688', fill: 0.32 }), tealHi: M('water', { colour: '#74b2b2', fill: 0.38 }), tealLo: M('water', { colour: '#2c6a70', fill: 0.27 }),
  blue: M('hull', { colour: '#38548e', fill: 0.32 }), green: M('slime', { colour: '#4e8a54', fill: 0.32 }), paper: M('paint', { colour: '#b4b0a4', fill: 0.32 }), paperLo: M('paint', { colour: '#8e9094', fill: 0.27 }) });
const def = (id, name, game, how, build) => P3.def(id, { layer: 'kernel-mm', name, game, mount: 'floor', how, build });
/** Rivets in a row on a face that looks to the front. */
const rivets = (P, m, n, x0, x1, y, z, r = 0.028) => { for (let k = 0; k < n; k++) P.push(at(cylZ(r, 0.03, m, 8), x0 + ((x1 - x0) * k) / (n - 1), y, z)); };

// The page cache: the 2D drawing's three shelves of identical folios, with one gap in the middle shelf where a page is being read in.
def('km-pagecache', 'Shelves of page boxes', 'Page Cache Shelves', 'Three iron shelves of boxes, all of one size, and one gap where a box is just being put in. Whatever was read from the disk stays here for a while, so that the next one who wants it need not wait.', ({ M }) => {
  const c = pal(M), P = [], W = 0.88; for (const x of [-W, W]) for (const z of [-0.24, 0.24]) P.push(box(x - 0.05, x + 0.05, 0, 1.86, z - 0.05, z + 0.05, c.iron));
  for (const y of [0.16, 0.74, 1.32]) P.push(box(-W, W, y - 0.05, y, -0.29, 0.29, c.ironHi)); P.push(box(-W - 0.06, W + 0.06, 1.84, 1.91, -0.3, 0.3, c.ironHi), box(-W, W, 0.1, 1.84, 0.27, 0.3, c.ironLo));
  const folio = () => group(box(-0.14, 0.14, 0, 0.42, -0.22, 0.22, c.teal), box(-0.14, 0.14, 0.34, 0.42, -0.235, -0.22, c.tealHi), box(-0.08, 0.08, 0.12, 0.24, -0.235, -0.22, c.paper));
  let moving = null; for (let s = 0; s < 3; s++) for (let k = 0; k < 5; k++) { const f = at(folio(), -0.68 + k * 0.34, 0.16 + s * 0.58, 0); P.push(f); if (s === 1 && k === 2) moving = f; }
  return { obj: group(P), tick: (t) => { const u = mod(t, 7), k = smooth(0.6, 2, u) * (1 - smooth(5.6, 6.6, u)); moving.position.z = 0.42 * (1 - k); } };
});

// Read-ahead: the 2D drawing's hopper with four pages in its mouth and a tray under its spout.
def('km-readahead', 'Hopper with a tray', 'Readahead Hopper', 'An iron hopper that is always filled with the next few pages before anybody has asked for them. Whoever reads one page of a file will most likely want the one after it.', ({ M }) => {
  const c = pal(M), P = [], f4 = (r, y, h, r2, m) => { const q = cylY(r, h, m, 4, r2); q.geometry.rotateY(PI / 4); return at(q, 0, y + h / 2, 0); };
  P.push(f4(0.24, 0.86, 0.6, 0.98, c.iron), f4(0.98, 1.44, 0.12, 0.98, c.ironHi), at(cylY(0.17, 0.26, c.ironHi, 14), 0, 0.78, 0)); // the funnel, its lip, its spout
  for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.6]) P.push(rod([x, 0, z], [x * 0.97, 1.44, z * 0.97], 0.045, c.ironLo)); for (const z of [-0.6, 0.6]) P.push(rod([-0.6, 0.34, z], [0.6, 0.34, z], 0.03, c.ironLo));
  P.push(box(-0.5, 0.5, 0.2, 0.26, -0.42, 0.42, c.woodHi), box(-0.5, 0.5, 0.26, 0.38, -0.44, -0.38, c.wood), box(-0.52, -0.46, 0.26, 0.38, -0.42, 0.42, c.wood), box(0.46, 0.52, 0.26, 0.38, -0.42, 0.42, c.wood)); for (const x of [-0.42, 0.42]) P.push(box(x - 0.05, x + 0.05, 0, 0.2, -0.36, 0.36, c.woodLo));
  const page = () => group(box(-0.13, 0.13, -0.2, 0.2, -0.03, 0.03, c.tealHi), box(-0.08, 0.08, 0.04, 0.08, -0.04, -0.03, c.tealLo), box(-0.08, 0.08, -0.06, -0.02, -0.04, -0.03, c.tealLo)), up = [-0.45, -0.15, 0.15, 0.45].map((x) => { const p = page(); P.push(p); return [p, x]; }), fall = page(); P.push(fall); const pile = [0, 1, 2].map((k) => { const p = box(-0.2, 0.2, 0.26 + k * 0.05, 0.3 + k * 0.05, -0.16, 0.16, k % 2 ? c.teal : c.tealHi); P.push(p); return p; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), n = Math.floor(mod(t, 24) / 6), hop = smooth(1, 1.8, u) * (1 - smooth(1.8, 5.2, u)); up.forEach(([p, x], i) => { p.position.set(x, 1.62 - (i === n ? 0.5 * hop : 0) + 0.015 * Math.sin(t * 2 + i), 0); });
    const d = smooth(1.9, 2.7, u); fall.visible = u > 1.9 && u < 2.75; fall.position.set(0, 0.86 - 0.5 * d, 0); fall.scale.setScalar(0.8); pile.forEach((p, i) => { p.visible = i < 2 || u > 2.7; }); } };
});

// Writeback: the 2D drawing's laundry basket of used pages with its flag up.
def('km-writeback', 'Laundry basket with a flag', 'Writeback Hamper', 'A laundry basket full of pages that were changed and not yet saved. When the flag goes up it is time to carry them to the disk; whoever pulls the plug before that loses them.', ({ M }) => {
  const c = pal(M), P = []; for (let y = 0; y < 5; y++) for (const s of [-1, 1]) { const w = 0.66 + y * 0.035; P.push(box(-w, w, 0.14 + y * 0.17, 0.27 + y * 0.17, s * (0.42 + y * 0.02) - 0.025, s * (0.42 + y * 0.02) + 0.025, y % 2 ? c.woodHi : c.brassLo), box(s * w - 0.025, s * w + 0.025, 0.14 + y * 0.17, 0.27 + y * 0.17, -0.42 - y * 0.02, 0.42 + y * 0.02, y % 2 ? c.woodHi : c.brassLo)); }
  P.push(box(-0.64, 0.64, 0.08, 0.14, -0.4, 0.4, c.woodLo), box(-0.86, 0.86, 0.98, 1.06, -0.55, -0.45, c.woodHi), box(-0.86, 0.86, 0.98, 1.06, 0.45, 0.55, c.woodHi), box(-0.86, -0.76, 0.98, 1.06, -0.5, 0.5, c.woodHi), box(0.76, 0.86, 0.98, 1.06, -0.5, 0.5, c.woodHi), box(-0.78, 0.78, 0.8, 0.86, -0.46, 0.46, c.woodLo)); for (const x of [-0.42, 0, 0.42]) P.push(box(x - 0.05, x + 0.05, 0.1, 1.0, -0.54, -0.49, c.wood));
  for (const x of [-0.55, 0.55]) for (const z of [-0.33, 0.33]) P.push(at(cylX(0.08, 0.06, c.dark, 12), x, 0.08, z));
  for (const [x, y, z, a, m] of [[-0.5, 1.08, -0.1, 0.25, c.paper], [-0.16, 1.16, 0.08, -0.12, c.tealHi], [0.18, 1.1, -0.12, 0.1, c.paper], [0.44, 1.05, 0.12, -0.3, c.paperLo]]) { const g = group(box(-0.17, 0.17, -0.26, 0.26, -0.05, 0.05, m), box(-0.09, 0.05, 0.0, 0.12, -0.06, -0.05, c.woodLo), box(-0.02, 0.1, -0.12, -0.04, -0.06, -0.05, c.woodLo)); g.rotation.z = a; P.push(at(g, x, y, z)); } // pages with stains on them
  P.push(at(cylY(0.03, 1.15, c.ironHi, 8), 0.72, 1.5, 0.3), at(ball(0.05, c.brass), 0.72, 2.09, 0.3)); const flag = group(flat([[0, 0], [-0.52, -0.05], [-0.38, -0.18], [-0.52, -0.32], [0, -0.36]], -0.015, 0.015, c.red)); P.push(at(flag, 0.7, 2.0, 0.3));
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), k = smooth(2, 3, u) * (1 - smooth(7.4, 8.4, u)); flag.position.y = 1.5 + 0.5 * k; flag.rotation.y = 0.16 * Math.sin(t * 2.4) * k; } };
});

// Swap: the 2D drawing's big riveted tank on legs with a sight glass, a pressure gauge and an inlet with a red valve.
def('km-swaptank', 'Riveted tank with a sight glass', 'Swap Tank', 'A riveted tank on legs with a sight glass. What does not fit in memory is pumped in here, onto the disk, and pumped back when somebody asks for it. It works, but it is slow: a tank that rises and falls all day is a bad sign.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.7, 1.12, c.ironHi, 24), 0, 1.06, 0), at(cylY(0.7, 0.16, c.ironHi, 24, 0.5), 0, 1.7, 0), at(cylY(0.5, 0.05, c.iron, 20), 0, 1.8, 0), at(cylY(0.16, 0.16, c.iron, 14), 0, 1.9, 0), at(cylY(0.5, 0.12, c.ironHi, 24, 0.7), 0, 0.44, 0)];
  for (const y of [0.54, 1.06, 1.58]) { P.push(at(cylY(0.725, 0.075, c.red, 24), 0, y, 0)); for (let k = 0; k < 11; k++) { const a = -PI / 2 + (k - 5) * 0.27; if (Math.abs(Math.cos(a) * 0.73 + 0.26) > 0.14) P.push(at(ball(0.026, c.ironHi), Math.cos(a) * 0.73, y, Math.sin(a) * 0.73)); } }
  for (const x of [-0.42, 0.42]) for (const z of [-0.42, 0.42]) P.push(box(x - 0.06, x + 0.06, 0, 0.5, z - 0.06, z + 0.06, c.ironLo), box(x - 0.11, x + 0.11, 0, 0.05, z - 0.11, z + 0.11, c.iron));
  P.push(box(-0.4, -0.12, 0.6, 1.54, -0.79, -0.6, c.brass), box(-0.34, -0.18, 0.68, 1.46, -0.8, -0.79, c.dark)); const fill = box(-0.33, -0.19, 0, 0.74, -0.815, -0.8, c.tealHi); P.push(at(fill, 0, 0.7, 0)); // the glass
  const dial = group(cylZ(0.17, 0.08, c.ironLo, 20), at(cylZ(0.135, 0.02, c.paperLo, 20), 0, 0, -0.05), at(cylZ(0.03, 0.03, c.dark, 10), 0, 0, -0.07)), hand = box(-0.022, 0.022, 0, 0.12, -0.075, -0.06, c.red); dial.add(hand); P.push(at(dial, 0.34, 0.86, -0.7));
  P.push(rod([0.66, 0.78, 0], [0.98, 0.78, 0], 0.09, c.iron, 12), rod([0.98, 0.86, 0], [0.98, 0.0, 0], 0.09, c.iron, 12), at(cylY(0.13, 0.06, c.ironHi, 14), 0.98, 0.03, 0), at(cylY(0.025, 0.22, c.ironHi, 8), 0.98, 0.96, 0)); const wheel = group(ring(0.15, 0.03, c.red), box(-0.14, 0.14, -0.018, 0.018, -0.018, 0.018, c.red), box(-0.018, 0.018, -0.14, 0.14, -0.018, 0.018, c.red)); wheel.rotation.x = PI / 2; const w = group(wheel); P.push(at(w, 0.98, 1.08, 0));
  return { obj: group(P), tick: (t) => { const u = mod(t, 12), k = 0.32 + 0.6 * smooth(1, 5, u) * (1 - smooth(7, 11, u)); fill.scale.y = k; hand.rotation.z = 1.9 - 3.4 * k; w.rotation.y = -5 * (smooth(1, 5, u) - smooth(7, 11, u)); } };
});

// The buddy allocator: the 2D drawing's tiered rack: one whole block, below it a half, below that two quarters. The quarters are pushed together and stand apart again.
def('kr-buddyblocks', 'Rack of halved blocks', 'Buddy Rack', 'A rack with one whole block, a half and two quarters. Memory is handed out in halves of halves, and as soon as two neighbours are both free again they are pushed back into one.', ({ M }) => {
  const c = pal(M), P = [], W = 0.86; for (const x of [-W, W]) P.push(box(x - 0.06, x + 0.06, 0, 1.78, -0.3, -0.18, c.iron), box(x - 0.06, x + 0.06, 0, 1.78, 0.18, 0.3, c.iron), box(x - 0.07, x + 0.07, 0, 0.06, -0.4, 0.4, c.ironLo));
  for (const y of [0.24, 0.78, 1.32]) P.push(box(-W, W, y - 0.06, y, -0.32, 0.32, c.ironHi));
  const blk = (w, m, hi) => group(box(-w / 2, w / 2, 0, 0.38, -0.27, 0.27, m), box(-w / 2 + 0.05, w / 2 - 0.05, 0.27, 0.33, -0.285, -0.27, hi)); // a painted block with a stripe
  P.push(at(blk(1.56, c.blue, c.tealHi), 0, 1.32, 0), at(blk(0.76, c.green, c.paper), -0.4, 0.78, 0)); const a = at(blk(0.36, c.brass, c.brassLo), -0.6, 0.24, 0), b = at(blk(0.36, c.red, c.paper), 0.1, 0.24, 0); P.push(a, b);
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), k = smooth(1.5, 3, u) * (1 - smooth(6, 7.4, u)); b.position.x = 0.24 - 0.475 * k; } };
});

// The slab allocator: the 2D drawing's steel tray with four equal bays and the same thing in each. One is taken out and put back in the same bay.
def('kr-slabtray', 'Tray with four equal bays', 'Slab Tray', 'A steel tray on legs, four bays of one size, the same brass bottle in each. The kernel needs things of the same size again and again, so it keeps them ready, and one that is given back goes straight into its old bay.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0.62, 0.7, -0.36, 0.36, c.iron), box(-1.0, 1.0, 0.7, 0.98, -0.38, -0.32, c.ironHi), box(-1.0, 1.0, 0.7, 1.1, 0.32, 0.38, c.ironHi)]; for (const x of [-1.0, -0.5, 0, 0.5, 1.0]) P.push(box(x - 0.035, x + 0.035, 0.7, 1.04, -0.36, 0.36, c.ironHi));
  for (const x of [-0.88, 0.88]) for (const z of [-0.27, 0.27]) P.push(box(x - 0.05, x + 0.05, 0, 0.62, z - 0.05, z + 0.05, c.ironLo)); P.push(box(-0.88, 0.88, 0.2, 0.26, -0.03, 0.03, c.ironLo)); rivets(P, c.ironLo, 9, -0.92, 0.92, 0.84, -0.39);
  const can = () => group(at(cylY(0.17, 0.62, c.brass, 18), 0, 0.31, 0), at(cylY(0.176, 0.06, c.red, 18), 0, 0.4, 0), at(cylY(0.17, 0.09, c.brass, 18, 0.08), 0, 0.665, 0), at(cylY(0.075, 0.1, c.brassLo, 12), 0, 0.75, 0)), cans = [-0.75, -0.25, 0.25, 0.75].map((x) => { const g = at(can(), x, 0.7, 0); P.push(g); return g; });
  return { obj: group(P), tick: (t) => { const u = mod(t, 6), n = [2, 0, 3, 1][Math.floor(mod(t, 24) / 6)], k = smooth(1, 2, u) * (1 - smooth(4, 5, u)); cans.forEach((g, i) => { g.position.y = 0.7 + (i === n ? 0.46 * k : 0); }); } };
});

// Control groups: the 2D drawing's riveted locker split into three unequal bays, each with its own level.
def('kr-rationbox', 'Locker with three measured bays', 'Cgroup Locker', 'A riveted locker with a wide, a narrower and a very narrow bay. Every group of programs gets its own share of the memory, and when its bay is full it gets no more, however much the neighbour has left.', ({ M }) => {
  const c = pal(M), P = [box(-0.88, 0.88, 0.16, 1.82, -0.24, 0.34, c.iron), box(-0.94, 0.94, 1.8, 1.9, -0.32, 0.38, c.ironHi), box(-0.92, 0.92, 0.12, 0.22, -0.3, 0.36, c.ironHi)]; for (const x of [-0.76, 0.76]) for (const z of [-0.18, 0.26]) P.push(box(x - 0.08, x + 0.08, 0, 0.14, z - 0.07, z + 0.07, c.ironLo));
  const bays = [[-0.76, 0.02, c.brass], [0.14, 0.48, c.teal], [0.6, 0.78, c.red]], F = bays.map(([x0, x1, m]) => { P.push(box(x0, x1, 0.32, 1.7, -0.25, -0.24, c.dark)); const f = box(x0 + 0.01, x1 - 0.01, 0, 1.36, -0.285, -0.25, m); P.push(at(f, 0, 0.33, 0)); return f; });
  for (const x of [-0.82, 0.08, 0.54, 0.83]) { P.push(box(x - 0.055, x + 0.055, 0.22, 1.8, -0.33, -0.24, c.ironHi)); for (const y of [0.34, 0.78, 1.22, 1.66]) P.push(at(cylZ(0.028, 0.03, c.ironLo, 8), x, y, -0.34)); }
  for (const [[x0, x1], y] of bays.map((b, i) => [b, [1.5, 1.2, 0.98][i]])) P.push(box(x0, x1, y - 0.02, y + 0.02, -0.32, -0.29, c.paper)); // how far each may fill
  const TOP = [(1.5 - 0.35) / 1.36, (1.2 - 0.35) / 1.36, (0.98 - 0.35) / 1.36]; return { obj: group(P), tick: (t) => { F.forEach((f, i) => { const u = mod(t + i * 2.7, 9 - i), k = i === 2 ? 0.75 + 0.25 * smooth(1, 2.4, u) * (1 - smooth(5, 6.5, u)) : 0.45 + 0.42 * smooth(1, 4, u) * (1 - smooth(5, 7.6, u)); f.scale.y = TOP[i] * k; }); } };
});

// The TLB: the 2D drawing's rotary card file, one bright tabbed card flipped out to the front.
def('kr-rolodex', 'Rotary card file', 'TLB Rolodex', 'A rotary card file as big as a winch. It holds only the last few addresses that were looked up, but turning to a card is far quicker than walking through the page tables again.', ({ M }) => {
  const c = pal(M), P = [box(-0.8, 0.8, 0, 0.1, -0.5, 0.5, c.ironLo)];
  for (const s of [-1, 1]) { const leg = flat([[-0.42, 0.1], [0.42, 0.1], [0.1, 1.04], [-0.1, 1.04]], -0.04, 0.04, c.iron); leg.rotation.y = PI / 2; P.push(at(leg, s * 0.68, 0, 0), at(cylX(0.13, 0.06, c.brass, 16), s * 0.74, 0.98, 0)); }
  P.push(at(cylX(0.2, 1.26, c.ironHi, 18), 0, 0.98, 0), at(cylX(0.045, 0.3, c.ironHi, 10), 0.88, 0.98, 0), at(cylX(0.17, 0.09, c.red, 18), 1.02, 0.98, 0)); // the drum, the knob
  const N = 16, spin = new THREE.Group(); for (let k = 0; k < N; k++) { const g = new THREE.Group(), hot = k % 8 === 0; g.add(box(-0.5, 0.5, 0.18, hot ? 0.72 : 0.62, -0.014, 0.014, hot ? c.brass : k % 2 ? c.paper : c.paperLo), box(-0.42 + (k % 4) * 0.22, -0.24 + (k % 4) * 0.22, 0.6, 0.7, -0.016, 0.016, hot ? c.red : c.tealLo)); if (hot) for (const [y, w] of [[0.6, 0.6], [0.48, 0.44]]) g.add(box(-0.36, -0.36 + w, y, y + 0.05, -0.022, 0.022, c.woodLo)); g.rotation.x = (k / N) * 2 * PI; spin.add(g); } P.push(at(spin, 0, 0.98, 0));
  return { obj: group(P), tick: (t) => { const n = Math.floor(t / 5), u = t - n * 5; spin.rotation.x = -(n + smooth(0.6, 2.4, u)) * PI - 0.95; } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order. The ones that would crowd the frames at the right are kept to the other two places.
const ALL = ['km-pagecache', 'km-readahead', 'km-writeback', 'km-swaptank', 'kr-buddyblocks', 'kr-slabtray', 'kr-rationbox', 'kr-rolodex'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'stage', mount: 'floor', at: [-2.45, 0.24, 4.78], yaw: 26, scale: 0.78, label: 'on the staging over the far end of the tank', only: ALL.filter((k) => k !== 'km-readahead' && k !== 'kr-rationbox') },
  { id: 'post', mount: 'floor', at: [1.62, 0, 4.75], yaw: 12, scale: 0.7, label: 'before the lantern\'s post', only: ALL },
  { id: 'hull', mount: 'floor', at: [3.2, 0, 4.7], yaw: -6, scale: 0.7, label: 'before the pump', only: ['km-readahead', 'km-writeback', 'kr-buddyblocks', 'kr-rationbox', 'km-pagecache'] },
  // seen alone only: nearer, on the tank top
  { id: 'near', mount: 'floor', at: [1.9, 0, 3.6], yaw: 6, label: 'on the tank top, right of the middle', mix: false, prefer: ALL },
];
}

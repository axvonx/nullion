// PCI Express's props as three.js objects on the ledge beyond the gutter of the switch wall (bus-fabric/d3t). The game's own prop types (src/layers/bus-fabric.ts, their Field Manual entries), each the same thing as its 2D drawing,
// built as large as a pump room's fittings (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24).
// The room's own four colours: teal paint, mauve paint, bare iron and white enamel; lamps only where something is lit. Teal stays small on them, since the wall behind is teal.
// The shot: eye 1.5 m at the origin; screen x = 125 + 135 x / z, y = 104 + 135 (1.5 - y) / z. The walkway ends at z 6, the gutter runs to 6.75, the wall is at 7.5: the ledge has 0.75 m, so a prop is at most 0.8 m deep.
// The cursor's lane (x 128 to 172) is x 0.2 to 2.5 on the ledge. The tapper of the message interrupts is not made: Interrupts next door has the same telegraph key.
{
const K = T3, { THREE, box, V } = K, VID = 'bus-fabric/d3t', PI = Math.PI;
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
const ring = (r, q, m, arc = 2 * PI) => new THREE.Mesh(new THREE.TorusGeometry(r, q, 8, 26, arc), m);
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const flat = (pts, z0, z1, m) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const rod = (a, b, r, m, seg = 8, r1 = r) => { const A = V(...a), D = V(...b).sub(A), c = cylY(r, D.length(), m, seg, r1); c.position.copy(A).addScaledVector(D, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return c; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const mod = (a, n) => ((a % n) + n) % n;
const pal = (M) => ({ iron: M('iron', { colour: '#7c878c', fill: 0.26 }), ironHi: M('iron', { colour: '#aeb9bb', fill: 0.28 }), ironLo: M('iron', { colour: '#4c555c', fill: 0.28 }), dark: M('dark', { colour: '#0e161e', fill: 0.3 }), white: M('nameplate', { colour: '#cdd7d7', fill: 0.3 }), whiteLo: M('nameplate', { colour: '#8d979b', fill: 0.28 }),
  teal: M('pipec', { colour: '#5cacaa', fill: 0.3 }), tealLo: M('pipec', { colour: '#2f6e73', fill: 0.3 }), mauve: M('pipem', { colour: '#b070a4', fill: 0.34 }), mauveLo: M('pipem', { colour: '#6c3c6c', fill: 0.32 }),
  litM: M('lampm', { colour: '#e0a8d0', emissive: '#a868a0' }), litC: M('lampc', { colour: '#a8e4de', emissive: '#58aca8' }), litW: M('lamp', { colour: '#e2eae9', emissive: '#a8b4b4' }) });
const low = (P, k) => { const g = group(P); g.scale.setScalar(k); return group(g); }; // the two tall ones, brought under the lowest pipe (1.75 m)
const def = (id, name, game, how, build) => P3.def(id, { layer: 'bus-fabric', name, game, mount: 'floor', how, build });
const ROWS = { 0: [7, 5, 5, 5, 7], 1: [2, 6, 2, 2, 7], 2: [7, 1, 7, 4, 7], 3: [7, 1, 7, 1, 7], 4: [5, 5, 7, 1, 1], 5: [7, 4, 7, 1, 7], 6: [7, 4, 7, 5, 7], 7: [7, 1, 2, 2, 2], 8: [7, 5, 7, 5, 7], 9: [7, 5, 7, 1, 7] };
const digit = (n, cx, cy, z, s, m) => { const g = new THREE.Group(); ROWS[n].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r & (4 >> i)) g.add(box(cx + (i - 1.5) * s, cx + (i - 0.5) * s, cy + (1.5 - j) * s, cy + (2.5 - j) * s, z - 0.012, z, m)); }); return g; };

// The IOMMU: the 2D drawing's customs tollbooth, a window in its front, a striped arm raised at its right. The arm goes down, waits, and goes up again.
def('bf-iommu', 'Tollbooth with a barrier', 'IOMMU Tollbooth', 'A tollbooth with a striped barrier. A device that wants to write into memory by itself stops here first: the booth looks up which pages it may touch, and the arm stays down for all the others.', ({ M }) => {
  const c = pal(M), P = [box(-1.05, 1.05, 0, 0.12, -0.4, 0.4, c.ironLo), box(-0.95, 0.12, 0.12, 1.62, -0.3, 0.34, c.white), box(-0.95, 0.12, 0.12, 0.62, -0.32, -0.3, c.mauve), box(-1.05, 0.22, 1.6, 1.76, -0.4, 0.42, c.mauveLo), box(-0.95, 0.12, 1.76, 1.84, -0.3, 0.32, c.mauve)];
  P.push(box(-0.8, -0.03, 0.78, 1.42, -0.33, -0.3, c.ironLo), box(-0.73, -0.1, 0.85, 1.35, -0.34, -0.33, c.dark), box(-0.86, 0.03, 0.7, 0.78, -0.42, -0.3, c.iron)); const lit = box(-0.73, -0.1, 0.85, 1.35, -0.345, -0.34, c.litC); P.push(lit, box(-0.73, -0.1, 1.08, 1.12, -0.36, -0.345, c.ironLo), box(-0.44, -0.39, 0.85, 1.35, -0.36, -0.345, c.ironLo));
  P.push(box(0.32, 0.56, 0.12, 0.86, -0.12, 0.12, c.iron), box(0.28, 0.6, 0.84, 0.92, -0.16, 0.16, c.ironHi)); const arm = new THREE.Group(); for (let k = 0; k < 6; k++) arm.add(box(0.1 + k * 0.2, 0.1 + (k + 1) * 0.2, -0.075, 0.075, -0.05, 0.05, k % 2 ? c.mauve : c.white)); arm.add(at(cylZ(0.12, 0.14, c.ironHi, 14), 0, 0, 0)); P.push(at(arm, 0.44, 0.72, -0.2));
  return { obj: group(P), tick: (t) => { const u = mod(t, 9), down = smooth(3.6, 4.4, u) * (1 - smooth(6.6, 7.6, u)); arm.rotation.z = 1.12 * (1 - down) - 0.42 * down; lit.visible = down < 0.5; } };
});

// The DMA ring: the 2D drawing's carousel on a pedestal, cards clipped round its rim. It moves on by one card at a time, and the card at the front is lit.
def('bf-dmaring', 'Carousel of cards', 'Descriptor Carousel', 'A carousel with eight cards clipped to its rim, turning one card at a time. Each card says where in memory a piece of work lies; the device takes the next, does it, and goes round for ever.', ({ M }) => {
  const c = pal(M), P = [at(cylY(0.4, 0.12, c.ironLo, 22), 0, 0.06, 0), at(cylY(0.27, 0.1, c.iron, 20), 0, 0.17, 0), at(cylY(0.08, 0.5, c.ironHi, 12), 0, 0.42, 0.14)], W = group(ring(0.68, 0.06, c.ironHi), at(cylZ(0.17, 0.16, c.mauve, 18), 0, 0, 0)), Y = 1.2, N = 8, cards = [];
  P.push(rod([0, 0.6, 0.14], [0, Y, 0.14], 0.07, c.iron, 10), at(cylZ(0.1, 0.24, c.ironHi, 12), 0, Y, 0.08)); for (let k = 0; k < 4; k++) { const a = (k / 4) * PI; W.add(rod([-Math.cos(a) * 0.66, -Math.sin(a) * 0.66, 0], [Math.cos(a) * 0.66, Math.sin(a) * 0.66, 0], 0.03, c.iron, 6)); }
  for (let k = 0; k < N; k++) { const g = group(box(-0.15, 0.15, -0.2, 0.2, -0.03, 0.03, k % 2 ? c.mauve : c.white), box(-0.1, 0.1, 0.04, 0.09, -0.045, -0.03, c.dark), box(-0.1, 0.03, -0.08, -0.03, -0.045, -0.03, c.dark), box(-0.06, 0.06, 0.16, 0.26, -0.06, 0.06, c.ironLo)); P.push(g); cards.push(g); }
  const mark = flat([[-0.12, 0], [0.12, 0], [0, -0.17]], -0.06, 0.02, c.litC); P.push(at(mark, 0, 2.18, 0), at(W, 0, Y, 0));
  return { obj: low(P, 0.88), tick: (t) => { const u = t / 1.7, n = Math.floor(u), a = ((n + smooth(0.55, 1, u - n)) / N) * 2 * PI; W.rotation.z = -a; cards.forEach((g, k) => { const b = PI / 2 + (k / N) * 2 * PI - a; g.position.copy(V(Math.cos(b) * 0.7, Y + Math.sin(b) * 0.7, -0.1)); }); mark.visible = u - n < 0.5; } };
});

// The crossbar: the 2D drawing's patchbay cabinet on two stubby feet, sockets in rows, two cords draped across. A light runs out of one socket and into the other at the far end of its cord.
def('bf-crossbar', 'Patchbay with two cords', 'Fabric Patchbay', 'A cabinet of sockets with cords plugged across. Any device can be joined to any other, and two pairs can talk at the same moment without getting in each other\u2019s way.', ({ M }) => {
  const c = pal(M), P = [box(-0.92, 0.92, 0.2, 1.72, -0.22, 0.3, c.whiteLo), box(-0.98, 0.98, 1.7, 1.8, -0.27, 0.34, c.white), box(-0.98, 0.98, 0.16, 0.26, -0.27, 0.34, c.white), box(-0.82, 0.82, 0.34, 1.62, -0.24, -0.22, c.dark)]; for (const s of [-1, 1]) P.push(box(s * 0.72 - 0.14, s * 0.72 + 0.14, 0, 0.18, -0.26, 0.28, c.ironLo));
  const X = [-0.6, -0.2, 0.2, 0.6], Y = [1.42, 1.12, 0.82, 0.52], hole = (x, y) => P.push(at(ring(0.075, 0.03, c.ironHi), x, y, -0.25)); for (const x of X) for (const y of Y) hole(x, y);
  const cord = (a, b, sag, m) => { const q = new THREE.CatmullRomCurve3([V(...a, -0.24), V(a[0], a[1], -0.36), V((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - sag, -0.42), V(b[0], b[1], -0.36), V(...b, -0.24)]), g = new THREE.Mesh(new THREE.TubeGeometry(q, 26, 0.045, 8), m); P.push(g); for (const e of [a, b]) P.push(at(cylZ(0.075, 0.14, m, 12), e[0], e[1], -0.31)); return q; };
  const A = cord([-0.6, 1.42], [0.2, 0.82], 0.12, c.mauve), B = cord([0.6, 1.42], [-0.2, 1.12], 0.22, c.teal), a = ball(0.075, c.litM), b = ball(0.075, c.litC); P.push(a, b);
  return { obj: group(P), tick: (t) => { const u = mod(t / 2.2, 1.6), v = mod(t / 2.6 + 0.7, 1.6); a.visible = u < 1; b.visible = v < 1; a.position.copy(A.getPoint(Math.min(1, u))); b.position.copy(B.getPoint(Math.min(1, v))); a.position.z += 0.02; b.position.z += 0.02; } };
});

// Memory-mapped registers: the 2D drawing's box of four openings, two with key-cards sticking out; here on legs, a number over each opening. A card slides in, and another out: the device answers in the same place.
def('bf-mmio', 'Pigeonholes with cards', 'MMIO Pigeonhole', 'A box of numbered pigeonholes on legs. To the processor each is just an address in memory, but behind it sits a device: put a value in this one and the fan turns faster, look in that one and read the heat.', ({ M }) => {
  const c = pal(M), P = [box(-0.96, 0.96, 0.62, 1.86, -0.2, 0.34, c.mauveLo), box(-1.02, 1.02, 1.84, 1.92, -0.25, 0.38, c.ironHi), box(-1.02, 1.02, 0.56, 0.64, -0.25, 0.38, c.ironHi)]; for (const s of [-1, 1]) for (const z of [-0.14, 0.26]) P.push(box(s * 0.84 - 0.06, s * 0.84 + 0.06, 0, 0.58, z - 0.05, z + 0.05, c.ironLo)); P.push(box(-0.84, 0.84, 0.2, 0.27, 0.2, 0.3, c.ironLo));
  const at4 = [[-0.6, 1.5], [0, 1.5], [0.6, 1.5], [-0.6, 0.92], [0, 0.92], [0.6, 0.92]], cards = [], ink = c.dark; at4.forEach(([x, y], i) => { P.push(box(x - 0.24, x + 0.24, y - 0.21, y + 0.13, -0.23, -0.2, c.whiteLo), box(x - 0.2, x + 0.2, y - 0.17, y + 0.09, -0.235, -0.23, ink), box(x - 0.13, x + 0.13, y + 0.16, y + 0.27, -0.23, -0.2, c.white), box(x - 0.08, x + 0.04 + 0.02 * (i % 3), y + 0.195, y + 0.235, -0.24, -0.23, ink));
    if (i === 0 || i === 4 || i === 5) { const g = group(box(-0.14, 0.14, -0.12, 0.02, -0.34, 0.06, c.white), box(-0.14, 0.14, -0.12, 0.02, -0.36, -0.34, i === 4 ? c.teal : c.mauve)); cards.push(g); P.push(at(g, x, y, -0.2)); } });
  return { obj: group(P), tick: (t) => cards.forEach((g, i) => { const u = mod(t + i * 2.3, 7), k = smooth(1, 1.6, u) * (1 - smooth(4.2, 4.8, u)); g.position.z = -(-0.2 + 0.26 * k); }) };
});

// Hot-plug: the 2D drawing's ejector latch at a slot's end, here with its slot and a card in it, contacts down. The lever goes over, the card comes up; it is pressed home again and the light turns.
def('bf-retimer', 'Slot, card and latch', 'Hot-Plug Latch', 'A slot with a card in it and a lever at its end. Some machines let you pull a card while everything runs: throw the lever, wait for the light, and lift it out. Pull without asking, and the system finds out the hard way.', ({ M }) => {
  const c = pal(M), P = [box(-1.05, 1.05, 0, 0.1, -0.36, 0.36, c.ironLo), box(-0.95, 0.72, 0.1, 0.44, -0.2, -0.07, c.whiteLo), box(-0.95, 0.72, 0.1, 0.44, 0.07, 0.2, c.whiteLo), box(-1.0, -0.88, 0.1, 0.5, -0.2, 0.2, c.white), box(0.66, 0.96, 0.1, 0.62, -0.2, 0.2, c.white)];
  const card = group(box(-0.84, 0.62, 0.2, 1.24, -0.03, 0.03, c.tealLo), box(-0.84, 0.62, 1.22, 1.28, -0.045, 0.045, c.ironHi), box(-0.34, 0.24, 0.42, 0.98, -0.1, -0.03, c.dark), box(-0.27, 0.17, 0.49, 0.91, -0.115, -0.1, c.ironHi)); for (let k = 0; k < 9; k++) card.add(box(-0.78 + k * 0.155, -0.7 + k * 0.155, 0.02, 0.2, -0.035, 0.035, k === 2 ? c.dark : c.white)); for (const [x, y] of [[-0.68, 0.95], [-0.68, 0.7], [-0.68, 0.45], [0.44, 0.95], [0.44, 0.45]]) card.add(box(x - 0.08, x + 0.08, y - 0.07, y + 0.07, -0.07, -0.03, c.mauve)); P.push(card);
  const lever = group(box(-0.07, 0.07, -0.06, 0.66, -0.1, 0.1, c.mauve), box(-0.2, 0.07, 0.6, 0.76, -0.12, 0.12, c.mauve), at(cylZ(0.09, 0.3, c.ironHi, 12), 0, 0, 0)); P.push(at(lever, 0.82, 0.62, 0)); const on = at(cylZ(0.06, 0.04, c.litC, 12), 0.81, 0.3, -0.22), off = at(cylZ(0.06, 0.04, c.litM, 12), 0.81, 0.3, -0.22); P.push(on, off);
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), k = smooth(2.6, 3.3, u) * (1 - smooth(6.2, 7, u)); lever.rotation.z = -0.95 * k; card.position.y = 0.12 + 0.34 * smooth(0.35, 1, k); off.visible = k > 0.03; on.visible = !off.visible; } };
});

// Flow control: the 2D drawing's tally counter, a plunger on top and three drums behind a window. A press, and it counts one down; at zero it is given back its credits.
def('bf-lane', 'Tally counter', 'Credit Clicker', 'A tally counter as big as a safe. Before anything may be sent, the far end says how many it has room for. Each packet costs one click, and at zero the sender waits until some are given back.', ({ M }) => {
  const c = pal(M), P = [box(-0.86, 0.86, 0, 0.14, -0.38, 0.38, c.ironLo), at(cylZ(0.76, 0.5, c.ironHi, 32), 0, 0.88, 0), at(cylZ(0.66, 0.06, c.mauveLo, 32), 0, 0.88, -0.26), box(-0.56, 0.56, 0.66, 1.2, -0.33, -0.27, c.ironLo), box(-0.5, 0.5, 0.71, 1.15, -0.34, -0.33, c.white), box(-0.4, 0.4, 0.36, 0.44, -0.31, -0.29, c.ironHi), at(cylX(0.13, 0.16, c.iron, 14), 0.82, 0.88, 0), at(cylX(0.2, 0.08, c.mauve, 16), 0.93, 0.88, 0), at(cylY(0.16, 0.18, c.iron, 16), 0, 1.7, 0)];
  const D = [-0.32, 0, 0.32].map((x) => Array.from({ length: 10 }, (_, n) => { const g = digit(n, x, 0.93, -0.345, 0.07, c.dark); P.push(g); return g; }));
  const top = group(at(cylY(0.09, 0.3, c.white, 14), 0, 0, 0), at(cylY(0.25, 0.09, c.mauve, 20, 0.2), 0, 0.18, 0)); P.push(top);
  return { obj: low(P, 0.9), tick: (t) => { const u = mod(t, 9.6), n = Math.floor(u), left = u < 8 ? 7 - Math.min(7, n) : 0, f = u - n, press = u < 7.4 ? smooth(0.0, 0.1, f) * (1 - smooth(0.18, 0.34, f)) : 0; top.position.y = 1.9 - 0.12 * press; const s = [0, 0, u > 9 ? 8 : left]; D.forEach((d, i) => d.forEach((g, k) => { g.visible = k === s[i]; })); } };
});

// The packet: the 2D drawing's dispatch capsule lying in its cradle. It opens: header, load and check sum are three pieces in one shell.
def('bf-tlp', 'Capsule in its cradle', 'TLP Capsule', 'A dispatch capsule in a cradle. On this bus nothing travels loose: each packet has a head that says where it goes, the load itself, and a check at the end, so that the far side can tell if it was hurt on the way.', ({ M }) => {
  const c = pal(M), P = [box(-0.9, 0.9, 0, 0.12, -0.38, 0.38, c.ironLo)], Y = 0.98; for (const x of [-0.52, 0.52]) P.push(box(x - 0.08, x + 0.08, 0.1, 0.62, -0.3, 0.3, c.iron), box(x - 0.09, x + 0.09, 0.5, 0.86, -0.4, -0.3, c.iron), box(x - 0.09, x + 0.09, 0.5, 0.86, 0.3, 0.4, c.iron)); P.push(box(-0.5, 0.5, 0.26, 0.34, -0.06, 0.06, c.iron));
  P.push(at(cylX(0.36, 0.86, c.white, 24), 0, Y, 0), at(cylX(0.385, 0.16, c.mauve, 24), 0, Y, 0)); for (const x of [-0.26, 0.26]) P.push(at(cylX(0.37, 0.04, c.whiteLo, 24), x, Y, 0)); P.push(at(cylX(0.26, 1.36, c.litC, 20), 0, Y, 0)); // what glows inside when the ends come off
  const cap = (s) => { const g = group(at(cylX(0.38, 0.22, c.mauve, 24), s * 0.11, 0, 0)), d = ball(0.36, c.ironHi); d.scale.set(0.62, 1, 1); g.add(at(d, s * 0.2, 0, 0), at(cylX(0.1, 0.12, c.ironLo, 12), s * 0.44, 0, 0)); P.push(g); return g; }, l = cap(-1), r = cap(1);
  return { obj: group(P), tick: (t) => { const u = mod(t, 8), k = smooth(2.4, 3.4, u) * (1 - smooth(5.8, 6.8, u)); at(l, -0.43 - 0.24 * k, Y, 0); at(r, 0.43 + 0.24 * k, Y, 0); } };
});

// The root complex: the 2D drawing's rack chassis on a stand, two rows of ports with a lamp under each. The lamps run from port to port.
def('bf-pcieswitch', 'Chassis with two rows of ports', 'Root Complex', 'A steel chassis with two rows of ports. This is the root: every card, disk and network plug in the machine hangs from it, and the processor finds them by asking each port in turn who is there.', ({ M }) => {
  const c = pal(M), P = [box(-1.0, 1.0, 0.56, 1.6, -0.24, 0.34, c.iron), box(-1.14, -1.0, 0.62, 1.54, -0.28, -0.2, c.ironHi), box(1.0, 1.14, 0.62, 1.54, -0.28, -0.2, c.ironHi), box(-0.92, 0.92, 0.64, 1.52, -0.26, -0.24, c.dark), box(-1.04, 1.04, 1.58, 1.66, -0.28, 0.38, c.ironHi)]; for (const s of [-1, 1]) P.push(box(s * 0.82 - 0.07, s * 0.82 + 0.07, 0, 0.58, -0.2, 0.3, c.ironLo), at(cylZ(0.035, 0.03, c.dark, 8), s * 1.07, 1.44, -0.29), at(cylZ(0.035, 0.03, c.dark, 8), s * 1.07, 0.72, -0.29)); P.push(box(-0.8, 0.8, 0.22, 0.3, -0.02, 0.1, c.ironLo));
  const lamps = []; for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { const x = -0.7 + k * 0.35, y = 1.28 - r * 0.42; P.push(box(x - 0.13, x + 0.13, y - 0.1, y + 0.12, -0.3, -0.26, c.white), box(x - 0.09, x + 0.09, y - 0.06, y + 0.08, -0.305, -0.3, c.dark), box(x - 0.08, x + 0.08, y - 0.2, y - 0.15, -0.275, -0.26, c.ironLo)); const l = box(x - 0.09, x + 0.09, y - 0.215, y - 0.145, -0.29, -0.262, r ? c.litM : c.litC); lamps.push(l); P.push(l); }
  return { obj: group(P), tick: (t) => { const n = Math.floor(t * 2.4) % 14; lamps.forEach((l, i) => { l.visible = i <= n && !(n > 11 && n % 2); }); } };
});

// Joined to the version's seats by build.py. In the mix each seat is filled in this order; the two cabinets of sockets never stand side by side.
const F = 0, Z = 7.06, A = ['bf-iommu', 'bf-dmaring', 'bf-retimer', 'bf-tlp', 'bf-lane'], B = ['bf-pcieswitch', 'bf-crossbar', 'bf-mmio'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'inlet', mount: 'floor', at: [-4.15, F, Z], yaw: 5, scale: 0.9, label: 'on the ledge under the inlets', only: [...B, 'bf-iommu'] },
  { id: 'name', mount: 'floor', at: [-1.15, F, Z], yaw: 3, scale: 0.9, label: 'on the ledge under the name', only: A },
  { id: 'valve', mount: 'floor', at: [3.75, F, Z], yaw: -4, scale: 0.9, label: 'on the ledge under the valve', only: [...A, ...B] },
  { id: 'outlet', mount: 'floor', at: [6.75, F, Z], yaw: -6, scale: 0.9, label: 'on the ledge under the outlets', only: A },
  // seen alone only: nearer, on the walkway
  { id: 'near', mount: 'floor', at: [3.0, F, 5.3], yaw: -8, scale: 0.86, label: 'on the walkway', mix: false, prefer: [...A, ...B] },
];
}

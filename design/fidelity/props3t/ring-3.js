// Ring −3's props as three.js objects under the sea overhead (ring-3/z6-3t, the picked shot). The game's own prop types (src/layers/ring-3.ts, their Field Manual
// entries): the parts of a chip, each the same thing as its 2D drawing, white on black as there, and as large as a person so that they stand on the rocks
// like things left on a shore (owner: "props should never grow tiny, when too small, just make the model itself logically larger"). None has a face.
// The seats stand on the rocks of props3t/ring-3.play.js (`dress`).
{
const K = T3, { THREE, box, V } = K, VID = 'ring-3/z6-3t';
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, r2 = r) => new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), m); // r2: its top
const cylZ = (r, h, m, seg = 20) => { const c = cylY(r, h, m, seg); c.rotation.x = Math.PI / 2; return c; };
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const rod = (a, b, r, m, seg = 6) => { const A = V(...a), B = V(...b), d = B.clone().sub(A), c = cylY(r, d.length(), m, seg); c.position.copy(A).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return c; };
// the greys of a thing lit from the water overhead, not white: critters are the bright ones here
const paint = (M) => ({ white: M('critter', { colour: '#c4c8d4', fill: 0.4 }), pale: M('critter', { colour: '#8e8e96', fill: 0.32 }), mid: M('critter', { colour: '#6a6a6a', fill: 0.28 }), dark: M('critter', { colour: '#404040', fill: 0.25 }), ink: M('critter', { colour: '#0c0c0c', fill: 0 }), lit: M('critter', { colour: '#d0d4e0', emissive: '#7c7c84' }), lamp: M('critter', { colour: '#ffffff', emissive: '#ffffff' }) });
const D = (id, name, game, how, build) => P3.def(id, { layer: 'ring-3', name, game, how, mount: 'floor', build: ({ M }) => build(paint(M)) });

// The 2D drawing's mast: two legs, two rungs, a lamp, and a bar of signal on either side that comes and goes.
D('r3-guard', 'Lattice mast with a lamp', 'Hidden Beacon', 'A small lattice mast with a lamp on top and a curl of signal on either side. It answers a ping even when the machine is asleep.', (p) => {
  const g = [box(-0.72, 0.72, 0, 0.14, -0.5, 0.5, p.dark)], top = 1.75, foot = 0.55;
  for (const x of [-1, 1]) for (const z of [-1, 1]) g.push(rod([x * foot, 0.14, z * 0.36], [x * 0.07, top, z * 0.05], 0.055, p.white));
  for (const y of [0.55, 1.0, 1.38]) { const k = 1 - (y - 0.14) / (top - 0.14), a = 0.07 + (foot - 0.07) * k, b = 0.05 + 0.31 * k; for (const z of [-b, b]) g.push(box(-a, a, y - 0.04, y + 0.04, z - 0.035, z + 0.035, p.white)); for (const x of [-a, a]) g.push(box(x - 0.035, x + 0.035, y - 0.04, y + 0.04, -b, b, p.pale)); }
  g.push(at(cylY(0.17, 0.08, p.mid, 12), 0, top + 0.03, 0), at(new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), p.lamp), 0, top + 0.2, 0));
  const waves = [0.42, 0.68].map((r) => group([0, Math.PI].map((a) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 6, 12, 1.5), p.lit); t.rotation.z = a - 0.75; t.position.set(0, top + 0.2, 0); return t; }))); g.push(...waves);
  return { obj: group(g), tick: (t) => { const u = (t % 3) / 3; waves.forEach((w, i) => { w.visible = u > 0.12 + i * 0.12 && u < 0.62 + i * 0.12; }); } };
});

// The cross inside a square that a chip printer lines up on, as a mark on a post by the water.
D('r3-align', 'Target board on a post', 'Alignment Mark', 'A square board with a cross right through it: the mark a chip printer lines every layer up on.', (p) => {
  const y = 1.45, r = 0.68, z = -0.06, g = [at(cylY(0.4, 0.14, p.dark, 8), 0, 0.07, 0), box(-0.07, 0.07, 0.14, 0.8, 0.02, 0.16, p.mid), box(-r, r, y - r, y + r, z, 0.02, p.ink)], w = 0.075;
  for (const s of [-1, 1]) g.push(box(-0.44, 0.44, y + s * 0.4 - w, y + s * 0.4 + w, z - 0.05, z, p.white), box(s * 0.4 - w, s * 0.4 + w, y - 0.32, y + 0.32, z - 0.05, z, p.white));
  g.push(box(-0.9, 0.9, y - w, y + w, z - 0.09, z - 0.05, p.lit), box(-w, w, y - 0.9, y + 0.9, z - 0.09, z - 0.05, p.lit), box(-0.12, 0.12, y - 0.12, y + 0.12, z - 0.11, z - 0.09, p.ink));
  return group(g);
});

// Three alike in a row, as in the drawing; each a can with the black stripe and the scored top that make it a capacitor.
D('r3-capbank', 'Three capacitors in a row', 'Capacitor Bank', 'Three white cans in a row, a black stripe down each and a cross scored in its lid: they hold a little charge ready.', (p) => {
  const g = [box(-1.12, 1.12, 0, 0.16, -0.42, 0.42, p.dark)];
  for (const x of [-0.72, 0, 0.72]) { g.push(at(cylY(0.31, 0.12, p.ink, 18), x, 0.22, 0), at(cylY(0.3, 1.06, p.white, 18), x, 0.81, 0), at(cylY(0.27, 0.06, p.pale, 18), x, 1.37, 0)); const s = group(box(-0.1, 0.1, 0.3, 1.32, -0.325, -0.27, p.ink), box(-0.06, 0.06, 0.78, 0.85, -0.335, -0.3, p.white)); s.rotation.y = 0.35; g.push(at(s, x, 0, 0)); // the stripe with its minus
    for (const a of [0.4, 0.4 + Math.PI / 2]) { const c = box(-0.22, 0.22, 0, 0.02, -0.03, 0.03, p.ink); c.position.y = 1.4; c.rotation.y = a; const q = group(c); q.position.copy(V(x, 0, 0)); g.push(q); } }
  return group(g);
});

// The drawing's chip: a square body with a notch and a dot, standing on four legs in its socket.
D('r3-bootrom', 'Chip in its socket', 'Mask ROM', 'A sealed chip standing on its legs in a socket, a notch and a dot to say which way round it goes. What it holds was made with it and never changes.', (p) => {
  const g = [box(-0.98, 0.98, 0, 0.3, -0.42, 0.42, p.mid), box(-0.84, 0.84, 0.3, 0.32, -0.3, 0.3, p.ink)];
  for (const x of [-0.57, -0.19, 0.19, 0.57]) for (const z of [-0.2, 0.2]) g.push(box(x - 0.07, x + 0.07, 0.3, 0.68, z - 0.035, z + 0.035, p.lit));
  g.push(box(-0.8, 0.8, 0.68, 1.7, -0.28, 0.28, p.pale), box(-0.2, 0.2, 1.52, 1.71, -0.3, 0.29, p.ink), at(cylZ(0.09, 0.04, p.ink, 10), -0.55, 1.42, -0.29));
  for (const [y, w] of [[1.1, 0.5], [0.92, 0.32]]) g.push(box(-w, w, y - 0.04, y + 0.04, -0.3, -0.28, p.dark)); // its printed lines
  return group(g);
});

// The drawing is a thermometer with two ticks.
D('r3-thermal', 'Thermometer', 'Thermal Diode', 'A thermometer on a stand, its column creeping up and down: a chip keeps watch on how warm it gets.', (p) => {
  const g = [box(-0.55, 0.55, 0, 0.14, -0.36, 0.36, p.dark), box(-0.4, 0.4, 0.14, 2.05, 0.06, 0.16, p.ink), at(new THREE.Mesh(new THREE.SphereGeometry(0.31, 16, 12), p.lit), 0, 0.5, -0.17)];
  for (const s of [-1, 1]) g.push(box(s * 0.17 - 0.045, s * 0.17 + 0.045, 0.72, 1.86, -0.12, 0.08, p.white)); g.push(box(-0.215, 0.215, 1.84, 1.95, -0.12, 0.08, p.white));
  for (let i = 0; i < 4; i++) g.push(box(0.24, i % 2 ? 0.34 : 0.4, 0.95 + i * 0.25, 1.01 + i * 0.25, -0.02, 0.06, p.white));
  const col = box(-0.09, 0.09, 0, 1, -0.06, 0.02, p.lit); col.geometry.translate(0, 0, 0); col.position.y = 0.7; g.push(col);
  return { obj: group(g), tick: (t) => { col.scale.y = 0.62 + 0.36 * Math.sin((t * Math.PI * 2) / 9); } };
});

// One wire in an arch from pad to pad, thick as a rope here.
D('r3-bondwire', 'Wire arch between two pads', 'Gold Bondwire', 'One bright wire in an arch from a pad on the chip to a pad on its frame: everything the chip says goes over wires like this.', (p) => {
  const pts = Array.from({ length: 17 }, (_, i) => { const u = i / 16; return V(-0.92 + 1.84 * u, 0.42 + 1.18 * Math.sin(Math.PI * u) ** 0.8 - 0.0 * u, 0); });
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.095, 8), p.lit), g = [wire];
  for (const s of [-1, 1]) g.push(box(s * 0.92 - 0.32, s * 0.92 + 0.32, 0, 0.3, -0.34, 0.34, p.mid), box(s * 0.92 - 0.24, s * 0.92 + 0.24, 0.3, 0.36, -0.26, 0.26, p.white), at(new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), p.lit), s * 0.92, 0.43, 0));
  return group(g);
});

// The drawing: a block, a needle down from it, and the die it touches. The arm behind holds it up.
D('r3-probe', 'Needle on a chip', 'Microprobe Needle', 'A thick arm holds a needle whose point just touches a bare chip, to listen to one wire of it.', (p) => {
  const tip = cylY(0.012, 0.62, p.lit, 10, 0.13), g = [box(-0.72, 0.72, 0, 0.16, -0.5, 0.5, p.dark), box(-0.42, 0.42, 0.16, 0.26, -0.36, 0.2, p.white), box(-0.32, 0.32, 0.26, 0.275, -0.27, 0.11, p.ink), box(-0.14, 0.14, 0.16, 1.72, 0.24, 0.46, p.mid)];
  for (const x of [-0.22, 0, 0.22]) g.push(box(x - 0.03, x + 0.03, 0.275, 0.285, -0.25, 0.09, p.pale));
  const arm = group(box(-0.36, 0.36, 1.32, 1.86, -0.36, 0.24, p.white), box(-0.22, 0.22, 1.46, 1.72, -0.38, -0.36, p.ink), at(cylY(0.12, 0.4, p.pale, 10), 0, 1.12, -0.08), at(tip, 0, 0.61, -0.08));
  return { obj: group(g, arm), tick: (t) => { const u = (t % 5) / 5, k = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (u - 0.55) / 0.35)))); arm.position.y = 0.16 * k; } }; // lifts off, and touches down again
});

// The armoured mailbox between the machine and what hides below it: a chute's tube on top, a hinged slot, a heavy foot.
D('r3-mailbox', 'Armoured mailbox', 'HECI Chute', 'An armoured mailbox with a hinged slot and a tube out of its top. Computer and hidden computer leave each other notes in it.', (p) => {
  const g = [box(-0.72, 0.72, 0, 0.16, -0.46, 0.46, p.dark), box(-0.36, 0.36, 0.16, 0.8, -0.28, 0.28, p.mid), box(-0.64, 0.64, 0.8, 1.72, -0.4, 0.4, p.white), box(-0.7, 0.7, 1.72, 1.82, -0.46, 0.46, p.pale), at(cylY(0.15, 0.32, p.mid, 12), 0, 1.98, 0), at(cylY(0.21, 0.08, p.white, 12), 0, 2.12, 0)];
  g.push(box(-0.46, 0.46, 1.16, 1.56, -0.42, -0.4, p.ink)); for (const x of [-0.52, 0.52]) for (const y of [0.92, 1.62]) g.push(at(cylZ(0.045, 0.04, p.ink, 8), x, y, -0.41)); g.push(box(-0.2, 0.2, 0.92, 0.98, -0.42, -0.4, p.ink));
  const flap = group(box(-0.42, 0.42, -0.2, 0, -0.05, 0, p.pale)); flap.position.copy(V(0, 1.55, -0.42)); const note = box(-0.26, 0.26, 1.2, 1.42, -0.46, -0.42, p.lit); g.push(flap, note);
  return { obj: group(g), tick: (t) => { const u = (t % 6) / 6, up = Math.min(1, Math.max(0, (u - 0.5) / 0.06)) * (1 - Math.min(1, Math.max(0, (u - 0.8) / 0.06))); flap.rotation.x = -1.2 * up; note.visible = u > 0.55 && u < 0.79; } };
});

// Where they stand: on the rocks of ring-3.play.js. Three at once, since a day can have six critters and all that stands here stands along the water's edge. At the far left this wide lens
// draws a deep thing's side out long, so only shallow ones go there; what is wide would reach into the critter beside the stack.
const W = (px, py, z) => [((px - 215) * z) / 96, 1.6 - ((py - 142) * z) / 96, z];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'west', mount: 'floor', max: [9, 9, 0.81], at: W(25, 163, 7), yaw: 24, scale: 0.62, label: 'on the low rocks at the far left' },
  { id: 'stack', mount: 'floor', max: [1.9, 9, 9], at: W(249, 133, 17), yaw: -6, scale: 1.9, label: 'on the sea stack beyond the lighthouse’s islet' },
  { id: 'east', mount: 'floor', at: W(284, 166, 5.8), yaw: -16, scale: 0.6, label: 'on the near rocks at the right' },
  { id: 'alone', mount: 'floor', mix: false, at: W(240, 164, 5.6), yaw: -8, scale: 0.8, label: 'on the near rocks, in front', prefer: ['r3-guard', 'r3-align', 'r3-capbank', 'r3-bootrom', 'r3-thermal', 'r3-bondwire', 'r3-probe', 'r3-mailbox', 'bg-tunnel-wall'] },
];
}

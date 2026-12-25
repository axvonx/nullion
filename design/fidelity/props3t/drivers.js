// Drivers' props as three.js objects in the reduction bay (drivers/z5-3t, the picked shot). The game's own prop types (src/layers/drivers.ts, their Field
// Manual entries), each the same thing as its 2D drawing, built as fittings of the machine hall and big enough to be read (owner: "props should never grow
// tiny, when too small, just make the model itself logically larger"). A prop stays in its place and has no face (owner, 2026-12-24). The scene's own
// metals, cream and lamp gold ("make sure to color everything accordingly"); the game's cyan and magenta only as small lights.
// The shot: eye 2.3 m at x -1.4, z -0.6; screen x = 150 + 190 (x + 1.4) / (z + 0.6), y = 66 + 190 (2.3 - y) / (z + 0.6). The gear frame's base is x -4.5 to
// 2.9, z 6.45 to 8.3, 0.35 high. The cursor's lane is x 128 to 172.
{
const K = T3, { THREE, box, V } = K, VID = 'drivers/z5-3t';
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const cylY = (r, h, m, seg = 16, top = r) => new THREE.Mesh(new THREE.CylinderGeometry(top, r, h, seg), m);
const cylZ = (r, h, m, seg = 24) => { const c = cylY(r, h, m, seg); c.rotation.x = Math.PI / 2; return c; };
const cylX = (r, h, m, seg = 16) => { const c = cylY(r, h, m, seg); c.rotation.z = Math.PI / 2; return c; };
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const smooth = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const rbox = (x0, x1, y0, y1, z0, z1, r, m) => { // a box with rounded corners, seen from the front
  const s = new THREE.Shape(), Q = Math.PI / 2; s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.absarc(x1 - r, y0 + r, r, -Q, 0); s.lineTo(x1, y1 - r); s.absarc(x1 - r, y1 - r, r, 0, Q); s.lineTo(x0 + r, y1); s.absarc(x0 + r, y1 - r, r, Q, 2 * Q); s.lineTo(x0, y0 + r); s.absarc(x0 + r, y0 + r, r, 2 * Q, 3 * Q);
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 5 }); g.translate(0, 0, -z1); return new THREE.Mesh(g, m); };
const pal = (M) => ({ cream: M('sign', { colour: '#b4aa90', fill: 0.2 }), steel: M('steel', { colour: '#a09684' }), low: M('steel', { colour: '#5c554a' }), dark: M('sign', { colour: '#1c1814', fill: 0 }), brass: M('brass', { colour: '#d0a850' }), red: M('haz', { colour: '#9c5a2c', fill: 0.3 }),
  lit: M('tok', { colour: '#ffe2a0', emissive: '#ffd890' }), cyan: M('critter', { colour: '#33bbbb', emissive: '#1a7a7a' }), mag: M('critter', { colour: '#bb33bb', fill: 0.1 }) });
const def = (id, name, game, mount, how, build) => P3.def(id, { layer: 'drivers', name, game, mount, how, build });

// The hard disk: the 2D drawing's open case, four screws, the platter on its white hub, and the arm on its magenta pivot.
def('dr-hdd', 'Open hard disk', 'Spinning Rust', 'floor', 'A hard disk with its lid off, standing on its edge: the platter spins and the arm swings in and out over it.', ({ M }) => {
  const c = pal(M), P = [], y0 = 0.16, cx = -0.2, cy = y0 + 0.64;
  for (const s of [-1, 1]) P.push(box(s * 0.5 - 0.12, s * 0.5 + 0.12, 0, y0 + 0.08, -0.3, 0.3, c.low)); // two feet
  P.push(rbox(-0.82, 0.82, y0, y0 + 1.28, -0.12, 0.16, 0.1, c.steel), box(-0.72, 0.72, y0 + 0.1, y0 + 1.18, -0.135, -0.12, c.dark));
  for (const x of [-0.75, 0.75]) for (const y of [0.07, 1.21]) P.push(at(cylZ(0.045, 0.05, c.brass, 8), x, y0 + y, -0.13));
  const plate = group(at(cylZ(0.49, 0.05, c.cream, 40), 0, 0, 0), at(cylZ(0.14, 0.1, c.brass), 0, 0, -0.02)); for (const [a, r] of [[0, 0.32], [2.1, 0.38], [4.2, 0.26]]) { const m = group(box(-0.09, 0.09, r - 0.035, r + 0.035, -0.04, -0.025, c.low)); m.rotation.z = a; plate.add(m); }
  P.push(at(plate, cx, cy, -0.17));
  const arm = group(at(cylZ(0.13, 0.14, c.mag, 16), 0, 0, -0.02), box(-0.66, 0.06, -0.045, 0.045, -0.06, -0.03, c.brass), box(-0.72, -0.58, -0.07, 0.07, -0.07, -0.03, c.red)); P.push(at(arm, 0.56, y0 + 0.26, -0.2));
  return { obj: group(P), tick: (t) => { plate.rotation.z = -t * 3; arm.rotation.z = -0.52 + 0.22 * Math.sin(t * 1.1); } };
});

// The oscilloscope: the 2D drawing's white case, dark screen with one sine, three round knobs down its right side.
def('dr-scope', 'Oscilloscope on its trolley', 'Wave Watcher', 'floor', 'A cream oscilloscope on a steel trolley, one bright wave running across its dark screen.', ({ M }) => {
  const c = pal(M), P = [], y0 = 0.62;
  for (const x of [-0.56, 0.56]) for (const z of [-0.26, 0.26]) P.push(box(x - 0.035, x + 0.035, 0.12, y0, z - 0.035, z + 0.035, c.steel), at(cylX(0.08, 0.06, c.dark, 12), x, 0.08, z));
  P.push(box(-0.66, 0.66, y0 - 0.06, y0, -0.36, 0.36, c.steel), box(-0.6, 0.6, 0.22, 0.27, -0.3, 0.3, c.low)); // its two shelves
  P.push(rbox(-0.64, 0.64, y0, y0 + 0.92, -0.3, 0.3, 0.07, c.cream), box(-0.56, 0.3, y0 + 0.1, y0 + 0.82, -0.32, -0.3, c.dark));
  for (let k = 0; k < 3; k++) P.push(at(cylZ(0.085, 0.1, k ? c.brass : c.red, 14), 0.46, y0 + 0.72 - k * 0.26, -0.33));
  for (const x of [-0.32, 0.32]) P.push(box(x - 0.03, x + 0.03, y0 + 0.92, y0 + 1.02, -0.04, 0.04, c.low)); P.push(box(-0.36, 0.36, y0 + 1.0, y0 + 1.06, -0.045, 0.045, c.low)); // handle
  const N = 20, dots = Array.from({ length: N }, () => { const b = box(-0.024, 0.024, -0.5, 0.5, -0.335, -0.32, c.cyan); P.push(b); return b; }), wave = (i, t) => 0.24 * Math.sin(i * 0.62 - t * 3);
  const run = (t) => dots.forEach((b, i) => { const a = wave(i - 0.5, t), z = wave(i + 0.5, t); b.position.x = -0.52 + i * 0.041; b.position.y = y0 + 0.46 + (a + z) / 2; b.scale.y = Math.abs(a - z) + 0.05; });
  run(0); return { obj: group(P), tick: run };
});

// The DIP switch: the 2D drawing's block of six slots; five toggles up, the third down.
def('dr-dip', 'Bank of six switches', 'DIP Switch', 'floor', 'A block of six slide switches on a stand: five up, the third one down. Somebody set them once, and nobody dares touch them.', ({ M }) => {
  const c = pal(M), P = [], y0 = 0.5;
  P.push(box(-0.6, 0.6, 0, 0.08, -0.3, 0.3, c.low)); for (const x of [-0.42, 0.42]) P.push(box(x - 0.06, x + 0.06, 0.08, y0 + 0.02, -0.06, 0.06, c.steel));
  P.push(box(-0.86, 0.86, y0, y0 + 0.86, -0.16, 0.16, c.red), box(-0.86, 0.86, y0 + 0.86, y0 + 0.91, -0.18, 0.18, c.brass));
  for (let k = 0; k < 6; k++) { const x = -0.675 + k * 0.27, up = k !== 2; P.push(box(x - 0.085, x + 0.085, y0 + 0.12, y0 + 0.74, -0.175, -0.16, c.dark), box(x - 0.07, x + 0.07, up ? y0 + 0.45 : y0 + 0.14, up ? y0 + 0.72 : y0 + 0.41, -0.27, -0.175, c.cream)); }
  return group(P);
});

// Memory-mapped registers: the 2D drawing's upright rack, four rows of a bulb and a switch, on a flat base.
def('dr-mmio', 'Rack of switches and lamps', 'MMIO Register Rack', 'floor', 'A tall steel rack with four rows, a lamp and a switch in each. Throw a switch and somewhere a machine starts.', ({ M }) => {
  const c = pal(M), P = [], lamps = [];
  P.push(box(-0.66, 0.66, 0, 0.12, -0.34, 0.34, c.low), box(-0.6, 0.6, 0.12, 0.18, -0.29, 0.29, c.brass), box(-0.54, 0.54, 0.18, 1.86, -0.22, 0.22, c.steel), box(-0.58, 0.58, 1.86, 1.93, -0.26, 0.26, c.brass));
  for (let k = 0; k < 4; k++) { const y = 1.62 - k * 0.4, s = k % 2 ? 1 : -1;
    P.push(box(-0.48, 0.48, y - 0.15, y + 0.15, -0.235, -0.22, c.dark)); const on = at(cylZ(0.1, 0.07, k % 2 ? c.cyan : c.lit, 14), -0.32, y, -0.26), off = at(cylZ(0.1, 0.07, c.low, 14), -0.32, y, -0.26); P.push(on, off); lamps.push([on, off]);
    P.push(box(-0.1, 0.4, y - 0.09, y + 0.09, -0.25, -0.235, c.low), box(0.15 + s * 0.13 - 0.1, 0.15 + s * 0.13 + 0.1, y - 0.075, y + 0.075, -0.33, -0.25, c.cream)); }
  return { obj: group(P), tick: (t) => lamps.forEach(([on, off], k) => { on.visible = Math.floor(t * 0.7 + k * 1.3) % 3 !== 0; off.visible = !on.visible; }) };
});

// The descriptor ring: the 2D drawing's turntable on stubby feet, eight trays round it, passing one fixed gate.
def('dr-ringbuf', 'Turntable with eight trays', 'Descriptor Carousel', 'floor', 'A tilted turntable with eight trays round its rim. It moves on one place at a time, and each tray stops once at the gate to be filled or emptied.', ({ M }) => {
  const c = pal(M), P = [];
  for (const x of [-0.5, 0.5]) for (const z of [-0.2, 0.3]) P.push(box(x - 0.08, x + 0.08, 0, 0.12, z - 0.08, z + 0.08, c.dark));
  P.push(box(-0.64, 0.64, 0.12, 0.26, -0.32, 0.42, c.steel), box(-0.2, 0.2, 0.26, 0.92, 0.12, 0.38, c.low));
  const T = group(), disc = group(); T.add(at(cylZ(0.74, 0.08, c.brass, 36), 0, 0, 0), at(cylZ(0.68, 0.06, c.dark, 36), 0, 0, -0.03), at(cylZ(0.12, 0.2, c.cream), 0, 0, -0.06), disc);
  for (let k = 0; k < 8; k++) { const g = group(box(-0.125, 0.125, 0.4, 0.62, -0.17, -0.06, k % 2 ? c.cream : c.red), box(-0.07, 0.07, 0.46, 0.56, -0.18, -0.17, c.dark), box(-0.015, 0.015, 0.12, 0.4, -0.08, -0.06, c.brass)); g.rotation.z = k * Math.PI / 4; disc.add(g); }
  T.add(box(-0.17, 0.17, 0.72, 0.86, -0.3, 0.04, c.steel), box(-0.17, 0.17, 0.62, 0.74, -0.3, -0.22, c.steel), at(cylZ(0.05, 0.04, c.cyan, 10), 0, 0.79, -0.32)); // the gate reaches over the rim at the top
  T.rotation.x = -0.42; P.push(at(T, 0, 0.98, 0));
  return { obj: group(P), tick: (t) => { const n = t / 1.6, i = Math.floor(n); disc.rotation.z = -(i + smooth(0.55, 1, n - i)) * Math.PI / 4; } };
});

// The knife switch: the 2D drawing's white slab, two terminals, and a hinged blade standing open between them.
def('dr-knifeswitch', 'Knife switch', 'Knife switch', 'floor', 'A slab of white marble with a great open switch on it: two copper blades on a hinge, one handle across them. Pull it down and the whole bay goes dark.', ({ M }) => {
  const c = pal(M), P = [];
  P.push(box(-0.56, 0.56, 0, 0.14, -0.28, 0.28, c.low), box(-0.52, 0.52, 0.14, 1.72, -0.06, 0.1, c.cream)); for (const x of [-0.42, 0.42]) for (const y of [0.26, 1.6]) P.push(at(cylZ(0.04, 0.05, c.low, 8), x, y, -0.07));
  for (const x of [-0.24, 0.24]) { P.push(box(x - 0.1, x + 0.1, 0.5, 0.72, -0.16, -0.06, c.brass), box(x - 0.1, x + 0.1, 1.24, 1.46, -0.09, -0.06, c.brass)); for (const s of [-1, 1]) P.push(box(x + s * 0.07 - 0.025, x + s * 0.07 + 0.025, 1.26, 1.44, -0.26, -0.09, c.brass)); }
  const B = group(); for (const x of [-0.24, 0.24]) B.add(box(x - 0.035, x + 0.035, 0, 0.84, -0.03, 0.03, c.red), at(cylX(0.06, 0.18, c.brass, 12), x, 0, 0)); B.add(box(-0.3, 0.3, 0.8, 0.9, -0.05, 0.05, c.dark), box(-0.07, 0.07, 0.9, 1.22, -0.06, 0.06, c.dark), at(cylY(0.09, 0.08, c.brass, 12), 0, 1.24, 0));
  B.rotation.x = 0.62; P.push(at(B, 0, 0.61, -0.14)); // standing open, leaning out of the slab
  return group(P);
});

// The USB plug: the 2D drawing's cable, moulded grip and slotted metal shell, hung by its cable. It turns itself over, and over again.
def('dr-usb', 'Plug that never fits', 'Third-Try Plug', 'hang', 'A huge flat plug hanging by its cable. It turns itself over, thinks again, and turns itself back: it never fits the first time.', ({ M }) => {
  const c = pal(M), P = [], G = group();
  P.push(at(cylY(0.05, 0.5, c.red, 10), 0, -0.25, 0)); G.add(at(cylY(0.09, 0.14, c.dark, 12), 0, -0.5, 0));
  G.add(rbox(-0.34, 0.34, -1.12, -0.55, -0.16, 0.16, 0.08, c.cream), box(-0.27, 0.27, -1.62, -1.12, -0.11, 0.11, c.steel), box(-0.21, 0.21, -1.635, -1.62, -0.06, 0.06, c.dark));
  for (const s of [-1, 1]) for (const x of [-0.13, 0.13]) G.add(box(x - 0.06, x + 0.06, -1.42, -1.27, Math.min(s * 0.11, s * 0.125), Math.max(s * 0.11, s * 0.125), c.dark)); // the two holes, on both its faces
  G.add(box(-0.35, 0.35, -0.7, -0.64, -0.17, 0.17, c.cyan)); // a coloured band round the grip: a mark on its front, over the two holes, would make a face
  P.push(G); return { obj: group(P), tick: (t) => { const n = t / 3.4, i = Math.floor(n); G.rotation.y = (i + smooth(0.62, 1, n - i)) * Math.PI; } };
});

// The mouse: the 2D drawing's white two-button mouse seen from above, its cord at the top; here it hangs by it.
def('dr-mouse', 'Mouse hung by its cord', 'PS/2 Rodent', 'hang', 'A big cream mouse with two buttons and a wheel, hung up by its own cord and swinging a little.', ({ M }) => {
  const c = pal(M), G = group(), b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), c.cream); b.scale.set(0.84, 1.18, 0.44); at(b, 0, -1.12, 0);
  G.add(at(cylY(0.035, 0.6, c.dark, 8), 0, -0.3, 0), b);
  const face = (x, y) => -0.22 * Math.sqrt(Math.max(0, 1 - (x / 0.42) ** 2 - ((y + 1.12) / 0.59) ** 2)); // how far its back stands out, so the seams lie on it
  for (let i = 0; i < 9; i++) { const y = -0.6 - i * 0.055; G.add(box(-0.02, 0.02, y - 0.03, y + 0.03, face(0, y) - 0.012, face(0, y) + 0.03, c.dark)); } for (let i = -7; i <= 7; i++) { const x = i * 0.052; G.add(box(x - 0.03, x + 0.03, -1.08, -1.045, face(x, -1.06) - 0.012, face(x, -1.06) + 0.03, c.dark)); }
  G.add(at(cylX(0.09, 0.09, c.mag, 14), 0, -0.82, -0.2));
  return { obj: group(G), tick: (t) => { G.rotation.z = 0.09 * Math.sin(t * 1.5); } };
});

// Joined into the one P3.seat call of this version (drivers.critters.js). In the mix each seat is filled in this order.
const FLOOR = ['dr-hdd', 'dr-scope', 'dr-dip', 'dr-mmio', 'dr-ringbuf', 'dr-knifeswitch'];
(P3.PROP_SEATS ??= {})[VID] = [
  { id: 'hoist', mount: 'hang', at: [4.85, 4.75, 8.7], yaw: -14, scale: 1, label: 'on the chain hoist, upper right', prefer: ['dr-usb', 'dr-mouse'] },
  { id: 'base', mount: 'floor', at: [2.18, 0.475, 6.86], yaw: -10, scale: 0.72, label: 'on the deck before the gears, at its right end', only: ['dr-mmio', 'dr-dip', 'dr-knifeswitch'] },
  { id: 'rock', mount: 'floor', at: [4.22, 0.33, 7.7], yaw: -20, scale: 0.74, label: 'on the pallet by the rock wall', only: FLOOR },
  { id: 'crate', mount: 'floor', at: [-4.86, 0.62, 4.52], yaw: 20, scale: 0.38, label: 'on the crate before the motor\u2019s bed', only: ['dr-hdd', 'dr-dip', 'dr-ringbuf'] },
  { id: 'aisle', mount: 'floor', at: [0.42, 0, 4.6], yaw: -6, scale: 0.54, label: 'on the slab before the gears', only: ['dr-scope', 'dr-hdd', 'dr-ringbuf'] },
  // seen alone only: nearer, on the open slab
  { id: 'near', mount: 'floor', at: [0.7, 0, 4.7], yaw: -12, scale: 0.7, label: 'on the slab before the gears', mix: false, prefer: FLOOR },
];
}

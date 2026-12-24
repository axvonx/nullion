// Firmware's props as three.js objects in the vault aisle (firmware/a3t). The layer's game props (src/layers/firmware.ts,
// their Field Manual entries), each the same thing as its 2D drawing, built as vault fittings about half a metre across
// (owner: "props should never grow tiny"). A prop stays in its place and has no face. Each carries its own support, so it
// is never loose: a bracket arm off the deposit-box wall (mount wall), a deposit box pulled out of that wall (shelf), or
// a rod from the ceiling (hang).
// Scene coords: x right, y up from the floor, z away; screen x = 100 + 160 x / z, y = 80 - 160 (y - 1) / z. The box wall
// is at x -1 (doors proud to -0.966), the right wall with the vault door at x 1.6 (the door stands out to x 1.29), the
// ceiling at y 2.7. The floor, the lower right corner, the title and the cursor's lane (x 128..172) stay empty.
{
const K = T3, { THREE, box, V } = K, VID = 'firmware/a3t', L = 'firmware';
const ARM = 0.3;        // wall props: from their centre to the wall
const BOXARM = 0.41;    // shelf props: the same, longer, so what stands in the box is whole in the picture
const CEIL = 2.7;       // hung props: the seat is on the ceiling, the prop's middle HANG below it
const at = (m, x, y, z) => { m.position.copy(V(x, y, z)); return m; };
const group = (...xs) => { const g = new THREE.Group(); for (const x of xs.flat()) g.add(x); return g; };
const cylY = (r, h, m, seg = 12) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
const cylZ = (r, h, m, seg = 24) => { const c = cylY(r, h, m, seg); c.rotation.x = Math.PI / 2; return c; };
const cylX = (r, h, m, seg = 12) => { const c = cylY(r, h, m, seg); c.rotation.z = Math.PI / 2; return c; };
const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), m);
const rod = (a, b, r, m) => {
  const A = V(...a), B = V(...b), d = B.clone().sub(A), me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), m);
  me.position.copy(A).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return me;
};
const tube = (pts, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p))), 40, r, 7), m);
// the layer's four greens, as materials: each tone glows its own colour so it holds in the aisle's dark
const tones = (M) => ({
  black: M('seam', { colour: '#020e06', fill: 0 }),
  deep: M('dark', { colour: '#0a461e', fill: 0.3 }),
  mid: M('wheel', { colour: '#1ea046', fill: 0.35 }),
  pale: M('wheel', { colour: '#5cd880', fill: 0.45 }),
  glow: M('bulb', { colour: '#8cff9c', emissive: '#8cff9c' }),
});

// ---- supports ---------------------------------------------------------------------------------------------------------
// a bracket off the box wall: a plate on the doors, an arm behind the prop and a brace under it; `edge` is where the
// prop's own back ends on the left (local x, negative)
const bracket = (m, edge, y = 0) => [
  box(-ARM, -ARM + 0.035, y - 0.17, y + 0.07, -0.02, 0.14, m.deep),
  box(-ARM + 0.02, edge + 0.06, y - 0.025, y + 0.025, 0.045, 0.09, m.mid),
  rod([-ARM + 0.02, y - 0.14, 0.068], [edge + 0.03, y - 0.01, 0.068], 0.016, m.mid),
];
// a deposit box pulled out of the wall: its floor, two low long sides, and its end with the number plate and pull
const drawer = (m) => [
  box(-BOXARM, 0.27, -0.035, 0, -0.15, 0.15, m.deep),
  box(-BOXARM, 0.27, 0, 0.075, -0.15, -0.128, m.mid), box(-BOXARM, 0.27, 0.075, 0.09, -0.155, -0.123, m.pale),
  box(-BOXARM, 0.27, 0, 0.075, 0.128, 0.15, m.deep),
  box(0.27, 0.305, -0.05, 0.13, -0.165, 0.165, m.mid), box(0.305, 0.32, 0.055, 0.1, -0.06, 0.06, m.pale),
  box(0.305, 0.345, 0.005, 0.03, -0.05, 0.05, m.pale),
  box(-0.2, -0.04, 0.018, 0.058, -0.157, -0.15, m.black), box(-0.17, -0.07, 0.03, 0.046, -0.162, -0.157, m.pale),
];
P3.fwBox = (M) => group(drawer(tones(M))); // for the two that wake up (firmware.play.js): they stand in the same box
// a rod down from the ceiling to `y` (negative), with its flange
const hanger = (m, y, x = 0, z = 0) => [
  at(cylY(0.055, 0.025, m.deep), x, -0.012, z), at(cylY(0.014, -y, m.mid, 8), x, y / 2, z), at(cylY(0.028, 0.05, m.pale), x, y + 0.025, z),
];

// ---- wall ---------------------------------------------------------------------------------------------------------------
// Boot Selector Dial: square backplate, four detent blocks, the pointer knob at the top-left one (the lit one).
P3.def('fw-bootdial', { layer: L, name: 'Selector dial on a wall bracket', game: 'Boot Selector Dial', mount: 'wall',
  how: 'A square selector plate on a bracket off the box wall: a round dial with four detents, and a pointer knob turned hard to the lit one at the top left.',
  build: ({ M }) => {
    const m = tones(M), S = 0.235, parts = [...bracket(m, -S)];
    parts.push(box(-S, S, -S, S, -0.02, 0.045, m.mid), box(-S, S, S - 0.03, S, -0.032, -0.02, m.pale), box(-S, -S + 0.03, -S, S - 0.03, -0.032, -0.02, m.pale));
    parts.push(at(cylZ(0.19, 0.03, m.pale), 0, 0, -0.03), at(cylZ(0.164, 0.034, m.black), 0, 0, -0.038));
    for (const [sx, sy] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
      const lit = sx < 0 && sy > 0;
      parts.push(box(sx * 0.098 - 0.028, sx * 0.098 + 0.028, sy * 0.098 - 0.028, sy * 0.098 + 0.028, -0.068, -0.05, lit ? m.glow : m.mid));
    }
    const knob = group(at(cylZ(0.072, 0.07, m.mid), 0, 0, -0.085), at(cylZ(0.05, 0.02, m.pale), 0, 0, -0.128), box(-0.024, 0.024, 0, 0.125, -0.155, -0.12, m.glow), at(cylZ(0.016, 0.01, m.black), 0, 0, -0.162));
    knob.rotation.z = Math.PI / 4; parts.push(knob);
    // every so often the knob is nudged off its detent and springs back into it
    return { obj: group(parts), tick: (t) => { const u = t % 6; knob.rotation.z = Math.PI / 4 - (u < 0.8 ? 0.22 * Math.sin((u / 0.8) * Math.PI) : 0); } };
  } });

// Reset Switch: a dark square housing, a big bright rounded button in it.
P3.def('fw-reset', { layer: L, name: 'Reset button on a wall bracket', game: 'Reset Switch', mount: 'wall',
  how: 'A dark square housing on a bracket off the box wall with one big bright rounded button. Now and then it clicks in, as if the machine were being started again.',
  build: ({ M }) => {
    const m = tones(M), S = 0.215, parts = [...bracket(m, -S)];
    parts.push(box(-S, S, -S, S, -0.05, 0.045, m.deep));
    parts.push(box(-S, S, S - 0.028, S, -0.066, -0.05, m.pale), box(-S, S, -S, -S + 0.028, -0.066, -0.05, m.mid), box(-S, -S + 0.028, -S + 0.028, S - 0.028, -0.066, -0.05, m.pale), box(S - 0.028, S, -S + 0.028, S - 0.028, -0.066, -0.05, m.mid));
    for (const x of [-0.155, 0.155]) for (const y of [-0.155, 0.155]) parts.push(at(cylZ(0.018, 0.02, m.pale, 10), x, y, -0.06));
    parts.push(at(cylZ(0.148, 0.03, m.black), 0, 0, -0.058), at(new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.014, 8, 28), m.mid), 0, 0, -0.075));
    const dome = ball(0.115, m.glow); dome.scale.set(1, 1, 0.42);
    const cap = group(at(cylZ(0.115, 0.07, m.pale), 0, 0, -0.09), at(dome, 0, 0, -0.125)); parts.push(cap);
    return { obj: group(parts), tick: (t) => { const u = t % 5; cap.position.z = -(u < 0.45 ? 0.045 * Math.sin((u / 0.45) * Math.PI) : 0); } }; // V(): +z away is three's -z
  } });

// JTAG Header: a shroud, black inside, two rows of five square pins, on its little board.
P3.def('fw-jtag', { layer: L, name: 'Debug header on a wall bracket', game: 'JTAG Header', mount: 'wall',
  how: 'A ten-pin debug header built as big as a lunch box on a bracket off the box wall: a pale shroud with its key slot, black inside, two rows of five square pins, and a ribbon cable run back into the wall.',
  build: ({ M }) => {
    const m = tones(M), X = 0.235, Y = 0.125, w = 0.032, parts = [...bracket(m, -X, -0.02)];
    parts.push(box(-X - 0.015, X + 0.015, -Y - 0.03, Y + 0.03, -0.005, 0.045, m.deep), box(-X + w, X - w, -Y + w, Y - w, -0.02, -0.005, m.black));
    parts.push(box(-X, X, Y - w, Y, -0.11, -0.005, m.mid), box(-X, -X + w, -Y + w, Y - w, -0.11, -0.005, m.mid), box(X - w, X, -Y + w, Y - w, -0.11, -0.005, m.mid));
    for (const [a, b] of [[-X, -0.05], [0.05, X]]) parts.push(box(a, b, -Y, -Y + w, -0.11, -0.005, m.mid)); // the key slot in the lower wall
    parts.push(box(-X, X, Y - w, Y, -0.122, -0.11, m.pale), box(-X, -X + w, -Y + w, Y - w, -0.122, -0.11, m.pale), box(X - w, X, -Y + w, Y - w, -0.122, -0.11, m.pale), box(-X, -0.05, -Y, -Y + w, -0.122, -0.11, m.pale), box(0.05, X, -Y, -Y + w, -0.122, -0.11, m.pale));
    for (let k = 0; k < 5; k++) for (const y of [-0.045, 0.045]) { const x = -0.152 + k * 0.076; parts.push(box(x - 0.017, x + 0.017, y - 0.02, y + 0.02, -0.055, -0.02, m.glow)); }
    parts.push(box(-0.135, 0.015, -Y - 0.09, -Y - 0.028, 0.0, 0.04, m.pale)); // the ribbon's plug under the board
    parts.push(tube([[-0.06, -Y - 0.08, 0.02], [-0.08, -Y - 0.17, 0.05], [-0.19, -Y - 0.17, 0.08], [-ARM + 0.01, -Y - 0.11, 0.09]], 0.026, m.mid));
    return group(parts);
  } });

// ---- shelf (a pulled-out deposit box) -----------------------------------------------------------------------------------
// Save Icon Relic: the 3.5-inch floppy, standing in the box, leaning back a little.
P3.def('floppy-relic', { layer: L, name: 'Floppy disk in a pulled-out box', game: 'Save Icon Relic', mount: 'shelf',
  how: 'A 3.5 inch floppy disk as tall as a ledger, standing in a deposit box pulled out of the wall: the sliding metal shutter, the clipped corner, the paper label with its ruled lines.',
  build: ({ M }) => {
    const m = tones(M), S = 0.205, H = 0.42, parts = [];
    const s = new THREE.Shape(); s.moveTo(-S, 0); s.lineTo(S, 0); s.lineTo(S, H - 0.055); s.lineTo(S - 0.055, H); s.lineTo(-S, H); s.lineTo(-S, 0);
    const body = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }); body.translate(0, 0, -0.025);
    parts.push(new THREE.Mesh(body, m.mid));
    parts.push(box(-0.115, 0.135, H - 0.15, H - 0.004, -0.04, -0.025, m.pale), box(0.045, 0.095, H - 0.125, H - 0.028, -0.046, -0.04, m.black)); // shutter and window
    parts.push(box(-0.16, 0.16, 0.012, 0.215, -0.036, -0.025, m.glow));
    for (const y of [0.155, 0.105]) parts.push(box(-0.125, 0.125, y, y + 0.018, -0.04, -0.036, m.deep));
    for (const x of [-0.18, 0.165]) parts.push(box(x, x + 0.022, 0.02, 0.045, -0.034, -0.025, m.black));
    const disk = group(parts); disk.position.copy(V(-0.01, 0.002, 0.01)); disk.rotation.x = -0.12;
    return group(drawer(m), disk);
  } });

// POST Card: the plug-in card, edge contacts down in a socket block, the two-character readout stepping to bF, a lamp.
const SEG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '4': 'fgbc', '5': 'afgcd', '9': 'abcdfg', A: 'abcefg', b: 'cdefg', d: 'bcdeg', F: 'aefg' };
P3.def('fw-postcard', { layer: L, name: 'Diagnostic card in a pulled-out box', game: 'POST Card', mount: 'shelf',
  how: 'A diagnostic card standing in a socket inside a pulled-out deposit box: bright edge contacts, a lamp, and a two-character readout stepping through the start-up codes and stopping on BF.',
  build: ({ M }) => {
    const m = tones(M), W = 0.24, y0 = 0.13, y1 = 0.42, parts = [];
    parts.push(box(-0.2, 0.17, 0, 0.1, -0.05, 0.05, m.black), box(-0.2, 0.17, 0.085, 0.1, -0.06, -0.05, m.mid)); // the socket
    parts.push(box(-0.18, 0.15, 0.095, y0, -0.014, 0.014, m.deep));
    for (let k = 0; k < 8; k++) parts.push(box(-0.167 + k * 0.04, -0.143 + k * 0.04, 0.102, y0 + 0.005, -0.022, -0.014, m.glow)); // the contacts
    parts.push(box(-W, W, y0, y1, -0.018, 0.018, m.deep), box(-W, W, y1 - 0.02, y1, -0.026, -0.018, m.mid), box(-W, -W + 0.02, y0, y1 - 0.02, -0.026, -0.018, m.mid));
    parts.push(box(W, W + 0.018, y0 - 0.01, y1 + 0.035, -0.035, 0.035, m.pale)); // the card's metal end plate
    parts.push(box(-0.215, 0.085, y0 + 0.04, y1 - 0.035, -0.03, -0.018, m.black));
    const digit = (cx) => Object.fromEntries(Object.entries({ a: [0, 0.075, 1], g: [0, 0, 1], d: [0, -0.075, 1], f: [-0.042, 0.038, 0], b: [0.042, 0.038, 0], e: [-0.042, -0.038, 0], c: [0.042, -0.038, 0] })
      .map(([id, [x, y, flat]]) => { const cy = (y0 + y1) / 2 + 0.003, hw = flat ? 0.034 : 0.011, hh = flat ? 0.011 : 0.03, b = box(cx + x - hw, cx + x + hw, cy + y - hh, cy + y + hh, -0.042, -0.03, m.glow); parts.push(b); return [id, b]; }));
    const d0 = digit(-0.132), d1 = digit(0.005);
    const lamp = box(0.14, 0.2, y1 - 0.11, y1 - 0.055, -0.04, -0.018, m.glow), off = box(0.14, 0.2, y1 - 0.11, y1 - 0.055, -0.032, -0.018, m.mid); parts.push(lamp, off);
    parts.push(box(0.12, 0.22, y0 + 0.045, y0 + 0.105, -0.038, -0.018, m.black));
    const show = (d, ch) => { for (const [id, b] of Object.entries(d)) b.visible = SEG[ch].includes(id); };
    const codes = ['d4', '19', '2A', '55', '9A', 'b2'];
    const tick = (t) => { const u = t % 8, code = u < 3.6 ? codes[Math.floor(u / 0.6)] : 'bF'; show(d0, code[0]); show(d1, code[1]); lamp.visible = u >= 3.6 || Math.floor(u / 0.3) % 2 === 0; off.visible = !lamp.visible; };
    tick(4);
    return { obj: group(drawer(m), parts), tick };
  } });

// ---- hung from the ceiling ----------------------------------------------------------------------------------------------
// The Master Key: a great old key hung at a slant: a round open bow, a long thin shank, two teeth on one side at the tip.
P3.def('master-key', { layer: L, name: 'The key on its ring', game: 'The Master Key', mount: 'hang',
  how: 'One great key hung by a ring on a rod from the vault ceiling, hanging at a slant and swaying a little: a round open bow, a long thin shank and two cut teeth at the tip.',
  build: ({ M }) => {
    const m = tones(M), top = -1.04, x0 = -0.09, parts = [];
    const torus = (R, r, mt, y, z = 0) => at(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 36), mt), 0, y, z);
    // everything below the rod is measured from the ring it hangs by
    const R = 0.108, t = 0.032, cy = -0.052 - R, neck = cy - R - 0.01, end = neck - 0.335;
    const link = torus(0.047, 0.012, m.mid, -0.024); link.rotation.y = Math.PI / 2; // threaded through the bow
    parts.push(link, torus(R, t, m.pale, cy));
    parts.push(at(cylY(0.047, 0.035, m.glow), 0, neck, 0), at(cylY(0.027, neck - end, m.pale), 0, (neck + end) / 2, 0), at(ball(0.033, m.glow), 0, end, 0));
    for (const [y, len] of [[end + 0.004, 0.125], [end + 0.09, 0.09]]) parts.push(box(0.015, len, y, y + 0.05, -0.024, 0.024, m.glow));
    const key = group(parts); key.position.copy(V(x0, top, 0));
    return { obj: group(hanger(m, top, x0), key), tick: (s) => { key.rotation.z = 0.3 + 0.018 * Math.sin((s * Math.PI * 2) / 5.3); } };
  } });

// ACPI Power Relay: the contactor's housing with its coil in a window, the armature bar on a pivot above, two lugs below.
P3.def('fw-acpirelay', { layer: L, name: 'Contactor relay on a hanger', game: 'ACPI Power Relay', mount: 'hang',
  how: 'A power relay as big as a lantern on a rod from the ceiling: the copper coil in its window, the armature bar above pulling down on its two contacts and letting go, and two heavy terminal lugs underneath.',
  build: ({ M }) => {
    const m = tones(M), y1 = -1.26, y0 = y1 - 0.31, W = 0.175, parts = [];
    parts.push(...hanger(m, y1 + 0.14));
    // a yoke from the rod down to the housing's two sides, clear of the bar's swing
    parts.push(box(-0.215, 0.215, y1 + 0.14, y1 + 0.165, 0.05, 0.085, m.mid));
    for (const x of [-0.215, 0.19]) parts.push(box(x, x + 0.025, y1 - 0.1, y1 + 0.14, 0.05, 0.085, m.mid));
    parts.push(box(-0.19, -W, y1 - 0.1, y1 - 0.07, 0.02, 0.085, m.mid), box(W, 0.19, y1 - 0.1, y1 - 0.07, 0.02, 0.085, m.mid));
    parts.push(box(-W, W, y0, y1, -0.03, 0.09, m.mid), box(-W, W, y1 - 0.02, y1, -0.045, -0.03, m.pale), box(-W, -W + 0.022, y0, y1 - 0.02, -0.045, -0.03, m.pale));
    parts.push(box(-0.13, 0.13, y0 + 0.04, y1 - 0.045, -0.04, -0.03, m.black));
    const cy = (y0 + y1) / 2 - 0.003;
    // a wound coil: a bobbin with its two cheeks, and one bright wire wound round it, turn by slanted turn
    parts.push(at(cylX(0.05, 0.2, m.deep, 16), 0, cy, -0.055));
    for (const x of [-0.103, 0.103]) parts.push(at(cylX(0.078, 0.018, m.mid, 20), x, cy, -0.055));
    const turns = 5, wire = Array.from({ length: turns * 16 + 1 }, (_, i) => { const u = i / 16, a = u * Math.PI * 2; return [-0.082 + (0.164 * u) / turns, cy + Math.sin(a) * 0.058, -0.055 + Math.cos(a) * 0.058]; });
    parts.push(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wire.map((p) => V(...p))), turns * 32, 0.011, 6), m.glow));
    // contacts on top, the pivot post at the left and the armature bar hinged on it
    for (const x of [0.02, 0.13]) parts.push(box(x - 0.022, x + 0.022, y1, y1 + 0.035, -0.035, 0.015, m.glow));
    parts.push(box(-0.16, -0.11, y1, y1 + 0.072, -0.012, 0.035, m.mid));
    const arm = group(box(-0.04, 0.31, -0.033, 0.033, -0.045, 0.02, m.glow), box(0.135, 0.175, -0.044, -0.033, -0.03, 0.005, m.pale), at(cylZ(0.024, 0.1, m.deep, 10), 0, 0, -0.012));
    arm.position.copy(V(-0.135, y1 + 0.072, 0)); parts.push(arm);
    for (const x of [-0.095, 0.095]) parts.push(box(x - 0.048, x + 0.048, y0 - 0.075, y0, -0.03, 0.04, m.pale), at(cylZ(0.022, 0.03, m.black, 10), x, y0 - 0.042, -0.035));
    // the bar throws every 1.7 s: up (open) or down on its contacts (closed)
    return { obj: group(parts), tick: (t) => { const u = (t / 1.7) % 2, e = (x) => Math.max(0, Math.min(1, x / 0.08)), shut = e(u) - e(u - 1); arm.rotation.z = 0.17 * (1 - shut) - 0.02 * shut; } };
  } });

// Dual-BIOS Guard Switch: a bracket plate, the bat handle thrown to the left, the safety guard flipped up beside it.
P3.def('fw-dualbios', { layer: L, name: 'Guarded toggle on a hanger', game: 'Dual-BIOS Guard Switch', mount: 'hang',
  how: 'A switch box on a rod from the ceiling: its striped safety hood swung up off the handle, the bat handle thrown over to the left, and two lamps for the two copies of the firmware, one of them lit.',
  build: ({ M }) => {
    const m = tones(M), y1 = -1.42, y0 = y1 - 0.17, W = 0.2, parts = [];
    parts.push(...hanger(m, y1 + 0.01, 0, 0.04));
    parts.push(box(-W, W, y0, y1, -0.05, 0.07, m.mid), box(-W - 0.015, W + 0.015, y1, y1 + 0.025, -0.065, 0.08, m.pale));
    const lampA = box(-0.15, -0.085, y0 + 0.05, y0 + 0.11, -0.065, -0.05, m.glow), lampB = box(0.085, 0.15, y0 + 0.05, y0 + 0.11, -0.065, -0.05, m.black);
    parts.push(box(-0.165, -0.07, y0 + 0.035, y0 + 0.125, -0.058, -0.05, m.deep), box(0.07, 0.165, y0 + 0.035, y0 + 0.125, -0.058, -0.05, m.deep), lampA, lampB);
    parts.push(at(cylY(0.055, 0.04, m.deep), -0.065, y1 + 0.045, 0));
    const lever = group(at(cylY(0.022, 0.16, m.pale, 10), 0, 0.08, 0), at(cylY(0.033, 0.08, m.glow, 12), 0, 0.19, 0), at(ball(0.033, m.glow), 0, 0.23, 0));
    lever.position.copy(V(-0.065, y1 + 0.05, 0)); lever.rotation.z = 0.55; parts.push(lever);
    // the guard: a solid hood with warning stripes, seen from its side, swung half open on its hinge away from the handle
    const plate = (pts, z0, z1, mt) => { const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, -z1); return new THREE.Mesh(g, mt); };
    const guard = group(plate([[-0.02, 0], [0.045, 0], [0.165, 0.135], [0.135, 0.22], [0.03, 0.235], [-0.045, 0.16]], -0.045, 0.02, m.glow),
      plate([[-0.033, 0.075], [-0.038, 0.12], [0.098, 0.228], [0.135, 0.22], [0.142, 0.2]], -0.052, -0.045, m.black),
      plate([[-0.022, 0.012], [-0.028, 0.035], [0.151, 0.175], [0.165, 0.135], [0.148, 0.116]], -0.052, -0.045, m.black),
      at(cylZ(0.024, 0.09, m.mid, 12), 0.008, 0.004, -0.015));
    guard.position.copy(V(0.045, y1 + 0.043, 0)); parts.push(guard);
    return group(parts);
  } });

// ---- the seats --------------------------------------------------------------------------------------------------------
const WALL = ['fw-bootdial', 'fw-reset', 'fw-jtag'], BOXED = ['floppy-relic', 'fw-postcard'], HUNG = ['master-key', 'fw-acpirelay', 'fw-dualbios'];
const seat = (id, mount, at, label, only, o = {}) => ({ id, mount, at, yaw: 0, label, only, ...o });
const wall = (id, y, z, label, o) => seat(id, 'wall', [-1 + ARM, y, z], label, WALL, o);
const shelf = (id, y, z, label, o) => seat(id, 'shelf', [-1 + BOXARM, y, z], label, BOXED, o);
const hang = (id, x, z, label, o) => seat(id, 'hang', [x, CEIL, z], label, HUNG, o);
// Joined into the one P3.seat call of this version (firmware.critters.js).
(P3.PROP_SEATS ??= {})[VID] = [
  wall('wall-near', 1.28, 1.8, 'on a bracket off the box wall, under the name sign'),
  shelf('box', 0.5, 1.44, 'standing in a box pulled out of the wall, near left'),
  // one only here: two side by side overlapped each other; z 1.64 is clear of the door's spinner
  // the two places that face the drones are set by their reach (and the aisle one passes behind the name sign's plane)
  hang('hang-door', 1.04, 1.64, 'hung from the ceiling before the vault door'),
  hang('hang-aisle', -0.23, 2.03, 'hung from the ceiling beside the box wall, between the near and far drones'),
  // seen alone only: nearer
  wall('near-wall', 1.25, 1.65, 'on a bracket off the box wall, near', { mix: false, prefer: WALL }),
  shelf('near-box', 0.52, 1.42, 'standing in a box pulled out of the wall, nearest', { mix: false, prefer: BOXED }),
  hang('near-hang', 1.0, 1.5, 'hung from the ceiling, near', { mix: false, prefer: HUNG }),
];
}

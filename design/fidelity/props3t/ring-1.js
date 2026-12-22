// Ring −1's props as three.js objects in the guest hall (ring-1/z3t, the picked shot 3: from the crane cab, high over
// the town). Round 18, the props pilot. Each prop is one of the layer's game props, built from the hall's own ramps
// (ice blue; the game's bright-green accent is the hall's lamp white), seated where the hall can host it: on the open
// floor between the guests, on a guest's steel pad, on the west wall over its kerb and under its pipe run, or hung on a rod
// from a roof rib. The hall is built inside a group that the shot turns and moves (world() in scenes/ring-1/z3t.js), so
// seats are given in hall metres (x across, y up, z away from the gallery) and `hall()` turns them into the picked
// shot's scene coordinates. The seats hold for that shot only.
{
const K = T3, { THREE, box, V } = K;
const SC = SCENES['ring-1/z3t'], TH = SC.thumbs[SC.pick];
if (!TH || TH.ex !== 2 || TH.ez !== 12 || TH.yaw !== 12) throw new Error('props3t/ring-1: the picked shot moved; re-place the seats');
const A = (TH.yaw * Math.PI) / 180;
const hall = (x, y, z) => { const dx = x - TH.ex, dz = z - TH.ez; return [dx * Math.cos(A) + dz * Math.sin(A), y, -dx * Math.sin(A) + dz * Math.cos(A)]; };
const HALL_YAW = -TH.yaw;                                              // a prop turned by this stands square to the hall (front to the gallery)
const faceCam = (at) => (Math.atan2(-at[0], at[2]) * 180) / Math.PI;   // a yaw that turns a seat's front to the camera
const L = 'ring-1';
// the hall's measures the seats depend on (from scenes/ring-1/z3t.js)
const KERB = 0.35, BRACKET = 0.5, PIPE_UNDER = 2.58, RIB_UNDER = 17.4, PAD = 0.35;
const WALL_H = PIPE_UNDER - BRACKET;                                  // a wall prop, bracketed just above the kerb's lit strip, fits under the pipe run
// ---- shared parts and materials ---------------------------------------------------------------------------------------
// Tones: the hall's lamp pools wash mid blues up to the floor's own pale tone, so a prop's body is built dark (the way the
// cabin's under-floor and the title band read) and its idea is told by its lamp-white parts.
const mats = (M) => ({
  steel: M('steel', { colour: '#0c1c38', fill: 0 }), dark: M('steel', { colour: '#02060e', fill: 0 }), mid: M('steel', { colour: '#061026', fill: 0 }),
  plate: M('plate', { colour: '#08142c', fill: 0 }), brass: M('brass', { colour: '#2c5490', phong: true, shininess: 60, specular: 0x6088c0, fill: 0 }),
  glow: M('bulb', { colour: '#ffffff', emissive: '#e8f6ff' }), soft: M('bulb', { colour: '#d0ecff', emissive: '#58b0f0' }),
  cable: M('cable', { colour: '#061026', fill: 0 }), shell: M('steel', { colour: '#0c1c38', side: THREE.DoubleSide, fill: 0 }),
  shellB: M('brass', { colour: '#14305a', side: THREE.DoubleSide, phong: true, shininess: 60, specular: 0x6088c0, fill: 0 }),
  cloth: M('cloth', { colour: '#5a8ccc', emissive: '#1c4c8c' }),
});
// the west wall stands out of the lamps' pools, so props there take the pale end of the ramps (with the kit's fill) and
// read as light cabinets on the dark concrete
const wallMats = (M) => ({ ...mats(M), plate: M('plate', { colour: '#7a9cc8' }), steel: M('steel', { colour: '#a8c8ec' }), mid: M('steel', { colour: '#4a6c9c' }) });
function cyl(g, x, y0, y1, z, r, m, seg = 14, rTop = r) {                // upright, scene coords (z away)
  const me = new THREE.Mesh(new THREE.CylinderGeometry(rTop, r, y1 - y0, seg), m); me.position.copy(V(x, (y0 + y1) / 2, z)); g.add(me); return me;
}
function disc(g, x, y, z0, z1, r, m, seg = 20) {                         // a disc facing the eye (axis along z)
  const me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, z1 - z0, seg), m); me.rotation.x = Math.PI / 2; me.position.copy(V(x, y, (z0 + z1) / 2)); g.add(me); return me;
}
function rod(g, a, b, r, m) {
  const A0 = V(...a), B0 = V(...b), d = B0.clone().sub(A0), me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m);
  me.position.copy(A0).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(me); return me;
}
const add = (g, ...ms) => { for (const m of ms) g.add(m); return g; };
// floor and hung props are built at machine size and grown half again, as the hall's guests are (a 2 m thing reads as
// about 10 px from the crane cab); wall props stay true size, they must fit under the pipe run
const GROW = 1.5, grown = (g, k = GROW) => { const o = new THREE.Group(); g.scale.setScalar(k); o.add(g); return o; };
// ---- the props --------------------------------------------------------------------------------------------------------
P3.def('r1-vcpu', { layer: L, name: 'Cartridge in a floor socket', game: 'vCPU Cartridge', mount: 'floor',
  how: 'A guest\u2019s virtual CPU as an upright finned cartridge seated in a notched socket on the guest\u2019s own pad, its lamp blinking when the scheduler gives it a turn.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group();
    add(g, box(-0.8, 0.8, 0, 0.22, -0.55, 0.55, m.dark), box(-0.8, -0.6, 0.22, 0.4, -0.55, 0.55, m.mid), box(0.6, 0.8, 0.22, 0.4, -0.55, 0.55, m.mid));
    for (let x = -0.5; x <= 0.51; x += 0.125) g.add(box(x - 0.03, x + 0.03, 0.22, 0.27, -0.55, -0.42, m.brass));    // the socket's pins
    add(g, box(-0.58, 0.58, 0.22, 1.85, -0.2, 0.2, m.plate), box(-0.64, 0.64, 1.85, 1.97, -0.24, 0.24, m.steel));
    for (const x of [-0.39, -0.13, 0.13, 0.39]) g.add(box(x - 0.04, x + 0.04, 0.45, 1.8, 0.2, 0.5, m.steel));         // heatsink fins at the back
    for (const s of [-1, 1]) { const v = box(-0.05, 0.05, -0.38, 0.38, -0.23, -0.2, m.glow); v.position.set(s * 0.15, 1.15, 0); v.rotation.z = -s * 0.38; g.add(v); } // the V
    const lamp = box(-0.42, -0.28, 1.6, 1.72, -0.24, -0.2, m.glow); g.add(lamp);
    return { obj: grown(g, 1.3), tick: (t) => { lamp.visible = (t * 0.8) % 1 < 0.55; } };
  } });
P3.def('r1-iommu', { layer: L, name: 'Gate pillar with four slots', game: 'DMA Gatekeeper', mount: 'floor',
  how: 'A tall pillar beside a guest\u2019s cable drop: every DMA transfer passes one of its four slots, a lamp on top says the gate is set, and the lit slot moves as it remaps.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group();
    add(g, box(-0.7, 0.7, 0, 0.25, -0.7, 0.7, m.dark), box(-0.48, 0.48, 0.25, 2.75, -0.48, 0.48, m.plate), box(-0.58, 0.58, 2.75, 2.89, -0.58, 0.58, m.steel));
    add(g, box(-0.36, 0.36, 2.89, 3.5, -0.36, 0.36, m.glow), box(-0.42, 0.42, 3.5, 3.58, -0.42, 0.42, m.steel));
    const lit = [];
    for (let k = 0; k < 4; k++) {
      const y = 0.65 + k * 0.5; g.add(box(-0.34, 0.34, y, y + 0.24, -0.5, -0.42, m.soft));
      const s = box(-0.3, 0.3, y + 0.03, y + 0.21, -0.52, -0.49, m.glow); g.add(s); lit.push(s);
      g.add(box(-0.5, -0.48, y, y + 0.24, -0.3, 0.3, m.dark), box(0.48, 0.5, y, y + 0.24, -0.3, 0.3, m.dark));
    }
    g.add(box(-0.12, 0.12, 0, 0.1, 0.7, 1.3, m.cable));
    return { obj: grown(g), tick: (t) => { const k = Math.floor(t * 0.7) % 4; lit.forEach((s, i) => { s.visible = i === k; }); } };
  } });
P3.def('r1-ept', { layer: L, name: 'Two meshed wheels on a pedestal', game: 'EPT Gear Translator', mount: 'floor',
  how: 'Extended page tables as a pedestal gearbox: behind a cut-away front plate two meshed wheels turn together, the guest\u2019s address on one becoming the host\u2019s on the other.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group();
    add(g, box(-0.7, 0.7, 0, 0.2, -0.5, 0.5, m.dark), box(-0.28, 0.28, 0.2, 1.0, -0.28, 0.28, m.plate));
    add(g, box(-1.25, 1.25, 1.0, 2.45, 0.05, 0.45, m.dark));                                                          // the housing's back
    add(g, box(-1.25, 1.25, 2.3, 2.45, -0.2, 0.05, m.steel), box(-1.25, 1.25, 1.0, 1.15, -0.2, 0.05, m.steel));       // the cut-away front: a frame
    add(g, box(-1.25, -1.1, 1.15, 2.3, -0.2, 0.05, m.steel), box(1.1, 1.25, 1.15, 2.3, -0.2, 0.05, m.steel));
    add(g, box(-1.3, 1.3, 2.45, 2.55, -0.25, 0.5, m.mid));
    const wheels = [];
    for (const [x, dir, ph, mm] of [[-0.52, 1, 0, m.soft], [0.52, -1, Math.PI / 10, m.brass]]) {
      const w = new THREE.Group(); w.position.copy(V(x, 1.72, -0.05)); g.add(w);
      disc(w, 0, 0, -0.06, 0.06, 0.42, mm, 20);
      for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + ph, tth = box(-0.07, 0.07, 0.4, 0.54, -0.05, 0.05, mm); tth.rotation.z = a; w.add(tth); }
      disc(w, 0, 0, -0.1, -0.06, 0.16, m.glow, 10); disc(w, 0, 0, -0.08, -0.06, 0.3, m.dark, 16);
      wheels.push([w, dir]);
    }
    g.add(box(-0.52, 0.52, 1.7, 1.74, -0.17, -0.13, m.soft));                                                        // the mapping line across the gap, hub face to hub face
    return { obj: grown(g), tick: (t) => { for (const [w, d] of wheels) w.rotation.z = d * t * 0.5; } };
  } });
P3.def('r1-msrdial', { layer: L, name: 'Exit-reason dial on a pedestal', game: 'VM-Exit MSR Dial', mount: 'floor',
  how: 'A squat pedestal with a big brass selector dial tilted up to be read: its lit pointer snaps to the reason for each exit from the guest.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group();
    cyl(g, 0, 0, 0.2, 0, 0.8, m.dark, 16); cyl(g, 0, 0.2, 1.2, 0, 0.42, m.plate, 14, 0.36);
    const head = new THREE.Group(); head.position.copy(V(0, 1.55, 0)); head.rotation.x = -0.75; g.add(head);
    disc(head, 0, 0, 0.0, 0.3, 0.9, m.dark, 24); disc(head, 0, 0, -0.04, 0.0, 0.84, m.plate, 24);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.07, 6, 28), m.brass); rim.position.z = 0.02; head.add(rim);
    const marks = 8;
    for (let k = 0; k < marks; k++) { const a = Math.PI * (1.25 - (1.5 * k) / (marks - 1)), b = box(-0.03, 0.03, 0.62, 0.78, -0.06, -0.04, k === 0 || k === marks - 1 ? m.brass : m.steel); b.rotation.z = a - Math.PI / 2; head.add(b); }
    const ptr = new THREE.Group(); ptr.position.z = 0.06; head.add(ptr);
    add(ptr, box(-0.045, 0.045, 0, 0.66, -0.13, -0.08, m.glow));
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), m.glow); knob.position.z = 0.1; ptr.add(knob);
    const stops = [0.9, -0.3, 0.4, -1.1, 0.0, 1.2, -0.7];
    return { obj: grown(g), tick: (t) => { const k = Math.floor(t / 1.6), u = Math.min(1, (t / 1.6 - k) * 6), a0 = stops[(k + stops.length - 1) % stops.length], a1 = stops[k % stops.length]; ptr.rotation.z = a0 + (a1 - a0) * (1 - (1 - u) * (1 - u)); } };
  } });
P3.def('r1-sr-iov', { layer: L, name: 'Riser into a four-way manifold', game: 'SR-IOV Manifold', mount: 'floor',
  how: 'One heavy riser from a floor flange feeds a manifold with four upright nozzles: one physical device sliced into four functions, one for each guest.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group();
    cyl(g, 0, 0, 0.12, 0, 0.62, m.dark, 18);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; cyl(g, 0.5 * Math.cos(a), 0.12, 0.18, 0.5 * Math.sin(a), 0.05, m.brass, 6); }
    cyl(g, 0, 0.12, 2.0, 0, 0.34, m.plate, 16);
    for (const y of [0.6, 1.5]) cyl(g, 0, y, y + 0.08, 0, 0.38, m.steel, 16);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.04, 6, 16), m.brass); wheel.position.copy(V(0, 1.05, -0.48)); g.add(wheel); rod(g, [0, 1.05, -0.34], [0, 1.05, -0.48], 0.04, m.dark);
    rod(g, [-0.26, 1.05, -0.48], [0.26, 1.05, -0.48], 0.03, m.brass); rod(g, [0, 0.79, -0.48], [0, 1.31, -0.48], 0.03, m.brass); // the wheel's spokes, on its stem
    add(g, box(-1.05, 1.05, 2.0, 2.5, -0.38, 0.38, m.steel), box(-1.15, -1.05, 1.95, 2.55, -0.42, 0.42, m.dark), box(1.05, 1.15, 1.95, 2.55, -0.42, 0.42, m.dark));
    for (const x of [-0.78, -0.26, 0.26, 0.78]) { cyl(g, x, 2.5, 3.05, 0, 0.13, m.dark, 10); cyl(g, x, 3.05, 3.15, 0, 0.18, m.glow, 10); }
    return grown(g);
  } });
P3.def('r1-dolls', { layer: L, name: 'Three nested shells, opened', game: 'Matryoshka Hypervisor', mount: 'floor',
  how: 'Nested virtualization as three doll-shaped shells, one inside the other on a lit base; the outer two are cut open at the front so the glowing innermost guest shows.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group();
    cyl(g, 0, 0, 0.25, 0, 1.17, m.dark, 24);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 6, 32), m.glow); ring.rotation.x = Math.PI / 2; ring.position.y = 0.25; g.add(ring);
    const prof = [[0.01, 0], [0.85, 0], [0.95, 0.35], [0.93, 0.95], [0.75, 1.35], [0.48, 1.5], [0.55, 1.78], [0.5, 2.05], [0.31, 2.28], [0.01, 2.36]];
    // the opened shells have a wall: an outer skin, an inner skin seen from inside, and the two cut edges capped (a single
    // two-sided skin was paper thin at the cut and speckled with its own shadow); they stand on the base with no floor
    const brassO = { colour: '#14305a', phong: true, shininess: 60, specular: 0x6088c0, fill: 0 };
    const skins = [[m.steel, M('steel', { colour: '#0c1c38', side: THREE.BackSide, fill: 0 }), m.shell],
      [M('brass', brassO), M('brass', { ...brassO, side: THREE.BackSide }), m.shellB]];
    const WALL = 0.96;
    for (const [s, open, sk] of [[1, 1.1, skins[0]], [0.72, 0.85, skins[1]], [0.44, 0, null]]) {
      if (!open) { const d = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r * s, y * s)), 20), m.soft); d.position.y = 0.25; g.add(d); continue; }
      const out = prof.slice(1).map(([r, y]) => new THREE.Vector2(r * s, y * s)), inn = out.map((v) => new THREE.Vector2(v.x * WALL, v.y));
      const len = Math.PI * 2 - 2 * open;
      for (const [pts, mm] of [[out, sk[0]], [inn, sk[1]]]) { const d = new THREE.Mesh(new THREE.LatheGeometry(pts, 28, open, len), mm); d.position.y = 0.25; g.add(d); }
      const cap = new THREE.Shape([...out, ...[...inn].reverse()]);
      for (const phi of [open, open + len]) { const c = new THREE.Mesh(new THREE.ShapeGeometry(cap), sk[2]); c.position.y = 0.25; c.rotation.y = phi - Math.PI / 2; g.add(c); }
    }
    return grown(g);
  } });
P3.def('r1-mempress', { layer: L, name: 'Press squeezing a balloon', game: 'Balloon Compactor', mount: 'floor',
  how: 'Memory ballooning as a two-column press: the lit platen comes down on a soft balloon of guest memory and lets it swell back when the host can spare the room.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group();
    add(g, box(-1.05, 1.05, 0, 0.35, -0.7, 0.7, m.dark), box(-0.76, 0.76, 0.35, 0.5, -0.6, 0.6, m.plate));      // the bed, inside the columns
    for (const x of [-0.88, 0.88]) cyl(g, x, 0.35, 2.65, 0, 0.1, m.steel, 8);
    add(g, box(-1.1, 1.1, 2.65, 2.95, -0.62, 0.62, m.plate), box(-0.4, 0.4, 2.95, 3.15, -0.35, 0.35, m.dark));
    const plat = new THREE.Group(); g.add(plat); add(plat, box(-0.82, 0.82, 0, 0.15, -0.55, 0.55, m.glow));
    for (const x of [-0.88, 0.88]) add(plat, box(x - 0.16, x + 0.16, -0.02, 0.17, -0.16, 0.16, m.dark));
    const ram = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1, 10), m.mid); g.add(ram);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 12), m.cloth); g.add(ball);
    const pose = (t) => {
      const py = 1.45 + 0.4 * Math.sin(t * 0.8), sy = (py - 0.5) / 1.2, sxz = Math.min(1.15, 1 / Math.sqrt(sy));
      plat.position.y = py; ram.scale.y = 2.65 - (py + 0.15); ram.position.y = (2.65 + py + 0.15) / 2;
      ball.scale.set(sxz, sy, sxz); ball.position.y = 0.5 + 0.6 * sy;
    };
    pose(0);
    return { obj: grown(g), tick: pose };
  } });
// wall props hang on the west wall just above its kerb (and the kerb's lit strip), backs to the wall, under its pipe run
// (WALL_H high at most)
P3.def('r1-postedirq', { layer: L, name: 'Drop-flag annunciator cabinet', game: 'Posted-IRQ Annunciator', mount: 'wall',
  how: 'Posted interrupts as an annunciator cabinet on the hall wall: three shuttered windows, and the middle flag drops when an interrupt is posted straight to the guest.',
  build: ({ M }) => {
    const m = wallMats(M), g = new THREE.Group();
    add(g, box(-1.0, 1.0, 0, 0.5, -0.5, 0, m.dark), box(-0.95, 0.95, 0.5, 1.9, -0.42, 0, m.plate), box(-1.02, 1.02, 1.9, 2.02, -0.5, 0, m.steel));
    rod(g, [0.7, 2.02, -0.25], [0.7, WALL_H, -0.25], 0.05, m.dark);                                                      // its conduit up to the pipe run
    const flags = [];
    for (const [k, x] of [[0, -0.6], [1, 0], [2, 0.6]]) {
      g.add(box(x - 0.22, x + 0.22, 0.85, 1.55, -0.45, -0.42, m.soft));
      g.add(box(x - 0.26, x + 0.26, 0.8, 0.85, -0.47, -0.42, m.steel), box(x - 0.26, x + 0.26, 1.55, 1.6, -0.47, -0.42, m.steel));
      const f = new THREE.Group(); f.position.copy(V(x, 0.85, -0.47)); g.add(f);                                         // hinged on the window's sill
      f.add(box(-0.21, 0.21, 0, 0.69, -0.03, 0, k === 1 ? m.glow : m.dark)); flags.push(f);
    }
    return { obj: g, tick: (t) => { const q = (t / 5) % 1; flags[1].rotation.x = q < 0.15 ? 0 : q < 0.25 ? ((q - 0.15) / 0.1) * 1.35 : 1.35; } };
  } });
P3.def('r1-eptfault', { layer: L, name: 'Breaker box, tripped', game: 'EPT Trip Breaker', mount: 'wall',
  how: 'An EPT violation as a breaker box on the hall wall with its cover swung open and the lit lever thrown down: the guest touched memory it has no mapping for.',
  build: ({ M }) => {
    const m = wallMats(M), g = new THREE.Group();
    add(g, box(-0.7, 0.7, 0, 2.0, -0.08, 0, m.dark), box(-0.55, 0.55, 0.3, 1.75, -0.55, -0.08, m.plate), box(-0.6, 0.6, 1.75, 1.85, -0.6, -0.08, m.steel));
    const cover = new THREE.Group(); cover.position.copy(V(-0.55, 0.3, -0.55)); cover.rotation.y = -1.9; g.add(cover);
    add(cover, box(0, 1.1, 0, 1.45, 0, 0.04, m.steel), box(0.9, 1.0, 0.6, 0.85, -0.06, 0, m.dark));
    add(g, box(-0.42, 0.42, 0.45, 1.6, -0.57, -0.55, m.dark), box(-0.18, 0.18, 0.95, 1.15, -0.65, -0.55, m.mid));
    const lever = new THREE.Group(); lever.position.copy(V(0, 1.05, -0.65)); lever.rotation.x = -0.7; g.add(lever);
    add(lever, box(-0.06, 0.06, -0.5, 0, -0.06, 0.02, m.glow), box(-0.12, 0.12, -0.6, -0.48, -0.1, 0.04, m.glow));
    const lamp = box(-0.08, 0.08, 1.4, 1.52, -0.6, -0.55, m.glow); g.add(lamp);
    rod(g, [0, 2.0, -0.04], [0, WALL_H, -0.04], 0.05, m.dark); rod(g, [0, 1.85, -0.3], [0, WALL_H, -0.3], 0.05, m.dark);
    return { obj: g, tick: (t) => { lamp.visible = (t * 1.2) % 1 < 0.5; } };
  } });
function wireDrop(g, m, x) {                                                     // a patch lead from a port down onto the kerb top
  const c = new THREE.CatmullRomCurve3([[x, 0.62, -0.57], [x, 0.2, -0.64], [x + 0.05, -0.13, -0.46]].map((p) => V(...p)));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 10, 0.035, 5), m.cable));
}
P3.def('r1-vswitch', { layer: L, name: 'Port strip with five uplinks', game: 'Soft-Bridge Hub', mount: 'wall',
  how: 'A virtual switch as a wide port strip on the hall wall: guests plug into its five ports, and five uplinks rise from it into the pipe run.',
  build: ({ M }) => {
    const m = wallMats(M), g = new THREE.Group();
    add(g, box(-1.05, 1.05, 0, 0.3, -0.5, 0, m.dark), box(-1.0, 1.0, 0.3, 1.05, -0.55, 0, m.plate), box(-1.05, 1.05, 1.05, 1.13, -0.6, 0, m.steel));
    const ports = [];
    for (let k = 0; k < 5; k++) {
      const x = -0.76 + k * 0.38; g.add(box(x - 0.12, x + 0.12, 0.5, 0.78, -0.57, -0.54, m.dark));
      const p = box(x - 0.05, x + 0.05, 0.84, 0.92, -0.58, -0.55, m.glow); g.add(p); ports.push(p);
      rod(g, [x, 1.13, -0.3], [x, WALL_H, -0.3], 0.05, m.cable);
      if (k % 2 === 0) wireDrop(g, m, x);
    }
    return { obj: g, tick: (t) => { ports.forEach((p, i) => { p.visible = ((t * 2.1 + i * 0.37) % 1) < (i === 2 ? 0.9 : 0.5); }); } };
  } });
P3.def('r1-hypercall', { layer: L, name: 'Call box hung from the roof', game: 'VMCALL Uplink', mount: 'hang',
  how: 'A hypercall as a two-part call box hung from a roof rib: the guest\u2019s box below, the host\u2019s above, a plate between them, and a lit stem that a call climbs through.',
  build: ({ M }) => {
    const m = mats(M), g = new THREE.Group(), top = -2.0;
    rod(g, [0, 0, 0], [0, top, 0], 0.05, m.dark); g.add(box(-0.35, 0.35, -0.08, 0, -0.35, 0.35, m.steel));             // the hanger on the rib
    const frame = (y0, y1, w, mm) => { const d = 0.35; add(g, box(-w, w, y1 - 0.1, y1, -d, d, mm), box(-w, w, y0, y0 + 0.1, -d, d, mm), box(-w, -w + 0.1, y0, y1, -d, d, mm), box(w - 0.1, w, y0, y1, -d, d, mm), box(-w + 0.1, w - 0.1, y0 + 0.1, y1 - 0.1, d - 0.06, d, m.dark)); };
    frame(top - 0.9, top, 0.7, m.plate);                                                                             // the host's box
    add(g, box(-1.05, 1.05, top - 1.0, top - 0.9, -0.5, 0.5, m.steel));                                              // the plate between, the boxes sit on it
    frame(top - 2.1, top - 1.0, 0.7, m.mid);                                                                         // the guest's box
    g.add(box(-0.06, 0.06, top - 2.0, top - 0.1, -0.06, 0.06, m.soft));
    const bead = box(-0.11, 0.11, -0.12, 0.12, -0.11, 0.11, m.glow); g.add(bead);
    return { obj: grown(g), tick: (t) => { const u = (t * 0.45) % 1; bead.position.y = top - 1.95 + 1.8 * u; } };
  } });
// ---- the seats --------------------------------------------------------------------------------------------------------
const floor = (id, x, z, o = {}) => { const at = hall(x, o.y ?? 0, z); return { id, mount: 'floor', at, yaw: faceCam(at) + (o.turn ?? 0), ...o }; };
const wall = (id, z, o = {}) => ({ id, mount: 'wall', at: hall(-24, BRACKET, z), yaw: 90 + HALL_YAW, max: [2.2, WALL_H, 0.9], ...o });
const hang = (id, x, z, o = {}) => { const at = hall(x, RIB_UNDER, z); return { id, mount: 'hang', at, yaw: faceCam(at) + (o.turn ?? 0), ...o }; };
P3.seat('ring-1/z3t', [
  floor('floor-cabin', -13.2, 29.2, { turn: 25, max: [3.8, 5, 3.8], only: ['r1-msrdial', 'r1-vcpu'], label: 'on the floor behind the site cabin, in a lamp\u2019s pool (short props only: taller ones would rise behind the title ring)', prefer: ['r1-msrdial'] }),
  floor('floor-west', -21.0, 28.2, { turn: 30, max: [3.6, 5, 3.6], only: ['r1-mempress', 'r1-sr-iov', 'r1-iommu'], label: 'on the floor by the west wall, beside a pilaster', prefer: ['r1-mempress', 'r1-sr-iov'] }),
  floor('floor-tower', 9.8, 35.4, { turn: -20, max: [4.0, 5.5, 3.6], only: ['r1-ept', 'r1-iommu', 'r1-msrdial', 'r1-sr-iov', 'r1-dolls', 'r1-mempress'], label: 'on the floor west of the tower, past the wisps\u2019 round', prefer: ['r1-ept', 'r1-iommu', 'r1-dolls'] }),
  { ...floor('pad-tower', 14.1, 29.75, { y: PAD, only: ['r1-vcpu'], label: 'on the tower\u2019s steel pad, at its foot', prefer: ['r1-vcpu'] }), yaw: HALL_YAW }, // square to the hall: turned, it would reach the wisps' round
  wall('wall-west', 33.3, { max: [2.3, WALL_H, 0.9], label: 'on the west wall over the kerb, under the pipe run, past the ladder', prefer: ['r1-postedirq', 'r1-vswitch'] }),
  hang('rib-glass', -13.5, 32, { turn: 15, label: 'hung from a roof rib over the glass room', prefer: ['r1-hypercall'] }),
  wall('wall-west-2', 28.95, { mix: false, max: [2.6, WALL_H, 0.9], label: 'on the west wall over the kerb, under the pipe run, between a pilaster and the ladder', prefer: ['r1-eptfault'] }),
  hang('rib-cabin', -15, 26, { mix: false, label: 'hung from a roof rib over the site cabin' }),
]);
}

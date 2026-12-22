// Ring −1's critters for the props page (round 18; owner, 2026-12-22: "ring -1 I think already has critters as the little
// moving guys, so make those props in the form of critters"). Ported from the hall scene's own critters (scenes/ring-1/z3t.js,
// critters(): wisp, beetle, drone and their paths), which the scene no longer builds on the props page. Three species:
// the layer's own mirror-wisp pair (src/layers/ring-1.ts: motion Mirror, count 2), and two visitors from the floors above,
// a pair of bus-beetles from Drivers and a pair of sentinel drones from Firmware, as the scene had them.
// Colours: the scene's ice blue, not the game's 2D green (#1ea046 / #8cff9c): the hall's palette is all ice, and the
// scene's blue wisps were accepted in it.
// Routes follow the scene's paths where the picked shot (the crane cab, high over the town) can see them, and move where it
// cannot; they are in hall metres (x across, y up, z away from the gallery), turned into the shot's scene coordinates by
// hall() (the same transform as props3t/ring-1.js). Every path is a whole number of beats of one 24 s period, so the loop
// is seamless. A check at load throws if a path meets the hall's solids or another critter (checkPaths below).
// Fixes against the scene's critters (the owner noticed clipping): the beetles' legs were detached, their feet 0.3 m in
// the air, and their crest floated off the shell's ends; the drones' circle put their rotors 1.5 m into the east wall; the
// wisps' lit cores were hidden inside their opaque bodies.
{
const K = T3, { THREE, box, V } = K;
const SC = SCENES['ring-1/z3t'], TH = SC.thumbs[SC.pick];
if (!TH || TH.ex !== 2 || TH.ez !== 12 || TH.yaw !== 12) throw new Error('props3t/ring-1.critters: the picked shot moved; re-place the routes');
const A = (TH.yaw * Math.PI) / 180, DEG = Math.PI / 180, L = 'ring-1', VID = 'ring-1/z3t';
const hall = (x, y, z) => { const dx = x - TH.ex, dz = z - TH.ez; return [dx * Math.cos(A) + dz * Math.sin(A), y, -dx * Math.sin(A) + dz * Math.cos(A)]; };
// The models are built front to +x (as the scene built them) inside a holder turned to the kit's front (-z, to the eye);
// a hall heading h (three.js radians about y inside the hall, the scene's g.rotation.y) is then this route yaw:
const yawOf = (h) => (h - A + Math.PI / 2) / DEG;
const front = (g) => { const o = new THREE.Group(); g.rotation.y = -Math.PI / 2; o.add(g); return o; };
const TP = 24, W0 = (Math.PI * 2) / TP;
// sizes (as the scene's: "logically larger", so they read at 300 x 170 from the crane cab): a wisp 1.6x its unit model
// (2.9 m from its belly to its fin tips), a beetle 1.35x (3.0 m from tail to antenna tips), a drone 1.3x (4.9 m rotor to rotor)
const CS_WISP = 1.6, CS_BEETLE = 1.35, CS_DRONE = 1.3;
function rod(g, a, b, r, m) {
  const A0 = V(...a), B0 = V(...b), d = B0.clone().sub(A0), me = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), m);
  me.position.copy(A0).addScaledVector(d, 0.5); me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); g.add(me); return me;
}
const ball = (g, r, x, y, z, m, seg = 10) => { const me = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg - 3)), m); me.position.copy(V(x, y, z)); g.add(me); return me; };
// the scene's critter materials (its MT.wispB, wispC, shell, shellD, leg, neon, dark), through the kit's M
const mats = (M) => ({
  wispB: M('bulb', { colour: '#a8d8ff', emissive: '#2c5a8c' }) /* toned down with the props' bloom (round 18): the ears must read */, wispC: M('bulb', { colour: '#e8fbff', emissive: '#bfeaff' }),
  shell: M('crit', { colour: '#5c9ae0', phong: true, shininess: 60, specular: 0x9cc8ff, emissive: '#0c2c66' }),
  // the beetles' shells are built dark (as the hall's props are: the lamp pools wash mid blues up to white, and a bright
  // shell read as one more glowing blob beside the wisps), so the lit crest and eyes tell the beetle; two tones, as the
  // game's pair are two colours
  bShell: [M('crit', { colour: '#14305c', phong: true, shininess: 70, specular: 0x5c84c0, fill: 0 }), M('crit', { colour: '#2a5490', phong: true, shininess: 70, specular: 0x7ca4dc, fill: 0 })],
  bDark: M('crit', { colour: '#08142a', fill: 0 }),
  shellD: M('crit', { colour: '#244c8c', fill: 0 }), leg: M('crit', { colour: '#8cbcf0', fill: 0 }),
  neon: M('bulb', { colour: '#ffffff', emissive: '#ffffff' }), dark: M('steel', { colour: '#14284a', fill: 0 }),
  lensOff: M('crit', { colour: '#102c56', emissive: '#061630' }),
});

// ---- the paths (the scene's, with the fixes above) -------------------------------------------------------------------
// mirror-wisps: the pair are exact mirrors across the trunk (x -> -x), gliding out and back across the hall at 3 m, just
// north of the site cabin and the town's dome, each turning to face the cab as it comes about. The scene's pair drew a
// figure-eight further north (x +-10.3, z 26.4..31.2): from the crane cab the west one was behind the armillary and the
// title ring for most of it. Here both stay in sight, and the glide is the game's Mirror motion: across the screen,
// left twin and right twin moving apart and together.
const WISP_X = 11.1, WISP_AX = 1.0, WISP_Z = 26.05; // round 18 (mine): nearer the trunk and higher, against the dark tower and cabin roofs, so the pale body and its ears read
const wispAt = (t, side) => {
  const dir = Math.tanh(5 * Math.cos(2 * W0 * t));               // +1 moving out (east for the east twin), -1 coming back
  return { x: side * (WISP_X + WISP_AX * Math.sin(2 * W0 * t)), y: 4.0 + 0.3 * Math.sin(4 * W0 * t + 0.5), z: WISP_Z + 0.1 * Math.sin(4 * W0 * t), h: -Math.PI / 2 + (Math.PI / 2) * side * dir };
};
// bus-beetles: scuttling up and down the floor east of the cable trunk, beside its glowing side trace, between the town's
// dome and the cable drop to the tower, one each way, passing each other mid-run (they turn at opposite ends). The scene
// ran them on the trunk's top (one south of the armillary, one north of it): from the crane cab that is under the frame's
// bottom edge and behind the armillary, so here they come down onto the floor where the cab sees it. Brisk and even, a
// quick spin at each end (the game's scuttle: constant speed, an about-turn); the inner one turns through west, the outer
// through east, so their long ends swing away from each other.
const BEAT = 4;                                                  // shuttles per 24 s loop (6 s each)
const BEETLES = [[3.4, 28.6, 1.8, 1, 0], [6.2, 28.6, 1.8, -1, 0.5]]; // x, centre z, half stroke, turn (1: through west), phase (of a shuttle)
const beetleAt = (t, [x, cz, a, turn, ph]) => {
  const u = BEAT * W0 * t + 2 * Math.PI * ph, z = cz + a * (2 / Math.PI) * Math.asin(0.985 * Math.sin(u));   // a near-even speed, slowing only to turn
  return { x, y: 0, z, h: Math.PI / 2 + turn * (Math.PI / 2) * (1 - Math.tanh(7 * Math.cos(u))) };
};
// sentinel drones: slow, even sweeps up and down the tower block's west face, the game's Float (rigid, metronomic, never
// landing), one at 7.5 m and one at 10.2 m, sweeping opposite ways, each turning in place at the ends. The scene circled
// them round the tower at 7.9 m (a circle of 7 m that put their rotors 1.5 m into the east wall, and from the crane cab
// off the frame's right edge or behind the tower for over half the loop); the west face is the side the cab sees.
const DRONE_X = 10.9, DRONE_Z = 33, DRONE_A = 7.5, DRONE_Y = [7.5, 10.2];
const droneAt = (t, k) => {
  const u = W0 * t + k * Math.PI, z = DRONE_Z + DRONE_A * (2 / Math.PI) * Math.asin(0.985 * Math.sin(u));   // an even pace, slowing only to turn
  return { x: DRONE_X, y: DRONE_Y[k] + 0.25 * Math.sin(3 * W0 * t + k), z, h: Math.PI / 2 + (Math.PI / 2) * (1 - Math.tanh(7 * Math.cos(u))) }; // turning through west, lens to the hall
};

// ---- the clearance check: run at load, throws when a path meets the hall or another critter ---------------------------
// Each critter is a few plan circles on its own axis (model x forward, lateral offset, radius, unscaled) and a y range,
// turned with its heading at each sample. Solids: plan rectangles r [x0, x1, z0, z1] or discs d [x, z, r] with a y range,
// or balls s [x, y, z, r]. The scene's SOLIDS (guests, tower, armillary), plus what the scene's check left out: the side
// walls and pilasters, the crane's hoist and girder, the banners, and the town dome taken at its ribs' feet.
const SHAPE = {
  wisp: { cs: CS_WISP, c: [[0, 0, 0.64], [0.42, 0, 0.3]], lo: -0.98, hi: 1.32 },                                   // body 0.64 x 0.94, eye to 0.72, fins to 1.32 up
  drone: { cs: CS_DRONE, c: [[0, 0, 0.9], [0.66, 0, 0.36], [0, 1.35, 0.6], [0, -1.35, 0.6]], lo: -0.36, hi: 1.01 }, // disc, lens, the two rotors
  beetle: { cs: CS_BEETLE, c: [[-0.8, 0, 0.45], [0, 0, 0.55], [0.55, 0, 0.5], [0.88, 0, 0.4], [1.25, 0, 0.35]], lo: 0.12, hi: 0.84 }, // body over its knees, head, antennae; feet on the floor
};
const MARGIN = 0.15;
const SOLIDS = [
  { r: [-17.2, -6.8, 19.3, 24.7], y: [0, 4.6] }, { d: [8, 17, 7.4], y: [0.56, 5.0] }, { d: [8, 17, 7.7], y: [0, 0.55] }, { r: [11.8, 20.2, 28.8, 37.2], y: [0, 0.5] }, { r: [13.6, 18.4, 30.6, 35.4], y: [0, 17] },
  { r: [-12.2, -3.8, 32.8, 41.2], y: [0, 5.2] }, { r: [-20.7, -13.3, 40.8, 47.2], y: [0, 5.0] }, { d: [-2, 27, 1.95], y: [0, 1.6] }, { d: [-2, 27, 0.2], y: [0, 8.2] },
  { s: [-2, 8.2, 27, 6.9] },                                                                                      // the armillary rings, swept: a ball
  { r: [24, 25, -4, 50], y: [0, 19] }, { r: [-25, -24, -4, 50], y: [0, 19] },                                      // the side walls
  ...[-1, 1].flatMap((s) => [3, 11, 19, 27, 35, 43].flatMap((z) => [{ r: s > 0 ? [22.9, 24, z - 0.6, z + 0.6] : [-24, -22.9, z - 0.6, z + 0.6], y: [0, 9.5] }, // pilasters
    { r: s > 0 ? [22.6, 22.9, z - 0.8, z + 0.8] : [-22.9, -22.6, z - 0.8, z + 0.8], y: [9.0, 9.5] }])),                                       // and their corbels
  { r: [-6.4, 6.4, 36.8, 47.2], y: [5.1, 19] }, { r: [-24, 24, 36.8, 47.2], y: [12.4, 19] },                      // the crane's hoist (trolley x ±6) and girder
  ...[[-17, 8], [17, 8], [-17, 30], [17, 30]].map(([x, z]) => ({ r: [x - 1.3, x + 1.3, z - 0.1, z + 0.1], y: [6.2, 12.4] })), // banners
  { r: [-5.2, 5.2, 47.6, 50], y: [0, 8.2] },                                                                     // the portal in the far wall, and its neon frame
  { r: [-1.0, 1.0, 4, 47], y: [0, 0.52] },                                                                       // the cable trunk and its ribs
  { r: [1.0, 11.9, 32.9, 33.7], y: [0, 0.4] },                                                                   // the cable drop to the tower, on the floor
];
const solidDist = (S, x, z) => S.r ? Math.hypot(Math.max(S.r[0] - x, 0, x - S.r[1]), Math.max(S.r[2] - z, 0, z - S.r[3])) : Math.hypot(x - S.d[0], z - S.d[1]) - S.d[2];
// a critter's plan circles at a pose: [x, z, r] in hall metres (model +x goes to (cos h, sin h), its +z to (sin h, -cos h))
const circles = (n, p) => SHAPE[n].c.map(([f, l, r]) => [p.x + SHAPE[n].cs * (f * Math.cos(p.h) + l * Math.sin(p.h)), p.z + SHAPE[n].cs * (f * Math.sin(p.h) - l * Math.cos(p.h)), r * SHAPE[n].cs]);
function critterSpots(t) {
  const out = [];
  for (const side of [1, -1]) out.push(['wisp', wispAt(t, side)]);
  for (const b of BEETLES) out.push(['beetle', beetleAt(t, b)]);
  for (const k of [0, 1]) out.push(['drone', droneAt(t, k)]);
  return out;
}
(function checkPaths() {
  const fail = (m, t) => { throw new Error(`props3t/ring-1.critters: ${m} (t=${t.toFixed(2)} s)`); };
  for (let i = 0; i < 1440; i++) {
    const t = (i / 1440) * TP, spots = critterSpots(t);
    for (const [n, p] of spots) {
      const sh = SHAPE[n], y0 = p.y + sh.lo * sh.cs, y1 = p.y + sh.hi * sh.cs, cs = circles(n, p);
      if (n === 'beetle' && p.y !== 0) fail('a beetle is off the floor', t);           // its feet are on y 0
      for (const S of SOLIDS) {
        for (const [cx, cz, r] of cs) {
          if (S.s) { if (Math.hypot(Math.max(0, Math.hypot(cx - S.s[0], cz - S.s[2]) - r), Math.min(Math.max(S.s[1], y0), y1) - S.s[1]) < S.s[3] + MARGIN) fail(`a ${n} reaches the armillary at ${cx.toFixed(2)},${cz.toFixed(2)}`, t); continue; }
          if (solidDist(S, cx, cz) < r + MARGIN && y0 < S.y[1] && y1 > S.y[0]) fail(`a ${n} meets a solid at ${cx.toFixed(2)},${p.y.toFixed(2)},${cz.toFixed(2)} (${JSON.stringify(S)})`, t);
        }
      }
    }
    for (let a = 0; a < spots.length; a++) for (let b = a + 1; b < spots.length; b++) {
      const [na, pa] = spots[a], [nb, pb] = spots[b], A0 = SHAPE[na], B0 = SHAPE[nb];
      if (!(pa.y + A0.lo * A0.cs < pb.y + B0.hi * B0.cs && pb.y + B0.lo * B0.cs < pa.y + A0.hi * A0.cs)) continue;
      for (const [ax, az, ar] of circles(na, pa)) for (const [bx, bz, br] of circles(nb, pb)) if (Math.hypot(ax - bx, az - bz) < ar + br + MARGIN) fail(`a ${na} meets a ${nb}`, t);
    }
  }
})();

// ---- the species ---------------------------------------------------------------------------------------------------
P3.def('r1-wisp', { layer: L, name: 'Mirror-wisp pair, gliding by the trunk', game: 'Mirror-Wisp', mount: 'roam', count: 2,
  how: 'The layer\u2019s own critter: two glowing wisps on either side of the cable trunk, each the exact mirror of the other, gliding out across the hall and back at three metres, turning to face the cab as they come about, with a lamp of their own (blue, as the hall\u2019s; the 2D sprite is green).',
  build: ({ M, k }) => {
    const m = mats(M), g = new THREE.Group();
    const body = ball(g, 0.75, 0, 0, 0, m.wispB, 16); body.scale.set(0.85, 1.25, 0.85);
    ball(g, 0.3, 0.42, 0.7, 0, m.dark, 8);                                                                    // the eye, half sunk
    for (const s of [-1, 1]) { const fin = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 5), m.wispB); fin.position.set(-0.1, 0.95, s * 0.4); fin.rotation.x = s * 0.45; g.add(fin); }
    const pl = new THREE.PointLight(0x9cd8ff, 6, 7, 1.5); pl.position.y = 0.2; g.add(pl);
    g.scale.setScalar(CS_WISP);
    const side = k === 0 ? 1 : -1;
    // the scene's wisp had a lit core inside its body, pulsing; the body is opaque (the kit's materials take no opacity), so
    // the core never showed: it is left out, and the pulse moves to the body, a slow breath (the pair out of step by a beat)
    return { obj: front(g), tick: (t) => { body.scale.set(0.85, 1.25, 0.85).multiplyScalar(1 + 0.035 * Math.sin(6 * W0 * t + side)); } };
  } });
P3.def('r1-beetle', { layer: L, name: 'Bus-beetles on the cable trunk', game: 'Bus-Beetle', mount: 'roam', count: 2,
  how: 'Visitors from Drivers: two bus-beetles scuttling up and down the floor beside the guests\u2019 cable trunk and its glowing side trace, passing each other mid-run; dark shells with a lit crest and lit eyes, the pair in two tones as the game\u2019s cyan and magenta pair.',
  build: ({ M, k }) => {
    const m = mats(M), g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const shellM = m.bShell[k];
    const half = (r) => new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const sh = new THREE.Mesh(half(0.8), shellM); sh.scale.set(1.0, 0.8, 0.62); sh.position.y = 0.2; body.add(sh);
    const crest = new THREE.Mesh(half(0.8), m.wispC); crest.scale.set(1.02, 0.83, 0.07); crest.position.y = 0.2; body.add(crest);  // the crest: a thin slice of the shell, just proud of it
    const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.1, 20), m.bDark); belly.scale.set(1, 1, 0.6); belly.position.y = 0.17; body.add(belly); // the belly plate, the shell's own outline
    const head = ball(body, 0.36, 0.86, 0.32, 0, m.bDark); head.scale.set(1, 0.9, 1);
    for (const s of [-1, 1]) { ball(body, 0.1, 1.1, 0.38, s * 0.17, m.neon, 6); rod(body, [1.08, 0.5, s * 0.1], [1.45, 0.8, s * 0.3], 0.04, m.leg); }
    // legs: three a side, tucked under the shell's rim, so the feet stay on the trunk's top whichever way it faces
    const legs = [];
    [-0.38, 0.02, 0.4].forEach((x, i) => { for (const s of [-1, 1]) {
      const L0 = new THREE.Group(); L0.position.copy(V(x, 0.22, s * 0.28)); g.add(L0);
      rod(L0, [0, 0, 0], [0, 0.18, s * 0.2], 0.05, m.leg); ball(L0, 0.055, 0, 0.18, s * 0.2, m.leg, 6);   // hip to knee, the knee just out from the shell's rim
      rod(L0, [0, 0.18, s * 0.2], [0, -0.22, s * 0.1], 0.04, m.leg);                                       // the foot's tip on y 0
      legs.push([L0, (i + (s > 0 ? 1 : 0)) % 2]);                                                            // a tripod gait
    } });
    g.scale.setScalar(CS_BEETLE);
    const ph = BEETLES[k][4] * 24;
    return { obj: front(g), tick: (t) => {
      for (const [L0, grp] of legs) { const u = 96 * W0 * t + grp * Math.PI; L0.rotation.y = 0.25 * Math.sin(u); L0.position.y = 0.22 + 0.04 * Math.max(0, Math.cos(u)); }
      body.position.y = 0.015 * Math.sin(80 * W0 * t + ph);
    } };
  } });
P3.def('r1-sentinel', { layer: L, name: 'Sentinel drones sweeping the tower\u2019s face', game: 'Sentinel Drone', mount: 'roam', count: 2,
  how: 'Visitors from Firmware: two sentinel drones sweeping up and down the tower block\u2019s west face, one above the other and opposite ways, slow and even, their lenses pulsing on the beat like a POST check; twin rotors, an aerial and a lamp underneath.',
  build: ({ M, k }) => {
    const m = mats(M), g = new THREE.Group();
    const disc = ball(g, 0.85, 0, 0, 0, m.shell, 16); disc.scale.set(1, 0.4, 1);
    const lens = ball(g, 0.34, 0.66, -0.02, 0, m.wispC, 10);
    const rot = [];
    for (const s of [-1, 1]) {
      rod(g, [0, 0.1, 0], [0, 0.2, s * 1.35], 0.07, m.shellD);
      ball(g, 0.1, 0, 0.2, s * 1.35, m.shellD, 6);                                                         // the hub the rotor turns on
      const r = new THREE.Group(); r.position.copy(V(0, 0.23, s * 1.35)); r.add(box(-0.55, 0.55, -0.03, 0.03, -0.06, 0.06, m.leg)); g.add(r); rot.push(r);
    }
    rod(g, [0, 0.3, 0], [0, 0.85, 0], 0.05, m.leg); ball(g, 0.11, 0, 0.9, 0, m.neon, 6);
    const pl = new THREE.PointLight(0xbfe8ff, 10, 6, 1.5); pl.position.y = -0.5; g.add(pl);
    g.scale.setScalar(CS_DRONE);
    return { obj: front(g), tick: (t) => {
      g.rotation.z = 0.06 * Math.sin(5 * W0 * t + k);                                                       // a slight pitch with the loop
      for (const r of rot) r.rotation.y = 120 * W0 * t;
      lens.material = Math.floor(t * 2 + k) % 2 === 0 ? m.wispC : m.lensOff;                                 // the game's pulse: on, off, each half second
    } };
  } });

// ---- the routes: one per individual, each taking only its species ----------------------------------------------------
const route = (id, only, label, at) => ({ id, mount: 'roam', only: [only], label, path: (t) => { const p = at(t); return { at: hall(p.x, p.y, p.z), yaw: yawOf(p.h) }; } });
// interleaved (a, b, c, a, b, c): the kit's mix walks the seats in order and gives each free one it meets a species, so
// with the pairs side by side a species whose pair came first in the day's order could leave the last species no free
// seat to be met at; interleaved, every species is out every day
P3.seats[VID].push(
  route('wisp-east', 'r1-wisp', 'out and back at 3 m east of the trunk, between the town\u2019s dome and the tower', (t) => wispAt(t, 1)),
  route('floor-trace-in', 'r1-beetle', 'up and down the floor east of the trunk, beside its side trace, between the town\u2019s dome and the cable drop to the tower', (t) => beetleAt(t, BEETLES[0])),
  route('tower-sweep-low', 'r1-sentinel', 'up and down the tower block\u2019s west face at 7.5 m', (t) => droneAt(t, 0)),
  route('wisp-west', 'r1-wisp', 'its mirror image west of the trunk, just north of the site cabin', (t) => wispAt(t, -1)),
  route('floor-trace-out', 'r1-beetle', 'the same run 2.8 m further east, the other way', (t) => beetleAt(t, BEETLES[1])),
  route('tower-sweep-high', 'r1-sentinel', 'the same face at 10.2 m, the other way', (t) => droneAt(t, 1)),
);
}

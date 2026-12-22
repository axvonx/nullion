// Linker's critters in 3D (linker/z6-3t): the game's Bind-Time Beetle and its rare alternate, the brass plug
// (src/layers/linker.ts critters and critters.alt; writing/manual/linker/crit-linker.md: "a small brown boxy creature with
// a yellow top ridge, two stubby grey legs underneath, and a pale-yellow plug prong extending to the right"). Kept from
// the sprite: the brown box body, the yellow ridge along its top, grey stub legs that step alternately, the pale plug prong
// ahead of it. The brass plug: the taller, narrower brown block with its yellow prong at mid height and the pale glint on
// top; no legs, it hops on its flat base. Motions, kept: the beetle patrols its lane and hops on the way (Patrol + Hop);
// the plug goes spot to spot in tall hops with a sit between (Hop + Perch). Three beetles, as the game's count; one plug,
// out on about 1 day in 3. All on the aisle floor between the tank's plinth and the switchboards.
{
const K = T3, { THREE, V, box } = K;
const sh = K.shadowed, L = 'linker', VID = 'linker/z6-3t';
const TP = 12;                  // one loop (s), every route
const CAM = [-0.02, 2.03], F = [Math.sin(0.84), Math.cos(0.84)], Rr = [Math.cos(0.84), -Math.sin(0.84)]; // the picked shot
const DEG = 180 / Math.PI;
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;
const wrapDeg = (a) => ((a + 540) % 360) - 180;
const sm = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };

// ---- beetle routes: a lane A <-> B; out and back, one hop each way, a quick about-turn at each end --------------------------
const LANES = [
  { a: [2.9, 2.55], b: [4.35, 1.45], hop: [0.4, 0.66], phase: 0.0 },   // the near floor, right
  { a: [3.5, 3.15], b: [3.9, 4.65], hop: [0.25, 0.55], phase: 3.6 },  // up the aisle between the plinth and the machines, short of where the floor runs out
  { a: [4.75, 2.5], b: [5.9, 1.25], hop: [0.5, 0.2], phase: 7.3 },     // the near floor by the switchboards' desk
];
const TTURN = 0.45, THOP = 0.62, HOPD = 0.55, HOPH = 0.34;
for (const l of LANES) {
  l.d = Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]);
  l.walk = TP / 2 - TTURN - THOP;           // walking time each way
  l.v = (l.d - HOPD) / l.walk;
  if (l.v < 0.1 || l.v > 1) throw new Error(`linker critters: a lane of ${l.d.toFixed(2)} m gives a pace of ${l.v.toFixed(2)} m/s`);
}
/** Beetle k at t: plan position, height, yaw, distance walked (for its step), hop progress (-1 when walking). */
function beetle(k, t) {
  const l = LANES[k], u = (((t + l.phase) % TP) + TP) % TP, back = u >= TP / 2 ? 1 : 0, w = u - back * (TP / 2);
  const from = back ? l.b : l.a, to = back ? l.a : l.b, dx = (to[0] - from[0]) / l.d, dz = (to[1] - from[1]) / l.d;
  const before = (l.hop[back] * (l.d - HOPD)) / l.v; // the walking time before the hop
  let s, hop = -1, walked;
  if (w < before) { s = l.v * w; walked = s; }
  else if (w < before + THOP) { hop = (w - before) / THOP; s = l.v * before + HOPD * hop; walked = l.v * before; }
  else if (w < l.walk + THOP) { s = l.v * (w - THOP) + HOPD; walked = l.v * (w - THOP); }
  else { s = l.d; walked = l.d - HOPD; }
  let yaw = yawOf(dx, dz);
  if (w >= l.walk + THOP) yaw += 180 * sm((w - l.walk - THOP) / TTURN); // the about-turn, standing at the end
  return { x: from[0] + dx * s, z: from[1] + dz * s, y: hop < 0 ? 0 : HOPH * Math.sin(Math.PI * hop), yaw, walked, hop, turning: w >= l.walk + THOP };
}

// ---- the plug's route: spots in front of the plinth, tall hops between, a sit on each ---------------------------------------
const SPOTS = [[1.65, 3.82], [2.35, 3.3], [2.85, 3.82], [2.25, 3.88]];
const PSIT = [1.9, 1.5, 3.0, 2.1], PHOP = 0.72, PH = 0.55;
{ const sum = PSIT.reduce((s, x) => s + x, 0) + SPOTS.length * PHOP; const f = (TP - SPOTS.length * PHOP) / (sum - SPOTS.length * PHOP); PSIT.forEach((x, i) => (PSIT[i] = x * f)); }
// the plug shows its profile, as the sprite does: turned to screen-left or screen-right by the way the hop goes, a little to the eye
function side(a, b) {
  const s = (b[0] - a[0]) * Rr[0] + (b[1] - a[1]) * Rr[1] < 0 ? -1 : 1, c = [CAM[0] - a[0], CAM[1] - a[1]], cl = Math.hypot(...c);
  return yawOf(s * Rr[0] + 0.55 * c[0] / cl, s * Rr[1] + 0.55 * c[1] / cl);
}
function plug(t) {
  let u = ((t % TP) + TP) % TP, i = 0;
  while (i < SPOTS.length - 1 && u >= PSIT[i] + PHOP) u -= PSIT[i++] + PHOP;
  const n = SPOTS.length, a = SPOTS[i], b = SPOTS[(i + 1) % n], p = SPOTS[(i + n - 1) % n];
  const yOut = side(a, b), yIn = side(p, a);
  if (u < PSIT[i]) { // sitting on a: turns from the way it came to the way it goes
    const yaw = yIn + wrapDeg(yOut - yIn) * sm((u - PSIT[i] * 0.45) / (PSIT[i] * 0.35));
    return { x: a[0], z: a[1], y: 0, yaw, sit: u, left: PSIT[i] - u, hop: -1 };
  }
  const h = (u - PSIT[i]) / PHOP;
  return { x: a[0] + (b[0] - a[0]) * h, z: a[1] + (b[1] - a[1]) * h, y: PH * Math.sin(Math.PI * h), yaw: yOut, sit: -1, left: -1, hop: h };
}

// ---- clearances, checked at load: the plinth, the machine, the crate, the wall; no two critters meet; all stay in frame -----
const KEEP = [
  { n: 'the tank\u2019s plinth', r: [-0.7, 2.5, 4.2, 7.4] },
  { n: 'the first belt machine', r: [4.45, 6.05, 3.0, 4.0] },
  { n: 'the second belt machine', r: [4.45, 6.05, 6.0, 7.0] },
  { n: 'the crate', r: [5.2, 6.0, 4.6, 5.4] },
  { n: 'the right wall\u2019s cabinets', r: [6.25, 7.5, 1.7, 16] },
  { n: 'the right wall', r: [6.9, 7.5, -8, 18] },
];
const RB = 0.42, RP = 0.3; // half-lengths with a margin
for (let i = 0; i < 1200; i++) {
  const t = (i / 1200) * TP, all = [...LANES.map((_, k) => ({ ...beetle(k, t), r: RB, n: `beetle ${k}` })), { ...plug(t), r: RP, n: 'the plug' }];
  all.forEach((q, a) => {
    for (const O of KEEP) if (Math.hypot(Math.max(O.r[0] - q.x, 0, q.x - O.r[1]), Math.max(O.r[2] - q.z, 0, q.z - O.r[3])) < q.r) throw new Error(`linker critters: ${q.n} meets ${O.n} (t ${t.toFixed(2)} s, at ${q.x.toFixed(2)}, ${q.z.toFixed(2)})`);
    const rx = q.x - CAM[0], rz = q.z - CAM[1], d = rx * F[0] + rz * F[1], sx = 150 + 100 * (rx * Rr[0] + rz * Rr[1]) / d, sy = 84 + 100 * 1.5 / d;
    if (!(d > 1) || sx < 14 || sx > 288 || sy > 164) throw new Error(`linker critters: ${q.n} leaves the frame (t ${t.toFixed(2)} s, screen ${sx.toFixed(0)}, ${sy.toFixed(0)})`);
    for (let b = a + 1; b < all.length; b++) { const o = all[b]; if (Math.hypot(q.x - o.x, q.z - o.z) < q.r + o.r) throw new Error(`linker critters: ${q.n} and ${o.n} meet at t ${t.toFixed(2)} s`); }
  });
}

// ---- the models -------------------------------------------------------------------------------------------------------------
// a rounded block: a profile (x, y) with bevelled edges, extruded front to back, outline kept
function block(w, y0, y1, d, r, m) {
  const s = new THREE.Shape([[-w / 2, y0], [w / 2, y0], [w / 2, y1], [-w / 2, y1]].map((p) => new THREE.Vector2(...p)));
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelOffset: -r, bevelSegments: 2 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return sh(new THREE.Mesh(g, m));
}
const mats = (M) => {
  const mk = (colour, emissive, o = {}) => { const m = M('critter', { colour, emissive, fill: 0, ...o }); m.userData.critter = true; return m; };
  const gloss = { phong: true, shininess: 60, specular: 0x886644 };
  return {
    brown: mk('#aa5500', '#3a1800', gloss), seam: mk('#550000', '#000000'),
    ridge: mk('#ffff55', '#ccbb00', gloss), blade: mk('#ffff55', '#eeee33'), pale: mk('#ffffaa', '#8a8a50', gloss),
    pupil: mk('#000000', '#000000'), leg: mk('#aaaaaa', '#333333'), sole: mk('#555555', '#000000'),
  };
};
// the beetle (metres; front is scene -z): 0.5 wide, 0.66 long with the prong 0.24 ahead, 0.62 tall on its legs
const LEG = 0.13, BW = 0.5, BH = 0.38, BL = 0.66;
P3.def('crit-linker', { layer: L, name: 'Bind-Time Beetle', game: 'Bind-Time Beetle', mount: 'roam', count: 3,
  how: 'A boxy brown beetle with a yellow ridge along its back, stubby grey legs and a pale plug prong ahead of it; it patrols the transmission house floor, turning about at the ends of its beat and hopping on the way.',
  build: ({ M, k }) => {
    const m = mats(M), G = new THREE.Group();
    const legs = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const g = new THREE.Group(); g.position.copy(V(sx * (BW / 2 - 0.07), 0, sz * (BL / 2 - 0.15))); G.add(g);
      g.add(box(-0.055, 0.055, 0.02, LEG + 0.06, -0.06, 0.06, m.leg));       // up into the body
      g.add(box(-0.065, 0.065, 0, 0.03, -0.085, 0.07, m.sole));
      legs.push({ g, odd: (sx > 0) !== (sz > 0) });
    }
    const B = new THREE.Group(); G.add(B);
    B.add(block(BW, LEG, LEG + BH, BL, 0.075, m.brown));
    B.add(box(-BW / 2 - 0.006, BW / 2 + 0.006, LEG + 0.09, LEG + 0.115, -BL / 2 + 0.09, BL / 2 - 0.09, m.seam)); // the wing-case seam along each flank
    // the yellow ridge: the sprite's top row, 4 of 6 pixels long, set into the back
    const ridge = block(BW * 0.5, LEG + BH - 0.03, LEG + BH + 0.085, BL * 0.68, 0.035, m.ridge); B.add(ridge);
    // the plug prong: a pale head out of the front face, two pins ahead of it
    B.add(box(-0.1, 0.1, LEG + 0.07, LEG + 0.23, -BL / 2 - 0.13, -BL / 2 + 0.03, m.pale));
    for (const sx of [-0.05, 0.05]) B.add(box(sx - 0.022, sx + 0.022, LEG + 0.115, LEG + 0.19, -BL / 2 - 0.235, -BL / 2 - 0.11, m.pale));
    // pale eyes with dark pupils, above the prong (owner, 2026-12-22: "a bunch of non-blind critters don't have eyes")
    for (const sx of [-0.14, 0.14]) { B.add(box(sx - 0.058, sx + 0.058, LEG + 0.235, LEG + 0.345, -BL / 2 - 0.014, -BL / 2 + 0.03, m.pale)); B.add(box(sx - 0.028, sx + 0.028, LEG + 0.245, LEG + 0.32, -BL / 2 - 0.024, -BL / 2 - 0.006, m.pupil)); }
    const tick = (t) => {
      const s = beetle(k, t), stepping = s.hop < 0 && !s.turning;
      const ph = (s.walked / 0.2) * Math.PI; // a step every 0.2 m
      legs.forEach((l) => {
        const q = stepping ? Math.sin(ph + (l.odd ? Math.PI : 0)) : s.turning ? Math.sin(t * 22 + (l.odd ? Math.PI : 0)) : 0;
        l.g.position.y = s.hop >= 0 ? 0.04 * Math.sin(Math.PI * s.hop) : 0.05 * Math.max(0, q); // tucked up a little in the air
      });
      B.position.y = stepping ? 0.014 * Math.abs(Math.sin(ph)) : 0;
      B.rotation.x = s.hop >= 0 ? -0.16 * Math.sin(2 * Math.PI * s.hop) : 0; // nose up on the way up, down on the way down
    };
    tick(0);
    return { obj: G, tick };
  } });
// the brass plug: 0.34 wide, 0.36 long (0.58 with its blades), 0.56 tall
const PW = 0.36, PHGT = 0.56, PL = 0.36;
P3.def('crit-linker-alt', { layer: L, name: 'Brass plug', game: 'Brass Plug', mount: 'roam', count: 1, rare: 3,
  how: 'The beetle\u2019s rarer cousin, a walking brass plug: an upright brown block with two yellow blades out in front and a pale glint on top; it goes socket to socket in tall hops, squashing as it lands and sitting a while.',
  build: ({ M }) => {
    const m = mats(M), G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    B.add(block(PW, 0, PHGT, PL, 0.06, m.brown));
    B.add(box(-PW / 2 - 0.008, PW / 2 + 0.008, 0.075, 0.11, -PL / 2 + 0.05, PL / 2 - 0.05, m.seam)); // the grip groove
    B.add(box(-PW / 2 + 0.03, PW / 2 - 0.03, 0.18, 0.4, -PL / 2 - 0.03, -PL / 2 + 0.02, m.seam));    // the face plate the blades stand in
    for (const sx of [-0.072, 0.072]) B.add(box(sx - 0.032, sx + 0.032, 0.2, 0.38, -PL / 2 - 0.22, -PL / 2 - 0.02, m.blade)); // the two blades
    B.add(box(-0.12, 0.02, PHGT - 0.02, PHGT + 0.014, -0.1, 0.03, m.pale));                            // the glint on top
    for (const sx of [-0.09, 0.09]) { B.add(box(sx - 0.05, sx + 0.05, 0.415, 0.505, -PL / 2 - 0.014, -PL / 2 + 0.03, m.pale)); B.add(box(sx - 0.024, sx + 0.024, 0.422, 0.488, -PL / 2 - 0.024, -PL / 2 - 0.006, m.pupil)); } // its eyes, over the blades
    const tick = (t) => {
      const s = plug(t);
      let sy;
      if (s.hop >= 0) sy = 1 + 0.14 * sm(s.hop / 0.2) * (1 - sm((s.hop - 0.7) / 0.3));
      else sy = 1 - 0.2 * Math.exp(-s.sit * 9) * Math.cos(s.sit * 24) - 0.16 * (1 - sm(s.left / 0.18));
      B.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
      B.rotation.x = s.hop >= 0 ? -0.2 * Math.sin(2 * Math.PI * s.hop) : 0;
    };
    tick(0);
    return { obj: G, tick };
  } });

const LABELS = ['patrols the near floor on the right', 'patrols the aisle between the plinth and the machines', 'patrols by the switchboards\u2019 desk'];
P3.seat(VID, [
  ...LANES.map((_, k) => ({ id: 'crit' + k, mount: 'roam', label: LABELS[k], only: ['crit-linker'], path: (t) => { const s = beetle(k, t); return { at: [s.x, s.y, s.z], yaw: s.yaw }; } })),
  { id: 'plug', mount: 'roam', label: 'hops socket to socket before the tank\u2019s plinth', only: ['crit-linker-alt'], path: (t) => { const s = plug(t); return { at: [s.x, s.y, s.z], yaw: s.yaw }; } },
]);
}

// Kernel-arch's critters in 3D: the game's spurious bugs (src/layers/kernel-arch.ts critters: "Armoured interrupt
// spark-mite: a red body under a grey helmet, two stubby yellow side fins"; Field Manual crit-kernel-arch,
// writing/manual/kernel-arch/crit-kernel-arch.md: "a tiny red square with a single yellow core pixel and two short yellow
// side bars"). The sprite, kept: a squat red body wider than tall under a narrower grey helmet, two ink eyes, a yellow
// core bar below them, two yellow fins on the sides that flicker up and down fourteen times a second. Motion, as the
// game's Zip + Scuttle: a dash that stops dead, or a quick low run in a zigzag, then a short irregular wait. Three are
// out, each on its own patch of the floor before the belt.
{
const K = T3, { THREE, V, box } = K;
const L = 'kernel-arch', VID = 'kernel-arch/z5-3t';
const EYE = [-2, -4];                                // the eye in plan (x, z)
const TP = 12, TURN = 0.2, TA = 0.12, ZIP = 3.4, SCUT = 1.3, WIG = 0.16;
const R0 = 0.55;                                     // footprint radius (fins included, with the zigzag's room)
const DEG = 180 / Math.PI;
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;
const wrap = (a) => ((a + 540) % 360) - 180;
// each stop: [x, z, how the leg TO the next goes ('zip' | 'scuttle'), rest weight]
const STOPS = [
  [[-6.8, 1.1, 'zip', 1.0], [-4.7, 0.7, 'scuttle', 0.4], [-4.4, 2.6, 'zip', 1.6], [-6.6, 3.8, 'scuttle', 0.6]],
  [[-3.1, 0.3, 'scuttle', 0.6], [-1.0, 1.3, 'zip', 1.4], [-3.2, 2.9, 'scuttle', 0.5], [-1.2, 4.2, 'zip', 1.0], [-2.9, 1.7, 'zip', 0.5]],
  [[0.4, 1.3, 'zip', 0.8], [2.9, 1.9, 'scuttle', 1.5], [1.2, 3.0, 'zip', 0.5], [1.5, 4.5, 'scuttle', 1.0]],
];
const PHASE = [0, 3.7, 7.1];
function timeline(stops) {
  const n = stops.length, legs = [];
  for (let i = 0; i < n; i++) {
    const a = stops[i], b = stops[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]), zip = a[2] === 'zip';
    if (d < 0.8) throw new Error(`kernel-arch critters: a leg of ${d.toFixed(2)} m is too short`);
    legs.push({ a, b, d, zip, D: zip ? d / ZIP + TA : d / SCUT });
  }
  const spare = TP - legs.reduce((s, l) => s + l.D, 0), wsum = stops.reduce((s, x) => s + x[3], 0);
  if (spare < n * 0.3) throw new Error(`kernel-arch critters: a route's legs take ${(TP - spare).toFixed(2)} s of the ${TP} s loop: no room to wait`);
  let t0 = 0;
  for (const l of legs) { l.t0 = t0; t0 += l.D; l.R = (spare * l.b[3]) / wsum; t0 += l.R; }
  return legs;
}
const TL = STOPS.map(timeline);
function face(l, at) {
  const c = [EYE[0] - at[0], EYE[1] - at[1]], cl = Math.hypot(...c), d = [l.b[0] - l.a[0], l.b[1] - l.a[1]];
  return yawOf(c[0] / cl + 0.8 * d[0] / l.d, c[1] / cl + 0.8 * d[1] / l.d);
}
function state(k, t) {
  const legs = TL[k], u = (((t + PHASE[k]) % TP) + TP) % TP;
  let i = legs.findIndex((x) => u < x.t0 + x.D + x.R); if (i < 0) i = legs.length - 1;
  const l = legs[i], next = legs[(i + 1) % legs.length], tau = u - l.t0;
  if (tau < l.D) {
    let f, wig = 0;
    if (l.zip) { const v = l.d / (l.D - TA); f = (tau < TA ? (0.5 * v * tau * tau) / TA : tau < l.D - TA ? 0.5 * v * TA + v * (tau - TA) : l.d - (0.5 * v * (l.D - tau) ** 2) / TA) / l.d; }
    else { f = tau / l.D; wig = WIG * Math.sin(f * Math.PI) * Math.sin(f * l.d * 7); }   // the scuttle's zigzag, nil at both ends
    const nx = -(l.b[1] - l.a[1]) / l.d, nz = (l.b[0] - l.a[0]) / l.d;
    const x = l.a[0] + (l.b[0] - l.a[0]) * f + nx * wig, z = l.a[1] + (l.b[1] - l.a[1]) * f + nz * wig;
    return { x, z, yaw: face(l, [x, z]), mode: l.zip ? 'zip' : 'scuttle', tau, D: l.D };
  }
  const r = tau - l.D, w = Math.min(1, Math.max(0, (r - (l.R - TURN)) / TURN)), e = w * w * (3 - 2 * w);
  const y0 = face(l, [l.b[0], l.b[1]]), y1 = face(next, [l.b[0], l.b[1]]);
  return { x: l.b[0], z: l.b[1], yaw: y0 + wrap(y1 - y0) * e, mode: 'rest', tau: r, D: l.R };
}
// clearance, at load: the floor's solids in plan (rects [x0, x1, z0, z1] or discs [x, z, r]) and the three against each other
const SOLIDS = [
  ...[-9.2, 4.6].map((x) => ({ n: `the gantry post at x ${x}`, r: [x - 0.6, x + 0.6, 4.0, 5.2] })),
  ...[-11.5, 5.6].map((x) => ({ n: `the pier at x ${x}`, r: [x - 0.5, x + 0.5, 0.55, 1.55] })),
  ...[[-14.2, 3.2], [-13.5, 3.4], [-13.4, 3.7], [2.6, 5.4], [3.3, 5.6], [4.6, 3.4], [-8.4, 3.0], [-7.7, 3.2]].map(([x, z]) => ({ n: `a drum at ${x}, ${z}`, d: [x, z, 0.37] })),
  { n: 'the plinth', r: [-1.4, 0.4, 5.6, 6.6] }, { n: 'the signal cabin', r: [-10.25, -5.15, 4.7, 9] },
  { n: 'the belt', r: [-14, 7.6, 6.2, 7.8] }, { n: 'the steel rib', r: [7.6, 11.5, 3.5, 3.9] },
  // the fallen rock blocks, placed as the scene places them (buildCavern)
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const x = 2.5 + K.hash2(i, 1) * 11, z = 3 + K.hash2(i, 2) * 4.5, a = 0.4 + K.hash2(i, 3) * 0.7; return { n: `rock block ${i}`, r: [x, x + a, z, z + a] }; }),
];
const solidDist = (S, x, z) => S.r ? Math.hypot(Math.max(S.r[0] - x, 0, x - S.r[1]), Math.max(S.r[2] - z, 0, z - S.r[3])) : Math.hypot(x - S.d[0], z - S.d[1]) - S.d[2];
for (let i = 0; i < 720; i++) {
  const t = (i / 720) * TP, p = [0, 1, 2].map((k) => state(k, t));
  p.forEach((s, k) => { for (const S of SOLIDS) if (solidDist(S, s.x, s.z) < R0) throw new Error(`kernel-arch critters: bug ${k} meets ${S.n} at t ${t.toFixed(2)} s`); });
  for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) { const d = Math.hypot(p[a].x - p[b].x, p[a].z - p[b].z); if (d < 1.05) throw new Error(`kernel-arch critters: bugs ${a} and ${b} come within ${d.toFixed(2)} m at t ${t.toFixed(2)} s`); }
}

// ---- the bug -----------------------------------------------------------------------------------------------------------
function shell(w, h, d, r, m) {
  const s = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = r, y1 = h - r;
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.lineTo(x0, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return K.shadowed(new THREE.Mesh(g, m));
}
const BW = 0.72, BH = 0.5, BD = 0.56, LEG = 0.09;
P3.def('crit-spurious', { layer: L, name: 'Spurious bug', game: 'Spurious Bug', mount: 'roam', count: 3,
  how: 'A squat red spark-mite under a grey helmet, a yellow core bar below its eyes and a yellow fin on each side flickering; it dashes and stops dead, or scuttles low in a zigzag, then waits a moment.',
  build: ({ M, k }) => {
    const red = M('critter', { colour: '#bd6251', fill: 0.5 }), redD = M('critter', { colour: '#993a31', fill: 0.4 });
    const helm = M('critter', { colour: '#b3b1aa', fill: 0.3 }), helmD = M('critter', { colour: '#81878c', fill: 0.3 });
    const ink = M('critter', { colour: '#08090c', fill: 0 }), yel = M('critter', { colour: '#efdf91', emissive: '#efdf91' });
    const G = new THREE.Group();
    const legs = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const g = new THREE.Group(); g.position.copy(V(sx * 0.24, 0, sz * 0.17)); G.add(g);
      g.add(box(-0.05, 0.05, 0.02, LEG + 0.06, -0.05, 0.05, redD));
      g.add(box(-0.075, 0.075, 0, 0.035, -0.09, 0.08, ink));
      legs.push(g);
    }
    const B = new THREE.Group(); B.position.y = LEG; G.add(B);
    B.add(shell(BW, BH, BD, 0.07, red));
    B.add(box(-BW / 2 - 0.006, BW / 2 + 0.006, 0.07, 0.11, -BD / 2 - 0.006, BD / 2 + 0.006, redD)); // a seam round the body
    // the helmet: narrower than the body (the sprite's 4 of 6 px), a brow band and a crest
    const H = new THREE.Group(); H.position.y = BH - 0.035; B.add(H);
    H.add(shell(0.52, 0.17, 0.46, 0.05, helm));
    H.add(box(-0.275, 0.275, 0.02, 0.055, -0.245, 0.245, helmD));
    H.add(box(-0.045, 0.045, 0.15, 0.21, -0.17, 0.17, helmD));
    // the face: two ink eyes and the yellow core below them
    for (const sx of [-1, 1]) B.add(box(sx * 0.16 - 0.055, sx * 0.16 + 0.055, 0.28, 0.4, -BD / 2 - 0.016, -BD / 2 + 0.01, ink));
    const core = box(-0.11, 0.11, 0.135, 0.215, -BD / 2 - 0.022, -BD / 2 + 0.01, yel); core.userData.noShadow = true; B.add(core);
    // the fins: a stub from each side and its yellow plate
    const fins = [-1, 1].map((sx) => {
      const g = new THREE.Group(); g.position.y = 0.24; B.add(g);
      g.add(box(sx * (BW / 2 - 0.03), sx * (BW / 2 + 0.06), -0.035, 0.035, -0.06, 0.06, redD));
      const f = box(sx * (BW / 2 + 0.04), sx * (BW / 2 + 0.13), -0.11, 0.11, -0.085, 0.085, yel); f.userData.noShadow = true; g.add(f);
      return g;
    });
    return { obj: G, tick: (t) => {
      const st = state(k, t);
      const flick = Math.floor(t * 14 + k * 1.3) % 2 === 0;
      fins.forEach((f) => { f.position.y = flick ? 0.27 : 0.19; });
      let step = 0, bob = 0, lean = 0, run = st.mode !== 'rest';
      if (run) { step = t * 2 * Math.PI * (st.mode === 'zip' ? 7 : 5) + k; bob = 0.014 * Math.abs(Math.sin(step)); lean = st.mode === 'zip' ? 0.14 : 0.05; }
      else bob = Math.floor(t * 3 + k * 2) % 5 === 0 ? 0.018 : 0;              // the odd twitch while it waits
      legs.forEach((g, i) => { g.position.y = run ? 0.035 * Math.max(0, Math.sin(step + (i === 0 || i === 3 ? 0 : Math.PI))) : 0; });
      B.position.y = LEG + bob; B.rotation.x = lean;
    } };
  } });

const LABEL = ['the floor to the left of the wet patch, before the signal cabin', 'the middle floor before the belt', 'the floor to the right, before the right gantry post'];
P3.seat(VID, [0, 1, 2].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: ['crit-spurious'],
  path: (t) => { const s = state(k, t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } })));
}

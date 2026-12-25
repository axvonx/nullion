// Userspace's critters in 3D: the game's horned daemons (src/layers/userspace.ts critters; Field Manual "Horned Daemon",
// writing/manual/userspace/crit-daemon.md: "patrols the midnight skyline with brisk, tireless footsteps"). The sprite,
// kept: a 6 x 6 block body in the daemon's dark colour with a band of its bright colour across the middle, two ink eyes
// in the band, two horns in the bright colour at the top corners, two stubby feet that step in turn, and a small yellow
// lantern held on the side it is walking toward, bobbing with the step. Variants: the game gives critter i the variant
// i % 5, so the three out are red, orange and magenta. Motion, as the game's Patrol + Hop + Perch: a brisk even walk,
// an arced hop, and a stop where it stands. Three patches of the avenue: the near kerb (hopping up onto the pavement and
// down again), the middle of the road, and the road before the El.
{
const K = T3, { THREE, V, box } = K;
const L = 'userspace', VID = 'userspace/a3t';
const CAM = [-2.5, 0];                 // the eye in plan (x, z)
const TP = 14, TURN = 0.3, HOPT = 0.75, HOPH = 0.55, VMAX = 1.35;
const BW = 0.62, BD = 0.44, LEG = 0.2, BH = 0.6, R0 = 0.55; // body, leg height, the footprint radius (lantern included)
const DEG = 180 / Math.PI;
const floorY = (x) => (x <= -8.3 ? 0.15 : x <= -8.0 ? 0.16 : 0);   // the left pavement, its kerb, the road
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;
const wrap = (a) => ((a + 540) % 360) - 180;
// each stop: [x, z, how the leg TO the next stop goes ('walk' | 'hop'), rest weight there]
const STOPS = [
  [[-9.35, 4.9, 'walk', 1.0], [-8.9, 5.8, 'hop', 0.4], [-7.25, 5.7, 'walk', 1.2], [-6.1, 5.0, 'walk', 0.6], [-7.1, 4.75, 'hop', 0.4]],
  [[-6.6, 9.2, 'walk', 0.6], [-4.4, 8.6, 'hop', 1.4], [-2.8, 9.3, 'walk', 0.6], [-1.4, 10.4, 'walk', 1.0], [-4.5, 10.7, 'walk', 0.8]],
  [[-1.5, 6.0, 'walk', 0.8], [0.3, 6.1, 'hop', 0.4], [1.25, 6.7, 'walk', 1.4], [0.2, 7.5, 'walk', 0.5], [-1.2, 7.1, 'walk', 1.0]],
];
const PHASE = [0, 5.3, 9.6];
function timeline(stops) {
  const n = stops.length, legs = [];
  for (let i = 0; i < n; i++) {
    const a = stops[i], b = stops[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]), hop = a[2] === 'hop';
    if (d < 0.5) throw new Error(`userspace critters: a leg of ${d.toFixed(2)} m is too short`);
    if (!hop && floorY(a[0]) !== floorY(b[0])) throw new Error('userspace critters: a walk crosses the kerb (only a hop may)');
    legs.push({ a, b, d, hop, D: hop ? HOPT : d / VMAX });
  }
  const spare = TP - legs.reduce((s, l) => s + l.D, 0), wsum = stops.reduce((s, x) => s + x[3], 0);
  if (spare < n * 0.4) throw new Error(`userspace critters: a route's legs take ${(TP - spare).toFixed(2)} s of the ${TP} s loop: no room to pause`);
  let t0 = 0;
  for (const l of legs) { l.t0 = t0; t0 += l.D; l.R = (spare * l.b[3]) / wsum; t0 += l.R; }
  return legs;
}
const TL = STOPS.map(timeline);
// facing: toward the eye, turned toward the way it goes (the sprite looks out, and carries its lantern on the leading side)
function face(l, at) {
  const c = [CAM[0] - at[0], CAM[1] - at[1]], cl = Math.hypot(...c), d = [l.b[0] - l.a[0], l.b[1] - l.a[1]];
  return yawOf(c[0] / cl + 0.85 * d[0] / l.d, c[1] / cl + 0.85 * d[1] / l.d);
}
function state(k, t) {
  const legs = TL[k], u = (((t + PHASE[k]) % TP) + TP) % TP;
  let i = legs.findIndex((x) => u < x.t0 + x.D + x.R); if (i < 0) i = legs.length - 1;
  const l = legs[i], next = legs[(i + 1) % legs.length], tau = u - l.t0;
  // the lantern's side: +1 its local +x, taken from the leg's direction seen in the body's own frame
  const sideOf = (leg, yaw) => ((leg.b[0] - leg.a[0]) * Math.cos(yaw / DEG) + (leg.b[1] - leg.a[1]) * Math.sin(yaw / DEG) >= 0 ? 1 : -1);
  if (tau < l.D) {
    const p = tau / l.D, x = l.a[0] + (l.b[0] - l.a[0]) * p, z = l.a[1] + (l.b[1] - l.a[1]) * p, yaw = face(l, [x, z]);
    const y0 = floorY(l.a[0]), y1 = floorY(l.b[0]);
    const y = l.hop ? y0 + (y1 - y0) * p + Math.sin(p * Math.PI) * HOPH : floorY(x);
    return { x, y, z, yaw, mode: l.hop ? 'hop' : 'walk', tau, side: sideOf(l, yaw), p };
  }
  const r = tau - l.D, w = Math.min(1, Math.max(0, (r - (l.R - TURN)) / TURN)), e = w * w * (3 - 2 * w);
  const at = [l.b[0], l.b[1]], y0 = face(l, at), y1 = face(next, at), yaw = y0 + wrap(y1 - y0) * e;
  return { x: at[0], y: floorY(at[0]), z: at[1], yaw, mode: 'rest', tau: r, side: e < 0.5 ? sideOf(l, y0) : sideOf(next, y1), p: 0, rest: l.R };
}
// clearance, at load: the avenue's solids in plan, the kerb, and the three daemons against each other
const SOLIDS = [
  { n: 'the corner building', r: [-26, -9, 6.9, 30] },
  { n: 'the street-sign post', r: [-8.68, -8.52, 3.74, 3.9] },
  { n: 'the near lamp post', r: [-8.64, -8.46, 1.4, 1.6] },
  ...[8, 17, 26].flatMap((z) => [5.5, 8.2].map((x) => ({ n: `an El column at ${x}, ${z}`, r: [x, x + 0.6, z, z + 0.6] }))),
];
for (let i = 0; i < 560; i++) {
  const t = (i / 560) * TP, p = [0, 1, 2].map((k) => state(k, t));
  p.forEach((s, k) => {
    for (const S of SOLIDS) if (Math.hypot(Math.max(S.r[0] - s.x, 0, s.x - S.r[1]), Math.max(S.r[2] - s.z, 0, s.z - S.r[3])) < R0) throw new Error(`userspace critters: daemon ${k} meets ${S.n} at t ${t.toFixed(2)} s`);
    if (s.y < floorY(s.x) - 1e-6) throw new Error(`userspace critters: daemon ${k} sinks below the street at t ${t.toFixed(2)} s`);
    // where its feet straddle the kerb it must be in the air (a hop)
    if (s.mode !== 'hop' && s.x > -8.3 - 0.3 && s.x < -8.0 + 0.3) throw new Error(`userspace critters: daemon ${k} stands over the kerb (x ${s.x.toFixed(2)}) at t ${t.toFixed(2)} s`);
  });
  for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) { const d = Math.hypot(p[a].x - p[b].x, p[a].z - p[b].z); if (d < 2 * R0) throw new Error(`userspace critters: daemons ${a} and ${b} come within ${d.toFixed(2)} m at t ${t.toFixed(2)} s`); }
}

// ---- the daemon ------------------------------------------------------------------------------------------------------
// a rounded box: a rectangle extruded with bevelled edges, standing on y = 0, centred on x and z
function shell(w, h, d, r, m) {
  const s = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = r, y1 = h - r;
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.lineTo(x0, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return K.shadowed(new THREE.Mesh(g, m));
}
// per variant: the sprite's bright and dark colour, as the nearest steps of the layer's muted CGA palette (critter band)
const SKINS = [['#bd6251', '#993a31'], ['#c68b39', '#a36328'], ['#d29ec5', '#8c4f8a']];
P3.def('crit-daemon', { layer: L, name: 'Horned daemon', game: 'Horned Daemon', mount: 'roam', count: 3,
  how: 'A squat horned walker in its own colour (red, orange, magenta), eyes in a bright band, a little yellow lantern held out on the side it is heading; it patrols the avenue at a brisk even pace, hops now and then, and stops to hold its lantern up.',
  build: ({ M, k }) => {
    const [hi, lo] = SKINS[k % SKINS.length];
    const bright = M('critter', { colour: hi, fill: 0.55 }), dark = M('critter', { colour: lo, fill: 0.4 }), foot = M('critter', { colour: lo, fill: 0.25 });
    const ink = M('critter', { colour: '#08090c', fill: 0 }), iron = M('critter', { colour: '#3c4046', fill: 0.3 });
    const glow = M('critter', { colour: '#efdf91', emissive: '#efdf91' });
    const G = new THREE.Group();
    const legs = [-1, 1].map((sx) => {
      const g = new THREE.Group(); g.position.copy(V(sx * 0.17, 0, 0)); G.add(g);
      g.add(box(-0.065, 0.065, 0.03, LEG + 0.06, -0.07, 0.07, dark));
      g.add(box(-0.09, 0.09, 0, 0.06, -0.14, 0.09, foot));
      return g;
    });
    const B = new THREE.Group(); B.position.y = LEG; G.add(B);
    B.add(shell(BW, BH, BD, 0.06, dark));
    // the bright band round the body (the sprite's two middle rows), and the ink eyes on its front
    B.add(box(-BW / 2 - 0.014, BW / 2 + 0.014, 0.24, 0.45, -BD / 2 - 0.014, BD / 2 + 0.014, bright));
    for (const sx of [-1, 1]) B.add(box(sx * 0.15 - 0.055, sx * 0.15 + 0.055, 0.29, 0.41, -BD / 2 - 0.028, -BD / 2 - 0.006, ink));
    // horns: a tapered root rising from the top corner, a knuckle and a tip bending out (the knuckle closes the bend)
    for (const sx of [-1, 1]) {
      const h = new THREE.Group(); h.position.copy(V(sx * 0.19, BH - 0.02, 0)); h.rotation.z = -sx * 0.22; B.add(h);
      const root = K.shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.088, 0.18, 8), bright)); root.position.y = 0.08; h.add(root);
      const tip = new THREE.Group(); tip.position.y = 0.17; tip.rotation.z = -sx * 0.4; h.add(tip);
      tip.add(K.shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 6), bright)));
      const c = K.shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.17, 8), bright)); c.position.y = 0.085; tip.add(c);
    }
    // the lantern: an arm from the body's side, a short hanger, a cap, the lit box and its base
    const arm = new THREE.Group(); B.add(arm);
    arm.add(box(BW / 2 - 0.04, BW / 2 + 0.17, 0.33, 0.38, -0.12, -0.07, iron));
    const lamp = new THREE.Group(); lamp.position.copy(V(BW / 2 + 0.145, 0.355, -0.095)); arm.add(lamp);
    lamp.add(box(-0.014, 0.014, -0.07, 0.01, -0.014, 0.014, iron));
    lamp.add(box(-0.085, 0.085, -0.095, -0.06, -0.085, 0.085, iron));
    const lit = box(-0.065, 0.065, -0.225, -0.095, -0.065, 0.065, glow); lit.userData.noShadow = true; lamp.add(lit);
    lamp.add(box(-0.085, 0.085, -0.255, -0.222, -0.085, 0.085, iron));
    return { obj: G, tick: (t) => {
      const st = state(k, t);
      let squish = 0, step = 0, lean = 0, lift = 0;
      if (st.mode === 'walk') { step = t * 2 * Math.PI * 3.5 + k; lift = 1; lean = 0.08; }
      else if (st.mode === 'hop') { squish = st.p < 0.15 ? 0.05 * (1 - st.p / 0.15) : st.p > 0.85 ? 0.05 * ((st.p - 0.85) / 0.15) : 0; }
      else squish = 0.045 * Math.exp(-st.tau * 6) + 0.012 * Math.sin(t * 3 + k);
      legs.forEach((g, i) => { g.position.y = lift ? 0.07 * Math.max(0, Math.sin(step + i * Math.PI)) : 0; });
      B.position.y = LEG - Math.max(0, squish) + (lift ? 0.022 * Math.abs(Math.sin(step)) : 0);
      B.rotation.x = lean;
      arm.scale.x = st.side; arm.position.x = 0;
      arm.position.y = st.mode === 'rest' ? 0.07 * Math.min(1, st.tau * 4) * Math.min(1, Math.max(0, (st.rest - st.tau) * 4)) : 0.015 * Math.sin(step);
    } };
  } });

const LABEL = ['the near kerb, hopping up onto the pavement by the sign and down again', 'the middle of the avenue', 'the road before the El, at the right'];
P3.seat(VID, [...[0, 1, 2].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: ['crit-daemon'],
  path: (t) => { const s = state(k, t); return { at: [s.x, s.y, s.z], yaw: s.yaw }; } })), ...(P3.PROP_SEATS?.[VID] ?? [])]); // and the props' (props3t/userspace.js)
}

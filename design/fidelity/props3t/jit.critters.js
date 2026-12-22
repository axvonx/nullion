// JIT's critters in 3D (jit/y3t): the game's Cinder Darts (src/layers/jit.ts critters; writing/manual/jit/crit-jit.md: "a
// tiny orange-red square ember with a bright yellow notch and a detached gold spark pixel trailing to its left"). Kept from
// the sprite: the 6 x 6 ember block with its top row stepped in to 4, the 2 x 2 yellow core high on its face, the one gold
// spark detached behind it (trailing opposite to where it goes; detached on purpose, it is in the sprite and the Field Manual).
// The motion, kept: Zip (a burst at constant pace that stops dead) and Perch (a longer stop where the ember sits and
// cools: its core and body dim). Three are out at once, as the game's count. They skid on their flat bottoms on the floor
// (the sprite has no legs): two on the near sand in front of the flasks, one up the right side past the flask row.
{
const K = T3, { THREE, V, box } = K;
const sh = K.shadowed, L = 'jit', VID = 'jit/y3t';
const U = 0.11;                 // one sprite pixel in metres: a 0.66 m ember, about 21 px tall on the near floor
const DEPTH = 4.2 * U;          // front to back
const TP = 12, VMAX = 1.7, TA = 0.14; // loop (s), burst pace (m/s), run-up and stop (s)
const CAM = [1.2, -3.3];        // the picked shot's eye in plan (x, z): the darts turn their face mostly to it
const DEG = 180 / Math.PI;
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG; // yaw 0 faces -z (the eye), + turns right
const wrapDeg = (a) => ((a + 540) % 360) - 180;

// stops [x, z, rest weight, perch?] per individual, on the floor (y 0)
const STOPS = [
  [[-2.4, 0.15, 0.8], [-1.25, 1.05, 0.9], [0.1, 0.25, 2.2, true], [-1.35, -0.2, 0.8]], // the near sand, left of the cup row
  [[2.45, -0.05, 0.9], [3.85, 0.2, 2.3, true], [3.55, 1.35, 0.8], [2.5, 1.05, 0.9]],    // the near sand, right
  [[2.65, 4.2, 0.9], [3.45, 5.5, 0.8], [2.75, 7.1, 2.2, true], [3.35, 5.9, 0.9]],     // the runner past the pour, up the hall
];
const PHASE = [0, 4.3, 8.1];
function timeline(stops) {
  const n = stops.length, legs = [];
  for (let i = 0; i < n; i++) {
    const a = stops[i], b = stops[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d < 0.3) throw new Error(`jit critters: a burst of ${d.toFixed(2)} m is too short`);
    legs.push({ a, b, d, D: d / VMAX + TA });
  }
  const spare = TP - legs.reduce((s, l) => s + l.D, 0), wsum = stops.reduce((s, x) => s + x[2], 0);
  if (spare < n * 0.4) throw new Error(`jit critters: a route's bursts take ${(TP - spare).toFixed(2)} s of the ${TP} s loop: no room to pause`);
  let t0 = 0;
  for (let i = 0; i < n; i++) { const l = legs[i]; l.t0 = t0; t0 += l.D; l.R = (spare * l.b[2]) / wsum; l.perch = !!l.b[3]; l.next = legs[(i + 1) % n]; t0 += l.R; }
  return legs;
}
const TL = STOPS.map(timeline);
// the face: toward the eye, turned partly toward where it goes
function faceYaw(at, a, b) {
  const c = [CAM[0] - at[0], CAM[1] - at[1]], cl = Math.hypot(...c), d = [b[0] - a[0], b[1] - a[1]], dl = Math.hypot(...d);
  return yawOf(c[0] / cl + 0.55 * d[0] / dl, c[1] / cl + 0.55 * d[1] / dl);
}
/** Where dart k is at t: plan position, its face's yaw, the unit heading it last took, mode, time into the mode and its length. */
function state(k, t) {
  const legs = TL[k], u = (((t + PHASE[k]) % TP) + TP) % TP;
  const l = legs.find((x) => u < x.t0 + x.D + x.R) ?? legs[legs.length - 1];
  const tau = u - l.t0, v = l.d / (l.D - TA), dir = [(l.b[0] - l.a[0]) / l.d, (l.b[1] - l.a[1]) / l.d];
  if (tau < l.D) {
    const s = tau < TA ? (0.5 * v * tau * tau) / TA : tau < l.D - TA ? 0.5 * v * TA + v * (tau - TA) : l.d - (0.5 * v * (l.D - tau) ** 2) / TA;
    const sp = tau < TA ? tau / TA : tau < l.D - TA ? 1 : (l.D - tau) / TA, f = s / l.d;
    const x = l.a[0] + (l.b[0] - l.a[0]) * f, z = l.a[1] + (l.b[1] - l.a[1]) * f;
    return { x, z, yaw: faceYaw([x, z], l.a, l.b), dir, mode: 'dash', tau, D: l.D, s: sp };
  }
  const r = tau - l.D, n = l.next, nd = [(n.b[0] - n.a[0]) / n.d, (n.b[1] - n.a[1]) / n.d];
  const w = Math.min(1, Math.max(0, (r - (l.R - 0.3)) / 0.3)), e = w * w * (3 - 2 * w);
  const y0 = faceYaw(l.b, l.a, l.b), y1 = faceYaw(l.b, n.a, n.b);
  // the spark swings round behind the next heading as the ember turns
  const a0 = Math.atan2(dir[1], dir[0]), a1 = a0 + (wrapDeg((Math.atan2(nd[1], nd[0]) - a0) * DEG) / DEG) * e;
  return { x: l.b[0], z: l.b[1], yaw: y0 + wrapDeg(y1 - y0) * e, dir: [Math.cos(a1), Math.sin(a1)], mode: l.perch ? 'perch' : 'rest', tau: r, D: l.R, s: 0 };
}

// ---- clearances, checked at load -----------------------------------------------------------------------------------------
const RAD = 0.42; // the ember's half-width and a margin
const KEEP = [ // plan rects [x0, x1, z0, z1] and discs [x, z, r] of the set on the floor
  { n: 'the flask row', r: [-4.15, 2.0, 2.08, 3.16] },
  { n: 'the ladle stream and its pool', r: [0.35, 1.95, 4.2, 5.8] },
  { n: 'the sand heap', d: [5.2, 3.2, 1.3] }, { n: 'the small heap', d: [5.9, 3.7, 0.8] },
  { n: 'the spare flasks', r: [5.6, 6.8, -2.7, 2.1] },
  { n: 'the barrels', r: [5.9, 6.8, 5.0, 6.6] },
  { n: 'the spare ladles behind', r: [-3.35, 3.35, -2.35, -1.65] },
  { n: 'the marble dais', d: [-1.5, 5.0, 3.4] },
];
for (let i = 0; i < 1200; i++) {
  const t = (i / 1200) * TP, p = [0, 1, 2].map((k) => state(k, t));
  p.forEach((q, k) => {
    for (const O of KEEP) {
      const d = O.r ? Math.hypot(Math.max(O.r[0] - q.x, 0, q.x - O.r[1]), Math.max(O.r[2] - q.z, 0, q.z - O.r[3])) : Math.hypot(q.x - O.d[0], q.z - O.d[1]) - O.d[2];
      // the spark trails up to 0.52 m behind, small and above the floor
      const sx = q.x - q.dir[0] * 4.5 * U, sz = q.z - q.dir[1] * 4.5 * U;
      const ds = O.r ? Math.hypot(Math.max(O.r[0] - sx, 0, sx - O.r[1]), Math.max(O.r[2] - sz, 0, sz - O.r[3])) : Math.hypot(sx - O.d[0], sz - O.d[1]) - O.d[2];
      if (d < RAD || (O.n !== 'the marble dais' && ds < 0.07)) throw new Error(`jit critters: dart ${k} meets ${O.n} (t ${t.toFixed(2)} s, at ${q.x.toFixed(2)}, ${q.z.toFixed(2)})`);
    }
    const sx = 150 + 105 * (q.x - CAM[0]) / (q.z - CAM[1]), sy = 84 + 105 * 1.7 / (q.z - CAM[1]);
    if (sx < 14 || sx > 286 || sy > 162) throw new Error(`jit critters: dart ${k} leaves the frame (t ${t.toFixed(2)} s, screen ${sx.toFixed(0)}, ${sy.toFixed(0)})`);
    for (let j = k + 1; j < 3; j++) if (Math.hypot(q.x - p[j].x, q.z - p[j].z) < 1.15) throw new Error(`jit critters: darts ${k} and ${j} meet at t ${t.toFixed(2)} s`);
  });
}

// ---- the ember -----------------------------------------------------------------------------------------------------------
// the sprite's outline (pixels): 6 wide and 5 tall, then a top row 4 wide, stepped in front to back too
function slab(w, y0, y1, d, m) {
  const r = 0.035, s = new THREE.Shape([[-w / 2, y0], [w / 2, y0], [w / 2, y1], [-w / 2, y1]].map((p) => new THREE.Vector2(...p)));
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelOffset: -r, bevelSegments: 2 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return sh(new THREE.Mesh(g, m));
}
P3.def('crit-jit', { layer: L, name: 'Cinder Dart', game: 'Cinder Dart', mount: 'roam', count: 3,
  how: 'A square ember of hot code, orange-red with a stepped top and a bright yellow notch in its face and two dark eyes under it, a single gold spark trailing behind it; it skids across the foundry sand in bursts that stop dead, and now and then sits and cools for a moment.',
  build: ({ M, k }) => {
    const mk = (colour, emissive, o = {}) => { const m = M('critter', { colour, emissive, fill: 0, ...o }); m.userData.critter = true; return m; };
    const body = mk('#ff6633', '#993300'), bodyCool = mk('#cc3300', '#330000');
    const core = mk('#ffffcc', '#ffff66'), coreLow = mk('#ffff66', '#ffcc33'), coreCool = mk('#ffcc33', '#993300'), crack = mk('#ffcc33', '#ff9933');
    const spark = mk('#ffcc33', '#ffcc33');
    const G = new THREE.Group();                   // origin on the floor under the ember's centre; unturned (the spark is placed in it)
    const F = new THREE.Group(); G.add(F);          // the ember, turned to its face's yaw
    const B = new THREE.Group(); F.add(B);          // squash and lean
    const skin = [slab(6 * U, 0, 5 * U, DEPTH, body), slab(4 * U, 5 * U - 0.05, 6 * U, DEPTH - 1.3 * U, body)]; B.add(...skin);
    const cores = [];
    const plate = (x0, x1, y0, y1, z0, z1, m, list) => { const me = box(x0, x1, y0, y1, z0, z1, m); me.userData.noShadow = true; B.add(me); list?.push(me); return me; };
    const hd = DEPTH / 2;
    plate(-U, U, 3 * U, 5 * U, -hd - 0.014, -hd + 0.02, core, cores);             // the notch: 2 x 2, high on the face
    plate(-U, U, 3 * U, 5 * U, hd - 0.02, hd + 0.014, core, cores);                // and through to its back
    plate(-U, U, 6 * U - 0.02, 6 * U + 0.012, -0.8 * U, 0.8 * U, core, cores);   // and on the crown
    // embers glowing in cracks low on its flanks
    for (const s of [-1, 1]) plate(s > 0 ? 3 * U - 0.02 : -3 * U - 0.008, s > 0 ? 3 * U + 0.008 : -3 * U + 0.02, U, 1.5 * U, -0.09, 0.09, crack);
    // two dark eyes under the notch (owner, 2026-12-22: "give it some eyes")
    const ink = mk('#330000', '#000000'), eyes = [-1, 1].map((sx) => { const e = box(-0.42 * U, 0.42 * U, -0.62 * U, 0.62 * U, -hd - 0.016, -hd + 0.02, ink); e.position.set(sx * 1.45 * U, 2.0 * U, 0); e.userData.noShadow = true; B.add(e); return e; });
    const P = new THREE.Mesh(new THREE.BoxGeometry(U, U, U), spark); P.userData.noShadow = true; P.userData.detached = true; G.add(P); // detached in the game's sprite too
    const tick = (t) => {
      const s = state(k, t);
      F.rotation.y = s.yaw / DEG;
      let sy = 1, lean = 0;
      if (s.mode === 'dash') sy = 1 - 0.14 * s.s;
      else sy = 1 - 0.1 * Math.exp(-s.tau * 8) * Math.cos(s.tau * 22) + (s.mode === 'perch' ? 0 : 0.012 * Math.sin(t * 9 + k));
      const cool = s.mode === 'perch' && s.tau > 0.35 && s.tau < s.D - 0.25;
      if (cool) sy = 0.94 + 0.02 * Math.sin(t * 4 + k);
      B.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
      // lean back from the way it goes (the top drags behind the skid)
      const local = V(s.dir[0], 0, s.dir[1]).applyAxisAngle(new THREE.Vector3(0, 1, 0), -F.rotation.y);
      lean = 0.13 * s.s;
      B.rotation.set(-lean * local.z, 0, lean * local.x);
      B.position.y = lean * 3 * U;                  // the tipped block stays on its lower edge
      for (const me of skin) me.material = cool ? bodyCool : body;
      const fl = !cool && Math.floor(t * 9 + k * 2) % 5 === 0;
      for (const c of cores) c.material = cool ? coreCool : fl ? coreLow : core;
      const wink = ((t + k * 1.7) % 2.9 + 2.9) % 2.9 < 0.13;
      for (const e of eyes) e.scale.y = cool ? 0.35 : wink ? 0.15 : s.mode === 'dash' ? 0.75 : 1; // half shut as it cools
      const d = 4.5 * U + 0.05 * s.s;
      P.position.copy(V(-s.dir[0] * d, 2.5 * U + 0.035 * Math.sin(t * 11 + k * 2), -s.dir[1] * d));
      P.rotation.y = t * 3 + k;
    };
    tick(0);
    return { obj: G, tick };
  } });

const LABELS = ['skids about the near sand, left of the flask row', 'skids about the near sand on the right', 'darts up the hall past the pour, on the right'];
P3.seat(VID, [0, 1, 2].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABELS[k], only: ['crit-jit'],
  path: (t) => { const s = state(k, t); return { at: [s.x, 0, s.z], yaw: 0 }; } })));
}

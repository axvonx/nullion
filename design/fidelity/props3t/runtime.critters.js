// Runtime's critters in 3D (runtime/z4-3t, the gallery shot down the picking belt): the game's helper blobs
// (src/layers/runtime.ts critters; Field Manual "Heap Hopper", writing/manual/runtime/crit-helper.md: "never flies, strictly
// hops from one allocated object top to the next"). The sprite is a 6 x 6 gumdrop: flat bottom, rounded top, a white
// highlight on the crown, two ink eyes shifted toward where it is going; squished one pixel when perched or just
// landing/taking off. Body colours by variant: the game gives critter i the variant i % 5, so with count 3 the three
// out are cyan, green and yellow (orange and purple are in the sprite's list but never come out on this layer).
// Motion as the game's Hop + Perch (src/render/critters.ts, runtime's hop tuning): a hop is a sine arc of 0.65-0.9 s,
// then a perch of 0.45-1.2 s, then the next hop. Hops are tall (the game's arc is 16 px on a 6 px blob); here 0.8-1.0 m
// on a 0.7 m blob. The game's blobs perch on prop tops; the day's props change, so these perch on the boards.
// Size: 0.7 m tall and wide, "logically larger" than a real gel blob so the near one reads at about 17 px in the
// 300 x 170 frame and the far ones about 7 px, the game's own sprite size.
// Routes: one on the walkway between the hole and the near camera, one on the gallery past the hole under the bright
// doorway, one on the boards of the back side past the belt. Each is a closed loop of perch spots, so it repeats
// cleanly. checkRoutes() throws at load if a route reaches the hole, the hoods, a column, the rail or a seat's prop.
{
const K = T3, { THREE, V } = K;
const GY = 4.3, BH = 0.7, BR = 0.36;               // gallery floor; the blob's height and its footprint radius
const CAM = [6, 8.7];                              // shot 1's eye in plan (x, z): perching blobs turn their face to it
const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const DEG = 180 / Math.PI;
// plan direction (dx, dz) -> yaw (degrees; 0 faces -z, + turns the front to the right, toward +x)
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * DEG;
const lerpAng = (a, b, u) => { let d = ((b - a) % 360 + 540) % 360 - 180; return a + d * u; };
// the perch spots of each individual's loop, in plan (x, z), all on the gallery floor (y = GY); `look` marks the long
// perch where it stops to inspect (a turn to the eye and back)
const LOOPS = [
  { spots: [[1.35, 8.65], [2.2, 8.5], [2.75, 8.65], [1.85, 9.05], [1.35, 9.15]], look: 2, arc: 0.95 },          // the walkway, near
  { spots: [[-4.9, 8.6], [-5.65, 8.55], [-5.85, 9.15], [-5.05, 9.25]], look: 1, arc: 0.85 },                   // past the hole
  { spots: [[-4.15, 1.45], [-4.8, 0.75], [-5.5, 1.4], [-4.95, 2.2], [-4.2, 2.3]], look: 3, arc: 0.85 },       // the back boards
];
// each loop's legs: perch at spot i for `perch` s, then hop to spot i + 1 for `hop` s (the game's timings, seeded)
const SCHED = LOOPS.map((L, k) => {
  let T = 0;
  const legs = L.spots.map((s, i) => {
    const perch = i === L.look ? 1.9 + hash(k, i * 7 + 3) * 0.5 : 0.45 + hash(k, i * 7 + 1) * 0.75;
    const hop = 0.65 + hash(k, i * 7 + 2) * 0.25, leg = { i, t0: T, perch, hop, look: i === L.look };
    T += perch + hop; return leg;
  });
  return { L, legs, T };
});
/** Where individual k is at time t: plan position, height above the floor, yaw, and its phase. */
function state(k, t) {
  const S = SCHED[k]; if (!S) throw new Error(`runtime critters: no route for blob ${k}`);
  const u = ((t % S.T) + S.T) % S.T, n = S.L.spots.length;
  const g = S.legs.find((l, j) => u < (S.legs[j + 1]?.t0 ?? S.T)), a = S.L.spots[g.i], b = S.L.spots[(g.i + 1) % n];
  const p0 = S.L.spots[(g.i + n - 1) % n];
  const face = (from, to, at) => { // face the eye, turned toward the way it goes (the sprite: face out, eyes toward dir)
    const c = [CAM[0] - at[0], CAM[1] - at[1]], cl = Math.hypot(...c), d = [to[0] - from[0], to[1] - from[1]], dl = Math.hypot(...d);
    return yawOf(c[0] / cl + 0.9 * d[0] / dl, c[1] / cl + 0.9 * d[1] / dl);
  };
  const yIn = face(p0, a, a), yOut = face(a, b, a), yCam = yawOf(CAM[0] - a[0], CAM[1] - a[1]);
  const w = u - g.t0;
  if (w < g.perch) { // perched on a, turning from the way it came to the way it will go (a long perch looks at the eye first)
    const f = w / g.perch;
    const yaw = g.look ? (f < 0.5 ? lerpAng(yIn, yCam, sstep(0.05, 0.3, f)) : lerpAng(yCam, yOut, sstep(0.7, 0.92, f))) : lerpAng(yIn, yOut, sstep(0.2, 0.8, f));
    return { x: a[0], z: a[1], y: 0, yaw, perch: w, perchLeft: g.perch - w, hop: -1 };
  }
  const p = (w - g.perch) / g.hop; // the hop: straight in plan, a sine arc up (the game's arc)
  return { x: a[0] + (b[0] - a[0]) * p, z: a[1] + (b[1] - a[1]) * p, y: Math.sin(p * Math.PI) * S.L.arc, yaw: yOut, perch: -1, perchLeft: -1, hop: p };
}
// what the routes must clear, in plan (rects x0 x1 z0 z1 up to a height above the floor, or discs x z r), and the
// gallery's bounds; a route that comes within the blob's radius (+ 8 cm) of one throws here, at load
const KEEP = [
  { n: 'the hole', r: [-4.32, 0.72, 7.78, 9.72], top: 9 },
  { n: 'the belt and its rails', r: [-7, 7, 6.34, 7.66], top: 9 },
  // the pickers' hoods: iron screens 0.8 m wide rising from the belt's near rail (y 5.72, z 7.66) to y 6.5 at z 8.25, at
  // x 4.6, 2.7 and -4.9 (each from x to x - 0.5): their underside over the blob's nearest edge is its ceiling
  ...[4.6, 2.7, -4.9].map((x) => ({ n: `the hood at x ${x}`, r: [x - 0.9, x + 0.4, 7.66, 8.25], top: 9, lowAt: (z) => 5.72 + (Math.max(7.66, Math.min(8.25, z - BR)) - 7.66) / 0.59 * 0.78 - 0.05 - GY })),
  { n: 'the front rail', r: [-7, 7, 9.9, 10.2], top: 9 },
  ...[-6.7, -3.2, 0.3, 3.8].map((x) => ({ n: `the column at x ${x}`, r: [x - 0.35, x + 0.35, 9.6, 10.2], top: 9 })),
  { n: 'the walk seat prop', d: [2.9, 9.82, 0.6], top: 1.7 },
  { n: 'the back floor seat prop', d: [-2.5, 0.2, 1.0], top: 1.7 },
  { n: 'the diverter seat prop', d: [-0.6, 5.95, 0.36], top: 3.4 },
  { n: 'the end wall seat prop', r: [-6.6, -6.0, 2.7, 4.1], top: 2 },
  { n: 'the end wall', r: [-9, -6.6, -3, 11], top: 9 }, { n: 'the back wall', r: [-9, 9, -3, -2], top: 9 },
];
const BLOB_TOP = BH * 1.1; // stretched mid-hop
function checkRoutes() {
  for (let k = 0; k < SCHED.length; k++) for (let i = 0; i < 600; i++) {
    const t = (i / 600) * SCHED[k].T, s = state(k, t), y0 = s.y, y1 = s.y + BLOB_TOP;
    if (s.x > 3.05) throw new Error(`runtime critters: blob ${k} comes too close to the eye (x ${s.x.toFixed(2)}, t ${t.toFixed(2)})`);
    for (const O of KEEP) {
      const lo = O.lowAt ? O.lowAt(s.z) : 0;
      if (y1 + 0.08 < lo || y0 > O.top) continue;
      const dist = O.r ? Math.hypot(Math.max(O.r[0] - s.x, 0, s.x - O.r[1]), Math.max(O.r[2] - s.z, 0, s.z - O.r[3])) : Math.hypot(s.x - O.d[0], s.z - O.d[1]) - O.d[2];
      if (dist < BR + 0.08) throw new Error(`runtime critters: blob ${k} meets ${O.n} (t ${t.toFixed(2)} s, at ${s.x.toFixed(2)}, ${s.z.toFixed(2)})`);
    }
    for (let j = k + 1; j < SCHED.length; j++) { const o = state(j, t); if (Math.hypot(s.x - o.x, s.z - o.z) < 2 * BR + 0.1) throw new Error(`runtime critters: blobs ${k} and ${j} meet at t ${t.toFixed(2)}`); }
  }
}
checkRoutes();

// the sprite's five, by variant, each on the scene ramp nearest its hue (the ramp sets the hue on screen; the colour only
// where on the ramp it sits). The scene has no bright green ramp: green is the valley slope's sage, set lower on its ramp
// so the hole's light does not wash it to grey. [ramp, colour, glow]
const BODIES = [['neon', '#5fd3e0', 0.34], ['slope', '#4e9a6c', 0.16], ['brass', '#f5d76e', 0.3], ['ore', '#ff9f43', 0.3], ['cloth', '#c58bff', 0.3]];
// the gumdrop's profile (radius, height): a flat foot with a soft bottom edge, near-straight sides, a domed crown
const PROFILE = [[0, 0], [0.29, 0], [0.335, 0.02], [0.355, 0.07], [0.36, 0.16], [0.355, 0.3], [0.335, 0.43], [0.295, 0.54], [0.23, 0.625], [0.14, 0.68], [0, 0.7]];
const radiusAt = (y) => { for (let i = 1; i < PROFILE.length; i++) if (y <= PROFILE[i][1]) { const [r0, y0] = PROFILE[i - 1], [r1, y1] = PROFILE[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } throw new Error(`runtime critters: ${y} is above the blob`); };
P3.def('crit-helper', {
  layer: 'runtime', name: 'Gel blob hopping the gallery boards', game: 'Heap Hopper', mount: 'roam', count: 3,
  how: 'The helper blob as a glossy gumdrop of gel: flat foot, domed crown, a white shine on top, two ink eyes; it squashes on every landing and perch, stretches in the air, and turns its face to you when it stops to look.',
  build({ THREE, M, k }) {
    const [ramp, colour, glow] = BODIES[k % BODIES.length];
    const gel = M(ramp, { colour, phong: true, shininess: 70, specular: 0x8899aa, emissive: '#' + new THREE.Color(colour).multiplyScalar(glow).getHexString() });
    const ink = M('tar', { colour: '#141018', fill: 0, phong: true, shininess: 90, specular: 0x666666 });
    const shine = M('enamel', { colour: '#ffffff', emissive: '#c8ccd8' });
    const obj = new THREE.Group(), body = new THREE.Group(); obj.add(body);
    const pts = PROFILE.map(([r, y]) => new THREE.Vector2(r, y));
    body.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 28), gel));
    // the shine: a flat lozenge sunk into the crown, a little toward the front-left (the sprite's 2 x 1 white on its top row)
    const sh = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), shine); sh.scale.set(0.1, 0.02, 0.065);
    { const p = V(-0.06, 0, -0.07), r = Math.hypot(p.x, p.z), a = 0.3; // sunk into the crown, its flat laid along the dome's slope there
      sh.position.set(p.x, 0.678, p.z); sh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3((p.x / r) * Math.sin(a), Math.cos(a), (p.z / r) * Math.sin(a))); }
    body.add(sh);
    // the eyes: two ink ovals on the front (scene -z), the sprite's row 2 of 6, sunk half into the surface
    const eyes = [];
    const ey = 0.42, er = radiusAt(ey);
    for (const sx of [-0.105, 0.105]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), ink); e.scale.set(0.05, 0.08, 0.035);
      const ez = Math.sqrt(er * er - sx * sx) - 0.012;
      e.position.copy(V(sx, ey, -ez)); e.rotation.y = Math.atan2(sx, ez); body.add(e); eyes.push(e);
    }
    const tick = (t) => {
      const s = state(k, t);
      let sy; // the body's height scale: 5/6 on the ground (the sprite's one-pixel squish), stretched in the air
      if (s.hop >= 0) sy = 0.83 + 0.27 * sstep(0.04, 0.25, s.hop) * (1 - sstep(0.72, 0.94, s.hop));
      else sy = 0.83 - 0.11 * Math.exp(-s.perch * 9) * Math.cos(s.perch * 30) - 0.1 * (1 - sstep(0, 0.16, s.perchLeft)) + 0.015 * Math.sin(t * 5 + k);
      const sxz = 1 / Math.sqrt(sy);
      body.scale.set(sxz, sy, sxz);
      const bl = (t + k * 1.3) % 3.7 < 0.12 ? 0.15 : 1; // a blink now and then
      for (const e of eyes) e.scale.y = 0.08 * bl;
    };
    tick(0);
    return { obj, tick };
  },
});
const routes = P3.seats['runtime/z4-3t'];
if (!routes) throw new Error('runtime critters: props3t/runtime.js has not seated runtime/z4-3t');
const LABELS = ['hops about the walkway between the hole and the eye', 'hops on the gallery past the hole, under the lit doorway', 'hops on the back boards past the belt'];
LOOPS.forEach((_, k) => routes.push({ id: 'blob-' + k, mount: 'roam', label: LABELS[k], only: ['crit-helper'], path: (t) => { const s = state(k, t); return { at: [s.x, GY + s.y, s.z], yaw: s.yaw }; } }));
}

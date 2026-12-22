// Libraries' critters in 3D (libraries/y, the long room; drawn through props3t-bridge.js, since the room is engine.js's,
// not three.js): the game's bookworm blobs (src/layers/libraries.ts critters; Field Manual "Bookworm Blob",
// writing/manual/libraries/crit-bookworm.md: "A quiet scholar that hops softly between bookshelves and pauses to read
// footnotes"). The sprite, kept: a squarish blob, two dark eyes, a hardcover book lying flat on its head, wider than the
// blob by a pixel each side (coloured cover over and under a cream page block, the upper page row a shade darker); body
// and cover colours by variant (count 3 shows the first three: tan under red, blue under blue, pink under green); the
// book drops onto the head a pixel when it perches. The motion, kept: Hop + Perch, the layer's own softer timing (a sine
// arc of 0.85-1.15 s, a pause of 0.6-1.2 s); at one spot of each loop it stays longer and looks down to read.
// Size: 0.83 m wide and tall with its book (the hall's metres are P3B.S per engine unit): about 24 px near, 8 far.
// Routes: three loops of spots on the floor boards and runner, one near on the right of the runner, one near on its
// left, one far down the hall, left of the sunlit patch. checkRoutes() throws at load if one reaches a wall, the ladder's travel, the trolley,
// another blob, leaves the frame of the accepted shot, or lets the beam's veil repaint it (more than 0.7 units of sunlit
// air in front of it: the veil then lifts its pixels to the beam's own ramp).
{
const VID = 'libraries/y', K = T3, { THREE, V, box } = K, S = P3B.S;
const SC = SCENES[VID];
if (!SC) throw new Error(`libraries critters: ${VID} is not built`);
const L = SC.lib, G = L.geom(SC.thumbs[0]); // the accepted shot
// the blobs' ramps join the room's, after its own (their ids unchanged), at the room's full light in the in-game pass
for (const [n, r] of Object.entries(SC.critterRamps)) {
  if (SC.ramps[n]) throw new Error(`libraries critters: the room already has a ramp ${n}`);
  SC.ramps[n] = r; SC.s2[n] = 1;
}
const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const sstep = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const lerpAng = (a, b, u) => a + (((b - a) % 360 + 540) % 360 - 180) * u;

// sizes (m)
const BW = 0.62, BH = 0.52, BD = 0.52, ROUND = 0.11;     // body
const KW = 0.82, KD = 0.66, COVER = 0.075, PAGE = 0.14;  // book on the head
const ARC = 0.7;                                          // the hop's height
const TOP = BH * 1.1 + 2 * COVER + PAGE;                  // its height, stretched mid-hop

// ---- routes: loops of perch spots on the floor, in engine units (X right, Z down the hall) ------------------------------
const LOOPS = [
  { spots: [[0.14, 1.08], [0.36, 0.98], [0.52, 1.09], [0.3, 1.11]], read: 2 },     // near, right of the lane
  { spots: [[-0.66, 1.34], [-0.55, 1.58], [-0.36, 1.36], [-0.5, 1.16]], read: 1 }, // nearer on the left of the runner
  { spots: [[-0.62, 2.9], [-0.34, 2.55], [-0.08, 2.85], [-0.36, 3.2]], read: 3 },  // far, left of the sun's patch
];
// yaw (degrees; 0 faces the eye, + turns the front to the right): toward the eye, turned toward the way it goes
const yawOf = (dx, dz) => Math.atan2(dx, -dz) * 180 / Math.PI;
const face = (at, from, to) => {
  const c = [-at[0], -at[1]], cl = Math.hypot(...c), d = [to[0] - from[0], to[1] - from[1]], dl = Math.hypot(...d);
  return yawOf(c[0] / cl + 0.9 * d[0] / dl, c[1] / cl + 0.9 * d[1] / dl);
};
const SCHED = LOOPS.map((R, k) => {
  let T = 0;
  const legs = R.spots.map((s, i) => {
    const perch = i === R.read ? 2.2 + hash(k, i * 7 + 3) * 0.5 : 0.6 + hash(k, i * 7 + 1) * 0.6;
    const hop = 0.85 + hash(k, i * 7 + 2) * 0.3, leg = { i, t0: T, perch, hop, read: i === R.read };
    T += perch + hop; return leg;
  });
  return { R, legs, T };
});
/** Blob k at time t: plan position (units), height off the floor (m), yaw, and its phase. */
function state(k, t) {
  const Q = SCHED[k]; if (!Q) throw new Error(`libraries critters: no route for blob ${k}`);
  const u = (((t + k * 1.9) % Q.T) + Q.T) % Q.T, n = Q.R.spots.length;
  const g = Q.legs.find((l, j) => u < (Q.legs[j + 1]?.t0 ?? Q.T));
  const a = Q.R.spots[g.i], b = Q.R.spots[(g.i + 1) % n], p0 = Q.R.spots[(g.i + n - 1) % n], w = u - g.t0;
  if (w < g.perch) {
    const yaw = lerpAng(face(a, p0, a), face(a, a, b), sstep(0.3, 0.85, w / g.perch));
    return { X: a[0], Z: a[1], y: 0, yaw, hop: -1, perch: w, left: g.perch - w, reading: g.read ? sstep(0.3, 0.6, w) * sstep(0.2, 0.5, g.perch - w) : 0 };
  }
  const p = (w - g.perch) / g.hop;
  return { X: a[0] + (b[0] - a[0]) * p, Z: a[1] + (b[1] - a[1]) * p, y: Math.sin(p * Math.PI) * ARC, yaw: face(a, a, b), hop: p, perch: -1, left: -1, reading: 0 };
}
/** Sunlit air (units) along the eye's ray before a point: what the beam's veil measures (scenes/libraries/a2.js). */
function sunlit(B, X, Y, Z) {
  let len = 0;
  for (let i = 0; i < 60; i++) { const f = (i + 0.5) / 60; if (L.sunAt(G, B, X * f, Y * f, Z * f, false)) len += Math.hypot(X, Y, Z) / 60; }
  return len;
}
function checkRoutes() {
  const beam = L.beamOf(G), RX = 0.1, RZ = 0.08; // the book's half footprint, units (a little generous in X for its turn)
  for (let k = 0; k < SCHED.length; k++) for (let i = 0; i < 600; i++) {
    const t = (i / 600) * SCHED[k].T, s = state(k, t), at = `blob ${k} at t ${t.toFixed(2)} (X ${s.X.toFixed(2)}, Z ${s.Z.toFixed(2)})`;
    if (Math.abs(s.X) + RX > G.A - G.pd) throw new Error(`libraries critters: ${at} reaches the piers`);
    if (s.X + RX > 0.46 && s.Z + RZ > 1.2 && s.Z - RZ < 2.72) throw new Error(`libraries critters: ${at} is in the ladder's travel`);
    if (s.Z + RZ > G.zE - 0.75) throw new Error(`libraries critters: ${at} reaches the trolley`);
    const sx = G.vx + (G.f * s.X) / s.Z, feet = G.vy + (G.f * (G.hf - s.y / S)) / s.Z, head = feet - (G.f * TOP) / S / s.Z, half = (G.f * KW) / 2 / S / s.Z;
    if (s.Z < 0.9 || sx - half < 2 || sx + half > W - 2 || head < 2 || feet > H - 3) throw new Error(`libraries critters: ${at} leaves the frame (x ${sx.toFixed(0)}, y ${head.toFixed(0)}-${feet.toFixed(0)})`);
    const air = sunlit(beam, s.X, G.hf - (s.y + TOP / 2) / S, s.Z);
    if (air > 0.7) throw new Error(`libraries critters: ${at} stands behind ${air.toFixed(2)} of sunlit air: the veil would repaint it`);
    for (let j = k + 1; j < SCHED.length; j++) for (let q = 0; q < 40; q++) { // the loops' lengths differ: every phase pair
      const o = state(j, (q / 40) * SCHED[j].T);
      if (Math.abs(s.X - o.X) < 2 * RX && Math.abs(s.Z - o.Z) < 2 * RZ) throw new Error(`libraries critters: ${at} meets blob ${j}`);
    }
  }
}
checkRoutes();

// ---- the blob ----------------------------------------------------------------------------------------------------------
// [body ramp, cover ramp, body colour, cover colour] by variant: in the room the sprite's colours are the rgb4 ramps of
// scenes/libraries/y.js; the two hex colours are the sprite's own, which the inspector (full colour) shows
const VARIANTS = [['tan', 'red', '#e6c785', '#c0392b'], ['blue', 'sea', '#7ec8e3', '#2e6fb7'], ['pink', 'green', '#d990a8', '#2f8f5b'],
  ['mint', 'plum', '#8fd694', '#8e44ad'], ['lilac', 'amber', '#c5a3ff', '#d68910']];
function rounded(w, h, d, r, m) { // a soft box standing on y = 0
  const s = new THREE.Shape(), x = w / 2 - r;
  s.moveTo(-x, r); s.lineTo(x, r); s.lineTo(x, h - r); s.lineTo(-x, h - r); s.lineTo(-x, r);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return new THREE.Mesh(g, m);
}
P3.def('crit-bookworm', {
  layer: 'libraries', name: 'Bookworm blob with a hardback on its head', game: 'Bookworm Blob', mount: 'roam', count: 3,
  how: 'A soft square blob with two dark eyes and a hardback lying flat on its head, cream pages between coloured covers; it hops quietly about the boards and runner, settles with the book slumped low, and at one spot looks down to read.',
  build({ M, k }) {
    const [bn, cn, bc, cc] = VARIANTS[k % VARIANTS.length];
    const mat = (name, colour) => M(name, { colour });
    // every mesh carries the engine's tone (props3t-bridge.js): where on its ramp it sits before the room's light
    const toned = (m, tone) => { m.userData.tone = tone; return m; };
    const body = mat('critter-' + bn, bc), cover = mat('critter-' + cn, cc), pages = mat('critter-page', '#fff5d6'), ink = mat('critter-ink', '#000000');
    const obj = new THREE.Group(), blob = new THREE.Group(), head = new THREE.Group(), book = new THREE.Group();
    obj.add(blob, head); head.add(book);
    blob.add(toned(rounded(BW, BH, BD, ROUND, body), 0.4));
    // eyes: two ink ovals standing proud of the flat front
    const eyes = [-0.115, 0.115].map((x) => {
      const e = toned(new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), ink), 0);
      e.scale.set(0.058, 0.078, 0.035); e.position.copy(V(x, 0.3, -BD / 2)); blob.add(e); return e;
    });
    // the book: origin at the underside of its lower cover, spine on the left
    const kx = KW / 2, kz = KD / 2, pageTop = COVER + PAGE, mid = COVER + PAGE * 0.5;
    book.add(toned(box(-kx, kx, 0, COVER, -kz, kz, cover), 0.4));
    book.add(toned(box(-kx, kx, pageTop, pageTop + COVER, -kz, kz, cover), 0.3));   // the upper face catches the light: a lower tone keeps it its colour
    book.add(toned(box(-kx, -kx + 0.08, COVER - 0.005, pageTop + 0.005, -kz, kz, cover), 0.34)); // spine
    book.add(toned(box(-kx + 0.075, kx - 0.04, COVER - 0.005, mid, -kz + 0.035, kz - 0.035, pages), 0.5));
    book.add(toned(box(-kx + 0.075, kx - 0.04, mid, pageTop + 0.005, -kz + 0.035, kz - 0.035, pages), 0.3));
    const tick = (t) => {
      const s = state(k, t);
      let sy; // the body's height: stretched in the air, squashed on landing, sagging a little at rest
      if (s.hop >= 0) sy = 0.9 + 0.2 * sstep(0.05, 0.28, s.hop) * (1 - sstep(0.7, 0.95, s.hop));
      else sy = 0.94 - 0.1 * Math.exp(-s.perch * 8) * Math.cos(s.perch * 24) - 0.04 * (1 - sstep(0, 0.18, s.left)) + 0.012 * Math.sin(t * 2.2 + k);
      const sxz = 1 / Math.sqrt(sy);
      blob.scale.set(sxz, sy, sxz);
      // the book rides the crown, always sunk into it: perched it slumps a pixel lower (the sprite's dy)
      const down = s.hop >= 0 ? 0 : sstep(0, 0.14, s.perch) * sstep(0, 0.14, s.left);
      head.position.y = BH * sy - 0.025 - 0.05 * down;
      head.rotation.set(s.hop >= 0 ? 0.07 * Math.sin(s.hop * 2 * Math.PI) : 0, 0, 0.04 * Math.sin(t * 1.3 + k * 2) * down);
      book.position.y = 0;
      const blink = (t + k * 1.3) % 4.1 < 0.12 ? 0.2 : 1;
      for (const e of eyes) { e.scale.y = 0.078 * blink * (1 - 0.45 * s.reading); e.position.y = 0.3 - 0.09 * s.reading; }
    };
    tick(0);
    return { obj, tick };
  },
});
P3.seat(VID, LOOPS.map((_, k) => ({
  id: 'worm-' + k, mount: 'roam', only: ['crit-bookworm'],
  label: ['hops about the boards near you, right of the runner', 'hops about the boards left of the runner', 'hops far down the hall, at the edge of the sun’s patch'][k],
  path: (t) => { const s = state(k, t); return { at: [s.X * S, -G.hf * S + s.y, s.Z * S], yaw: s.yaw }; },
})));
}

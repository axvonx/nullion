// Landauer's critters in 3D: the game's Maxwell demons (src/layers/landauer.ts critters: "Lone stray bit in the void";
// Field Manual crit-landauer, writing/manual/landauer/crit-landauer.md: "a minimal floating white glyph that appears either
// as a 2x3 solid bar (1) or a 3x3 hollow ring (0) drifting in empty space"). The sprite, kept: a small grey square tile,
// a white digit on its face that flips twice a second between a solid bar (1) and a hollow ring with a dark heart (0).
// Nothing else is added: no eyes, no limbs. The abyss palette has no grey, so the tile is its blue-to-cyan steps and the
// digit its ice white. Motion, as the game's Float: slow, rigid, metronomic sweeps, never landing, turning a little on a
// beat. Two are out, as the game's count: one in the black water left of the disk, one to the right of it, well nearer
// the eye than the hole (so they never meet the disk, the chain or the falling bit), sweeping opposite ways.
{
const K = T3, { THREE, V, box } = K;
const L = 'landauer', VID = 'landauer/z4-3t';
const SC = SCENES[VID], LIB = SCENES['landauer/x3d']?.lib;
if (!SC || !LIB) throw new Error('landauer critters: needs landauer/z4-3t and landauer/x3d');
const G0 = LIB.frameOf(SC.thumbs[SC.pick]);        // the picked shot's screen: centre (cx, cy), focal length f
const TP = 16, S = 0.56;                            // one loop; the tile's side (scene units, about 15 px at its depth)
// each route: screen centre (sx, sy), sweep half-width and half-height (px), depth (scene z, its distance from the eye),
// and its place in the beat
const ROUTES = [
  { sx: 34, sy: 82, ax: 9, ay: 34, z: 20, ph: 0 },
  { sx: 269, sy: 80, ax: 10, ay: 30, z: 21, ph: 0.5 },
];
// a triangle wave with softened turns: -1..1, period 1
const tri = (u) => (2 / Math.PI) * Math.asin(0.985 * Math.sin(2 * Math.PI * u));
function state(k, t) {
  const R = ROUTES[k], u = t / TP + R.ph;
  const sx = R.sx + R.ax * tri(u * 2 + 0.25), sy = R.sy + R.ay * tri(u);
  const k2 = R.z / G0.f;
  return { at: [(sx - G0.cx) * k2, (G0.cy - sy) * k2, R.z], yaw: (k ? -1 : 1) * 14 + 16 * tri(u * 4), screen: [sx, sy] };
}
// clearance, at load: in frame all loop, clear of the title stone (rows from 140), of the falling bit (above y 56 and
// between x 188 and 244) and of each other
for (let i = 0; i < 640; i++) {
  const t = (i / 640) * TP, p = [0, 1].map((k) => state(k, t));
  p.forEach((s, k) => {
    const [sx, sy] = s.screen, half = (0.75 * S * G0.f) / ROUTES[k].z;
    if (sx - half < 4 || sx + half > 296 || sy - half < 4 || sy + half > 140) throw new Error(`landauer critters: demon ${k} leaves the clear part of the frame at t ${t.toFixed(2)} s (${sx.toFixed(0)}, ${sy.toFixed(0)})`);
    if (sx + half > 188 && sx - half < 244 && sy - half < 56) throw new Error(`landauer critters: demon ${k} covers the falling bit at t ${t.toFixed(2)} s`);
  });
  if (Math.hypot(...p[0].at.map((v, j) => v - p[1].at[j])) < 2 * S) throw new Error(`landauer critters: the demons meet at t ${t.toFixed(2)} s`);
}

function tile(w, h, d, r, m) {
  const s = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = -h / 2 + r, y1 = h / 2 - r;
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.lineTo(x0, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -(d - 2 * r) / 2);
  return new THREE.Mesh(g, m);
}
P3.def('crit-demon', { layer: L, name: 'Maxwell demon', game: 'Maxwell Demon', mount: 'roam', count: 2,
  how: 'A small floating tile of cold blue with a white digit raised on both faces, flipping twice a second between a solid 1 and a hollow 0; it sweeps the black water in slow, even, mechanical strokes and never lands.',
  build: ({ M, k }) => {
    const face = M('critter', { colour: '#4ca8d6', fill: 0.45 }), edge = M('critter', { colour: '#2d5a94', fill: 0.55 });
    const white = M('critter', { colour: '#e6f8ff', emissive: '#e6f8ff' }), ink = M('critter', { colour: '#03040a', fill: 0 });
    const g = new THREE.Group(), D = 0.22;
    g.add(tile(S, S, D, 0.05, face));
    // a band round its thickness, proud of the sides, so the tile reads as a solid from the side
    g.add(box(-S / 2 - 0.012, S / 2 + 0.012, -S / 2 - 0.012, S / 2 + 0.012, -0.035, 0.035, edge));
    // the digit, on the front face and again on the back (px: a sixth of the tile, the sprite's 6 px square)
    const px = S / 6, one = new THREE.Group(), zero = new THREE.Group(); g.add(one, zero);
    for (const sz of [-1, 1]) {
      const z0 = sz * (D / 2 - 0.02), z1 = sz * (D / 2 + 0.035), Z = [Math.min(z0, z1), Math.max(z0, z1)];
      const bar = box(-px, px, -2 * px, 2 * px, ...Z, white); bar.userData.noShadow = true; one.add(bar);
      // the ring: the 3 x 4 block with a 1 x 2 hole, in four bars
      for (const [x0, x1, y0, y1] of [[-1.5, -0.5, -2, 2], [0.5, 1.5, -2, 2], [-0.5, 0.5, 1, 2], [-0.5, 0.5, -2, -1]]) { const b = box(x0 * px, x1 * px, y0 * px, y1 * px, ...Z, white); b.userData.noShadow = true; zero.add(b); }
      const heart = box(-0.5 * px, 0.5 * px, -px, px, ...(sz < 0 ? [-D / 2 - 0.004, -D / 2 + 0.01] : [D / 2 - 0.01, D / 2 + 0.004]), ink); heart.userData.noShadow = true; zero.add(heart);
    }
    return { obj: g, tick: (t) => {
      const isOne = (Math.floor(t * 2 + k) % 2 + 2) % 2 === 0;           // the game's flip: floor(t * 2 + phase) % 2
      one.visible = isOne; zero.visible = !isOne;
      g.rotation.z = 0.1 * tri((t / TP) * 4 + k * 0.5);                  // a slight metronomic rock
    } };
  } });

const LABEL = ['the black water left of the disk, sweeping up and down', 'the black water right of the disk, the other way'];
P3.seat(VID, [0, 1].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: ['crit-demon'],
  path: (t) => { const s = state(k, t); return { at: s.at, yaw: s.yaw }; } })));
}

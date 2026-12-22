// Landauer's critters in 3D: the game's Maxwell demons (src/layers/landauer.ts critters: "Lone stray bit in the void";
// Field Manual crit-landauer, writing/manual/landauer/crit-landauer.md: "a minimal floating white glyph that appears either
// as a 2x3 solid bar (1) or a 3x3 hollow ring (0) drifting in empty space"). The sprite, kept: a small grey square tile,
// a white digit on its face that flips twice a second between a solid bar (1) and a hollow ring with a dark heart (0).
// Nothing else is added to the tile: no eyes, no limbs. The abyss palette has no grey, so the tile is its blue-to-cyan steps and the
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
  { sx: 34, sy: 82, ax: 9, ay: 34, z: 20, ph: 0, land: [66, 104] },
  { sx: 269, sy: 80, ax: 10, ay: 30, z: 21, ph: 0.5, land: [234, 104] },
];
// a triangle wave with softened turns: -1..1, period 1
const tri = (u) => (2 / Math.PI) * Math.asin(0.985 * Math.sin(2 * Math.PI * u));
// once a loop each demon drops into the glowing disk and is gone (owner, 2026-12-22: "make sure the demons also disappear
// and go sploosh in the water"): seconds of its own loop: the fall, the sinking, the ripples, then it grows back on its sweep
const DROP = { at: 11.5, fall: 1.0, sink: 0.22, ring: 1.5, back: 14.4, grow: 0.7 };
const ease = (x) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
/** Demon k's part in the drop: size (0 = gone), stretch, sunk 0..1, ripple 0..1 or -1, p the fall 0..1. */
function drop(k, t) {
  const w = (((t / TP + ROUTES[k].ph) % 1) + 1) % 1 * TP, a = w - DROP.at, b = a - DROP.fall;
  if (a < 0) return { size: 1, p: 0, sunk: 0, ring: -1, w };
  if (b < 0) return { size: 1 - 0.4 * (a / DROP.fall), p: (a / DROP.fall) ** 2, sunk: 0, ring: -1, w };
  if (w < DROP.back) return { size: b < DROP.sink ? 0.6 : 0, p: 1, sunk: Math.min(1, b / DROP.sink), ring: b < DROP.ring ? b / DROP.ring : -1, w };
  return { size: ease((w - DROP.back) / DROP.grow), p: 0, sunk: 0, ring: -1, w };
}
function state(k, t) {
  const R = ROUTES[k], u = t / TP + R.ph;
  const q = drop(k, t), u0 = q.p > 0 ? DROP.at / TP : u; // the sweep it leaves from stays put while it falls
  const wx = R.sx + R.ax * tri(u0 * 2 + 0.25), wy = R.sy + R.ay * tri(u0);
  const sx = wx + (R.land[0] - wx) * q.p, sy = wy + (R.land[1] - wy) * q.p;
  const k2 = R.z / G0.f;
  return { at: [(sx - G0.cx) * k2, (G0.cy - sy) * k2, R.z], yaw: q.p > 0 ? 0 : (k ? -1 : 1) * 14 + 16 * tri(u * 4), screen: [sx, sy] };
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
  how: 'A small floating tile of cold blue with a white digit raised on both faces, flipping twice a second between a solid 1 and a hollow 0; it sweeps the black water in slow, even strokes, then drops into the glowing disk with a splash and is gone, and grows back a moment later.',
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
    // the splash, on the disk's plane (flat to the eye, as the falling bit's): three ripples and a few drops of its blue
    const O = new THREE.Group(), SP = new THREE.Group(); O.add(g, SP);
    const flat = (m) => { m.userData.noShadow = true; m.userData.detached = true; SP.add(m); return m; };
    const rings = [0, 1, 2].map(() => { const r = flat(new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 4, 40), white)); return r; });
    const drops = [-1, -0.45, 0.1, 0.6, 1].map((a, i) => { const r = flat(new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.075), i % 2 ? face : white)); return { r, a, v: 0.9 + 0.35 * ((i * 7) % 3) / 2 }; });
    return { obj: O, tick: (t) => {
      const q = drop(k, t);
      g.visible = q.size > 0.01 && q.sunk < 1; SP.visible = q.ring >= 0;
      if (g.visible) { const st = 1 + 0.35 * q.p; g.scale.set((q.size / Math.sqrt(st)) * (1 + 0.5 * q.sunk), Math.max(0.01, q.size * st * (1 - q.sunk)), q.size); g.position.y = -0.5 * S * q.size * st * q.sunk; }
      if (SP.visible) {
        rings.forEach((r, i) => { const e = (q.ring - i * 0.14) / 0.62; r.visible = e > 0 && e < 1; if (r.visible) { const R0 = 0.12 + (0.95 - 0.15 * i) * Math.sqrt(e); r.scale.set(R0, R0 * 0.3, 1 - 0.8 * e); r.position.y = -0.3 * S; } });
        for (const { r, a, v } of drops) { const e = q.ring / 0.5; r.visible = e < 1; if (r.visible) { r.position.set(a * 0.55 * e, -0.3 * S + v * 2.6 * e * (1 - e) * 0.62, 0); r.rotation.z = a * 6 * e; r.scale.setScalar(1 - 0.5 * e); } }
      }
      const isOne = (Math.floor(t * 2 + k) % 2 + 2) % 2 === 0;           // the game's flip: floor(t * 2 + phase) % 2
      one.visible = isOne; zero.visible = !isOne;
      g.rotation.z = 0.1 * tri((t / TP) * 4 + k * 0.5);                  // a slight metronomic rock
    } };
  } });

const LABEL = ['the black water left of the disk, sweeping up and down', 'the black water right of the disk, the other way'];
P3.seat(VID, [0, 1].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: ['crit-demon'],
  path: (t) => { const s = state(k, t); return { at: s.at, yaw: s.yaw }; } })));
}

// Ring -3's critters in 3D (ring-3/z6-3t): the game's Bit-Mote (src/layers/ring-3.ts critters; Field Manual crit-mote:
// "Steps strictly along invisible 4-pixel silicon rails, flickering between pure 0 and pure 1"). The sprite, kept: a 6 x 6
// white square (#e8eeff) whose face flips three times a second between a 1 (an ink bar 2 x 4) and a 0 (an ink 4 x 4 with a
// 2 x 2 white centre), in the scene's `critter` band. In 3D a white tile, square to the screen, with the glyph on its face and back.
// The motion, kept: Grid, discrete orthogonal steps (two cells sideways or one up or down) that snap, then hold still.
// Count 4, out over the landing in the air, one patch of the grid each.
{
const K = T3, { THREE, V, box } = K;
const VID = 'ring-3/z6-3t', L = 'ring-3';
const P = 0.13;                                     // metres per sprite pixel: a 0.78 m mote
const CELL = 0.34;                                  // one rail spacing (m): about 4 screen px at these distances
const STEP = 1.2, SNAP = 0.1;                       // a step every 1.2 s, taken in a tenth
// each mote: its patch's origin [x, y, z] in scene coords (eye at y 1.6, z 0) and a closed walk in cells (dx, dy)
const RUN = [
  { at: [-12.4, 6.3, 7.5], walk: [[2, 0], [0, 1], [2, 0], [2, 0], [0, -1], [-2, 0], [0, -1], [-2, 0], [-2, 0], [0, 1]], ph: 0.0 },
  { at: [-7.3, 8.9, 9.0], walk: [[2, 0], [2, 0], [0, -1], [2, 0], [0, -1], [-2, 0], [-2, 0], [0, 1], [-2, 0], [0, 1]], ph: 0.35 },
  { at: [3.0, 6.3, 8.0], walk: [[0, 1], [2, 0], [0, 1], [2, 0], [0, -1], [0, -1], [-2, 0], [-2, 0]], ph: 0.7 },
  { at: [-13.4, 3.2, 6.6], walk: [[2, 0], [0, 1], [2, 0], [0, -1], [2, 0], [0, -1], [-2, 0], [-2, 0], [0, 1], [-2, 0]], ph: 1.1 },
];
const TRACK = RUN.map((r, k) => {
  const pts = [[0, 0]];
  for (const [dx, dy] of r.walk) { if (dx && dy) throw new Error(`ring-3 critters: mote ${k} takes a diagonal step`); pts.push([pts[pts.length - 1][0] + dx, pts[pts.length - 1][1] + dy]); }
  const end = pts.pop();
  if (end[0] || end[1]) throw new Error(`ring-3 critters: mote ${k}'s walk does not close (${end})`);
  return pts;
});
function state(k, t) {
  const r = RUN[k], pts = TRACK[k], u = t / STEP + r.ph, i = Math.floor(u), f = Math.min(1, ((u - i) * STEP) / SNAP);
  const n = pts.length, a = pts[((i - 1) % n + n) % n], b = pts[((i % n) + n) % n];
  return { x: r.at[0] + (a[0] + (b[0] - a[0]) * f) * CELL, y: r.at[1] + (a[1] + (b[1] - a[1]) * f) * CELL, z: r.at[2] };
}
// clearance, checked at load: well above the landing (the one mote that comes low is left of the nameboard), apart
// from each other on screen (their patches never overlap)
for (let i = 0; i < 1200; i++) {
  const t = i * 0.05, s = [0, 1, 2, 3].map((k) => state(k, t)), h = 3 * P;
  for (const [k, a] of s.entries()) {
    if (a.y - h < 2.3) throw new Error(`ring-3 critters: mote ${k} comes down to y ${a.y.toFixed(2)}`);
    if (a.z < 7 && a.y - h < 4.6 && a.x + h > -10.7) throw new Error(`ring-3 critters: mote ${k} meets the landing's nameboard at x ${a.x.toFixed(2)}`);
    for (let j = k + 1; j < 4; j++) {
      const b = s[j], sa = [a.x / a.z, a.y / a.z], sb = [b.x / b.z, b.y / b.z];
      if (Math.abs(sa[0] - sb[0]) < h / a.z + h / b.z && Math.abs(sa[1] - sb[1]) < h / a.z + h / b.z) throw new Error(`ring-3 critters: motes ${k} and ${j} cross on screen at t ${t.toFixed(2)}`);
    }
  }
}
P3.def('crit-mote', { layer: L, name: 'Bit-Mote', game: 'Bit-Mote', mount: 'roam', count: 4,
  how: 'Four white tiles in the air over the landing, each face flipping between a dark 1 and a dark 0 three times a second; they step along unseen rails, one square move at a time, never at a slant.',
  build: ({ M, k }) => {
    const white = M('critter', { colour: '#e8eeff', emissive: '#bebebe' }), ink = M('critter', { colour: '#000000', fill: 0 });
    const G = new THREE.Group();
    // a tile, not a cube: the sprite is a flat square, and a cube this far off the vanishing point showed two glyphs at once
    const h = 3, c = 0.35, D = 1, s = new THREE.Shape();   // D: half the tile's depth (px)
    [[-h + c, -h + c], [h - c, -h + c], [h - c, h - c], [-h + c, h - c]].forEach(([x, y], i) => (i ? s.lineTo(x * P, y * P) : s.moveTo(x * P, y * P)));
    const d = (2 * D - 2 * c) * P, g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: c * P, bevelSize: c * P, bevelSegments: 1 });
    g.translate(0, 0, -d / 2); G.add(K.shadowed(new THREE.Mesh(g, white)));
    const ones = new THREE.Group(), zeros = new THREE.Group(); G.add(ones, zeros);
    for (let q = 0; q < 2; q++) {                   // the glyph on the face and the back
      const one = new THREE.Group(), zero = new THREE.Group(); one.rotation.y = zero.rotation.y = q * Math.PI; ones.add(one); zeros.add(zero);
      const b = (to, x, y, z0, z1, m) => to.add(box(-x * P, x * P, -y * P, y * P, z0 * P, z1 * P, m));
      b(one, 1, 2, -D - 0.16, -D + 0.06, ink);
      b(zero, 2, 2, -D - 0.16, -D + 0.06, ink); b(zero, 1, 1, -D - 0.28, -D - 0.1, white);
    }
    return { obj: G, tick: (t) => { const bit = ((Math.floor(t * 3 + k * 1.3) % 2) + 2) % 2 === 0; ones.visible = bit; zeros.visible = !bit; } };
  } });
P3.seat(VID, RUN.map((r, k) => ({ id: 'crit' + k, mount: 'roam', only: ['crit-mote'], label: ['high over the sea, far left', 'higher, left of the tower', 'right of the tower', 'low at the left'][k], path: (t) => { const s = state(k, t); return { at: [s.x, s.y, s.z], yaw: 0 }; } })).concat(P3.PROP_SEATS?.[VID] ?? [])); // and the props' (props3t/ring-3.js)
}

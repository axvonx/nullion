// Ring -2's critters in 3D (ring-2/a3t): the game's Frozen Ghost (src/layers/ring-2.ts critters; Field Manual crit-ghost:
// "Caught mid-flight when System Management Mode stopped the clock. It never moves a pixel."). The sprite, kept: a 6 x 6
// grey block in three variants (count 3, so all three are out): 0 a pale crown patch and a stud on its right flank;
// 1 two small ink eyes; 2 one pale pixel above the head and a 4 x 2 ink band. Colours #bebebe, #f0f0f0 and ink in the
// scene's `critter` band. The motion, kept: Frozen. Each hangs where the clock stopped it, mid-tumble (a fixed tilt), and
// its path(t) ignores t.
{
const K = T3, { THREE, V, box } = K;
const VID = 'ring-2/a3t', L = 'ring-2';
const P = 0.11;                                     // metres per sprite pixel: a 0.66 m block
// [x, y of its centre, z], the frozen tilt [pitch, yaw, roll] in degrees; scene coords (the camera is at y 1.6, z 0)
const POSE = [
  { at: [-2.55, 2.55, 4.8], rot: [8, 24, 14] },     // left of the dial, over the left chest, before the left niche
  { at: [2.7, 1.75, 4.3], rot: [-6, -28, -17] },    // right, above the right chest
  { at: [1.75, 3.75, 6.0], rot: [14, -12, 22] },    // higher, against the dial's right side, above the lettered strap
];
const R = 3 * P * Math.sqrt(3) + P;                 // the turned block's reach, with its studs
POSE.forEach((p, i) => {
  const [x, y, z] = p.at;
  if (y - R < 0.75) throw new Error(`ring-2 critters: ghost ${i} is in the chests`);
  if (z + R > 7.4) throw new Error(`ring-2 critters: ghost ${i} is too close to the last deck beam and the dial wall (z ${z})`);
  if (Math.abs(x) + R > 4.4) throw new Error(`ring-2 critters: ghost ${i} reaches the niches`);
  for (const [j, q] of POSE.entries()) if (j > i && Math.hypot(...p.at.map((v, a) => v - q.at[a])) < 2 * R) throw new Error(`ring-2 critters: ghosts ${i} and ${j} meet`);
});
// a 6 x 6 x 5 px block with its corners and edges knocked off, centred on the origin
function block(m) {
  const h = 3 * P, c = 0.45 * P, s = new THREE.Shape();
  const pts = [[-h + c, -h + c], [h - c, -h + c], [h - c, h - c], [-h + c, h - c]];
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  const d = 5 * P - 2 * c, g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: c, bevelSize: c, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, 0, -d / 2);
  return K.shadowed(new THREE.Mesh(g, m));
}
P3.def('crit-ghost', { layer: L, name: 'Frozen Ghost', game: 'Frozen Ghost', mount: 'roam', count: 3,
  how: 'Three grey blocks hung in the air where the clock stopped them, each tipped as it was mid-tumble: one with a pale crown and a stud on its flank, one with two small eyes, one with a single pale tuft and a wide dark band. None of them ever moves.',
  build: ({ M, k }) => {
    const body = M('critter', { colour: '#bebebe' }), pale = M('critter', { colour: '#f0f0f0', emissive: '#bebebe' }), ink = M('critter', { colour: '#0c0c0c', fill: 0 });
    const G = new THREE.Group(), Q = new THREE.Group(); G.add(Q);
    const F = -2.5; // the front face (toward the eye), z in px
    const bx = (x0, x1, y0, y1, z0, z1, m) => Q.add(box(x0 * P, x1 * P, y0 * P, y1 * P, z0 * P, z1 * P, m));
    Q.add(block(body));
    // sprite px (column, row from the top) -> block coords: x = column - 3, y = 3 - row
    if (k % 3 === 0) {
      bx(-1, 1, 2.9, 3.14, F - 0.14, 0.6, pale); bx(-1, 1, 1, 3, F - 0.14, F + 0.1, pale); // the pale 2 x 2 patch, over the crown's edge
      bx(2.9, 4, 0, 2, F + 0.9, -F - 0.9, body);                                        // the stud, one px proud of the right flank
    } else if (k % 3 === 1) {
      for (const x of [-2, 1]) bx(x, x + 1, 0, 1, F - 0.14, F + 0.1, ink);
    } else {
      bx(-1, 0, 2.9, 4, -0.6, 0.6, pale);                                              // the pixel above the head
      bx(-2, 2, -1, 1, F - 0.14, F + 0.1, ink);
    }
    const [rx, ry, rz] = POSE[k % 3].rot.map((a) => (a * Math.PI) / 180);
    Q.rotation.set(rx, ry, rz);
    return { obj: G };
  } });
P3.seat(VID, POSE.map((p, k) => ({ id: 'crit' + k, mount: 'roam', only: ['crit-ghost'], label: ['left of the dial', 'above the right chest', 'high against the dial'][k], path: () => ({ at: p.at, yaw: 0 }) })).concat(P3.PROP_SEATS?.[VID] ?? [])); // and the props' (props3t/ring-2.js)
}

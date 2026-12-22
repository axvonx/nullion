// SMRAM's critters in 3D (smram/z3t): the game's Vault Core (src/layers/smram.ts critters; Field Manual crit-smram: "A
// small floating grey rectangular core with a white-centered inner aperture"). The sprite, kept: three concentric squares,
// 6 px of dark silver (#808080), 4 px of silver (#c0c0c0) and a 2 px white centre, in the scene's `critter` band. In 3D a
// block with that aperture on its front, back and flanks. The motion, kept: Float, "slow, rigid metronomic floating and
// sweeping, never landing": an even sweep left and right that turns on the beat, a small stepped bob on the same clock,
// and no tilt or wobble. Count 2.
{
const K = T3, { THREE, V, box } = K;
const VID = 'smram/z3t', L = 'smram';
const P = 0.065;                                    // metres per sprite pixel: a 0.39 m core
const TP = 14;                                      // one sweep there and back (s), the same for both, so they stay in step
// centre x, half sweep, height, z; scene coords (eye at y 1.15, z 0; ceiling 3.1, deck beams under it from 2.76)
const RUN = [{ x: -1.25, a: 0.95, y: 1.72, z: 2.35, ph: 0 }, { x: 1.2, a: 0.85, y: 1.98, z: 2.6, ph: 0.5 }];
function state(k, t) {
  const r = RUN[k], u = ((t / TP + r.ph) % 1 + 1) % 1;
  const tri = 2 * Math.asin(0.99 * Math.sin(2 * Math.PI * u)) / Math.PI; // an even pace, turning sharply at each end
  const beat = Math.floor((t / TP + r.ph) * 14), f = Math.min(1, ((t / TP + r.ph) * 14 - beat) / 0.25);
  const bob = (beat % 2 ? 1 - f : f) * 0.07;        // a pixel up, a pixel down, on the beat
  return { x: r.x + r.a * tri, y: r.y + bob, z: r.z };
}
// clearance, checked at load: below the hanging lamp (y 2.05 near x -1.2, z 2.73+), left of the right wall lamp (x 2.9),
// above the chests (1.25), under the deck beams, and apart from each other
for (let i = 0; i < 700; i++) {
  const t = (i / 700) * TP, a = state(0, t), b = state(1, t), h = 3 * P;
  for (const s of [a, b]) {
    if (s.y - h < 1.3 || s.y + h > 2.7) throw new Error(`smram critters: a core at y ${s.y.toFixed(2)} leaves the clear air`);
    if (s.x - h < -2.8 || s.x + h > 2.75) throw new Error(`smram critters: a core at x ${s.x.toFixed(2)} meets a wall lamp`);
    if (s.z + h > 2.73 && s.y + h > 2.05 && Math.abs(s.x + 1.2) < 0.18 + h) throw new Error('smram critters: a core meets the hanging lamp');
  }
  if (Math.abs(a.x - b.x) < 2 * h + 0.15 && Math.abs(a.y - b.y) < 2 * h + 0.15 && Math.abs(a.z - b.z) < 2 * h) throw new Error('smram critters: the two cores meet');
}
P3.def('crit-smram', { layer: L, name: 'Vault Core', game: 'Vault Core', mount: 'roam', count: 2,
  how: 'A small silver block with a square aperture on each face, a lighter ring round a lit white centre; it hangs in the air and sweeps to and fro at an even pace, level and unhurried, never landing.',
  build: ({ M }) => {
    const shell = M('critter', { colour: '#808080' }), inner = M('critter', { colour: '#c0c0c0' }), eye = M('critter', { colour: '#ffffff', emissive: '#ffffff' }), ink = M('critter', { colour: '#000000', fill: 0 });
    const G = new THREE.Group();
    const bx = (x0, x1, y0, y1, z0, z1, m) => { const o = box(x0 * P, x1 * P, y0 * P, y1 * P, z0 * P, z1 * P, m); G.add(o); return o; };
    // the core: a block chamfered on its upright edges
    const h = 3, c = 0.5, s = new THREE.Shape();
    [[-h + c, -h], [h - c, -h], [h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c]].forEach(([x, z], i) => (i ? s.lineTo(x * P, z * P) : s.moveTo(x * P, z * P)));
    const g = new THREE.ExtrudeGeometry(s, { depth: 2 * h * P, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, -h * P, 0);
    G.add(K.shadowed(new THREE.Mesh(g, shell)));
    // the aperture on each of the four upright faces: a silver square proud of the face, a dark groove, the lit centre
    for (let k = 0; k < 4; k++) {
      const f = new THREE.Group(); f.rotation.y = (k * Math.PI) / 2; G.add(f);
      const b = (hw, z0, z1, m) => f.add(box(-hw * P, hw * P, -hw * P, hw * P, z0 * P, z1 * P, m));
      b(2, -h - 0.22, -h + 0.1, inner); b(1.35, -h - 0.3, -h - 0.15, ink); b(1, -h - 0.42, -h - 0.2, eye);
    }
    // a cap and a foot plate, a step in: the same square seen from above and below
    for (const s2 of [-1, 1]) { bx(-2, 2, s2 * h - 0.2, s2 * h + 0.2, -2, 2, inner); bx(-1, 1, s2 * h - 0.32, s2 * h + 0.32, -1, 1, ink); }
    return { obj: G };
  } });
P3.seat(VID, [0, 1].map((k) => ({ id: 'crit' + k, mount: 'roam', only: ['crit-smram'], label: ['sweeping before the iron door', 'sweeping before the hull'][k], path: (t) => { const s = state(k, t); return { at: [s.x, s.y, s.z], yaw: k ? -14 : 14 }; } })));
}

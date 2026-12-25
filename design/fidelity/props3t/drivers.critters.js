// Drivers' critters in 3D (owner, 2026-12-22: "add more elsewhere"): the game's bus-beetles (src/layers/drivers.ts
// critters; Field Manual crit-beetle: "Scuttles at ludicrous speed along cyan and magenta motherboard traces"), the same
// beetle that visits Ring \u22121 (props3t/species/beetle.js). The sprite, kept: a domed shell in cyan or magenta by variant
// with a white crest, two dark eyes, white feet; its colours come from the scene's critter band. The motion, kept:
// Scuttle (a near-even, quick run along a straight trace, an about-turn at each end). Four are out, as the game's count,
// each on its own trace over the bay's slab floor.
{
const { THREE } = T3, L = 'drivers', VID = 'drivers/z5-3t', ID = 'crit-beetle@drivers';
const TP = 12, W0 = (Math.PI * 2) / TP;
const SCALE = 0.42; // of the unit beetle: 0.95 m from tail to antenna tips, 0.35 m high
const BODY = ['#55ffff', '#ff55ff'];
const ang = (dx, dz) => (Math.atan2(dx, -dz) * 180) / Math.PI; // yaw that faces (dx, dz): yaw 0 faces the eye
const wrapDeg = (a) => ((a + 540) % 360) - 180;

// traces (scene x, z, floor y 0): [from, to, runs there-and-back per loop, phase (of a run), turn (1: clockwise)]
//   0  before the gear frame, from beside the stone to the middle
//   1  along the front of the slab, from beside the stone out past the picture's right edge
//   2  before the gear frame, to the right
//   3  left of the stone, a short slant between its plinth and the motor's bed
// (nothing runs behind the stone: from the accepted camera it hides the floor there)
const TRACES = [
  [[-1.2, 5.3], [1.0, 5.3], 2, 0.0, 1],
  [[-1.2, 4.05], [3.05, 4.05], 1, 0.42, -1],
  [[2.35, 5.3], [3.4, 5.3], 3, 0.15, 1],
  [[-4.22, 4.02], [-4.22, 4.47], 5, 0.15, 1],
];
// where beetle k is at t: a near-even run (slowing only to turn) there and back, turning about at each end
function beetle(k, t) {
  const [a, b, runs, ph, turn] = TRACES[k], u = runs * W0 * t + 2 * Math.PI * ph;
  const f = 0.5 + (Math.asin(0.985 * Math.sin(u)) / Math.PI);          // 0 at a, 1 at b
  const fwd = ang(b[0] - a[0], b[1] - a[1]);
  const half = 180 * turn * (0.5 - 0.5 * Math.tanh(7 * Math.cos(u)));   // 0 running to b, 180 running back
  return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, yaw: wrapDeg(fwd + half) };
}

// ---- the clearance check, run at load: each beetle (plan circles along its own axis) keeps off the stone and the frame,
// and off the others
const SOLIDS = [ // plan rectangles [x0, x1, z0, z1, what]
  [-3.66, -1.94, 3.8, 5.0, 'the stone\u2019s plinth'], [-4.5, 2.9, 6.0, 8.3, 'the gear frame'], [-7, -5.6, -6, 14, 'the left wall'], [5.6, 9, -6, 14, 'the rock wall'], [-6.6, -4.8, 4.9, 7.5, 'the motor\u2019s bed'],
];
const CIRC = [[-0.6, 0.55], [0, 0.6], [0.55, 0.55], [1.1, 0.38]]; // [along the axis, radius], unit beetle (legs and antennae in)
const circles = (p) => CIRC.map(([f, r]) => { const h = (p.yaw * Math.PI) / 180; return [p.x + SCALE * f * Math.sin(h), p.z - SCALE * f * Math.cos(h), SCALE * r]; });
for (let i = 0; i < 960; i++) {
  const t = (i / 960) * TP, ps = TRACES.map((_, k) => circles(beetle(k, t)));
  ps.forEach((cs, a) => {
    for (const [cx, cz, r] of cs) for (const [x0, x1, z0, z1, what] of SOLIDS)
      if (Math.hypot(Math.max(x0 - cx, 0, cx - x1), Math.max(z0 - cz, 0, cz - z1)) < r + 0.05) throw new Error(`drivers critters: beetle ${a} meets ${what} (t ${t.toFixed(2)} s)`);
    for (let b = a + 1; b < ps.length; b++) for (const [ax, az, ar] of cs) for (const [bx, bz, br] of ps[b])
      if (Math.hypot(ax - bx, az - bz) < ar + br + 0.05) throw new Error(`drivers critters: beetles ${a} and ${b} meet (t ${t.toFixed(2)} s)`);
  });
}

P3.def(ID, { layer: L, name: 'Bus-beetles on the floor traces', game: 'Bus-Beetle', mount: 'roam', count: 4,
  how: 'Four bus-beetles scuttling up and down their own straight traces on the bay\u2019s slab, round the stone: cyan and magenta shells with a white crest, dark eyes and white feet, quick even runs with an about-turn at each end.',
  build: ({ M, k }) => {
    const c = (colour, o = {}) => M('critter', { colour, ...o }), body = BODY[k % 2];
    const shell = c(body, { phong: true, shininess: 50, specular: 0x666666 }), belly = c(k % 2 ? '#7a1a7a' : '#1a7a7a'), white = c('#ffffff'), ink = c('#05060a', { fill: 0 });
    return P3.species.beetle.build({ mats: { shell, crest: c('#ffffff', { emissive: '#bbbbbb' }), belly, head: shell, eye: ink, leg: belly, foot: white },
      gait: 48 * W0, bob: 40 * W0, ph: k * 1.7, scale: SCALE, splay: 0.1 });
  } });

const LABEL = ['the slab before the gear frame, right of the stone', 'the front of the slab, out past the right edge', 'the slab before the gear frame, at the right', 'a slant trace left of the stone'];
P3.seat(VID, [0, 1, 2, 3].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: [ID],
  path: (t) => { const p = beetle(k, t); return { at: [p.x, 0, p.z], yaw: p.yaw }; } })).concat(P3.PROP_SEATS?.[VID] ?? [])); // and the props' (props3t/drivers.js)
}

// Band gap's critter in 3D (critters batch, 2026-12-22): the game's Tunnel Drifter (src/layers/bandgap.ts critters; Field Manual
// crit-bandgap: "a dark charcoal hollow square body with two ... grey side stubs that floats and snaps along a grid"; "quantum
// charge carrier quasiparticle"). The sprite, kept: a 6 x 6 charcoal square, a white 2 x 2 core in its middle, a grey 1 x 2
// stub in each side edge (columns 0 and 5, inside the square). In 3D the square is a hollow frame with the core held in its middle on two short spokes, and the frame's
// front and back carry a thin lit lip so the dark body reads against the void. The motion, kept: Float (a slow even drift) and
// Grid (snapped orthogonal steps, a hold between each). Three, as the game's count.
{
const K = T3, { THREE, box } = K;
const L = 'bandgap', VID = 'bandgap/y3t', TP = 24, W0 = (Math.PI * 2) / TP, PX = 0.22;    // one sprite pixel = 0.22 m
// the accepted shot (SETTLED shot 5: thumbs[5]): camera at (CX, EYE, CZ), turned YAW to the right
const CX = -26, CZ = 10, YAW = 0.9, EYE = 3.2, VX = 150, VY = 88, F = 150, S = Math.sin(YAW), C = Math.cos(YAW);
// a scene point from screen (sx, sy) at distance d ahead of the camera
const at = (sx, sy, d) => { const u = ((sx - VX) * d) / F; return [CX + d * S + u * C, EYE - ((sy - VY) * d) / F, CZ + d * C - u * S]; };
const FACE = (-YAW * 180) / Math.PI;                                                      // the yaw that faces the eye
// Float: a slow even drift from side to side, rising and falling a little
function float(sx, sy, rx, ry, d, n, ph) {
  return (t) => {
    const u = n * W0 * t + ph, tri = Math.asin(0.985 * Math.sin(u)) / Math.asin(0.985);
    return { at: at(sx + rx * tri, sy + ry * Math.sin(2 * n * W0 * t + ph), d), yaw: FACE + 25 * Math.tanh(3 * Math.cos(u)) };
  };
}
// Grid: steps on a square grid in screen space (CELL px), one a beat, snapped (the step takes STEP s, then it holds)
const BEAT = 0.75, STEP = 0.14, CELL = 6;
function grid(cells, d) {                                                                  // cells: [[sx, sy]] turning points, a closed rectilinear walk
  const steps = [];
  for (let i = 0; i < cells.length; i++) {
    const a = cells[i], b = cells[(i + 1) % cells.length], dx = (b[0] - a[0]) / CELL, dy = (b[1] - a[1]) / CELL;
    if (!Number.isInteger(dx) || !Number.isInteger(dy) || (dx !== 0 && dy !== 0)) throw new Error(`bandgap critters: a grid leg from ${a} to ${b} is not straight whole cells`);
    const n = Math.abs(dx + dy); for (let k = 0; k < n; k++) steps.push([a[0] + Math.sign(dx) * k * CELL, a[1] + Math.sign(dy) * k * CELL]);
  }
  if ((TP / BEAT) % steps.length !== 0) throw new Error(`bandgap critters: a grid walk of ${steps.length} steps does not divide the ${TP / BEAT} beats`);
  return (t) => {
    const u = ((t % TP) + TP) % TP, n = Math.floor(u / BEAT), s = u - n * BEAT, i = n % steps.length, a = steps[i], b = steps[(i + 1) % steps.length], w = Math.min(1, s / STEP);
    return { at: at(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, d), yaw: FACE };
  };
}
const ROUTES = [
  { id: 't-float-left', f: float(44, 34, 24, 6, 13, 1, 0), label: 'drifting across the upper left, over the particle\u2019s cage' },
  { id: 't-grid-right', f: grid([[204, 62], [252, 62], [252, 110], [204, 110]], 14), label: 'snapping round a square of grid steps right of the barrier' },
  { id: 't-float-low', f: float(166, 107, 28, 4, 13, 2, 2.2), label: 'drifting low over the lit lattice in front of the barrier' },
];

P3.def('crit-bandgap', { layer: L, name: 'Tunnel Drifter', game: 'Tunnel Drifter', mount: 'roam', count: 3,
  how: 'The game\u2019s quasiparticle: a charcoal hollow square frame with a thin lit lip, a white core held in its middle and a grey stub on each side; it drifts, or snaps along a grid in the air.',
  build: ({ M, k }) => {
    const body = M('critter', { colour: '#555555', emissive: '#1a1a1a' }), edge = M('critter', { colour: '#aaaaaa', emissive: '#555555' });
    const core = M('critter', { colour: '#ffffff', emissive: '#ffffff' }), stub = M('critter', { colour: '#aaaaaa', emissive: '#555555' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    const h = 3 * PX, hole = 1.8 * PX, D = 1.6 * PX, cy = h;                                // half side, half opening, half depth; origin: its underside
    const bar = (x0, x1, y0, y1, m, z0 = -D, z1 = D) => B.add(box(x0, x1, cy + y0, cy + y1, z0, z1, m));
    bar(-h, h, hole, h, body); bar(-h, h, -h, -hole, body); bar(-h, -hole, -hole, hole, body); bar(hole, h, -hole, hole, body);
    for (const z of [[-D - 0.025, -D + 0.01], [D - 0.01, D + 0.025]]) {                      // the lit lip round the frame, front and back
      const e = 0.3 * PX, o = h + 0.012;                                                  // proud of the frame's sides (flush, they z-fought)
      bar(-o, o, h - e, o, edge, ...z); bar(-o, o, -o, -h + e, edge, ...z); bar(-o, -h + e, -h + e, h - e, edge, ...z); bar(h - e, o, -h + e, h - e, edge, ...z);
    }
    const c = new THREE.Group(); c.position.y = cy; B.add(c);
    c.add(box(-PX, PX, -PX, PX, -PX, PX, core));                                             // the 2 x 2 core
    bar(-hole - 0.02, hole + 0.02, -0.07, 0.07, stub, -0.07, 0.07);                           // the spokes that hold it, lit so it never looks loose
    for (const sx of [-1, 1]) B.add(box(Math.min(sx * (h - PX), sx * (h + 0.06)), Math.max(sx * (h - PX), sx * (h + 0.06)), cy - PX, cy + PX, -D - 0.05, D + 0.05, stub));   // the grey stubs: columns 0 and 5, rows 2..3, wrapping the side bars
    const route = ROUTES[k];
    return { obj: G, tick: (t) => { c.scale.setScalar(1 + 0.08 * Math.sin(11 * W0 * t + k * 2)); } };
  } });

P3.seat(VID, ROUTES.map((r) => ({ id: r.id, mount: 'roam', only: ['crit-bandgap'], label: r.label, path: (t) => { const s = r.f(t); return { at: s.at, yaw: s.yaw }; } })));
}

// RTL's critters in 3D (critters batch, 2026-12-22): the game's Gate Scuttler (src/layers/rtl.ts critters; Field Manual crit-rtl:
// "A tiny grey-and-black pixelated critter that scuttles along the RTL logic grid"; "synchronous logic pulse"). The sprite, kept:
// a flat grey slab 6 x 4 px, a white block 3 x 6 px at its front (wider than the body, like the leading edge of a pulse), one
// ink pixel on the block, set back of the nose. rtl/z3t is seen straight down, so the sprite is exactly the model's top view.
// The motion, kept: Scuttle (rapid, even, straight runs with a quick about-turn) and Grid (4 px steps snapped to the plan's
// grid: here 0.4 m, four plan px). Four out, as the game's count: two scuttle, two step the grid.
{
const K = T3, { THREE, box } = K;
const L = 'rtl', VID = 'rtl/z3t', TP = 24, PX = 0.2;          // one sprite pixel = 0.2 m (2 screen px at 10 px/m)
const ang = (dx, dz) => Math.atan2(dx, -dz) * 180 / Math.PI;
const wrapDeg = (a) => ((a + 540) % 360) - 180;

// Scuttle: back and forth between two points at an even pace, `trips` round trips per loop, turning about in TURN s at each end
const TURN = 0.18;
function scuttle(a, b, trips, ph) {
  const T = TP / trips, leg = T / 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]), yaw = ang(b[0] - a[0], b[1] - a[1]);
  return (t) => {
    const u = (((t + ph) % T) + T) % T, back = u >= leg, s = back ? u - leg : u, run = leg - TURN;
    const f = Math.min(1, s / run), from = back ? b : a, to = back ? a : b;
    const head = back ? yaw + 180 : yaw, w = Math.max(0, (s - run) / TURN);
    return { x: from[0] + (to[0] - from[0]) * f, z: from[1] + (to[1] - from[1]) * f, yaw: head + 180 * w * w * (3 - 2 * w), moving: f < 1, dist: d * f };
  };
}
// Grid: a closed walk on a 0.4 m grid, one step a beat (the step takes STEP s, then it holds); the loop is a whole TP
const CELL = 0.4, BEAT = 0.5, STEP = 0.16;
function grid(corners, ph) {
  const cells = [];
  for (let i = 0; i < corners.length; i++) {
    const a = corners[i], b = corners[(i + 1) % corners.length], nx = Math.round((b[0] - a[0]) / CELL), nz = Math.round((b[1] - a[1]) / CELL);
    if (nx !== 0 && nz !== 0) throw new Error('rtl critters: a grid leg must be straight');
    const n = Math.abs(nx + nz); for (let k = 0; k < n; k++) cells.push([a[0] + Math.sign(nx) * k * CELL, a[1] + Math.sign(nz) * k * CELL]);
  }
  if ((TP / BEAT) % cells.length !== 0) throw new Error(`rtl critters: a grid loop has ${cells.length} steps, which do not divide the ${TP / BEAT} beats`);
  return (t) => {
    const u = (((t + ph) % TP) + TP) % TP, n = Math.floor(u / BEAT), s = u - n * BEAT, i = n % cells.length, a = cells[i], b = cells[(i + 1) % cells.length], p = cells[(i + cells.length - 1) % cells.length];
    const w = Math.min(1, s / STEP), yNow = ang(b[0] - a[0], b[1] - a[1]), yPrev = ang(a[0] - p[0], a[1] - p[1]);
    return { x: a[0] + (b[0] - a[0]) * w, z: a[1] + (b[1] - a[1]) * w, yaw: yPrev + wrapDeg(yNow - yPrev) * w, moving: s < STEP, dist: (n + w) * CELL };
  };
}
// routes over the flat rock (y 0), clear of channels, coping, gate blocks, bollards, quartz and the title plates; scene x, z
const ROUTES = [
  { id: 'r-low-left', f: scuttle([-13.2, -2.6], [-5.4, -2.6], 3, 0), label: 'scuttling back and forth across the open rock, lower left' },
  { id: 'r-low-right', f: grid([[5.0, -6.8], [7.4, -6.8], [7.4, 0.4], [5.0, 0.4]], 3.2), label: 'stepping a square on the rock right of the long channel' },
  { id: 'r-basin', f: grid([[-2.0, -4.2], [2.0, -4.2], [2.0, -3.4], [-2.0, -3.4]], 1.0), label: 'stepping the floor inside the long channel\u2019s loop' },
  { id: 'r-top-right', f: scuttle([6.3, 5.8], [8.8, 5.8], 6, 1.3), label: 'scuttling on the rock above the OR gate' },
];
if (ROUTES.length !== 4) throw new Error('rtl critters: four routes for four scuttlers');

P3.def('crit-rtl', { layer: L, name: 'Gate Scuttler', game: 'Gate Scuttler', mount: 'roam', count: 4,
  how: 'The game\u2019s logic-pulse glider: a flat grey body on six little legs, a tall white head block wider than the body at its front with one dark eye; two scuttle straight runs and two step a 4 px grid across the rock between the channels.',
  build: ({ M, k }) => {
    const grey = M('critter', { colour: '#aaaaaa' }), white = M('critter', { colour: '#ffffff', emissive: '#aaaaaa' }), ink = M('critter', { colour: '#000000', fill: 0 }), leg = M('critter', { colour: '#555555' });
    const G = new THREE.Group(), B = new THREE.Group(); G.add(B);
    // front is scene -z (yaw 0); the sprite's x 0..6 runs back to front: tail at z +0.6, nose at z -0.6
    const zAt = (px) => (3 - px) * PX;                                                                       // sprite column -> scene z
    const slab = (x0, x1, y0, y1, z0, z1, m) => B.add(box(x0, x1, y0, y1, z0, z1, m));
    slab(-2 * PX, 2 * PX, 0.16, 0.42, zAt(3), zAt(0), grey);                                                  // the body: 4 px wide, columns 0..3
    slab(-1.6 * PX, 1.6 * PX, 0.42, 0.46, zAt(2.8), zAt(0.3), grey);                                          // a raised back plate
    slab(-3 * PX, 3 * PX, 0.16, 0.54, zAt(6), zAt(3), white);                                                 // the head block: 3 x 6 px, columns 3..6
    slab(-2.5 * PX, 2.5 * PX, 0.54, 0.6, zAt(5.8), zAt(3.2), white);                                          // its crown
    slab(-PX / 2 - 0.02, PX / 2 + 0.02, 0.6, 0.63, zAt(5) - 0.02, zAt(4) + 0.02, ink);                        // the eye: the one ink pixel (column 4)
    const legs = [];
    // six legs straight under the hull (so from above it is the sprite alone), each reaching up into it: the hull's underside is
    // at 0.16 (0.185 at the top of its bob) and a leg's top at 0.2 or higher. Each stays under its own slab through its swing.
    for (const [i, col, half] of [[0, 0.85, 2], [1, 2.1, 2], [2, 4.4, 3]]) for (const sx of [-1, 1]) {
      const g = new THREE.Group(); G.add(g);
      const x = sx * (half * PX - 0.08), z = zAt(col);                                                        // just inside the flank
      g.add(box(x - 0.07, x + 0.07, 0, 0.2, z - 0.07, z + 0.07, leg));
      legs.push([g, (i + (sx > 0 ? 1 : 0)) % 2]);
    }
    const route = ROUTES[k];
    return { obj: G, tick: (t) => {
      const s = route.f(t), ph = (s.dist / 0.22 + k) * Math.PI;                                                // a step every 0.22 m travelled
      for (const [g, grp] of legs) { const u = ph + grp * Math.PI; g.position.set(0, s.moving ? 0.07 * Math.max(0, Math.sin(u)) : 0, s.moving ? 0.09 * Math.cos(u) : 0); }
      B.position.y = s.moving ? 0.025 * Math.abs(Math.sin(ph)) : 0;
    } };
  } });

P3.seat(VID, ROUTES.map((r) => ({ id: r.id, mount: 'roam', walk: true, only: ['crit-rtl'], label: r.label,
  path: (t) => { const s = r.f(t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } })));
}

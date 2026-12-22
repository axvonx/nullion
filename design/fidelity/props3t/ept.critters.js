// EPT's critters in 3D (ept/z5-3t): the game's Twin-Pane Strider (src/layers/ept.ts critters; Field Manual crit-ept).
// The sprite, kept: a squat stair-cornered (hexagonal) carapace 7 x 6 px with a notched crown (two bumps), two square
// eye windows, a dark seam down the middle under them and two stubby dark feet that step in turn. Colours: the sprite's
// mint #8cff9c and #1ea046 and its ink, in the scene's `critter` band (which snaps them to the layer's teals, as the
// game does). The motion, kept: Grid (short orthogonal steps on an invisible grid, stop, step) and Mirror (the second
// bug is the first one's exact reflection across the vitrine's centre axis), count 2.
// Routes: the floor strip between the frame's bottom edge and the vitrine's lowest plinth step, one bug each side.
{
const K = T3, { THREE, V, box } = K;
const VID = 'ept/z5-3t', L = 'ept';
const P = 0.18;                        // metres per sprite pixel: body 1.26 m wide, 1.26 m tall with its feet
const DEPTH = 4;                       // px, front to back
const STEP = 0.55, STEPD = 0.3;        // one grid step (s) and the part of it that moves
// the loop of bug 0 (x > 0), grid cells of 0.7 x 0.7 m: corners, walked in orthogonal steps
const CELL = 0.7;
const CORNERS = [[2, 0], [2, 1], [5, 1], [5, 0], [9, 0], [9, 1], [7, 1], [7, 0]];
const X0 = 0.6, Z0 = -0.02;            // cell (0, 0)
const CELLS = [];
for (let i = 0; i < CORNERS.length; i++) {
  const [ax, az] = CORNERS[i], [bx, bz] = CORNERS[(i + 1) % CORNERS.length];
  if (ax !== bx && az !== bz) throw new Error(`ept critters: leg ${i} is not orthogonal`);
  const n = Math.abs(bx - ax) + Math.abs(bz - az);
  for (let j = 0; j < n; j++) CELLS.push([ax + Math.sign(bx - ax) * j, az + Math.sign(bz - az) * j]);
}
const TP = CELLS.length * STEP;
const world = ([cx, cz]) => [X0 + cx * CELL, Z0 + cz * CELL];
/** bug 0 at time t: x, z, the yaw it faces (turned a little toward where it goes), and the step phase (0..1 while moving, -1 still) */
function state0(t) {
  const u = ((t % TP) + TP) % TP, i = Math.floor(u / STEP) % CELLS.length, w = u - i * STEP;
  const a = world(CELLS[i]), b = world(CELLS[(i + 1) % CELLS.length]);
  const f = Math.min(1, w / STEPD), e = f * f * (3 - 2 * f);
  const yawFor = (j) => { const p = CELLS[j], q = CELLS[(j + 1) % CELLS.length]; return Math.sign(q[0] - p[0]) * 32; };
  const prev = yawFor((i + CELLS.length - 1) % CELLS.length), yaw = prev + (yawFor(i) - prev) * e;
  return { x: a[0] + (b[0] - a[0]) * e, z: a[1] + (b[1] - a[1]) * e, yaw, step: w < STEPD ? f : -1, n: i };
}
const state = (k, t) => { const s = state0(t); return k === 0 ? s : { ...s, x: -s.x, yaw: -s.yaw }; };
// clearance, checked at load: the lowest plinth step's front is z 1.6, the frame's bottom edge meets the floor at z -0.73,
// the two bugs never come within a body width of each other
for (let i = 0; i < 600; i++) {
  const t = (i / 600) * TP, a = state(0, t), b = state(1, t), hw = 3.5 * P, hd = (DEPTH / 2) * P;
  for (const s of [a, b]) {
    if (s.z + hd + hw * 0.55 > 1.55 || s.z - hd < -0.73) throw new Error(`ept critters: a strider leaves the floor strip at z ${s.z.toFixed(2)}`);
    if (Math.abs(s.x) + hw > 8.0) throw new Error(`ept critters: a strider leaves the frame at x ${s.x.toFixed(2)}`);
  }
  if (a.x - b.x < 2 * hw + 0.1) throw new Error(`ept critters: the two striders meet`);
}

function build({ M, k }) {
  const body = M('critter', { colour: '#8cff9c' }), deep = M('critter', { colour: '#1ea046' }), ink = M('critter', { colour: '#000000', fill: 0 });
  const pane = M('critter', { colour: '#c8ffd0', emissive: '#8cff9c' });
  const G = new THREE.Group();
  const bx = (x0, x1, y0, y1, z0, z1, m, parent) => { const o = box(x0 * P, x1 * P, y0 * P, y1 * P, z0 * P, z1 * P, m); (parent ?? G).add(o); return o; };
  const B = new THREE.Group(); G.add(B);
  // the carapace: the sprite's outline (x from the centre, y up from the floor, in sprite px), extruded front to back with a bevel
  const OUT = [[-2.5, 1], [2.5, 1], [2.5, 2], [3.5, 2], [3.5, 5], [2.9, 6], [2.5, 6], [2.5, 7], [0.5, 7], [0.5, 6], [-0.5, 6], [-0.5, 7], [-2.5, 7], [-2.5, 6], [-2.9, 6], [-3.5, 5], [-3.5, 2], [-2.5, 2]];
  const bev = 0.2, sh = new THREE.Shape();
  // the bevel grows the outline, so the profile is drawn a bevel inside it
  const inset = (pts, d) => pts.map(([x, y], i) => {
    const [px, py] = pts[(i + pts.length - 1) % pts.length], [nx, ny] = pts[(i + 1) % pts.length];
    const e1 = [x - px, y - py], e2 = [nx - x, ny - y], l1 = Math.hypot(...e1), l2 = Math.hypot(...e2);
    const n1 = [-e1[1] / l1, e1[0] / l1], n2 = [-e2[1] / l2, e2[0] / l2], c = 1 + n1[0] * n2[0] + n1[1] * n2[1]; // inward normals (the outline runs counter-clockwise)
    return [x + (d * (n1[0] + n2[0])) / c, y + (d * (n1[1] + n2[1])) / c];
  });
  inset(OUT, bev).forEach(([x, y], i) => (i ? sh.lineTo(x * P, y * P) : sh.moveTo(x * P, y * P)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: (DEPTH - 2 * bev) * P, bevelEnabled: true, bevelThickness: bev * P, bevelSize: bev * P, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, 0, -((DEPTH - 2 * bev) * P) / 2);
  B.add(K.shadowed(new THREE.Mesh(g, body)));
  const F = -DEPTH / 2, Bk = DEPTH / 2; // the front (toward the eye) and back faces, z in px
  // the two windows: a pale frame round an empty dark pane
  for (const cx of [-1.45, 1.45]) {
    bx(cx - 0.85, cx + 0.85, 3.6, 5.3, F - 0.16, F + 0.1, pane, B);
    bx(cx - 0.55, cx + 0.55, 3.9, 5.0, F - 0.24, F - 0.1, ink, B);
  }
  // the dark seam down the face and up over the back
  bx(-0.4, 0.4, 2.0, 3.8, F - 0.1, F + 0.1, deep, B);
  bx(-0.4, 0.4, 1.6, 5.9, Bk - 0.1, Bk + 0.12, deep, B);
  bx(-0.4, 0.4, 5.9, 6.12, F + 0.3, Bk - 0.3, deep, B);
  // a ridge line along each flank
  for (const s of [-1, 1]) bx(s * 3.5 - 0.1, s * 3.5 + 0.1, 3.3, 3.9, F + 0.5, Bk - 0.5, deep, B);
  // four feet, stubby and dark: the sprite's pair seen from the front, doubled front and back
  const feet = [];
  for (const s of [-1, 1]) for (const z of [-1.1, 1.1]) {
    const f = new THREE.Group(); G.add(f);
    bx(-0.55, 0.55, 0, 1.3, -0.65, 0.65, deep, f);
    f.position.set(s * 2 * P, 0, -z * P); feet.push({ f, s, z });
  }
  return { obj: G, tick: (t) => {
    const st = state(k, t), moving = st.step >= 0, lift = moving ? Math.sin(st.step * Math.PI) : 0, odd = st.n % 2;
    B.position.y = 0.12 * P * lift;
    for (const { f, s, z } of feet) {
      const mine = ((s > 0) === (z > 0)) === (odd === 0);
      f.position.y = moving && mine ? 0.55 * P * lift : 0;
      f.position.x = s * (2 - (mine && moving ? 0.35 * lift : 0)) * P; // the game's step: a foot shifts one pixel in
    }
  } };
}
P3.def('crit-ept', { layer: L, name: 'Twin-Pane Strider', game: 'Twin-Pane Strider', mount: 'roam', count: 2,
  how: 'A squat mint carapace with stair-cut corners and a notched crown, two square windows for eyes and four stubby feet; it walks the floor before the case in short square steps, and its twin does the same in mirror image.',
  build });
P3.seat(VID, [0, 1].map((k) => ({ id: 'crit' + k, mount: 'roam', only: ['crit-ept'], label: k ? 'the floor left of the case, mirrored' : 'the floor right of the case', path: (t) => { const s = state(k, t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } })));
}

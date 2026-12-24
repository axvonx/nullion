// Firmware's critters in 3D: the game's Sentinel Drone (src/layers/firmware.ts critters; Field Manual crit-sentinel:
// "Drifts in rigid, metronomic sweeps — never jumps, never lands, never blinks out of rhythm"). The sprite, kept: a
// green block with a light row along its top and bottom (here flat pale plates above and below the disc) and a square
// eye in the middle that pulses white, then dark, twice a second. The motion, kept: Float, slow even sweeps side to side
// across the vault aisle, never landing; the loop closes exactly. The model is the shared one (props3t/species/
// sentinel.js, Ring −1's visitor drones), in the sprite's greens (the green layer's palette, as the game snaps them).
// Three are out at once, as the game's count: all near enough to read as drones, at three heights of the frame (none far
// down the aisle, where one was only a lit dot).
{
const K = T3, L = 'firmware', VID = 'firmware/a3t';
const TP = 16;                       // one loop (s): the spinner's, so two sweeps of 8 s
const SCALE = 0.3;                   // 1.14 m rotor tip to rotor tip, the body 0.51 m: "logically larger", ~70 to 90 px across at these routes
const DEG = Math.PI / 180;
// envelope (metres): half span across |x| <= 1.9, y -0.4 .. 1.01, front/back 1.0 / 0.85, in model units
const HX = 1.9 * SCALE, Y0 = -0.4 * SCALE, Y1 = 1.01 * SCALE, ZF = 1.0 * SCALE, ZB = 0.85 * SCALE;
// ---- routes (scene coords: x right, y up from the floor, z away): [z, y, x0, x1, phase in sweeps] ------------------------
// placed by where they land on screen: one left at mid height before the racks, one low and right reaching the fan's rim,
// one upper right under the pendant lamp; each keeps to its own side and height, so they never stack into one column
const ROUTES = [[2.1, 0.7, -0.32, -0.08, 0], [2.0, 0.24, 0.22, 0.68, 1 / 2], [2.6, 1.38, 0.18, 0.68, 1 / 4]];
const SWEEPS = 2;                    // per loop: there and back in 8 s, ~0.3 m/s
const YAW = 22;                      // the lens turns a little toward where it is going, and back through the eye
function at([z, y, x0, x1, ph], t) {
  const u = 2 * Math.PI * ((SWEEPS * t) / TP + ph), a = (x1 - x0) / 2;
  const x = (x0 + x1) / 2 + a * (2 / Math.PI) * Math.asin(0.985 * Math.sin(u));   // an even pace, slowing only to turn
  return { x, y, z, yaw: YAW * Math.tanh(7 * Math.cos(u)) };
}
// ---- the clearance check: the aisle's solids (firmware/a3t's numbers), the frame, the other drones ------------------------
// The a3t pick: a point lands at sx = 100 + 160 x / z, sy = 80 - 160 (y - 1) / z.
for (let i = 0; i < 960; i++) {
  const t = (i / 960) * TP, p = ROUTES.map((r) => at(r, t));
  p.forEach((d, k) => {
    const fail = (m) => { throw new Error(`firmware critters: drone ${k} ${m} at t ${t.toFixed(2)} s (x ${d.x.toFixed(2)}, y ${d.y}, z ${d.z})`); };
    const c = Math.cos(d.yaw * DEG), s = Math.abs(Math.sin(d.yaw * DEG));
    const hx = c * HX + s * Math.max(ZF, ZB), zf = c * ZF + s * HX, zb = c * ZB + s * HX;     // turned footprint
    const lo = d.x - hx, hi = d.x + hx, y0 = d.y + Y0, y1 = d.y + Y1, z0 = d.z - zf, z1 = d.z + zb;
    if (lo < -0.965) fail('meets the deposit boxes');
    // the right wall: the vault door and its rings stand out to x 1.32 (z 1.0..3.6, up to y 2.4); the conduit and its clamps
    // to x 1.4 (y 2.3..2.5); the wall itself at x 1.6
    if (z1 > 1.0 && z0 < 3.6 && y0 < 2.4 && hi > 1.32) fail('meets the vault door');
    if (y1 > 2.3 && y0 < 2.5 && hi > 1.4) fail('meets the conduit');
    if (hi > 1.56) fail('meets the right wall');
    if (y0 < 0.05 || y1 > 2.55) fail('touches the floor or the ceiling ribs');
    // the caged pendant lamp (its cage bottoms out at y 1.78; it swings 0.1 m) and the bracket lamp on the box wall
    if (hi > 0.2 - 0.26 && lo < 0.2 + 0.26 && y1 > 1.73 && z1 > 3.4 - 0.18 && z0 < 3.4 + 0.18) fail('meets the pendant lamp');
    if (lo < -0.7 && y1 > 1.7 && y0 < 2.0 && z1 > 5.85 && z0 < 6.15) fail('meets the bracket lamp');
    const sx = 100 + (160 * d.x) / d.z, sy = 80 - (160 * (d.y - 1)) / d.z;
    if (sx < 15 || sx > 285 || sy < 12 || sy > 160) fail(`leaves the frame (${sx.toFixed(0)}, ${sy.toFixed(0)})`);
    for (let j = k + 1; j < 3; j++) if (Math.abs(d.z - p[j].z) < 2 * HX + 0.05 && d.y + Y0 < p[j].y + Y1 + 0.03 && p[j].y + Y0 < d.y + Y1 + 0.03 && Math.abs(d.x - p[j].x) < 2 * HX + 0.05) fail(`meets drone ${j}`);
  });
}

P3.def('crit-sentinel', { layer: L, name: 'Sentinel Drone', game: 'Sentinel Drone', mount: 'roam', count: 3,
  how: 'A squat green scanner drone with a pale plate above and below, an eye that pulses white and dark twice a second, two rotors on arms and a lit aerial: three of them drift in rigid, metronomic sweeps across the vault aisle and never touch down, like the self-tests that run before anything else wakes.',
  build: ({ M, k }) => {
    const c = (colour, o = {}) => M('critter', { colour, ...o });
    return P3.species.sentinel(K, { k, scale: SCALE, loop: TP, lamp: { colour: 0x8cff9c, intensity: 0.5, distance: 1.4 },
      mats: { shell: c('#1ea046'), shellD: c('#0a461e'), leg: c('#8cff9c'), neon: c('#8cff9c', { emissive: '#8cff9c' }), lensOn: c('#ffffff', { emissive: '#ffffff' }), lensOff: c('#0a461e', { fill: 0 }) },
      rims: c('#8cff9c') });
  } });

const LABEL = ['left, before the box wall', 'low right, over the floor', 'upper right, under the pendant lamp'];
P3.seat(VID, ROUTES.map((r, k) => ({ id: 'drone' + k, mount: 'roam', only: ['crit-sentinel'], label: LABEL[k], path: (t) => { const d = at(r, t); return { at: [d.x, d.y, d.z], yaw: d.yaw }; } })).concat(P3.PROP_SEATS?.[VID] ?? []));
}

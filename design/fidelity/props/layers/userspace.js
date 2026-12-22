// Userspace's props: five street furniture things that stand as easily on a roof, a station platform and a yard (the three
// versions' rooms): a fire hydrant (hydrant), a parking meter (ulimit), a steamer trunk (swap), velvet-rope stanchions
// (the velvet rope: privilege) and a wall socket with a plug in it. Four stand, one hangs on a wall.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const TAU_ = Math.PI * 2;

// cga16 as muted ramps (palettes.js, cga16-muted)
PL.ramps.userspace = spCga({
  'p.red': ['#550000', '#aa0000', '#ff5555', '#ffaaaa', '#ffffff'],
  'p.steel': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.green': ['#005500', '#00aa00', '#55ff55', '#aaffaa'],
  'p.brass': ['#000000', '#aa5500', '#ffaa00', '#ffff55', '#ffffff'],
  'p.wood': ['#000000', '#550000', '#aa5500', '#ffaa55', '#ffffaa'],
  'p.paper': ['#555555', '#aaaaaa', '#ffffff', '#ffffff'],
  'p.blue': ['#000055', '#0000aa', '#5555ff', '#aaaaff', '#ffffff'],
  'p.leather': ['#000000', '#550000', '#550000', '#aa5500', '#aa5500'],
  'p.teal': ['#005555', '#00aaaa', '#55ffff', '#ffffff'],
});
PL.fill.userspace = 0.5;

// Hydrant: stubby, red, a bonnet nut on top, a big steamer nozzle to the front, two small ones to the sides.
PL.model('us-hydrant', {
  name: 'Fire hydrant', layer: 'userspace', mount: 'floor',
  prims: [
    cyl('y', [0, 3, 0], 13, 3, 'p.dark'),
    cyl('y', [0, 28, 0], 9.5, 22, 'p.red'),
    cyl('y', [0, 52, 0], 12, 2.5, 'p.red', { tone: 0.06 }),
    sph([0, 57, 0], 9.4, 'p.red', { tone: 0.04 }),
    cyl('y', [0, 66, 0], 3.6, 3, 'p.brass'),
    cyl('z', [0, 38, -12], 6, 4, 'p.red'), cyl('z', [0, 38, -17], 4.4, 1.4, 'p.brass'),
    cyl('x', [-14, 38, 0], 4.6, 5, 'p.red'), cyl('x', [14, 38, 0], 4.6, 5, 'p.red'),
    cyl('x', [-19.4, 38, 0], 3.6, 1.2, 'p.brass'), cyl('x', [19.4, 38, 0], 3.6, 1.2, 'p.brass'),
    cap([-8, 42, -9], [-14, 30, -17], 0.6, 'p.steel'),
  ],
});
// Resource limit: a parking meter, the red flag up: time expired.
PL.model('us-meter', {
  name: 'Parking meter', layer: 'userspace', mount: 'floor',
  prims: [
    cyl('y', [0, 2, 0], 6, 2, 'p.dark'), cyl('y', [0, 46, 0], 2.6, 44, 'p.steel'),
    cyl('y', [0, 98, 0], 11, 12, 'p.steel', { tone: -0.03 }),
    sph([0, 110, 0], 11, 'p.steel'),
    cyl('z', [0, 100, -9.5], 7.5, 2.6, 'p.dark'),
    cyl('z', [0, 100, -11.8], 6, 0.6, 'p.paper'),
    box([-0.7, 100, -12.6], [0.7, 107, -11.8], 'p.dark'), cap([0, 100, -12.6], [-3.5, 98, -12.6], 0.5, 'p.red'),
    box([-3, 85, -11.5], [3, 91, -9], 'p.dark'), box([-0.5, 86.5, -12], [0.5, 90, -11.5], 'p.steel'),
    box([-3, 88, -12.4], [3, 90.4, -11], 'p.dark'),
    box([-10.5, 110, 4], [-6.5, 130, 6.5], 'p.red'),
  ],
});
// Swap: a steamer trunk, strapped, ready to be sent somewhere else.
PL.model('us-trunk', {
  name: 'Steamer trunk', layer: 'userspace', mount: 'floor',
  prims: (() => {
    const k = 1.5, out = [];
    for (const [x, z] of [[-30, -16], [30, -16], [-30, 16], [30, 16]]) out.push(box([(x - 3) * k, 0, (z - 3) * k], [(x + 3) * k, 5, (z + 3) * k], 'p.dark'));
    out.push(box([-36 * k, 5, -21 * k], [36 * k, 40, 21 * k], 'p.teal'));
    out.push(cyl('z', [0, 40, 0], 21 * k, 36 * k, 'p.teal', { tone: 0.04 }));
    for (const x of [-26, -9, 9, 26]) out.push(box([(x - 2) * k, 5, -21.8 * k], [(x + 2) * k, 40, -20 * k], 'p.dark'), cyl('z', [x * k, 40, 0], 21.8 * k, 2 * k, 'p.dark'));
    out.push(box([-36.6 * k, 5, -21.6 * k], [36.6 * k, 12, 21.6 * k], 'p.brass', { tone: -0.06 }));
    out.push(box([-5 * k, 30, -22.4 * k], [5 * k, 44, -20 * k], 'p.brass'), box([-4 * k, 42, -23 * k], [4 * k, 46, -20 * k], 'p.dark'));
    out.push(cap([-9 * k, 56, -22 * k], [9 * k, 56, -22 * k], 2, 'p.brass'), box([-10 * k, 50, -22.6 * k], [-8 * k, 57, -20 * k], 'p.brass'), box([8 * k, 50, -22.6 * k], [10 * k, 57, -20 * k], 'p.brass'));
    return out;
  })(),
});
// Privilege: two brass stanchions and a red velvet rope, the gap kept for those with the rights.
PL.model('us-velvet', {
  name: 'Velvet rope', layer: 'userspace', mount: 'floor',
  prims: (() => {
    const out = [];
    for (const x of [-48, 48]) out.push(cyl('y', [x, 2, 0], 10, 2, 'p.brass', { tone: -0.06 }), cyl('y', [x, 46, 0], 2.2, 42, 'p.brass'), sph([x, 90, 0], 5.6, 'p.brass', { tone: 0.06 }), cyl('y', [x, 14, 0], 3.2, 1.4, 'p.brass'));
    const pts = Array.from({ length: 9 }, (_, k) => { const u = k / 8; return [-48 + u * 96, 80 - 22 * Math.sin(Math.PI * u), 0]; });
    for (let k = 0; k < 8; k++) out.push(cap(pts[k], pts[k + 1], 3, 'p.red'));
    out.push(sph([-48, 80, -1], 3.6, 'p.brass'), sph([48, 80, -1], 3.6, 'p.brass'));
    return out;
  })(),
});
// Socket: a wall outlet a giant plug is pushed into, its cable looping down (the socket: one end of a connection).
PL.model('us-socket', {
  name: 'Wall socket and plug', layer: 'userspace', mount: 'wall',
  prims: [
    box([-34, 46, -3], [34, 134, 0], 'p.paper', { tone: -0.02 }),
    box([-32, 48, -4.2], [32, 132, -3], 'p.paper', { tone: 0.06 }),
    cyl('z', [0, 90, -4.6], 22, 1.6, 'p.steel', { tone: -0.1 }),
    cyl('z', [-16, 118, -4.4], 2.8, 0.8, 'p.dark'), cyl('z', [16, 62, -4.4], 2.8, 0.8, 'p.dark'),
    box([-26, 90, -9], [26, 130, -4], 'p.dark', { tone: 0.04 }),
    box([-20, 108, -13], [20, 128, -9], 'p.red'),
    cap([-9, 100, -9], [-9, 90, -4.6], 3, 'p.steel'), cap([9, 100, -9], [9, 90, -4.6], 3, 'p.steel'),
    cap([0, 108, -12], [0, 90, -17], 5, 'p.red', { tone: -0.06 }),
    [[0, 90, -17], [3, 70, -20], [-10, 50, -20], [-26, 40, -20], [-44, 40, -16]].map((a, k, arr) => (k ? cap(arr[k - 1], a, 3.2, 'p.dark', { tone: 0.12 }) : null)).filter(Boolean),
    cyl('z', [-48, 40, -16], 6, 4, 'p.dark', { tone: 0.2 }),
  ],
});

// ---- maps ----
// The city: the roof under the camera is the floor; the blue building's face beyond the El is the wall.
PL.maps['userspace/a'] = (P, sc) => PL.quickMap({
  label: 'the roof', horizon: 64, front: { y: 157, personPx: 40 },
  floors: [{ name: 'the tar roof', sy: [141, 158], sx: [4, 296], n: 3 }],
  walls: [{ name: 'the facade beyond the El', base: 128, sx: [186, 294], sy: [96, 124], n: 1, only: ['us-socket'] }],
});
// The train shed: the two platforms either side of the tracks.
PL.maps['userspace/b'] = (P, sc) => PL.quickMap({
  label: 'the platforms', horizon: 100, front: { y: 112, personPx: 26 },
  floors: [
    { name: 'left platform', sy: [111, 122], sx: [0, 34], n: 1 },
    { name: 'right platform', sy: [106, 117], sx: [214, 298], n: 3 },
  ],
  walls: [{ name: 'the shed wall', base: 112, sx: [236, 296], sy: [62, 100], n: 1, only: ['us-socket'] }],
});
// The courtyard: the yard's cobbles are the floor, a tenement wall faces the viewer.
PL.maps['userspace/c'] = (P, sc) => PL.quickMap({
  label: 'the yard', horizon: 110, front: { y: 167, personPx: 30 },
  floors: [{ name: 'the cobbles', sy: [148, 168], sx: [2, 298], n: 3 }],
  walls: [
    { name: 'the left block', base: 160, sx: [6, 106], sy: [100, 140], n: 1, only: ['us-socket'] },
    { name: 'the right block', base: 160, sx: [194, 294], sy: [100, 140], n: 1, only: ['us-socket'] },
  ],
});

// the avenue in depth (a3d): the street floor between the fronts; no front faces the eye, so floor props only
PL.maps['userspace/a3d'] = (P, sc) => PL.quickMap({
  label: 'the avenue', horizon: P.vy, vx: P.vx, front: { y: 160, personPx: ((160 - P.vy) * 170) / 170 * 0.42 },
  floors: [
    { name: 'the street, left of the lane', sy: [124, 168], sx: [4, 124], n: 3, only: ['us-hydrant', 'us-meter', 'us-trunk', 'us-velvet'] },
    { name: 'the street, right of the lane', sy: [124, 168], sx: [178, 296], n: 2, only: ['us-hydrant', 'us-meter', 'us-trunk', 'us-velvet'] },
  ],
});
PL.maps['userspace/a3t'] = (P, sc) => PL.maps['userspace/a3d'](P, sc); // the three.js rebuild of a3d: same camera and layout
}
{ const PL = window.PL;
// X, the mining town: the camera stands on a stone terrace (eye 1.6 m above its paving); each thumb names its visible floor in `pl`
PL.maps['userspace/x3t'] = (P) => { const fy = Math.max(...P.pl.map((r) => r.sy[1])); return PL.quickMap({ label: 'terrace paving', horizon: P.vy, vx: P.vx, front: { y: fy, personPx: (1.7 * (fy - P.vy)) / 1.6 }, floors: P.pl.map((r) => ({ name: 'terrace', sy: r.sy, sx: r.sx, n: r.n ?? 3, only: ['us-hydrant', 'us-meter', 'us-trunk', 'us-velvet'] })) }); };
}
PL.maps['userspace/y3t'] = PL.maps['userspace/x3t'];

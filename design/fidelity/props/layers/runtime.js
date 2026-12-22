// Runtime's props: five things that stand as easily on a container ship's deck as on a fairground's trodden field (the two
// versions' rooms): a tri-colour signal mast (the tri-colour marking signal), a ticket-and-tally post (bump allocator),
// a bell on a frame (the finalizer's bell), a pigeonhole rack on a wall (intern rack / hashmap) and a lantern hung from a
// boom or an eave (safepoint). Sizes are fixtures, 1 to 2 m.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const TAU_ = Math.PI * 2;

PL.ramps.runtime = {
  'p.steel': ['#000033', '#333366', '#666699', '#9999cc', '#ccccff'],
  'p.steel~w': ['#000033', '#333366', '#996633', '#cc9966', '#ffcc99'],
  'p.dark': ['#000000', '#000033', '#333366'],
  'p.red': ['#330000', '#990000', '#cc3333', '#ff6666', '#ff9999'],
  'p.amber': ['#331a00', '#996600', '#cc9933', '#ffcc33', '#ffff99'],
  'p.green': ['#003300', '#006633', '#339966', '#66cc66', '#ccffcc'],
  'p.brass': ['#000000', '#663300', '#996633', '#ffcc33', '#ffff99'],
  'p.wood': ['#000000', '#330000', '#663300', '#996633', '#cc9966'],
  'p.paper': ['#333366', '#9999cc', '#ccccff', '#ffffff'],
  'p.blue': ['#000033', '#003399', '#3366cc', '#6699ff', '#99ccff'],
  'p.glass': ['#663300', '#cc9933', '#ffcc33', '#ffff99', '#ffffff'],
};
PL.fill.runtime = 0.45;

// Tri-colour marking: a signal mast with three lamps, one lit on each pass (white, grey, black in the collector).
PL.model('rt-signal', {
  name: 'Tri-colour signal mast', layer: 'runtime', mount: 'floor',
  prims: [
    cyl('y', [0, 4, 0], 16, 4, 'p.steel', { tone: -0.1 }),
    cyl('y', [0, 80, 0], 5, 76, 'p.steel'),
    box([-15, 150, -12], [15, 262, 12], 'p.dark'),
    cyl('z', [0, 238, -12.4], 10.5, 0.8, 'p.red'), cyl('z', [0, 206, -12.4], 10.5, 0.8, 'p.amber'), cyl('z', [0, 174, -12.4], 10.5, 0.8, 'p.green'),
    [238, 206, 174].map((y) => box([-13, y + 9, -20], [13, y + 12, -11], 'p.dark', { tone: 0.12 })),
    box([-3, 262, -3], [3, 276, 3], 'p.steel'),
    cap([0, 100, -5], [0, 100, -12], 1, 'p.steel'), box([-10, 96, -14], [10, 104, -11], 'p.steel'),
  ],
});
// Bump allocator: a ticket-and-tally post, the next ticket already out of the slot, a counter on its face.
PL.model('rt-ticket', {
  name: 'Ticket and tally post', layer: 'runtime', mount: 'floor',
  prims: [
    box([-24, 0, -18], [24, 8, 18], 'p.dark'),
    box([-20, 8, -15], [20, 118, 15], 'p.red', { tone: -0.04 }),
    box([-22, 118, -17], [22, 126, 17], 'p.red', { tone: 0.08 }),
    box([-14, 88, -15.6], [14, 108, -15], 'p.paper', {
      tex(p) { // the counter: dark digit blocks
        const c = Math.floor((p[0] + 14) / 4.7), f = ((p[0] + 14) / 4.7) % 1;
        return f > 0.2 && f < 0.8 && p[1] > 92 && p[1] < 104 && hash2(c, 5) > 0.15 ? { m: 'p.dark' } : null;
      },
    }),
    box([-12, 54, -16], [12, 62, -14], 'p.dark'),
    box([-9, 28, -22], [9, 58, -15], 'p.paper', { tone: -0.05, tex: (p) => (Math.floor(p[1] / 5) % 3 === 0 ? { t: -0.18 } : null) }),
    cyl('z', [0, 92, 20], 22, 10, 'p.brass', { tone: -0.02 }),
    box([-16, 76, -22], [-4, 84, -15.6], 'p.brass'),
  ],
});
// Finalizer: a bell on a frame, rung once its object has gone.
PL.model('rt-bell', {
  name: 'Bell on a frame', layer: 'runtime', mount: 'floor',
  prims: [
    [-1, 1].map((s) => [cap([s * 34, 0, -12], [s * 7, 178, 0], 3.4, 'p.wood'), cap([s * 34, 0, 12], [s * 7, 178, 0], 3.4, 'p.wood')]),
    cap([-34, 176, 0], [34, 176, 0], 3.6, 'p.wood', { tone: 0.06 }),
    cyl('y', [0, 150, 0], 3.2, 14, 'p.steel'),
    cyl('y', [0, 140, 0], 15, 4, 'p.brass'),
    cyl('y', [0, 126, 0], 20, 10, 'p.brass'), cyl('y', [0, 112, 0], 26, 4, 'p.brass', { tone: -0.08 }),
    sph([0, 104, 0], 5, 'p.steel'), cap([0, 108, 0], [0, 84, 0], 1.2, 'p.steel'), sph([0, 82, 0], 4.5, 'p.steel'),
    cap([6, 178, 0], [10, 150, -2], 1.2, 'p.paper'), sph([10, 148, -2], 3, 'p.red'),
  ],
});
// Intern rack / hashmap: a wall rack of pigeonholes, one parcel per bucket in most.
PL.model('rt-rack', {
  name: 'Pigeonhole rack', layer: 'runtime', mount: 'wall',
  prims: (() => {
    const out = [box([-48, 0, -2], [48, 72, 0], 'p.dark')];
    for (let i = 0; i <= 4; i++) out.push(box([-48 + i * 22.5 - 1.8, 0, -16], [-48 + i * 22.5 + 1.8, 72, 0], 'p.wood'));
    for (let j = 0; j <= 3; j++) out.push(box([-48, j * 23.5 - 1.8, -16], [48, j * 23.5 + 1.8, 0], 'p.wood', { tone: 0.05 }));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) if (hash2(i * 3 + j, 21) > 0.25)
      out.push(box([-48 + i * 22.5 + 4, j * 23.5 + 2, -13], [-48 + i * 22.5 + 18, j * 23.5 + 7 + hash2(i, j) * 9, -3], ['p.paper', 'p.blue', 'p.red', 'p.amber'][(i + j * 2) % 4]));
    return out;
  })(),
});
// Safepoint: a storm lantern on a chain, hung where the whole yard can see it stop.
PL.model('rt-lantern', {
  name: 'Hung storm lantern', layer: 'runtime', mount: 'hang',
  prims: [
    Array.from({ length: 5 }, (_, k) => cap([k % 2 ? 1.2 : -1.2, -k * 6, 0], [k % 2 ? -1.2 : 1.2, -k * 6 - 6.5, 0], 0.9, 'p.steel')),
    ring('z', [0, -36, 0], 9, 1.3, 'p.steel', 10, 0, Math.PI),
    cyl('y', [0, -39, 0], 10, 2, 'p.steel'), cyl('y', [0, -43.5, 0], 5, 3, 'p.steel'),
    cyl('y', [0, -62, 0], 9, 16, 'p.glass', { tone: 0.12 }),
    [[-9, -9], [9, -9], [-9, 9], [9, 9]].map(([x, z]) => cap([x * 0.95, -46, z * 0.95], [x * 0.95, -78, z * 0.95], 1, 'p.dark')),
    ring('y', [0, -62, 0], 9.6, 0.9, 'p.dark', 10),
    cyl('y', [0, -80, 0], 11, 2.2, 'p.steel'),
  ],
});

// Container port, the picked shot: the hull's lip is the deck; the hull's flank is a wall; a raised boom is the rail.
PL.maps['runtime/a'] = (P, sc) => PL.quickMap({
  label: 'container port', horizon: 90, front: { y: 108, personPx: 30 },
  floors: [{ name: 'the deck edge', sy: [101, 108], sx: [8, 298], n: 3 }],
  walls: [{ name: 'the hull', base: 110, sx: [14, 296], sy: [105, 117], n: 1, only: ['rt-rack'] }],
  hangs: [{ name: 'a raised boom', base: 114, sx: [30, 76], y: 53, n: 1, only: ['rt-lantern'] }],
});
// Steam gallopers: the trodden field is the floor; the booth's curtain is a wall; its eave is the rail.
PL.maps['runtime/b'] = (P, sc) => PL.quickMap({
  label: 'night fair', horizon: 80, front: { y: 165, personPx: 40 },
  floors: [{ name: 'the trodden field', sy: [138, 168], sx: [2, 298], n: 3 }],
  walls: [{ name: 'the booth front', base: 131, sx: [8, 112], sy: [80, 126], n: 1, only: ['rt-rack'] }],
  hangs: [{ name: 'the booth eave', base: 152, sx: [10, 110], y: 72, n: 1, only: ['rt-lantern'] }],
});

// the port in depth (a3d): the wet quay under the eye; no wall faces the eye and no rail is in frame, so floor props only
PL.maps['runtime/a3d'] = (P, sc) => PL.quickMap({
  label: 'the quay', horizon: P.vy, vx: P.vx, front: { y: 160, personPx: ((160 - P.vy) * 170) / 170 * 0.55 },
  floors: [
    { name: 'the quay, left of the lane', sy: [118, 168], sx: [4, 124], n: 3, only: ['rt-signal', 'rt-ticket', 'rt-bell'] },
    { name: 'the quay, right of the lane', sy: [118, 168], sx: [176, 296], n: 2, only: ['rt-signal', 'rt-ticket', 'rt-bell'] },
  ],
});
PL.maps['runtime/a3t'] = (P, sc) => PL.maps['runtime/a3d'](P, sc); // the three.js rebuild of a3d: same camera and layout
}

// x3t (round 8, the sorting house and the tailings heap): the bank, gallery boards or yard at each thumb; the thumb's floors say where
{
const PL = window.PL;
PL.maps['runtime/x3t'] = (P, sc) => PL.quickMap({ label: 'the works', horizon: P.vy, vx: P.vx, front: { y: 160, personPx: (1.7 * (160 - P.vy)) / (P.eyeFloor ?? P.eye) }, floors: P.floors });
}
PL.maps['runtime/y3t'] = PL.maps['runtime/x3t'];
PL.maps['runtime/z3t'] = PL.maps['runtime/x3t'];

PL.maps['runtime/z4-3t'] = PL.maps['runtime/x3t'];

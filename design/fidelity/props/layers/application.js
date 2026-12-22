// Application's props: five big desk-and-office things set down in the wallpaper meadow (the layer's own game props:
// trash, clipboard, calendar, toaster, mail), sized about twice life so they read at 15-30 px. All stand on the ground;
// the meadow has no wall or rail, so there is no wall or hung prop here. a2 and a3 share a's hills.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const TAU_ = Math.PI * 2;

PL.ramps.application = {
  'p.wire': ['#101a2c', '#34506e', '#6f93b0', '#b8d4e6', '#f2fbff'],
  'p.dark': ['#06080f', '#1a2236', '#34405a'],
  'p.paper': ['#7f86a0', '#bcc2d6', '#f2f2f8', '#ffffff'],
  'p.red': ['#3a0a12', '#a01a2a', '#e03a44', '#ff8a80', '#ffd9d2'],
  'p.wood': ['#2c1608', '#6e3c18', '#b8742f', '#e8a85a', '#ffd89a'],
  'p.chrome': ['#1c2236', '#58607e', '#a8b0cc', '#e8edf8', '#ffffff'],
  'p.toast': ['#3a1c08', '#8a4a18', '#d29040', '#f6cf86', '#fff0c0'],
  'p.blue': ['#0a1640', '#1b3f9c', '#3b7ad8', '#8cbcff', '#e0eeff'],
  'p.green': ['#0a2a14', '#1c6a30', '#48b050', '#9fe08a', '#e4ffd0'],
  'p.brass': ['#2c1c04', '#7a5a10', '#c89a24', '#f6d65a', '#fff6b0'],
};
PL.fill.application = 0.4;

// Trash: a wire waste bin, paper balls heaped in its mouth.
PL.model('ap-trash', {
  name: 'Wire waste bin', layer: 'application', mount: 'floor',
  prims: [
    cyl('y', [0, 1.5, 0], 21, 1.5, 'p.dark'),
    cyl('y', [0, 38, 0], 19, 36, 'p.wire', {
      tex(p) { // wire mesh: bright wires, dark gaps
        const a = (Math.atan2(p[2], p[0]) / TAU_ * 16 % 1 + 1) % 1, v = (p[1] / 9) % 1;
        return a < 0.28 || v < 0.22 ? null : { m: 'p.dark' };
      },
    }),
    ring('y', [0, 75, 0], 19.5, 2, 'p.wire', 16),
    ring('y', [0, 3, 0], 19.5, 1.8, 'p.wire', 16),
    sph([-6, 78, 3], 9, 'p.paper'), sph([8, 77, -4], 8, 'p.paper', { tone: -0.06 }), sph([1, 85, 0], 8.5, 'p.paper', { tone: 0.04 }),
    sph([13, 72, 6], 6, 'p.paper', { tone: -0.1 }),
  ],
});
// Clipboard: a giant one on an easel, its page ticked down the margin.
PL.model('ap-clipboard', {
  name: 'Clipboard on an easel', layer: 'application', mount: 'floor',
  prims: [
    cap([-24, 60, 3], [-38, 0, 16], 2.2, 'p.wood'), cap([24, 60, 3], [38, 0, 16], 2.2, 'p.wood'), cap([0, 112, 5], [0, 0, 50], 2.2, 'p.wood'),
    box([-30, 66, -4], [30, 70, 1], 'p.wood', { tone: -0.1 }),
    box([-31, 72, -5], [31, 160, 0], 'p.wood'),
    box([-26, 76, -6], [26, 150, -5], 'p.paper', {
      tex(p) { // ticked rows: a green tick box, then a line of text
        const row = Math.floor((150 - p[1]) / 9.2), f = ((150 - p[1]) / 9.2) % 1;
        if (row < 0 || row > 7 || f < 0.25) return null;
        if (p[0] > -22 && p[0] < -16) return { m: hash2(row, 4) > 0.3 ? 'p.green' : 'p.dark' };
        if (p[0] > -11 && p[0] < 22 - hash2(row, 9) * 14) return { m: 'p.dark' };
        return null;
      },
    }),
    box([-10, 148, -9], [10, 164, -4], 'p.chrome'), box([-6, 160, -10], [6, 166, -8], 'p.chrome', { tone: 0.08 }),
  ],
});
// Calendar: a tear-off page-a-day calendar on a post, the binding at the top.
PL.model('ap-calendar', {
  name: 'Tear-off calendar', layer: 'application', mount: 'floor',
  prims: [
    box([-20, 0, -14], [20, 5, 14], 'p.dark'), cyl('y', [0, 52, 0], 4, 47, 'p.wood'),
    box([-34, 100, -3], [34, 172, 3], 'p.dark', { tone: 0.1 }),
    box([-32, 100, -5.5], [32, 170, -3], 'p.paper', {
      tex(p) {
        if (p[1] > 146) return { m: 'p.red' };
        const c = Math.floor((p[0] + 29) / 8.3), r = Math.floor((144 - p[1]) / 8.4);
        if (c < 0 || c > 6 || r < 0 || r > 4) return null;
        const fx = (p[0] + 29) / 8.3 % 1, fy = (144 - p[1]) / 8.4 % 1;
        return fx > 0.2 && fx < 0.75 && fy > 0.25 && fy < 0.7 && hash2(c, r + 2) > 0.1 ? { m: c === 6 || c === 0 ? 'p.red' : 'p.dark' } : null;
      },
    }),
    [-24, -12, 0, 12, 24].map((x) => cyl('z', [x, 170, -4.4], 2.4, 3.2, 'p.chrome')),
  ],
});
// Toaster: chrome, two slices up, its lever down on the side.
PL.model('ap-toaster', {
  name: 'Toaster', layer: 'application', mount: 'floor',
  prims: [
    [-22, 22].flatMap((x) => [-12, 12].map((z) => sph([x, 2.5, z], 2.5, 'p.dark'))),
    box([-30, 5, -17], [30, 40, 17], 'p.chrome', {
      tex(p, n) { return n[2] < -0.5 && p[1] > 28 && p[1] < 31 ? { t: -0.18 } : null; },
    }),
    box([-26, 40, -11], [26, 42, 11], 'p.dark'),
    box([-23, 38, -3.4], [-7, 62, 3.4], 'p.toast'), box([7, 38, -3.4], [23, 62, 3.4], 'p.toast', { tone: -0.05 }),
    box([-21, 52, -3.6], [-9, 60, -3.3], 'p.toast', { tone: 0.12 }),
    box([30, 14, -2.5], [35, 18, 2.5], 'p.dark'), box([34, 11, -3], [37, 21, 3], 'p.chrome'),
    sph([-14, 24, -17], 3.6, 'p.dark'), sph([14, 24, -17], 3.6, 'p.red'),
  ],
});
// Mail: a post box on a post, its flag up and a letter caught in the slot.
PL.model('ap-mail', {
  name: 'Post box', layer: 'application', mount: 'floor',
  prims: [
    cyl('y', [0, 1.5, 0], 12, 1.5, 'p.dark'), box([-5, 0, -5], [5, 70, 5], 'p.wood'),
    box([-24, 70, -17], [24, 104, 17], 'p.blue'),
    cyl('z', [0, 104, 0], 24, 17, 'p.blue'),
    box([-17, 78, -17.6], [17, 82.5, -17], 'p.dark'),
    box([-11, 80, -19], [11, 90, -17.6], 'p.paper', { tone: -0.04 }),
    cyl('z', [0, 112, -17.4], 7, 0.4, 'p.brass'),
    box([24, 80, -2], [27, 114, 2], 'p.chrome'), box([27, 106, -3], [44, 118, 3], 'p.red'),
  ],
});

PL.maps['application/a'] = (P, sc) => PL.quickMap({
  label: 'wallpaper hills', horizon: 80, front: { y: 158, personPx: 78 },
  floors: [
    { name: 'the meadow and its tracks', sy: [106, 158], sx: [2, 190], n: 3 },
    { name: 'the green hill', sy: [128, 158], sx: [214, 296], n: 2 },
  ],
});
PL.sameMap('application/a2', 'application/a');
PL.sameMap('application/a3', 'application/a');

// the wallpaper in depth (a3d): the meadow beside the road, left and right of it; the ground is the land's floor
PL.maps['application/a3d'] = (P, sc) => PL.quickMap({
  label: 'the road and its meadow', horizon: P.hor, front: { y: 158, personPx: ((158 - P.hor) * 170) / 170 },
  floors: [
    { name: 'the verge and meadow, left', sy: [112, 158], sx: [2, 124], n: 3 },
    { name: 'the meadow, right', sy: [118, 158], sx: [176, 296], n: 2 },
  ],
});
}
PL.maps['application/a3t'] = (P, sc) => PL.maps['application/a3d'](P, sc);

// x3t (round 8, the alpine station): one map for all shots; [vy, eye, top row of the paved ground band]
{
const XS = { station: [92, 1.7, 124], street: [88, 1.7, 122], platform: [94, 1.4, 134], cabins: [128, 1.7, 146], kiosks: [90, 1.7, 124] };
PL.maps['application/x3t'] = (P, sc) => {
  const q = XS[P.s]; if (!q) throw new Error('application/x3t: no props map for shot ' + P.s);
  const [vy, eye, top] = q;
  return PL.quickMap({ label: 'the paving, ' + P.s, horizon: vy, front: { y: 166, personPx: ((166 - vy) * 1.7) / eye }, floors: [{ name: 'the paving', sy: [top, 166], sx: [6, 294], n: 3 }] });
};
PL.maps['application/y3t'] = PL.maps['application/x3t'];
}
window.PL.maps['application/z3t'] = window.PL.maps['application/x3t'];
window.PL.maps['application/z4-3t'] = window.PL.maps['application/x3t'];

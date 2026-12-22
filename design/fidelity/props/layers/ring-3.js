// Ring -3 (the hidden management engine), one bit: props from its own game set (src/layers/ring-3.ts): the chip
// (r3-bga, the engine's own silicon), the mailbox (r3-mailbox, the one slot the host may post to), the capacitor
// (r3-capbank), the thermometer (r3-thermal, on a wall) and the probe (r3-probe). Black and
// white only: every form is white, its details are black gaps, and the 1 px black outline carries it on a white
// ground; on a black ground it is a white form (docs/research/one-bit-pixel-art.md: flat masses, 1 px gaps, no tone).
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const Wt = '#ffffff', Bk = '#000000', TAU_ = Math.PI * 2;
PL.ramps['ring-3'] = { 'p.w': [Wt, Wt], 'p.k': [Bk, Bk] };
PL.fill['ring-3'] = 0.5;
const K = { m: 'p.k' };

// The chip: a dual-in-line package standing on its legs like a stone, a dimple at pin 1, three printed lines.
PL.model('r3-bga', {
  name: 'Chip on its legs', layer: 'ring-3', mount: 'floor',
  prims: [
    box([-22, 9, -6], [22, 58, 6], 'p.w', {
      tex(p, n) {
        if (n[2] > -0.5) return null;
        if (Math.hypot(p[0] + 14, p[1] - 51) < 3.8) return K;                                             // pin 1
        if (p[1] > 34 && p[1] < 38 && Math.abs(p[0]) < 15) return K;
        if (p[1] > 25 && p[1] < 29 && p[0] > -15 && p[0] < 6) return K;
        if (p[1] > 16 && p[1] < 20 && Math.abs(p[0]) < 15) return K;
        return null;
      },
    }),
    [-17, -6, 6, 17].map((x) => box([x - 3, 0, -3], [x + 3, 10, 3], 'p.w')),
  ],
});

// The mailbox: a round-fronted box on a post, the slot black, the flag up (the engine has mail for the host).
PL.model('r3-mailbox', {
  name: 'Mailbox, flag up', layer: 'ring-3', mount: 'floor',
  prims: [
    box([-4, 0, -4], [4, 46, 4], 'p.w'),
    box([-12, 0, -12], [12, 4, 12], 'p.w'),
    cyl('z', [0, 62, 0], 18, 24, 'p.w', { tex: (p, n) => (n[2] < -0.5 && p[1] > 58 && p[1] < 63 && Math.abs(p[0]) < 11 ? K : null) }),
    box([-22, 44, -24], [22, 62, 24], 'p.w'),
    box([18, 64, -3], [21, 92, 3], 'p.w'), box([21, 82, -3], [34, 92, 3], 'p.w', { tex: (p, n) => (n[2] < -0.5 && p[0] > 24 && p[0] < 31 && p[1] > 85 && p[1] < 89 ? K : null) }),
  ],
});

// The capacitor bank: two electrolytic cans, the stripe of the minus side black, a cross cut in the top.
{
  const can = (x, h, r) => [
    cyl('y', [x, h / 2, 0], r, h / 2, 'p.w', {
      tex(p, n) {
        if (n[1] > 0.5) return Math.abs(p[0] - x) < 1.6 || Math.abs(p[2]) < 1.6 ? K : null;
        if (p[2] < 0 && p[0] - x > r * 0.35 && p[0] - x < r * 0.75) return K;                             // the minus stripe
        if (p[1] > h * 0.28 && p[1] < h * 0.34) return K;                                                     // the seam
        return null;
      },
    }),
    cyl('y', [x, 1, 0], r + 1.2, 1, 'p.w'),
  ];
  PL.model('r3-capbank', { name: 'Capacitor bank', layer: 'ring-3', mount: 'floor', prims: [can(-12, 42, 11), can(13, 30, 10)] });
}

// The thermometer: a wall plaque, a bulb at the foot, the slot of the tube black, ticks to the left.
PL.model('r3-thermal', {
  name: 'Wall thermometer', layer: 'ring-3', mount: 'wall',
  prims: [
    box([-10, 4, -2.5], [10, 78, 0], 'p.w', {
      tex(p, n) {
        if (n[2] > -0.5) return null;
        if (Math.abs(p[0] - 2) < 1.8 && p[1] > 22 && p[1] < 66) return K;
        if (p[0] < -3 && p[0] > -8 && p[1] > 24 && ((p[1] - 24) % 7) < 1.8 && p[1] < 66) return K;
        return null;
      },
    }),
    sph([2, 15, -4], 8, 'p.w', { tex: (p, n) => (Math.hypot(p[0] - 2, p[1] - 15) < 3 && n[2] < -0.5 ? K : null) }),
  ],
});

// The probe: a test probe on a tripod, its needle down on the board, banded handle, a loop of lead.
PL.model('r3-probe', {
  name: 'Probe on a tripod', layer: 'ring-3', mount: 'floor',
  prims: [
    [0, 1, 2].map((k) => cap([0, 62, 0], [Math.cos(k * TAU_ / 3 + 1.1) * 24, 1.5, Math.sin(k * TAU_ / 3 + 1.1) * 24], 2.4, 'p.w')),
    cap([0, 4, 0], [0, 46, 0], 1.8, 'p.w'),
    cyl('y', [0, 70, 0], 5.5, 22, 'p.w', { tex: (p, n) => (n[2] < -0.3 && ((p[1] - 52) % 12) < 3.2 && p[1] > 52 && p[1] < 86 ? K : null) }),
    ring('x', [0, 98, 0], 9, 1.8, 'p.w', 10, 0, Math.PI),
  ],
});

// ---- maps -------------------------------------------------------------------------------------------------------------
// Props stand on a line the scene draws: b/b2 the foreground shore (added to b's paint), d three ice floes on the
// waterline (added to d), e the white road, f the surface line beside the hoist house (f's keep-out narrowed to the
// headframe side). `onLine` puts one prop on each given screen point (sx, sy) of that line.
const onLine = (o, pts, label, s = 1) => {
  const m = PL.quickMap({ ...o, label, floors: [{ sy: [o.front.y - 4, o.front.y], sx: [0, 300] }] }), E = m.regions[0].Y, f = m.cam.f;
  m.regions = [{ kind: 'slots', name: label, ordered: true, yaw: 0, n: pts.length, pts: pts.map(([sx, sy]) => { const Z = (f * E) / (sy - o.horizon); return [((sx - m.cam.vx) * Z) / f, E, Z]; }) }];
  return { ...m, s };
};
PL.maps['ring-3/b'] = () => ({ ...PL.quickMap({
  horizon: 60, label: 'lighthouse', front: { y: 166, personPx: 90 },
  floors: [
    { name: 'shore, left', sy: [153, 160], sx: [4, 124], n: 3 },
    { name: 'shore, right', sy: [153, 160], sx: [176, 296], n: 3 },
  ],
}), s: 0.6 });
PL.sameMap('ring-3/b2', 'ring-3/b');
PL.maps['ring-3/d'] = () => onLine({ horizon: 20, front: { y: 56, personPx: 36 } }, [[8, 53], [120, 53], [180, 53], [194, 53]], 'ice floes', 1.1);
PL.maps['ring-3/e'] = () => onLine({ horizon: 60, front: { y: 168, personPx: 80 } }, [[40, 167], [72, 163.5], [100, 160], [88, 153], [68, 150.5]], 'the road', 0.55);
PL.maps['ring-3/f'] = () => onLine({ horizon: 10, front: { y: 44, personPx: 54 } }, [[224, 40], [252, 40], [268, 40], [284, 40]], 'the surface', 0.6);
// B in depth: vx 215, vy 88, f 105, eye 1.6 m: a 170 cm person at floor y 166 is 83 px tall. The ground is the headland
// either side of the path; the boulders, the tower, the cottage and the beam are keep-outs.
PL.maps['ring-3/b3d'] = () => ({
  ...PL.quickMap({
    vx: 215, horizon: 88, label: 'lighthouse in depth', front: { y: 166, personPx: 83 },
    floors: [{ name: 'headland, left', sy: [112, 166], sx: [4, 124], n: 3 }, { name: 'headland, right', sy: [118, 166], sx: [176, 296], n: 3 }],
  }), s: 0.8,
});
PL.maps['ring-3/b3t'] = (P, sc) => PL.maps['ring-3/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
// c3d / c3t: the lighthouse on a rock outcrop on a sandy seabed (eye 1.6 m). The sand runs everywhere, so the floors are simply the ground rows
// left and right of the cursor lane (x 128-172); built from the shot's own camera so every thumb seats props.
PL.maps['ring-3/c3d'] = (P, sc) => {
  const vy = P.vy ?? 100, vx = P.vx ?? 215, f = P.f ?? 105, k = f / 105;
  const y1 = Math.min(166, vy + 70 * k), y0 = Math.max(vy + 8 * k, Math.min(vy + 22 * k, y1 - 10));
  const floors = [{ name: 'seabed, left', sy: [y0, y1], sx: [4, 124], n: 3 }, { name: 'seabed, right', sy: [y0, y1], sx: [176, 296], n: 3 }];
  return { ...PL.quickMap({ vx, horizon: vy, label: 'lighthouse on the seabed', front: { y: y1, personPx: (1.7 * (y1 - vy)) / 1.6 }, floors }), s: 0.8 * Math.min(1, Math.max(0.5, k)) };
};
PL.maps['ring-3/c3t'] = (P, sc) => PL.maps['ring-3/c3d'](P, sc);
}
{
const PL = window.PL;
// ring-3/x3t (X, the underground sea): the camera and ground are each thumb's own (`fl`: the screen rows and columns of
// the rock shelf or islet or gallery floor a prop may stand on, `pp`: how tall a person is in pixels at the shelf's front).
PL.maps['ring-3/x3t'] = (P, sc) => { const fl = P.fl ?? [150, 168, 20, 120]; return PL.quickMap({ horizon: P.vy ?? 98, vx: P.vx ?? 215, front: { y: fl[1], personPx: P.pp ?? 70 }, label: 'the rock shelf', floors: [{ sy: [fl[0], fl[1]], sx: [fl[2], fl[3]], n: 4 }, { sy: [fl[0], fl[1]], sx: [Math.max(fl[3], 176), 292], n: 3 }] }); };
}
PL.maps['ring-3/y3t'] = PL.maps['ring-3/x3t'];
PL.maps['ring-3/z3t'] = PL.maps['ring-3/x3t'];
PL.maps['ring-3/z4-3t'] = PL.maps['ring-3/x3t'];
PL.maps['ring-3/z5-3t'] = PL.maps['ring-3/x3t'];
PL.maps['ring-3/z6-3t'] = PL.maps['ring-3/x3t'];

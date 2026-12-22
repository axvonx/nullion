// Kernel, block layer: a stencilled bio crate, a bung in a drain, a tag board, a bio guillotine, a throttling valve.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K, TAU_ = Math.PI * 2;
// cga16 as muted ramps (palettes.js, cga16-muted)
PL.ramps['kernel-block'] = spCga({
  'p.wood': ['#000000', '#aa5500', '#aa5500', '#ffff55', '#ffffff'],
  'p.iron': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.red': ['#000000', '#aa0000', '#ff5555', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.paper': ['#555555', '#aaaaaa', '#ffffff', '#ffffff'],
  'p.brass': ['#000000', '#aa5500', '#ffff55', '#ffffff'],
});
PL.fill['kernel-block'] = 0.42;
PL.model('kb-bio', { name: 'Bio crate', layer: 'kernel-block', mount: 'floor', prims: [
  box([-22, 0, -16], [22, 34, 16], 'p.wood', { tex(p, n) {
    if (n[2] > -0.5) return null;
    if (Math.abs(p[1] - 17) < 1.6) return { m: 'p.dark' };
    if (Math.abs(p[0]) < 11 && p[1] > 22 && p[1] < 25) return { m: 'p.dark' };
    if (p[1] < 3 || p[1] > 31 || Math.abs(p[0]) > 19.5) return { m: 'p.brass' };
    return null; } }),
  box([-6, 7, -17], [6, 12, -16], 'p.paper'),
] });
PL.model('kb-plug', { name: 'Plug in a drain', layer: 'kernel-block', mount: 'floor', prims: [
  cyl('y', [0, 2, 0], 24, 2, 'p.iron'), cyl('y', [0, 12, 0], 14, 10, 'p.iron', { tone: -0.06 }),
  cyl('y', [0, 28, 0], 10, 6, 'p.dark'), cyl('y', [0, 34, 0], 6, 6, 'p.red'), cap([-12, 40, 0], [12, 40, 0], 2, 'p.iron'),
] });
PL.model('kb-tags', { name: 'Tag board', layer: 'kernel-block', mount: 'wall', prims: [
  box([-20, 6, -1.5], [20, 36, 0], 'p.wood'),
  [0, 1].flatMap((r) => [0, 1, 2, 3].map((k) => [sph([-14 + k * 9.3, 14 + r * 12, -2], 0.9, 'p.brass'), box([-17 + k * 9.3, 6 + r * 12, -3], [-11 + k * 9.3, 13.5 + r * 12, -2.2], (r * 4 + k) % 3 === 2 ? 'p.red' : 'p.paper')])),
] });
PL.model('kb-split', { name: 'Bio guillotine', layer: 'kernel-block', mount: 'floor', prims: [
  box([-26, 0, -14], [26, 8, 14], 'p.iron'), box([-24, 8, -3], [-20, 70, 3], 'p.iron'), box([20, 8, -3], [24, 70, 3], 'p.iron'),
  box([-24, 64, -4], [24, 70, 4], 'p.iron'), prism('z', [[-22, 40], [22, 34], [22, 38], [-22, 44]], -2, 2, 'p.paper'),
  box([-14, 8, -6], [-2, 22, 6], 'p.wood'), box([2, 8, -6], [14, 22, 6], 'p.wood'),
] });
PL.model('kb-valve', { name: 'Throttle valve', layer: 'kernel-block', mount: 'floor', prims: [
  cyl('x', [0, 14, 0], 6, 30, 'p.iron'), cyl('y', [0, 30, 0], 4, 14, 'p.iron'),
  ring('y', [0, 46, 0], 14, 2, 'p.red', 14), cap([-14, 46, 0], [14, 46, 0], 1.2, 'p.red'), cap([0, 46, -14], [0, 46, 14], 1.2, 'p.red'),
  cyl('z', [14, 40, -8], 9, 3, 'p.paper'), ring('z', [14, 40, -10], 9, 1.2, 'p.iron', 14), cap([14, 40, -10.5], [18, 44, -10.5], 0.7, 'p.red'),
  [-14, 14].map((x) => cyl('y', [x, 2, 0], 6, 4, 'p.iron')),
] });
PL.maps['kernel-block/a'] = (P, sc) => PL.quickMap({ label: 'snow in front of the station', horizon: 100, front: { y: 160, personPx: 58 },
  floors: [{ sy: [142, 168], sx: [4, 96], n: 3, yaw: 30 }, { sy: [150, 168], sx: [214, 246], n: 1, yaw: -30 }] });
PL.maps['kernel-block/b'] = (P, sc) => PL.quickMap({ label: 'the yard', horizon: 80, front: { y: 164, personPx: 62 },
  floors: [{ sy: [158, 169], sx: [4, 124], n: 3, yaw: 50 }] });
PL.maps['kernel-block/b3d'] = (P, sc) => PL.quickMap({ label: 'on the jetty', horizon: 82, front: { y: 152, personPx: 78 },
  floors: [{ sy: [142, 169], sx: [4, 125], n: 3, yaw: 40 }, { sy: [142, 169], sx: [175, 296], n: 3, yaw: -30 }] });
PL.maps['kernel-block/b3t'] = (P, sc) => PL.maps['kernel-block/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
}
// c3d/c3t, the cargo hold: eye 1.7 m (a person's height, so personPx = y - horizon), the floor clear left of the hatch and between hatch and lane
{ const PL = window.PL, hold = (P = {}) => { const vy = P.vy ?? 72, vx = P.vx ?? 95, m = (a, b) => (P.flip ? [300 - b, 300 - a] : [a, b]);
    return PL.quickMap({ label: 'the hold floor', horizon: vy, vx: P.flip ? 300 - vx : vx, front: { y: 160, personPx: (160 - vy) * 1.7 / 2.6 }, // eye 2.6 m: a 1.7 m person at the floor line y 160
      floors: [{ sy: [Math.max(vy + 40, 112), 169], sx: m(2, 40), n: 3, yaw: 25 }, { sy: [161, 169], sx: m(36, 126), n: 2, yaw: -10 }] }); }; // left of the well, and the strip of deck before its near edge
  PL.maps['kernel-block/c3d'] = (P, sc) => hold(P);
  PL.maps['kernel-block/c3t'] = (P, sc) => hold(P); // the three.js rebuild of c3d: same camera and layout
}
// d3d/d3t, the hold from above: a pitched camera 58 degrees down, eye 8 m up, so a person is about 20 px tall over the whole floor (a horizon far above the frame keeps the scale flat); props stand on the clear floor at the lower left, beside the heap-free side of the lanes
{ const PL = window.PL, above = (P = {}) => { // the clear floor patch at the lower left (world x -4.2..-1.2, z 0.4..3.9), projected through THIS shot's camera, so every thumb seats props
    const lib = SCENES['kernel-block/d3d'].lib, G = lib.geom(P), pr = (X, Y, Z) => lib.proj(G, X, Y, Z), cl = (v, a, b) => Math.max(a, Math.min(b, v));
    const cs = [[-4.2, 0.4], [-1.2, 0.4], [-4.2, 3.9], [-1.2, 3.9]].map(([X, Z]) => pr(X, 0, Z)), xs = cs.map((c) => c[0]), ys = cs.map((c) => c[1]);
    const cap = Math.min(168, pr(0, lib.YD + lib.COH, lib.HZ0)[1] - 4); // the near coaming hides the floor below this screen row
    let x0 = cl(Math.min(...xs), 4, 296), x1 = cl(Math.max(...xs), 4, 296), y0 = cl(Math.min(...ys), 4, cap - 8), y1 = cl(Math.max(...ys), y0 + 8, cap);
    if (x1 - x0 < 24) { x0 = cl(x0 - 12, 4, 270); x1 = x0 + 28; }
    let cz = 2.1, best = 1e9; for (let z = 0.4; z <= 3.9; z += 0.1) { const d = Math.abs(pr(-2.7, 0, z)[1] - (y0 + y1) / 2); if (d < best) { best = d; cz = z; } }
    const cx = -2.7, foot = pr(cx, 0, cz), head = pr(cx, 1.7, cz), personPx = Math.max(21, foot[1] - head[1]), fy = cl(foot[1], y0 + 2, y1);
    return PL.quickMap({ label: 'the hold floor, lower left', horizon: fy - 25.7 * personPx, vx: 150, front: { y: fy, personPx },
      floors: [{ sy: [y0, y1], sx: [x0, x1], n: 5, yaw: 20 }] }); };
  PL.maps['kernel-block/d3d'] = (P, sc) => above(P);
  PL.maps['kernel-block/d3t'] = (P, sc) => above(P); // the three.js rebuild of d3d: same camera and layout
}

// x3t, version X (the descent): the floor zones that stay clear (world metres [x0, x1, z0, z1]); for each shot the map looks for the 3.2 x 2.2 m patch (or, failing that, 2.4 x 1.6) inside them
// that this shot's camera shows best (all four corners on screen, clear of the cursor lane), and measures a person's height at its middle (the horizon follows from how deep the patch is on screen)
{ const PL = window.PL, cl = (v, a, b) => Math.max(a, Math.min(b, v)), ZONES = [[-9, -0.5, 2, 12], [5.5, 12, 1, 6.2]];
  PL.maps['kernel-block/x3t'] = (P = {}, sc) => {
    const S = SCENES['kernel-block/x3t']; let L = null, Rr = null;
    for (const [pw, pd, minW, minH] of [[3.2, 2.2, 40, 14], [2.4, 1.6, 22, 8]]) {
      for (const [a, b, c, d] of ZONES) for (let x = a; x <= b - pw + 1e-6; x += 0.4) for (let z = c; z <= d - pd + 1e-6; z += 0.4) {
        const cs = [[x, z], [x + pw, z], [x, z + pd], [x + pw, z + pd]].map(([X, Z]) => S.proj(P, X, 0, Z)), xs = cs.map((q) => q[0]), ys = cs.map((q) => q[1]);
        if (Math.min(...xs) < 6 || Math.max(...xs) > 294 || Math.min(...ys) < 50 || Math.max(...ys) > 170) continue;
        const X0 = Math.min(...xs), X1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.min(168, Math.max(...ys)), h = y1 - y0, mx = x + pw / 2, mz = z + pd / 2;
        for (const [x0, x1, side] of [[X0, Math.min(X1, 124), 'L'], [Math.max(X0, 176), X1, 'R']]) { // the part left of the cursor lane and the part right of it
          const w = x1 - x0; if (w < minW || h < minH) continue;
          const r = { score: w * h, x0, x1, y0, y1, mx, mz }; if (side === 'L' ? !L || r.score > L.score : !Rr || r.score > Rr.score) { if (side === 'L') L = r; else Rr = r; }
        }
      }
      if (L || Rr) break;
    }
    const regs = [L, Rr].filter(Boolean), best = regs.reduce((a, r) => (!a || r.score > a.score ? r : a), null);
    if (!best) throw new Error('kernel-block/x3t props map: no clear floor patch is on screen in shot "' + P.label + '"');
    const foot = S.proj(P, best.mx, 0, best.mz), head = S.proj(P, best.mx, 1.7, best.mz), personPx = Math.max(14, foot[1] - head[1]), fy = cl(foot[1], best.y0 + 2, best.y1);
    return PL.quickMap({ label: 'the pocket floor', horizon: fy - cl((231.8 * Math.max(8, best.y1 - best.y0)) / (personPx * personPx), 2.5, 25.7) * personPx, vx: 150, front: { y: fy, personPx }, floors: regs.map((r) => ({ sy: [r.y0, r.y1], sx: [r.x0, r.x1], n: 6, yaw: 20 })) }); };
}

PL.maps['kernel-block/y3t'] = PL.maps['kernel-block/x3t']; // cameras unchanged

PL.maps['kernel-block/z3t'] = PL.maps['kernel-block/x3t']; // cameras unchanged (Z is Y with more colour and baked rocks)
PL.maps['kernel-block/z4-3t'] = PL.maps['kernel-block/x3t']; // cameras unchanged (Z4T: same camera as Z, rocks and chutes corrected)

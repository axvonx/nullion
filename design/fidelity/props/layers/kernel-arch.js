// Interrupt props: the layer's own game props (ka-spinlock, ka-nmi, ka-idt, ka-fence, ka-cas) as small 3D forms.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K, T = Math.PI * 2;
// cga16 as muted ramps (palettes.js, cga16-muted)
PL.ramps['kernel-arch'] = spCga({
  'p.steel': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.red': ['#000000', '#aa0000', '#ff5555', '#ffffff'],
  'p.brass': ['#000000', '#aa5500', '#ffff55', '#ffffff'],
  'p.oak': ['#000000', '#aa5500', '#aa5500', '#ffff55'],
  'p.paper': ['#555555', '#aaaaaa', '#ffffff', '#ffffff'],
  'p.blue': ['#000000', '#0000aa', '#5555ff', '#55ffff'],
});
PL.fill['kernel-arch'] = 0.42;
PL.model('ka-spinlock', { name: 'Padlock on a hasp', layer: 'kernel-arch', mount: 'wall', prims: [
  box([-16, 6, -2], [16, 44, 0], 'p.steel'),
  box([-8, 10, -12], [8, 28, -2], 'p.brass'), ring('z', [0, 28, -7], 6, 1.6, 'p.steel', 10, 0, Math.PI),
  box([-1.2, 14, -12.4], [1.2, 20, -11.6], 'p.dark'),
  ring('z', [0, 36, -1.5], 5, 1, 'p.red', 12),
] });
PL.model('ka-nmi', { name: 'Alarm pull station', layer: 'kernel-arch', mount: 'wall', prims: [
  box([-10, 0, -5], [10, 30, 0], 'p.red'),
  box([-7, 6, -6], [7, 24, -5], 'p.paper'),
  box([-4, 12, -9], [4, 15, -6], 'p.dark'), box([-5, 22, -6.6], [5, 25, -5.4], 'p.dark'),
  cyl('z', [0, 27, -5.5], 1.6, 0.5, 'p.brass'),
] });
PL.model('ka-idt', { name: 'Pigeonhole rack', layer: 'kernel-arch', mount: 'wall', prims: [
  box([-30, 0, -2], [30, 40, 0], 'p.dark'),
  [0, 1, 2, 3, 4, 5, 6].map((k) => box([-30 + k * 10 - 0.8, 0, -9], [-30 + k * 10 + 0.8, 40, -2], 'p.oak')),
  [0, 1, 2, 3, 4].map((k) => box([-30, k * 10 - 0.8, -9], [30, k * 10 + 0.8, -2], 'p.oak')),
  [[0, 1], [2, 0], [3, 2], [5, 3], [1, 2], [4, 1], [2, 3]].map(([c, r]) => box([-28 + c * 10, 1 + r * 10, -7], [-23 + c * 10, 8 + r * 10, -3], 'p.paper')),
] });
PL.model('ka-fence', { name: 'Barrier arm', layer: 'kernel-arch', mount: 'floor', prims: [
  box([-60, 0, -8], [-44, 4, 8], 'p.steel'), cyl('y', [-52, 30, 0], 5, 30, 'p.steel'), box([-58, 48, -6], [-46, 60, 6], 'p.red'),
  [0, 1, 2, 3, 4, 5].map((k) => box([-46 + k * 17, 52, -2.5], [-46 + (k + 1) * 17, 58, 2.5], k % 2 ? 'p.paper' : 'p.red')),
  cyl('y', [60, 14, 0], 4, 14, 'p.steel'),
] });
PL.model('ka-cas', { name: 'Balance scale', layer: 'kernel-arch', mount: 'floor', prims: [
  box([-18, 0, -12], [18, 4, 12], 'p.brass'), cyl('y', [0, 34, 0], 3.2, 30, 'p.brass'), sph([0, 66, 0], 4, 'p.brass'),
  cap([-34, 64, 0], [34, 70, 0], 1.8, 'p.brass'),
  cap([-34, 64, 0], [-34, 36, 0], 0.7, 'p.steel'), cap([34, 70, 0], [34, 42, 0], 0.7, 'p.steel'),
  cyl('y', [-34, 34, 0], 14, 2, 'p.brass'), cyl('y', [34, 40, 0], 14, 2, 'p.brass'),
  sph([-34, 42, 0], 6, 'p.red'),
] });
const FL = ['ka-fence', 'ka-cas'], WL = ['ka-spinlock', 'ka-nmi', 'ka-idt'];
PL.maps['kernel-arch/a'] = (P, sc) => PL.quickMap({ label: 'marsh', horizon: 104, front: { y: 164, personPx: 40 },
  floors: [{ sy: [160, 168], sx: [4, 124], n: 1, only: FL }, { sy: [160, 168], sx: [176, 296], n: 2, only: FL }],
  walls: [{ base: 109, sx: [112, 126], sy: [93, 106], n: 1, only: WL }, { base: 109, sx: [174, 190], sy: [93, 106], n: 1, only: WL }] });
PL.maps['kernel-arch/b'] = (P, sc) => PL.quickMap({ label: 'apparatus bay', horizon: 116, front: { y: 150, personPx: 48 },
  floors: [{ sy: [134, 168], sx: [4, 126], n: 2, only: FL }, { sy: [150, 168], sx: [176, 296], n: 1, only: FL }],
  walls: [{ base: 128, sx: [8, 120], sy: [94, 124], n: 2, only: WL }] });
PL.maps['kernel-arch/b3d'] = (P, sc) => PL.quickMap({ label: 'bay floor', horizon: P.vy ?? 96, front: { y: 160, personPx: 50 },
  floors: [{ sy: [134, 168], sx: [4, 300], n: 4, only: FL }] });
PL.maps['kernel-arch/b3t'] = (P, sc) => PL.maps['kernel-arch/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
PL.maps['kernel-arch/c3d'] = (P, sc) => PL.quickMap({ label: 'shaft alley walkway', horizon: P.vy ?? 92, vx: P.vx ?? 212, front: { y: 160, personPx: (1.7 * (160 - (P.vy ?? 92))) / (P.Hc ?? 1.55) }, floors: [{ sy: [122, 168], sx: [120, 238], n: 4, only: FL }], walls: [{ base: 240, sx: [14, 72], sy: [60, 120], n: 2, only: WL }] }); // the grating walkway left of the shaft; wall gear on the nearest left plating (a base below the frame puts it at the wall's own depth, about 1.7 m), clear of the bell board
PL.maps['kernel-arch/c3t'] = (P, sc) => PL.maps['kernel-arch/c3d'](P, sc); // the three.js rebuild of c3d: same camera and layout
// d3d/d3t, the weather deck at noon: the crew work in the middle distance, so props stand on the clear near deck. Each shot names its own
// near-deck band (`pz`: screen y range, x ranges either side of the cursor lane, and the y a 170 cm person is measured at); the scale follows
// from that shot's camera (a person at screen y is 1.7 * (y - horizon) / eye height px tall).
const deck = (P, sc) => { const pz = P.pz; if (!pz) throw new Error('kernel-arch/d3d props map: the shot has no `pz` near-deck band'); const vy = P.vy ?? 58, Hc = P.Hc ?? 1.9;
  return PL.quickMap({ label: 'weather deck', horizon: vy, vx: P.vx ?? 150, front: { y: pz.fy, personPx: (1.7 * (pz.fy - vy)) / Hc }, floors: [{ sy: pz.y, sx: pz.xl, n: 4, only: FL }, { sy: pz.y, sx: pz.xr, n: 4, only: FL }, { sy: [pz.y[0], pz.y[0] + (pz.y[1] - pz.y[0]) * 0.55], sx: pz.xr, n: 2, only: FL }] }); };
PL.maps['kernel-arch/d3d'] = deck;
PL.maps['kernel-arch/d3t'] = (P, sc) => PL.maps['kernel-arch/d3d'](P, sc); // the three.js rebuild of d3d: same camera and layout
}

// x3t, version X (the descent): the floor zones that stay clear (world metres [x0, x1, z0, z1]); for each shot the map looks for the 3.2 x 2.2 m patch (or, failing that, 2.4 x 1.6) inside them
// that this shot's camera shows best (all four corners on screen, clear of the cursor lane), and measures a person's height at its middle (the horizon follows from how deep the patch is on screen)
{ const PL = window.PL, cl = (v, a, b) => Math.max(a, Math.min(b, v)), ZONES = [[-14, 3, -5, 4], [3, 13, -5, 3], [-4.5, 2.2, 3, 6.2]];
  PL.maps['kernel-arch/x3t'] = (P = {}, sc) => {
    const S = SCENES['kernel-arch/x3t']; let L = null, Rr = null;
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
    if (!best) throw new Error('kernel-arch/x3t props map: no clear floor patch is on screen in shot "' + P.label + '"');
    const foot = S.proj(P, best.mx, 0, best.mz), head = S.proj(P, best.mx, 1.7, best.mz), personPx = Math.max(14, foot[1] - head[1]), fy = cl(foot[1], best.y0 + 2, best.y1);
    return PL.quickMap({ label: 'the station floor', horizon: fy - cl((231.8 * Math.max(8, best.y1 - best.y0)) / (personPx * personPx), 2.5, 25.7) * personPx, vx: 150, front: { y: fy, personPx }, floors: regs.map((r) => ({ sy: [r.y0, r.y1], sx: [r.x0, r.x1], n: 3, yaw: 20 })) }); };
}

PL.maps['kernel-arch/y3t'] = (P, sc) => PL.maps['kernel-arch/x3t'](P, sc);
PL.maps['kernel-arch/z3t'] = (P, sc) => PL.maps['kernel-arch/x3t'](P, sc);
PL.maps['kernel-arch/z4-3t'] = (P, sc) => PL.maps['kernel-arch/x3t'](P, sc);
PL.maps['kernel-arch/z5-3t'] = (P, sc) => PL.maps['kernel-arch/x3t'](P, sc);

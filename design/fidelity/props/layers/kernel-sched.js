// Scheduler props: the layer's own game props (ks-idle, ks-nice, ks-vruntime, ks-balance, ks-rrwheel) as small 3D forms.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K, T = Math.PI * 2;
// cga16 as muted ramps (palettes.js, cga16-muted)
PL.ramps['kernel-sched'] = spCga({
  'p.steel': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.red': ['#000000', '#aa0000', '#ff5555', '#ffffff'],
  'p.oak': ['#000000', '#aa5500', '#aa5500', '#ffff55'],
  'p.blue': ['#000000', '#0000aa', '#5555ff', '#55ffff'],
  'p.green': ['#000000', '#00aa00', '#55ff55', '#ffffff'],
  'p.paper': ['#555555', '#aaaaaa', '#ffffff', '#ffffff'],
  'p.lamp': ['#aa5500', '#ffff55', '#ffffff'],
});
PL.fill['kernel-sched'] = 0.42;
// ks-idle: the idle task is an empty rocking chair
PL.model('ks-idle', { name: 'Empty rocking chair', layer: 'kernel-sched', mount: 'floor', prims: [
  [-22, 22].map((x) => ring('x', [x, 50, 0], 50, 2.2, 'p.oak', 10, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62)),
  [-22, 22].map((x) => [cap([x, 4, -28], [x, 30, -22], 2, 'p.oak'), cap([x, 4, 28], [x, 30, 22], 2, 'p.oak'), cap([x, 56, -22], [x, 30, -22], 1.8, 'p.oak'), cap([x - 0, 30, 20], [x - 1, 92, 28], 2, 'p.oak')]),
  box([-24, 28, -26], [24, 32, 24], 'p.oak', { tone: 0.05 }),
  [0, 1, 2, 3].map((k) => box([-22, 52 + k * 10, 24 + k * 1.2], [22, 56 + k * 10, 26 + k * 1.2], 'p.oak')),
  cap([-23, 56, -22], [-23, 56, 4], 1.8, 'p.oak'), cap([23, 56, -22], [23, 56, 4], 1.8, 'p.oak'),
] });
// ks-nice: the nice dial, -20 red to 19 green, wall-mounted
PL.model('ks-nice', { name: 'Nice dial', layer: 'kernel-sched', mount: 'wall', prims: [
  box([-18, 0, -2], [18, 36, 0], 'p.steel'),
  cyl('z', [0, 18, -4], 14, 2, 'p.dark'),
  cyl('z', [0, 18, -6.2], 12.5, 0.3, 'p.paper', { tex(p) { const a = Math.atan2(p[1] - 18, p[0]), r = Math.hypot(p[0], p[1] - 18); if (r < 2.5) return { m: 'p.dark' }; if (a > 2.2 || a < -2.2) return { m: 'p.red' }; if (a > -0.9 && a < 0.9 && r > 7) return { m: 'p.green' }; if (Math.abs(((a / T) * 16) % 1) < 0.06 && r > 8) return { m: 'p.dark' }; return null; } }),
  cap([0, 18, -7], [7, 24, -7], 0.9, 'p.red'), sph([0, 18, -7], 2.2, 'p.steel'),
] });
// ks-vruntime: a bank of odometers, one per task, the lowest one lit
PL.model('ks-vruntime', { name: 'Odometer bank', layer: 'kernel-sched', mount: 'wall', prims: [
  box([-30, 0, -3], [30, 30, 0], 'p.steel'),
  [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => box([-26 + c * 13.5, 4 + r * 8.5, -5], [-15 + c * 13.5, 10.5 + r * 8.5, -3], r === 1 ? 'p.lamp' : 'p.paper'))),
  box([24, 4, -5], [28, 10.5, -3], 'p.green'),
] });
// ks-balance: load balancing, a seesaw with the heavy run queue down at one end
PL.model('ks-balance', { name: 'Run-queue seesaw', layer: 'kernel-sched', mount: 'floor', prims: [
  prism('z', [[-12, 0], [12, 0], [0, 26]], -9, 9, 'p.steel'),
  cap([-52, 11, 0], [52, 41, 0], 3.2, 'p.oak'),
  box([-56, 15, -10], [-34, 36, 10], 'p.blue'), box([-54, 36, -8], [-38, 42, 8], 'p.paper'),
  box([36, 44, -5], [48, 54, 5], 'p.red'),
] });
// ks-rrwheel: round robin, a wheel of equal turns on its stand
PL.model('ks-rrwheel', { name: 'Round-robin wheel', layer: 'kernel-sched', mount: 'floor', prims: [
  box([-30, 0, -14], [30, 4, 14], 'p.dark'),
  cap([-26, 3, 8], [0, 66, 4], 2.2, 'p.oak'), cap([26, 3, 8], [0, 66, 4], 2.2, 'p.oak'),
  ring('z', [0, 66, 0], 36, 2.4, 'p.oak', 18),
  [0, 1, 2, 3, 4, 5].map((k) => cap([0, 66, 0], [Math.cos(k * T / 6) * 36, 66 + Math.sin(k * T / 6) * 36, 0], 1.4, 'p.oak')),
  cyl('z', [0, 66, -1], 5, 3, 'p.steel'),
  [0, 1, 2, 3, 4, 5].map((k) => sph([Math.cos(k * T / 6 + 0.5) * 30, 66 + Math.sin(k * T / 6 + 0.5) * 30, -5], 4.5, ['p.red', 'p.blue', 'p.green'][k % 3])),
] });

const MODELS = { floorOnly: ['ks-idle', 'ks-balance', 'ks-rrwheel'], wall: ['ks-nice', 'ks-vruntime'] };
// maps, fitted to each version's picked shot (screen px). Props are fixtures: person heights are exaggerated so a prop reads.
PL.maps['kernel-sched/a'] = (P, sc) => PL.quickMap({ label: 'stair hall', horizon: 110, front: { y: 166, personPx: 40 },
  floors: [{ sy: [157, 168], sx: [98, 298], n: 3, only: MODELS.floorOnly }],
  walls: [{ base: 154, sx: [104, 124], sy: [30, 130], n: 1, only: MODELS.wall }, { base: 154, sx: [258, 296], sy: [90, 148], n: 2, only: MODELS.wall }] });
PL.maps['kernel-sched/b'] = (P, sc) => PL.quickMap({ label: 'tower faces (the deck is full of vehicles)', horizon: 92, front: { y: 106, personPx: 18 },
  walls: [{ base: 100, sx: [66, 90], sy: [50, 90], n: 2, only: MODELS.wall }, { base: 100, sx: [236, 258], sy: [50, 90], n: 2, only: MODELS.wall }] });
// the 3D bridge: props stand on the quay either side of the street (the road and deck are full of the queue)
PL.maps['kernel-sched/b3d'] = (P, sc) => PL.quickMap({ label: 'quay', horizon: P.vy ?? 86, front: { y: 150, personPx: 26 },
  floors: [{ sy: [142, 168], sx: [150, 296], n: 4, only: MODELS.floorOnly }] });
PL.maps['kernel-sched/b3t'] = (P, sc) => PL.maps['kernel-sched/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
// the watch deck (c3d, c3t): props stand on the plank deck, along the aisle and the starboard side (the port side is the bell, the board and the chests)
PL.maps['kernel-sched/c3d'] = (P, sc) => PL.quickMap({ label: 'berth deck', horizon: P.vy ?? 108, vx: P.vx ?? 212, front: { y: 150, personPx: 70 },
  floors: [{ sy: [128, 168], sx: [150, 290], n: 4, only: MODELS.floorOnly }] });
PL.maps['kernel-sched/c3t'] = (P, sc) => PL.maps['kernel-sched/c3d'](P, sc); // the three.js twin of c3d: same camera and layout
// the galley (d3d, d3t): props stand on the checkered deck in front of the range. The horizon and floor rows follow the shot's own camera
// (eye height, pitch, focal length), so the map holds at every thumbnail.
{
const galley = (P) => {
  const c = { ex: 0, ez: -2.0, eye: 2.6, yaw: 0, pitch: 11, f: 250, vx: 150, vy: 76, ...P }, th = (c.pitch * Math.PI) / 180;
  const horizon = c.vy - c.f * Math.tan(th), row = (z) => c.vy + c.f * ((c.eye * Math.cos(th) - z * Math.sin(th)) / (z * Math.cos(th) + c.eye * Math.sin(th))) ;
  const near = Math.min(166, Math.max(horizon + 40, row(1.2 - c.ez > 0.35 ? 1.2 - c.ez : 0.35))), far0 = Math.max(horizon + 24, 136, Math.min(near - 8, row(3.0 - c.ez)));
  const front = Math.min(168, near + 14), far = Math.min(far0, front - 14);
  return PL.quickMap({ label: 'galley deck', horizon, vx: c.vx - c.f * Math.tan((c.yaw * Math.PI) / 180) * 0.0, front: { y: front, personPx: (170 * (front - horizon)) / (c.eye * 100) }, floors: [{ sy: [far, front], sx: [4, 120], n: 2, only: MODELS.floorOnly }, { sy: [far, front], sx: [180, 296], n: 2, only: MODELS.floorOnly }, { sy: [Math.max(horizon + 26, far - 18), far - 1], sx: [10, 290], n: 2, only: MODELS.floorOnly }] });
};
PL.maps['kernel-sched/d3d'] = (P, sc) => galley(P);
PL.maps['kernel-sched/d3t'] = (P, sc) => PL.maps['kernel-sched/d3d'](P, sc); // the three.js twin of d3d: same camera and layout
}
}

// x3t, version X (the descent): the floor zones that stay clear (world metres [x0, x1, z0, z1]); for each shot the map looks for the 3.2 x 2.2 m patch (or, failing that, 2.4 x 1.6) inside them
// that this shot's camera shows best (all four corners on screen, clear of the cursor lane), and measures a person's height at its middle (the horizon follows from how deep the patch is on screen)
{ const PL = window.PL, cl = (v, a, b) => Math.max(a, Math.min(b, v)), ZONES = [[-12, -6.5, 1, 13], [-5, 3, 1, 6.5], [4.6, 12, 1, 8.6]];
  PL.maps['kernel-sched/x3t'] = (P = {}, sc) => {
    const S = SCENES['kernel-sched/x3t']; let L = null, Rr = null;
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
    if (!best) throw new Error('kernel-sched/x3t props map: no clear floor patch is on screen in shot "' + P.label + '"');
    const foot = S.proj(P, best.mx, 0, best.mz), head = S.proj(P, best.mx, 1.7, best.mz), personPx = Math.max(14, foot[1] - head[1]), fy = cl(foot[1], best.y0 + 2, best.y1);
    return PL.quickMap({ label: 'the tipple hall floor', horizon: fy - cl((231.8 * Math.max(8, best.y1 - best.y0)) / (personPx * personPx), 2.5, 25.7) * personPx, vx: 150, front: { y: fy, personPx }, floors: regs.map((r) => ({ sy: [r.y0, r.y1], sx: [r.x0, r.x1], n: 6, yaw: 20 })) }); };
}

// y3t (round 9): same cameras as x3t, so the same map
window.PL.maps['kernel-sched/y3t'] = (P, sc) => window.PL.maps['kernel-sched/x3t'](P, sc);
window.PL.maps['kernel-sched/z3t'] = (P, sc) => window.PL.maps['kernel-sched/x3t'](P, sc);

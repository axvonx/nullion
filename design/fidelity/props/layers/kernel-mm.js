// Kernel, memory management: page-cache furniture (folio shelves, a read-ahead hopper, a sweeper cart, a laundry
// basket of dirty pages, a swap gauge).
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K, TAU_ = Math.PI * 2;
// cga16 as muted ramps (palettes.js, cga16-muted)
PL.ramps['kernel-mm'] = spCga({
  'p.iron': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.cyan': ['#000000', '#00aaaa', '#55ffff', '#ffffff'],
  'p.paper': ['#555555', '#aaaaaa', '#ffffff', '#ffffff'],
  'p.red': ['#000000', '#aa0000', '#ff5555', '#ffffff'],
  'p.yellow': ['#aa5500', '#ffff55', '#ffff55', '#ffffff'],
  'p.green': ['#000000', '#00aa00', '#55ff55', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.wood': ['#000000', '#aa5500', '#aa5500', '#ffff55'],
});
PL.fill['kernel-mm'] = 0.42;
PL.model('km-folios', { name: 'Page-cache shelves', layer: 'kernel-mm', mount: 'floor', prims: [
  [-30, 30].map((x) => box([x - 2, 0, -12], [x + 2, 96, 12], 'p.wood')),
  [0, 1, 2].flatMap((s) => [box([-32, 22 + s * 30, -12], [32, 25 + s * 30, 12], 'p.wood'),
    ...[0, 1, 2, 3, 4].filter((k) => !(s === 1 && k === 2)).map((k) => box([-26 + k * 11, 25 + s * 30, -8], [-18 + k * 11, 47 + s * 30 - 3, 8], k % 2 ? 'p.cyan' : 'p.paper'))]),
] });
PL.model('km-hopper', { name: 'Read-ahead hopper', layer: 'kernel-mm', mount: 'floor', prims: [
  [[-16, -12], [16, -12], [-16, 12], [16, 12]].map(([x, z]) => cap([x, 0, z], [x * 0.7, 40, z * 0.7], 1.8, 'p.iron')),
  prism('z', [[-22, 90], [22, 90], [6, 48], [-6, 48]], -20, 20, 'p.cyan'),
  box([-24, 88, -22], [24, 92, 22], 'p.iron'), cyl('y', [0, 38, 0], 4, 12, 'p.iron'),
  [0, 1, 2].map((k) => box([-15 + k * 11, 92, -5], [-8 + k * 11, 100, 5], 'p.paper')),
] });
PL.model('km-cart', { name: 'Sweeper cart', layer: 'kernel-mm', mount: 'floor', prims: [
  box([-26, 18, -14], [-1, 44, 14], 'p.green'), box([1, 18, -14], [26, 44, 14], 'p.dark'),
  box([-28, 14, -16], [28, 18, 16], 'p.iron'), cap([28, 18, 0], [34, 70, 0], 1.6, 'p.iron'), cap([34, 70, 0], [26, 70, 0], 1.6, 'p.iron'),
  [-18, 18].map((x) => cyl('z', [x, 8, -17], 8, 3, 'p.dark')), [-18, 18].map((x) => cyl('z', [x, 8, 17], 8, 3, 'p.dark')),
] });
PL.model('km-basket', { name: 'Dirty-page basket', layer: 'kernel-mm', mount: 'floor', prims: [
  box([-22, 0, -16], [22, 30, 16], 'p.wood', { tex: (p) => (Math.floor((p[0] + 22) / 5.5) % 2 === 0 && p[1] < 28 ? { t: -0.12 } : null) }),
  [0, 1, 2, 3].map((k) => box([-18 + k * 9.5, 30, -10], [-12 + k * 9.5, 44 - (k % 2) * 5, 10], 'p.yellow')),
  cap([20, 30, 14], [20, 78, 14], 0.9, 'p.iron'), prism('z', [[20, 78], [36, 74], [20, 66]], 13, 15, 'p.red'),
] });
PL.model('km-swapgauge', { name: 'Swap gauge', layer: 'kernel-mm', mount: 'wall', prims: [
  box([-14, 8, -1.5], [14, 36, 0], 'p.iron'), cyl('z', [0, 22, -3.5], 11, 3.5, 'p.paper'), ring('z', [0, 22, -7.4], 11, 1.2, 'p.iron', 16),
  cap([0, 22, -7.8], [6, 28, -7.8], 0.8, 'p.red'), box([-9, 10, -3], [9, 13, -1.5], 'p.cyan'),
] });
PL.maps['kernel-mm/a'] = (P, sc) => PL.quickMap({ label: 'meadow', horizon: 64, front: { y: 160, personPx: 50 },
  floors: [{ sy: [132, 166], sx: [182, 294], n: 4, yaw: -35 }] });
PL.maps['kernel-mm/b'] = (P, sc) => PL.quickMap({ label: 'promenade', horizon: 70, front: { y: 105, personPx: 35 },
  floors: [{ sy: [96, 124], sx: [14, 70], n: 3, yaw: 90 }, { sy: [96, 124], sx: [230, 288], n: 3, yaw: -90 }] });
PL.maps['kernel-mm/b3d'] = (P, sc) => PL.quickMap({ label: 'baths in depth', horizon: 70, front: { y: 112, personPx: 42 },
  floors: [{ sy: [98, 126], sx: [46, 112], n: 3, yaw: 80 }, { sy: [124, 164], sx: [4, 62], n: 3, yaw: 60 }] });
PL.maps['kernel-mm/b3t'] = (P, sc) => PL.maps['kernel-mm/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
// c3d/c3t, the ballast tanks: the tank top right of the open tank (round the pump and the lids), from the shot's own camera
PL.maps['kernel-mm/c3d'] = (P, sc) => {
  const p = { vx: 222, vy: 34, f: 92, ex: 2.6, ey: 2.9, ...P }, sy = (z) => p.vy + (p.f * p.ey) / z, sx = (x, z) => p.vx + (p.f * (x - p.ex)) / z;
  // the open tank top: right of tank 1 and in front of the pump (x 0.6 to 3.8 m, z 2.4 to 4.4 m, clear of the rocking
  // beam), and just past the pump, below the beam's sweep (x -0.2 to 2.2 m, z 6 to 7.6 m)
  return PL.quickMap({ label: 'ballast tank top', horizon: p.vy, vx: p.vx, front: { y: sy(3.4), personPx: (p.f * 1.7) / 3.4 },
    floors: [{ sy: [sy(4.2), Math.min(166, sy(2.4))], sx: [Math.max(2, sx(0.6, 4.4)), Math.min(298, sx(3.8, 3))], n: 3, yaw: -50 },
      { sy: [sy(7.6), sy(6.0)], sx: [sx(-0.2, 6.0), sx(2.2, 6.0)], n: 3, yaw: 60 }] });
};
PL.maps['kernel-mm/c3t'] = (P, sc) => PL.maps['kernel-mm/c3d'](P, sc); // the three.js rebuild of c3d: same camera and layout
// x3t, the ore bins (version X): floors in front of the bins' track (z 0.5 to 3.0), from each shot's own camera, with the
// room's yaw about (0, 5.5) applied the way the scene turns it
{
const proj = (p, x, z) => { // world (x, z) on the floor -> [sx, sy, depth], as the scene turns the room about (0, 5.5)
  const th = ((p.yaw || 0) * Math.PI) / 180, z3 = 5.5 - z, c = Math.cos(th), s = Math.sin(th);
  const X = x * c + z3 * s, Z = 5.5 - (-x * s + z3 * c), Zc = Z - (p.ez ?? -3), Xc = X - (p.ex ?? 0);
  return [p.vx + (p.f * Xc) / Zc, p.vy + (p.f * ((p.ey ?? 1.7) - (p.plane ?? 0))) / Zc, Zc];
};
PL.maps['kernel-mm/x3t'] = (P, sc) => {
  const p = { vx: 150, vy: 70, f: 100, ex: 0, ey: 1.7, ez: -3, yaw: 0, ...P }, pts = [];
  // the open floor: a grid of floor points in front of the track (z -4 to 3.3) that land on screen below the horizon; a shot
  // from above the floor (the catwalk shot) names its own plane: `plane` (height) and `zone` ([x0, x1, z0, z1])
  const [zx0, zx1, zz0, zz1] = p.zone ?? [-12, 12, -4, 3.3];
  for (let x = zx0; x <= zx1; x += 0.25) for (let z = zz0; z <= zz1; z += 0.2) { const q = proj(p, x, z); if (q[2] > 1.2 && q[2] < 10 && q[0] > 4 && q[0] < 296 && q[1] > p.vy + 3 && q[1] < 164) pts.push(q); }
  if (pts.length < 12) throw new Error(`kernel-mm/x3t props: only ${pts.length} floor points on screen for ${JSON.stringify(P)}`);
  const pc = (a, f) => a.slice().sort((u, v) => u - v)[Math.floor(f * (a.length - 1))], sy = pts.map((q) => q[1]), sx = pts.map((q) => q[0]);
  const fy = [pc(sy, 0.25), pc(sy, 0.9)], fx = [pc(sx, 0.1), pc(sx, 0.9)], near = proj(p, (fx[0] + fx[1]) / 2 > 150 ? 1 : -1, 1.5);
  const mid = pts.reduce((m, q) => (Math.abs(q[1] - (fy[0] + fy[1]) / 2) < Math.abs(m[1] - (fy[0] + fy[1]) / 2) ? q : m), pts[0]);
  return PL.quickMap({ label: 'loading floor', horizon: p.vy, vx: p.vx, front: { y: Math.max(p.vy + 10, mid[1]), personPx: Math.max(6, (p.f * 1.7) / mid[2]) },
    floors: [{ sy: fy, sx: fx, n: 3, yaw: (p.yaw || 0) * 0.5 }] });
};
}
}

PL.maps['kernel-mm/y3t'] = (P, sc) => PL.maps['kernel-mm/x3t'](P, sc); // Y: same cameras and floor as X
PL.maps['kernel-mm/z3t'] = (P, sc) => PL.maps['kernel-mm/c3d'](P, sc); // C3T with richer textures and a closer camera: same layout, the shot's own camera

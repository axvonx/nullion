// SMRAM's props: sealed, locked, kept things, in the sepia palette. Maps for both versions (room floor; street).
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K, TAU_ = Math.PI * 2;
PL.ramps.smram = {
  'p.brass': ['#0c0a06', '#483c2e', '#86725a', '#c2b096', '#f0e6d2'],
  'p.dark': ['#0c0a06', '#0c0a06', '#483c2e'],
  'p.iron': ['#0c0a06', '#483c2e', '#483c2e', '#86725a', '#f0e6d2'],
  'p.wood': ['#0c0a06', '#483c2e', '#86725a', '#c2b096'],
  'p.sheet': ['#483c2e', '#86725a', '#c2b096', '#f0e6d2', '#f0e6d2'],
  'p.paper': ['#86725a', '#c2b096', '#f0e6d2', '#f0e6d2'],
};
PL.fill.smram = 0.38;
// the dead lock: a mortice lock case with its keyhole, on a wall
PL.model('sm-dlck', { name: 'Dead lock', layer: 'smram', mount: 'wall', prims: [
  box([-9, 6, -1.5], [9, 34, 0], 'p.iron'), box([-6, 9, -3], [6, 31, -1.5], 'p.brass'),
  cyl('z', [0, 24, -4], 4, 1.2, 'p.brass'), box([-0.9, 18, -5.3], [0.9, 24, -4], 'p.dark'), cyl('z', [0, 24, -5.2], 1.4, 0.5, 'p.dark'),
  cyl('z', [0, 12, -3.6], 1.1, 0.6, 'p.iron'), cyl('z', [0, 28, -3.6], 1.1, 0.6, 'p.iron'),
] });
// the vault door: a small round hatch with a wheel, on a wall
PL.model('sm-vaultdoor', { name: 'Vault hatch', layer: 'smram', mount: 'wall', prims: [
  cyl('z', [0, 24, -2], 22, 2, 'p.iron'), ring('z', [0, 24, -4.5], 18, 1.6, 'p.brass', 20),
  cyl('z', [0, 24, -5], 4.5, 1.4, 'p.brass'),
  [0, 1, 2].map((k) => cap([0, 24, -5.5], [Math.cos(k * TAU_ / 3 + 0.5) * 13, 24 + Math.sin(k * TAU_ / 3 + 0.5) * 13, -5.5], 1.4, 'p.brass')),
  ring('z', [0, 24, -5.5], 13, 1.0, 'p.brass', 16),
] });
// a sealed trunk on the floor, strapped and locked
PL.model('sm-trunk', { name: 'Sealed trunk', layer: 'smram', mount: 'floor', prims: [
  box([-26, 0, -15], [26, 24, 15], 'p.wood'), cyl('z', [0, 24, 0], 15, 26, 'p.wood'),
  box([-16, 0, -15.8], [-13, 36, 15.8], 'p.iron'), box([13, 0, -15.8], [16, 36, 15.8], 'p.iron'),
  box([-3, 18, -16.8], [3, 28, -15], 'p.brass'), box([-1, 22, -17.6], [1, 25, -16.8], 'p.dark'),
] });
// a strongbox: a flat-lidded iron-bound chest, pale straps and corner irons on dark wood, a brass lock plate
PL.model('sm-strongbox', { name: 'Strongbox', layer: 'smram', mount: 'floor', prims: [
  box([-26, 0, -15], [26, 22, 15], 'p.wood'), box([-27, 22, -16], [27, 27, 16], 'p.wood'),
  box([-18, 0, -15.8], [-13, 27.6, 16.8], 'p.brass'), box([13, 0, -15.8], [18, 27.6, 16.8], 'p.brass'),
  box([-27.6, 0, -16.6], [27.6, 5, -15], 'p.iron'), box([-27.6, 22, -16.8], [27.6, 27.6, -15.6], 'p.iron'),
  box([-5, 15, -17.6], [5, 27, -16.6], 'p.brass'), box([-1.2, 18, -18.2], [1.2, 24, -17.6], 'p.dark'),
] });
// a dust-sheeted chair
PL.model('sm-sheetchair', { name: 'Sheeted chair', layer: 'smram', mount: 'floor', prims: [
  // seat block with the sheet falling to the floor as a wider skirt, a taller back block behind it, matte cloth
  box([-22, 0, -20], [22, 40, 20], 'p.sheet', { tone: -0.18, tex(p) { const f = Math.sin(p[0] * 0.9) + 0.5 * Math.sin(p[0] * 2.3 + 1); return p[1] < 34 && f > 0.9 ? { m: 'p.sheet', tone: -0.34 } : null; } }),
  box([-20, 38, -17], [20, 44, 17], 'p.sheet', { tone: -0.02 }),
  box([-20, 40, 8], [20, 100, 18], 'p.sheet', { tone: -0.1, tex(p) { const f = Math.sin(p[0] * 1.1 + 2); return f > 0.85 ? { m: 'p.sheet', tone: -0.3 } : null; } }), // the back: a step below the seat cushion, with folds, so seat, back and skirt read apart
  box([-21, 96, 7], [21, 101, 19], 'p.sheet', { tone: 0.02 }),
] });
// a hanging lantern, bagged
PL.model('sm-bagged-lamp', { name: 'Bagged lamp', layer: 'smram', mount: 'hang', prims: [
  cyl('y', [0, -8, 0], 0.6, 8, 'p.iron'), sph([0, -26, 0], 14, 'p.sheet'), cyl('y', [0, -12.5, 0], 3, 1.5, 'p.iron'),
] });
PL.maps['smram/a'] = (P, sc) => PL.quickMap({ horizon: 70, front: { y: 143, personPx: 96 }, label: 'room',
  floors: [{ sy: [126, 166], sx: [100, 205], n: 4, only: ['sm-trunk', 'sm-sheetchair'] }],
  walls: [{ base: 116, sx: [72, 118], sy: [34, 84], n: 1, only: ['sm-dlck'] }, { base: 116, sx: [182, 228], sy: [34, 84], n: 1, only: ['sm-vaultdoor'] }],
  hangs: [{ base: 116, sx: [78, 122], y: 14, n: 1, only: ['sm-bagged-lamp'] }] });
PL.maps['smram/b'] = (P, sc) => PL.quickMap({ horizon: 70, front: { y: 150, personPx: 44 }, label: 'street',
  floors: [{ sy: [116, 165], sx: [60, 240], n: 5, only: ['sm-trunk', 'sm-sheetchair'] }] });
PL.maps['smram/a3d'] = (P, sc) => PL.quickMap({ horizon: P.cam[3], front: { y: 140, personPx: Math.round(170 * (140 - P.cam[3]) / P.cam[1]) }, label: 'depth room',
  floors: [{ sy: [112, 128], sx: [150, 290], n: 4, only: ['sm-trunk', 'sm-sheetchair'] }],
  walls: [{ base: 112, sx: [30, 100], sy: [20, 80], n: 1, only: ['sm-dlck'] }] });
PL.maps['smram/a3t'] = (P, sc) => PL.maps['smram/a3d'](P, sc); // the three.js rebuild of a3d: same camera and room
PL.maps['smram/c3d'] = (P, sc) => { const vy = P.vy ?? 82, e = P.eye ?? 1.5; return PL.quickMap({ horizon: vy, front: { y: 150, personPx: Math.round((170 * (150 - vy)) / (e * 100)) }, label: 'hold aisle', // the strongroom in the hold: the aisle floor in the lantern's pool, the left hull wall
  floors: [{ sy: [vy + 40, 166], sx: [12, 122], n: 4, only: ['sm-strongbox'] }], walls: [{ base: vy + 34, sx: [4, 60], sy: [vy - 40, vy + 10], n: 1, only: ['sm-dlck'] }] }); };
PL.maps['smram/c3t'] = (P, sc) => PL.maps['smram/c3d'](P, sc); // the three.js rebuild of c3d: same camera and hold
PL.maps['smram/d3d'] = (P, sc) => PL.quickMap({ horizon: -60, front: { y: 152, personPx: 52 }, label: 'well floor', // the floor of the well in lantern A's pool, bottom left of centre
  floors: [{ sy: [138, 166], sx: [18, 150], n: 4, only: ['sm-trunk', 'sm-strongbox', 'sm-sheetchair'] }] });
PL.maps['smram/d3t'] = (P, sc) => PL.maps['smram/d3d'](P, sc); // the three.js rebuild of d3d: same camera and well
}
// X3T: the strongroom in the rock. Floor props on the dust in the lamp's pool, at every thumb (the camera may yaw and pitch;
// a floor stays a ground plane, so the horizon is vy + f tan(pitch) and the person scale follows the eye height).
{
PL.maps['smram/x3t'] = (P, sc) => { const vy = P.vy ?? 85, f = P.f ?? 140, e = P.eye ?? 1.15, hz = vy + f * Math.tan(((P.pitch ?? 0) * Math.PI) / 180), fy = P.pfy ?? 150;
  return PL.quickMap({ horizon: hz, vx: P.vx ?? 150, front: { y: fy, personPx: Math.round((170 * (fy - hz)) / (e * 100)) }, label: 'strongroom floor',
    floors: (P.pf ?? [[[Math.max(hz + 20, 112), 166], [20, 118]], [[Math.max(hz + 20, 112), 166], [178, 285]]]).map(([sy, sx]) => ({ sy, sx, n: 2, only: ['sm-trunk', 'sm-strongbox', 'sm-sheetchair'] })) }); };
}
PL.maps['smram/y3t'] = PL.maps['smram/x3t'];
PL.maps['smram/z3t'] = (P, sc) => { const vy = P.vy ?? 85, f = P.f ?? 140, e = P.eye ?? 1.15, hz = vy + f * Math.tan(((P.pitch ?? 0) * Math.PI) / 180), fy = P.pfy ?? 150; // the buried ship: Y3T's camera; floor props on the clear dust at the left only (the right floor is full of strongboxes)
  return PL.quickMap({ horizon: hz, vx: P.vx ?? 150, front: { y: fy, personPx: Math.round((170 * (fy - hz)) / (e * 100)) }, label: 'strongroom floor',
    floors: (P.pf ?? [[[Math.max(hz + 25, 118), 166], [14, 122]]]).map(([sy, sx]) => ({ sy, sx, n: 3, only: ['sm-trunk', 'sm-strongbox', 'sm-sheetchair'] })) }); };

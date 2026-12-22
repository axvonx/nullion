// ME / MINIX user's props: a tiny hidden world's small things, amber palette. Maps for the town and the rock valley.
{
const PL = window.PL, { box, cyl, sph, cap, ring, prism } = PL.K;
PL.ramps['me-minix-user'] = {
  'p.glass': ['#0a0500', '#582c04', '#c47210', '#ffd060', '#ffd060'],
  'p.clay': ['#0a0500', '#582c04', '#c47210', '#ffd060'],
  'p.dark': ['#0a0500', '#0a0500', '#582c04'],
  'p.wood': ['#0a0500', '#582c04', '#c47210', '#ffd060'],
  'p.flame': ['#c47210', '#ffd060', '#ffd060'],
};
PL.fill['me-minix-user'] = 0.4;
PL.model('mx-bottle', { name: 'Ship in a bottle', layer: 'me-minix-user', mount: 'floor', prims: [
  cyl('y', [0, 14, 0], 8, 14, 'p.glass', { tone: 0.05 }), cyl('y', [0, 33, 0], 3, 5, 'p.glass'), cyl('y', [0, 40, 0], 3.2, 2.2, 'p.wood'),
  box([-5, 2, -2], [5, 6, 2], 'p.wood'), cap([0, 6, 0], [0, 16, 0], 0.6, 'p.dark'), box([-3.5, 9, -0.3], [3.5, 15, 0.3], 'p.clay'),
] });
PL.model('mx-jar', { name: 'Clay jar', layer: 'me-minix-user', mount: 'floor', prims: [
  sph([0, 20, 0], 17, 'p.clay'), cyl('y', [0, 2, 0], 9, 2, 'p.clay'), cyl('y', [0, 38, 0], 7, 3, 'p.clay'), ring('y', [0, 41.5, 0], 7.5, 1.5, 'p.clay', 14),
  ring('y', [0, 28, 0], 15, 0.8, 'p.dark', 14),
] });
PL.model('mx-crate', { name: 'Packing crate', layer: 'me-minix-user', mount: 'floor', prims: [
  box([-18, 0, -14], [18, 28, 14], 'p.wood'), box([-18, 0, -14.8], [18, 4, -14], 'p.dark'), box([-18, 24, -14.8], [18, 28, -14], 'p.dark'),
  box([-18, 0, -14.8], [-14, 28, -14], 'p.dark'), box([14, 0, -14.8], [18, 28, -14], 'p.dark'),
] });
PL.model('mx-lamp', { name: 'Oil lantern', layer: 'me-minix-user', mount: 'hang', prims: [
  cyl('y', [0, -6, 0], 0.5, 6, 'p.dark'), cyl('y', [0, -13, 0], 5, 1, 'p.dark'), cyl('y', [0, -21, 0], 4.2, 7, 'p.glass', { tone: 0.1 }),
  sph([0, -20, 0], 2.2, 'p.flame'), cyl('y', [0, -29, 0], 5, 1, 'p.dark'),
] });
PL.model('mx-plaque', { name: 'House plaque', layer: 'me-minix-user', mount: 'wall', prims: [
  box([-14, 8, -2], [14, 30, 0], 'p.clay'), box([-11, 11, -3], [11, 27, -2], 'p.wood'), cyl('z', [0, 19, -3.6], 4, 0.6, 'p.glass'), box([-1, 14, -4], [1, 24, -3.4], 'p.dark'),
] });
PL.maps['me-minix-user/a'] = (P, sc) => PL.quickMap({ horizon: 100, front: { y: 158, personPx: 48 }, label: 'terraces',
  floors: [{ sy: [128, 166], sx: [40, 255], n: 5, only: ['mx-bottle', 'mx-jar', 'mx-crate'] }] });
PL.maps['me-minix-user/b'] = (P, sc) => PL.quickMap({ horizon: 100, front: { y: 160, personPx: 42 }, label: 'valley',
  floors: [{ sy: [122, 166], sx: [10, 120], n: 3, only: ['mx-bottle', 'mx-jar', 'mx-crate'] }, { sy: [124, 166], sx: [176, 196], n: 1, only: ['mx-crate'] }] });
PL.maps['me-minix-user/a3d'] = (P, sc) => PL.quickMap({ horizon: P.cam[3], front: { y: 150, personPx: Math.round(170 * (150 - P.cam[3]) / P.cam[1]) }, label: 'the lane',
  floors: [{ sy: [112, 140], sx: [20, 200], n: 4, only: ['mx-bottle', 'mx-jar', 'mx-crate'] }] });
PL.maps['me-minix-user/a3t'] = (P, sc) => PL.maps['me-minix-user/a3d'](P, sc); // the three.js rebuild of a3d: same camera and town
// c3d/c3t: the camera is a thumb's own (P.vx, vy, f, eye, ex, ez; the pick's by default). Props stand on the bilge floor
// in front of the bench (world z 0.85 to 1.6, x 3.45 to 4.4); in a close shot where that floor falls below the frame they
// stand on a ledge at the frame's bottom edge instead (the toy world is seen from above it), so every shot seats props.
PL.maps['me-minix-user/c3d'] = (P, sc) => {
  const vx = P.vx ?? 150, vy = P.vy ?? 71, f = P.f ?? 420, eye = P.eye ?? 1.35, ex = P.ex ?? 3.0, ez = P.ez ?? -5.5;
  const dN = 0.85 - ez, dF = 1.6 - ez, dM = 1.25 - ez;
  let ys = 0; if (vy + (f * eye) / dM > 152) ys = eye - ((150 - vy) * dM) / f;
  const E = eye - ys, syT = vy + (f * E) / dF, syB = Math.min(166, vy + (f * E) / dN), syM = vy + (f * E) / dM;
  let sx0 = vx + (f * (3.45 - ex)) / dM, sx1 = vx + (f * (4.5 - ex)) / dM; if (!(sx1 > 20 && sx0 < 280 && sx1 - sx0 > 20)) { sx0 = 30; sx1 = 270; }
  sx0 = Math.max(10, sx0); sx1 = Math.min(290, sx1);
  return PL.quickMap({ horizon: vy, vx, front: { y: syM, personPx: (85 * f) / (dM * 100) }, label: 'the bilge floor',
    floors: [{ sy: [syT, Math.max(syB, syT + 3)], sx: [sx0, sx1], n: 4, only: ['mx-bottle', 'mx-jar', 'mx-crate'] },
      { sy: [syT, Math.max(syB, syT + 3)], sx: [Math.max(8, vx + (f * (1.75 - ex)) / dM), Math.min(125, vx + (f * (2.6 - ex)) / dM)], n: 3, only: ['mx-bottle', 'mx-jar', 'mx-crate'] }] });
};
PL.maps['me-minix-user/c3t'] = (P, sc) => PL.maps['me-minix-user/c3d'](P, sc); // the three.js rebuild of c3d: same camera and hall
}
{
const PL = window.PL;
// me-minix-user/x3t (X, the town on the table): the camera and ground are each thumb's own (`fl`: screen rows and columns of the
// rock-room floor in front of the table that a prop may stand on, `pp`: how tall a person is in pixels at its front edge).
PL.maps['me-minix-user/x3t'] = (P, sc) => { const fl = P.fl ?? [138, 168, 8, 292]; return PL.quickMap({ horizon: P.vy ?? 52, vx: P.vx ?? 150, front: { y: fl[1], personPx: P.pp ?? 52 }, label: 'the room floor', floors: [{ sy: [fl[0], fl[1]], sx: [fl[2], fl[3]], n: 4, only: ['mx-bottle', 'mx-jar', 'mx-crate'] }] }); };
}
window.PL.maps['me-minix-user/y3t'] = window.PL.maps['me-minix-user/x3t'];
window.PL.maps['me-minix-user/z3t'] = window.PL.maps['me-minix-user/x3t'];
PL.maps['me-minix-user/z4-3t'] = PL.maps['me-minix-user/x3t'];
PL.maps['me-minix-user/z5-3t'] = PL.maps['me-minix-user/x3t'];

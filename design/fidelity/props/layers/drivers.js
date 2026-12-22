// Drivers' props: translators at furniture scale. Materials are written in a four-colour spread (dark, mid, gold, cream, red)
// that snaps to each version's own customPal.
{
const PL = window.PL, { box, cyl, sph, cap, ring, prism } = PL.K;
// written in drv-museum's runs plus drv-cabaret's madder (palettes.js); each version's own palette snaps them
const { dark: dK, slate: dS, gold: dG, cream: dC } = SP_PAL['drv-museum'], dM = SP_PAL['drv-cabaret'].madder;
PL.ramps.drivers = {
  'p.dark': [dK[0], dK[1], dS[1]],
  'p.mid': [dK[1], dS[1], dS[2], dG[2], dC[1]],
  'p.gold': [dK[1], dS[2], dG[2], dG[3], dC[1]],
  'p.cream': [dS[3], dG[3], dC[0], dC[2]],
  'p.red': [dK[1], dM[2], dM[3], dG[2]],
};
PL.fill.drivers = 0.4;
// dr-knifeswitch: a knife switch on a slate plate, its blade thrown and the handle red
PL.model('drv-knife', { name: 'Knife switch', layer: 'drivers', mount: 'wall', prims: [
  box([-35, 20, -4], [35, 140, 0], 'p.mid'),
  [-22, 22].map((x) => [box([x - 7, 38, -13], [x + 7, 52, -4], 'p.gold'), cyl('z', [x, 45, -7], 8, 3, 'p.cream'), cap([x, 48, -12], [x, 125, -12], 3.5, 'p.gold')]),
  cap([-22, 125, -12], [22, 125, -12], 3.5, 'p.gold'), cap([0, 125, -12], [0, 150, -12], 3, 'p.red'), sph([0, 156, -12], 7, 'p.red'),
  [-22, 22].map((x) => cyl('z', [x, 128, -6], 7, 3, 'p.cream')),
] });
// dr-chip: a DIP chip as a cabinet, notch and dimple on top, two rows of legs
PL.model('drv-chip', { name: 'Chip cabinet', layer: 'drivers', mount: 'floor', prims: [
  box([-80, 16, -36], [80, 56, 36], 'p.dark'),
  box([-60, 56, -14], [50, 57.5, 14], 'p.mid', { tex(p) { return Math.floor((p[0] + 60) / 8) % 2 && Math.abs(p[2]) < 9 ? { m: 'p.cream' } : null; } }),
  cyl('y', [-70, 56.5, -22], 6, 0.7, 'p.cream'),
  [-70, -50, -30, -10, 10, 30, 50, 70].map((x) => [box([x - 3, 0, -43], [x + 3, 20, -36], 'p.gold'), box([x - 3, 0, 36], [x + 3, 20, 43], 'p.gold')]),
] });
// dr-hotplug/patch: a patch panel, cords between jacks
PL.model('drv-patch', { name: 'Patch panel', layer: 'drivers', mount: 'wall', prims: [
  box([-60, 60, -4], [60, 150, 0], 'p.dark'),
  [0, 1].flatMap((r) => [0, 1, 2, 3, 4, 5].map((c) => [cyl('z', [-45 + c * 18, 95 + r * 30, -5], 6, 1.8, 'p.gold'), cyl('z', [-45 + c * 18, 95 + r * 30, -7], 3.4, 0.3, 'p.dark')])),
  [[0, 0, 2, 1], [1, 1, 4, 0], [3, 0, 5, 1]].map(([c0, r0, c1, r1]) => [
    cap([-45 + c0 * 18, 95 + r0 * 30, -8], [-45 + (c0 + c1) * 9, 80 + (r0 + r1) * 10, -14], 2, 'p.red'),
    cap([-45 + (c0 + c1) * 9, 80 + (r0 + r1) * 10, -14], [-45 + c1 * 18, 95 + r1 * 30, -8], 2, 'p.red')]),
  box([-55, 66, -4.5], [55, 72, -3.5], 'p.cream'),
] });
// dr-mouse: a giant mouse on a plinth, its cable looping back
PL.model('drv-mouse', { name: 'Keycap on a plinth', layer: 'drivers', mount: 'floor', prims: [
  box([-30, 0, -30], [30, 14, 30], 'p.mid'),
  box([-24, 14, -24], [24, 22, 24], 'p.dark'),
  prism('x', [[-21, 22], [21, 22], [15, 44], [-15, 44]], -21, 21, 'p.cream'),
  box([-13, 43.2, -9], [13, 44.4, 9], 'p.cream', { tone: -0.12 }),
  cap([0, 44.6, 7], [0, 44.6, -7], 1.5, 'p.dark'), cap([0, 44.6, 7], [-5, 44.6, 1], 1.5, 'p.dark'), cap([0, 44.6, 7], [5, 44.6, 1], 1.5, 'p.dark'),
] });
// dr-nvme/cable: a coiled cable hung from a hook, a plug at its end
PL.model('drv-coil', { name: 'Coiled cable', layer: 'drivers', mount: 'hang', prims: [
  cap([0, 0, 0], [0, -12, 0], 2.5, 'p.dark'),
  [-8, 0, 8].map((z, k) => ring('z', [0, -52, z], 34 - k * 3, 4, 'p.dark', 20)),
  cyl('z', [0, -22, 0], 5, 12, 'p.red'),
  cap([0, -86, 0], [0, -96, 0], 3, 'p.dark'), box([-9, -112, -6], [9, -96, 6], 'p.gold'),
] });

// ---- maps, one per version ----------------------------------------------------------------------------------------------
PL.maps['drivers/a'] = (P, sc) => PL.quickMap({ label: 'gallery', horizon: 100, front: { y: 130, personPx: 41 },
  floors: [{ sy: [134, 162], sx: [0, 300], n: 3, name: 'floor' }],
  walls: [{ base: 128, sx: [60, 300], sy: [30, 118], n: 2, name: 'gallery wall' }],
  hangs: [{ base: 128, sx: [60, 300], y: 14, n: 1, name: 'cornice' }] });
PL.maps['drivers/b'] = (P, sc) => PL.quickMap({ label: 'wings', horizon: 108, front: { y: 140, personPx: 37 },
  floors: [{ sy: [136, 166], sx: [100, 300], n: 3, name: 'stage floor' }],
  walls: [{ base: 130, sx: [4, 92], sy: [30, 112], n: 1, name: 'rope wall' }],
  hangs: [{ base: 130, sx: [4, 92], y: 10, n: 1, name: 'head beam' }] });
PL.maps['drivers/c'] = (P, sc) => PL.quickMap({ label: 'banks', horizon: 60, front: { y: 120, personPx: 32 },
  floors: [{ sy: [114, 160], sx: [0, 44], n: 2, name: 'left bank' }, { sy: [118, 160], sx: [256, 300], n: 2, name: 'right bank' }],
  walls: [{ base: 106, sx: [20, 50], sy: [90, 105], n: 1, name: 'hut wall' }],
  hangs: [{ base: 106, sx: [20, 50], y: 84, n: 1, name: 'eave' }] });
PL.maps['drivers/a3d'] = (P, sc) => PL.quickMap({ label: 'gallery, in depth', horizon: P.vy ?? 86, vx: P.vx ?? 232, front: { y: 118, personPx: 118 - (P.vy ?? 86) },
  floors: [{ sy: [100, 132], sx: [175, 296], n: 6, name: 'gallery floor' }, { sy: [92, 102], sx: [170, 296], n: 2, name: 'far floor' }] });
// a3t, reframed on the stone: the plinth holds the middle, so props stand on the floor either side of it (the shot's own
// horizon, vanishing point and eye height: 1.35 m by default against a 1.7 m person)
PL.maps['drivers/a3t'] = (P, sc) => {
  const eye = P.eye ?? 1.35, f = P.f ?? 224, vy = P.vy ?? 88, vx = 150 + ((P.ex ?? 0) * f) / 4.0, fy = 160;
  return PL.quickMap({ label: 'gallery, the stone in the middle', horizon: vy, vx, front: { y: fy, personPx: ((fy - vy) * 1.7) / eye },
    floors: [{ sy: [vy + 14, 166], sx: [2, 70], n: 3, name: 'floor left of the stone' }, { sy: [vy + 14, 166], sx: [230, 298], n: 3, name: 'floor right of the stone' }] });
};
// x3t (version X, the reduction bay): a one-point camera like a3t; props stand on the slab floor either side of the gear train
// (the shot's own horizon, eye height and focal length; the floor shows at both bottom corners in every thumb)
PL.maps['drivers/x3t'] = (P, sc) => {
  const eye = P.eye ?? 1.7, vy = P.vy ?? 86, vx = P.vx ?? 150, fy = 162;
  return PL.quickMap({ label: 'reduction bay floor', horizon: vy, vx, front: { y: fy, personPx: ((fy - vy) * 1.7) / eye },
    floors: [{ sy: [Math.max(vy + 20, 128), 168], sx: [2, 100], n: 4, name: 'floor, left' }, { sy: [Math.max(vy + 20, 128), 168], sx: [200, 298], n: 5, name: 'floor, right' }] });
};
PL.maps['drivers/y3t'] = PL.maps['drivers/x3t'];
// z3t: as x3t, but the left floor stops short of the stone's plinth (it fills the middle of the floor in the pick)
PL.maps['drivers/z3t'] = (P, sc) => {
  const eye = P.eye ?? 1.7, vy = P.vy ?? 86, vx = P.vx ?? 150, fy = 162;
  return PL.quickMap({ label: 'reduction bay floor, the stone in the middle', horizon: vy, vx, front: { y: fy, personPx: ((fy - vy) * 1.7) / eye },
    floors: [{ sy: [Math.max(vy + 20, 128), 168], sx: [2, 84], n: 5, name: 'floor, left' }, { sy: [Math.max(vy + 20, 128), 168], sx: [200, 298], n: 5, name: 'floor, right' }] });
};
}
PL.maps['drivers/z4-3t'] = (P, sc) => {
  const eye = P.eye ?? 1.7, vy = P.vy ?? 86, vx = P.vx ?? 150, fy = 162;
  return PL.quickMap({ label: 'reduction bay floor, the stone at the left', horizon: vy, vx, front: { y: fy, personPx: ((fy - vy) * 1.7) / eye },
    floors: [{ sy: [Math.max(vy + 20, 128), 168], sx: [2, 298], n: 10, name: 'floor, all across' }] });
};
PL.maps['drivers/z5-3t'] = PL.maps['drivers/z4-3t'];

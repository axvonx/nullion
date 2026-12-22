// Props for Landauer limit (abyss, four colours): the layer's own game props as small 3D forms, and a map for each version.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const K0 = '#03040a', K1 = '#101c40', K2 = '#4ca8d6', K3 = '#e6f8ff';
PL.ramps.landauer = {
  'p.steel': [K0, K1, K2, K3],
  'p.dark': [K0, K0, K1],
  'p.glass': [K1, K2, K3, K3],
  'p.lamp': [K2, K3, K3, K3],
  'p.panel': [K1, K1, K2, K3],
};
PL.fill.landauer = 0.4;

// The thermometer (la-thermometer): a tall column thermometer on a stake.
PL.model('la-thermometer', { name: 'Thermometer', layer: 'landauer', mount: 'floor', prims: [
  cyl('y', [0, 1, 0], 6, 1, 'p.steel'), box([-3, 1, -1.2], [3, 60, 1.2], 'p.panel'), cyl('y', [0, 32, -1.4], 0.9, 30, 'p.lamp'),
  sph([0, 4, -1.4], 3.2, 'p.lamp'), [10, 20, 30, 40, 50].map((y) => box([-3.2, y, -1.5], [-1.6, y + 0.8, -1.2], 'p.dark')),
] });
// The bellows (la-bellows): a piston bellows that squeezes a bit of gas.
PL.model('la-bellows', { name: 'Bellows', layer: 'landauer', mount: 'floor', prims: [
  box([-14, 0, -10], [14, 3, 10], 'p.steel'),
  Array.from({ length: 7 }, (_, k) => cyl('y', [0, 6 + k * 4.4, 0], k % 2 ? 11 : 8.5, 1.9, k % 2 ? 'p.panel' : 'p.steel')),
  cyl('y', [0, 38, 0], 12, 1.6, 'p.steel'), cap([0, 39, 0], [0, 54, 0], 1.6, 'p.steel'), cap([-8, 54, 0], [8, 54, 0], 1.6, 'p.steel'), sph([-9, 54, 0], 2, 'p.lamp'),
  cap([11, 12, 0], [20, 12, 0], 1.3, 'p.steel'),
] });
// The calorimeter (la-calorimeter): an insulated can with a lid, a probe and a lead to a gauge.
PL.model('la-calorimeter', { name: 'Calorimeter', layer: 'landauer', mount: 'floor', prims: [
  cyl('y', [0, 14, 0], 15, 14, 'p.steel'), cyl('y', [0, 29.5, 0], 16, 1.6, 'p.panel'), cyl('y', [0, 18, 0], 15.2, 0.8, 'p.dark'),
  cap([4, 31, 0], [4, 48, 0], 1.1, 'p.steel'), sph([4, 49, 0], 1.8, 'p.lamp'),
  box([13, 22, -3], [24, 34, 3], 'p.dark'), cyl('z', [18.5, 28, -3.2], 3.2, 0.5, 'p.lamp'), cap([8, 30, 0], [14, 30, 0], 0.6, 'p.dark'),
] });
// The radiator (la-radiator): a cast-iron finned radiator, the place the heat goes.
PL.model('la-radiator', { name: 'Radiator', layer: 'landauer', mount: 'floor', prims: [
  Array.from({ length: 7 }, (_, k) => box([-27 + k * 8, 6, -4], [-23 + k * 8, 56, 4], 'p.steel', { tone: k % 2 ? -0.05 : 0.04 })),
  box([-28, 2, -5], [28, 8, 5], 'p.steel'), box([-28, 54, -5], [28, 60, 5], 'p.steel'),
  box([-26, 0, -4], [-20, 2, 4], 'p.dark'), box([20, 0, -4], [26, 2, 4], 'p.dark'), cyl('z', [30, 57, 0], 3, 3, 'p.panel'),
] });
// The pendulum (la-pendulum): a bob on a string from an A-frame, swung out and let go.
PL.model('la-pendulum', { name: 'Pendulum', layer: 'landauer', mount: 'floor', prims: [
  cap([-10, 0, -8], [0, 62, 0], 1.3, 'p.steel'), cap([10, 0, -8], [0, 62, 0], 1.3, 'p.steel'), cap([0, 0, 9], [0, 62, 0], 1.3, 'p.steel'),
  cap([0, 62, 0], [14, 22, -2], 0.5, 'p.panel'), sph([15, 18, -2], 5, 'p.lamp'), cap([-5, 28, -5], [5, 28, -5], 0.9, 'p.steel'),
] });

// ---- maps ------------------------------------------------------------------------------------------------------------
// a: the beach: the sand is the floor, from the shoreline down; the sea and sky are never used.
PL.maps['landauer/a'] = (P, sc) => PL.quickMap({ horizon: 84, vx: 150, front: { y: 160, personPx: 60 }, label: 'beach',
  floors: [{ sy: [126, 168], sx: [4, 296], n: 4, name: 'sand' }] });
// b: the playa: the whole ground band below the horizon haze.
PL.maps['landauer/b'] = (P, sc) => PL.quickMap({ horizon: 68, vx: 150, front: { y: 160, personPx: 95 }, label: 'playa',
  floors: [{ sy: [104, 168], sx: [4, 296], n: 4, name: 'playa' }] });
// b3d: the playa in depth: eye 1.7 m, horizon y 70; the cracked ground is the floor.
PL.maps['landauer/b3d'] = (P, sc) => PL.quickMap({ horizon: P.vy ?? 70, vx: 150, front: { y: 168, personPx: 98 }, label: 'playa floor',
  floors: [{ sy: [112, 168], sx: [4, 296], n: 5, name: 'playa' }] });
PL.maps['landauer/b3t'] = (P, sc) => PL.maps['landauer/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
// c3d: the black hole: the trench lip in the near corners is the floor (horizon y 96, the camera level with the hole)
PL.maps['landauer/c3d'] = (P, sc) => PL.quickMap({ horizon: P.cy ?? 96, vx: 150, front: { y: 168, personPx: 26 }, label: 'trench lip',
  floors: [{ sy: [148, 168], sx: [4, 88], n: 2, name: 'lip left' }, { sy: [148, 168], sx: [212, 296], n: 2, name: 'lip right' }] });
PL.maps['landauer/c3t'] = (P, sc) => PL.maps['landauer/c3d'](P, sc); // the three.js rebuild of c3d: same camera and layout
// x3d: the black hole at the bottom of the mountain: the rock lip in the near corners is the floor; in the shaft shot (P.walls) the rock faces take the outer
// part of each corner, so the floor is the strip between the frame edge and the wall
PL.maps['landauer/x3d'] = (P, sc) => PL.quickMap({ horizon: P.cy ?? 96, vx: 150, front: { y: 168, personPx: 26 }, label: 'rock lip',
  floors: P.walls ? [{ sy: [152, 168], sx: [4, 40], n: 2, name: 'lip left' }, { sy: [152, 168], sx: [260, 296], n: 2, name: 'lip right' }]
    : [{ sy: [148, 168], sx: [4, 88], n: 2, name: 'lip left' }, { sy: [148, 168], sx: [212, 296], n: 2, name: 'lip right' }] });
PL.maps['landauer/x3t'] = (P, sc) => PL.maps['landauer/x3d'](P, sc);
}
PL.maps['landauer/y3t'] = PL.maps['landauer/x3t'];
PL.maps['landauer/z3t'] = PL.maps['landauer/x3t'];
PL.maps['landauer/z4-3t'] = PL.maps['landauer/x3t'];

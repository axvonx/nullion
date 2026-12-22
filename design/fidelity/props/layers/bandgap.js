// Props for Band gap (abyss, four colours): the layer's own game props as small 3D forms, and a map for each version.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const K0 = '#03040a', K1 = '#101c40', K2 = '#4ca8d6', K3 = '#e6f8ff';
PL.ramps.bandgap = {
  'p.steel': [K0, K1, K2, K3],
  'p.dark': [K0, K0, K1],
  'p.glass': [K1, K2, K3, K3],
  'p.lamp': [K2, K3, K3, K3],
  'p.panel': [K1, K1, K2, K3],
};
PL.fill.bandgap = 0.4;

// The ripple tank (bg-wave-tank): a shallow glass-bottomed tray on four legs with a ring wave in it.
PL.model('bg-wave-tank', { name: 'Ripple tank', layer: 'bandgap', mount: 'floor', prims: [
  [[-32, -20], [32, -20], [-32, 20], [32, 20]].map(([x, z]) => cap([x, 0, z], [x, 46, z], 1.8, 'p.steel')),
  box([-36, 46, -24], [36, 52, 24], 'p.steel'), box([-33, 50, -21], [33, 52.5, 21], 'p.glass'),
  ring('y', [-6, 52.6, 0], 5, 0.8, 'p.lamp', 18), ring('y', [-6, 52.6, 0], 11, 0.8, 'p.lamp', 22), ring('y', [-6, 52.6, 0], 17, 0.8, 'p.lamp', 28),
  cap([-6, 60, 0], [-6, 52.6, 0], 0.8, 'p.steel'), box([-9, 60, -2], [-3, 64, 2], 'p.steel'),
] });
// The photon lamp (bg-photon-lamp): a lamp on a stand throwing a beam; its bead is on the upper shelf.
PL.model('bg-photon-lamp', { name: 'Photon lamp', layer: 'bandgap', mount: 'floor', prims: [
  cyl('y', [0, 1.5, 0], 12, 1.5, 'p.steel'), cyl('y', [0, 30, 0], 2.2, 28, 'p.steel'),
  cyl('z', [0, 62, 0], 10, 8, 'p.steel'), cyl('z', [0, 62, -8.5], 8, 0.6, 'p.lamp'), sph([0, 62, 2], 7, 'p.glass'),
  box([-3, 48, -3], [3, 52, 3], 'p.panel'), sph([0, 54, 0], 2.2, 'p.lamp'),
] });
// The LED bulb (bg-led-bulb): a bare bulb on its cord.
PL.model('bg-led-bulb', { name: 'Bare bulb', layer: 'bandgap', mount: 'hang', prims: [
  cap([0, 0, 0], [0, -22, 0], 0.8, 'p.dark'), cyl('y', [0, -26, 0], 3, 4, 'p.steel'), sph([0, -36, 0], 8, 'p.glass'),
  cap([-2, -34, 0], [-2, -38, 0], 0.6, 'p.lamp'), cap([2, -34, 0], [2, -38, 0], 0.6, 'p.lamp'), cap([-2, -38, 0], [2, -38, 0], 0.6, 'p.lamp'),
] });
// The Fermi gauge (bg-fermi-gauge): a panel gauge reading the level the electrons fill to.
PL.model('bg-fermi-gauge', { name: 'Fermi gauge', layer: 'bandgap', mount: 'wall', prims: [
  box([-14, 8, -2], [14, 36, 0], 'p.steel'), cyl('z', [0, 22, -3], 11, 1.4, 'p.panel', { tex(p) {
    const a = Math.atan2(p[1] - 22, p[0]), r = Math.hypot(p[0], p[1] - 22);
    if (r < 2.4) return { m: 'p.dark' };
    if (r > 8 && Math.abs(((a * 7 / Math.PI) % 1 + 1) % 1 - 0.5) > 0.42) return { m: 'p.dark' };
    return null; } }),
  ring('z', [0, 22, -4.5], 11.5, 1.2, 'p.steel', 20), cap([0, 22, -4.8], [5, 28, -4.8], 0.7, 'p.lamp'),
] });
// The dopant cruet (bg-dopant-cruet): a flask of dopant on a ring stand.
PL.model('bg-dopant-cruet', { name: 'Dopant flask', layer: 'bandgap', mount: 'floor', prims: [
  cyl('y', [0, 1, 0], 11, 1, 'p.steel'), cyl('y', [0, 22, 0], 1.6, 21, 'p.steel'), ring('y', [0, 38, 0], 8, 1.3, 'p.steel', 14),
  sph([0, 46, 0], 9, 'p.glass'), sph([0, 44, 0], 6.4, 'p.lamp'), cyl('y', [0, 58, 0], 3, 5, 'p.glass'), cyl('y', [0, 64, 0], 3.6, 1.6, 'p.steel'),
] });

// ---- maps, fitted to each version's picked shot ----------------------------------------------------------------------
// a: the lab. The floor band in front of the table, the wall above the table, the duct as the rail.
PL.maps['bandgap/a'] = (P, sc) => PL.quickMap({ horizon: 100, vx: 150, front: { y: 168, personPx: 100 }, label: 'lab',
  floors: [{ sy: [153, 168], sx: [6, 294], n: 3, name: 'floor' }],
  walls: [{ base: 150, sx: [10, 290], sy: [30, 106], n: 2, name: 'wall' }],
  hangs: [{ base: 150, sx: [10, 290], y: 20, n: 1, name: 'duct' }] });
// b: the sea arch: the props stand on the foreshore shelf at the bottom of the frame.
PL.maps['bandgap/b'] = (P, sc) => PL.quickMap({ horizon: 100, vx: 150, front: { y: 168, personPx: 95 }, label: 'foreshore',
  floors: [{ sy: [152, 168], sx: [6, 294], n: 5, name: 'shingle foreshore' }] });
// b3d: the sea arch in depth: the camera stands on the shingle (eye 1.7 m, horizon y 88); the foreshore is the floor.
PL.maps['bandgap/b3d'] = (P, sc) => PL.quickMap({ horizon: P.vy ?? 88, vx: 150, front: { y: 168, personPx: 80 }, label: 'shingle',
  floors: [{ sy: [148, 168], sx: [50, 296], n: 5, name: 'shingle' }] });
PL.maps['bandgap/b3t'] = (P, sc) => PL.maps['bandgap/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
// c3d / c3t: the great wall. The props stand on the stone quay at the bottom of the frame, between the two lantern posts; the eye is 2.2 m
// up (default), the quay's near edge lies 6.5 m out, the floor visible from y 137 to 170.
PL.maps['bandgap/c3d'] = (P, sc) => {
  const vy = P.vy ?? 80, f = P.f ?? 170, E = P.eye ?? 2.2, y0 = vy + (f * E) / 6.45, y1 = Math.min(168, vy + (f * E) / 4.0);
  return PL.quickMap({ label: 'quay', horizon: vy, vx: P.vx ?? 150, front: { y: y1, personPx: (f * 1.7) / ((f * E) / (y1 - vy)) },
    floors: [{ name: 'quay', sy: [Math.ceil(y0) + 2, y1], sx: [10, 290], n: 4 }] });
};
PL.maps['bandgap/c3t'] = (P, sc) => PL.maps['bandgap/c3d'](P, sc); // the three.js rebuild of c3d: same camera and layout
// d3d / d3t: the ridge and the ball. Props stand on the sand at the bottom of whatever shot is picked: the floor band runs from
// where the sand is 2.2 times the bottom row's depth (at most 40 m) down to the bottom row, whose depth gives the person's size.
PL.maps['bandgap/d3d'] = (P, sc) => {
  const vy = P.vy ?? 98, f = P.f ?? 170, E = P.eye ?? 3.2, y1 = 168, z1 = (f * E) / (y1 - vy), y0 = Math.min(y1 - 7, vy + (f * E) / Math.min(z1 * 2.2, 40));
  return PL.quickMap({ label: 'sand', horizon: vy, vx: P.vx ?? 150, front: { y: y1, personPx: (f * 1.7) / z1 }, floors: [{ name: 'sand', sy: [Math.ceil(y0), y1], sx: [10, 290], n: 4 }] });
};
PL.maps['bandgap/d3t'] = (P, sc) => PL.maps['bandgap/d3d'](P, sc); // the three.js rebuild of d3d: same camera and layout
// x3t: the cut plate under the lattice of lights. Props stand on the plate's top at the bottom of the frame: the floor band runs from
// where the plate is 2.2 times the bottom row's depth (at most 40 m) down to the bottom row, whose depth gives the person's size.
PL.maps['bandgap/x3t'] = (P, sc) => {
  const vy = P.vy ?? 70, f = P.f ?? 170, E = P.eye ?? 9, y1 = 168, z1 = (f * E) / (y1 - vy), y0 = Math.min(y1 - 7, vy + (f * E) / Math.min(z1 * 2.2, 40));
  return PL.quickMap({ label: 'plate', horizon: vy, vx: P.vx ?? 150, front: { y: y1, personPx: (f * 1.7) / z1 }, floors: [{ name: 'plate', sy: [Math.ceil(y0), y1], sx: [10, 290], n: 4 }] });
};
}
{ window.PL.maps['bandgap/y3t'] = (P, sc) => window.PL.maps['bandgap/x3t'](P, sc); }

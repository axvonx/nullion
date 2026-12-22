// Bus props: the layer's own game props (bf-iommu, bf-dmaring, bf-mmio, bf-tlp, bf-msix) as small 3D forms, in the layer's four colours.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K, T = Math.PI * 2;
PL.ramps['bus-fabric'] = {
  // written in pcie-neon's muted cyan, magenta and grey-white (palettes.js); each version's own palette snaps them
  'p.cy': [SP_PAL['pcie-neon'].ink[1], SP_PAL['pcie-neon'].cyan[1], SP_PAL['pcie-neon'].cyan[2], SP_PAL['pcie-neon'].cyan[4]],
  'p.mag': [SP_PAL['pcie-neon'].ink[1], SP_PAL['pcie-neon'].magenta[1], SP_PAL['pcie-neon'].magenta[2], SP_PAL['pcie-neon'].magenta[4]],
  'p.white': [SP_PAL['pcie-neon'].ink[1], SP_PAL['pcie-neon'].white[0], SP_PAL['pcie-neon'].white[2], SP_PAL['pcie-neon'].white[3]],
  'p.dark': [SP_PAL['pcie-neon'].ink[0], SP_PAL['pcie-neon'].ink[1], SP_PAL['pcie-neon'].magenta[0]],
};
PL.fill['bus-fabric'] = 0.5;
PL.model('bf-iommu', { name: 'Toll booth', layer: 'bus-fabric', mount: 'floor', prims: [
  box([-18, 0, -14], [18, 50, 14], 'p.cy'), box([-14, 26, -15], [14, 42, -14], 'p.dark'), box([-22, 50, -18], [22, 56, 18], 'p.mag'),
  cyl('y', [26, 12, -4], 3, 12, 'p.white'),
  [0, 1, 2, 3, 4, 5].map((k) => box([24 + k * 11, 28, -3], [24 + (k + 1) * 11, 34, 3], k % 2 ? 'p.white' : 'p.mag')),
] });
PL.model('bf-dmaring', { name: 'Packet turntable', layer: 'bus-fabric', mount: 'floor', prims: [
  cyl('y', [0, 17, 0], 5, 17, 'p.white'), cyl('y', [0, 2, 0], 16, 2, 'p.cy'),
  cyl('y', [0, 36, 0], 38, 2.5, 'p.cy'),
  [0, 1, 2, 3, 4, 5].map((k) => box([Math.cos(k * T / 6) * 28 - 6, 38.5, Math.sin(k * T / 6) * 28 - 6], [Math.cos(k * T / 6) * 28 + 6, 50, Math.sin(k * T / 6) * 28 + 6], k % 2 ? 'p.mag' : 'p.white')),
] });
PL.model('bf-mmio', { name: 'Post box', layer: 'bus-fabric', mount: 'floor', prims: [
  cyl('y', [0, 38, 0], 16, 38, 'p.mag'), sph([0, 76, 0], 16, 'p.mag'),
  box([-10, 56, -16.4], [10, 60, -14], 'p.dark'), cyl('y', [0, 2, 0], 19, 2, 'p.dark'),
  box([-8, 30, -16.4], [8, 44, -15.5], 'p.white'),
] });
PL.model('bf-tlp', { name: 'Parcel with a label', layer: 'bus-fabric', mount: 'floor', prims: [
  box([-30, 0, -22], [30, 34, 22], 'p.white'), box([-5, 0, -22.5], [5, 34, 22.5], 'p.mag'), box([-30.5, 12, -3], [30.5, 18, 3], 'p.mag'),
  box([8, 22, -23], [26, 31, -22.4], 'p.cy'), box([11, 24.5, -23.4], [23, 26, -22.8], 'p.dark'),
] });
PL.model('bf-msix', { name: 'Interrupt panel', layer: 'bus-fabric', mount: 'wall', prims: [
  box([-22, 0, -3], [22, 32, 0], 'p.dark'),
  [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((c) => box([-18 + c * 8, 4 + r * 7, -5], [-12.5 + c * 8, 8.5 + r * 7, -3], (r * 5 + c) % 3 === 0 ? 'p.mag' : 'p.cy'))),
] });
const FLOORS = ['bf-iommu', 'bf-dmaring', 'bf-mmio', 'bf-tlp'];
// bus-fabric/a is seen from above; quickMap has one front-facing pinhole camera only, so the props stand upright on the roofs and are not seen from above.
PL.maps['bus-fabric/a'] = (P, sc) => PL.quickMap({ label: 'corner roofs', horizon: -40, front: { y: 32, personPx: 32 },
  floors: [{ sy: [10, 32], sx: [4, 124], n: 2, only: FLOORS }, { sy: [138, 166], sx: [4, 124], n: 2, only: FLOORS }, { sy: [138, 166], sx: [272, 296], n: 1, only: FLOORS }] });
PL.maps['bus-fabric/b'] = (P, sc) => PL.quickMap({ label: 'dune', horizon: 94, front: { y: 152, personPx: 60 },
  floors: [{ sy: [142, 166], sx: [4, 296], n: 4, only: FLOORS }] });
PL.maps['bus-fabric/b3d'] = (P, sc) => PL.quickMap({ label: 'beach sand', horizon: P.vy ?? 100, front: { y: 150, personPx: 28 },
  floors: [{ sy: [130, 168], sx: [140, 298], n: 4, only: FLOORS }] });
PL.maps['bus-fabric/b3t'] = (P, sc) => PL.maps['bus-fabric/b3d'](P, sc);
// the signal culvert (c3d, c3t): the towpath left of the lanes; its top is 0.4 m above the water, the eye P.eye (default 1.7)
PL.maps['bus-fabric/c3d'] = (P, sc) => {
  const vy = P.vy ?? 78, E = (P.eye ?? 1.7) - 0.4, mir = (a, b) => (P.mirror ? [300 - b, 300 - a] : [a, b]);
  return PL.quickMap({ label: 'towpath', horizon: vy, vx: P.mirror ? 300 - (P.vx ?? 200) : (P.vx ?? 200), front: { y: 160, personPx: ((160 - vy) * 1.7) / E },
    floors: [{ name: 'towpath', sy: [118, 169], sx: mir(20, 150), n: 4, only: FLOORS }] });
};
PL.maps['bus-fabric/c3t'] = (P, sc) => PL.maps['bus-fabric/c3d'](P, sc);
// the switch wall (d3d, d3t): the walkway in front of the wall, lit in two low pools; the eye P.eye above it
PL.maps['bus-fabric/d3d'] = (P, sc) => {
  const vy = P.vy ?? 104, E = P.eye ?? 1.5, f = P.f ?? 135, zAt = (y) => (f * E) / (y - vy);
  return PL.quickMap({ label: 'walkway', horizon: vy, vx: P.vx ?? 130, front: { y: 164, personPx: (f * 1.7) / zAt(164) },
    floors: [{ name: 'walkway', sy: [138, 168], sx: [8, 124], n: 3, only: FLOORS }, { name: 'walkway right', sy: [138, 168], sx: [180, 294], n: 2, only: FLOORS }] });
};
PL.maps['bus-fabric/d3t'] = (P, sc) => PL.maps['bus-fabric/d3d'](P, sc);
// version X (conveyor junction): the near pad is a clear board-marked slab (z up to 6.6 m); props stand on it at every shot
PL.maps['bus-fabric/x3t'] = (P, sc) => {
  const D = { vx: 190, vy: 44, f: 100, eye: 4.8, ex: 1.5, ez: 0 }, p = { ...D, ...P }, zAt = (y) => (p.f * p.eye) / (y - p.vy);
  const zmax = 6.2 - p.ez, top = Math.min(150, Math.round(p.vy + (p.f * p.eye) / zmax)), bot = 167;
  return PL.quickMap({ label: 'pad slab', horizon: p.vy, vx: p.vx, front: { y: 164, personPx: (p.f * 1.7) / zAt(164) },
    floors: [{ name: 'pad left', sy: [top, bot], sx: [8, 120], n: 2, only: FLOORS }, { name: 'pad right', sy: [top, bot], sx: [180, 292], n: 2, only: FLOORS }] });
};
}
PL.maps['bus-fabric/y3t'] = PL.maps['bus-fabric/x3t'];

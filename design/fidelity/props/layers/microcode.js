// Microcode props: the layer's own set (tape cartridge, FDIV abacus, fuse, seal, camshaft), as small 3D forms.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
const K = '#0e040c', D = '#4e1440', M = '#aa408c', L = '#fac4ec';
PL.ramps.microcode = {
  'p.body': [K, D, M, M, L], 'p.dark': [K, K, D], 'p.light': [D, M, L, L], 'p.wax': [K, D, M, L], 'p.wood': [K, D, D, M, M],
};
PL.fill.microcode = 0.4;
// the patch cartridge on a stand: two reels behind a window, a label
PL.model('mc-cartridge', { name: 'Patch cartridge', layer: 'microcode', mount: 'floor', prims: [
  box([-12, 0, -8], [12, 4, 8], 'p.wood'), box([-9, 4, -5], [9, 34, 5], 'p.body'),
  box([-7, 17, -5.6], [7, 29, -5], 'p.dark'),
  ring('z', [-3.6, 23, -5.8], 3.4, 1, 'p.light', 14), ring('z', [3.6, 23, -5.8], 3.4, 1, 'p.light', 14),
  sph([-3.6, 23, -5.8], 1.2, 'p.light'), sph([3.6, 23, -5.8], 1.2, 'p.light'),
  box([-7, 7, -5.4], [7, 14, -5], 'p.light'), box([-5, 9, -5.6], [3, 10, -5.3], 'p.dark'),
] });
// the FDIV abacus: five rows of beads, one row with beads missing
PL.model('mc-fdiv', { name: 'FDIV abacus', layer: 'microcode', mount: 'floor', prims: (() => {
  const p = [box([-16, 0, -4], [-13, 34, 4], 'p.wood'), box([13, 0, -4], [16, 34, 4], 'p.wood'), box([-16, 31, -4], [16, 34, 4], 'p.wood'), box([-16, 0, -4], [16, 3, 4], 'p.wood')];
  for (let r = 0; r < 5; r++) { const y = 7 + r * 5.2; p.push(cyl('x', [0, y, 0], 0.5, 13, 'p.dark')); const n = r === 2 ? 2 : 7; for (let k = 0; k < n; k++) p.push(sph([-11 + k * 3.2 + (r === 2 ? k * 9 : 0), y, -0.5], 1.9, 'p.light')); }
  return p;
})() });
// the camshaft the microcode steps through: a shaft on two bearings with offset cams
PL.model('mc-camshaft', { name: 'Camshaft', layer: 'microcode', mount: 'floor', prims: (() => {
  const p = [box([-24, 0, -6], [-18, 15, 6], 'p.body'), box([18, 0, -6], [24, 15, 6], 'p.body'), box([-26, 0, -7], [26, 2, 7], 'p.wood'), cyl('x', [0, 14, 0], 2, 26, 'p.light')];
  for (let i = 0; i < 5; i++) p.push(cyl('x', [-14 + i * 7, 14 + ((i * 7) % 5 - 2) * 0.8, 0], 5, 1.6, 'p.body', { tone: 0.05 }));
  return p;
})() });
// a fuse board on the wall, one fuse blown
PL.model('mc-fuse', { name: 'Fuse board', layer: 'microcode', mount: 'wall', prims: (() => {
  const p = [box([-16, 6, -2], [16, 34, 0], 'p.dark'), box([-15, 7, -2.6], [15, 33, -2], 'p.body')];
  for (let k = 0; k < 4; k++) { const x = -10.5 + k * 7; p.push(box([x - 2.2, 12, -3.4], [x + 2.2, 28, -2.6], 'p.dark'), cyl('y', [x, 20, -4.6], 1.8, 7, k === 2 ? 'p.dark' : 'p.light')); p.push(cyl('y', [x, 28.5, -4.6], 2.1, 0.8, 'p.body')); }
  return p;
})() });
// the ROM seal: a wax seal on a ribbon
PL.model('mc-seal', { name: 'ROM seal', layer: 'microcode', mount: 'wall', prims: [
  box([-3, 0, -1.5], [-0.5, 14, -0.6], 'p.light'), box([0.5, 0, -1.5], [3, 14, -0.6], 'p.light'),
  cyl('z', [0, 22, -2], 11, 2, 'p.wax'), ring('z', [0, 22, -4.2], 8.5, 1.1, 'p.wax', 18, 0, 6.283), cyl('z', [0, 22, -4], 4.5, 0.7, 'p.dark'), sph([0, 22, -4.6], 2, 'p.light'),
] });
const mapOf = (o) => (P, sc) => PL.quickMap(o);
PL.maps['microcode/a'] = mapOf({ horizon: 100, front: { y: 165, personPx: 170 }, floors: [{ sy: [154, 168], sx: [0, 300] }], walls: [{ base: 150, sx: [95, 128], sy: [60, 120] }], label: 'microcode/a' });
PL.maps['microcode/b'] = mapOf({ horizon: 100, front: { y: 162, personPx: 150 }, floors: [{ sy: [152, 168], sx: [0, 300] }], walls: [{ base: 148, sx: [130, 190], sy: [30, 100] }], label: 'microcode/b' });
PL.maps['microcode/a3d'] = mapOf({ horizon: 66, front: { y: 160, personPx: 150 }, floors: [{ sy: [120, 168], sx: [0, 200], n: 4 }], label: 'microcode/a3d' });
PL.maps['microcode/a3t'] = (P, sc) => { const m = PL.quickMap({ horizon: P.vy, vx: P.vx, front: { y: 160, personPx: ((160 - P.vy) * 170) / P.cam }, floors: [{ sy: [P.vy + 30, 168], sx: [0, 300], n: 4 }], label: 'microcode/a3t' }), f = m.regions[0]; m.regions = [{ ...f, sx: null, X: [-180, 300], Z: [f.Z[0], 1700] }]; return m; }; // a3t: the scene's own camera (cm, X right); props stand on the aisle's boards in front of the rope frames, never on a frame or the wall
PL.maps['microcode/c3d'] = (P, sc) => { const eye = P.eye ?? 1.1, vy = P.vy ?? 82, m = PL.quickMap({ horizon: vy, vx: P.vx ?? 150, front: { y: 160, personPx: ((160 - vy) * 170) / (eye * 100) }, floors: [{ sy: [vy + 80, 168], sx: [0, 300], n: 4 }], label: 'microcode/c3d' }), f = m.regions[0]; m.regions = [{ ...f, sx: null, X: [-170, 170], Z: [f.Z[0], f.Z[0] + 80] }]; return m; }; // c3d: props stand on the lit floor strip in front of the plinth, never on the machine
PL.maps['microcode/c3t'] = (P, sc) => PL.maps['microcode/c3d'](P, sc);
}
// microcode/x3t (X, the sequence in the vein): each thumb's own camera; `fl` is the screen rows and columns of the ledge a
// prop may stand on, `pp` how tall a person is in pixels at the ledge's front.
{
const PL = window.PL;
PL.maps['microcode/x3t'] = (P, sc) => { const fl = P.fl ?? [150, 168, 8, 150]; return PL.quickMap({ horizon: P.vy ?? 92, vx: P.vx ?? 70, front: { y: fl[1], personPx: P.pp ?? 78 }, label: 'the miner\u2019s ledge', floors: [{ sy: [fl[0], fl[1]], sx: [fl[2], fl[3]], n: 4 }] }); };
}
{
window.PL.maps['microcode/y3t'] = window.PL.maps['microcode/x3t'];
}
{
window.PL.maps['microcode/t1-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t2-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t3-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t4-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t5-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t6-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t7-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t8-3t'] = window.PL.maps['microcode/x3t'];
window.PL.maps['microcode/t9-3t'] = window.PL.maps['microcode/x3t'];
}
window.PL.maps['microcode/z4-3t'] = window.PL.maps['microcode/x3t'];

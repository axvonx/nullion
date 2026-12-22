// Microarchitecture props: ticket-rail stand (ROB), semaphore (predictor), drawer cabinet (L1), pigeonholes (register file), clock.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
const K = '#040c18', D = '#123866', M = '#3ab2e6', L = '#e4f8ff';
PL.ramps.uarch = { 'p.steel': [K, D, M, M, L], 'p.dark': [K, K, D], 'p.light': [D, M, L, L], 'p.card': [D, M, L, L], 'p.tin': [K, D, D, M, L] };
PL.fill.uarch = 0.4;
PL.model('ua-rob', { name: 'Ticket-rail stand', layer: 'uarch', mount: 'floor', prims: (() => {
  const p = [box([-20, 0, -7], [20, 4, 7], 'p.steel'), box([-18, 4, -1], [-16, 40, 1], 'p.steel'), box([16, 4, -1], [18, 40, 1], 'p.steel'), cyl('x', [0, 40, 0], 1.2, 18, 'p.steel')];
  for (let k = 0; k < 4; k++) p.push(box([-12 + k * 7.5 - 3, 20, -2 - k * 0.2], [-12 + k * 7.5 + 3, 38, -1 - k * 0.2], k === 3 ? 'p.light' : 'p.card'), box([-12 + k * 7.5 - 0.3, 38, -1.6], [-12 + k * 7.5 + 0.3, 40, -1.4], 'p.dark'));
  return p;
})() });
PL.model('ua-bpred', { name: 'Branch semaphore', layer: 'uarch', mount: 'floor', prims: [
  cyl('y', [0, 2, 0], 10, 2, 'p.steel'), cyl('y', [0, 28, 0], 2, 24, 'p.steel'), sph([0, 52, 0], 3, 'p.light'),
  cap([0, 48, -2], [20, 40, -2], 1.8, 'p.light'), cap([0, 48, -2], [-8, 52, -2], 1.4, 'p.steel'), box([14, 36, -3.2], [24, 44, -2.2], 'p.light'),
] });
PL.model('ua-l1', { name: 'Cache cabinet', layer: 'uarch', mount: 'floor', prims: (() => {
  const p = [box([-16, 0, -10], [16, 44, 10], 'p.steel')];
  for (let r = 0; r < 3; r++) { const y = 4 + r * 13, out = r === 0 ? 8 : 0.6; p.push(box([-14, y, -10 - out], [14, y + 10, -10], r === 0 ? 'p.light' : 'p.tin'), box([-3, y + 6, -10.8 - out], [3, y + 7.4, -10 - out], 'p.dark')); }
  return p;
})() });
PL.model('ua-regfile', { name: 'Register pigeonholes', layer: 'uarch', mount: 'wall', prims: (() => {
  const p = [box([-20, 8, -2], [20, 36, 0], 'p.dark')];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x = -18 + c * 9.2, y = 10 + r * 13; p.push(box([x, y, -6], [x + 8.2, y + 12, -2], 'p.tin'), box([x + 1, y + 1, -6.2], [x + 7.2, y + 11, -5.6], 'p.dark'), box([x + 2, y + 2 + (c + r) % 3, -6.4], [x + 6, y + 8, -6], 'p.card')); }
  return p;
})() });
PL.model('ua-clock', { name: 'Clock face', layer: 'uarch', mount: 'wall', prims: [
  cyl('z', [0, 24, -2], 14, 2, 'p.steel'), ring('z', [0, 24, -4.2], 13, 1.4, 'p.light', 20, 0, 6.283), cyl('z', [0, 24, -4], 11.5, 0.4, 'p.card'),
  cap([0, 24, -4.8], [0, 33, -4.8], 0.8, 'p.dark'), cap([0, 24, -5.2], [6, 19, -5.2], 0.8, 'p.dark'), sph([0, 24, -5.2], 1.6, 'p.dark'),
] });
const mapOf = (o) => (P, sc) => PL.quickMap(o);
PL.maps['uarch/a'] = mapOf({ horizon: 90, front: { y: 162, personPx: 105 }, floors: [{ sy: [146, 168], sx: [0, 300], n: 4 }], walls: [{ base: 140, sx: [100, 170], sy: [40, 95] }], label: 'uarch/a' });
PL.maps['uarch/b'] = mapOf({ horizon: 84, front: { y: 126, personPx: 80 }, floors: [{ sy: [132, 152], sx: [0, 118] }, { sy: [130, 166], sx: [172, 250] }, { sy: [154, 168], sx: [0, 250] }], label: 'uarch/b' });
}
// uarch/a3d: the camera's own numbers (a person at floor y is sy - vy px tall)
PL.maps['uarch/a3d'] = (P, sc) => PL.quickMap({ horizon: P.vy, vx: P.vx, front: { y: 160, personPx: 160 - P.vy }, floors: [{ sy: [P.vy + 50, 168], sx: [0, 215], n: 4 }], label: 'uarch/a3d' });
PL.maps['uarch/a3t'] = (P, sc) => { const m = PL.quickMap({ horizon: P.vy, vx: P.vx, front: { y: 160, personPx: ((160 - P.vy) * 170) / P.cam }, floors: [{ sy: [P.vy + 30, 168], sx: [0, 300] }], label: 'uarch/a3t' }), f = m.regions[0]; m.regions = [{ ...f, sx: null, X: [-296, P.bx - 42], Z: [440, 1500], n: 2 }, { kind: 'cands', name: 'brick wall', n: 2, list: [560, 760, 980, 1250, 1600].flatMap((Z) => [150, 175].map((h) => ({ X: -319, Y: P.cam - h, Z, yaw: Math.PI / 2, mount: 'wall' }))) }]; return m; }; // a3t: a3d's camera; props stand on the boards between the brick wall and the belt or hang on the brick wall, facing across (cm, X right, Y down from the eye)
PL.maps['uarch/c3d'] = (P, sc) => { const m = PL.quickMap({ horizon: P.vy ?? 76, vx: P.vx ?? 140, front: { y: 160, personPx: 80 }, floors: [{ sy: [128, 168], sx: [0, 300], n: 4 }], label: 'uarch/c3d' }); return m; }; // c3d: the near quay and the approach canal's far bank at the foot of the frame
PL.maps['uarch/c3t'] = (P, sc) => PL.maps['uarch/c3d'](P, sc);
// x3t (version X, the geode): a horizontal pinhole over a flat stone floor; props stand on the open floor in the lower third of every shot
PL.maps['uarch/x3t'] = (P, sc) => { const vy = P.vy ?? 62, E = P.E ?? 220; return PL.quickMap({ horizon: vy, vx: P.vx ?? 150, front: { y: 160, personPx: ((160 - vy) * 170) / E }, floors: [{ sy: [vy + 30, 168], sx: [0, 300], n: 3 }], label: 'uarch/x3t' }); };
PL.maps['uarch/y3t'] = PL.maps['uarch/x3t'];
for (let k = 1; k <= 9; k++) PL.maps['uarch/t' + k + '-3t'] = PL.maps['uarch/x3t']; // t1-3t..t9-3t: sketches, the geode camera
for (let k = 1; k <= 9; k++) PL.maps['uarch/t' + k + '-3t'] = PL.maps['uarch/x3t']; // t1-3t..t9-3t: sketches, the geode camera
for (let k = 1; k <= 9; k++) PL.maps['uarch/t' + k + '-3t'] = PL.maps['uarch/x3t']; // t1-3t..t9-3t: sketches, the geode camera
PL.maps['uarch/z4-3t'] = (P, sc) => { const vy = P.vy ?? 38, fl = P.fl ?? [146, 168]; return PL.quickMap({ horizon: vy, vx: P.vx ?? 150, front: { y: fl[1], personPx: P.pp ?? 21 }, floors: [{ sy: [fl[0], fl[1]], sx: [0, 300], n: 3, name: 'the quay' }], label: 'uarch/z4-3t: the stone quay in front of the basin' }); };
PL.maps['uarch/z6-3t'] = (P, sc) => { const vy = P.vy ?? 30, fl = P.fl ?? [150, 168]; return PL.quickMap({ horizon: vy, vx: P.vx ?? 150, front: { y: fl[1], personPx: P.pp ?? 24 }, floors: [{ sy: [fl[0], fl[1]], sx: [0, 300], n: 3, name: 'the quay' }], label: 'uarch/z6-3t: the stone quay in front of the basin' }); };

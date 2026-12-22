// RTL props: NAND press, flip-flop latch, logic analyser, truth pegboard, state drum.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
const K = '#040c18', D = '#123866', M = '#3ab2e6', L = '#e4f8ff';
PL.ramps.rtl = { 'p.steel': [K, D, M, M, L], 'p.dark': [K, K, D], 'p.light': [D, M, L, L], 'p.tin': [K, D, D, M, L] };
PL.fill.rtl = 0.4;
PL.model('rtl-nand-press', { name: 'NAND press', layer: 'rtl', mount: 'floor', prims: [
  box([-16, 0, -8], [16, 4, 8], 'p.steel'), box([-13, 4, -3], [-9, 36, 3], 'p.steel'), box([9, 4, -3], [13, 36, 3], 'p.steel'),
  box([-14, 36, -5], [14, 42, 5], 'p.tin'), box([-3, 8, -3], [3, 34, 3], 'p.light'), box([-5, 30, -3.4], [5, 33, 3], 'p.dark'),
  cap([-8, 42, 0], [-8, 52, 0], 1.2, 'p.light'), cap([8, 42, 0], [8, 52, 0], 1.2, 'p.light'), sph([-8, 53, 0], 1.8, 'p.light'), sph([8, 53, 0], 1.8, 'p.light'),
] });
PL.model('rtl-flip-latch', { name: 'Flip-flop latch', layer: 'rtl', mount: 'floor', prims: [
  box([-10, 0, -8], [10, 4, 8], 'p.steel'), box([-8, 4, -6], [8, 22, 6], 'p.tin'), box([-6, 9, -6.6], [6, 18, -6], 'p.dark'),
  box([-4, 11, -6.8], [-0.5, 16, -6.4], 'p.light'), box([0.5, 11, -6.8], [4, 16, -6.4], 'p.steel'),
  cap([0, 22, 0], [4, 31, 0], 1.3, 'p.light'), sph([4, 31.5, 0], 2, 'p.light'),
] });
PL.model('rtl-logic-analyzer', { name: 'Logic analyser', layer: 'rtl', mount: 'floor', prims: (() => {
  const p = [box([-16, 0, -9], [16, 22, 9], 'p.steel'), box([-14, 6, -9.8], [14, 20, -9], 'p.dark')];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) p.push(box([-13 + k * 6.6, 8 + r * 4 + (k % 2) * 1.6, -10], [-10 + k * 6.6, 9 + r * 4 + (k % 2) * 1.6, -9.6], 'p.light'));
  for (let k = 0; k < 5; k++) p.push(sph([-12 + k * 6, 3, -9.6], 1.2, 'p.light'));
  return p;
})() });
PL.model('rtl-truth-pegboard', { name: 'Truth pegboard', layer: 'rtl', mount: 'wall', prims: (() => {
  const p = [box([-18, 6, -2], [18, 34, 0], 'p.dark'), box([-17, 7, -2.6], [17, 33, -2], 'p.tin')];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) p.push(cyl('z', [-12.5 + c * 5, 11 + r * 6, -4], 0.8, 1.4, (r * 3 + c * 5) % 3 ? 'p.dark' : 'p.light'));
  return p;
})() });
PL.model('rtl-state-drum', { name: 'State drum', layer: 'rtl', mount: 'floor', prims: (() => {
  const p = [box([-14, 0, -8], [-10, 26, 8], 'p.steel'), box([10, 0, -8], [14, 26, 8], 'p.steel'), box([-14, 0, -8], [14, 3, 8], 'p.steel'), cyl('x', [0, 17, 0], 8, 10, 'p.tin')];
  for (let k = 0; k < 6; k++) p.push(cyl('x', [-8 + k * 3.2, 17, 0], 8.4, 0.5, k === 3 ? 'p.light' : 'p.dark'));
  return p;
})() });
const mapOf = (o) => (P, sc) => PL.quickMap(o);
PL.maps['rtl/a'] = mapOf({ horizon: 60, front: { y: 160, personPx: 200 }, floors: [{ sy: [156, 168], sx: [0, 300] }], walls: [{ base: 112, sx: [262, 296], sy: [30, 100] }], label: 'rtl/a' });
PL.maps['rtl/b'] = mapOf({ horizon: 62, front: { y: 168, personPx: 70 }, floors: [{ sy: [152, 168], sx: [0, 300], n: 6 }], label: 'rtl/b' });
PL.maps['rtl/b3d'] = mapOf({ horizon: 60, front: { y: 160, personPx: 142 }, floors: [{ sy: [135, 168], sx: [0, 215], n: 8 }], label: 'rtl/b3d' });
PL.maps['rtl/b3t'] = (P, sc) => { const m = PL.quickMap({ horizon: P.vy, vx: P.vx, front: { y: 160, personPx: ((160 - P.vy) * 170) / P.cam }, floors: [{ sy: [P.vy + 30, 168], sx: [0, 300], n: 8 }], label: 'rtl/b3t' }), f = m.regions[0]; m.regions = [{ ...f, sx: null, X: [-300, -78], Z: [f.Z[0], 1200] }]; return m; }; // b3t: the scene's own camera (cm, X right); props stand on the jetty's planks, never on the water
// c3d / c3t: the sluice floor in plan view. Props stand on the dry flagstone between the channels (the lower left slab and the
// slab right of the long channel), never in the water; screen rectangles follow the shot's own zoom and centre.
PL.maps['rtl/c3d'] = (P, sc) => {
  const L = SCENES['rtl/c3d'].lib, q = L.shot(P), cl = (v, a, b) => Math.max(a, Math.min(b, v)), floors = [];
  for (const [x0, y0, x1, y1, n, name] of [[10, 86, 94, 158, 3, 'left slab'], [190, 74, 228, 134, 2, 'right slab']]) {
    const [a, b] = L.toS(q, x0, y0), [c, d] = L.toS(q, x1, y1), sx = [cl(a, 4, 296), cl(c, 4, 296)], sy = [cl(b, 20, 166), cl(d, 20, 166)];
    if (sx[1] - sx[0] > 8 && sy[1] - sy[0] > 8) floors.push({ sy, sx, n, name });
  }
  return PL.quickMap({ horizon: -260, vx: 150, front: { y: 160, personPx: 85 }, floors, label: 'plan: dry slabs' });
};
PL.maps['rtl/c3t'] = (P, sc) => PL.maps['rtl/c3d'](P, sc); // the three.js rebuild of c3d: same plan and layout
}
// x3t: the logic worked into a rock face. Props stand on the stone ledge along the foot of the face (y = 0, z >= 0). The floor
// bands are fitted per shot: the wall's foot line is projected through the shot's own camera (eye, target) and the ledge is
// whatever lies below it, so any shot of the scene seats props.
PL.maps['rtl/x3t'] = (P, sc) => {
  const f = 300, v = [P.tx - P.ex, P.ty - P.ey, -P.ez], l = Math.hypot(...v), F = v.map((a) => a / l);
  const rl = Math.hypot(F[2], F[0]), R = [-F[2] / rl, 0, F[0] / rl];
  const U = [F[1] * R[2] - F[2] * R[1], F[2] * R[0] - F[0] * R[2], F[0] * R[1] - F[1] * R[0]];
  const pr = (x, y, z) => { const d = [x - P.ex, y - P.ey, z - P.ez], cx = d[0] * R[0] + d[1] * R[1] + d[2] * R[2], cy = d[0] * U[0] + d[1] * U[1] + d[2] * U[2], cz = d[0] * F[0] + d[1] * F[1] + d[2] * F[2]; return cz > 0.05 ? [150 + (f * cx) / cz, 85 - (f * cy) / cz] : null; };
  const horizon = 85 - f * Math.tan(Math.asin(-F[1])), floors = [];
  for (const [a, b] of [[0, 100], [100, 200], [200, 300]]) {
    let low = -1e9;
    for (let x = -30; x <= 30; x += 0.25) { const p = pr(x, 0, 0); if (p && p[0] >= a - 20 && p[0] <= b + 20) low = Math.max(low, p[1]); }
    const top = Math.max(low + 5, horizon + 8);
    if (168 - top >= 11) floors.push({ sy: [Math.min(top, 156), 168], sx: [a, b], n: 2, name: 'ledge ' + a });
  }
  if (!floors.length) throw new Error('rtl/x3t: no ledge visible in shot ' + JSON.stringify(P));
  return PL.quickMap({ horizon, vx: 150, front: { y: 160, personPx: (170 * (160 - horizon)) / (P.ey * 100) }, floors, label: 'x3t: the ledge at the foot of the face' });
};
PL.maps['rtl/y3t'] = PL.maps['rtl/x3t'];
PL.maps['rtl/z3t'] = PL.maps['rtl/c3t'];

// EPT's props: the page table's furniture.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
PL.ramps.ept = {
  'p.dark': ['#000c0c', '#000c0c', '#063e3c'],
  'p.deep': ['#000c0c', '#063e3c', '#063e3c', '#1c9c8e', '#a0fcec'],
  'p.teal': ['#000c0c', '#063e3c', '#1c9c8e', '#1c9c8e', '#a0fcec'],
  'p.pale': ['#063e3c', '#1c9c8e', '#a0fcec', '#a0fcec'],
};
PL.fill.ept = 0.42;
// ept-pigeonhole: a sorting cabinet of cells
PL.model('ept-cabinet', { name: 'Pigeonhole cabinet', layer: 'ept', mount: 'floor', prims: [
  box([-46, 0, -22], [46, 112, 22], 'p.deep', { tex(p, n) {
    if (n[2] > -0.5) return null;
    const cx = ((p[0] + 46) / 92) * 6, ry = ((112 - p[1]) / 112) * 5, fx = cx % 1, fy = ry % 1;
    if (fx < 0.12 || fx > 0.88 || fy < 0.12 || fy > 0.88) return { m: 'p.teal' };
    return fy > 0.7 && fx > 0.3 && fx < 0.7 ? { m: 'p.pale' } : { m: 'p.dark' }; } }),
  box([-50, 112, -25], [50, 118, 25], 'p.teal'),
] });
// ept-switchstand: a rail switch stand: post, throw lever with a ball weight, a target disc
PL.model('ept-switch', { name: 'Switch stand', layer: 'ept', mount: 'floor', prims: [
  box([-20, 0, -20], [20, 7, 20], 'p.deep'), cyl('y', [0, 55, 0], 5, 48, 'p.deep'),
  cap([0, 78, -7], [42, 38, -7], 3, 'p.teal'), sph([45, 34, -7], 9, 'p.teal'),
  cyl('z', [0, 112, -5], 17, 2.2, 'p.pale', { tex(p) { return Math.hypot(p[0], p[1] - 112) < 8 ? { m: 'p.dark' } : null; } }),
  cap([0, 100, -3], [0, 110, -3], 2, 'p.deep'),
] });
// ept-tlb-stamp: a rubber stamp on its block
PL.model('ept-stamp', { name: 'Rubber stamp', layer: 'ept', mount: 'floor', prims: [
  box([-40, 0, -30], [40, 10, 30], 'p.deep'), box([-26, 10, -20], [26, 28, 20], 'p.teal'),
  cyl('y', [0, 52, 0], 7, 24, 'p.deep'), sph([0, 80, 0], 13, 'p.teal'),
] });
// ept-root-plaque: a plate with lines of lettering
PL.model('ept-plaque', { name: 'Root plaque', layer: 'ept', mount: 'wall', prims: [
  box([-48, 60, -4], [48, 136, 0], 'p.deep'),
  box([-44, 64, -5], [44, 132, -3.5], 'p.teal', { tex(p) { const y = 132 - p[1]; return y > 12 && y < 56 && Math.floor(y / 8) % 2 === 1 && p[0] > -34 && p[0] < 34 - (Math.floor(y / 8) % 3) * 8 ? { m: 'p.dark' } : null; } }),
  [-46, 46].flatMap((x) => [66, 130].map((y) => sph([x, y, -4], 2.2, 'p.pale'))),
] });
// a hanging lantern for the eaves
PL.model('ept-lantern', { name: 'Hanging lantern', layer: 'ept', mount: 'hang', prims: [
  cap([0, 0, 0], [0, -22, 0], 1.2, 'p.dark'), cyl('y', [0, -26, 0], 15, 3, 'p.deep'),
  box([-11, -62, -11], [11, -29, 11], 'p.pale'), [[-11, -11], [11, -11], [-11, 11], [11, 11]].map(([x, z]) => cap([x, -29, z], [x, -62, z], 1.6, 'p.deep')),
  cyl('y', [0, -65, 0], 13, 3, 'p.deep'),
] });
// round 6 (cistern): a ledger on a lectern, a surveyor's staff, a brass benchmark post
PL.model('ept-ledger', { name: 'Ledger on a lectern', layer: 'ept', mount: 'floor', prims: [
  box([-22, 0, -18], [22, 5, 18], 'p.deep'), cyl('y', [0, 40, 0], 4, 36, 'p.deep'),
  box([-30, 78, -14], [30, 84, 14], 'p.deep'), box([-26, 84, -12], [26, 88, 12], 'p.pale', { tex(p) { return Math.abs(p[0]) < 1.5 || (Math.floor(p[2] / 4) % 2 && Math.abs(p[0]) < 22) ? { m: 'p.dark' } : null; } }),
] });
PL.model('ept-staff', { name: 'Surveyor\u2019s staff', layer: 'ept', mount: 'floor', prims: [
  box([-14, 0, -14], [14, 5, 14], 'p.deep'),
  cyl('y', [0, 80, 0], 3.5, 150, 'p.teal', { tex(p) { return Math.floor(p[1] / 15) % 2 ? { m: 'p.pale' } : null; } }),
  box([-9, 150, -2], [9, 158, 2], 'p.deep'),
] });
PL.model('ept-benchmark', { name: 'Benchmark post', layer: 'ept', mount: 'floor', prims: [
  box([-18, 0, -18], [18, 6, 18], 'p.deep'), box([-9, 6, -9], [9, 46, 9], 'p.teal'),
  box([-11, 46, -11], [11, 52, 11], 'p.deep'), cyl('y', [0, 53, 0], 6, 2, 'p.pale', { tex(p) { return Math.hypot(p[0], p[2]) < 2.5 ? { m: 'p.dark' } : null; } }),
] });

PL.maps['ept/a'] = (P, sc) => PL.quickMap({ label: 'far shore', horizon: 60, front: { y: 91, personPx: 30 },
  floors: [{ sy: [85, 91.5], sx: [0, 46], n: 2, name: 'far bank' }, { sy: [85, 91.5], sx: [146, 205], n: 2, name: 'far bank right' }],
  walls: [{ base: 91, sx: [80, 106], sy: [66, 90], n: 1, name: 'lattice screen' }],
  hangs: [{ base: 91, sx: [48, 136], y: 64, n: 2, name: 'eaves' }] });
PL.maps['ept/b'] = (P, sc) => PL.quickMap({ label: 'snow court', horizon: 108, front: { y: 150, personPx: 44 },
  floors: [{ sy: [142, 168], sx: [0, 300], n: 3, name: 'snow' }],
  walls: [{ base: 131, sx: [2, 296], sy: [110, 130], n: 1, name: 'precinct wall' }],
  hangs: [{ base: 136, sx: [196, 256], y: 130, n: 1, name: 'pagoda eave' }] });
PL.maps['ept/a3d'] = (P, sc) => PL.quickMap({ label: 'quay, in depth', horizon: P.vy ?? 84, vx: P.vx ?? 222, front: { y: 112, personPx: (112 - (P.vy ?? 84)) * 1.7 / 1.2 },
  floors: [{ sy: [95, 125], sx: [0, 150], n: 5, name: 'quay stone' }] });
PL.maps['ept/a3t'] = (P, sc) => PL.maps['ept/a3d'](P, sc); // the three.js rebuild of a3d: same camera and quay
// round 6: the second index (c3d/c3t), a cistern under the ship. Eye 1.7 m over the upper landing, so a 1.7 m person
// standing on the landing at row y measures y - horizon px; the lower quay (5 m down) is a second floor, smaller.
PL.maps['ept/c3d'] = (P, sc) => { const vy = P.vy ?? 22, vx = P.vx ?? 105, only = ['ept-ledger', 'ept-staff', 'ept-benchmark']; return PL.quickMap({ label: 'corner gallery over the cistern', horizon: vy, vx, front: { y: 150, personPx: 150 - vy },
  floors: [{ sy: [138, 168], sx: [2, 80], n: 2, only, name: 'gallery left' }, { sy: [140, 168], sx: [180, 298], n: 2, only, name: 'gallery right' }] }); };
PL.maps['ept/c3t'] = (P, sc) => PL.maps['ept/c3d'](P, sc); // the three.js build of c3d: same camera and floors
// round 7 (d3d/d3t): the chart table from above. Props stand on the free chart (beside the rose, the right margin, below the
// skiff) and on the table's top margin, never on the tracing, the dividers or the gate; each world rectangle is projected
// through the shot's own camera and split round the cursor lane. Props are table-top miniatures: a "person" is 34 cm.
PL.chartTableMap = (L, P, label, rects = [[0.02, 0.66, 0.23, 0.4, 2, 'chart, by the rose'], [0.46, 0.66, -0.04, 0.12, 1, 'chart, right margin'], [-0.02, 0.2, -0.4, -0.3, 1, 'chart, under the skiff'], [-0.8, 0.8, 0.44, 0.54, 2, 'table, far margin'], [-0.8, -0.05, -0.54, -0.44, 1, 'table, near margin'], [0.04, 0.36, -0.12, 0.2, 2, 'chart, right of the tracing']], person = 0.34, spare = [[0.0, 0.3, -0.3, 0.22, 1, 'chart, beside the tracing']]) => {
  const q = L.shot(P), cam = L.camera(q), floors = [];
  for (const [x0, x1, z0, z1, n, name] of rects) {
    // the screen pixels (every 3rd) whose floor point lies in the rectangle: corners may fall behind the eye or off the frame
    const xs = [], ys = [];
    for (let y = 1; y < 170; y += 3) for (let x = 1; x < 300; x += 3) { const h = L.onFloor(cam, x, y); if (h && h[0] > x0 && h[0] < x1 && h[2] > z0 && h[2] < z1) { xs.push(x); ys.push(y); } }
    if (!xs.length) continue;
    const sy = [Math.max(8, Math.min(...ys)), Math.min(166, Math.max(...ys))];
    for (const [a, b] of [[4, 124], [176, 296]]) { const sx = [Math.max(a, Math.min(...xs)), Math.min(b, Math.max(...xs))]; if (sx[1] - sx[0] > 10 && sy[1] - sy[0] > 6) floors.push({ sy, sx, n, name }); }
  }
  if (!floors.length && spare.length) return PL.chartTableMap(L, P, label, spare, person, []);   // a tight shot: the one spare spot
  if (!floors.length) throw new Error(`props: ${label}: no free table in shot ${JSON.stringify(P)}`);
  // a near-plan view can't be a level camera: past -150 a prop's footprint no longer fits the floor bands, so the
  // horizon stops there (the props then stand seen a little from the front, as rtl's plan does)
  const horizon = Math.min(Math.max(-150, 85 - q.f * Math.tan((q.pitch * Math.PI) / 180)), Math.min(...floors.map((f) => f.sy[0])) - 4);
  const fy = Math.max(...floors.map((f) => f.sy[1])), hit = L.onFloor(cam, 150, fy);
  const zc = hit ? (hit[0] - cam.eye[0]) * cam.fwd[0] + (hit[1] - cam.eye[1]) * cam.fwd[1] + (hit[2] - cam.eye[2]) * cam.fwd[2] : q.dist;
  return PL.quickMap({ label, horizon, front: { y: fy, personPx: Math.max(6, (person * q.f) / zc) }, floors });
};
PL.maps['ept/d3d'] = (P, sc) => PL.chartTableMap(SCENES['ept/d3d'].lib, P, 'chart table from above');
PL.maps['ept/d3t'] = (P, sc) => PL.maps['ept/d3d'](P, sc); // the three.js build of d3d: same camera and table
// round 7 (e3d/e3t): the globe still life. Props stand on the floorboards round the stand and the lantern (a person is
// 1.7 m here), through the shot's own camera, never under the beam's foot or the stand.
PL.maps['ept/e3d'] = (P, sc) => PL.chartTableMap(SCENES['ept/e3d'].lib, P, 'globe room floor', [[-2.2, -0.95, -1.6, 0.9, 2, 'floor, left of the lantern'], [0.85, 2.1, -1.4, 1.1, 2, 'floor, right of the globe'], [-0.6, 0.6, -1.6, -0.5, 1, 'floor, in front'], [-0.8, -0.1, 0.5, 1.15, 1, 'floor, under the wall grid'], [-2.6, -1.3, 0.9, 1.2, 1, 'floor, back left'], [-1.0, -0.3, -2.4, -1.4, 1, 'floor, near left']], 1.2);
PL.maps['ept/e3t'] = (P, sc) => PL.maps['ept/e3d'](P, sc); // the three.js build of e3d: same camera and floor
// round 8 (x3t): level A's grating and level B seen from the gantry. Props stand on the gantry deck (y 0, the near strip of
// the hall), through each shot's own camera; a person is 1.7 m.
PL.maps['ept/x3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/x3t'].lib, P, 'gantry deck', [[-11, 11, -6.2, -1.9, 3, 'gantry deck']], 1.7, [[-11, 11, -6.2, -1.9, 1, 'gantry deck']]);
PL.maps['ept/y3t'] = PL.maps['ept/x3t'];
}
PL.maps['ept/t1-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t1-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t2-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t2-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t3-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t3-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t4-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t4-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t5-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t5-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t6-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t6-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t7-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t7-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t8-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t8-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/t9-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/t9-3t'].lib, P, 'deck apron', [[-8.5, 8.5, -6.2, -1.9, 3, 'deck apron']], 1.7, [[-8.5, 8.5, -6.2, -1.9, 1, 'deck apron']]);
PL.maps['ept/z4-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/z4-3t'].lib, P, 'gallery floor', [[-9.5, 9.5, -3.5, 2.4, 3, 'gallery floor']], 1.7, [[-9.5, 9.5, -3.5, 2.4, 1, 'gallery floor']]);
PL.maps['ept/z5-3t'] = (P, sc) => PL.chartTableMap(SCENES['ept/z5-3t'].lib, P, 'gallery floor', [[-9.5, 9.5, -3.5, 1.1, 3, 'gallery floor']], 1.7, [[-9.5, 9.5, -3.5, 1.1, 1, 'gallery floor']]); // round 12: the stepped plinth reaches z 1.6, so props stop short of it

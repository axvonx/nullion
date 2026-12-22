// Transistors' props: fixtures of a wafer fab and its test bench, made from the layer's own game props (probe, capacitor,
// busbar, tub, mask). Each is a thing a person at that depth would use; sizes are chosen for a foreground that is nearer
// the camera than the set piece's own building or hill.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
// the wafer five as muted ramps (palettes.js, wafer-muted)
const { ink: iK, violet: vV, teal: tT, orange: oO, cream: wW } = SP_PAL['wafer-muted'];
PL.ramps.cmos = {
  'p.steel': [iK[1], vV[1], vV[2], vV[4]],
  'p.cu': [oO[0], oO[1], oO[2], oO[4]],
  'p.teal': [tT[0], tT[1], tT[2], tT[4]],
  'p.violet': [vV[0], vV[1], vV[2], vV[4]],
  'p.white': [vV[3], wW[0], wW[1], wW[2]],
  'p.dark': [iK[0], iK[1], vV[1]],
};
PL.fill.cmos = 0.4;

// the wafer probe: a needle on a boom over a wafer on its stage (game prop: cm-probe)
PL.model('cm-probe', {
  name: 'Wafer probe', layer: 'cmos', mount: 'floor',
  prims: [
    box([-60, 0, -26], [24, 6, 26], 'p.steel'),
    cyl('y', [-34, 8, 0], 22, 2, 'p.violet'),
    cyl('y', [-34, 11, 0], 14, 0.6, 'p.teal'),
    cyl('y', [12, 46, 0], 4, 40, 'p.steel'),
    cap([12, 88, 0], [-34, 88, 0], 3, 'p.steel'),
    cap([-34, 88, 0], [-34, 24, 0], 1.1, 'p.cu'),
    sph([-34, 22, 0], 2, 'p.white'),
    sph([12, 88, 0], 5, 'p.steel'),
  ],
});
// the capacitor: a canister with two terminals (cm-capacitor)
PL.model('cm-capacitor', {
  name: 'Capacitor can', layer: 'cmos', mount: 'floor',
  prims: [
    cyl('y', [0, 34, 0], 24, 34, 'p.violet'),
    cyl('y', [0, 70, 0], 25, 3, 'p.white'),
    cyl('y', [0, 22, 0], 24.6, 3, 'p.teal'),
    cyl('y', [-10, 78, 0], 4, 6, 'p.cu'),
    cyl('y', [10, 78, 0], 4, 6, 'p.cu'),
    sph([-10, 85, 0], 4.5, 'p.cu'), sph([10, 85, 0], 4.5, 'p.cu'),
  ],
});
// the bus bar: two copper uprights, three cross bars in the three doping colours (cm-busbar)
PL.model('cm-busbar', {
  name: 'Bus bar', layer: 'cmos', mount: 'floor',
  prims: [
    box([-46, 0, -12], [46, 6, 12], 'p.steel'),
    box([-40, 6, -5], [-31, 130, 5], 'p.cu'),
    box([31, 6, -5], [40, 130, 5], 'p.cu'),
    box([-31, 104, -6], [31, 118, 6], 'p.teal'),
    box([-31, 70, -6], [31, 84, 6], 'p.violet'),
    box([-31, 36, -6], [31, 50, 6], 'p.cu'),
    [-36, 36].map((x) => cyl('z', [x, 118, -6], 3, 1.5, 'p.white')),
  ],
});
// the doping tub: a two-chamber bath, one teal and one violet (cm-tub)
PL.model('cm-tub', {
  name: 'Doping tub', layer: 'cmos', mount: 'floor',
  prims: [
    box([-56, 0, -26], [56, 32, 26], 'p.steel'),
    box([-52, 31, -22], [-3, 32.5, 22], 'p.teal'),
    box([3, 31, -22], [52, 32.5, 22], 'p.violet'),
    box([-3, 0, -26], [3, 38, 26], 'p.white'),
  ],
});
// the mask: a frame hung on the wall, a glass plate with two dark patterns (cm-mask)
PL.model('cm-mask', {
  name: 'Photomask', layer: 'cmos', mount: 'wall',
  prims: [
    box([-48, 0, -5], [48, 110, 0], 'p.steel'),
    box([-40, 8, -7], [40, 102, -5], 'p.white'),
    box([-30, 60, -9], [-6, 94, -7], 'p.dark'),
    box([8, 18, -9], [34, 48, -7], 'p.dark'),
    box([-6, 4, -9], [6, 14, -7], 'p.cu'),
  ],
});

PL.maps['cmos/a'] = (P, sc) => PL.quickMap({ horizon: 120, vx: 150, front: { y: 160, personPx: 30 }, label: 'car park street',
  floors: [{ sy: [150, 160], sx: [4, 296], n: 4, name: 'street' }],
  walls: [{ base: 146, sx: [274, 296], sy: [40, 110], n: 1, name: 'stair core', only: ['cm-mask'] }] });
PL.maps['cmos/b'] = (P, sc) => PL.quickMap({ horizon: 100, vx: 150, front: { y: 166, personPx: 48 }, label: 'tannery terrace',
  floors: [{ sy: [152, 168], sx: [4, 296], n: 4, name: 'terrace' }] });
}

PL.maps['cmos/b3d'] = (P, sc) => PL.quickMap({ horizon: 30, vx: 215, front: { y: 150, personPx: 56 }, floors: [{ sy: [136, 150], sx: [4, 296], n: 4, name: 'terrace' }] });
PL.maps['cmos/b3t'] = (P, sc) => PL.maps['cmos/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout

// round 6 (2026-12-21): the die as a shaft, seen from a landing at the rim; props stand on the lantern-lit landing, lower left
PL.maps['cmos/c3d'] = (P, sc) => {
  const D = SCENES['cmos/c3d'].lib, q = { ...D.DEF, ...P };
  if (q.ey > 0) return PL.quickMap({ horizon: 40, vx: 190, front: { y: 160, personPx: 34 }, label: 'landing', floors: [{ sy: [122, 168], sx: [4, 296], n: 6, name: 'landing' }] }); // the landing shots
  // shots from inside the shaft: props stand on the shaft floor in front of the wells (y -14, z 0.2..3.0), seen through the shot's own camera
  const B = D.basis(q), pj = (x, y, z) => { const v = [x - q.ex, y - q.ey, z - q.ez], c = v[0] * B.fw[0] + v[1] * B.fw[1] + v[2] * B.fw[2]; return c > 0.3 ? [q.vx + (q.f * (v[0] * B.r[0] + v[1] * B.r[1] + v[2] * B.r[2])) / c, q.vy - (q.f * (v[0] * B.u[0] + v[1] * B.u[1] + v[2] * B.u[2])) / c] : null; };
  const zr = q.ez < 0 ? [-7, -1.5] : [0.2, 3.0], xr = q.ez < 0 ? 7 : 3.4, cs = [[-xr, zr[0]], [xr, zr[0]], [xr, zr[1]], [-xr, zr[1]]].map(([x, z]) => pj(x, -14, z));
  const hz = q.vy - q.f * Math.tan((q.pitch * Math.PI) / 180), cl = (v, a, b) => Math.max(a, Math.min(b, v));
  if (cs.some((c) => !c)) return PL.quickMap({ horizon: 40, vx: 190, front: { y: 160, personPx: 34 }, label: 'landing', floors: [{ sy: [122, 168], sx: [4, 296], n: 4, name: 'floor' }] });
  const sx = [cl(Math.min(...cs.map((c) => c[0])), 4, 296), cl(Math.max(...cs.map((c) => c[0])), 4, 296)], sy = [cl(Math.min(...cs.map((c) => c[1])), 20, 168), cl(Math.max(...cs.map((c) => c[1])), 20, 168)];
  const Eh = Math.max(60, (q.ey + 14) * 100), top = Math.max(sy[0], hz + 2);
  if (sy[1] - top < 6 || sx[1] - sx[0] < 8) return PL.quickMap({ horizon: 40, vx: 190, front: { y: 160, personPx: 34 }, label: 'landing', floors: [{ sy: [122, 168], sx: [4, 296], n: 4, name: 'floor' }] });
  return PL.quickMap({ horizon: hz, vx: q.vx, front: { y: sy[1], personPx: Math.max(10, ((sy[1] - hz) * 170) / Eh) }, label: 'shaft floor', floors: [{ sy: [top, sy[1]], sx, n: 3, name: 'shaft floor' }] });
};
PL.maps['cmos/c3t'] = (P, sc) => PL.maps['cmos/c3d'](P, sc); // the three.js rebuild of c3d: same camera and layout
// x3t (version X): the quarry bench in front of the cut face. Props stand on the ledge floor; each thumb names its own visible floor rectangle (fl) and the camera's horizon (vy) and eye height (e, m).
PL.maps['cmos/x3t'] = (P, sc) => PL.quickMap({ horizon: P.vy, vx: P.vx ?? 150, front: { y: P.fl.sy[1], personPx: ((P.fl.sy[1] - P.vy) * 170) / ((P.e ?? 1.7) * 100) }, floors: [{ sy: P.fl.sy, sx: P.fl.sx, n: 3, name: 'ledge' }], label: 'x3t ledge' });
PL.maps['cmos/y3t'] = PL.maps['cmos/x3t'];
PL.maps['cmos/z3t'] = PL.maps['cmos/y3t'];

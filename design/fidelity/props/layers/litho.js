// Silicon lattice's props: the wafer's own kit (game props li-lattice, li-boule, li-reticle, li-resist) as foreground
// forms. Four values: a prop is one step brighter at the top than the room.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
const E0 = '#080412', E1 = '#3a1876', E2 = '#8e4ee8', E3 = '#f4ecff';
PL.ramps.litho = {
  'p.wafer': [E1, E2, E3, E3],
  'p.stone': [E0, E1, E2, E3],
  'p.dark': [E0, E0, E1],
};
PL.fill.litho = 0.4;

// the wafer on its chuck with the lattice etched in and one defect (li-lattice)
PL.model('li-lattice', {
  name: 'Wafer on a chuck', layer: 'litho', mount: 'floor',
  prims: [
    cyl('y', [0, 3, 0], 26, 3, 'p.stone'),
    cyl('y', [0, 22, 0], 6, 16, 'p.stone'),
    cyl('y', [0, 40, 0], 44, 2, 'p.wafer', {
      tex(p) {
        const gx = ((p[0] % 7) + 7) % 7, gz = ((p[2] % 7) + 7) % 7;
        if (Math.hypot(p[0] - 14, p[2] + 6) < 2.2) return { m: 'p.dark' };
        if (gx < 1.2 && gz < 1.2) return { m: 'p.stone' };
        return null;
      },
    }),
    sph([18, 43, 10], 1.6, 'p.dark'),
  ],
});
// the silicon ingot on a V-block, a thin seed neck at one end (li-boule)
PL.model('li-boule', {
  name: 'Silicon boule', layer: 'litho', mount: 'floor',
  prims: [
    box([-52, 0, -18], [52, 10, 18], 'p.stone'),
    cyl('x', [4, 28, 0], 18, 42, 'p.wafer'),
    cyl('x', [-50, 28, 0], 7, 8, 'p.wafer'),
    cyl('x', [-62, 28, 0], 3, 6, 'p.wafer'),
  ],
});
// the resist rack: four coated wafers upright in a tray (li-resist)
PL.model('li-resist', {
  name: 'Resist rack', layer: 'litho', mount: 'floor',
  prims: [
    box([-40, 0, -16], [40, 8, 16], 'p.stone'),
    [0, 1, 2, 3].map((k) => cyl('x', [-26 + k * 17, 38, 0], 28, 1.6, 'p.wafer')),
    box([-42, 8, -16], [-38, 24, 16], 'p.stone'), box([38, 8, -16], [42, 24, 16], 'p.stone'),
  ],
});
// the reticle: a round mask plate in a ring, hung on the wall (li-reticle)
PL.model('li-reticle', {
  name: 'Reticle', layer: 'litho', mount: 'wall',
  prims: [
    ring('z', [0, 50, -4], 46, 4, 'p.stone', 24),
    cyl('z', [0, 50, -1.5], 42, 1.5, 'p.wafer', {
      tex(p) {
        const x = p[0], y = p[1] - 50;
        if ((x > -22 && x < -6 && y > 4 && y < 24) || (x > 6 && x < 26 && y > -26 && y < -8)) return { m: 'p.dark' };
        return null;
      },
    }),
  ],
});

PL.maps['litho/a'] = (P, sc) => PL.quickMap({ horizon: 100, vx: 150, front: { y: 166, personPx: 40 }, label: 'heliostat field',
  floors: [{ sy: [140, 168], sx: [4, 296], n: 4, name: 'field' }] });
PL.maps['litho/b'] = (P, sc) => PL.quickMap({ horizon: 70, vx: 150, front: { y: 166, personPx: 60 }, label: 'print shop',
  floors: [{ sy: [132, 168], sx: [4, 296], n: 4, name: 'shop floor' }],
  walls: [{ base: 124, sx: [238, 262], sy: [50, 96], n: 1, name: 'wall over the table', only: ['li-reticle'] }] });
}

PL.maps['litho/b3d'] = (P, sc) => PL.quickMap({ horizon: 58, vx: 215, front: { y: 150, personPx: 70 }, floors: [{ sy: [120, 166], sx: [4, 126], n: 16, name: 'plank floor' }, { sy: [150, 168], sx: [176, 240], n: 6, name: 'plank floor' }], walls: [{ base: 124, sx: [6, 40], sy: [30, 100], n: 1, only: ['li-reticle'] }] });
PL.maps['litho/b3t'] = (P, sc) => PL.maps['litho/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout

// round 7 (2026-12-21): the scanner's light path on a black glass stage; props stand on the stage in front of the optics
PL.maps['litho/c3d'] = (P, sc) => { const pm = P.pm ?? {}; return PL.quickMap({ horizon: pm.horizon ?? 70, vx: pm.vx ?? 150, front: pm.front ?? { y: 164, personPx: 46 }, label: 'black glass stage', floors: pm.floors ?? [{ sy: [136, 168], sx: [4, 296], n: 6, name: 'stage' }] }); };
PL.maps['litho/c3t'] = (P, sc) => PL.maps['litho/c3d'](P, sc); // the three.js rebuild of c3d: same camera and layout

// round 8 (2026-12-21), version X: the quartz cavern; props stand on the polished floor at every shot (pm.floors per shot; the camera's own eye height sets the scale)
PL.maps['litho/x3t'] = (P, sc) => PL.quickMap({ horizon: P.vy, vx: P.vx, front: { y: 164, personPx: (170 * (164 - P.vy)) / (P.eye * 100) }, label: 'cavern floor', floors: P.pm.floors.map((f) => ({ ...f, name: 'crystal floor' })) });
PL.maps['litho/y3t'] = (P, sc) => PL.maps['litho/x3t'](P, sc);
PL.maps['litho/z3t'] = (P, sc) => PL.quickMap({ horizon: P.vy, vx: P.vx, front: { y: 164, personPx: Math.max(70, (170 * (164 - P.vy)) / (P.eye * 100)) }, label: 'cavern floor', floors: P.pm.floors.map((f) => ({ ...f, name: 'crystal floor' })) }); // props props about 20 px+: personPx floor 70
PL.maps['litho/z4-3t'] = PL.maps['litho/z3t'];
PL.maps['litho/z5-3t'] = PL.maps['litho/z3t']; // round 12: shot 6 of z4-3t on a normal lens, nearer the drill (same per-shot pm floors)

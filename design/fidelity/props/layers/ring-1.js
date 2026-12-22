// Ring -1 (the hypervisor): props from its own game set (src/layers/ring-1.ts): the nesting dolls (r1-dolls, guests
// inside guests), the twin masks (r1-vmcs, host and guest), the armillary (r1-bubble, a world inside a world), the
// velvet rope (r1-iommu, the gate between devices and memory) and the guest lamp (r1-vmxon, the switch that turns the
// guests on). Every one belongs in a mirror hall and in a theatre.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const I0 = '#020610', I1 = '#102c56', I2 = '#3c82c8', I3 = '#bae6ff';
PL.ramps['ring-1'] = {
  'p.silver': [I0, I1, I2, I3, I3],
  'p.gilt': [I0, I1, I2, I2, I3],
  'p.velvet': [I0, I1, I1, I2],
  'p.glass': [I1, I2, I3, I3],
  'p.dark': [I0, I0, I1],
};
PL.fill['ring-1'] = 0.42;

// A matryoshka of height h: egg-shaped bulb, small head, a kerchief band, an apron and a face.
const doll = (x, h, flip) => {
  const r = 0.36 * h, hr = 0.22 * h, hc = [x, 0.8 * h, 0];
  return [
    sph([x, r, 0], r, 'p.velvet', {
      tex(p) {
        const dx = p[0] - x, dy = p[1] - r;
        if (p[2] < -r * 0.3 && Math.abs(dx) < r * 0.42 && dy > -r * 0.7 && dy < r * 0.5) return { m: 'p.silver' };           // the apron
        if (p[2] < 0 && dy > r * 0.62 && dy < r * 0.85) return { m: 'p.gilt' };                                              // the sash
        return null;
      },
    }),
    cyl('y', [x, 0.62 * h, 0], 0.2 * h, 0.1 * h, 'p.velvet'),
    sph(hc, hr, 'p.silver', {
      tex(p) {
        const dx = p[0] - x, dy = p[1] - hc[1];
        if (p[2] < -hr * 0.5) {
          if (Math.abs(Math.abs(dx) - hr * 0.38) < hr * 0.15 && Math.abs(dy - hr * 0.15) < hr * 0.15) return { m: 'p.dark' };
          if (Math.abs(dx) < hr * 0.2 && Math.abs(dy + hr * 0.45) < hr * 0.1) return { m: 'p.dark' };
        }
        if (dy > hr * 0.45) return { m: 'p.gilt' };                                                                           // the kerchief
        return null;
      },
    }),
  ];
};
PL.model('r1-dolls', {
  name: 'Nesting dolls', layer: 'ring-1', mount: 'floor',
  prims: [[-30, 46], [-4, 36], [18, 27]].flatMap(([x, h]) => doll(x, h)),
});

// Host mask (bright, smiling) and guest mask (dimmer, mirrored, frowning) on one wall plaque, tied with a ribbon.
const mask = (cx, m, glad, tone) => cyl('z', [cx, 38, -2], 24, 2, m, {
  tone,
  tex(p) {
    const dx = p[0] - cx, dy = p[1] - 38;
    if (Math.abs(Math.abs(dx) - 8) < 3.4 && Math.abs(dy - 6) < 2.6 + Math.abs(dx - 0) * 0.0) return { m: 'p.dark' };       // eyes
    const mouth = glad ? dy + 9 - 0.05 * dx * dx : dy + 14 + 0.05 * dx * dx;
    if (Math.abs(dx) < 12 && Math.abs(mouth) < 2.4) return { m: 'p.dark' };
    return null;
  },
});
PL.model('r1-vmcs', {
  name: 'Host and guest masks', layer: 'ring-1', mount: 'wall',
  prims: [
    box([-52, 8, -3], [52, 68, 0], 'p.velvet'),
    mask(-26, 'p.silver', true, 0.04), mask(26, 'p.glass', false, -0.04),
    cap([-26, 66, -4], [26, 66, -4], 1.8, 'p.gilt'),
  ],
});

// The armillary: three great rings and a smaller set inside, on a short plinth.
PL.model('r1-bubble', {
  name: 'Armillary of nested rings', layer: 'ring-1', mount: 'floor',
  prims: [
    cyl('y', [0, 3, 0], 13, 3, 'p.velvet'), cyl('y', [0, 14, 0], 3.2, 8, 'p.gilt'),
    ring('y', [0, 40, 0], 25, 1.9, 'p.silver', 20),
    ring('z', [0, 40, 0], 25, 1.9, 'p.gilt', 20),
    ring('x', [0, 40, 0], 25, 1.9, 'p.silver', 20),
    ring('y', [0, 40, 0], 11, 1.5, 'p.glass', 14), ring('z', [0, 40, 0], 11, 1.5, 'p.glass', 14),
    sph([0, 40, 0], 4.5, 'p.glass'),
  ],
});

// The gate: two brass stanchions and a velvet rope that sags between them.
{
  const post = (x) => [cyl('y', [x, 1.5, 0], 11, 1.5, 'p.gilt'), cyl('y', [x, 45, 0], 2.2, 43, 'p.gilt'), sph([x, 91, 0], 4.6, 'p.gilt')];
  const sag = Array.from({ length: 10 }, (_, k) => {
    const f = (k + 0.5) / 10, g = (a) => [-45 + 90 * a, 84 - 20 * Math.sin(Math.PI * a), 0];
    return cap(g(k / 10), g((k + 1) / 10), 2.6, 'p.velvet');
  });
  PL.model('r1-iommu', { name: 'Velvet rope gate', layer: 'ring-1', mount: 'floor', prims: [post(-45), post(45), sag] });
}

// The guest lamp: a hanging ring of glass with a lit core, on three chains (the switch that lights a guest).
PL.model('r1-vmxon', {
  name: 'Guest lamp', layer: 'ring-1', mount: 'hang',
  prims: [
    cap([0, 0, 0], [0, -26, 0], 2.6, 'p.silver'),
    cyl('y', [0, -29, 0], 6, 3, 'p.gilt'),
    ring('y', [0, -46, 0], 20, 2.2, 'p.gilt', 16),
    [0, 1, 2, 3].map((k) => cap([0, -32, 0], [Math.cos(k * Math.PI / 2 + 0.4) * 20, -46, Math.sin(k * Math.PI / 2 + 0.4) * 20], 1, 'p.silver')),
    [0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 3, x = Math.cos(a) * 20, z = Math.sin(a) * 20; return [cyl('y', [x, -52, z], 3.4, 6, 'p.glass'), sph([x, -58, z], 3.2, 'p.silver')]; }),
    sph([0, -50, 0], 8, 'p.glass'),
  ],
});

// ---- maps -------------------------------------------------------------------------------------------------------------
// A: the floor in front of the first mirrors (y 128-168) is the only floor; the walls are the panelled ends and the
// pilasters; the lamp hangs from the cornice.
PL.maps['ring-1/a'] = () => ({
  ...PL.quickMap({
    horizon: 88, label: 'hall of mirrors', front: { y: 150, personPx: 66 },
    floors: [
      { name: 'parquet, left', sy: [132, 166], sx: [4, 124], n: 3 },
      { name: 'parquet, right', sy: [132, 166], sx: [176, 296], n: 3 },
    ],
    walls: [
      { name: 'panelled end, left', base: 123, sx: [3, 22], sy: [44, 100], n: 1, only: ['r1-vmcs'] },
      { name: 'panelled end, right', base: 123, sx: [278, 297], sy: [44, 100], n: 1, only: ['r1-vmcs'] },
    ],
    hangs: [{ name: 'cornice', base: 123, sx: [96, 204], y: 18, n: 2, only: ['r1-vmxon'] }],
  }), s: 1.25,
});
// B: the curtains (keepOut) cover the stage from x 24 to 106 and 194 to 276 down to y 134, so the floor that stays free
// is the apron's lip (y 137-143) at the two ends and beside the lane; the walls are the proscenium piers.
PL.maps['ring-1/b'] = () => ({
  ...PL.quickMap({
    horizon: 100, label: 'theatre', front: { y: 143, personPx: 30 },
    floors: [
      { name: 'apron, far left', sy: [137, 143], sx: [3, 23], n: 1 },
      { name: 'apron, beside the lane', sy: [137, 143], sx: [108, 127], n: 1 },
      { name: 'apron, beside the lane', sy: [137, 143], sx: [173, 192], n: 1 },
      { name: 'apron, far right', sy: [137, 143], sx: [277, 297], n: 1 },
    ],
    walls: [
      { name: 'proscenium pier, left', base: 138, sx: [4, 26], sy: [60, 112], n: 1, only: ['r1-vmcs'] },
      { name: 'proscenium pier, right', base: 138, sx: [274, 296], sy: [60, 112], n: 1, only: ['r1-vmcs'] },
    ],
    hangs: [{ name: 'proscenium beam', base: 138, sx: [100, 200], y: 22, n: 2, only: ['r1-vmxon'] }],
  }), s: 1.5,
});
// B in depth: vx 205, vy 92, f 120, eye 1.5 m: a 170 cm person at floor y 165 is 91 px tall. Floors at their real heights:
// the aisle (1.5 m under the eye), the seat tops left of the lane (0.85 m) and the stage boards (0.5 m).
PL.maps['ring-1/b3d'] = () => {
  const m = PL.quickMap({ vx: 205, horizon: 92, label: 'theatre in depth', front: { y: 165, personPx: 91 }, floors: [{ sy: [160, 166], sx: [0, 10] }] });
  const fl = (name, Ycm, sy, sx, n) => ({ kind: 'floor', name, Y: Ycm, Z: [(300 * Ycm) / (sy[1] - 92), (300 * Ycm) / (sy[0] - 92)], sx, n, rows: 4, cols: 8, yaw: 0 });
  m.regions = [fl('aisle', 150, [142, 166], [190, 214], 1), fl('seat tops, left', 85, [113, 130], [4, 124], 2), fl('stage boards', 50, [98, 101.5], [176, 252], 2)];
  return { ...m, s: 1 };
};
// B3T, the mirrored theatre (2026-12-21): its own camera on the axis (cm; Y down from the eye, which is 2.4 m over the
// stalls). Props stand on the apron in front of the drapes (the boards 1.4 m under the eye, 3.7 to 4.3 m away) and the
// guest lamp hangs from the arch's crown; the mice's travel is the scene's keepOut.
PL.maps['ring-1/b3t'] = (P) => {
  const p = { vx: 150, vy: 88, f: 120, eye: 2.4, ...P }, Y = (p.eye - 1) * 100;
  return { cam: PL.pinhole(p.vx, p.vy, p.f), s: 1, label: 'mirrored theatre', depthOf: (z) => Math.min(1, z / 3000), scatterZ: 400,
    regions: [
      { kind: 'floor', name: 'apron', Y, Z: [372, 432], X: [-300, 300], n: 3, rows: 3, cols: 8, yaw: 0 },
      { kind: 'hang', name: 'arch crown', Z: 430, sx: [96, 204], sy: (p.vy - (p.f * (520 - p.eye * 100)) / 430) + 4, n: 1, step: 4, only: ['r1-vmxon'] },
    ] };
};
// X: the guest hall (2026-12-21). Props stand on open floor between the guests' pads, at fixed hall points seen through
// each shot's camera (cm, Y down from the eye).
PL.maps['ring-1/x3t'] = (P) => {
  const X = window.RING1X, p = X.shot(P);
  const pts = X.SLOTS.map(([x, z]) => { const [cx, cz] = X.toCam(p, x, z); return [cx, p.eye * 100, cz]; }).filter(([cx, , cz]) => cz > 500 && cz < 3200);
  return { cam: PL.pinhole(p.vx, p.vy, p.f), s: 1, label: 'guest hall floor', depthOf: (z) => Math.min(1, z / 5000), scatterZ: 800,
    regions: [{ kind: 'slots', name: 'open floor between the pads', pts, n: 6, yaw: 0 }] };
};
}
PL.maps['ring-1/y3t'] = PL.maps['ring-1/x3t'];
// Z3T: the guest hall from the crane cab (2026-12-21), props enlarged 8x (never tiny: make the model larger) on open floor.
PL.maps['ring-1/z3t'] = (P) => {
  const X = window.RING1Z, p = X.shot(P);
  const pts = X.SLOTS.map(([x, z]) => { const [cx, cz] = X.toCam(p, x, z); return [cx, p.eye * 100, cz]; }).filter(([cx, , cz]) => cz > 500 && cz < 3200);
  return { cam: PL.pinhole(p.vx, p.vy, p.f), s: 8, label: 'guest hall floor', depthOf: (z) => Math.min(1, z / 5000), scatterZ: 800,
    regions: [{ kind: 'slots', name: 'open floor between the pads', pts, n: 6, yaw: 0 }] };
};

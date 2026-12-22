// Firmware's props: four fixtures of a vault at the bottom of the machine (the layer's own game props: the drawers, the
// CMOS battery, the DIP switches, the TPM): a strongbox (TPM), a coin cell in its wall holder (CMOS), a bank of deposit
// drawers (the drawers) and a switch panel (DIP switches). One stands on the floor, three hang on the wall. a2 and a3 share a's room.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const TAU_ = Math.PI * 2;
const G0 = '#020e06', G1 = '#0a461e', G2 = '#1ea046', G3 = '#8cff9c', G4 = '#d8ffe0';

PL.ramps.firmware = {
  'p.steel': [G0, G1, G2, G3, G4],
  'p.dark': [G0, G0, G1],
  'p.plate': [G0, G1, G2, G2, G3],
  'p.bright': [G1, G2, G3, G4],
  'p.knob': [G0, G1, G3, G4],
};
PL.fill.firmware = 0.42;

// TPM: a small strongbox, its combination dial and handle on the door, the hinge pins down the side.
PL.model('fw-strongbox', {
  name: 'Strongbox', layer: 'firmware', mount: 'floor',
  prims: (() => {
    const k = 0.78, out = [];
    for (const x of [-22, 22]) for (const z of [-17, 17]) out.push(box([(x - 4) * k, 0, (z - 4) * k], [(x + 4) * k, 5, (z + 4) * k], 'p.dark'));
    out.push(box([-30 * k, 5, -24 * k], [30 * k, 66 * k, 24 * k], 'p.plate'));
    out.push(box([-26 * k, 9, -25.4 * k], [26 * k, 62 * k, -24 * k], 'p.steel', { tone: -0.04, tex: (p, n) => (n[2] < -0.5 && (Math.abs(Math.abs(p[0]) - 26 * k) < 1 || Math.abs(p[1] - 9) < 1 || Math.abs(p[1] - 62 * k) < 1) ? { m: 'p.dark' } : null) }));
    out.push(cyl('z', [-4 * k, 40 * k, -26 * k], 11 * k, 1.8, 'p.knob', { tone: -0.05 }));
    out.push(cyl('z', [-4 * k, 40 * k, -28.6 * k], 8 * k, 1, 'p.steel', { tex: (p) => { const a = (Math.atan2(p[1] - 40 * k, p[0] + 4 * k) / TAU_ * 24 % 1 + 1) % 1; return a < 0.22 ? { m: 'p.dark' } : null; } }));
    out.push(cap([-4 * k, 40 * k, -29 * k], [-4 * k, 47 * k, -29 * k], 0.9, 'p.dark'));
    out.push(cap([14 * k, 30 * k, -26 * k], [14 * k, 52 * k, -26 * k], 2, 'p.knob'), sph([14 * k, 53 * k, -26 * k], 2.4, 'p.knob'), sph([14 * k, 29 * k, -26 * k], 2.4, 'p.knob'));
    for (const y of [16, 56]) out.push(cyl('y', [-28 * k, y * k, -25 * k], 2.2, 4, 'p.knob'));
    out.push(box([-30 * k, 66 * k, -24 * k], [30 * k, 69 * k, 24 * k], 'p.steel', { tone: 0.04 }));
    return out;
  })(),
});
// CMOS: the coin cell standing in its holder on a board, plus side up, held by two spring clips.
PL.model('fw-cell', {
  name: 'Coin cell in its holder', layer: 'firmware', mount: 'wall',
  prims: [
    box([-17, 0, -3], [17, 34, 0], 'p.plate'),
    box([-18, -1, -4], [18, 35, -3], 'p.steel', { tone: -0.1, tex: (p) => (Math.abs(p[0]) < 16.4 && p[1] > 1 && p[1] < 33 ? { m: 'p.plate' } : null) }),
    cyl('z', [0, 17, -7], 12.5, 3, 'p.bright', { tone: -0.06 }),
    cyl('z', [0, 17, -10.2], 10, 0.6, 'p.steel', { tex: (p) => { const x = p[0], y = p[1] - 17; return (Math.abs(x) < 1.9 && Math.abs(y) < 6.4) || (Math.abs(y) < 1.9 && Math.abs(x) < 6.4) ? { m: 'p.dark' } : null; } }),
    cap([-15, 4, -4], [-14, 17, -9], 1.3, 'p.knob'), cap([-14, 17, -9], [-8, 28, -9], 1.3, 'p.knob'),
    cap([15, 4, -4], [14, 17, -9], 1.3, 'p.knob'), cap([14, 17, -9], [8, 28, -9], 1.3, 'p.knob'),
  ],
});
// Drawers: safe-deposit doors in a bank of two by three, each with a keyhole and a number plate.
PL.model('fw-drawers', {
  name: 'Deposit boxes', layer: 'firmware', mount: 'wall',
  prims: (() => {
    const out = [box([-23, 0, -3], [23, 66, 0], 'p.dark')];
    for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) {
      const x0 = -21 + c * 21, y0 = 2 + r * 21.2;
      out.push(box([x0, y0, -6], [x0 + 19, y0 + 19.4, -3], 'p.plate', { tone: hash2(c, r) * 0.1 - 0.04 }));
      out.push(box([x0 + 2, y0 + 2, -6.6], [x0 + 17, y0 + 17.4, -6], 'p.steel', { tone: -0.06 }));
      out.push(cyl('z', [x0 + 9.5, y0 + 8, -7.2], 2.6, 0.8, 'p.knob'), box([x0 + 9, y0 + 3.5, -7.4], [x0 + 10, y0 + 8, -7], 'p.dark'));
      out.push(box([x0 + 5, y0 + 13, -6.9], [x0 + 14, y0 + 15.4, -6.6], 'p.bright'));
    }
    return out;
  })(),
});
// DIP switches: a panel of six rockers, each up or down, set at the factory and sealed with a dab of paint.
PL.model('fw-dipsw', {
  name: 'Switch bank', layer: 'firmware', mount: 'wall',
  prims: (() => {
    const out = [box([-30, 0, -3], [30, 36, 0], 'p.plate'), box([-32, -2, -4], [32, 38, -3], 'p.steel', { tone: -0.1, tex: (p) => (Math.abs(p[0]) < 29 && p[1] > 1 && p[1] < 35 ? { m: 'p.plate' } : null) })];
    for (let i = 0; i < 6; i++) {
      const x = -25 + i * 10, up = hash2(i, 31) > 0.5;
      out.push(box([x - 3.4, 6, -6], [x + 3.4, 30, -4], 'p.dark'));
      out.push(box([x - 2.6, up ? 18 : 7, -9], [x + 2.6, up ? 29 : 18, -6.4], 'p.knob'));
    }
    return out;
  })(),
});

// Floor versions for the 3D vault (an aisle has floor and no facing wall): the coin cell upright on a plinth, and the
// switch bank on a pedestal with a sloped panel.
PL.model('fw-cellstand', {
  name: 'Coin cell on a plinth', layer: 'firmware', mount: 'floor',
  prims: (() => {
    const k = 0.62;
    return [
      box([-26 * k, 0, -14 * k], [26 * k, 8 * k, 14 * k], 'p.plate'), box([-15 * k, 8 * k, -4 * k], [-8 * k, 26 * k, 4 * k], 'p.steel'), box([8 * k, 8 * k, -4 * k], [15 * k, 26 * k, 4 * k], 'p.steel'),
      cyl('z', [0, 40 * k, 0], 24 * k, 5 * k, 'p.bright', { tone: -0.06 }),
      cyl('z', [0, 40 * k, -5 * k], 20 * k, 0.8, 'p.steel', { tex: (p) => { const x = p[0] / k, y = p[1] / k - 40; return (Math.abs(x) < 3 && Math.abs(y) < 13) || (Math.abs(y) < 3 && Math.abs(x) < 13) ? { m: 'p.dark' } : null; } }),
      ring('z', [0, 40 * k, -5.4 * k], 22 * k, 1, 'p.steel', 20),
    ];
  })(),
});
PL.model('fw-dipstand', {
  name: 'Switch bank on a pedestal', layer: 'firmware', mount: 'floor',
  prims: (() => {
    const out = [box([-26, 0, -18], [26, 6, 18], 'p.dark'), box([-8, 6, -8], [8, 70, 8], 'p.plate'), prism('x', [[-24, 0], [24, 0], [24, 14], [-24, 34]], -28, 28, 'p.plate')];
    // not a prism of the right orientation: a plain slab instead, tilted by stacking
    return [box([-26, 0, -18], [26, 6, 18], 'p.dark'), box([-8, 6, -8], [8, 76, 8], 'p.plate'), box([-34, 76, -14], [34, 98, 10], 'p.plate'), box([-36, 76, -15], [36, 99, -13], 'p.steel', { tone: -0.1 }),
      Array.from({ length: 6 }, (_, i) => { const x = -25 + i * 10, up = hash2(i, 31) > 0.5; return [box([x - 3, 82, -16], [x + 3, 94, -13.4], 'p.dark'), box([x - 2.4, up ? 88 : 83, -19], [x + 2.4, up ? 93 : 89, -15], 'p.knob')]; })];
  })(),
});

// The vault wall: no floor shows in the picked shot, so the floor is the strip along the frame's bottom, where the wall
// meets it; the wall is the plates left of the door (the cursor lane and the door's own hinge stay clear).
PL.maps['firmware/a'] = (P, sc) => PL.quickMap({
  label: 'the vault wall', horizon: 33, front: { y: 168, personPx: 135 },
  floors: [{ name: 'floor, far left', sy: [146, 169], sx: [2, 50], n: 1, only: ['fw-strongbox'] }],
  walls: [
    { name: 'wall, lower left', base: 152, sx: [22, 34], sy: [94, 110], n: 1, step: 2, only: ['fw-drawers'] },
    { name: 'wall, top left', base: 152, sx: [24, 34], sy: [20, 92], n: 1, step: 2, only: ['fw-dipsw'] },
    { name: 'wall, middle left', base: 152, sx: [22, 34], sy: [20, 92], n: 1, step: 2, only: ['fw-cell'] },
  ],
});
PL.sameMap('firmware/a2', 'firmware/a');
PL.sameMap('firmware/a3', 'firmware/a');

// the vault in depth (a3d): the aisle's floor, left of the lane (box wall beside it) and right of it, under the door
PL.maps['firmware/a3d'] = (P, sc) => {
  const mir = (a, b) => (P.mirror ? [300 - b, 300 - a] : [a, b]);
  return PL.quickMap({
    label: 'the aisle', horizon: P.vy, vx: P.mirror ? 300 - P.vx : P.vx, front: { y: 160, personPx: ((160 - P.vy) * 170) / 180 },
    floors: [
      { name: 'floor, box side, near', sy: [140, 169], sx: mir(62, 126), n: 2, only: ['fw-cellstand', 'fw-strongbox'] },
      { name: 'floor, box side, far', sy: [112, 150], sx: mir(96, 126), n: 1, only: ['fw-dipstand'] },
      { name: 'floor, door side', sy: [128, 169], sx: mir(184, 262), n: 2, only: ['fw-strongbox', 'fw-dipstand'] },
    ],
  });
};
PL.maps['firmware/a3t'] = (P, sc) => PL.maps['firmware/a3d'](P, sc); // the three.js rebuild of a3d: same camera and layout
// firmware X (the last built tunnel): floors per thumb, read off each shot (P.fl: screen boxes on the tunnel floor, clear of the lane)
PL.maps['firmware/x3t'] = (P, sc) => {
  const eye = P.eye ?? 1.5, vy = P.vy ?? 78, fy = P.fy ?? 160, mir = (a, b) => (P.mirror ? [300 - b, 300 - a] : [a, b]);
  return PL.quickMap({ label: 'tunnel floor', horizon: vy, vx: P.mirror ? 300 - (P.vx ?? 225) : (P.vx ?? 225), front: { y: fy, personPx: (1.7 * (fy - vy)) / eye },
    floors: P.fl.map(([x0, x1, y0, y1, n, only]) => ({ sy: [y0, y1], sx: mir(x0, x1), n: n ?? 1, only })) });
};
PL.maps['firmware/y3t'] = PL.maps['firmware/x3t']; // Y: same cameras as X
}

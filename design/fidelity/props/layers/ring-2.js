// Ring -2 (system management mode: time held still): props from its own game set (src/layers/ring-2.ts): the
// hourglass (r2-hourglass, sand stopped mid-fall), the metronome (r2-metronome, its arm held at one side), the safe
// (r2-safe, the SMRAM nobody may open), the stopped wall clock (r2-clock) and the cracked pocket watch (r2-cracks,
// hung on its chain). Every one belongs in a clock room, a frozen gill and a picture house.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
const K0 = '#0c0c0c', K1 = '#464646', K2 = '#828282', K3 = '#bebebe', K4 = '#f0f0f0';
const TAU_ = Math.PI * 2;
PL.ramps['ring-2'] = {
  'p.iron': [K0, K1, K2, K3, K4],
  'p.wood': [K0, K1, K2, K3, K3],
  'p.glass': [K1, K2, K3, K4, K4],
  'p.paper': [K2, K3, K4, K4],
  'p.steel': [K0, K2, K3, K4, K4],
  'p.dark': [K0, K0, K1],
};
PL.fill['ring-2'] = 0.4;

// The hourglass: three turned posts between two plates, the sand held in the upper bulb and in a heap below.
PL.model('r2-hourglass', {
  name: 'Hourglass, sand stopped', layer: 'ring-2', mount: 'floor',
  prims: [
    cyl('y', [0, 2, 0], 15, 2, 'p.wood'), cyl('y', [0, 66, 0], 15, 2, 'p.wood'),
    [0, 1, 2].map((k) => cap([Math.cos(k * TAU_ / 3 + 0.5) * 12, 4, Math.sin(k * TAU_ / 3 + 0.5) * 12], [Math.cos(k * TAU_ / 3 + 0.5) * 12, 64, Math.sin(k * TAU_ / 3 + 0.5) * 12], 2.2, 'p.wood', { tone: 0.05 })),
    sph([0, 19, 0], 13.5, 'p.glass', { tex: (p) => (p[1] < 12 ? { m: 'p.paper' } : null) }),
    sph([0, 51, 0], 13.5, 'p.glass', { tex: (p) => (p[1] > 55 ? { m: 'p.paper' } : null) }),
    cyl('y', [0, 35, 0], 3.2, 6, 'p.glass'),
    cap([0, 40, 0], [0, 33, 0], 0.9, 'p.paper'),
  ],
});

// The metronome: a pyramid of wood with the arm held out to the left, a weight on it, a key at the side.
PL.model('r2-metronome', {
  name: 'Metronome, arm held', layer: 'ring-2', mount: 'floor',
  prims: [
    prism('z', [[-12, 0], [12, 0], [4.5, 58], [-4.5, 58]], -8, 8, 'p.wood', {
      tex(p, n) { return n[2] < -0.5 && Math.abs(p[0]) < 1.6 && p[1] > 14 && p[1] < 52 ? { m: 'p.dark' } : null; },
    }),
    box([-14, 0, -10], [14, 3, 10], 'p.iron'),
    cap([0, 12, -9.5], [-17, 56, -9.5], 1.5, 'p.steel'),
    box([-15.5, 44, -11.5], [-9.5, 50, -7.5], 'p.iron'),
    cyl('x', [10, 20, 0], 3.2, 3, 'p.steel'),
    cap([4, 56, -8], [4, 62, -8], 1.2, 'p.iron'),
  ],
});

// The safe: a squat steel cabinet with the dial and the handle on its door, one hinge showing.
PL.model('r2-safe', {
  name: 'Safe', layer: 'ring-2', mount: 'floor',
  prims: [
    box([-27, 3, -22], [27, 66, 22], 'p.iron', {
      tex(p, n) {
        if (n[2] > -0.5) return null;
        if (p[0] > -23 && p[0] < 23 && p[1] > 7 && p[1] < 62 && (Math.abs(p[0] + 23) < 1.2 || Math.abs(p[0] - 23) < 1.2 || Math.abs(p[1] - 7) < 1.2 || Math.abs(p[1] - 62) < 1.2)) return { m: 'p.dark' }; // door seam
        return null;
      },
    }),
    cyl('z', [0, 38, -22.5], 11, 1.5, 'p.steel'),
    cyl('z', [0, 38, -24.2], 7, 1.4, 'p.iron', { tex: (p) => { const a = Math.atan2(p[1] - 38, p[0]); return ((a / TAU_ * 24) % 1 + 1) % 1 < 0.2 ? { m: 'p.steel' } : null; } }),
    [0, 1, 2].map((k) => cap([0, 38, -25], [Math.cos(k * TAU_ / 3 + 0.5) * 15, 38 + Math.sin(k * TAU_ / 3 + 0.5) * 15, -25], 1.6, 'p.steel')),
    box([-24, 0, -19], [-18, 3, -13], 'p.dark'), box([18, 0, -19], [24, 3, -13], 'p.dark'),
    box([-28.5, 14, -20], [-27, 22, -17], 'p.steel'), box([-28.5, 48, -20], [-27, 56, -17], 'p.steel'),
  ],
});

// The stopped clock: a round wall clock, its hands held at ten past ten, one crack across the glass.
PL.model('r2-clock', {
  name: 'Wall clock, stopped', layer: 'ring-2', mount: 'wall',
  prims: [
    cyl('z', [0, 30, -3], 28, 3, 'p.wood'),
    ring('z', [0, 30, -7], 26, 2.2, 'p.steel', 20),
    cyl('z', [0, 30, -6.2], 24, 0.6, 'p.paper', {
      tex(p) {
        const dx = p[0], dy = p[1] - 30, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
        if (r < 3) return { m: 'p.dark' };
        if (r > 18 && ((a / TAU_ * 12) % 1 + 1) % 1 < 0.08) return { m: 'p.dark' };
        if (Math.abs(dx * 0.62 + dy * 0.78) < 0.9 && dx * 0.78 - dy * 0.62 > 0 && dy > 8) return null;
        return null;
      },
    }),
    cap([0, 30, -7.5], [-11, 39, -7.5], 1.8, 'p.dark'), cap([0, 30, -7.5], [15, 40, -7.5], 1.4, 'p.dark'),
    cap([8, 51, -8], [1, 41, -8], 0.8, 'p.dark'), cap([1, 41, -8], [6, 34, -8], 0.8, 'p.dark'),
  ],
});

// The cracked pocket watch on its chain, hung from a hook; its hands stopped, the crack running from the crown.
PL.model('r2-cracks', {
  name: 'Cracked pocket watch', layer: 'ring-2', mount: 'hang',
  prims: [
    Array.from({ length: 8 }, (_, k) => cap([k % 2 ? 1.6 : -1.6, -k * 4, 0], [k % 2 ? -1.6 : 1.6, -k * 4 - 4.4, 0], 1.1, 'p.steel')),
    cyl('y', [0, -35, 0], 3, 2, 'p.steel'),
    cyl('z', [0, -50, 0], 15, 2.4, 'p.steel'),
    cyl('z', [0, -50, -2.4], 13, 0.6, 'p.paper', {
      tex(p) {
        const dx = p[0], dy = p[1] + 50, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
        if (r < 2) return { m: 'p.dark' };
        if (r > 9.5 && ((a / TAU_ * 12) % 1 + 1) % 1 < 0.1) return { m: 'p.dark' };
        if (Math.abs(dx - dy * 0.35 - 3) < 0.9 && dy > -2 && dy < 12) return { m: 'p.dark' }; // the crack
        return null;
      },
    }),
    cap([0, -50, -3.2], [-5, -44, -3.2], 1, 'p.dark'), cap([0, -50, -3.2], [7, -52, -3.2], 0.9, 'p.dark'),
  ],
});

// ---- maps -------------------------------------------------------------------------------------------------------------
// A: the keeper's floor (y 138-168) is the lit boards in front of the brick wall; the wall runs to y 133.
PL.maps['ring-2/a'] = () => ({
  ...PL.quickMap({
    horizon: 64, label: 'clock room', front: { y: 165, personPx: 107 },
    floors: [
      { name: 'boards, left', sy: [140, 168], sx: [60, 124], n: 2 },
      { name: 'boards, right', sy: [140, 168], sx: [176, 296], n: 3 },
    ],
    walls: [{ name: 'brick, right', base: 133, sx: [186, 262], sy: [28, 110], n: 2, only: ['r2-clock'] }],
    hangs: [{ name: 'line along the wall', base: 133, sx: [190, 290], y: 70, n: 1, only: ['r2-cracks'] }],
  }), s: 1.15,
});
// B: the pool is a sheet of snow (y 138-168): floor props only.
PL.maps['ring-2/b'] = () => ({
  ...PL.quickMap({
    horizon: 100, label: 'frozen falls', front: { y: 165, personPx: 33 },
    floors: [
      { name: 'snow, left', sy: [140, 168], sx: [30, 124], n: 2 },
      { name: 'snow, right', sy: [140, 168], sx: [176, 296], n: 3 },
    ],
  }), s: 2.1,
});
// C: the stage lip under the screen; the side walls at either end; the beam above the stage.
PL.maps['ring-2/c'] = () => ({
  ...PL.quickMap({
    horizon: 92, label: 'picture house', front: { y: 104, personPx: 28 },
    floors: [
      { name: 'stage, left', sy: [99, 104], sx: [6, 124], n: 2 },
      { name: 'stage, right', sy: [99, 104], sx: [176, 294], n: 3 },
    ],
    walls: [
      { name: 'side wall, left', base: 104, sx: [26, 46], sy: [30, 80], n: 1, only: ['r2-clock'] },
      { name: 'side wall, right', base: 104, sx: [252, 272], sy: [30, 80], n: 1, only: ['r2-clock'] },
    ],
    hangs: [{ name: 'proscenium beam', base: 104, sx: [60, 240], y: 8, n: 1, only: ['r2-cracks'] }],
  }), s: 2.4,
});
// A in depth: the camera's own numbers (vx 235, vy 84, f 125, eye 1.6 m): a 170 cm person at floor y 165 is 86 px tall.
// Floor: the boards between the left wall's foot and the right edge (the crate and the wheel are keep-outs); the watch
// hangs from the second ceiling beam.
PL.maps['ring-2/a3d'] = () => ({
  ...PL.quickMap({
    vx: 235, horizon: 84, label: 'clock room in depth', front: { y: 165, personPx: 86 },
    floors: [
      { name: 'boards, left of the lane', sy: [132, 166], sx: [100, 126], n: 1 },
      { name: 'boards, right', sy: [134, 166], sx: [176, 298], n: 4 },
    ],
    hangs: [{ name: 'ceiling beam', base: 111, sx: [186, 290], y: 22, n: 1, only: ['r2-cracks'] }],
  }), s: 1,
});
// A3T, revised 2026-12-21 (front-on chamber): its own camera (vx 150, vy 100, f 118, eye 1.6 m): a 170 cm person at
// floor y 165 is 69 px tall. Floor: the flags either side of the lane, in front of the steps (the chests are keep-outs);
// the watch hangs from the last deck beam, right of the dial.
PL.maps['ring-2/a3t'] = () => ({
  ...PL.quickMap({
    vx: 150, horizon: 100, label: 'stopped-time chamber, front-on', front: { y: 165, personPx: 69 },
    floors: [
      { name: 'flags, left of the lane', sy: [136, 166], sx: [8, 124], n: 2 },
      { name: 'flags, right of the lane', sy: [136, 166], sx: [176, 292], n: 2 },
    ],
    hangs: [{ name: 'deck beam', base: 124, sx: [204, 288], y: 9, n: 1, only: ['r2-cracks'] }],
  }), s: 1,
});
// X3T (version X, the sealed working): its own camera per shot ({ex, ez, eye, yaw, vx, vy, f}); the cavern floor is a flat
// plane, so a floor band in screen rows is seated at every shot. The band stops short of the scree and the timbers
// (z 12 and up), so no prop stands on a rock; the lane stays free of the floors.
PL.maps['ring-2/x3t'] = (P = {}) => {
  const vy = P.vy ?? 100, f = P.f ?? 105, eye = P.eye ?? 1.5, ez = P.ez ?? 0, dlim = Math.max(3, (12 - ez) * 0.95);
  const sy0 = Math.min(150, Math.max(128, Math.round(vy + (f * eye) / dlim)));
  return {
    ...PL.quickMap({
      vx: P.vx ?? 150, horizon: vy, label: 'cavern floor', front: { y: 165, personPx: Math.round((1.7 * (165 - vy)) / eye) },
      floors: [
        { name: 'floor, left of the lane', sy: [sy0, 166], sx: [8, 124], n: 2 },
        { name: 'floor, right of the lane', sy: [sy0, 166], sx: [176, 292], n: 2 },
      ],
    }), s: 1,
  };
};
// Y3T (version Y): the cameras are X3T's, so the same map.
PL.maps['ring-2/y3t'] = PL.maps['ring-2/x3t'];
}

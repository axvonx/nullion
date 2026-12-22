// VMM's props: things a device model pretends to be, at furniture scale.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
PL.ramps.vmm = {
  'p.dark': ['#0c0900', '#0c0900', '#544206'],
  'p.brown': ['#0c0900', '#544206', '#544206', '#c4a020', '#fff096'],
  'p.gold': ['#0c0900', '#544206', '#c4a020', '#c4a020', '#fff096'],
  'p.pale': ['#544206', '#c4a020', '#fff096', '#fff096'],
  'p.glass': ['#0c0900', '#544206', '#c4a020', '#fff096'],
};
PL.fill.vmm = 0.4;
// vmm-balloon: a striped balloon on a string (memory ballooning)
PL.model('vmm-balloon', { name: 'Balloon', layer: 'vmm', mount: 'hang', prims: [
  cap([0, 0, 0], [0, -30, 0], 0.9, 'p.dark'),
  sph([0, -75, 0], 40, 'p.gold', { tex(p) { return Math.floor((Math.atan2(p[2], p[0]) + 3.2) / 0.52) % 2 ? { m: 'p.pale' } : null; } }),
  cyl('y', [0, -35, 0], 6, 3, 'p.gold'),
] });
// vmm-ghostcard: a PCI card standing on a stand, gold fingers, chips: a device that is not there
PL.model('vmm-card', { name: 'Expansion card', layer: 'vmm', mount: 'floor', prims: [
  box([-30, 0, -12], [30, 12, 12], 'p.dark'),
  box([-45, 18, -2], [45, 120, 2], 'p.brown'), box([-36, 12, -2.6], [36, 20, 2.6], 'p.gold', { tex(p) { return Math.floor(p[0] / 4) % 2 ? { m: 'p.pale' } : null; } }),
  box([-30, 60, -4], [-5, 90, -2], 'p.dark'), box([8, 50, -4], [32, 70, -2], 'p.dark'), box([-30, 95, -3.5], [10, 105, -2], 'p.gold'),
  box([45, 12, -4], [50, 125, 4], 'p.pale'),
] });
// vmm-snapshot: a bellows camera on a tripod
PL.model('vmm-camera', { name: 'Snapshot camera', layer: 'vmm', mount: 'floor', prims: [
  [0, 1, 2].map((k) => cap([0, 118, 0], [Math.sin(k * 2.094) * 38, 1.5, -Math.cos(k * 2.094) * 38], 2.4, 'p.brown')),
  box([-24, 118, -16], [24, 150, 16], 'p.dark'), cyl('z', [0, 134, -26], 12, 10, 'p.brown'), cyl('z', [0, 134, -36.5], 8.5, 0.6, 'p.glass'),
  box([-10, 150, -6], [10, 158, 6], 'p.gold'),
] });
// vmm-watchdog: a wall clock the guest must keep feeding
PL.model('vmm-clock', { name: 'Watchdog clock', layer: 'vmm', mount: 'wall', prims: [
  cyl('z', [0, 110, -3], 32, 3, 'p.pale', { tex(p) { const a = Math.atan2(p[1] - 110, p[0]), r = Math.hypot(p[0], p[1] - 110); const f = ((a / 0.5236) % 1 + 1) % 1; return r > 25 && (f < 0.08 || f > 0.92) ? { m: 'p.dark' } : null; } }),
  ring('z', [0, 110, -6.5], 32, 3.4, 'p.gold', 22),
  cap([0, 110, -8], [0, 134, -8], 1.8, 'p.dark'), cap([0, 110, -8], [15, 100, -8], 1.8, 'p.dark'), sph([0, 110, -8.5], 3, 'p.dark'),
] });
// vmm-qemu: a terminal on a table: the machine's window
PL.model('vmm-crt', { name: 'Terminal on a table', layer: 'vmm', mount: 'floor', prims: [
  box([-44, 0, -32], [44, 46, 32], 'p.brown'), box([-42, 46, -30], [42, 122, 28], 'p.dark'), box([-26, 60, 8], [26, 108, 52], 'p.dark'),
  box([-32, 56, -31], [32, 112, -30], 'p.glass', { tex(p) {
    const y = p[1] - 56; if (Math.floor(y / 4) % 2 === 0) return { t: -0.1 };
    return y > 42 && y < 48 && p[0] > -26 && p[0] < -14 ? { m: 'p.pale' } : null; } }),
] });

PL.maps['vmm/a'] = (P, sc) => PL.quickMap({ label: 'street', horizon: 70, front: { y: 120, personPx: 19 },
  floors: [{ sy: [128, 166], sx: [0, 300], n: 3, name: 'street' }],
  walls: [{ base: 120, sx: [84, 184], sy: [64, 116], n: 1, name: 'saloon front' }, { base: 120, sx: [-8, 62], sy: [60, 116], n: 1, name: 'hotel front' }],
  hangs: [{ base: 120, sx: [84, 184], y: 92, n: 1, name: 'balcony' }] });
PL.maps['vmm/b'] = (P, sc) => PL.quickMap({ label: 'hall', horizon: 60, front: { y: 112, personPx: 22 },
  floors: [{ sy: [98, 114], sx: [62, 256], n: 8, name: 'case ground' }] });
PL.maps['vmm/a3d'] = (P, sc) => PL.quickMap({ label: 'street, in depth (door 2.5 m = 17 px at y 96)', horizon: P.vy ?? 84, vx: P.vx ?? 215, front: { y: 108, personPx: 108 - (P.vy ?? 84) },
  floors: [{ sy: [96, 126], sx: [0, 300], n: 6, name: 'street' }, { sy: [91, 99], sx: [150, 290], n: 2, name: 'far dust' }] });
PL.maps['vmm/a3t'] = (P, sc) => PL.maps['vmm/a3d'](P, sc);
// the guest bells (c3d, c3t): the quay round the pool, seen from 3.6 m; the near quay fills the bottom of the frame
PL.maps['vmm/c3d'] = (P, sc) => { const vy = P.vy ?? 80, vx = P.mirror ? 300 - (P.vx ?? 225) : (P.vx ?? 225), mir = (a, b) => (P.mirror ? [300 - b, 300 - a] : [a, b]);
  return PL.quickMap({ label: 'quay', horizon: vy, vx, front: { y: 158, personPx: ((158 - vy) * 1.7) / (P.eye ?? 3.6) },
    floors: [{ name: 'quay', sy: [146, 168], sx: mir(8, 292), n: 6 }],
    walls: [{ base: 130, sx: mir(0, 40), sy: [50, 118], n: 1, name: 'side wall' }] }); };
PL.maps['vmm/c3t'] = (P, sc) => PL.maps['vmm/c3d'](P, sc);
// the decoy fleet (d3d, d3t): the pier deck under the eye, from its front edge to the bottom of the frame; a 170 cm person at y 168
// is (168 - vy) * 1.7 / eye px tall (eye in metres above the deck)
PL.maps['vmm/d3d'] = (P, sc) => { const vy = P.vy ?? 80, E = P.eye ?? 2.6, f = P.f ?? 120, zp = P.zp ?? 7.6, top = Math.max(vy + 10, Math.min(158, Math.round(vy + (f * E) / zp) + 3));
  return PL.quickMap({ label: 'pier deck', vx: P.vx ?? 150, horizon: vy, front: { y: 168, personPx: Math.max(3, ((168 - vy) * 1.7) / E) },
    floors: [{ name: 'pier deck', sy: [top, 168], sx: [0, 300], n: 6 }] }); };
PL.maps['vmm/d3t'] = (P, sc) => PL.maps['vmm/d3d'](P, sc);
// x3t (the drill school): the gallery's slab floor; each shot names its own floor box and the person's height at its front edge
PL.maps['vmm/x3t'] = (P, sc) => { const vy = P.vy ?? 82, E = P.eye ?? 1.7, [sx0, sx1, sy0, sy1] = P.floor ?? [0, 300, 118, 168];
  return PL.quickMap({ label: 'gallery floor', vx: P.vx ?? 200, horizon: vy, front: { y: sy1, personPx: Math.max(3, ((sy1 - vy) * 1.7) / E) },
    floors: [{ name: 'gallery floor', sy: [sy0, sy1], sx: [sx0, sx1], n: 12 }, ...(P.floor2 ? [{ name: 'far floor', sy: P.floor2.slice(2), sx: P.floor2.slice(0, 2), n: 6 }] : [])] }); };
}
PL.maps['vmm/y3t'] = PL.maps['vmm/x3t'];
PL.maps['vmm/z3t'] = PL.maps['vmm/x3t'];
PL.maps['vmm/z4-3t'] = (P, sc) => { const vy = P.vy ?? 75, E = (P.eye ?? 3.2) - 0.7, [sx0, sx1, sy0, sy1] = P.floor ?? [0, 300, 140, 149];   // the stage apron (behind the footlight trough): the floor is the stage, 0.7 m up
  return PL.quickMap({ label: 'stage apron', vx: P.vx ?? 170, horizon: vy, front: { y: sy1, personPx: Math.max(3, ((sy1 - vy) * 1.7) / E) },
    floors: [{ name: 'stage apron', sy: [sy0, sy1], sx: [sx0, sx1], n: 8 }] }); };

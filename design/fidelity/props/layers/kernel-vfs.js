// Kernel, virtual file system: the props are things a traveller at a junction meets (a loop-back signpost, a card
// catalogue of names, stepping stones lit one by one, a switch plate of operations, luggage tags of inodes).
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K, TAU_ = Math.PI * 2;
// cga16 as muted ramps (palettes.js, cga16-muted)
PL.ramps['kernel-vfs'] = spCga({
  'p.wood': ['#000000', '#aa5500', '#aa5500', '#ffff55', '#ffffff'],
  'p.brass': ['#000000', '#aa5500', '#ffff55', '#ffff55', '#ffffff'],
  'p.stone': ['#555555', '#aaaaaa', '#aaaaaa', '#ffffff'],
  'p.green': ['#000000', '#00aa00', '#55ff55', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.tag': ['#aa5500', '#ffff55', '#ffff55', '#ffffff'],
  'p.iron': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.red': ['#000000', '#aa0000', '#ff5555', '#ffffff'],
});
PL.fill['kernel-vfs'] = 0.42;
// ELOOP: a signpost whose arrow curls round and points back at itself.
PL.model('kv-eloop', { name: 'Loop-back signpost', layer: 'kernel-vfs', mount: 'floor', prims: [
  box([-3, 0, -3], [3, 120, 3], 'p.wood'), cyl('y', [0, 1.5, 0], 8, 1.5, 'p.stone'),
  ring('z', [0, 112, -4], 17, 2.4, 'p.green', 16, 0.3, TAU_ - 0.9),
  prism('z', [[17, 112], [27, 106], [17, 100]], -6, -2, 'p.green'),
  box([-14, 78, -4], [14, 92, -2], 'p.stone'), box([-12, 83, -4.6], [10, 85, -4], 'p.dark'),
] });
// The dentry cache: a card-catalogue cabinet, a drawer per name.
PL.model('kv-dentry', { name: 'Dentry catalogue', layer: 'kernel-vfs', mount: 'floor', prims: [
  [[-24, -14], [24, -14], [-24, 14], [24, 14]].map(([x, z]) => cyl('y', [x, 6, z], 2.4, 6, 'p.wood', { tone: -0.08 })),
  box([-28, 12, -17], [28, 80, 17], 'p.wood', { tex(p, n) {
    if (n[2] > -0.5) return null;
    const fx = (((p[0] + 28) / 56) * 3) % 1, fy = (((80 - p[1]) / 68) * 5) % 1;
    if (fx < 0.06 || fy < 0.08) return { m: 'p.dark' };
    if (Math.abs(fx - 0.5) < 0.1 && Math.abs(fy - 0.6) < 0.1) return { m: 'p.brass' };
    if (Math.abs(fx - 0.5) < 0.22 && Math.abs(fy - 0.3) < 0.08) return { m: 'p.tag' };
    return null; } }),
  box([-30, 80, -19], [30, 84, 19], 'p.wood', { tone: 0.06 }),
] });
// link_path_walk: stepping stones, each with a post lamp, lit one after another.
PL.model('kv-stones', { name: 'Path-walk stones', layer: 'kernel-vfs', mount: 'floor', prims: [
  [0, 1, 2, 3].map((k) => cyl('y', [-30 + k * 20, 4 + k * 4, 0], 10, 4 + k * 4, 'p.stone', { tone: -0.04 + k * 0.03 })),
  [0, 1, 2, 3].map((k) => [cyl('y', [-30 + k * 20, 20 + k * 4, 0], 1.2, 12, 'p.iron'), sph([-30 + k * 20, 34 + k * 4, 0], 3.4, k < 2 ? 'p.tag' : 'p.dark')]),
] });
// struct file_operations: a wall plate of rotary switches (read, write, mmap ...).
PL.model('kv-fileops', { name: 'Operations plate', layer: 'kernel-vfs', mount: 'wall', prims: [
  box([-18, 4, -2], [18, 34, 0], 'p.iron'), box([-16, 6, -3], [16, 32, -2], 'p.dark'),
  [0, 1, 2, 3].map((k) => [cyl('z', [-12 + k * 8, 19, -4.6], 3, 1.6, 'p.brass'), cap([-12 + k * 8, 19, -6], [-12 + k * 8 + (k === 1 ? 2.4 : -1.4), 22, -6], 0.7, 'p.dark'), sph([-12 + k * 8, 28, -3.4], 1, k === 1 ? 'p.green' : 'p.red')]),
] });
// struct inode: luggage tags on a rail, one per file.
PL.model('kv-inodes', { name: 'Inode tags', layer: 'kernel-vfs', mount: 'hang', prims: [
  box([-22, -2, -1], [22, 0, 1], 'p.iron'),
  [-16, -8, 0, 8, 16].map((x, k) => [cap([x, -2, 0], [x, -9, 0], 0.4, 'p.dark'), box([x - 3, -22 - (k % 2) * 3, -0.8], [x + 3, -9, 0.8], 'p.tag', { tex: (p) => (Math.abs(p[1] + 14) < 1 && Math.abs(p[0] - x) < 2 ? { m: 'p.dark' } : null) })]),
] });
PL.maps['kernel-vfs/a'] = (P, sc) => PL.quickMap({ label: 'crossroads', horizon: 78, front: { y: 150, personPx: 50 },
  floors: [{ sy: [134, 166], sx: [36, 100], n: 2, yaw: 60 }, { sy: [126, 166], sx: [180, 292], n: 3, yaw: -40 }], hangs: [] });
PL.maps['kernel-vfs/b'] = (P, sc) => PL.quickMap({ label: 'hotel desk', horizon: 100, front: { y: 160, personPx: 52 },
  floors: [{ sy: [152, 169], sx: [6, 112], n: 2, yaw: 30 }, { sy: [152, 169], sx: [190, 290], n: 2, yaw: -30 }],
  walls: [{ base: 122, sx: [66, 118], sy: [44, 104], n: 1, only: ['kv-fileops'] }] });
PL.maps['kernel-vfs/b3d'] = (P, sc) => PL.quickMap({ label: 'hotel lobby in depth', horizon: 92, front: { y: 152, personPx: 62 },
  floors: [{ sy: [138, 169], sx: [110, 176], n: 3, yaw: 25 }, { sy: [146, 169], sx: [176, 232], n: 3, yaw: 0 }, { sy: [150, 169], sx: [236, 296], n: 3, yaw: -30 }],
  walls: [{ base: 128, sx: [250, 296], sy: [30, 100], n: 1, only: ['kv-fileops'] }] });
PL.maps['kernel-vfs/b3t'] = (P, sc) => PL.maps['kernel-vfs/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
PL.maps['kernel-vfs/c3d'] = (P, sc) => PL.quickMap({ label: "purser's chart room below deck", horizon: P.vy ?? 96, vx: 212, front: { y: 150, personPx: Math.round((140 * 1.7 * (150 - (P.vy ?? 96))) / (140 * 1.45)) },
  floors: [{ sy: [132, 169], sx: [140, 224], n: 3, yaw: -10 }, { sy: [128, 169], sx: [232, 298], n: 4, yaw: -30 }] });
PL.maps['kernel-vfs/c3t'] = (P, sc) => PL.maps['kernel-vfs/c3d'](P, sc); // the three.js take of c3d: same camera and layout
}
// X, the shaft station: floors per thumb (screen bands read off the shots)
{ const PL = window.PL;
const XT = [
  [{ name: 'platform, left', sy: [118, 160], sx: [60, 120], n: 1 }, { name: 'platform, right', sy: [118, 160], sx: [190, 260], n: 2 }],
];
PL.maps['kernel-vfs/x3t'] = (P, sc) => { const i = Math.max(0, (P.i ?? 0)); const vy = P.vy ?? 88, eye = P.eye ?? 1.6;
  return PL.quickMap({ label: 'shaft station platform', horizon: vy, vx: P.vx ?? 150, front: { y: 160, personPx: Math.round(1.7 * (160 - vy) / eye) }, floors: XT[0] }); };
}
PL.maps['kernel-vfs/y3t'] = PL.maps['kernel-vfs/x3t'];
PL.maps['kernel-vfs/z3t'] = PL.maps['kernel-vfs/y3t'];
{ const PL = window.PL; PL.maps['kernel-vfs/z4-3t'] = PL.maps['kernel-vfs/y3t']; }

// Kernel entry's props: the gate's own furniture (coin sorter, periscope, customs counter, credential board, ioctl lever).
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
// cga16 as muted ramps (palettes.js, cga16-muted)
PL.ramps['kernel-entry'] = spCga({
  'p.steel': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.brass': ['#000000', '#aa5500', '#ffff55', '#ffffff'],
  'p.red': ['#000000', '#aa0000', '#ff5555', '#ffffff'],
  'p.wood': ['#000000', '#aa5500', '#aa5500', '#ffff55'],
  'p.blue': ['#000000', '#0000aa', '#5555ff', '#55ffff'],
  'p.dark': ['#000000', '#000000', '#555555'],
  'p.paper': ['#555555', '#aaaaaa', '#ffffff', '#ffffff'],
});
PL.fill['kernel-entry'] = 0.42;
// seccomp: a coin sorter, a hopper over a brass box with stepped slots
PL.model('ke-sorter', { name: 'Coin sorter (seccomp)', layer: 'kernel-entry', mount: 'floor', prims: [
  box([-12, 0, -9], [12, 34, 9], 'p.brass'),
  prism('z', [[-18, 52], [18, 52], [8, 34], [-8, 34]], -9, 9, 'p.steel'),
  box([-9, 6, -9.6], [9, 26, -9], 'p.dark'), [0, 1, 2].map((k) => box([-7 + k * 3, 8 + k * 5, -9.8], [-2 + k * 3 + 4, 10 + k * 5, -9.4], 'p.paper')),
  box([-14, 0, -11], [14, 4, 11], 'p.steel'),
] });
// ptrace: a periscope on a tripod, to look into another process
PL.model('ke-periscope', { name: 'Periscope (ptrace)', layer: 'kernel-entry', mount: 'floor', prims: [
  cap([0, 62, 0], [-14, 0, 8], 1.8, 'p.wood'), cap([0, 62, 0], [14, 0, 8], 1.8, 'p.wood'), cap([0, 62, 0], [0, 0, -12], 1.8, 'p.wood'),
  cyl('y', [0, 82, 0], 4, 22, 'p.steel'), box([-6, 100, -9], [6, 108, 5], 'p.brass'), cyl('z', [0, 104, -10], 3.2, 1, 'p.blue'),
  box([-5, 62, -7], [5, 70, 3], 'p.dark'), cyl('z', [0, 66, -8], 2, 0.8, 'p.blue'),
] });
// uaccess: the customs counter, a lamp and the pass-through tray
PL.model('ke-counter', { name: 'Customs counter (uaccess)', layer: 'kernel-entry', mount: 'floor', prims: [
  box([-30, 0, -10], [30, 28, 10], 'p.steel'), box([-32, 28, -12], [32, 32, 12], 'p.wood'),
  box([-10, 32, -8], [10, 34, 6], 'p.dark'), box([-8, 34, -6], [8, 35, 4], 'p.brass'),
  cap([-24, 32, 0], [-24, 50, 0], 1.3, 'p.steel'), sph([-24, 53, 0], 4, 'p.brass'),
] });
// cred: a lock-up board of credential hooks, one tag each
PL.model('ke-cred', { name: 'Credential board (cred)', layer: 'kernel-entry', mount: 'wall', prims: [
  box([-14, 0, -2], [14, 26, 0], 'p.wood'),
  [-8, 0, 8].map((x, k) => [cap([x, 14, -2], [x, 14, -5], 0.9, 'p.brass'), box([x - 2.4, 5, -3.8], [x + 2.4, 12, -3.1], k === 1 ? 'p.red' : 'p.paper')]),
  box([-14, 22, -3], [14, 26, -2], 'p.steel'),
] });
// ioctl: a lever box with a red handle
PL.model('ke-ioctl', { name: 'Ioctl lever', layer: 'kernel-entry', mount: 'wall', prims: [
  box([-9, 0, -3], [9, 24, 0], 'p.steel'), cyl('z', [0, 10, -4.5], 3.4, 1.5, 'p.dark'),
  cap([0, 10, -6], [8, 22, -7], 1.5, 'p.red'), sph([8.5, 22.5, -7], 2.8, 'p.red'),
] });

const floorsOnly = ['ke-sorter', 'ke-periscope', 'ke-counter'];
PL.maps['kernel-entry/a'] = () => PL.quickMap({ label: 'dry chutes', horizon: 60, front: { y: 138, personPx: 36 },
  floors: [{ name: 'chute, left bays', sy: [112, 138], sx: [36, 70], n: 1, only: floorsOnly }, { name: 'chute, second bay', sy: [112, 138], sx: [86, 119], n: 1, only: floorsOnly }, { name: 'chute, right bay', sy: [112, 138], sx: [230, 264], n: 1, only: floorsOnly }] });
PL.maps['kernel-entry/b'] = () => PL.quickMap({ label: 'verge and road', horizon: 76, front: { y: 160, personPx: 55 },
  floors: [{ name: 'right verge', sy: [128, 166], sx: [214, 298], n: 2, only: floorsOnly }, { name: 'left verge', sy: [128, 166], sx: [10, 110], n: 2, only: floorsOnly }] });
PL.maps['kernel-entry/b3d'] = () => PL.quickMap({ label: 'verges', horizon: 76, front: { y: 160, personPx: 60 },
  floors: [{ name: 'right verge', sy: [112, 166], sx: [226, 298], n: 3, only: floorsOnly }, { name: 'left verge', sy: [118, 166], sx: [4, 110], n: 3, only: floorsOnly }] });
PL.maps['kernel-entry/b3t'] = (P, sc) => PL.maps['kernel-entry/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout
}
// C3D/C3T companionway: the camera's own numbers (horizon 100, focal 110 px, eye 1.35 m: a 170 cm person at floor y 160 is 76 px)
{ const PL = window.PL, floorsOnly = ['ke-sorter', 'ke-periscope', 'ke-counter'];
PL.maps['kernel-entry/c3d'] = () => PL.quickMap({ label: 'the deck, starboard side', horizon: 100, vx: 215, front: { y: 160, personPx: 76 },
  floors: [{ name: 'deck, starboard side', sy: [116, 166], sx: [180, 292], n: 3, only: floorsOnly }] });
PL.maps['kernel-entry/c3t'] = (P, sc) => PL.maps['kernel-entry/c3d'](P, sc); }
// X3T shaft collar: the camera varies per thumb (vy, eye, f), so the map derives its one-point camera from the shot itself;
// the floor patches (screen boxes on the bank floor, clear of the mouth and the cage) are per thumb id.
{ const PL = window.PL, floorsOnly = ['ke-sorter', 'ke-periscope', 'ke-counter'];
const XF = { front: [[[200, 292], [126, 164]], [[8, 100], [126, 164]]], down: [[[220, 292], [100, 164]], [[8, 80], [100, 164]]], up: [[[200, 290], [154, 168]], [[8, 80], [154, 168]], [[100, 200], [158, 168]]],
  wide: [[[190, 290], [116, 164]], [[8, 70], [130, 164]]], kerb: [[[8, 110], [126, 164]], [[240, 292], [140, 164]]], mirror: [[[10, 100], [118, 164]], [[210, 290], [128, 164]]], deep: [[[8, 90], [100, 164]], [[210, 292], [100, 164]]] };
PL.maps['kernel-entry/x3t'] = (P) => {
  const id = P?.id ?? 'front', vy = P?.vy ?? 96, eye = P?.eye ?? 1.6, fy = 164, personPx = 1.7 * (fy - vy) / eye;
  return PL.quickMap({ label: 'the bank floor, ' + id, horizon: vy, vx: P?.vx ?? 150, front: { y: fy, personPx },
    floors: (XF[id] ?? XF.front).map(([sx, sy], k) => ({ name: 'bank floor ' + k, sx, sy, n: 2, only: floorsOnly })) });
}; }
{ const PL = window.PL; PL.maps['kernel-entry/y3t'] = PL.maps['kernel-entry/x3t']; }
// Z3T: the collar in the dark. The camera stands back so the floor in front of the collar is clear; the patches below are screen boxes on
// open planks (clear of legs, rails, cage, puddles), each under a pendant lamp. Other shots keep Y's patches.
{ const PL = window.PL, floorsOnly = ['ke-sorter', 'ke-periscope', 'ke-counter'];
const ZF = { front: [[[8, 112], [150, 166], 2], [[262, 296], [150, 166], 1]] };
PL.maps['kernel-entry/z3t'] = (P) => {
  const id = P?.id ?? 'front';
  if (!ZF[id]) return PL.maps['kernel-entry/x3t'](P);
  const vy = P?.vy ?? 92, eye = P?.eye ?? 1.7, fy = 164, personPx = 1.7 * (fy - vy) / eye;
  return PL.quickMap({ label: 'the bank floor, ' + id, horizon: vy, vx: P?.vx ?? 215, front: { y: fy, personPx },
    floors: ZF[id].map(([sx, sy, n], k) => ({ name: 'bank floor ' + k, sx, sy, n: n ?? 1, only: floorsOnly })) });
}; }

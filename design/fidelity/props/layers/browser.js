// Browser's props: five things at a drawing office or a market, from the layer's own game props (dom bonsai, box
// matryoshka, paint roller, shadow screen, perf recorder, viewport). Stand on the floor, one hangs on a wall.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
PL.ramps.browser = {
  'p.oak': ['#2a1a0e', '#7a5230', '#b88a58', '#e8c08a', '#fff0c8'], 'p.dark': ['#0a0808', '#241c18', '#4c4038'],
  'p.brass': ['#3c2808', '#94701c', '#d8aa34', '#fff08c'], 'p.paper': ['#6c6048', '#c8bc9c', '#f0e8cc', '#ffffff'],
  'p.cream': ['#8a7c60', '#e8dcb8', '#fff6dc', '#ffffff'], 'p.red': ['#3c0c0c', '#b0281e', '#e8624a', '#ffa890'],
  'p.green': ['#0c2a14', '#2c7a40', '#64bc6c', '#b4f0a0'], 'p.blue': ['#0c1c44', '#2c5cb0', '#6ca0e8', '#b8dcff'],
  'p.iron': ['#10141a', '#383e48', '#707c8a', '#bcc8d4'], 'p.sky': ['#4c80b8', '#98c4e8', '#e4f4ff'], 'p.clay': ['#3c1c10', '#9c5232', '#d88a5a', '#f8c498'],
};
PL.fill.browser = 0.42;
PL.model('br-dom-bonsai', { name: 'Bonsai tree', layer: 'browser', mount: 'floor', prims: [
  cyl('y', [0, 6, 0], 15, 6, 'p.clay'), cyl('y', [0, 12.2, 0], 13, 0.8, 'p.dark'),
  cap([0, 12, 0], [0, 50, 0], 2.4, 'p.oak'),
  [[22, 14], [32, 12], [42, 9]].map(([y, L], k) => [cap([0, y, 0], [L, y + 2, 0], 1.3, 'p.oak'), cap([0, y + 3, 0], [-L * 0.9, y + 5, 0], 1.3, 'p.oak'), sph([L, y + 5, 0], 6.5 - k, 'p.green', { tone: -0.04 + k * 0.03 }), sph([-L * 0.9, y + 7, 0], 6.5 - k, 'p.green', { tone: k * 0.03 })]),
  sph([0, 56, 0], 7, 'p.green', { tone: 0.06 }),
] });
PL.model('br-box-matryoshka', { name: 'Nested boxes', layer: 'browser', mount: 'floor', prims: [
  box([-24, 0, -18], [24, 28, 18], 'p.red'), box([-24.5, 22, -18.5], [24.5, 25, 18.5], 'p.brass'),
  box([-17, 28, -12], [17, 49, 12], 'p.blue'), box([-17.5, 43, -12.5], [17.5, 46, 12.5], 'p.brass'),
  box([-10, 49, -7], [10, 63, 7], 'p.green'), box([-10.5, 58, -7.5], [10.5, 60.5, 7.5], 'p.brass'),
  sph([0, 66, 0], 4, 'p.cream'),
  box([-3, 12, -18.6], [3, 18, -18], 'p.brass'),
] });
PL.model('br-paint-roller', { name: 'Paint roller', layer: 'browser', mount: 'floor', prims: [
  box([-26, 0, -13], [26, 4, 13], 'p.iron'), box([-26, 4, -13], [26, 8, -11.6], 'p.iron'), box([-26, 4, 11.6], [26, 8, 13], 'p.iron'),
  box([-24, 4, -11], [24, 5, 11], 'p.red', { tone: 0.05 }),
  cyl('x', [0, 15, 0], 8, 21, 'p.cream', { tex(p) { return ((p[0] + 21) / 42) < 0.46 ? { m: 'p.red' } : null; } }),
  cap([23, 15, 0], [23, 36, 0], 0.9, 'p.iron'), cap([23, 36, 0], [34, 64, 0], 0.9, 'p.iron'),
  cyl('y', [35, 72, 0], 2.4, 9, 'p.oak'),
] });
PL.model('br-shadow-screen', { name: 'Folding screen', layer: 'browser', mount: 'floor', prims: [
  [[-76, -28, -9], [-26, 26, 0], [28, 76, -9]].map(([x0, x1, z], k) => [
    box([x0, 0, z - 1.4], [x1, 150, z + 1.4], 'p.oak'),
    box([x0 + 3, 6, z - 1.8], [x1 - 3, 144, z - 1.2], 'p.cream', { tex(p) { const cx = k === 1 ? 0 : 1e9; if (k === 1) { if (Math.hypot(p[0], (p[1] - 92) * 0.9) < 14 || Math.hypot(p[0] - 9, p[1] - 112) < 7 || Math.hypot(p[0] + 9, p[1] - 112) < 7) return { m: 'p.dark' }; } return null; } }),
  ]),
] });
PL.model('br-perf-recorder', { name: 'Chart recorder', layer: 'browser', mount: 'floor', prims: [
  [[-20, -12], [20, -12], [-20, 12], [20, 12]].map(([x, z]) => cap([x, 30, z], [x * 1.1, 0, z * 1.1], 1.8, 'p.iron')),
  box([-26, 30, -17], [26, 52, 17], 'p.iron', { tone: -0.05 }),
  box([-26, 52, -17], [26, 56, 17], 'p.oak'),
  cyl('x', [0, 64, 0], 9, 22, 'p.paper', { tex(p) { return Math.abs(Math.sin(p[0] * 0.5) * 5 - (p[2] * 0 + 0)) < 0.9 && p[2] < -3 ? { m: 'p.red' } : (Math.floor((p[0] + 22) / 4) % 2 ? null : { t: -0.04 }); } }),
  cap([-26, 64, 0], [30, 64, 0], 0.7, 'p.iron'),
  cap([0, 78, -12], [-10, 70, -9], 0.6, 'p.red'),
  sph([-12, 44, -17.6], 2.6, 'p.brass'), sph([-4, 44, -17.6], 2.6, 'p.brass'),
] });
// the viewport: a framed view onto a hill, hung on a wall
PL.model('br-viewport', { name: 'Framed viewport', layer: 'browser', mount: 'wall', prims: [
  box([-30, 6, -2.4], [30, 52, 0], 'p.oak'),
  box([-25, 11, -3.2], [25, 47, -2.4], 'p.sky', { tex(p) { const h = 22 + Math.sin(p[0] * 0.2) * 3; return p[1] < h ? { m: 'p.green', t: -0.02 } : p[1] < h + 8 && Math.sin(p[0] * 0.4) > 0.6 ? { m: 'p.paper' } : null; } }),
  box([-3, 2, -2.8], [3, 6, -2], 'p.brass'),
] });

// ---- maps ----------------------------------------------------------------------------------------------------------------------
// a: the office: the visible floor is the left wedge and the right foot; the back wall above the board, between the plan and the cabinet
PL.maps['browser/a'] = (P, sc) => PL.quickMap({ label: 'office', horizon: 80, front: { y: 168, personPx: 70 },
  floors: [{ name: 'left floor', sy: [150, 168], sx: [2, 40], n: 1, only: ['br-dom-bonsai', 'br-box-matryoshka', 'br-paint-roller'] }, { name: 'right floor', sy: [152, 168], sx: [262, 298], n: 1, only: ['br-perf-recorder', 'br-shadow-screen', 'br-dom-bonsai'] }],
  walls: [{ name: 'back wall', base: 118, sx: [192, 240], sy: [14, 66], n: 1, only: ['br-viewport'] }] });
// b: the square: horizon 27 puts a person at 16 px by the front stalls; the open cobbles beside the aisle
PL.maps['browser/b'] = (P, sc) => PL.quickMap({ label: 'square', horizon: 27, front: { y: 158, personPx: 26 }, floors: [{ name: 'by the aisle, left', sy: [100, 168], sx: [98, 126], n: 2 }, { name: 'by the aisle, right', sy: [126, 168], sx: [174, 226], n: 2 }] });
}
PL.maps['browser/b3d'] = (P, sc) => PL.quickMap({ label: 'market street', horizon: 82, front: { y: 168, personPx: 86 }, floors: [{ name: 'the plaza, left', sy: [124, 168], sx: [10, 96], n: 2 }, { name: 'the lane edge, right', sy: [124, 168], sx: [196, 292], n: 2 }] });
PL.maps['browser/b3t'] = (P, sc) => PL.maps['browser/b3d'](P, sc); // the three.js rebuild of b3d: same camera and layout

// x3t (round 8, the mountain town): one map for every shot. The terrace the camera stands on is flat paving and snow in front
// of us in each shot; floor bands are read off the shot's horizon (vy) and eye height.
{
const XB = { terraces: [90, 1.7, 128], market: [84, 1.7, 128], roofs: [50, 9, 150], lane: [80, 1.7, 128], across: [72, 14, 142], tower: [86, 1.7, 128] };
PL.maps['browser/x3t'] = (P, sc) => {
  const q = XB[P.s]; if (!q) throw new Error('browser/x3t: no props map for shot ' + P.s);
  const [vy, eye, top] = q;
  return PL.quickMap({ label: 'the terrace, ' + P.s, horizon: vy, front: { y: 166, personPx: ((166 - vy) * 1.7) / eye }, floors: [{ name: 'the paving in front', sy: [top, 166], sx: [6, 294], n: 3 }] });
};
}
PL.maps['browser/y3t'] = PL.maps['browser/x3t'];

// Internet's props: five things a person at the cable landing or on the allotment hill would meet, from the layer's own
// game props (milestone, signpost, parcel, cable, router). All stand on the ground, facing the viewer.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
PL.ramps.internet = {
  'p.stone': ['#2c2c34', '#6c6a68', '#a8a49a', '#dedacc', '#fffcf0'],
  'p.dark': ['#08080c', '#1c1c22', '#44444c'],
  'p.white': ['#6c7488', '#c4c8d0', '#f0f0f0', '#ffffff'],
  'p.red': ['#3c0c0c', '#a02620', '#e05a44', '#ffa088'],
  'p.paper': ['#4c3018', '#8a6038', '#c89c62', '#ecd4a0', '#fff2c8'],
  'p.rope': ['#120c08', '#4a3420', '#8c6638', '#d8a85a', '#ffe0a0'],
  'p.brass': ['#3c2808', '#94701c', '#d8aa34', '#fff08c'],
  'p.iron': ['#10141a', '#363e48', '#6c7886', '#b4c0cc', '#f0f6fc'],
  'p.green': ['#0c2a1c', '#2a6e48', '#5cae76', '#a8e0a0'],
  'p.wood': ['#241608', '#684626', '#a8794a', '#e0b27a'],
  'p.led': ['#0c3a18', '#30d060', '#a8ffc0'],
};
PL.fill.internet = 0.42;
// the milestone: a granite stone with a round top and a painted plate that says how far
PL.model('net-milestone', { name: 'Milestone', layer: 'internet', mount: 'floor', prims: [
  box([-22, 0, -12], [22, 8, 12], 'p.stone', { tone: -0.12 }),
  box([-17, 8, -8], [17, 62, 8], 'p.stone'),
  cyl('z', [0, 62, 0], 17, 8, 'p.stone', { tone: 0.04 }),
  box([-12, 34, -8.8], [12, 56, -8], 'p.white', { tex(p) { const r = Math.floor((p[1] - 34) / 22 * 5); return r >= 0 && r < 5 && r % 2 === 0 && Math.abs(p[0]) < 9 - r ? { m: 'p.dark' } : null; } }),
] });
// the fingerpost: one pole, three blades pointing where the routes go
PL.model('net-signpost', { name: 'Fingerpost', layer: 'internet', mount: 'floor', prims: [
  box([-9, 0, -9], [9, 10, 9], 'p.stone', { tone: -0.1 }),
  cyl('y', [0, 120, 0], 3.2, 110, 'p.white'),
  sph([0, 232, 0], 4.5, 'p.red'),
  [[196, 1, 46], [176, -1, 40], [156, 1, 36]].map(([y, d, L], k) => [
    box([d > 0 ? 3 : -3 - L, y - 7, -2.2], [d > 0 ? 3 + L : -3, y + 7, -1], k === 1 ? 'p.red' : 'p.white', { tex(p) { return Math.abs(p[1] - y) < 1.6 && Math.abs(p[0]) > 8 && Math.abs(p[0]) < L - 2 ? { m: 'p.dark' } : null; } }),
    prism('z', d > 0 ? [[3 + L, y - 7], [3 + L + 9, y], [3 + L, y + 7]] : [[-3 - L, y - 7], [-3 - L - 9, y], [-3 - L, y + 7]], -2.2, -1, k === 1 ? 'p.red' : 'p.white'),
  ]),
] });
// the parcel: brown paper, string, a label with a postmark
PL.model('net-parcel', { name: 'Parcel', layer: 'internet', mount: 'floor', prims: [
  box([-30, 0, -22], [30, 28, 22], 'p.paper', { tex(p, n) { return n[1] > 0.5 && Math.abs(p[2]) < 2 ? null : null; } }),
  box([-1.4, 0, -22.6], [1.4, 28.6, -21.8], 'p.red'), box([-1.4, 28, -22], [1.4, 28.6, 22], 'p.red'),
  box([-30.6, 12.6, -22.6], [30.6, 15.4, -21.8], 'p.red'),
  box([9, 4, -22.9], [25, 20, -22], 'p.white', { tex(p) { const y = (p[1] - 4) / 16; return y > 0.2 && y < 0.8 && Math.floor(y * 10) % 2 === 0 ? { m: 'p.dark' } : y > 0.82 ? { m: 'p.red' } : null; } }),
] });
// the cable: a coil of armoured rope, the tail laid out with a brass sleeve
PL.model('net-cable', { name: 'Cable coil', layer: 'internet', mount: 'floor', prims: [
  [0, 1, 2, 3].map((k) => ring('y', [0, 3.6 + k * 6.4, 0], 36 - k * 1.4, 3.4, 'p.rope', 28)),
  cap([34, 4, 0], [58, 3.4, -18], 3.2, 'p.rope'), cap([58, 3.4, -18], [74, 3.4, -30], 3.2, 'p.rope'),
  cyl('x', [66, 3.6, -24], 5.2, 7, 'p.brass', {}),
  box([-4, 22, -37.5], [4, 27, -34], 'p.red'),
] });
// the junction cabinet: a weatherproof grey cabinet on legs, door, three lamps, glands underneath
PL.model('net-router', { name: 'Junction cabinet', layer: 'internet', mount: 'floor', prims: [
  [[-24, -12], [24, -12], [-24, 12], [24, 12]].map(([x, z]) => box([x - 2, 0, z - 2], [x + 2, 26, z + 2], 'p.iron')),
  box([-30, 26, -16], [30, 96, 16], 'p.green', { tex(p, n) { if (n[2] > -0.5) return null; if (Math.abs(p[0]) > 28 || p[1] > 94 || p[1] < 28) return { t: -0.1 }; if (Math.abs(p[0] - 14) < 2 && p[1] > 56 && p[1] < 62) return { m: 'p.iron' }; return null; } }),
  [0, 1, 2].map((k) => box([-22 + k * 7, 76, -16.8], [-18 + k * 7, 80, -16], 'p.led')),
  [-12, 0, 12].map((x) => cyl('y', [x, 22, 0], 2, 4, 'p.dark')),
  box([-32, 96, -18], [32, 101, 18], 'p.green', { tone: 0.08 }),
] });

// ---- maps: one per version, from the picked shot ---------------------------------------------------------------------------
// a: the beach: horizon 62; the station's door is about 2.2 m at 12 px, so a person is about 16 px at the foot of the frame
PL.maps['internet/a'] = (P, sc) => PL.quickMap({ label: 'beach', horizon: 62, front: { y: 166, personPx: 26 }, floors: [{ name: 'shingle', sy: [143, 168], sx: [60, 262], n: 3 }] });
// b: the hill: the allotment plots climb to the ridge; people at the foot are large, sheds large too
PL.maps['internet/b'] = (P, sc) => PL.quickMap({ label: 'hill', horizon: 58, front: { y: 166, personPx: 46 }, floors: [{ name: 'plots', sy: [118, 168], sx: [4, 296], n: 3 }] });
}
PL.maps['internet/a3d'] = (P, sc) => PL.quickMap({ label: 'shingle beach', horizon: 86, front: { y: 168, personPx: 92 }, floors: [{ name: 'the beach, right', sy: [130, 168], sx: [180, 296], n: 3 }, { name: 'above the surf, left', sy: [140, 168], sx: [84, 176], n: 2 }] });
PL.maps['internet/a3t'] = (P, sc) => PL.maps['internet/a3d'](P, sc); // the three.js rebuild of a3d: same camera and layout

// x3t (round 8, the summit): one map for every shot of the version. The ledge the camera stands on is flat snow in front of
// us in every shot; floor bands are read off each shot's horizon (vy) and eye height.
{
const XS = { ridge: [86, 1.7, 126], span: [80, 1.7, 124], dishes: [118, 1.1, 145], sea: [52, 1.7, 130], door: [90, 1.7, 128], line: [80, 1.7, 118] };
PL.maps['internet/x3t'] = (P, sc) => {
  const q = XS[P.s]; if (!q) throw new Error('internet/x3t: no props map for shot ' + P.s);
  const [vy, eye, top] = q;
  return PL.quickMap({ label: 'the ledge, ' + P.s, horizon: vy, front: { y: 166, personPx: ((166 - vy) * 1.7) / eye }, floors: [{ name: 'the snow ledge', sy: [top, 166], sx: [6, 294], n: 3 }] });
};
}
PL.maps['internet/y3t'] = PL.maps['internet/x3t']; // Y: same cameras as X

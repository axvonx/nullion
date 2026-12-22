// ME / MINIX kernel's props: the hub's small furniture (message carriers, ledgers), amber palette.
{
const PL = window.PL, { box, cyl, sph, cap, ring } = PL.K;
PL.ramps['me-minix-kern'] = {
  'p.brass': ['#0a0500', '#582c04', '#c47210', '#ffd060', '#ffd060'],
  'p.wood': ['#0a0500', '#582c04', '#c47210', '#ffd060'],
  'p.dark': ['#0a0500', '#0a0500', '#582c04'],
  'p.paper': ['#582c04', '#c47210', '#ffd060', '#ffd060'],
};
PL.fill['me-minix-kern'] = 0.4;
PL.model('mk-carrier', { name: 'Message carrier', layer: 'me-minix-kern', mount: 'floor', prims: [
  cyl('y', [0, 3, 0], 7, 3, 'p.wood'), cyl('y', [0, 22, 0], 5, 14, 'p.brass', { tone: 0.05 }), sph([0, 36, 0], 5, 'p.brass'),
  ring('y', [0, 14, 0], 5.4, 0.9, 'p.dark', 12), ring('y', [0, 30, 0], 5.4, 0.9, 'p.dark', 12),
] });
PL.model('mk-ledger', { name: 'Ledger desk', layer: 'me-minix-kern', mount: 'floor', prims: [
  box([-14, 0, -10], [-11, 70, -7], 'p.wood'), box([11, 0, -10], [14, 70, -7], 'p.wood'), box([-14, 0, 7], [-11, 80, 10], 'p.wood'), box([11, 0, 7], [14, 80, 10], 'p.wood'),
  box([-17, 72, -12], [17, 76, 12], 'p.wood'), box([-13, 76, -9], [13, 78, 9], 'p.paper'), box([-0.5, 76, -9], [0.5, 78.3, 9], 'p.dark'),
] });
PL.model('mk-scales', { name: 'Brass scales', layer: 'me-minix-kern', mount: 'floor', prims: [
  cyl('y', [0, 2, 0], 9, 2, 'p.brass'), cyl('y', [0, 24, 0], 1.6, 22, 'p.brass'), box([-17, 45, -1], [17, 47, 1], 'p.brass'),
  cap([-16, 46, 0], [-16, 30, 0], 0.4, 'p.dark'), cap([16, 46, 0], [16, 30, 0], 0.4, 'p.dark'), cyl('y', [-16, 29, 0], 6.5, 1, 'p.brass'), cyl('y', [16, 29, 0], 6.5, 1, 'p.brass'),
] });
PL.model('mk-clock', { name: 'Store clock', layer: 'me-minix-kern', mount: 'wall', prims: [
  cyl('z', [0, 24, -2.5], 14, 2.5, 'p.wood'), cyl('z', [0, 24, -5.2], 11, 0.4, 'p.paper'), ring('z', [0, 24, -5.5], 12, 1.2, 'p.brass', 18),
  cap([0, 24, -6], [0, 33, -6], 0.7, 'p.dark'), cap([0, 24, -6], [6, 20, -6], 0.7, 'p.dark'),
] });
PL.model('mk-lamp', { name: 'Globe lamp', layer: 'me-minix-kern', mount: 'hang', prims: [
  cyl('y', [0, -8, 0], 0.5, 8, 'p.dark'), sph([0, -22, 0], 7, 'p.brass', { tone: 0.12 }), cyl('y', [0, -14, 0], 2.5, 1, 'p.brass'),
] });
PL.maps['me-minix-kern/a'] = (P, sc) => PL.quickMap({ horizon: 70, front: { y: 165, personPx: 78 }, label: 'store aisle',
  floors: [{ sy: [146, 167], sx: [72, 228], n: 4, only: ['mk-carrier', 'mk-ledger', 'mk-scales'] }],
  hangs: [{ base: 96, sx: [64, 124], y: 12, n: 1, only: ['mk-lamp'] }] });
PL.maps['me-minix-kern/b'] = (P, sc) => PL.quickMap({ horizon: 118, front: { y: 125, personPx: 24 }, label: 'bank',
  floors: [{ sy: [120, 125], sx: [180, 290], n: 3, only: ['mk-carrier', 'mk-ledger', 'mk-scales'] }, { sy: [120, 125], sx: [8, 56], n: 1, only: ['mk-carrier', 'mk-scales'] }] });
PL.maps['me-minix-kern/a3d'] = (P, sc) => PL.quickMap({ horizon: P.cam[3], front: { y: 150, personPx: Math.round(170 * (150 - P.cam[3]) / P.cam[1]) }, label: 'the aisle',
  floors: [{ sy: [116, 150], sx: [170, 280], n: 4, only: ['mk-carrier', 'mk-ledger', 'mk-scales'] }] });
PL.maps['me-minix-kern/a3t'] = (P, sc) => PL.maps['me-minix-kern/a3d'](P, sc); // the three.js rebuild of a3d: same camera and hall
// the message desk (c3d, c3t): small desk things that stand on the blotter and the planks in front of the rack and the lamp
PL.model('mk-capsule', { name: 'Capsule on its side', layer: 'me-minix-kern', mount: 'floor', prims: [
  cap([-10, 4.5, 0], [10, 4.5, 0], 4.5, 'p.brass', { tone: 0.04 }), ring('x', [-4, 4.5, 0], 4.8, 0.7, 'p.dark', 12), ring('x', [4, 4.5, 0], 4.8, 0.7, 'p.dark', 12), box([-2, 0, -3], [2, 1.2, 3], 'p.wood'),
] });
PL.model('mk-inkwell', { name: 'Ink well and pen', layer: 'me-minix-kern', mount: 'floor', prims: [
  cyl('y', [0, 2, 0], 6, 2, 'p.brass'), cyl('y', [0, 6, 0], 4.5, 2, 'p.dark'), cyl('y', [0, 9.5, 0], 2.5, 1.5, 'p.brass'), cap([5, 1.5, 4], [14, 3, 10], 0.6, 'p.wood'),
] });
PL.model('mk-stamp', { name: 'Rubber stamp', layer: 'me-minix-kern', mount: 'floor', prims: [
  box([-5, 0, -3], [5, 2, 3], 'p.wood'), box([-4.5, 2, -2.5], [4.5, 5, 2.5], 'p.brass'), cyl('y', [0, 9, 0], 2, 4, 'p.wood'), sph([0, 13.5, 0], 3, 'p.wood'),
] });
PL.model('mk-slips', { name: 'Stack of slips', layer: 'me-minix-kern', mount: 'floor', prims: [
  box([-9, 0, -6], [9, 1.6, 6], 'p.paper'), box([-8, 1.6, -5], [10, 2.8, 6], 'p.paper'), box([-1, 2.8, -4], [7, 3.4, 5], 'p.paper'), box([-8, 2.8, -6], [-5, 4.2, -3], 'p.brass'),
] });
const DESKP = ['mk-capsule', 'mk-inkwell', 'mk-stamp', 'mk-slips'];
PL.maps['me-minix-kern/c3d'] = (P, sc) => { const c = P.cam ?? [10, 130, 0, 60, 210, 205], E = c[1] - 78; return PL.quickMap({ horizon: c[3], vx: c[5], front: { y: 130, personPx: Math.round(170 * (130 - c[3]) / E) }, label: 'the desk',
  floors: [{ name: 'blotter', sy: [112, 132], sx: [176, 236], n: 2, only: DESKP }, { name: 'near planks', sy: [140, 158], sx: [4, 120], n: 2, only: DESKP }, { name: 'planks', sy: [114, 134], sx: [6, 118], n: 1, only: DESKP }] }); };
PL.maps['me-minix-kern/c3t'] = (P, sc) => PL.maps['me-minix-kern/c3d'](P, sc);
}
// d3d/d3t, the rotunda from above: props stand on the paved plaza outside the wall (and on a room's clear floor when the plaza is off the frame), in a pitched view where a person is about the same height all over the floor
{ const PL = window.PL, plaza = (P, sc) => {
    const L = sc.lib, G = L.geom(P), R = L.R + 1.2, cands = [];
    for (let a = 0; a < 360; a += 8) for (const r of [R + 1.2, R + 2.6, R + 4.2, R + 6, R + 9, R + 13, R + 18, R + 25]) { const th = (a * Math.PI) / 180; cands.push([r * Math.sin(th), r * Math.cos(th)]); }
    for (let k = 0; k < L.NR; k++) for (const [u, v] of [[3.7, -1.7], [3.7, 1.7], [4.3, -2.6], [4.3, 2.6]]) cands.push(L.loc(k, u, v)); // a room's bare floor, for the close shots
    const pts = cands.map(([X, Z]) => { const [sx, sy] = L.proj(G, X, 0, Z), dist = Math.hypot(X - G.ex, G.eye, Z - G.ez); return { sx, sy, ph: (7 * 0.85 * 1.7 * G.f) / dist }; }) // seven times an upright person's size at that distance, because the props are small objects (a 40 cm carrier must stand 14-20 px tall) (the props are drawn upright, not foreshortened by the pitch)
      .filter((p) => p.sx > 18 && p.sx < 282 && p.sy > 40 && p.sy < 158 && !(p.sx > 118 && p.sx < 182) && p.ph > 4);
    pts.sort((a, b) => b.sy - a.sy);
    const pick = [];
    for (const p of pts) { if (pick.length >= 4) break; if (pick.every((q) => Math.hypot(q.sx - p.sx, q.sy - p.sy) > 30)) pick.push(p); }
    if (pick.length < 3) throw new Error('me-minix-kern/d3: fewer than 3 clear floor spots in this shot');
    const my = pick.reduce((s, p) => s + p.sy, 0) / pick.length, ph = pick.reduce((s, p) => s + p.ph, 0) / pick.length;
    return PL.quickMap({ label: 'the plaza outside the rotunda', horizon: -420, vx: 150, front: { y: my, personPx: ph },
      floors: pick.map((p) => ({ sy: [p.sy - 12, p.sy + 12], sx: [p.sx - 24, p.sx + 24], n: 1, yaw: 20 })) });
  };
  PL.maps['me-minix-kern/d3d'] = plaza;
  PL.maps['me-minix-kern/d3t'] = (P, sc) => plaza(P, sc); // the three.js rebuild of d3d: same camera and layout
}
// me-minix-kern/x3t (X, the roundhouse hub): each thumb names the screen rows and columns of floor a prop may stand on
// (`fl`: [top, bottom, left, right]) and how tall a person is in pixels at its bottom row (`pp`).
{
const PL = window.PL;
PL.maps['me-minix-kern/x3t'] = (P, sc) => { const fl = P.fl ?? [118, 152, 150, 290]; return PL.quickMap({ horizon: P.vy ?? 34, vx: P.vx ?? 150, front: { y: fl[1], personPx: P.pp ?? 34 }, label: 'the hub floor', floors: [{ sy: [fl[0], fl[1]], sx: [fl[2], fl[3]], n: 4 }] }); };
}
window.PL.maps['me-minix-kern/y3t'] = window.PL.maps['me-minix-kern/x3t'];
window.PL.maps['me-minix-kern/z3t'] = window.PL.maps['me-minix-kern/x3t'];
PL.maps['me-minix-kern/z4-3t'] = PL.maps['me-minix-kern/x3t'];
PL.maps['me-minix-kern/z5-3t'] = PL.maps['me-minix-kern/x3t'];
PL.maps['me-minix-kern/z6-3t'] = PL.maps['me-minix-kern/x3t'];

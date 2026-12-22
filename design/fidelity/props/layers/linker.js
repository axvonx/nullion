// Linker's props: link-time furniture (the GOT rack, ELF canister, rpath fingerpost, ABI gauge, splicing bench).
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
PL.ramps.linker = {
  'p.wood': ['#000000', '#555500', '#aa5500', '#ffff55'],
  'p.green': ['#000000', '#005500', '#00aa00', '#55ff55'],
  'p.brass': ['#555500', '#aaaa00', '#ffff55', '#ffffaa'],
  'p.steel': ['#000000', '#555555', '#aaaaaa', '#ffffff'],
  'p.rope': ['#555500', '#aaaa55', '#ffffaa', '#ffffff'],
  'p.dark': ['#000000', '#000000', '#005500'],
  'p.paper': ['#555500', '#aaaa55', '#ffffaa', '#ffffff'],
};
PL.fill.linker = 0.42;
// the GOT rack: a pigeonhole cabinet, every hole a slot for one resolved address (a tag in some)
PL.model('ld-got', { name: 'GOT rack', layer: 'linker', mount: 'floor', prims: [
  box([-18, 0, -8], [-16, 70, 8], 'p.wood'), box([16, 0, -8], [18, 70, 8], 'p.wood'), box([-18, 68, -8], [18, 70, 8], 'p.wood'), box([-18, 0, -8], [18, 3, 8], 'p.wood'),
  [1, 2, 3].map((k) => box([-16, k * 17, -7], [16, k * 17 + 1.5, 7], 'p.wood')),
  box([-1, 3, -7], [1, 68, 7], 'p.wood'),
  [0, 1, 2, 3].map((k) => box([-14, 5 + k * 17, -7.5], [-9, 15 + k * 17, -6], k % 2 ? 'p.paper' : 'p.green')),
  [0, 2].map((k) => box([4, 5 + k * 17, -7.5], [10, 12 + k * 17, -6], 'p.brass')),
] });
// the ELF canister: a document tube with a brass clasp and a green header collar
PL.model('ld-canister', { name: 'ELF canister', layer: 'linker', mount: 'floor', prims: [
  cyl('y', [0, 22, 0], 8, 22, 'p.steel'), cyl('y', [0, 45, 0], 8.6, 1.8, 'p.green'), cyl('y', [0, 2, 0], 8.6, 2, 'p.green'),
  box([-2, 18, -9.4], [2, 30, -8], 'p.brass'), sph([0, 24, -9.8], 1.8, 'p.brass'),
] });
// the rpath fingerpost: where to look, pointing both ways
PL.model('ld-rpath', { name: 'rpath fingerpost', layer: 'linker', mount: 'floor', prims: [
  box([-5, 0, -5], [5, 8, 5], 'p.wood'), cyl('y', [0, 55, 0], 2.8, 47, 'p.wood'), sph([0, 103, 0], 3.4, 'p.brass'),
  prism('y', [[0, 0], [28, 0], [34, 4], [28, 8], [0, 8]], 78, 82, 'p.paper'),
  prism('y', [[0, 0], [-24, 0], [-30, 4], [-24, 8], [0, 8]], 64, 68, 'p.paper'),
] });
// the splicing bench: a fid, a coil and a rope in the middle of being joined
PL.model('ld-splicer', { name: 'Splicing bench', layer: 'linker', mount: 'floor', prims: [
  box([-20, 30, -9], [20, 34, 9], 'p.wood'),
  [-17, 17].map((x) => [-6, 6].map((z) => cap([x, 0, z], [x, 30, z], 2, 'p.wood'))),
  ring('y', [-6, 38, 0], 7, 2, 'p.rope', 12), ring('y', [-6, 41, 0], 7, 2, 'p.rope', 12), cap([2, 36, 0], [18, 36, 0], 2, 'p.rope'),
  cap([6, 36, -4], [20, 40, -4], 1.1, 'p.steel'),
] });
// the ABI gauge: a go/no-go dial on the wall
PL.model('ld-abi', { name: 'ABI gauge', layer: 'linker', mount: 'wall', prims: [
  box([-12, 0, -3], [12, 24, 0], 'p.wood'), cyl('z', [0, 12, -4.5], 9, 1.5, 'p.brass'),
  cyl('z', [0, 12, -6.1], 7.6, 0.2, 'p.paper', { tex(p) { const a = Math.atan2(p[1] - 12, p[0]), r = Math.hypot(p[0], p[1] - 12); if (r < 1.5) return { m: 'p.dark' }; if (a < -1.0 && a > -2.1 && r > 4) return { m: 'p.green' }; if (r > 5.5 && ((a / 0.5 % 1 + 1) % 1) < 0.12) return { m: 'p.dark' }; return null; } }),
  cap([0, 12, -6.6], [-3, 17, -6.6], 0.7, 'p.dark'),
] });

PL.maps['linker/a'] = () => PL.quickMap({ label: 'exchange floor', horizon: 70, front: { y: 160, personPx: 62 },
  floors: [{ name: 'floor before the desks', sy: [142, 167], sx: [4, 296], n: 4, only: ['ld-got', 'ld-canister', 'ld-rpath', 'ld-splicer'] }] });
PL.maps['linker/b'] = () => PL.quickMap({ label: 'sail loft: lit planks either side of the lane', horizon: 70, front: { y: 150, personPx: 125 },
  floors: [{ name: 'left planks', sy: [122, 164], sx: [6, 122], n: 3, only: ['ld-got', 'ld-canister', 'ld-rpath', 'ld-splicer'] }] });
PL.maps['linker/a3d'] = () => PL.quickMap({ label: 'exchange aisle', horizon: 72, front: { y: 160, personPx: 46 },
  floors: [{ name: 'aisle floor right of lane', sy: [122, 166], sx: [182, 296], n: 3, only: ['ld-got', 'ld-canister', 'ld-rpath', 'ld-splicer'] },
           { name: 'aisle floor left', sy: [130, 166], sx: [4, 118], n: 2, only: ['ld-got', 'ld-canister', 'ld-rpath', 'ld-splicer'] }] });
PL.maps['linker/a3t'] = (P, sc) => PL.maps['linker/a3d'](P, sc); // the three.js rebuild of a3d: same camera and layout
}
{ const PL = window.PL;
// X, the transmission house: a level camera (yawed, pitch by the vanishing point); each thumb names its visible floor in `pl`
PL.maps['linker/x3t'] = (P) => { const fy = Math.max(...P.pl.map((r) => r.sy[1])); return PL.quickMap({ label: 'transmission house floor', horizon: P.vy, vx: P.vx, front: { y: fy, personPx: (1.7 * (fy - P.vy)) / P.eh }, floors: P.pl.map((r) => ({ name: 'floor', sy: r.sy, sx: r.sx, n: r.n ?? 3, only: ['ld-got', 'ld-canister', 'ld-rpath', 'ld-splicer'] })) }); };
}
{ const PL = window.PL; PL.maps['linker/y3t'] = PL.maps['linker/x3t']; }
{ const PL = window.PL; PL.maps['linker/z3t'] = PL.maps['linker/x3t']; }
{ const PL = window.PL; PL.maps['linker/z4-3t'] = PL.maps['linker/x3t']; }
{ const PL = window.PL; PL.maps['linker/z5-3t'] = PL.maps['linker/x3t']; }
{ const PL = window.PL; PL.maps['linker/z6-3t'] = PL.maps['linker/x3t']; }

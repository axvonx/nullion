// JIT's props: the compiler's own forge furniture (anvil, abort lever, bellows, cut-over switch, cache dial). Shared by both versions.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
PL.ramps.jit = {
  'p.iron': ['#000033', '#333366', '#666699', '#9999cc', '#ffffff'],
  'p.brass': ['#330000', '#663300', '#cc9933', '#ffcc66', '#ffffcc'],
  'p.red': ['#330000', '#990000', '#cc3333', '#ff6666', '#ffcccc'],
  'p.wood': ['#330000', '#663300', '#996633', '#cc9966'],
  'p.leather': ['#000000', '#330000', '#663300', '#996633'],
  'p.dark': ['#000033', '#000033', '#333366'],
  'p.paper': ['#666699', '#ccccff', '#ffffff', '#ffffff'],
};
PL.fill.jit = 0.4;
// the register anvil: a block, a waist, a face and a horn; a brass strip is the register file
PL.model('jit-anvil', { name: 'Register anvil', layer: 'jit', mount: 'floor', prims: [
  box([-18, 0, -12], [18, 20, 12], 'p.wood'),
  box([-12, 20, -9], [12, 36, 9], 'p.iron'),
  box([-22, 36, -11], [22, 45, 11], 'p.iron', { tone: 0.04 }),
  prism('z', [[22, 36], [22, 45], [40, 41]], -8, 8, 'p.iron'),
  box([-14, 45, -6], [10, 46.5, 6], 'p.brass'),
  box([-22, 36, -11.4], [22, 38, -11], 'p.dark'),
] });
// the deopt lever: a pedestal with a hood, the bailout handle pulled down
PL.model('jit-lever', { name: 'Abort lever', layer: 'jit', mount: 'floor', prims: [
  box([-12, 0, -9], [12, 8, 9], 'p.iron'),
  box([-9, 8, -7], [9, 30, 7], 'p.dark'),
  box([-11, 30, -8], [11, 36, 8], 'p.red'),
  cyl('z', [0, 22, -8], 3.5, 1.2, 'p.iron'),
  cap([0, 22, -9.5], [14, 6, -9.5], 1.6, 'p.brass'),
  sph([14.5, 5, -9.5], 3.4, 'p.red'),
] });
// warm-up bellows on a bench: leather folds, a wooden board each side, an iron nozzle toward the fire
PL.model('jit-bellows', { name: 'Warm-up bellows', layer: 'jit', mount: 'floor', prims: [
  cap([-14, 0, -8], [-14, 14, -8], 2, 'p.wood'), cap([14, 0, -8], [14, 14, -8], 2, 'p.wood'),
  cap([-14, 0, 8], [-14, 14, 8], 2, 'p.wood'), cap([14, 0, 8], [14, 14, 8], 2, 'p.wood'),
  box([-18, 14, -11], [18, 17, 11], 'p.wood'),
  prism('z', [[-16, 17], [16, 17], [16, 22], [-16, 36]], -9, 9, 'p.leather'),
  prism('z', [[-16, 36], [16, 22], [16, 25], [-16, 39]], -10, 10, 'p.wood'),
  cap([16, 19, 0], [32, 15, 0], 2.8, 'p.iron'),
  cap([-16, 38, 0], [-30, 56, 0], 1.6, 'p.wood'), sph([-31, 57, 0], 2.6, 'p.brass'),
] });
// the OSR switch: a knife switch on a slate, the blade thrown over to the new code
PL.model('jit-osr', { name: 'Cut-over switch', layer: 'jit', mount: 'wall', prims: [
  box([-13, 0, -2.5], [13, 36, 0], 'p.dark'),
  box([-13, 0, -3], [13, 2, -2.5], 'p.iron'), box([-13, 34, -3], [13, 36, -2.5], 'p.iron'),
  cyl('z', [-6, 6, -4.5], 2.6, 1.6, 'p.brass'), cyl('z', [6, 6, -4.5], 2.6, 1.6, 'p.brass'),
  cap([-6, 8, -6], [-6, 26, -6], 1.3, 'p.iron'), cap([6, 8, -6], [6, 26, -6], 1.3, 'p.iron'),
  cap([-6, 27, -6], [6, 27, -6], 1.3, 'p.brass'), cap([0, 27, -6], [0, 33, -8], 1.6, 'p.red'), sph([0, 34, -8], 3, 'p.red'),
] });
// the inline cache: a pressure dial in a brass case, the needle on one remembered shape
PL.model('jit-cache', { name: 'Inline-cache dial', layer: 'jit', mount: 'wall', prims: [
  box([-11, 0, -3], [11, 22, 0], 'p.iron'),
  cyl('z', [0, 11, -4.5], 9, 1.5, 'p.brass'),
  cyl('z', [0, 11, -6.1], 7.6, 0.2, 'p.paper', { tex(p) { const a = Math.atan2(p[1] - 11, p[0]), r = Math.hypot(p[0], p[1] - 11); if (r < 1.6) return { m: 'p.dark' }; if (r > 5.5 && ((a / 0.52 % 1 + 1) % 1) < 0.12) return { m: 'p.dark' }; if (a > -0.5 && a < 0.2 && r > 3) return { m: 'p.red' }; return null; } }),
  cap([0, 11, -6.6], [4.5, 14, -6.6], 0.7, 'p.dark'),
] });

PL.maps['jit/a'] = () => PL.quickMap({ label: 'foundry floor', horizon: 78, front: { y: 160, personPx: 56 },
  floors: [{ name: 'floor by the ingots', sy: [140, 166], sx: [78, 298], n: 3 }],
  walls: [{ name: 'brick, left of the lane', base: 98, sx: [92, 124], sy: [56, 90], n: 1, only: ['jit-osr', 'jit-cache'] }] });
PL.maps['jit/b'] = () => PL.quickMap({ label: 'infield', horizon: 100, front: { y: 160, personPx: 34 },
  floors: [{ name: 'infield grass', sy: [132, 166], sx: [78, 296], n: 4, only: ['jit-anvil', 'jit-lever', 'jit-bellows'] }] });
PL.maps['jit/a3d'] = () => PL.quickMap({ label: 'foundry floor', horizon: 68, front: { y: 160, personPx: 70 },
  floors: [{ name: 'sand floor right of lane', sy: [118, 166], sx: [180, 296], n: 3, only: ['jit-anvil', 'jit-lever', 'jit-bellows'] },
           { name: 'sand floor left', sy: [132, 166], sx: [4, 118], n: 2, only: ['jit-anvil', 'jit-lever', 'jit-bellows'] }] });
PL.maps['jit/a3t'] = (P, sc) => PL.maps['jit/a3d'](P, sc); // the three.js rebuild of a3d: same camera and layout
}
// X, the valley foundry: each shot carries its own floor rectangles (the sand inside, the bank or yard outside)
PL.maps['jit/x3t'] = (P, sc) => PL.quickMap({ label: 'the foundry', horizon: P.vy, vx: P.vx, front: { y: 160, personPx: (1.7 * (160 - P.vy)) / (P.eyeFloor ?? P.eye) }, floors: P.floors });

PL.maps['jit/y3t'] = (P, sc) => PL.maps['jit/x3t'](P, sc); // Y: same cameras as X

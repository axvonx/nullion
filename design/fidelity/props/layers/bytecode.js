// Bytecode's props: five things in a weaving shed or a kitchen garden, from the layer's own game props (punch card,
// metronome, compass, constant pool, switchyard). All stand on the ground, facing the viewer.
{
const PL = window.PL, { box, cyl, sph, cap, prism, ring } = PL.K;
PL.ramps.bytecode = {
  'p.oak': ['#330000', '#663300', '#996633', '#cc9966', '#ffcc99'], 'p.brass': ['#330000', '#996600', '#cc9900', '#ffcc33', '#ffff99'],
  'p.card': ['#996633', '#cc9966', '#ffcc99', '#ffffcc', '#ffffff'], 'p.dark': ['#000000', '#000033', '#333333'],
  'p.iron': ['#000000', '#333333', '#666666', '#999999', '#cccccc'], 'p.red': ['#330000', '#990000', '#cc3333', '#ff6666'],
  'p.green': ['#003300', '#336600', '#669933', '#99cc66'], 'p.blue': ['#000033', '#003366', '#336699', '#6699cc'],
  'p.paper': ['#996666', '#cccc99', '#ffffcc', '#ffffff'],
};
PL.fill.bytecode = 0.42;
PL.model('bc-punchcard', { name: 'Card hopper', layer: 'bytecode', mount: 'floor', prims: [
  box([-22, 0, -11], [22, 24, 11], 'p.oak'), box([-20, 24, -9.6], [20, 25, 9.6], 'p.dark'),
  [0, 1, 2, 3, 4, 5].map((k) => box([-18, 25, -8.6 + k * 3], [18, 38 + (k % 3) * 4, -7.2 + k * 3], 'p.card', { tex(p) { const c = Math.floor((p[0] + 18) / 4), r = Math.floor((p[1] - 26) / 4); return c >= 0 && r >= 0 && r < 3 && (c * 7 + r * 5 + k * 3) % 4 === 0 ? { m: 'p.dark' } : null; } })),
  prism('x', [[-18, 25], [18, 25], [18, 62], [-18, 54]], -12.2, -10.6, 'p.card', { tex(p) { const c = Math.floor((p[0] + 18) / 4), r = Math.floor((p[1] - 28) / 4); return r >= 0 && (c * 3 + r * 5) % 3 === 0 ? { m: 'p.dark' } : null; } }),
] });
PL.model('bc-metronome', { name: 'Metronome', layer: 'bytecode', mount: 'floor', prims: [
  box([-15, 0, -11], [15, 4, 11], 'p.oak', { tone: -0.05 }),
  prism('z', [[-12, 4], [12, 4], [4, 72], [-4, 72]], -8, 8, 'p.oak'),
  box([-3, 30, -8.6], [3, 66, -8], 'p.brass'),
  cap([0, 12, -9.4], [8, 62, -9.4], 0.7, 'p.iron'), box([5, 40, -10.4], [11, 48, -8.8], 'p.brass'), cyl('z', [0, 12, -9.4], 2.2, 1, 'p.iron'),
  cyl('z', [-8, 20, -8.6], 2.6, 1, 'p.brass'),
] });
PL.model('bc-compass', { name: 'Binnacle compass', layer: 'bytecode', mount: 'floor', prims: [
  cyl('y', [0, 3, 0], 13, 3, 'p.oak'), cyl('y', [0, 38, 0], 7, 32, 'p.oak', { tone: 0.04 }), cyl('y', [0, 72, 0], 11, 4, 'p.brass'),
  ring('y', [0, 78, 0], 15, 1.8, 'p.brass', 18), cyl('y', [0, 77, 0], 14, 1.2, 'p.paper', { tex(p) { const a = Math.atan2(p[2], p[0]), r = Math.hypot(p[0], p[2]); if (r < 2) return { m: 'p.dark' }; if (Math.abs(((a + Math.PI) * 8 / (2 * Math.PI)) % 1 - 0.5) < 0.08 && r > 4) return { m: 'p.dark' }; if (Math.abs(Math.sin(a * 0.5 + 0.2)) > 0.97 && r > 3) return { m: 'p.red' }; return null; } }),
  sph([0, 78, 0], 12, 'p.blue', { tone: 0.1 }),
] });
PL.model('bc-constpool', { name: 'Pigeonhole rack', layer: 'bytecode', mount: 'floor', prims: [
  box([-30, 0, -12], [30, 90, 12], 'p.oak', { tex(p, n) { if (n[2] > -0.5) return null; const cx = ((p[0] + 30) / 60) * 5, ry = (p[1] / 90) * 5, fx = cx % 1, fy = ry % 1; if (fx < 0.06 || fy < 0.07 || p[1] < 3) return null; if ((Math.floor(cx) * 3 + Math.floor(ry) * 5) % 4 === 0) return { m: 'p.card' }; return { m: 'p.dark' }; } }),
  box([-33, 90, -14], [33, 95, 14], 'p.oak', { tone: 0.06 }),
] });
PL.model('bc-switchyard', { name: 'Points lever frame', layer: 'bytecode', mount: 'floor', prims: [
  box([-22, 0, -9], [22, 14, 9], 'p.iron', { tone: -0.05 }), box([-22, 14, -9], [22, 17, -7], 'p.iron'),
  [[-15, 'p.red', 4], [-5, 'p.blue', -3], [5, 'p.red', 3], [15, 'p.brass', -4]].map(([x, m, lean]) => [cap([x, 14, -3], [x + lean, 82, -3], 1.4, 'p.iron'), box([x + lean - 2.4, 82, -5], [x + lean + 2.4, 92, -1], m)]),
  box([-12, 6, -9.6], [12, 12, -9], 'p.card', { tex(p) { return Math.floor((p[0] + 12) / 3) % 2 ? { m: 'p.dark' } : null; } }),
] });

// ---- maps ----------------------------------------------------------------------------------------------------------------------
// a: the shed: floorboards from y 144; the loom takes the right, the lane is left clear, the far looms stand behind
PL.maps['bytecode/a'] = (P, sc) => PL.quickMap({ label: 'shed', horizon: 100, front: { y: 168, personPx: 70 }, floors: [{ name: 'floor, left', sy: [152, 168], sx: [2, 126], n: 3 }, { name: 'floor, between', sy: [152, 168], sx: [174, 184], n: 1 }] });
// b: the garden: the path narrows to the wall, beds on either side; the gardener stands at the right
PL.maps['bytecode/b'] = (P, sc) => PL.quickMap({ label: 'garden', horizon: 85, front: { y: 168, personPx: 58 }, floors: [{ name: 'left beds', sy: [128, 168], sx: [4, 78], n: 2 }, { name: 'path, left edge', sy: [130, 168], sx: [96, 126], n: 1 }, { name: 'right beds', sy: [130, 168], sx: [178, 214], n: 1 }] });
}
PL.maps['bytecode/a3d'] = (P, sc) => PL.quickMap({ label: 'weaving shed', horizon: 78, front: { y: 168, personPx: 84 }, floors: [{ name: 'the aisle, left', sy: [118, 168], sx: [8, 120], n: 3 }, { name: 'between the looms, right', sy: [130, 168], sx: [150, 190], n: 2 }] });
PL.maps['bytecode/a3t'] = (P, sc) => PL.maps['bytecode/a3d'](P, sc); // the three.js rebuild of a3d: same camera and layout
// X, the water mill: each shot carries its own floor rectangles (the boards inside, the quay outside)
PL.maps['bytecode/x3t'] = (P, sc) => PL.quickMap({ label: 'the mill', horizon: P.vy, vx: P.vx, front: { y: 160, personPx: (1.7 * (160 - P.vy)) / (P.eyeFloor ?? P.eye) }, floors: P.floors });
PL.maps['bytecode/y3t'] = PL.maps['bytecode/x3t'];

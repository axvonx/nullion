// Ring −3 on the layers page (see application.play.js): the rocks that critters stand on under the sea overhead, and the wall that two of them come through, each on a day of
// its own (owner, 2026-12-24: "Comes to it"). Nobody here only walks on the spot: who walks (the crab, the salamander, the white box bot) covers its own ground as drawn.
// The shot: eye 1.6 m at x 0, z 0; screen x = 215 + 96 x / z, y = 142 + 96 (1.6 - y) / z. The cursor's lane is x 128 to 172, the nameboard x 61 to 190, y 102 to 133 at z 6.6.
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const { THREE } = T3, VID = 'ring-3/z6-3t';
/** The one wall: the dry stone one of the wisp's drawing. The slipper's drawing had a plain one of the same size; here it slips through this one. While it is only a wall, a bead of light sits in its end, halfway through, as in the game's own drawing. */
const wallOf = (M) => M.G.children[0].children[0], remake = (k, f) => { const o = window.SP_SKETCH[k], make = o.make; o.make = () => { const M = make(); f(M); return M; }; };
const bead = (wall) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), new THREE.MeshBasicMaterial({ color: '#d8fbff' })); b.position.set(0, 0.86, 0.4); wall.add(b); return (k) => { const q = 1 - st(0, 0.16, k); b.visible = q > 0.03; b.scale.setScalar(Math.max(q, 1e-3)); }; };
remake('wisp-bandgap', (M) => { M.bead = bead(wallOf(M)); });
remake('wall-ghost-bandgap', (M) => { const R = M.G.children[0], own = R.children.slice(0, 6); if (own.length !== 6 || !own.every((q) => q.geometry?.type === 'BoxGeometry')) throw new Error('wall slipper: its wall is not where it was drawn'); own.forEach((q) => R.remove(q));
  const [B, ghost] = R.children, W = window.SP_SKETCH['wisp-bandgap'].make(); M.body = B; M.veil = ghost; const wall = wallOf(W); wall.rotation.y = 0; R.add(wall); M.bead = W.bead; });
const PAIRS = {
  'wall-ghost-bandgap': { prop: 'bg-tunnel-wall', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // the wall stands there; on its far side a blob takes shape, leans on the wall, and comes out on this side
      const { body: B, veil } = M; M.bead(k); B.visible = k > 0.03; if (k >= 1) return; if (!B.visible) { veil.visible = false; return; }
      const grow = Math.max(0.01, st(0.03, 0.24, k)), x = k < 0.52 ? mix(0.8, 0.5, st(0.34, 0.52, k)) : mix(0.5, -0.73, st(0.52, 0.94, k)), thin = Math.max(0, 1 - Math.abs(x) / 0.5);
      B.position.x = x; B.scale.set(1 - 0.35 * thin, 1 + 0.08 * thin, 1).multiplyScalar(grow); B.rotation.z = 0.16 * Math.sin(Math.PI * st(0.5, 0.95, k));
      veil.visible = Math.abs(x) < 0.62; veil.position.copy(B.position); veil.rotation.copy(B.rotation); veil.scale.copy(B.scale); live?.puff?.(B);
    } },
  'wisp-bandgap': { prop: 'bg-tunnel-wall', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k) { // it kindles beside the wall from a spark, as its own drawing has it at the end of its loop, and goes out the same way
      M.bead(k); if (k < 1) { M.tick(mix(7.405, 9, k) / 9); M.G.children[0].children[2].visible = false; } // without the smoke of the time before
    } },
};
// The cavern is open water, so what stands here stands on rock: six-sided columns of basalt, as they grow, in clumps with a level top. [x, top, z, half as wide, half as deep, how far they step down round it]
const at = (px, py, z) => [((px - 215) * z) / 96, 1.6 - ((py - 142) * z) / 96, z];
const L1 = at(37.5, 141.8, 9.6), L2 = at(64, 163, 5.75), L3 = at(110, 164, 4.42), R1 = at(278, 141.8, 9.6), R2 = at(199, 163, 5.55), R3 = at(240, 164, 5.6), WEST = at(25, 163, 7), EAST = at(284, 166, 5.8), STACK = at(249, 133, 17); R2[1] = R3[1]; // neighbours share one level
const CLUMPS = [[...L1, 1.6, 1.0, 1.1], [...L2, 0.85, 0.5, 1], [...L3, 0.7, 0.4, 0.5], [...R1, 1.6, 1.0, 1.1], [...R2, 0.95, 0.5, 0.8], [...R3, 1.35, 0.75, 0.8], [...WEST, 0.65, 0.45, 0.7], [...EAST, 0.6, 0.4, 0.6], [...STACK, 1.2, 1.0, 0.7]];
function dress({ K, PAL }) {
  const h = K.hash2, tex = K.canvasTex(32, (x, y) => 0.8 + 0.2 * h(x >> 2, y >> 3)), rock = K.mat(PAL.band('rock'), '#7a7a7a', { map: tex, emissive: '#1a1a1a' }), top = K.mat(PAL.band('rock'), '#a8a8a8', { map: tex, emissive: '#444444' }), LOW = -1.7, R = 0.36, DX = R * Math.sqrt(3), DZ = R * 1.5, cells = new Map();
  CLUMPS.forEach(([cx, y, cz, a, b, wide]) => { // one honeycomb for all of them, so that neighbours never cut into each other: the taller one has the cell
    for (let j = Math.floor((cz - b - 2) / DZ); j <= (cz + b + 2) / DZ; j++) for (let i = Math.floor((cx - a - 3) / DX); i <= (cx + a + 3) / DX; i++) {
      const x = (i + (j & 1) / 2) * DX, z = j * DZ, q = Math.max((Math.abs(x - cx) - a) / wide, (Math.abs(z - cz) - b) / (wide * 0.75)), e = q <= 0.36 / wide ? 0 : q + 0.35 * h(i, j) - 0.1; if (e > 1.1 || z < 3.7) continue;
      const u = e <= 0 ? y : y - 0.12 - (y - LOW) * Math.min(0.9, e * (0.3 + 0.5 * h(i + 7, j + 13))); if (u < LOW + 0.3) continue; const key = i + ',' + j; if (!(cells.get(key)?.u >= u)) cells.set(key, { x, z, u }); } });
  return [...cells.values()].map(({ x, z, u }) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, u - LOW, 6), [rock, top, top]); m.position.copy(K.V(x, (u + LOW) / 2, z)); return m; });
}
P3C.layer('ring-3', { vid: VID, title: 'Ring \u22123', solo: 'r3', glow: 0.9, gain: 1.35, floor: 0, critters: window.SP_ROSTER['ring-3'], pairs: PAIRS, still: {}, mine: { 'crit-mote': { day: 1 } }, dress, // today's game's own critters: how many are about on their day
  // natural sizes: small animals and hand-held things smaller than the big ones; the coelacanth's beam reaches wide, so by its reach alone it came out tiny
  size: { 'spare-bead-bandgap': 0.82, 'li-droplet-litho': 0.85, 'snail-microcode': 0.88, 'iron-snail-cmos': 0.88, 'hamster-cmos': 0.85, 'bat-bus-fabric': 0.72, 'cat-rtl': 0.86, 'mushroom-litho': 0.85, 'three-dial-porter-microcode': 0.9, 'seed-spider-litho': 0.85, 'jellyfish-landauer': 0.9, 'la-hide-landauer': 0.9, 'pelican-uarch': 0.93, 'coelacanth-microcode': 1.25 },
  tone: { ramp: ['#141414', '#a4a4a4', '#ffffff'], keep: 0.34 }, // black, white and grey, as everything here, with a little of their own hue
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l1', at: L1, room: [3, 2.9, 1.9], w: 36, h: 30 }, { id: 'l2', at: L2, room: [1.8, 1.8, 1.05], w: 34, h: 30, clears: ['west'] }, { id: 'l3', at: L3, room: [1.4, 1.4, 0.75], w: 28, h: 29 }, // a high stack; one under the nameboard, one nearer, before the bollard with the lantern
    { id: 'r1', at: R1, room: [3, 2.9, 1.9], w: 33, h: 29 }, { id: 'r2', at: R2, room: [1.9, 1.75, 1], w: 33, h: 30 }, { id: 'r3', at: R3, room: [2.4, 2.1, 1.2], w: 44, h: 34 } ] });
P3.def('bg-tunnel-wall', { layer: 'ring-3', name: 'Phantom wall', game: 'Phantom Wall', mount: 'floor', how: 'A short, thick stone wall with a bead of light in its end, halfway through. Small enough things turn up on the far side of a wall they cannot climb. Two critters come through it, on days of their own.', build: P3C.asProp('wisp-bandgap', { size: 1.15, pair: PAIRS["wisp-bandgap"], turn: 0 }) });
}

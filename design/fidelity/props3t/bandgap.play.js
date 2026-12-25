// Band gap on the layers page (see application.play.js): the plate's own tiles, raised, for everything to stand on; where critters stand; and the phantom wall that two of them come through (the same wall as in
// Ring -3, ring-3.play.js; owner, 2026-12-24: "Comes to it").
// The lattice's lights rise and fall through the whole plate, 1.5 m apart, and would go through whatever stands on it. So tiles are cut on the lattice (each has one light in its middle, and covers it): no light is cut in half.
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const { THREE } = T3, VID = 'bandgap/y3t';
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
// [first and last tile across x, across z, height]: tile i, j has its middle at x -32 + 1.5 i, z 4 + 1.5 j
const TILES = [
  [5, 7, 13, 14, 1.2], [9, 10, 10, 11, 1.2], [12, 13, 5, 7, 1.3], [14, 15, 3, 4, 1.3], // under the props
  [7, 8, 11, 11, 0.7], [7, 7, 8, 9, 0.68], [5, 6, 10, 10, 0.68], [11, 12, 4, 4, 0.62], [10, 10, 6, 7, 0.62], [8, 9, 5, 5, 0.6]]; // under the critters
function dress({ K, PAL }) {
  const band = PAL.band('stone'), top = K.canvasTex(32, (x, y) => (x < 1 || y < 1 || x > 30 || y > 30 ? 0.45 : 0.78 + 0.16 * K.hash2(x >> 3, y >> 3)) + (K.tnoise(x / 4, y / 4, 8) - 0.5) * 0.2), beds = K.canvasTex(32, (x, y) => 0.62 + 0.3 * K.hash2(Math.floor(y / 7), 5) - (y % 7 === 0 ? 0.3 : 0) + (K.hash2(x, y) - 0.5) * 0.06);
  const mt = K.mat(band, '#a8b8d0', { map: top, emissive: '#0c1a38' }), ms = K.mat(band, '#8c9cb4', { map: beds, emissive: '#193064' }), lip = K.mat(PAL.band('dotA'), '#000000', { emissive: '#4ca8d6', flat: '#4ca8d6' }), out = [];
  for (const [i0, i1, j0, j1, h] of TILES) for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const x = -32 + 1.5 * i, z = 4 + 1.5 * j, q = 0.75, m = new THREE.Mesh(new THREE.BoxGeometry(2 * q, h, 2 * q), [ms, ms, mt, ms, ms, ms]); m.position.copy(K.V(x, h / 2, z)); out.push(m);
    const has = (a, b) => a >= i0 && a <= i1 && b >= j0 && b <= j1; // the lit edge runs round the outside of a group only
    if (!has(i - 1, j)) out.push(K.box(x - 0.75, x - 0.69, h - 0.1, h + 0.015, z - 0.75, z + 0.75, lip)); if (!has(i, j - 1)) out.push(K.box(x - 0.75, x + 0.75, h - 0.1, h + 0.015, z - 0.75, z - 0.69, lip)); }
  return out;
}
P3C.layer('bandgap', { vid: VID, title: 'Band gap', solo: 'r3', glow: 0.9, gain: 1.3, floor: 0, critters: window.SP_ROSTER['bandgap'], pairs: PAIRS, still: {}, mine: { 'crit-bandgap': { day: 2 } }, dress,
  size: {}, // natural sizes: small animals and hand-held things smaller than the big ones
  tone: { ramp: ['#0a1228', '#4ca8d6', '#e6f8ff'], keep: 0.75, keepOf: { 'wisp-bandgap': 0.3, 'wall-ghost-bandgap': 0.55 } }, // the place is four blues: a drawing keeps most of its own hue, or it drowns in them
  spots: [ // on each side of the lane (x 128 to 172) one further back and two nearer, each on its own tiles
    { id: 'l1', at: [-21.2, 0.7, 20.5], room: [2, 2.2, 1.4], w: 30, h: 25 }, { id: 'l2', at: [-21.5, 0.68, 16.3], room: [1.4, 1.8, 1.9], w: 34, h: 30 }, { id: 'l3', at: [-23.75, 0.68, 19], room: [2.9, 1.8, 1.45], w: 40, h: 31 },
    { id: 'r1', at: [-14.75, 0.62, 10], room: [2.9, 2, 1.45], w: 34, h: 26 }, { id: 'r2', at: [-17, 0.62, 13.75], room: [1.45, 2.1, 2.9], w: 32, h: 28 }, { id: 'r3', at: [-19.25, 0.6, 11.5], room: [2.9, 1.7, 1.45], w: 38, h: 30 } ] });
P3.def('bg-tunnel-wall', { layer: 'bandgap', name: 'Phantom wall', game: 'Phantom Wall', mount: 'floor', how: 'A short, thick stone wall with a bead of light in its end, halfway through. Small enough things turn up on the far side of a wall they cannot climb. Two critters come through it, on days of their own.', build: P3C.asProp('wisp-bandgap', { size: 2.15, pair: PAIRS['wisp-bandgap'], turn: 0 }) });
for (const s of P3.seats[VID]) { if (s.id === 'stone' || s.id === 'edge') s.only = [...s.only, 'bg-tunnel-wall']; if (s.id === 'near') s.prefer = [...s.prefer, 'bg-tunnel-wall']; }
// the drifters: the second goes round its square of steps higher up, in the black above the props
for (const s of P3.seats[VID]) if (s.id === 't-grid-right') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0], p.at[1] + 3.6, p.at[2]] }; }; }
}

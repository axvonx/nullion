// The block layer on the layers page (see application.play.js): where critters stand in the ore hall. Left of the cursor's lane is the bay floor; right of it the hopper leaves no floor to see, so a staging of planks stands before it.
// The pallet of crates is Kernel's (kernel.play.js): the hedgehog comes to it and rolls the crates up (owner, 2026-12-24).
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'kernel-block/z4-3t', { THREE } = T3, kitOf = () => window.SP_KIT, DECK = 3.0, decks = [];
const PAIRS = {
  'hedgehog-kernel-block': { prop: 'kb-pallet', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // four crates stand strapped on their pallet beside the disk; it trots up, the strap comes off, and they hop down into the row it rolls up
      const { bx, grp } = kitOf(), c = M.G.children, P = c[0], crates = c.slice(1, 5); if (P.children.length < 6 || crates.some((q) => q.children.length !== 3)) throw new Error('hedgehog: its parts are not where they were drawn');
      const A = (M.pallet ??= (() => { const g = grp(M.G, 0.42, 0, -0.98); for (const z of [-0.2, 0, 0.2]) bx(g, '#c98a4a', 0.86, 0.05, 0.15, 0, 0.125, z); for (const x of [-0.36, 0, 0.36]) bx(g, '#8a5a30', 0.12, 0.1, 0.5, x, 0.05, 0); const s = grp(g); for (const x of [-0.2, 0.2]) bx(s, '#ffd23f', 0.045, 0.62, 0.36, x, 0.46, 0); bx(s, '#ffd23f', 0.7, 0.045, 0.36, 0, 0.61, 0); return { strap: s }; })());
      A.strap.visible = k < 0.42; A.strap.scale.setScalar(1 + 0.12 * st(0.34, 0.42, k)); P.visible = k > 0.02; P.scale.setScalar(1); if (k >= 1) return;
      const come = st(0.02, 0.4, k); P.position.z = 1.2 * (1 - come); P.position.y += 0.07 * Math.abs(Math.sin(k * 42)) * (1 - come); P.scale.setScalar(Math.max(0.01, st(0.02, 0.16, k))); if (k > 0) live?.puff?.(P);
      crates.forEach((q, i) => { const h = st(0.44 + i * 0.09, 0.66 + i * 0.09, k), a = [0.42 + (i % 2 ? 0.2 : -0.2), 0.3 + (i > 1 ? 0 : 0.3), -0.98], b = [i < 3 ? [-0.05, 0.36, 0.77][i] : 1.72, 0.15, 0]; q.visible = true; q.scale.setScalar(1); q.rotation.set(0, 0, 0); q.position.set(mix(a[0], b[0], h), mix(a[1], b[1], h) + 0.45 * Math.sin(Math.PI * h), mix(a[2], b[2], h)); });
    } },
};
P3C.layer('kernel-block', { vid: VID, title: 'Block layer', solo: 'l3', glow: 0.8, floor: 0, critters: window.SP_ROSTER['kernel-block'], pairs: PAIRS, still: {},
  mine: { 'crit-kernel-entry@kernel-block': { day: ['clerk0'], takes: ['l3'] }, 'crit-kernel-entry-alt@kernel-block': { day: 1, takes: ['l1'] } },
  size: { 'blk-parity-kernel-block': 0.88 },
  // the staging before the hopper: planks on posts, 3 m up, without shadows of their own, so that the hall's lamps fall as before
  dress: ({ K, PAL }) => { const M = (b, colour, emissive) => K.mat(PAL.band(b), colour, { emissive }), wood = M('ore', '#b08050', '#3a2614'), dark = M('ore', '#7a5434', '#2a1a0e'), post = M('rock', '#6a727c', '#1c2026'), lip = M('paint', '#d8b050', '#4a3a14'), G = new THREE.Group(), b = (...a) => { const m = K.box(...a); m.castShadow = false; m.receiveShadow = true; G.add(m); };
    for (let i = 0; i < 6; i++) b(-2.75, 4.6, DECK - 0.09, DECK, 4.7 + i * 0.27, 4.955 + i * 0.27, i % 3 === 1 ? dark : wood); b(-2.8, 4.6, DECK - 0.2, DECK - 0.02, 4.62, 4.7, lip); b(-2.83, -2.75, DECK - 0.2, DECK - 0.02, 4.62, 6.32, lip);
    for (const x of [-2.6, 1.0]) for (const z of [4.8, 6.1]) b(x - 0.08, x + 0.08, 0, DECK - 0.09, z - 0.08, z + 0.08, post); decks.push(G); return [G]; },
  spots: [ // two further back and one nearer on each side of the lane (x 128 to 172)
    { id: 'l1', px: [59, 147], w: 31, h: 26 }, { id: 'l2', px: [107, 146], w: 32, h: 26 }, { id: 'l3', px: [80, 166], w: 40, h: 29 },
    { id: 'r1', at: [-2.28, DECK, 5.27], room: [1.0, 1.3, 0.6], w: 31, h: 24 }, { id: 'r2', at: [0.92, DECK, 5.88], room: [1.2, 1.4, 0.6], w: 31, h: 26 }, { id: 'r3', at: [-0.75, DECK, 5.27], room: [1.2, 1.3, 0.6], w: 33, h: 23 } ] });
P3.def('kb-pallet', { layer: 'kernel-block', name: 'Pallet of crates', game: 'Request Pallet', mount: 'floor', how: 'Four crates strapped on a pallet, beside the disk they are for: neighbouring requests, packed as one load. A hedgehog comes and rolls them up.', build: P3C.asProp('hedgehog-kernel-block', { size: 1.0, pair: PAIRS['hedgehog-kernel-block'], turn: 0 }) });
// on the staging only: on the bay floor its disk's long arm would lie across the hall's sign
for (const s of P3.seats[VID]) { if (s.id === 'near') s.prefer = [...s.prefer, 'kb-pallet']; else if (s.id === 'staging') s.only = [...s.only, 'kb-pallet']; }
// the game's own two, smaller among the others: one clerk goes to and fro across the front of the bay; the courier hops between the floor and the front of the tank's plinth
for (const s of P3.seats[VID]) if (s.mount === 'roam') { s.scale = (s.scale ?? 1) * 0.72; const way = s.path;
  if (s.id === 'clerk0') s.path = (t) => { const p = way(t); return { ...p, at: [-7.3 + (p.at[0] + 6.4) * 0.66, 0, 7.85] }; };
  if (s.id === 'courier') s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0], p.at[1], p.at[2] - 0.9] }; }; }
// This scene keeps only its latest worlds, so the page's other shots can push the main one out, and it is built again. props3t-critters.js sizes the critters of the world that was built first: after that the ones in sight stood
// there unsized, up to three times too large (3 of 12 openings, 2026-12-25). The critters of the world being drawn go to the front of the list. To be taken out once P3.choose looks for its own scene's.
const choose = P3.choose, rootOf = (o) => { while (o.parent) o = o.parent; return o; };
P3.choose = (a) => { if (a.vid === VID) for (const all of Object.values(P3C.L['kernel-block'].live)) { const i = all.findIndex((l) => rootOf(l.outer) === a.scene); if (i > 0) all.unshift(...all.splice(i, 1)); } const show = choose(a); for (const d of decks) d.visible = !globalThis.SP_PHONE; return show; }; // the upright shot has the bay floor for its stage: the staging would cut across its right edge
}

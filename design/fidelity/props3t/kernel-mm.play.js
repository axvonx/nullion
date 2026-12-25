// Memory management on the layers page (see application.play.js): where critters stand in the ship's hold: on the tank top either side of the cursor's lane, and one on a raft in the open tank, which takes up the left of the picture;
// a staging of planks over the tank's far end for a prop. The sweeper's cart is Kernel's (kernel.play.js): it wakes up as the sweeper on some days, as the hahakigami on others (owner, 2026-12-24).
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'kernel-mm/z3t', { THREE } = T3, kitOf = () => window.SP_KIT;
const WATER = -0.4, under = [];
const BROOM = 'hahakigami-kernel-mm', sized = (o, k) => { o.visible = k > 0.02; o.scale.setScalar(Math.max(k, 1e-3)); };
/** The cart: two blue bins on wheels, one on each side of the broom that stands between them (made once, for both that it wakes up as). */
function cart(p) { const { grp, bx, rod, add } = kitOf(), g = grp(p); g.rotation.y = -0.75; // turned as the broom's own drawing is
  const IRON = '#4c6690', RIM = '#a9c6ea', bins = [-1, 1].map((s) => { const b = grp(g, 0, 0.5, s * 0.36); bx(b, '#7fa8d8', 0.4, 0.44, 0.27, 0, 0, 0); bx(b, RIM, 0.45, 0.06, 0.31, 0, 0.22, 0); bx(b, IRON, 0.405, 0.07, 0.275, 0, -0.06, 0); return b; });
  const low = grp(g); for (const x of [-0.17, 0.17]) bx(low, IRON, 0.05, 0.05, 1.0, x, 0.25, 0); for (const s of [-1, 1]) for (const x of [-0.15, 0.15]) { const w = add(low, new THREE.CylinderGeometry(0.11, 0.11, 0.07, 12), '#2a3350', x, 0.11, s * 0.42); w.rotation.x = Math.PI / 2; }
  const bar = grp(g); for (const s of [-1, 1]) rod(bar, IRON, [-0.2, 0.3, s * 0.45], [-0.34, 1.0, s * 0.45], 0.028); rod(bar, RIM, [-0.34, 1.0, -0.47], [-0.34, 1.0, 0.47], 0.035);
  return { g, bins, low, bar }; }
const knock = (k, end) => 0.06 * Math.sin(k * 60) * st(0, 0.04, k) * (1 - st(end - 0.08, end, k)); // something stirs in it
const PAIRS = {
  'night-sweeper-kernel-mm': { prop: 'km-reclaim', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a cart',
    pose(M, k) { // a shake; the bins swell into one blue dome round the broom, its bristles spread into the skirt, the lamp comes on top, and the eyes open
      const R = M.G.children[0], W = R.children[0], [b, skirt] = W.children, eyes = b.children.filter((q) => q.isGroup), flat = b.children.slice(-2);
      if (eyes.length !== 2 || skirt.children.length !== 22) throw new Error('sweeper: its parts are not where they were drawn');
      const C = (M.cart ??= (() => { const c = cart(M.G), B = window.SP_SKETCH[BROOM].make(); B.tick(0); PAIRS[BROOM].pose(B, 0, 0, {}); B.cart.g.visible = false; const fallen = []; B.G.traverse((o) => { if (o.userData.detached) fallen.push(o); }); fallen.forEach((o) => o.removeFromParent()); const g = new THREE.Group(); g.add(B.G); M.G.add(g); return { ...c, broom: g, zs: M.G.children.slice(1, 4), crumbs: R.children.slice(1) }; })());
      const on = k >= 1; for (const o of [C.g, C.broom]) o.visible = k < 0.62; W.visible = k > 0.2; for (const o of [...C.zs, ...C.crumbs]) if (!on) o.visible = false; else if (C.zs.includes(o)) o.visible = true;
      if (on) { W.scale.setScalar(1.2); skirt.scale.setScalar(1); flat.forEach((l) => { l.position.z = 0.615; }); return; }
      const grow = st(0.22, 0.56, k), pop = Math.sin(Math.PI * st(0.5, 0.72, k)) * 0.1; C.g.rotation.z = C.broom.rotation.z = knock(k, 0.26); const small = st(0.3, 0.46, k); C.bins.forEach((q, i) => { q.scale.setScalar(1 + 0.22 * st(0.12, 0.28, k) - 0.72 * small); q.position.z = (i ? 1 : -1) * mix(0.36, 0.15, small); }); C.low.scale.setScalar(mix(1, 0.5, small)); C.bar.scale.setScalar(mix(1, 0.45, small)); C.broom.scale.setScalar(mix(1, 0.8, small));
      W.scale.set(1.2 * mix(0.45, 1, grow) * (1 + pop), 1.2 * mix(0.55, 1, grow) * (1 - pop), 1.2 * mix(0.45, 1, grow) * (1 + pop)); skirt.scale.setScalar(mix(0.6, 1, st(0.4, 0.66, k)));
      const see = st(0.76, 0.9, k); flat.forEach((l) => { sized(l, k > 0.66 && see < 0.4 ? 1 : 0); }); eyes.forEach((e) => { e.visible = see > 0.05; e.scale.set(1, Math.max(0.12, see), 1); if (k > 0.66) return; e.visible = false; });
      if (k > 0.86) { const back = st(0.92, 1, k); eyes.forEach((e) => { e.scale.y = mix(1, 0.12, back); }); } // its own night begins asleep
    } },
  [BROOM]: { prop: 'km-reclaim', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a cart',
    pose(M, k) { // the broom shakes between its bins and one eye looks out of its bristles; the straw then grows over the whole cart: he wears it
      const R = M.G.children[0], body = R.children[0].children[0], C = (M.cart ??= cart(M.G)), P = (M.parts ??= (() => { const c = body.children, i = c.findIndex((q) => q.isGroup); if (i < 0 || c[i + 2]?.geometry?.type !== 'TorusGeometry') throw new Error('hahakigami: his face is not where it was drawn'); return { core: c[i - 3], face: c[i], cover: c[i + 1], lid: c[i + 2], leaves: R.children.filter((q) => q.userData.detached) }; })());
      if (k < 1 && k > 0.3) M.tick((1.3 + 0.62 * (st(0.34, 0.5, k) - st(0.8, 0.95, k))) / 9.5 * (1 - st(0.95, 1, k)));
      const g = st(0.24, 0.46, P.core.scale.y); C.g.scale.setScalar(mix(1, 0.8, g)); C.bar.scale.set(1, mix(1, 0.85, g), 1); C.g.position.y = 0.06 * g; // inside the straw while he is up
      if (k < 1) { P.lid.visible &&= k > 0.3; P.cover.visible = k > 0.3; for (const f of P.leaves) { f.visible &&= k > 0.95; f.scale.multiplyScalar(Math.max(1e-3, st(0.95, 1, k))); } } else P.cover.visible = true;
      M.G.rotation.z = k < 1 ? knock(k, 0.36) : 0;
    } },
};
P3C.layer('kernel-mm', { vid: VID, title: 'Memory management', solo: 'r1', glow: 0.85, floor: 0, critters: window.SP_ROSTER['kernel-mm'], pairs: PAIRS, still: {},
  mine: { 'crit-threadbot@kernel-mm': { day: ['crit1'], takes: ['l2'] } }, // it zips up and down the aisle by the tank, and nobody stands there that day
  size: { 'walrus-runtime': 0.88, 'raccoon-kernel': 0.82, 'dead-beef-kernel-mm': 0.95, 'book-gap-mm-kernel-mm': 0.84, 'two-armed-juggler-kernel-mm': 0.88, 'mm-squeeze-kernel-mm': 0.9 },
  // what they stand on over the water, without shadows of their own: the tank's lamp shines up past it as before
  dress: ({ K, PAL, THREE }) => { const wood = K.mat(PAL.band('timber'), '#8a5228', { emissive: '#4a2a12' }), dark = K.mat(PAL.band('timber'), '#5e3618', { emissive: '#331c0c' }), iron = K.mat(PAL.band('rib'), '#62666c'), G = new THREE.Group(), b = (...a) => { const m = K.box(...a); m.castShadow = false; m.receiveShadow = true; G.add(m); };
    for (const z of [4.32, 5.08]) b(-3.8, -0.72, 0.14, 0.18, z, z + 0.12, iron); for (let i = 0; i < 14; i++) b(-3.7 + i * 0.21, -3.505 + i * 0.21, 0.18, 0.24, 4.26, 5.28, i % 3 === 1 ? dark : wood); // the staging: two rails across the tank, planks on them
    for (const x of [-2.4, -1.65]) b(x, x + 0.14, WATER - 0.1, WATER + 0.06, 2.72, 3.24, iron); for (let i = 0; i < 4; i++) b(-2.54, -1.38, WATER + 0.06, WATER + 0.12, 2.7 + i * 0.14, 2.84 + i * 0.14, i % 3 === 1 ? dark : wood); // the raft: two floats, boards across
    // Under the approved picture (floor nearer than 2.2 m) the tank top has no light of its own: lanterns out of the picture whose light ends before it, for when the game slides its lens down. The upright shot has its own.
    const N = new THREE.Group(); for (const x of [2.0, 3.8]) { const l = new THREE.PointLight(0xffb060, 6, 1.3, 2); l.position.copy(T3.V(x, 0.75, 0.76)); N.add(l); } under.push(N);
    return [G, N]; },
  spots: [ // two further back and one nearer on each side of the lane (x 128 to 172); the first is the raft
    { id: 'l1', at: [-1.96, WATER + 0.12, 2.98], room: [1.1, 1.3, 0.55], w: 38, h: 29 }, { id: 'l2', px: [111, 126], w: 28, h: 27 }, { id: 'l3', px: [84, 165], w: 40, h: 31 },
    { id: 'r1', px: [194, 126], w: 38, h: 28 }, { id: 'r2', px: [244, 126], w: 36, h: 28 }, { id: 'r3', px: [220, 162], w: 44, h: 31 } ] });
P3.def('km-reclaim', { layer: 'kernel-mm', name: 'Sweeper cart', game: 'Reclaim cart', mount: 'floor', how: 'Two blue bins on wheels with a broom between them: memory nobody has used lately is swept up here. It can wake up: as the sweeper on some days, as the hahakigami on others.', build: P3C.asProp(BROOM, { size: 0.95, pair: PAIRS[BROOM], turn: 0 }) });
for (const s of P3.seats[VID]) { if (s.id === 'near') s.prefer = [...s.prefer, 'km-reclaim']; else if (s.mount === 'floor') s.only = [...s.only, 'km-reclaim']; }
const choose = P3.choose; P3.choose = (a) => { const show = choose(a); if (a.vid === VID) for (const g of under) g.visible = !globalThis.SP_PHONE; return show; };
// the thread-bot's round: the near aisle, shorter towards the back, so that it stays clear of the staging
{ const s = P3.seats[VID].find((q) => q.id === 'crit1'), way = s.path; s.scale = 0.66; s.path = (t) => { const p = way(t); return { ...p, at: [-0.35 + (p.at[0] + 0.3) * 0.5, 0, 3.38 + (p.at[2] - 3.0) * 0.4] }; }; }
}

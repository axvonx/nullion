// Kernel on the layers page (see application.play.js): where critters stand in the winding-engine hall, who walks, and its two props in three pairs: the sweeper's cart
// that wakes up as the sweeper on some days and as the hahakigami on others, and the pallet of crates the hedgehog comes to (owner, 2026-12-24).
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'kernel/z6-3t', { THREE } = T3, kitOf = () => window.SP_KIT;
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
  'hedgehog-kernel-block': { prop: 'kb-pallet', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // four crates stand strapped on their pallet beside the disk; it trots up, the strap comes off, and they hop down into the row it rolls up
      const { bx, grp } = kitOf(), c = M.G.children, P = c[0], crates = c.slice(1, 5); if (P.children.length < 6 || crates.some((q) => q.children.length !== 3)) throw new Error('hedgehog: its parts are not where they were drawn');
      const A = (M.pallet ??= (() => { const g = grp(M.G, 0.42, 0, -0.98); for (const z of [-0.2, 0, 0.2]) bx(g, '#c98a4a', 0.86, 0.05, 0.15, 0, 0.125, z); for (const x of [-0.36, 0, 0.36]) bx(g, '#8a5a30', 0.12, 0.1, 0.5, x, 0.05, 0); const s = grp(g); for (const x of [-0.2, 0.2]) bx(s, '#ffd23f', 0.045, 0.62, 0.36, x, 0.46, 0); bx(s, '#ffd23f', 0.7, 0.045, 0.36, 0, 0.61, 0); return { strap: s }; })());
      A.strap.visible = k < 0.42; A.strap.scale.setScalar(1 + 0.12 * st(0.34, 0.42, k)); P.visible = k > 0.02; P.scale.setScalar(1); if (k >= 1) return;
      const come = st(0.02, 0.4, k); P.position.z = 1.2 * (1 - come); P.position.y += 0.07 * Math.abs(Math.sin(k * 42)) * (1 - come); P.scale.setScalar(Math.max(0.01, st(0.02, 0.16, k))); if (k > 0) live?.puff?.(P);
      crates.forEach((q, i) => { const h = st(0.44 + i * 0.09, 0.66 + i * 0.09, k), a = [0.42 + (i % 2 ? 0.2 : -0.2), 0.3 + (i > 1 ? 0 : 0.3), -0.98], b = [i < 3 ? [-0.05, 0.36, 0.77][i] : 1.72, 0.15, 0]; q.visible = true; q.scale.setScalar(1); q.rotation.set(0, 0, 0); q.position.set(mix(a[0], b[0], h), mix(a[1], b[1], h) + 0.45 * Math.sin(Math.PI * h), mix(a[2], b[2], h)); });
    } },
};
P3C.layer('kernel', { vid: VID, title: 'Kernel', solo: 'r3', glow: 0.85, floor: 0, critters: window.SP_ROSTER['kernel'], pairs: PAIRS, still: {},
  mine: { 'crit-threadbot': { day: ['crit1'], takes: ['r3'] } }, // it zips about the middle floor, and nobody stands there that day
  // natural sizes: small animals and hand-held things smaller than the big ones
  size: { 'dormouse-kernel': 0.85, 'dormouse-kernel-sched': 0.8, 'heisenbug-runtime': 0.75, 'picky-toad-kernel-entry': 0.75, 'panic-hen-kernel': 0.85, 'tick-clock-kernel-arch': 0.75, 'bottomless-bin-kernel-vfs': 0.8, 'gremlin-drivers': 0.85, 'round-robin-kernel-sched': 0.9, 'mirror-ducks-kernel-block': 0.9, 'raccoon-kernel': 0.9, 'slip-mouth-kernel-entry': 0.86, 'dead-beef-kernel-mm': 0.88, 'sheep-kernel-sched': 0.92, 'dangling-shadow-userspace': 0.68, 'card-swapper-kernel-entry': 0.94, 'bolt-press-me-minix-kern': 0.8, 'hasty-disk-kernel-block': 0.88, 'two-name-page-kernel-vfs': 0.85 },
  // a hall lit by its furnace: brown-red shadows, firelight on top
  tone: { ramp: ['#120b0c', '#84584a', '#f6dcae'], keep: 0.76 },
  // who walks: the front of the floor is its own row, from the stands out past the picture's right edge and back; every standing place on the floor lies above its head
  walk: { like: { id: 'like', at: [-1, 0, 3.02], w: 29, h: 20 }, lanes: [{ id: 'front', z: 3.02, r: 0.03, x: [-4.05, 1.2], start: 0.25 }], who: {
    'patch-walker-kernel': { heading: 0.45, hide: ['6a4a4a'], d: (u) => 2.5 * u }, // five strides; the leg it lost stays where it fell
  } },
  // the stoker's three iron stands before the furnace: there is no open floor on the left but by the lane; and the iron bed the hall's floor props stand on, so that they look over the heads of those in front
  dress: ({ K, PAL }) => { const plate = K.mat(PAL.band('plate'), '#8a8e94'), iron = K.mat(PAL.band('iron'), '#595e64'), out = [], b = (...a) => out.push(K.box(...a));
    for (const [x0, x1, y, z0, z1] of [[-5.2, -4.48, 0.62, 2.95, 3.6], [-5.32, -4.72, 0.4, 2.2, 2.72], [-4.5, -3.6, 0.22, 3.95, 4.5]]) { b(x0, x1, y - 0.05, y, z0, z1, plate); b(x0, x1, y - 0.12, y - 0.05, z0 + 0.02, z0 + 0.06, iron); for (const x of [x0 + 0.02, x1 - 0.08]) for (const z of [z0 + 0.02, z1 - 0.08]) b(x, x + 0.06, 0, y - 0.05, z, z + 0.06, iron); b(x0 + 0.02, x1 - 0.02, y * 0.4, y * 0.4 + 0.04, z0 + 0.03, z0 + 0.06, iron); }
    b(0.72, 2.0, 0, 0.58, 5.95, 7.0, iron); b(0.68, 2.04, 0.58, 0.64, 5.9, 7.04, plate); for (const x of [0.78, 1.32, 1.86]) b(x, x + 0.08, 0.02, 0.58, 5.92, 5.95, plate); return out; },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l1', at: [-4.05, 0.22, 4.22], room: [0.84, 1.05, 0.48], w: 28, h: 28 }, { id: 'l2', at: [-4.82, 0.62, 3.2], room: [0.62, 0.95, 0.5], w: 32, h: 28 }, { id: 'l3', at: [-5.02, 0.4, 2.46], room: [0.58, 0.75, 0.5], w: 28, h: 26 },
    { id: 'r1', at: [-0.32, 0, 7.4], room: [1.65, 2.2, 1.5], w: 27, h: 28 }, { id: 'r2', at: [2.17, 0.013, 4.62], room: [0.9, 1.5, 0.85], w: 24, h: 28, clears: ['bearing'] }, { id: 'r3', at: [-0.13, 0, 4.72], room: [1.5, 1.6, 1.1], w: 42, h: 26 } ] });
const D = (id, name, how, k, o) => P3.def(id, { layer: 'kernel', name, game: name, how, mount: 'floor', build: P3C.asProp(k, o) });
D('km-reclaim', 'Sweeper cart', 'Two blue bins on wheels with a broom between them: memory nobody has used lately is swept up here. It can wake up: as the sweeper on some days, as the hahakigami on others.', BROOM, { size: 0.72, pair: PAIRS[BROOM], turn: 0 });
D('kb-pallet', 'Pallet of crates', 'Four crates strapped on a pallet, beside the disk they are for: neighbouring requests, packed as one load. A hedgehog comes and rolls them up.', 'hedgehog-kernel-block', { size: 0.52, pair: PAIRS['hedgehog-kernel-block'], turn: 0 });
// the hall's floor props stand behind the walkers' round, clear of it
for (const s of P3.seats[VID]) if (s.id === 'foot') Object.assign(s, { at: [1.36, 0.64, 6.47], max: [1.7, 1.75, 1.3] }); else if (s.id === 'bearing') Object.assign(s, { at: [3.05, 0, 5.7], max: [1.1, 1.7, 0.85] }); else if (s.id === 'near') Object.assign(s, { at: [-0.9, 0, 3.8], scale: 0.85, mix: false });
// the thread-bot's round lies nearer the eye by this much, so that it zips in front of who stands at the back, not through them
{ const s = P3.seats[VID].find((q) => q.id === 'crit1'), way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0], p.at[1], p.at[2] - 1.1] }; }; }
}

// Libraries on the layers page (see application.play.js): where critters stand in the long room, and the card catalogue that wakes up as the card bot (owner, 2026-12-24: "Wakes up").
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'libraries/y-3t', kitOf = () => window.SP_KIT, FEET = 0.115; // how far the cabinet's underside is off the floor when it stands on its feet
const PAIRS = {
  'card-bot-libraries': { prop: 'lib-catalogue', rest: 0, kind: 'wakes up', on: 'It wakes up', off: 'Back to a catalogue',
    pose(M, k) { // a cabinet of two card drawers, flat on the floor; the upper drawer rattles, sinks in, and a lit visor comes out in its place; then it stands up on two feet
      const { bx, ball } = kitOf(), R = M.G.children[0], [C, ...signs] = R.children, [B, f0, f1, l0, l1] = C.children, [bezel, v0, v1, dr] = B.children.slice(6);
      if (!M.parts && (signs.length !== 4 || C.children.length !== 5 || B.children.length !== 10 || dr.children.length !== 10)) throw new Error('card bot: its parts are not where they were drawn');
      const P = (M.parts ??= (() => { const g = new T3.THREE.Group(); B.add(g); bx(g, '#b9773f', 0.58, 0.24, 0.06, 0, 0.68, 0); ball(g, '#ffd45a', 0.07, 0, 0.67, 0.06); return { g, feet: [f0, f1, l0, l1].map((o) => o.scale.clone()), z: [bezel, v0, v1].map((o) => o.position.z) }; })());
      const knock = Math.sin(k * 75) * st(0, 0.03, k) * (1 - st(0.16, 0.22, k)), sink = st(0.24, 0.42, k), face = st(0.38, 0.56, k), up = st(0.58, 0.8, k), whole = st(0.9, 1, k);
      P.g.visible = sink < 0.98; P.g.position.z = 0.29 - 0.16 * sink + 0.015 * knock; [bezel, v0, v1].forEach((o, i) => { o.visible = face > 0.02; o.position.z = P.z[i] - 0.1 * (1 - face); });
      [f0, f1, l0, l1].forEach((o, i) => { o.visible = up > 0.03; if (i < 2) o.scale.copy(P.feet[i]).multiplyScalar(Math.max(up, 1e-3)); });
      if (k >= 1) return; // awake: the drawing itself
      for (const o of signs) o.visible = false; dr.position.z *= whole; B.rotation.z = mix(0.012 * knock, B.rotation.z, whole); B.position.y = mix(0, B.position.y, whole) - FEET * (1 - up);
    } },
};
P3C.layer('libraries', { vid: VID, title: 'Libraries', solo: 'r2', glow: 0.85, floor: 0, critters: window.SP_ROSTER['libraries'], pairs: PAIRS,
  mine: { 'crit-bookworm': { day: ['worm-1'], clears: ['catalogue'] } }, // it hops about where the catalogue stands
  // natural sizes: hand-held things and small animals smaller than the big ones
  size: { 'heisenbug-runtime': 0.75, 'pointer-dog-runtime': 0.95, 'shared-socket-linker': 0.9, 'turnstile-libraries': 0.9, 'dead-beef-kernel-mm': 0.88, 'mojibake-fish-libraries': 0.74 },
  // crimson, brown and gold, lit by the sun from the rose
  tone: { ramp: ['#160b0c', '#a0644a', '#ffe8b8'], keep: 0.7 },
  // a long reading table on the left, its lamp's place empty: the shot has books there and nothing to stand on
  dress: ({ K, PAL }) => { const m = (b, c) => K.mat(PAL.band(b), c), top = m('wood', '#8a5230'), dark = m('wood', '#4a2818'), felt = m('leather', '#7a2426'), out = [], b = (...a) => out.push(K.box(...a));
    b(-3.72, -2.85, 0.84, 0.9, 2.1, 3.65, top); b(-3.62, -2.95, 0.9, 0.904, 2.2, 3.55, felt); b(-3.64, -2.93, 0.7, 0.84, 2.18, 3.57, dark); // the top, its leather, its frame
    for (const x of [-3.62, -3.07]) for (const z of [2.2, 3.43]) { b(x, x + 0.12, 0, 0.7, z, z + 0.12, dark); } b(-3.34, -3.24, 0.14, 0.24, 2.3, 3.45, dark); for (const z of [2.22, 3.45]) b(-3.52, -3.05, 0.14, 0.24, z, z + 0.08, dark); return out; },
  // the ant carries its tower across the hall, in front of the ladder and behind whoever stands near
  walk: { like: { id: 'like', at: [0, 0, 5.2], w: 32, h: 36 }, lanes: [{ id: 'hall', z: 5.05, r: 0.15, x: [-2.7, 4.9], start: 0.2 }], who: { 'ant-libraries': { heading: 0, pace: 1.4, hide: ['3a2630'], d: (u) => 0.76 * st(0.6, 0.72, u) } } },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels it may fill
    { id: 'l1', at: [-3.28, 0.904, 2.6], room: [0.8, 0.85, 0.55], w: 34, h: 30 }, { id: 'l2', at: [-3.26, 0.904, 3.22], room: [0.85, 0.85, 0.6], w: 32, h: 26 }, // on the reading table
    { id: 'l3', at: [-3.14, 0, 4.55], room: [1.05, 1.5, 0.9], w: 30, h: 28 }, // on the boards beyond it
    { id: 'r1', at: [0.1, 0, 4.2], room: [1.3, 1.5, 0.9], w: 38, h: 31 }, { id: 'r2', at: [2.12, 0, 4.4], room: [1.4, 1.6, 0.8], w: 38, h: 32 }, { id: 'r3', at: [1.65, 0, 6.6], room: [1.2, 1.8, 1.2], w: 32, h: 27 } ] });
P3.def('lib-catalogue', { layer: 'libraries', name: 'Card catalogue', game: 'Card Catalogue', mount: 'floor', how: 'A wooden cabinet of card drawers: every book on a card, and where it stands. It can wake up: then it is the bot that looks things up for you.', build: P3C.asProp('card-bot-libraries', { size: 1.25, pair: PAIRS['card-bot-libraries'], turn: 0 }) });
P3.seats[VID].push({ id: 'catalogue', mount: 'floor', at: [-2.75, 0, 8.4], yaw: 24, scale: 1.3, label: 'on the boards before the books on the left', only: ['lib-catalogue'], prefer: ['lib-catalogue'] });
}

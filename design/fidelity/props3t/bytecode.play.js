// Bytecode on the layers page (see application.play.js): where critters stand on the mill's boards, and the strip of instructions that the tile hopper comes to (owner: "Comes to it").
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const VID = 'bytecode/y3t';
const PAIRS = {
  'tile-hopper-bytecode': { prop: 'bc-rt-interp', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // the strip stands there with its three tiles; the chick hops up along the floor, leaps onto the first one, and goes the same way
      const Q = (M.parts ??= (() => { const f = (g, n) => g.children.flatMap((c) => [...(c.children.length === n ? [c] : []), ...f(c, n)]), R = f({ children: [M.G] }, 4).find((g) => g.children.slice(0, 3).every((c) => c.isGroup && Math.abs(Math.abs(c.position.x) - 0.92) < 0.01 || c.position.x === 0)); if (!R) throw new Error('tile hopper: its parts are not where they were drawn'); return { tiles: R.children.slice(0, 3), C: R.children[3] }; })());
      const { C } = Q; C.scale.setScalar(1); C.visible = k > 0.02; if (k >= 1 || k <= 0.02) return;
      const run = st(0, 0.6, k), leap = st(0.62, 0.95, k), q = Math.max(0.01, st(0.02, 0.16, k)); C.scale.setScalar(q); live?.puff?.(C);
      C.position.set(leap > 0 ? mix(-1.85, -0.92, leap) : mix(-3.0, -1.85, run), leap > 0 ? mix(0, 0.66, leap) + 0.55 * Math.sin(Math.PI * leap) : 0.16 * Math.abs(Math.sin(run * Math.PI * 3)), 0);
    } },
};
P3C.layer('bytecode', { vid: VID, title: 'Bytecode', solo: 'r1', glow: 0.8, gain: 1.05, floor: 0, critters: window.SP_ROSTER['bytecode'], pairs: PAIRS, still: {}, mine: { 'crit-bytecode': { day: ['node0'], takes: ['l1'] }, 'crit-opcodebyte': { day: 1, takes: ['r1'] } }, // the game's own hop about on floors of their own, and nobody stands there that day
  size: { 'nan-moth-microcode': 0.9, 'trusting-trust-bytecode': 0.85, 'hat-toad-bytecode': 0.9, 'cafe-babe-bytecode': 1.14 }, // the cup: the steam over it counts as its height
  tone: { ramp: ['#1c1018', '#8c6048', '#fce4b0'], keep: 0.82, keepOf: { 'cafe-babe-bytecode': 1 } }, // its steam spells CA FE BA BE: at the room's own share the letters went grey
  spots: [ // by eye: three on each side of the cursor's lane (x 128 to 172), on the boards and the runner
    { id: 'l1', px: [94, 134], w: 42, h: 29 }, { id: 'l2', px: [32, 146], w: 44, h: 31 }, { id: 'l3', px: [84, 166], w: 46, h: 33 },
    { id: 'r1', px: [196, 132], w: 40, h: 28 }, { id: 'r2', px: [262, 142], w: 44, h: 30 }, { id: 'r3', px: [212, 166], w: 46, h: 33 } ] });
P3.def('bc-rt-interp', { layer: 'bytecode', name: 'Instruction strip', game: 'Instruction strip', mount: 'floor', how: 'Three tiles in a row, an arrow on each. A machine that runs bytecode reads one, does what it says, and goes on to the next. The tile hopper comes and does it for you.', build: P3C.asProp('tile-hopper-bytecode', { size: 1.15, pair: PAIRS['tile-hopper-bytecode'], turn: -0.2 }) });
for (const s of P3.seats[VID]) if (s.id === 'near') s.prefer = [...s.prefer, 'bc-rt-interp']; else if (s.id === 'wheel' || s.id === 'pier') s.only = [...s.only, 'bc-rt-interp'];
// the nodelet and the byte are as big as a critter from the settled ones, not half as big again; the nodelet hops a little further back than it did, behind whoever stands in front
for (const s of P3.seats[VID]) if (/^node/.test(s.id)) { const way = s.path; s.scale = 0.68; s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0] - 0.15, p.at[1], p.at[2] + 0.55] }; }; } else if (s.id === 'byte') s.scale = 0.75;
}

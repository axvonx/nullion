// JIT on the layers page (see application.play.js): where critters stand on the foundry's sand. Nobody crosses it: the skating bot goes to and fro in its own place, round its pebble.
{
const VID = 'jit/y3t', PAIRS = {}; // none settled
P3C.layer('jit', { vid: VID, title: 'JIT compiler', solo: 'r1', glow: 0.8, floor: 0, critters: window.SP_ROSTER['jit'], pairs: PAIRS, still: {}, mine: { 'crit-jit': { day: ['crit0'], takes: ['l1'] } }, // one ember skids about before the flasks, and nobody stands there that day
  size: { 'skate-bot-jit': 1.35 },
  tone: { ramp: ['#180c30', '#74508c', '#fcd8b0'], keep: 0.84 },
  spots: [ // by eye: three on each side of the cursor's lane (x 128 to 172), on the sand before the flasks and the bins
    { id: 'l1', px: [96, 131], w: 42, h: 29 }, { id: 'l2', px: [30, 154], w: 44, h: 32 }, { id: 'l3', px: [90, 166], w: 46, h: 33 },
    { id: 'r1', px: [216, 147], w: 42, h: 29 }, { id: 'r2', px: [266, 161], w: 46, h: 32 }, { id: 'r3', px: [203, 167], w: 44, h: 33 } ] });
// the ember's round lies a little further back and right than the game had it, so that it passes behind whoever stands in front
for (const s of P3.seats[VID]) if (s.id === 'crit0') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0] + 0.15, p.at[1], p.at[2] + 0.5] }; }; }
}

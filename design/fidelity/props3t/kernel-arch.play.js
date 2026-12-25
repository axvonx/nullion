// Interrupts on the layers page (see application.play.js): where critters stand on the floor before the signal gantry. The props stand behind them, two under the red lens and two under the green one; the middle stays open.
{
const VID = 'kernel-arch/z5-3t';
const PAIRS = {}; // none settled
P3C.layer('kernel-arch', { vid: VID, title: 'Interrupts', solo: 'r3', glow: 0.8, gain: 1.05, floor: 0, critters: window.SP_ROSTER['kernel-arch'], pairs: PAIRS, still: {}, mine: { 'crit-spurious': { day: ['crit0'], takes: ['l3'] } },
  size: {},
  spots: [ // two further back and one nearer, on each side of the cursor's lane (x 128 to 172)
    { id: 'l1', px: [34, 147], w: 40, h: 28 }, { id: 'l2', px: [102, 147], w: 40, h: 28 }, { id: 'l3', px: [68, 165], w: 46, h: 32 },
    { id: 'r1', px: [198, 147], w: 40, h: 28 }, { id: 'r2', px: [270, 147], w: 40, h: 28 }, { id: 'r3', px: [234, 165], w: 46, h: 32 } ] });
// the game's own bug: one runs its route smaller and nearer, on the floor of the nearest place at the left, where nobody stands that day
for (const s of P3.seats[VID]) if (s.id === 'crit0') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [-4.72 + (p.at[0] + 5.6) * 0.42, p.at[1], -0.72 + (p.at[2] - 2.25) * 0.13] }; }; s.scale = (s.scale ?? 1) * 0.62; }
}

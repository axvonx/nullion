// System call entry on the layers page (see application.play.js): where critters stand on the bank of the shaft, before the cage. The props stand behind them, by the cabin, by the headframe's leg and right of the cage;
// the space before the cage stays low, so that its door, the drop and the way back up can be seen.
{
const VID = 'kernel-entry/z3t';
const PAIRS = {}; // none settled
P3C.layer('kernel-entry', { vid: VID, title: 'System call entry', solo: 'l3', glow: 0.9, gain: 1.15, floor: 0.002, critters: window.SP_ROSTER['kernel-entry'], pairs: PAIRS, still: {}, mine: { 'crit-kernel-entry': { day: ['clerk1'], takes: ['r3'] }, 'crit-kernel-entry-alt': { day: 1, takes: ['l2'] } },
  size: { 'bottomless-bin-kernel-vfs': 1.2, 'mount-pot-kernel-vfs': 1.15, 'gauge-crab-kernel-vfs': 1.12, 'sch-tongs-kernel-sched': 1.12, 'cerberus-kernel-entry': 1.15, 'two-name-page-kernel-vfs': 0.95, 'tear-calendar-libraries': 0.92 },
  spots: [ // two further back and one nearer, on each side of the cursor's lane (x 128 to 172)
    { id: 'l1', px: [30, 157], w: 38, h: 27 }, { id: 'l2', px: [100, 157], w: 38, h: 27 }, { id: 'l3', px: [65, 168], w: 42, h: 30 },
    { id: 'r1', px: [193, 155], w: 36, h: 26 }, { id: 'r2', px: [274, 160], w: 38, h: 28, clears: ['right'] }, { id: 'r3', px: [234, 168], w: 40, h: 29 } ] });
// the game's own two, a little smaller among the others: one clerk walks to and fro before the cage, a shorter way than its own, clear of the prop on its right; the courier hops about left of the barrier, clear of the cursor's lane
for (const s of P3.seats[VID]) if (s.mount === 'roam') { s.scale = (s.scale ?? 1) * 0.72; const way = s.path, X = s.id === 'clerk1' ? (x) => 0.14 + (x - 0.475) * 0.55 : s.id === 'courier' ? (x) => x - 0.35 : null; if (X) s.path = (t) => { const p = way(t); return { ...p, at: [X(p.at[0]), p.at[1], p.at[2]] }; }; }
}

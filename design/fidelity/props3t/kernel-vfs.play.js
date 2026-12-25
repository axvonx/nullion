// Virtual file system on the layers page (see application.play.js): where critters stand on the plates either side of the track. The props stand behind them: one left of the points, one right, a slim one before the clerk's desk;
// the track, its fan and the three drifts stay open.
{
const VID = 'kernel-vfs/z4-3t';
const PAIRS = {}; // none settled
P3C.layer('kernel-vfs', { vid: VID, title: 'Virtual file system', solo: 'l3', glow: 0.9, gain: 1.15, floor: 0.008, critters: window.SP_ROSTER['kernel-vfs'], pairs: PAIRS, still: {}, mine: { 'crit-kernel-entry@kernel-vfs': { day: ['clerk1'], takes: ['r1'] }, 'crit-kernel-entry-alt@kernel-vfs': { day: 1, takes: ['r2'] } },
  size: { 'bottomless-bin-kernel-vfs': 0.95, 'sch-tongs-kernel-sched': 1.05, 'mount-pot-kernel-vfs': 1.05, 'two-name-page-kernel-vfs': 0.95, 'tear-calendar-libraries': 0.95 },
  spots: [ // two further back and one nearer, on each side of the cursor's lane (x 128 to 172)
    { id: 'l1', px: [36, 145], w: 38, h: 27 }, { id: 'l2', px: [102, 145], w: 38, h: 27 }, { id: 'l3', px: [66, 164], w: 44, h: 31, floor: 0.022 },
    { id: 'r1', px: [200, 145], w: 38, h: 27 }, { id: 'r2', px: [272, 146], w: 38, h: 27 }, { id: 'r3', px: [238, 165], w: 44, h: 31 } ] });
// the game's own two, a little smaller among the others: one clerk goes to and fro right of the lever, a shorter way than its own, clear of the nearer spot; the courier, which the props would hide on the clerk's desk, hops to and fro on the plates before it
for (const s of P3.seats[VID]) if (s.mount === 'roam') { s.scale = (s.scale ?? 1) * 0.76; if (s.id === 'clerk1') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [1.68 + (p.at[0] - 1.8) * 0.3, p.at[1], p.at[2] + 0.1] }; }; } if (s.id === 'courier') { const way = s.path; s.path = (t) => { const p = way(t), u = (5.2 - p.at[0]) / 0.75; return { ...p, at: [3.62 - 0.5 * u, Math.max(0, p.at[1] - 0.85 * u), 0.98] }; }; } }
}

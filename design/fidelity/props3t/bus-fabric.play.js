// PCI Express on the layers page (see application.play.js): where critters stand on the grating walkway. The props stand behind them along the gutter; the middle stays open.
{
const VID = 'bus-fabric/d3t';
const PAIRS = {}; // none settled
P3C.layer('bus-fabric', { vid: VID, title: 'PCI Express', solo: 'r3', glow: 0.8, floor: 0, critters: window.SP_ROSTER['bus-fabric'], pairs: PAIRS, still: {}, mine: { 'crit-bus-fabric': { day: ['flit0'], takes: ['l3'] } },
  size: {},
  spots: [ // two further back and one nearer, on each side of the cursor's lane (x 128 to 172)
    { id: 'l1', px: [32, 157], w: 40, h: 26 }, { id: 'l2', px: [102, 157], w: 40, h: 26 }, { id: 'l3', px: [66, 168], w: 46, h: 31 },
    { id: 'r1', px: [198, 157], w: 40, h: 26 }, { id: 'r2', px: [270, 157], w: 40, h: 26 }, { id: 'r3', px: [234, 168], w: 46, h: 31 } ] });
// the game's own: one flit runs to and fro at the left, a shorter way than its own, clear of the place on its right
for (const s of P3.seats[VID]) if (s.id === 'flit0') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [-1.95 + (p.at[0] + 1.725) * 0.55, p.at[1], p.at[2]] }; }; s.scale = (s.scale ?? 1) * 0.84; }
}

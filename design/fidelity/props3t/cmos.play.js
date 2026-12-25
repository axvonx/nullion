// Transistors on the layers page (see application.play.js): where critters stand on the quarry floor. Small props lie on the two copper ledges of the cut face, large ones stand on the floor before it, critters before those.
{
const VID = 'cmos/z3t';
const PAIRS = {}; // none settled
P3C.layer('cmos', { vid: VID, title: 'Transistors', solo: 'r1', glow: 0.8, floor: 0, critters: window.SP_ROSTER['cmos'], pairs: PAIRS, still: {}, mine: { 'crit-cmos': { day: ['e-float-right'] }, 'crit-cmos-pair': { day: ['h-left'] } }, // today's own: one electron before the screen, one of the pair before the left gate
  size: { 'relay-moth-drivers': 0.88 },
  spots: [ // one level with the props on each side, two nearer; the cursor's lane is x 128 to 172
    { id: 'l1', px: [32, 142], w: 34, h: 27 }, { id: 'l2', px: [54, 166], w: 38, h: 27 }, { id: 'l3', px: [105, 165], w: 36, h: 27 },
    { id: 'r1', px: [204, 143], w: 34, h: 27 }, { id: 'r2', px: [216, 167], w: 38, h: 27 }, { id: 'r3', px: [272, 166], w: 38, h: 27 } ] });
// the teal one drifts a little lower than by itself, before the copper, clear of what lies on the ledge
for (const s of P3.seats[VID]) if (s.id === 'h-left') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0], p.at[1] - 0.95, p.at[2]] }; }; }
  else if (s.id === 'e-float-right') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0] - 1.6, p.at[1], p.at[2]] }; }; } // the orange one before the wells, not before the lit screen, whose post would look like its leg
}

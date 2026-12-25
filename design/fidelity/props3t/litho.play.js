// Silicon lattice on the layers page (see application.play.js): where critters stand on the die floor: one uneven row near the eye, before the props and the struck stage.
{
const VID = 'litho/z5-3t';
const PAIRS = {}; // none settled
P3C.layer('litho', { vid: VID, title: 'Silicon lattice', solo: 'l2', glow: 0.8, floor: 0, critters: window.SP_ROSTER['litho'], pairs: PAIRS, still: {}, mine: { 'crit-litho': { day: ['k-fly-left'] } }, // today's own: one flies in the dark over the floor
  tone: { ramp: ['#080412', '#8e4ee8', '#f4ecff'], keep: 0.72, keepOf: { 'wafer-cutter-litho': 1, 'hot-ring-litho': 1 } }, size: {}, // the wafer's lilac turned grey and the ring's heat pink at the room's own share
  spots: [ // the cursor's lane is x 128 to 172
    { id: 'l1', px: [28, 161], w: 36, h: 26 }, { id: 'l2', px: [68, 167], w: 38, h: 27 }, { id: 'l3', px: [108, 162], w: 36, h: 26 },
    { id: 'r1', px: [194, 167], w: 36, h: 26 }, { id: 'r2', px: [236, 163], w: 36, h: 26 }, { id: 'r3', px: [275, 167], w: 38, h: 27 } ] });
}

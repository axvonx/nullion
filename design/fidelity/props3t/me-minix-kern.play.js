// MINIX kernel on the layers page (see application.play.js): where critters stand in the round hall. Four stand on the ledge right before the eye, at their natural size; two more down on the near flags. Two of the three mites dash about
// the near flags on their day, at the left and in the middle, and then nobody else stands at the left there.
{
const VID = 'me-minix-kern/z6-3t', PAIRS = {}; // none settled
P3C.layer('me-minix-kern', { vid: VID, title: 'MINIX 3 microkernel', solo: 'r1', glow: 0.75, floor: 0, critters: window.SP_ROSTER['me-minix-kern'], pairs: PAIRS, still: {}, mine: { 'crit-me-minix-kern': { day: ['mite-0', 'mite-2'], takes: ['l3'] } },
  tone: { ramp: ['#140600', '#b4560e', '#ffd890'], keep: 0.5 }, // all amber: a drawing keeps half of its own hue
  size: {},
  spots: [ // l1, l2, r1, r2 on the ledge (y 9); l3 and r3 on the hall's near flags
    { id: 'l1', at: [-2.0, 9, 13.78], room: [0.7, 0.75, 0.4], w: 32, h: 27 }, { id: 'l2', at: [-0.98, 9, 13.72], room: [0.7, 0.75, 0.4], w: 32, h: 27 }, { id: 'l3', px: [80, 138], w: 26, h: 24 },
    { id: 'r1', at: [0.98, 9, 13.72], room: [0.7, 0.75, 0.4], w: 32, h: 27 }, { id: 'r2', at: [2.0, 9, 13.78], room: [0.7, 0.75, 0.4], w: 32, h: 27 }, { id: 'r3', px: [220, 138], w: 26, h: 24 } ] });
for (const s of P3.seats[VID]) if (s.id === 'mite-0') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [-5.4 + (p.at[0] + 5.4) * 0.6, p.at[1], p.at[2] + 0.45] }; }; } // a little shorter and further back, clear of the prop at the far left and of who stands on the ledge
}

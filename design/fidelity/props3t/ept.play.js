// Extended page tables on the layers page (see application.play.js): where critters stand on the museum's floor. All of it is the strip before the big case's steps and the dark floor beside them; the props stand
// between the critters, two against the steps and two further back at the sides. One of the two striders comes (a day may have six critters, and the pair would need two places): it keeps its square steps, on a shorter way.
{
const VID = 'ept/z5-3t', PAIRS = {}; // none settled
P3C.layer('ept', { vid: VID, title: 'Extended page tables', solo: 'l3', glow: 0.85, floor: 0.002, critters: window.SP_ROSTER['ept'], pairs: PAIRS, still: {}, mine: { 'crit-ept': { day: ['crit0'], takes: ['r2'] } },
  tone: { ramp: ['#021c1c', '#2a9a8e', '#d8fff6'], keep: 0.5 }, // the hall is four teals: a drawing keeps only half of its own hue
  size: { 'centipede-ept': 0.95, 'tile-hopper-ept': 0.85, 'big-slippers-ept': 0.95 },
  spots: [ // on each side of the cursor's lane (x 128 to 172) one beside the prop at the steps on either hand, and one nearer
    { id: 'l1', px: [21, 156], w: 35, h: 27 }, { id: 'l2', px: [111, 164], w: 36, h: 29 }, { id: 'l3', px: [55, 168], w: 42, h: 32 },
    { id: 'r1', px: [280, 158], w: 33, h: 27 }, { id: 'r2', px: [189, 164], w: 36, h: 29 }, { id: 'r3', px: [245, 168], w: 42, h: 32 } ] });
for (const s of P3.seats[VID]) if (s.mount === 'roam') { s.scale = 0.95; const way = s.path; s.path = (t) => { const p = way(t), e = Math.sign(p.at[0]), x = Math.abs(p.at[0]); return { ...p, at: [e * (1.95 + (x - 2) * 0.24), p.at[1], p.at[2] - 0.22] }; }; }
}

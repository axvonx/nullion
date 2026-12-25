// landauer/z6-3t: the hole whole, high over a needle of rock with today's visitors on it, small. Built by landauer/z5-3t, which says how and why.
{
const { lib: { version }, shared: { HOLE, FIGURES } } = SCENES['landauer/z5-3t'];
version('landauer/z6-3t', { name: 'whole: a needle of rock under it', shot: { e: 10, R: 40, cy: 75, bx: 226, by: 14, land: [2.3, 0.5] },
  room: { rock: { x0: 66, x1: 124, y: 155, deep: 14, tip: [1, 1], needle: true, d: 1.2 }, seats: [79, 94, 109], w: 15, h: 12, prop: 13, demon: { sx: 40, sy: 26, ax: 8, ay: 12, px: 9, land: [84, 86] } },
  card: 'All of the hole, from tip to tip of its disk, and black water round it. Under it one needle of rock comes up out of the dark, with whoever is here today on its head, a fourteenth of the picture high.',
  takes: [{ ...HOLE, apply: 'The disk spans the whole width; everything else is under a tenth of its height.' }, { ...FIGURES, apply: 'One needle of rock left of the middle, three places on it, 12 pixels high at most.' }],
  landed: { M1: 'partly: the hole is whole and about as large as before; it is the rest that shrank.', M2: 'yes: up to three figures on the head of the needle.' }, pickWhy: 'One shot.' });
}

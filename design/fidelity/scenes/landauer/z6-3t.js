// landauer/z6-3t: the hole whole, high over a needle of rock with today's visitors on it, small. Built by landauer/z5-3t, which says how and why.
{
const { lib: { version }, shared: { HOLE, FIGURES } } = SCENES['landauer/z5-3t'];
// The owner picked this one (2026-12-25) and asked for "a slider to move it close and away": archive/landauer-near.html. `near` is that slider's number and `low` the two of the height sliders that followed ("ok, solid, closing out"); what goes with the hole follows it, from here (40) to as near as z5 (78).
const on = (R, far, close) => far + ((close - far) * (R - 40)) / 38;
version('landauer/z6-3t', { name: 'whole: a needle of rock under it', shot: { e: 10, R: 40, cy: 75 }, near: 50, low: { wide: 18, phone: 42 },
  room: { rock: { x0: 55, x1: 129, y: 155, deep: 14, tip: [1, 1], needle: true, d: 2.1 }, seats: [79, 94, 109], w: 15, h: 12, prop: 13, demon: (R) => ({ sx: on(R, 117, 104), sy: on(R, 50, 44), ax: on(R, 4, 8), ay: on(R, 12, 20), px: 8, land: [on(R, 100, 92), on(R, 91, 106)] }), bit: (R) => [on(R, 226, 206), on(R, 14, 28), on(R, 2.3, 1.9), on(R, 0.5, 1.1)], up: (R) => on(R, 0, 24) },
  card: 'All of the hole, from tip to tip of its disk, and black water round it. Under it one needle of rock comes up out of the dark, with whoever is here today on its head, a fourteenth of the picture high.',
  takes: [{ ...HOLE, apply: 'The disk spans the whole width; everything else is under a tenth of its height.' }, { ...FIGURES, apply: 'One needle of rock left of the middle, three places on it, 12 pixels high at most.' }],
  landed: { M1: 'partly: the hole is whole and about as large as before; it is the rest that shrank.', M2: 'yes: up to three figures on the head of the needle.' }, pickWhy: 'One shot.' });
}

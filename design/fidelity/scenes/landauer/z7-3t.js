// landauer/z7-3t: nothing but the hole, rising from below like a dark sun, and one small living thing before it. Built by landauer/z5-3t, which says how and why.
{
const { lib: { version }, shared: { HOLE, FIGURES } } = SCENES['landauer/z5-3t'];
version('landauer/z7-3t', { name: 'alone: it rises from below', shot: { e: 10, R: 96, cy: 138, bit: 0 },
  room: { rock: { x0: 88, x1: 120, y: 112, deep: 7, tip: [1, 1], d: 1 }, seats: [104], w: 20, h: 16, demon: { sx: 74, sy: 84, ax: 4, ay: 22, px: 10, land: [72, 162] } },
  card: 'The hole rises from below like a dark sun, larger than the picture. No bit, no instruments: one small living thing on a chip of stone before the black, and nobody else.',
  takes: [{ ...HOLE, apply: 'Shadow radius 96 pixels, its middle near the bottom edge: the picture is one black dome in one ring of light.' }, { ...FIGURES, apply: 'One figure, 16 pixels high at most.' }],
  landed: { M1: 'yes: one black dome in one ring of light, cut by the frame.', M2: 'yes: one figure on a chip of stone; on a day of the demon the stone is empty.' }, pickWhy: 'One shot.' });
}

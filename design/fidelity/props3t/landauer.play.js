// Landauer limit on the layers page (see application.play.js): the dressed stones that critters stand on in the two lower corners, and the demons' shorter sweep.
// The scene is a black hole in black water, with one stone under it that bears its name; the owner had every loose rock taken away. So what is added is that same dressed stone, twice, low in the corners where the picture is
// black: a step in front and one behind it. The disk, its halo, the chain and the falling bit stay clear; the props hang above (landauer.js).
{
const VID = 'landauer/z4-3t', PAIRS = {}; // none settled
const F = 560; // the lens: a point x, y, z is on the picture at 150 + F x / z, 94 - F y / z
const STEPS = [[-8, 80, 163, 15.5, 16.9], [15, 67, 134, 18.3, 19.8], [220, 308, 163, 15.5, 16.9], [233, 285, 134, 18.3, 19.8]]; // on the picture: from x, to x, top y; in depth: from, to
const dress = (STEPS, cx = 150, cy = 94) => ({ K, PAL }) => {
  const band = PAL.band('rock'), tex = K.canvasTex(64, (x, y) => { const v = y / 64 + (K.tnoise(x / 10, y / 22, 6) - 0.5) * 0.06, b = Math.floor(v * 9), f = v * 9 - b; return 0.58 + 0.42 * K.hash2(b + 119, 7) - (f < 0.1 ? 0.28 : 0) + (K.hash2(x, y + 7) - 0.5) * 0.06; });
  const face = K.mat(band, '#c8c0b8', { map: tex, emissive: '#1c0c10' }), top = K.mat(band, '#c8c0b8', { emissive: '#7a2214' }), out = [];
  for (const [a, b, y, z0, z1] of STEPS) {
    const p = z0 / F, x0 = (a - cx) * p, x1 = (b - cx) * p, h = (cy - y) * p, low = h - 1.4;
    out.push(K.box(x0, x1, low, h - 2 * p, z0, z1, [face, face, top, face, face, face]), K.box(x0 + 2 * p, x1 - 2 * p, h - 2 * p, h, z0 + 0.02, z1, top)); // with the name stone's own cap, two pixels high and two in
    if (b - a > 150) for (let k = 0, x = a + 24 + (z0 * 7) % 20; x < b; k++, x += 46) out.push(K.box((x - cx) * p, (x + 1 - cx) * p, low, h - 2 * p, z0 - 0.01, z0 + 0.02, K.mat(band, '#000000', {}))); // a long one is laid of several
  }
  return out;
};
P3C.dressedStone = dress; // the phone's shot has two more of them (landauer.phone.js)
P3C.layer('landauer', { vid: VID, title: 'Landauer limit', solo: 'r2', glow: 0.8, gain: 1.15, floor: 0, critters: window.SP_ROSTER['landauer'], pairs: PAIRS, still: {}, mine: { 'crit-demon': { day: 1 } }, dress: dress(STEPS),
  size: {}, // natural sizes: small animals and hand-held things smaller than the big ones
  tone: { ramp: ['#16101c', '#a8644a', '#fff0c8'], keep: 0.7 }, // everything here is lit by the disk: a drawing keeps most of its own hue and takes some of that warmth
  spots: [ // in each corner two in front and one between them, higher and further back
    { id: 'l1', at: [-3.56, -1.3071, 19.05], room: [1.4, 1.2, 1.2], w: 34, h: 27 }, { id: 'l2', at: [-2.546, -1.9098, 16.20], room: [1.05, 1.1, 1.2], w: 34, h: 28 }, { id: 'l3', at: [-3.761, -1.9098, 16.20], room: [1.05, 1.1, 1.2], w: 36, h: 28 },
    { id: 'r1', at: [3.56, -1.3071, 19.05], room: [1.4, 1.2, 1.2], w: 34, h: 27 }, { id: 'r2', at: [2.546, -1.9098, 16.20], room: [1.05, 1.1, 1.2], w: 34, h: 28 }, { id: 'r3', at: [3.761, -1.9098, 16.20], room: [1.05, 1.1, 1.2], w: 36, h: 28 } ] });
// the demons sweep less far up and down, between the hanging instruments and the stones; the way they fall into the disk stays theirs
for (const s of P3.seats[VID]) if (s.mount === 'roam') { const way = s.path; s.path = (t) => { const p = way(t), k = p.at[2] / F, y = 94 - p.at[1] / k; return { ...p, at: [p.at[0], (94 - (82 + (y - 82) * 0.4)) * k, p.at[2]] }; }; }
}

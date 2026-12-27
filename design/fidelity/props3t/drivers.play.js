// drivers on the layers page (see application.play.js): where critters stand, who walks, and the props that wake up or are come to.
{
const VID = 'drivers/z5-3t';
const PAIRS = {}, V = 0.37; // no pair settled
P3C.layer('drivers', { vid: VID, title: 'Drivers', solo: 'r1', glow: 0.8, floor: 0, critters: window.SP_ROSTER['drivers'], pairs: PAIRS, still: {}, mine: { 'crit-beetle@drivers': { day: ['crit1'] } }, // it runs its long trace right through the bay
  // natural sizes: small animals and hand-held things smaller than the big ones
  size: { 'relay-moth-drivers': 0.88, 'stuck-bell-drivers': 0.82, 'frog-drivers': 0.88, 'fever-haze-uarch': 0.88, 'gremlin-drivers': 0.92, 'posted-swift-bus-fabric': 0.88 },
  visits: { k: 'audio-driver-drivers', days: 16 }, // the Audio Driver comes about one day in sixteen (play.js), beside the day's draw
  own: { // its stage stands on the slab before the great gears, which turn behind it; nobody crosses there that day, and nobody stands on the deck behind it or by the rock wall, where the speakers would hide them
    'audio-driver-drivers': { id: 'stage', at: [0.68, 0, 5.15], room: [2.9, 3, 1.6], w: 220, h: 160, clears: ['aisle', 'base', 'rock'], takes: ['r1', 'r2', 'r3'] },
    gecko: { id: 'board', at: [1.06, 0.56, 6.8], room: [1.02, 1.2, 0.5], w: 30, h: 24, clears: ['aisle', 'base'] }, // the gecko runs over its own board, which stands on the deck; its drawing goes a little below its feet, so the place is that much higher
    // who crosses the slab has it to itself: no prop stands there that day, and nobody else ever does (the places are the deck, the crate, the stone's step, the left and the rock wall)
    'centipede-bus-fabric': { id: 'way1', clears: ['aisle'] }, 'posted-swift-bus-fabric': { id: 'way2', clears: ['aisle'] }, 'crit-beetle@drivers': { id: 'way3', clears: ['aisle'] } },
  // lamplight on brown stone and brass
  tone: { ramp: ['#14100c', '#7c6a50', '#f6e2b0'], keep: 0.72, keepOf: { 'eels-bus-fabric': 0.45, 'audio-driver-drivers': 1 } },
  // a deck of boards over the machine's base, before the gears, for two to stand on; a low pallet by the rock wall, so that who stands there is above them too; an iron-bound crate before the motor's bed, for one to stand on; a chain hoist under the ceiling beam, for the props that hang
  dress: ({ K, PAL }) => { const wood = K.mat(PAL.band('pipe'), '#8a7a58'), dark = K.mat(PAL.band('steel'), '#4c473f'), iron = K.mat(PAL.band('steel'), '#847c70'), out = [], b = (...a) => out.push(K.box(...a));
    b(-5.44, -4.54, 0.04, 0.58, 4.2, 4.84, wood); b(-5.48, -4.5, 0.56, 0.62, 4.16, 4.88, iron); b(-5.48, -4.5, 0, 0.06, 4.16, 4.88, dark); for (const x of [-5.3, -4.8]) b(x, x + 0.08, 0.06, 0.56, 4.17, 4.2, dark); b(-5.44, -4.54, 0.29, 0.31, 4.19, 4.2, dark);
    for (let k = 0; k < 5; k++) b(-0.55 + k * 0.645, 0.075 + k * 0.645, 0.43, 0.475, 6.42, 7.18, wood); b(-0.56, 2.68, 0.4, 0.43, 6.41, 6.46, dark);
    b(3.68, 4.8, 0, 0.27, 7.2, 8.2, dark); b(3.64, 4.84, 0.27, 0.33, 7.16, 8.24, wood);
    b(4.55, 5.15, 6.8, 6.95, 8.55, 8.9, iron); b(4.7, 5.0, 6.45, 6.8, 8.6, 8.84, dark); for (let k = 0; k < 9; k++) k % 2 ? b(4.8, 4.9, 6.29 - k * 0.17, 6.45 - k * 0.17, 8.68, 8.72, iron) : b(4.83, 4.87, 6.27 - k * 0.17, 6.47 - k * 0.17, 8.65, 8.75, iron); b(4.77, 4.93, 4.74, 4.93, 8.62, 8.78, dark); return out; },
  // who walks: along the open slab, from behind the stone out past the picture's right edge, and in again. One row and one speed for both (V, metres a second; pace makes it so), half a round apart: they never meet
  walk: { like: { id: 'like', at: [0.3, 0, 5.4], w: 42, h: 32 }, lanes: [{ id: 'way1', z: 5.2, x: [-3.25, 3.95], start: 0.38 }, { id: 'way2', z: 5.2, x: [-3.25, 3.95], start: 0.88 }], who: {
    'centipede-bus-fabric': { heading: 0, pace: V * 7.5 / (5.6 * 0.4357748064280806), hide: ['2f6d74'], d: (u) => 5.6 * u }, // about as fast as its card's slats slid under it
    'posted-swift-bus-fabric': { heading: 0, pace: V * 2.2 / (1.9 * 0.88 * 0.35731674876777), d: (u) => 1.9 * u }, // it flies from box to box, and the boxes now stay where they are
  } },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l1', at: [-4.12, 0, 4.05], room: [0.7, 1.3, 0.5], w: 28, h: 28 }, { id: 'l2', at: [-2.5, 0.4, 4.03], room: [0.7, 0.8, 0.28], w: 28, h: 22 }, // on the slab; on the stone's own step
    { id: 'l3', at: [-4.87, 0.62, 4.52], room: [0.68, 1.1, 0.6], w: 27, h: 24, clears: ['crate'] }, // on the crate
    { id: 'r1', at: [0.02, 0.475, 6.8], room: [1.0, 1.3, 0.74], w: 30, h: 29 }, { id: 'r2', at: [2.03, 0.475, 6.78], room: [0.86, 1.3, 0.66], w: 30, h: 29, clears: ['base'] }, // on the deck: above the heads of those who cross
    { id: 'r3', at: [4.21, 0.33, 7.7], room: [0.92, 1.7, 1.0], w: 23, h: 22, clears: ['rock'] } ] }); // on the pallet by the rock wall
// today's beetle, in its own cyan and magenta but as the lamps here leave them: its full colours were the only pure ones in the bay
const dim = { '#55ffff': '#33786f', '#ff55ff': '#7a3a70', '#ffffff': '#a89c86' }, beetle = P3.defs['crit-beetle@drivers'], make = beetle.build;
beetle.build = (a) => { const got = make({ ...a, M: (n, o = {}) => a.M(n, { ...o, ...(dim[o.colour] ? { colour: dim[o.colour] } : {}), ...(o.emissive ? { emissive: '#2e2a22' } : {}) }) }); (got.obj ?? got).scale.multiplyScalar(0.84); return got; }; // and a little smaller, since it runs nearest to the eye
}

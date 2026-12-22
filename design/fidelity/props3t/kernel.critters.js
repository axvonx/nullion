// Kernel's critters in 3D (owner, 2026-12-22: "also add critters to this prototype ... make those props in the form of
// critters"): the game's thread-bots (src/layers/kernel.ts critters; Field Manual crit-threadbot: "Zips in short bursts,
// yields politely on a gear, then sprints off on its next time slice"). The sprite, kept: a 7 x 6 steel-grey box body,
// a visor band 4 px wide toward the front in the bot's own colour (cyan, green, yellow, magenta by variant), a one-pixel
// antenna from the top centre whose tip blinks red and yellow five times a second, two dark feet. The motion, kept:
// Zip (a burst at constant pace that stops dead, then a pause: the scheduler's quantum) and Perch (for a bot with no hop,
// the game's Perch is a longer stop where it stands: here it settles down on its legs and dims its visor, yielding).
// Three are out at once, as the game's count, each on its own patch of the hall floor in kernel/z6-3t.
{
const { THREE } = T3, L = 'kernel', VID = 'kernel/z6-3t';
const BOT = P3.species.threadbot;                      // the bot and its walk: props3t/species/threadbot.js
// Count 3 shows the first three of the four visors; every colour is on the scene's critter band (scenes/kernel/z6-3t.js).
const VISOR = ['#55ffff', '#55ff55', '#ffff55', '#ff55ff']; // the sprite's visor colours, by variant

// ---- routes: closed loops of bursts and pauses over the hall floor (scene coords, y 0 = the floor's top) ----------------
// Each stop: [x, z, rest weight, perch?]. A burst runs from one stop to the next; the loop's spare time is shared out as
// the stops' rests by weight. Patches (kept apart so the three never meet, and clear of the mix's floor seats: near
// x -2.0..-0.9 z 2.9..3.9, foot x 0.3..1.7 z 4.9..6.3, bearing x 2.0..3.1 z 4.9..6.0; the brake lever x 0.55..1.05
// z 3.4..4.9; the furnace's plinth; the drum's flange and pit, x > 0.2 from z 6.7):
//   0  the near floor in front of the props, from the lever across the lane to the furnace's foot (z 4.1..5.5)
//   1  the middle floor, from the open floor before the drum across the lane's puddle (z 5.25..6.55)
//   2  the far floor beyond the puddle, between the drum's pit and the furnace (z 7.6..8.9)
const STOPS = [
  [[0.0, 4.3, 1.0], [-1.7, 4.4, 0.8], [-3.7, 4.15, 2.4, true], [-3.15, 5.5, 0.9], [-1.9, 4.5, 0.7]],
  [[-0.45, 5.25, 0.9], [-0.5, 6.55, 0.8], [-2.6, 6.45, 2.2, true], [-1.7, 5.4, 0.8]],
  [[-0.3, 7.7, 0.8], [-1.6, 8.9, 2.3, true], [-3.3, 8.05, 0.9], [-2.3, 7.65, 0.8]],
];
const PHASE = [0, 4.1, 7.9]; // each bot's start in the loop (s), so the three do not burst in step
const state = BOT.walker({ stops: STOPS, phase: PHASE, tag: 'kernel critters' });
// The patches must not meet: every pair of bots, at every 1/20 s of the loop, keeps its bodies (a 0.4 m radius each) apart.
for (let i = 0; i < 240; i++) {
  const t = (i / 240) * BOT.TP, p = [0, 1, 2].map((k) => state(k, t));
  for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) {
    const d = Math.hypot(p[a].x - p[b].x, p[a].z - p[b].z);
    if (d < 0.9) throw new Error(`kernel critters: bots ${a} and ${b} come within ${d.toFixed(2)} m at t ${t.toFixed(2)} s`);
  }
}

P3.def('crit-threadbot', { layer: L, name: 'Thread-bot', game: 'Thread-Bot', mount: 'roam', count: 3,
  how: 'A steel-shelled box robot on four stubby legs, a visor band glowing its own colour across its face and a short antenna whose tip blinks red and yellow; it zips across the hall floor in bursts that stop dead, and now and then settles on its legs and dims its visor: a thread yielding its time slice.',
  build: ({ M, k }) => {
    // the sprite's own colours on two of the scene's bands, so the furnace's light never turns the shell the antenna's red
    const c = (colour, o = {}) => M('critter', { colour, ...o }), glow = (colour, emissive = colour) => M('critter-lit', { colour, emissive });
    // the steel glows less than the hall's props (fill 0.2, not 0.42): the shell is the brightest thing on the floor, so the light models it
    const steel = c('#aaaaaa', { fill: 0.2 }), steelD = c('#808080', { fill: 0.2 }), dark = c('#555555'), black = c('#0a0a0a', { fill: 0 });
    const v = VISOR[k % VISOR.length], lit = glow(v), dim = glow(v, '#' + new THREE.Color(v).multiplyScalar(0.35).getHexString());
    const red = glow('#ff5555'), yel = glow('#ffff55'), sole = c('#2a2a2a');
    return BOT.build({ mats: { steel, steelD, dark, black, lit, dim, red, yel, sole }, state: (t) => state(k, t), k });
  } });

// ---- the routes, one per bot, on the version's seat list (props3t/kernel.js declares it) ------------------------------
if (!P3.seats[VID]) throw new Error(`kernel critters: ${VID} has no seats (props3t/kernel.js loads first)`);
const LABEL = ['the near floor, from the brake lever across the lane to the furnace\u2019s foot', 'the middle floor before the drum, across the lane\u2019s puddle', 'the far floor beyond the puddle, between the drum\u2019s pit and the furnace'];
for (let k = 0; k < 3; k++) P3.seats[VID].push({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: ['crit-threadbot'],
  path: (t) => { const s = state(k, t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } });
}

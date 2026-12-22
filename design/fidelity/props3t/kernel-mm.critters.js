// Memory management's critters in 3D (owner, 2026-12-22: "add more elsewhere"): kernel-mm spreads Kernel's critters
// (src/layers/kernel-mm.ts), so these are the game's thread-bots (Field Manual crit-threadbot: "Zips in short bursts,
// yields politely on a gear, then sprints off on its next time slice"), the same bot as Kernel's
// (props3t/species/threadbot.js): steel box body, visor cyan, green or yellow by variant, a red and yellow blinking
// antenna, dark feet; Zip and Perch. Its colours here are the sprite's own, from the scene's critter band. Three are out,
// as the game's count, each on its own patch of the hold’s tank top.
{
const { THREE } = T3, L = 'kernel-mm', VID = 'kernel-mm/z3t', ID = 'crit-threadbot@kernel-mm';
const BOT = P3.species.threadbot;
const SCALE = 1; // times the 0.86 m Kernel bot
const VISOR = ['#55ffff', '#55ff55', '#ffff55'];

// routes: closed loops of bursts and pauses (scene x, z on the floor, y 0). Each stop: [x, z, rest weight, perch?].
// The walkway between tank 1 (rim from x -0.9) and the pump, and the clear strip right of the pump's side:
//   0  right of the aisle, between the pump's beam post and the hull, in front of the pump
//   1  the near aisle between tank 1's rim and the post
//   2  the aisle further down, between the hose from tank 2 and the pump
const STOPS = [
  [[2.3, 3.1, 0.9], [3.25, 3.35, 2.2, true], [3.15, 4.45, 0.8], [2.2, 4.4, 1.0]],
  [[-0.3, 3.0, 0.9], [0.75, 3.15, 0.8], [0.15, 4.45, 2.2, true], [-0.3, 4.3, 1.0]],
  [[0.1, 6.1, 0.8], [0.85, 6.35, 1.0], [0.8, 8.2, 0.9], [0.0, 8.4, 2.2, true]],
];
const PHASE = [0, 4.1, 7.9]; // each bot's start in the loop (s), so the three do not burst in step
const state = BOT.walker({ stops: STOPS, phase: PHASE, tag: 'kernel-mm critters' });

// ---- the clearance check, run at load: the bots' bodies (radius R) keep off the set's floor furniture and each other ---
// plan rectangles [x0, x1, z0, z1, what], from the scene's own layout numbers
const SOLIDS = [
  [-3.72, -0.78, 1.88, 5.92, 'tank 1 and its rim'], [2.45, 3.35, 5.15, 6.05, 'the pump plinth'], [1.77, 1.93, 5.52, 5.68, 'the beam’s post'],
  [-2.1, -1.14, 5.5, 8.2, 'the hose'], [-3.5, -1.8, 7.6, 9.0, 'tank 2’s lid'], [3.72, 9, -1, 21, 'the hull, its pipes'], [-9, -3.9, -1, 21, 'the left hull'],
];
const R = 0.42 * SCALE;
for (let i = 0; i < 480; i++) {
  const t = (i / 480) * BOT.TP, p = [0, 1, 2].map((k) => state(k, t));
  for (let a = 0; a < 3; a++) {
    for (const [x0, x1, z0, z1, what] of SOLIDS) {
      const d = Math.hypot(Math.max(x0 - p[a].x, 0, p[a].x - x1), Math.max(z0 - p[a].z, 0, p[a].z - z1));
      if (d < R) throw new Error(`kernel-mm critters: bot ${a} meets ${what} at ${p[a].x.toFixed(2)},${p[a].z.toFixed(2)} (t ${t.toFixed(2)} s)`);
    }
    for (let b = a + 1; b < 3; b++) {
      const d = Math.hypot(p[a].x - p[b].x, p[a].z - p[b].z);
      if (d < 2 * R + 0.1) throw new Error(`kernel-mm critters: bots ${a} and ${b} come within ${d.toFixed(2)} m at t ${t.toFixed(2)} s`);
    }
  }
}

P3.def(ID, { layer: L, name: 'Thread-bot', game: 'Thread-Bot', mount: 'roam', count: 3,
  how: 'A steel-shelled box robot on four stubby legs with a visor band in its own colour and a blinking antenna, the same thread-bot as Kernel\u2019s: it zips over the hold\u2019s tank top in bursts that stop dead, and now and then settles on its legs and dims its visor.',
  build: ({ M, k }) => {
    const c = (colour, o = {}) => M('critter', { colour, ...o });
    // as Kernel's bot: the steel glows less than the rest, so the light models it
    const steel = c('#aaaaaa', { fill: 0.2 }), steelD = c('#808080', { fill: 0.2 }), dark = c('#555555'), black = c('#0a0a0a', { fill: 0 });
    const v = VISOR[k], lit = c(v, { emissive: v }), dim = c(v, { emissive: '#' + new THREE.Color(v).multiplyScalar(0.35).getHexString() });
    const red = c('#ff5555', { emissive: '#ff5555' }), yel = c('#ffff55', { emissive: '#ffff55' }), sole = c('#2a2a2a');
    return BOT.build({ mats: { steel, steelD, dark, black, lit, dim, red, yel, sole }, state: (t) => state(k, t), k, scale: SCALE });
  } });

const LABEL = ['the walkway right of the aisle, in front of the pump', 'the aisle between the open tank and the pump\u2019s post', 'further down the aisle, between the hose and the pump'];
P3.seat(VID, [0, 1, 2].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: [ID],
  path: (t) => { const s = state(k, t); return { at: [s.x, 0, s.z], yaw: s.yaw }; } })));
}

// Scheduler's critters in 3D (owner, 2026-12-22: "add more elsewhere"): kernel-sched spreads Kernel's critters
// (src/layers/kernel-sched.ts), so these are the game's thread-bots (Field Manual crit-threadbot: "Zips in short bursts,
// yields politely on a gear, then sprints off on its next time slice"), the same bot as Kernel's
// (props3t/species/threadbot.js): steel box body, visor cyan, green or yellow by variant, a red and yellow blinking
// antenna, dark feet; Zip and Perch. Its colours here are the sprite's own, from the scene's critter band. Three are out,
// as the game's count, each on its own patch of the hall floor in front of the wheel.
{
const { THREE } = T3, L = 'kernel-sched', VID = 'kernel-sched/z3t', ID = 'crit-threadbot@kernel-sched';
const BOT = P3.species.threadbot;
const SCALE = 1.1; // times the 0.86 m Kernel bot
const VISOR = ['#55ffff', '#55ff55', '#ffff55'];

// routes: closed loops of bursts and pauses (scene x, z on the floor, y 0). Each stop: [x, z, rest weight, perch?].
// The floor between the camera's near edge and the wheel's plinth (hazard strip from z 6.95):
//   0  left of the wheel
//   1  in front of the wheel
//   2  right of the right pier, short of the belt's run
const STOPS = [
  [[-3.2, 5.75, 0.9], [-2.0, 5.5, 0.8], [-2.0, 6.35, 1.0], [-3.4, 6.4, 2.2, true]],
  [[-0.9, 5.5, 0.9], [1.1, 5.7, 0.8], [1.35, 6.4, 2.2, true], [-0.6, 6.35, 1.0]],
  [[3.3, 5.6, 0.9], [5.3, 5.7, 1.0], [5.6, 7.3, 2.2, true], [4.2, 6.9, 0.8]],
];
const PHASE = [0, 4.1, 7.9]; // each bot's start in the loop (s), so the three do not burst in step
const state = BOT.walker({ stops: STOPS, phase: PHASE, tag: 'kernel-sched critters' });

// ---- the clearance check, run at load: the bots' bodies (radius R) keep off the set's floor furniture and each other ---
// plan rectangles [x0, x1, z0, z1, what], from the scene's own layout numbers
const SOLIDS = [
  [-5.6, 3.6, 6.95, 11.5, 'the wheel’s plinth and pit'], [-6.4, -4.8, 8.0, 11.0, 'the left pier'], [2.8, 4.4, 8.0, 11.0, 'the right pier'], [1.4, 17.6, 8.1, 10.9, 'the belt'],
];
const R = 0.42 * SCALE;
for (let i = 0; i < 480; i++) {
  const t = (i / 480) * BOT.TP, p = [0, 1, 2].map((k) => state(k, t));
  for (let a = 0; a < 3; a++) {
    for (const [x0, x1, z0, z1, what] of SOLIDS) {
      const d = Math.hypot(Math.max(x0 - p[a].x, 0, p[a].x - x1), Math.max(z0 - p[a].z, 0, p[a].z - z1));
      if (d < R) throw new Error(`kernel-sched critters: bot ${a} meets ${what} at ${p[a].x.toFixed(2)},${p[a].z.toFixed(2)} (t ${t.toFixed(2)} s)`);
    }
    for (let b = a + 1; b < 3; b++) {
      const d = Math.hypot(p[a].x - p[b].x, p[a].z - p[b].z);
      if (d < 2 * R + 0.1) throw new Error(`kernel-sched critters: bots ${a} and ${b} come within ${d.toFixed(2)} m at t ${t.toFixed(2)} s`);
    }
  }
}

P3.def(ID, { layer: L, name: 'Thread-bot', game: 'Thread-Bot', mount: 'roam', count: 3,
  how: 'A steel-shelled box robot on four stubby legs with a visor band in its own colour and a blinking antenna, the same thread-bot as Kernel\u2019s: it zips over the hall floor in front of the wheel in bursts that stop dead, and now and then settles on its legs to wait its turn.',
  build: ({ M, k }) => {
    const c = (colour, o = {}) => M('critter', { colour, ...o });
    // as Kernel's bot: the steel glows less than the rest, so the light models it
    const steel = c('#aaaaaa', { fill: 0.2 }), steelD = c('#808080', { fill: 0.2 }), dark = c('#555555'), black = c('#0a0a0a', { fill: 0 });
    const v = VISOR[k], lit = c(v, { emissive: v }), dim = c(v, { emissive: '#' + new THREE.Color(v).multiplyScalar(0.35).getHexString() });
    const red = c('#ff5555', { emissive: '#ff5555' }), yel = c('#ffff55', { emissive: '#ffff55' }), sole = c('#2a2a2a');
    return BOT.build({ mats: { steel, steelD, dark, black, lit, dim, red, yel, sole }, state: (t) => state(k, t), k, scale: SCALE });
  } });

const LABEL = ['the floor left of the wheel', 'the floor in front of the wheel', 'the floor right of the right pier'];
P3.seat(VID, [0, 1, 2].map((k) => ({ id: 'crit' + k, mount: 'roam', label: LABEL[k], only: [ID],
  path: (t) => { const s = state(k, t); return { at: [s.x, s.z <= 7 ? 0.012 : 0 /* the floor’s diamond plate reaches z 7 */, s.z], yaw: s.yaw }; } })));
}

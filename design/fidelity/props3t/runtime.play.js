// Runtime on the layers page (see application.play.js): where critters stand in the sorting house and beside it, the whistle and its bird, and the
// ladder that asks itself, which stays in its place and so is a prop (owner, 2026-12-24: "Make it a prop").
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const { THREE } = T3, kitOf = () => window.SP_KIT;
const VID = 'runtime/z4-3t';
const carry = (G, thing, from, k) => { if (k >= 1) return; G.updateMatrixWorld(true); const own = thing.getWorldPosition(new THREE.Vector3()); G.worldToLocal(own); const p = new THREE.Vector3(...from).lerp(own, k); p.y += 0.4 * Math.sin(Math.PI * k); G.localToWorld(p); thing.parent.worldToLocal(p); thing.position.copy(p); };
const PAIRS = {
  'whistle-bird-runtime': { prop: 'rt-safepoint-whistle', rest: 0, kind: 'comes to it', on: 'It comes', off: 'It leaves',
    pose(M, k, t, live) { // the whistle hangs on its stand; the bird hops up, takes it, and hangs it back before it goes. Its ball only comes once it is there
      const { rod, ball, bx, grp } = kitOf(), R = M.G.children[0], [C, rays, shade, toy] = R.children, B = C.children[0].children[0], wh = (M.wh ??= B.children.find((c) => c.isGroup && c.children.length === 4 && c.children.some((q) => q.geometry?.parameters?.radiusTop === 0.135))), string = (M.string ??= B.children[B.children.indexOf(wh) + 1]), X = 0.5, Z = -0.5;
      if (!wh || !string) throw new Error('whistle bird: its whistle is not where it was drawn');
      ((M.pairParts ??= {}).stand ??= (() => { const g = grp(R, X, 0, Z); bx(g, '#6a4a34', 0.5, 0.1, 0.4, -0.1, 0.05, 0); rod(g, '#8a6244', [-0.22, 0.1, 0], [-0.22, 1.28, 0], 0.045); rod(g, '#8a6244', [-0.22, 1.24, 0], [0.12, 1.24, 0], 0.04); ball(g, '#b88428', 0.05, 0.12, 1.24, 0); M.lace = grp(g, 0.06, 0, 0); for (const s of [-1, 1]) rod(M.lace, '#e0364a', [s * 0.05, 1.22, 0], [0, 0.92, 0], 0.018); return g; })());
      M.lace.scale.setScalar(Math.max(0.001, 1 - st(0.62, 0.7, k))); M.lace.visible = k < 0.7; string.visible = k > 0.95; C.scale.setScalar(1); wh.scale.setScalar(1); if (k >= 1) { [...C.children, ...B.children].forEach((c) => { if (c !== string) c.visible = true; }); return; }
      const come = st(0, 0.62, k), q = Math.max(0.01, k < 0.02 ? 1 : st(0.02, 0.16, k)); C.position.x += -2.4 * (1 - come); C.position.y += Math.abs(Math.sin(k * 20)) * 0.16 * (1 - come);
      C.children.forEach((c) => { if (c !== C.children[0]) c.visible = k > 0.02; }); B.children.forEach((c) => { if (c !== wh && c !== string) c.visible = k > 0.02; });
      C.scale.setScalar(q); wh.scale.setScalar(mix(1.7, 1, st(0.66, 0.95, k)) / q); if (k < 0.02) { B.scale.setScalar(1); B.rotation.set(0, 0, 0); } if (k > 0) live?.puff?.(C);
      const g = st(0.8, 1, k); for (const o of [shade, toy]) { o.visible = g > 0.02; o.scale.multiplyScalar(Math.max(g, 1e-3)); }
      carry(R, wh, [X + 0.06, 0.8, Z], st(0.66, 0.95, k));
    } },
};
P3C.layer('runtime', { vid: VID, title: 'Runtime', tone: { ramp: ['#160e14', '#7c5240', '#f4dcae'], keep: 0.68 },
  size: { 'warmup-moth-jit': 0.72, 'pack-rat-runtime': 0.8, 'loop-unroller-jit': 0.75, 'skate-bot-jit': 0.75, 'hat-toad-bytecode': 0.8, 'trusting-trust-bytecode': 0.72, 'turnstile-libraries': 0.8, 'moss-back-runtime': 0.8, 'heisenbug-runtime': 0.8, 'rut-roller-jit': 0.8, 'pointer-dog-runtime': 0.85, 'one-key-runtime': 0.8, 'chameleon-jit': 0.8, 'whistle-bird-runtime': 0.8 }, solo: 'r2', glow: 0.55, floor: 4.3, critters: window.SP_ROSTER.runtime, pairs: PAIRS, mine: { 'crit-helper': { day: 1 } }, still: { 'kitsune-browser': 0.1 },
  // a timber landing outside the rail with a bin on it, and a board laid over the near bins: somewhere for critters to stand where the shot has only air and ore
  dress: ({ K, PAL }) => { const wood = K.mat(PAL.band('timber'), '#a06a38'), dark = K.mat(PAL.band('timber'), '#6a4424'), iron = K.mat(PAL.band('iron'), '#6c6c7c'), out = [], b = (...a) => out.push(K.box(...a));
    for (let i = 0; i < 9; i++) b(1.0 + i * 0.5, 1.47 + i * 0.5, 4.2, 4.3, 10.55, 14.9, i % 3 === 1 ? dark : wood); // the landing's boards
    b(1.0, 5.5, 4.0, 4.2, 10.55, 10.7, dark); for (const x of [1.3, 4.6]) for (const z of [10.8, 14.4]) b(x, x + 0.2, -1.4, 4.2, z, z + 0.2, dark);
    b(1.2, 2.35, 4.3, 5.06, 11.75, 14.75, dark); b(1.15, 2.4, 5.03, 5.11, 11.7, 14.8, wood); for (const z of [12.1, 14.3]) b(2.35, 2.39, 4.3, 5.03, z, z + 0.12, iron); // the bin
    b(4.82, 5.02, 5.85, 5.95, 6.5, 8.02, wood); b(5.03, 5.3, 5.85, 5.95, 6.5, 8.02, wood); b(-1.2, 0.4, 4.3, 4.8, -0.1, 2.7, dark); b(-1.25, 0.45, 4.8, 4.88, -0.15, 2.75, wood); // a bench behind the belt
    b(-6.6, -4.6, 4.3, 5.4, -0.1, 2.9, dark); b(-6.7, -4.5, 5.4, 5.5, -0.2, 3.0, wood); return out; }, // the board; a crate at the far end
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l1', at: [-0.4, 4.88, 1.3], room: [1.5, 2, 2.4], w: 38, h: 30, clears: ['back', 'backfloor'] }, { id: 'l2', at: [-5.6, 5.5, 1.4], room: [2, 2.6, 3], w: 28, h: 24, clears: ['backfloor'] }, // behind the belt
    { id: 'l3', at: [4.97, 5.955, 7.65], room: [0.3, 0.6, 0.6], w: 46, h: 32 }, { id: 'l4', at: [2.65, 4.3, 7.55], room: [1.0, 1.5, 0.72], w: 32, h: 28 }, // on the board over the near bins; on the walkway
    { id: 'r1', at: [1.78, 5.11, 13.3], room: [1.1, 2, 2.4], w: 38, h: 30, clears: ['bin'] }, { id: 'r2', at: [2.82, 4.3, 12.1], room: [0.95, 0.75, 1.7], w: 46, h: 33 } ] });
delete P3.defs['rt-safepoint-whistle']; // the whistle on the column's peg becomes the pair's own, on a stand of its own, so prop and bird always match
P3.def('rt-safepoint-whistle', { layer: 'runtime', name: 'Whistle', game: 'Safepoint Whistle', mount: 'floor', how: 'A whistle on its cord, on a small stand: one blast and everything stops. The whistle bird comes and takes it.', build: P3C.asProp('whistle-bird-runtime', { size: 0.95, pair: PAIRS['whistle-bird-runtime'], turn: 0 }) });
P3.def('rt-ladder', { layer: 'runtime', name: 'Ladder that asks itself', game: 'Ladder that asks itself', mount: 'floor', how: 'A stepladder too short for its beam. It lifts its top rung and out climbs a smaller ladder, and out of that a smaller one, until the pile comes down.', build: P3C.asProp('self-ladder-runtime', { size: 1.2, plays: true, turn: 0 }) });
for (const s of P3.seats[VID]) { if (s.id === 'column') s.scale = 0.72; if (s.mount === 'floor' && s.id === 'walk') s.max = [0.95, 1.6, 0.7], s.only = P3.of('runtime').filter((d) => d.mount === 'floor' && d.id !== 'rt-ladder' && d.id !== 'rt-safepoint-whistle').map((d) => d.id); }
P3.seats[VID].push({ id: 'bin', mount: 'floor', at: [1.8, 5.11, 13.4], yaw: 70, label: 'on the bin outside the rail', only: ['rt-safepoint-whistle'], prefer: ['rt-safepoint-whistle'] });
P3.seats[VID].push({ id: 'back', mount: 'floor', at: [-0.4, 4.88, 1.0], yaw: 65, label: 'on the back boards, behind the belt', only: ['rt-ladder'], prefer: ['rt-ladder'] });
}

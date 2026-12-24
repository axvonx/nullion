// Ring -1 on the layers page (see application.play.js): where critters stand in the hall of guests, and the trapdoor with its spider (owner, 2026-12-24:
// "Comes to it", brought back).
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const { THREE } = T3, kitOf = () => window.SP_KIT;
const VID = 'ring-1/z3t';
const PAIRS = {
  'trapdoor-spider-ring-1': { prop: 'r1-trapdoor', rest: 0, kind: 'comes to it', on: 'Somebody is in', off: 'It shuts the door',
    pose(M, k) { // the lid is shut; it lifts a crack, eyes look out, it drops, and then the spider goes about its work
      const [ground, Sp] = M.G.children, lid = ground.children.find((c) => c.isGroup); Sp.visible = k > 0.02; if (k <= 0 || k >= 1) return; const p = st(0.12, 0.34, k) * (1 - st(0.72, 0.92, k)); lid.rotation.z += 0.42 * p + 0.05 * Math.abs(Math.sin(k * 60)) * st(0, 0.03, k) * (1 - st(0.08, 0.12, k)); Sp.position.y += 0.2 * p;
    } },
};
P3C.layer('ring-1', { vid: VID, title: 'Ring \u22121', tone: { ramp: ['#081838', '#82bcf0', '#eefaff'], keep: 0.14, keepOf: { 'rowhammer-ept': 0.35, 'baku-vmm': 0.3, 'kitsune-browser': 0.3 } },
  // natural sizes: small animals and hand-held things are smaller than the big bots
  size: { 'centipede-ept': 0.8, 'woodlouse-ring-1': 0.72, 'b6-ept-chalk-ept': 0.72, 'hermit-guest': 0.85, 'trapdoor-spider-ring-1': 0.8, 'tile-hopper-ept': 0.75, 'b6-r1-knocker-ring-1': 0.8, 'snapshot-stack-vmm': 0.75, 'b6-vmm-jack-vmm': 0.72, 'big-slippers-ept': 0.8, 'barreleye-ring-1': 0.85, 'b6-vmm-cuckoo-vmm': 0.8 }, solo: 'r3', glow: 0.5, band: 'crit', floor: 0, critters: window.SP_ROSTER['ring-1'], pairs: PAIRS, still: { 'kitsune-browser': 0.1 },
  mine: { 'r1-wisp': { day: 2, takes: ['r2'] }, 'r1-beetle': { day: 2, takes: ['r1'] }, 'r1-sentinel': { day: 2 } },
  spots: [ { id: 'l1', px: [36, 123], w: 34, h: 26, floor: 3.6, clears: ['floor-west', 'wall-west-2'] }, { id: 'l2', px: [111, 129], w: 30, h: 20, clears: ['yard'] }, { id: 'l3', px: [94, 168], w: 42, h: 27, clears: ['yard'] },
    { id: 'r1', px: [197, 127], w: 32, h: 25 }, { id: 'r2', px: [264, 142], w: 36, h: 28, clears: ['pad-tower'] }, { id: 'r3', px: [224, 167], w: 46, h: 33 } ] });
P3.def('r1-trapdoor', { layer: 'ring-1', name: 'Trapdoor', game: 'Trapdoor', mount: 'floor', how: 'A round trapdoor in a block of the floor, shut: privileged instructions fall through it. Somebody lives underneath.', build: P3C.asProp('trapdoor-spider-ring-1', { size: 1.6, pair: PAIRS['trapdoor-spider-ring-1'], turn: 0.5 }) });
// two props had a seat only when seen alone: both wall seats are in the day's mix now, with room for them
for (const s of P3.seats[VID]) { if (s.id === 'wall-west') s.max = [2.3, 2.25, 0.9]; if (s.id === 'wall-west-2') { s.mix = true; s.max = [2.6, 2.1, 1.7]; } }
P3.seats[VID].push({ id: 'yard', mount: 'floor', at: [-6.0, 0, 14.6], yaw: 0, label: 'on the hall floor below the gallery', only: ['r1-trapdoor'], prefer: ['r1-trapdoor'] });
}

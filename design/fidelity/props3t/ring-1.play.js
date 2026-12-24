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
P3C.layer('ring-1', { vid: VID, title: 'Ring \u22121', tone: { ramp: ['#081838', '#3f88d4', '#cdeeff'], keep: 0.14, keepOf: { 'rowhammer-ept': 0.35, 'baku-vmm': 0.3, 'kitsune-browser': 0.3 } },
  // natural sizes: small animals and hand-held things are smaller than the big bots
  size: { 'centipede-ept': 0.8, 'woodlouse-ring-1': 0.72, 'b6-ept-chalk-ept': 0.72, 'hermit-guest': 0.85, 'trapdoor-spider-ring-1': 0.8, 'tile-hopper-ept': 0.75, 'b6-r1-knocker-ring-1': 0.8, 'snapshot-stack-vmm': 0.75, 'b6-vmm-jack-vmm': 0.72, 'big-slippers-ept': 0.8, 'barreleye-ring-1': 0.85, 'b6-vmm-cuckoo-vmm': 0.8 }, solo: 'r3', glow: 0.88, band: 'crit', floor: 0, critters: window.SP_ROSTER['ring-1'], pairs: PAIRS, still: { 'kitsune-browser': 0.1 },
  mine: { 'r1-wisp': { day: 2, takes: ['r2'] }, 'r1-beetle': { day: 2, takes: ['r1'] }, 'r1-sentinel': { day: 2 } },
  // who walks through the hall: rounds on the open floor, right between the trunk and the tower, left between the cabin and the rings; a third and a fourth on one day go behind
  walk: { like: { id: 'like', at: [8, 0, 17.4], w: 38, h: 30 }, lanes: [{ id: 'east', side: 'r', not: 'r1-beetle', z: 16.95, r: 0.5, x: [5.3, 10.9], start: 0.1 }, { id: 'west', side: 'l', z: 17.9, r: 0.5, x: [-8.3, -4.3], start: 0.2 }, { id: 'east 2', z: 23.8, x: [2.6, 21.5], start: 0.5 }, { id: 'east 3', z: 26.2, x: [9, 24], start: 0.4 }], who: {
    'big-slippers-ept': { heading: 0, d: (u) => { const c = u * 4, n = Math.min(3, Math.floor(c)); return 0.84 * (n + st(0.1, 0.62, c - n)); } },
    'b6-ept-chalk-ept': { heading: 0.55, d: (u) => 0.62 * [[0.18, 0.68, 1], [1.12, 1.78, 2]].reduce((v, [a, b, n]) => { const k = Math.min(1, Math.max(0, (u * 2.4 - a) / (b - a))); return v + n * mix(k, st(0, 1, k), 0.6); }, 0) },
    'tile-hopper-ept': { heading: 0.55, d: (u) => 0.78 * (st(1.4, 1.84, u * 2.9) + st(2, 2.44, u * 2.9)) },
    'centipede-ept': { heading: 0.55, d: (u) => { const c = u * 2, n = Math.min(1, Math.floor(c)); return 0.5 * (n + st(0.68, 0.9, c - n)); } },
  } },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l1', at: [-12.0, 3.6, 12.9], room: [4.2, 3.4, 2.2], w: 36, h: 28, clears: ['floor-west', 'wall-west-2'] }, // on the site cabin's roof
    { id: 'l2', at: [-6.5, 0, 15.5], room: [3.6, 2.2, 2.2], w: 32, h: 24, clears: ['yard'] }, { id: 'l3', at: [-4.5, 0, 13.4], room: [4.2, 3.6, 2.2], w: 44, h: 32, clears: ['yard'] },
    { id: 'r1', at: [9.9, 0, 19.6], room: [4.2, 3.2, 2.6], w: 32, h: 25 }, { id: 'r2', at: [12.4, 0, 14.9], room: [3.6, 3.8, 2.2], w: 36, h: 28, clears: ['pad-tower'] }, { id: 'r3', at: [6.3, 0, 14.4], room: [4.4, 4, 2.4], w: 46, h: 33 } ] });
P3.def('r1-trapdoor', { layer: 'ring-1', name: 'Trapdoor', game: 'Trapdoor', mount: 'floor', how: 'A round trapdoor in a block of the floor, shut: privileged instructions fall through it. Somebody lives underneath.', build: P3C.asProp('trapdoor-spider-ring-1', { size: 1.6, pair: PAIRS['trapdoor-spider-ring-1'], turn: 0.5 }) });
// two props had a seat only when seen alone: both wall seats are in the day's mix now, with room for them
for (const s of P3.seats[VID]) { if (s.id === 'wall-west') s.max = [2.3, 2.25, 0.9]; if (s.id === 'wall-west-2') { s.mix = true; s.max = [2.6, 2.1, 1.7]; } }
P3.seats[VID].push({ id: 'yard', mount: 'floor', at: [-6.0, 0, 14.6], yaw: 0, label: 'on the hall floor below the gallery', only: ['r1-trapdoor'], prefer: ['r1-trapdoor'] });
}

// Linker on the layers page (see application.play.js): where critters stand in the transmission house. The open floor is on the right, between the red machine and the wall; on the left there is the front of the tank's
// plinth and a little of the walkway before it. The game's own beetle patrols the front of it,
// and its plug hops about further back; both were on the cursor's lane or among the props before.
{
const VID = 'linker/z6-3t';
const PAIRS = {}; // none settled
P3C.layer('linker', { vid: VID, title: 'Dynamic linker', solo: 'r3', glow: 0.8, floor: 0, critters: window.SP_ROSTER['linker'], pairs: PAIRS, still: {}, mine: { 'crit-linker': { day: ['crit0'], takes: ['r3'] }, 'crit-linker-alt': { day: 1, takes: ['r1'] } },
  size: { 'shared-socket-linker': 0.9, 'blobfish-linker': 0.85, 'missing-piece-linker': 0.92, 'cuckoo-linker': 0.86 },
  spots: [ // at: the middle of a real, clear surface; room: the space there (along x, up, along z), in metres; w, h: the most pixels
    { id: 'l1', at: [0.08, 0.72, 4.52], room: [0.75, 0.8, 0.5], w: 40, h: 30, clears: ['plinth'] }, // the plinth's corner
    { id: 'l2', at: [1.36, 0.72, 4.41], room: [0.82, 0.8, 0.4], w: 30, h: 26 }, // its front edge, before the tank
    { id: 'l3', px: [107, 167], floor: 0.032, w: 36, h: 28 }, // the walkway
    { id: 'r1', px: [196, 143], w: 38, h: 28 }, { id: 'r2', px: [272, 143], w: 38, h: 28 }, { id: 'r3', px: [236, 166], w: 44, h: 32 } ] });
// the game's own two, on floors of their own: the beetle's beat lies along the front, the plug's round between the machine and the props
const shift = (id, dx, dz, scale) => { const s = P3.seats[VID].find((q) => q.id === id), way = s.path; s.scale = scale; s.path = (t) => { const p = way(t); return { ...p, at: [p.at[0] + dx, p.at[1], p.at[2] + dz] }; }; };
shift('crit0', -0.95, 0.42, 0.7); shift('plug', 1.3, -1.2, 0.85);
}

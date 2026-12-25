// MINIX userspace on the layers page (see application.play.js): where critters stand in the room with the town on the table: on a shelf on the left wall, on the table's front edge and its open middle, and one on the floor under the nameboard. Two of the
// monitor-headed daemons go about their rounds on the open middle of the board.
{
const VID = 'me-minix-user/z5-3t', PAIRS = {}; // none settled
P3C.layer('me-minix-user', { vid: VID, title: 'MINIX 3 userspace', solo: 'r2', glow: 0.75, floor: 0.02, critters: window.SP_ROSTER['me-minix-user'], pairs: PAIRS, still: {}, mine: { 'crit-me-minix-user': { day: ['daemon-2', 'daemon-3'] } },
  tone: { ramp: ['#120800', '#b8680e', '#ffe0a0'], keep: 0.5, keepOf: { 'self-button-me-minix-user': 1, 'biting-laptop-me-minix-user': 0.8 } }, // four ambers: a drawing keeps half of its own hue; the power light must go green, or nothing happens
  size: { 'self-button-me-minix-user': 0.76, 'biting-laptop-me-minix-user': 0.8 }, // only the place on the floor (l3) feels it: there their tops went in under the table's edge
  // a shelf on the left wall, for a critter: the walls are bare there
  dress: ({ K, PAL, THREE }) => { const wood = K.mat(PAL.band('wood'), '#a86a28', { emissive: '#2a1404' }), beam = K.mat(PAL.band('wood'), '#6a3c10', { emissive: '#1a0c02' }), G = new THREE.Group(), b = (...a) => { const m = K.box(...a); m.castShadow = false; m.receiveShadow = true; G.add(m); };
    b(-7.2, -5.95, 1.9, 2.0, 6.55, 8.05, wood); for (const z of [6.75, 7.75]) { b(-7.2, -6.15, 1.8, 1.9, z, z + 0.1, beam); b(-7.2, -7.05, 1.3, 1.9, z, z + 0.1, beam); } return [G]; },
  spots: [
    { id: 'l1', at: [-6.5, 2.0, 7.0], room: [0.98, 1.0, 0.8], w: 34, h: 30 }, { id: 'l2', at: [-1.08, 0.98, 3.79], room: [0.8, 0.95, 0.34], w: 30, h: 28 }, { id: 'l3', px: [104, 167], room: [0.95, 0.6, 0.36], w: 36, h: 24 },
    { id: 'r1', at: [3.72, 0.98, 3.84], room: [1.1, 0.95, 0.42], w: 38, h: 32 }, { id: 'r2', at: [1.36, 0.98, 3.82], room: [1.05, 0.95, 0.4], w: 34, h: 30 }, { id: 'r3', at: [1.33, 0.98, 4.95], room: [0.8, 1.1, 0.8], w: 30, h: 26 } ] });
for (const s of P3.seats[VID]) if (s.mount === 'roam') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [-0.45 + (p.at[0] + 0.15) * 0.6, p.at[1], p.at[2]] }; }; } // a little shorter, clear of who stands at the front edge
}

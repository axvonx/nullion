// MINIX kernel on the layers page (see application.play.js): where critters stand in the round hall. Four stand on the ledge right before the eye, at their natural size; two more down on the near flags. Two of the three mites dash about
// the near flags on their day, at the left and in the middle, and then nobody else stands at the left there. The rest of the open floor is no place: the hub's wire feet and the rails cut through who stands there.
{
const VID = 'me-minix-kern/z6-3t', PAIRS = {}; // none settled
const { THREE } = T3, TOP = 9.015, ledges = [];
P3C.layer('me-minix-kern', { vid: VID, title: 'MINIX 3 microkernel', solo: 'r1', glow: 0.75, floor: 0, critters: window.SP_ROSTER['me-minix-kern'], pairs: PAIRS, still: {}, mine: { 'crit-me-minix-kern': { day: ['mite-0', 'mite-2'], takes: ['l3'] } },
  tone: { ramp: ['#140600', '#b4560e', '#ffd890'], keep: 0.5 }, // all amber: a drawing keeps half of its own hue
  size: {},
  // The ledge right before the eye is black in the approved picture, and who stood on it seemed to float (coordinator, 2026-12-25): a course of the hall's own flags lies on it; wide shot only
  dress: ({ K, PAL }) => { const M = (colour, emissive) => K.mat(PAL.band('floor'), colour, { emissive }), flags = [M('#8a4a18', '#5a2a0a'), M('#7a4014', '#4c2308'), M('#96521c', '#64300c')], lip = M('#c87830', '#8a4814'), G = new THREE.Group(), b = (...a) => { const m = K.box(...a); m.castShadow = false; m.receiveShadow = false; G.add(m); };
    const X = [-3.4, -2.75, -2.2, -1.6, -1.1, -0.5, 0.05, 0.62, 1.15, 1.75, 2.25, 2.85, 3.4]; X.slice(0, -1).forEach((x, k) => { b(x, X[k + 1] - 0.02, 9, TOP, 13.79, 13.95, flags[(k * 2) % 3]); b(x - 0.27, X[k + 1] - 0.29, 9, TOP, 13.5, 13.77, flags[(k * 2 + 1) % 3]); }); b(-3.4, 3.4, 9, TOP + 0.012, 13.95, 13.985, lip);
    // under the approved picture (rows 175 to 540) the same courses run on, for when the game slides its lens down; the upright shot has them too, below its own edge
    const N = new THREE.Group(); for (let r = 0, z = 13.48; z > 11.3; r++, z -= 0.29) X.slice(0, -1).forEach((x, k) => { const o = r % 2 ? -0.27 : 0, m = K.box(x + o, X[k + 1] + o - 0.02, 9, TOP, z - 0.27, z, flags[(k * 2 + r) % 3]); m.castShadow = m.receiveShadow = false; N.add(m); });
    ledges.push(G); return [G, N]; },
  spots: [ // l1, l2, r1, r2 on the ledge's flags; l3 and r3 on the hall's own
    { id: 'l1', at: [-2.0, TOP, 13.8], room: [0.7, 0.75, 0.3], w: 32, h: 27 }, { id: 'l2', at: [-0.98, TOP, 13.8], room: [0.7, 0.75, 0.3], w: 32, h: 27 }, { id: 'l3', px: [80, 138], w: 26, h: 24 },
    { id: 'r1', at: [0.98, TOP, 13.8], room: [0.7, 0.75, 0.3], w: 32, h: 27 }, { id: 'r2', at: [2.0, TOP, 13.8], room: [0.7, 0.75, 0.3], w: 32, h: 27 }, { id: 'r3', px: [220, 138], w: 26, h: 24 } ] });
for (const s of P3.seats[VID]) if (s.id === 'mite-0') { const way = s.path; s.path = (t) => { const p = way(t); return { ...p, at: [-5.4 + (p.at[0] + 5.4) * 0.6, p.at[1], p.at[2] + 0.45] }; }; } // a little shorter and further back, clear of the prop at the far left and of who stands on the ledge
const choose = P3.choose; P3.choose = (a) => { const show = choose(a); for (const g of a.vid === VID ? ledges : []) g.visible = !globalThis.SP_PHONE; return show; }; // after choose(), which lays the flags the first time; the upright shot looks over the ledge
}

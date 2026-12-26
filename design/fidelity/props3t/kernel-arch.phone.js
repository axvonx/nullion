// The upright phone's shot of the signal gantry (see phone.js for the words used here): the approved standpoint and direction, moved a hand's breadth to stand before the middle lens, the lens lengthened until the name fills the
// width: the nameboard on top, the three lenses under it, the floor before the gantry as the stage.
P3PHONE.views['kernel-arch'] = {
  cam: { ex: -2.3, eye: 2.2, ez: -10, f: 243, vx: 98, vy: 160, fall: { ex: -2.3, ez: -4, f: 152, vx: 98, vy: 160, from: 0.82 } },
  dress: ({ THREE, scene }) => [P3PHONE.behind(THREE, scene, { at: -6 })],
  spots: [{ id: 'l1', px: [44, 249], w: 56, h: 33 }, { id: 'r1', px: [150, 249], w: 56, h: 33 }, { id: 'l2', px: [44, 288], w: 58, h: 36 }, { id: 'r2', px: [150, 288], w: 58, h: 36 }],
  seats: { stage: { px: [44, 206], floor: 0.02, yaw: 12, scale: 0.98 }, green: { px: [150, 206], yaw: -8, scale: 0.94 } },
};

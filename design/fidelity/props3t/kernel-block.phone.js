// The upright phone's shot of the ore hall (see phone.js for the words used here): from just under the gantry, level, past the tank to the sign and the three lanes above it; the bay floor is the stage, and the staging before the hopper is hidden (kernel-block.play.js).
P3PHONE.views['kernel-block'] = {
  cam: { ex: -5.7, eye: 5.35, ez: -5.65, f: 211, vx: 97, vy: 92, fall: { ex: -5.7, ez: 0.95, f: 132, vx: 97, vy: 92, from: 0.75 } },
  dress: ({ THREE, scene }) => [P3PHONE.behind(THREE, scene, { at: -6, hide: (b) => b.y1 > 1 && b.z1 < 1 && b.z0 > -5 })],
  spots: [{ id: 'l1', px: [46, 222], w: 52, h: 34 }, { id: 'r1', px: [148, 222], w: 52, h: 34 }, { id: 'l2', px: [46, 272], w: 58, h: 38 }, { id: 'r2', px: [148, 272], w: 58, h: 38 }],
  seats: { tank: { px: [54, 168], yaw: 14, scale: 1.24 }, sign: { px: [142, 168], yaw: -14, scale: 1.24 } },
};

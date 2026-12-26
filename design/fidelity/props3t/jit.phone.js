// The upright phone's shot of the foundry (see phone.js for the words used here): from the same standpoint, turned a little to the furnace: the name on its girder, the fire, the ladle and its stream, and the sand as the stage.
P3PHONE.views.jit = {
  cam: { ex: 1.56, eye: 1.8, ez: -5.37, yaw: -10, f: 153, vx: 97, vy: 146, fall: { ex: 1.2, ez: -3.3, f: 118, vx: 97, vy: 146 } },
  dress: ({ THREE, scene }) => [P3PHONE.behind(THREE, scene, { at: -4, hide: (b) => b.z1 < -1.6 && b.z0 > -9 })],
  spots: [{ id: 'l1', px: [46, 222], w: 58, h: 36 }, { id: 'r1', px: [148, 222], w: 58, h: 36 }, { id: 'l2', px: [46, 274], w: 64, h: 40 }, { id: 'r2', px: [150, 274], w: 64, h: 40 }],
  seats: { right: { px: [160, 180], floor: 0, yaw: -10, scale: 0.6 } },
};

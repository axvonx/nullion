// The upright phone's shot of the switch wall (see phone.js for the words used here): straight on as approved, from a step further back and twice as high, so that the walkway opens up: the name and the whole valve with its
// wheel above, the pipes crossing between them, the gutter with its ledge, and the grating as the stage. The props stand on the walkway here, before the gutter.
P3PHONE.views['bus-fabric'] = {
  cam: { ex: 0, eye: 3.4, ez: -6.9, f: 227, vx: 73, vy: 106, fall: { ex: 0, ez: -1.5, f: 142, vx: 73, vy: 106 } },
  dress: ({ THREE, scene }) => [P3PHONE.behind(THREE, scene, { at: -1 })],
  spots: [{ id: 'l1', px: [44, 233], w: 56, h: 32 }, { id: 'r1', px: [150, 233], w: 56, h: 32 }, { id: 'l2', px: [44, 283], w: 58, h: 38 }, { id: 'r2', px: [150, 283], w: 58, h: 38 }],
  seats: { name: { px: [44, 188], yaw: 8, scale: 1 }, valve: { px: [147, 188], yaw: -8, scale: 1 } },
};

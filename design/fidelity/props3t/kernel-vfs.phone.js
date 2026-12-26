// The upright phone's shot of the shaft station (see phone.js for the words used here): the approved direction and distance, the eye raised to 2.9 m so that the plates beside the track open up (at 1.6 m the rails fill the
// whole foot of the picture and a critter would stand in them): the switchboard's three lamps and the whole name on top, the green drift at the end of the track, the fan of rails in the middle.
P3PHONE.views['kernel-vfs'] = {
  cam: { ex: 0, eye: 2.9, ez: -6.22, f: 195, vx: 93, vy: 94, fall: { ex: 0, ez: -2.5, f: 122, vx: 93, vy: 94, from: 0.82 } },
  dress: ({ THREE, scene }) => [P3PHONE.behind(THREE, scene, { at: -6, hide: (b) => b.y1 > 0.3 && b.z1 < -3 && b.z0 > -5 })],
  spots: [{ id: 'l1', px: [30, 214], w: 48, h: 31 }, { id: 'r1', px: [162, 214], w: 48, h: 31 }, { id: 'l2', px: [26, 260], w: 46, h: 36 }, { id: 'r2', px: [166, 260], w: 46, h: 36 }],
  seats: { left: { px: [35, 166], yaw: 12, scale: 0.78 }, right: { px: [156, 166], yaw: -10, scale: 0.78 } },
};

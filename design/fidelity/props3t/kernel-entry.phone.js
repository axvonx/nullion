// The upright phone's shot of the shaft's bank (see phone.js for the words used here): the approved standpoint and direction, the lens moved to the left and up: the whole name on its beam, the cage under it in the middle
// with its gate, its lamp and the drop, the signaller's cabin at the left, and the planks before the barrier as the stage.
P3PHONE.views['kernel-entry'] = {
  cam: { ex: 0, eye: 1.7, ez: -7, f: 264, vx: 109, vy: 122, fall: { ex: 0, ez: -2.8, f: 165, vx: 109, vy: 122, from: 0.72 } },
  dress: ({ THREE, scene }) => { const g = new THREE.Group(), lamp = new THREE.PointLight(0xffa060, 7, 10, 1.6); lamp.position.set(0, 2.6, 2.6); g.add(lamp); return [g, P3PHONE.behind(THREE, scene, { at: -3 })]; }, // the lamps' light, carried on to the floor in front
  spots: [{ id: 'l1', px: [44, 228], w: 56, h: 33 }, { id: 'r1', px: [148, 228], w: 56, h: 33 }, { id: 'l2', px: [44, 277], w: 58, h: 37 }, { id: 'r2', px: [150, 277], w: 58, h: 37 }],
  seats: { leg: { px: [44, 181], yaw: 10, scale: 0.64 }, right: { px: [150, 181], yaw: -8, scale: 0.7 } },
};

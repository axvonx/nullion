// Kernel block layer's critters in 3D: the Syscall Clerks on the bay floor under the chutes, and about one day in three the
// hooded courier, hopping from the floor up onto the pressure tank's plinth and back (kernel-block/z4-3t). The camera looks
// down from the gantry far above, so they are built larger (1.55, about 1.2 m) to read in the frame.
{
const { walk, hop, register } = P3Syscall;
register('kernel-block', 'kernel-block/z4-3t', {
  scale: 1.55,
  clerks: [
    walk([[-6.4, 8.4, 1.2], [-3.4, 8.4, 1.0]], { phase: 0, speed: 1.05 }),
    walk([[-4.6, 10.4, 1.0], [-1.6, 10.4, 1.2]], { phase: 4.3, speed: 1.05 }),
    walk([[-7.4, 12.6, 1.0], [-4.2, 12.6, 1.0]], { phase: 8.1, speed: 1.05 }),
  ],
  courier: hop([{ at: [-7.9, 0, 10.0], rest: 1 }, { at: [-9.4, 0.6, 9.75], rest: 3 }], { phase: 1, arc: 0.6, dur: 0.9 }),
  labels: { clerks: ['the bay floor near the hopper’s foot', 'the middle of the bay floor', 'the far floor before the bunker'], courier: 'from the floor up onto the tank’s plinth, where it mostly sits' },
});
}

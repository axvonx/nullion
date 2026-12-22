// Kernel VFS's critters in 3D: the Syscall Clerks on the plates either side of the tracks, and about one day in three the
// hooded courier, hopping from the floor to the clerk's desk and back (kernel-vfs/z4-3t).
{
const { walk, hop, register } = P3Syscall;
register('kernel-vfs', 'kernel-vfs/z4-3t', {
  scale: 0.95,
  clerks: [
    walk([[-3.3, 1.45, 1.2], [-1.6, 1.45, 1.0]], { phase: 0 }),
    walk([[1.8, 1.2, 1.0], [2.75, 1.2, 1.2]], { phase: 4.6 }),
    walk([[2.2, 2.45, 1.0], [3.4, 2.45, 1.0]], { phase: 8.3 }),
  ],
  courier: hop([{ at: [5.2, 0, 3.1], rest: 1 }, { at: [4.45, 0.85, 4.12], rest: 3 }], { phase: 2, arc: 0.25, dur: 0.9 }),
  labels: { clerks: ['the plates left of the tracks', 'the near plates right of the points lever', 'the plates before the desk'], courier: 'from the floor up onto the clerk’s desk, where it mostly sits' },
});
}

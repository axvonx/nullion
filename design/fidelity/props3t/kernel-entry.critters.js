// Kernel entry's critters in 3D: the Syscall Clerks and, about one day in three, the hooded courier, on the bank floor before
// the collar (kernel-entry/z3t). No ledge in the set takes the courier (the kerbs sit under the swinging barrier leaves, the
// signal cabin's plinth leaves 0.2 m before its glass), so it hops from spot to spot on the floor and sits there. The barrier
// leaves swing forward to z 2.45 at x +-2, so nothing walks there.
{
const { walk, hop, register } = P3Syscall;
register('kernel-entry', 'kernel-entry/z3t', {
  scale: 0.88,
  clerks: [
    walk([[-4.6, 1.75, 1.2], [-3.4, 1.75, 1.0]], { phase: 0 }),
    walk([[-0.4, 1.75, 1.0], [1.35, 1.75, 1.2]], { phase: 4.3 }),
    walk([[-5.8, 3.85, 1.0], [-4.2, 3.85, 1.2]], { phase: 8.1 }),
  ],
  courier: hop([{ at: [-3.6, 0, 2.75], rest: 2 }, { at: [-2.75, 0, 2.75], rest: 3 }, { at: [-2.9, 0, 3.1], rest: 2 }, { at: [-2.75, 0, 2.75], rest: 1 }], { phase: 1 }),
  labels: { clerks: ['the near floor, left of the headframe leg', 'the near floor before the apron', 'the floor before the signal cabin'], courier: 'hopping between spots left of the swinging barrier, sitting at each' },
});
}

# The key keeper

id: b6-r1-key-ring-1 · tag: SPINLOCK · kind: critter · rarity: common · status: preliminary

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
Hands its one key to one top at a time, while the others spin where they stand until it is their turn.

> A thread waiting for a spinlock stays on the processor and loops until the lock is free instead of going to sleep.

## Sightings
- kernel · cast:b6-r1-key-ring-1
- kernel-sched · cast:b6-r1-key-ring-1
- kernel-arch · cast:b6-r1-key-ring-1
- drivers · cast:b6-r1-key-ring-1
- me-minix-kern · cast:b6-r1-key-ring-1

## Rumour
somewhere two tops are spinning and going nowhere

## See also
- tortoise-kernel-sched

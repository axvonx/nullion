# The stuck pair

id: sch-tongs-kernel-sched · tag: DEADLOCK · kind: critter · rarity: rare · status: preliminary

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
Two workers each grip what the other needs and stay locked until one is removed from outside.

> A deadlock needs four conditions at once: mutual exclusion, hold and wait, no preemption and a circular wait.

## Sightings
- runtime · cast:sch-tongs-kernel-sched
- kernel · cast:sch-tongs-kernel-sched
- kernel-entry · cast:sch-tongs-kernel-sched
- kernel-vfs · cast:sch-tongs-kernel-sched
- kernel-sched · cast:sch-tongs-kernel-sched
- kernel-arch · cast:sch-tongs-kernel-sched

## Bugs
Both report that the other one started it.

## Rumour
two parties, each waiting politely for ever

## See also
- one-key-runtime
- b6-r1-key-ring-1

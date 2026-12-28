# Stalemates

id: sch-tongs-kernel-sched · tag: DEADLOCK · kind: critter · rarity: rare · status: preliminary

also: stuck pair · term: deadlock

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
Two workers each grip what the other needs, and neither lets go until one is taken away.

> A deadlock needs four things at once: exclusive use, holding while waiting, no taking back and a circle of waits.
[Deadlock, Wikipedia](https://en.wikipedia.org/wiki/Deadlock_(computer_science))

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

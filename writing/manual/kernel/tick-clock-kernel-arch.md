# Timer tick

id: tick-clock-kernel-arch · tag: TICK · kind: critter · rarity: common · status: preliminary

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
Rings at a steady beat to call the processor back, and dozes off when there is nothing to call it for.

> A periodic timer interrupt returns control to the kernel, and a tickless kernel can stop it on an idle processor.

## Sightings
- kernel · cast:tick-clock-kernel-arch
- kernel-sched · cast:tick-clock-kernel-arch
- kernel-arch · cast:tick-clock-kernel-arch
- firmware · cast:tick-clock-kernel-arch
- me-minix-kern · cast:tick-clock-kernel-arch

## Rumour
an alarm clock that sometimes lets itself sleep

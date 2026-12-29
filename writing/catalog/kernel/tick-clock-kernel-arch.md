# Ticktator

id: tick-clock-kernel-arch · tag: TICK · kind: critter · rarity: common · status: preliminary

also: Timer tick · term: timer tick

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
Rings at a steady beat to call the processor back, and dozes off when there is nothing to call it for.

> A regular timer interrupt hands control back to the kernel, and Linux can leave it out while a processor is idle.
[Reducing ticks, Linux kernel](https://docs.kernel.org/timers/no_hz.html)

## Sightings
- kernel · cast:tick-clock-kernel-arch
- kernel-sched · cast:tick-clock-kernel-arch
- kernel-arch · cast:tick-clock-kernel-arch
- firmware · cast:tick-clock-kernel-arch
- me-minix-kern · cast:tick-clock-kernel-arch

## Bugs
Takes full credit for the time.

## Rumour
an alarm clock that sometimes lets itself sleep

# Carousend

id: dr-ringbuf · tag: DESCRIPTOR(6) · kind: prop · rarity: common · status: preliminary

also: Descriptor Carousel · term: descriptor ring

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
A round frame of eight trays that carries packets past a gate and comes back for more.

> A network card has queues of descriptors, and one card may have several so that processors can share the work.
[Scaling, Linux kernel](https://docs.kernel.org/networking/scaling.html)

## Sightings
- drivers · cast:dr-ringbuf

## Bugs
Drops whatever arrives while every tray is taken.

## Rumour
eight trays, always coming round again

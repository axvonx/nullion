# Interloader

id: cuckoo-linker · tag: LD-PRELOAD · kind: critter · rarity: rare · status: preliminary

also: Preload cuckoo · term: LD_PRELOAD

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
Squeezes into the nest ahead of the others and takes the worm meant for the smaller chick.

> On Linux, libraries named in LD_PRELOAD load ahead of others, so their functions answer in place of later ones with the same name.
[ld.so(8), Linux manual](https://man7.org/linux/man-pages/man8/ld.so.8.html)

## Sightings
- libraries · cast:cuckoo-linker
- linker · cast:cuckoo-linker

## Takes after
Cuckoos, which lay their eggs in the nests of other birds.
<https://en.wikipedia.org/wiki/Common_cuckoo>

## Bugs
Calls the smaller chick a duplicate.

## Rumour
the big chick in the nest answers first

## See also
- two-trip-pigeon-linker
- card-bot-libraries

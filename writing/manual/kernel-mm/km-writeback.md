# Dirty Laundry

id: km-writeback · tag: WRITEBACK · kind: prop · rarity: common · status: preliminary

also: Writeback Hamper · term: writeback

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
A basket of changed pages raises a flag when it is time to carry them to the disk.

> A page changed in memory but not yet on disk is called dirty, and an fsync call makes sure it gets there.
[fsync(2), Linux manual](https://man7.org/linux/man-pages/man2/fsync.2.html)

## Sightings
- kernel-mm · cast:km-writeback

## Bugs
It is aired only at night.

## Rumour
the flag is up; mind the power cord

## See also
- km-pagecache
- kb-wbt
- hasty-disk-kernel-block

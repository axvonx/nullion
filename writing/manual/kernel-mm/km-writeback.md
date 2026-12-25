# Writeback Hamper

id: km-writeback · tag: WRITEBACK · kind: prop · rarity: common · status: preliminary

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
A laundry basket of changed pages raises a flag when it is time to carry them to the disk.

> A write usually lands in the page cache first and reaches the disk later, unless the program forces it with a call such as fsync.

## Sightings
- kernel-mm · cast:km-writeback

## Rumour
the flag is up; mind the power cord

## See also
- km-pagecache
- kb-wbt
- hasty-disk-kernel-block

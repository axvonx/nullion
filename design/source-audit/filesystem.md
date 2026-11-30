# Source audit: filesystem (Name a filesystem)

Status approved, 144 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## flash and embedded · ~6 in bank · 2 verified missing

Missing: LittleFS, SPIFFS

- ✓ wiki `Category:Flash file systems`: 14 entries, 11 already in the bank, 3 new, 79% of it already in the tiers. New: Flash file system, Transaction Safe FAT File System, Wear leveling
- ~ local `kernel/linux-src/fs/jffs2`: 32 entries, 0 already in the bank, 32 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: super, compr, xattr trusted, xattr, compr zlib, compr lzo, writev, erase, xattr user, Kconfig
- ~ local `kernel/linux-src/fs/ubifs`: 32 entries, 1 already in the bank, 31 new, 3% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: super, replay, log, tnc misc, lpt, auth, recovery, xattr, master, compress

## in-memory and pseudo · ~8 in bank · 1 verified missing

Missing: devtmpfs

- ~ local `kernel/linux-src/fs/proc`: 33 entries, 0 already in the bank, 33 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: namespaces, task nommu, thread self, util, task mmu, array, uptime, softirqs, Kconfig, root
- ~ local `kernel/linux-src/fs/sysfs`: 6 entries, 0 already in the bank, 6 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: group, mount, Kconfig, dir, symlink, file
- ~ local `kernel/linux-src/fs/configfs`: 7 entries, 0 already in the bank, 7 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: mount, Kconfig, dir, inode, symlink, file, item

## historic · ~7 in bank · 1 verified missing

Missing: Xenix fs

- ~ local `kernel/linux-src/fs/minix`: 9 entries, 0 already in the bank, 9 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: bitmap, itree common, Kconfig, dir, inode, itree v2, namei, file, itree v1
- ~ local `kernel/linux-src/fs/hpfs`: 14 entries, 0 already in the bank, 14 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: super, buffer, dnode, anode, Kconfig, alloc, dir, inode, namei, ea
- ~ local `kernel/linux-src/fs/affs`: 9 entries, 1 already in the bank, 8 new, 11% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: super, bitmap, Kconfig, dir, inode, namei, symlink, file

## on-disk general-purpose · ~24 in bank · 0 verified missing

- ✓ wiki `Category:Disk file systems`: 126 entries, 69 already in the bank, 57 new, 56% of it already in the tiers. New: Acronis Secure Zone, Allocation group, Amiga rigid disk block, Apple Disk Image, Apple Partition Map, BIOS boot partition, BSD disklabel, Captive NTFS, Cloop, CrossDOS
- ✓ local `kernel/linux-src/fs`: 151 entries, 60 already in the bank, 91 new, 39% of it already in the tiers. New: super, eventpoll, verity, bpf fs kfuncs, file table, notify, fs pin, crypto, buffer, splice
- ✓ local `refs/wikipedia-lists/Comparison_of_file_systems.links.txt`: 387 entries, 75 already in the bank, 312 new, 19% of it already in the tiers. New: Operating system, Linux, "classic" Mac OS, 4, 4, 6.3 filename, 8.3 filename, 86 DOS, AIX, ASCII

## read-only and archive · ~6 in bank · 0 verified missing

- ~ local `kernel/linux-src/fs/squashfs`: 26 entries, 0 already in the bank, 26 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: super, fragment, block, xattr, zstd wrapper, decompressor multi percpu, xz wrapper, decompressor multi, Kconfig, decompressor single
- ~ local `kernel/linux-src/fs/isofs`: 9 entries, 0 already in the bank, 9 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: joliet, util, compress, Kconfig, dir, inode, namei, rock, export
- ~ local `kernel/linux-src/fs/romfs`: 4 entries, 0 already in the bank, 4 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: super, storage, Kconfig, mmap nommu

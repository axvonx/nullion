# Source audit: filesystem (Name a filesystem)

Status approved, 101 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Virtual, pseudo and kernel-interface FS · ~25 in bank · 10 verified missing

Missing: cgroup, bpf, securityfs, selinuxfs, nsfs, pipefs, mqueue, rootfs, fusectl, binfmt_misc

- ~ local `kernel/linux-src/fs/kernfs`: 6 entries, 0 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: mount, Kconfig, dir, inode, symlink, file
- ~ local `kernel/linux-src/fs/proc`: 33 entries, 0 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: namespaces, task nommu, thread self, util, task mmu, array, uptime, softirqs, Kconfig, root
- ~ local `kernel/linux-src/fs/pstore`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: ftrace, Kconfig, platform, pmsg, zone, inode, ram, blk, ram core

## Networked, distributed and cluster FS · ~14 in bank · 8 verified missing

Missing: HDFS, BeeGFS, MooseFS, SSHFS, PVFS2, NCPFS, LizardFS, XtreemFS

- ✓ wiki `Category:Distributed file systems`: 59 entries, 10 already in the bank, 49 new; lists 3 of the missing (BeeGFS, LizardFS, XtreemFS). New: Alluxio, Amazon Elastic File System, Apache Hadoop, BeeGFS, BigCouch, Burst buffer, CRFS, CloudStore, Cloudant, Clustered file system
- ~ local `kernel/linux-src/fs/nfs`: 62 entries, 2 already in the bank, 60 new (shares almost nothing with the bank: probably not a list of this category). New: super, nfs4session, nfs4file, nfs3proc, nfs40proc, nfs42proc, nfs2xdr, nfs42xattr, fscache, nfs3super
- ~ github `torvalds/linux fs/ceph`: 34 entries, 1 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, acl, addr, cache, cache, caps, ceph frag, crypto, crypto, dir

## Historic Unix, workstation and other-OS disk FS · ~14 in bank · 6 verified missing

Missing: ODS-2, RT-11, CP/M file system, Amiga OFS, Acorn DFS, ProDOS

- ✓ local `refs/wikipedia-lists/List_of_file_systems.json`: a file (62917 bytes) naming 2 of the missing (CP/M file system, ProDOS): needs an extract regex to harvest
- ✓ url `https://en.wikipedia.org/wiki/List_of_file_systems`: HTTP 200, 342129 bytes, naming 3 of the missing (CP/M file system, Amiga OFS, ProDOS): needs fetching (fetch-references.py) and an extract

## Stacked, overlay and host-mount FS · ~10 in bank · 6 verified missing

Missing: AUFS, mergerfs, EncFS, gocryptfs, CryFS, Funionfs

- ~ local `kernel/linux-src/fs/overlayfs`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: super, util, Kconfig, xattrs, dir, readdir, inode, copy up, namei, export
- ~ local `kernel/linux-src/fs/ecryptfs`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: super, messaging, keystore, mmap, Kconfig, miscdev, debug, inode, main, kthread
- ~ github `torvalds/linux fs/fuse`: 31 entries, 1 already in the bank, 30 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, acl, args, backing, control, cuse, dax, dev, dev, dev uring

## Linux and BSD native local disk FS · ~9 in bank · 5 verified missing

Missing: ext, Reiser4, NOVA, PMFS, Tux3

- ✓ local `kernel/linux-src/fs`: 151 entries, 58 already in the bank, 93 new. New: super, eventpoll, verity, bpf fs kfuncs, file table, notify, fs pin, crypto, buffer, splice
- ✓ wiki `Category:Disk file systems`: 126 entries, 30 already in the bank, 96 new; lists 2 of the missing (Reiser4, Tux3). New: AXFS, Acronis Secure Zone, AdvFS, Advanced Disc Filing System, Allocation group, Amiga Fast File System, Amiga Old File System, Amiga rigid disk block, Apple Disk Image, Apple Partition Map
- ✓ github `torvalds/linux fs`: 154 entries, 58 already in the bank, 96 new. New: Kconfig, Kconfig.binfmt, aio, anon inodes, attr, backing file, bad inode, binfmt elf, binfmt elf fdpic, binfmt flat

## Commercial CoW, enterprise and research disk FS · ~5 in bank · 4 verified missing

Missing: VxFS, AdvFS, ACFS, NSS

- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_file_systems`: HTTP 200, 1957122 bytes, naming 3 of the missing (VxFS, AdvFS, NSS): needs fetching (fetch-references.py) and an extract
- ~ github `openzfs/zfs module/zfs`: 148 entries, 0 already in the bank, 148 new (shares almost nothing with the bank: probably not a list of this category). New: THIRDPARTYLICENSE.cityhash, THIRDPARTYLICENSE.cityhash.descrip, abd, aggsum, arc, blake3 zfs, blkptr, bplist, bpobj, bptree
- ✗ local `src/illumos-gate/usr/src/uts/common/fs`: no such path under ~/nullion-corpora

## Flash, embedded and raw-media FS · ~5 in bank · 4 verified missing

Missing: YAFFS, LittleFS, SPIFFS, LogFS

- ~ local `kernel/linux-src/fs/ubifs`: 32 entries, 1 already in the bank, 31 new (shares almost nothing with the bank: probably not a list of this category). New: super, replay, log, tnc misc, lpt, auth, recovery, xattr, master, compress
- ~ local `kernel/linux-src/fs/jffs2`: 32 entries, 0 already in the bank, 32 new (shares almost nothing with the bank: probably not a list of this category). New: super, compr, xattr trusted, xattr, compr zlib, compr lzo, writev, erase, xattr user, Kconfig
- ~ github `torvalds/linux fs/f2fs`: 32 entries, 2 already in the bank, 30 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, acl, acl, cache, cache, checkpoint, compress, data, debug, dir

## Microsoft, DOS and OS/2 disk FS · ~7 in bank · 2 verified missing

Missing: FAT12, WinFS

- ~ local `kernel/linux-src/fs/fat`: 11 entries, 1 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: namei msdos, namei vfat, fat test, fatent, Kconfig, dir, inode, cache, file, misc
- ~ local `kernel/linux-src/fs/exfat`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: super, balloc, nls, fatent, Kconfig, dir, inode, namei, cache, file
- ✓ github `reactos/reactos drivers/filesystems`: 13 entries, 6 already in the bank, 7 new. New: CMakeLists, fastfat, fs rec, msfs, mup, npfs, vfatfs

## Apple classic and modern disk FS · ~4 in bank · 2 verified missing

Missing: HFSX, ProDOS

- ✓ url `https://en.wikipedia.org/wiki/Hierarchical_File_System`: HTTP 200, 57054 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_file_systems`: HTTP 200, 1957122 bytes, naming 2 of the missing (HFSX, ProDOS): needs fetching (fetch-references.py) and an extract

## Optical, archive and read-only image FS · ~8 in bank · 2 verified missing

Missing: Joliet, Rock Ridge

- ✗ wiki `Category:Optical disc file systems`: no such category in the local index
- ~ local `kernel/linux-src/fs/isofs`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Joliet). New: joliet, util, compress, Kconfig, dir, inode, namei, rock, export
- ~ local `kernel/linux-src/fs/squashfs`: 26 entries, 0 already in the bank, 26 new (shares almost nothing with the bank: probably not a list of this category). New: super, fragment, block, xattr, zstd wrapper, decompressor multi percpu, xz wrapper, decompressor multi, Kconfig, decompressor single

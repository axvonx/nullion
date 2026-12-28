# Scope: Name a filesystem
id: filesystem · by: claude (draft: the owner may veto any line)

A named file system implementation that stores or serves a file hierarchy on a local disk, in flash, or in memory, on any Unix-like or other OS: Linux, the BSDs, macOS, Solaris/illumos, historic Unix, and mainstream desktop and server systems. The name is the implementation (ext4, ReiserFS, spufs), not a tool that works on it or a mount option.

## Sub-kinds
- on-disk general-purpose: ext4, XFS, Btrfs, ZFS, APFS, HFS+, UFS/FFS, NTFS, JFS, ReiserFS
- flash and embedded: JFFS2, UBIFS, YAFFS, F2FS, LittleFS
- read-only and archive: SquashFS, CramFS, ISO 9660
- in-memory and pseudo: tmpfs, ramfs, procfs, sysfs, devtmpfs, configfs, debugfs, spufs
- historic: Minix FS, HPFS, Amiga FFS, Acorn ADFS, classic MFS, Xenix fs

## Main sources
- List of file systems: Wikipedia list including flash and embedded file systems (392 names new to the bank)
- Comparison of file systems: Wikipedia comparison table of file system implementations (337 names new to the bank)
- Disk file systems: Wikipedia category of disk-based file system implementations (81 names new to the bank)
- Flash file systems: Wikipedia category of flash-based file systems (6 names new to the bank)

## In
- Current and historic implementations, including ones only the Linux or BSD kernel sources or Wikipedia's comparison list still record.
- In-memory and pseudo filesystems that the kernel mounts as a file tree (procfs, sysfs, spufs).
- Flash-based filesystems, and read-only or compressed images when they are a filesystem implementation.
- Filesystems by their implementation name, as people say them (ext4, NTFS, ZFS).
- Network and distributed filesystems: NFS, SMB/CIFS, AFS, Ceph, Lustre, GlusterFS, HDFS. (owner, 2026-12-27)

## Out
- Tools that create, check or repair a filesystem: mkfs, fsck, e2fsprogs, tune2fs, zdb.
- Stacking and union layers that sit on top of another filesystem: overlayfs, aufs, unionfs, FUSE.
- Block and volume layers beneath a filesystem: LVM, RAID, dm-crypt, ZFS pools as storage, device-mapper.
- Kernel-internal interfaces: VFS, dentry, inode, and the mount(8) and fstab options.
- Driver module names and mount-option strings (vfat.ko, noatime).
- Archive and container formats that are not mounted as filesystems: tar, zip, cpio.
- File managers, desktop search and indexers.

## Examples
- off-by-one: ext4, FAT, NTFS, HFS+, UFS
- npe: ZFS, XFS, Btrfs, APFS, JFS
- leak: tmpfs, procfs, sysfs, devtmpfs, ramfs
- race: ReiserFS, JFFS2, UBIFS, F2FS, YAFFS
- heisenbug: spufs, configfs, debugfs, Minix FS, LittleFS

# Scoring: filesystem (Name a filesystem)

251 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 26 (10%) | 27 | 0 |
| leak | 19 (8%) | 18 | 0 |
| race | 14 (6%) | 14 | 0 |
| heisenbug | 191 (76%) | 191 | 0 |

Same tier as today: 250/251 (100%).

## Off-by-one (1)

NTFS 4.7 [6748c 4188q 44f 0s 446p]

## Null pointer exception (26)

FAT32 4.4 [0c 661q 0f 0s 112p], ext4 4.0 [5414c 2290q 0f 0s 444p], ext 3.9 [710c 0q 0f 0s 0p], NFS 3.5 [4757c 290q 0f 0s 0p], FAT16 3.3 [0c 62q 0f 0s 24p], ext3 3.3 [909c 691q 0f 0s 34p], ext2 3.0 [1090c 241q 0f 0s 71p], Extended file system 3.0 [0c 0q 0f 0s 6p], exFAT 3.0 [6042c 252q 0f 0s 73p], XFS 3.0 [3007c 0q 0f 0s 0p], ZFS 2.8 [7082c 27q 0f 0s 212p], procfs 2.8 [662c 1688q 0f 0s 31p], APFS 2.7 [3430c 112q 0f 0s 250p], CIFS 2.5 [7453c 1615q 1f 0s 64p], tmpfs 2.5 [846c 421q 0f 0s 203p], ISO 9660 2.5 [3270c 36q 0f 0s 11p], Btrfs 2.4 [7973c 1540q 0f 0s 771p], Ceph 2.3 [2890c 826q 17f 0s 339p], HFS 2.2 [527c 0q 0f 0s 0p], UFS 2.1 [1199c 9q 0f 0s 11p], sysfs 2.1 [438c 409q 0f 0s 31p], EFS 2.1 [14c 0q 0f 0s 0p], OverlayFS 2.0 [1403c 177q 0f 0s 91p], HFS+ 2.0 [1586c 252q 2f 0s 64p], devfs 2.0 [0c 0q 0f 0s 6p], DFS 2.0* [0c 0q 0f 0s 0p]

## Memory leak (19)

ReiserFS 2.0 [2023c 47q 1f 0s 0p], GlusterFS 1.9 [483c 631q 17f 5273s 27p], ReFS 1.9 [5203c 231q 1f 0s 0p], Minix FS 1.8 [308c 269q 0f 0s 0p], SquashFS 1.8 [1665c 155q 0f 0s 50p], initramfs 1.8 [0c 659q 0f 0s 157p], unionfs 1.6 [470c 53q 21f 380s 5p], Lustre 1.6 [1390c 80q 4f 0s 0p], autofs 1.5 [0c 303q 24f 0s 8p], eCryptfs 1.4 [251c 241q 0f 0s 6p], CephFS 1.4 [0c 49q 0f 0s 38p], VMFS 1.4 [0c 43q 0f 0s 12p], LittleFS 1.4 [0c 0q 2f 7070s 7p], bcachefs 1.3 [1732c 5q 1f 0s 312p], SPIFFS 1.3 [0c 68q 0f 0s 5p], UBIFS 1.0 [487c 83q 0f 0s 4p], JFFS2 1.0 [413c 34q 0f 0s 3p], mqueue 0.8 [0c 48q 0f 0s 0p], OCFS2 0.6 [197c 65q 0f 0s 4p]

## Race condition (14)

ramfs 1.8 [0c 0q 1f 15s 21p], UDF 1.7 [1558c 0q 0f 0s 0p], LFS 1.4 [0c 0q 0f 2902s 0p], F2FS 1.4 [1322c 28q 0f 0s 20p], HPFS 1.4 [695c 0q 15f 0s 18p], GFS2 1.2 [626c 26q 0f 0s 0p], virtiofs 1.2 [0c 1q 0f 0s 33p], 9P 1.1 [2171c 0q 4f 0s 13p], WinFS 0.9 [1344c 0q 0f 0s 36p], EROFS 0.9 [864c 0q 0f 0s 19p], cgroup2 0.9 [0c 0q 0f 0s 24p], Fossil 0.8 [198c 0q 37f 0s 0p], BeFS 0.7 [338c 0q 0f 1286s 15p], binfmt_misc 0.5 [590c 0q 0f 0s 48p]

## Heisenbug (191)

JFS 1.9 [594c 0q 0f 0s 5p], Joliet 1.8 [0c 0q 0f 0s 0p], HAMMER 1.7 [676c 0q 2f 0s 0p], VxFS 1.7 [221c 0q 0f 0s 2p], linsysfs 1.6 [0c 0q 0f 0s 0p], MFS 1.6 [222c 0q 0f 0s 3p], ROMFS 1.6 [153c 0q 0f 0s 3p], Non-Volatile File System 1.5 [24c 0q 0f 0s 0p], devtmpfs 1.5 [0c 0q 0f 0s 5p], devpts 1.5 [0c 0q 0f 0s 2p], AFS 1.5 [797c 0q 0f 0s 8p], WAFL 1.5 [230c 0q 0f 0s 6p], ptyfs 1.4 [0c 0q 0f 0s 0p], High Sierra File System (HSF) 1.4 [0c 0q 0f 0s 0p], SysV fs 1.4 [0c 0q 0f 0s 1p], NXFFS 1.4 [0c 0q 0f 0s 0p], kernfs 1.3 [12c 0q 0f 0s 1p], ntfs3 1.3 [0c 0q 0f 0s 15p], CP/M file system 1.3 [0c 0q 0f 0s 2p], Boot File System 1.3 [0c 0q 0f 0s 0p], QFS 1.3 [263c 0q 0f 0s 0p], HAMMER2 1.3 [0c 0q 2f 0s 15p], CHFS 1.2 [34c 0q 1f 0s 0p], JFS2 1.2 [0c 0q 0f 0s 0p], Version 7 Unix file system 1.2 [0c 0q 0f 0s 0p], NetWare File System 1.2 [150c 0q 0f 0s 0p], FATX 1.2 [0c 0q 1f 0s 1p], Fxfs 1.2 [0c 0q 0f 0s 1p], BPFS 1.2 [0c 0q 0f 0s 0p], PFS 1.1 [0c 0q 0f 0s 0p], echfs 1.1 [0c 0q 1f 171s 0p], NWFS 1.1 [0c 0q 0f 0s 0p], JFFS 1.1 [0c 0q 0f 0s 3p], cramfs 1.1 [318c 0q 10f 47s 3p], CDDA 1.1 [0c 5q 0f 0s 0p], Live File System 1.1 [0c 0q 0f 0s 0p], UVFAT 1.0 [0c 0q 0f 0s 0p], linprocfs 1.0 [0c 0q 0f 0s 0p], Coda 1.0 [118c 0q 0f 0s 0p], Reiser4 1.0 [504c 0q 0f 0s 8p], GPFS 1.0 [700c 0q 0f 0s 10p], mntfs 1.0* [0c 0q 0f 0s 0p], JXFS 1.0 [0c 0q 0f 0s 0p], securityfs 1.0 [0c 0q 0f 0s 1p], dosFs 1.0* [0c 0q 0f 0s 0p], lofs 1.0 [0c 0q 0f 0s 8p], Linear Tape File System 1.0 [0c 0q 0f 0s 15p], QNX4 0.9 [33c 0q 0f 0s 3p], Coffee 0.9 [0c 0q 1f 0s 0p], Veritas Cluster File System 0.9 [11c 0q 0f 0s 0p], vboxsf 0.9 [0c 0q 0f 0s 0p], debugfs 0.9 [146c 0q 1f 0s 9p], Apple DOS 0.9 [0c 0q 0f 0s 0p], QNX6 0.9 [0c 0q 0f 0s 2p], Log-structured File System (BSD) 0.9 [94c 0q 0f 0s 0p], sharefs 0.9 [0c 0q 0f 0s 0p], SSDFS 0.9 [0c 0q 0f 0s 1p], PMFS 0.9 [0c 0q 0f 0s 0p], Smart File System 0.9 [49c 0q 0f 0s 1p], bindfs 0.9 [0c 0q 19f 0s 2p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

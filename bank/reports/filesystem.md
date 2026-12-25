# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## filesystem

14 candidates; 12 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ext ⚠ counts said off-by-one | 474 | 52 | 149 | 1.00 | race | judge (override) | race | — |
| NSS ⚠ counts said off-by-one | 8 | 56 | 116 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| PFS ⚠ counts said off-by-one | 388 | 307 | 654 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| QFS ⚠ counts said npe | 1 | 28 | 114 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| OCFS ⚠ counts said npe | 2 | 35 | 19 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| High Throughput File System | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| SkyFS | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| TrueFFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JFS2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nasan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Veritas Cluster File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oracle ACFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliance Nitro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xsan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ext (counts said off-by-one, now race), NSS (counts said off-by-one, now heisenbug), PFS (counts said off-by-one, now heisenbug), OCFS (counts said npe, now heisenbug), QFS (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 9p, adfs, advfs, affs, afs, amiga old file system, apfs, atheos file system, autofs, axfs, bcachefs, befs, bindfs, boot file system, btrfs, cdda, ceph, cephfs, chfs, chiron fs, cifs, cms file system, cms shared file system, coda, configfs, cp/m file system, cramfs, ctfs, dcfs, debugfs, devfs, devpts, disc filing system, dlmfs, doorfs, ecryptfs, efivarfs, efs, episode filesystem, erofs, exfat, exofs, ext2, ext3, ext4, f2fs, fat16, fat32, fatx, fdescfs, files-11, fossil, fusion-io nvmfs, gfs2, glusterfs, gpfs, hammer, hammer2, hfs, hfs+, hierarchical file system, hostfs, hpfs, hugetlbfs, iso 9660, jffs, jffs2, jfs, kernfs, live file system, lofs, log-structured file system (bsd), logfs, logic file system, lustre, mfs, minix fs, mntfs, multiversion file system, namefs, netware file system, next3, nfs, nilfs2, non-volatile file system, nova, ntfs, ntfs3, nullfs, objfs, ocfs2, omfs, openprom fs, orangefs, overlayfs, packagefs, portfs, procfs, pstore, ptyfs, qnx4, qnx6, ramfs, refs, reiser4, reiserfs, resctrl, romfs, rubberhose, sfs, sharefs, smart file system, sockfs, spufs, squashfs, stegfs, sysfs, sysv bfs, tapefs, tarfs, tfat, tivo media file system, tmpfs, tracefs, tux3, ubifs, udf, ufs, umsdos, unionfs, uvfat, v7fs, vboxsf, virtiofs, vmfs, vxfs, wafl, websearchfs, winfs, xfs, xiafs, yaffs, zfs, zonefs

## Re-source report

2026-11-30 18:30 UTC, scripts/bank/resource.py (pipeline v1, 10859a3+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 144 -> 155 (11 added). Scope: existing.
- Head recall (probe of 55): 51 -> 51 playable. Still missed (no source names them; add by hand if they belong): LittleFS, SPIFFS, devtmpfs, Xenix fs.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Free special-purpose file systems, Category:Special-purpose file systems. Note: hand-added plan sources not harvested before: Category:Free special-purpose file systems, Category:Special-purpose file systems.
- Cost: 7 calls, 43,869 tokens in, 59,470 out; 201 s wall (memory 55s, pipeline 93s, names 40s, precision 13s).

### Added, by tier

- **Race condition** (2): QFS, TrueFFS
- **Heisenbug** (9): Reliance Nitro, Xsan, High Throughput File System, JFS2, Nasan, Veritas Cluster File System, OCFS, Oracle ACFS, SkyFS

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (10): ext, ext3cow, FLEX file system, OS-9 RBF, Amiga OFS, NSS, PFS, Reliance, High Sierra File System (HSF), Episode.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/filesystem.md: 23.
- Left for you in the Inbox: 9.

### 2026-12-01 03:15 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): LTFS, Soup.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/filesystem.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Apple DOS, Apple SOS, Atari DOS, GEMDOS, LittleFS, Microsoft Standalone Disk BASIC-80, NWFS, ProDOS, RT-11, Reliance Edge, SPIFFS, Version 6 Unix file system, Version 7 Unix file system, WBFS, MicroDOS file system, Reliance Assure, Reliance Velocity, SpadFS.
- Folded into an existing answer as an alias (6): MINIX V1 FS -> Minix FS, MINIX V2 FS -> Minix FS, MINIX V3 FS -> Minix FS, NTFS-3G -> NTFS, FAT16B -> FAT16, FAT32X -> FAT32.
- Rejected to design/inbox-rejected/filesystem.md: 35.
- Left for you in the Inbox: 28 (27 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 2/4; flagged (stayed in the Inbox): LFS (Ambiguous bare acronym with no source line; Wikipedia only has a disambiguation page. Could mean Log-structured File System (a design/paper, also Sprite LFS) or Linux From Scratch; not a clearly named implementation, so unsure it is a distinct answer.); specfs (No source line, kept from memory. specfs is a BSD/SVR4 kernel-internal vnode layer for device special files, not a mountable file system implementation; falls under kernel-internal interfaces.))

- Accepted into their suggested tiers as (auto), no source names them (2): DECtape, IBM SFS.
- Folded into an existing answer as an alias (1): JFS1 -> JFS.
- Rejected to design/inbox-rejected/filesystem.md: 16.
- Left for you in the Inbox: 27 (26 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): LFS, DFS, Joliet, Microsoft Standalone Disk BASIC-86, Extended file system, Novell Storage Services, Professional File System.
- Folded into an existing answer as an alias (3): Files-11 ODS-1 -> Files-11, Files-11 ODS-2 -> Files-11, Files-11 ODS-5 -> Files-11.
- Rejected to design/inbox-rejected/filesystem.md: 5.
- Left for you in the Inbox: 25 (24 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:58 UTC (Sonnet; its 17 unsure to Opus, which answered 15; precision check 6/10, second sample 1/3; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): StorNext File System (Listed in List of file systems, but StorNext (SNFS) is a SAN shared-disk clustered/distributed file system; out of scope as network/distributed.); PolyServe File System (Listed in comparison, but PSFS is a clustered shared-disk file system; borderline distributed/cluster. Still, it is a local-disk shared-storage implementation... treated as cluster FS, out of scope.); RFS (No source line; ambiguous name (Remote File Sharing is a network FS, out of scope; also Resident File System/others). Unsure it names an in-scope local filesystem.); Blue Whale Clustered file system (Listed in List of file systems and has an article, but it is a clustered (distributed) file system for IBM mainframes/Blue Whale; out of scope as clustered.); QNX (QNX is an operating system; the list entry refers to its filesystems (QNX4 fs, Power-Safe), not a filesystem name itself. It is a namesake/OS rather than a filesystem implementation, so it is not a valid answer.); GFS (GFS (Global File System, Red Hat) is a clustered/shared-disk filesystem, out of scope as network/distributed. Evidence only shows BeeGFS lines, which is a distributed filesystem and a different name; disambiguation page only. Tier 'Memory leak' also doesn't fit.))

- Accepted into their suggested tiers as (auto), no source names them (7): specfs, JXFS, QDOS, ScoutFS, VaultFS, CrossDOS, Linear Tape File System.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/filesystem.md: 9.
- Left for you in the Inbox: 9 (8 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:26 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): SysV fs, Xenix fs, binfmt_misc, bpffs, devtmpfs, initramfs, mqueue, securityfs, selinuxfs.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/filesystem.md: 0.
- Left for you in the Inbox: 9 (8 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:34 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): TRSDOS (TRSDOS is an operating system (Wikipedia article), not a file system implementation. The name belongs to the OS, so it is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (44): BPFS, BetrFS, BlobFS, Coffee, Commodore DOS, FileX, Fxfs, HFS0, HP LIF, HRFS, MinFS, NXFFS, NitroFS, PFS0, PMFS, RS-DOS, RedoxFS, SSDFS, STFS, ScaleFS, SmartFS, SplitFS, Strata, TR-DOS, UCSD p-System filesystem, UFFS, WineFS, XDVDFS, binderfs, cgroup2, cwfs, dosFs, echfs, emFile, gefs, hjfs, linprocfs, linsysfs, mqueuefs, binfs, cromfs, mnemofs, xipfs, zipfs.
- Folded into an existing answer as an alias (1): lwext4 -> ext4.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/filesystem.md: 5.
- Left for you in the Inbox: 10 (9 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/filesystem.md: 7.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

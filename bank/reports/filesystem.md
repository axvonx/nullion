# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## filesystem

45 candidates; 29 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| NOVA ⚠ counts said off-by-one | 179 | 334 | 146 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| VMFS ⚠ counts said off-by-one | 6 | 35 | 88 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| CHFS ⚠ counts said off-by-one | 3 | 47 | 41 | 0.94 | heisenbug | judge (override) | heisenbug | — |
| YAFFS | 1 | 2 | 4 | 0.37 | race | judge | race | — |
| StegFS ⚠ counts said leak | 0 | 11 | 1 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| JFFS | 6 | 1 | 0 | 0.28 | race | judge | race | — |
| Extended file system | 0 | 5 | 0 | 0.20 | race | judge | race | — |
| WinFS | 0 | 5 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Kernfs | 8 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Files-11 | 1 | 0 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| Reiser4 | 4 | 0 | 0 | 0.17 | race | judge | race | — |
| Logic File System | 0 | 3 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Disc Filing System | 1 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| AXFS | 0 | 2 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| LogFS | 0 | 2 | 0 | 0.12 | race | judge | race | — |
| Smart File System | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| EXOFS | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| CMS Shared File System | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Xiafs | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| UMSDOS | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| AdvFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amiga Old File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boot File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMS file system ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chiron FS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Episode filesystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fusion-io NVMFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hierarchical File System (IBM MVS) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Log-structured File System (BSD) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetWare File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Next3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novell Storage Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Professional File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TiVo Media File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tux3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transaction-Safe FAT File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Veritas File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FATX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultiVersion File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AtheOS File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Live File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Non-Volatile File System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UVFAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rubberhose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CP/M file system ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): StegFS (counts said leak, now heisenbug), CHFS (counts said off-by-one, now heisenbug), NOVA (counts said off-by-one, now heisenbug), VMFS (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 9p, adfs, affs, afs, apfs, autofs, bcachefs, befs, bindfs, btrfs, cdda, ceph, cephfs, cifs, coda, configfs, cramfs, ctfs, dcfs, debugfs, devfs, devpts, dlmfs, doorfs, ecryptfs, efivarfs, efs, erofs, exfat, ext2, ext3, ext4, f2fs, fat16, fat32, fdescfs, fossil, gfs2, glusterfs, gpfs, hammer, hammer2, hfs, hfs+, hostfs, hpfs, hugetlbfs, iso 9660, jffs2, jfs, lofs, lustre, mfs, minix fs, mntfs, namefs, nfs, nilfs2, ntfs, ntfs3, nullfs, objfs, ocfs2, omfs, openprom fs, orangefs, overlayfs, packagefs, portfs, procfs, pstore, ptyfs, qnx4, qnx6, ramfs, refs, reiserfs, resctrl, romfs, sharefs, sockfs, spufs, squashfs, sysfs, sysv bfs, tapefs, tarfs, tmpfs, tracefs, ubifs, udf, ufs, unionfs, v7fs, vboxsf, virtiofs, wafl, websearchfs, xfs, zfs, zonefs

## Pipeline report

Generated 2026-11-30 16:26 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage search failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion/scripts/bank/source-names.py filesystem` exited 1: call last):
  File "/Users/axvon/nullion/scripts/bank/source-names.py", line 561, in <module>
    sys.exit(main())
             ~~~~^^
  File "/Users/axvon/nullion/scripts/bank/so**

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 63, pass B kept 55 of 1028 harvested lines |
| link coverage | PASS | 99/144 answers have an article (29 found now) (69%); score.py looks up the rest itself |
| answer count | PASS | 144 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 24 | 24 |
| Memory leak | 17 | 17 |
| Race condition | 19 | 19 |
| Heisenbug | 81 | 81 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 45.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## filesystem
_Name a filesystem_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | pending |  |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 12 |
| aliases | done | 38 |
| recall | pending |  |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## Re-source report

2026-11-30 16:34 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 101 -> 144 (43 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 61): 46 -> 52 playable. Still missed (no source names them; add by hand if they belong): LittleFS, devtmpfs, bpffs, securityfs, Xenix fs, System V file system, LFS, RT-11 file system, Plan 9 kfs.
- Precision on added answers: 9/10 members; tier questionable: YAFFS.
- Sources added to the plan: Category:Disk file systems, Category:Flash file systems, refs/wikipedia-lists/Comparison_of_file_systems.links.txt, refs/wikipedia-lists/List_of_file_systems.links.txt; scope Main sources written: List of file systems, Comparison of file systems, Disk file systems, Flash file systems.
- **Sub-kinds with no source** (nothing harvested for them; name a listing for each, or edit scripts/bank/scopes/filesystem.md if the sub-kind is wrong): in-memory and pseudo.
- Cost: 8 calls, 48,660 tokens in, 56,269 out; 223 s wall (scope 20s, memory 44s, sources 5s, pipeline 98s, names 46s, precision 11s).

### Flagged by the precision reviewer

- SFS (Alias for Self-certifying File System, which is a network/distributed file system and is out of scope. Tier is not decisive here.)

### Added, by tier

- **Null pointer exception** (1): JFFS
- **Memory leak** (3): AdvFS, LogFS, YAFFS
- **Race condition** (12): WinFS, Files-11, TiVo Media File System, NetWare File System, Smart File System, Tux3, VxFS, NOVA, UMSDOS, Rubberhose, Log-structured File System (BSD), Reiser4
- **Heisenbug** (27): Next3, TFAT, AXFS, Xiafs, kernfs, SFS, Disc Filing System, Amiga Old File System, Boot File System, CMS file system, Chiron FS, Episode filesystem, Fusion-io NVMFS, Hierarchical File System (IBM MVS), StegFS, CHFS, FATX, MultiVersion File System, AtheOS File System, EXOFS, Live File System, Logic File System, Non-Volatile File System, UVFAT, VMFS, CMS Shared File System, CP/M file system

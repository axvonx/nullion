# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: backup, restore, snapshot, disk image, cloning.

## backup-tool

15 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| cpdup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dropsuite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infinite Disk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Synology Cloud Station Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Syncovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cdbackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| grsync ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diino ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ghbackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pax ⚠ no evidence | 0 | 0 | 1 | 0.00 | heisenbug | judge | heisenbug | — |
| sarab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoodSync ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remastersys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| backuponcd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Home Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: acronis true image, afio, amanda, apple software restore, arcserve, areca backup, argentum backup, attic, attix5 online backup, back in time, backblaze, backup exec, backup express, backup manager, backupassist, backupninja, backuppc, bacula, bareos, barman, borg, borgmatic, box backup, btar, btrbk, btrfs-backup, bup, burp, bvckup 2, carbon copy cloner, carbonite, casync, catalogic dpx, ccollect, clonezilla, cobian backup, cohesity, commvault, comodo backup, consul-backinator, cpio, crashplan, dar, dd, dds2tar, dirvish, dmailer backup, dump, duplicati, duplicity, duply, déjà dup, elephantdrive, emc networker, fastback, file history, flyback, fog project, fsarchiver, fsvs, genie backup manager, hdup, ibm spectrum protect, icloud backup, idrive, image for windows, inmage, jungle disk, kbackup, keepvault, kleo bare metal backup, kopia, kup backup system, livedrive, luckybackup, macrium reflect, mondo rescue, mozy, msp360, mydumper, mylvmbackup, mysqldump, netvault backup, norton ghost, novabackup, ntbackup, opentext data protector, partclone, partimage, pdumpfs, percona xtrabackup, pg_basebackup, pgbackrest, pika backup, proxmox backup server, rdedup, rdiff-backup, rdumpfs, rdup, redo rescue, relax-and-recover, reoback, rescuezilla, restic, retrospect, rsnapshot, rsync, rubrik, snapper, snapraid, spideroak, star, storebackup, superduper!, system center data protection manager, system restore, tar, tarsnap, time machine, timeshift, tonido backup, udpcast, urbackup, veeam, velero, veritas netbackup, volume shadow copy service, vorta, wbadmin, windows backup, windows backup and restore, yosemite server backup, zpaq

## Re-source report

2026-12-06 23:58 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 133 -> 148 (15 added). Scope: existing.
- Head recall (probe of 60): 57 -> 57 playable. Still missed (no source names them; add by hand if they belong): Obnam, VMware Data Protection, ufsdump.
- Precision on added answers: 10/10 members; tier questionable: grsync.
- Sources added to the plan: repology:liguros_develop/app-backup, repology:opensuse_leap_15_6/Productivity/Archiving/Backup, repology:rosa_13/Archiving/Backup; scope Main sources written: Backup, Backup software, Online backup services, Unix archivers and compression-related utilities, Free backup software. Note: hand-added plan sources not harvested before: repology:liguros_develop/app-backup, repology:opensuse_leap_15_6/Productivity/Archiving/Backup, repology:rosa_13/Archiving/Backup.
- Cost: 7 calls, 44,914 tokens in, 39,352 out; 147 s wall (memory 42s, pipeline 71s, names 20s, precision 12s).

### Added, by tier

- **Race condition** (7): Dropsuite, Infinite Disk, Synology Cloud Station Backup, Syncovery, GoodSync, Remastersys, Windows Home Server
- **Heisenbug** (8): pax, cpdup, cdbackup, grsync, Diino, ghbackup, sarab, backuponcd

## Precision sample

20/20 sampled answers are members (100%); 11/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 00:02 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/backup-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 53, pass B kept 42 of 836 harvested lines |
| link coverage | PASS | 67/148 answers have an article (67 found now) (45%); score.py looks up the rest itself |
| head recall (re-source: no drop) | PASS | 57/60 -> 57/60 probe answers playable; misses: Obnam, VMware Data Protection, ufsdump |
| precision (added answers) | PASS | 10/10 sampled additions are members |
| obvious coverage | PASS | 33/33 obvious answers accepted; skipped: Windows Backup and Restore (its names match 2 different answers) |
| head recall | PASS | head 14/16 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 77/124 (62%); 34 Inbox-only, 13 added to the Inbox; misses: Obnam, ZBackup, Duplicacy, Druva, NAKIVO Backup & Replication, EaseUS Todo Backup, Ghost for Linux, AOMEI Backupper, Paragon Hard Disk Manager, DriveImage XML, ShadowProtect, ntfsclone ... (design/recall/backup-tool-probe.md) |
| precision | PASS | 20/20 sampled answers are members (100%), 11/20 with acceptable tier |
| answer count | PASS | 148 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 39 | 39 |
| Memory leak | 9 | 9 |
| Race condition | 17 | 17 |
| Heisenbug | 80 | 80 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 56.

Source gaps (report only, adopting a source is the owner's call): 47 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/backup-tool.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## backup-tool
_Name a backup tool_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 12 |
| filter | done | 38 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 3 |
| aliases | done | 18 |
| recall | done | 125 |
| links | done | 0 |
| precision | done | 19 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:55 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (51): Duplicacy, Obnam, ZBackup, AWS Backup, Azure Backup, Dell EMC Avamar, Druva, Unitrends, NAKIVO Backup & Replication, AOMEI Backupper, EaseUS Todo Backup, ntfsclone, StorageCraft ShadowProtect, Paragon Hard Disk Manager, DriveImage XML, g4l, Windows Server Backup, Sanoid, zfs-auto-snapshot, Arq, Google One Backup, Zoolz, Get Backup Pro, pg_dump, RMAN, mongodump, Mariabackup, WAL-G, WAL-E, VMware Data Protection, vzdump, Kasten K10, MySQL Enterprise Backup, Percona Backup for MongoDB, Litestream, ufsdump, xfsdump, BRU, vdump, fbackup, HashBackup, HYCU, Dell Avamar, Barracuda Backup, Drive SnapShot, ZnapZend, Backupify, Spanning Backup, Medusa for Apache Cassandra, TrilioVault, mksysb.
- Folded into an existing answer as an alias (2): Previous Versions -> Volume Shadow Copy Service, rdump -> dump.
- Rejected to design/inbox-rejected/backup-tool.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

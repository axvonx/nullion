# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: backup, restore, snapshot, disk image, cloning.

## backup-tool

131 candidates; 118 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Duplicity ⚠ counts said off-by-one | 6 | 19 | 112 | 1.00 | leak | judge (override) | leak | — |
| EMC NetWorker ⚠ counts said off-by-one | 23 | 2298 | 4622 | 1.00 | leak | judge (override) | leak | — |
| System Restore ⚠ counts said off-by-one | 5 | 108 | 44 | 0.96 | leak | judge (override) | leak | — |
| star ⚠ counts said npe | 1 | 18 | 59 | 0.86 | heisenbug | judge (override) | heisenbug | — |
| dump | 24 | 5 | 17 | 0.72 | npe | counts | off-by-one | — |
| Windows Backup and Restore | 2 | 15 | 8 | 0.70 | npe | counts | leak | — |
| Retrospect ⚠ counts said npe | 0 | 9 | 40 | 0.67 | race | judge (override) | race | — |
| Cohesity | 0 | 3 | 24 | 0.50 | leak | counts | leak | — |
| dd | 2 | 0 | 11 | 0.36 | leak | counts | npe | — |
| tar | 0 | 1 | 7 | 0.30 | off-by-one | judge | off-by-one | — |
| Backup Manager | 0 | 3 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| Back In Time | 0 | 1 | 4 | 0.25 | race | judge | race | — |
| dar | 1 | 0 | 2 | 0.18 | race | judge | race | — |
| Time Machine | 0 | 0 | 2 | 0.11 | off-by-one | judge | off-by-one | — |
| FlyBack | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Veritas NetBackup | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| mysqldump | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| rsync ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Clonezilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| cpio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Borg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Attic | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| restic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bacula ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Veeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Acronis True Image ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| duply ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rsnapshot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amanda ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Norton Ghost ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Backblaze ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BackupPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Timeshift ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Macrium Reflect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pgBackRest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Partimage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FSArchiver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AFIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kopia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bareos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Déjà Dup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vorta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pika Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| borgmatic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| btrbk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rdiff-backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Duplicati ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| backupninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| luckyBackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dirvish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Burp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tarsnap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Relax-and-Recover ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mondo Rescue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Partclone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Redo Rescue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOG Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Software Restore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carbon Copy Cloner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CrashPlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Carbonite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mozy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Backup Exec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Commvault ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rubrik ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM Spectrum Protect ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arcserve ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NTBackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WBAdmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| File History ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Volume Shadow Copy Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Proxmox Backup Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Percona XtraBackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Velero ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mylvmbackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Areca Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Box Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cobian Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bvckup 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BackupAssist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Genie Backup Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpiderOak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jungle Disk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Livedrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ElephantDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSP360 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetVault Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenText Data Protector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yosemite Server Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Image for Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Catalogic DPX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novabackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System Center Data Protection Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kleo Bare Metal Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FastBack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KeepVault ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UrBackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| storeBackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FSVS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hdup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rdup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pdumpfs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rdumpfs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rdedup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ccollect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reoback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KBackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kup Backup System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Argentum Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comodo Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Attix5 Online Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Backup Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mydumper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UDPCast ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SuperDuper! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pg_basebackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casync ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InMage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| btar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dds2tar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tonido Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| btrfs-backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SnapRAID ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| consul-backinator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zpaq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dmailer Backup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Duplicity (counts said off-by-one, now leak), EMC NetWorker (counts said off-by-one, now leak), Retrospect (counts said npe, now race), System Restore (counts said off-by-one, now leak), star (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## backup-tool
_Name a backup tool_

Works on my machine:
- [ ] Bacula
- [ ] Duplicity
- [ ] Norton Ghost
- [ ] Amanda
- [ ] NTBackup
- [ ] Tarsnap
- [ ] other: 

Bit Flip:
- [ ] AFIO
- [ ] pdumpfs
- [ ] Casync
- [ ] Attic
- [ ] consul-backinator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 11 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 34 |
| aliases | done | 43 |
| recall | failed | 71 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## backup-tool
_Name a backup tool_

Works on my machine:
- [ ] Bacula
- [ ] Duplicity
- [ ] Norton Ghost
- [ ] Amanda
- [ ] NTBackup
- [ ] Tarsnap
- [ ] other: 

Bit Flip:
- [ ] AFIO
- [ ] pdumpfs
- [ ] Casync
- [ ] Attic
- [ ] consul-backinator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 11 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 34 |
| aliases | done | 43 |
| recall | failed | 26 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:18 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 14/18 well-known probe answers playable (78%, bar 80% for claude-sonnet-5-5); all depths 83/127 (65%); 43 Inbox-only, 1 added to the Inbox; misses: Duplicacy, Obnam, ZBackup, AWS Backup, Azure Backup, Dell EMC Avamar, Druva, Unitrends, Nakivo, AOMEI Backupper, EaseUS T**

Needs a human look:
- scripts/bank/plans/backup-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Attic; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 126, pass B kept 121 of 836 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted; skipped: Windows Backup and Restore (its names match 2 different answers) |
| head recall | FAIL | head 14/18 well-known probe answers playable (78%, bar 80% for claude-sonnet-5-5); all depths 83/127 (65%); 43 Inbox-only, 1 added to the Inbox; misses: Duplicacy, Obnam, ZBackup, AWS Backup, Azure Backup, Dell EMC Avamar, Druva, Unitrends, Nakivo, AOMEI Backupper, EaseUS Todo Backup, ntfsclone ... (design/recall/backup-tool-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 133 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 26 | 26 |
| Race condition | 38 | 38 |
| Heisenbug | 56 | 56 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 44.

Source gaps (report only, adopting a source is the owner's call): 44 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/backup-tool.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Attic**: first: BorgBackup began in 2015 as a fork of Attic, Jonas Borgström's deduplicating backup program.
- **Works on my machine: none**: The famous names (Bacula, Duplicity, Amanda, Norton Ghost, NTBackup) are answers a tech-literate player would type sincerely, and none is known as an in-joke or shibboleth.

Contenders:

- Bit Flip: Tarsnap: other: Colin Percival, a former FreeBSD security officer, created the scrypt key-derivation function to protect Tarsnap's key files.
- Bit Flip: zpaq: oddity: A ZPAQ archive stores its decompression algorithm as ZPAQL bytecode inside the archive, so future versions of the compressor can still read old archives.
- Works on my machine: Tarsnap: HN readers bring it up for Colin Percival's picodollar pricing and 'online backups for the truly paranoid', but many would also type it sincerely.
- Works on my machine: dd: Nicknamed 'disk destroyer' in Unix lore, but most tech-literate players would type it sincerely for imaging.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## backup-tool
_Name a backup tool_

Works on my machine:
- [ ] Bacula
- [ ] Duplicity
- [ ] Norton Ghost
- [ ] Amanda
- [ ] NTBackup
- [ ] Tarsnap
- [ ] other: 

Bit Flip:
- [ ] AFIO
- [ ] pdumpfs
- [ ] Casync
- [ ] Attic
- [ ] consul-backinator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 11 |
| filter | done | 41 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 34 |
| aliases | done | 43 |
| recall | failed | 12 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

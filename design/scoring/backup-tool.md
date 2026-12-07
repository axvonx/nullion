# Scoring: backup-tool (Name a backup tool)

147 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 39 (27%) | 39 | 0 |
| leak | 9 (6%) | 9 | 0 |
| race | 17 (12%) | 17 | 0 |
| heisenbug | 80 (54%) | 80 | 0 |

Same tier as today: 147/147 (100%).

## Off-by-one (2)

tar 4.1 [7405c 21q 0f 0s 0p], rsync 4.0 [4891c 7713q 57f 5401s 0p]

## Null pointer exception (39)

Time Machine 3.8 [0c 551q 10f 0s 0p], mysqldump 3.4 [0c 662079q 0f 0s 0p], Backblaze 3.4 [1471c 72q 2f 0s 0p], Carbonite 3.3 [392c 0q 0f 0s 0p], star 3.1 [0c 0q 0f 0s 0p], Veeam 3.0 [636c 121q 1f 0s 0p], iCloud Backup 3.0* [0c 2872q 1f 0s 0p], Norton Ghost 2.9 [1148c 54q 3f 13662s 0p], Windows Backup and Restore 2.9 [256c 0q 0f 0s 0p], System Restore 2.9 [0c 587q 1f 0s 0p], File History 2.8 [0c 113q 0f 0s 0p], Backup Exec 2.7 [469c 225q 0f 0s 0p], Borg 2.7 [737c 54q 33f 13993s 0p], Acronis True Image 2.6 [1044c 152q 1f 0s 0p], IDrive 2.6 [476c 0q 3f 0s 0p], Macrium Reflect 2.6 [616c 61q 0f 0s 0p], grsync 2.6 [504c 0q 24f 0s 0p], CrashPlan 2.5 [0c 48q 2f 0s 0p], Clonezilla 2.5 [1598c 525q 8f 1042s 0p], Veritas NetBackup 2.4 [0c 47q 0f 0s 0p], duply 2.4 [0c 18q 12f 0s 0p], Rubrik 2.4 [0c 0q 0f 0s 0p], Timeshift 2.4 [0c 25q 20f 4364s 0p], Duplicity 2.4 [363c 28q 28f 755s 0p], restic 2.3 [442c 13q 35f 37756s 0p], dump 2.3 [59c 0q 17f 0s 0p], Retrospect 2.3 [54c 0q 0f 0s 0p], Volume Shadow Copy Service 2.2 [0c 182q 0f 0s 0p], Carbon Copy Cloner 2.2 [210c 0q 1f 0s 0p], Mozy 2.1 [148c 6q 0f 0s 0p], btar 2.1 [0c 0q 4f 0s 0p], Commvault 2.1 [1261c 9q 0f 0s 0p], BackupPC 2.1 [111c 48q 13f 1629s 0p], dd 2.1 [6149c 0q 0f 0s 0p], NTBackup 2.1 [0c 50q 0f 0s 0p], cpio 2.0 [1146c 133q 47f 0s 0p], rdiff-backup 2.0 [98c 117q 29f 1273s 0p], Arcserve 2.0 [231c 0q 0f 0s 0p], Tarsnap 2.0 [204c 2q 16f 0s 0p]

## Memory leak (9)

Windows Backup 1.9 [130c 350q 0f 0s 0p], rsnapshot 1.9 [0c 219q 29f 3695s 0p], Duplicati 1.8 [426c 14q 8f 15247s 0p], WBAdmin 1.7 [0c 46q 0f 0s 0p], Kopia 1.6 [0c 0q 12f 15061s 0p], Windows Home Server 1.5 [811c 248q 0f 0s 0p], Amanda 1.5 [148c 34q 12f 275s 0p], bup 1.2 [62c 0q 0f 7374s 0p], Bareos 1.1 [0c 30q 9f 1285s 0p]

## Race condition (17)

Snapper 1.9 [0c 0q 22f 0s 0p], Bacula 1.9 [318c 0q 24f 0s 0p], Déjà Dup 1.9 [0c 15q 19f 0s 0p], Percona XtraBackup 1.8 [0c 1q 12f 1565s 0p], Back In Time 1.6 [174c 19q 12f 2685s 0p], borgmatic 1.6 [0c 0q 15f 2378s 0p], btrbk 1.6 [0c 0q 14f 2193s 0p], SnapRAID 1.5 [0c 0q 19f 2606s 0p], Velero 1.5 [0c 14q 10f 0s 0p], OpenText Data Protector 1.4 [120c 15q 0f 0s 0p], pgBackRest 1.3 [0c 28q 14f 4532s 0p], Jungle Disk 1.2 [67c 23q 0f 0s 0p], zpaq 1.2 [0c 2q 22f 0s 0p], Vorta 1.2 [0c 0q 13f 2540s 0p], Barman 1.2 [0c 0q 12f 3286s 0p], Casync 1.1 [71c 0q 10f 1631s 0p], KBackup 0.8 [0c 0q 23f 26s 0p]

## Heisenbug (80)

UrBackup 1.9 [0c 0q 5f 1s 0p], GoodSync 1.9 [142c 0q 2f 0s 0p], MSP360 1.9 [177c 0q 1f 0s 0p], Backup Manager 1.8 [0c 4q 6f 283s 0p], SuperDuper! 1.8 [0c 7q 1f 0s 0p], Proxmox Backup Server 1.8 [299c 0q 0f 0s 0p], Cohesity 1.8 [0c 0q 0f 0s 0p], IBM Spectrum Protect 1.8 [352c 0q 0f 0s 0p], Areca Backup 1.8 [36c 0q 5f 0s 0p], Cobian Backup 1.7 [235c 0q 1f 0s 0p], EMC NetWorker 1.7 [215c 6q 2f 0s 0p], System Center Data Protection Manager 1.7 [0c 0q 0f 0s 0p], SpiderOak 1.6 [0c 4q 3f 0s 0p], Image for Windows 1.6 [0c 0q 0f 0s 0p], Synology Cloud Station Backup 1.6 [0c 0q 1f 0s 0p], NetVault Backup 1.6 [68c 2q 0f 0s 0p], FastBack 1.6 [0c 0q 1f 0s 0p], Syncovery 1.6 [81c 0q 3f 0s 0p], Bvckup 2 1.5 [108c 0q 0f 0s 0p], rdup 1.5 [0c 0q 12f 117s 0p], pax 1.5 [0c 0q 0f 0s 0p], Rescuezilla 1.5 [0c 0q 0f 0s 0p], FOG Project 1.5 [272c 0q 1f 0s 0p], Livedrive 1.5 [70c 0q 0f 0s 0p], Attix5 Online Backup 1.5 [0c 0q 0f 0s 0p], Novabackup 1.4 [0c 0q 0f 0s 0p], BackupAssist 1.4 [12c 0q 0f 0s 0p], backuponcd 1.4 [0c 0q 3f 0s 0p], Partclone 1.4 [127c 8q 19f 443s 0p], Redo Rescue 1.4 [287c 0q 0f 0s 0p], AFIO 1.4 [0c 0q 19f 30s 0p], Relax-and-Recover 1.4 [0c 0q 9f 0s 0p], backupninja 1.3 [0c 0q 12f 68s 0p], ElephantDrive 1.3 [35c 0q 1f 0s 0p], Partimage 1.3 [78c 5q 16f 0s 0p], Comodo Backup 1.3 [0c 0q 0f 0s 0p], Mondo Rescue 1.3 [71c 0q 5f 0s 0p], Apple Software Restore 1.2 [37c 0q 0f 0s 0p], FSArchiver 1.2 [73c 6q 18f 319s 0p], ccollect 1.2 [0c 0q 1f 0s 0p], Box Backup 1.2 [24c 0q 8f 146s 0p], pg_basebackup 1.1 [0c 0q 0f 0s 0p], dar 1.1 [320c 0q 0f 208s 0p], Genie Backup Manager 1.1 [0c 0q 0f 0s 0p], Mydumper 1.1 [0c 2q 9f 0s 0p], btrfs-backup 1.1 [0c 0q 4f 15s 0p], Backup Express 1.1 [18c 0q 0f 0s 0p], Infinite Disk 1.1 [0c 0q 0f 0s 0p], rdedup 1.0 [0c 0q 5f 858s 0p], luckyBackup 1.0 [137c 0q 16f 0s 0p], Dropsuite 1.0 [56c 0q 0f 0s 0p], Pika Backup 1.0 [0c 0q 8f 0s 0p], Dirvish 0.9 [0c 0q 10f 0s 0p], Diino 0.9 [0c 0q 0f 0s 0p], cpdup 0.9 [0c 0q 6f 0s 0p], reoback 0.8 [0c 0q 4f 0s 0p], Kleo Bare Metal Backup 0.8 [0c 0q 0f 0s 0p], cdbackup 0.8 [0c 0q 2f 0s 0p], Catalogic DPX 0.8 [0c 0q 0f 0s 0p], Yosemite Server Backup 0.8 [13c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

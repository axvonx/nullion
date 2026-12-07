# Scope: Name a backup tool
id: backup-tool · by: claude (draft: the owner may veto any line)

A named program or service that copies data so it can be restored later: file and directory backup, full-disk or partition imaging, or snapshots, on any platform (Unix-like, Windows, macOS, cloud, enterprise). It must keep restorable, versioned or point-in-time copies; plain file sync and storage hardware do not count. Both open-source and commercial products count, and so do historical tools and named designs that experts cite by name.

## Sub-kinds
- file and directory backup tools: rsync-based and archive-based backup programs such as rsnapshot, rdiff-backup, Duplicity, Borg, restic, Kopia, Duplicati, Restic-style deduplicating backup, tar-based tools like Amanda's dump/restore, BackupPC
- enterprise backup suites and services: Bacula, Bareos, Amanda, Veeam, Acronis, Veritas NetBackup, Commvault, IBM Spectrum Protect (TSM), Dell Networker, Cohesity
- disk imaging and cloning tools: Clonezilla, Partclone, Norton Ghost, Macrium Reflect, dd-based imagers like Partimage, Acronis True Image, Rescuezilla, FSArchiver
- OS-integrated backup and snapshot systems: Time Machine, Windows Backup and Restore, File History, Volume Shadow Copy Service, System Restore, Btrfs snapshot tools like Snapper and Timeshift
- consumer and cloud backup services: Backblaze, CrashPlan, Carbon Copy Cloner, SuperDuper!, iCloud Backup, Google Backup
- database and VM backup tools: pg_basebackup, Barman, pgBackRest, Percona XtraBackup, mysqldump-based tools like Mydumper, Velero, VMware Data Protection
- classic Unix dump utilities: dump/restore, tar, cpio, ufsdump, AFIO, when named as backup programs

## Main sources
- Backup: general backup topic pages (89 names new to the bank)
- Backup software: lists backup programs including file-level tools (40 names new to the bank)
- Online backup services: consumer and cloud backup providers (29 names new to the bank)
- Unix archivers and compression-related utilities: Unix archiving and backup utilities (13 names new to the bank)
- Free backup software: open-source file and directory backup tools (7 names new to the bank)

## In
- Any platform, current or historical: Unix, Windows, macOS, mainframe, cloud.
- Programs and services that produce a restorable copy: file backup, disk or partition images, filesystem or volume snapshots, database and VM backups.
- A tool by its program name or its project name when that is how people say it (Borg, BorgBackup).
- Commercial and open-source products equally; frontends and wrappers that are named products in their own right (Vorta, Déjà Dup, Back In Time).

## Out
- File-sync services without versioned backup (Dropbox, Syncthing, OneDrive sync, Google Drive sync): they mirror files and do not keep restorable history.
- Storage hardware: tape drives, NAS boxes, RAID arrays, external disks, LTO cartridges.
- Filesystems themselves (ZFS, Btrfs, APFS): name the snapshot tool, not the filesystem. Snapshot commands such as zfs snapshot are API calls, not tools.
- Copy utilities not sold or used as backup tools (cp, scp, rclone as pure transfer) and one-off scripts.
- Archive and compression formats and tools (zip, gzip, 7-Zip) unless named as backup programs.
- Disaster-recovery planning, RAID, replication and high-availability systems without point-in-time restore.
- Config names, flags and file paths (rsnapshot.conf, --exclude).
- Disk partitioners, installers and forensic imagers, which neither back up nor restore a system.

## Examples
- off-by-one: rsync, Time Machine, tar, dump, Clonezilla
- npe: Borg, restic, Bacula, Veeam, Acronis
- leak: Duplicity, rsnapshot, Amanda, Norton Ghost, Backblaze
- race: Bareos, BackupPC, Timeshift, Macrium Reflect, pgBackRest
- heisenbug: Partimage, FSArchiver, AFIO, Mydumper, Kopia

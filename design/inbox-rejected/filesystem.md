# Rejected from the filesystem Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- DCE DFS | DFS (suggested: leak) — DCE DFS is a distributed/network filesystem; out of scope.
- EncFS (suggested: leak) — EncFS is a FUSE stacking encryption layer over another filesystem.
- OneFS (suggested: race) — OneFS is a distributed cluster filesystem.
- SNFS (suggested: heisenbug) — SNFS (StorNext) is a shared SAN cluster filesystem; name also a sieve.
- BeeGFS (suggested: race) — BeeGFS is a parallel distributed filesystem.
- Google File System (suggested: npe) — Google File System is distributed.
- PVFS (suggested: race) — PVFS is a parallel distributed filesystem.
- SSHFS (suggested: race) — SSHFS is a network filesystem, explicitly out.
- AUFS (suggested: race) — AUFS is a union layer, explicitly out.
- Alluxio (suggested: race) — Alluxio is a distributed virtual filesystem layer.
- CloudStore (suggested: leak) — CloudStore is a distributed filesystem.
- dCache (suggested: leak) — dCache is a distributed storage system.
- Gfarm | Gfarm file system (suggested: race) — Gfarm is a distributed filesystem.
- HDFS | Hadoop Distributed File System (suggested: npe) — HDFS is a distributed filesystem.
- IBRIX Fusion (suggested: race) — IBRIX Fusion is a distributed filesystem.
- JuiceFS (suggested: race) — JuiceFS is a distributed filesystem.
- LizardFS (suggested: heisenbug) — LizardFS is a distributed filesystem.
- MooseFS (suggested: race) — MooseFS is a distributed filesystem.
- ObjectiveFS (suggested: heisenbug) — ObjectiveFS is a distributed filesystem.
- PanFS | PanFS [ 28 ] (suggested: race) — PanFS is a parallel distributed filesystem.
- Quobyte DCFS (suggested: heisenbug) — Quobyte DCFS is a distributed filesystem.
- RozoFS (suggested: heisenbug) — RozoFS is a distributed filesystem.
- Scality | Scality is a distributed fault-tolerant filesystem (suggested: race) — Scality is a distributed storage system, and the name is a sentence.

## 2026-12-07

- 3FS (suggested: heisenbug) — Distributed filesystem (DeepSeek Fire-Flyer).
- AUFS (suggested: leak) — Union filesystem layer; out of scope.
- BeeGFS (suggested: leak) — Parallel network filesystem.
- CXFS (suggested: race) — Clustered SAN/shared filesystem; distributed, out of scope.
- CloudStore (suggested: race) — Distributed filesystem.
- DCE Distributed File System (suggested: race) — Distributed network filesystem.
- Dell Fluid File System (suggested: heisenbug) — Distributed/clustered NAS filesystem.
- EncFS (suggested: race) — FUSE stacked encryption layer.
- Gfarm | Gfarm file system (suggested: heisenbug) — Distributed filesystem.
- Hadoop Distributed File System (suggested: npe) — Distributed filesystem.
- IBRIX Fusion | IBRIX (suggested: race) — Distributed parallel filesystem.
- InterMezzo (suggested: race) — Distributed replicated filesystem.
- InterPlanetary File System (suggested: leak) — Peer-to-peer distributed protocol.
- MapR-FS | MapR (suggested: heisenbug) — Distributed filesystem.
- MooseFS | Moose File System (suggested: leak) — Distributed network filesystem, out of scope.
- ObjectiveFS (suggested: race) — Distributed object-store filesystem.
- OneFS (suggested: leak) — Isilon distributed filesystem.
- OpenAFS (suggested: race) — Network filesystem (AFS).
- pNFS (suggested: race) — Network filesystem extension of NFS.
- PUFFS (suggested: heisenbug) — Userspace filesystem framework like FUSE, not a filesystem.
- POHMELFS | Parallel Optimized Host Message Exchange Layered File System (suggested: heisenbug) — Network filesystem.
- Quantcast File System (suggested: race) — Distributed filesystem.
- Quobyte DCFS | Quobyte (suggested: race) — Distributed filesystem.
- RozoFS (suggested: race) — Distributed filesystem.
- SAN File System (suggested: race) — IBM distributed SAN filesystem.
- SSHFS (suggested: leak) — Network filesystem over SSH, explicitly out.
- SeaweedFS (suggested: race) — Distributed storage system.
- Tahoe-LAFS (suggested: race) — Distributed filesystem.
- XtreemFS (suggested: race) — Distributed filesystem.

## 2026-12-07

- HAMMER / HAMMER2 (suggested: leak) — Two separate filesystems joined in one line.
- ReiserFS / Reiser4 (suggested: npe) — Two separate filesystems joined in one line.
- DFOUND (suggested: heisenbug) — NetBSD kernel config option, not a filesystem.
- FAT12 / FAT16 / FAT32 (suggested: npe) — Combined phrase of three FAT variants.
- FAT16 / FAT16B / FAT16X (suggested: leak) — Combined phrase of FAT16 variants.
- FFS / FFS2 (suggested: leak) — Combined phrase of two filesystems.
- FSTATE (suggested: heisenbug) — NetBSD config option, not a filesystem.
- KEEPON (suggested: heisenbug) — NetBSD config option, not a filesystem.
- MapR FS (suggested: leak) — Distributed filesystem, out of scope.
- POHMELFS (suggested: race) — Network filesystem, out of scope.
- UFS/UFS2 (suggested: leak) — Combined phrase of UFS and UFS2.
- USTATE (suggested: heisenbug) — NetBSD config option, not a filesystem.
- ext ext2 (suggested: off-by-one) — Scraped fragment combining ext and ext2.
- freeino (suggested: heisenbug) — NetBSD config option, not a filesystem.
- inot2ext2dt (suggested: heisenbug) — NetBSD config option, not a filesystem.
- versioning file system (suggested: race) — Generic feature category, not a named filesystem implementation.

## 2026-12-07

- ext2fsx (suggested: heisenbug) — A macOS ext2 driver, not a file system itself.
- CacheFS (suggested: race) — CacheFS is a caching layer over other file systems, not a standalone one.
- Global Storage Architecture (suggested: heisenbug) — IBM distributed file system; out of scope.
- Multi Protocol File System (suggested: heisenbug) — EMC network file system; out of scope.
- Tagsistant (suggested: heisenbug) — FUSE-based semantic layer, a stacking layer that is out of scope.

## 2026-12-18

- MVFS (suggested: heisenbug) — ClearCase MVFS serves views from networked VOB servers; network-backed, out of scope
- inpp1 (suggested: heisenbug) — Misparsed config token, not a filesystem; namesake is a gene
- inpp2 (suggested: heisenbug) — Misparsed config token, not a filesystem
- lncntp (suggested: heisenbug) — Misparsed config token, not a filesystem
- maxino (suggested: heisenbug) — Misparsed token (max inode variable), not a filesystem
- Captive NTFS (suggested: race) — Captive NTFS is a driver wrapper running Windows NTFS driver, not own filesystem
- FatFs (suggested: race) — FatFs is a FAT driver library, an implementation of FAT, not separate filesystem
- Semantic File System (suggested: heisenbug) — Concept/category of filesystems, not one named implementation
- VDA-FS (suggested: heisenbug) — VDA-FS is a CAD surface data file format

## 2026-12-23

- ISIS-II (suggested: heisenbug) — Intel operating system name, not a filesystem implementation name
- Oric Jasmin (suggested: heisenbug) — Oric disk drive and controller with DOS, not a named filesystem
- FUSE (suggested: npe) — FUSE is a userspace filesystem interface layer, explicitly Out of scope.
- RPMsgFS (suggested: heisenbug) — Remote filesystem served across cores over RPMsg; network-like, out
- userfs (suggested: race) — FUSE-like userspace delegation interface, out as a stacking or interface layer

## 2026-12-25

- RFS (suggested: race) — the precision check: No source line; ambiguous name (Remote File Sharing is a network FS, out of scope; also Resident File System/others). Unsure it names an in-scope local filesystem.
- GFS | Clustered Global (suggested: leak) — the precision check: GFS (Global File System, Red Hat) is a clustered/shared-disk filesystem, out of scope as network/distributed. Evidence only shows BeeGFS lines, which is a distributed filesystem and a different name; disambiguation page only. Tier 'Memory leak' also doesn't fit.
- PolyServe File System (suggested: heisenbug) — the precision check: Listed in comparison, but PSFS is a clustered shared-disk file system; borderline distributed/cluster. Still, it is a local-disk shared-storage implementation... treated as cluster FS, out of scope.
- QNX (suggested: leak) — the precision check: QNX is an operating system; the list entry refers to its filesystems (QNX4 fs, Power-Safe), not a filesystem name itself. It is a namesake/OS rather than a filesystem implementation, so it is not a valid answer.
- StorNext File System | SNFS (suggested: race) — the precision check: Listed in List of file systems, but StorNext (SNFS) is a SAN shared-disk clustered/distributed file system; out of scope as network/distributed.
- Blue Whale Clustered file system (suggested: heisenbug) — the precision check: Listed in List of file systems and has an article, but it is a clustered (distributed) file system for IBM mainframes/Blue Whale; out of scope as clustered.
- TRSDOS (suggested: leak) — the precision check: TRSDOS is an operating system (Wikipedia article), not a file system implementation. The name belongs to the OS, so it is out of scope.

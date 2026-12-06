# Scope: Name a cloud storage or file sync service
id: cloud-storage · by: claude (draft: the owner may veto any line)

A product or software whose job is to keep a user's files in the cloud or in sync across devices. It can be hosted or self-hosted, and current or defunct. It includes consumer and business services, privacy-focused and regional ones, and platform-bundled drives. It excludes one-click file lockers, peer-to-peer file-sharing networks, and infrastructure storage sold to developers.

## Sub-kinds
- hosted consumer and business storage: account-based drives with sync clients or web access (Dropbox, Google Drive, Box, Mega, pCloud, Sync.com, Tresorit, Proton Drive, Baidu Netdisk, Yandex Disk)
- platform-bundled storage: drives that ship with an OS or device ecosystem (iCloud, OneDrive, Samsung Cloud, Google Photos)
- self-hosted storage and sync software: products you run yourself (Nextcloud, ownCloud, Seafile, Syncthing, Resilio Sync)
- defunct services: Ubuntu One, SugarSync, Wuala, Copy, Google Drive's predecessor Google Docs storage, Microsoft Live Mesh

## In
- Hosted services judged by product, not company: Proton Drive and Baidu Netdisk count as much as Dropbox.
- Self-hosted software with a product name, even when it has no hosted service (Syncthing, Seafile).
- Google Photos and Samsung Cloud: they store the user's files in an account and sync them across devices.
- A service by its product name (Google Drive, not "Google").

## Out
- Object storage for developers (S3, AWS S3, Google Cloud Storage, Azure Blob, Backblaze B2): infrastructure accessed by API, not a file sync service.
- Backblaze (the guess players type): sold as backup and object storage, and the Accepts line does not name backup services. Carbonite, iDrive and CrashPlan are Out for the same reason. Widening to backup is the owner's call.
- Steam Cloud: it syncs game saves for one store, not user files.
- One-click file lockers (Megaupload, RapidShare). The Accepts line excludes them by name. MediaFire counts only if judged as account storage with sync clients, not as a sharing host.
- Peer-to-peer file-sharing networks (BitTorrent, eDonkey).
- Bare protocols and tools (rsync, FTP, WebDAV) and pure transfer services (WeTransfer).
- Vendors, formats or parts of a service (Microsoft, "Dropbox Paper", OneDrive's Files On-Demand).

## Examples
- off-by-one: Dropbox, Google Drive, OneDrive, iCloud, Mega
- npe: Box, Nextcloud, Syncthing, Proton Drive, pCloud
- leak: ownCloud, Seafile, Samsung Cloud, Google Photos, Baidu Netdisk
- race: Sync.com, Tresorit, Yandex Disk, SugarSync, Resilio Sync
- heisenbug: Ubuntu One, Wuala, Live Mesh, Copy, Cubby

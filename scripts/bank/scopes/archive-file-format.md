# Scope: Name an archive file format
id: archive-file-format · by: claude (draft: the owner may veto any line)

A file format that bundles one or more files and directories into a single container, with or without compressing them: the formats people open, create or extract with archivers, from historical Unix and microcomputer formats to modern cross-platform ones. The format itself counts, whether named by its spec, its extension or its best-known tool (ZIP, tar, 7z). Bare compression algorithms and disk image formats do not.

## Sub-kinds
- archive-and-compress containers: ZIP, RAR, 7z, ARJ, LHA/LZH, ZOO, ACE, ARC, PAK, StuffIt, Compact Pro, CAB
- bundling-only archives: tar, cpio, ar, shar, pax, ustar
- Unix and package-style archives: ar (static libraries), RPM's cpio payload, deb, JAR, WAR
- classic Mac and microcomputer archives: StuffIt (.sit), Compact Pro, PackIt, DiskDoubler, Squeeze, Amiga LHA
- self-extracting and installer archives: SFX archives, shar, InstallShield CAB
- modern and solid archives: 7z, WIM, ZPAQ, SquashFS-style read-only archives

## In
- Any platform, current or historical: Unix, DOS, Windows, classic Mac, Amiga, CP/M.
- Container formats whose main job is to hold a set of files, even if built on ZIP (JAR, WAR, EPUB-as-archive only if the docs call it an archive).
- Formats named by their spec or their best-known tool (ZIP, PKZIP, WinRAR's RAR).
- Compressed tar combinations when named as a format (tar.gz, tar.xz, tgz).

## Out
- Bare compression algorithms and stream compressors: gzip, bzip2, xz, LZ4, zstd, Deflate, LZW, Huffman.
- Disk image formats: ISO 9660, VHD, VMDK, DMG, IMG, qcow2.
- Archiver programs as such (WinZip, 7-Zip, WinRAR, tar the command): the answer is the format they handle.
- Document or application formats that merely use ZIP internally (DOCX, XLSX, APK as an app format).
- Backup, version-control and package-manager systems (Git packfile, Bacula, apt), and filesystems (ext4, SquashFS as a mounted filesystem).
- Per-file names and extensions of one-off instances (backup.zip, release.tar).

## Examples
- off-by-one: ZIP, tar, RAR, 7z, gzip-less tar.gz
- npe: cpio, ar, CAB, StuffIt, LHA
- leak: ARJ, shar, pax, ZOO, ARC
- race: ACE, Compact Pro, PackIt, WIM, SquashFS archive
- heisenbug: ustar, DiskDoubler, Squeeze, ZPAQ, PAK

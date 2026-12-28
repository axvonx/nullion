var e=`# Name an archive file format
id: archive-file-format · domain: everyday-computing · status: draft
> A file archive or archive-and-compress container format (ZIP, RAR, 7z, tar, StuffIt, CAB, ARJ, LHA, cpio, shar), but not bare compression algorithms or disk image formats.

## Off-by-one
- tar.gz | tgz | gzipped tar | tar.Z | tar.gzip | tar.zst (auto)
- RAR | rar5 | WinRAR archive | WinRAR | Roshal Archive (auto)
- ZIP | zipx | PKZIP | Info-ZIP | zip archive | zip file | WinZip (auto)
- tar | tarball | tape archive | tar archive | GNU tar | bsdtar | gtar | V7 tar (auto)
- JAR | Java archive | fastjar (auto)

## Null pointer exception
- tar.bz2 | tbz2 | tbz | bzipped tar | tar.bzip2 | bzip2 tarball (auto)
- tar.xz | txz | xz tarball (auto)
- CAB | Cabinet | cabinet file | MS-CAB | Microsoft Cabinet | InstallShield CAB (auto)
- deb | Debian package | udeb (auto)
- RPM | RPM package | Red Hat package | RPM Package Manager (auto)
- 7z | 7zip | 7-Zip archive | p7zip | 7-Zip format (auto)
- ustar | POSIX tar (auto)

## Memory leak
- SFX | self-extracting archive | SEA | self-extracting (auto)
- ar | ar archive | Unix ar | static library archive | Unix ar archive | .a archive (auto)
- cpio | cpio archive | gcpio | initramfs archive | bsdcpio | copy in copy out | cpio odc | cpio newc (auto)
- WARC | Web ARChive (auto)
- PHAR | PHP archive (auto)
- LZX | unlzx | Amiga LZX (auto)
- asar | Electron asar (auto)
- RPA | Ren'Py archive | unrpa (auto)

## Race condition
- makeself (auto)
- Compact Pro | cpt | Compactor (auto)
- WIM | Windows Imaging Format | wimlib | Windows Image (auto)
- xar | eXtensible ARchive (auto)
- comic book archive | cbz | cbr | cb7 (auto)
- shar | shell archive | sharutils | shell archive format (auto)
- ZPAQ | zpaqfranz (auto)

## Heisenbug
- PAK | Quake PAK | PAK file (auto)
- DiskDoubler (auto)
- Squeeze (auto)
- LBR | CP/M library (auto)
- ShrinkIt | NuFX | shk | NuFile (auto)
- HA | ha archiver (auto)
- UHA | UltraHuffman Archive (auto)
- ALZ | ALZip | unalz (auto)
- B1 | B1 Free Archiver | B1 archive (auto)
- SQX | SQX archive (auto)
- UltraCompressor | UC2 | UltraCompressor II (auto)
- Spark | Acorn Spark | SparkFS (auto)
- PEA | PeaZip archive (auto)
- AppleLink Package | ALP (auto)
- XP3 | KiriKiri archive (auto)
- ZArchive (auto)
- qpress (auto)
- MAFF | Mozilla Archive Format (auto)
- MAR | Mozilla ARchive (auto)
- DGCA (auto)
- RK | RK archive | WinRK (auto)
- WinMount (auto)
- ARC | SEA ARC | nomarch (auto)
- StuffIt | sit | StuffIt archive (auto)
- LHA | LZH | lharc | lhasa | LHZ (auto)
- WAR | web archive java | Web Application Archive (auto)
- ARJ | unarj | Archived by Robert Jung (auto)
- pax | extended tar format | extended tar (auto)
- ZOO | unzoo | Zoo archive (auto)
- EAR | enterprise archive (auto)
- StuffIt X | sitx (auto)
- ACE | WinAce | unace (auto)
- PackIt | pit (auto)
- DAR | Disk ARchive (auto)
- FreeArc | arc freearc (auto)
- KGB | KGB Archiver (auto)
- MPQ | smpq | StormLib | Mo'PaQ (auto)
- ZIM | openZIM (auto)
- Quadruple D | QDA (auto)
- EGG (auto)
- Binary II (auto)
- PMA (auto)

## Bit Flip
- vimball | Vimball archive

## Inbox
- IPK (suggested: heisenbug)
- Solaris package datastream (suggested: heisenbug)
`;export{e as default};
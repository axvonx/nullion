# Source audit: macos-command (Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux))

Status draft, 119 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## developer and diagnostic tools · ~15 in bank · 16 verified missing

Missing: instruments, heap, malloc_history, dyld_info, nm, dsymutil, atos, codesign_allocate, lsof, swift-build, stringdups, lipo-info, vtool, bitcode_strip, metal, top

- ✓ github `herrbischoff/awesome-macos-command-line README.md`: a file (1461 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers; lists 1 of the missing (top). New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld
- ✓ github `apple-oss-distributions/system_cmds`: 59 entries, 18 already in the bank, 41 new, 30% of it already in the tiers. New: GCoreFrameworkTests, ac, accton, arch, at, atrun, chpass, cpuctl, dmesg, dynamic pager

## services, users, logs and automation · ~7 in bank · 14 verified missing

Missing: dseditgroup, dscacheutil, dsconfigad, dsimport, createhomedir, sharing, osacompile, osalang, launchd, nicl, niutil, asystem, syslog, mcxquery

- ✓ github `herrbischoff/awesome-macos-command-line README.md`: a file (1461 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers; lists 1 of the missing (launchd). New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld
- ✓ github `apple-oss-distributions/system_cmds`: 59 entries, 18 already in the bank, 41 new, 30% of it already in the tiers. New: GCoreFrameworkTests, ac, accton, arch, at, atrun, chpass, cpuctl, dmesg, dynamic pager

## software, installation and kernel extensions · ~10 in bank · 12 verified missing

Missing: kextunload, mkbom, productsign, kextfind, kextutil, kextstat, xar, pax, rosetta, installer_app, bom, mas

- ✓ github `herrbischoff/awesome-macos-command-line README.md`: a file (1461 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers; lists 1 of the missing (mas). New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld

## network · ~7 in bank · 11 verified missing

Missing: scselect, mDNSResponder, netstat, arp, pfctl, natpmp, ifconfig, traceroute6, wifivelocityd, nsupdate, sntp

- ~ github `apple-oss-distributions/network_cmds`: 17 entries, 1 already in the bank, 16 new, 6% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 4 of the missing (netstat, arp, ifconfig, traceroute6). New: arp, ifconfig, kdumpd, ndp, netstat, network cmds.xcodeproj, network cmds lib, ping, ping6, rarpd
- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers; lists 3 of the missing (netstat, wifivelocityd, sntp). New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld

## security and management · ~8 in bank · 11 verified missing

Missing: authorizationdb, certtool, sandbox-exec, kextcache, openssl, csreq, requirement, keychain, authopen, trustd, sudo_mdm

- ✓ github `herrbischoff/awesome-macos-command-line README.md`: a file (1461 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers. New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld

## disks, boot and backup · ~8 in bank · 9 verified missing

Missing: diskarbitration, fsck_hfs, newfs_hfs, mount_apfs, newfs_apfs, fsck_apfs, diskimages-helper, hfs.util, apfs.util

- ~ github `apple-oss-distributions/diskdev_cmds`: 26 entries, 2 already in the bank, 24 new, 8% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: XCTests, dev mkdb, dirs cleaner, diskdev cmds.xcodeproj, disklib, edquota, edt fstab, fdisk, fsck, fstyp
- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers. New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld

## settings, power and system information · ~15 in bank · 7 verified missing

Missing: PlistBuddy, kextstat, machine, atsutil, lsregister, iostat, mdmclient

- ✓ github `herrbischoff/awesome-macos-command-line README.md`: a file (1461 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ github `apple-oss-distributions/system_cmds`: 59 entries, 18 already in the bank, 41 new, 30% of it already in the tiers; lists 1 of the missing (iostat). New: GCoreFrameworkTests, ac, accton, arch, at, atrun, chpass, cpuctl, dmesg, dynamic pager
- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers; lists 2 of the missing (machine, iostat). New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld

## desktop, files and media · ~19 in bank · 5 verified missing

Missing: chflags, SplitForks, DeRez, Rez, ibtool

- ✓ github `tldr-pages/tldr pages/osx`: 377 entries, 78 already in the bank, 299 new, 21% of it already in the tiers; lists 1 of the missing (chflags). New: accessorysensormgrd, adprivacyd, aerospace, aiac, airportd, alwaysonexclavesd, amfid, apachectl, apfsd, appinstalld
- ✓ github `herrbischoff/awesome-macos-command-line README.md`: a file (1461 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `apple-oss-distributions/file_cmds`: 32 entries, 1 already in the bank, 31 new, 3% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (chflags). New: chflags, chmod, chown, cksum, compress, cp, dd, df, du, file cmds.xcodeproj

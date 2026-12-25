# Source audit: windows-system-file (Name a file that ships with Windows or MS-DOS (a core system file such as a DLL, EXE, driver, boot or config file))

Status draft, 956 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## shipped assets · ~12 in bank · 26 verified missing

Missing: Bliss.bmp, tada.wav, chimes.wav, ding.wav, chord.wav, notify.wav, Windows Startup.wav, Windows Logon Sound.wav, Windows Error.wav, Windows Ding.wav, Azul.jpg, Ripple.wav, img0.jpg, vga.fon, cga40woa.fon, Clouds.bmp, Setup.bmp, Zapotec.bmp, Winnt.bmp, Arcade.bmp, The Microsoft Sound.wav, Windows Shutdown.wav, Windows XP Startup.wav, cursor.cur, aero_arrow.cur, tahomabd.ttf

- ✗ wikilist `List of typefaces included with Microsoft Windows`: unknown kind 'wikilist'
- ✓ wiki `Category:Windows files`: 15 entries, 12 already in the bank, 3 new, 120% of it already in the tiers. New: MSSTYLES, Microsoft Windows library files, Windows thumbnail cache

## files the OS creates · ~13 in bank · 23 verified missing

Missing: MEMORY.DMP, System.evtx, Application.evtx, Security.evtx, WIN386.SWP, $Recycle.Bin, $UsnJrnl, iconcache.db, pagefile.sys.tmp, $Bitmap, $MFTMirr, $AttrDef, $UpCase, setuperr.log, setupact.log, WindowsUpdate.log, Minidump, ntuser.dat.LOG1, Prefetch files, WER report files, DRIVERS.CAB, BOOTSECT.BAK, bootsqm.dat

- ✓ wiki `Category:Windows files`: 15 entries, 12 already in the bank, 3 new, 120% of it already in the tiers. New: MSSTYLES, Microsoft Windows library files, Windows thumbnail cache
- ✓ wiki `Category:Windows components`: 502 entries, 63 already in the bank, 439 new, 13% of it already in the tiers. New: .NET Foundation, .NET Framework version history, .NET My Services, .NET Persistence API, .NET Remoting, 3D Maze, AARD code, Aaron Goldberg, Action Center, Active Desktop

## libraries, kernel and drivers · ~17 in bank · 14 verified missing

Missing: ntfs.sys, d3d9.dll, ntkrnlmp.exe, tcpip.sys, win32kfull.sys, ci.dll, storport.sys, ndis.sys, fltmgr.sys, clfs.sys, amsi.dll, wdfilter.sys, dxgkrnl.sys, win32u.dll

- ✓ github `LOLBAS-Project/LOLBAS yml/OSLibraries`: 17 entries, 14 already in the bank, 3 new, 82% of it already in the tiers. New: Desk, PhotoViewer, Url
- ✓ github `reactos/reactos dll/win32`: 279 entries, 250 already in the bank, 29 new, 94% of it already in the tiers. New: advapi32 vista, atl, atl100, atl80, batt, beepmidi, cabinet, cards, fusion, hid
- ✓ github `reactos/reactos dll/cpl`: 23 entries, 13 already in the bank, 10 new, 56% of it already in the tiers. New: access, console, desk, hotplug, input, joy, main, openglcfg, powercfg, wined3dcfg

## system folders · ~22 in bank · 14 verified missing

Missing: Prefetch, drivers, Documents and Settings, SoftwareDistribution, DriverStore, Logs, CatRoot, Windows.old, Tasks, WindowsApps, Roaming, LocalLow, Sysnative, SysWOW64\drivers

- ✓ wiki `Category:Windows components`: 502 entries, 63 already in the bank, 439 new, 13% of it already in the tiers. New: .NET Foundation, .NET Framework version history, .NET My Services, .NET Persistence API, .NET Remoting, 3D Maze, AARD code, Aaron Goldberg, Action Center, Active Desktop
- ✓ wiki `Category:Windows files`: 15 entries, 12 already in the bank, 3 new, 120% of it already in the tiers. New: MSSTYLES, Microsoft Windows library files, Windows thumbnail cache

## programs and built-in tools · ~28 in bank · 8 verified missing

Missing: sihost.exe, taskhostw.exe, fontdrvhost.exe, runtimebroker.exe, wmiprvse.exe, audiodg.exe, lsaiso.exe, smartscreen.exe

- ✓ github `LOLBAS-Project/LOLBAS yml/OSBinaries`: 138 entries, 109 already in the bank, 29 new, 79% of it already in the tiers. New: AppInstaller, At, Bash, Change, Cipher, ConfigSecurityPolicy, Control, Expand, Extexport, Finger
- ✓ github `reactos/reactos base/system`: 19 entries, 17 already in the bank, 2 new, 90% of it already in the tiers. New: expand, format
- ✓ github `MicrosoftDocs/windowsserverdocs WindowsServerDocs/administration/windows-commands`: 873 entries, 190 already in the bank, 683 new, 22% of it already in the tiers. New: TOC, active, add, add alias, add volume, add 2, append, assign, assoc, at

## boot files · ~12 in bank · 8 verified missing

Missing: BCD, bootmgfw.efi, bootstat.dat, memtest.exe, bootvid.dll, boot.sdi, winpeshl.exe, BOOTNXT

- ~ wiki `Category:Boot loaders`: 49 entries, 2 already in the bank, 47 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: ACPI, AMD Platform Security Processor, Active State Power Management, Barebox, Boot Camp, BootX, BootX, Booting process of Android devices, Bootloader, Bootloader unlocking
- ✓ wiki `Category:Windows files`: 15 entries, 12 already in the bank, 3 new, 120% of it already in the tiers. New: MSSTYLES, Microsoft Windows library files, Windows thumbnail cache

## configuration and registry files · ~16 in bank · 7 verified missing

Missing: SAM, UsrClass.dat, networks, Amcache.hve, BBI, control.ini, msdos.ini

- ✓ wiki `Category:Configuration files`: 26 entries, 8 already in the bank, 18 new, 46% of it already in the tiers. New: .htaccess, .htpasswd, .properties, Configuration file, Deployment descriptor, EditorConfig, Fstab, INF file, INI file, Passwd
- ✓ wiki `Category:Windows files`: 15 entries, 12 already in the bank, 3 new, 120% of it already in the tiers. New: MSSTYLES, Microsoft Windows library files, Windows thumbnail cache

## MS-DOS files · ~34 in bank · 2 verified missing

Missing: DOSSHELL.EXE, DOSX.EXE

- ✓ github `microsoft/MS-DOS v4.0/src/CMD`: 38 entries, 16 already in the bank, 22 new, 42% of it already in the tiers. New: APPEND, ASSIGN, BACKUP, COMMAND, COMP, DEBUG, FC, FIND, FORMAT, GRAPHICS
- ✓ github `microsoft/MS-DOS v4.0/src/DEV`: 11 entries, 5 already in the bank, 6 new, 46% of it already in the tiers. New: ANSI, COUNTRY, DISPLAY, DRIVER, KEYBOARD, PRINTER
- ✓ wiki `Category:External DOS commands`: 33 entries, 14 already in the bank, 19 new, 42% of it already in the tiers. New: Choice, Comp, Debug, Dpath, File Compare, Find, Format, Help, Label, Microsoft Diagnostics

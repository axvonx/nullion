# Scope: Name a file that ships with Windows or MS-DOS (a core system file such as a DLL, EXE, driver, boot or config file)
id: windows-system-file · by: claude (draft: the owner may veto any line)

A named file or folder that Windows or MS-DOS itself ships or creates, in any version from MS-DOS 1.x and Windows 1.0 to today, including client and Server editions. "Core system file" in the prompt gives examples and is not a test of importance: built-in tools, system folders and files the OS writes while running also count. Files of apps under Program Files and of third-party software do not.

## Sub-kinds
- programs and built-in tools: shell, process and utility binaries (explorer.exe, svchost.exe, lsass.exe, cmd.exe, taskmgr.exe, regedit.exe, notepad.exe, dxdiag.exe)
- libraries, kernel and drivers: DLLs, kernel images, HAL, drivers and control panel modules (kernel32.dll, ntdll.dll, ntoskrnl.exe, hal.dll, win32k.sys, ntfs.sys, desk.cpl)
- boot files: modern and legacy (bootmgr, BCD, winload.exe, NTLDR, boot.ini, IO.SYS, MSDOS.SYS)
- MS-DOS files: command interpreter, external commands, device drivers and startup files (COMMAND.COM, FORMAT.COM, HIMEM.SYS, EMM386.EXE, AUTOEXEC.BAT, CONFIG.SYS)
- configuration and registry files: text config and hive files (hosts, win.ini, system.ini, SYSTEM, SAM, SOFTWARE, NTUSER.DAT)
- files the OS creates: paging, hibernation, cache, metadata, log and dump files (pagefile.sys, swapfile.sys, hiberfil.sys, Thumbs.db, desktop.ini, MEMORY.DMP, setupapi.dev.log, $MFT)
- system folders: directories Windows or MS-DOS ships or creates (Windows, System32, SysWOW64, WinSxS, Prefetch, AppData, C:\DOS)
- shipped assets: fonts, sounds, wallpapers and similar files that come with the OS (arial.ttf, tada.wav, Bliss.bmp)

## In
- DLLs and EXEs in C:\Windows or System32, including kernel32.dll, ntdll.dll, cmd.exe and taskmgr.exe.
- Built-in tools such as regedit.exe, notepad.exe and dxdiag.exe.
- bootmgr, BCD, winload.exe, NTLDR and IO.SYS.
- The hosts file and the registry hive files SYSTEM, SAM, SOFTWARE and NTUSER.DAT.
- System32 and other system folders, since the category covers folders. This includes the Program Files folder itself, though not the app files inside it.
- Log, event, dump and cache files that the OS itself creates (System.evtx, MEMORY.DMP).
- Files from optional Windows features, outside Program Files (wsl.exe).
- A file named with or without its extension or path when it is still clearly that file (dxdiag, system32, pagefile).

## Out
- The registry as a whole, and keys or values (HKEY_LOCAL_MACHINE): they are not files or folders.
- Display names and descriptions that are not file names ("Task Manager", "Blue Screen", "Control Panel"): name the file (taskmgr.exe, control.exe).
- Processes and services with no file of their own (System Idle Process, a service's short name).
- Files of apps under Program Files, even Microsoft's own or bundled ones (wordpad.exe, iexplore.exe, winword.exe).
- Third-party software and drivers, even if preinstalled by a PC maker (chrome.exe, nvlddmkm.sys).
- Separate Microsoft downloads and products that Windows does not ship or create (procexp.exe, Sysinternals tools).
- Bare extensions or file types (.dll, "a driver").
- API calls, environment variables and config settings (CreateProcess, %SystemRoot%, FILES=).

## Examples
- off-by-one: System32, explorer.exe, cmd.exe, notepad.exe, AUTOEXEC.BAT
- npe: svchost.exe, pagefile.sys, kernel32.dll, hosts, CONFIG.SYS, COMMAND.COM
- leak: ntoskrnl.exe, hal.dll, lsass.exe, hiberfil.sys, NTLDR, Thumbs.db
- race: ntdll.dll, winload.exe, NTUSER.DAT, WinSxS, HIMEM.SYS, MSDOS.SYS
- heisenbug: ntdetect.com, bootstat.dat, swapfile.sys, setupapi.dev.log, DBLSPACE.BIN

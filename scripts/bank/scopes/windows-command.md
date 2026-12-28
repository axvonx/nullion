# Scope: Name a Windows command
id: windows-command · by: claude (draft: the owner may veto any line)

A command-line program or built-in command of the Windows or MS-DOS command prompt (cmd.exe), run by typing its name at the prompt: internal commands built into cmd.exe or COMMAND.COM (dir, copy, cd) and external commands shipped with Windows or MS-DOS as separate executables (ipconfig, chkdsk, robocopy, bcdedit, icacls). Commands from any Windows or MS-DOS version count, current or historical (deltree, edlin, scandisk). PowerShell cmdlets, GUI programs and third-party tools do not.

## Sub-kinds
- file and directory commands: dir, copy, xcopy, robocopy, del, ren, md, rd, tree, attrib, icacls, takeown
- disk and filesystem utilities: chkdsk, format, diskpart, fsutil, defrag, label, vol, scandisk, fdisk
- network commands: ipconfig, ping, tracert, netstat, nslookup, arp, route, netsh, pathping, nbtstat
- process, system and boot commands: tasklist, taskkill, systeminfo, shutdown, bcdedit, sfc, dism, sc, wmic
- batch and shell built-ins: echo, set, if, for, goto, call, pause, rem, title, prompt, doskey
- user, policy and security commands: net, gpupdate, gpresult, cipher, whoami, runas, cacls
- text and console utilities: type, more, find, findstr, sort, cls, edlin, debug, mode
- legacy DOS commands: deltree, append, assign, join, subst, share, mem, fc, comp, graphics

## In
- Internal (built-in) commands of cmd.exe and COMMAND.COM, and external commands that run at the command prompt.
- MS-DOS, Windows 9x, NT, and current Windows commands; removed or deprecated ones such as wmic and edlin count.
- Command-line programs shipped with Windows or MS-DOS, including those from resource kits or optional features when documented as Windows commands (for example Microsoft's Windows commands reference).
- A command by its command name (robocopy, not "Robust File Copy").
- regedit: typed at the prompt, with its own switches, like mstsc and cleanmgr. (owner, 2026-12-28)

## Out
- PowerShell cmdlets and functions (Get-ChildItem, Test-NetConnection), even though they run in a console.
- GUI programs launched by name (notepad, mspaint, calc).
- Third-party tools (7z, curl builds installed separately, PuTTY, Sysinternals utilities).
- Unix or WSL commands (ls, grep, bash) and Git Bash tools.
- Windows APIs, environment variables, switches and flags (%PATH%, /s, /y), and batch syntax elements that are not commands.
- Scripting hosts, interpreters and languages (cscript, wscript, VBScript, batch itself) and build or development tools (msbuild, nmake, cl).
- Services and daemons (Windows services) and file names of config files.
- Per-use invocations (dir /s /b, ping -t): name the command, not a command line.

## Examples
- off-by-one: dir, cd, copy, cls, echo
- npe: ipconfig, ping, tasklist, xcopy, attrib
- leak: chkdsk, robocopy, netstat, taskkill, findstr
- race: bcdedit, icacls, diskpart, sfc, gpresult
- heisenbug: fsutil, pathping, takeown, edlin, deltree

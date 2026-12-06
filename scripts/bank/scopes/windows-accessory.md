# Scope: Name a program that came with Windows
id: windows-accessory · by: claude (draft: the owner may veto any line)

A user-facing program bundled with a Microsoft Windows release, from Windows 1.0 through current Windows 11, including programs later removed or replaced. It covers the accessories, the bundled games, the communication and multimedia tools, the system utilities a user launches, and the bundled apps of newer releases. It is the program that shipped in the box, not the Windows version, a driver, a framework or an administrative console snap-in.

## Sub-kinds
- accessories and editors: Notepad, WordPad, Paint, Calculator, Character Map, Cardfile, Write, Sticky Notes, Snipping Tool
- bundled games: Minesweeper, Solitaire, FreeCell, Hearts, Reversi, Space Cadet Pinball, Spider Solitaire, Chess Titans
- communication and internet: HyperTerminal, Internet Explorer, Outlook Express, Windows Messenger, NetMeeting, Phone Dialer, Microsoft Edge
- multimedia: Windows Media Player, Sound Recorder, Media Center, Windows Movie Maker, Windows Photo Gallery, Groove Music
- system utilities users run directly: Task Manager, File Explorer, Disk Defragmenter, ScanDisk, Control Panel, Registry Editor, Command Prompt, Windows Terminal, Backup
- bundled Store-era apps: Mail, Calendar, Maps, Photos, Clock, Weather, Xbox app, Microsoft To Do
- desktop gadgets and helpers: Clipboard Viewer, Windows Calendar, Magnifier, Narrator, On-Screen Keyboard, Windows Journal

## In
- Programs bundled with any Windows release: Windows 1.0 to 3.x, 9x, NT, 2000, XP, Vista, 7, 8, 10 and 11.
- Programs bundled with a release and later removed, such as Windows Movie Maker, Cardfile, HyperTerminal and Windows Messenger.
- Bundled games and accessibility tools that a user launches directly.
- Programs that came with the system as optional Windows components or with Windows Plus! packs, when Microsoft shipped them as part of Windows.
- Command-line tools that came with Windows when they are named programs of their own (ping, ipconfig, chkdsk, xcopy).

## Out
- Admin console snap-ins such as Device Manager, Event Viewer, Disk Management and Group Policy Editor (the Accepts line excludes them).
- Drivers, kernel components and background services (svchost, Windows Update service).
- Frameworks and runtimes: DirectX, .NET Framework, Win32, Visual C++ redistributables.
- Windows versions and editions themselves (Windows XP, Windows 11 Home), and the named features of them (Aero, Start menu).
- Programs Microsoft sold separately or that came only with another product, such as Microsoft Office, Visual Studio, Microsoft Paint 3D downloaded outside Windows, and third-party OEM bloatware.
- Third-party programs that were only preinstalled by a PC maker, such as trial antivirus or manufacturer utilities.

## Examples
- off-by-one: Notepad, Paint, Calculator, Solitaire, Minesweeper
- npe: WordPad, Task Manager, Internet Explorer, Windows Media Player, FreeCell
- leak: Character Map, Sound Recorder, Hearts, Snipping Tool, Registry Editor
- race: Space Cadet Pinball, HyperTerminal, Outlook Express, Windows Movie Maker, Magnifier
- heisenbug: Cardfile, Phone Dialer, NetMeeting, Clipboard Viewer, Windows Journal

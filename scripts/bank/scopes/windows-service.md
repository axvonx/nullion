# Scope: Name a Windows service
id: windows-service · by: claude (draft: the owner may veto any line)

A Windows service is a background program registered with the Service Control Manager (the list in services.msc) that ships with Windows itself. It counts by display name (Print Spooler) or short service name (Spooler, wuauserv, W32Time). The scope covers the Windows NT family, from NT 3.1 through Windows 11 25H2 and Windows Server 2025. Client and server editions both count, and so do services that were later removed or renamed. Third-party and later-installed services do not.

## Sub-kinds
- core system and RPC: Remote Procedure Call (RPC), DCOM Server Process Launcher, Plug and Play, Event Log, Task Scheduler, Windows Management Instrumentation
- networking: DHCP Client, DNS Client, Workstation, Server, Remote Registry, Network Location Awareness, Windows Firewall (Windows Defender Firewall, mpssvc)
- security and identity: Cryptographic Services, Security Accounts Manager, Windows Defender (Microsoft Defender Antivirus Service, WinDefend), Credential Manager
- update, time and maintenance: Windows Update (wuauserv), BITS, Windows Time (W32Time), SysMain (formerly Superfetch), Print Spooler
- default-install client services: Xbox Live Auth Manager, Windows Search, Bluetooth Support Service, Windows Audio, Clipboard User Service
- removed or legacy services: Messenger, Alerter, NetDDE, Indexing Service, Telephony (TapiSrv) in its older forms

## Main sources
- Windows components: lists Windows system components (471 names new to the bank)
- Windows communication and services: networking and communication services (45 names new to the bank)
- Windows services: direct service category (5 names new to the bank)
- reactos/reactos/base/services: ReactOS reimplementation of NT services (5 names new to the bank)

## In
- Any Microsoft service in services.msc on a default install of an NT-family Windows version in the pinned range, client or server.
- Services a Windows edition ships in its default image but that are removed or renamed in later versions.
- Display name or short name (Spooler, wuauserv, W32Time), either of which counts.
- Common abbreviations and former names as aliases: Windows Firewall, Event Log, Windows Time, RPC, Superfetch for SysMain, Windows Defender.
- IIS, but only as an alias of World Wide Web Publishing Service (W3SVC).
- Default-install client services such as Xbox Live Auth Manager, even if no one uses them.

## Out
- Host and system processes that are not services: svchost, explorer.exe, lsass.exe, csrss.exe, services.exe.
- Drivers and kernel components, even when they appear in Device Manager or `sc query type= driver`.
- Server roles and separately installed products: SQL Server, Exchange, and the IIS role as a whole. Only W3SVC counts.
- Third-party services: Steam Client Service, Nvidia services, antivirus engines, Chrome or Adobe updaters.
- Non-service meanings: Service Packs, Microsoft 365, Azure, and consumer apps such as OneDrive.
- Per-user instance suffixes (for example _1a2b3c): name the base service.
- Tools for managing services: sc.exe, services.msc, net start.

## Examples
- off-by-one: Print Spooler, Windows Update, Event Log, Remote Procedure Call (RPC), Windows Time
- npe: Windows Firewall, BITS, Task Scheduler, Windows Search, Remote Registry
- leak: SysMain, Cryptographic Services, Windows Management Instrumentation, DHCP Client, Windows Audio
- race: Xbox Live Auth Manager, Bluetooth Support Service, Clipboard User Service, Network Location Awareness, DCOM Server Process Launcher
- heisenbug: Messenger, Alerter, NetDDE, Indexing Service, Superfetch

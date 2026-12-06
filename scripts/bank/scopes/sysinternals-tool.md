# Scope: Name a Sysinternals tool
id: sysinternals-tool · by: claude (draft: the owner may veto any line)

A tool in Microsoft's Sysinternals suite, the free Windows utilities originally written by Mark Russinovich and Bryce Cogswell and now published by Microsoft. Any tool on the current Microsoft Learn Sysinternals index counts, and so do retired tools that Wikipedia documents. Tools are judged by their tool name, with executable-name and spacing variants treated as the same answer. Built-in Windows tools and other Microsoft utilities do not count.

## Sub-kinds
- process tools: Process Explorer, Process Monitor, ProcDump, VMMap, ListDLLs, Handle, PsKill
- file and disk tools: Sigcheck, Streams, SDelete, DiskView, Contig, DiskMon, Disk2vhd
- security tools: Sysmon, AccessChk, AccessEnum, ShareEnum, Autoruns, RootkitRevealer
- network tools: TCPView, PsPing, Whois
- system information tools: WinObj, BgInfo, PsInfo, PsList, PsLoggedOn, PsService, CoreInfo
- PsTools remote and admin utilities: PsExec, PsShutdown, PsPasswd, PsSuspend, PsGetSid, PsLogList
- desktop utilities: ZoomIt, Desktops, RAMMap, BgInfo
- retired tools: Filemon, Regmon, NewSID (rare answers)

## In
- Every tool on the current Microsoft Learn Sysinternals index, including every PsTools member (PsList, PsInfo, PsLoggedOn, PsService and the rest), ProcDump and WinObj.
- Retired tools documented on Wikipedia (Filemon, Regmon, NewSID, DiskMon) are accepted as rare answers.
- Executable-name and spacing variants are aliases of the same tool: procexp, procmon, psexec, "ps exec", autorunsc.
- Linux ports are aliases of their Windows tool, not separate answers: ProcDump for Linux (ProcDump), Sysmon for Linux (Sysmon).
- A tool by its short name or its full name (Process Explorer or Procexp, Sysmon or System Monitor).

## Out
- Windows built-ins such as Task Manager, Resource Monitor, Event Viewer and Performance Monitor.
- Other Microsoft utilities that are not in Sysinternals, such as PowerToys and the Windows SDK tools.
- Russinovich's non-Sysinternals work, such as his books and novels, or Winternals products outside the suite.
- The Sysinternals Suite bundle itself, and its Live or Store packaging, as a single answer.
- Individual command-line switches, drivers or components inside a tool (PSEXESVC, procexp.sys).
- Third-party tools that merely resemble a Sysinternals tool.

## Examples
- off-by-one: Process Explorer, Process Monitor, Autoruns, PsExec, TCPView
- npe: Sysmon, ZoomIt, ProcDump, BgInfo, Sigcheck
- leak: Handle, ListDLLs, AccessChk, VMMap, RAMMap
- race: WinObj, PsList, PsKill, Streams, SDelete
- heisenbug: DiskMon, Filemon, Regmon, NewSID, RootkitRevealer

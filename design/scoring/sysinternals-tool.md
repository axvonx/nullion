# Scoring: sysinternals-tool (Name a Sysinternals tool)

98 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 37 (38%) | 34 | 0 |
| leak | 2 (2%) | 9 | 0 |
| race | 0 (0%) | 8 | 0 |
| heisenbug | 57 (58%) | 45 | 0 |

Same tier as today: 83/98 (85%).

## Off-by-one (2)

Process Explorer 4.0 [0c 242q 3f 0s 0p], PsExec 3.9 [0c 989q 1f 0s 0p]

## Null pointer exception (37)

Process Monitor 3.7 [0c 114q 2f 0s 0p], Autoruns 3.6 [1253c 0q 3f 0s 0p], Sysmon 3.4 [59c 0q 5f 0s 0p], Handle 3.4 [1818c 0q 3f 0s 0p], Du 3.3 [0c 1794q 1f 1s 0p], ProcDump 3.3 [88c 59q 8f 3089s 0p], TCPView 3.1 [0c 0q 5f 0s 0p], PsTools 2.9 [0c 105q 2f 0s 0p], DebugView 2.9 [0c 62q 2f 0s 0p], ZoomIt 2.8 [0c 0q 3f 0s 0p], Sigcheck 2.7 [0c 0q 1f 0s 0p], VMMap 2.6 [0c 29q 2f 0s 0p], Filemon 2.6 [0c 0q 3f 0s 0p], PsList 2.6 [0c 0q 5f 0s 0p], AccessChk 2.6 [0c 0q 2f 0s 0p], PsKill 2.6 [0c 0q 0f 0s 0p], CPUSTRES 2.5 [0c 0q 0f 0s 0p], Autologon 2.5 [0c 28q 2f 0s 0p], CPUMon 2.5 [0c 0q 1f 0s 0p], Junction 2.5 [0c 0q 0f 0s 0p], BgInfo 2.5 [0c 0q 2f 0s 0p], Strings 2.4 [0c 184470q 2f 0s 0p], Disk2vhd 2.4 [0c 32q 1f 0s 0p], SDelete 2.4 [0c 204q 10f 0s 0p], RAMMap 2.4 [0c 0q 2f 0s 0p], WinObj 2.2 [0c 0q 2f 0s 0p], PsPing 2.2 [0c 0q 1f 0s 0p], Streams 2.2 [0c 15753q 1f 0s 0p], AD Explorer 2.2 [0c 6q 1f 0s 0p], PMon 2.1 [0c 0q 0f 0s 0p], ListDLLs 2.0 [0c 0q 1f 0s 0p], Regmon 2.0 [0c 0q 0f 0s 0p], VolumeID 2.0 [0c 0q 1f 0s 0p], MoveFile 2.0 [0c 52q 1f 0s 0p], RDCMan 2.0* [0c 0q 2f 0s 0p], Sync 2.0* [0c 0q 0f 0s 0p], Whois 2.0* [0c 626q 37f 0s 0p]

## Memory leak (2)

BlueScreen 1.0* [0c 1883q 0f 0s 0p], LoadOrder 0.9 [0c 30q 0f 0s 0p]

## Race condition (0)



## Heisenbug (57)

DiskMon 2.0 [0c 0q 3f 63s 0p], DiskView 2.0 [0c 0q 2f 0s 0p], Desktops 1.9 [0c 0q 1f 0s 0p], NewSID 1.9 [0c 0q 0f 0s 0p], RootkitRevealer 1.9 [0c 0q 0f 0s 0p], PsService 1.9 [0c 0q 1f 0s 0p], DLLView 1.8 [0c 0q 0f 0s 0p], PsLoggedOn 1.8 [0c 0q 1f 0s 0p], Fundelete 1.8 [0c 0q 0f 0s 0p], PsPasswd 1.8 [0c 0q 1f 0s 0p], PsInfo 1.8 [0c 0q 3f 0s 0p], PageDefrag 1.8 [0c 0q 0f 0s 0p], PsShutdown 1.7 [0c 0q 1f 0s 0p], PsFile 1.7 [0c 0q 1f 0s 0p], RegJump 1.7 [0c 0q 1f 0s 0p], PsUptime 1.6 [0c 0q 0f 0s 0p], PsSuspend 1.6 [0c 0q 1f 0s 0p], Netstatp 1.6 [0c 0q 0f 0s 0p], NTFSDOS 1.6 [0c 0q 0f 0s 0p], RU 1.6 [0c 0q 0f 0s 0p], PortMon 1.5 [0c 0q 3f 0s 0p], LogonSessions 1.5 [0c 0q 1f 0s 0p], CoreInfo 1.5 [0c 0q 7f 0s 0p], ShareEnum 1.5 [0c 0q 2f 68s 0p], LiveKd 1.5 [0c 5q 1f 0s 0p], ShellRunAs 1.4 [0c 0q 1f 0s 0p], AccessEnum 1.4 [0c 0q 2f 0s 0p], PsLogList 1.4 [0c 0q 1f 0s 0p], Testlimit 1.4 [0c 0q 0f 0s 0p], Contig 1.4 [0c 0q 2f 0s 0p], PsGetSid 1.4 [0c 0q 1f 0s 0p], TDIMon 1.4 [0c 0q 0f 0s 0p], PipeList 1.4 [0c 0q 1f 0s 0p], NTCrash 1.3 [0c 0q 0f 0s 0p], NTFSInfo 1.3 [0c 0q 1f 0s 0p], FindLinks 1.3 [0c 0q 1f 0s 0p], AD Insight 1.3 [0c 0q 1f 0s 0p], AdRestore 1.2 [0c 0q 1f 0s 0p], ProcFeatures 1.1 [0c 0q 0f 0s 0p], RegDelNull 1.1 [0c 0q 1f 0s 0p], Hex2dec 1.1 [0c 0q 2f 0s 0p], VxDMon 1.0 [0c 0q 0f 0s 0p], ClockRes 1.0 [0c 0q 1f 0s 0p], DiskExt 1.0* [0c 0q 1f 0s 0p], Formatx 1.0 [0c 0q 0f 0s 0p], RegHide 0.9 [0c 0q 0f 0s 0p], PendMoves 0.9 [0c 0q 1f 0s 0p], EFSDump 0.9 [0c 0q 1f 0s 0p], Ctrl2cap 0.8 [0c 0q 1f 0s 0p], JCD 0.8 [0c 0q 0f 1s 0p], Tokenmon 0.7 [0c 0q 0f 0s 0p], NTFS for Windows 98 0.7 [0c 0q 0f 0s 0p], CacheSet 0.6 [0c 0q 1f 0s 0p], Chkdskx 0.5 [0c 0q 0f 0s 0p], FAT32 for Windows NT 4.0 0.3 [0c 0q 0f 0s 0p], LDMDump 0.0* [0c 0q 1f 0s 0p], ListEnt 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

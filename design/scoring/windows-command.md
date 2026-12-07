# Scoring: windows-command (Name a Windows command)

288 answers (Bit Flip and Works on my machine left out); 36 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 15 (5%) | 6 | 0 |
| npe | 92 (32%) | 47 | 0 |
| leak | 12 (4%) | 50 | 0 |
| race | 9 (3%) | 70 | 0 |
| heisenbug | 160 (56%) | 115 | 0 |

Same tier as today: 142/288 (49%).

## Off-by-one (15)

ping 5.8 [13343c 0q 0f 0s], dir 5.6 [757c 0q 0f 0s], cd 5.5 [2021c 203q 0f 0s], cmd 5.2 [0c 29619q 0f 0s], start 5.0* [194c 0q 1f 0s], help 5.0* [137c 0q 0f 0s], exit 5.0* [80c 0q 0f 0s], cls 5.0 [305c 0q 0f 0s], echo 4.9 [1074c 0q 3f 0s], ipconfig 4.7 [1290c 227q 1f 0s], copy 4.6 [373c 2316q 1f 0s], del 4.6 [259c 0q 0f 0s], shutdown 4.4 [774c 0q 2f 0s], tracert 4.4 [3505c 727q 0f 0s], md 4.4 [628c 1430q 0f 7s]

## Null pointer exception (92)

format 4.4 [201c 0q 0f 0s], date 4.3 [1663c 0q 0f 0s], if 4.0* [2665c 0q 0f 0s], goto 4.0* [2010c 1068q 6f 0s], path 4.0* [1824c 0q 1f 0s], whoami 4.0* [700c 16q 1f 0s], move 4.0* [119c 52q 1f 0s], type 4.0* [0c 0q 0f 0s], pause 4.0* [0c 0q 2f 0s], netstat 4.0 [1622c 1353q 1f 0s], tree 3.8 [743c 44q 0f 0s], ftp 3.8 [10360c 0q 0f 0s], sort 3.7 [0c 0q 0f 0s], hostname 3.7 [0c 2522q 0f 0s], ren 3.6 [187c 0q 11f 0s], chkdsk 3.6 [1313c 509q 1f 0s], defrag 3.6 [0c 342q 1f 0s], telnet 3.6 [0c 3502q 0f 0s], nslookup 3.5 [2974c 663q 1f 0s], rd 3.5 [164c 154q 1f 0s], find 3.4 [0c 0q 0f 0s], set 3.4 [0c 0q 0f 0s], timeout 3.4 [480c 10834q 2f 0s], net 3.3 [182c 202q 0f 0s], for 3.3 [3591c 0q 0f 0s], taskkill 3.2 [0c 281q 0f 0s], route 3.2 [187c 0q 0f 0s], logoff 3.2 [0c 275q 0f 0s], xcopy 3.2 [411c 1025q 0f 0s], more 3.2 [320c 0q 0f 0s], fdisk 3.1 [607c 869q 0f 0s], tasklist 3.1 [71c 187q 1f 0s], where 3.0 [193c 0q 0f 0s], arp 3.0 [0c 0q 0f 0s], rem 3.0* [1903c 0q 0f 0s], kill 3.0* [733c 0q 0f 0s], debug 3.0* [409c 53409q 0f 0s], findstr 3.0 [182c 821q 0f 0s], ver 3.0* [132c 0q 0f 0s], print 3.0* [79c 0q 0f 0s], convert 3.0* [41c 0q 0f 0s], time 3.0* [0c 0q 41f 0s], prompt 3.0* [0c 0q 0f 0s], mode 3.0* [0c 0q 0f 0s], edit 3.0* [0c 0q 0f 0s], sfc 2.9 [406c 0q 0f 0s], robocopy 2.9 [1951c 1797q 0f 0s], systeminfo 2.9 [0c 27q 2f 0s], color 2.9 [0c 0q 4f 0s], call 2.8 [0c 0q 0f 0s], scandisk 2.8 [454c 26q 0f 0s], reg 2.8 [0c 0q 0f 1709s], sc 2.7 [630c 0q 0f 0s], netsh 2.7 [69c 753q 0f 0s], pushd 2.6 [0c 78q 0f 0s], deltree 2.6 [149c 0q 0f 0s], backup 2.6 [0c 0q 2f 0s], runas 2.6 [253c 588q 3f 0s], msiexec 2.6 [3613c 9371q 0f 0s], mklink 2.5 [590c 190q 0f 0s] ...

## Memory leak (12)

subst 1.9 [371c 78q 1f 0s], bcdedit 1.8 [0c 186q 0f 0s], ntbackup 1.7 [83c 50q 0f 0s], fsutil 1.7 [0c 48q 0f 0s], forfiles 1.7 [49c 96q 0f 0s], certutil 1.7 [0c 158q 0f 0s], wbadmin 1.6 [80c 46q 0f 0s], qprocess 1.5 [0c 683q 0f 0s], winrs 1.3 [484c 219q 0f 0s], openfiles 1.2 [0c 139q 0f 0s], jetpack 0.8 [0c 261q 2f 0s], dtrace 0.3 [883c 307q 3f 0s]

## Race condition (9)

driverquery 1.9 [1819c 0q 0f 0s], dcpromo 1.7 [0c 14q 0f 0s], wevtutil 1.6 [0c 20q 0f 0s], manage-bde 1.6 [3768c 0q 0f 0s], shadow 1.5 [0c 0q 36f 0s], klist 1.5 [0c 15q 0f 0s], certreq 1.4 [0c 15q 0f 0s], bcdboot 1.3 [0c 17q 0f 0s], ktpass 1.0 [0c 14q 0f 0s]

## Heisenbug (160)

chcp 2.0 [0c 0q 0f 0s], choice 2.0 [54c 0q 0f 0s], expand 2.0 [0c 0q 0f 0s], setlocal 1.9 [0c 0q 0f 0s], diskcopy 1.9 [75c 0q 0f 0s], getmac 1.9 [0c 0q 1f 89s], tskill 1.9 [0c 0q 0f 0s], gpresult 1.9 [0c 0q 1f 0s], takeown 1.8 [0c 0q 0f 0s], restore 1.8 [0c 0q 1f 0s], pnputil 1.8 [0c 0q 0f 0s], assoc 1.8 [120c 0q 0f 0s], dcdiag 1.7 [0c 0q 0f 0s], endlocal 1.7 [0c 0q 0f 0s], ftype 1.7 [10c 0q 0f 0s], join 1.7 [0c 0q 0f 0s], comp 1.6 [60c 0q 0f 0s], netdom 1.6 [0c 0q 0f 0s], eventcreate 1.6 [1077c 4q 0f 0s], cmdkey 1.6 [0c 0q 0f 0s], chkntfs 1.6 [0c 0q 0f 0s], vssadmin 1.6 [0c 5q 0f 0s], setspn 1.6 [0c 0q 0f 0s], bitsadmin 1.5 [0c 0q 0f 0s], cipher 1.5 [0c 0q 2f 0s], verify 1.5 [0c 0q 1f 0s], tsdiscon 1.5 [0c 0q 0f 0s], waitfor 1.5 [0c 0q 2f 0s], replace 1.4 [40c 0q 3f 0s], compact 1.4 [0c 0q 0f 0s], dnscmd 1.4 [0c 4q 0f 0s], tracerpt 1.4 [0c 0q 0f 0s], secedit 1.4 [0c 0q 0f 0s], prnjobs 1.4 [0c 0q 0f 0s], autochk 1.4 [0c 0q 0f 0s], auditpol 1.3 [0c 0q 0f 0s], logman 1.3 [0c 0q 0f 0s], typeperf 1.3 [0c 0q 0f 0s], servermanagercmd 1.3 [0c 0q 0f 0s], unformat 1.3 [0c 0q 0f 0s], rpcping 1.3 [0c 0q 0f 0s], append 1.2 [0c 0q 0f 0s], netcfg 1.2 [0c 5q 2f 0s], prnqctl 1.2 [0c 0q 0f 0s], msherc 1.2 [0c 0q 0f 0s], diskcomp 1.2 [0c 0q 0f 0s], qwinsta 1.2 [0c 0q 0f 0s], freedisk 1.2 [0c 0q 0f 0s], verifier 1.2 [0c 0q 1f 0s], wecutil 1.2 [0c 0q 0f 0s], memmaker 1.2 [0c 0q 0f 0s], pktmon 1.2 [0c 0q 0f 0s], serverceipoptin 1.2 [0c 0q 0f 0s], prnmngr 1.2 [0c 0q 0f 0s], msd 1.1 [0c 0q 0f 0s], mountvol 1.1 [0c 0q 0f 0s], tzutil 1.1 [0c 0q 0f 0s], tscon 1.1 [0c 0q 0f 0s], smartdrv 1.1 [0c 0q 0f 0s], regini 1.1 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

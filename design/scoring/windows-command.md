# Scoring: windows-command (Name a Windows command)

427 answers (Bit Flip and Works on my machine left out); 49 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 17 (4%) | 15 | 0 |
| npe | 102 (24%) | 96 | 0 |
| leak | 27 (6%) | 30 | 0 |
| race | 16 (4%) | 67 | 0 |
| heisenbug | 265 (62%) | 219 | 0 |

Same tier as today: 349/427 (82%).

## Off-by-one (17)

sleep 6.0* [203c 0q 0f 0s 0p], ping 5.8 [13343c 0q 0f 0s 0p], dir 5.6 [757c 0q 0f 0s 0p], cd 5.5 [2021c 203q 0f 0s 0p], cmd 5.2 [0c 29619q 0f 0s 0p], start 5.0* [194c 0q 1f 0s 0p], help 5.0* [137c 0q 0f 0s 0p], exit 5.0* [80c 0q 0f 0s 0p], lock 5.0* [0c 0q 4f 0s 0p], cls 5.0 [305c 0q 0f 0s 0p], echo 4.9 [1074c 0q 3f 0s 0p], ipconfig 4.7 [1290c 227q 1f 0s 0p], copy 4.6 [373c 2316q 1f 0s 0p], del 4.6 [259c 0q 0f 0s 0p], shutdown 4.4 [774c 0q 2f 0s 0p], tracert 4.4 [3505c 727q 0f 0s 0p], md 4.4 [628c 1430q 0f 7s 0p]

## Null pointer exception (102)

format 4.4 [201c 0q 0f 0s 0p], date 4.3 [1663c 0q 0f 0s 0p], if 4.0* [2665c 0q 0f 0s 0p], goto 4.0* [2010c 1068q 6f 0s 0p], path 4.0* [1824c 0q 1f 0s 0p], whoami 4.0* [700c 16q 1f 0s 0p], move 4.0* [119c 52q 1f 0s 0p], type 4.0* [0c 0q 0f 0s 0p], pause 4.0* [0c 0q 2f 0s 0p], netstat 4.0 [1622c 1353q 1f 0s 0p], tree 3.8 [743c 44q 0f 0s 0p], ftp 3.8 [10360c 0q 0f 0s 0p], sort 3.7 [0c 0q 0f 0s 0p], hostname 3.7 [0c 2522q 0f 0s 0p], ren 3.6 [187c 0q 11f 0s 0p], chkdsk 3.6 [1313c 509q 1f 0s 0p], defrag 3.6 [0c 342q 1f 0s 0p], telnet 3.6 [6386c 3502q 0f 0s 0p], nslookup 3.5 [2974c 663q 1f 0s 0p], rd 3.5 [164c 154q 1f 0s 0p], find 3.4 [0c 0q 0f 0s 0p], set 3.4 [0c 0q 0f 0s 0p], timeout 3.4 [480c 10834q 2f 0s 0p], net 3.3 [182c 202q 1f 0s 0p], wsl 3.3 [8974c 6938q 0f 2s 0p], for 3.3 [3591c 0q 0f 0s 0p], taskkill 3.2 [0c 281q 0f 0s 0p], route 3.2 [187c 0q 0f 0s 0p], logoff 3.2 [0c 275q 0f 0s 0p], xcopy 3.2 [411c 1025q 0f 0s 0p], more 3.2 [320c 0q 0f 0s 0p], fdisk 3.1 [607c 869q 0f 0s 0p], tasklist 3.1 [71c 187q 1f 0s 0p], where 3.0 [193c 0q 0f 0s 0p], arp 3.0 [0c 0q 0f 0s 0p], rem 3.0* [1903c 0q 0f 0s 0p], edit 3.0* [1426c 0q 0f 0s 0p], kill 3.0* [733c 0q 0f 0s 0p], debug 3.0* [409c 53409q 0f 0s 0p], findstr 3.0 [182c 821q 0f 0s 0p], ver 3.0* [132c 0q 0f 0s 0p], print 3.0* [79c 0q 0f 0s 0p], convert 3.0* [41c 0q 0f 0s 0p], prompt 3.0* [0c 0q 0f 0s 0p], mode 3.0* [0c 0q 0f 0s 0p], time 3.0* [0c 0q 41f 0s 0p], MSTSC 3.0 [0c 4434q 0f 0s 0p], sfc 2.9 [406c 0q 0f 0s 0p], robocopy 2.9 [1951c 1797q 0f 0s 0p], command.com 2.9 [2236c 0q 0f 0s 0p], systeminfo 2.9 [0c 27q 2f 0s 0p], color 2.9 [0c 0q 4f 0s 0p], call 2.8 [0c 0q 0f 0s 0p], scandisk 2.8 [454c 26q 0f 0s 0p], reg 2.8 [0c 0q 0f 1709s 0p], winget 2.8 [2346c 62q 2f 26652s 0p], sc 2.7 [630c 0q 1f 0s 0p], netsh 2.7 [69c 753q 0f 0s 0p], pushd 2.6 [0c 78q 0f 0s 0p], deltree 2.6 [149c 0q 0f 0s 0p] ...

## Memory leak (27)

subst 1.9 [371c 78q 1f 0s 0p], powercfg 1.9 [0c 107q 0f 0s 0p], bcdedit 1.8 [0c 186q 0f 0s 0p], ntbackup 1.7 [83c 50q 0f 0s 0p], fsutil 1.7 [0c 48q 0f 0s 0p], forfiles 1.7 [49c 96q 0f 0s 0p], certutil 1.7 [0c 158q 0f 0s 0p], WinRM 1.6 [0c 770q 0f 0s 0p], wbadmin 1.6 [80c 46q 0f 0s 0p], qprocess 1.5 [0c 683q 0f 0s 0p], dsquery 1.4 [0c 63q 0f 0s 0p], Eventtriggers 1.4 [0c 790q 0f 0s 0p], tar 1.3 [7405c 0q 0f 0s 0p], winrs 1.3 [484c 219q 0f 0s 0p], uptime 1.2 [1156c 413q 1f 0s 0p], openfiles 1.2 [0c 139q 0f 0s 0p], devcon 1.1 [0c 55q 3f 7961s 0p], sudo 1.1 [0c 7464q 43f 1757s 0p], ImageX 1.0 [0c 46q 1f 0s 0p], logon 1.0* [0c 78193q 0f 0s 0p], jetpack 0.8 [0c 261q 2f 0s 0p], appcmd 0.8 [0c 219q 0f 0s 0p], rexec 0.7 [0c 130q 0f 0s 0p], dtrace 0.3 [883c 307q 3f 0s 0p], ssh-keygen 0.0* [1259c 394q 0f 0s 0p], ipv6 0.0* [0c 6334q 0f 0s 0p], tlist 0.0* [0c 82q 0f 0s 0p]

## Race condition (16)

driverquery 1.9 [1819c 0q 0f 0s 0p], iisreset 1.9 [0c 29q 0f 0s 0p], dcpromo 1.7 [0c 14q 0f 0s 0p], wevtutil 1.6 [0c 20q 0f 0s 0p], PortQry 1.6 [0c 10q 2f 0s 0p], manage-bde 1.6 [3768c 0q 0f 0s 0p], shadow 1.5 [0c 0q 36f 0s 0p], klist 1.5 [0c 15q 0f 0s 0p], tee 1.4 [1880c 0q 0f 0s 0p], certreq 1.4 [0c 15q 0f 0s 0p], scp 1.4 [2262c 0q 1f 0s 0p], bcdboot 1.3 [0c 17q 0f 0s 0p], DisplaySwitch 1.2 [0c 0q 3f 3516s 0p], ktpass 1.0 [0c 14q 0f 0s 0p], dpath 0.7 [0c 10q 0f 0s 0p], csvde 0.6 [0c 15q 0f 0s 0p]

## Heisenbug (265)

chcp 2.0 [0c 0q 0f 0s 0p], choice 2.0 [54c 0q 0f 0s 0p], expand 2.0 [0c 0q 0f 0s 0p], setlocal 1.9 [0c 0q 0f 0s 0p], diskcopy 1.9 [75c 0q 0f 0s 0p], tskill 1.9 [0c 0q 0f 0s 0p], getmac 1.9 [0c 0q 1f 89s 0p], gpresult 1.9 [0c 0q 1f 0s 0p], takeown 1.8 [0c 0q 0f 0s 0p], xcacls 1.8 [0c 0q 0f 0s 0p], restore 1.8 [0c 0q 1f 0s 0p], ADDUSERS 1.8 [0c 0q 0f 0s 0p], pnputil 1.8 [0c 0q 0f 0s 0p], assoc 1.8 [120c 0q 0f 0s 0p], bootrec 1.8 [0c 0q 0f 0s 0p], wusa 1.8 [0c 0q 0f 0s 0p], slmgr 1.7 [0c 0q 0f 0s 0p], dcdiag 1.7 [0c 0q 0f 0s 0p], rasdial 1.7 [0c 0q 0f 0s 0p], endlocal 1.7 [0c 0q 0f 0s 0p], ftype 1.7 [10c 0q 0f 0s 0p], join 1.7 [0c 0q 0f 0s 0p], scanreg 1.7 [0c 0q 0f 0s 0p], comp 1.6 [60c 0q 0f 0s 0p], netdom 1.6 [0c 0q 0f 0s 0p], eventcreate 1.6 [1077c 4q 0f 0s 0p], wsreset 1.6 [0c 0q 0f 0s 0p], cmdkey 1.6 [0c 0q 0f 0s 0p], chkntfs 1.6 [0c 0q 0f 0s 0p], rmtshare 1.6 [0c 0q 0f 0s 0p], pkgmgr 1.6 [0c 0q 1f 0s 0p], vssadmin 1.6 [0c 5q 0f 0s 0p], setspn 1.6 [0c 0q 0f 0s 0p], bitsadmin 1.5 [0c 0q 0f 0s 0p], cipher 1.5 [0c 0q 2f 0s 0p], wuauclt 1.5 [0c 0q 0f 0s 0p], verify 1.5 [0c 0q 1f 0s 0p], tsdiscon 1.5 [0c 0q 0f 0s 0p], waitfor 1.5 [0c 0q 2f 0s 0p], winmgmt 1.5 [0c 0q 0f 0s 0p], fixboot 1.5 [0c 0q 0f 0s 0p], replace 1.4 [40c 0q 3f 0s 0p], compact 1.4 [0c 0q 0f 0s 0p], dsmod 1.4 [0c 0q 0f 0s 0p], nltest 1.4 [0c 0q 0f 0s 0p], dnscmd 1.4 [0c 4q 0f 0s 0p], dsget 1.4 [0c 0q 0f 0s 0p], tracerpt 1.4 [0c 0q 0f 0s 0p], fixmbr 1.4 [0c 9q 0f 0s 0p], prnjobs 1.4 [0c 0q 0f 0s 0p], secedit 1.4 [0c 0q 0f 0s 0p], w32tm 1.4 [86c 0q 0f 0s 0p], autochk 1.4 [0c 0q 0f 0s 0p], cluster 1.4 [0c 0q 0f 0s 0p], dsacls 1.4 [0c 0q 0f 0s 0p], djoin 1.3 [0c 0q 0f 0s 0p], Extrac32 1.3 [0c 0q 0f 0s 0p], dsadd 1.3 [0c 0q 0f 0s 0p], dsmove 1.3 [0c 0q 0f 0s 0p], auditpol 1.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

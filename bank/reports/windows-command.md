# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## windows-command

297 candidates; 176 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| for | 35762 | 3272321 | 943223 | 1.00 | off-by-one | counts | npe | — |
| time | 6197 | 329269 | 283810 | 0.98 | off-by-one | counts | npe | — |
| set | 13835 | 91244 | 238164 | 0.98 | off-by-one | counts | npe | — |
| at ⚠ counts said off-by-one | 8724 | 79058 | 307538 | 0.97 | race | judge (override) | race | — |
| power ⚠ counts said off-by-one | 3298 | 149518 | 89512 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| type | 7858 | 60648 | 83130 | 0.92 | off-by-one | counts | npe | — |
| more | 4633 | 18013 | 224410 | 0.90 | off-by-one | counts | npe | — |
| change ⚠ counts said off-by-one | 4686 | 47829 | 70656 | 0.89 | heisenbug | judge (override) | heisenbug | — |
| share ⚠ counts said npe | 1813 | 61011 | 62749 | 0.88 | race | judge (override) | race | — |
| find | 1370 | 25519 | 150203 | 0.87 | npe | counts | npe | — |
| path | 1724 | 58821 | 40866 | 0.86 | npe | counts | npe | — |
| mode | 5820 | 44128 | 22911 | 0.86 | npe | counts | leak | — |
| tree | 1988 | 64990 | 29543 | 0.86 | npe | counts | npe | — |
| label | 973 | 41982 | 70887 | 0.86 | npe | counts | leak | — |
| call | 6899 | 9736 | 81724 | 0.85 | npe | counts | npe | — |
| where | 3110 | 6281 | 188498 | 0.85 | npe | counts | leak | — |
| extract ⚠ counts said npe | 216 | 73229 | 73841 | 0.85 | heisenbug | judge (override) | heisenbug | — |
| query ⚠ counts said npe | 731 | 50112 | 44255 | 0.84 | race | judge (override) | race | — |
| if | 18489 | 3838 | 59703 | 0.83 | npe | counts | npe | — |
| format | 3667 | 21898 | 19056 | 0.82 | npe | counts | npe | — |
| route | 584 | 66049 | 19770 | 0.82 | npe | counts | leak | — |
| net | 1916 | 36259 | 15625 | 0.82 | npe | counts | npe | — |
| assign ⚠ counts said npe | 1094 | 20106 | 26654 | 0.80 | race | judge (override) | race | — |
| help | 1126 | 10291 | 50972 | 0.80 | npe | counts | npe | — |
| verify | 811 | 14639 | 43560 | 0.80 | npe | counts | leak | — |
| verifier ⚠ counts said npe | 811 | 14639 | 43560 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| move | 802 | 20992 | 24399 | 0.80 | npe | counts | npe | — |
| start | 3646 | 5754 | 24746 | 0.78 | npe | counts | npe | — |
| shift | 277 | 18960 | 36828 | 0.78 | npe | counts | leak | — |
| color | 454 | 35607 | 13246 | 0.78 | npe | counts | npe | — |
| convert | 623 | 22584 | 16584 | 0.78 | npe | counts | leak | — |
| prompt | 86 | 17329 | 43139 | 0.76 | npe | counts | npe | — |
| choice | 192 | 12006 | 31603 | 0.76 | npe | counts | leak | — |
| graphics ⚠ counts said npe | 342 | 20084 | 10342 | 0.75 | race | judge (override) | race | — |
| replace | 750 | 5324 | 23420 | 0.75 | npe | counts | leak | — |
| compact | 110 | 16596 | 21885 | 0.74 | npe | counts | leak | — |
| edit | 187 | 15743 | 14444 | 0.74 | npe | counts | leak | — |
| restore ⚠ counts said npe | 428 | 12330 | 9692 | 0.74 | race | judge (override) | race | — |
| command.com | 3960 | 4342 | 6218 | 0.73 | npe | counts | leak | — |
| date | 4805 | 2622 | 8458 | 0.73 | npe | counts | npe | — |
| break | 465 | 7478 | 10787 | 0.72 | npe | counts | leak | — |
| recover | 181 | 3490 | 28634 | 0.71 | npe | counts | leak | — |
| expand | 205 | 5438 | 16472 | 0.71 | npe | counts | leak | — |
| copy | 1418 | 4049 | 5146 | 0.70 | npe | counts | off-by-one | — |
| debug | 2696 | 4855 | 2774 | 0.70 | npe | counts | leak | — |
| sort | 451 | 8025 | 4740 | 0.70 | npe | counts | npe | — |
| print | 768 | 9067 | 2526 | 0.69 | npe | counts | leak | — |
| echo | 2034 | 5189 | 2021 | 0.69 | npe | counts | off-by-one | — |
| sleep ⚠ counts said npe | 809 | 7544 | 1583 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| clip | 78 | 4905 | 10903 | 0.67 | npe | counts | leak | — |
| shadow ⚠ counts said npe | 288 | 6009 | 2710 | 0.66 | heisenbug | judge (override) | heisenbug | — |
| join ⚠ counts said npe | 117 | 5401 | 3657 | 0.65 | race | judge (override) | race | — |
| mirror ⚠ counts said npe | 139 | 4303 | 3991 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| exit | 1056 | 1673 | 1856 | 0.64 | npe | counts | npe | — |
| finger ⚠ counts said npe | 125 | 5998 | 1952 | 0.63 | race | judge (override) | race | — |
| md | 249 | 2402 | 2356 | 0.62 | npe | counts | npe | — |
| mem | 650 | 4404 | 612 | 0.62 | npe | counts | leak | — |
| cipher | 198 | 5545 | 940 | 0.62 | npe | counts | leak | — |
| cd | 528 | 1852 | 1524 | 0.62 | npe | counts | off-by-one | — |
| title | 344 | 1321 | 1950 | 0.61 | npe | counts | npe | — |
| sc | 89 | 2459 | 2134 | 0.60 | npe | counts | leak | — |
| del | 1479 | 1636 | 262 | 0.58 | npe | counts | off-by-one | — |
| cls | 132 | 751 | 2329 | 0.57 | npe | counts | off-by-one | — |
| backup ⚠ counts said npe | 168 | 1553 | 774 | 0.57 | race | judge (override) | race | — |
| comp | 100 | 1191 | 677 | 0.54 | leak | counts | leak | — |
| kill ⚠ counts said leak | 232 | 655 | 586 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| fc | 189 | 547 | 806 | 0.53 | leak | counts | leak | — |
| pause | 231 | 535 | 692 | 0.53 | leak | counts | npe | — |
| rd | 342 | 431 | 593 | 0.53 | leak | counts | npe | — |
| timeout | 828 | 312 | 366 | 0.52 | leak | counts | leak | — |
| tee ⚠ counts said leak | 142 | 531 | 591 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| append | 226 | 192 | 1233 | 0.52 | leak | counts | race | — |
| sys | 8969 | 90 | 190 | 0.51 | leak | counts | leak | — |
| reg | 1988 | 162 | 266 | 0.51 | leak | counts | leak | — |
| ren | 229 | 352 | 439 | 0.50 | leak | counts | npe | — |
| ver | 183 | 1428 | 89 | 0.50 | leak | counts | npe | — |
| vol | 36 | 734 | 329 | 0.48 | leak | counts | leak | — |
| shutdown | 293 | 203 | 234 | 0.47 | leak | counts | npe | — |
| ping | 108 | 369 | 211 | 0.47 | leak | counts | npe | — |
| msg | 487 | 141 | 96 | 0.44 | leak | counts | race | — |
| arp | 125 | 241 | 96 | 0.43 | leak | counts | leak | — |
| dir ⚠ counts said leak | 316 | 71 | 160 | 0.43 | off-by-one | judge (override) | off-by-one | — |
| cmd | 687 | 64 | 96 | 0.42 | leak | counts | npe | — |
| rem | 16 | 262 | 183 | 0.41 | leak | counts | npe | — |
| sfc | 5 | 406 | 206 | 0.41 | leak | counts | leak | — |
| ftp | 68 | 145 | 105 | 0.40 | leak | counts | leak | — |
| goto | 181 | 90 | 35 | 0.37 | leak | counts | npe | — |
| msd | 0 | 127 | 291 | 0.34 | leak | counts | race | — |
| uptime | 15 | 39 | 73 | 0.32 | race | counts | heisenbug | — |
| telnet | 11 | 128 | 14 | 0.30 | race | counts | leak | — |
| hostname | 32 | 31 | 29 | 0.30 | race | counts | leak | — |
| lpr | 1 | 50 | 95 | 0.29 | race | counts | heisenbug | — |
| defrag | 19 | 24 | 11 | 0.25 | race | counts | leak | — |
| assoc | 71 | 8 | 12 | 0.25 | race | counts | leak | — |
| rsh | 5 | 12 | 10 | 0.20 | heisenbug | counts | race | — |
| lpq | 0 | 22 | 17 | 0.20 | heisenbug | counts | heisenbug | — |
| unformat ⚠ counts said heisenbug | 5 | 12 | 8 | 0.19 | leak | judge (override) | leak | — |
| tftp | 7 | 18 | 3 | 0.19 | heisenbug | counts | race | — |
| undelete | 5 | 4 | 9 | 0.16 | leak | judge | leak | — |
| relog | 20 | 3 | 3 | 0.15 | heisenbug | counts | heisenbug | — |
| cacls | 0 | 9 | 10 | 0.15 | heisenbug | counts | race | — |
| jetpack | 0 | 10 | 7 | 0.15 | heisenbug | counts | heisenbug | — |
| msav | 0 | 7 | 7 | 0.14 | race | judge | race | — |
| subst | 2 | 4 | 3 | 0.12 | leak | judge | leak | — |
| dtrace | 0 | 7 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| attrib ⚠ counts said heisenbug | 13 | 1 | 2 | 0.11 | npe | judge (override) | npe | — |
| setx | 0 | 2 | 9 | 0.11 | race | judge | race | — |
| fondue | 0 | 8 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| whoami | 2 | 3 | 2 | 0.10 | leak | judge | leak | — |
| netstat | 7 | 4 | 0 | 0.10 | leak | judge | leak | — |
| popd | 2 | 2 | 2 | 0.09 | leak | judge | leak | — |
| edlin | 0 | 5 | 1 | 0.08 | womm | pin | heisenbug | — |
| runas | 0 | 4 | 1 | 0.08 | leak | judge | leak | — |
| autoconv | 1 | 2 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| dism | 0 | 3 | 1 | 0.07 | race | judge | race | — |
| winnt | 2 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| tasklist | 7 | 0 | 1 | 0.07 | npe | judge | npe | — |
| ipconfig | 5 | 1 | 0 | 0.06 | npe | judge | npe | — |
| fastopen | 12 | 0 | 0 | 0.05 | heisenbug | counts | heisenbug | — |
| chkdsk | 7 | 0 | 0 | 0.04 | leak | judge | leak | — |
| fdisk | 7 | 0 | 0 | 0.04 | leak | judge | leak | — |
| netcfg | 0 | 0 | 2 | 0.03 | heisenbug | judge | heisenbug | — |
| ftype | 4 | 0 | 0 | 0.03 | leak | judge | leak | — |
| showmount | 4 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| xcopy | 0 | 1 | 0 | 0.02 | npe | judge | npe | — |
| robocopy | 0 | 1 | 0 | 0.02 | leak | judge | leak | — |
| logoff | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| logman | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| graftabl | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| keyb | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| drvspace | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| pathping | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| netdom | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| rexec | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| winrs | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| pushd | 2 | 0 | 0 | 0.02 | leak | judge | leak | — |
| chcp | 2 | 0 | 0 | 0.02 | leak | judge | leak | — |
| waitfor | 2 | 0 | 0 | 0.02 | race | judge | race | — |
| wmic | 0 | 0 | 1 | 0.02 | leak | judge | leak | — |
| rundll32 | 0 | 0 | 1 | 0.02 | race | judge | race | — |
| nfsstat | 1 | 0 | 0 | 0.01 | heisenbug | judge | heisenbug | — |
| tracert ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| taskkill ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| findstr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| systeminfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nslookup ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gpupdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diskpart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| doskey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| netsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| schtasks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mklink ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| setlocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| endlocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diskcopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diskcomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| scandisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| icacls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcdedit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gpresult ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| certutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| driverquery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getmac ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nbtstat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msiexec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| regsvr32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| forfiles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wevtutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eventcreate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vssadmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wbadmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bitsadmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cmdkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| klist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| quser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| qwinsta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| openfiles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| manage-bde ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pnputil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| secedit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| auditpol ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mountvol ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chkntfs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcdboot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| makecab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| typeperf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tzutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msbackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| loadhigh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| memmaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| smartdrv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| emm386 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vsafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fsutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| takeown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| atmadm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| autochk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| autofmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bdehdcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bootcfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| certreq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cmstp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dcdiag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dcgpofix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dcpromo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dfsdiag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dfsrmig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dfsutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diskperf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diskraid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diskshadow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dispdiag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dnscmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| evntcmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| flattemp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| freedisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fveupdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gpfixup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ipxroute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ksetup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ktmutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ktpass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lodctr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unlodctr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| macfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mapadmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mofcomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mqbkup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nfsadmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nfsshare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntbackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ntfrsutl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pagefileconfig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pbadmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pentnt | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| pktmon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pnpunattend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prncnfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prndrvr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnjobs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnmngr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnqctl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pubprn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pushprinterconnections ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pwlauncher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qappsrv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qprocess ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rdpsign ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| refsutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| regini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| risetup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rpcinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rpcping ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rwinsta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scwcmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serverceipoptin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| servermanagercmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serverweroptin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| setspn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sxstrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sysocmgr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tapicfg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tcmsetup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tlntadmn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tpmtool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tpmvscmgr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracerpt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tscon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tsdiscon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tsecimp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tskill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tsprof ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wdsutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wecutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winnt32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winsat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ctty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| exe2bin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fasthelp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fakemous ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| interlnk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| loadfix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mscdex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msherc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nlsfunc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| printfix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| setver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| truename ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| deltree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| adprep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cleanmgr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| irftp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntcmdprompt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| repair-bde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dosshell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): dir (counts said leak, now off-by-one), attrib (counts said heisenbug, now npe), unformat (counts said heisenbug, now leak), query (counts said npe, now race), assign (counts said npe, now race), join (counts said npe, now race), share (counts said npe, now race), graphics (counts said npe, now race), backup (counts said npe, now race), restore (counts said npe, now race), finger (counts said npe, now race), change (counts said off-by-one, now heisenbug), extract (counts said npe, now heisenbug), verifier (counts said npe, now heisenbug), mirror (counts said npe, now heisenbug), at (counts said off-by-one, now race), shadow (counts said npe, now heisenbug), kill (counts said leak, now heisenbug), sleep (counts said npe, now heisenbug), tee (counts said leak, now heisenbug), power (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 23:24 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/windows-command.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (pentnt; edlin): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/windows-command.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 295, pass B kept 291 of 1230 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted; skipped: echo (its names match 2 different answers) |
| head recall | PASS | head 30/30 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 96/97 (99%); 0 Inbox-only, 1 added to the Inbox; misses: bootrec (design/recall/windows-command-probe.md) |
| link coverage | WARN | 88/290 answers have an article (88 found now) (30%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 290 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | windows-accessory: 71/290 (24%) already score there, e.g. more, edlin, ipconfig, tasklist, xcopy |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 47 | 47 |
| Memory leak | 50 | 50 |
| Race condition | 70 | 70 |
| Heisenbug | 115 | 115 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 8.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 24 proposed sources exist (design/source-audit/windows-command.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: pentnt**: cautionary: pentnt was shipped with Windows NT to detect the Pentium FDIV division bug and enable floating-point emulation in place of the flawed hardware FPU.
- **Works on my machine: edlin** (joke): Players type it to poke fun at DOS's notoriously painful line editor, which Tim Paterson wrote in about two weeks and which stayed in Windows into the 2000s.

Contenders:

- Bit Flip: drvspace: other: DriveSpace replaced DoubleSpace after a 1994 jury found Microsoft infringed Stac Electronics' compression patents and awarded Stac about $120 million, forcing MS-DOS 6.21 to ship without compression.
- Bit Flip: truename: oddity: TRUENAME was an undocumented internal DOS command that resolves a path through SUBST, JOIN and network redirections to its real canonical name.
- Works on my machine: debug: Old hands type it for the DOS debugger that could assemble and patch machine code by hand, though it is common enough that a sincere answer is plausible.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## windows-command
_Name a Windows command_

Works on my machine:
- [ ] deltree
- [ ] edlin
- [ ] wmic
- [ ] debug
- [ ] other: 

Bit Flip:
- [ ] pentnt
- [ ] fakemous
- [ ] jetpack
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 2 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 17 |
| merge | done | 33 |
| aliases | done | 51 |
| recall | done | 70 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): command.com, sleep, tee, uptime, power, dosshell, bootrec.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/windows-command.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:37 UTC (Sonnet; its 57 unsure to Opus, which answered 57; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (144): dpath, CheckNetIsolation, appcmd, bootsect, copype, csvde, curl, cvt, delprof, devcon, diruse, djoin, drvload, dsacls, dsadd, dsamain, dsget, dsmod, dsmove, dsquery, dsregcmd, dsrm, esentutl, fixboot, fixmbr, fltmc, forcedos, hcsdiag, iisreset, ImageX, instsrv, ipsec6, ipv6, ldifde, lfnfor, linkd, listsvc, lock, logon, map, MdmDiagnosticsTool, nltest, oclist, ocsetup, oscdimg, pkgmgr, powercfg, pulist, rcp, reagentc, redircmp, redirusr, repadmin, rmtshare, scanreg, sconfig, scp, sdbinst, sftp, showacls, slmgr, ssh, ssh-add, ssh-keygen, subinacl, sudo, tar, timethis, tlist, w32tm, winget, WinRM, wpeinit, wpeutil, wsl, xcacls, ADDUSERS, changepk, CSCcmd, certoc, cluster, dfscmd, dirquota, DisplaySwitch, dsdbutil, dsmgmt, Eventquery.vbs, Eventtriggers, Extrac32, Filescrn, Hashgen, IfMember, INUSE, Ie4uinit, iediagcmd, infdefaultinstall, MBR2GPT, Mavinject, MpCmdRun, MSDT, MSTSC, NMBIND, NTDSUtil, NTRIGHTS, NVSPBIND, NETDIAG, NLB, Odbcconf, PortQry, PrintBrm, Pagefileconfig.vbs, Prncnfg.vbs, Prndrvr.vbs, Prnjobs.vbs, Prnmngr.vbs, Prnport.vbs, Prnqctl.vbs, Pubprn.vbs, query process, query session, query termserver, query user, rasdial, Rasautou, Rdrleakdiag, Register-CimProvider, Rsm, ScriptRunner, Setres, Stordiag, Storrept, SyncAppvPublishingServer, ttdinject, tttracer, Uddiconfig, unregmp2, verclsid, winmgmt, wpr, wuauclt, wusa, wlbs, wsreset, setupugc.
- Folded into an existing answer as an alias (9): Certreq2 -> certreq, Convert2 -> convert, net computer -> net, net group -> net, net localgroup -> net, net print -> net, net session -> net, net share -> net, net view -> net.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/windows-command.md: 66.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

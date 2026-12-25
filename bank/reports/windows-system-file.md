# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Windows, DOS, MS-DOS.

## windows-system-file

926 candidates; 890 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| activeds.dll ⚠ counts said off-by-one | 126 | 404 | 5706 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| hosts | 139 | 26 | 706 | 1.00 | off-by-one | counts | npe | — |
| explorer.exe | 8 | 361 | 6929 | 0.99 | off-by-one | counts | off-by-one | — |
| narrator.exe | 0 | 7 | 60 | 0.50 | leak | counts | race | — |
| BASICA.COM | 9 | 11 | 0 | 0.50 | leak | counts | race | — |
| telephon.cpl ⚠ counts said leak | 0 | 9 | 27 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| powershell.exe | 1 | 7 | 10 | 0.46 | leak | counts | npe | — |
| perfmon.exe | 9 | 0 | 0 | 0.20 | leak | judge | leak | — |
| UNDELETE.EXE | 1 | 1 | 1 | 0.19 | race | judge | race | — |
| telnet.exe | 0 | 1 | 2 | 0.15 | leak | judge | leak | — |
| notepad.exe | 0 | 1 | 2 | 0.15 | off-by-one | judge | off-by-one | — |
| chkdsk.exe | 4 | 0 | 0 | 0.14 | npe | judge | npe | — |
| System32 | 4 | 0 | 0 | 0.14 | off-by-one | judge | off-by-one | — |
| pagefile.sys | 0 | 2 | 0 | 0.13 | npe | judge | npe | — |
| setup.exe | 0 | 1 | 1 | 0.13 | leak | judge | leak | — |
| sysmon.exe | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| FASTOPEN.EXE | 2 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| powershell_ise.exe | 0 | 0 | 3 | 0.08 | leak | judge | leak | — |
| thumbcache.db | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| defrag.exe | 0 | 0 | 2 | 0.07 | npe | judge | npe | — |
| change.exe | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| wsock32.dll | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| net.exe | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| ssh-agent.exe | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| attrib.exe | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| query.exe | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| setres.exe | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| bcrypt.dll | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| schannel.dll | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| lsass.exe | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| svchost.exe | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| freecell.exe | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| UNFORMAT.COM | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| webdings.ttf | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| quickassist.exe | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| ntdll.dll | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| adprep.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| append.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| arp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| at.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| atmadm.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| auditpol.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| autochk.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| autoconv.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| autofmt.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bcdboot.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcdedit.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bdehdcfg.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bitsadmin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bootcfg.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cacls.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| certreq.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| certutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chcp.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chglogon.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| chgport.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| chgusr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| chkntfs.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| choice.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cipher.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cleanmgr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clip.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cmd.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| cmdkey.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cmstp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| comp.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| compact.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| convert.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cscript.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dcdiag.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dcgpofix.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dcpromo.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dfsdiag.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dfsrmig.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dfsutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diantz.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diskcomp.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| diskcopy.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diskpart.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diskperf.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diskraid.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diskshadow.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dispdiag.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dnscmd.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| doskey.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| driverquery.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dtrace.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| edit.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eventcreate.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| evntcmd.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| expand.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| extract.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| find.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| findstr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| finger.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flattemp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fondue.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| forfiles.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| format.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| freedisk.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fsutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ftp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fveupdate.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getmac.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gettype.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gpfixup.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gpresult.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gpupdate.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| graftabl.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| help.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| helpctr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hostname.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| icacls.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ipconfig.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ipxroute.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| irftp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jetpack.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| klist.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ksetup.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ktmutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ktpass.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| label.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lodctr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| logman.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| logoff.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lpq.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lpr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| macfile.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| makecab.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| manage-bde.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mapadmin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mmc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mode.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| more.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mount.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mountvol.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mqbkup.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mqsvc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mqtgsvc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msdt.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msg.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msiexec.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| msinfo32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mstsc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nbtstat.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| netcfg.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netdom.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| netsh.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| netstat.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| nfsadmin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nfsshare.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nfsstat.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nlbmgr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nslookup.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ntbackup.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ntfrsutl.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| openfiles.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pagefileconfig.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pathping.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pbadmin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pentnt.exe | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ping.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pktmon.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pnpunattend.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pnputil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| print.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| prncnfg.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prndrvr.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnjobs.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnmngr.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnport.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| prnqctl.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pubprn.vbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pushprinterconnections.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pwlauncher.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qappsrv.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qprocess.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quser.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| qwinsta.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rdpsign.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| recover.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| refsutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reg.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| regini.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| regsvr32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| relog.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| repair-bde.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| replace.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| reset.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rexec.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| risetup.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| robocopy.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| route.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rpcinfo.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rpcping.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rsh.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rundll32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| rwinsta.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| schtasks.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| scwcmd.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| secedit.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serverceipoptin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| servermanagercmd.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serverweroptin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| setspn.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setx.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sfc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| shadow.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| showmount.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shutdown.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sort.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| subst.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sxstrace.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sysocmgr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| systeminfo.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| takeown.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tapicfg.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| taskkill.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tasklist.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tcmsetup.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tftp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| timeout.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tlntadmn.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tpmtool.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tpmvscmgr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracerpt.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracert.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| tree.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tscon.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tsdiscon.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tsecimp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tskill.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tsprof.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| typeperf.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tzutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unlodctr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| verifier.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vssadmin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| waitfor.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wbadmin.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wdsutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wecutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wevtutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| where.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| whoami.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| winnt.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| winnt32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| winrs.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winsat.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wmic.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wscript.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| xcopy.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| addinutil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| applaunch.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aspnet_compiler.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| atbroker.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bash.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| certoc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cmdl32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| colorcpl.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ComputerDefaults.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| conhost.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| control.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| csc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CustomShellHost.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DataSvcUtil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| desktopimgdownldr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeviceCredentialDeployment.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dfsvc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| esentutl.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eudcedit.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eventvwr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| extrac32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fltMC.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gpscript.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hh.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IMEWDBLD.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ie4uinit.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ieexec.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ilasm.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InfDefaultInstall.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InstallUtil.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iscsicpl.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jsc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ldifde.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mavinject.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft.Workflow.Compiler.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mofcomp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSBuild.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| msconfig.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mshta.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ngen.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ngentask.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| odbcconf.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pcalua.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pcwrun.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PresentationHost.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrintBrm.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| provlaunch.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| psr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rasautou.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rdrleakdiag.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| regasm.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| regedit.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| register-cimprovider.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| regsvcs.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| runexehelper.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| runonce.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| runscripthelper.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| scp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| scriptrunner.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SettingSyncHost.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sftp.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sigverif.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ssh.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| stordiag.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SyncAppvPublishingServer.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tar.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ttdinject.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tttracer.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unregmp2.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vbc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| verclsid.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wbemtest.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wlrmdr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WorkFolders.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wsreset.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wuauclt.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xwizard.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| odbcad32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setupugc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ssh-keygen.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| write.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| advpack.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| desk.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dfshim.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ieadvpack.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ieframe.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mshtml.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pcwutl.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scrobj.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| setupapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| shdocvw.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| shell32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| shimgvw.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| syssetup.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| url.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zipfldr.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| comsvcs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| acledit.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aclui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| activeds.tlb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| actxprxy.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| advapi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| atl.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| authz.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| avicap32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| avifil32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| avrt.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| batt.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bcp47langs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bcryptprimitives.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bluetoothapis.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| browseui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bthci.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cabinet.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cards.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cfgmgr32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| clusapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| combase.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| comcat.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| comctl32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| comdlg32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| coml2.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| compstui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| credui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crtdll.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crypt32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cryptdlg.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cryptdll.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cryptnet.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cryptui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dbgeng.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dbghelp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dciman32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dcomp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| devmgr.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dnsapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dwmapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| esent.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| faultrep.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| feclient.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fltlib.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fmifs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fontsub.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| framedyn.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fusion.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gdiplus.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getuname.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hhctrl.ocx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hid.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hlink.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hnetcfg.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| httpapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iccvid.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| icmp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ieproxy.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iernonce.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ifmon.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imaadp32.acm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagehlp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| inetcomm.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| inetmib1.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| initpki.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| inseng.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iologmsg.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iphlpapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iprtprio.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| itircl.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| itss.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jscript.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jsproxy.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kernel32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| kernelbase.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| l3codeca.acm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| loadperf.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lpk.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lsasrv.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lz32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mapi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mciavi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mcicda.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mciqtz32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mciseq.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mciwave.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mgmtapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mlang.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mmdevapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mmdrv.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| modemui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mpr.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mprapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msacm32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msacm32.drv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msadp32.acm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msafd.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mscat32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mscms.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mscoree.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msftedit.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msg711.acm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msgina.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msgsm32.acm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mshtml.tlb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msimg32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msimtf.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msisip.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msisys.ocx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msnet32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mspatcha.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msports.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msrle32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mssign32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mssip32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mstask.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msv1_0.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msvcrt.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| msvcrt20.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msvcrt40.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msvfw32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msvidc32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mswsock.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msxml.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msxml2.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msxml3.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msxml3r.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msxml6.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mycomput.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ncrypt.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nddeapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netapi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| netcfgx.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netevent.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netid.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netmsg.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netutils.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| newdev.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| npptools.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntdsapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntlanman.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntmarta.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| objsel.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| odbc32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| odbccp32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ole32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| oleacc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| oleaut32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| olecli32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| oledlg.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| olepro32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| olesvr32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| olethk32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pdh.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pidgen.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| powrprof.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| profmap.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| propsys.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| psapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pstorec.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qmgr.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qmgrprxy.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| query.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rasadhlp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rasapi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rasdlg.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rasman.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| regapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| resutils.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| riched20.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| riched32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rpcrt4.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rsabase.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rsaenh.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rtworkq.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| samlib.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| samsrv.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sccbase.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scrrun.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| secur32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| security.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sensapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serialui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sfc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sfc_os.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sfcfiles.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shcore.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shdoclc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shfolder.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shlwapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| slbcsp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sndblst.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| snmpapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| softpub.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| srclient.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sspicli.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stdole2.tlb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stdole32.tlb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sti.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| storprop.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| streamci.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sxs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| t2embed.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tapi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tapiui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tbs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| themeui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| traffic.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| twain_32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ucrtbase.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ufat.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uiautomationcore.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| untfs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| updspapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| urlmon.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| userenv.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| usp10.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uxtheme.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vbscript.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| verifier.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| version.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vssapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wbemdisp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wbemprox.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wdmaud.drv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wevtapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| windowscodecs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| windowscodecsext.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winfax.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wing32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winhttp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wininet.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| winmm.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| winscard.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winsta.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wintrust.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winusb.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wlanapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wldap32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wlnotify.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wmi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wmiutils.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wmvcore.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ws2_32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ws2help.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wshirda.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wshom.ocx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wshtcpip.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wtsapi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wuapi.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xinput9_1_0.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmllite.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xolehlp.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| access.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| appwiz.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bthprops.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hdwwiz.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hotplug.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| inetcpl.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| input.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| intl.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| joy.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| liccpa.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| main.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mmsys.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ncpa.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| odbccp32.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| powercfg.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sysdm.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| timedate.cpl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bootok.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| conime.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dllhost.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LogonUI.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| services.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| smss.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| userinit.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| winlogon.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| audiosrv.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| browser.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dhcpcsvc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dnsrslvr.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eventlog.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netlogon.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rpcss.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| schedsvc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| seclogon.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shsvcs.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| srvsvc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tcpsvcs.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tftpd.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| umpnpmgr.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| w32time.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wkssvc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wlansvc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wmisvc.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wuauserv.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASSIGN.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BACKUP.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RESTORE.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COMMAND.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DEBUG.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EDLIN.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EXE2BIN.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FDISK.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FILESYS.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GRAPHICS.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IFSFUNC.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JOIN.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KEYB.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MEM.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NLSFUNC.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHARE.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SYS.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ANSI.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| COUNTRY.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DISPLAY.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRIVER.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KEYBOARD.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PRINTER.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RAMDRIVE.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SMARTDRV.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VDISK.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XMA2EMS.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XMAEM.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HIMEM.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LOGO.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NTDETECT.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ntoskrnl.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SULFNBK.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM.INI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Temporary Internet Files ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WIN.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WIN.INI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CARDFILE.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DELTREE.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DRVSPACE.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jdbgmgr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lmhosts ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSCDEX.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SCANDISK.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MOVE.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| My Documents ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| NTLDR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pax.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REVERSI.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| runas.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sysedit.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unidrv.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winhlp32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EMM386.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MSD.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AUTOEXEC.BAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CONFIG.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DONKEY.BAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBMBIO.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBMDOS.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IO.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MSDOS.SYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| autorun.inf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| osk.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iexpress.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hal.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ia64ldr.efi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winload.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QBASIC.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| syskey.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DBLSPACE.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FASTHELP.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INTERSVR.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INTERLNK.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOADFIX.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MEMMAKER.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MIRROR.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSAV.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MSBACKUP.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MSHERC.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| POWER.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETVER.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SIZER.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VSAFE.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| arial.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| times.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| comic.ttf | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| cour.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| calibri.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tahoma.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| verdana.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| segoeui.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| consola.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wingding.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| symbol.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| impact.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| georgia.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| trebuc.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cambria.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Candara.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| constan.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| corbel.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CascadiaCode.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bahnschrift.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lucon.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| l_10646.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| micross.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| marlett.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ebrima.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gabriola.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gadugi.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| estre.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sylfaen.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| malgun.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msgothic.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msmincho.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| meiryo.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| simsun.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| simhei.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msyh.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| segmdl2.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SegoeIcons.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| seguiemj.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| seguisym.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| printui.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| console.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| user32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hiberfil.sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| usrmgr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3D Maze.scr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cdplayer.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CALENDAR.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| charmap.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clipbrd.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dvdplay.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| devmgmt.msc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dxdiag.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| drwtsn32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| magnify.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mkcompat.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dfrgui.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mspaint.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sol.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| progman.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| quikview.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| resmon.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SnippingTool.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sndrec32.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StikyNot.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rstrui.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| taskmgr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| calc.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WFS.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WINFILE.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mblctr.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bootmgr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| msra.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| csrss.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dwm.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| spoolsv.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mshearts.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| winmine.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| spider.exe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SELECT.EXE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| swapfile.sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thumbs.db ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| desktop.ini ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| boot.ini ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gdi32.dll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| win32k.sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NTUSER.DAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WinSxS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SysWOW64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Briefcase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Start Menu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SELECT.COM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pala.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| framd.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| euphemia.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gautami.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inkfree.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| javatext.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kalinga.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kartika.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kokila.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| latha.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mangal.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| raavi.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shruti.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tunga.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| utsaah.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vani.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vijaya.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vrinda.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aparaj.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shonar.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nirmala.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iskpota.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| daunpenh.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| moolbor.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KhmerUI.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaoUI.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dokchamp.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| leelawad.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LeelawUI.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| angsana.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| browalia.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cordia.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| upcdl.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| upcel.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| upcfl.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| upcil.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| upcjl.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| upckl.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| upcll.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ahronbd.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| david.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| frank.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gisha.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lvnm.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mriam.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mriamc.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nrkis.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rod.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aldhabi.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| andlso.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| arabtype.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| majalla.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simpo.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trado.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UrdType.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nyala.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| plantc.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mvboli.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mmrtext.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| himalaya.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntailu.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| phagspa.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| taile.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msuighur.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msyi.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| monbaiti.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| batang.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gulim.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YuGothR.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yumin.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simsunb.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimsunExtG.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simkai.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simfang.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deng.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kaiu.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| msjh.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mingliu.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mingliub.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| holomdl2.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| segoepr.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| segoesc.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| seguihis.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SegUIVar.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SitkaVF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIZ-UDGothicR.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIZ-UDMinchoM.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UDDigiKyokashoN-R.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UDDigiKyokashoN-B.ttc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSansHK-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSerifHK-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSansJP-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSerifJP-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSansKR-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSerifKR-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSansSC-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSerifSC-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSansTC-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NotoSerifTC-VF.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SansSerifCollection.ttf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): activeds.dll (counts said off-by-one, now heisenbug), telephon.cpl (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## windows-system-file
_Name a file that ships with Windows or MS-DOS (a core system file such as a DLL, EXE, driver, boot or config file)_

Works on my machine:
- [ ] lsass.exe
- [ ] conhost.exe
- [ ] msvcrt.dll
- [ ] ntoskrnl.exe
- [ ] hal.dll
- [ ] hiberfil.sys
- [ ] Thumbs.db
- [ ] NTLDR
- [ ] HIMEM.SYS
- [ ] wingding.ttf
- [ ] comic.ttf
- [ ] marlett.ttf
- [ ] segoeui.ttf
- [ ] other: 

Bit Flip:
- [ ] pentnt.exe
- [ ] cards.dll
- [ ] jetpack.exe
- [ ] DONKEY.BAS
- [ ] jdbgmgr.exe
- [ ] SULFNBK.EXE
- [ ] marlett.ttf
- [ ] l_10646.ttf
- [ ] holomdl2.ttf
- [ ] estre.ttf
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 193 |
| harvest | done | 9 |
| filter | done | 252 |
| compare | done | 0 |
| escalate | done | 95 |
| merge | done | 33 |
| aliases | done | 155 |
| recall | failed | 79 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 06:46 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/windows-system-file.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (pentnt.exe; comic.ttf): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 1015, pass B kept 841 of 2886 harvested lines |
| obvious coverage | PASS | 44/44 obvious answers accepted |
| head recall | PASS | head 50/58 well-known probe answers playable (86%, bar 80% for claude-sonnet-5-5); all depths 154/256 (60%); 100 Inbox-only, 2 added to the Inbox; misses: sihost.exe, taskhostw.exe, fontdrvhost.exe, runtimebroker.exe, wmiprvse.exe, audiodg.exe, lsaiso.exe, smartscreen.exe, ntfs.sys, d3d9.dll, ntkrnlmp.exe, tcpip.sys ... (design/recall/windows-system-file-probe.md) |
| link coverage | WARN | 136/956 answers have an article (136 found now) (14%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 956 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | windows-command: 206/956 (22%) already score there, e.g. cmd.exe, attrib.exe, chkdsk.exe, defrag.exe, ipconfig.exe |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 8 | 8 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 32 | 32 |
| Memory leak | 140 | 140 |
| Race condition | 227 | 227 |
| Heisenbug | 547 | 547 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 114.

Source gaps (report only, adopting a source is the owner's call): 102 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/windows-system-file.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: pentnt.exe**: cautionary: Windows NT shipped pentnt.exe to detect the Pentium FDIV bug and could turn on floating-point emulation to work around it.
- **Works on my machine: comic.ttf** (joke): A show-off would offer Comic Sans as a 'core system file' to get a laugh, trading on the typeface's long-running reputation as the internet's most mocked font.

Contenders:

- Bit Flip: SULFNBK.EXE: other: In 2001 a hoax chain email told users that SULFNBK.EXE was a virus and to delete it, and many people deleted the genuine Windows file.
- Bit Flip: jdbgmgr.exe: other: In 2002 a hoax email claimed that jdbgmgr.exe, with its teddy-bear icon, was a virus and urged users to delete it.
- Works on my machine: marlett.ttf: A Windows insider would type it to show they know the minimise, maximise and close button glyphs come from a hidden font, a well-worn bit of Windows trivia.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## windows-system-file
_Name a file that ships with Windows or MS-DOS (a core system file such as a DLL, EXE, driver, boot or config file)_

Works on my machine:
- [ ] lsass.exe
- [ ] conhost.exe
- [ ] msvcrt.dll
- [ ] ntoskrnl.exe
- [ ] hal.dll
- [ ] hiberfil.sys
- [ ] Thumbs.db
- [ ] NTLDR
- [ ] HIMEM.SYS
- [ ] wingding.ttf
- [ ] comic.ttf
- [ ] marlett.ttf
- [ ] segoeui.ttf
- [ ] other: 

Bit Flip:
- [ ] pentnt.exe
- [ ] cards.dll
- [ ] jetpack.exe
- [ ] DONKEY.BAS
- [ ] jdbgmgr.exe
- [ ] SULFNBK.EXE
- [ ] marlett.ttf
- [ ] l_10646.ttf
- [ ] holomdl2.ttf
- [ ] estre.ttf
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 193 |
| harvest | done | 9 |
| filter | done | 252 |
| compare | done | 0 |
| escalate | done | 95 |
| merge | done | 33 |
| aliases | done | 155 |
| recall | done | 13 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 7 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 13:19 UTC (Sonnet; its 7 unsure to Opus, which answered 4; precision check 9/10; flagged (rejected): SysWOW64\drivers (Memory only; a path variant of the 'drivers' folder name, not a distinct answer.))

- Accepted into their suggested tiers as (auto), no source names them (106): 3D Maze.scr, NotoSansHK-VF.ttf, NotoSerifHK-VF.ttf, NotoSansJP-VF.ttf, NotoSerifJP-VF.ttf, NotoSansKR-VF.ttf, NotoSerifKR-VF.ttf, NotoSansSC-VF.ttf, NotoSerifSC-VF.ttf, NotoSansTC-VF.ttf, NotoSerifTC-VF.ttf, SansSerifCollection.ttf, sihost.exe, taskhostw.exe, fontdrvhost.exe, RuntimeBroker.exe, WmiPrvSE.exe, audiodg.exe, LsaIso.exe, smartscreen.exe, ntfs.sys, d3d9.dll, ntkrnlmp.exe, tcpip.sys, win32kfull.sys, ci.dll, storport.sys, ndis.sys, fltMgr.sys, clfs.sys, amsi.dll, WdFilter.sys, dxgkrnl.sys, win32u.dll, BCD, bootmgfw.efi, bootstat.dat, memtest.exe, bootvid.dll, boot.sdi, winpeshl.exe, BOOTNXT, DOSSHELL.EXE, DOSX.EXE, SAM, UsrClass.dat, networks, Amcache.hve, BBI, control.ini, MEMORY.DMP, System.evtx, Application.evtx, Security.evtx, WIN386.SWP, $Recycle.Bin, $UsnJrnl, IconCache.db, $Bitmap, $MFTMirr, $AttrDef, $UpCase, setuperr.log, setupact.log, WindowsUpdate.log, Minidump, ntuser.dat.LOG1, drivers.cab, BOOTSECT.BAK, bootsqm.dat, Prefetch, drivers, Documents and Settings, SoftwareDistribution, DriverStore, Logs, CatRoot, Windows.old, Tasks, WindowsApps, Roaming, LocalLow, Bliss.bmp, tada.wav, chimes.wav, ding.wav, chord.wav, notify.wav, Windows Logon Sound.wav, Windows Error.wav, Windows Ding.wav, Azul.jpg, img0.jpg, cga40woa.fon, Clouds.bmp, Setup.bmp, Zapotec.bmp, Winnt.bmp, Arcade.bmp, The Microsoft Sound.wav, Windows Shutdown.wav, Windows XP Startup.wav, aero_arrow.cur, tahomabd.ttf, Report.wer, d3d11.dll.
- Folded into an existing answer as an alias (2): Sysnative -> System32, Prefetch files -> Prefetch.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/windows-system-file.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

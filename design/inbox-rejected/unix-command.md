# Rejected from the unix-command Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- alias (suggested: npe) — Scope explicitly lists alias as an out-of-scope builtin.
- cc (suggested: npe) — cc is a compiler, excluded by scope.
- cron (suggested: npe) — cron is a daemon, excluded by scope.
- unalias (suggested: leak) — Builtin like alias, which the scope excludes.

## 2026-12-07

- Bash (suggested: off-by-one) — Bash is a shell interpreter, out of scope.

## 2026-12-07

- BusyBox (suggested: leak) — Multi-call toolset/project, not a single-job command.
- Toybox (suggested: heisenbug) — Multi-call toolset/project, not a single-job command.
- GCC (suggested: npe) — Compiler, excluded by scope.
- GDB (suggested: leak) — Debugger, third-party tool outside standard toolsets.
- GNU Archimedes (suggested: heisenbug) — GNU software project, not a Unix command.
- GNU Electric (suggested: heisenbug) — GNU software project, not a Unix command.
- GNU Emacs (suggested: npe) — Third-party editor, outside standard toolsets.
- GnuPG | GNU Privacy Guard (suggested: race) — Third-party package; command is gpg, not this name.
- PWB shell (suggested: race) — Shell, an interpreter, excluded by scope.
- Thompson shell (suggested: race) — Shell, an interpreter, excluded by scope.
- true and false (suggested: npe) — Two commands in one phrase; true and false are separate answers.

## 2026-12-18

- type (suggested: npe) — Builtin; only generic exec wrappers like macOS /usr/bin/cd, same class as excluded cd
- umask (suggested: leak) — Shell builtin; standalone copies are only generic wrappers, like the excluded cd
- bg (suggested: leak) — Job-control builtin; only generic wrapper scripts exist, same class as cd
- fg (suggested: leak) — Job-control builtin; only generic wrapper scripts exist, same class as cd
- wait (suggested: leak) — Shell builtin; standalone copies are generic wrappers only, like cd
- fc (suggested: race) — History builtin; standalone copies are generic wrappers only, like cd
- getopts (suggested: race) — Shell builtin; standalone copies are generic wrappers only, like cd
- jobs (suggested: npe) — Job-control builtin; only generic wrapper scripts exist, same class as cd
- ulimit (suggested: leak) — Shell builtin; standalone copies are generic wrappers only, like cd
- unalias | Delete Aliases (suggested: leak) — Companion of the excluded alias builtin; same class, no real standalone program

## 2026-12-23

- Manlink (suggested: heisenbug) — Man-page directory metadata file, not a command
- acct (suggested: leak) — Overview page for accounting commands; no program named acct
- acctsh (suggested: heisenbug) — Man page grouping accounting shell scripts, not one program
- aiac (suggested: heisenbug) — Third-party AI IaC generator, not a standard Unix tool.
- alwaysonexclavesd (suggested: heisenbug) — Apple daemon, out of scope.
- apachectl (suggested: leak) — Third-party Apache server control script, out of scope
- as (suggested: npe) — Assembler, explicitly out of scope.
- audit_warn (suggested: heisenbug) — Hook script invoked by the audit daemon, not user-run
- auditd (suggested: leak) — Daemon, out of scope.
- autofsd (suggested: race) — Daemon, out of scope.
- automountd (suggested: race) — Daemon, out of scope.
- avbdeviced (suggested: heisenbug) — Apple daemon, out of scope.
- backupd (suggested: race) — Backup daemon, out of scope.
- badblocks_sim (suggested: heisenbug) — e2fsprogs test helper, not a user command.
- base_device (suggested: heisenbug) — e2fsprogs test helper, not a standard command.
- biomesyncd (suggested: heisenbug) — Apple daemon, out of scope.
- biometrickitd (suggested: heisenbug) — Apple daemon, out of scope.
- bnepd (suggested: heisenbug) — Daemon, out of scope.
- boot (suggested: race) — Man page describing the boot procedure, not a command
- cfgadm_cardbus (suggested: heisenbug) — hardware-specific man page for cfgadm, not a separate executable
- check_fuzzer (suggested: heisenbug) — e2fsprogs internal test helper, no man page
- check_subid_range (suggested: heisenbug) — Internal shadow helper program with no man page
- coreautha (suggested: heisenbug) — truncated name of coreauthd, a daemon
- create_inode (suggested: heisenbug) — e2fsprogs source file, not a command
- ctkd (suggested: heisenbug) — CryptoTokenKit daemon
- cvfsck (suggested: heisenbug) — third-party StorNext/Xsan tool, outside standard toolsets
- devd (suggested: race) — FreeBSD device event daemon
- dhcp6d (suggested: heisenbug) — DHCPv6 server daemon on macOS; daemon out of scope.
- dhcpagent (suggested: heisenbug) — DHCP agent is a daemon; out of scope.
- dirs_cleaner (suggested: heisenbug) — macOS libexec cleanup job run by launchd, not user-run
- distnoted (suggested: heisenbug) — macOS distributed notification daemon; out of scope.
- dlmgmtd (suggested: heisenbug) — Datalink management daemon; out of scope.
- e2fuzz (suggested: heisenbug) — e2fsprogs developer test fuzzer, not an installed command
- e2initrd_helper (suggested: heisenbug) — Undocumented e2fsprogs build helper, not an installed user command.
- emond (suggested: heisenbug) — emond is a daemon (Event Monitor daemon) on macOS
- fmd (suggested: heisenbug) — fmd is the fault manager daemon
- fontd (suggested: race) — fontd is a macOS font daemon
- free_subid_range (suggested: heisenbug) — Shadow source test program, not an installed command.
- ftxdiff (suggested: heisenbug) — Apple Font Tool Suite add-on, outside standard Unix toolsets.
- libtoolize | glibtoolize (suggested: heisenbug) — GNU autotools helper, a third-party build-system tool.
- gssd (suggested: race) — gssd is a daemon, out of scope
- hash (suggested: npe) — Shell builtin like cd, which the scope rules out.
- hastd (suggested: race) — Daemon, out of scope
- herd (suggested: race) — GNU Shepherd client, outside standard Unix toolsets.
- herd-list (suggested: race) — Shepherd sub-command form, not a standard program.
- hidd (suggested: race) — macOS HID daemon
- in.chargend (suggested: race) — in.* network daemon
- in.comsat (suggested: race) — in.* network daemon
- in.daytimed (suggested: heisenbug) — in.* network daemon
- in.discardd (suggested: heisenbug) — in.* network daemon
- in.echod (suggested: heisenbug) — in.* network daemon
- in.fingerd (suggested: race) — in.* network daemon
- in.iked (suggested: heisenbug) — IKE daemon
- in.lpd (suggested: race) — print daemon
- in.mpathd (suggested: heisenbug) — multipathing daemon
- in.ndpd (suggested: heisenbug) — IPv6 neighbor discovery daemon
- in.rarpd (suggested: race) — RARP daemon
- in.rdisc (suggested: heisenbug) — router discovery daemon
- in.rexecd (suggested: race) — rexec daemon
- in.ripngd (suggested: heisenbug) — RIPng routing daemon
- in.rlogind (suggested: race) — rlogin daemon
- in.routed (suggested: race) — routing daemon
- in.rshd (suggested: race) — rsh daemon
- in.rwhod (suggested: race) — rwho daemon
- in.talkd (suggested: race) — talk daemon
- in.telnetd (suggested: race) — telnet daemon
- in.tftpd (suggested: race) — TFTP daemon
- in.timed (suggested: heisenbug) — time daemon
- in.uucpd (suggested: heisenbug) — UUCP daemon
- inetd (suggested: npe) — inetd is a daemon
- intrd (suggested: heisenbug) — interrupt balancing daemon
- ismounted (suggested: heisenbug) — e2fsprogs test program, not a documented command.
- isns (suggested: heisenbug) — iSNS server daemon; daemons are out of scope.
- istats (suggested: heisenbug) — Third-party Ruby gem, not a standard toolset.
- kadb (suggested: heisenbug) — Boot-loaded kernel debugger, not a shell command.
- kadmind (suggested: race) — Kerberos admin daemon.
- keyserv (suggested: race) — Key server daemon.
- kpropd (suggested: race) — Kerberos propagation daemon.
- krb5kdc (suggested: leak) — Kerberos KDC daemon.
- ktkt_warnd (suggested: heisenbug) — Kerberos ticket warning daemon.
- launchd (suggested: leak) — Init/service-manager daemon; launchctl is the command.
- ldap_cachemgr (suggested: heisenbug) — Caching daemon, out of scope.
- listen (suggested: race) — SAF network listener port monitor, a daemon.
- login_nopam (suggested: heisenbug) — Shadow source module, not a standalone program.
- lpsched (suggested: race) — Print scheduler daemon.
- mdnsd (suggested: race) — Daemon (mdnsd); out of scope
- mole (suggested: heisenbug) — Third-party macOS cleanup tool, not a standard toolset.
- mountd (suggested: leak) — NFS mount daemon; out of scope
- natd (suggested: race) — Network address translation daemon; out of scope
- ndmpd (suggested: heisenbug) — NDMP daemon; out of scope per daemons rule
- nfcd (suggested: heisenbug) — macOS NFC daemon; out of scope
- nfs4cbd (suggested: heisenbug) — NFSv4 callback daemon; out of scope
- nfsd (suggested: race) — NFS server daemon; out of scope
- nfsiod (suggested: heisenbug) — NFS async I/O daemon; out of scope
- nfslogd (suggested: heisenbug) — NFS logging daemon; out of scope
- nfsmapid (suggested: heisenbug) — NFSv4 id mapping daemon; out of scope
- nos-tun (suggested: heisenbug) — Tunnel program that runs as a background daemon; daemons are out
- notifyd (suggested: leak) — macOS notification daemon; out of scope
- nscd (suggested: leak) — Name service cache daemon; out of scope
- nwamd (suggested: heisenbug) — illumos network auto-magic daemon; out of scope
- ocspd (suggested: heisenbug) — macOS OCSP daemon; out of scope
- partinfo (suggested: heisenbug) — e2fsprogs test helper, not installed and has no man page
- pflogd (suggested: heisenbug) — pf logging daemon; out of scope
- picld (suggested: heisenbug) — Platform information and control daemon; out of scope
- poold (suggested: heisenbug) — Daemon, out of scope
- powerd (suggested: race) — Power management daemon, out of scope
- pppd (suggested: race) — PPP daemon, out of scope
- pppoed (suggested: heisenbug) — PPPoE daemon, out of scope
- profile-to-c (suggested: heisenbug) — e2fsprogs build helper, no man page
- rcapd (suggested: heisenbug) — daemon, out of scope
- routed (suggested: race) — routing daemon
- rpc.bootparamd (suggested: heisenbug) — RPC daemon
- rpc.rstatd (suggested: heisenbug) — RPC daemon
- rpc.rusersd (suggested: heisenbug) — RPC daemon
- rpc.rwalld (suggested: heisenbug) — RPC daemon
- rpc.smserverd (suggested: heisenbug) — RPC daemon
- rpc.sprayd (suggested: heisenbug) — RPC daemon
- rpc.yppasswdd (suggested: heisenbug) — NIS daemon
- rpc.ypupdated (suggested: heisenbug) — NIS daemon
- rpcbind (suggested: race) — daemon
- rquotad (suggested: heisenbug) — daemon
- sac (suggested: heisenbug) — Service access controller daemon started by init
- saf (suggested: heisenbug) — Overview of a facility, not a program
- secd (suggested: heisenbug) — macOS daemon
- securityd (suggested: heisenbug) — Security daemon
- share_nfs (suggested: heisenbug) — Man page for the share -F nfs form, not a separate program
- slpd (suggested: heisenbug) — Service location daemon
- smbd (suggested: race) — SMB daemon
- smbiod (suggested: heisenbug) — SMB I/O daemon
- smrsh (suggested: race) — Restricted shell for sendmail; shells are out
- sntpd (suggested: heisenbug) — Daemon
- rpc.statd | statd (suggested: heisenbug) — rpc.statd is a daemon (NFS status monitor)
- strerr (suggested: heisenbug) — strerr is a STREAMS error logger daemon
- suauth (suggested: heisenbug) — Configuration file /etc/suauth, not a command
- svc.configd (suggested: heisenbug) — svc.configd is a daemon
- svc.ipfd (suggested: heisenbug) — svc.ipfd is a daemon
- svc.startd (suggested: heisenbug) — svc.startd is a daemon
- syseventconfd (suggested: heisenbug) — syseventconfd is a daemon
- syseventd (suggested: race) — syseventd is a daemon
- syslogd (suggested: npe) — syslogd is a daemon, explicitly out of scope
- tcpd (suggested: race) — tcpd is the TCP wrappers daemon
- timed (suggested: race) — timed is the time server daemon
- tnd (suggested: heisenbug) — tnd is the trusted network daemon
- ttymon (suggested: heisenbug) — Port monitor daemon run under SAC
- utmpd (suggested: race) — utmpd is a daemon.
- volcopy_ufs (suggested: heisenbug) — Filesystem-specific form of volcopy -F ufs, not a separate answer
- vscand (suggested: heisenbug) — vscand is a daemon.
- wacaw (suggested: heisenbug) — Third-party macOS webcam tool.
- warmd (suggested: heisenbug) — Apple daemon.
- watchdogd (suggested: race) — Apple daemon.
- watchlistd (suggested: heisenbug) — Apple daemon.
- wwand (suggested: heisenbug) — Apple wireless WAN daemon.
- ypbind (suggested: race) — NIS binder daemon
- ypmake (suggested: heisenbug) — Man page for the NIS Makefile procedure; no ypmake executable
- ypserv (suggested: race) — NIS server daemon
- zoneadmd (suggested: heisenbug) — Zone administration daemon
- zonestatd (suggested: heisenbug) — Zone statistics daemon

## 2026-12-23, taken out of play by accepted-audit.py

- fort77 — POSIX Fortran compiler; scope excludes compilers (only cc ruled in)

## 2026-12-25

- Speak (suggested: heisenbug) — the precision check: The source is a disambiguation page, and 'Speak (Unix)' is described only as a 'Unix utility', which is too vague to confirm. I am unsure that a standard speak command exists in a POSIX, GNU, util-linux or BSD toolset, so it is rejected.
- mail.local (suggested: heisenbug) — the precision check: An MDA invoked by the mail transfer agent (sendmail) to deliver mail, not a command a user runs from a shell. Treated as part of the mail daemon machinery, which the spec places out of scope.

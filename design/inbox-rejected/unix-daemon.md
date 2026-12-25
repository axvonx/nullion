# Rejected from the unix-daemon Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- FTP (suggested: npe) — Protocol name, not a daemon; the daemon would be ftpd.
- NFS (suggested: npe) — Protocol/filesystem name, not a daemon; nfsd is the daemon.
- NIS (suggested: npe) — Protocol/service name, not a daemon; ypserv/ypbind are the daemons.
- Network Time Protocol (suggested: npe) — Protocol name; the daemon is ntpd.
- ONC RPC (suggested: leak) — Protocol name, not a daemon; rpcbind/portmap is the daemon.

## 2026-12-07

- Automounter (suggested: race) — Generic software category, not a specific daemon name.

## 2026-12-23

- 6to4relay (suggested: heisenbug) — Admin command that configures 6to4 relay; not a daemon.
- Manlink (suggested: heisenbug) — Manlink is a man-page tool/script, not a daemon.
- Uutry (suggested: heisenbug) — Uutry is a UUCP test command, not a daemon.
- check-hostname (suggested: npe) — check-hostname is a one-shot script.
- check-permissions (suggested: npe) — check-permissions is a one-shot script.
- clear_locks (suggested: race) — clear_locks is a one-shot admin command.
- connstat (suggested: race) — connstat is a client reporting command.
- conv_lpd (suggested: race) — conv_lpd is a one-shot conversion command.
- datadm (suggested: heisenbug) — datadm is a DAT admin command, not a daemon.
- dbupdate (suggested: heisenbug) — dbupdate is a one-shot update tool.
- diskscan (suggested: heisenbug) — diskscan is a one-shot disk scanning command.
- dminfo (suggested: heisenbug) — dminfo is a one-shot query command.
- eigrpctl (suggested: heisenbug) — eigrpctl is a control client, not the daemon.
- embedded_su (suggested: heisenbug) — embedded_su is a one-shot helper command.
- fiocompress (suggested: heisenbug) — fiocompress is a one-shot command.
- getdgrp (suggested: heisenbug) — getdgrp is a one-shot query command.
- gpioadm (suggested: heisenbug) — gpioadm is an admin command, not a daemon.
- hostctl (suggested: heisenbug) — hostctl is a control client.
- i2cadm (suggested: heisenbug) — i2cadm is an admin command, not a daemon.
- idmap (suggested: leak) — idmap is an admin command; the daemon is idmapd.
- idsconfig (suggested: heisenbug) — idsconfig is a one-shot setup command.
- ifparse (suggested: heisenbug) — ifparse is a one-shot parsing command.
- ipdadm (suggested: heisenbug) — Admin command for illumos IP data path; not a daemon.
- ipfs (suggested: race) — illumos ipfs saves and restores IP Filter state; one-shot command.
- kclient (suggested: heisenbug) — kclient is a Kerberos client configuration script, not a daemon.
- kdcmgr (suggested: heisenbug) — kdcmgr is a KDC configuration utility, not a daemon.
- ktest (suggested: heisenbug) — ktest is a kernel test runner command, not a daemon.
- ldomctl (suggested: race) — ldomctl is a control utility, not a daemon.
- locator (suggested: race) — illumos locator is a command, not a daemon.
- netstrategy (suggested: heisenbug) — netstrategy is a boot-time utility, not a daemon.
- pkgadm (suggested: heisenbug) — pkgadm is a package admin command, not a daemon.
- polkit-is-privileged (suggested: heisenbug) — polkit-is-privileged is a one-shot check command, not a daemon.
- ppdmgr (suggested: heisenbug) — ppdmgr is a PPD management command, not a daemon.
- pppoec (suggested: heisenbug) — pppoec is a PPPoE client utility, not a daemon.
- pptadm (suggested: heisenbug) — pptadm is an admin command for PCI passthrough, not a daemon.
- ractl (suggested: heisenbug) — ractl is a control client for rad, not a daemon.
- radiusctl (suggested: heisenbug) — radiusctl is a control client, not a daemon
- remove_allocatable (suggested: heisenbug) — remove_allocatable is a one-shot admin command
- ripctl (suggested: heisenbug) — ripctl is a control client for ripd
- rmt (suggested: race) — rmt is a remote tape protocol server run on demand, not a long-running daemon
- root_archive (suggested: heisenbug) — root_archive is a one-shot boot archive command
- rpki-client (suggested: heisenbug) — One-shot RPKI validator run periodically from cron; not a daemon.
- rtrctl (suggested: heisenbug) — rtrctl is a control client for rtrd
- saf (suggested: heisenbug) — Service Access Facility is a framework; its daemon is sac.
- sdpadm (suggested: heisenbug) — sdpadm is an admin command, not a daemon
- slaacctl (suggested: heisenbug) — slaacctl is a control client for slaacd
- smbstat (suggested: heisenbug) — smbstat is a statistics reporting command
- sppptun (suggested: heisenbug) — PPPoE tunnel configuration utility, not a daemon.
- strerr (suggested: heisenbug) — strerr is a driver error logger command, not a daemon
- syncinit (suggested: heisenbug) — syncinit is a one-shot serial line setup command
- syncloop (suggested: heisenbug) — syncloop is a diagnostic command, not a daemon
- syncstat (suggested: heisenbug) — syncstat is a statistics reporting command
- syslogc (suggested: heisenbug) — syslogc is a client for syslogd
- tcpkey (suggested: heisenbug) — tcpkey is a one-shot key management command
- th_define (suggested: heisenbug) — th_define is a one-shot test harness command
- th_manage (suggested: heisenbug) — th_manage is a one-shot test harness command
- tokenadm (suggested: heisenbug) — tokenadm is an admin command, not a daemon
- tokeninit (suggested: heisenbug) — tokeninit is a one-shot initialization command
- tpmadm (suggested: heisenbug) — tpmadm is an admin command, not a daemon
- tzreload (suggested: heisenbug) — tzreload is a one-shot command
- ucodeadm (suggested: heisenbug) — ucodeadm is a microcode update command, not a daemon
- updatehome (suggested: heisenbug) — updatehome is a one-shot command
- wificonfig (suggested: leak) — wificonfig is a one-shot configuration command, not a daemon.
- wracct (suggested: heisenbug) — wracct is a one-shot command that writes extended accounting records.

## 2026-12-23, taken out of play by accepted-audit.py

- iSNS — Protocol name, not a daemon program name

## 2026-12-25

- DeviceKit (suggested: heisenbug) — the precision check: DeviceKit was a Linux device-management framework (predecessor of udisks/upower) that provided daemons such as devkit-disks-daemon, but the project name itself is a framework/library, not a named daemon program. The Wikipedia article covers the framework, so it is not a daemon by its program name. Heisenbug tier would fit if it were accepted.
- Consul (suggested: leak) — the precision check: HashiCorp Consul is a service-discovery tool whose agent runs as a daemon, but the name is a product, not a Unix daemon program name like consul-agent; borderline. Judged not a standard Unix daemon, and the tier is wrong either way (Memory leak is too common).
- healthd (suggested: race) — the precision check: The harvested source line reads 'None', so there is no real evidence. I can't confirm a standard Unix healthd daemon, and it only came from model memory.
- npfd (suggested: heisenbug) — the precision check: Not sure it exists as a daemon; NPF is NetBSD's packet filter, configured via npfctl and the kernel, and no npfd program is known; no source line names it.

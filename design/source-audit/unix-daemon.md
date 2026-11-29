# Source audit: unix-daemon (Name a Unix daemon)

Status approved, 1208 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## servers run as daemons · ~240 in bank · 10 verified missing

Missing: mongod, influxd, minio, consul, vault, traefik, envoy, clickhouse-server, cassandra, uwsgi

- ✓ github `docker-library/official-images library`: 141 entries, 11 already in the bank, 130 new; lists 2 of the missing (traefik, cassandra). New: adminer, aerospike, almalinux, alpine, alt, amazoncorretto, amazonlinux, api firewall, arangodb, archlinux
- ~ wiki `Category:Database servers`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: Database server, TheOfficialBoard
- ✓ local `refs/wikipedia-lists/List_of_Unix_daemons.json`: a file (5435 bytes) naming 0 of the missing: needs an extract regex to harvest

## network services · ~170 in bank · 8 verified missing

Missing: rlogind, rshd, rexecd, dhcrelay, stunnel, miniupnpd, zebra, tinyproxy

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 3 of the missing (rlogind, rshd, zebra): needs an extract regex to harvest
- ✓ github `openbsd/src usr.sbin`: 153 entries, 35 already in the bank, 118 new; lists 1 of the missing (dhcrelay). New: Makefile, ac, accton, acme client, acpidump, adduser, amd, apm, apmd, arp
- ✓ local `refs/man-pages-names.txt`: a file (10518 bytes) naming 0 of the missing: needs an extract regex to harvest

## mail · ~28 in bank · 7 verified missing

Missing: amavisd, spamd, postgrey, ipop3d, uw-imapd, dspam, fetchmail

- ✓ github `openbsd/src usr.sbin/smtpd`: 115 entries, 6 already in the bank, 109 new. New: aliases, aliases, bounce, ca, compress backend, compress gzip, config, control, crypto, dict
- ✗ local `src/freebsd/usr.sbin`: no such path under ~/nullion-corpora
- ✗ wiki `Category:Mail transfer agents`: no such category in the local index

## init and service managers · ~9 in bank · 6 verified missing

Missing: dinit, openrc, runsvdir, runsv, svscan, perp

- ~ github `systemd/systemd units`: 369 entries, 0 already in the bank, 369 new (shares almost nothing with the bank: probably not a list of this category). New: basic.target, blockdev@.target, bluetooth.target, boot complete.target, breakpoint pre basic.service, breakpoint pre mount.service, breakpoint pre switch root.service, breakpoint pre udev.service, capsule, capsule@.service
- ✓ local `refs/wikipedia-lists/List_of_Unix_daemons.json`: a file (5435 bytes) naming 0 of the missing: needs an extract regex to harvest

## logging and auditing · ~24 in bank · 6 verified missing

Missing: sysklogd, metalog, multilog, minilogd, nsyslogd, audispd

- ✓ github `rsyslog/rsyslog tools`: 50 entries, 4 already in the bank, 46 new. New: AGENTS, MODULE METADATA, Makefile, coreanalysis, fuzz imtcp session, fuzz moddir, fuzz rsyslog message, gethostn, gnutls, iminternal lock
- ✗ local `src/systemd/src/journal`: no such path under ~/nullion-corpora
- ✓ local `refs/wikipedia-lists/List_of_Unix_daemons.json`: a file (5435 bytes) naming 0 of the missing: needs an extract regex to harvest

## hardware and devices · ~16 in bank · 6 verified missing

Missing: hald, systemd-udevd, lvmetad, sensord, mdadm, ipmid

- ~ github `systemd/systemd src/udev`: 89 entries, 2 already in the bank, 87 new (shares almost nothing with the bank: probably not a list of this category). New: ata id, cdrom id, dmi memory id, fido id, fuzz udev rule parse value, fuzz udev rules, fuzz udev rules.options, generate keyboard keys gperf, generate keyboard keys list, iocost
- ✗ local `src/freebsd/sbin`: no such path under ~/nullion-corpora

## kernel daemons · ~26 in bank · 6 verified missing

Missing: jbd2, kjournald, kdevtmpfs, kblockd, kcryptd, rcu_sched

- ✓ local `kernel/linux-src/kernel`: 134 entries, 3 already in the bank, 131 new. New: tsacct, Kconfig, latencytop, gcov, power, crash core test, static call inline, Kconfig, iomem, kexec core
- ~ local `src/freebsd-daemons`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: libexec, usr, DONE, DONE.source

## scheduling · ~6 in bank · 5 verified missing

Missing: fcron, pbs_sched, pbs_mom, sge_qmaster, sge_execd

- ✗ local `src/freebsd/usr.sbin/cron`: no such path under ~/nullion-corpora
- ✓ local `refs/wikipedia-lists/List_of_Unix_daemons.json`: a file (5435 bytes) naming 0 of the missing: needs an extract regex to harvest

## desktop and IPC · ~32 in bank · 5 verified missing

Missing: udisksd, xdg-desktop-portal, dconf-service, tracker-miner-fs, gvfs-udisks2-volume-monitor

- ✗ github `freedesktop/xdg-desktop-portal src`: gh api: gh: Not Found (HTTP 404)
- ~ local `src/vte`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: src

## macOS · ~340 in bank · 5 verified missing

Missing: xpcproxy, sshd-keygen-wrapper, kextd, wifid, fontd

- ~ github `apple-oss-distributions/launchd src`: 22 entries, 2 already in the bank, 20 new (shares almost nothing with the bank: probably not a list of this category). New: config, core, core, helper, internal, ipc, ipc, job, job forward, job reply
- ~ local `src/xnu/bsd`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: sys

## printing · ~5 in bank · 2 verified missing

Missing: lprng, ippusbxd

- ~ github `OpenPrinting/cups scheduler`: 69 entries, 2 already in the bank, 67 new (shares almost nothing with the bank: probably not a list of this category). New: Dependencies, auth, auth, banners, banners, cert, cert, classes, classes, client
- ~ wiki `Category:Printing software`: 30 entries, 0 already in the bank, 30 new (shares almost nothing with the bank: probably not a list of this category). New: Adobe Creative Cloud, Adobe Creative Suite, Adobe FrameMaker, Adobe InCopy, Adobe InDesign, Advanced Function Presentation, Antenna House Formatter, Arbortext Advanced Print Publisher, Bookmaker, Computers and Typesetting

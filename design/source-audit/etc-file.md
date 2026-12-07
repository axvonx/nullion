# Source audit: etc-file (Name a file in /etc)

Status draft, 71 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## top-level config directories · ~9 in bank · 16 verified missing

Missing: cron.d, sudoers.d, profile.d, default, cron.daily, apparmor.d, tmpfiles.d, ld.so.conf.d, polkit-1, binfmt.d, crypto-policies, cron.hourly, cron.weekly, cron.monthly, sysctl.d, modules-load.d

- ✓ url `https://refspecs.linuxfoundation.org/FHS_3.0/fhs/ch03s07.html`: HTTP 200, 7469 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `NetBSD/src etc`: 57 entries, 35 already in the bank, 22 new, 61% of it already in the tiers. New: MAKEDEV, Makefile, csh, dm, envsys, floppytab, getramdisksize, gpio, locate, login
- ~ github `freebsd/freebsd-src etc`: 4 entries, 2 already in the bank, 2 new, 50% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Makefile, master

## system identity and locale · ~4 in bank · 12 verified missing

Missing: machine-id, timezone, locale.conf, environment, lsb-release, issue.net, vconsole.conf, adjtime, locale.gen, papersize, debian_version, redhat-release

- ~ github `systemd/systemd man`: 546 entries, 29 already in the bank, 517 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 4 of the missing (machine-id, locale.conf, environment, vconsole.conf). New: .dir locals, 50 xdg data dirs, 90 rearrange path, SD ELF NOTE DLOPEN, SD JSON BUILD OBJECT, bootctl, bootup, busctl, capsule@.service, cgroup sandboxing
- ~ local `refs/git/man-pages man5`: 35 entries, 0 already in the bank, 35 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: man, GNUmakefile, man3const, INSTALL, man2, man5, man2const, LICENSES, man4, man3
- ✓ github `openbsd/src etc`: 30 entries, 20 already in the bank, 10 new, 67% of it already in the tiers. New: MAKEDEV, Makefile, ksh, locate, mailer, master, nsd, ntpd, pf, unbound

## filesystem and boot · ~6 in bank · 11 verified missing

Missing: crypttab, rc.local, ld.so.conf, modules, rc.conf, mke2fs.conf, filesystems, ld.so.cache, mnttab, rc.subr, modprobe.d

- ~ github `freebsd/freebsd-src etc`: 4 entries, 2 already in the bank, 2 new, 50% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Makefile, master
- ✓ github `NetBSD/src etc`: 57 entries, 35 already in the bank, 22 new, 61% of it already in the tiers. New: MAKEDEV, Makefile, csh, dm, envsys, floppytab, getramdisksize, gpio, locate, login
- ~ local `refs/git/man-pages man5`: 35 entries, 0 already in the bank, 35 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: man, GNUmakefile, man3const, INSTALL, man2, man5, man2const, LICENSES, man4, man3

## shell and login settings · ~4 in bank · 10 verified missing

Missing: bash.bashrc, zshrc, zshenv, zprofile, csh.login, csh.cshrc, bash_completion, dircolors, manpath.config, bash.bash_logout

- ✓ github `openbsd/src etc`: 30 entries, 20 already in the bank, 10 new, 67% of it already in the tiers. New: MAKEDEV, Makefile, ksh, locate, mailer, master, nsd, ntpd, pf, unbound
- ~ github `freebsd/freebsd-src etc`: 4 entries, 2 already in the bank, 2 new, 50% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Makefile, master
- ~ local `refs/git/man-pages man5`: 35 entries, 0 already in the bank, 35 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: man, GNUmakefile, man3const, INSTALL, man2, man5, man2const, LICENSES, man4, man3

## scheduling and logging config · ~3 in bank · 10 verified missing

Missing: anacrontab, rsyslog.conf, logrotate.conf, periodic.conf, cron.allow, cron.deny, at.deny, at.allow, logrotate.d, rsyslog.d

- ~ github `freebsd/freebsd-src etc`: 4 entries, 2 already in the bank, 2 new, 50% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Makefile, master
- ✓ github `NetBSD/src etc`: 57 entries, 35 already in the bank, 22 new, 61% of it already in the tiers. New: MAKEDEV, Makefile, csh, dm, envsys, floppytab, getramdisksize, gpio, locate, login
- ~ local `refs/git/man-pages man5`: 35 entries, 0 already in the bank, 35 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: man, GNUmakefile, man3const, INSTALL, man2, man5, man2const, LICENSES, man4, man3

## account and auth databases · ~6 in bank · 8 verified missing

Missing: gshadow, login.defs, securetty, master.passwd, subuid, subgid, login.access, doas.conf

- ✓ github `openbsd/src etc`: 30 entries, 20 already in the bank, 10 new, 67% of it already in the tiers. New: MAKEDEV, Makefile, ksh, locate, mailer, master, nsd, ntpd, pf, unbound
- ✓ github `NetBSD/src etc`: 57 entries, 35 already in the bank, 22 new, 61% of it already in the tiers. New: MAKEDEV, Makefile, csh, dm, envsys, floppytab, getramdisksize, gpio, locate, login
- ~ local `refs/git/man-pages man5`: 35 entries, 0 already in the bank, 35 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: man, GNUmakefile, man3const, INSTALL, man2, man5, man2const, LICENSES, man4, man3

## host and network lookup · ~8 in bank · 7 verified missing

Missing: hosts.allow, hosts.deny, ethers, host.conf, netgroup, hosts.equiv, mygate

- ✓ github `openbsd/src etc`: 30 entries, 20 already in the bank, 10 new, 67% of it already in the tiers. New: MAKEDEV, Makefile, ksh, locate, mailer, master, nsd, ntpd, pf, unbound
- ✓ github `NetBSD/src etc`: 57 entries, 35 already in the bank, 22 new, 61% of it already in the tiers. New: MAKEDEV, Makefile, csh, dm, envsys, floppytab, getramdisksize, gpio, locate, login
- ~ local `refs/git/man-pages man5`: 35 entries, 0 already in the bank, 35 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: man, GNUmakefile, man3const, INSTALL, man2, man5, man2const, LICENSES, man4, man3

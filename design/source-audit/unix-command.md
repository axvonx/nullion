# Source audit: unix-command (Name a Unix command)

Status approved, 419 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## File and directory manipulation · ~50 in bank · 10 verified missing

Missing: chattr, lsattr, getfattr, setfattr, rsync, tree, mkfs, fsck, lsof, ginstall

- ✓ github `coreutils/coreutils src`: 189 entries, 104 already in the bank, 85 new. New: .gitignore, blake2, chown chgrp, chown chown, chown core, chown core, cksum avx2, cksum avx512, cksum crc, cksum crc
- ~ local `refs/git/man-pages`: 35 entries, 2 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: GNUmakefile, man3const, man2, man5, man2const, LICENSES, man4, man3, AUTHORS, man2type
- ✓ local `refs/wikipedia-lists/List_of_POSIX_commands.json`: a file (29029 bytes) naming 1 of the missing (chattr): needs an extract regex to harvest

## Text processing and filters · ~42 in bank · 10 verified missing

Missing: gawk, mawk, nawk, egrep, fgrep, nroff, troff, jq, pcregrep, ex

- ✓ github `util-linux/util-linux text-utils`: 28 entries, 12 already in the bank, 16 new. New: Makemodule, bits.1, col.1, colcrt.1, colrm.1, column.1, hexdump conv, hexdump display, hexdump parse, hexdump.1
- ✓ local `refs/posix-utilities.txt`: a file (835 bytes) naming 1 of the missing (ex): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_POSIX_commands.json`: a file (29029 bytes) naming 2 of the missing (troff, ex): needs an extract regex to harvest

## Shells and evaluators · ~8 in bank · 10 verified missing

Missing: bash, zsh, ksh, dash, tcsh, fish, ash, perl, python3, tclsh

- ✓ wiki `Category:Unix_shells`: 22 entries, 0 already in the bank, 22 new; lists 3 of the missing (bash, tcsh, fish). New: Almquist shell, Bash, Bourne shell, C shell, Fish, Hamilton C shell, KornShell, PWB shell, Phosh, PowerShell
- ✓ local `refs/posix-utilities.txt`: a file (835 bytes) naming 0 of the missing: needs an extract regex to harvest

## Process control and scheduling · ~18 in bank · 10 verified missing

Missing: pgrep, pidof, fuser, pstree, watch, ionice, taskset, pmap, skill, pwdx

- ✓ github `procps-ng/procps src`: 18 entries, 6 already in the bank, 12 new; lists 6 of the missing (pgrep, pidof, watch, pmap, skill, pwdx). New: free, hugetop, pgrep, pidof, pmap, pwdx, skill, slabtop, sysctl, tests
- ✓ local `refs/wikipedia-lists/Scheduling_(computing).json`: a file (52931 bytes) naming 0 of the missing: needs an extract regex to harvest

## Networking and remote access · ~24 in bank · 10 verified missing

Missing: ping, traceroute, dig, nslookup, ifconfig, ip, ss, arp, tcpdump, wget

- ✓ github `freebsd/freebsd-src sbin`: 90 entries, 5 already in the bank, 85 new; lists 2 of the missing (ping, ifconfig). New: Makefile, Makefile, Makefile, Makefile, Makefile.powerpc64, adjkerntz, bectl, bsdlabel, camcontrol, ccdconfig
- ~ github `iputils/iputils`: 28 entries, 1 already in the bank, 27 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (ping). New: .github, .gitignore, .mailmap, CHANGES, Documentation, SECURITY, arping, build aux, build, ci
- ✓ local `refs/wikipedia-lists/Lists_of_network_protocols.json`: a file (2233 bytes) naming 1 of the missing (ip): needs an extract regex to harvest

## Build and binary toolchain · ~20 in bank · 10 verified missing

Missing: make, gcc, cc, ld, as, objdump, ranlib, strip, cpp, gdb

- ✓ github `freebsd/freebsd-src usr.bin`: 279 entries, 268 already in the bank, 11 new. New: Makefile, Makefile, Makefile, Makefile, Makefile.powerpc, bluetooth, mkcsmapper static, mkesdb static, ncurses, ofed
- ✓ local `refs/wikipedia-lists/List_of_compilers.json`: a file (102736 bytes) naming 4 of the missing (gcc, cc, as, cpp): needs an extract regex to harvest

## Archives, compression, hashing and encoding · ~30 in bank · 10 verified missing

Missing: zcat, gunzip, bunzip2, unxz, lzop, pigz, md5, openssl, gpg, uuencode

- ✓ local `refs/wikipedia-lists/Comparison_of_cryptographic_hash_functions.json`: a file (20680 bytes) naming 1 of the missing (md5): needs an extract regex to harvest
- ~ local `refs/git/man-pages`: 35 entries, 2 already in the bank, 33 new (shares almost nothing with the bank: probably not a list of this category). New: GNUmakefile, man3const, man2, man5, man2const, LICENSES, man4, man3, AUTHORS, man2type
- ✓ github `coreutils/coreutils src`: 189 entries, 104 already in the bank, 85 new. New: .gitignore, blake2, chown chgrp, chown chown, chown core, chown core, cksum avx2, cksum avx512, cksum crc, cksum crc

## System administration, boot and hardware · ~40 in bank · 10 verified missing

Missing: lsblk, fdisk, mkfs, fsck, sysctl, lspci, lsusb, lsmod, modprobe, dmidecode

- ✓ github `util-linux/util-linux sys-utils`: 118 entries, 49 already in the bank, 69 new. New: .gitignore, Makemodule, adjtime config.5, blkdiscard.8, blkpr.8, blkzone.8, chcpu.8, chmem.8, choom.1, ctrlaltdel.8
- ✓ github `freebsd/freebsd-src sbin`: 90 entries, 5 already in the bank, 85 new; lists 3 of the missing (fdisk, fsck, sysctl). New: Makefile, Makefile, Makefile, Makefile, Makefile.powerpc64, adjkerntz, bectl, bsdlabel, camcontrol, ccdconfig

## Accounts, authentication and sessions · ~18 in bank · 10 verified missing

Missing: useradd, usermod, userdel, groupadd, sudo, visudo, chsh, chfn, lastlog, pwck

- ✓ github `shadow-maint/shadow src`: 40 entries, 5 already in the bank, 35 new; lists 8 of the missing (useradd, usermod, userdel, groupadd, chsh, chfn). New: .gitignore, Makefile, chage, check subid range, chfn, chgpasswd, chpasswd, chsh, faillog, free subid range
- ~ github `freebsd/freebsd-src usr.sbin`: 237 entries, 2 already in the bank, 235 new (shares almost nothing with the bank: probably not a list of this category). New: Makefile.aarch64, Makefile, Makefile, Makefile, Makefile.powerpc, Makefile, ac, accton, acpi, adduser

## Tracing, profiling and diagnostics · ~13 in bank · 10 verified missing

Missing: strace, ltrace, perf, bpftrace, trace-cmd, lsof, iotop, pidstat, sar, dtrace

- ✓ github `strace/strace src`: 407 entries, 20 already in the bank, 387 new; lists 2 of the missing (strace, perf). New: .gitignore, Makefile, access, affinity, aio, alarm, alpha, arch defs, basic filters, bind
- ~ local `kernel/linux-src/kernel/trace`: 67 entries, 2 already in the bank, 65 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (bpftrace). New: ftrace, events hist, btf, sched switch, simple ring buffer, trace, kprobe selftest, power traces, irqsoff, events

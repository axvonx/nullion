# Scope: Name a Unix command
id: unix-command · by: claude (draft: the owner may veto any line)

An executable program on a Unix-like system that a user runs from a shell or script to do one job: a standard tool named in its man page, from POSIX, GNU coreutils, util-linux, BSD userland or a comparable standard Unix toolset, on any Unix-like system, current or historical. Names are the program's own, not an instance, option or wrapper.

## Sub-kinds
- file and text utilities: ls, cp, grep, sed, awk, sort, uniq, cut, tr, find
- shell builtins that also ship as standalone programs: echo, test, printf, kill, true, pwd
- process and system inspection: ps, top, uname, uptime, df, du, free, lsof
- archiving and compression: tar, cpio, gzip, bzip2, xz, zip
- networking clients and tools: ping, traceroute, netstat, ifconfig, curl, wget, ssh
- user and permission tools: chmod, chown, sudo, su, passwd, id, who
- disk and filesystem tools: mount, fsck, mkfs, dd, fdisk, lsblk
- build and scripting utilities named in standard toolsets: make, expr, env, xargs, nohup

## Main sources
- coreutils/coreutils/src: GNU text utilities such as ls, cut, tr, uniq, join, comm, paste (66 names new to the bank)
- util-linux/util-linux/sys-utils: util-linux system and mount tools (19 names new to the bank)
- util-linux/util-linux/misc-utils: util-linux lsblk, blkid and disk tools (11 names new to the bank)
- freebsd/freebsd-src/usr.bin: BSD text tools such as grep, sed, awk, sort (6 names new to the bank)
- util-linux/util-linux/text-utils: util-linux text tools (5 names new to the bank)

## In
- Any standard program a user invokes from a shell, including historical Unix commands (rsh, talk, write, mail).
- Programs named by POSIX, GNU coreutils, util-linux, BSD userland or a comparable toolset, on Linux, macOS, the BSDs, Solaris/illumos or AIX.
- A command by its program name, as people say it (grep, not grep(1)).
- cc (align 2026-12-09: Standard POSIX-era compiler driver; bank already lists c99, clang, yacc, lex)
- rsync: ships with macOS and most Linux and BSD systems, and was already one of this rule's examples. (owner, 2026-12-27)

## Out
- Daemons and background services: sshd, crond, syslogd, httpd (see unix-daemon).
- Shell builtins with no standalone program and shell language keywords: cd, export, if, for, alias.
- Interpreters and language runtimes: sh, bash, zsh, python, perl, awk's language itself as a runtime is not separate from awk (name awk, not the language).
- Compilers, assemblers, linkers and parser generators: cc, gcc, as, ld, yacc, lex, bison.
- Options, flags and sub-commands: ls -l, git log, systemctl status.
- Per-instance and device names: /dev/null, tty1, sda.
- Third-party tools outside standard Unix toolsets: git, docker, kubectl, vim.

## Examples
- off-by-one: ls, cp, head, tail, wc
- npe: grep, sed, awk, sort, find
- leak: tar, rsync, netstat, lsof, ps
- race: rm, mkdir, mktemp, kill, pkill
- heisenbug: nice, timeout, xargs, script, at

## Rulings
- 2026-12-09 · cc is in · by: align (two Sonnet calls agreed) · owner may veto

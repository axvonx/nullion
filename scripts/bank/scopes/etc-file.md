# Scope: Name a file in /etc
id: etc-file · by: claude (draft: the owner may veto any line)

A top-level file or directory directly under /etc on a Unix or Linux system, shipped by the base system or a core package: the account and authentication databases, host and network lookup tables, filesystem and boot configuration, system-wide shell and login settings, and the base system's own top-level config directories. Files nested inside a package's own subdirectory (such as /etc/ssh/sshd_config or /etc/apt/sources.list) are not answers; the subdirectory itself may be, if it sits directly under /etc.

## Sub-kinds
- account and auth databases: passwd, shadow, group, gshadow, sudoers, login.defs, securetty, shells
- host and network lookup: hosts, hostname, resolv.conf, nsswitch.conf, services, protocols, networks, hosts.allow, hosts.deny, ethers
- filesystem and boot: fstab, mtab, crypttab, inittab, rc.local, fstab.d-style mount tables, ld.so.conf, modules
- system identity and locale: os-release, issue, motd, machine-id, timezone, localtime, locale.conf, environment
- shell and login settings: profile, bashrc, bash.bashrc, inputrc, shells, skel (template directory)
- scheduling and logging config: crontab, anacrontab, syslog.conf, rsyslog.conf, logrotate.conf
- top-level config directories: cron.d, init.d, rc.d, systemd, ssh, default, sudoers.d, profile.d, skel, security, pam.d

## In
- Top-level regular files directly in /etc on Linux, BSD, macOS, Solaris or other Unix, such as passwd, hosts, fstab, rc.conf, and periodic.conf.
- Top-level symlinks that stand for a standard file (localtime, mtab, resolv.conf, os-release).
- Top-level directories directly in /etc that the base system or a core package ships (pam.d, cron.d, init.d, systemd, ssh, skel).
- Files by their conventional name, whether shipped by one distribution or common to many.
- Historical or other-Unix top-level files (inittab, ttys, rc.conf, master.passwd).

## Out
- Files nested under a subdirectory (ssh/sshd_config, systemd/system.conf, pam.d/sshd, apt/sources.list).
- Files outside /etc (/var/log/syslog, ~/.bashrc, /usr/lib/os-release, /proc/cpuinfo, /boot/grub/grub.cfg).
- Per-user or per-instance files and generated runtime state (a user's dotfiles, an individual unit file, a specific cron.d entry).
- Config of third-party or optional applications that merely place a top-level file there, rather than the base system or a core package.
- Programs, daemons and commands that read these files (sshd, crond, visudo, passwd the command).
- Config symbols, option names and individual directives inside a file (PermitRootLogin, nameserver, PATH).
- Tools that edit, validate or analyse these files (vipw, visudo, pwck, nsswitch checkers).
- Windows registry or Windows config files.

## Examples
- off-by-one: passwd, hosts, fstab, shadow, group
- npe: resolv.conf, sudoers, hostname, shells, motd
- leak: nsswitch.conf, crontab, profile, issue, os-release
- race: login.defs, inittab, ld.so.conf, securetty, machine-id
- heisenbug: gshadow, anacrontab, ethers, networks, master.passwd

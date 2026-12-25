# Scoring: etc-file (Name a file in /etc)

227 answers (Bit Flip and Works on my machine left out); 30 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 3 | 0 |
| npe | 102 (45%) | 101 | 0 |
| leak | 6 (3%) | 6 | 0 |
| race | 0 (0%) | 1 | 0 |
| heisenbug | 116 (51%) | 116 | 0 |

Same tier as today: 226/227 (100%).

## Off-by-one (3)

hosts 5.0 [4945c 1738q 3f 174s 0p], passwd 4.9 [0c 541q 1f 4s 0p], resolv.conf 4.4 [616c 428q 5f 0s 0p]

## Null pointer exception (102)

fstab 4.3 [0c 1442q 0f 0s 0p], services 4.1 [0c 26436q 0f 0s 0p], group 4.0 [350c 0q 0f 0s 0p], localtime 3.9 [0c 459q 2f 0s 0p], profile 3.9 [0c 0q 0f 0s 0p], shadow 3.9 [0c 0q 36f 0s 0p], sudoers 3.8 [5884c 415q 0f 0s 0p], hostname 3.8 [0c 2522q 0f 0s 0p], crontab 3.7 [14465c 24231q 0f 0s 0p], init.d 3.7 [0c 940q 0f 0s 0p], os-release 3.4 [0c 0q 1f 0s 0p], syslog.conf 3.4 [0c 2433q 0f 0s 0p], inittab 3.4 [0c 35q 0f 0s 0p], timezone 3.3 [0c 13034q 0f 0s 0p], motd 3.3 [0c 78q 1f 0s 0p], ssh 3.2 [0c 12522q 61f 4114s 0p], alternatives 3.2 [0c 77q 2f 0s 0p], aliases 3.1 [0c 4903q 1f 0s 0p], pam.d 3.1 [0c 0q 0f 0s 0p], issue 3.0 [0c 0q 1f 0s 0p], bashrc 3.0* [16985c 182807q 1f 0s 0p], systemd 3.0* [11695c 9793q 34f 0s 0p], protocols 3.0* [0c 5697q 0f 0s 0p], environment 3.0* [0c 0q 0f 0s 0p], bash.bashrc 3.0 [0c 0q 0f 0s 0p], modules 3.0* [0c 22727q 0f 0s 0p], nsswitch.conf 3.0 [570c 86q 0f 0s 0p], rc.local 3.0 [0c 57q 1f 0s 0p], sysconfig 2.9 [0c 0q 3f 0s 0p], host.conf 2.9 [0c 0q 0f 0s 0p], yum.conf 2.9 [0c 0q 0f 0s 0p], logrotate.conf 2.9 [0c 0q 0f 0s 0p], logrotate.d 2.9 [0c 0q 0f 0s 0p], rsyslog.conf 2.8 [0c 0q 0f 0s 0p], hosts.deny 2.8 [0c 17q 0f 0s 0p], sudoers.d 2.8 [0c 0q 0f 0s 0p], nologin 2.8 [0c 19q 0f 0s 0p], sysctl.conf 2.8 [377c 477q 0f 0s 0p], shells 2.8 [0c 0q 1f 0s 0p], cron.daily 2.8 [0c 29q 0f 0s 0p], cron.d 2.8 [0c 0q 0f 0s 0p], ttys 2.8 [0c 0q 0f 0s 0p], profile.d 2.8 [0c 0q 1f 0s 0p], yum.repos.d 2.7 [0c 0q 0f 0s 0p], ntpd.conf 2.6 [0c 0q 0f 0s 0p], cron.weekly 2.6 [0c 0q 0f 0s 0p], login.defs 2.6 [0c 0q 0f 0s 0p], resolver 2.6 [0c 0q 0f 0s 0p], cron.deny 2.6 [0c 0q 0f 0s 0p], machine-id 2.6 [0c 0q 0f 0s 0p], gshadow 2.6 [0c 0q 0f 0s 0p], named.conf 2.6 [0c 84q 0f 0s 0p], inetd.conf 2.6 [0c 86q 2f 0s 0p], rsyslog.d 2.6 [0c 754q 0f 0s 0p], cron.allow 2.5 [0c 0q 0f 0s 0p], cron.hourly 2.5 [0c 0q 0f 0s 0p], ld.so.conf 2.5 [0c 6q 0f 0s 0p], redhat-release 2.5 [0c 0q 1f 0s 0p], rc 2.5 [643c 0q 0f 0s 0p], hosts.allow 2.5 [0c 12q 0f 0s 0p] ...

## Memory leak (6)

dpkg 1.8 [0c 1733q 30f 0s 0p], bluetooth 1.7 [0c 20206q 0f 0s 0p], defaults 1.0* [0c 3700q 0f 0s 0p], iscsi 1.0 [0c 1200q 0f 0s 0p], zshrc 0.9 [0c 626q 0f 0s 0p], changelist 0.8 [0c 124q 0f 0s 0p]

## Race condition (0)



## Heisenbug (116)

subgid 2.0 [0c 0q 0f 0s 0p], dircolors 1.9 [0c 0q 0f 0s 0p], login.conf 1.9 [0c 0q 0f 0s 0p], rpc 1.9 [0c 0q 0f 0s 0p], hosts.equiv 1.9 [0c 0q 0f 0s 0p], autofs.conf 1.9 [0c 0q 0f 0s 0p], securetty 1.9 [0c 0q 0f 0s 0p], fedora-release 1.9 [0c 0q 1f 0s 0p], csh.login 1.9 [0c 0q 0f 0s 0p], netgroup 1.8 [0c 2q 1f 0s 0p], ld.so.preload 1.8 [0c 0q 0f 0s 0p], at.deny 1.8 [0c 0q 0f 0s 0p], SuSE-release 1.8 [0c 0q 0f 0s 0p], auto_master 1.8 [0c 0q 0f 0s 0p], arch-release 1.8 [0c 0q 0f 0s 0p], netconfig 1.8 [0c 0q 0f 0s 0p], at.allow 1.8 [0c 0q 0f 0s 0p], subuid 1.8 [0c 0q 0f 0s 0p], ethers 1.8 [0c 0q 0f 0s 0p], debconf.conf 1.8 [0c 0q 0f 0s 0p], master.passwd 1.8 [0c 0q 0f 0s 0p], modules-load.d 1.8 [0c 0q 0f 0s 0p], polkit-1 1.7 [0c 0q 0f 0s 0p], doas.conf 1.7 [0c 0q 0f 0s 0p], apk 1.7 [0c 0q 0f 0s 0p], mke2fs.conf 1.7 [0c 0q 0f 0s 0p], zprofile 1.7 [0c 0q 0f 0s 0p], man.conf 1.6 [0c 0q 0f 0s 0p], bash.bash_logout 1.6 [0c 0q 0f 0s 0p], sysconfigtab 1.6 [0c 0q 0f 0s 0p], crypto-policies 1.6 [0c 0q 8f 0s 0p], rc.subr 1.6 [0c 0q 1f 0s 0p], lvmtab 1.6 [0c 0q 0f 0s 0p], csh.cshrc 1.6 [0c 0q 0f 0s 0p], nsmb.conf 1.6 [0c 0q 0f 0s 0p], slackware-version 1.5 [0c 0q 0f 0s 0p], login.access 1.5 [0c 0q 0f 0s 0p], periodic.conf 1.5 [0c 0q 0f 0s 0p], pacman.d 1.5 [0c 0q 0f 0s 0p], sysusers.d 1.5 [0c 0q 0f 0s 0p], alpine-release 1.5 [0c 0q 0f 0s 0p], disktab 1.5 [0c 0q 0f 0s 0p], mkinitcpio.conf 1.5 [0c 0q 0f 0s 0p], papersize 1.4 [0c 0q 1f 0s 0p], mtree 1.4 [0c 0q 2f 0s 0p], manpaths 1.4 [0c 0q 0f 0s 0p], powerd 1.4 [0c 0q 2f 0s 0p], namedb 1.4 [0c 0q 0f 0s 0p], rc.tcpip 1.4 [0c 0q 0f 0s 0p], gai.conf 1.4 [0c 0q 0f 0s 0p], make.conf 1.4 [0c 0q 0f 0s 0p], netstart 1.4 [0c 0q 0f 0s 0p], defaultrouter 1.4 [0c 0q 0f 0s 0p], mailer.conf 1.4 [0c 0q 0f 0s 0p], dnf 1.3 [0c 0q 0f 0s 0p], gettytab 1.3 [0c 0q 0f 0s 0p], acct 1.3 [0c 0q 15f 0s 0p], user_attr 1.3 [0c 0q 0f 0s 0p], minfree 1.3 [0c 0q 0f 0s 0p], vconsole.conf 1.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

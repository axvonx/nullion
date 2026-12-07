# Scoring: etc-file (Name a file in /etc)

70 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 5 | 0 |
| npe | 41 (59%) | 10 | 0 |
| leak | 4 (6%) | 15 | 0 |
| race | 0 (0%) | 21 | 0 |
| heisenbug | 22 (31%) | 19 | 0 |

Same tier as today: 27/70 (39%).

## Off-by-one (3)

hosts 5.0 [4945c 1738q 3f 174s], passwd 4.9 [0c 541q 1f 4s], resolv.conf 4.4 [616c 428q 5f 0s]

## Null pointer exception (41)

fstab 4.3 [0c 1442q 0f 0s], services 4.1 [0c 26436q 0f 0s], group 4.0 [350c 0q 0f 0s], localtime 3.9 [0c 459q 2f 0s], profile 3.9 [0c 0q 0f 0s], shadow 3.9 [0c 0q 36f 0s], sudoers 3.8 [5884c 415q 0f 0s], hostname 3.8 [0c 2522q 0f 0s], crontab 3.7 [14465c 24231q 0f 0s], init.d 3.7 [0c 940q 0f 0s], os-release 3.4 [0c 0q 1f 0s], syslog.conf 3.4 [0c 2433q 0f 0s], inittab 3.4 [0c 35q 0f 0s], motd 3.3 [0c 78q 1f 0s], ssh 3.2 [0c 12522q 61f 4114s], aliases 3.1 [0c 4903q 1f 0s], pam.d 3.1 [0c 0q 0f 0s], issue 3.0 [0c 0q 1f 0s], bashrc 3.0* [16985c 182807q 1f 0s], systemd 3.0* [11695c 9793q 34f 0s], protocols 3.0* [0c 5697q 0f 0s], nsswitch.conf 3.0 [570c 86q 0f 0s], sysctl.conf 2.8 [377c 477q 0f 0s], shells 2.8 [0c 0q 1f 0s], ttys 2.8 [0c 0q 0f 0s], ntpd.conf 2.6 [0c 0q 0f 0s], named.conf 2.6 [0c 84q 0f 0s], inetd.conf 2.6 [0c 86q 2f 0s], rc 2.5 [643c 0q 0f 0s], inputrc 2.4 [788c 112q 0f 0s], skel 2.3 [0c 0q 0f 0s], rc.d 2.3 [0c 0q 0f 0s], vfstab 2.3 [0c 0q 0f 0s], mtab 2.3 [74c 0q 0f 0s], udev 2.2 [2045c 2027q 8f 0s], printcap 2.1 [0c 0q 0f 0s], ftpusers 2.0 [0c 0q 0f 0s], newsyslog.conf 2.0 [0c 0q 1f 5s], pf.conf 2.0 [0c 0q 0f 0s], networks 2.0* [0c 11376q 0f 0s], selinux 1.0* [5174c 2157q 1f 0s]^

## Memory leak (4)

bluetooth 1.7 [0c 20206q 0f 0s], defaults 1.0* [0c 3700q 0f 0s], iscsi 1.0 [0c 1200q 0f 0s], changelist 0.8 [0c 124q 0f 0s]

## Race condition (0)



## Heisenbug (22)

login.conf 1.9 [0c 0q 0f 0s], rpc 1.9 [0c 0q 0f 0s], auto_master 1.8 [0c 0q 0f 0s], netconfig 1.8 [0c 0q 0f 0s], man.conf 1.6 [0c 0q 0f 0s], disktab 1.5 [0c 0q 0f 0s], mtree 1.4 [0c 0q 2f 0s], powerd 1.4 [0c 0q 2f 0s], namedb 1.4 [0c 0q 0f 0s], netstart 1.4 [0c 0q 0f 0s], gettytab 1.3 [0c 0q 0f 0s], minfree 1.3 [0c 0q 0f 0s], moduli 1.2 [0c 0q 0f 0s], daily 1.0* [0c 0q 1f 0s], security 1.0* [0c 0q 0f 0s], bootptab 1.0 [0c 0q 0f 0s], ftpchroot 1.0 [0c 0q 0f 0s], wscons.conf 0.5 [0c 0q 0f 0s], remote 0.0* [0c 0q 0f 0s], weekly 0.0* [0c 0q 0f 0s], monthly 0.0* [0c 0q 0f 0s], shrc 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

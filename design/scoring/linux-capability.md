# Scoring: linux-capability (Name a Linux capability)

40 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (5%) | 2 | 0 |
| npe | 10 (25%) | 10 | 0 |
| leak | 2 (5%) | 2 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 26 (65%) | 26 | 0 |

Same tier as today: 40/40 (100%).

## Off-by-one (2)

CAP_SETUID 3.3 [0c 539q 0f 0s 4p], CAP_SYS_ADMIN 3.2 [0c 1071q 0f 0s 23p]

## Null pointer exception (10)

CAP_NET_ADMIN 3.1 [0c 0q 0f 0s 0p], CAP_NET_BIND_SERVICE 2.8 [0c 0q 0f 0s 0p], CAP_NET_RAW 2.8 [0c 0q 0f 0s 0p], CAP_CHOWN 2.6 [0c 942q 0f 0s 3p], CAP_KILL 2.5 [0c 0q 0f 0s 0p], CAP_DAC_OVERRIDE 2.4 [0c 0q 0f 0s 2p], CAP_SYS_PTRACE 2.1 [0c 0q 0f 0s 9p], CAP_SETPCAP 2.1 [0c 0q 0f 0s 3p], CAP_SYS_NICE 2.0 [0c 0q 0f 0s 3p], CAP_SETGID 2.0 [0c 60q 0f 0s 3p]

## Memory leak (2)

CAP_MKNOD 1.7 [0c 41q 0f 0s 3p], CAP_SYSLOG 1.4 [0c 2433q 0f 0s 1p]

## Race condition (0)



## Heisenbug (26)

CAP_SYS_RESOURCE 2.0 [0c 0q 0f 0s 4p], CAP_SYS_TIME 1.9 [0c 0q 0f 0s 2p], CAP_FOWNER 1.9 [0c 0q 0f 0s 3p], CAP_NET_BROADCAST 1.7 [0c 0q 0f 0s 0p], CAP_BPF 1.7 [0c 0q 0f 0s 11p], CAP_SYS_MODULE 1.6 [0c 0q 0f 0s 5p], CAP_FSETID 1.6 [0c 0q 0f 0s 2p], CAP_PERFMON 1.2 [0c 0q 0f 0s 3p], CAP_IPC_LOCK 1.2 [0c 0q 0f 0s 2p], CAP_AUDIT_WRITE 1.2 [0c 0q 0f 0s 0p], CAP_SYS_RAWIO 1.2 [0c 0q 0f 0s 2p], CAP_IPC_OWNER 1.2 [0c 0q 0f 0s 2p], CAP_MAC_ADMIN 1.1 [0c 0q 0f 0s 0p], CAP_SYS_CHROOT 1.1 [0c 0q 0f 0s 2p], CAP_MAC_OVERRIDE 1.0 [0c 0q 0f 0s 0p], CAP_SYS_BOOT 1.0 [0c 0q 0f 0s 2p], CAP_AUDIT_READ 1.0 [0c 0q 0f 0s 0p], CAP_AUDIT_CONTROL 1.0 [0c 0q 0f 0s 0p], CAP_SYS_PACCT 0.9 [0c 0q 0f 0s 2p], CAP_SETFCAP 0.9 [0c 0q 0f 0s 2p], CAP_SYS_TTY_CONFIG 0.8 [0c 0q 0f 0s 2p], CAP_WAKE_ALARM 0.8 [0c 0q 0f 0s 0p], CAP_LINUX_IMMUTABLE 0.7 [0c 0q 0f 0s 2p], CAP_CHECKPOINT_RESTORE 0.6 [0c 0q 0f 0s 1p], CAP_BLOCK_SUSPEND 0.5 [0c 0q 0f 0s 0p], CAP_LEASE 0.5 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

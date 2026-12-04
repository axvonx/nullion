# Scoring: linux-capability (Name a Linux capability)

40 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (5%) | 2 | 0 |
| npe | 10 (25%) | 10 | 0 |
| leak | 2 (5%) | 2 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 26 (65%) | 26 | 0 |

Same tier as today: 40/40 (100%).

## Off-by-one (2)

CAP_SETUID 3.3 [0c 539q 0f 0s], CAP_SYS_ADMIN 3.2 [0c 1071q 0f 0s]

## Null pointer exception (10)

CAP_NET_ADMIN 3.1 [0c 0q 0f 0s], CAP_NET_BIND_SERVICE 2.8 [0c 0q 0f 0s], CAP_NET_RAW 2.8 [0c 0q 0f 0s], CAP_CHOWN 2.6 [0c 942q 0f 0s], CAP_KILL 2.5 [0c 0q 0f 0s], CAP_DAC_OVERRIDE 2.4 [0c 0q 0f 0s], CAP_SYS_PTRACE 2.1 [0c 0q 0f 0s], CAP_SETPCAP 2.1 [0c 0q 0f 0s], CAP_SYS_NICE 2.0 [0c 0q 0f 0s], CAP_SETGID 2.0 [0c 60q 0f 0s]

## Memory leak (2)

CAP_MKNOD 1.7 [0c 41q 0f 0s], CAP_SYSLOG 1.4 [0c 2433q 0f 0s]

## Race condition (0)



## Heisenbug (26)

CAP_SYS_RESOURCE 2.0 [0c 0q 0f 0s], CAP_SYS_TIME 1.9 [0c 0q 0f 0s], CAP_FOWNER 1.9 [0c 0q 0f 0s], CAP_NET_BROADCAST 1.7 [0c 0q 0f 0s], CAP_BPF 1.7 [0c 0q 0f 0s], CAP_SYS_MODULE 1.6 [0c 0q 0f 0s], CAP_FSETID 1.6 [0c 0q 0f 0s], CAP_PERFMON 1.2 [0c 0q 0f 0s], CAP_IPC_LOCK 1.2 [0c 0q 0f 0s], CAP_DAC_READ_SEARCH 1.2 [0c 0q 0f 0s], CAP_AUDIT_WRITE 1.2 [0c 0q 0f 0s], CAP_SYS_RAWIO 1.2 [0c 0q 0f 0s], CAP_IPC_OWNER 1.2 [0c 0q 0f 0s], CAP_MAC_ADMIN 1.1 [0c 0q 0f 0s], CAP_SYS_CHROOT 1.1 [0c 0q 0f 0s], CAP_MAC_OVERRIDE 1.0 [0c 0q 0f 0s], CAP_SYS_BOOT 1.0 [0c 0q 0f 0s], CAP_AUDIT_CONTROL 1.0 [0c 0q 0f 0s], CAP_SYS_PACCT 0.9 [0c 0q 0f 0s], CAP_SETFCAP 0.9 [0c 0q 0f 0s], CAP_SYS_TTY_CONFIG 0.8 [0c 0q 0f 0s], CAP_WAKE_ALARM 0.8 [0c 0q 0f 0s], CAP_LINUX_IMMUTABLE 0.7 [0c 0q 0f 0s], CAP_CHECKPOINT_RESTORE 0.6 [0c 0q 0f 0s], CAP_BLOCK_SUSPEND 0.5 [0c 0q 0f 0s], CAP_LEASE 0.5 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

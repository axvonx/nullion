# Scoring: unix-signal (Name a Unix signal)

67 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (7%) | 5 | 0 |
| npe | 15 (22%) | 16 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 46 (69%) | 45 | 0 |

Same tier as today: 66/67 (99%).

## Off-by-one (5)

SIGABRT 7.0* [0c 869q 6f 0s 9p], SIGSEGV 5.2 [4817c 13872q 0f 0s 70p], SIGKILL 5.1 [0c 213q 0f 0s 75p], SIGINT 5.0 [0c 415q 0f 0s 210p], SIGTERM 4.9 [0c 264q 0f 0s 61p]

## Null pointer exception (15)

SIGHUP 4.3 [0c 15q 0f 0s 28p], SIGPIPE 3.7 [0c 239q 1f 0s 14p], SIGALRM 3.6 [0c 0q 0f 0s 4p], SIGSTOP 3.4 [0c 0q 1f 0s 18p], SIGQUIT 3.1 [0c 0q 2f 0s 2p], SIGCHLD 2.9 [0c 72q 0f 0s 9p], SIGUSR1 2.9 [0c 0q 0f 0s 23p], SIGFPE 2.9 [0c 64q 0f 0s 31p], SIGBUS 2.7 [0c 147q 0f 0s 29p], SIGTRAP 2.7 [0c 3q 0f 0s 6p], SIGILL 2.5 [0c 64q 0f 0s 20p], SIGTSTP 2.3 [0c 0q 0f 0s 6p], SIGWINCH 2.2 [0c 0q 0f 0s 16p], SIGCONT 2.1 [0c 0q 0f 0s 8p], SIGUSR2 2.0 [0c 0q 0f 0s 13p]

## Memory leak (0)



## Race condition (1)

SIGLIBRT 0.0* [0c 17q 0f 0s 0p]

## Heisenbug (46)

SIGINFO 1.8 [0c 0q 0f 0s 14p], SIGVTALRM 1.7 [0c 0q 0f 0s 0p], SIGPTINTR 1.6 [0c 0q 0f 0s 0p], SIGXCPU 1.5 [0c 0q 0f 0s 2p], SIGTTOU 1.4 [0c 0q 0f 0s 1p], SIGIO 1.4 [0c 0q 1f 0s 8p], SIGTTIN 1.3 [0c 0q 0f 0s 0p], SIGPROF 1.2 [0c 0q 0f 0s 0p], SIGRTMIN 1.2 [0c 0q 0f 0s 2p], SIGSYS 1.2 [0c 0q 0f 0s 5p], SIGRTMAX 1.1 [0c 0q 0f 0s 0p], SIGPWR 1.1 [0c 0q 0f 0s 0p], SIGPRE 1.1 [0c 0q 0f 0s 0p], SIGSAK 1.1 [0c 0q 0f 0s 0p], SIGURG 1.0 [0c 0q 0f 0s 4p], SIGVIRT 1.0 [0c 0q 0f 0s 0p], SIGPTRESCHED 1.0 [0c 0q 0f 0s 0p], SIGXFSZ 0.9 [0c 0q 0f 0s 0p], SIGEMT 0.9 [0c 0q 0f 0s 0p], SIGSOUND 0.8 [0c 0q 0f 0s 0p], SIGKILLTHR 0.8 [0c 0q 0f 0s 0p], SIGLOST 0.7 [0c 0q 0f 0s 0p], SIGDIL 0.7 [0c 0q 0f 0s 0p], SIGMIGRATE 0.7 [0c 0q 0f 0s 0p], SIGFREEZE 0.6 [0c 0q 0f 0s 0p], SIGCKPTEXIT 0.6 [0c 0q 0f 0s 0p], SIGRECONFIG 0.6 [0c 0q 0f 0s 0p], SIGWINDOW 0.5 [0c 0q 0f 0s 0p], SIGSTKFLT 0.5 [0c 0q 0f 0s 0p], SIGCANCEL 0.5 [0c 0q 0f 0s 0p], SIGXRES 0.5 [0c 0q 0f 0s 0p], SIGLWP 0.5 [0c 0q 0f 0s 0p], SIGTHR 0.5 [0c 0q 0f 0s 0p], SIGTHAW 0.4 [0c 0q 0f 0s 0p], SIGGRANT 0.4 [0c 0q 0f 0s 0p], SIGMSG 0.4 [0c 0q 0f 0s 0p], SIGWAITING 0.3 [0c 0q 0f 0s 0p], SIGSELECT 0.3 [0c 0q 0f 0s 0p], SIGPHOTON 0.3 [0c 0q 0f 0s 0p], SIGCKPT 0.3 [0c 0q 0f 0s 0p], SIGSHUTDN 0.2 [0c 0q 0f 0s 0p], SIGJVM2 0.2 [0c 0q 0f 0s 0p], SIGJVM1 0.2 [0c 0q 0f 0s 0p], SIGCPUFAIL 0.2 [0c 0q 0f 0s 0p], SIGRETRACT 0.1 [0c 0q 0f 0s 0p], SIGKAP 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

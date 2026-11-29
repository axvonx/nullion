# Scoring: unix-signal (Name a Unix signal)

54 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (9%) | 5 | 0 |
| npe | 15 (28%) | 13 | 0 |
| leak | 0 (0%) | 13 | 0 |
| race | 1 (2%) | 8 | 0 |
| heisenbug | 33 (61%) | 15 | 0 |

Same tier as today: 26/54 (48%).

## Off-by-one (5)

SIGABRT 7.0* [0c 869q 6f 0s], SIGSEGV 5.2 [4817c 13872q 0f 0s], SIGKILL 5.1 [0c 213q 0f 0s], SIGINT 5.0 [0c 415q 0f 0s], SIGTERM 4.9 [0c 264q 0f 0s]

## Null pointer exception (15)

SIGHUP 4.3 [0c 15q 0f 0s], SIGPIPE 3.7 [0c 239q 1f 0s], SIGALRM 3.6 [0c 0q 0f 0s], SIGSTOP 3.4 [0c 0q 1f 0s], SIGQUIT 3.1 [0c 0q 2f 0s], SIGCHLD 2.9 [0c 72q 0f 0s], SIGUSR1 2.9 [0c 0q 0f 0s], SIGFPE 2.9 [0c 64q 0f 0s], SIGBUS 2.7 [0c 147q 0f 0s], SIGTRAP 2.7 [0c 3q 0f 0s], SIGILL 2.5 [0c 64q 0f 0s], SIGTSTP 2.3 [0c 0q 0f 0s], SIGWINCH 2.2 [0c 0q 0f 0s], SIGCONT 2.1 [0c 0q 0f 0s], SIGUSR2 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (1)

SIGLIBRT 0.0* [0c 17q 0f 0s]

## Heisenbug (33)

SIGVTALRM 1.7 [0c 0q 0f 0s], SIGXCPU 1.5 [0c 0q 0f 0s], SIGTTOU 1.4 [0c 0q 0f 0s], SIGIO 1.4 [0c 0q 1f 0s], SIGTTIN 1.3 [0c 0q 0f 0s], SIGPROF 1.2 [0c 0q 0f 0s], SIGRTMIN 1.2 [0c 0q 0f 0s], SIGSYS 1.2 [0c 0q 0f 0s], SIGRTMAX 1.1 [0c 0q 0f 0s], SIGPWR 1.1 [0c 0q 0f 0s], SIGSAK 1.1 [0c 0q 0f 0s], SIGPRE 1.1 [0c 0q 0f 0s], SIGURG 1.0 [0c 0q 0f 0s], SIGVIRT 1.0 [0c 0q 0f 0s], SIGXFSZ 0.9 [0c 0q 0f 0s], SIGEMT 0.9 [0c 0q 0f 0s], SIGSOUND 0.8 [0c 0q 0f 0s], SIGLOST 0.7 [0c 0q 0f 0s], SIGMIGRATE 0.7 [0c 0q 0f 0s], SIGDANGER 0.7 [0c 0q 0f 0s], SIGFREEZE 0.6 [0c 0q 0f 0s], SIGSTKFLT 0.5 [0c 0q 0f 0s], SIGCANCEL 0.5 [0c 0q 0f 0s], SIGTHR 0.5 [0c 0q 0f 0s], SIGTHAW 0.4 [0c 0q 0f 0s], SIGGRANT 0.4 [0c 0q 0f 0s], SIGMSG 0.4 [0c 0q 0f 0s], SIGWAITING 0.3 [0c 0q 0f 0s], SIGJVM2 0.2 [0c 0q 0f 0s], SIGJVM1 0.2 [0c 0q 0f 0s], SIGCPUFAIL 0.2 [0c 0q 0f 0s], SIGRETRACT 0.1 [0c 0q 0f 0s], SIGKAP 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

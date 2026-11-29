# Name a Unix signal
id: unix-signal · domain: os-systems · status: draft
> Any signal name defined in signal.h or signal(7) on a Unix-like system, including platform-specific and real-time signals.

## Off-by-one
- SIGHUP | HUP | hangup (auto)
- SIGINT | INT (auto)
- SIGSEGV | SEGV | segmentation fault (auto)
- SIGTERM | TERM (auto)
- SIGILL | ILL | illegal instruction (auto)

## Works on my machine
- SIGEMT | EMT
- SIGINFO
- SIGSTKFLT | STKFLT

## Null pointer exception
- SIGKILL | KILL (auto)
- SIGABRT | ABRT | SIGIOT | IOT (auto)
- SIGALRM | ALRM (auto)
- SIGCHLD | CHLD | SIGCLD | CLD (auto)
- SIGFPE | FPE | floating point exception (auto)
- SIGTSTP | TSTP (auto)
- SIGWINCH | WINCH | window change (auto)
- SIGQUIT | QUIT (auto)
- SIGUSR1 | USR1 (auto)
- SIGUSR2 | USR2 (auto)
- SIGPIPE | broken pipe | PIPE (auto)

## Memory leak
- SIGBUS | BUS | bus error (auto)
- SIGCONT | CONT (auto)
- SIGIO | SIGPOLL (auto)
- SIGPROF | PROF (auto)
- SIGSTOP | STOP (auto)
- SIGSYS | SIGUNUSED | SYS | bad system call (auto)
- SIGTRAP | TRAP | trace trap (auto)
- SIGURG | URG (auto)
- SIGVTALRM | VTALRM | virtual alarm (auto)
- SIGXCPU | XCPU (auto)
- SIGXFSZ | XFSZ (auto)
- SIGTTIN | TTIN (auto)
- SIGTTOU | TTOU (auto)

## Race condition
- SIGLOST (auto)
- SIGPWR | PWR | power failure (auto)
- SIGRTMAX | RTMAX (auto)
- SIGRTMIN | RTMIN (auto)
- SIGDANGER (auto)
- SIGVIRT | VIRT (auto)
- SIGMSG | MSG (auto)
- SIGSAK | secure attention key (auto)

## Heisenbug
- SIGLIBRT | LIBRT (auto)
- SIGTHR | THR (auto)
- SIGWAITING (auto)
- SIGCANCEL (auto)
- SIGJVM1 | JVM1 (auto)
- SIGJVM2 | JVM2 (auto)
- SIGFREEZE (auto)
- SIGTHAW (auto)
- SIGMIGRATE (auto)
- SIGPRE | PRE (auto)
- SIGSOUND (auto)
- SIGRETRACT (auto)
- SIGCPUFAIL | CPUFAIL (auto)
- SIGKAP | KAP (auto)
- SIGGRANT (auto)

## Bit Flip
- SIGLWP | LWP

## Inbox
- SIGPRIO (suggested: heisenbug)
- SIGXRES (suggested: heisenbug)

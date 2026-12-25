# Name a Unix signal
id: unix-signal · domain: os-systems · status: approved
> Any signal name defined in signal.h or signal(7) on a Unix-like system, including platform-specific and real-time signals.

## Off-by-one
- SIGINT | INT (auto)
- SIGSEGV | SEGV | segmentation fault | segfault | segmentation violation | access violation | STATUS ACCESS VIOLATION (auto)
- SIGTERM | TERM (auto)
- SIGKILL | KILL (auto)
- SIGABRT | ABRT | SIGIOT | IOT (auto)

## Works on my machine
- SIGSTKFLT | STKFLT
  note: stack fault on coprocessor: defined, documented, and listed as unused in signal(7). a signal nobody sends, from a player who clearly reads man pages for fun.

## Null pointer exception
- SIGALRM | ALRM (auto)
- SIGCHLD | CHLD | SIGCLD | CLD (auto)
- SIGFPE | FPE | floating point exception (auto)
- SIGTSTP | TSTP (auto)
- SIGWINCH | WINCH | window change (auto)
- SIGQUIT | QUIT (auto)
- SIGUSR1 | USR1 (auto)
- SIGUSR2 | USR2 (auto)
- SIGPIPE | broken pipe | PIPE (auto)
- SIGHUP | HUP | hangup (auto)
- SIGILL | ILL | illegal instruction (auto)
- SIGBUS | BUS | bus error (auto)
- SIGCONT | CONT (auto)
- SIGSTOP | STOP (auto)
- SIGTRAP | TRAP | trace trap (auto)

## Race condition
- SIGLIBRT | LIBRT (auto)

## Heisenbug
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
- SIGEMT | EMT (auto)
- SIGIO | SIGPOLL (auto)
- SIGPROF | PROF (auto)
- SIGSYS | SIGUNUSED | SYS | bad system call (auto)
- SIGURG | URG (auto)
- SIGVTALRM | VTALRM | virtual alarm (auto)
- SIGXCPU | XCPU (auto)
- SIGXFSZ | XFSZ (auto)
- SIGTTIN | TTIN (auto)
- SIGTTOU | TTOU (auto)
- SIGLOST (auto)
- SIGPWR | PWR | power failure (auto)
- SIGRTMAX | RTMAX (auto)
- SIGRTMIN | RTMIN (auto)
- SIGVIRT | VIRT (auto)
- SIGMSG | MSG (auto)
- SIGSAK | secure attention key | SAK (auto)
- SIGINFO (auto)
- SIGLWP | LWP (auto)
- SIGXRES (auto)
- SIGCKPT (auto)
- SIGCKPTEXIT (auto)
- SIGDIL (auto)
- SIGKILLTHR (auto)
- SIGPHOTON (auto)
- SIGPTINTR (auto)
- SIGPTRESCHED (auto)
- SIGRECONFIG (auto)
- SIGSHUTDN (auto)
- SIGWINDOW (auto)
- SIGSELECT (auto)

## Bit Flip
- SIGDANGER
  note: On AIX, the kernel sends SIGDANGER to warn processes that paging space is running low, before it starts killing processes with SIGKILL to free memory.

## Inbox
- SIGAPOLLO (suggested: heisenbug)
- SIGBUFIO (suggested: heisenbug)
- SIGDEADLK (suggested: heisenbug)
- SIGK32 (suggested: heisenbug)
- SIGMTKILL (suggested: heisenbug)
- SIGSNDELAY (suggested: heisenbug)
- SIGTHCONT (suggested: heisenbug)
- SIGTHSTOP (suggested: heisenbug)
- SIGTRACE (suggested: race)
- SIGUME (suggested: heisenbug)

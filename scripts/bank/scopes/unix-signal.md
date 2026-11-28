# Scope: Name a Unix signal
id: unix-signal · by: claude (draft: the owner may veto any line)

A signal is a named, numbered notification that the kernel or another process delivers to a process, on any Unix-like system, current or historical: Linux, macOS, the BSDs, Solaris/illumos, AIX, historical Unix. The answer is the signal's name, such as SIGSEGV, not the condition that raised it, the function that sends it, or the key that triggers it.

## Sub-kinds
- Termination and interrupt: SIGINT (Ctrl-C), SIGTERM, SIGKILL, SIGHUP, SIGQUIT.
- Faults and traps: SIGSEGV, SIGBUS, SIGILL, SIGFPE, SIGTRAP, SIGSYS (bad system call).
- Abnormal exit: SIGABRT (raised by abort()), SIGXCPU and SIGXFSZ (resource limits exceeded).
- Job control: SIGTSTP, SIGTTIN, SIGTTOU, SIGCONT, SIGSTOP.
- Timers and profiling: SIGALRM, SIGVTALRM, SIGPROF.
- Child, pipe and I/O notices: SIGCHLD, SIGPIPE, SIGIO, SIGPOLL, SIGURG, SIGWINCH.
- User-defined: SIGUSR1, SIGUSR2.
- Real-time range: SIGRTMIN, SIGRTMAX (the endpoints; offsets such as SIGRTMIN+3 are instances).
- Historical and platform-specific: SIGEMT and SIGINFO (BSD/SysV), SIGLOST, SIGPWR (Linux, SysV), SIGLWP, SIGWAITING and SIGCANCEL (Solaris), SIGTHR (FreeBSD), SIGSTKFLT (Linux, unused).

## In
- Any Unix-like system, current or historical. A signal from BSD, Solaris or AIX counts as much as one from Linux.
- Signals by their name, with or without the SIG prefix (SEGV, SIGSEGV).
- Plain descriptions of a signal ("segmentation fault", "broken pipe") count as aliases of that signal, not as separate answers.
- Obsolete names the systems' own headers or man pages still define (SIGIOT for SIGABRT counts as that alias).

## Out
- Functions and APIs that send, catch or block signals: kill(), raise(), sigaction(), signal(), pthread_kill(), sigqueue(), sigprocmask(), sigset_t, siginfo_t.
- Commands and shell builtins: kill, pkill, killall, trap.
- Keys that send signals: Ctrl-C, Ctrl-Z and Ctrl-\ name keys, not signals (the signals are SIGINT, SIGTSTP and SIGQUIT).
- Signal numbers and offsets: 9, 15, SIGRTMIN+3.
- Exit statuses and wait macros: exit code 130, 128+n, WIFSIGNALED.
- errno values that are not signals: EINTR, EPIPE, EAGAIN.
- macOS Mach exceptions (EXC_BAD_ACCESS, EXC_CRASH). The kernel may turn them into signals, but they are not Unix signals.
- Windows console events and structured exception codes.
- Names of user-written handler functions.

## Examples
- off-by-one: SIGINT, SIGTERM, SIGKILL, SIGHUP, SIGSEGV
- npe: SIGABRT, SIGPIPE, SIGALRM, SIGWINCH, SIGTSTP
- leak: SIGXCPU, SIGVTALRM, SIGURG, SIGSYS, SIGPOLL
- race: SIGEMT, SIGINFO, SIGLOST, SIGRTMIN, SIGPWR
- heisenbug: SIGWAITING, SIGCANCEL, SIGLWP, SIGTHR, SIGSTKFLT

# Scoring: linux-system-call (Name a Linux system call)

665 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (1%) | 4 | 0 |
| npe | 91 (14%) | 92 | 0 |
| leak | 14 (2%) | 13 | 0 |
| race | 15 (2%) | 15 | 0 |
| heisenbug | 541 (81%) | 541 | 0 |

Same tier as today: 664/665 (100%).

## Off-by-one (4)

read 4.8 [239c 0q 0f 0s 0p], write 4.7 [349c 0q 2f 0s 0p], open 4.7 [290c 0q 6f 0s 0p], fork 4.5 [0c 0q 1f 0s 0p]

## Null pointer exception (91)

close 4.3 [65c 0q 0f 0s 0p], socket 4.0 [0c 0q 7f 0s 0p], mkdir 4.0* [628c 1430q 0f 0s 239p], chmod 4.0* [0c 2519q 0f 0s 280p], kill 4.0 [733c 0q 0f 0s 0p], connect 4.0 [0c 0q 0f 0s 0p], pipe 4.0 [0c 0q 1f 0s 0p], getpid 3.8 [0c 0q 0f 0s 13p], execve 3.7 [642c 6370q 0f 0s 112p], stat 3.6 [382c 1071q 1f 0s 0p], chdir 3.6 [0c 203q 0f 0s 30p], mmap 3.4 [1402c 2061q 0f 0s 592p], time 3.4 [203c 0q 41f 0s 0p], gettimeofday 3.4 [0c 100q 1f 0s 15p], signal 3.3 [0c 0q 0f 0s 0p], select 3.3 [205c 0q 0f 0s 0p], chown 3.2 [443c 942q 0f 0s 78p], execv 3.2 [0c 185q 0f 0s 0p], getuid 3.2 [0c 0q 0f 0s 4p], unlink 3.1 [54c 0q 0f 0s 0p], rename 3.1 [0c 0q 11f 0s 0p], poll 3.1 [60c 0q 0f 0s 0p], access 3.1 [0c 0q 0f 0s 0p], sync 3.0 [185c 0q 0f 0s 0p], chroot 3.0 [2442c 1589q 1f 0s 395p], uname 3.0* [703c 54q 0f 0s 97p], clone 3.0 [0c 0q 2f 0s 0p], symlink 3.0 [0c 4897q 0f 0s 470p], recv 3.0* [0c 670q 2f 0s 0p], send 3.0* [0c 0q 1f 0s 0p], syscall 3.0* [0c 3764q 1f 15s 0p], ioctl 3.0 [950c 760q 0f 0s 107p], lseek 3.0 [0c 84q 0f 0s 5p], getcwd 3.0 [0c 107q 0f 0s 6p], mount 2.9 [0c 0q 0f 0s 0p], alarm 2.9 [0c 0q 0f 0s 0p], bind 2.9 [0c 0q 53f 0s 0p], listen 2.9 [0c 0q 3f 0s 0p], waitpid 2.9 [104c 303q 0f 0s 9p], recvfrom 2.9 [0c 128q 0f 0s 6p], umount 2.8 [0c 90q 0f 0s 28p], accept 2.8 [0c 0q 0f 0s 0p], fsync 2.8 [0c 104q 0f 0s 326p], nice 2.8 [1191c 0q 0f 0s 0p], sendto 2.8 [0c 264q 0f 0s 10p], fstat 2.7 [0c 37q 0f 0s 14p], rmdir 2.7 [164c 154q 1f 0s 35p], setuid 2.7 [0c 539q 0f 0s 194p], dup 2.7 [0c 0q 0f 0s 0p], reboot 2.7 [0c 2229q 0f 0s 0p], setsockopt 2.7 [0c 143q 0f 0s 24p], clock_gettime 2.6 [0c 0q 0f 0s 32p], epoll_wait 2.6 [0c 803q 0f 0s 207p], nanosleep 2.6 [0c 0q 0f 0s 8p], _exit 2.6 [0c 2850q 0f 0s 0p], seteuid 2.6 [0c 0q 0f 0s 0p], readdir 2.6 [0c 304q 0f 0s 29p], dup2 2.5 [0c 316q 0f 0s 16p], getsockopt 2.5 [0c 30q 0f 0s 4p], link 2.5 [25c 0q 0f 0s 0p] ...

## Memory leak (14)

seccomp 1.9 [1778c 113q 0f 0s 286p], futex 1.9 [1127c 109q 0f 0s 0p], unshare 1.8 [0c 51q 0f 0s 83p], getrusage 1.7 [0c 48q 0f 0s 1p], ulimit 1.7 [0c 826q 0f 0s 0p], _sysctl 1.6 [0c 477q 0f 0s 161p], setgid 1.6 [0c 60q 0f 0s 27p], vfork 1.6 [0c 45q 0f 0s 36p], umask 1.5 [1463c 465q 0f 0s 25p], msgrcv 1.1 [0c 35q 0f 0s 2p], sysfs 0.9 [0c 409q 0f 0s 0p], stty 0.9 [0c 248q 0f 0s 0p], memory_ordering 0.2 [0c 783q 0f 0s 1p], xtensa 0.1 [0c 35q 0f 0s 0p]

## Race condition (15)

sigprocmask 1.9 [0c 22q 0f 0s 5p], socketpair 1.9 [0c 22q 0f 0s 5p], setsid 1.9 [0c 21q 1f 0s 13p], fdatasync 1.8 [0c 0q 0f 0s 19p], fallocate 1.8 [0c 18q 0f 0s 15p], mlock 1.7 [0c 4q 0f 0s 47p], setitimer 1.7 [0c 29q 0f 0s 1p], sysinfo 1.6 [0c 26q 0f 0s 15p], signalfd 1.6 [0c 0q 0f 0s 26p], swapon 1.6 [0c 0q 0f 0s 19p], eventfd 1.1 [0c 0q 0f 0s 27p], madvise1 0.9 [0c 0q 0f 0s 46p], userfaultfd 0.7 [0c 0q 0f 0s 23p], uprobe 0.4 [0c 10q 0f 0s 0p], rseq 0.4 [0c 0q 0f 0s 36p]

## Heisenbug (541)

ftruncate 2.0 [0c 0q 0f 0s 8p], syslog 1.9 [0c 0q 0f 0s 0p], getsockname 1.9 [0c 0q 0f 0s 4p], pause 1.9 [0c 0q 2f 0s 0p], bpf 1.9 [0c 0q 0f 0s 0p], getrlimit 1.9 [0c 0q 0f 0s 3p], getpeername 1.8 [0c 0q 0f 0s 0p], readv 1.8 [0c 0q 0f 0s 16p], clock_settime 1.8 [0c 0q 0f 0s 0p], inotify_init 1.8 [0c 0q 0f 0s 0p], writev 1.8 [0c 0q 0f 0s 15p], epoll_create1 1.8 [0c 0q 0f 0s 1p], times 1.8 [0c 0q 1f 0s 0p], fchown 1.8 [0c 0q 0f 0s 1p], tkill 1.8 [0c 0q 0f 0s 0p], setns 1.8 [0c 0q 0f 0s 3p], sched_setaffinity 1.7 [0c 0q 0f 0s 1p], setpgrp 1.7 [0c 0q 1f 0s 1p], pipe2 1.7 [0c 0q 0f 0s 8p], utimes 1.7 [0c 0q 0f 0s 2p], splice 1.7 [126c 0q 0f 0s 0p], exit_group 1.7 [0c 0q 0f 0s 0p], msync 1.7 [0c 0q 1f 0s 12p], getpagesize 1.7 [0c 0q 0f 0s 1p], epoll_pwait 1.7 [0c 0q 0f 0s 1p], shutdown 1.7 [0c 0q 2f 0s 0p], getpgrp 1.7 [0c 0q 0f 0s 1p], stat64 1.7 [0c 0q 0f 0s 1p], getdents 1.7 [0c 0q 0f 0s 6p], setpgid 1.7 [0c 0q 0f 0s 4p], getpriority 1.6 [0c 0q 0f 0s 1p], mmap2 1.6 [0c 0q 0f 0s 0p], brk 1.6 [578c 0q 0f 0s 0p], utime 1.6 [0c 0q 0f 0s 1p], clock_getres 1.6 [0c 0q 0f 0s 2p], inotify_add_watch 1.6 [0c 0q 0f 0s 1p], gettid 1.6 [0c 0q 0f 0s 4p], statx 1.6 [0c 0q 0f 0s 9p], fstat64 1.6 [0c 0q 0f 0s 0p], lchown 1.6 [0c 2q 0f 0s 0p], prctl 1.5 [0c 0q 5f 0s 17p], sendmmsg 1.5 [0c 0q 0f 0s 6p], statfs 1.5 [0c 0q 0f 0s 4p], perf_event_open 1.5 [0c 0q 0f 0s 3p], fchdir 1.5 [0c 0q 0f 0s 0p], prlimit64 1.5 [0c 0q 0f 0s 1p], unlinkat 1.5 [0c 0q 0f 0s 2p], dup3 1.5 [0c 0q 0f 0s 2p], getdomainname 1.5 [0c 0q 0f 0s 0p], shmget 1.5 [0c 0q 0f 0s 2p], getdents64 1.5 [0c 0q 0f 0s 5p], setreuid 1.5 [0c 0q 0f 0s 0p], accept4 1.5 [0c 0q 0f 0s 1p], wait3 1.5 [0c 0q 0f 0s 1p], socketcall 1.4 [0c 0q 0f 0s 2p], shmdt 1.4 [0c 0q 0f 0s 0p], getpgid 1.4 [0c 0q 1f 1s 1p], ipc 1.4 [0c 0q 0f 0s 0p], setegid 1.4 [0c 0q 0f 0s 0p], breakpoint 1.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

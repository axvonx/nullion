# Scoring: linux-errno (Name a Linux errno value)

150 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 45 (30%) | 45 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 103 (69%) | 103 | 0 |

Same tier as today: 150/150 (100%).

## Off-by-one (2)

ENOENT 4.4 [0c 162q 0f 0s 25p], ECONNREFUSED 4.3 [0c 112q 0f 0s 3p]

## Null pointer exception (45)

ENOMEM 4.2 [0c 19q 0f 0s 15p], EINVAL 4.1 [0c 0q 0f 0s 25p], ECONNRESET 4.0 [0c 93q 0f 0s 7p], EPERM 4.0 [0c 0q 0f 0s 9p], EACCES 4.0 [0c 0q 0f 0s 8p], ETIMEDOUT 3.8 [0c 13q 0f 0s 2p], EEXIST 3.7 [0c 0q 0f 0s 3p], EHOSTUNREACH 3.7 [0c 10q 0f 0s 1p], EADDRINUSE 3.6 [0c 0q 0f 0s 4p], EPIPE 3.6 [0c 33q 1f 0s 4p], ENOSPC 3.5 [0c 0q 0f 0s 13p], EBUSY 3.5 [0c 0q 0f 0s 2p], EAGAIN 3.5 [0c 0q 0f 0s 11p], ESRCH 3.4 [0c 0q 0f 0s 2p], EBADF 3.4 [0c 0q 0f 0s 8p], EINTR 3.4 [0c 27q 0f 0s 18p], EIO 3.4 [0c 0q 0f 0s 0p], EFAULT 3.3 [0c 0q 0f 0s 4p], ERANGE 3.0 [0c 0q 0f 0s 0p], ENOTDIR 3.0 [0c 0q 0f 0s 4p], ENODEV 2.9 [0c 0q 0f 0s 0p], ECHILD 2.8 [0c 0q 0f 0s 1p], EMFILE 2.8 [0c 0q 0f 0s 1p], EDOM 2.7 [0c 0q 0f 0s 0p], ENETUNREACH 2.7 [0c 0q 0f 0s 2p], ENOTEMPTY 2.7 [0c 0q 0f 0s 0p], EFBIG 2.7 [0c 0q 0f 0s 0p], EADDRNOTAVAIL 2.7 [0c 0q 0f 0s 0p], EINPROGRESS 2.6 [0c 0q 0f 0s 2p], ENAMETOOLONG 2.6 [0c 0q 0f 0s 2p], ECONNABORTED 2.6 [0c 0q 0f 0s 1p], EHOSTDOWN 2.4 [0c 0q 0f 0s 0p], EISDIR 2.4 [0c 0q 0f 0s 2p], ENOTCONN 2.3 [0c 0q 0f 0s 0p], ENOSYS 2.3 [0c 0q 0f 0s 13p], ECANCELED 2.3 [0c 0q 0f 0s 3p], EALREADY 2.3 [0c 0q 0f 0s 1p], EROFS 2.3 [0c 0q 0f 0s 19p], ENETDOWN 2.2 [0c 0q 0f 0s 0p], EMSGSIZE 2.2 [0c 0q 0f 0s 0p], ENOBUFS 2.1 [0c 0q 0f 0s 0p], EXDEV 2.1 [0c 0q 0f 0s 1p], E2BIG 2.1 [0c 0q 0f 0s 0p], ESOCKTNOSUPPORT 2.1 [0c 0q 0f 0s 0p], EOPNOTSUPP 2.0 [0c 0q 0f 0s 2p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (103)

ENOTSUPP 2.0 [0c 0q 0f 0s 0p], ELOOP 2.0 [0c 0q 0f 0s 0p], EISCONN 1.9 [0c 0q 0f 0s 0p], ENOTSOCK 1.9 [0c 0q 0f 0s 0p], EOVERFLOW 1.9 [0c 0q 0f 0s 1p], ENXIO 1.9 [0c 0q 0f 0s 0p], EDEADLK 1.9 [0c 0q 0f 0s 0p], EPROTONOSUPPORT 1.8 [0c 0q 0f 0s 0p], EPFNOSUPPORT 1.7 [0c 0q 0f 0s 0p], ESTALE 1.7 [0c 0q 0f 0s 0p], ENOPROTOOPT 1.6 [0c 0q 0f 0s 0p], ESHUTDOWN 1.6 [0c 0q 0f 0s 0p], EBADMSG 1.6 [0c 0q 0f 0s 0p], ENOEXEC 1.6 [0c 0q 0f 0s 7p], ENETRESET 1.6 [0c 0q 0f 0s 0p], EREMOTE 1.6 [0c 0q 0f 0s 0p], EAFNOSUPPORT 1.6 [0c 0q 0f 0s 0p], ETIME 1.6 [0c 0q 1f 0s 0p], EPROTO 1.5 [0c 0q 0f 0s 0p], EBADFD 1.5 [0c 0q 0f 0s 1p], EILSEQ 1.5 [0c 0q 0f 0s 1p], EDOTDOT 1.4 [0c 0q 0f 0s 0p], ENONET 1.4 [0c 0q 0f 0s 0p], EPROTOTYPE 1.4 [0c 0q 0f 0s 0p], ETOOMANYREFS 1.3 [0c 0q 0f 0s 0p], EFSCORRUPTED 1.3 [0c 0q 0f 0s 0p], EDQUOT 1.3 [0c 0q 0f 0s 1p], ENFILE 1.3 [0c 0q 0f 0s 0p], ETXTBSY 1.2 [0c 0q 0f 0s 4p], EREMCHG 1.2 [0c 0q 0f 0s 0p], EKEYEXPIRED 1.2 [0c 0q 0f 0s 0p], ERESTARTSYS 1.2 [0c 0q 0f 0s 0p], EBADSLT 1.2 [0c 0q 0f 0s 0p], EREMOTEIO 1.1 [0c 0q 0f 0s 0p], EDESTADDRREQ 1.1 [0c 0q 0f 0s 0p], ECOMM 1.1 [0c 0q 0f 0s 0p], ENOTNAM 1.1 [0c 0q 0f 0s 0p], ESRMNT 1.1 [0c 0q 0f 0s 0p], ENAVAIL 1.1 [0c 0q 0f 0s 0p], EMLINK 1.1 [0c 0q 0f 0s 0p], EISNAM 1.1 [0c 0q 0f 0s 0p], EIDRM 1.1 [0c 0q 0f 0s 0p], ENOMSG 1.1 [0c 0q 0f 0s 0p], ENODATA 1.1 [0c 0q 0f 0s 0p], EPROBE_DEFER 1.1 [0c 0q 0f 0s 0p], EBADTYPE 1.0 [0c 0q 0f 0s 0p], ESPIPE 1.0 [0c 0q 0f 0s 0p], EUNATCH 1.0* [0c 0q 0f 0s 0p], ERFKILL 1.0* [0c 0q 0f 0s 0p], EUSERS 1.0* [0c 0q 0f 0s 0p], ERECALLCONFLICT 1.0 [0c 0q 0f 0s 0p], EKEYREJECTED 1.0 [0c 0q 0f 0s 0p], ENOSTR 1.0 [0c 0q 0f 0s 0p], ELNRNG 0.9 [0c 0q 0f 0s 0p], ENOLCK 0.9 [0c 0q 0f 0s 0p], EKEYREVOKED 0.9 [0c 0q 0f 0s 0p], ENOKEY 0.9 [0c 0q 0f 0s 0p], ERESTART 0.9 [0c 0q 0f 0s 0p], EL3RST 0.8 [0c 0q 0f 0s 0p], EMULTIHOP 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

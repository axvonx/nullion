# Scoring: linux-errno (Name a Linux errno value)

150 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 45 (30%) | 45 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 103 (69%) | 103 | 0 |

Same tier as today: 150/150 (100%).

## Off-by-one (2)

ENOENT 4.4 [0c 162q 0f 0s], ECONNREFUSED 4.3 [0c 112q 0f 0s]

## Null pointer exception (45)

ENOMEM 4.2 [0c 19q 0f 0s], EINVAL 4.1 [0c 0q 0f 0s], ECONNRESET 4.0 [0c 93q 0f 0s], EPERM 4.0 [0c 0q 0f 0s], EACCES 4.0 [0c 0q 0f 0s], ETIMEDOUT 3.8 [0c 13q 0f 0s], EEXIST 3.7 [0c 0q 0f 0s], EHOSTUNREACH 3.7 [0c 10q 0f 0s], EADDRINUSE 3.6 [0c 0q 0f 0s], EPIPE 3.6 [0c 33q 1f 0s], ENOSPC 3.5 [0c 0q 0f 0s], EBUSY 3.5 [0c 0q 0f 0s], EAGAIN 3.5 [0c 0q 0f 0s], ESRCH 3.4 [0c 0q 0f 0s], EBADF 3.4 [0c 0q 0f 0s], EINTR 3.4 [0c 27q 0f 0s], EIO 3.4 [0c 0q 0f 0s], EFAULT 3.3 [0c 0q 0f 0s], ERANGE 3.0 [0c 0q 0f 0s], ENOTDIR 3.0 [0c 0q 0f 0s], ENODEV 2.9 [0c 0q 0f 0s], ECHILD 2.8 [0c 0q 0f 0s], EMFILE 2.8 [0c 0q 0f 0s], EDOM 2.7 [0c 0q 0f 0s], ENETUNREACH 2.7 [0c 0q 0f 0s], ENOTEMPTY 2.7 [0c 0q 0f 0s], EFBIG 2.7 [0c 0q 0f 0s], EADDRNOTAVAIL 2.7 [0c 0q 0f 0s], EINPROGRESS 2.6 [0c 0q 0f 0s], ENAMETOOLONG 2.6 [0c 0q 0f 0s], ECONNABORTED 2.6 [0c 0q 0f 0s], EHOSTDOWN 2.4 [0c 0q 0f 0s], EISDIR 2.4 [0c 0q 0f 0s], ENOTCONN 2.3 [0c 0q 0f 0s], ENOSYS 2.3 [0c 0q 0f 0s], ECANCELED 2.3 [0c 0q 0f 0s], EALREADY 2.3 [0c 0q 0f 0s], EROFS 2.3 [0c 0q 0f 0s], ENETDOWN 2.2 [0c 0q 0f 0s], EMSGSIZE 2.2 [0c 0q 0f 0s], ENOBUFS 2.1 [0c 0q 0f 0s], EXDEV 2.1 [0c 0q 0f 0s], E2BIG 2.1 [0c 0q 0f 0s], ESOCKTNOSUPPORT 2.1 [0c 0q 0f 0s], EOPNOTSUPP 2.0 [0c 0q 0f 0s]

## Memory leak (0)



## Race condition (0)



## Heisenbug (103)

ENOTSUPP 2.0 [0c 0q 0f 0s], ELOOP 2.0 [0c 0q 0f 0s], EISCONN 1.9 [0c 0q 0f 0s], ENOTSOCK 1.9 [0c 0q 0f 0s], EOVERFLOW 1.9 [0c 0q 0f 0s], ENXIO 1.9 [0c 0q 0f 0s], EDEADLK 1.9 [0c 0q 0f 0s], EPROTONOSUPPORT 1.8 [0c 0q 0f 0s], EPFNOSUPPORT 1.7 [0c 0q 0f 0s], ESTALE 1.7 [0c 0q 0f 0s], ENOPROTOOPT 1.6 [0c 0q 0f 0s], ESHUTDOWN 1.6 [0c 0q 0f 0s], EBADMSG 1.6 [0c 0q 0f 0s], ENOEXEC 1.6 [0c 0q 0f 0s], ENETRESET 1.6 [0c 0q 0f 0s], EREMOTE 1.6 [0c 0q 0f 0s], EAFNOSUPPORT 1.6 [0c 0q 0f 0s], ETIME 1.6 [0c 0q 1f 0s], EPROTO 1.5 [0c 0q 0f 0s], EBADFD 1.5 [0c 0q 0f 0s], EILSEQ 1.5 [0c 0q 0f 0s], EDOTDOT 1.4 [0c 0q 0f 0s], ENONET 1.4 [0c 0q 0f 0s], EPROTOTYPE 1.4 [0c 0q 0f 0s], ETOOMANYREFS 1.3 [0c 0q 0f 0s], EFSCORRUPTED 1.3 [0c 0q 0f 0s], EDQUOT 1.3 [0c 0q 0f 0s], ENFILE 1.3 [0c 0q 0f 0s], ETXTBSY 1.2 [0c 0q 0f 0s], EREMCHG 1.2 [0c 0q 0f 0s], EKEYEXPIRED 1.2 [0c 0q 0f 0s], ERESTARTSYS 1.2 [0c 0q 0f 0s], EBADSLT 1.2 [0c 0q 0f 0s], EREMOTEIO 1.1 [0c 0q 0f 0s], EDESTADDRREQ 1.1 [0c 0q 0f 0s], ECOMM 1.1 [0c 0q 0f 0s], ENOTNAM 1.1 [0c 0q 0f 0s], ESRMNT 1.1 [0c 0q 0f 0s], ENAVAIL 1.1 [0c 0q 0f 0s], EMLINK 1.1 [0c 0q 0f 0s], EISNAM 1.1 [0c 0q 0f 0s], EIDRM 1.1 [0c 0q 0f 0s], ENOMSG 1.1 [0c 0q 0f 0s], ENODATA 1.1 [0c 0q 0f 0s], EPROBE_DEFER 1.1 [0c 0q 0f 0s], EBADTYPE 1.0 [0c 0q 0f 0s], ESPIPE 1.0 [0c 0q 0f 0s], EUNATCH 1.0* [0c 0q 0f 0s], ERFKILL 1.0* [0c 0q 0f 0s], EUSERS 1.0* [0c 0q 0f 0s], ERECALLCONFLICT 1.0 [0c 0q 0f 0s], EKEYREJECTED 1.0 [0c 0q 0f 0s], ENOSTR 1.0 [0c 0q 0f 0s], ELNRNG 0.9 [0c 0q 0f 0s], ENOLCK 0.9 [0c 0q 0f 0s], EKEYREVOKED 0.9 [0c 0q 0f 0s], ENOKEY 0.9 [0c 0q 0f 0s], ERESTART 0.9 [0c 0q 0f 0s], EL3RST 0.8 [0c 0q 0f 0s], EMULTIHOP 0.8 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

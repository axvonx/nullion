# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: errno.

## linux-errno

152 candidates; 123 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| EAGAIN ⚠ counts said heisenbug | 17 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| EINVAL ⚠ counts said heisenbug | 36 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| EPERM | 8 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| EFAULT | 6 | 0 | 0 | 0.18 | npe | judge | npe | — |
| EINTR | 5 | 0 | 0 | 0.16 | off-by-one | judge | off-by-one | — |
| EBUSY | 4 | 0 | 0 | 0.15 | npe | judge | npe | — |
| EOPNOTSUPP | 4 | 0 | 0 | 0.15 | npe | judge | npe | — |
| EIO | 3 | 0 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| ENOENT | 3 | 0 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| ENOTTY | 3 | 0 | 0 | 0.13 | leak | judge | leak | — |
| ENOMSG | 3 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| EOVERFLOW | 3 | 0 | 0 | 0.13 | womm | pin | leak | — |
| EBADF | 2 | 0 | 0 | 0.10 | npe | judge | npe | — |
| ENOMEM | 2 | 0 | 0 | 0.10 | off-by-one | judge | off-by-one | — |
| ENOSPC | 2 | 0 | 0 | 0.10 | npe | judge | npe | — |
| EHWPOISON | 2 | 0 | 0 | 0.10 | leak | judge | leak | — |
| ENOBUFS | 2 | 0 | 0 | 0.10 | leak | judge | leak | — |
| ECHILD | 1 | 0 | 0 | 0.06 | npe | judge | npe | — |
| EFBIG | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| ENODEV | 1 | 0 | 0 | 0.06 | npe | judge | npe | — |
| ENXIO | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| ERANGE | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| EBADMSG | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| EKEYREJECTED | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| ENOKEY | 1 | 0 | 0 | 0.06 | leak | judge | leak | — |
| ENOSYS | 1 | 0 | 0 | 0.06 | npe | judge | npe | — |
| ETIMEDOUT | 1 | 0 | 0 | 0.06 | npe | judge | npe | — |
| ENOIOCTLCMD | 1 | 0 | 0 | 0.06 | race | judge | race | — |
| E2BIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EACCES ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| EDOM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EEXIST ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| EISDIR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EMFILE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EMLINK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENFILE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOEXEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOTDIR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EPIPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EROFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ESPIPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ESRCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ETXTBSY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EXDEV ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EADDRINUSE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EADDRNOTAVAIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EADV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EAFNOSUPPORT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EALREADY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EBADE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBADFD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EBADR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBADRQC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBADSLT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBFONT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECANCELED ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ECHRNG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECOMM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECONNABORTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ECONNREFUSED ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ECONNRESET ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EDEADLK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EDESTADDRREQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EDOTDOT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EDQUOT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EFSBADCRC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EFSCORRUPTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EHOSTDOWN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EHOSTUNREACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EIDRM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EILSEQ | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| EINPROGRESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EISCONN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EISNAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EKEYEXPIRED ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EKEYREVOKED ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EL2HLT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EL2NSYNC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EL3HLT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EL3RST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELIBACC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELIBBAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELIBEXEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELIBMAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELIBSCN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELNRNG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELOOP ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EMEDIUMTYPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EMSGSIZE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EMULTIHOP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENAMETOOLONG ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ENAVAIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENETDOWN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENETRESET ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENETUNREACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ENOANO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENOCSI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENODATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOLCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOLINK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENOMEDIUM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENONET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENOPKG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENOPROTOOPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOSR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENOSTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENOTCONN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOTEMPTY ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ENOTNAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENOTRECOVERABLE | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| ENOTSOCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOTUNIQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EOWNERDEAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EPROTO ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EPROTONOSUPPORT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EPROTOTYPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EREMCHG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EREMOTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EREMOTEIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ERESTART ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ESHUTDOWN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ESOCKTNOSUPPORT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ESRMNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ESTALE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ESTRPIPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ETIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EUCLEAN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EUNATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXFULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBADCOOKIE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBADHANDLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBADTYPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EIOCBQUEUED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EJUKEBOX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ENOGRACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ENOPARAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ENOTSUPP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ENOTSYNC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EOPENSTALE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EPROBE_DEFER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ERECALLCONFLICT | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| ERESTARTNOHAND ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ERESTARTNOINTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ERESTARTSYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ERESTART_RESTARTBLOCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ESERVERFAULT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ETOOSMALL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ENOTBLK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EPFNOSUPPORT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ERFKILL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ETOOMANYREFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EUSERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): EAGAIN (counts said heisenbug, now off-by-one), EINVAL (counts said heisenbug, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 18:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-errno.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (ERECALLCONFLICT; EILSEQ, EOVERFLOW, ENOTRECOVERABLE): the owner vets them
- scripts/bank/obvious-draft/linux-errno.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 152, pass B kept 153 of 158 harvested lines |
| obvious coverage | PASS | 33/33 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/linux-errno-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 152/152 answers have a verified link (100%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 152 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 9 | 9 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 30 | 30 |
| Memory leak | 44 | 44 |
| Race condition | 14 | 14 |
| Heisenbug | 51 | 51 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-errno
_Name a Linux errno value_

Works on my machine:
- [ ] EILSEQ
- [ ] EOVERFLOW
- [ ] ESTALE
- [ ] ENOTRECOVERABLE
- [ ] ERESTARTSYS
- [ ] other: 

Bit Flip:
- [ ] EIOCBQUEUED
- [ ] ERESTART_RESTARTBLOCK
- [ ] ERECALLCONFLICT
- [ ] EBADCOOKIE
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 326 |
| harvest | done | 1 |
| filter | done | 73 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 11 |
| obvious | done | 24 |
| recall | done | 36 |
| dupes | done | 0 |
| links | done | 95 |
| precision | done | 22 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-23 04:35 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): EIOCBRETRY.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-errno.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

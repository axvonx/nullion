# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## unix-signal

39 candidates; 19 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SIGINT | 14 | 13 | 4 | 1.00 | off-by-one | counts | off-by-one | — |
| SIGILL | 7 | 5 | 11 | 0.95 | off-by-one | counts | npe | — |
| SIGINFO | 15 | 2 | 0 | 0.60 | womm | pin | race | — |
| SIGKILL | 12 | 0 | 3 | 0.59 | npe | counts | off-by-one | — |
| SIGBUS | 27 | 1 | 0 | 0.45 | leak | counts | npe | — |
| SIGTERM | 4 | 0 | 1 | 0.32 | off-by-one | judge | off-by-one | — |
| SIGSEGV ⚠ counts said heisenbug | 30 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| SIGPIPE | 0 | 0 | 1 | 0.20 | npe | judge | npe | — |
| SIGSYS ⚠ counts said heisenbug | 13 | 0 | 0 | 0.19 | leak | judge (override) | leak | — |
| SIGALRM | 7 | 0 | 0 | 0.15 | npe | judge | npe | — |
| SIGIO | 7 | 0 | 0 | 0.15 | leak | judge | leak | — |
| SIGSTOP | 6 | 0 | 0 | 0.14 | leak | judge | leak | — |
| SIGCONT | 4 | 0 | 0 | 0.12 | leak | judge | leak | — |
| SIGRTMIN | 3 | 0 | 0 | 0.10 | race | judge | race | — |
| SIGTRAP | 2 | 0 | 0 | 0.08 | leak | judge | leak | — |
| SIGCHLD | 1 | 0 | 0 | 0.05 | npe | judge | npe | — |
| SIGFPE | 1 | 0 | 0 | 0.05 | npe | judge | npe | — |
| SIGXCPU | 1 | 0 | 0 | 0.05 | leak | judge | leak | — |
| SIGRTMAX | 1 | 0 | 0 | 0.05 | race | judge | race | — |
| SIGHUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| SIGABRT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SIGTSTP ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SIGWINCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SIGPROF ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIGQUIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SIGURG ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIGUSR1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SIGUSR2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SIGVTALRM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIGXFSZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIGTTIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIGTTOU ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIGLOST ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SIGPWR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SIGEMT | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| SIGSTKFLT | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| SIGLIBRT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIGLWP | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| SIGTHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): SIGSEGV (counts said heisenbug, now off-by-one), SIGSYS (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## unix-signal
_Name a Unix signal_

Works on my machine:
- [ ] SIGSTKFLT
- [ ] SIGEMT
- [ ] SIGINFO
- [ ] other: 

Bit Flip:
- [ ] SIGLIBRT
- [ ] SIGTHR
- [ ] SIGLWP
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 672 |
| harvest | done | 136 |
| filter | done | 58 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 12 |
| obvious | done | 21 |
| recall | failed | 79 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## unix-signal
_Name a Unix signal_

Works on my machine:
- [ ] SIGSTKFLT
- [ ] SIGEMT
- [ ] SIGINFO
- [ ] other: 

Bit Flip:
- [ ] SIGLIBRT
- [ ] SIGTHR
- [ ] SIGLWP
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 672 |
| harvest | done | 136 |
| filter | done | 58 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 12 |
| obvious | done | 21 |
| recall | done | 15 |
| dupes | done | 0 |
| links | failed | 16 |
| precision | pending |  |
| report | pending |  |

## unix-signal
_Name a Unix signal_

Works on my machine:
- [ ] SIGSTKFLT
- [ ] SIGEMT
- [ ] SIGINFO
- [ ] other: 

Bit Flip:
- [ ] SIGLIBRT
- [ ] SIGTHR
- [ ] SIGLWP
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 672 |
| harvest | done | 136 |
| filter | done | 58 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 12 |
| obvious | done | 21 |
| recall | done | 15 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 420 |
| report | pending |  |

## unix-signal
_Name a Unix signal_

Works on my machine:
- [ ] SIGSTKFLT
- [ ] SIGEMT
- [ ] SIGINFO
- [ ] other: 

Bit Flip:
- [ ] SIGLIBRT
- [ ] SIGTHR
- [ ] SIGLWP
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 672 |
| harvest | done | 136 |
| filter | done | 58 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 12 |
| obvious | done | 21 |
| recall | done | 15 |
| dupes | done | 0 |
| links | done | 79 |
| precision | failed | 380 |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: SIGKAP (Not confident it is defined in any Unix signal header or man page, and the rule says to reject when unsure. Cannot confirm from the batch file.), SIGLIBRT (Not confident a signal of this name is defined in illumos/Solaris signal.h or signal(7). Rejected under the strict-when-unsure rule.).

## Pipeline report

Generated 2026-11-28 19:08 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/unix-signal.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (SIGLWP; SIGSTKFLT, SIGEMT, SIGINFO): the owner vets them
- scripts/bank/obvious-draft/unix-signal.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 40, pass B kept 38 of 444 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 57/59 real probe answers playable (97%); 0 Inbox-only, 2 added to the Inbox; misses: SIGPRIO, SIGXRES (design/recall/unix-signal-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 34/56 answers have a verified link (61%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 56 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 13 | 13 |
| Race condition | 8 | 8 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## unix-signal
_Name a Unix signal_

Works on my machine:
- [ ] SIGSTKFLT
- [ ] SIGEMT
- [ ] SIGINFO
- [ ] other: 

Bit Flip:
- [ ] SIGLIBRT
- [ ] SIGTHR
- [ ] SIGLWP
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 672 |
| harvest | done | 136 |
| filter | done | 58 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 12 |
| obvious | done | 21 |
| recall | done | 15 |
| dupes | done | 0 |
| links | done | 79 |
| precision | done | 25 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:15 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): SIGXRES (No source line or article supports it, and I cannot confirm it exists in any Unix-like system's headers or man pages, so I can't treat it as a real signal. Its obscurity would fit the heisenbug tier if it were real.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/unix-signal.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): SIGXRES.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/unix-signal.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/unix-signal.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-22 06:07 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): SIGCKPT, SIGCKPTEXIT.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/unix-signal.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:44 UTC (Sonnet; its 32 unsure to Opus, which answered 22; precision check 6/10, second sample 3/10; below 90%: every accepted line reviewed (4 more, 4 more flagged); flagged (stayed in the Inbox): SIGABND (No source line, and I can't place it in any Unix signal.h or signal(7); likely invented.); SIGKMESS (The source line was recorded as None, and I can't confirm any such signal; AIX has SIGMSG, not this.); SIGERR (No source, and I know of no Unix signal by this name; likely invented.); SIGORE (No source, and I know of no Unix signal by this name; likely invented.); SIGWIND (No source; I can't confirm it as a defined signal.); SIGKSIG (The only source line is 'None'; I can't confirm it exists.); SIGDCE (No source; I can't confirm it as a defined signal.); SIGKSIGSM (The only source line is 'None'; I can't confirm it exists.); SIGIOERR (No source; I don't recognise it as a defined signal.); SIGCPULIM (No source and I can't confirm it exists as a signal; not sure enough to accept.); SIGGFAULT (No source; I can't reliably confirm it exists.); SIGRECOVERY (No source line and I know of no Unix signal by this name. It is unverified model memory.); SIGPHONE (No source line and I can't confirm it in any header or man page. It is unverified model memory.); SIGDUMP (No source names it and I don't recognise it as a signal in any signal.h or signal(7). It looks like a model invention.); SIGKMEM (The only source line reads 'None', so there is no evidence it exists. I don't recognise it as a Unix signal.))

- Accepted into their suggested tiers as (auto), no source names them (9): SIGDIL, SIGKILLTHR, SIGPHOTON, SIGPTINTR, SIGPTRESCHED, SIGRECONFIG, SIGSELECT, SIGSHUTDN, SIGWINDOW.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/unix-signal.md: 0.
- Left for you in the Inbox: 25 (25 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/unix-signal.md: 15.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

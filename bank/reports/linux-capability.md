# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Linux.

## linux-capability

41 candidates; 32 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| CAP_NET_ADMIN | 2 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| CAP_PERFMON | 4 | 0 | 0 | 0.20 | womm | pin | heisenbug | — |
| CAP_SETUID | 2 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| CAP_SYS_ADMIN ⚠ counts said heisenbug | 12 | 0 | 0 | 0.20 | off-by-one | judge (override) | off-by-one | — |
| CAP_SYS_PTRACE | 2 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| CAP_AUDIT_CONTROL | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| CAP_NET_RAW | 1 | 0 | 0 | 0.13 | off-by-one | judge | off-by-one | — |
| CAP_AUDIT_WRITE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_BLOCK_SUSPEND ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAP_BPF | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| CAP_CHECKPOINT_RESTORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAP_CHOWN ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CAP_DAC_OVERRIDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CAP_DAC_READ_SEARCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CAP_FOWNER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CAP_FSETID ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_IPC_LOCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAP_IPC_OWNER ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAP_KILL ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CAP_LEASE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAP_LINUX_IMMUTABLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_MAC_ADMIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAP_MAC_OVERRIDE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAP_MKNOD ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_NET_BIND_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CAP_NET_BROADCAST ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_SETFCAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_SETGID ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CAP_SETPCAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_SYSLOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_SYS_BOOT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_SYS_CHROOT ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_SYS_MODULE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_SYS_NICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CAP_SYS_PACCT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAP_SYS_RAWIO | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| CAP_SYS_RESOURCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CAP_SYS_TIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAP_SYS_TTY_CONFIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CAP_WAKE_ALARM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CAP_AUDIT_READ | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): CAP_SYS_ADMIN (counts said heisenbug, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:45 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-capability.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (CAP_AUDIT_READ; CAP_SYS_RAWIO, CAP_BPF, CAP_PERFMON): the owner vets them
- scripts/bank/obvious-draft/linux-capability.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 41, pass B kept 41 of 740 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | 41/41 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/linux-capability-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 41/41 answers have a verified link (100%); prompt link no |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 41 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 10 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 8 | 8 |
| Race condition | 5 | 5 |
| Heisenbug | 2 | 2 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-capability
_Name a Linux capability_

Works on my machine:
- [ ] CAP_SYS_RAWIO
- [ ] CAP_BPF
- [ ] CAP_PERFMON
- [ ] CAP_CHECKPOINT_RESTORE
- [ ] other: 

Bit Flip:
- [ ] CAP_LINUX_IMMUTABLE
- [ ] CAP_SYS_TTY_CONFIG
- [ ] CAP_AUDIT_READ
- [ ] CAP_SYS_PACCT
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 5 |
| obvious | done | 12 |
| recall | done | 30 |
| dupes | done | 0 |
| links | done | 10 |
| precision | done | 14 |
| report | running |  |

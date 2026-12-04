# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: sysctl, /proc/sys.

## linux-sysctl-key

33 candidates; 19 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| vm.swappiness | 6 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| kernel.panic | 7 | 0 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| kernel.sysrq | 10 | 0 | 0 | 0.20 | womm | pin | leak | — |
| kernel.softlockup_panic | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| vm.min_unmapped_ratio | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| vm.min_slab_ratio | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| vm.lowmem_reserve_ratio | 2 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| kernel.hung_task_panic | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| net.core.optmem_max | 1 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| net.core.rmem_max | 1 | 0 | 0 | 0.07 | npe | judge | npe | — |
| net.core.wmem_max | 1 | 0 | 0 | 0.07 | npe | judge | npe | — |
| kernel.pid_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| kernel.hardlockup_panic | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| kernel.sched_util_clamp_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vm.dirty_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vm.dirty_background_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vm.overcommit_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net.ipv4.ip_forward ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| net.ipv4.tcp_syncookies ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net.ipv4.tcp_fastopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net.ipv4.tcp_challenge_ack_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.ipv4.tcp_pacing_ss_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.ipv4.tcp_pacing_ca_ratio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.netfilter.nf_conntrack_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kernel.core_pipe_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kernel.core_file_note_size_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kernel.oops_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kernel.unknown_nmi_panic | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| kernel.kexec_load_limit_panic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.core.skb_defer_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.netfilter.nf_conntrack_expect_max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| net.ipv4.vs.sync_qlen_max | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| fs.file-max ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## linux-sysctl-key
_Name a Linux sysctl key_

Works on my machine:
- [ ] kernel.hung_task_panic
- [ ] kernel.hardlockup_panic
- [ ] kernel.sched_util_clamp_max
- [ ] net.ipv4.tcp_syncookies
- [ ] kernel.sysrq
- [ ] net.ipv4.tcp_fastopen
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.oops_limit
- [ ] kernel.core_file_note_size_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.core_pipe_limit
- [ ] other: 

Bit Flip:
- [ ] net.ipv4.tcp_pacing_ss_ratio
- [ ] vm.lowmem_reserve_ratio
- [ ] net.core.optmem_max
- [ ] vm.min_slab_ratio
- [ ] net.ipv4.tcp_pacing_ca_ratio
- [ ] vm.min_unmapped_ratio
- [ ] kernel.core_pipe_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.core_file_note_size_limit
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 11 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| obvious | done | 14 |
| recall | failed | 63 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-sysctl-key.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (net.ipv4.vs.sync_qlen_max; kernel.sysrq, kernel.hardlockup_panic, kernel.unknown_nmi_panic): the owner vets them
- scripts/bank/obvious-draft/linux-sysctl-key.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 32, pass B kept 32 of 2060 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/linux-sysctl-key-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 76/80 answers have a verified link (95%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 80 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 17 | 17 |
| Race condition | 13 | 13 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-sysctl-key
_Name a Linux sysctl key_

Works on my machine:
- [ ] kernel.hung_task_panic
- [ ] kernel.hardlockup_panic
- [ ] kernel.sched_util_clamp_max
- [ ] net.ipv4.tcp_syncookies
- [ ] kernel.sysrq
- [ ] net.ipv4.tcp_fastopen
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.oops_limit
- [ ] kernel.core_file_note_size_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.core_pipe_limit
- [ ] other: 

Bit Flip:
- [ ] net.ipv4.tcp_pacing_ss_ratio
- [ ] vm.lowmem_reserve_ratio
- [ ] net.core.optmem_max
- [ ] vm.min_slab_ratio
- [ ] net.ipv4.tcp_pacing_ca_ratio
- [ ] vm.min_unmapped_ratio
- [ ] kernel.core_pipe_limit
- [ ] kernel.unknown_nmi_panic
- [ ] kernel.kexec_load_limit_panic
- [ ] kernel.core_file_note_size_limit
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 11 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| obvious | done | 14 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 42 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:12 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): kernel.ctrl-alt-del.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-sysctl-key.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

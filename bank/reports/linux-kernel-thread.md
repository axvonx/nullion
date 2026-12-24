# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: kernel, Linux.

## linux-kernel-thread

26 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| watchdog | 126 | 0 | 3 | 0.20 | womm | pin | npe | — |
| migration ⚠ counts said heisenbug | 95 | 33 | 116 | 0.20 | npe | judge (override) | npe | — |
| kdamond | 110 | 0 | 0 | 0.20 | heisenbug | counts | race | — |
| kworker ⚠ counts said heisenbug | 13 | 0 | 0 | 0.12 | off-by-one | judge (override) | off-by-one | — |
| khugepaged | 12 | 0 | 0 | 0.11 | womm | pin | off-by-one | — |
| jbd2 ⚠ counts said heisenbug | 10 | 0 | 0 | 0.11 | leak | judge (override) | leak | — |
| rcu_sched | 7 | 0 | 0 | 0.09 | race | judge | race | — |
| kswapd | 5 | 0 | 0 | 0.08 | off-by-one | judge | off-by-one | — |
| ksmd | 4 | 0 | 0 | 0.07 | race | judge | race | — |
| rcu_preempt | 3 | 0 | 0 | 0.06 | npe | judge | npe | — |
| kthreadd | 1 | 0 | 0 | 0.03 | off-by-one | judge | off-by-one | — |
| kcompactd | 1 | 0 | 0 | 0.03 | npe | judge | npe | — |
| bdflush | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| ksoftirqd ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| kblockd ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| khungtaskd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| oom_reaper ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kauditd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kdevtmpfs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kthrotld ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kcryptd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kjournald ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pdflush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kupdated ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kintegrityd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kpsmoused | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): kworker (counts said heisenbug, now off-by-one), migration (counts said heisenbug, now npe), jbd2 (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## linux-kernel-thread
_Name a Linux kernel thread_

Works on my machine:
- [ ] watchdog
- [ ] khugepaged
- [ ] kthreadd
- [ ] oom_reaper
- [ ] kdamond
- [ ] other: 

Bit Flip:
- [ ] khugepaged
- [ ] watchdog
- [ ] kpsmoused
- [ ] kupdated
- [ ] bdflush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 12 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 9 |
| obvious | done | 25 |
| recall | failed | 118 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 03:06 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/linux-kernel-thread.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (kpsmoused; khugepaged, watchdog): the owner vets them
- scripts/bank/obvious-draft/linux-kernel-thread.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 2, pass B kept 26 of 692 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: rcu_bh (design/recall/linux-kernel-thread-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 36/59 answers have a verified link (61%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 5 | 5 |
| Race condition | 16 | 16 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-kernel-thread
_Name a Linux kernel thread_

Works on my machine:
- [ ] watchdog
- [ ] khugepaged
- [ ] kthreadd
- [ ] oom_reaper
- [ ] kdamond
- [ ] other: 

Bit Flip:
- [ ] khugepaged
- [ ] watchdog
- [ ] kpsmoused
- [ ] kupdated
- [ ] bdflush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 51 |
| harvest | done | 12 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 9 |
| obvious | done | 25 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 27 |
| precision | done | 30 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:15 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): rcu_bh.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-kernel-thread.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:51 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-kernel-thread.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:59 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-thread.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:36 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): bdi-default, hwrng, jfsSync, kapmd, kipmi, kmmpd, knodemgrd, krfcommd, kseriod, kstopmachine, ktimersoftd, rcub, rcuc, rpciod, scsi_eh.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-thread.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:36 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (45): ata_sff, bcache_allocator, bcache_gc, cifsd, dmcrypt_write, edac-poller, f2fs_discard, f2fs_gc, hwlatd, ipv6_addrconf, jffs2_gcd_mtd, kacpi_hotplug, kacpi_notify, kaluad, kbnepd, kflushd, khidpd, khpsbpkt, khvcd, kirqd, kmpath_handlerd, kondemand, kpktgend, krdsd, kreclaimd, kslowd, ksnapd, kstrp, kvm-irqfd-cleanup, kvm-nx-lpage-recovery, kvm-pit, mmcqd, napi, nfsiod, nvme-wq, pccardd, psimon, sugov, sync_supers, ubi_bgt, usb-storage, vhost, xen-balloon, xenbus, xenwatch.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-kernel-thread.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

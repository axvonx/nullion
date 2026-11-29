# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: trace, tracing.

## linux-tracing-tool

22 candidates; 4 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| function | 274 | 224 | 2325 | 1.00 | off-by-one | counts | npe | — |
| trace events ⚠ counts said off-by-one | 318 | 7 | 18 | 1.00 | leak | judge (override) | leak | — |
| branch ⚠ counts said off-by-one | 14 | 32 | 406 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| function_graph | 16 | 0 | 5 | 0.38 | leak | counts | leak | — |
| wakeup | 72 | 0 | 1 | 0.29 | race | counts | race | — |
| timerlat | 26 | 1 | 0 | 0.29 | race | counts | race | — |
| user_events | 10 | 0 | 1 | 0.21 | heisenbug | counts | race | — |
| osnoise | 16 | 0 | 0 | 0.13 | heisenbug | counts | race | — |
| fprobe | 11 | 0 | 0 | 0.12 | heisenbug | counts | race | — |
| irqsoff | 11 | 0 | 0 | 0.12 | heisenbug | counts | race | — |
| eprobes | 10 | 0 | 0 | 0.11 | heisenbug | counts | heisenbug | — |
| hwlat | 10 | 0 | 0 | 0.11 | heisenbug | counts | race | — |
| boot-time tracing | 9 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Intel Trace Hub | 8 | 0 | 0 | 0.10 | race | judge | race | — |
| mmiotrace | 7 | 0 | 0 | 0.10 | race | judge | race | — |
| blk | 7 | 0 | 0 | 0.10 | race | judge | race | — |
| preemptoff | 6 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| wakeup_rt | 5 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| preemptirqsoff | 3 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| reset-trace | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| wakeup_dl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reset-ftrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): branch (counts said off-by-one, now heisenbug), trace events (counts said off-by-one, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: apitrace, argdist, auditd, bashreadline, bcc, bindsnoop, biolatency, biolatpcts, biopattern, biosnoop, biostacks, biotop, bitesize, blktrace, bpflist, bpftrace, btrfsdist, btrfsslower, cachestat, cachetop, capable, cobjnew, compactsnoop, cpudist, cpuunclaimed, cpuwalk, criticalstat, dbslower, dbstat, dcsnoop, dcstat, deadlock, dirtop, drsnoop, dtrace, ebpf, execsnoop, exitsnoop, ext4dist, ext4slower, f2fsslower, fatrace, filegone, filelife, fileslower, filetop, ftrace, funccount, funcgraph, funcinterval, funclatency, funcslower, functrace, gethostlatency, gprof, hardirqs, iolatency, iosnoop, javacalls, javaflow, javagc, javaobjnew, javastat, javathreads, kernelshark, killsnoop, klockstat, kprobe, kprobes, ktap, kvmexit, llcstat, loads, ltrace, lttng, mdflush, memleak, mountsnoop, mysqld_qslower, naptime, netqtop, nfsdist, nfsslower, nodegc, nodestat, numasched, offcputime, offwaketime, oomkill, opensnoop, oprofile, perf, perf-stat-hist, perfetto, perlcalls, perlflow, perlstat, phpcalls, phpflow, phpstat, pidpersec, ply, ppchcalls, profile, pwru, pythoncalls, pythonflow, pythongc, pythonstat, rdmaucma, readahead, retsnoop, rr, rubycalls, rubyflow, rubygc, rubyobjnew, rubystat, runqlat, runqlen, runqslower, setuids, shmsnoop, slabratetop, sofdsnoop, softirqs, softirqslower, solisten, ssllatency, sslsniff, sslsnoop, stackcount, stacksnoop, statsnoop, strace, swapin, syncsnoop, syscount, sysdig, systemtap, tclcalls, tclflow, tclobjnew, tclstat, tcpaccept, tcpcong, tcpconnect, tcpconnlat, tcpdrop, tcpdump, tcplife, tcpretrans, tcprtt, tcpstates, tcpsubnet, tcpsynbl, tcptop, tcptracer, threadsnoop, tplist, tpoint, trace, trace-cmd, tracee, tracepoints, ttysnoop, uftrace, undump, uprobe, uprobes, valgrind, vfscount, vfsstat, virtiostat, wakeuptime, wqlat, writeback, xfsdist, xfsslower, zfsdist, zfsslower

## linux-tracing-tool
_Name a Linux tracing tool_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 2 |
| harvest | done | 2 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 41 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## linux-tracing-tool
_Name a Linux tracing tool_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 2 |
| harvest | done | 2 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: kprobe (Singular inflection of 'kprobes', which is already kept, so it is an alias rather than a new entry under the membership rule. Tier matches kprobes.).

## Pipeline report

Generated 2026-11-29 18:54 UTC by scripts/bank/pipeline.py. Status stays `approved`: approval is the owner's call.

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 22, pass B kept 20 of 386 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | 58/60 real probe answers playable (97%); 2 Inbox-only, 0 added to the Inbox; misses: CTF, Perfetto trace processor (design/recall/linux-tracing-tool-probe.md) |
| duplicates | WARN | 2 likely duplicate pairs: 'kprobes' duplicates 'kprobe'; 'uprobes' duplicates 'uprobe' |
| link coverage | PASS | 183/205 answers have a verified link (89%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 205 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 3 | 3 |
| Race condition | 9 | 9 |
| Heisenbug | 171 | 171 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## linux-tracing-tool
_Name a Linux tracing tool_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 2 |
| harvest | done | 2 |
| filter | done | 52 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 1 |
| obvious | done | 0 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 39 |
| precision | done | 13 |
| report | running |  |

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: trace, tracing.

## linux-tracing-tool

6 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| perf trace | 3 | 0 | 0 | 0.20 | npe | judge | npe | — |
| perf probe | 2 | 0 | 0 | 0.20 | leak | judge | leak | — |
| hisi-ptt | 7 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| perf sched ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| perf lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cthreads ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: apitrace, argdist, auditd, bashreadline, bcc, bindsnoop, biolatency, biolatpcts, biopattern, biosnoop, biostacks, biotop, bitesize, blk, blktrace, boot-time tracing, bpflist, bpftrace, branch, btrfsdist, btrfsslower, cachestat, cachetop, capable, cobjnew, compactsnoop, coresight, cpudist, cpuunclaimed, cpuwalk, criticalstat, dbslower, dbstat, dcsnoop, dcstat, deadlock, dirtop, drsnoop, dtrace, ebpf, eprobes, execsnoop, exitsnoop, ext4dist, ext4slower, f2fsslower, filegone, filelife, fileslower, filetop, fprobe, ftrace, funccount, funcinterval, funclatency, funcslower, function, function_graph, functrace, gethostlatency, gprof, hardirqs, hwlat, intel pt, intel trace hub, iolatency, iosnoop, irqsoff, javacalls, javaflow, javagc, javaobjnew, javastat, javathreads, kernelshark, killsnoop, klockstat, kprobes, kretprobes, ktap, kvmexit, llcstat, loads, ltrace, lttng, lttng-ust, mdflush, memleak, mmiotrace, mountsnoop, mysqld_qslower, naptime, netqtop, nfsdist, nfsslower, nodegc, nodestat, numasched, offcputime, offwaketime, oomkill, opensnoop, oprofile, osnoise, perf, perf-stat-hist, perf-tools, perfetto, perlcalls, perlflow, perlstat, phpcalls, phpflow, phpstat, pidpersec, ply, ppchcalls, preemptirqsoff, preemptoff, profile, pwru, pythoncalls, pythonflow, pythongc, pythonstat, rdmaucma, readahead, reset-trace, retsnoop, rr, rtla, rubycalls, rubyflow, rubygc, rubyobjnew, rubystat, runqlat, runqlen, runqslower, setuids, shmsnoop, slabratetop, sofdsnoop, softirqs, softirqslower, solisten, ssllatency, sslsniff, sslsnoop, stackcount, stacksnoop, statsnoop, strace, swapin, syncsnoop, syscount, sysdig, systemtap, tclcalls, tclflow, tclobjnew, tclstat, tcpaccept, tcpcong, tcpconnect, tcpconnlat, tcpdrop, tcpdump, tcplife, tcpretrans, tcprtt, tcpstates, tcpsubnet, tcpsynbl, tcptop, tcptracer, threadsnoop, timerlat, tplist, tpoint, trace, trace compass, trace events, trace-cmd, tracee, tracepoints, ttysnoop, uftrace, undump, uprobes, user_events, valgrind, vfscount, vfsstat, virtiostat, wakeup, wakeup_dl, wakeup_rt, wakeuptime, wqlat, writeback, xfsdist, xfsslower, zfsdist, zfsslower

## Re-source report

2026-11-30 16:39 UTC, scripts/bank/resource.py (pipeline v1, 32f8b51+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 205 -> 205 (0 added). Scope: existing.
- Head recall (probe of 58): 55 -> 55 playable. Still missed (no source names them; add by hand if they belong): CTF, babeltrace, Hotspot.
- Precision on added answers: nothing added.
- Sources added to the plan: torvalds/linux/kernel/trace, torvalds/linux/tools/perf; scope Main sources written: iovisor/bcc/tools, torvalds/linux/kernel/trace, torvalds/linux/tools/perf, torvalds/linux/Documentation/trace, bpftrace/bpftrace/tools. Note: owner fix after a failed precision gate: bcc tools listing excludes *_example files.
- Cost: 10 calls, 44,688 tokens in, 49,816 out; 202 s wall (memory 47s, sources 12s, pipeline 78s, names 43s, precision 22s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (1): CTF.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 0.
- Left for you in the Inbox: 2.

### 2026-12-01 03:15 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

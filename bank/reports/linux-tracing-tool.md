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

### 2026-12-07 02:20 UTC (Sonnet; precision check 6/10, second sample 1/1; flagged (stayed in the Inbox): trace_printk (It is a kernel function/macro for writing to the trace buffer, not a tool or facility kind; functions and macros never count. The doc title 'Using trace_printk' is a fragment.); kmem trace events (A generic event group (kmem subsystem of trace events), not a separately named tool; falls under trace events. Alias/instance, not a new entry.); power trace events (A subsystem group of trace events, not a separate named kind; falls under trace events. Instance, not a new entry.); ptrace (ptrace is a system call (API) used by strace/gdb, not itself a tracing tool; functions and API calls never count. Out per rules.))

- Accepted into their suggested tiers as (auto), no source names them (7): Perfetto trace processor, fatrace, Linux Trace Toolkit, LatencyTOP, mtrace, Kernel markers, rtla hwnoise.
- Folded into an existing answer as an alias (9): Event Tracing -> trace events, perf ftrace -> perf, rtla timerlat -> timerlat, rtla timerlat-top -> timerlat, rtla timerlat-hist -> timerlat, rtla osnoise-hist -> osnoise, rtla osnoise -> osnoise, rtla osnoise-top -> osnoise, CoreSight perf -> CoreSight.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 8.
- Left for you in the Inbox: 24 (24 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 4/6; flagged (stayed in the Inbox): rv-mon (Not a recognised name; runtime verification monitors are named individually (wwnr, sched), and rv is the tool; unsure it exists.); trace_printk (A kernel function/macro for writing to the trace buffer, not a tool or tracer; functions and macros never count.))

- Accepted into their suggested tiers as (auto), no source names them (4): System Trace Module, ptrace, HiSilicon PCIe Tune and Trace (PTT), usbmon.
- Folded into an existing answer as an alias (2): kmem trace events -> trace events, power trace events -> trace events.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 1.
- Left for you in the Inbox: 18 (18 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:24 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): trace_printk (trace_printk is a kernel function/macro for writing to the trace buffer, not a tool, tracer or facility; functions and macros never count. 'Using trace_printk' is a doc page title.))

- Accepted into their suggested tiers as (auto), no source names them (1): USDT.
- Folded into an existing answer as an alias (7): ftrace function graph tracer -> function_graph, Fprobe-based Event Tracing -> fprobe, Function Tracer -> function, Hardware Latency Detector -> hwlat, Kprobe-based Event Tracing -> kprobes, Linux kernel tracepoints -> tracepoints, function graph tracer -> function_graph.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 11.
- Left for you in the Inbox: 34 (33 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): trace_printk (trace_printk is a kernel function/macro for writing to the trace buffer, not a named tool or tracer; the 'Using trace_printk' doc page title is a prose fragment. Functions and macros never count.))

- Accepted into their suggested tiers as (auto), no source names them (1): DProbes.
- Folded into an existing answer as an alias (1): dynamic ftrace -> ftrace.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 1.
- Left for you in the Inbox: 32 (31 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:00 UTC (Sonnet; its 18 unsure to Opus, which answered 18; precision check 1/10, second sample 8/10; below 90%: every accepted line reviewed (2 more, 0 more flagged); flagged (stayed in the Inbox): Hardware Trace Macro (IBM POWER hardware trace unit; a hardware block and not a Linux tracing tool, with no evidence.); RV wip monitor (Kernel runtime-verification monitor (wip = wakeup in preemptive) checks a model; not a tracing tool itself, a specific monitor instance.); Systrace (Android-oriented trace tool built on ftrace/atrace; it is superseded by Perfetto and the Wikipedia article is likely an Android tool, not Linux-specific. Borderline, but unsure it fits the Linux scope.); CoreSight Embedded Cross Trigger (A CoreSight cross-trigger hardware mechanism for debug halting, not a tracing tool; listed in kernel docs but only a component of CoreSight.); CoreSight TPDA (A single CoreSight component (trace performance monitoring and diagnostics aggregator) driver, not a named tool; kept from memory only.); SystemTap lwtools (Brendan Gregg's list mentions systemtap-lwtools, a small SystemTap-related toolset; obscure and part of SystemTap, not clearly a distinct named tracer.); S390 Debug Feature (s390 kernel debug logging facility (s390dbf); not clearly an execution tracer, and no source evidence.); trace_printk (A kernel function/macro for writing to the trace buffer; functions and API calls never count.); ETMv4 (An ARM CoreSight Embedded Trace Macrocell version; a hardware component, a variant of CoreSight ETM, with no source.); stm_console (System Trace Module source driver (stm_console) that writes printk output to STM; a driver/module, not a tracing tool by itself; weak, though listed in kernel trace docs. Treated as a component, not a named tracer.); DTraceToolkit (A collection of DTrace scripts for Solaris/BSD, not a Linux tracing tool; the Gregg page mentions it only as a comparison.))

- Accepted into their suggested tiers as (auto), no source names them (11): RV wwnr monitor, stm_ftrace, Trace Buffer Extension (TRBE), Trace Performance Monitoring and Diagnostics Monitor (TPDM), Runtime Verification, Dispatch Trace Log, ACPICA Trace Facility, ftrace histogram triggers, CoreSight System Configuration Manager, System Trace Module (STM), relayfs.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 6.
- Left for you in the Inbox: 14 (13 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:38 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 7/10, second sample 8/10; below 90%: every accepted line reviewed (1 more, 0 more flagged); flagged (stayed in the Inbox): Last Branch Record (LBR is a CPU hardware register feature that holds recent branches, not a named tracing tool; perf uses it for sampling. A hardware feature, not a Linux tracing tool.); perf script (A subcommand of perf, so an alias of perf rather than its own entry.); SystemTap lwtools (systemtap-lwtools is a package of lightweight SystemTap helper scripts, a variant of SystemTap rather than its own tool; too obscure and an alias of SystemTap.); Pernosco (Pernosco is a cloud debugger built on rr recordings; a debugging service, not itself a Linux tracing tool by the scope's debugger exclusion.); perf trace (A subcommand of perf (strace-like), not a separate entry; alias of perf, which is already an answer.))

- Accepted into their suggested tiers as (auto), no source names them (16): trace_printk, Systrace, ETMv4, DTraceToolkit, Arm ETE, Babeltrace, Branch Trace Store, Inspektor Gadget, LLVM XRay, LTTng Analyses, Undo LiveRecorder, hist triggers, jprobes, kubectl-trace, latrace, synthetic events.
- Folded into an existing answer as an alias (3): Perfetto UI -> Perfetto, raw tracepoints -> tracepoints, uretprobes -> uprobes.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 2.
- Left for you in the Inbox: 13 (12 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:39 UTC (Sonnet; its 27 unsure to Opus, which answered 24; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): VOGL (VOGL is Valve's OpenGL debugger and tracer, and the Wikipedia article confirms it exists. It captures OpenGL API call traces and works as a graphics debugger, so it is out of scope for execution tracing.); fentry (fentry is a BPF program attach type (BPF trampoline) rather than a standalone tracing tool. The scope names probe mechanisms such as kprobes and fprobe, but fentry is a BPF hook mechanism. It is better treated as an alias or part of eBPF and counts as an API-level attach point.); GFXReconstruct (GFXReconstruct captures and replays Vulkan API calls for graphics debugging. It records API traces rather than kernel or user-space execution traces, so it is a neighbouring domain and out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (33): Pernosco, perf trace, EZTrace, FunctionTrace, GPUVis, Intel Trace Analyzer and Collector, Java Flight Recorder, Jumpshot, LTTV, LTTng Scope, NVIDIA Nsight Systems, OTF2, Omnitrace, OpenCSD, ROCTracer, TAU, Traceshark, Tracy, VampirTrace, ViTE, dotnet-trace, go tool trace, ipftrace2, latency-collector, libipt, lurk, simple-pt, sotruss, tracexec, HUATUO, Kindling, Retis, wachy.
- Folded into an existing answer as an alias (2): perf script -> perf, ETM -> CoreSight.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 27.
- Left for you in the Inbox: 17 (16 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): rv-mon -> Runtime Verification, BCC (BPF Compiler Collection) -> BCC, Trace performance monitoring and diagnostics monitor -> Trace Performance Monitoring and Diagnostics Monitor (TPDM), rocprofiler-systems -> Omnitrace.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/linux-tracing-tool.md: 10.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scope: Name a Linux tracing tool
id: linux-tracing-tool · by: claude (2026-11-29, written after the category was approved: the owner may veto any line)

A Linux tracing tool is a named program, kernel facility or tracer whose documented purpose is recording or analysing execution traces of the kernel or of user-space programs on Linux: the toolkits and front-ends people run, the kernel's own named tracers and probe mechanisms, the named tools that ship with bcc, bpftrace and perf-tools, user-space call tracers, and the viewers that read traces.

## Sub-kinds
- toolkits and front-ends: perf, ftrace, trace-cmd, LTTng, SystemTap, bpftrace, BCC, sysdig, Perfetto, rtla
- ftrace's built-in tracers (named by `current_tracer`): function, function_graph, mmiotrace, hwlat, osnoise, timerlat, irqsoff, preemptoff, wakeup, wakeup_rt, blk
- probe and event mechanisms: kprobes, uprobes, tracepoints, fprobe, eprobes, user_events, trace events
- named bcc, bpftrace and perf-tools tools: execsnoop, opensnoop, biolatency, funccount, criticalstat
- user-space tracers: strace, ltrace, uftrace, rr, apitrace
- trace viewers and formats people name: KernelShark, Trace Compass, Perfetto UI, CTF (Common Trace Format)
- hardware tracing exposed on Linux: Intel PT, CoreSight, Intel Trace Hub

## Main sources
- iovisor/bcc/tools: bcc tool scripts (138 names new to the bank)
- torvalds/linux/kernel/trace: kernel probe and event code (59 names new to the bank)
- torvalds/linux/tools/perf: perf source tree lives here (42 names new to the bank)
- torvalds/linux/Documentation/trace: ftrace tracer documentation (21 names new to the bank)
- bpftrace/bpftrace/tools: bpftrace tool scripts (1 names new to the bank)

## In
- Any named tool, tracer or facility above, current or historical (DTrace for Linux, OProfile's tracing mode).
- Each ftrace tracer is its own answer under its `current_tracer` name (mmiotrace, function_graph).
- A named script from bcc, bpftrace or perf-tools counts as a tool (execsnoop), but a generically named one only with its toolkit (bcc `trace`, not "trace").

## Out
(The obvious-answer audit of 2026-11-26 keeps tcpdump, gprof, Valgrind and auditd: players name them for this prompt,
so they are accepted whatever the rules below say. The rules apply to everything else.)
- Pure profilers that sample or count without recording a trace: OProfile in sampling mode, bcc `profile`.
- Packet capture and network analysers: Wireshark (they trace packets, not execution).
- Debuggers: gdb, lldb (rr counts: it records an execution trace to replay).
- Auditing and logging: syslog, journald.
- The nop tracer (it is the absence of one), and generic terms such as tracing. (eBPF counts: it is the kernel tracing facility bcc and bpftrace run on, and the answer most players type.)

## Examples
- off-by-one: strace, perf, ftrace
- npe: bpftrace, ltrace, LTTng, trace-cmd, SystemTap, kprobes
- leak: KernelShark, uftrace, blktrace, function_graph, uprobes
- race: mmiotrace, osnoise, timerlat, rtla, hwlat
- heisenbug: wakeup_dl, preemptirqsoff, the branch tracer, criticalstat

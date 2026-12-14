# Scope: Name a Linux tracing tool
id: linux-tracing-tool · by: claude (2026-11-29, written after the category was approved: the owner may veto any line)
subtitle: Records execution traces, not samples; debuggers, language debuggers, packet sniffers don't count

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
- heaptrack (align 2026-12-14: Records allocation backtraces as a trace on Linux; not a sampling-only profiler.)
- memray (align 2026-12-14: Records every allocation as a trace; fair Linux tracing answer.)
- ROCProfiler (align 2026-12-14: Records HIP/HSA API and GPU kernel dispatch traces on Linux; not sampling-only.)
- Bytehound (align 2026-12-14: Linux-only memory tracer recording allocation events.)
- Vampir (align 2026-12-14: Trace viewer for execution traces, commonly run on Linux.)
- Paraver (align 2026-12-14: Trace viewer and analyser for execution traces; viewers count.)
- Extrae (align 2026-12-14: Generates execution trace files on Linux HPC systems.)
- Scalasca (align 2026-12-14: Analyses execution traces on Linux HPC systems; analysers count.)
- Score-P (align 2026-12-14: Measurement infrastructure that records execution traces on Linux.)
- magic-trace (align 2026-12-14: Intel PT-based execution tracer for Linux; clearly a tracing tool.)
- Palanteer (align 2026-12-14: Records execution traces with instrumentation and viewer; runs on Linux.)
- VizTracer (align 2026-12-14: Python tracer recording execution traces; fair tracing answer.)

## Out
(The obvious-answer audit of 2026-11-26 keeps tcpdump, gprof, Valgrind and auditd: players name them for this prompt,
so they are accepted whatever the rules below say. The rules apply to everything else.)
- Tools that only sample or count and never record a trace of events over time (a pure profiler or a viewer of sampled profiles): OProfile in sampling mode, bcc `profile`, Hotspot; tools that record event traces (heaptrack, memray) are in; language-level debuggers whose tracing is secondary (Xdebug) are out too.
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

## Rulings
- 2026-12-14 · heaptrack is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · memray is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · ROCProfiler is in · by: align (Opus tie-break) · owner may veto
- 2026-12-14 · Bytehound is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Vampir is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Paraver is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Extrae is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Scalasca is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Score-P is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · magic-trace is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Palanteer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · VizTracer is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · the Out line on profiler tests the property, not the label (GitHub #9; was: "Pure profilers that sample or count without recording a trace: OProfile in sampling mode, bcc `profile`.") · by: align (Sonnet, from the hybrids' rulings) · owner may veto (Xdebug clause turned by hand: both rulings kept it out)

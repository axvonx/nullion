# Scope: Name a profiler
id: profiler · by: claude (draft: the owner may veto any line)
source kinds: papers

A tool or named technique that measures where a program spends time, memory, or other resources, on any system: Linux, macOS, the BSDs, Solaris/illumos, Windows, historical Unix, and the research literature on program analysis. Covers sampling and tracing profilers, heap and allocation profilers, and hardware-counter profilers, by program name or project name as people say it (gprof, perf, Valgrind). Counts as a profiler whether it is a standalone program, a built-in or a library, as long as it is named.

## Sub-kinds
- CPU sampling: perf, gprof, OProfile, Intel VTune, Linux eBPF-based profilers such as bpftrace profile probes
- tracing and instrumenting: Tracy, ftrace's function_graph tracer, DTrace, Pin-based tools, Score-P
- heap and allocation: Valgrind's massif and DHAT, heaptrack, jemalloc's heap profiling, Go's pprof heap mode, tcmalloc's heap profiler
- memory-error checking: Valgrind's memcheck, AddressSanitizer's leak checker, Electric Fence
- hardware-counter: likwid, Linux perf stat, Intel PCM, AMD uProf
- language runtime: Python's cProfile and profile modules, Java Flight Recorder, Go's pprof, Node's --prof, Linux's Rust-based flamegraph tooling
- system and kernel-level: Instruments on macOS, Apple's Time Profiler, Linux's SystemTap, Sysprof, Solaris's DTrace-based profilers, AIX's tprof
- visualization and analysis: flame graphs (Brendan Gregg's FlameGraph scripts), KCachegrind, speedscope, Chrome DevTools' profiler, Vampir

## In
- Named profilers: standalone programs, built-in tools, libraries, and project names as people say them (perf, gprof, pprof, cProfile).
- Named profiling techniques or systems from the literature or docs when they have a name (Gprof's call-graph method, the Dapper-style sampling profiler).
- Profilers for any language, platform, or era, including historical Unix tools.

## Out
- Profiler output formats and data files (gmon.out, perf.data, .prof files, the pprof protobuf format).
- Flags, options, and subcommands (perf record, perf top, --prof, -pg).
- Generic terms with no name (sampling profiler, CPU profiler, flame chart) unless a specific named tool is meant.
- Benchmark harnesses and timers (time, hyperfine, Criterion), unless they are primarily profilers.
- Debuggers and tracers that are not profilers (gdb, strace, ltrace), unless a profiling mode is their named identity.
- Monitoring and observability stacks (Prometheus, Grafana, Datadog), and APM products whose main job is request tracing.
- Per-instance or per-run names (a specific report or trace file).

## Examples
- off-by-one: gprof, perf, cProfile, Valgrind, pprof
- npe: massif, heaptrack, DTrace, Instruments, Tracy
- leak: memcheck, jemalloc, Java Flight Recorder, SystemTap, KCachegrind
- race: ftrace, Score-P, Intel VTune, Sysprof, bpftrace
- heisenbug: likwid, Intel PCM, Electric Fence, AIX's tprof, DHAT

# Scope: Name a Linux perf event
id: linux-perf-event · by: claude (draft: the owner may veto any line)

A named event that the Linux perf subsystem counts or traces, as listed by `perf list` and documented in `perf_event_open(2)`, `perf-list(1)` and the kernel's `include/uapi/linux/perf_event.h`, `tools/perf` and `Documentation/`. Covers the generic hardware, cache and software counters, the tracepoints under `/sys/kernel/tracing/events`, and the vendor PMU event names that perf exposes.

## Sub-kinds
- hardware events: cycles, instructions, branch-misses, ref-cycles, bus-cycles, stalled-cycles-backend
- hardware cache events: L1-dcache-loads, LLC-load-misses, dTLB-load-misses, node-store-misses
- software events: task-clock, cpu-clock, page-faults, context-switches, cpu-migrations, alignment-faults, emulation-faults, bpf-output, dummy, cgroup-switches
- tracepoints: sched:sched_switch, sched:sched_migrate_task, block:block_rq_issue, irq:irq_handler_entry
- vendor PMU events: Intel MEM_LOAD_RETIRED.L3_MISS, AMD ex_ret_instr, ARM armv8_pmuv3 events
- uncore and RAPL energy events: power/energy-pkg/, uncore_imc/cas_count_read/
- derived metrics perf prints by name: topdown-retiring, topdown-fe-bound, IPC

## In
- Any event name in `perf list` output, the perf_event_open(2) man page or the uapi header, current or historical.
- Tracepoints named as `subsystem:event`, the way perf and the kernel's tracing docs name them.
- Vendor PMU event names as perf prints them, when a CPU vendor's own documentation names them.

## Out
- Raw event codes such as `r01c4` or `rNNNN`: numbers, not names.
- Perf commands and tools (`perf record`, `perf stat`, `perf top`) and their flags, modifiers (`:u`, `:k`) and groups.
- Probes you define yourself: kprobes, uprobes, `mem:<addr>:rw` breakpoints. They are instances, not kinds.
- The `perf_event_open` syscall, eBPF programs and ftrace, which are APIs and tools rather than events.
- Sysfs paths, PMU device directories and per-CPU instance names (`cpu0`, `uncore_imc_3`).
- Other platforms' event systems: Windows ETW providers and events, macOS kdebug, and BSD hwpmc. Ruled out by analogy with the Windows-services ruling on unix-daemon.

## Examples
- off-by-one: cycles, page-faults, context-switches, instructions, cache-misses
- npe: ref-cycles, stalled-cycles-backend, cpu-migrations, branch-misses, task-clock
- leak: alignment-faults, emulation-faults, bpf-output, dummy, cgroup-switches
- race: mem-loads, node-store-misses, LLC-store-misses, dTLB-load-misses, sched:sched_migrate_task
- heisenbug: bus-cycles, cpu-clock, power/energy-pkg/, uncore_imc/cas_count_read/, topdown-fe-bound

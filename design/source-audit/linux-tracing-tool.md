# Source audit: linux-tracing-tool (Name a Linux tracing tool)

Status approved, 205 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## trace viewers and formats · ~2 in bank · 3 verified missing

Missing: CTF, babeltrace, Hotspot


## toolkits and front-ends · ~12 in bank · 0 verified missing

- ✓ github `torvalds/linux tools/perf`: 46 entries, 3 already in the bank, 42 new, 6% of it already in the tiers. New: Build, CREDITS, MANIFEST, Makefile, bpf skel, builtin, annotate, bench, buildid cache, buildid list
- ✗ wiki `Category:Tracing (software)`: no such category in the local index

## ftrace built-in tracers · ~11 in bank · 0 verified missing

- ✓ local `kernel/linux-src/kernel/trace`: 67 entries, 14 already in the bank, 53 new, 19% of it already in the tiers. New: events hist, btf, sched switch, simple ring buffer, kprobe selftest, power traces, nop, selftest, functions, events filter
- ✓ github `torvalds/linux Documentation/trace`: 36 entries, 15 already in the bank, 21 new, 42% of it already in the tiers. New: debugging, events, events kmem, events landlock, events msr, events nmi, events pci, events pci controller, events power, ftrace design

## probe and event mechanisms · ~8 in bank · 0 verified missing

- ✓ github `torvalds/linux kernel/trace`: 73 entries, 14 already in the bank, 59 new, 18% of it already in the tiers. New: Kconfig, error report traces, fgraph, ftrace internal, kprobe event gen test, pid list, power traces, preemptirq delay test, remote test, remote test events
- ✓ github `torvalds/linux Documentation/trace`: 36 entries, 15 already in the bank, 21 new, 42% of it already in the tiers. New: debugging, events, events kmem, events landlock, events msr, events nmi, events pci, events pci controller, events power, ftrace design

## named bcc, bpftrace and perf-tools tools · ~13 in bank · 0 verified missing

- ✓ github `iovisor/bcc tools`: 271 entries, 133 already in the bank, 138 new, 49% of it already in the tiers. New: CMakeLists, argdist example, bashreadline example, bindsnoop example, biolatency example, biolatpcts example, biopattern example, biosnoop example, biotop example, bitesize example
- ✓ github `bpftrace/bpftrace tools`: 40 entries, 39 already in the bank, 1 new, 98% of it already in the tiers. New: CMakeLists
- ✓ github `brendangregg/perf-tools bin`: 18 entries, 18 already in the bank, 0 new, 100% of it already in the tiers

## user-space tracers · ~6 in bank · 0 verified missing

- ✓ url `https://man7.org/linux/man-pages/man1/strace.1.html`: HTTP 200, 84380 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## hardware tracing · ~3 in bank · 0 verified missing

- ~ github `torvalds/linux drivers/hwtracing/coresight`: 46 entries, 0 already in the bank, 46 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kconfig, catu, cfg afdo, cfg preload, cfg pstop, config, core, cpu debug, ctcu, ctcu core
- ~ github `torvalds/linux drivers/hwtracing/intel_th`: 12 entries, 1 already in the bank, 11 new, 8% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kconfig, acpi, core, debug, gth, msu, msu sink, pci, pci ids, pti
- ~ github `torvalds/linux arch/x86/events/intel`: 14 entries, 0 already in the bank, 14 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: bts, core, cstate, ds, knc, lbr, p4, p6, pt, uncore

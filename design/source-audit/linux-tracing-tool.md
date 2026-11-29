# Source audit: linux-tracing-tool (Name a Linux tracing tool)

Status approved, 207 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## named bcc, bpftrace and perf-tools tools · ~165 in bank · 6 verified missing

Missing: ucalls, uflow, ustat, uobjnew, ugc, ioprofile

- ✓ github `iovisor/bcc tools`: 277 entries, 137 already in the bank, 140 new. New: CMakeLists, argdist example, bashreadline example, bindsnoop example, biolatency example, biolatpcts example, biopattern example, biosnoop example, biotop example, bitesize example
- ✓ github `bpftrace/bpftrace tools`: 41 entries, 39 already in the bank, 2 new. New: CMakeLists, old
- ✓ github `brendangregg/perf-tools bin`: 18 entries, 18 already in the bank, 0 new

## probe and event mechanisms · ~8 in bank · 4 verified missing

Missing: USDT, uretprobes, dynamic events, hist triggers

- ✗ local `kernel/linux-src/Documentation/trace`: no such path under ~/nullion-corpora
- ✓ local `kernel/linux-src/kernel/trace`: 67 entries, 14 already in the bank, 53 new. New: events hist, btf, sched switch, simple ring buffer, kprobe selftest, power traces, nop, selftest, functions, events filter
- ✓ github `torvalds/linux kernel/trace`: 85 entries, 16 already in the bank, 69 new. New: Kconfig, error report traces, fgraph, ftrace internal, kprobe event gen test, pid list, pid list, power traces, preemptirq delay test, remote test

## user-space tracers · ~9 in bank · 4 verified missing

Missing: Pin, DynamoRIO, Frida, mtrace

- ~ github `DynamoRIO/dynamorio clients`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, common, drcachesim, drcov, drcpusim, drdisas, drpoints, standalone
- ✓ local `refs/man-pages-names.txt`: a file (10518 bytes) naming 1 of the missing (mtrace): needs an extract regex to harvest

## hardware tracing exposed on Linux · ~3 in bank · 4 verified missing

Missing: ARM ETM, Arm SPE, Intel LBR, Intel BTS

- ~ github `torvalds/linux drivers/hwtracing`: 5 entries, 2 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: Kconfig, ptt, stm
- ✗ local `kernel/linux-src/arch/x86/events/intel`: no such path under ~/nullion-corpora

## toolkits and front-ends · ~8 in bank · 3 verified missing

Missing: Inspektor Gadget, kubectl-trace, Hotspot

- ✓ url `https://github.com/topics/ebpf`: HTTP 200, 507644 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `kernel/linux-src/tools/perf`: no such path under ~/nullion-corpora
- ~ github `torvalds/linux tools/tracing`: 2 entries, 1 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: latency

## trace viewers and formats · ~3 in bank · 3 verified missing

Missing: Babeltrace, Common Trace Format, Chrome Trace Event Format

- ✓ local `refs/wikipedia-lists/List_of_file_formats.json`: a file (166040 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✗ github `lttng/babeltrace src`: gh api: gh: Not Found (HTTP 404)

## ftrace built-in tracers · ~14 in bank · 0 verified missing

- ✓ local `kernel/linux-src/kernel/trace`: 67 entries, 14 already in the bank, 53 new. New: events hist, btf, sched switch, simple ring buffer, kprobe selftest, power traces, nop, selftest, functions, events filter
- ✓ github `torvalds/linux Documentation/trace`: 39 entries, 16 already in the bank, 23 new. New: debugging, events kmem, events landlock, events msr, events nmi, events pci controller, events pci, events power, events, ftrace design
- ✓ local `refs/linux-ftrace-tracers.txt`: a file (133 bytes) naming 0 of the missing: needs an extract regex to harvest

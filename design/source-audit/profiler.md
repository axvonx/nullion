# Source audit: profiler (Name a profiler)

Status draft, 78 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## memory-error checking · ~8 in bank · 6 verified missing

Missing: Dr. Memory, MemorySanitizer, ThreadSanitizer, UndefinedBehaviorSanitizer, Intel Inspector, Duma

- ✗ local `src/llvm/compiler-rt/lib`: no such path under ~/nullion-corpora
- ~ github `DynamoRIO/drmemory`: 28 entries, 1 already in the bank, 27 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (Dr. Memory). New: .github, .gitmodules, ACKNOWLEDGEMENTS, CMakeLists, CONTRIBUTING, CTestConfig, README, codereview, common, docs
- ✓ url `https://valgrind.org/docs/manual/`: HTTP 200, 6111 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## CPU sampling · ~16 in bank · 5 verified missing

Missing: Pyroscope, Parca, Austin, Google Cloud Profiler, Pyflame

- ~ github `brendangregg/perf-tools`: 19 entries, 0 already in the bank, 19 new (shares almost nothing with the bank: probably not a list of this category). New: bin, deprecated, disk, examples, execsnoop, fs, images, iolatency, iosnoop, kernel
- ✓ url `https://perfwiki.github.io/main/`: HTTP 200, 29266 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ wiki `Category:Profiling (computer programming)`: no such category in the local index

## tracing and instrumenting · ~20 in bank · 5 verified missing

Missing: LTTng, uftrace, ltrace, Perfetto, Intel Trace Analyzer and Collector

- ~ local `kernel/linux-src/kernel/trace`: 67 entries, 2 already in the bank, 65 new (shares almost nothing with the bank: probably not a list of this category). New: events hist, btf, sched switch, simple ring buffer, trace, kprobe selftest, power traces, irqsoff, events, nop
- ✓ github `iovisor/bcc tools`: 277 entries, 4 already in the bank, 273 new. New: CMakeLists, argdist, argdist example, bashreadline, bashreadline example, bindsnoop, bindsnoop example, biolatency, biolatency example, biolatpcts
- ✓ url `https://www.kernel.org/doc/html/latest/trace/index.html`: HTTP 200, 19624 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## heap and allocation · ~9 in bank · 5 verified missing

Missing: tracemalloc, Eclipse Memory Analyzer, Pympler, objgraph, Heapy

- ✓ wiki `Category:Profilers`: 24 entries, 18 already in the bank, 6 new. New: Hardware performance counter, Intel Parallel Studio, Performance Analyzer, Plumbr, Profiling, The Portland Group
- ✗ local `src/cpython/Lib`: no such path under ~/nullion-corpora
- ~ github `gperftools/gperftools src`: 88 entries, 1 already in the bank, 87 new (shares almost nothing with the bank: probably not a list of this category). New: addressmap inl, alloc overlays, base, central freelist, central freelist, check address inl, common, common, config for unittests, debugallocation

## hardware-counter · ~8 in bank · 5 verified missing

Missing: libpfm4, Arm Streamline, NVIDIA Nsight Compute, NVIDIA Nsight Systems, rocprof

- ✗ local `kernel/linux-src/tools/perf`: no such path under ~/nullion-corpora
- ~ github `wcohen/libpfm4`: 14 entries, 0 already in the bank, 14 new (shares almost nothing with the bank: probably not a list of this category). New: .gitignore, COPYING, README, config, debian, docs, examples, include, lib, libpfm
- ✓ url `https://www.kernel.org/doc/html/latest/admin-guide/perf/index.html`: HTTP 200, 15052 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## language runtime · ~12 in bank · 5 verified missing

Missing: YourKit Java Profiler, dotTrace, Java Mission Control, Xdebug, stackprof

- ~ local `src/openjdk`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: LICENSE, configure, Makefile, ADDITIONAL LICENSE INFO, ASSEMBLY EXCEPTION, README, CONTRIBUTING, SECURITY, src
- ~ local `src/cpython`: 12 entries, 0 already in the bank, 12 new (shares almost nothing with the bank: probably not a list of this category). New: install sh, configure, Makefile.pre, LICENSE, configure, config, pyconfig.h, config, Doc, AGENTS
- ~ local `src/rust`: 25 entries, 0 already in the bank, 25 new (shares almost nothing with the bank: probably not a list of this category). New: rust bors, CODE OF CONDUCT, Cargo, LICENSE APACHE, REUSE, typos, RELEASES, rustfmt, triagebot, configure

## system and kernel-level · ~14 in bank · 5 verified missing

Missing: Windows Performance Recorder, sysdig, LTTng, ktap, Xperf

- ~ local `kernel/linux-src/kernel/trace`: 67 entries, 2 already in the bank, 65 new (shares almost nothing with the bank: probably not a list of this category). New: events hist, btf, sched switch, simple ring buffer, trace, kprobe selftest, power traces, irqsoff, events, nop
- ~ local `src/illumos-gate`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: usr
- ~ local `src/xnu`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: bsd

## visualization and analysis · ~12 in bank · 5 verified missing

Missing: Trace Compass, KernelShark, ParaProf, QCachegrind, Perfetto UI

- ✓ wiki `Category:Profilers`: 24 entries, 18 already in the bank, 6 new. New: Hardware performance counter, Intel Parallel Studio, Performance Analyzer, Plumbr, Profiling, The Portland Group
- ✓ github `brendangregg/FlameGraph`: 42 entries, 5 already in the bank, 37 new. New: .travis, aix perf, demos, dev, difffolded, docs, example dtrace stacks, example dtrace, example perf stacks.txt, example perf
- ✓ url `https://ui.perfetto.dev`: HTTP 200, 6805 bytes, naming 1 of the missing (Perfetto UI): needs fetching (fetch-references.py) and an extract

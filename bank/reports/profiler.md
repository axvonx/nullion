# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: profiling.

## profiler

29 candidates; 16 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Instruments | 2 | 46 | 259 | 1.00 | off-by-one | counts | npe | — |
| Pin ⚠ counts said off-by-one | 2 | 14 | 51 | 1.00 | race | judge (override) | race | — |
| perf | 55 | 1 | 10 | 0.75 | npe | counts | off-by-one | — |
| Gprof | 0 | 5 | 3 | 0.63 | off-by-one | judge | off-by-one | — |
| PAPI | 0 | 2 | 4 | 0.51 | heisenbug | judge | heisenbug | — |
| VTune | 0 | 1 | 7 | 0.50 | race | judge | race | — |
| Valgrind | 0 | 0 | 4 | 0.27 | off-by-one | judge | off-by-one | — |
| SystemTap | 1 | 0 | 1 | 0.24 | leak | judge | leak | — |
| Flame graph | 0 | 0 | 2 | 0.18 | npe | judge | npe | — |
| cProfile | 0 | 0 | 1 | 0.12 | off-by-one | judge | off-by-one | — |
| offcputime | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| LatencyTOP | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Bootchart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JProfiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OProfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VisualVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Scalasca ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMD CodeAnalyst | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Arm MAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firefox Profiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| memleak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tcmalloc heap profiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gperftools | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| klockstat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| llcstat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VSTS Profiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AQtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blackfire Profiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DynamoRIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Pin (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## profiler
_Name a profiler_

Works on my machine:
- [ ] LatencyTOP
- [ ] offcputime
- [ ] memleak
- [ ] SystemTap
- [ ] gperftools
- [ ] Pin
- [ ] Scalasca
- [ ] AQtime
- [ ] DynamoRIO
- [ ] other: 

Bit Flip:
- [ ] tcmalloc heap profiler
- [ ] SystemTap
- [ ] LatencyTOP
- [ ] offcputime
- [ ] klockstat
- [ ] llcstat
- [ ] Arm MAP
- [ ] VSTS Profiler
- [ ] AMD CodeAnalyst
- [ ] AQtime
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 25 |
| harvest | done | 18 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 6 |
| obvious | done | 14 |
| recall | failed | 70 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Hotspot (Bare name is ambiguous with the JVM HotSpot, which is not a profiler; not in scope and not clearly a named profiler.).

## Pipeline report

Generated 2026-11-29 07:48 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/profiler.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (AMD CodeAnalyst; LatencyTOP, offcputime, gperftools): the owner vets them
- scripts/bank/obvious-draft/profiler.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 24, pass B kept 28 of 2325 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/profiler-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 41/78 answers have a verified link (53%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 78 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 9 | 9 |
| Race condition | 16 | 16 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## profiler
_Name a profiler_

Works on my machine:
- [ ] LatencyTOP
- [ ] offcputime
- [ ] memleak
- [ ] SystemTap
- [ ] gperftools
- [ ] Pin
- [ ] Scalasca
- [ ] AQtime
- [ ] DynamoRIO
- [ ] other: 

Bit Flip:
- [ ] tcmalloc heap profiler
- [ ] SystemTap
- [ ] LatencyTOP
- [ ] offcputime
- [ ] klockstat
- [ ] llcstat
- [ ] Arm MAP
- [ ] VSTS Profiler
- [ ] AMD CodeAnalyst
- [ ] AQtime
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 25 |
| harvest | done | 18 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 23 |
| merge | done | 6 |
| obvious | done | 14 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 23 |
| precision | done | 16 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:14 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): dotMemory, dotTrace.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/profiler.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): Arthas, CodeAnalyst, DevPartner, GPUView, HWPMC, Intel GPA, LTTng, magic-trace, Omniperf, Oracle Solaris Studio Performance Analyzer, Plumbr, ROCProfiler, samply, Scalene, Superluminal, Unity Profiler, Visual Studio Team System Profiler, Windows Performance Analyzer, Xdebug, Austin, Palanteer, Parca, Parca Agent, pprofile, pycallgraph, pyinstrument, rbspy, VizTracer, yappi.
- Folded into an existing answer as an alias (1): function_graph tracer -> ftrace.
- Rejected to design/inbox-rejected/profiler.md: 2.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): echo-pprof (A Go Echo framework middleware that exposes net/http/pprof endpoints; a plain binding of pprof, not its own profiler. Alias of pprof.))

- Accepted into their suggested tiers as (auto), no source names them (21): Chrome DevTools, ETW, AMD CodeXL, AQtime Pro, Bistoury, Bytehound, CLR Profiler, IBM Rational Purify, Intel Advisor, JRockit Mission Control, Linux Trace Toolkit, NVIDIA Nsight Compute, NVIDIA Visual Profiler, NetBeans Profiler, PyTorch Memory Profiler, PyCharm Profiler, Pyroscope, PyTorch Profiler, conprof, fgprof, BCC.
- Folded into an existing answer as an alias (1): Intel VTune Amplifier -> VTune.
- Rejected to design/inbox-rejected/profiler.md: 2.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): GlowCode, Intel Parallel Studio, Rational PurifyPlus, Adobe Scout, CodeXL, JDK Mission Control.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/profiler.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:48 UTC (Sonnet; its 7 unsure to Opus, which answered 6; precision check 4/6; flagged (stayed in the Inbox): Cpuusage (Listed on awesome-profiling, but it is a generic-sounding small utility/variant spelling of CPU usage, not clearly a named profiler; unsure it exists as a distinct profiler.); echo-pprof (An Echo web framework middleware binding pprof; a plain binding of pprof, not a separate profiler.))

- Accepted into their suggested tiers as (auto), no source names them (4): BitDive, Performance Analyzer, PyLiveUpdate, Test & Performance Tools Platform.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/profiler.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:48 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): Arm Streamline, BoundsChecker, CUBE, Devel::NYTProf, Dr. Memory, Eclipse MAT, Fil, FlameScope, Jumpshot, KUtrace, NVIDIA Nsight Systems, Optick, PerfView, Perfetto, Poor man's profiler, Remotery, SnakeViz, ThreadScope, Very Sleepy, XHProf, Xperf, dotnet-trace, eprof, fprof, lockstat, memory_profiler, nvprof, perfmon2, pmu-tools, ruby-prof, stackprof, toplev, tracemalloc, uftrace.
- Folded into an existing answer as an alias (1): echo-pprof -> pprof.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/profiler.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:18 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): ANTS Performance Profiler, ATOM, AlgoProf, Amazon CodeGuru Profiler, Android Studio Profiler, Caliper, Clinic.js, Coz, DCPI, DJXPerf, Elastic Universal Profiling, Google Cloud Profiler, Google-Wide Profiling, NVIDIA Nsight Graphics, Open SpeedShop, PIX, Paradyn, QPT, RAD Telemetry, Radeon GPU Profiler, SciTech .NET Memory Profiler, Simpleperf, Snapdragon Profiler, SpeedShop, Strobelight, Unreal Insights, easy_profiler, gProfiler, honest-profiler, microprofile, mpiP, CARM, ELuaProfiler, Extra-P, Linaro MAP, Linaro Performance Reports, MAQAO, MERIC, OPARI2, Vulkan Profiler, Kokkos Tools, loli_profiler, malt, memtrail, memtt, micro-profiler, ofxTimeMeasurements, Omnitrace, Orbit, pLua, pyflame, Radeon Compute Profiler, traceshark.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/profiler.md: 16.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Prodfiler -> Elastic Universal Profiling.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/profiler.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

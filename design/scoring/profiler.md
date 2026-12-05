# Scoring: profiler (Name a profiler)

79 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 31 (39%) | 31 | 0 |
| leak | 10 (13%) | 10 | 0 |
| race | 8 (10%) | 8 | 0 |
| heisenbug | 28 (35%) | 28 | 0 |

Same tier as today: 79/79 (100%).

## Off-by-one (2)

cProfile 4.0* [0c 232q 0f 0s], Valgrind 3.6 [1648c 4188q 45f 0s]

## Null pointer exception (31)

perf 3.3 [707c 1202q 5f 0s], gprof 3.1 [283c 324q 0f 0s], pprof 3.1 [0c 138q 5f 9334s], Chrome DevTools profiler 3.0* [0c 0q 0f 0s], prof 3.0* [0c 0q 0f 0s], JProfiler 3.0 [65c 526q 3f 0s], VisualVM 2.8 [93c 662q 12f 3281s], VTune 2.8 [214c 192q 1f 0s], Memcheck 2.7 [0c 98q 0f 0s], AddressSanitizer 2.7 [0c 562q 0f 0s], Hotspot 2.6 [0c 573q 0f 0s], DTrace 2.6 [883c 307q 3f 0s], Instruments 2.5 [0c 1832q 0f 0s], Callgrind 2.4 [0c 124q 0f 0s], Firefox Profiler 2.4 [0c 0q 0f 0s], Pin 2.3 [111c 242q 1f 0s], line_profiler 2.3 [0c 66q 0f 0s], async-profiler 2.3 [0c 30q 6f 9201s], Purify 2.3 [0c 9q 3f 0s], Massif 2.3 [0c 0q 0f 0s], Java Flight Recorder 2.2 [0c 0q 0f 0s], LeakSanitizer 2.2 [0c 28q 0f 0s], py-spy 2.2 [0c 0q 8f 15672s], ftrace 2.2 [0c 148q 0f 0s], gperftools 2.1 [0c 71q 34f 0s], OProfile 2.1 [59c 78q 18f 0s], speedscope 2.1 [0c 0q 2f 6792s], dotTrace 2.1 [0c 109q 2f 0s], flame graph 2.1 [847c 74q 13f 0s], heaptrack 2.0 [0c 0q 17f 4207s], Time Profiler 2.0* [0c 0q 0f 0s]

## Memory leak (10)

Cachegrind 1.9 [0c 33q 0f 0s], SystemTap 1.9 [189c 147q 23f 0s], dotMemory 1.8 [0c 62q 2f 0s], PAPI 1.8 [72c 85q 17f 0s], KCachegrind 1.7 [0c 97q 33f 527s], cargo-flamegraph 1.6 [0c 0q 10f 6073s], AQtime 1.4 [13c 31q 0f 0s], memray 1.3 [0c 0q 5f 15430s], jemalloc 1.1 [0c 92q 39f 0s], Tracy 1.0* [0c 0q 15f 17200s]

## Race condition (8)

bpftrace 1.9 [0c 18q 15f 0s], DynamoRIO 1.7 [218c 0q 3f 3216s], mtrace 1.7 [0c 26q 1f 0s], Electric Fence 1.6 [41c 14q 13f 0s], likwid 1.6 [0c 8q 6f 1967s], Sysprof 1.6 [0c 0q 26f 0s], dmalloc 1.4 [0c 17q 17f 0s], gprof2dot 1.4 [0c 0q 15f 3454s]

## Heisenbug (28)

LatencyTOP 1.9 [0c 0q 14f 0s], tcmalloc heap profiler 1.9 [0c 0q 0f 0s], Vampir 1.8 [0c 0q 0f 0s], VSTS Profiler 1.8 [0c 0q 0f 0s], Pixie 1.7 [0c 0q 4f 0s], Arm MAP 1.6 [21c 1q 0f 0s], Blackfire Profiler 1.6 [0c 0q 1f 0s], tprof 1.6 [0c 0q 0f 0s], offcputime 1.6 [0c 0q 0f 0s], DHAT 1.5 [0c 0q 0f 0s], klockstat 1.4 [0c 0q 0f 0s], HPCToolkit 1.4 [0c 0q 1f 0s], Bootchart 1.3 [0c 0q 0f 0s], Insure++ 1.2 [0c 0q 0f 0s], Intel PCM 1.2 [0c 0q 1f 0s], Extrae 1.2 [0c 0q 3f 0s], AMD uProf 1.1 [0c 0q 2f 0s], Scalasca 1.1 [12c 0q 4f 0s], HP Caliper 1.1 [0c 0q 0f 0s], llcstat 1.1 [0c 0q 0f 0s], Shark 1.0* [0c 0q 8f 0s], TAU 1.0* [0c 0q 0f 0s], Sun Studio Performance Analyzer 1.0 [0c 0q 0f 0s], Paraver 0.9 [0c 0q 0f 0s], Score-P 0.8 [0c 5q 3f 0s], AMD CodeAnalyst 0.8 [22c 0q 0f 0s], Mudflap 0.0* [0c 0q 0f 0s], memleak 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

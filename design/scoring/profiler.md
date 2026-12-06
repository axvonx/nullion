# Scoring: profiler (Name a profiler)

79 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 31 (39%) | 31 | 0 |
| leak | 10 (13%) | 10 | 0 |
| race | 8 (10%) | 8 | 0 |
| heisenbug | 28 (35%) | 28 | 0 |

Same tier as today: 79/79 (100%).

## Off-by-one (2)

cProfile 4.0* [0c 232q 0f 0s 6p], Valgrind 3.6 [1648c 4188q 45f 0s 270p]

## Null pointer exception (31)

perf 3.3 [707c 1202q 5f 0s 17p], gprof 3.1 [283c 324q 0f 0s 8p], pprof 3.1 [0c 138q 5f 9334s 55p], Chrome DevTools profiler 3.0* [0c 0q 0f 0s 4p], prof 3.0* [0c 0q 0f 0s 0p], JProfiler 3.0 [65c 526q 3f 0s 3p], VisualVM 2.8 [93c 662q 12f 3281s 9p], VTune 2.8 [214c 192q 1f 0s 27p], Memcheck 2.7 [0c 98q 0f 0s 12p], AddressSanitizer 2.7 [0c 562q 0f 0s 37p], Hotspot 2.6 [0c 573q 0f 0s 0p], DTrace 2.6 [883c 307q 3f 0s 166p], Instruments 2.5 [0c 1832q 0f 0s 5p], Callgrind 2.4 [0c 124q 0f 0s 14p], Firefox Profiler 2.4 [0c 0q 0f 0s 20p], Pin 2.3 [111c 242q 1f 0s 3p], line_profiler 2.3 [0c 66q 0f 0s 0p], async-profiler 2.3 [0c 30q 6f 9201s 12p], Purify 2.3 [0c 9q 3f 0s 0p], Massif 2.3 [0c 0q 0f 0s 0p], Java Flight Recorder 2.2 [0c 0q 0f 0s 8p], LeakSanitizer 2.2 [0c 28q 0f 0s 2p], py-spy 2.2 [0c 0q 8f 15672s 11p], ftrace 2.2 [0c 148q 0f 0s 23p], gperftools 2.1 [0c 71q 34f 0s 9p], OProfile 2.1 [59c 78q 18f 0s 0p], speedscope 2.1 [0c 0q 2f 6792s 6p], dotTrace 2.1 [0c 109q 2f 0s 2p], flame graph 2.1 [847c 74q 13f 0s 69p], heaptrack 2.0 [0c 0q 17f 4207s 7p], Time Profiler 2.0* [0c 0q 0f 0s 0p]

## Memory leak (10)

Cachegrind 1.9 [0c 33q 0f 0s 9p], SystemTap 1.9 [189c 147q 23f 0s 7p], dotMemory 1.8 [0c 62q 2f 0s 3p], PAPI 1.8 [72c 85q 17f 0s 0p], KCachegrind 1.7 [0c 97q 33f 527s 10p], cargo-flamegraph 1.6 [0c 0q 10f 6073s 1p], AQtime 1.4 [13c 31q 0f 0s 0p], memray 1.3 [0c 0q 5f 15430s 8p], jemalloc 1.1 [0c 92q 39f 0s 0p], Tracy 1.0* [0c 0q 15f 17200s 0p]

## Race condition (8)

bpftrace 1.9 [0c 18q 15f 0s 38p], DynamoRIO 1.7 [218c 0q 3f 3216s 3p], mtrace 1.7 [0c 26q 1f 0s 0p], Electric Fence 1.6 [41c 14q 13f 0s 0p], likwid 1.6 [0c 8q 6f 1967s 3p], Sysprof 1.6 [0c 0q 26f 0s 2p], dmalloc 1.4 [0c 17q 17f 0s 0p], gprof2dot 1.4 [0c 0q 15f 3454s 1p]

## Heisenbug (28)

LatencyTOP 1.9 [0c 0q 14f 0s 0p], tcmalloc heap profiler 1.9 [0c 0q 0f 0s 0p], Vampir 1.8 [0c 0q 0f 0s 0p], VSTS Profiler 1.8 [0c 0q 0f 0s 0p], Pixie 1.7 [0c 0q 4f 0s 0p], Arm MAP 1.6 [21c 1q 0f 0s 0p], Blackfire Profiler 1.6 [0c 0q 1f 0s 0p], tprof 1.6 [0c 0q 0f 0s 1p], offcputime 1.6 [0c 0q 0f 0s 0p], DHAT 1.5 [0c 0q 0f 0s 0p], klockstat 1.4 [0c 0q 0f 0s 0p], HPCToolkit 1.4 [0c 0q 1f 0s 1p], Bootchart 1.3 [0c 0q 0f 0s 1p], Insure++ 1.2 [0c 0q 0f 0s 0p], Intel PCM 1.2 [0c 0q 1f 0s 4p], Extrae 1.2 [0c 0q 3f 0s 1p], AMD uProf 1.1 [0c 0q 2f 0s 6p], Scalasca 1.1 [12c 0q 4f 0s 0p], HP Caliper 1.1 [0c 0q 0f 0s 0p], llcstat 1.1 [0c 0q 0f 0s 0p], Shark 1.0* [0c 0q 8f 0s 0p], TAU 1.0* [0c 0q 0f 0s 0p], Sun Studio Performance Analyzer 1.0 [0c 0q 0f 0s 0p], Paraver 0.9 [0c 0q 0f 0s 0p], Score-P 0.8 [0c 5q 3f 0s 0p], AMD CodeAnalyst 0.8 [22c 0q 0f 0s 0p], Mudflap 0.0* [0c 0q 0f 0s 2p], memleak 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

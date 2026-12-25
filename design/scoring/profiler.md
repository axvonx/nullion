# Scoring: profiler (Name a profiler)

226 answers (Bit Flip and Works on my machine left out); 23 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 45 (20%) | 45 | 0 |
| leak | 23 (10%) | 23 | 0 |
| race | 34 (15%) | 34 | 0 |
| heisenbug | 122 (54%) | 122 | 0 |

Same tier as today: 226/226 (100%).

## Off-by-one (2)

cProfile 4.0* [0c 232q 0f 0s 6p], Valgrind 3.6 [1648c 4188q 45f 0s 270p]

## Null pointer exception (45)

perf 3.3 [707c 1202q 5f 0s 17p], gprof 3.1 [283c 324q 0f 0s 8p], pprof 3.1 [0c 138q 5f 9334s 55p], Chrome DevTools profiler 3.0* [0c 0q 0f 0s 4p], prof 3.0* [0c 0q 0f 0s 0p], Chrome DevTools 3.0* [0c 0q 0f 0s 262p], pprofile 3.0 [0c 0q 1f 455s 0p], JProfiler 3.0 [65c 526q 3f 0s 3p], VisualVM 2.8 [93c 662q 12f 3281s 9p], VTune 2.8 [214c 192q 1f 0s 27p], memory_profiler 2.8 [0c 0q 1f 0s 0p], Xdebug 2.8 [0c 3608q 5f 0s 8p], Memcheck 2.7 [0c 98q 0f 0s 12p], AddressSanitizer 2.7 [0c 562q 0f 0s 37p], Hotspot 2.6 [0c 573q 0f 0s 0p], Android Studio Profiler 2.6 [0c 128q 0f 0s 0p], DTrace 2.6 [883c 307q 3f 0s 166p], PerfView 2.6 [0c 68q 3f 0s 1p], Instruments 2.5 [0c 1832q 0f 0s 5p], Eclipse MAT 2.4 [0c 140q 3f 0s 0p], Callgrind 2.4 [0c 124q 0f 0s 14p], Firefox Profiler 2.4 [0c 0q 0f 0s 20p], Unity Profiler 2.4 [0c 0q 0f 0s 0p], Pin 2.3 [111c 242q 1f 0s 3p], line_profiler 2.3 [0c 66q 0f 0s 0p], async-profiler 2.3 [0c 30q 6f 9201s 12p], Purify 2.3 [0c 9q 3f 0s 0p], Massif 2.3 [0c 0q 0f 0s 0p], Java Flight Recorder 2.2 [0c 0q 0f 0s 8p], Perfetto 2.2 [0c 20q 9f 6857s 37p], LeakSanitizer 2.2 [0c 28q 0f 0s 2p], py-spy 2.2 [0c 0q 8f 15672s 11p], honest-profiler 2.2 [0c 0q 0f 0s 0p], ftrace 2.2 [0c 148q 0f 0s 23p], gperftools 2.1 [0c 71q 34f 0s 9p], OProfile 2.1 [59c 78q 18f 0s 0p], speedscope 2.1 [0c 0q 2f 6792s 6p], dotTrace 2.1 [0c 109q 2f 0s 2p], YourKit Java Profiler 2.1 [0c 121q 1f 0s 3p], flame graph 2.1 [847c 74q 13f 0s 69p], pyinstrument 2.1 [0c 0q 1f 8041s 1p], heaptrack 2.0 [0c 0q 17f 4207s 7p], PyCharm Profiler 2.0 [0c 0q 0f 0s 0p], Time Profiler 2.0* [0c 0q 0f 0s 0p], Xperf 2.0 [0c 101q 0f 0s 4p]

## Memory leak (23)

XHProf 2.0 [0c 62q 1f 0s 1p], Cachegrind 1.9 [0c 33q 0f 0s 9p], Parca 1.9 [0c 0q 3f 5032s 0p], SystemTap 1.9 [189c 147q 23f 0s 7p], dotMemory 1.8 [0c 62q 2f 0s 3p], Pyroscope 1.8 [0c 0q 2f 11753s 0p], PAPI 1.8 [72c 85q 17f 0s 0p], Dr. Memory 1.8 [0c 47q 3f 0s 1p], KCachegrind 1.7 [0c 97q 33f 527s 10p], LTTng 1.6 [0c 93q 0f 0s 4p], Intel Parallel Studio 1.6 [91c 54q 0f 0s 0p], cargo-flamegraph 1.6 [0c 0q 10f 6073s 1p], nvprof 1.6 [0c 90q 0f 0s 0p], NVIDIA Visual Profiler 1.5 [0c 44q 0f 0s 1p], Scalene 1.5 [0c 0q 2f 13578s 0p], AQtime 1.4 [13c 31q 0f 0s 0p], ruby-prof 1.4 [0c 34q 3f 2029s 0p], memray 1.3 [0c 0q 5f 15430s 8p], jemalloc 1.1 [0c 92q 39f 0s 0p], Tracy 1.0* [0c 0q 15f 17200s 0p], magic-trace 0.9 [0c 0q 1f 6508s 0p], microprofile 0.8 [0c 315q 4f 1592s 0p], Test & Performance Tools Platform 0.7 [0c 31q 1f 0s 3p]

## Race condition (34)

NVIDIA Nsight Systems 2.0 [0c 15q 3f 0s 9p], Google Cloud Profiler 2.0 [0c 18q 0f 0s 0p], bpftrace 1.9 [0c 18q 15f 0s 38p], tracemalloc 1.9 [0c 26q 0f 0s 1p], Windows Performance Analyzer 1.9 [0c 23q 0f 0s 2p], yappi 1.8 [0c 12q 0f 0s 0p], Devel::NYTProf 1.8 [0c 14q 0f 0s 2p], Intel Advisor 1.8 [0c 19q 0f 0s 0p], BoundsChecker 1.8 [0c 27q 0f 0s 3p], DynamoRIO 1.7 [218c 0q 3f 3216s 3p], ThreadScope 1.7 [0c 10q 1f 0s 0p], mtrace 1.7 [0c 26q 1f 0s 0p], Electric Fence 1.6 [41c 14q 13f 0s 0p], likwid 1.6 [0c 8q 6f 1967s 3p], Palanteer 1.6 [0c 0q 1f 2214s 0p], CLR Profiler 1.6 [0c 24q 1f 0s 0p], Sysprof 1.6 [0c 0q 26f 0s 2p], SnakeViz 1.5 [0c 12q 2f 2565s 1p], easy_profiler 1.5 [0c 0q 5f 2378s 0p], CodeAnalyst 1.5 [0c 10q 0f 0s 0p], dmalloc 1.4 [0c 17q 17f 0s 0p], gprof2dot 1.4 [0c 0q 15f 3454s 1p], pycallgraph 1.4 [0c 21q 1f 0s 0p], NVIDIA Nsight Compute 1.4 [0c 0q 1f 0s 18p], Bytehound 1.2 [0c 0q 1f 4818s 0p], CodeXL 1.1 [0c 14q 1f 0s 1p], Optick 1.1 [0c 0q 1f 3159s 0p], DevPartner 1.0 [0c 19q 0f 0s 0p], Coz 1.0* [0c 0q 0f 4584s 0p], samply 1.0* [0c 0q 8f 4522s 13p], Austin 1.0* [0c 0q 6f 2219s 0p], Very Sleepy 1.0* [0c 17q 1f 0s 0p], Adobe Scout 1.0 [0c 23q 0f 0s 0p], Remotery 0.7 [0c 0q 2f 3326s 0p]

## Heisenbug (122)

ETW 2.0 [0c 0q 0f 0s 5p], BCC 2.0 [0c 0q 0f 0s 0p], eprof 1.9 [0c 0q 0f 0s 0p], gProfiler 1.9 [0c 0q 0f 0s 0p], NetBeans Profiler 1.9 [0c 0q 0f 0s 0p], ANTS Performance Profiler 1.9 [0c 0q 0f 0s 0p], LatencyTOP 1.9 [0c 0q 14f 0s 0p], PyTorch Profiler 1.9 [0c 0q 0f 0s 3p], tcmalloc heap profiler 1.9 [0c 0q 0f 0s 0p], traceshark 1.9 [0c 0q 1f 190s 0p], Arthas 1.8 [0c 0q 2f 0s 0p], perfmon2 1.8 [0c 0q 0f 0s 1p], Vampir 1.8 [0c 0q 0f 0s 0p], Caliper 1.8 [0c 0q 2f 427s 0p], Poor man's profiler 1.8 [0c 0q 0f 0s 1p], VSTS Profiler 1.8 [0c 0q 0f 0s 0p], Plumbr 1.8 [36c 0q 0f 0s 0p], GPUView 1.8 [0c 0q 0f 0s 1p], JDK Mission Control 1.8 [0c 0q 2f 0s 2p], Pixie 1.7 [0c 0q 4f 0s 0p], dotnet-trace 1.7 [0c 0q 0f 0s 2p], Unreal Insights 1.7 [0c 0q 0f 0s 0p], Arm MAP 1.6 [21c 1q 0f 0s 0p], lockstat 1.6 [0c 0q 0f 0s 0p], Blackfire Profiler 1.6 [0c 0q 1f 0s 0p], Visual Studio Team System Profiler 1.6 [0c 0q 0f 0s 0p], tprof 1.6 [0c 0q 0f 0s 1p], offcputime 1.6 [0c 0q 0f 0s 0p], Intel GPA 1.5 [0c 0q 1f 0s 0p], rbspy 1.5 [0c 0q 4f 0s 4p], Vulkan Profiler 1.5 [0c 0q 0f 0s 0p], stackprof 1.5 [0c 0q 0f 0s 1p], DHAT 1.5 [0c 0q 0f 0s 0p], SpeedShop 1.5 [0c 0q 0f 0s 0p], VizTracer 1.5 [0c 0q 0f 0s 1p], klockstat 1.4 [0c 0q 0f 0s 0p], Simpleperf 1.4 [0c 0q 0f 0s 0p], Snapdragon Profiler 1.4 [0c 0q 1f 0s 0p], Amazon CodeGuru Profiler 1.4 [0c 0q 0f 0s 0p], uftrace 1.4 [0c 0q 12f 0s 2p], fprof 1.4 [0c 0q 0f 0s 0p], HPCToolkit 1.4 [0c 0q 1f 0s 1p], PyTorch Memory Profiler 1.4 [0c 0q 0f 0s 0p], Linux Trace Toolkit 1.4 [0c 0q 0f 0s 0p], Orbit 1.3 [0c 0q 0f 0s 0p], IBM Rational Purify 1.3 [0c 0q 0f 0s 0p], Rational PurifyPlus 1.3 [0c 0q 0f 0s 2p], Arm Streamline 1.3 [0c 0q 0f 0s 0p], NVIDIA Nsight Graphics 1.3 [0c 0q 2f 0s 1p], PIX 1.3 [0c 0q 0f 0s 2p], AQtime Pro 1.3 [0c 0q 0f 0s 0p], micro-profiler 1.3 [0c 0q 0f 0s 0p], pmu-tools 1.3 [0c 0q 0f 0s 3p], Bootchart 1.3 [0c 0q 0f 0s 1p], malt 1.2 [0c 0q 4f 0s 0p], Parca Agent 1.2 [0c 0q 2f 753s 1p], Insure++ 1.2 [0c 0q 0f 0s 0p], pyflame 1.2 [0c 0q 0f 0s 0p], Intel PCM 1.2 [0c 0q 1f 0s 4p], Extrae 1.2 [0c 0q 3f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

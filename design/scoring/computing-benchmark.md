# Scoring: computing-benchmark (Name a computing benchmark)

158 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 49 (31%) | 49 | 0 |
| leak | 5 (3%) | 5 | 0 |
| race | 8 (5%) | 8 | 0 |
| heisenbug | 94 (59%) | 94 | 0 |

Same tier as today: 158/158 (100%).

## Off-by-one (2)

Geekbench 4.0 [796c 0q 10f 0s], 3DMark 3.5 [1064c 6q 1f 0s]

## Null pointer exception (49)

AnTuTu 3.5 [2203c 0q 0f 0s], SPEC CPU 3.3 [222c 0q 0f 0s], Octane 3.2 [0c 0q 1f 192s], PassMark 3.0 [0c 5442q 2f 0s], Bonnie 3.0* [0c 0q 7f 0s], IMB 3.0* [0c 0q 3f 0s], siege 3.0* [0c 0q 21f 6215s], Cinebench 3.0 [0c 0q 3f 0s], PCMark 2.9 [139c 0q 0f 0s], CrystalDiskMark 2.9 [2530c 0q 3f 0s], LINPACK 2.9 [761c 16q 3f 0s], STREAM 2.9 [0c 0q 5f 0s], TPC-C 2.8 [116c 0q 0f 0s], Super PI 2.7 [242c 0q 1f 0s], Dhrystone 2.7 [873c 0q 4f 0s], Prime95 2.6 [1062c 15q 4f 0s], Unigine Heaven 2.5 [0c 0q 3f 0s], JetStream 2.5 [0c 0q 0f 0s], TPC-H 2.5 [0c 0q 0f 0s], Sysbench 2.5 [0c 28q 31f 6818s], iperf 2.5 [1304c 360q 40f 0s], GFXBench 2.5 [0c 0q 1f 0s], HPL 2.5 [0c 0q 0f 0s], fio 2.5 [0c 0q 0f 0s], PARSEC 2.5 [0c 0q 0f 0s], UnixBench 2.4 [0c 0q 8f 1448s], IOzone 2.4 [0c 25q 25f 0s], Unigine Superposition 2.3 [0c 0q 3f 0s], MemTest86 2.3 [0c 7q 6f 0s], Speedometer 2.3 [0c 0q 6f 0s], DiskSpd 2.3 [0c 0q 2f 0s], MLPerf 2.2 [0c 0q 0f 0s], HD Tach 2.2 [0c 0q 0f 0s], MMLU 2.2 [0c 0q 0f 0s], Whetstone 2.2 [273c 0q 3f 0s], Iometer 2.2 [0c 8q 4f 0s], wrk 2.2 [0c 0q 0f 40427s], redis-benchmark 2.2 [0c 2q 0f 0s], stress-ng 2.2 [0c 9q 30f 2832s], netperf 2.1 [0c 0q 29f 978s], GLUE 2.1 [0c 0q 0f 0s], Vdbench 2.1 [0c 0q 0f 0s], Unigine Valley 2.1 [0c 0q 3f 0s], lmbench 2.1 [0c 0q 10f 0s], mdtest 2.1 [0c 0q 3f 0s], kdiskmark 2.1 [0c 0q 17f 1742s], SPECpower 2.0 [0c 0q 0f 0s], IOR 2.0* [0c 0q 0f 0s], vegeta 1.0* [0c 17q 11f 25259s]^

## Memory leak (5)

YCSB 1.8 [0c 125q 1f 5238s], httperf 1.7 [0c 44q 18f 0s], HPC Challenge Benchmark 1.5 [36c 55q 3f 71s], Tsung 1.2 [0c 157q 12f 2629s], C-Ray 0.9 [0c 51q 2f 0s]

## Race condition (8)

Phoronix Test Suite 1.9 [507c 0q 22f 3166s], Bonnie++ 1.9 [0c 0q 30f 0s], CoreMark 1.8 [0c 0q 2f 1283s], pgbench 1.6 [0c 12q 0f 0s], HammerDB 1.6 [0c 12q 1f 0s], Webbench 1.4 [0c 0q 4f 2786s], glmark2 1.3 [0c 0q 27f 531s], lzbench 1.2 [0c 0q 4f 1103s]

## Heisenbug (94)

nuttcp 2.0 [0c 0q 12f 0s], SPECjbb 2.0 [0c 0q 0f 0s], Novabench 1.9 [0c 0q 2f 0s], tiobench 1.9 [0c 0q 4f 0s], Unigine Sanctuary 1.9 [0c 0q 2f 0s], PostMark 1.9 [0c 0q 4f 0s], VMmark 1.8 [17c 0q 0f 0s], HumanEval 1.8 [0c 0q 0f 0s], SPECviewperf 1.8 [0c 0q 0f 0s], TPC-E 1.8 [0c 0q 0f 0s], SuperGLUE 1.8 [0c 0q 1f 0s], ttcp 1.8 [0c 0q 11f 0s], RAMspeed 1.7 [0c 0q 4f 5s], dbench 1.7 [0c 0q 13f 0s], SPECweb 1.7 [0c 0q 0f 0s], BIG-bench 1.7 [0c 0q 0f 0s], WorldBench 1.7 [0c 0q 0f 0s], TPC-W 1.7 [0c 0q 0f 0s], filebench 1.6 [0c 0q 10f 389s], NAS Parallel Benchmarks 1.6 [67c 0q 0f 0s], Y-cruncher 1.6 [0c 0q 4f 0s], hackbench 1.6 [0c 0q 1f 0s], SciMark 1.6 [0c 0q 1f 0s], TPC-DS 1.6 [0c 0q 0f 0s], Windows System Assessment Tool 1.5 [0c 5q 0f 0s], clpeak 1.5 [0c 0q 13f 541s], CMMLU 1.5 [0c 0q 0f 0s], fs_mark 1.5 [0c 0q 5f 0s], Byte Sieve 1.5 [0c 0q 0f 0s], MBPP 1.5 [0c 0q 0f 0s], Unigine Tropics 1.5 [0c 0q 2f 0s], SPECvirt 1.5 [0c 0q 0f 0s], HPCG 1.4 [0c 0q 2f 348s], NBench 1.4 [0c 0q 5f 0s], Livermore loops 1.4 [29c 0q 0f 0s], BIG-Bench Hard 1.4 [0c 0q 0f 0s], EEMBC 1.4 [30c 0q 0f 0s], Commercial Processing Workload 1.4 [0c 0q 0f 0s], Server Efficiency Rating Tool 1.4 [0c 0q 0f 0s], PerfKitBenchmarker 1.4 [0c 0q 0f 0s], perftest 1.4 [0c 0q 8f 0s], llcbench 1.3 [0c 0q 1f 0s], MMLU-Pro 1.3 [0c 0q 0f 0s], GpuTest 1.3 [0c 0q 1f 0s], C-Eval 1.3 [0c 0q 1f 0s], TruthfulQA 1.3 [0c 0q 0f 0s], Web Polygraph 1.3 [0c 0q 0f 0s], stressapptest 1.3 [0c 0q 11f 0s], DAWNBench 1.3 [0c 0q 0f 0s], Transaction Processing over XML 1.2 [0c 0q 0f 0s], tinymembench 1.2 [0c 0q 5f 420s], Himeno benchmark 1.2 [0c 0q 0f 0s], Fhourstones 1.2 [0c 0q 2f 0s], Humanity's Last Exam 1.2 [0c 0q 0f 0s], Graph500 1.2 [0c 0q 1f 0s], AGIEval 1.2 [0c 0q 0f 0s], CodeXGLUE 1.2 [0c 0q 0f 0s], HellaSwag 1.1 [0c 0q 0f 0s], GPMark 1.1 [0c 0q 1f 0s], NoSQLBench 1.1 [0c 1q 1f 16s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

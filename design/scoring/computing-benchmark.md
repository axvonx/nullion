# Scoring: computing-benchmark (Name a computing benchmark)

233 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 67 (29%) | 65 | 0 |
| leak | 8 (3%) | 8 | 0 |
| race | 19 (8%) | 16 | 0 |
| heisenbug | 137 (59%) | 142 | 0 |

Same tier as today: 226/233 (97%).

## Off-by-one (2)

Geekbench 4.0 [796c 0q 10f 0s 265p], 3DMark 3.5 [1064c 6q 1f 0s 17p]

## Null pointer exception (67)

AnTuTu 3.5 [2203c 0q 0f 0s 6p], SPEC CPU 3.3 [222c 0q 0f 0s 18p], Octane 3.2 [0c 0q 1f 192s 0p], PassMark 3.0 [0c 5442q 2f 0s 60p], Bonnie 3.0* [0c 0q 7f 0s 0p], IMB 3.0* [0c 0q 3f 0s 0p], siege 3.0* [0c 0q 21f 6215s 0p], Cinebench 3.0 [0c 0q 3f 0s 39p], PCMark 2.9 [139c 0q 0f 0s 1p], CrystalDiskMark 2.9 [2530c 0q 3f 0s 5p], LINPACK 2.9 [0c 16q 3f 0s 30p], STREAM 2.9 [0c 0q 5f 0s 1p], TPC-C 2.8 [116c 0q 0f 0s 16p], Super PI 2.7 [242c 0q 1f 0s 0p], Prime95 2.6 [1062c 15q 4f 0s 14p], nttcp 2.5 [0c 0q 6f 0s 0p], Unigine Heaven 2.5 [0c 0q 3f 0s 1p], JetStream 2.5 [0c 0q 0f 0s 1p], TPC-H 2.5 [0c 0q 0f 0s 47p], Sysbench 2.5 [0c 28q 31f 6818s 16p], iperf 2.5 [1304c 360q 40f 0s 42p], GFXBench 2.5 [0c 0q 1f 0s 1p], HPL 2.5 [0c 0q 0f 0s 1p], PARSEC 2.5 [27c 0q 0f 0s 0p], fio 2.5 [0c 0q 0f 0s 0p], ImageNet Large Scale Visual Recognition Challenge 2.5 [0c 0q 0f 0s 3p], ApacheBench 2.4 [170c 222q 0f 0s 0p], UnixBench 2.4 [0c 0q 8f 1448s 1p], Google Benchmark 2.4 [0c 87q 0f 0s 11p], JMeter 2.4 [1595c 19737q 8f 0s 30p], IOzone 2.4 [26c 25q 25f 0s 1p], speedtest-cli 2.4 [0c 0q 30f 0s 1p], Unigine Superposition 2.3 [0c 0q 3f 0s 1p], UserBenchmark 2.3 [628c 0q 1f 0s 10p], MemTest86 2.3 [0c 133q 22f 0s 36p], Benchmark.js 2.3 [0c 28q 0f 0s 6p], Speedometer 2.3 [0c 0q 6f 0s 13p], DiskSpd 2.3 [0c 0q 2f 0s 0p], SunSpider 2.2 [901c 0q 0f 0s 2p], MLPerf 2.2 [0c 0q 0f 0s 25p], The Computer Language Benchmarks Game 2.2 [408c 0q 0f 0s 26p], HD Tach 2.2 [23c 0q 0f 0s 0p], MMLU 2.2 [0c 0q 0f 0s 141p], Whetstone 2.2 [273c 0q 3f 0s 0p], Iometer 2.2 [107c 8q 4f 0s 1p], wrk 2.2 [0c 0q 1f 40427s 3p], redis-benchmark 2.2 [0c 2q 0f 0s 9p], stress-ng 2.2 [0c 9q 30f 2832s 11p], Geekbench AI 2.1 [0c 0q 5f 0s 2p], netperf 2.1 [0c 0q 29f 978s 3p], GLUE 2.1 [0c 0q 0f 0s 0p], Vdbench 2.1 [0c 0q 0f 0s 0p], Unigine Valley 2.1 [0c 0q 3f 0s 0p], lmbench 2.1 [0c 0q 10f 0s 1p], ioping 2.1 [0c 0q 20f 0s 1p], mdtest 2.1 [0c 0q 3f 0s 0p], kdiskmark 2.1 [0c 0q 17f 1742s 0p], SPECpower 2.0 [26c 0q 0f 0s 1p], IOR 2.0* [0c 0q 0f 0s 0p], k6 2.0 [0c 0q 0f 0s 0p] ...

## Memory leak (8)

Gatling 1.9 [0c 1717q 0f 0s 0p], YCSB 1.8 [0c 125q 1f 5238s 4p], httperf 1.7 [0c 44q 18f 0s 0p], BenchmarkDotNet 1.7 [0c 98q 0f 0s 13p], oha 1.2 [0c 0q 0f 10765s 0p], Tsung 1.2 [13c 157q 12f 2629s 7p], SIPp 1.1 [0c 33q 16f 0s 12p], bombardier 1.0 [0c 0q 11f 6859s 0p]

## Race condition (19)

Phoronix Test Suite 1.9 [507c 0q 22f 3166s 0p], DaCapo 1.9 [0c 12q 0f 0s 1p], Bonnie++ 1.9 [131c 0q 30f 0s 2p], HumanEval 1.8 [0c 0q 0f 0s 48p], CoreMark 1.8 [0c 0q 2f 1283s 13p], SuperGLUE 1.8 [0c 0q 1f 0s 60p], pgbench 1.6 [0c 12q 0f 0s 12p], y-cruncher 1.6 [1587c 0q 4f 0s 10p], HammerDB 1.6 [49c 12q 1f 0s 5p], Webbench 1.4 [0c 0q 4f 2786s 4p], asv 1.4 [0c 0q 0f 1023s 9p], glmark2 1.3 [0c 0q 27f 531s 2p], MMLU-Pro 1.3 [0c 0q 0f 0s 33p], lzbench 1.2 [0c 0q 4f 1103s 7p], memtier_benchmark 1.2 [0c 0q 3f 1054s 4p], EQ-Bench 1.1 [0c 0q 0f 0s 33p], MMMU 1.0 [26c 0q 0f 0s 19p], plow 1.0* [0c 0q 6f 4513s 0p], autobench 0.9 [0c 10q 6f 0s 0p]

## Heisenbug (137)

nuttcp 2.0 [0c 0q 12f 0s 0p], Blender Benchmark 2.0 [0c 0q 2f 0s 0p], SPECjbb 2.0 [0c 0q 0f 0s 0p], Novabench 1.9 [104c 0q 2f 0s 0p], JMH 1.9 [0c 0q 0f 0s 2p], tiobench 1.9 [0c 0q 4f 0s 0p], criterion 1.9 [0c 0q 11f 0s 1p], Unigine Sanctuary 1.9 [0c 0q 2f 0s 0p], PostMark 1.9 [0c 0q 4f 0s 0p], VMmark 1.8 [17c 0q 0f 0s 0p], SPECviewperf 1.8 [0c 0q 0f 0s 1p], TPC-E 1.8 [0c 0q 0f 0s 2p], ttcp 1.8 [0c 0q 11f 0s 0p], RAMspeed 1.7 [0c 0q 4f 5s 0p], dbench 1.7 [0c 0q 13f 0s 1p], SPECweb 1.7 [0c 0q 0f 0s 0p], Kraken 1.7 [0c 0q 6f 0s 0p], WorldBench 1.7 [13c 0q 0f 0s 0p], BIG-bench 1.7 [0c 0q 0f 0s 0p], TPC-W 1.7 [11c 0q 0f 0s 0p], filebench 1.6 [0c 0q 10f 389s 0p], OSU Micro-Benchmarks 1.6 [0c 0q 4f 0s 0p], NAS Parallel Benchmarks 1.6 [67c 0q 0f 0s 2p], hackbench 1.6 [0c 0q 1f 0s 1p], Vellamo 1.6 [0c 0q 0f 0s 0p], SciMark 1.6 [0c 0q 1f 0s 0p], TPC-DS 1.6 [0c 0q 0f 0s 17p], Windows System Assessment Tool 1.5 [660c 5q 0f 0s 0p], HPC Challenge Benchmark 1.5 [36c 0q 3f 71s 0p], clpeak 1.5 [0c 0q 13f 541s 0p], benchmark-ips 1.5 [0c 0q 0f 0s 1p], CMMLU 1.5 [0c 0q 0f 0s 3p], fs_mark 1.5 [0c 0q 5f 0s 0p], Byte Sieve 1.5 [75c 0q 0f 0s 0p], MBPP 1.5 [0c 0q 0f 0s 8p], SPEC MPI2007 1.5 [0c 0q 0f 0s 0p], mysqlslap 1.5 [0c 0q 0f 0s 0p], SPECvirt 1.5 [12c 0q 0f 0s 0p], Unigine Tropics 1.5 [0c 0q 2f 0s 0p], pytest-benchmark 1.5 [0c 8q 0f 0s 2p], SPEC SFS 1.4 [0c 0q 0f 0s 0p], HPCG 1.4 [117c 0q 2f 348s 3p], NBench 1.4 [43c 0q 5f 0s 1p], BenchBase 1.4 [0c 0q 0f 0s 0p], netperfmeter 1.4 [0c 0q 4f 0s 0p], Livermore loops 1.4 [29c 0q 0f 0s 1p], BIG-Bench Hard 1.4 [0c 0q 0f 0s 0p], Commercial Processing Workload 1.4 [43c 0q 0f 0s 0p], EEMBC 1.4 [30c 0q 0f 0s 2p], Server Efficiency Rating Tool 1.4 [10c 0q 0f 0s 0p], PerfKitBenchmarker 1.4 [0c 0q 0f 0s 1p], perftest 1.4 [0c 0q 8f 0s 0p], netio 1.4 [0c 0q 5f 11s 0p], Rodinia 1.4 [0c 0q 1f 0s 3p], llcbench 1.3 [0c 0q 1f 0s 0p], GpuTest 1.3 [0c 0q 1f 0s 0p], raidtest 1.3 [0c 0q 1f 0s 0p], C-Eval 1.3 [0c 0q 1f 0s 5p], TruthfulQA 1.3 [0c 0q 0f 0s 17p], Web Polygraph 1.3 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Humanity's Last Exam: Memory leak -> Null pointer exception — hn "humanity's last exam": 4 in the two years to 2024-12, 124 since (56 of them in the last 12 months), by 3 people before and 118 since in 90 threads; wiki Humanity's_Last_Exam: no recorded readers in 2024-11 under this or a former title, 7,709 a month now
- ARC-AGI: Memory leak -> Null pointer exception — hn "arc-agi": 77 in the two years to 2024-12, 1,059 since (623 of them in the last 12 months), by 59 people before and 633 since in 428 threads
- GPQA: Memory leak -> Null pointer exception — hn "gpqa": 21 in the two years to 2024-12, 131 since (72 of them in the last 12 months), by 17 people before and 104 since in 105 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: benchmarking-tool (Name a benchmarking tool)

176 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 56 (32%) | 56 | 0 |
| leak | 7 (4%) | 7 | 0 |
| race | 14 (8%) | 14 | 0 |
| heisenbug | 97 (55%) | 97 | 0 |

Same tier as today: 176/176 (100%).

## Off-by-one (2)

JMeter 3.5 [0c 19737q 8f 9617s], Geekbench 3.5 [0c 0q 10f 0s]

## Null pointer exception (56)

3DMark 3.2 [0c 6q 1f 0s], ApacheBench 3.1 [0c 222q 0f 0s], AnTuTu 3.0* [0c 0q 0f 0s], UserBenchmark 2.9 [0c 0q 1f 0s], SPECint 2.9 [0c 0q 0f 0s], Benchmark.js 2.9 [0c 28q 0f 0s], Google Benchmark 2.9 [0c 87q 0f 0s], Cinebench 2.9 [0c 0q 3f 0s], PCMark 2.9 [0c 0q 0f 0s], sysbench 2.8 [0c 28q 31f 6818s], criterion 2.7 [0c 0q 11f 0s], Gatling 2.7 [0c 1717q 0f 0s], STREAM 2.6 [0c 0q 5f 0s], iperf 2.6 [0c 360q 16f 8908s], Locust 2.6 [0c 0q 3f 28315s], IOzone 2.6 [0c 25q 25f 0s], siege 2.6 [0c 0q 21f 6215s], fio 2.6 [0c 0q 0f 0s], iperf3 2.5 [0c 80q 40f 8908s], JetStream 2.5 [0c 0q 0f 0s], JMH 2.5 [0c 0q 0f 0s], UnixBench 2.5 [0c 0q 8f 1448s], Super PI 2.5 [0c 0q 1f 0s], k6 2.5 [0c 0q 0f 32435s], speedtest-cli 2.5 [0c 0q 30f 0s], nttcp 2.5 [0c 0q 6f 0s], TPC-C 2.4 [0c 0q 0f 0s], DiskSpd 2.4 [0c 0q 2f 1425s], redis-benchmark 2.4 [0c 2q 0f 0s], wrk 2.4 [0c 0q 1f 40427s], stress-ng 2.4 [0c 9q 30f 0s], uperf 2.4 [0c 0q 7f 0s], LINPACK 2.3 [0c 16q 3f 0s], BenchmarkDotNet 2.3 [0c 98q 0f 0s], netperf 2.3 [0c 0q 29f 978s], The Computer Language Benchmarks Game 2.3 [0c 0q 0f 0s], hey 2.3 [0c 0q 0f 20816s], hyperfine 2.3 [0c 0q 36f 29408s], Heaven Benchmark 2.3 [0c 0q 3f 0s], Phoronix Test Suite 2.3 [0c 0q 22f 3166s], ior 2.2 [0c 0q 0f 0s], Dhrystone 2.2 [0c 0q 4f 0s], Unigine Valley 2.2 [0c 0q 3f 0s], Superposition Benchmark 2.1 [0c 0q 3f 0s], Iometer 2.1 [0c 8q 4f 0s], Novabench 2.1 [0c 0q 2f 0s], PARSEC 2.1 [0c 0q 0f 0s], vdbench 2.1 [0c 0q 0f 0s], nuttcp 2.1 [0c 0q 12f 0s], Geekbench AI 2.0 [0c 0q 5f 0s], SunSpider 2.0 [0c 0q 0f 0s], vegeta 2.0 [0c 17q 11f 25259s], HD Tach 2.0 [0c 0q 0f 0s], Speedometer 2.0* [0c 0q 6f 0s], Octane 2.0* [0c 0q 1f 192s], Bonnie 2.0* [0c 0q 7f 0s]

## Memory leak (7)

YCSB 2.0 [0c 125q 1f 5238s], httperf 1.9 [0c 44q 18f 0s], SIPp 1.8 [0c 33q 16f 1161s], tsung 1.7 [0c 157q 12f 2629s], HPC Challenge Benchmark 1.2 [0c 55q 3f 71s], bombardier 1.0* [0c 0q 11f 6859s], oha 1.0* [0c 0q 0f 10765s]

## Race condition (14)

webbench 1.9 [0c 0q 4f 2786s], Coremark 1.9 [0c 0q 2f 1283s], DaCapo 1.9 [0c 12q 0f 0s], bonnie++ 1.8 [0c 0q 30f 0s], pgbench 1.8 [0c 12q 0f 0s], kdiskmark 1.7 [0c 0q 17f 1742s], ioping 1.7 [0c 0q 20f 986s], asv 1.6 [0c 0q 0f 1023s], HammerDB 1.5 [0c 12q 1f 0s], glmark2 1.4 [0c 0q 27f 531s], memtier_benchmark 1.3 [0c 0q 3f 1054s], autobench 1.2 [0c 10q 6f 0s], lzbench 1.0 [0c 0q 4f 1103s], plow 0.0* [0c 0q 6f 4513s]

## Heisenbug (97)

Whetstone 2.0 [0c 0q 3f 0s], SPECpower 2.0 [0c 0q 0f 0s], filebench 1.9 [0c 0q 10f 389s], pytest-benchmark 1.9 [0c 8q 0f 0s], lmbench 1.9 [0c 0q 10f 0s], hackbench 1.9 [0c 0q 1f 0s], tiobench 1.9 [0c 0q 4f 0s], Unigine Sanctuary 1.9 [0c 0q 2f 0s], mdtest 1.8 [0c 0q 3f 0s], VMmark 1.8 [0c 0q 0f 0s], mysqlslap 1.8 [0c 0q 0f 0s], ffsb 1.7 [0c 0q 5f 0s], dbench 1.7 [0c 0q 13f 0s], HPL 1.7 [0c 0q 0f 0s], Unigine Tropics 1.7 [0c 0q 2f 0s], ttcp 1.7 [0c 0q 11f 0s], TPC-W 1.6 [0c 0q 0f 0s], IMB 1.6 [0c 0q 3f 0s], ubench 1.6 [0c 0q 4f 0s], WorldBench 1.6 [0c 0q 0f 0s], perftest 1.6 [0c 0q 8f 0s], NAS Parallel Benchmarks 1.6 [0c 0q 0f 0s], BenchBase 1.6 [0c 0q 0f 0s], OSU Micro-Benchmarks 1.6 [0c 0q 4f 0s], netperfmeter 1.5 [0c 0q 4f 0s], netio 1.5 [0c 0q 5f 11s], PerfKitBenchmarker 1.5 [0c 0q 0f 0s], Y-cruncher 1.5 [0c 0q 4f 0s], clpeak 1.5 [0c 0q 13f 541s], pathload 1.4 [0c 0q 3f 0s], llcbench 1.4 [0c 0q 1f 0s], EEMBC 1.4 [0c 0q 0f 0s], SPECvirt 1.4 [0c 0q 0f 0s], NBench 1.4 [0c 0q 5f 0s], benchmark-ips 1.3 [0c 0q 0f 0s], ramspeed 1.3 [0c 0q 4f 5s], Windows System Assessment Tool 1.3 [0c 5q 0f 0s], Rodinia 1.3 [0c 0q 1f 0s], ebizzy 1.3 [0c 0q 1f 0s], railsbench 1.3 [0c 0q 0f 0s], bashmark 1.3 [0c 0q 1f 0s], pathrate 1.3 [0c 0q 1f 0s], GpuTest 1.3 [0c 0q 1f 0s], nosqlbench 1.2 [0c 1q 1f 16s], libmicro 1.2 [0c 0q 4f 0s], raidtest 1.2 [0c 0q 1f 0s], xbench 1.2 [0c 0q 1f 0s], pathchirp 1.2 [0c 0q 1f 0s], fs_mark 1.2 [0c 0q 5f 0s], Graph500 1.2 [0c 0q 1f 0s], Web Polygraph 1.1 [0c 0q 0f 0s], pipebench 1.1 [0c 0q 9f 0s], Himeno benchmark 1.1 [0c 0q 1f 0s], Commercial Processing Workload 1.1 [0c 0q 0f 0s], benchmark-memory 1.1 [0c 0q 0f 0s], Server Efficiency Rating Tool 1.1 [0c 0q 0f 0s], tinymembench 1.1 [0c 0q 5f 420s], vkpeak 1.1 [0c 0q 3f 181s], smhasher 1.0 [0c 0q 3f 0s], HPCG 1.0 [0c 0q 2f 348s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

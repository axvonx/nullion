# Scoring: computing-benchmark (Name a computing benchmark)

508 answers (Bit Flip and Works on my machine left out); 51 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 87 (17%) | 87 | 0 |
| leak | 23 (5%) | 23 | 0 |
| race | 40 (8%) | 40 | 0 |
| heisenbug | 356 (70%) | 356 | 0 |

Same tier as today: 508/508 (100%).

## Off-by-one (2)

Geekbench 4.0 [796c 0q 10f 0s 265p], 3DMark 3.5 [1064c 6q 1f 0s 17p]

## Null pointer exception (87)

AnTuTu 3.5 [2203c 0q 0f 0s 6p], SPEC CPU 3.3 [222c 0q 0f 0s 18p], Octane 3.2 [0c 0q 1f 192s 0p], PassMark 3.0 [0c 5442q 2f 0s 60p], Bonnie 3.0* [0c 0q 7f 0s 0p], IMB 3.0* [0c 0q 3f 0s 0p], siege 3.0* [0c 0q 21f 6215s 0p], Lighthouse 3.0* [0c 0q 6f 0s 19p], Cinebench 3.0 [0c 0q 3f 0s 39p], PCMark 2.9 [139c 0q 0f 0s 1p], CrystalDiskMark 2.9 [2530c 0q 3f 0s 5p], LINPACK 2.9 [0c 16q 3f 0s 30p], STREAM 2.9 [0c 0q 5f 0s 1p], TPC-C 2.8 [116c 0q 0f 0s 16p], Super PI 2.7 [242c 0q 1f 0s 0p], Dhrystone 2.7 [873c 0q 4f 0s 0p], AIDA64 2.7 [0c 0q 2f 0s 2p], SPECworkstation 2.6 [0c 0q 0f 0s 1p], ATTO Disk Benchmark 2.6 [0c 0q 0f 0s 1p], Prime95 2.6 [1062c 15q 4f 0s 14p], nttcp 2.5 [0c 0q 6f 0s 0p], Unigine Heaven 2.5 [0c 0q 3f 0s 1p], JetStream 2.5 [0c 0q 0f 0s 1p], TPC-H 2.5 [0c 0q 0f 0s 47p], Sysbench 2.5 [0c 28q 31f 6818s 16p], iperf 2.5 [1304c 360q 40f 0s 42p], GFXBench 2.5 [0c 0q 1f 0s 1p], HPL 2.5 [0c 0q 0f 0s 1p], PARSEC 2.5 [27c 0q 0f 0s 0p], fio 2.5 [0c 0q 0f 0s 0p], ImageNet Large Scale Visual Recognition Challenge 2.5 [0c 0q 0f 0s 3p], ApacheBench 2.4 [170c 222q 0f 0s 0p], UnixBench 2.4 [0c 0q 8f 1448s 1p], Google Benchmark 2.4 [0c 87q 0f 0s 11p], JMeter 2.4 [1595c 19737q 8f 0s 30p], IOzone 2.4 [26c 25q 25f 0s 1p], speedtest-cli 2.4 [0c 0q 30f 0s 1p], Unigine Superposition 2.3 [0c 0q 3f 0s 1p], UserBenchmark 2.3 [628c 0q 1f 0s 10p], AS SSD Benchmark 2.3 [0c 0q 0f 0s 13p], MemTest86 2.3 [0c 133q 22f 0s 36p], Benchmark.js 2.3 [0c 28q 0f 0s 6p], Speedometer 2.3 [0c 0q 6f 0s 13p], DiskSpd 2.3 [0c 0q 2f 0s 0p], SunSpider 2.2 [901c 0q 0f 0s 2p], MLPerf 2.2 [0c 0q 0f 0s 25p], PageSpeed Insights 2.2 [0c 1560q 0f 0s 90p], SPECjvm2008 2.2 [0c 0q 0f 0s 0p], SiSoftware Sandra 2.2 [0c 0q 0f 0s 1p], The Computer Language Benchmarks Game 2.2 [408c 0q 0f 0s 26p], HD Tach 2.2 [23c 0q 1f 0s 0p], MMLU 2.2 [0c 0q 0f 0s 141p], Whetstone 2.2 [273c 0q 3f 0s 0p], Iometer 2.2 [107c 8q 4f 0s 1p], wrk 2.2 [0c 0q 1f 40427s 3p], redis-benchmark 2.2 [0c 2q 0f 0s 9p], stress-ng 2.2 [0c 9q 30f 2832s 11p], Geekbench AI 2.1 [0c 0q 5f 0s 2p], netperf 2.1 [0c 0q 29f 978s 3p], FurMark 2.1 [0c 0q 4f 0s 5p] ...

## Memory leak (23)

LoadRunner 2.0 [0c 1250q 0f 0s 1p], Gatling 1.9 [0c 1717q 0f 0s 0p], YCSB 1.8 [0c 125q 1f 5238s 4p], httperf 1.7 [0c 44q 18f 0s 0p], BenchmarkDotNet 1.7 [0c 98q 0f 0s 13p], Windows System Assessment Tool 1.5 [660c 39q 0f 0s 0p], YSlow 1.5 [0c 229q 0f 0s 2p], LiveCodeBench 1.4 [0c 0q 0f 0s 61p], oha 1.2 [0c 0q 0f 10765s 0p], NeoLoad 1.2 [0c 66q 0f 0s 0p], KITTI 1.2 [0c 58q 0f 0s 4p], Tsung 1.2 [13c 157q 12f 2629s 7p], cassandra-stress 1.2 [0c 47q 0f 0s 0p], LiveBench 1.2 [0c 0q 0f 0s 68p], BlazeMeter 1.1 [0c 351q 0f 0s 2p], SIPp 1.1 [0c 33q 16f 0s 12p], bombardier 1.0 [0c 0q 11f 6859s 0p], FrontierMath 1.0 [0c 0q 0f 0s 94p], LoadView 0.9 [0c 90q 0f 0s 0p], Taurus 0.8 [0c 172q 1f 0s 0p], autocannon 0.7 [0c 0q 1f 8554s 0p], ClassEval 0.5 [0c 41q 0f 0s 0p], CyberGym 0.3 [0c 0q 0f 0s 50p]

## Race condition (40)

Phoronix Test Suite 1.9 [507c 0q 22f 3166s 0p], DaCapo 1.9 [0c 12q 0f 0s 1p], ARC 1.9 [0c 0q 0f 0s 23p], Bonnie++ 1.9 [131c 0q 30f 0s 2p], HumanEval 1.8 [0c 0q 0f 0s 48p], CoreMark 1.8 [0c 0q 2f 1283s 13p], SuperGLUE 1.8 [0c 0q 1f 0s 60p], pgbench 1.6 [0c 12q 0f 0s 12p], y-cruncher 1.6 [1587c 0q 4f 0s 10p], HammerDB 1.6 [49c 12q 1f 0s 5p], OCCT 1.6 [0c 0q 0f 0s 34p], ClickBench 1.5 [0c 0q 0f 0s 76p], HiBench 1.5 [0c 0q 1f 1482s 0p], Fraps 1.5 [0c 12q 2f 0s 2p], GSM8K 1.5 [0c 0q 0f 0s 68p], Webbench 1.4 [0c 0q 4f 2786s 4p], asv 1.4 [0c 0q 0f 1023s 9p], NetPIPE 1.4 [0c 22q 0f 0s 0p], Large Text Compression Benchmark 1.3 [0c 0q 0f 0s 19p], glmark2 1.3 [0c 0q 27f 531s 2p], MMLU-Pro 1.3 [0c 0q 0f 0s 33p], Procgen 1.3 [0c 0q 0f 0s 54p], httping 1.2 [0c 0q 27f 0s 1p], pyperformance 1.2 [0c 0q 1f 1050s 9p], lzbench 1.2 [0c 0q 4f 1103s 7p], memtier_benchmark 1.2 [0c 0q 3f 1054s 4p], MTEB 1.2 [0c 1q 0f 0s 47p], Yandex.Tank 1.2 [0c 27q 0f 0s 0p], EQ-Bench 1.1 [0c 0q 0f 0s 33p], MMMU 1.0 [26c 0q 0f 0s 19p], plow 1.0* [0c 0q 6f 4513s 0p], AIME 2024 1.0 [0c 0q 0f 0s 18p], BrowseComp 1.0* [0c 0q 0f 0s 35p], LoadUI 1.0 [0c 29q 0f 0s 0p], WebArena 1.0 [0c 0q 0f 0s 19p], autobench 0.9 [0c 10q 6f 0s 0p], DxOMark 0.9 [622c 0q 0f 0s 27p], SimpleQA 0.8 [0c 0q 0f 0s 40p], OSWorld 0.6 [0c 0q 0f 0s 46p], GDPval 0.5 [0c 0q 0f 0s 45p]

## Heisenbug (356)

nuttcp 2.0 [0c 0q 12f 0s 0p], Blender Benchmark 2.0 [0c 0q 2f 0s 0p], SPECjbb 2.0 [0c 0q 0f 0s 0p], ILSVRC 2.0 [0c 0q 0f 0s 3p], db_bench 2.0 [0c 0q 0f 0s 1p], openssl speed 1.9 [0c 0q 0f 0s 7p], cpuburn 1.9 [0c 0q 13f 0s 2p], SPLASH-2 1.9 [0c 0q 0f 0s 1p], Novabench 1.9 [104c 0q 2f 0s 0p], HD Tune 1.9 [0c 8q 2f 0s 0p], JMH 1.9 [0c 0q 0f 0s 2p], tiobench 1.9 [0c 0q 4f 0s 0p], criterion 1.9 [0c 0q 11f 0s 1p], IO500 1.9 [0c 0q 0f 0s 1p], Unigine Sanctuary 1.9 [0c 0q 2f 0s 0p], PostMark 1.9 [0c 0q 4f 0s 0p], gobench 1.9 [0c 0q 0f 0s 1p], wPrime 1.8 [0c 0q 0f 0s 0p], VMmark 1.8 [17c 0q 0f 0s 0p], SPECviewperf 1.8 [0c 0q 0f 0s 1p], TPC-E 1.8 [0c 0q 0f 0s 2p], Intel Memory Latency Checker 1.8 [0c 0q 2f 0s 1p], Embench 1.8 [0c 0q 0f 0s 3p], ttcp 1.8 [0c 0q 11f 0s 0p], RAMspeed 1.7 [0c 0q 4f 5s 0p], dbench 1.7 [0c 0q 13f 0s 1p], SPECweb 1.7 [0c 0q 0f 0s 0p], Kraken 1.7 [0c 0q 6f 0s 0p], WorldBench 1.7 [13c 0q 0f 0s 0p], BIG-bench 1.7 [0c 0q 0f 0s 0p], Wisconsin Benchmark 1.7 [0c 0q 0f 0s 0p], SPEChpc 2021 1.7 [0c 0q 0f 0s 0p], TPC-W 1.7 [11c 0q 0f 0s 0p], Basemark GPU 1.7 [0c 0q 0f 0s 0p], filebench 1.6 [0c 0q 10f 389s 0p], OSU Micro-Benchmarks 1.6 [0c 0q 4f 0s 0p], NAS Parallel Benchmarks 1.6 [67c 0q 0f 0s 2p], hackbench 1.6 [0c 0q 1f 0s 1p], Vellamo 1.6 [0c 0q 0f 0s 0p], SciMark 1.6 [0c 0q 1f 0s 0p], gpu-burn 1.6 [0c 0q 4f 0s 3p], WebXPRT 1.6 [0c 0q 0f 0s 0p], V-Ray Benchmark 1.6 [0c 0q 0f 0s 0p], TPC-DS 1.6 [0c 0q 0f 0s 17p], TPC-DI 1.6 [0c 0q 0f 0s 1p], HPC Challenge Benchmark 1.5 [36c 0q 3f 71s 0p], clpeak 1.5 [0c 0q 13f 541s 0p], benchmark-ips 1.5 [0c 0q 0f 0s 1p], MiBench 1.5 [0c 0q 0f 0s 0p], CMMLU 1.5 [0c 0q 0f 0s 3p], fs_mark 1.5 [0c 0q 5f 0s 0p], TATP Benchmark 1.5 [0c 0q 0f 0s 0p], WinoGrande 1.5 [0c 0q 0f 0s 4p], Byte Sieve 1.5 [75c 0q 0f 0s 0p], PolyBench 1.5 [0c 0q 0f 0s 3p], BurnInTest 1.5 [0c 0q 1f 0s 0p], MBPP 1.5 [0c 0q 0f 0s 8p], SmallBank 1.5 [0c 0q 0f 0s 0p], MT-Bench 1.5 [0c 0q 0f 0s 9p], SPEC MPI2007 1.5 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Humanity's Last Exam: Memory leak -> Null pointer exception — hn "humanity's last exam": 4 in the two years to 2024-12, 124 since (56 of them in the last 12 months), by 3 people before and 118 since in 90 threads; wiki Humanity's_Last_Exam: no recorded readers in 2024-11 under this or a former title, 7,709 a month now
- ARC-AGI: Memory leak -> Null pointer exception — hn "arc-agi": 77 in the two years to 2024-12, 1,059 since (623 of them in the last 12 months), by 59 people before and 633 since in 428 threads
- GPQA: Memory leak -> Null pointer exception — hn "gpqa": 21 in the two years to 2024-12, 131 since (72 of them in the last 12 months), by 17 people before and 104 since in 105 threads
- Terminal-Bench: Memory leak -> Null pointer exception — hn "terminal-bench": 0 in the two years to 2024-12, 385 since (337 of them in the last 12 months), by 0 people before and 274 since in 242 threads
- AI-Benchmark: Memory leak -> Null pointer exception — hn "ai-benchmark": 20 in the two years to 2024-12, 168 since (108 of them in the last 12 months), by 17 people before and 152 since in 157 threads
- SWE-bench: Memory leak -> Null pointer exception — hn "swe-bench": 93 in the two years to 2024-12, 785 since (453 of them in the last 12 months), by 80 people before and 530 since in 467 threads
- CyberGym: Race condition -> Memory leak — hn "cybergym": 0 in the two years to 2024-12, 54 since (53 of them in the last 12 months), by 0 people before and 50 since in 37 threads
- FrontierMath: Race condition -> Memory leak — hn "frontiermath": 11 in the two years to 2024-12, 142 since (47 of them in the last 12 months), by 9 people before and 94 since in 82 threads
- LiveBench: Race condition -> Memory leak — hn "livebench": 13 in the two years to 2024-12, 93 since (24 of them in the last 12 months), by 8 people before and 68 since in 70 threads
- LiveCodeBench: Race condition -> Memory leak — hn "livecodebench": 6 in the two years to 2024-12, 73 since (41 of them in the last 12 months), by 5 people before and 61 since in 58 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

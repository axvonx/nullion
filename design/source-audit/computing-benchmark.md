# Source audit: computing-benchmark (Name a computing benchmark)

Status draft, 159 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## graphics and rendering · ~15 in bank · 10 verified missing

Missing: FurMark, Basemark GPU, Basemark Web, SPECapc, Blender Benchmark, V-Ray benchmark, Fire Strike, Time Spy, Heaven, WebGL Aquarium

- ~ github `glmark2/glmark2`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: .github, .gitignore, COPYING, COPYING, INSTALL, INSTALL.android, NEWS, README, README.android, android
- ✓ url `https://www.spec.org/gwpg/`: HTTP 200, 96130 bytes, naming 1 of the missing (SPECapc): needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Benchmarks (computing)`: 90 entries, 56 already in the bank, 34 new. New: AI agent benchmark, AIM Multiuser Benchmark, Adjusted Peak Performance, Algorithmic qubits, Benchmark, BogoMips, Data center infrastructure efficiency, DxOMark, Floating point operations per second, Giga updates per second

## machine learning and AI · ~35 in bank · 10 verified missing

Missing: GSM8K, MATH, HELM, SWE-bench, ARC-AGI, WinoGrande, MT-Bench, AlpacaEval, LiveCodeBench, BigCodeBench

- ✓ github `EleutherAI/lm-evaluation-harness lm_eval/tasks`: 226 entries, 32 already in the bank, 194 new; lists 2 of the missing (GSM8K, WinoGrande). New: init, factory, index, yaml loader, aclue, acpbench, aexams, afrimgsm, afrimmlu, afrixnli
- ✓ url `https://crfm.stanford.edu/helm/`: HTTP 200, 1295 bytes, naming 1 of the missing (HELM): needs fetching (fetch-references.py) and an extract
- ✓ url `https://mlcommons.org/benchmarks/`: HTTP 200, 145113 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## CPU and numeric · ~21 in bank · 9 verified missing

Missing: SPECint 2017, SPECfp 2017, Stanford benchmark suite, Richards benchmark, Gabriel benchmarks, CoreMark-Pro, Ackermann benchmark, Tak benchmark, Sieve benchmark

- ✗ local `kernel/linux-src/tools/perf/bench kernel/linux-src/tools/perf/bench`: no such path under ~/nullion-corpora
- ✗ wiki `Category:Computer benchmarks`: no such category in the local index
- ✓ url `https://www.spec.org/`: HTTP 200, 43577 bytes, naming 1 of the missing (CoreMark-Pro): needs fetching (fetch-references.py) and an extract

## memory and storage · ~28 in bank · 9 verified missing

Missing: ATTO Disk Benchmark, AS SSD Benchmark, Blackmagic Disk Speed Test, Intel Memory Latency Checker, Memtester, SQLIO, ioping, Phoronix disk test, sysbench fileio

- ✗ local `kernel/linux-src/tools/perf/bench kernel/linux-src/tools/perf/bench`: no such path under ~/nullion-corpora
- ✗ url `https://openbenchmarking.org/`: HTTPError: HTTP Error 403: Forbidden
- ✓ wiki `Category:Benchmarks (computing)`: 90 entries, 56 already in the bank, 34 new. New: AI agent benchmark, AIM Multiuser Benchmark, Adjusted Peak Performance, Algorithmic qubits, Benchmark, BogoMips, Data center infrastructure efficiency, DxOMark, Floating point operations per second, Giga updates per second

## databases and transactions · ~13 in bank · 8 verified missing

Missing: BenchmarkSQL, OLTP-Bench, LinkBench, Swingbench, TPC-DI, DBT-2, BenchBase, SQLite speedtest1

- ✗ local `src/postgres/src/bin/pgbench src/postgres/src/bin/pgbench`: no such path under ~/nullion-corpora
- ✓ local `src/redis/src/redis-benchmark.c src/redis/src/redis-benchmark.c`: a file (83662 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://www.tpc.org/`: HTTP 200, 120630 bytes, naming 1 of the missing (TPC-DI): needs fetching (fetch-references.py) and an extract

## network and web · ~17 in bank · 7 verified missing

Missing: ApacheBench, h2load, Gatling, Apache JMeter, Locust, pktgen, Speedtest

- ~ github `wg/wrk scripts`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: addr, auth, counter, delay, pipeline, post, report, setup, stop
- ✓ url `https://github.com/esnet/iperf`: HTTP 200, 289624 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://github.com/nghttp2/nghttp2`: HTTP 200, 562677 bytes, naming 1 of the missing (h2load): needs fetching (fetch-references.py) and an extract

## quantum and HPC · ~14 in bank · 7 verified missing

Missing: SPEChpc 2021, Rodinia, Parboil, PolyBench, miniFE, CloverLeaf, HPGMG

- ✓ url `https://graph500.org/`: HTTP 200, 62766 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://icl.utk.edu/hpcc/`: HTTP 200, 12232 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.spec.org/`: HTTP 200, 43577 bytes, naming 1 of the missing (SPEChpc 2021): needs fetching (fetch-references.py) and an extract

## stress and reliability · ~6 in bank · 5 verified missing

Missing: OCCT, FurMark, Memtester, BurnK7, Prime95 Blend

- ✓ url `https://github.com/ColinIanKing/stress-ng`: HTTP 200, 682323 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.ocbase.com/`: HTTP 200, 18286 bytes, naming 1 of the missing (OCCT): needs fetching (fetch-references.py) and an extract
- ~ local `kernel/linux-src/tools/testing/selftests kernel/linux-src/tools/testing/selftests`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: net

## embedded and mobile · ~6 in bank · 3 verified missing

Missing: Basemark OS, MobileXPRT, CoreMark-Pro

- ✓ url `https://www.eembc.org/coremark/`: HTTP 200, 10047 bytes, naming 1 of the missing (CoreMark-Pro): needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.eembc.org/`: HTTP 200, 12538 bytes, naming 1 of the missing (CoreMark-Pro): needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Benchmarks (computing)`: 90 entries, 56 already in the bank, 34 new. New: AI agent benchmark, AIM Multiuser Benchmark, Adjusted Peak Performance, Algorithmic qubits, Benchmark, BogoMips, Data center infrastructure efficiency, DxOMark, Floating point operations per second, Giga updates per second

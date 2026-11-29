# Source audit: benchmarking-tool (Name a benchmarking tool)

Status draft, 178 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## load and HTTP generators · ~18 in bank · 8 verified missing

Missing: Artillery, autocannon, h2load, Fortio, Drill, Yandex.Tank, Goose, Taurus

- ~ github `nghttp2/nghttp2 src`: 194 entries, 0 already in the bank, 194 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (h2load). New: .gitignore, CMakeLists, HtmlParser, HtmlParser, HttpServer, HttpServer, Makefile, allocator, allocator test, allocator test
- ✓ github `wg/wrk src`: 28 entries, 3 already in the bank, 25 new. New: ae, ae, ae epoll, ae evport, ae kqueue, ae select, aprintf, aprintf, atomicvar, config
- ~ github `fcsonline/drill src`: 10 entries, 0 already in the bank, 10 new (shares almost nothing with the bank: probably not a list of this category). New: actions, benchmark, checker, config, expandable, interpolator, main, reader, tags, writer

## memory and HPC · ~20 in bank · 8 verified missing

Missing: Memory Latency Checker, SPEChpc 2021, Parboil, BenchIT, HPL-AI, SPEC MPI2007, miniFE, LULESH

- ✓ wiki `Category:Supercomputer benchmarks`: 8 entries, 6 already in the bank, 2 new. New: Green500, TOP500
- ✓ url `https://www.spec.org/hpc2021/`: HTTP 200, 41895 bytes, naming 1 of the missing (SPEChpc 2021): needs fetching (fetch-references.py) and an extract
- ✗ url `https://openbenchmarking.org/`: HTTPError: HTTP Error 403: Forbidden

## CPU and system suites · ~26 in bank · 7 verified missing

Missing: 7-Zip benchmark, PassMark PerformanceTest, SiSoftware Sandra, Prime95, CPU-Z, Blender Benchmark, MLPerf

- ✗ url `https://openbenchmarking.org/`: HTTPError: HTTP Error 403: Forbidden
- ✓ url `https://www.spec.org/cpu2017/`: HTTP 200, 52051 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://mlcommons.org/benchmarks/`: HTTP 200, 145113 bytes, naming 1 of the missing (MLPerf): needs fetching (fetch-references.py) and an extract

## network throughput · ~19 in bank · 7 verified missing

Missing: NetPIPE, qperf, Ookla Speedtest, TRex, pktgen, Ostinato, MoonGen

- ✗ local `src/linux/samples/pktgen`: no such path under ~/nullion-corpora
- ~ github `cisco-system-traffic-generator/trex-core src`: 93 entries, 0 already in the bank, 93 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (pktgen). New: 44bsd, astf, bp gtest, bp gtest, bp sim, bp sim, bp sim stf, bp sim tcp, common, debug
- ✗ url `https://openbenchmarking.org/`: HTTPError: HTTP Error 403: Forbidden

## micro-benchmark frameworks · ~16 in bank · 6 verified missing

Missing: nanobench, Nonius, Divan, BenchmarkTools.jl, pyperf, benchstat

- ~ github `google/benchmark src`: 41 entries, 0 already in the bank, 41 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, arraysize, benchmark, benchmark api internal, benchmark api internal, benchmark main, benchmark name, benchmark register, benchmark register, benchmark runner
- ~ github `openjdk/jmh jmh-core`: 3 entries, 0 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: THIRD PARTY, pom, src
- ~ github `psf/pyperf pyperf`: 24 entries, 0 already in the bank, 24 new (shares almost nothing with the bank: probably not a list of this category). New: init, main, bench, cli, collect metadata, command, compare, cpu utils, formatter, hooks

## database benchmarks · ~11 in bank · 6 verified missing

Missing: TPC-H, TPC-DS, TPC-E, cassandra-stress, DBT-2, DBT-5

- ~ github `apache/cassandra tools/stress`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: README, resources, src, test
- ✓ url `https://www.tpc.org/tpch/`: HTTP 200, 108158 bytes, naming 3 of the missing (TPC-H, TPC-DS, TPC-E): needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.tpc.org/tpcds/`: HTTP 200, 109667 bytes, naming 3 of the missing (TPC-H, TPC-DS, TPC-E): needs fetching (fetch-references.py) and an extract

## storage · ~21 in bank · 6 verified missing

Missing: CrystalDiskMark, ATTO Disk Benchmark, AS SSD Benchmark, BlackMagic Disk Speed Test, hdparm, elbencho

- ~ github `axboe/fio engines`: 50 entries, 0 already in the bank, 50 new (shares almost nothing with the bank: probably not a list of this category). New: bsg, bsg, cmdprio, cmdprio, cpu, dev dax, dfs, e4defrag, exec, falloc
- ✗ url `https://openbenchmarking.org/`: HTTPError: HTTP Error 403: Forbidden
- ✓ local `refs/wikipedia-lists/I_O_scheduling.json`: a file (5613 bytes) naming 0 of the missing: needs an extract regex to harvest

## browser and JavaScript suites · ~6 in bank · 5 verified missing

Missing: MotionMark, WebXPRT, ARES-6, Basemark Web, Peacekeeper

- ✓ github `WebKit/WebKit PerformanceTests`: 45 entries, 6 already in the bank, 39 new; lists 2 of the missing (MotionMark, ARES-6). New: .gitattributes, APIBench, ARES 6, Animation, AudioContext, BigIntBench, Bindings, CMakeLists, CSS, Canvas
- ✗ url `https://openbenchmarking.org/`: HTTPError: HTTP Error 403: Forbidden

## language and JVM suites · ~5 in bank · 5 verified missing

Missing: pyperformance, SPECjbb2015, SPECjvm2008, Are We Fast Yet, rubybench

- ~ github `python/pyperformance pyperformance/data-files/benchmarks`: 76 entries, 1 already in the bank, 75 new (shares almost nothing with the bank: probably not a list of this category). New: MANIFEST, 2to3, argparse, async generators, async tree, asyncio tcp, asyncio websockets, barnes hut, base64, bpe tokeniser
- ✗ local `src/openjdk/test/micro`: no such path under ~/nullion-corpora
- ✓ url `https://www.spec.org/jvm2008/`: HTTP 200, 40456 bytes, naming 2 of the missing (SPECjbb2015, SPECjvm2008): needs fetching (fetch-references.py) and an extract

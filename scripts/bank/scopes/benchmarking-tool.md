# Scope: Name a benchmarking tool
id: benchmarking-tool · by: claude (draft: the owner may veto any line)

A program, framework or named suite that measures how fast, how much, or how well a system, language, library, network or piece of hardware performs a task. Covers benchmark frameworks used inside code, load generators that hit a server, database, storage, network and CPU suites, and standard benchmark sets that experts name, on any platform, current or historical. Judged by the tool's name or project name, not by a result, a metric, or one benchmark inside a tool.

## Sub-kinds
- micro-benchmark frameworks: Google Benchmark, JMH, criterion.rs, BenchmarkDotNet, pytest-benchmark, Benchmark.js
- load and HTTP generators: wrk, ApacheBench (ab), hey, vegeta, siege, k6, Locust, JMeter, Gatling, httperf
- database benchmarks: pgbench, sysbench, HammerDB, YCSB, BenchBase, mysqlslap
- CPU and system suites: SPEC CPU, UnixBench, Phoronix Test Suite, stress-ng, Geekbench, LINPACK, Dhrystone, Whetstone
- memory and HPC: STREAM, HPL (High-Performance Linpack), HPCG, lmbench, NAS Parallel Benchmarks, OSU micro-benchmarks
- storage: fio, bonnie++, IOzone, IOR, mdtest, Postmark, dbench
- network throughput: iperf, iperf3, netperf, ttcp, nuttcp
- browser and JavaScript suites: Speedometer, JetStream, Octane, Kraken, SunSpider, Dromaeo
- language and JVM suites: DaCapo, Renaissance, Rodinia, Java Grande, the Computer Language Benchmarks Game

## In
- Any benchmark program, framework or suite that experts name by its own name, on any Unix, Windows, mainframe, embedded or historical system.
- Standard benchmark suites and their standard programs (SPEC CPU, LINPACK, Dhrystone) when named as the tool.
- Project names used on their own (JMH, pgbench, fio), not only their binary or package name.

## Out
- Profilers and tracers (perf, gprof, Valgrind's cachegrind, Instruments, DTrace scripts) unless the tool's job is benchmarking, as with `perf bench`.
- Monitors and stat tools (top, vmstat, iostat, sar) that report load rather than measure a task.
- Single benchmark functions and cases inside a tool (BM_Sort, a `fib` benchmark in a test file, `b.N`, `timeit`).
- Scores, metrics and result formats (SPECint_rate, ops/sec, Geekbench score, pgbench TPS, JSON output).
- Unit-test runners (pytest, JUnit, Go's `go test`) that are not benchmark tools.
- Hosted dashboards and CI result trackers, unless experts name them as the benchmark tool.
- Generic words with no tool behind them ("benchmark", "load test", "stress test").

## Examples
- off-by-one: iperf, wrk, pgbench, fio, Speedometer
- npe: Google Benchmark, criterion, BenchmarkDotNet, JetStream, hey
- leak: lmbench, YCSB, UnixBench, bonnie++, Kraken
- race: IOzone, mdtest, Rodinia, Tsung, OSU micro-benchmarks
- heisenbug: Postmark, nuttcp, IOR, httperf, Dromaeo

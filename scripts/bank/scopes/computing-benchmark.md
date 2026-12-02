# Scope: Name a computing benchmark
id: computing-benchmark · by: claude (draft: the owner may veto any line)

A named benchmark: a standard test or suite that experts run to measure computing performance, correctness or quality, in a codebase, its docs or a paper. Covers CPU, memory, storage, network, graphics, databases, web servers, embedded systems, and machine-learning and AI models. A benchmark counts by its name as a suite or program, not by one workload or one run inside it.

## Sub-kinds
- CPU and numeric: LINPACK, Whetstone, Dhrystone, SPEC CPU, CoreMark, NAS Parallel Benchmarks, Geekbench
- memory and storage: STREAM, lmbench, IOzone, Bonnie++, fio, Phoronix Test Suite
- stress and reliability: stress-ng, Prime95, MemTest86, Burn-in
- graphics and rendering: 3DMark, Unigine Superposition, GFXBench, Cinebench, SPECviewperf
- databases and transactions: TPC-C, TPC-H, TPC-DS, TPC-E, pgbench, sysbench, YCSB, HammerDB
- network and web: iperf, netperf, SPECweb, SPECjbb, wrk
- embedded and mobile: EEMBC, AnTuTu, Octane, JetStream
- machine learning and AI: MLPerf, DAWNBench, GLUE, SuperGLUE, MMLU, HumanEval, BIG-bench
- quantum and HPC: HPL, HPCG, Graph500, QASMBench

## In
- Named benchmark suites and programs, current or historical, in any field of computing.
- Model and task benchmarks in AI and machine learning when they carry a name (MMLU, HumanEval).
- Named stress tests that are used as benchmarks (stress-ng, Prime95).
- Benchmarking and load-testing tools (hyperfine, JMH, criterion, wrk, JMeter, Locust, k6): benchmarking-tool was folded in here on 2026-12-02 (owner).

## Out
- Single workloads or scripts inside a suite: 429.mcf in SPEC CPU, a pgbench select-only script, a single MLPerf task.
- Scores, results, leaderboards and lists: a Geekbench score, the Top500 list, the openbenchmarking.org site.
- Metrics and units: MIPS, FLOPS, IOPS, TPS, perplexity, latency.
- Datasets and corpora unless their own project calls them a benchmark (MNIST and Wikitext are datasets; ImageNet's ILSVRC challenge is a benchmark).
- Tool flags, config files and API calls (pgbench -c, sysbench.conf).
- Generic phrases with no name: "load test", "stress test", "micro-benchmark".

## Examples
- off-by-one: LINPACK, SPEC CPU, Geekbench, TPC-C, MLPerf
- npe: Whetstone, STREAM, pgbench, Cinebench, GLUE
- leak: lmbench, Phoronix Test Suite, HammerDB, IOzone, MMLU
- race: NAS Parallel Benchmarks, sysbench, YCSB, 3DMark, HumanEval
- heisenbug: Dhrystone, CoreMark, stress-ng, Superposition, DAWNBench

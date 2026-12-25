# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: benchmark.

## computing-benchmark

157 candidates; 69 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| STREAM | 0 | 242 | 3804 | 0.80 | npe | counts | npe | — |
| MMLU | 0 | 17 | 551 | 0.75 | npe | counts | leak | — |
| GLUE | 0 | 11 | 533 | 0.70 | npe | counts | npe | — |
| MLPerf | 0 | 26 | 52 | 0.65 | npe | counts | off-by-one | — |
| TPC-H | 0 | 15 | 101 | 0.63 | npe | counts | leak | — |
| HumanEval ⚠ counts said npe | 0 | 6 | 420 | 0.62 | race | judge (override) | race | — |
| NAS Parallel Benchmarks ⚠ counts said npe | 0 | 51 | 27 | 0.61 | race | judge (override) | race | — |
| HINT | 0 | 4 | 458 | 0.59 | bitflip | pin | heisenbug | — |
| LINPACK | 0 | 23 | 17 | 0.57 | npe | counts | off-by-one | — |
| TPC-C ⚠ counts said leak | 0 | 12 | 41 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| PARSEC | 0 | 11 | 47 | 0.55 | leak | counts | race | — |
| MMMU | 0 | 6 | 113 | 0.54 | leak | counts | race | — |
| LongBench ⚠ counts said leak | 0 | 5 | 135 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| YCSB | 0 | 9 | 39 | 0.51 | leak | counts | race | — |
| TPC-DS | 0 | 8 | 35 | 0.49 | leak | counts | race | — |
| HPL | 0 | 11 | 19 | 0.49 | leak | counts | race | — |
| SuperGLUE | 0 | 4 | 92 | 0.48 | leak | counts | leak | — |
| SPEC CPU ⚠ counts said leak | 0 | 5 | 50 | 0.47 | off-by-one | judge (override) | off-by-one | — |
| Graph500 | 0 | 9 | 16 | 0.46 | leak | counts | race | — |
| HPCG | 0 | 9 | 16 | 0.46 | leak | counts | race | — |
| IFEval | 0 | 3 | 73 | 0.44 | leak | counts | race | — |
| MMLU-Pro | 0 | 2 | 121 | 0.44 | leak | counts | race | — |
| HellaSwag | 0 | 3 | 66 | 0.44 | leak | counts | race | — |
| xbench | 0 | 5 | 28 | 0.43 | leak | counts | race | — |
| LegalBench | 0 | 6 | 20 | 0.43 | leak | counts | race | — |
| GPQA | 0 | 1 | 226 | 0.43 | leak | counts | race | — |
| HPC Challenge Benchmark | 0 | 12 | 4 | 0.41 | leak | counts | race | — |
| RULER ⚠ counts said leak | 0 | 1 | 130 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| TruthfulQA | 0 | 1 | 123 | 0.39 | leak | counts | leak | — |
| LFR benchmark ⚠ counts said leak | 0 | 4 | 19 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| IMB | 0 | 6 | 6 | 0.36 | race | judge | race | — |
| CRUXEval ⚠ counts said leak | 0 | 4 | 11 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| MBPP | 0 | 0 | 218 | 0.34 | leak | counts | race | — |
| TPC-W | 0 | 6 | 4 | 0.34 | leak | judge | leak | — |
| Metabench | 0 | 5 | 5 | 0.33 | heisenbug | judge | heisenbug | — |
| CodeXGLUE | 0 | 2 | 20 | 0.33 | leak | counts | race | — |
| AGIEval | 0 | 2 | 14 | 0.31 | race | counts | race | — |
| Belebele | 0 | 2 | 13 | 0.30 | race | counts | heisenbug | — |
| SCROLLS | 0 | 1 | 29 | 0.30 | race | counts | heisenbug | — |
| Dhrystone | 2 | 2 | 8 | 0.27 | womm | pin | heisenbug | — |
| BIG-bench | 0 | 0 | 67 | 0.27 | race | counts | race | — |
| EQ-Bench | 0 | 2 | 7 | 0.27 | race | judge | race | — |
| BABILong | 0 | 1 | 16 | 0.26 | race | counts | heisenbug | — |
| WorldBench | 0 | 2 | 6 | 0.26 | race | judge | race | — |
| EEMBC | 0 | 3 | 2 | 0.24 | race | judge | race | — |
| SPECpower | 0 | 3 | 2 | 0.24 | race | judge | race | — |
| QASMBench | 0 | 1 | 10 | 0.24 | race | counts | heisenbug | — |
| lmbench | 0 | 2 | 4 | 0.24 | leak | judge | leak | — |
| Humanity's Last Exam | 0 | 0 | 36 | 0.23 | race | counts | race | — |
| MMLU-Redux | 0 | 1 | 8 | 0.22 | heisenbug | judge | heisenbug | — |
| LingOly | 0 | 2 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| DAWNBench | 0 | 2 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| Himeno benchmark | 0 | 3 | 1 | 0.21 | heisenbug | judge | heisenbug | — |
| BIG-Bench Hard | 0 | 0 | 27 | 0.21 | heisenbug | counts | heisenbug | — |
| CMMLU | 0 | 0 | 17 | 0.18 | heisenbug | counts | race | — |
| Putnam-AXIOM | 0 | 2 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| NBench | 0 | 1 | 3 | 0.17 | race | judge | race | — |
| filebench | 0 | 1 | 3 | 0.17 | race | judge | race | — |
| C-Eval | 0 | 0 | 13 | 0.17 | heisenbug | counts | race | — |
| InfiniteBench | 0 | 0 | 11 | 0.16 | heisenbug | counts | heisenbug | — |
| CoreMark | 0 | 0 | 10 | 0.15 | heisenbug | counts | heisenbug | — |
| IOR | 0 | 0 | 8 | 0.14 | race | judge | race | — |
| PCMark | 0 | 1 | 1 | 0.13 | npe | judge | npe | — |
| PostMark | 0 | 1 | 1 | 0.13 | race | judge | race | — |
| Sysbench | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| tinyBenchmarks | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| stress-ng | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| Unigine Superposition | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Livermore loops | 0 | 1 | 0 | 0.08 | womm | pin | race | — |
| Web Polygraph | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Vdbench | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| HammerDB | 0 | 1 | 0 | 0.08 | leak | judge | leak | — |
| TPC-E | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Phoronix Test Suite | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| fio | 1 | 0 | 2 | 0.07 | leak | judge | leak | — |
| iperf | 0 | 0 | 2 | 0.07 | npe | judge | npe | — |
| dbench | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| hackbench | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| 3DMark | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| Octane | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| JetStream | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| Bonnie++ | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| netperf | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| wrk | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| AnTuTu | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| interbench | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| mdtest | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Webbench | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| JSONSchemaBench | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| SciMark | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Bonnie | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Cinebench | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| httperf | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| SPECjbb | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| redis-benchmark | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Whetstone | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Geekbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Prime95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IOzone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Unigine Heaven ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super PI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SPECvirt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Byte Sieve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fhourstones ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creative Computing Benchmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commercial Processing Workload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transaction Processing over XML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HD Tach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DiskSpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Novabench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Y-cruncher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VMmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| POPLmark challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Khornerstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tsung ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ebizzy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fs_mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tiobench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| libmicro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stressapptest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GFXBench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clpeak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vkmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GpuTest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kdiskmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SMHasher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NoSQLBench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uperf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnixBench ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Server Efficiency Rating Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows System Assessment Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rugg/Feldman benchmarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PerfKitBenchmarker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FFSB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| blogbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| llcbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RAMspeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pmbw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C-Ray ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GPMark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lzbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tinymembench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MemTest86 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unigine Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unigine Tropics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unigine Sanctuary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPECviewperf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| glmark2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vkpeak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pgbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ttcp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nuttcp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| siege ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vegeta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SPECweb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| perftest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): SPEC CPU (counts said leak, now off-by-one), TPC-C (counts said leak, now off-by-one), HumanEval (counts said npe, now race), NAS Parallel Benchmarks (counts said npe, now race), CRUXEval (counts said leak, now heisenbug), LongBench (counts said leak, now heisenbug), RULER (counts said leak, now heisenbug), LFR benchmark (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Rugg/Feldman benchmarks (Could not verify a named benchmark suite by this name in a source; strict rule applies.).

## Pipeline report

Generated 2026-11-29 07:41 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/computing-benchmark.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (HINT; Whetstone, Dhrystone, Livermore loops): the owner vets them
- scripts/bank/obvious-draft/computing-benchmark.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 121, pass B kept 132 of 564 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | 54/60 real probe answers playable (90%); 0 Inbox-only, 6 added to the Inbox; misses: SPEC SFS, Vellamo, Kraken, SunSpider, ILSVRC, SPEC MPI2007 (design/recall/computing-benchmark-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 76/159 answers have a verified link (48%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 159 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 32 | 32 |
| Race condition | 66 | 66 |
| Heisenbug | 41 | 41 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computing-benchmark
_Name a computing benchmark_

Works on my machine:
- [ ] Whetstone
- [ ] Dhrystone
- [ ] Fhourstones
- [ ] Livermore loops
- [ ] other: 

Bit Flip:
- [ ] Byte Sieve
- [ ] HINT
- [ ] POPLmark challenge
- [ ] Fhourstones
- [ ] Khornerstone
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 32 |
| harvest | done | 15 |
| filter | done | 154 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 7 |
| obvious | done | 18 |
| recall | done | 48 |
| dupes | done | 0 |
| links | done | 41 |
| precision | done | 20 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): LFR benchmark, SPEC SFS, Vellamo, Kraken, SunSpider, SPEC MPI2007.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computing-benchmark.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:07 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Blender Benchmark, ImageNet Large Scale Visual Recognition Challenge, ARC-AGI.
- Folded into an existing answer as an alias (1): MemTest86+ -> MemTest86.
- Rejected to design/inbox-rejected/computing-benchmark.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ILSVRC.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computing-benchmark.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:04 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (76): AI-Benchmark, Artillery, BRL-CAD, BlazeMeter, COSBench, CacheBench, cassandra-stress, CoreMark-PRO, curl-loader, DEISA Benchmark Suite, DeepSparse Benchmark, FinanceBench, Gosbench, HPC Challenge RandomAccess, Ioblazer, Large Text Compression Benchmark, LoadNinja, LoadRunner, LoadView, MTEB, Mixbench, NeoLoad, OpenMessaging Benchmark Framework, PiFast, TorchBench, RadView WebLOAD, Renaissance Benchmark Suite, RepoBench, SWE-bench, TATP Benchmark, Tak, Taurus, The Grinder, V-Ray Benchmark, Yandex.Tank, ann-benchmarks, autocannon, benchdnn, benchyou, big-ann-benchmarks, boom, db-benchmark, drill, Fortio, go-wrk, Goad, gobench, Goose, gpu-burn, h2load, hitt, htstress, iCOMP, Molotov, nvbandwidth, OpenSearch Benchmark, Phantom, PHPBenchmarks, pyHPC-benchmarks, pywrkr, rewrk, rpc-perf, s3-benchmark, slapper, sockperf, tcpkali, warp, weighttp, Akamai CloudTest, HiBench, LLMPerf, NBomber, Netling, RedLine13, VBench, lambda-tensorflow-benchmark.
- Folded into an existing answer as an alias (3): SPEC -> SPEC CPU, stress -> stress-ng, Grafana Cloud k6 -> k6.
- Rejected to design/inbox-rejected/computing-benchmark.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): hdparm, inundator, vLLM Performance Benchmark, Bencher, Rally, openssl speed, Application Center Test, BWPing, CUTEr, DxOMark, Face Recognition Vendor Test, Flood.io, Fraps, FrontierMath, IBM TPNS, LiveBench, LoadUI, Man or boy test, NetPIPE, Nolot, Oracle Application Testing Suite, Rational Performance Tester, SemEval, Silk Performer, WebLOAD.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computing-benchmark.md: 1.
- Left for you in the Inbox: 9 (8 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:52 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 5/7; flagged (stayed in the Inbox): Speedof.me (Internet speed test service, a bandwidth measurement website rather than a benchmark program or suite; out of scope for benchmark tools.); LAMMPS Benchmarks (Workloads bundled with the LAMMPS molecular dynamics code, not a standalone named suite; a single-application benchmark set, listed generically.))

- Accepted into their suggested tiers as (auto), no source names them (5): Epoch Capabilities Index, PageSpeed Insights, YSlow, httping, Lighthouse.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computing-benchmark.md: 1.
- Left for you in the Inbox: 3 (2 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (35): ATTO Disk Benchmark, AndEBench, Basemark GPU, BurnInTest, ClickBench, Flent, GSM8K, HELM, IO500, Intel Memory Latency Checker, IntelBurnTest, Join Order Benchmark, LDBC Social Network Benchmark, LULESH, LinkBench, LiveCodeBench, MLMark, MQT Bench, MT-Bench, MobileMark, MotionMark, OCCT, SPECjvm2008, SPECworkstation, SPLASH-2, SYSmark, Star Schema Benchmark, SupermarQ, TPC-DI, TRex, ULPMark, WinoGrande, Wisconsin Benchmark, cpuburn, db_bench.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computing-benchmark.md: 0.
- Left for you in the Inbox: 4 (3 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:02 UTC (Sonnet; its 37 unsure to Opus, which answered 30; precision check 9/10; flagged (stayed in the Inbox): x264 benchmark (Not a distinct named benchmark; it is a workload (x264 encoding) used inside suites like Phoronix Test Suite or the HandBrake/x264 HD Benchmark, a generic description rather than a name.))

- Accepted into their suggested tiers as (auto), no source names them (131): SPEChpc 2021, AIDA64, ARES-6, AS SSD Benchmark, AgentBench, AuctionMark, BEIR, Basemark Web, BigCodeBench, CH-benCHmark, CloudSuite, DeathStarBench, Embench, GAIA, Gabriel benchmarks, HD Tune, KITTI, Landmark Speed Test, MLE-bench, MMBench, MathVista, MediaBench, Meta-World, MiBench, Norton SI, OSWorld, Open Graph Benchmark, Parboil, PolyBench, Procgen, Quadrant, Rhealstone, SEATS, SiSoftware Sandra, SmallBank, TSBS, TailBench, Terminal-Bench, Video-MME, WebArena, WebXPRT, pyperformance, tau-bench, wPrime, yjit-bench, ASCI Purple, ASC Sequoia Benchmarks, BitBench, FreeBench, MallocBench, Olden, Prolangs-C, Ptrdist, TSVC, VersaBench, AbstentionBench, agent_threat_bench, AgentDojo, AgentHarm, AIME 2024, AIR-Bench, ape, APPS, ARC, AssistantBench, b3, BBEH, BBQ, BFCL, BrowseComp, ChemBench, ClassEval, CoCoNot, CommonsenseQA, ComputeEval, CORE-Bench, CVE-Bench, Cybench, CyberGym, CyberMetric, DocVQA, DROP, DS-1000, FORTRESS, Frontier-CS, FrontierScience, GDM In-House CTF, GDM InterCode CTF, GDM Self-Proliferation, GDM Self-Reasoning, GDM Stealth, GDPval, HealthBench, HyAdapt, IFEvalCode, InstrumentalEval, KernelBench, LiveCodeBench Pro, macbench, MLRC-Bench, otmetrics, PaperBench, PAWS, persistbench, PIQA, PubMedQA, SAD, SCBench, SciCode, SciKnowEval, SecQA, SEVENLLM, sibench, SimpleQA, sosbench, SQuAD, StereoSet, StrongREJECT, SWE-Lancer, TheAgentCompany, τ²-bench, threecb, tramp3d-v4, USACO, VQA-RAD, V* Bench, WMDP, WorldSense, WritingBench, XSTest, ZeroBench.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computing-benchmark.md: 10.
- Left for you in the Inbox: 19 (18 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 2 unsure to Opus, which answered 2; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Prolangs-C++ -> Prolangs-C, AIME 2025 -> AIME 2024, AIME 2026 -> AIME 2024.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computing-benchmark.md: 4.
- Left for you in the Inbox: 12 (11 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: benchmark, benchmarking.

## benchmarking-tool

151 candidates; 91 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| STREAM | 0 | 242 | 3804 | 0.80 | npe | counts | leak | — |
| NAS Parallel Benchmarks ⚠ counts said npe | 0 | 51 | 27 | 0.74 | race | judge (override) | race | — |
| PARSEC ⚠ counts said npe | 0 | 11 | 47 | 0.71 | race | judge (override) | race | — |
| TPC-C | 0 | 12 | 41 | 0.71 | npe | counts | leak | — |
| LINPACK | 0 | 23 | 17 | 0.70 | npe | counts | leak | — |
| benchmark-memory ⚠ counts said npe | 0 | 17 | 21 | 0.68 | heisenbug | judge (override) | heisenbug | — |
| YCSB | 0 | 9 | 39 | 0.67 | npe | counts | leak | — |
| The Computer Language Benchmarks Game | 0 | 7 | 44 | 0.66 | npe | counts | npe | — |
| SPECint | 0 | 5 | 50 | 0.63 | npe | counts | leak | — |
| HPL | 0 | 11 | 19 | 0.62 | npe | counts | leak | — |
| Graph500 ⚠ counts said npe | 0 | 9 | 16 | 0.58 | race | judge (override) | race | — |
| HPCG ⚠ counts said npe | 0 | 9 | 16 | 0.58 | race | judge (override) | race | — |
| xbench ⚠ counts said npe | 0 | 5 | 28 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| asv ⚠ counts said leak | 0 | 2 | 22 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| IMB | 0 | 6 | 6 | 0.45 | race | judge | race | — |
| HPC Challenge Benchmark | 0 | 10 | 2 | 0.42 | leak | counts | race | — |
| TPC-W | 0 | 6 | 4 | 0.41 | heisenbug | judge | heisenbug | — |
| autobench | 0 | 4 | 5 | 0.39 | heisenbug | judge | heisenbug | — |
| Dhrystone | 2 | 2 | 8 | 0.37 | womm | pin | npe | — |
| WorldBench | 0 | 2 | 6 | 0.34 | heisenbug | judge | heisenbug | — |
| postal | 0 | 1 | 9 | 0.33 | race | judge | race | — |
| ubench | 0 | 3 | 3 | 0.32 | heisenbug | judge | heisenbug | — |
| Hierarchical INTegration | 0 | 0 | 19 | 0.31 | race | counts | heisenbug | — |
| lmbench | 0 | 2 | 4 | 0.30 | leak | judge | leak | — |
| Himeno benchmark | 0 | 3 | 2 | 0.29 | heisenbug | judge | heisenbug | — |
| SPECpower | 0 | 3 | 2 | 0.29 | race | judge | race | — |
| EEMBC | 0 | 3 | 2 | 0.29 | race | judge | race | — |
| Coremark | 0 | 0 | 10 | 0.25 | race | counts | race | — |
| filebench | 0 | 1 | 3 | 0.23 | leak | judge | leak | — |
| NBench | 0 | 1 | 3 | 0.23 | leak | judge | leak | — |
| ior | 0 | 0 | 8 | 0.23 | heisenbug | judge | heisenbug | — |
| benchmark-ips | 0 | 2 | 1 | 0.21 | heisenbug | judge | heisenbug | — |
| hey | 0 | 0 | 6 | 0.20 | npe | judge | npe | — |
| SIPp | 0 | 0 | 5 | 0.19 | race | judge | race | — |
| sysbench | 0 | 0 | 5 | 0.19 | leak | judge | leak | — |
| ioping | 0 | 0 | 5 | 0.19 | heisenbug | judge | heisenbug | — |
| Postmark | 0 | 1 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| PCMark | 0 | 1 | 1 | 0.16 | leak | judge | leak | — |
| SciMark | 0 | 0 | 3 | 0.14 | race | judge | race | — |
| stress-ng | 0 | 0 | 3 | 0.14 | leak | judge | leak | — |
| dbench | 0 | 0 | 2 | 0.11 | leak | judge | leak | — |
| fio | 1 | 0 | 2 | 0.11 | off-by-one | judge | off-by-one | — |
| iperf | 0 | 0 | 2 | 0.11 | off-by-one | judge | off-by-one | — |
| Locust | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| Phoronix Test Suite | 0 | 0 | 2 | 0.11 | leak | judge | leak | — |
| hackbench | 0 | 0 | 2 | 0.11 | race | judge | race | — |
| 3DMark | 0 | 0 | 2 | 0.11 | npe | judge | npe | — |
| Superposition Benchmark | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| vdbench | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Livermore loops | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Web Polygraph | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| bonnie++ | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| httperf | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| hyperfine | 0 | 0 | 1 | 0.07 | womm | pin | race | — |
| interbench | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| ipc-bench | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| mdtest | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| netperf | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| webbench | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| wrk | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| plow | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| k6 | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| AnTuTu | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| redis-benchmark | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| Bonnie | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| apib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| blogbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bombardier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clpeak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ddosify ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dkftpbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fhourstones | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| flowgrind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| glmark2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gtkperf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hipercontracer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iorate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IOzone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iperf3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| kdiskmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| libcelero ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| libmicro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GpuTest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heaven Benchmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Unigine Sanctuary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unigine Tropics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unigine Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lzbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netperfmeter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nosqlbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nttcp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nuttcp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dumbbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| derailed benchmarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| raidtest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| randomio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| siege ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| smhasher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tcpblast ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| thrulay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tinymembench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tsung ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ttcp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UnixBench ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| uperf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vegeta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vkmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vkoverhead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vkpeak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| perftest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pipebench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pmbw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| poop | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| ramspeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geekbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Geekbench AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| libc-bench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| llcbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fs_mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ffsb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ebizzy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tiobench ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| speedtest-cli ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Byte Sieve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commercial Processing Workload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creative Computing Benchmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Khornerstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novabench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PerfKitBenchmarker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPECvirt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Server Efficiency Rating Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super PI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Transaction Processing over XML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UserBenchmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VMmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Whetstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows System Assessment Tool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Y-cruncher ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| railsbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shellbench ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| typometer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pathchirp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pathload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pathrate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bashmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AIM Multiuser Benchmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DiskSpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HD Tach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rugg/Feldman benchmarks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): asv (counts said leak, now heisenbug), xbench (counts said npe, now heisenbug), Graph500 (counts said npe, now race), HPCG (counts said npe, now race), NAS Parallel Benchmarks (counts said npe, now race), PARSEC (counts said npe, now race), benchmark-memory (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## benchmarking-tool
_Name a benchmarking tool_

Works on my machine:
- [ ] hyperfine
- [ ] poop
- [ ] Byte Sieve
- [ ] Dhrystone
- [ ] Whetstone
- [ ] Livermore loops
- [ ] other: 

Bit Flip:
- [ ] Fhourstones
- [ ] Livermore loops
- [ ] Rugg/Feldman benchmarks
- [ ] Khornerstone
- [ ] Byte Sieve
- [ ] Creative Computing Benchmark
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 59 |
| harvest | done | 6 |
| filter | done | 140 |
| compare | done | 0 |
| escalate | done | 49 |
| merge | done | 9 |
| obvious | done | 33 |
| recall | failed | 39 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 11/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:51 UTC by scripts/bank/pipeline.py (stages built by pipeline v0 (unversioned) + v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/benchmarking-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Fhourstones; hyperfine, poop, Dhrystone): the owner vets them
- scripts/bank/obvious-draft/benchmarking-tool.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 151, pass B kept 138 of 318 harvested lines |
| obvious coverage | PASS | 38/38 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/benchmarking-tool-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 56/178 answers have an article (56 found now) (31%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 11/20 with acceptable tier |
| answer count | PASS | 178 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 56 | 56 |
| Memory leak | 7 | 7 |
| Race condition | 14 | 14 |
| Heisenbug | 97 | 97 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## benchmarking-tool
_Name a benchmarking tool_

Works on my machine:
- [ ] hyperfine
- [ ] poop
- [ ] Byte Sieve
- [ ] Dhrystone
- [ ] Whetstone
- [ ] Livermore loops
- [ ] other: 

Bit Flip:
- [ ] Fhourstones
- [ ] Livermore loops
- [ ] Rugg/Feldman benchmarks
- [ ] Khornerstone
- [ ] Byte Sieve
- [ ] Creative Computing Benchmark
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 59 |
| harvest | done | 6 |
| filter | done | 140 |
| compare | done | 0 |
| escalate | done | 49 |
| merge | done | 9 |
| aliases | done | 19 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 0 |
| report | running |  |

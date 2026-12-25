# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: stream processing.

## stream-processing-system

13 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Apache Flink | 0 | 4 | 31 | 0.80 | npe | counts | off-by-one | — |
| Kafka Streams | 0 | 5 | 12 | 0.80 | npe | counts | off-by-one | — |
| Apache Storm | 0 | 1 | 19 | 0.57 | npe | counts | off-by-one | — |
| Borealis | 0 | 7 | 0 | 0.40 | leak | judge | leak | — |
| MillWheel | 0 | 1 | 1 | 0.28 | npe | judge | npe | — |
| Medusa | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Timely Dataflow | 0 | 0 | 2 | 0.17 | womm | pin | leak | — |
| Trill | 0 | 0 | 1 | 0.11 | womm | pin | race | — |
| Naiad | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Gigascope | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Boyer–Moore majority vote algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Misra–Gries heavy hitters algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lossy Count Algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## stream-processing-system
_Name a stream processing system_

Works on my machine:
- [ ] Naiad
- [ ] Trill
- [ ] Timely Dataflow
- [ ] Boyer–Moore majority vote algorithm
- [ ] Misra–Gries heavy hitters algorithm
- [ ] Lossy Count Algorithm
- [ ] other: 

Bit Flip:
- [ ] Gigascope
- [ ] Medusa
- [ ] Borealis
- [ ] Boyer–Moore majority vote algorithm
- [ ] Misra–Gries heavy hitters algorithm
- [ ] Lossy Count Algorithm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 3 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 6 |
| obvious | done | 10 |
| recall | failed | 72 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Misra–Gries heavy hitters algorithm (A streaming algorithm, not a named system, framework or primitive in the scope's In list; out of category under strict reading.).

## Pipeline report

Generated 2026-11-29 07:50 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/stream-processing-system.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Gigascope; Naiad, Trill, Timely Dataflow): the owner vets them
- scripts/bank/obvious-draft/stream-processing-system.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 10, pass B kept 3 of 551 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/stream-processing-system-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 15/63 answers have a verified link (24%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 63 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 7 | 7 |
| Race condition | 15 | 15 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## stream-processing-system
_Name a stream processing system_

Works on my machine:
- [ ] Naiad
- [ ] Trill
- [ ] Timely Dataflow
- [ ] Boyer–Moore majority vote algorithm
- [ ] Misra–Gries heavy hitters algorithm
- [ ] Lossy Count Algorithm
- [ ] other: 

Bit Flip:
- [ ] Gigascope
- [ ] Medusa
- [ ] Borealis
- [ ] Boyer–Moore majority vote algorithm
- [ ] Misra–Gries heavy hitters algorithm
- [ ] Lossy Count Algorithm
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 3 |
| filter | done | 25 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 6 |
| obvious | done | 10 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 18 |
| precision | done | 36 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:16 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (33): Apache Edgent, Apache SAMOA, ArkFlow, AthenaX, Benthos, CapyMOA, FS2, FastStream, Fluvio, HStreamDB, LaminarDB, Maki Nage, NVIDIA DeepStream SDK, NebulaStream, Numaflow, Nussknacker, Onyx, PySAD, Quix Streams, SABER, SensorBee, Squall, StormCV, Streamparse, Streamz, Summingbird, Swave, Tigon, WindFlow, eKuiper, MUPD8, StreamDM, Teknek.
- Folded into an existing answer as an alias (2): Apache Spark Streaming -> Spark Structured Streaming, Heron -> Apache Heron.
- Rejected to design/inbox-rejected/stream-processing-system.md: 7.
- Left for you in the Inbox: 18 (18 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Apache StreamPipes, Redpanda Connect, Trident-ML, Wingfoil, RaftLib, RapidMind, IBM Streams (SPL), BrookGPU, Streamiz.Kafka.Net, Samza-Luwak.
- Folded into an existing answer as an alias (1): Microsoft Azure Stream Analytics -> Azure Stream Analytics.
- Rejected to design/inbox-rejected/stream-processing-system.md: 5.
- Left for you in the Inbox: 27 (27 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): Apache NiFi (NiFi is a dataflow automation/routing tool listed on the Wikipedia Stream processing page, but it is not a stream processing engine for unbounded data streams; it moves data between systems. Borderline, but out of scope; tier Memory leak would also be plausible if kept.))

- Accepted into their suggested tiers as (auto), no source names them (3): Apama, Tremor, Truviso.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/stream-processing-system.md: 0.
- Left for you in the Inbox: 28 (27 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:35 UTC (Sonnet; its 24 unsure to Opus, which answered 16; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): Apache NiFi, Apache Pekko, Gazette, Jubatus, Scramjet Cloud Platform, Streamline, Tributary, Turbine, CocoIndex, Embiot, StreamSets Data Collector, Coast, hailstorm, Straw.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/stream-processing-system.md: 5.
- Left for you in the Inbox: 9 (8 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:01 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Aiven for Apache Flink, Confluent Cloud for Apache Flink, Hydroflow, Noria, SEEP, Storm Trident, StreamBase, TimeStream, ZIO Streams.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/stream-processing-system.md: 0.
- Left for you in the Inbox: 9 (8 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:44 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Apache Spark -> Spark Structured Streaming.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/stream-processing-system.md: 0.
- Left for you in the Inbox: 9 (8 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:48 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 9/10; flagged (stayed in the Inbox): psi (The Wikipedia list on Complex event processing includes psi, but I cannot confirm it names a stream processing system. It is shorter than 3 characters in plausible aliases and generic, and likely a namesake or fragment, so I reject it.))

- Accepted into their suggested tiers as (auto), no source names them (44): Alibaba Cloud Realtime Compute for Apache Flink, Apache Pekko Streams, Bacon.js, Blink, BriskStream, Broadway, Cloudera Streaming Analytics, Coral8, DBSP, DBToaster, DataTorrent RTS, Decodable, Delta Live Tables, DeltaStream, Denormalized, Drizzle, Epsio, Estuary Flow, Feldera, GenStage, Goka, Highland.js, JStorm, Microsoft StreamInsight, Monix, Oracle Event Processing, Puma, Apache RocketMQ Streams, RxJS, RxJava, SAP Event Stream Processor, SmallRye Mutiny, Spring Cloud Data Flow, StreamBox, Stylus, TIBCO BusinessEvents, Tencent Cloud Oceanus, Timeplus, Timeplus Proton, Tribeca, Ververica Platform, SAP ESP, WebSphere Business Events, openPDC.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/stream-processing-system.md: 3.
- Left for you in the Inbox: 11 (10 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Oracle CEP -> Oracle Event Processing.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/stream-processing-system.md: 1.
- Left for you in the Inbox: 9 (8 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

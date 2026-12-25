# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: time series, database.

## time-series-database

17 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Whisper | 0 | 3 | 16 | 0.80 | womm | pin | leak | — |
| Atlas ⚠ counts said npe | 0 | 51 | 113 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Prometheus | 0 | 5 | 6 | 0.71 | off-by-one | judge | off-by-one | — |
| FAME | 0 | 2 | 6 | 0.63 | bitflip | pin | race | — |
| ClickHouse | 0 | 1 | 11 | 0.60 | npe | counts | leak | — |
| InfluxDB | 0 | 1 | 7 | 0.53 | off-by-one | judge | off-by-one | — |
| Graphite | 0 | 2 | 1 | 0.43 | npe | judge | npe | — |
| kdb+ | 0 | 2 | 1 | 0.43 | off-by-one | judge | off-by-one | — |
| Druid | 0 | 1 | 2 | 0.38 | npe | judge | npe | — |
| Gorilla | 0 | 1 | 2 | 0.38 | womm | pin | leak | — |
| TimescaleDB | 0 | 0 | 8 | 0.35 | off-by-one | judge | off-by-one | — |
| OpenTSDB | 0 | 0 | 1 | 0.11 | npe | judge | npe | — |
| VictoriaMetrics | 0 | 0 | 1 | 0.11 | npe | judge | npe | — |
| Gnocchi | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| RRDtool | 0 | 0 | 0 | 0.00 | womm | pin | off-by-one | — |
| QuestDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Beringei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Atlas (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## time-series-database
_Name a time-series database_

Works on my machine:
- [ ] Graphite
- [ ] RRDtool
- [ ] TimescaleDB
- [ ] Gorilla
- [ ] Whisper
- [ ] Atlas
- [ ] other: 

Bit Flip:
- [ ] FAME
- [ ] QuestDB
- [ ] Graphite
- [ ] FAME (database)
- [ ] Gnocchi
- [ ] Beringei
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 4 |
| filter | done | 35 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 5 |
| obvious | done | 7 |
| recall | failed | 121 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Timely (No clear named time-series store called Timely; the known Timely (timely-dataflow) is a dataflow system. Too unsure to keep.).

## Pipeline report

Generated 2026-11-29 07:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/time-series-database.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (FAME; RRDtool, Whisper, Gorilla): the owner vets them
- scripts/bank/obvious-draft/time-series-database.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 7, pass B kept 17 of 626 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Lindorm (design/recall/time-series-database-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 28/58 answers have a verified link (48%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 58 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 2 | 2 |
| Race condition | 15 | 15 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## time-series-database
_Name a time-series database_

Works on my machine:
- [ ] Graphite
- [ ] RRDtool
- [ ] TimescaleDB
- [ ] Gorilla
- [ ] Whisper
- [ ] Atlas
- [ ] other: 

Bit Flip:
- [ ] FAME
- [ ] QuestDB
- [ ] Graphite
- [ ] FAME (database)
- [ ] Gnocchi
- [ ] Beringei
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 4 |
| filter | done | 35 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 5 |
| obvious | done | 7 |
| recall | done | 6 |
| dupes | done | 0 |
| links | done | 20 |
| precision | done | 17 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/time-series-database.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:15 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): BigGraphite, Heroic, Khronus, LinDB, Metrictank, Tgres, Vaultaire, Xephon-K, Catena, Sidewinder.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/time-series-database.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 7/9; flagged (stayed in the Inbox): https://github.com/mattbostock/timbala (This is a URL, not a name. The project is Timbala, a real Prometheus-compatible TSDB, which should be entered as 'Timbala'. Heisenbug would fit that name.); https://github.com/pinusdb/pinusdb (This is a URL, not a name. The project is PinusDB, a real time-series DB, which should be entered as 'PinusDB'. Heisenbug would fit that name.))

- Accepted into their suggested tiers as (auto), no source names them (7): Newts, Machbase, Axibase Time Series Database, Vulcan, Seriesly, RedisTimeSeries, TempoIQ.
- Folded into an existing answer as an alias (1): M3 -> M3DB.
- Rejected to design/inbox-rejected/time-series-database.md: 2.
- Left for you in the Inbox: 18 (18 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:35 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 5/8; flagged (stayed in the Inbox): https://github.com/mattbostock/timbala (A bare URL, not a name. The project's name is Timbala (a Prometheus-compatible distributed TSDB); the URL form is not an answer.); https://github.com/richardartoul/tsdb-layer (A bare URL, not a name. The project is tsdb-layer, a prototype, and the URL form is not an answer.); https://github.com/pinusdb/pinusdb (A bare URL, not a name. The project name is PinusDB; the URL form is not an answer players could type.))

- Accepted into their suggested tiers as (auto), no source names them (5): Lindorm, Argus, Thanos, Informix TimeSeries, μts.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/time-series-database.md: 9.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:04 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Amazon Managed Service for Prometheus, Azure Time Series Insights, Google Cloud Managed Service for Prometheus, Promscale.
- Folded into an existing answer as an alias (3): InfluxDB 3 -> InfluxDB, InfluxDB Cloud -> InfluxDB, Timescale Cloud -> TimescaleDB.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/time-series-database.md: 4.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:46 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (5 more, 0 more flagged); flagged (stayed in the Inbox): Heracles (I can't confirm a time-series database called Heracles. The Wikipedia hit is the mythological hero. Unsure it exists as a TSDB.); TimeUnion (TimeUnion is a research paper design (LSM-based time-series store for cloud), but I'm not sure it's cited as a named store; unsure it exists as a distinct named system.); Hosted Graphite (Hosted Graphite is a commercial hosting service for Graphite, not a distinct store. Graphite already covers it, so it is an alias or variant.); ArcticDB (ArcticDB (Man Group) is a DataFrame store, often used for time series, but it is not primarily a time-series database; unsure it counts. Rejected.))

- Accepted into their suggested tiers as (auto), no source names them (21): Alibaba Cloud TSDB, ByteSeries, CnosDB, Exaquantum, FactoryTalk Historian, FlashDB, GaussDB(for Influx), InfoPlus.21, KWDB, LittleTable, MarketStore, Netdata dbengine, OneTick, Oracle TimeSeries, Peregreen, Shakti, TempoDB, Tencent CTSDB, Vhayu Velocity, eDNA, tstorage.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/time-series-database.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): https://github.com/mixer/uts -> μts.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/time-series-database.md: 5.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

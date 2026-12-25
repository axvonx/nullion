# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: storage engine, database.

## storage-engine

16 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| InnoDB | 0 | 3 | 4 | 0.80 | off-by-one | judge | off-by-one | — |
| RocksDB | 0 | 1 | 30 | 0.80 | npe | counts | off-by-one | — |
| MEMORY ⚠ counts said npe | 2 | 768 | 1394 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Aria | 0 | 1 | 3 | 0.74 | race | judge | race | — |
| MyRocks | 0 | 1 | 2 | 0.67 | race | judge | race | — |
| ColumnStore | 0 | 0 | 2 | 0.27 | race | judge | race | — |
| MyISAM | 0 | 0 | 1 | 0.17 | off-by-one | judge | off-by-one | — |
| BLACKHOLE | 0 | 0 | 1 | 0.17 | womm | pin | heisenbug | — |
| Videx | 0 | 0 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| NDB Cluster | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| TempTable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mroonga | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| OQGRAPH | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| MergeTree ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PostgreSQL heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FederatedX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): MEMORY (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## storage-engine
_Name a storage engine_

Works on my machine:
- [ ] BLACKHOLE
- [ ] Mroonga
- [ ] NDB Cluster
- [ ] Blackhole
- [ ] TempTable
- [ ] other: 

Bit Flip:
- [ ] OQGRAPH
- [ ] TempTable
- [ ] PostgreSQL heap
- [ ] Maria
- [ ] Videx
- [ ] OQGraph
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 3 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 15 |
| obvious | done | 17 |
| recall | failed | 90 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: CSV (Bare name is the CSV file format, which is Out. The MySQL CSV engine exists, but this answer does not name it. Heisenbug is also too deep for a name most people read as a format.).

## Pipeline report

Generated 2026-11-29 02:39 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/storage-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (OQGRAPH; BLACKHOLE, Mroonga, NDB Cluster): the owner vets them
- scripts/bank/obvious-draft/storage-engine.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 13, pass B kept 14 of 349 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: ISAM (design/recall/storage-engine-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 35/64 answers have a verified link (55%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 64 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 5 | 5 |
| Race condition | 22 | 22 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## storage-engine
_Name a storage engine_

Works on my machine:
- [ ] BLACKHOLE
- [ ] Mroonga
- [ ] NDB Cluster
- [ ] Blackhole
- [ ] TempTable
- [ ] other: 

Bit Flip:
- [ ] OQGRAPH
- [ ] TempTable
- [ ] PostgreSQL heap
- [ ] Maria
- [ ] Videx
- [ ] OQGraph
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 3 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 15 |
| obvious | done | 17 |
| recall | done | 9 |
| dupes | done | 0 |
| links | done | 34 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Gemini, MMAPv1.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:19 UTC (Sonnet; precision check 7/8; flagged (stayed in the Inbox): MERGE (MERGE is a real MariaDB/MySQL pluggable engine listed on the MariaDB engines page, but the bare word is a common English word (alias rule) and the ClickHouse evidence is MergeTree, a different engine. Too generic as an entry.))

- Accepted into their suggested tiers as (auto), no source names them (7): ISAM, MapDB, PalDB, SphinxSE, SwayDB, TideSQL, Xodus.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:46 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): DuckDB, MERGE, FEDERATED, SEQUENCE, VIDEX Storage Engine.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 4.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): DBM, Verneuil, cdb, Hekaton.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:34 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/3; flagged (stayed in the Inbox): whippet-db (Found only on an awesome-db list; I can't confirm it's a real, named storage engine. Unsure it exists, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (2): InfinityDB, Perst.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:01 UTC (Sonnet; its 14 unsure to Opus, which answered 14; precision check 7/10, second sample 5/6; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): RRDtool (RRDtool is a data logging and graphing tool with a round-robin file format, not a storage engine library.); Hydra (Hydra columnar is a Postgres columnar extension/database product; ambiguous name, too generic and not clearly a named engine like Citus columnar; unsure.); Nitro (Couchbase's Nitro storage engine exists but the bare name is ambiguous (disambiguation page); not reliably identifiable as an engine.); InfluxDB IOx (IOx is InfluxDB's whole database server/engine rewrite built on Arrow/DataFusion, not a standalone storage engine; the engine under InfluxDB is TSM. Product, not a library.))

- Accepted into their suggested tiers as (auto), no source names them (12): BlobDB, Couchstore, FlashStore, Infobright, Magma, OrioleDB, Prometheus TSDB, MongoRocks, SDBM, Speedb, Whisper, blackhole_am.
- Folded into an existing answer as an alias (3): eleveldb -> LevelDB, PerconaFT -> TokuFT, ft-index -> TokuFT.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 12.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:47 UTC (Sonnet; its 20 unsure to Opus, which answered 20; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (28 more, 4 more flagged); flagged (stayed in the Inbox): Hydra (Hydra is a Citus-derived columnar Postgres product/extension, not a distinct named engine; Citus columnar is the engine. Only a disambiguation page as evidence.); freecdb (freecdb is a cdb (constant database) implementation listed under DBM on Wikipedia, a library clone of a read-only format, not a distinct named engine; it is effectively a variant of cdb.); ndbm (Part of the dbm family; the DBM (computing) article covers it. It is an API/interface (new dbm) rather than a distinct engine, so treated as an alias of dbm, which is not otherwise in the bank.); AOCO (Greenplum's append-optimized column-oriented table storage format; a table type/format, not a named standalone engine. No source line.); Hypercore (TimescaleDB's Hypercore is a hybrid row-columnar table access method, which fits Table access methods sub-kind; but the Hypercore name is also an unrelated append-only log protocol. Marked false because of ambiguity and no source line.); HashKV (HashKV is a research prototype (USENIX ATC 2018) value-management technique for LSM stores built on RocksDB, not clearly a standalone named engine; unsure.); TinyCDB (TinyCDB is a cdb library implementation; cdb is a constant on-disk file format and database, with no clear engine status. Borderline, but it is a small read-only constant database library, so it is a format implementation rather than an engine.); cstore_fdw (A foreign data wrapper extension for columnar storage in PostgreSQL, not itself a storage engine; the successor Citus columnar is the engine.))

- Accepted into their suggested tiers as (auto), no source names them (40): AgateDB, Borland Database Engine, C-ISAM, DeltaTree, FAWN-DS, InfiniDB, KVell, LLAMA, LotusDB, MVStore, Masstree, PebblesDB, Persistit, Persy, Plasma, Q4M, Raima, Record Management Services, Redwood, RoseDB, SILT, ScaleDB, TerarkDB, Tianmu, ToplingDB, VSAM, VertiPaq, WiscKey, Wisconsin Storage System, X-Engine, Zedstore, ZoneTree, c-tree, goleveldb, moss, solidDB for MySQL, TDB, Microsoft Access Database Engine, Record Management Services (RMS), Enscribe.
- Folded into an existing answer as an alias (3): LevelDB JNI -> LevelDB, RocksDB-Cloud -> RocksDB, Shore-MT -> Shore Storage Manager.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 12.
- Left for you in the Inbox: 14 (14 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 0/1; flagged (rejected): pblIsam GPL implementation written in C [ 11 ] (Prose fragment: the answer includes a description and citation marker copied from the Wikipedia ISAM list. The underlying library, pblIsam, would qualify and should be re-added under that name alone.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): FairCom DB -> c-tree.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/storage-engine.md: 13.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

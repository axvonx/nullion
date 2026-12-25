# Scoring: storage-engine (Name a storage engine)

158 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 12 (8%) | 12 | 0 |
| leak | 22 (14%) | 22 | 0 |
| race | 9 (6%) | 9 | 0 |
| heisenbug | 113 (72%) | 113 | 0 |

Same tier as today: 158/158 (100%).

## Off-by-one (2)

InnoDB 4.2 [823c 4862q 1f 0s 89p], SQLite 3.9 [11989c 95145q 63f 0s 5814p]

## Null pointer exception (12)

LevelDB 3.1 [692c 417q 39f 39581s 53p], MyISAM 3.0 [184c 1091q 0f 0s 28p], MEMORY 2.9 [0c 0q 1f 0s 0p], RocksDB 2.9 [1130c 492q 26f 32346s 188p], goleveldb 2.8 [0c 0q 0f 0s 1p], CSV 2.7 [0c 0q 0f 0s 0p], WiredTiger 2.7 [108c 174q 13f 0s 14p], Aria 2.7 [51c 0q 1f 0s 0p], Pebble 2.5 [0c 0q 0f 0s 0p], Berkeley DB 2.4 [0c 507q 2f 0s 25p], DBM 2.2 [0c 0q 0f 0s 0p], XtraDB 2.0 [51c 63q 0f 0s 5p]

## Memory leak (22)

BoltDB 1.9 [0c 41q 3f 0s 12p], NDB Cluster 1.9 [0c 318q 1f 0s 3p], LMDB 1.8 [2113c 261q 51f 0s 98p], ISAM 1.6 [0c 67q 1f 0s 22p], DuckDB 1.6 [5945c 276q 23f 0s 1680p], GDBM 1.6 [0c 45q 52f 0s 4p], ColumnStore 1.4 [0c 205q 0f 0s 3p], TokuDB 1.4 [46c 51q 0f 0s 2p], Kyoto Cabinet 1.2 [0c 45q 24f 0s 2p], MapDB 1.2 [0c 100q 1f 0s 1p], VSAM 1.2 [0c 59q 0f 0s 20p], Btrieve 1.1 [253c 43q 0f 0s 11p], Tokyo Cabinet 1.1 [0c 78q 19f 0s 4p], FEDERATED 1.1 [0c 138q 0f 0s 0p], Berkeley DB Java Edition 1.0 [0c 85q 0f 0s 2p], ESENT 0.9 [238c 56q 0f 0s 0p], Infobright 0.8 [0c 40q 0f 0s 1p], InfiniDB 0.8 [0c 35q 0f 0s 1p], Chronicle Map 0.6 [0c 121q 0f 0s 0p], Xodus 0.4 [0c 105q 1f 0s 7p], Titan 0.0* [0c 958q 1f 0s 0p], c-tree 0.0* [0c 58q 1f 0s 0p]

## Race condition (9)

MyRocks 1.9 [105c 0q 0f 0s 20p], Microsoft Access Database Engine 1.4 [0c 12q 0f 0s 1p], Badger 1.2 [0c 10q 3f 0s 7p], Hekaton 1.1 [0c 16q 0f 0s 3p], Sparkey 0.8 [0c 0q 4f 1211s 0p], SlateDB 0.7 [0c 0q 0f 0s 37p], OrioleDB 0.7 [0c 0q 0f 0s 72p], ForestDB 0.6 [0c 0q 2f 1333s 1p], UnQLite 0.6 [0c 17q 8f 2322s 1p]

## Heisenbug (113)

PostgreSQL heap 1.9 [0c 0q 0f 0s 3p], MMAPv1 1.8 [0c 0q 0f 0s 0p], FASTER 1.7 [0c 1q 1f 0s 0p], Archive 1.7 [0c 0q 1f 0s 0p], WiscKey 1.7 [0c 0q 0f 0s 1p], Jet 1.7 [0c 0q 0f 0s 2p], MergeTree 1.6 [0c 0q 0f 0s 16p], Prometheus TSDB 1.6 [0c 0q 0f 0s 0p], Gorilla 1.5 [0c 0q 9f 0s 0p], Bitcask 1.4 [203c 0q 0f 0s 13p], DocDB 1.4 [0c 0q 0f 0s 0p], KVell 1.4 [0c 0q 0f 0s 0p], X-Engine 1.3 [0c 0q 3f 0s 0p], redb 1.3 [0c 0q 0f 0s 0p], Stasis 1.2 [0c 0q 2f 0s 0p], SILT 1.2 [0c 0q 0f 0s 0p], HyperLevelDB 1.2 [0c 0q 1f 0s 0p], SDBM 1.2 [0c 0q 1f 0s 1p], TSM 1.1 [0c 0q 0f 0s 0p], MERGE 1.1 [0c 0q 0f 0s 0p], MDBM 1.1 [0c 0q 0f 0s 0p], Falcon 1.1 [10c 0q 11f 0s 0p], Gemini 1.1 [0c 0q 0f 0s 0p], VertiPaq 1.1 [0c 0q 0f 0s 1p], TempTable 1.0 [0c 0q 0f 0s 0p], moss 1.0 [0c 0q 3f 346s 0p], cdb 1.0 [0c 0q 0f 0s 1p], Redwood 1.0 [0c 0q 1f 0s 0p], sled 1.0* [0c 0q 1f 0s 0p], Whisper 1.0* [0c 0q 6f 0s 0p], Borland Database Engine 1.0 [268c 0q 0f 0s 2p], Spider 0.9 [0c 0q 6f 0s 0p], BabuDB 0.9 [0c 0q 0f 0s 0p], DeltaTree 0.9 [0c 0q 0f 0s 0p], Persistit 0.9 [0c 0q 0f 0s 0p], TDB 0.9 [0c 0q 0f 0s 6p], Neo4j native store 0.9 [0c 0q 0f 0s 0p], Pogreb 0.9 [0c 0q 0f 0s 0p], NuDB 0.9 [0c 0q 1f 0s 0p], Magma 0.9 [0c 0q 7f 0s 0p], Persy 0.9 [0c 0q 0f 0s 0p], HanoiDB 0.9 [0c 0q 0f 0s 0p], Masstree 0.9 [0c 0q 0f 0s 2p], memtx 0.9 [0c 0q 0f 0s 0p], ScaleDB 0.8 [0c 0q 0f 0s 0p], Plasma 0.8 [0c 0q 6f 0s 0p], Sophia 0.8 [0c 0q 3f 0s 0p], MVStore 0.8 [0c 0q 0f 0s 0p], PebblesDB 0.8 [0c 0q 0f 0s 0p], C-ISAM 0.8 [0c 0q 0f 0s 1p], MongoRocks 0.8 [0c 0q 0f 0s 0p], libmdbx 0.8 [0c 0q 4f 0s 2p], NutsDB 0.8 [0c 0q 0f 0s 0p], Speedb 0.8 [0c 0q 1f 0s 0p], IonDB 0.8 [0c 0q 0f 0s 0p], zheap 0.7 [0c 0q 0f 0s 3p], Metakit 0.7 [0c 0q 8f 0s 1p], TerarkDB 0.7 [0c 0q 0f 0s 2p], Shore Storage Manager 0.7 [0c 0q 1f 0s 0p], Citus columnar 0.7 [0c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

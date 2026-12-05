# Scoring: storage-engine (Name a storage engine)

64 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 10 (16%) | 10 | 0 |
| leak | 10 (16%) | 10 | 0 |
| race | 2 (3%) | 2 | 0 |
| heisenbug | 40 (62%) | 40 | 0 |

Same tier as today: 64/64 (100%).

## Off-by-one (2)

InnoDB 4.2 [823c 4862q 1f 0s], SQLite 3.9 [11989c 95145q 63f 0s]

## Null pointer exception (10)

LevelDB 3.1 [692c 417q 39f 39581s], MyISAM 3.0 [184c 1091q 0f 0s], MEMORY 2.9 [0c 0q 1f 0s], RocksDB 2.9 [1130c 492q 26f 32346s], CSV 2.7 [0c 0q 0f 0s], WiredTiger 2.7 [108c 174q 13f 0s], Aria 2.7 [51c 0q 1f 0s], Pebble 2.5 [0c 0q 0f 0s], Berkeley DB 2.4 [0c 507q 2f 0s], XtraDB 2.0 [51c 63q 0f 0s]

## Memory leak (10)

BoltDB 1.9 [0c 41q 3f 0s], LMDB 1.8 [2113c 261q 51f 0s], GDBM 1.6 [0c 45q 52f 0s], ColumnStore 1.4 [0c 205q 0f 0s], TokuDB 1.4 [46c 51q 0f 0s], Kyoto Cabinet 1.2 [0c 45q 24f 0s], Btrieve 1.1 [253c 43q 0f 0s], Tokyo Cabinet 1.1 [0c 78q 19f 0s], ESENT 0.9 [238c 56q 0f 0s], Titan 0.0* [0c 958q 1f 0s]

## Race condition (2)

Badger 1.2 [0c 10q 3f 0s], ForestDB 0.6 [0c 0q 2f 1333s]

## Heisenbug (40)

PostgreSQL heap 1.9 [0c 0q 0f 0s], NDB Cluster 1.9 [0c 2q 0f 0s], MyRocks 1.9 [105c 0q 0f 0s], MMAPv1 1.8 [0c 0q 0f 0s], FASTER 1.7 [0c 1q 1f 0s], Archive 1.7 [0c 0q 1f 0s], Jet 1.7 [0c 0q 0f 0s], MergeTree 1.6 [0c 0q 0f 0s], Gorilla 1.5 [0c 0q 9f 0s], Bitcask 1.4 [203c 0q 0f 0s], DocDB 1.4 [0c 0q 0f 0s], Stasis 1.2 [0c 0q 2f 0s], HyperLevelDB 1.2 [0c 0q 1f 0s], TSM 1.1 [0c 0q 0f 0s], Falcon 1.1 [10c 0q 11f 0s], Gemini 1.1 [0c 0q 0f 0s], TempTable 1.0 [0c 0q 0f 0s], Berkeley DB Java Edition 1.0 [0c 0q 0f 0s], sled 1.0* [0c 0q 1f 0s], Spider 0.9 [0c 0q 6f 0s], Neo4j native store 0.9 [0c 0q 0f 0s], NuDB 0.9 [0c 0q 1f 0s], memtx 0.9 [0c 0q 0f 0s], Sophia 0.8 [0c 0q 3f 0s], zheap 0.7 [0c 0q 0f 0s], Citus columnar 0.7 [0c 0q 0f 0s], TokuFT 0.7 [0c 0q 0f 0s], Vinyl 0.7 [0c 0q 3f 0s], FederatedX 0.7 [0c 0q 0f 0s], Sanakirja 0.6 [0c 0q 0f 0s], Mroonga 0.6 [0c 0q 2f 0s], CONNECT 0.6 [0c 0q 0f 0s], Fjall 0.6 [0c 0q 0f 0s], QDBM 0.6 [0c 0q 17f 0s], PBXT 0.5 [0c 3q 0f 0s], hamsterdb 0.4 [0c 3q 1f 0s], Videx 0.3 [0c 0q 0f 0s], Tkrzw 0.3 [0c 0q 8f 0s], HaloDB 0.2 [0c 0q 0f 0s], SkimpyStash 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

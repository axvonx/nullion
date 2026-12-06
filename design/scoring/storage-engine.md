# Scoring: storage-engine (Name a storage engine)

64 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 10 (16%) | 10 | 0 |
| leak | 10 (16%) | 10 | 0 |
| race | 3 (5%) | 2 | 0 |
| heisenbug | 39 (61%) | 40 | 0 |

Same tier as today: 63/64 (98%).

## Off-by-one (2)

InnoDB 4.2 [823c 4862q 1f 0s 89p], SQLite 3.9 [11989c 95145q 63f 0s 5814p]

## Null pointer exception (10)

LevelDB 3.1 [692c 417q 39f 39581s 53p], MyISAM 3.0 [184c 1091q 0f 0s 28p], MEMORY 2.9 [0c 0q 1f 0s 0p], RocksDB 2.9 [1130c 492q 26f 32346s 188p], CSV 2.7 [0c 0q 0f 0s 0p], WiredTiger 2.7 [108c 174q 13f 0s 14p], Aria 2.7 [51c 0q 1f 0s 0p], Pebble 2.5 [0c 0q 0f 0s 0p], Berkeley DB 2.4 [0c 507q 2f 0s 25p], XtraDB 2.0 [51c 63q 0f 0s 5p]

## Memory leak (10)

BoltDB 1.9 [0c 41q 3f 0s 12p], LMDB 1.8 [2113c 261q 51f 0s 98p], GDBM 1.6 [0c 45q 52f 0s 4p], ColumnStore 1.4 [0c 205q 0f 0s 3p], TokuDB 1.4 [46c 51q 0f 0s 2p], Kyoto Cabinet 1.2 [0c 45q 24f 0s 2p], Btrieve 1.1 [253c 43q 0f 0s 11p], Tokyo Cabinet 1.1 [0c 78q 19f 0s 4p], ESENT 0.9 [238c 56q 0f 0s 0p], Titan 0.0* [0c 958q 1f 0s 0p]

## Race condition (3)

MyRocks 1.9 [105c 0q 0f 0s 20p], Badger 1.2 [0c 10q 3f 0s 7p], ForestDB 0.6 [0c 0q 2f 1333s 1p]

## Heisenbug (39)

PostgreSQL heap 1.9 [0c 0q 0f 0s 3p], NDB Cluster 1.9 [0c 2q 0f 0s 3p], MMAPv1 1.8 [0c 0q 0f 0s 0p], FASTER 1.7 [0c 1q 1f 0s 0p], Archive 1.7 [0c 0q 1f 0s 0p], Jet 1.7 [0c 0q 0f 0s 2p], MergeTree 1.6 [0c 0q 0f 0s 16p], Gorilla 1.5 [0c 0q 9f 0s 0p], Bitcask 1.4 [203c 0q 0f 0s 13p], DocDB 1.4 [0c 0q 0f 0s 0p], Stasis 1.2 [0c 0q 2f 0s 0p], HyperLevelDB 1.2 [0c 0q 1f 0s 0p], TSM 1.1 [0c 0q 0f 0s 0p], Falcon 1.1 [10c 0q 11f 0s 0p], Gemini 1.1 [0c 0q 0f 0s 0p], TempTable 1.0 [0c 0q 0f 0s 0p], Berkeley DB Java Edition 1.0 [0c 0q 0f 0s 2p], sled 1.0* [0c 0q 1f 0s 0p], Spider 0.9 [0c 0q 6f 0s 0p], Neo4j native store 0.9 [0c 0q 0f 0s 0p], NuDB 0.9 [0c 0q 1f 0s 0p], memtx 0.9 [0c 0q 0f 0s 0p], Sophia 0.8 [0c 0q 3f 0s 0p], zheap 0.7 [0c 0q 0f 0s 3p], Citus columnar 0.7 [0c 0q 0f 0s 1p], TokuFT 0.7 [0c 0q 0f 0s 0p], Vinyl 0.7 [0c 0q 3f 0s 0p], FederatedX 0.7 [0c 0q 0f 0s 0p], Sanakirja 0.6 [0c 0q 0f 0s 5p], Mroonga 0.6 [0c 0q 2f 0s 0p], CONNECT 0.6 [0c 0q 0f 0s 0p], Fjall 0.6 [0c 0q 0f 0s 14p], QDBM 0.6 [0c 0q 17f 0s 0p], PBXT 0.5 [0c 3q 0f 0s 0p], hamsterdb 0.4 [0c 3q 1f 0s 0p], Videx 0.3 [0c 0q 0f 0s 0p], Tkrzw 0.3 [0c 0q 8f 0s 2p], HaloDB 0.2 [0c 0q 0f 0s 1p], SkimpyStash 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

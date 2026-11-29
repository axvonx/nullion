# Name a storage engine
id: storage-engine · domain: data-graphics-algorithms · status: draft
> Any named storage engine or embedded key-value storage backend, as a standalone project or a database's pluggable engine.

## Off-by-one
- InnoDB | innobase | InnoDB engine | MySQL InnoDB (auto)
- MyISAM | MyISAM engine (auto)
- LevelDB | Google LevelDB (auto)
- SQLite | SQLite3 (auto)

## Works on my machine
- NDB Cluster | ndb
- BLACKHOLE
- Mroonga

## Null pointer exception
- RocksDB | Facebook RocksDB (auto)
- WiredTiger | WT engine (auto)
- LMDB | Lightning Memory-Mapped Database | Lightning MDB (auto)
- Berkeley DB | Berkeley Database | BDB | Sleepycat DB (auto)

## Memory leak
- Pebble (auto)
- TokuDB (auto)
- Kyoto Cabinet (auto)
- Sophia (auto)
- ForestDB (auto)

## Race condition
- Aria | maria (auto)
- ColumnStore | MariaDB ColumnStore (auto)
- MergeTree | ClickHouse MergeTree (auto)
- MyRocks (auto)
- Btrieve (auto)
- Archive (auto)
- XtraDB | Percona XtraDB (auto)
- TSM (auto)
- Neo4j native store (auto)
- HaloDB (auto)
- sled (auto)
- GDBM | GNU dbm (auto)
- Gorilla (auto)
- TokuFT (auto)
- Titan (auto)
- QDBM | Quick Database Manager (auto)
- Berkeley DB Java Edition (auto)
- Falcon (auto)
- ESENT | Extensible Storage Engine (auto)
- FASTER | FASTER KV (auto)
- BoltDB | bbolt (auto)
- Jet | Microsoft Jet (auto)

## Heisenbug
- TempTable (auto)
- MEMORY (auto)
- PostgreSQL heap (auto)
- Videx (auto)
- FederatedX (auto)
- Bitcask (auto)
- Badger | BadgerDB (auto)
- Tokyo Cabinet (auto)
- Vinyl | Tarantool Vinyl (auto)
- CSV (auto)
- Citus columnar (auto)
- zheap (auto)
- memtx | Tarantool memtx (auto)
- HyperLevelDB (auto)
- SkimpyStash (auto)
- hamsterdb (auto)
- Tkrzw (auto)
- PBXT | Primebase XT (auto)
- Spider (auto)
- CONNECT | MariaDB CONNECT (auto)
- DocDB (auto)
- NuDB (auto)
- Sanakirja (auto)
- Stasis (auto)
- Fjall (auto)

## Bit Flip
- OQGRAPH

## Inbox
- ISAM (suggested: leak)

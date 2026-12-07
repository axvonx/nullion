# Name a storage engine
id: storage-engine · domain: data-graphics-algorithms · status: approved
> Any named storage engine or embedded key-value storage backend, as a standalone project or a database's pluggable engine.

## Off-by-one
- InnoDB | innobase | InnoDB engine | MySQL InnoDB (auto)
- SQLite | SQLite3 (auto)

## Works on my machine
- BLACKHOLE

## Null pointer exception
- RocksDB | Facebook RocksDB (auto)
- WiredTiger | WT engine (auto)
- Berkeley DB | Berkeley Database | BDB | Sleepycat DB (auto)
- MyISAM | MyISAM engine (auto)
- LevelDB | Google LevelDB (auto)
- Pebble (auto)
- Aria | maria (auto)
- XtraDB | Percona XtraDB (auto)
- MEMORY (auto)
- CSV (auto)

## Memory leak
- TokuDB (auto)
- Kyoto Cabinet (auto)
- LMDB | Lightning Memory-Mapped Database | Lightning MDB (auto)
- ColumnStore | MariaDB ColumnStore (auto)
- Btrieve (auto)
- GDBM | GNU dbm (auto)
- Titan (auto)
- ESENT | Extensible Storage Engine (auto)
- BoltDB | bbolt (auto)
- Tokyo Cabinet (auto)
- ISAM (auto)
- PalDB (auto)
- FEDERATED | FEDERATED Storage Engine (auto)

## Race condition
- ForestDB (auto)
- Badger | BadgerDB (auto)
- MyRocks (auto)
- SphinxSE (auto)
- Xodus (auto)
- DuckDB (auto)
- MERGE (auto)
- SEQUENCE | SEQUENCE Storage Engine (auto)

## Heisenbug
- TempTable (auto)
- PostgreSQL heap (auto)
- Videx (auto)
- FederatedX (auto)
- Bitcask (auto)
- Vinyl | Tarantool Vinyl (auto)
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
- NDB Cluster | ndb (auto)
- Mroonga (auto)
- Sophia (auto)
- MergeTree | ClickHouse MergeTree (auto)
- Archive (auto)
- TSM (auto)
- Neo4j native store (auto)
- HaloDB (auto)
- sled (auto)
- Gorilla (auto)
- TokuFT (auto)
- QDBM | Quick Database Manager (auto)
- Berkeley DB Java Edition (auto)
- Falcon (auto)
- FASTER | FASTER KV (auto)
- Jet | Microsoft Jet (auto)
- MMAPv1 (auto)
- Gemini (auto)
- MapDB (auto)
- SwayDB (auto)
- TideSQL (auto)
- VIDEX Storage Engine (auto)

## Bit Flip
- OQGRAPH

## Inbox
- DBM (suggested: npe)
- Verneuil (suggested: race)
- whippet-db (suggested: heisenbug)
- Apache Kudu (suggested: race)
- cdb (suggested: race)
- Hekaton (suggested: race)
- InfinityDB (suggested: heisenbug)
- Perst (suggested: heisenbug)
- Simple Sloppy Semantic Database (suggested: heisenbug)
- solidDB (suggested: race)

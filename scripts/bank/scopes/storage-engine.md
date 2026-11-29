# Scope: Name a storage engine
id: storage-engine · by: claude (draft: the owner may veto any line)

The software component that stores, indexes and retrieves records on disk or in memory, either embedded in another program or shipped as a library in its own right. It is the layer under a database's query processing, not the database itself. Counts whether the engine is pluggable inside a server (InnoDB, MyRocks), a standalone embedded library (LevelDB, LMDB), or a server's own internal store (Tarantool's Vinyl). Covers current and historical engines alike. A named design only counts when a real engine carries that name.

## Sub-kinds
- B-tree engines: InnoDB, WiredTiger, Berkeley DB, LMDB, Btrfs-free embedded stores such as Tokyo Cabinet's B+ tree mode
- LSM engines: LevelDB, RocksDB, Pebble (CockroachDB), Sophia, Vinyl (Tarantool)
- Log-structured and hash engines: Bitcask (Riak), Kyoto Cabinet's hash DB, HaloDB, SkimpyStash
- Fractal and buffered-tree engines: TokuDB, TokuFT
- Pluggable MySQL engines: MyISAM, Aria, MyRocks, Memory (formerly Heap)
- Table access methods: PostgreSQL's heap, zheap, and the Citus columnar engine
- Columnar and time-series engines: ClickHouse MergeTree, InfluxDB's TSM, Gorilla
- Graph and document stores' native engines: Neo4j's native store, MongoDB's WiredTiger integration, ForestDB

## In
- Any engine known by its own name, whether it ships separately (RocksDB), inside a server (InnoDB), or as a server's internal store (Vinyl).
- Historical engines that were real products: Berkeley DB, Gemini, Btrieve, dBase's native file engines when named.
- Engines named by their project name when that is how people say it ("LevelDB", "Badger").

## Out
- Whole database servers and products: PostgreSQL, MySQL, Oracle, Cassandra, MongoDB. The engine under them counts; the server does not.
- Generic categories: "key-value store", "column store", "in-memory database", "document store", "embedded database".
- Index and data-structure names: B-tree, LSM-tree, skip list, hash table, Bloom filter. These are designs, not engines.
- File systems: ext4, ZFS, btrfs, XFS, HDFS. A file system is not a storage engine.
- File and table formats: Parquet, ORC, SSTable, Apache Arrow, the WAL as a mechanism.
- Config and API names: `innodb_buffer_pool_size`, `ENGINE=InnoDB`, `default_storage_engine`, a driver's `Storage` interface.
- Query languages and ORMs' backend adapters.

## Examples
- off-by-one: InnoDB, MyISAM, LevelDB, RocksDB, SQLite
- npe: WiredTiger, Bitcask, LMDB, Berkeley DB, Badger
- leak: TokuDB, Kyoto Cabinet, ForestDB, Sophia, Pebble
- race: Sled, HaloDB, Titan, Aria, Gorilla
- heisenbug: Tokyo Cabinet, hamsterdb, Vinyl, SkimpyStash, Memory

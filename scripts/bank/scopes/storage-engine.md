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
- Krati (align 2026-12-14: Persistent embedded key-value store library, not a server.)
- Shore Storage Manager (align 2026-12-14: A storage manager library, which is an engine.)
- Sparkey (align 2026-12-14: Embedded key-value storage library from Spotify.)
- UnQLite (align 2026-12-14: Embedded key-value and document store library.)
- libmdbx (align 2026-12-14: Embedded B-tree engine library derived from LMDB.)
- redb (align 2026-12-14: Embedded Rust B-tree key-value storage engine.)
- Chronicle Map (align 2026-12-14: Embedded off-heap key-value store library.)
- Metakit (align 2026-12-14: Embedded database library, a storage engine.)
- BabuDB (align 2026-12-14: Embedded LSM key-value store library.)
- BuntDB (align 2026-12-14: Embedded in-memory key-value store library.)
- DBreeze (align 2026-12-14: Embedded .NET storage engine library.)
- EmbedDB (align 2026-12-14: Embedded time-series storage engine for microcontrollers.)
- IonDB (align 2026-12-14: Embedded key-value storage engine for microcontrollers.)
- LeanStore (align 2026-12-14: Research storage engine, named by its own name.)
- MDBM (align 2026-12-14: Embedded hash-based key-value store library from Yahoo.)
- NutsDB (align 2026-12-14: Embedded Go key-value storage library.)
- SlateDB (align 2026-12-14: Embedded LSM storage engine on object storage.)
- SplinterDB (align 2026-12-14: Embedded key-value storage engine library.)
- TidesDB (align 2026-12-14: Embedded LSM storage engine library.)
- Tonbo (align 2026-12-14: Embedded LSM storage engine in Rust.)
- Vedis (align 2026-12-14: Embedded key-value store library, sibling of UnQLite.)
- nessDB (align 2026-12-14: Embedded LSM key-value storage engine.)
- FlashDB (align 2026-12-14: Embedded key-value and time-series database library.)
- HanoiDB (align 2026-12-14: Erlang LSM-style storage engine library.)
- Pogreb (align 2026-12-14: Embedded Go key-value store library.)

## Out
- Standalone database servers and products you run and query as a whole: PostgreSQL, MySQL, Oracle, Cassandra, MongoDB. The engine under them counts; the server does not. Embeddable key-value or storage libraries that are themselves engines (libmdbx, redb, Sparkey, SlateDB) count even if called databases.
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

## Rulings
- 2026-12-14 · Krati is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Shore Storage Manager is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Sparkey is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · UnQLite is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · libmdbx is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · redb is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Chronicle Map is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Metakit is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · BabuDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · BuntDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · DBreeze is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · EmbedDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · IonDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · LeanStore is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · MDBM is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · NutsDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · SlateDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · SplinterDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · TidesDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Tonbo is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Vedis is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · nessDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · FlashDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · HanoiDB is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Pogreb is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · the Out line on database tests the property, not the label (GitHub #9; was: "Whole database servers and products: PostgreSQL, MySQL, Oracle, Cassandra, MongoDB. The engine under them counts; the server does not.") · by: align (Sonnet, from the hybrids' rulings) · owner may veto

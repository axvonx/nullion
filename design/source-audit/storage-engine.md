# Source audit: storage-engine (Name a storage engine)

Status draft, 64 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Columnar and time-series engines · ~5 in bank · 5 verified missing

Missing: Prometheus TSDB, Whisper, RRDtool, MonetDB, Apache Kudu

- ✗ wiki `Category:Time series databases`: no such category in the local index
- ~ github `ClickHouse/ClickHouse src/Storages`: 249 entries, 2 already in the bank, 247 new (shares almost nothing with the bank: probably not a list of this category). New: AlterCommands, AlterCommands, ArrowFlight, BigQuery, CMakeLists, Cache, CheckResults, ColumnDefault, ColumnDefault, ColumnDependency

## Graph and document stores' native engines · ~3 in bank · 5 verified missing

Missing: Couchstore, Voron, MMFiles, plocal, Magma

- ~ wiki `Category:Graph databases`: 49 entries, 0 already in the bank, 49 new (shares almost nothing with the bank: probably not a list of this category). New: AllegroGraph, Amazon Neptune, Apache Jena, ArangoDB, Blazegraph, Data Catalog Vocabulary, DataStax, FlockDB, GUN, Graph Style Sheets
- ~ wiki `Category:Document-oriented databases`: 22 entries, 0 already in the bank, 22 new (shares almost nothing with the bank: probably not a list of this category). New: Aerospike, Amazon DocumentDB, Amazon SimpleDB, Apache CouchDB, ArangoDB, BSON, Clusterpoint, Cosmos DB, Couchbase Server, CrateDB

## Log-structured and hash engines · ~11 in bank · 4 verified missing

Missing: ndbm, sdbm, Aerospike, SILT

- ✗ wiki `Category:Key-value stores`: no such category in the local index
- ✓ local `refs/wikipedia-lists/List_of_data_structures.json`: a file (14257 bytes) naming 0 of the missing: needs an extract regex to harvest

## B-tree engines · ~14 in bank · 3 verified missing

Missing: redb, Persistit, H2 MVStore

- ✓ wiki `Category:Embedded databases`: 17 entries, 6 already in the bank, 11 new. New: Apache IoTDB, DBM, DuckDB, EXtremeDB, Embedded database, Empress Embedded Database, H2 Database Engine, HSQLDB, InfinityDB, Mimer SQL
- ✓ local `refs/wikipedia-lists/Comparison_of_relational_database_management_systems.json`: a file (160667 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `mysql/mysql-server storage/innobase`: 40 entries, 1 already in the bank, 39 new (shares almost nothing with the bank: probably not a list of this category). New: CMakeLists, COPYING.Google, COPYING.Percona, api, arch, btr, buf, clone, data, ddl

## Pluggable MySQL engines · ~22 in bank · 3 verified missing

Missing: MERGE, S3, SphinxSE

- ✓ github `mysql/mysql-server storage`: 13 entries, 7 already in the bank, 6 new. New: example, federated, heap, myisammrg, perfschema, secondary engine mock
- ✓ github `MariaDB/server storage`: 23 entries, 14 already in the bank, 9 new. New: duckdb, example, federated, heap, myisammrg, perfschema, sequence, sphinx, test sql discovery
- ✗ local `src/postgres/src/backend/access`: no such path under ~/nullion-corpora

## Table access methods · ~3 in bank · 3 verified missing

Missing: OrioleDB, Zedstore, Hydra

- ~ github `postgres/postgres src/backend/access`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: brin, common, gin, gist, hash, heap, index, meson, nbtree, rmgrdesc
- ✗ local `src/postgres/src/backend/access`: no such path under ~/nullion-corpora

## LSM engines · ~10 in bank · 1 verified missing

Missing: SplinterDB

- ✗ wiki `Category:Key-value stores`: no such category in the local index
- ~ github `google/leveldb db`: 44 entries, 0 already in the bank, 44 new (shares almost nothing with the bank: probably not a list of this category). New: autocompact test, builder, builder, c, c test, corruption test, db impl, db impl, db iter, db iter

## Fractal and buffered-tree engines · ~2 in bank · 1 verified missing

Missing: BetrFS

- ✓ wiki `Category:Embedded databases`: 17 entries, 6 already in the bank, 11 new. New: Apache IoTDB, DBM, DuckDB, EXtremeDB, Embedded database, Empress Embedded Database, H2 Database Engine, HSQLDB, InfinityDB, Mimer SQL

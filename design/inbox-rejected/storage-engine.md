# Rejected from the storage-engine Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- immudb (suggested: heisenbug) — immudb is a whole immutable database product, not an engine.
- H2 (suggested: npe) — H2 is a full database server/product, though it has MVStore internally.
- Memcached (suggested: npe) — Memcached is a caching server, not a storage engine.
- lmdbjava (suggested: race) — lmdbjava is a Java binding for LMDB, not an engine.

## 2026-12-07

- Apache Kudu (suggested: race) — Kudu is a whole columnar data store/server product, not an engine under a database.
- Simple Sloppy Semantic Database (suggested: heisenbug) — Semantic database product/tool, not a storage engine.
- solidDB (suggested: race) — solidDB is a whole database management system, so out of scope.

## 2026-12-22

- Akumuli (suggested: race) — Standalone time-series database server, not a pluggable or embedded engine.
- BTrDB (suggested: heisenbug) — Berkeley Tree Database is a whole time-series database server.
- BetrFS (suggested: heisenbug) — A file system, which is out of scope.
- Bw-Tree (suggested: heisenbug) — A data structure, not an engine.
- C-Store (suggested: heisenbug) — Research column-store DBMS as a whole system, not an engine.
- Cask (suggested: heisenbug) — Not a known storage engine; likely confused with Bitcask.
- Cassandra | Cassandra storage engine (suggested: npe) — Database server, out of scope.
- CouchDB | CouchDB B-tree (suggested: leak) — Database server, out of scope.
- MonetDB (suggested: leak) — Standalone column-store database server.
- Neon | Neon storage (suggested: race) — Serverless Postgres service and storage layer, not a named engine.
- Riak LevelDB backend (suggested: race) — Description of a backend, not a named engine.
- VictoriaMetrics (suggested: leak) — Time-series database server product, not a separately named engine.

## 2026-12-23

- NitroEDB (suggested: heisenbug) — Couchbase's engine is called Nitro; 'NitroEDB' is not a real name.
- Advantage Database Server (suggested: leak) — A whole client-server database product, out of scope.
- BDAM (suggested: race) — IBM access method, not a named storage engine product.
- BPAM (suggested: race) — IBM mainframe access method, not a named storage engine.
- BSAM (suggested: race) — IBM mainframe access method, not a named storage engine.
- DataFlex (suggested: race) — A programming language and development product, not an engine.
- Files-11 (suggested: heisenbug) — Files-11 is a file system, excluded.
- FoxPro (suggested: leak) — A whole Xbase DBMS and language product.
- OAM (suggested: heisenbug) — IBM access method, not a named storage engine.
- QSAM (suggested: leak) — IBM sequential access method, not a named storage engine.
- XDAP (suggested: heisenbug) — Mainframe access method, not a storage engine.
- sdbm.bun (suggested: heisenbug) — An archive filename for sdbm, not a name players use.

## 2026-12-25

- whippet-db (suggested: heisenbug) — the precision check: Found only on an awesome-db list; I can't confirm it's a real, named storage engine. Unsure it exists, so rejected.
- Hydra | Hydra columnar (suggested: heisenbug) — the precision check: Hydra is a Citus-derived columnar Postgres product/extension, not a distinct named engine; Citus columnar is the engine. Only a disambiguation page as evidence.
- InfluxDB IOx | IOx (suggested: race) — the precision check: IOx is InfluxDB's whole database server/engine rewrite built on Arrow/DataFusion, not a standalone storage engine; the engine under InfluxDB is TSM. Product, not a library.
- Nitro (suggested: race) — the precision check: Couchbase's Nitro storage engine exists but the bare name is ambiguous (disambiguation page); not reliably identifiable as an engine.
- RRDtool (suggested: leak) — the precision check: RRDtool is a data logging and graphing tool with a round-robin file format, not a storage engine library.
- AOCO (suggested: race) — the precision check: Greenplum's append-optimized column-oriented table storage format; a table type/format, not a named standalone engine. No source line.
- HashKV (suggested: race) — the precision check: HashKV is a research prototype (USENIX ATC 2018) value-management technique for LSM stores built on RocksDB, not clearly a standalone named engine; unsure.
- Hypercore (suggested: race) — the precision check: TimescaleDB's Hypercore is a hybrid row-columnar table access method, which fits Table access methods sub-kind; but the Hypercore name is also an unrelated append-only log protocol. Marked false because of ambiguity and no source line.
- TinyCDB (suggested: race) — the precision check: TinyCDB is a cdb library implementation; cdb is a constant on-disk file format and database, with no clear engine status. Borderline, but it is a small read-only constant database library, so it is a format implementation rather than an engine.
- cstore_fdw (suggested: heisenbug) — the precision check: A foreign data wrapper extension for columnar storage in PostgreSQL, not itself a storage engine; the successor Citus columnar is the engine.
- ndbm (suggested: leak) — the precision check: Part of the dbm family; the DBM (computing) article covers it. It is an API/interface (new dbm) rather than a distinct engine, so treated as an alias of dbm, which is not otherwise in the bank.
- freecdb (suggested: race) — the precision check: freecdb is a cdb (constant database) implementation listed under DBM on Wikipedia, a library clone of a read-only format, not a distinct named engine; it is effectively a variant of cdb.
- pblIsam GPL implementation written in C [ 11 ] (suggested: heisenbug) — the precision check: Prose fragment: the answer includes a description and citation marker copied from the Wikipedia ISAM list. The underlying library, pblIsam, would qualify and should be re-added under that name alone.

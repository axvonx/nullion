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

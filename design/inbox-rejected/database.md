# Rejected from the database Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- Pick (suggested: race) — Pick is an operating system; the database is Pick-style, not a named DBMS here.
- Britton Lee (suggested: heisenbug) — Britton Lee is a company, not a DBMS; product is IDM.

## 2026-12-07

- Clarion (suggested: heisenbug) — Clarion is a programming language, not a DBMS.
- Easysearch (suggested: heisenbug) — Easysearch is a search engine, excluded by scope.
- Meilisearch | Meilisearch [ 28 ] (suggested: race) — Meilisearch is a search engine, excluded by scope.
- Typesense (suggested: race) — Typesense is a search engine, out of scope.
- InnoDB (suggested: leak) — InnoDB is a storage engine, which the scope excludes.
- WiredTiger (suggested: race) — WiredTiger is a storage engine, explicitly out of scope.

## 2026-12-07

- H2GIS (suggested: heisenbug) — H2GIS is a spatial extension of H2, not a standalone DBMS.
- HGraphDB (suggested: heisenbug) — HGraphDB is a graph layer on HBase, not a standalone DBMS.
- HyperLevelDB (suggested: heisenbug) — HyperLevelDB is a LevelDB fork storage library, a storage engine.
- KahaDB (suggested: race) — ActiveMQ message store, a broker component.
- Pebble (suggested: heisenbug) — Storage engine of CockroachDB, like RocksDB; out of scope.

## 2026-12-07

- Apache Jena (suggested: leak) — Jena is an RDF framework, not a DBMS itself (TDB is the store).
- Atoti (suggested: race) — Atoti is an analytics/BI tool, not a database.
- CloudKit (suggested: leak) — CloudKit is an Apple framework/service API, not a named DBMS.
- GigaSpaces (suggested: heisenbug) — GigaSpaces is a company/in-memory data grid platform, not a database.
- Graphite (suggested: leak) — Graphite is a monitoring tool; its storage is Whisper.
- Presto (suggested: leak) — Presto is a SQL query engine, not storing data.
- sql.js (suggested: heisenbug) — sql.js is SQLite compiled to JavaScript, a port.
- SpatiaLite (suggested: race) — SpatiaLite is a SQLite spatial extension, not a standalone DBMS.
- TerarkDB (suggested: heisenbug) — TerarkDB is a storage engine, out of scope.
- Tokyo Tyrant (suggested: heisenbug) — Tokyo Tyrant is a server frontend for Tokyo Cabinet.
- Microsoft Analysis Services (suggested: leak) — OLAP component of SQL Server, not a standalone DBMS.
- TinySPARQL (suggested: heisenbug) — File indexing and search tool, a SPARQL store component, not a DBMS

## 2026-12-18

- Bitcask (suggested: race) — Riak's storage backend; scope excludes storage engines of a DBMS
- Manticore Search (suggested: race) — Search engine; scope excludes search engines
- Marqo (suggested: heisenbug) — Vector search engine; scope excludes search engines
- UniData / UniVerse (suggested: race) — Two products combined in one line
- Vespa (suggested: leak) — Search/serving engine; scope excludes search engines
- Shore-MT (suggested: heisenbug) — Storage manager component, not a full DBMS
- ToplingDB (suggested: heisenbug) — RocksDB fork storage engine; scope excludes storage engines
- DeepDB (suggested: heisenbug) — Sold as a MySQL storage engine replacing InnoDB; component, out of scope
- Magma (suggested: heisenbug) — Couchbase's storage engine; component of a DBMS
- Artade (suggested: heisenbug) — Biological data collection, not a DBMS
- Brix (suggested: heisenbug) — Protein structure data collection, not a DBMS
- CAMPUS (suggested: heisenbug) — Plastics material-property data collection, not a DBMS
- DIMA (suggested: heisenbug) — Protein domain interaction data collection, not a DBMS
- Islander (suggested: heisenbug) — Genomic islands data collection, not a DBMS
- Leiden Open Variation Database (suggested: heisenbug) — Variant-curation web application and data collection, not a DBMS
- SPIKE (suggested: heisenbug) — A biology database of data, not a DBMS

## 2026-12-22

- Meilisearch | Meilisearch [ 45 ] [ 46 ] (suggested: race) — Meilisearch is primarily a search engine; scope excludes search engines.
- Typesense | Typesense [ 77 ] (suggested: race) — Typesense is a search engine; scope excludes search engines.
- Vespa | Vespa [ 79 ] (suggested: heisenbug) — Vespa is primarily a search/serving engine; search engines are out of scope.

## 2026-12-24

- DataStax (suggested: race) — Company, not a product; its databases are Astra DB and DataStax Enterprise.
- IndexedDB (suggested: leak) — W3C browser storage API standard, not a named DBMS product.

## 2026-12-25

- Apache Hive (suggested: leak) — the precision check: Hive is a data warehouse layer/query engine over Hadoop; not a standalone DBMS storing data itself. Though Wikipedia lists it as a data warehouse system, it is commonly treated as a SQL-on-Hadoop engine. Borderline; excluded as a query layer, no source line.
- BagelDB (suggested: heisenbug) — the precision check: No source line, no article. I am unsure it exists as a DBMS; it may be a small hosted no-code backend service rather than a named database.
- Hawkular Metrics (suggested: heisenbug) — the precision check: No source line; Hawkular Metrics is a time-series metrics storage service (part of Hawkular monitoring), not clearly a DBMS; unsure.
- Heroic (suggested: heisenbug) — the precision check: Heroic is Spotify's time-series monitoring system built on Bigtable/Elasticsearch, not clearly a DBMS; the only evidence is a disambiguation page. Reject.
- VictoriaLogs (suggested: race) — the precision check: A log-storage and search product from VictoriaMetrics, so it is closer to a log search engine than a general DBMS. No evidence for it in the sources, and it is out of scope as a search engine.
- Sesame (suggested: race) — the precision check: Sesame (OpenRDF Sesame) is an RDF triple store framework; listed on dbdb.io but the evidence is ambiguous with a namesake. Treated as a framework rather than a DBMS. If kept, heisenbug.
- Tera (suggested: heisenbug) — the precision check: Bare 'Tera' is a generic/ambiguous name (disambiguation page); too generic and likely a variant of another entry (Terark/TeraData). Not reliably a distinct DBMS.
- GNU recutils | Recutils (suggested: heisenbug) — the precision check: A toolset for working with plain-text record files (rec format); the evidence calls it a toolset, which falls under tools/format rather than a named DBMS. Though it describes itself as a human-editable text database, it is borderline; rejected as a toolset.
- TAO (suggested: race) — the precision check: The evidence is the Wikipedia page TAO (software), which is Facebook's TAO graph data store but is a data-access/caching layer over MySQL, i.e. a component, not a standalone DBMS; also the found line is a disambiguation namesake.

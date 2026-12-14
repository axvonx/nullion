# Scope: Name a database
id: database · by: claude (draft: the owner may veto any line)
source kinds: papers

A named database management system: software that stores, indexes and answers queries over data, whether it is a server, an embedded library, a desktop application, or a hosted service. Covers current and historical products, open-source and commercial, relational and non-relational, and named research prototypes. The category is about the system as a whole, not the query language, the client, or the data it holds.

## Sub-kinds
- relational servers: PostgreSQL, MySQL, MariaDB, Firebird, Oracle Database, CockroachDB
- embedded libraries: SQLite, DuckDB, Berkeley DB, H2
- analytical and MPP engines: Ocient, Vertica, ClickHouse, Greenplum
- non-relational stores: MongoDB, Redis, Cassandra, Neo4j, Apache CouchDB
- desktop and spreadsheet data tools: Microsoft Excel, Microsoft Access, FileMaker

## Main sources
- Database management systems: general DBMS category including embedded systems (497 names new to the bank)
- Comparison of relational database management systems: tabulated relational DBMS comparison (207 names new to the bank)
- List of relational database management systems: enumerated relational DBMS list (105 names new to the bank)
- Relational database management systems: lists relational DBMS products by name (104 names new to the bank)
- NoSQL: NoSQL database system articles (65 names new to the bank)

## In
- Named DBMS products, current or historical: Ingres, dBASE, Paradox, POSTGRES, System R.
- Named research prototypes and systems from papers, if they are called by name.
- Hosted or cloud database services sold under their own product name (Amazon Aurora, Google Spanner).
- Named storage engines that the owner or docs present as a full database system (MyRocks is out; see below).

## Out
- Query languages and data models: SQL, Cypher, SPARQL, relational algebra.
- Clients, drivers and connectors: psql, JDBC, libpq, the mysql CLI.
- Tools that build, run, migrate, analyse, back up or edit a database: pgAdmin, DBeaver, Flyway, Liquibase, pg_dump, ORMs such as Hibernate.
- Storage engines and components presented as parts of a DBMS: InnoDB, RocksDB, WiredTiger, LSM trees.
- Data file formats: Parquet, the SQLite file format, CSV.
- Search engines and message brokers: Elasticsearch, Solr, Kafka.
- Per-instance names and config symbols: a schema, a table, a test database called "prod", postgresql.conf.

## Examples
- off-by-one: SQLite, MySQL, PostgreSQL, Redis, MongoDB
- npe: Firebird, MariaDB, Cassandra, Neo4j, Microsoft Access
- leak: DuckDB, Berkeley DB, Vertica, CouchDB, FileMaker
- race: CockroachDB, ClickHouse, Ingres, Oracle Database, Ocient
- heisenbug: dBASE, Paradox, POSTGRES, System R, Greenplum

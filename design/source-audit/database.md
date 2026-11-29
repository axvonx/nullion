# Source audit: database (Name a database)

Status approved, 84 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Embedded and file-based engines · ~7 in bank · 10 verified missing

Missing: H2 Database, HSQLDB, Berkeley DB, WiredTiger, BadgerDB, Microsoft Jet Database Engine, LiteDB, Tokyo Cabinet, Kyoto Cabinet, Realm

- ✓ wiki `Category:Embedded databases`: 17 entries, 5 already in the bank, 12 new; lists 2 of the missing (HSQLDB, Berkeley DB). New: Berkeley DB, DBM, EXtremeDB, Embedded database, Empress Embedded Database, H2 Database Engine, HSQLDB, InfinityDB, Lightning Memory Mapped Database, Mimer SQL

## Document and wide-column stores · ~9 in bank · 10 verified missing

Missing: Google Bigtable, Apache Accumulo, Hypertable, Amazon DocumentDB, OrientDB, MarkLogic, RavenDB, Firebase Realtime Database, Apache Kudu, Cloudant

- ✓ wiki `Category:Document-oriented databases`: 22 entries, 7 already in the bank, 15 new; lists 3 of the missing (Amazon DocumentDB, OrientDB, RavenDB). New: Aerospike, Amazon DocumentDB, Amazon SimpleDB, BSON, Clusterpoint, Document oriented database, ELDIS, HCL Notes, MarkLogic Server, NitrosBase
- ✗ wiki `Category:Column-oriented DBMS`: no such category in the local index
- ✓ wiki `Category:NoSQL`: 87 entries, 22 already in the bank, 65 new; lists 5 of the missing (Apache Accumulo, Amazon DocumentDB, OrientDB, MarkLogic, RavenDB). New: Aerospike, Aerospike, Amazon DocumentDB, Amazon ElastiCache, Amazon Neptune, Amazon SimpleDB, Apache Accumulo, BSON, Basho Technologies, Berkeley DB

## Data warehouses, OLAP and columnar analytics · ~20 in bank · 10 verified missing

Missing: Azure Synapse Analytics, Apache Hive, Apache Impala, Oracle Exadata, Apache Drill, Amazon Athena, Presto, Infobright, Actian Vector, MariaDB ColumnStore

- ✓ wiki `Category:Data warehousing`: 88 entries, 8 already in the bank, 80 new; lists 1 of the missing (Oracle Exadata). New: Ab Initio Software, Aggregate, Anchor modeling, Apache Kudu, Apatar, Aster Data Systems, Bill Inmon, BioMart, Bitemporal modeling, Business analytics
- ✗ wiki `Category:Column-oriented DBMS`: no such category in the local index

## Client-server and distributed SQL (RDBMS, NewSQL) · ~17 in bank · 9 verified missing

Missing: AlloyDB for PostgreSQL, Azure SQL Database, CUBRID, Tibero, Altibase, Vitess, Citus, Progress OpenEdge, Percona Server for MySQL

- ✓ wiki `Category:Relational database management systems`: 145 entries, 21 already in the bank, 124 new; lists 3 of the missing (CUBRID, Altibase, Percona Server for MySQL). New: 4th Dimension, A Relational Model of Data for Large Shared Data Banks, Actian Vector, Adaptive Server Enterprise, Adminer, Altibase, Apache Calcite, ArcSDE, Aria, Block Range Index
- ✓ local `refs/wikipedia-lists/List_of_relational_database_management_systems.json`: a file (12052 bytes) naming 4 of the missing (CUBRID, Altibase, Progress OpenEdge, Percona Server for MySQL): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/Comparison_of_relational_database_management_systems.json`: a file (160667 bytes) naming 3 of the missing (CUBRID, Altibase, Percona Server for MySQL): needs an extract regex to harvest

## Graph and multi-model databases · ~4 in bank · 9 verified missing

Missing: Amazon Neptune, JanusGraph, Dgraph, TigerGraph, Memgraph, Virtuoso, Stardog, FaunaDB, OrientDB

- ✓ wiki `Category:Graph databases`: 49 entries, 2 already in the bank, 47 new; lists 4 of the missing (Amazon Neptune, JanusGraph, TigerGraph, OrientDB). New: AllegroGraph, Amazon Neptune, Apache Jena, Blazegraph, Data Catalog Vocabulary, DataStax, FlockDB, GUN, Graph Style Sheets, Graph database
- ✗ wiki `Category:Multi-model databases`: no such category in the local index

## In-memory and cache-backed databases · ~6 in bank · 9 verified missing

Missing: Hazelcast, Apache Geode, Oracle TimesTen, Tarantool, KeyDB, Dragonfly, Valkey, Memcached, Aerospike

- ✗ wiki `Category:In-memory databases`: no such category in the local index

## Desktop, legacy and niche databases · ~8 in bank · 9 verified missing

Missing: Paradox, FileMaker, Btrieve, Adabas, IDMS, Model 204, Pick, Materialize, Lotus Approach

- ✓ wiki `Category:Database management systems`: 573 entries, 49 already in the bank, 524 new; lists 4 of the missing (Paradox, FileMaker, Btrieve, Lotus Approach). New: .NET Persistence API, 1753, 389 Directory Server, 4th Dimension, A Relational Model of Data for Large Shared Data Banks, ABC, ACID, ADOdb Lite, ADSO, ANSI SPARC Architecture
- ✓ local `refs/wikipedia-lists/List_of_relational_database_management_systems.json`: a file (12052 bytes) naming 6 of the missing (Paradox, FileMaker, Adabas, IDMS, Pick, Lotus Approach): needs an extract regex to harvest

## Key-value and coordination stores · ~4 in bank · 8 verified missing

Missing: Apache ZooKeeper, Consul, Aerospike, TiKV, Project Voldemort, BoltDB, Memcached, Pebble

- ✓ wiki `Category:Key-value databases`: 22 entries, 9 already in the bank, 13 new; lists 2 of the missing (Aerospike, Memcached). New: Aerospike, Berkeley DB, Bigtable, Bitcask, Elliptics, Key–value database, Lightning Memory Mapped Database, Memcached, Oracle NoSQL Database, Ordered key–value store
- ✓ wiki `Category:NoSQL`: 87 entries, 22 already in the bank, 65 new; lists 2 of the missing (Aerospike, Memcached). New: Aerospike, Aerospike, Amazon DocumentDB, Amazon ElastiCache, Amazon Neptune, Amazon SimpleDB, Apache Accumulo, BSON, Basho Technologies, Berkeley DB

## Time-series databases · ~5 in bank · 8 verified missing

Missing: QuestDB, VictoriaMetrics, OpenTSDB, Graphite, kdb+, Amazon Timestream, RRDtool, Warp 10

- ✗ wiki `Category:Time series databases`: no such category in the local index

## Search engines and vector databases · ~4 in bank · 8 verified missing

Missing: Milvus, Pinecone, Qdrant, Weaviate, Chroma, Vespa, Meilisearch, Typesense

- ✓ wiki `Category:Search engine software`: 310 entries, 4 already in the bank, 306 new. New: 3D Content Retrieval, Accoona, AddSearch, Ahmia, Alexa Internet, Algolia, Am I in Porn?, Anchor text, Anna's Archive, Apache Lucene
- ✓ wiki `Category:Vector databases`: 8 entries, 4 already in the bank, 4 new; lists 1 of the missing (Milvus). New: DataStax, FAISS, Milvus, Vector database

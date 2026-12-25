# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: database.

## database

153 candidates; 93 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| EXist ⚠ counts said npe | 1 | 86 | 4711 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| IMAGE ⚠ counts said npe | 0 | 1878 | 3918 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| UniVerse ⚠ counts said npe | 0 | 282 | 575 | 0.80 | race | judge (override) | race | — |
| Realm | 0 | 6 | 48 | 0.42 | leak | counts | leak | — |
| Paradox ⚠ counts said leak | 0 | 7 | 23 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Panorama | 0 | 6 | 11 | 0.33 | leak | counts | race | — |
| Elliptics ⚠ counts said leak | 0 | 4 | 18 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Cdb | 0 | 8 | 4 | 0.30 | heisenbug | judge | heisenbug | — |
| SciDB | 0 | 3 | 12 | 0.29 | race | counts | race | — |
| GaussDB | 0 | 5 | 6 | 0.28 | race | judge | race | — |
| Bigtable | 0 | 3 | 6 | 0.25 | leak | judge | leak | — |
| Apache Accumulo | 0 | 1 | 15 | 0.24 | race | counts | leak | — |
| GUN | 0 | 2 | 4 | 0.20 | heisenbug | judge | heisenbug | — |
| IBM System R | 0 | 3 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| OrientDB | 0 | 3 | 2 | 0.19 | leak | judge | leak | — |
| IDMS | 0 | 3 | 2 | 0.19 | race | judge | race | — |
| Rasdaman | 0 | 3 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Palo | 0 | 2 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Milvus ⚠ counts said heisenbug | 0 | 0 | 13 | 0.17 | leak | judge (override) | leak | — |
| ObjectStore | 0 | 4 | 0 | 0.14 | race | judge | race | — |
| MSQL | 0 | 4 | 0 | 0.14 | leak | judge | leak | — |
| StarBase | 0 | 4 | 0 | 0.14 | race | judge | race | — |
| C-Store | 0 | 2 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| BaseX | 0 | 1 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| NonStop SQL | 0 | 3 | 0 | 0.12 | race | judge | race | — |
| Objectivity/DB | 0 | 0 | 5 | 0.11 | race | judge | race | — |
| InterBase | 0 | 1 | 1 | 0.11 | npe | judge | npe | — |
| Comdb2 | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Sedna | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| 4th Dimension | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Db4o | 0 | 2 | 0 | 0.10 | leak | judge | leak | — |
| R:Base | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| TimesTen | 0 | 2 | 0 | 0.10 | leak | judge | leak | — |
| MUMPS | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Amazon Neptune | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| MySQL Cluster | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| Actian Vector | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| Berkeley DB | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| IdeaList | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| Oracle NoSQL Database | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| ArcSDE | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| FileMaker | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| SolidDB | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| SQLBase | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| SQL Anywhere | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Voldemort | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| DataFlex | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Google Fusion Tables | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Infobright | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| NexusDB | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| SQL Azure | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Transbase | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| ADABAS | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| InfiniteGraph | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| HSQLDB | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Aerospike | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Amazon DocumentDB | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| EXtremeDB | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| RavenDB | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| REAL Server | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| UniData | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| SESAM | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Valkey | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Percona Server for MySQL | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Oracle Rdb | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Basis Database | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Postgres-XL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| H2 Database Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| InterSystems Caché ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM SQL/DS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Peterlee Relational Test Vehicle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Actian NoSQL Object Database ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Actian Zen (PSQL) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Altibase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adabas D ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Borland Database Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Borland Reflex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Btrieve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bento ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clusterpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CA Datacom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clustrix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Empress Embedded Database ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FrontBase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fluidinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GemStone/S ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hypertable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| InfinityDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InfiniDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Integrated Data Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LucidDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Lotus Approach ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MaxDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visual FoxPro ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mimer SQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Multics Relational Data Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NitrosBase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NuoDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ObjectDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ObjectDatabase++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odaba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtuoso Universal Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Perst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PointBase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polyhedra DBMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Prevayler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocket U2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SQream DB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SQL Server Compact ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Starcounter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superbase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tarantool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TerminusDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tkrzw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Truviso ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xeround ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zope Object Database ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strozzi NoSQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MarkLogic Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Access Database Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| XLeratorDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GPUdb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Advantage Database Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Airtable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Business System 12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CUBRID ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM IS1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linter SQL RDBMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MICRO Relational Database Management System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PRTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Postgres Plus Advanced Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SAND CDBMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SAP IQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trafodion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon SimpleDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Drizzle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Keyspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenEdge Database ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SequoiaDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Essbase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Butler SQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DBOMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELDIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kirix Strata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LibreOffice Base ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NoSQLz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuickDex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebScaleSQL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Internal Database ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apache OpenOffice Base ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dataphor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Extensible Storage Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): EXist (counts said npe, now heisenbug), Elliptics (counts said leak, now heisenbug), IMAGE (counts said npe, now heisenbug), UniVerse (counts said npe, now race), Paradox (counts said leak, now heisenbug), Milvus (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: amazon aurora, amazon dynamodb, amazon redshift, apache cassandra, apache derby, apache doris, apache druid, apache hbase, apache ignite, apache iotdb, apache kylin, apache phoenix, apache pinot, apache solr, arangodb, azure cosmos db, azure data explorer, clickhouse, cloud spanner, cloudflare d1, cockroachdb, couchbase, couchdb, cratedb, databend, datomic, dbase, duckdb, elasticsearch, etcd, exasol, firebird, firebolt, firestore, foundationdb, foxpro, google bigquery, google cloud datastore, greenplum, hologres, ibm db2, ibm netezza, ims, influxdb, informix, ingres, leveldb, lmdb, mariadb, maxcompute, microsoft access, microsoft excel, microsoft sql server, monetdb, mongodb, mysql, neo4j, oceanbase, ocient, opensearch, oracle database, postgresql, prometheus, redis, rethinkdb, riak, risingwave, rocksdb, sap hana, scylladb, singlestore, snowflake, sqlite, starrocks, sybase, tdengine, teradata, tidb, timescaledb, umbra, vertica, voltdb, ydb, yugabytedb

## Re-source report

2026-11-30 15:59 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 84 -> 239 (155 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 61): 43 -> 58 playable. Still missed (no source names them; add by hand if they belong): InterSystems IRIS, Google Sheets, Lotus Approach.
- Precision on added answers: 10/10 members; tier questionable: Paradox, Advantage Database Server, ADABAS.
- Sources added to the plan: Category:Database management systems, Category:NoSQL, Category:Relational database management systems, refs/wikipedia-lists/Comparison_of_relational_database_management_systems.links.txt, refs/wikipedia-lists/List_of_relational_database_management_systems.links.txt; scope Main sources written: Database management systems, Comparison of relational database management systems, List of relational database management systems, Relational database management systems, NoSQL.
- Cost: 12 calls, 81,275 tokens in, 115,806 out; 321 s wall (scope 15s, memory 37s, sources 2s, pipeline 149s, names 105s, precision 12s).

### Added, by tier

- **Null pointer exception** (4): Airtable, FileMaker Pro, H2, Azure SQL Database
- **Memory leak** (36): HSQLDB, IBM System R, Access Database Engine, Microsoft Visual FoxPro, mSQL, NuoDB, Oracle Rdb, Paradox, R:Base, SQL Anywhere, TimesTen, Postgres-XL, Oracle NoSQL Database, Aerospike, Amazon DocumentDB, Amazon Neptune, Bigtable, Berkeley DB, Clusterpoint, Db4o, Hypertable, OrientDB, RavenDB, Realm, SQL Server Compact, Tarantool, Valkey, MarkLogic Server, Milvus, Percona Server for MySQL, Advantage Database Server, MySQL Cluster, ADABAS, Amazon SimpleDB, Drizzle, OpenEdge Database
- **Race condition** (38): Google Fusion Tables, IBM SQL/DS, 4th Dimension, Actian Vector, Altibase, CUBRID, GaussDB, InterBase, MaxDB, Mimer SQL, NexusDB, NonStop SQL, OpenLink Virtuoso, solidDB, SQLBase, SQream DB, UniData, UniVerse, Vectorwise, DataFlex, Apache OpenOffice Base, LibreOffice Base, OpenOffice.org Base, Apache Accumulo, Empress Embedded Database, GemStone/S, Multics Relational Data Store, ObjectStore, Objectivity/DB, Polyhedra DBMS, SciDB, IBM IS1, IDMS, MICRO Relational Database Management System, Postgres Plus Advanced Server, SAND CDBMS, SAP IQ, WebScaleSQL
- **Heisenbug** (77): IBM Business System 12, PRTV, Actian Zen, Adabas D, CA Datacom/DB, Clustrix, Dataphor, eXtremeDB, FrontBase, IBM Lotus Approach, Infobright, InterSystems Caché, Linter SQL RDBMS, Apache Trafodion, Transbase, Panorama, StarBase, IBM Peterlee Relational Test Vehicle, Actian NoSQL Object Database, ArcSDE, Borland Database Engine, Borland Reflex, Btrieve, Bento, C-Store, Comdb2, EXist, Elliptics, Fluidinfo, GUN, IMAGE, InfinityDB, InfiniDB, Integrated Data Store, LucidDB, NitrosBase, ObjectDB, ObjectDatabase++, Odaba, Palo, Perst, PointBase, Prevayler, REAL Server, Rocket U2, Rasdaman, Sedna, SESAM, Starcounter, Superbase, TerminusDB, Tkrzw, Truviso, Voldemort, Xeround, Zope Object Database, Strozzi NoSQL, XLeratorDB, Cdb, GPUdb, InfiniteGraph, Keyspace, MUMPS, SequoiaDB, System 2000, Essbase, BaseX, Basis Database, Butler SQL, DBOMP, ELDIS, IdeaList, Kirix Strata, NoSQLz, QuickDex, Windows Internal Database, Extensible Storage Engine

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (7): Britton Lee IDM, Aster Data nCluster, Polyhedra, Progress OpenEdge, Unisys RDMS 2200, IBM PRTV, DataEase.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/database.md: 2.
- Left for you in the Inbox: 3.

### 2026-12-01 03:10 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): DM/BASIS Plus (No source line names it, so it rests on memory. I am not certain enough that this product exists under this name to mark it a member. Its heisenbug tier fits an obscure multivalue DBMS.))

- Accepted into their suggested tiers as (auto), no source names them (1): EDB Postgres Advanced Server.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/database.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:08 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Visual FoxPro.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/database.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (558): DM/BASIS Plus, Percona XtraDB Cluster, 4D, 4store, AceBase, AceDB, Actian FastObjects, Actian PSQL, ActorDB, AgensGraph, Akiban, Akumuli, Akutan, AlaSQL, Alenka, Alibaba AnalyticDB for MySQL, Alibaba AnalyticDB for PostgreSQL, Alibaba Cloud MaxCompute, Alibaba Cloud PolarDB, Alibaba Cloud TSDB, Alibaba Cloud Table Store, Allbase/SQL, AllegroGraph, AlloyDB, Amazon Keyspaces, Amazon Timestream, AntDB, AntidoteDB, AnzoGraph, Apache Drill, Apache HAWQ, Apache HugeGraph, Lotus Approach, Arakoon, ArcadeDB, ArcticDB, Ardb, AresDB, Asami, Aster Data, AsterixDB, Astra DB, Aurora DSQL, AwaDB, Axion, BASIS, BBoxDB, BTrDB, BabuDB, BadgerDB, BaikalDB, BangDB, Barrel, BayesDB, BemiDB, Beringei, BigchainDB, Blazegraph, BlinkDB, BlobCity, Blueflood, BoltDB, BonsaiDb, BrightstarDB, Brytlyt, BuntDB, BusTub, Business System 12, ByConity, CA IDMS, Cachegrand, Caché, Calvin, CastleDB, Cayley, Chroma, Citus, Cloudflare Workers KV, CnosDB, CovenantSQL, DBISAM, DataStax Enterprise, Datacom/DB, Deep Lake, Dgraph, DolphinDB, Dolt, DragonflyDB, Dydra, EDB Postgres, EJDB, EdgelessDB, ElevateDB, Empress, EsgynDB, FairCom DB, FalkorDB, Fauna, FeatureBase, FileMaker, Firebase Realtime Database, FlockDB, Fluree, Fujitsu Enterprise Postgres, GBase, GT.M, Galaxybase, GemFire, Apache Geode, Google Cloud Bigtable, Google Cloud Firestore, Graph Engine, GreptimeDB, GridDB, GridGain, HFSQL, HPE Ezmeral Data Fabric, Hazelcast, Hibari, HyperGraphDB, IBM Cloudant, IBM Db2 Event Store, IBM Db2 Warehouse, ITTIA DB, immudb, Infinispan, InterSystems IRIS, JaguarDB, JanusGraph, JethroData, KairosDB, kdb+, KeyDB, Kinetica, Kingbase, KurrentDB, Kuzu, Kyoto Tycoon, LeanXcale, LedisDB, LiteDB, LokiJS, Lovefield, M3DB, MapDB, MatrixOne, Memgraph, Azure Synapse Analytics, Azure Table Storage, Mnesia, ModeShape, Model 204, Mulgara, MyScale, NSDb, NebulaGraph, Northgate Reality, NosDB, ObjectBox, OpenMLDB, OpenQM, OpenTSDB, OpenTenBase, Oracle Essbase, OrigoDB, OushuDB, PieCloudDB, Pinecone, PipelineDB, Project Voldemort, Qdrant, QuasarDB, RDFox, Raima Database Manager, RaptorDB, ReductStore, Riak KV, Riak TS, Rockset, SAP Advantage Database Server, SAP SQL Anywhere, STSdb, SWC-DB, SADAS Engine, Scalaris, Siaqodb, SiriDB, Skytable, SmallSQL, SpacetimeDB, Sparksee, Splice Machine, Stardog, Strabon, SurrealDB, SwayDB, TDSQL for MySQL, Apache Tajo, TIBCO ComputeDB, Tibero, TigerGraph, TypeDB, Ultipa, Vald, Valentina Server, VictoriaMetrics, Virtuoso, VistaDB, Vitess, WakandaDB, Warp 10, Weaviate, XTDB, XtremeData, Yellowbrick, YottaDB, chDB, eXist-db, gStore, iBoxDB, jBASE, openGauss, openGemini, AnzoGraph DB, CedarDB, ChaiSQL, ChromaDB, Chronix, ClickHouse Cloud, Cloud Bigtable, Cloud Memorystore, Cloud SQL, Cloudant, Cloudberry, CloverDB, CoGaDB, CodernityDB, CogDB, ComposeDB, ConceptBase, Concourse, CozoDB, Crescando, CrowdDB, Cubrick, CurioDB, CursusDB, DATAllegro, DBMS-20, DBMaker, DBreeze, DBx1000, DMSII, Daffodil DB, DalmatinerDB, DataBlitz, Datahike, Datalevin, Dataupia, DefraDB, DeveelDB, DiceDB, djonDB, Dqlite, Dragonfly, EinsteinDB, ElephantDB, EliasDB, EmbedDB, Endatabas, Engula, Epsilla, Espresso, EventQL, EventSourcingDB, EyeDB, FastDB, FastObjects, FaunaDB, FerretDB, FiloDB, Fireproof, FirstSQL/J, FlashFiler, FleetDB, FramerD, FrostDB, GDBM, Gadfly, Gaffer, Gamma, Garnet, Gel, GenomicsDB, GenosDB, GeoSpock DB, GigaBASE, GlareDB, GlobalsDB, Gnocchi, GoldenDB, Goldilocks, Google F1, GoshawkDB, GrapheneDB, GreatSQL, H-Store, HAWQ, HPE NonStop SQL, HStreamDB, Hadapt, HarperDB, HeavyDB, HelixDB, HerdDB, HiRDB, HoraeDB, HugeGraph, HyPer, HyperDex, Hyrise, Illustra, IndraDB, InfiniSQL, Infino, InfoGrid, InstantDB, IonDB, Irmin, JuliaDB, KVdb, KektorDB, KirbyBase, Kognitio, Krati, Kronotop, Apache Kudu, Kvrocks, Kyoto Cabinet, LadybugDB, LanceDB, Lealone, LeanStore, LightCloud, LinDB, LineairDB, LingoDB, LocustDB, LogicBlox, lowdb, Lungo, MDBM, MLDB, Machbase, Manhattan, MapR-DB, Mariposa, Materialize, Matisse, McKoi SQL Database, Mentat, MillenniumDB, MotherDuck, MyScaleDB, NEO, Napa, NeDB, NeoDatis ODB, Neon, Neoview, Nile, Nitrite, NoisePage, Noms, NucliaDB, NutsDB, OpenBase SQL, OrbitDB, Ovrimos, Oxigraph, Oxla, P*TIME, PNUTS, PRISMA/DB, PalDB, ParAccel, ParStream, ParadeDB, Peterlee Relational Test Vehicle, Picodata, Pilosa, PolarDB, PoloDB, Polypheny, PranaDB, ProvenDB, PumpkinDB, PupDB, PysonDB, QLDB, Qizx, Qserv, Quickbase, Quickstep, RadonDB, RaimaDB, RainStor, RamSQL, ReadySet, Red Brick, Redict, RelationalAI, RelationalCloud, Relatude.DB, ResilientDB, RisingLight, RonDB, RubatoDB, RushDB, RxDB, Apache Rya, SAP Adaptive Server Enterprise, SDD-1, SQL/DS, SQLite Cloud, SQream, SSDB, Sanakirja, ScalarDB, ScalienDB, Scuba, Seafowl, SedonaDB, Shore, Silo, SimpleDB, Siodb, SirixDB, SlateDB, sled, SleekDB, SlicingDice, Sneller, Sophia, Sparkey, SpiceDB, SplinterDB, Sqrrl, StoneDB, Supabase, SUPRA Server, System R, TDSQL, TOTAL, TaffyDB, Tamino, Tanzu GemFire, Tendis, TensorBase, Terrastore, ThinkSQL, TiKV, TidesDB, TigerBeetle, Tigris, Tile38, TileDB, TingoDB, TinyBase, TinyDB, Tinybird, Titan, TokuMX, Tokyo Cabinet, TomP2P, Tonbo, TopK, ToroDB, TrailDB, Transwarp ArgoDB, Transwarp Hippo, Transwarp KunDB, Transwarp StellarDB, TreodeDB, TuGraph, TurboIMAGE, Turso, UDS/SQL, UltraLite, UnQLite, UniSQL, Unify, UnisonDB, upscaledb, VAST Database, Valentina DB, VanillaDB, Vearch, Vedis, VeloDB, VelocityDB, VeloxDB, WarehousePG, WhiteDB, XPRS, Xata, YouTrackDB, ZippyDB, cubeSQL, discodb, ekoDB, evitaDB, ksqlDB, libSQL, libmdbx, MadIS, MCDB, mvBase, nessDB, pickleDB, QikkDB, QLever, redb, rqlite, sones GraphDB, tiedot, TinySQL, toyDB, tsink, turbopuffer, vFabric SQLFire, 1010data, DeviceSQL, IceFireDB, JustOneDB, LightDB, LotusDB, MammothDB, MarcelloDB, OlegDB, OneDB, OpenViking, Pixeltable, PosDB, PrimeBase, ProtonBase, Quadcap Embeddable Database, RudraDB, SDB, SKDB, SableDb, UnumDB, VectorSQL, VertexDB, VillageSQL, Vitesse DB, voidDB, vyhodb.
- Folded into an existing answer as an alias (7): Accumulo -> Apache Accumulo, HyperSQL -> HSQLDB, Oracle Berkeley DB -> Berkeley DB, Datacom -> CA Datacom/DB, Pervasive PSQL -> Actian Zen, Rdb/VMS -> Oracle Rdb, dashDB -> IBM Db2.
- Rejected to design/inbox-rejected/database.md: 6.
- Left for you in the Inbox: 132 (132 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:00 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Apache Hive (Hive is a data warehouse layer/query engine over Hadoop, not a standalone DBMS storing data itself; no source line. Tier 'leak' would otherwise be plausible.))

- Accepted into their suggested tiers as (auto), no source names them (37): Apache Impala, Azure HorizonDB, BlazingSQL, Machbase Neo, QuestDB, SenseiDB, TinkerGraph, bbolt, Chronicle Map, ClearDB, Oracle Coherence, CruzDB, DataScript, FASTER, FlashDB, ForestDB, HaloDB, HanoiDB, ImmortalDB, MongoDB Atlas, Pika, Pogreb, RedisGraph, Amazon RDS, Xodus, HydraDB, Jazz, MemCP, MenteDB, MetalBase, MobyDB, VelarixDB, VennDB, EvaDB, HEAVY.AI, YARD-SQL, searchxml.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/database.md: 5.
- Left for you in the Inbox: 94 (94 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Aito (No source line; Wikipedia hit is only a disambiguation page. Aito.ai is a predictive database, but I'm unsure enough it exists as a named DBMS, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (42): BerylDB, BigObject, DBM, FairCom EDGE, GraphDB, Kyligence, OpenEdge, PlanetScale, PouchDB, DriftDB, Grafeo, GraphLite, Groonga, chromem-go, eyros, jasonisnthappy, AskSam, BRS/Search, BigCouch, CDS/ISIS, Common Source Data Base, Cornerstone, Datacomputer, DbDOS, FAME, VA FileMan, HP Neoview, IBM STAIRS, KnowledgeMan, MSDE, MemcacheDB, Metakit, NOMAD, PolyQ, Q&A, RETAIN, Simple Sloppy Semantic Database, SPIRES, TreapDB, U1DB, XDB Enterprise Server, Zoomracks.
- Folded into an existing answer as an alias (2): Percona Server for MongoDB -> MongoDB, SQL Server Express -> Microsoft SQL Server.
- Rejected to design/inbox-rejected/database.md: 12.
- Left for you in the Inbox: 79 (79 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:28 UTC (Sonnet; its 46 unsure to Opus, which answered 45; precision check 7/10, second sample 8/10; below 90%: every accepted line reviewed (40 more, 7 more flagged); flagged (stayed in the Inbox): Fjall (dbdb.io lists it, but Fjall is a Rust LSM-tree embedded storage engine/key-value library; the scope excludes storage engines presented as components. Borderline.); Aito (No source line; only a disambiguation page. Aito.ai is a predictive database but I can't confirm it as a named DBMS from evidence, so unsure.); Hawkular Metrics (No source line; Hawkular Metrics is a time-series metrics storage service (part of Hawkular monitoring), not clearly a DBMS; unsure.); Apache Hive (Hive is a data warehouse layer/query engine over Hadoop; not a standalone DBMS storing data itself. Though Wikipedia lists it as a data warehouse system, it is commonly treated as a SQL-on-Hadoop engine. Borderline; excluded as a query layer, no source line.); TAO (The evidence is the Wikipedia page TAO (software), which is Facebook's TAO graph data store but is a data-access/caching layer over MySQL, i.e. a component, not a standalone DBMS; also the found line is a disambiguation namesake.); VictoriaLogs (VictoriaLogs is a log management/storage solution; closer to a log search system than a DBMS, and the scope excludes search engines. No source line. Reject.); RRDtool (RRDtool is a round-robin database tool/library for time-series data and graphing; it is a data logging and graphing tool rather than a named DBMS. Reject per scope on tools.); Heroic (Heroic is Spotify's time-series monitoring system built on Bigtable/Elasticsearch, not clearly a DBMS; the only evidence is a disambiguation page. Reject.); BagelDB (No evidence; I am not sure a DBMS named BagelDB exists. Unsure, so reject.); Sesame (Sesame (OpenRDF Sesame) is an RDF triple store framework; listed on dbdb.io but the evidence is ambiguous with a namesake. Treated as a framework rather than a DBMS. If kept, heisenbug.); Tera (Bare 'Tera' is a generic/ambiguous name (disambiguation page); too generic and likely a variant of another entry (Terark/TeraData). Not reliably a distinct DBMS.); GNU recutils (A toolset for working with plain-text record files (rec format); the evidence calls it a toolset, which falls under tools/format rather than a named DBMS. Though it describes itself as a human-editable text database, it is borderline; rejected as a toolset.))

- Accepted into their suggested tiers as (auto), no source names them (48): BTDB, CaskDB, Elassandra, Harper, Memcached, Pick, ComputeDB, Earthstar, Endeca, Endee, Eva, FBase, Firebase, HailDB, Infinity, Kinto, MMKV, Memstate, Multigres, Netlify Database, NoKV, NuDB, OrioleDB, Oxia, PocketBase, RediSQL, ScaleBase, ScaleDB, SchoonerSQL, ShardingSphere, SparrowDB, SpiralDB, Tesora, Thrudb, TokuDB, Venice, ZeptoDB, Zvec, HaystackDB, HexaDB, HollowDB, HorizonDB, HydrAIDE, Omnigraph, Valthree, Heurist, IBM Planning Analytics, VMDS.
- Folded into an existing answer as an alias (1): NDB Cluster -> MySQL Cluster.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/database.md: 16.
- Left for you in the Inbox: 14 (14 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:20 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 3/5; flagged (stayed in the Inbox): VictoriaLogs (A log-storage and search product from VictoriaMetrics, so it is closer to a log search engine than a general DBMS. No evidence for it in the sources, and it is out of scope as a search engine.); BagelDB (No source line, no article. I am unsure it exists as a DBMS; it may be a small hosted no-code backend service rather than a named database.))

- Accepted into their suggested tiers as (auto), no source names them (3): Aito, Fjall, Kexi.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/database.md: 0.
- Left for you in the Inbox: 12 (12 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:05 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 8/10, second sample 8/10; below 90%: every accepted line reviewed (2 more, 0 more flagged); flagged (stayed in the Inbox): DataStax (A company; its product is Astra DB / DataStax Enterprise. The bare company name is not a DBMS name, so not a member.); Couchbase Lite (Embedded client-side database edition of Couchbase; a named embedded DB product, but evidence is only a namesake article about Couchbase Server. It is a variant/edition of Couchbase rather than a separate entry; reject as alias-like.); Isar (I am not sure Isar is a database. The Wikipedia article is likely a namesake (Isar river or the Isabelle proof language). There is no source line, so I am rejecting it.); WatermelonDB (WatermelonDB is a client-side reactive data layer for React Native that sits on top of SQLite. It is more a library over a database than a DBMS itself, so it falls outside the scope.))

- Accepted into their suggested tiers as (auto), no source names them (18): Bank Street Filer, Cardbox, DB Master, DMS-1100, Dameng, HighGo, IDS/II, PFS:File, Postgres Pro, RapidFile, ScarletDME, ShenTong, System 1022, VAX DBMS, VP-Info, Zilliz Cloud, Marqo, EDB Postgres Distributed (PGD).
- Folded into an existing answer as an alias (1): Redis Stack -> Redis.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/database.md: 3.
- Left for you in the Inbox: 16 (16 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:45 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): RRDtool, Couchbase Lite, Isar, WatermelonDB, Alpha Four, D3, Masterfile, PC-File, PGlite, Symfoware, YashanDB.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/database.md: 2.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:08 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Linter SQL RDBMS 10 -> Linter SQL RDBMS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/database.md: 9.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Apache, ASF, Apache Software Foundation.

## apache-project

289 candidates; 152 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hadoop | 0 | 80 | 95 | 0.80 | npe | counts | off-by-one | — |
| Spark | 0 | 602 | 323 | 0.80 | npe | counts | off-by-one | — |
| Streams ⚠ counts said npe | 0 | 87 | 168 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Flink | 0 | 79 | 77 | 0.78 | npe | counts | leak | — |
| Kafka | 0 | 71 | 74 | 0.77 | npe | counts | off-by-one | — |
| Storm | 0 | 39 | 33 | 0.64 | npe | counts | leak | — |
| HTTP Server | 0 | 30 | 18 | 0.57 | npe | counts | off-by-one | — |
| Arrow | 0 | 18 | 18 | 0.53 | leak | counts | race | — |
| Lucene | 0 | 11 | 22 | 0.50 | leak | counts | npe | — |
| Mesos | 0 | 18 | 12 | 0.49 | leak | counts | leak | — |
| Hive | 0 | 16 | 13 | 0.49 | leak | counts | leak | — |
| Cassandra | 0 | 18 | 11 | 0.49 | leak | counts | npe | — |
| AsterixDB ⚠ counts said leak | 0 | 13 | 15 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Parquet | 0 | 5 | 23 | 0.44 | leak | counts | leak | — |
| TVM | 0 | 9 | 11 | 0.43 | leak | counts | race | — |
| Airflow | 0 | 7 | 14 | 0.43 | leak | counts | leak | — |
| Iceberg | 0 | 5 | 18 | 0.42 | leak | counts | race | — |
| OpenWhisk | 0 | 5 | 16 | 0.41 | leak | counts | race | — |
| IoTDB ⚠ counts said leak | 0 | 17 | 4 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Commons | 0 | 0 | 93 | 0.40 | leak | counts | leak | — |
| Beam | 0 | 5 | 12 | 0.39 | leak | counts | leak | — |
| Accumulo | 0 | 3 | 17 | 0.38 | leak | counts | race | — |
| Airavata ⚠ counts said leak | 0 | 18 | 2 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| HBase | 0 | 7 | 6 | 0.36 | leak | judge | leak | — |
| Mahout | 0 | 9 | 4 | 0.35 | leak | judge | leak | — |
| Calcite | 0 | 5 | 7 | 0.35 | race | judge | race | — |
| Jena | 0 | 5 | 7 | 0.35 | leak | judge | leak | — |
| Solr | 0 | 4 | 8 | 0.34 | npe | judge | npe | — |
| Giraph | 0 | 4 | 7 | 0.33 | race | judge | race | — |
| Camel | 0 | 5 | 5 | 0.32 | leak | judge | leak | — |
| Ant | 0 | 7 | 3 | 0.31 | npe | judge | npe | — |
| NiFi | 0 | 5 | 4 | 0.30 | leak | judge | leak | — |
| ZooKeeper | 0 | 4 | 4 | 0.29 | leak | judge | leak | — |
| Curator | 0 | 0 | 25 | 0.29 | race | counts | race | — |
| SystemDS | 0 | 3 | 5 | 0.28 | heisenbug | judge | heisenbug | — |
| Pivot | 0 | 2 | 7 | 0.28 | heisenbug | judge | heisenbug | — |
| Drill | 0 | 2 | 6 | 0.27 | race | judge | race | — |
| Thrift | 0 | 2 | 6 | 0.27 | npe | judge | npe | — |
| Struts | 0 | 3 | 4 | 0.27 | npe | judge | npe | — |
| Sedona | 0 | 3 | 3 | 0.25 | race | judge | race | — |
| Pulsar | 0 | 3 | 3 | 0.25 | race | judge | race | — |
| Tomcat | 0 | 1 | 7 | 0.25 | off-by-one | judge | off-by-one | — |
| Velocity | 0 | 0 | 15 | 0.24 | race | counts | leak | — |
| Axis | 0 | 1 | 6 | 0.23 | leak | judge | leak | — |
| SIS | 0 | 1 | 6 | 0.23 | heisenbug | judge | heisenbug | — |
| CloudStack | 0 | 5 | 1 | 0.22 | leak | judge | leak | — |
| Apex | 0 | 3 | 2 | 0.22 | race | judge | race | — |
| UIMA | 0 | 3 | 2 | 0.22 | race | judge | race | — |
| Samza | 0 | 2 | 3 | 0.22 | race | judge | race | — |
| Log4j | 0 | 2 | 3 | 0.22 | npe | judge | npe | — |
| Druid | 0 | 1 | 5 | 0.22 | race | judge | race | — |
| Maven | 0 | 1 | 5 | 0.22 | npe | judge | npe | — |
| Hudi | 0 | 1 | 5 | 0.22 | race | judge | race | — |
| Impala | 0 | 1 | 4 | 0.20 | race | judge | race | — |
| Wave | 0 | 1 | 4 | 0.20 | heisenbug | judge | heisenbug | — |
| Atlas | 0 | 1 | 4 | 0.20 | race | judge | race | — |
| Tiles | 0 | 1 | 4 | 0.20 | race | judge | race | — |
| Phoenix | 0 | 2 | 2 | 0.20 | race | judge | race | — |
| Flume | 0 | 3 | 1 | 0.19 | leak | judge | leak | — |
| ODE | 0 | 1 | 3 | 0.18 | race | judge | race | — |
| Superset | 0 | 1 | 3 | 0.18 | leak | judge | leak | — |
| Click | 0 | 1 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| Aurora | 0 | 1 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| MXNet | 0 | 0 | 7 | 0.18 | leak | judge | leak | — |
| Avro | 0 | 0 | 6 | 0.17 | leak | judge | leak | — |
| ActiveMQ | 0 | 2 | 1 | 0.16 | leak | judge | leak | — |
| JMeter | 0 | 2 | 1 | 0.16 | npe | judge | npe | — |
| cTAKES | 0 | 2 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Submarine | 0 | 2 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Portals | 0 | 1 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| Pinot | 0 | 0 | 5 | 0.16 | race | judge | race | — |
| Cocoon | 0 | 4 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Pig | 0 | 4 | 0 | 0.15 | leak | judge | leak | — |
| Ignite | 0 | 4 | 0 | 0.15 | leak | judge | leak | — |
| ORC | 0 | 0 | 4 | 0.14 | race | judge | race | — |
| ACE | 0 | 0 | 4 | 0.14 | heisenbug | judge | heisenbug | — |
| Aries | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| OpenOffice | 0 | 1 | 1 | 0.12 | npe | judge | npe | — |
| PDFBox | 0 | 1 | 1 | 0.12 | leak | judge | leak | — |
| Tika | 0 | 1 | 1 | 0.12 | leak | judge | leak | — |
| Axis2 | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| ShardingSphere | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| DataFusion | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| River | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| VXQuery | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Directory | 0 | 0 | 3 | 0.12 | race | judge | race | — |
| Hop | 0 | 0 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| Continuum | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Cordova | 0 | 2 | 0 | 0.10 | npe | judge | npe | — |
| Hama | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| MyFaces | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| Nutch | 0 | 2 | 0 | 0.10 | leak | judge | leak | — |
| Zeppelin | 0 | 2 | 0 | 0.10 | leak | judge | leak | — |
| mod_perl | 0 | 2 | 0 | 0.10 | race | judge | race | — |
| VCL | 0 | 2 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Kudu | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| Kylin | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| Doris | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| Turbine | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| ECS | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| DataSketches | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Fineract | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| MADlib | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| TinkerPop | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| Chemistry | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| CouchDB | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| Guacamole | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Oozie | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| RocketMQ | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Stanbol | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Allura | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| StreamPipes | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| REEF | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| CXF | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Geronimo | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Helix | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Ivy | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Jackrabbit | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| James | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| OFBiz | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| POI | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| SINGA | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| SpamAssassin | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Subversion | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Traffic Server | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Xalan | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Ambari | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Dubbo | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Ranger | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Rat | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Archiva | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| BookKeeper | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| ECharts | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| JSPWiki | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| ManifoldCF | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Axiom | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Torque | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Eagle | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Falcon | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Lens | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Beehive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brooklyn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CarbonData ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cayenne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Derby ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Empire-db ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Felix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Flex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Harmony ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jelly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MINA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marmotta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OJB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenEJB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenJPA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenMeetings ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenNLP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Portable Runtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qpid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roller ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shiro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sling ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tapestry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Taverna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wicket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XMLBeans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xerces ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sqoop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NetBeans ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Batik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Celix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fortress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Groovy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mynewt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OODT | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| OpenWebBeans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TomEE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iBATIS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreeMarker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bean Scripting Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NuttX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Karaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SkyWalking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Causeway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libcloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lucene.NET ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ozone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Synapse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Syncope ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Whimsy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buildr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chukwa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crimson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Etch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Excalibur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forrest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jakarta ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cactus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lenya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lucy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tuscany ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whirr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xindice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zipkin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mod_python ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SeaTunnel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APISIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bahir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bigtop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bloodhound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BuildStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BVal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daffodil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DataFu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeltaSpike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DolphinScheduler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EventMesh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flagon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fluo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gobblin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Griffin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAWQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HttpComponents ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InLong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jclouds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Johnzon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Juneau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kibble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Knox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kvrocks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mnemonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olingo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pekko ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PLC4X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ratis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Royale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Santuario ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SDAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ServiceComb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ServiceMix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShenYu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Steve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Traffic Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unomi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yetus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YuniKorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Woden ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JDO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kerby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FtpServer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vysper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abdera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crunch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deltacloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeviceMap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirectMemory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRAT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HiveMind ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joshua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jUDDI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MetaModel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MRUnit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oltu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Onami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ORO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polygene ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Regexp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sentry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stratos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tajo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trafodion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WS Muse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Log4net ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Log4cxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rivet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Websh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Airavata (counts said leak, now heisenbug), IoTDB (counts said leak, now heisenbug), AsterixDB (counts said leak, now heisenbug), Streams (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:29 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/apache-project.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (OODT; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/apache-project.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 407, pass B kept 284 of 2058 harvested lines |
| obvious coverage | PASS | 35/35 obvious answers accepted |
| head recall | PASS | head 29/29 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 141/149 (95%); 0 Inbox-only, 8 added to the Inbox; misses: Tez, Artemis, HugeGraph, FOP, Shindig, Slider, Droids, Blur (design/recall/apache-project-probe.md) |
| link coverage | PASS | 123/280 answers have an article (123 found now) (44%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 280 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 43/280 (15%) already score there, e.g. tomcat, spark, storm, groovy, arrow |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 19 | 19 |
| Memory leak | 49 | 49 |
| Race condition | 80 | 80 |
| Heisenbug | 130 | 130 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 17.

Source gaps (report only, adopting a source is the owner's call): 8 listed answers the bank lacks; 26 proposed sources exist (design/source-audit/apache-project.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: OODT**: first: Apache OODT came from NASA's Jet Propulsion Laboratory and was the first NASA-developed project to become an Apache top-level project, in 2011.
- **Works on my machine: none**: No candidate passes all three tests: ZooKeeper, Pig, Wave and Mesos are sincere answers for tech-literate players, and Cocoon, Velocity and Harmony are mid-depth cuts with no in-joke or shibboleth reputation.

Contenders:

- Bit Flip: Harmony: other: Apache Harmony's class libraries formed the basis of Android's core Java libraries, and Sun's refusal to give Harmony an unrestricted Java TCK led the ASF to resign from the JCP Executive Committee in 2010.
- Bit Flip: Wave: cautionary: Google Wave was launched with huge hype in 2009, abandoned by Google in 2010, donated to the Apache Incubator, and retired there in 2018.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## apache-project
_Name an Apache Software Foundation project_

Works on my machine:
- [ ] Cocoon
- [ ] Harmony
- [ ] Velocity
- [ ] Pig
- [ ] Mesos
- [ ] Wave
- [ ] ZooKeeper
- [ ] other: 

Bit Flip:
- [ ] Empire-db
- [ ] Beehive
- [ ] OODT
- [ ] Guacamole
- [ ] Jelly
- [ ] Wookie
- [ ] Xindice
- [ ] Gump
- [ ] POI
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 0 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 71 |
| merge | done | 33 |
| aliases | done | 69 |
| recall | done | 78 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): BuildStream, Streams, Kerby, FtpServer, Vysper, SSHD, DRAT, Joshua, jUDDI, Tez, FOP, Shindig, Slider, Droids, Blur.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/apache-project.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:36 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (36): ActiveMQ Artemis, HugeGraph, Apache Amoro, Apache Answer, Apache Celeborn, Apache Cloudberry, Apache Edgent, Apache Fory, Apache Gluten, Apache GraphAr, Apache Gravitino, Apache HertzBeat, Apache HoraeDB, Apache Iggy, Apache IvyDE, Apache Kyuubi, Apache Linkis, Apache Livy, Apache Milagro, Apache Neethi, Apache Nemo, Apache OpenDAL, Apache Paimon, Apache Pegasus, Apache Polaris, Apache Rampart, Apache ResilientDB, Apache Seata, Apache Spot, Apache StreamPark, Apache Tamaya, Apache Teaclave, Apache Toree, Apache Uniffle, Apache Wayang, Apache XTable.
- Folded into an existing answer as an alias (1): Apache HugeGraph -> HugeGraph.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/apache-project.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

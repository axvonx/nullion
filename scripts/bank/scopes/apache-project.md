# Scope: Name an Apache Software Foundation project
id: apache-project · by: claude (draft: the owner may veto any line)

A software project of the Apache Software Foundation (ASF): top-level, incubating or retired to the Attic. It is a named project that the ASF itself hosts, as listed on projects.apache.org or in the Attic, and not software that merely carries the Apache License. The "Apache " prefix is optional, so "Apache Kafka" and "Kafka" are one answer.

## Sub-kinds
- web servers and Java platforms: Apache HTTP Server (httpd), Tomcat, TomEE, Geronimo, Felix, Karaf
- big data and processing: Hadoop, Spark, Flink, Hive, Pig, Beam, Storm, Druid, Arrow, Impala
- messaging and streaming: Kafka, ActiveMQ, Pulsar, RocketMQ, Camel, Qpid
- databases and search: Cassandra, CouchDB, HBase, Lucene, Solr, Ignite, Doris
- build, CI and developer tools: Maven, Ant, Ivy, Gradle's peer Groovy, Subversion, NetBeans, Jena
- web frameworks and libraries: Struts, Wicket, Commons, Log4j, Velocity, Cocoon, Axis
- cloud, infrastructure and ML: Mesos, CloudStack, Airflow, Ambari, ZooKeeper, MXNet, NuttX
- end-user and office software: OpenOffice, SpamAssassin, Wave
- retired Attic projects: Mesos, Wave, Harmony, Lucene.Net's peers such as Shindig, Aurora

## In
- Active top-level projects (NuttX, Arrow) and retired Attic projects (Mesos, OpenOffice, Wave).
- Podlings: In once the podling is listed on projects.apache.org; Out while it is only on the Incubator's own pages or proposals.
- Aliases and forms of one answer: "Apache web server", "httpd" and "Apache HTTP Server" are the same answer; "Apache Kafka" and "Kafka" are the same answer.
- Spelling and case variants: ZooKeeper, Zookeeper, Zoo Keeper.
- Subprojects that are themselves listed projects (Commons is one project, but Lucene, Solr and Hadoop each stand alone).

## Out
- Bare "Apache" alone: it names no one project.
- The Apache Software Foundation itself, and the Apache License.
- Non-ASF software that merely uses the Apache License (TensorFlow, Kubernetes, Android, Elasticsearch's older releases).
- Modules, classes and artifacts inside a project (mod_rewrite, HDFS, log4j-core): the project is the answer unless the part is itself a listed project.
- Forks and third-party distributions (Cloudera, Hortonworks, Amazon EMR).
- Other organisations with "Apache" in the name (Apache Corporation, the Apache tribe, Apache helicopters).
- ASF committees and events with no software (Community Over Code).

## Examples
- off-by-one: Apache HTTP Server, Tomcat, Kafka, Spark, Hadoop
- npe: Maven, Cassandra, Lucene, Solr, Subversion
- leak: Airflow, Flink, Camel, ActiveMQ, Struts
- race: NuttX, Arrow, Pulsar, Druid, Impala
- heisenbug: Wave, Shindig, Harmony, Aurora, Cocoon

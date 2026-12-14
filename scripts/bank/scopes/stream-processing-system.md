# Scope: Name a stream processing system
id: stream-processing-system · by: claude (draft: the owner may veto any line)
source kinds: papers

A named system, framework, library, database, research prototype, architecture or primitive for processing unbounded data streams, current or historical. Counts as much as a well-known engine: a research system from a paper, a streaming database, or a named design such as Lambda architecture, the Dataflow model or watermarks. Judged by the name people use in code, docs or papers. Generic descriptions of stream processing do not count.

## Sub-kinds
- engines and frameworks: Apache Flink, Apache Storm, Apache Samza, Apache Heron, Apache Apex
- embedded stream libraries: Kafka Streams, Akka Streams, Project Reactor, Apache Beam (model with runners)
- dataflow systems: Google Cloud Dataflow, Timely Dataflow, Naiad, Differential Dataflow
- streaming databases: Materialize, RisingWave, ksqlDB, Spark Structured Streaming
- complex event processing: Esper, Siddhi, Drools Fusion
- research and historical systems: Aurora, Borealis, TelegraphCQ, STREAM, Gigascope, Medusa, S4, MillWheel, Trill
- architectures and models: Lambda architecture, Kappa architecture, the Dataflow model
- named primitives and managed services: watermarks, asynchronous barrier snapshotting, Azure Stream Analytics, Amazon Managed Service for Apache Flink

## In
- Named engines, frameworks, libraries, databases and research systems, current or historical.
- Named architectures, models and primitives that the stream processing literature or docs call by name.
- Projects named by their project name when that is how people say it (Flink, Materialize).

## Out
- Message brokers and logs alone: Kafka, Pulsar, Kinesis Data Streams, NATS, RabbitMQ (Kafka Streams and Pulsar Functions are In).
- Generic unnamed concepts: stream, windowing, backpressure, event time, exactly-once, state.
- APIs, classes and operators: DataStream, KStream, keyBy, map, tumbling window.
- Query languages as such: CQL, StreamSQL.
- Job, cluster, topic and config names, and individual deployments.
- Batch-only engines (Hadoop MapReduce, Hive) and general databases without a streaming design (PostgreSQL, MySQL).
- Non-data streams: TCP streams, HTTP/2 streams, audio streams.

## Examples
- off-by-one: Apache Flink, Apache Storm, Spark Structured Streaming, Kafka Streams, Apache Beam
- npe: Apache Samza, Google MillWheel, Apache Heron, Esper, Siddhi
- leak: Naiad, Aurora, Borealis, TelegraphCQ, Timely Dataflow
- race: Materialize, RisingWave, S4, Trill, Differential Dataflow
- heisenbug: STREAM, Medusa, Gigascope, Akka Streams, ksqlDB

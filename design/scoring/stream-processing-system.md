# Scoring: stream-processing-system (Name a stream processing system)

174 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 12 (7%) | 12 | 0 |
| leak | 18 (10%) | 18 | 0 |
| race | 14 (8%) | 14 | 0 |
| heisenbug | 128 (74%) | 128 | 0 |

Same tier as today: 174/174 (100%).

## Off-by-one (2)

Apache Flink 3.5 [1221c 7725q 7f 0s 164p], Spark Structured Streaming 3.5 [0c 82193q 9f 44736s 0p]

## Null pointer exception (12)

Kafka Streams 3.3 [0c 4017q 0f 0s 25p], Apache Storm 3.0 [135c 2581q 8f 0s 0p], Google Cloud Dataflow 2.8 [0c 5510q 0f 0s 3p], Apache Beam 2.8 [376c 4824q 1f 0s 0p], Azure Stream Analytics 2.3 [0c 922q 0f 0s 0p], ksqlDB 2.3 [0c 934q 2f 0s 14p], Apache NiFi 2.2 [0c 5254q 5f 0s 19p], Akka Streams 2.2 [0c 0q 0f 0s 3p], Apache Samza 2.2 [0c 81q 0f 0s 7p], Lambda architecture 2.0 [1235c 34q 0f 0s 0p], Flink CEP 2.0 [0c 371q 0f 0s 0p], RxJava 1.8 [0c 6968q 5f 48126s 14p]^

## Memory leak (18)

RxJS 1.9 [0c 20900q 0f 0s 86p], Project Reactor 1.6 [0c 3300q 1f 0s 0p], Delta Live Tables 1.6 [0c 209q 0f 0s 0p], StreamSets Data Collector 1.4 [0c 183q 0f 0s 3p], Spring Cloud Data Flow 1.4 [0c 1303q 0f 0s 0p], Esper 1.3 [0c 539q 0f 0s 1p], Hazelcast Jet 1.2 [0c 187q 0f 0s 0p], Apache Apex 1.1 [15c 51q 2f 0s 0p], Monix 1.0 [0c 96q 0f 0s 0p], Microsoft StreamInsight 0.9 [0c 92q 0f 0s 0p], Siddhi 0.9 [0c 410q 0f 0s 2p], PipelineDB 0.8 [0c 51q 1f 0s 0p], Drools Fusion 0.7 [0c 165q 0f 0s 0p], Apama 0.6 [0c 33q 0f 0s 0p], Highland.js 0.6 [0c 77q 0f 0s 0p], Bacon.js 0.6 [0c 198q 0f 0s 0p], Decodable 0.5 [0c 689q 0f 0s 0p], Denormalized 0.1 [0c 85q 0f 0s 0p]

## Race condition (14)

JStorm 1.3 [0c 5q 1f 3857s 0p], NVIDIA DeepStream SDK 1.2 [0c 18q 2f 0s 1p], RisingWave 1.2 [0c 0q 0f 0s 33p], Streamparse 1.2 [0c 17q 0f 0s 0p], Faust 1.2 [0c 0q 23f 3223s 0p], ZIO Streams 1.1 [0c 18q 0f 0s 1p], GenStage 1.1 [0c 23q 0f 0s 8p], Apache Pekko 1.0 [0c 0q 0f 0s 18p], Differential Dataflow 0.8 [0c 0q 0f 0s 22p], Apache Edgent 0.8 [0c 10q 0f 0s 0p], IBM InfoSphere Streams 0.8 [0c 27q 0f 0s 1p], Feldera 0.6 [0c 0q 0f 0s 36p], DBSP 0.3 [0c 0q 0f 0s 30p], Boyer–Moore majority vote algorithm 0.2 [1570c 0q 0f 0s 2p]

## Heisenbug (128)

Pulsar Functions 1.9 [0c 0q 0f 0s 0p], Materialize 1.8 [0c 0q 0f 0s 0p], Discretized Streams 1.8 [0c 0q 0f 0s 0p], Puma 1.6 [0c 0q 0f 0s 0p], Confluent Cloud for Apache Flink 1.6 [0c 0q 0f 0s 0p], Storm Trident 1.6 [0c 0q 0f 0s 0p], Aurora 1.6 [0c 0q 0f 0s 0p], STREAM 1.6 [0c 0q 5f 0s 0p], the Dataflow model 1.5 [0c 0q 0f 0s 0p], Timely Dataflow 1.5 [0c 0q 0f 0s 8p], FS2 1.5 [0c 0q 0f 0s 0p], Amazon Managed Service for Apache Flink 1.4 [0c 0q 0f 0s 0p], Blink 1.4 [0c 0q 0f 0s 0p], Swave 1.4 [0c 0q 0f 0s 0p], Ververica Platform 1.3 [0c 0q 0f 0s 0p], Alibaba Cloud Realtime Compute for Apache Flink 1.2 [0c 0q 0f 0s 0p], Redpanda Connect 1.2 [0c 0q 2f 0s 14p], System S 1.2 [0c 0q 0f 0s 0p], Apache Pekko Streams 1.2 [0c 0q 0f 0s 0p], Benthos 1.2 [0c 0q 2f 0s 0p], MillWheel 1.1 [0c 0q 0f 0s 0p], Aiven for Apache Flink 1.1 [0c 0q 0f 0s 0p], Streamz 1.1 [0c 6q 0f 0s 0p], Kappa architecture 1.1 [0c 0q 0f 0s 0p], Apache StreamPipes 1.1 [0c 3q 0f 0s 0p], Squall 1.1 [0c 0q 0f 0s 0p], S4 1.0 [0c 0q 0f 0s 0p], Apache Flink Stateful Functions 1.0 [0c 0q 0f 0s 1p], Tributary 1.0 [0c 0q 1f 0s 0p], Epsio 1.0* [0c 0q 0f 0s 10p], Broadway 1.0 [0c 0q 1f 0s 0p], Numaflow 1.0 [0c 0q 0f 0s 2p], Arroyo 1.0 [0c 0q 1f 0s 0p], TIBCO BusinessEvents 1.0 [0c 0q 0f 0s 0p], Quix Streams 1.0 [0c 0q 0f 0s 0p], Apache RocketMQ Streams 0.9 [0c 0q 0f 0s 0p], Apache Heron 0.9 [0c 0q 0f 0s 0p], StormCV 0.9 [0c 0q 0f 0s 0p], SASE 0.9 [0c 0q 0f 0s 0p], StreamBase 0.9 [0c 8q 0f 0s 0p], Muppet 0.9 [0c 0q 0f 0s 0p], FastStream 0.9 [0c 0q 0f 0s 0p], S-Store 0.9 [0c 0q 0f 0s 0p], Turbine 0.9 [0c 0q 2f 0s 0p], Stylus 0.9 [0c 0q 0f 0s 0p], Striim 0.9 [0c 2q 0f 0s 0p], TelegraphCQ 0.9 [0c 0q 0f 0s 0p], Tencent Cloud Oceanus 0.9 [0c 0q 1f 0s 0p], Naiad 0.9 [0c 0q 0f 0s 0p], SAP ESP 0.9 [0c 0q 0f 0s 0p], Apache Gearpump 0.8 [0c 0q 0f 0s 0p], Wallaroo 0.8 [0c 0q 0f 0s 0p], Trill 0.8 [0c 0q 0f 0s 0p], SEEP 0.8 [0c 0q 0f 0s 0p], Onyx 0.8 [0c 0q 4f 0s 0p], Samza-Luwak 0.8 [0c 0q 0f 0s 0p], SQLstream 0.8 [0c 0q 0f 0s 0p], IBM Streams (SPL) 0.8 [0c 0q 0f 0s 1p], Mantis 0.8 [0c 0q 0f 0s 0p], Google Photon 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

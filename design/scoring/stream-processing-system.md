# Scoring: stream-processing-system (Name a stream processing system)

62 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 10 (16%) | 10 | 0 |
| leak | 8 (13%) | 8 | 0 |
| race | 4 (6%) | 4 | 0 |
| heisenbug | 38 (61%) | 38 | 0 |

Same tier as today: 62/62 (100%).

## Off-by-one (2)

Apache Flink 3.5 [1221c 7725q 7f 0s], Spark Structured Streaming 3.5 [0c 5594q 0f 0s]

## Null pointer exception (10)

Kafka Streams 3.3 [0c 4017q 0f 0s], Apache Storm 3.0 [135c 2581q 8f 0s], Google Cloud Dataflow 2.8 [0c 5510q 0f 0s], Apache Beam 2.8 [376c 4824q 1f 0s], Azure Stream Analytics 2.3 [0c 922q 0f 0s], ksqlDB 2.3 [0c 934q 2f 0s], Akka Streams 2.2 [0c 0q 0f 0s], Apache Samza 2.2 [0c 81q 0f 0s], Lambda architecture 2.0 [1235c 34q 0f 0s], Flink CEP 2.0 [0c 371q 0f 0s]

## Memory leak (8)

Project Reactor 1.6 [0c 3300q 1f 0s], Esper 1.3 [0c 539q 0f 0s], System S 1.2 [0c 4708q 0f 0s], Hazelcast Jet 1.2 [0c 187q 0f 0s], Apache Apex 1.1 [0c 51q 0f 0s], Siddhi 0.9 [0c 410q 0f 0s], PipelineDB 0.8 [0c 51q 1f 0s], Drools Fusion 0.7 [0c 165q 0f 0s]

## Race condition (4)

Faust 1.2 [0c 0q 23f 3223s], IBM InfoSphere Streams 0.8 [0c 27q 0f 0s], Medusa 0.7 [0c 13q 0f 0s], Boyer–Moore majority vote algorithm 0.2 [1570c 0q 0f 0s]

## Heisenbug (38)

Pulsar Functions 1.9 [0c 0q 0f 0s], Materialize 1.8 [0c 0q 0f 0s], Discretized Streams 1.8 [0c 0q 0f 0s], Aurora 1.6 [0c 0q 0f 0s], STREAM 1.6 [0c 0q 5f 0s], The Dataflow model 1.5 [0c 0q 0f 0s], Timely Dataflow 1.5 [0c 0q 0f 0s], Amazon Managed Service for Apache Flink 1.4 [0c 0q 0f 0s], RisingWave 1.2 [0c 0q 0f 0s], MillWheel 1.1 [0c 0q 0f 0s], Kappa architecture 1.1 [0c 0q 0f 0s], S4 1.0 [0c 0q 0f 0s], Apache Flink Stateful Functions 1.0 [0c 0q 0f 0s], Arroyo 1.0 [0c 0q 1f 0s], Apache Heron 0.9 [0c 0q 0f 0s], SASE 0.9 [0c 0q 0f 0s], Muppet 0.9 [0c 0q 0f 0s], S-Store 0.9 [0c 0q 0f 0s], Striim 0.9 [0c 2q 0f 0s], TelegraphCQ 0.9 [0c 0q 0f 0s], Naiad 0.9 [0c 0q 0f 0s], Apache Gearpump 0.8 [0c 0q 0f 0s], Differential Dataflow 0.8 [0c 0q 0f 0s], Wallaroo 0.8 [0c 0q 0f 0s], Trill 0.8 [0c 0q 0f 0s], SQLstream 0.8 [0c 0q 0f 0s], Mantis 0.8 [0c 0q 0f 0s], Google Photon 0.8 [0c 0q 0f 0s], Borealis 0.7 [0c 0q 1f 0s], Bytewax 0.7 [0c 0q 0f 0s], Pathway 0.7 [0c 0q 0f 0s], NiagaraCQ 0.6 [0c 0q 0f 0s], Watermarks 0.6 [0c 0q 0f 0s], Misra–Gries heavy hitters algorithm 0.5 [257c 0q 0f 0s], Cayuga 0.4 [0c 0q 0f 0s], Asynchronous barrier snapshotting 0.3 [0c 0q 0f 0s], Punctuations 0.3 [0c 0q 0f 0s], Lossy Count Algorithm 0.3 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

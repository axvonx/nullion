# Scoring: stream-processing-system (Name a stream processing system)

62 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 10 (16%) | 10 | 0 |
| leak | 7 (11%) | 7 | 0 |
| race | 5 (8%) | 3 | 0 |
| heisenbug | 38 (61%) | 40 | 0 |

Same tier as today: 60/62 (97%).

## Off-by-one (2)

Apache Flink 3.5 [1221c 7725q 7f 0s 164p], Spark Structured Streaming 3.5 [0c 5594q 0f 0s 0p]

## Null pointer exception (10)

Kafka Streams 3.3 [0c 4017q 0f 0s 25p], Apache Storm 3.0 [135c 2581q 8f 0s 0p], Google Cloud Dataflow 2.8 [0c 5510q 0f 0s 3p], Apache Beam 2.8 [376c 4824q 1f 0s 0p], Azure Stream Analytics 2.3 [0c 922q 0f 0s 0p], ksqlDB 2.3 [0c 934q 2f 0s 14p], Akka Streams 2.2 [0c 0q 0f 0s 3p], Apache Samza 2.2 [0c 81q 0f 0s 7p], Lambda architecture 2.0 [1235c 34q 0f 0s 0p], Flink CEP 2.0 [0c 371q 0f 0s 0p]

## Memory leak (7)

Project Reactor 1.6 [0c 3300q 1f 0s 0p], Esper 1.3 [0c 539q 0f 0s 1p], Hazelcast Jet 1.2 [0c 187q 0f 0s 0p], Apache Apex 1.1 [0c 51q 0f 0s 0p], Siddhi 0.9 [0c 410q 0f 0s 2p], PipelineDB 0.8 [0c 51q 1f 0s 0p], Drools Fusion 0.7 [0c 165q 0f 0s 0p]

## Race condition (5)

RisingWave 1.2 [0c 0q 0f 0s 33p], Faust 1.2 [0c 0q 23f 3223s 0p], Differential Dataflow 0.8 [0c 0q 0f 0s 22p], IBM InfoSphere Streams 0.8 [0c 27q 0f 0s 1p], Boyer–Moore majority vote algorithm 0.2 [1570c 0q 0f 0s 2p]

## Heisenbug (38)

Pulsar Functions 1.9 [0c 0q 0f 0s 0p], Materialize 1.8 [0c 0q 0f 0s 0p], Discretized Streams 1.8 [0c 0q 0f 0s 0p], Aurora 1.6 [0c 0q 0f 0s 0p], STREAM 1.6 [0c 0q 5f 0s 0p], the Dataflow model 1.5 [0c 0q 0f 0s 0p], Timely Dataflow 1.5 [0c 0q 0f 0s 8p], Amazon Managed Service for Apache Flink 1.4 [0c 0q 0f 0s 0p], System S 1.2 [0c 0q 0f 0s 0p], MillWheel 1.1 [0c 0q 0f 0s 0p], Kappa architecture 1.1 [0c 0q 0f 0s 0p], S4 1.0 [0c 0q 0f 0s 0p], Apache Flink Stateful Functions 1.0 [0c 0q 0f 0s 1p], Arroyo 1.0 [0c 0q 1f 0s 0p], Apache Heron 0.9 [0c 0q 0f 0s 0p], SASE 0.9 [0c 0q 0f 0s 0p], Muppet 0.9 [0c 0q 0f 0s 0p], S-Store 0.9 [0c 0q 0f 0s 0p], Striim 0.9 [0c 2q 0f 0s 0p], TelegraphCQ 0.9 [0c 0q 0f 0s 0p], Naiad 0.9 [0c 0q 0f 0s 0p], Apache Gearpump 0.8 [0c 0q 0f 0s 0p], Wallaroo 0.8 [0c 0q 0f 0s 0p], Trill 0.8 [0c 0q 0f 0s 0p], SQLstream 0.8 [0c 0q 0f 0s 0p], Mantis 0.8 [0c 0q 0f 0s 0p], Google Photon 0.8 [0c 0q 0f 0s 0p], Medusa 0.7 [0c 0q 0f 0s 0p], Borealis 0.7 [0c 0q 1f 0s 0p], Bytewax 0.7 [0c 0q 0f 0s 5p], Pathway 0.7 [0c 0q 0f 0s 0p], NiagaraCQ 0.6 [0c 0q 0f 0s 0p], watermarks 0.6 [0c 0q 0f 0s 0p], Misra–Gries heavy hitters algorithm 0.5 [257c 0q 0f 0s 0p], Cayuga 0.4 [0c 0q 0f 0s 0p], asynchronous barrier snapshotting 0.3 [0c 0q 0f 0s 0p], punctuations 0.3 [0c 0q 0f 0s 0p], Lossy Count Algorithm 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

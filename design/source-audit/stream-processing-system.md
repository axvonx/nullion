# Source audit: stream-processing-system (Name a stream processing system)

Status draft, 63 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## embedded stream libraries · ~8 in bank · 8 verified missing

Missing: RxJava, Rx.NET, RxJS, Kotlin Flow, Java Stream API, Vert.x, Highland.js, Spring Cloud Stream

- ~ github `ReactiveX/RxJava src/main/java/io/reactivex`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: rxjava4
- ~ github `reactor/reactor-core reactor-core/src/main/java/reactor/core`: 11 entries, 0 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: CorePublisher, CoreSubscriber, Disposable, Disposables, Exceptions, Fuseable, Scannable, observability, package info, publisher

## engines and frameworks · ~15 in bank · 6 verified missing

Missing: Apache NiFi, Spring Cloud Stream, Apache Edgent, StreamSets Data Collector, Apache Ignite, Apache Flume

- ~ github `apache/beam runners`: 13 entries, 2 already in the bank, 11 new (shares almost nothing with the bank: probably not a list of this category). New: core java, direct java, extensions java, google cloud dataflow java, java fn execution, java job service, jet, local java, portability, prism
- ✓ wiki `Category:Streaming`: 354 entries, 4 already in the bank, 350 new. New: 123Movies, 24Six, 8tracks, AIMP, ALLPlayer, ATVOD, Ace Stream, Acetrax, Acorn TV, Acquisition of DirecTV by AT&T

## dataflow systems · ~6 in bank · 6 verified missing

Missing: Apache NiFi, Apache Flume, Dryad, DryadLINQ, Apache Tez, StreamSets Data Collector

- ✗ github `apache/nifi nifi-nar-bundles`: gh api: gh: Not Found (HTTP 404)

## research and historical systems · ~14 in bank · 6 verified missing

Missing: TinyDB, Cougar, Stratosphere, Nephele, Hyracks, Dryad

- ✓ url `https://dblp.org/db/conf/vldb/index.html`: HTTP 200, 3279 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## streaming databases · ~8 in bank · 5 verified missing

Missing: Timeplus Proton, Apache Druid, Apache Pinot, DeltaStream, Estuary Flow

- ✗ url `https://db-engines.com/en/ranking`: URLError: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: unable to get local issuer certificate (_ssl.

## complex event processing · ~6 in bank · 5 verified missing

Missing: Apama, Microsoft StreamInsight, TIBCO StreamBase, Oracle Stream Analytics, Sybase Event Stream Processor

- ✗ github `espertechinc/esper esper/src/main/java/com/espertech/esper`: gh api: gh: Not Found (HTTP 404)

## architectures and models · ~10 in bank · 4 verified missing

Missing: Kahn process networks, Synchronous dataflow, Lustre, Esterel

- ✓ local `refs/wikipedia-lists/List_of_algorithms.json`: a file (108141 bytes) naming 0 of the missing: needs an extract regex to harvest

## named primitives and managed services · ~6 in bank · 3 verified missing

Missing: Confluent Cloud, Amazon Kinesis Data Streams, Azure Event Hubs

- ✓ url `https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html`: HTTP 200, 22294 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://learn.microsoft.com/en-us/azure/stream-analytics/`: HTTP 200, 52483 bytes, naming 1 of the missing (Azure Event Hubs): needs fetching (fetch-references.py) and an extract

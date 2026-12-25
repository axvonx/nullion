# Scoring: time-series-database (Name a time-series database)

103 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 12 (12%) | 13 | 0 |
| leak | 10 (10%) | 10 | 0 |
| race | 5 (5%) | 5 | 0 |
| heisenbug | 74 (72%) | 73 | 0 |

Same tier as today: 102/103 (99%).

## Off-by-one (2)

InfluxDB 4.1 [1801c 3034q 21f 31834s 124p], Prometheus 3.8 [2121c 7105q 24f 67931s 0p]

## Null pointer exception (12)

TimescaleDB 2.9 [1635c 723q 16f 23903s 123p], Graphite 2.9 [458c 0q 0f 0s 0p], RRDtool 2.6 [510c 522q 41f 1123s 17p], ClickHouse 2.5 [6941c 2043q 8f 51216s 1164p], OpenTSDB 2.3 [0c 262q 4f 0s 0p], VictoriaMetrics 2.2 [0c 125q 9f 18235s 81p], Druid 2.2 [233c 3q 3f 14098s 0p], RedisTimeSeries 2.2 [0c 35q 1f 1060s 1p], Amazon Timestream 2.1 [0c 160q 0f 0s 13p], Grafana Mimir 2.1 [0c 14q 0f 0s 6p], Amazon Managed Service for Prometheus 2.0 [0c 0q 0f 0s 2p], TDengine 1.8 [0c 222q 1f 25214s 4p]^

## Memory leak (10)

Azure Data Explorer 1.9 [0c 1971q 0f 0s 0p], QuestDB 1.7 [197c 271q 4f 0s 39p], Azure Time Series Insights 1.7 [0c 97q 0f 0s 0p], KairosDB 1.5 [0c 59q 0f 0s 2p], GreptimeDB 1.4 [0c 1q 3f 6847s 17p], CnosDB 1.3 [0c 343q 0f 0s 0p], DolphinDB 1.2 [0c 860q 0f 0s 7p], GridDB 1.1 [0c 353q 0f 0s 0p], Apache IoTDB 0.9 [97c 469q 0f 0s 0p], Thanos 0.9 [0c 74q 5f 0s 0p]

## Race condition (5)

Google Cloud Managed Service for Prometheus 1.7 [0c 14q 0f 0s 0p], LinDB 1.5 [0c 0q 1f 3062s 0p], Promscale 1.2 [0c 1q 3f 1308s 0p], Riak TS 1.2 [465c 17q 0f 0s 0p], Warp 10 0.7 [0c 11q 0f 0s 0p]

## Heisenbug (74)

kdb+ 1.8 [1108c 0q 0f 0s 0p], Gorilla 1.8 [0c 0q 9f 0s 0p], M3DB 1.8 [0c 0q 0f 0s 3p], Metrictank 1.6 [0c 0q 0f 0s 0p], InfluxDB IOx 1.6 [0c 0q 0f 0s 0p], Timestream for InfluxDB 1.5 [0c 0q 0f 0s 1p], PI System 1.5 [0c 0q 0f 0s 0p], BTrDB 1.4 [0c 0q 0f 0s 0p], Arctic 1.3 [0c 0q 1f 0s 0p], Alibaba Cloud TSDB 1.2 [0c 0q 0f 0s 0p], OneTick 1.2 [0c 0q 0f 0s 0p], BigGraphite 1.2 [0c 0q 0f 0s 0p], ModelarDB 1.2 [0c 0q 0f 0s 0p], Beringei 1.1 [0c 0q 0f 0s 0p], Canary Historian 1.1 [0c 0q 1f 0s 0p], TSM 1.1 [0c 0q 0f 0s 0p], Wonderware Historian 1.1 [0c 0q 0f 0s 1p], FactoryTalk Historian 1.1 [0c 0q 0f 0s 0p], tstorage 1.1 [0c 0q 0f 0s 0p], openGemini 1.0 [0c 0q 0f 0s 0p], Oracle TimeSeries 1.0 [0c 0q 0f 0s 0p], Cortex 1.0 [0c 0q 0f 0s 0p], Xephon-K 1.0 [0c 0q 0f 0s 0p], Netdata dbengine 1.0 [0c 0q 0f 0s 0p], FiloDB 0.9 [0c 0q 0f 0s 0p], Tgres 0.9 [0c 0q 0f 0s 0p], Chronix 0.9 [0c 0q 0f 0s 0p], TsFile 0.9 [0c 0q 0f 0s 1p], Hawkular Metrics 0.9 [0c 0q 0f 0s 0p], Blueflood 0.9 [0c 0q 0f 0s 0p], Axibase Time Series Database 0.8 [0c 0q 0f 0s 0p], Proficy Historian 0.8 [0c 0q 0f 0s 0p], MarketStore 0.8 [0c 0q 0f 0s 0p], QuasarDB 0.8 [0c 0q 0f 0s 0p], Tencent CTSDB 0.8 [0c 0q 0f 0s 0p], Gnocchi 0.8 [0c 0q 1f 323s 0p], μts 0.8 [0c 0q 0f 0s 0p], TempoIQ 0.8 [0c 3q 0f 0s 1p], Ceres 0.8 [0c 0q 0f 0s 0p], Newts 0.8 [0c 0q 0f 0s 0p], InfoPlus.21 0.8 [0c 0q 0f 0s 0p], GaussDB(for Influx) 0.7 [0c 0q 0f 0s 0p], Lindorm 0.7 [0c 0q 0f 0s 0p], Argus 0.7 [0c 0q 0f 0s 0p], Informix TimeSeries 0.7 [0c 0q 0f 0s 0p], Akumuli 0.7 [0c 0q 1f 838s 0p], Khronus 0.7 [0c 0q 0f 0s 0p], Cyanite 0.7 [0c 0q 0f 0s 0p], CeresDB 0.7 [0c 0q 0f 0s 0p], IRONdb 0.7 [0c 0q 0f 0s 1p], Timely 0.6 [0c 0q 0f 0s 0p], Machbase 0.6 [0c 0q 0f 0s 0p], FlashDB 0.6 [0c 0q 0f 0s 0p], KWDB 0.6 [0c 0q 0f 0s 0p], Atlas 0.6 [0c 0q 0f 0s 0p], Peregreen 0.5 [0c 0q 0f 0s 2p], pg_timeseries 0.5 [0c 0q 0f 0s 0p], SiriDB 0.5 [0c 0q 0f 0s 1p], PHD Historian 0.5 [0c 0q 0f 0s 2p], Monarch 0.5 [218c 0q 3f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

# Scoring: time-series-database (Name a time-series database)

57 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 10 (18%) | 10 | 0 |
| leak | 7 (12%) | 7 | 0 |
| race | 2 (4%) | 2 | 0 |
| heisenbug | 36 (63%) | 36 | 0 |

Same tier as today: 57/57 (100%).

## Off-by-one (2)

InfluxDB 4.1 [1801c 3034q 21f 31834s], Prometheus 3.8 [2121c 7105q 24f 67931s]

## Null pointer exception (10)

TimescaleDB 2.9 [1635c 723q 16f 23903s], Graphite 2.9 [458c 0q 0f 0s], RRDtool 2.6 [510c 522q 41f 1123s], ClickHouse 2.5 [6941c 2043q 8f 51216s], OpenTSDB 2.3 [0c 262q 4f 0s], VictoriaMetrics 2.2 [0c 125q 9f 18235s], Druid 2.2 [233c 3q 3f 14098s], Amazon Timestream 2.1 [0c 160q 0f 0s], Grafana Mimir 2.1 [0c 14q 0f 0s], TDengine 1.8 [0c 222q 1f 25214s]^

## Memory leak (7)

Azure Data Explorer 1.9 [0c 1971q 0f 0s], QuestDB 1.7 [197c 271q 4f 0s], KairosDB 1.5 [0c 59q 0f 0s], GreptimeDB 1.4 [0c 1q 3f 6847s], DolphinDB 1.2 [0c 860q 0f 0s], GridDB 1.1 [0c 353q 0f 0s], Apache IoTDB 0.9 [97c 469q 0f 0s]

## Race condition (2)

Riak TS 1.2 [465c 17q 0f 0s], Warp 10 0.7 [0c 11q 0f 0s]

## Heisenbug (36)

kdb+ 1.8 [0c 0q 0f 0s], Gorilla 1.8 [0c 0q 9f 0s], M3DB 1.8 [0c 0q 0f 0s], InfluxDB IOx 1.6 [0c 0q 0f 0s], Timestream for InfluxDB 1.5 [0c 0q 0f 0s], PI System 1.5 [0c 0q 0f 0s], BTrDB 1.4 [0c 0q 0f 0s], Arctic 1.3 [0c 0q 1f 0s], ModelarDB 1.2 [0c 0q 0f 0s], Beringei 1.1 [0c 0q 0f 0s], Canary Historian 1.1 [0c 0q 0f 0s], TSM 1.1 [0c 0q 0f 0s], Wonderware Historian 1.1 [0c 0q 0f 0s], openGemini 1.0 [0c 0q 0f 0s], Cortex 1.0 [0c 0q 0f 0s], FiloDB 0.9 [0c 0q 0f 0s], Chronix 0.9 [0c 0q 0f 0s], TsFile 0.9 [0c 0q 0f 0s], Hawkular Metrics 0.9 [0c 0q 0f 0s], Blueflood 0.9 [0c 0q 0f 0s], Proficy Historian 0.8 [0c 0q 0f 0s], QuasarDB 0.8 [0c 0q 0f 0s], Gnocchi 0.8 [0c 0q 1f 323s], Ceres 0.8 [0c 0q 0f 0s], Akumuli 0.7 [0c 0q 1f 838s], Cyanite 0.7 [0c 0q 0f 0s], CeresDB 0.7 [0c 0q 0f 0s], IRONdb 0.7 [0c 0q 0f 0s], Timely 0.6 [0c 0q 0f 0s], Atlas 0.6 [0c 0q 0f 0s], pg_timeseries 0.5 [0c 0q 0f 0s], SiriDB 0.5 [0c 0q 0f 0s], PHD Historian 0.5 [0c 0q 0f 0s], Monarch 0.5 [218c 0q 3f 0s], DalmatinerDB 0.5 [0c 0q 0f 0s], Whisper 0.4 [0c 0q 6f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

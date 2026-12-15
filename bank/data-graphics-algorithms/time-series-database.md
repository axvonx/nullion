# Name a time-series database
id: time-series-database · domain: data-graphics-algorithms · status: approved
> Any named database or storage system designed primarily for timestamped measurements.

## Off-by-one
- InfluxDB | Influx (auto)
- Prometheus | Prometheus (software) | Prometheus TSDB | prom (auto)

## Works on my machine
- kdb+ | kdb
  note: the 'obscure' pick that holds tick data on trading floors worldwide. now read Arthur Whitney's C.

## Null pointer exception
- Graphite | Graphite (software) (auto)
- OpenTSDB (auto)
- VictoriaMetrics (auto)
- Druid | Apache Druid (auto)
- ClickHouse (auto)
- Amazon Timestream | AWS Timestream | Timestream (auto)
- TDengine | TAOS (auto)
- TimescaleDB | Timescale | Postgres with Timescale (auto)
- Grafana Mimir | Mimir (auto)
- RRDtool | rrd | Round Robin Database (auto)

## Memory leak
- KairosDB (auto)
- QuestDB (auto)
- Azure Data Explorer | ADX | Kusto (auto)
- Apache IoTDB | IoTDB (auto)
- GreptimeDB | Greptime (auto)
- GridDB (auto)
- DolphinDB (auto)

## Race condition
- Riak TS | Riak TimeSeries (auto)
- Warp 10 (auto)
- Heroic | Spotify Heroic (auto)
- RedisTimeSeries | https://oss.redislabs.com/redistimeseries (auto)

## Heisenbug
- Beringei | Facebook Beringei (auto)
- Atlas | Netflix Atlas (auto)
- Gnocchi | OpenStack Gnocchi (auto)
- Monarch (auto)
- Cortex (auto)
- Blueflood (auto)
- PI System | OSIsoft PI | AVEVA PI System (auto)
- Timely (auto)
- pg_timeseries (auto)
- SiriDB (auto)
- CeresDB (auto)
- openGemini (auto)
- BTrDB | Berkeley Tree Database (auto)
- Chronix (auto)
- TsFile (auto)
- Ceres (auto)
- Timestream for InfluxDB (auto)
- Proficy Historian | GE Proficy Historian (auto)
- PHD Historian | Honeywell PHD | Process History Database (auto)
- ModelarDB (auto)
- Arctic | Man Arctic (auto)
- Canary Historian (auto)
- DalmatinerDB (auto)
- Cyanite (auto)
- M3DB | M3 (auto)
- Akumuli (auto)
- InfluxDB IOx | IOx (auto)
- Hawkular Metrics (auto)
- TSM (auto)
- FiloDB (auto)
- Wonderware Historian | AVEVA Historian (auto)
- IRONdb | Circonus IRONdb (auto)
- QuasarDB (auto)
- Whisper (auto)
- Gorilla (auto)
- BigGraphite (auto)
- Khronus (auto)
- LinDB (auto)
- Metrictank (auto)
- Tgres (auto)
- Vaultaire (auto)
- Xephon-K (auto)
- Catena (auto)
- Sidewinder (auto)
- Newts | http://opennms.github.io/newts/ | OpenNMS Newts (auto)
- Machbase | http://www.infiniflux.com/machbase/ (auto)
- Axibase Time Series Database | https://axibase.com/ | ATSD (auto)
- Vulcan | https://github.com/digitalocean/vulcan (auto)
- Seriesly | https://github.com/dustin/seriesly (auto)
- TempoIQ | https://www.tempoiq.com/ (auto)

## Bit Flip
- FAME | FAME (database)
  note: One of the first commercial time-series databases, from the early 1980s, long the workhorse for economic series at central banks and statistics agencies.

## Inbox
- Lindorm (suggested: heisenbug)
- Argus (suggested: race)
- Thanos (suggested: leak)
- Informix TimeSeries (suggested: race)
- CloudWatch | https://aws.amazon.com/cloudwatch/ (suggested: leak)
- https://github.com/mattbostock/timbala (suggested: heisenbug)
- https://github.com/mixer/uts (suggested: heisenbug)
- https://github.com/pinusdb/pinusdb (suggested: heisenbug)
- PipelineDB | https://github.com/pipelinedb/pipelinedb (suggested: race)
- https://github.com/richardartoul/tsdb-layer (suggested: heisenbug)
- https://github.com/traildb/traildb (suggested: heisenbug)
- Netdata | https://my-netdata.io/ (suggested: leak)
- SignalFx | https://signalfx.com (suggested: race)
- Circonus | https://www.circonus.com (suggested: heisenbug)
- Librato | https://www.librato.com/ (suggested: race)
- Outlyer | https://www.outlyer.com/ (suggested: heisenbug)
- Wavefront | https://www.wavefront.com/ (suggested: race)
- μts (suggested: heisenbug)

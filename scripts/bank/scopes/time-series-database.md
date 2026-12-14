# Scope: Name a time-series database
id: time-series-database · by: claude (draft: the owner may veto any line)
source kinds: papers or press

A database or storage engine built to ingest, compress and query timestamped measurement data, by its product or project name: standalone servers, PostgreSQL extensions, fixed-size file stores, wide-column and Hadoop-backed systems, managed cloud services, and in-house designs published in papers or talks. Named storage formats and compression schemes count when experts cite them as the core of a store.

## Sub-kinds
- standalone engines: InfluxDB, Prometheus's TSDB, VictoriaMetrics, QuestDB, TDengine
- relational extensions: TimescaleDB (a PostgreSQL extension)
- round-robin and fixed-size stores: RRDtool, Graphite's Whisper
- wide-column and Hadoop-backed: OpenTSDB (on HBase), KairosDB (on Cassandra), Apache IoTDB
- columnar and analytic: kdb+, ClickHouse, Apache Druid
- in-house and project designs: Gorilla (Facebook), Beringei, Monarch (Google), Atlas (Netflix), Gnocchi (OpenStack)
- managed cloud services: Amazon Timestream, Azure Data Explorer

## In
- Any time-series store, current or historical, open source or proprietary, if its name is how people refer to it.
- Named storage designs and compression schemes from papers or engineering posts when they are the store's core (Gorilla).
- Project names for a store that ships under a broader stack (Graphite, Gnocchi).

## Out
- General-purpose databases with a timestamp feature: PostgreSQL, MySQL, MongoDB, Cassandra as such.
- Query languages and APIs: PromQL, Flux, InfluxQL, SQL, the Graphite render API.
- Collectors and agents that ship metrics to a store: Telegraf, collectd, StatsD, Fluentd.
- Dashboards and visualizers: Grafana, Chronograf.
- Monitoring systems that are not stores: Nagios, Zabbix.
- Per-instance and config names: a retention policy, a hypertable, prometheus.yml, a single TSDB block directory.
- Generic terms: "time-series database" itself, time-series forecasting.

## Examples
- off-by-one: InfluxDB, Prometheus, TimescaleDB, RRDtool, kdb+
- npe: Graphite, OpenTSDB, VictoriaMetrics, QuestDB, Druid
- leak: Whisper, KairosDB, M3DB, Gorilla, ClickHouse
- race: Amazon Timestream, Azure Data Explorer, TDengine, Apache IoTDB, Akumuli
- heisenbug: Beringei, Monarch, Gnocchi, Atlas, Cortex

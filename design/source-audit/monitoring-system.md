# Source audit: monitoring-system (Name a monitoring system)

Status draft, 67 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## metrics and time-series systems · ~12 in bank · 10 verified missing

Missing: InfluxDB, Telegraf, VictoriaMetrics, OpenTSDB, Thanos, Cortex, Grafana Mimir, RRDtool, Kapacitor, Chronograf

- ✗ wiki `Category:Time series databases`: no such category in the local index
- ✓ url `https://prometheus.io/docs/instrumenting/exporters/`: HTTP 200, 682810 bytes, naming 3 of the missing (InfluxDB, Telegraf, OpenTSDB): needs fetching (fetch-references.py) and an extract

## log and event analysis · ~5 in bank · 10 verified missing

Missing: Logstash, Fluentd, Fluent Bit, Sumo Logic, Papertrail, Loggly, Seq, syslog-ng, OpenSearch Dashboards, Logz.io

- ~ wiki `Category:Logging`: 241 entries, 0 already in the bank, 241 new (shares almost nothing with the bank: probably not a list of this category). New: 2024 in lumberjack sports, Aeranthes albidiflora, Aizkolaritza, Alpenstock, Andreas Stihl, Arkalochori Axe, August Leskinen, Axe, Axe manufacturing in Pennsylvania, Axe of Perun
- ✓ url `https://landscape.cncf.io/`: HTTP 200, 636915 bytes, naming 5 of the missing (Logstash, Fluentd, Sumo Logic, Loggly, Logz.io): needs fetching (fetch-references.py) and an extract

## check and alerting systems · ~19 in bank · 8 verified missing

Missing: Alertmanager, Thruk, Opsgenie, UptimeRobot, StatusCake, Monitis, Statping, Better Uptime

- ✓ wiki `Category:System monitors`: 31 entries, 14 already in the bank, 17 new. New: Bioctl, Conky, Envsys, Event monitoring, Htop, Iostat, Lm sensors, Mission Center, Nmon, Process Monitor
- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_network_monitoring_systems`: HTTP 200, 337779 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## host and service watchers · ~9 in bank · 8 verified missing

Missing: htop, atop, btop, nmon, Conky, sysstat, collectl, vnstat

- ✓ wiki `Category:System monitors`: 31 entries, 14 already in the bank, 17 new; lists 4 of the missing (htop, nmon, Conky, vnstat). New: Bioctl, Conky, Envsys, Event monitoring, Htop, Iostat, Lm sensors, Mission Center, Nmon, Process Monitor
- ✓ local `refs/wikipedia-lists/List_of_Unix_daemons.json`: a file (5435 bytes) naming 0 of the missing: needs an extract regex to harvest

## application performance monitoring · ~6 in bank · 7 verified missing

Missing: Elastic APM, Azure Application Insights, AppSignal, Glowroot, Raygun, Bugsnag, Rollbar

- ✓ url `https://en.wikipedia.org/wiki/Application_performance_management`: HTTP 200, 169760 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://landscape.cncf.io/`: HTTP 200, 636915 bytes, naming 2 of the missing (Elastic APM, AppSignal): needs fetching (fetch-references.py) and an extract

## dashboards · ~4 in bank · 7 verified missing

Missing: Chronograf, Geckoboard, Klipfolio, Dashing, Freeboard, Redash, Apache Superset

- ✗ wiki `Category:Data visualization software`: no such category in the local index
- ✓ url `https://en.wikipedia.org/wiki/Dashboard_(business)`: HTTP 200, 226431 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## tracing and observability platforms · ~5 in bank · 6 verified missing

Missing: Grafana Tempo, OpenTelemetry, SigNoz, Haystack, Hypertrace, Uptrace

- ✓ url `https://opentelemetry.io/ecosystem/registry/`: HTTP 200, 2779415 bytes, naming 3 of the missing (OpenTelemetry, Haystack, Uptrace): needs fetching (fetch-references.py) and an extract
- ✓ url `https://landscape.cncf.io/`: HTTP 200, 636915 bytes, naming 4 of the missing (Grafana Tempo, OpenTelemetry, SigNoz, Haystack): needs fetching (fetch-references.py) and an extract

## network monitors · ~9 in bank · 5 verified missing

Missing: PRTG Network Monitor, ntopng, SolarWinds Network Performance Monitor, NeDi, BandwidthD

- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_network_monitoring_systems`: HTTP 200, 337779 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:System monitors`: 31 entries, 14 already in the bank, 17 new. New: Bioctl, Conky, Envsys, Event monitoring, Htop, Iostat, Lm sensors, Mission Center, Nmon, Process Monitor

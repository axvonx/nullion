# Scope: Name a monitoring system
id: monitoring-system · by: claude (draft: the owner may veto any line)

A named system that watches computers, services, networks or applications and reports on them: it collects metrics, checks, logs or traces, stores or graphs them, and raises alerts or shows dashboards. Counts open-source and commercial products, current and historical, when people name the system itself. Named components count only when experts call them a system in their own right.

## Sub-kinds
- check and alerting systems: Nagios, Icinga, Checkmk, Sensu, Zabbix, Uptime Kuma
- metrics and time-series systems: Prometheus, Graphite, Ganglia, Munin, Netdata
- network monitors: MRTG, Cacti, SmokePing, LibreNMS, OpenNMS, Zenoss
- log and event analysis: Splunk, Graylog, Riemann, the ELK stack (Elasticsearch, Logstash, Kibana)
- tracing and observability platforms: Jaeger, Zipkin, Honeycomb, Dynatrace
- application performance monitoring: New Relic, AppDynamics, Sentry (error tracking)
- host and service watchers: Monit, Monitorix, Glances, Collectd, Big Brother, Big Sister
- dashboards: Grafana, Kibana

## In
- Products under their product names, commercial or open source: Datadog, Pingdom, CloudWatch.
- Historical systems that experts still name: Big Brother, Big Sister, MRTG, Ganglia.
- A monitoring system named by its project name when that is how people say it: Prometheus, Nagios, Grafana.

## Out
- Individual checks, plugins, exporters and agents: check_http, node_exporter, NRPE, collectd plugins. Name the system they report to instead.
- The things being measured, and the measurements: CPU load, uptime, SLOs, a metric's name.
- Profilers, tracers and debuggers that inspect one program: perf, gprof, Valgrind, strace, DTrace, ftrace, eBPF tools.
- Process viewers: top and htop, which watch the local machine interactively rather than as a monitoring system.
- Storage engines on their own: RRDtool, Whisper, InfluxDB as a database.
- Protocols and specifications: SNMP, OpenMetrics, the OpenTelemetry specification. The project that implements one may count.
- Intrusion detection and security monitors: Snort, Suricata, Wazuh, OSSEC, Tripwire.
- Watchdogs and heartbeats as techniques: hardware watchdog timers, the generic word "watchdog". A product counts only if it is a monitoring system in its own right (Monit).
- Load testers and benchmarks: JMeter, Locust, iperf.
- Your own deployment, dashboards, alert rules and config names: "our Prometheus", prometheus.yml, nagios.cfg, the NOC wall.

## Examples
- off-by-one: Nagios, Prometheus, Zabbix, Grafana, Splunk
- npe: Icinga, Munin, Sensu, Graphite, Checkmk
- leak: Cacti, MRTG, Ganglia, Monit, SmokePing
- race: Netdata, OpenNMS, Zenoss, Hyperic, Uptime Kuma
- heisenbug: Big Brother, Big Sister, Monitorix, Collectd, Riemann

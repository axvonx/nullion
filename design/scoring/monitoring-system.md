# Scoring: monitoring-system (Name a monitoring system)

437 answers (Bit Flip and Works on my machine left out); 27 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 84 (19%) | 42 | 0 |
| leak | 29 (7%) | 90 | 0 |
| race | 25 (6%) | 153 | 0 |
| heisenbug | 297 (68%) | 150 | 0 |

Same tier as today: 201/437 (46%).

## Off-by-one (2)

Grafana 4.2 [7182c 6013q 27f 78235s 1113p], Prometheus 4.2 [2121c 7105q 24f 67931s 0p]

## Null pointer exception (84)

Datadog 4.2 [6930c 1138q 0f 0s 783p], CloudWatch 4.2 [0c 4433q 0f 0s 231p], Nagios 3.9 [985c 2713q 24f 0s 44p], New Relic 3.8 [184178c 1476q 1f 0s 0p], Splunk 3.5 [5125c 2385q 1f 0s 226p], ELK stack 3.5 [0c 3739q 0f 0s 0p], Performance Monitor 3.4 [0c 613q 1f 0s 9p], SolarWinds 3.4 [2608c 0q 0f 0s 85p], Sentry 3.4 [0c 0q 2f 0s 0p], Server Monitor 3.3 [0c 0q 0f 0s 0p], Pingdom 3.2 [141c 72q 0f 0s 19p], Zabbix 3.2 [2877c 1444q 25f 6619s 50p], UptimeRobot 3.1 [0c 0q 0f 0s 22p], Kibana 3.1 [1280c 6495q 9f 0s 82p], Grafana Cloud 3.0 [0c 0q 0f 0s 40p], Wavefront 3.0* [0c 329q 0f 0s 0p], Azure Monitor 2.9 [0c 173q 0f 0s 0p], StatsD 2.9 [0c 351q 1f 0s 22p], Graphite 2.8 [458c 0q 0f 0s 0p], Grafana Loki 2.8 [0c 620q 15f 0s 49p], M3 2.8 [0c 0q 0f 0s 3p], PRTG Network Monitor 2.8 [567c 55q 0f 0s 4p], Azure Application Insights 2.8 [0c 3961q 0f 0s 12p], Uptime Kuma 2.8 [0c 5q 3f 94998s 53p], Bugsnag 2.8 [0c 142q 0f 0s 12p], SolarWinds Orion 2.8 [0c 34q 0f 0s 1p], Uptime.com 2.7 [0c 0q 0f 0s 2p], SolarWinds Server & Application Monitor 2.7 [0c 0q 0f 0s 0p], OpenTelemetry 2.7 [0c 1148q 1f 0s 592p], Prometheus Alertmanager 2.7 [0c 777q 0f 0s 27p], Dynatrace 2.7 [306015c 203q 0f 0s 31p], Firebase Crashlytics 2.7 [0c 3090q 0f 0s 16p], AppDynamics 2.6 [675c 191q 0f 0s 3p], Azure Log Analytics 2.6 [0c 1134q 0f 0s 0p], Stackdriver 2.6 [21230c 1055q 0f 0s 7p], SolarWinds Network Performance Monitor 2.6 [0c 0q 0f 0s 0p], Icinga 2.6 [498c 282q 15f 2248s 10p], Loggly 2.5 [44c 97q 0f 0s 4p], MRTG 2.5 [244c 75q 20f 304s 6p], Site24x7 2.5 [0c 6q 0f 0s 1p], Elastic APM 2.5 [0c 176q 0f 0s 3p], Munin 2.5 [180c 477q 17f 2151s 15p], Graylog 2.4 [0c 415q 3f 0s 20p], Sensu 2.4 [0c 203q 2f 1114s 15p], Netdata 2.4 [327c 54q 19f 81675s 25p], Jaeger 2.4 [0c 0q 1f 0s 0p], Cacti 2.4 [482c 0q 15f 0s 0p], Grafana Mimir 2.3 [0c 14q 0f 0s 6p], LibreNMS 2.3 [0c 5q 4f 5036s 7p], Spiceworks 2.3 [293c 29q 0f 0s 20p], Logz.io 2.3 [0c 25q 0f 0s 2p], Ganglia 2.3 [162c 0q 12f 0s 0p], SignalFx 2.3 [0c 17q 0f 0s 3p], WhatsUp Gold 2.3 [0c 2q 1f 0s 0p], collectd 2.2 [97c 317q 24f 3371s 5p], LogicMonitor 2.2 [0c 0q 0f 0s 0p], Papertrail 2.2 [0c 0q 1f 0s 34p], Zipkin 2.2 [0c 449q 3f 0s 10p], Better Stack 2.2 [0c 0q 0f 0s 103p], AWS X-Ray 2.2 [0c 384q 0f 0s 4p] ...

## Memory leak (29)

Airbrake 2.0 [0c 104q 0f 0s 3p], ntop 2.0 [0c 37q 8f 0s 0p], Monit 2.0 [0c 895q 29f 0s 1p], VictoriaMetrics 2.0 [0c 125q 9f 18235s 81p], Healthchecks.io 1.9 [0c 0q 2f 10569s 25p], Checkmk 1.9 [906c 145q 4f 2667s 5p], OpenNMS 1.9 [293c 155q 0f 0s 2p], Kapacitor 1.8 [0c 100q 9f 2377s 2p], Stackify 1.8 [0c 30q 0f 0s 5p], Oracle Enterprise Manager 1.8 [108c 82q 0f 0s 0p], Gatus 1.8 [0c 0q 5f 12955s 8p], ntopng 1.7 [0c 0q 12f 8430s 5p], Zenoss 1.6 [0c 81q 0f 0s 0p], Raygun 1.5 [0c 38q 1f 0s 24p], Geneos 1.4 [0c 39q 0f 0s 0p], Hawkular 1.3 [0c 31q 0f 0s 0p], Scrutiny 1.1 [0c 0q 3f 8476s 0p], Kiali 1.1 [0c 43q 0f 0s 1p], Middleware 1.1 [0c 4581q 0f 0s 2p], JavaMelody 1.0 [0c 124q 0f 0s 0p], Thanos 1.0* [0c 74q 5f 14295s 0p], Kamon 1.0* [0c 44q 0f 0s 0p], Hyperic 1.0 [0c 43q 0f 0s 0p], Pixie 1.0 [0c 0q 4f 6566s 0p], Errbit 0.9 [0c 30q 0f 0s 0p], BugSense 0.9 [0c 57q 0f 0s 3p], Bluepill 0.8 [0c 57q 2f 0s 0p], Riemann 0.6 [0c 80q 5f 0s 0p], Apteligent 0.0* [0c 99q 0f 0s 0p]

## Race condition (25)

Grafana Tempo 2.0 [55c 28q 5f 0s 8p], Observium 1.9 [0c 24q 1f 0s 1p], vnStat 1.9 [107c 6q 32f 1830s 0p], Instana 1.8 [0c 21q 0f 0s 7p], Opsview 1.8 [0c 21q 0f 0s 0p], LogDNA 1.8 [0c 28q 1f 0s 6p], SigNoz 1.8 [0c 5q 0f 0s 93p], AppSignal 1.7 [0c 0q 0f 0s 20p], Librato 1.7 [0c 20q 0f 0s 2p], Runscope 1.6 [0c 26q 0f 0s 3p], Monitorix 1.4 [0c 0q 9f 1214s 1p], Alerta 1.4 [0c 0q 3f 2537s 0p], OpenText SiteScope 1.4 [0c 19q 0f 0s 0p], Coroot 1.4 [0c 0q 1f 0s 19p], Opserver 1.3 [0c 13q 0f 0s 0p], GKrellM 1.2 [128c 1q 28f 0s 19p], Dash0 1.1 [0c 0q 0f 0s 24p], Thruk 1.1 [0c 18q 1f 0s 0p], Shinken 1.1 [41c 12q 3f 1136s 0p], GlitchTip 1.1 [0c 0q 1f 0s 19p], Perses 1.0* [0c 0q 3f 2605s 0p], Uptrace 0.9 [0c 0q 1f 4321s 0p], TrackJS 0.9 [0c 10q 0f 0s 3p], Helicone 0.8 [0c 0q 0f 0s 31p], HyperDX 0.7 [0c 0q 0f 0s 39p]

## Heisenbug (297)

ConnectWise Automate 2.0 [0c 0q 0f 0s 0p], CA Spectrum 2.0 [0c 0q 1f 0s 0p], Honeybadger 1.9 [0c 0q 1f 0s 11p], Netcool 1.9 [0c 0q 0f 0s 0p], ThousandEyes 1.9 [0c 0q 0f 0s 11p], PingER 1.9 [0c 0q 1f 0s 0p], Amazon Managed Service for Prometheus 1.9 [0c 0q 0f 0s 2p], Borgmon 1.8 [0c 0q 0f 0s 10p], Cricket 1.8 [0c 0q 2f 0s 0p], Open-Falcon 1.8 [0c 0q 0f 0s 0p], Observer 1.8 [0c 0q 1f 2s 0p], NetFlow Tracker 1.8 [0c 0q 0f 0s 0p], NagVis 1.8 [0c 0q 6f 122s 0p], Collectl 1.8 [0c 0q 12f 0s 0p], Lightstep 1.8 [0c 3q 0f 0s 6p], Mon 1.7 [0c 0q 0f 0s 0p], Catchpoint 1.7 [0c 0q 0f 0s 5p], Kentik 1.7 [0c 0q 0f 0s 14p], Scout APM 1.7 [0c 0q 0f 0s 2p], IBM Tivoli Monitoring 1.7 [0c 0q 0f 0s 1p], Freshping 1.7 [0c 0q 0f 0s 0p], CiscoWorks 1.7 [0c 0q 0f 0s 0p], NetScout 1.7 [0c 0q 1f 0s 5p], Checkly 1.7 [0c 2q 0f 0s 5p], ManageEngine OpManager 1.7 [0c 0q 0f 0s 0p], GFI Network Server Monitor 1.7 [0c 0q 0f 0s 0p], ManageEngine NetFlow Analyzer 1.6 [0c 0q 0f 0s 0p], SevOne 1.6 [0c 0q 0f 0s 0p], Auvik 1.6 [0c 0q 0f 0s 2p], AlertSite 1.6 [0c 0q 0f 0s 0p], IBM Cloud Monitoring 1.6 [0c 4q 0f 0s 0p], EventSentry 1.6 [0c 0q 0f 0s 0p], Integrien 1.6 [0c 0q 0f 0s 0p], BMC PATROL 1.6 [0c 0q 0f 0s 0p], CA Unicenter 1.6 [0c 0q 0f 0s 2p], Performance Co-Pilot 1.6 [0c 0q 0f 0s 0p], GFI Network Services Monitor 1.6 [0c 0q 0f 0s 0p], Plumbr 1.6 [0c 0q 0f 0s 0p], CommandCenter NOC 1.6 [0c 0q 0f 0s 0p], Cronitor 1.6 [0c 0q 0f 0s 7p], Kaseya Network Monitor 1.6 [0c 0q 0f 0s 0p], FreeNATS 1.6 [0c 0q 0f 0s 0p], HP OpenView 1.6 [355c 0q 0f 0s 1p], Humio 1.6 [0c 7q 0f 0s 1p], IPHost Network Monitor 1.5 [0c 0q 0f 0s 0p], AppOptics 1.5 [0c 0q 0f 0s 2p], Foglight 1.5 [0c 0q 0f 0s 4p], Scalyr 1.5 [135c 0q 0f 0s 4p], Hard Disk Sentinel 1.5 [0c 0q 4f 0s 0p], Honeycomb 1.5 [0c 0q 0f 0s 0p], Circonus 1.5 [0c 0q 0f 0s 1p], Alibaba Cloud CloudMonitor 1.5 [0c 0q 0f 0s 0p], N-central 1.5 [0c 0q 0f 0s 0p], Bosun 1.5 [0c 0q 3f 0s 0p], Omnipeek 1.5 [0c 0q 0f 0s 2p], Seq 1.5 [0c 8q 0f 0s 1p], Atatus 1.4 [0c 1q 0f 0s 1p], Nagstamon 1.4 [0c 0q 12f 471s 0p], Argus 1.4 [0c 0q 0f 0s 0p], Tencent Cloud Log Service 1.4 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Langfuse: Memory leak -> Null pointer exception — hn "langfuse": 68 in the two years to 2024-12, 280 since (178 of them in the last 12 months), by 23 people before and 213 since in 163 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

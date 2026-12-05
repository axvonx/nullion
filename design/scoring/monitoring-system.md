# Scoring: monitoring-system (Name a monitoring system)

66 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 33 (50%) | 33 | 0 |
| leak | 10 (15%) | 10 | 0 |
| race | 7 (11%) | 7 | 0 |
| heisenbug | 14 (21%) | 14 | 0 |

Same tier as today: 66/66 (100%).

## Off-by-one (2)

Grafana 4.2 [7182c 6013q 27f 78235s], Prometheus 4.2 [2121c 7105q 24f 67931s]

## Null pointer exception (33)

Datadog 4.2 [6930c 1138q 0f 0s], CloudWatch 4.2 [0c 4433q 0f 0s], Nagios 3.9 [985c 2713q 24f 0s], New Relic 3.8 [184178c 1476q 1f 0s], Splunk 3.5 [5125c 2385q 1f 0s], ELK stack 3.5 [0c 3739q 0f 0s], Sentry 3.4 [0c 0q 2f 0s], Pingdom 3.2 [141c 72q 0f 0s], Zabbix 3.2 [2877c 1444q 25f 6619s], Kibana 3.1 [1280c 6495q 9f 0s], Wavefront 3.0* [0c 329q 0f 0s], Graphite 2.8 [458c 0q 0f 0s], Grafana Loki 2.8 [0c 620q 15f 0s], Uptime Kuma 2.8 [0c 5q 3f 94998s], Dynatrace 2.7 [306015c 203q 0f 0s], AppDynamics 2.6 [675c 191q 0f 0s], Stackdriver 2.6 [0c 970q 0f 0s], Icinga 2.6 [498c 282q 15f 2248s], MRTG 2.5 [244c 75q 20f 304s], Munin 2.5 [180c 477q 17f 2151s], Graylog 2.4 [0c 415q 3f 0s], Sensu 2.4 [0c 203q 2f 1114s], Netdata 2.4 [327c 54q 19f 81675s], Jaeger 2.4 [0c 0q 1f 0s], Cacti 2.4 [482c 0q 15f 0s], LibreNMS 2.3 [0c 5q 4f 5036s], Ganglia 2.3 [162c 0q 12f 0s], collectd 2.2 [97c 317q 24f 3371s], Zipkin 2.2 [0c 449q 3f 0s], SkyWalking 2.2 [0c 19q 0f 0s], Glances 2.1 [0c 4q 25f 34016s], Big Brother 2.0* [223c 0q 0f 0s], SmokePing 2.0 [0c 3q 14f 1995s]

## Memory leak (10)

Monit 2.0 [0c 895q 29f 0s], Healthchecks.io 1.9 [0c 0q 2f 10569s], Checkmk 1.9 [906c 145q 4f 2667s], OpenNMS 1.9 [293c 155q 0f 0s], Gatus 1.8 [0c 0q 5f 12955s], Zenoss 1.6 [0c 81q 0f 0s], Hawkular 1.3 [0c 31q 0f 0s], Scrutiny 1.1 [0c 0q 3f 8476s], Hyperic 1.0 [0c 43q 0f 0s], Riemann 0.6 [0c 80q 5f 0s]

## Race condition (7)

Observium 1.9 [0c 24q 1f 0s], Instana 1.8 [0c 21q 0f 0s], Opsview 1.8 [0c 21q 0f 0s], Monitorix 1.4 [0c 0q 9f 1214s], Alerta 1.4 [0c 0q 3f 2537s], GKrellM 1.2 [0c 1q 28f 0s], Shinken 1.1 [41c 12q 3f 1136s]

## Heisenbug (14)

NagVis 1.8 [0c 0q 6f 122s], Lightstep 1.8 [0c 3q 0f 0s], Scout APM 1.7 [0c 0q 0f 0s], IBM Tivoli Monitoring 1.7 [0c 0q 0f 0s], Performance Co-Pilot 1.6 [0c 0q 0f 0s], HP OpenView 1.6 [355c 0q 0f 0s], Honeycomb 1.5 [0c 0q 0f 0s], Nimsoft 1.4 [0c 0q 0f 0s], Pandora FMS 1.2 [70c 0q 0f 0s], Big Sister 1.0* [0c 0q 1f 0s], Cabot 1.0 [0c 0q 0f 0s], Octopussy 0.9 [68c 0q 1f 0s], Pinpoint 0.9 [0c 0q 12f 0s], Naemon 0.9 [71c 0q 1f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

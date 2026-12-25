# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: monitoring.

## monitoring-system

52 candidates; 29 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hyperic ⚠ counts said npe | 0 | 15 | 86 | 0.80 | race | judge (override) | race | — |
| Grafana | 0 | 6 | 20 | 0.78 | npe | counts | off-by-one | — |
| Prometheus | 0 | 4 | 23 | 0.73 | npe | counts | off-by-one | — |
| Glances | 0 | 4 | 19 | 0.71 | npe | counts | leak | — |
| Nagios | 0 | 6 | 4 | 0.60 | off-by-one | judge | off-by-one | — |
| Ganglia | 0 | 6 | 3 | 0.57 | leak | judge | leak | — |
| Graphite | 0 | 6 | 3 | 0.57 | npe | judge | npe | — |
| Scrutiny | 0 | 1 | 37 | 0.54 | leak | counts | race | — |
| Monit | 0 | 8 | 1 | 0.49 | womm | pin | leak | — |
| Riemann | 0 | 2 | 4 | 0.43 | womm | pin | heisenbug | — |
| Splunk | 0 | 1 | 5 | 0.37 | off-by-one | judge | off-by-one | — |
| CloudWatch | 0 | 2 | 1 | 0.31 | npe | judge | npe | — |
| Honeycomb | 0 | 1 | 2 | 0.28 | race | judge | race | — |
| Zabbix | 0 | 1 | 1 | 0.23 | off-by-one | judge | off-by-one | — |
| Big Brother | 0 | 1 | 1 | 0.23 | heisenbug | judge | heisenbug | — |
| Dynatrace | 0 | 2 | 0 | 0.23 | npe | judge | npe | — |
| Kibana | 0 | 0 | 4 | 0.20 | npe | judge | npe | — |
| Grafana Loki | 0 | 1 | 0 | 0.14 | race | judge | race | — |
| Datadog | 0 | 0 | 2 | 0.14 | npe | judge | npe | — |
| Sentry | 0 | 0 | 2 | 0.14 | npe | judge | npe | — |
| New Relic | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| ELK stack | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Icinga ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Checkmk ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Munin | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Netdata ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MRTG ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cacti ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SmokePing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| collectd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xymon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Observium ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alerta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gatus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Performance Co-Pilot | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Pandora FMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Octopussy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stackdriver ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Big Sister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monitorix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shinken ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sensu ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Uptime Kuma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LibreNMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenNMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zenoss ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Graylog ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jaeger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zipkin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AppDynamics ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pingdom ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| GKrellM ⚠ no evidence | 1 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Hyperic (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## monitoring-system
_Name a monitoring system_

Works on my machine:
- [ ] Monit
- [ ] Glances
- [ ] Munin
- [ ] Riemann
- [ ] other: 

Bit Flip:
- [ ] Big Sister
- [ ] Octopussy
- [ ] Performance Co-Pilot
- [ ] Monitorix
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 55 |
| harvest | done | 9 |
| filter | done | 63 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 11 |
| obvious | done | 17 |
| recall | failed | 47 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: GKrellM (Desktop panel that watches only the local machine, close to the top/htop Out ruling. Membership is unsure; batch line not checked. Race condition is plausible for a niche tool.).

## Pipeline report

Generated 2026-11-28 20:18 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/monitoring-system.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Performance Co-Pilot; Monit, Munin, Riemann): the owner vets them
- scripts/bank/obvious-draft/monitoring-system.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 50, pass B kept 50 of 481 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/monitoring-system-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 28/67 answers have a verified link (42%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 67 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 11 | 11 |
| Race condition | 22 | 22 |
| Heisenbug | 13 | 13 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## monitoring-system
_Name a monitoring system_

Works on my machine:
- [ ] Monit
- [ ] Glances
- [ ] Munin
- [ ] Riemann
- [ ] other: 

Bit Flip:
- [ ] Big Sister
- [ ] Octopussy
- [ ] Performance Co-Pilot
- [ ] Monitorix
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 55 |
| harvest | done | 9 |
| filter | done | 63 |
| compare | done | 0 |
| escalate | done | 21 |
| merge | done | 11 |
| obvious | done | 17 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 27 |
| precision | done | 25 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (127): SolarWinds, Bluepill, AKiPS Network Monitor, FortiSIEM, ActiveXperts Network Monitor, Advanced Host Monitor, AirWave, AlertSite, Apica, Apitally, AppNeta, AppSignal, Atatus, ConnectWise Automate, Axence nVision, BGPmon, Better Stack, Bosun, Bugsnag, Caligare Flow Inspector, Catchpoint, Centreon, Checkly, Cheops-NG, CiscoWorks, CommandCenter NOC, Cricket, Cronitor, DEC PolyCenter, Domotz, DotCom-Monitor, ScienceLogic EM7, Entuity, EventSentry, Exoprise, ExtraHop, Fivenines, FlowTraq, Foglight, FreeNATS, GotSiteMonitor, GroundWork, Heroix Longitude, Honeybadger, Hyperping, IPCheck Server Monitor, IPHost Network Monitor, Integrien, InterMapper, Kaseya Network Monitor, LabTech, Last9, Logentries, Loggly, LogicMonitor, Moira, Mon, Motadata, N-central, NMIS, NerveCenter, NetBeez, NetCrunch, NetMRG, NetMetrix, NetQoS, NetScout, NetXMS, Netcool, ManageEngine NetFlow Analyzer, NetView, Nightingale, OSI NetExpert, Obkio, OutageDeck, OverOps, PA Server Monitor, PacketTrap, Panopta, Panorama9, PathSolutions TotalView, Pulsetic, Reconnoiter, Scalyr, ScienceLogic, Scrutinizer, Sematext Cloud, ServersCheck, SevOne, Seyren, SMARTS, SolarWinds Orion, CA Spectrum, StableNet, StatusCake, Sumo Logic, TIBCO Hawk, The Dude, ThousandEyes, Thruk, Torrus, Total Network Monitor, Uptime.com, UptimeRobot, Uptrace, Verax NMS, vKernel, VoIPmonitor, WatchMouse, WebSitePulse, WhatsUp Gold, Zyrion Traverse, eG Enterprise, elmah.io, groundcover, IPMonitor, Kentik, Monitis, op5 Monitor, openITCOCKPIT, AlertFox, Alertra, CITTIO, IncidentHub, NetVoyant, Osmius, WebWatchBot.
- Folded into an existing answer as an alias (1): Zenoss Core -> Zenoss.
- Rejected to design/inbox-rejected/monitoring-system.md: 19.
- Left for you in the Inbox: 86 (86 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:47 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (39): Adagios, Argus, Keynote, Logit.io, Open NerveCenter, PingER, Spiceworks, StatusGator, Tianji, Uchiwa, Uptrends, SolidPing, AquaLogic Monitoring System, Distinct Network Monitor, GFI Network Server Monitor, HertzBeat, InfoVista, Intellipool Network Monitor, JFFNMS, Jiploo, MeterWare, Metrica NPR, Middleware, SolarWinds NetFlow Traffic Analyzer, NetQoS Performance Center, OPNET AppResponse Xpert, Oh Dear, Overseer Network Monitor, Sematext Synthetics, Server Nanny Network Monitor, SimpleServerMonitor, SolarWinds Network Performance Monitor, SolarWinds Server & Application Monitor, Sysload Software, Microsoft System Center Advisor, Trisul Network Analytics, ManageEngine OpManager, OpenTelemetry, remstats.
- Folded into an existing answer as an alias (1): mon.it.us -> Mon.
- Rejected to design/inbox-rejected/monitoring-system.md: 37.
- Left for you in the Inbox: 106 (105 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Prognosis (SLAC listing exists but I can't confirm Prognosis is a monitoring system (the Wikipedia article is likely a medical namesake); unsure it is a real fit.); Microsoft Network Monitor (A packet capture/protocol analyzer (like Wireshark), not a system that collects metrics and alerts on health; closer to a tracer/inspection tool.); NetVizura NetFlow Analyzer (NetFlow traffic analyzer, a flow analysis tool rather than a host/service health monitor with alerting; out of scope. Tier too shallow anyway.))

- Accepted into their suggested tiers as (auto), no source names them (26): ntop, FREEping, GNetWatch 2, GFI Network Services Monitor, HPE Systems Insight Manager, Omnipeek, iGLASS, Netrounds, Apteligent, BugSense, Extromatica Network Monitor, HP Business Service Management, IBM OMEGAMON, inspectIT, JBoss Operations Network, LPAR2RRD, MainView, OpenText SiteScope, Oracle Enterprise Manager, Plumbr, Runscope, STOR2RRD, SignalFx, Sun Management Center, System Center Operations Manager, XorMon.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/monitoring-system.md: 18.
- Left for you in the Inbox: 100 (99 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 03:02 UTC (Sonnet; its 88 unsure to Opus, which answered 64; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (47): Capsa, Cedexis Radar, Checkmate, Collectl, FlowMon, GlassWire, IPAudit, NetFlow Auditor, NetMedic, NetFlow Tracker, Noction Flow Analyzer, OPNET Panorama, Observer, PingPlotter, Raritan PowerIQ, SysUptime, trafd, VisualPulse, sFlow-RT, BitDive, Eye-on Bandwidth, IR Collaborate, NetQoS VoIP Monitor, Prognosis, SMARTHawk 4, WebMetrics, WebWalk, ACE Live VoIP Monitoring, API Status Check, Aggregate Network Manager, Allegro Network Multimeter, AthTek NetWalk Enterprise Edition, Interface Traffic Indicator, NetVizura NetFlow Analyzer, Oracle Enterprise Manager Ops Center, Visual Performance Manager, WHSR Host Uptime Monitor, Prometheus Alertmanager, pingometer, Atera, Hard Disk Sentinel, IBM Director, ntopng, Performance Monitor, Server Monitor, SIPNMS, vnStat.
- Folded into an existing answer as an alias (4): InterMapper Flows -> InterMapper, Orion IP SLA Monitor -> SolarWinds Orion, Orion VoIP Monitor -> SolarWinds Orion, SevOne NetFlow -> SevOne.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/monitoring-system.md: 20.
- Left for you in the Inbox: 28 (27 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 03:43 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 9/10; flagged (stayed in the Inbox): Capsa Free (Capsa is a packet sniffer/network analyzer, not a monitoring system with alerting; listed on a network tools page but is protocol analysis, out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (16): OSSMon, Airbrake, Circonus, Elastic APM, Glowroot, Librato, Logz.io, Mackerel, NeDi, Perses, Raygun, Rollbar, Seq, SigNoz, Stackify, VictoriaMetrics.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/monitoring-system.md: 0.
- Left for you in the Inbox: 27 (26 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:41 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Humio, Papertrail.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/monitoring-system.md: 0.
- Left for you in the Inbox: 27 (26 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:19 UTC (Sonnet; its 157 unsure to Opus, which answered 64; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (116): AWS X-Ray, Alibaba Cloud CloudMonitor, Amazon Managed Service for Prometheus, Azure Application Insights, Netflix Atlas, Azure Log Analytics, BMC PATROL, Beszel, Borgmon, CA Unicenter, CAT, Canopy, Chronosphere, Coroot, Cortex, Firebase Crashlytics, Dapper, DeepFlow, Errbit, Freshping, GlitchTip, Google Cloud Trace, Grafana Mimir, Grafana Tempo, HyperDX, IBM Cloud Monitoring, M3, Mezmo, MonALISA, Monarch, NetIQ AppManager, OCI Monitoring, Open-Falcon, OpenObserve, Pixie, Scuba, Site24x7, Spong, SunNet Manager, Supermon, Thanos, TrackJS, Alibaba Cloud Simple Log Service, AppOptics, Arize Phoenix, Aspecto, Aternity, Axiom, BetterDB Monitor, Blue Matador, BlueWave Uptime, Cloudprober, ConSol OMD, CoreDash, CronAlive, Dash0, DataBuff, DataV, ElastAlert, Epsagon, ExplorViz, Flapjack, Geneos, Grafana Cloud, Grafterm, Guance, Helicone, Hubble, Instrumental, Kamon, Kapacitor, Kiali, Kieker, Kloudfuse, KubeEye, Kuberhealthy, Laminar, Langfuse, Langtrace, Latitude, Levitate, Measure, Micromegas, Monitive, Muscula, MyPerf4J, MyScale Telemetry, Netflix Vector, NexClipper, Observatorium, OpenLIT, Opik, Opserver, Opstrace, Opsview Core, Pydantic Logfire, Scouter, Server Density, Stagemonitor, Tencent Cloud Log Service, WhaTap, cAdvisor, coffeesaint, exit1.dev, JavaMelody, LogDNA, Nagdash, Nagstamon, qryn, RealOpInsight, Robusta, ServiceNow Cloud Observability, servicepilot, StatsD, swagger-stats, traceroot.
- Folded into an existing answer as an alias (1): Zenoss Enterprise -> Zenoss.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/monitoring-system.md: 132.
- Left for you in the Inbox: 121 (119 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:23 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): OMD (Open Monitoring Distribution) -> ConSol OMD, coffeesaint github -> coffeesaint.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/monitoring-system.md: 1.
- Left for you in the Inbox: 118 (117 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

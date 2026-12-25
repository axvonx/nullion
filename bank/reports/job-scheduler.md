# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: job scheduler, workload manager, batch, cron, cluster, workflow.

## job-scheduler

31 candidates; 16 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| at | 59 | 589 | 19442 | 1.00 | off-by-one | counts | off-by-one | — |
| ProActive ⚠ counts said off-by-one | 3 | 70 | 397 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| Kubernetes CronJob | 0 | 188 | 342 | 0.80 | npe | counts | leak | — |
| Windows Task Scheduler | 0 | 178 | 99 | 0.72 | npe | counts | off-by-one | — |
| Slurm ⚠ counts said leak | 0 | 25 | 73 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| cron | 6 | 5 | 9 | 0.50 | off-by-one | judge | off-by-one | — |
| PBS | 0 | 10 | 49 | 0.45 | leak | counts | npe | — |
| HTCondor | 0 | 11 | 25 | 0.41 | leak | counts | npe | — |
| TORQUE ⚠ counts said leak | 0 | 5 | 37 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Automate Schedule | 0 | 2 | 6 | 0.22 | heisenbug | judge | heisenbug | — |
| systemd timers | 3 | 0 | 0 | 0.20 | npe | judge | npe | — |
| Grid Engine | 0 | 1 | 7 | 0.20 | leak | judge | leak | — |
| LSF ⚠ counts said heisenbug | 0 | 0 | 15 | 0.19 | npe | judge (override) | npe | — |
| JES | 0 | 1 | 4 | 0.16 | bitflip | pin | race | — |
| GridWay | 0 | 2 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Quartz | 0 | 0 | 5 | 0.12 | leak | judge | leak | — |
| Maui | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Xgrid | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| JCL | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| anacron ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| launchd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fcron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenLava ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Altair Accelerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VisualCron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows HPC Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SynfiniWay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grid MP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supervisor Monitoring Scheduler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PTC Scheduler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Spectrum Symphony ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Slurm (counts said leak, now off-by-one), LSF (counts said heisenbug, now npe), TORQUE (counts said leak, now heisenbug), ProActive (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:44 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/job-scheduler.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (JES; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/job-scheduler.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 25, pass B kept 31 of 1246 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 10/12 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 21/63 (33%); 0 Inbox-only, 42 added to the Inbox; misses: cronie, dcron, Moab, LoadLeveler, Open Grid Scheduler, OAR, Flux, Nomad, Apache Mesos, Hadoop YARN, Chronos, Apache Aurora ... (design/recall/job-scheduler-probe.md) |
| link coverage | PASS | 27/31 answers have an article (27 found now) (87%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | WARN | 31 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | unix-daemon: 5/31 (16%) already score there, e.g. cron, at, anacron, systemd timers, launchd |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 5 | 5 |
| Race condition | 4 | 4 |
| Heisenbug | 11 | 11 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 44.

Source gaps (report only, adopting a source is the owner's call): 43 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/job-scheduler.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: JES**: first: JES2 grew out of HASP, a spooling and job-priority system that IBM built at NASA's Houston Manned Spacecraft Center in the 1960s.
- **Works on my machine: none**: The proposed picks (anacron, Quartz, launchd, TORQUE) are sincere answers for sysadmins, Java developers, Mac users or HPC people. None is a famous in-joke or shibboleth with a nameable reputation, so typing any of them signals little.

Contenders:

- Bit Flip: Xgrid: oddity: Apple shipped Xgrid in Mac OS X (Server) 10.4 and 10.5 so that ordinary Macs could be pooled into a compute cluster, then removed it in OS X 10.8 Mountain Lion.
- Bit Flip: HTCondor: first: HTCondor began at the University of Wisconsin-Madison in the 1980s as Condor, introduced in the 1988 paper 'Condor - A Hunter of Idle Workstations', and pioneered scavenging idle desktop CPU cycles for batch jobs.
- Works on my machine: anacron: Insiders type it as the cron for machines that are often off, but many sysadmins know it sincerely, so it barely passes.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## job-scheduler
_Name a job scheduler or workload manager_

Works on my machine:
- [ ] anacron
- [ ] Quartz
- [ ] launchd
- [ ] TORQUE
- [ ] other: 

Bit Flip:
- [ ] SynfiniWay
- [ ] Altair Accelerator
- [ ] GridWay
- [ ] Xgrid
- [ ] Supervisor Monitoring Scheduler
- [ ] JES
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 9 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 32 |
| aliases | done | 7 |
| recall | done | 63 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:56 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (35): Moab, IBM LoadLeveler, OAR, Nomad, Apache Mesos, Hadoop YARN, Chronos, Apache Aurora, Dkron, AutoSys, IBM Tivoli Workload Scheduler, Rundeck, Automic Automation, ActiveBatch, Dollar Universe, JS7 JobScheduler, Cronicle, Luigi, Dagster, Prefect, Apache Oozie, Argo Workflows, Kestra, Azkaban, Apache DolphinScheduler, Celery beat, APScheduler, Hangfire, rufus-scheduler, node-cron, AWS Batch, Amazon EventBridge Scheduler, Google Cloud Scheduler, Azure Batch, Google Cloud Batch.
- Folded into an existing answer as an alias (4): cronie -> cron, dcron -> cron, Open Grid Scheduler -> Grid Engine, Quartz.NET -> Quartz.
- Rejected to design/inbox-rejected/job-scheduler.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:01 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (62): Supervisor Monitoring Scheduler, PTC Scheduler, Flux, Amazon MWAA, Cloud Composer, Agenda, Alibaba Cloud SchedulerX, Apache YuniKorn, Armada, Azure Automation, Azure Data Factory, Azure Logic Apps, Bree, CA 7, Cloudflare Cron Triggers, Cobalt, Cylc, Digdag, Disjob, ESP Workload Automation, ElasticJob, Flyte, HyperQueue, JAMS, JobRunr, KAI Scheduler, Koordinator, Kubeflow Pipelines, Kueue, Mage AI, MySQL Event Scheduler, NQS, NQSV, Ofelia, OpCon, Oracle Scheduler, Pinball, PowerJob, Redwood RunMyJobs, Run:ai, RunMyJobs, SQL Server Agent, Saturn, SchedulerX, Snowflake Tasks, Stonebranch Universal Automation Center, Supercronic, Temporal, Tidal Workload Automation, Volcano, Windmill, XXL-JOB, bcron, db-scheduler, gocron, kube-batch, mcron, pgAgent, pg_cron, pg_timetable, sidekiq-cron, systemd-cron.
- Folded into an existing answer as an alias (5): Slinky -> Slurm, Son of Grid Engine -> Grid Engine, Google Cloud Composer -> Cloud Composer, Stonebranch -> Stonebranch Universal Automation Center, Tidal -> Tidal Workload Automation.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/job-scheduler.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Celery -> Celery beat.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/job-scheduler.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

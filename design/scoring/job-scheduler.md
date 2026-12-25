# Scoring: job-scheduler (Name a job scheduler or workload manager)

125 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 21 (17%) | 21 | 0 |
| leak | 25 (20%) | 25 | 0 |
| race | 9 (7%) | 9 | 0 |
| heisenbug | 68 (54%) | 68 | 0 |

Same tier as today: 125/125 (100%).

## Off-by-one (2)

Windows Task Scheduler 5.0* [1329c 8933q 0f 0s 0p], cron 4.8 [14465c 24825q 25f 0s 0p]

## Null pointer exception (21)

Kubernetes CronJob 3.4 [0c 61489q 33f 128948s 0p], Airflow 3.4 [0c 10575q 2f 47851s 0p], Slurm 3.2 [3400c 2025q 1f 0s 0p], at 3.2 [492c 1435q 0f 0s 0p], Hadoop YARN 3.0 [0c 3959q 37f 41458s 0p], systemd timers 2.8 [11695c 9793q 34f 17074s 0p], PBS 2.7 [281c 422q 2f 0s 0p], Apache Mesos 2.6 [0c 1276q 2f 0s 0p], Quartz 2.6 [113c 3812q 5f 0s 0p], Nomad 2.4 [0c 0q 0f 0s 0p], Grid Engine 2.4 [293c 436q 4f 0s 0p], AWS Batch 2.4 [0c 448q 0f 0s 0p], Control-M 2.3 [2527c 216q 0f 0s 0p], TORQUE 2.3 [89c 0q 11f 0s 0p], HTCondor 2.3 [313c 12q 5f 0s 0p], Dkron 2.2 [0c 0q 1f 0s 0p], AutoSys 2.2 [0c 394q 0f 0s 0p], LSF 2.2 [269c 14q 0f 0s 0p], launchd 2.1 [1097c 881q 0f 0s 0p], Prefect 2.1 [0c 0q 1f 0s 0p], Argo Workflows 2.1 [0c 316q 3f 0s 0p]

## Memory leak (25)

anacron 2.0 [216c 37q 7f 0s 0p], Rundeck 1.9 [0c 837q 5f 6401s 0p], Apache Oozie 1.9 [0c 1927q 0f 0s 0p], APScheduler 1.9 [0c 738q 1f 7799s 0p], Google Cloud Scheduler 1.9 [0c 317q 0f 0s 0p], SQL Server Agent 1.9 [0c 490q 0f 0s 0p], Dagster 1.9 [0c 170q 1f 16586s 0p], Azure Data Factory 1.9 [0c 9151q 0f 0s 0p], Celery beat 1.8 [666c 517q 3f 0s 0p], Azure Batch 1.8 [0c 425q 0f 0s 0p], Maui 1.7 [124c 6593q 0f 0s 0p], Cloud Composer 1.5 [0c 1273q 0f 0s 0p], Kubeflow Pipelines 1.5 [0c 290q 0f 0s 0p], node-cron 1.5 [0c 197q 0f 0s 0p], Azure Automation 1.5 [0c 955q 0f 0s 0p], rufus-scheduler 1.4 [0c 189q 0f 0s 0p], Chronos 1.4 [13965c 33q 3f 0s 0p], pg_cron 1.2 [0c 37q 0f 0s 0p], Cronicle 1.2 [0c 1q 1f 5886s 0p], ProActive 1.2 [14c 38q 0f 0s 0p], JobRunr 1.2 [0c 43q 0f 0s 0p], Azure Logic Apps 1.2 [0c 4128q 0f 0s 0p], Azkaban 0.9 [0c 63q 0f 0s 0p], pgAgent 0.8 [0c 98q 7f 121s 0p], Luigi 0.0* [0c 343q 1f 18815s 0p]

## Race condition (9)

Automic Automation 1.7 [0c 21q 0f 0s 0p], Apache DolphinScheduler 1.5 [0c 24q 0f 0s 0p], Digdag 1.4 [0c 0q 4f 1332s 0p], sidekiq-cron 1.3 [0c 26q 0f 0s 0p], ActiveBatch 1.3 [0c 10q 0f 0s 0p], Apache Aurora 1.3 [0c 28q 0f 0s 0p], Flyte 1.2 [0c 19q 0f 0s 0p], Ofelia 0.6 [0c 0q 1f 4046s 0p], pg_timetable 0.6 [0c 0q 1f 1409s 0p]

## Heisenbug (68)

Snowflake Tasks 1.7 [0c 0q 0f 0s 0p], CA 7 1.7 [0c 0q 0f 0s 0p], Moab 1.6 [0c 0q 6f 0s 0p], Tidal Workload Automation 1.6 [0c 0q 4f 0s 0p], gocron 1.6 [0c 0q 2f 784s 0p], systemd-cron 1.6 [0c 0q 4f 0s 0p], Amazon MWAA 1.5 [0c 0q 0f 0s 0p], Cylc 1.5 [0c 0q 1f 0s 0p], XXL-JOB 1.5 [0c 0q 0f 0s 0p], Hangfire 1.5 [0c 0q 0f 0s 0p], Google Cloud Batch 1.5 [0c 0q 0f 0s 0p], IBM Tivoli Workload Scheduler 1.5 [0c 0q 0f 0s 0p], Oracle Scheduler 1.4 [0c 0q 0f 0s 0p], Amazon EventBridge Scheduler 1.4 [0c 0q 0f 0s 0p], JCL 1.4 [975c 0q 0f 0s 0p], kube-batch 1.4 [0c 0q 0f 0s 0p], IBM LoadLeveler 1.4 [0c 2q 0f 0s 0p], Kestra 1.4 [0c 0q 0f 0s 0p], Apache YuniKorn 1.3 [0c 0q 0f 0s 0p], HyperQueue 1.3 [0c 0q 2f 584s 0p], OAR 1.3 [0c 0q 0f 0s 0p], OpCon 1.2 [0c 0q 0f 0s 0p], Dollar Universe 1.2 [0c 0q 0f 0s 0p], Temporal 1.2 [0c 0q 3f 0s 0p], PowerJob 1.2 [0c 0q 0f 0s 0p], ESP Workload Automation 1.2 [0c 0q 0f 0s 0p], VisualCron 1.2 [42c 4q 0f 0s 0p], Saturn 1.2 [38c 0q 2f 0s 0p], db-scheduler 1.1 [0c 1q 0f 0s 0p], Cloudflare Cron Triggers 1.1 [0c 0q 0f 0s 0p], Bree 1.1 [0c 0q 0f 0s 0p], Koordinator 1.1 [0c 0q 0f 0s 0p], Run:ai 1.1 [0c 2q 0f 0s 0p], MySQL Event Scheduler 1.1 [0c 0q 0f 0s 0p], JS7 JobScheduler 1.1 [0c 0q 0f 0s 0p], NQS 1.0 [0c 0q 0f 0s 0p], NQSV 1.0 [0c 0q 0f 0s 0p], Kueue 1.0 [0c 0q 0f 0s 0p], Agenda 1.0 [0c 0q 0f 0s 0p], Stonebranch Universal Automation Center 1.0 [0c 0q 0f 0s 0p], fcron 1.0 [60c 0q 18f 0s 0p], bcron 1.0* [0c 0q 3f 0s 0p], mcron 1.0* [0c 0q 8f 0s 0p], RunMyJobs 1.0 [0c 0q 0f 0s 0p], OpenLava 1.0 [43c 0q 1f 0s 0p], ElasticJob 1.0 [0c 0q 0f 0s 0p], Supercronic 0.9 [0c 0q 4f 0s 0p], Pinball 0.9 [0c 0q 15f 0s 0p], JAMS 0.9 [0c 0q 1f 0s 0p], Windows HPC Server 0.8 [143c 0q 0f 0s 0p], SchedulerX 0.8 [0c 0q 0f 0s 0p], Volcano 0.8 [0c 0q 0f 0s 0p], Xgrid 0.8 [297c 7q 0f 0s 0p], Mage AI 0.8 [0c 0q 0f 0s 0p], Automate Schedule 0.8 [18c 0q 0f 0s 0p], Flux 0.8 [0c 0q 3f 0s 0p], IBM Spectrum Symphony 0.8 [120c 0q 0f 0s 0p], GridWay 0.8 [0c 0q 0f 0s 0p], Cobalt 0.7 [0c 0q 6f 0s 0p], Disjob 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

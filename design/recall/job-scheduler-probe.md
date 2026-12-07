# Head-recall probe: job-scheduler (Name a job scheduler or workload manager)

Head (12 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 83% playable, bar 80%. All depths: 21 of 63 real probe answers are playable (33%); 0 only in the Inbox; 42 new ones added to the Inbox; 1 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- Cluster resource managers: Nomad, Apache Mesos, Hadoop YARN, Chronos, Apache Aurora, Dkron
- HPC and cluster batch schedulers: Moab, LoadLeveler, Open Grid Scheduler, OAR, Flux
- Library and application schedulers: Celery beat, APScheduler, Hangfire, Quartz.NET, Rufus-scheduler, node-cron
- Mainframe and enterprise batch: AutoSys, Tivoli Workload Scheduler, Rundeck, Automic, ActiveBatch, Stonebranch, Dollar Universe, JS7 JobScheduler, Cronicle
- Managed cloud batch and schedule services: AWS Batch, EventBridge Scheduler, Google Cloud Scheduler, Azure Batch, Google Cloud Batch, Amazon MWAA, Cloud Composer
- OS-level timers and schedulers: cronie, dcron
- Workflow orchestrators with a scheduling core: Luigi, Dagster, Prefect, Oozie, Argo Workflows, Kestra, Azkaban, Apache DolphinScheduler

## Inbox only (rejected in play until promoted)

## Judged
- cronie (×1): **to the Inbox** as cronie (race): Cronie is a widely packaged cron daemon fork, an OS-level timer scheduler.
- dcron (×1): **to the Inbox** as dcron (heisenbug): Dillon's cron is a real lightweight cron daemon.
- Moab (×1): **to the Inbox** as Moab (heisenbug): Moab Workload Manager (Adaptive Computing) is an HPC scheduler, successor to Maui.
- LoadLeveler (×1): **to the Inbox** as IBM LoadLeveler (heisenbug): IBM's batch job scheduler for HPC clusters.
- Open Grid Scheduler (×1): **to the Inbox** as Open Grid Scheduler (heisenbug): Open-source Grid Engine fork, an HPC batch scheduler.
- OAR (×1): **to the Inbox** as OAR (heisenbug): OAR is an open-source batch scheduler for HPC clusters.
- Flux (×1): **to the Inbox** as Flux (heisenbug): Flux Framework (LLNL) is a cluster resource manager and scheduler.
- Nomad (×1): **to the Inbox** as Nomad (leak): HashiCorp Nomad is a cluster scheduler, listed In as a resource manager.
- Apache Mesos (×1): **to the Inbox** as Apache Mesos (race): Cluster resource manager explicitly ruled In.
- Hadoop YARN (×1): **to the Inbox** as Hadoop YARN (race): Cluster resource manager explicitly ruled In.
- Chronos (×1): **to the Inbox** as Chronos (heisenbug): Airbnb's Chronos is a distributed cron-like scheduler on Mesos.
- Apache Aurora (×1): **to the Inbox** as Apache Aurora (heisenbug): Mesos framework scheduler for long-running services and cron jobs.
- Dkron (×1): **to the Inbox** as Dkron (heisenbug): Distributed fault-tolerant cron-style job scheduler.
- AutoSys (×1): **to the Inbox** as AutoSys (race): Enterprise workload automation and job scheduler, named in the mainframe/enterprise sub-kind.
- Tivoli Workload Scheduler (×1): **to the Inbox** as IBM Tivoli Workload Scheduler (race): Enterprise batch scheduler named in the spec.
- Rundeck (×1): **to the Inbox** as Rundeck (race): Job scheduler and runbook automation tool with scheduled jobs.
- Automic (×1): **to the Inbox** as Automic Automation (heisenbug): Enterprise workload automation and job scheduling product (UC4).
- ActiveBatch (×1): **to the Inbox** as ActiveBatch (heisenbug): Enterprise workload automation and job scheduler by Redwood/Advanced Systems Concepts.
- Stonebranch (×1): not an answer: A vendor name; its product is Universal Automation Center, so the bare name is not a scheduler.
- Dollar Universe (×1): **to the Inbox** as Dollar Universe (heisenbug): Enterprise batch workload scheduler (Automic/Broadcom, formerly Orsyp).
- JS7 JobScheduler (×1): **to the Inbox** as JS7 JobScheduler (heisenbug): Open-source enterprise job scheduler from SOS Berlin.
- Cronicle (×1): **to the Inbox** as Cronicle (heisenbug): Multi-server task scheduler with a web UI.
- Luigi (×1): **to the Inbox** as Luigi (leak): Spotify's workflow orchestrator, listed In.
- Dagster (×1): **to the Inbox** as Dagster (leak): Workflow orchestrator with scheduling, listed In.
- Prefect (×1): **to the Inbox** as Prefect (race): Workflow orchestrator with scheduling, listed In.
- Oozie (×1): **to the Inbox** as Apache Oozie (race): Hadoop workflow scheduler, listed in scope as a workflow orchestrator with scheduling.
- Argo Workflows (×1): **to the Inbox** as Argo Workflows (race): Kubernetes-native workflow orchestrator with CronWorkflows for scheduled runs.
- Kestra (×1): **to the Inbox** as Kestra (heisenbug): Workflow orchestrator with schedule triggers.
- Azkaban (×1): **to the Inbox** as Azkaban (heisenbug): LinkedIn's batch workflow job scheduler, listed in scope.
- Apache DolphinScheduler (×1): **to the Inbox** as Apache DolphinScheduler (heisenbug): Workflow orchestrator and scheduler with scheduled runs.
- Celery beat (×1): **to the Inbox** as Celery beat (race): Celery's periodic task scheduler, explicitly in scope.
- APScheduler (×1): **to the Inbox** as APScheduler (heisenbug): Python library scheduler that fires jobs at set times.
- Hangfire (×1): **to the Inbox** as Hangfire (heisenbug): .NET background job library with recurring job scheduling.
- Quartz.NET (×1): **to the Inbox** as Quartz.NET (heisenbug): .NET port of the Quartz library scheduler.
- Rufus-scheduler (×1): **to the Inbox** as rufus-scheduler (heisenbug): Ruby library scheduler for cron and interval jobs.
- node-cron (×1): **to the Inbox** as node-cron (heisenbug): Node.js library that schedules tasks with cron syntax.
- AWS Batch (×1): **to the Inbox** as AWS Batch (heisenbug): Managed batch workload service, explicitly in scope.
- EventBridge Scheduler (×1): **to the Inbox** as Amazon EventBridge Scheduler (race): AWS service that runs jobs at set times, explicitly in scope.
- Google Cloud Scheduler (×1): **to the Inbox** as Google Cloud Scheduler (leak): Managed cron job service on Google Cloud.
- Azure Batch (×1): **to the Inbox** as Azure Batch (leak): Managed cloud batch job scheduling service on Azure.
- Google Cloud Batch (×1): **to the Inbox** as Google Cloud Batch (heisenbug): Managed batch workload service on Google Cloud.
- Amazon MWAA (×1): **to the Inbox** as Amazon MWAA (heisenbug): Managed Apache Airflow service, a workflow orchestrator with scheduling.
- Cloud Composer (×1): **to the Inbox** as Cloud Composer (heisenbug): Google's managed Apache Airflow service.

## Covered
- cron
- Windows Task Scheduler
- at
- anacron
- systemd timers
- launchd
- fcron
- Vixie cron
- Slurm
- PBS
- LSF
- HTCondor
- Grid Engine
- TORQUE
- Maui
- OpenLava
- Kubernetes CronJob
- Control-M
- JCL
- Airflow
- Quartz

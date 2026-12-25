# Name a job scheduler or workload manager
id: job-scheduler · domain: os-systems · status: approved
> A job scheduler, batch system or workload manager that runs jobs at set times or across clusters (cron, Slurm, Windows Task Scheduler, Airflow, HTCondor, Control-M), workflow orchestrators included, but not OS CPU schedulers or CI/CD services.

## Off-by-one
- cron | crond | vixie cron | cronie | dcron (auto)
- Windows Task Scheduler | Task Scheduler | Windows Scheduled Tasks | Scheduled Tasks (auto)

## Null pointer exception
- LSF | IBM Spectrum LSF | Platform LSF | Load Sharing Facility (auto)
- systemd timers | systemd | systemd timer (auto)
- Kubernetes CronJob | Kubernetes (auto)
- Control-M | BMC Control-M (auto)
- Slurm | Slurm Workload Manager | Simple Linux Utility for Resource Management (auto)
- at | At (command) | atd (auto)
- Airflow | Apache Airflow (auto)
- HTCondor | Condor (auto)
- PBS | Portable Batch System | Qsub | PBS Pro | OpenPBS | PBS Professional (auto)
- Grid Engine | Oracle Grid Engine | Univa Grid Engine | Sun Grid Engine | Univa | Open Grid Scheduler (auto)
- Quartz | Quartz (scheduler) | Quartz Scheduler | Quartz.NET (auto)
- launchd (auto)
- TORQUE | Terascale Open-source Resource and QUEue Manager (auto)

## Memory leak
- anacron (auto)
- Maui | Maui Cluster Scheduler (auto)
- ProActive | ProActive Scheduler (auto)
- Nomad | HashiCorp Nomad (auto)
- Luigi (auto)
- Dagster (auto)
- Google Cloud Scheduler | Cloud Scheduler (auto)
- Azure Batch | Microsoft Azure Batch (auto)

## Race condition
- Apache Mesos | Mesos (auto)
- Hadoop YARN | Yet Another Resource Negotiator (auto)
- AutoSys | CA AutoSys (auto)
- IBM Tivoli Workload Scheduler | Tivoli Workload Scheduler (auto)
- Rundeck (auto)
- Prefect (auto)
- Apache Oozie | Oozie (auto)
- Argo Workflows (auto)
- Celery beat (auto)
- Amazon EventBridge Scheduler | EventBridge Scheduler (auto)

## Heisenbug
- JCL | Job Control Language (auto)
- fcron (auto)
- Altair Accelerator | NetworkComputer | Runtime Design Automation NC (auto)
- Automate Schedule | HelpSystems Automate Schedule | Fortra Automate Schedule (auto)
- GridWay (auto)
- SynfiniWay (auto)
- Grid MP | United Devices Grid MP | MP Grid (auto)
- IBM Spectrum Symphony | Symphony (software) | Platform Symphony (auto)
- OpenLava (auto)
- VisualCron (auto)
- Windows HPC Server | Windows HPC Server 2008 (auto)
- Xgrid | Apple Xgrid (auto)
- Moab | Moab Workload Manager | Adaptive Computing Moab (auto)
- IBM LoadLeveler | LoadLeveler (auto)
- OAR (auto)
- Chronos | Mesos Chronos (auto)
- Apache Aurora (auto)
- Dkron (auto)
- Automic Automation | Automic (auto)
- ActiveBatch | Redwood ActiveBatch (auto)
- Dollar Universe (auto)
- JS7 JobScheduler | JS7 (auto)
- Cronicle (auto)
- Kestra (auto)
- Azkaban (auto)
- Apache DolphinScheduler | DolphinScheduler (auto)
- APScheduler | Advanced Python Scheduler (auto)
- Hangfire (auto)
- rufus-scheduler (auto)
- node-cron (auto)
- AWS Batch (auto)
- Google Cloud Batch | Cloud Batch (auto)

## Bit Flip
- JES | MVS Job Entry Subsystems | JES2 | JES3
  note: JES2 grew out of HASP, the spooling system IBM staff wrote for NASA's Houston space center in the 1960s, and its messages still begin with $HASP.

## Inbox
- Supervisor Monitoring Scheduler (suggested: heisenbug)
- PTC Scheduler (suggested: heisenbug)
- Flux (suggested: heisenbug)
- Amazon MWAA (suggested: heisenbug)
- Cloud Composer (suggested: heisenbug)

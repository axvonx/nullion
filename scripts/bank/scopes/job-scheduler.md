# Scope: Name a job scheduler or workload manager
id: job-scheduler · by: claude (draft: the owner may veto any line)

A named system that starts jobs at set times, or places queued jobs onto machines in a cluster, and the workflow orchestrators that sequence jobs on a schedule. It covers OS timers, HPC and enterprise batch systems, cluster resource managers and workflow orchestrators. It does not cover OS CPU schedulers or CI/CD services. Answers are the named system or its project name (Slurm, cron, Airflow). Bare "systemd", "Task Scheduler", "Kubernetes" and "Celery" are accepted only as aliases of the entries ruled on below.

## Sub-kinds
- OS-level timers and schedulers: run commands at set times on one machine (cron, at, anacron, fcron, systemd timers, launchd, Windows Task Scheduler)
- HPC and cluster batch schedulers: queue jobs and allocate nodes (Slurm, PBS, TORQUE, LSF, HTCondor, Grid Engine, Maui)
- Cluster resource managers: schedule work across a shared cluster (Hadoop YARN, Apache Mesos, Nomad, Kubernetes CronJob and Jobs)
- Mainframe and enterprise batch: job control and enterprise automation (JCL, Control-M, AutoSys, Tivoli Workload Scheduler)
- Workflow orchestrators with a scheduling core: run job graphs on schedules (Airflow, Luigi, Dagster, Prefect, Oozie, Azkaban)
- Library and application schedulers: embedded timers that fire jobs (Quartz, Celery beat)
- Managed cloud batch and schedule services: AWS Batch, EventBridge Scheduler, Google Cloud Scheduler

## In
- Bare "systemd" counts as an alias of systemd timers. Bare "Task Scheduler" counts as Windows Task Scheduler.
- launchd counts. It starts jobs at set times (StartCalendarInterval) as well as managing services.
- Hadoop YARN, Mesos and Nomad count as cluster resource managers and schedulers.
- Bare "Kubernetes" counts as an alias of its CronJob and Job scheduling. Kubernetes is not accepted as a general container orchestrator.
- Celery beat counts, and bare "Celery" is accepted as its alias.
- Quartz counts as a library scheduler.
- AWS Batch and EventBridge Scheduler count: one is a batch workload manager and the other runs jobs at set times.
- Workflow orchestrators count only when they schedule runs (Prefect, Dagster, Airflow, Luigi, Oozie).
- Mainframe JCL counts as the job control language of batch systems.
- crontab, as a name for cron. (owner, 2026-12-27)

## Out
- CPU and process schedulers: CFS, round-robin, the O(1) scheduler, and kube-scheduler's pod placement taken alone.
- CI/CD services: Jenkins, GitHub Actions, GitLab CI, Travis. The Accepts line excludes them even though they have cron triggers. Accepting them would widen the category, which is the owner's call.
- Plain job queues without a scheduler: Sidekiq, Resque, bare RQ, SQS. Only a named scheduling component such as Celery beat counts.
- Message brokers and streaming systems: RabbitMQ, Kafka, Redis.
- Container runtimes and service-only orchestrators: Docker, containerd, Docker Swarm, which don't schedule timed or batch jobs.
- Single commands, API calls and config keys: sbatch, `at`'s atq, cron expressions, `sleep`.
- One-off scripts or per-instance jobs: a nightly backup cron entry, a particular DAG.
- Build systems and Makefiles.

## Examples
- off-by-one: cron, Slurm, Airflow, Windows Task Scheduler, at
- npe: anacron, systemd timers, PBS, LSF, Control-M, HTCondor
- leak: Grid Engine, Luigi, Dagster, Quartz, Nomad, Kubernetes CronJob
- race: Prefect, Oozie, Mesos, Hadoop YARN, Celery beat, EventBridge Scheduler
- heisenbug: Azkaban, Maui, TORQUE, JCL, AWS Batch, fcron

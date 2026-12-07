# Source audit: job-scheduler (Name a job scheduler or workload manager)

Status draft, 31 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Mainframe and enterprise batch · ~2 in bank · 9 verified missing

Missing: AutoSys, Tivoli Workload Scheduler, Rundeck, Automic, ActiveBatch, Stonebranch, Dollar Universe, JS7 JobScheduler, Cronicle

- ✓ wiki `Category:Job scheduling`: 68 entries, 25 already in the bank, 43 new, 35% of it already in the tiers. New: Ansible, Attached Support Processor, AutoMan, BMC Software, Batch processing, BatchPipes, Beowulf cluster, CFEngine, Cloud init, Configuration linear program
- ✓ url `https://en.wikipedia.org/wiki/Job_scheduler`: HTTP 200, 99476 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Workflow orchestrators with a scheduling core · ~1 in bank · 8 verified missing

Missing: Luigi, Dagster, Prefect, Oozie, Argo Workflows, Kestra, Azkaban, Apache DolphinScheduler

- ✓ wiki `Category:Job scheduling`: 68 entries, 25 already in the bank, 43 new, 35% of it already in the tiers. New: Ansible, Attached Support Processor, AutoMan, BMC Software, Batch processing, BatchPipes, Beowulf cluster, CFEngine, Cloud init, Configuration linear program
- ✓ url `https://github.com/pditommaso/awesome-pipeline`: HTTP 200, 307850 bytes, naming 5 of the missing (Luigi, Dagster, Prefect, Argo Workflows, Kestra): needs fetching (fetch-references.py) and an extract

## Managed cloud batch and schedule services · ~0 in bank · 7 verified missing

Missing: AWS Batch, EventBridge Scheduler, Google Cloud Scheduler, Azure Batch, Google Cloud Batch, Amazon MWAA, Cloud Composer

- ✓ url `https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html`: HTTP 200, 18021 bytes, naming 1 of the missing (AWS Batch): needs fetching (fetch-references.py) and an extract

## Cluster resource managers · ~1 in bank · 6 verified missing

Missing: Nomad, Apache Mesos, Hadoop YARN, Chronos, Apache Aurora, Dkron

- ✓ local `refs/kubernetes-kinds.json`: a file (25056 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Job scheduling`: 68 entries, 25 already in the bank, 43 new, 35% of it already in the tiers. New: Ansible, Attached Support Processor, AutoMan, BMC Software, Batch processing, BatchPipes, Beowulf cluster, CFEngine, Cloud init, Configuration linear program

## Library and application schedulers · ~1 in bank · 6 verified missing

Missing: Celery beat, APScheduler, Hangfire, Quartz.NET, Rufus-scheduler, node-cron

- ✓ url `https://en.wikipedia.org/wiki/Quartz_(scheduler)`: HTTP 200, 81791 bytes, naming 1 of the missing (Quartz.NET): needs fetching (fetch-references.py) and an extract

## HPC and cluster batch schedulers · ~8 in bank · 5 verified missing

Missing: Moab, LoadLeveler, Open Grid Scheduler, OAR, Flux

- ✓ wiki `Category:Job scheduling`: 68 entries, 25 already in the bank, 43 new, 35% of it already in the tiers; lists 1 of the missing (Flux). New: Ansible, Attached Support Processor, AutoMan, BMC Software, Batch processing, BatchPipes, Beowulf cluster, CFEngine, Cloud init, Configuration linear program
- ✓ wiki `Category:Grid computing`: 88 entries, 13 already in the bank, 75 new, 15% of it already in the tiers. New: Access Grid, Advanced Resource Connector, Altair Engineering, AstroGrid, Base One Foundation Component Library, CDDLM, CaBIG, CineGrid, D Grid, DIET
- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_cluster_software`: HTTP 200, 185289 bytes, naming 1 of the missing (Moab): needs fetching (fetch-references.py) and an extract

## OS-level timers and schedulers · ~8 in bank · 2 verified missing

Missing: cronie, dcron

- ✓ wiki `Category:Unix process- and task-management-related software`: 44 entries, 6 already in the bank, 38 new, 16% of it already in the tiers. New: Chroot, Conky, Daemontools, Exit, Fuser, GNU parallel, Htop, Init, Kill, Killall
- ✓ wiki `Category:Job scheduling`: 68 entries, 25 already in the bank, 43 new, 35% of it already in the tiers. New: Ansible, Attached Support Processor, AutoMan, BMC Software, Batch processing, BatchPipes, Beowulf cluster, CFEngine, Cloud init, Configuration linear program
- ~ local `src/systemd/man`: 549 entries, 2 already in the bank, 547 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sd machine get class, version info, sd event add signal, sd bus get name machine id, systemd repart, binfmt.d, loader.conf, systemd coredump, sd bus slot set userdata, standard options

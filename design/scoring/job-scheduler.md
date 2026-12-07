# Scoring: job-scheduler (Name a job scheduler or workload manager)

30 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (7%) | 4 | 0 |
| npe | 13 (43%) | 6 | 0 |
| leak | 3 (10%) | 5 | 0 |
| race | 0 (0%) | 4 | 0 |
| heisenbug | 12 (40%) | 11 | 0 |

Same tier as today: 13/30 (43%).

## Off-by-one (2)

Windows Task Scheduler 5.0* [1329c 8933q 0f 0s 0p], cron 4.8 [14465c 24825q 4f 0s 0p]

## Null pointer exception (13)

Kubernetes CronJob 3.4 [0c 61489q 33f 128948s 0p], Airflow 3.4 [0c 10575q 2f 47851s 0p], Slurm 3.2 [3400c 2025q 0f 0s 0p], at 3.2 [492c 1435q 0f 0s 0p], systemd timers 2.8 [11695c 9793q 34f 17074s 0p], PBS 2.7 [281c 422q 2f 0s 0p], Quartz 2.6 [113c 3812q 5f 0s 0p], Grid Engine 2.4 [293c 436q 4f 0s 0p], Control-M 2.3 [2527c 216q 0f 0s 0p], TORQUE 2.3 [89c 0q 11f 0s 0p], HTCondor 2.3 [313c 12q 5f 0s 0p], LSF 2.2 [269c 14q 0f 0s 0p], launchd 2.1 [1097c 881q 0f 0s 0p]

## Memory leak (3)

anacron 2.0 [216c 37q 7f 0s 0p], Maui 1.7 [124c 6593q 0f 0s 0p], ProActive 1.2 [14c 38q 0f 0s 0p]

## Race condition (0)



## Heisenbug (12)

JCL 1.4 [975c 0q 0f 0s 0p], VisualCron 1.2 [42c 4q 0f 0s 0p], fcron 1.0 [60c 0q 18f 0s 0p], OpenLava 1.0 [43c 0q 1f 0s 0p], Windows HPC Server 0.8 [143c 0q 0f 0s 0p], Xgrid 0.8 [297c 7q 0f 0s 0p], Automate Schedule 0.8 [18c 0q 0f 0s 0p], IBM Spectrum Symphony 0.8 [120c 0q 0f 0s 0p], GridWay 0.8 [0c 0q 0f 0s 0p], Grid MP 0.6 [0c 0q 0f 0s 0p], SynfiniWay 0.5 [0c 0q 0f 0s 0p], Altair Accelerator 0.2 [17c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

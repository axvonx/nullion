# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: bug, issue, tracker.

## bug-tracker

28 candidates; 11 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Linear | 4 | 123 | 4402 | 1.00 | off-by-one | counts | npe | — |
| Remedy ⚠ counts said off-by-one | 2 | 15 | 656 | 0.91 | heisenbug | judge (override) | heisenbug | — |
| GitHub Issues | 0 | 84 | 184 | 0.80 | npe | counts | off-by-one | — |
| Bugzilla | 32 | 9 | 23 | 0.75 | npe | counts | off-by-one | — |
| Jira | 0 | 19 | 42 | 0.69 | npe | counts | off-by-one | — |
| GitLab Issues | 5 | 0 | 1 | 0.25 | npe | judge | npe | — |
| Request Tracker | 0 | 1 | 1 | 0.15 | race | judge | race | — |
| Pivotal Tracker | 0 | 1 | 1 | 0.15 | leak | judge | leak | — |
| Trac | 0 | 0 | 3 | 0.11 | off-by-one | judge | off-by-one | — |
| Mantis Bug Tracker | 0 | 0 | 3 | 0.11 | off-by-one | judge | off-by-one | — |
| Launchpad Bugs | 0 | 0 | 3 | 0.11 | npe | judge | npe | — |
| Savannah | 0 | 0 | 3 | 0.11 | leak | judge | leak | — |
| Debbugs | 0 | 1 | 0 | 0.09 | womm | pin | race | — |
| Bugs Everywhere | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Monorail | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Flyspray | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Redmine ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| YouTrack ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gitea Issues ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bitbucket Issues ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roundup | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Phabricator Maniphest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eventum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scarab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GNATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ditz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TicGit | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| IBM ClearQuest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Remedy (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## bug-tracker
_Name a bug tracker_

Works on my machine:
- [ ] Trac
- [ ] Mantis Bug Tracker
- [ ] Bugzilla
- [ ] Flyspray
- [ ] Roundup
- [ ] Debbugs
- [ ] other: 

Bit Flip:
- [ ] Trac
- [ ] Mantis Bug Tracker
- [ ] Bugzilla
- [ ] GNATS
- [ ] Bugs Everywhere
- [ ] TicGit
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 16 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 8 |
| obvious | done | 24 |
| recall | failed | 84 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: SourceForge trackers (A plural generic phrase for SourceForge's tracker feature, not a distinct named system. It reads as one instance or feature of the forge, and the scope excludes a project's own bug page. Merge under SourceForge if that is kept.).

## Pipeline report

Generated 2026-11-29 02:55 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/bug-tracker.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (TicGit; Debbugs, Roundup, Flyspray): the owner vets them
- scripts/bank/obvious-draft/bug-tracker.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 4, pass B kept 28 of 152 harvested lines |
| obvious coverage | PASS | 9/9 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Targetprocess (design/recall/bug-tracker-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 23/60 answers have a verified link (38%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 60 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 5 | 5 |
| Race condition | 20 | 20 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## bug-tracker
_Name a bug tracker_

Works on my machine:
- [ ] Trac
- [ ] Mantis Bug Tracker
- [ ] Bugzilla
- [ ] Flyspray
- [ ] Roundup
- [ ] Debbugs
- [ ] other: 

Bit Flip:
- [ ] Trac
- [ ] Mantis Bug Tracker
- [ ] Bugzilla
- [ ] GNATS
- [ ] Bugs Everywhere
- [ ] TicGit
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 16 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 8 |
| obvious | done | 24 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 24 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug-tracker.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:39 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ChiliProject.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug-tracker.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:08 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): OTRS (OTRS is a help desk/ticket request system, not a defect tracker; scope covers bug trackers, though Wikipedia lists it in the comparison.))

- Accepted into their suggested tiers as (auto), no source names them (9): Apache Bloodhound, Axosoft, Azure DevOps Server, Forgejo, Fossil, FusionForge, Helix ALM, OpenProject, Phabricator.
- Folded into an existing answer as an alias (2): GitHub -> GitHub Issues, GitLab -> GitLab Issues.
- Rejected to design/inbox-rejected/bug-tracker.md: 6.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:16 UTC (Sonnet; precision check 3/4; flagged (stayed in the Inbox): HP Quality Center (Quality Center (now OpenText ALM) is test and application lifecycle management, which the scope puts out as QA suites, though it has defect tracking. It is listed in the comparison, so a weak case for membership. Tier 'race' would be plausible if kept.))

- Accepted into their suggested tiers as (auto), no source names them (3): Assembla Tickets, Endeavour Software Project Management, TrackerSuite.Net.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug-tracker.md: 0.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Faveo Helpdesk, Gitee, SourceForge, Bugsted, GForge, Jira Studio.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bug-tracker.md: 0.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:06 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 7/9; flagged (stayed in the Inbox): HP Quality Center (Test management/QA suite (ALM), explicitly out under the test-case management rule, despite a defect module.); Targetprocess (Agile project management tool (Targetprocess); mostly boards/planning, not a named bug tracker, and no source evidence; unsure it fits the category.))

- Accepted into their suggested tiers as (auto), no source names them (7): Azure DevOps Services, GLPI, OTRS, StarTeam, TeamForge, Omnitracker, PTC Integrity.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bug-tracker.md: 3.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:12 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): Artemis, Backlog, BugTracker.NET, CMVC, ClearDDTS, Gogs Issues, Issuezilla, iTracker, Jitterbug, PVCS Tracker, Pagure Issues, Pitz, SD, TeamTrack, TestTrack, The Bug Genie, Visual Intercept, eTraxis.
- Folded into an existing answer as an alias (1): Gnatsweb -> GNATS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bug-tracker.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:34 UTC (Sonnet; its 17 unsure to Opus, which answered 17; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): HP Quality Center, Bugify, Bugster, CDETS, Countersoft Gemini, DoneDone, Huly, JTrac, Microsoft Connect, OneDev, PingCode, Plane, Product Studio, Radar, Sifter, TAPD, Taiga, WebIssues, Yandex Tracker, ZenTao, git-dit, git-issue, phpBugTracker, App::SD, Bontq, BuGit, BugClipper, Prophet, PyDitz, Simple Defects, Yodiz, dist-bugs, git-case, ssb-issues.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (1): TicGit-ng -> TicGit.
- Rejected to design/inbox-rejected/bug-tracker.md: 16.
- Left for you in the Inbox: 4 (3 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): OpenText Quality Center -> HP Quality Center, HP Application Lifecycle Management -> HP Quality Center.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bug-tracker.md: 1.
- Left for you in the Inbox: 1 (0 unsure, 1 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

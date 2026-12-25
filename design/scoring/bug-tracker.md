# Scoring: bug-tracker (Name a bug tracker)

134 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 22 (16%) | 22 | 0 |
| leak | 16 (12%) | 16 | 0 |
| race | 13 (10%) | 13 | 0 |
| heisenbug | 81 (60%) | 81 | 0 |

Same tier as today: 134/134 (100%).

## Off-by-one (2)

Jira 5.4 [14188c 6109q 3f 0s 3018p], GitHub Issues 5.1 [0c 58846q 4f 0s 1008p]

## Null pointer exception (22)

Bugzilla 3.9 [1278c 693q 12f 869s 499p], Issuezilla 3.1 [0c 0q 0f 0s 0p], SourceForge 3.0* [2988c 222q 0f 0s 700p], GitLab Issues 3.0* [0c 18940q 6f 0s 32p], Redmine 2.8 [1283c 2240q 8f 0s 50p], Bitbucket Issues 2.6 [2624c 8535q 0f 0s 3p], Azure DevOps Services 2.6 [0c 31434q 0f 0s 167p], Mantis Bug Tracker 2.5 [421c 0q 8f 1812s 2p], Azure Boards 2.4 [0c 31525q 0f 0s 270p], Pivotal Tracker 2.3 [0c 66q 0f 0s 0p], Team Foundation Server 2.3 [0c 22306q 0f 0s 0p], SourceForge trackers 2.3 [0c 0q 0f 0s 0p], Remedy 2.3 [0c 0q 0f 0s 2p], Phabricator 2.2 [7197c 499q 3f 0s 111p], YouTrack 2.2 [343c 377q 3f 17s 69p], FogBugz 2.2 [201c 174q 0f 0s 24p], Azure DevOps Server 2.2 [1721c 157q 0f 0s 3p], Launchpad Bugs 2.1 [754c 137q 1f 0s 1p], Gitea Issues 2.1 [0c 197q 22f 0s 7p], Trac 2.0 [4341c 872q 14f 0s 0p], OpenProject 2.0 [1096c 105q 1f 18029s 24p], Forgejo 0.9 [5379c 0q 19f 0s 1047p]

## Memory leak (16)

Request Tracker 2.0 [335c 46q 0f 0s 0p], VersionOne 1.9 [0c 158q 0f 0s 0p], IBM ClearQuest 1.7 [0c 94q 0f 0s 0p], HP Quality Center 1.7 [0c 442q 0f 0s 0p], OTRS 1.6 [0c 280q 7f 0s 8p], Assembla 1.6 [106c 137q 0f 0s 1p], CodePlex 1.6 [237c 197q 0f 0s 11p], Rational Team Concert 1.5 [0c 190q 0f 0s 0p], Tuleap 1.4 [198c 198q 0f 0s 0p], Polarion 1.4 [0c 92q 0f 0s 2p], StarTeam 1.2 [0c 128q 0f 0s 3p], Unfuddle 1.2 [0c 36q 0f 0s 1p], Linear 1.1 [0c 0q 3f 0s 104p], PTC Integrity 0.9 [0c 86q 0f 0s 0p], Axosoft OnTime 0.8 [0c 55q 2f 0s 0p], git-bug 0.5 [0c 0q 11f 10893s 0p]

## Race condition (13)

Debbugs 2.0 [0c 0q 1f 0s 54p], GLPI 1.8 [1058c 13q 8f 0s 6p], TestTrack 1.7 [0c 12q 0f 0s 0p], Gitee 1.7 [757c 0q 0f 0s 24p], ChiliProject 1.7 [0c 16q 0f 0s 0p], Phabricator Maniphest 1.6 [0c 13q 0f 0s 1p], Google Issue Tracker 1.5 [0c 0q 0f 0s 70p], Phorge 1.3 [0c 1q 0f 0s 24p], GForge 1.2 [257c 12q 1f 0s 2p], Fossil 1.1 [1016c 0q 37f 0s 97p], OneDev 1.1 [0c 0q 2f 0s 20p], Apache Bloodhound 0.8 [0c 12q 5f 0s 0p], Artemis 0.7 [208c 15q 0f 0s 0p]

## Heisenbug (81)

TAPD 2.0 [0c 0q 0f 0s 0p], Backlog 1.9 [0c 0q 0f 0s 0p], Microsoft Connect 1.9 [0c 0q 0f 0s 0p], Google Code Issues 1.7 [0c 0q 0f 0s 0p], BugNet 1.6 [0c 0q 0f 0s 0p], Gitee issues 1.6 [0c 0q 0f 0s 0p], Taiga 1.6 [0c 0q 0f 0s 0p], BugTracker.NET 1.6 [0c 9q 0f 0s 0p], Flyspray 1.6 [0c 0q 6f 385s 0p], Zoho BugTracker 1.6 [0c 0q 0f 0s 0p], Rally 1.6 [0c 0q 1f 0s 0p], codebeamer 1.4 [0c 0q 0f 0s 0p], TeamForge 1.4 [0c 9q 0f 0s 1p], GNATS 1.4 [74c 0q 5f 0s 0p], PingCode 1.4 [0c 0q 0f 0s 0p], Savannah 1.4 [0c 0q 0f 0s 12p], Yandex Tracker 1.4 [0c 0q 0f 0s 0p], Assembla Tickets 1.4 [0c 0q 0f 0s 0p], TeamTrack 1.4 [0c 0q 0f 0s 0p], BugHerd 1.3 [0c 0q 0f 0s 3p], Roundup 1.3 [0c 0q 9f 0s 0p], ZenTao 1.3 [0c 0q 0f 0s 0p], Huly 1.2 [0c 0q 1f 0s 2p], Plane 1.2 [0c 0q 1f 0s 0p], git-issue 1.2 [0c 0q 1f 890s 0p], todo.sr.ht 1.1 [0c 0q 1f 0s 4p], Axosoft 1.1 [0c 4q 0f 0s 0p], Jitterbug 1.1 [0c 0q 0f 0s 0p], Hansoft 1.1 [0c 0q 0f 0s 0p], Codebase 1.1 [0c 0q 0f 0s 0p], Faveo Helpdesk 1.1 [0c 0q 0f 0s 0p], Pagure Issues 1.1 [0c 0q 0f 0s 16p], Gogs Issues 1.0 [0c 0q 0f 0s 0p], JTrac 1.0 [0c 0q 1f 0s 0p], ditz 1.0 [0c 0q 1f 0s 0p], Helix ALM 0.9 [199c 0q 0f 0s 0p], Sun Bug Database 0.9 [0c 0q 0f 0s 0p], Pagure 0.9 [0c 0q 5f 0s 16p], FusionForge 0.9 [0c 0q 2f 0s 1p], The Bug Genie 0.9 [0c 0q 0f 0s 0p], Apache Allura 0.9 [285c 0q 0f 0s 0p], WebIssues 0.8 [0c 0q 1f 0s 0p], Bontq 0.8 [0c 0q 0f 0s 0p], Bugs Everywhere 0.8 [0c 0q 1f 0s 0p], Scarab 0.8 [0c 0q 0f 0s 0p], iTracker 0.8 [0c 0q 0f 0s 0p], Forgejo issues 0.8 [0c 0q 0f 0s 12p], ClearDDTS 0.8 [0c 0q 0f 0s 0p], Shortcut 0.8 [0c 0q 2f 0s 0p], CMVC 0.8 [0c 0q 0f 0s 1p], Eventum 0.8 [0c 0q 0f 0s 0p], Sifter 0.7 [0c 0q 2f 0s 0p], Bugster 0.7 [0c 0q 0f 0s 0p], Bugsted 0.7 [0c 0q 0f 0s 0p], PVCS Tracker 0.7 [0c 0q 0f 0s 0p], phpBugTracker 0.7 [0c 0q 0f 0s 2p], Omnitracker 0.7 [0c 0q 0f 0s 0p], TrackerSuite.Net 0.7 [0c 0q 0f 0s 0p], Visual Intercept 0.7 [0c 0q 0f 0s 0p], Endeavour Software Project Management 0.6 [83c 0q 10f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Forgejo: Memory leak -> Null pointer exception — hn "forgejo": 361 in the two years to 2024-12, 1,830 since (1,342 of them in the last 12 months), by 220 people before and 1,047 since in 591 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

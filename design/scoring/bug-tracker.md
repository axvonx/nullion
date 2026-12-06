# Scoring: bug-tracker (Name a bug tracker)

60 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 15 (25%) | 15 | 0 |
| leak | 12 (20%) | 11 | 0 |
| race | 5 (8%) | 2 | 0 |
| heisenbug | 26 (43%) | 30 | 0 |

Same tier as today: 56/60 (93%).

## Off-by-one (2)

Jira 5.4 [14188c 6109q 3f 0s 3018p], GitHub Issues 5.1 [0c 108q 0f 0s 1008p]

## Null pointer exception (15)

Bugzilla 3.9 [1278c 693q 12f 869s 499p], GitLab Issues 3.0* [0c 0q 0f 0s 32p], Redmine 2.8 [1283c 2240q 8f 0s 50p], Bitbucket Issues 2.6 [2624c 8535q 0f 0s 3p], Mantis Bug Tracker 2.5 [421c 0q 8f 1812s 2p], Azure Boards 2.4 [0c 31525q 0f 0s 270p], Pivotal Tracker 2.3 [0c 66q 0f 0s 0p], Team Foundation Server 2.3 [0c 22306q 0f 0s 0p], SourceForge trackers 2.3 [0c 0q 0f 0s 0p], Remedy 2.3 [0c 0q 0f 0s 2p], YouTrack 2.2 [343c 377q 3f 17s 69p], FogBugz 2.2 [201c 174q 0f 0s 24p], Launchpad Bugs 2.1 [754c 137q 1f 0s 1p], Gitea Issues 2.1 [0c 197q 22f 0s 7p], Trac 2.0 [4341c 872q 14f 0s 0p]

## Memory leak (12)

Request Tracker 2.0 [335c 46q 0f 0s 0p], VersionOne 1.9 [0c 158q 0f 0s 0p], IBM ClearQuest 1.7 [0c 94q 0f 0s 0p], Assembla 1.6 [106c 137q 0f 0s 1p], CodePlex 1.6 [237c 197q 0f 0s 11p], Rational Team Concert 1.5 [0c 190q 0f 0s 0p], Tuleap 1.4 [198c 198q 0f 0s 0p], Polarion 1.4 [0c 92q 0f 0s 2p], Unfuddle 1.2 [0c 36q 0f 0s 1p], Linear 1.1 [0c 0q 3f 0s 104p], Axosoft OnTime 0.8 [0c 55q 2f 0s 0p], git-bug 0.5 [0c 0q 11f 10893s 0p]

## Race condition (5)

Debbugs 2.0 [0c 0q 1f 0s 54p], ChiliProject 1.7 [0c 16q 0f 0s 0p], Phabricator Maniphest 1.6 [0c 13q 0f 0s 1p], Google Issue Tracker 1.5 [0c 0q 0f 0s 70p], Phorge 1.3 [0c 1q 0f 0s 24p]

## Heisenbug (26)

Google Code Issues 1.7 [0c 0q 0f 0s 0p], BugNet 1.6 [0c 0q 0f 0s 0p], Gitee issues 1.6 [0c 0q 0f 0s 0p], Flyspray 1.6 [0c 0q 6f 385s 0p], Zoho BugTracker 1.6 [0c 0q 0f 0s 0p], Rally 1.6 [0c 0q 1f 0s 0p], codebeamer 1.4 [0c 0q 0f 0s 0p], GNATS 1.4 [74c 0q 5f 0s 0p], Savannah 1.4 [0c 0q 0f 0s 12p], BugHerd 1.3 [0c 0q 0f 0s 3p], Roundup 1.3 [0c 0q 9f 0s 0p], todo.sr.ht 1.1 [0c 0q 1f 0s 4p], Hansoft 1.1 [0c 0q 0f 0s 0p], Codebase 1.1 [0c 0q 0f 0s 0p], ditz 1.0 [0c 0q 1f 0s 0p], Sun Bug Database 0.9 [0c 0q 0f 0s 0p], Pagure 0.9 [0c 0q 5f 0s 16p], Apache Allura 0.9 [285c 0q 0f 0s 0p], Bugs Everywhere 0.8 [0c 0q 1f 0s 0p], Scarab 0.8 [0c 0q 0f 0s 0p], Forgejo issues 0.8 [0c 0q 0f 0s 12p], Shortcut 0.8 [0c 0q 2f 0s 0p], Eventum 0.8 [0c 0q 0f 0s 0p], Fossil ticket system 0.6 [0c 0q 0f 0s 0p], Monorail 0.6 [0c 0q 0f 0s 0p], Lighthouse 0.5 [0c 0q 6f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

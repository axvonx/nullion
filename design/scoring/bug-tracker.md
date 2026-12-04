# Scoring: bug-tracker (Name a bug tracker)

60 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 15 (25%) | 15 | 0 |
| leak | 13 (22%) | 14 | 0 |
| race | 2 (3%) | 1 | 0 |
| heisenbug | 28 (47%) | 28 | 0 |

Same tier as today: 57/60 (95%).

## Off-by-one (2)

Jira 5.4 [14188c 6109q 3f 0s], GitHub Issues 5.1 [0c 108q 0f 0s]

## Null pointer exception (15)

Bugzilla 3.9 [1278c 693q 12f 869s], GitLab Issues 3.0* [0c 0q 0f 0s], Redmine 2.8 [1283c 2240q 8f 0s], Bitbucket Issues 2.6 [2624c 8535q 0f 0s], Mantis Bug Tracker 2.5 [421c 0q 8f 1812s], Azure Boards 2.4 [0c 31525q 0f 0s], Pivotal Tracker 2.3 [0c 66q 0f 0s], Team Foundation Server 2.3 [0c 22306q 0f 0s], SourceForge trackers 2.3 [0c 0q 0f 0s], Remedy 2.3 [0c 0q 0f 0s], YouTrack 2.2 [343c 377q 3f 17s], FogBugz 2.2 [201c 174q 0f 0s], Launchpad Bugs 2.1 [754c 137q 1f 0s], Gitea Issues 2.1 [0c 197q 22f 0s], Trac 2.0 [4341c 872q 14f 0s]

## Memory leak (13)

Request Tracker 2.0 [335c 46q 0f 0s], VersionOne 1.9 [0c 158q 0f 0s], IBM ClearQuest 1.7 [0c 94q 0f 0s], Assembla 1.6 [106c 137q 0f 0s], CodePlex 1.6 [237c 197q 0f 0s], Rational Team Concert 1.5 [0c 190q 0f 0s], Tuleap 1.4 [198c 198q 0f 0s], Polarion 1.4 [0c 92q 0f 0s], Unfuddle 1.2 [0c 36q 0f 0s], Codebase 1.1 [0c 154q 0f 0s], Axosoft OnTime 0.8 [0c 55q 2f 0s], Shortcut 0.8 [0c 3993q 2f 0s], git-bug 0.5 [0c 0q 11f 10893s]

## Race condition (2)

ChiliProject 1.7 [0c 16q 0f 0s], Phabricator Maniphest 1.6 [0c 13q 0f 0s]

## Heisenbug (28)

Debbugs 2.0 [0c 0q 1f 0s], Google Code Issues 1.7 [0c 0q 0f 0s], BugNet 1.6 [0c 0q 0f 0s], Gitee issues 1.6 [0c 0q 0f 0s], Flyspray 1.6 [0c 0q 6f 385s], Zoho BugTracker 1.6 [0c 0q 0f 0s], Rally 1.6 [0c 0q 1f 0s], Google Issue Tracker 1.5 [0c 0q 0f 0s], codebeamer 1.4 [0c 0q 0f 0s], GNATS 1.4 [74c 0q 5f 0s], Savannah 1.4 [0c 0q 0f 0s], BugHerd 1.3 [0c 0q 0f 0s], Roundup 1.3 [0c 0q 9f 0s], Phorge 1.3 [0c 1q 0f 0s], todo.sr.ht 1.1 [0c 0q 1f 0s], Linear 1.1 [0c 0q 3f 0s], Hansoft 1.1 [0c 0q 0f 0s], ditz 1.0 [0c 0q 1f 0s], Sun Bug Database 0.9 [0c 0q 0f 0s], Pagure 0.9 [0c 0q 5f 0s], Apache Allura 0.9 [285c 0q 0f 0s], Bugs Everywhere 0.8 [0c 0q 1f 0s], Scarab 0.8 [0c 0q 0f 0s], Forgejo issues 0.8 [0c 0q 0f 0s], Eventum 0.8 [0c 0q 0f 0s], Fossil ticket system 0.6 [0c 0q 0f 0s], Monorail 0.6 [0c 0q 0f 0s], Lighthouse 0.5 [0c 0q 6f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

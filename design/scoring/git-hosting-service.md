# Scoring: git-hosting-service (Name a git hosting service)

57 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (4%) | 2 | 0 |
| npe | 8 (14%) | 7 | 0 |
| leak | 22 (39%) | 22 | 0 |
| race | 3 (5%) | 4 | 0 |
| heisenbug | 22 (39%) | 22 | 0 |

Same tier as today: 55/57 (96%).

## Off-by-one (2)

GitHub 6.5 [0c 58846q 4f 0s], GitLab 5.2 [0c 18940q 6f 0s]

## Null pointer exception (8)

Bitbucket 4.0 [0c 8577q 0f 0s], GitLab CE 2.5 [0c 353q 0f 0s], GitHub Enterprise 2.2 [0c 241q 0f 0s], Azure Repos 2.1 [0c 408q 0f 0s], SourceForge 2.0* [2988c 222q 0f 0s], Gitea 1.9 [3706c 197q 22f 59356s]^, Gogs 1.2 [759c 116q 11f 48015s]^, Forgejo 0.7 [5379c 0q 19f 0s]

## Memory leak (22)

Azure DevOps Server 1.8 [1721c 22306q 0f 0s], AWS CodeCommit 1.8 [0c 580q 0f 0s], GitLab EE 1.8 [0c 52q 0f 0s], Codeberg 1.7 [3237c 0q 0f 0s], Gerrit 1.6 [1455c 2066q 4f 0s], Bitbucket Server 1.6 [0c 813q 0f 0s], Launchpad 1.5 [754c 137q 1f 0s], Phabricator 1.4 [7197c 499q 3f 0s], CodePlex 1.4 [237c 197q 0f 0s], Assembla 1.4 [106c 137q 0f 0s], Google Code 1.3 [0c 365q 0f 0s], RhodeCode 1.3 [136c 45q 0f 0s], Gitorious 1.0 [124c 95q 0f 0s], Tuleap 1.0 [198c 198q 0f 0s], Unfuddle 0.9 [0c 36q 0f 0s], Codebase 0.8 [0c 154q 0f 0s], Gitblit 0.8 [0c 116q 2f 0s], Gitolite 0.8 [0c 780q 22f 8599s], Review Board 0.8 [80c 176q 1f 0s], Gitosis 0.7 [0c 202q 0f 0s], SCM-Manager 0.5 [0c 43q 1f 0s], git-daemon 0.3 [0c 37q 0f 0s]

## Race condition (3)

GitBucket 1.1 [0c 29q 2f 0s], ProjectLocker 0.5 [0c 12q 0f 0s], Kallithea 0.5 [97c 21q 2f 0s]

## Heisenbug (22)

Gitee 1.7 [757c 0q 0f 0s], Coding.net 1.3 [0c 0q 0f 0s], Beanstalk 1.3 [0c 0q 0f 0s], Savannah 1.3 [0c 0q 0f 0s], SourceHut 1.2 [0c 0q 1f 0s], Google Cloud Source Repositories 1.2 [0c 0q 0f 0s], JetBrains Space 1.2 [0c 8q 1f 0s], Pagure 0.9 [0c 0q 5f 0s], repo.or.cz 0.9 [0c 0q 0f 0s], GitHub AE 0.8 [0c 0q 0f 0s], CollabNet TeamForge 0.8 [178c 9q 0f 0s], Perforce Helix TeamHub 0.8 [0c 0q 0f 0s], Girocco 0.8 [0c 0q 0f 0s], Phorge 0.8 [0c 1q 0f 0s], OneDev 0.7 [0c 0q 2f 0s], Radicle 0.7 [0c 0q 6f 0s], Alioth 0.7 [0c 0q 2f 0s], Perforce Git Fusion 0.6 [0c 0q 0f 0s], FusionForge 0.5 [0c 0q 2f 0s], Apache Allura 0.4 [285c 0q 0f 0s], Soft Serve 0.4 [0c 0q 7f 0s], Kiln 0.4 [0c 0q 6f 0s]

## Recency: lifted one tier by a rise in the last two years

- Forgejo: Memory leak -> Null pointer exception — hn "forgejo": 361 in the two years to 2024-12, 1,838 since (1,347 of them in the last 12 months), by 220 people before and 1,049 since in 588 threads; wiki Forgejo: no recorded readers in 2024-11 under this or a former title, 5,379 a month now
- Codeberg: Race condition -> Memory leak — hn "codeberg": 912 in the two years to 2024-12, 3,558 since (2,703 of them in the last 12 months), by 546 people before and 1,896 since in 1,604 threads; wiki Codeberg: 1,549 readers a month in 2024-11, 3,237 now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

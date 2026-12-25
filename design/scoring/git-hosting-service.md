# Scoring: git-hosting-service (Name a git hosting service)

118 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 12 (10%) | 12 | 0 |
| leak | 30 (25%) | 30 | 0 |
| race | 15 (13%) | 15 | 0 |
| heisenbug | 59 (50%) | 59 | 0 |

Same tier as today: 118/118 (100%).

## Off-by-one (2)

GitHub 6.5 [0c 58846q 4f 0s 68997p], GitLab 5.2 [0c 18940q 6f 0s 3568p]

## Null pointer exception (12)

Bitbucket 4.0 [0c 8577q 1f 0s 541p], GitLab CE 2.5 [0c 353q 0f 0s 25p], Hugging Face 2.3 [0c 900q 0f 0s 2327p], Azure DevOps 2.2 [0c 31525q 0f 0s 270p], GitHub Enterprise 2.2 [0c 241q 0f 0s 173p], Azure Repos 2.1 [0c 408q 0f 0s 8p], SourceForge 2.0* [2988c 222q 0f 0s 700p], Gitea 1.9 [3706c 197q 22f 59356s 783p]^, Codeberg 1.7 [3237c 0q 0f 0s 1879p], Gogs 1.2 [759c 116q 11f 48015s 110p]^, Forgejo 0.7 [5379c 0q 19f 0s 1047p], Tangled 0.5 [0c 0q 0f 0s 143p]

## Memory leak (30)

Azure DevOps Server 1.8 [1721c 22306q 0f 0s 0p], AWS CodeCommit 1.8 [0c 580q 0f 0s 27p], GitLab EE 1.8 [0c 52q 0f 0s 5p], Stash 1.7 [0c 813q 0f 0s 0p], Visual Studio Team Services 1.6 [0c 31434q 0f 0s 167p], Gerrit 1.6 [1455c 2066q 4f 0s 199p], Bitbucket Server 1.6 [0c 813q 0f 0s 6p], Launchpad 1.5 [754c 137q 1f 0s 86p], Phabricator 1.4 [7197c 499q 3f 0s 111p], CodePlex 1.4 [237c 197q 0f 0s 11p], Assembla 1.4 [106c 137q 0f 0s 1p], Google Code 1.3 [0c 365q 0f 0s 136p], RhodeCode 1.3 [136c 45q 0f 0s 1p], SourceHut 1.2 [0c 0q 1f 0s 308p], Google Cloud Source Repositories 1.2 [0c 102q 0f 0s 2p], Gitorious 1.0 [124c 95q 0f 0s 5p], kernel.org 1.0 [450c 0q 0f 0s 763p], Tuleap 1.0 [198c 198q 0f 0s 0p], git.kernel.org 1.0 [0c 0q 0f 0s 133p], Unfuddle 0.9 [0c 36q 0f 0s 1p], Gitblit 0.8 [0c 116q 2f 0s 0p], Gitolite 0.8 [0c 780q 22f 8599s 32p], Review Board 0.8 [80c 176q 1f 0s 0p], Gitosis 0.7 [0c 202q 0f 0s 2p], CollabNet 0.7 [0c 128q 0f 0s 1p], Freedesktop.org 0.7 [0c 50q 0f 0s 288p], Bonobo Git Server 0.6 [0c 128q 1f 0s 0p], SCM-Manager 0.5 [0c 43q 1f 0s 1p], java.net 0.4 [110c 0q 0f 0s 99p], git-daemon 0.3 [0c 37q 0f 0s 0p]

## Race condition (15)

Gitee 1.7 [757c 0q 0f 0s 24p], Savannah 1.3 [0c 0q 0f 0s 57p], Framagit 1.2 [0c 0q 0f 0s 20p], GitBucket 1.1 [0c 29q 2f 0s 2p], Sourceware 0.9 [0c 0q 0f 0s 72p], GitFlic 0.9 [0c 0q 0f 0s 31p], repo.or.cz 0.9 [0c 0q 0f 0s 21p], Salsa 0.8 [0c 0q 1f 0s 42p], Phorge 0.8 [0c 1q 0f 0s 24p], OneDev 0.7 [0c 0q 2f 0s 20p], KDE Invent 0.6 [0c 0q 0f 0s 34p], ProjectLocker 0.5 [0c 12q 0f 0s 0p], Kallithea 0.5 [97c 21q 2f 0s 0p], Springloops 0.5 [0c 17q 0f 0s 0p], Soft Serve 0.4 [0c 0q 7f 0s 26p]

## Heisenbug (59)

Backlog 1.4 [0c 0q 0f 0s 0p], Coding.net 1.3 [0c 0q 0f 0s 3p], Beanstalk 1.3 [0c 0q 0f 0s 0p], GitCode 1.3 [0c 0q 0f 0s 3p], GitVerse 1.2 [0c 0q 0f 0s 1p], JetBrains Space 1.2 [0c 8q 1f 0s 4p], Alibaba Cloud Codeup 1.1 [0c 0q 0f 0s 0p], OSDN 1.1 [134c 0q 0f 0s 4p], Codesion 1.1 [0c 0q 0f 0s 0p], Perforce Helix 1.1 [0c 0q 2f 0s 0p], Vervis 1.1 [0c 0q 0f 0s 0p], JihuLab 1.0* [0c 0q 0f 0s 0p], SourceForge.JP 1.0 [0c 0q 0f 0s 0p], OpenDev 1.0 [0c 0q 1f 0s 4p], Amazon CodeCatalyst 0.9 [0c 0q 0f 0s 3p], 0xacab 0.9 [0c 0q 0f 0s 3p], Disroot 0.9 [0c 0q 0f 0s 16p], Pagure 0.9 [0c 0q 5f 0s 16p], IBM Cloud Git Repos and Issue Tracking 0.9 [0c 0q 0f 0s 0p], OW2 0.8 [98c 0q 0f 0s 0p], Fedora Hosted 0.8 [0c 0q 0f 0s 0p], GitHub AE 0.8 [0c 0q 0f 0s 0p], Codebase 0.8 [0c 0q 0f 0s 0p], Huawei Cloud CodeArts Repo 0.8 [0c 0q 0f 0s 0p], tildegit 0.8 [0c 0q 0f 0s 1p], CollabNet TeamForge 0.8 [178c 9q 0f 0s 1p], Perforce Helix TeamHub 0.8 [0c 0q 0f 0s 0p], CloudForge 0.8 [112c 0q 0f 0s 1p], Girocco 0.8 [0c 0q 0f 0s 0p], GitCafe 0.7 [0c 0q 0f 0s 1p], Radicle 0.7 [0c 0q 6f 0s 0p], Alioth 0.7 [0c 0q 2f 0s 2p], SourceCraft 0.7 [0c 0q 0f 0s 0p], git.debian.org 0.7 [0c 0q 0f 0s 0p], Planio 0.7 [0c 0q 0f 0s 0p], Codehaus 0.6 [0c 0q 0f 0s 2p], GerritForge 0.6 [0c 0q 0f 0s 2p], GitGud 0.6 [0c 0q 1f 0s 10p], Perforce Git Fusion 0.6 [0c 0q 0f 0s 0p], OCI DevOps 0.6 [0c 0q 0f 0s 0p], Savane 0.6 [0c 0q 1f 0s 0p], IBM Bluemix DevOps Services 0.6 [0c 0q 0f 0s 0p], Perforce TeamHub 0.6 [0c 0q 0f 0s 0p], Mozdev.org 0.6 [0c 0q 0f 0s 2p], Gna! 0.6 [88c 0q 0f 0s 0p], BerliOS 0.6 [0c 0q 0f 0s 0p], FusionForge 0.5 [0c 0q 2f 0s 1p], Ourproject.org 0.4 [143c 0q 0f 0s 0p], Apache Allura 0.4 [285c 0q 0f 0s 0p], Gitano 0.4 [0c 0q 1f 0s 0p], Gitopia 0.4 [0c 0q 0f 0s 1p], Kiln 0.4 [0c 0q 6f 0s 0p], NotABug 0.4 [0c 0q 0f 0s 12p], git.postgresql.org 0.3 [0c 0q 0f 0s 13p], repositoryhosting.com 0.3 [0c 0q 0f 0s 0p], RocketGit 0.2 [0c 0q 0f 0s 3p], GitPrep 0.2 [0c 0q 0f 0s 0p], Oracle Visual Builder Studio 0.2 [0c 0q 0f 0s 0p], git-ssb 0.1 [0c 0q 0f 0s 2p]

## Recency: lifted one tier by a rise in the last two years

- Forgejo: Memory leak -> Null pointer exception — hn "forgejo": 361 in the two years to 2024-12, 1,830 since (1,342 of them in the last 12 months), by 220 people before and 1,047 since in 591 threads; wiki Forgejo: no recorded readers in 2024-11 under this or a former title, 5,379 a month now
- Codeberg: Memory leak -> Null pointer exception — hn "codeberg": 913 in the two years to 2024-12, 3,524 since (2,680 of them in the last 12 months), by 547 people before and 1,879 since in 1,635 threads; wiki Codeberg: 1,549 readers a month in 2024-11, 3,237 now
- Tangled: Memory leak -> Null pointer exception — hn "tangled.org": 0 in the two years to 2024-12, 307 since (272 of them in the last 12 months), by 0 people before and 143 since in 189 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

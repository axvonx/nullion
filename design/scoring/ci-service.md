# Scoring: ci-service (Name a continuous integration service)

60 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 18 (30%) | 18 | 0 |
| leak | 10 (17%) | 10 | 0 |
| race | 6 (10%) | 3 | 0 |
| heisenbug | 24 (40%) | 27 | 0 |

Same tier as today: 57/60 (95%).

## Off-by-one (2)

Jenkins 5.3 [0c 51850q 16f 26828s 26p], GitHub Actions 4.8 [0c 10388q 1f 0s 2503p]

## Null pointer exception (18)

Travis CI 4.4 [264c 4089q 0f 0s 23p], GitLab CI 4.3 [0c 8582q 0f 0s 280p], CircleCI 3.8 [537c 1883q 0f 0s 143p], Azure Pipelines 3.4 [0c 11984q 0f 0s 27p], TeamCity 2.6 [395c 6197q 3f 0s 51p], AppVeyor 2.6 [0c 356q 0f 0s 4p], Bitbucket Pipelines 2.5 [0c 1410q 0f 0s 17p], AWS CodeBuild 2.4 [0c 1450q 0f 0s 26p], Semaphore CI 2.3 [215c 32q 0f 0s 6p], Codeship 2.3 [0c 232q 0f 0s 1p], Buildkite 2.2 [0c 49q 2f 0s 94p], Bamboo 2.2 [0c 0q 0f 0s 0p], Google Cloud Build 2.1 [0c 1488q 0f 0s 5p], Cirrus CI 2.1 [0c 8q 0f 0s 11p], Snap CI 2.1 [0c 0q 0f 0s 0p], Bitrise 2.0 [0c 208q 3f 0s 21p], Buildbot 2.0 [0c 317q 19f 0s 21p], Drone 1.6 [0c 411q 4f 38986s 8p]^

## Memory leak (10)

CruiseControl 2.0 [170c 320q 0f 0s 8p], Hudson 1.9 [0c 2768q 1f 0s 0p], Codemagic 1.6 [0c 226q 0f 0s 6p], Heroku CI 1.6 [0c 81q 0f 0s 1p], Wercker 1.5 [0c 87q 0f 0s 0p], GoCD 1.5 [0c 198q 0f 0s 6p], Tekton 1.4 [0c 177q 0f 0s 18p], Argo Workflows 1.4 [0c 316q 3f 0s 30p], Xcode Cloud 1.4 [0c 87q 0f 0s 31p], Visual Studio App Center 1.4 [0c 698q 3f 0s 1p]

## Race condition (6)

Zuul 2.0 [0c 16q 0f 0s 1p], Gitea Actions 1.8 [0c 0q 0f 0s 20p], QuickBuild 1.2 [0c 15q 0f 0s 1p], buddybuild 1.2 [0c 13q 0f 0s 0p], Woodpecker CI 1.0 [0c 2q 0f 0s 39p], Forgejo Actions 0.7 [0c 0q 0f 0s 49p]

## Heisenbug (24)

Shippable 1.8 [0c 0q 0f 0s 0p], Concourse 1.8 [0c 0q 3f 0s 8p], CloudBees CI 1.6 [517c 0q 0f 0s 0p], Buddy 1.5 [0c 0q 12f 0s 0p], Prow 1.3 [0c 0q 1f 0s 0p], Harness CI 1.3 [0c 0q 0f 0s 1p], Taskcluster 1.1 [0c 0q 0f 0s 7p], Pulse 1.1 [0c 0q 3f 0s 0p], Probo 1.0 [0c 0q 0f 0s 0p], builds.sr.ht 1.0 [0c 0q 0f 0s 7p], Appcircle 1.0 [0c 0q 0f 0s 2p], Dagger 0.9 [0c 0q 0f 0s 0p], Vexor 0.9 [0c 0q 0f 0s 0p], Bitten 0.9 [0c 0q 1f 0s 0p], Hydra 0.8 [616c 0q 0f 0s 0p], Apache Continuum 0.7 [0c 0q 0f 0s 0p], Agola 0.7 [0c 0q 2f 0s 1p], Strider CI 0.6 [0c 0q 0f 0s 0p], Brigade 0.5 [0c 0q 0f 0s 0p], AnthillPro 0.5 [0c 0q 0f 0s 0p], Apache Gump 0.5 [0c 0q 0f 0s 0p], Solano CI 0.4 [0c 0q 0f 0s 0p], Nevercode 0.3 [0c 0q 0f 0s 0p], Laminar 0.3 [0c 0q 7f 363s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

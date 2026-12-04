# Scoring: ci-service (Name a continuous integration service)

60 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 18 (30%) | 18 | 0 |
| leak | 11 (18%) | 11 | 0 |
| race | 4 (7%) | 3 | 0 |
| heisenbug | 25 (42%) | 26 | 0 |

Same tier as today: 59/60 (98%).

## Off-by-one (2)

Jenkins 5.3 [0c 51850q 16f 26828s], GitHub Actions 4.8 [0c 10388q 1f 0s]

## Null pointer exception (18)

Travis CI 4.4 [264c 4089q 0f 0s], GitLab CI 4.3 [0c 8582q 0f 0s], CircleCI 3.8 [537c 1883q 0f 0s], Azure Pipelines 3.4 [0c 11984q 0f 0s], TeamCity 2.6 [395c 6197q 3f 0s], AppVeyor 2.6 [0c 356q 0f 0s], Bitbucket Pipelines 2.5 [0c 1410q 0f 0s], AWS CodeBuild 2.4 [0c 1450q 0f 0s], Semaphore CI 2.3 [215c 32q 0f 0s], Codeship 2.3 [0c 232q 0f 0s], Buildkite 2.2 [0c 49q 2f 0s], Bamboo 2.2 [0c 0q 0f 0s], Google Cloud Build 2.1 [0c 1488q 0f 0s], Cirrus CI 2.1 [0c 8q 0f 0s], Snap CI 2.1 [0c 0q 0f 0s], Bitrise 2.0 [0c 208q 3f 0s], Buildbot 2.0 [0c 317q 19f 0s], Drone 1.6 [0c 411q 4f 38986s]^

## Memory leak (11)

CruiseControl 2.0 [170c 320q 0f 0s], Hudson 1.9 [0c 2768q 1f 0s], Codemagic 1.6 [0c 226q 0f 0s], Heroku CI 1.6 [0c 81q 0f 0s], Wercker 1.5 [0c 87q 0f 0s], GoCD 1.5 [0c 198q 0f 0s], Tekton 1.4 [0c 177q 0f 0s], Argo Workflows 1.4 [0c 316q 3f 0s], Xcode Cloud 1.4 [0c 87q 0f 0s], Visual Studio App Center 1.4 [0c 698q 3f 0s], Hydra 0.8 [616c 107q 0f 0s]

## Race condition (4)

Zuul 2.0 [0c 16q 0f 0s], QuickBuild 1.2 [0c 15q 0f 0s], buddybuild 1.2 [0c 13q 0f 0s], Forgejo Actions 0.7 [0c 0q 0f 0s]

## Heisenbug (25)

Gitea Actions 1.8 [0c 0q 0f 0s], Shippable 1.8 [0c 0q 0f 0s], Concourse 1.8 [0c 0q 3f 0s], CloudBees CI 1.6 [517c 0q 0f 0s], Buddy 1.5 [0c 0q 12f 0s], Prow 1.3 [0c 0q 1f 0s], Harness CI 1.3 [0c 0q 0f 0s], Taskcluster 1.1 [0c 0q 0f 0s], Pulse 1.1 [0c 0q 3f 0s], Probo 1.0 [0c 0q 0f 0s], builds.sr.ht 1.0 [0c 0q 0f 0s], Appcircle 1.0 [0c 0q 0f 0s], Woodpecker CI 1.0 [0c 2q 0f 0s], Dagger 0.9 [0c 0q 0f 0s], Vexor 0.9 [0c 0q 0f 0s], Bitten 0.9 [0c 0q 1f 0s], Apache Continuum 0.7 [0c 0q 0f 0s], Agola 0.7 [0c 0q 2f 0s], Strider CI 0.6 [0c 0q 0f 0s], Brigade 0.5 [0c 0q 0f 0s], Apache Gump 0.5 [0c 0q 0f 0s], Tinderbox 0.5 [0c 0q 1f 0s], Solano CI 0.4 [0c 0q 0f 0s], Nevercode 0.3 [0c 0q 0f 0s], Laminar 0.3 [0c 0q 7f 363s]

## Recency: lifted one tier by a rise in the last two years

- Forgejo Actions: Heisenbug -> Race condition — hn "forgejo actions": 7 in the two years to 2024-12, 60 since (41 of them in the last 12 months), by 6 people before and 51 since in 47 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

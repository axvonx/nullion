# Scoring: ci-service (Name a continuous integration service)

125 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 21 (17%) | 21 | 0 |
| leak | 16 (13%) | 16 | 0 |
| race | 14 (11%) | 13 | 0 |
| heisenbug | 72 (58%) | 73 | 0 |

Same tier as today: 124/125 (99%).

## Off-by-one (2)

Jenkins 5.3 [0c 51850q 16f 26828s 26p], GitHub Actions 4.8 [0c 10388q 1f 0s 2503p]

## Null pointer exception (21)

Travis CI 4.4 [264c 4089q 0f 0s 23p], GitLab CI 4.3 [0c 8582q 0f 0s 280p], CircleCI 3.8 [537c 1883q 0f 0s 143p], Azure Pipelines 3.4 [0c 11984q 0f 0s 27p], Azure DevOps 3.3 [0c 31525q 0f 0s 270p], TeamCity 2.6 [395c 6197q 3f 0s 51p], AppVeyor 2.6 [36c 356q 0f 0s 4p], Bitbucket Pipelines 2.5 [0c 1410q 0f 0s 17p], AWS CodeBuild 2.4 [0c 1450q 0f 0s 26p], Azure DevOps Server 2.4 [0c 157q 0f 0s 0p], Semaphore CI 2.3 [215c 32q 0f 0s 6p], Codeship 2.3 [0c 232q 0f 0s 1p], Buildkite 2.2 [0c 49q 2f 0s 94p], Bamboo 2.2 [0c 0q 1f 0s 0p], Google Cloud Build 2.1 [0c 1488q 0f 0s 5p], Cirrus CI 2.1 [0c 8q 0f 0s 11p], Snap CI 2.1 [0c 0q 0f 0s 0p], Sail CI 2.1 [0c 0q 0f 0s 0p], Buildbot 2.0 [87c 317q 19f 0s 21p], Bitrise 2.0 [0c 208q 3f 0s 21p], Drone 1.6 [0c 411q 4f 39159s 8p]^

## Memory leak (16)

Jenkins X 2.0 [0c 83q 1f 0s 1p], CruiseControl 2.0 [170c 1397q 1f 0s 8p], Hudson 1.9 [0c 2768q 1f 0s 0p], Codemagic 1.6 [0c 226q 0f 0s 6p], Heroku CI 1.6 [0c 81q 0f 0s 1p], Wercker 1.5 [61c 87q 0f 0s 0p], GoCD 1.5 [0c 198q 0f 0s 6p], Tekton 1.4 [0c 177q 0f 0s 18p], Argo Workflows 1.4 [0c 316q 3f 0s 30p], Xcode Cloud 1.4 [0c 87q 0f 0s 31p], Visual Studio App Center 1.4 [0c 698q 3f 0s 1p], Xcode Server 1.3 [0c 190q 0f 0s 3p], LUCI 1.1 [0c 59q 1f 0s 0p], Ionic Appflow 0.9 [0c 56q 0f 0s 2p], AnthillPro 0.5 [22c 60q 0f 0s 0p], Gaia 0.4 [0c 37q 0f 0s 0p]

## Race condition (14)

Zuul 2.0 [0c 16q 0f 0s 1p], Gitea Actions 1.8 [0c 0q 0f 0s 20p], Codefresh 1.5 [0c 19q 1f 0s 2p], QuickBuild 1.2 [0c 15q 0f 0s 1p], buddybuild 1.2 [884c 13q 0f 0s 0p], OpenShift Pipelines 1.1 [0c 18q 1f 0s 1p], CruiseControl.rb 1.0 [0c 23q 0f 0s 0p], Luntbuild 1.0* [0c 10q 0f 0s 0p], Woodpecker CI 1.0 [0c 2q 6f 0s 39p], Screwdriver 0.8 [0c 10q 0f 0s 0p], PHP Censor 0.7 [0c 10q 0f 0s 0p], Forgejo Actions 0.7 [0c 0q 0f 0s 49p], OneDev 0.6 [0c 0q 2f 0s 20p], Garnix 0.6 [0c 0q 0f 0s 29p]

## Heisenbug (72)

Shippable 1.8 [0c 0q 0f 0s 0p], Harness 1.8 [0c 0q 1f 0s 1p], Concourse 1.8 [0c 0q 3f 0s 8p], Crow CI 1.7 [0c 0q 0f 0s 5p], CloudBees CI 1.6 [517c 0q 0f 0s 0p], Buddy 1.5 [0c 3q 12f 0s 0p], Prow 1.3 [0c 0q 1f 0s 0p], Harness CI 1.3 [0c 0q 0f 0s 1p], Scrutinizer CI 1.2 [0c 0q 0f 0s 0p], Continua CI 1.2 [0c 1q 0f 0s 0p], Taskcluster 1.1 [0c 0q 0f 0s 7p], Unity Build Automation 1.1 [0c 6q 0f 0s 0p], Gitee Go 1.1 [0c 0q 0f 0s 0p], Pulse 1.1 [0c 0q 3f 0s 0p], Probo 1.0 [128c 0q 0f 0s 0p], builds.sr.ht 1.0 [0c 0q 0f 0s 7p], Appcircle 1.0 [0c 0q 0f 0s 2p], IBM Cloud Continuous Delivery 1.0 [0c 0q 0f 0s 0p], Probo.CI 1.0 [0c 0q 0f 0s 0p], KernelCI 1.0 [0c 0q 0f 0s 2p], IBM Rational Team Concert 1.0 [0c 0q 0f 0s 0p], BK-CI 0.9 [0c 0q 0f 0s 0p], Dagger 0.9 [0c 0q 0f 0s 0p], Vexor 0.9 [53c 0q 0f 0s 0p], Expo Application Services 0.9 [0c 0q 0f 0s 4p], Bitten 0.9 [0c 0q 1f 0s 0p], flow.ci 0.9 [0c 0q 0f 0s 0p], Hydra 0.8 [616c 5q 0f 0s 0p], EAS Build 0.8 [0c 0q 0f 0s 5p], Vela 0.8 [0c 0q 0f 0s 0p], Launchpad build farm 0.8 [0c 0q 0f 0s 0p], JetBrains Space Automation 0.8 [0c 6q 0f 0s 0p], OCI DevOps Build 0.7 [0c 0q 0f 0s 0p], Apache Continuum 0.7 [19c 0q 0f 0s 0p], Agola 0.7 [0c 0q 2f 0s 1p], Parabuild 0.7 [0c 0q 0f 0s 0p], Evergreen 0.7 [252c 0q 0f 0s 0p], Strider CI 0.6 [0c 0q 1f 0s 0p], Earthly CI 0.6 [0c 0q 0f 0s 1p], OfBorg 0.6 [0c 0q 0f 0s 0p], Hercules CI 0.6 [0c 0q 0f 0s 0p], Brigade 0.5 [0c 0q 0f 0s 0p], dsari 0.5 [0c 0q 0f 0s 0p], Apache Gump 0.5 [0c 0q 2f 0s 0p], OCaml-CI 0.5 [0c 0q 0f 0s 1p], Alibaba Cloud Flow 0.5 [0c 0q 0f 0s 0p], OpenMake Meister 0.5 [0c 0q 0f 0s 0p], Capawesome Cloud 0.4 [0c 0q 0f 0s 0p], Solano CI 0.4 [0c 0q 0f 0s 0p], continuousphp 0.4 [0c 0q 0f 0s 0p], debci 0.4 [0c 0q 1f 0s 0p], Jaypore CI 0.4 [0c 0q 0f 0s 1p], Harbormaster 0.4 [0c 0q 0f 0s 0p], Kraken CI 0.4 [0c 0q 0f 0s 0p], ElectricCommander 0.4 [0c 0q 0f 0s 0p], BuildHive 0.4 [0c 5q 0f 0s 0p], Cuirass 0.4 [0c 0q 1f 0s 0p], Magnum CI 0.4 [0c 0q 0f 0s 0p], Nevercode 0.3 [0c 0q 0f 0s 0p], NimbleCI 0.3 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

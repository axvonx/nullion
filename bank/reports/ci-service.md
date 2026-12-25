# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: continuous integration, CI, build.

## ci-service

14 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Jenkins | 0 | 6 | 21 | 0.80 | npe | counts | off-by-one | — |
| CircleCI | 0 | 2 | 3 | 0.80 | off-by-one | judge | off-by-one | — |
| Travis CI | 0 | 15 | 22 | 0.80 | npe | counts | off-by-one | — |
| CruiseControl | 0 | 2 | 1 | 0.60 | womm | pin | race | — |
| Semaphore CI | 0 | 0 | 2 | 0.32 | leak | judge | leak | — |
| AppVeyor | 0 | 0 | 1 | 0.20 | leak | judge | leak | — |
| Hudson | 0 | 0 | 1 | 0.20 | npe | judge | npe | — |
| TeamCity ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AnthillPro | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Wercker | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Buildbot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apache Continuum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Probo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vexor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## ci-service
_Name a continuous integration service_

Works on my machine:
- [ ] Buildbot
- [ ] CruiseControl
- [ ] Wercker
- [ ] Apache Continuum
- [ ] Vexor
- [ ] other: 

Bit Flip:
- [ ] Apache Continuum
- [ ] Probo
- [ ] Vexor
- [ ] AnthillPro
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 3 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 12 |
| obvious | done | 17 |
| recall | failed | 97 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:42 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ci-service.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (AnthillPro; CruiseControl, Wercker): the owner vets them
- scripts/bank/obvious-draft/ci-service.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 14, pass B kept 14 of 31 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | 58/59 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: OpenBuildService (design/recall/ci-service-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 13/61 answers have a verified link (21%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 8 | 8 |
| Race condition | 13 | 13 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ci-service
_Name a continuous integration service_

Works on my machine:
- [ ] Buildbot
- [ ] CruiseControl
- [ ] Wercker
- [ ] Apache Continuum
- [ ] Vexor
- [ ] other: 

Bit Flip:
- [ ] Apache Continuum
- [ ] Probo
- [ ] Vexor
- [ ] AnthillPro
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 3 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 12 |
| obvious | done | 17 |
| recall | done | 11 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 22 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/ci-service.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:14 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): Abstruse CI, Codefresh, Continua CI, Earthly CI, Jaypore CI, Kraken CI, LayerCI, Screwdriver, Vela, continuousphp, Magnum CI, NimbleCI, Probo.CI, Scrutinizer CI.
- Folded into an existing answer as an alias (4): Agola CI -> Agola, Semaphore CE -> Semaphore CI, Strider CD -> Strider CI, TFS Build -> Azure Pipelines.
- Rejected to design/inbox-rejected/ci-service.md: 5.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:19 UTC (Sonnet; precision check 8/10, second sample 3/3; flagged (stayed in the Inbox): FinalBuilder (FinalBuilder is a build automation tool/scripting product, not a CI server by itself (it integrates with CI servers); build tool is out of scope.); SourceHut (SourceHut is a code forge; its CI (builds.sr.ht) counts only under its own name. Listed in CI lists, but the forge platform is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (11): Expo Application Services, Azure DevOps, Capawesome Cloud, Harness, IBM Rational Team Concert, Crow CI, OpenMake Meister, RWX, Sail CI, dsari, flow.ci.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/ci-service.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:07 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Azure DevOps Server, CDS.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ci-service.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 03:42 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): EAS Build, Evergreen, Hercules CI, Ionic Appflow, Jenkins X, KernelCI, LUCI, OneDev, Xcode Server.
- Folded into an existing answer as an alias (1): CruiseControl.NET -> CruiseControl.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ci-service.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:03 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): 0-day CI, Alibaba Cloud Flow, BK-CI, BuildHive, CKI, CODING CI, CruiseControl.rb, Cuirass, Draco.NET, ElectricCommander, Gaia, Garnix, Gitee Go, Harbormaster, IBM Cloud Continuous Delivery, JetBrains Space Automation, Kokoro, Launchpad build farm, Luntbuild, OCI DevOps Build, OCaml-CI, OfBorg, OpenShift Pipelines, PHP Censor, Parabuild, PostgreSQL Buildfarm, Radicle CI, Unity Build Automation, debci.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ci-service.md: 4.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): 0-day kernel test robot -> 0-day CI, PHPCI -> PHP Censor.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ci-service.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

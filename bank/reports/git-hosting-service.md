# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: git.

## git-hosting-service

13 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| GitHub | 50 | 18 | 1881 | 0.60 | npe | counts | off-by-one | — |
| GitLab | 5 | 6 | 17 | 0.60 | npe | counts | off-by-one | — |
| SourceForge | 2 | 0 | 3 | 0.51 | leak | judge | leak | — |
| Gitee | 0 | 0 | 5 | 0.40 | womm | pin | leak | — |
| Bitbucket | 0 | 0 | 3 | 0.31 | off-by-one | judge | off-by-one | — |
| Gitorious | 1 | 0 | 1 | 0.28 | womm | pin | race | — |
| Launchpad | 0 | 0 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Codeberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Forgejo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gitea ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tuleap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apache Allura ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GForge | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## git-hosting-service
_Name a git hosting service_

Works on my machine:
- [ ] Gitorious
- [ ] Tuleap
- [ ] Gitee
- [ ] Launchpad
- [ ] other: 

Bit Flip:
- [ ] GForge
- [ ] Apache Allura
- [ ] Tuleap
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 9 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 9 |
| obvious | done | 22 |
| recall | failed | 142 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## git-hosting-service
_Name a git hosting service_

Works on my machine:
- [ ] Gitorious
- [ ] Tuleap
- [ ] Gitee
- [ ] Launchpad
- [ ] other: 

Bit Flip:
- [ ] GForge
- [ ] Apache Allura
- [ ] Tuleap
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 9 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 9 |
| obvious | done | 22 |
| recall | failed | 47 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 02:49 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/git-hosting-service.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (GForge; Gitorious, Gitee): the owner vets them
- scripts/bank/obvious-draft/git-hosting-service.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 13, pass B kept 13 of 45 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 57/58 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Upsource (design/recall/git-hosting-service-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 33/58 answers have a verified link (57%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 58 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 2 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 8 | 8 |
| Race condition | 15 | 15 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## git-hosting-service
_Name a git hosting service_

Works on my machine:
- [ ] Gitorious
- [ ] Tuleap
- [ ] Gitee
- [ ] Launchpad
- [ ] other: 

Bit Flip:
- [ ] GForge
- [ ] Apache Allura
- [ ] Tuleap
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 9 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 9 |
| obvious | done | 22 |
| recall | done | 10 |
| dupes | done | 0 |
| links | done | 28 |
| precision | done | 23 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:10 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): GitGud (No source line names it, and I can't confirm a git hosting service by this name from memory. Unsure it exists, so not a member. Tier 'race' is not plausible for an unverified name.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

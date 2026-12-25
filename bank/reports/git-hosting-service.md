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
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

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

### 2026-12-07 02:20 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): Upsource (JetBrains Upsource is a code review and repository browsing tool; it does not host repositories (like a read-only viewer). Memory-only evidence.))

- Accepted into their suggested tiers as (auto), no source names them (8): Stash, Azure DevOps, CloudForge, Fedora Hosted, NotABug, Perforce TeamHub, RocketGit, SourceForge.JP.
- Folded into an existing answer as an alias (2): GNU Savannah -> Savannah, git.savannah.gnu.org -> Savannah.
- Rejected to design/inbox-rejected/git-hosting-service.md: 1.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 7/9; flagged (stayed in the Inbox): Mozdev.org (Mozdev.org hosts Mozilla-related projects, mainly CVS/SVN; listed on the Wikipedia comparison page but git is not its named role.); Codehaus (Codehaus hosted open-source projects mainly via SVN and later some git, but it is listed on the Wikipedia comparison page; however git hosting was not its named job and it is unsure; rejected as not a clear git host.))

- Accepted into their suggested tiers as (auto), no source names them (7): GitGud, CollabNet, Freedesktop.org, GerritForge, kernel.org, Perforce Helix, Codesion.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:15 UTC (Sonnet; precision check 8/10, second sample 1/1; flagged (stayed in the Inbox): Mozdev.org (Mozdev.org hosted Mozilla-related projects mainly with CVS/SVN; listed in comparison page but git role is not established.); Codehaus (Codehaus was a project hosting community (Subversion, later some git mirrors); listed in comparison page, but its git role is weak/uncertain. Primarily SVN/JIRA hosting. Rejecting as not clearly a git host.))

- Accepted into their suggested tiers as (auto), no source names them (9): git.debian.org, git.kernel.org, OSDN, OW2, Visual Studio Team Services, git.postgresql.org, java.net, repositoryhosting.com, Salsa.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 3.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Hugging Face, Springloops.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 2.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:13 UTC (Sonnet; its 5 unsure to Opus, which answered 3; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Codehaus, Disroot.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 2.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:28 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Alibaba Cloud Codeup, Bonobo Git Server, Framagit, Gitano, KDE Invent, OpenDev, Sourceware.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:44 UTC (Sonnet; its 19 unsure to Opus, which answered 13; precision check 9/10; flagged (stayed in the Inbox): GitTorrent (GitTorrent is a decentralized P2P protocol/prototype for distributing git repos, not a hosting service.))

- Accepted into their suggested tiers as (auto), no source names them (27): Mozdev.org, 0xacab, Amazon CodeCatalyst, Backlog, BerliOS, GitCafe, GitCode, GitFlic, GitPrep, GitVerse, Gitopia, Gna!, Huawei Cloud CodeArts Repo, IBM Bluemix DevOps Services, IBM Cloud Git Repos and Issue Tracking, JihuLab, OCI DevOps, Oracle Visual Builder Studio, Planio, SourceCraft, Tangled, Vervis, git-ssb, tildegit, Ourproject.org, Perforce, Savane.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 10.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:20 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (5): Huawei CodeArts Repo -> Huawei Cloud CodeArts Repo, JiHu GitLab -> JihuLab, OCI DevOps Code Repositories -> OCI DevOps, Gna.org -> Gna!, Perforce Software -> Perforce Helix.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/git-hosting-service.md: 1.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

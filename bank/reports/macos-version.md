# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: macOS, Mac OS, Mac OS X, OS X, System Software, Macintosh.

## macos-version

33 candidates; 16 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Tiger | 0 | 7 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| Sierra | 0 | 2 | 1 | 0.61 | leak | judge | leak | — |
| Mac OS X Server 1.0 | 0 | 1 | 1 | 0.53 | bitflip | pin | heisenbug | — |
| Panther | 0 | 10 | 0 | 0.40 | leak | counts | leak | — |
| Lion | 0 | 7 | 0 | 0.40 | npe | judge | npe | — |
| Mavericks | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| El Capitan | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Sonoma | 0 | 0 | 2 | 0.40 | npe | judge | npe | — |
| Sequoia | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Tahoe | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Golden Gate | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Jaguar | 0 | 5 | 0 | 0.34 | leak | judge | leak | — |
| Leopard | 0 | 4 | 0 | 0.31 | npe | judge | npe | — |
| Mountain Lion | 0 | 4 | 0 | 0.31 | race | judge | race | — |
| Snow Leopard | 0 | 2 | 0 | 0.21 | off-by-one | judge | off-by-one | — |
| Mac OS 9 | 0 | 2 | 0 | 0.21 | off-by-one | judge | off-by-one | — |
| Cheetah ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Puma ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yosemite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| High Sierra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mojave ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Catalina ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Big Sur ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Monterey ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ventura ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mac OS X Public Beta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System 6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| System 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Mac OS 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rhapsody ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Copland | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Gershwin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 6 |
| recall | failed | 57 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 6 |
| recall | failed | 9 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:51 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 44 -> 44 (0 added). Scope: existing.
- Head recall (probe of 55): 43 -> 43 playable. Still missed (no source names them; add by hand if they belong): Mac OS 8.5.1, Mac OS X 10.4.11, Mac OS X 10.5.8, Mac OS X 10.6.8, Mac OS X 10.7.5, Mac OS X 10.15.7, Mac OS X Server 10.4, Mac OS X Server 1.2, Mac OS X Server 10.3, Mac OS X Server 10.5, Mac OS X Server 10.6, Mac OS X Server 10.7.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 6,093 tokens in, 13,462 out; 50 s wall (memory 50s).

### Added, by tier

## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 6 |
| recall | failed | 116 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 6 |
| recall | failed | 61 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:22 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): System 2 (Classic System Software went 1.0, 2.0, 3.0, 4.0 etc.; 'System 2' is a loose reference to System 2.0 with no real evidence, only a disambiguation page for namesakes. Not a distinct named release; unsure it is named that way.))

- Accepted into their suggested tiers as (auto), no source names them (19): System 3, System 4, System 5, Mac OS X 10.6.8, Mac OS X 10.3.9, Mac OS X Developer Preview, Mac OS X 10.2.8, OS X 10.7.5, OS X 10.8.5, OS X 10.9.5, OS X 10.10.5, Mac OS X Server 1.2, macOS 10.15.7, macOS 10.14.6, macOS 10.13.6, macOS 10.12.6, Mac OS 9.2.1, System 7.1 Pro, System 7.5.3 Revision 2.
- Folded into an existing answer as an alias (19): OS X Lion Server -> Lion, OS X Mavericks Server -> Mavericks, Mac OS X Server 10.3 -> Panther, Mac OS X Server 10.2 -> Jaguar, Mac OS X Server 10.1 -> Puma, OS X Server 10.8 -> Mountain Lion, OS X Yosemite Server -> Yosemite, OS X El Capitan Server -> El Capitan, macOS Sierra Server -> Sierra, Mac OS X Server 10.0 -> Cheetah, Mac OS X 10.5 Leopard -> Leopard, Mac OS X 10.7 Lion -> Lion, Mac OS X 10.0 Cheetah -> Cheetah, Mac OS X 10.1 Puma -> Puma, Mac OS X 10.2 Jaguar -> Jaguar, Mac OS X 10.3 Panther -> Panther, Mac OS X 10.4 Tiger -> Tiger, Mac OS X 10.6 Snow Leopard -> Snow Leopard, OS X 10.8 Mountain Lion -> Mountain Lion.
- Rejected to design/inbox-rejected/macos-version.md: 3.
- Left for you in the Inbox: 23 (20 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:55 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): System 2, Mac OS X 10.0.4, Mac OS X 10.4.4, Mac OS X 10.4.7, Mac OS X 10.6.3, Mac OS X Server 1.2v3, System Software 5, System 2.1, System 3.1, System 3.2, System 3.3, System 3.4, System 4.1, System 5.0, System 5.1, System 6.0.1, System 6.0.2, System 6.0.3, System 6.0.4.
- Folded into an existing answer as an alias (27): System 7.0.1P -> System 7.0.1, System 7.1.2P -> System 7.1.2, System 7.1P -> System 7.1, System 7.1P1 -> System 7.1, System 7.1P2 -> System 7.1, System 7.1P3 -> System 7.1, System 7.1P4 -> System 7.1, System 7.1P5 -> System 7.1, System 7.1P6 -> System 7.1, System 6.0.8L -> System 6.0.8, System 7.5.3 Revision 2.1 -> System 7.5.3, macOS 10.12 Sierra -> Sierra, macOS 10.13 High Sierra -> High Sierra, macOS 10.14 Mojave -> Mojave, macOS 10.15 Catalina -> Catalina, macOS 11 Big Sur -> Big Sur, macOS 12 Monterey -> Monterey, macOS 13 Ventura -> Ventura, macOS 14 Sonoma -> Sonoma, System 1.0 -> System 1, System 1.1 -> System 1, OS X 10.10 Yosemite -> Yosemite, OS X 10.11 El Capitan -> El Capitan, Mac OS X 10.8 Mountain Lion -> Mountain Lion, Mac OS X 10.9 Mavericks -> Mavericks, macOS Ventura 13.4 -> Ventura, System 6.0 -> System 6.
- Rejected to design/inbox-rejected/macos-version.md: 2.
- Left for you in the Inbox: 14 (11 unsure, 3 titles to name, 0 clash with a tiered name).

## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 17 |
| recall | done | 23 |
| links | done | 0 |
| precision | done | 20 |
| search | done | 3 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 14/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/macos-version.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Mac OS X Server 1.0; Copland): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 33 of 544 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 40/45 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 104/116 (90%); 12 Inbox-only, 0 added to the Inbox; misses: System 2, System 7.5.4, Mac OS 8.6.1, Mac OS 8.2, Mac OS X 10.0.4, Mac OS X 10.4.4, Mac OS X 10.4.7, Mac OS X 10.6.3, Mac OS X Server 10.6, Mac OS X Server 10.4, Pink, Mac OS X Server 10.5 ... (design/recall/macos-version-probe.md) |
| link coverage | WARN | 24/78 answers have an article (0 found now) (31%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 14/20 with acceptable tier |
| answer count | PASS | 78 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | operating-system: 34/78 (44%) already score there, e.g. big sur, copland, leopard, lion, mojave (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 31 | 31 |
| Memory leak | 4 | 4 |
| Race condition | 14 | 14 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 23.

Source gaps (report only, adopting a source is the owner's call): 18 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/macos-version.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Mac OS X Server 1.0**: first: Released in March 1999, it was the first shipping Mac OS built on NeXT's Mach-based technology, two years before Cheetah, wearing the classic Platinum appearance instead of Aqua.
- **Works on my machine: Copland** (insider): The famously doomed Mac OS 8 successor that Apple cancelled in 1996 before buying NeXT; people bring it up to show they know Apple's history, though some tech-literate players may type it sincerely.

Contenders:

- Bit Flip: Mac OS X Public Beta: oddity: In September 2000 Apple sold the Mac OS X Public Beta for $29.95, so users paid to test the first public release of the Aqua interface.
- Works on my machine: Rhapsody: The unreleased NeXT-based OS that led to Mac OS X Server 1.0; Mac historians name it to show insider knowledge, but it is fairly well known.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## macos-version
_Name a macOS or classic Mac OS version_

Works on my machine:
- [ ] Copland
- [ ] Cheetah
- [ ] System 1
- [ ] Rhapsody
- [ ] Mac OS X 10.0
- [ ] other: 

Bit Flip:
- [ ] Gershwin
- [ ] Mac OS X Public Beta
- [ ] Rhapsody
- [ ] Mac OS X Server 1.0
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 40 |
| aliases | done | 17 |
| recall | done | 55 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 4 |
| report | running |  |

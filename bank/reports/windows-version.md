# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## windows-version

17 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Cairo ⚠ counts said npe | 0 | 123 | 31 | 0.80 | race | judge (override) | race | — |
| Chicago ⚠ counts said npe | 0 | 772 | 273 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Neptune ⚠ counts said npe | 0 | 50 | 45 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Windows Mobile | 0 | 27 | 9 | 0.60 | npe | counts | leak | — |
| Longhorn | 0 | 12 | 9 | 0.53 | womm | pin | race | — |
| Windows Phone 8 | 0 | 3 | 2 | 0.27 | race | judge | race | — |
| Windows Phone 7 | 0 | 5 | 0 | 0.18 | npe | judge | npe | — |
| Windows Mobile 2003 | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Windows Phone 8.1 | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Blackcomb | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Windows 10 Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows 10X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Mobile 5.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mobile 6.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mobile 6.1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mobile 6.5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Embedded Automotive | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Cairo (counts said npe, now race), Chicago (counts said npe, now heisenbug), Neptune (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## windows-version
_Name a Windows version_

Works on my machine:
- [ ] Windows 10X
- [ ] Windows Embedded Automotive
- [ ] Windows Mobile 5.0
- [ ] Longhorn
- [ ] Cairo
- [ ] other: 

Bit Flip:
- [ ] Windows Mobile 2003
- [ ] Windows Phone 8.1
- [ ] Windows Mobile 6.1
- [ ] Chicago
- [ ] Neptune
- [ ] Windows Embedded Automotive
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 16 |
| aliases | done | 10 |
| recall | failed | 69 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## windows-version
_Name a Windows version_

Works on my machine:
- [ ] Windows 10X
- [ ] Windows Embedded Automotive
- [ ] Windows Mobile 5.0
- [ ] Longhorn
- [ ] Cairo
- [ ] other: 

Bit Flip:
- [ ] Windows Mobile 2003
- [ ] Windows Phone 8.1
- [ ] Windows Mobile 6.1
- [ ] Chicago
- [ ] Neptune
- [ ] Windows Embedded Automotive
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 16 |
| aliases | done | 10 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): Windows Me, Windows 2.0, Windows 3.0, Windows NT 4.0, Windows 2000, Windows Vista, Windows 7, Windows 8, Windows 8.1, Windows NT 3.1, Windows NT 3.5, Windows NT 3.51, Windows Server 2003, Windows Server 2008, Windows Server 2008 R2, Windows Server 2012, Windows Server 2012 R2, Windows Server 2016, Windows Server 2019, Windows Server 2022, Windows Server 2025, Windows Small Business Server, Windows Home Server, Windows CE, Windows Embedded Compact, Windows XP Embedded, Windows Embedded Standard, Windows Embedded POSReady, Windows Embedded Handheld.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/windows-version.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Windows Embedded for Point of Service.
- Folded into an existing answer as an alias (1): Windows Smartphone -> Windows Mobile.
- Rejected to design/inbox-rejected/windows-version.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:21 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): Windows CE .NET (This is a version suffix on the Windows CE line, so it is a version variant of the Windows CE answer. Heisenbug is also too deep: specialists would name it at race level at most.))

- Accepted into their suggested tiers as (auto), no source names them (5): Windows RT, Windows Embedded Compact 2013, Windows Phone, Memphis, Vienna.
- Folded into an existing answer as an alias (4): Windows 98 Second Edition -> Windows 98, Windows for Workgroups 3.11 -> Windows 3.1, Windows for Workgroups 3.1 -> Windows 3.1, Windows Server 2003 R2 -> Windows Server 2003.
- Rejected to design/inbox-rejected/windows-version.md: 0.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

## windows-version
_Name a Windows version_

Works on my machine:
- [ ] Windows 10X
- [ ] Windows Embedded Automotive
- [ ] Windows Mobile 5.0
- [ ] Longhorn
- [ ] Cairo
- [ ] other: 

Bit Flip:
- [ ] Windows Mobile 2003
- [ ] Windows Phone 8.1
- [ ] Windows Mobile 6.1
- [ ] Chicago
- [ ] Neptune
- [ ] Windows Embedded Automotive
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 16 |
| aliases | done | 24 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/windows-version.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Windows Embedded Automotive; Longhorn): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 12, pass B kept 17 of 825 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | head 26/26 common and mid probe answers playable (100%); all depths 48/49 (98%); 1 Inbox-only, 0 added to the Inbox; misses: Windows Smartphone (design/recall/windows-version-probe.md) |
| link coverage | WARN | 10/53 answers have an article (0 found now) (19%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 53 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 7 | 7 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 9 | 9 |
| Race condition | 16 | 16 |
| Heisenbug | 12 | 12 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/windows-version.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Windows Embedded Automotive**: A real, released 2008 Windows variant for in-car systems that almost nobody would name unprompted.
- **Works on my machine: Longhorn**: Its mid-development reset into Windows Vista is a famous Microsoft cautionary tale that people still retell.

Contenders:

- Bit Flip: Neptune: A real, cancelled consumer Windows project from the XP era, but too obscure for most players to reach for.
- Bit Flip: Windows Mobile 6.1: A real but minor point release of a mobile line, rarely mentioned outside device-history circles.
- Bit Flip: Windows Mobile 2003: A real early Pocket PC-era version that is exotic but less striking than the embedded or cancelled picks.
- Works on my machine: Cairo: Its decade-long vaporware status and object-oriented promises make it a famous in-joke, though it is less retold than Longhorn.
- Works on my machine: Blackcomb: The cancelled successor to Longhorn with WinFS at its heart, a story known to Windows fans but less iconic.
- Works on my machine: Windows 10X: A cancelled dual-screen Windows variant that was abandoned quickly, so it is an oddity but not a well-retold story.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## windows-version
_Name a Windows version_

Works on my machine:
- [ ] Windows 10X
- [ ] Windows Embedded Automotive
- [ ] Windows Mobile 5.0
- [ ] Longhorn
- [ ] Cairo
- [ ] other: 

Bit Flip:
- [ ] Windows Mobile 2003
- [ ] Windows Phone 8.1
- [ ] Windows Mobile 6.1
- [ ] Chicago
- [ ] Neptune
- [ ] Windows Embedded Automotive
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 1 |
| filter | done | 18 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 16 |
| aliases | done | 24 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 14 |
| search | done | 0 |
| report | running |  |

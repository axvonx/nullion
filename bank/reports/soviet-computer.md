# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Soviet, USSR, Eastern Bloc, East Germany, Czechoslovakia, Bulgaria, Poland, Romania, Hungary, computer.

## soviet-computer

66 candidates; 49 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| M-1 ⚠ counts said npe | 1 | 18 | 446 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Specialist ⚠ counts said npe | 0 | 47 | 454 | 0.80 | race | judge (override) | race | — |
| ATM ⚠ counts said npe | 1 | 58 | 61 | 0.68 | heisenbug | judge (override) | heisenbug | — |
| MIR | 0 | 9 | 70 | 0.60 | npe | counts | leak | — |
| M-2 ⚠ counts said leak | 0 | 0 | 363 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Pentagon | 0 | 3 | 19 | 0.39 | leak | counts | race | — |
| Ural | 0 | 3 | 2 | 0.26 | leak | judge | leak | — |
| MAŤO | 0 | 1 | 4 | 0.20 | heisenbug | judge | heisenbug | — |
| Videoton TV-Computer | 0 | 1 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| M-20 | 0 | 0 | 11 | 0.17 | heisenbug | counts | race | — |
| BESM | 0 | 2 | 0 | 0.15 | off-by-one | judge | off-by-one | — |
| Kronos | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| MESM | 0 | 1 | 1 | 0.14 | bitflip | pin | heisenbug | — |
| Strela | 0 | 1 | 1 | 0.14 | race | judge | race | — |
| ES EVM | 0 | 1 | 0 | 0.09 | off-by-one | judge | off-by-one | — |
| Elbrus | 0 | 1 | 0 | 0.09 | npe | judge | npe | — |
| SM EVM | 0 | 1 | 0 | 0.09 | npe | judge | npe | — |
| Setun | 0 | 1 | 0 | 0.09 | womm | pin | npe | — |
| HRS-100 | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| Hobbit | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| Agat | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Aragats ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Besta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Corvette ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DVK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dubna 48K ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ES PEVM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronika BK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Elektronika 60 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Elektronika MS 1504 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iskra-1030 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Juku E5101 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micro-80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Minsk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nairi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orion-128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PS-2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radio-86RK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Razdan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SM-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| UKNC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UT-88 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uzel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vector-06C ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Didaktik ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IQ 151 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMD 85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pravetz ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Pravetz 82 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| IMKO-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HC-85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robotron ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Robotron KC 87 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KC 85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robotron Z1013 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robotron K 1820 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robotron K 1840 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A 5120 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EC 1834 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC 1715 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| P8000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LC80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mera-Elzab Meritum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ATM (counts said npe, now heisenbug), M-1 (counts said npe, now heisenbug), M-2 (counts said leak, now heisenbug), Specialist (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## soviet-computer
_Name a Soviet or Eastern Bloc computer_

Works on my machine:
- [ ] Setun
- [ ] Pentagon
- [ ] Elbrus
- [ ] Strela
- [ ] MESM
- [ ] Robotron
- [ ] ES EVM
- [ ] other: 

Bit Flip:
- [ ] Dubna 48K
- [ ] PS-2000
- [ ] Setun-70
- [ ] Juku E5101
- [ ] Besta
- [ ] M-1
- [ ] MESM
- [ ] Setun
- [ ] Robotron
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 0 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 11 |
| recall | failed | 67 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## soviet-computer
_Name a Soviet or Eastern Bloc computer_

Works on my machine:
- [ ] Setun
- [ ] Pentagon
- [ ] Elbrus
- [ ] Strela
- [ ] MESM
- [ ] Robotron
- [ ] ES EVM
- [ ] other: 

Bit Flip:
- [ ] Dubna 48K
- [ ] PS-2000
- [ ] Setun-70
- [ ] Juku E5101
- [ ] Besta
- [ ] M-1
- [ ] MESM
- [ ] Setun
- [ ] Robotron
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 0 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 11 |
| recall | failed | 19 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:21 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/soviet-computer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (MESM; Setun): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 76, pass B kept 67 of 1430 harvested lines |
| obvious coverage | PASS | 21/21 obvious answers accepted; skipped: SM-4 (its names match 2 different answers) |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 49/71 (69%); 22 Inbox-only, 0 added to the Inbox; misses: Dnepr, ES-1060, Kiev, Promin, Mikrosha, Apogey BK-01, Partner 01.01, Lviv PS-01, KC 85/4, Poly-Computer 880, Tesla Ondra, Odra ... (design/recall/soviet-computer-probe.md) |
| link coverage | PASS | 65/70 answers have an article (65 found now) (93%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 70 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 9 | 9 |
| Race condition | 19 | 19 |
| Heisenbug | 28 | 28 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 22.

Source gaps (report only, adopting a source is the owner's call): 23 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/soviet-computer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: MESM**: first: MESM, built by Sergei Lebedev's team in Kyiv and operational in 1950-51, was the first stored-program electronic computer in the USSR and in continental Europe.
- **Works on my machine: Setun** (insider): The Moscow State University balanced-ternary computer of 1958, the field's go-to deep cut for 'a computer that wasn't binary', which clever players name to show they know ternary computing.

Contenders:

- Bit Flip: MIR: oddity: Glushkov's MIR-1 (1965) ran a high-level language, ALMIR-65, directly through its microprogrammed hardware rather than through a compiler.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## soviet-computer
_Name a Soviet or Eastern Bloc computer_

Works on my machine:
- [ ] Setun
- [ ] Pentagon
- [ ] Elbrus
- [ ] Strela
- [ ] MESM
- [ ] Robotron
- [ ] ES EVM
- [ ] other: 

Bit Flip:
- [ ] Dubna 48K
- [ ] PS-2000
- [ ] Setun-70
- [ ] Juku E5101
- [ ] Besta
- [ ] M-1
- [ ] MESM
- [ ] Setun
- [ ] Robotron
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 0 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 11 |
| recall | done | 9 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (20): Dnepr, ES-1060, Kiev, Promin, Mikrosha, Apogey BK-01, Partner 01.01, Poly-Computer 880, Tesla Ondra, Odra, Elwro 800 Junior, Mazovia, Tesla PMD 80, SAPI-1, K-202, Primo, Pravetz 8M, TIM-S, HT-1080Z, Scorpion ZS-256.
- Folded into an existing answer as an alias (1): Robotron KC 85/4 -> KC 85.
- Rejected to design/inbox-rejected/soviet-computer.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:26 UTC (Sonnet; its 12 unsure to Opus, which answered 11; precision check 9/10; flagged (rejected): Yerevan (The ES EVM page hit and the city article do not show a computer of this name; likely a production site, and I am unsure any such model exists.))

- Accepted into their suggested tiers as (auto), no source names them (82): Lviv PS-01, 5E26, AC1, AKAT-1, Aircomp-16, Argon-16, BIC A5105, Baltic, CIFA-1, CIP-03, Cellatron SER 2, Consul 2717, Coral 4011, D4a, DACICC-1, DVK-3, EMG 830, EPOS, EPOS 1, EPOS 2, ES-1020, ES-1022, ES-1033, ES-1045, ES-1055, ES-1066, ES-1840, ES-1841, Elektronika 100, Elektronika 79, Elektronika 85, Elektronika D3-28, Elektronika MS 1502, Elektronika SS BIS, Elwro, Felix C-256, HC-91, Homelab, Independent I-100, Irisha, Krista, Kvorum, Leningrad, Lviv PK-01, M-40, MECIPT-1, MERA 400, MESz-1, Moskva, Neiron I9.66, Odra 1204, Okean-240, Oprema, PMI-80, PP 01, PRAE, Profi, Proper-16, Robotron 300, Robotron A 7150, SAPO, SM-1800, SM-3, TPA-1140, TPA-i, UMC-1, Videoton R-10, ZAM-41, ZRA 1, aMIC, Argon, CUM-1, Hrazdan, Iskra, KVM-1, Microsha, PS-3000, Radon, SVS, Sneg, UM, Vesna.
- Folded into an existing answer as an alias (5): Elektronika BK -> Electronika BK, Promina -> Promin, Ryad -> ES EVM, Baltika -> Baltic, Lviv PC-01 -> Lviv PK-01.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/soviet-computer.md: 5.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Elektronika.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/soviet-computer.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

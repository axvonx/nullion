# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computer, microcomputer, kit.

## personal-computer-1970s

61 candidates; 53 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Sphere 1 ⚠ counts said npe | 0 | 98 | 972 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| North Star Horizon ⚠ counts said npe | 0 | 141 | 3532 | 0.80 | race | judge (override) | race | — |
| Interact Home Computer ⚠ counts said npe | 4 | 8341 | 19901 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Transam Triton ⚠ counts said leak | 0 | 3 | 115 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Apple II | 0 | 7 | 2 | 0.24 | off-by-one | judge | off-by-one | — |
| Exidy Sorcerer | 0 | 5 | 2 | 0.22 | race | judge | race | — |
| Q1 | 1 | 0 | 20 | 0.18 | heisenbug | counts | heisenbug | — |
| Altair 8800 | 0 | 2 | 1 | 0.14 | off-by-one | judge | off-by-one | — |
| KIM-1 | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| MCM/70 | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| VideoBrain Family Computer | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Apple I ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Commodore PET ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| TRS-80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| IMSAI 8080 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sol-20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Atari 800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cromemco Z-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cromemco Z-2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sharp MZ-80K ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sinclair MK14 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kenbak-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Acorn System 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ohio Scientific Challenger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heathkit H8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heathkit H11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Compucolor II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mark-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SWTPC 6800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nascom 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elektor Junior Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tangerine Microtan 65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AIM-65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SYM-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COSMAC VIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COSMAC Elf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ELF II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quest SuperELF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compukit UK101 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Explorer/85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Research Machines 380Z ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ITT 2020 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MEK6800D2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micral N | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| EDUC-8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCELBI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Micro 440 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Newbear 77-68 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telmac 1800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RGS-008 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PSI Comp 80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elektor TV Games Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MYCRO-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TK-80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APF Imagination Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nascom 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Digital Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel SDK-85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ABC 80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zenith Z-89 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRS-80 Model II ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Transam Triton (counts said leak, now heisenbug), Sphere 1 (counts said npe, now heisenbug), North Star Horizon (counts said npe, now race), Interact Home Computer (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: TRS-80 Model II (Released 1979 but aimed at business and is a separate machine from TRS-80 (Model I). The scope only folds Apple II Plus into its base; Model II is a business machine and is borderline. Not a clear member, so reject.).

## Pipeline report

Generated 2026-12-06 08:42 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/personal-computer-1970s.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Micral N; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/personal-computer-1970s.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 62, pass B kept 55 of 1385 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | head 11/11 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 46/61 (75%); 1 Inbox-only, 14 added to the Inbox; misses: Digital Group, Altair 680, Poly-88, Dyna-micro, Signetics Instructor 50, Heathkit ET-3400, Jolt, NEC PC-8001, OSI Superboard II, Hitachi Basic Master, Sord M200, Interact Model One ... (design/recall/personal-computer-1970s-probe.md) |
| link coverage | PASS | 52/60 answers have an article (52 found now) (87%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 60 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | home-computer-1980s: 8/60 (13%) already score there, e.g. altair 8800, apple i, apple ii, commodore pet, trs-80 |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 4 | 4 |
| Race condition | 19 | 19 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 16.

Source gaps (report only, adopting a source is the owner's call): 18 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/personal-computer-1970s.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Micral N**: first: The Computer History Museum recognises the 1973 Micral N as the earliest commercial non-kit personal computer based on a microprocessor.
- **Works on my machine: none**: No candidate is typed as a deliberate in-joke or shibboleth: Kenbak-1 and IMSAI 8080 are sincere textbook answers, and Mark-8, Acorn System 1 and Sol-20 are historical deep cuts without a nameable signalling reputation.

Contenders:

- Bit Flip: MCM/70: first: Micro Computer Machines' MCM/70 (Toronto, 1974) had APL built into ROM, with its own keyboard, one-line display and cassette storage, making it one of the earliest complete personal computers.
- Bit Flip: Mark-8: first: The Mark-8 was a construction project on the July 1974 cover of Radio-Electronics, six months before the Altair 8800 made the cover of Popular Electronics.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## personal-computer-1970s
_Name a personal computer from the 1970s_

Works on my machine:
- [ ] Kenbak-1
- [ ] Mark-8
- [ ] Acorn System 1
- [ ] IMSAI 8080
- [ ] Sol-20
- [ ] other: 

Bit Flip:
- [ ] Micral N
- [ ] EDUC-8
- [ ] Telmac 1800
- [ ] SCELBI
- [ ] Elektor TV Games Computer
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 37 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 30 |
| aliases | done | 11 |
| recall | done | 100 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): Intertec Superbrain (The Superbrain is a Z80 CP/M business computer released in 1979 per Intertec's history, but widely dated to 1979-1980; unsure of 1979 first sale, and marketed as a smart terminal/small business machine. Not safe to accept as a 1970s personal computer.))

- Accepted into their suggested tiers as (auto), no source names them (8): Altair 680, Poly-88, Dyna-micro, Signetics Instructor 50, NEC PC-8001, OSI Superboard II, Hitachi Basic Master, Vector 1.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/personal-computer-1970s.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:19 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (21): Q1, Heathkit ET-3400, Jolt, Sord M200, Interact Model One, Sharp MZ-40K, Intertec Superbrain, Byt-8, Compucolor 8001, DREAM 6800, Digital Group Z80 System, Elektor SC/MP, Equinox 100, Hitachi H68/TR, Intel SDK-80, Ithaca Intersystems DPS-1, Panafacom LKIT-16, Mini Scamp, Smoke Signal Chieftain, Toshiba EX-80, Xitan Alpha 1.
- Folded into an existing answer as an alias (1): Ohio Scientific Challenger 1P -> Ohio Scientific Challenger.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/personal-computer-1970s.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

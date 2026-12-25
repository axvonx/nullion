# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Digital Equipment, DEC, PDP, VAX.

## dec-computer

21 candidates; 10 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| VAX | 6 | 152 | 27 | 0.60 | npe | counts | off-by-one | — |
| PDP-11 ⚠ counts said leak | 0 | 42 | 0 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| PDP-8 ⚠ counts said leak | 0 | 10 | 1 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| PDP-10 | 0 | 7 | 0 | 0.35 | womm | pin | off-by-one | — |
| DEC 3000 AXP | 1 | 1 | 0 | 0.32 | leak | judge | leak | — |
| AlphaServer | 0 | 3 | 0 | 0.23 | npe | judge | npe | — |
| DECstation | 1 | 0 | 0 | 0.20 | npe | judge | npe | — |
| LSI-11 | 0 | 2 | 0 | 0.18 | race | judge | race | — |
| MicroVAX | 0 | 2 | 0 | 0.18 | leak | judge | leak | — |
| MicroVAX 3100 | 0 | 1 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| PDP-1 | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| PDP-7 | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Rainbow 100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DECmate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MicroVAX II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jensen | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PDP-12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Professional 350 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AlphaStation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VAXstation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Multia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): PDP-11 (counts said leak, now off-by-one), PDP-8 (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## dec-computer
_Name a Digital Equipment Corporation computer_

Works on my machine:
- [ ] PDP-10
- [ ] PDP-1
- [ ] PDP-7
- [ ] VAX
- [ ] other: 

Bit Flip:
- [ ] Jensen
- [ ] Multia
- [ ] LSI-11
- [ ] MicroVAX 3100
- [ ] DECmate
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 12 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 7 |
| obvious | done | 6 |
| recall | failed | 51 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:56 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/dec-computer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Jensen; PDP-10, PDP-7, PDP-1): the owner vets them
- scripts/bank/obvious-draft/dec-computer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 21, pass B kept 9 of 166 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | 59/59 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/dec-computer-probe.md) |
| duplicates | WARN | 1 likely duplicate pairs: 'PDP-8/S' duplicates 'PDP-8' |
| link coverage | PASS | 58/58 answers have a verified link (100%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 58 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 14 | 14 |
| Race condition | 26 | 26 |
| Heisenbug | 5 | 5 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## dec-computer
_Name a Digital Equipment Corporation computer_

Works on my machine:
- [ ] PDP-10
- [ ] PDP-1
- [ ] PDP-7
- [ ] VAX
- [ ] other: 

Bit Flip:
- [ ] Jensen
- [ ] Multia
- [ ] LSI-11
- [ ] MicroVAX 3100
- [ ] DECmate
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 12 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 7 |
| obvious | done | 6 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 15 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:08 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): PDP-11/44, VAX-11/785.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:08 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (131): AlphaServer 1000A, AlphaServer 2100A, DECpc, DECpc AXP 150, LINC-8, MINC-11, MicroPDP-11/53, MicroPDP-11/73, MicroPDP-11/93, MicroVAX 2000, MicroVAX 3300, MicroVAX 3400, MicroVAX 3500, MicroVAX 3600, MicroVAX 3800, MicroVAX 3900, MicroVAX I, PDP-11/94, PDT-11/110, PDT-11/130, PDT-11/150, PRO-325, PRO-380, VAX 10000 Model 610, VAX 10000 Model 620, VAX 10000 Model 630, VAX 10000 Model 640, VAX 10000 Model 650, VAX 10000 Model 660, VAX-11/725, VAX-11/782, VAX-11/784, VAX-11/787, VAX 4000 Model 100, VAX 4000 Model 100A, VAX 4000 Model 105A, VAX 4000 Model 106A, VAX 4000 Model 108, VAX 4000 Model 200, VAX 4000 Model 300, VAX 4000 Model 400, VAX 4000 Model 500, VAX 4000 Model 500A, VAX 4000 Model 505A, VAX 4000 Model 600, VAX 4000 Model 600A, VAX 4000 Model 700A, VAX 4000 Model 705A, VAX 6210, VAX 6220, VAX 6230, VAX 6240, VAX 6310, VAX 6320, VAX 6330, VAX 6340, VAX 6350, VAX 6360, VAX 6410, VAX 6420, VAX 6430, VAX 6440, VAX 6450, VAX 6460, VAX 6510, VAX 6520, VAX 6530, VAX 6540, VAX 6550, VAX 6560, VAX 6610, VAX 6620, VAX 6630, VAX 6640, VAX 6650, VAX 6660, VAX 7000 series, VAX 7610, VAX 7620, VAX 7630, VAX 8000, VAX 8250, VAX 8300, VAX 8350, VAX 8500, VAX 8530, VAX 8550, VAX 8700, VAX 8810, VAX 8820, VAX 8830, VAX 8840, VAX 8842, VAX 9000 M110, VAX 9000 M210, VAX 9000 M310, VAX 9000 M410, VAX 9000 M420, VAX 9000 M430, VAX 9000 M440, VAX-11/751, VAX-11/788, VAXft, VAXft 110, VAXft 3000, VAXft 310, VAXft 410, VAXft 610, VAXft 612, VAXft 810, VAXmate, VAXserver, VAXserver 3100, VAXserver 3300, VAXserver 3400, VAXserver 3500, VAXserver 3600, VAXserver 3602, VAXserver 3800, VAXserver 3900, VAXstation 2000, VAXstation 3200, VAXstation 3500, VAXstation 3520, VAXstation 3540, VAXstation I, VAXstation II, VXT 2000, MicroVAX III+, MiniMINC, VAXft 520.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 13.
- Left for you in the Inbox: 22 (22 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:52 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): GAMMA-11 (GAMMA-11 was a PDP-11-based nuclear/medical imaging system integration product listed on the PDP-11 page, not a DEC computer model in its own right; it was a third-party/application system.))

- Accepted into their suggested tiers as (auto), no source names them (71): DS10, DS10L, DS20, AlphaServer ES40, Firefly, GT40, GT44, MicroVAX III, VAX 7000/10000, VAX 8000 series, VAXft Model 110, VAXft Model 310, VAXft Model 410, VAXft Model 610, VAXft Model 612, VAXft Model 810, DEC Professional, DEC Professional Series, Digital Personal Workstation, Industrial VAX 630, MicroVAX 3100 Model 10, MicroVAX 3100 Model 10e, MicroVAX 3100 Model 20, MicroVAX 3100 Model 20e, MicroVAX 3100 Model 30, MicroVAX 3100 Model 40, MicroVAX 3100 Model 80, MicroVAX 3100 Model 85, MicroVAX 3100 Model 88, MicroVAX 3100 Model 90, MicroVAX 3100 Model 95, MicroVAX 3100 Model 96, MicroVAX 3100 Model 98, VAX 7000 Model 800, VAX 9000 Model 210, VAX 9000 Model 210VP, VAX 9000 Model 310, VAX 9000 Model 410, VAX 9000 Model 420, VAX 9000 Model 430, VAX 9000 Model 440, VAXserver 4000 Model 200, VAXserver 4000 Model 300, VAXserver 6000 Model 210, VAXserver 6000 Model 220, VAXserver 6000 Model 310, VAXserver 6000 Model 320, VAXserver 6000 Model 410, VAXserver 6000 Model 420, VAXserver 6000 Model 510, VAXserver 6000 Model 520, VAXserver 9000 Model 110, VAXstation 3100 Model 40, VAXstation 3100 Model 48, VAXstation 3100 Model 76, VAXstation 3100 Model 30, VAXstation 3100 Model 38, VAXstation 4000 Model 60, VAXstation 4000 Model 90, VAXstation 4000 Model 90A, VAXstation 4000 Model 96, VAXstation 4000 Model 30, VAXstation 4000 VLC, VAXstation II/GPX, AlphaStation 250, AlphaServer 300, AlphaStation 400, AlphaServer 4000, AlphaServer 4100, VAX 6000-600, VAX 8400.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 43.
- Left for you in the Inbox: 61 (61 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): PDP-16, VAX-11/700 series, AlphaServer 2000, VAXstation 3100 M30, VAXstation 3100 M38, AlphaStation 4/166, AlphaStation 4/233, AlphaStation 4/266, AlphaStation 4/275, AlphaStation 5/250, AlphaStation 5/300, AlphaStation 5/333, AlphaStation 5/350, AlphaStation 5/375, AlphaStation 5/400, AlphaStation 5/440, AlphaStation 5/466, AlphaStation 5/500, AlphaStation 5/533, AlphaStation 5/600, DEC Firefly, DEC Multia, Digital HiNote, PDP-11/73, PDP-14, VAX 6000.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 4.
- Left for you in the Inbox: 39 (39 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:53 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): GAMMA-11 (GAMMA-11 was a PDP-11-based nuclear medicine imaging system/software package rather than a distinct DEC computer model; it is listed on the PDP-11 page as a product built on it, so it is not a separate machine.))

- Accepted into their suggested tiers as (auto), no source names them (10): LINC, Digital Server 3300/3305, Digital Server 5300/5305, Digital Server 7300/7305/7310, Itsy Pocket Computer, VAX 7000 and VAX 10000, VAX 8500 and VAX 8550, VAXstation 3200/3500, DEC 2100, DEC 7000 AXP; DEC 10000 AXP.
- Folded into an existing answer as an alias (11): DECpro -> Professional 350, 630QE -> MicroVAX II, VAX 6000 Model 2x0 -> VAX 6000, VAX 6000 Model 3x0 -> VAX 6000, VAX 6000 Model 4x0 -> VAX 6000, VAX 6000 Model 5x0 -> VAX 6000, VAX 6000 Model 6x0 -> VAX 6000, VAX 8810/8820/8830/8840 -> VAX 8800, VAXserver 3100 KA41-B -> VAXserver 3100, VAXserver 3100 KA41-E -> VAXserver 3100, VS60S -> VAXstation.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 12.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 04:42 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (115): VAX 7000 Model 700, VAXserver 9000 Model 310/310VP, VAXserver 9000 Model 320/320VP, VAXserver 9000 Model 330/330VP, VAXserver 9000 Model 340/340VP, AXPvme 100, AXPvme 160, AXPvme 166, AXPvme 230, AXPvme 64, AXPvme 64LC, Alpha VME 4/224, Alpha VME 4/288, Alpha VME 5/352, Alpha VME 5/480, AlphaServer 1000, AlphaServer 1200, AlphaServer 200, AlphaServer 2000A, AlphaServer 2100, AlphaServer 400, AlphaServer 800, AlphaServer 8000, AlphaServer 8200, AlphaStation 1200, AlphaStation 600A 5/500, DEC 10000 AXP, DEC 3000 AXP Model 800S, DEC Multia VX40, DECSYSTEM-2020, DECmate II, DECstation 210, DECstation 212, DECstation 212LP, DECstation 220, DECstation 316, DECstation 316+, DECstation 320, DECstation 320+, DECpc 320sx, DECpc 325c, DECpc 333c, DECpc 420sx, DECpc 425c, DECpc 433T, DECpc 433W, DECpc 450dx2, DECstation 5000 Model 120, DECstation 5000 Model 200, DECstation 5000 Model 240, DECstation 5000 Model 260, DECstation 5000/125, DECstation 5000/20, DECsystem 3100, DECsystem 5000, DECsystem 5000 Model 200, DECsystem 5000 Model 240, DECsystem 5000 Model 260, DECsystem 5500, DECsystem 5810, DECsystem 5820, DECsystem 5830, DECsystem 5840, DECsystem 5900, DECsystem 5900/260, Digital Server 3300, Digital Server 3305, Digital Server 5300, Digital Server 5305, Digital Server 7300, Digital Server 7305, Digital Server 7310, LSI-11/23, MicroPDP-11/23, MicroPDP-11/83, Multia VX40, PDP-11/04, PDP-11/05, PDP-11/10, PDP-11/15, PDP-11/24, PDP-11/35, PDP-11/50, PDP-11/55, PDP-11/74, PDP-11/84, PDP-11/93, PDP-14/30, PDP-15/76, PDP-16/M, Professional 325, Professional 380, Rainbow 190, VAX 10000, VAX 4, VAX 4000 Model 50, VAX 7000, VAX 7000 Model 600, VAX 8100, VAX 9000 Model 110, VAXft 110 Server, VAXft 310 Server, VAXft 410 Server, VAXft 610 Server, VAXserver 3000, VAXserver 9000 Model 310, VAXserver 9000 Model 320, VAXserver 9000 Model 330, VAXserver 9000 Model 340, VAXstation 3100, VAXstation 500, VAXstation 520, VAXstation 8000, VAXstation II/RC, rtVAX 3800.
- Folded into an existing answer as an alias (11): AlphaServer 8400 5/350 -> AlphaServer 8400, AlphaStation 250 4/266 -> AlphaStation 250, AlphaStation 400 4/166 -> AlphaStation 400, AlphaStation 600 5/266 -> AlphaStation 600, LSI-11/03 -> PDP-11/03, LSI-11/2 -> LSI-11, PDP-11/34A -> PDP-11/34, PDP-7A -> PDP-7, Rainbow 100+ -> Rainbow 100, Rainbow 100A -> Rainbow 100, Rainbow 100B -> Rainbow 100.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 6.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:08 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): AlphaStation 200 4/100, AlphaStation 200 4/233, AlphaStation 255/233, AlphaStation 500/266, DECstation 5000/120, PDP-11/23+, VAX 10000 Model 600, DECSYSTEM-2060, DECmate III.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:03 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): AlphaStation 200, DECLAB-11, DECSYSTEM-2040, DECSYSTEM-2050, DECdatasystem, DECpc 325SLC, DECpc LPv, DECpc LPx, DECsystem 5100, DECsystem 5400, DECsystem-1040, DECsystem-1050, DECsystem-1070, DECsystem-1080, DECsystem-1090, DECsystem-1091, Digital Celebris, Digital HiNote Ultra, Digital HiNote Ultra 2000, Digital HiNote Ultra II, Digital HiNote VP, Digital Network Appliance Reference Design, Digital Personal Workstation 433au, Digital Personal Workstation 500au, DEC Personal Workstation 600au, DEC Prioris, Digital Starion, DEC Venturis, DEC EduSystem, LAB-8, LAB-8/E, Lectrice, MultiTitan, PDP-8/F, PDP-8/M, Personal DECstation 5000/25, rtVAX 1000, VT78.
- Folded into an existing answer as an alias (1): DECSYSTEM-20 KL10 -> DECSYSTEM-20.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 5.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dec-computer.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

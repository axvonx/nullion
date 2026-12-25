# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computer, microcomputer, home computer.

## home-computer-1980s

55 candidates; 42 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Commodore 64 | 0 | 2 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| Apple II | 0 | 7 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| BBC Micro | 0 | 6 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| MSX | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| ZX Spectrum | 0 | 1 | 0 | 0.25 | off-by-one | judge | off-by-one | — |
| Atari ST | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Acorn Archimedes | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| TI-99/4A | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| KIM-1 | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Altair 8800 | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Commodore PET ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VIC-20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Commodore Plus/4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Acorn Electron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Acorn Atom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sinclair QL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timex Sinclair 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elwro 800 Junior | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| NEC PC-6001 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NEC PC-8801 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sharp MZ-700 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp MZ-2500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp X1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sharp X68000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple IIgs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Apple Macintosh 128K ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Pravetz 8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple I ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Commodore 128 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Atari 400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Atari 800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Amiga 500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Cambridge Z88 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEC PC-88VA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp MZ-2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dragon 32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Oric-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Enterprise 64 | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Jupiter Ace | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Sinclair ZX81 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sinclair ZX80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amstrad CPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sord M5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mattel Aquarius ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kaypro II ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tandy 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TRS-80 Color Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TRS-80 Model I ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IBM PCjr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Osborne 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sega SC-3000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commodore 16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fujitsu FM-7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TK-2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | failed | 88 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 8 |
| precision | pending |  |
| report | pending |  |

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 546 |
| precision | pending |  |
| report | pending |  |

## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | failed | 547 |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 19:42 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/home-computer-1980s.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Elwro 800 Junior; Jupiter Ace, Enterprise 64): the owner vets them
- scripts/bank/obvious-draft/home-computer-1980s.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 54, pass B kept 28 of 627 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/home-computer-1980s-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 63/69 answers have a verified link (91%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 69 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 14 | 14 |
| Race condition | 12 | 12 |
| Heisenbug | 24 | 24 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## home-computer-1980s
_Name a home computer from the 1980s_

Works on my machine:
- [ ] Jupiter Ace
- [ ] Enterprise 64
- [ ] Sinclair QL
- [ ] Apple I
- [ ] Acorn Archimedes
- [ ] other: 

Bit Flip:
- [ ] Pravetz 8
- [ ] Elwro 800 Junior
- [ ] Sega SC-3000
- [ ] TK-2000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 175 |
| harvest | done | 31 |
| filter | done | 112 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | done | 12 |
| obvious | done | 49 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 35 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:11 UTC (Sonnet; precision check 3/6; flagged (stayed in the Inbox): Atari 130XE (A revision within the Atari 8-bit XL/XE line, analogous to excluded per-variant revision names. Wikipedia article 'Atari 8-bit computers' is the only evidence; it covers the family, not a separate entry.); NEC PC-9801 (Primarily a business-oriented Japanese PC line, not one marketed for home use, so it fails the home-oriented qualifier. Wikipedia article 'PC-98' is evidence of existence. Race-tier specialist knowledge is plausible.); Apple IIc (Apple IIc is a variant of the Apple II line; the scope says Apple II variants count under Apple II, not separately. Wikipedia article 'Apple IIc' is evidence of existence, not of a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (3): Amstrad PCW, FM Towns, Amstrad PC1512.
- Folded into an existing answer as an alias (1): Acorn Archimedes A3000 -> Acorn Archimedes.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (90): Apple IIc, Atari 130XE, Atari 600XL, Oric Atmos, CCE MC-1000, COMX 35, TRS-80 Color Computer 3, Colour Genie, DAI Personal Computer, Dick Smith VZ200, Dick Smith VZ300, Didaktik, EXL 100, Elektronika BK, Enterprise 64/128, Schneider Euro PC, Galaksija, Galeb, Genie I, Gradiente Expert, Grundy NewBrain, KC 85, KC 87, LC-80, LNW-80, Lobo MAX-80, Laser 200, Thomson MO5, Thomson MO6, Memotech MTX500, Matra Alice, Matsushita JR series, Mera-Elzab Meritum, Micro-Professor MPF-I, Micro-Professor MPF-II, MicroBee, Micro-Professor MPF-III, Mindset, Newbrain, Orao, Philips P2000, PC-6000 series, PC-8000 series, PC1512, PMD 85, Pecom 32, Pecom 64, Philips :YES, Philips VG5000, Poly-1, Powertran Cortex, Pravetz 8D, Prológica CP-400, Robotron KC 85/2, Robotron KC 87, Robotron Z1013, Samsung SPC-1000, Spectravideo SV-328, Spectravideo SVI-728, Spectravideo SVI-738, Salora Fellow, Salora Manager, Sanyo PHC-10, Sanyo PHC-20, Sanyo PHC-25, Sanyo PHC-28, Sega AI Computer, Sharp MZ series, Sinclair PC200, Sony SMC-70, TK82C, TK90X, Thomson TO7, Thomson TO8, Thomson TO9+, TRS-80 MC-10, Videoton TVC, Telmac TMC-600, Texet TX-8000, Tiki 100, Timex Computer 2048, Timex Computer 2068, Timex Computer 3256, Tomy Tutor, VTech Laser 200, Vector-06C, Video Genie, Videoton TV-Computer, IMKO-1, TIM-011.
- Folded into an existing answer as an alias (8): BBC Micro Model B -> BBC Micro, PC-8800 series -> NEC PC-8801, Pravetz -> Pravetz 8, Sinclair ZX Spectrum 128 -> ZX Spectrum, ZX Spectrum +2 -> ZX Spectrum, ZX Spectrum +2/+3 -> ZX Spectrum, ZX Spectrum 128 -> ZX Spectrum, ZX Spectrum 16K/48K -> ZX Spectrum.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 3.
- Left for you in the Inbox: 41 (41 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:13 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): CompuMate (CompuMate was a keyboard add-on for the Atari 2600 (Spectravideo), not a computer itself; not a home computer model.))

- Accepted into their suggested tiers as (auto), no source names them (28): NEC PC-9801, Amiga 2000, BK-0010, Geneve 9640, Epson HX-20, Ivel Ultra, KC 85/3, KC 85/4, SAM Coupé, Matra Alice 32/90, Philips P2000T, Panasonic JR-100, Panasonic JR-200, Timex Sinclair TS2068, VTech Laser 310, Commodore SuperPET, Compucolor, Dick Smith Super-80, Electronika BK-0010/BK-0011, Elektor TV Games Computer, Explorer/85, Heath ET-100, NEC PC-100, NEC PC-6001mkII, Radio-86RK, Texas Instruments CC-40, Triumph-Adler Alphatronic PC, VideoBrain Family Computer.
- Folded into an existing answer as an alias (5): Apple IIc Plus -> Apple II, Mattel Aquarius II -> Mattel Aquarius, Data Applications International -> DAI Personal Computer, Laser 200 Lisa Lynx -> Laser 200, TRS-80 Color Computer 1 -> TRS-80 Color Computer.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 5.
- Left for you in the Inbox: 37 (37 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (59): Elektor Junior Computer, Sord Micro Ace, Codimex CD-6809, IQ 151, Ferguson Big Board, ITT 2020, Alphatronic PC, AS-1000, Aamber Pegasus, Aster CT-80, CP-200, CP-500, Canon V-20, Canon X-07, Casio PV-7, Dynacom MX1600, Educator 64, FM-8, Hector, Hobby ZR-84, IBM JX, LZ Color 64, Lambda 8300, MAX Machine, MUPID, NE-Z80, NMS 8250, Orion-128, PV-2000, Panasonic FS-A1WSX, Philips NMS 8220, Philips NMS 8245, Philips NMS 8280, Philips VG 8230, Philips VG 8235, Philips VG 8000, Pravetz 82, Ringo R470, Spectravideo SVI-838, Sanyo PHC, Sistema 700, Specialist, Microdigital TK-3000 IIe, TK80, TK82, TK83, TK85, TK95, Thomson TO7/70, Thomson TO9, Toshiba Pasopia, Toshiba Pasopia 5, Toshiba Pasopia 7, Toshiba Pasopia IQ, Transam Triton, UKNC, UT-88, Varix VC 50, Vila Velebita.
- Folded into an existing answer as an alias (2): MSX2+ -> MSX, Sinclair ZX Spectrum +2 -> ZX Spectrum.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 5.
- Left for you in the Inbox: 54 (54 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:57 UTC (Sonnet; its 28 unsure to Opus, which answered 28; precision check 9/10; flagged (stayed in the Inbox): PCW (Evidence is only a disambiguation page. Bare 'PCW' is an abbreviation for the Amstrad PCW (a kept-style family name), but it is not a distinct machine name, so it counts as an alias/abbreviation.))

- Accepted into their suggested tiers as (auto), no source names them (36): Imagination Machine, Integral PC, Interact Model One, Ivel Z3, Panasonic JR-800, VTech CreatiVision, Cobra 1, Compucolor II, Cortex, Iskra-1030, Thomson TO16, West PC-800, GEM 1000, Link 480Z, NASCOM 3, MikroMikko, Pied Piper Communicator 1, Actrix, Canon Cat, D8000, Dimension 68000, E'Lite, Gorenje Dialog, Great Wall 0520CH, Juku E5101, Laser 128, Lola 8, MAŤO, Max-80, Micro-80, NDR Klein-Computer, Philips NMS 1205, Solution 16, Sord IS-11, Sord M23P, Zenith Eazy PC.
- Folded into an existing answer as an alias (5): Atari Mega ST -> Atari ST, Timex Sinclair 2048 -> Timex Sinclair 2068, Seltron 200 -> VTech Laser 200, TX8000 -> VTech Laser 200, Technosys -> Aamber Pegasus.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 8.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 03:35 UTC (Sonnet; its 17 unsure to Opus, which answered 17; precision check 6/10, second sample 8/10; below 90%: every accepted line reviewed (10 more, 0 more flagged); flagged (stayed in the Inbox): Atari 260ST (Variant of the Atari ST family (Atari 520ST is a listed example, but 260ST is a limited-launch revision of the ST line); treated as per-variant revision.); NEC PC-8801mkII (Per-variant revision of the NEC PC-8801 line (PC-8801 is the listed family); counts as a variant.); GEM 1000 / Charlemagne 999 (Combined slash-string of two names; GEM 1000 is the Dutch/German-market name of a Tandy-style/other machine and not a single clean answer. Listed as a pair, so not a single named machine; also obscure/unsure.); Amstrad CPC 6128 (Per-variant model of the Amstrad CPC family, which is the kept family entry; scope excludes per-variant revision names.); Amstrad CPC 664 (Per-variant model of the Amstrad CPC family (CPC 464/664/6128); scope excludes per-variant revisions and the family is already covered by Amstrad CPC.); Sharp MZ-100 (The source line describes it as a notebook/laptop with an Intel 8088, which is wrong for the MZ-100 (an 8-bit Z80 home micro from 1982); the evidence is unreliable and the answer is not verified from the source.))

- Accepted into their suggested tiers as (auto), no source names them (24): Pied Piper, TRS-80 Model 4, Atari 1200XL, Atari 65XE, BBC Master 128, BBC Master 512, BBC Master Compact, BBC Model B+, Commodore 116, Dismac D-8000, Dragon 64, Macintosh 512K, Macintosh Plus, NEC PC-6001mkIISR, NEC PC-6601, NEC PC-8801mkIISR, Prológica CP 400 Color, Sharp MZ-1200, Sharp MZ-1500, Sharp MZ-2200, Sharp MZ-800, Sharp MZ-80A, Sharp MZ-80B, Sharp MZ-80C.
- Folded into an existing answer as an alias (28): Acorn Archimedes A305 -> Acorn Archimedes, Acorn Archimedes A310 -> Acorn Archimedes, Acorn Archimedes A410/1 -> Acorn Archimedes, Acorn Archimedes A420/1 -> Acorn Archimedes, Acorn Archimedes A440 -> Acorn Archimedes, Acorn Archimedes A440/1 -> Acorn Archimedes, Amstrad CPC 472 -> Amstrad CPC, BBC Master AIV -> BBC Master, BBC Master ET -> BBC Master, BBC Master Turbo -> BBC Master, NEC PC-8801mkIIFR -> NEC PC-8801, NEC TREK -> NEC PC-6001, Olivetti Prodest PC 128 S -> BBC Master, Philips P2000C -> Philips P2000, Philips P2000M -> Philips P2000, Sharp MZ-3500 -> Sharp MZ series, Sharp MZ-5500 -> Sharp MZ series, Sharp MZ-6500 -> Sharp MZ series, TRS-80 Color Computer 2 -> TRS-80 Color Computer, Tandy 1000 HD -> Tandy 1000, Tandy 1000 SL -> Tandy 1000, Tandy 1000 SL/2 -> Tandy 1000, Tandy 1000 SX -> Tandy 1000, Tandy 1000 TL -> Tandy 1000, Tandy 1000 TL/2 -> Tandy 1000, Tandy 1000 TX -> Tandy 1000, Tandy 1000A -> Tandy 1000, Unipolbrit Komputer 2086 -> Timex Sinclair 2068.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 2.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:31 UTC (Sonnet; its 4 unsure to Opus, which answered 3; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Amstrad CPC 6128, Amstrad CPC 664, Atari 260ST, Franklin Ace 1000, Mikrosha, Oric Telestrat.
- Folded into an existing answer as an alias (2): Atari 800XE -> Atari 800, NEC PC-8801mkII -> NEC PC-8801.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:07 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Hitachi Basic Master Level 3, Olivetti Prodest PC1, Panasonic FS-A1, Primo, Sony HitBit, Tandy Model 100, Toshiba HX-10.
- Folded into an existing answer as an alias (1): Amstrad PC1640 -> Amstrad PC1512.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): Dismac D-8001 -> D8000, Dismac D-8002 -> D8000, Prológica CP 400 Color II -> Prológica CP 400 Color, Sony HitBit HB-75 -> Sony HitBit.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/home-computer-1980s.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

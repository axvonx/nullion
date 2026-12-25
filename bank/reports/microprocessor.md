# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: processor, microprocessor, CPU, chip.

## microprocessor

49 candidates; 26 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| POWER9 ⚠ counts said off-by-one | 26 | 16 | 14 | 1.00 | leak | judge (override) | leak | — |
| Zen | 8 | 8 | 19 | 0.93 | off-by-one | counts | off-by-one | — |
| Nios II ⚠ counts said off-by-one | 6 | 13 | 6 | 0.89 | leak | judge (override) | leak | — |
| MicroBlaze | 3 | 15 | 8 | 0.87 | womm | pin | leak | — |
| PACE ⚠ counts said npe | 2 | 6 | 77 | 0.81 | heisenbug | judge (override) | heisenbug | — |
| Xtensa | 4 | 5 | 9 | 0.78 | womm | pin | leak | — |
| Clipper | 0 | 11 | 1 | 0.48 | leak | counts | leak | — |
| 68000 | 0 | 10 | 1 | 0.47 | leak | counts | npe | — |
| 8086 | 2 | 7 | 0 | 0.43 | off-by-one | judge | off-by-one | — |
| i860 | 0 | 9 | 0 | 0.35 | race | judge | race | — |
| 6502 | 1 | 2 | 1 | 0.34 | off-by-one | judge | off-by-one | — |
| 80386 | 1 | 2 | 1 | 0.34 | npe | judge | npe | — |
| Z80 | 0 | 8 | 0 | 0.33 | npe | judge | npe | — |
| 6800 | 0 | 3 | 1 | 0.31 | leak | judge | leak | — |
| 8085 | 0 | 6 | 0 | 0.29 | npe | judge | npe | — |
| ARM7 | 0 | 4 | 0 | 0.24 | npe | judge | npe | — |
| UltraSPARC IIIi | 2 | 1 | 0 | 0.22 | heisenbug | judge | heisenbug | — |
| 8008 | 1 | 1 | 0 | 0.18 | leak | judge | leak | — |
| Am29000 | 0 | 2 | 0 | 0.17 | race | judge | race | — |
| Z8000 | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| ROMP | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| V60 | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| MIPS-X | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| H16 | 0 | 0 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| 6809 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| i960 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Z180 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 65816 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| H6280 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M88000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CP1610 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RCA 1802 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Signetics 2650 | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| TMS9900 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LR35902 | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Fairchild F8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National SC/MP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PPS-4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| V30MZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| V810 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WE32000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NS32000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PPS-41 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LH5801 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MCS-40 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TLCS-900 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MN10300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National 8x300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Nios II (counts said off-by-one, now leak), POWER9 (counts said off-by-one, now leak), PACE (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## microprocessor
_Name a microprocessor_

Works on my machine:
- [ ] Xtensa
- [ ] MicroBlaze
- [ ] ROMP
- [ ] T-11
- [ ] Signetics 2650
- [ ] other: 

Bit Flip:
- [ ] T11
- [ ] Fairchild F8
- [ ] LH5801
- [ ] National 8x300
- [ ] LR35902
- [ ] WE 32000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 268 |
| harvest | done | 12 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 11 |
| obvious | done | 33 |
| recall | failed | 82 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 16:55 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/microprocessor.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (LR35902; Xtensa, MicroBlaze, Signetics 2650): the owner vets them
- scripts/bank/obvious-draft/microprocessor.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 44, pass B kept 45 of 365 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/microprocessor-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 83/92 answers have a verified link (90%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 92 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 11 | 11 |
| Race condition | 19 | 19 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## microprocessor
_Name a microprocessor_

Works on my machine:
- [ ] Xtensa
- [ ] MicroBlaze
- [ ] ROMP
- [ ] T-11
- [ ] Signetics 2650
- [ ] other: 

Bit Flip:
- [ ] T11
- [ ] Fairchild F8
- [ ] LH5801
- [ ] National 8x300
- [ ] LR35902
- [ ] WE 32000
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 268 |
| harvest | done | 12 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 11 |
| obvious | done | 33 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 80 |
| precision | done | 39 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:13 UTC (Sonnet; precision check 5/6; flagged (stayed in the Inbox): iAPX 432 (Intel's iAPX 432 was a multi-chip processor set, not a single-chip CPU, so it falls outside the category's 'single-chip' requirement. The Wikipedia article is the only evidence.))

- Accepted into their suggested tiers as (auto), no source names them (5): Ricoh 2A03, Sandy Bridge, Bulldozer, Golden Cove, Firestorm.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/microprocessor.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:16 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Phenom II (Phenom II is a brand/product line of AMD processors rather than a single chip or microarchitecture (cores are Deneb, Thuban etc.); brands are Out.))

- Accepted into their suggested tiers as (auto), no source names them (194): iAPX 432, Cyrix 486SLC, 65C02, Intel 80C186, AMD Llano, ARM2, Airmont, Alder Lake, Alpha 21164, Alpha 21264, Alpha 21364, Am286, Am386, Am486, Am5x86, Am9080, Amber Lake, Apollo Lake, Arrow Lake, Banias, Barcelona, Beckton, Bellmac-8, Bobcat, Bonnell, CVAX, Cascade Lake, Cedar Mill, Cell, Coffee Lake, Comet Lake, Conroe, Cooper Lake, DEC V11, Dothan, Efficeon, Elbrus 2K, Elkhart Lake, Emerald Rapids, Emotion Engine, Excavator, FR-V, Loongson, Granite Rapids, Harris RTX2000, Hobbit, IBM Telum, IBM Telum II, IBM z10, IBM z13, IBM z14, IBM z15, IBM z196, IBM zEC12, Ice Lake, Intel 4040, Intel 80186, Itanium 2, Intel Jasper Forest, Intel Jasper Lake, AMD K5, AMD K6, AMD K7, AMD K8, Intel Kaby Lake, Intel Katmai, Intel Kittson, Intel Klamath, Intel Lunar Lake, Motorola MC14500B, Itanium 2 Madison, Itanium Merced, Intel Core 2 Merom, Intel Merom-L, Intel Meteor Lake, MicroVAX 78032, Motorola 68030, NSC800, NVAX, Nocona, Oryon, P2SC, PA-7000, PA-7100LC, PA-7200, PA-7300LC, PA-8000, PA-8200, PA-8500, PA-8600, PA-8700, PA-8900, POWER3, POWER4, POWER5, POWER6, POWER7, POWER7+, POWER8, Panther Lake, Penryn, Pentium D, Pentium II, Pentium III, Pentium M, Pentium MMX, Pentium Pro, Phenom, Poulson, POWER10, POWER11, PowerPC 603, PowerPC 604, PowerPC 620, PowerPC 7400, PowerPC 7450, PowerPC 750, PowerPC 970, Presler, MIPS R10000, MIPS R12000, MIPS R14000, MIPS R16000, MIPS R2000, MIPS R3000, MIPS R4200, MIPS R4400, MIPS R4600, MIPS R5000, IBM RS64, IBM RS64-II, RS64-III, RS64-IV, RSC, Raptor Lake, Rocket Lake, Fujitsu MB86900, SPARC T3, SPARC T4, SPARC T5, SPARC64, SPARC64 II, SPARC64 III, SPARC64 IXfx, SPARC64 V, SPARC64 VI, SPARC64 VII, SPARC64 VII+, SPARC64 VIIIfx, SPARC64 X, SW26010, Sapphire Rapids, Shanghai, Sierra Forest, Signetics 8X305, StrongARM, TILEPro64, TLCS-12, Tiger Lake, Toshiba TLCS, Tukwila, Tulsa, Tunnel Creek, UltraSPARC III, UltraSPARC IV, UltraSPARC T1, UltraSPARC T2, NEC V20, NEC V70, Vishera, Whiskey Lake, Wildcat Lake, WinChip, XScale, Intel Yonah, Zilog Z80000, AMD Zen+, Data General microNOVA, Sun microSPARC I, Sun microSPARC II, z10, z13, z14, z15, μCOM-16, μCOM-4, μCOM-8, Jaguar, NC4016, RTX2010, S/390 G4, S/390 G5, S/390 G6, Zilog Z800.
- Folded into an existing answer as an alias (9): Intel 80386DX -> 80386, Intel 80486DX -> 80486, Intel 80486DX2 -> 80486, Intel 80486DX4 -> 80486, Intel 80486SX -> 80486, PA-7150 -> PA-RISC 7100, Sandy Bridge-E -> Sandy Bridge, Sandy Bridge-EN -> Sandy Bridge, Sandy Bridge-EP -> Sandy Bridge.
- Rejected to design/inbox-rejected/microprocessor.md: 87.
- Left for you in the Inbox: 99 (99 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 10:32 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (84): Mitsubishi M32R, Intel 80188, AMD Am29030, AMD Am29050, AMD K6-2, AMD K6-2+, AMD K6-III, AMD K6-III+, Allendale, Arrandale, Intel Auburndale, Intel Bloomfield, AMD Bobcat, Intel Braswell, Broadway, Intel Broadwell, AMD Bulldozer, Cedarview, Cezanne, Clarksfield, Cloverview, Coppermine, Deschutes, Dunnington, EXL 100, Electronic Arrays 9002, FOCUS, Gainestown, Gallatin, Gulftown, Harpertown, Intel Cannon Lake, Intel Sandy Bridge, Intel Westmere, Itanium 2 Montecito, Itanium 9500 Poulson, Itanium 9300 Tukwila, Kentsfield, Lakefield, LatticeMico32, Lynnfield, Potomac, Matisse, Mendocino, Montecito, Montvale, National Semiconductor NS32000, Northwood, Intel486 SL, AMD Opteron Athens, AMD Opteron Barcelona, AMD Opteron Istanbul, AMD Opteron Shanghai, Intel P5, Intel P6, IBM POWER2 Super Chip (P2SC), Western Digital Pascal MicroEngine, Intel Pineview, Prescott, Prestonia, AMD Puma, IBM RSC, AMD Raphael, Saltwell, Saturn Nibble CPU, Smithfield, Sossaman, Texas Instruments TMS9900, Tigerton, Tillamook, Tualatin, VAX DC520 Rigel, Vikram 1601 [ 3 ] [ 4 ], Woodcrest, Yorkfield, Zen 2, Zen 3, Zen 4, Zen 5, Zen 6, microNOVA mN601, NS16032, Motorola 68060, Intel 80376.
- Folded into an existing answer as an alias (24): Intel 80386SX -> 80386, Alder Lake-H -> Alder Lake, Alder Lake-HX -> Alder Lake, Alder Lake-N -> Alder Lake, Alder Lake-P -> Alder Lake, Alder Lake-S -> Alder Lake, Alpha 21064A -> Alpha 21064, Alpha 21164A -> Alpha 21164, Arrow Lake-H -> Arrow Lake, Arrow Lake-HX -> Arrow Lake, Arrow Lake-S -> Arrow Lake, Arrow Lake-U -> Arrow Lake, Intel Kaby Lake R -> Intel Kaby Lake, MIPS R3000A -> MIPS R3000, Intel 80386SL -> 80386, Intel 80486SL -> 80486, HP PA-7000 -> PA-7000, HP PA-7100 -> PA-RISC 7100, HP PA-8000 -> PA-8000, Intel Raptor Lake-HX Refresh -> Raptor Lake, Intel Raptor Lake-S Refresh -> Raptor Lake, Intel Raptor Lake-U Refresh -> Raptor Lake, Skylake-X -> Skylake, Transputer T2/T4/T8 -> Transputer.
- Rejected to design/inbox-rejected/microprocessor.md: 1029.
- Left for you in the Inbox: 148 (132 unsure, 16 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:21 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Apple M4 (M4 is an SoC marketing name (Out per scope: SoC marketing names); the source line 'M4 Series' is a product series, not a named core design.))

- Accepted into their suggested tiers as (auto), no source names them (148): Alchemy Au1000, Athlon (K7), Atom, Avoton, CDP1801, CVAX 78034, Carrizo, Cherry Trail, DEC Alpha, Foster, Geode, IBM POWER, Intel Quark, Knights Corner, DEC LSI-11, Apple M3, Apple M5, MP944, NCR/32, Pentium 4, Penwell, Phenom II, Hitachi SH-1, SuperH, Temash, Tolapai, Twin Lake-N, AMD EPYC Bergamo, Intel Celeron Covington, Cranford, Epiphany, Havendale, Irwindale, NEC V25, NEC V40, NEC V50, Intel P54C, Intel P54CS, Intel P55C, AMD Pinnacle Ridge (Ryzen 2000 series), AMD EPYC 8004 Siena, Zen 3+, Zen 4c, Zen 5c, 1801 series, Arm Cortex-A75, AT&T Hobbit, American Microsystems S2000, CSG 65CE02, Capricorn, Cell Broadband Engine, Clarkdale, Cyrix 5x86, Cyrix 6x86, Cyrix Cx486SLC, ERC32, Elbrus-2S+, Elbrus-8S, Elbrus-2000, EnCore Processor, Essex SX 200, FeiTeng, Ferranti F100-L, Four-Phase Systems AL1, Fujitsu A64FX, GA144, Gekko, General Instrument CP1600, HAL SPARC64, HP Focus, HP Saturn, Hewlett-Packard Nanoprocessor, Hitachi 6309, Hitachi HD64180, Hudson Soft HuC6280, HyperSPARC, IBM Rivina, K1810VM86, KOMDIV-32, KOMDIV-64, KR580VM80A, MB86900, MCST-R1000, MCST-R2000, MCST-R500S, MMN80CPU, MN103, MOS Technology 6507, MOS Technology 6508, MOS Technology 6509, MOS Technology 6510, MOS Technology 8502, MP6, MPT8080, MediaGX, microSPARC, Mongoose-V, Mostek 5065, Motorola 68008, Motorola 68010, Motorola 88100, Motorola MC14500, Multiclet, ColdFire, National Semiconductor PACE, National Semiconductor SC/MP, Nova Lake, Opteron, Philips 68070, PicoBlaze, PowerPC 7xx, PowerPC G4, PowerPC e200, PowerPC e5500, PowerPC e600, PowerPC e6500, QorIQ, MIPS R6000, R800, RAD5500, RAD750, RIPAC, Ricoh 5A22, Rockwell PPS-8, SPARC T series, Signetics 8X300, Stealey, Sunway, Sunway SW26010, TILE-Gx, TMS34010, Transmeta Efficeon, TurboSPARC, U880, UMC Green CPU, UltraSPARC II, VEGA Microprocessors, VIA C3, VIA C7, VIA Eden, VIA Nano, VIPER, WDC 65C02, WDC 65C816, Wolfdale, X704, Zilog Z280, eZ80.
- Folded into an existing answer as an alias (18): Core Penryn -> Penryn, PowerPC 970MP -> PowerPC 970, PowerXCell 8i -> Cell, Intel i960CA -> i960, Arrow Lake Refresh -> Arrow Lake, Arrow Lake-HX Refresh -> Arrow Lake, Intel Arrow Lake-S Refresh -> Arrow Lake, Intel Broadwell-E -> Intel Broadwell, Intel Broadwell-EP -> Intel Broadwell, Intel Broadwell-Y -> Intel Broadwell, Conroe-CL -> Conroe, Conroe-L -> Conroe, Dunnington-QC -> Dunnington, Haswell-E -> Haswell, Haswell-EN -> Haswell, Haswell-EP -> Haswell, Haswell-EX -> Haswell, Haswell-H -> Haswell.
- Rejected to design/inbox-rejected/microprocessor.md: 15.
- Left for you in the Inbox: 92 (76 unsure, 16 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:01 UTC (Sonnet; its 40 unsure to Opus, which answered 40; precision check 7/10, second sample 6/10; below 90%: every accepted line reviewed (12 more, 6 more flagged); flagged (stayed in the Inbox): ETRAX CRIS (ETRAX is a series of Axis embedded SoCs built around the CRIS architecture; an architecture/embedded family, not a single CPU chip, and closer to microcontroller-class.); AMD Élan (Élan is a family of embedded microcontroller-style SoCs (Am386/486-based SC400 etc.), an embedded product line rather than a distinct CPU chip; out as microcontroller/SoC line.); μPD707/μPD708 (Listed as a pair of part numbers on the microprocessors list; two chips joined by a slash, a part-number string rather than one name, and obscure. Not a single answer.); Rigel (Wikipedia article is the star. The list entry is likely a Rigel-named processor, but the evidence doesn't show which chip, and I can't confirm a commercial single-chip CPU named Rigel. Unsure, so false.); μPD780C/μPD780C-1 (This is a slash-joined pair of part numbers (NEC's Z80 clone), not a single name; the part-number rule excludes it. The chip is better named as NEC μPD780 or by the Z80 family.); QUICC (QUICC (Quad Integrated Communications Controller) is the communications-processor block in Freescale's PowerQUICC, a communications controller/SoC rather than a general CPU chip. It is not a microprocessor in the scope's sense.); 9440 (A bare part number (Fairchild 9440, a Data General Nova-on-chip), with no article and no other name. Part numbers alone are out under the scope spec, and a bare number is too generic to accept.); WDC 65816/65802 (Combined two-chip entry; 65816 and 65802 are separate parts (WDC 65C816 has its own article), so this is a variant/composite of a better answer, and the tier is too deep for a famous SNES chip.); Vermilion Range (Vermilion Range is an Intel Xeon platform/product-line codename (Xeon E7 platform, Eagle Lake family), not a chip design; the evidence is only a disambiguation page, so reject.); XLS 200 series (Series label, not a single named chip; listed in the source but unclear what it is. Unsure it is a distinct named processor, so reject.); MC68340 (MC68340 is a part number for an integrated 68K-based embedded processor (a microcontroller-class part); part numbers are out and it is an alias of the 68K family.); Motorola DragonBall (Wikipedia article is titled DragonBall (microcontroller); it is a microcontroller-style SoC family, which the scope excludes.); PowerQUICC (Wikipedia describes it as a name for several communications microcontrollers/SoCs (Freescale/Motorola PowerPC-based integrated processors), a product line rather than a single chip; scope excludes microcontrollers and product lines.))

- Accepted into their suggested tiers as (auto), no source names them (19): Gemini Lake, DEC MCP-1600, Snow Ridge, Vortex86, AMD Zacate, Cascades, IXP1200, LatticeMico8, Lincroft, Merrifield, Moorefield, OPD Mini Processor, Intel Rangeley, AMD Am9080, ELVEES Multicore, RHPPC, SPARClite, Sony Handheld Engine, Z80182.
- Folded into an existing answer as an alias (11): Kyoto -> AMD Kyoto, Intel 80386EX -> 80386, AMD Am292xx -> Am29000, AMD K6-2P -> AMD K6-2, Lucienne -> AMD Lucienne, Panther Lake High Power -> Panther Lake, Intel Penryn-3M -> Penryn, Intel Penryn-L -> Penryn, Penryn-QC -> Penryn, Prescott-2M -> Prescott, MOS Technology 6505 -> 6502.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/microprocessor.md: 25.
- Left for you in the Inbox: 35 (19 unsure, 0 proposed aliases, 16 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 03:39 UTC (Sonnet; its 165 unsure to Opus, which answered 165; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (276): MC68340, AMD Am29005, AMD Am29035, AMD Am29040, AMD Castle Peak, AMD Cezanne, AMD Chagall, AMD Colfax, AMD Fire Range, AMD Granite Ridge, AMD Hawk Point, AMD Krackan Point, AMD Matisse, AMD Mendocino, AMD Piledriver, AMD Pinnacle Ridge, AMD Storm Peak, AMD Strix Halo, AMD Summit Ridge, AMD Vermeer, AMD Whitehaven, AMD Zen 3+, ARM Cortex-A57, ARM Cortex-A73, ARM Cortex-A76, ARM Cortex-A77, ARM Cortex-A8, ARM Cortex-A9, ARM3, AT&T WE32100, Alpha 21066, Alpha 21068, Alpha 21164PC, Alpha 21264C, Alpha 21264D, Alpha EV45, Cyrix 6x86MX, Cyrix Cx486, Cyrix Cx486DLC, Cyrix M1, Data General mN601, Exponential x704, Fairchild 9440, Ferranti F200-L, HP PA-7100LC, HP PA-7150, HR5000, Harris RTX 2001, Harris RTX 2010, Harris RTX 4000, HiSilicon Hi1610, HiSilicon Hi1612, HiSilicon K3V2, HiSilicon Kirin 8000, HiSilicon Kirin 820, HiSilicon Kirin 9000, HiSilicon Kirin 9000S, HiSilicon Kirin 9010, HiSilicon Kirin 9020, HiSilicon Kirin 9030, HiSilicon Kirin 9050 Pro, HiSilicon Kirin 920, HiSilicon Kirin 960, HiSilicon Kirin 980, HiSilicon Kirin 985, HiSilicon Kirin 990, HiSilicon Kunpeng 920B, HiSilicon Kunpeng 950, Honeywell 29KII, IBM 386SLC, IBM 486DLC, IBM 486SLC, IBM A10, IBM A25, IBM RAD6000, IDT R3041, IDT R3051, IDT R3052, IDT R3071, IDT R3081, IDT R4600, IDT R4640, IDT R4650, IDT R4700, Intel 80200, Intel 80219, Intel Avoton, Intel Briarwood, Intel CE 2110, Intel Cedarview, Intel Centerton, Intel Conroe, Intel Denverton, Intel Diamondville, Intel IOP303, Intel IOP310, Intel IOP315, Intel IOP321, Intel IOP331, Intel IOP332, Intel IOP333, Intel IOP341, Intel IOP342, Intel IOP348, Intel IXC1100, Intel IXP2850, Intel IXP425, Intel Lincroft, Intel PXA210, Intel PXA250, Intel PXA260, Intel PXA270, Intel PXA800F, Intel Parker Ridge, Intel RapidCAD, Intel Silverthorne, Intel Snow Ridge, Intel Stealey, Intel i860 XP, Intel i860 XR, Intersil IM6120, KL1807VM3, KR1847VM286, LSI Logic CW4003, LSI Logic LR3000, LSI Logic LR33000, MIPS R4300i, MIPS R4700, MIPS R5900, MOS 6501, MPC7448, MPC8610, MPC8640, MPC8641, Marvell PXA300, Marvell PXA310, Marvell PXA320, Marvell PXA930, Marvell PXA935, Marvell PXA940, Motorola MC6802, Motorola MC88100, Motorola MC88110, NEC V20HL, NEC V30HL, NEC V30MX, NEC V30MZ, NEC V33, NEC V33A, NEC V40HL, NEC V41, NEC V50HL, NEC V51, NEC V53, NEC V53A, NEC V80, NEC VR4200, NEC VR4300, NEC VR4305, NEC VR4310, NEC VR4400, NEC VR5000, NKK NR4600, NKK NR5000, NS16008, NS16C032, NS32008, NS32016, NS32132, NS32332, NS32532, NS32C016, NS32CG16, NS32CG160, NS32FV16, NS32FX161, NS32FX164, NS32GX32, SC/MP II, NexGen Nx586, NexGen Nx686, Novix NC4000, Novix NC5016, PMC-Sierra RM5231A, PMC-Sierra RM5261A, POWER2, Panasonic MN1800A, Performance PR3000A, Performance PR3400, Philips PR31500, Philips PR31700, PowerPC 405, PowerPC 440, PowerPC 450, PowerPC 602, PowerPC 740, PowerPC 7410, PowerPC 7440, PowerPC 7445, PowerPC 7447, PowerPC 7448, PowerPC 745, PowerPC 7451, PowerPC 7455, PowerPC 7457, PowerPC 750CL, PowerPC 750CX, PowerPC 750CXe, PowerPC 750FX, PowerPC 750GX, PowerPC 750L, PowerPC 755, PowerPC 970FX, PowerPC 970GX, PowerPC A2, PowerPC Titan, PowerPC e200z0, PowerPC e200z1, PowerPC e200z3, PowerPC e200z4, PowerPC e200z6, PowerPC e200z7, PowerPC e300, PowerPC e500, PowerPC e500mc, QED R4600 Orion, QED R4650, QED R4700 Orion, QED RM5230, QED RM5260, QED RM5270, QED RM7000, QED RM9000, R3400, R3500, RAD510, RAD5510, RAD5515, RAD5545, RAD6000, RCA CDP1805, RCA CDP1806, SBP9900, SE9996, SW26010P, SandCraft R5432, SandCraft SR71000, Sharp SM83, SiByte SB-1250, Signetics 68070, Silverthorne, StrongARM SA-110, StrongARM SA-1500, T34BM1, T34VM1, TI486SXLC, TMS34020, TMS99105, TMS99110, TMS99120, TMS9980, TMS9989, TMS9995, Toshiba R3900, U8000, U8001, U8002, U80601, U80701, WDC 65C802, WDC 65C832, Zilog Z380, Zilog Z8001, Zilog Z8002, Zilog Z8003, Zilog Z8004.
- Folded into an existing answer as an alias (101): WDC 65816/65802 -> WDC 65C816, Alpha 21264A -> Alpha 21264, Alpha 21264B -> Alpha 21264, Alpha EV4 -> Alpha 21064, Alpha EV7z -> Alpha 21364, Cyrix 6x86L -> Cyrix 6x86, Cyrix Cx486SLC/e -> Cyrix Cx486SLC, Cyrix Cx486SLC2 -> Cyrix Cx486SLC, Cyrix Cx486SRx2 -> Cyrix Cx486SLC, Fairchild 3850 -> Fairchild F8, GTE G65SC102 -> 6502, GTE G65SC12 -> 6502, General Instrument 8000 -> Fairchild F8, HiSilicon Kunpeng 916 -> Huawei Kunpeng 916, HiSilicon Kunpeng 920 -> Huawei Kunpeng 920, Hudson Soft HuC6280A -> Hudson Soft HuC6280, IDT 79RV5000 -> MIPS R5000, Intel 80302 -> i960, Intel 80303 -> i960, Intel 80960CF -> i960, Intel 80960HA -> i960, Intel 80960HD -> i960, Intel 80960HT -> i960, Intel 80960JA -> i960, Intel 80960JC -> i960, Intel 80960JD -> i960, Intel 80960JF -> i960, Intel 80960JS -> i960, Intel 80960JT -> i960, Intel 80960KA -> i960, Intel 80960KB -> i960, Intel 80960MC -> i960, Intel 80960MX -> i960, Intel 80960RD -> i960, Intel 80960RM -> i960, Intel 80960RN -> i960, Intel 80960RP -> i960, Intel 80960RS -> i960, Intel 80960SA -> i960, Intel 80960SB -> i960, Intel 80960XA -> i960, Intel 80C86 -> 8086, Intel 960MC -> i960, Intel 960MX -> i960, Intel Devil's Canyon -> Haswell, Intel i486DX4 -> 80486, Intel 486GX -> 80486, MCY7880 -> 8080, MHB8080A -> 8080, MIPS R2000A -> MIPS R2000, MIPS R5000A -> MIPS R5000, MOS 6503 -> 6502, MOS 6504 -> 6502, MOS 6505 -> 6502, MOS 7501 -> MOS Technology 6510, MOS 8500 -> MOS Technology 6510, MOS 8501 -> MOS Technology 6510, Mostek MK3880 -> Z80, Motorola MC68012 -> Motorola 68010, Motorola MC68EC000 -> 68000, Motorola MC68EC020 -> Motorola 68020, Motorola MC68EC030 -> Motorola 68030, Motorola MC68EC060 -> Motorola 68060, Motorola MC68HC000 -> 68000, Motorola MC68HC001 -> Motorola 68008, Motorola MC68LC060 -> Motorola 68060, Motorola 68SEC000 -> 68000, Motorola MC88110MP -> Motorola 88110, NEC V20H -> NEC V20, NEC μPD780C -> Z80, NG-64 -> PowerPC e5500, POWER5+ -> POWER5, POWER6+ -> POWER6, PowerPC 601v -> PowerPC 601, PowerPC 603e -> PowerPC 603, PowerPC 603ev -> PowerPC 603, PowerPC 604e -> PowerPC 604, PowerPC 604ev -> PowerPC 604, PowerPC e700 -> PowerPC e5500, Ricoh 2A07 -> Ricoh 2A03, SGS Z8400 -> Z80, ST5x86 -> Cyrix 5x86, Signetics 2650A -> Signetics 2650, Signetics 2650B -> Signetics 2650, TX486SLC -> Cyrix Cx486SLC, Toshiba TX4300 -> MIPS R4200, Toshiba TX5000 -> MIPS R5000, U84C00 -> U880, Zilog Z16C01 -> Z8000, Zilog Z16C02 -> Z8000, Zilog Z182 -> Z180, Zilog Z320 -> Zilog Z80000, Zilog Z80180 -> Z180, Zilog Z80181 -> Z180, Zilog Z80185 -> Z180, Zilog Z80195 -> Z180, Zilog Z8L180 -> Z180, Zilog Z8L182 -> Z180, Zilog Z8S180 -> Z180, Zilog Z8S183 -> Z180, Zilog Z8S189 -> Z180.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/microprocessor.md: 16.
- Left for you in the Inbox: 66 (50 unsure, 0 proposed aliases, 16 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:41 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Alpha EV68CB, Cyrix 486DLC, MOS Technology 6501, MOS Technology 6503.
- Folded into an existing answer as an alias (2): ARM Cortex-A9 MPCore -> ARM Cortex-A9, Cyrix MII -> Cyrix 6x86MX.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/microprocessor.md: 1.
- Left for you in the Inbox: 60 (44 unsure, 0 proposed aliases, 16 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:14 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 7/10, second sample 8/10; below 90%: every accepted line reviewed (11 more, 0 more flagged); flagged (stayed in the Inbox): Nvidia Tegra X1 (Tegra X1 is a SoC (Cortex-A57/A53 plus Maxwell GPU) product name; the scope's SoC rule allows application-class CPU SoCs, but the evidence lines are 'None' and the Wikipedia article is the generic Tegra, so existence as a CPU chip answer is unclear; it is an SoC brand-line part, so reject.); Snapdragon 8 Gen 2 (A mobile SoC marketing name/SKU line (SM8550), not a CPU design; SoC marketing name, out per scope.); AMD Élan (Élan (Am386SC/Élan SC400 etc.) is an embedded microcontroller/SoC family, and the evidence lists it on Athlon XP page; a product line, not a clear single CPU chip. Reject.); MediaTek Helio X20 (A smartphone SoC product/SKU name, a part number rather than a named processor design; the scope excludes part numbers and SKUs.); Loongson 3A5000 (Part-number style SKU of the Loongson 3 family (a LoongArch quad-core CPU); it is a specific chip, but the scope excludes part numbers and SKUs, so it is not an entry on its own.))

- Accepted into their suggested tiers as (auto), no source names them (26): Apple A14 Bionic, Baikal-M, CM601, Elbrus-16S, Exynos 2100, Fairchild F9450, Fujitsu Monaka, GR740, Google Tensor G3, Hummingbird E203, Hygon Dhyana, K1801VM1, LEON3, MediaTek Dimensity 9000, PA-8800, PWRficient, Palomino, SPARC M8, SPARC64 XII, Snapdragon X Elite, TMX 1795, Thoroughbred, U808, Willamette, XuanTie C910, Zhaoxin KX-6000.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/microprocessor.md: 75.
- Left for you in the Inbox: 64 (48 unsure, 0 proposed aliases, 16 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (26): A100/A110 -> Stealey, Itanium 2 (McKinley) -> Itanium 2, Alpha 21066A -> Alpha 21066, Alpha 21068A -> Alpha 21068, IBM 486SLC2 -> IBM 486SLC, IBM 486SLC3 -> IBM 486SLC, IDT RV4700 -> MIPS R4700, Intel PXA255 -> Intel PXA250, Intel PXA261 -> Intel PXA260, Intel PXA262 -> Intel PXA260, Intel PXA263 -> Intel PXA260, MPC8640D -> MPC8640, MPC8641D -> MPC8641, Motorola 6808 -> Motorola MC6802, Novix NC4016 -> Novix NC4000, PWRficient PA6T-1682M -> PWRficient, PowerPC 740L -> PowerPC 740, PowerPC 7447A -> PowerPC 7447, PowerPC 7447B -> PowerPC 7447, PowerPC 7457A -> PowerPC 7457, PowerPC 750CXr -> PowerPC 750CX, PowerPC 750FL -> PowerPC 750FX, PowerPC 750GL -> PowerPC 750GX, QED RM5231 -> QED RM5230, QED RM5261 -> QED RM5260, QED RM5271 -> QED RM5270.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/microprocessor.md: 15.
- Left for you in the Inbox: 23 (8 unsure, 0 proposed aliases, 15 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

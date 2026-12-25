# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: emulator.

## emulator

75 candidates; 61 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ares ⚠ counts said off-by-one | 109 | 9 | 2753 | 1.00 | race | judge (override) | race | — |
| QEMU | 19 | 11 | 25 | 1.00 | off-by-one | counts | off-by-one | — |
| Fuse | 2 | 1 | 56 | 0.81 | npe | counts | leak | — |
| Gens | 3 | 1 | 5 | 0.67 | leak | judge | leak | — |
| Fellow | 0 | 1 | 3 | 0.42 | heisenbug | judge | heisenbug | — |
| VICE ⚠ counts said leak | 1 | 0 | 11 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Hercules | 0 | 2 | 0 | 0.40 | npe | judge | npe | — |
| MAME | 0 | 1 | 0 | 0.25 | off-by-one | judge | off-by-one | — |
| Cemu | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Bochs | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Xemu | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Stella | 0 | 0 | 3 | 0.17 | npe | judge | npe | — |
| Virtual PC | 1 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| UAE | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| FinalBurn Neo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mednafen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DOSBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Basilisk II ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Hatari ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PCem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 86Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dolphin ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| bsnes ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Snes9x ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PCSX2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| RPCS3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mupen64Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ryujinx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yuzu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nestopia ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Citra ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZSNES ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PPSSPP ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Project64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PearPC | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Multi Emulator Super System ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SoftPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caprice32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FCEUX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mGBA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VisualBoyAdvance ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Flycast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DeSmuME ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| melonDS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShadPS4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtual Jaguar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yabause ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIMH ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mini vMac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DOSEMU ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RealPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bleem! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EPSXe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Connectix Virtual Game Station ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NESticle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| UltraHLE | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Project Unreality ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PCSX-Reloaded ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wzonka-Lad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frodo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimCoupe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Free42 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xtrs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| x48 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quasi88 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XRoar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gnuboy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SameBoy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tuxnes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DGen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMS Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| openMSX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mac286 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): VICE (counts said leak, now heisenbug), ares (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## emulator
_Name an emulator_

Works on my machine:
- [ ] Bochs
- [ ] Hercules
- [ ] Mednafen
- [ ] PCem
- [ ] other: 

Bit Flip:
- [ ] Wzonka-Lad
- [ ] Mini vMac
- [ ] Project Unreality
- [ ] PearPC
- [ ] SoftPC
- [ ] Mac286
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 4 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 12 |
| aliases | done | 31 |
| recall | failed | 87 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Mupen64 (Short form of Mupen64Plus, which is already a kept entry. The only evidence names Mupen64Plus, so this is an abbreviation and duplicate. Its tier also conflicts with Mupen64Plus at NPE.).

## Pipeline report

Generated 2026-11-30 22:11 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/emulator.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (PearPC; UltraHLE): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 73, pass B kept 38 of 982 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | 53/59 real probe answers playable (90%); 6 Inbox-only, 0 added to the Inbox; misses: SheepShaver, Xenia, Kega Fusion, Mesen, Cxbx-Reloaded, Vita3K (design/recall/emulator-probe.md) |
| link coverage | PASS | 48/83 answers have an article (48 found now) (58%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 83 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 18 | 18 |
| Race condition | 12 | 12 |
| Heisenbug | 33 | 33 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

Source gaps (report only, adopting a source is the owner's call): 6 listed answers the bank lacks; 8 proposed sources exist (design/source-audit/emulator.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: PearPC**: A real PowerPC emulator for x86 PCs that ran Mac OS on hardware it never supported, and almost nobody reaches for it.
- **Works on my machine: UltraHLE**: The 1999 N64 emulator that used high-level emulation and got shut down by Nintendo's lawsuit threat, a cult story people still retell.

Contenders:

- Bit Flip: Mini vMac: A tiny, real Macintosh Plus-era emulator, but a bit better known than PearPC.
- Bit Flip: Project Unreality: A real, obscure Mac emulator with a short history that few people would name.
- Bit Flip: SoftPC: Insignia's early DOS-on-Unix emulator, real and historical, but too recognisable for a bit flip.
- Works on my machine: Bleem!: The PlayStation emulator whose name and lawsuit with Sony became a famous retold story, a strong alternative to UltraHLE.
- Works on my machine: Connectix Virtual Game Station: A PlayStation emulator for Mac that Sony sued into a famous legal saga, a good cult-story runner-up.
- Works on my machine: Bochs: A well-known x86 emulator and a classic heisenbug example, but more of a developer's pick than a show-off reach.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## emulator
_Name an emulator_

Works on my machine:
- [ ] Bochs
- [ ] Hercules
- [ ] Mednafen
- [ ] PCem
- [ ] other: 

Bit Flip:
- [ ] Wzonka-Lad
- [ ] Mini vMac
- [ ] Project Unreality
- [ ] PearPC
- [ ] SoftPC
- [ ] Mac286
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 4 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 12 |
| aliases | done | 31 |
| recall | done | 1 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 8 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Virtual Jaguar, SheepShaver, Xenia, Kega Fusion, Mesen.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/emulator.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:09 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): DOSBox-X.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/emulator.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (69): Cxbx-Reloaded, Vita3K, A-Max, Altirra, AppleWin, ArcEm, Arculator, Arnold, B-Em, BeebEm, CCS64, Charon-AXP, Charon-VAX, Classic99, Clock Signal, DuckStation, EP128Emu, Executor, FBZX, FS-UAE, GSplus, GXemul, GoSpeccy, Hoxs64, JSpeccy, KEGS, KLH10, LinApple, LisaEm, MagiC64, Neko Project II, NeoCD, Oricutron, RealSpectrum, SDLTRS, STEEm, STonX, TiEmu, TilEm, Virtual CPC, Wabbitemu, WinAPE, X128, Xbeeb, Xcpc, YAPE, Z80pack, ZEsarUX, BlastEm, blueMSX, fMSX, Osmose, uBee512, vMac, z81, Aemulor, Agat Emulator, CPC++, CPCE, CPCemu, Charon TB, CocoaMSX, EightyOne, ElectrEm, Elkulator, Emu48, Ersatz-11, Nanowasp, Nonpareil.
- Folded into an existing answer as an alias (1): E-UAE -> UAE.
- Rejected to design/inbox-rejected/emulator.md: 4.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): ES40, JSSpeccy, STEEm SSE, eVAX, em1900, Atari800Win PLus, Microsoft Device Emulator, Microsoft Virtual PC for Mac, Palm OS Emulator, QPC II, Retro Virtual Machine, UnrealSpeccy Portable, Virtual Aquarius, Bleemcast!, Caio, GNGB, CEN64, plus4emu.
- Folded into an existing answer as an alias (1): PCSX-R -> PCSX-Reloaded.
- Rejected to design/inbox-rejected/emulator.md: 8.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): A64, Charon, CherryOS, Q, VirtualAcorn.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/emulator.md: 4.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:40 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 7/9; flagged (stayed in the Inbox): Ceibo emulator (The Wikipedia article is about Ceibo's in-circuit emulators for microcontrollers (development tools), not a computer or console hardware emulator in this scope; the name is also a generic description, not a project name.); Simics (Simics is a full-system simulator for research and development; the scope excludes architectural and ISA simulators for research (gem5, SimpleScalar) and the evidence describes it as a simulator, not an emulator of a specific machine.))

- Accepted into their suggested tiers as (auto), no source names them (7): Delta, SimNow, BASin, Charon-SSP/SS20, ZX Spin, MacWorks XL, Spectre GCR.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/emulator.md: 11.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:24 UTC (Sonnet; its 3 unsure to Opus, which answered 1; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): Ceibo emulator (Wikipedia article exists, but Ceibo makes in-circuit emulators for microcontroller development, not a computer or console hardware emulator in the sense of the scope; it is not a system emulator.); Hypseus Singe (A Daphne fork for laserdisc arcade games; no source line and no distribution package or Wikipedia article is evident, so it is a hobby repo. Not sure it meets the packaged criterion.))

- Accepted into their suggested tiers as (auto), no source names them (18): Amiberry, ColEm, Daphne, Demul, Flex-ES, Genesis Plus GX, GnGeo, Kawaks, Lime3DS, Model 2 Emulator, NO$GBA, Nintendulator, NullDC, ProSystem, Raine, Supermodel, jzIntv, puNES.
- Folded into an existing answer as an alias (1): DOSBox Staging -> DOSBox.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/emulator.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:06 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/3; flagged (stayed in the Inbox): Ceibo emulator (Wikipedia article exists, but Ceibo is a company making in-circuit emulators (microcontroller development tools), and the article covers that product line. It is not a hardware/console emulator in the game sense, so it is a namesake and out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (2): Hypseus Singe, Renode.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/emulator.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:56 UTC (Sonnet; its 198 unsure to Opus, which answered 160; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (77): 1964, AetherSX2, Azahar, DPS8M, Final Burn Alpha, GBA4iOS, PCE, Tsugaru, XM7, Zinc, A8E, BeebInC, BeebIt, BeebItJ, Beebdroid, C64S, CPCBox, CPCDroid, Catakig, Consolatoric, CrocoDS, DCMOTO, DS85, DSoric, Desktop Cyber, Dioscuri, EM400, EP32, EX68, EstyJs, Euphoric, FC64, Firebird Emu, FreeAXP, Gemulator, NLMSX, NO$CPC, NO$MSX, NO$ZX81, OpenEmulator, PC64Dos, PC64Win, PCjs, PERQemu, PacifiST, PersonalAlpha, PocketDOS, Pom1, Power20, Q-emuLator, QLay2, Qaop/Java, Rainbow, Red Squirrel, RuMSX, SPC/AT, SainT, Sara, Shoebill, Snow, SoftMac XP, Spectacol, TME, TMSX, TRS32, Tand-Em, Teo, ThomDS, Ti994w, UnrealSpeccy, VARCem, VB81, VMachine, VVM, SZ81, touchHLE, xAce.
- Folded into an existing answer as an alias (8): Charon-AXP/SMA -> Charon, Charon-SSP/E450 -> Charon, FrodoDS -> Frodo, js-dos -> DOSBox, MyUAE -> UAE, UAE4All -> UAE, VICE PSP -> VICE, jDosbox -> DOSBox.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/emulator.md: 91.
- Left for you in the Inbox: 47 (45 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Neko Project 21/W.
- Folded into an existing answer as an alias (2): Qaop/JS -> Qaop/Java, SPC/AT Emulator -> SPC/AT.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/emulator.md: 1.
- Left for you in the Inbox: 43 (41 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

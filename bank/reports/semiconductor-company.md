# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: semiconductor, chip, integrated circuit, foundry, fabless.

## semiconductor-company

136 candidates; 77 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Intel | 33 | 41 | 188 | 1.00 | off-by-one | counts | off-by-one | — |
| Arm | 11 | 38 | 141 | 0.97 | off-by-one | counts | npe | — |
| ON Semiconductor ⚠ counts said npe | 21 | 85 | 18 | 0.83 | race | judge (override) | race | — |
| NVIDIA | 8 | 5 | 168 | 0.75 | npe | counts | off-by-one | — |
| Xilinx | 3 | 9 | 151 | 0.75 | npe | counts | leak | — |
| Synaptics ⚠ counts said npe | 0 | 23 | 131 | 0.74 | race | judge (override) | race | — |
| AMD | 11 | 4 | 78 | 0.70 | npe | counts | off-by-one | — |
| Lattice Semiconductor ⚠ counts said npe | 2 | 16 | 34 | 0.67 | race | judge (override) | race | — |
| Micron | 0 | 22 | 17 | 0.57 | npe | counts | npe | — |
| NXP | 17 | 3 | 8 | 0.53 | leak | counts | leak | — |
| Samsung | 5 | 3 | 15 | 0.50 | leak | counts | npe | — |
| TSMC ⚠ counts said leak | 0 | 4 | 50 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| Texas Instruments | 13 | 2 | 7 | 0.47 | leak | counts | npe | — |
| Microchip | 9 | 2 | 6 | 0.43 | leak | judge | leak | — |
| Analog Devices | 17 | 1 | 5 | 0.42 | leak | counts | leak | — |
| Qualcomm | 3 | 2 | 6 | 0.37 | off-by-one | judge | off-by-one | — |
| Marvell | 8 | 1 | 4 | 0.36 | leak | judge | leak | — |
| Broadcom | 4 | 1 | 7 | 0.35 | npe | judge | npe | — |
| Ampere Computing | 0 | 2 | 11 | 0.32 | race | counts | race | — |
| Infineon | 2 | 2 | 2 | 0.28 | npe | judge | npe | — |
| Cerebras | 0 | 1 | 11 | 0.27 | race | counts | race | — |
| Renesas | 5 | 1 | 1 | 0.25 | leak | judge | leak | — |
| Altera | 2 | 0 | 8 | 0.25 | leak | judge | leak | — |
| Winbond | 14 | 0 | 1 | 0.24 | race | counts | race | — |
| Sony | 4 | 0 | 3 | 0.22 | leak | judge | leak | — |
| UMC | 1 | 0 | 7 | 0.21 | race | judge | race | — |
| GlobalFoundries ⚠ counts said heisenbug | 0 | 0 | 13 | 0.21 | leak | judge (override) | leak | — |
| Graphcore | 0 | 0 | 13 | 0.21 | heisenbug | counts | race | — |
| STMicroelectronics | 3 | 0 | 3 | 0.21 | leak | judge | leak | — |
| Groq | 0 | 1 | 4 | 0.20 | race | judge | race | — |
| Pragmatic Semiconductor | 0 | 0 | 11 | 0.20 | heisenbug | counts | heisenbug | — |
| MediaTek | 1 | 1 | 1 | 0.18 | leak | judge | leak | — |
| XMOS | 0 | 4 | 0 | 0.18 | bitflip | pin | heisenbug | — |
| Nordic Semiconductor | 0 | 0 | 7 | 0.17 | race | judge | race | — |
| Cirrus Logic | 2 | 1 | 0 | 0.15 | race | judge | race | — |
| Silicon Labs | 2 | 0 | 1 | 0.13 | race | judge | race | — |
| HiSilicon | 2 | 0 | 1 | 0.13 | race | judge | race | — |
| Nuvoton | 5 | 0 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| Rohm | 4 | 0 | 0 | 0.11 | race | judge | race | — |
| Aspeed | 4 | 0 | 0 | 0.11 | race | judge | race | — |
| Toshiba | 1 | 0 | 1 | 0.10 | leak | judge | leak | — |
| Rockchip | 1 | 0 | 1 | 0.10 | race | judge | race | — |
| C-Media | 3 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Qorvo | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Semtech | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| SMIC | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Sophgo | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Silterra | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Ingenic Semiconductor | 2 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Nexperia | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| VIA Technologies | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Rapidus | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Amlogic | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| SiFive | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Espressif Systems | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Realtek | 1 | 0 | 0 | 0.05 | leak | judge | leak | — |
| Allwinner | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Sunplus | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Silicon Integrated Systems | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Vimicro | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Astera Labs | 1 | 0 | 0 | 0.05 | race | judge | race | — |
| Axiado | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| OmniVision | 1 | 0 | 0 | 0.05 | race | judge | race | — |
| Chelsio Communications | 1 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| SK hynix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Skyworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wolfspeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rambus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kioxia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vishay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diodes Incorporated ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tower Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MaxLinear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AMS-Osram ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unisoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nanya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Macronix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Socionext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Airoha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Actions Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SigmaStar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telechips ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Holtek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Himax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Phison ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ASIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASMedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Achronix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hygon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zhaoxin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alchip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global Unichip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Powerchip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vanguard International Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nexchip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChangXin Memory Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yangtze Memory Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| X-Fab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DB HiTek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hua Hong Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elmos Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SiTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Epistar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Biren Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rebellions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blaize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Morse Micro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silanna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Semikron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silex Microsystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| United Monolithic Semiconductors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polar Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mikron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Angstrem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micran ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panjit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynex Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EM Microelectronic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cixtech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imagination Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| THine Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MCube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PEZY Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greenliant Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SJ Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CEITEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Episil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lite-On Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIN Semiconductors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visera Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GTA Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shanghai Belling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CR Micro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanan Optoelectronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taiwan Semiconductor Company Limited ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): TSMC (counts said leak, now off-by-one), GlobalFoundries (counts said heisenbug, now leak), ON Semiconductor (counts said npe, now race), Lattice Semiconductor (counts said npe, now race), Synaptics (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 23:58 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/semiconductor-company.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (XMOS; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/semiconductor-company.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 116, pass B kept 133 of 955 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 47/49 well-known probe answers playable (96%, bar 80% for claude-sonnet-5-5); all depths 64/80 (80%); 0 Inbox-only, 16 added to the Inbox; misses: Sanken Electric, Shindengen, Novatek, Tenstorrent, Silicon Motion, SkyWater Technology, Padauk, GigaDevice, Monolithic Power Systems, Allegro MicroSystems, Melexis, Efficient Power Conversion ... (design/recall/semiconductor-company-probe.md) |
| link coverage | PASS | 77/130 answers have an article (77 found now) (59%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 130 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 16 | 16 |
| Race condition | 45 | 45 |
| Heisenbug | 58 | 58 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 22.

Source gaps (report only, adopting a source is the owner's call): 16 listed answers the bank lacks; 8 proposed sources exist (design/source-audit/semiconductor-company.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: XMOS**: other: XMOS was co-founded by David May, designer of the Inmos transputer, and its xCORE architecture descends directly from transputer and occam ideas.
- **Works on my machine: none**: No candidate passes all three tests: Espressif, Nuvoton, Allwinner, Cerebras and Nordic are sincere answers for HN-reading players or have no nameable in-joke reputation, and Padauk is already in the accepted examples.

Contenders:

- Bit Flip: Pragmatic Semiconductor: feat: PragmatIC fabricated PlasticARM with Arm, a 32-bit Arm microprocessor built on a flexible plastic substrate, published in Nature in 2021.
- Bit Flip: PEZY Computing: cautionary: PEZY-SC chips powered top Green500 supercomputers such as Gyoukou, and in 2017 PEZY's founder Motoaki Saito was arrested for defrauding the government agency NEDO of subsidies.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## semiconductor-company
_Name a semiconductor company still in business_

Works on my machine:
- [ ] Espressif Systems
- [ ] Nuvoton
- [ ] Allwinner
- [ ] Espressif
- [ ] Cerebras
- [ ] Nordic Semiconductor
- [ ] other: 

Bit Flip:
- [ ] XMOS
- [ ] Pragmatic Semiconductor
- [ ] Morse Micro
- [ ] Mikron Group
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 28 |
| harvest | done | 1 |
| filter | done | 59 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 31 |
| aliases | done | 20 |
| recall | done | 91 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (20): Cixtech, MCube, PEZY Computing, SJ Semiconductor, CEITEC, Visera Technologies, Sanken Electric, Shindengen Electric, Novatek Microelectronics, Tenstorrent, Silicon Motion, SkyWater Technology, GigaDevice, Monolithic Power Systems, Allegro MicroSystems, Melexis, Efficient Power Conversion (EPC), Alpha and Omega Semiconductor, Sandisk, Andes Technology.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/semiconductor-company.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:25 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (58): Padauk Technology, CEVA, Ambiq, Anlogic, Artery Technology, Asahi Kasei Microdevices, Axelera AI, Bosch Sensortec, Bouffalo Lab, Cambricon, Canaan, Cologne Chip, Credo, ELAN Microelectronics, ESS Technology, Efinix, Etched, FTDI, Frontgrade Gaisler, Fuji Electric, GalaxyCore, Geehy Semiconductor, Genesys Logic, Goodix, Gowin Semiconductor, GreenArrays, HDSC, Hailo, InvenSense, Littelfuse, Loongson, MACOM, MEMSIC, MindMotion, Mitsubishi Electric, Moore Threads, NanoXplore, Nations Technologies, Navitas Semiconductor, Nisshinbo Micro Devices, Parallax, PixArt Imaging, Power Integrations, Prolific, Puya Semiconductor, QuickLogic, Richtek, SambaNova, Sensirion, Silergy, SpacemiT, StarFive, T-Head, Telink, VIA Labs, WCH, Western Design Center, d-Matrix.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/semiconductor-company.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

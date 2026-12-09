# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: single-board computer, development board.

## single-board-computer

70 candidates; 59 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Raspberry Pi ⚠ counts said leak | 0 | 2 | 44 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Nvidia Jetson | 0 | 0 | 10 | 0.40 | leak | counts | npe | — |
| CHIP | 0 | 0 | 15 | 0.40 | leak | counts | leak | — |
| Raspberry Pi 4 | 0 | 0 | 6 | 0.32 | npe | judge | npe | — |
| Arduino | 0 | 0 | 3 | 0.23 | off-by-one | judge | off-by-one | — |
| Orange Pi | 0 | 0 | 2 | 0.18 | off-by-one | judge | off-by-one | — |
| ODROID | 0 | 0 | 2 | 0.18 | npe | judge | npe | — |
| Arduino Uno | 0 | 0 | 1 | 0.12 | off-by-one | judge | off-by-one | — |
| Banana Pi | 0 | 0 | 1 | 0.12 | npe | judge | npe | — |
| LattePanda | 1 | 0 | 1 | 0.12 | race | judge | race | — |
| HiFive Unleashed | 0 | 0 | 1 | 0.12 | race | judge | race | — |
| Arduino Nano ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Intel Galileo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intel Edison ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BeagleBoard ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nano Pi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tinker Board ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| KIM-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SYM-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AIM-65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acorn System 1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Altair 8800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple I ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PandaBoard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| micro:bit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Calliope mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rascal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snowball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cotton Candy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CuBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cubieboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arndale Board ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IGEPv2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OLinuXino ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trim-Slice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Utilite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VoCore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fit-PC ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fit-PC3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Red Pitaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AVR Butterfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MK14 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MYCRO-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorola 68000 Educational Computer Board ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elektor Junior Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COSMAC Elf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELF II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LC80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TEC-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Micro-Professor MPF-I ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microprofessor II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compukit UK101 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nascom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TK-80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMI-80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ferguson Big Board ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tangerine Microtan 65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MEK6800D2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Newbear 77-68 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Explorer/85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IOIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Imagination Creator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SheevaPlug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DreamPlug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GuruPlug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NE-Z80 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Patinho Feio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arduboy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gumstix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| COSMAC VIP | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Raspberry Pi (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## single-board-computer
_Name a single-board computer_

Works on my machine:
- [ ] Altair 8800
- [ ] Apple I
- [ ] KIM-1
- [ ] other: 

Bit Flip:
- [ ] Patinho Feio
- [ ] Newbear 77-68
- [ ] TK-80
- [ ] Explorer/85
- [ ] Tangerine Microtan 65
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 41 |
| harvest | done | 0 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 32 |
| recall | failed | 101 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## single-board-computer
_Name a single-board computer_

Works on my machine:
- [ ] Altair 8800
- [ ] Apple I
- [ ] KIM-1
- [ ] other: 

Bit Flip:
- [ ] Patinho Feio
- [ ] Newbear 77-68
- [ ] TK-80
- [ ] Explorer/85
- [ ] Tangerine Microtan 65
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 41 |
| harvest | done | 0 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 32 |
| recall | failed | 12 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-07 00:10 UTC, scripts/bank/resource.py (pipeline v1, 2f6d1d53). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 85 -> 85 (0 added). Scope: existing.
- Head recall (probe of 50): 26 -> 26 playable. Still missed (no source names them; add by hand if they belong): Raspberry Pi Compute Module, Rock Pi, Pine64, Le Potato, Pine A64, Banana Pi BPI-M2, Arduino Due, Arduino Leonardo, Jetson TX2, Jetson Orin, Google Coral Dev Board, Jetson Xavier NX, UP Board, PC/104, HiFive1, VisionFive, Milk-V, BeagleV, PYNQ-Z1, Dyna-micro, ESP32-DevKitC, Teensy, STM32 Nucleo, Particle Photon.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: Embedded Linux, Single-board computers, Early microcomputers, Educational hardware, Arduino.
- Cost: 1 calls, 6,224 tokens in, 7,334 out; 34 s wall (memory 32s, sources 2s).

### Added, by tier

## single-board-computer
_Name a single-board computer_

Works on my machine:
- [ ] Altair 8800
- [ ] Apple I
- [ ] KIM-1
- [ ] other: 

Bit Flip:
- [ ] Patinho Feio
- [ ] Newbear 77-68
- [ ] TK-80
- [ ] Explorer/85
- [ ] Tangerine Microtan 65
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 41 |
| harvest | done | 0 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 32 |
| recall | failed | 92 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## single-board-computer
_Name a single-board computer_

Works on my machine:
- [ ] Altair 8800
- [ ] Apple I
- [ ] KIM-1
- [ ] other: 

Bit Flip:
- [ ] Patinho Feio
- [ ] Newbear 77-68
- [ ] TK-80
- [ ] Explorer/85
- [ ] Tangerine Microtan 65
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 41 |
| harvest | done | 0 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 32 |
| recall | failed | 12 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): Raspberry Pi Compute Module, Raspberry Pi Pico 2, Rock Pi, Pine64, PocketBeagle, Libre Computer Le Potato, Arduino Due, Arduino Leonardo, Arduino Zero, Arduino Yún, Arduino Pro Mini, Jetson TX2, Jetson Orin, Google Coral Dev Board, Jetson Xavier NX, Jetson AGX Orin, UP Board, MinnowBoard, Intel Joule, HiFive1, VisionFive, Milk-V, BeagleV, PYNQ-Z1, Parallella, ZedBoard, Dyna-micro, SDK-85, Teensy, ESP32-DevKitC, STM32 Nucleo, Particle Photon, Netduino, Pyboard, Raspberry Pi 500, Raspberry Pi Model B, ROCK64, Khadas VIM, Arduino Duemilanove, LilyPad Arduino, Arduino Portenta H7, NVIDIA Jetson AGX Xavier, NVIDIA Jetson TX1, Google Coral Dev Board Mini, UDOO x86, Sipeed MAIX, Digilent Arty A7, Terasic DE10-Nano, Nascom 1, Heathkit ET-3400, Adafruit Feather, TI LaunchPad, Seeed Studio XIAO.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/single-board-computer.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:52 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (138): 8devices Carambola 3, 8devices Kiwi DVK, 96Boards Avenger96, 96Boards DragonBoard 410C, 96Boards MediaTek X20, 96Boards Stinger96, ADI Engineering Coyote, ADI Engineering Pronghorn SBC210, ADICUP3028, ADICUP360, AMD Alchemy DBAu1000, ASUS Tinker Board 2S, ASUS Tinker Edge R, ASUS Tinker Edge T, Abicom Scorpion SC1750, Abicom Scorpion SC300M, Acme Systems Arietta G25, Acme Systems Fox Board G20, Allo Sparky, Arduino MKR1000, Arduino Uno WiFi Rev2, ArmSoM Sige1, ArmSoM Sige5, ArmSoM Sige7, Atmel AT91SAM9G15-EK, Atmel AT91SAM9G20-EK, Atmel AT91SAM9G35-EK, Atmel AT91SAM9M10-G45-EK, BBFuino, Banana Pi BPI-CanMV-K230D-Zero, Banana Pi BPI-R2 Pro, Banana Pi BPI-R2, Banana Pi BPI-R3 Mini, Banana Pi BPI-R3, Banana Pi BPI-R4 Pro 4E, Banana Pi BPI-R4 Pro 8X, Banana Pi BPI-R4 Pro, Banana Pi BPI-R64, Banana Pi BPI RT2, Banana Pi BPI RV2, Banana Pi BPI S64, Banana Pi BPI WiFi 6 Mini, Banana Pi BPI-6204, BeagleBoard BeagleV-Fire, BeagleBoard X15, BeagleBoard xM, BeagleBone AI, BeagleBone AI-64, BeagleBone Black Wireless, BeagleV-Ahead, Boundary Devices Hydrogen, Boundary Devices Nitrogen6 VM, CT UNO, Calao Systems USB-A9260, Canaduino Uno Bone, Compex AP-DK03, Compex AP148, Compex AP161, Compex CP01, Compex CP03, Controllino, Cubieboard2, Cuteduino, CY8CKIT-042 PSoC 4 Pioneer Kit, DAQduino, Digilent Zybo Z7-10, Digilent Zybo Z7-20, Digilent Zybo, Digispark, Elektor Platino, Embest SBC-EC9100, FA-DUINO, Femtoduino, Firefly ROC-RK3328-CC, Firefly ROC-RK3399-PC, Freeduino MEGA2560, Freeduino Lite v2, Freeduino MaxSerial, Freeduino Serial, Freeduino Through-Hole, Freeduino USB Mega 2560, Freescale Freedom, GSTduino, Gateworks Ventana GW5100, Gateworks Ventana GW5200, Gateworks Ventana GW5300, Gateworks Ventana GW5310, Gateworks Ventana GW5400, Gateworks Ventana GW5410, GlobalScale ESPRESSObin v5, GlobalScale ESPRESSOBin v7, GlobalScale OpenRD Client, GlobalScale OpenRD Ultimate, Illuminato Genesis [ 101 ], MQmaker WiTi Board v2.0 512MB, MaxBlitz, chipKIT Wi-Fire, Microduino, NB1A [ 198 ], NB2A [ 199 ], Arduino Nano RP2040 Connect, Oak Micros om328p [ 201 ], OpenEnergyMonitor emonTx, Pandauino?, Arduino Portenta Machine Control, RainbowBit, Rhino Mini 328PB, SAM15x15, ST Freeduino Robotics Board, SainSmart Mega 2560, Seeeduino Lotus, ShieldBuddy TC275, Spider Controller, TAIJIUINO Due Pro, Technologic Systems TS-8150-4600, UDOO, UniElec U7621-06, UniElec U7623-02, VIA APC, VoCore 1, VoCore 2 Lite, VoCore 2 Ultimate, WIOT, WTFduino, Wandboard Pico, Wattuino Nanite, Wattuino Pro Mini PB, Whisper Node AVR, Whisper Node LoRa, XLR8, ESPRESSObin, MOCHAbin, YourDuino RoboRED, eDOTcore, Ethernut 5, evive, iDuino, panStamp.
- Folded into an existing answer as an alias (2): Intel Galileo Gen 2 -> Intel Galileo, NVIDIA Jetson TX2 module -> Jetson TX2.
- Rejected to design/inbox-rejected/single-board-computer.md: 4.
- Left for you in the Inbox: 46 (46 unsure, 0 titles to name, 0 clash with a tiered name).

## single-board-computer
_Name a single-board computer_

Works on my machine:
- [ ] Altair 8800
- [ ] Apple I
- [ ] KIM-1
- [ ] other: 

Bit Flip:
- [ ] Patinho Feio
- [ ] Newbear 77-68
- [ ] TK-80
- [ ] Explorer/85
- [ ] Tangerine Microtan 65
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 41 |
| harvest | done | 0 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 31 |
| recall | done | 14 |
| links | done | 0 |
| precision | done | 24 |
| search | done | 3 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/single-board-computer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (COSMAC VIP; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 66, pass B kept 69 of 1206 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | head 27/27 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 87/88 (99%); 1 Inbox-only, 0 added to the Inbox; misses: PC/104 (design/recall/single-board-computer-probe.md) |
| link coverage | PASS | 66/139 answers have an article (0 found now) (47%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 139 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | personal-computer-1970s: 21/139 (15%) already score there, e.g. sym-1, aim-65, acorn system 1, mycro-1, elektor junior computer |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 21 | 21 |
| Memory leak | 20 | 20 |
| Race condition | 30 | 30 |
| Heisenbug | 64 | 64 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/single-board-computer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: COSMAC VIP**: first: Joseph Weisbecker created the CHIP-8 interpreted language for the RCA COSMAC VIP in 1977, and CHIP-8 is still a standard first project for people writing emulators.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: KIM-1: Strongest case it is just normal: it is a well-documented 1976 MOS/Commodore board that retro-computing hobbyists would type sincerely as a known single-board computer, and it has no in-joke or shibboleth reputation of its own, only the specialist fact that it launched hobby 6502 computing, so it fails test 3; the pick does not hold.

Contenders:

- Bit Flip: MK14: first: The MK14, sold by Clive Sinclair's Science of Cambridge, was Sinclair's first computer and came before the ZX80.
- Bit Flip: TK-80: other: NEC's TK-80 kit of 1976 sold far beyond its engineering audience and is credited with starting Japan's personal-computer boom, which led to NEC's PC-8001.
- Works on my machine: Altair 8800: Typing it signals history knowledge, but it is famous enough that many players would give it sincerely, so it fails the sincere-answer test.
- Works on my machine: Apple I: Typing it signals Woz-lineage knowledge, but it is too widely known to signal anything beyond the obvious answer.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## single-board-computer
_Name a single-board computer_

Works on my machine:
- [ ] Altair 8800
- [ ] Apple I
- [ ] KIM-1
- [ ] other: 

Bit Flip:
- [ ] Patinho Feio
- [ ] Newbear 77-68
- [ ] TK-80
- [ ] Explorer/85
- [ ] Tangerine Microtan 65
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 41 |
| harvest | done | 0 |
| filter | done | 42 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 39 |
| aliases | done | 31 |
| recall | done | 55 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 4 |
| report | running |  |

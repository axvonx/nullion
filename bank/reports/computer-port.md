# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: port, connector, socket, plug.

## computer-port

77 candidates; 55 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| USB | 242 | 15 | 26 | 1.00 | off-by-one | counts | off-by-one | — |
| serial port | 139 | 13 | 11 | 1.00 | off-by-one | counts | npe | — |
| parallel port ⚠ counts said off-by-one | 157 | 10 | 6 | 1.00 | leak | judge (override) | leak | — |
| HDMI | 50 | 2 | 4 | 0.67 | npe | counts | off-by-one | — |
| VGA ⚠ counts said leak | 13 | 1 | 4 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| RCA | 1 | 0 | 6 | 0.43 | off-by-one | judge | off-by-one | — |
| Modular connector | 0 | 3 | 1 | 0.37 | leak | judge | leak | — |
| SATA | 25 | 0 | 2 | 0.36 | leak | counts | npe | — |
| S-Video | 4 | 0 | 3 | 0.35 | leak | judge | leak | — |
| USB Type-C ⚠ counts said race | 29 | 1 | 0 | 0.25 | off-by-one | judge (override) | off-by-one | — |
| game port | 15 | 1 | 0 | 0.23 | race | counts | leak | — |
| SMA connector | 2 | 2 | 0 | 0.23 | leak | judge | leak | — |
| F connector | 2 | 1 | 0 | 0.16 | leak | judge | leak | — |
| Attachment Unit Interface | 0 | 0 | 1 | 0.14 | npe | judge | npe | — |
| N connector | 0 | 0 | 1 | 0.14 | race | judge | race | — |
| Parallel ATA | 0 | 0 | 1 | 0.14 | leak | judge | leak | — |
| Edge connector | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| DVI ⚠ counts said heisenbug | 15 | 0 | 0 | 0.11 | npe | judge (override) | npe | — |
| DisplayPort ⚠ counts said heisenbug | 13 | 0 | 0 | 0.11 | off-by-one | judge (override) | off-by-one | — |
| FireWire | 7 | 0 | 0 | 0.08 | leak | judge | leak | — |
| PS/2 | 4 | 0 | 0 | 0.07 | off-by-one | judge | off-by-one | — |
| BNC connector | 4 | 0 | 0 | 0.07 | leak | judge | leak | — |
| Phone connector | 4 | 0 | 0 | 0.07 | npe | judge | npe | — |
| TOSLINK | 2 | 0 | 0 | 0.04 | npe | judge | npe | — |
| SCART | 1 | 0 | 0 | 0.03 | npe | judge | npe | — |
| SCSI connector | 1 | 0 | 0 | 0.03 | leak | judge | leak | — |
| Mini DisplayPort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mini-DVI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mini-VGA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XLR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| D-subminiature ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DB13W3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mini-DIN connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIN connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Molex connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SATA Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| U.2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Very-high-density cable interconnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TNC connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MCX connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MMCX connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMB connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SHV connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LEMO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hirose U.FL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Belling-Lee connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Registered jack ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Speakon connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EtherCON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berg connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amiga video connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Display Connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XJACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micro ribbon connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HDI-45 connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MICTOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DMS-59 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia Pop-Port ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Concentric twinax connector | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Coaxial power connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microdot connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mobile High-Definition Link ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Micro-DVI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VESA Enhanced Video Connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VESA Digital Flat Panel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JST connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIN 41612 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EAD socket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Banana connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| D-Terminal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UEXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pmod Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data link connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HDCI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CCJ connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amphenol connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): VGA (counts said leak, now off-by-one), USB Type-C (counts said race, now off-by-one), DisplayPort (counts said heisenbug, now off-by-one), DVI (counts said heisenbug, now npe), parallel port (counts said off-by-one, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## computer-port
_Name a computer port or connector_

Works on my machine:
- [ ] Registered jack
- [ ] Attachment Unit Interface
- [ ] Very-high-density cable interconnect
- [ ] MICTOR
- [ ] Speakon connector
- [ ] DMS-59
- [ ] other: 

Bit Flip:
- [ ] Concentric twinax connector
- [ ] Micro ribbon connector
- [ ] Nokia Pop-Port
- [ ] Apple Display Connector
- [ ] XJACK
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 23 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 14 |
| aliases | done | 34 |
| recall | failed | 76 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## computer-port
_Name a computer port or connector_

Works on my machine:
- [ ] Registered jack
- [ ] Attachment Unit Interface
- [ ] Very-high-density cable interconnect
- [ ] MICTOR
- [ ] Speakon connector
- [ ] DMS-59
- [ ] other: 

Bit Flip:
- [ ] Concentric twinax connector
- [ ] Micro ribbon connector
- [ ] Nokia Pop-Port
- [ ] Apple Display Connector
- [ ] XJACK
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 23 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 14 |
| aliases | done | 34 |
| recall | failed | 5 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): Centronics, GPIB (IEEE-488), Commodore serial bus port, ADB, Mini SAS, HD-68, IEC C14, Edison plug, Schuko, ATX 24-pin, MagSafe, Micro-USB, USB Type-B.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computer-port.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): LC connector, SC connector, ST connector.
- Folded into an existing answer as an alias (2): Mini HDMI -> HDMI, USB Micro-A -> USB.
- Rejected to design/inbox-rejected/computer-port.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:42 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Winchester connector, SFF-8482, 12VHPWR, Apple 30-pin dock connector, Surface Connect.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computer-port.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:10 UTC (Sonnet; precision check 8/10, second sample 6/10; flagged (stayed in the Inbox): FME (FME is an RF coaxial connector in Category:RF connectors. It is not a computer port, and the D-subminiature page listing is a spurious match.); SMB (SMB here is the SubMiniature version B RF connector. The bare name collides with the Server Message Block protocol, which is out of scope, and the D-subminiature page listing is a spurious match.); SHV (High-voltage RF coax connector (Safe High Voltage) for instrumentation, not a computer port or connector; out of scope.); TNC (RF threaded coax connector; not a computer port per se, out of scope.); SMA (RF coaxial connector for microwave/antennas; generic RF, not a computer port. Out of scope for computer ports, though used on routers' antennas.); Hirose W.FL (Evidence article is for Hirose U.FL; W.FL is a listing without its own article, and is a miniature RF coax connector for internal antennas, not a computer port. Likely variant/not well-established.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): Centronics port -> Centronics, DIN 5-pin -> DIN-5, DVI-A -> DVI.
- Rejected to design/inbox-rejected/computer-port.md: 14.
- Left for you in the Inbox: 54 (54 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:21 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): SDI (Serial digital interface is a signalling standard; it uses BNC connectors. Protocol named without a connector, out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (30): 2.5 mm TRS, NEMA 5-15, Dock connector, 6.35 mm jack, TRRS, 13W3, 8-pin DIN, AUI, AV Multi, Apple AAUI, Belling-Lee, D-Sub, DA-15, DB-15, DB-19, DC-37, DIN, Euroblock, GPMI, HDI-45, LFH, MMCX, P&D, SpaceWire, TNC, TRS connector, Mini-UHF, SuperMHL, Hex-Bus, LEMO 00.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computer-port.md: 4.
- Left for you in the Inbox: 26 (26 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): SHV (SHV is a high-voltage RF coax connector (Safe High Voltage) used in lab and detector equipment, not a computer port; the D-sub page mention is a passing reference. Out of the computer connector scope.); MHF (Source is the D-subminiature page, where MHF is a Hirose micro RF coax connector series, not a computer port; weak evidence, the Wikipedia namesake is a virus. Likely not a computer port and unclear.); SMC (SMC is a small RF coaxial connector (Sub-Miniature C), not a computer port or connector; the kernel line smc_pnetid_by_dev_port is an unrelated function. Ambiguous short name.); RP-SMA (Reverse-polarity variant of SMA; a variant of another answer, so an alias rather than a new entry.))

- Accepted into their suggested tiers as (auto), no source names them (24): 6P2C, FME, Hirose W.FL, RP-TNC, SMA, SMB, 3.5mm TRS, 7/16 DIN, DIN 1.0/2.3, DockPort, Enhanced mini-USB, FC connector, GG45, Keystone module, MMJ, Motorola connector, Multimedia extension connector, Palm Multi-Connector, Palm Universal Connector, Pin header, PoweredUSB, TERA, TagConnect, VESA Plug and Display.
- Folded into an existing answer as an alias (1): Twin BNC -> BNC connector.
- Rejected to design/inbox-rejected/computer-port.md: 1.
- Left for you in the Inbox: 33 (33 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:39 UTC (Sonnet; its 21 unsure to Opus, which answered 21; precision check 4/10, second sample 5/5; flagged (stayed in the Inbox): Digital Control Bus (Described as a proprietary MIDI-like electronic port, but it is a control bus/protocol (Oberheim DCB) rather than a connector named by its form factor; the DIN-5 connector is the actual plug.); Twinax (Twinaxial cabling is a cable type; the connector is the twinax connector, but the bare name denotes cable, which the scope excludes when named only by cable type.); X2 transceiver (A 10G modular optical transceiver module, not a port or connector; same reasoning as GBIC.); IDC (Insulation-displacement contact is a termination method, not a named port or connector; the D-sub page mention is about IDC-terminated ribbon connectors. Also under 3 characters is not an issue but it is a generic technique.); GBIC (A hot-swappable transceiver module standard, not a port or connector itself; it plugs into a slot but is a module type, so out of scope.); Small Form-factor Pluggable (SFP) (A transceiver module standard and cage, not a connector named as a port; also it is an alias-style duplicate of SFP/GBIC family modules, so excluded as module.))

- Accepted into their suggested tiers as (auto), no source names them (9): CoaXPress, DiiVA, Gigabit Video Interface, TRRS connector, Feature connector, HSSI, OpenLDI, Unified Display Interface, Video-in video-out.
- Folded into an existing answer as an alias (2): RP-SMA -> SMA connector, Telephone jack and plug -> RJ-11.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computer-port.md: 10.
- Left for you in the Inbox: 12 (12 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:16 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 7/8; flagged (stayed in the Inbox): Triax (Triax is a cable type (triaxial cable), not a computer port or connector named by a connector standard; the source is a D-subminiature page list. Not a clear member.))

- Accepted into their suggested tiers as (auto), no source names them (7): TRS phone connector, Digital Interface for Video and Audio, Amphenol 50-pin, Commodore 64 user port, IEC C7, IEEE 1284-C, Shugart floppy connector.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computer-port.md: 0.
- Left for you in the Inbox: 10 (10 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:51 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (81): SCSI, Triax, GBIC, 1 MHz bus, 12V-2x6, 4-pin PWM fan connector, ARM 20-pin JTAG, ATX12V 4-pin, Anderson Powerpole, Apple II game I/O connector, Atari SIO, Atari ST ACSI port, BBC Micro Tube, BS 6312, Cisco Smart Serial, Cortex Debug connector, DB-23, DB-60, Datasette port, Dreamcast controller port, E2000, EPS12V, ESCON connector, Econet port, FDDI MIC, FFC connector, FastPort, Game Link port, GameCube controller port, Grove connector, HP-HIL, HTC ExtUSB, IBM data connector, IDC connector, IEC C5, JST PH, JST XH, LFH-60, M34, MCIO, MPO, MT-RJ, MU connector, NES controller port, Nintendo 64 controller port, Nintendo AV Multi Out, OCuLink, OSFP, PCIe 8-pin power connector, PDMI, PlayStation AV Multi Out, PlayStation controller port, QSFP, Qwiic, RJ-21, SATA power connector, SCA-80, SFF-8088, SFF-8643, SFF-8644, SFP, SNES controller port, STEMMA QT, SlimSAS, Smart Connector, Sony Ericsson Fast Port, Sun DIN-8, Wii Nunchuk connector, 12VHPWR connector, AT power connector, ATX auxiliary power connector, ATX main power connector, ATX12V, ATX12V / EPS12V power connector, Berg floppy connector, FireWire 800, Floppy drive connector, IEC 62700, Molex Mini-Fit Jr, 8-pin EPS12V connector, Serial ATA power connector.
- Folded into an existing answer as an alias (1): Peripheral power connector -> Molex connector.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computer-port.md: 15.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (6): VIVO -> Video-in video-out, Amiga video port -> DB-23, P8/P9 -> AT power connector, +12 V Power Connector -> ATX12V, 6-pin / 8-pin PCIe power connector -> PCIe 8-pin power connector, P4 connector -> ATX12V / EPS12V power connector.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/computer-port.md: 5.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/computer-port.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Concentric twinax connector; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 78, pass B kept 69 of 1030 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted |
| head recall | PASS | head 41/42 common and mid probe answers playable (98%); all depths 56/64 (88%); 8 Inbox-only, 0 added to the Inbox; misses: Mini HDMI, 2.5 mm TRS, LC connector, SC connector, ST connector, NEMA 5-15, USB Micro-A, Dock connector (design/recall/computer-port-probe.md) |
| link coverage | PASS | 75/105 answers have an article (0 found now) (71%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 105 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 8 | 8 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 16 | 16 |
| Memory leak | 20 | 20 |
| Race condition | 21 | 21 |
| Heisenbug | 39 | 39 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 8.

Source gaps (report only, adopting a source is the owner's call): 10 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/computer-port.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Concentric twinax connector**: A real but rarely seen coaxial-style connector with a concentric pin-and-shell layout that almost nobody would name unprompted.
- **Works on my machine: none**: No candidate is a famous oddity, in-joke, or cult story; the strongest names are just obscure or historically notable, which the rule says does not qualify.

Contenders:

- Bit Flip: Micro ribbon connector: A real, obscure D-style ribbon connector family that is almost never named outside specialist or legacy contexts.
- Bit Flip: XJACK: A little-known proprietary panel jack that few players would recognise, making it a plausible deep-cut pick.
- Bit Flip: Nokia Pop-Port: A proprietary Nokia phone connector that is real and verifiable but uncommon outside mobile-history trivia.
- Works on my machine: Banana connector: Its fruit-shaped name is whimsical, but it is a plain, common plug rather than a known oddity or story.
- Works on my machine: Registered jack: The RJ-family name is widely known and sometimes misused, but it is ordinary networking knowledge rather than a clever reach.
- Works on my machine: Belling-Lee connector: Its name comes from a British company and is a neat trivia tidbit, though it is not a famous in-joke or cult reference.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computer-port
_Name a computer port or connector_

Works on my machine:
- [ ] Registered jack
- [ ] Attachment Unit Interface
- [ ] Very-high-density cable interconnect
- [ ] MICTOR
- [ ] Speakon connector
- [ ] DMS-59
- [ ] other: 

Bit Flip:
- [ ] Concentric twinax connector
- [ ] Micro ribbon connector
- [ ] Nokia Pop-Port
- [ ] Apple Display Connector
- [ ] XJACK
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 23 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 14 |
| aliases | done | 33 |
| recall | done | 4 |
| links | done | 0 |
| precision | done | 22 |
| search | done | 0 |
| report | running |  |

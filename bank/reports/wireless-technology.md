# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: wireless, radio, RFID, infrared, standard.

## wireless-technology

75 candidates; 26 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Wi-Fi | 19 | 3489 | 994 | 1.00 | off-by-one | counts | off-by-one | — |
| RFID | 4 | 10600 | 448 | 0.95 | off-by-one | counts | off-by-one | — |
| Bluetooth | 11 | 301 | 304 | 0.88 | off-by-one | counts | off-by-one | — |
| Zigbee | 5 | 747 | 237 | 0.88 | off-by-one | counts | off-by-one | — |
| Free-space optical communication ⚠ counts said npe | 0 | 1588 | 297 | 0.77 | race | judge (override) | race | — |
| Thread | 8 | 28 | 342 | 0.77 | npe | counts | leak | — |
| LoRa | 0 | 372 | 1662 | 0.72 | npe | counts | npe | — |
| NFC | 5 | 94 | 92 | 0.71 | npe | counts | off-by-one | — |
| Ultra-wideband | 0 | 410 | 148 | 0.65 | npe | counts | leak | — |
| ANT+ ⚠ counts said npe | 0 | 298 | 152 | 0.64 | race | judge (override) | race | — |
| WiMAX ⚠ counts said npe | 0 | 320 | 91 | 0.61 | race | judge (override) | race | — |
| Ambient backscatter ⚠ counts said npe | 0 | 171 | 137 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| 6LoWPAN | 2 | 79 | 26 | 0.55 | leak | counts | race | — |
| Bluetooth Low Energy | 0 | 56 | 119 | 0.53 | leak | counts | leak | — |
| LoRaWAN | 0 | 57 | 78 | 0.51 | leak | counts | race | — |
| Dedicated short-range communications | 0 | 43 | 67 | 0.48 | leak | counts | race | — |
| WiGig | 0 | 45 | 60 | 0.48 | leak | counts | race | — |
| ReFLEX ⚠ counts said leak | 0 | 15 | 55 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Qi | 0 | 20 | 30 | 0.39 | leak | counts | npe | — |
| IEEE 802.22 ⚠ counts said leak | 0 | 50 | 6 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| DECT | 0 | 42 | 6 | 0.33 | leak | counts | leak | — |
| TETRA | 0 | 17 | 10 | 0.31 | race | counts | race | — |
| Wi-Fi Direct | 1 | 4 | 10 | 0.31 | race | counts | race | — |
| Li-Fi ⚠ counts said race | 0 | 15 | 7 | 0.29 | npe | judge (override) | npe | — |
| HiperMAN | 0 | 32 | 3 | 0.28 | race | counts | race | — |
| WirelessHART | 0 | 11 | 7 | 0.27 | race | counts | heisenbug | — |
| Digital mobile radio | 0 | 40 | 1 | 0.25 | race | counts | race | — |
| Sigfox ⚠ counts said heisenbug | 0 | 1 | 14 | 0.21 | leak | judge (override) | leak | — |
| ISA100.11a | 0 | 12 | 2 | 0.21 | heisenbug | counts | heisenbug | — |
| Microwave transmission | 0 | 6 | 4 | 0.21 | leak | judge | leak | — |
| IEEE 802.20 | 0 | 3 | 4 | 0.18 | heisenbug | judge | heisenbug | — |
| DASH7 | 0 | 4 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| IrDA | 0 | 5 | 2 | 0.17 | npe | judge | npe | — |
| Wireless USB ⚠ counts said heisenbug | 0 | 20 | 0 | 0.17 | leak | judge (override) | leak | — |
| Z-Wave | 0 | 2 | 4 | 0.17 | npe | judge | npe | — |
| Wi-SUN | 0 | 2 | 4 | 0.17 | heisenbug | judge | heisenbug | — |
| Weightless | 0 | 1 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| D-STAR | 0 | 1 | 4 | 0.14 | race | judge | race | — |
| SAE J2954 | 0 | 5 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| WaveLAN | 1 | 2 | 0 | 0.12 | heisenbug | judge | heisenbug | — |
| OCARI | 0 | 6 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| HomeRF | 0 | 4 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| EnOcean | 0 | 1 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| NearLink | 0 | 3 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| ONE-NET | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| AX.25 | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| IQRF | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Near-field magnetic induction communication | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Mioty | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Gi-Fi | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| MIFARE | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| FeliCa | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| FT8 | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Local multipoint distribution service | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Insteon | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| CT2 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ALOHAnet | 0 | 1 | 0 | 0.04 | bitflip | pin | race | — |
| AirFuel | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Rezence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WiSA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Power Matters Alliance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NB-Fi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MiWi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WirelessHD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TSMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CT1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WREL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RC-5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meteor burst communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tropospheric scatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wireless Home Digital Interface ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NXDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M17 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PACTOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radioteletype ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Sigfox (counts said heisenbug, now leak), Li-Fi (counts said race, now npe), Free-space optical communication (counts said npe, now race), WiMAX (counts said npe, now race), ANT+ (counts said npe, now race), Wireless USB (counts said heisenbug, now leak), Ambient backscatter (counts said npe, now heisenbug), ReFLEX (counts said leak, now heisenbug), IEEE 802.22 (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 07:59 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/wireless-technology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (ALOHAnet; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/wireless-technology.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 83, pass B kept 107 of 2559 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | head 22/26 well-known probe answers playable (85%, bar 80% for claude-sonnet-5-5); all depths 46/64 (72%); 2 Inbox-only, 16 added to the Inbox; misses: Microwave point-to-point link, IEEE 802.20, Wibree, IEEE 802.15.6, RF4CE, EPC Gen2, ISO 14443, TransferJet, ISO 15693, ISO 18000, Ingenu RPMA, Telensa ... (design/recall/wireless-technology-probe.md) |
| link coverage | PASS | 42/57 answers have an article (42 found now) (74%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 57 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | ieee-802-standard: 6/57 (11%) already score there, e.g. bluetooth, wi-fi, zigbee, wigig, wimax; network-protocol: 6/57 (11%) already score there, e.g. bluetooth, wi-fi, zigbee, z-wave, 6lowpan |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 9 | 9 |
| Race condition | 10 | 10 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 34.

Source gaps (report only, adopting a source is the owner's call): 18 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/wireless-technology.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: ALOHAnet**: first: ALOHAnet, operational at the University of Hawaii in 1971, was the first wireless packet-data network, and its ALOHA protocol inspired Ethernet.
- **Works on my machine: none**: Li-Fi, Sigfox, IrDA, Z-Wave, Zigbee and LoRa are answers an ordinary tech-literate player would type sincerely. The obscure ones, such as AX.25 and FT8, have no widely known in-joke or shibboleth reputation.

Contenders:

- Bit Flip: Meteor burst communications: oddity: Meteor burst communication bounces radio signals off the ionised trails of meteors burning up in the atmosphere, and the USDA's SNOTEL snowpack network has long used it to relay sensor data.
- Bit Flip: Ambient backscatter: feat: In 2013 University of Washington researchers showed battery-free devices communicating with each other by reflecting existing TV broadcast signals, powered only by those same signals.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## wireless-technology
_Name a wireless technology (not cellular)_

Works on my machine:
- [ ] Li-Fi
- [ ] Sigfox
- [ ] WaveLAN
- [ ] IrDA
- [ ] Z-Wave
- [ ] Zigbee
- [ ] LoRa
- [ ] other: 

Bit Flip:
- [ ] Mioty
- [ ] Near-field magnetic induction communication
- [ ] CorDECT
- [ ] WREL
- [ ] Meteor burst communications
- [ ] Gi-Fi
- [ ] EnOcean
- [ ] ALOHAnet
- [ ] HiperLAN
- [ ] Hellschreiber
- [ ] HomeRF
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 30 |
| merge | done | 25 |
| aliases | done | 11 |
| recall | done | 73 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:58 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): RC-5 (Philips RC-5 is an infrared remote-control protocol. Listed in the wireless category, but it is a device remote-control encoding, not a named wireless communication standard like IrDA. Borderline; excluded.))

- Accepted into their suggested tiers as (auto), no source names them (24): TSMP, CT1, WREL, Microwave transmission, D-STAR, Digital mobile radio, NXDN, M17, PACTOR, IEEE 802.20, IEEE 802.15.6, RF4CE, EPC Gen2, ISO 14443, TransferJet, ISO 15693, ISO 18000, Ingenu RPMA, Telensa, Symphony Link, Wireless M-Bus, Visible light communication, Ki Cordless Kitchen, KNX RF.
- Folded into an existing answer as an alias (1): Wibree -> Bluetooth Low Energy.
- Rejected to design/inbox-rejected/wireless-technology.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:35 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (34): MIFARE, ReFLEX, RC-5, Meteor burst communications, Tropospheric scatter, TETRA, FT8, Radioteletype, Optical camera communication, APRS, CIPURSE, Calypso, Consumer IR, Cota, ELTRES, Enhanced ShockBurst, KleerNet, Microwave power transmission, NEC infrared protocol, NET/ROM, Project 25, RC-MM, RONJA, ROSE, Resonant inductive coupling, Ricochet, SIRC, SKAA, TETRAPOL, WIA-PA, Wize, dPMR, iCLASS, io-homecontrol.
- Folded into an existing answer as an alias (3): NFC Wireless Charging -> NFC, Wi-Fi HaLow -> Wi-Fi, APCO Project 25 -> Project 25.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/wireless-technology.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

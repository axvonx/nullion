# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: PDA, handheld, palmtop, pocket computer, Palm, Psion, Zaurus, iPAQ, Pocket PC.

## pda

107 candidates; 94 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| iPAQ | 7 | 4 | 2 | 0.60 | off-by-one | judge | off-by-one | — |
| Apple Newton | 0 | 2 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| PalmPilot | 0 | 3 | 0 | 0.40 | off-by-one | judge | off-by-one | — |
| Palm III | 0 | 2 | 0 | 0.40 | off-by-one | judge | off-by-one | — |
| IBM WorkPad | 0 | 1 | 0 | 0.25 | race | judge | race | — |
| Palm VII | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Palm Tungsten | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Palm Zire | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Palm Treo | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| HP Jornada | 1 | 0 | 0 | 0.20 | npe | judge | npe | — |
| Sony Clié | 1 | 0 | 0 | 0.20 | leak | judge | leak | — |
| Handspring Visor | 1 | 0 | 0 | 0.20 | npe | judge | npe | — |
| Agenda VR3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archos PMA400 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari Portfolio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Avigo 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ben NanoNote ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio BE-300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio Cassiopeia ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Compaq C series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cybiko ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EO Personal Communicator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fossil Wrist PDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Franklin eBookMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Garmin iQue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gemini PDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 200LX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HP 300LX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 620LX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP 95LX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HTC Blue Angel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HTC Magician ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HTC Wizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HTC Universal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HTC Prophet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC Apache ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC TyTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| O2 Xda ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HandEra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Simon | 0 | 0 | 0 | 0.00 | bitflip | pin | leak | — |
| Itsy Pocket Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LifeDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magic Link ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorola Envoy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorola Marco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MobilePro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokia 9210 Communicator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Osaris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palm V ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Palm i705 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Palm m100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Palm m500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Palm TX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amstrad PenPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Philips Nino ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Philips Velo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pocket LOOX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pocket Viewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psion Organiser ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Psion Revo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Psion Series 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Psion Series 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Psion Series 7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Psion Siena ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REX 5000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung SPH-i300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp Wizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sharp Zaurus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| T-Mobile Sidekick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tapwave Zodiac ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vadem Clio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acer N series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dell Axim ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Canon X-07 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio PB-1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tandy Pocket Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Husky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Palm Top PC 110 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pandora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poqet PC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zeos Pocket PC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uConsole ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlackBerry 950 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RIM-900 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eMate 300 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HTC Artemis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC Gene ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC P3600 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC P4350 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zire 22 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trium Mondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HP-71B ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP-75 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TI-74 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ockel Sirius B ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vulcan FlipStart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psion Teklogix Workabout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharp PC-1500 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorola Zoomer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ruputer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toshiba Libretto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toshiba Dynapocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mio P550 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asus P535 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ericsson R380 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sony Ericsson P800 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 00:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/pda.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (IBM Simon; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/pda.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 136, pass B kept 98 of 1479 harvested lines |
| obvious coverage | PASS | 21/21 obvious answers accepted |
| head recall | PASS | head 9/11 well-known probe answers playable (82%, bar 80% for claude-sonnet-5-5); all depths 44/70 (63%); 0 Inbox-only, 26 added to the Inbox; misses: Toshiba e740, Handspring Visor Edge, Sony Clié PEG-NR70, Mitac Mio 168, AlphaSmart Dana, Newton MessagePad 2100, Sharp Zaurus SL-C3000, GRiDPad, Momenta Pentop, Sharp ExpertPad, Casio B.O.S.S., HP 100LX ... (design/recall/pda-probe.md) |
| link coverage | PASS | 94/100 answers have an article (94 found now) (94%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 100 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | pre-iphone-phone: 13/100 (13%) already score there, e.g. nokia 9210 communicator, palm treo, t-mobile sidekick, htc blue angel, htc magician |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 17 | 17 |
| Race condition | 34 | 34 |
| Heisenbug | 37 | 37 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 33.

Source gaps (report only, adopting a source is the owner's call): 27 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/pda.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: IBM Simon**: first: The IBM Simon, sold by BellSouth in 1994, is widely cited as the first smartphone because it combined a cellphone with PDA software on a stylus touchscreen.
- **Works on my machine: none**: No candidate passes all three tests: Apple Newton, PalmPilot, iPAQ and Psion are sincere answers any tech-literate player would type, and the deeper cuts such as Atari Portfolio or HP 200LX have no joke or shibboleth reputation.

Contenders:

- Bit Flip: Atari Portfolio: other: In Terminator 2 (1991), John Connor uses an Atari Portfolio to crack an ATM's PIN, and the Portfolio is often cited as the first IBM PC-compatible palmtop.
- Bit Flip: Fossil Wrist PDA: oddity: Fossil's Wrist PDA ran full Palm OS on a wristwatch, with a tiny stylus tucked into the strap.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## pda
_Name a PDA or handheld computer_

Works on my machine:
- [ ] Psion Series 5
- [ ] Atari Portfolio
- [ ] HP 200LX
- [ ] Sharp Zaurus
- [ ] HP iPAQ
- [ ] Apple Newton
- [ ] iPAQ
- [ ] other: 

Bit Flip:
- [ ] EO Personal Communicator
- [ ] Ben NanoNote
- [ ] Vadem Clio
- [ ] Itsy Pocket Computer
- [ ] Sharp Zaurus
- [ ] iPAQ
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 15 |
| filter | done | 76 |
| compare | done | 0 |
| escalate | done | 34 |
| merge | done | 32 |
| aliases | done | 41 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:01 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): BlackBerry 950, Vulcan FlipStart, Ruputer, Toshiba Dynapocket, Asus P535, Ericsson R380, Toshiba e740, Handspring Visor Edge, Sony Clié PEG-NR70, Mitac Mio 168, AlphaSmart Dana, Sharp Zaurus SL-C3000, GRiDPad, HP 100LX, HP Jornada 568, Zebra MC series, Honeywell Dolphin, Motorola MC9000, Symbol PDT, Intermec CK series, Symbol PPT 2800, Symbol SPT 1500, Datalogic Falcon, Trimble Juno, Juniper Allegro, Psion Teklogix Ikon.
- Folded into an existing answer as an alias (1): Apple Newton MessagePad 2100 -> Apple Newton.
- Rejected to design/inbox-rejected/pda.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:18 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (53): RIM-900, Sharp ExpertPad, Casio B.O.S.S., Ericsson MC218, Unitech PA series, Beepy, Casio FX-702P, Casio FX-850P, Casio PB-100, Casio PB-700, ClockworkPi DevTerm, Dopod 900, DragonBox Pyra, Ericsson MC 16, GPD MicroPC, Geofox One, HP OmniGo 100, Hitachi Persona, Intermec CN3, Intermec CN50, Juniper Systems Archer, Microwriter Agenda, Motorola MC55, Motorola MC75, NEC MobileGear, NTT DoCoMo Sigmarion, Orange SPV M5000, Palm Tungsten T3, Palm m505, Panasonic HHC, PocketCHIP, Psion HC, Royal daVinci, Sharp Mobilon, Sharp PC-1211, Sharp PC-1251, Sharp PC-1403, Sharp PC-E500, Simputer, Sony PalmTop PTC-500, Symbol MC70, Symbol PPT 8800, T-Mobile MDA, Toshiba Genio, Trimble Recon, VTech Helio, Zebra TC51, Microwriter, Sharp PC-1350, Sharp PC-1401, Sharp PC-1600, Sharp PC 3000, Sharp PC-E220.
- Folded into an existing answer as an alias (11): Casio Z-7000 -> Motorola Zoomer, Compaq iPAQ H3600 -> iPAQ, Dell Axim X51v -> Dell Axim, HTC Himalaya -> O2 Xda, Intermec CK3 -> Intermec CK series, Sharp Zaurus PI-3000 -> Sharp Zaurus, Sony Clié PEG-UX50 -> Sony Clié, Symbol PDT 3100 -> Symbol PDT, Tandy Z-PDA -> Motorola Zoomer, Tandy Zoomer -> Motorola Zoomer, Sharp PC-E500S -> Sharp PC-E500.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/pda.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): BlackBerry, Palm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/pda.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

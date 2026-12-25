# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: smartphone, phone, handset.

## smartphone-line

135 candidates; 110 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Nokia Communicator ⚠ counts said off-by-one | 1 | 468 | 1080 | 1.00 | race | judge (override) | race | — |
| Pixel | 1 | 16 | 174 | 0.98 | off-by-one | counts | off-by-one | — |
| HTC Desire ⚠ counts said off-by-one | 1 | 9 | 142 | 0.89 | leak | judge (override) | leak | — |
| MEDIAS ⚠ counts said npe | 0 | 115 | 205 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| iPhone | 0 | 12 | 85 | 0.69 | npe | counts | off-by-one | — |
| Acer Liquid ⚠ counts said npe | 0 | 19 | 12 | 0.60 | race | judge (override) | race | — |
| Galaxy ⚠ counts said leak | 0 | 5 | 33 | 0.51 | off-by-one | judge (override) | off-by-one | — |
| Fujitsu Arrows | 1 | 1 | 2 | 0.38 | race | judge | race | — |
| Photon ⚠ counts said leak | 0 | 3 | 10 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| BlackBerry | 0 | 5 | 4 | 0.36 | npe | judge | npe | — |
| HTC Wildfire | 0 | 4 | 5 | 0.35 | race | judge | race | — |
| Droid | 0 | 3 | 6 | 0.34 | npe | judge | npe | — |
| Micromax Canvas | 0 | 3 | 1 | 0.24 | race | judge | race | — |
| Realme GT | 0 | 0 | 17 | 0.22 | race | counts | leak | — |
| Nexus ⚠ counts said heisenbug | 0 | 0 | 13 | 0.20 | npe | judge (override) | npe | — |
| Huawei Ascend | 0 | 1 | 3 | 0.20 | race | judge | race | — |
| Xiaomi Mi | 0 | 3 | 0 | 0.19 | npe | judge | npe | — |
| Moto | 0 | 0 | 4 | 0.12 | npe | judge | npe | — |
| Samsung BlackJack | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Sidekick | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| Redmi | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| Dell Streak | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Xperia | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| OnePlus | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Alcatel OneTouch | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| HTC One | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Huawei Mate | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Huawei Nova | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Oppo Find | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Oppo Reno | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Lumia ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Poco ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nothing Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ROG Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Razer Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZenFone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PadFone | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Black Shark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Razr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Motorola Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Motorola One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motorola Atrix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motorola Defy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motorola Q ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aquos Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BQ Aquaris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cat phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Regza Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC Evo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HTC Butterfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC Sensation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HTC U ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infobar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Honor Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Huawei IDEOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Huawei P ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Huawei Y ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iQOO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infinix Hot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Infinix Note ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kyocera DIGNO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Urbano ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LG G ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LG K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LG V ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LG Optimus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LG Stylo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LG isai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IdeaPhone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lenovo Phab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lenovo Vibe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meizu M series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meizu MX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meizu PRO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MyPhone Rio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia C series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokia G series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokia N series ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nokia X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nubia Z ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Openmoko ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oppo A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oppo F ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oppo Joy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oppo Neo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oppo R ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panasonic Eluga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATIV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Focus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omnia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Wave ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Z ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Ericsson P series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starmobile Diamond ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vivo NEX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vivo V ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vivo X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vivo Y ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xiaomi Mix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xiaomi Civi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZTE Axon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZTE Blade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LG Vu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Realme X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZTE Grand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RedMagic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokia Eseries ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unihertz Titan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZUK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10.or ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| N-Gage | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Cliq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MPx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Accompli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC Touch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LG Q series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LG W series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LG X series ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Huawei Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Honor Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Huawei Enjoy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maimang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G'zOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC J ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Honor X ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kyocera Honey Bee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micromax Ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MyPhone Agua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Realme C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starmobile Up ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynapocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wickedleak Wammy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dell Venue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Honor View ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Galaxy (counts said leak, now off-by-one), Nexus (counts said heisenbug, now npe), Acer Liquid (counts said npe, now race), HTC Desire (counts said off-by-one, now leak), MEDIAS (counts said npe, now heisenbug), Nokia Communicator (counts said off-by-one, now race), Photon (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## smartphone-line
_Name a smartphone product line or series (e.g. iPhone, Galaxy), current or discontinued_

Works on my machine:
- [ ] BlackBerry
- [ ] Nexus
- [ ] Lumia
- [ ] Droid
- [ ] Nokia Communicator
- [ ] Nothing Phone
- [ ] Xperia
- [ ] Poco
- [ ] N-Gage
- [ ] Nokia Nseries
- [ ] Razr
- [ ] Moto
- [ ] HTC Desire
- [ ] HTC Touch
- [ ] LG Optimus
- [ ] LG G series
- [ ] LG G
- [ ] Xiaomi MIX
- [ ] Huawei Mate
- [ ] Huawei Nova
- [ ] Redmi
- [ ] other: 

Bit Flip:
- [ ] Sidekick
- [ ] Openmoko
- [ ] Sony Ericsson P series
- [ ] PadFone
- [ ] Asus PadFone
- [ ] LG Vu
- [ ] HTC Butterfly
- [ ] Unihertz Titan
- [ ] 10.or
- [ ] Nokia Communicator
- [ ] Nokia Eseries
- [ ] Nokia Cseries
- [ ] Nokia X
- [ ] MING
- [ ] Accompli
- [ ] MPx
- [ ] HTC Touch
- [ ] HTC U
- [ ] Urbano
- [ ] LG W series
- [ ] LG Stylo
- [ ] LG X series
- [ ] LG W
- [ ] LG Q
- [ ] Maimang
- [ ] Xiaomi Civi
- [ ] Huawei Enjoy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 0 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | done | 19 |
| recall | failed | 34 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## smartphone-line
_Name a smartphone product line or series (e.g. iPhone, Galaxy), current or discontinued_

Works on my machine:
- [ ] BlackBerry
- [ ] Nexus
- [ ] Lumia
- [ ] Droid
- [ ] Nokia Communicator
- [ ] Nothing Phone
- [ ] Xperia
- [ ] Poco
- [ ] N-Gage
- [ ] Nokia Nseries
- [ ] Razr
- [ ] Moto
- [ ] HTC Desire
- [ ] HTC Touch
- [ ] LG Optimus
- [ ] LG G series
- [ ] LG G
- [ ] Xiaomi MIX
- [ ] Huawei Mate
- [ ] Huawei Nova
- [ ] Redmi
- [ ] other: 

Bit Flip:
- [ ] Sidekick
- [ ] Openmoko
- [ ] Sony Ericsson P series
- [ ] PadFone
- [ ] Asus PadFone
- [ ] LG Vu
- [ ] HTC Butterfly
- [ ] Unihertz Titan
- [ ] 10.or
- [ ] Nokia Communicator
- [ ] Nokia Eseries
- [ ] Nokia Cseries
- [ ] Nokia X
- [ ] MING
- [ ] Accompli
- [ ] MPx
- [ ] HTC Touch
- [ ] HTC U
- [ ] Urbano
- [ ] LG W series
- [ ] LG Stylo
- [ ] LG X series
- [ ] LG W
- [ ] LG Q
- [ ] Maimang
- [ ] Xiaomi Civi
- [ ] Huawei Enjoy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 0 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | done | 19 |
| recall | failed | 54 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## smartphone-line
_Name a smartphone product line or series (e.g. iPhone, Galaxy), current or discontinued_

Works on my machine:
- [ ] BlackBerry
- [ ] Nexus
- [ ] Lumia
- [ ] Droid
- [ ] Nokia Communicator
- [ ] Nothing Phone
- [ ] Xperia
- [ ] Poco
- [ ] N-Gage
- [ ] Nokia Nseries
- [ ] Razr
- [ ] Moto
- [ ] HTC Desire
- [ ] HTC Touch
- [ ] LG Optimus
- [ ] LG G series
- [ ] LG G
- [ ] Xiaomi MIX
- [ ] Huawei Mate
- [ ] Huawei Nova
- [ ] Redmi
- [ ] other: 

Bit Flip:
- [ ] Sidekick
- [ ] Openmoko
- [ ] Sony Ericsson P series
- [ ] PadFone
- [ ] Asus PadFone
- [ ] LG Vu
- [ ] HTC Butterfly
- [ ] Unihertz Titan
- [ ] 10.or
- [ ] Nokia Communicator
- [ ] Nokia Eseries
- [ ] Nokia Cseries
- [ ] Nokia X
- [ ] MING
- [ ] Accompli
- [ ] MPx
- [ ] HTC Touch
- [ ] HTC U
- [ ] Urbano
- [ ] LG W series
- [ ] LG Stylo
- [ ] LG X series
- [ ] LG W
- [ ] LG Q
- [ ] Maimang
- [ ] Xiaomi Civi
- [ ] Huawei Enjoy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 0 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | done | 19 |
| recall | failed | 67 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 11:45 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 7/10, second sample 6/10; below 90%: every accepted line reviewed (1 more, 0 more flagged); flagged (rejected): Essential Phone (A single model (PH-1), despite the source categories and article.); Palm Centro (A single Palm smartphone model, not a line or series.); Nokia Asha (Chiefly Series 40 feature phones, excluded by scope, though the source category lists some as smartphones.); Motorola A (A model-number prefix spanning varied handsets, including feature phones, not a named smartphone line; no source.); Librem 5 (A single Purism phone model, not a line; the article confirms only that the device exists.); Siemens SX (A model prefix (SX1, SX45), not a marketed product line; no source.); Jolla Phone (Name of a specific Jolla handset, not a product line or series; no source.))

- Accepted into their suggested tiers as (auto), no source names them (14): Realme Number, Tecno Camon, PinePhone, Legion Phone, Volla Phone, SHIFTphone, Ulefone Armor, YotaPhone, Kyocera DuraForce, Palm Pre, Microsoft Kin, Surface Duo, Gionee Elife, Orange SPV.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/smartphone-line.md: 11.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## smartphone-line
_Name a smartphone product line or series (e.g. iPhone, Galaxy), current or discontinued_

Works on my machine:
- [ ] BlackBerry
- [ ] Nexus
- [ ] Lumia
- [ ] Droid
- [ ] Nokia Communicator
- [ ] Nothing Phone
- [ ] Xperia
- [ ] Poco
- [ ] N-Gage
- [ ] Nokia Nseries
- [ ] Razr
- [ ] Moto
- [ ] HTC Desire
- [ ] HTC Touch
- [ ] LG Optimus
- [ ] LG G series
- [ ] LG G
- [ ] Xiaomi MIX
- [ ] Huawei Mate
- [ ] Huawei Nova
- [ ] Redmi
- [ ] other: 

Bit Flip:
- [ ] Sidekick
- [ ] Openmoko
- [ ] Sony Ericsson P series
- [ ] PadFone
- [ ] Asus PadFone
- [ ] LG Vu
- [ ] HTC Butterfly
- [ ] Unihertz Titan
- [ ] 10.or
- [ ] Nokia Communicator
- [ ] Nokia Eseries
- [ ] Nokia Cseries
- [ ] Nokia X
- [ ] MING
- [ ] Accompli
- [ ] MPx
- [ ] HTC Touch
- [ ] HTC U
- [ ] Urbano
- [ ] LG W series
- [ ] LG Stylo
- [ ] LG X series
- [ ] LG W
- [ ] LG Q
- [ ] Maimang
- [ ] Xiaomi Civi
- [ ] Huawei Enjoy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 0 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | failed | 12 |
| recall | failed | 67 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 11:49 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/smartphone-line.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 1 aliases claimed by two candidates were kept on one only: Ascend Y (of Huawei Y, kept by Huawei Ascend)
- Bit Flip / Works on my machine are PRELIMINARY (PadFone; N-Gage): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 235, pass B kept 215 of 7347 harvested lines |
| obvious coverage | PASS | 22/22 obvious answers accepted; skipped: Droid (its names match 2 different answers) |
| head recall | PASS | head 28/35 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 89/91 (98%); 0 Inbox-only, 2 added to the Inbox; misses: iPhone SE, Librem 5, Punkt, Jolla Phone, Fxtec Pro1, LG Velvet, BlackBerry Z, Samsung Galaxy Ace, Motorola A, Siemens SX, Nokia 9000 Communicator, HP iPAQ Voice Messenger (design/recall/smartphone-line-probe.md) |
| link coverage | WARN | 58/153 answers have an article (58 found now) (38%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 153 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 17/153 (11%) already score there, e.g. galaxy, moto, huawei mate, nothing phone, htc desire |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 18 | 18 |
| Race condition | 55 | 55 |
| Heisenbug | 62 | 62 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 8.

Source gaps (report only, adopting a source is the owner's call): 31 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/smartphone-line.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: PadFone**: oddity: Each Asus PadFone was a smartphone that docked into a tablet shell with no processor of its own, so the phone powered the tablet.
- **Works on my machine: N-Gage** (joke): Show-offs type Nokia's gaming phone to invoke the much-mocked 'sidetalking' taco posture, where you held its thin edge to your ear to make a call.

Contenders:

- Bit Flip: Razer Phone: first: The 2017 Razer Phone was the first smartphone with a 120 Hz display.
- Works on my machine: Nokia Communicator: A phone veteran types the clamshell brick with a full keyboard to show they had smartphones in the 1990s, long before the iPhone.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## smartphone-line
_Name a smartphone product line or series (e.g. iPhone, Galaxy), current or discontinued_

Works on my machine:
- [ ] BlackBerry
- [ ] Nexus
- [ ] Lumia
- [ ] Droid
- [ ] Nokia Communicator
- [ ] Nothing Phone
- [ ] Xperia
- [ ] Poco
- [ ] N-Gage
- [ ] Nokia Nseries
- [ ] Razr
- [ ] Moto
- [ ] HTC Desire
- [ ] HTC Touch
- [ ] LG Optimus
- [ ] LG G series
- [ ] LG G
- [ ] Xiaomi MIX
- [ ] Huawei Mate
- [ ] Huawei Nova
- [ ] Redmi
- [ ] other: 

Bit Flip:
- [ ] Sidekick
- [ ] Openmoko
- [ ] Sony Ericsson P series
- [ ] PadFone
- [ ] Asus PadFone
- [ ] LG Vu
- [ ] HTC Butterfly
- [ ] Unihertz Titan
- [ ] 10.or
- [ ] Nokia Communicator
- [ ] Nokia Eseries
- [ ] Nokia Cseries
- [ ] Nokia X
- [ ] MING
- [ ] Accompli
- [ ] MPx
- [ ] HTC Touch
- [ ] HTC U
- [ ] Urbano
- [ ] LG W series
- [ ] LG Stylo
- [ ] LG X series
- [ ] LG W
- [ ] LG Q
- [ ] Maimang
- [ ] Xiaomi Civi
- [ ] Huawei Enjoy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 34 |
| harvest | done | 0 |
| filter | done | 138 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 33 |
| aliases | done | 5 |
| recall | done | 32 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

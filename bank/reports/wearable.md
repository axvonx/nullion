# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: smartwatch, fitness tracker, wearable, smart ring, wristwatch.

## wearable

56 candidates; 36 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Withings | 0 | 2675 | 3405 | 0.80 | npe | counts | npe | — |
| Fitbit | 0 | 11 | 28 | 0.80 | npe | counts | off-by-one | — |
| Polar | 0 | 42 | 15 | 0.73 | npe | counts | npe | — |
| Apple Watch | 0 | 3 | 29 | 0.62 | npe | counts | off-by-one | — |
| Garmin | 0 | 5 | 10 | 0.57 | npe | counts | off-by-one | — |
| Oura | 0 | 4 | 9 | 0.53 | leak | judge | leak | — |
| Samsung Gear | 0 | 1 | 2 | 0.24 | leak | judge | leak | — |
| Pixel Watch | 0 | 0 | 4 | 0.19 | npe | judge | npe | — |
| Pebble | 0 | 0 | 2 | 0.13 | off-by-one | judge | off-by-one | — |
| Samsung Galaxy Watch | 0 | 0 | 2 | 0.13 | off-by-one | judge | off-by-one | — |
| Nike+ FuelBand | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| Timex Datalink | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Jawbone UP | 0 | 1 | 0 | 0.11 | leak | judge | leak | — |
| Xiaomi Mi Band | 0 | 0 | 1 | 0.08 | npe | judge | npe | — |
| Microsoft Band | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Moto 360 | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| LG G Watch | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Fossil Gen | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Bangle.js | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Amazfit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Huawei Watch ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Suunto ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Samsung Galaxy Ring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Galaxy Fit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motoactv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Coros ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asus ZenWatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sony SmartWatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Misfit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qualcomm Toq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lenovo Watch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Casio Databank ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PineTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MetaWatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kreyos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martian Watches ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olio Model One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omate TrueSmart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIMM One ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I'm Watch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM WatchPad | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Fossil Wrist PDA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neptune Pine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZYPAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruputer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BodyMedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Simband ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WakeMate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CMF Watch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TicWatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultrahuman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wahoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Open Smartwatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seiko Data 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smart Personal Objects Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Colmi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 01:48 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/wearable.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: WatchPad was a research prototype that was never sold. Owner: should an unsold prototype series count as a 'product line'? If it does not, Timex Datalink is the clean replacement, with a strong, well-documented CRT-sync oddity.
- Bit Flip / Works on my machine are PRELIMINARY (IBM WatchPad; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/wearable.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 55, pass B kept 49 of 736 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | PASS | head 11/13 well-known probe answers playable (85%, bar 80% for claude-sonnet-5-5); all depths 50/95 (53%); 0 Inbox-only, 45 added to the Inbox; misses: OnePlus Watch, Montblanc Summit, TAG Heuer Connected, Skagen Falster, Wena Wrist, Kronaby, Matrix PowerWatch, Vector Watch, Cookoo Watch, Oppo Watch, Honor MagicWatch, Oppo Band ... (design/recall/wearable-probe.md) |
| link coverage | PASS | 42/57 answers have an article (42 found now) (74%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 57 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 5 | 5 |
| Race condition | 18 | 18 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 45.

Source gaps (report only, adopting a source is the owner's call): 49 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/wearable.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: IBM WatchPad**: first: IBM Research demonstrated a Linux-powered wristwatch in 2000 and followed it with the Citizen co-developed WatchPad 1.5.
- **Works on my machine: none**: Casio Databank is already named in the prompt's accepted examples, so typing it signals nothing. Jawbone UP, Moto 360 and Microsoft Band are sincere answers any tech-literate player would give, and no wearable has a joke or insider reputation the field teases people about.

Contenders:

- Bit Flip: Timex Datalink: oddity: The Timex Datalink, developed with Microsoft, loaded data optically: you held it up to a CRT monitor while the screen flashed patterns of bars.
- Bit Flip: Kreyos: cautionary: Kreyos raised about $1.5 million on Indiegogo in 2013 for its Meteor smartwatch, then shipped late, buggy units and collapsed, a classic crowdfunding cautionary tale.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## wearable
_Name a smartwatch or fitness tracker line_

Works on my machine:
- [ ] Casio Databank
- [ ] Jawbone UP
- [ ] Moto 360
- [ ] Microsoft Band
- [ ] other: 

Bit Flip:
- [ ] Ruputer
- [ ] IBM WatchPad
- [ ] WIMM One
- [ ] Smart Personal Objects Technology
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 0 |
| filter | done | 29 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 30 |
| aliases | done | 10 |
| recall | done | 84 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:55 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): OnePlus Watch, Montblanc Summit, TAG Heuer Connected, Skagen Falster, Wena Wrist, Kronaby, Matrix PowerWatch, Vector Watch, Cookoo Watch, Oppo Watch, Honor MagicWatch, Oppo Band, Realme Band, Basis Peak, Moov Now, Striiv, Sony SmartBand, Razer Nabu, LG Lifeband Touch, Runtastic Orbit, Mio Alpha, Epson Pulsense, Polar Loop, Biostrap, TomTom Runner, Epson Runsense, RingConn, Circular Ring, Movano Evie, Motiv Ring, Ringly, Nimb, Luna Ring, Microsoft SPOT, Watchy, T-Watch, eZ430-Chronos, inPulse.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/wearable.md: 0.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:30 UTC (Sonnet; its 17 unsure to Opus, which answered 16; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (62): Casio Pro Trek, Mio, Magellan Echo, Adidas miCoach, Bryton, Hexiwear, Sensor Watch, Amiigo, Atlas Wristband, Bellabeat Leaf, Breitling Exospace, Bushnell iON, COSMO JrTrack, Cressi Leonardo, DSTIKE Deauther Watch, Diesel On, Epson RC-20, Fastrack Reflex, Fire-Boltt, Fitbug Orb, Frédérique Constant Horological Smartwatch, Gabb Watch, GizmoWatch, GolfBuddy, GoodWatch, HP-01, Healbe GoBe, Heinrichs Weikamp OSTC, Honor Band, Hublot Big Bang e, KOSPET, Kieslect, LEMFO, Louis Vuitton Tambour Horizon, Mares Puck, Mibro, Michael Kors Access, Movado Connect, Noise ColorFit, Oceanic Geo, Ratio iX3M, Redmi Watch, Scubapro Galileo, Seiko MessageWatch, Seiko RC-1000, Shearwater Perdix, Shearwater Teric, Shot Scope, Sony Ericsson LiveView, Spacetalk, TickTalk, Tissot T-Touch Connect, Titan Smart, Tobi Robot Smartwatch, VTech KidiZoom Smartwatch, Voice Caddie, Xplora, ZSWatch, Zeblaze, boAt Storm, boAt Wave, imoo Watch Phone.
- Folded into an existing answer as an alias (1): Amazfit Helio -> Amazfit.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/wearable.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Bluetooth.

## bluetooth-profile

17 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| A2DP ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| HFP ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| AVRCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CSIP | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| GMAP | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| MCP | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| MICP | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| TMAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PAN ⚠ no evidence | 0 | 6 | 5 | 0.00 | off-by-one | judge | off-by-one | — |
| HID ⚠ counts said heisenbug | 12 | 0 | 1 | 0.00 | off-by-one | judge (override) | off-by-one | — |
| BIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DUN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HCRP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): HID (counts said heisenbug, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## bluetooth-profile
_Name a Bluetooth profile_

Works on my machine:
- [ ] GMAP
- [ ] MICP
- [ ] MCP
- [ ] BAP
- [ ] DUN
- [ ] HCRP
- [ ] other: 

Bit Flip:
- [ ] CSIP
- [ ] TMAP
- [ ] BAP
- [ ] MICP
- [ ] GMAP
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 9 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 6 |
| obvious | done | 7 |
| recall | failed | 86 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: WSP (No SIG profile with this name that I can confirm; unsure it exists.).

## Pipeline report

Generated 2026-11-29 07:55 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/bluetooth-profile.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (CSIP; GMAP, MICP, MCP): the owner vets them
- scripts/bank/obvious-draft/bluetooth-profile.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 12, pass B kept 16 of 209 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 52/52 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/bluetooth-profile-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 2/56 answers have a verified link (4%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 56 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 8 | 8 |
| Race condition | 16 | 16 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## bluetooth-profile
_Name a Bluetooth profile_

Works on my machine:
- [ ] GMAP
- [ ] MICP
- [ ] MCP
- [ ] BAP
- [ ] DUN
- [ ] HCRP
- [ ] other: 

Bit Flip:
- [ ] CSIP
- [ ] TMAP
- [ ] BAP
- [ ] MICP
- [ ] GMAP
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 9 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 6 |
| obvious | done | 7 |
| recall | done | 9 |
| dupes | done | 0 |
| links | done | 11 |
| precision | done | 14 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (27): 3D Synchronization Profile, Asset Tracking Profile, Automation IO Profile, Basic Lightness Controller NLC Profile, Basic Scene Selector NLC Profile, Electronic Shelf Label Profile, Calendar, Tasks and Notes Profile, Coordinated Set Identification Profile, Cycling Power Profile, Device Time Profile, Fitness Machine Profile, Generic Health Sensor Profile, Global Navigation Satellite System Profile, Industrial Measurement Device Profile, Insulin Delivery Profile, Internet Protocol Support Profile, Media Control Profile, Mesh Configuration Database Profile, Microphone Control Profile, Object Transfer Profile, Physical Activity Monitor Profile, Ranging Profile, Reconnection Configuration Profile, Weight Scale Profile, Tire Pressure Monitoring System Profile, Voice Assistant Profile, ​​HVAC Integration NLC Profile​.
- Folded into an existing answer as an alias (1): HID over GATT Profile -> HOGP.
- Rejected to design/inbox-rejected/bluetooth-profile.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:49 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Multi-Profile Specification, Extended Service Discovery Profile, Generic Attribute Profile.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/bluetooth-profile.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:51 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Networked Lighting Control Profile, Mesh Profile, IrMC Synchronization Profile.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bluetooth-profile.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:11 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Common ISDN Access Profile, Service Discovery Application Profile.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bluetooth-profile.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:59 UTC (Sonnet; its 1 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bluetooth-profile.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/bluetooth-profile.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

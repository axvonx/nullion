# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: VR, AR, virtual reality, augmented reality, headset, mixed reality.

## xr-headset

52 candidates; 25 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Bigscreen Beyond ⚠ counts said off-by-one | 68 | 320 | 22520 | 1.00 | race | judge (override) | race | — |
| Virtuality ⚠ counts said off-by-one | 390 | 20860 | 12743 | 1.00 | race | judge (override) | race | — |
| HoloLens | 0 | 104 | 148 | 0.80 | npe | counts | off-by-one | — |
| Pico | 2 | 8 | 109 | 0.72 | npe | counts | leak | — |
| Meta Quest | 0 | 23 | 113 | 0.65 | npe | counts | off-by-one | — |
| Google Cardboard ⚠ counts said leak | 0 | 27 | 28 | 0.56 | off-by-one | judge (override) | off-by-one | — |
| HTC Vive ⚠ counts said leak | 0 | 12 | 37 | 0.51 | off-by-one | judge (override) | off-by-one | — |
| IVAS | 0 | 4 | 58 | 0.46 | leak | counts | race | — |
| Google Glass | 0 | 12 | 18 | 0.46 | leak | counts | npe | — |
| Oculus Rift ⚠ counts said leak | 0 | 13 | 14 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| Lynx | 3 | 0 | 14 | 0.42 | leak | counts | race | — |
| Snap Spectacles | 0 | 6 | 16 | 0.39 | leak | counts | leak | — |
| Apple Vision Pro | 0 | 2 | 41 | 0.39 | leak | counts | npe | — |
| Magic Leap | 0 | 4 | 16 | 0.36 | leak | counts | npe | — |
| Samsung Odyssey | 0 | 1 | 42 | 0.36 | leak | counts | race | — |
| Samsung Gear VR | 0 | 6 | 1 | 0.22 | leak | judge | leak | — |
| Google Daydream | 0 | 1 | 4 | 0.19 | race | judge | race | — |
| Meta smart glasses | 0 | 0 | 6 | 0.16 | leak | judge | leak | — |
| PlayStation VR | 0 | 1 | 1 | 0.11 | npe | judge | npe | — |
| Epson Moverio | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| Meta Company | 0 | 1 | 1 | 0.11 | race | judge | race | — |
| EyeTap | 0 | 1 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Vuzix | 0 | 1 | 1 | 0.11 | leak | judge | leak | — |
| Varjo | 0 | 0 | 3 | 0.11 | leak | judge | leak | — |
| Oculus Go | 0 | 0 | 3 | 0.11 | npe | judge | npe | — |
| Xreal | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| Vive Focus | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Valve Index | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| Samsung Galaxy XR | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Sensorama | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| AntVR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Huawei VR Glass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Steam Frame ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sega VR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VFX1 Headgear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ivan Sutherland's head-mounted 3D display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nintendo Labo VR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Galaxy Glasses ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Q-Warrior | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Golden-i ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Iris ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CastAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Daqri Smart Helmet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3Glasses ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deepoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virtual Boy | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| HP Reverb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pimax ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VPL EyePhone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skully ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rokid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lenovo Mirage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Oculus Rift (counts said leak, now off-by-one), HTC Vive (counts said leak, now off-by-one), Google Cardboard (counts said leak, now off-by-one), Bigscreen Beyond (counts said off-by-one, now race), Virtuality (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## xr-headset
_Name a VR or AR headset_

Works on my machine:
- [ ] Virtual Boy
- [ ] Google Glass
- [ ] Ivan Sutherland's head-mounted 3D display
- [ ] Sword of Damocles
- [ ] other: 

Bit Flip:
- [ ] VFX1 Headgear
- [ ] Sega VR
- [ ] Golden-i
- [ ] VPL EyePhone
- [ ] Sensorama
- [ ] Q-Warrior
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 10 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 17 |
| aliases | done | 8 |
| recall | done | 70 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Q-Warrior; Virtual Boy): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 46, pass B kept 50 of 1296 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 19/20 well-known probe answers playable (95%, bar 80% for claude-sonnet-5-5); all depths 39/62 (63%); 23 Inbox-only, 0 added to the Inbox; misses: Fove, StarVR, OSVR, Dell Visor, Atari Jaguar VR, Play For Dream, RealWear, Meta Orion, Atheer AiR, ODG R-7, Lenovo ThinkReality, Viture ... (design/recall/xr-headset-probe.md) |
| link coverage | PASS | 35/51 answers have an article (0 found now) (69%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 51 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 16 | 16 |
| Race condition | 14 | 14 |
| Heisenbug | 10 | 10 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 42.

Source gaps (report only, adopting a source is the owner's call): 23 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/xr-headset.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Q-Warrior**: BAE Systems' helmet-mounted AR display for soldiers is real and documented, but almost nobody outside defense-tech circles would think to type it.
- **Works on my machine: Virtual Boy** (joke): Players type Nintendo's red-monochrome 1995 flop, known for headaches and a tabletop stand, as the category's famous in-joke 'worst headset ever' answer.

Contenders:

- Bit Flip: Golden-i: Kopin's hands-free enterprise headset computer is real and verifiable, but known to very few players.
- Bit Flip: AntVR: A short-lived crowdfunded-era VR headset that almost no one would recall, though it is thinly documented.
- Bit Flip: Sega VR: Sega's announced 1993 headset was never released and is a retro-gaming curiosity, but some players know it.
- Works on my machine: Ivan Sutherland's head-mounted 3D display: Showing-off players cite the 1960s Sword of Damocles as the first HMD, but it is often given sincerely as textbook trivia, and its popular name is not in the candidate list.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## xr-headset
_Name a VR or AR headset_

Works on my machine:
- [ ] Virtual Boy
- [ ] Google Glass
- [ ] Ivan Sutherland's head-mounted 3D display
- [ ] Sword of Damocles
- [ ] other: 

Bit Flip:
- [ ] VFX1 Headgear
- [ ] Sega VR
- [ ] Golden-i
- [ ] VPL EyePhone
- [ ] Sensorama
- [ ] Q-Warrior
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 1 |
| harvest | done | 10 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 17 |
| aliases | done | 8 |
| recall | done | 8 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Meta Orion (Alias of the Orion prototype AR glasses (Meta Orion = Orion); duplicate of the 'Orion' entry.))

- Accepted into their suggested tiers as (auto), no source names them (34): Half Dome, Sony Glasstron, Lenovo Explorer, Zeiss VR One, Merge VR, Telesphere Mask, Headsight, Anduril EagleEye, Fove, StarVR, Dell Visor, Atari Jaguar VR, Play For Dream, Atheer AiR, Osterhout Design Group R-7, Brilliant Labs Frame, Intel Vaunt, North Focals, Avegant Glyph, Windows Mixed Reality, Meta 1, NVIS nVisor SX, Orion, Project Haean, Razer OSVR, Sulon Q, Takara Dynovisor, The Sword of Damocles, VRgineers XTAL, i-glasses, vivo Vision, Wearality Sky, Xiaomi Mi VR, eMagin Z800 3DVisor.
- Folded into an existing answer as an alias (10): Pimax 8K -> Pimax, Varjo Aero -> Varjo, Pico Neo 3 -> Pico, Oculus Rift DK1 -> Oculus Rift, HTC Vive Cosmos -> HTC Vive, HTC Vive Flow -> HTC Vive, Meta Ray-Ban Display -> Meta smart glasses, Oculus Rift DK2 -> Oculus Rift, HTC Vive Pro -> HTC Vive, Virtuality 1000 -> Virtuality.
- Rejected to design/inbox-rejected/xr-headset.md: 1.
- Left for you in the Inbox: 17 (16 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:23 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Meta Orion, AjnaLens AjnaXR, Alcatel Vision, Impression Pi, QWR VRone.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/xr-headset.md: 5.
- Left for you in the Inbox: 18 (17 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (20): OSVR, ANTVR Cyclop, Acer Windows Mixed Reality Headset, CyberEye, DAQRI Smart Glasses, Engo Eyewear, Eye-Trek, Fakespace Labs Wide5, Google Daydream View, IIS VFX3D, LG 360 VR, ProView 30, Razer OSVR HDK, Relativty, VRgineers VRHero, Virtual Interface Environment Workstation, Virtual Research Flight Helmet, Woxter Neo VR100, YVR, Cy-Visor.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/xr-headset.md: 1.
- Left for you in the Inbox: 33 (32 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:50 UTC (Sonnet; its 6 unsure to Opus, which answered 4; precision check 3/10, second sample 5/10; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): VR-Tek (Only evidence is an OpenHMD driver directory name (drv_vrtek); an abbreviation/directory name, not a product line I can confirm. Unsure it exists as a named headset.); ProView 50 XL (Real Kaiser ProView HMD listed on xvrwiki, but 50 XL is a model within the ProView line; model-level is an alias.); ThirdEye X2 (Real ThirdEye Gen MR glasses, but X2 is a specific model; the line would be ThirdEye. Model-level, so alias.); Lenovo ThinkReality A3 (A real Lenovo AR glasses device, but A3 is a model; the line is ThinkReality. Model-level entry is an alias of its line per scope.); Skully (Skully was a motorcycle helmet with a rear-view HUD, closer to a HUD in a helmet than a VR/AR headset; weak fit, and the name collides with a disambiguation page.); Gentle Monster Intelligent Eyewear (Listed on the Wikipedia Smartglasses page, but it is a Gentle Monster x Huawei smart eyewear (audio/camera-style) with no spatial display; out of scope.); AjnaXR Enterprise Edition (Listed on vrarwiki VR HMDs, so it exists, but 'Enterprise Edition' is an edition/SKU of AjnaXR, not its own line.); Even Realities G1 (Even Realities G1 is a specific model of smart glasses (line is Even Realities), and I'm unsure of a display-based XR line; no source evidence, so it's not kept.); Sony HMZ-T1 (HMZ-T1 is a specific model of Sony's HMZ personal 3D viewer line; model is an alias of the line, not its own answer.); MRG2.2 (MRG2.2 is a specific model of the Liquid Image MRG series, so it is an alias of that line rather than its own answer.); HP VR1000 (VR1000 is a specific model of HP's headset (the HP Reverb line covers HP's PC VR headsets); a model, not a line.); Qualcomm VR820 (Qualcomm VR820 is a reference design/chip platform (Snapdragon 820 VR dev kit), not a named headset product line; chips and reference platforms are out.))

- Accepted into their suggested tiers as (auto), no source names them (8): Viture, RayNeo, Liquid Image, Cyberface 1, LEEP, PUSH 1280, VR-1, XEO BIG.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/xr-headset.md: 1.
- Left for you in the Inbox: 24 (23 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 21:54 UTC (Sonnet; its 16 unsure to Opus, which answered 15; precision check 6/10, second sample 7/10; below 90%: every accepted line reviewed (39 more, 6 more flagged); flagged (stayed in the Inbox): JHMCS (JHMCS is a fighter-pilot helmet-mounted cueing system, a targeting and cueing HUD rather than a VR/AR headset product line. The only linked article is the generic helmet-mounted display page.); Gentex Scorpion (Scorpion HMCS is a helmet-mounted cueing system for aircraft, an aiming and cueing display rather than a VR/AR/MR headset. Evidence comes only from model memory.); Skully (Skully is a smart motorcycle helmet with an AR heads-up display. It is a helmet HUD, not a VR/AR headset line, and the evidence is only a wearable-devices category line. Not reliably in scope.); Recon Snow2 (Recon Snow2 is a goggle with a heads-up display for skiing. It shows data in a small display rather than providing VR/AR/MR spatial display. It is also a model, not a product line, and the evidence comes only from model memory.); Qualcomm VR820 (Qualcomm VR820 is a reference design/chip platform (Snapdragon 820 VR dev kit), not a named headset product line; hardware platform, not a product.); Nolo (Nolo is a 6DoF tracking/controller accessory (Nolo CV1) for phone and PC VR; OpenHMD driver is for trackers/controllers, not a headset. Nolo also makes the Nolo X1 standalone, but the name is chiefly a tracker brand.); AjnaXR Enterprise Edition (Listed on vrarwiki HMD list, so real, but 'Enterprise Edition' is an edition/SKU of AjnaXR; the line would be AjnaXR.); Sony HMZ-T1 (HMZ-T1 is a specific model of Sony's HMZ personal 3D viewer line (Wikipedia article exists); models are aliases of the line, so the line name HMZ would be the answer.); HP VR1000 (Listed on vrarwiki, but VR1000 is a model of HP's Windows Mixed Reality headset line (HP Reverb/WMR); a model SKU, not its own line.); Even Realities G1 (Real smart glasses with a display, but G1 is a model; the line is Even Realities, and the scope counts product lines only. Model-level answer is an alias.); ThirdEye X2 (Real ThirdEye MR glasses, but X2 is a model of the ThirdEye line; model-level entries are aliases, not separate answers.); Garmin Varia Vision (Real product, but it is a clip-on cycling heads-up display for sunglasses, a monocular data display, not a VR/AR headset or glasses. Not sure it counts as spatial AR.); ThirdEye Gen X2 (X2 MR Glasses is a specific model of the ThirdEye line; the product line is ThirdEye, so the model is an alias.))

- Accepted into their suggested tiers as (auto), no source names them (46): Acer AH101, Lenovo ThinkReality A3, Atheer AiR Glasses, BAE Striker, Baofeng Mojing, Durovis Dive, Elbit DASH, Everysight Maverick, Everysight Raptor, F-35 HMDS, FORM Smart Swim Goggles, Halliday, Holocake, Homido, IHADSS, INMO Air, Iristick, Kaiser ProView, LEEP Cyberface, MAD Gaze, MeganeX, Meizu MYVU, Mirror Lake, OPPO Air Glass, Optinvent ORA, Philips Scuba, Private Eye, Recon Jet, Scorpion HMCS, Sensics piSight, Sensics zSight, Skully AR-1, Sony SmartEyeglass, Starburst, Striker, Super Cockpit, Thales TopOwl, Toshiba dynaEdge, VR Box, VictorMaxx CyberMaxx, VictorMaxx StuntMaster, View-Master VR, Virtuality Visette, iQIYI Qiyu, n-Vision Datavisor, Electrocular.
- Folded into an existing answer as an alias (2): 3S -> Meta Quest, Meta Quest 3/3S -> Meta Quest.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/xr-headset.md: 5.
- Left for you in the Inbox: 34 (33 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Joint Helmet Mounted Cueing System, Nolo Sonic.
- Folded into an existing answer as an alias (10): OSVR (Open Source Virtual Reality) -> OSVR, Cyberface 2 -> Cyberface 1, Cyberface 3 -> Cyberface 1, Cyberface 4 -> Cyberface 1, ProView 50 XL -> ProView 30, ProView XL35 -> ProView 30, Holocake 2 -> Holocake, Shiftall MeganeX -> MeganeX, Thales Scorpion -> Scorpion HMCS, VCASS -> Super Cockpit.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/xr-headset.md: 15.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

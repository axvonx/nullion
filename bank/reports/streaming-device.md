# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: streaming, set-top box, TV box, media player, Android TV, Google TV.

## streaming-device

27 candidates; 23 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Amazon Fire TV | 0 | 0 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| Chromecast | 0 | 1 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| Roku | 0 | 0 | 2 | 0.40 | off-by-one | judge | off-by-one | — |
| Apple TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Nvidia Shield TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Boxee Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nexus Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nexus Q | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Amkette EvoTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP MediaSmart Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hauppauge MediaMVP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netgear Digital Entertainer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vero 4K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WeTek Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minix Neo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mecool KII Pro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nexbox A95X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X96 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| H96 Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tronsmart Vega S95 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beelink GT-King ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ugoos AM6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phicomm N1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hwacom AmazeTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dreambox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tanix TX3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xiaomi Mi Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 6 |
| recall | failed | 80 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 6 |
| recall | failed | 4 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:51 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 32 -> 32 (0 added). Scope: existing.
- Head recall (probe of 51): 24 -> 24 playable. Still missed (no source names them; add by hand if they belong): Chromecast Ultra, Amazon Fire TV Stick 4K, Roku Streaming Stick 4K, Amazon Fire TV Stick Lite, Xiaomi Mi TV Stick, Roku Express, Roku Premiere, Nvidia Shield TV Pro, Razer Forge TV, onn. 4K Streaming Box, ReplayTV, Amazon Fire TV Recast, Moxi, Sezmi, TiVo Stream 4K, TiVo Series1, TiVo Edge, Kaleidescape, Western Digital TV Live, Popcorn Hour, Dune HD, Zappiti, Apple TV (1st generation), Netgear NeoTV, Vudu Box, Sony NSZ-GS7, Roku 2.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 6,372 tokens in, 18,442 out; 74 s wall (memory 73s, sources 1s).

### Added, by tier

## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 6 |
| recall | failed | 98 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 6 |
| recall | failed | 32 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (47): Xiaomi Mi TV Stick, Onn Streaming Stick, Matricom G-Stick, TiVo Stream 4K, Onn Google TV 4K Box, Razer Forge TV, Nokia Streaming Box 8000, Sony NSZ-GS7, Vizio Co-Star, Asus Qube, Formuler Z, ReplayTV, Moxi, Tablo, Amazon Fire TV Recast, Channel Master DVR+, Sezmi, Simple.TV, UltimateTV, SageTV HD Theater, Neuros OSD, WD TV, Kaleidescape, Popcorn Hour, Dune HD, Mede8er, Asus O!Play, Iomega ScreenPlay, Seagate FreeAgent Theater, Zappiti, Netgear NeoTV, Vudu Box, Netgear Digital Entertainer Elite, Philips Streamium, Sony Bravia Internet Video Link, Linksys DMA2100, Pinnacle ShowCenter, Buffalo LinkTheater, Now TV Smart Stick, Onn 4K Streaming Box, TiVo Edge, SageTV HD200, Akimbo, dBox2, Hopper, Streamium, Xtreamer.
- Folded into an existing answer as an alias (12): Roku Express -> Roku, Roku Premiere -> Roku, Roku Netflix Player -> Roku, LocationFree -> Slingbox, Fire TV Stick 4K -> Amazon Fire TV, Fire TV Stick Lite -> Amazon Fire TV, Fire TV Stick 4K Max -> Amazon Fire TV, TiVo Mini -> TiVo, Slingcatcher -> Slingbox, TiVo Roamio Plus -> TiVo, TiVo Roamio Pro -> TiVo, Roku Streaming Player -> Roku.
- Rejected to design/inbox-rejected/streaming-device.md: 4.
- Left for you in the Inbox: 15 (14 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:53 UTC (Sonnet; precision check 5/7; flagged (stayed in the Inbox): Homatics Box R 4K Plus (Homatics Box R 4K Plus is a variant/model of the same Box R line; I am not sure it exists as a separate product. Unverified, no source, so reject.); HDHomeRun (HDHomeRun is a network TV tuner that streams to devices, not a set-top box playing media on a TV itself. It is a tuner accessory, so out of scope despite being listed in Wikipedia's comparison.))

- Accepted into their suggested tiers as (auto), no source names them (5): Homatics Box R 4K, WD TV Live Hub, Sony Internet Player with Google TV, Elgato EyeTV, Vu+.
- Folded into an existing answer as an alias (57): DirecTV DRT400 -> TiVo, DirecTV DRT800 -> TiVo, DirecTV DSR704 -> TiVo, DirecTV DSR708 -> TiVo, DVR-57H -> TiVo, DVR40 -> TiVo, DVR80 -> TiVo, HDR112 -> TiVo, HDR212 -> TiVo, HDR312 -> TiVo, HDR612 -> TiVo, HDVR3 -> TiVo, RS-TX20 -> TiVo, RS-TX60 -> TiVo, SD-DVR120 -> TiVo, SD-DVR40 -> TiVo, SD-DVR80 -> TiVo, SIR-S4080R -> TiVo, SIR-S4120R -> TiVo, SMT-7101 -> TiVo, T2500 -> TiVo, TCD140060 -> TiVo, TCD230040 -> TiVo, TCD240040 -> TiVo, TCD24004A -> TiVo, TCD240080 -> TiVo, TCD24008A -> TiVo, TCD240140 -> TiVo, TCD540040 -> TiVo, TCD540140 -> TiVo, TCD649080 -> TiVo, TCD649180 -> TiVo, TCD652160 -> TiVo, TCD658000 -> TiVo, TCD663000 -> TiVo, TCD663160 -> TiVo, TCD663320 -> TiVo, TCD746500 -> TiVo, TCD748000 -> TiVo, TCD750500 -> TiVo, TCD758250 -> TiVo, TCD840300 -> TiVo, TCD846000 -> TiVo, TCD846000V -> TiVo, TCD846500 -> TiVo, TCD848000 -> TiVo, TCD849000 -> TiVo, TCD849000V -> TiVo, TCD849000VO -> TiVo, TCD849100V -> TiVo, TCD849300 -> TiVo, TCD849300V -> TiVo, TCD849500V -> TiVo, TiVo Mini VOX -> TiVo, TiVo Mini Lux -> TiVo, TCDD6F200 -> TiVo, TCDD6F500 -> TiVo.
- Rejected to design/inbox-rejected/streaming-device.md: 9.
- Left for you in the Inbox: 12 (11 unsure, 1 titles to name, 0 clash with a tiered name).

## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 25 |
| recall | done | 8 |
| links | done | 0 |
| precision | done | 26 |
| search | done | 2 |
| report | running |  |

## Precision sample

18/20 sampled answers are members (90%); 12/20 also have an acceptable tier. Not members: Chromecast Ultra (Model name of the Chromecast line, a version variant of Chromecast, so it is not a separate entry. Tier is moot.), Philips Streamium (Same product line as Streamium, a spelling and brand variant, so it is a duplicate. Tier is moot.).

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/streaming-device.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Nexus Q; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 27, pass B kept 27 of 545 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | head 17/18 well-known probe answers playable (94%, bar 80% for claude-sonnet-5-5); all depths 55/59 (93%); 4 Inbox-only, 0 added to the Inbox; misses: Homatics Box R 4K Plus, WD TV Live Hub, Apple TV (1st generation), Sony Internet Player with Google TV (design/recall/streaming-device-probe.md) |
| link coverage | WARN | 14/80 answers have an article (0 found now) (18%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 12/20 with acceptable tier |
| answer count | PASS | 80 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 10 | 10 |
| Race condition | 10 | 10 |
| Heisenbug | 50 | 50 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 15.

Source gaps (report only, adopting a source is the owner's call): 4 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/streaming-device.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Nexus Q**: cautionary: Google unveiled the $299 spherical Nexus Q at I/O 2012, then shelved it before retail launch and gave it free to I/O attendees and preorder customers.
- **Works on my machine: none**: No candidate is typed on purpose as a show-off move with a nameable in-joke reputation. Roku, Apple TV, Chromecast and Fire TV are sincere answers, and the rest are either obscure or merely remembered.

Contenders:

- Bit Flip: Nexus Player: first: The Asus-built Nexus Player, released in November 2014, was the first device to ship with Android TV.
- Bit Flip: Boxee Box: oddity: D-Link's Boxee Box was shaped like a cube that looks half-sunk into the surface it sits on, and Boxee was bought by Samsung in 2013.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## streaming-device
_Name a TV streaming box or media player device_

Works on my machine:
- [ ] Boxee Box
- [ ] Nexus Q
- [ ] Nexus Player
- [ ] Vero 4K
- [ ] other: 

Bit Flip:
- [ ] Hauppauge MediaMVP
- [ ] Netgear Digital Entertainer
- [ ] Phicomm N1
- [ ] Nexus Q
- [ ] Amkette EvoTV
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 10 |
| filter | done | 32 |
| compare | done | 0 |
| escalate | done | 5 |
| merge | done | 29 |
| aliases | done | 25 |
| recall | done | 40 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 5 |
| report | running |  |

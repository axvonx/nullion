# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: media player, MP3 player, digital audio player, portable, iPod, Walkman.

## portable-media-player

47 candidates; 40 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| iPod | 0 | 57 | 17 | 0.80 | npe | counts | off-by-one | — |
| iPod Touch | 0 | 18 | 1 | 0.80 | npe | counts | leak | — |
| Walkman | 0 | 3 | 1 | 0.80 | off-by-one | judge | off-by-one | — |
| iPod Nano | 0 | 1 | 1 | 0.60 | npe | judge | npe | — |
| iPod Shuffle | 0 | 1 | 0 | 0.20 | npe | judge | npe | — |
| iPod Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iPod Mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Discman ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Zune ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Zune HD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rockbox | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| iPodLinux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archos ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Archos Jukebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Archos Gmini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creative MuVo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Creative Zen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Creative Nomad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cowon iAudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cowon Plenue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iRiver ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| iRiver Clix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gigabeat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Yepp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sansa ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Diamond Rio ⚠ no evidence | 1 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RCA Lyra ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FiiO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Astell&Kern ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HiBy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shanling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pioneer XDP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Philips GoGear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dell Digital Jukebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Jukebox | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Portable Media Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Olympus m:robe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TrekStor Vibez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mpio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zvue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PonoPlayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Galaxy Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zune software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IXI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yoto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sony Signature Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## portable-media-player
_Name a portable media player_

Works on my machine:
- [ ] Rockbox
- [ ] Diamond Rio
- [ ] Gigabeat
- [ ] Astell&Kern
- [ ] other: 

Bit Flip:
- [ ] Personal Jukebox
- [ ] Rio Karma
- [ ] Olympus m:robe
- [ ] iPodLinux
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 11 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 8 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## portable-media-player
_Name a portable media player_

Works on my machine:
- [ ] Rockbox
- [ ] Diamond Rio
- [ ] Gigabeat
- [ ] Astell&Kern
- [ ] other: 

Bit Flip:
- [ ] Personal Jukebox
- [ ] Rio Karma
- [ ] Olympus m:robe
- [ ] iPodLinux
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 11 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 8 |
| recall | done | 101 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 1 |
| report | running |  |

## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: iPod Nano (Duplicate of 'iPod nano' sub-line in spec differing only by case; no separate entry, but 'iPod nano' itself is valid so this is an inflection/case variant.), Yoto (Yoto is a children's audio-card player, a stationary-ish speaker box not a pocketable player in the main sense; weak fit, doubtful.).

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Personal Jukebox; Rockbox): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 48, pass B kept 45 of 1124 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | PASS | head 17/20 well-known probe answers playable (85%, bar 80% for claude-sonnet-5-5); all depths 42/61 (69%); 19 Inbox-only, 0 added to the Inbox; misses: Aiwa CassetteBoy, Toshiba Walky, Panasonic Shockwave, Philips Expanium, Rio Volt, Sansa Clip, Creative Zen Stone, Sony VAIO Pocket, Neuros, Creative Zen X-Fi, iBasso, Cayin ... (design/recall/portable-media-player-probe.md) |
| link coverage | PASS | 42/47 answers have an article (0 found now) (89%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 47 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 4 | 4 |
| Race condition | 16 | 16 |
| Heisenbug | 10 | 10 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 39.

Source gaps (report only, adopting a source is the owner's call): 19 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/portable-media-player.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Personal Jukebox**: The Compaq PJB-100 was the first hard-disk MP3 player and the ancestor of Archos Jukebox, so it is real and verifiable, yet almost nobody would type it.
- **Works on my machine: Rockbox** (insider): Flashing Rockbox onto an old iPod or Sansa is the classic enthusiast flex, and typing it says you know the open-source firmware scene rather than just the famous brands.

Contenders:

- Bit Flip: Olympus m:robe: A real, short-lived Olympus line that almost no player would think of.
- Bit Flip: Zvue: A budget video-player brand that was real but is nearly forgotten.
- Bit Flip: IXI: A tiny, obscure player line that only collectors would recall.
- Works on my machine: iPodLinux: Hackers who ran Linux on an iPod would type it to show they know the scene, but its reputation is thinner and more niche than Rockbox's.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## portable-media-player
_Name a portable media player_

Works on my machine:
- [ ] Rockbox
- [ ] Diamond Rio
- [ ] Gigabeat
- [ ] Astell&Kern
- [ ] other: 

Bit Flip:
- [ ] Personal Jukebox
- [ ] Rio Karma
- [ ] Olympus m:robe
- [ ] iPodLinux
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 11 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 8 |
| recall | done | 6 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:12 UTC (Sonnet; precision check 7/10, second sample 7/10; flagged (stayed in the Inbox): iBasso (iBasso is a brand (maker of DAPs and amps) and not a named product line. The spec rejects bare brand names with no distinct product line. It is also unsourced, from memory only.); Lotoo (Lotoo is a brand (the Paw line of DAPs is its product line). The bare brand name is not a product line, and the evidence is unsourced memory only.); Creative Zen Stone (Zen Stone is a model within the Creative Zen line, which is already the product-line entry. The scope spec accepts names of lines and not individual models, and the only evidence is the Creative Zen article. It is a model or sub-line of Zen, not a separate line.); Cayin (Cayin is a manufacturer brand; its players are N-series models (N3, N6). Brand alone with no named line is out.); Creative Zen X-Fi (X-Fi is a model/variant of the Creative Zen line (Zen X-Fi, X-Fi2, X-Fi3), a specific model rather than a distinct line; alias of Creative Zen.); Hidizs (Hidizs is a brand/manufacturer, not a product line; its players are models like AP80, so the bare brand is out.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (14): Sony Walkman Professional -> Walkman, Sony MZ-R series -> Walkman, Creative Zen Xtreme -> Creative Zen, Creative Zen Micro -> Creative Zen, Apple iPod video -> iPod, Samsung YP-P series -> Samsung Yepp, Sony Walkman NW-A series -> Walkman, Sony Walkman NW-ZX series -> Walkman, Pioneer XDP series -> Pioneer XDP, Hiby R-series -> HiBy, Shanling M-series -> Shanling, Cowon X9 -> Cowon iAudio, SanDisk Sansa Clip -> Sansa, SanDisk Sansa Fuze -> Sansa.
- Rejected to design/inbox-rejected/portable-media-player.md: 3.
- Left for you in the Inbox: 28 (28 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (20): Jewel Pod, Philips Expanium, Apple iPod OS, Cowon JetAudio, IXI, Aiwa CassetteBoy, Sansa Clip, VAIO Pocket, Neuros, Creative Zen X-Fi, iBasso, Cayin, Lotoo, Hidizs, theBit Opus, HiBy OS, HipZip, OpenNeo, Sûrtab, Talkgirl.
- Folded into an existing answer as an alias (3): Creative Zen Stone -> Creative Zen, Sansa Express -> Sansa, Sansa View -> Sansa.
- Rejected to design/inbox-rejected/portable-media-player.md: 1.
- Left for you in the Inbox: 22 (22 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Panasonic Shockwave (No source line; I recall Panasonic's Shockwave as a CD player line (SL-S series 'Shockwave') but can't confirm it as a distinct named line; unsure, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (6): Notel, Playaway, Samsung Pebble, Sony Rolly, Stereobelt, VideoNow.
- Folded into an existing answer as an alias (2): iPod+HP -> iPod, Samsung Yepp U Series -> Samsung Yepp.
- Rejected to design/inbox-rejected/portable-media-player.md: 11.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:44 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 6/7; flagged (stayed in the Inbox): Lasonic (Lasonic is a brand/company (listed in the Wikipedia category), not a named product line; the scope rejects brand names alone with no distinct player line.))

- Accepted into their suggested tiers as (auto), no source names them (6): S1 MP3 player, Toshiba Walky, Panasonic Shockwave, Rio Volt, Linux4Nano, Pocket Rockers.
- Folded into an existing answer as an alias (1): Iriver E-series -> iRiver.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/portable-media-player.md: 2.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:01 UTC (Sonnet; its 31 unsure to Opus, which answered 28; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): AGPTEK (AGPTEK is a budget electronics brand that sells MP3 players, not a distinct player line; the brand alone is too generic. No source line names it, and the 'None' source text shows nothing. Tier is also a bad fit.); HitClips (HitClips are Tiger Electronics toy micro-players that play short music clips. The Wikipedia article shows they exist, but they are listed as toys and are not a portable media player line.))

- Accepted into their suggested tiers as (auto), no source names them (37): Disney Mix Stick, HiFi Walker, HiFiMAN, I-Jam, Innioasis, Insignia Pilot, Insignia Sport, Intel Pocket Concert, JVC Alneo, Juice Box, Kenwood Media Keg, Luxury & Precision, Meizu MiniPlayer, Mighty Vibe, MintyMP3, MusicGremlin, Network Walkman, Nike PSA Play, Panasonic D-snap, Questyle, RaveMP, Ruizu, Slacker Portable, Snowsky, Sports Walkman, Surfans, Tangara, Tempotec, TrekStor i.Beat, Walkman One, Wampy, We Are Rewind, YAMPP, emCORE, ibiza Rhapsody, mobiBLU, xDuoo.
- Folded into an existing answer as an alias (10): Video Walkman -> Walkman, Archos FM Recorder -> Archos Jukebox, Archos Recorder -> Archos Jukebox, Creative ZEN Mozaic -> Creative Zen, Creative ZEN X-Fi 2 -> Creative Zen, Creative ZEN X-Fi 3 -> Creative Zen, Creative ZEN Vision:M -> Creative Zen, Creative ZEN X-Fi Style -> Creative Zen, Creative ZEN V -> Creative Zen, Dell DJ Port -> Dell Digital Jukebox.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/portable-media-player.md: 18.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:13 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/portable-media-player.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

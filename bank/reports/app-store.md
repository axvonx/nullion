# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: app store, game store, digital distribution, storefront, marketplace.

## app-store

61 candidates; 48 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| App Store | 1 | 258 | 228 | 0.80 | npe | counts | off-by-one | — |
| Google Play | 0 | 7 | 69 | 0.80 | npe | counts | off-by-one | — |
| Origin | 0 | 1 | 50 | 0.65 | npe | counts | leak | — |
| Steam | 0 | 1 | 9 | 0.49 | off-by-one | judge | off-by-one | — |
| Cafe Bazaar | 0 | 2 | 1 | 0.47 | race | judge | race | — |
| Impulse | 0 | 1 | 1 | 0.32 | heisenbug | judge | heisenbug | — |
| BlackBerry World | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Mac App Store | 0 | 1 | 0 | 0.25 | npe | judge | npe | — |
| Microsoft Store | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| itch.io | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| F-Droid | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| Epic Games Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| GOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PlayStation Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nintendo eShop ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Amazon Appstore ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Xbox Games Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Galaxy Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Huawei AppGallery ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Aptoide ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ubisoft Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Meta Horizon Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cydia | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| AltStore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ovi Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wii Shop Channel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Phone Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Green Man Gaming ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RuStore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TapTap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IndieGala ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GamersGate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nutaku ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Playism ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robot Cache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Setapp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ubuntu Software Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GetJar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Desura ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Handango ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Marketplace for Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Marketplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Opera Mobile Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlayNow Arena ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Direct2Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel AppUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allmyapps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameHouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Manifesto Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metaboli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RealArcade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Humble Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Snap Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flathub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| N-Gage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pokki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameLine | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| GameTap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palm App Catalog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mobile9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robot App Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 00:06 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/app-store.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (GameLine; Cydia): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/app-store.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 61, pass B kept 51 of 375 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | head 28/34 well-known probe answers playable (82%, bar 80% for claude-sonnet-5-5); all depths 43/65 (66%); 0 Inbox-only, 22 added to the Inbox; misses: Tizen Store, Mozilla Marketplace, Jolla Store, OpenStore, LG SmartWorld, OPPO App Market, vivo App Store, Xiaomi GetApps, SlideME, Myket, Tencent MyApp, Wandoujia ... (design/recall/app-store-probe.md) |
| link coverage | PASS | 55/60 answers have an article (55 found now) (92%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 60 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 7 | 7 |
| Race condition | 17 | 17 |
| Heisenbug | 20 | 20 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 24.

Source gaps (report only, adopting a source is the owner's call): 22 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/app-store.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: GameLine**: first: GameLine (1983) delivered Atari 2600 games over phone lines, and its operator, Control Video Corporation, became Quantum Computer Services and then AOL.
- **Works on my machine: Cydia** (insider): Saurik's jailbreak-era iOS store is the shibboleth of the jailbreak scene, and players type it to show they remember the unofficial App Store before Apple's own.

Contenders:

- Bit Flip: Wii Shop Channel: other: The Wii Shop Channel's background music became a widely remixed internet meme, and Nintendo closed the store in January 2019.
- Bit Flip: Robot Cache: oddity: Robot Cache, backed by Interplay founder Brian Fargo, let players resell digital games they had bought, a model that mainstream PC stores do not offer.
- Works on my machine: F-Droid: Privacy and free-software fans type it to signal FOSS credentials, but it is admired and widely known among tech readers, so it probably fails the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## app-store
_Name an app store or game store_

Works on my machine:
- [ ] Cydia
- [ ] itch.io
- [ ] F-Droid
- [ ] Desura
- [ ] GetJar
- [ ] other: 

Bit Flip:
- [ ] Handango
- [ ] GameLine
- [ ] PlayNow Arena
- [ ] Cafe Bazaar
- [ ] Intel AppUp
- [ ] Manifesto Games
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 31 |
| aliases | done | 11 |
| recall | done | 63 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): Robot App Store, Tizen Store, Mozilla Marketplace, Jolla Store, OpenStore, LG SmartWorld, OPPO App Market, vivo App Store, SlideME, Myket, Tencent MyApp, Wandoujia, Fanatical, Gamesplanet, IndieGameStand, Game Jolt, Big Fish Games, Xbox Live Arcade, DSi Shop.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/app-store.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:37 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 9/10; flagged (rejected): App Lab (Memory only; a distribution channel within the Meta Quest (Horizon) Store, not a separate storefront.))

- Accepted into their suggested tiers as (auto), no source names them (61): Pokki, Xiaomi GetApps, Games for Windows Marketplace, 2Game, 360 Mobile Assistant, Accrescent, Anzhi Market, AppImageHub, Baidu Mobile Assistant, BuildStore, CNR, Connect IQ Store, DLGamer, DLsite, DMM Games, Deepin App Store, Fitbit App Gallery, GameBillet, Get It Now, HaikuDepot, HiMarket, Homebrew App Store, Homebrew Browser, Icy, JioStore, KaiStore, MangaGamer, Meizu App Store, MobiHand, Motorola Shop4Apps, Nokia Download!, Nuuvem, ONE Store, Onside, Open Shop Channel, Opera TV Store, Ouya Store, Pebble appstore, Pico Store, Pling, PocketGear, Reflexive Arcade, Roku Channel Store, Sega Channel, SideQuest, Sileo, Skich, STOVE, Universal-Updater, V CAST Apps, VIDAA Store, Verizon Get It Now, Viveport, Voidu, WeGame, WildTangent Games, WinGameStore, Xbox Live Indie Games, ZOOM Platform, Zepp Store, elementary AppCenter.
- Folded into an existing answer as an alias (4): Bundle Stars -> Fanatical, Google TV apps store -> Google Play, Windows Mixed Reality store -> Microsoft Store, Xiaomi App Store -> Xiaomi GetApps.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/app-store.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

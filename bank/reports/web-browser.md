# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: web browser.

## web-browser

122 candidates; 101 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Google Chrome | 0 | 6 | 37 | 0.80 | npe | counts | off-by-one | — |
| Firefox | 0 | 5 | 32 | 0.80 | npe | counts | off-by-one | — |
| Links | 0 | 8 | 23 | 0.80 | npe | counts | leak | — |
| Chromium | 0 | 4 | 9 | 0.65 | leak | judge | leak | — |
| Opera | 0 | 1 | 6 | 0.40 | npe | judge | npe | — |
| Brave | 0 | 1 | 3 | 0.33 | leak | judge | leak | — |
| Microsoft Edge | 0 | 0 | 7 | 0.26 | off-by-one | judge | off-by-one | — |
| Tor Browser | 0 | 1 | 1 | 0.24 | leak | judge | leak | — |
| Safari | 0 | 0 | 5 | 0.23 | off-by-one | judge | off-by-one | — |
| Internet Explorer | 0 | 0 | 4 | 0.20 | off-by-one | judge | off-by-one | — |
| Netscape Navigator | 0 | 1 | 0 | 0.15 | npe | judge | npe | — |
| NCSA Mosaic | 0 | 1 | 0 | 0.15 | npe | judge | npe | — |
| Dillo | 0 | 1 | 0 | 0.15 | leak | judge | leak | — |
| Arena | 0 | 0 | 2 | 0.14 | race | judge | race | — |
| Comet | 0 | 0 | 2 | 0.14 | race | judge | race | — |
| Epic | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Surf | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Bolt | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Cliqz | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Netscape Communicator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Opera Mini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Opera Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lynx | 1 | 0 | 0 | 0.00 | womm | pin | npe | — |
| w3m ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ELinks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NetSurf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dolphin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ladybird ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Konqueror ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WorldWideWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ViolaWWW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cello ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erwise | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| MidasWWW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNOME Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| qutebrowser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Falkon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Otter Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vivaldi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pale Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SeaMonkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Waterfox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| LibreWolf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ungoogled Chromium ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Midori ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Galeon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Camino ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Flock ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Maxthon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lunascape ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sleipnir ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yandex Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| UC Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QQ Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Naver Whale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samsung Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kazehakase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uzbl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xombrero ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Basilisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beaker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arachne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TkWWW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Line Mode Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Classilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Abaco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Minimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dooble ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ghostzilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fresco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shiira ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blazer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mercury Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iris Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ICab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OmniWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Puffin Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Browsh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zen Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Floorp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eolie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nyxt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBrowse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetFront ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oregano ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kylo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Citrio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Opera Coast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yahoo Axis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dolphin Anty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon Silk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Internet Explorer Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vision Mobile Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinWAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ceno Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EinkBro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vimb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Timberwolf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AmiFire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QtWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia Browser for Symbian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThunderHawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firefox Focus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cake Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| K-Meleon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eww ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GNU IceCat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GreenBrowser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM WebExplorer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beonex Communicator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mozilla Application Suite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LibreLynx Lite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conkeror ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avast Secure Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cốc Cốc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CM Browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SRWare Iron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:10 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/web-browser.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Erwise; Lynx): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/web-browser.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 108, pass B kept 109 of 1039 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted; skipped: Netscape Navigator (its names match 2 different answers) |
| head recall | PASS | 45/52 real probe answers playable (87%); 0 Inbox-only, 7 added to the Inbox; misses: Cyberdog, Edbrowse, Skyfire, Mullvad Browser, DuckDuckGo Browser, Iceweasel, Iridium (design/recall/web-browser-probe.md) |
| link coverage | PASS | 114/120 answers have an article (114 found now) (95%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 120 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 27 | 27 |
| Race condition | 64 | 64 |
| Heisenbug | 17 | 17 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 9.

Source gaps (report only, adopting a source is the owner's call): 9 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/web-browser.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Erwise**: A 1992 Helsinki University of Technology hypertext browser that few people have heard of, yet it is a verifiable early graphical Web browser.
- **Works on my machine: Lynx**: The text-mode browser that show-offs cite as proof they live in the terminal, a long-running cult classic of the early Web.

Contenders:

- Bit Flip: ViolaWWW: An early X Window hypertext browser from 1992 with a small but documented following, more known than Erwise.
- Bit Flip: MidasWWW: A 1992 SLAC browser built on the Midas toolkit, real and documented but almost never named.
- Works on my machine: Eww: Emacs Web Wowser, an in-joke name that Emacs users reach for to sound clever, though it is less famous than Lynx.
- Works on my machine: w3m: A respected terminal browser, but it lacks the cult status and retold-story appeal of Lynx.
- Works on my machine: Dillo: A tiny independent-engine browser that is admired by minimalists but rarely a clever-sounding reach.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## web-browser
_Name a web browser_

Works on my machine:
- [ ] Lynx
- [ ] Konqueror
- [ ] Dillo
- [ ] w3m
- [ ] other: 

Bit Flip:
- [ ] ViolaWWW
- [ ] Erwise
- [ ] MidasWWW
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 2 |
| filter | done | 46 |
| compare | done | 0 |
| escalate | done | 16 |
| merge | done | 16 |
| aliases | done | 35 |
| recall | done | 53 |
| links | done | 0 |
| precision | done | 14 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:11 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Cake Browser, Cyberdog, Skyfire, Mullvad Browser, DuckDuckGo Browser, Iceweasel, Iridium.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-browser.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:20 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Emacs/W3.
- Folded into an existing answer as an alias (2): Phoenix -> Firefox, Mobile Safari -> Safari.
- Rejected to design/inbox-rejected/web-browser.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (55): Edbrowse, Gosub, ALynx, AMosaic, ANT Fresco, AOL Explorer, AirMosaic, ChatGPT Atlas, Baidu Browser, CCleaner Browser, Comodo Dragon, Comodo IceDragon, DR-WebSpyder, Deepnet Explorer, DocZilla, DuckDuckGo, Ecosia Browser, Firefox Lite, Gazelle, HotJava, IBM Home Page Reader, Internet Explorer for Mac, Iceape, Internet Channel, KidZui, Kirix Strata, MSN Explorer, MacWWW, MacWeb, MicroB, Mosaic-CK, Mothra, NeoPlanet, NetCaptor, NetPositive, Nintendo DS Browser, Opera Neon, Oracle PowerBrowser, Orion, PirateBrowser, Puffin, RockMelt, Sailfish Browser, Silk, SlimBrowser, SlipKnot, Spyglass, Supermium, Swiftfox, TenFourFox, Torch, UdiWWW, VMS Mosaic, WebPositive, Whale.
- Folded into an existing answer as an alias (13): Microsoft Edge Legacy -> Microsoft Edge, GNUzilla -> GNU IceCat, Internet Explorer 10 -> Internet Explorer, Internet Explorer 9 -> Internet Explorer, Internet Explorer 1 -> Internet Explorer, Internet Explorer 11 -> Internet Explorer, Internet Explorer 2 -> Internet Explorer, Internet Explorer 3 -> Internet Explorer, Internet Explorer 4 -> Internet Explorer, Internet Explorer 5 -> Internet Explorer, Internet Explorer 5 for Macintosh -> Internet Explorer, Konqueror Embedded -> Konqueror, xxxterm -> Xombrero.
- Rejected to design/inbox-rejected/web-browser.md: 1.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:23 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Activate (Source line is 'Activate (app)', a disambiguation page and not a clear browser product name; the bare name 'Activate' is too generic and ambiguous to count.))

- Accepted into their suggested tiers as (auto), no source names them (20): AirMosaic Internet in a Box, Baidu Mobile Browser, Helium, IceDragon, Torch Browser, AMSD Ariadna, AT&T Pogo, Argo, DOS Applications for Internet Use, Deepfish, DoD Secure Kiosk, Iris, JioPages, Origyn, PowerBrowser, SalamWeb, Skweezer, YapBrowser, ZAC Browser, eWorld Web Browser.
- Folded into an existing answer as an alias (4): Orion Browser -> Orion, Waterfox Classic -> Waterfox, K-MeleonCCF ME -> K-Meleon, K-Ninja -> K-Meleon.
- Rejected to design/inbox-rejected/web-browser.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:44 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Mozilla, Agora, ZAC, DuckDuckGo Private Browser, Wii Internet Channel, Moozilla.
- Folded into an existing answer as an alias (3): Bon Echo -> Firefox, Firebird -> Firefox, Minefield -> Firefox.
- Rejected to design/inbox-rejected/web-browser.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): MSN TV (MSN TV is a web appliance/service (formerly WebTV) listed in browser lists, but it's a hardware/service product, not a browser by product name; treat as out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (15): 360 Secure Browser, 360 Web Browser, BumperCar, Flow, JioSphere, Kuniao Browser, MacChoro, Meta Quest Browser, MultiWeb Internet Browser, Naenara, Nokia Xpress, Redcore, SpaceTime, Voyager, XB Browser.
- Folded into an existing answer as an alias (3): Firefox Portable -> Firefox, Firefox for Android -> Firefox, Internet Explorer for UNIX -> Internet Explorer.
- Rejected to design/inbox-rejected/web-browser.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:48 UTC (Sonnet; its 3 unsure to Opus, which answered 2; precision check 3/4; flagged (stayed in the Inbox): MSN TV (Listed on browser lists, but MSN TV is a web-access device/service (WebTV), not a browser product name. Out of scope as a hardware/service. Tier would be fine if kept.))

- Accepted into their suggested tiers as (auto), no source names them (3): Activate, PlayStation Broadband Navigator, Tuber.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-browser.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:08 UTC (Sonnet; its 6 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (18): MSN TV, Android Browser, Avant Browser, Bobcat, Bromite, Cyberfox, Hv3, Kiwi Browser, Kristall, Lobo, Netrik, Openwave Mobile Browser, Opera Touch, Retawq, Sidekick, Slimjet, Via Browser, Xiaomi Browser.
- Folded into an existing answer as an alias (4): Brave Mobile -> Brave, MacMosaic -> NCSA Mosaic, NCSA Mosaic for X -> NCSA Mosaic, WinMosaic -> NCSA Mosaic.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-browser.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:10 UTC (Sonnet; its 204 unsure to Opus, which answered 188; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (444): Phantom Browser, 2345 Explorer, Aloha Browser, Boat Browser, BrowserOS, CAB, Cheetah Browser, Crazy Browser, Dia, Fellou, Firefox Reality, HighWire, Huawei Browser, InternetWorks, Kindle Experimental Browser, Link Bubble, MicroWeb, Min, NetCruiser, PlanetWeb, Quarterdeck Mosaic, SigmaOS, Sogou Explorer, Steel, TV Bro, Thorium, Vieb, WannaBe, WinWeb, Wolvic, 115 Browser, 18+ Privacy Browser, 360 AI Browser, 360 Extreme Explorer, 360 Phone Browser, 360 Speed Browser, 7654 Browser, 7Star, ABrowse, AMP Browser, ANTGalio, AOL Shield, AOL Shield Pro, APN Browser, AVG Secure Browser, Acoo Browser, AdBlock Browser, Adaware Safe Browser, Agregore, Airfind Secure Browser, AltiBrowser, Amigo, AppTec Secure Browser, Arc Search, Arctic Fox, ArtisBrowser, Arvin, Atom Browser, Atomic Web Browser, Avira Secure Browser, Baidu Spark, Bangla Browser, Beam, Beamrise, Biscuit, Biyubi, BizBrowser, BlackBerry Browser, BlackHawk, Blisk, Bloket, Blue Browser, Blue Hawk, Bluefy, Board Browser, BonBon Browser, Bonsai, Borealis Navigator, Borneo Browser, BriskBard, BrowseHere, BrowseX, BrowserJet, Browzar, Bunjalloo, Bushido Browser, Byffox, COS Browser, Carbonyl, Catalyst, CatsXP Browser, CentBrowser, Centaury, Charon, Chawan, Chedot, Cheshire, Chim Lac, ChromePlus, Chromium-GOST, Click, CloakBrowser, Colibri, Colom Browser, Columbus Browser, CometBird, Companion, CoolBrowser, CoolNovo, Coowon, Core Browser, Cornowser, Craving Explorer, Cromite, Crusta, Cruz, CryptoTab Browser, Cunaguaro, CyBrowser, CyberGhost Browser, Dashob, Decentr, Deledao, Delta Browser, Den Browser, DeskBrowse, Dezor, Diigo Browser, Dissenter Browser, Donut Browser, Dorado, Dot Browser, DuckDuckGo Privacy Browser, EUI Browser, East Browser, Edgescape Navigator, Element Browser, Elements Browser, Elza Browser, Espial TV Browser, EudoraWeb, Fast Internet Browser, Felida Browser, Fennec, Ferny, Fifo Browser, FireDragon, FireSend Browser, Firefox Rocket, Fireweb, FixBrowser, Flash Browser, Flow Browser, Fluid, FreeU, Fulldive, GBrowser, GO Browser, Genspark AI Browser, Ghost Browser, Ghostery Browser, GinxDroid Browser, Glass Browser, Glide Browser, Glow Browser, Guardian Browser, HONOR Browser, Harman Browser, Harmony 360 Browser, HasBrowser, Hawk Quick Browser, Hawk Turbo Browser, Hedgehog Browser, Helio, Hermes Browser, Herond Browser, HeyTap Browser, Hi Browser, Hola Browser, Horse Browser, HotBrowser, Impervious Browser, Inspect Browser, InterWeb, Intune Managed Browser, Isivioo, JUZI Browser, Japan Browser, Jig Browser, Jig Browser Plus, Jupiter Browser, K-browser, KUN, Kapiko, Keepsafe Browser, Kids Browser, Kindle Browser, Kingpin Browser, Kinza, Kitt, Kode Browser, Konform Browser, Kosmik, LG Browser, LT Browser, Lagatos Browser, LastBrowser, Legan Browser, Lenovo Browser, Lexi Browser, LiebaoFast, Light, Light Browser, Liri Browser, LoboEvolution, Lolifox, Lotus, Lovense Browser, Luakit, Lulumi, Lunar Browser, MAUI WAP Browser, Maelstrom, Mandarin, Maple, MaxBrowser, Meizu Browser, Mercury, Meridian, Meridian Browser, Mi Browser, MilkShake, Minichrome Browser, Mint Browser, Minum Browser, Mirror, Mitra Browser, Mobicip, Mogok Browser, Monument Browser, Motorola Internet Browser, Multizen Browser, MxNitro, Mypal, NTENT Browser, Neo, Neriven, NetFront Life, NetSurfer, Nexus Browser, Ninesky, Ninetails, Ninja Browser, Nintendo DSi Browser, Nokia OSS Browser, Nokia Ovi Browser, Nook Browser, Norton Private Browser, Nox Browser, Nuanti Meta, Nuviu, Nyala, OJR Browser, ONE Browser, Obigo, OceanHero, Odd Browser, Odin, Odyssey Web Browser, Off By One, OhHai Browser, OnBrowser Lite, Onion Browser, Opera Air, Opera Crypto Browser, Oppo Browser, Orbitum Browser, Ordissimo, Ortix Browser, PICO Browser, PSI Secure Browser, Palm WebPro, Palmscape, Peeps dBrowser, PeerSky Browser, Perfect Browser, Perk, Pi Browser, PlasmaFox Browser, PlayFree Browser, Pocket Browser, PocketBook Browser, Pola Browser, Polaris, Polarity Browser, PolyBrowser, Polypane, PowerFox Browser, Presearch, Prism, Privacy Browser, PrivacyWall, Programmer Browser, ProxyFox, Pulse Browser, Qazweb, Qiyu, QtWeb Internet Browser, Quark, Quetta Browser, Quiche Browser, Qwant Mobile, RCA Tor Explorer, Rakuten Browser, Realme Browser, Rekonq, Reqwireless WebViewer, Responsively App, SEMC Browser, SEOBrowse, SFive, SP Browser, START Internet Browser, Safe Exam Browser, SafeBrowser, Sanbrowser, Sandcat Browser, Santa Browser, SberBrowser, SeaLion, Secure Private Browser, Seekee, Seewo Browser, Seznam Browser, SharpBrowser, Shift, Shurupov, Sielo Browser, Sigma AI Browser, SimpleBrowser, Singlebox, SiteKiosk, Sizzy, SkyLeap, Skye, Smart Lenovo Browser, Smooz, Snowshoe, Social Browser, Sogou Mobile Browser, Soul Browser, Spectre Browser, Sphere Browser, Split Browser, Sputnik Browser, Stack Browser, Stadium, Stampy Browser, Stargon, Station, Stedding, Streamy, Sunrise, Super Fast Browser, SuperBird, Suprow, Deta Surf, Surfy Browser, Sushi Browser, Swiftweasel, Synth, T+Browser, T-Browser, TQ Browser, TUSK, Taktak, Tao Browser, Tarn, Teak Browser, Tempest Browser, Tenta Browser, Tesla Browser, The Classic Browser, Thorium Browser, Tizen Browser, ToGate, TrueLocation Browser, Twinkstar Browser, U Browser, UPhone Browser, UR Browser, Undetectable Browser, Unstoppable Blockchain Browser, VD Browser, Vast Browser, Veera, Venus Browser, Vertex Surf, Viasat Browser, VibeMate, Wave Browser, Wavebox, WeTab, Wear Internet Browser, WebAura, WebBuddy, WebDiscover, WebNet Official, WebSM, Webian Shell, Weltweitimnetz Browser, Wexond, Wukong Browser, Wyzo, Xiino, XnBrowse, Xvast, YAGI, Yaani Browser, Yaeb Browser, Yahoo! Japan Browser, Yalqen, Yolo Browser, YouBrowser, YouCare, ZTE Browser, Zervo, Zetakey, Zvu, dBrowser, eZ Browser, iBrowser, iNet Browser, iTop Private Browser, Mcent, slashB, T-Online Browser, tararia, theWeb, Visurf, vivo Browser, wOSBrowser, xStand, Ōryōki.
- Folded into an existing answer as an alias (11): Chrome Mobile -> Google Chrome, Chrome for iOS -> Google Chrome, Lunascape Lite -> Lunascape, QQ Browser Lite -> QQ Browser, QQ Browser Mini -> QQ Browser, Raspbian Chromium -> Chromium, UC Browser HD -> UC Browser, UC Browser Mini -> UC Browser, UC Browser Turbo -> UC Browser, Yandex Browser Lite -> Yandex Browser, iCab Mobile -> iCab.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-browser.md: 6.
- Left for you in the Inbox: 31 (31 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (12): WebTV -> MSN TV, Sogou Browser -> Sogou Explorer, 2345 Browser -> 2345 Explorer, Aloha Browser Lite -> Aloha Browser, Colibri Browser -> Colibri, Decentr Browser -> Decentr, Fireweb Navigator -> Fireweb, Ghostery Privacy Browser -> Ghostery Browser, Polarity -> Polarity Browser, Quark PC -> Quark, Tusk Browser -> TUSK, iBrowser Mini -> iBrowser.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-browser.md: 0.
- Left for you in the Inbox: 19 (19 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

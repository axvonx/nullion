# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: browser extension, add-on, Firefox, Chrome, Edge, Safari.

## browser-extension

62 candidates; 52 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Disconnect ⚠ counts said npe | 0 | 16 | 246 | 0.80 | race | judge (override) | race | — |
| Lightbeam ⚠ counts said npe | 0 | 8 | 14 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Honey | 0 | 6 | 7 | 0.71 | off-by-one | judge | off-by-one | — |
| Pocket | 1 | 2 | 24 | 0.63 | npe | counts | npe | — |
| AdBlock | 0 | 0 | 3 | 0.20 | off-by-one | judge | off-by-one | — |
| Greasemonkey | 0 | 1 | 0 | 0.14 | leak | judge | leak | — |
| Grammarly | 0 | 0 | 1 | 0.10 | off-by-one | judge | off-by-one | — |
| 1Password | 0 | 0 | 1 | 0.10 | npe | judge | npe | — |
| AdGuard | 0 | 0 | 1 | 0.10 | npe | judge | npe | — |
| NoScript | 0 | 0 | 1 | 0.10 | leak | judge | leak | — |
| Web of Trust | 0 | 0 | 1 | 0.10 | bitflip | pin | leak | — |
| Stylish | 0 | 0 | 1 | 0.10 | race | judge | race | — |
| uBlock Origin ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Adblock Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Bitwarden ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dashlane ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ghostery ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LastPass ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tampermonkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Privacy Badger ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HTTPS Everywhere ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Flashblock ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AdNauseam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bypass Paywalls Clean ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Decentraleyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DownThemAll! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iMacros ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mailvelope ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PrintFriendly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Proton Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stylus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TunnelBear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Video DownloadHelper ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ColorZilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NewsGuard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VidIQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Language Reactor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trust Wallet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wipr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Capital One Shopping ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FoxyTunes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IE Tab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tab Mix Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pentadactyl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xmarks Sync ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GNU LibreJS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terms of Service; Didn't Read ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VisBug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Naptha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Social Blade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Streamus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LanguageTool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google Toolbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FireFTP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Copyfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BeeLine Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cooliris ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yahoo Axis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Sidewiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mozilla Archive Format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chrome Remote Desktop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Disconnect (counts said npe, now race), Lightbeam (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 01:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/browser-extension.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Web of Trust; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/browser-extension.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 61, pass B kept 54 of 932 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted |
| head recall | PASS | head 14/16 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 30/63 (48%); 0 Inbox-only, 33 added to the Inbox; misses: uMatrix, Cookie AutoDelete, ClearURLs, FoxyProxy, Violentmonkey, Stylebot, Mercury Reader, Imagus, OneTab, SponsorBlock, Return YouTube Dislike, Enhancer for YouTube ... (design/recall/browser-extension-probe.md) |
| link coverage | PASS | 52/62 answers have an article (52 found now) (84%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 62 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 11 | 11 |
| Race condition | 22 | 22 |
| Heisenbug | 10 | 10 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 38.

Source gaps (report only, adopting a source is the owner's call): 33 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/browser-extension.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Web of Trust**: cautionary: A 2016 NDR investigation revealed that Web of Trust sold users' browsing histories, which could be de-anonymised, and Mozilla and Google removed it from their stores.
- **Works on my machine: none**: Every candidate that is a famous in-joke or insider pick (NoScript, Greasemonkey, Privacy Badger, HTTPS Everywhere) is something a tech-literate Hacker News reader would type sincerely, and the rest carry no reputation as a clever answer.

Contenders:

- Bit Flip: Stylish: cautionary: In 2018, after SimilarWeb acquired it, Stylish was found sending users' complete browsing history to its servers, and Google and Mozilla removed it, which pushed users to the Stylus fork.
- Bit Flip: AdNauseam: other: AdNauseam silently clicks every ad it blocks to pollute ad-tracking profiles, and Google banned it from the Chrome Web Store in January 2017.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## browser-extension
_Name a browser extension_

Works on my machine:
- [ ] NoScript
- [ ] Greasemonkey
- [ ] Privacy Badger
- [ ] HTTPS Everywhere
- [ ] other: 

Bit Flip:
- [ ] Pentadactyl
- [ ] FoxyTunes
- [ ] Project Naptha
- [ ] Tab Mix Plus
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 27 |
| aliases | done | 10 |
| recall | done | 63 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:57 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): NordPass (Evidence is the password managers category; it is a standalone app/service, and its browser extension is not distinguished as a separate notable extension in the evidence. Judged out as a service/app.))

- Accepted into their suggested tiers as (auto), no source names them (34): Copyfish, BeeLine Reader, Mozilla Archive Format, uMatrix, Cookie AutoDelete, ClearURLs, FoxyProxy, Violentmonkey, Stylebot, Mercury Reader, Imagus, OneTab, SponsorBlock, Return YouTube Dislike, Enhancer for YouTube, Steam Inventory Helper, BetterTTV, Refined GitHub, React Developer Tools, Wappalyzer, Redux DevTools, Web Developer, Vue.js devtools, EditThisCookie, Octotree, KeePassXC-Browser, RoboForm, Tree Style Tab, Session Buddy, The Great Suspender, Auto Tab Discard, Tab Session Manager, Vimperator, Surfingkeys.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/browser-extension.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:42 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (88): Yahoo Axis, Google Sidewiki, NordPass, Keeper, 7TV, AIPRM, Angular DevTools, Apollo Client Devtools, Augmented Steam, Avast SafePrice, Awesome Screenshot, BTRoblox, ChatGPT for Google, ChatZilla, Classic Theme Restorer, Coinbase Wallet, Compose AI, Coupert, DeArrow, DeepL, Download Statusbar, Fakespot, Fasterfox, FireShot, FlashGot, FrankerFaceZ, GoFullPage, Google Translate, HARPA AI, ImTranslator, Image Downloader, Immersive Translate, InvisibleHand, JSON Formatter, JSONView, Karma, Keepa, Keplr, Lightshot, Loom, Mate Translate, MaxAI, Merlin, MetaMask, ModHeader, Monica, Nimbus Screenshot, OKX Wallet, Old Reddit Redirect, Phantom, QuillBot, Rabby, Rakuten, Reddit Enhancement Suite, RetailMeNot, Rikaikun, RoPro, ScrapBook, Screencastify, Sider, Simple Translate, SingleFile, Social Fixer, Solflare, StumbleUpon Toolbar, Tactiq, Teleparty, The Camelizer, Toucan, TronLink, Unhook, Video Speed Controller, Volume Master, WebChatGPT, WhatFont, Yomitan, Zhongwen, axe DevTools, AllPeers, CoScripter, Firesheep, Google Browser Sync, LibX, Morning Coffee, Operator, Stop Tony Meow, uProxy, Ubiquity.
- Folded into an existing answer as an alias (1): Yomichan -> Yomitan.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/browser-extension.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Lighthouse.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/browser-extension.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

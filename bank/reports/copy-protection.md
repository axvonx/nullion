# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: copy protection, DRM, digital rights management.

## copy-protection

86 candidates; 78 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Encrypted Media Extensions | 0 | 1 | 1 | 0.80 | leak | judge | leak | — |
| Widevine | 0 | 4 | 3 | 0.80 | off-by-one | judge | off-by-one | — |
| PlayReady | 0 | 0 | 1 | 0.40 | npe | judge | npe | — |
| Denuvo | 0 | 1 | 0 | 0.40 | off-by-one | judge | off-by-one | — |
| EuroCrypt | 0 | 0 | 2 | 0.40 | race | judge | race | — |
| FairPlay | 0 | 0 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| Advanced Access Content System ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ARccOS protection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BD+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cactus Data Shield ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CD-Cops ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cinavia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Code wheel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Content Protection for Recordable Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Content Scramble System ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Copy Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digimarc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Extended Copy Protection ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FlexNet Publisher ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| High-bandwidth Digital Content Protection ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Key2Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserLock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lenslok | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| MediaMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Prolok ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ROM Mark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SafeDisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SecuROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Software protection dongle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Spiradisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StarForce ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tagès ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video Content Protection System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data position measurement ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Region lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Broadcast flag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CGMS-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DVB-CPCM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Transmission Content Protection ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MPEG Common Encryption ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marlin (DRM) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Project DReaM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serial Copy Management System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adobe Content Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Adobe Digital Editions ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Basic Interoperable Scrambling System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CableCARD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Conax ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cryptoworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DigiCipher 2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Downloadable Conditional Access System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flexplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Janus (DRM) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MagicGate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mediaguard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Product Activation ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Microsoft Warbird ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nagravision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Office Genuine Advantage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenMG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PowerVu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Protected Media Path ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Readium LCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rob Northen copylock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UltraViolet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Video Encoded Invisible Light | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| VideoCrypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VideoGuard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Videocipher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Viaccess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Genuine Advantage ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Windows Media DRM ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Xtraview Encryption System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Analog Protection System ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Copyguard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MV-Gard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coral Consortium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rights Object Acquisition Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultiSwap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qflix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Themida ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| VMProtect ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sentinel HASP ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wibu CodeMeter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Steam CEG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hardlock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## copy-protection
_Name a DRM or copy-protection scheme_

Works on my machine:
- [ ] Lenslok
- [ ] SecuROM
- [ ] StarForce
- [ ] Cinavia
- [ ] other: 

Bit Flip:
- [ ] Spiradisc
- [ ] Xtraview Encryption System
- [ ] Flexplay
- [ ] Video Encoded Invisible Light
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 15 |
| recall | failed | 120 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## copy-protection
_Name a DRM or copy-protection scheme_

Works on my machine:
- [ ] Lenslok
- [ ] SecuROM
- [ ] StarForce
- [ ] Cinavia
- [ ] other: 

Bit Flip:
- [ ] Spiradisc
- [ ] Xtraview Encryption System
- [ ] Flexplay
- [ ] Video Encoded Invisible Light
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 15 |
| recall | failed | 1 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## copy-protection
_Name a DRM or copy-protection scheme_

Works on my machine:
- [ ] Lenslok
- [ ] SecuROM
- [ ] StarForce
- [ ] Cinavia
- [ ] other: 

Bit Flip:
- [ ] Spiradisc
- [ ] Xtraview Encryption System
- [ ] Flexplay
- [ ] Video Encoded Invisible Light
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 15 |
| recall | done | 55 |
| links | done | 0 |
| precision | done | 20 |
| search | done | 2 |
| report | running |  |

## copy-protection
_Name a DRM or copy-protection scheme_

Works on my machine:
- [ ] Lenslok
- [ ] SecuROM
- [ ] StarForce
- [ ] Cinavia
- [ ] other: 

Bit Flip:
- [ ] Spiradisc
- [ ] Xtraview Encryption System
- [ ] Flexplay
- [ ] Video Encoded Invisible Light
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 15 |
| recall | done | 44 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/copy-protection.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Video Encoded Invisible Light; Lenslok): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 80, pass B kept 80 of 243 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | head 10/10 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 52/71 (73%); 19 Inbox-only, 0 added to the Inbox; misses: CPPM, ProtectDisc, Irdeto, OMA DRM, Verimatrix, SDMI, Microsoft Reader DRM, Arxan, Armadillo, ASProtect, Sentinel LDK, Rockey ... (design/recall/copy-protection-probe.md) |
| link coverage | PASS | 68/91 answers have an article (0 found now) (75%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 91 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 16 | 16 |
| Race condition | 30 | 30 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 32.

Source gaps (report only, adopting a source is the owner's call): 21 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/copy-protection.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Video Encoded Invisible Light**: VEIL is a real but almost forgotten Macrovision-era scheme that hid copy-control signals in video, and almost nobody would type it.
- **Works on my machine: Lenslok** (joke): Retro players bring up the ZX Spectrum's cumbersome plastic prism code-reader, famous for being hated and for the lenses that never lined up, as a nostalgic in-joke about copy-protection pain.

Contenders:

- Bit Flip: Spiradisc: A floppy-era copy-protection method that is real but very obscure, known mostly to retro-computing specialists.
- Bit Flip: Flexplay: Self-destructing DVDs that oxidised and became unplayable after about 48 hours; a real oddity that few would name.
- Bit Flip: Xtraview Encryption System: An obscure pay-TV scrambling system that very few players would think of.
- Works on my machine: StarForce: Its notorious kernel-driver behaviour made it a gamer-forum byword for invasive DRM, but many tech-literate players would type it sincerely, so it only nearly passes.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## copy-protection
_Name a DRM or copy-protection scheme_

Works on my machine:
- [ ] Lenslok
- [ ] SecuROM
- [ ] StarForce
- [ ] Cinavia
- [ ] other: 

Bit Flip:
- [ ] Spiradisc
- [ ] Xtraview Encryption System
- [ ] Flexplay
- [ ] Video Encoded Invisible Light
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 15 |
| aliases | done | 15 |
| recall | done | 11 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (43): CPPM, Irdeto, OMA DRM, SDMI, PlaysForSure, Liquid Audio, Mobipocket DRM, Microsoft Reader DRM, Arxan, Armadillo, Key Management Service, Rockey, iLok, V-Max!, Vorpal, PlayStation wobble groove, Xbox security chain, Activation Lock, CPS-2 encryption, Civolution, NexGuard, ContentArmor, Helix DRM, ProtectDisc, ASProtect, Sentinel LDK, Active Directory Rights Management Services, AXMEDIS, B-CAS, Burst Cutting Area, Common Scrambling Algorithm, DVD region code, DigiCipher, Digital Entertainment Content Ecosystem, Digital Video Express, Irdeto CryptoWorks, SECA Mediaguard, Secure Digital Music Initiative, Selectable Output Control, Self-Protecting Digital Content, Sony ARccOS, XrML, Secure Digital Container.
- Folded into an existing answer as an alias (4): Sentinel SuperPro -> Sentinel HASP, Trademark Security System -> 10NES, ADEPT -> Adobe Content Server, Cisco Videoscape VideoGuard -> VideoGuard.
- Rejected to design/inbox-rejected/copy-protection.md: 5.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:13 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Alpha-DISC, Verimatrix, DVB-CSA, Regional Playback Control, DIVX, Media Key Block, S-63, Trymedia.
- Folded into an existing answer as an alias (1): Product activation -> Microsoft Product Activation.
- Rejected to design/inbox-rejected/copy-protection.md: 4.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Steam, Uplay, Web Environment Integrity, AudioLock, FinalCode, FlashCP, ISMACryp, EA Online Pass, System Locked Preinstallation.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/copy-protection.md: 2.
- Left for you in the Inbox: 7 (7 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:39 UTC (Sonnet; its 6 unsure to Opus, which answered 5; precision check 1/3; flagged (stayed in the Inbox): Content ID (YouTube's Content ID is a content-matching system that detects and claims copyrighted uploads. It is listed in the DRM category on Wikipedia, but it does not technically restrict copying or use by licence holders. It is closer to a policy and enforcement tool than a copy-protection scheme.); Semantic Copyright (It is a proposed framework for expressing copyright terms in machine-readable form, not a technical scheme that restricts copying. The source line only calls it a 'Digital Rights Management tool', which is a vague description.))

- Accepted into their suggested tiers as (auto), no source names them (1): Protected Streaming.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/copy-protection.md: 3.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:52 UTC (Sonnet; its 19 unsure to Opus, which answered 13; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (104): Adobe Primetime DRM, Alkatraz, Alpha-ROM, Betacrypt, ChinaDRM, Code Virtualizer, Cryptlex, DiscGuard, DivX DRM, EXECryptor, Enigma Protector, FD1089, FD1094, Games for Windows – Live, Guardant, IBM License Use Management, KEYLOK, Kabuki, LM-X License Manager, LibCrypt, Marx CrypToken, Nagra PRM, Nalpeiron, Obsidium, PELock, Pirate Slayer, ProtectCD, RapidLok, Reprise License Manager, Ring PROTECH, Safengine, SecureMedia, SenseLock, Sentinel RMS, SmartE, SmartKey, SoftGuard, Solidshield, WibuKey, WisePlay, eLicenser, ActiveMARK, AegiSoft, AlphaAudio, AlphaDVD, Arxan Anti-Tamper, Bitpool, ByteShield, CDGuard, CDLock, CDProtector, CDSHiELD SE, Cenega ProtectDVD, Channelware, ChosenBytesCodeLock, CopyLok, CopyX, CrypKey, Cucko, DVDCrypt, DVDMoviePROTECT, DigiGuard, DiscAudit, DocLoc, EA Games Authorization Management, FADE, FreeLock, Gefest, HexalockAutoLock, Intenium, InterLok, KeyLock, LicenseSpring, Macrovision.CDilla, RipGuard, Macrovision.SafeCast, Macrovision.SafeWrap, MediaCloQ, MusicGuard, NEAC Protect, PACE Anti-Piracy, PSXAntiModchip, PhenoProtect, PlayJ, ProtectDVDVideo, Roxxe, SafeAudio, SVKProtector, SafeLock, SoftLock, Steamworks, ThreePLock, Ubisoft Orbit, Uniloc SoftAnchor, WMDS, WTMCDProtect, ActControl, Battle.net, EA Cucko, EA app, Epic Games Launcher, GameShield IronWrap, Microsoft Store, PACE InterLok.
- Folded into an existing answer as an alias (3): CDDVDCops -> CD-Cops, Rainbow Sentinel -> Sentinel HASP, StarForce ProActive -> StarForce.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/copy-protection.md: 3.
- Left for you in the Inbox: 14 (13 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (3): SuperLok -> SoftGuard, Games for Windows -> Games for Windows – Live, games using SoftAnchor DRM -> Uniloc SoftAnchor.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/copy-protection.md: 3.
- Left for you in the Inbox: 8 (7 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

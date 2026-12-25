# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Apple, macOS, iOS, Cocoa, Xcode.

## apple-framework

34 candidates; 17 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Cocoa | 0 | 199 | 81 | 0.80 | npe | counts | npe | — |
| Metal | 0 | 7 | 70 | 0.80 | npe | counts | npe | — |
| Foundation | 0 | 17 | 1160 | 0.80 | npe | counts | off-by-one | — |
| Carbon ⚠ counts said leak | 0 | 3 | 21 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| ARKit | 0 | 2 | 11 | 0.44 | leak | counts | npe | — |
| CarPlay | 0 | 3 | 1 | 0.33 | leak | judge | leak | — |
| OpenGL | 1 | 1 | 1 | 0.20 | npe | judge | npe | — |
| QuickTime | 0 | 1 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| Bonjour | 0 | 1 | 1 | 0.20 | race | judge | race | — |
| SwiftUI | 0 | 0 | 5 | 0.17 | off-by-one | judge | off-by-one | — |
| MapKit | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Core Graphics | 0 | 0 | 3 | 0.13 | leak | judge | leak | — |
| Core Foundation | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| iAd | 0 | 0 | 2 | 0.10 | bitflip | pin | race | — |
| CloudKit | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| WebKit | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| Core Data | 0 | 0 | 1 | 0.07 | off-by-one | judge | off-by-one | — |
| Core Image | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| AppKit ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| AVFoundation ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple Type Services for Unicode Imaging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Audio Units ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ColorSync ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Core Animation ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Core Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Core Text ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Core Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Portable Distributed Objects ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inter-App Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UIKit ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Grand Central Dispatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Quick Look ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uniform Type Identifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FSEvents ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Carbon (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## apple-framework
_Name an Apple framework_

Works on my machine:
- [ ] Carbon
- [ ] QuickTime
- [ ] OpenGL
- [ ] Core Foundation
- [ ] IAd
- [ ] iAd
- [ ] other: 

Bit Flip:
- [ ] Portable Distributed Objects
- [ ] Apple Type Services for Unicode Imaging
- [ ] Inter-App Audio
- [ ] FSEvents
- [ ] ATSUI
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 3 |
| filter | done | 21 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 27 |
| aliases | done | 7 |
| recall | failed | 47 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:58 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/apple-framework.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (iAd; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 60, pass B kept 60 of 1643 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 11/13 well-known probe answers playable (85%, bar 80% for claude-sonnet-5-5); all depths 30/57 (53%); 27 Inbox-only, 0 added to the Inbox; misses: WidgetKit, WatchKit, TVUIKit, ActivityKit, SwiftData, SpriteKit, SceneKit, RealityKit, Core MIDI, Metal Performance Shaders, Model I/O, OpenGL ES ... (design/recall/apple-framework-probe.md) |
| link coverage | PASS | 39/42 answers have an article (39 found now) (93%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 42 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 7/42 (17%) already score there, e.g. cocoa, metal, core graphics, bonjour, network |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 9 | 9 |
| Race condition | 11 | 11 |
| Heisenbug | 5 | 5 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 27.

Source gaps (report only, adopting a source is the owner's call): 27 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/apple-framework.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: iAd**: cautionary: Steve Jobs launched iAd in 2010 as Apple's own mobile ad network, and Apple shut the iAd App Network down in mid-2016 after advertisers stayed away.
- **Works on my machine: none**: No candidate passes all three tests: Carbon, QuickTime and OpenGL are answers a tech-literate player types sincerely, and Core Foundation is a plain textbook answer, so none of them signals a clever move.

Contenders:

- Bit Flip: ColorSync: first: Apple shipped ColorSync in 1993 and co-founded the International Color Consortium that year, and the ICC profile format grew out of ColorSync's profile format.
- Bit Flip: Carbon: cautionary: At WWDC 2007 Apple dropped its planned 64-bit Carbon, which forced Adobe to rewrite Photoshop's interface in Cocoa before it could ship a 64-bit Mac version.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## apple-framework
_Name an Apple framework_

Works on my machine:
- [ ] Carbon
- [ ] QuickTime
- [ ] OpenGL
- [ ] Core Foundation
- [ ] IAd
- [ ] iAd
- [ ] other: 

Bit Flip:
- [ ] Portable Distributed Objects
- [ ] Apple Type Services for Unicode Imaging
- [ ] Inter-App Audio
- [ ] FSEvents
- [ ] ATSUI
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 3 |
| filter | done | 21 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 27 |
| aliases | done | 7 |
| recall | done | 4 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:04 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (27): WidgetKit, WatchKit, TVUIKit, ActivityKit, SwiftData, SpriteKit, SceneKit, RealityKit, Core MIDI, Metal Performance Shaders, Model I/O, OpenGL ES, QuickDraw, Vision, Accelerate, Create ML, Natural Language, Foundation Models, Combine, Core Bluetooth, Core Motion, Multipeer Connectivity, StoreKit, CallKit, CryptoKit, LocalAuthentication, AuthenticationServices.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/apple-framework.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:38 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (80): AVKit, AccessorySetupKit, Accounts, Address Book, App Intents, App Store Connect API, App Store Server API, Apple Events, Apple Music API, Apple Pay on the Web, Assets Library, AudioToolbox, Calendar Store, ClassKit, CloudKit JS, Contacts, Core Haptics, Core Media, Core NFC, Core Spotlight, CoreTelephony, CoreWLAN, Disk Arbitration, DriverKit, Endpoint Security, EventKit, External Accessory, FamilyControls, GLKit, Game Controller, Game Sprockets, GameKit, GameplayKit, GroupActivities, Hypervisor, Image I/O, MacTCP, Macintosh Toolbox, MapKit JS, MessageUI, MetalKit, Navigation Services, Nearby Interaction, Newsstand Kit, Observation, Open Transport, OpenCL, PDFKit, PassKit, PencilKit, PhotoKit, QTKit, Quartz Composer, QuickDraw 3D, QuickDraw GX, ReplayKit, Resource Manager, RoomPlan, SafariServices, ScreenCaptureKit, SensorKit, ServiceManagement, ShazamKit, Social, Sound Manager, Speech Manager, Swift Charts, Sync Services, SystemConfiguration, SystemExtensions, TVML, TVMLKit JS, TipKit, Translation, UserNotifications, VideoToolbox, Virtualization, VisionKit, WatchConnectivity, XPC.
- Folded into an existing answer as an alias (1): Apple Event Manager -> Apple Events.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/apple-framework.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Web API, browser, JavaScript, MDN.

## web-api

12 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Screen API | 1 | 11 | 76 | 0.40 | leak | counts | npe | — |
| Navigator | 0 | 54 | 152 | 0.40 | leak | counts | npe | — |
| Web Messaging | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Secure Payment Confirmation API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Back/forward cache NotRestoredReasons API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Login Status API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fetch Later API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebVR API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Capture from DOM Elements API ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MathML DOM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web SQL Database ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cache manifest in HTML5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: abortcontroller, attribution reporting api, audio output devices api, audio session api, background fetch api, background sync api, background tasks api, badging api, barcode detection api, battery status api, beacon api, broadcast channel api, cache api, canvas api, channel messaging api, clipboard api, closewatcher api, compression streams api, compute pressure api, console api, constraint validation api, contact picker api, container timing api, content index api, cookie store api, credential management api, css custom highlight api, css font loading api, css painting api, css properties and values api, css typed om api, cssom, cssom view api, custom elements api, device memory api, device orientation events, device posture api, digital credentials api, digital goods api, direct sockets api, document picture-in-picture api, dom, drag and drop api, editcontext api, element timing api, encoding api, encrypted media extensions api, event timing api, eyedropper api, fedcm api, fenced frame api, fetch api, file and directory entries api, file api, file system api, fullscreen api, gamepad api, geolocation api, geometry interfaces, handwriting recognition api, history api, houdini apis, html sanitizer api, idle detection api, indexeddb, ink api, input device capabilities api, insertable streams for mediastreamtrack api, intersection observer api, invoker commands api, js self-profiling api, keyboard api, language detector api, largest contentful paint api, launch handler api, layout instability api, local font access api, long animation frames api, long tasks api, media capabilities api, media capture and streams api, media session api, media source extensions api, mediastream image capture api, mediastream recording api, mutationobserver, navigation api, network information api, notifications api, observable api, page visibility api, paint timing api, payment handler api, payment request api, performance api, permissions api, picture-in-picture api, pointer events, pointer lock api, popover api, presentation api, prioritized task scheduling api, private state token api, prompt api, protected audience api, push api, region capture api, remote playback api, reporting api, resize observer api, screen capture api, screen orientation api, screen wake lock api, selection api, sensor apis, server timing api, server-sent events, service worker api, shadow dom, shared storage api, shared workers, speculation rules api, storage access api, storage api, storage buckets api, streams api, summarizer api, svg api, touch events, translator api, trusted types api, url api, url pattern api, user-agent client hints api, vibration api, view transition api, virtualkeyboard api, web animations api, web audio api, web authentication api, web bluetooth api, web crypto api, web locks api, web midi api, web neural network api, web nfc, web otp api, web serial api, web share api, web smart card api, web speech api, web storage api, web workers, webcodecs api, webgl api, webgpu api, webhid api, webrtc, webrtc encoded transform, websocket, webtransport, webusb api, webvtt api, webxr device api, window controls overlay api, window management api, xmlhttprequest


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:17 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/web-api.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- scripts/bank/obvious-draft/web-api.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 113, pass B kept 117 of 3844 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | head 27/27 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 112/113 (99%); 1 Inbox-only, 0 added to the Inbox; misses: Secure Payment Confirmation API (design/recall/web-api-probe.md) |
| link coverage | WARN | 20/167 answers have an article (20 found now) (12%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 167 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 39 | 39 |
| Race condition | 44 | 44 |
| Heisenbug | 64 | 64 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 18.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 24 proposed sources exist (design/source-audit/web-api.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## web-api
_Name a Web API_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 2 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 28 |
| merge | done | 1 |
| aliases | done | 32 |
| recall | done | 69 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (16): Navigation Preload, Scroll-driven Animations, Proximity Sensor API, Secure Payment Confirmation, Page Lifecycle API, Get Installed Related Apps API, Back/forward cache NotRestoredReasons API, Screen API, Navigator, Login Status API, Fetch Later API, WebVR API, Media Capture from DOM Elements API, Web SQL Database, Cache manifest in HTML5, Web Messaging.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-api.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

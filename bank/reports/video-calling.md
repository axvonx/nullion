# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: VoIP, video call, voice chat, voice call, video conferencing, softphone.

## video-calling

133 candidates; 118 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Zoom | 0 | 14 | 26 | 0.80 | npe | counts | off-by-one | — |
| Skype | 0 | 32 | 20 | 0.80 | npe | counts | off-by-one | — |
| Google Meet | 0 | 1 | 7 | 0.63 | off-by-one | judge | off-by-one | — |
| Rounds | 0 | 2 | 2 | 0.60 | heisenbug | judge | heisenbug | — |
| Google Hangouts | 0 | 1 | 2 | 0.45 | npe | judge | npe | — |
| Movi | 0 | 0 | 8 | 0.40 | heisenbug | judge | heisenbug | — |
| Tango | 0 | 1 | 1 | 0.38 | race | judge | race | — |
| Whereby | 0 | 0 | 5 | 0.33 | race | judge | race | — |
| Webex | 0 | 0 | 3 | 0.25 | npe | judge | npe | — |
| NetMeeting | 0 | 1 | 0 | 0.25 | leak | judge | leak | — |
| Blink | 0 | 0 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| FaceTime | 0 | 0 | 1 | 0.13 | off-by-one | judge | off-by-one | — |
| Discord | 0 | 0 | 1 | 0.13 | off-by-one | judge | off-by-one | — |
| Jitsi Meet | 0 | 0 | 1 | 0.13 | leak | judge | leak | — |
| TeamSpeak ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Google Duo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Google Voice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mumble ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ventrilo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GoTo Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlueJeans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BigBlueButton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vonage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ekiga ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roger Wilco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| magicJack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Adobe Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alfaview ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AnyMeeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apache OpenMeetings ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BigMarker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CoolTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dimdim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EchoLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elluminate Live ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Evercast ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eyeball Chat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fluxer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreeConferenceCall.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Galene ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameChat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gizmo5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HCL Sametime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HamSphere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highfive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hopin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IConnectHere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iMeet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Libon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Livestorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lyceum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Office Live Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mikogo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nefsis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Net2Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Netviewer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nymgo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| omNovia Web Conference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ooVoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PGPfone | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Phoner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlaceWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Placetel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuteCom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scopia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SightSpeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StarLeaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeamTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TokBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Truphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twinkle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UppTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VSee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VenueGen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vidyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Voxeet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vzRoom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Waitroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yahoo Voice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AT&T CallVantage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freshtel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jaxtr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ooma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RingCentral ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sipgate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TringMe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Azar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CU-SeeMe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Camfrog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConferenceXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dialpad Meetings ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doxy.me ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fuze ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Houseparty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MeBeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paltalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tinychat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lifesize ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AT&T Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genesys Meeting Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InterCall Unified Meeting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PowWow365 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TrueConf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VideoMost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WizIQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuuguu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CoroCall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBM Meetings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoTo Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LoopUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mirial Softphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RealPresence Desktop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JioMeet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grasshopper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Onsight Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acrobits Softphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BT Fusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eVoice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenSky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Messenger Rooms ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nautilus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zfone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClearSea ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoiper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroSIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X-Lite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zello ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Hopin (Hopin is an events platform company, mainly virtual events and not mainly calls; the source line is the company article.).

## Pipeline report

Generated 2026-12-25 05:30 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/video-calling.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (PGPfone; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/video-calling.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 150, pass B kept 165 of 1436 harvested lines |
| obvious coverage | PASS | 22/22 obvious answers accepted |
| head recall | PASS | head 21/25 well-known probe answers playable (84%, bar 80% for claude-sonnet-5-5); all depths 55/83 (66%); 0 Inbox-only, 28 added to the Inbox; misses: Amazon Chime, join.me, Zoho Meeting, RingCentral Video, Pexip, Chatroulette, Qik, Ome.tv, Guilded, Voxer, PlayStation Party Chat, Curse Voice ... (design/recall/video-calling-probe.md) |
| link coverage | PASS | 80/128 answers have an article (80 found now) (62%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 128 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | instant-messenger: 13/128 (10%) already score there, e.g. discord, skype, google hangouts, jitsi meet, linphone |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 11 | 11 |
| Race condition | 31 | 31 |
| Heisenbug | 74 | 74 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 37.

Source gaps (report only, adopting a source is the owner's call): 30 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/video-calling.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: PGPfone**: first: PGPfone was Phil Zimmermann's 1995 encrypted voice-call program, released by the creator of PGP during the crypto-export fights of the 1990s.
- **Works on my machine: none**: Mumble, TeamSpeak, Ventrilo and Jitsi are sincere answers for gamers and tech readers, and no rarer call app has a recognised reputation as an in-joke or show-off pick.

Contenders:

- Bit Flip: CU-SeeMe: first: CU-SeeMe was one of the first internet video-conferencing programs, written at Cornell University in 1992 by Tim Dorcey.
- Bit Flip: EchoLink: oddity: EchoLink links amateur radio stations over the internet, and before it lets anyone on, it checks their ham radio licence and callsign.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## video-calling
_Name an app or service used to make voice or video calls over the internet_

Works on my machine:
- [ ] Mumble
- [ ] Jitsi Meet
- [ ] Ventrilo
- [ ] TeamSpeak
- [ ] Jitsi
- [ ] other: 

Bit Flip:
- [ ] Roger Wilco
- [ ] CU-SeeMe
- [ ] PGPfone
- [ ] QuteCom
- [ ] Twinkle
- [ ] Gizmo5
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 206 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 25 |
| aliases | done | 22 |
| recall | done | 126 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: accessibility, assistive, screen reader, Braille.

## assistive-technology

75 candidates; 47 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Screen reader | 5 | 194 | 103 | 1.00 | off-by-one | counts | off-by-one | — |
| Voice Control ⚠ counts said npe | 0 | 30 | 50 | 0.80 | race | judge (override) | race | — |
| Narrator | 0 | 7 | 114 | 0.66 | npe | counts | off-by-one | — |
| JAWS | 0 | 7 | 22 | 0.58 | npe | counts | off-by-one | — |
| Voice Access | 0 | 12 | 3 | 0.46 | leak | counts | leak | — |
| Switch Control | 0 | 4 | 10 | 0.44 | leak | counts | npe | — |
| VoiceOver | 0 | 5 | 7 | 0.43 | off-by-one | judge | off-by-one | — |
| Orca | 0 | 2 | 17 | 0.43 | leak | counts | npe | — |
| Switch Access | 0 | 12 | 2 | 0.43 | leak | counts | race | — |
| Refreshable braille display | 0 | 24 | 0 | 0.40 | leak | counts | leak | — |
| TalkBack | 0 | 2 | 5 | 0.32 | leak | judge | leak | — |
| Screen magnifier | 0 | 4 | 1 | 0.27 | npe | judge | npe | — |
| Braille embosser | 0 | 3 | 1 | 0.24 | leak | judge | leak | — |
| DECtalk | 2 | 0 | 0 | 0.20 | race | judge | race | — |
| Speakup | 56 | 0 | 0 | 0.20 | heisenbug | counts | race | — |
| Sip-and-puff | 0 | 1 | 2 | 0.20 | race | judge | race | — |
| NVDA | 0 | 0 | 5 | 0.18 | npe | judge | npe | — |
| WebAnywhere | 0 | 3 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| RoboBraille | 0 | 3 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Speech-generating device | 0 | 0 | 3 | 0.14 | leak | judge | leak | — |
| VisioBraille | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Live Caption | 0 | 0 | 2 | 0.11 | race | judge | race | — |
| Albatross | 0 | 0 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| Emacspeak | 0 | 1 | 0 | 0.09 | womm | pin | leak | — |
| tdsr | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Windows Speech Recognition | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| Liblouis | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| Dasher | 0 | 0 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Window-Eyes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gnopernicus | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| OutSpoken ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BrowseAloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dragon NaturallySpeaking ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sticky Keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Filter Keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Slow Keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bounce Keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toggle Keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mouse Keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AssistiveTouch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| K-NFB Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OrCam device ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BRLTTY ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BrailleNote ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Perkins Brailler ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mountbatten Brailler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Optacon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Optophone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lightwriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EyeWriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sitecues ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Caribou ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZoomText ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Windows Magnifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dwell Click ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kurzweil 1000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tobii Dynavox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dolphin SuperNova ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Eye Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Braille Sense ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Braigo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DotPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Canute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CombiBraille ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brainport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remote infrared audible signage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Talking tactile tablet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Woomer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yasr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| edbrowse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vinux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Footmouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BrailleLite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TechniBraille ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Voice Control (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## assistive-technology
_Name an assistive or accessibility technology_

Works on my machine:
- [ ] Screen reader
- [ ] Refreshable braille display
- [ ] Sip-and-puff
- [ ] Emacspeak
- [ ] BRLTTY
- [ ] Dasher
- [ ] other: 

Bit Flip:
- [ ] Optophone
- [ ] Optacon
- [ ] Remote infrared audible signage
- [ ] Gnopernicus
- [ ] Lightwriter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 18 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 14 |
| aliases | done | 29 |
| recall | failed | 84 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## assistive-technology
_Name an assistive or accessibility technology_

Works on my machine:
- [ ] Screen reader
- [ ] Refreshable braille display
- [ ] Sip-and-puff
- [ ] Emacspeak
- [ ] BRLTTY
- [ ] Dasher
- [ ] other: 

Bit Flip:
- [ ] Optophone
- [ ] Optacon
- [ ] Remote infrared audible signage
- [ ] Gnopernicus
- [ ] Lightwriter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 18 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 14 |
| aliases | done | 29 |
| recall | failed | 7 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): ChromeVox, System Access, Voice Dream Reader, Fenrir, Screen Reader/2, MAGic, Windows High Contrast, Color Filters, CloseView, Focus Braille, Orbit Reader, Accessibility Keyboard, Tecla Shield, Dragon Dictate, HeadMouse, Camera Mouse, Eyegaze Edge, OptiKey, Ease of Access.
- Folded into an existing answer as an alias (1): ZoomText Fusion -> ZoomText.
- Rejected to design/inbox-rejected/assistive-technology.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Braille Edge, Tobii Pathfinder.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:39 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Grid 3, LAMP Words for Life, Tobii Communicator.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (35): IBM ViaVoice, Mercator, Balabolka, Claro ScreenRuler, ClaroRead, ClickHear Mobile, ClickHear, ColorADD, Leitor de Telas, LookOut, PC-Talker, PCVoz, Penfriend, PECS, Read&Write, Read:OutLoud, ReadHear, ReadPlease, Rear Window Captioning System, SUSE-Blinux, TDD, TextAloud, VoiceView, WinVision, WordQ+SpeakQ, Write:OnLine, environmental control unit, yRead, 95Reader, Enable Reader Professional Speech System, Enhanced PC Talking Program, Pocket Hal, Simply Talker, Smart Hal, Ultra Hal TTS Reader from Zabaware.
- Folded into an existing answer as an alias (1): ChromeVox Classic -> ChromeVox.
- Rejected to design/inbox-rejected/assistive-technology.md: 12.
- Left for you in the Inbox: 27 (27 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:16 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): Audio description, Closed captioning, Envision, Hearing aid, Induction loop, Talking ATM, Telecommunications Relay Service, Video relay service, Video remote interpreting, Dolphin ScreenReader, JORDY, Linux Screen Reader, Mercator/UltraSonix, Screen Access for All, Talks & Zooms, Thunder ScreenReader, espeakup.
- Folded into an existing answer as an alias (1): Microsoft Narrator -> Narrator.
- Rejected to design/inbox-rejected/assistive-technology.md: 29.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (23): Audio induction loop, Descriptive Video Service, ReadSpeaker, Text over IP, ReWalk, TV Ears, TalkButton, on-screen keyboard, Accessaphone, Argus II retinal prosthesis, Automatik Text Reader, Be My Eyes, eSight, eSpeak, Easy Chirp, EyeHarp, IBM Home Page Reader, LOMAK, Seeing AI, Speechify, Virtual Magnifying Glass, Voice Finger, WIMATS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 3.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:36 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 9/10; flagged (stayed in the Inbox): Spoken (The evidence shows only the disambiguation page and 'Spoken (app)'; the bare name is a common word and not a clear named product, so it is too generic.))

- Accepted into their suggested tiers as (auto), no source names them (10): accessiBe, Augmentative and alternative communication, Cognitive orthotics, Text-to-speech, Tazti, UserWay, AlterEgo, Dragon Dictation, Speakable Items, Xbox Adaptive Controller.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 8.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:11 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 9/10; flagged (stayed in the Inbox): Dragonfly (No evidence of an assistive tech named Dragonfly; the Wikipedia article is a namesake. Unsure it exists as such.))

- Accepted into their suggested tiers as (auto), no source names them (49): ACAT, Alva Braille Terminal, Android Magnification, Blue2, Braillex, Brailliant, COBRA, Camera Switches, Caster, Click-N-Type, Color Inversion, Duxbury Braille Translator, Enable Viacam, Eye Tracking, EyeTech TM5, Focus Blue, HAL, Handy Tech, Head Pointer, Hook+, Immersive Reader, IntelliKeys, Jouse, KMag, Ke:nx, Large Text, Live Speech, Live Transcribe, Mobile Speak, Monarch, Nuance Talks, Personal Voice, Predictable, Project Gameface, Proloquo2Go, Quadstick, Smart Invert, SmartNav, Sound Actions, Sound Amplifier, Sound Recognition, Speak Screen, Talon Voice, Tobii PCEye, TouchChat, Tracker Pro, VarioPro, WiViK, ZDSR.
- Folded into an existing answer as an alias (2): macOS Accessibility -> VoiceOver, Switch Scanning -> Switch Access.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:00 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 0/1; flagged (stayed in the Inbox): Dragonfly (No source line names it; Wikipedia 'Dragonfly' is the insect or a namesake. I know of no assistive technology called Dragonfly (Dragon NaturallySpeaking is a different product), so existence is unconfirmed.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Colorblind mode -> Color Filters.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:49 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (59): ActiveBraille, Aira, Assistive Access, Ava, Avaz, Back Tap, BlindSquare, Braille 'n Speak, CapTel, Cboard, Chameleon 20, Co:Writer, CoughDrop, Ghotit, GlassOuse, Guided Access, Hover Text, InnoCaption, IntegraMouse, Live Listen, Mantis Q40, Microsoft Soundscape, NaturalReader, Project Relate, Proloquo4Text, Quha Zono, Select to Speak, SerialKeys, ShowSounds, Snap&Read, Sound Notifications, SoundSentry, TD Snap, TapTapSee, Tinytalk, Vehicle Motion Cues, Vocal-Eyes, WordQ, Action Blocks, Android Accessibility Suite, Blindows, Capture Assistant, Color correction, DRACULA family, EasyTutor, HT Reader, Metalmouth, Microsurf, Model T Reader, PROVOX, Real-Time Text (RTT), Soft Vert, TalkBack braille keyboard, TeleTender, Pixel Magnifier, Virgo, WinZoom, Window Bridge, iZoom.
- Folded into an existing answer as an alias (1): JAWS for DOS -> JAWS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 5.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): TeleTender.org -> TeleTender.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/assistive-technology.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## assistive-technology
_Name an assistive or accessibility technology_

Works on my machine:
- [ ] Screen reader
- [ ] Refreshable braille display
- [ ] Sip-and-puff
- [ ] Emacspeak
- [ ] BRLTTY
- [ ] Dasher
- [ ] other: 

Bit Flip:
- [ ] Optophone
- [ ] Optacon
- [ ] Remote infrared audible signage
- [ ] Gnopernicus
- [ ] Lightwriter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 18 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 14 |
| aliases | done | 17 |
| recall | failed | 7 |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## assistive-technology
_Name an assistive or accessibility technology_

Works on my machine:
- [ ] Screen reader
- [ ] Refreshable braille display
- [ ] Sip-and-puff
- [ ] Emacspeak
- [ ] BRLTTY
- [ ] Dasher
- [ ] other: 

Bit Flip:
- [ ] Optophone
- [ ] Optacon
- [ ] Remote infrared audible signage
- [ ] Gnopernicus
- [ ] Lightwriter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 18 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 14 |
| aliases | done | 17 |
| recall | done | 4 |
| links | done | 0 |
| precision | done | 22 |
| search | failed | 0 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 15/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/assistive-technology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Gnopernicus; Emacspeak): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 73, pass B kept 39 of 1192 harvested lines |
| obvious coverage | PASS | 22/22 obvious answers accepted |
| head recall | PASS | head 40/41 common and mid probe answers playable (98%); all depths 59/62 (95%); 3 Inbox-only, 0 added to the Inbox; misses: Braille Edge, IBM ViaVoice, Tobii Pathfinder (design/recall/assistive-technology-probe.md) |
| link coverage | WARN | 32/97 answers have an article (0 found now) (33%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 15/20 with acceptable tier |
| answer count | PASS | 97 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 17 | 17 |
| Race condition | 28 | 28 |
| Heisenbug | 36 | 36 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

Source gaps (report only, adopting a source is the owner's call): 4 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/assistive-technology.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Gnopernicus**: A real GNOME-era Linux screen reader from the early 2000s that almost no one would name, and it is easy to verify in GNOME accessibility history.
- **Works on my machine: Emacspeak**: Raman's Emacs speech layer is a famous cult oddity that hackers retell, since a full desktop is driven by audio inside a text editor.

Contenders:

- Bit Flip: Optophone: A 1913 device that turns printed letters into tones for blind readers, real and historic but better known than Gnopernicus.
- Bit Flip: Optacon: A 1970s tactile reader that vibrates pin arrays under the finger, obscure but well documented and no longer widely used.
- Bit Flip: Lightwriter: An early speech-output communication device for people who cannot speak, real but rarely typed by anyone outside AAC history.
- Works on my machine: Dasher: A zoom-based predictive text interface that players find delightful to show off, though it lacks the in-joke status of Emacspeak.
- Works on my machine: BRLTTY: A console braille daemon that many Linux users know, but it reads as solid infrastructure rather than a show-off pick.
- Works on my machine: Speakup: The Linux kernel's console screen reader, a cult favourite among specialists but too niche for most players to reach for.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## assistive-technology
_Name an assistive or accessibility technology_

Works on my machine:
- [ ] Screen reader
- [ ] Refreshable braille display
- [ ] Sip-and-puff
- [ ] Emacspeak
- [ ] BRLTTY
- [ ] Dasher
- [ ] other: 

Bit Flip:
- [ ] Optophone
- [ ] Optacon
- [ ] Remote infrared audible signage
- [ ] Gnopernicus
- [ ] Lightwriter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 18 |
| harvest | done | 18 |
| filter | done | 67 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 14 |
| aliases | done | 17 |
| recall | done | 4 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

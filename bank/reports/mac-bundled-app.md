# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Mac, macOS, Mac OS, Apple.

## mac-bundled-app

75 candidates; 34 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| News ⚠ counts said off-by-one | 20 | 239 | 897 | 0.99 | leak | judge (override) | leak | — |
| iChat ⚠ counts said off-by-one | 15 | 89 | 289 | 0.97 | leak | judge (override) | leak | — |
| Maps | 14 | 63 | 269 | 0.96 | off-by-one | counts | npe | — |
| Numbers | 46 | 25 | 709 | 0.91 | off-by-one | counts | npe | — |
| Notes | 24 | 20 | 50 | 0.77 | npe | counts | off-by-one | — |
| Terminal | 5 | 33 | 74 | 0.76 | npe | counts | npe | — |
| Automator | 0 | 43 | 161 | 0.72 | npe | counts | leak | — |
| Clock | 27 | 10 | 48 | 0.71 | npe | counts | leak | — |
| Contacts | 24 | 9 | 43 | 0.69 | npe | counts | npe | — |
| Home | 0 | 28 | 48 | 0.60 | npe | counts | leak | — |
| Calculator | 7 | 3 | 101 | 0.59 | npe | counts | off-by-one | — |
| Translate ⚠ counts said npe | 4 | 4 | 78 | 0.56 | race | judge (override) | race | — |
| Pages | 2 | 3 | 44 | 0.47 | leak | counts | npe | — |
| Books | 1 | 9 | 14 | 0.46 | leak | counts | leak | — |
| Find My | 0 | 12 | 8 | 0.40 | leak | counts | leak | — |
| Journal | 7 | 1 | 13 | 0.38 | leak | counts | race | — |
| iPhoto | 0 | 4 | 13 | 0.34 | leak | counts | npe | — |
| Passwords | 1 | 2 | 8 | 0.30 | leak | judge | leak | — |
| Weather | 0 | 4 | 6 | 0.29 | leak | judge | leak | — |
| Finder | 3 | 1 | 5 | 0.28 | off-by-one | judge | off-by-one | — |
| Shortcuts | 1 | 1 | 8 | 0.26 | leak | judge | leak | — |
| Mail | 1 | 2 | 3 | 0.25 | off-by-one | judge | off-by-one | — |
| Puzzle | 0 | 2 | 6 | 0.24 | heisenbug | judge | heisenbug | — |
| iTunes | 0 | 1 | 7 | 0.21 | npe | judge | npe | — |
| Dashboard | 0 | 1 | 5 | 0.19 | leak | judge | leak | — |
| Safari | 0 | 1 | 4 | 0.18 | off-by-one | judge | off-by-one | — |
| Dictionary ⚠ counts said heisenbug | 0 | 0 | 10 | 0.17 | leak | judge (override) | leak | — |
| Image Capture | 0 | 0 | 8 | 0.16 | race | judge | race | — |
| HyperCard | 0 | 2 | 1 | 0.15 | race | judge | race | — |
| Console | 2 | 0 | 2 | 0.15 | leak | judge | leak | — |
| Podcasts | 0 | 1 | 1 | 0.12 | leak | judge | leak | — |
| QuickTime Player | 0 | 1 | 1 | 0.12 | npe | judge | npe | — |
| Calendar | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| Keychain Access | 0 | 0 | 3 | 0.10 | race | judge | race | — |
| Preview | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| Reminders | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| Apple TV | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Chess | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| System Settings | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| iMovie | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Stickies | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| FaceTime | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Boot Camp Assistant | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Font Book ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Front Row ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grapher | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| iDVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iSync ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keynote ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TextEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Time Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sherlock | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Disk Copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disk First Aid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacPaint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MacWrite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SimpleText ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeachText ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple HD SC Setup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple File Exchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Photo Booth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GarageBand ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Disk Utility ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Freeform ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Activity Monitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Digital Color Meter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Key Caps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scrapbook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chooser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iWork ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iLife ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Note Pad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberdog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AppleWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): iChat (counts said off-by-one, now leak), Dictionary (counts said heisenbug, now leak), News (counts said off-by-one, now leak), Translate (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 02:05 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/mac-bundled-app.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Grapher; Sherlock): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/mac-bundled-app.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 75, pass B kept 70 of 1091 harvested lines |
| obvious coverage | PASS | 22/22 obvious answers accepted |
| head recall | PASS | head 36/44 well-known probe answers playable (82%, bar 80% for claude-sonnet-5-5); all depths 59/74 (80%); 0 Inbox-only, 15 added to the Inbox; misses: Grab, Script Editor, System Information, ColorSync Utility, Bluetooth File Exchange, Audio MIDI Setup, Migration Assistant, VoiceOver Utility, AirPort Utility, Directory Utility, Archive Utility, Alarm Clock ... (design/recall/mac-bundled-app-probe.md) |
| link coverage | PASS | 43/76 answers have an article (43 found now) (57%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 76 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | windows-accessory: 9/76 (12%) already score there, e.g. mail, maps, calculator, calendar, contacts |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 26 | 26 |
| Race condition | 12 | 12 |
| Heisenbug | 13 | 13 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 15.

Source gaps (report only, adopting a source is the owner's call): 16 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/mac-bundled-app.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Grapher**: Descends from the Graphing Calculator that Ron Avitzur kept building at Apple after his contract ended, sneaking into the building to finish it, until it shipped on Power Macs.
- **Works on my machine: Sherlock** (joke): Sherlock gave the industry the verb 'getting Sherlocked', for an Apple feature wiping out a third-party app (Watson), so typing it is a knowing nod.

Contenders:

- Bit Flip: HyperCard: first: HyperCard was created by Bill Atkinson, and the original Myst was built with it.
- Works on my machine: HyperCard: Atkinson's HyperCard is a revered deep cut, but many tech-literate players would type it sincerely, so it likely fails the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## mac-bundled-app
_Name a program that came with a Mac_

Works on my machine:
- [ ] HyperCard
- [ ] MacPaint
- [ ] Sherlock
- [ ] Stickies
- [ ] other: 

Bit Flip:
- [ ] Digital Color Meter
- [ ] Grapher
- [ ] Apple File Exchange
- [ ] Cyberdog
- [ ] Apple HD SC Setup
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 31 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 40 |
| aliases | done | 12 |
| recall | done | 78 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (14): Grab, Script Editor, System Information, ColorSync Utility, Bluetooth File Exchange, Audio MIDI Setup, Migration Assistant, VoiceOver Utility, AirPort Utility, Directory Utility, Archive Utility, Alarm Clock, Apple CD Audio Player, DVD Player.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/mac-bundled-app.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:04 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): Graphing Calculator, Apple System Profiler, Apple Video Player, At Ease, Control Panel, Drive Setup, Feedback Assistant, Find File, Folder Actions Setup, Font/DA Mover, Installer, Internet Connect, Jigsaw Puzzle, Launcher, Network Browser, Network Utility, ODBC Administrator, PictureViewer, Printer Setup Utility, Screen Sharing, Stocks, Ticket Viewer, Voice Memos, Wireless Diagnostics, iPhone Mirroring.
- Folded into an existing answer as an alias (2): MoviePlayer -> QuickTime Player, Print Center -> Printer Setup Utility.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/mac-bundled-app.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

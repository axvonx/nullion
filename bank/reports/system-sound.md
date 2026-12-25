# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Mac, macOS, Windows, system sound, alert sound, startup sound.

## system-sound

50 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Glass | 2 | 33 | 67 | 1.00 | off-by-one | counts | npe | — |
| Ping | 6 | 2 | 10 | 0.86 | npe | counts | npe | — |
| Windows Error | 1 | 3 | 8 | 0.82 | off-by-one | judge | off-by-one | — |
| notify | 15 | 2 | 7 | 0.81 | npe | counts | leak | — |
| Pop | 0 | 9 | 37 | 0.80 | npe | counts | leak | — |
| recycle ⚠ counts said npe | 0 | 4 | 11 | 0.80 | race | judge (override) | race | — |
| chord | 0 | 2 | 10 | 0.66 | npe | counts | leak | — |
| Bottle | 0 | 1 | 11 | 0.57 | npe | counts | leak | — |
| Blow | 0 | 1 | 5 | 0.46 | race | judge | race | — |
| Frog | 0 | 2 | 2 | 0.45 | leak | judge | leak | — |
| Windows Hardware Insert | 1 | 0 | 5 | 0.41 | race | judge | race | — |
| Droplet | 0 | 1 | 3 | 0.40 | race | judge | race | — |
| Asterisk | 2 | 0 | 1 | 0.31 | race | judge | race | — |
| chimes | 0 | 0 | 5 | 0.29 | npe | judge | npe | — |
| Hero | 0 | 0 | 5 | 0.29 | leak | judge | leak | — |
| Submarine | 0 | 1 | 1 | 0.28 | leak | judge | leak | — |
| ding | 0 | 0 | 4 | 0.26 | off-by-one | judge | off-by-one | — |
| Monkey | 0 | 0 | 3 | 0.22 | heisenbug | judge | heisenbug | — |
| tada | 0 | 0 | 2 | 0.18 | off-by-one | judge | off-by-one | — |
| Morse | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| Quack | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Mac startup chime ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Sosumi | 0 | 0 | 0 | 0.00 | womm | pin | off-by-one | — |
| Basso ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| The Microsoft Sound ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Funk ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Critical Stop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Purr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows XP Startup ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Windows XP Shutdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Exclamation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Default Beep ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ringin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ringout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Balloon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Hardware Remove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Hardware Fail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Simple Beep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wild Eep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indigo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clink-Klank ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChuToy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Logjam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chimes of Death | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Windows Logoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Battery Low ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Battery Critical ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Navigation Start ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows User Account Control ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): recycle (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

17/20 sampled answers are members (85%); 15/20 also have an acceptable tier. Not members: Windows Logoff (Real Windows logoff sound, but not in scope's named list; Windows logoff/logon sounds are event names/files, not confirmed. Unsure; reject as unlisted variant of shutdown/logoff events.), Windows Balloon (Windows XP has a 'Balloon' file (Windows Balloon.wav) but it is not in scope's listed names and no evidence; unsure, reject.), Windows Battery Low (Windows has Low Battery Alarm event/file, but 'Windows Battery Low' is not a clear official name; unsure, reject.).

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: Windows User Account Control (UAC is a security feature, not a sound; the UAC prompt sound is not a named entry under this name.).

## system-sound
_Name a built-in Mac or Windows alert sound_

Works on my machine:
- [ ] Sosumi
- [ ] The Microsoft Sound
- [ ] Chimes of Death
- [ ] Basso
- [ ] other: 

Bit Flip:
- [ ] Wild Eep
- [ ] Clink-Klank
- [ ] ChuToy
- [ ] Chimes of Death
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 73 |
| harvest | done | 4 |
| filter | done | 21 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 34 |
| aliases | done | 17 |
| recall | done | 85 |
| links | done | 0 |
| precision | done | 19 |
| search | failed | 8 |
| report | pending |  |

## system-sound
_Name a built-in Mac or Windows alert sound_

Works on my machine:
- [ ] Sosumi
- [ ] The Microsoft Sound
- [ ] Chimes of Death
- [ ] Basso
- [ ] other: 

Bit Flip:
- [ ] Wild Eep
- [ ] Clink-Klank
- [ ] ChuToy
- [ ] Chimes of Death
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 73 |
| harvest | done | 4 |
| filter | done | 21 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 34 |
| aliases | done | 17 |
| recall | done | 85 |
| links | done | 0 |
| precision | done | 19 |
| search | failed | 4 |
| report | pending |  |

## Pipeline report

Generated 2026-12-25 15:09 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/system-sound.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Chimes of Death; Sosumi): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/system-sound.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 49, pass B kept 49 of 233 harvested lines |
| obvious coverage | PASS | 24/24 obvious answers accepted |
| head recall | PASS | head 8/10 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 78/109 (72%); 0 Inbox-only, 31 added to the Inbox; misses: Boing, Sample Sound, Sad Mac chime, Mac OS X startup chime, Macintosh Classic startup tone, Windows Notify System Generic, Windows Print complete, Windows Pop-up Blocked, Windows Information Bar, Windows Feed Discovered, Windows 98 startup sound, Windows 3.1 startup sound ... (design/recall/system-sound-probe.md) |
| link coverage | WARN | 4/50 answers have an article (4 found now) (8%); score.py looks up the rest itself |
| precision | PASS | first sample 85%: 3 flagged moved to the Inbox (Windows Logoff, Windows Balloon, Windows Battery Low); 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 47 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | common-password: 12/47 (26%) already score there, e.g. ding, glass, funk, ping, bottle (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 8 | 8 |
| Race condition | 14 | 14 |
| Heisenbug | 7 | 7 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 35.

Source gaps (report only, adopting a source is the owner's call): 36 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/system-sound.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Chimes of Death**: oddity: The Chimes of Death are the eerie arpeggio that classic Macs play in place of the startup chime when the power-on hardware test fails, usually alongside the Sad Mac icon.
- **Works on my machine: Sosumi** (joke): Mac-lore fans type it to show they know the name is a "so sue me" jab born of Apple's legal fight with the Beatles' Apple Corps over music.

Contenders:

- Bit Flip: The Microsoft Sound: other: Brian Eno composed The Microsoft Sound, the Windows 95 startup sound, and has said he made it on a Mac.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## system-sound
_Name a built-in Mac or Windows alert sound_

Works on my machine:
- [ ] Sosumi
- [ ] The Microsoft Sound
- [ ] Chimes of Death
- [ ] Basso
- [ ] other: 

Bit Flip:
- [ ] Wild Eep
- [ ] Clink-Klank
- [ ] ChuToy
- [ ] Chimes of Death
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 73 |
| harvest | done | 4 |
| filter | done | 21 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 34 |
| aliases | done | 17 |
| recall | done | 85 |
| links | done | 0 |
| precision | done | 19 |
| search | done | 4 |
| report | running |  |

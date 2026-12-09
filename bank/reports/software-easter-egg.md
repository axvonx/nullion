# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Easter egg, easter egg, hidden.

## software-easter-egg

11 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Emacs M-x tetris ⚠ no evidence | 0 | 1 | 2 | 0.00 | npe | judge | npe | — |
| Emacs M-x doctor | 0 | 0 | 18 | 0.00 | womm | pin | leak | — |
| Diablo II cow level ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| The Book of Mozilla | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Chrome Dino ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Konami Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Android Honeycomb Tron bumblebee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Android version Easter egg ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Android Oreo Easter egg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Emacs dunnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Emacs M-x zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## software-easter-egg
_Name a software Easter egg_

Works on my machine:
- [ ] Konami Code
- [ ] Chrome Dino
- [ ] Diablo II cow level
- [ ] Emacs M-x doctor
- [ ] Diablo II secret cow level
- [ ] other: 

Bit Flip:
- [ ] The Book of Mozilla
- [ ] Android Honeycomb Tron bumblebee
- [ ] Emacs M-x doctor
- [ ] Emacs M-x zone
- [ ] Emacs M-x spook
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 14 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 33 |
| aliases | done | 3 |
| recall | failed | 225 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## software-easter-egg
_Name a software Easter egg_

Works on my machine:
- [ ] Konami Code
- [ ] Chrome Dino
- [ ] Diablo II cow level
- [ ] Emacs M-x doctor
- [ ] Diablo II secret cow level
- [ ] other: 

Bit Flip:
- [ ] The Book of Mozilla
- [ ] Android Honeycomb Tron bumblebee
- [ ] Emacs M-x doctor
- [ ] Emacs M-x zone
- [ ] Emacs M-x spook
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 14 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 33 |
| aliases | done | 3 |
| recall | failed | 257 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:52 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 9 -> 9 (0 added). Scope: existing.
- Head recall (probe of 33): 6 -> 6 playable. Still missed (no source names them; add by hand if they belong): Adventure's secret room, Super Mario Bros. warp zone, Doom II secret level Grosse, Doom id Software developer room, Warcraft III hidden jokes, Excel 97 flight simulator, Word 97 Pinball, Excel 95 Hall of Tortured Souls, Photoshop hidden splash screens, Android Nougat Neko, Android Lollipop Flappy Bird clone, Windows 3.1 developer credits, Windows 98 hidden developer credits, Mac Finder Macintosh Classic Easter eggs, apt-get moo, Debian aptitude moo, Emacs M-x dunnet, Emacs M-x snake, Emacs M-x dissociated-press, Emacs M-x hanoi, Emacs M-x yow, do a barrel roll, Google Zerg Rush, Atari Breakout Google search, Google askew, Netscape about:mozilla, Firefox about:robots.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 6,458 tokens in, 11,791 out; 52 s wall (memory 49s, sources 3s).

### Added, by tier

## software-easter-egg
_Name a software Easter egg_

Works on my machine:
- [ ] Konami Code
- [ ] Chrome Dino
- [ ] Diablo II cow level
- [ ] Emacs M-x doctor
- [ ] Diablo II secret cow level
- [ ] other: 

Bit Flip:
- [ ] The Book of Mozilla
- [ ] Android Honeycomb Tron bumblebee
- [ ] Emacs M-x doctor
- [ ] Emacs M-x zone
- [ ] Emacs M-x spook
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 14 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 33 |
| aliases | done | 3 |
| recall | failed | 213 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## software-easter-egg
_Name a software Easter egg_

Works on my machine:
- [ ] Konami Code
- [ ] Chrome Dino
- [ ] Diablo II cow level
- [ ] Emacs M-x doctor
- [ ] Diablo II secret cow level
- [ ] other: 

Bit Flip:
- [ ] The Book of Mozilla
- [ ] Android Honeycomb Tron bumblebee
- [ ] Emacs M-x doctor
- [ ] Emacs M-x zone
- [ ] Emacs M-x spook
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 14 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 33 |
| aliases | done | 3 |
| recall | failed | 148 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:52 UTC (Sonnet; precision check 6/9; flagged (stayed in the Inbox): Emacs M-x zone (zone is a documented, bundled screensaver-like Emacs command, not hidden on purpose; evidence is only a file name.); is google down (The list entry is a malformed fragment, and the 'is google down' search result is a plain informational response, not clearly a hidden egg; unsure it is a real egg.); Emacs dunnet (dunnet is a bundled text adventure game shipped openly with Emacs (in lisp/play), not a hidden egg; the source line is just a file name.))

- Accepted into their suggested tiers as (auto), no source names them (6): Microsoft Access 97 developer credits, Vanquish Dancing Robots Easter Egg, apt-get moo, Do a barrel roll, gingerbread man, killer-robots.txt.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/software-easter-egg.md: 6.
- Left for you in the Inbox: 83 (82 unsure, 1 titles to name, 0 clash with a tiered name).

## software-easter-egg
_Name a software Easter egg_

Works on my machine:
- [ ] Konami Code
- [ ] Chrome Dino
- [ ] Diablo II cow level
- [ ] Emacs M-x doctor
- [ ] Diablo II secret cow level
- [ ] other: 

Bit Flip:
- [ ] The Book of Mozilla
- [ ] Android Honeycomb Tron bumblebee
- [ ] Emacs M-x doctor
- [ ] Emacs M-x zone
- [ ] Emacs M-x spook
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 14 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 33 |
| aliases | done | 7 |
| recall | failed | 201 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-09 16:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 5/8 well-known probe answers playable (62%, bar 80% for claude-sonnet-5-5); all depths 14/50 (28%); 2 Inbox-only, 34 added to the Inbox; misses: Emacs M-x dunnet, Emacs M-x zone, Doom id Software developer room, Warcraft III hidden jokes, Mortal Kombat Toasty, Doom 2 s**

Needs a human look:
- scripts/bank/plans/software-easter-egg.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (The Book of Mozilla; Emacs M-x doctor): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/software-easter-egg.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 8, pass B kept 12 of 770 harvested lines |
| obvious coverage | PASS | 10/10 obvious answers accepted |
| head recall | FAIL | head 5/8 well-known probe answers playable (62%, bar 80% for claude-sonnet-5-5); all depths 14/50 (28%); 2 Inbox-only, 34 added to the Inbox; misses: Emacs M-x dunnet, Emacs M-x zone, Doom id Software developer room, Warcraft III hidden jokes, Mortal Kombat Toasty, Doom 2 secret level Grosse, Doom II Wolfenstein secret level, Doom II Icon of Sin John Romero head, Photoshop hidden splash screens, Word 97 Pinball, Excel 95 Hall of Tortured Souls, Excel 2000 Spy Hunter ... (design/recall/software-easter-egg-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 19 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | internet-meme: 2/19 (11%) already score there, e.g. diablo ii cow level, do a barrel roll |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 1 | 1 |
| Race condition | 3 | 3 |
| Heisenbug | 1 | 1 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 120.

Source gaps (report only, adopting a source is the owner's call): 40 listed answers the bank lacks; 7 proposed sources exist (design/source-audit/software-easter-egg.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: The Book of Mozilla**: other: about:mozilla shows verses from the fictional 'Book of Mozilla' that tell the Netscape vs Microsoft browser war, with Microsoft as 'Mammon', and the rebirth of Mozilla as an open-source project.
- **Works on my machine: Emacs M-x doctor** (insider): Emacs users bring up the built-in Eliza-style therapist to show they know the editor's kitchen-sink lore, and it is not a textbook answer.

Contenders:

- Bit Flip: Diablo II cow level: other: Diablo players kept repeating a false rumour that the game had a secret cow level, and Blizzard joked back with the StarCraft cheat 'there is no cow level' before building a real Secret Cow Level into Diablo II.
- Bit Flip: Emacs dunnet: oddity: Dunnet is a full text adventure by Ron Schnell that ships inside GNU Emacs; he first wrote it in 1982 in MacLisp on a DEC-20 and later rewrote it in Emacs Lisp.
- Works on my machine: Emacs M-x tetris: Emacs fans cite it as a joke about the editor's bloat, but it is more common and less distinctive than doctor.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## software-easter-egg
_Name a software Easter egg_

Works on my machine:
- [ ] Konami Code
- [ ] Chrome Dino
- [ ] Diablo II cow level
- [ ] Emacs M-x doctor
- [ ] Diablo II secret cow level
- [ ] other: 

Bit Flip:
- [ ] The Book of Mozilla
- [ ] Android Honeycomb Tron bumblebee
- [ ] Emacs M-x doctor
- [ ] Emacs M-x zone
- [ ] Emacs M-x spook
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 14 |
| filter | done | 13 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 33 |
| aliases | done | 7 |
| recall | failed | 146 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

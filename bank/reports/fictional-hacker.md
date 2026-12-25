# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## fictional-hacker

41 candidates; 33 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Ed ⚠ counts said off-by-one | 310 | 3282 | 849 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Calculator ⚠ counts said off-by-one | 552 | 14373 | 20511 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Barbara Gordon | 83 | 4945 | 8836 | 0.98 | bitflip | pin | leak | — |
| Neo | 2 | 380 | 296 | 0.68 | npe | counts | off-by-one | — |
| Microchip ⚠ counts said npe | 142 | 147 | 42 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| Trinity | 3 | 143 | 78 | 0.56 | npe | counts | npe | — |
| Aiden Pearce | 0 | 30 | 18 | 0.34 | leak | counts | leak | — |
| Savant | 0 | 32 | 8 | 0.30 | race | counts | heisenbug | — |
| Damian Spinelli | 0 | 3 | 6 | 0.18 | heisenbug | judge | heisenbug | — |
| Sombra | 1 | 3 | 1 | 0.14 | leak | judge | leak | — |
| Harper Row | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Lisbeth Salander ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Felicity Smoak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Willow Rosenberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chloe O'Brian ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Motoko Kusanagi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Marcus Holloway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Lone Gunmen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Luther Stickell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Timothy McGee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Futaba Sakura ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chloe Sullivan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Claudia Donovan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marshall Flinkman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rachel Gibson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raoul Silva ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Toshiko Sato ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silver Wolf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zari Tomaz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Natalya Simonova ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chuck Bartowski ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Daisy Johnson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Walter O'Brien ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alyx Vance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stephen J. Bartowski ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Malcolm Wynn-Jones ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quinn Perkins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kevin Fisher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jenny Calendar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Esther Drummond ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mel Bush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Ed (counts said off-by-one, now heisenbug), Calculator (counts said off-by-one, now heisenbug), Microchip (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## fictional-hacker
_Name a fictional hacker or programmer_

Works on my machine:
- [ ] Trinity
- [ ] Willow Rosenberg
- [ ] Sombra
- [ ] Barbara Gordon
- [ ] other: 

Bit Flip:
- [ ] Damian Spinelli
- [ ] Natalya Simonova
- [ ] Malcolm Wynn-Jones
- [ ] Mel Bush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 3 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 40 |
| aliases | done | 8 |
| recall | failed | 104 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## fictional-hacker
_Name a fictional hacker or programmer_

Works on my machine:
- [ ] Trinity
- [ ] Willow Rosenberg
- [ ] Sombra
- [ ] Barbara Gordon
- [ ] other: 

Bit Flip:
- [ ] Damian Spinelli
- [ ] Natalya Simonova
- [ ] Malcolm Wynn-Jones
- [ ] Mel Bush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 3 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 40 |
| aliases | done | 8 |
| recall | failed | 17 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:51 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 48 -> 48 (0 added). Scope: existing.
- Head recall (probe of 42): 18 -> 18 playable. Still missed (no source names them; add by hand if they belong): Angela Bennett, Stanley Jobson, Phantom Phreak, Darlene Alderson, Penelope Garcia, Harold Finch, Samantha Groves, Gordon Clark, Case, Molly Millions, Count Zero, Marcus Yallow, Randy Waterhouse, Wrench, Damien Brenks, Alt Cunningham, Rache Bartmoss, Dinesh Chugtai, Richard Hendricks, Maurice Moss, Roy Trenneman, Kevin Flynn, Cameron Howe, Alan Bradley.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: Fictional hackers, Fictional programmers, Hackers in video games.
- Cost: 1 calls, 5,974 tokens in, 17,515 out; 76 s wall (memory 76s).

### Added, by tier

## fictional-hacker
_Name a fictional hacker or programmer_

Works on my machine:
- [ ] Trinity
- [ ] Willow Rosenberg
- [ ] Sombra
- [ ] Barbara Gordon
- [ ] other: 

Bit Flip:
- [ ] Damian Spinelli
- [ ] Natalya Simonova
- [ ] Malcolm Wynn-Jones
- [ ] Mel Bush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 3 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 40 |
| aliases | done | 8 |
| recall | failed | 130 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## fictional-hacker
_Name a fictional hacker or programmer_

Works on my machine:
- [ ] Trinity
- [ ] Willow Rosenberg
- [ ] Sombra
- [ ] Barbara Gordon
- [ ] other: 

Bit Flip:
- [ ] Damian Spinelli
- [ ] Natalya Simonova
- [ ] Malcolm Wynn-Jones
- [ ] Mel Bush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 3 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 40 |
| aliases | done | 8 |
| recall | failed | 54 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (54): The Plague, Cereal Killer, Lord Nikon, Phantom Phreak, Joey Pardella, Martin Bishop, Whistler, Stanley Jobson, Matthew Farrell, Darlene Alderson, Penelope Garcia, Root, Alec Hardison, Mobley, Trenton, Jeremie Belpois, Case, Marcus Yallow, Randy Waterhouse, Bobby Newmark, Matthew Sobol, Wrench, Otacon, Anna Grímsdóttir, Itaru Hashida, Laughing Man, Richard Hendricks, Dinesh Chugtai, Maurice Moss, Roy Trenneman, Dennis Nedry, Cameron Howe, Kevin Flynn, Alan Bradley, Milo Hoffman, Gordon Clark, Jian-Yang, Angela Bennett, Nicholas Hathaway, Harold Finch, Peter Gibbons, Samir Nagheenanajar, Boris Grishenko, Charlie Bradbury, Hal Emmerich, Itaru "Daru" Hashida, Uiharu Kazari, Kerr Avon, Lucyna Kushinada, Nomi Marks, Ponder Stibbons, Rache Bartmoss, Richard Langly, The Laughing Man.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/fictional-hacker.md: 0.
- Left for you in the Inbox: 8 (7 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 15:05 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): James Halliday (Ready Player One's creator is a game designer and billionaire. The scope spec excludes Ready Player One-style coders unless coding defines them, and no source lists him as a hacker.))

- Accepted into their suggested tiers as (auto), no source names them (6): Lawrence Waterhouse, Henry Dorsett Case, Michael Bolton, Alt Cunningham, Fastjack, Saeran Choi.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/fictional-hacker.md: 2.
- Left for you in the Inbox: 18 (17 unsure, 1 titles to name, 0 clash with a tiered name).

## fictional-hacker
_Name a fictional hacker or programmer_

Works on my machine:
- [ ] Trinity
- [ ] Willow Rosenberg
- [ ] Sombra
- [ ] Barbara Gordon
- [ ] other: 

Bit Flip:
- [ ] Damian Spinelli
- [ ] Natalya Simonova
- [ ] Malcolm Wynn-Jones
- [ ] Mel Bush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 3 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 40 |
| aliases | done | 28 |
| recall | failed | 46 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 15:10 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/fictional-hacker.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Barbara Gordon; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 40, pass B kept 30 of 265 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 25/30 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 70/87 (80%); 2 Inbox-only, 15 added to the Inbox; 1 already rejected, not counted: Lex Murphy; misses: James Halliday, Kenji Koiso, Razor and Blade, Benjamin Engel, Lyle, Carl Arbogast, Wade Load, Cisco, Romero, Mr. Slippery, Manuel O'Kelly Davis, Clara Lille ... (design/recall/fictional-hacker-probe.md) |
| link coverage | WARN | 37/108 answers have an article (0 found now) (34%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 108 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 13 | 13 |
| Race condition | 36 | 36 |
| Heisenbug | 41 | 41 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 42.

Source gaps (report only, adopting a source is the owner's call): 30 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/fictional-hacker.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Barbara Gordon**: other: After the Joker paralysed Batgirl in The Killing Joke (1988), John Ostrander and Kim Yale reinvented Barbara Gordon as the hacker Oracle in Suicide Squad #23 (1989).
- **Works on my machine: none**: Trinity, Willow Rosenberg, Sombra and Barbara Gordon are all sincere answers any tech-literate player would type, and people do not treat them as in-jokes or shibboleths. None has a nameable reputation as the clever answer.

Contenders:

- Bit Flip: Walter O'Brien: other: The Scorpion character is named after the real Walter O'Brien, whose claims of hacking NASA at 13 and of a 197 IQ were publicly questioned, including in a Irish Times investigation.
- Bit Flip: Natalya Simonova: feat: In GoldenEye (1995), programmer Natalya Simonova beats rival coder Boris Grishenko by reprogramming the GoldenEye satellite to burn up in the atmosphere.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## fictional-hacker
_Name a fictional hacker or programmer_

Works on my machine:
- [ ] Trinity
- [ ] Willow Rosenberg
- [ ] Sombra
- [ ] Barbara Gordon
- [ ] other: 

Bit Flip:
- [ ] Damian Spinelli
- [ ] Natalya Simonova
- [ ] Malcolm Wynn-Jones
- [ ] Mel Bush
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 3 |
| harvest | done | 0 |
| filter | done | 30 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 40 |
| aliases | done | 22 |
| recall | done | 43 |
| links | done | 0 |
| precision | done | 16 |
| search | done | 1 |
| report | running |  |

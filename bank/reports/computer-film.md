# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: film, television series, TV series, miniseries, anime.

## computer-film

101 candidates; 75 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Humans | 0 | 908 | 2590 | 0.80 | npe | counts | leak | — |
| The Matrix | 3 | 41 | 104 | 0.80 | npe | counts | off-by-one | — |
| Companion ⚠ counts said npe | 0 | 40 | 34 | 0.79 | race | judge (override) | race | — |
| Atlas ⚠ counts said npe | 0 | 10 | 17 | 0.58 | race | judge (override) | race | — |
| Autómata ⚠ counts said npe | 0 | 12 | 12 | 0.56 | race | judge (override) | race | — |
| Humans in the Loop ⚠ counts said leak | 0 | 2 | 36 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| The Machine | 2 | 2 | 35 | 0.52 | leak | counts | race | — |
| Her | 0 | 2 | 16 | 0.43 | leak | counts | npe | — |
| Jobs | 0 | 3 | 11 | 0.42 | leak | counts | leak | — |
| Betas | 0 | 6 | 5 | 0.41 | race | judge | race | — |
| Upgrade | 0 | 2 | 11 | 0.39 | leak | counts | leak | — |
| Upload | 0 | 0 | 22 | 0.35 | leak | counts | leak | — |
| Disclosure | 0 | 3 | 3 | 0.30 | race | judge | race | — |
| Devs | 0 | 1 | 6 | 0.29 | leak | judge | leak | — |
| The Social Network ⚠ counts said race | 0 | 0 | 11 | 0.28 | off-by-one | judge (override) | off-by-one | — |
| Tau | 0 | 0 | 6 | 0.22 | race | judge | race | — |
| Transcendence | 0 | 0 | 6 | 0.22 | leak | judge | leak | — |
| Simone | 0 | 0 | 4 | 0.18 | race | judge | race | — |
| The Creator | 0 | 0 | 4 | 0.18 | race | judge | race | — |
| The Net | 0 | 0 | 4 | 0.18 | leak | judge | leak | — |
| Short Circuit | 0 | 1 | 1 | 0.15 | npe | judge | npe | — |
| 2001: A Space Odyssey | 0 | 1 | 1 | 0.15 | race | judge | race | — |
| Superintelligence | 0 | 0 | 2 | 0.12 | race | judge | race | — |
| Tetris | 0 | 0 | 2 | 0.12 | race | judge | race | — |
| Ex Machina | 0 | 2 | 0 | 0.12 | npe | judge | npe | — |
| Alphaville | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Hidden Figures | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Mr. Robot | 0 | 0 | 1 | 0.08 | off-by-one | judge | off-by-one | — |
| The Circle | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Scorpion | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| A.I. Artificial Intelligence ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Antitrust ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Automan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avalon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bicentennial Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chappie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Code Lyoko ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Colossus: The Forbin Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Computer Chess ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSI: Cyber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Demon Seed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Desk Set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eagle Eye ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Echelon Conspiracy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Electric Dreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enthiran ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eXistenZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Firewall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Free Guy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ghost in the Shell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Halt and Catch Fire ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| I, Robot ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Jexi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Johnny Mnemonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kimi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M3GAN ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Max Headroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mrs. Davis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Person of Interest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pirates of Silicon Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Psycho-Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ready Player One ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Silicon Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sneakers ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Steve Jobs ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Summer Wars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Computer Wore Tennis Shoes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Internship ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The IT Crowd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Lawnmower Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Mitchells vs. the Machines ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tron ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WarGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Westworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Whiz Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Who Am I ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World on a Wire | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| FeardotCom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Live Free or Die Hard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ralph Breaks the Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Virtuosity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Weird Science ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ra.One ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| D.A.R.Y.L. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smart House ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Track Down ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Open Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I Am Mother ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Subservience ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mercy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| A.I. Rising ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| After Yang ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jung E ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Artifice Girl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bigbug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Love Me ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| My Holo Love ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nirvana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bedwin Hacker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dark Web: Cicada 3301 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReBoot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): The Social Network (counts said race, now off-by-one), Companion (counts said npe, now race), Atlas (counts said npe, now race), Autómata (counts said npe, now race), Humans in the Loop (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## computer-film
_Name a film or TV series about computers or hackers_

Works on my machine:
- [ ] Colossus: The Forbin Project
- [ ] Johnny Mnemonic
- [ ] Pirates of Silicon Valley
- [ ] Desk Set
- [ ] other: 

Bit Flip:
- [ ] World on a Wire
- [ ] Computer Chess
- [ ] Desk Set
- [ ] Bedwin Hacker
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 35 |
| aliases | done | 15 |
| recall | failed | 166 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 02:11 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 51/64 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 81/107 (76%); 26 Inbox-only, 0 added to the Inbox; misses: Pi, Algorithm, Hackerville, Zero Day, The Thirteenth Floor, Almost Human, The Fifth Estate, BlackBerry, Super Pumped, WeC**

Needs a human look:
- scripts/bank/plans/computer-film.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (World on a Wire; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 77, pass B kept 99 of 870 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | FAIL | head 51/64 well-known probe answers playable (80%, bar 80% for claude-sonnet-5-5); all depths 81/107 (76%); 26 Inbox-only, 0 added to the Inbox; misses: Pi, Algorithm, Hackerville, Zero Day, The Thirteenth Floor, Almost Human, The Fifth Estate, BlackBerry, Super Pumped, WeCrashed, Breaking the Code, The Billion Dollar Code ... (design/recall/computer-film-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 113 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 34 | 34 |
| Race condition | 40 | 40 |
| Heisenbug | 14 | 14 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 26.

Source gaps (report only, adopting a source is the owner's call): 28 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/computer-film.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: World on a Wire**: first: Fassbinder's 1973 TV adaptation of Simulacron-3 put a computer-simulated reality on screen decades before The Matrix and The Thirteenth Floor.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: Johnny Mnemonic: The strongest case against it is that it is a mid-depth cyberpunk film which only some players would type sincerely as a Gibson adaptation, while the cult in-joke pick for this category is Hackers (1995); it has a nameable reputation as Keanu's campy flop with the memory-capacity gag, but that is a niche tease rather than something the field widely brings up to signal, so in doubt it is dropped.

Contenders:

- Bit Flip: Computer Chess: oddity: Andrew Bujalski's 2013 film was shot in black and white on vintage analog Sony tube video cameras to mimic early-1980s footage.
- Bit Flip: Desk Set: other: The 1957 Hepburn–Tracy comedy about a computer threatening office jobs credits IBM for its cooperation in the film.
- Works on my machine: The Lawnmower Man: Its dated VR visuals are a running joke, and Stephen King sued to have his name removed from the title, so some players cite it to show off, though it is less iconic than Johnny Mnemonic.
- Works on my machine: Colossus: The Forbin Project: It is a deep-cut 1970 AI-takeover film that some cite to show they know AI cinema beyond 2001, but its reputation as a signalling pick is thin.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computer-film
_Name a film or TV series about computers or hackers_

Works on my machine:
- [ ] Colossus: The Forbin Project
- [ ] Johnny Mnemonic
- [ ] Pirates of Silicon Valley
- [ ] Desk Set
- [ ] other: 

Bit Flip:
- [ ] World on a Wire
- [ ] Computer Chess
- [ ] Desk Set
- [ ] Bedwin Hacker
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 43 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 35 |
| aliases | done | 15 |
| recall | failed | 16 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

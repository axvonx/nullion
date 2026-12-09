# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: film, television series, TV series, miniseries, anime.

## computer-film

48 candidates; 34 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Artificial | 1 | 139 | 457 | 0.80 | npe | counts | leak | — |
| Surrogates | 0 | 7 | 44 | 0.80 | npe | counts | leak | — |
| Simulant ⚠ counts said npe | 0 | 617 | 1103 | 0.80 | race | judge (override) | race | — |
| Vice | 0 | 1 | 20 | 0.45 | leak | counts | leak | — |
| The Singularity | 0 | 2 | 5 | 0.40 | heisenbug | judge | heisenbug | — |
| Finch | 0 | 1 | 6 | 0.34 | race | judge | race | — |
| Runaway | 0 | 1 | 2 | 0.25 | race | judge | race | — |
| The Peripheral | 0 | 1 | 1 | 0.21 | race | judge | race | — |
| CTRL | 4 | 0 | 4 | 0.17 | race | judge | race | — |
| Brainstorm | 0 | 0 | 3 | 0.15 | leak | judge | leak | — |
| Stealth | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| Blade Runner | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| Wisdom of the Crowd | 0 | 0 | 2 | 0.12 | race | judge | race | — |
| Afraid | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| R.U.R. | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| Sleep Dealer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Strange Days ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cyber Heist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Y2K ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Untraceable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Zero Theorem ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Circuitry Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kamen Rider Zero-One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robot & Frank ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I.T. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ron's Gone Wrong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mother/Android ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Morgan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mars Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eve of Destruction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deadly Friend ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Knight Rider ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Questor Tapes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Creation of the Humanoids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paprika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Animatrix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cilada.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I'm Here ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Natural City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kill Command ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Net 2.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enemy of the State ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Scooby-Doo and the Cyber Chase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I'm Your Man ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Klara and the Sun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Soulm8te ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gundam Build Divers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Simulant (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 2001: a space odyssey, a.i. artificial intelligence, a.i. rising, after yang, alphaville, anon, antitrust, archive, atlas, automan, autómata, avalon, bedwin hacker, betas, bicentennial man, bigbug, blackhat, chappie, code lyoko, colossus: the forbin project, companion, computer chess, csi: cyber, cyberpunk: edgerunners, d.a.r.y.l., dark web: cicada 3301, demon seed, desk set, devs, disclosure, eagle eye, echelon conspiracy, electric dreams, enthiran, ergo proxy, ex machina, existenz, feardotcom, firewall, free guy, ghost in the machine, ghost in the shell, hacker, hackers, halt and catch fire, her, hidden figures, humans, humans in the loop, i am mother, i, robot, jexi, jobs, johnny mnemonic, jung e, kimi, live free or die hard, love me, m3gan, max headroom, mercy, mr. robot, mrs. davis, my holo love, nirvana, open windows, person of interest, pirates of silicon valley, psycho-pass, ra.one, ralph breaks the internet, ready player one, reboot, scorpion, short circuit, silicon valley, simone, smart house, sneakers, snowden, steve jobs, subservience, summer wars, superintelligence, sword art online, swordfish, tau, tetris, the artifice girl, the circle, the computer wore tennis shoes, the creator, the imitation game, the internship, the it crowd, the lawnmower man, the machine, the matrix, the mitchells vs. the machines, the net, the social network, track down, transcendence, tron, upgrade, upload, virtuosity, wargames, weird science, westworld, whiz kids, who am i, world on a wire

## Re-source report

2026-12-06 23:53 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 113 -> 161 (48 added). Scope: existing.
- Head recall (probe of 64): 45 -> 48 playable. Still missed (no source names them; add by hand if they belong): Takedown, The Thirteenth Floor, The Congress, Pi, Cherry 2000, Eva, Breaking the Code, The Dropout, WeCrashed, Super Pumped, Startup, Serial Experiments Lain, Armitage III, Megazone 23, .hack//SIGN, Dennō Coil.
- Precision on added answers: 9/10 members; tier questionable: Scooby-Doo and the Cyber Chase.
- Sources added to the plan: Category:Films about artificial intelligence; scope Main sources written: Films about computing, Films about artificial intelligence, Television series about computing.
- Cost: 7 calls, 60,832 tokens in, 60,728 out; 208 s wall (memory 52s, sources 2s, pipeline 100s, promote 1s, names 34s, precision 18s).

### Flagged by the precision reviewer

- Klara and the Sun (Kazuo Ishiguro's 2021 novel, not a film or TV series. Its listing in the AI-films source is a book entry, which is out of scope. Heisenbug is too deep for a widely read novel.)

### Added, by tier

- **Null pointer exception** (3): Artificial, Blade Runner, Surrogates
- **Memory leak** (12): Stealth, Strange Days, Untraceable, The Zero Theorem, Brainstorm, Vice, Deadly Friend, Knight Rider, The Animatrix, Kill Command, Enemy of the State, I'm Your Man
- **Race condition** (19): Sleep Dealer, Cyber Heist, Y2K, Afraid, The Peripheral, Kamen Rider Zero-One, Robot & Frank, I.T., Finch, Zoe, CTRL, Mother/Android, Morgan, Simulant, Mars Express, Runaway, R.U.R., Wisdom of the Crowd, Cilada.com
- **Heisenbug** (14): Circuitry Man, Ron's Gone Wrong, Eve of Destruction, The Questor Tapes, The Creation of the Humanoids, Paprika, The Singularity, I'm Here, Natural City, The Net 2.0, Scooby-Doo and the Cyber Chase, Klara and the Sun, Soulm8te, Gundam Build Divers

## computer-film
_Name a film or TV series about computers or hackers_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 33 |
| merge | done | 3 |
| aliases | done | 33 |
| recall | failed | 139 |
| links | done | 0 |
| precision | pending |  |
| search | done | 1 |
| report | pending |  |

## computer-film
_Name a film or TV series about computers or hackers_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 33 |
| merge | done | 3 |
| aliases | done | 33 |
| recall | failed | 66 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Digimon Adventure (Anime about children and monsters from a digital world, but computing is not the central subject and the evidence is only a disambiguation page, so it is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (34): Pi, The Thirteenth Floor, Almost Human, The Fifth Estate, BlackBerry, Super Pumped, WeCrashed, Breaking the Code, The Billion Dollar Code, Micro Men, Valley of the Boom, iSteve, Mythic Quest, Serial Experiments Lain, Pantheon, Denno Coil, .hack//SIGN, Accel World, Chobits, Code Monkeys, Vivy: Fluorite Eye's Song, Real Humans, The Dropout, Better Than Us, MegaMan NT Warrior, Net Ghost PiPoPa, Cyberchase, A.X.L., Brian and Charles, Cypher, Eva, Jumpin' Jack Flash, Moon, Murder Drones.
- Folded into an existing answer as an alias (2): Tron: Uprising -> Tron, Ghost in the Shell: Stand Alone Complex -> Ghost in the Shell.
- Rejected to design/inbox-rejected/computer-film.md: 17.
- Left for you in the Inbox: 27 (27 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 15:04 UTC (Sonnet; precision check 7/8; flagged (stayed in the Inbox): Start-Up (Only a memory suggestion, and the Wikipedia hit is a disambiguation page. The 2016 Crackle series Start Up is about a fintech startup, but 'Start-Up' is ambiguous (the Korean drama is also 'Start-Up') and nothing confirms the exact title, so I can't call it a confirmed entry.))

- Accepted into their suggested tiers as (auto), no source names them (7): Hackerville, Android, Assassination Nation, Red Rooms, The Signal, Swiped, The Amazing Digital Circus.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/computer-film.md: 3.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name).

## Pipeline report

Generated 2026-12-07 02:27 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 55/72 well-known probe answers playable (76%, bar 80% for claude-sonnet-5-5); all depths 100/109 (92%); 9 Inbox-only, 0 added to the Inbox; misses: The Girl with the Dragon Tattoo, Algorithm, Digimon Adventure, Maniac, Startup, Chuck, Dilbert, Digimon: The Movie, The P**

Needs a human look:
- scripts/bank/plans/computer-film.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 47, pass B kept 28 of 1389 harvested lines |
| obvious coverage | PASS | 32/32 obvious answers accepted |
| head recall | FAIL | head 55/72 well-known probe answers playable (76%, bar 80% for claude-sonnet-5-5); all depths 100/109 (92%); 9 Inbox-only, 0 added to the Inbox; misses: The Girl with the Dragon Tattoo, Algorithm, Digimon Adventure, Maniac, Startup, Chuck, Dilbert, Digimon: The Movie, The Pirates of Silicon Valley, Lain (design/recall/computer-film-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 195 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 9 | 9 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 52 | 52 |
| Memory leak | 46 | 46 |
| Race condition | 37 | 37 |
| Heisenbug | 50 | 50 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 27.

Source gaps (report only, adopting a source is the owner's call): 48 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/computer-film.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computer-film
_Name a film or TV series about computers or hackers_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 64 |
| compare | done | 0 |
| escalate | done | 33 |
| merge | done | 3 |
| aliases | done | 28 |
| recall | failed | 41 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

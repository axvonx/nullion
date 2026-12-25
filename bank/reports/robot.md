# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: robot, robotic, robotics, rover.

## robot

156 candidates; 52 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Handle ⚠ counts said npe | 0 | 577 | 2994 | 0.80 | race | judge (override) | race | — |
| Digit ⚠ counts said npe | 0 | 868 | 1129 | 0.80 | race | judge (override) | race | — |
| Opportunity | 0 | 179 | 746 | 0.77 | npe | counts | npe | — |
| NAO | 0 | 274 | 117 | 0.69 | npe | counts | leak | — |
| Spot | 0 | 81 | 261 | 0.65 | npe | counts | off-by-one | — |
| iCub ⚠ counts said npe | 0 | 121 | 124 | 0.63 | race | judge (override) | race | — |
| Pepper | 0 | 120 | 111 | 0.63 | npe | counts | npe | — |
| Curiosity | 0 | 71 | 124 | 0.60 | npe | counts | off-by-one | — |
| da Vinci | 0 | 42 | 152 | 0.57 | npe | counts | leak | — |
| SPHERES ⚠ counts said npe | 0 | 40 | 150 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| Stretch | 0 | 37 | 140 | 0.56 | leak | counts | race | — |
| UR5 | 0 | 16 | 189 | 0.52 | leak | counts | race | — |
| Baxter | 0 | 24 | 103 | 0.51 | leak | counts | race | — |
| Atlas | 0 | 36 | 49 | 0.49 | leak | counts | npe | — |
| LEGO Mindstorms | 0 | 83 | 18 | 0.49 | leak | counts | npe | — |
| Franka Emika Panda | 0 | 7 | 194 | 0.47 | leak | counts | race | — |
| Cheetah | 0 | 21 | 49 | 0.46 | leak | counts | race | — |
| Cassie | 0 | 13 | 74 | 0.45 | leak | counts | race | — |
| TIAGo | 0 | 18 | 42 | 0.44 | leak | counts | race | — |
| KUKA LBR iiwa | 0 | 12 | 65 | 0.44 | leak | counts | race | — |
| ANYmal | 0 | 7 | 102 | 0.43 | leak | counts | race | — |
| EELS ⚠ counts said leak | 0 | 39 | 14 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Unitree Go2 | 0 | 3 | 178 | 0.41 | leak | counts | race | — |
| PUMA | 0 | 36 | 10 | 0.40 | leak | counts | race | — |
| Perseverance ⚠ counts said leak | 0 | 13 | 30 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Unitree G1 | 0 | 1 | 280 | 0.39 | leak | counts | leak | — |
| AIBO | 0 | 38 | 4 | 0.36 | leak | counts | npe | — |
| TALOS ⚠ counts said leak | 0 | 10 | 20 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| DARwIn-OP | 0 | 17 | 10 | 0.35 | leak | counts | race | — |
| Spirit | 0 | 5 | 27 | 0.33 | leak | counts | npe | — |
| Sophia | 0 | 10 | 11 | 0.32 | leak | counts | npe | — |
| ALOHA | 0 | 2 | 53 | 0.32 | race | counts | race | — |
| Nomad | 0 | 8 | 12 | 0.31 | race | counts | heisenbug | — |
| PARO | 0 | 23 | 3 | 0.31 | race | counts | race | — |
| Astrobee | 0 | 4 | 18 | 0.29 | race | counts | race | — |
| LEAP Hand | 0 | 3 | 23 | 0.29 | race | counts | heisenbug | — |
| Roomba ⚠ counts said race | 0 | 10 | 6 | 0.29 | off-by-one | judge (override) | off-by-one | — |
| Surena | 0 | 5 | 9 | 0.27 | heisenbug | judge | heisenbug | — |
| Valkyrie | 0 | 3 | 13 | 0.26 | race | counts | race | — |
| Franka Research 3 | 0 | 0 | 69 | 0.26 | race | counts | race | — |
| Nadine | 0 | 7 | 5 | 0.26 | heisenbug | judge | heisenbug | — |
| REEM | 0 | 8 | 4 | 0.25 | heisenbug | judge | heisenbug | — |
| NEO | 0 | 5 | 7 | 0.25 | race | judge | race | — |
| Sawyer | 0 | 1 | 25 | 0.25 | race | counts | race | — |
| Poppy | 0 | 5 | 6 | 0.25 | heisenbug | judge | heisenbug | — |
| Kinova Gen3 | 0 | 0 | 48 | 0.24 | race | counts | race | — |
| Yutu | 0 | 13 | 1 | 0.23 | race | counts | race | — |
| WidowX | 0 | 0 | 41 | 0.23 | race | counts | race | — |
| TidyBot | 0 | 5 | 4 | 0.22 | heisenbug | judge | heisenbug | — |
| iRobot Create | 0 | 3 | 7 | 0.22 | race | judge | race | — |
| Cozmo | 0 | 8 | 2 | 0.22 | race | judge | race | — |
| Shadow Hand | 0 | 0 | 36 | 0.22 | heisenbug | counts | race | — |
| Unitree A1 | 0 | 0 | 35 | 0.22 | heisenbug | counts | race | — |
| Allegro Hand | 0 | 0 | 33 | 0.21 | heisenbug | counts | heisenbug | — |
| Apollo | 0 | 1 | 14 | 0.21 | heisenbug | counts | race | — |
| Justin | 0 | 4 | 4 | 0.21 | heisenbug | judge | heisenbug | — |
| Rosalind Franklin | 0 | 4 | 4 | 0.21 | race | judge | race | — |
| Stanley | 0 | 3 | 5 | 0.21 | race | judge | race | — |
| Optimus | 0 | 2 | 7 | 0.20 | npe | judge | npe | — |
| SO-101 | 0 | 0 | 26 | 0.20 | heisenbug | counts | race | — |
| Arduino Robot | 0 | 8 | 1 | 0.20 | race | judge | race | — |
| Zhurong | 0 | 15 | 0 | 0.20 | heisenbug | counts | race | — |
| Unitree H1 | 0 | 0 | 24 | 0.19 | heisenbug | counts | race | — |
| TUG | 0 | 1 | 10 | 0.19 | heisenbug | counts | heisenbug | — |
| xArm | 0 | 0 | 21 | 0.19 | heisenbug | counts | race | — |
| AgileX PiPER | 0 | 0 | 20 | 0.18 | heisenbug | counts | heisenbug | — |
| Agile ONE | 0 | 1 | 7 | 0.18 | heisenbug | judge | heisenbug | — |
| YAM | 0 | 0 | 16 | 0.17 | heisenbug | counts | heisenbug | — |
| LittleDog | 0 | 3 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| Barkour | 0 | 2 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| MINERVA | 0 | 4 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| HOAP | 0 | 4 | 1 | 0.16 | heisenbug | judge | heisenbug | — |
| Booster T1 | 0 | 0 | 11 | 0.15 | heisenbug | counts | heisenbug | — |
| Unimate | 0 | 1 | 4 | 0.15 | leak | judge | leak | — |
| Rashid | 0 | 3 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Robonaut | 0 | 6 | 0 | 0.14 | race | judge | race | — |
| Berkeley Humanoid | 0 | 1 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| Flexiv Rizon | 0 | 1 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| Kiva | 0 | 1 | 3 | 0.13 | race | judge | race | — |
| ASIMO | 0 | 2 | 1 | 0.12 | off-by-one | judge | off-by-one | — |
| Mahru | 0 | 4 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Unitree Z1 | 0 | 0 | 5 | 0.11 | heisenbug | judge | heisenbug | — |
| RB-Y1 | 0 | 0 | 4 | 0.10 | heisenbug | judge | heisenbug | — |
| FANUC CRX | 0 | 1 | 1 | 0.09 | race | judge | race | — |
| UFACTORY Lite 6 | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Int-Ball | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Shakey | 0 | 2 | 0 | 0.08 | leak | judge | leak | — |
| European Robotic Arm | 0 | 2 | 0 | 0.08 | race | judge | race | — |
| Kobian | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Marsokhod | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Sharpa Wave | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| ToddlerBot | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| ViperX | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| XM1216 SUGV | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| Dextre | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| FEDOR | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| KHR-1 | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Twendy-One | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| HRP-4C | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| SORA-Q | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| LEGO Spike Prime | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Stanford Cart | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| BigDog | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Fourier N1 | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| ROBOTIS OMY | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| PackBot | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Freddy | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Gatsby | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| REMUS | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| HumanPlus | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Kismet | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Canadarm ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sojourner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PETMAN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LS3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ARX L5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NexArm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adam Lite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RBQ-10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reBot DevArm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEXEE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aero Hand Open ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scooba ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seaglider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRUIE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Idefix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| K-10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kirobo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LORAX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mobile Servicing System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vyommitra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoë ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stanford Arm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Navlab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raibert Hopper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xianxingzhe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Actroid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PKD Android ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wakamaru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nexi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Salvius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OceanOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ayuda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shalu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TM Xplore I ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AIdol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lunokhod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pragyan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jinchan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TENACIOUS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrOP-M | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| WABOT-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elektro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nereus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Braava ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lyappa arm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Roomba (counts said race, now off-by-one), Perseverance (counts said leak, now off-by-one), Handle (counts said npe, now race), Digit (counts said npe, now race), TALOS (counts said leak, now heisenbug), EELS (counts said leak, now heisenbug), SPHERES (counts said npe, now heisenbug), iCub (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## robot
_Name a real, physical robot (a specific built machine or model, not a fictional character or a software bot)_

Works on my machine:
- [ ] Shakey
- [ ] Unimate
- [ ] BigDog
- [ ] Sojourner
- [ ] other: 

Bit Flip:
- [ ] Elektro
- [ ] Raibert Hopper
- [ ] PrOP-M
- [ ] Freddy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 188 |
| harvest | done | 1 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 26 |
| aliases | done | 32 |
| recall | failed | 128 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## robot
_Name a real, physical robot (a specific built machine or model, not a fictional character or a software bot)_

Works on my machine:
- [ ] Shakey
- [ ] Unimate
- [ ] BigDog
- [ ] Sojourner
- [ ] other: 

Bit Flip:
- [ ] Elektro
- [ ] Raibert Hopper
- [ ] PrOP-M
- [ ] Freddy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 188 |
| harvest | done | 1 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 26 |
| aliases | done | 32 |
| recall | failed | 18 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 11:43 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): YuMi, Motoman, Versatran, IRB 6, Famulus, Cincinnati Milacron T3, Moxi, ROBODOC, CyberKnife, HelpMate, ZEUS, Proteus, Relay, Mako, Cog, Elmer and Elsie, Johns Hopkins Beast, Genghis, Dante II, Hilare, Boss, QRIO, Ameca, Figure 01, HRP-2, WildCat, T-HR3, Honda P2, WABIAN, Vector, Jibo, Robosapien, Automower, Hexbug, Romo, Kuri, MiP, VIPER.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/robot.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:19 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): TurtleBot.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/robot.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 11:47 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/robot.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (PrOP-M; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 155, pass B kept 144 of 683 harvested lines |
| obvious coverage | PASS | 25/25 obvious answers accepted |
| head recall | PASS | head 14/14 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 111/111 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/robot-probe.md) |
| link coverage | WARN | 71/197 answers have an article (71 found now) (36%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 197 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 34/197 (17%) already score there, e.g. spot, pepper, optimus, atlas, spirit |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 27 | 27 |
| Race condition | 54 | 54 |
| Heisenbug | 103 | 103 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/robot.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: PrOP-M**: first: A PrOP-M aboard the Mars 3 lander reached the Martian surface in 1971, making it the first rover on Mars, but the lander failed within seconds, so this tethered, ski-walking rover never moved.
- **Works on my machine: none**: Shakey, Unimate and Sojourner are textbook history answers and BigDog is a viral-video favourite, so players would type them sincerely and none signals a clever move.

Contenders:

- Bit Flip: Nereus: cautionary: WHOI's hybrid robotic vehicle Nereus dived to the bottom of the Challenger Deep in 2009, then was lost, believed imploded, at about 9,900 m in the Kermadec Trench in 2014.
- Bit Flip: Elektro: oddity: Westinghouse's Elektro, shown at the 1939 New York World's Fair, walked by voice command, spoke about 700 words and could smoke cigarettes.
- Works on my machine: Xianxingzhe: Someone steeped in old internet lore might type China's early humanoid, which Japanese web users made a meme over its crotch 'cannon', though few players know it.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## robot
_Name a real, physical robot (a specific built machine or model, not a fictional character or a software bot)_

Works on my machine:
- [ ] Shakey
- [ ] Unimate
- [ ] BigDog
- [ ] Sojourner
- [ ] other: 

Bit Flip:
- [ ] Elektro
- [ ] Raibert Hopper
- [ ] PrOP-M
- [ ] Freddy
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 188 |
| harvest | done | 1 |
| filter | done | 77 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 26 |
| aliases | done | 23 |
| recall | done | 11 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cheat, cheat code, password, video game, console command.

## cheat-code

17 candidates; 13 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| fly | 0 | 1 | 13 | 0.40 | leak | counts | race | — |
| give | 3 | 7 | 131 | 0.40 | leak | counts | leak | — |
| god | 0 | 1 | 0 | 0.40 | off-by-one | judge | off-by-one | — |
| Konami Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| idbehold ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| idchoppers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| idclev ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| idclip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iddqd ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| idfa ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| idkfa ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| idmus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| idmypos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| idspispopd | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| iddt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| noclip ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| notarget ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cheat-code
_Name a video game cheat code_

Works on my machine:
- [ ] idkfa
- [ ] idclip
- [ ] notarget
- [ ] god
- [ ] other: 

Bit Flip:
- [ ] idspispopd
- [ ] idmypos
- [ ] idchoppers
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 10 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 26 |
| aliases | done | 4 |
| recall | failed | 90 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cheat-code
_Name a video game cheat code_

Works on my machine:
- [ ] idkfa
- [ ] idclip
- [ ] notarget
- [ ] god
- [ ] other: 

Bit Flip:
- [ ] idspispopd
- [ ] idmypos
- [ ] idchoppers
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 10 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 26 |
| aliases | done | 4 |
| recall | failed | 9 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:50 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 19 -> 19 (0 added). Scope: existing.
- Head recall (probe of 35): 18 -> 18 playable. Still missed (no source names them; add by hand if they belong): Rosebud, motherlode, power overwhelming, aspirine, whosyourdaddy, thereisnospoon, show me the money, leave me alone, black sheep wall, BAGUVIX, ABACABB, operation CWAL, JUSTIN BAILEY, impulse 101, hurtme, impulse 9, impulse 200.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 6,440 tokens in, 10,365 out; 47 s wall (memory 46s, sources 1s).

### Added, by tier

## cheat-code
_Name a video game cheat code_

Works on my machine:
- [ ] idkfa
- [ ] idclip
- [ ] notarget
- [ ] god
- [ ] other: 

Bit Flip:
- [ ] idspispopd
- [ ] idmypos
- [ ] idchoppers
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 10 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 26 |
| aliases | done | 4 |
| recall | failed | 128 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## cheat-code
_Name a video game cheat code_

Works on my machine:
- [ ] idkfa
- [ ] idclip
- [ ] notarget
- [ ] god
- [ ] other: 

Bit Flip:
- [ ] idspispopd
- [ ] idmypos
- [ ] idchoppers
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 10 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 26 |
| aliases | done | 4 |
| recall | failed | 34 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 8/10, second sample 10/10; flagged (stayed in the Inbox): tcl (A scripting language (Tcl) and no known cheat code of that name; the evidence is a disambiguation page only.); Ophelia (No known video game cheat code with this name; the Wikipedia article is a namesake (Hamlet character). Unsure it exists, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (47): rosebud, motherlode, power overwhelming, show me the money, whosyourdaddy, black sheep wall, operation CWAL, thereisnospoon, iseedeadpeople, greedisgood, aspirine, BAGUVIX, LEAVEMEALONE, ROCKETMAN, AIWPRTON, UZUMYMW, GESUNDHEIT, PANZER, THUGSTOOLS, PRECIOUSPROTECTION, kaching, klapaucius, how do you turn this on, JUSTIN BAILEY, 007 373 5963, NARPAS SWORD, ENGAGE RIDLEY MOTHER FUCKER, ABACABB, impulse 101, ghost, give all, tgm, behindview, buddha, allammo, There is no cow level, Medieval Man, AEZAKMI, LXGIWYL, War Ain't What It Used to Be, Food for Thought, Radio Free Zerg, The Gathering, Game Over Man, Robin Hood, DNSTUFF, DNKROZ.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cheat-code.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:49 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): kaching, 007 373 5963.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cheat-code.md: 0.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 15:08 UTC (Sonnet; precision check 0/2; flagged (stayed in the Inbox): UZUMYMW (No source line or article names it; kept from memory only. I can't confirm it is a real, documented cheat code, so reject.); AIWPRTON (No evidence of existence; found location not recorded and filter kept it from memory. I don't recognize it as a documented cheat code, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cheat-code.md: 0.
- Left for you in the Inbox: 11 (11 unsure, 0 titles to name, 0 clash with a tiered name).

## cheat-code
_Name a video game cheat code_

Works on my machine:
- [ ] idkfa
- [ ] idclip
- [ ] notarget
- [ ] god
- [ ] other: 

Bit Flip:
- [ ] idspispopd
- [ ] idmypos
- [ ] idchoppers
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 10 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 26 |
| aliases | done | 21 |
| recall | done | 17 |
| links | done | 0 |
| precision | failed | 38 |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 11/20 also have an acceptable tier. Not members: PANZER (No source, and I am not sure it is a documented cheat code.).

## Pipeline report

Generated 2026-12-07 05:49 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cheat-code.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (idspispopd; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 17, pass B kept 17 of 102 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | head 8/9 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 59/63 (94%); 4 Inbox-only, 0 added to the Inbox; misses: something for nothing, ophelia, keysersoze, tcl (design/recall/cheat-code-probe.md) |
| link coverage | WARN | 1/60 answers have an article (0 found now) (2%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 11/20 with acceptable tier |
| answer count | PASS | 60 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 19 | 19 |
| Memory leak | 9 | 9 |
| Race condition | 21 | 21 |
| Heisenbug | 8 | 8 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 11.

Source gaps (report only, adopting a source is the owner's call): 10 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/cheat-code.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: idspispopd**: other: IDSPISPOPD stands for 'Smashing Pumpkins Into Small Piles Of Putrid Debris' and was replaced by idclip in Doom II.
- **Works on my machine: none**: IDKFA, idclip, notarget and god are sincere answers any Doom or Quake player would type, and none is known as an in-joke or shibboleth that signals insider status.

Contenders:

- Bit Flip: idclip: other: idclip was introduced in Doom II to replace the original Doom's no-clip cheat idspispopd, and Doom-engine source ports accept it in both games.
- Bit Flip: idmypos: oddity: idmypos prints the player's map coordinates and facing angle in hexadecimal, a developer debug aid left in the shipped game.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cheat-code
_Name a video game cheat code_

Works on my machine:
- [ ] idkfa
- [ ] idclip
- [ ] notarget
- [ ] god
- [ ] other: 

Bit Flip:
- [ ] idspispopd
- [ ] idmypos
- [ ] idchoppers
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 0 |
| filter | done | 10 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | done | 17 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 1 |
| report | running |  |

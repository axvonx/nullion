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

## Pipeline report

Generated 2026-12-06 19:24 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 5/9 well-known probe answers playable (56%, bar 80% for claude-sonnet-5-5); all depths 14/51 (27%); 36 Inbox-only, 1 added to the Inbox; misses: rosebud, motherlode, power overwhelming, show me the money, whosyourdaddy, black sheep wall, operation CWAL, thereisnospoon,**

Needs a human look:
- scripts/bank/plans/cheat-code.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (idspispopd; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 17, pass B kept 17 of 102 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | FAIL | head 5/9 well-known probe answers playable (56%, bar 80% for claude-sonnet-5-5); all depths 14/51 (27%); 36 Inbox-only, 1 added to the Inbox; misses: rosebud, motherlode, power overwhelming, show me the money, whosyourdaddy, black sheep wall, operation CWAL, thereisnospoon, iseedeadpeople, greedisgood, ASPIRINE, BAGUVIX ... (design/recall/cheat-code-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 19 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 2 | 2 |
| Memory leak | 6 | 6 |
| Race condition | 6 | 6 |
| Heisenbug | 0 | 0 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 37.

Source gaps (report only, adopting a source is the owner's call): 38 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/cheat-code.md).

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
| aliases | done | 4 |
| recall | failed | 9 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

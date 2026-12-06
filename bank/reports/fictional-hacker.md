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

## Pipeline report

Generated 2026-12-06 08:17 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 13/22 well-known probe answers playable (59%, bar 80% for claude-sonnet-5-5); all depths 21/61 (34%); 37 Inbox-only, 3 added to the Inbox; misses: The Plague, Cereal Killer, Lord Nikon, Phantom Phreak, Joey Pardella, Martin Bishop, Whistler, Stanley Jobson, Matthew Far**

Needs a human look:
- scripts/bank/plans/fictional-hacker.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Barbara Gordon; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 40, pass B kept 30 of 265 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | FAIL | head 13/22 well-known probe answers playable (59%, bar 80% for claude-sonnet-5-5); all depths 21/61 (34%); 37 Inbox-only, 3 added to the Inbox; misses: The Plague, Cereal Killer, Lord Nikon, Phantom Phreak, Joey Pardella, Martin Bishop, Whistler, Stanley Jobson, Matthew Farrell, Darlene Alderson, Penelope Garcia, Root ... (design/recall/fictional-hacker-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | PASS | 48 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 5/48 (10%) already score there, e.g. elliot alderson, trinity, futaba sakura, stephen j. bartowski, barbara gordon |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 7 | 7 |
| Race condition | 11 | 11 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 40.

Source gaps (report only, adopting a source is the owner's call): 46 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/fictional-hacker.md).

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
| aliases | done | 8 |
| recall | failed | 17 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

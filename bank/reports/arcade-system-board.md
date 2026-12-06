# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: arcade, system board, MAME, PCB.

## arcade-system-board

16 candidates; 15 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Atomiswave ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bubble System ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CPS-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CPS-2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CPS-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DECO Cassette System | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| ExA-Arcadia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyper Neo Geo 64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NESYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NESiCAxLive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neo Geo MVS ⚠ no evidence | 0 | 1 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Nintendo VS. System ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PolyGame Master ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System 573 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TIA-MC-1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taito Type X ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## arcade-system-board
_Name an arcade system board_

Works on my machine:
- [ ] Hyper Neo Geo 64
- [ ] Atomiswave
- [ ] System 573
- [ ] other: 

Bit Flip:
- [ ] TIA-MC-1
- [ ] DECO Cassette System
- [ ] PolyGame Master
- [ ] ExA-Arcadia
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 0 |
| filter | done | 14 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 5 |
| recall | failed | 124 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Pipeline report

Generated 2026-12-06 19:26 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 6/22 well-known probe answers playable (27%, bar 80% for claude-sonnet-5-5); all depths 13/50 (26%); 37 Inbox-only, 0 added to the Inbox; misses: Sega Model 3, Sega System 32, Sega System 18, Sega Model 1, Triforce, Sega Lindbergh, NAOMI 2, RingEdge, Sega Chihiro, Sega**

Needs a human look:
- scripts/bank/plans/arcade-system-board.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (DECO Cassette System; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 16 of 177 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | FAIL | head 6/22 well-known probe answers playable (27%, bar 80% for claude-sonnet-5-5); all depths 13/50 (26%); 37 Inbox-only, 0 added to the Inbox; misses: Sega Model 3, Sega System 32, Sega System 18, Sega Model 1, Triforce, Sega Lindbergh, NAOMI 2, RingEdge, Sega Chihiro, Sega ST-V, Sega System 24, Sega Hikaru ... (design/recall/arcade-system-board-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 21 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 4 | 4 |
| Race condition | 3 | 3 |
| Heisenbug | 6 | 6 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 37.

Source gaps (report only, adopting a source is the owner's call): 37 listed answers the bank lacks; 2 proposed sources exist (design/source-audit/arcade-system-board.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: DECO Cassette System**: first: Games were loaded from audio cassette tapes into RAM at boot, making it widely cited as the first standardized arcade system with swappable games; BurgerTime debuted on it.
- **Works on my machine: none**: No candidate is both a name show-offs type on purpose and one with a nameable in-joke or shibboleth reputation; Atomiswave and System 573 are sincere answers for arcade fans, and Hyper Neo Geo 64 is only a deep cut with no famous reputation.

Contenders:

- Bit Flip: Bubble System: oddity: Konami's Bubble System stored games on magnetic bubble memory cartridges that had to be heated before they could be read, so the board showed a warm-up countdown at power-on; Gradius was released on it.
- Bit Flip: Hyper Neo Geo 64: cautionary: SNK's 3D Hyper Neo Geo 64 (1997) failed commercially and received only seven games before it was discontinued.
- Works on my machine: Hyper Neo Geo 64: SNK fans might type it as the short-lived 3D successor to the MVS with only a handful of games, but its reputation is too thin for a clear in-joke.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## arcade-system-board
_Name an arcade system board_

Works on my machine:
- [ ] Hyper Neo Geo 64
- [ ] Atomiswave
- [ ] System 573
- [ ] other: 

Bit Flip:
- [ ] TIA-MC-1
- [ ] DECO Cassette System
- [ ] PolyGame Master
- [ ] ExA-Arcadia
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 43 |
| harvest | done | 0 |
| filter | done | 14 |
| compare | done | 0 |
| escalate | done | 0 |
| merge | done | 29 |
| aliases | done | 5 |
| recall | failed | 6 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

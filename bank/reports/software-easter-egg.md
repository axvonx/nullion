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

## Pipeline report

Generated 2026-12-06 19:41 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: sonnet failed after 2 attempts: ValueError: expected a JSON list of 5 to 5 answer groups**

Needs a human look:
- scripts/bank/plans/software-easter-egg.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (The Book of Mozilla; Emacs M-x doctor): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 8, pass B kept 12 of 770 harvested lines |
| answer count | WARN | 9 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 2 | 2 |
| Memory leak | 1 | 1 |
| Race condition | 1 | 1 |
| Heisenbug | 0 | 0 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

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
| aliases | done | 3 |
| recall | failed | 257 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

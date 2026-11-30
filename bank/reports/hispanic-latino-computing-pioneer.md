# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## hispanic-latino-computing-pioneer

23 candidates; 14 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Ricardo Baeza-Yates | 0 | 3 | 0 | 0.40 | race | judge | race | — |
| Alberto O. Mendelzon | 0 | 16 | 0 | 0.40 | leak | counts | race | — |
| Eric Goles | 0 | 4 | 0 | 0.40 | leak | judge | leak | — |
| Martín Abadi | 0 | 2 | 0 | 0.32 | race | judge | race | — |
| Luis von Ahn | 0 | 1 | 0 | 0.20 | womm | pin | off-by-one | — |
| Gonzalo Navarro | 0 | 1 | 0 | 0.20 | leak | judge | leak | — |
| Héctor García-Molina | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Sergio Rajsbaum | 0 | 1 | 0 | 0.20 | race | judge | race | — |
| Manuel Blum ⚠ no evidence | 0 | 0 | 1 | 0.00 | npe | judge | npe | — |
| Luis Gravano ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miguel de Icaza ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Matías Duarte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Manuel Sadosky | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Verónica Becher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carlos Gershenson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Veronica Dahl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| J.J. Garcia-Luna-Aceves ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gabriel Wainer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carlos A. Coello Coello ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Marina Umaschi Bers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jorge Urrutia Galicia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fabián E. Bustamante ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| María Cecilia Rivara ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## hispanic-latino-computing-pioneer
_Name a Hispanic or Latino computing pioneer_

Works on my machine:
- [ ] Manuel Blum
- [ ] Luis von Ahn
- [ ] Gonzalo Navarro
- [ ] Héctor García-Molina
- [ ] other: 

Bit Flip:
- [ ] Verónica Dahl
- [ ] Alberto O. Mendelzon
- [ ] Manuel Sadosky
- [ ] Eric Goles
- [ ] Verónica Becher
- [ ] Veronica Dahl
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 10 |
| aliases | done | 12 |
| recall | failed | 78 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## hispanic-latino-computing-pioneer
_Name a Hispanic or Latino computing pioneer_

Works on my machine:
- [ ] Manuel Blum
- [ ] Luis von Ahn
- [ ] Gonzalo Navarro
- [ ] Héctor García-Molina
- [ ] other: 

Bit Flip:
- [ ] Verónica Dahl
- [ ] Alberto O. Mendelzon
- [ ] Manuel Sadosky
- [ ] Eric Goles
- [ ] Verónica Becher
- [ ] Veronica Dahl
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 10 |
| aliases | done | 12 |
| recall | failed | 167 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 23:11 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Eric Goles, Raúl Rojas, Armando Solar-Lezama, Jaime Carbonell, Héctor Geffner, Héctor Zenil, Bernardo Huberman, Guillermo Rauch.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 0.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

## Pipeline report

Generated 2026-11-30 23:11 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 11/15 common and mid probe answers playable (73%); all depths 18/30 (60%); 12 Inbox-only, 0 added to the Inbox; misses: Eduardo Sontag, Marcos Kiwi, Alejandro López-Ortiz, Carlos Castillo, César Hidalgo, Marcelo Arenas, Pablo Barceló, Leopoldo Bertossi, Juan Reutter, J**

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Manuel Sadosky; Luis von Ahn): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 17, pass B kept 22 of 126 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | FAIL | head 11/15 common and mid probe answers playable (73%); all depths 18/30 (60%); 12 Inbox-only, 0 added to the Inbox; misses: Eduardo Sontag, Marcos Kiwi, Alejandro López-Ortiz, Carlos Castillo, César Hidalgo, Marcelo Arenas, Pablo Barceló, Leopoldo Bertossi, Juan Reutter, Jorge Pérez, Francisco Rodríguez-Henríquez, Rafael Reif (design/recall/hispanic-latino-computing-pioneer-probe.md): below 85%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 31 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 2 | 2 |
| Memory leak | 7 | 7 |
| Race condition | 19 | 19 |
| Heisenbug | 1 | 1 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 12.

Source gaps (report only, adopting a source is the owner's call): 13 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/hispanic-latino-computing-pioneer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Manuel Sadosky**: Argentina's pioneer of computing, who built early machines and ran the country's computer science programs, so almost nobody would name him.
- **Works on my machine: Luis von Ahn**: The CAPTCHA and reCAPTCHA story is widely retold, and a show-off can use it to sound like they know the origin of the internet's 'I am not a robot' checks.

Contenders:

- Bit Flip: Veronica Dahl: A logic programming pioneer known for Prolog-based work, real and verifiable, but more widely cited than Sadosky.
- Bit Flip: Alberto O. Mendelzon: A database researcher and Argentine-born computer scientist, obscure enough to surprise, though his Hispanic classification on Wikipedia is less clear.
- Bit Flip: Verónica Becher: An Argentine computer scientist in algorithmic information theory, verifiable and exotic, though less recognized than Sadosky.
- Works on my machine: Manuel Blum: A Turing Award winner whose complexity theory work could be name-dropped to sound smart, but he is more a respected name than a story people retell.
- Works on my machine: Héctor García-Molina: A Stanford database systems researcher whose name is recognized in the field but is unlikely to be a show-off's first reach.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## hispanic-latino-computing-pioneer
_Name a Hispanic or Latino computing pioneer_

Works on my machine:
- [ ] Manuel Blum
- [ ] Luis von Ahn
- [ ] Gonzalo Navarro
- [ ] Héctor García-Molina
- [ ] other: 

Bit Flip:
- [ ] Verónica Dahl
- [ ] Alberto O. Mendelzon
- [ ] Manuel Sadosky
- [ ] Eric Goles
- [ ] Verónica Becher
- [ ] Veronica Dahl
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 10 |
| aliases | done | 6 |
| recall | failed | 4 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## language-designer

146 candidates; 69 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Stephen Wolfram ⚠ counts said off-by-one | 10 | 92 | 89 | 0.98 | leak | judge (override) | leak | — |
| Brian Kernighan | 32 | 64 | 42 | 0.89 | off-by-one | counts | npe | — |
| Edsger W. Dijkstra | 1 | 463 | 439 | 0.86 | npe | counts | npe | — |
| Robin Milner | 0 | 117 | 207 | 0.80 | npe | counts | leak | — |
| John G. Kemeny | 0 | 112 | 78 | 0.79 | npe | counts | leak | — |
| Grace Hopper | 2 | 30 | 25 | 0.67 | npe | counts | npe | — |
| John McCarthy | 0 | 48 | 29 | 0.63 | npe | counts | npe | — |
| John Backus | 0 | 39 | 22 | 0.59 | npe | counts | npe | — |
| Yukihiro Matsumoto | 0 | 25 | 33 | 0.59 | npe | counts | npe | — |
| Arvind ⚠ counts said leak | 6 | 5 | 12 | 0.54 | heisenbug | judge (override) | heisenbug | — |
| Barbara Liskov | 2 | 15 | 10 | 0.54 | leak | counts | leak | — |
| Dennis Ritchie ⚠ counts said leak | 23 | 11 | 3 | 0.53 | off-by-one | judge (override) | off-by-one | — |
| Herbert A. Simon ⚠ counts said leak | 0 | 26 | 15 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Seymour Papert | 0 | 14 | 24 | 0.52 | leak | counts | leak | — |
| Konrad Zuse ⚠ counts said leak | 0 | 70 | 3 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Donald Knuth | 2 | 6 | 7 | 0.44 | npe | judge | npe | — |
| CODASYL | 0 | 99 | 0 | 0.39 | leak | counts | race | — |
| Tony Hoare | 0 | 16 | 4 | 0.38 | leak | counts | npe | — |
| Rod Burstall | 0 | 7 | 9 | 0.38 | heisenbug | judge | heisenbug | — |
| Valentin Turchin ⚠ counts said leak | 0 | 5 | 10 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Christopher Strachey | 0 | 13 | 3 | 0.35 | leak | counts | race | — |
| Tim Berners-Lee | 0 | 5 | 7 | 0.34 | npe | judge | npe | — |
| Adriaan van Wijngaarden ⚠ counts said leak | 0 | 11 | 3 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Heinz Rutishauser | 0 | 9 | 3 | 0.32 | heisenbug | judge | heisenbug | — |
| Gerald Jay Sussman | 0 | 5 | 5 | 0.31 | race | judge | race | — |
| Niklaus Wirth ⚠ counts said race | 0 | 11 | 2 | 0.31 | npe | judge (override) | npe | — |
| Ken Thompson | 0 | 5 | 4 | 0.29 | npe | judge | npe | — |
| Kenneth E. Iverson | 0 | 5 | 3 | 0.27 | race | judge | race | — |
| Peter Naur | 0 | 4 | 3 | 0.26 | race | judge | race | — |
| James Gosling | 0 | 5 | 2 | 0.25 | off-by-one | judge | off-by-one | — |
| Kristen Nygaard | 0 | 8 | 1 | 0.25 | leak | judge | leak | — |
| Ole-Johan Dahl | 0 | 8 | 1 | 0.25 | leak | judge | leak | — |
| Guido van Rossum | 0 | 3 | 3 | 0.24 | off-by-one | judge | off-by-one | — |
| Alain Colmerauer | 0 | 7 | 1 | 0.24 | race | judge | race | — |
| Peter Landin | 0 | 5 | 1 | 0.21 | heisenbug | judge | heisenbug | — |
| Andrey Yershov | 0 | 11 | 0 | 0.21 | heisenbug | counts | heisenbug | — |
| Rob Pike ⚠ counts said heisenbug | 10 | 0 | 0 | 0.20 | leak | judge (override) | leak | — |
| Alan Kay | 0 | 9 | 0 | 0.19 | npe | judge | npe | — |
| Friedrich L. Bauer | 0 | 8 | 0 | 0.19 | heisenbug | judge | heisenbug | — |
| Bertrand Meyer | 0 | 3 | 1 | 0.18 | leak | judge | leak | — |
| Robert Kowalski | 0 | 3 | 1 | 0.18 | race | judge | race | — |
| Per Brinch Hansen | 0 | 7 | 0 | 0.18 | heisenbug | judge | heisenbug | — |
| Jean E. Sammet | 0 | 6 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| Bjarne Stroustrup | 0 | 1 | 2 | 0.16 | off-by-one | judge | off-by-one | — |
| Rich Hickey | 0 | 2 | 1 | 0.15 | leak | judge | leak | — |
| Pat Hanrahan | 0 | 2 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Klaus Samelson | 0 | 4 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Paul Graham | 0 | 4 | 0 | 0.14 | leak | judge | leak | — |
| Max Mathews | 0 | 4 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Cynthia Solomon | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Don Sannella | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Luca Cardelli | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| John Hughes (computer scientist) | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| Harold V. McIntosh | 0 | 1 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Alan Perlis | 0 | 3 | 0 | 0.12 | race | judge | race | — |
| Larry Wall | 0 | 3 | 0 | 0.12 | off-by-one | judge | off-by-one | — |
| John Ousterhout | 1 | 1 | 0 | 0.12 | leak | judge | leak | — |
| Robert Griesemer | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| Stephen R. Bourne | 0 | 2 | 0 | 0.09 | race | judge | race | — |
| Gerard J. Holzmann | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| John C. Reynolds | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| John Mauchly | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Jim Horning | 0 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Jacob T. Schwartz | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Kateryna Yushchenko | 0 | 0 | 1 | 0.06 | bitflip | pin | heisenbug | — |
| Roberto Ierusalimschy | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Xavier Leroy | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Simon Peyton Jones | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| John Launchbury | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Charles H. Moore | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| David J. Farber | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| David Turner | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Guy L. Steele Jr. | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Jean Ichbiah | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Joe Armstrong | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Peter J. Weinberger | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Ralph Griswold | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Thomas E. Kurtz | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Philip Wadler | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Paul Hudak | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Adele Goldberg | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Gregor Kiczales | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Matthias Felleisen | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| John M. Scholes | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Butler Lampson | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Robert L. Cook | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Adin Falkoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alfred Aho ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Anders Hejlsberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Anthony James Barr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthur Whitney ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Benoît Minisini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brad Cox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carl Sassenrath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Craig Chambers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David H. Munro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Don Syme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eugene McDonnell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greg Nelson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James G. Mitchell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeff Bezanson ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jeremy Ashkenas ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| John Chambers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joseph Henry Wegstein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martin Odersky ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Martin Richards ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mike Cowlishaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rasmus Lerdorf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Robert Fourer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robin Popplestone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roger Hui ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walter Bright ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Matthew Flatt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jürg Gutknecht ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wally Feurzeig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Christophe de Dinechin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ross Ihaka ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robert Gentleman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terry A. Davis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| David Korn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ken Knowlton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brian Reid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alan H. Borning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anthony C. Hearn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Warnock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David Ungar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Donald Chamberlin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| William Wulf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hundred Rabbits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chris Lattner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lars Bak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bernard Galler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hermann Bottenbruch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charles Leonard Hamblin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Amsden Starkweather ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike Woodger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Why the lucky stiff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kathleen Booth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conor McBride ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brendan Eich ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tom Duff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charles Geschke ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alan Edelman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Charles E. Leiserson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Katherine Yelick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guy Blelloch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Adriaan van Wijngaarden (counts said leak, now heisenbug), Dennis Ritchie (counts said leak, now off-by-one), Konrad Zuse (counts said leak, now heisenbug), Niklaus Wirth (counts said race, now npe), Rob Pike (counts said heisenbug, now leak), Stephen Wolfram (counts said off-by-one, now leak), Valentin Turchin (counts said leak, now heisenbug), Arvind (counts said leak, now heisenbug), Herbert A. Simon (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## language-designer
_Name a programming language designer_

Works on my machine:
- [ ] Terry A. Davis
- [ ] Why the lucky stiff
- [ ] Kenneth E. Iverson
- [ ] Charles H. Moore
- [ ] Alan Kay
- [ ] Niklaus Wirth
- [ ] Brian Kernighan
- [ ] Simon Peyton Jones
- [ ] Guy L. Steele Jr.
- [ ] Arthur Whitney
- [ ] other: 

Bit Flip:
- [ ] Kateryna Yushchenko
- [ ] Ken Knowlton
- [ ] Carl Sassenrath
- [ ] Kathleen Booth
- [ ] Valentin Turchin
- [ ] Hundred Rabbits
- [ ] Bernard Galler
- [ ] Roger Hui
- [ ] Anthony C. Hearn
- [ ] Andrey Yershov
- [ ] Heinz Rutishauser
- [ ] John Amsden Starkweather
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 0 |
| filter | done | 88 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 11 |
| aliases | done | 32 |
| recall | done | 98 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## language-designer
_Name a programming language designer_

Works on my machine:
- [ ] Terry A. Davis
- [ ] Why the lucky stiff
- [ ] Kenneth E. Iverson
- [ ] Charles H. Moore
- [ ] Alan Kay
- [ ] Niklaus Wirth
- [ ] Brian Kernighan
- [ ] Simon Peyton Jones
- [ ] Guy L. Steele Jr.
- [ ] Arthur Whitney
- [ ] other: 

Bit Flip:
- [ ] Kateryna Yushchenko
- [ ] Ken Knowlton
- [ ] Carl Sassenrath
- [ ] Kathleen Booth
- [ ] Valentin Turchin
- [ ] Hundred Rabbits
- [ ] Bernard Galler
- [ ] Roger Hui
- [ ] Anthony C. Hearn
- [ ] Andrey Yershov
- [ ] Heinz Rutishauser
- [ ] John Amsden Starkweather
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 0 |
| filter | done | 88 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 11 |
| aliases | done | 32 |
| recall | done | 79 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 13/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/language-designer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Kateryna Yushchenko; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 256, pass B kept 251 of 2509 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 31/35 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 53/66 (80%); 13 Inbox-only, 0 added to the Inbox; misses: José Valim, Andrew Kelley, Raymond Boyce, Cleve Moler, Urban Müller, Chris Pressey, David Morgan-Mar, Ben Olmstead, Wouter van Oortmerssen, Don Woods, ALGOL 60 committee, Haskell Committee ... (design/recall/language-designer-probe.md) |
| link coverage | PASS | 133/139 answers have an article (0 found now) (96%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 13/20 with acceptable tier |
| answer count | PASS | 139 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | turing-award-winner: 20/139 (14%) already score there, e.g. dennis ritchie, alan kay, donald knuth, edsger w. dijkstra, john backus |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 39 | 39 |
| Memory leak | 2 | 2 |
| Race condition | 3 | 3 |
| Heisenbug | 89 | 89 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 25.

Source gaps (report only, adopting a source is the owner's call): 13 listed answers the bank lacks; 22 proposed sources exist (design/source-audit/language-designer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Kateryna Yushchenko**: Created the Address Programming Language (1955) in Soviet Ukraine, real and well documented, but almost no player would think to type her.
- **Works on my machine: none**: This is a people category, where naming a designer shows knowledge rather than a clever move; the one in-joke figure, Terry A. Davis, is sincerely known to ordinary tech-literate players.

Contenders:

- Bit Flip: Valentin Turchin: Designed Refal, the Russian pattern-matching language, and is a verifiable but rarely named pioneer.
- Bit Flip: Kathleen Booth: Wrote the first assembly language for the ARC in the late 1940s, a real deep cut that almost nobody would name.
- Bit Flip: Hundred Rabbits: A two-person collective that designed Uxntal, a real and verifiable design group that almost nobody would type.
- Works on my machine: Terry A. Davis: Players would type the HolyC and TempleOS creator as an in-joke, but he is so widely known that he may fail the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## language-designer
_Name a programming language designer_

Works on my machine:
- [ ] Terry A. Davis
- [ ] Why the lucky stiff
- [ ] Kenneth E. Iverson
- [ ] Charles H. Moore
- [ ] Alan Kay
- [ ] Niklaus Wirth
- [ ] Brian Kernighan
- [ ] Simon Peyton Jones
- [ ] Guy L. Steele Jr.
- [ ] Arthur Whitney
- [ ] other: 

Bit Flip:
- [ ] Kateryna Yushchenko
- [ ] Ken Knowlton
- [ ] Carl Sassenrath
- [ ] Kathleen Booth
- [ ] Valentin Turchin
- [ ] Hundred Rabbits
- [ ] Bernard Galler
- [ ] Roger Hui
- [ ] Anthony C. Hearn
- [ ] Andrey Yershov
- [ ] Heinz Rutishauser
- [ ] John Amsden Starkweather
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 0 |
| filter | done | 88 |
| compare | done | 0 |
| escalate | done | 18 |
| merge | done | 11 |
| aliases | done | 32 |
| recall | done | 13 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:25 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Bill Joy (Bill Joy wrote the vi editor and the C shell (csh), and co-founded Sun. The spec treats csh as a shell language, so he is arguably a designer of a shell language, but the Timeline listing is weak evidence for a language-design credit. Mark false conservatively. If kept, the tier would be leak, since he is widely known.))

- Accepted into their suggested tiers as (auto), no source names them (73): Max Mathews, Tom Duff, Pat Hanrahan, Evan Czaplicki, Edwin Brady, Andrew Kelley, Jonathan Blow, José Valim, Andreas Rumpf, Raymond Boyce, Urban Müller, Chris Pressey, David Morgan-Mar, Ben Olmstead, Don Woods, Wouter van Oortmerssen, Haskell Committee, ALGOL 60 committee, Cleve Moler, IFIP Working Group 2.1, Alick Glennie, Allen Newell, Barry J. Mailloux, Benjamin Fry, Corrado Böhm, Calvin Mooers, Casey Reas, Cliff Shaw, Cornelis H. A. Koster, Dan Ingalls, Daniel G. Bobrow, David A. Moon, David Luckham, David May, Dines Bjørner, Douglas T. Ross, Emina Torlak, Erik Meijer, Gary Kildall, Gavin Wood, Gilad Bracha, Graham Nelson, Henri Bal, J. Halcombe Laning, James Cordy, James Noble, James Strachan, Jayadev Misra, John E. L. Peck, John Horton Conway, Joseph Weizenbaum, Jules Schwartz, Lambert Meertens, Lennart Augustsson, Mads Tofte, Manfred von Thun, Mark Overmars, Miller Puckette, Peter J. Landin, Richard C. Holt, Slava Pestov, Sophie Wilson, Stefan Karpinski, Steve Omohundro, Steven Pemberton, Ted Kaehler, Tony Brooker, Victor Yngve, Viral B. Shah, Wayne Ratliff, Zoltán Somogyi, Richard H. Lathwell, Ørjan Johansen.
- Folded into an existing answer as an alias (1): Donald D. Chamberlin -> Donald Chamberlin.
- Rejected to design/inbox-rejected/language-designer.md: 12.
- Left for you in the Inbox: 52 (51 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:01 UTC (Sonnet; precision check 6/8; flagged (stayed in the Inbox): Bill Joy (Author of vi, BSD, and csh (C shell) which is a shell language; but evidence is the Timeline and List of programmers, not a designer credit. Csh is a command language he created, yet he is better known for implementations; reject as unsure.); Butler Lampson (Turing Award winner, but evidence is only an ACM Fellows category. He led design of Euclid (co-designed) and worked on languages, yet no designer credit in evidence; unsure enough to reject.))

- Accepted into their suggested tiers as (auto), no source names them (6): Akinori Yonezawa, Andrei Alexandrescu, Kees Koster, Mark S. Miller, Mitchel Resnick, Zeev Suraski.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/language-designer.md: 47.
- Left for you in the Inbox: 77 (76 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:36 UTC (Sonnet; precision check 7/10; flagged (stayed in the Inbox): Bill Joy (Known for vi, BSD, csh (C shell is a shell language); Timeline lists him, and the scope includes shell languages; but credited as C shell author, so member true is more apt.); Brian Fox (Author of GNU Bash, an implementation of the shell; scope excludes implementers not credited as designers.); Bob Bemer (Known for ASCII, escape sequence, COMTRAN (he designed COMTRAN at IBM); Timeline lists him. Leaning on COMTRAN credit.))

- Accepted into their suggested tiers as (auto), no source names them (7): Alan Cooper, Brian Silverman, Gérard Huet, Hal Abelson, Robert Bernecky, IFIP WG 2.1, Ola Bini.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/language-designer.md: 20.
- Left for you in the Inbox: 51 (50 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:15 UTC (Sonnet; its 46 unsure to Opus, which answered 27; precision check 9/10; flagged (stayed in the Inbox): Bob Bemer (Known for ASCII, escape sequence, COMTRAN contributions; COMTRAN was IBM's language and Bemer is credited as its designer, but he is mainly known for ASCII; listed on timeline page for COMTRAN. Borderline; accepted as COMTRAN designer.))

- Accepted into their suggested tiers as (auto), no source names them (23): Butler Lampson, Charles E. Leiserson, Katherine Yelick, Benjamin C. Pierce, Bill Joy, Brian Cantwell Smith, Brian Fox, Daniel Jackson, Edgar F. Codd, Greg Morrisett, Ilya Sergey, Jeff Rulifson, Margaret Burnett, Michael Kölling, Richard W. Conway, Robby Findler, Robert Harper, Shriram Krishnamurthi, Warren Teitelman, Ben Rudiak-Gould, Richard Merrill, Ais523, Frédéric van der Plancke.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/language-designer.md: 7.
- Left for you in the Inbox: 21 (20 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:46 UTC (Sonnet; its 24 unsure to Opus, which answered 21; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): Bob Bemer (Bemer is known for ASCII escape, COBOL contributions and the backslash, not as the designer of a language. He is on the timeline list, but the scope excludes contributors who did not design the language, so I judge him out.); Yasmin Kafai (Kafai is an education researcher who worked on Scratch-related learning, not a language designer. She is on the timeline list, but the designer credit is not supported, so she is out of scope.); Marlyn Meltzer (Meltzer was an ENIAC programmer, not a language designer. Being on the timeline list does not make her a designer, so she is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (82): Stephen Dolan, Alberto Demichelis, Alex McLean, Alexander Medvednikov, Andreas Jönsson, Andrey Breslav, Ary Borenszweig, Axel Liljencrantz, Barry Vercoe, Brian Harvey, Calvin Rose, Charles Katz, Christian Reitwiessner, Daan Leijen, Dan Winkler, Daniel Temkin, David Madore, Dylan Beattie, Eelco Dolstra, Felienne Hermans, Gabriella Gonzalez, Ge Wang, George Radin, Ginger Bill, Hampton Catlin, Ian Buck, James McCartney, Jeffrey Snover, Jens Mönig, Jon Åslund, Jonathan Bachrach, Jonathan Ragan-Kelley, Juan Linietsky, K. Rustan M. Leino, Karl Hasselström, Leonardo de Moura, Louis Pilfold, Luiz Henrique de Figueiredo, Marcel van Lohuizen, Nicolas Cannasse, Nikhil Swamy, Phil Moorby, Richard E. Pattis, Richard Feldman, Sam Blackshear, Sylvan Clebsch, Thiadmer Riemersma, Thierry Coquand, Tim Sweeney, Ulf Norell, Uri Wilensky, Viral Shah, Vitalik Buterin, Waldemar Celes, Yann Orlarey, Alexander Dewdney, Alexey Andreevich Lyapunov, J. J. Allaire, Betty Holberton, Bob Sproull, Bruce Arden, Constantin Sotiropoulos, D.G. Jones, David Wheeler, Elizabeth Rather, Fletcher R. Jones, Frank Ostrowski, François Lionet, Krzysztof Apt, Laning and Zierler, Lars Pensjö, Lee E. McMahon, Marc McDonald, Margaret Hamilton, Milly Koss, Pat Ambler, Paul Allen, Robert M. Graham, Roy Nutt, Ruth Teitelbaum, Steve Wozniak, Thomas A. DeFanti.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/language-designer.md: 38.
- Left for you in the Inbox: 25 (24 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:20 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/language-designer.md: 3.
- Left for you in the Inbox: 22 (21 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

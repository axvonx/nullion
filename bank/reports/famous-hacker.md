# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## famous-hacker

141 candidates; 110 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Chelsea Manning ⚠ counts said off-by-one | 223 | 3020 | 1391 | 1.00 | leak | judge (override) | leak | — |
| Electron ⚠ counts said off-by-one | 90 | 36545 | 9186 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Nahshon Even-Chaim ⚠ counts said off-by-one | 25 | 445 | 179 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| Robert Tappan Morris | 16 | 193 | 122 | 0.82 | npe | counts | npe | — |
| Ehud Tenenbaum ⚠ counts said npe | 0 | 25 | 549 | 0.61 | race | judge (override) | race | — |
| Albert Gonzalez ⚠ counts said npe | 13 | 21 | 40 | 0.60 | race | judge (override) | race | — |
| Andrew Huang ⚠ counts said leak | 1 | 31 | 48 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Tron ⚠ counts said leak | 0 | 68 | 37 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| Kevin Mitnick ⚠ counts said leak | 0 | 81 | 25 | 0.50 | off-by-one | judge (override) | off-by-one | — |
| Leonard Rose ⚠ counts said leak | 0 | 35 | 38 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| Loyd Blankenship | 1 | 19 | 33 | 0.46 | leak | counts | race | — |
| Edward Snowden ⚠ counts said leak | 0 | 63 | 12 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| Roman Seleznev | 0 | 3 | 29 | 0.31 | race | counts | heisenbug | — |
| Dan Kaminsky | 0 | 4 | 14 | 0.28 | race | counts | race | — |
| Lewis De Payne | 0 | 11 | 4 | 0.26 | race | counts | heisenbug | — |
| Vladimir Anikeyev | 0 | 13 | 3 | 0.26 | race | counts | heisenbug | — |
| Empress | 1 | 13 | 1 | 0.26 | race | counts | heisenbug | — |
| Kyle Milliken | 0 | 9 | 4 | 0.25 | heisenbug | judge | heisenbug | — |
| Kevin Poulsen ⚠ counts said race | 0 | 11 | 3 | 0.25 | npe | judge (override) | npe | — |
| Joe Grand | 0 | 6 | 2 | 0.20 | heisenbug | judge | heisenbug | — |
| Aaron Swartz | 0 | 4 | 3 | 0.19 | leak | judge | leak | — |
| Jeremy Hammond | 0 | 8 | 1 | 0.19 | leak | judge | leak | — |
| Max Butler | 0 | 4 | 2 | 0.18 | race | judge | race | — |
| Topiary | 0 | 5 | 1 | 0.16 | race | judge | race | — |
| Julian Assange | 0 | 3 | 0 | 0.09 | off-by-one | judge | off-by-one | — |
| Kim Dotcom | 0 | 1 | 1 | 0.09 | leak | judge | leak | — |
| Dennis Moran | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Jeanson James Ancheta | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Aubrey Cottle | 0 | 1 | 1 | 0.09 | heisenbug | judge | heisenbug | — |
| Jacob Appelbaum | 3 | 0 | 0 | 0.09 | race | judge | race | — |
| Michael Calce | 0 | 2 | 0 | 0.07 | leak | judge | leak | — |
| John Jackson | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Christopher Doyon | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| Karl Koch | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Ankit Fadia | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Stakkato | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Jude Milhon | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Solar Designer | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Chris Lamprecht | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Hector Martin | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Jack Cable | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| George Hotz ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Adrian Lamo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gary McKinnon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Marcus Hutchins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jonathan James ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mark Abene ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lauri Love ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peiter Zatko ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Samy Kamkar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joybubbles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hector Monsegur ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Reality Winner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jack Teixeira ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joshua Schulte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rudolf Elmer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daniel Domscheit-Berg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tavis Ormandy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virgil Griffith ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Weev ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mustafa Al-Bassam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ryan Ackroyd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gottfrid Svartholm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rop Gonggrijp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wau Holland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Markus Hess | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Hans Heinrich Hübner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jan Krissler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Susan Headley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lenny DiCicco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Justin Tanner Petersen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robert Schifreen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mathew Bevan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matt Suiche ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| H. D. Moore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Christopher Tarnovsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Christien Rioux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chris Wysopal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cris Thomas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chris Goggans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elias Ladopoulos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bernie S ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bruce Fancher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barrett Brown ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Graham Ivan Clark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Threat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serge Humpich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aleksanteri Kivimäki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alisa Esage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anand Prakash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anthony Zboralski ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Christopher Weatherhead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Schrooten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deniss Čalovskis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dmitri Badin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guccifer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hamza Bendelladj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Higinio Ochoa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ian Carroll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ilmārs Poikāns ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jane Manchun Wong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jim Geovedi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Junaid Hussain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kane Gamble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kris Kaspersky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kristina Svechinskaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maia arson crimew ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maksim Yakubets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Morgan Marquis-Boire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ola Bini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Owen Walker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oxblood Ruffin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Park Jin Hyok ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Patrick K. Kroupa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pepijn van der Stap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Przemysław Frasunek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rafay Baloch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sam Curry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sir Dystic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StankDawg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TinKode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victor Gevers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vladislav Horohorin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walter Delgatti Neto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wang Dong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xiang Li ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yevgeniy Nikulin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zammis Clark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charlie Miller ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barnaby Jack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jonathan Brossard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alexandra Elbakyan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IntelBroker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Draper ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Jeff Moss ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andy Müller-Maguhn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elliott Gunton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jim Browning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marc Rogers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rim Jong Hyok ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sigurdur Thordarson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Kevin Mitnick (counts said leak, now off-by-one), Edward Snowden (counts said leak, now off-by-one), Kevin Poulsen (counts said race, now npe), Chelsea Manning (counts said off-by-one, now leak), Albert Gonzalez (counts said npe, now race), Tron (counts said leak, now heisenbug), Ehud Tenenbaum (counts said npe, now race), Andrew Huang (counts said leak, now heisenbug), Leonard Rose (counts said leak, now heisenbug), Nahshon Even-Chaim (counts said off-by-one, now heisenbug), Electron (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## famous-hacker
_Name a famous hacker_

Works on my machine:
- [ ] Kevin Poulsen
- [ ] Joybubbles
- [ ] Gary McKinnon
- [ ] Michael Calce
- [ ] Hector Monsegur
- [ ] Marcus Hutchins
- [ ] other: 

Bit Flip:
- [ ] Tron
- [ ] Hans Heinrich Hübner
- [ ] Serge Humpich
- [ ] Joybubbles
- [ ] Tron (hacker)
- [ ] Markus Hess
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 4 |
| harvest | done | 0 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 24 |
| aliases | done | 31 |
| recall | failed | 95 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## famous-hacker
_Name a famous hacker_

Works on my machine:
- [ ] Kevin Poulsen
- [ ] Joybubbles
- [ ] Gary McKinnon
- [ ] Michael Calce
- [ ] Hector Monsegur
- [ ] Marcus Hutchins
- [ ] other: 

Bit Flip:
- [ ] Tron
- [ ] Hans Heinrich Hübner
- [ ] Serge Humpich
- [ ] Joybubbles
- [ ] Tron (hacker)
- [ ] Markus Hess
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 4 |
| harvest | done | 0 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 24 |
| aliases | done | 31 |
| recall | failed | 28 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:50 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 145 -> 145 (0 added). Scope: existing.
- Head recall (probe of 60): 37 -> 37 playable. Still missed (no source names them; add by hand if they belong): Vladimir Levin, Aleksey Belan, Ardit Ferizi, Steve Jobs, Dmitry Sklyarov, Joshua Hill, Pierre-Olivier Martel, Jay Freeman, Chris Valasek, Joanna Rutkowska, Halvar Flake, Rain Forest Puppy, Mark Dowd, Jann Horn, Paul Kocher, Daniel Gruss, Yuval Yarom, Stefan Esser, Alex Ionescu, Frances Haugen, Thomas Drake, William Binney, Christopher Wylie.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: Hackers, People convicted under the Espionage Act of 1917, People associated with WikiLeaks, American hackers, Ethical hackers.
- Cost: 1 calls, 5,946 tokens in, 12,926 out; 56 s wall (memory 56s).

### Added, by tier


## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 00:02 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/famous-hacker.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Markus Hess; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 155, pass B kept 126 of 595 harvested lines |
| obvious coverage | PASS | 16/16 obvious answers accepted |
| head recall | PASS | head 29/34 well-known probe answers playable (85%, bar 80% for claude-sonnet-5-5); all depths 48/76 (63%); 21 Inbox-only, 7 added to the Inbox; misses: Vladimir Levin, Raphael Gray, Richard Pryce, Ian Murphy, Evan Doorbell, Richard Cheshire, Jay Freeman, Dmitry Sklyarov, Nicholas Allegra, Luca Todesco, Chris Valasek, Joanna Rutkowska ... (design/recall/famous-hacker-probe.md) |
| head recall (re-source: no drop) | PASS | 37/60 -> 37/60 probe answers playable; misses: Vladimir Levin, Aleksey Belan, Ardit Ferizi, Steve Jobs, Dmitry Sklyarov, Joshua Hill, Pierre-Olivier Martel, Jay Freeman, Chris Valasek, Joanna Rutkowska, Halvar Flake, Rain Forest Puppy |
| link coverage | PASS | 132/145 answers have an article (132 found now) (91%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 145 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 15/145 (10%) already score there, e.g. kevin mitnick, robert tappan morris, chelsea manning, ryan ackroyd, joe grand |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 14 | 14 |
| Memory leak | 1 | 1 |
| Race condition | 0 | 0 |
| Heisenbug | 127 | 127 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 46.

Source gaps (report only, adopting a source is the owner's call): 32 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/famous-hacker.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Markus Hess**: first: Clifford Stoll traced Hess from a 75-cent accounting error at LBL and caught him with a bait file of fake SDI documents, an early honeypot recounted in The Cuckoo's Egg.
- **Works on my machine: none**: This is a people category, and naming a hacker shows knowledge rather than a clever move; Joybubbles and Kevin Poulsen are sincere, well-known answers, so none passes.

Contenders:

- Bit Flip: Karl Koch: other: Karl Koch, a member of the Hanover hacker ring that sold data to the KGB, was found burned to death in a forest near Gifhorn in 1989; his story became the German film 23.
- Bit Flip: Chris Lamprecht: oddity: In 1995 Chris Lamprecht became the first person banned by a court from using the internet, as a condition of his supervised release.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## famous-hacker
_Name a famous hacker_

Works on my machine:
- [ ] Kevin Poulsen
- [ ] Joybubbles
- [ ] Gary McKinnon
- [ ] Michael Calce
- [ ] Hector Monsegur
- [ ] Marcus Hutchins
- [ ] other: 

Bit Flip:
- [ ] Tron
- [ ] Hans Heinrich Hübner
- [ ] Serge Humpich
- [ ] Joybubbles
- [ ] Tron (hacker)
- [ ] Markus Hess
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 4 |
| harvest | done | 0 |
| filter | done | 61 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 24 |
| aliases | done | 31 |
| recall | done | 124 |
| links | done | 0 |
| precision | done | 20 |
| search | done | 26 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:55 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (37): Vladimir Levin, Raphael Gray, Ian Murphy, Steve Gold, Richard Pryce, Dmitry Sklyarov, Gary Bowser, Bill Acker, Evan Doorbell, Cheshire Catalyst, Karl Koscher, Jay Freeman, Comex, Luca Todesco, Stefan Esser, Pwn20wnd, Chris Valasek, Joanna Rutkowska, Jann Horn, Daniel Gruss, Paul Kocher, Dino Dai Zovi, Mark Dowd, Rafal Wojtczuk, Georgi Guninski, Ang Cui, Nitay Artenstein, Ian Beer, Natalie Silvanovich, Mathy Vanhoef, Hervé Falciani, Rui Pinto, Tsutomu Shimomura, Alexsey Belan, Evgeniy Bogachev, Georgia Weidman, Terry Albury.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/famous-hacker.md: 0.
- Left for you in the Inbox: 9 (6 unsure, 3 titles to name, 0 clash with a tiered name).

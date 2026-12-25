# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computer graphics, rendering, shading, graphics.

## graphics-pioneer

126 candidates; 94 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Pierre Bézier | 0 | 17 | 57 | 0.80 | npe | counts | off-by-one | — |
| Peter Foldes ⚠ counts said npe | 0 | 15 | 227 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Edwin Catmull | 0 | 5 | 5 | 0.77 | off-by-one | judge | off-by-one | — |
| Benoit Mandelbrot | 0 | 4 | 2 | 0.59 | npe | judge | npe | — |
| Hans-Peter Seidel | 0 | 1 | 6 | 0.55 | heisenbug | judge | heisenbug | — |
| Henri Gouraud | 0 | 3 | 1 | 0.45 | npe | judge | npe | — |
| Ken Perlin | 0 | 1 | 3 | 0.44 | off-by-one | judge | off-by-one | — |
| Ivan Sutherland | 0 | 1 | 2 | 0.38 | off-by-one | judge | off-by-one | — |
| Jim Blinn | 0 | 4 | 0 | 0.36 | off-by-one | judge | off-by-one | — |
| Herbert Freeman | 0 | 0 | 4 | 0.33 | heisenbug | judge | heisenbug | — |
| Donald P. Greenberg | 0 | 0 | 3 | 0.28 | race | judge | race | — |
| Andrew Glassner | 0 | 2 | 0 | 0.25 | race | judge | race | — |
| James D. Foley | 0 | 2 | 0 | 0.25 | leak | judge | leak | — |
| Daniel Thalmann | 0 | 2 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| J. Turner Whitted | 0 | 0 | 2 | 0.23 | npe | judge | npe | — |
| John Warnock | 0 | 1 | 0 | 0.15 | npe | judge | npe | — |
| Eric Haines | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| Bob Sproull | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| Herbert W. Franke | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Michael F. Cohen | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| Michael Kass | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| Przemysław Prusinkiewicz | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Steven Anson Coons | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Steven K. Feiner | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Thomas Sederberg | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Andrew Witkin | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Maneesh Agrawala | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Bui Tuong Phong | 0 | 0 | 1 | 0.14 | npe | judge | npe | — |
| Pat Hanrahan | 0 | 0 | 1 | 0.14 | leak | judge | leak | — |
| Marc Hannah | 0 | 0 | 1 | 0.14 | race | judge | race | — |
| Karl Sims | 0 | 0 | 1 | 0.14 | race | judge | race | — |
| Michael Deering | 0 | 0 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| James H. Clark ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Jim Kajiya ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Alvy Ray Smith ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Loren Carpenter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Martin Newell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Charles Csuri ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David C. Evans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Whitney ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mark Kilgard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andries van Dam ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Henrik Wann Jensen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Henry Fuchs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Knoll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thomas Knoll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jos Stam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kurt Akeley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lance Williams ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marc Levoy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matt Pharr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paul Debevec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peter Shirley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robert L. Cook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ronald Fedkiw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tom Duff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| A. Michael Noll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Curtis Priem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frederic Parke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ken Knowlton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Patrick Baudelaire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Richard Shoup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Russell Kirsch | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| William Fetter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alain Fournier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amy Ashurst Gooch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anthony Apodaca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bill Kovacs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brian A. Barsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carlo H. Séquin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daniel J. Sandin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nadia Magnenat Thalmann ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Demetri Terzopoulos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Duncan Brinsmead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eric Lengyel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Franklin C. Crow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Greg Turk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Holly Rushmeier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hanspeter Pfister ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| James F. O'Brien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jane Wilhelms ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jessica Hodgins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jim Kent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John F. Hughes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Lansdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Poulton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Julie Dorsey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kavita Bala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Markus Gross ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nelson Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nicole Stenger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paul Haeberli ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Randi J. Rost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruth A. Weiss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Steve Wilhite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thomas A. DeFanti ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tom Porter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tomoyuki Nishita ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tom Hudson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scott Draves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charles Geschke ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arie E. Kaufman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ming C. Lin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dinesh Manocha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wolfgang Heidrich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marc Alexa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olga Sorkine-Hornung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peter Schröder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alla Sheffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Douglas Engelbart ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Larry Roberts ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Danny Cohen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David Kirk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carl de Boor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Keith Waters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Theodore Kim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David DiFrancesco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chris Malachowsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mary Whitton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| William Newman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bill Hibbard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charles D. Hansen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kwan-Liu Ma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ronald Baecker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elmer G. Gilbert ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Craig Reynolds ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Peter Foldes (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:42 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/graphics-pioneer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Russell Kirsch; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/graphics-pioneer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 151, pass B kept 159 of 2890 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 11/12 well-known probe answers playable (92%, bar 80% for claude-sonnet-5-5); all depths 54/81 (67%); 0 Inbox-only, 27 added to the Inbox; misses: Eric Veach, Jim Arvo, Arthur Appel, Wolfgang Straßer, Kenneth Torrance, Gary Hodgman, Paul Heckbert, Paul de Casteljau, Gerald Farin, Charles Loop, Tony DeRose, Isaac Jacob Schoenberg ... (design/recall/graphics-pioneer-probe.md) |
| link coverage | PASS | 108/125 answers have an article (108 found now) (86%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 125 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 10 | 10 |
| Race condition | 49 | 49 |
| Heisenbug | 46 | 46 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 34.

Source gaps (report only, adopting a source is the owner's call): 28 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/graphics-pioneer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Russell Kirsch**: first: In 1957 he scanned a photo of his son Walden on NBS's SEAC computer, producing the first digital image, and he later said he regretted making pixels square.
- **Works on my machine: none**: People category: naming a person shows knowledge, not a clever move, and every candidate is either a sincere textbook answer or a plain specialist fact.

Contenders:

- Bit Flip: Martin Newell: other: In 1975 at the University of Utah, Martin Newell modelled his family's Melitta teapot as Bézier patches, and the Utah teapot became the most famous test object in computer graphics.
- Bit Flip: Steve Wilhite: other: Steve Wilhite created the GIF format, and in accepting a 2013 Webby lifetime award he declared that it is pronounced 'jif', reigniting the pronunciation war.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## graphics-pioneer
_Name a computer graphics pioneer_

Works on my machine:
- [ ] Martin Newell
- [ ] Bui Tuong Phong
- [ ] Loren Carpenter
- [ ] Henri Gouraud
- [ ] Edwin Catmull
- [ ] Ivan Sutherland
- [ ] John Warnock
- [ ] Pat Hanrahan
- [ ] Alvy Ray Smith
- [ ] Douglas Engelbart
- [ ] Kurt Akeley
- [ ] other: 

Bit Flip:
- [ ] Russell Kirsch
- [ ] Ken Knowlton
- [ ] Frederic Parke
- [ ] Ruth A. Weiss
- [ ] Patrick Baudelaire
- [ ] Ronald Baecker
- [ ] Thomas A. DeFanti
- [ ] Holly Rushmeier
- [ ] Herbert Freeman
- [ ] Marc Alexa
- [ ] Carl de Boor
- [ ] Danny Cohen
- [ ] Bob Sproull
- [ ] Elmer G. Gilbert
- [ ] Danny Cohen (computer scientist)
- [ ] Craig Reynolds
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 0 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 25 |
| aliases | done | 18 |
| recall | done | 120 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:58 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (24): David DiFrancesco, Eric Veach, Jim Arvo, Arthur Appel, Wolfgang Straßer, Kenneth Torrance, Gary Hodgman, Paul Heckbert, Paul de Casteljau, Gerald Farin, Charles Loop, Tony DeRose, Richard Riesenfeld, Malcolm Sabin, Larry Gritz, Brian Karis, Inigo Quilez, Chris Hecker, Lillian Schwartz, Vera Molnár, Frieder Nake, Georg Nees, Larry Cuba, Yoichiro Kawaguchi.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/graphics-pioneer.md: 0.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 10:30 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (57): Chris Malachowsky, Mary Whitton, Charles D. Hansen, Kwan-Liu Ma, Ronald Baecker, Maneesh Agrawala, Isaac Jacob Schoenberg, Les Piegl, Scott Sellers, Sean Barrett, Ben Mildenhall, Bernhard Kerbl, Christophe Schlick, Darwyn Peachey, Edward Zajac, Eihachiro Nakamae, Elaine Cohen, Erik Lindholm, F. Kenton Musgrave, Gary Demos, Gary Tarolli, George Drettakis, Georgios Kopanas, Greg Humphreys, Greg Ward, Harold Cohen, Harvey Cline, Hiroshi Kawano, Jay Miner, Joe Decuir, Johan Andersson, Jonathan Barron, José Luis Encarnação, Karl Guttag, Ken Silverman, Ken Versprille, Lyle Ramshaw, Manfred Mohr, Matthew Tancik, Michael Oren, Morgan McGuire, Natalya Tatarchuk, Nikolai Konstantinov, Pratul Srinivasan, Robin Forrest, Stefan Gustavson, Steve Wozniak, Steven Worley, Thomas Müller, Tiago Sousa, Timothy Lottes, Tosiyasu Kunii, Tzu-Mao Li, Wenzel Jakob, William Lorensen, Wolfgang Engel, Xiaolin Wu.
- Folded into an existing answer as an alias (1): Jonathan T. Barron -> Jonathan Barron.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/graphics-pioneer.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

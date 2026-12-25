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

### 2026-12-01 03:12 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Leopoldo Bertossi, Marcelo Arenas, Héctor Geffner, Jaime Carbonell.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:11 UTC (Sonnet; precision check 2/4; flagged (stayed in the Inbox): Fernando Pérez (The only evidence is a disambiguation page, which does not confirm the article is for the Jupyter developer or that Wikipedia classifies him as Hispanic or Latino. Deep-internals tier fits a scientific-Python niche figure.); Cecilia Aragon (The only evidence is a Wikipedia article whose title match may be a namesake, and nothing confirms Wikipedia classifies her as Hispanic or Latina. Specialist tier fits a data-science and HCI researcher.))

- Accepted into their suggested tiers as (auto), no source names them (2): Federico Mena Quintero, Juan Linietsky.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:27 UTC (Sonnet; precision check 6/6)

- Accepted into their suggested tiers as (auto), no source names them (6): Rafael Reif, Cecilia Aragon, Fernando Pérez, Juan Meza, Richard A. Tapia, Teófilo F. Gonzalez.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 12:41 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): M. Angélica Salazar Aguilar.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 124.
- Left for you in the Inbox: 38 (38 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Alejandro López-Ortiz.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 0.
- Left for you in the Inbox: 38 (38 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:56 UTC (Sonnet; its 37 unsure to Opus, which answered 33; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 34.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:31 UTC (Sonnet; its 10 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): José M. Hernández (José M. Hernández is a NASA astronaut and engineer, but he is not notable for computing; the evidence gives no computing work and the namesake is uncertain.))

- Accepted into their suggested tiers as (auto), no source names them (15): Alfredo Viola, Arturo Rosenblueth, Cecilia Berdichevsky, Claudio Gutiérrez, Fernando Flores, Gaston Gonnet, Guillermo Sapiro, Jorge Nocedal, Juan Garay, Marcelo Weinberger, Pablo Moscato, Patricio Poblete, Rebeca Guber, Sebastián Uchitel, Tomás Lozano-Pérez.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:08 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Javier Soltero.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:08 UTC (Sonnet; its 32 unsure to Opus, which answered 30; precision check 3/10, second sample 10/10; flagged (stayed in the Inbox): Sergio Beltrán (Not sure this person exists as a notable computing pioneer; memory only, no article.); Arnaldo Carvalho de Melo (Brazilian Linux perf developer, but Brazilians are generally not classified by Wikipedia as Hispanic or Latino here; no article evidence.); Luiz Henrique de Figueiredo (Brazilian Lua co-developer; Brazilian, not Hispanic or Latino per Wikipedia; source line was empty.); Dilma Da Silva (Brazilian computer scientist; Brazilians are not clearly classified as Hispanic or Latino by Wikipedia, no supporting evidence.); Gustavo Niemeyer (Brazilian developer (Python dateutil, Go mgo); not classified Hispanic/Latino per evidence, memory only.); Pedro Felipe Felzenszwalb (Brazilian-born computer vision researcher; not classified Hispanic/Latino by evidence; memory only.); Juliana Freire (Brazilian computer scientist listed in Brazilian computer scientists category, not Hispanic/Latino per Wikipedia classification.))

- Accepted into their suggested tiers as (auto), no source names them (40): José M. Hernández, Adolfo Guzmán Arenas, Alejandro Jaimes, Ann Quiroz Gates, Ariel Futoransky, Carlos Afonso, Claudia Bauzer Medeiros, César Cerrudo, Demi Getschko, Ermanno Pietrosemoli, Florencio Utreras, Gerardo Richarte, Gonzalo Frasca, Héctor Ruiz, Hugo Scolnik, Ida Holz, Imre Simon, Iván Arce, Jayme Luiz Szwarcfiter, Jean Paul Jacob, José Valim, Juan Carlos Niebles, Juan Pablo Bello, Juliano Rizzo, Laura I. Gómez, Luis Enrique Sucar, Luiz André Barroso, Marcelo Tosatti, Mike Krieger, Nivio Ziviani, Paulo S. L. M. Barreto, Raúl Espejo, René Vidal, Ricardo Bianchini, Roberto Ierusalimschy, Tadao Takahashi, Virgílio Almeida, Waldemar Celes, Yoshiko Wakabayashi, Óscar Varsavsky.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 1.
- Left for you in the Inbox: 14 (14 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/hispanic-latino-computing-pioneer.md: 7.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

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

## Precision sample

14/20 sampled answers are members (70%); 10/20 also have an acceptable tier. Not members: Alejandro López-Ortiz (No source line names him; kept from memory, and his Hispanic or Latino classification is not established.), Leopoldo Bertossi (No source line names him; kept from memory, and his Hispanic or Latino classification is not established.), Marcelo Arenas (No source line names him; kept from memory, so it cannot be confirmed from the evidence.), Héctor Geffner (No source line names him; kept from memory, and his Hispanic or Latino classification is not established.), Rafael Reif (No source line names him; he is notable mainly as an MIT president, outside computing, and the tier race does not fit.), Jaime Carbonell (No source line names him; kept from memory, and his Hispanic or Latino classification is unclear.).

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Jorge Pérez (Too generic: the only evidence is a disambiguation page, and I cannot confirm a specific Hispanic computing pioneer of this name.).

## Pipeline report

Generated 2026-12-01 02:37 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Manuel Sadosky; Luis von Ahn): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 17, pass B kept 22 of 126 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | head 15/15 common and mid probe answers playable (100%); all depths 30/30 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/hispanic-latino-computing-pioneer-probe.md) |
| link coverage | WARN | 0/43 answers have an article (0 found now) (0%); score.py looks up the rest itself |
| precision | PASS | first sample 70%: 6 flagged moved to the Inbox (Alejandro López-Ortiz, Leopoldo Bertossi, Marcelo Arenas, Héctor Geffner, Rafael Reif, Jaime Carbonell); 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | WARN | 37 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 3 | 3 |
| Memory leak | 0 | 0 |
| Race condition | 3 | 3 |
| Heisenbug | 28 | 28 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 6.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/hispanic-latino-computing-pioneer.md).

### Preliminary picks (confirm or swap)

- **The bank's Works on my machine is now none** (changed since the preliminary picks below).

- **Bit Flip: Manuel Sadosky**: Argentina's pioneer of computing, who built early machines and ran the country's computer science programs, so almost nobody would name him.
- **Works on my machine: Luis von Ahn** (?): The CAPTCHA and reCAPTCHA story is widely retold, and a show-off can use it to sound like they know the origin of the internet's 'I am not a robot' checks.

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
| recall | done | 4 |
| links | done | 0 |
| precision | done | 44 |
| search | done | 5 |
| report | running |  |

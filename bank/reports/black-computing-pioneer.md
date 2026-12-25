# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## black-computing-pioneer

40 candidates; 35 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Ayanna Howard | 0 | 1 | 0 | 0.40 | npe | judge | npe | — |
| Clarence Ellis | 0 | 1 | 1 | 0.40 | race | judge | race | — |
| Kimberly Bryant | 0 | 1 | 0 | 0.40 | leak | judge | leak | — |
| Katherine Johnson ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Mark Dean ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dorothy Vaughan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Marian Croak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Valerie Taylor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Annie Easley ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gladys West | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Mary Jackson ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Melba Roy Mouton | 0 | 0 | 0 | 0.00 | bitflip | pin | leak | — |
| Joy Buolamwini ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Timnit Gebru ⚠ no evidence | 0 | 0 | 4 | 0.00 | npe | judge | npe | — |
| Latanya Sweeney ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Juan E. Gilbert ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carlotta Berry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chinasa T. Okolo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jelani Nelson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roy Clay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Odest Chadwicke Jenkins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nashlie Sephus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brandeis Marshall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carol Espy-Wilson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deborah Washington Brown ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shaundra Daily ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tawanna Dillahunt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seny Kamara ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gerald Lawson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Charles Lee Isbell Jr. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jakita O. Thomas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| James McLurkin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kerrie Holley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lester Mackey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cheryl L. Shavers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James Mickens ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kaya Thomas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kelsey Hightower ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kevin Kornegay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leilani Battle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## black-computing-pioneer
_Name a Black pioneer in computing_

Works on my machine:
- [ ] Valerie Taylor
- [ ] Clarence Ellis
- [ ] Roy Clay
- [ ] Gladys West
- [ ] Mary Jackson
- [ ] Timnit Gebru
- [ ] other: 

Bit Flip:
- [ ] Melba Roy Mouton
- [ ] Nashlie Sephus
- [ ] Odest Chadwicke Jenkins
- [ ] Roy Clay
- [ ] Clarence Ellis
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 11 |
| aliases | done | 14 |
| recall | done | 50 |
| links | done | 0 |
| precision | done | 13 |
| search | failed | 2 |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 23:07 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Melba Roy Mouton; Gladys West): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/black-computing-pioneer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 29, pass B kept 41 of 78 harvested lines |
| obvious coverage | PASS | 11/11 obvious answers accepted |
| head recall | PASS | head 14/16 common and mid probe answers playable (88%); all depths 15/17 (88%); 0 Inbox-only, 2 added to the Inbox; misses: Evelyn Boyd Granville, Rediet Abebe (design/recall/black-computing-pioneer-probe.md) |
| link coverage | WARN | 5/35 answers have an article (0 found now) (14%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | WARN | 35 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 6 | 6 |
| Race condition | 20 | 20 |
| Heisenbug | 1 | 1 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 8.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/black-computing-pioneer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Melba Roy Mouton**: A NASA mathematician who computed orbital trajectories by hand and later managed the human computers, so almost nobody would name her, yet her Wikipedia article and NASA records verify her work.
- **Works on my machine: Gladys West**: Her unrecognised mathematical modelling of the Earth's shape underpins GPS, a hidden-figure story people love to retell.

Contenders:

- Bit Flip: Nashlie Sephus: Her facial-recognition bias research at Amazon is documented, but it is too familiar in AI circles to count as exotic.
- Bit Flip: Odest Chadwicke Jenkins: A respected roboticist with a real record, but a niche pick that some players would still recognise.
- Bit Flip: Clarence Ellis: A Xerox PARC office-systems pioneer with a verifiable record, but too obscure for a show-off to reach for.
- Works on my machine: Mary Jackson: Her NASA engineering career is known mainly through the film Hidden Figures, so she is famous rather than an oddity.
- Works on my machine: Timnit Gebru: Her high-profile exit from Google is widely discussed, but it is a controversy story rather than a clever pick.
- Works on my machine: Valerie Taylor: A pioneering computer scientist in her own right, but she lacks a famous oddity or retold story that players would reach for.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## black-computing-pioneer
_Name a Black pioneer in computing_

Works on my machine:
- [ ] Valerie Taylor
- [ ] Clarence Ellis
- [ ] Roy Clay
- [ ] Gladys West
- [ ] Mary Jackson
- [ ] Timnit Gebru
- [ ] other: 

Bit Flip:
- [ ] Melba Roy Mouton
- [ ] Nashlie Sephus
- [ ] Odest Chadwicke Jenkins
- [ ] Roy Clay
- [ ] Clarence Ellis
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 11 |
| aliases | done | 14 |
| recall | done | 50 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Cheryl L. Shavers, James Mickens, Kevin Kornegay, Evelyn Boyd Granville, Rediet Abebe.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:39 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Christine Darden.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:09 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Kaya Thomas, Kelsey Hightower, Nicki Washington, Angie Jones, Kwabena Boahen, Lisa Gelobter, Miriam D. Mann, Victoria Chibuogu Nneji.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 23.
- Left for you in the Inbox: 18 (18 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:17 UTC (Sonnet; precision check 1/3; flagged (stayed in the Inbox): Geraldine Claudette Darden (Real (Wikipedia 'Geraldine Darden'), but she is a Black mathematician/engineer/educator known for NASA and education roles; computing contribution not clearly documented here, so not clearly in scope.); Janet Emerson Bashen (Real (Wikipedia list), but notable as the first Black woman to hold a software patent, for an EEO claims-processing web application; her notability is as entrepreneur/inventor and is weak for computing pioneer under the scope. Borderline; reject as not clearly computing-notable.))

- Accepted into their suggested tiers as (auto), no source names them (1): Valencia Koomson.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 0.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Meredith Broussard, Yeshimabeit Milner, Nii Quaynor.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 0.
- Left for you in the Inbox: 15 (15 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:51 UTC (Sonnet; its 11 unsure to Opus, which answered 10; precision check 8/10, second sample 2/2; flagged (stayed in the Inbox): Felecia Davis (Felecia Davis is an architect known for computational textiles and design. She is borderline, but her notability is mainly architecture, not computing, so she is out of scope.); Ulrica Wilson (Ulrica Wilson is a mathematician (algebra, ICERM), listed on the STEM list. Her notability is pure mathematics, not computing, so she is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (10): Leilani Battle, Janet Emerson Bashen, Renetta Garrison Tull, Sylvia Trimble Bozeman, Talitha Washington, Wendy Okolo, Geraldine Claudette Darden, Ihudiya Finda Williams, Omayra Ortega, Virginia Newell.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 2.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 03:41 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 6/7; flagged (stayed in the Inbox): Otis Boykin (Real Black inventor, but known for resistors and pacemaker control units, which is electronics rather than computing. The scope requires notability in computing, though his resistors were used in computers. Borderline; I lean out. The tier would be too deep for something widely listed.))

- Accepted into their suggested tiers as (auto), no source names them (6): Anne-Marie Imafidon, Frank Greene, Jeanette Scissum, Jesse Eugene Russell, Shawn Alexander Allen, Thomas Mensah.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:00 UTC (Sonnet; its 22 unsure to Opus, which answered 22; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): Xalavier Nelson Jr. (Game designer/writer (Hypnospace Outlaw producer, Strangeland) known for narrative and design, not technical computing work; weak fit for computing pioneer.); Shakir Mohamed (DeepMind researcher, but no article or source line evidence; not sure he is Black or notable per Wikipedia; unsure, so false.); John Stanley Ford (Memory-only, no article or source line; unsure he exists as a notable Black computing figure.))

- Accepted into their suggested tiers as (auto), no source names them (29): Abdigani Diriye, Abeba Birhane, Arthur Zang, Bevil Wooding, Bryan Liles, Bryant York, Catt Small, Clarisse Iribagiza, Deborah Raji, Ed Smith, Erica Baker, Ethel Cofie, Gordon Bellamy, Ire Aderinokun, Joseph Saulter, Juliana Rotich, Kathryn Peddrew, Kinnis Gosha, Kunle Olukotun, Miriam Mann, Moustapha Cissé, Muriel Tramis, Nira Chamberlain, Omar Wasow, Prosper Otemuyiwa, Regina Honu, Saron Yitbarek, Shikoh Gitau, Vérone Mankou.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 6.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Inioluwa Deborah Raji -> Deborah Raji.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/black-computing-pioneer.md: 6.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

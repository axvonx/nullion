# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## woman-in-computing

31 candidates; 21 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Grace Hopper | 2 | 29 | 25 | 0.40 | womm | pin | npe | — |
| Barbara Liskov | 2 | 4 | 0 | 0.40 | leak | judge | leak | — |
| Tiziana Margaria | 0 | 3 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Mary Jean Harrold | 0 | 2 | 0 | 0.32 | race | judge | race | — |
| Amy J. Ko | 0 | 2 | 0 | 0.32 | heisenbug | judge | heisenbug | — |
| Laurie Williams | 0 | 2 | 0 | 0.32 | heisenbug | judge | heisenbug | — |
| Stephanie Forrest | 0 | 1 | 0 | 0.20 | race | judge | race | — |
| Jane Cleland-Huang | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Mary Shaw | 0 | 1 | 0 | 0.20 | race | judge | race | — |
| Tsong Yueh Chen | 0 | 1 | 0 | 0.20 | bitflip | pin | heisenbug | — |
| Frances Allen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monica S. Lam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Susan L. Graham ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radhia Cousot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Claire Le Goues ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Margaret-Anne Storey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robyn Lutz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sandra Slaughter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doris Carver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rosemary Kisembo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paola Inverardi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dorina Petriu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Letizia Jaccheri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magy Seif El-Nasr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lin Tan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Birgit Penzenstadler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anita Carleton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arlene Minkiewicz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sue Black ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Barbara Kitchenham ⚠ no evidence | 0 | 0 | 1 | 0.00 | heisenbug | judge | heisenbug | — |
| Mona Demaidi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## woman-in-computing
_Name a woman in computing_

Works on my machine:
- [ ] Grace Hopper
- [ ] Barbara Liskov
- [ ] Frances Allen
- [ ] other: 

Bit Flip:
- [ ] Tsong Yueh Chen
- [ ] Doris Carver
- [ ] Anita Carleton
- [ ] Radhia Cousot
- [ ] Stephanie Forrest
- [ ] Paola Inverardi
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 10 |
| aliases | done | 13 |
| recall | failed | 72 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## woman-in-computing
_Name a woman in computing_

Works on my machine:
- [ ] Grace Hopper
- [ ] Barbara Liskov
- [ ] Frances Allen
- [ ] other: 

Bit Flip:
- [ ] Tsong Yueh Chen
- [ ] Doris Carver
- [ ] Anita Carleton
- [ ] Radhia Cousot
- [ ] Stephanie Forrest
- [ ] Paola Inverardi
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 10 |
| aliases | done | 13 |
| recall | failed | 7 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): Kathleen Booth, Ida Rhodes, Jean Bartik, Ruth Teitelbaum, Cynthia Dwork, Lenore Blum, Anna Karlin, Dana Angluin, Joan Feigenbaum, Nancy Lynch, Sophie Wilson, Lynn Conway, Evelyn Berezin, Mary Allen Wilkes, Erna Schneider Hoover, Jennifer Rexford, Mary Jane Irwin, Adele Goldberg, Anita Borg, Irene Greif, Valerie Taylor, Timnit Gebru, Joy Buolamwini, Daphne Koller, Wendy Hall, Dorothy Denning, Barbara Grosz, Susan Dumais, Mary Lou Soffa, Ruzena Bajcsy, Margaret Martonosi, Cynthia Breazeal, Julia Hirschberg, Eva Tardos, Maria Klawe, Ayanna Howard, Jeannette Wing, Mary Lou Jepsen.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:13 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Lucy Suchman.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:21 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): Lisa Su (Wikipedia leads with business executive; her electrical engineering is secondary. That classification falls outside the computing-role In rule. Her recognition is also broad, not specialist, so the race tier does not fit.))

- Accepted into their suggested tiers as (auto), no source names them (8): Betty Holberton, Dorothy Vaughan, Klára Dán von Neumann, Mary Kenneth Keller, Limor Fried, Katie Bouman, Joanna Rutkowska, Regina Barzilay.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (87): Kathleen McNulty, Lisa Su, Adele Goldstine, Ann Nicholson, Anne Trefethen, Anne-Marie Imafidon, Anne-Marie Kermarrec, Annie Easley, Augusta H. Teller, Beatrice Worsley, Bettina Speckmann, Carla P. Gomes, Carla Meninsky, Carol Reiley, Carol Shaw, Carole Goble, Casey Fiesler, Chieko Asakawa, Chrysanthi Avgerou, Christiane Floyd, Coraline Ada Ehmke, Donna Dubinsky, Elizabeth Feinler, Ellen Spertus, Enid Mumford, Eva Galperin, Evelyn Boyd Granville, Farida Bedwei, Frances Brazier, Frances Spence, Gertrude Blanch, Gladys West, Helen Hastie, Irma Wyman, Jacquelyn Ford Morie, Jane Hillston, Jean Bacon, Jeri Ellsworth, Jessie MacWilliams, Joëlle Coutaz, Kate Devlin, Kateryna Yushchenko, Kathleen Antonelli, Lixia Zhang, Liz Bacon, Lois Haibt, Lorinda Cherry, Lucia Specia, Lydia Kavraki, Maja Matarić, Manuela Veloso, Margaret Boden, Margaret Burnett, Margaret Masterman, Maria Petrou, Marlyn Meltzer, Mary Lee Woods, Mary Tsingou, Melanie Rieback, Meral Özsoyoğlu, Mirella Lapata, Montse Maritxalar, Muffy Calder, Nancy Leveson, Nicola Pellow, Noriko H. Arai, Patricia Selinger, Phyllis Fox, Ruchi Sanghvi, Ruth Aylett, Ruth M. Davis, Rózsa Péter, Sally Fincher, Sally Floyd, Shikoh Gitau, Sophie Vandebroek, Sue Sentance, Susan Hockey, Thelma Estrin, Ursula Martin, Xiaoyun Wang, Yoëlle Maarek, Julie Ann McCann, Karen Petrie, Lillian Achom, Lucy Joan Slater, Myra Wilson.
- Folded into an existing answer as an alias (2): Frances Holberton -> Betty Holberton, Frances E. Allen -> Frances Allen.
- Rejected to design/inbox-rejected/woman-in-computing.md: 1.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:13 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Steve Shirley (Same person as Stephanie Shirley (Steve is her nickname), so this is a duplicate alias.))

- Accepted into their suggested tiers as (auto), no source names them (36): Audrey Tang, Lucy Sanders, Marissa Mayer, Michelle Simmons, Abigail Morrison, Lilith Wittmann, Alexandra Illmer Forsythe, Alicia Troncoso Lora, Allison Gardner, Amina Doumane, Ani Nenkova, Belén Clarisa Velutini, Bianca Schroeder, Catherine Kiguru, Christine Paulin-Mohring, Stephanie Shirley, Diana Vicezar, Elham Tabassi, Fatmah Baothman, Betty Snyder Holberton, Jennie Si, Julia Lawall, Latafat Gardashova, Latifa Al-Abdulkarim, Lourdes Muñoz Santamaría, Maja Vuković, Marie-France Sagot, Marine Carpuat, María Cecilia Rivara, Mihaela Ulieru, Nazanin Daneshvar, Nicola Dell, Petra Isenberg, Sara L. Uckelman, Sihem Amer-Yahia, Sister Mary Kenneth Keller.
- Folded into an existing answer as an alias (2): Kay McNulty -> Kathleen Antonelli, Marlyn Wescoff -> Marlyn Meltzer.
- Rejected to design/inbox-rejected/woman-in-computing.md: 1.
- Left for you in the Inbox: 36 (36 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (28): Nancy Hafkin, Sofia Ananiadou, Steve Shirley, Alexandra Elbakyan, Anima Anandkumar, Carol E. Reiley, Chelsea Finn, Chris Kubecka, Dana Moshkovitz, Daniela Rus, Danielle Bunten Berry, Joëlle Pineau, Justine Tunney, Kavita Bala, Margaret Mitchell, Marian Croak, Martha Pollack, Melanie Mitchell, Meredith Whittaker, Natalie Enright Jerger, Olga Russakovsky, Raluca Ada Popa, Raquel Urtasun, Rashmila Shakya, Rebecca Heineman, Rediet Abebe, Rosalind Picard, Virginia Vassilevska Williams.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 1.
- Left for you in the Inbox: 46 (46 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:04 UTC (Sonnet; its 28 unsure to Opus, which answered 27; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): Ginni Rometty, Gwen Bell, Janet Emerson Bashen, Joan Clarke, Katherine Johnson, Natalya Kaspersky, Roberta Williams, Roya Mahboob, Safiya Umoja Noble, Sandra Kurtzig, Sarah Sharp, Susan Kare, Amanda Chessell, Amy D. Wohl, Anne Ogborn, Carmen Domene, Carol Frieze, Caroline Lair, Natasha Sayce-Zelem, Beatrice Cave-Brown-Cave, Cathy Edwards, Confidence Staveley, Dwana Franklin-Davis, Mariana Costa Checa, María Dolores Gómez Castro, Nicole-Reine Lepaute, Sarah Jamie Lewis, Ying Lu, Alberta Devor, Amanda Askell, Brianna Wu, Christine Darden, Diane Greene, Elizabeth F. Churchill, Ewin Tang, Maddy Thorson, Megan Smith, Meghan Chayka.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 7.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:09 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Adele Mildred Koss, Jennifer Widom, Margo Seltzer, Mary Coombs, Mitchell Baker, Parisa Tabriz, Sheila Greibach, Tal Rabin.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:18 UTC (Sonnet; its 45 unsure to Opus, which answered 44; precision check 9/10; flagged (stayed in the Inbox): Suki Lee (Listed only as a women video game designer category entry; unsure she is classified in computing/programming, and may be a namesake. Not confident.))

- Accepted into their suggested tiers as (auto), no source names them (27): Allison Randal, Anna Lysyanskaya, Brenda Laurel, Brenda Romero, Cicely Popplewell, Deborah Estrin, Dina St Johnston, Dona Bailey, Irit Dinur, Judith Estrin, Katie Moussouris, Lea Verou, Monika Henzinger, Pattie Maes, Raia Hadsell, Ronitt Rubinfeld, Rose Dieng-Kuntz, Susan Estrada, Susan Landau, Tanja Lange, Toniann Pitassi, Valerie Aurora, Window Snyder, Xia Peisu, Allison Parrish, Holly Liu, Laura Nikolich.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 43.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/woman-in-computing.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## woman-in-computing
_Name a woman in computing_

Works on my machine:
- [ ] Grace Hopper
- [ ] Barbara Liskov
- [ ] Frances Allen
- [ ] other: 

Bit Flip:
- [ ] Tsong Yueh Chen
- [ ] Doris Carver
- [ ] Anita Carleton
- [ ] Radhia Cousot
- [ ] Stephanie Forrest
- [ ] Paola Inverardi
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 10 |
| aliases | done | 21 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 7/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/woman-in-computing.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Tsong Yueh Chen; Grace Hopper): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 29, pass B kept 30 of 2462 harvested lines |
| obvious coverage | PASS | 10/10 obvious answers accepted |
| head recall | PASS | head 29/29 common and mid probe answers playable (100%); all depths 49/52 (94%); 3 Inbox-only, 0 added to the Inbox; misses: Kathleen McNulty, Frances Holberton, Lucy Suchman (design/recall/woman-in-computing-probe.md) |
| link coverage | PASS | 32/76 answers have an article (0 found now) (42%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 7/20 with acceptable tier |
| answer count | PASS | 76 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 1 | 1 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 5 | 5 |
| Race condition | 16 | 16 |
| Heisenbug | 46 | 46 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

Source gaps (report only, adopting a source is the owner's call): 3 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/woman-in-computing.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Tsong Yueh Chen**: A software testing researcher who co-invented metamorphic testing, a real and verifiable method for checking programs without a known correct output, that almost nobody would name unprompted.
- **Works on my machine: Grace Hopper**: The famous moth found in the Harvard Mark II, often retold as the origin of the word "debugging", makes her the clever pick for a show-off.

Contenders:

- Bit Flip: Radhia Cousot: A co-founder of abstract interpretation, a foundational static-analysis theory, but she is well known enough in programming-language circles that a trivia player might name her.
- Bit Flip: Stephanie Forrest: A computer scientist known for genetic algorithms and computational immunology, a real and unusual choice that few would type.
- Bit Flip: Doris Carver: A software engineering researcher known for work on software testing and debugging, a real name that few players would recall.
- Works on my machine: Barbara Liskov: The Liskov substitution principle is a well-known programming maxim that a show-off might cite, though her name is less of a retold story than Hopper's.
- Works on my machine: Frances Allen: The first woman to win the Turing Award and a pioneer of compiler optimisation, respected but less of a story or in-joke for players to reach for.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## woman-in-computing
_Name a woman in computing_

Works on my machine:
- [ ] Grace Hopper
- [ ] Barbara Liskov
- [ ] Frances Allen
- [ ] other: 

Bit Flip:
- [ ] Tsong Yueh Chen
- [ ] Doris Carver
- [ ] Anita Carleton
- [ ] Radhia Cousot
- [ ] Stephanie Forrest
- [ ] Paola Inverardi
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 10 |
| aliases | done | 21 |
| recall | done | 1 |
| links | done | 0 |
| precision | done | 13 |
| search | done | 0 |
| report | running |  |

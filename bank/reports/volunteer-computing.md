# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: volunteer computing, BOINC, distributed computing, @home.

## volunteer-computing

162 candidates; 137 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| BOINC | 0 | 48 | 18 | 0.80 | npe | counts | off-by-one | — |
| Correlizer ⚠ counts said npe | 0 | 34 | 214 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| SETI@home | 0 | 7 | 8 | 0.74 | off-by-one | judge | off-by-one | — |
| Constellation ⚠ counts said npe | 0 | 2 | 12 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Artificial Intelligence System | 0 | 2 | 5 | 0.49 | race | judge | race | — |
| SAT@home | 0 | 2 | 3 | 0.43 | heisenbug | judge | heisenbug | — |
| ATLAS@Home | 0 | 4 | 1 | 0.42 | race | judge | race | — |
| Folding@home | 0 | 1 | 4 | 0.38 | off-by-one | judge | off-by-one | — |
| Universe@Home | 0 | 3 | 1 | 0.37 | heisenbug | judge | heisenbug | — |
| Evolution@Home | 0 | 3 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| Einstein@Home | 0 | 1 | 1 | 0.24 | npe | judge | npe | — |
| MilkyWay@home | 0 | 2 | 0 | 0.21 | leak | judge | leak | — |
| Predictor@home | 0 | 2 | 0 | 0.21 | race | judge | race | — |
| Asteroids@home | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| POEM@Home | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| RakeSearch | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| SiDock@home | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| CAS@home | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Stop@home | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Compute for Humanity | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| DNA@home | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Virtual Prairie | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| EDGeS@Home | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Storage@home | 0 | 1 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| TheSkyNet | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Citizen Science Grid | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| GIMPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| distributed.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Rosetta@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| World Community Grid ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Climateprediction.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LHC@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Electric Sheep ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gridcoin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PrimeGrid ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leela Chess Zero ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Charity Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GPUGRID.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ABC@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AQUA@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Africa@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big and Ugly Rendering Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cosmology@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Docking@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DreamLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EOn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FightAIDS@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Find-a-Drug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreeHAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genome@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GridRepublic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HashClash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Help Conquer Cancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Help Cure Muscular Dystrophy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Help Defeat Cancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Human Proteome Folding Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ibercivis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leiden Classical ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MD5CRK | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Malaria Control Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MindModeling@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OProject@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orbit@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Proteins@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QMC@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quake-Catcher Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SLinCA@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seasonal Attribution Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Similarity Matrix of Proteins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spinhenge@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Lattice Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Twin Prime Search ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UFluids@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cosm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grid.org ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Compute Against Cancer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PiHex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beacon@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DENIS@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fishnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fishtest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaia@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gerasim@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iThena.Measurements ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kessler@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minecraft@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moo! Wrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFS@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NumberFields@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SheepIt Renderfarm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SPACIOUS@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SRBase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TN-Grid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USPEX@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WUProp@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YAFU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Albert@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amicable Numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Collatz Conjecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DistrRTgen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enigma@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Five or Bust ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mersenne@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MLC@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Muon1 Distributed Particle Accelerator Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFSNET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Primaboinca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radioactive@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RALPH@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Riesel Sieve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Renderfarm.fi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RSA Lattice Siever ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Superlink@Technion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wieferich@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SZTAKI Desktop Grid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fiocruz Genome Comparison Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BitBOINC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BOID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BOINC Central ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eternity II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Golem@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ODLK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PRIVATE GFN SERVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RNA World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Puzzle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlmereGrid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AndrOINC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Background Pi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Biochemical Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BOINC@TACC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cell Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chess960@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cleanmobility.now ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comcute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DistributedDataMining ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DrugDiscovery@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoofyxGrid@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goldbach's Conjecture ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graceful Tree Verification Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hydrogen@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ideologias@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M4 Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Majestic-12 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magnetism@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MoneyBee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Najmanovich Research Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nanoHUB@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neurona@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NNGenerator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Optima@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pi Segment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pirates@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuChemPedIA@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ramanujan machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Second Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sudoku@vtaiwan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Surveill@Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VTU@home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WEP-M+2 Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TANPAKU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clean Energy Project ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Discovering Dengue Drugs – Together ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Constellation (counts said npe, now heisenbug), Correlizer (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:33 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/volunteer-computing.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (MD5CRK; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/volunteer-computing.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 160, pass B kept 110 of 522 harvested lines |
| obvious coverage | PASS | 16/16 obvious answers accepted |
| head recall | PASS | head 14/16 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 65/80 (81%); 0 Inbox-only, 15 added to the Inbox; misses: BOINC Manager, Science United, Yoyo@home, SubsetSum@home, Malariacontrol.net, Climate@Home, Skynet POGS, Distributed Folding, Seventeen or Bust, Mersenne.ru, RC5-64, XPulsar@home ... (design/recall/volunteer-computing-probe.md) |
| link coverage | PASS | 62/146 answers have an article (62 found now) (42%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 146 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 5 | 5 |
| Memory leak | 7 | 7 |
| Race condition | 39 | 39 |
| Heisenbug | 90 | 90 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 31.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/volunteer-computing.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: MD5CRK**: cautionary: MD5CRK's distributed brute-force hunt for an MD5 collision was abandoned in 2004 when Xiaoyun Wang's team found MD5 collisions analytically.
- **Works on my machine: none**: the sceptic dropped every proposed pick (below)
- Works on my machine, dropped by the sceptic: Electric Sheep: Strongest case: it is a mid-depth, niche answer that most tech-literate players would not reach for (they type SETI@home or Folding@home), and though it is a genuine deep cut, it lacks a widely recognised reputation as THE in-joke or signalling answer for volunteer computing, so it fails test 3 and the claim that players cite it to show off is unsupported.

Contenders:

- Bit Flip: Minecraft@Home: feat: In 2020 Minecraft@Home found the world seed used for Minecraft's original pack.png default-resource-pack image after a large volunteer-compute search.
- Bit Flip: Leela Chess Zero: feat: Leela Chess Zero, an open-source reimplementation of DeepMind's AlphaZero trained on volunteer-generated self-play games, won the TCEC Season 15 superfinal in 2019.
- Works on my machine: Gridcoin: The cryptocurrency that rewards BOINC work is the in-joke linking crypto and science computing, but many tech-literate players would type it sincerely, so it may not pass the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## volunteer-computing
_Name a volunteer computing project_

Works on my machine:
- [ ] Electric Sheep
- [ ] PrimeGrid
- [ ] Leela Chess Zero
- [ ] Gridcoin
- [ ] other: 

Bit Flip:
- [ ] Moo! Wrapper
- [ ] Five or Bust
- [ ] Minecraft@Home
- [ ] MD5CRK
- [ ] Quake-Catcher Network
- [ ] Muon1 Distributed Particle Accelerator Design
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 59 |
| compare | done | 0 |
| escalate | done | 33 |
| merge | done | 38 |
| aliases | done | 40 |
| recall | done | 84 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:03 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): Science United, yoyo@home, SubsetSum@home, MalariaControl.net, Climate@Home, POGS, Distributed Folding, Seventeen or Bust, Mersenne.ru, XPulsar@home, Progress Thru Processors, Smallpox Research Grid.
- Folded into an existing answer as an alias (2): BOINC Manager -> BOINC, RC5-64 -> distributed.net.
- Rejected to design/inbox-rejected/volunteer-computing.md: 0.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:29 UTC (Sonnet; its 23 unsure to Opus, which answered 22; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (45): BOINC Central, Golem@home, PRIVATE GFN SERVER, The Puzzle, Cleanmobility.now, Constellation, Goldbach's Conjecture, Majestic-12, Pi Segment, Ramanujan machine, Second Computing, Surveill@Home, Entropia, Acoustics@home, Africa Rainfall Project, ChessBrain, Conjectures 'R Us, D2OL, DESCHALL, ECMNET, ElevenSmooth, GPU to 72, Generalized Fermat Prime Search, HTC Power To Give, Intel Philanthropic Peer-to-Peer Program, LODA, Mapping Cancer Markers, No Prime Left Behind, OpenPandemics, OpenZika, Operation Billion Digits, Outsmart Ebola Together, Popular Power, Prime Sierpinski Problem, ZetaGrid, Décrypthon, Help Fight Childhood Cancer, Influenza Antiviral Drug Search, Kryptos@Home, Nutritious Rice for the World, ODLK1, Smash Childhood Cancer, VGTU@Home, XtremLab, iThena.
- Folded into an existing answer as an alias (2): AndrOINC -> BOINC, BBC Climate Change Experiment -> Climateprediction.net.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/volunteer-computing.md: 11.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

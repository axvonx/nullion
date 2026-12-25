# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: software, company, Inc, publisher, developer.

## software-company

1897 candidates; 1527 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Imagic ⚠ counts said off-by-one | 26 | 2686 | 28530 | 0.95 | race | judge (override) | race | — |
| Key ⚠ counts said off-by-one | 80 | 744 | 24046 | 0.95 | race | judge (override) | race | — |
| Means ⚠ counts said off-by-one | 76 | 478 | 14419 | 0.90 | heisenbug | judge (override) | heisenbug | — |
| Success ⚠ counts said npe | 17 | 1196 | 13274 | 0.88 | heisenbug | judge (override) | heisenbug | — |
| Affect ⚠ counts said npe | 44 | 658 | 8479 | 0.87 | heisenbug | judge (override) | heisenbug | — |
| Novell | 4 | 2021 | 39823 | 0.87 | npe | counts | leak | — |
| Progress Software ⚠ counts said npe | 19 | 558 | 10800 | 0.84 | race | judge (override) | race | — |
| Origin Systems ⚠ counts said npe | 102 | 136 | 11368 | 0.83 | race | judge (override) | race | — |
| Compile ⚠ counts said npe | 48 | 453 | 3733 | 0.82 | heisenbug | judge (override) | heisenbug | — |
| Prototype ⚠ counts said npe | 4 | 1521 | 5498 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Software Projects ⚠ counts said npe | 4 | 2135 | 978 | 0.75 | heisenbug | judge (override) | heisenbug | — |
| Noise ⚠ counts said npe | 7 | 242 | 9072 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| Act! ⚠ counts said npe | 19 | 132 | 3910 | 0.72 | race | judge (override) | race | — |
| Varie ⚠ counts said npe | 11 | 98 | 10078 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| Scopely ⚠ counts said npe | 9 | 257 | 2826 | 0.71 | race | judge (override) | race | — |
| Âge ⚠ counts said npe | 1 | 837 | 3117 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| Software Productions ⚠ counts said npe | 2 | 3122 | 553 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| Acquire ⚠ counts said npe | 16 | 110 | 3424 | 0.70 | heisenbug | judge (override) | heisenbug | — |
| Rare | 15 | 50 | 2840 | 0.65 | npe | counts | leak | — |
| Square | 3 | 91 | 4208 | 0.63 | npe | counts | npe | — |
| The Initiative ⚠ counts said npe | 11 | 36 | 2273 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Microsoft | 6 | 109 | 800 | 0.60 | npe | counts | off-by-one | — |
| Factorial ⚠ counts said npe | 3 | 263 | 465 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Monolith Productions ⚠ counts said npe | 17 | 50 | 594 | 0.59 | race | judge (override) | race | — |
| Oracle | 2 | 99 | 1736 | 0.59 | npe | counts | off-by-one | — |
| Intuit | 0 | 119 | 3269 | 0.57 | npe | counts | npe | — |
| Generic Software ⚠ counts said npe | 2 | 289 | 219 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Intelligent Systems ⚠ counts said npe | 0 | 275 | 837 | 0.56 | race | judge (override) | race | — |
| Destineer ⚠ counts said leak | 6 | 47 | 847 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Eighting ⚠ counts said leak | 2 | 41 | 2647 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Overflow ⚠ counts said leak | 1 | 168 | 551 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Centuri ⚠ counts said leak | 0 | 189 | 652 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Velocity ⚠ counts said leak | 0 | 70 | 2183 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| SIMS ⚠ counts said leak | 2 | 44 | 1021 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Spike | 0 | 94 | 1134 | 0.52 | leak | counts | race | — |
| Tactics ⚠ counts said leak | 0 | 153 | 576 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| Interplay Entertainment | 0 | 98 | 1026 | 0.51 | leak | counts | leak | — |
| Criterion Games | 0 | 48 | 1884 | 0.50 | leak | counts | race | — |
| Qualified ⚠ counts said leak | 6 | 26 | 394 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Imagineer ⚠ counts said leak | 2 | 44 | 422 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| Frictional Games | 0 | 56 | 588 | 0.46 | leak | counts | race | — |
| Remedy Entertainment | 0 | 36 | 951 | 0.46 | leak | counts | leak | — |
| Paradox Interactive | 0 | 75 | 367 | 0.46 | leak | counts | leak | — |
| Warner Bros. Games | 0 | 93 | 274 | 0.46 | leak | counts | leak | — |
| Software Simulations ⚠ counts said leak | 1 | 99 | 112 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| Engine Software ⚠ counts said leak | 0 | 215 | 81 | 0.46 | heisenbug | judge (override) | heisenbug | — |
| Milestone ⚠ counts said leak | 1 | 32 | 360 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Learning Technologies ⚠ counts said leak | 0 | 66 | 312 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| Ancient ⚠ counts said leak | 1 | 47 | 186 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Adventions ⚠ counts said leak | 3 | 5 | 1021 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Quality Software ⚠ counts said leak | 0 | 92 | 125 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Gravity ⚠ counts said leak | 0 | 45 | 316 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Greenhouse Software | 0 | 57 | 226 | 0.43 | leak | counts | race | — |
| Zoom ⚠ counts said leak | 2 | 21 | 206 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| Valve ⚠ counts said leak | 0 | 84 | 124 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| WARP ⚠ counts said leak | 0 | 27 | 403 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Capstone Software ⚠ counts said leak | 0 | 134 | 45 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Professional Software ⚠ counts said leak | 0 | 64 | 98 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Fictions ⚠ counts said leak | 0 | 27 | 211 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| SAP | 0 | 52 | 89 | 0.39 | leak | counts | npe | — |
| Technōs Japan ⚠ counts said leak | 0 | 34 | 113 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Softmax ⚠ counts said leak | 0 | 9 | 440 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Rippling | 0 | 29 | 98 | 0.36 | leak | counts | leak | — |
| KID ⚠ counts said leak | 0 | 34 | 75 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Spiders ⚠ counts said leak | 0 | 23 | 120 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| U.S. Games ⚠ counts said leak | 0 | 31 | 71 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Epics ⚠ counts said leak | 0 | 21 | 104 | 0.35 | heisenbug | judge (override) | heisenbug | — |
| Best Way ⚠ counts said leak | 4 | 5 | 85 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| Squad | 0 | 19 | 105 | 0.34 | leak | counts | race | — |
| VisiCorp ⚠ counts said leak | 0 | 79 | 14 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| Lever | 0 | 13 | 145 | 0.34 | leak | counts | race | — |
| King | 1 | 15 | 49 | 0.33 | leak | counts | leak | — |
| Panic | 2 | 11 | 40 | 0.33 | leak | counts | race | — |
| Access Software | 0 | 32 | 36 | 0.33 | leak | counts | race | — |
| Cave | 0 | 22 | 48 | 0.32 | race | counts | race | — |
| Coda | 2 | 11 | 29 | 0.32 | race | counts | heisenbug | — |
| Heartbeat | 0 | 13 | 76 | 0.31 | race | counts | heisenbug | — |
| Glitch | 2 | 5 | 49 | 0.30 | race | counts | heisenbug | — |
| Adobe ⚠ counts said race | 0 | 16 | 43 | 0.30 | off-by-one | judge (override) | off-by-one | — |
| Capillary Technologies | 0 | 13 | 53 | 0.30 | race | counts | heisenbug | — |
| Marvelous | 7 | 2 | 24 | 0.28 | race | counts | race | — |
| Palette | 0 | 8 | 61 | 0.28 | race | counts | heisenbug | — |
| Creatures Inc. | 0 | 9 | 50 | 0.28 | race | counts | heisenbug | — |
| Hex | 9 | 1 | 27 | 0.27 | race | counts | heisenbug | — |
| Athena | 0 | 12 | 32 | 0.27 | race | counts | heisenbug | — |
| Take-Two Interactive ⚠ counts said race | 1 | 3 | 65 | 0.27 | npe | judge (override) | npe | — |
| Working Designs | 0 | 8 | 40 | 0.26 | race | counts | race | — |
| Treasure | 0 | 9 | 34 | 0.26 | race | counts | race | — |
| Level-5 | 0 | 9 | 33 | 0.26 | race | counts | race | — |
| Gearbox Software | 0 | 8 | 35 | 0.26 | race | counts | leak | — |
| Core Design | 0 | 3 | 93 | 0.25 | race | counts | race | — |
| Flagship | 0 | 3 | 92 | 0.25 | race | counts | heisenbug | — |
| Gray Matter Studios | 0 | 6 | 39 | 0.25 | race | counts | heisenbug | — |
| QNX Software Systems | 0 | 15 | 11 | 0.24 | race | counts | race | — |
| Wargaming | 0 | 8 | 23 | 0.24 | race | counts | leak | — |
| Atari ⚠ counts said race | 0 | 1 | 159 | 0.24 | npe | judge (override) | npe | — |
| K2 | 0 | 3 | 58 | 0.23 | race | counts | heisenbug | — |
| Embark Studios | 0 | 2 | 81 | 0.23 | race | counts | race | — |
| MOSS | 0 | 5 | 31 | 0.23 | race | counts | heisenbug | — |
| Alternative Software | 0 | 10 | 13 | 0.23 | race | counts | heisenbug | — |
| Digital Research | 0 | 8 | 17 | 0.23 | race | counts | race | — |
| Mages | 0 | 6 | 24 | 0.23 | race | counts | heisenbug | — |
| Salesforce ⚠ counts said race | 0 | 5 | 28 | 0.23 | off-by-one | judge (override) | off-by-one | — |
| Motivated Software | 0 | 18 | 5 | 0.22 | race | counts | heisenbug | — |
| Visual Concepts | 0 | 1 | 112 | 0.22 | race | counts | race | — |
| EA Phenomic | 0 | 7 | 17 | 0.22 | race | counts | heisenbug | — |
| Dragonfly | 0 | 5 | 24 | 0.22 | race | counts | heisenbug | — |
| Giga | 0 | 4 | 29 | 0.22 | heisenbug | counts | heisenbug | — |
| KISS | 0 | 5 | 21 | 0.22 | heisenbug | counts | heisenbug | — |
| Frontier Developments | 0 | 6 | 16 | 0.21 | heisenbug | counts | race | — |
| 2K ⚠ counts said heisenbug | 0 | 0 | 210 | 0.21 | npe | judge (override) | npe | — |
| System 3 | 0 | 3 | 33 | 0.21 | heisenbug | counts | heisenbug | — |
| JetBrains ⚠ counts said heisenbug | 0 | 2 | 48 | 0.21 | npe | judge (override) | npe | — |
| The Coalition | 0 | 2 | 47 | 0.21 | heisenbug | counts | race | — |
| Expert Software | 0 | 10 | 7 | 0.21 | heisenbug | counts | heisenbug | — |
| Scavenger | 0 | 4 | 21 | 0.21 | heisenbug | counts | heisenbug | — |
| Sierra Entertainment ⚠ counts said heisenbug | 0 | 6 | 13 | 0.21 | leak | judge (override) | leak | — |
| Starcraft | 0 | 1 | 67 | 0.20 | heisenbug | counts | heisenbug | — |
| Dynamic Planning | 0 | 3 | 26 | 0.20 | heisenbug | counts | heisenbug | — |
| JumpStart Games | 1 | 3 | 10 | 0.20 | heisenbug | counts | race | — |
| Guidewire Software | 0 | 4 | 17 | 0.20 | heisenbug | counts | race | — |
| Visual Arts | 0 | 2 | 33 | 0.20 | heisenbug | counts | heisenbug | — |
| Access Games | 0 | 6 | 10 | 0.20 | heisenbug | counts | heisenbug | — |
| Redtribe | 0 | 4 | 16 | 0.20 | heisenbug | counts | heisenbug | — |
| The Software Factory | 0 | 14 | 3 | 0.20 | heisenbug | counts | heisenbug | — |
| Gust | 0 | 2 | 32 | 0.20 | heisenbug | counts | heisenbug | — |
| Digital Integration | 0 | 5 | 12 | 0.20 | heisenbug | counts | heisenbug | — |
| SCO ⚠ counts said heisenbug | 0 | 4 | 14 | 0.19 | leak | judge (override) | leak | — |
| C&E | 1 | 2 | 12 | 0.19 | heisenbug | counts | heisenbug | — |
| funk | 1 | 3 | 7 | 0.19 | heisenbug | judge | heisenbug | — |
| Matrix Games | 0 | 1 | 43 | 0.19 | heisenbug | counts | race | — |
| Spinnaker Software | 0 | 2 | 23 | 0.18 | heisenbug | counts | heisenbug | — |
| S-Game | 0 | 1 | 34 | 0.18 | heisenbug | counts | heisenbug | — |
| MTO | 0 | 5 | 7 | 0.18 | heisenbug | judge | heisenbug | — |
| Game Studio | 0 | 9 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| Mirrorsoft | 0 | 3 | 12 | 0.17 | heisenbug | counts | heisenbug | — |
| n-Space | 0 | 0 | 75 | 0.17 | heisenbug | counts | heisenbug | — |
| Jupiter Corporation | 0 | 2 | 15 | 0.17 | heisenbug | counts | heisenbug | — |
| Flight-Plan | 0 | 2 | 15 | 0.17 | heisenbug | counts | heisenbug | — |
| Hudson Soft | 0 | 4 | 7 | 0.17 | leak | judge | leak | — |
| Epyx | 0 | 1 | 25 | 0.17 | heisenbug | counts | race | — |
| Strategy First | 0 | 0 | 62 | 0.16 | heisenbug | counts | heisenbug | — |
| EA Vancouver | 0 | 3 | 9 | 0.16 | race | judge | race | — |
| Works Applications | 1 | 1 | 10 | 0.16 | heisenbug | counts | heisenbug | — |
| Arrowhead Game Studios | 0 | 3 | 8 | 0.16 | race | judge | race | — |
| Free Lives | 0 | 1 | 20 | 0.16 | heisenbug | counts | heisenbug | — |
| Bethesda Softworks | 0 | 4 | 5 | 0.16 | npe | judge | npe | — |
| Looking Glass Studios | 0 | 2 | 10 | 0.15 | heisenbug | counts | race | — |
| Micro Learn | 0 | 7 | 2 | 0.15 | heisenbug | judge | heisenbug | — |
| Blizzard Entertainment | 0 | 3 | 6 | 0.15 | off-by-one | judge | off-by-one | — |
| ADK | 0 | 2 | 9 | 0.15 | heisenbug | judge | heisenbug | — |
| Humongous Entertainment | 0 | 2 | 9 | 0.15 | race | judge | race | — |
| Xamarin | 0 | 4 | 4 | 0.15 | leak | judge | leak | — |
| Workday ⚠ counts said heisenbug | 0 | 1 | 15 | 0.15 | npe | judge (override) | npe | — |
| Broccoli | 0 | 3 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| New Generation Software | 0 | 8 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Computer Associates International ⚠ counts said heisenbug | 0 | 1 | 13 | 0.14 | leak | judge (override) | leak | — |
| Alchemist | 0 | 2 | 7 | 0.14 | heisenbug | judge | heisenbug | — |
| ANALOG Software | 0 | 5 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| Microsphere | 0 | 3 | 4 | 0.14 | heisenbug | judge | heisenbug | — |
| Epiphany | 0 | 2 | 6 | 0.13 | heisenbug | judge | heisenbug | — |
| Future Games | 0 | 2 | 6 | 0.13 | heisenbug | judge | heisenbug | — |
| CPU Software | 0 | 2 | 6 | 0.13 | heisenbug | judge | heisenbug | — |
| Devolver Digital ⚠ counts said heisenbug | 0 | 1 | 10 | 0.13 | leak | judge (override) | leak | — |
| Knowledge Dynamics Corp | 0 | 1 | 10 | 0.13 | heisenbug | counts | heisenbug | — |
| Sproing Interactive Media | 0 | 6 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Trapdoor | 0 | 0 | 24 | 0.13 | heisenbug | counts | heisenbug | — |
| Arcadia Systems | 0 | 4 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Methods and Solutions | 0 | 1 | 9 | 0.13 | heisenbug | judge | heisenbug | — |
| Odoo | 0 | 3 | 3 | 0.13 | leak | judge | leak | — |
| Midway Games ⚠ counts said heisenbug | 1 | 0 | 10 | 0.13 | leak | judge (override) | leak | — |
| 3D Realms | 0 | 1 | 8 | 0.12 | leak | judge | leak | — |
| Curve Games | 0 | 1 | 8 | 0.12 | heisenbug | judge | heisenbug | — |
| Maxis | 0 | 1 | 8 | 0.12 | leak | judge | leak | — |
| The Software Link | 0 | 2 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| C and C Software | 0 | 2 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| Intellectual Software | 0 | 5 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| The Arcade | 0 | 0 | 20 | 0.12 | heisenbug | counts | heisenbug | — |
| Image & Form | 0 | 0 | 20 | 0.12 | heisenbug | counts | heisenbug | — |
| Snail | 0 | 1 | 7 | 0.12 | heisenbug | judge | heisenbug | — |
| Supercell | 0 | 1 | 7 | 0.12 | leak | judge | leak | — |
| Sage Group | 0 | 3 | 2 | 0.12 | leak | judge | leak | — |
| Acclaim Entertainment ⚠ counts said heisenbug | 0 | 0 | 17 | 0.11 | leak | judge (override) | leak | — |
| Symantec | 0 | 1 | 6 | 0.11 | leak | judge | leak | — |
| Electronic Arts | 0 | 2 | 3 | 0.11 | off-by-one | judge | off-by-one | — |
| Shift Up | 0 | 2 | 3 | 0.11 | race | judge | race | — |
| The Learning Company | 0 | 2 | 3 | 0.11 | race | judge | race | — |
| Halogen Software | 0 | 2 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| Three Rings Design | 1 | 1 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| DesignWare | 4 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Volition | 0 | 0 | 14 | 0.11 | heisenbug | counts | race | — |
| Screenplay | 0 | 0 | 14 | 0.11 | heisenbug | counts | heisenbug | — |
| Critical Reflex | 0 | 1 | 5 | 0.11 | heisenbug | judge | heisenbug | — |
| Sega | 0 | 1 | 5 | 0.11 | off-by-one | judge | off-by-one | — |
| Perfect World | 2 | 0 | 3 | 0.11 | race | judge | race | — |
| 1-Page | 2 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| Data Age | 0 | 0 | 12 | 0.10 | heisenbug | counts | heisenbug | — |
| Thunderful Group | 0 | 0 | 12 | 0.10 | heisenbug | counts | heisenbug | — |
| Infor ⚠ counts said heisenbug | 0 | 0 | 12 | 0.10 | leak | judge (override) | leak | — |
| Artech Digital Entertainment | 0 | 6 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Advanced Learning Technology | 0 | 6 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Free Radical Design | 0 | 2 | 2 | 0.10 | race | judge | race | — |
| BCI Software | 0 | 2 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Instant Software | 0 | 2 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Kuali | 0 | 2 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Pangea Software | 0 | 3 | 1 | 0.10 | race | judge | race | — |
| BioWare | 0 | 3 | 1 | 0.10 | npe | judge | npe | — |
| Spectrum Software | 0 | 3 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| MHR | 0 | 0 | 11 | 0.10 | heisenbug | counts | heisenbug | — |
| RStudio | 0 | 0 | 11 | 0.10 | heisenbug | counts | race | — |
| Landfall | 0 | 0 | 10 | 0.10 | heisenbug | counts | race | — |
| IQMS | 0 | 0 | 10 | 0.10 | heisenbug | counts | heisenbug | — |
| CI Games | 0 | 1 | 3 | 0.09 | race | judge | race | — |
| UKG | 0 | 1 | 3 | 0.09 | race | judge | race | — |
| Ultimate Software | 0 | 1 | 3 | 0.09 | race | judge | race | — |
| Digital Pictures | 0 | 1 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| Sunburst Communications | 0 | 1 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| Gremlin Interactive | 0 | 0 | 8 | 0.09 | race | judge | race | — |
| Horizon Simulations | 0 | 0 | 8 | 0.09 | heisenbug | judge | heisenbug | — |
| Strategic Simulations | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| The Game Factory | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Intercom | 0 | 2 | 1 | 0.08 | leak | judge | leak | — |
| ITE Media | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Ocean Software | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| Westwood Studios | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| Guerrilla Games | 0 | 4 | 0 | 0.08 | leak | judge | leak | — |
| En Masse Entertainment | 0 | 0 | 7 | 0.08 | heisenbug | judge | heisenbug | — |
| iRacing | 0 | 0 | 7 | 0.08 | race | judge | race | — |
| Sledgehammer Games | 0 | 0 | 7 | 0.08 | race | judge | race | — |
| Image Works | 0 | 0 | 7 | 0.08 | heisenbug | judge | heisenbug | — |
| CDS Software | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Dimps | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| iCIMS | 0 | 1 | 2 | 0.08 | race | judge | race | — |
| Mystique | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Navel | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Ivory Tower | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| McAfee | 0 | 1 | 2 | 0.08 | npe | judge | npe | — |
| Fifth Generation Systems | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Tasc | 0 | 1 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Universal Interactive | 0 | 0 | 6 | 0.08 | heisenbug | judge | heisenbug | — |
| Box Office, Inc. | 0 | 0 | 6 | 0.08 | heisenbug | judge | heisenbug | — |
| Introversion Software | 0 | 0 | 6 | 0.08 | race | judge | race | — |
| Ubisoft Reflections | 0 | 0 | 6 | 0.08 | heisenbug | judge | heisenbug | — |
| G-Mode | 1 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Caldera | 1 | 0 | 2 | 0.08 | race | judge | race | — |
| Baan | 0 | 3 | 0 | 0.07 | race | judge | race | — |
| Tripwire Interactive | 0 | 0 | 5 | 0.07 | race | judge | race | — |
| Infocom | 0 | 0 | 5 | 0.07 | race | judge | race | — |
| Behaviour Interactive | 0 | 0 | 5 | 0.07 | race | judge | race | — |
| Level-10 | 0 | 0 | 5 | 0.07 | heisenbug | judge | heisenbug | — |
| Optimum Resource | 0 | 0 | 5 | 0.07 | heisenbug | judge | heisenbug | — |
| NetEase | 0 | 0 | 4 | 0.06 | leak | judge | leak | — |
| Red Shift Ltd | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| U.S. Gold | 0 | 0 | 4 | 0.06 | race | judge | race | — |
| Ubisoft | 0 | 0 | 4 | 0.06 | off-by-one | judge | off-by-one | — |
| KSS | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Micro Power | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Action Forms | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Grin | 0 | 0 | 4 | 0.06 | heisenbug | judge | heisenbug | — |
| Borland | 0 | 0 | 4 | 0.06 | leak | judge | leak | — |
| Image-Line | 0 | 0 | 4 | 0.06 | race | judge | race | — |
| Cloud Chamber | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Codemasters | 0 | 1 | 1 | 0.06 | leak | judge | leak | — |
| Game Arts | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Raven Software | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| Tose | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Visma | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| English Software | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Right Stuff | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Cauldron | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Niche Software | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Wired Productions | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Rage Software | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Tarsier Studios | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Hit Squad | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Lotus Development | 0 | 2 | 0 | 0.06 | leak | judge | leak | — |
| Crystal Dynamics | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| Epic Games | 0 | 0 | 3 | 0.05 | off-by-one | judge | off-by-one | — |
| id Software | 0 | 0 | 3 | 0.05 | npe | judge | npe | — |
| Innova | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Obsidian Entertainment | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| Riot Games | 0 | 0 | 3 | 0.05 | npe | judge | npe | — |
| Sublogic | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| Taito | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| Unknown Worlds Entertainment | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| Gusto | 0 | 0 | 3 | 0.05 | leak | judge | leak | — |
| Level 9 Computing | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Bulkhead | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Digital Reality | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Rebellion Developments | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| Westone Bit Entertainment | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Exact Software | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Coefficient Systems Corporation | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| SICOS | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Paragon Software | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| 11 bit studios | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| Accolade | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| Aicom | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Funcom | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| Kaneko | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Mindscape | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| NCSoft | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| NMK | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Tencent Games | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| Constant Contact | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| HubSpot | 0 | 0 | 2 | 0.04 | npe | judge | npe | — |
| Zendesk | 0 | 0 | 2 | 0.04 | npe | judge | npe | — |
| Durell Software | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Interchannel | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| MECC | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| SCS Software | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| The Software Exchange | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Storm Impact | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Certain Affinity | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Elemental Games | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| The Chinese Room | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Vivid Image | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Progame | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| CDC Games | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Digital Leisure | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| EGames | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Inscape | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Lucasfilm Games | 0 | 1 | 0 | 0.04 | npe | judge | npe | — |
| My.Games | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Playground Games | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Rockstar Games | 0 | 1 | 0 | 0.04 | off-by-one | judge | off-by-one | — |
| Surreal Software | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Telegames | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| TiMi Studio Group | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Voodoo | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Warashi | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| NetSuite | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| PeopleSoft | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| SugarCRM | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Gloat | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ABC Software | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Delta 4 | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Dinamic Multimedia | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Emerald Software | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Imagine Software | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Loki Software | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Superior Software | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Legacy Games | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Rage Games | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Relic Entertainment | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Robot Entertainment | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| The Software Toolworks | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Underground Development | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| JD Edwards | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| WordPerfect Corporation | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Peachtree Software | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Crystal Software | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Micro Lab | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Vivarium Inc. | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Cognetics | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Flashpoint Productions | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Zimag | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| 1C Company | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Activision | 0 | 0 | 1 | 0.03 | off-by-one | judge | off-by-one | — |
| Bohemia Interactive | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Capcom | 0 | 0 | 1 | 0.03 | off-by-one | judge | off-by-one | — |
| Cavia | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Cyanide | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Daedalic Entertainment | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Double Fine | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Edge Games | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Electric Dreams Software | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Family Soft | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Faster Than Light | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Game Science | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Graphsim Entertainment | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| GungHo Online Entertainment | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Human Entertainment | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| IO Interactive | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Konami | 0 | 0 | 1 | 0.03 | off-by-one | judge | off-by-one | — |
| M Network | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Mastiff | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Netmarble | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| New Blood Interactive | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Ponos | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Positech Games | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Project.R | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Psygnosis | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Sekai Project | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Snowman | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Superior Interactive | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| THQ Nordic | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Telarium | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Telesys | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Keap | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| LiveChat | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| RightNow Technologies | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Siebel Systems | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| HireVue | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Papaya Global | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Addictive Games | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Asymmetric Publications | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Destination Software | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Dynamix | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Firebird Software | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Flying Edge | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Front Wing | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| HeR Interactive | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Mindcraft | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Probe Software | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Quintet | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Silmarils | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Synergistic Software | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Yeti | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Cattle Call | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Cing | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Creative Assembly | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| EA Black Box | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Linden Lab | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Massive Entertainment | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Monolith Soft | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Monster Games | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Neverland | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Respawn Entertainment | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Revolution Software | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Schell Games | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Sensible Software | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| SingleTrac | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Sports Interactive | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Tag Games | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Unity Technologies | 0 | 0 | 1 | 0.03 | npe | judge | npe | — |
| Virtuos | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Fishbowl | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Electric Transit | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Fanfare | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| I-Motion | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Soft Action | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Passport Designs | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Stoneware | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Terrapin | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| DeNA | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| 10tons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 31st Union ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 37Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 505 Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 704Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGD Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGEod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AQ Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASC Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASCII Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Absolute Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acornsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Action Button Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AdHoc Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adult Swim Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adventure International ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agetec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aggro Crab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aksys Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Akupara Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alawar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AliceSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| All in! Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alvion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amanita Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ambrella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ambrosia Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| American Game Cartridges ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Multiple Industries ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Animoca Brands ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Annapurna Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arc System Works ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ArenaNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ariolasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arkane Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Armor Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Artix Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Artoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arush Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asphere Innovations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aspyr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Astra Logical ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Astragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Audiogenic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Audiokinetic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Autumn Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avalanche Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aventurine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BAM! Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balor Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bandai Namco Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Banpresto ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Battlefront.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beachhead Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beamdog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beatshapers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beenox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Ant Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Huge Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Black Isle Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Black Legend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blizzard North ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blue Ribbon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Tongue Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blumhouse Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bongfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brace Yourself Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brash Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brøderbund ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Broken Rules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bug-Byte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buka Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BulkyPix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bungie ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CD Projekt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CDP.pl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDV Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CM Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRL Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Camerica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Candy Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carbine Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cavedog Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cellius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chucklefish ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cinematronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clover Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Coffee Stain Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Collavier Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Colossal Order ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CommaVid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conspiracy Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crave Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CreativeForge Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cryo Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cryptic Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crystal Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crytivo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Culture Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyberStep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberdreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| D3 Publisher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| D4 Enterprise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DB-SOFT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DR Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DROsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DSI Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DTP Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dambuster Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dark Energy Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datcroft Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Davidson & Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deca Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deck13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deep Silver ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Delphi Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delta Tao Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Demonware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Destination Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Bros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Extremes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Happiness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Jesters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Legends ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dimple Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disk Original Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disney Interactive Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dotemu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Double Eleven ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dovetail Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DreamCatcher Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dreamhaven ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Drecom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Duoyi Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ELF Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eastasiasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eidos Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eidos-Montréal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eko Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electro Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elite Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Empire Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Encore, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Enlight Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Entertainment Software Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eon Digital Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Europress ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Examu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOG Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FTX Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Facepunch Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fangamer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fathammer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fatshark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Feelplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fellow Traveller Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Feral Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fill-in-Cafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firaxis Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Firemonkeys Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fishlabs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flazm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Focus Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fox Digital Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fox Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FoxNext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freeverse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frog City Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Froggo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FromSoftware ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FuRyu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fun4All ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FunPlus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GTE Interactive Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaelco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaijin Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gaijinworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gala Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Freak ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GameSamba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameTek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamecock Media Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamefam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gameloft ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gamepot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamerizon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Games by Apollo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamious ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamsole ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GarageGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gathering of Developers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genius Sonority ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global Star Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glu Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Good Shepherd Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goodgame Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Got Game Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gotham Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grasshopper Manufacture ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grezzo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grinding Gear Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grip Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Groove Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gun Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HAL Laboratory ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HB Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HoYoverse ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hacker International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Haemimont Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Halo Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hamster Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HanbitSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hangar 13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harebrained Schemes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Headup Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heavy Iron Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hidden Path Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Moon Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Voltage Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hinterland Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hipster Whale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hitcents ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Home Entertainment Suppliers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Home Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hooded Horse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| I-Jet Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IEntertainment Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IP E-Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iam8bit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iceberg Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iceflake Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Idea Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| inXile Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Incentive Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IndiePub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Infinity Plus Two ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Infinity Ward ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Information Global Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inti Creates ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Irem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iron Galaxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Irrational Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JAST USA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jagex ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jaleco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JoWooD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jorudan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joymax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Junebud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| K2 Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KOG Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaga Create ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kakao Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kalypso Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaos Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kemco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kepler Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kingsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kiro'o Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Klei Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Koei Tecmo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kojima Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Koramgame ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krisalis Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kru Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kunst-Stoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kure Software Koubou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuro Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kylotonn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LK Avalon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lankhor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Larian Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leti Arts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Level Up! Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LightSpeed Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lighthouse Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Limited Run Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lock 'n Load Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Locomotive Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lolapps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Longbow Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loriciel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luminous Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lyto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacPlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MachineGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magic Bytes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magical Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magnussoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Majesco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MangaGamer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mango Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marvel Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mattel Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mattel163 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maximum Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Rings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mega Enterprise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mentez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroIllusions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroProse ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microdeal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Might and Delight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miniclip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mirage Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mobile21 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mojang Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Monkeystone Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motorsport Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motown Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mytona ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NAPS team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NDOORS Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NGDEV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NTDEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nacon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Namco ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Natsume ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nazca Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetherRealm Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| New World Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nexon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nexton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ngmoco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nicalis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nichibutsu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nightdive Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NimbleBit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ninja Theory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nippon Ichi Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nival ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| No More Robots ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NovaLogic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Now Production ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ntreev Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OGPlanet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OneBigGame ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open World Press ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Openmaru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Outright Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pack-In-Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Palace Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paradigm Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pathea Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pearl Abyss ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piko Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plaion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlayAround ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlayFirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlaySide Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playism ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playlogic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playworks Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plinga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plug In Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pocketpair ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poisoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PopTop Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portalarium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Portkey Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prism Leisure Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pulltop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Puppet Combo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Q Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quantum Quality Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quicksilva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qureate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| R2Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radical Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rainbow Arts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rainbow Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raw Fury ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Realtime Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Candle Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Orb Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redbana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redboss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reflexive Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Renegade Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ripcord Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rising Star Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Riverhillsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocksteady Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Romero Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Runic Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETA Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SN Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SNK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sacnoth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sakevisual ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanctuary Woods ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sandfall Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sanritsu Denki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Savvy Games Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shanda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Dreams Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sir-Tech ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Skip Ltd. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slitherine Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smilegate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smilesoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smule ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snowblind Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Soft-World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softgarage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sol Press ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sony Imagesoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SouthPeak Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spectrum HoloByte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Splash Damage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Union ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starbreeze Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stardock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Starpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Storm8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strategic Studies Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Streum On Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Studio Élan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suba Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sulake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Rare Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supersoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Suzy Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Syn Sophia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Synergy Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TDK Mediactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TT Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TalonSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tango Gameworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tapulous ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tate Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team17 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Techland ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Technical Group Laboratory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tecmo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telecomsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telltale Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tengen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tequila Works ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teyon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Adventure Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Pokémon Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Thin Chen Enterprise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thinking Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Three-Sixty Pacific ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Throwback Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tigervision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tilting Point ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Time Warner Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tinyBuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TinyCo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Titus Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tokyo RPG Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tommo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tonkin House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TopWare Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Torus Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tradewest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Travian Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Treco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tree Men Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Treyarch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tri Synergy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tribute Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triumph Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tru Blu Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tsunami Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turn 10 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Turtle Rock Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Type-Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UFO Interactive Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UTV Ignition Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UTV Indiagames ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Byte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultimate Play the Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ultra Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universomo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Valcon Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Valhalla Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vavel Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vektor Grafix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Venom Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Versus Evil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victor Interactive Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vigil Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vivendi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wadjet Eye Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wales Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WayForward ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Webzen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wemade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wisdom Tree | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| XOR Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XS Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xbox Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Xonox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xseed Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YNK Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YNK Korea ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yacht Club Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yodo1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yojigen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yoozoo Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yostar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yullaby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yutaka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZeniMax Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZeniMax Online Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zenobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoo Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zushi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZyX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zynga ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Animation Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Budcat Creations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luxoflux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neversoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RedOctane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shaba Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toys for Bob ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 24SevenOffice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ActiveCampaign ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Acumatica ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amdocs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Asset Panda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BEA Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bazaarvoice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BigMachines ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blackbaud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Certinia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chordiant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cirrus Insight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comarch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Comm100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Concursive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Consona Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Convio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coupa ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Entellium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freshworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Goverlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Help Scout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hiver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HoneyBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IFS AB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ingenta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jacada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kana Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kayako ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kounta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kraken Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Logo Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Medallia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mind CTI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NationBuilder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nsite Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenText ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pegasystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pipedrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RW3 Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ramco Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Really Simple Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSA Global Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Salesbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ServiceTitan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Snapforce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SplendidCRM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SuperOffice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sword Ciboodle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SysAid Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TradeGecko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unica Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UserVoice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vantive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WORKetc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yonyou ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zeta Global ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoho ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| 7shifts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atoss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BambooHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Beamery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClickSoftware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Darwinbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dayforce ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EnterpriseAlumni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HiBob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Humu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jobvite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Learn.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEC Software Solutions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neogov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OrangeHRM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paylocity ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Perceptyx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Recruitee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Taleo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 20th Century Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The 3DO Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 7th Level ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aackosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aardvark Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Active Gaming Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adventure Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akabeisoft2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALcot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AlphaDream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alligata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alten8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Laser Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Video Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amplitude Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Antic Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aquaplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arcen Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arsys Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artdink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artic Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arxel Tribe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ascaron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asmik Corporation of America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atlantis Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Attic Entertainment Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Auran Development ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aventuras AD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBC Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beach Bum Ltd. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beagle Bros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bergsala Lightweight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berkeley Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Fish Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Five Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bubble Bus Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BudgeCo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bullet-Proof Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| California Pacific Computer Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canal+ Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casady & Greene ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cases Computer Simulations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChessBase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cinemax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cinemaware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloud Imperium Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Club Kidsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Coktel Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Color Dreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Commercial Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compile Heart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cosmi Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cronosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crytek ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CTW Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cybersoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DarXabre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datamost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datam Polystar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Becker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data East ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Davilex Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Davka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daybreak Game Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Delphine Software International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Chocolate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Fantasia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dinosaur Polo Club ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Discis Knowledge Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Domark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Don't Nod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DreadXP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DreamWorks Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edu-Ware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Elektrik Keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eolith ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ERE Informatique ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eushully ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fantasy Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| First Star Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Finji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fishtank Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flair Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Focus Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FormGen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Fourth Dimension ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| French Bread ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Full on Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G.rev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| G5 Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GameHouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gargoyle Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| General Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gebelli Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global VR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GN Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gogii Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grandslam Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Great Wave Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gremlin Industries ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grolier Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Groove Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GSC World Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GT Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heureka-Klett ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hewson Consultants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Human Engineered Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HummingBirdSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ICOM Simulations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Illusion Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Imageepoch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Impressions Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Incredible Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Innerprise Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interactive Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interceptor Micros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jester Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kadokawa Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kalisto Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kee Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ketchapp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kogado Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kwalee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legacy Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legendo Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legend Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lego Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leland Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linux Game Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LJN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Llamasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Logotron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lump of Sugar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mr Chip Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mandarin Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mastertronic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Max Design ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MC Lothlorien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Med Systems Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Megatech Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Melbourne House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meldac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metro3D, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metropolis Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MGM Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microforum International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microcabin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micrografx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mikro-Gen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MileStone Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Millennium Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minori ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mitchell Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mode 7 Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Modus Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monte Cristo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moonstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motown Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mountain King Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MTV Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mud Duck Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Muse Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MumboJumbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naxat Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neko Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netbabyworld ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netdragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NewKidCo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nihon Falcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nitroplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novagen Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nordcurrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nutting Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ocean State Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oculus Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odin Computer Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ongakukan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Opera Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orion Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Out of the Park Developments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OziSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pacific Novelty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panesian Taiwan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panther Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Penguin Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pentavision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Software Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Petroglyph Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PF.Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phantagram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piranha Bytes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piranha Interactive Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piranha Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PikPok ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polyhedra Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PopCap Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Presto Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrincessSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Private Division ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Programma International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psikyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psytronik Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Purple Moon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quest Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuinRose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rabbit Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rainbird Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ravensburger Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raw Thrills ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Ant Enterprises ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Rat Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Storm Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Regista ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reLINE Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Renovation Products ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Richard Shepherd Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romtech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rovio Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Saga Planets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sammy Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seibu Kaihatsu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serenity Forge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seven45 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SFB Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sherston Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Beach Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simon & Schuster Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simulations Canada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sirius Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOFEL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softdisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SoftKey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softek International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Software 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spectral Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spil Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StickyLock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sting Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stormfront Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Studio e.go! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunflowers Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunrise Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sydney Development Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Fighter Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Synapse Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SystemSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System Sacom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tamsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Technology and Entertainment Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Technosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TecMagik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telenet Japan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thalion Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The9 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thorn EMI Computer Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiertex Design Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timeworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toaplan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topologika ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topo Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Towa Chiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triangle Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trilobyte Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tynesoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UEP Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ultrasoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UserJoy Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vectorbeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vic Tokai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virgin Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virgin Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visco Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Vision Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vortex Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walnut Creek CDROM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webfoot Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WildTangent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windham Classics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WizardWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wolf Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yogscast Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuke's ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZAPiT Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zeppelin Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zigurat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZiMAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zuxxez Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 0verflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1-Up Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 38 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 42 Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 4A Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 5th Cell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 989 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ACE Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alfa System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anino ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ankama ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Appy Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aquria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arcane Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arkedo Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arkadium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArtePiazza ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artificial Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arzest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asobo Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atelier 801 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avalanche Studios Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bandai Namco Forge Digitals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bauhaus Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bend Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Big Blue Bubble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Finish Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Bitmap Brothers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bits Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bizarre Creations ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Black Forest Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Rock Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blitz Games Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bloober Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bluepoint Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blue Fang Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bluehole Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boss Fight Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boss Key Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BreakAway Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bugbear Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bullfrog Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Camelot Software Planning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chair Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chunsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clap Hanz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Climax Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cohort Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compulsion Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Com2uS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Com2uS Holdings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crafts & Meister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crawfish Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creat Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Croteam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crea-Tech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyan Worlds ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CyberConnect2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cyberlore Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cygames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Danger Close Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deadline Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Demiurge Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dhruva Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Die Gute Fabrik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Eclipse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Don Bluth Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr. Panda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Digital Illusions ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EA Gothenburg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Salt Lake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EA Tiburon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eagle Dynamics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eat Sleep Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Egosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eden Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ensemble Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Epicenter Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Étranges Libellules ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eugen Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eurocom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Evolution Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eyedentity Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FASA Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Felistella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fenris Creations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firefly Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Firesprite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flagship Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flying Wild Hog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foundation 9 Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frogwares ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frozenbyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fun Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Futuremark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ganbarion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Good-Feel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Granzella ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Griptonite Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guerrilla Cambridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gunfire Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Halfbrick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hanaho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| h.a.n.d. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harmonix Music Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hazelight Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Headstrong Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hello Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HexaDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Impact Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hothead Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Housemarque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Human Head Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyperion Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ice-Pick Lodge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ILCA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Idol Minds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Incognito Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| indieszero ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Innerloop Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Insomniac Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ion Storm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Iron Lore Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jackbox Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jam City ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Japan Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Javaground ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JOY Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JV Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kairosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keen Software House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kesmai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiloo Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kongzhong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krome Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuju Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kunos Simulazioni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kush Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuma Reality Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Left Field Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lesta Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lift London ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Limbic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lionhead Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Liquid Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Little Green Men Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| London Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Love-de-Lic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luma Arcade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magenta Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Masthead Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matrix Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mean Hamster Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Media Molecule ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Media.Vision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mediatonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MegaZebra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mercury Steam ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Casual Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Millennium Kitchen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mimimi Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minakuchi Engineering ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mistwalker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moonton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moon Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Motion Twin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motive Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mythic Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nadeo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Namco Tales Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NanaOn-Sha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nanobit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NaturalMotion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naughty Dog ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| NetDevil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New World Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Next Level Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Niantic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nibris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Night School Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nikita Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimble Giant Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ninjabee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nintendo Cube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nintendo Software Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nordeus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novarama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nude Maker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NuFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oddworld Inhabitants ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omega Force ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OtherSide Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Outfit7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Outrage Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Overkill Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oxygen Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Page 44 Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| People Can Fly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Project Sora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Purple Lamp Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Project Soul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parallax Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pandemic Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pendulo Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pipeworks Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piranha Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pivotal Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pixel Federation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playdom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlayStation Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PlatinumGames ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Polyphony Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Press Play ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psyonix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PUBG Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Punch Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pyro Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Q-Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quantic Dream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RDI Video Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ready at Dawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reality Pump Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Realtime Worlds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rebel Wolves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RedLynx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Thread Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reto-Moto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Retro Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robomodo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robinson Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Running with Scissors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Saber Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sandlot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanzaru Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| San Diego Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Santa Monica Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Studio Liverpool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sherman3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shiro Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shin'en Multimedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Knights ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simtex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SkyBox Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slant Six Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Snapshot Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slightly Mad Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slipgate Ironworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMG Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smoking Gun Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sobee Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sora Ltd. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spellbound Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stainless Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stainless Steel Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stoic Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strawdog Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Straylight Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Streamline Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sucker Punch Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sumo Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supermassive Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Supergiant Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SuperVillain Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Survios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Studio Wildcard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Swordfish Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Swingin' Ape Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StormRegion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sunstorm Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TaleWorlds Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T&E Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tantalus Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team Asobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Team Bondi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Team Ico ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Team Ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Team Soho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ten Square Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terminal Reality ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tetris Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thatgamecompany ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Farm 51 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tilted Mill Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TimeGate Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toca Boca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ToeJam & Earl Productions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Too Kyo Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Torpex Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transmission Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tri-Ace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tri-Crescendo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trion Worlds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Two Point Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Two Tribes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Typhoon Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Undead Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| United Front Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| United Game Artists ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vanillaware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vanpool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Velan Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VG Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vicarious Visions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virtual Heroes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visceral Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wahoo Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warhorse Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wicked Workshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wideload Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wolfire Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World Forge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XPEC Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yager Development ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zipper Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zombie Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZootFly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3i Infotech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| abas Software AG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BatchMaster Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cegid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ciright Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deacom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deltek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Epicor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Erply ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glovia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greentree International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HashMicro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inductive Automation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeeves Information Systems AB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noguska ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Systems Accounting Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Planet Soho ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plex Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pronto Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QAD Inc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quintiq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sescoi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tally Solutions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TechnologyOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TradeCard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transtek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unit4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walker Interactive Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wherefour ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xentral ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Powerflasher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SlickEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xojo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Watcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LispWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aptana ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Morfik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zend Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ark Multimedia Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atarisoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Award Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Banner Blue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BaseTwo Development ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beau Jolly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| California Dreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hi-Tech Expressions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Central Point Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Applications Unlimited ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Concept Omega ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Developmental Learning Materials ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Marketing Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| France Image Logiciel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Free Spirit Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FriendlySoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Funtastic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kixx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gamestar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hayden Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iber Soft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interceptor Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Microcomputer Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interstel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Iron Byte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keypunch Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kyodai Software Marketing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lone Star Micro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merit Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroStyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microplay Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Monarch Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Multisoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neocom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Number One Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Optyk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orion Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC Globe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PKWARE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peter Norton Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Promark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quarterdeck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ReadySoft Incorporated ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scandinavian PC Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seetrax CAE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sharedata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simulmondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Softsmith Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Software Marketing Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Synsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TEGL Systems Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThoughtWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thunder Mountain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Titanium Seal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tomahawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unison World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wendin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windmill Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wiz Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xanaro Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 21st Century Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCEL Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anco Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Books That Work ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Byte Size Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cinnabar Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dongleware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EPT Educational Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erbe Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GST Computer Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GeoWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Inset Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MCM Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroLeague ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Companion Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPRY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smith Micro Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sound Source Unlimited ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tradewind Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vblank Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Viacom New Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WordFinder Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abracadata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abraxas Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ActionSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alpha Logic Business Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Educational Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artworx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avant-Garde Creations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Backstreet Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baen Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bantam Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baudville ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berserker Works ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Chip Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brainpower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CE Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cavalier Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compu-Teach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Continental Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creative Computing Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crystalware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Trek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Destiny Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Didatech Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynacomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Earthware Computer Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Courseware Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gentry Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gessler Educational Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| H.A.L. Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hartley Courseware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Innovative Design Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krell Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laureate Learning Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leisure Genius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micro Fun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micro Learningware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miles Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MindPlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neosoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odesta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omega Microware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omega Software Products ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pelican Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phoenix Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piccadilly Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pinpoint Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prism Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RenoSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roklan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STI Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Salty Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scarborough Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sentient Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Valley Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sof/Sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Southwestern Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Speakeasy Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Springboard Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turning Point Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turnkey Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| U.S.A. Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unicorn Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| United Software of America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utilico Microware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ventura Educational Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Versa Computing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virginia Real Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agatsuma Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skybound Game Studios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bit Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marigul Management ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paramount Digital Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tokyo Laboratory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compiere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OTRS AG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yodlee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zammad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SuccessFactors ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Argus Press Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Midway Studios – Newcastle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aonix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gemini Marketing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Melody Hall Publishing Corp. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ram-Tek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Codeanywhere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 16 Blitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geoff. Brayford & Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smash16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Philips Interactive Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boone Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Focus Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highlands Computer Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| L & S Computerware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MarshWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micro Magic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microcomputer Workshops Courseware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micrograms Publishing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micromax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mind Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Queue, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ritam Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Riverbank Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Strategic Games Publications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victoria Learning Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WINGS for Learning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GT Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GiliSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reed Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Argon Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 2K (counts said heisenbug, now npe), Acclaim Entertainment (counts said heisenbug, now leak), Acquire (counts said npe, now heisenbug), Atari (counts said race, now npe), Capstone Software (counts said leak, now heisenbug), Centuri (counts said leak, now heisenbug), Destineer (counts said leak, now heisenbug), Devolver Digital (counts said heisenbug, now leak), Fictions (counts said leak, now heisenbug), Gravity (counts said leak, now heisenbug), Imagic (counts said off-by-one, now race), Imagineer (counts said leak, now heisenbug), Intelligent Systems (counts said npe, now race), Key (counts said off-by-one, now race), Means (counts said off-by-one, now heisenbug), Midway Games (counts said heisenbug, now leak), Monolith Productions (counts said npe, now race), Noise (counts said npe, now heisenbug), Overflow (counts said leak, now heisenbug), Prototype (counts said npe, now heisenbug), SIMS (counts said leak, now heisenbug), Scopely (counts said npe, now race), Spiders (counts said leak, now heisenbug), Success (counts said npe, now heisenbug), Take-Two Interactive (counts said race, now npe), U.S. Games (counts said leak, now heisenbug), Valve (counts said leak, now off-by-one), Varie (counts said npe, now heisenbug), Zoom (counts said leak, now heisenbug), Salesforce (counts said race, now off-by-one), Sierra Entertainment (counts said heisenbug, now leak), Act! (counts said npe, now race), Infor (counts said heisenbug, now leak), Qualified (counts said leak, now heisenbug), Factorial (counts said npe, now heisenbug), Workday (counts said heisenbug, now npe), Affect (counts said npe, now heisenbug), Âge (counts said npe, now heisenbug), Compile (counts said npe, now heisenbug), Eighting (counts said leak, now heisenbug), Softmax (counts said leak, now heisenbug), KID (counts said leak, now heisenbug), Origin Systems (counts said npe, now race), Quality Software (counts said leak, now heisenbug), Software Projects (counts said npe, now heisenbug), Tactics (counts said leak, now heisenbug), Technōs Japan (counts said leak, now heisenbug), VisiCorp (counts said leak, now heisenbug), WARP (counts said leak, now heisenbug), Ancient (counts said leak, now heisenbug), Best Way (counts said leak, now heisenbug), Engine Software (counts said leak, now heisenbug), Epics (counts said leak, now heisenbug), Milestone (counts said leak, now heisenbug), The Initiative (counts said npe, now heisenbug), Adobe (counts said race, now off-by-one), JetBrains (counts said heisenbug, now npe), Adventions (counts said leak, now heisenbug), Computer Associates International (counts said heisenbug, now leak), Learning Technologies (counts said leak, now heisenbug), SCO (counts said heisenbug, now leak), Software Simulations (counts said leak, now heisenbug), Velocity (counts said leak, now heisenbug), Progress Software (counts said npe, now race), Generic Software (counts said npe, now heisenbug), Professional Software (counts said leak, now heisenbug), Software Productions (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## software-company
_Name a company known mainly for its software_

Works on my machine:
- [ ] Psygnosis
- [ ] MicroProse
- [ ] Devolver Digital
- [ ] id Software
- [ ] Siebel Systems
- [ ] PeopleSoft
- [ ] Sierra Entertainment
- [ ] Infocom
- [ ] Borland
- [ ] Lotus Development
- [ ] Lotus
- [ ] other: 

Bit Flip:
- [ ] Wisdom Tree
- [ ] Ultimate Play the Game
- [ ] Thinking Rabbit
- [ ] Animation Magic
- [ ] Luxoflux
- [ ] Vantive
- [ ] Beagle Bros
- [ ] VisiCorp
- [ ] Walnut Creek CDROM
- [ ] Llamasoft
- [ ] Quarterdeck
- [ ] Wendin
- [ ] TEGL Systems Corporation
- [ ] TEGL Systems
- [ ] BudgeCo
- [ ] Silmarils
- [ ] Beagle Bros.
- [ ] The Software Link
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 1 |
| filter | done | 439 |
| compare | done | 0 |
| escalate | done | 81 |
| merge | done | 56 |
| aliases | done | 325 |
| recall | failed | 39 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## software-company
_Name a company known mainly for its software_

Works on my machine:
- [ ] Psygnosis
- [ ] MicroProse
- [ ] Devolver Digital
- [ ] id Software
- [ ] Siebel Systems
- [ ] PeopleSoft
- [ ] Sierra Entertainment
- [ ] Infocom
- [ ] Borland
- [ ] Lotus Development
- [ ] Lotus
- [ ] other: 

Bit Flip:
- [ ] Wisdom Tree
- [ ] Ultimate Play the Game
- [ ] Thinking Rabbit
- [ ] Animation Magic
- [ ] Luxoflux
- [ ] Vantive
- [ ] Beagle Bros
- [ ] VisiCorp
- [ ] Walnut Creek CDROM
- [ ] Llamasoft
- [ ] Quarterdeck
- [ ] Wendin
- [ ] TEGL Systems Corporation
- [ ] TEGL Systems
- [ ] BudgeCo
- [ ] Silmarils
- [ ] Beagle Bros.
- [ ] The Software Link
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 1 |
| filter | done | 439 |
| compare | done | 0 |
| escalate | done | 81 |
| merge | done | 56 |
| aliases | done | 325 |
| recall | failed | 22 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## software-company
_Name a company known mainly for its software_

Works on my machine:
- [ ] Psygnosis
- [ ] MicroProse
- [ ] Devolver Digital
- [ ] id Software
- [ ] Siebel Systems
- [ ] PeopleSoft
- [ ] Sierra Entertainment
- [ ] Infocom
- [ ] Borland
- [ ] Lotus Development
- [ ] Lotus
- [ ] other: 

Bit Flip:
- [ ] Wisdom Tree
- [ ] Ultimate Play the Game
- [ ] Thinking Rabbit
- [ ] Animation Magic
- [ ] Luxoflux
- [ ] Vantive
- [ ] Beagle Bros
- [ ] VisiCorp
- [ ] Walnut Creek CDROM
- [ ] Llamasoft
- [ ] Quarterdeck
- [ ] Wendin
- [ ] TEGL Systems Corporation
- [ ] TEGL Systems
- [ ] BudgeCo
- [ ] Silmarils
- [ ] Beagle Bros.
- [ ] The Software Link
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 1 |
| filter | done | 439 |
| compare | done | 0 |
| escalate | done | 81 |
| merge | done | 56 |
| aliases | done | 325 |
| recall | failed | 15 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 12:35 UTC (Sonnet; its 2 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (65): Argus Press Software, Avast, Kaspersky, Nuance Communications, Ashton-Tate, MicroPro International, Software Publishing Corporation, XTree Company, Roxio, Macromedia, Quark, Aldus, Snowflake, Splunk, Informatica, Sybase, Informix, Veritas Software, Citrix, Palantir, Tableau Software, MongoDB, BMC Software, Cognos, Business Objects, TIBCO Software, MicroStrategy, Teradata, Great Plains Software, GitLab, Docker, Inc., HashiCorp, Postman, Sublime HQ, Metrowerks, Rational Software, Embarcadero Technologies, Digitalk, Lattice, Inc., Absoft, Green Hills Software, Parasoft, Zortech, Perforce, Sonatype, Telerik, ActiveState, Wind River, Be Inc., Mandriva, MontaVista, Lynx Software Technologies, Mentor Graphics, Enea, Express Logic, Accelerated Technology, Integrated Systems Inc., Cygnus Solutions, Turbolinux, Slackware Linux, Inc., MySQL AB, Sleepycat Software, Trolltech, Magnetic Scrolls, Papyrus Design Group.
- Folded into an existing answer as an alias (1): Digital Research Europe -> Digital Research.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-company.md: 4.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:20 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Synopsys.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/software-company.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: UserVoice (A feedback/customer-support SaaS online service, known as a hosted service rather than shipped software; a CRM-category entry.).

## Pipeline report

Generated 2026-12-25 12:39 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/software-company.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 2 aliases claimed by two candidates were kept on one only: Eidos (of Eidos-Montréal, kept by Eidos Interactive); ZeniMax (of ZeniMax Online Studios, kept by ZeniMax Media)
- Bit Flip / Works on my machine are PRELIMINARY (Wisdom Tree; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 2834, pass B kept 2810 of 4586 harvested lines |
| obvious coverage | PASS | 39/39 obvious answers accepted; skipped: Square Enix (its names match 2 different answers); Bandai Namco (its names match 2 different answers) |
| head recall | PASS | head 71/74 well-known probe answers playable (96%, bar 80% for claude-sonnet-5-5); all depths 158/158 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/software-company-probe.md) |
| link coverage | PASS | 866/1971 answers have an article (866 found now) (44%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 1971 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | WARN | game-company: 1274/1971 (65%) already score there, e.g. activision, blizzard entertainment, capcom, electronic arts, epic games (a near-duplicate day: keep it only as a deliberate narrower or sibling category) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 12 | 12 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 41 | 41 |
| Memory leak | 119 | 119 |
| Race condition | 334 | 334 |
| Heisenbug | 1464 | 1464 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

Source gaps (report only, adopting a source is the owner's call): 10 listed answers the bank lacks; 8 proposed sources exist (design/source-audit/software-company.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Wisdom Tree**: oddity: It published Super 3D Noah's Ark, an unlicensed SNES game built on the Wolfenstein 3D engine whose cartridge needs an official game plugged into its top to run.
- **Works on my machine: none**: No candidate is clearly typed with a grin and quippable without also being a sincere or knowledge-showing answer.

Contenders:

- Bit Flip: Imagine Software: cautionary: Its 1984 financial collapse was caught on camera by a BBC crew filming the documentary series Commercial Breaks, while its hyped 'megagames' such as Bandersnatch went unreleased.
- Bit Flip: 38 Studios: cautionary: Founded by baseball pitcher Curt Schilling, it went bankrupt in 2012 after receiving a $75 million loan guarantee from Rhode Island, having shipped only Kingdoms of Amalur: Reckoning.
- Works on my machine: McAfee: A player might type it with a grin over its hard-to-remove reputation and its notorious founder, though many would also give it sincerely.
- Works on my machine: SCO: A Linux-savvy player might type it to quip that it was known more for lawsuits than software, though getting the joke takes field knowledge.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## software-company
_Name a company known mainly for its software_

Works on my machine:
- [ ] Psygnosis
- [ ] MicroProse
- [ ] Devolver Digital
- [ ] id Software
- [ ] Siebel Systems
- [ ] PeopleSoft
- [ ] Sierra Entertainment
- [ ] Infocom
- [ ] Borland
- [ ] Lotus Development
- [ ] Lotus
- [ ] other: 

Bit Flip:
- [ ] Wisdom Tree
- [ ] Ultimate Play the Game
- [ ] Thinking Rabbit
- [ ] Animation Magic
- [ ] Luxoflux
- [ ] Vantive
- [ ] Beagle Bros
- [ ] VisiCorp
- [ ] Walnut Creek CDROM
- [ ] Llamasoft
- [ ] Quarterdeck
- [ ] Wendin
- [ ] TEGL Systems Corporation
- [ ] TEGL Systems
- [ ] BudgeCo
- [ ] Silmarils
- [ ] Beagle Bros.
- [ ] The Software Link
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 1 |
| filter | done | 439 |
| compare | done | 0 |
| escalate | done | 81 |
| merge | done | 56 |
| aliases | done | 193 |
| recall | done | 16 |
| links | done | 1 |
| precision | done | 7 |
| search | done | 4 |
| report | running |  |

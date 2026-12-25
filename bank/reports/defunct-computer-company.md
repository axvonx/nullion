# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: computer, processor, disk drive, graphics.

## defunct-computer-company

528 candidates; 390 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| NeXT | 29 | 811 | 7257 | 1.00 | off-by-one | counts | off-by-one | — |
| Symbolics ⚠ counts said off-by-one | 7 | 1567 | 3999 | 0.97 | race | judge (override) | race | — |
| Convergent Technologies ⚠ counts said off-by-one | 1 | 704 | 17702 | 0.90 | race | judge (override) | race | — |
| Power Computing Corporation ⚠ counts said npe | 2 | 137 | 401 | 0.73 | race | judge (override) | race | — |
| Reveal Computer Products ⚠ counts said npe | 0 | 217 | 12617 | 0.73 | heisenbug | judge (override) | heisenbug | — |
| Intrinsity ⚠ counts said npe | 0 | 146 | 3656 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| Xilinx | 3 | 23 | 364 | 0.66 | npe | counts | leak | — |
| Data General | 1 | 37 | 1564 | 0.65 | npe | counts | npe | — |
| Concurrent Computer Corporation ⚠ counts said npe | 1 | 154 | 98 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| MITS | 0 | 222 | 387 | 0.60 | npe | counts | leak | — |
| Pyramid Technology ⚠ counts said npe | 0 | 105 | 783 | 0.58 | race | judge (override) | race | — |
| Radius Inc. ⚠ counts said npe | 0 | 85 | 955 | 0.58 | race | judge (override) | race | — |
| Vector Graphic ⚠ counts said npe | 0 | 273 | 191 | 0.58 | race | judge (override) | race | — |
| Crystal Semiconductor ⚠ counts said npe | 0 | 128 | 480 | 0.57 | race | judge (override) | race | — |
| Stream Processors, Inc. ⚠ counts said leak | 1 | 148 | 28 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Metaphor Computer Systems ⚠ counts said leak | 0 | 160 | 213 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Cipher Data Products ⚠ counts said leak | 0 | 109 | 223 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Compellent Technologies | 0 | 9 | 836 | 0.44 | leak | counts | race | — |
| Pillar Data Systems | 0 | 19 | 247 | 0.43 | leak | counts | race | — |
| Cray | 0 | 40 | 83 | 0.43 | leak | counts | npe | — |
| Grid Systems | 0 | 34 | 73 | 0.41 | leak | counts | race | — |
| Altera | 2 | 4 | 23 | 0.40 | leak | counts | leak | — |
| Compaq | 3 | 7 | 4 | 0.40 | off-by-one | judge | off-by-one | — |
| Processor Technology | 1 | 17 | 14 | 0.40 | leak | counts | race | — |
| Computer Automation ⚠ counts said leak | 0 | 50 | 30 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Quadrics ⚠ counts said leak | 0 | 33 | 46 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Individual Computers ⚠ counts said leak | 0 | 19 | 62 | 0.37 | heisenbug | judge (override) | heisenbug | — |
| Amdahl Corporation | 0 | 23 | 46 | 0.37 | leak | counts | race | — |
| Micronics | 0 | 19 | 57 | 0.37 | leak | counts | race | — |
| Sequent Computer Systems ⚠ counts said leak | 0 | 12 | 87 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Motion Computing ⚠ counts said leak | 0 | 34 | 16 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| Silicon Graphics | 2 | 7 | 2 | 0.33 | npe | judge | npe | — |
| Freescale Semiconductor | 3 | 2 | 3 | 0.33 | leak | judge | leak | — |
| Trident Microsystems | 0 | 12 | 16 | 0.28 | race | counts | race | — |
| Four-Phase Systems | 0 | 5 | 45 | 0.28 | race | counts | heisenbug | — |
| Convex Computer | 0 | 17 | 8 | 0.28 | race | counts | heisenbug | — |
| Atmel | 2 | 2 | 2 | 0.27 | race | judge | race | — |
| Percom | 0 | 51 | 1 | 0.27 | race | counts | heisenbug | — |
| Datapoint | 0 | 1 | 113 | 0.26 | race | counts | race | — |
| Vector General | 0 | 3 | 43 | 0.25 | race | counts | heisenbug | — |
| Leading Edge Products | 0 | 3 | 39 | 0.25 | race | counts | leak | — |
| Tabula, Inc. | 0 | 4 | 24 | 0.24 | race | counts | heisenbug | — |
| SynOptics | 0 | 3 | 26 | 0.23 | race | counts | heisenbug | — |
| Datacube Inc. | 0 | 7 | 8 | 0.23 | heisenbug | judge | heisenbug | — |
| Movidius | 0 | 6 | 9 | 0.22 | race | judge | race | — |
| Violin Memory | 0 | 9 | 5 | 0.22 | race | judge | race | — |
| Ferranti | 1 | 5 | 0 | 0.21 | race | judge | race | — |
| BusLogic | 3 | 0 | 0 | 0.20 | race | judge | race | — |
| Leap Motion | 0 | 6 | 5 | 0.20 | race | judge | race | — |
| General Automation | 0 | 2 | 17 | 0.20 | heisenbug | counts | heisenbug | — |
| Hercules Computer Technology | 0 | 4 | 8 | 0.20 | race | judge | race | — |
| MasPar | 0 | 13 | 1 | 0.19 | heisenbug | counts | heisenbug | — |
| Microdata Corporation | 0 | 2 | 15 | 0.19 | heisenbug | counts | race | — |
| Visual Technology, Inc. | 0 | 4 | 7 | 0.19 | heisenbug | judge | heisenbug | — |
| Multiflow | 0 | 2 | 14 | 0.19 | heisenbug | counts | heisenbug | — |
| System Industries | 0 | 2 | 12 | 0.18 | heisenbug | counts | heisenbug | — |
| Exabyte Corporation ⚠ counts said heisenbug | 0 | 1 | 21 | 0.18 | leak | judge (override) | leak | — |
| Network Computing Devices | 0 | 4 | 5 | 0.18 | race | judge | race | — |
| Tilera | 0 | 4 | 4 | 0.17 | heisenbug | judge | heisenbug | — |
| Cobalt Networks | 0 | 1 | 16 | 0.17 | heisenbug | counts | race | — |
| Transmeta | 1 | 2 | 0 | 0.17 | race | judge | race | — |
| Plexus Computers | 0 | 2 | 7 | 0.16 | heisenbug | judge | heisenbug | — |
| NCUBE | 0 | 5 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| Adaptec | 2 | 0 | 0 | 0.16 | leak | judge | leak | — |
| OPTi | 0 | 1 | 11 | 0.15 | heisenbug | counts | race | — |
| Cavium | 1 | 0 | 2 | 0.15 | race | judge | race | — |
| Encore Computer | 0 | 2 | 5 | 0.15 | race | judge | race | — |
| M-Systems | 0 | 1 | 9 | 0.15 | race | judge | race | — |
| Rendition | 0 | 0 | 24 | 0.14 | heisenbug | counts | race | — |
| MoSys | 0 | 0 | 23 | 0.14 | heisenbug | counts | race | — |
| Advanced Gravis | 1 | 1 | 0 | 0.14 | race | judge | race | — |
| VLSI Technology | 0 | 2 | 4 | 0.14 | race | judge | race | — |
| Modcomp | 0 | 8 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Iomega | 1 | 0 | 1 | 0.13 | leak | judge | leak | — |
| Mohawk Data Sciences | 1 | 0 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Decision Data | 0 | 1 | 6 | 0.13 | heisenbug | judge | heisenbug | — |
| Trilogy Systems | 0 | 4 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Future Domain | 0 | 1 | 5 | 0.12 | race | judge | race | — |
| STec | 0 | 2 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| C-Cube | 0 | 2 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Commodore | 0 | 3 | 1 | 0.12 | off-by-one | judge | off-by-one | — |
| Prime Computer | 0 | 3 | 1 | 0.12 | npe | judge | npe | — |
| Mountain Computer | 0 | 3 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Gandalf Technologies | 0 | 0 | 12 | 0.12 | heisenbug | counts | heisenbug | — |
| Paradise Systems | 0 | 1 | 4 | 0.11 | race | judge | race | — |
| Thinking Machines Corporation | 0 | 0 | 11 | 0.11 | heisenbug | counts | heisenbug | — |
| Nixdorf Computer | 0 | 5 | 0 | 0.11 | race | judge | race | — |
| Sperry Corporation | 0 | 5 | 0 | 0.11 | race | judge | race | — |
| Emulex | 1 | 0 | 0 | 0.10 | leak | judge | leak | — |
| Cyrix | 1 | 0 | 0 | 0.10 | womm | pin | npe | — |
| Brooktree | 1 | 0 | 0 | 0.10 | race | judge | race | — |
| EZchip Semiconductor | 1 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Intégral Peripherals | 1 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Symbios Logic | 1 | 0 | 0 | 0.10 | race | judge | race | — |
| Mylex | 1 | 0 | 0 | 0.10 | race | judge | race | — |
| Real3D | 0 | 0 | 8 | 0.10 | heisenbug | judge | heisenbug | — |
| Orchid Technology | 0 | 2 | 1 | 0.10 | race | judge | race | — |
| Tandem Computers | 0 | 2 | 1 | 0.10 | leak | judge | leak | — |
| Inmos | 0 | 2 | 1 | 0.10 | womm | pin | race | — |
| Mouse Systems | 0 | 4 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Tandon Corporation | 0 | 0 | 7 | 0.09 | race | judge | race | — |
| Celerity Computing | 0 | 0 | 6 | 0.09 | heisenbug | judge | heisenbug | — |
| International Computers Limited | 0 | 3 | 0 | 0.08 | leak | judge | leak | — |
| Floating Point Systems | 0 | 0 | 5 | 0.08 | race | judge | race | — |
| Diablo Data Systems | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Ambric | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| North Star Computers | 0 | 0 | 4 | 0.07 | race | judge | race | — |
| Signetics | 0 | 0 | 4 | 0.07 | race | judge | race | — |
| General Instrument | 0 | 0 | 4 | 0.07 | heisenbug | judge | heisenbug | — |
| MOS Technology | 0 | 2 | 0 | 0.07 | race | judge | race | — |
| Regnecentralen | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Ridge Computers | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Compugraphic | 0 | 2 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Maxim Integrated | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| Mellanox Technologies | 0 | 0 | 2 | 0.05 | leak | judge | leak | — |
| Pensando Systems | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| Monolithic Memories | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| Varian Data Machines | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| Basic/Four | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| SiRF | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| Brocade Communications Systems | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Kendall Square Research | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Fairchild Semiconductor | 0 | 1 | 0 | 0.04 | npe | judge | npe | — |
| Alliant Computer Systems | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Heathkit | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| LSI Logic | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Media Vision | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Remington Rand | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Rodime | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Chumby | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ESL Incorporated | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| HAL Computer Systems | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Hifn | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Three Rivers Computer Corporation | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Ubicom | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Atheros Communications | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Digital Equipment Corporation | 0 | 0 | 1 | 0.03 | off-by-one | judge | off-by-one | — |
| Tundra Semiconductor | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Computervision | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Electrologica | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Quantex Microsystems | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Quantum Effect Devices | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Rise Technology | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Sycor | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Systime Computers | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Tangerine Computer Systems | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Distributed Processing Technology | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Exponential Technology | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Handspring, Inc. | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| InPhase Technologies | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Mindspeed Technologies | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Plus Development | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Cascade Communications | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Storage Dimensions | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Eyetech | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| 3Com ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Agere Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Applied Micro Circuits ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aquantia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Calxeda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cortina Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micrel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsemi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Myricom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| P.A. Semi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QLogic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Solarflare Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Standard Microsystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sun Microsystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Osborne Computer Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Apollo Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mostek ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AST Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Atari Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Burroughs Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Acorn Computers | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Kaypro ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sinclair Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Control Data Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chromatic Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SyQuest Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Conner Peripherals ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Micropolis Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Priam Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Everex Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Advanced Logic Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apricot Computers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CompuAdd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Maxtor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MiniScribe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Northgate Computer Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dragon Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Boca Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eagle Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3dfx Interactive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3Dlabs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3PAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Actel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ARK Logic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ad Lib ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ageia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alpha Microsystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Altos Computer Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amdek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| American Microsystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Appian Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArtX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Areal Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atasi Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aureal Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Auspex Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BFG Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bondwell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Caustic Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chips and Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Computer Consoles, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comtal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Corvus Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cromemco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cybiko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cydrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daisy Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dataproducts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datasaab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dolch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dysan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elektronorgtechnica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elliott Brothers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elxsi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Engineering Research Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ensoniq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EqualLogic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exar Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Excelan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Foonly | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Fortune Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fusion-io ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GEC Computers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Harris Computer Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hazeltine Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heurikon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMLAC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Icera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interdata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intertec Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kombinat Mikroelektronik Erfurt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Librascope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Linear Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MASSCOMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magnuson Computer Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meiko Scientific ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Memotech ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metheus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MiniStor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NBI Incorporated ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NexGen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Netezza ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetLogic Microsystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Newisys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Number Nine Visual Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oak Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ohio Scientific ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Onyx Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Otrona ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PMC-Sierra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pertec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Psystar Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qimonda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qume ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RMI Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ramtek Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rexon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ross Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STB Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sage Computer Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SandCraft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SeaMicro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Seattle Computer Products ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shiva Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shugart Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Slim Devices ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solbourne Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spectravideo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stardent Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StorageTek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Supertek Computers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Synertek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Syntrex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Systems Engineering Laboratories ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Technical Design Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tecmar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TeleVideo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tera Computer Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terak Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Truevision ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tseng Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tulip Computers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VEB Robotron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Viatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wang Laboratories ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Zeos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zenith Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Amiga Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Escom AG ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dallas Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cypress Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xircom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Xybernaut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Weitek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vitesse Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VoodooPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Philips Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oxford Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Powerventure Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vivante Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Volterra Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Votrax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wangco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whitechapel Computer Works ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WiQuest Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wicat Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wilocity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizcom Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xebec Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xetec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Z Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zebra Imaging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zeda Computers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zonbu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoran Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZyMOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APF Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Currah ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jupiter Cantab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kempston Micro Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miles Gordon Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Willow Peripherals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seeq Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATI Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Archive Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elonex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EMC Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Palm, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MPC Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Drobo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adage, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agámi Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alfaskop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ambra Computer Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ampro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anderson Jacobson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anelex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anobit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Applied Digital Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Applied Magnetics Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Applied Micro Circuits Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Appro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AuthenTec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Autonetics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Benson-Lehner Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BiiN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bipolar Integrated Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| British Tabulating Machine Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bunker Ramo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CARDCO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPT Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Calcomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canesta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Centronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Century Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Certance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cherrypal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Control Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer Memories, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Covox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DTK Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DayStar Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dot Hill Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ETA Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eckert–Mauchly Computer Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eldorado Electrodata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elephant Memory Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| English Electric ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Equinox Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eye-Fi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Faroudja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FingerWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fujitsu Siemens Computers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GENICOM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genisco Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global Village Communication ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goodyear Aerospace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoldStar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Great Valley Products ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HandEra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Humane Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IM Flash Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Indilinx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Information International, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Informer Computer Terminals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InteGraphics Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| International Rectifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IoSafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kienzle Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laser Magnetic Storage International ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lee Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lexra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LogAbax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luxor AB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magnum Semiconductor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maynard Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroUnity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miracle Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neoware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Norsk Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novint Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OCZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OQO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| One Per Desk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orange Micro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PLX Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PSC Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pano Logic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parallan Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parallax Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pencept ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Perceptive Pixel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Periphere Computer Systeme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phantom Entertainment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phase5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pinnacle Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pixel Qi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PolyMorphic Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PortalPlayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Powers-Samas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PrairieTek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Procom Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Prológica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prometheus Products ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proview International Holdings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RLX Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ralink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reeves Instrument Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| S3 Graphics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SMT Goupil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SWTPC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SandForce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SigmaTel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Image ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silicon Optix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Siliconix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simtek Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sirius Systems Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Soyo Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spansion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spider Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SunRiver Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Supra Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tadpole Computer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tandy Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Teletype Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Digital Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TriGem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VM Labs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VPL Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vadem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video Seven ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cabletron Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bay Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nortel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Timex Sinclair ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scientific Data Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hayes Microcomputer Products ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Genoa Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| E-mu Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Integrated Device Technology ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chipcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enterasys Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FORE Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ascend Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Communications Associates ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RCA Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hybricon Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cumana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Colorado Memory Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Burr-Brown Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lantiq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PictureTel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kalpana, Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Madge Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Penril ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telebit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proteon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ungermann-Bass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Newbridge Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foundry Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redback Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Riverstone Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Force10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alteon WebSystems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silver Peak Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starent Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barefoot Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avocent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimble Storage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NextIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Texas Memory Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Practical Peripherals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Advanced Digital Information Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wyse ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Be Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virident Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whiptail Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xplore Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LanSlide Gaming PCs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiki Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UltraCade Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wellfleet Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xedex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xsigo Systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xylogics ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xyplex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creative Micro Designs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Element 14 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Sequent Computer Systems (counts said leak, now heisenbug), Cipher Data Products (counts said leak, now heisenbug), Computer Automation (counts said leak, now heisenbug), Convergent Technologies (counts said off-by-one, now race), Crystal Semiconductor (counts said npe, now race), Exabyte Corporation (counts said heisenbug, now leak), Intrinsity (counts said npe, now heisenbug), Metaphor Computer Systems (counts said leak, now heisenbug), Power Computing Corporation (counts said npe, now race), Pyramid Technology (counts said npe, now race), Radius Inc. (counts said npe, now race), Reveal Computer Products (counts said npe, now heisenbug), Stream Processors, Inc. (counts said leak, now heisenbug), Symbolics (counts said off-by-one, now race), Vector Graphic (counts said npe, now race), Individual Computers (counts said leak, now heisenbug), Concurrent Computer Corporation (counts said npe, now heisenbug), Motion Computing (counts said leak, now heisenbug), Quadrics (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Linear Technology (Absorbed into Analog Devices in 2017, but it made analog and power ICs, not computer hardware in the scope's sense (processors, graphics, storage, peripherals). It also still ships under its own name.).

## Pipeline report

Generated 2026-11-28 21:26 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/defunct-computer-company.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Foonly; Cyrix, Inmos, Acorn Computers): the owner vets them
- scripts/bank/obvious-draft/defunct-computer-company.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 508, pass B kept 377 of 1712 harvested lines |
| obvious coverage | PASS | 41/41 obvious answers accepted |
| head recall | PASS | 55/60 real probe answers playable (92%); 0 Inbox-only, 5 added to the Inbox; misses: Univac, Silicon Valley Computer, Oric, IMSAI, Ardent Computer (design/recall/defunct-computer-company-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 370/521 answers have a verified link (71%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 521 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 47 | 47 |
| Race condition | 151 | 151 |
| Heisenbug | 295 | 295 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 13.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## defunct-computer-company
_Name a computer hardware company that no longer exists_

Works on my machine:
- [ ] Xircom
- [ ] Tundra Semiconductor
- [ ] Cortina Systems
- [ ] Calxeda
- [ ] P.A. Semi
- [ ] Multiflow
- [ ] Cydrome
- [ ] Foonly
- [ ] Inmos
- [ ] Cyrix
- [ ] Acorn Computers
- [ ] Weitek
- [ ] Votrax
- [ ] Jupiter Cantab
- [ ] Zonbu
- [ ] Dragon Data
- [ ] other: 

Bit Flip:
- [ ] Myricom
- [ ] EZchip Semiconductor
- [ ] Calxeda
- [ ] Seeq Technology
- [ ] Xircom
- [ ] Elxsi
- [ ] Ridge Computers
- [ ] Electrologica
- [ ] Foonly
- [ ] Multiflow
- [ ] Regnecentralen
- [ ] Zebra Imaging
- [ ] Zonbu
- [ ] Kombinat Mikroelektronik Erfurt
- [ ] Whitechapel Computer Works
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 33 |
| harvest | done | 10 |
| filter | done | 346 |
| compare | done | 0 |
| escalate | done | 235 |
| merge | done | 13 |
| obvious | done | 46 |
| recall | done | 55 |
| dupes | done | 0 |
| links | done | 168 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:12 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Concurrent Computer Corporation, Exidy, Be Inc., LanSlide Gaming PCs, UNIVAC, Silicon Valley Computer, Oric, IMSAI, Ardent Computer.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:09 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): MIPS Computer Systems, Cray Computer Corporation, Diamond Multimedia, Hitachi Global Storage Technologies.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:09 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (131): Phantom Entertainment, UltraCade Technologies, 2Wire, Adage, Adesto Technologies, Aerohive Networks, Afara Websystems, Airespace, AlphaSmart, Amstrad, ARRIS Group, Aruba Networks, Audience Inc., Bendix Computer Corporation, Blade Network Technologies, Britton Lee, Calma, Castlewood Systems, Cerent Corporation, Compagnie Internationale pour l'Informatique, CompuPro, Danger, Datacopy, Dayna Communications, DeskStation Technology, Diablo Systems, Disctron, EPoX, ElectroData, Electronic Memories & Magnetics, Elpida Memory, English Electric LEO Marconi, Evesham Technology, ExcelStor Technology, Exxon Enterprises, Franklin Computer Corporation, Friden, GO Corporation, Gericom, Gould Electronics, Honeywell Information Systems, IBM AdStar, Imprimis, Inotera, Intergraph, International Memories, Iskra Delta, Kenbak Corporation, LSI Corporation, Lisp Machines, Magnetic Peripherals, Maxdata, Memorex, Microcom, Micronics Computers, MICROS Systems, MiniStor Peripherals, Mitsumi, Netopia, Non-Linear Systems, Optiarc, Palm, Philco, Poqet Computer, ROLM, Ramtron International, Redpine Signals, Renesas Technology, Saitek, Sanyo, ServerWorks, Siemens Nixdorf Informationssysteme, Silicon Graphics International, Société d'Electronique et d'Automatisme, Société européenne de mini-informatique et systèmes, Sord Computer Corporation, Southwest Technical Products Corporation, Sperry Univac, Stellar Computer, Telxon, Wave Computing, Xebec Systems, Airis Computer, Bryant Computer Products, CMS Enhancements, CMX Systems, Crescendo Networks, Data 100, Data Disc, Durango Systems Corporation, Dynalogic, Dynasty Computer, EASIC, ECD Corporation, First Class Peripherals, GS Magicstor, General Computer Corporation, Getronics, Gimix, Gnat Computers, IGB Eletrônica, IMS Associates, Information Storage Systems, Innovation Computer, Léanord, Marshall Laboratories, Martin Research, Meebox, Mesh Computers, Micro Craft, Monorail Inc, Mycron, Newbury Data, Nippon Peripherals, Nomaï, Northwest Microcomputer Systems, Olidata, Omnidata, Orca Technology, Outbound Systems, Pacific Cyber/Metrix, Panda Project, Parasitic Engineering, Peripheral Technology, Potter Instrument, Prima International, Réalisation d'Études Électroniques, Tulin, Vertex Peripherals, Viasyn, Vigor Gaming.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 14.
- Left for you in the Inbox: 64 (64 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): Averatec, CII, Canon Computer Systems, ELSA, Exxon Office Systems, Imation, Labtec, Siemens Nixdorf Informationssysteme AG, Soyo Group Inc, Abit, Allen-Babcock, Durango Systems, Fujitsu Technology Solutions, Itel Corporation, Mad Catz, 3ware, CII-Honeywell-Bull, HGST, Toshiba Samsung Storage Technology.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 9.
- Left for you in the Inbox: 42 (42 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (124): AT&T Computer Systems, Mitsumi Electric, NeoMagic, Scientific-Atlanta, DZU AD, ALi Corporation, Action Computer Enterprise, Actix Systems, AdStar, Ad Lib, Inc., Advanced Digital Corporation, Alloy Computer Products, Apparat, Inc., Aquantia Corporation, Artesian Builds, Asanté Technologies, Astec, Avatar Systems, Billings Computer, BitBoys, Blue Chip Electronics, Bridge Communications, Britton Lee, Inc., Broadcom Corporation, Busicom, CADO Systems, CSR plc, Caelus Memories, Calao Systems, Callan Data Systems, Centurion Computer Corporation, Chromatics, Com21, Commodore USA, Computer Peripherals, Computer Research Corporation, Computer Technology Limited, Computer Transceiver Systems, Inc., ConSentry Networks, Concentric Data Systems, Constellation 3D, Core International, Corollary, Inc., Corona Data Systems, Cumulus Corporation, Czerweny Electrónica, DK'Tronics, Dauphin Technology, Decillionix, Delta Computer, Dicomed, Dietz Computer Systems, Documation, Epoch Systems, Esprit Systems, Evergreen Technologies, Exinda, Farallon Computing, Ferranti-Packard, Flare Technology, Fuhu, Gadzoox Networks, GameFace Labs, General Microelectronics, Gnodal, Hand Held Products, Hewlett-Packard, Hitachi Data Systems, Husky Computers, InVisage Technologies, Indrema, Inforex, Irwin Magnetic Systems, Ithaca InterSystems, JTS Corporation, Jonos, Kalok, Kennedy Company, Korea Data Systems, Kraft Systems, Librex Computer Systems, Litl, MathStar, Mentec, Metaflow Technologies, Micro Industries, Microcomputer Associates, Microdigital Eletrônica, Network Systems Corporation, New England Digital, Numonyx, Ogivar, Panafacom, Parallel Computers, Inc., Parsytec, Pronto Computers, Quality Micro Systems, Realistic Controls, Recon Instruments, Reply Corporation, SONICblue, Salora Oy, Shockley Semiconductor Laboratory, SiCortex, Siemens Nixdorf, Spea Software, Spectrum Information Technologies, StrataCom, Symbol Technologies, Systems Concepts, Sytek, TallyGenicom, Tally, Tarari, Inc., Teklogix, Teridian Semiconductor, The Keyboard Company, Thomas-Conrad, Tiger Telematics, Torch Computers, Umtech, Unisphere Networks, Victor Technology, Wincor Nixdorf.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 13.
- Left for you in the Inbox: 89 (89 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:55 UTC (Sonnet; its 69 unsure to Opus, which answered 56; precision check 7/10, second sample 8/10; below 90%: every accepted line reviewed (30 more, 2 more flagged); flagged (stayed in the Inbox): Facit (Swedish industrial firm making office machines and computers (Facit EDB); it was absorbed by Electrolux and the name is gone, but its source line describes a general manufacturer, not a computer hardware company. Borderline; rejecting as not primarily computer hardware.); Roccat (Gaming peripherals maker, but it was acquired by Turtle Beach and the brand is still sold; the list source only shows it exists, not that it's defunct. Brand still sold by a living owner is out.); Lear Siegler (Described as a general American manufacturing conglomerate; its ADM-3A terminal is a product. Not primarily a computer hardware company.); Intersil (Intersil was acquired by Renesas in 2017 but the Intersil brand is still used by Renesas, and it is a semiconductor firm; evidence only says 'American company' with no defunct-category source. Unsure it fits, so reject.); Schneider Rundfunkwerke (Described as a German audio equipment maker; it did market Amstrad-based PCs, but the evidence shows it as consumer electronics rather than a computer hardware company, and it is not in a hardware category source.); Chinon Industries (Wikipedia describes it as a Japanese camera manufacturer; it also made floppy and optical drives, but the evidence shows it as a camera maker, not a computer hardware company. Rejected as out of scope.); Daqri (Daqri was an AR headset/software company, defunct (assets to Snap), but it is not primarily a computer hardware maker in the category list; Wikipedia lists it generally. Borderline, though it made AR smart helmets (hardware). Evidence is weak for the defunct-hardware category.))

- Accepted into their suggested tiers as (auto), no source names them (43): Timex Sinclair, AT&T Information Systems, Auzentech, Connectix, Litton Industries, Viglen, Hokushin Electric Works, Noval, Olivetti OPE, SAGEM, Ambra Personal Computers, Atari, Inc., Celio Technology Corporation, ClearSpeed, Columbia Data Products, Crystal River Engineering, Edge Tech Corp, EduQuest, Energy Micro, Fairchild Camera and Instrument, Finisar, Ford Instrument Company, Formac Elektronik GmbH, GammaLink, General Precision Equipment, Harris Corporation, Hoeft & Wessel AG, Information Control Systems, Marchant Calculating Machine Company, Nervana Systems, NetScreen Technologies, NetWorth, Neterion, Octagon Systems, Packeteer, Performance Technologies, PrimeSense, Sentient Networks, Solectron, Tandberg, Tava Corporation, Twinhead, Virtual Computing Environment.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 26.
- Left for you in the Inbox: 20 (20 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:20 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): Daqri, Alchemy Semiconductor, Centaur Technology, Coleco, Denelcor, Micron Electronics, Morrow Designs, SiByte, Supercomputer Systems Inc., VideoLogic, Vobis.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 0.
- Left for you in the Inbox: 19 (19 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:03 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 9/10; flagged (stayed in the Inbox): Data Domain (Data Domain was deduplication storage appliance maker, acquired by EMC 2009, brand now Dell EMC Data Domain still sold; listed in defunct hardware category, but the article is about the product line. Borderline; rejecting as a still-sold product brand.))

- Accepted into their suggested tiers as (auto), no source names them (13): AdvanSys, Beehive International, Dansk Data Elektronik, Data Technology Corporation, Didaktik, Elwro, Essential Products, LEO Computers, Momenta, Nuvia, Soft Machines, UltraStor, Zuse KG.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 0.
- Left for you in the Inbox: 20 (20 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:16 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/defunct-computer-company.md: 7.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

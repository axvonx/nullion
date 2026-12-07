# Type once, route everywhere: sample test (experiment, 2026-12-06)

Haiku routed 13099 articles against all approved prompts, 100 per call (`route.py`); this report: `route-report.py`.

- **Recall on bank answers:** 68% of 3000 bank answers with an article were routed to their category.
- **Recovery of the Jev pilot (memory-technology):** 54/58 of its judged finds routed to memory-technology.
- **Recovery of the Jev pilot (linux-tracing-tool):** 4/7 of its judged finds routed to linux-tracing-tool.
- **Random sample:** 10000 of 254582 universe articles (×25.5 to project). 329 routed article–category pairs the files lack; the judge calls 171 real answers the bank doesn't play. Projected over the universe: **~4353 new answers** (±653, Poisson).

## Projected additions per category (sample count × scale; counts under 3 are noise)

| category | answers now | routed, new | judged real | projected | growth |
|---|---|---|---|---|---|
| woman-in-computing | 208 | 30 | 23 | ~586 | 282% |
| network-protocol | 652 | 27 | 20 | ~509 | 78% |
| serialization-format | 132 | 14 | 13 | ~331 | 251% |
| language-feature | 119 | 12 | 11 | ~280 | 235% |
| defunct-computer-company | 684 | 15 | 9 | ~229 | 33% |
| domain-specific-language | 436 | 9 | 7 | ~178 | 41% |
| web-framework | 193 | 6 | 5 | ~127 | 66% |
| bus-standard | 220 | 6 | 5 | ~127 | 58% |
| data-structure | 411 | 6 | 5 | ~127 | 31% |
| classic-ai-program | 275 | 4 | 4 | ~102 | 37% |
| social-network | 404 | 9 | 3 | ~76 | 19% |
| payment-system | 508 | 8 | 3 | ~76 | 15% |
| instruction-set-architecture | 218 | 4 | 3 | ~76 | 35% |
| file-sharing | 114 | 7 | 3 | ~76 | 67% |
| microprocessor | 375 | 5 | 3 | ~76 | 20% |
| programming-language | 1880 | 9 | 2 | ~51 | 3% |
| computational-model | 224 | 7 | 2 | ~51 | 23% |
| music-software | 292 | 5 | 2 | ~51 | 17% |
| aapi-computing-pioneer | 132 | 5 | 2 | ~51 | 39% |
| search-engine | 223 | 2 | 2 | ~51 | 23% |
| map-software | 398 | 7 | 2 | ~51 | 13% |
| copy-protection | 142 | 3 | 2 | ~51 | 36% |
| instant-messenger | 161 | 3 | 2 | ~51 | 32% |
| monitoring-system | 233 | 4 | 2 | ~51 | 22% |
| database | 842 | 4 | 2 | ~51 | 6% |
| malware-family | 1155 | 3 | 2 | ~51 | 4% |
| markup-language | 232 | 2 | 2 | ~51 | 22% |
| it-outage | 77 | 2 | 1 | ~25 | 33% |
| software-failure | 95 | 1 | 1 | ~25 | 27% |
| proof-system | 84 | 1 | 1 | ~25 | 30% |
| cryptographic-attack | 124 | 1 | 1 | ~25 | 21% |
| lgbtq-person-in-computing | 23 | 1 | 1 | ~25 | 111% |
| garbage-collection-algorithm | 49 | 1 | 1 | ~25 | 52% |
| block-cipher | 112 | 2 | 1 | ~25 | 23% |
| testing-technique | 128 | 3 | 1 | ~25 | 20% |
| image-filter | 94 | 2 | 1 | ~25 | 27% |
| windows-version | 112 | 3 | 1 | ~25 | 23% |
| emulator | 178 | 2 | 1 | ~25 | 14% |
| tech-conference | 667 | 2 | 1 | ~25 | 4% |
| template-engine | 109 | 1 | 1 | ~25 | 23% |
| named-graph | 678 | 1 | 1 | ~25 | 4% |
| graph-algorithm | 105 | 1 | 1 | ~25 | 24% |
| operating-system | 2214 | 5 | 1 | ~25 | 1% |
| computational-geometry-algorithm | 88 | 3 | 1 | ~25 | 29% |
| chatbot | 105 | 2 | 1 | ~25 | 24% |
| frontend-ui-library | 113 | 1 | 1 | ~25 | 23% |
| unix-command | 493 | 2 | 1 | ~25 | 5% |
| game-engine | 290 | 2 | 1 | ~25 | 9% |
| game-ai-technique | 119 | 1 | 1 | ~25 | 21% |
| ode-solver | 201 | 1 | 1 | ~25 | 13% |
| web-attack | 122 | 2 | 1 | ~25 | 21% |
| design-principle | 91 | 1 | 1 | ~25 | 28% |
| media-player | 174 | 2 | 1 | ~25 | 15% |
| architectural-pattern | 85 | 1 | 1 | ~25 | 30% |
| ide | 232 | 1 | 1 | ~25 | 11% |
| text-editor | 207 | 1 | 1 | ~25 | 12% |
| system-on-chip | 1067 | 1 | 1 | ~25 | 2% |
| debugger | 93 | 1 | 0 | ~0 | 0% |
| arm-core | 137 | 2 | 0 | ~0 | 0% |
| home-computer-1980s | 190 | 2 | 0 | ~0 | 0% |
| display-technology | 111 | 1 | 0 | ~0 | 0% |
| programming-paradigm | 107 | 1 | 0 | ~0 | 0% |
| hardware-description-language | 81 | 1 | 0 | ~0 | 0% |
| consensus-protocol | 90 | 1 | 0 | ~0 | 0% |
| keyboard-layout | 107 | 2 | 0 | ~0 | 0% |
| color-space | 173 | 1 | 0 | ~0 | 0% |
| cad-software | 232 | 4 | 0 | ~0 | 0% |
| character-encoding | 515 | 5 | 0 | ~0 | 0% |
| removable-storage | 111 | 7 | 0 | ~0 | 0% |
| orm | 93 | 2 | 0 | ~0 | 0% |
| computer-port | 143 | 1 | 0 | ~0 | 0% |
| historical-cipher | 136 | 2 | 0 | ~0 | 0% |
| error-code | 96 | 1 | 0 | ~0 | 0% |
| complexity-class | 398 | 1 | 0 | ~0 | 0% |
| memory-technology | 109 | 3 | 0 | ~0 | 0% |
| ieee-802-standard | 349 | 2 | 0 | ~0 | 0% |
| filesystem | 185 | 2 | 0 | ~0 | 0% |
| web-browser | 212 | 1 | 0 | ~0 | 0% |
| process-vm | 133 | 1 | 0 | ~0 | 0% |
| logging-library | 91 | 1 | 0 | ~0 | 0% |
| unix-daemon | 1174 | 2 | 0 | ~0 | 0% |
| clustering-algorithm | 76 | 1 | 0 | ~0 | 0% |
| mcmc-sampling-algorithm | 88 | 1 | 0 | ~0 | 0% |
| video-game-console | 482 | 3 | 0 | ~0 | 0% |
| design-pattern | 205 | 1 | 0 | ~0 | 0% |
| gradient-based-optimizer | 79 | 1 | 0 | ~0 | 0% |
| wiki | 180 | 1 | 0 | ~0 | 0% |
| assistive-technology | 154 | 1 | 0 | ~0 | 0% |
| numerical-root-finding-method | 59 | 1 | 0 | ~0 | 0% |
| cms | 222 | 1 | 0 | ~0 | 0% |
| numerical-quadrature-rule | 73 | 1 | 0 | ~0 | 0% |
| compiler | 271 | 1 | 0 | ~0 | 0% |
| test-framework | 346 | 1 | 0 | ~0 | 0% |
| neural-network-architecture | 140 | 1 | 0 | ~0 | 0% |
| mobile-operating-system | 91 | 1 | 0 | ~0 | 0% |

## The sample's judged real answers

- **woman-in-computing:** Angie Jones, Brenda Laurel, Candace Sidner, Catherine Plaisant, Donna Harman, Edith Cohen, Elena Simperl, Elette Boyle, Elizabeth Rather, Ellen Gethner, Emma Brunskill, Janet M. Baker, Julia Schnabel, Julia Silge, Karin Verspoor, Kira Radinsky, Lauren Wilcox, Leah Findlater, Martha Pollack, Naomi Sager, Robin Murphy, Sorelle Friedler, Valentina Salapura
- **network-protocol:** ANSI C12.22, CCSO Nameserver, DLNA, Distributed Component Object Model, EtherCAT, FISH, Gnutella2, LAPDm, MMS, PeSIT, Pingback, Radio Link Protocol, SDVoE, STIR/SHAKEN, Skinny Client Control Protocol, TPEG, Telephone User Part, WS-Federation, X10, XML for Analysis
- **serialization-format:** Apache ORC, BAM, COMTRADE, DSTV NC, EDIF, GraphML, METAR, Resource Interchange File Format, Standard Test Data Format (STDF), Value Change Dump, Variant Call Format, XDMF, Zarr
- **language-feature:** C file input/output, Elvis operator, Generics in Java, HAVING, Managed Extensions for C++, Manifest typing, SQL module, Multiway branch, Off-side rule, Partial application, Ternary conditional operator
- **defunct-computer-company:** CSR, ClearCube, Dehomag, Elektronika, General Precision Equipment, Gnodal, Kennedy Company, Marchant Calculating Machine Company, Recon Instruments
- **domain-specific-language:** Action Description Language, Arden Syntax, FreeFem++, RTTTL, Swift/T, WebML, XPIDL
- **web-framework:** Canigó, JHipster, Perfect, Qcodo, WCF Data Services
- **bus-standard:** BiSS, CompactPCI PlusIO, EtherCAT, PCI Mezzanine Card, VESA Digital Flat Panel
- **data-structure:** Bidirectional map, Distance oracle, Generalized map, Uniform grid, Virtual method table
- **classic-ai-program:** CuckooChess, d3web, Dipmeter Advisor, WebCrow
- **social-network:** Cyn.in, Quepasa, Soul
- **payment-system:** BC Card, TrueMoney, Ualá
- **instruction-set-architecture:** RS08, MCS-96, NS32000
- **file-sharing:** ExtraTorrent, Magic Wormhole, VeryCD
- **microprocessor:** PicoBlaze, Rockwell PPS-8, Sunway
- **programming-language:** Arden Syntax, Prolog++
- **computational-model:** Input/output automaton, Life-like cellular automaton
- **music-software:** Scala, Serato Scratch Live
- **aapi-computing-pioneer:** Eunice Santos, Ramesh Raskar
- **search-engine:** Cheapflights, JetRadar
- **map-software:** DeepMap, NDrive
- **copy-protection:** ISMACryp, System Locked Preinstallation
- **instant-messenger:** Omegle, QuakeNet
- **monitoring-system:** SignalFx, vnStat
- **database:** KnowledgeMan, Google Tables
- **malware-family:** Magic Lantern, SugarGh0st RAT
- **markup-language:** SCXML, XML Events
- **it-outage:** Sidekick data loss
- **software-failure:** 2009 Sidekick data loss
- **proof-system:** ACL2
- **cryptographic-attack:** Algebraic attack
- **lgbtq-person-in-computing:** Andrew Hodges
- **garbage-collection-algorithm:** Boehm–Demers–Weiser garbage collector
- **block-cipher:** Cryptomeria cipher
- **testing-technique:** Delta debugging
- **image-filter:** Mean shift
- **windows-version:** Windows Nashville
- **emulator:** Spectre GCR
- **tech-conference:** Esri Education User Conference
- **template-engine:** Facelets
- **named-graph:** Geometric spanner
- **graph-algorithm:** Hoshen–Kopelman algorithm
- **operating-system:** Virtual Object System (VOS)
- **computational-geometry-algorithm:** Kinetic smallest enclosing disk
- **chatbot:** Kirobo
- **frontend-ui-library:** Lightbox
- **unix-command:** rdate
- **game-engine:** ParaEngine
- **game-ai-technique:** Paranoid search
- **ode-solver:** RESPA
- **web-attack:** Semantic URL attack
- **design-principle:** Service autonomy
- **media-player:** Squeezelite
- **architectural-pattern:** Subsumption architecture
- **ide:** TeXstudio
- **text-editor:** TeXstudio
- **system-on-chip:** Texas Instruments DaVinci

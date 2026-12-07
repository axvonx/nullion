# Type once, route everywhere: sample test (experiment, 2026-12-06)

Haiku routed 13099 articles against all approved prompts, 100 per call (`route.py`); this report: `route-report.py`.

- **Recall on bank answers:** 68% of 3000 bank answers with an article were routed to their category.
- **Recovery of the Jev pilot (memory-technology):** 54/58 of its judged finds routed to memory-technology.
- **Recovery of the Jev pilot (linux-tracing-tool):** 4/7 of its judged finds routed to linux-tracing-tool.
- **Random sample:** 10000 of 254582 universe articles (×25.5 to project). 336 routed article–category pairs the files lack; the judge calls 180 real answers the bank doesn't play. Projected over the universe: **~4582 new answers** (±669, Poisson).

## Projected additions per category (sample count × scale; counts under 3 are noise)

| category | answers now | routed, new | judged real | projected | growth |
|---|---|---|---|---|---|
| woman-in-computing | 85 | 31 | 24 | ~611 | 719% |
| network-protocol | 576 | 27 | 20 | ~509 | 88% |
| serialization-format | 71 | 14 | 13 | ~331 | 466% |
| language-feature | 58 | 12 | 11 | ~280 | 483% |
| defunct-computer-company | 534 | 15 | 9 | ~229 | 43% |
| domain-specific-language | 354 | 9 | 7 | ~178 | 50% |
| web-framework | 130 | 7 | 6 | ~153 | 117% |
| bus-standard | 83 | 6 | 5 | ~127 | 153% |
| data-structure | 334 | 6 | 5 | ~127 | 38% |
| microprocessor | 97 | 7 | 5 | ~127 | 131% |
| classic-ai-program | 175 | 4 | 4 | ~102 | 58% |
| social-network | 207 | 10 | 3 | ~76 | 37% |
| payment-system | 406 | 8 | 3 | ~76 | 19% |
| instruction-set-architecture | 129 | 4 | 3 | ~76 | 59% |
| programming-language | 1868 | 9 | 2 | ~51 | 3% |
| computational-model | 187 | 7 | 2 | ~51 | 27% |
| aapi-computing-pioneer | 119 | 5 | 2 | ~51 | 43% |
| search-engine | 123 | 2 | 2 | ~51 | 41% |
| map-software | 317 | 7 | 2 | ~51 | 16% |
| file-sharing | 74 | 6 | 2 | ~51 | 69% |
| copy-protection | 91 | 3 | 2 | ~51 | 56% |
| database | 247 | 4 | 2 | ~51 | 21% |
| test-framework | 79 | 3 | 2 | ~51 | 64% |
| malware-family | 727 | 3 | 2 | ~51 | 7% |
| ode-solver | 73 | 2 | 2 | ~51 | 70% |
| markup-language | 192 | 2 | 2 | ~51 | 27% |
| monitoring-system | 67 | 3 | 2 | ~51 | 76% |
| ide | 71 | 2 | 2 | ~51 | 72% |
| it-outage | 77 | 2 | 1 | ~25 | 33% |
| software-failure | 53 | 1 | 1 | ~25 | 48% |
| proof-system | 83 | 1 | 1 | ~25 | 31% |
| home-computer-1980s | 72 | 3 | 1 | ~25 | 35% |
| music-software | 187 | 4 | 1 | ~25 | 14% |
| cryptographic-attack | 111 | 1 | 1 | ~25 | 23% |
| lgbtq-person-in-computing | 18 | 1 | 1 | ~25 | 141% |
| programming-paradigm | 86 | 1 | 1 | ~25 | 30% |
| garbage-collection-algorithm | 44 | 1 | 1 | ~25 | 58% |
| block-cipher | 112 | 2 | 1 | ~25 | 23% |
| testing-technique | 114 | 3 | 1 | ~25 | 22% |
| image-filter | 79 | 2 | 1 | ~25 | 32% |
| windows-version | 62 | 3 | 1 | ~25 | 41% |
| emulator | 91 | 2 | 1 | ~25 | 28% |
| tech-conference | 480 | 2 | 1 | ~25 | 5% |
| template-engine | 69 | 1 | 1 | ~25 | 37% |
| instant-messenger | 86 | 2 | 1 | ~25 | 30% |
| named-graph | 377 | 1 | 1 | ~25 | 7% |
| graph-algorithm | 80 | 1 | 1 | ~25 | 32% |
| operating-system | 2181 | 5 | 1 | ~25 | 1% |
| graphics-api | 32 | 1 | 1 | ~25 | 80% |
| web-browser | 131 | 3 | 1 | ~25 | 19% |
| computational-geometry-algorithm | 78 | 2 | 1 | ~25 | 33% |
| chatbot | 61 | 2 | 1 | ~25 | 42% |
| frontend-ui-library | 78 | 1 | 1 | ~25 | 33% |
| unix-command | 461 | 2 | 1 | ~25 | 6% |
| game-engine | 171 | 2 | 1 | ~25 | 15% |
| game-ai-technique | 95 | 1 | 1 | ~25 | 27% |
| web-attack | 86 | 2 | 1 | ~25 | 30% |
| design-principle | 74 | 1 | 1 | ~25 | 34% |
| media-player | 145 | 2 | 1 | ~25 | 18% |
| architectural-pattern | 70 | 1 | 1 | ~25 | 36% |
| text-editor | 204 | 1 | 1 | ~25 | 12% |
| system-on-chip | 540 | 1 | 1 | ~25 | 5% |
| debugger | 85 | 1 | 0 | ~0 | 0% |
| arm-core | 94 | 2 | 0 | ~0 | 0% |
| display-technology | 76 | 1 | 0 | ~0 | 0% |
| video-game-console | 202 | 5 | 0 | ~0 | 0% |
| hardware-description-language | 60 | 1 | 0 | ~0 | 0% |
| consensus-protocol | 68 | 1 | 0 | ~0 | 0% |
| keyboard-layout | 58 | 2 | 0 | ~0 | 0% |
| color-space | 74 | 1 | 0 | ~0 | 0% |
| cad-software | 129 | 4 | 0 | ~0 | 0% |
| character-encoding | 423 | 5 | 0 | ~0 | 0% |
| removable-storage | 91 | 7 | 0 | ~0 | 0% |
| orm | 63 | 1 | 0 | ~0 | 0% |
| computer-port | 113 | 1 | 0 | ~0 | 0% |
| historical-cipher | 85 | 2 | 0 | ~0 | 0% |
| error-code | 90 | 1 | 0 | ~0 | 0% |
| complexity-class | 193 | 1 | 0 | ~0 | 0% |
| memory-technology | 46 | 3 | 0 | ~0 | 0% |
| ieee-802-standard | 105 | 2 | 0 | ~0 | 0% |
| process-vm | 81 | 1 | 0 | ~0 | 0% |
| logging-library | 73 | 1 | 0 | ~0 | 0% |
| unix-daemon | 1174 | 2 | 0 | ~0 | 0% |
| clustering-algorithm | 68 | 1 | 0 | ~0 | 0% |
| mcmc-sampling-algorithm | 67 | 1 | 0 | ~0 | 0% |
| design-pattern | 144 | 1 | 0 | ~0 | 0% |
| gradient-based-optimizer | 69 | 1 | 0 | ~0 | 0% |
| wiki | 99 | 1 | 0 | ~0 | 0% |
| assistive-technology | 102 | 1 | 0 | ~0 | 0% |
| numerical-root-finding-method | 57 | 1 | 0 | ~0 | 0% |
| cms | 157 | 1 | 0 | ~0 | 0% |
| numerical-quadrature-rule | 64 | 1 | 0 | ~0 | 0% |
| compiler | 213 | 1 | 0 | ~0 | 0% |
| neural-network-architecture | 113 | 1 | 0 | ~0 | 0% |
| mobile-operating-system | 77 | 1 | 0 | ~0 | 0% |

## The sample's judged real answers

- **woman-in-computing:** Angie Jones, Brenda Laurel, Candace Sidner, Catherine Plaisant, Donna Harman, Edith Cohen, Elena Simperl, Elette Boyle, Elizabeth Rather, Ellen Gethner, Emma Brunskill, Janet M. Baker, Julia Schnabel, Julia Silge, Karin Verspoor, Kira Radinsky, Lauren Wilcox, Leah Findlater, Lorinda Cherry, Martha Pollack, Naomi Sager, Robin Murphy, Sorelle Friedler, Valentina Salapura
- **network-protocol:** ANSI C12.22, CCSO Nameserver, DLNA, Distributed Component Object Model, EtherCAT, FISH, Gnutella2, LAPDm, MMS, PeSIT, Pingback, Radio Link Protocol, SDVoE, STIR/SHAKEN, Skinny Client Control Protocol, TPEG, Telephone User Part, WS-Federation, X10, XML for Analysis
- **serialization-format:** Apache ORC, BAM, COMTRADE, DSTV NC, EDIF, GraphML, METAR, Resource Interchange File Format, Standard Test Data Format (STDF), Value Change Dump, Variant Call Format, XDMF, Zarr
- **language-feature:** C file input/output, Elvis operator, Generics in Java, HAVING, Managed Extensions for C++, Manifest typing, SQL module, Multiway branch, Off-side rule, Partial application, Ternary conditional operator
- **defunct-computer-company:** CSR, ClearCube, Dehomag, Elektronika, General Precision Equipment, Gnodal, Kennedy Company, Marchant Calculating Machine Company, Recon Instruments
- **domain-specific-language:** Action Description Language, Arden Syntax, FreeFem++, RTTTL, Swift/T, WebML, XPIDL
- **web-framework:** Canigó, JHipster, Perfect, Qcodo, Snap, WCF Data Services
- **bus-standard:** BiSS, CompactPCI PlusIO, EtherCAT, PCI Mezzanine Card, VESA Digital Flat Panel
- **data-structure:** Bidirectional map, Distance oracle, Generalized map, Uniform grid, Virtual method table
- **microprocessor:** Broadway, Kentsfield, PicoBlaze, Rockwell PPS-8, Sunway
- **classic-ai-program:** CuckooChess, d3web, Dipmeter Advisor, WebCrow
- **social-network:** Cyn.in, Quepasa, Soul
- **payment-system:** BC Card, TrueMoney, Ualá
- **instruction-set-architecture:** RS08, MCS-96, NS32000
- **programming-language:** Arden Syntax, Prolog++
- **computational-model:** Input/output automaton, Life-like cellular automaton
- **aapi-computing-pioneer:** Eunice Santos, Ramesh Raskar
- **search-engine:** Cheapflights, JetRadar
- **map-software:** DeepMap, NDrive
- **file-sharing:** Magic Wormhole, VeryCD
- **copy-protection:** ISMACryp, System Locked Preinstallation
- **database:** KnowledgeMan, Google Tables
- **test-framework:** Lime, TestComplete
- **malware-family:** Magic Lantern, SugarGh0st RAT
- **ode-solver:** Newmark-β method, RESPA
- **markup-language:** SCXML, XML Events
- **monitoring-system:** SignalFx, vnStat
- **ide:** TeXstudio, Visual Logic
- **it-outage:** Sidekick data loss
- **software-failure:** 2009 Sidekick data loss
- **proof-system:** ACL2
- **home-computer-1980s:** VideoBrain Family Computer
- **music-software:** Scala
- **cryptographic-attack:** Algebraic attack
- **lgbtq-person-in-computing:** Andrew Hodges
- **programming-paradigm:** Applicative programming
- **garbage-collection-algorithm:** Boehm–Demers–Weiser garbage collector
- **block-cipher:** Cryptomeria cipher
- **testing-technique:** Delta debugging
- **image-filter:** Mean shift
- **windows-version:** Windows Nashville
- **emulator:** Spectre GCR
- **tech-conference:** Esri Education User Conference
- **template-engine:** Facelets
- **instant-messenger:** Omegle
- **named-graph:** Geometric spanner
- **graph-algorithm:** Hoshen–Kopelman algorithm
- **operating-system:** Virtual Object System (VOS)
- **graphics-api:** IRIS GL
- **web-browser:** MicroB
- **computational-geometry-algorithm:** Kinetic smallest enclosing disk
- **chatbot:** Kirobo
- **frontend-ui-library:** Lightbox
- **unix-command:** rdate
- **game-engine:** ParaEngine
- **game-ai-technique:** Paranoid search
- **web-attack:** Semantic URL attack
- **design-principle:** Service autonomy
- **media-player:** Squeezelite
- **architectural-pattern:** Subsumption architecture
- **text-editor:** TeXstudio
- **system-on-chip:** Texas Instruments DaVinci

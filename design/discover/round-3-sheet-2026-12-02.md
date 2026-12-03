# New categories, round 3: mined (2026-12-02)

**What changed:** round 2 came from six agents free-associating, which converged on the same ideas and leaned to systems.
This round is mined first: `scripts/bank/discover.py` scored 742 Wikipedia categories reached from the ACM Computing
Classification System and a few culture/people/theory roots, kept the best 15 per area (276), and four agents judged
those slices. 36 kept, 240 dropped (reasons per candidate in `design/discover/2026-12-02-judged/`). All 36 passed
`overlap.py sheet` (no near-duplicates; three share 2–3 answers with a live category, noted in their risks).

**Ranked by** the owner-confirmed weights (`docs/review-sheets.md`): a head everyone can enter plus a deep tail,
clean source, no overlap, calendar value, low vetting. 20 ticked as recommended; theory/maths is "a bit" (4 ticked:
character encoding, integer sequence, named graph, CS theorem). Examples are from the judges' memory, not
harvested.

**Round 2 is not lost:** its 105 items (50 ticked) are at `design/discover/round-2-sheet-2026-12-02.md`. Items here
that repeat or twin a round-2 one say so in a `note:` line. **How to hand back:** tick, untick or annotate, then
tell Claude which round(s) to build.

**Breadth grid** (published categories placed in each ACM CCS area; from `design/discover/2026-12-02.md`):

| area | published categories placed here | shortlisted candidates |
|---|---|---|
| General and reference | 0 | 2 |
| Security and privacy | 7 | 12 |
| Social and professional topics | 9 | 15 |
| Computer systems organization | 12 | 12 |
| Human-centered computing | 12 | 15 |
| Mathematics of computing | 13 | 15 |
| Hardware | 14 | 15 |
| Applied computing | 15 | 15 |
| Computing methodologies | 19 | 15 |
| Networks | 21 | 10 |
| Information systems | 22 | 15 |
| Theory of computation | 33 | 10 |
| Software and its engineering | 34 | 15 |
| (outside the CCS) | 57 | 110 |

## A. Recommended (ticked), best first

- [x] **1. Name a character encoding** · `character-encoding` · everyday-computing · entry 2 · ~250
  - head: ASCII, UTF-8, UTF-16, Latin-1, EBCDIC
  - tail: Shift JIS → KOI8-R → PETSCII → Code page 437 → ATASCII → UTF-7 → CESU-8 → ZSCII
  - Bit Flip: UTF-1 (the forgotten first Unicode encoding, not self-synchronizing, the reason UTF-8 exists) · Works on my machine: WTF-8 (a real encoding with a joke name, the kind of pick an insider types to be clever)
  - source: Wikipedia "Character encoding" (457 members, mostly noise: NATO alphabet, IPA, Leet) plus the cleaner Category:Character sets and Category:DOS code pages, the WHATWG Encoding Standard label list, IANA's charset registry, and `iconv -l`, which is a perfect source with built-in aliases
  - why: everyone has typed ASCII and UTF-8 and has seen mojibake. The tail (code pages, 8-bit home-computer sets, Japanese multibyte encodings) is real archaeology, and the aliases come free from IANA.
  - risks: scope fuzz. State up front whether binary-to-text encodings (Base64, Punycode, uuencode) and telegraph codes (Morse, Baudot) count. I'd allow Baudot and exclude Base64, which is already in 3 live categories (python-stdlib-module, rust-crate, unix-command). Unicode itself is a standard, not an encoding: make it an alias or a rejection, decided once. The code-page tail is long and samey (Windows-125x, ISO 8859-x), so cap the numbered siblings. overlap: 1/25 (Base64).
  - mined: Character encoding · 457 members · head 40574 · covered 5%
  - note: proposed independently by two judges (theory, culture); this is the theory write-up
- [x] **2. Name a VR or AR headset** · `xr-headset` · everyday-computing · entry 1 · ~120
  - head: Oculus Rift, Meta Quest, HTC Vive, PlayStation VR, Apple Vision Pro
  - tail: Valve Index → HoloLens → Google Glass → Magic Leap → Forte VFX1 → VPL EyePhone
  - Bit Flip: Sword of Damocles (Sutherland's 1968 ceiling-hung headset, the first; a perfect history deep cut) · Works on my machine: Virtual Boy (the flop everyone jokes about)
  - source: Category:Virtual reality headsets, Category:Mixed reality headsets, Category:Smartglasses, "Comparison of virtual reality headsets" (one clean table); mined from Virtual reality and Ambient intelligence
  - why: everyone can name three, and the tail runs back through 1990s arcade VR (Virtuality) to 1968; HCI is thin in the bank
  - risks: Virtual Boy also scores in video-game-console and video-game-console-1990s (one name, fine as the WOMM); model vs line (Quest 2/3/Pro: lines, generations as aliases); Google Cardboard and phone holders in or out (propose in); smart glasses (Google Glass, Ray-Ban Meta) in. overlap.py: no live category at 10%; check round-2 `console-accessory` for PS VR.
  - mined: Virtual reality · 610 members · head 32368 · covered 10% (also Ambient intelligence · 201 members · head 16009 · covered 11%)
- [x] **3. Name an integer sequence** · `integer-sequence` · data-graphics-algorithms · entry 2 · ~400
  - head: Fibonacci numbers, prime numbers, powers of two, triangular numbers, factorials
  - tail: Catalan numbers → Collatz sequence → look-and-say sequence → Recamán's sequence → Thue–Morse sequence → Kolakoski sequence → Sylvester's sequence
  - Bit Flip: Kolakoski sequence (it describes its own run lengths, and its density is still an open problem) · Works on my machine: busy beaver numbers (the insider pick: a sequence whose fifth term took until 2024, the "cryptid" lore)
  - source: Wikipedia Category:Integer sequences (+ Category:Figurate numbers, "List of OEIS sequences"), OEIS names with the `nice`/`core` keywords as a very clean, CC BY-SA, bulk-downloadable source; OEIS reference counts are a ready rarity signal
  - why: every programmer has written Fibonacci, and Project Euler players know dozens more. It is the closest thing to "busy beaver cryptids" breadth that has a real head, and the absurd self-referential sequences make great deep cuts.
  - risks: it's math, not computing, so it's a breadth bet. Use named sequences only (A-numbers as aliases at most). Prime/Mersenne/perfect numbers are named sets that are also sequences; accept them. overlap: 0/25. Mined via the noisy "Combinatorics" (1668 members), so harvest from the clean lists above, not from it.
  - mined: Combinatorics · 1668 members · head 32350 · covered 3%
- [x] **4. Name a music-making program** · `music-software` · everyday-computing · entry 1 · ~250
  - head: GarageBand, FL Studio, Ableton Live, Audacity, Logic Pro
  - tail: Reaper → FastTracker 2 → Impulse Tracker → LSDJ → Renoise → LilyPond → Bitwig Studio
  - Bit Flip: ProTracker (the 1990 Amiga tracker that defined the MOD scene) · Works on my machine: Mario Paint (its composer mode, the joke pick)
  - source: Category:Digital audio workstation software, Category:Audio trackers, Category:Scorewriters, Category:Audio editing software, "List of music software"; not mined directly (adjacent to New media art), added because music is a breadth gap
  - why: a big untouched area: DAWs for the head, trackers and Game Boy music tools for the tail, notation software (Sibelius, MuseScore) for a third road in
  - risks: scope excludes audio programming languages: Csound, Max/MSP, SuperCollider, Pure Data, ChucK and MUSIC-N already score in programming-language (6/19 in a first draft, the reason they are out); plugins and VST synths (Serum, Massive) out; DJ software (Traktor, Serato, VirtualDJ) needs a ruling, propose in. With the languages excluded, overlap.py finds nothing at 10%.
  - mined: New media art (adjacent seed) · 467 members · head 23194 · covered 2%
- [x] **5. Name a programming contest or online judge** · `programming-contest` · languages-tools · entry 2 · ~120
  - head: LeetCode, Advent of Code, Project Euler, HackerRank, Kaggle
  - tail: Codeforces → ICPC → IOI → Topcoder → Google Code Jam → AtCoder → IOCCC → Underhanded C Contest
  - Bit Flip: Obfuscated Perl Contest (The Perl Journal's late-1990s contest; a true deep cut) · Works on my machine: IOCCC (typed on purpose by people who like to seem clever, rare among casual players)
  - source: two mined categories merged, Wikipedia "Programming contests" + "Computer science competitions". The pipeline can add Wikipedia's "Competitive programming" list of judges and the "List of computer science awards/competitions" pages
  - why: nearly every programmer has ground LeetCode or done Advent of Code. The tail rewards contest people (AtCoder, Kattis, Timus) and folklore fans (IOCCC, Underhanded C). Calendar: Advent of Code on December 1–25 is a natural boost.
  - risks: the boundary between contests and practice sites needs one line (I'd accept both). Hackathons, game jams (Ludum Dare, js13kGames) and security CTFs need an explicit yes or no. CTFs edge toward round-2 `security-conference`. The person members (Gennady Korotkevich, Scott Wu) must be excluded. The alias "ICPC" collides with an `icpc` entry in compiler. Overlap: 0/12.
  - mined: Programming contests · 132 members · head 6252 · covered 5% (+ Computer science competitions · 112 · head 5721 · 1%)
- [x] **6. Name a system on a chip** · `system-on-chip` · hardware-security-history · entry 2 · ~250
  - head: Apple M1, Snapdragon, Exynos, Tegra, Apple A17
  - tail: Kirin 9000 → Allwinner A20 → Rockchip RK3399 → Amlogic S905 → OMAP4430 → BCM2835
  - Bit Flip: Qualcomm MSM7201A (it ran the first Android phone, the HTC Dream) · Works on my machine: BCM2835 (the Raspberry Pi's chip, an insider pick typed by people who have read /proc/cpuinfo)
  - source: Category:ARM-based systems on chips. Also the Wikipedia lists of Snapdragon, MediaTek, Exynos, Apple silicon, Tegra and Kirin chips, the linux-sunxi wiki, and the SoC names in the Linux device trees (`arch/arm64/boot/dts/<vendor>/`, e.g. `rk3399.dtsi`, `sun7i-a20.dtsi`). The device trees give a clean, deep source that includes RISC-V SoCs (JH7110, K210).
  - why: everyone owns one and knows their phone's or Mac's chip. The tail goes through cheap tablets, set-top boxes and hobby boards, and the Linux kernel holds hundreds of names.
  - risks: (1) A line or a model? "Snapdragon" vs "Snapdragon 8 Gen 3". Accept both, and rule up front how lines are tiered. (2) Scope fight with live `microprocessor` (its gloss is "a single-chip CPU", which Apple M1 arguably fits; it holds none today). Rule that SoCs go here. (3) vs live `arm-core`: cores are IP (Firestorm, Cortex-A72) and SoCs are chips, so the line is clean; 0 shared examples. (4) Round-2 `single-board-computer` (the Raspberry Pi board vs its BCM2835 chip) and `microcontroller` (ESP32 and RP2040 are MCU-class SoCs: rule MCUs out). (5) Round-2 `semiconductor-company`: a player who types only "Qualcomm" gets nothing here. (6) Churn: new Apple and Qualcomm chips every year, but that only adds answers. Overlap: 0/14 examples appear in the live bank.
  - mined: Category:ARM-based systems on chips · 53 members · head 21510 · covered 2%
- [x] **7. Name a named graph or graph family** · `named-graph` · data-graphics-algorithms · entry 3 · ~300 (not mined)
  - head: complete graph, bipartite graph, cycle graph, Petersen graph, hypercube graph
  - tail: wheel graph → de Bruijn graph → Kneser graph → Heawood graph → Grötzsch graph → Clebsch graph → Rado graph → Moser spindle
  - Bit Flip: Hoffman–Singleton graph (one of only a handful of Moore graphs, with the famous missing degree-57 sibling) · Works on my machine: none (the Petersen graph is the counterexample-to-everything joke, but it's head, not a pick)
  - source: Wikipedia Category:Individual graphs, Category:Graph families, Category:Regular graphs, "Gallery of named graphs"; House of Graphs; networkx's generators (`networkx.generators.small`, `classic`) give a programmer-facing head with snake_case aliases
  - why: the owner asked for this. Programmers know K5, bipartite graphs and hypercubes from algorithms classes and network topologies, and the tail is a zoo of individually named curiosities, each with a story (Petersen as the universal counterexample, the Rado graph as the "random" graph).
  - risks: family names are generic ("tree", "grid graph", "planar graph"). Planar/chordal/perfect graphs are properties, not named graphs, so state that rule: a named graph or parametric family yes, a property class no. overlap: 1/25 (hypercube in interconnect-topology). Head is entry 3, weaker than 1–2.
  - mined: not mined (pointed at by Graph theorists / Discrete mathematics members such as "Seven Bridges of Königsberg")
- [x] **8. Name a graphics card** · `graphics-card` · hardware-security-history · entry 2 · ~200
  - head: GeForce RTX 4090, Radeon, Voodoo, GeForce 256, GeForce GTX 1080
  - tail: Riva TNT → Matrox Millennium → S3 ViRGE → Rendition Vérité → Tseng ET4000 → Hercules Graphics Card
  - Bit Flip: Intel i740 (Intel's forgotten 1998 discrete card) · Works on my machine: Larrabee (the insider joke: the card that never shipped)
  - source: Category:Nvidia graphics processors (34), Category:Graphics cards, Category:Graphics chips, "List of Nvidia graphics processing units" and the AMD list (clean tables), TechPowerUp GPU Database
  - why: gamers and PC builders own the head; the 1990s 3D-card war gives the tail
  - risks: granularity (a series vs an SKU: propose series plus iconic SKUs, SKUs aliasing up); IBM adapters (MDA, CGA, EGA, VGA) are cards but also display standards, overlapping round-2 `display-resolution`; Voodoo and Larrabee cross-tag gpu-microarchitecture (2/16); 3dfx and Matrox the companies are in defunct-computer-company.
  - mined: Nvidia graphics processors · 34 members · head 10561 · covered 3%
- [ ] **9. Name a map projection** · `map-projection` · data-graphics-algorithms · entry 2 · ~90
  - head: Mercator, Robinson, Winkel tripel, Web Mercator
  - tail: Mollweide → Goode homolosine → Dymaxion → AuthaGraph → Waterman butterfly → Spilhaus
  - Bit Flip: Peirce quincuncial (C. S. Peirce's 1879 conformal square map) · Works on my machine: Gall–Peters (typed to seem smart; the West Wing and xkcd 977 joke)
  - source: "List of map projections" (one clean table of ~90 rows), Category:Map projections; PROJ's projection list (`proj -l`) for the GIS tail
  - why: a ready-made joke culture (xkcd's "what your favorite map projection says about you"), a clean finite source, and the only maps prompt that feels like trivia
  - risks: computing link is GIS (Web Mercator / EPSG:3857, PROJ), so it may read as geography; aliases (Plate carrée = equirectangular, Peters = Gall–Peters). overlap.py: no live category at 10%.
  - mined: Cartography · 1360 members · head 25935 · covered 1%
- [x] **10. Name a CAD program** · `cad-software` · data-graphics-algorithms · entry 2 · ~150
  - head: AutoCAD, SolidWorks, SketchUp, Fusion 360, Tinkercad
  - tail: FreeCAD → CATIA → Revit → Onshape → KiCad → BRL-CAD
  - Bit Flip: Sketchpad (Sutherland, 1963, the first interactive CAD program) · Works on my machine: OpenSCAD (the insider pick: CAD you write as code)
  - source: Category:Computer-aided design software (504, noisy: Wikipedia files game engines here, which is why 12% looks covered), "List of computer-aided design software", "Comparison of CAD editors for architecture, engineering and construction"
  - why: applied computing in engineering and architecture, a solid tail (CATIA, NX, Pro/ENGINEER, MicroStation, ArchiCAD), and maker-scene entry points (Tinkercad, OpenSCAD)
  - risks: overlaps round-2 `3d-modeling-software` (SketchUp, Rhino, Blender would sit on the border): build one or rule CAD vs DCC up front; EDA (KiCad, Eagle, Altium) in or out needs a ruling. overlap.py: no live category at 10% (Blender is in game-engine, which is why it was kept out of the examples).
  - mined: Computer-aided design software · 504 members · head 14974 · covered 12% (also Computer-aided design · 481 members · head 11035 · covered 9%)
- [x] **11. Name a payment system** · `payment-system` · everyday-computing · entry 1 · ~200
  - head: PayPal, Apple Pay, Venmo, Stripe, Zelle, Cash App
  - tail: M-Pesa → Alipay → UPI → Pix → iDEAL → SWIFT → ACH
  - Bit Flip: DigiCash (David Chaum's 1989 cryptographic e-cash, Bitcoin's ancestor) · Works on my machine: Flooz (the Whoopi Goldberg-advertised dot-com currency, the joke pick)
  - source: Category:Electronic funds transfer (348), Category:Online payments, Category:Mobile payment, Category:Payment systems; Online banks (79) mined alongside
  - why: everyone pays with something; the tail goes worldwide (Pix, UPI, Swish, iDEAL) and into back-office rails (SWIFT, ACH, Fedwire) and dead dot-com money
  - risks: **no cryptocurrencies**, because the owner rejected that category ("fluctuates too much"), and the prompt has to say so; banks and neobanks (Revolut, Monzo) out; card networks (Visa, Mastercard) in. overlap.py: no live category at 10%.
  - mined: Electronic funds transfer · 348 members · head 39738 · covered 3% (also Online banks · 79 members · head 8729 · covered 5%)
- [x] **12. Name a wiki** · `wiki` · everyday-computing · entry 1 · ~200
  - head: Wikipedia, Fandom, wikiHow, Wiktionary, TV Tropes
  - tail: Uncyclopedia → Rosetta Code → Citizendium → Memory Alpha → MeatballWiki
  - Bit Flip: WikiWikiWeb (Ward Cunningham's 1995 original on c2.com) · Works on my machine: ArchWiki (the insider pick, "read the Arch wiki")
  - source: Category:Wikis (211), Category:Wiki communities, "List of wikis"; optional engines from "Comparison of wiki software"
  - why: a head anyone types, a nerdy middle (ArchWiki, Rosetta Code, esolangs.org) and wiki history at the bottom
  - risks: the scope rule is "has its own Wikipedia article", or Fandom's thousands of wikis flood it; engines (MediaWiki, Confluence, DokuWiki, TiddlyWiki) in or out needs a ruling (MediaWiki and DokuWiki cross-tag markup-language 2/16); WikiLeaks is not a wiki. overlap.py: below 25%.
  - mined: Wikis · 211 members · head 69800 · covered 1%
- [x] **13. Name a theorem from computer science** · `cs-theorem` · data-graphics-algorithms · entry 3 · ~200
  - head: CAP theorem, Master theorem, pigeonhole principle, Gödel's incompleteness theorems, four color theorem
  - tail: Cook–Levin theorem → Rice's theorem → Myhill–Nerode theorem → pumping lemma → Savitch's theorem → FLP impossibility → Kleene's recursion theorem → PCP theorem
  - Bit Flip: Kleene's recursion theorem (why quines must exist) · Works on my machine: Church–Turing thesis (the clever player's pick, famous because it is *not* a theorem)
  - source: Wikipedia Category:Theorems in discrete mathematics (182 members, 84% names), Category:Theorems in computational complexity theory, Category:Theorems in the foundations of mathematics, "List of theorems" filtered to CS/discrete math, plus dblp title counts for rarity
  - why: it is all named results, each with a story, from the interview staple (Master theorem) through distributed systems lore (CAP, FLP) to the deep complexity results. It is the theory breadth the owner wants, with a head people actually say.
  - risks: scope fuzz on lemma/principle/thesis/conjecture (accept lemmas and principles; decide whether open conjectures like P vs NP count, I'd say no). "Discrete mathematics" pulls in Arrow's and Ramsey's theorems: keep them if they have CS standing, drop pure combinatorics. The halting problem is a result but named as a problem: make it an alias of "undecidability of the halting problem". overlap: 0/25.
  - mined: Theorems in discrete mathematics · 182 members · head 8583 · covered 1%
- [x] **14. Name a DRM or copy-protection scheme** · `copy-protection` · everyday-computing · entry 2 · ~120
  - head: Denuvo, Widevine, FairPlay, HDCP, SecuROM
  - tail: StarForce → SafeDisc → AACS → PlayReady → Macrovision → Cinavia → BD+ → Lenslok
  - Bit Flip: Lenslok (the 1985 ZX Spectrum prism lens that players famously couldn't read) · Works on my machine: Dial-A-Pirate (the Monkey Island code wheel, an insider pick for old adventure-game players)
  - source: mined from Wikipedia "Digital rights management", with supporting evidence from "Cryptography law" (AACS key controversy, DVD region code) and "Copyright enforcement". The pipeline can also harvest Category:Copy protection and Category:Video game copy protection
  - why: gamers know the head from their own grievances (Denuvo, StarForce, the Sony rootkit), streamers from Widevine, and retro players from code wheels and manual lookups, so it spans eras.
  - risks: the scope must say whether generic techniques (dongle, code wheel, always-online, region lock) count, or only named schemes. I recommend named schemes plus a short allowlist of generic techniques. Content Scramble System is also in stream-cipher (1/17). "CSS" as an alias collides with domain-specific-language, so use the full name. Overlap: 1/17.
  - mined: Digital rights management · 193 members · head 13414 · covered 6%
  - note: same as round-2 #73 (ticked there); mined again independently
- [x] **15. Name a programming language designer** · `language-designer` · languages-tools · entry 2 · ~250
  - head: Guido van Rossum, Dennis Ritchie, Bjarne Stroustrup, James Gosling, Brendan Eich
  - tail: Yukihiro Matsumoto → Rich Hickey → Graydon Hoare → Roberto Ierusalimschy → Chuck Moore → Andrew Kelley → Urban Müller
  - Bit Flip: Jean Ichbiah (designed Ada; everyone knows Ada Lovelace, nobody the designer) · Works on my machine: none (people category)
  - source: Category:Programming language designers (129); better, Wikidata "designed by" (P287) over the live programming-language bank, which gives a clean list and a link from each designer to their language
  - why: "who made the language you use" is a reflex every programmer has; the tail walks the language bank backwards (Lua → Ierusalimschy, Forth → Moore, Brainfuck → Müller)
  - risks: cross-tags with turing-award-winner (Ritchie, Thompson, Backus, McCarthy, Wirth, Kay, Liskov, Iverson, Nygaard, Dahl: ~20 of ~250, about 8%; a sample stuffed with them hit 5/16); woman-in-computing (Hopper, Sammet, Liskov, Goldberg). Committee languages (ALGOL, COBOL) give several names each. overlap.py on a representative sample: below 10% everywhere.
  - mined: Programming language designers · 129 members · head 18273 · covered 15%
  - note: proposed by two judges; the culture judge saw 8/28 in turing-award-winner on an older-heavy sample, the software judge ~8% on a representative one: run `overlap.py category` after the build
- [x] **16. Name a leaked NSA or GCHQ program codename** · `sigint-codename` · hardware-security-history · entry 3 · ~150
  - head: PRISM, XKeyscore, Echelon, EternalBlue, Tempora
  - tail: Bullrun → MUSCULAR → Stellar Wind → Boundless Informant → FOXACID → DEITYBOUNCE → COTTONMOUTH → IRATEMONK
  - Bit Flip: IRATEMONK (the ANT-catalog implant that lives in hard-drive firmware, which suits the game's Ring −3 dive) · Works on my machine: none
  - source: four mined categories merged ("National Security Agency", "GCHQ", "Edward Snowden", "WikiLeaks"). Harvest from Wikipedia's "ANT catalog" table (~50 codenames), "Global surveillance disclosures", "List of government mass surveillance projects" and "The Shadow Brokers" (exploit names)
  - why: all-caps codenames are fun to recall and run from headline programs (PRISM) down to firmware implants. It is real computing security history with a deep, crisp tail.
  - risks: politically tinged (Snowden), but the answers are programs, never people. People, places (Pine Gap, Menwith Hill) and films must be excluded. Malware with its own name (Stuxnet, Regin, Flame, DoublePulsar) is already in malware-family (4/17), so the scope should exclude malware families. Deciding whether CIA Vault 7 names (Weeping Angel) count widens or narrows the category. Calendar: 6 June (first Snowden story, 2013).
  - mined: National Security Agency · 261 members · head 30421 · covered 5% (+ GCHQ 89 · 11057 · 2%; Edward Snowden 49 · 11057 · 0%; WikiLeaks 96 · 44019 · 1%)
- [x] **17. Name a tech conference or trade show** · `tech-conference` · everyday-computing · entry 1 · ~200
  - head: CES, WWDC, E3, Google I/O, GDC
  - tail: Computex → CeBIT → SIGGRAPH → FOSDEM → Hot Chips → COMDEX → Macworld Expo → Fall Joint Computer Conference
  - Bit Flip: Fall Joint Computer Conference (the venue of the 1968 "Mother of All Demos") · Works on my machine: none
  - source: mined from Wikipedia "Computer-related trade shows". Also harvest Category:Computer conferences, Category:Video game trade shows, ACM/IEEE flagship conference lists, and the dead shows (COMDEX, Macworld)
  - why: the head is pure everyday tech news. The tail covers dead 80s/90s giants (COMDEX, CeBIT), academic flagships (SIGGRAPH, ISCA) and FOSS meetups. Strong calendar value: CES in January and WWDC in June.
  - risks: this is an open ecosystem (every PyCon or meetup), so the scope must require a Wikipedia article or an equivalent list and decide whether regional editions count (PyCon US vs PyCon). It overlaps round-2 `security-conference` (DEF CON, Black Hat): if that one is built, exclude security cons here or merge them. Gaming shows (Gamescom, BlizzCon) are in the mined category: accept them as tech, but drop pure fan conventions. "E3" collides with an alias in text-editor. Overlap: 0/14.
  - mined: Computer-related trade shows · 63 members · head 1782 · covered 3%
  - note: twin of round-2 `security-conference` (DEF CON, Black Hat): build one, or scope this one to non-security
- [x] **18. Name an AI program from before 2012** · `classic-ai-program` · hardware-security-history · entry 3 · ~120
  - head: ELIZA, Deep Blue, Watson, SHRDLU, MYCIN
  - tail: DENDRAL → Logic Theorist → General Problem Solver → Shakey → TD-Gammon → Chinook → AARON
  - Bit Flip: MENACE (Donald Michie's 1961 noughts-and-crosses learner made of matchboxes) · Works on my machine: Cyc (the insider joke: common sense, any decade now)
  - source: Category:History of artificial intelligence, Category:Expert systems, Category:Game artificial intelligence, "Timeline of artificial intelligence"; mined from Applied machine learning and Artificial intelligence
  - why: the cut-off keeps out the churning LLM era (chatbot owns it) and leaves GOFAI: expert systems, game players, robots, art programs
  - risks: ELIZA, PARRY and Racter cross-tag chatbot (3/17); Deep Blue may land in round-2 `chess-engine`; "program" vs "system" vs robot (Shakey) needs one line in the Accepts. overlap.py: below 25%.
  - mined: Applied machine learning · 113 members · head 35799 · covered 11% (also Artificial intelligence · 1533 members · head 358944 · covered 6%)
- [x] **19. Name a CMS or website builder** · `cms` · languages-tools · entry 1 · ~200
  - head: WordPress, Drupal, Joomla, Wix, Squarespace
  - tail: Ghost → Movable Type → Plone → Textpattern → PHP-Nuke → Mambo
  - Bit Flip: Slash (Slashdot's engine, "Slashcode") · Works on my machine: none
  - source: Category:Content management systems, "List of content management systems", Category:Website builders; mined from Blogging (271) and PHP frameworks (45)
  - why: every web developer has fought one; the tail is the early-2000s PHP portal era
  - risks: scope rule is "software you run or a site builder", not hosted communities: Tumblr, LiveJournal and GeoCities score in social-network (3/18 in a first draft); static site generators (Hugo, Jekyll) are their own live category, so they're out; headless CMSes (Strapi, Contentful) in.
  - mined: Blogging · 271 members · head 31304 · covered 16%
- [x] **20. Name a map app or GIS program** · `map-software` · everyday-computing · entry 1 · ~150
  - head: Google Maps, Google Earth, Apple Maps, Waze, MapQuest
  - tail: OpenStreetMap → ArcGIS → QGIS → GRASS GIS → Microsoft Streets & Trips → NASA World Wind
  - Bit Flip: Aspen Movie Map (MIT, 1978, Street View's ancestor) · Works on my machine: none
  - source: Category:Geographic information systems (265), Category:Free GIS software, Category:Web mapping, Category:Satellite navigation software, "List of geographic information systems software"
  - why: consumer maps for the head, professional GIS and dead desktop atlases (Streets & Trips, Encarta's map, MapPoint) for the tail
  - risks: libraries (Leaflet, GDAL) and PostGIS (round-2 `postgres-extension`) in or out; satnav brands (TomTom, Garmin) are devices, not programs; some Google map products may also be in round-2 `killed-by-google`. overlap.py: no live category at 10%.
  - mined: Geographic information systems · 265 members · head 9730 · covered 5%

## B. Held back, best first

- [ ] **21. Name a browser game** · `browser-game` · everyday-computing · entry 1 · ~300
  - head: Wordle, Cookie Clicker, Agar.io, Slither.io, 2048
  - tail: QWOP → Line Rider → Neopets → Kingdom of Loathing → Universal Paperclips → A Dark Room
  - Bit Flip: Candy Box! (2013 ASCII-art idle game, a cult deep cut) · Works on my machine: krillion (the game nullion is modeled on, the insider pick; a hand-added answer, it has no Wikipedia article)
  - source: Category:Browser games (790), Category:Flash games, Category:Browser-based multiplayer online games, Category:Incremental games
  - why: a near-universal head, and Flash, Shockwave, Java applets and HTML5 make it web-tech history, not just games
  - risks: the owner held back `mmorpg` as "game culture, not computing", and the same doubt applies here; the scope rule is "played in a browser at release" (Wikipedia lists Genshin Impact and The Binding of Isaac by noise); browser MMOs (RuneScape, Club Penguin) overlap round-2 `mmorpg`. overlap.py: no live category at 10%.
  - mined: Browser games · 790 members · head 33987 · covered 2%
- [ ] **22. Name a distance metric or divergence** · `distance-measure` · data-graphics-algorithms · entry 2 · ~100
  - head: Euclidean distance, Manhattan distance, cosine similarity, Hamming distance, Jaccard index
  - tail: Chebyshev distance → Mahalanobis distance → Kullback–Leibler divergence → Wasserstein metric → Hausdorff distance → Fréchet distance → Bhattacharyya distance → Bregman divergence
  - Bit Flip: Fisher–Rao metric (the information-geometry deep cut the mined category is named after) · Works on my machine: none
  - source: Wikipedia Category:Statistical distance, Category:Metric geometry, the mined "Information geometry"; `scipy.spatial.distance` and sklearn's `pairwise_distances` metric names (a clean, programmer-facing head)
  - why: every ML/vector-DB programmer picks a metric, so the head is easy, and the tail moves into statistics and optimal transport.
  - risks: a near-twin of string-similarity-measure (Hamming, cosine, Jaccard score there: 3/20, 15%). Scope it to "between points, vectors or distributions" and let shared terms carry both tags; strings stay with string-similarity-measure. A small tail; don't stretch it.
  - mined: Information geometry · 38 members · head 3403 · covered 3%
- [ ] **23. Name a mathematical transform** · `mathematical-transform` · data-graphics-algorithms · entry 3 · ~80
  - head: Fourier transform, Laplace transform, Z-transform, discrete cosine transform, wavelet transform
  - tail: Hilbert transform → Walsh–Hadamard transform → Radon transform → MDCT → Karhunen–Loève transform → Hartley transform → constant-Q transform → Stockwell transform
  - Bit Flip: fractional Fourier transform (a rotation in time-frequency, which real radar and optics code uses) · Works on my machine: Burrows–Wheeler transform (the insider's sideways pick: a "transform" from compression, not analysis)
  - source: Wikipedia "List of transforms", Category:Integral transforms, Category:Unitary transformations, scipy.fft and scipy.signal function names (DCT/DST types, Hilbert, CZT)
  - why: the DCT is in every JPEG and MP3, and Fourier/Laplace are what every engineer meets. The tail runs from signal processing into tomography (Radon) and image processing (Hough).
  - risks: a small tail (~80); padding with DCT-I…DCT-VIII-style variants would be dull. overlap: 2/25 in fft-algorithm (NTT, chirp Z: these are algorithms there and transforms here, so tag them in both). Fuzz on whether Hough counts as a transform (it's named one; accept). "Functional analysis" itself is 1043 noisy members: harvest from the lists.
  - mined: Functional analysis · 1043 members · head 19796 · covered 1%
- [ ] **24. Name a tech court case** · `tech-court-case` · hardware-security-history · entry 3 · ~150
  - head: Google v. Oracle, United States v. Microsoft, A&M Records v. Napster, Epic Games v. Apple, MGM v. Grokster
  - tail: Sega v. Accolade → Sony v. Connectix → Lotus v. Borland → Apple v. Franklin → Bernstein v. United States → Lewis Galoob Toys v. Nintendo
  - Bit Flip: Gottschalk v. Benson (1972, the first US Supreme Court software-patent case) · Works on my machine: SCO v. IBM (the insider joke: the case that wouldn't die)
  - source: Category:Fair use case law (52), Category:United States computer case law, Category:Software patent case law, Category:United States Internet case law, EFF's case archive
  - why: entirely new territory (law), and each answer is a story: Game Genie, DeCSS, Steve Jackson Games, the Java API
  - risks: matching (v. / vs / versus, party order flips on appeal, short names like "Oracle v. Google"); US-centric unless EU cases are added (Microsoft v. Commission, Google Spain); the head is thin past the five above. overlap.py: no live category at 10%.
  - mined: Fair use case law · 52 members · head 1126 · covered 0%
- [ ] **25. Name a statistics package** · `stats-software` · data-graphics-algorithms · entry 2 · ~120
  - head: SPSS, SAS, Stata, R, Minitab
  - tail: JMP → GraphPad Prism → PSPP → JASP → jamovi → WinBUGS → S-PLUS → Statistica
  - Bit Flip: BMDP (UCLA, 1960s, one of the first stats packages) · Works on my machine: Excel (the joke pick statisticians groan at)
  - source: Category:Statistical software, "List of statistical software", "Comparison of statistical packages" (a clean table); adjacent to the mined Data and information visualization software
  - why: applied computing for science and social science; everyone who took a stats class has a head answer
  - risks: **borderline duplicate**: domain-specific-language already has SAS, Stata, EViews, gretl (4/17, 24%, just under the 25% bar) and programming-language has SAS, Stata, S-PLUS; R is a language. Consider a narrower prompt or drop it.
  - mined: Data and information visualization software · 169 members · head 5791 · covered 11%
- [x] **26. Name a portable media player** · `portable-media-player` · everyday-computing · entry 1 · ~150
  - head: iPod, Zune, Walkman, Creative Zen, SanDisk Sansa
  - tail: iPod Shuffle → iRiver H120 → Cowon D2 → Creative Nomad Jukebox → Rio PMP300 → Archos Jukebox
  - Bit Flip: MPMan (Saehan's 1998 F10, the first mass-produced MP3 player) · Works on my machine: none
  - source: Category:Portable media players (193), Category:Digital audio players, Category:Touchscreen portable media players (186), "List of iPod models"
  - why: pure 2000s nostalgia with a real tail (Rio, Nomad, iRiver, Cowon, Rockbox-era hardware)
  - risks: digital only (cassette Walkman and Discman out; Sony's digital Walkman line in); handheld consoles out (PSP and Vita sit in the mined category and score in video-game-console); iPod generations as aliases; next to round-2 `pda` and `pre-iphone-phone` it adds another gadget list. overlap.py: no live category at 10%.
  - mined: Portable media players · 193 members · head 18187 · covered 3% (also Touchscreen portable media players · 186 members · head 16423 · covered 0%)
  - note: build at most two of tablet, portable-media-player and round-2 `pda`
- [ ] **27. Name a tablet** · `tablet` · everyday-computing · entry 1 · ~150
  - head: iPad, Microsoft Surface, Galaxy Tab, Kindle Fire, Nexus 7
  - tail: HP TouchPad → BlackBerry PlayBook → Motorola Xoom → JooJoo → reMarkable
  - Bit Flip: GRiDPad (1989, the first commercial tablet) · Works on my machine: Dynabook (Alan Kay's 1972 concept, the insider pick)
  - source: Category:Tablet computers (580, noisy: phones and OSes leak in), "List of tablet computers"
  - why: an easy head, and a tail of famous flops (TouchPad fire sale, PlayBook, JooJoo, Courier)
  - risks: Apple Newton and Palm devices overlap round-2 `pda`; convertibles overlap round-2 `laptop`; e-readers (Kindle, Nook) in or out; generations collapse into lines. This is the weakest of the gadget lists: build at most two of tablet, portable-media-player and pda.
  - mined: Tablet computers · 580 members · head 59159 · covered 6%
  - note: build at most two of tablet, portable-media-player and round-2 `pda`
- [x] **28. Name a bytecode virtual machine** · `process-vm` · languages-tools · entry 3 · ~100
  - head: JVM, CLR, BEAM, Dalvik
  - tail: HotSpot → GraalVM → Parrot → YARV → Z-machine → P-code machine → Warren Abstract Machine
  - Bit Flip: SECD machine (Landin's 1964 abstract machine) · Works on my machine: Z-machine (the insider pick: Infocom's VM for Zork)
  - source: Category:Java virtual machine (51), Category:Virtual machines, Category:Stack machines, "Comparison of application virtual machines"
  - why: a programmer's head, and a tail through game VMs (SCUMM, Z-machine), Prolog, and the p-code that ported Pascal everywhere
  - risks: scattered cross-tags: programming-language (WebAssembly, GraalVM, SCUMM, Squeak 4/18), instruction-set-architecture (JVM, WebAssembly), computational-model (WAM, SECD), and javascript-engine owns V8 and friends; process VM vs interpreter vs runtime needs a crisp Accepts line.
  - mined: Java virtual machine · 51 members · head 991 · covered 16%
- [ ] **29. Name a denial-of-service attack** · `dos-attack` · hardware-security-history · entry 2 · ~70
  - head: SYN flood, ping of death, fork bomb, zip bomb, Slowloris
  - tail: Smurf attack → Teardrop attack → billion laughs → WinNuke → HashDoS → NTP amplification → HTTP/2 Rapid Reset → Shrew attack
  - Bit Flip: Shrew attack (the 2003 low-rate TCP attack that times bursts to the retransmission timeout) · Works on my machine: none (the fork bomb is head, not an insider pick)
  - source: mined from Wikipedia "Denial-of-service attacks". Also harvest the DoS sections of CAPEC, the "Denial-of-service attack" article's technique list, and CVE names for named DoS bugs
  - why: the 90s "nukes" (Smurf, Teardrop, WinNuke), the shell one-liner fork bomb and modern amplification attacks make a fun spread for sysadmins and security people.
  - risks: the tail is thinner than the other picks (~70). Answers are spread across live banks: billion laughs and ReDoS in bug, Slowloris in web-attack, ping of death in software-failure, Mirai and TFN in malware-family. That is 6/17 overall, but at most 2/17 (12%) in any one category, so below the near-duplicate line. The scope must exclude tools and botnets (LOIC, Mirai) and events (the Dyn attack), or they collide with malware-family and it-outage.
  - mined: Denial-of-service attacks · 98 members · head 9347 · covered 21%
- [ ] **30. Name a circuit design or simulation program** · `eda-tool` · hardware-security-history · entry 3 · ~150
  - head: KiCad, LTspice, Eagle, Logisim, Fritzing
  - tail: Altium Designer → OrCAD → Quartus → Vivado → ModelSim → gEDA → Magic
  - Bit Flip: Magic (Berkeley's 1980s VLSI layout editor, still used for open-source chip tape-outs today) · Works on my machine: none
  - source: Category:Electronic design automation software. Also Wikipedia's "Comparison of EDA software", "List of free electronics circuit simulators" and "List of HDL simulators", the FPGA vendors' toolchains, and Debian's `electronics` section (popcon gives a popularity signal for tiers).
  - why: covers hobby electronics (KiCad, Fritzing), CS coursework (Logisim) and real chip design (Virtuoso, Design Compiler). A real tail, and a hardware-meets-software corner the bank lacks: it has the languages (`hardware-description-language`) but not the tools.
  - risks: a thin head for pure software players (entry 3). Keep the HDLs out: they are live `hardware-description-language` (23 of the mined EDA category's covered members are HDLs). SPICE is in live `domain-specific-language` and Yosys in live `compiler` (cross-tags). Tinkercad also fits round-2 `3d-modeling-software`. Vendor names (Cadence, Synopsys, Mentor) are companies: decide whether a bare vendor scores. Overlap: 2/16 examples (SPICE, Yosys).
  - mined: Category:Electronic design automation software · 86 members · head 3510 · covered 7% (+ Category:Electronic design automation · 352 · head 7377 · covered 12%)
- [ ] **31. Name a programming game** · `programming-game` · languages-tools · entry 3 · ~70
  - head: Human Resource Machine, TIS-100, Shenzhen I/O, Screeps, Exapunks
  - tail: Core War → Robocode → SpaceChem → Turing Complete → Bitburner → Colobot → while True: learn() → RobotWar
  - Bit Flip: RobotWar (Silas Warner's 1981 Apple II game and the ancestor of Robocode) · Works on my machine: none
  - source: mined from Wikipedia "Programming games". Also harvest Category:Zachtronics games, Wikipedia's "Programming game" list, and Steam's "Programming" tag (requires a Wikipedia article)
  - why: Zachtronics fans get a full head, and Core War and RobotWar reward history buffs. It is programmer culture rather than pop culture.
  - risks: the head is thin for non-gamers (entry 3). Hacking-themed games without real code (Uplink, Hacknet) and puzzle games (Opus Magnum) need a clear in/out line: I suggest the player must write instructions the game executes. The set is small (~70) and Karel is already in programming-language and domain-specific-language. Overlap: 1/20.
  - mined: Programming games · 41 members · head 2125 · covered 10%
- [ ] **32. Name a demoscene group or production** · `demoscene` · data-graphics-algorithms · entry 4 · ~300
  - head: Second Reality, Future Crew, Farbrausch, .kkrieger, State of the Art
  - tail: Fairlight → Conspiracy → Elevated → Kefrens → Haujobb
  - Bit Flip: 8088 MPH (2015 demo that squeezed impossible colours out of an IBM PC's CGA card) · Works on my machine: none
  - source: Demozoo (clean, open data on groups, prods and party results), pouet.net thumbs for rarity, Category:Demogroups, Category:Demoscene productions; adjacent to mined New media art
  - why: the purest computing-art subculture, on-theme for a pixel-art game, with a deep tail and an excellent rarity signal (pouet thumbs)
  - risks: thin head for an ordinary programmer (entry 4); mixes groups and productions (two kinds in one prompt); cracking groups (Razor 1911, Fairlight) may also land in round-2 `hacker-group`. overlap.py: no live category at 10%.
  - mined: New media art (adjacent seed) · 467 members · head 23194 · covered 2%
- [ ] **33. Name a fictional computer or AI** · `fictional-computer` · everyday-computing · entry 1 · ~120
  - head: HAL 9000, Skynet, JARVIS, GLaDOS, WOPR
  - tail: Deep Thought → KITT → Multivac → SHODAN → Wintermute → Colossus → AM → HOLMES IV
  - Bit Flip: HOLMES IV ("Mike" from Heinlein's The Moon Is a Harsh Mistress) · Works on my machine: none
  - source: mined from Wikipedia "Fictional computers". Also harvest "List of fictional computers" (a long, maintained list) and "List of fictional artificial intelligences"
  - why: a huge, easy head with a real sci-fi tail, and it fits hacker culture (WOPR, Deep Thought). This is the one culture pick that is about computers themselves.
  - risks: the owner may read it as pop culture, which is why it is ranked last. Scope fuzz between computers and robots/androids (Data, R2-D2) needs a rule: a computer or disembodied AI only. Alias collisions: SHODAN with search-engine, Wintermute with game-engine, Cortana with chatbot (the real assistant is named after the fictional one). Overlap: 0/12 real.
  - mined: Fictional computers · 109 members · head 15165 · covered 5%
- [ ] **34. Name a logic** · `formal-logic` · data-graphics-algorithms · entry 3 · ~100 (not mined)
  - head: Boolean logic, first-order logic, propositional logic, fuzzy logic, temporal logic
  - tail: modal logic → linear temporal logic → computation tree logic → intuitionistic logic → description logic → three-valued logic → paraconsistent logic → deontic logic
  - Bit Flip: paraconsistent logic (a logic in which a contradiction doesn't make everything true) · Works on my machine: none
  - source: Wikipedia Category:Systems of formal logic, Category:Non-classical logic, Category:Modal logic, Stanford Encyclopedia of Philosophy entry titles; model-checker docs (LTL, CTL, CTL*, μ-calculus) for the CS side
  - why: logic is the bit of theory programmers actually use (Boolean logic, SQL's three-valued NULL logic, LTL in TLA+/model checking), with a deep philosophical tail.
  - risks: overlap 4/25 (16%) with proof-system (Hoare, separation, linear, dynamic logic score there). If the owner sees proof-system as "logics", re-scope or drop this. The philosophy tail (deontic, epistemic) may feel off-topic. It's the weakest keep.
  - mined: not mined (pointed at by Automated theorem proving / Automated reasoning members)
- [ ] **35. Name a computer terminal (the hardware)** · `hardware-terminal` · hardware-security-history · entry 4 · ~120 · *(re-scoped from mined "DEC hardware")*
  - head: VT100, VT220, IBM 3270, Teletype Model 33, ADM-3A
  - tail: VT52 → Wyse 60 → Tektronix 4014 → Hazeltine 1500 → IBM 2741 → Datapoint 3300
  - Bit Flip: Datapoint 3300 (a glass teletype whose maker's next machine, the Datapoint 2200, set the design of the Intel 8008 and so of x86) · Works on my machine: none
  - source: Category:DEC hardware (the VT series), Category:Computer terminals, vt100.net's manuals. The cleanest source is ncurses' `terminfo.src`: hundreds of real terminal models, each named and dated, so membership is almost free.
  - why: lore programmers still live with: vi's hjkl and ~ come from the ADM-3A keyboard, ANSI escapes from the VT100, `$TERM` and `tty` from the Teletype. It is history, not trivia about specs.
  - risks: a thin head beyond VT100 and 3270; entry 4. It is a twin of round-2 `workstation` (also "a weak head for players"): run at most one. Brand overlap: Wyse, Hazeltine, TeleVideo, Datapoint and Teletype are in live `defunct-computer-company` as companies, so decide whether a bare brand scores here (cross-tag). Live `terminal-emulator` has x3270 and xterm (emulators, not hardware: a clean line). Scope: rule printing terminals (ASR-33, DECwriter) in, and thin clients (Sun Ray) and videotex (Minitel, likely in round-2 `pre-web-online-service`) out. Overlap: 0/12 examples score as terminals in the live bank.
  - mined: Category:DEC hardware · 67 members · head 776 · covered 19% (dec-computer 5: the computers, not the terminals)
  - note: twin of round-2 `workstation`: run at most one
- [ ] **36. Name a bioinformatics tool** · `bioinformatics-tool` · data-graphics-algorithms · entry 4 · ~250
  - head: BLAST, AlphaFold, PyMOL, Biopython, Bioconductor
  - tail: Clustal → HMMER → SAMtools → BWA → Bowtie → GATK → MrBayes
  - Bit Flip: PHYLIP (Felsenstein's 1980 phylogenetics package) · Works on my machine: Foldit (the protein-folding game, the joke/insider pick)
  - source: Category:Bioinformatics software (237), Category:Computational biology (461), Bioconductor package list, bio.tools (filtered to tools with Wikipedia articles)
  - why: the computing-in-science breadth the brief asks for, with a huge real tail
  - risks: thin head (BLAST, AlphaFold, PyMOL; then it falls off fast); algorithms (Smith–Waterman, Needleman–Wunsch) belong to string-matching / dynamic-programming-problem, and file formats (FASTA, SAM) are out; Folding@home / Rosetta@home are volunteer projects, in only as tools. overlap.py: no live category at 10%.
  - mined: Bioinformatics software · 237 members · head 1113 · covered 5%


## E. Rejected before (don't re-propose)

- **Map projection** (round 3, 2026-12-02): already retired; "a one-off oddball of cartography". Kept retired for
  now; could come back if a better way to integrate it turns up.

From the 2026-11-29 sheet and the triage cuts:

- **HTML element**: "Too obscure for the head."
- **Programmer folklore/jargon**: "definitions are hard."
- **Word processor, image editor**: "Too little of a tail, not rewarding enough." **Pointing device**: "Not
  rewarding enough."
- **Cryptocurrency**: "fluctuates too much and meme coin drops etc. are hard to keep up with."
- **Famous video game glitch**: "'Famous' and 'rare' are somewhat contradictory."
- **Language named after a woman**: "small set."
- Kept as conditions on built ones: emulator ("define sources well and upfront … have a criterion"); Windows version
  (state up front whether canary and debug builds count).
- Triage cuts: ioctl, NVMe, Mach-O, TLS extension, DHCP option, BGP attribute, EAP method, TPM2, UEFI protocol, Windows
  kernel object type, KDF, logic gate, public-key encryption scheme, mesh simplification, query-optimization technique,
  interconnect topology, vim plugin.

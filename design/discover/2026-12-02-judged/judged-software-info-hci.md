# Judged: software / information systems / HCI slice (77 mined candidates)

Ranked by the owner's weights: an open head with a deep tail, a clean source, no overlap, then vetting load.
Overlap was checked with `scripts/bank/overlap.py sheet` on each item's examples (head + tail + Bit Flip), against
the live bank only; round-2 pending ids are named by hand. Kept: 19 prompts, built from 25 mined categories (merged and re-scoped). Every other mined category is in Dropped (57 lines; a few say which keep they were merged into).

## Keep

- [ ] **1. Name a VR or AR headset** · `xr-headset` · everyday-computing · entry 1 · ~120
  - head: Oculus Rift, Meta Quest, HTC Vive, PlayStation VR, Apple Vision Pro
  - tail: Valve Index → HoloLens → Google Glass → Magic Leap → Forte VFX1 → VPL EyePhone
  - Bit Flip: Sword of Damocles (Sutherland's 1968 ceiling-hung headset, the first; a perfect history deep cut) · Works on my machine: Virtual Boy (the flop everyone jokes about)
  - source: Category:Virtual reality headsets, Category:Mixed reality headsets, Category:Smartglasses, "Comparison of virtual reality headsets" (one clean table); mined from Virtual reality and Ambient intelligence
  - why: everyone can name three, and the tail runs back through 1990s arcade VR (Virtuality) to 1968; HCI is thin in the bank
  - risks: Virtual Boy also scores in video-game-console and video-game-console-1990s (one name, fine as the WOMM); model vs line (Quest 2/3/Pro: lines, generations as aliases); Google Cardboard and phone holders in or out (propose in); smart glasses (Google Glass, Ray-Ban Meta) in. overlap.py: no live category at 10%; check round-2 `console-accessory` for PS VR.
  - mined: Virtual reality · 610 members · head 32368 · covered 10% (also Ambient intelligence · 201 members · head 16009 · covered 11%)

- [ ] **2. Name a programming language designer** · `language-designer` · hardware-security-history · entry 2 · ~250
  - head: Guido van Rossum, Dennis Ritchie, Bjarne Stroustrup, James Gosling, Brendan Eich
  - tail: Yukihiro Matsumoto → Rich Hickey → Graydon Hoare → Roberto Ierusalimschy → Chuck Moore → Andrew Kelley → Urban Müller
  - Bit Flip: Jean Ichbiah (designed Ada; everyone knows Ada Lovelace, nobody the designer) · Works on my machine: none (people category)
  - source: Category:Programming language designers (129); better, Wikidata "designed by" (P287) over the live programming-language bank, which gives a clean list and a link from each designer to their language
  - why: "who made the language you use" is a reflex every programmer has; the tail walks the language bank backwards (Lua → Ierusalimschy, Forth → Moore, Brainfuck → Müller)
  - risks: cross-tags with turing-award-winner (Ritchie, Thompson, Backus, McCarthy, Wirth, Kay, Liskov, Iverson, Nygaard, Dahl: ~20 of ~250, about 8%; a sample stuffed with them hit 5/16); woman-in-computing (Hopper, Sammet, Liskov, Goldberg). Committee languages (ALGOL, COBOL) give several names each. overlap.py on a representative sample: below 10% everywhere.
  - mined: Programming language designers · 129 members · head 18273 · covered 15%

- [ ] **3. Name a music-making program** · `music-software` · everyday-computing · entry 1 · ~250
  - head: GarageBand, FL Studio, Ableton Live, Audacity, Logic Pro
  - tail: Reaper → FastTracker 2 → Impulse Tracker → LSDJ → Renoise → LilyPond → Bitwig Studio
  - Bit Flip: ProTracker (the 1990 Amiga tracker that defined the MOD scene) · Works on my machine: Mario Paint (its composer mode, the joke pick)
  - source: Category:Digital audio workstation software, Category:Audio trackers, Category:Scorewriters, Category:Audio editing software, "List of music software"; not mined directly (adjacent to New media art), added because music is a breadth gap
  - why: a big untouched area: DAWs for the head, trackers and Game Boy music tools for the tail, notation software (Sibelius, MuseScore) for a third road in
  - risks: scope excludes audio programming languages: Csound, Max/MSP, SuperCollider, Pure Data, ChucK and MUSIC-N already score in programming-language (6/19 in a first draft, the reason they are out); plugins and VST synths (Serum, Massive) out; DJ software (Traktor, Serato, VirtualDJ) needs a ruling, propose in. With the languages excluded, overlap.py finds nothing at 10%.
  - mined: New media art (adjacent seed) · 467 members · head 23194 · covered 2%

- [ ] **4. Name a browser game** · `browser-game` · everyday-computing · entry 1 · ~300
  - head: Wordle, Cookie Clicker, Agar.io, Slither.io, 2048
  - tail: QWOP → Line Rider → Neopets → Kingdom of Loathing → Universal Paperclips → A Dark Room
  - Bit Flip: Candy Box! (2013 ASCII-art idle game, a cult deep cut) · Works on my machine: krillion (the game nullion is modeled on, the insider pick; a hand-added answer, it has no Wikipedia article)
  - source: Category:Browser games (790), Category:Flash games, Category:Browser-based multiplayer online games, Category:Incremental games
  - why: a near-universal head, and Flash, Shockwave, Java applets and HTML5 make it web-tech history, not just games
  - risks: the owner held back `mmorpg` as "game culture, not computing", and the same doubt applies here; the scope rule is "played in a browser at release" (Wikipedia lists Genshin Impact and The Binding of Isaac by noise); browser MMOs (RuneScape, Club Penguin) overlap round-2 `mmorpg`. overlap.py: no live category at 10%.
  - mined: Browser games · 790 members · head 33987 · covered 2%

- [ ] **5. Name a payment system** · `payment-system` · everyday-computing · entry 1 · ~200
  - head: PayPal, Apple Pay, Venmo, Stripe, Zelle, Cash App
  - tail: M-Pesa → Alipay → UPI → Pix → iDEAL → SWIFT → ACH
  - Bit Flip: DigiCash (David Chaum's 1989 cryptographic e-cash, Bitcoin's ancestor) · Works on my machine: Flooz (the Whoopi Goldberg-advertised dot-com currency, the joke pick)
  - source: Category:Electronic funds transfer (348), Category:Online payments, Category:Mobile payment, Category:Payment systems; Online banks (79) mined alongside
  - why: everyone pays with something; the tail goes worldwide (Pix, UPI, Swish, iDEAL) and into back-office rails (SWIFT, ACH, Fedwire) and dead dot-com money
  - risks: **no cryptocurrencies**, because the owner rejected that category ("fluctuates too much"), and the prompt has to say so; banks and neobanks (Revolut, Monzo) out; card networks (Visa, Mastercard) in. overlap.py: no live category at 10%.
  - mined: Electronic funds transfer · 348 members · head 39738 · covered 3% (also Online banks · 79 members · head 8729 · covered 5%)

- [ ] **6. Name a CAD program** · `cad-software` · data-graphics-algorithms · entry 2 · ~150
  - head: AutoCAD, SolidWorks, SketchUp, Fusion 360, Tinkercad
  - tail: FreeCAD → CATIA → Revit → Onshape → KiCad → BRL-CAD
  - Bit Flip: Sketchpad (Sutherland, 1963, the first interactive CAD program) · Works on my machine: OpenSCAD (the insider pick: CAD you write as code)
  - source: Category:Computer-aided design software (504, noisy: Wikipedia files game engines here, which is why 12% looks covered), "List of computer-aided design software", "Comparison of CAD editors for architecture, engineering and construction"
  - why: applied computing in engineering and architecture, a solid tail (CATIA, NX, Pro/ENGINEER, MicroStation, ArchiCAD), and maker-scene entry points (Tinkercad, OpenSCAD)
  - risks: overlaps round-2 `3d-modeling-software` (SketchUp, Rhino, Blender would sit on the border): build one or rule CAD vs DCC up front; EDA (KiCad, Eagle, Altium) in or out needs a ruling. overlap.py: no live category at 10% (Blender is in game-engine, which is why it was kept out of the examples).
  - mined: Computer-aided design software · 504 members · head 14974 · covered 12% (also Computer-aided design · 481 members · head 11035 · covered 9%)

- [ ] **7. Name a map projection** · `map-projection` · data-graphics-algorithms · entry 2 · ~90
  - head: Mercator, Robinson, Winkel tripel, Web Mercator
  - tail: Mollweide → Goode homolosine → Dymaxion → AuthaGraph → Waterman butterfly → Spilhaus
  - Bit Flip: Peirce quincuncial (C. S. Peirce's 1879 conformal square map) · Works on my machine: Gall–Peters (typed to seem smart; the West Wing and xkcd 977 joke)
  - source: "List of map projections" (one clean table of ~90 rows), Category:Map projections; PROJ's projection list (`proj -l`) for the GIS tail
  - why: a ready-made joke culture (xkcd's "what your favorite map projection says about you"), a clean finite source, and the only maps prompt that feels like trivia
  - risks: computing link is GIS (Web Mercator / EPSG:3857, PROJ), so it may read as geography; aliases (Plate carrée = equirectangular, Peters = Gall–Peters). overlap.py: no live category at 10%.
  - mined: Cartography · 1360 members · head 25935 · covered 1%

- [ ] **8. Name a map app or GIS program** · `map-software` · everyday-computing · entry 1 · ~150
  - head: Google Maps, Google Earth, Apple Maps, Waze, MapQuest
  - tail: OpenStreetMap → ArcGIS → QGIS → GRASS GIS → Microsoft Streets & Trips → NASA World Wind
  - Bit Flip: Aspen Movie Map (MIT, 1978, Street View's ancestor) · Works on my machine: none
  - source: Category:Geographic information systems (265), Category:Free GIS software, Category:Web mapping, Category:Satellite navigation software, "List of geographic information systems software"
  - why: consumer maps for the head, professional GIS and dead desktop atlases (Streets & Trips, Encarta's map, MapPoint) for the tail
  - risks: libraries (Leaflet, GDAL) and PostGIS (round-2 `postgres-extension`) in or out; satnav brands (TomTom, Garmin) are devices, not programs; some Google map products may also be in round-2 `killed-by-google`. overlap.py: no live category at 10%.
  - mined: Geographic information systems · 265 members · head 9730 · covered 5%

- [ ] **9. Name a wiki** · `wiki` · everyday-computing · entry 1 · ~200
  - head: Wikipedia, Fandom, wikiHow, Wiktionary, TV Tropes
  - tail: Uncyclopedia → Rosetta Code → Citizendium → Memory Alpha → MeatballWiki
  - Bit Flip: WikiWikiWeb (Ward Cunningham's 1995 original on c2.com) · Works on my machine: ArchWiki (the insider pick, "read the Arch wiki")
  - source: Category:Wikis (211), Category:Wiki communities, "List of wikis"; optional engines from "Comparison of wiki software"
  - why: a head anyone types, a nerdy middle (ArchWiki, Rosetta Code, esolangs.org) and wiki history at the bottom
  - risks: the scope rule is "has its own Wikipedia article", or Fandom's thousands of wikis flood it; engines (MediaWiki, Confluence, DokuWiki, TiddlyWiki) in or out needs a ruling (MediaWiki and DokuWiki cross-tag markup-language 2/16); WikiLeaks is not a wiki. overlap.py: below 25%.
  - mined: Wikis · 211 members · head 69800 · covered 1%

- [ ] **10. Name a portable media player** · `portable-media-player` · everyday-computing · entry 1 · ~150
  - head: iPod, Zune, Walkman, Creative Zen, SanDisk Sansa
  - tail: iPod Shuffle → iRiver H120 → Cowon D2 → Creative Nomad Jukebox → Rio PMP300 → Archos Jukebox
  - Bit Flip: MPMan (Saehan's 1998 F10, the first mass-produced MP3 player) · Works on my machine: none
  - source: Category:Portable media players (193), Category:Digital audio players, Category:Touchscreen portable media players (186), "List of iPod models"
  - why: pure 2000s nostalgia with a real tail (Rio, Nomad, iRiver, Cowon, Rockbox-era hardware)
  - risks: digital only (cassette Walkman and Discman out; Sony's digital Walkman line in); handheld consoles out (PSP and Vita sit in the mined category and score in video-game-console); iPod generations as aliases; next to round-2 `pda` and `pre-iphone-phone` it adds another gadget list. overlap.py: no live category at 10%.
  - mined: Portable media players · 193 members · head 18187 · covered 3% (also Touchscreen portable media players · 186 members · head 16423 · covered 0%)

- [ ] **11. Name a graphics card** · `graphics-card` · hardware-security-history · entry 2 · ~200
  - head: GeForce RTX 4090, Radeon, Voodoo, GeForce 256, GeForce GTX 1080
  - tail: Riva TNT → Matrox Millennium → S3 ViRGE → Rendition Vérité → Tseng ET4000 → Hercules Graphics Card
  - Bit Flip: Intel i740 (Intel's forgotten 1998 discrete card) · Works on my machine: Larrabee (the insider joke: the card that never shipped)
  - source: Category:Nvidia graphics processors (34), Category:Graphics cards, Category:Graphics chips, "List of Nvidia graphics processing units" and the AMD list (clean tables), TechPowerUp GPU Database
  - why: gamers and PC builders own the head; the 1990s 3D-card war gives the tail
  - risks: granularity (a series vs an SKU: propose series plus iconic SKUs, SKUs aliasing up); IBM adapters (MDA, CGA, EGA, VGA) are cards but also display standards, overlapping round-2 `display-resolution`; Voodoo and Larrabee cross-tag gpu-microarchitecture (2/16); 3dfx and Matrox the companies are in defunct-computer-company.
  - mined: Nvidia graphics processors · 34 members · head 10561 · covered 3%

- [ ] **12. Name a tech court case** · `tech-court-case` · hardware-security-history · entry 3 · ~150
  - head: Google v. Oracle, United States v. Microsoft, A&M Records v. Napster, Epic Games v. Apple, MGM v. Grokster
  - tail: Sega v. Accolade → Sony v. Connectix → Lotus v. Borland → Apple v. Franklin → Bernstein v. United States → Lewis Galoob Toys v. Nintendo
  - Bit Flip: Gottschalk v. Benson (1972, the first US Supreme Court software-patent case) · Works on my machine: SCO v. IBM (the insider joke: the case that wouldn't die)
  - source: Category:Fair use case law (52), Category:United States computer case law, Category:Software patent case law, Category:United States Internet case law, EFF's case archive
  - why: entirely new territory (law), and each answer is a story: Game Genie, DeCSS, Steve Jackson Games, the Java API
  - risks: matching (v. / vs / versus, party order flips on appeal, short names like "Oracle v. Google"); US-centric unless EU cases are added (Microsoft v. Commission, Google Spain); the head is thin past the five above. overlap.py: no live category at 10%.
  - mined: Fair use case law · 52 members · head 1126 · covered 0%

- [ ] **13. Name an AI program from before 2012** · `classic-ai-program` · hardware-security-history · entry 3 · ~120
  - head: ELIZA, Deep Blue, Watson, SHRDLU, MYCIN
  - tail: DENDRAL → Logic Theorist → General Problem Solver → Shakey → TD-Gammon → Chinook → AARON
  - Bit Flip: MENACE (Donald Michie's 1961 noughts-and-crosses learner made of matchboxes) · Works on my machine: Cyc (the insider joke: common sense, any decade now)
  - source: Category:History of artificial intelligence, Category:Expert systems, Category:Game artificial intelligence, "Timeline of artificial intelligence"; mined from Applied machine learning and Artificial intelligence
  - why: the cut-off keeps out the churning LLM era (chatbot owns it) and leaves GOFAI: expert systems, game players, robots, art programs
  - risks: ELIZA, PARRY and Racter cross-tag chatbot (3/17); Deep Blue may land in round-2 `chess-engine`; "program" vs "system" vs robot (Shakey) needs one line in the Accepts. overlap.py: below 25%.
  - mined: Applied machine learning · 113 members · head 35799 · covered 11% (also Artificial intelligence · 1533 members · head 358944 · covered 6%)

- [ ] **14. Name a CMS or website builder** · `cms` · languages-tools · entry 1 · ~200
  - head: WordPress, Drupal, Joomla, Wix, Squarespace
  - tail: Ghost → Movable Type → Plone → Textpattern → PHP-Nuke → Mambo
  - Bit Flip: Slash (Slashdot's engine, "Slashcode") · Works on my machine: none
  - source: Category:Content management systems, "List of content management systems", Category:Website builders; mined from Blogging (271) and PHP frameworks (45)
  - why: every web developer has fought one; the tail is the early-2000s PHP portal era
  - risks: scope rule is "software you run or a site builder", not hosted communities: Tumblr, LiveJournal and GeoCities score in social-network (3/18 in a first draft); static site generators (Hugo, Jekyll) are their own live category, so they're out; headless CMSes (Strapi, Contentful) in.
  - mined: Blogging · 271 members · head 31304 · covered 16%

- [ ] **15. Name a tablet** · `tablet` · everyday-computing · entry 1 · ~150
  - head: iPad, Microsoft Surface, Galaxy Tab, Kindle Fire, Nexus 7
  - tail: HP TouchPad → BlackBerry PlayBook → Motorola Xoom → JooJoo → reMarkable
  - Bit Flip: GRiDPad (1989, the first commercial tablet) · Works on my machine: Dynabook (Alan Kay's 1972 concept, the insider pick)
  - source: Category:Tablet computers (580, noisy: phones and OSes leak in), "List of tablet computers"
  - why: an easy head, and a tail of famous flops (TouchPad fire sale, PlayBook, JooJoo, Courier)
  - risks: Apple Newton and Palm devices overlap round-2 `pda`; convertibles overlap round-2 `laptop`; e-readers (Kindle, Nook) in or out; generations collapse into lines. This is the weakest of the gadget lists: build at most two of tablet, portable-media-player and pda.
  - mined: Tablet computers · 580 members · head 59159 · covered 6%

- [ ] **16. Name a bytecode virtual machine** · `process-vm` · languages-tools · entry 3 · ~100
  - head: JVM, CLR, BEAM, Dalvik
  - tail: HotSpot → GraalVM → Parrot → YARV → Z-machine → P-code machine → Warren Abstract Machine
  - Bit Flip: SECD machine (Landin's 1964 abstract machine) · Works on my machine: Z-machine (the insider pick: Infocom's VM for Zork)
  - source: Category:Java virtual machine (51), Category:Virtual machines, Category:Stack machines, "Comparison of application virtual machines"
  - why: a programmer's head, and a tail through game VMs (SCUMM, Z-machine), Prolog, and the p-code that ported Pascal everywhere
  - risks: scattered cross-tags: programming-language (WebAssembly, GraalVM, SCUMM, Squeak 4/18), instruction-set-architecture (JVM, WebAssembly), computational-model (WAM, SECD), and javascript-engine owns V8 and friends; process VM vs interpreter vs runtime needs a crisp Accepts line.
  - mined: Java virtual machine · 51 members · head 991 · covered 16%

- [ ] **17. Name a statistics package** · `stats-software` · data-graphics-algorithms · entry 2 · ~120
  - head: SPSS, SAS, Stata, R, Minitab
  - tail: JMP → GraphPad Prism → PSPP → JASP → jamovi → WinBUGS → S-PLUS → Statistica
  - Bit Flip: BMDP (UCLA, 1960s, one of the first stats packages) · Works on my machine: Excel (the joke pick statisticians groan at)
  - source: Category:Statistical software, "List of statistical software", "Comparison of statistical packages" (a clean table); adjacent to the mined Data and information visualization software
  - why: applied computing for science and social science; everyone who took a stats class has a head answer
  - risks: **borderline duplicate**: domain-specific-language already has SAS, Stata, EViews, gretl (4/17, 24%, just under the 25% bar) and programming-language has SAS, Stata, S-PLUS; R is a language. Consider a narrower prompt or drop it.
  - mined: Data and information visualization software · 169 members · head 5791 · covered 11%

- [ ] **18. Name a demoscene group or production** · `demoscene` · data-graphics-algorithms · entry 4 · ~300
  - head: Second Reality, Future Crew, Farbrausch, .kkrieger, State of the Art
  - tail: Fairlight → Conspiracy → Elevated → Kefrens → Haujobb
  - Bit Flip: 8088 MPH (2015 demo that squeezed impossible colours out of an IBM PC's CGA card) · Works on my machine: none
  - source: Demozoo (clean, open data on groups, prods and party results), pouet.net thumbs for rarity, Category:Demogroups, Category:Demoscene productions; adjacent to mined New media art
  - why: the purest computing-art subculture, on-theme for a pixel-art game, with a deep tail and an excellent rarity signal (pouet thumbs)
  - risks: thin head for an ordinary programmer (entry 4); mixes groups and productions (two kinds in one prompt); cracking groups (Razor 1911, Fairlight) may also land in round-2 `hacker-group`. overlap.py: no live category at 10%.
  - mined: New media art (adjacent seed) · 467 members · head 23194 · covered 2%

- [ ] **19. Name a bioinformatics tool** · `bioinformatics-tool` · data-graphics-algorithms · entry 4 · ~250
  - head: BLAST, AlphaFold, PyMOL, Biopython, Bioconductor
  - tail: Clustal → HMMER → SAMtools → BWA → Bowtie → GATK → MrBayes
  - Bit Flip: PHYLIP (Felsenstein's 1980 phylogenetics package) · Works on my machine: Foldit (the protein-folding game, the joke/insider pick)
  - source: Category:Bioinformatics software (237), Category:Computational biology (461), Bioconductor package list, bio.tools (filtered to tools with Wikipedia articles)
  - why: the computing-in-science breadth the brief asks for, with a huge real tail
  - risks: thin head (BLAST, AlphaFold, PyMOL; then it falls off fast); algorithms (Smith–Waterman, Needleman–Wunsch) belong to string-matching / dynamic-programming-problem, and file formats (FASTA, SAM) are out; Folding@home / Rosetta@home are volunteer projects, in only as tools. overlap.py: no live category at 10%.
  - mined: Bioinformatics software · 237 members · head 1113 · covered 5%

(#15 tablet is conditional on the gadget-list ruling; #17 stats-software sits just under the duplicate bar.)

## Dropped

- Archaeological corpora → not computing (Dead Sea Scrolls).
- New media art → fuzzy grab-bag (DeviantArt, NFTs, RWBY); used only as the seed for #3 music software and #18 demoscene.
- Electronic funds transfer, Online banks → merged into #5 payment-system (banks themselves are out).
- Computer-aided design software, Computer-aided design → merged into #6 cad-software.
- Cartography → re-scoped to #7 map-projection; the category itself is geography (Equator, Mason–Dixon line).
- Bioinformatics, Computational biology → merged into #19 bioinformatics-tool; as categories they are concepts and people.
- Avionics → defense companies and radar, not a named kind of software; DO-178C fits no prompt.
- Nuclear command and control → not computing.
- Enterprise architecture → concepts plus ERP vendors; "name an ERP system" has a dull, thin, vendor-only head.
- Cyberwarfare → its named parts already live in malware-family (61), software-failure, historical-cipher, plus round-2 hacker-group and data-breach.
- Data centers → too few named members (Colossus, Natick); not a kind players can list.
- Rankings → not computing.
- Computer vision researchers → ~130 names with a 5-person head; turing-award-winner and aapi-computing-pioneer already take the famous ones.
- Raster graphics editors → the owner already rejected "image editor" (too little tail).
- Artificial intelligence, Applied machine learning → re-scoped to #13 classic-ai-program; modern models churn and belong to chatbot.
- Natural language processing, Natural language generation, Machine translation → concepts plus LLMs; chatbot covers the named part (18% covered).
- Computer vision software → small mixed bag (MATLAB, OpenCV, Mathematica); programming-language and round-2 ml-framework absorb it.
- Virtual reality, Ambient intelligence → merged into #1 xr-headset.
- Biometrics → not a named-member kind (fingerprint, iris); mostly films.
- Nvidia graphics processors → widened into #11 graphics-card.
- Researchers of artificial life, Artificial life → ~50 names; the programs (Boids, Tierra, Langton's ant) overlap computational-model and round-2 game-of-life-pattern.
- Computer graphics → covered across shading-technique (39), image-filter, graphics-api; the rest is noise.
- Age verification → laws and licences, not computing kinds.
- Signal estimation → ~40 filters, the head is Kalman alone; image-filter takes the overlap.
- Social media campaigns, Social media accounts, X (social network) → not computing.
- Touchscreen portable media players, Portable media players → merged into #10 portable-media-player.
- Internet access → an ISP prompt mixes telcos and ISPs by country; the dial-up part is round-2 pre-web-online-service.
- Social networking services → social-network is live (149 members covered).
- Data and information visualization → same as round-2 `chart-type`.
- Data and information visualization software → BI tools (Tableau, Power BI) are a dull vendor list split between monitoring-system and round-2 dataviz-library; only the stats slice survives, as #17.
- Free and open-source software → a cut across the whole bank (28% covered).
- Graphical user interfaces → noise (Yahoo Mail, Stripe); the widget idea is round-2 `gui-widget`.
- Pointing devices → the owner already rejected it ("not rewarding enough").
- Network access → same as round-2 `vpn`.
- Crowdsourcing → a "volunteer computing project" prompt (SETI@home, Folding@home, GIMPS) has a two-name head; the rest is websites.
- Web services, Web applications, Interoperability → cuts across the bank (search-engine, instant-messenger, web-framework, programming-language), not a kind.
- Online advertising services and affiliate networks → a thin, dull head (AdSense, DoubleClick); Wikipedia noise.
- Email → split between malware-family (32), unix-daemon, network-protocol; the client part is round-2 `email-client`.
- Web browsers → web-browser is live (100 covered).
- Blogging, PHP frameworks → hosted blogs score in social-network; frameworks in web-framework; the CMS slice survives as #14.
- World Wide Web Consortium → near-duplicate: its standards are markup-language and domain-specific-language (16% covered), with round-2 web-api.
- Online chat → chatbot and instant-messenger are live (21% covered).
- Mashup songs → not computing.
- Email clients → same as round-2 `email-client`.
- Pre–World Wide Web online services → same as round-2 `pre-web-online-service`.
- Input/output → mixed devices; the named parts are round-2 barcode-symbology, keyboard-layout, and the rejected pointing devices.
- Recursion → fractals: same as round-2 `fractal`.
- Fair use case law → widened into #12 tech-court-case.
- Middleware → same as round-2 `message-broker`; the protocols are network-protocol (20% covered).
- Data synchronization → round-2 `cloud-storage` and `backup-tool` cover it.
- Software architecture → architectural-pattern and design-pattern are live.
- IT risk management → a compliance prompt (ISO 27001, PCI DSS, SOC 2, HIPAA) mixes laws, standards and frameworks; dry and hard to define.
- Domain-specific knowledge representation languages → ~50 metadata formats (BibTeX, MARC, Dublin Core); markup-language takes most.
- Synchronization → lock and concurrency-control-protocol are live; the rest is time standards and sync apps.
- Software performance management → monitoring-system is live (23% covered).
- Java virtual machine → widened into #16 process-vm.
- Job scheduling → mixes cron, HPC batch schedulers and workflow engines; unix-daemon, ci-service and round-2 cncf-project and iac-tool overlap.

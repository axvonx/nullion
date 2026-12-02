# Judged: culture / history / people / security slice (120 mined categories)

Ranked by the review-sheet weights: an easy head plus a deep tail, a clean source, no overlap, calendar value, low vetting.
Overlap was checked by grepping `bank/*/*.md` entry lines for the example answers. Most of the slice is pop culture,
law or umbrella noise. What survives is mostly re-scoped from a noisy parent category.

## KEEP

- [ ] **1. Name a character encoding** · `character-encoding` · os-systems · entry 2 · ~150
  - head: ASCII, UTF-8, UTF-16, Latin-1 (ISO 8859-1), EBCDIC
  - tail: Windows-1252 → Shift JIS → KOI8-R → Big5 → PETSCII → Baudot code → CESU-8 → WTF-8
  - Bit Flip: UTF-1 (the forgotten 1993 predecessor of UTF-8, which almost nobody knows existed) · Works on my machine: UTF-9 (RFC 4042's April Fools' encoding, a real RFC typed as a joke)
  - source: mined from Wikipedia "Encodings" (very noisy: it includes Roman numerals and "Red states and blue states"). Harvest from the clean sources instead: the IANA Character Sets registry, the WHATWG Encoding Standard, `iconv -l`, Python's `codecs` table, and Wikipedia Category:Character sets
  - why: everyone has fought mojibake. The head is instant, and the tail runs through national code pages and 8-bit home-computer sets (PETSCII, ATASCII) to telegraph codes. Each answer is a crisp identifier.
  - risks: scope needs a line saying whether binary-to-text encodings (Base64, uuencode, Punycode) count; I recommend excluding them. Base64 is already in python-stdlib-module, rust-crate and unix-command. Code-page numbers (CP437 vs "IBM 437") need aliases. Overlap: 0/17 examples in any live bank.
  - mined: Encodings · 1102 members · head 68390 · covered 9%

- [ ] **2. Name a DRM or copy-protection scheme** · `copy-protection` · everyday-computing · entry 2 · ~120
  - head: Denuvo, Widevine, FairPlay, HDCP, SecuROM
  - tail: StarForce → SafeDisc → AACS → PlayReady → Macrovision → Cinavia → BD+ → Lenslok
  - Bit Flip: Lenslok (the 1985 ZX Spectrum prism lens that players famously couldn't read) · Works on my machine: Dial-A-Pirate (the Monkey Island code wheel, an insider pick for old adventure-game players)
  - source: mined from Wikipedia "Digital rights management", with supporting evidence from "Cryptography law" (AACS key controversy, DVD region code) and "Copyright enforcement". The pipeline can also harvest Category:Copy protection and Category:Video game copy protection
  - why: gamers know the head from their own grievances (Denuvo, StarForce, the Sony rootkit), streamers from Widevine, and retro players from code wheels and manual lookups, so it spans eras.
  - risks: the scope must say whether generic techniques (dongle, code wheel, always-online, region lock) count, or only named schemes. I recommend named schemes plus a short allowlist of generic techniques. Content Scramble System is also in stream-cipher (1/17). "CSS" as an alias collides with domain-specific-language, so use the full name. Overlap: 1/17.
  - mined: Digital rights management · 193 members · head 13414 · covered 6%

- [ ] **3. Name a programming contest or online judge** · `programming-contest` · languages-tools · entry 2 · ~120
  - head: LeetCode, Advent of Code, Project Euler, HackerRank, Kaggle
  - tail: Codeforces → ICPC → IOI → Topcoder → Google Code Jam → AtCoder → IOCCC → Underhanded C Contest
  - Bit Flip: Obfuscated Perl Contest (The Perl Journal's late-1990s contest; a true deep cut) · Works on my machine: IOCCC (typed on purpose by people who like to seem clever, rare among casual players)
  - source: two mined categories merged, Wikipedia "Programming contests" + "Computer science competitions". The pipeline can add Wikipedia's "Competitive programming" list of judges and the "List of computer science awards/competitions" pages
  - why: nearly every programmer has ground LeetCode or done Advent of Code. The tail rewards contest people (AtCoder, Kattis, Timus) and folklore fans (IOCCC, Underhanded C). Calendar: Advent of Code on December 1–25 is a natural boost.
  - risks: the boundary between contests and practice sites needs one line (I'd accept both). Hackathons, game jams (Ludum Dare, js13kGames) and security CTFs need an explicit yes or no. CTFs edge toward round-2 `security-conference`. The person members (Gennady Korotkevich, Scott Wu) must be excluded. The alias "ICPC" collides with an `icpc` entry in compiler. Overlap: 0/12.
  - mined: Programming contests · 132 members · head 6252 · covered 5% (+ Computer science competitions · 112 · head 5721 · 1%)

- [ ] **4. Name a tech conference or trade show** · `tech-conference` · everyday-computing · entry 1 · ~200
  - head: CES, WWDC, E3, Google I/O, GDC
  - tail: Computex → CeBIT → SIGGRAPH → FOSDEM → Hot Chips → COMDEX → Macworld Expo → Fall Joint Computer Conference
  - Bit Flip: Fall Joint Computer Conference (the venue of the 1968 "Mother of All Demos") · Works on my machine: none
  - source: mined from Wikipedia "Computer-related trade shows". Also harvest Category:Computer conferences, Category:Video game trade shows, ACM/IEEE flagship conference lists, and the dead shows (COMDEX, Macworld)
  - why: the head is pure everyday tech news. The tail covers dead 80s/90s giants (COMDEX, CeBIT), academic flagships (SIGGRAPH, ISCA) and FOSS meetups. Strong calendar value: CES in January and WWDC in June.
  - risks: this is an open ecosystem (every PyCon or meetup), so the scope must require a Wikipedia article or an equivalent list and decide whether regional editions count (PyCon US vs PyCon). It overlaps round-2 `security-conference` (DEF CON, Black Hat): if that one is built, exclude security cons here or merge them. Gaming shows (Gamescom, BlizzCon) are in the mined category: accept them as tech, but drop pure fan conventions. "E3" collides with an alias in text-editor. Overlap: 0/14.
  - mined: Computer-related trade shows · 63 members · head 1782 · covered 3%

- [ ] **5. Name a denial-of-service attack** · `dos-attack` · hardware-security-history · entry 2 · ~70
  - head: SYN flood, ping of death, fork bomb, zip bomb, Slowloris
  - tail: Smurf attack → Teardrop attack → billion laughs → WinNuke → HashDoS → NTP amplification → HTTP/2 Rapid Reset → Shrew attack
  - Bit Flip: Shrew attack (the 2003 low-rate TCP attack that times bursts to the retransmission timeout) · Works on my machine: none (the fork bomb is head, not an insider pick)
  - source: mined from Wikipedia "Denial-of-service attacks". Also harvest the DoS sections of CAPEC, the "Denial-of-service attack" article's technique list, and CVE names for named DoS bugs
  - why: the 90s "nukes" (Smurf, Teardrop, WinNuke), the shell one-liner fork bomb and modern amplification attacks make a fun spread for sysadmins and security people.
  - risks: the tail is thinner than the other picks (~70). Answers are spread across live banks: billion laughs and ReDoS in bug, Slowloris in web-attack, ping of death in software-failure, Mirai and TFN in malware-family. That is 6/17 overall, but at most 2/17 (12%) in any one category, so below the near-duplicate line. The scope must exclude tools and botnets (LOIC, Mirai) and events (the Dyn attack), or they collide with malware-family and it-outage.
  - mined: Denial-of-service attacks · 98 members · head 9347 · covered 21%

- [ ] **6. Name a leaked NSA or GCHQ program codename** · `sigint-codename` · hardware-security-history · entry 3 · ~150
  - head: PRISM, XKeyscore, Echelon, EternalBlue, Tempora
  - tail: Bullrun → MUSCULAR → Stellar Wind → Boundless Informant → FOXACID → DEITYBOUNCE → COTTONMOUTH → IRATEMONK
  - Bit Flip: IRATEMONK (the ANT-catalog implant that lives in hard-drive firmware, which suits the game's Ring −3 dive) · Works on my machine: none
  - source: four mined categories merged ("National Security Agency", "GCHQ", "Edward Snowden", "WikiLeaks"). Harvest from Wikipedia's "ANT catalog" table (~50 codenames), "Global surveillance disclosures", "List of government mass surveillance projects" and "The Shadow Brokers" (exploit names)
  - why: all-caps codenames are fun to recall and run from headline programs (PRISM) down to firmware implants. It is real computing security history with a deep, crisp tail.
  - risks: politically tinged (Snowden), but the answers are programs, never people. People, places (Pine Gap, Menwith Hill) and films must be excluded. Malware with its own name (Stuxnet, Regin, Flame, DoublePulsar) is already in malware-family (4/17), so the scope should exclude malware families. Deciding whether CIA Vault 7 names (Weeping Angel) count widens or narrows the category. Calendar: 6 June (first Snowden story, 2013).
  - mined: National Security Agency · 261 members · head 30421 · covered 5% (+ GCHQ 89 · 11057 · 2%; Edward Snowden 49 · 11057 · 0%; WikiLeaks 96 · 44019 · 1%)

- [ ] **7. Name the creator of a programming language** · `language-designer` · languages-tools · entry 2 · ~250 (people)
  - head: Guido van Rossum, Bjarne Stroustrup, Dennis Ritchie, James Gosling, Brendan Eich
  - tail: Niklaus Wirth → Yukihiro Matsumoto → Anders Hejlsberg → Roberto Ierusalimschy → Chuck Moore → Jean Ichbiah → Rich Hickey → Urban Müller
  - Bit Flip: Urban Müller (created Brainfuck, which is in the live programming-language bank) · Works on my machine: none (people category)
  - source: re-scoped from the people categories "Computer programmers" and "Free software programmers". Don't harvest from those; derive from the "designed by" / "developer" field (Wikidata P287/P178) of every language in the live programming-language bank
  - why: it is the one people category here with a crisp rule. Each answer is someone credited as a designer in the infobox of a language already in the bank, and every programmer knows the head.
  - risks: vetting load. The owner checks a designer list per language, decides whether co-designers count (yes) and whether maintainers or implementers count (no, e.g. not the LuaJIT author), and confirms there is no living-person controversy pick. Eich is head and factual; avoid a Bit Flip or Works-on-my-machine pick from any controversial figure. Overlap: 8/28 examples (29%) are in turing-award-winner, plus Hopper and Liskov in woman-in-computing. That is above the 25% line on my sample because I listed many older designers. Across the bank it is ~13 Turing laureates out of ~250 designers (~5%), and the head has none. The owner should still weigh it as a near-cousin.
  - mined: Computer programmers · 639 members · head 55017 · covered 3% (+ Free software programmers · 294 · 18866 · 2%)

- [ ] **8. Name a programming game** · `programming-game` · languages-tools · entry 3 · ~70
  - head: Human Resource Machine, TIS-100, Shenzhen I/O, Screeps, Exapunks
  - tail: Core War → Robocode → SpaceChem → Turing Complete → Bitburner → Colobot → while True: learn() → RobotWar
  - Bit Flip: RobotWar (Silas Warner's 1981 Apple II game and the ancestor of Robocode) · Works on my machine: none
  - source: mined from Wikipedia "Programming games". Also harvest Category:Zachtronics games, Wikipedia's "Programming game" list, and Steam's "Programming" tag (requires a Wikipedia article)
  - why: Zachtronics fans get a full head, and Core War and RobotWar reward history buffs. It is programmer culture rather than pop culture.
  - risks: the head is thin for non-gamers (entry 3). Hacking-themed games without real code (Uplink, Hacknet) and puzzle games (Opus Magnum) need a clear in/out line: I suggest the player must write instructions the game executes. The set is small (~70) and Karel is already in programming-language and domain-specific-language. Overlap: 1/20.
  - mined: Programming games · 41 members · head 2125 · covered 10%

- [ ] **9. Name a fictional computer or AI** · `fictional-computer` · everyday-computing · entry 1 · ~120
  - head: HAL 9000, Skynet, JARVIS, GLaDOS, WOPR
  - tail: Deep Thought → KITT → Multivac → SHODAN → Wintermute → Colossus → AM → HOLMES IV
  - Bit Flip: HOLMES IV ("Mike" from Heinlein's The Moon Is a Harsh Mistress) · Works on my machine: none
  - source: mined from Wikipedia "Fictional computers". Also harvest "List of fictional computers" (a long, maintained list) and "List of fictional artificial intelligences"
  - why: a huge, easy head with a real sci-fi tail, and it fits hacker culture (WOPR, Deep Thought). This is the one culture pick that is about computers themselves.
  - risks: the owner may read it as pop culture, which is why it is ranked last. Scope fuzz between computers and robots/androids (Data, R2-D2) needs a rule: a computer or disembodied AI only. Alias collisions: SHODAN with search-engine, Wintermute with game-engine, Cortana with chatbot (the real assistant is named after the fictional one). Overlap: 0/12 real.
  - mined: Fictional computers · 109 members · head 15165 · covered 5%

## Dropped

- Computer architecture statements → near-duplicate of design-principle: 9/21 example laws (Amdahl's, Conway's, Brooks's, Postel's, Kerckhoffs's, Gall's, Gustafson's…) already score there. Moore's, Hofstadter's, Hyrum's, Wirth's and Zawinski's laws could be added there if its scope widens.
- Encryption devices / Cryptographic hardware → near-duplicate of historical-cipher (10/14 cipher machines already there: SIGABA, Typex, M-209, Fialka, KL-7…).
- Industrial computing (fieldbus re-scope) → near-duplicate of network-protocol (6/17: Modbus, BACnet, DNP3, HART, CANopen, EtherNet/IP), and the head is thin.
- Minicomputers → near-duplicate of dec-computer in the head (PDP-11, VAX), and the mined members are noise (LibreOffice, BusyBox).
- Computing in the Soviet Union / Soviet computer systems / Soviet computer scientists → the head is too obscure (the owner vetoed HTML elements on that ground), and the tail splits across supercomputer-pre-2000 (BESM, Elbrus), home-computer-1980s (Agat) and round-2 computer-pre-1960.
- Computer science awards → thin head (only the Turing Award is typeable), ~80 members, many of them people.
- Early British computers / Bletchley Park → same as round-2 computer-pre-1960; Bletchley's ciphers are in historical-cipher.
- Online-only retailers of video games → same as round-2 app-store.
- Hacker groups → same as round-2 hacker-group.
- Data breaches / Database security → same as round-2 data-breach; mined members are noise (Jeffrey Epstein, Real Sociedad).
- Firewall software → same as round-2 firewall.
- Access control software / Authentication / Email authentication / Computational trust → round-2 authentication-protocol and password-manager cover it; email auth alone is ~15 answers.
- Mathematical tools → round-2 calculator; the rest is not a named kind.
- Computer security software → overlaps operating-system (39) and penetration-testing-tool (18), and it is an umbrella.
- Voice over IP → near-duplicate of instant-messenger (13 covered: WhatsApp, Skype, Discord…).
- Domain Name System Security Extensions / Internet governance → top-level-domain and dns-record-type.
- Elliptic curve cryptography → elliptic-curve is live; the mined members are crypto-exchange noise.
- Public-key cryptography / Asymmetric-key algorithms → re-proposes the triage-cut "public-key encryption scheme" and overlaps post-quantum-signature-scheme and cryptographic-hardness-assumption.
- Cryptography standards → niche spec identifiers (PKCS, FIPS numbers) of the kind the owner cut (KDF, TPM2).
- Operating system security → umbrella; overlaps operating-system (12) and exploit-mitigation.
- Computer security / Hacking (computer security) / Cryptography / Applications of cryptography / Computer access control → umbrellas, not named kinds (TV shows, cookies, The Pirate Bay).
- Undeciphered historical codes and ciphers → small (38), cousin of historical-cipher, not computing; its top member is the Zodiac Killer.
- Encryption-adjacent history: Venona project / United States Army Signals Intelligence Service → espionage and people, not computing.
- National cyber security centres → government agencies, thin, not fun to recall.
- Smart cards → noise (payment brands), thin.
- Unit record equipment → thin (~40); punched-card trivia fits round-2 computer-pre-1960.
- Human computers → people with no crisp rule beyond a job title; overlaps black-computing-pioneer and woman-in-computing.
- Computer programmers / Free software programmers / Web developers / Software engineers / Computer scientists / Theoretical computer scientists / Kernel programmers / Video game programmers / AI researchers / Quantum information scientists / Researchers in distributed computing / IBM Research computer scientists / Database researchers / Computer science educators / Women computer scientists / Soviet computer scientists → people with no crisp rule (and fictional members such as Seven of Nine and Apu). Only #7's "language creator" rule survives; women are covered by woman-in-computing.
- Cryptographers / Computer security specialists / Writers about computer security / Cypherpunks → people with no crisp rule, plus living-controversy figures (Assange, McAfee, Satoshi).
- Businesspeople in the computer industry → people with no crisp rule, plus heavy living-person controversy.
- Hackers / Fictional computer scientists → pop culture (Batman, Iron Man, Riddler).
- Computer jargon → rejected before ("definitions are hard"), and the members are slang noise.
- Computing culture / Internet culture / Social information processing / Sexuality and computing / Dark web / Computing-related controversies / Artificial intelligence controversies / Singularitarianism → pop culture or controversy, not a named kind.
- WikiLeaks / Edward Snowden / Disclosure → its computing part is merged into #6; the rest is people and films.
- Internet privacy / Information privacy / Privacy law / Cryptography law / Copyright law / Copyright enforcement / Patent law / Trademark law / Trademarks / Intellectual property activism / Censorship / Identity theft / Child pornography → law and policy, not computing trivia (DRM evidence merged into #2).
- Data brokers / E-commerce / Service-oriented (business computing) / Management systems / Data management software / Computer industry → companies and umbrella noise.
- Data journalism / Digital humanities → not computing trivia.
- Information appliances / Personal computers / Personal computing / Legacy systems / Information Age → umbrellas; overlap operating-system and defunct-computer-company.
- Computer hardware tuning → not a named kind (overclocking tools mixed with ACPI).
- Gesture recognition / Historical robots → small, noise, not computing.
- Electronic games / Impact of events on the video game industry / Web animation → pop culture (games and animation studios).
- Computer science education → near-duplicate of programming-language (65 covered).
- Encodings (as mined) → re-scoped into #1.
- Programming contests / Computer science competitions → merged into #3.
- National Security Agency / GCHQ → merged into #6.
- Digital rights management → became #2.

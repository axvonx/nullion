# Hacker News mentions as a fourth kind of evidence: dry run (2026-12-05)

Applied the same day (owner): 595 of the 691 lines below moved, the rest rest on one of the 96 phrases the judge
rejected (`design/links/not-own-phrases.md`). The lists below are the dry run as it was. The question was whether mention counts from the local copy of Hacker News
(`scripts/bank/hn-archive.py`) could stand in as evidence where an answer has no Wikipedia article of its own.

## What was measured

- Every tiered answer of the 222 approved categories (35,298), with the queries `recency.py` already asks
  (`runs/<id>/evidence-queries.json`), counted over the two years to 2026-12.
- Mentions follow the evidence the scorer already uses: rank correlation with Wikipedia readers 0.67 over the
  11,573 answers that have their own article (0.70 on bare phrases, 0.59 on phrases that need a context word);
  the decision model's familiarity against readers is 0.61.
- Thresholds by matching rarity, not by the owner's target shares (the existing ones were fitted to those): among
  answers with their own article, 25% have 1,500 readers a month and 10% have 5,000; the counts as rare are
  **18 different people** (some evidence) and **99 different people** (strong). People, not mentions: StackGhost
  has 1,301 mentions by 6 people.

## What it would do

- **Bare phrases only: 691 `(auto)` tail lines rise** (571 Heisenbug to Race condition, 72 Heisenbug to Memory leak, 48 Race condition to Memory leak); 356 of them have no article with readers.
- **Phrases with a context word are not usable.** They would add several hundred more lines, led by namesakes:
  "air + r" 29,482 mentions (the formatter Air), "similar + diff" 24,549 (the crate), "look + words" 7,557,
  "name + domain" 4,306. One context word in the same post does not make the post about the answer.
- **It does not help the categories that prompted it**: system-on-chip 15 of 445 tail lines, graphics-card 12 of
  193, payment-system 12 of 368, tech-conference 11 of 395, map-software 10 of 286, character-encoding 2 of 405.
  Hacker News rarely names a chip model or a regional payment scheme.
- **Namesake risk on bare phrases**: 129 of the 691 rest on a phrase made only of dictionary words. Some are
  the answer's own name ("type confusion", "global illumination", "token ring"); others are everyday speech
  ("my domain", "by domain", "one-at-a-time", "same-file", "number of children", "git version").

## The 129 lines on dictionary-word phrases (most people first)

- non-cryptographic-hash-function: **lookup3** | "one-at-a-time" 838 people | Heisenbug to Memory leak
- top-level-domain: **my** | "my domain" 722 people | Heisenbug to Memory leak
- rust-crate: **same-file** | "same-file" 596 people | Heisenbug to Memory leak
- programming-language: **Just BASIC** | "just basic" 552 people | Heisenbug to Memory leak
- column-encoding-scheme: **frame of reference** | "frame of reference" 454 people | Heisenbug to Memory leak
- mobile-operating-system: **/e/** | "/e/os" 239 people | Heisenbug to Memory leak
- operating-system: **/e/OS** | "/e/os" 239 people | Heisenbug to Memory leak
- software-metric: **NOC** | "number of children" 216 people | Heisenbug to Memory leak
- top-level-domain: **by** | "by domain" 215 people | Heisenbug to Memory leak
- bug: **bit flip** | "bit flip" 187 people | Heisenbug to Memory leak
- top-level-domain: **to** | "to domain" 186 people | Heisenbug to Memory leak
- string-matching-algorithm: **Shift-Or** | "shift-or" 162 people | Heisenbug to Memory leak
- ide: **Cursor** | "cursor ai" 157 people | Heisenbug to Memory leak
- combinatorial-optimization-heuristic: **Or-opt** | "or-opt" 155 people | Heisenbug to Memory leak
- software-metric: **essential complexity** | "essential complexity" 154 people | Heisenbug to Memory leak
- design-pattern: **load shedding** | "load shedding" 138 people | Heisenbug to Memory leak
- complexity-class: **EXP** | "exponential time" 132 people | Race condition to Memory leak
- compiler: **Small-C** | "small-c" 132 people | Heisenbug to Memory leak
- intel-microarchitecture: **Panther Lake** | "panther lake" 130 people | Heisenbug to Memory leak
- programming-language: **MAD** | "mad/i" 128 people | Heisenbug to Memory leak
- compiler: **THINK C** | "think c" 125 people | Heisenbug to Memory leak
- programming-language: **THINK C** | "think c" 125 people | Heisenbug to Memory leak
- system-on-chip: **Intel Lunar Lake** | "lunar lake" 118 people | Heisenbug to Memory leak
- language-feature: **algebraic effects** | "algebraic effects" 109 people | Heisenbug to Memory leak
- defunct-computer-company: **Control Data Corporation** | "control data" 103 people | Race condition to Memory leak
- programming-paradigm: **array programming** | "array language" 98 people | Heisenbug to Race condition
- linux-network-interface-type: **Token Ring** | "token ring" 98 people | Heisenbug to Race condition
- git-subcommand: **hook** | "git hook" 93 people | Heisenbug to Race condition
- bug: **Resource exhaustion** | "resource exhaustion" 88 people | Heisenbug to Race condition
- process-vm: **p-code machine** | "p-code" 88 people | Heisenbug to Race condition
- bug: **Type confusion** | "type confusion" 87 people | Heisenbug to Race condition
- programming-language: **C with Classes** | "c with classes" 81 people | Heisenbug to Race condition
- programming-language: **ARM assembly** | "arm assembly" 76 people | Heisenbug to Race condition
- web-framework: **TODAY-Web** | "today-web" 76 people | Heisenbug to Race condition
- shading-technique: **global illumination** | "global illumination" 73 people | Heisenbug to Race condition
- payment-system: **GNU Taler** | "gnu taler" 63 people | Heisenbug to Race condition
- image-filter: **Chromatic aberration** | "chromatic aberration" 61 people | Heisenbug to Race condition
- defunct-computer-company: **Data General** | "data general" 58 people | Heisenbug to Race condition
- git-subcommand: **cat-file** | "cat-file" 56 people | Heisenbug to Race condition
- git-subcommand: **version** | "git version" 56 people | Heisenbug to Race condition
- rust-crate: **custom-error** | "custom-error" 56 people | Heisenbug to Race condition
- game-engine: **Z-machine** | "z-machine" 55 people | Heisenbug to Race condition
- string-matching-algorithm: **SA-IS** | "sa-is" 55 people | Heisenbug to Race condition
- mobile-operating-system: **Plasma Mobile** | "plasma mobile" 55 people | Heisenbug to Race condition
- programming-language: **ARM NEON** | "arm neon" 55 people | Heisenbug to Race condition
- operating-system: **Plasma Mobile** | "plasma mobile" 55 people | Heisenbug to Race condition
- process-vm: **Z-machine** | "z-machine" 55 people | Heisenbug to Race condition
- compiler-optimization: **partial evaluation** | "partial evaluation" 54 people | Heisenbug to Race condition
- linux-device-node: **/dev/loop-control** | "loop-control" 52 people | Heisenbug to Race condition
- software-license: **Artistic License** | "artistic license" 51 people | Heisenbug to Race condition
- software-license: **Artistic License 1.0** | "artistic license" 51 people | Heisenbug to Race condition
- web-attack: **HTTP request smuggling** | "request smuggling" 50 people | Heisenbug to Race condition
- bug: **Information disclosure** | "information leak" 49 people | Heisenbug to Race condition
- game-ai-technique: **imitation learning** | "imitation learning" 47 people | Heisenbug to Race condition
- top-level-domain: **at** | "at domain" 47 people | Heisenbug to Race condition
- defunct-computer-company: **P.A. Semi** | "pa semi" 45 people | Heisenbug to Race condition
- rust-crate: **event-listener** | "event-listener" 45 people | Heisenbug to Race condition
- cms: **Sanity** | "sanity.io" 45 people | Heisenbug to Race condition
- computational-model: **quantum circuit model** | "quantum circuit" 44 people | Heisenbug to Race condition
- bug: **silent data corruption** | "silent data corruption" 44 people | Heisenbug to Race condition
- operating-system: **GNOME OS** | "gnome os" 44 people | Heisenbug to Race condition
- programming-contest: **Underhanded C Contest** | "underhanded c" 43 people | Heisenbug to Race condition
- proof-system: **Linear logic** | "linear logic" 42 people | Heisenbug to Race condition
- git-subcommand: **commit-tree** | "commit-tree" 42 people | Heisenbug to Race condition
- design-pattern: **transactional outbox** | "outbox pattern" 41 people | Heisenbug to Race condition
- software-license: **Elastic License** | "elastic license" 41 people | Heisenbug to Race condition
- data-structure: **expression tree** | "expression tree" 39 people | Heisenbug to Race condition
- proof-system: **Logical framework** | "logical framework" 38 people | Heisenbug to Race condition
- malware-family: **DollarRevenue** | "dollar revenue" 37 people | Heisenbug to Race condition
- lossless-compression-algorithm: **delta encoding** | "delta compression" 35 people | Heisenbug to Race condition
- design-principle: **Gall's law** | "gall's law" 35 people | Heisenbug to Race condition
- programming-language: **High Level Assembly** | "high level assembly" 35 people | Heisenbug to Race condition
- typeface: **Recursive** | "recursive code" 33 people | Heisenbug to Race condition
- intel-microarchitecture: **Nova Lake** | "nova lake" 33 people | Heisenbug to Race condition
- bug: **Dependency confusion** | "dependency confusion" 32 people | Heisenbug to Race condition
- rust-crate: **derive-more** | "derive-more" 32 people | Heisenbug to Race condition
- text-editor: **se** | "screen editor" 32 people | Heisenbug to Race condition
- version-control-system: **Source Depot** | "source depot" 32 people | Heisenbug to Race condition
- integer-sequence: **twin primes** | "twin prime" 32 people | Heisenbug to Race condition
- programming-language: **Integer BASIC** | "integer basic" 31 people | Heisenbug to Race condition
- operating-system: **Collapse OS** | "collapse os" 31 people | Heisenbug to Race condition
- defunct-computer-company: **Vector Graphic** | "vector graphic" 30 people | Heisenbug to Race condition
- testing-technique: **documentation testing** | "documentation testing" 30 people | Heisenbug to Race condition
- programming-language: **EX-BASIC** | "commodore basic" 29 people | Heisenbug to Race condition
- programming-language: **Io** | "io language" 29 people | Heisenbug to Race condition
- programming-language: **JAL** | "just another language" 28 people | Heisenbug to Race condition
- programming-language: **Microsoft Small Basic** | "small basic" 28 people | Heisenbug to Race condition
- programming-language: **SmallBASIC** | "small basic" 28 people | Heisenbug to Race condition
- testing-technique: **differential testing** | "differential testing" 28 people | Heisenbug to Race condition
- display-technology: **volumetric display** | "volumetric display" 27 people | Heisenbug to Race condition
- architectural-pattern: **supervisor tree** | "supervision tree" 27 people | Heisenbug to Race condition
- git-hosting-service: **Soft Serve** | "soft-serve" 26 people | Heisenbug to Race condition
- software-license: **Business Source License** | "business source license" 26 people | Heisenbug to Race condition
- testing-technique: **conformance testing** | "conformance testing" 26 people | Heisenbug to Race condition
- graphics-card: **Mali** | "arm mali" 26 people | Heisenbug to Race condition
- computational-model: **register machine** | "register machine" 25 people | Heisenbug to Race condition
- git-subcommand: **credential-store** | "credential-store" 25 people | Heisenbug to Race condition
- bug: **Algorithm downgrade** | "downgrade attack" 24 people | Heisenbug to Race condition
- xr-headset: **Golden-i** | "golden-i" 24 people | Heisenbug to Race condition
- system-on-chip: **Intel Meteor Lake** | "meteor lake" 24 people | Heisenbug to Race condition
- computer-port: **game port** | "game port" 23 people | Heisenbug to Race condition
- memory-technology: **bubble memory** | "bubble memory" 23 people | Heisenbug to Race condition
- web-attack: **prototype pollution** | "prototype pollution" 23 people | Heisenbug to Race condition
- bug: **Prototype pollution** | "prototype pollution" 23 people | Heisenbug to Race condition
- git-subcommand: **merge-tree** | "merge-tree" 23 people | Heisenbug to Race condition
- proof-system: **Separation logic** | "separation logic" 22 people | Heisenbug to Race condition
- typeface: **Public Sans** | "public sans" 22 people | Heisenbug to Race condition
- chatbot: **Pi** | "pi ai" 22 people | Heisenbug to Race condition
- exploit-mitigation: **Pointer Authentication** | "pointer authentication" 22 people | Heisenbug to Race condition
- test-framework: **fast-check** | "fast-check" 22 people | Heisenbug to Race condition
- testing-technique: **contract testing** | "contract testing" 22 people | Heisenbug to Race condition
- wiki: **Roam Research** | "roam research" 22 people | Heisenbug to Race condition
- computer-port: **edge connector** | "edge connector" 21 people | Heisenbug to Race condition
- top-level-domain: **so** | "so domain" 21 people | Heisenbug to Race condition
- git-subcommand: **update-index** | "update-index" 21 people | Heisenbug to Race condition
- software-license: **Commons Clause** | "commons clause" 21 people | Heisenbug to Race condition
- ieee-802-standard: **802.3bt** | "poe++" 21 people | Heisenbug to Race condition
- typeface: **Commit Mono** | "commit mono" 20 people | Heisenbug to Race condition
- top-level-domain: **do** | "do domain" 20 people | Heisenbug to Race condition
- domain-specific-language: **Slang shading language** | "shader slang" 20 people | Heisenbug to Race condition
- frontend-ui-library: **Remix** | "remix.run" 20 people | Heisenbug to Race condition
- music-software: **Impulse Tracker** | "impulse tracker" 20 people | Heisenbug to Race condition
- process-vm: **Unladen Swallow** | "unladen swallow" 20 people | Heisenbug to Race condition
- proof-system: **Dynamic logic** | "dynamic logic" 19 people | Heisenbug to Race condition
- architectural-pattern: **cell-based architecture** | "cell-based architecture" 19 people | Heisenbug to Race condition
- operating-system: **Home Assistant OS** | "home assistant os" 19 people | Heisenbug to Race condition
- language-designer: **Why the lucky stiff** | "why the lucky stiff" 19 people | Heisenbug to Race condition
- programming-language: **Access BASIC** | "access basic" 18 people | Heisenbug to Race condition
- version-control-system: **RCS** | "revision control system" 18 people | Heisenbug to Race condition

## The other 562 lines, by category

- **approximate-nearest-neighbor-index** (3): DiskANN ("diskann" 23); FANNG ("fanng" 21); RaBitQ ("rabitq" 18)
- **architectural-pattern** (1): self-contained system ("self-contained system" 24)
- **arm-core** (1): StrongARM ("strongarm" 114, to Memory leak)
- **assistive-technology** (1): DECtalk ("dectalk" 22)
- **black-computing-pioneer** (1): James Mickens ("james mickens" 52)
- **bug** (4): Server-side request forgery ("ssrf" 135, to Memory leak); ReDoS ("redos" 65); Insecure direct object reference ("idor" 52); Out-of-bounds read ("out-of-bounds read" 33)
- **bug-tracker** (5): Linear ("linear.app" 104, to Memory leak); Google Issue Tracker ("issuetracker.google.com" 70); Debbugs ("bugs.debian.org" 54); Bugs Everywhere ("bugs everywhere" 34); Phorge ("phorge" 24)
- **build-tool** (2): Rolldown ("rolldown" 81); xmake ("xmake" 28)
- **bus-standard** (7): MMC ("emmc" 159, to Memory leak); CEC ("hdmi-cec" 136, to Memory leak); MIPI ("mipi" 63); EISA ("eisa" 26); SDIO ("sdio" 26); NuBus ("nubus" 22); Centronics ("centronics" 18)
- **cad-software** (7): KiCad ("kicad" 467, to Memory leak); Onshape ("onshape" 221, to Memory leak); Altium Designer ("altium" 107, to Memory leak); Parasolid ("parasolid" 50); EasyEDA ("easyeda" 27); Shapr3D ("shapr3d" 25); Pro/DESKTOP ("pro/desktop" 18)
- **character-encoding** (2): Latin-Greek ("latin-greek" 45); PETSCII ("petscii" 38)
- **ci-service** (3): Forgejo Actions ("forgejo actions" 49); Woodpecker CI ("woodpecker ci" 39); Gitea Actions ("gitea actions" 20)
- **classic-ai-program** (3): Metamath ("metamath" 40); SHRDLU ("shrdlu" 35); Mizar ("mizar" 20)
- **clustering-algorithm** (1): X-means ("x-means" 86)
- **cms** (5): LiveJournal ("livejournal" 162, to Memory leak); Dreamwidth ("dreamwidth" 106, to Memory leak); Typepad ("typepad" 70); Micro.blog ("micro.blog" 33); Pressbooks ("pressbooks" 31)
- **code-formatter** (1): jq ("using jq" 31)
- **code-smell** (2): erratic test ("flaky tests" 109, to Memory leak); slow tests ("slow tests" 21)
- **color-space** (2): Display P3 ("display p3" 30); linear RGB ("linear rgb" 20)
- **column-encoding-scheme** (1): FastLanes ("fastlanes" 18)
- **compiler** (6): Nvidia CUDA Compiler ("nvcc" 51); Cfront ("cfront" 42); mypyc ("mypyc" 34); Small Device C Compiler ("sdcc" 34); Comeau C/C++ ("comeau" 21); CMUCL ("cmucl" 18)
- **compiler-optimization** (1): superoptimization ("superoptimization" 22)
- **complexity-class** (3): DSPACE ("dspace" 77); 2-EXP ("2-exp" 26); ATIME ("atime" 23)
- **computational-model** (2): interaction nets ("interaction nets" 60); rewriting system ("term rewriting" 39)
- **computer-port** (2): GPIB (IEEE-488) ("gpib" 33); Centronics ("centronics" 18)
- **computing-benchmark** (8): Phoronix Test Suite ("phoronix" 768, to Memory leak); ARC-AGI ("arc-agi" 633, to Memory leak); GPQA ("gpqa" 104, to Memory leak); SuperGLUE ("superglue" 60); HumanEval ("humaneval" 48); MMLU-Pro ("mmlu-pro" 33); EQ-Bench ("eqbench" 33); MMMU ("mmmu" 19)
- **cryptographic-hash-function** (1): BLAKE2b ("blake2" 27)
- **css-framework** (3): UIkit ("uikit" 279, to Memory leak); Pico CSS ("picocss" 40); Tachyons ("tachyons" 23)
- **data-structure** (1): perfect hash table ("perfect hashing" 39)
- **database** (3): Microsoft Visual FoxPro ("foxpro" 141, to Memory leak); Cloudflare D1 ("cloudflare d1" 69); RisingWave ("risingwave" 33)
- **dec-computer** (1): PDP-6 ("pdp-6" 23)
- **defunct-computer-company** (12): Datapoint ("datapoint" 459, to Memory leak); Transmeta ("transmeta" 109, to Memory leak); Exabyte Corporation ("exabyte" 72); Grid Systems ("grid systems" 35); IMSAI ("imsai" 32); Atheros Communications ("atheros" 30); Inmos ("inmos" 24); Ensoniq ("ensoniq" 20); Apollo Computer ("apollo computer" 19); Centronics ("centronics" 18); Advanced Gravis ("gravis ultrasound" 18); Signetics ("signetics" 18)
- **dependency-injection-framework** (1): that-depends ("that-depends" 1890, to Memory leak)
- **design-principle** (1): Hyrum's law ("hyrum's law" 137, to Memory leak)
- **display-technology** (3): QD-OLED ("qd-oled" 42); transflective liquid-crystal display ("transflective lcd" 24); liquid crystal on silicon ("lcos" 21)
- **dns-record-type** (3): SSHFP ("sshfp" 23); SVCB ("svcb" 22); DS ("ds records" 18)
- **domain-specific-language** (9): Inform ("inform 7" 45); Metamath ("metamath" 40); METAFONT ("metafont" 38); Sawzall ("sawzall" 36); SVG path syntax ("svg path" 33); PlusCal ("pluscal" 30); HyperTalk ("hypertalk" 29); QuakeC ("quakec" 21); GPSS ("gpss" 19)
- **emulator** (2): SheepShaver ("sheepshaver" 27); WinUAE ("winuae" 22)
- **exploit-mitigation** (1): Memory Tagging Extension ("memory tagging extension" 27)
- **file-sharing** (2): Resilio Sync ("resilio" 20); DC++ ("dc++" 19)
- **filesystem** (6): bcachefs ("bcachefs" 312, to Memory leak); WinFS ("winfs" 36); virtiofs ("virtiofs" 33); ramfs ("ramfs" 21); EROFS ("erofs" 19); HPFS ("hpfs" 18)
- **floating-point-format** (3): NVFP4 ("nvfp4" 224, to Memory leak); MXFP4 ("mxfp4" 143, to Memory leak); MXFP8 ("mxfp8" 26)
- **frontend-ui-library** (2): Astro ("astro.build" 79); Lit ("lit-html" 34)
- **game-ai-technique** (5): NNUE ("nnue" 42); MuZero ("muzero" 31); neuroevolution ("neuroevolution" 20); OpenAI Gym-style environments ("openai gym" 20); evolution strategies ("evolution strategies" 18)
- **garbage-collection-algorithm** (1): conservative garbage collection ("conservative gc" 23)
- **git-hosting-service** (7): Codeberg ("codeberg" 1879, to Memory leak); SourceHut ("sourcehut" 308, to Memory leak); Savannah ("savannah.gnu.org" 57); Gitee ("gitee" 24); Phorge ("phorge" 24); repo.or.cz ("repo.or.cz" 21); OneDev ("onedev" 20)
- **git-subcommand** (4): repo ("git repo" 1420, to Memory leak); for-each-repo ("for-each-repo" 26); diff-files ("diff-files" 23); refs ("git refs" 23)
- **gpu-microarchitecture** (3): RDNA 4 ("rdna4" 49); Voodoo ("3dfx voodoo" 42); Intel Xe ("intel xe" 18)
- **graphics-card** (11): RTX PRO Blackwell ("rtx pro 6000" 159, to Memory leak); RDNA ("rdna" 114, to Memory leak); Voodoo ("3dfx voodoo" 42); B200 ("nvidia b200" 39); Radeon VII ("radeon vii" 34); GeForce 3 ("geforce 3" 23); RTX Ada Generation ("rtx 6000 ada" 23); MOS Technology VIC-II ("vic-ii" 22); Multi-Color Graphics Array ("mcga" 20); Radeon 780M ("radeon 780m" 20); Arc A770 ("arc a770" 19)
- **hypervisor** (3): Cloud Hypervisor ("cloud hypervisor" 45); AWS Nitro hypervisor ("aws nitro" 43); pKVM ("pkvm" 33)
- **ide** (1): VisualAge for Java ("visualage" 19)
- **ieee-802-standard** (7): 802.3an ("10gbase-t" 43); 10BASE2 ("10base2" 30); 802.3ab ("1000base-t" 26); 802.11ah ("802.11ah" 23); 802.11r ("802.11r" 23); 25 Gigabit Ethernet ("25gbe" 23); 802.1AB ("lldp" 19)
- **image-file-format** (3): Sixel ("sixel" 115, to Memory leak); MacPaint ("macpaint" 65); JBIG ("jbig2" 35)
- **instant-messenger** (1): Message Session Relay Protocol ("msrp" 495, to Memory leak)
- **instruction-set-architecture** (10): PDP-10 ("pdp-10" 121, to Memory leak); DEC Alpha ("dec alpha" 108, to Memory leak); PA-RISC ("pa-risc" 105, to Memory leak); Transputer ("transputer" 75); LoongArch ("loongarch" 69); PDP-1 ("pdp-1" 36); i860 ("i860" 30); CDC 6000 series ("cdc 6600" 25); Intel iAPX 432 ("iapx 432" 22); Intel i960 ("i960" 21)
- **intel-microarchitecture** (2): Willamette ("willamette" 31); Skymont ("skymont" 19)
- **javascript-engine** (1): LibJS ("libjs" 22)
- **keyboard-layout** (1): Colemak-DH ("colemak-dh" 22)
- **language-designer** (4): Peter Naur ("peter naur" 74); Philip Wadler ("wadler" 61); John Mauchly ("mauchly" 22); Kenneth E. Iverson ("ken iverson" 18)
- **language-feature** (1): derive macro ("derive macros" 31)
- **lgbtq-person-in-computing** (3): Sam Altman ("sam altman" 2809, to Memory leak); Peter Thiel ("peter thiel" 1057, to Memory leak); Sophie Wilson ("sophie wilson" 26)
- **linux-kernel-config-option** (8): bcachefs ("bcachefs" 312, to Memory leak); checkpoint/restore ("criu" 59); binfmt misc ("binfmt_misc" 48); userfaultfd ("userfaultfd" 23); function tracer ("ftrace" 23); EROFS ("erofs" 19); KSMBD ("ksmbd" 18); livepatch ("livepatch" 18)
- **linux-kernel-thread** (1): events ("events/0" 23)
- **linux-network-interface-type** (2): geneve ("geneve" 31); AX.25 ("ax.25" 23)
- **linux-system-call** (8): mlock ("mlock" 47); madvise1 ("madvise" 46); rseq ("rseq" 36); eventfd ("eventfd" 27); signalfd ("signalfd" 26); userfaultfd ("userfaultfd" 23); fdatasync ("fdatasync" 19); swapon ("swapon" 19)
- **linux-tracing-tool** (1): bitesize ("bitesize" 24)
- **lossless-compression-algorithm** (2): Lossless JPEG ("lossless jpeg" 24); Dolby TrueHD ("truehd" 20)
- **malware-family** (1): DoublePulsar ("doublepulsar" 38)
- **map-software** (10): Organic Maps ("organic maps" 253, to Memory leak); CoMaps ("comaps" 214, to Memory leak); StreetComplete ("streetcomplete" 116, to Memory leak); Komoot ("komoot" 98); JOSM ("josm" 38); Mapillary ("mapillary" 31); Mapy.com ("mapy.com" 28); Panoramax ("panoramax" 22); OpenRailwayMap ("openrailwaymap" 19); Geohash ("geohash" 18)
- **markup-language** (4): Djot ("djot" 44); Gemtext ("gemtext" 34); Vimwiki ("vimwiki" 22); nroff ("nroff" 18)
- **media-player** (2): IINA ("iina" 50); XMMS ("xmms" 29)
- **memory-technology** (1): 3D XPoint ("optane" 195, to Memory leak)
- **microprocessor** (8): National SC/MP ("scmp" 352, to Memory leak); UltraSPARC ("ultrasparc" 40); POWER9 ("power9" 39); i860 ("i860" 30); RISC-I ("risc-i" 21); i960 ("i960" 21); Elbrus ("elbrus" 21); SH-4 ("sh-4" 19)
- **mobile-operating-system** (6): postmarketOS ("postmarketos" 328, to Memory leak); Mobian ("mobian" 54); DivestOS ("divestos" 28); Openmoko Linux ("openmoko" 23); Droidian ("droidian" 19); IodéOS ("iodeos" 18)
- **music-software** (7): Bitwig Studio ("bitwig" 156, to Memory leak); Renoise ("renoise" 58); VCV Rack ("vcv rack" 40); Kontakt ("kontakt" 25); Pianoteq ("pianoteq" 22); Reaktor ("reaktor" 22); Traktor ("traktor" 19)
- **named-graph** (2): Ptolemaic graph ("ptolemaic" 63); two-graph ("two-graphs" 33)
- **network-protocol** (19): ISDN ("isdn" 171, to Memory leak); DOCSIS ("docsis" 131, to Memory leak); Gemini ("gemini protocol" 122, to Memory leak); Registration Data Access Protocol ("rdap" 110, to Memory leak); UUCP ("uucp" 106, to Memory leak); ControlNet ("controlnet" 63); IP-HTTPS ("ip-https" 62); AWDL ("awdl" 59); APRS ("aprs" 58); AppleTalk ("appletalk" 52); X.25 ("x.25" 43); AIM ("aol instant messenger" 41); X.400 ("x.400" 39); AX.25 ("ax.25" 23); Ethernet VPN ("evpn" 22); NAT Port Mapping Protocol ("nat-pmp" 21); DECnet ("decnet" 20); EtherNet/IP ("ethernet/ip" 19); IPX/SPX ("ipx/spx" 19)
- **neural-network-architecture** (1): RWKV ("rwkv" 77)
- **non-cryptographic-hash-function** (1): BLAKE2 ("blake2" 27)
- **operating-system** (80): A/UX ("a/ux" 852, to Memory leak); Asahi Linux ("asahi linux" 527, to Memory leak); Debian Trixie ("debian 13" 225, to Memory leak); IRIX ("irix" 199, to Memory leak); OS-9 ("os-9" 190, to Memory leak); SerenityOS ("serenityos" 132, to Memory leak); AmigaOS ("amigaos" 122, to Memory leak); Windows 12 ("windows 12" 120, to Memory leak); Rockbox ("rockbox" 112, to Memory leak); GNU/Hurd ("gnu/hurd" 112, to Memory leak); Mac OS 9 ("mac os 9" 111, to Memory leak); NetWare ("netware" 104, to Memory leak); 9front ("9front" 104, to Memory leak); Xenix ("xenix" 101, to Memory leak); Murena ("murena" 98); KDE Linux ("kde linux" 85); OPENSTEP ("openstep" 69); Pi-KVM ("pikvm" 64); OS/2 Warp ("os/2 warp" 64); Genode ("genode" 56); DESQview ("desqview" 55); Ultrix ("ultrix" 52); LinuX-gamers ("linux-gamers" 50); MkLinux ("mklinux" 42); VS/9 ("vs/9" 40); LiMux ("limux" 40); Nobara ("nobara" 38); rPath ("rpath" 35); Windows 10 IoT ("windows 10 iot" 33); Dusk OS ("duskos" 33); CP/M-86 ("cp/m-86" 33); OS/VS ("os/vs" 33); OSF/1 ("tru64" 32); OS/400 ("os/400" 31); YunoHost ("yunohost" 31); OpenIPC ("openipc" 31); Ubuntu GNOME ("ubuntu gnome" 31); openSUSE MicroOS ("microos" 30); MirageOS ("mirageos" 30); GoboLinux ("gobolinux" 29); NuttX ("nuttx" 28); DivestOS ("divestos" 28); secureblue ("secureblue" 28); Ubuntu Core ("ubuntu core" 28); NVIDIA DGX OS ("dgx os" 28); Windows for Workgroups ("windows for workgroups" 28); Windows for Workgroups 3.11 ("windows for workgroups" 28); PureDarwin ("puredarwin" 27); MS-DOS 6.22 ("dos 6.22" 27); MenuetOS ("menuetos" 27); VibeOS ("vibeos" 26); AmigaDOS ("amigados" 26); Fuzix OS ("fuzix" 26); DietPi ("dietpi" 25); MorphOS ("morphos" 25); TOPS-10 ("tops-10" 25); Proxmox Backup Server ("proxmox backup server" 25); Halium ("halium" 24); Sophos Firewall OS ("sfos" 24); GNU Guix System ("guix system" 24); UCSD p-System ("ucsd p-system" 23); 4.3BSD ("4.3bsd" 23); Openmoko Linux ("openmoko" 23); ravynOS ("ravynos" 22); OS/360 ("os/360" 22); Apple Pascal ("apple pascal" 21); TOPS-20 ("tops-20" 21); BSD/OS ("bsdi" 21); MS-DOS 2.0 ("dos 2.0" 20); Yellow Dog Linux ("yellow dog linux" 20); Amiga Unix ("amix" 20); AnduinOS ("anduinos" 19); Version 6 Unix ("unix v6" 19); pSOS ("psos" 19); AsteroidOS ("asteroidos" 19); Bitrig ("bitrig" 18); arkOS ("arkos" 18); watchOS 26 ("watchos 26" 18); ChimeraOS ("chimeraos" 18); SeaBIOS ("seabios" 18)
- **package-manager** (1): pkg_add ("pkg_add" 19)
- **payment-system** (11): FedNow ("fednow" 118, to Memory leak); Wirecard ("wirecard" 83); Bizum ("bizum" 52); Heartland Payment Systems ("global payments" 39); Girocard ("girocard" 37); TWINT ("twint" 30); Faster Payments ("faster payments" 23); Fiserv ("fiserv" 22); SumUp ("sumup" 21); Microsoft Pay ("microsoft pay" 19); Fedwire ("fedwire" 18)
- **physics-engine** (1): Brax ("brax" 22)
- **portable-media-player** (2): FiiO ("fiio" 52); Samsung Yepp ("yepp" 21)
- **process-vm** (2): CircuitPython ("circuitpython" 49); SCUMM ("scumm" 21)
- **programming-language** (44): A# ("a♯ programming language" 2088, to Memory leak); Abstract State Machine Language ("asml" 1237, to Memory leak); ALGOL ("algol" 335, to Memory leak); Sass ("scss" 187, to Memory leak); Raku ("perl 6" 165, to Memory leak); ML ("standard ml" 112, to Memory leak); Object Pascal ("object pascal" 111, to Memory leak); SPARQL 1.0 ("sparql" 83); SPARQL 1.1 Query Language ("sparql" 83); Z80 assembly ("z80 assembly" 66); Visual Basic 6 ("visual basic 6" 63); Applesoft BASIC ("applesoft" 56); Interlisp ("interlisp" 52); SNOBOL ("snobol" 50); Inform ("inform 7" 45); Metamath ("metamath" 40); Pony ("ponylang" 40); BBC BASIC ("bbc basic" 39); Sawzall ("sawzall" 36); colorForth ("colorforth" 36); RISC-V assembly language ("risc-v assembly" 36); HolyC ("holyc" 36); UCSD Pascal ("ucsd pascal" 34); Altair BASIC ("altair basic" 31); Dark ("darklang" 31); PlusCal ("pluscal" 30); ARexx ("arexx" 30); 68000 assembly ("68k assembly" 29); HyperTalk ("hypertalk" 29); Atari BASIC ("atari basic" 28); SUBLEQ ("subleq" 27); MIT/GNU Scheme ("mit scheme" 26); Modula-3 ("modula-3" 24); Maclisp ("maclisp" 23); QuakeC ("quakec" 21); IBM Advanced BASIC ("basica" 21); EdgeQL ("edgeql" 20); PL/M ("pl/m" 20); Ada 83 ("ada 83" 19); Etoys ("etoys" 19); Data Language Interface ("dl/i" 19); GPSS ("gpss" 19); CMU Common Lisp ("cmucl" 18); ALGOL W ("algol w" 18)
- **programming-paradigm** (7): term rewriting ("term rewriting" 39); functional reactive programming ("functional reactive programming" 27); relational programming ("relational programming" 22); language-oriented programming ("language-oriented programming" 19); concatenative ("concatenative programming" 18); differentiable programming ("differentiable programming" 18); dataflow programming ("dataflow programming" 18)
- **pseudorandom-number-generator** (1): Xorshift* ("xorshift*" 34)
- **python-stdlib-module** (2): concurrent.interpreters ("_interpreters" 973, to Memory leak); weakref ("weakref" 23)
- **removable-storage** (1): BD-XL ("bdxl" 23)
- **rust-crate** (14): ratatui ("ratatui" 221, to Memory leak); sized-chunks ("sized-chunks" 79); async-task ("async-task" 63); version-ranges ("version-ranges" 53); write-json ("write-json" 44); zlib-rs ("zlib-rs" 31); bumpalo ("bumpalo" 28); wayland-client ("wayland-client" 25); askama ("askama" 23); wayland-server ("wayland-server" 22); vm-memory ("vm-memory" 20); supports-unicode ("supports-unicode" 19); async-executor ("async-executor" 19); bstr ("bstr" 18)
- **scheduling-algorithm** (1): CoDel ("codel" 27)
- **search-engine** (3): CiteSeerX ("citeseerx" 29); Technorati ("technorati" 25); Snap.com ("snap.com" 18)
- **serialization-format** (2): JSON5 ("json5" 130, to Memory leak); Bencode ("bencode" 18)
- **simd-extension** (3): AVX10 ("avx10" 38); SVE2 ("sve2" 37); SVE ("arm sve" 20)
- **social-network** (5): Moltbook ("moltbook" 622, to Memory leak); Academia.edu ("academia.edu" 104, to Memory leak); Rate Your Music ("rateyourmusic" 25); Misskey ("misskey" 21); 500px ("500px" 21)
- **socket-address-family** (3): AF_ALG ("af_alg" 63); AF_VSOCK ("vsock" 57); AF_XDP ("af_xdp" 29)
- **software-failure** (1): Rowhammer ("rowhammer" 143, to Memory leak)
- **software-license** (4): Server Side Public License ("sspl" 113, to Memory leak); EUPL ("eupl" 77); CDDL ("cddl" 71); Affero General Public License v1.0 only ("affero general public license" 23)
- **software-metric** (1): MC/DC coverage ("mc/dc" 22)
- **state-management-library** (1): Preact Signals ("preact signals" 19)
- **static-analysis-tool** (2): SPARK ("spark ada" 39); govulncheck ("govulncheck" 32)
- **storage-engine** (1): MyRocks ("myrocks" 20)
- **stream-cipher** (1): XChaCha20 ("xchacha20" 32)
- **stream-processing-system** (2): RisingWave ("risingwave" 33); Differential Dataflow ("differential dataflow" 22)
- **system-on-chip** (13): Apple M3 Ultra ("m3 ultra" 351, to Memory leak); Apple M1 Pro ("m1 pro" 342, to Memory leak); RP2350 ("rp2350" 270, to Memory leak); Rockchip RK3588 ("rk3588" 104, to Memory leak); Apple M2 Ultra ("m2 ultra" 101, to Memory leak); Apple M5 ("apple m5" 96); Snapdragon X2 Elite ("snapdragon x2 elite" 42); ESP32-C6 ("esp32-c6" 39); OpenTitan ("opentitan" 35); Ampere Altra ("ampere altra" 27); AMD Ryzen AI 300 ("ryzen ai 300" 27); AmpereOne ("ampereone" 23); Fujitsu A64FX ("a64fx" 19)
- **tech-conference** (11): Empirical Methods in Natural Language Processing ("emnlp" 48); Conference on Computer Vision and Pattern Recognition ("cvpr" 46); History of Programming Languages Conference ("hopl" 41); International Conference on Functional Programming ("icfp" 38); ACM Conference on Recommender Systems ("recsys" 38); OOPSLA ("oopsla" 36); European Symposium on Programming ("esop" 35); Programming Language Design and Implementation ("pldi" 32); DebConf ("debconf" 23); Symposium on Principles of Programming Languages ("popl" 22); HotOS ("hotos" 20)
- **template-engine** (2): HTML::Template ("html::template" 102, to Memory leak); Askama ("askama" 23)
- **text-editor** (4): Edlin ("edlin" 45); KWrite ("kwrite" 26); CotEditor ("coteditor" 20); MicroEMACS ("microemacs" 18)
- **top-level-domain** (2): sucks (".sucks" 28); hn ("hn domain" 21)
- **turing-award-winner** (3): Peter Naur ("peter naur" 74); William Kahan ("kahan" 44); Kenneth Iverson ("ken iverson" 18)
- **typeface** (6): ITC Avant Garde ("avant garde" 167, to Memory leak); Iosevka Term ("iosevka" 150, to Memory leak); GNU Unifont ("unifont" 38); Monaspace ("monaspace" 32); PragmataPro ("pragmatapro" 24); San Francisco Compact ("sf mono" 19)
- **unix-command** (5): uucp ("uucp" 106, to Memory leak); sccs ("sccs" 93); chattr ("chattr" 38); uuidgen ("uuidgen" 20); swapon ("swapon" 19)
- **unix-daemon** (12): syncthing ("syncthing" 793, to Memory leak); miniflux ("miniflux" 100, to Memory leak); crowdsec ("crowdsec" 50); ntfy ("ntfy.sh" 47); WindowServer ("windowserver" 46); munged ("munged" 42); v2ray ("v2ray" 38); systemd-oomd ("systemd-oomd" 31); nats-server ("nats-server" 20); systemd-homed ("systemd-homed" 19); ksmbd ("ksmbd" 18); moused ("moused" 18)
- **version-control-system** (2): Pijul ("pijul" 109, to Memory leak); SCCS ("sccs" 93)
- **web-browser** (6): Dillo ("dillo" 151, to Memory leak); Ungoogled Chromium ("ungoogled chromium" 145, to Memory leak); Firefox Focus ("firefox focus" 104, to Memory leak); DuckDuckGo Browser ("duckduckgo browser" 29); Netscape Communicator ("netscape communicator" 22); Mozilla Application Suite ("mozilla suite" 21)
- **web-framework** (1): Microdot ("microdot" 19)
- **wiki** (5): Logseq ("logseq" 241, to Memory leak); PmWiki ("pmwiki" 100, to Memory leak); Wikidot ("wikidot" 70); Miraheze ("miraheze" 41); Everything2 ("everything2" 34)
- **windows-version** (1): Windows/386 ("windows/386" 20)
- **x86-cpu-feature-flag** (1): TDX ("intel tdx" 24)
- **x86-instruction** (8): FDIV ("fdiv" 74); POPCNT ("popcount" 64); CMOVcc ("cmov" 57); CMPXCHG8B ("cmpxchg8b" 29); RDSEED ("rdseed" 21); FADD ("fadd" 19); LZCNT ("lzcnt" 19); VMFUNC ("vmfunc" 19)
- **xr-headset** (4): Xreal ("xreal" 199, to Memory leak); Ivan Sutherland's head-mounted 3D display ("sword of damocles" 85); Bigscreen Beyond ("bigscreen beyond" 40); Pimax ("pimax" 24)

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: chess.

## chess-engine

9 candidates; 6 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hydra | 0 | 1 | 0 | 0.40 | leak | judge | leak | — |
| Mephisto | 0 | 1 | 0 | 0.40 | race | judge | race | — |
| Cray Blitz | 0 | 2 | 0 | 0.40 | race | judge | race | — |
| ChipTest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ChessMachine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pocket Fritz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chess (Dietrich Prinz) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brains in Bahrain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nolot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 1k zx chess, alphazero, belle, chaos, chesmac, chess 4.x, chess genius, chess tiger, chessmaster, colossus chess, crafty, critter, cuckoochess, deep blue, deep fritz, deep thought, delfi, fritz, fruit, glaurung, gnu chess, hiarcs, hitech, houdini, ikarus, ippolit, jonny, junior, kaissa, knightcap, komodo, kotok-mccarthy, leela chess zero, los alamos chess, mac hack, mchess pro, microchess, mittens, naum, rebel, rybka, sargon, scorpio, shredder, sjeng, sloppy, smarthink, socrates, spike, stockfish, strelka, toga ii, tscp, turochamp, video chess, zappa

## chess-engine
_Name a chess engine_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 3 |
| aliases | done | 9 |
| recall | failed | 116 |
| links | done | 0 |
| precision | pending |  |
| search | done | 3 |
| report | pending |  |

## chess-engine
_Name a chess engine_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 3 |
| aliases | done | 9 |
| recall | failed | 40 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (266): Prinz's program, Ethereal, Berserk, Komodo Dragon, Senpai, Igel, Koivisto, Texel, Arasan, Viridithas, Maia, Fat Fritz, Allie, Giraffe, Torch, Bernstein's program, Duchess, Ostrich, Chess Challenger, Fidelity Excel, Brutus, Sunfish, micro-Max, Vice, CPW-Engine, Fairy-Stockfish, Mediocre Chess, Zurichess, Gull, Laser, Lozza, Acornsoft Chess, AdaChess, Almond, Anatoli, Andscacs, Arachne, Auke Punter, Bagatur, Barbarossa, Bestia, Black Marlin, Booot, Bouquet, Brainfish, Bruja, Butcher, CFish, CT800, CXG Computachess I, CXG Sensor Computachess, CXG Sphinx, CXG Star Chess, Capivara, Centaur, Ceres, Cheese, Cheng, Chess Champion 2175, Chess Champion MK I, Chess Champion MK II, Chess Champion Mark IV, Chess System Tal, Chessica, CilkChess, Cinnamon, ClassicAra, Clover, Cluster Toga, Cobalt, Coda, Combusken, CompuChess, Compucolor Chess, Cumulus, Cyclone, Czołgista, DanaSah, DarkThought, Daydreamer, Deep Pink, Deep Sjeng, Defenchess, Delta, Demolito, Diep, Dorpsgek, Durandal, EdChess, El Ajedrecista, Eman, Excalibur King Arthur, Excalibur Mirage, Excalibur Phantom Force, FabChess, Fairy-Max, Fire, FireFly, Firenzina, FirstChess, Fizbo, Flux, Francesca, FrankWalter, Freccia, Ga Tech CP, Gambit Fruit, Gambit Tiger, Gandalf, Garbochess, Gargamella, Gaviota, Genesis, Genie, Gerbil, Ghost, GiuChess, Glass, Goliath, Googleplex Starthinker, GopherCheck, Greko, Greco, Hakkapeliitta, Halogen, Hannibal, ITEP Chess Program, IntelliChess, Invictus, JFresh, Jaglavak, Jellyfish, Jester, Joker, Kallisto, Kanguruh, Kasparov Chessmate, Kasparov Sparc, Kasparov's Gambit, Killer, KingSlayer, Leila, Leonidas, Leorik, Little Goliath, LittleWing, Logichess, Loki, Loop, MadChess, Meep, Mephisto Almeria, Mephisto Amsterdam, Mephisto Atlanta, Mephisto Dallas, Mephisto Europa, Mephisto Genius 68030, Mephisto III-S Glasgow, Mephisto Lyon, Mephisto MM I, Mephisto MM II, Mephisto MM IV, Mephisto MM V, Mephisto Milano, Mephisto Milano Pro, Mephisto Mondial, Mephisto Montreux, Mephisto Nigel Short, Mephisto Polgar, Mephisto Portorose, Mephisto RISC, Mephisto Rebell, Mephisto Roma, Mephisto Vancouver, Millennium ChessGenius, Minic, MinkoChess, Movei, Nalwald, Nebula, Nemorino, Nero, Nest, NeuroChess, Nirvanachess, Novag Citrine, Novag Constellation, Novag Diamond, Novag Expert, Novag Forte, Novag Sapphire, Novag Savant, Occam, Odesta Chess, OliThink, PICcolino, Patriot, Pedone, Pepito, Portfish, ProDeo, Prodigy, Prédateur, Rabbit, Requiem, RexChess, Robbolito, Rocinante, Rodent, RofChade, RomiChess, Rotor, RubiChess, Ruffian, Rufus, Rustfish, Rustic, Saitek Brute Force, Saitek Galileo, Saitek President, Saitek Renaissance, Sapeli, Sayuri, Shallow Blue, Shark, SharpChess, ShashChess, Sjaak, Small Potato, Stash, Storm, SugaR, Sungorus, Sunsetter, Supra, TASC R30, TASC R40, Tech, The King, Titan, Toledo Nanochess, Tornado, Treefrog, Tucano, Tytan, Tzunami, Vajolet, Vapor, Vega, Velvet, Viper, Virtual Kasparov, Wasp, Weiss, Winter, Woodpecker, Wukong JS, Xadreco, Xiphos, Yace, ZX Chess, Zeus, asmFish, iCE, nanoSzachy, tomitankChess.
- Folded into an existing answer as an alias (1): Stockfish.js -> Stockfish.
- Rejected to design/inbox-rejected/chess-engine.md: 1.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:48 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): PicoChess (PicoChess is a DIY chess computer software (Raspberry Pi) that uses engines such as Stockfish; it is a front end rather than an engine, though CPW lists it. Given the Engines page lists it exactly, it is accepted as a CPW-documented program.))

- Accepted into their suggested tiers as (auto), no source names them (10): Fat Fritz 2, CrazyAra, Socrates II, Tech II, Leonidas, Shark, Eman, Chessmaster, Treefrog, Gargamella.
- Folded into an existing answer as an alias (2): Sargon 2.5 -> Sargon, Maia Chess -> Maia.
- Rejected to design/inbox-rejected/chess-engine.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:55 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (571): Absolute Zero, Aconcagua, Ajedrez Táctico, Alex, Alexandria, Alf, Alfil, AliChess, Alpha I, Altair, Amateur, Amira, Amoeba, Amundsen, Amy, Amyan, AnMon, Anaconda, Anechka, Anka, Annie, Anodos, Ant, Anubis, Apep, Apollo, Apotheosis, Arabian Knight, Aramis, Arcanum, Ares, Arion, Aristarch, Armageddon, Arminius, Askaig, Aspen, Asterisk, Astra, Asymptote, Atak, Atlas, Aurora, Austerlitz, Avalanche, Averno, Axolotl, Ayito, BACE, BBChess, BSC, Baislicka, BeLL, BeRoChess, Beef, Belette, Beowulf, Boychesser, Bread, Bright, Bubble, BugChess, BugChess2, Bullitchess, Bumblebee, Buzz, CCCP, CDrill, Chekmo II, Cadie, Caipora, Caligula, Calvin, Camel, Capivara LK, Carballo, Carp, Casanchess, Casper, Catalyst, Cataphract, CeeChess, Ceibo, Celeris, Cepimetheus, Cerebro, CeylonDemon, Chal, ChandraChess, Chaturanga, Cheers, Chess 0.5X by Wim Elsenaar, Chess Champion Pocket Chess, Chess Champion Super System III, Chess Christy by Bruno Bras, Chess324, ChessBrain VB, ChessGM, ChessKISS, ChessMind, Chessatron, Chessnix, ChessterfieldCL, Chezzz, Chiron, Chispa, Chronos, Cicada, Cinder, Clarabit, Clarity, Clever Girl, Clockwork, Clovis III, Clueless, Cmcchess, Coco, Coiled, Comet, Complete Chess System II, Conic X, Cosette, Counter, Crownd, Crustik, Cupcake, CyberPagno, Cyrano, DGT Pi, Daly CP, Deep Shredder, Delphil, Deus X, Deuterium, Devel, Devre, Diablo, Didactic, Dimitri, DisasterArea, DiscoCheck, Djinn, Dog, Dolphin, Donna, Dorky, Dorpsgek Eve's Temptation, Dragon by Komodo, Dragon of Mors, Dreamer, Drofa, Drosophila, Dual, Dumb, E.T. Chess, ECE, EXchess, Ecce, Echekinator, Echo, Eeyore, Eia, Eidolon, Eleanor, Elixir, Ember, Embla, Endspiel, Enigma, EnkoChess, Eonego, Equinox, Equisetum, Erebus, Erinn, Esc, Etude, Eubos, Eunoia, Euwe, EveAnn, Exacto, Excalibur Alexandra The Great, Excalibur Ivan II The Conqueror, Excalibur Ivan The Terrible, Expositor, Facon, Faile, Fatalii, Feuerstein, Fischerle, Floyd, Fornax, FoxChess, FoxSEE, Franky, Frenzee, Freyr, Fridolin, Frolic, Frozenight, Fructosita, GChess IV, GK 2100, GOOB, Gaia, Galjoen, Gecko, Gibbon, Gilipol, Ginkgo, GnuCheese, Gödel, Gogobello, Goldfish, Gosu, Grail, Green Light Chess 3.01.2.2, Gunborg, Hamsters, Hardfiskur, Hedgehog, Heimdall, Hermann, Hobbes, Hokus-Pokus, Homer, Honzovy Sachy, Horizon, Horsie, Hussar, Hyperia, IQ, Icarus, Ifrit, Illumina, Inanis, Infrared, Integral, SciSys Intelligent Chess, Iris, Isa, Biit, JSBam, Jabba, Jackal, Jacky Chess, Javelin, Jazz, Jet, JikChess, Joker2, Juggernaut, Jumbo, JustBot, K2, KMTChess, Keele, KhepriChess, Kimbo, King of Kings, King's Out, Kingfisher, Kiwi, KnightDreamer, KnightX, KnockOut, Knur, Kobra, Kociolek, Kreveta, Ktulu, Kuma, Kurt, La Dame Blanche, Lambergar, Laurifer, Leaf, Lishex, Little Goliath Evolution, LittleThought, Lizard, Lodocase, Luminex, Luna, Lunar, Lux, Lynx, MACE-Kraken, MIDA, MOBMAT, MORA, MSCP, MSU CP, Madeleine, Maelstrom, MagicTree, Mango Paola Ajedrez, Mantissa, Marvin, MatMoi, Matacz, Matant, Matheus, Matilde, Maverick, Maxwell, Mediocre, Meltdown, Mephisto Gideon Professional, Merlin, Mess, Micah, Midnight, MinimalChess, Minke, Mint, Molybdenum, Monarch, Monik, Monochrome, Monolith, Motor, Mr Bob, Murka 3, Muse, Mustang, Myrddin, Mythos, N2, NARC Next, NG-Play, NGN, NagaSkaki, Napoleon, Naraku, Natwarlal, Nawito, Needle, Nemeton, Nemo, Nightmare, Orion, Oxidation, Oxide, PZChessBot, Pacque Expert, Panda, Parrot, PasKnight, Patricia, Patzer, Pawny, Pea, Peacekeeper, Pedantic, Peras, Perseus, Petir, Phalanx, Pharaon, Philemon, Philou, Pigeon, Pingu, Pirarucu, PlentyChess, Plisk, Pluto, PolarChess, Polaris, Pooky, Popochin, PostModernist, Pounce, Priessnitz, Princhess, Prophet, Protector, Protej, Prune, Puffin, Pulsar, Pupsi2, Qapla, Quanticade Cronus, Quark, Quazar, Queen, Quirky, Radiance, Rainman, RamJet, Ranita, Raphael, Raptor, RataAeroespacial, Ratsu, RattateChess, Ravager, Raven, Razer, Reckless, RedQueen, Renegade, Rengar, Revenge, Revolver, Rival, Robocide, Rose, Rudim, RukChess, Rusty-Rival, RuthIron, Ruthorin, RuyDos, SOS, SSSimpler, STRO4K, Sable, Sage, Sapling, Saruman, Saturn, Scarlet, Schach, Schneckbert, Schoenemann, Schola, Schooner, SciSys Graduate Chess, SciSys Junior Chess, SciSys Mini Chess, SciSys President Chess, SciSys Sensor Chess, SciSys Superstar, SciSys Turbostar, SdBC, Seawall, Seer, Sentinel, Seredina, Serendipity, Shadow, ShakeyBot, Shallow 5, Shallow Guess, Shen Yu, Shield, Simbelmyne, SimpleChess, Simplex, Sirius, Sissa, Sjakk, Skiull, Slate, Slibo, Sloth, SlowChess Blitz, Smallbrain, Smash, Snitch, Snowy, SoFCheck, Soft Jacqueline Bras, Soldat III, Solo, Soomi, Sorgenkind, SpaceDog, Spaghet BologNNese, Spark, Spartan, SpiderChess, Squared-chess, Starzix, Stellar, StockDory Koi, StockNemo, Stormphrax, Strong Malt, Sturddle, Supernova, Superultra, Surprise, Svart, Sykora, TJchess, Taltos, Tantabus, Tao, Tarnished, Tcheran, Teki 2, Terra, The Baron, Bernstein Chess Program, The Fox, Thesis, Thinker, Thom, Thor's Hammer, Thrawn, Tigran, Tiny Chess, Toad, Toledo 2000, Tom Thumb, Topple, Trace, Trinity, Trinket, Triumviratus, Truncator, Tunguska, Turbo Chess, Turbulence, Twisted Logic, Typhoon, USC CP, Ufim, Uralochka, Ursus, Vajolet2, VanillaChess, Vengeance, VeryChess, WildCat, Wowl, Wuttang, WyldChess, Xpdnt, Yakka, Ynode, Yukari, ZCT, Zahak, Zangdar, Zappa Mexico II, ZeroG, Zeta Dva, Zevra, ZigQueen, Ziggurat, Ziggy, Zoidberg, Zoomies, Akimbo, Bitbit, ByteKnight, C4ke, Chess-at-nite, chess.cpp, Chess22k, Chess4j, chessplusplus, Clrsrc, crem, Ice4, iota, Monty, P4wn, paulchen332, paw, Pawn, Pawno, Pawnocchio, pikoSzachy, smol.cs.
- Folded into an existing answer as an alias (4): Black Marlin 9.0 64-bit 4CPU -> Black Marlin, Booot 7.4 64-bit 4CPU -> Booot, Chess 7.0 by Larry Atkin -> Chess 4.x, Greenblatt Chess Program -> Mac Hack.
- Rejected to design/inbox-rejected/chess-engine.md: 0.
- Left for you in the Inbox: 118 (118 unsure, 0 titles to name, 0 clash with a tiered name).

## chess-engine
_Name a chess engine_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 3 |
| aliases | done | 94 |
| recall | done | 22 |
| links | done | 0 |
| precision | failed | 54 |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:50 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/chess-engine.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 9, pass B kept 13 of 426 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 59/59 (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/chess-engine-probe.md) |
| link coverage | WARN | 36/331 answers have an article (0 found now) (11%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 331 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 66/331 (20%) already score there, e.g. komodo, fritz, houdini, fruit, fire; classic-ai-program: 42/331 (13%) already score there, e.g. komodo, fritz, deep blue, stockfish, rybka |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 45 | 45 |
| Race condition | 173 | 173 |
| Heisenbug | 96 | 96 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/chess-engine.md).

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## chess-engine
_Name a chess engine_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 3 |
| aliases | done | 33 |
| recall | done | 22 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 1 |
| report | running |  |

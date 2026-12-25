# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: educational, learning, edutainment, tutor, children.

## educational-software

434 candidates; 347 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Step ⚠ counts said off-by-one | 4 | 1719 | 29924 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| SiMPLE ⚠ counts said off-by-one | 8 | 1466 | 25811 | 0.99 | heisenbug | judge (override) | heisenbug | — |
| Achieve! ⚠ counts said off-by-one | 3 | 1666 | 113662 | 0.97 | heisenbug | judge (override) | heisenbug | — |
| Sense ⚠ counts said off-by-one | 4 | 5698 | 10702 | 0.97 | heisenbug | judge (override) | heisenbug | — |
| Scratch | 1 | 275 | 3777 | 0.71 | npe | counts | off-by-one | — |
| Survival ⚠ counts said npe | 0 | 839 | 1917 | 0.66 | heisenbug | judge (override) | heisenbug | — |
| Freedom! ⚠ counts said leak | 0 | 90 | 1573 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Brain Age | 0 | 84 | 131 | 0.43 | leak | counts | leak | — |
| Logo | 0 | 78 | 106 | 0.42 | leak | counts | npe | — |
| Snap! | 0 | 43 | 119 | 0.39 | leak | counts | leak | — |
| Alice | 0 | 39 | 129 | 0.39 | leak | counts | leak | — |
| GeoGebra ⚠ counts said race | 0 | 41 | 9 | 0.29 | npe | judge (override) | npe | — |
| Duolingo ⚠ counts said race | 0 | 19 | 17 | 0.28 | off-by-one | judge (override) | off-by-one | — |
| MicroWorlds | 0 | 34 | 7 | 0.27 | race | counts | heisenbug | — |
| MIT App Inventor | 0 | 13 | 9 | 0.23 | race | counts | leak | — |
| AutoTutor | 0 | 13 | 8 | 0.23 | race | counts | heisenbug | — |
| Khan Academy ⚠ counts said race | 0 | 7 | 16 | 0.22 | off-by-one | judge (override) | off-by-one | — |
| Mama | 0 | 8 | 12 | 0.22 | heisenbug | counts | heisenbug | — |
| Basic Math | 0 | 9 | 8 | 0.21 | heisenbug | judge | heisenbug | — |
| Code.org | 0 | 7 | 9 | 0.20 | npe | judge | npe | — |
| Visual Logic | 0 | 5 | 13 | 0.20 | heisenbug | counts | heisenbug | — |
| Prodigy | 0 | 7 | 8 | 0.20 | leak | judge | leak | — |
| RAPTOR | 0 | 4 | 16 | 0.20 | heisenbug | counts | race | — |
| NetLogo | 0 | 5 | 9 | 0.19 | leak | judge | leak | — |
| Minecraft Education ⚠ counts said heisenbug | 0 | 12 | 2 | 0.18 | leak | judge (override) | leak | — |
| Karel ⚠ counts said heisenbug | 0 | 3 | 14 | 0.18 | leak | judge (override) | leak | — |
| Enchanting | 0 | 5 | 7 | 0.18 | heisenbug | judge | heisenbug | — |
| ScratchJr ⚠ counts said heisenbug | 0 | 14 | 1 | 0.17 | leak | judge (override) | leak | — |
| JumpStart ⚠ counts said heisenbug | 0 | 2 | 14 | 0.17 | npe | judge (override) | npe | — |
| Rosetta Stone | 0 | 3 | 7 | 0.16 | leak | judge | leak | — |
| OutNumbered! | 0 | 0 | 41 | 0.15 | heisenbug | counts | race | — |
| Sesame Street | 0 | 4 | 2 | 0.13 | leak | judge | leak | — |
| Typing Tutor | 0 | 5 | 1 | 0.12 | leak | judge | leak | — |
| ELAN | 0 | 2 | 4 | 0.12 | heisenbug | judge | heisenbug | — |
| Quizlet | 0 | 3 | 2 | 0.12 | npe | judge | npe | — |
| Mission Control | 0 | 2 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| COMAL | 0 | 2 | 2 | 0.10 | race | judge | race | — |
| Greenfoot | 0 | 3 | 1 | 0.10 | leak | judge | leak | — |
| Hopscotch | 0 | 3 | 1 | 0.10 | race | judge | race | — |
| JFLAP | 0 | 3 | 1 | 0.10 | race | judge | race | — |
| Betty's Brain | 0 | 3 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Promille | 0 | 3 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Eidetic | 0 | 1 | 4 | 0.10 | heisenbug | judge | heisenbug | — |
| Schule | 0 | 5 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Open Source Physics | 0 | 0 | 10 | 0.09 | heisenbug | counts | heisenbug | — |
| Thonny | 0 | 2 | 1 | 0.09 | leak | judge | leak | — |
| Mnemosyne | 0 | 2 | 1 | 0.09 | race | judge | race | — |
| Dora the Explorer | 0 | 1 | 2 | 0.08 | leak | judge | leak | — |
| BlueJ | 0 | 3 | 0 | 0.07 | leak | judge | leak | — |
| Etoys | 0 | 3 | 0 | 0.07 | race | judge | race | — |
| Learning Adventures! | 0 | 3 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| EarSketch | 0 | 3 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Kig | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Pencil Code | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| CrypTool | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| Ezhil | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Catrobat | 0 | 0 | 4 | 0.06 | race | judge | race | — |
| Kodu Game Lab | 0 | 2 | 0 | 0.06 | race | judge | race | — |
| ToonTalk | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Podd | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| RUR-PLE | 0 | 2 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Anki | 0 | 0 | 3 | 0.05 | npe | judge | npe | — |
| RoboMind | 0 | 0 | 3 | 0.05 | heisenbug | judge | heisenbug | — |
| Khanmigo | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| Newsela | 0 | 0 | 3 | 0.05 | race | judge | race | — |
| SuperMemo | 0 | 0 | 2 | 0.04 | leak | judge | leak | — |
| Synap | 0 | 0 | 2 | 0.04 | heisenbug | judge | heisenbug | — |
| Carmen Sandiego | 0 | 1 | 0 | 0.04 | npe | judge | npe | — |
| Zoombinis | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| AlgoTutor | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Artikulate | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| AgentCubes | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| AgentSheets | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Open Roberta | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Cyberchase | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Living Books | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Mystery at the Museums | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Quest Atlantis | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| The Kidstory Series | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Memrise | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Lightbot | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Stagecast Creator | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Swift Playgrounds | 0 | 1 | 0 | 0.04 | leak | judge | leak | — |
| Mathletics | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| The Geometer's Sketchpad | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| Logisim | 0 | 1 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| gamine | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Microsoft Small Basic | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Open English | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| TurtleStitch | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Adibou | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Lemonade Stand | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Madeline | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Operation Neptune | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Bodyworks Voyager | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Windfall: The Oil Crisis Game | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Algebrator | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| The Backyard | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| The Oregon Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Mavis Beacon Teaches Typing ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Reader Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Math Blaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Number Munchers ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mario Teaches Typing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tux Typing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tux Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GCompris ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dr. Geo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dvorak7min ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNU Typist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kalzium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kanagram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KBruch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KLettres ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KTouch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 12345 - Learn Counting ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Braincup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ham Test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MyKanji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RUTMath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rechenzwerge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reckoning Skills ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SanskritBasicsLetters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zahlenschatzjagd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| brainjogging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keypunch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KHangMan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KTuberling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ngrrram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oh My Git! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PySyCache ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tukai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Typespeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alpheios ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BASIC-256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodeMonkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DialogOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kojo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MicroMUSE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StarLogo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tynker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 3-D Body Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3-D Dinosaur Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A to Zap! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| A.D.A.M. The Inside Story ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Accelerated Reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Acme Animation Factory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Africa Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agent USA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alpha Beam with Ernie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazing Learning Games with Rayman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Amazon Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Art Alive! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthur's 1st Grade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bannercatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barney Bear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barney's Hide & Seek Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Bird's Egg Catch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Big Thinkers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue's Clues ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BooClips ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bop-A-Bet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bronkie the Bronchiasaurus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bug Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BushBuck Charms, Viking Ships & Dodo Eggs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Captain Novolin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr. Brain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cave of the Word Wizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Challenge of the Ancient Empires! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chess Mates ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Club 3DO: Station Invasion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Color a Dinosaur ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cosmic Family ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Create with Garfield ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Darby the Dragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Didi & Ditto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DinoPark Tycoon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dinosaur Safari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disney Art Academy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disney Learning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disney's Activity Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Disney's Animated Storybook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ditidaht Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donald Duck's Playground ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donald's Alphabet Chase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donkey Kong Jr. Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dr. Seuss' Fix-Up the Mix-Up Puzzler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dread Dragon Droom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eagle Eye Mysteries ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Early Learning House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Earthquake in Zipland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EcoQuest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Egypt Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Europress Bookshelf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FASTT Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fizz & Martina ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forever Growing Garden ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fraction Fever ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fritz and Chesster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fun School ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GeoSafari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gertrude's Puzzles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gertrude's Secrets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Get Water! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gizmos & Gadgets! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Granny's Garden ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gregory and the Hot Air Balloon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gus Goes to Cybertown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I Am a Teacher: Super Mario Sweater ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I.M. Meen | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| Imagination Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Injured Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James Discovers Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bear in the Big Blue House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Junior Field Trips ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kahootz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keisan Game ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kewala's Typing Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kids on Site ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KinderVentures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| L – A Mathemagical Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Learning with FuzzyWOMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Learning with Leeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Let's Talk About Me ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magic Tales ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mango Plumo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mario Is Missing! ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mario's Early Years! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mario's Time Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math Mysteries ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Math Rescue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Math for the Real World ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MayaQuest: The Mystery Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| McGee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meister Cody ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Menlo the Frog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metamorphabet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mia's Math Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mickey's 123: The Big Surprise Party ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mickey's Adventures in Numberland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mickey's Safari in Letterland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mickey's Space Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Midnight Rescue! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mighty Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Miracle Piano Teaching System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mission: T.H.I.N.K. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mixed-Up Fairy Tales ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mixed-Up Mother Goose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moop and Dreadly in the Treasure on Bing Bong Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mother Goose's Farm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mr. Potato Head Saves Veggie Valley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Muppet Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Museum Madness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| My First Alphabet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Night Zookeeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimble Numbers Ned! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noddy and the Birthday Party ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Noddy's Magic Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odell Lake ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ollo in the Sunny Valley Fair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orly's Draw-A-Story ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ozzie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Packy and Marlon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pepper's Adventures in Time ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Play with the Teletubbies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playnormous ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Playtoons ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Popeye no Eigo Asobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pyramid: Challenge of the Pharaoh's Dream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quarky & Quaysoo's Turbo Science ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quest for the Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Read, Write & Type ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reading Blaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ready to Read with Pooh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rex Ronan: Experimental Surgeon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Richard Scarry's Busytown ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robot Odyssey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocky's Boots | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Scetlander ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Science Seekers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sid the Spellbinder! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skipper & Skeeto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slater & Charlie Go Camping ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpaceKids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spellbound! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spellevator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spelling Jungle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spelunx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Wars Episode I: The Gungan Frontier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Wars Math: Jabba's Game Galaxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Star Wars: DroidWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Star Wars: Pit Droids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starflyers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stickybear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Storybook Weaver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Strategy Challenges Collection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Swamp Gas Visits the United States of America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Adventures of Peter Rabbit & Benjamin Bunny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The American Girls Premiere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The ClueFinders ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Crystal Rainforest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Magic School Bus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The Playroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Search Series ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Secret Island of Dr. Quandary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Spy's Adventures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Treehouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Yukon Trail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thinkin' Things ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Time Riders in American History ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Treasure Cove! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Treasure Galaxy! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Treasure MathStorm! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Treasure Mountain! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tuneland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Undersea Adventure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WWF Panda Junior ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wally Bear and the NO! Gang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Where's Waldo?: Exploring Geography ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wiggins in Storyland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wishbone and the Amazing Odyssey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Word Munchers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Word Rescue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Writer Rabbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zaark and the Night Team ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoyon Patrol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zurk's Learning Safari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kid Pix ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Brainscape ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cobocards ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cram.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tinycards ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fresh Memory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenCards ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Topgrade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CodeCombat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CodinGame ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Codewars ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Code Hero ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Colobot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Builder Garage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Algoid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delta Drawing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Design By Numbers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flowgorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hackety Hack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PSeInt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Actor-Lab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PhET Interactive Simulations ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bobo Explores Light ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiwaka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tux Paint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SonoSim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ABCmouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DreamBox Learning ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Time4Learning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Accelerated Math ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Compu-Math: Fractions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Desmos ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Maths Pathway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mathspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MathFacts in a Flash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zearn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DragonBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FutureU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EarMaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Syntorial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yousician ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Socrates Jones: Pro Philosopher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iCivics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Compu-Read ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hooked on Phonics ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MobyMax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ 180 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reading Eggs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Science Sleuths ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ratatype ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Touch Typist Typing Tutor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Typequick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super Seekers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Solvers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Explore Yellowstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpongeBob SquarePants Typing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Think Quick! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Logic Quest 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Road Adventures USA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoboomafoo Animal Alphabet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zoboomafoo Creature Quest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liberty's Kids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| All-Star Typing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MetroGnomes' Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Children's Writing & Publishing Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magic Spells ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bumble Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bumble Plot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moptown Hotel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moptown Parade ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wordspinner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Juggles' Butterfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Juggles' Rainbow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Juggles' House ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Codecademy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Big Brain Academy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kiten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonic's Schoolhouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inanimate Alice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Motoko-chan no Wonder Kitchen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Where's Waldo at the Circus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Africa Quiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geoperion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adventures with Barbie: Ocean Discovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chill Manor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hello, Mario! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pokémon Project Studio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimPark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pleco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ChipWits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artspeak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CESIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Little Computer 3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rapira ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carmen Sandiego's ThinkQuick Challenge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Where in the World is Carmen Sandiego? Treasures of Knowledge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fisher-Price Toddler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fisher-Price Preschool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fisher-Price Kindergarten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caillou's Magic Playhouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caillou's Four Seasons of Fun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caillou's Party Fun and Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthur: Ready to Race ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jay Jay the Jet Plane ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthur's Absolutely Fun Day! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Khan Academy (counts said race, now off-by-one), JumpStart (counts said heisenbug, now npe), Step (counts said off-by-one, now heisenbug), ScratchJr (counts said heisenbug, now leak), Sense (counts said off-by-one, now heisenbug), Freedom! (counts said leak, now heisenbug), Duolingo (counts said race, now off-by-one), Karel (counts said heisenbug, now leak), GeoGebra (counts said race, now npe), Achieve! (counts said off-by-one, now heisenbug), Minecraft Education (counts said heisenbug, now leak), Survival (counts said npe, now heisenbug), SiMPLE (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## educational-software
_Name a classic educational game or learning program (like Oregon Trail or Duolingo)_

Works on my machine:
- [ ] Zoombinis
- [ ] Lemonade Stand
- [ ] Mario Teaches Typing
- [ ] Number Munchers
- [ ] The Yukon Trail
- [ ] other: 

Bit Flip:
- [ ] Rocky's Boots
- [ ] Captain Novolin
- [ ] Agent USA
- [ ] Odell Lake
- [ ] Moptown Parade
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 195 |
| harvest | done | 2 |
| filter | done | 227 |
| compare | done | 0 |
| escalate | done | 38 |
| merge | done | 36 |
| aliases | done | 72 |
| recall | failed | 53 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## educational-software
_Name a classic educational game or learning program (like Oregon Trail or Duolingo)_

Works on my machine:
- [ ] Zoombinis
- [ ] Lemonade Stand
- [ ] Mario Teaches Typing
- [ ] Number Munchers
- [ ] The Yukon Trail
- [ ] other: 

Bit Flip:
- [ ] Rocky's Boots
- [ ] Captain Novolin
- [ ] Agent USA
- [ ] Odell Lake
- [ ] Moptown Parade
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 195 |
| harvest | done | 2 |
| filter | done | 227 |
| compare | done | 0 |
| escalate | done | 38 |
| merge | done | 36 |
| aliases | done | 72 |
| recall | failed | 31 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## educational-software
_Name a classic educational game or learning program (like Oregon Trail or Duolingo)_

Works on my machine:
- [ ] Zoombinis
- [ ] Lemonade Stand
- [ ] Mario Teaches Typing
- [ ] Number Munchers
- [ ] The Yukon Trail
- [ ] other: 

Bit Flip:
- [ ] Rocky's Boots
- [ ] Captain Novolin
- [ ] Agent USA
- [ ] Odell Lake
- [ ] Moptown Parade
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 195 |
| harvest | done | 2 |
| filter | done | 227 |
| compare | done | 0 |
| escalate | done | 38 |
| merge | done | 36 |
| aliases | done | 72 |
| recall | failed | 13 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 12:12 UTC (Sonnet; its 15 unsure to Opus, which answered 11; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (71): Headline Harry and the Great Paper Race, Crosscountry USA, Algebra Blaster, Phoenix Quest, Math Workshop, Millie's Math House, Bailey's Book House, Kid Phonics, Alphabet Zoo, Mickey's ABC's, Starfall, Endless Alphabet, Dr. Seuss's ABC, Kidspiration, Teach Your Monster to Read, TypingClub, Typing.com, keybr, RapidTyping, Type to Learn, Typer Shark, Master of Typing, Stamina Typing Tutor, TypingMaster, All the Right Type, UltraKey, Bitsbox, Daisy the Dinosaur, Turtle Academy, Babbel, Busuu, Pimsleur, Brilliant, Photomath, Mango Languages, Socratic, Mimo, Sololearn, freeCodeCamp, Tandem, HelloTalk, Rocket Languages, Fluenz, Transparent Language, Drops, LingoDeer, Mondly, Elevate, Peak, CogniFit, BrainHQ, Brain Age 2, Brain Challenge, Brain Age: Concentration Training, Mind Games, Fit Brains, Brain Age Express, Little Man Computer, MARS, SPIM, CPU Sim, Ripes, Venus, CircuitVerse, Python Tutor, VisuAlgo, Algodoo, Interactive Physics, Crocodile Clips, Cisco Packet Tracer, Falstad Circuit Simulator.
- Folded into an existing answer as an alias (3): Math Munchers -> Number Munchers, Kid Pix Studio Deluxe -> Kid Pix, Scratch Desktop -> Scratch.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/educational-software.md: 8.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 12:32 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/educational-software.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Rocky's Boots; I.M. Meen): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 521, pass B kept 480 of 2397 harvested lines |
| obvious coverage | PASS | 23/23 obvious answers accepted; skipped: Scratch (its names match 2 different answers) |
| head recall | PASS | head 39/42 well-known probe answers playable (93%, bar 80% for claude-sonnet-5-5); all depths 168/172 (98%); 4 Inbox-only, 0 added to the Inbox; misses: The Market Trail, Number Crunchers, Mystery Math Island, Fun with Spelling, Sesame Street Learning, Reading Rabbit, Blockly, Mindstorms Education, Brain Training Wii, Nand2Tetris (design/recall/educational-software-probe.md) |
| link coverage | PASS | 229/510 answers have an article (229 found now) (45%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 510 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 19 | 19 |
| Memory leak | 45 | 45 |
| Race condition | 97 | 97 |
| Heisenbug | 343 | 343 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 9.

Source gaps (report only, adopting a source is the owner's call): 21 listed answers the bank lacks; 20 proposed sources exist (design/source-audit/educational-software.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Rocky's Boots**: other: Rocky's Boots was designed by Warren Robinett, creator of Atari's Adventure and its famous hidden-credit Easter egg, and teaches logic gates using that game's room-based design.
- **Works on my machine: I.M. Meen** (joke): Meme-literate players type this 1995 grammar game to show off, because its bizarre villain cutscenes, from the studio behind the CD-i Zelda animations, became YouTube Poop staples.

Contenders:

- Bit Flip: Lemonade Stand: first: Lemonade Stand was written in 1973 by Bob Jamison for the Minnesota Educational Computing Consortium and was later ported to the Apple II, which shipped with it on disk.
- Bit Flip: Captain Novolin: oddity: Captain Novolin is a SNES game whose superhero is a type 1 diabetic: players fight junk-food aliens while keeping his blood glucose in range by choosing what he eats.
- Works on my machine: Robot Odyssey: Programmers cite this brutally hard 1984 circuit-building game to signal early hardware-logic credentials, though some would name it simply as a fond memory.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## educational-software
_Name a classic educational game or learning program (like Oregon Trail or Duolingo)_

Works on my machine:
- [ ] Zoombinis
- [ ] Lemonade Stand
- [ ] Mario Teaches Typing
- [ ] Number Munchers
- [ ] The Yukon Trail
- [ ] other: 

Bit Flip:
- [ ] Rocky's Boots
- [ ] Captain Novolin
- [ ] Agent USA
- [ ] Odell Lake
- [ ] Moptown Parade
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 195 |
| harvest | done | 2 |
| filter | done | 227 |
| compare | done | 0 |
| escalate | done | 38 |
| merge | done | 36 |
| aliases | done | 63 |
| recall | done | 25 |
| links | done | 1 |
| precision | done | 8 |
| search | done | 1 |
| report | running |  |

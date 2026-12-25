# Scoring: classic-ai-program (Name an AI program from before 2012)

405 answers (Bit Flip and Works on my machine left out); 31 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 3 | 0 |
| npe | 26 (6%) | 27 | 0 |
| leak | 38 (9%) | 37 | 0 |
| race | 25 (6%) | 26 | 0 |
| heisenbug | 313 (77%) | 312 | 0 |

Same tier as today: 403/405 (100%).

## Off-by-one (3)

Deep Blue 4.7 [0c 0q 0f 0s 0p], ELIZA 4.5 [21737c 0q 2f 0s 70p], Watson 4.5 [0c 2421q 0f 0s 76p]

## Null pointer exception (26)

LISP 4.0* [0c 6299q 1f 0s 0p], Babel Fish 4.0* [0c 29q 5f 0s 0p], perceptron 3.0* [10605c 484q 0f 0s 3p], WolframAlpha 3.0* [0c 265q 0f 0s 0p], SpamAssassin 2.8 [0c 683q 34f 0s 66p], Dragon NaturallySpeaking 2.7 [2009c 150q 0f 0s 0p], Akinator 2.7 [8206c 0q 0f 0s 15p], OpenCV 2.6 [2614c 73485q 51f 0s 423p], ALICE 2.4 [1238c 26q 0f 0s 1p], Fritz 2.4 [0c 0q 0f 0s 1p], Cleverbot 2.4 [4325c 0q 0f 0s 15p], Samuel's checkers program 2.3 [0c 0q 0f 0s 1p], Stockfish 2.3 [0c 0q 27f 0s 0p], MYCIN 2.2 [1344c 0q 0f 0s 0p], Tesseract 2.2 [1923c 53q 48f 0s 32p], 20Q 2.1 [0c 0q 0f 0s 0p], Prolog 2.1 [7570c 13437q 0f 0s 838p], NLTK 2.1 [0c 7140q 1f 0s 32p], Siri 2.0* [29224c 426q 0f 0s 0p], Planner 2.0* [0c 0q 0f 0s 0p], ACRONYM 2.0* [0c 0q 2f 0s 0p], BACON 2.0* [0c 0q 0f 0s 0p], Stanley 2.0* [0c 0q 0f 0s 0p], scikit-learn 1.4 [2618c 28193q 0f 0s 263p]^, DLV 0.6 [33c 0q 0f 24989s 0p]^, Google Translate 0.0* [114298c 1905q 1f 0s 816p]^

## Memory leak (38)

Stanford CoreNLP 1.7 [0c 3308q 2f 0s 1p], LIBSVM 1.7 [76c 1246q 26f 0s 1p], CMU Sphinx 1.6 [189c 682q 0f 0s 1p], Stanford Parser 1.6 [0c 3308q 4f 0s 0p], RapidMiner 1.5 [494c 512q 2f 0s 1p], Drools 1.5 [0c 4074q 1f 0s 29p], Pandorabots 1.4 [62c 30q 0f 0s 0p], Dlib 1.3 [113c 1099q 26f 0s 13p], KNIME 1.3 [1070c 307q 4f 0s 9p], SWI-Prolog 1.2 [0c 1231q 26f 1321s 53p], Vowpal Wabbit 1.2 [182c 303q 12f 0s 6p], Theano 1.1 [237c 2449q 0f 0s 21p], Apache OpenNLP 1.1 [99c 679q 6f 0s 2p], Maven 1.1 [0c 88816q 40f 0s 0p], Orange 1.0 [1066c 0q 5f 5774s 0p], Kaldi 1.0 [188c 108q 7f 0s 0p], Houdini 1.0* [0c 60q 1f 0s 0p], SVMlight 0.9 [0c 98q 0f 0s 0p], Zappa 0.9 [0c 242q 0f 0s 0p], CARMEN 0.9 [0c 35q 0f 0s 0p], Moses 0.9 [0c 54q 0f 0s 0p], ECLiPSe 0.9 [64c 83q 22f 0s 0p], BlackBox 0.9 [0c 68q 4f 0s 0p], Hydra 0.9 [616c 107q 0f 0s 0p], VLFeat 0.8 [0c 158q 6f 0s 0p], UIMA 0.8 [102c 420q 0f 0s 3p], Golem 0.8 [40643c 0q 3f 0s 0p], Coq 0.8 [7845c 0q 10f 0s 8p], FF 0.8 [0c 115q 4f 0s 0p], ELKI 0.8 [116c 164q 3f 0s 2p], SICStus Prolog 0.8 [0c 136q 0f 0s 10p], Gecode 0.7 [0c 55q 15f 344s 11p], Experiments in Musical Intelligence 0.7 [9209c 0q 0f 0s 0p], Isabelle 0.7 [0c 1127q 4f 0s 40p], ACL2 0.7 [538c 38q 7f 0s 31p], Encog 0.7 [43c 243q 0f 0s 0p], Agda 0.6 [0c 841q 9f 2983s 140p], mlpack 0.3 [80c 68q 16f 0s 0p]

## Race condition (25)

GNU Chess 1.9 [398c 0q 37f 0s 0p], SHRDLU 1.9 [1374c 0q 0f 0s 35p], Logic Theorist 1.7 [3156c 0q 0f 0s 0p], ConceptNet 1.6 [0c 12q 0f 0s 4p], Player/Stage 1.5 [0c 15q 0f 0s 0p], LeNet 1.4 [2264c 0q 0f 0s 9p], GNU Go 1.4 [0c 0q 36f 0s 4p], Cyc 1.3 [1960c 16q 1f 0s 23p], SmarterChild 1.2 [2112c 0q 0f 0s 19p], Dr. Sbaitso 1.1 [1525c 0q 0f 0s 20p], AARON 1.0 [2866c 0q 0f 0s 0p], Apertium 1.0 [0c 15q 10f 0s 3p], GNU Backgammon 1.0 [0c 0q 22f 0s 1p], GIZA++ 1.0 [0c 21q 0f 0s 0p], GOCR 0.9 [0c 0q 23f 0s 0p], FreeLing 0.9 [0c 12q 2f 0s 1p], LingPipe 0.8 [0c 27q 0f 0s 0p], Interlisp 0.8 [215c 0q 0f 0s 52p], EURISKO 0.7 [0c 0q 0f 0s 24p], Neuroph 0.6 [30c 11q 0f 0s 0p], Toledo Nanochess 0.6 [0c 0q 0f 0s 20p], Metamath 0.6 [655c 0q 8f 113s 40p], Mizar 0.4 [589c 2q 1f 0s 20p], OpenNN 0.3 [61c 11q 3f 0s 0p], MUMBLE 0.0* [0c 0q 32f 0s 0p]

## Heisenbug (313)

IBM ViaVoice 2.0 [288c 0q 0f 0s 5p], ID3 1.9 [0c 0q 0f 0s 0p], C4.5 1.9 [0c 0q 0f 0s 0p], Eugene Goostman 1.9 [1498c 0q 0f 0s 3p], Weka 1.9 [1045c 0q 11f 0s 0p], Kuki 1.9 [572c 0q 0f 0s 2p], Rybka 1.9 [0c 0q 0f 0s 7p], DragonDictate 1.7 [236c 0q 0f 0s 0p], Chess Genius 1.7 [0c 0q 0f 0s 0p], Chess Titans 1.7 [0c 0q 0f 0s 0p], ROS 1.7 [0c 0q 0f 0s 0p], General Problem Solver 1.7 [860c 0q 0f 0s 0p], Jabberwacky 1.7 [1465c 0q 0f 0s 0p], Chinook 1.7 [0c 0q 0f 0s 0p], Apache Mahout 1.6 [157c 0q 3f 0s 0p], PARRY 1.6 [769c 0q 0f 0s 0p], Z3 1.6 [0c 0q 0f 0s 5p], HTK 1.5 [51c 0q 0f 0s 0p], TD-Gammon 1.5 [365c 0q 0f 0s 7p], ACT-R 1.5 [1097c 0q 0f 0s 0p], Fritz and Chesster 1.4 [0c 0q 0f 0s 0p], OCRopus 1.4 [0c 0q 2f 0s 2p], Video Chess 1.4 [0c 0q 0f 0s 0p], CLIPS 1.4 [533c 0q 13f 0s 0p], SYSTRAN 1.4 [0c 0q 0f 0s 4p], Sargon 1.4 [0c 0q 1f 0s 0p], Mark V. Shaney 1.4 [730c 0q 0f 0s 0p], EMYCIN 1.4 [0c 0q 0f 0s 0p], Caïssa 1.3 [0c 0q 0f 0s 0p], Elbot 1.3 [0c 0q 0f 0s 0p], MENACE 1.3 [0c 0q 0f 0s 3p], SimSimi 1.3 [934c 0q 0f 0s 0p], clasp 1.3 [0c 0q 7f 0s 0p], Samuel Checkers-playing Program 1.3 [0c 0q 0f 0s 1p], Pocket Fritz 1.3 [0c 0q 0f 0s 1p], Kotok-McCarthy 1.2 [0c 0q 0f 0s 0p], Kismet 1.2 [619c 0q 19f 0s 0p], Colossus Chess 1.2 [0c 0q 0f 0s 0p], Junior 1.2 [0c 0q 0f 0s 0p], Copycat 1.2 [227c 0q 2f 0s 0p], Mephisto 1.2 [0c 2q 0f 0s 0p], Lenny 1.2 [0c 0q 0f 0s 0p], Crafty 1.2 [0c 0q 10f 0s 0p], Never-Ending Language Learning 1.2 [94c 0q 0f 0s 0p], Microchess 1.2 [0c 0q 0f 0s 9p], Fuego 1.2 [0c 0q 3f 0s 0p], Chess Tiger 1.2 [0c 0q 0f 0s 0p], True Knowledge 1.2 [0c 0q 0f 0s 0p], GRASP 1.2 [0c 0q 1f 0s 0p], KEE 1.2 [0c 0q 0f 0s 0p], Socrates 1.1 [0c 0q 0f 0s 0p], STRIPS 1.1 [594c 0q 0f 0s 0p], MChess Pro 1.1 [0c 0q 0f 0s 2p], MARGIE 1.1 [0c 0q 0f 0s 0p], Festival Speech Synthesis System 1.1 [251c 0q 17f 0s 0p], NETtalk 1.1 [0c 0q 0f 0s 0p], XCON 1.1 [657c 0q 0f 0s 0p], Twelf 1.1 [238c 0q 4f 162s 2p], Open Mind Common Sense 1.1 [267c 0q 0f 0s 0p], Polaris 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

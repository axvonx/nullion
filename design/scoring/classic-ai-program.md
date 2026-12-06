# Scoring: classic-ai-program (Name an AI program from before 2012)

173 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (2%) | 3 | 0 |
| npe | 16 (9%) | 16 | 0 |
| leak | 20 (12%) | 20 | 0 |
| race | 11 (6%) | 8 | 0 |
| heisenbug | 123 (71%) | 126 | 0 |

Same tier as today: 170/173 (98%).

## Off-by-one (3)

Deep Blue 4.7 [0c 0q 0f 0s 0p], ELIZA 4.5 [21737c 0q 2f 0s 70p], Watson 4.5 [0c 2421q 0f 0s 76p]

## Null pointer exception (16)

LISP 4.0* [0c 6299q 1f 0s 0p], perceptron 3.0* [10605c 484q 0f 0s 3p], Dragon NaturallySpeaking 2.7 [2009c 150q 0f 0s 0p], Akinator 2.7 [8206c 0q 0f 0s 15p], OpenCV 2.6 [2614c 73485q 51f 0s 423p], ALICE 2.4 [1238c 26q 0f 0s 1p], Fritz 2.4 [0c 0q 0f 0s 1p], Cleverbot 2.4 [4325c 0q 0f 0s 15p], Samuel's checkers program 2.3 [0c 0q 0f 0s 1p], Stockfish 2.3 [0c 0q 27f 0s 0p], MYCIN 2.2 [1344c 0q 0f 0s 0p], Prolog 2.1 [7570c 13437q 0f 0s 838p], Siri 2.0* [29224c 426q 0f 0s 0p], Planner 2.0* [0c 0q 0f 0s 0p], scikit-learn 1.4 [2618c 28193q 0f 0s 263p]^, Google Translate 0.0* [114298c 1905q 1f 0s 816p]^

## Memory leak (20)

LIBSVM 1.7 [76c 1246q 26f 0s 1p], CMU Sphinx 1.6 [189c 682q 0f 0s 1p], RapidMiner 1.5 [494c 512q 0f 0s 1p], Pandorabots 1.4 [62c 30q 0f 0s 0p], Dlib 1.3 [113c 1099q 26f 0s 13p], KNIME 1.3 [1070c 307q 4f 0s 9p], SWI-Prolog 1.2 [0c 1231q 26f 1321s 53p], Vowpal Wabbit 1.2 [182c 303q 12f 0s 6p], Theano 1.1 [237c 2449q 0f 0s 21p], Orange 1.0 [1066c 0q 5f 5774s 0p], Kaldi 1.0 [188c 108q 7f 0s 0p], UIMA 0.8 [102c 420q 0f 0s 3p], Coq 0.8 [7845c 0q 10f 0s 8p], ELKI 0.8 [116c 164q 3f 0s 2p], SICStus Prolog 0.8 [0c 136q 0f 0s 10p], Isabelle 0.7 [0c 1127q 4f 0s 40p], ACL2 0.7 [538c 38q 7f 0s 31p], Encog 0.7 [43c 243q 0f 0s 0p], Agda 0.6 [0c 841q 9f 2983s 140p], mlpack 0.3 [80c 68q 16f 0s 0p]

## Race condition (11)

SHRDLU 1.9 [1374c 0q 0f 0s 35p], Logic Theorist 1.7 [3156c 0q 0f 0s 0p], LeNet 1.4 [2264c 0q 0f 0s 9p], Cyc 1.3 [1960c 16q 1f 0s 23p], SmarterChild 1.2 [2112c 0q 0f 0s 19p], Dr. Sbaitso 1.1 [1525c 0q 0f 0s 20p], ECLiPSe 0.9 [64c 0q 22f 0s 0p], Neuroph 0.6 [30c 11q 0f 0s 0p], Metamath 0.6 [655c 0q 8f 113s 40p], Mizar 0.4 [589c 2q 1f 0s 20p], OpenNN 0.3 [61c 11q 3f 0s 0p]

## Heisenbug (123)

IBM ViaVoice 2.0 [288c 0q 0f 0s 5p], Eugene Goostman 1.9 [1498c 0q 0f 0s 3p], Weka 1.9 [1045c 0q 11f 0s 0p], Kuki 1.9 [572c 0q 0f 0s 2p], DragonDictate 1.7 [236c 0q 0f 0s 0p], General Problem Solver 1.7 [860c 0q 0f 0s 0p], Jabberwacky 1.7 [1465c 0q 0f 0s 0p], Chinook 1.7 [0c 0q 0f 0s 0p], Apache Mahout 1.6 [157c 0q 3f 0s 0p], PARRY 1.6 [769c 0q 0f 0s 0p], HTK 1.5 [51c 0q 0f 0s 0p], TD-Gammon 1.5 [365c 0q 0f 0s 7p], ACT-R 1.5 [1097c 0q 0f 0s 0p], OCRopus 1.4 [0c 0q 2f 0s 2p], CLIPS 1.4 [533c 0q 13f 0s 0p], SimSimi 1.3 [934c 0q 0f 0s 0p], Copycat 1.2 [227c 0q 2f 0s 0p], Mephisto 1.2 [0c 2q 0f 0s 0p], Lenny 1.2 [0c 0q 0f 0s 0p], Never-Ending Language Learning 1.2 [94c 0q 0f 0s 0p], STRIPS 1.1 [594c 0q 0f 0s 0p], NETtalk 1.1 [0c 0q 0f 0s 0p], XCON 1.1 [657c 0q 0f 0s 0p], Twelf 1.1 [238c 0q 4f 162s 2p], Polaris 1.1 [0c 0q 0f 0s 0p], Komodo 1.1 [0c 8q 0f 0s 0p], MegaHAL 1.1 [209c 0q 0f 0s 11p], Advice taker 1.1 [129c 0q 0f 0s 0p], Logistello 1.1 [41c 0q 0f 0s 0p], Soar 1.1 [915c 0q 3f 0s 0p], Shakey 1.1 [1433c 0q 0f 0s 0p], STUDENT 1.1 [123c 0q 0f 0s 0p], DENDRAL 1.0 [450c 0q 0f 0s 0p], MALLET 1.0 [0c 0q 3f 0s 0p], Shogun 1.0 [0c 0q 4f 0s 0p], Radiant AI 1.0 [659c 0q 0f 0s 0p], NeuroSolutions 1.0 [0c 0q 0f 0s 0p], Deep Thought 1.0* [0c 0q 0f 0s 0p], Torch 1.0 [0c 0q 4f 0s 2p], Infer.NET 1.0 [51c 5q 0f 0s 0p], CHAOS 1.0 [0c 0q 0f 0s 0p], VP-Expert 0.9 [15c 0q 0f 0s 0p], Emergent 0.9 [182c 0q 1f 0s 0p], Procedural reasoning system 0.9 [90c 0q 0f 0s 0p], KeY 0.9 [35c 0q 0f 0s 0p], Quintus Prolog 0.9 [0c 0q 0f 0s 0p], Racter 0.9 [446c 0q 0f 0s 11p], KingsRow 0.8 [0c 0q 0f 0s 0p], PhoX 0.8 [0c 0q 0f 0s 0p], EPAM 0.8 [619c 0q 0f 0s 0p], GATE 0.8 [68c 0q 0f 0s 0p], DUAL 0.8 [34c 0q 0f 0s 0p], Jape 0.8 [76c 0q 1f 0s 0p], 4CAPS 0.8 [36c 0q 0f 0s 0p], Verbot 0.8 [72c 0q 0f 0s 9p], INTERNIST-1 0.8 [110c 0q 0f 0s 0p], KL1 0.8 [0c 0q 0f 0s 0p], Otter 0.8 [56c 0q 0f 0s 0p], Los Alamos chess 0.8 [0c 0q 0f 0s 0p], Shyster 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

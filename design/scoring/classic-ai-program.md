# Scoring: classic-ai-program (Name an AI program from before 2012)

173 answers (Bit Flip and Works on my machine left out); 9 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (2%) | 3 | 0 |
| npe | 16 (9%) | 16 | 0 |
| leak | 20 (12%) | 20 | 0 |
| race | 8 (5%) | 8 | 0 |
| heisenbug | 126 (73%) | 126 | 0 |

Same tier as today: 173/173 (100%).

## Off-by-one (3)

Deep Blue 4.7 [0c 0q 0f 0s], ELIZA 4.5 [21737c 0q 2f 0s], Watson 4.5 [0c 2421q 0f 0s]

## Null pointer exception (16)

LISP 4.0* [0c 6299q 1f 0s], perceptron 3.0* [10605c 484q 0f 0s], Dragon NaturallySpeaking 2.7 [2009c 150q 0f 0s], Akinator 2.7 [8206c 0q 0f 0s], OpenCV 2.6 [2614c 73485q 51f 0s], ALICE 2.4 [1238c 26q 0f 0s], Fritz 2.4 [0c 0q 0f 0s], Cleverbot 2.4 [4325c 0q 0f 0s], Samuel's checkers program 2.3 [0c 0q 0f 0s], Stockfish 2.3 [0c 0q 27f 0s], MYCIN 2.2 [1344c 0q 0f 0s], Prolog 2.1 [7570c 13437q 0f 0s], Siri 2.0* [29224c 426q 0f 0s], Planner 2.0* [0c 0q 0f 0s], scikit-learn 1.4 [2618c 28193q 0f 0s]^, Google Translate 0.0* [114298c 1905q 1f 0s]^

## Memory leak (20)

LIBSVM 1.7 [76c 1246q 26f 0s], CMU Sphinx 1.6 [189c 682q 0f 0s], RapidMiner 1.5 [494c 512q 0f 0s], Pandorabots 1.4 [62c 30q 0f 0s], Dlib 1.3 [113c 1099q 26f 0s], KNIME 1.3 [1070c 307q 4f 0s], SWI-Prolog 1.2 [0c 1231q 26f 1321s], Vowpal Wabbit 1.2 [182c 303q 12f 0s], Theano 1.1 [237c 2449q 0f 0s], Orange 1.0 [1066c 0q 5f 5774s], Kaldi 1.0 [188c 108q 7f 0s], UIMA 0.8 [102c 420q 0f 0s], Coq 0.8 [7845c 0q 10f 0s], ELKI 0.8 [116c 164q 3f 0s], SICStus Prolog 0.8 [0c 136q 0f 0s], Isabelle 0.7 [0c 1127q 4f 0s], ACL2 0.7 [538c 38q 7f 0s], Encog 0.7 [43c 243q 0f 0s], Agda 0.6 [0c 841q 9f 2983s], mlpack 0.3 [80c 68q 16f 0s]

## Race condition (8)

Logic Theorist 1.7 [3156c 0q 0f 0s], LeNet 1.4 [2264c 0q 0f 0s], Cyc 1.3 [1960c 16q 1f 0s], SmarterChild 1.2 [2112c 0q 0f 0s], Dr. Sbaitso 1.1 [1525c 0q 0f 0s], ECLiPSe 0.9 [64c 0q 22f 0s], Neuroph 0.6 [30c 11q 0f 0s], OpenNN 0.3 [61c 11q 3f 0s]

## Heisenbug (126)

IBM ViaVoice 2.0 [288c 0q 0f 0s], Eugene Goostman 1.9 [1498c 0q 0f 0s], Weka 1.9 [1045c 0q 11f 0s], Kuki 1.9 [572c 0q 0f 0s], SHRDLU 1.9 [1374c 0q 0f 0s], DragonDictate 1.7 [236c 0q 0f 0s], General Problem Solver 1.7 [860c 0q 0f 0s], Jabberwacky 1.7 [1465c 0q 0f 0s], Chinook 1.7 [0c 0q 0f 0s], Apache Mahout 1.6 [157c 0q 3f 0s], PARRY 1.6 [769c 0q 0f 0s], HTK 1.5 [51c 0q 0f 0s], TD-Gammon 1.5 [365c 0q 0f 0s], ACT-R 1.5 [1097c 0q 0f 0s], OCRopus 1.4 [0c 0q 2f 0s], CLIPS 1.4 [533c 0q 13f 0s], SimSimi 1.3 [934c 0q 0f 0s], Copycat 1.2 [227c 0q 2f 0s], Mephisto 1.2 [0c 2q 0f 0s], Lenny 1.2 [0c 0q 0f 0s], Never-Ending Language Learning 1.2 [94c 0q 0f 0s], STRIPS 1.1 [594c 0q 0f 0s], NETtalk 1.1 [0c 0q 0f 0s], XCON 1.1 [657c 0q 0f 0s], Twelf 1.1 [238c 0q 4f 162s], Polaris 1.1 [0c 0q 0f 0s], Komodo 1.1 [0c 8q 0f 0s], MegaHAL 1.1 [209c 0q 0f 0s], Advice taker 1.1 [129c 0q 0f 0s], Logistello 1.1 [41c 0q 0f 0s], Soar 1.1 [915c 0q 3f 0s], Shakey 1.1 [1433c 0q 0f 0s], STUDENT 1.1 [123c 0q 0f 0s], DENDRAL 1.0 [450c 0q 0f 0s], MALLET 1.0 [0c 0q 3f 0s], Shogun 1.0 [0c 0q 4f 0s], Radiant AI 1.0 [659c 0q 0f 0s], NeuroSolutions 1.0 [0c 0q 0f 0s], Deep Thought 1.0* [0c 0q 0f 0s], Torch 1.0 [0c 0q 4f 0s], Infer.NET 1.0 [51c 5q 0f 0s], CHAOS 1.0 [0c 0q 0f 0s], VP-Expert 0.9 [15c 0q 0f 0s], Emergent 0.9 [182c 0q 1f 0s], Procedural reasoning system 0.9 [90c 0q 0f 0s], KeY 0.9 [35c 0q 0f 0s], Quintus Prolog 0.9 [0c 0q 0f 0s], Racter 0.9 [446c 0q 0f 0s], KingsRow 0.8 [0c 0q 0f 0s], PhoX 0.8 [0c 0q 0f 0s], EPAM 0.8 [619c 0q 0f 0s], GATE 0.8 [68c 0q 0f 0s], DUAL 0.8 [34c 0q 0f 0s], Jape 0.8 [76c 0q 1f 0s], 4CAPS 0.8 [36c 0q 0f 0s], Verbot 0.8 [72c 0q 0f 0s], INTERNIST-1 0.8 [110c 0q 0f 0s], KL1 0.8 [0c 0q 0f 0s], Otter 0.8 [56c 0q 0f 0s], Los Alamos chess 0.8 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

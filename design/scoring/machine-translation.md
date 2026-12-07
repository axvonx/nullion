# Scoring: machine-translation (Name a machine translation system)

42 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (5%) | 3 | 0 |
| npe | 16 (38%) | 9 | 0 |
| leak | 0 (0%) | 7 | 0 |
| race | 1 (2%) | 7 | 0 |
| heisenbug | 23 (55%) | 16 | 0 |

Same tier as today: 23/42 (55%).

## Off-by-one (2)

Google Translate 6.5 [114298c 1905q 1f 380s 0p], Microsoft Translator 4.7 [789c 364q 0f 0s 0p]

## Null pointer exception (16)

DeepL Translator 4.4 [16535c 76q 3f 0s 0p], Babel Fish 4.0* [924c 29q 5f 0s 0p], Amazon Translate 3.2 [0c 16q 0f 0s 0p], Google Neural Machine Translation 3.1 [678c 0q 0f 0s 0p], Yandex Translate 3.1 [1203c 0q 0f 0s 0p], Baidu Fanyi 2.8 [84c 0q 0f 0s 0p], SYSTRAN 2.4 [260c 0q 0f 0s 0p], Naver Papago 2.4 [805c 0q 0f 0s 0p], Reverso 2.4 [759c 0q 1f 0s 0p], IBM Watson Language Translator 2.4 [0c 0q 0f 0s 0p], Skype Translator 2.3 [0c 0q 0f 0s 0p], Moses 2.2 [58c 54q 0f 0s 0p], OpenNMT 2.2 [0c 40q 0f 0s 0p], NLLB 2.2 [0c 0q 0f 0s 0p], Babylon 2.1 [387c 11q 0f 0s 0p], Translate 2.0* [981c 0q 4f 760s 0p]

## Memory leak (0)



## Race condition (1)

Apertium 1.7 [149c 15q 10f 119s 0p]

## Heisenbug (23)

iTranslate 2.0 [0c 0q 0f 0s 0p], Marian 1.8 [0c 0q 0f 0s 0p], Moses for Mere Mortals 1.5 [43c 0q 0f 0s 0p], Project Bergamot 1.3 [146c 0q 0f 0s 0p], PROMT 1.2 [465c 0q 0f 0s 0p], Georgetown–IBM experiment 1.0 [367c 0q 0f 0s 0p], Internettolken 0.9 [0c 0q 0f 0s 0p], NiuTrans 0.8 [62c 0q 0f 0s 0p], Verbmobil 0.8 [0c 0q 0f 0s 0p], Talkman 0.8 [311c 0q 0f 0s 0p], Phraselator 0.8 [69c 0q 0f 0s 0p], METAL MT 0.8 [0c 0q 2f 0s 0p], Adi Vaani 0.7 [17c 0q 0f 0s 0p], METEO System 0.7 [25c 0q 0f 0s 0p], Anusaaraka 0.7 [51c 0q 0f 0s 0p], GramTrans 0.6 [28c 0q 0f 0s 0p], OpenLogos 0.6 [32c 0q 2f 0s 0p], Distributed Language Translation 0.6 [52c 0q 0f 0s 0p], Eurotra 0.5 [15c 0q 0f 0s 0p], ETAP-3 0.4 [0c 0q 0f 0s 0p], Weidner Multi-Lingual Word Processing System 0.4 [10c 0q 0f 0s 0p], Caitra 0.4 [0c 0q 0f 0s 0p], MedSLT 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

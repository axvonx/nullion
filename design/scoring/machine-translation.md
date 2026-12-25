# Scoring: machine-translation (Name a machine translation system)

130 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 20 (15%) | 19 | 0 |
| leak | 5 (4%) | 4 | 0 |
| race | 2 (2%) | 53 | 0 |
| heisenbug | 101 (78%) | 52 | 0 |

Same tier as today: 74/130 (57%).

## Off-by-one (2)

Google Translate 6.5 [114298c 1905q 1f 380s 0p], Microsoft Translator 4.7 [789c 364q 0f 0s 0p]

## Null pointer exception (20)

DeepL Translator 4.4 [16535c 76q 3f 0s 0p], Babel Fish 4.0* [924c 29q 5f 0s 0p], Azure Translator 3.6 [0c 5q 0f 0s 0p], Amazon Translate 3.2 [0c 16q 0f 0s 0p], Google Neural Machine Translation 3.1 [678c 0q 0f 0s 0p], Yandex Translate 3.1 [1203c 0q 0f 0s 0p], Google Cloud Translation 3.0* [0c 0q 0f 0s 0p], Baidu Fanyi 2.8 [84c 0q 0f 0s 0p], Youdao Translate 2.4 [0c 0q 0f 0s 0p], SYSTRAN 2.4 [260c 0q 0f 0s 0p], Naver Papago 2.4 [805c 0q 0f 0s 0p], Reverso 2.4 [759c 0q 1f 0s 0p], IBM Watson Language Translator 2.4 [0c 0q 0f 0s 0p], Skype Translator 2.3 [0c 0q 0f 0s 0p], Moses 2.2 [58c 54q 0f 0s 0p], OpenNMT 2.2 [0c 40q 0f 0s 0p], Alibaba Translate 2.2 [0c 0q 0f 0s 0p], NLLB 2.2 [0c 0q 0f 0s 0p], Babylon 2.1 [387c 11q 0f 0s 0p], Translate 2.0* [981c 0q 4f 760s 0p]

## Memory leak (5)

Fairseq 1.8 [0c 48q 0f 0s 0p], LibreTranslate 1.8 [0c 0q 2f 18199s 0p], Tensor2Tensor 1.5 [0c 37q 0f 0s 0p], Argos Translate 1.2 [0c 0q 1f 6759s 0p], SUSY 0.5 [0c 206q 0f 0s 0p]

## Race condition (2)

Apertium 1.7 [149c 15q 10f 119s 0p], CTranslate2 1.6 [0c 0q 6f 4809s 0p]

## Heisenbug (101)

iTranslate 2.0 [0c 0q 0f 0s 0p], Language Weaver 1.9 [0c 0q 0f 0s 0p], Opus-MT 1.8 [0c 0q 0f 0s 0p], Marian 1.8 [0c 0q 0f 0s 0p], Tencent Translate 1.8 [0c 0q 0f 0s 0p], Pocketalk 1.6 [0c 0q 0f 0s 0p], Kakao i Translate 1.6 [0c 0q 0f 0s 0p], Sogou Translate 1.6 [0c 0q 0f 0s 0p], Moses for Mere Mortals 1.5 [43c 0q 0f 11s 0p], Bhashini 1.4 [0c 0q 0f 0s 0p], Volcengine Translate 1.4 [0c 0q 0f 0s 0p], Lilt 1.4 [0c 0q 1f 0s 0p], Mirai Translator 1.3 [0c 0q 0f 0s 0p], cdec 1.3 [0c 0q 0f 0s 0p], Project Bergamot 1.3 [146c 0q 0f 0s 0p], Tencent TranSmart 1.3 [0c 0q 1f 0s 0p], eTranslation 1.3 [0c 0q 0f 0s 0p], Tilde MT 1.3 [0c 0q 0f 0s 0p], VoiceTra 1.3 [0c 0q 0f 0s 0p], PROMT 1.2 [465c 0q 0f 0s 0p], Sockeye 1.2 [0c 0q 0f 0s 0p], KantanMT 1.2 [0c 0q 0f 0s 0p], Phrasal 1.2 [0c 0q 0f 0s 0p], Caiyun Xiaoyi 1.2 [0c 0q 0f 0s 0p], Translate Locally 1.2 [0c 0q 2f 0s 0p], M2M-100 1.1 [0c 0q 0f 0s 0p], WorldLingo 1.1 [0c 0q 0f 0s 0p], Lingvanex 1.1 [0c 0q 0f 0s 0p], ALMA 1.1 [0c 0q 3f 0s 0p], Thot 1.1 [0c 0q 1f 0s 0p], Personal Translator 1.1 [0c 0q 0f 0s 0p], CANDIDE 1.0 [0c 0q 0f 0s 0p], Georgetown–IBM experiment 1.0 [367c 0q 0f 0s 0p], Hunyuan-MT 1.0 [0c 0q 0f 0s 0p], PIVOT 1.0* [0c 0q 0f 0s 0p], SeamlessM4T 1.0 [0c 0q 0f 0s 0p], Timekettle 1.0 [0c 0q 0f 0s 0p], KANT 1.0 [15c 0q 0f 0s 0p], Power Translator 1.0 [0c 0q 0f 0s 0p], Tower 1.0 [0c 0q 2f 0s 0p], THUMT 1.0 [0c 0q 0f 0s 0p], ModernMT 0.9 [0c 0q 0f 0s 0p], MT@EC 0.9 [0c 0q 0f 0s 0p], IndicTrans2 0.9 [0c 0q 0f 0s 0p], Internettolken 0.9 [0c 0q 0f 0s 0p], Pharaoh 0.9 [0c 0q 0f 0s 0p], Pangloss 0.9 [0c 0q 0f 0s 0p], Jane 0.9 [459c 0q 1f 0s 0p], PC-Translator 0.9 [0c 0q 0f 0s 0p], NiuTrans 0.8 [62c 0q 0f 0s 0p], Waverly Labs Pilot 0.8 [0c 0q 0f 0s 0p], Joey NMT 0.8 [0c 0q 0f 0s 0p], Joshua 0.8 [0c 0q 0f 0s 0p], Neural Monkey 0.8 [0c 0q 0f 0s 0p], XNMT 0.8 [0c 0q 0f 0s 0p], TranslateGemma 0.8 [0c 0q 0f 0s 0p], Matxin 0.8 [0c 0q 0f 0s 0p], Verbmobil 0.8 [0c 0q 0f 0s 0p], Elia 0.8 [0c 0q 1f 0s 0p], Talkman 0.8 [311c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

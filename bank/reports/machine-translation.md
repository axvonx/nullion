# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: machine translation, translation, translator.

## machine-translation

42 candidates; 16 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Google Translate | 0 | 50 | 115 | 0.80 | npe | counts | off-by-one | — |
| Translate | 1015 | 34518 | 30919 | 0.80 | npe | counts | npe | — |
| NLLB ⚠ counts said npe | 0 | 13 | 111 | 0.78 | race | judge (override) | race | — |
| Moses | 0 | 15 | 28 | 0.69 | npe | counts | leak | — |
| OpenNMT | 0 | 8 | 19 | 0.57 | npe | counts | leak | — |
| Marian | 0 | 8 | 12 | 0.53 | leak | counts | leak | — |
| NiuTrans | 0 | 13 | 5 | 0.53 | leak | counts | race | — |
| Verbmobil ⚠ counts said leak | 0 | 7 | 10 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Apertium | 0 | 14 | 2 | 0.48 | leak | counts | npe | — |
| SYSTRAN | 0 | 8 | 3 | 0.43 | off-by-one | judge | off-by-one | — |
| Microsoft Translator | 0 | 3 | 14 | 0.43 | leak | counts | npe | — |
| PROMT | 0 | 9 | 1 | 0.39 | race | judge | race | — |
| Anusaaraka | 0 | 3 | 3 | 0.32 | heisenbug | judge | heisenbug | — |
| Naver Papago | 0 | 3 | 1 | 0.26 | npe | judge | npe | — |
| Babel Fish | 0 | 2 | 2 | 0.25 | off-by-one | judge | off-by-one | — |
| MedSLT | 0 | 4 | 0 | 0.23 | heisenbug | judge | heisenbug | — |
| Baidu Fanyi | 0 | 1 | 3 | 0.22 | race | judge | race | — |
| Babylon | 0 | 1 | 3 | 0.22 | race | judge | race | — |
| Google Neural Machine Translation | 0 | 2 | 1 | 0.22 | leak | judge | leak | — |
| Yandex Translate | 0 | 1 | 1 | 0.16 | npe | judge | npe | — |
| Project Bergamot | 0 | 1 | 1 | 0.16 | race | judge | race | — |
| OpenLogos | 0 | 2 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| Eurotra | 0 | 2 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| DeepL Translator | 0 | 0 | 3 | 0.12 | off-by-one | judge | off-by-one | — |
| Reverso | 0 | 1 | 0 | 0.10 | npe | judge | npe | — |
| IBM Watson Language Translator | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Amazon Translate | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| METEO System ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Phraselator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Georgetown–IBM experiment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| METAL MT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AN/GSQ-16 Automatic Language Translator | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ETAP-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adi Vaani ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GramTrans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moses for Mere Mortals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caitra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Weidner Multi-Lingual Word Processing System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distributed Language Translation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internettolken ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Talkman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skype Translator ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Verbmobil (counts said leak, now heisenbug), NLLB (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/machine-translation.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (AN/GSQ-16 Automatic Language Translator; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/machine-translation.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 37, pass B kept 41 of 708 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 29/59 (49%); 0 Inbox-only, 30 added to the Inbox; misses: Youdao Translate, LibreTranslate, Argos Translate, Sogou Translate, WorldLingo, Tencent TranSmart, Google Cloud Translation, Azure Translator, ModernMT, Lilt, Language Weaver, KantanMT ... (design/recall/machine-translation-probe.md) |
| link coverage | PASS | 36/43 answers have an article (36 found now) (84%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 43 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 7 | 7 |
| Race condition | 7 | 7 |
| Heisenbug | 16 | 16 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 30.

Source gaps (report only, adopting a source is the owner's call): 30 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/machine-translation.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: AN/GSQ-16 Automatic Language Translator**: oddity: It held its Russian-English dictionary on a rotating glass photoscopic disk read optically, and the US Air Force used it to translate Soviet technical literature in the early 1960s.
- **Works on my machine: none**: Babel Fish is typed sincerely by many players as a real AltaVista product, and Georgetown–IBM and METEO are textbook or already named in the accepts line, so no answer both signals cleverness and is a sincere answer for nobody.

Contenders:

- Bit Flip: METEO System: feat: From 1981 to 2001 METEO automatically translated Environment Canada's weather forecasts between English and French, and it is often cited as one of the most successful real-world MT deployments.
- Bit Flip: Talkman: oddity: Talkman was a 2005 PlayStation Portable title that used a clip-on microphone to translate spoken phrases between languages, presented by a cartoon bird mascot.
- Works on my machine: Babel Fish: Players type it for the Hitchhiker's Guide pun, but it was also a real AltaVista service many would give sincerely.
- Works on my machine: Georgetown–IBM experiment: Insiders cite the 1954 demo and its 'solved in three to five years' overpromise, but it is a textbook origin story, not a field in-joke.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## machine-translation
_Name a machine translation system_

Works on my machine:
- [ ] Babel Fish
- [ ] METEO System
- [ ] Georgetown–IBM experiment
- [ ] SYSTRAN
- [ ] Moses
- [ ] other: 

Bit Flip:
- [ ] Phraselator
- [ ] ETAP-3
- [ ] Talkman
- [ ] AN/GSQ-16 Automatic Language Translator
- [ ] Verbmobil
- [ ] Anusaaraka
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 23 |
| compare | done | 0 |
| escalate | done | 7 |
| merge | done | 34 |
| aliases | done | 7 |
| recall | done | 65 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 2 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:03 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): Youdao Translate, LibreTranslate, Argos Translate, Sogou Translate, WorldLingo, Tencent TranSmart, Google Cloud Translation, Azure Translator, ModernMT, Lilt, Language Weaver, KantanMT, Lucy KWS, Ariane-78, Joshua, cdec, Phrasal, Pharaoh, M2M-100, Sockeye, Fairseq, Tensor2Tensor, Nematus, Neural Monkey, THUMT, SeamlessM4T, SayHi, Jibbigo, Pocketalk.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/machine-translation.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:05 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (59): Timekettle, ALMA, ALPS, ATLAS, Al-Wafi, Alibaba Translate, AnglaBharati, AppTek, Bhashini, CTranslate2, Caiyun Xiaoyi, CANDIDE, ENGSPAN, Elia, Globalese, Honyaku Pikaichi, Hunyuan-MT, IndicTrans2, IraqComm, Itzuli, Jane, Joey NMT, KANT, Kakao i Translate, LEC Translate, Langogo, Lingvanex, MADLAD-400, MT@EC, Matxin, Mirai Translator, Omniscien, Opus-MT, PC-Translator, PIVOT, Pangloss, Personal Translator, Power Translator, RTranslator, SDL BeGlobal, SPANAM, SUSY, SeamlessStreaming, Seed-X, Tencent Translate, Thot, Tilde MT, Tower, Transcend, TranslateGemma, Translate Locally, Travis Translator, Vasco Translator, VoiceTra, Volcengine Translate, Waverly Labs Pilot, XNMT, eTranslation, ili.
- Folded into an existing answer as an alias (6): AutoML Translation -> Google Cloud Translation, Microsoft Custom Translator -> Microsoft Translator, Fujitsu ATLAS -> ATLAS, LingoCloud -> Caiyun Xiaoyi, Mirai Translate -> Mirai Translator, Travis Touch -> Travis Translator.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/machine-translation.md: 0.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

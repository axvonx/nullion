# Scope: Name a machine translation system
id: machine-translation · by: claude (draft: the owner may veto any line)

A named software product, service or engine whose job is to translate text or speech from one human language to another automatically. It may be rule-based, statistical or neural, consumer or commercial, current or historical, closed or open source. Dedicated translation products count; general chatbots and LLMs that can also translate do not, and neither do human translation services. The prompt means natural-language translation only.

## Sub-kinds
- consumer web and app translators: Google Translate, Bing Translator, Microsoft Translator, DeepL, Yandex.Translate, Baidu Translate, Papago, Reverso
- cloud translation APIs and services: Amazon Translate, Google Cloud Translation, Azure Translator, IBM Watson Language Translator, ModernMT, Lilt
- historical and rule-based systems: SYSTRAN, Babel Fish, METEO, Georgetown-IBM experiment, Logos, Apertium, EUROTRA, Lucy KWS
- statistical MT toolkits: Moses, Phrasal, cdec, Joshua, Giza++-based systems
- neural MT systems and toolkits: GNMT (Google Neural Machine Translation), Marian, OpenNMT, Fairseq translation models, Sockeye, Tensor2Tensor, NLLB, M2M-100
- on-device and speech translators: Google Pixel Interpreter-style translation apps, Skype Translator, iTranslate, SayHi, Apple Translate

## In
- Named MT products, services, APIs and engines from any era, consumer or commercial.
- Open-source MT toolkits and engines (Moses, Marian, OpenNMT, Apertium) and named research systems built to translate (NLLB, GNMT, Georgetown-IBM).
- Microsoft Translator, as the current name of Bing Translator; Amazon Translate. Both are dedicated products.
- Abbreviations and former names as aliases of the same system (GNMT, NLLB, Babel Fish, Bing Translator).
- Speech-to-speech and speech-to-text translation products whose purpose is translation (Skype Translator).

## Out
- General-purpose LLM chatbots (ChatGPT, Gemini, Claude), even though they translate; they are not dedicated translation products. Recommended ruling, pending the owner.
- Features inside a larger app, such as Google Lens or camera translation; name the translator behind it (Google Translate).
- Architectures and paradigms (Transformer, seq2seq, statistical MT, rule-based MT, attention).
- Evaluation metrics and datasets (BLEU, METEOR, WMT, Europarl).
- Compiler, transpiler, binary-translator and address-translation senses (NAT, MMU, Rosetta, TLB); natural language only.
- Human translation services and agencies, and CAT tools that only manage human translators' work (Trados, memoQ).
- Individual model checkpoints or API calls (translate.googleapis.com, opus-mt-en-de); name the system.

## Examples
- off-by-one: Google Translate, DeepL, Bing Translator, Babel Fish, SYSTRAN
- npe: Microsoft Translator, Amazon Translate, Yandex.Translate, Papago, Apertium, Reverso
- leak: Moses, OpenNMT, Marian, GNMT, METEO, Skype Translator
- race: NLLB, M2M-100, Sockeye, ModernMT, Lilt, Baidu Translate
- heisenbug: Georgetown-IBM experiment, EUROTRA, Lucy KWS, Joshua, cdec

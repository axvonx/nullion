# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: artificial intelligence, AI, neural network, language model, chatbot, deep learning.

## modern-ai-system

178 candidates; 39 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ChatGPT | 0 | 929 | 3994 | 0.80 | npe | counts | off-by-one | — |
| BERT | 0 | 454 | 4103 | 0.80 | npe | counts | leak | — |
| ResNet ⚠ counts said npe | 0 | 555 | 3735 | 0.80 | race | judge (override) | race | — |
| U-Net ⚠ counts said npe | 0 | 349 | 2192 | 0.75 | race | judge (override) | race | — |
| Llama | 0 | 144 | 5916 | 0.73 | npe | counts | npe | — |
| GPT-4 | 0 | 95 | 3881 | 0.70 | npe | counts | npe | — |
| Gemini | 0 | 96 | 3115 | 0.69 | npe | counts | off-by-one | — |
| Perplexity AI | 0 | 91 | 2029 | 0.66 | npe | counts | npe | — |
| DeepSeek | 0 | 81 | 2200 | 0.66 | npe | counts | npe | — |
| Microsoft Copilot | 0 | 166 | 648 | 0.65 | npe | counts | npe | — |
| GPT-3 | 0 | 62 | 2117 | 0.64 | npe | counts | npe | — |
| Claude | 0 | 47 | 2812 | 0.64 | npe | counts | off-by-one | — |
| VGG ⚠ counts said npe | 0 | 72 | 1171 | 0.62 | race | judge (override) | race | — |
| Flux | 0 | 131 | 492 | 0.62 | npe | counts | leak | — |
| Qwen | 0 | 25 | 3692 | 0.61 | npe | counts | leak | — |
| GPT-4o | 0 | 28 | 3057 | 0.61 | npe | counts | npe | — |
| PaLM | 0 | 139 | 297 | 0.60 | npe | counts | leak | — |
| BLOOM ⚠ counts said npe | 0 | 93 | 339 | 0.58 | race | judge (override) | race | — |
| AlexNet | 0 | 58 | 614 | 0.58 | npe | counts | leak | — |
| Phi | 0 | 37 | 595 | 0.55 | leak | counts | race | — |
| GPT-2 | 0 | 22 | 1065 | 0.54 | leak | counts | leak | — |
| T5 | 0 | 25 | 726 | 0.53 | leak | counts | race | — |
| OPT ⚠ counts said leak | 0 | 27 | 627 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Gemma | 0 | 15 | 1311 | 0.53 | leak | counts | leak | — |
| GPT-5 | 0 | 12 | 1703 | 0.53 | leak | counts | npe | — |
| GloVe ⚠ counts said leak | 0 | 53 | 206 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Stable Diffusion | 0 | 22 | 529 | 0.51 | leak | counts | npe | — |
| Grok | 0 | 24 | 434 | 0.50 | leak | counts | npe | — |
| Word2Vec | 0 | 29 | 303 | 0.50 | leak | counts | race | — |
| Segment Anything | 0 | 18 | 387 | 0.48 | leak | counts | race | — |
| Falcon | 0 | 27 | 196 | 0.47 | leak | counts | race | — |
| GLM | 0 | 15 | 383 | 0.47 | leak | counts | race | — |
| Alexa ⚠ counts said leak | 0 | 34 | 108 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| Adobe Firefly | 0 | 83 | 30 | 0.46 | leak | counts | leak | — |
| Chameleon | 0 | 31 | 82 | 0.44 | leak | counts | race | — |
| OpenClaw | 0 | 16 | 151 | 0.43 | leak | counts | race | — |
| WaveNet ⚠ counts said leak | 0 | 19 | 101 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| Tay | 0 | 22 | 57 | 0.40 | leak | counts | race | — |
| Nemotron ⚠ counts said leak | 0 | 11 | 138 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| SqueezeNet ⚠ counts said leak | 0 | 13 | 111 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| Sparrow ⚠ counts said leak | 0 | 44 | 22 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| GPT-4.1 | 0 | 4 | 418 | 0.40 | leak | counts | leak | — |
| DALL-E | 0 | 8 | 166 | 0.39 | leak | counts | npe | — |
| Mistral 7B | 0 | 2 | 727 | 0.39 | leak | counts | leak | — |
| Sydney | 0 | 18 | 48 | 0.38 | leak | counts | race | — |
| Sora | 0 | 13 | 73 | 0.38 | leak | counts | npe | — |
| Meta AI | 0 | 12 | 78 | 0.38 | leak | counts | leak | — |
| OLMo | 0 | 5 | 224 | 0.38 | leak | counts | race | — |
| Genie ⚠ counts said leak | 0 | 16 | 53 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| GPT-OSS ⚠ counts said leak | 0 | 4 | 279 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| XLNet | 0 | 7 | 121 | 0.37 | leak | counts | race | — |
| AlphaFold | 0 | 11 | 68 | 0.37 | leak | counts | leak | — |
| Midjourney | 0 | 9 | 82 | 0.36 | leak | counts | npe | — |
| AlphaZero | 0 | 8 | 90 | 0.36 | leak | counts | leak | — |
| ELMo | 0 | 6 | 106 | 0.35 | leak | counts | race | — |
| Replika | 0 | 17 | 26 | 0.35 | leak | counts | race | — |
| Alice | 0 | 8 | 62 | 0.34 | leak | counts | race | — |
| StyleGAN | 0 | 5 | 108 | 0.34 | leak | counts | race | — |
| AlphaGo ⚠ counts said leak | 0 | 7 | 70 | 0.34 | off-by-one | judge (override) | off-by-one | — |
| IBM Granite | 0 | 7 | 70 | 0.34 | leak | counts | race | — |
| Minerva ⚠ counts said leak | 0 | 10 | 40 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| GLaM ⚠ counts said leak | 0 | 10 | 38 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Vicuna | 0 | 2 | 223 | 0.33 | leak | counts | race | — |
| Kimi | 0 | 2 | 202 | 0.33 | leak | counts | race | — |
| OpenAI o1 | 0 | 3 | 136 | 0.33 | leak | counts | leak | — |
| Character.ai | 0 | 10 | 28 | 0.32 | race | counts | leak | — |
| Stanford Alpaca | 0 | 2 | 161 | 0.32 | race | counts | race | — |
| Zo | 0 | 3 | 105 | 0.32 | race | counts | race | — |
| GPT-Neo | 0 | 4 | 59 | 0.30 | race | counts | heisenbug | — |
| GPT-5.2 | 0 | 1 | 206 | 0.30 | race | counts | leak | — |
| S Voice | 0 | 3 | 77 | 0.30 | race | counts | race | — |
| Chinchilla | 0 | 3 | 63 | 0.29 | race | counts | race | — |
| Imagen | 0 | 5 | 32 | 0.29 | race | counts | leak | — |
| GPT-5.4 | 0 | 0 | 272 | 0.27 | race | counts | race | — |
| Jais | 0 | 4 | 29 | 0.27 | race | counts | heisenbug | — |
| Mixtral | 0 | 0 | 253 | 0.27 | race | counts | leak | — |
| Evi | 0 | 4 | 25 | 0.26 | race | counts | race | — |
| GPT-5.5 | 0 | 0 | 226 | 0.26 | race | counts | race | — |
| LaMDA | 0 | 3 | 32 | 0.26 | race | counts | leak | — |
| GPT Image | 0 | 3 | 31 | 0.26 | race | counts | race | — |
| OpenAI o3 | 0 | 1 | 78 | 0.26 | race | counts | leak | — |
| OpenAI Codex | 0 | 1 | 59 | 0.24 | race | counts | leak | — |
| Suno | 0 | 3 | 22 | 0.24 | race | counts | race | — |
| Udio | 0 | 3 | 22 | 0.24 | race | counts | race | — |
| AlphaEvolve | 0 | 1 | 48 | 0.23 | race | counts | heisenbug | — |
| FaceNet | 0 | 2 | 26 | 0.23 | race | counts | heisenbug | — |
| OpenAI o4-mini | 0 | 0 | 116 | 0.23 | race | counts | race | — |
| GPT-5.1 | 0 | 0 | 101 | 0.22 | race | counts | leak | — |
| GPT-J | 0 | 0 | 84 | 0.21 | heisenbug | counts | race | — |
| PaLM 2 ⚠ counts said heisenbug | 0 | 0 | 79 | 0.21 | leak | judge (override) | leak | — |
| AutoGPT | 0 | 2 | 16 | 0.21 | heisenbug | counts | race | — |
| Xiaoice | 0 | 4 | 7 | 0.21 | heisenbug | judge | heisenbug | — |
| AlphaGo Zero ⚠ counts said heisenbug | 0 | 1 | 22 | 0.20 | leak | judge (override) | leak | — |
| Galactica | 0 | 2 | 12 | 0.20 | heisenbug | counts | race | — |
| AlphaStar | 0 | 2 | 11 | 0.19 | heisenbug | counts | race | — |
| HyperCLOVA | 0 | 2 | 11 | 0.19 | heisenbug | counts | heisenbug | — |
| GigaChat | 0 | 4 | 5 | 0.19 | race | judge | race | — |
| GPT-NeoX | 0 | 1 | 19 | 0.19 | heisenbug | counts | heisenbug | — |
| DeepDream ⚠ counts said heisenbug | 0 | 2 | 10 | 0.19 | leak | judge (override) | leak | — |
| Veo | 0 | 1 | 17 | 0.18 | heisenbug | counts | race | — |
| Manus | 0 | 1 | 17 | 0.18 | heisenbug | counts | race | — |
| OpenAssistant | 0 | 2 | 9 | 0.18 | race | judge | race | — |
| Apertus | 0 | 1 | 15 | 0.18 | heisenbug | counts | heisenbug | — |
| Kandinsky | 0 | 1 | 14 | 0.18 | heisenbug | counts | race | — |
| Amália | 0 | 4 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| BloombergGPT | 0 | 1 | 12 | 0.17 | heisenbug | counts | heisenbug | — |
| Gemini Robotics | 0 | 2 | 6 | 0.17 | heisenbug | judge | heisenbug | — |
| Pixtral | 0 | 0 | 28 | 0.16 | heisenbug | counts | heisenbug | — |
| Gopher | 0 | 1 | 10 | 0.16 | heisenbug | counts | race | — |
| Doubao | 0 | 0 | 23 | 0.15 | heisenbug | counts | race | — |
| AlphaGeometry | 0 | 1 | 8 | 0.15 | heisenbug | judge | heisenbug | — |
| Google Assistant ⚠ counts said heisenbug | 0 | 0 | 22 | 0.15 | npe | judge (override) | npe | — |
| Cortana ⚠ counts said heisenbug | 0 | 0 | 19 | 0.14 | leak | judge (override) | leak | — |
| Megatron-Turing NLG | 0 | 1 | 6 | 0.14 | heisenbug | judge | heisenbug | — |
| Amazon Nova | 0 | 1 | 6 | 0.14 | race | judge | race | — |
| Libratus | 0 | 1 | 6 | 0.14 | heisenbug | judge | heisenbug | — |
| Ernie Bot ⚠ counts said heisenbug | 0 | 0 | 16 | 0.14 | leak | judge (override) | leak | — |
| MuZero | 0 | 0 | 16 | 0.14 | heisenbug | counts | race | — |
| Cerebras-GPT | 0 | 1 | 5 | 0.13 | heisenbug | judge | heisenbug | — |
| GPT-1 | 0 | 0 | 14 | 0.13 | heisenbug | counts | race | — |
| VideoPoet | 0 | 2 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Viv | 0 | 1 | 4 | 0.12 | race | judge | race | — |
| GPT-5.3-Codex | 0 | 0 | 10 | 0.12 | heisenbug | counts | heisenbug | — |
| Bixby | 0 | 1 | 3 | 0.11 | leak | judge | leak | — |
| PanGu-Σ | 0 | 1 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| Ideogram | 0 | 0 | 9 | 0.11 | race | judge | race | — |
| Claude Mythos | 0 | 0 | 9 | 0.11 | heisenbug | judge | heisenbug | — |
| Leela Chess Zero | 0 | 0 | 8 | 0.11 | heisenbug | judge | heisenbug | — |
| Dream Machine | 0 | 2 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| DeepArt | 0 | 1 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Muse Spark | 0 | 0 | 6 | 0.09 | heisenbug | judge | heisenbug | — |
| DBRX | 0 | 0 | 5 | 0.09 | race | judge | race | — |
| Amazon Q | 0 | 0 | 5 | 0.09 | race | judge | race | — |
| AlexaTM | 0 | 0 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| Jurassic-2 | 0 | 0 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| IBM watsonx | 0 | 0 | 5 | 0.09 | heisenbug | judge | heisenbug | — |
| Mycroft | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| Clova | 0 | 1 | 1 | 0.08 | race | judge | race | — |
| LipNet | 0 | 0 | 4 | 0.08 | heisenbug | judge | heisenbug | — |
| OpenAI Five | 0 | 0 | 4 | 0.08 | race | judge | race | — |
| KataGo | 0 | 0 | 4 | 0.08 | heisenbug | judge | heisenbug | — |
| Darkforest | 0 | 0 | 4 | 0.08 | heisenbug | judge | heisenbug | — |
| YouChat | 0 | 0 | 4 | 0.08 | race | judge | race | — |
| Gato | 0 | 0 | 3 | 0.07 | race | judge | race | — |
| YandexGPT | 0 | 0 | 3 | 0.07 | race | judge | race | — |
| Artbreeder | 0 | 0 | 3 | 0.07 | heisenbug | judge | heisenbug | — |
| Neuro-sama | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| AlphaTensor | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| AlphaGenome | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| Recraft | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| Xiaomi MiMo | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| Celia | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| 15.ai | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Kuki AI | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Devin AI | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Google Now | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| AlphaDev | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| AlphaChip | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Leela Zero | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Wombo | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| GPT-4Chan | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| NovelAI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Riffusion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kling AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Huawei PanGu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wu Dao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eugene Goostman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chai AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brave Leo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AliGenie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xiaowei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YaLM 100B ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fugaku-LLM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Braina ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cube 3D ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Neural Machine Translation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alice AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Velvet AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Alexa (counts said leak, now off-by-one), AlphaGo (counts said leak, now off-by-one), DeepDream (counts said heisenbug, now leak), WaveNet (counts said leak, now heisenbug), Ernie Bot (counts said heisenbug, now leak), BLOOM (counts said npe, now race), Minerva (counts said leak, now heisenbug), GloVe (counts said leak, now heisenbug), Nemotron (counts said leak, now heisenbug), Genie (counts said leak, now heisenbug), Google Assistant (counts said heisenbug, now npe), Cortana (counts said heisenbug, now leak), ResNet (counts said npe, now race), VGG (counts said npe, now race), SqueezeNet (counts said leak, now heisenbug), AlphaGo Zero (counts said heisenbug, now leak), GLaM (counts said leak, now heisenbug), PaLM 2 (counts said heisenbug, now leak), OPT (counts said leak, now heisenbug), Sparrow (counts said leak, now heisenbug), U-Net (counts said npe, now race), GPT-OSS (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: Evi (Source is a disambiguation page only; no confirmed article for the assistant, unsure it qualifies.).

## Pipeline report

Generated 2026-12-06 08:54 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/modern-ai-system.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (GPT-4Chan; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/modern-ai-system.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 228, pass B kept 237 of 1683 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: Copilot (its names match 2 different answers) |
| head recall | PASS | head 42/47 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 71/85 (84%); 0 Inbox-only, 14 added to the Inbox; misses: Google Duplex, DuerOS, Watson Assistant, MuseNet, Craiyon, Watson Health, Pluribus, YOLO, CLIP, GoogLeNet, RoBERTa, Meena ... (design/recall/modern-ai-system-probe.md) |
| link coverage | PASS | 156/175 answers have an article (156 found now) (89%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 175 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | chatbot: 41/175 (23%) already score there, e.g. alexa, chatgpt, claude, gemini, microsoft copilot; common-password: 18/175 (10%) already score there, e.g. alexa, claude, gemini, bert, whisper |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 17 | 17 |
| Memory leak | 39 | 39 |
| Race condition | 47 | 47 |
| Heisenbug | 69 | 69 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 18.

Source gaps (report only, adopting a source is the owner's call): 14 listed answers the bank lacks; 15 proposed sources exist (design/source-audit/modern-ai-system.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: GPT-4Chan**: cautionary: It was trained on 4chan /pol/ posts and deployed as posting bots on /pol/, which led Hugging Face to restrict access to the model.
- **Works on my machine: none**: Tay, AlexNet and BERT are famous and sincerely typed by any tech-literate player; Eugene Goostman is the known 2014 Turing-test controversy but also a textbook answer, so no pick carries a reputation as a show-off move.

Contenders:

- Bit Flip: Galactica: cautionary: Meta took Galactica's public demo offline after about three days in November 2022 because it produced confident, authoritative-sounding scientific misinformation.
- Bit Flip: AlphaDev: feat: AlphaDev discovered faster sorting routines for short sequences, and these were merged into the LLVM libc++ standard library.
- Works on my machine: Eugene Goostman: Players type it to show they know the 2014 claim of passing the Turing test as a supposed 13-year-old Ukrainian boy, but it is a fairly well-known textbook answer and likely fails the sincere-answer test.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## modern-ai-system
_Name an AI system from 2012 on_

Works on my machine:
- [ ] Tay
- [ ] AlexNet
- [ ] Eugene Goostman
- [ ] BERT
- [ ] other: 

Bit Flip:
- [ ] GPT-4Chan
- [ ] Darkforest
- [ ] Neuro-sama
- [ ] LipNet
- [ ] Mycroft
- [ ] Galactica
- [ ] Kuki
- [ ] Megatron-Turing NLG
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 0 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 23 |
| aliases | done | 39 |
| recall | done | 61 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): GPT-5.3-Codex, Watson Assistant, Watson Health, Woebot.
- Folded into an existing answer as an alias (1): PanGu-Σ -> Huawei PanGu.
- Rejected to design/inbox-rejected/modern-ai-system.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:12 UTC (Sonnet; its 25 unsure to Opus, which answered 24; precision check 8/10, second sample 10/10; flagged (rejected): GoogLeNet (Inception v1, a version and alias of the Inception entry; its article is Inception (deep learning architecture).); Google Duplex (Real 2018 system, but the evidence points to the Google Assistant article, so it lacks its own article as the scope requires.))

- Accepted into their suggested tiers as (auto), no source names them (20): DuerOS, Pluribus, YOLO, CLIP, AIVA, Apple Intelligence, Cepheus, ChatGPT Atlas, Claude Code, Cursor, DeepFace, DeepStack, EfficientNet, FaceApp, Inception, MobileNet, Nano Banana, Prisma, Seedance, Tabnine.
- Folded into an existing answer as an alias (3): RoBERTa -> BERT, Meena -> LaMDA, Rinna -> Xiaoice.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/modern-ai-system.md: 21.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

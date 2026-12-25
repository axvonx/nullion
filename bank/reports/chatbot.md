# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: chatbot, conversational agent, assistant.

## chatbot

37 candidates; 17 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| ChatGPT | 0 | 242 | 1452 | 0.80 | npe | counts | off-by-one | — |
| DeepSeek | 0 | 12 | 198 | 0.80 | npe | counts | npe | — |
| Claude | 0 | 9 | 459 | 0.76 | npe | counts | off-by-one | — |
| Tay | 0 | 12 | 6 | 0.55 | leak | counts | race | — |
| ELIZA ⚠ counts said leak | 0 | 9 | 10 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| Replika | 0 | 6 | 20 | 0.53 | leak | counts | leak | — |
| Grok | 0 | 3 | 54 | 0.52 | leak | counts | npe | — |
| Xiaoice | 0 | 4 | 5 | 0.39 | leak | judge | leak | — |
| Character.ai | 0 | 2 | 15 | 0.38 | leak | counts | npe | — |
| Google Gemini | 0 | 1 | 27 | 0.36 | leak | counts | npe | — |
| Sparrow | 0 | 5 | 1 | 0.33 | heisenbug | judge | heisenbug | — |
| Microsoft Copilot ⚠ counts said race | 0 | 1 | 14 | 0.31 | npe | judge (override) | npe | — |
| Meta AI | 0 | 1 | 6 | 0.26 | npe | judge | npe | — |
| Kimi | 0 | 0 | 24 | 0.24 | race | counts | leak | — |
| Doubao | 0 | 0 | 7 | 0.16 | leak | judge | leak | — |
| Zo | 0 | 0 | 4 | 0.12 | race | judge | race | — |
| Perplexity AI | 0 | 0 | 2 | 0.08 | npe | judge | npe | — |
| Ernie Bot | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Amazon Q | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| PARRY | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Cleverbot ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| SmarterChild ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Jabberwacky ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Racter | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Eugene Goostman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MegaHAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dr. Sbaitso ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chai AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kuki AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SimSimi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GigaChat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Genial Understander System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Artificial Linguistic Internet Computer Entity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neuro-sama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robot Monk Xian'er | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Ultra Hal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brave Leo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): ELIZA (counts said leak, now off-by-one), Microsoft Copilot (counts said race, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## chatbot
_Name a chatbot or AI assistant_

Works on my machine:
- [ ] Racter
- [ ] Jabberwacky
- [ ] Mark V. Shaney
- [ ] other: 

Bit Flip:
- [ ] Genial Understander System
- [ ] Artificial Linguistic Internet Computer Entity
- [ ] Robot Monk Xian'er
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 16 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 11 |
| aliases | done | 20 |
| recall | failed | 77 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## chatbot
_Name a chatbot or AI assistant_

Works on my machine:
- [ ] Racter
- [ ] Jabberwacky
- [ ] Mark V. Shaney
- [ ] other: 

Bit Flip:
- [ ] Genial Understander System
- [ ] Artificial Linguistic Internet Computer Entity
- [ ] Robot Monk Xian'er
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 16 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 11 |
| aliases | done | 20 |
| recall | failed | 13 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): Woebot, Bixby, Mycroft, Hound, Almond, S Voice, Viv, Clova, Meena, BlenderBot, Le Chat, Pi, HuggingChat, Tongyi Qianwen, Amelia, Intercom Fin, Poe.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/chatbot.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/chatbot.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:41 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): My AI, YouChat.
- Folded into an existing answer as an alias (1): Bard -> Google Gemini.
- Rejected to design/inbox-rejected/chatbot.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:19 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (38): Julia, Nina, Einstein Bots, AliGenie, BlackBerry Assistant, Braina, BuddhaBot, CarynAI, Chai, ChatGLM, Duer, Evi, FreeHAL, Google Now, Harvey, Jasper Chat, Kagi Assistant, Lumo, My Friend Cayla, Mya, Negobot, OpenAssistant, OpenClaw, Perplexity, Qwen, Speaktoit Assistant, Tencent Yuanbao, True Knowledge, Verbot, Vlingo, Butler in a Box, Celia, Charlix, Infobot, Jeeney AI, Lenny, Mistral Vibe, Muse Spark.
- Folded into an existing answer as an alias (3): Sydney -> Microsoft Copilot, GPT-3 -> ChatGPT, Kuki -> Kuki AI.
- Rejected to design/inbox-rejected/chatbot.md: 2.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Amazon Q Business (The found line is a page heading, not a clean name; Amazon Q Business is a real enterprise assistant but the evidence name is a prose fragment and it overlaps with Amazon Q, so it is best treated as an alias of Amazon Q.))

- Accepted into their suggested tiers as (auto), no source names them (6): M, Ms. Dewey, Lyra, Jibo, Sergeant STAR, Stephanie.
- Folded into an existing answer as an alias (1): GPT -> ChatGPT.
- Rejected to design/inbox-rejected/chatbot.md: 10.
- Left for you in the Inbox: 30 (30 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (27): Agentforce, Genspark, Manus, Microsoft Voice Command, Neuroflash, Vicuna, Apertus, CALO, JARVIS, SILVIA, Amazon Q Business, Neon, OpenVoiceOS, Jasper, Agent Ruby, Albert One, Alice AI, BINA48, BonziBuddy, DoNotPay, Ed, Fred the Webmate, HKChat, Kruti, Tmall Genie, Voice Mate, Xiaowei.
- Folded into an existing answer as an alias (3): GLM -> ChatGLM, IBM Watson -> IBM Watson Assistant, Claude Mythos -> Claude.
- Rejected to design/inbox-rejected/chatbot.md: 1.
- Left for you in the Inbox: 28 (28 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:38 UTC (Sonnet; its 14 unsure to Opus, which answered 14; precision check 6/10, second sample 7/10; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Internxt AI (Only evidence is a German list line with no article. Unsure it is a distinct named chatbot rather than a feature of the Internxt storage service, so reject.); Xiaoi (The Wikipedia line is about the company Xiao-i, an enterprise, not a specific chatbot. Xiaoi the bot exists but the evidence supports only the company; also close to Xiaoice, so risk of confusion.); OpenEvidence (Described as a medical information platform; it is a search/answer tool for clinicians, and the evidence does not show it is presented as a chatbot or assistant.); Cluely (Wikipedia describes Cluely as a company; its product is a cheating/meeting assistant overlay, not clearly a conversational chatbot. Line is a company description.); Talkie (Talkie is a language model of pre-1931 English, a model rather than a chat product; the Wikipedia article match is a namesake, so it is not a clear assistant.); AI Mode (A feature of Google Search, not a standalone named assistant; the scope excludes search features and it is a generic-sounding label.); Claude Code (A coding agent tool, but it is listed on List of chatbots; still it is a CLI coding agent product of the Claude family and not a distinct conversational assistant; treat as variant of Claude.))

- Accepted into their suggested tiers as (auto), no source names them (13): Humane AI Pin, Friend, OpenAI Codex, SEPIA, Kalliope, Devin AI, ElliQ, Fred, Lenovo Smart Assistant, Muse, Musio, Prody Parrot, Rabbit R1.
- Folded into an existing answer as an alias (1): LaMDA -> Google Gemini.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/chatbot.md: 5.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:13 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/10; flagged (stayed in the Inbox): AI Mode (Google Search AI feature, not a named chatbot product; a search feature rather than a conversational agent with its own name.))

- Accepted into their suggested tiers as (auto), no source names them (9): Xiaoi, Elbot, Eno, Erica, Nomi, Rinna, Rose, Ruuh, Wysa.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/chatbot.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:02 UTC (Sonnet; its 11 unsure to Opus, which answered 11; precision check 9/10; flagged (stayed in the Inbox): Claude Code (Coding agent/tool, listed on List of chatbots but it is a product of Claude; scope counts Claude as the product. Treat as alias/variant of Claude, not separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (45): Aider, Anima, Anna, Aria, Aura, AutoTutor, Chip Vivant, Cline, CLOVA X, Cora, Djingo, Duck.ai, DuerOS, Einstein Copilot, Ellie, Emma, Fargo, Gemini Code Assist, GitHub Copilot, GitLab Duo Chat, JUPITER, Jenn, Joule, Julie, Khoj, Kindroid, Leon, Rufus, SHRDLU, SUSI.AI, Slackbot, Sourcegraph Cody, SparkDesk, Suzette, TRAINS, Tess, Xiao AI, Youper, iFlytek Spark, Brother Jerome, Converse, Do-Much-More, Ella, HeX, PC Therapist.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/chatbot.md: 7.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): Muse Glimmer -> Muse, Ask Anna -> Anna, Ask Jenn -> Jenn, GitHub Copilot Chat -> GitHub Copilot.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/chatbot.md: 7.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## chatbot
_Name a chatbot or AI assistant_

Works on my machine:
- [ ] Racter
- [ ] Jabberwacky
- [ ] Mark V. Shaney
- [ ] other: 

Bit Flip:
- [ ] Genial Understander System
- [ ] Artificial Linguistic Internet Computer Entity
- [ ] Robot Monk Xian'er
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 16 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 11 |
| aliases | done | 15 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/chatbot.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Robot Monk Xian'er; Racter): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 0, pass B kept 38 of 161 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | head 31/31 common and mid probe answers playable (100%); all depths 50/53 (94%); 3 Inbox-only, 0 added to the Inbox; misses: Julia, Nina, Einstein Bots (design/recall/chatbot-probe.md) |
| link coverage | PASS | 44/59 answers have an article (0 found now) (75%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 59 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 17 | 17 |
| Race condition | 14 | 14 |
| Heisenbug | 11 | 11 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

Source gaps (report only, adopting a source is the owner's call): 7 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/chatbot.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Robot Monk Xian'er**: A 2017 chatbot run by a Buddhist temple in China, real and checkable, that almost nobody would name off the top of their head.
- **Works on my machine: Racter**: A 1980s program whose machine-written book The Policeman's Beard Is Half Constructed became a cult oddity people still retell as a curiosity of early AI.

Contenders:

- Bit Flip: Genial Understander System: An obscure 1970s SRI natural-language dialogue system, real and verifiable, but more known to researchers than to a quiz crowd.
- Bit Flip: Artificial Linguistic Internet Computer Entity: A famous Loebner Prize winner, but its name is widely known enough that it is less exotic than Xian'er.
- Works on my machine: ELIZA: The original 1966 chatbot and Weizenbaum's secretary anecdote make it a classic in-joke, though it is so mainstream that it reads as a safe answer.
- Works on my machine: Tay: Microsoft's 2016 Twitter bot that was taught to post offensive content within hours is a story people retell, but it is more a cautionary news item than a show-off pick.
- Works on my machine: Jabberwacky: A learning chatbot from the 1980s to 2000s with an odd history, but it lacks the cult status that would make it a clever pick.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## chatbot
_Name a chatbot or AI assistant_

Works on my machine:
- [ ] Racter
- [ ] Jabberwacky
- [ ] Mark V. Shaney
- [ ] other: 

Bit Flip:
- [ ] Genial Understander System
- [ ] Artificial Linguistic Internet Computer Entity
- [ ] Robot Monk Xian'er
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 16 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 11 |
| aliases | done | 15 |
| recall | done | 11 |
| links | done | 0 |
| precision | done | 21 |
| search | done | 0 |
| report | running |  |

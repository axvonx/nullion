# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: keyboard.

## keyboard-layout

36 candidates; 27 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| QWERTY | 0 | 54 | 29 | 0.80 | npe | counts | off-by-one | — |
| AZERTY | 0 | 1 | 0 | 0.40 | off-by-one | judge | off-by-one | — |
| Dvorak | 0 | 0 | 2 | 0.40 | womm | pin | off-by-one | — |
| Khmer | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Swarachakra | 0 | 4 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Urdu | 0 | 0 | 2 | 0.40 | heisenbug | judge | heisenbug | — |
| Colemak | 0 | 0 | 1 | 0.25 | off-by-one | judge | off-by-one | — |
| InScript | 0 | 0 | 1 | 0.25 | leak | judge | leak | — |
| Albanian keyboard layout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bit-paired keyboard | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Blickensderfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BÉPO ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ECMA-23 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EurKEY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HCESAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Icelandic ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Intellark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JCUKEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Jawi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KALQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Latin International ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MessagEase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PLUM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romanian ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| QWERTZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| German extended ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SKY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tamil 99 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kedmanee ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pattachote ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turkish F-keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CSA keyboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dzongkha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FITALY ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Georgian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## keyboard-layout
_Name a keyboard layout_

Works on my machine:
- [ ] Dvorak
- [ ] Colemak
- [ ] Neo
- [ ] BÉPO
- [ ] other: 

Bit Flip:
- [ ] Blickensderfer
- [ ] Bit-paired keyboard
- [ ] Swarachakra
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 18 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 11 |
| aliases | done | 14 |
| recall | failed | 93 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## keyboard-layout
_Name a keyboard layout_

Works on my machine:
- [ ] Dvorak
- [ ] Colemak
- [ ] Neo
- [ ] BÉPO
- [ ] other: 

Bit Flip:
- [ ] Blickensderfer
- [ ] Bit-paired keyboard
- [ ] Swarachakra
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 18 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 11 |
| aliases | done | 14 |
| recall | failed | 13 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): Canadian French, Turkish Q, Capewell, Halmak, Engram, Minimak, Norman, Ergo-L, Hangul 2-set, Hangul 3-set, Japanese kana layout, NICOLA, TIS-820, ISIRI 2901, Bulgarian Phonetic.
- Folded into an existing answer as an alias (5): UK QWERTY -> QWERTY, Spanish QWERTY -> QWERTY, Italian QWERTY -> QWERTY, Swiss German -> QWERTZ, Dvorak-Dealey -> Dvorak.
- Rejected to design/inbox-rejected/keyboard-layout.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Bangla Phonetic (Unsure it exists as a named keyboard layout rather than a software phonetic input method, which the Out rules exclude. No source line supports it. Specialist tier would fit if it were real.))

- Accepted into their suggested tiers as (auto), no source names them (1): Sebeolsik.
- Folded into an existing answer as an alias (1): Dvorak left-handed -> Dvorak.
- Rejected to design/inbox-rejected/keyboard-layout.md: 0.
- Left for you in the Inbox: 5 (4 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:12 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): QZERTY (No source line names it, and I cannot confirm it as a named layout. It looks like a spelling variant of QWERTY/AZERTY, and the Wikipedia 'Keyboard layout' match is only a namesake. Unsure it exists, so false.))

- Accepted into their suggested tiers as (auto), no source names them (1): ABNT2.
- Folded into an existing answer as an alias (2): Sebeolsik 390 -> Sebeolsik, Sebeolsik Final -> Sebeolsik.
- Rejected to design/inbox-rejected/keyboard-layout.md: 0.
- Left for you in the Inbox: 6 (5 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (16): Hangul 390, QZERTY, Albanian, Canadian Multilingual Standard, Latin American Spanish, Maltron, Norwegian keyboard layout, Portuguese keyboard layout, Svorak, Swiss French, Tamil Anjal, Thai Kedmanee, Thai Pattachote, US International, UK layout, JIS (JP106).
- Folded into an existing answer as an alias (6): US keyboard layout -> QWERTY, French -> AZERTY, German -> QWERTZ, Russian (JCUKEN) -> JCUKEN, US layout -> QWERTY, US ANSI QWERTY -> QWERTY.
- Rejected to design/inbox-rejected/keyboard-layout.md: 8.
- Left for you in the Inbox: 85 (84 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Bangla Phonetic, Divehi Phonetic, Greek Polytonic, Maltese 47-Key, Maltese 48-Key, CyKey, Finnish multilingual, Finnish–Swedish keyboard.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/keyboard-layout.md: 3.
- Left for you in the Inbox: 89 (88 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 11:41 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): Syriac Phonetic, Armenian Eastern, Armenian Phonetic, Armenian Typewriter, Armenian Western, Azerbaijani Cyrillic, Azerbaijani Latin, Cherokee Phonetic, Czech Programmers, Divehi Typewriter, Finnish with Sami, Hindi Traditional, Hungarian 101-key, Lithuanian Standard, Mongolian Cyrillic, Norwegian with Sami, Sami Extended Finland-Sweden, Sami Extended Norway, Sorbian Extended, Sorbian Standard, Spanish Variation, Swedish with Sami, Traditional Mongolian, United Kingdom Extended, United States-International.
- Folded into an existing answer as an alias (4): United States-Dvorak -> Dvorak, United States-Dvorak for left hand -> Dvorak, United States-Dvorak for right hand -> Dvorak, NICOLA-F -> NICOLA.
- Rejected to design/inbox-rejected/keyboard-layout.md: 55.
- Left for you in the Inbox: 105 (102 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:33 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Arabic keyboard, ISIRI 9147, Thumb-shift keyboard.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/keyboard-layout.md: 10.
- Left for you in the Inbox: 96 (93 unsure, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:43 UTC (Sonnet; its 55 unsure to Opus, which answered 55; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (89): Greek, Ukrainian, Adyghe, Afrikaans, Armenian, Assamese, Belgian, Belgian French, British English, Bulgarian, Catalan, Central Kurdish, Cherokee Nation, Czech, Danish, Dutch, Estonian, Ethiopic, Faroese, Finnish, Galician, Greek Latin, Greenlandic, Gujarati, Hawaiian, Hungarian, Igbo, Irish, Italian, Japanese (JIS), Kannada, Kazakh, Kyrgyz Cyrillic, Lisu, Lithuanian, Luxembourgish, Macedonian, Malayalam, Maltese, Māori, Marathi, Meitei, Mongolian, Myanmar, Nepali, New Tai Lue, New Zealand, Nordic, Northern Sámi, Scottish Gaelic, Serbian, Sinhala, Slovak, Slovenian, Spanish, Swedish, Syriac, Tajik, Tamil, Tatar, Telugu, Tibetan, Tifinagh, Turkish, Turkmen, Uyghur, Uzbek Cyrillic, Vietnamese, Welsh, Wolof, Yoruba, Esperanto, Thai, Buginese, Guarani, Hausa, Lule Sámi, Sakha, Setswana, Skolt Sámi, Sora, Southern Sámi, Arabic Intellark, Central Atlas Tamazight, Nico Touch, Printing Telegraph, Sesotho sa Leboa, Tai Le, ETAOI keyboard.
- Folded into an existing answer as an alias (1): EurKEY Colemak-DH -> Colemak-DH.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/keyboard-layout.md: 2.
- Left for you in the Inbox: 4 (1 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:35 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): Gallium (Gallium is a chemical element; the Wikipedia article is a namesake. The keyboard layout is 'Gallium' by Sturdy-like community layouts, but I am not sure it exists.))

- Accepted into their suggested tiers as (auto), no source names them (14): AdNW, Asset, Belgian AZERTY, Bulgarian BDS, Canary, Hands Down, KOY, MTGAP, Polish Programmers, Probhat, Sturdy, Swiss QWERTZ, Tarmak, Zhuyin.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/keyboard-layout.md: 1.
- Left for you in the Inbox: 5 (2 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:57 UTC (Sonnet; its 59 unsure to Opus, which answered 56; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (159): Gallium, ABC Extended, APL keyboard, APTv3, ASETNIOP, ATOMIK, Ahnmatae, Arabic 101, Arensito, Asuka layout, Avro Easy, BEAKL, Bijoy, Bone, Dachen, Right-handed Dvorak, ETen, GKOS, Gin-Yieh, Graphite, Half-QWERTY, Hall typewriter, Hsu, Metropolis, Mine, Naginata-style, Nerps, Noted, OPTI, Onishi layout, Optimot, Persian keyboard layout, QGMLWY, QWPR, Qwerty-Lafayette, Recurva, Remington, Sebeolsik Noshift, Semimak, Shingeta, TRON layout, Thumb-shift, Tsuki layout, Wijesekara, AFNOR, ARTS, Anymak, Ardux, Armenian Dvorak, BEAKL Zi, Canaria, Diktor, ES PEVM, Fahller, Foalmak, Gralmak, HiYou, ISRT, Kong Byung Woo, Kordos, Kuntem, MTGAP_ASRT, Magic Roll, Magic Romak, Malt, OXEY, ORNATE, PLATO, PRSTEN, QGMLWB, RSTHD, Redaktor, Serbian Cyrillic, Stenotype, Sámi, Taipo, Tamazight, Tuladha Jejeg, Vestnik, Zubachev, anishtro, aptmak, Arabic 102, Armenian HM QWERTY, BEAKL 15, BEAKL 19, Belarusian, boo_mangle, Bopomofo, Brasileiro Nativo, Colemak-DHk, CTGAP, Danish QWERTY, Dhorf, DSTHK, Dusk, Dwarf, Ekverto B, Engrammer, Enthium, Ergopti, Focal, German Dvorak, Handsdown Neu, haruka, hd-vibranium, heart, HyperRoll, Ina, Inqwerted, klauser, krai, kuntum, Latin American QWERTY, maya, middlemak, Night Stic, Nila, Niro, Noctum, Northstar, Norwegian QWERTY, octa8, oneproduct, Opy, Panini, Pashto, Persian Standard, Pine, romak, rulemak, saiga, Scythe, Seht-drai, Semimak JQ, Semimak JQC, Sertain, Sigma, Snorkle, Snth, Soul, Spanish Dvorak, STNDC, Swedish Colemak, Swedish Dvorak, Swedish QWERTY, Sword, Tarmak 1, Tarmak 2, Tarmak 3, Tarmak 4, Turkish E, UCIEA, Urdu Phonetic, Vitrimak, Vylet, Whix2, Whorf, xenia.
- Folded into an existing answer as an alias (28): Engram-es -> Engram, MTGAP_full -> MTGAP, AZERTY (AFNOR) -> AZERTY, BÉPO (AFNOR) -> BÉPO, canary_matrix -> Canary, Capewell-Dvorak -> Dvorak, Colemak-DH ISO -> Colemak-DH, Colemak-DH ISO Wide -> Colemak-DH, Colemak-DH Matrix -> Colemak-DH, Colemak-DH Wide -> Colemak-DH, colemak_dhv -> Colemak-DH, colemak_wide -> Colemak, Dvorak French -> Dvorak, german_dvorak_imp -> Dvorak, Handsdown Alt -> Hands Down, handsdown_promethium -> Hands Down, hd-promethium -> Hands Down, Hindi InScript -> InScript, Minimak-12K -> Minimak, Minimak-4K -> Minimak, Minimak-8K -> Minimak, Persian (Farsi) Colemak -> Colemak, Persian Standard Colemak -> Colemak, prog_dvorak_prime -> Dvorak, prog_workman -> Workman, Sturdy Angle ANSI -> Sturdy, Sturdy Angle ISO -> Sturdy, Sturdy Ortho -> Sturdy.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/keyboard-layout.md: 24.
- Left for you in the Inbox: 47 (35 unsure, 0 proposed aliases, 12 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 2 unsure to Opus, which answered 2; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (27): Lithuanian IBM -> Lithuanian, Diktor VoronovMod -> Diktor, Gallium-NL -> Gallium, GralmakS -> Gralmak, ISRT_Angle -> ISRT, QWERTZ (German) -> QWERTZ, BEAKL 19 bis -> BEAKL, Colemak-DHk ISO -> Colemak-DHk, Gallium Angle -> Gallium, Gallium v2 -> Gallium, gallium_v2_matrix -> Gallium, Graphite Angle -> Graphite, graphite_angle_kp -> Graphite, graphite_angle_vc -> Graphite, graphite_matrix -> Graphite, handsdown_neu_inverted -> Handsdown Neu, kuntem-jq -> kuntum, Middlemak-NH -> middlemak, Panini Wide -> Panini, Pine v1 -> Pine, Pine v4 -> Pine, saiga-e -> saiga, Vylet v4 -> Vylet, Whorf 6 -> Whorf, whorfmax -> Whorf, whorfmax_ortho -> Whorf, xenia_alt -> xenia.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/keyboard-layout.md: 0.
- Left for you in the Inbox: 20 (9 unsure, 0 proposed aliases, 11 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## keyboard-layout
_Name a keyboard layout_

Works on my machine:
- [ ] Dvorak
- [ ] Colemak
- [ ] Neo
- [ ] BÉPO
- [ ] other: 

Bit Flip:
- [ ] Blickensderfer
- [ ] Bit-paired keyboard
- [ ] Swarachakra
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 18 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 11 |
| aliases | done | 15 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/keyboard-layout.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Bit-paired keyboard; Dvorak): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 36, pass B kept 33 of 356 harvested lines |
| obvious coverage | PASS | 10/10 obvious answers accepted |
| head recall | PASS | head 23/25 common and mid probe answers playable (92%); all depths 38/45 (84%); 6 Inbox-only, 1 added to the Inbox; misses: Greek, Ukrainian, Dvorak left-handed, Hangul 390, Sebeolsik, Bangla Phonetic, SI-1452 (design/recall/keyboard-layout-probe.md) |
| link coverage | PASS | 35/56 answers have an article (0 found now) (62%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 56 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 12 | 12 |
| Race condition | 6 | 6 |
| Heisenbug | 27 | 27 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

Source gaps (report only, adopting a source is the owner's call): 9 listed answers the bank lacks; 8 proposed sources exist (design/source-audit/keyboard-layout.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Bit-paired keyboard**: A real, obscure ergonomic proposal that pairs keys by binary bit patterns, so almost nobody has ever typed on it.
- **Works on my machine: Dvorak**: The classic show-off layout: a famous alternative to QWERTY that people name to signal they've rethought typing from scratch.

Contenders:

- Bit Flip: Blickensderfer: A historical typewriter layout from the 1890s with a real, documented key order, but it's a niche history pick rather than an oddity people use.
- Bit Flip: Swarachakra: A real Indic phonetic layout that is exotic to most players, though it has active users and is less of a pure oddity.
- Works on my machine: Colemak: A well-known alternative to Dvorak, but it's a second-tier name without the same cult-classic status.
- Works on my machine: Neo: A celebrated German ergonomic layout with a devoted following, though it's mainly known within German-speaking circles.
- Works on my machine: BÉPO: A famous French ergonomic layout, respected among enthusiasts but too regional to be a general show-off reach.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## keyboard-layout
_Name a keyboard layout_

Works on my machine:
- [ ] Dvorak
- [ ] Colemak
- [ ] Neo
- [ ] BÉPO
- [ ] other: 

Bit Flip:
- [ ] Blickensderfer
- [ ] Bit-paired keyboard
- [ ] Swarachakra
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 9 |
| harvest | done | 18 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 11 |
| aliases | done | 15 |
| recall | done | 17 |
| links | done | 0 |
| precision | done | 25 |
| search | done | 0 |
| report | running |  |

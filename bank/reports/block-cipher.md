# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cipher.

## block-cipher

55 candidates; 31 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SC2000 | 0 | 4 | 2 | 0.76 | heisenbug | judge | heisenbug | — |
| QARMA | 0 | 6 | 1 | 0.65 | race | judge | race | — |
| Zodiac | 0 | 8 | 1 | 0.65 | heisenbug | judge | heisenbug | — |
| Q ⚠ counts said npe | 0 | 2 | 16 | 0.65 | heisenbug | judge (override) | heisenbug | — |
| MESH | 0 | 4 | 1 | 0.61 | heisenbug | judge | heisenbug | — |
| SHACAL | 0 | 4 | 1 | 0.61 | heisenbug | judge | heisenbug | — |
| KeeLoq | 0 | 3 | 1 | 0.56 | race | judge | race | — |
| ICE | 0 | 1 | 3 | 0.55 | race | judge | race | — |
| BEAR and LION | 0 | 1 | 1 | 0.41 | heisenbug | judge | heisenbug | — |
| NUSH | 0 | 1 | 1 | 0.41 | heisenbug | judge | heisenbug | — |
| SHARK | 0 | 1 | 1 | 0.41 | heisenbug | judge | heisenbug | — |
| MMB | 0 | 5 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| S-1 | 0 | 0 | 2 | 0.40 | heisenbug | judge | heisenbug | — |
| Cobra | 0 | 4 | 0 | 0.36 | heisenbug | judge | heisenbug | — |
| CS-Cipher | 0 | 3 | 0 | 0.31 | heisenbug | judge | heisenbug | — |
| Chiasmus | 0 | 0 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| Grand Cru | 0 | 0 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| UES | 0 | 0 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| MacGuffin | 0 | 2 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Mercy | 0 | 2 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| Spectr-H64 | 0 | 2 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| MULTI2 | 0 | 1 | 0 | 0.15 | race | judge | race | — |
| CIKS-1 | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| DFC | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| KN-Cipher | 0 | 1 | 0 | 0.15 | heisenbug | judge | heisenbug | — |
| Akelarre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IDEA NXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cellular Message Encryption Algorithm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BATON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BaseKing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BassOmatic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIPHERUNICORN-A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIPHERUNICORN-E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COCONUT98 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cryptomeria ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EnRUPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FEA-M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FROG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GDES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOKI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ladder-DES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M6 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Madryga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultiSwap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| New Data Seal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NewDES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nimbus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Red Pike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAVILLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SXAL/MBAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Treyfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hasty Pudding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Q (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 3-way, adiantum, aes, anubis, aria, blowfish, camellia, cast-128, cast-256, clefia, crypton, deal, deoxys, des, des-x, e2, feal, gift, gost 28147-89, hierocrypt, hight, idea, kalyna, kasumi, khafre, khazad, khufu, kuznyechik, lea, loki97, lucifer, magenta, mars, misty1, noekeon, present, prince, rc2, rc5, rc6, redoc, safer, seed, serpent, simon, skinny, skipjack, sm4, speck, square, tea, threefish, triple des, twofish, xtea, xxtea

## Re-source report

2026-11-30 06:24 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 56 -> 111 (55 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 54): 46 -> 50 playable. Still missed (no source names them; add by hand if they belong): LOKI91, Piccolo, LBlock, KATAN.
- Precision on added answers: 10/10 members; tier questionable: Cryptomeria.
- Sources added to the plan: Category:Block ciphers, refs/wikipedia-lists/Block_cipher.links.txt; scope Main sources written: Block cipher, torvalds/linux/crypto, Block ciphers.
- Cost: 7 calls, 38,088 tokens in, 43,400 out; 159 s wall (scope 14s, memory 42s, sources 6s, pipeline 61s, names 23s, precision 12s).

### Added, by tier

- **Race condition** (7): QARMA, Akelarre, KeeLoq, MULTI2, ICE, IDEA NXT, Cellular Message Encryption Algorithm
- **Heisenbug** (48): BATON, BEAR and LION, BaseKing, BassOmatic, CIKS-1, CIPHERUNICORN-A, CIPHERUNICORN-E, COCONUT98, CS-Cipher, Chiasmus, Cobra, Crab, Cryptomeria, DFC, EnRUPT, FEA-M, FROG, GDES, Grand Cru, KN-Cipher, LOKI, Ladder-DES, M6, M8, MESH, MMB, MacGuffin, Madryga, Mercy, MultiSwap, NUSH, New Data Seal, NewDES, Nimbus, PC1, Q, Red Pike, S-1, SAVILLE, SC2000, SHACAL, SHARK, SXAL/MBAL, Spectr-H64, Treyfer, UES, Zodiac, Hasty Pudding

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 04:39 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): LED.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/block-cipher.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Intel Cascade Cipher, Iraqi block cipher, S-1 block cipher.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/block-cipher.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:51 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 0/1; flagged (stayed in the Inbox): SDES (The Wikipedia page 'SDES' is a disambiguation-style namesake, mainly SDP Security Descriptions for SRTP key exchange, which is not a cipher. The educational block cipher is 'Simplified DES' (S-DES), so SDES would only be an abbreviation of that entry, i.e. an alias.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/block-cipher.md: 2.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:11 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): CHAM, KATAN, Midori, RECTANGLE, SPARX.
- Folded into an existing answer as an alias (1): SDES -> DES.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/block-cipher.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:00 UTC (Sonnet; its 10 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (41): ANT, Ballet, BelT, BipBip, Chaghri, CRAFT, CRAX, Clyde-128, DST40, Deoxys-BC, FESH, Fantomas, GMiMC, Hierocrypt-L1, Jarvis, Joltik-BC, KLEIN, Kiasu-BC, LBlock, Lilliput-TBC, LowMC, MANTIS, MiMC, PICARO, PIPO, Piccolo, Pyjamask, Robin, SCARF, SIMECK, SPACE, SPEEDY, SPNbox, Saturnin, TANGRAM, TWINE, Vision, WEM, Yoroi, Zorro, mCrypton.
- Folded into an existing answer as an alias (2): PRINCEv2 -> PRINCE, TweGIFT -> GIFT.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/block-cipher.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/block-cipher.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

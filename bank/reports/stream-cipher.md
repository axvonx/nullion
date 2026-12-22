# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: stream cipher, cipher.

## stream-cipher

20 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| QUAD | 0 | 6 | 1 | 0.80 | heisenbug | judge | heisenbug | — |
| Grain 128a | 0 | 11 | 3 | 0.80 | npe | counts | leak | — |
| LILI-128 | 0 | 3 | 1 | 0.74 | heisenbug | judge | heisenbug | — |
| VEST | 0 | 3 | 1 | 0.74 | heisenbug | judge | heisenbug | — |
| SFINKS | 0 | 2 | 1 | 0.67 | heisenbug | judge | heisenbug | — |
| Solitaire | 0 | 1 | 2 | 0.57 | heisenbug | judge | heisenbug | — |
| ABC | 0 | 4 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Hermes8 | 0 | 4 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| FISH | 0 | 2 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| Mir-1 | 0 | 2 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| SSS | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Frogbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MULTI-S01 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ORYX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polar Bear ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TSC-3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Schlüsselgerät 41 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBDK3 YAEA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: a5/1, a5/2, achterbahn, alternating step generator, chacha12, chacha20, chacha8, content scramble system, cryptmt, crypto1, decim, dragon, e0, f-fcsr, fruit, grain, grain-128, hc-128, hc-256, helix, hitag2, isaac, kcipher-2, leviathan, lex, lizard, lorenz cipher, mickey, mugi, one-time pad, panama, phelix, plantlet, py, rabbit, rc4, rc4a, salsa20, scream, seal, shrinking generator, snow 2.0, snow 3g, snow-v, sober-128, sosemanuk, spritz, sprout, trivium, turing, vmpc, wake, wg, xchacha20, xsalsa20, zuc

## Re-source report

2026-11-30 06:24 UTC, scripts/bank/resource.py (pipeline v1, 05bdfb8+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 56 -> 76 (20 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 58): 35 -> 44 playable. Still missed (no source names them; add by hand if they belong): SSC2, SNOW 1.0, Edon80, Pomaranch, Enocoro, Fubuki, Trivia-SC, WG-7, GEA/1, GEA/2, DSC, Geheimschreiber, Hagelin M-209, Siemens T52d.
- Precision on added answers: 10/10 members; tier questionable: VEST, Solitaire.
- Sources added to the plan: Category:Stream ciphers, refs/wikipedia-lists/Stream_cipher.links.txt.
- Cost: 7 calls, 31,261 tokens in, 35,099 out; 164 s wall (scope 19s, memory 62s, sources 12s, pipeline 39s, names 18s, precision 13s).

### Added, by tier

- **Null pointer exception** (1): Grain 128a
- **Race condition** (2): FISH, ABC
- **Heisenbug** (17): NLS, ORYX, Pike, QUAD, VEST, Hermes8, SFINKS, Mir-1, Frogbit, LILI-128, MULTI-S01, Polar Bear, SSS, Solitaire, TSC-3, Schlüsselgerät 41, TRBDK3 YAEA

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (7): Moustique, Edon80, MOSQUITO, Pomaranch, Fubuki, Py6, Pypy.
- Folded into an existing answer as an alias (32): RC4+ -> RC4, Achterbahn v1 -> Achterbahn, Achterbahn-80 -> Achterbahn, Achterbahn-128 -> Achterbahn, ChaCha6 -> ChaCha20, ChaCha7 -> ChaCha20, ChaCha10 -> ChaCha20, CryptMT v1 -> CryptMT, CryptMT v2 -> CryptMT, CryptMT v3 -> CryptMT, DECIM v1 -> DECIM, DECIM v2 -> DECIM, DECIM-128 -> DECIM, F-FCSR-8 -> F-FCSR, F-FCSR-H -> F-FCSR, F-FCSR-16 -> F-FCSR, Grain v0 -> Grain, Hermes8-128 -> Hermes8, Hermes8F -> Hermes8, Hermes8F-128 -> Hermes8, MICKEY v1 -> MICKEY, MICKEY-128 v1 -> MICKEY, MICKEY v2 -> MICKEY, MICKEY-128 v2 -> MICKEY, Pomaranch v2 -> Pomaranch, Pomaranch v3 -> Pomaranch, Salsa20/5 -> Salsa20, Salsa20/6 -> Salsa20, Salsa20/7 -> Salsa20, Salsa20/8 -> Salsa20, Salsa20/12 -> Salsa20, Salsa20/20 -> Salsa20.
- Rejected to design/inbox-rejected/stream-cipher.md: 0.
- Left for you in the Inbox: 1.

### 2026-12-01 03:12 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/stream-cipher.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): GEA-1, GEA-2, DECT Standard Cipher.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/stream-cipher.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): MAG.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/stream-cipher.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:48 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): TPy, TPy6.
- Folded into an existing answer as an alias (4): ABC v1 -> ABC, ABC v2 -> ABC, ABC v3 -> ABC, WG v1 -> WG.
- Rejected to design/inbox-rejected/stream-cipher.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): CJCSG, CipherSaber, DICING.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/stream-cipher.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:01 UTC (Sonnet; its 2 unsure to Opus, which answered 2; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/stream-cipher.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:01 UTC (Sonnet; its 4 unsure to Opus, which answered 3; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): A5/GMR-1, A5/GMR-2, Geheimschreiber, Hagelin M-209, KW-26.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/stream-cipher.md: 3.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

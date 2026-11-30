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

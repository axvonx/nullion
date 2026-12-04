# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cipher.

## historical-cipher

38 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Transposition cipher | 0 | 18 | 4 | 0.80 | npe | counts | off-by-one | — |
| Polyalphabetic cipher | 0 | 7 | 3 | 0.80 | leak | judge | leak | — |
| Grille (cryptography) | 0 | 1 | 2 | 0.60 | leak | judge | leak | — |
| SIGABA | 0 | 1 | 1 | 0.45 | leak | judge | leak | — |
| Two-square cipher | 0 | 3 | 0 | 0.40 | race | judge | race | — |
| Rotor machine | 0 | 0 | 1 | 0.25 | npe | judge | npe | — |
| Typex | 0 | 0 | 1 | 0.25 | leak | judge | leak | — |
| Rasterschlüssel 44 | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Fialka | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Lacida | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Arnold Cipher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chaocipher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Great Cipher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M-94 (cipher machine) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mlecchita vikalpa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reihenschieber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reservehandverfahren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sheshach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Straddling checkerboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tap code ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Trifid cipher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BID/60 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Combined Cipher Machine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KL-7 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| M-325 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEMA (machine) ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OMI cryptograph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC Bruno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIGCUM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Schlüsselgerät 39 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Schlüsselgerät 41 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Type A Cipher Machine ⚠ no evidence | 1 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alphabetum Kaldeorum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Alphabet Cipher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cadix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DRYAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shackle code ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wahlwort ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: adfgvx, adfgx, affine cipher, alberti cipher, atbash, autokey cipher, baconian cipher, bazeries cylinder, beaufort cipher, bifid cipher, book cipher, caesar cipher, cardan grille, columnar transposition, enigma, four-square cipher, fractionated morse, gronsfeld cipher, hebern machine, hill cipher, jefferson wheel cipher, lorenz cipher, m-209, nihilist cipher, one-time pad, patristocrat, pigpen cipher, playfair cipher, polybius square, porta cipher, purple cipher, rail fence cipher, running key cipher, scytale, simple substitution, vic cipher, vigenère cipher

## Re-source report

2026-11-30 05:59 UTC, scripts/bank/resource.py (pipeline v1, 0572938+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 37 -> 75 (38 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 51): 28 -> 38 playable. Still missed (no source names them; add by hand if they belong): Quagmire cipher, Myszkowski transposition, Double columnar transposition, Purple cipher machine, Wheatstone cryptograph, Red cipher machine, Jade cipher machine, Hagelin C-38, Siemens T52, Hagelin CX-52, Hagelin CD-57, Hagelin B-211, Kryha machine.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Classical ciphers, Category:Rotor machines; scope Main sources written: Rotor machines, Classical ciphers, jameslyons/pycipher/pycipher.
- Cost: 7 calls, 29,260 tokens in, 37,248 out; 145 s wall (scope 7s, memory 62s, sources 1s, pipeline 41s, names 21s, precision 12s).

### Added, by tier

- **Null pointer exception** (2): Transposition cipher, Rotor machine
- **Memory leak** (5): Tap code, Grille (cryptography), SIGABA, Typex, Polyalphabetic cipher
- **Race condition** (10): Trifid cipher, Two-square cipher, Chaocipher, Great Cipher, M-94 (cipher machine), Straddling checkerboard, Combined Cipher Machine, KL-7, NEMA (machine), Shackle code
- **Heisenbug** (21): Rasterschlüssel 44, Reihenschieber, Arnold Cipher, Mlecchita vikalpa, Reservehandverfahren, Sheshach, BID/60, Fialka, Lacida, M-325, OMI cryptograph, PC Bruno, SIGCUM, Schlüsselgerät 39, Schlüsselgerät 41, Type A Cipher Machine, Alphabetum Kaldeorum, The Alphabet Cipher, Cadix, DRYAD, Wahlwort

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (4): Trithemius cipher, Myszkowski transposition cipher, Route cipher, Slidex.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/historical-cipher.md: 0.
- Left for you in the Inbox: 5.

### 2026-12-01 03:12 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Null cipher, Keyword cipher.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/historical-cipher.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:11 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Homophonic substitution cipher, Copiale cipher, Double transposition cipher, Enigma I.
- Folded into an existing answer as an alias (1): ECM Mark I (SIGABA) -> SIGABA.
- Rejected to design/inbox-rejected/historical-cipher.md: 0.
- Left for you in the Inbox: 5 (4 unsure, 1 titles to name, 0 clash with a tiered name).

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

### 2026-12-07 05:20 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): KzU-63 (Unsure it is a cipher system; I cannot place KzU-63 as a named cipher machine from memory, only a cryptomuseum list line, so it may be an item not a kind.))

- Accepted into their suggested tiers as (auto), no source names them (47): Alberti cipher disc, BC-38, BC-543, C-35, C-36, C-37, C-38, C-48, C-52, CD-55, CD-57, CX-52, Confederate Cipher Disc, Enigma A, Enigma B, Enigma C, Enigma D, Enigma E, Enigma H, Enigma II, Enigma K, Enigma KD, Enigma M4, Enigma T, K-37, KL-43, Kryha, KzU-42, KzU-44, Naval Cypher No. 3, PURPLE, Railway Enigma, SIGTOT, Schlüsselzusatz, Strip Cipher, Swiss-K Enigma, Siemens T-43, Siemens T-52, Telekrypto-Gerät 35, US Army Cipher Disk, WWII 'Fish' ciphers, Yachta, Zählwerk Enigma, A-21, AFSAM-7, B-211, BC-52.
- Folded into an existing answer as an alias (2): ECM Mark II -> SIGABA, Shift cipher -> Caesar cipher.
- Rejected to design/inbox-rejected/historical-cipher.md: 8.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 12:57 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): KL-47, Lorenz SZ40/42, OMI-Nistri, Hebern Code Machine.
- Folded into an existing answer as an alias (7): Geheimfernschreiber -> Siemens T-52, CSP-1500 -> M-209, CSP-2900 -> SIGABA, CSP-888/889 -> SIGABA, Geheimschreiber -> Siemens T-52, STURGEON -> Siemens T-52, Schreibende Enigma -> Enigma.
- Rejected to design/inbox-rejected/historical-cipher.md: 33.
- Left for you in the Inbox: 114 (112 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): Commercial Enigma, Cipher runes, HC-9, HX-63, JADE, Japanese M-1 cipher machine, Jötunvillur, KW-37, Poem code, Rockex, Short Weather Cipher, Syko Cipher Device, Theban alphabet, Type B Cipher Machine, Wadsworth's cipher.
- Folded into an existing answer as an alias (1): Lorenz SZ42 -> Lorenz cipher.
- Rejected to design/inbox-rejected/historical-cipher.md: 5.
- Left for you in the Inbox: 119 (117 unsure, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:58 UTC (Sonnet; its 116 unsure to Opus, which answered 47; precision check 3/4; flagged (stayed in the Inbox): Tableau de Concordance (Wikipedia article describes a French cipher-related concordance table/codebook, a key/codebook-like tool rather than a named cipher system; scope excludes codebooks and settings.))

- Accepted into their suggested tiers as (auto), no source names them (3): SIGSALY, Telekrypton, Noreen.
- Folded into an existing answer as an alias (3): CSP-488 -> M-94, Enigma Uhr -> Enigma, One-Time Tape -> One-time pad.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/historical-cipher.md: 39.
- Left for you in the Inbox: 74 (72 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:31 UTC (Sonnet; its 6 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): AMSCO cipher, Hagelin B-21, Checkerboard cipher, Digrafid cipher, Disrupted transposition cipher, Japanese Coral, KW-26, Koch rotor machine, Morbit cipher, Nihilist transposition, Phillips cipher, Siemens T37, Slidefair cipher, Tri-square cipher, Union Route Cipher, Wheatstone cryptograph, Übchi.
- Folded into an existing answer as an alias (8): Conjugated matrix bifid -> Bifid cipher, M-138 -> M-209, Redefence cipher -> Rail fence cipher, Siemens T52d -> Siemens T-52, Spanish Enigma -> Enigma, Typex Mark 22 -> Typex, Typex Mark II -> Typex, Variant Beaufort cipher -> Beaufort cipher.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/historical-cipher.md: 2.
- Left for you in the Inbox: 75 (73 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:11 UTC (Sonnet; its 52 unsure to Opus, which answered 37; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): 5-UCO (British 5-UCO is a one-time-pad-style teleprinter encryption device used in the 1940s-50s. It is a rotor/electromechanical-era cipher machine (Wikipedia, Encryption devices category) and fits pre-modern-computing devices; but it is a rotor-based cipher machine from the 1940s, so it fits. Correction: counts as member.); KW-7 (KW-7 Orestes is a 1950s-60s electronic (transistor/ digital) NSA online cipher machine, not a classical or mechanical cipher; later than the scope's roughly-1970 boundary is borderline but it is electronic, not mechanical or electromechanical.); KW-26 Romulus (KW-26 is a 1950s electronic (vacuum tube/ transistor) NSA teleprinter encryptor, not classical or mechanical; listed at cryptomuseum but outside the pre-modern-computing scope.); KG-40 (KG-40 is a US NSA-era link encryption device from the cryptomuseum list, but it is a modern electronic crypto device (post-1970), outside the pre-modern scope.))

- Accepted into their suggested tiers as (auto), no source names them (57): Albam, CORAL, Cadenus, Grandpré cipher, Gromark, KG-13, Mexican Army cipher disk, Nicodemus, Nomenclator, Quagmire, Quagmire III, Ragbaby, Saint-Cyr slide, Swagman, Bazeries Cipher, CONDI, Cadenus Cipher, Cipher Disk, Collon Cipher, Friderici Cipher, Grandpré, Giddings Field Message-Book, Gromark cipher, Interrupted Key, KW-7 Orestes, KW-9, KY-3, KY-9 Theseus, Monome-Dinome, Malespin, Mary Stuart Code, Mexican Army Cipher Wheel, NESTOR, Numbered key, Night writing, Nomenclator cipher, Nyctography Lewis Carroll, Periodic Gromark, Phillips-RC, PORTAX, Progressive Key, Pollux Cipher, Quagmire I, Quagmire II, Quagmire IV, Quagmire cipher, REDEFENCE, Rozier Cipher, Seriated Playfair, TRIDIGITAL, Twin Bifid, Twin Trifid, Trevanion Cipher, Triliteral Cipher, Trithemius Ave Maria cipher, Turning grille, Wolseley cipher.
- Folded into an existing answer as an alias (9): Atbah -> Atbash, Templar cipher -> pigpen cipher, Caesar Box Cipher -> Columnar transposition, Delastelle trifid cipher -> Trifid cipher, Incomplete Columnar Transposition -> Columnar transposition, Multiplicative cipher -> Affine cipher, Nihilist substitution cipher -> Nihilist cipher, Progressive Caesar cipher -> Caesar cipher, ROT cipher -> Caesar cipher.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/historical-cipher.md: 83.
- Left for you in the Inbox: 99 (95 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (7): X System -> SIGSALY, Lorenz SZ40 (Tunny) -> Lorenz cipher, Swagman cipher -> Swagman, ACA SWAG -> Swagman, KY-3 Troilus -> KY-3, Monome-dinome cipher -> Monome-Dinome, SIGABA (ECM Mark II) -> SIGABA.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/historical-cipher.md: 5.
- Left for you in the Inbox: 87 (85 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: RISC-V.

## riscv-extension

73 candidates; 39 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| V extension | 2 | 21 | 16 | 1.00 | womm | pin | — | — |
| Zicfiss | 2 | 1 | 1 | 1.00 | heisenbug | judge | heisenbug | — |
| Svnapot | 0 | 1 | 1 | 0.80 | heisenbug | judge | heisenbug | — |
| F extension | 2 | 0 | 1 | 0.60 | leak | judge | leak | — |
| D extension | 3 | 0 | 1 | 0.60 | leak | judge | leak | — |
| Zvfh | 2 | 0 | 1 | 0.60 | heisenbug | judge | heisenbug | — |
| Zicfilp | 2 | 0 | 1 | 0.60 | heisenbug | judge | heisenbug | — |
| Zfh | 1 | 0 | 1 | 0.53 | race | judge | race | — |
| Zve32x | 1 | 1 | 0 | 0.53 | heisenbug | judge | heisenbug | — |
| M extension | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| B extension | 0 | 1 | 0 | 0.40 | leak | judge | leak | — |
| H extension | 0 | 0 | 2 | 0.40 | leak | judge | leak | — |
| P extension | 0 | 1 | 0 | 0.40 | race | judge | race | — |
| Zicsr | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Zifencei | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Zkt | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| Zmmul | 0 | 0 | 1 | 0.40 | race | judge | race | — |
| Zfhmin | 2 | 0 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| C extension | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| Zicntr | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| Zihpm | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| Zihintpause | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| Zihintntl | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zicond | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| Ztso | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| Zvbb | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zvbc | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zvkg | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zvkned | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zvknha | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zvksed | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zvksh | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Zimop | 1 | 0 | 0 | 0.13 | bitflip | pin | — | — |
| Zfa | 1 | 0 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| A extension ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Q extension ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zba ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zbb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zbc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zbkb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zbkc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zbkx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zknd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zkne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zknh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zksed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zksh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zkr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zfinx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zdinx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zhinx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zicbom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zicboz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zicbop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zawrs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zacas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zabha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zcb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zcd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zcf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zcmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zcmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zvl128b ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Svpbmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Svinval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sstc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sscofpmf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smepmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smstateen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ssaia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sdtrig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Re-source report

2026-11-30 08:44 UTC, scripts/bank/resource.py (pipeline v1, 4ac4f77+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 78 -> 78 (0 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 60): 47 -> 47 playable. Still missed (no source names them; add by hand if they belong): I, L, J, T, P, Zkb, Zcmop, Zvkb, Svadu, Smcntrpmf, Ssccptr, Smrnmi, Smdbltrp.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 4,878 tokens in, 11,848 out; 69 s wall (scope 20s, memory 47s, sources 2s).

### Added, by tier

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): I.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/riscv-extension.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-22 05:51 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): J, L, N, Sdext, Sha, Shcounterenw, Smaia, Smcntrpmf, Smcsrind, Smctr, Smdbltrp, Smnpm, Smrnmi, Ssccptr, Sscsrind, Ssctr, Ssdbltrp, Ssnpm, Sspm, Sstvala, Sstvecd, Ssu64xl, Sv32, Sv39, Svade, Svadu, Svukte, Svvptc, T, Zalrsc, Zcmop, Zve64d.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/riscv-extension.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:16 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (45): Shgatpa, Shtvala, Shvstvala, Shvstvecd, Sm1p11, Sm1p12, Sm1p13, Smcdeleg, Smmpm, Ss1p11, Ss1p12, Ss1p13, Ssccfg, Sscounterenw, Ssqosid, Ssstrict, Supm, Svbare, Svrsw60t59b, Za128rs, Za64rs, Zalasr, Zam, Zama16b, Zclsd, Zfbfmin, Zibi, Zic64b, Ziccamoa, Ziccamoc, Ziccif, Zicclsm, Ziccrse, Zilsd, Zvfbfa, Zvfbfmin, Zvfbfwma, Zvfofp8min, Zvl16384b, Zvl2048b, Zvl32768b, Zvl4096b, Zvl65536b, Zvl8192b, Zvqdotq.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/riscv-extension.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

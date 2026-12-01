# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: signature, post-quantum.

## post-quantum-signature-scheme

3 candidates; 0 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| NTRUSign | 0 | 3 | 0 | 0.40 | race | judge | race | — |
| GGH | 0 | 3 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| HFE | 0 | 7 | 0 | 0.40 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: alteq, biscuit, bliss, cross, dme-sign, eaglesign, faest, falcon, fuleeca, gemss, glp, gravity-sphincs, hawk, hss, hufu, lamport signature, less, lms, luov, mayo, meds, merkle signature scheme, mirath, ml-dsa, mqdss, mqom, perk, picnic, pqsigrm, qr-uov, qtesla, raccoon, rainbow, ryde, sdith, slh-dsa, snova, sofia, sphincs, sqisign, squirrels, uov, wave, winternitz one-time signature, xmss, xmss-mt

## Re-source report

2026-11-30 06:02 UTC, scripts/bank/resource.py (pipeline v1, 0572938+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 46 -> 48 (2 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 41): 31 -> 32 playable. Still missed (no source names them; add by hand if they belong): Ring-TESLA, GPV, Quartz, Gui, CFS, CSI-FiSh, SeaSign, SQIsignHD, Banquet.
- Precision on added answers: 2/2 members.
- Sources added to the plan: Category:Post-quantum cryptography; scope Main sources written: Post-quantum cryptography, open-quantum-safe/liboqs/src/sig, Hash-based cryptography.
- Cost: 6 calls, 24,033 tokens in, 19,901 out; 106 s wall (scope 16s, memory 47s, sources 6s, pipeline 21s, names 9s, precision 6s).

### Added, by tier

- **Race condition** (1): NTRUSign
- **Heisenbug** (1): GGH

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (9): RaCoSS, RankSign, Giophantus, DualModeMS, Gui, HiMQ-3, HAETAE, MIRA, Lamport.
- Folded into an existing answer as an alias (2): TUOV -> UOV, SPHINCS-α -> SLH-DSA.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 0.
- Left for you in the Inbox: 4.

### 2026-12-01 03:13 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): WalnutDSA (No source line names it and there is no article, so existence rests on memory. I am not confident it is a real post-quantum signature scheme, so the rule says false. Heisenbug is plausible for an obscure, unsupported scheme.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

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

### 2026-12-07 02:24 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): WalnutDSA, Xifrat1-Sign.I, Limbo, pqNTRUSign.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:13 UTC (Sonnet; precision check 6/8; flagged (stayed in the Inbox): HuFu [ 75 ] (The name is HuFu, a real lattice-based submission listed on the Wikipedia page, but the entry carries a citation marker '[ 75 ]'. It is a spelling variant, so it should be stored as HuFu.); DRS (No source line names it; only a disambiguation page. I can't confirm a post-quantum signature scheme called DRS, so I can't say it exists.))

- Accepted into their suggested tiers as (auto), no source names them (6): AIMer, Enhanced pqsigRM, MIRITH, PROV, VOX, eMLE-Sig 2.0.
- Folded into an existing answer as an alias (2): HuFu by Markku-Juhani O. Saarinen [ 123 ] -> HuFu, PQOV -> UOV.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 7.
- Left for you in the Inbox: 6 (5 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): DRS, 3WISE, HuFu [ 75 ].
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 0.
- Left for you in the Inbox: 4 (3 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:00 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 2/3; flagged (stayed in the Inbox): PRISM (No source; kept from model memory. I know no post-quantum signature scheme named PRISM (the Wikipedia PRISM is a surveillance program or model checker), so I can't confirm it exists.))

- Accepted into their suggested tiers as (auto), no source names them (2): HFE, PORS.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 0.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:47 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 9/10; flagged (stayed in the Inbox): PRISM (No source; PRISM is a surveillance program/namesake. No known PQ signature scheme by that name that I'm sure of.))

- Accepted into their suggested tiers as (auto), no source names them (15): Banquet, CFS, CSI-FiSh, De Feo-Jao-Plût signature, Durandal, FORS, HORS, HORST, Peregrine, SFLASH, SOLMAE, SQIsignHD, SeaSign, Stern signature scheme, Véron signature scheme.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (2): SQIsign2D-East -> SQIsign, SQIsign2D-West -> SQIsign.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 1.
- Left for you in the Inbox: 4 (1 unsure, 2 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:14 UTC (Sonnet; its 7 unsure to Opus, which answered 6; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): BBQ (Wikipedia article is Barbecue; BBQ is not a known PQ signature scheme (BBQ is a block-cipher-based AES-related construct at best). Unsupported.); Winternitz (Winternitz one-time signature (WOTS) is a building block of hash-based schemes; listed on Wikipedia Hash-based cryptography as 'Winternitz scheme', but it is a one-time signature component rather than a standalone named scheme; WOTS/WOTS+ more apt. Ruled alias/component.); PRISM (Wikipedia PRISM is the surveillance program; no known PQ signature scheme by this name (a source line reads 'None'). Not sure it exists.); BiBa (BiBa (Bins and Balls) is a one-time broadcast authentication signature from Perrig (2001), hash-based and quantum-resistant in principle, but not designed as a post-quantum scheme; the source line was empty.))

- Accepted into their suggested tiers as (auto), no source names them (26): Aigis-sig, Antrag, CMSS, CSI-SharK, FLASH, GCKSign, GMSS, GPV, HFEv-, KKS, LegRoast, Loquat, MQ-Sign, MQQ-SIG, Mitaka, ModFalcon, NCC-Sign, PASSSign, PKP-DSS, QUARTZ, Rainier, Ring-TESLA, SQIPrime, TESLA, TTS, enTTS.
- Folded into an existing answer as an alias (4): BLISS-B -> BLISS, Oil and Vinegar -> UOV, Parallel-CFS -> CFS, SPHINCS+C -> SLH-DSA.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 0.
- Left for you in the Inbox: 8 (5 unsure, 2 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): LMS (Leighton-Micali Signature) -> LMS.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/post-quantum-signature-scheme.md: 4.
- Left for you in the Inbox: 3 (1 unsure, 2 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

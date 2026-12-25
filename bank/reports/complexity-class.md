# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: complexity, complexity class.

## complexity-class

23 candidates; 9 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| E ⚠ counts said off-by-one | 36 | 241 | 21827 | 1.00 | leak | judge (override) | leak | — |
| AC ⚠ counts said off-by-one | 4 | 44 | 553 | 0.97 | leak | judge (override) | leak | — |
| ELEMENTARY ⚠ counts said npe | 0 | 104 | 783 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| SC ⚠ counts said npe | 0 | 61 | 562 | 0.80 | race | judge (override) | race | — |
| TC ⚠ counts said npe | 1 | 5 | 228 | 0.72 | race | judge (override) | race | — |
| PL ⚠ counts said npe | 0 | 15 | 308 | 0.63 | heisenbug | judge (override) | heisenbug | — |
| CC ⚠ counts said npe | 0 | 9 | 346 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| NE | 0 | 9 | 191 | 0.56 | leak | counts | race | — |
| SL | 0 | 8 | 173 | 0.54 | leak | counts | race | — |
| LOGCFL | 0 | 5 | 20 | 0.37 | leak | counts | race | — |
| ESPACE | 0 | 4 | 5 | 0.27 | race | judge | race | — |
| DSPACE | 0 | 1 | 17 | 0.25 | race | counts | race | — |
| NSPACE | 0 | 1 | 13 | 0.23 | race | counts | race | — |
| DLOGTIME | 0 | 1 | 6 | 0.19 | race | judge | race | — |
| DTIME | 0 | 0 | 18 | 0.19 | heisenbug | counts | race | — |
| 2-EXPTIME | 0 | 0 | 15 | 0.18 | heisenbug | counts | race | — |
| BPL | 0 | 0 | 9 | 0.15 | race | judge | race | — |
| NTIME | 0 | 0 | 6 | 0.12 | race | judge | race | — |
| ACC0 | 0 | 0 | 4 | 0.10 | race | judge | race | — |
| NLIN | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| DLIN | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| L/poly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PolyL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): AC (counts said off-by-one, now leak), E (counts said off-by-one, now leak), ELEMENTARY (counts said npe, now heisenbug), PL (counts said npe, now heisenbug), SC (counts said npe, now race), TC (counts said npe, now race), CC (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: #p, (np-cap-conp)/poly, +exp, +p, a_0pp, ac0, ah, ah_plo, all, am, ap, awpp, bpp, bqp, bqp/mpoly, bqp/poly, bqp/qpoly, bqpspace, ch, conp, core, delta_2p, delta_3p, er, exp, exp^np, exp_plo, expspace, ip, ipp, l, ma, maexp, mip, mip*, mip*_cme, mip*_fe, mp, nbpp, nc, nexp, nexp/poly, nexp_plo, niqszk, niszk, nl, np, np/poly, npspace, p, p/poly, p^pp, p^sharp-p, pexp, ph, postbpp, postbqp, pp, pp/poly, ppad, ppspace, pr, pspace, pspace/poly, qam, qcma, qcma/qpoly, qip, qip(2), qip(3), qma, qma(2), qma/mpoly, qma/qpoly, qmip, qmip_cme, qmip_fe, qmip_le, qmip_ne, qp, qrg, qrg(1), qrg(2), qszk, r, re, rg, rg(1), rg(2), rg(3), rl, rp, s_2p, sbp, sbqp, sigma_2p, spp, subexp, szk, tc0, up, zpp

## Re-source report

2026-11-30 15:57 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 102 -> 125 (23 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 52): 35 -> 38 playable. Still missed (no source names them; add by hand if they belong): LINSPACE, DTIME(n log n), Π₂P, ATIME, coRP, SIZE(n²), P/log, NC1, BQNC, EQP, RP^NP, PromiseBPP, PromiseBQP, PromiseQMA.
- Precision on added answers: 10/10 members; tier questionable: LOGCFL, SL.
- Sources added to the plan: Category:Complexity classes.
- Cost: 7 calls, 32,555 tokens in, 48,393 out; 155 s wall (scope 9s, memory 47s, pipeline 66s, names 22s, precision 11s).

### Added, by tier

- **Null pointer exception** (3): AC, DSPACE, DTIME
- **Memory leak** (5): BPL, E, LOGCFL, NE, SL
- **Race condition** (8): ELEMENTARY, ACC0, DLOGTIME, ESPACE, NSPACE, NTIME, SC, TC
- **Heisenbug** (7): ⊕L/poly, 2-EXPTIME, DLIN, NLIN, PL, PolyL, CC

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (69): 1NAuxPDA, 2-EXP, AC^0[m], AC^1, ACC^0, AL, ALogTime, Almost-NP, Almost-P, AM ∩ coAM, AM[polylog], APSPACE, ASPACE, ATIME, AvgP, AW[P], AW[SAT], AW[*], BH, BPE, BPEE, BP·NP, BPP/log, BPP/rlog, BPP-OBDD, BPQP, BQNC, BQNP, BQP/log, BQP/mlog, BQP/qlog, BQP-OBDD, BQP_CTC, k-BWBP, C=L, C=P, CC^0, C_kP, coAM, coC=P, coMA, coModkP, coNE, coNEXP, coNL, coNP/poly, coNQP, coRP, coSL, coUP, Δ₂P, DET, DistNP, DP, DQC1, DQP, DynFO, EESPACE, EH, AuxPDA, AvBPP, BPP/mlog, BPSPACE, BPTIME, CNP, CZK, Dyn-TC0, EEXP, L/poly.
- Folded into an existing answer as an alias (1): EE -> EXP.
- Rejected to design/inbox-rejected/complexity-class.md: 2.
- Left for you in the Inbox: 14.

### 2026-12-01 03:10 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (2): DTISP, EEE.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/complexity-class.md: 0.
- Left for you in the Inbox: 12 (10 unsure, 0 titles to name, 2 clash with a tiered name).

### 2026-12-04 04:42 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): NQP (No source line names it, and the only evidence is a Wikipedia article on the Raku language, which is a namesake (NQP is Raku's 'Not Quite Perl' compiler). That article does not show a complexity class exists, and I can't confirm one from memory. Heisenbug is a plausible tier for an obscure Zoo-level class.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/complexity-class.md: 0.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:11 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (192): ⊕SAC^0, AvgE, CFL, CSL, DCFL, DisNP, NQP, AC^0[2], AM_EXP, BPEXP, BPP^NP, BQL, EQP, EXP/poly, FOLL, FPT, Few, FewEXP, FewL, FewP, FewUL, HVPZK, HVSZK, HeurBPP, HeurDTIME_δ, HeurNTIME_δ, IP[polylog], LFew, LH, LIN, LogSNP, LWPP, L^DET, LogFew, LogFewNL, MMSNP, ModkL, ModkP, ModPH, Mod_3P, Mod_5P, NAuxPDA, NC^0, NC^1, NC^2, NE/poly, NEE, NEEE, NEEXP, NEXPSPACE, NEXP^NP, NIPZK, NL/poly, NLINSPACE, NP ∩ coNP, NP/log, O_2P, P_CTC, P^NP, P^NP[k], P^NP[log], P^NP[log^2], P^QMA[log], P parallel NP, P parallel QMA, P-Sel, P/log, PCP, PZK, P^{#P[1]}, P^{FewP}, P^{QMA}, PromiseBPP, PromiseBQP, PromiseP, PromiseRP, PromiseUP, QAC0, QAC_f^0, QACC^0, QMA+, QMA(1), QMA(log), QMAM, QNC, QNC^0, QNC^0/qpoly, QNC^1, QNC_f^0, QPSPACE, REG, RNC, RNC^1, RP^NP, S_2E, SAC, SNP, SPARSE, Σ3P, TALLY, TC^1, TC^0/poly, TreeBQP, UL, UL/poly, UP_cc, W*[t], W[*], W[1], W[P], W[SAT], W[t], XNL, XP, ZPP^NP, ZQP, βP, β₂P, coAM_{EXP}, coCFL, coCZK, coC=L, coFewL, coFewP, coFewUL, coMA_E, coMIP, coNEE, coNEEE, coNEEXP, coNISZK, coNLIN, coNP/log, coPZK, coQMA, coQMIP, coQMIP_{ne}, coRBQP, coRL, coRNC, coRPE, coRP^NP, coRQP, coSAC^0, coSBP, coUL, coβ₂P, UE, US, k-EQBP, k-PBP, mNC^1, mNL, mNP, mP/poly, mTC^0, para-NL, Θ2P, Π2P, HeurBPTIME, HeurP, MA^cc, MIP^ns, ModL, NPI, PDQP, PrSPACE, QAC0[m], QPH, RQP, SE, UCFL, ZBQP, coNIQSZK, coQAM, coQCMA, coQIP[2], Π3P, coβP, C=AC0, PQP, StoqMA, XNLP, ZPTIME, para-L, SpanL, SpanP, BP H SPACE, MA POLYLOG, QPIP, R H SPACE, SKC.
- Folded into an existing answer as an alias (1): coIP -> IP.
- Rejected to design/inbox-rejected/complexity-class.md: 18.
- Left for you in the Inbox: 56 (53 unsure, 1 titles to name, 2 clash with a tiered name).

### 2026-12-07 13:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): EXPH, TOWER, coA_0PP, coMIP*, coNEXP^{NP}, Σ2P, frIP, para-NL[f(k) log n], coTALLY, coNP/one, coUAM, coUSBP, coUWAPP.
- Folded into an existing answer as an alias (9): coΣ2P -> Π2P, coΣ3P -> Π3P, coNP-complete -> coNP, coRE-complete -> coRE, NL-complete -> NL, NP-complete -> NP, P-complete -> P, PSPACE-complete -> PSPACE, RE-complete -> RE.
- Rejected to design/inbox-rejected/complexity-class.md: 2.
- Left for you in the Inbox: 42 (39 unsure, 1 titles to name, 2 clash with a tiered name).

### 2026-12-07 20:35 UTC (Sonnet; precision check 4/7; flagged (stayed in the Inbox): NP/1 (No source line or article names it, and I am unsure it is an established class name. It is probably an ad hoc instance of NP with advice.); AC^0/poly (No source line or article names it, and I am unsure it is a distinct standard class. Nonuniform AC0 is just AC0 with nonuniform circuits.); BH_2 (BH_2 is the second level of the Boolean hierarchy, which equals DP. It is an alias of DP, and nothing in the evidence shows it as a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (2): ⊕SAC^1, BNQP.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/complexity-class.md: 5.
- Left for you in the Inbox: 36 (33 unsure, 1 titles to name, 2 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:26 UTC (Sonnet; its 28 unsure to Opus, which answered 22; precision check 5/10, second sample 2/10; below 90%: every accepted line reviewed (5 more, 3 more flagged); flagged (stayed in the Inbox): MaxSNP (MaxSNP is a class of optimization problems (approximation), not decision problems; out of scope.); APX (APX is a class of optimization problems (approximable), not decision problems; the scope excludes non-decision classes, though it is on the Wikipedia category.); NP/1 (No evidence; NP/1 (one bit of advice) is not a standard named class I can confirm in the Zoo, so unsure it exists as such.); MAC^0 (No evidence, and I cannot confirm MAC^0 as a standard named class; not sure it exists.); PAC^0 (No evidence, and I cannot confirm PAC^0 as a standard complexity class name; not sure it exists.); CL#P (Not recognizable as a Complexity Zoo class; no evidence, unsure it exists. #P-style counting class anyway.); NP-equivalent (Listed on Wikipedia's Category:Complexity classes, but it is a descriptor for problems equivalent to NP-complete function problems, not a decision class with a resource bound.); GapAC0 (GapAC0 is a function (Gap) class, not a decision class; no evidence it is listed as a decision class.); GI (GI is the Graph Isomorphism problem (or its class GI-complete), an individual problem, not a class name.); ModP (ModP is not a recognized Zoo class (Mod_kP exists); likely a variant of Mod_kP and unverified.); MaxSNP_0 (MaxSNP0 is an optimization/approximation class, not a decision-problem class.); P-RLOCAL (A distributed-computing (LOCAL model) class, not a decision-problem class in the Zoo sense; unverified.); AC^0/poly (No evidence; nonuniform AC0 is already AC0/poly-ish and the name is unattested. Unsure it exists as a named class.); DiffAC⁰ (No source line; DiffAC⁰ is a differentiable/circuit-related notion I can't confirm as a Zoo class. Unsure it exists, so reject.); GI-complete (GI-complete is a set of problems complete for graph isomorphism, not a class defined by a resource bound or model; the class would be GI. Listed in the Wikipedia category, but it names completeness, not a class.); P-LOCAL (PLS/local-search classes are search (function) classes, not decision classes; 'P-LOCAL' is not a confirmed Zoo name and no source line supports it.))

- Accepted into their suggested tiers as (auto), no source names them (7): BH_2, BP·PP, FO, MaxNP, coCSL, APP, NP-intermediate.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/complexity-class.md: 3.
- Left for you in the Inbox: 26 (23 unsure, 0 proposed aliases, 1 titles to name, 2 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 6/8; flagged (stayed in the Inbox): NP/1 (No source; NP/1 (one bit of advice) is not clearly a standard named zoo class, and alias 'NP/one' is a variant. Unsure it exists.); AC^0/poly (No source; AC0/poly is just AC0 with polynomial advice, which equals nonuniform AC0 (unrestricted), so not a distinct standard named class; unsure it exists as a name.))

- Accepted into their suggested tiers as (auto), no source names them (4): BQP^A, NP^A, PSPACE^PSPACE, P^A.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/complexity-class.md: 0.
- Left for you in the Inbox: 26 (23 unsure, 0 proposed aliases, 1 titles to name, 2 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 23:00 UTC (Sonnet; its 23 unsure to Opus, which answered 23; precision check 7/10, second sample 9/10; flagged (stayed in the Inbox): statePSPACE (Memory-only suggestion with no source. I know of no standard class by this name, and it is probably a variant of the state-complexity or space-bounded names, so I reject it.); VNP (VNP is Valiant's algebraic complexity class, defined over polynomial families rather than as a class of decision problems. It is not a decision class under the scope spec, and it is a close analogue of the excluded counting/function classes.); AEXP(poly) (Memory-only suggestion with no source. It is likely a variant of AEXPpoly, an alternating exponential-time class with polynomial alternations. I am not sure this is a standard named class, so I reject it.); SO(Horn) (Second-order Horn logic is just a descriptive-complexity characterization of P, so it is an alias of P rather than a new class.))

- Accepted into their suggested tiers as (auto), no source names them (66): APX, NP/1, XL, 2-EXPSPACE, 3-EXPTIME, ACKERMANN, AM^cc, APEPP, A[1], BP(NP_R^0), BPLD, BPP^cc, CBPL, CLP, CLS, CNL, CSPACE, CUL, DMRC, DynAC0, DynCQ, DynProp, DynQF, EOPL, FO(DTC), FO(LFP), FO(PFP), FO(TC), LCP, LD, MIP^co, MRC, M[1], NLD, NP^cc, NP_R, PH^cc, PLC, PPA-k, PP^cc, PSPACE^cc, PWPP, PreciseQMA, QCPH, SO, SO(Krom), SOPL, UEOPL, UPP^cc, VBP, VF, VP, W[2], XALP, avgUnitaryBQP, coNP^cc, para-NP, stateBQP, stateQIP, stateQMA, unitaryBQP, unitaryPSPACE, unitaryQIP, Choiceless Logarithmic Space, HO, NONELEMENTARY.
- Folded into an existing answer as an alias (2): AC^0/poly -> AC0, Polynomial hierarchy (PH) -> PH.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/complexity-class.md: 7.
- Left for you in the Inbox: 27 (23 unsure, 0 proposed aliases, 2 titles to name, 2 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/complexity-class.md: 17.
- Left for you in the Inbox: 10 (6 unsure, 0 proposed aliases, 2 titles to name, 2 clash with a tiered name, 0 the matcher can't key: none).

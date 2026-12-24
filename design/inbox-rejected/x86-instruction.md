# Rejected from the x86-instruction Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Floating-point subtract dst <- dst (suggested: race) — Description fragment, not a mnemonic.

## 2026-12-07

- FUCOMxx | A.84 FUCOMxx (suggested: race) — Wildcard pattern covering FUCOM/FUCOMP/FUCOMPP, not a single mnemonic.

## 2026-12-18

- SVTS | A.250 SVTS (suggested: heisenbug) — Cyrix-only instruction, not listed in Intel's SDM; out of scope.
- UMOV | A.258 UMOV (suggested: heisenbug) — Undocumented ICE instruction, not listed in Intel's SDM; out of scope.
- XBTS | A.267 XBTS (suggested: heisenbug) — Removed early-386 instruction, absent from Intel's SDM; out of scope.
- IBTS | A.93 IBTS (suggested: heisenbug) — Removed early-386 instruction, absent from Intel's SDM; out of scope.
- PREFETCHI Instruction prefetch (suggested: heisenbug) — Feature name plus description; mnemonics are PREFETCHIT0/PREFETCHIT1.
- REP MONTMUL2 (suggested: heisenbug) — Zhaoxin-specific instruction, not listed in Intel's SDM; out of scope.
- REP XRNG2 (suggested: heisenbug) — VIA/Zhaoxin-specific instruction, not listed in Intel's SDM; out of scope.

## 2026-12-23

- BLCFILL (suggested: heisenbug) — Real AMD TBM instruction, but not listed in Intel's SDM
- CLGI (suggested: heisenbug) — Real AMD SVM instruction, but not listed in Intel's SDM
- EXTRQ (suggested: race) — Real AMD SSE4a instruction, but not listed in Intel's SDM
- INSERTQ (suggested: race) — Real AMD SSE4a instruction, but not listed in Intel's SDM
- INVLPGA (suggested: heisenbug) — Real AMD SVM instruction, but not listed in Intel's SDM
- MONTMUL (suggested: heisenbug) — Real VIA PadLock instruction, but not listed in Intel's SDM
- MOVNTSS (suggested: heisenbug) — Real AMD SSE4a instruction, but not listed in Intel's SDM
- PAVEB (suggested: race) — Real Cyrix EMMI instruction, but not listed in Intel's SDM
- PDISTIB (suggested: heisenbug) — Real Cyrix EMMI instruction, but not listed in Intel's SDM
- PVALIDATE (suggested: race) — Real AMD SEV-SNP instruction, but not listed in Intel's SDM
- RDSHR (suggested: heisenbug) — Real Cyrix instruction, but not listed in Intel's SDM
- RMPADJUST (suggested: race) — Real AMD SEV-SNP instruction, but not listed in Intel's SDM
- RSDC (suggested: heisenbug) — Real Cyrix instruction, but not listed in Intel's SDM
- SKINIT (suggested: race) — Real AMD SVM instruction, but not listed in Intel's SDM
- SMINT (suggested: heisenbug) — Real Cyrix instruction, but not listed in Intel's SDM
- STGI (suggested: race) — Real AMD SVM instruction, but not listed in Intel's SDM
- SVDC (suggested: heisenbug) — Real Cyrix instruction, but not listed in Intel's SDM
- VFMADDPS (suggested: leak) — Real AMD FMA4 instruction, but not listed in Intel's SDM
- VMMCALL (suggested: heisenbug) — Real AMD SVM instruction, but not listed in Intel's SDM
- VMRUN (suggested: race) — Real AMD SVM instruction, but not listed in Intel's SDM
- VMSAVE (suggested: race) — Real AMD SVM instruction, but not listed in Intel's SDM
- VPCMOV (suggested: heisenbug) — Real AMD XOP instruction, but not listed in Intel's SDM
- CL1INVMB (suggested: heisenbug) — Undocumented instruction, not listed in Intel's SDM
- CLMUL (suggested: leak) — Name of an instruction set, not a mnemonic (PCLMULQDQ is).
- LOADALLD (suggested: heisenbug) — Undocumented 386 LOADALL, not listed in Intel's SDM
- MWAITX (suggested: heisenbug) — Real AMD instruction, but not listed in Intel's SDM
- NOTRACK (suggested: leak) — CET prefix (3EH) on indirect branches; no SDM instruction entry, unlike LOCK/REP.

## 2026-12-24, taken out of play by accepted-audit.py

- CAPABILITIES | GETSEC[CAPABILITIES] — Section heading or feature name, not an instruction mnemonic
- UD — SDM heading grouping UD0, UD1, UD2; not a mnemonic itself

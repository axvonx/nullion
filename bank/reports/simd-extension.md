# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: SIMD, vector, instruction.

## simd-extension

5 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SSE4A ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AVX10.2 ⚠ no evidence | 0 | 2 | 1 | 0.00 | race | judge | race | — |
| I8MM ⚠ no evidence | 0 | 0 | 1 | 0.00 | heisenbug | judge | heisenbug | — |
| F16C ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AVX512-BMM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: 3dnow!, altivec, avx, avx-512, avx-ifma, avx-ne-convert, avx-vnni, avx-vnni-int16, avx-vnni-int8, avx10, avx2, avx512-4fmaps, avx512-4vnniw, avx512bf16, avx512bitalg, avx512bw, avx512cd, avx512dq, avx512er, avx512f, avx512fp16, avx512ifma, avx512pf, avx512vbmi, avx512vbmi2, avx512vl, avx512vnni, avx512vp2intersect, avx512vpopcntdq, extended mmx, helium, hvx, lasx, lsx, mdmx, mmi, mmx, msa, neon, rvv, sse, sse2, sse3, sse4.1, sse4.2, sse5, ssse3, sve, sve2, vis, vsx, vxe, xop, xtheadvector

## Pipeline report

Generated 2026-11-29 02:19 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: `npm run bank:index` exited 1: ns-Traub" already appears at bank/data-graphics-algorithms/numerical-root-finding-method.md:11
 ❯ enforce src/core/enforce.ts:3:20
      1| /** Invariant check. A violation is a bug: throw loudly, never limp on…
      2| export function enforce(cond: unknown, msg: stri**

Needs a human look:
- scripts/bank/plans/simd-extension.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 3, pass B kept 2 of 1606 harvested lines |
| answer count | PASS | 54 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 3 Works on my machine in the file; approval needs exactly 1 and at least 1: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 4 | 4 |
| Race condition | 15 | 15 |
| Heisenbug | 19 | 19 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## simd-extension
_Name a SIMD extension_

Works on my machine:
- [ ] other: 

Bit Flip:
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 18 |
| filter | done | 120 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | failed | 1 |
| obvious | pending |  |
| recall | pending |  |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

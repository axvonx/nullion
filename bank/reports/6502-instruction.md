# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: 6502, 65C02, assembly, opcode, mnemonic.

## 6502-instruction

84 candidates; 41 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| BIT ⚠ counts said off-by-one | 26 | 10 | 108 | 1.00 | race | judge (override) | race | — |
| AND ⚠ counts said off-by-one | 126 | 4516 | 6520 | 1.00 | leak | judge (override) | leak | — |
| WAI ⚠ counts said off-by-one | 12 | 9 | 412 | 0.98 | race | judge (override) | race | — |
| LAS ⚠ counts said npe | 7 | 20 | 7 | 0.74 | heisenbug | judge (override) | heisenbug | — |
| JAM | 0 | 3 | 20 | 0.49 | womm | pin | heisenbug | — |
| TAS ⚠ counts said leak | 0 | 4 | 10 | 0.47 | heisenbug | judge (override) | heisenbug | — |
| INC | 1 | 4 | 0 | 0.32 | off-by-one | judge | off-by-one | — |
| LDA | 0 | 1 | 7 | 0.29 | off-by-one | judge | off-by-one | — |
| PHP | 0 | 2 | 2 | 0.28 | npe | judge | npe | — |
| CLI | 0 | 1 | 5 | 0.27 | race | judge | race | — |
| BCS ⚠ counts said race | 1 | 0 | 11 | 0.27 | npe | judge (override) | npe | — |
| PHY | 4 | 0 | 4 | 0.26 | heisenbug | judge | heisenbug | — |
| SBC | 0 | 2 | 1 | 0.24 | npe | judge | npe | — |
| STA | 0 | 2 | 1 | 0.24 | off-by-one | judge | off-by-one | — |
| SLO | 0 | 1 | 3 | 0.23 | heisenbug | judge | heisenbug | — |
| TXS | 7 | 0 | 1 | 0.22 | leak | judge | leak | — |
| SEC ⚠ counts said heisenbug | 0 | 0 | 11 | 0.21 | npe | judge (override) | npe | — |
| SRE | 0 | 1 | 2 | 0.21 | heisenbug | judge | heisenbug | — |
| RTS | 1 | 0 | 4 | 0.19 | npe | judge | npe | — |
| ISC | 0 | 1 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| ASL | 1 | 0 | 3 | 0.17 | leak | judge | leak | — |
| PLA | 0 | 0 | 6 | 0.17 | npe | judge | npe | — |
| TAX | 0 | 0 | 6 | 0.17 | leak | judge | leak | — |
| SHA | 0 | 0 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| DEY | 2 | 0 | 1 | 0.14 | off-by-one | judge | off-by-one | — |
| BMI | 0 | 0 | 3 | 0.12 | npe | judge | npe | — |
| SAX | 0 | 0 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| DEC | 0 | 0 | 3 | 0.12 | off-by-one | judge | off-by-one | — |
| DEX | 0 | 0 | 3 | 0.12 | off-by-one | judge | off-by-one | — |
| SEI | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| TAY | 0 | 1 | 0 | 0.12 | leak | judge | leak | — |
| NOP | 1 | 0 | 1 | 0.11 | off-by-one | judge | off-by-one | — |
| ADC | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| ANC | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| JMP | 2 | 0 | 0 | 0.09 | off-by-one | judge | off-by-one | — |
| BCC | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| CMP | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| LSR | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| PLP | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| RTI | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| ARR | 0 | 0 | 1 | 0.06 | bitflip | pin | heisenbug | — |
| SHY | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| LAX | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| BRA | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| STP | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| INY | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| PLY | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| LDX | 1 | 0 | 0 | 0.05 | off-by-one | judge | off-by-one | — |
| STX | 1 | 0 | 0 | 0.05 | off-by-one | judge | off-by-one | — |
| TSB | 1 | 0 | 0 | 0.05 | race | judge | race | — |
| BEQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BNE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BPL ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BRK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BVC ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| BVS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CLC ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CLD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CLV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CPX ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CPY ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| EOR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| INX ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| JSR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LDY ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| PHA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ROL ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ROR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| STY ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| TSX ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ALR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DCP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RLA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RRA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XAA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ORA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TXA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TYA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PHX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PLX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): BCS (counts said race, now npe), BIT (counts said off-by-one, now race), SEC (counts said heisenbug, now npe), TAS (counts said leak, now heisenbug), LAS (counts said npe, now heisenbug), WAI (counts said off-by-one, now race), AND (counts said off-by-one, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 23:52 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/6502-instruction.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: ARR passes, but its story is thin flag trivia. XAA's chip-and-temperature-dependent result is a stronger oddity that is just as rare, and ROR's absence from early 6502s is the best-known story but is a less rare answer. The owner should decide whether to keep ARR or switch to XAA.
- Bit Flip / Works on my machine are PRELIMINARY (ARR; JAM): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/6502-instruction.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 84, pass B kept 84 of 290 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 82/87 (94%); 0 Inbox-only, 5 added to the Inbox; misses: SBX, BBR, BBS, RMB, SMB (design/recall/6502-instruction-probe.md) |
| link coverage | WARN | 1/84 answers have an article (1 found now) (1%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 84 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | arm-instruction: 15/84 (18%) already score there, e.g. nop, adc, beq, bne, cmp; x86-instruction: 13/84 (15%) already score there, e.g. jmp, nop, dec, inc, adc |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 14 | 14 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 21 | 21 |
| Memory leak | 14 | 14 |
| Race condition | 11 | 11 |
| Heisenbug | 22 | 22 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 5.

Source gaps (report only, adopting a source is the owner's call): 5 listed answers the bank lacks; 19 proposed sources exist (design/source-audit/6502-instruction.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: ARR**: oddity: ARR derives carry from bit 6 and overflow from bit 6 XOR bit 5 of its result, and it has its own odd decimal-mode behaviour, which makes it one of the hardest undocumented opcodes to emulate correctly.
- **Works on my machine: JAM** (joke): Typing JAM signals knowing that the undocumented halt opcodes freeze the 6502 until reset, a deliberately funny name for a CPU that jams.

Contenders:

- Bit Flip: XAA: oddity: XAA's result depends on an unstable 'magic constant' that varies between individual chips and even with temperature, so the same code can give different answers on different machines.
- Bit Flip: ROR: first: ROR was missing from the earliest 6502 chips: parts shipped before about June 1976 lack a working ROR, and it was left out of the first documentation.
- Works on my machine: LAX: Typing LAX shows you know the combined LDA/TAX undocumented opcode, but many retro programmers reach for it sincerely, so it may fail the sincere-for-nobody test.
- Works on my machine: XAA: Typing XAA shows you know its unstable magic-constant behaviour, but its reputation is less nameable than JAM's and it is more obscure than clever.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## 6502-instruction
_Name a 6502 instruction_

Works on my machine:
- [ ] LAX
- [ ] XAA
- [ ] TAS
- [ ] JAM
- [ ] other: 

Bit Flip:
- [ ] ARR
- [ ] TRB
- [ ] ANC
- [ ] TAS
- [ ] LAS
- [ ] SHY
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 27 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 32 |
| aliases | done | 23 |
| recall | done | 55 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): SBX, BBR, BBS, RMB, SMB.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/6502-instruction.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

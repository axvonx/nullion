# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ELF, section.

## elf-section

16 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| .text | 71 | 31 | 581 | 1.00 | off-by-one | counts | off-by-one | — |
| .data | 226 | 467 | 2033 | 1.00 | off-by-one | counts | off-by-one | — |
| .dynamic | 34 | 99 | 644 | 0.98 | off-by-one | counts | off-by-one | — |
| .BTF | 48 | 0 | 0 | 0.20 | womm | pin | heisenbug | — |
| .bss | 2 | 0 | 6 | 0.18 | off-by-one | judge | off-by-one | — |
| .BTF_ids | 8 | 0 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| .debug_info | 5 | 0 | 0 | 0.09 | womm | pin | leak | — |
| .rodata | 3 | 0 | 0 | 0.07 | womm | pin | off-by-one | — |
| .stack_sizes | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| .init.data | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| .llvm_stackmaps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .llvm.call-graph-profile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .llvm_faultmaps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .ARM.attributes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| .deplibs | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| .linker-options ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## elf-section
_Name an ELF section_

Works on my machine:
- [ ] .BTF
- [ ] .debug_info
- [ ] .rodata
- [ ] .dynamic
- [ ] other: 

Bit Flip:
- [ ] .BTF
- [ ] .debug_info
- [ ] .dynamic
- [ ] .llvm_faultmaps
- [ ] .deplibs
- [ ] .BTF_ids
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 9 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 8 |
| obvious | done | 6 |
| recall | failed | 23 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## elf-section
_Name an ELF section_

Works on my machine:
- [ ] .BTF
- [ ] .debug_info
- [ ] .rodata
- [ ] .dynamic
- [ ] other: 

Bit Flip:
- [ ] .BTF
- [ ] .debug_info
- [ ] .dynamic
- [ ] .llvm_faultmaps
- [ ] .deplibs
- [ ] .BTF_ids
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 9 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 8 |
| obvious | done | 6 |
| recall | failed | 0 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:36 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine PINNED BY AN LLM (.deplibs; .BTF, .debug_info, .rodata): the owner vets them
- scripts/bank/obvious-draft/elf-section.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 7, pass B kept 15 of 360 harvested lines |
| obvious coverage | PASS | 5/5 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/elf-section-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 35/72 answers have a verified link (49%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 72 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 15 | 15 |
| Race condition | 16 | 16 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## elf-section
_Name an ELF section_

Works on my machine:
- [ ] .BTF
- [ ] .debug_info
- [ ] .rodata
- [ ] .dynamic
- [ ] other: 

Bit Flip:
- [ ] .BTF
- [ ] .debug_info
- [ ] .dynamic
- [ ] .llvm_faultmaps
- [ ] .deplibs
- [ ] .BTF_ids
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 9 |
| filter | done | 33 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 8 |
| obvious | done | 6 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 16 |
| precision | done | 13 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:26 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): .SUNW_ancillary, .SUNW_cap, .note, .SUNW_symsort, .SUNW_syminfo, .conflict, .data1, .debug, .gptab, .lbss, .ldata, .line, .lit8, .lrodata, .preinit_array, .rodata1, .sbss, .sdata, .symtab_shndx.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/elf-section.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:16 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): .SUNW_bss, .SUNW_capchain, .SUNW_capinfo, .SUNW_ctf, .SUNW_dynsymnsort, .SUNW_dynsymsort, .SUNW_dyntlssort, .SUNW_ldynsym, .SUNW_move, .SUNW_symtabnsort, .SUNW_symtabsort, .SUNW_symtlssort.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/elf-section.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:57 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): SUNW_ancillary_strtab, SUNW_heap, SUNW_phname, SUNW_reloc, SUNW_version.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elf-section.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:24 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (44): .ARM.exidx, .ARM.extab, .altinstr_replacement, .altinstructions, .data.rel.ro, .debug_line_str, .debug_loc, .debug_loclists, .debug_macro, .debug_pubnames, .debug_rnglists, .debug_str_offsets, .debug_types, .exit.text, .gdb_index, .gnu.attributes, .gnu.conflict, .gnu.liblist, .gnu.warning, .group, .head.text, .igot.plt, .iplt, .jcr, .llvm_addrsig, .note.package, .orc_unwind, .plt.sec, .rel.text, .rela.data, .rela.eh_frame, .riscv.attributes, .smp_locks, .stabstr, .stack, .static_call_sites, .tdata1, .text.startup, .text.unlikely, __bug_table, __kcrctab, __ksymtab_gpl, __mcount_loc, __versions.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elf-section.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:34 UTC (Sonnet; its 25 unsure to Opus, which answered 22; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (67): .gnu.version_d, .AMDGPU.config, .BTF.ext, .IA_64.unwind, .MIPS.abiflags, .MIPS.options, .PPC.EMB.apuinfo, .SUNW_signature, .ccmram, .data.rel.ro.local, .debug_gdb_scripts, .dram0.data, .eeprom, .flash.rodata, .fuse, .gnu.build.attributes, .gnu.lto_.opts, .gnu.prelink_undo, .gnu_debugdata, .go.buildinfo, .gopclntab, .gosymtab, .hipFatBinSegment, .hip_fatbin, .iram0.text, .isr_vector, .itablink, .maps, .noinit, .noptrbss, .noptrdata, .note.android.ident, .note.dlopen, .note.gnu.gold-version, .note.go.buildid, .note.netbsd.ident, .note.openbsd.ident, .nv.constant0, .nv.global, .nv.info, .nv.shared, .nvFatBinSegment, .nv_fatbin, .opd, .progmem.data, .sframe, .struct_ops, .text.hot, .toc, .typelink, .vectors, __libc_atexit, __libc_freeres_ptrs, __llvm_covmap, __llvm_prf_cnts, __llvm_prf_data, __llvm_prf_names, __patchable_function_entries, __sancov_guards, asan_globals, cgroup_skb/ingress, kprobe, license, sk_msg, tracepoint, xdp, xray_instr_map.
- Folded into an existing answer as an alias (1): .gnu.linkonce.t -> .gnu.linkonce.this_module.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elf-section.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): .reginfo.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/elf-section.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

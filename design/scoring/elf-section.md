# Scoring: elf-section (Name an ELF section)

70 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 16 (23%) | 16 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 52 (74%) | 52 | 0 |

Same tier as today: 70/70 (100%).

## Off-by-one (2)

.data 4.3 [0c 179q 0f 0s 0p], .text 4.2 [0c 32316q 0f 0s 0p]

## Null pointer exception (16)

.bss 4.0 [0c 0q 0f 0s 15p], .rodata 3.4 [0c 0q 1f 0s 17p], .symtab 3.4 [704c 225q 0f 0s 1p], .init 2.8 [0c 2509q 1f 0s 0p], .dynamic 2.7 [0c 27407q 1f 0s 0p], .got 2.5 [0c 0q 0f 0s 0p], .plt 2.4 [0c 0q 0f 0s 0p], .debug_info 2.4 [0c 0q 0f 0s 1p], .hash 2.4 [0c 24323q 3f 0s 0p], .strtab 2.3 [0c 33q 0f 0s 1p], .interp 2.2 [0c 0q 0f 0s 4p], .dynstr 2.1 [0c 0q 3f 0s 2p], .fini 2.1 [0c 0q 0f 0s 0p], .comment 2.1 [0c 6430q 1f 0s 0p], .dynsym 2.0 [0c 0q 0f 0s 0p], .got.plt 2.0 [0c 0q 0f 0s 1p]

## Memory leak (0)



## Race condition (0)



## Heisenbug (52)

.rel.dyn 1.9 [0c 0q 0f 0s 0p], .dtors 1.9 [0c 0q 0f 0s 0p], .rela.text 1.9 [0c 0q 0f 0s 0p], .rela.plt 1.8 [0c 0q 0f 0s 1p], .rela.dyn 1.8 [0c 0q 0f 0s 1p], .init_array 1.8 [0c 0q 0f 0s 4p], .init.text 1.8 [0c 0q 0f 0s 0p], .shstrtab 1.8 [0c 0q 0f 0s 0p], .ctors 1.8 [0c 0q 0f 0s 0p], .init.data 1.7 [0c 0q 0f 0s 0p], .fini_array 1.6 [0c 0q 0f 0s 0p], .tdata 1.6 [0c 0q 0f 0s 0p], .rel.plt 1.6 [0c 0q 0f 0s 0p], .debug_str 1.5 [0c 0q 0f 0s 0p], .eh_frame 1.4 [0c 0q 0f 0s 0p], __ksymtab 1.4 [0c 0q 0f 0s 1p], .plt.got 1.3 [0c 0q 0f 0s 0p], .debug_line 1.3 [0c 0q 0f 0s 0p], .note.Linux 1.3 [0c 0q 0f 0s 0p], .gnu.hash 1.2 [0c 0q 0f 0s 0p], .tbss 1.2 [0c 0q 0f 0s 0p], .stab 1.1 [0c 0q 0f 0s 0p], .note.gnu.build-id 1.1 [0c 0q 0f 0s 0p], __ex_table 1.1 [0c 0q 0f 0s 0p], .debug_frame 1.1 [0c 0q 0f 0s 0p], .gcc_except_table 1.1 [0c 0q 0f 0s 0p], .deplibs 1.1 [0c 0q 0f 0s 0p], .gnu.version 1.0 [0c 0q 0f 0s 0p], .data..percpu 0.9 [0c 0q 0f 0s 0p], .eh_frame_hdr 0.9 [0c 0q 0f 0s 1p], .modinfo 0.9 [0c 0q 0f 0s 0p], .debug_abbrev 0.9 [0c 0q 0f 0s 0p], .debug_ranges 0.9 [0c 0q 0f 0s 0p], __param 0.8 [0c 0q 0f 0s 0p], .BTF 0.8 [0c 0q 0f 0s 0p], .debug_aranges 0.8 [0c 0q 0f 0s 0p], .rodata.str1.1 0.8 [0c 0q 0f 0s 0p], .gnu.version_r 0.7 [0c 0q 0f 0s 0p], .note.gnu.property 0.7 [0c 0q 0f 0s 0p], .note.ABI-tag 0.7 [0c 0q 0f 0s 0p], .gnu_debuglink 0.6 [0c 0q 0f 0s 0p], .ARM.attributes 0.6 [0c 0q 0f 0s 0p], .linker-options 0.6 [0c 0q 0f 0s 0p], .stack_sizes 0.6 [0c 0q 0f 0s 0p], .BTF_ids 0.5 [0c 0q 0f 0s 0p], .llvm.call-graph-profile 0.4 [0c 0q 0f 0s 0p], .gnu_debugaltlink 0.3 [0c 0q 0f 0s 0p], .llvm_stackmaps 0.3 [0c 0q 0f 0s 0p], .gnu.linkonce.this_module 0.3 [0c 0q 0f 0s 0p], .stapsdt.base 0.2 [0c 0q 0f 0s 0p], .llvm_faultmaps 0.2 [0c 0q 0f 0s 0p], .note.stapsdt 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

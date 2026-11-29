# Scoring: elf-section (Name an ELF section)

71 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 16 (23%) | 16 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 0 (0%) | 0 | 0 |
| heisenbug | 52 (73%) | 52 | 0 |

Same tier as today: 71/71 (100%).

## Off-by-one (2)

.data 4.3 [0c 179q 0f 0s], .text 4.2 [0c 32316q 0f 0s]

## Null pointer exception (16)

.bss 4.0 [0c 0q 0f 0s], .rodata 3.4 [0c 0q 1f 0s], .symtab 3.4 [704c 225q 0f 0s], .init 2.8 [0c 2509q 1f 0s], .dynamic 2.7 [0c 27407q 1f 0s], .got 2.5 [0c 0q 0f 0s], .plt 2.4 [0c 0q 0f 0s], .debug_info 2.4 [0c 0q 0f 0s], .hash 2.4 [0c 24323q 3f 0s], .strtab 2.3 [0c 33q 0f 0s], .interp 2.2 [0c 0q 0f 0s], .dynstr 2.1 [0c 0q 3f 0s], .fini 2.1 [0c 0q 0f 0s], .comment 2.1 [0c 6430q 1f 0s], .dynsym 2.0 [0c 0q 0f 0s], .got.plt 2.0 [0c 0q 0f 0s]

## Memory leak (1)

__param 0.8 [0c 22841q 0f 0s]

## Race condition (0)



## Heisenbug (52)

.rel.dyn 1.9 [0c 0q 0f 0s], .dtors 1.9 [0c 0q 0f 0s], .rela.text 1.9 [0c 0q 0f 0s], .rela.plt 1.8 [0c 0q 0f 0s], .rela.dyn 1.8 [0c 0q 0f 0s], .init_array 1.8 [0c 0q 0f 0s], .init.text 1.8 [0c 0q 0f 0s], .shstrtab 1.8 [0c 0q 0f 0s], .ctors 1.8 [0c 0q 0f 0s], .init.data 1.7 [0c 0q 0f 0s], .fini_array 1.6 [0c 0q 0f 0s], .tdata 1.6 [0c 0q 0f 0s], .rel.plt 1.6 [0c 0q 0f 0s], .debug_str 1.5 [0c 0q 0f 0s], .eh_frame 1.4 [0c 0q 0f 0s], __ksymtab 1.4 [0c 0q 0f 0s], .plt.got 1.3 [0c 0q 0f 0s], .debug_line 1.3 [0c 0q 0f 0s], .note.Linux 1.3 [0c 0q 0f 0s], .note.GNU-stack 1.3 [0c 0q 0f 0s], .gnu.hash 1.2 [0c 0q 0f 0s], .tbss 1.2 [0c 0q 0f 0s], .stab 1.1 [0c 0q 0f 0s], .note.gnu.build-id 1.1 [0c 0q 0f 0s], __ex_table 1.1 [0c 0q 0f 0s], .debug_frame 1.1 [0c 0q 0f 0s], .gcc_except_table 1.1 [0c 0q 0f 0s], .gnu.version 1.0 [0c 0q 0f 0s], .data..percpu 0.9 [0c 0q 0f 0s], .eh_frame_hdr 0.9 [0c 0q 0f 0s], .modinfo 0.9 [0c 0q 0f 0s], .debug_abbrev 0.9 [0c 0q 0f 0s], .debug_ranges 0.9 [0c 0q 0f 0s], .BTF 0.8 [0c 0q 0f 0s], .debug_aranges 0.8 [0c 0q 0f 0s], .rodata.str1.1 0.8 [0c 0q 0f 0s], .gnu.version_r 0.7 [0c 0q 0f 0s], .note.gnu.property 0.7 [0c 0q 0f 0s], .note.ABI-tag 0.7 [0c 0q 0f 0s], .gnu_debuglink 0.6 [0c 0q 0f 0s], .ARM.attributes 0.6 [0c 0q 0f 0s], .linker-options 0.6 [0c 0q 0f 0s], .stack_sizes 0.6 [0c 0q 0f 0s], .tm_clone_table 0.5 [0c 0q 0f 0s], .BTF_ids 0.5 [0c 0q 0f 0s], .llvm.call-graph-profile 0.4 [0c 0q 0f 0s], .gnu_debugaltlink 0.3 [0c 0q 0f 0s], .llvm_stackmaps 0.3 [0c 0q 0f 0s], .gnu.linkonce.this_module 0.3 [0c 0q 0f 0s], .stapsdt.base 0.2 [0c 0q 0f 0s], .llvm_faultmaps 0.2 [0c 0q 0f 0s], .note.stapsdt 0.2 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]

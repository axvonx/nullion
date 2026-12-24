# Scoring: elf-section (Name an ELF section)

217 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 22 (10%) | 17 | 0 |
| leak | 11 (5%) | 21 | 0 |
| race | 0 (0%) | 52 | 0 |
| heisenbug | 182 (84%) | 125 | 0 |

Same tier as today: 140/217 (65%).

## Off-by-one (2)

.data 4.3 [0c 179q 0f 0s 0p], .text 4.2 [0c 32316q 0f 0s 0p]

## Null pointer exception (22)

.bss 4.0 [0c 0q 0f 0s 15p], .rodata 3.4 [0c 0q 1f 0s 17p], .symtab 3.4 [704c 225q 0f 0s 1p], .stack 2.8 [0c 11101q 0f 0s 0p], .init 2.8 [0c 2509q 1f 0s 0p], .dynamic 2.7 [0c 27407q 1f 0s 0p], .debug 2.6 [0c 53409q 0f 0s 0p], .got 2.5 [0c 0q 0f 0s 0p], .plt 2.4 [0c 0q 0f 0s 0p], .debug_info 2.4 [0c 0q 0f 0s 1p], .hash 2.4 [0c 24323q 3f 0s 0p], .strtab 2.3 [0c 33q 0f 0s 1p], .note 2.3 [0c 0q 4f 0s 0p], .interp 2.2 [0c 0q 0f 0s 4p], .sdata 2.2 [0c 15q 0f 0s 0p], .dynstr 2.1 [0c 0q 3f 0s 2p], .sbss 2.1 [0c 0q 0f 0s 0p], .fini 2.1 [0c 0q 0f 0s 0p], .comment 2.1 [0c 6430q 1f 0s 0p], .dynsym 2.0 [0c 0q 0f 0s 0p], .got.plt 2.0 [0c 0q 0f 0s 1p], .isr_vector 2.0 [0c 0q 0f 0s 0p]

## Memory leak (11)

.vectors 1.9 [0c 35291q 0f 0s 0p], .maps 1.6 [0c 9525q 2f 0s 0p], .group 1.3 [0c 1258q 0f 0s 0p], __versions 1.2 [0c 7052q 1f 0s 0p], .line 1.1 [0c 6290q 1f 0s 0p], .eeprom 0.8 [0c 354q 0f 0s 0p], tracepoint 0.8 [0c 35q 0f 0s 0p], .sframe 0.7 [0c 81q 0f 0s 7p], .fuse 0.6 [0c 1117q 0f 0s 0p], .conflict 0.5 [0c 1656q 6f 0s 0p], kprobe 0.3 [0c 89q 0f 0s 0p]

## Race condition (0)



## Heisenbug (182)

.rel.text 2.0 [0c 0q 0f 0s 0p], .rel.dyn 1.9 [0c 0q 0f 0s 0p], .dtors 1.9 [0c 0q 0f 0s 0p], .rela.text 1.9 [0c 0q 0f 0s 0p], .rela.plt 1.8 [0c 0q 0f 0s 1p], .rela.dyn 1.8 [0c 0q 0f 0s 1p], .init_array 1.8 [0c 0q 0f 0s 4p], .init.text 1.8 [0c 0q 0f 0s 0p], .shstrtab 1.8 [0c 0q 0f 0s 0p], .ctors 1.8 [0c 0q 0f 0s 0p], .init.data 1.7 [0c 0q 0f 0s 0p], .rela.data 1.6 [0c 0q 0f 0s 0p], .fini_array 1.6 [0c 0q 0f 0s 0p], .tdata 1.6 [0c 0q 0f 0s 0p], .rel.plt 1.6 [0c 0q 0f 0s 0p], .data.rel.ro 1.5 [0c 0q 0f 0s 2p], .iplt 1.5 [0c 0q 0f 0s 0p], .lbss 1.5 [0c 0q 0f 0s 0p], .debug_str 1.5 [0c 0q 0f 0s 0p], license 1.5 [0c 0q 1f 0s 0p], .itablink 1.4 [0c 0q 0f 0s 0p], .eh_frame 1.4 [0c 0q 0f 0s 0p], __ksymtab 1.4 [0c 0q 0f 0s 1p], .ldata 1.4 [0c 0q 0f 0s 0p], .noinit 1.3 [0c 0q 0f 0s 0p], .data1 1.3 [0c 0q 0f 0s 0p], .plt.got 1.3 [0c 0q 0f 0s 0p], .debug_line 1.3 [0c 0q 0f 0s 0p], .note.Linux 1.3 [0c 0q 0f 0s 0p], .igot.plt 1.2 [0c 0q 0f 0s 0p], .gnu.hash 1.2 [0c 0q 0f 0s 0p], .text.startup 1.2 [0c 0q 0f 0s 0p], .tbss 1.2 [0c 0q 0f 0s 0p], .lrodata 1.2 [0c 0q 0f 0s 0p], .stab 1.1 [0c 0q 0f 0s 0p], .preinit_array 1.1 [0c 0q 0f 0s 0p], __ksymtab_gpl 1.1 [0c 0q 0f 0s 0p], .flash.rodata 1.1 [0c 0q 0f 0s 0p], .note.gnu.build-id 1.1 [0c 0q 0f 0s 0p], __ex_table 1.1 [0c 0q 0f 0s 0p], .debug_frame 1.1 [0c 0q 0f 0s 0p], .text.unlikely 1.1 [0c 0q 0f 0s 0p], .gcc_except_table 1.1 [0c 0q 0f 0s 0p], .deplibs 1.1 [0c 0q 0f 0s 0p], .gptab 1.0 [0c 0q 0f 0s 0p], .text.hot 1.0 [0c 0q 0f 0s 0p], .gnu.version 1.0 [0c 0q 0f 0s 0p], .gopclntab 1.0 [0c 0q 0f 0s 0p], .toc 0.9 [0c 0q 0f 0s 0p], .debug_loc 0.9 [0c 0q 0f 0s 0p], .debug_types 0.9 [0c 0q 0f 0s 0p], .tdata1 0.9 [0c 0q 0f 0s 0p], .data..percpu 0.9 [0c 0q 0f 0s 0p], .exit.text 0.9 [0c 0q 0f 0s 0p], .plt.sec 0.9 [0c 0q 0f 0s 0p], .gnu_debugdata 0.9 [0c 0q 0f 0s 0p], .go.buildinfo 0.9 [0c 0q 0f 0s 0p], .gosymtab 0.9 [0c 0q 0f 0s 0p], .note.go.buildid 0.9 [0c 0q 0f 0s 0p], .eh_frame_hdr 0.9 [0c 0q 0f 0s 1p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]

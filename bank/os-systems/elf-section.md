# Name an ELF section
id: elf-section · domain: os-systems · status: approved
> Any section name defined in the ELF specification, the System V gABI, or a toolchain or ABI extension for ELF object files.

## Off-by-one
- .text (auto)
- .data (auto)

## Works on my machine
- .note.GNU-stack

## Null pointer exception
- .symtab | symbol table (auto)
- .got | global offset table (auto)
- .plt | procedure linkage table (auto)
- .interp (auto)
- .init (auto)
- .fini (auto)
- .bss | bss (auto)
- .dynamic | dynamic (auto)
- .strtab | string table (auto)
- .comment (auto)
- .dynsym (auto)
- .got.plt (auto)
- .dynstr (auto)
- .hash (auto)
- .debug_info | debug_info (auto)
- .rodata | rodata | read-only data (auto)

## Memory leak
- __param (auto)

## Heisenbug
- .gnu.hash (auto)
- .note.stapsdt (auto)
- .stapsdt.base (auto)
- .gnu_debugaltlink (auto)
- .stack_sizes (auto)
- .llvm_stackmaps (auto)
- .llvm.call-graph-profile (auto)
- .llvm_faultmaps (auto)
- .ARM.attributes (auto)
- .linker-options (auto)
- .init.data (auto)
- .BTF_ids (auto)
- .tm_clone_table (auto)
- __ksymtab (auto)
- __ex_table | exception table (auto)
- .modinfo (auto)
- .init.text (auto)
- .note.Linux (auto)
- .data..percpu (auto)
- .gnu.linkonce.this_module (auto)
- .eh_frame (auto)
- .init_array (auto)
- .fini_array (auto)
- .debug_str (auto)
- .rel.dyn (auto)
- .rela.text (auto)
- .rela.dyn (auto)
- .rela.plt (auto)
- .debug_line (auto)
- .note.gnu.build-id (auto)
- .rel.plt (auto)
- .plt.got (auto)
- .stab (auto)
- .debug_abbrev (auto)
- .debug_frame (auto)
- .ctors (auto)
- .dtors (auto)
- .shstrtab | section header string table (auto)
- .gnu.version | versym (auto)
- .gnu.version_r | verneed (auto)
- .eh_frame_hdr (auto)
- .tdata (auto)
- .tbss (auto)
- .note.gnu.property (auto)
- .rodata.str1.1 (auto)
- .debug_aranges (auto)
- .debug_ranges (auto)
- .gcc_except_table (auto)
- .note.ABI-tag (auto)
- .gnu_debuglink (auto)
- .BTF | btf (auto)

## Bit Flip
- .deplibs

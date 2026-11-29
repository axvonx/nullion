# Name an ELF section
id: elf-section · domain: os-systems · status: draft
> Any section name defined in the ELF specification, the System V gABI, or a toolchain or ABI extension for ELF object files.

## Off-by-one
- .text (auto)
- .data (auto)

## Works on my machine
- .linker-options
- .deplibs

## Null pointer exception
- .got | global offset table | got section (auto)
- .plt | procedure linkage table (auto)
- .symtab | symbol table (auto)
- .strtab (auto)
- .interp (auto)
- .init (auto)
- .fini (auto)
- .dynsym (auto)
- .bss (auto)
- .rodata (auto)
- .dynamic (auto)
- .debug_info (auto)
- .comment (auto)
- .dynstr (auto)
- .got.plt (auto)
- .hash (auto)

## Memory leak
- __param (auto)

## Heisenbug
- .BTF (auto)
- .llvm_faultmaps (auto)
- .llvm.callgraph (auto)
- .gnu.hash (auto)
- .note.stapsdt (auto)
- .stapsdt.base (auto)
- .gnu_debugaltlink (auto)
- .rodata.str1.1 (auto)
- .debug_aranges (auto)
- .tm_clone_table (auto)
- __ksymtab (auto)
- __ex_table (auto)
- .modinfo (auto)
- .init.text (auto)
- .note.Linux (auto)
- .data..percpu (auto)
- .gnu.linkonce.this_module (auto)
- .init_array (auto)
- .eh_frame | exception frame (auto)
- .fini_array (auto)
- .shstrtab (auto)
- .rela.dyn (auto)
- .rela.plt (auto)
- .eh_frame_hdr (auto)
- .debug_line (auto)
- .note.gnu.build-id (auto)
- .debug_str (auto)
- .rela.text (auto)
- .debug_abbrev (auto)
- .debug_ranges (auto)
- .llvm_stackmaps (auto)
- .stack_sizes (auto)
- .ARM.attributes (auto)
- .gnu.version (auto)
- .gnu.version_r (auto)
- .tdata (auto)
- .tbss (auto)
- .note.GNU-stack (auto)
- .note.gnu.property (auto)
- .rel.dyn (auto)
- .rel.plt (auto)
- .plt.got (auto)
- .stab (auto)
- .debug_frame (auto)
- .gcc_except_table (auto)
- .ctors (auto)
- .dtors (auto)
- .note.ABI-tag (auto)
- .gnu_debuglink (auto)

## Bit Flip
- .BTF_ids

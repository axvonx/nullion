# Scope: Name an ELF section
id: elf-section · by: claude (draft: the owner may veto any line)

A named region of an ELF object file or loaded image, as the ELF specification, the System V ABI, the binutils and glibc sources, and the Linux kernel name it. Covers the standard sections, the GNU and Linux extensions, and the sections a toolchain emits for specific purposes. Sections are the linker's view of a file; segments are the loader's view, and a segment is not a section.

## Sub-kinds
- standard code and data: .text, .data, .bss, .rodata, .rodata.str1.1 (mergeable string literals)
- symbol and string tables: .symtab, .dynsym, .strtab, .dynstr, .shstrtab
- relocation: .rela.text, .rel.dyn, .rela.plt, .got, .got.plt, .plt, .plt.got
- dynamic linking: .dynamic, .interp, .hash, .gnu.hash, .gnu.version, .gnu.version_r, .dynsym
- unwinding and debug: .eh_frame, .eh_frame_hdr, .gcc_except_table, .debug_info, .debug_line, .debug_str, .stab
- constructors and destructors: .init, .fini, .init_array, .fini_array, .ctors, .dtors
- thread-local storage: .tdata, .tbss
- Linux kernel and module: __ksymtab, __param, __ex_table, .modinfo, .init.text, .note.Linux, .data..percpu
- toolchain and security markers: .note.gnu.build-id, .note.ABI-tag, .note.gnu.property, .comment, .stack, .note.GNU-stack, .gnu.linkonce.this_module

## In
- Any section named in the ELF specification, the System V gABI, or a binutils, glibc, LLVM or Linux kernel source or documentation, whether standard, GNU extension, or vendor-specific.
- Section name families named as such in those sources (.debug_*, .rela.*, .init_array, .gnu.*).
- Names of sections the Linux kernel and its modules place deliberately (__ksymtab, __ex_table) when the kernel's own docs or source call them sections.

## Out
- Segments and program headers (PT_LOAD, PT_DYNAMIC, PT_GNU_STACK): the loader's view, not sections.
- Symbols and their names (main, _start, __libc_csu_init): these live in sections but are not sections.
- Section header flags, types and attributes (SHF_ALLOC, SHT_NOBITS, STT_FUNC): not names.
- Ad hoc user-chosen section names in one program (a section called .mydata via __attribute__((section))), unless a documented toolchain or kernel convention uses it.
- Mach-O sections (__TEXT,__text, __DATA,__la_symbol_ptr) and PE sections (.rsrc, .idata): different formats. A name that is also an ELF section (.text, .data) counts once, as the ELF section.
- Linker script names and options (SECTIONS, ALIGN, KEEP).

## Examples
- off-by-one: .text, .data, .bss, .rodata, .dynamic
- npe: .got, .plt, .interp, .init_array, .eh_frame
- leak: .debug_info, .symtab, .comment, .note.gnu.build-id, .rela.dyn
- race: .tdata, .tbss, .gnu.hash, .gcc_except_table, .note.gnu.property
- heisenbug: __ksymtab, __ex_table, .data..percpu, .gnu.linkonce.this_module, .modinfo

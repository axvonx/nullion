# Authority discovery: elf-section (Name an ELF section)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://www.sco.com/developers/gabi/1998-04-29/ch4.sheader.html: head 20/24, bank 18/72, 82 list items. Original SCO-hosted gABI chapter 4 with the special sections table (older revision)
  - new to the bank (examples): sh_name, sh_type, sh_flags, sh_addr, sh_offset, sh_size, sh_link, sh_info, sh_addralign, sh_entsize, data1, debug, line, note, rodata1, sdata, sbss, lit8, gptab, conflict
- ★ candidate https://docs.oracle.com/en/operating-systems/solaris/oracle-solaris/11.4/linkers-libraries/special-sections.html: head 20/24, bank 26/72, 78 list items. Oracle Solaris Linker and Libraries Guide special-sections table: gABI sections plus Solaris extensions (.SUNW_* and others)
  - new to the bank (examples): note, lbss, ldata, lrodata, preinit_array, rela, symtab_shndx, Program Interpreter, Relocation Sections, Symbol Table Section, mcs, Hash Table Section, Register Symbols, Thread-Local Storage, Ancillary Section, Capabilities Section, mdb, dtrace, dldump, Symbol Sort Sections
- · https://refspecs.linuxfoundation.org/elf/gabi4+/ch4.sheader.html: head 3/24, bank 3/72, 4 list items. System V gABI chapter 4 (Sections): the normative special-sections table, e.g. .bss, .comment, .data, .dynamic, .dynstr, .init_array, .preinit_array, .symtab_sh
- · https://refspecs.linuxfoundation.org/LSB_4.0.0/LSB-Core-generic/LSB-Core-generic/specialsections.html: head 3/24, bank 3/72, 4 list items. LSB Core generic special-sections tables: the gABI sections plus 'Additional Special Sections' such as .eh_frame, .eh_frame_hdr, .gnu.version, .gnu.version_d, .
- · https://refspecs.linuxfoundation.org/LSB_4.1.0/LSB-Core-AMD64/LSB-Core-AMD64/sections.html: head 3/24, bank 3/72, 4 list items. LSB AMD64 architecture-specific special sections (e.g. .got, .plt, processor-specific additions)
- · https://refspecs.linuxfoundation.org/LSB_1.1.0/gLSB/linuxspecial.html: head 3/24, bank 3/72, 4 list items. Older LSB 'Linux Special Sections' table of GNU/Linux toolchain extension sections

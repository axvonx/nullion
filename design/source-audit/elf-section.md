# Source audit: elf-section (Name an ELF section)

Status draft, 72 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## unwinding and debug · ~13 in bank · 10 verified missing

Missing: .debug_loclists, .debug_rnglists, .debug_line_str, .debug_addr, .debug_str_offsets, .debug_macro, .debug_types, .debug_pubnames, .gnu_debugdata, .sframe

- ✗ local `src/llvm/llvm/include/llvm/BinaryFormat`: no such path under ~/nullion-corpora
- ✗ github `bminor/binutils-gdb include`: gh api: gh: Not Found (HTTP 404)

## Linux kernel and module · ~8 in bank · 10 verified missing

Missing: .orc_unwind, .orc_unwind_ip, .smp_locks, .altinstructions, .retpoline_sites, .static_call_sites, .init.rodata, .exit.text, .data.once, __ksymtab_strings

- ~ local `kernel/linux-src/kernel/module`: 17 entries, 0 already in the bank, 17 new (shares almost nothing with the bank: probably not a list of this category). New: tree lookup, sysfs, decompress, tracking, strict rwx, signing, Kconfig, stats, kdb, procfs
- ~ github `torvalds/linux include/asm-generic`: 131 entries, 2 already in the bank, 129 new (shares almost nothing with the bank: probably not a list of this category). New: Kbuild, access ok, agp, archrandom, asm offsets, asm prototypes, atomic, atomic64, audit change attr, audit dir write
- ✗ local `src/linux/include/asm-generic`: no such path under ~/nullion-corpora

## toolchain and security markers · ~15 in bank · 8 verified missing

Missing: .gnu.build.attributes, .note.gnu.gold-version, .note.go.buildid, .note.openbsd.ident, .llvm_bb_addr_map, .llvm_jump_table_sizes, .llvm_sympart, .gnu.warning

- ✗ github `bminor/binutils-gdb include/elf`: gh api: gh: Not Found (HTTP 404)
- ~ github `llvm/llvm-project llvm/include/llvm/BinaryFormat`: 29 entries, 0 already in the bank, 29 new (shares almost nothing with the bank: probably not a list of this category). New: AMDGPUMetadataVerifier, COFF, DXContainer, DXContainerConstants, Dwarf, Dwarf, DynamicTags, ELF, ELF, ELFRelocs

## relocation · ~5 in bank · 7 verified missing

Missing: .rela.data, .rel.text, .rela.rodata, .rela.init_array, .rela.eh_frame, .rela.debug_info, .rel.init

- ✗ local `src/llvm/llvm/include/llvm/BinaryFormat/ELFRelocs`: no such path under ~/nullion-corpora
- ✗ github `bminor/binutils-gdb bfd`: gh api: gh: Not Found (HTTP 404)

## standard code and data · ~14 in bank · 6 verified missing

Missing: .sdata, .sbss, .rodata1, .data1, .ldata, .lbss

- ✗ github `bminor/binutils-gdb ld/scripttempl`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://refspecs.linuxfoundation.org/elf/gabi4+/ch4.sheader.html`: HTTP 200, 7492 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## dynamic linking · ~6 in bank · 4 verified missing

Missing: .gnu.version_d, .gnu.liblist, .gnu.conflict, .gnu.attributes

- ✓ github `bminor/glibc elf`: 886 entries, 4 already in the bank, 882 new. New: Versions, argv0test, cache, chroot canon, circleload1, circlemod1, circlemod1a, circlemod2, circlemod2a, circlemod3
- ✗ github `bminor/binutils-gdb ld/scripttempl`: gh api: gh: Not Found (HTTP 404)

## symbol and string tables · ~5 in bank · 1 verified missing

Missing: .symtab_shndx

- ✗ github `bminor/binutils-gdb include/elf`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://refspecs.linuxfoundation.org/elf/gabi4+/ch4.strtab.html`: HTTP 200, 7492 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## constructors and destructors · ~4 in bank · 1 verified missing

Missing: .preinit_array

- ✗ github `bminor/binutils-gdb ld/scripttempl`: gh api: gh: Not Found (HTTP 404)
- ~ github `bminor/glibc csu`: 17 entries, 1 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: Versions, abi note, check fds, dso handle, errno loc, errno, gmon start, init first, libc start, libc tls

## thread-local storage · ~2 in bank · 0 verified missing

- ✓ github `bminor/glibc elf`: 886 entries, 4 already in the bank, 882 new. New: Versions, argv0test, cache, chroot canon, circleload1, circlemod1, circlemod1a, circlemod2, circlemod2a, circlemod3
- ✗ github `bminor/binutils-gdb ld/scripttempl`: gh api: gh: Not Found (HTTP 404)

# Source audit: cpu-register (Name a register found inside a CPU (a named register on any processor architecture))

Status draft, 344 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## execution and textbook datapath · ~7 in bank · 5 verified missing

Missing: next program counter, A register (LMC), prefetch queue register, program status, loop counter

- ✓ url `https://en.wikipedia.org/wiki/Program_counter`: HTTP 200, 194725 bytes, naming 1 of the missing (program status): needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Instruction_register`: HTTP 200, 131221 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Memory_address_register`: HTTP 200, 80896 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## control, system and debug · ~24 in bank · 5 verified missing

Missing: VBAR_EL1, MAIR_EL1, CP15, PTBR, ESR_EL1

- ~ github `torvalds/linux arch/arm64/tools`: 7 entries, 0 already in the bank, 7 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: cpucaps, cpucaps, kernel hwcaps, sysreg, syscall 32, syscall 64, sysreg
- ~ github `torvalds/linux arch/riscv/include/asm`: 154 entries, 1 already in the bank, 153 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Kbuild, acenv, acpi, alternative, alternative macros, arch hweight, archrandom, asm, asm extable, asm offsets
- ✓ url `https://en.wikipedia.org/wiki/Control_register`: HTTP 200, 256953 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## status and flags · ~8 in bank · 4 verified missing

Missing: APSR, MSR (PowerPC), IPSR, EPSR

- ~ wiki `Category:Machine code`: 21 entries, 0 already in the bank, 21 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Addressing mode, Branch, Broker injection, CPUID, Code generation, Code injection, HLT, Halt and Catch Fire, Illegal opcode, Indirect branch
- ✓ url `https://en.wikipedia.org/wiki/Status_register`: HTTP 200, 102627 bytes, naming 1 of the missing (APSR): needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/FLAGS_register`: HTTP 200, 113465 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## floating-point and vector · ~15 in bank · 4 verified missing

Missing: x87 tag word, fcsr, ZA, VSCR

- ✓ url `https://en.wikipedia.org/wiki/Advanced_Vector_Extensions`: HTTP 200, 461141 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/X86_instruction_listings`: HTTP 200, 1845632 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/X87`: HTTP 200, 227646 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## addressing and stack roles · ~11 in bank · 2 verified missing

Missing: stack limit register, frame register

- ~ wiki `Category:Central processing unit`: 214 entries, 8 already in the bank, 206 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: AMD Am29000, AMD Élan, AT91CAP, Address generation unit, American Microsystems S2000, Architectural state, Arduino, Arithmetic logic unit, Autonomous peripheral operation, BASIC Atom
- ✓ url `https://en.wikipedia.org/wiki/Calling_convention`: HTTP 200, 236325 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/Stack_register`: HTTP 200, 137852 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## segment registers · ~7 in bank · 2 verified missing

Missing: segment descriptor cache, segment base register

- ✓ url `https://en.wikipedia.org/wiki/X86_memory_segmentation`: HTTP 200, 170212 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ wiki `Category:X86 architecture`: 329 entries, 3 already in the bank, 326 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 3 GB barrier, 386BSD, 3DNow!, 86Box, A20 line, AES instruction set, AMD 10h, AMD APU, AMD K5, AMD K6

## general-purpose and data registers · ~16 in bank · 1 verified missing

Missing: AF

- ~ wiki `Category:X86 architecture`: 329 entries, 3 already in the bank, 326 new, 1% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 3 GB barrier, 386BSD, 3DNow!, 86Box, A20 line, AES instruction set, AMD 10h, AMD APU, AMD K5, AMD K6
- ✓ url `https://en.wikipedia.org/wiki/Processor_register`: HTTP 200, 341447 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.wikipedia.org/wiki/X86`: HTTP 200, 699201 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

# Source audit: riscv-extension (Name a RISC-V extension)

Status approved, 86 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Vector extensions (Zv*) · ~10 in bank · 10 verified missing

Missing: Zve64x, Zve64f, Zve64d, Zve32f, Zvl256b, Zvl512b, Zvkn, Zvkt, Zvfbfmin, Zvfhmin

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests

## Single-letter ISA extensions · ~20 in bank · 6 verified missing

Missing: I, E, J, L, N, T

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ✓ local `refs/wikipedia-lists/Comparison_of_instruction_set_architectures.json`: a file (45746 bytes) naming 4 of the missing (I, E, N, T): needs an extract regex to harvest

## Supervisor-mode extensions (S-prefixed) · ~9 in bank · 6 verified missing

Missing: Svadu, Svukte, Smcntrpmf, Ssstateen, Sscsrind, Smdbltrp

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv

## Atomics and memory ordering · ~5 in bank · 4 verified missing

Missing: Zaamo, Zalrsc, Zama16b, Zicclsm

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests

## Code-size compressed extensions (Zc*) · ~6 in bank · 3 verified missing

Missing: Zce, Zcmop, Zclsd

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests

## Floating-point and half-precision (Zf*, Zh*, Zd*) · ~6 in bank · 2 verified missing

Missing: Zfbfmin, Zhinxmin

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests

## Base-ISA support, hints, counters, cache ops (Zi*, Zm*) · ~11 in bank · 1 verified missing

Missing: Zfencei

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests

## Bit manipulation (Zb*) · ~4 in bank · 0 verified missing

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests

## Scalar cryptography (Zk*, Zbk*) · ~13 in bank · 0 verified missing

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
- ~ local `refs/git/riscv-opcodes`: 15 entries, 0 already in the bank, 15 new (shares almost nothing with the bank: probably not a list of this category). New: csrs32, pyrightconfig, LICENSE, uv, Dockerfile, Makefile, csrs, pyproject, arg lut, tests

## Control-flow integrity · ~2 in bank · 0 verified missing

- ~ github `riscv/riscv-isa-manual src`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category). New: bibliography, contributors, debug trace, docinfo header, docinfo, images, index, lib, license, priv
